"""Builds the voice track + timing.json from el/L*.mp3 and el/L*.json (ElevenLabs word timings)."""
import json, subprocess, numpy as np, sys
sys.path.insert(0, "/home/claude/p10")
from script import TEMPO, SCENES, SEGS
SR = 48000
EL = "/home/claude/p10/el/"

def load(path, tempo):
    af = f"atempo={tempo},highpass=f=75,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2,equalizer=f=3200:t=q:w=1.2:g=2"
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-af", af, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()

out = {"lines": {}, "scenes": {}}
chunks = []
t = 0.0
for scene, lid, lead, tail in SCENES:
    words = [w for w in json.load(open(EL + lid + ".json"))["words"] if w["type"] == "word"]
    close = max([i for i, w in enumerate(words[:5]) if w["text"].endswith("]")], default=-1)
    words = words[close + 1:]
    assert sum(n for _, n in SEGS[lid]) == len(words), (lid, sum(n for _, n in SEGS[lid]), len(words), [w["text"] for w in words])
    x = load(EL + lid + ".mp3", TEMPO)
    # trim: from 60 ms before first word to 250 ms after last word (in stretched time)
    w0 = 0.04; w1 = words[-1]["end"] / TEMPO + 0.25
    x = x[int(w0 * SR): int(w1 * SR)]
    rms = np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2)) + 1e-9
    x = x * (10 ** (-18 / 20) / rms)
    x = x * np.minimum(1, np.linspace(0, 1, len(x)) * 400) * np.minimum(1, np.linspace(1, 0, len(x)) * 200)
    s0 = t; start = s0 + lead
    segs = []; i = 0
    for cap, n in SEGS[lid]:
        ws = words[i:i + n]; i += n
        segs.append({"cap": cap, "t0": round(ws[0]["start"] / TEMPO - w0, 3), "t1": round(ws[-1]["end"] / TEMPO - w0, 3)})
    for a, b in zip(segs, segs[1:]): a["t1"] = round(max(a["t1"], b["t0"] - 0.02), 3)
    dur = len(x) / SR
    out["lines"][lid] = {"start": round(start, 3), "end": round(start + dur, 3), "segs": segs}
    chunks.append((start, x))
    t = start + dur + tail
    out["scenes"][scene] = [round(s0, 3), round(t, 3)]
out["T"] = round(t, 3)
V = np.zeros(int((t + 0.5) * SR), np.float32)
for st, x in chunks: V[int(st * SR): int(st * SR) + len(x)] += x
np.save("/home/claude/p10/voice.npy", V)
json.dump(out, open("/home/claude/p10/timing.json", "w"), indent=1)
print("T =", out["T"])
for k, v in out["scenes"].items(): print(k, v)
