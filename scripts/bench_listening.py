"""Time the production query against generated history, never a user's database."""
from contextlib import closing
from pathlib import Path
from statistics import median
import hashlib
import json
import sys
import tempfile
import time

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "server/listening"))
from service import connect, initialize, summary


def main():
    start, days = 29448000, 180
    params = {"from": [start], "to": [start + days * 1440], "tz": ["America/New_York"]}
    with tempfile.TemporaryDirectory() as tmp:
        path = Path(tmp) / "bench.sqlite3"
        initialize(path)
        with closing(connect(path)) as db:
            db.execute("INSERT INTO accounts VALUES ('fixture','fixture',X'00',X'00')")
            db.executemany("INSERT INTO listened VALUES ('fixture',?,?,?)",
                           ((start + day*1440 + m, f"songs/{(day*480+m)//4 % 120}.m4a", 2**60-1)
                            for day in range(days) for m in range(480)))
            db.commit()
            for label, song in [("leaderboard", None), ("one recording", "songs/8.m4a")]:
                times = []
                for _ in range(6):
                    t = time.perf_counter()
                    data = summary(db, "fixture", params, song)
                    times.append((time.perf_counter()-t)*1000)
                check = hashlib.sha256(json.dumps(data).encode()).hexdigest()[:12]
                print(f"{label}: {median(times[1:]):.2f} ms, {data['total']} seconds, digest {check}")


if __name__ == "__main__":
    main()
