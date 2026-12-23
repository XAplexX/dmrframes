"""Synth score + sound design for Part 10, mixed under the voice. Writes mix.wav (48k stereo) at -14 LUFS."""
import json, numpy as np, subprocess
from scipy import signal
SR = 48000
TJ = json.load(open("/home/claude/n1/timing.json"))
T = TJ["T"]; N = int((T + 0.6) * SR)
V = np.load("/home/claude/n1/voice.npy")[:N]; V = np.pad(V, (0, N - len(V)))
rng = np.random.RandomState(7)
S = lambda lid, i: TJ["lines"][lid]["start"] + TJ["lines"][lid]["segs"][i]["t0"] - 0.05
s0 = lambda k: TJ["scenes"][k][0]; s1 = lambda k: TJ["scenes"][k][1]

def tt(n): return np.arange(n) / SR
def nz(n): return rng.randn(n)
def bq(x, kind, f, order=2):
    f = np.atleast_1d(f) / (SR / 2); f = np.clip(f, 1e-4, 0.999)
    return signal.sosfilt(signal.butter(order, f if len(f) > 1 else f[0], kind, output="sos"), x)
lp = lambda x, f: bq(x, "low", f); hp = lambda x, f: bq(x, "high", f); bp = lambda x, a, b: bq(x, "band", [a, b])
def fade(x, a=0.005, b=0.02):
    n = len(x); ia, ib = min(n, int(a * SR)), min(n, int(b * SR)); y = x.copy()
    if ia: y[:ia] *= np.linspace(0, 1, ia)
    if ib: y[-ib:] *= np.linspace(1, 0, ib)
    return y
def brown(n): x = np.cumsum(rng.randn(n)); x = hp(x, 20); return x / (np.abs(x).max() + 1e-9)
IR = (nz(int(1.6 * SR)) * np.exp(-tt(int(1.6 * SR)) * 3.2)); IR = lp(IR, 5000); IR /= np.sqrt(np.sum(IR ** 2))
def verb(x, mix=0.3): w = signal.fftconvolve(x, IR)[: len(x) + int(1.6 * SR)] * 0.5; y = np.pad(x, (0, len(w) - len(x))); return y * (1 - mix) + w * mix

class Bus:
    def __init__(self): self.x = np.zeros((N, 2))
    def add(self, sig, t, g=1.0, pan=0.0):
        i = int(t * SR);
        if i >= N or i + len(sig) <= 0: return
        if i < 0: sig = sig[-i:]; i = 0
        j = min(N, i + len(sig)); s = sig[: j - i] * g
        self.x[i:j, 0] += s * np.sqrt(0.5 * (1 - pan)); self.x[i:j, 1] += s * np.sqrt(0.5 * (1 + pan))
mus, sfx, amb = Bus(), Bus(), Bus()

# ---------------- instruments
def pnote(f, g=0.05, dur=2.2):
    n = int(dur * SR); x = tt(n); y = sum(np.sin(2 * np.pi * f * h * x) * a * np.exp(-x * (1.8 + h)) for h, a in [(1, 1), (2, 0.45), (3, 0.2), (4, 0.08)])
    return fade(y * g, 0.003, 0.1)
def saw(f, n): x = tt(n); return sum(np.sin(2 * np.pi * f * k * x) / k for k in range(1, 9))
def pad(t0, t1, ch, g=0.03, cut=1000):
    n = int((t1 - t0) * SR); y = sum(saw(f * (1 + d), n) for f in ch for d in (-0.003, 0.003)); y = lp(y, cut) * g / len(ch)
    mus.add(fade(y, 0.4, 0.5), t0, 1.0)
def sq(f, dur, g=0.04, dec=6.0):
    n = int(dur * SR); x = tt(n); y = sum(np.sin(2 * np.pi * f * h * x) / h for h in (1, 3, 5, 7)); return fade(lp(y, 2600) * np.exp(-x * dec) * g, 0.003, 0.03)
def kick(g=0.5): n = int(0.35 * SR); x = tt(n); f = 50 + 110 * np.exp(-x * 30); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 9) * g
def snare(g=0.12): n = int(0.18 * SR); x = tt(n); return fade(bp(nz(n), 1200, 7000) * np.exp(-x * 22) * g + np.sin(2 * np.pi * 190 * x) * np.exp(-x * 30) * g * 0.6, 0.001, 0.02)
def hat(g=0.03): n = int(0.05 * SR); return fade(hp(nz(n), 7000) * np.exp(-tt(n) * 80) * g, 0.0005, 0.01)
def boom(g=0.4, dur=1.4, f=48): n = int(dur * SR); x = tt(n); fr = f * (1 + 0.6 * np.exp(-x * 8)); return (np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-x * 2.6) + lp(nz(n), 200) * np.exp(-x * 9) * 0.5) * g
def click(g=0.1, f=2500): n = int(0.02 * SR); return fade(bp(nz(n), f * 0.6, min(f * 1.6, 20000)) * np.exp(-tt(n) * 200) * g, 0.0005, 0.005)
def whoosh(dur=0.35, g=0.07):
    n = int(dur * SR); x = nz(n); env = np.sin(np.linspace(0, np.pi, n)) ** 2
    return fade(bp(x, 600, 5000) * env * g, 0.01, 0.03)
def pop(g=0.07): n = int(0.12 * SR); x = tt(n); f = 900 * np.exp(-x * 25) + 300; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 30) * g
def riser(dur, g=0.05): n = int(dur * SR); x = tt(n); f = np.geomspace(200, 1800, n); return fade((np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4 + bp(nz(n), 1000, 6000) * 0.6) * (x / dur) ** 2 * g, 0.01, 0.02)
def tick(g=0.05): return click(g, 3500)
def paper(g=0.12): n = int(0.22 * SR); return fade(bp(nz(n), 1500, 8000) * np.sin(np.linspace(0, np.pi, n)) ** 2 * g, 0.004, 0.04)
def chaching(g=0.05):
    n = int(0.9 * SR); x = tt(n); b = (np.sin(2 * np.pi * 2093 * x) + 0.7 * np.sin(2 * np.pi * 2637 * x)) * np.exp(-x * 5) * g
    c = np.zeros(n); c[:int(0.02 * SR)] = click(g * 1.5, 2500)[: int(0.02 * SR)]; return b + c
def sting(g=0.06):  # TV news sting
    out = np.zeros(int(1.0 * SR))
    for k, f in enumerate([523.3, 659.3, 784.0]): s = sq(f, 0.5, g, 5); i = int(k * 0.09 * SR); out[i:i + len(s)] += s
    return out
def crowd(dur, g=0.03):  # far-off agitated crowd: band-limited noise with jittery swells (no speech)
    n = int(dur * SR); x = bp(nz(n), 300, 2200); m = np.abs(lp(nz(n), 6)); m /= m.max() + 1e-9; return fade(x * (0.4 + 0.6 * m) * g, 0.3, 0.3)
def heartbeat(t0, t1, g=0.4, bpm=80):
    for k in np.arange(t0, t1, 60 / bpm): mus.add(kick(0.5 * g), k, 1.0); mus.add(kick(0.32 * g), k + 0.24, 1.0)
def synthpop(t0, t1, chords, bpm=112, g=1.0, drums=True):
    beat = 60 / bpm; k = t0; i = 0
    while k < t1 - 0.1:
        ch = chords[(i // 8) % len(chords)]
        mus.add(sq(ch[0] / 2, beat * 0.45, 0.05 * g, 5), k, 1.0)
        mus.add(sq(ch[[0, 1, 2, 1][i % 4]] * 2, beat * 0.4, 0.022 * g, 9), k, 1.0, 0.3 * np.sin(i))
        if drums:
            if i % 4 == 0: mus.add(kick(0.42 * g), k, 1.0)
            if i % 4 == 2: mus.add(snare(0.1 * g), k, 1.0)
            mus.add(hat(0.03 * g), k, 1.0, 0.2)
        k += beat / 2; i += 1
Am, F, C, G, Dm, E = [220.0, 261.6, 329.6], [174.6, 220.0, 261.6], [261.6, 329.6, 392.0], [196.0, 246.9, 293.7], [146.8, 174.6, 220.0], [164.8, 207.7, 246.9]
D_, A_, Bm, G2 = [293.7, 370.0, 440.0], [220.0, 277.2, 329.6], [246.9, 293.7, 370.0], [196.0, 246.9, 293.7]
Bb, Em = [233.1, 293.7, 349.2], [164.8, 196.0, 246.9]
D_, A_, Bm, G2 = [293.7, 370.0, 440.0], [220.0, 277.2, 329.6], [246.9, 293.7, 370.0], [196.0, 246.9, 293.7]

def slide(f0, f1, dur, g=0.04):
    n = int(dur * SR); f = np.geomspace(f0, f1, n); ph = 2 * np.pi * np.cumsum(f) / SR
    y = sum(np.sin(ph * h) / h for h in (1, 2, 3)) * (1 + 0.3 * np.sin(2 * np.pi * 6 * tt(n))); return fade(lp(y, 2000) * g, 0.01, 0.06)
def cheer(dur, g=0.04):
    n = int(dur * SR); x = bp(nz(n), 500, 5000); m = 0.5 + 0.5 * np.abs(lp(nz(n), 3)) / 0.05; m = np.clip(m / m.max(), 0.3, 1)
    return fade(x * m * g, 0.4, 0.6)
def beep(f, dur=0.12, g=0.03): n = int(dur * SR); return fade(np.sin(2 * np.pi * f * tt(n)) * g, 0.003, 0.01)
def modem_screech(dur=1.6, g=0.03):  # dial-up handshake: tones, chirps, hiss (synthesized)
    n = int(dur * SR); x = tt(n); y = np.zeros(n)
    seg_ = lambda a, b: (x >= a) & (x < b)
    y += seg_(0, 0.25) * np.sin(2 * np.pi * 2100 * x)
    y += seg_(0.25, 0.6) * np.sin(2 * np.pi * (1200 + 600 * np.sign(np.sin(2 * np.pi * 14 * x))) * x)
    y += seg_(0.6, 1.0) * np.sin(2 * np.pi * np.cumsum(np.where(seg_(0.6, 1.0), 900 + 1400 * ((x * 9) % 1), 0)) / SR)
    y += seg_(1.0, dur) * bp(nz(n), 1500, 4000) * 1.2
    return fade(y * g, 0.005, 0.08)
def firework(g=0.06):
    n = int(1.2 * SR); x = tt(n); return fade(boom(g * 0.6, 1.2, 70)[:n] + hp(nz(n), 3000) * np.exp(-x * 3) * (np.abs(lp(nz(n), 40)) > 0.02) * g * 0.6, 0.002, 0.1)
def glitch(dur, g=0.04):
    n = int(dur * SR); y = np.zeros(n); step = int(0.04 * SR)
    for i in range(0, n - step, step): y[i:i + step] = (bp(nz(step), 300 + 3000 * rng.rand(), 6000) if rng.rand() > 0.4 else np.sin(2 * np.pi * (200 + 800 * rng.rand()) * tt(step)))
    return fade(y * g, 0.005, 0.05)

# ---------------- cues (3 Months Asleep, Part 1)
L = lambda lid, n: [S(lid, i) for i in range(n)]
SE = lambda lid, i: TJ["lines"][lid]["start"] + TJ["lines"][lid]["segs"][i]["t1"]
HK, CR, BK, BL, LG, AL = L("H1", 4), L("A1", 4), L("B1", 4), L("C1", 4), L("D1", 4), L("E1", 4)
ST, SH, RI, ON, FO = L("F1", 5), L("G1", 4), L("K1", 3), L("L1", 3), L("M1", 2)
BR, NW, OM = L("P1", 4), L("N1", 5), L("Q1", 8)
def hum(t0, t1, g=0.012): amb.add(fade(lp(nz(int((t1 - t0) * SR)), 300) * g, 0.3, 0.3), t0, 1.0)
tension = lambda a, b, g=0.03: pad(a, b, [110, 130.8, 155.6], g, 650)
eerie = lambda a, b, g=0.03: pad(a, b, [116.5, 138.6, 164.8], g, 600)
def arp(a, b, notes, step=0.55, g=0.03):
    for i, k in enumerate(np.arange(a, b, step)): mus.add(verb(pnote(notes[i % len(notes)], g, 2.0), 0.4), k, 1.0)
def monitor(a, b, g=0.011):
    for k in np.arange(a + 0.2, b, 0.9): sfx.add(beep(1046, 0.07, g), k, 1.0)
# HOOK
synthpop(0.0, s1("hook"), [Am, F, C_ if 'C_' in globals() else Dm, E], 118, 0.45); sfx.add(sting(0.035), 0.05, 1.0); monitor(0, s1("hook"))
mus.add(boom(0.2, 1.0, 46), SE("H1", 3) + 0.05, 1.0)
# BROKE (lonely night apartment)
pad(s0("broke"), s1("broke"), [110, 130.8, 164.8], 0.026, 600); amb.add(fade(lp(nz(int((s1("broke") - s0("broke")) * SR)), 400) * 0.01, 0.3, 0.3), s0("broke"), 1.0)
arp(s0("broke") + 0.3, s1("broke"), [220, 261.6, 329.6, 261.6], 0.7, 0.02); sfx.add(paper(0.04), BR[3], 1.0)
# CRASH
hum(s0("crash"), CR[2], 0.02); sfx.add(riser(max(0.4, CR[2] - s0("crash") - 0.2), 0.016), s0("crash") + 0.2, 1.0)
for k in (CR[1] - 0.3, CR[1] + 0.2): sfx.add(beep(392, 0.35, 0.02), k, 1.0)
sfx.add(boom(0.16, 0.4, 40), SE("A1", 1) - 0.12, 1.0); sfx.add(glitch(0.15, 0.02), SE("A1", 1) - 0.1, 1.0)
eerie(CR[3] - 0.2, s1("crash"), 0.02)
# BANK / BILL (hospital)
monitor(s0("bank"), s1("bill")); pad(s0("bank"), s1("bank"), [146.8, 185.0, 220.0], 0.024, 800)
sfx.add(pop(0.05), BK[2], 1.0)
tension(s0("bill"), s1("bill"), 0.026); sfx.add(paper(0.06), BL[1] + 0.1, 1.0); mus.add(boom(0.2, 1.1, 44), SE("C1", 3) + 0.05, 1.0)
# LAUGH
arp(s0("laugh"), LG[3], [440, 523.3, 659.3, 523.3], 0.4, 0.024); tension(LG[3], s1("laugh"), 0.022)
# ALWAYS (eerie)
eerie(s0("always"), s1("always"), 0.032); sfx.add(riser(1.0, 0.01), AL[3] - 0.6, 1.0); mus.add(boom(0.2, 1.4, 42), SE("E1", 3) + 0.08, 1.0)
# NEWS
tension(s0("news"), s1("news"), 0.026); sfx.add(beep(784, 0.12, 0.014), s0("news") + 0.1, 1.0); sfx.add(beep(1046, 0.12, 0.014), s0("news") + 0.25, 1.0)
mus.add(boom(0.2, 1.1, 46), SE("N1", 4) + 0.05, 1.0)
# STREET
amb.add(fade(lp(nz(int((s1("street") - s0("street")) * SR)), 900) * 0.016, 0.3, 0.3), s0("street"), 1.0)
tension(s0("street"), s1("street"), 0.024); sfx.add(pop(0.05), ST[1], 1.0); sfx.add(pop(0.05), ST[3], 1.0)
# SHRINK
for k in np.arange(SH[1], SH[1] + 1.2, 0.15): sfx.add(tick(0.025), k, 1.0)
tension(s0("shrink"), SH[3], 0.03); sfx.add(riser(0.8, 0.012), SH[3] - 0.7, 1.0); mus.add(boom(0.22, 1.2, 46), SE("G1", 3) + 0.05, 1.0)
# RICH
pad(s0("rich"), s1("rich"), [146.8, 185.0, 220.0], 0.034, 900); arp(RI[2], s1("rich"), [587.3, 740, 880, 740], 0.3, 0.03); sfx.add(chaching(0.0001), RI[2], 1.0)
# ONLY
eerie(s0("only"), s1("only"), 0.032); hum(s0("only"), s1("only"), 0.014); mus.add(boom(0.2, 1.2, 42), SE("L1", 2) + 0.05, 1.0)
# OLD MAN (night, eerie)
hum(s0("oldman"), s1("oldman"), 0.014); eerie(s0("oldman"), s1("oldman"), 0.03); sfx.add(riser(1.4, 0.012), OM[6] - 1.0, 1.0); mus.add(boom(0.22, 1.5, 40), SE("Q1", 7) + 0.08, 1.0)
for k in np.arange(OM[2], OM[3] + 0.4, 0.45): sfx.add(kick(0.05), k, 1.0)
# FOLLOW
pad(s0("follow"), T - 0.1, Am, 0.032)
for i, k in enumerate(np.arange(s0("follow") + 0.2, T - 0.4, 0.5)): mus.add(verb(pnote([Am, F, Dm, E][(i // 4) % 4][[0, 2, 1, 2][i % 4]], 0.038, 2.0), 0.35), k, 1.0)
sfx.add(pop(0.06), FO[0], 1.0)
cuts = [s0(x) for x in ("broke", "crash", "bank", "bill", "laugh", "always", "news", "street", "shrink", "rich", "only", "oldman", "follow")]
for k in cuts: sfx.add(whoosh(0.3, 0.045), k - 0.12, 1.0)

# ---------------- mix: duck the bed under the voice so every word stays clear
BED = mus.x * 1.0 + sfx.x * 1.0 + amb.x * 1.0
venv = np.sqrt(lp(V ** 2, 12).clip(0)); venv /= venv.max() + 1e-9
need = 1 - 0.55 * np.clip(venv * 4, 0, 1); need = lp(need, 8)
BED *= need[:, None]
def lufs(x):
    import pyloudnorm as pyln; return pyln.Meter(SR).integrated_loudness(x)
Vst = np.stack([V, V], 1) * 0.92
mix = Vst + BED
g = 10 ** ((-14.3 - lufs(mix)) / 20); mix *= g
peak = np.abs(mix).max(); lim = 10 ** (-1.5 / 20)
if peak > lim: mix *= np.minimum(1, lim / (np.abs(mix).max(1, keepdims=True) + 1e-9))
np.save("/home/claude/n1/stems.npy", np.stack([V * 0.92 * g, BED.mean(1) * g]))
import soundfile as sf; sf.write("/home/claude/n1/mix.wav", mix.astype(np.float32), SR)
print("LUFS", round(lufs(mix), 2), "peak dB", round(20 * np.log10(np.abs(mix).max()), 2), "dur", round(N / SR, 2))
