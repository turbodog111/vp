"""Invite-only VP accounts. Only playback seconds (not audio or browsing) leave VP."""
import argparse
from collections import Counter
from contextlib import closing
from datetime import date, datetime
import hashlib
import hmac
from http import HTTPStatus
import json
import os
from pathlib import Path
import re
import secrets
import sqlite3
import time
from urllib.parse import parse_qs
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError


ORIGIN = "https://turbodog111.github.io"
SESSION_AGE = 180 * 86400
VIEW_AGE = 8 * 3600
MAX_BODY = 131072
READ_ROUTES = {("GET", "/v1/summary"), ("POST", "/v1/activity")}
ROUTES = READ_ROUTES | {("GET", "/v1/health")} | {
    ("POST", "/v1/" + name) for name in ("login", "register", "unlock", "sync", "logout")}
PATHS = {route for _, route in ROUTES}
ACCOUNT_RANGE = "SELECT minute,song,mask FROM listened WHERE account=? AND minute>=? AND minute<? ORDER BY minute"
# The date range can cover the entire library. Do not make the single-song
# plan depend on whether a fresh personal database has collected planner stats.
SONG_RANGE = """SELECT minute,song,mask FROM listened INDEXED BY listened_by_song_minute
    WHERE account=? AND minute>=? AND minute<? AND song=? ORDER BY minute"""
DB = Path(os.environ.get("VP_STATS_DB", "~/.local/share/vp-listening/history.sqlite3")).expanduser()


class Problem(Exception):
    def __init__(self, status, message):
        super().__init__(message)
        self.status = status


def digest(value):
    return hashlib.sha256(value.encode()).hexdigest()


def derive(password, salt):
    return hashlib.scrypt(password.encode(), salt=salt, n=32768, r=8, p=1, maxmem=64 << 20)


def connect(path):
    db = sqlite3.connect(path, timeout=5)
    db.execute("PRAGMA foreign_keys=ON")
    return db


def initialize(path):
    path.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
    with closing(connect(path)) as db, db:
        db.execute("PRAGMA journal_mode=WAL")
        db.executescript("""
        CREATE TABLE IF NOT EXISTS accounts (
          id TEXT PRIMARY KEY, name TEXT UNIQUE NOT NULL, salt BLOB NOT NULL, verifier BLOB NOT NULL);
        CREATE TABLE IF NOT EXISTS invites (hash TEXT PRIMARY KEY, expires INTEGER NOT NULL);
        CREATE TABLE IF NOT EXISTS sessions (hash TEXT PRIMARY KEY, account TEXT NOT NULL
          REFERENCES accounts ON DELETE CASCADE, expires INTEGER NOT NULL);
        CREATE TABLE IF NOT EXISTS views (hash TEXT PRIMARY KEY, device TEXT NOT NULL
          REFERENCES sessions(hash) ON DELETE CASCADE, expires INTEGER NOT NULL);
        CREATE INDEX IF NOT EXISTS views_device ON views(device);
        CREATE TABLE IF NOT EXISTS listened (
          account TEXT NOT NULL REFERENCES accounts ON DELETE CASCADE, minute INTEGER NOT NULL,
          song TEXT NOT NULL, mask INTEGER NOT NULL CHECK(mask BETWEEN 1 AND 1152921504606846975),
          PRIMARY KEY(account, minute, song)) WITHOUT ROWID;
        CREATE INDEX IF NOT EXISTS listened_by_song_minute ON listened(account,song,minute);
        CREATE TABLE IF NOT EXISTS limits (key TEXT PRIMARY KEY, since INTEGER NOT NULL, n INTEGER NOT NULL);
        """)


def invite(path):
    token = secrets.token_urlsafe(24)
    with closing(connect(path)) as db, db:
        db.execute("DELETE FROM invites WHERE expires<=?", (int(time.time()),))
        db.execute("INSERT INTO invites VALUES (?,?)", (digest(token), int(time.time()) + 7 * 86400))
    return token


def reset_password(path, name, password):
    if not 12 <= len(password) or len(password.encode()) > 256:
        raise ValueError("Use at least 12 characters and at most 256 bytes.")
    salt = secrets.token_bytes(16)
    verifier = derive(password, salt)
    with closing(connect(path)) as db, db:
        if not db.execute("UPDATE accounts SET salt=?,verifier=? WHERE name=?", (salt, verifier, name)).rowcount:
            raise ValueError("Account not found.")
        db.execute("DELETE FROM sessions WHERE account=(SELECT id FROM accounts WHERE name=?)", (name,))


def throttle(db, keys, now):
    # Count before the password hash. Never trust an incoming forwarding header as an identity.
    with db:
        db.execute("DELETE FROM limits WHERE since<=?", (now - 600,))
        for key, limit in keys:
            db.execute("INSERT INTO limits VALUES (?,?,1) ON CONFLICT(key) DO UPDATE SET n=n+1",
                       (key, now))
            if db.execute("SELECT n FROM limits WHERE key=?", (key,)).fetchone()[0] > limit:
                raise Problem(429, "Too many attempts. Try again in ten minutes.")


def issue_view(db, key, now):
    raw = secrets.token_urlsafe(32)
    db.execute("DELETE FROM views WHERE expires<=?", (now,))
    db.execute("INSERT INTO views VALUES (?,?,?)", (digest(raw), key, now + VIEW_AGE))
    return raw


def issue(db, uid, name, now, with_view):
    token = secrets.token_urlsafe(32)
    db.execute("DELETE FROM sessions WHERE expires<=?", (now,))
    key = digest(token)
    db.execute("INSERT INTO sessions VALUES (?,?,?)", (key, uid, now + SESSION_AGE))
    result = {"account": uid, "name": name, "token": token}
    # Old clients save the entire response. Never send them a history-reading credential.
    if with_view:
        result["viewToken"] = issue_view(db, key, now)
    return result


def credentials(db, action, body, now, device_key=None):
    name, password = body.get("name"), body.get("password")
    if not isinstance(name, str) or not re.fullmatch(r"[a-z0-9_.-]{3,32}", name):
        raise Problem(400, "Use 3-32 lowercase letters, numbers, dots, dashes or underscores.")
    if not isinstance(password, str) or not 1 <= len(password.encode()) <= 256:
        raise Problem(400, "Enter a valid password.")
    # Opening a previously paired device should not spend the public registration/login budget.
    limits = ([("paired", 120), ("device:" + device_key, 16)] if device_key is not None
              else [("all", 120), ("name:" + name, 16)])
    with_view = body.get("requestView") is True
    if action == "register":
        raw = body.get("invite")
        if not isinstance(raw, str) or len(raw) > 100 or not db.execute(
                "SELECT 1 FROM invites WHERE hash=? AND expires>?", (digest(raw), now)).fetchone():
            raise Problem(403, "The invitation is invalid, expired or already used.")
        if len(password) < 12:
            raise Problem(400, "Choose a password of at least 12 characters.")
        throttle(db, limits, now)
        salt = secrets.token_bytes(16)
        verifier, uid = derive(password, salt), secrets.token_hex(16)
        with db:
            if db.execute("DELETE FROM invites WHERE hash=? AND expires>?", (digest(raw), now)).rowcount != 1:
                raise Problem(403, "The invitation is no longer valid.")
            try:
                db.execute("INSERT INTO accounts VALUES (?,?,?,?)", (uid, name, salt, verifier))
            except sqlite3.IntegrityError:
                raise Problem(409, "Choose a different account name.") from None
            return issue(db, uid, name, now, with_view)
    throttle(db, limits, now)
    row = db.execute("SELECT id,salt,verifier FROM accounts WHERE name=?", (name,)).fetchone()
    candidate = derive(password, row[1] if row else bytes(16))
    if not hmac.compare_digest(candidate, row[2] if row else bytes(64)) or not row:
        raise Problem(401, "Incorrect account name or password.")
    with db:
        # Hash outside the write lock; prove the same password is still current inside it.
        db.execute("BEGIN IMMEDIATE")
        if not db.execute("SELECT 1 FROM accounts WHERE id=? AND salt=? AND verifier=?", row).fetchone():
            raise Problem(401, "Incorrect account name or password.")
        if device_key is not None:
            if not db.execute("SELECT 1 FROM sessions WHERE hash=? AND account=? AND expires>?",
                              (device_key, row[0], now)).fetchone():
                raise Problem(401, "Device session expired. Sign in again.")
            return {"viewToken": issue_view(db, device_key, now)}
        return issue(db, row[0], name, now, with_view)


def validate_rows(rows, now):
    if not isinstance(rows, list) or not 1 <= len(rows) <= 128:
        raise Problem(400, "Expected 1-128 listening entries.")
    result = []
    for row in rows:
        if not isinstance(row, list) or len(row) != 3:
            raise Problem(400, "Invalid listening entry.")
        minute, song, bits = row
        if (type(minute) is not int or not 15778080 <= minute <= now // 60 + 5
                or not isinstance(song, str) or not 1 <= len(song.encode()) <= 900
                or not song.startswith("songs/") or not song.lower().endswith((".m4a", ".mp3"))
                or any(part in ("", ".", "..") for part in song.split("/")) or not song.isprintable()
                or not isinstance(bits, str) or not re.fullmatch(r"[0-9a-f]{1,15}", bits)
                or not int(bits, 16)):
            raise Problem(400, "Invalid recording, time or seconds. Check your device clock.")
        result.append((minute, song, int(bits, 16)))
    return result


def summary(db, uid, params, recording=None):
    try:
        start, end = (int(params[k][0]) for k in ("from", "to"))
        if not 0 <= start < end <= 100000000:
            raise ValueError()
        zone = ZoneInfo(params.get("tz", ["UTC"])[0])
    except (KeyError, ValueError, ZoneInfoNotFoundError):
        raise Problem(400, "Invalid date range or time zone.") from None
    songs, days = Counter(), Counter()
    epoch = date(1970, 1, 1).toordinal()
    last, union, utc_day, shift = None, 0, -1, None

    def add_minute(minute, bits):
        nonlocal utc_day, shift
        day = minute // 1440
        if day != utc_day:
            utc_day = day
            start_s = day * 86400
            first = datetime.fromtimestamp(start_s, zone).utcoffset()
            final = datetime.fromtimestamp(start_s + 86399, zone).utcoffset()
            # Constant-offset days can be bucketed with integer arithmetic. On an
            # offset transition day use zoneinfo for every minute, including midnight folds.
            shift = int(first.total_seconds()) if first == final else None
        ordinal = (epoch + (minute * 60 + shift) // 86400 if shift is not None
                   else datetime.fromtimestamp(minute * 60, zone).date().toordinal())
        days[ordinal] += bits.bit_count()

    query = ACCOUNT_RANGE
    args = [uid, start, end]
    if recording is not None:
        query = SONG_RANGE
        args.append(recording)
    for minute, song, bits in db.execute(query, args):
        if last != minute:
            if last is not None:
                add_minute(last, union)
            last, union = minute, 0
        songs[song] += bits.bit_count()
        union |= bits
    if last is not None:
        add_minute(last, union)
    return {"total": sum(days.values()), "days": [(date.fromordinal(k).isoformat(),days[k]) for k in sorted(days)],
            "songs": sorted(songs.items(), key=lambda row: (-row[1], row[0]))}


def read_json(env, limit=2048):
    if (env.get("CONTENT_TYPE") or "").split(";")[0] != "application/json":
        raise Problem(415, "Expected JSON.")
    try:
        length = int(env.get("CONTENT_LENGTH") or "0")
        if not 0 < length <= limit:
            raise Problem(413, "Invalid request size.")
        data = json.loads(env["wsgi.input"].read(length))
        if not isinstance(data, dict):
            raise ValueError()
        return data
    except (UnicodeError, ValueError, RecursionError):
        raise Problem(400, "Invalid JSON.") from None


def device_owner(db, key, now):
    session = db.execute("SELECT account FROM sessions WHERE hash=? AND expires>?", (key, now)).fetchone()
    if not session:
        raise Problem(401, "Device session expired. Sign in again.")
    return session[0]


def private_request(db, route, key, env, now):
    if route in ("/v1/summary", "/v1/activity"):
        db.execute("BEGIN")
        row = db.execute("""SELECT s.account FROM views v JOIN sessions s ON s.hash=v.device
            WHERE v.hash=? AND v.expires>? AND s.expires>?""", (key, now, now)).fetchone()
        if not row:
            device_owner(db, key, now)  # A legacy client must not discard its valid sync credential.
            raise Problem(403, "Reload VP and unlock listening history with your password.")
        if route == "/v1/summary":
            return summary(db, row[0], parse_qs(env.get("QUERY_STRING", ""), max_num_fields=8))
        body = read_json(env, 8192)
        song = body.get("song")
        if not isinstance(song, str) or not 1 <= len(song.encode()) <= 900:
            raise Problem(400, "Choose a recording.")
        params = {k: [str(body.get(k, ""))] for k in ("from", "to", "tz")}
        result = summary(db, row[0], params, song)
        return {"days": result["days"], "total": result["total"]}
    device_owner(db, key, now)
    if route == "/v1/unlock":
        return credentials(db, "unlock", read_json(env), now, device_key=key)
    rows = validate_rows(read_json(env, MAX_BODY).get("rows"), now) if route == "/v1/sync" else None
    with db:
        db.execute("BEGIN IMMEDIATE")
        uid = device_owner(db, key, now)
        if rows is not None:
            db.executemany("""INSERT INTO listened VALUES (?,?,?,?) ON CONFLICT(account,minute,song)
                DO UPDATE SET mask=listened.mask|excluded.mask
                WHERE (listened.mask|excluded.mask) != listened.mask""", ((uid, *r) for r in rows))
            return {"accepted": len(rows)}
        db.execute("DELETE FROM sessions WHERE hash=?", (key,))
        return {"signedOut": True}


def application(path=DB, dev=False):
    def app(env, respond):
        now = int(time.time())
        method, route = env["REQUEST_METHOD"], env["PATH_INFO"]
        if route.startswith("/vp-stats/"):
            route = route[len("/vp-stats"):]
        origin = env.get("HTTP_ORIGIN")
        headers = [("Cache-Control", "no-store"), ("Vary", "Origin"),
                   ("Content-Type", "application/json"), ("X-Content-Type-Options", "nosniff"),
                   ("Referrer-Policy", "no-referrer"), ("X-Frame-Options", "DENY"),
                   ("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'; base-uri 'none'")]
        try:
            if origin:
                if origin != ORIGIN and not (dev and re.fullmatch(r"http://(localhost|127\.0\.0\.1)(:\d+)?", origin)):
                    raise Problem(403, "Origin not enabled.")
                headers += [("Access-Control-Allow-Origin", origin),
                            ("Access-Control-Allow-Headers", "Authorization, Content-Type"),
                            ("Access-Control-Allow-Methods", "GET, POST, OPTIONS"), ("Access-Control-Max-Age", "600")]
            status = 200
            if route not in PATHS:
                raise Problem(404, "Unknown endpoint.")
            if method == "OPTIONS":
                data = {}
            elif (method, route) not in ROUTES:
                headers.append(("Allow", ", ".join(sorted(["OPTIONS"] + [m for m, r in ROUTES if r == route]))))
                raise Problem(405, "Method not allowed.")
            elif (method, route) == ("GET", "/v1/health"):
                data = {"service": "vp-listening", "version": 2}
            elif route in ("/v1/register", "/v1/login"):
                body = read_json(env)
                with closing(connect(path)) as db:
                    data = credentials(db, route.split("/")[-1], body, now)
            else:
                token = env.get("HTTP_AUTHORIZATION", "")
                if not re.fullmatch(r"Bearer [A-Za-z0-9_-]{43}", token):
                    raise Problem(401, "Sign in to listening stats.")
                with closing(connect(path)) as db:
                    data = private_request(db, route, digest(token[7:]), env, now)
        except Problem as err:
            status, data = err.status, {"error": str(err)}
            if status == 429:
                headers.append(("Retry-After", "600"))
        except (UnicodeError, ValueError):
            status, data = 400, {"error": "Invalid request."}
        except sqlite3.OperationalError:
            status, data = 503, {"error": "Storage unavailable. Listening can sync later."}
        payload = json.dumps(data, separators=(",", ":")).encode()
        respond(f"{status} {HTTPStatus(status).phrase}", headers + [("Content-Length", str(len(payload)))])
        return [payload]
    return app


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("action", choices=("serve", "dev", "invite", "reset-password", "backup"))
    parser.add_argument("target", nargs="?", help="account name for reset-password; new SQLite file for backup")
    parser.add_argument("--port", type=int, default=18442)
    args = parser.parse_args()
    if not hasattr(hashlib, "scrypt") or not hasattr(int, "bit_count"):
        parser.error("Use Python 3.10+ built with OpenSSL scrypt support.")
    os.umask(0o077)
    initialize(DB)
    if args.action == "invite":
        print(invite(DB))
    elif args.action == "reset-password":
        from getpass import getpass
        if not args.target:
            parser.error("An account name is required.")
        first = getpass("New password: ")
        if first != getpass("Confirm password: "):
            parser.error("Passwords differ.")
        reset_password(DB, args.target, first)
    elif args.action == "backup":
        if not args.target:
            parser.error("Specify a new private backup filename outside the website.")
        out = Path(args.target).expanduser()
        out.touch(mode=0o600, exist_ok=False)
        with closing(connect(DB)) as src, closing(connect(out)) as dest:
            src.backup(dest)
    elif args.action == "dev":
        from wsgiref.simple_server import make_server
        make_server("127.0.0.1", args.port, application(dev=True)).serve_forever()
    else:
        from waitress import serve
        serve(application(), host="127.0.0.1", port=args.port, threads=2, connection_limit=48,
              channel_timeout=30, max_request_body_size=MAX_BODY, max_request_header_size=8192)
