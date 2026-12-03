#!/bin/sh
# The distro's user systemd can silently omit mount protections. Bubblewrap
# makes these paths explicit and fails closed if it cannot construct them.
set -eu
case "${1:-serve}" in
  serve) set -- /app/service.py serve ;;
  --check) set -- -c '
import os, socket, sqlite3, tempfile
from pathlib import Path
from zoneinfo import ZoneInfo
import waitress
assert os.statvfs("/app").f_flag & os.ST_RDONLY
assert not os.statvfs("/data").f_flag & os.ST_RDONLY
assert not Path("/home").exists() and not Path("/run/user").exists()
assert Path("/app/service.py").is_file()
ZoneInfo("America/New_York")
with tempfile.TemporaryDirectory() as d, sqlite3.connect(d+"/test") as db:
    db.execute("CREATE TABLE fixture(n)")
with socket.socket() as s:
    s.bind(("127.0.0.1", 0))
print("VP filesystem isolation, runtime and loopback check passed.")
' ;;
  *) exit 2 ;;
esac
exec /usr/bin/bwrap --die-with-parent --new-session --unshare-pid --unshare-ipc --unshare-uts --cap-drop ALL \
  --ro-bind /usr/bin /usr/bin --ro-bind /usr/lib /usr/lib --ro-bind-try /usr/lib64 /usr/lib64 \
  --ro-bind /usr/share/zoneinfo /usr/share/zoneinfo --symlink usr/lib /lib --symlink usr/lib64 /lib64 \
  --symlink usr/bin /bin --proc /proc --dev /dev --tmpfs /tmp \
  --ro-bind "$HOME/.local/lib/vp-listening" /app --bind "$HOME/.local/share/vp-listening" /data \
  --clearenv --setenv HOME /tmp --setenv PATH /usr/bin --setenv LANG C.UTF-8 \
  --setenv VP_STATS_DB /data/history.sqlite3 --chdir /app \
  /app/venv/bin/python -I -B "$@"
