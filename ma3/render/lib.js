// BACK TO 1986 · Part 3 — "we bet on the garage"
const K = require("./kit");
const { W, H, clamp, lerp, lin, easeOut, easeInOut, easeIn2, seg, hash, pulse, rgba, ink, dk, rr, circle, vgrad, glow, tint, push, soft, dip, flashAt, retro, LEO, DAD, MOM, HOODIE, DENIM, PINK, GOLD, CREAM, RED, GREEN, head, body, limb, person, handHold, flap } = K;
const { crt, ticker, envelope, car, sky, streetBg, stamp, calendar, livingRoom, bubble, office, desk, rays, tri } = require("./props");
const DANNY = { skin: [234, 192, 156], hair: [178, 92, 44], style: "leo" };
const FLANNEL = [62, 120, 84], BEIGE = [222, 212, 188], NAVY = [30, 36, 64];
const money = (v) => "$" + Math.round(v).toLocaleString("en-US");
const txt = (c, s, x, y, font, col, align = "center") => { c.font = font; c.fillStyle = col; c.textAlign = align; c.textBaseline = "middle"; c.fillText(s, x, y); };
const pop = (t, t0, d = 0.3) => seg(t, t0, t0 + d, easeOut);
function bigNum(c, s, x, y, k, col, size = 150, rot = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const z = lerp(2.0, 1, k); c.scale(z, z); c.globalAlpha = clamp(k * 1.4); c.font = `800 ${size}px Poppins`; c.textAlign = "center"; c.textBaseline = "middle"; c.lineWidth = size * 0.12; c.lineJoin = "round"; c.strokeStyle = "rgba(10,8,16,0.85)"; c.strokeText(s, 0, 0); c.fillStyle = col; c.fillText(s, 0, 0); c.restore(); }
function label(c, s, x, y, k = 1, bg = "rgba(10,10,20,0.78)", col = GOLD, size = 46) { if (k <= 0) return; c.save(); c.globalAlpha = k; c.font = `bold ${size}px Poppins`; const w = c.measureText(s).width + 70; rr(c, x - w / 2, y - size * 1.05, w, size * 2.1, 22); c.fillStyle = bg; c.fill(); txt(c, s, x, y + 2, `bold ${size}px Poppins`, col); c.restore(); }
function glasses(c, x, y, r) { c.strokeStyle = "#1e1a2a"; c.lineWidth = r * 0.07; for (const s of [-1, 1]) { c.beginPath(); c.arc(x + s * r * 0.34, y - r * 0.02, r * 0.21, 0, Math.PI * 2); c.stroke(); } c.beginPath(); c.moveTo(x - r * 0.13, y - r * 0.04); c.lineTo(x + r * 0.13, y - r * 0.04); c.stroke(); }
function danny(c, x, y, s, o = {}) { person(c, DANNY, x, y, s, { top: FLANNEL, legs: [60, 64, 84], ...o }); glasses(c, x + (o.face?.lx ?? 0) * 62 * s * 0.05, y - 470 * s, 62 * s); }
function dannyBust(c, x, y, r, f = {}) { body(c, x, y + r * 1.2, r * 2.6, r * 3, FLANNEL); head(c, DANNY, x, y, r, f); glasses(c, x + (f.lx ?? 0) * r * 0.05, y, r); }
function confetti(c, t, t0, n = 40) { if (t < t0) return; for (let i = 0; i < n; i++) { const x = hash(i) * W, y = ((t - t0) * (420 + 300 * hash(i + 3)) + hash(i + 9) * 300) % 1900 - 100; c.save(); c.translate(x, y); c.rotate(t * 4 + i); c.fillStyle = ["#ffcf4a", "#3ec47a", "#ff6a8a", "#6ab4ff"][i % 4]; c.fillRect(-10, -5, 20, 10); c.restore(); } }
function bills(c, t, t0, n = 30) { if (t < t0) return; for (let i = 0; i < n; i++) { const x = hash(i + 40) * W, y = ((t - t0) * (300 + 200 * hash(i + 5)) + hash(i + 19) * 400) % 2000 - 120; c.save(); c.translate(x + Math.sin(t * 2 + i) * 40, y); c.rotate(Math.sin(t * 3 + i) * 0.8); c.fillStyle = "#5fa86a"; rr(c, -46, -24, 92, 48, 5); c.fill(); c.strokeStyle = "#8fd09a"; c.lineWidth = 3; c.strokeRect(-38, -17, 76, 34); circle(c, 0, 0, 10, "#8fd09a"); c.restore(); } }

// ---------------- settings
function garageExt(c, t, night = true, open = 0.35) {
  if (night) { vgrad(c, 0, 0, W, H, [[0, [14, 18, 44]], [0.6, [40, 36, 74]], [1, [30, 26, 44]]]); for (let i = 0; i < 40; i++) circle(c, hash(i) * W, hash(i + 7) * 700, 2 + 2 * hash(i + 3), `rgba(255,255,240,${0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))})`); circle(c, 840, 380, 70, "#f4ecd0"); circle(c, 815, 365, 62, "rgb(28,30,62)"); }
  else { sky(c, 1); circle(c, 850, 360, 90, "#fff3cc"); }
  const L = night ? 0.55 : 1;
  for (let i = 0; i < 5; i++) { c.fillStyle = ink(dk([40, 70, 50], L)); c.beginPath(); c.arc(60 + i * 250, 1060, 150 + 30 * hash(i), Math.PI, 0); c.fill(); }
  c.fillStyle = ink(dk([206, 186, 160], L)); c.fillRect(120, 620, 840, 640);
  c.fillStyle = ink(dk([150, 70, 60], L)); c.beginPath(); c.moveTo(60, 640); c.lineTo(540, 380); c.lineTo(1020, 640); c.closePath(); c.fill();
  c.fillStyle = ink(dk([120, 54, 46], L)); for (let i = 0; i < 6; i++) c.fillRect(140 + i * 140, 560 - Math.abs(i - 2.5) * 40, 6, 80);
  const dx = 230, dy = 760, dw = 620, dh = 500, oh = dh * open;
  c.fillStyle = night ? "#ffd27a" : "#3a3030"; c.fillRect(dx, dy, dw, dh);
  if (night) { glow(c, 540, 1260, 700, [255, 200, 110], 0.45 + 0.05 * Math.sin(t * 9)); c.fillStyle = "#2a2018"; for (let i = 0; i < 4; i++) rr(c, dx + 40 + i * 150, dy + dh - 90 - 30 * hash(i), 110, 90 + 30 * hash(i), 6), c.fill(); }
  c.fillStyle = ink(dk([232, 226, 212], L)); c.fillRect(dx, dy, dw, dh - oh); c.strokeStyle = ink(dk([196, 188, 172], L)); c.lineWidth = 6; for (let y = dy + 60; y < dy + dh - oh; y += 70) { c.beginPath(); c.moveTo(dx, y); c.lineTo(dx + dw, y); c.stroke(); }
  c.fillStyle = ink(dk([110, 106, 100], L)); c.fillRect(0, 1260, W, H - 1260); c.fillStyle = ink(dk([150, 146, 138], L)); c.beginPath(); c.moveTo(dx, 1260); c.lineTo(dx + dw, 1260); c.lineTo(dx + dw + 160, H); c.lineTo(dx - 160, H); c.closePath(); c.fill();
  if (night) { c.fillStyle = "rgba(255,210,120,0.22)"; c.beginPath(); c.moveTo(dx, 1260); c.lineTo(dx + dw, 1260); c.lineTo(dx + dw + 240, H); c.lineTo(dx - 240, H); c.closePath(); c.fill(); }
  c.fillStyle = ink(dk([255, 250, 230], L)); rr(c, 470, 670, 140, 60, 10); c.fill(); txt(c, "1427", 540, 702, "bold 36px Poppins", ink(dk([60, 50, 50], L)));
}
function garageInt(c, t, L = 1) {
  vgrad(c, 0, 0, W, H, [[0, dk([96, 84, 74], L)], [1, dk([60, 52, 46], L)]]);
  // pegboard + tools
  c.fillStyle = ink(dk([176, 140, 96], L)); c.fillRect(60, 380, 960, 520); c.fillStyle = ink(dk([140, 108, 72], L)); for (let y = 410; y < 890; y += 40) for (let x = 90; x < 1000; x += 40) circle(c, x, y, 4, ink(dk([120, 92, 60], L)));
  c.strokeStyle = ink(dk([60, 60, 70], L)); c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); c.moveTo(140, 460); c.lineTo(140, 640); c.stroke(); c.fillStyle = ink(dk([200, 60, 50], L)); rr(c, 120, 620, 40, 100, 10); c.fill();
  c.beginPath(); c.moveTo(240, 450); c.lineTo(300, 640); c.stroke(); c.fillStyle = ink(dk([230, 180, 40], L)); rr(c, 290, 630, 40, 90, 10); c.fill();
  c.strokeStyle = ink(dk([90, 90, 100], L)); c.lineWidth = 10; c.beginPath(); c.arc(420, 520, 50, 0, Math.PI * 2); c.stroke();
  // shelf with stacked modem boxes
  c.fillStyle = ink(dk([110, 80, 56], L)); c.fillRect(560, 560, 420, 20); c.fillRect(560, 760, 420, 20);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const x = 580 + i * 100, y = r ? 690 : 490; c.fillStyle = ink(dk(BEIGE, L)); rr(c, x, y, 88, 70, 6); c.fill(); txt(c, "DANNYNET", x + 44, y + 24, "bold 13px Poppins", ink(dk([60, 90, 160], L))); c.fillStyle = ink(dk([60, 90, 160], L)); c.fillRect(x + 12, y + 40, 64, 6); }
  // calendar on wall
  c.fillStyle = ink(dk([250, 246, 236], L)); rr(c, 450, 600, 90, 110, 6); c.fill(); c.fillStyle = ink(dk([200, 52, 58], L)); c.fillRect(450, 600, 90, 30); txt(c, "1990", 495, 670, "bold 26px Poppins", ink(dk([40, 40, 46], L)));
  // hanging bulb
  c.strokeStyle = "#222"; c.lineWidth = 3; c.beginPath(); c.moveTo(540, 0); c.lineTo(540 + Math.sin(t * 1.3) * 8, 320); c.stroke(); circle(c, 540 + Math.sin(t * 1.3) * 8, 336, 22, "#ffe9a8"); glow(c, 540, 340, 520, [255, 220, 140], 0.35 * L);
  c.fillStyle = ink(dk([84, 80, 78], L)); c.fillRect(0, 1360, W, 600); c.fillStyle = "rgba(0,0,0,0.12)"; for (let i = 0; i < 6; i++) c.fillRect(0, 1400 + i * 90, W, 4);
}
function workbench(c, t, L = 1) {
  desk(c, 80, 1000, 1180, 260, dk([140, 100, 66], L));
  // circuit board + soldering iron + smoke
  c.fillStyle = ink(dk([30, 110, 70], L)); rr(c, 600, 1110, 260, 70, 8); c.fill(); c.fillStyle = ink(dk([210, 190, 120], L)); for (let i = 0; i < 9; i++) c.fillRect(616 + i * 26, 1126, 14, 14); c.fillStyle = "#111"; for (let i = 0; i < 3; i++) c.fillRect(630 + i * 70, 1148, 46, 22);
  for (let i = 0; i < 5; i++) { const u = ((t * 0.7 + i / 5) % 1); circle(c, 760 + Math.sin(u * 8 + i) * 18, 1090 - u * 260, 10 + u * 22, `rgba(230,230,230,${0.35 * (1 - u)})`); }
  // beige modem with LEDs
  modem(c, 300, 1120, 1, t, L);
}
function modem(c, x, y, s, t, L = 1, scream = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = "rgba(0,0,0,0.25)"; rr(c, -170 + 8, -50 + 10, 340, 100, 16); c.fill();
  c.fillStyle = ink(dk(BEIGE, L)); rr(c, -170, -50, 340, 100, 16); c.fill(); c.fillStyle = ink(dk([196, 186, 160], L)); c.fillRect(-170, 20, 340, 30);
  txt(c, "DANNYNET 2400", -60, -14, "bold 22px Poppins", ink(dk([60, 90, 160], L)));
  const leds = ["HS", "AA", "CD", "RD", "SD", "TR"]; leds.forEach((n, i) => { const on = (Math.sin(t * (6 + i * 3) + i * 2) > 0.1) || scream > 0.5; circle(c, 40 + i * 22, -14, 7, on ? (i % 2 ? "#ff4040" : "#40ff70") : "#553"); });
  c.restore();
}
function kitchen(c, t, L = 1) {
  vgrad(c, 0, 0, W, H, [[0, dk([214, 196, 160], L)], [1, dk([176, 156, 124], L)]]);
  c.fillStyle = ink(dk([236, 226, 200], L)); for (let x = 0; x < W; x += 60) for (let y = 380; y < 900; y += 60) if ((x / 60 + y / 60) % 2 === 0) c.fillRect(x, y, 60, 60);
  c.fillStyle = ink(dk([120, 170, 210], L)); c.fillRect(640, 430, 300, 300); c.strokeStyle = ink(dk([250, 246, 236], L)); c.lineWidth = 14; c.strokeRect(640, 430, 300, 300); c.beginPath(); c.moveTo(790, 430); c.lineTo(790, 730); c.moveTo(640, 580); c.lineTo(940, 580); c.stroke();
  c.fillStyle = ink(dk([230, 120, 90], L)); for (let i = 0; i < 8; i++) { c.fillRect(620 + i * 44, 420, 30, 60); }
  c.fillStyle = ink(dk([150, 110, 80], L)); c.fillRect(0, 1400, W, 520);
  // wall clock
  circle(c, 300, 560, 90, ink(dk([250, 246, 236], L))); c.strokeStyle = ink(dk([60, 50, 50], L)); c.lineWidth = 8; c.beginPath(); c.moveTo(300, 560); c.lineTo(300 + Math.sin(t) * 60, 560 - Math.cos(t) * 60); c.moveTo(300, 560); c.lineTo(340, 580); c.stroke();
}
function cityNight(c, t, L = 1, lit = 1) {
  vgrad(c, 0, 0, W, H, [[0, dk([16, 18, 48], L)], [0.7, dk([60, 40, 90], L)], [1, dk([30, 24, 40], L)]]);
  for (let i = 0; i < 30; i++) circle(c, hash(i) * W, hash(i + 7) * 500, 2, "rgba(255,255,240,0.6)");
  for (let i = 0; i < 9; i++) { const x = -30 + i * 130, h = 420 + 360 * hash(i + 31); c.fillStyle = ink(dk([36, 34, 60], L)); c.fillRect(x, 1300 - h, 122, h);
    for (let r = 0; r < Math.floor(h / 70); r++) for (let q = 0; q < 3; q++) { const on = hash(i * 31 + r * 7 + q) < lit; c.fillStyle = on ? "rgba(255,220,130,0.85)" : "rgba(80,80,110,0.5)"; c.fillRect(x + 14 + q * 36, 1300 - h + 24 + r * 70, 24, 36); } }
  c.fillStyle = ink(dk([40, 36, 50], L)); c.fillRect(0, 1300, W, 620);
}
function browser(c, x, y, w, h, title, url, t) {
  c.fillStyle = "rgba(0,0,0,0.3)"; rr(c, x + 10, y + 14, w, h, 14); c.fill();
  c.fillStyle = "#c0c0c0"; rr(c, x, y, w, h, 14); c.fill(); c.fillStyle = "#1c2a8a"; rr(c, x + 8, y + 8, w - 16, 56, 8); c.fill();
  txt(c, title, x + 30, y + 37, "bold 30px Poppins", "#fff", "left");
  c.fillStyle = "#fff"; rr(c, x + 20, y + 80, w - 40, 54, 6); c.fill(); txt(c, url, x + 40, y + 108, "26px DejaVu Sans Mono", "#333", "left");
  c.fillStyle = "#fff"; c.fillRect(x + 20, y + 150, w - 40, h - 170);
}

function voteCard(c, t, t0, x, letter, l1, l2, col, icon, zoom = 1) {
  const k = seg(t, t0, t0 + 0.3, easeOut); if (k <= 0) return; const p = (1 + 0.05 * pulse(t, t0 + 0.3, 0.4)) * zoom;
  c.save(); c.globalAlpha *= k; c.translate(x, 820 + (1 - k) * 80); c.scale(p, p);
  c.fillStyle = "rgba(0,0,0,0.35)"; rr(c, -215 + 8, -250 + 12, 430, 500, 34); c.fill(); c.fillStyle = ink(col); rr(c, -215, -250, 430, 500, 34); c.fill();
  circle(c, 0, -160, 52, CREAM); txt(c, letter, 0, -156, "bold 60px Poppins", ink(col));
  c.fillStyle = CREAM; c.strokeStyle = CREAM; c.lineWidth = 10; c.lineCap = "round"; c.lineJoin = "round";
  if (icon === "pc") { rr(c, -70, -70, 140, 100, 12); c.fill(); c.fillStyle = ink(col); rr(c, -56, -58, 112, 72, 8); c.fill(); c.fillStyle = CREAM; rr(c, -80, 40, 160, 20, 6); c.fill(); }
  else if (icon === "house") { c.beginPath(); c.moveTo(-80, -20); c.lineTo(0, -80); c.lineTo(80, -20); c.closePath(); c.fill(); c.fillRect(-60, -20, 120, 80); c.fillStyle = ink(col); c.fillRect(-16, 10, 32, 50); }
  else if (icon === "cash") { rr(c, -90, -50, 180, 96, 10); c.fill(); c.fillStyle = ink(col); circle(c, 0, -2, 28, ink(col)); txt(c, "$", 0, 0, "bold 44px Poppins", CREAM); }
  else if (icon === "search") { c.lineWidth = 16; c.beginPath(); c.arc(-14, -24, 48, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.moveTo(22, 12); c.lineTo(70, 60); c.stroke(); }
  else if (icon === "coin") { circle(c, 0, -10, 78, CREAM); circle(c, 0, -10, 62, ink(col)); txt(c, "B", 4, -6, "800 84px Poppins", CREAM); c.lineWidth = 8; for (const dx of [-10, 12]) { c.beginPath(); c.moveTo(dx, -74); c.lineTo(dx, -60); c.moveTo(dx, 42); c.lineTo(dx, 56); c.stroke(); } }
  else if (icon === "chip") { rr(c, -70, -80, 140, 140, 14); c.fill(); c.fillStyle = ink(col); rr(c, -42, -52, 84, 84, 8); c.fill(); c.fillStyle = CREAM; for (let i = 0; i < 4; i++) { const o = -54 + i * 36; c.fillRect(o - 6, -104, 12, 24); c.fillRect(o - 6, 60, 12, 24); c.fillRect(-94, o - 16, 24, 12); c.fillRect(70, o - 16, 24, 12); } }
  else if (icon === "hands") { c.beginPath(); c.moveTo(0, 50); c.bezierCurveTo(-110, -20, -60, -100, 0, -50); c.bezierCurveTo(60, -100, 110, -20, 0, 50); c.closePath(); c.fill(); }
  txt(c, l1, 0, 110, "bold 44px Poppins", "#fff"); txt(c, l2, 0, 166, "bold 44px Poppins", "#fff");
  c.restore();
}
function stockBoard(c, x, y, w, h, t, tick, price, col = "#5dff9a") {
  c.save(); c.translate(x, y); c.fillStyle = "#0e1218"; rr(c, 0, 0, w, h, 24); c.fill(); c.strokeStyle = "#333a46"; c.lineWidth = 6; rr(c, 0, 0, w, h, 24); c.stroke();
  txt(c, tick, 40, 70, "bold 60px DejaVu Sans Mono", "#ffcf4a", "left"); txt(c, price, w - 40, 70, "bold 60px DejaVu Sans Mono", col, "right"); c.restore();
}
function fireworks(c, t) { for (let i = 0; i < 6; i++) { const u = ((t * 0.6 + hash(i) * 3) % 1.6); if (u > 1) continue; const x = 150 + hash(i + 2) * 780, y = 350 + hash(i + 5) * 450, col = [[255, 207, 74], [255, 106, 138], [106, 180, 255], [93, 255, 154]][i % 4]; for (let j = 0; j < 16; j++) { const a = (j / 16) * Math.PI * 2, r = 30 + u * 180; circle(c, x + Math.cos(a) * r, y + Math.sin(a) * r + u * u * 60, 7 * (1 - u) + 2, rgba(col, 1 - u)); } glow(c, x, y, 220, col, 0.25 * (1 - u)); } }
function streetPhoto(c) { c.save(); c.beginPath(); c.rect(-170, -150, 340, 270); c.clip(); vgrad(c, -170, -150, 340, 270, [[0, [200, 180, 150]], [1, [160, 140, 110]]]); c.globalAlpha = 0.8; car(c, 0, 90, 0.42, [150, 46, 52]); c.globalAlpha = 1; tint; c.restore(); c.fillStyle = "rgba(120,90,50,0.2)"; c.fillRect(-170, -150, 340, 270); }
const CO = (i) => ({ skin: [[226, 178, 140], [200, 150, 110]][i % 2], hair: [[60, 40, 30], [30, 24, 20]][i % 2], style: "leo" });

module.exports = { DANNY, FLANNEL, BEIGE, NAVY, money, txt, pop, bigNum, label, glasses, danny, dannyBust, confetti, bills, garageExt, garageInt, workbench, modem, kitchen, cityNight, browser, voteCard, stockBoard, fireworks, streetPhoto, CO };
