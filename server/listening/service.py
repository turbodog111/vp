"""Invite-only VP accounts. Only playback seconds (not audio or browsing) leave VP."""
import argparse
from collections import Counter
from contextlib import closing
from datetime import datetime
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
MAX_BODY = 131072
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
        CREATE TABLE IF NOT EXISTS listened (
          account TEXT NOT NULL REFERENCES accounts ON DELETE CASCADE, minute INTEGER NOT NULL,
          song TEXT NOT NULL, mask INTEGER NOT NULL CHECK(mask BETWEEN 1 AND 1152921504606846975),
          PRIMARY KEY(account, minute, song)) WITHOUT ROWID;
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


def issue(db, uid, name, now):
    token = secrets.token_urlsafe(32)
    db.execute("DELETE FROM sessions WHERE expires<=?", (now,))
    db.execute("INSERT INTO sessions VALUES (?,?,?)", (digest(token), uid, now + SESSION_AGE))
    return {"account": uid, "name": name, "token": token}


def credentials(db, action, body, now):
    name, password = body.get("name"), body.get("password")
    if not isinstance(name, str) or not re.fullmatch(r"[a-z0-9_.-]{3,32}", name):
        raise Problem(400, "Use 3-32 lowercase letters, numbers, dots, dashes or underscores.")
    if not isinstance(password, str) or not 1 <= len(password.encode()) <= 256:
        raise Problem(400, "Enter a valid password.")
    throttle(db, [("all", 120), ("name:" + name, 16)], now)
    if action == "register":
        raw = body.get("invite")
        if not isinstance(raw, str) or len(raw) > 100 or not db.execute(
                "SELECT 1 FROM invites WHERE hash=? AND expires>?", (digest(raw), now)).fetchone():
            raise Problem(403, "The invitation is invalid, expired or already used.")
        if len(password) < 12:
            raise Problem(400, "Choose a password of at least 12 characters.")
        salt = secrets.token_bytes(16)
        verifier, uid = derive(password, salt), secrets.token_hex(16)
        with db:
            if db.execute("DELETE FROM invites WHERE hash=? AND expires>?", (digest(raw), now)).rowcount != 1:
                raise Problem(403, "The invitation is no longer valid.")
            try:
                db.execute("INSERT INTO accounts VALUES (?,?,?,?)", (uid, name, salt, verifier))
            except sqlite3.IntegrityError:
                raise Problem(409, "Choose a different account name.") from None
            return issue(db, uid, name, now)
    row = db.execute("SELECT id,salt,verifier FROM accounts WHERE name=?", (name,)).fetchone()
    candidate = derive(password, row[1] if row else bytes(16))
    if not hmac.compare_digest(candidate, row[2] if row else bytes(64)) or not row:
        raise Problem(401, "Incorrect account name or password.")
    with db:
        return issue(db, row[0], name, now)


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
    last, union = None, 0

    def finish_minute():
        if last is not None:
            day = datetime.fromtimestamp(last * 60, zone).date().isoformat()
            days[day] += union.bit_count()

    query = "SELECT minute,song,mask FROM listened WHERE account=? AND minute>=? AND minute<?"
    args = [uid, start, end]
    if recording is not None:
        query += " AND song=?"
        args.append(recording)
    for minute, song, bits in db.execute(query + " ORDER BY minute", args):
        if last != minute:
            finish_minute()
            last, union = minute, 0
        songs[song] += bits.bit_count()
        union |= bits
    finish_minute()
    return {"total": sum(days.values()), "days": sorted(days.items()),
            "songs": sorted(songs.items(), key=lambda row: (-row[1], row[0]))}


def read_json(env):
    if (env.get("CONTENT_TYPE") or "").split(";")[0] != "application/json":
        raise Problem(415, "Expected JSON.")
    try:
        length = int(env.get("CONTENT_LENGTH") or "0")
        if not 0 < length <= MAX_BODY:
            raise Problem(413, "Invalid request size.")
        data = json.loads(env["wsgi.input"].read(length))
        if not isinstance(data, dict):
            raise ValueError()
        return data
    except (UnicodeError, ValueError, RecursionError):
        raise Problem(400, "Invalid JSON.") from None


def application(path=DB, dev=False):
    def app(env, respond):
        now = int(time.time())
        method, route = env["REQUEST_METHOD"], env["PATH_INFO"].removeprefix("/vp-stats")
        origin = env.get("HTTP_ORIGIN")
        headers = [("Cache-Control", "no-store"), ("Vary", "Origin"),
                   ("Content-Type", "application/json"), ("X-Content-Type-Options", "nosniff")]
        try:
            if origin:
                if origin != ORIGIN and not (dev and re.fullmatch(r"http://(localhost|127\.0\.0\.1)(:\d+)?", origin)):
                    raise Problem(403, "Origin not enabled.")
                headers += [("Access-Control-Allow-Origin", origin),
                            ("Access-Control-Allow-Headers", "Authorization, Content-Type"),
                            ("Access-Control-Allow-Methods", "GET, POST, OPTIONS"), ("Access-Control-Max-Age", "600")]
            status = 200
            if method == "OPTIONS":
                data = {}
            elif (method, route) == ("GET", "/v1/health"):
                data = {"service": "vp-listening", "version": 1}
            else:
                with closing(connect(path)) as db:
                    if method == "POST" and route in ("/v1/register", "/v1/login"):
                        data = credentials(db, route.split("/")[-1], read_json(env), now)
                    else:
                        token = env.get("HTTP_AUTHORIZATION", "")
                        if not re.fullmatch(r"Bearer [A-Za-z0-9_-]{43}", token):
                            raise Problem(401, "Sign in to listening stats.")
                        key = digest(token[7:])
                        session = db.execute("SELECT account FROM sessions WHERE hash=? AND expires>?", (key, now)).fetchone()
                        if not session:
                            raise Problem(401, "Session expired. Sign in again to sync this device.")
                        uid = session[0]
                        if (method, route) == ("POST", "/v1/sync"):
                            rows = validate_rows(read_json(env).get("rows"), now)
                            with db:
                                db.executemany("""INSERT INTO listened VALUES (?,?,?,?) ON CONFLICT(account,minute,song)
                                    DO UPDATE SET mask=listened.mask|excluded.mask""", [(uid, *row) for row in rows])
                            data = {"accepted": len(rows)}
                        elif (method, route) == ("GET", "/v1/summary"):
                            data = summary(db, uid, parse_qs(env.get("QUERY_STRING", ""), max_num_fields=8))
                        elif (method, route) == ("POST", "/v1/activity"):
                            body = read_json(env)
                            song = body.get("song")
                            if not isinstance(song, str) or not 1 <= len(song) <= 900:
                                raise Problem(400, "Choose a recording.")
                            params = {k: [str(body.get(k, ""))] for k in ("from", "to", "tz")}
                            result = summary(db, uid, params, song)
                            data = {"days": result["days"], "total": result["total"]}
                        elif (method, route) == ("POST", "/v1/logout"):
                            with db:
                                db.execute("DELETE FROM sessions WHERE hash=?", (key,))
                            data = {"signedOut": True}
                        else:
                            raise Problem(404, "Unknown endpoint.")
        except Problem as err:
            status, data = err.status, {"error": str(err)}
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
