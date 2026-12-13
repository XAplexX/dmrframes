// BACK TO 1986 · Part 10 — Leo tells Dad, they meet Danny: he is from 2041, sent by older Leo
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
const HK = segs("L1"), TL = segs("T1"), DA = segs("D1"), TW = segs("M1"), RV = segs("R1"), FU = segs("F1"), SN = segs("W1"), BX = segs("X1"), OF = segs("K1"), WH = segs("Z1"), VO = segs("V1");
const fmt = (n) => Math.round(n).toLocaleString("en-US");

// ---------------- HUD: just the year (2014), hidden during the big reveal scenes
function drawHud(c, t) {
  if (t > sc0("rh1") && t < sc0("vote")) return;
  c.save(); c.translate(540, 168);
  c.fillStyle = "rgba(0,0,0,0.35)"; rr(c, -196 + 6, -86 + 8, 392, 172, 24); c.fill(); c.fillStyle = "#3a2c4e"; rr(c, -196, -86, 392, 172, 24); c.fill();
  txt(c, "THE YEAR IS", 0, -58, "bold 26px Poppins", GOLD);
  for (let i = 0; i < 4; i++) flap(c, -132 + i * 88, 22, 76, 104, "2014"[i], 76);
  c.restore();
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

// ---------------- Part 10 props
const OLD = { skin: [228, 190, 160], hair: [200, 200, 205], style: "dad" };
function rehook(c, t, t0, text, dur = 1.7) { // mid-video re-hook banner (retention test)
  const k = seg(t, t0, t0 + 0.2) * (1 - seg(t, t0 + dur - 0.25, t0 + dur)); if (k <= 0) return;
  c.save(); c.globalAlpha = k; c.fillStyle = "rgba(12,10,24,0.92)"; c.fillRect(0, 420, W, 190);
  c.font = "800 62px Poppins"; let s = 62; while (c.measureText(text).width > 1000) { s -= 2; c.font = `800 ${s}px Poppins`; }
  c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#ffd34a"; c.fillText(text, 540, 515); c.restore();
}
function tower(c, t) { cityNight(c, t, 0.8, 1); c.fillStyle = "rgba(120,170,220,0.35)"; c.fillRect(380, 260, 320, 1400); c.strokeStyle = "rgba(200,230,255,0.5)"; c.lineWidth = 3;
  for (let y = 300; y < 1660; y += 60) { c.beginPath(); c.moveTo(380, y); c.lineTo(700, y); c.stroke(); } for (let x = 420; x < 700; x += 70) { c.beginPath(); c.moveTo(x, 260); c.lineTo(x, 1660); c.stroke(); }
  c.fillStyle = "rgba(255,230,150,0.9)"; c.fillRect(380, 260, 320, 60); }
function machine(c, x, y, r, t, k = 1) { c.save(); c.translate(x, y); c.globalAlpha = k; glow(c, 0, 0, r * 2.2, [90, 200, 255], 0.35);
  for (let i = 0; i < 3; i++) { c.strokeStyle = `rgba(120,220,255,${0.9 - i * 0.25})`; c.lineWidth = 14 - i * 4; c.beginPath(); c.ellipse(0, 0, r * (1 + i * 0.18), r * 0.38 * (1 + i * 0.18), t * (0.8 + i * 0.4), 0, Math.PI * 2); c.stroke(); }
  circle(c, 0, 0, r * 0.22, "#e8f8ff"); c.restore(); }
function blackBox(c, x, y, s, t, glowK = 0.5) { c.save(); c.translate(x, y); c.scale(s, s); glow(c, 0, 0, 260, [90, 200, 255], glowK * (0.6 + 0.4 * Math.sin(t * 4)));
  c.fillStyle = "rgba(0,0,0,0.4)"; rr(c, -150 + 10, -95 + 14, 300, 190, 22); c.fill(); c.fillStyle = "#121218"; rr(c, -150, -95, 300, 190, 22); c.fill();
  c.fillStyle = `rgba(110,220,255,${0.5 + 0.5 * Math.abs(Math.sin(t * 3))})`; rr(c, -60, -8, 120, 16, 8); c.fill(); c.restore(); }
function table(c) { c.fillStyle = "#4a3426"; c.fillRect(0, 1250, W, 670); c.fillStyle = "#5c4232"; c.fillRect(0, 1250, W, 26); }
function keys(c, x, y, t) { c.save(); c.translate(x, y); c.rotate(Math.sin(t * 9) * 0.25); c.strokeStyle = "#d8d0b8"; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 30, 0, 7); c.stroke();
  c.fillStyle = "#c8c0a8"; rr(c, 10, 20, 26, 110, 6); c.fill(); rr(c, -36, 22, 24, 90, 6); c.fill(); c.restore(); }
function card(c, x, y, title, sub, col, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = "rgba(0,0,0,0.35)"; rr(c, -200 + 8, -120 + 10, 400, 240, 26); c.fill(); c.fillStyle = col; rr(c, -200, -120, 400, 240, 26); c.fill();
  txt(c, title, 0, -36, "800 64px Poppins", "#fff"); txt(c, sub, 0, 44, "bold 36px Poppins", "rgba(255,255,255,0.85)"); c.restore(); }
function arrowDown(c, x, y0, y1, k) { if (k <= 0) return; c.strokeStyle = GOLD; c.lineWidth = 14; c.lineCap = "round"; const y = lerp(y0, y1, k); c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y); c.stroke(); c.beginPath(); c.moveTo(x - 30, y - 34); c.lineTo(x, y); c.lineTo(x + 30, y - 34); c.stroke(); }

// ================================================================ scenes
function sceneHook(c, t) {
  if (t < HK[2]) { // stranger-proof first frame: the claim + a specific ending tease
    kitchen(c, t, 0.9); c.save(); push(c, 540, 1500, lerp(1.0, 1.05, lin(t, 0, HK[2])));
    person(c, DAD, 330, 1800, 1.0, { top: DENIM, face: { mood: "shock", lx: 3 } }); person(c, LEO, 760, 1800, 0.88, { top: HOODIE, face: { mood: "determined", lx: -3 } }); c.restore();
    c.save(); c.lineJoin = "round"; c.lineWidth = 16; c.strokeStyle = "#0c0a18"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "800 84px Poppins"; c.strokeText("I TOLD MY DAD", 540, 520); c.fillStyle = "#fff"; c.fillText("I TOLD MY DAD", 540, 520);
    c.font = "800 92px Poppins"; c.strokeText("I'M FROM THE FUTURE", 540, 630); c.fillStyle = GOLD; c.fillText("I'M FROM THE FUTURE", 540, 630);
    c.font = "600 40px Poppins"; c.lineWidth = 10; c.strokeText("(…and what he whispered at the end)", 540, 730); c.fillStyle = "#ffd9a0"; c.fillText("(…and what he whispered at the end)", 540, 730); c.restore();
  } else if (t < HK[5]) { vgrad(c, 0, 0, W, H, [[0, [24, 20, 44]], [1, [8, 8, 18]]]); silhouette(c, 540, 980, 210, 0.3, 0.5 + 0.5 * Math.sin(t * 3));
    label(c, "THE ONLY OTHER", 540, 540, pop(t, HK[3]), "rgba(10,10,20,0.9)", GOLD, 56); if (t > HK[4]) label(c, "TIME TRAVELER", 540, 640, pop(t, HK[4]), "rgba(10,10,20,0.9)", "#7dffa8", 66);
  } else { vgrad(c, 0, 0, W, H, [[0, [50, 14, 24]], [1, [18, 6, 10]]]); rays(c, 540, 1000, t, [255, 90, 90], 0.12); txt(c, "?", 540, 1060, "800 520px Poppins", "rgba(255,255,255,0.9)");
    label(c, "WHO SENT ME BACK?", 540, 560, pop(t, HK[6]), "rgba(200,40,50,0.95)", "#fff", 64); }
  soft(c, 0.4); dip(c, t, HK[2], 0.06); dip(c, t, HK[5], 0.06);
}
function sceneTell(c, t) {
  if (t < TL[1]) { vgrad(c, 0, 0, W, H, [[0, [24, 34, 60]], [1, [10, 12, 24]]]); calendar(c, 540, 820, 0.85, "FEB", "2014", 0); }
  else { const k = lin(t, TL[1], sc1("tell")); kitchen(c, t, 0.45); tint(c, [10, 10, 30], 0.35); c.save(); push(c, 540, 1500, lerp(1.0, 1.06, easeInOut(k)));
    person(c, DAD, 330, 1800, 1.0, { top: DENIM, face: { mood: t > TL[4] ? "worried" : "shock", lx: 3 } }); person(c, LEO, 760, 1800, 0.88, { top: HOODIE, face: { mood: "worried", lx: -3 } }); c.restore();
    if (t < TL[4]) bubble(c, 700, 560, t < TL[2] ? ["\"I'm from 2026.\""] : t < TL[3] ? ["\"That's how I knew", "about the crash.\""] : ["\"And the Super Bowl.", "And Apple.\""], { k: pop(t, t < TL[2] ? TL[1] : t < TL[3] ? TL[2] : TL[3]), font: "800 52px Poppins", lh: 64, tail: [40, 180] });
    else { const r = 130; c.save(); c.translate(540, 600); circle(c, 0, 0, r, CREAM); c.strokeStyle = "#2a2240"; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
      const a = (t - TL[4]) * 6; c.lineCap = "round"; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a) * 90, -Math.cos(a) * 90); c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a / 12) * 60, -Math.cos(a / 12) * 60); c.stroke(); c.restore();
      label(c, "1 HOUR. NOT ONE WORD.", 540, 800, pop(t, TL[5]), "rgba(10,10,20,0.9)", GOLD, 52); } }
  soft(c, 0.4); dip(c, t, TL[1], 0.06);
}
function sceneDad(c, t) {
  const k = lin(t, sc0("dad"), sc1("dad")); dadBust(c, t, t < DA[4] ? "smile" : "determined", k, [[70, 54, 40], [30, 22, 16]]);
  if (t < DA[4]) bubble(c, 540, 560, t < DA[1] ? ["\"I knew.\""] : t < DA[2] ? ["\"Since the", "Super Bowl.\""] : ["\"I was waiting for", "you to tell me.\""], { k: pop(t, t < DA[1] ? DA[0] + 0.5 : t < DA[2] ? DA[1] : DA[2]), font: "800 60px Poppins", lh: 72, tail: [0, 200] });
  else { keys(c, 780, 1180, t); label(c, "LET'S GO MEET HIM", 540, 560, pop(t, DA[5]), "rgba(10,10,20,0.9)", "#7dffa8", 58); }
  soft(c, 0.4);
}
function sceneTower(c, t) {
  if (t < TW[5]) { tower(c, t); if (t > TW[1]) label(c, "SAN FRANCISCO", 540, 1500, pop(t, TW[2]), "rgba(10,10,20,0.9)", "#fff", 52); if (t > TW[3]) label(c, "TOP FLOOR", 540, 360, pop(t, TW[3]), "rgba(200,40,50,0.95)", "#fff", 56); }
  else { const k = seg(t, TW[6] - 0.2, TW[6] + 0.6, easeOut); vgrad(c, 0, 0, W, H, [[0, [30, 40, 60]], [1, [10, 14, 22]]]); rays(c, 540, 1000, t, [255, 220, 140], 0.12 * k);
    c.save(); push(c, 540, 1000, lerp(1.15, 1.0, k)); dannyBust(c, 540, 960, 230, { mood: "smile", lx: 0 }); c.restore();
    if (k < 1) { c.save(); c.globalAlpha = 1 - k; c.fillStyle = "#06060a"; c.fillRect(0, 0, W, H); silhouette(c, 540, 980, 230, 0.3, 1); c.restore(); }
    if (t > TW[6] + 0.4) label(c, "THE GARAGE GUY FROM 1990", 540, 560, pop(t, TW[6] + 0.4), "rgba(10,10,20,0.9)", GOLD, 50); }
  soft(c, 0.4); dip(c, t, TW[5], 0.06);
}
function sceneRh1(c, t) { sceneTower(c, sc1("tower") - 0.02); tint(c, [8, 6, 16], 0.35); rehook(c, t, sc0("rh1"), "BUT THAT'S NOT EVEN THE CRAZY PART…", sc1("rh1") - sc0("rh1") + 0.3); }
function sceneRh2(c, t) { sceneFuture(c, sc1("future") - 0.02); tint(c, [8, 6, 16], 0.35); rehook(c, t, sc0("rh2"), "SO WHO SENT ME BACK?", sc1("rh2") - sc0("rh2") + 0.3); }
function sceneReveal(c, t) {
  const k = lin(t, sc0("reveal"), sc1("reveal")); vgrad(c, 0, 0, W, H, [[0, [24, 30, 50]], [1, [8, 10, 18]]]);
  c.save(); push(c, 540, 1000, lerp(1.0, 1.1, easeInOut(k))); dannyBust(c, 540, 1000, 230, { mood: "determined" }); c.restore();
  if (t > RV[1] && t < RV[3]) { stamp(c, 540, 700, 1.0, -0.08, "NOT 2026", RED, pop(t, RV[1], 0.2)); }
  if (t > RV[3]) { c.save(); c.translate(540, 700); c.fillStyle = "rgba(0,0,0,0.35)"; rr(c, -196 + 6, -86 + 8, 392, 172, 24); c.fill(); c.fillStyle = "#1e4a6a"; rr(c, -196, -86, 392, 172, 24); c.fill();
    const yr = t < RV[3] + 0.5 ? String(Math.round(lerp(2026, 2041, seg(t, RV[3], RV[3] + 0.5)))) : "2041"; for (let i = 0; i < 4; i++) flap(c, -132 + i * 88, 0, 76, 104, yr[i], 76); c.restore();
    if (t > RV[4]) label(c, "15 YEARS AFTER YOU LEFT", 540, 860, pop(t, RV[4]), "rgba(10,10,20,0.9)", "#7dffa8", 50); }
  soft(c, 0.45);
}
function sceneFuture(c, t) {
  vgrad(c, 0, 0, W, H, [[0, [20, 40, 70]], [1, [6, 12, 26]]]); for (let i = 0; i < 9; i++) { const x = 60 + i * 120, h = 300 + hash(i) * 600; c.fillStyle = `rgba(90,170,255,${0.25 + 0.2 * hash(i + 3)})`; c.fillRect(x, 1500 - h, 90, h); }
  bigNum(c, "2041", 540, 560, pop(t, FU[0]), "#7fd8ff", 150);
  if (t > FU[3] && t < FU[5]) bills(c, t, FU[3], 24);
  if (t > FU[1] && t < FU[5]) label(c, "RICHEST MAN ALIVE: YOU", 540, 760, pop(t, FU[1]), "rgba(10,10,20,0.9)", GOLD, 56);
  if (t > FU[5]) { machine(c, 540, 1060, 240, t, seg(t, FU[5], FU[5] + 0.5)); label(c, "…AND A MACHINE", 540, 760, pop(t, FU[5]), "rgba(10,10,20,0.9)", "#7fd8ff", 60); }
  soft(c, 0.4);
}
function sceneSent(c, t) {
  vgrad(c, 0, 0, W, H, [[0, [30, 24, 50]], [1, [10, 8, 20]]]); machine(c, 540, 1000, 300, t, 0.35);
  card(c, 540, 760, "2041", "OLD LEO", "#2e6c8a", pop(t, SN[0] + 0.3));
  arrowDown(c, 540, 900, 1010, seg(t, SN[1], SN[1] + 0.5)); card(c, 540, 1140, "1986", "YOU", "#8a2e3a", pop(t, SN[1] + 0.3));
  if (t > SN[2]) { arrowDown(c, 860, 900, 1010, seg(t, SN[2], SN[2] + 0.5)); card(c, 860, 1360, "1990", "DANNY", "#6a4a2e", pop(t, SN[2] + 0.3)); }
  if (t > SN[4]) label(c, "TO MAKE EVERY CHOICE RIGHT", 540, 1560, pop(t, SN[4]), "rgba(10,10,20,0.9)", GOLD, 46);
  soft(c, 0.4);
}
function sceneBox(c, t) {
  if (t < BX[2]) { const k = lin(t, sc0("box"), BX[2]); dadBust(c, t, "shock", k, [[60, 40, 40], [24, 16, 16]]); }
  else { vgrad(c, 0, 0, W, H, [[0, [30, 26, 40]], [1, [12, 10, 16]]]); table(c); const u = easeOut(seg(t, BX[3], BX[3] + 1.0)); blackBox(c, lerp(1250, 540, u), 1180, 1.3, t, 0.3 + 0.4 * u);
    if (t > BX[4]) label(c, "FROM 2041", 540, 600, pop(t, BX[4]), "rgba(10,10,20,0.9)", "#7fd8ff", 60); }
  soft(c, 0.4); dip(c, t, BX[2], 0.06);
}
function sceneOffer(c, t) {
  const k = lin(t, sc0("offer"), sc1("offer")); vgrad(c, 0, 0, W, H, [[0, [16, 20, 34]], [1, [6, 8, 14]]]); c.save(); push(c, 540, 1000, lerp(1.0, 1.15, easeInOut(k))); blackBox(c, 540, 1000, 2.0, t, 0.8); c.restore();
  if (t > OF[1] && t < OF[3]) label(c, "→ 2026", 540, 600, pop(t, OF[1]), "rgba(10,10,20,0.9)", "#7fd8ff", 80);
  if (t > OF[3] && t < OF[5]) label(c, "WORKS ONCE", 540, 600, pop(t, OF[3]), "rgba(200,40,50,0.95)", "#fff", 72);
  if (t > OF[5]) stamp(c, 540, 600, 1.2, -0.08, "TRUST ME", RED, pop(t, OF[5], 0.2));
  soft(c, 0.45);
}
function sceneWhisper(c, t) {
  const k = lin(t, sc0("whisper"), sc1("whisper")); vgrad(c, 0, 0, W, H, [[0, [40, 40, 50]], [1, [14, 14, 18]]]); c.fillStyle = "#2a2a34"; for (let i = 0; i < 6; i++) c.fillRect(i * 200 - 40, 0, 12, H);
  c.save(); push(c, 540, 1500, lerp(1.0, 1.12, easeInOut(k))); person(c, DAD, 420, 1800, 1.05, { top: DENIM, face: { mood: "worried", lx: 4 } }); person(c, LEO, 720, 1800, 0.9, { top: HOODIE, face: { mood: "shock", lx: -3 } }); c.restore();
  if (t > WH[3]) bubble(c, 540, 560, t < WH[4] ? ["\"Leo…\""] : ["\"I don't believe", "a word he said.\""], { k: pop(t, t < WH[4] ? WH[3] : WH[4]), font: "800 58px Poppins", lh: 70, tail: [-120, 200] });
  soft(c, 0.45);
}
function sceneVote(c, t) {
  const s0 = sc0("vote");
  livingRoom(c, t, 0.4); tint(c, [14, 10, 22], 0.72); if (t < s0 + 0.3) tint(c, [14, 10, 22], 1 - (t - s0) / 0.3);
  const b = seg(t, s0 + 0.15, s0 + 0.5, easeOut);
  if (b > 0) { c.save(); c.globalAlpha = b; txt(c, "2014 · DANNY IS FROM 2041", 540, 436, "bold 34px Poppins", GOLD); txt(c, "YOU DECIDE.", 540, 506, "bold 76px Poppins", "#fff"); c.restore(); }
  voteCard(c, t, VO[1], 290, "A", "TRUST", "DANNY", [46, 110, 170], "hands");
  voteCard(c, t, VO[2], 790, "B", "WALK AWAY", "WITH DAD", [200, 120, 40], "house");
  const ok = seg(t, VO[2] + 0.1, VO[2] + 0.4); if (ok > 0) { c.save(); c.globalAlpha = ok; circle(c, 540, 820, 54, CREAM); txt(c, "OR", 540, 822, "bold 40px Poppins", "#2a2240"); c.restore(); }
  const cm = seg(t, VO[3], VO[3] + 0.3); if (cm > 0) { c.save(); c.globalAlpha = cm; rr(c, 170, 1170, 740, 140, 30); c.fillStyle = "rgba(251,243,228,0.96)"; c.fill(); txt(c, "Comment  A  or  B", 520, 1222, "bold 50px Poppins", "#2a2240"); c.strokeStyle = "#2a2240"; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.moveTo(808, 1202); c.lineTo(808, 1240); c.moveTo(792, 1226); c.lineTo(808, 1242); c.lineTo(824, 1226); c.stroke(); txt(c, "the most-liked comment decides Part 11", 540, 1275, "30px Poppins", "#5a5470"); c.restore(); }
  c.save(); c.translate(900, 1420); c.rotate(0.06); c.fillStyle = "#ffe36a"; c.fillRect(-100, -60, 200, 120); txt(c, "FOLLOW", 0, -18, "bold 30px Poppins", "#3a2c1a"); txt(c, "FOR PART 11", 0, 22, "bold 30px Poppins", "#3a2c1a"); c.restore();
  soft(c, 0.4);
}
const SC = [["hook", sceneHook], ["tell", sceneTell], ["dad", sceneDad], ["tower", sceneTower], ["rh1", sceneRh1], ["reveal", sceneReveal], ["future", sceneFuture], ["rh2", sceneRh2], ["sent", sceneSent], ["box", sceneBox], ["offer", sceneOffer], ["whisper", sceneWhisper], ["vote", sceneVote]];
function drawScene(c, t) { for (const [k, fn] of SC) if (t < sc1(k) || k === "vote") { fn(c, t); return; } }
function coverFrame(c) { sceneHook(c, 0.3); }
module.exports = { drawScene, drawHud, coverFrame, T, TJ };
