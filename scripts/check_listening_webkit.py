"""Runs only silent fixture audio, two disposable WebKit stores, and a temporary account DB."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json
import os
import subprocess
import sys
import tempfile
from urllib.parse import unquote, urlsplit
from wsgiref.simple_server import make_server, WSGIRequestHandler

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "server/listening"))
from service import application, initialize, invite


class Quiet(WSGIRequestHandler):
    def log_message(self, *args):
        pass


class FixtureHTTP(ThreadingHTTPServer):
    def handle_error(self, request, client_address):
        if not isinstance(sys.exc_info()[1], (BrokenPipeError, ConnectionResetError)):
            super().handle_error(request, client_address)


def main():
    with tempfile.TemporaryDirectory() as tmp:
        temp = Path(tmp)
        db = temp / "qa.sqlite3"
        initialize(db)
        subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "lavfi", "-i",
                        "anullsrc=r=44100:cl=stereo", "-t", "45", "-c:a", "aac", str(temp / "silent.m4a")], check=True)
        silent = (temp / "silent.m4a").read_bytes()
        recordings = ["QA - Silent clock.m4a", "QA - Traveling Voices Slow Glide.m4a"]
        spatial_requests = []

        class Site(SimpleHTTPRequestHandler):
            def log_message(self, *args):
                pass

            def do_GET(self):
                name = unquote(urlsplit(self.path).path)
                if name.startswith("/songs/spatial/"):
                    spatial_requests.append(Path(name).name)
                if name in ("/songs/manifest.json", "/songs/christian/manifest.json"):
                    items = [{"name": n, "size": len(silent), "type": "file"} for n in recordings]
                    buf = json.dumps(items if name == "/songs/manifest.json" else []).encode()
                    self.send_response(200); self.send_header("Content-Type", "application/json")
                    self.send_header("Content-Length", str(len(buf))); self.end_headers(); self.wfile.write(buf)
                elif name.endswith((".m4a", ".mp3", ".mp4")):
                    if name not in ["/songs/" + n for n in recordings]:
                        self.send_error(404); return
                    import re
                    chunk = re.fullmatch(r"bytes=(\d+)-(\d*)", self.headers.get("Range", ""))
                    a = int(chunk[1]) if chunk else 0
                    b = min(len(silent) - 1, int(chunk[2]) if chunk and chunk[2] else len(silent)-1)
                    self.send_response(206 if chunk else 200); self.send_header("Content-Type", "audio/mp4")
                    if chunk:
                        self.send_header("Content-Range", f"bytes {a}-{b}/{len(silent)}")
                    self.send_header("Accept-Ranges", "bytes"); self.send_header("Content-Length", str(b-a+1))
                    self.end_headers(); self.wfile.write(silent[a:b+1])
                elif name == "/qa/verify-cold":
                    self.send_response(409 if spatial_requests else 204)
                    self.end_headers()
                else:
                    super().do_GET()

        binary = temp / "qa"
        subprocess.run(["swiftc", "-parse-as-library", str(ROOT/"scripts/listening_webkit.swift"), "-o", str(binary)], check=True)
        with make_server("127.0.0.1", 18442, application(db, dev=True), handler_class=Quiet) as api, FixtureHTTP(
                ("127.0.0.1", 0), partial(Site, directory=str(ROOT))) as site:
            for server in (site, api):
                Thread(target=server.serve_forever, daemon=True).start()
            subprocess.run([str(binary), f"http://127.0.0.1:{site.server_port}/"],
                           env={**os.environ, "VP_QA_INVITE": invite(db)}, timeout=90, check=True)
            assert sorted(spatial_requests) == sorted(["DDF_travel_jumpy_slow_glide.json",
                                                       "ddf_dual_lyrics.json","ddf_lead_maps.json"]), spatial_requests
            print("Spatial theater: zero startup requests; selecting it fetched each required original file once.")


if __name__ == "__main__":
    main()
