from contextlib import closing
from collections import Counter
from datetime import datetime
import io
import json
from pathlib import Path
import tempfile
import time
import unittest
from unittest.mock import patch
from zoneinfo import ZoneInfo

from service import ORIGIN, SONG_RANGE, application, connect, derive, digest, initialize, invite, reset_password, summary


class StatsTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.path = Path(temp.name) / "test.sqlite3"
        initialize(self.path)
        self.app = application(self.path)
        self.views = {}
        self.m = int(time.time()) // 60 - 100

    def call(self, method, route, body=None, token=None, origin=ORIGIN, query=""):
        buf = json.dumps(body or {}).encode()
        env = {"REQUEST_METHOD": method, "PATH_INFO": "/vp-stats/v1/" + route, "HTTP_ORIGIN": origin,
               "wsgi.input": io.BytesIO(buf), "CONTENT_LENGTH": str(len(buf)), "CONTENT_TYPE": "application/json",
               "HTTP_AUTHORIZATION": "Bearer " + (token or ""), "QUERY_STRING": query}
        ans = []
        data = json.loads(b"".join(self.app(env, lambda status, headers: ans.append((int(status[:3]), dict(headers))))))
        if "token" in data and "viewToken" in data:
            self.views[data["token"]] = data["viewToken"]
        return ans[0][0], data

    def account(self, name):
        c = {"name": name, "password": "test only passphrase", "invite": invite(self.path), "requestView": True}
        status, acct = self.call("POST", "register", c)
        self.assertEqual(status, 200)
        return c, acct["token"]

    def totals(self, token, start=None, end=None):
        return self.call("GET", "summary", token=self.views.get(token),
                         query=f"from={start or self.m}&to={end or self.m + 3}&tz=America%2FNew_York")

    def test_two_devices_overlap_offline_retry_and_other_account(self):
        c, a = self.account("first"); _, b = self.call("POST", "login", c); _, other = self.account("second")
        self.assertNotEqual(a, b["token"])
        song = "songs/A - Song.m4a"; cover = "songs/B - Song.m4a"
        one = {"rows": [[self.m, song, "f"], [self.m + 1, cover, "7"]]}
        two = {"rows": [[self.m, song, "3c"], [self.m, cover, "30"]]}
        for token, batch in [(a, one), (b["token"], two), (a, one)]:
            self.assertEqual(self.call("POST", "sync", batch, token)[0], 200)
        self.app = application(self.path)  # persisted following a restart
        status, summary = self.totals(b["token"])
        self.assertEqual(status, 200); self.assertEqual(summary["total"], 9)
        self.assertEqual(summary["songs"], [[song, 6], [cover, 5]])
        self.assertEqual(self.totals(other)[1]["total"], 0)
        focus = {"from": self.m, "to": self.m+3, "song": cover, "tz": "UTC"}
        self.assertEqual(self.call("POST","activity",focus,self.views[a])[1]["total"],5)
        self.assertEqual(self.call("POST","activity",focus,self.views[other])[1]["days"],[])
        self.assertEqual(self.totals(a, self.m + 1, self.m + 2)[1]["total"], 3)
        self.assertEqual(self.call("POST", "logout", token=a)[0], 200)
        self.assertEqual(self.totals(a)[0], 401); self.assertEqual(self.totals(b["token"])[0], 200)

    def test_closed_enrollment_tokens_and_wrong_login(self):
        c, tok = self.account("josh")
        self.assertEqual(self.call("POST", "register", {**c, "name": "another"})[0], 403)
        self.assertEqual(self.call("POST", "register", {**c, "invite": "bad"})[0], 403)
        self.assertEqual(self.call("POST", "login", {**c, "password": "different"})[0], 401)
        self.assertEqual(self.totals(None)[0], 401)
        with closing(connect(self.path)) as db, db:
            self.assertEqual(db.execute("SELECT hash FROM sessions").fetchone()[0], digest(tok))
            self.assertNotEqual(db.execute("SELECT verifier FROM accounts").fetchone()[0], c["password"].encode())
            db.execute("UPDATE sessions SET expires=0")
        self.assertEqual(self.totals(tok)[0], 401)

    def test_reset_preserves_history_and_revokes_all_old_sessions(self):
        c, a = self.account("resetme")
        _, b = self.call("POST", "login", c)
        self.call("POST","sync",{"rows":[[self.m,"songs/Recording.m4a","f"]]},a)
        reset_password(self.path,"resetme","another private password")
        for token in (a,b["token"]):
            self.assertEqual(self.totals(token)[0],401)
        self.assertEqual(self.call("POST","login",c)[0],401)
        _, new = self.call("POST","login",{**c, "password":"another private password"})
        self.assertEqual(self.totals(new["token"])[1]["total"],4)

    def test_invalid_batch_all_or_nothing_and_local_date_boundary(self):
        _, t = self.account("dates")
        def push(rows): return self.call("POST", "sync", {"rows": rows}, t)[0]
        valid = [self.m, "songs/christian/A.m4a", "1"]
        for bad in [[self.m, "../bad.m4a", "1"], [self.m, "songs/A.m4a", "ffffffffffffffff"],
                    [self.m, "songs/A.m4a", "0"], [True, "songs/A.m4a", "1"]]:
            self.assertEqual(push([valid, bad]), 400)
        self.assertEqual(self.totals(t)[1]["total"], 0)
        # New York midnight falls at 04:00 UTC on July 1.
        from datetime import datetime
        m = int(datetime.fromisoformat("2026-07-01T04:00:00+00:00").timestamp()) // 60
        self.assertEqual(push([[minute, valid[1], "fffffffffffffff"] for minute in (m-1, m)]), 200)
        self.assertEqual(self.totals(t, m-1, m+1)[1]["days"], [["2026-06-30", 60], ["2026-07-01", 60]])
        self.assertEqual(self.totals(t, m+1, m)[0], 400)

    def test_no_public_history_or_cross_origin_requests(self):
        self.assertEqual(self.call("GET", "health")[0], 200)
        self.assertEqual(self.call("OPTIONS", "sync")[0], 200)
        self.assertEqual(self.call("GET", "health", origin="https://elsewhere.invalid")[0], 403)
        self.assertEqual(self.call("POST", "sync", {"account": "someone-else"})[0], 401)

    def test_legacy_devices_keep_syncing_but_cannot_read_history_without_password(self):
        c, _ = self.account("private")
        _, legacy = self.call("POST", "login", {k:v for k,v in c.items() if k != "requestView"})
        self.assertNotIn("viewToken", legacy)
        token = legacy["token"]
        self.assertEqual(self.call("GET","summary",token=token)[0],403)
        self.assertEqual(self.call("POST","activity",{},token)[0],403)
        self.assertEqual(self.call("POST","sync",{"rows":[[self.m,"songs/Row.m4a","f"]]},token)[0],200)
        self.assertEqual(self.call("POST","unlock",{**c,"password":"mistyped"},token)[0],401)
        other, _ = self.account("different"); self.assertEqual(self.call("POST","unlock",other,token)[0],401)
        rc, view = self.call("POST","unlock",c,token)
        self.assertEqual(rc,200); self.assertEqual(set(view),{"viewToken"})
        read = view["viewToken"]
        self.assertEqual(self.call("GET","summary",token=read,query=f"from={self.m}&to={self.m+1}")[1]["total"],4)
        self.assertEqual(self.call("POST","sync",{},read)[0],401)
        with closing(connect(self.path)) as db, db:
            db.execute("UPDATE views SET expires=0 WHERE hash=?", (digest(read),))
        self.assertEqual(self.call("GET","summary",token=read)[0],401)
        _, next_view = self.call("POST","unlock",c,token)
        self.assertEqual(self.call("POST","logout",token=token)[0],200)
        self.assertEqual(self.call("GET","summary",token=next_view["viewToken"])[0],401)

    def test_password_reset_during_signin_leaves_no_old_sessions(self):
        c, token = self.account("concurrent")
        for action in ("login", "unlock"):
            def reset_after_hash(password, salt):
                proof = derive(password, salt)
                with patch("service.derive", derive):
                    reset_password(self.path, c["name"], "new owner passphrase")
                return proof
            with patch("service.derive", reset_after_hash):
                self.assertEqual(self.call("POST", action, c, token)[0],401)
            with closing(connect(self.path)) as db:
                self.assertEqual(db.execute("SELECT count(*) FROM sessions").fetchone()[0],0)
            reset_password(self.path, c["name"], c["password"])
            _, fresh = self.call("POST","login",c); token = fresh["token"]

    def test_scoped_routes_body_bounds_and_no_write_for_an_acknowledged_retry(self):
        self.assertEqual(self.call("GET", "unknown")[0],404)
        self.assertEqual(self.call("GET", "login")[0],405)
        self.assertEqual(self.call("POST", "register", {"note": "a"*2300})[0],413)
        _, t = self.account("retry")
        rows = {"rows":[[self.m, "songs/Repeat.m4a","ff"]]}
        self.assertEqual(self.call("POST","sync",rows,t)[1],{"accepted":1})
        with closing(connect(self.path)) as db:
            before = db.execute("PRAGMA data_version").fetchone()
            self.assertEqual(self.call("POST","sync",rows,t)[1],{"accepted":1})
            self.assertEqual(db.execute("PRAGMA data_version").fetchone(),before)
            plan = db.execute("EXPLAIN QUERY PLAN " + SONG_RANGE, ("uid",1,100,"song")).fetchall()
            self.assertIn("listened_by_song_minute",str(plan))

    def test_local_days_match_minute_reference_including_skipped_and_repeated_dates(self):
        with closing(connect(self.path)) as db:
            db.execute("INSERT INTO accounts VALUES ('qa','qa',X'00',X'00')")
            for name, stamp in [("America/St_Johns","2008-11-02"), ("Pacific/Apia","2011-12-30"),
                                ("America/New_York","2026-03-08"), ("Australia/Lord_Howe","2026-04-05"),
                                ("Asia/Kathmandu","2026-07-01")]:
                z = ZoneInfo(name)
                start = int(datetime.fromisoformat(stamp+"T00:00:00+00:00").timestamp())//60 - 1440
                end = start + 4*1440
                db.executemany("INSERT INTO listened VALUES ('qa',?,'songs/A.m4a',1)",((m,) for m in range(start,end)))
                expected = Counter(datetime.fromtimestamp(m*60,z).date().isoformat() for m in range(start,end))
                got = summary(db,"qa",{"from":[start],"to":[end],"tz":[name]})
                self.assertEqual(got["days"],sorted(expected.items()),name)
                db.execute("DELETE FROM listened")


if __name__ == "__main__":
    unittest.main()
