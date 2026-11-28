"""Prepare full source films for the existing Your Reality edits.

Download the video-only streams with yt-dlp --write-info-json -o '%(id)s.%(ext)s'
into RAW. OUTPUT is a release staging directory, not the Pages tree. The existing
audio receipts determine both source identity and all edit boundaries.
"""
import argparse
import hashlib
import json
import subprocess
from fractions import Fraction
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).resolve().parents[1]
TAG = "your-reality-videos-v1"


def digest(path):
    with path.open("rb") as handle:
        return hashlib.file_digest(handle, "sha256").hexdigest()


def probe(path):
    return json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)
    ]))


def export(source, dest, start, duration, copy):
    command = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-nostdin", "-y"]
    if start:
        command += ["-ss", str(start)]
    command += ["-i", str(source), "-t", str(duration), "-map", "0:v:0", "-an", "-sn", "-dn",
                "-map_metadata", "-1", "-map_chapters", "-1"]
    if copy:
        command += ["-c:v", "copy"]
    else:
        # A cut between keyframes must decode forward to the real first picture.
        command += ["-c:v", "libx264", "-threads", "4", "-preset", "fast", "-crf", "17",
                    "-pix_fmt", "yuv420p", "-fps_mode", "passthrough"]
    subprocess.run(command + ["-movflags", "+faststart", str(dest)], check=True)


def audio_packet_hash(path):
    result = subprocess.check_output(["ffmpeg", "-v", "error", "-i", str(path), "-map", "0:a:0",
                                      "-c:a", "copy", "-f", "hash", "-hash", "sha256", "pipe:1"])
    return result.decode().strip().split("=")[1].lower()


def attach_soundtrack(movie, audio):
    # A standalone download should sound like VP. In-app the film is muted.
    # Mux after the picture edit so no seek, -t or keyframe trim touches the audio.
    with TemporaryDirectory(dir=movie.parent) as temp:
        final = Path(temp)/movie.name
        subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(movie), "-i", str(audio),
                        "-map", "0:v:0", "-map", "1:a:0", "-c", "copy", "-map_metadata", "-1",
                        "-map_chapters", "-1", "-movflags", "+faststart", str(final)], check=True)
        packet_hash = audio_packet_hash(final)
        if packet_hash != audio_packet_hash(audio):
            raise ValueError(f"{movie.name}: AAC packets changed while muxing")
        a = next(s for s in probe(final)["streams"] if s["codec_type"] == "audio")
        master = next(s for s in probe(audio)["streams"] if s["codec_type"] == "audio")
        if a["codec_name"] != "aac" or any(abs(float(a[k])-float(master[k])) > .0011
                                          for k in ("start_time","duration")):
            raise ValueError(f"{movie.name}: audio edit list changed")
        final.replace(movie)
        return packet_hash


def frame(path, at):
    return subprocess.check_output([
        "ffmpeg", "-loglevel", "error", "-nostdin", "-ss", f"{at:.8f}", "-i", str(path),
        "-map", "0:v:0", "-frames:v", "1", "-vf", "scale=128:72", "-pix_fmt", "gray",
        "-f", "rawvideo", "pipe:1"
    ])


def check_frames(source, dest, start, duration, fps):
    # The first decoded frame after a timestamp can differ by one source frame
    # after a non-keyframe edit. Check its immediate neighbors, never another shot.
    for at in (0, duration * .25, duration * .60, duration - .4):
        observed = frame(dest, at)
        errors = []
        for offset in (0, 1/fps, -1/fps):
            reference = frame(source, max(0, start + at + offset))
            if len(observed) == 128*72 and len(reference) == len(observed):
                errors.append(sum(abs(a-b) for a, b in zip(observed, reference))/len(observed))
            if errors and min(errors) < 2.5:
                break
        if not errors or min(errors) >= 2.5:
            raise ValueError(f"{dest.name}: wrong source frame at {at:.3f}s ({errors})")


def prepare(raw, out, key, rec):
    source_id = parse_qs(urlsplit(rec["source"]).query)["v"][0]
    info = json.loads((raw / (source_id + ".info.json")).read_text())
    if info["id"] != source_id or info.get("extractor_key") != "Youtube" or info["channel"] != rec["sourceChannel"]:
        raise ValueError(f"Wrong YouTube upload for {key}")
    source = raw / (source_id + "." + info["ext"])
    audio = ROOT / rec["recording"]
    if rec["outputAudioSha256"] != digest(audio):
        raise ValueError(f"{key}: the published audio no longer matches the edit receipt")
    source_v = next(s for s in probe(source)["streams"] if s["codec_type"] == "video")
    fps = Fraction(source_v["r_frame_rate"])
    start, duration = rec.get("trimStart", 0), rec["duration"]
    if abs(float(probe(audio)["format"]["duration"])-duration) > .035:
        raise ValueError(f"{key}: audio duration differs from the edit receipt")
    dest = out / (key + ".mp4")
    copy = not start and source_v["codec_name"] == "h264" and source_v["pix_fmt"] == "yuv420p"
    export(source, dest, start, duration, copy)
    streams = probe(dest)["streams"]
    tolerance = max(.035, 2.2/float(fps))
    if copy and abs(float(streams[0]["duration"])-duration) > tolerance:
        copy = False
        export(source, dest, start, duration, copy)
        streams = probe(dest)["streams"]
    if len(streams) != 1 or streams[0]["codec_name"] != "h264":
        raise ValueError(f"{key}: expected one silent H.264 video stream")
    packet_hash = attach_soundtrack(dest, audio)
    v = next(s for s in probe(dest)["streams"] if s["codec_type"] == "video")
    if (abs(float(v["start_time"])) > 1/float(fps) or
        abs(float(v["duration"])-duration) > tolerance or
        (v["width"], v["height"]) != (source_v["width"], source_v["height"])):
        raise ValueError(f"{key}: incorrect output dimensions or timeline")
    check_frames(source, dest, start, duration, float(fps))
    return {"recording": rec["recording"], "source": rec["source"], "channel": info["channel"],
            "sourceTitle": info["title"], "youtubeFormat": info["format_id"],
            "sourceVideoSha256": digest(source), "recordingSha256": rec["outputAudioSha256"],
            "aacPacketSha256": packet_hash,
            "startInUpload": start, "audioDuration": duration, "videoDuration": float(v["duration"]),
            "width": v["width"], "height": v["height"], "fps": str(fps),
            "encoding": "H.264 stream copy" if copy else "frame-accurate H.264 encode",
            "asset": dest.name, "bytes": dest.stat().st_size, "sha256": digest(dest)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("raw", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    entries = []
    for path in sorted((ROOT/"songs/imports").glob("your-reality*.json")):
        rec = json.loads(path.read_text())
        if urlsplit(rec["source"]).hostname != "www.youtube.com":
            continue
        entry = prepare(args.raw, args.output, path.stem, rec)
        entries.append(entry)
        print(entry["asset"], entry["encoding"], entry["videoDuration"], "s", flush=True)
    receipt = {"release": TAG, "videos": entries}
    (args.output/"your-reality-sources.json").write_text(json.dumps(receipt, indent=2, ensure_ascii=False)+"\n")


if __name__ == "__main__":
    main()
