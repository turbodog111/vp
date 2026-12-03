# VP listening sync

The player is public. The stats service is invite-only, CPU-only, and separate
from all Spark AI services. Its SQLite database defaults to
`~/.local/share/vp-listening/history.sqlite3` on the service host, outside any
web root. Only the service owner and system administrators should have access.
Passwords use salted scrypt. Device credentials are random, stored as hashes
on the server, expire after 180 days, and are revoked independently on logout.
Browser storage holds a scoped session credential, never the password. Treat
scripts on the same Pages origin as trusted; use a dedicated web origin before
hosting untrusted applications alongside VP.

## Operation

On the host, use Python 3.10+ with OpenSSL, venv and user systemd. Copy this
directory to a staging directory and run `sh install-user.sh`. This creates
a user service on **127.0.0.1:18442 only**; it does not enable public access.
Confirm user lingering is enabled for unattended runs. For an approved deployment,
inspect `tailscale funnel status` first. Do not make an existing private serving
port public. With a free HTTPS port and an authorized Funnel operator, mount
only this path:

```sh
tailscale funnel --bg --https=443 --set-path=/vp-stats http://127.0.0.1:18442
```

The production client calls `https://spark-0af9.tail3b3470.ts.net/vp-stats/v1`; it
does not send credentials as cookies or query parameters. Only the VP Pages origin
is allowed by production CORS. A HEALTH request to `/v1/health` is public;
`/v1/summary` without an account token must return 401. To stop publishing this
route, remove just its path (`tailscale funnel --https=443 --set-path=/vp-stats off`),
not the machine's entire Funnel configuration.

From the service directory, run `venv/bin/python service.py invite` to issue a
seven-day, single-use registration code. Deliver it privately; never put it in a URL,
repository, log or shared download. Users choose their own name and password.
On the owner's Mac, `python3.12 server/listening/save_invitation.py ~/Downloads/VP.vp-invite`
writes a fresh invitation to a new owner-only file without printing the code.
For operator-assisted recovery, `venv/bin/python service.py reset-password NAME`
prompts without echo and signs out all devices while preserving listening history.
`venv/bin/python service.py backup /private/path/new.sqlite3` makes a consistent
SQLite backup; keep it private (it contains account and session verifiers). To
restore on a fresh instance, stop the service, restore the backup as the database
with mode 0600, then start the service. Never overwrite a running SQLite database.

## Behavior and tests

Each recording uses its existing canonical `song.path`. A 60-bit mask represents
credited playback seconds within each UTC minute. SQL merges masks atomically
by authenticated account, minute and recording. The client queues immutable
packets and removes them only after the server acknowledges their contents.
Each tab uses unique packet IDs; no last-write-wins totals or cookie-dependent
cross-site logins. Date filters are half-open UTC minute ranges computed from
the viewer's inclusive local dates, including DST changes.

```sh
node --test scripts/test_listening_stats.cjs
python3 -B -m unittest discover -s server/listening
# macOS: two offscreen, separate WKWebView stores; only generated silent audio
python3 -B scripts/check_listening_webkit.py
```

For manual local development set `VP_STATS_DB` to a disposable path outside the
website, start `python3 service.py dev`, and issue an invite against the same
database. The local player uses port 18442 on loopback; production refuses
loopback website origins. Offline packets are private browser data, not a
replacement for a server backup. Past listening before enrollment cannot be inferred.
