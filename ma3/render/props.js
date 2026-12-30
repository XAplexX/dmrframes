// shared props carried over from Part 2
const K = require("./kit");
const { W, H, clamp, lerp, lin, easeOut, easeInOut, easeIn2, seg, hash, pulse, rgba, ink, dk, rr, circle, vgrad, glow, tint, push, soft, dip, flashAt, retro, LEO, DAD, MOM, HOODIE, DENIM, PINK, GOLD, CREAM, RED, GREEN, head, body, limb, person, handHold, flap } = K;
function crt(c, x, y, w, h, t, screen, L = 1) {
  c.save(); c.translate(x, y);
  c.fillStyle = ink(dk([96, 64, 42], L)); rr(c, -w / 2, -h / 2, w, h, 40); c.fill();
  c.strokeStyle = ink(dk([70, 46, 30], L)); c.lineWidth = 4; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(-w / 2 + 20, -h / 2 + 30 + i * h / 8); c.bezierCurveTo(-w / 6, -h / 2 + 40 + i * h / 8, w / 6, -h / 2 + 20 + i * h / 8, w / 2 - 20, -h / 2 + 30 + i * h / 8); c.stroke(); }
  const sw = w * 0.74, sh = h * 0.78, sx = -w / 2 + w * 0.05, sy = -sh / 2;
  c.fillStyle = "#111"; rr(c, sx - 10, sy - 10, sw + 20, sh + 20, 46); c.fill();
  c.save(); rr(c, sx, sy, sw, sh, 40); c.clip(); c.translate(sx, sy); screen(c, sw, sh);
  c.fillStyle = "rgba(0,0,0,0.18)"; for (let yy = 0; yy < sh; yy += 6) c.fillRect(0, yy, sw, 2);
  const g = c.createRadialGradient(sw / 2, sh / 2, sh * 0.3, sw / 2, sh / 2, sh * 0.8); g.addColorStop(0, "rgba(255,255,255,0.04)"); g.addColorStop(1, "rgba(0,0,0,0.45)"); c.fillStyle = g; c.fillRect(0, 0, sw, sh);
  c.restore();
  const kx = sx + sw + (w / 2 - (sx + sw)) / 2; for (let i = 0; i < 2; i++) { circle(c, kx, -h / 2 + 120 + i * 120, 34, ink(dk([40, 30, 24], L))); circle(c, kx, -h / 2 + 120 + i * 120, 22, ink(dk([180, 170, 150], L))); }
  for (let i = 0; i < 5; i++) { c.fillStyle = ink(dk([40, 30, 24], L)); c.fillRect(kx - 30, h / 2 - 180 + i * 22, 60, 8); }
  c.restore();
}
function newsScreen(c, w, h, t, opt = {}) {
  vgrad(c, 0, 0, w, h, [[0, [20, 26, 60]], [1, [10, 12, 30]]]);
  c.fillStyle = "#d62c2c"; c.fillRect(0, 0, w, h * 0.17); c.fillStyle = "#fff"; c.font = `bold ${Math.round(h * 0.1)}px Poppins`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(opt.title ?? "MARKET CRASH", w / 2, h * 0.09);
  const val = opt.val ?? 1738.74; c.fillStyle = "#fff"; c.font = `bold ${Math.round(h * 0.12)}px DejaVu Sans Mono`; c.fillText("DOW " + Math.round(val).toLocaleString("en-US"), w / 2, h * 0.3);
  c.fillStyle = "#ff4a5a"; c.font = `bold ${Math.round(h * 0.09)}px DejaVu Sans Mono`; c.fillText("▼ " + Math.round(2246.74 - val), w / 2, h * 0.43);
  const k = opt.k ?? 1, N = 40; c.lineWidth = h * 0.02; c.lineJoin = "round"; c.strokeStyle = "#ff4a5a"; c.beginPath();
  for (let i = 0; i <= N * k; i++) { const u = i / N; c.lineTo(w * 0.08 + u * w * 0.84, h * 0.55 + h * 0.38 * Math.pow(u, 1.6) + Math.sin(i * 1.9) * h * 0.012); } c.stroke();
  if (opt.chyron) { c.fillStyle = "#111"; c.fillRect(0, h * 0.86, w, h * 0.14); c.fillStyle = GOLD; c.font = `bold ${Math.round(h * 0.07)}px Poppins`; c.textAlign = "left"; const txt = opt.chyron + "   •   " + opt.chyron + "   •   "; const tw = c.measureText(txt).width / 2; c.fillText(txt + txt, -((t * 160) % tw), h * 0.93); }
}
/** a news crawl along the bottom of the "broadcast" — part of the coverage, carries the follow ask */
function ticker(c, t, y, a = 1, items = ["FOLLOW FOR PART 4"]) {
  if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = "rgba(12,12,16,0.92)"; c.fillRect(0, y, W, 76); c.fillStyle = "#d62c2c"; c.fillRect(0, y, 170, 76);
  c.fillStyle = "#fff"; c.font = "bold 40px Poppins"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("LIVE", 85, y + 40);
  c.save(); c.beginPath(); c.rect(170, y, W - 170, 76); c.clip();
  let x = 190 - ((t * 150) % 1400);
  c.textAlign = "left"; c.font = "bold 40px Poppins";
  for (let rep = 0; rep < 3; rep++) for (const it of items) { c.fillStyle = it.startsWith("FOLLOW") ? GOLD : "#fff"; c.fillText(it, x, y + 40); x += c.measureText(it).width + 40; c.fillStyle = "#d62c2c"; c.fillRect(x, y + 30, 20, 20); x += 60; }
  c.restore(); c.restore();
}
function envelope(c, x, y, s, rot, label = "EVERYTHING") {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  for (let i = 0; i < 5; i++) { c.save(); c.translate(-70 + i * 34, -110 - 10 * Math.sin(i * 2)); c.rotate(-0.2 + i * 0.1); c.fillStyle = "#5fa86a"; rr(c, -40, -60, 80, 130, 6); c.fill(); c.strokeStyle = "#8fd09a"; c.lineWidth = 4; c.strokeRect(-32, -50, 64, 110); c.restore(); }
  c.fillStyle = "#e9dcc0"; rr(c, -180, -110, 360, 230, 12); c.fill(); c.strokeStyle = "#cdbd9c"; c.lineWidth = 5; c.beginPath(); c.moveTo(-180, -110); c.lineTo(0, -10); c.lineTo(180, -110); c.stroke();
  c.fillStyle = "#2a3a8a"; c.font = "bold 64px Caveat"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(label, 0, 64);
  c.restore();
}
function car(c, x, y, s, col, L = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = ink(dk(col, L)); rr(c, -300, -150, 600, 120, 26); c.fill();
  c.beginPath(); c.moveTo(-180, -150); c.lineTo(-130, -250); c.lineTo(130, -250); c.lineTo(190, -150); c.closePath(); c.fill();
  c.fillStyle = ink(dk([170, 210, 236], L)); c.beginPath(); c.moveTo(-160, -158); c.lineTo(-122, -236); c.lineTo(-10, -236); c.lineTo(-10, -158); c.closePath(); c.fill(); c.beginPath(); c.moveTo(10, -158); c.lineTo(10, -236); c.lineTo(122, -236); c.lineTo(168, -158); c.closePath(); c.fill();
  c.fillStyle = ink(dk([220, 220, 226], L)); c.fillRect(-300, -70, 600, 14);
  for (const wx of [-180, 180]) { circle(c, wx, -30, 58, ink(dk([30, 30, 34], L))); circle(c, wx, -30, 28, ink(dk([190, 190, 196], L))); }
  c.restore();
}
function sky(c, L = 1) { vgrad(c, 0, 0, W, H, [[0, dk([112, 176, 226], L)], [0.55, dk([244, 206, 168], L)], [1, dk([250, 224, 188], L)]]); }
function streetBg(c, L = 1, blur = 0) {
  sky(c, L); circle(c, 860, 300, 90, ink(dk([255, 240, 200], L)));
  for (let i = 0; i < 6; i++) { const x = -40 + i * 200, h = 380 + 120 * hash(i + 2); c.fillStyle = ink(dk([[200, 120, 90], [120, 150, 170], [220, 190, 130], [160, 110, 140]][i % 4], L)); c.fillRect(x, 1240 - h, 190, h); c.fillStyle = ink(dk([255, 240, 210], L * 0.9)); for (let r = 0; r < 3; r++) for (let q = 0; q < 2; q++) c.fillRect(x + 30 + q * 80, 1240 - h + 40 + r * 110, 50, 70);
    c.fillStyle = ink(dk(i % 2 ? [220, 70, 70] : [60, 140, 120], L)); c.beginPath(); c.moveTo(x, 1110); c.lineTo(x + 190, 1110); c.lineTo(x + 200, 1160); c.lineTo(x - 10, 1160); c.closePath(); c.fill(); }
  c.fillStyle = ink(dk([126, 122, 120], L)); c.fillRect(0, 1240, W, H - 1240); c.fillStyle = ink(dk([196, 186, 170], L)); c.fillRect(0, 1240, W, 40);
  c.strokeStyle = ink(dk([240, 210, 90], L)); c.lineWidth = 12; c.setLineDash([60, 50]); c.beginPath(); c.moveTo(0, 1460); c.lineTo(W, 1460); c.stroke(); c.setLineDash([]);
  if (blur > 0) tint(c, [250, 220, 190], 0.35 * blur);
}
function stamp(c, x, y, s, rot, text, col = RED, k = 1) {
  if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = lerp(2.0, 1, easeOut(k)) * s; c.scale(z, z); c.globalAlpha = clamp(k * 1.5);
  c.font = "bold 64px Poppins"; const w = c.measureText(text).width + 60; c.strokeStyle = col; c.lineWidth = 9; rr(c, -w / 2, -52, w, 104, 14); c.stroke(); c.fillStyle = col; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, 0, 4); c.restore();
}
function calendar(c, x, y, s, month, year, flipK) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = "rgba(0,0,0,0.3)"; rr(c, -230 + 10, -260 + 14, 460, 520, 30); c.fill(); c.fillStyle = "#fbf6ea"; rr(c, -230, -260, 460, 520, 30); c.fill();
  c.fillStyle = RED; rr(c, -230, -260, 460, 140, 30); c.fill(); c.fillRect(-230, -160, 460, 40);
  for (const rx of [-120, 120]) { circle(c, rx, -260, 22, "#666"); }
  c.fillStyle = "#fff"; c.font = "bold 84px Poppins"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(month, 0, -186);
  c.fillStyle = "#2a2a30"; c.font = "bold 170px Poppins"; c.fillText(year, 0, 70);
  if (flipK > 0 && flipK < 1) { c.save(); c.globalAlpha = 1 - flipK; c.translate(0, -120); c.rotate(-0.6 * flipK); c.translate(lerp(0, -300, flipK), lerp(0, -500, flipK)); c.fillStyle = "#fbf6ea"; rr(c, -230, 0, 460, 380, 20); c.fill(); c.restore(); }
  c.restore();
}
function trader(c, x, y, s, i, t) {
  const cols = [[60, 70, 110], [120, 60, 60], [70, 110, 80], [150, 130, 90]], skins = [[236, 190, 152], [178, 122, 90], [222, 170, 132], [200, 150, 110]];
  const P = { skin: skins[i % 4], hair: [[40, 30, 26], [110, 70, 40], [60, 40, 30], [150, 140, 130]][i % 4], style: i % 3 === 0 ? "dad" : "leo" };
  const bob = Math.sin(t * 9 + i * 1.7) * 14 * s;
  body(c, x, y - 140 * s + bob, 230 * s, 260 * s, cols[i % 4]);
  const up = (k) => [x + k * 120 * s, y - 360 * s + bob + Math.sin(t * 12 + i + k) * 20 * s];
  limb(c, [[x - 80 * s, y - 120 * s + bob], up(-1)], 40 * s, cols[i % 4], P.skin); limb(c, [[x + 80 * s, y - 120 * s + bob], up(1)], 40 * s, cols[i % 4], P.skin);
  const h = up(i % 2 ? 1 : -1); c.save(); c.translate(h[0], h[1] - 30 * s); c.rotate(Math.sin(t * 10 + i) * 0.3); c.fillStyle = "#fff"; c.fillRect(-36 * s, -46 * s, 72 * s, 92 * s); c.fillStyle = "#c8343a"; c.font = `bold ${Math.round(30 * s)}px Poppins`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SELL", 0, 0); c.restore();
  head(c, P, x, y - 200 * s + bob, 70 * s, { mood: i % 2 ? "shock" : "worried" });
}
function chartBoard(c, x, y, w, h, t, mode) {
  c.save(); c.translate(x, y); c.fillStyle = "#11151c"; rr(c, 0, 0, w, h, 24); c.fill();
  c.strokeStyle = "rgba(255,255,255,0.08)"; c.lineWidth = 2; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(20, (h * i) / 6); c.lineTo(w - 20, (h * i) / 6); c.stroke(); }
  // crash low at left, climbing back up through 1988–89
  const pts = []; const N = 50; for (let i = 0; i <= N; i++) { const u = i / N; pts.push([30 + u * (w - 60), h * 0.85 - h * 0.68 * Math.pow(u, 0.9) + Math.sin(i * 1.3) * h * 0.025]); }
  const k = mode.k ?? 1, preY = h * 0.85 - h * 0.68 * 0.93;
  c.setLineDash([18, 14]); c.strokeStyle = "rgba(255,210,90,0.8)"; c.lineWidth = 5; c.beginPath(); c.moveTo(20, preY); c.lineTo(w - 20, preY); c.stroke(); c.setLineDash([]);
  c.fillStyle = GOLD; c.font = "bold 34px Poppins"; c.textAlign = "left"; c.textBaseline = "bottom"; c.fillText("BEFORE THE CRASH", 30, preY - 10);
  c.strokeStyle = "#3ec47a"; c.lineWidth = 12; c.lineJoin = "round"; c.beginPath(); const n = Math.max(1, Math.floor(N * k)); for (let i = 0; i <= n; i++) c.lineTo(pts[i][0], pts[i][1]); c.stroke();
  circle(c, pts[n][0], pts[n][1], 16, "#3ec47a");
  c.fillStyle = "rgba(255,255,255,0.6)"; c.font = "bold 30px Poppins"; c.textBaseline = "top"; c.fillText("OCT 1987", 30, h - 52); c.textAlign = "right"; c.fillText("DEC 1989", w - 30, h - 52);
  c.restore();
}
function card(c, t, t0, x, letter, l1, l2, col, icon) {
  const k = seg(t, t0, t0 + 0.3, easeOut); if (k <= 0) return; const p = 1 + 0.05 * pulse(t, t0 + 0.3, 0.4);
  c.save(); c.globalAlpha = k; c.translate(x, 820 + (1 - k) * 80); c.scale(p, p);
  c.fillStyle = "rgba(0,0,0,0.35)"; rr(c, -215 + 8, -250 + 12, 430, 500, 34); c.fill(); c.fillStyle = ink(col); rr(c, -215, -250, 430, 500, 34); c.fill();
  circle(c, 0, -160, 52, CREAM); c.fillStyle = ink(col); c.font = "bold 60px Poppins"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(letter, 0, -156);
  c.fillStyle = CREAM; c.strokeStyle = CREAM; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round";
  if (icon === "pc") { rr(c, -70, -70, 140, 100, 12); c.fill(); c.fillStyle = ink(col); rr(c, -56, -58, 112, 72, 8); c.fill(); c.fillStyle = CREAM; rr(c, -80, 40, 160, 20, 6); c.fill(); }
  else if (icon === "house") { c.beginPath(); c.moveTo(-80, -20); c.lineTo(0, -80); c.lineTo(80, -20); c.closePath(); c.fill(); c.fillRect(-60, -20, 120, 80); c.fillStyle = ink(col); c.fillRect(-16, 10, 32, 50); }
  else { c.beginPath(); c.moveTo(-80, -30); c.lineTo(-30, -60); c.lineTo(10, -40); c.lineTo(80, 50); c.stroke(); c.beginPath(); c.moveTo(46, 52); c.lineTo(82, 52); c.lineTo(80, 16); c.stroke(); }
  c.fillStyle = "#fff"; c.font = "bold 44px Poppins"; c.fillText(l1, 0, 110); c.fillText(l2, 0, 166);
  c.restore();
}
function livingRoom(c, t, L = 0.5) {
  vgrad(c, 0, 0, W, H, [[0, dk([40, 34, 52], L / 0.5)], [1, dk([24, 20, 32], L / 0.5)]]);
  c.fillStyle = ink(dk([60, 48, 60], L / 0.5)); c.fillRect(0, 1250, W, 700);
  c.fillStyle = ink(dk([80, 60, 70], L / 0.5)); rr(c, 700, 360, 280, 360, 10); c.fill(); c.fillStyle = "rgba(255,255,255,0.05)"; rr(c, 720, 380, 240, 320, 6); c.fill();
}
function bubble(c, x, y, lines, o = {}) {
  const k = o.k ?? 1; if (k <= 0) return;
  c.save(); c.translate(x, y); const z = lerp(0.6, 1, easeOut(k)) * (o.s ?? 1); c.scale(z, z); c.globalAlpha = clamp(k * 2);
  c.font = o.font ?? "800 58px Poppins"; const lh = o.lh ?? 70;
  const w = Math.max(...lines.map((l) => c.measureText(l).width)) + 84, h = lines.length * lh + 46;
  const bg = o.bg ?? "#ffffff";
  c.fillStyle = "rgba(0,0,0,0.3)"; rr(c, -w / 2 + 8, -h / 2 + 10, w, h, 40); c.fill();
  c.fillStyle = bg;
  if (o.tail) { const [tx, ty] = o.tail, by = ty > 0 ? h / 2 - 6 : -h / 2 + 6, bx = clamp(tx * 0.35, -w / 2 + 70, w / 2 - 70); c.beginPath(); c.moveTo(bx - 34, by); c.lineTo(tx, ty); c.lineTo(bx + 34, by); c.closePath(); c.fill(); }
  rr(c, -w / 2, -h / 2, w, h, 40); c.fill();
  c.fillStyle = o.col ?? "#1e1a2a"; c.textAlign = "center"; c.textBaseline = "middle";
  lines.forEach((l, i) => c.fillText(l, 0, -((lines.length - 1) * lh) / 2 + i * lh + 4));
  c.restore();
}
function clock(c, x, y, r, t) {
  circle(c, x + 8, y + 14, r + 20, "rgba(0,0,0,0.3)"); circle(c, x, y, r + 20, "#7a5a3a"); circle(c, x, y, r, CREAM);
  c.strokeStyle = "#2a2240"; c.lineCap = "round";
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; c.lineWidth = i % 3 ? 6 : 12; c.beginPath(); c.moveTo(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8); c.lineTo(x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92); c.stroke(); }
  const hand = (a, len, w) => { c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(a) * len, y - Math.cos(a) * len); c.stroke(); };
  hand(t * 1.4, r * 0.5, 18); c.strokeStyle = RED; hand(t * 16, r * 0.78, 10); circle(c, x, y, 18, "#2a2240");
}
function office(c, L = 1) {
  vgrad(c, 0, 0, W, H, [[0, dk([206, 204, 184], L)], [1, dk([176, 172, 150], L)]]);
  c.fillStyle = ink(dk([150, 190, 220], L)); c.fillRect(140, 420, 800, 470); c.fillStyle = ink(dk([232, 228, 212], L)); for (let i = 0; i < 12; i++) c.fillRect(140, 420 + i * 40, 800, 22);
  c.strokeStyle = ink(dk([120, 110, 96], L)); c.lineWidth = 18; c.strokeRect(140, 420, 800, 470);
  c.fillStyle = ink(dk([112, 104, 116], L)); c.fillRect(0, 1450, W, 500);
}
function desk(c, x0, x1, y, h, col = [128, 88, 58]) {
  c.fillStyle = ink(dk(col, 0.8)); c.fillRect(x0, y, x1 - x0, h); c.fillStyle = ink(col); rr(c, x0 - 24, y - 26, x1 - x0 + 48, 44, 12); c.fill();
}
function rays(c, x, y, t, col = [255, 200, 80], a = 0.25) {
  c.save(); c.translate(x, y); c.rotate(t * 0.25); c.fillStyle = rgba(col, a);
  for (let i = 0; i < 16; i++) { const a0 = (i / 16) * Math.PI * 2; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1600, a0, a0 + Math.PI / 16); c.closePath(); c.fill(); }
  c.restore();
}
function receipt(c, x, y, s, rot) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.fillStyle = "rgba(0,0,0,0.25)"; rr(c, -200 + 8, -150 + 12, 400, 300, 10); c.fill(); c.fillStyle = "#fffdf4"; rr(c, -200, -150, 400, 300, 10); c.fill();
  c.fillStyle = "#2a2a30"; c.font = "bold 44px Poppins"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("BUY ORDER", 0, -96);
  c.font = "bold 30px Poppins"; c.fillStyle = "#666"; c.fillText("the whole market", 0, -46);
  c.fillStyle = "#2a2a30"; c.font = "bold 64px DejaVu Sans Mono"; c.fillText("$4,200", 0, 24); c.fillStyle = "#888"; c.font = "bold 28px Poppins"; c.fillText("OCT 19, 1987", 0, 96);
  c.restore();
}
function tri(c, x, y, s, col, down = true) { c.fillStyle = col; c.beginPath(); if (down) { c.moveTo(x - s, y - s * 0.6); c.lineTo(x + s, y - s * 0.6); c.lineTo(x, y + s * 0.8); } else { c.moveTo(x - s, y + s * 0.6); c.lineTo(x + s, y + s * 0.6); c.lineTo(x, y - s * 0.8); } c.closePath(); c.fill(); }
module.exports = { crt, newsScreen, ticker, envelope, car, sky, streetBg, stamp, calendar, card, livingRoom, bubble, clock, office, desk, rays, receipt, tri };
