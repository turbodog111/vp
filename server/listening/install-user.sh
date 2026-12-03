#!/bin/sh
# Run as the service owner. No root or GPU dependencies.
set -eu
umask 077
test -x /usr/bin/bwrap || { echo 'Bubblewrap is required; refusing an unconfined installation.' >&2; exit 1; }
here=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
home="$HOME/.local/lib/vp-listening"
mkdir -p "$home" "$HOME/.config/systemd/user" "$HOME/.local/share/vp-listening"
python3 -c 'import hashlib; assert hasattr(int, "bit_count") and hasattr(hashlib, "scrypt")'
if [ ! -x "$home/venv/bin/python" ]; then python3 -m venv "$home/venv"; fi
"$home/venv/bin/python" -m pip install --disable-pip-version-check --require-hashes --only-binary=:all: -r "$here/requirements.txt"
install -m 600 "$here/service.py" "$home/service.py"
install -m 700 "$here/run-confined.sh" "$home/run-confined.sh"
sh "$home/run-confined.sh" --check
install -m 600 "$here/vp-listening.service" "$HOME/.config/systemd/user/vp-listening.service"
systemctl --user daemon-reload
systemctl --user enable vp-listening.service
systemctl --user restart vp-listening.service
