"""Place a single fresh invitation in a new, owner-readable file without logging it."""
import argparse
import os
from pathlib import Path
import re
import subprocess

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("output", type=Path)
    parser.add_argument("--host", default="xturbo@spark-0af9")
    args = parser.parse_args()
    out = args.output.expanduser()
    if out.resolve().is_relative_to(Path(__file__).resolve().parents[2]):
        parser.error("Choose a private location outside the website.")
    with os.fdopen(os.open(out, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), "w") as dest:
        try:
            code = subprocess.check_output(["ssh", "-o", "BatchMode=yes", "--", args.host,
                '"$HOME/.local/lib/vp-listening/venv/bin/python" "$HOME/.local/lib/vp-listening/service.py" invite'],
                text=True, timeout=15).strip()
            if not re.fullmatch(r"[A-Za-z0-9_-]{32}", code):
                raise RuntimeError("Invalid invitation response.")
            dest.write("VP listening stats: one-time invitation\n\n" + code +
                       "\n\nOpen VP > Stats > Create account. Choose your account name and password and enter this code.\n"
                       "On other devices, use Sign in with the same account; do not create a second account.\n"
                       "This code expires after seven days and can only be used once.\n")
        except Exception:
            out.unlink(missing_ok=True)
            raise
