// usage: node render.js video OUT.mp4 [from to] | node render.js stills OUTDIR t1 t2 ... | node render.js cover OUT.png
const { createCanvas, GlobalFonts } = require("@napi-rs/canvas");
const { spawn } = require("child_process");
const fs = require("fs");
const F = "/home/claude/p10/fonts/";
GlobalFonts.registerFromPath(F + "Poppins-400.ttf", "Poppins"); GlobalFonts.registerFromPath(F + "Poppins-600.ttf", "Poppins"); GlobalFonts.registerFromPath(F + "Poppins-700.ttf", "Poppins"); GlobalFonts.registerFromPath(F + "Poppins-800.ttf", "Poppins");
GlobalFonts.registerFromPath(F + "Caveat-700.ttf", "Caveat"); GlobalFonts.registerFromPath(F + "PermanentMarker-400.ttf", "PermanentMarker");
GlobalFonts.registerFromPath("/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf", "DejaVu Sans Mono");
const K = require("./kit");
const { drawScene, drawHud, coverFrame, T, TJ } = require("./scenes");
const { W, H, rr, clamp } = K;
const FPS = 24;

// ---- captions: one boxed chunk at a time, *highlight* in gold
function captionAt(t) {
  for (const L of Object.values(TJ.lines)) for (const s of L.segs) { const a = L.start + s.t0 - 0.03, b = L.start + s.t1 + 0.12; if (t >= a && t < b) return { cap: s.cap, a }; }
  return null;
}
function drawCaption(c, t) {
  const cp = captionAt(t); if (!cp) return;
  const k = clamp((t - cp.a) / 0.12), sc = 0.9 + 0.1 * k;
  const toks = []; let hl = false; for (const part of cp.cap.split("*")) { if (part) for (const w of part.split(/(\s+)/)) if (w) toks.push({ w, hl }); hl = !hl; }
  c.save(); c.font = "600 56px Poppins"; const sp = c.measureText(" ").width;
  const lines = [[]]; let lw = 0; for (const tk of toks) { if (/^\s+$/.test(tk.w)) continue; const w = c.measureText(tk.w).width; if (lw + w > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push({ ...tk, wd: w }); lw += w + sp; }
  const lh = 74, y0 = 1640 - ((lines.length - 1) * lh) / 2;
  c.translate(540, 1640); c.scale(sc, sc); c.translate(-540, -1640); c.globalAlpha = k;
  lines.forEach((ln, i) => { const tw = ln.reduce((s, x) => s + x.wd, 0) + sp * (ln.length - 1), y = y0 + i * lh;
    c.fillStyle = "rgba(10,14,20,0.72)"; rr(c, 540 - tw / 2 - 26, y - 42, tw + 52, 84, 18); c.fill();
    let x = 540 - tw / 2; c.textBaseline = "middle"; c.textAlign = "left"; for (const tk of ln) { c.fillStyle = tk.hl ? "#ffc857" : "#fff"; c.fillText(tk.w, x, y + 3); x += tk.wd + sp; } });
  c.restore();
}
function grain(c, t) {
  const g = c.createRadialGradient(540, 960, 500, 540, 960, 1250); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.28)"); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const fr = Math.floor(t * FPS); c.fillStyle = "rgba(255,255,255,0.035)"; for (let i = 0; i < 900; i++) { const x = K.hash(i * 3.1 + fr) * W, y = K.hash(i * 7.7 + fr * 1.3) * H; c.fillRect(x, y, 2, 2); }
}
function frame(c, t) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; c.fillStyle = "#000"; c.fillRect(0, 0, W, H); c.save(); drawScene(c, t); c.restore(); c.save(); drawHud(c, t); c.restore(); grain(c, t); drawCaption(c, t); }

const [mode, out, ...rest] = process.argv.slice(2);
const cv = createCanvas(W, H), c = cv.getContext("2d");
if (mode === "stills") { fs.mkdirSync(out, { recursive: true }); for (const s of rest) { frame(c, parseFloat(s)); fs.writeFileSync(`${out}/s_${s}.png`, cv.toBuffer("image/png")); } }
else if (mode === "cover") { c.save(); coverFrame(c); c.restore(); fs.writeFileSync(out, cv.toBuffer("image/png")); }
else {
  const f0 = rest[0] ? Math.round(parseFloat(rest[0]) * FPS) : 0, f1 = rest[1] ? Math.round(parseFloat(rest[1]) * FPS) : Math.ceil(T * FPS);
  const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${W}x${H}`, "-r", String(FPS), "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", out], { stdio: ["pipe", "inherit", "inherit"] });
  (async () => {
    const t0 = Date.now();
    for (let f = f0; f < f1; f++) { frame(c, f / FPS); const buf = cv.data(); if (!ff.stdin.write(Buffer.from(buf))) await new Promise((r) => ff.stdin.once("drain", r)); if (f % 120 === 0) process.stderr.write(`frame ${f}/${f1} ${((Date.now() - t0) / 1000).toFixed(0)}s\n`); }
    ff.stdin.end(); ff.on("close", (code) => { process.stderr.write(`done ${code}\n`); });
  })();
}
