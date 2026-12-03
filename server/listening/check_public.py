"""Owner-run public TLS smoke test. Never signs in as a real user or logs credentials."""
from contextlib import closing
import http.client
import ipaddress
import json
import secrets
import socket
import ssl
import sys
import time

from service import DB, ORIGIN, connect, digest, invite

HOST = "spark-0af9.tail3b3470.ts.net"


def main(relay):
    assert ipaddress.ip_address(relay).is_global
    class Relay(http.client.HTTPSConnection):
        def connect(self):
            raw = socket.create_connection((relay, 443), timeout=10)
            self.sock = ssl.create_default_context().wrap_socket(raw, server_hostname=HOST)

    def call(method, route, expected, body=None, token=None):
        with closing(Relay(HOST, timeout=10)) as client:
            headers = {"Origin": ORIGIN}
            if token:
                headers["Authorization"] = "Bearer " + token
            if body is not None:
                headers["Content-Type"] = "application/json"
            client.request(method, "/vp-stats/v1/" + route, json.dumps(body) if body is not None else None, headers)
            res = client.getresponse()
            assert res.status == expected, (method, route.split("?")[0], res.status)
            assert res.getheader("Access-Control-Allow-Origin") == ORIGIN
            return json.loads(res.read())

    username, password, code = "qa-" + secrets.token_hex(10), secrets.token_urlsafe(24), invite(DB)
    account = None
    try:
        call("GET", "summary", 401)
        a = call("POST","register",200,{"name":username,"password":password,"invite":code})
        account = a["account"]
        b = call("POST","login",200,{"name":username,"password":password})
        assert a["token"] != b["token"] and b["account"] == account
        minute = int(time.time())//60-1
        song = "songs/QA - Silent test.m4a"
        for token, mask in [(a["token"],"f"), (b["token"],"3c"), (a["token"],"f")]:
            call("POST","sync",200,{"rows":[[minute,song,mask]]},token)
        route = f"summary?from={minute}&to={minute+1}&tz=UTC"
        for t in (a["token"],b["token"]):
            assert call("GET",route,200,token=t)["total"] == 6
        assert call("POST","activity",200,{"from":minute,"to":minute+1,"tz":"UTC","song":song},b["token"])["total"] == 6
        call("POST","logout",200,token=a["token"])
        call("GET",route,401,token=a["token"])
        assert call("GET",route,200,token=b["token"])["total"] == 6
    finally:
        with closing(connect(DB)) as db, db:
            if account:
                db.execute("DELETE FROM accounts WHERE id=? AND name=?", (account,username))
            db.execute("DELETE FROM invites WHERE hash=?", (digest(code),))
    print("Public relay TLS, browser origin, two separate sessions, private ranking, retry, activity and logout verified.")


if __name__ == "__main__":
    main(sys.argv[1])
