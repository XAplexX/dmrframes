// shared drawing kit: math, primitives, cartoon people (same look as Part 1)
const W = 1080, H = 1920;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const lin = (t, a, b) => clamp((t - a) / (b - a));
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const easeInOut = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeIn2 = (x) => { x = clamp(x); return x * x; };
const seg = (t, a, b, e) => { const u = lin(t, a, b); return e ? e(u) : u; };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const pulse = (t, t0, d) => { if (t < t0 || t > t0 + d) return 0; const u = (t - t0) / d; return u < 0.15 ? u / 0.15 : 1 - (u - 0.15) / 0.85; };
const rgba = (c, a = 1) => `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a})`;
const ink = rgba;
const dk = (c, k = 0.82) => c.map((v) => v * k);
function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function circle(c, x, y, r, fill) { c.fillStyle = fill; c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, Math.PI * 2); c.fill(); }
function vgrad(c, x, y, w, h, stops) { const g = c.createLinearGradient(0, y, 0, y + h); for (const [s, col] of stops) g.addColorStop(s, rgba(col)); c.fillStyle = g; c.fillRect(x, y, w, h); }
function glow(c, x, y, r, col, a) { if (a <= 0) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
function tint(c, col, a, mode = "source-over") { if (a <= 0) return; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = mode; c.fillStyle = rgba(col, a); c.fillRect(0, 0, W, H); c.restore(); }
function push(c, cx, cy, z, rot = 0, dx = 0, dy = 0) { c.translate(cx + dx, cy + dy); c.rotate(rot); c.scale(z, z); c.translate(-cx, -cy); }
function soft(c, k = 0.4) { const g = c.createRadialGradient(540, 980, 380, 540, 980, 1180); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, `rgba(10,8,14,${k})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function dip(c, t, cut, d = 0.1, col = [12, 10, 16]) { const k = clamp(1 - Math.abs(t - cut) / d); if (k > 0) tint(c, col, k * 0.85); }
function flashAt(c, t, t0, d = 0.35, a = 0.8, col = [255, 250, 235]) { const k = pulse(t, t0, d); if (k > 0) tint(c, col, a * k); }
function retro(c, k = 1) { tint(c, [255, 170, 90], 0.08 * k, "soft-light"); tint(c, [255, 200, 140], 0.05 * k, "multiply"); }

// ---------------- people
const LEO = { skin: [222, 170, 132], hair: [58, 40, 30], style: "leo" };
const DAD = { skin: [236, 190, 152], hair: [112, 72, 42], style: "dad" };
const MOM = { skin: [178, 122, 90], hair: [40, 28, 26], style: "mom" };
const HOODIE = [64, 104, 186], DENIM = [78, 112, 166], PINK = [228, 96, 142], JEANS = [52, 70, 110];
const GOLD = "#ffcf4a", CREAM = "#fbf3e4", RED = "#c8343a", GREEN = "#2e8c54";

function headPath(c, r) { c.beginPath(); c.ellipse(0, 0, r * 0.9, r, 0, 0, Math.PI * 2); }
function head(c, P, x, y, r, f = {}) {
  const L = f.L ?? 1, mood = f.mood ?? "n";
  c.save(); c.translate(x, y); c.rotate(f.rot ?? 0);
  const hair = ink(dk(P.hair, L)), skin = ink(dk(P.skin, L)), shade = ink(dk(P.skin, 0.86 * L));
  c.fillStyle = hair;
  if (P.style === "dad") { c.beginPath(); c.ellipse(0, -r * 0.12, r * 1.0, r * 0.98, 0, Math.PI, 0); c.fill(); rr(c, -r * 0.98, -r * 0.2, r * 1.96, r * 1.12, r * 0.34); c.fill(); }
  if (P.style === "mom") { for (let i = 0; i < 17; i++) { const a = Math.PI * (0.92 + i * 0.073); circle(c, Math.cos(a) * r * 1.08, Math.sin(a) * r * 1.02 - r * 0.05, r * 0.4, hair); }
    for (const s of [-1, 1]) for (let j = 0; j < 4; j++) circle(c, s * r * (1.02 + 0.04 * j), r * (0.1 + 0.3 * j), r * 0.36, hair); }
  c.fillStyle = skin; headPath(c, r); c.fill();
  c.save(); headPath(c, r); c.clip(); c.fillStyle = shade; c.beginPath(); c.ellipse(r * 0.6, r * 0.3, r * 0.5, r * 1.1, -0.2, 0, Math.PI * 2); c.fill(); c.restore();
  if (P.style !== "mom") { circle(c, -r * 0.9, r * 0.05, r * 0.16, shade); circle(c, r * 0.9, r * 0.05, r * 0.16, shade); }
  c.fillStyle = `rgba(240,120,120,${0.26 * L})`; for (const s of [-1, 1]) { c.beginPath(); c.arc(s * r * 0.5, r * 0.32, r * 0.16, 0, Math.PI * 2); c.fill(); }
  const ey = -r * 0.02, ex = r * 0.33, dark = ink([34, 26, 30], L), brow = ink(dk(P.hair, 0.7 * L));
  for (const s of [-1, 1]) {
    const cx = s * ex + (f.lx ?? 0) * r * 0.05, cy = ey + (f.ly ?? 0) * r * 0.05;
    c.strokeStyle = brow; c.lineWidth = r * (P.style === "dad" ? 0.075 : 0.05); c.lineCap = "round";
    if (mood === "worried" || mood === "shock") { c.beginPath(); c.moveTo(cx - s * r * 0.12, cy - r * 0.22); c.lineTo(cx + s * r * 0.1, cy - r * 0.3 + (mood === "shock" ? -r * 0.05 : 0)); c.stroke(); }
    else if (mood === "grin") { c.beginPath(); c.moveTo(cx - r * 0.12, cy - r * 0.24 + s * r * 0.03); c.quadraticCurveTo(cx, cy - r * 0.32, cx + r * 0.12, cy - r * 0.26 - s * r * 0.02); c.stroke(); }
    else if (mood === "determined") { c.beginPath(); c.moveTo(cx - s * r * 0.13, cy - r * 0.3); c.lineTo(cx + s * r * 0.11, cy - r * 0.2); c.stroke(); }
    else { c.beginPath(); c.moveTo(cx - r * 0.11, cy - r * 0.26); c.quadraticCurveTo(cx, cy - r * 0.32, cx + r * 0.11, cy - r * 0.26); c.stroke(); }
    if (mood === "laugh" || (f.blink ?? 0) > 0.5) { c.strokeStyle = dark; c.lineWidth = r * 0.06; c.beginPath(); c.moveTo(cx - r * 0.12, cy + (mood === "laugh" ? r * 0.04 : 0)); c.quadraticCurveTo(cx, cy + (mood === "laugh" ? -r * 0.08 : r * 0.08), cx + r * 0.12, cy + (mood === "laugh" ? r * 0.04 : 0)); c.stroke(); continue; }
    const big = mood === "shock" ? 1.3 : 1; c.fillStyle = dark; c.beginPath(); c.ellipse(cx, cy, r * 0.085 * big, r * 0.12 * big, 0, 0, Math.PI * 2); c.fill();
    circle(c, cx - r * 0.025, cy - r * 0.045, r * 0.03 * big, "rgba(255,255,255,0.95)");
  }
  c.strokeStyle = ink(dk(P.skin, 0.65 * L)); c.lineWidth = r * 0.045; c.lineCap = "round"; c.beginPath(); c.arc(0, r * 0.2, r * 0.07, 0.2, Math.PI - 0.2); c.stroke();
  const my = r * 0.5, mo = f.mouth ?? 0; c.strokeStyle = ink([140, 60, 60], L); c.lineWidth = r * 0.05;
  const open = (h, w = 0.12) => { c.fillStyle = ink([110, 40, 48], L); c.beginPath(); c.ellipse(0, my, r * w, r * h, 0, 0, Math.PI * 2); c.fill(); };
  if (mo > 0.05) open(0.03 + 0.09 * mo, 0.1);
  else if (mood === "smile") { c.beginPath(); c.arc(0, my - r * 0.1, r * 0.16, Math.PI * 0.2, Math.PI * 0.8); c.stroke(); }
  else if (mood === "grin") { c.fillStyle = ink([110, 40, 48], L); c.beginPath(); c.moveTo(-r * 0.2, my - r * 0.04); c.quadraticCurveTo(0, my + r * 0.26, r * 0.2, my - r * 0.04); c.closePath(); c.fill(); c.fillStyle = "#fff"; c.fillRect(-r * 0.15, my - r * 0.04, r * 0.3, r * 0.06); }
  else if (mood === "laugh") { c.fillStyle = ink([110, 40, 48], L); c.beginPath(); c.moveTo(-r * 0.22, my - r * 0.06); c.quadraticCurveTo(0, my + r * 0.34, r * 0.22, my - r * 0.06); c.closePath(); c.fill(); }
  else if (mood === "worried") { c.beginPath(); c.moveTo(-r * 0.1, my + r * 0.02); c.quadraticCurveTo(0, my - r * 0.04, r * 0.1, my + r * 0.02); c.stroke(); }
  else if (mood === "shock") open(0.09, 0.07);
  else if (mood === "determined") { c.beginPath(); c.moveTo(-r * 0.1, my); c.lineTo(r * 0.1, my - r * 0.01); c.stroke(); }
  else { c.beginPath(); c.moveTo(-r * 0.08, my); c.lineTo(r * 0.08, my); c.stroke(); }
  if (P.style === "dad") { c.fillStyle = ink(dk(P.hair, 0.85 * L)); for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * r * 0.13, r * 0.37, r * 0.16, r * 0.08, s * 0.15, 0, Math.PI * 2); c.fill(); } }
  c.fillStyle = hair;
  if (P.style === "leo") { c.beginPath(); c.moveTo(-r * 0.92, -r * 0.05); c.quadraticCurveTo(-r * 0.95, -r * 1.05, 0, -r * 1.08); c.quadraticCurveTo(r * 0.95, -r * 1.05, r * 0.92, -r * 0.1); c.quadraticCurveTo(r * 0.7, -r * 0.55, r * 0.2, -r * 0.5); c.quadraticCurveTo(-r * 0.2, -r * 0.48, -r * 0.5, -r * 0.62); c.quadraticCurveTo(-r * 0.75, -r * 0.45, -r * 0.92, -r * 0.05); c.fill();
    c.beginPath(); c.moveTo(-r * 0.4, -r * 0.95); c.quadraticCurveTo(r * 0.5, -r * 1.35, r * 0.95, -r * 0.7); c.quadraticCurveTo(r * 0.4, -r * 1.0, -r * 0.4, -r * 0.95); c.fill(); }
  if (P.style === "dad") { c.beginPath(); c.moveTo(-r * 0.95, -r * 0.05); c.quadraticCurveTo(-r * 0.95, -r * 1.1, 0, -r * 1.1); c.quadraticCurveTo(r * 0.95, -r * 1.1, r * 0.95, -r * 0.05); c.quadraticCurveTo(r * 0.8, -r * 0.6, r * 0.1, -r * 0.66); c.lineTo(0, -r * 0.8); c.lineTo(-r * 0.1, -r * 0.66); c.quadraticCurveTo(-r * 0.8, -r * 0.6, -r * 0.95, -r * 0.05); c.fill(); }
  if (P.style === "mom") { for (let i = 0; i < 7; i++) circle(c, -r * 0.66 + i * r * 0.22, -r * 0.78 + 0.08 * r * Math.sin(i * 1.7), r * 0.2, hair); c.fillStyle = ink(dk(PINK, L)); rr(c, -r * 0.92, -r * 0.66, r * 1.84, r * 0.14, r * 0.07); c.fill(); }
  c.restore();
}
function body(c, x, y, w, h, col, L = 1) {
  c.fillStyle = ink(dk(col, L)); c.beginPath(); c.moveTo(x - w / 2, y + h); c.bezierCurveTo(x - w / 2, y + w * 0.1, x - w * 0.36, y, x, y); c.bezierCurveTo(x + w * 0.36, y, x + w / 2, y + w * 0.1, x + w / 2, y + h); c.closePath(); c.fill();
  c.fillStyle = ink(dk(col, 0.86 * L)); c.beginPath(); c.ellipse(x, y + 8, w * 0.14, w * 0.06, 0, 0, Math.PI * 2); c.fill();
}
function limb(c, pts, w, col, skin, L = 1) {
  c.strokeStyle = ink(dk(col, 0.94 * L)); c.lineWidth = w; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.stroke();
  const e = pts[pts.length - 1]; circle(c, e[0], e[1], w * 0.48, ink(dk(skin, L)));
}
function person(c, P, x, y, s, o = {}) {
  const L = o.L ?? 1, top = o.top ?? HOODIE, legs = o.legs ?? JEANS;
  c.fillStyle = ink(dk(legs, L)); rr(c, x - 64 * s, y - 220 * s, 58 * s, 210 * s, 22 * s); c.fill(); rr(c, x + 6 * s, y - 220 * s, 58 * s, 210 * s, 22 * s); c.fill();
  c.fillStyle = ink(dk([240, 240, 236], L)); for (const s2 of [-1, 1]) { c.beginPath(); c.ellipse(x + s2 * 38 * s, y - 6 * s, 44 * s, 20 * s, 0, 0, Math.PI * 2); c.fill(); }
  const shY = y - 400 * s, hand = (d, sx) => d ? [x + d[0] * s, y + d[1] * s] : [x + sx * 100 * s, y - 200 * s];
  body(c, x, shY - 10 * s, 200 * s, 230 * s, top, L);
  if (o.cross) { limb(c, [[x - 80 * s, shY + 20 * s], [x - 70 * s, shY + 120 * s], [x + 60 * s, shY + 120 * s]], 46 * s, top, P.skin, L); limb(c, [[x + 80 * s, shY + 20 * s], [x + 76 * s, shY + 140 * s], [x - 50 * s, shY + 140 * s]], 46 * s, top, P.skin, L); }
  else { const hl = hand(o.armL, -1), hr = hand(o.armR, 1);
    limb(c, [[x - 84 * s, shY + 20 * s], [lerp(x - 84 * s, hl[0], 0.5) - 12 * s, lerp(shY, hl[1], 0.5)], hl], 46 * s, top, P.skin, L);
    limb(c, [[x + 84 * s, shY + 20 * s], [lerp(x + 84 * s, hr[0], 0.5) + 12 * s, lerp(shY, hr[1], 0.5)], hr], 46 * s, top, P.skin, L); }
  head(c, P, x, shY - 70 * s, 62 * s, { L, ...(o.face ?? {}) });
}
function handHold(c, x, y, s, skin = LEO.skin, sleeve = HOODIE) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = ink(sleeve); c.beginPath(); c.moveTo(-120, 400); c.lineTo(-90, 120); c.lineTo(110, 120); c.lineTo(150, 400); c.closePath(); c.fill();
  c.fillStyle = ink(skin); rr(c, -100, -10, 200, 160, 70); c.fill(); for (let i = 0; i < 4; i++) { rr(c, -112 + i * 6, -30 + i * 42, 60, 36, 18); c.fill(); }
  rr(c, 70, -60, 50, 120, 25); c.fill(); c.restore();
}
function flap(c, x, y, w, h, ch, size) {
  c.fillStyle = "#1b1c22"; rr(c, x - w / 2, y - h / 2, w, h, 10); c.fill(); c.fillStyle = "#24262e"; rr(c, x - w / 2, y - h / 2, w, h / 2, 10); c.fill();
  c.fillStyle = "#f6efe0"; c.font = `bold ${size}px DejaVu Sans Mono`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(ch, x, y + size * 0.04);
  c.fillStyle = "rgba(0,0,0,0.55)"; c.fillRect(x - w / 2, y - 2, w, 4);
}
module.exports = { W, H, clamp, lerp, lin, easeOut, easeInOut, easeIn2, seg, hash, pulse, rgba, ink, dk, rr, circle, vgrad, glow, tint, push, soft, dip, flashAt, retro, LEO, DAD, MOM, HOODIE, DENIM, PINK, JEANS, GOLD, CREAM, RED, GREEN, head, body, limb, person, handHold, flap };
