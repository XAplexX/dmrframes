// BACK TO 1986 · Part 8 — bought at one cent, trades cancelled, Mt. Gox trap
const K = require("./kit");
const { W, H, clamp, lerp, lin, easeOut, easeInOut, easeIn2, seg, hash, pulse, rgba, ink, dk, rr, circle, vgrad, glow, tint, push, soft, dip, flashAt, retro, LEO, DAD, MOM, HOODIE, DENIM, PINK, GOLD, CREAM, RED, GREEN, head, body, limb, person, handHold, flap } = K;
const { ticker, stamp, calendar, livingRoom, bubble, rays } = require("./props");
const { DANNY, FLANNEL, money, txt, pop, bigNum, label, glasses, danny, dannyBust, confetti, bills, kitchen, cityNight, voteCard, stockBoard } = require("./lib");
const { tv, chart, wig, screen } = require("./lib2");
const TJ = require("../timing.json");
const S = (id, i) => TJ.lines[id].start + TJ.lines[id].segs[i].t0 - 0.05;
const sc0 = (k) => TJ.scenes[k][0], sc1 = (k) => TJ.scenes[k][1];
const T = TJ.T;
const segs = (id) => TJ.lines[id].segs.map((_, i) => S(id, i));
const HK = segs("L1"), CR = segs("C1"), BY = segs("B1"), DD = segs("D1"), CN = segs("T1"), DE = segs("F1"), MO = segs("G1"), DN = segs("K1"), TP = segs("Z1"), VO = segs("V1");
const fmt = (n) => Math.round(n).toLocaleString("en-US");

// ---------------- HUD
function yearAt(t) {
  const r = (a, b, t0) => String(Math.round(lerp(a, b, easeInOut(seg(t, t0, t0 + 0.5)))));
  if (t < MO[1]) return "2011"; if (t < TP[1]) return r(2011, 2013, MO[1]); return r(2013, 2014, TP[1]);
}
function btcPrice(t) {
  let p = 17; const k = (a, d = 0.7) => easeInOut(seg(t, a, a + d));
  p = lerp(p, 0.01, easeIn2(seg(t, CR[5], CR[5] + 0.7))); p = lerp(p, 17, k(CN[2])); p = lerp(p, 2, k(DE[4], 0.9));
  p = lerp(p, 266, k(MO[2], 0.9)); p = lerp(p, 1000, k(MO[4], 0.9)); return p;
}
const pending = (t) => t > BY[2] && t < CN[4] + 0.3;
function drawHud(c, t) {
  c.save(); c.translate(540, 168);
  c.fillStyle = "rgba(0,0,0,0.35)"; rr(c, -196 + 6, -86 + 8, 392, 172, 24); c.fill(); c.fillStyle = "#3a2c4e"; rr(c, -196, -86, 392, 172, 24); c.fill();
  txt(c, "THE YEAR IS", 0, -58, "bold 26px Poppins", GOLD);
  const yr = yearAt(t); for (let i = 0; i < 4; i++) flap(c, -132 + i * 88, 22, 76, 104, yr[i], 76);
  c.restore();
  if (t < sc0("crash") || t > sc0("vote")) return;
  const p = btcPrice(t), crash = p < 1, bump = Math.max(pulse(t, MO[2] + 0.8, 0.6), pulse(t, MO[4] + 0.8, 0.6));
  c.save(); c.translate(540, 306); c.scale(1 + 0.08 * bump, 1 + 0.08 * bump); c.fillStyle = crash ? (Math.sin(t * 12) > 0 ? "#d8343e" : "#a82830") : "#d6802a"; rr(c, -250, -42, 500, 84, 18); c.fill();
  txt(c, "OUR BITCOIN · 150,000 BTC", 0, -22, "bold 20px Poppins", "rgba(255,255,255,0.9)"); txt(c, money(150000 * p), 0, 14, "bold 40px DejaVu Sans Mono", "#fff"); c.restore();
  c.save(); c.fillStyle = "rgba(20,8,12,0.82)"; rr(c, 330, 366, 420, 46, 14); c.fill(); txt(c, `1 BTC = $${p < 1 ? p.toFixed(2) : fmt(p)}`, 540, 390, "bold 24px DejaVu Sans Mono", crash ? "#ff5a64" : "#ffd28a"); c.restore();
  if (pending(t)) { const a = seg(t, BY[2], BY[2] + 0.4), cancelled = t > CN[4]; c.save(); c.globalAlpha = a; c.fillStyle = cancelled ? "#5a5a66" : "#2e8c54"; rr(c, 300, 420, 480, 46, 14); c.fill(); txt(c, cancelled ? "+300,000 BTC · CANCELLED" : "+300,000 BTC · PENDING", 540, 444, "bold 24px Poppins", "#fff"); if (cancelled) { c.strokeStyle = "#ff5a64"; c.lineWidth = 5; c.beginPath(); c.moveTo(310, 444); c.lineTo(770, 444); c.stroke(); } c.restore(); }
}
// ---------------- props
function snow(c, t, n = 80) { for (let i = 0; i < n; i++) { const x = (hash(i) * W + Math.sin(t + i) * 30) % W, y = ((hash(i + 9) * H + t * 120) % H); circle(c, x, y, 3 + 4 * hash(i + 3), "rgba(255,255,255,0.8)"); } }
function stage(c, t) { vgrad(c, 0, 0, W, H, [[0, [8, 8, 14]], [1, [20, 20, 30]]]); c.fillStyle = "rgba(255,255,255,0.08)"; c.beginPath(); c.moveTo(440, 0); c.lineTo(640, 0); c.lineTo(900, 1400); c.lineTo(180, 1400); c.closePath(); c.fill(); glow(c, 540, 1000, 500, [255, 255, 255], 0.15); c.fillStyle = "#16161e"; c.fillRect(0, 1400, W, 520); for (let i = 0; i < 9; i++) { c.fillStyle = "#0c0c12"; c.beginPath(); c.ellipse(60 + i * 125, 1640, 70, 100, 0, Math.PI, 0); c.fill(); circle(c, 60 + i * 125, 1520, 50, "#0c0c12"); } }
function phone(c, x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = "rgba(0,0,0,0.35)"; rr(c, -120 + 8, -230 + 12, 240, 460, 34); c.fill(); c.fillStyle = "#1a1a1e"; rr(c, -120, -230, 240, 460, 34); c.fill(); c.fillStyle = "#2a4a7a"; rr(c, -104, -190, 208, 360, 10); c.fill();
  const cols = ["#ff6a5a", "#ffcf4a", "#5dd47a", "#5ab0ff", "#c08aff", "#ff8ac8"]; for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) { const a = clamp(t * 3 - (r * 3 + q) * 0.12); c.globalAlpha = a; c.fillStyle = cols[(r * 3 + q) % 6]; rr(c, -80 + q * 62, -166 + r * 74, 44, 44, 10); c.fill(); } c.globalAlpha = 1; circle(c, 0, 200, 14, "#333"); c.restore(); }
function headline(c, x, y, rot, l1, l2, k, col2 = "#c8343a", size = 50) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); c.fillStyle = "rgba(0,0,0,0.3)"; rr(c, -320 + 8, -150 + 10, 640, 300, 6); c.fill(); c.fillStyle = "#f4efe2"; rr(c, -320, -150, 640, 300, 6); c.fill(); c.fillStyle = "#1e1a2a"; c.fillRect(-290, -110, 580, 4); txt(c, l1, 0, -50, `800 ${size}px Poppins`, "#1e1a2a"); txt(c, l2, 0, 10, `800 ${size}px Poppins`, col2); c.fillStyle = "rgba(0,0,0,0.15)"; for (let i = 0; i < 3; i++) c.fillRect(-290, 60 + i * 26, 580 - i * 80, 12); c.restore(); }
function bigButton(c, x, y, pr, word, col) { c.save(); c.translate(x, y + pr * 14); c.fillStyle = "rgba(0,0,0,0.4)"; c.beginPath(); c.ellipse(0, 40, 250, 70, 0, 0, Math.PI * 2); c.fill(); c.fillStyle = ink(dk(col, 0.6)); c.beginPath(); c.ellipse(0, 20 - pr * 10, 230, 70, 0, 0, Math.PI * 2); c.fill(); c.fillStyle = ink(col); c.beginPath(); c.ellipse(0, -10 - (1 - pr) * 20, 230, 70, 0, 0, Math.PI * 2); c.fill(); txt(c, word, 0, -12 - (1 - pr) * 20, "800 80px Poppins", "#fff"); c.restore(); }
function photo(c, x, y, rot, s) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = "rgba(0,0,0,0.35)"; rr(c, -260 + 10, -320 + 14, 520, 640, 8); c.fill(); c.fillStyle = "#fbfaf4"; rr(c, -260, -320, 520, 640, 8); c.fill();
  c.save(); c.beginPath(); c.rect(-220, -280, 440, 440); c.clip(); vgrad(c, -220, -280, 440, 440, [[0, [120, 170, 220]], [1, [70, 90, 130]]]);
  c.fillStyle = "#3a4a66"; for (let i = 0; i < 5; i++) { const h = 120 + 110 * hash(i + 2); c.fillRect(-220 + i * 92, 160 - h, 80, h); }
  body(c, 0, 230, 300, 300, HOODIE); head(c, LEO, 0, 30, 100, { mood: "n" }); c.restore();
  txt(c, "2026", 160, 130, "bold 36px DejaVu Sans Mono", "#ff9a3a"); c.restore();
}
// a classical bank building (no real logos — just a name on the frieze)
function bank(c, cx, base, s, name, o = {}) {
  const L = o.L ?? 1, crack = o.crack ?? 0, dark = o.dark ?? 0; c.save(); c.translate(cx, base); c.scale(s, s);
  const stone = ink(dk([214, 206, 190], L)), shade = ink(dk([170, 160, 144], L));
  c.fillStyle = shade; c.fillRect(-420, -40, 840, 40); c.fillRect(-380, -80, 760, 40); // steps
  c.fillStyle = stone; c.fillRect(-360, -560, 720, 480); c.fillStyle = ink(dk([110, 96, 80], L * (1 - 0.6 * dark))); c.fillRect(-300, -500, 600, 420);
  if (o.lit) { c.fillStyle = `rgba(255,214,140,${0.7 * (1 - dark)})`; c.fillRect(-300, -500, 600, 420); }
  c.fillStyle = stone; for (let i = 0; i < 6; i++) { c.fillRect(-330 + i * 126, -560, 54, 480); c.fillStyle = shade; c.fillRect(-338 + i * 126, -110, 70, 30); c.fillRect(-338 + i * 126, -572, 70, 26); c.fillStyle = stone; }
  c.fillStyle = shade; c.fillRect(-400, -640, 800, 80); c.fillStyle = stone; c.beginPath(); c.moveTo(-420, -640); c.lineTo(0, -820); c.lineTo(420, -640); c.closePath(); c.fill();
  c.fillStyle = ink(dk([60, 50, 44], L)); c.font = `800 ${name.length > 14 ? 46 : 54}px Poppins`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(name, 0, -600);
  if (crack > 0) { c.strokeStyle = "#2a2220"; c.lineWidth = 8; c.lineCap = "round"; c.beginPath(); const pts = [[-40, -820], [-10, -730], [-60, -660], [20, -600], [-30, -520], [30, -430], [-10, -340], [40, -220], [0, -120]]; const n = Math.floor(pts.length * crack); for (let i = 0; i < n; i++) c.lineTo(pts[i][0], pts[i][1]); c.stroke(); }
  c.restore();
}
function tower(c, x, base, w, h, name, L = 1, t = 0) {
  c.fillStyle = ink(dk([70, 78, 100], L)); c.fillRect(x - w / 2, base - h, w, h); c.fillStyle = ink(dk([52, 58, 78], L)); c.fillRect(x + w / 2 - 40, base - h, 40, h);
  for (let r = 0; r < Math.floor((h - 160) / 56); r++) for (let q = 0; q < Math.floor((w - 60) / 52); q++) { const on = hash(r * 13 + q * 7) > 0.35; c.fillStyle = on ? "rgba(255,220,140,0.75)" : "rgba(30,34,50,0.8)"; c.fillRect(x - w / 2 + 24 + q * 52, base - h + 140 + r * 56, 30, 34); }
  c.fillStyle = "#14161e"; rr(c, x - w / 2 + 20, base - h + 30, w - 40, 80, 10); c.fill(); txt(c, name, x, base - h + 72, "bold 44px Poppins", "#fff");
}
function govt(c, cx, base, s, L = 1) { // a domed government building
  c.save(); c.translate(cx, base); c.scale(s, s); const st = ink(dk([236, 232, 222], L)), sh = ink(dk([196, 190, 176], L));
  c.fillStyle = sh; c.fillRect(-460, -50, 920, 50); c.fillStyle = st; c.fillRect(-420, -380, 840, 330); c.fillStyle = sh; for (let i = 0; i < 9; i++) c.fillRect(-390 + i * 96, -360, 30, 300);
  c.fillStyle = st; c.fillRect(-200, -520, 400, 140); c.beginPath(); c.ellipse(0, -520, 190, 170, 0, Math.PI, 0); c.fill(); c.fillRect(-14, -740, 28, 60); circle(c, 0, -748, 18, st);
  c.fillStyle = sh; c.fillRect(-440, -420, 880, 40); txt(c, "U.S. TREASURY", 0, -400, "800 40px Poppins", ink(dk([70, 64, 56], L))); c.restore();
}
function leoBust(c, t, mood, k = 0, bg = [[40, 34, 60], [18, 14, 30]]) { vgrad(c, 0, 0, W, H, [[0, bg[0]], [1, bg[1]]]); c.save(); push(c, 540, 1000, lerp(1.0, 1.1, easeInOut(k))); body(c, 540, 1300, 640, 700, HOODIE); head(c, LEO, 540, 1000, 250, { mood }); c.restore(); }
function dadBust(c, t, mood, k = 0, bg = [[70, 60, 50], [36, 30, 26]]) { vgrad(c, 0, 0, W, H, [[0, bg[0]], [1, bg[1]]]); c.save(); push(c, 540, 1000, lerp(1.0, 1.1, easeInOut(k))); body(c, 540, 1290, 660, 700, DENIM); head(c, DAD, 540, 980, 250, { mood }); c.restore(); }
function silhouette(c, x, y, r, grin = 0, glint = 0) { // Danny with his face hidden: black shape, glasses catch the light
  c.fillStyle = "#06060a"; c.beginPath(); c.ellipse(x, y + r * 1.9, r * 1.5, r * 1.2, 0, Math.PI, 0); c.fill(); c.fillRect(x - r * 1.5, y + r * 1.9, r * 3, r); c.beginPath(); c.ellipse(x, y, r * 0.9, r, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = `rgba(200,220,255,${0.25 + 0.75 * glint})`; c.lineWidth = r * 0.06; for (const s of [-1, 1]) { c.beginPath(); c.arc(x + s * r * 0.34, y - r * 0.02, r * 0.21, 0, Math.PI * 2); c.stroke(); }
  if (glint > 0) { glow(c, x - r * 0.34, y, r * 0.5, [255, 255, 255], glint * 0.8); glow(c, x + r * 0.34, y, r * 0.5, [255, 255, 255], glint * 0.8); }
  if (grin > 0) { c.save(); c.globalAlpha = grin; c.fillStyle = "#e8e8f0"; c.beginPath(); c.moveTo(x - r * 0.24, y + r * 0.42); c.quadraticCurveTo(x, y + r * 0.66 + r * 0.06, x + r * 0.24, y + r * 0.42); c.quadraticCurveTo(x, y + r * 0.52, x - r * 0.24, y + r * 0.42); c.fill(); c.restore(); }
}
function newsTV(c, t, o = {}) { // studio interview with a hidden-identity guest
  const x = 80, y = 470, w = 920, h = 700;
  tv(c, x, y, w, h, () => {
    vgrad(c, x, y, w, h, [[0, [24, 40, 90]], [1, [10, 16, 40]]]); for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(80,140,255,${0.06 + 0.04 * Math.sin(t * 2 + i)})`; c.fillRect(x + i * 160, y, 80, h); }
    glow(c, x + w / 2, y + h * 0.45, 420, [120, 160, 255], 0.25);
    const z = o.zoom ?? 1; c.save(); push(c, x + w / 2, y + h * 0.5, z); silhouette(c, x + w / 2, y + h * 0.42, 150, o.grin ?? 0, o.glint ?? 0); c.restore();
    c.fillStyle = "#c8262e"; c.fillRect(x, y + h - 150, w * 0.62, 70); txt(c, o.l1 ?? "MYSTERY INVESTOR", x + 30, y + h - 115, "bold 40px Poppins", "#fff", "left");
    c.fillStyle = "#f4f4f4"; c.fillRect(x, y + h - 80, w, 80); txt(c, o.l2 ?? "MADE BILLIONS BETTING AGAINST THE BANKS", x + 30, y + h - 40, "bold 32px Poppins", "#1e1a2a", "left");
    c.fillStyle = "#c8262e"; rr(c, x + 30, y + 30, 120, 50, 8); c.fill(); txt(c, "LIVE", x + 90, y + 57, "bold 32px Poppins", "#fff");
    if (o.bigline) { const a = seg(t, o.bigT, o.bigT + 0.25); c.save(); c.globalAlpha = a; c.fillStyle = "rgba(0,0,0,0.6)"; c.fillRect(x, y + 60, w, 150); txt(c, o.bigline, x + w / 2, y + 136, "800 92px Poppins", "#fff"); c.restore(); }
  });
}

// ---------------- Part 7 props
function pc(c, x, y, s, t, i, L = 1) { // tower PC + monitor mining
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = ink(dk([46, 48, 60], L)); rr(c, -150, -170, 200, 160, 10); c.fill(); c.fillStyle = "#08160e"; rr(c, -138, -158, 176, 120, 6); c.fill();
  c.fillStyle = "#3dff8a"; c.font = "bold 16px DejaVu Sans Mono"; c.textAlign = "left"; for (let r = 0; r < 5; r++) { const v = Math.floor(hash(i * 31 + r + Math.floor(t * 6)) * 0xffffff).toString(16).padStart(6, "0"); c.globalAlpha = 0.5 + 0.5 * hash(r + i); c.fillText(v + v.slice(0, 4), -130, -134 + r * 22); } c.globalAlpha = 1;
  c.fillStyle = ink(dk([36, 36, 46], L)); c.fillRect(-60, -10, 20, 30); rr(c, -110, 18, 120, 12, 6); c.fill();
  c.fillStyle = ink(dk([30, 30, 40], L)); rr(c, 70, -190, 110, 220, 10); c.fill();
  const on = Math.sin(t * 9 + i * 1.7) > 0; circle(c, 125, -150, 8, on ? "#5dff9a" : "#1e5a36"); circle(c, 125, -125, 6, "#ff9a3a");
  c.strokeStyle = "rgba(255,255,255,0.15)"; c.lineWidth = 3; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(125, -60, 26, t * 12 + k * 2.1, t * 12 + k * 2.1 + 1); c.stroke(); }
  c.restore();
}
function basement(c, t, L = 1) {
  vgrad(c, 0, 0, W, H, [[0, dk([46, 40, 50], L)], [1, dk([24, 20, 28], L)]]);
  c.fillStyle = ink(dk([70, 62, 66], L)); for (let r = 0; r < 14; r++) for (let q = 0; q < 8; q++) { c.globalAlpha = 0.35; rr(c, (r % 2) * 70 + q * 140 - 40, 420 + r * 70, 132, 62, 4); c.fill(); } c.globalAlpha = 1;
  c.fillStyle = ink(dk([40, 34, 36], L)); c.fillRect(0, 1460, W, 460);
  c.fillStyle = "#ffe9a8"; c.beginPath(); c.moveTo(500, 470); c.lineTo(580, 470); c.lineTo(560, 500); c.lineTo(520, 500); c.closePath(); c.fill(); glow(c, 540, 520, 420, [255, 230, 160], 0.25 * L);
}
function farm(c, t, k = 1, note = true) { // 12 mining PCs on shelves
  for (let r = 0; r < 3; r++) { c.fillStyle = "#5a4636"; c.fillRect(60, 760 + r * 300, 960, 18); for (let q = 0; q < 4; q++) { const i = r * 4 + q, a = clamp(k * 12 - i); if (a <= 0) continue; c.save(); c.globalAlpha = a; pc(c, 170 + q * 240, 750 + r * 300, 0.95, t, i); c.restore(); } }
  glow(c, 540, 1050, 700, [80, 255, 150], 0.12 * k);
  if (note) { c.save(); c.translate(900, 560); c.rotate(0.06); c.fillStyle = "#ffe36a"; c.fillRect(-90, -60, 180, 120); txt(c, "FOLLOW", 0, -18, "bold 30px Poppins", "#3a2c1a"); txt(c, "FOR PART 8", 0, 22, "bold 30px Poppins", "#3a2c1a"); c.restore(); }
}
function coin(c, x, y, r, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); circle(c, 0, 0, r, "#f2a024"); circle(c, 0, 0, r * 0.8, "#ffbf3a"); txt(c, "B", r * 0.04, r * 0.04, `800 ${r * 1.1}px Poppins`, "#fff3d0"); c.strokeStyle = "#fff3d0"; c.lineWidth = r * 0.1; for (const dx of [-r * 0.12, r * 0.15]) { c.beginPath(); c.moveTo(dx, -r * 0.72); c.lineTo(dx, -r * 0.55); c.moveTo(dx, r * 0.55); c.lineTo(dx, r * 0.72); c.stroke(); } c.restore(); }
function laptop(c, x, y, s, open = 1, drawScreen = null, dirty = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = "#6a6e78"; c.beginPath(); c.moveTo(-340, 0); c.lineTo(340, 0); c.lineTo(390, 60); c.lineTo(-390, 60); c.closePath(); c.fill(); c.fillStyle = "#4a4e58"; c.fillRect(-390, 60, 780, 14);
  if (open > 0) { c.save(); c.scale(1, open); c.fillStyle = "#3a3e48"; rr(c, -330, -480, 660, 480, 22); c.fill(); c.fillStyle = "#0c1018"; rr(c, -304, -456, 608, 430, 10); c.fill(); if (drawScreen) { c.save(); c.beginPath(); rr(c, -304, -456, 608, 430, 10); c.clip(); drawScreen(); c.restore(); } c.restore(); }
  if (dirty > 0) { c.globalAlpha = dirty; c.strokeStyle = "#f2c84a"; c.lineWidth = 12; c.lineCap = "round"; for (let i = 0; i < 9; i++) { c.beginPath(); const sx = -260 + hash(i) * 500, sy = -420 + hash(i + 4) * 420; c.moveTo(sx, sy); for (let k = 1; k < 6; k++) c.quadraticCurveTo(sx + k * 30 - 15, sy + Math.sin(k + i) * 40, sx + k * 30, sy + Math.cos(k * 1.3 + i) * 30); c.stroke(); } circle(c, 120, -200, 40, "rgba(232,96,46,0.85)"); circle(c, -150, -80, 28, "rgba(232,96,46,0.8)"); c.globalAlpha = 1; }
  c.restore();
}
function bags(c, t, L = 1) { const cols = [[28, 40, 30], [34, 48, 36], [22, 30, 26]]; for (let i = 0; i < 9; i++) { const x = 80 + (i % 5) * 230 + (i > 4 ? 110 : 0), y = i > 4 ? 1560 : 1420, r = 150 + 40 * hash(i); c.fillStyle = ink(dk(cols[i % 3], L)); c.beginPath(); c.ellipse(x, y, r, r * 0.8, 0, 0, Math.PI * 2); c.fill(); c.fillStyle = ink(dk([60, 80, 64], L)); c.beginPath(); c.ellipse(x - r * 0.3, y - r * 0.4, r * 0.2, r * 0.12, -0.5, 0, Math.PI * 2); c.fill(); } }
function forum(c, x, y, w, h, t, o) { // generic forum page inside a screen rect
  c.fillStyle = "#e9ecf2"; c.fillRect(x, y, w, h); c.fillStyle = "#3a4a6a"; c.fillRect(x, y, w, 64); txt(c, "BITCOIN FORUM", x + 24, y + 33, "bold 30px Poppins", "#fff", "left");
  c.fillStyle = "#fff"; rr(c, x + 20, y + 84, w - 40, h - 104, 12); c.fill(); c.strokeStyle = "#c8cdd8"; c.lineWidth = 3; rr(c, x + 20, y + 84, w - 40, h - 104, 12); c.stroke();
  circle(c, x + 70, y + 136, 32, "#14141c"); c.strokeStyle = "rgba(220,230,255,0.9)"; c.lineWidth = 3; for (const s of [-1, 1]) { c.beginPath(); c.arc(x + 70 + s * 11, y + 134, 7, 0, 7); c.stroke(); }
  txt(c, "DannyNet", x + 118, y + 122, "bold 32px Poppins", "#c8262e", "left"); txt(c, "member since: day one", x + 118, y + 156, "22px Poppins", "#7a8094", "left");
  c.fillStyle = "#1e2230"; c.font = "600 36px Poppins"; c.textAlign = "left"; c.textBaseline = "middle"; let yy = y + 230; for (const [line, t0] of o.lines) { if (t < t0) break; const n = Math.floor(clamp((t - t0) / 0.9) * line.length); c.fillText(line.slice(0, n), x + 50, yy); yy += 54; }
}

// ---------------- Part 8 props
function exchangeWin(c, x, y, w, h, t, o = {}) { // generic exchange window
  c.fillStyle = "#10161e"; rr(c, x, y, w, h, 18); c.fill(); c.fillStyle = "#1e2a3a"; rr(c, x, y, w, 70, 18); c.fill(); c.fillRect(x, y + 50, w, 20);
  txt(c, o.title ?? "BTC / USD EXCHANGE", x + 28, y + 36, "bold 30px Poppins", "#cfe0ff", "left");
  circle(c, x + w - 40, y + 35, 10, o.dot ?? "#5dff9a");
}
function orders(c, x, y, w, t, t0, n = 9, col = "#ff5a64", label = "SELL") { for (let i = 0; i < n; i++) { const a = clamp((t - t0) * 6 - i); if (a <= 0) continue; c.globalAlpha = a; txt(c, `${label}  ${fmt(20000 + hash(i) * 60000)} BTC`, x, y + i * 46, "bold 30px DejaVu Sans Mono", col, "left"); } c.globalAlpha = 1; }

// ================================================================ scenes
function sceneHook(c, t) {
  if (t < HK[1]) { // first frame must work for a stranger: big claim + price tag
    vgrad(c, 0, 0, W, H, [[0, [50, 34, 10]], [1, [18, 12, 4]]]); rays(c, 540, 1050, t, [255, 200, 80], 0.14);
    coin(c, 540, 1040, 230, 1); c.save(); c.translate(760, 860); c.rotate(0.12); c.fillStyle = CREAM; rr(c, -130, -60, 260, 120, 18); c.fill(); txt(c, "$0.01", 0, 4, "bold 68px DejaVu Sans Mono", "#c8343e"); c.restore();
    c.save(); c.lineJoin = "round"; c.lineWidth = 16; c.strokeStyle = "#0c0a18"; c.font = "800 92px Poppins"; c.textAlign = "center"; c.textBaseline = "middle";
    c.strokeText("I BOUGHT BITCOIN", 540, 560); c.fillStyle = "#fff"; c.fillText("I BOUGHT BITCOIN", 540, 560); c.strokeText("FOR 1 CENT", 540, 670); c.fillStyle = GOLD; c.fillText("FOR 1 CENT", 540, 670); c.restore();
  } else if (t < HK[3]) { // "that never happened"
    vgrad(c, 0, 0, W, H, [[0, [24, 28, 40]], [1, [10, 12, 18]]]); exchangeWin(c, 90, 520, 900, 760, t, { dot: "#ff5a64" });
    txt(c, "ORDER #4471", 540, 700, "bold 40px DejaVu Sans Mono", "#8aa0c0"); txt(c, "BUY 300,000 BTC @ $0.01", 540, 790, "bold 44px DejaVu Sans Mono", "#5dff9a");
    stamp(c, 540, 1010, 1.3, -0.1, "CANCELLED", RED, pop(t, HK[2] + 0.1, 0.2));
  } else { // Danny's biggest mistake
    const k = lin(t, HK[3], sc1("hook")); vgrad(c, 0, 0, W, H, [[0, [16, 16, 30]], [1, [6, 6, 12]]]); glow(c, 540, 900, 700, [100, 140, 255], 0.2);
    c.save(); push(c, 540, 900, lerp(1.0, 1.12, easeInOut(k))); silhouette(c, 540, 860, 230, 0, 0.5 + 0.5 * Math.sin(t * 3)); c.restore();
    label(c, "BIGGEST MISTAKE YET", 540, 1430, pop(t, HK[3] + 0.8), "rgba(200,40,50,0.95)", "#fff", 54);
  }
  soft(c, 0.4); dip(c, t, HK[1], 0.05); dip(c, t, HK[3], 0.06);
}
function sceneCrash(c, t) {
  if (t < CR[2]) { vgrad(c, 0, 0, W, H, [[0, [50, 14, 20]], [1, [20, 6, 10]]]); calendar(c, 540, 780, 0.8, "JUN 19", "2011", 0); if (t > CR[1]) label(c, "5:15 PM", 540, 1260, pop(t, CR[1]), "rgba(10,10,20,0.9)", GOLD, 64); }
  else if (t < CR[4]) { vgrad(c, 0, 0, W, H, [[0, [24, 28, 40]], [1, [10, 12, 18]]]); exchangeWin(c, 90, 520, 900, 820, t, { title: "ORDER BOOK" }); orders(c, 140, 640, 820, t, CR[2] + 0.2, 13); }
  else { // price hits one cent
    vgrad(c, 0, 0, W, H, [[0, [50, 8, 14]], [1, [16, 4, 8]]]); screen(c, 70, 520, 940, 720);
    const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([u, u < 0.4 ? 0.82 + 0.03 * Math.sin(i) : 0.82 * Math.max(0.002, 1 - (u - 0.4) * 10)]); }
    chart(c, 110, 560, 860, 640, pts, seg(t, CR[4], CR[5] + 0.6), "#ff4a5a", 12); txt(c, "$17.50", 130, 610, "bold 40px DejaVu Sans Mono", "#fff", "left");
    bigNum(c, "$0.01", 540, 1400, pop(t, CR[5] + 0.5), "#ff4a5a", 160); flashAt(c, t, CR[5] + 0.5, 0.3, 0.35, [255, 60, 70]);
  }
  soft(c, 0.4); dip(c, t, CR[2], 0.06); dip(c, t, CR[4], 0.06);
}
function sceneBuy(c, t) {
  if (t < BY[2]) { // Leo at the laptop, clicking BUY
    const k = lin(t, sc0("buy"), BY[2]); basement(c, t, 0.7); farm(c, t, 1, false); tint(c, [14, 10, 22], 0.4);
    c.save(); push(c, 540, 1200, lerp(1.0, 1.08, k)); laptop(c, 540, 1300, 0.9, 1, () => { exchangeWin(c, -304, -456, 608, 430, t); bigButton(c, 0, -170, seg(t, BY[1] + 0.3, BY[1] + 0.5), "BUY", [46, 140, 84]); }); c.restore();
    flashAt(c, t, BY[1] + 0.45, 0.2, 0.25, [200, 255, 200]);
  } else { // 300,000 BTC for $3,000
    vgrad(c, 0, 0, W, H, [[0, [60, 40, 10]], [1, [24, 16, 4]]]); rays(c, 540, 1000, t, [255, 200, 80], 0.15);
    for (let i = 0; i < 40; i++) coin(c, 140 + (i % 8) * 114 + (Math.floor(i / 8) % 2) * 57, 1420 - Math.floor(i / 8) * 60, 60, pop(t, BY[2] + i * 0.025));
    bigNum(c, "300,000 BTC", 540, 700, pop(t, BY[2]), "#ffbf3a", 120); if (t > BY[3]) label(c, "FOR $3,000", 540, 880, pop(t, BY[3]), "rgba(10,10,20,0.9)", "#7dffa8", 64);
  }
  soft(c, 0.4); dip(c, t, BY[2], 0.06);
}
function sceneDad(c, t) {
  const k = lin(t, sc0("dad"), sc1("dad")); kitchen(c, t); c.save(); push(c, 540, 1300, lerp(1.0, 1.05, k));
  person(c, DAD, 380, 1800, 1.05, { top: DENIM, face: { mood: t < DD[2] ? "worried" : "grin", lx: 1.5 } }); person(c, LEO, 780, 1800, 0.9, { top: HOODIE, face: { mood: "grin", lx: -1.5 } }); c.restore();
  if (t < DD[1]) bubble(c, 400, 640, ["How much", "did you spend?"], { k: pop(t, sc0("dad") + 0.2), font: "800 62px Poppins", lh: 74, tail: [0, 220] });
  else if (t < DD[2]) bubble(c, 720, 640, ["$3,000."], { k: pop(t, DD[1]), font: "800 80px Poppins", tail: [0, 260] });
  else bubble(c, 420, 640, ["Cheapest thing", "you ever bought."], { k: pop(t, DD[2]), font: "800 62px Poppins", lh: 74, tail: [0, 220] });
  soft(c, 0.4);
}
function sceneCancel(c, t) {
  if (t < CN[2]) { // the exchange shut down for a week
    vgrad(c, 0, 0, W, H, [[0, [24, 28, 40]], [1, [10, 12, 18]]]); exchangeWin(c, 90, 520, 900, 700, t, { dot: "#ff5a64" });
    txt(c, "TRADING HALTED", 540, 760, "800 70px Poppins", "#ff5a64"); txt(c, "under maintenance", 540, 850, "36px Poppins", "#8aa0c0");
    if (t > CN[1]) { const d = Math.min(7, 1 + Math.floor((t - CN[1]) * 5)); label(c, `DAY ${d} OF 7`, 540, 1340, 1, "rgba(10,10,20,0.9)", GOLD, 60); }
  } else { // every trade from the crash cancelled — including mine
    const k = lin(t, CN[2], sc1("cancel")); vgrad(c, 0, 0, W, H, [[0, [24, 28, 40]], [1, [10, 12, 18]]]); exchangeWin(c, 90, 520, 900, 700, t);
    txt(c, "ALL TRADES FROM JUNE 19", 540, 700, "bold 40px Poppins", "#cfe0ff"); txt(c, "HAVE BEEN ROLLED BACK", 540, 760, "bold 40px Poppins", "#cfe0ff");
    txt(c, "BUY 300,000 BTC @ $0.01", 540, 900, "bold 40px DejaVu Sans Mono", "#5dff9a"); stamp(c, 540, 920, 1.2, -0.1, "CANCELLED", RED, pop(t, CN[4], 0.2));
    if (t > CN[5]) { c.save(); c.globalAlpha = seg(t, CN[5], CN[5] + 0.2); c.translate(0, 0); leoMini(c, t); c.restore(); }
  }
  soft(c, 0.4); dip(c, t, CN[2], 0.06);
}
function leoMini(c, t) { c.save(); c.beginPath(); c.rect(0, 1100, W, 600); c.clip(); body(c, 540, 1560, 460, 400, HOODIE); head(c, LEO, 540, 1330, 150, { mood: "shock" }); c.restore(); }
function sceneDead(c, t) {
  if (t < DE[1]) { vgrad(c, 0, 0, W, H, [[0, [40, 30, 70]], [1, [16, 12, 30]]]); rays(c, 540, 900, t, [180, 140, 255], 0.12); bigNum(c, "THE CRAZY PART", 540, 900, pop(t, sc0("dead")), GOLD, 96); }
  else if (t < DE[3]) { basement(c, t, 0.8); farm(c, t, 1, false); tint(c, [20, 14, 4], 0.35); bigNum(c, "150,000 BTC", 540, 1150, pop(t, DE[1] + 0.2), "#ffbf3a", 110); label(c, "STILL OURS", 540, 1300, pop(t, DE[2]), "rgba(10,10,20,0.9)", "#7dffa8", 50); }
  else { // fell to $2, "Bitcoin is dead"
    vgrad(c, 0, 0, W, H, [[0, [40, 8, 14]], [1, [16, 4, 8]]]); screen(c, 70, 520, 940, 560);
    chart(c, 110, 560, 860, 480, wig(24, (u) => 0.85 - 0.8 * Math.pow(u, 0.6)), seg(t, DE[3], DE[4] + 0.8), "#ff4a5a", 12); txt(c, "NOV 2011", 130, 600, "bold 38px Poppins", "rgba(255,255,255,0.75)", "left");
    bigNum(c, "$2", 860, 960, pop(t, DE[4] + 0.6), "#ff4a5a", 110);
    if (t > DE[5]) { headline(c, 330, 1300, -0.06, "BITCOIN", "IS DEAD", pop(t, DE[5]), "#c8343a", 50); headline(c, 770, 1380, 0.06, "\"TOLD YOU", "SO\"", pop(t, DE[5] + 0.3), "#c8343a", 50); }
  }
  soft(c, 0.4); dip(c, t, DE[1], 0.06); dip(c, t, DE[3], 0.06);
}
function sceneMoon(c, t) {
  if (t < MO[6]) {
    vgrad(c, 0, 0, W, H, [[0, [40, 26, 10]], [1, [16, 10, 4]]]); screen(c, 70, 540, 940, 720);
    const pts = []; for (let i = 0; i <= 50; i++) { const u = i / 50; pts.push([u, 0.04 + 0.3 * Math.exp(-Math.pow((u - 0.45) * 9, 2)) + (u > 0.7 ? 0.9 * Math.pow((u - 0.7) / 0.3, 1.5) : 0) + 0.015 * Math.sin(i * 1.3)]); }
    chart(c, 110, 580, 860, 640, pts, seg(t, MO[0], MO[5]), "#ffbf3a", 12); txt(c, "BTC · 2012–2013", 110, 620, "bold 38px Poppins", "rgba(255,255,255,0.75)", "left");
    if (t > MO[2]) label(c, "APR 2013: $266", 430, 1010, pop(t, MO[2] + 0.3), "rgba(10,10,20,0.9)", "#ffbf3a", 40);
    if (t > MO[4]) bigNum(c, "$1,000+", 540, 1400, pop(t, MO[4] + 0.2), "#ffbf3a", 140);
  } else { vgrad(c, 0, 0, W, H, [[0, [20, 60, 30]], [1, [8, 24, 12]]]); bills(c, t, MO[6], 30); rays(c, 540, 900, t, [120, 255, 160], 0.1); bigNum(c, "$150,000,000", 540, 900, pop(t, MO[6] + 0.2), "#7dffa8", 104); }
  soft(c, 0.4); dip(c, t, MO[6], 0.06);
}
function sceneDanny(c, t) {
  const k = lin(t, sc0("danny"), sc1("danny")); vgrad(c, 0, 0, W, H, [[0, [16, 18, 34]], [1, [6, 6, 14]]]); glow(c, 540, 900, 700, [120, 160, 255], 0.2);
  c.save(); push(c, 540, 950, lerp(1.0, 1.1, easeInOut(k)));
  laptop(c, 540, 1240, 1.25, 1, () => { forum(c, -304, -456, 608, 430, t, { lines: [["\"Look at my account.\"", DN[0] + 0.2]] });
    if (t > DN[1]) { c.save(); c.globalAlpha = seg(t, DN[1], DN[1] + 0.3); c.fillStyle = "#10161e"; rr(c, -260, -200, 520, 160, 12); c.fill(); txt(c, "EXCHANGE ACCOUNT · DannyNet", 0, -170, "bold 22px Poppins", "#8aa0c0"); txt(c, t > DN[3] ? "200,000 BTC" : "", 0, -105, "bold 56px DejaVu Sans Mono", "#ffbf3a"); c.restore(); } });
  c.restore(); if (t > DN[2]) label(c, "SAME EXCHANGE", 540, 1480, pop(t, DN[2]), "rgba(200,40,50,0.95)", "#fff", 50);
  soft(c, 0.45);
}
function sceneTrap(c, t) {
  if (t < TP[1]) { const k = lin(t, sc0("trap"), TP[1]); leoBust(c, t, "shock", k, [[20, 24, 60], [8, 8, 20]]); }
  else if (t < TP[5]) { // Feb 2014: the exchange collapses, 850,000 BTC gone
    vgrad(c, 0, 0, W, H, [[0, [50, 14, 20]], [1, [20, 6, 10]]]);
    if (t < TP[2]) calendar(c, 540, 820, 0.85, "FEB", "2014", 0);
    else { const f = easeIn2(seg(t, TP[2] + 0.3, TP[2] + 1.6)); exchangeWin(c, 90, 520 + f * 260, 900, 600, t, { dot: "#ff5a64", title: "WITHDRAWALS HALTED" }); c.save(); c.translate(540, 820 + f * 260); c.rotate(f * 0.25); txt(c, "BANKRUPT", 0, 0, "800 90px Poppins", "#ff5a64"); c.restore();
      if (t > TP[3]) bigNum(c, "850,000 BTC", 540, 1380, pop(t, TP[3] + 0.3), "#ff4a5a", 110); if (t > TP[4]) label(c, "GONE", 540, 1520, pop(t, TP[4]), "rgba(200,40,50,0.95)", "#fff", 60); }
  } else { // forgot… or a trap
    const k = lin(t, TP[5], sc1("trap")); vgrad(c, 0, 0, W, H, [[0, [16, 16, 30]], [1, [6, 6, 12]]]); glow(c, 540, 900, 700, [255, 60, 70], 0.18);
    c.save(); push(c, 540, 900, lerp(1.05, 1.25, easeInOut(k))); silhouette(c, 540, 860, 230, seg(t, TP[6], TP[6] + 0.5), 0.6 + 0.4 * Math.sin(t * 3)); c.restore();
    label(c, t < TP[6] ? "FORGOT…?" : "…OR A TRAP?", 540, 1430, pop(t, t < TP[6] ? TP[5] : TP[6]), "rgba(200,40,50,0.95)", "#fff", 60); flashAt(c, t, TP[6] + 0.3, 0.3, 0.35, [255, 60, 70]);
  }
  soft(c, 0.45); dip(c, t, TP[1], 0.06); dip(c, t, TP[5], 0.06);
}
function sceneVote(c, t) {
  const s0 = sc0("vote");
  basement(c, t, 0.5); farm(c, t, 1, false); tint(c, [14, 10, 22], 0.72); if (t < s0 + 0.3) tint(c, [14, 10, 22], 1 - (t - s0) / 0.3);
  const b = seg(t, s0 + 0.15, s0 + 0.5, easeOut);
  if (b > 0) { c.save(); c.globalAlpha = b; txt(c, "2013 · DANNY HAS 200,000 BTC ON THE EXCHANGE", 540, 436, "bold 32px Poppins", GOLD); txt(c, "YOU DECIDE.", 540, 506, "bold 76px Poppins", "#fff"); c.restore(); }
  voteCard(c, t, VO[1], 290, "A", "WARN", "DANNY", [46, 140, 84], "hands");
  voteCard(c, t, VO[3], 790, "B", "LET HIM", "LOSE IT", [200, 52, 64], "cash");
  const ok = seg(t, VO[3] + 0.1, VO[3] + 0.4); if (ok > 0) { c.save(); c.globalAlpha = ok; circle(c, 540, 820, 54, CREAM); txt(c, "OR", 540, 822, "bold 40px Poppins", "#2a2240"); c.restore(); }
  const cm = seg(t, VO[5], VO[5] + 0.3); if (cm > 0) { c.save(); c.globalAlpha = cm; rr(c, 170, 1170, 740, 140, 30); c.fillStyle = "rgba(251,243,228,0.96)"; c.fill(); txt(c, "Comment  A  or  B", 520, 1222, "bold 50px Poppins", "#2a2240"); c.strokeStyle = "#2a2240"; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.moveTo(808, 1202); c.lineTo(808, 1240); c.moveTo(792, 1226); c.lineTo(808, 1242); c.lineTo(824, 1226); c.stroke(); txt(c, "the most-liked comment decides Part 9", 540, 1275, "30px Poppins", "#5a5470"); c.restore(); }
  c.save(); c.translate(900, 1420); c.rotate(0.06); c.fillStyle = "#ffe36a"; c.fillRect(-90, -60, 180, 120); txt(c, "FOLLOW", 0, -18, "bold 30px Poppins", "#3a2c1a"); txt(c, "FOR PART 9", 0, 22, "bold 30px Poppins", "#3a2c1a"); c.restore();
  soft(c, 0.4);
}
const SC = [["hook", sceneHook], ["crash", sceneCrash], ["buy", sceneBuy], ["dad", sceneDad], ["cancel", sceneCancel], ["dead", sceneDead], ["moon", sceneMoon], ["danny", sceneDanny], ["trap", sceneTrap], ["vote", sceneVote]];
function drawScene(c, t) { for (const [k, fn] of SC) if (t < sc1(k) || k === "vote") { fn(c, t); return; } }
function coverFrame(c) { sceneHook(c, 0.3); }
module.exports = { drawScene, drawHud, coverFrame, T, TJ };
