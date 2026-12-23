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


function noteCard(c, x, y, s, lines, k, rot = -0.03) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * k, s * k);
  c.fillStyle = "rgba(0,0,0,0.35)"; rr(c, -400 + 10, -300 + 14, 800, 600, 14); c.fill(); c.fillStyle = "#f6f0dc"; rr(c, -400, -300, 800, 600, 14); c.fill();
  c.strokeStyle = "rgba(90,120,200,0.25)"; c.lineWidth = 3; for (let yy = -220; yy < 280; yy += 70) { c.beginPath(); c.moveTo(-360, yy + 20); c.lineTo(360, yy + 20); c.stroke(); }
  lines.forEach(([txt_, kk], i) => { if (kk <= 0) return; c.save(); c.globalAlpha = Math.min(1, kk); txt(c, txt_, -350, -200 + i * 70, "italic 600 44px Poppins", "#26304a", "left"); c.restore(); }); c.restore(); }
function frameDad(c, x, y, s, gray) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = "#6a4a2e"; rr(c, -230, -290, 460, 580, 16); c.fill(); c.fillStyle = gray ? "#8a8a8a" : "#e8dcc0"; rr(c, -200, -260, 400, 520, 8); c.fill();
  c.save(); rr(c, -200, -260, 400, 520, 8); c.clip(); person(c, DAD, 0, 470, 0.85, { top: DENIM, face: { mood: "smile", lx: 0 } }); if (gray) { c.globalCompositeOperation = "saturation"; c.fillStyle = "#808080"; c.fillRect(-200, -260, 400, 520); } c.restore(); c.restore(); }
function warm(c, t, k) { c.save(); c.globalAlpha = 0.25 * k; c.fillStyle = "#ffb25a"; c.fillRect(0, 0, W, H); c.restore(); }


const agedDad = (k) => ({ skin: DAD.skin, hair: DAD.hair.map((v, i) => lerp(v, OLD.hair[i], clamp(k))), style: "dad" });
function drawer(c, x, y, openK, t) { c.fillStyle = "#5a3e2c"; rr(c, x - 330, y - 260, 660, 520, 18); c.fill(); c.fillStyle = "#4a3222"; rr(c, x - 300, y - 230, 600, 200, 12); c.fill();
  const dy = openK * 150; c.fillStyle = "#6e4c36"; rr(c, x - 300, y + 10 + dy * 0.0, 600, 200, 12); c.fill(); c.fillStyle = "#c9a46a"; rr(c, x - 50, y + 95, 100, 26, 13); c.fill(); }
function oldBust(c, mood, k, bg) { vgrad(c, 0, 0, W, H, [[0, bg[0]], [1, bg[1]]]); c.save(); push(c, 540, 1000, lerp(1.0, 1.08, easeInOut(k))); body(c, 540, 1290, 660, 700, DENIM); head(c, OLD, 540, 980, 250, { mood }); c.restore(); }
function cake(c, x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = "#f3d9e4"; rr(c, -130, -40, 260, 120, 18); c.fill(); c.fillStyle = "#e98bb0"; rr(c, -130, -40, 260, 34, 14); c.fill();
  for (let i = 0; i < 5; i++) { const cx = -80 + i * 40; c.fillStyle = "#7fb8ff"; c.fillRect(cx - 6, -100, 12, 60); c.fillStyle = "#ffcf4a"; c.beginPath(); c.ellipse(cx, -112, 9, 16, 0, 0, Math.PI * 2); c.fill(); } c.restore(); }
function ball(c, x, y, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.4 + Math.sin(t * 3) * 0.1); c.scale(k, k); c.fillStyle = "#8a4a26"; c.beginPath(); c.ellipse(0, 0, 120, 72, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "#fff"; c.lineWidth = 8; c.beginPath(); c.moveTo(-50, 0); c.lineTo(50, 0); c.stroke(); for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 20, -14); c.lineTo(i * 20, 14); c.stroke(); } c.restore(); }
function bill(c, x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.04); c.scale(lerp(0.6, 1, easeOut(k)), lerp(0.6, 1, easeOut(k))); c.globalAlpha = clamp(k * 2);
  c.fillStyle = "rgba(0,0,0,0.3)"; rr(c, -300 + 10, -330 + 14, 600, 660, 12); c.fill(); c.fillStyle = "#fbfbf6"; rr(c, -300, -330, 600, 660, 12); c.fill();
  txt(c, "HOSPITAL BILL", 0, -260, "800 52px Poppins", "#26304a"); c.fillStyle = "#d8dce6"; for (let i = 0; i < 5; i++) c.fillRect(-240, -170 + i * 60, 300 + (i % 2) * 120, 18);
  c.fillStyle = "#26304a"; c.fillRect(-240, 150, 480, 4); txt(c, "TOTAL DUE", 0, 200, "700 40px Poppins", "#5a5470"); txt(c, "0.01", 0, 270, "800 96px Poppins", RED); c.restore(); }
function hospital(c, t) { vgrad(c, 0, 0, W, H, [[0, [190, 214, 222]], [1, [120, 150, 164]]]); c.fillStyle = "rgba(255,255,255,0.35)"; rr(c, 640, 330, 320, 420, 10); c.fill();
  c.fillStyle = "#e9eef2"; rr(c, 120, 1180, 840, 140, 30); c.fill(); c.fillStyle = "#cfd8de"; rr(c, 120, 1320, 840, 60, 10); c.fill(); c.fillStyle = "#fff"; rr(c, 150, 1090, 260, 110, 50); c.fill();
  c.strokeStyle = "#3aa86b"; c.lineWidth = 6; c.beginPath(); for (let i = 0; i < 40; i++) { const xx = 680 + i * 7, ph = (i + t * 30) % 40; c.lineTo(xx, 560 - (ph > 18 && ph < 22 ? (ph - 18) * 30 * (ph < 20 ? 1 : -1) + 0 : 0)); } c.stroke(); }


// ================================================================ world props (3 Months Asleep)
const MAX = { skin: [205, 154, 118], hair: [34, 26, 24], style: "leo" };
const NURSE = { skin: [236, 196, 166], hair: [96, 60, 40], style: "mom" };
const OLDM = { skin: [226, 186, 156], hair: [214, 214, 220], style: "dad" };
const GRAYP = { skin: [150, 150, 158], hair: [96, 96, 104], style: "leo" };
const TEAL = [52, 150, 146], GOWN = [150, 196, 230], COAT = [92, 70, 58];
function vig(c, k = 0.55) { soft(c, k); }
function grade(c, col, a) { tint(c, col, a, "soft-light"); }
function skyline(c, x, y, w, h, t, day = true) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  vgrad(c, x, y, w, h, day ? [[0, [92, 170, 236]], [1, [196, 226, 246]]] : [[0, [16, 18, 44]], [1, [60, 40, 90]]]);
  if (day) { circle(c, x + w * 0.78, y + h * 0.22, 46, "rgba(255,244,200,0.9)"); }
  for (let i = 0; i < 9; i++) { const bx = x + i * (w / 8) - 20, bh = h * (0.35 + hash(i * 3.1) * 0.45); c.fillStyle = day ? `rgb(${70 + i * 9},${96 + i * 7},${130 + i * 5})` : `rgb(${30 + i * 4},${28 + i * 3},${56 + i * 4})`; c.fillRect(bx, y + h - bh, w / 8 - 8, bh);
    c.fillStyle = day ? "rgba(255,255,255,0.35)" : "rgba(255,210,120,0.75)"; for (let r = 0; r < bh / 34 - 1; r++) for (let q = 0; q < 2; q++) if (day || hash(i * 31 + r * 7 + q) > 0.45) c.fillRect(bx + 10 + q * 26, y + h - bh + 12 + r * 34, 14, 18); }
  c.restore(); }
function hospitalRoom(c, t, o = {}) {
  vgrad(c, 0, 0, W, 1240, [[0, [58, 140, 150]], [1, [36, 104, 116]]]); c.fillStyle = "#2b8590"; c.fillRect(0, 760, W, 26);
  c.fillStyle = "#e9e4d6"; rr(c, 560, 230, 420, 470, 14); c.fill(); skyline(c, 584, 254, 372, 422, t, true); c.fillStyle = "#e9e4d6"; c.fillRect(766, 254, 10, 422); c.fillRect(584, 460, 372, 10);
  c.fillStyle = "rgba(255,250,220,0.10)"; c.beginPath(); c.moveTo(584, 254); c.lineTo(956, 254); c.lineTo(1080, 1500); c.lineTo(300, 1500); c.closePath(); c.fill();
  c.fillStyle = "#9fd4b8"; for (let i = 0; i < 6; i++) { rr(c, 60 + i * 50, 200, 56, 760, 26); c.fill(); } c.fillStyle = "#7fbf9e"; for (let i = 0; i < 6; i++) c.fillRect(84 + i * 50, 220, 8, 720); c.fillStyle = "#c8c8c8"; c.fillRect(40, 186, 360, 14);
  vgrad(c, 0, 1240, W, 680, [[0, [196, 210, 214]], [1, [140, 158, 166]]]); c.strokeStyle = "rgba(90,110,120,0.35)"; c.lineWidth = 3; for (let i = -6; i < 14; i++) { c.beginPath(); c.moveTo(540 + i * 60, 1240); c.lineTo(540 + i * 200, 1920); c.stroke(); } for (let j = 0; j < 6; j++) { const yy = 1240 + j * j * 22; c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); }
  if (o.monitor !== false) { c.fillStyle = "#5a6570"; c.fillRect(948, 820, 14, 520); c.fillStyle = "#2a2f36"; rr(c, 860, 660, 190, 170, 16); c.fill(); c.fillStyle = "#06140c"; rr(c, 874, 674, 162, 120, 8); c.fill();
    c.strokeStyle = "#3dff8a"; c.lineWidth = 4; c.beginPath(); for (let i = 0; i <= 54; i++) { const xx = 878 + i * 2.9, ph = ((i + t * 40) % 54); const yy = 744 - (ph > 24 && ph < 30 ? [0, 22, -40, 30, -8, 0][Math.floor(ph - 24)] : 0); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); txt(c, "72", 1010, 690, "bold 22px DejaVu Sans Mono", "#3dff8a"); }
  if (o.iv !== false) { c.fillStyle = "#8a96a0"; c.fillRect(120, 700, 10, 640); c.fillRect(80, 700, 90, 8); c.fillStyle = "rgba(200,230,255,0.85)"; rr(c, 92, 712, 66, 110, 20); c.fill(); c.strokeStyle = "rgba(200,230,255,0.9)"; c.lineWidth = 4; c.beginPath(); c.moveTo(125, 822); c.quadraticCurveTo(200, 1100, 330, 1150); c.stroke(); }
}
function bed(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = "#8a96a0"; c.fillRect(-440, 40, 16, 200); c.fillRect(424, 40, 16, 200); c.fillStyle = "#b9c3ca"; rr(c, -470, -150, 40, 260, 14); c.fill();
  c.fillStyle = "#f4f6f8"; rr(c, -440, -60, 880, 120, 30); c.fill(); c.fillStyle = "#fff"; rr(c, -420, -130, 230, 110, 50); c.fill(); c.restore(); }
function blanket(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = "#3f7fd0"; rr(c, -250, -90, 690, 150, 50); c.fill(); c.fillStyle = "#336cb6"; rr(c, -250, -90, 690, 34, 17); c.fill(); c.strokeStyle = "rgba(255,255,255,0.18)"; c.lineWidth = 6; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-100 + i * 140, -40); c.quadraticCurveTo(-60 + i * 140, 0, -100 + i * 140, 50); c.stroke(); } c.restore(); }
function maxInBed(c, x, y, s, mood, sit = 0, extra = {}) { bed(c, x, y, s);
  if (sit < 0.5) { head(c, MAX, x - 300 * s, y - 90 * s, 72 * s, { mood, blink: extra.blink ?? 0 }); blanket(c, x, y, s); }
  else { body(c, x - 250 * s, y - 210 * s, 230 * s, 230 * s, GOWN); head(c, MAX, x - 250 * s, y - 290 * s, 78 * s, { mood, lx: extra.lx ?? 0 }); blanket(c, x, y + 20 * s, s);
    if (extra.phone) { c.fillStyle = "#15151c"; rr(c, x - 200 * s, y - 150 * s, 70 * s, 120 * s, 12 * s); c.fill(); circle(c, x - 165 * s, y - 60 * s, 22 * s, ink(MAX.skin)); } } }
function phoneBig(c, x, y, s, t, k) { if (k <= 0) return; c.save(); c.translate(x, y + (1 - easeOut(k)) * 600); c.scale(s, s); c.rotate(-0.05);
  c.fillStyle = "rgba(0,0,0,0.35)"; rr(c, -230 + 14, -420 + 18, 460, 840, 60); c.fill(); c.fillStyle = "#15151c"; rr(c, -230, -420, 460, 840, 60); c.fill();
  c.fillStyle = "#eef3f1"; rr(c, -205, -390, 410, 780, 40); c.fill(); const g = c.createLinearGradient(0, -390, 0, -200); g.addColorStop(0, "#1f6f58"); g.addColorStop(1, "#164a3e"); c.fillStyle = g; rr(c, -205, -390, 410, 200, 40); c.fill(); c.fillRect(-205, -260, 410, 70);
  txt(c, "MY BANK", 0, -330, "bold 40px Poppins", "#bff5d6"); txt(c, "Hi, Max", 0, -270, "28px Poppins", "#bff5d6"); txt(c, "BALANCE", 0, -130, "bold 34px Poppins", "#5a6a66"); txt(c, "4,200.00", 0, -55, "bold 76px DejaVu Sans Mono", "#164a3e");
  const rows = [["Rent", "-1,150.00"], ["Groceries", "-62.40"], ["Paycheck", "+1,900.00"]]; rows.forEach(([a, b], i) => { c.fillStyle = "#dfe8e4"; rr(c, -175, 30 + i * 90, 350, 70, 14); c.fill(); txt(c, a, -90, 66 + i * 90, "bold 28px Poppins", "#334"); txt(c, b, 90, 66 + i * 90, "bold 26px DejaVu Sans Mono", b[0] === "+" ? "#1f8f58" : "#b03040"); });
  c.restore(); }
function billBig(c, x, y, k, rot = -0.04) { bill(c, x, y, k); }
function apartment(c, t) { vgrad(c, 0, 0, W, 1240, [[0, [52, 36, 74]], [1, [34, 24, 52]]]); c.fillStyle = "#1c1430"; rr(c, 600, 250, 380, 440, 12); c.fill(); skyline(c, 620, 270, 340, 400, t, false); c.fillStyle = "#1c1430"; c.fillRect(786, 270, 8, 400);
  c.fillStyle = "#3a2a22"; c.fillRect(0, 1240, W, 680); c.fillStyle = "#6b4a34"; rr(c, 80, 1100, 920, 40, 10); c.fill(); c.fillRect(120, 1140, 30, 400); c.fillRect(930, 1140, 30, 400);
  c.fillStyle = "#222"; c.beginPath(); c.moveTo(250, 1100); c.lineTo(290, 900); c.lineTo(310, 905); c.lineTo(285, 1100); c.fill(); c.fillStyle = "#ffcf6a"; c.beginPath(); c.moveTo(230, 900); c.lineTo(360, 900); c.lineTo(330, 830); c.lineTo(260, 830); c.closePath(); c.fill(); glow(c, 295, 960, 420, [255, 190, 90], 0.45);
  c.fillStyle = "#2a2a33"; rr(c, 520, 930, 300, 170, 12); c.fill(); c.fillStyle = "#cfe8ff"; rr(c, 536, 944, 268, 140, 6); c.fill(); txt(c, "4,200.00", 670, 1014, "bold 44px DejaVu Sans Mono", "#b03040"); c.fillStyle = "#3a3a44"; c.beginPath(); c.moveTo(500, 1100); c.lineTo(840, 1100); c.lineTo(860, 1090); c.lineTo(480, 1090); c.fill();
  for (let i = 0; i < 5; i++) { c.save(); c.translate(400 + i * 22, 1070 - i * 8); c.rotate(-0.2 + i * 0.12); c.fillStyle = i % 2 ? "#f2efe6" : "#e6dccb"; c.fillRect(-60, -36, 120, 72); c.strokeStyle = "#c9b98a"; c.lineWidth = 3; c.beginPath(); c.moveTo(-60, -36); c.lineTo(0, 4); c.lineTo(60, -36); c.stroke(); c.restore(); }
  c.save(); c.translate(880, 980); c.rotate(0.08); c.fillStyle = "#ffe36a"; c.fillRect(-80, -70, 160, 140); txt(c, "RENT", 0, -22, "800 34px Poppins", "#a02030"); txt(c, "DUE FRI!", 0, 26, "800 30px Poppins", "#a02030"); c.restore(); }
function nightRoad(c, t, g) { vgrad(c, 0, 0, W, H, [[0, [8, 10, 30]], [0.5, [26, 20, 50]], [1, [6, 6, 12]]]); skyline(c, 0, 500, W, 420, t, false);
  c.fillStyle = "#15151c"; c.beginPath(); c.moveTo(420, 920); c.lineTo(660, 920); c.lineTo(1180, 1920); c.lineTo(-100, 1920); c.closePath(); c.fill();
  c.fillStyle = "#e8d070"; for (let i = 0; i < 8; i++) { const p = ((i / 8 + t * 0.7) % 1), yy = 920 + p * p * 1000, w = 6 + p * 30; c.fillRect(540 - w / 2, yy, w, 20 + p * 80); }
  for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) { const p = ((i / 4 + t * 0.35) % 1), xx = 540 + sx * (140 + p * p * 900), yy = 900 - 200 - p * 300; c.fillStyle = "#3a3a44"; c.fillRect(xx - 4, yy, 8, 920 - yy + p * 400); glow(c, xx, yy, 60 + p * 120, [255, 190, 100], 0.5); }
  c.strokeStyle = "rgba(180,200,255,0.25)"; c.lineWidth = 2; for (let i = 0; i < 70; i++) { const xx = hash(i) * W, yy = (hash(i + 5) * H + t * 1800) % H; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx - 8, yy + 40); c.stroke(); }
  for (const s of [-1, 1]) glow(c, 540 + s * lerp(30, 280, g), lerp(950, 1200, g), lerp(50, 560, g), [255, 250, 220], lerp(0.35, 1, g)); }
function tvNews(c, x, y, s, t, k) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = "#222"; rr(c, -360, -220, 720, 440, 20); c.fill(); c.fillStyle = "#0e2a5a"; rr(c, -340, -200, 680, 400, 8); c.fill();
  c.save(); c.beginPath(); rr(c, -340, -200, 680, 400, 8); c.clip(); vgrad(c, -340, -200, 680, 400, [[0, [20, 50, 110]], [1, [8, 20, 60]]]); body(c, -150, -10, 220, 210, [40, 40, 60]); head(c, { skin: [214, 170, 140], hair: [60, 40, 30], style: "dad" }, -150, -70, 66, { mood: "smile" });
  c.fillStyle = "#fff"; rr(c, 10, -150, 300, 200, 10); c.fill(); txt(c, "RICHEST MAN", 160, -110, "800 30px Poppins", "#0e2a5a"); txt(c, "8,000", 160, -40, "800 70px DejaVu Sans Mono", "#1f8f58"); txt(c, "NET WORTH", 160, 20, "bold 22px Poppins", "#557");
  c.fillStyle = "#c8202c"; c.fillRect(-340, 100, 680, 60); txt(c, "BREAKING NEWS", -200, 131, "800 30px Poppins", "#fff"); c.fillStyle = "#fff"; c.fillRect(-340, 160, 680, 40); const tick = "GOLD 0.05 PER OUNCE  ·  NEW HOUSE 250.00  ·  BREAD 0.000002  ·  "; c.font = "bold 22px Poppins"; c.fillStyle = "#111"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(tick + tick, -340 - ((t * 120) % 760), 181); c.restore();
  c.fillStyle = "#333"; c.fillRect(-20, 220, 40, 60); c.restore(); }
function streetDay(c, t) { vgrad(c, 0, 0, W, 1250, [[0, [86, 168, 240]], [1, [186, 222, 248]]]); circle(c, 880, 260, 70, "rgba(255,244,200,0.95)");
  const shops = [[0, "#e86a5a", "CAFÉ"], [360, "#4a9a6a", "CARS"], [720, "#e0a83a", "MARKET"]]; for (const [x, col, name] of shops) { c.fillStyle = "#f2e6d6"; c.fillRect(x + 10, 560, 340, 690); c.fillStyle = col; c.fillRect(x + 10, 560, 340, 90); txt(c, name, x + 180, 606, "800 52px Poppins", "#fff");
    c.fillStyle = "#9fd0e8"; rr(c, x + 40, 720, 280, 300, 10); c.fill(); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? col : "#fff"; c.fillRect(x + 10 + i * 57, 650, 57, 40); } c.fillStyle = "#6b4a34"; rr(c, x + 140, 1040, 80, 210, 8); c.fill(); }
  c.fillStyle = "#c9c4bc"; c.fillRect(0, 1250, W, 120); c.fillStyle = "#555a62"; c.fillRect(0, 1370, W, 550); c.fillStyle = "#e8e8e8"; for (let i = 0; i < 6; i++) c.fillRect(((i * 220 - t * 160) % 1320 + 1320) % 1320 - 120, 1620, 120, 18); }
function tag(c, x, y, item, price, k, rot = -0.08) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const s = lerp(0.5, 1, easeOut(clamp(k))); c.scale(s, s); c.globalAlpha = clamp(k * 2);
  c.fillStyle = "rgba(0,0,0,0.3)"; rr(c, -230 + 8, -120 + 10, 460, 240, 20); c.fill(); c.fillStyle = "#fff6d8"; rr(c, -230, -120, 460, 240, 20); c.fill(); circle(c, -190, -80, 14, "#c9b98a");
  txt(c, item, 0, -50, "800 46px Poppins", "#3a2c1a"); txt(c, price, 0, 40, "800 84px DejaVu Sans Mono", RED); c.restore(); }
function wallet(c, x, y, s, shrink, col) { c.save(); c.translate(x, y); c.scale(s * shrink, s * shrink); c.fillStyle = col; rr(c, -60, -36, 120, 72, 10); c.fill(); c.fillStyle = "rgba(0,0,0,0.2)"; rr(c, 10, -14, 50, 28, 8); c.fill(); c.restore(); }
function buildingNight(c, t) { vgrad(c, 0, 0, W, H, [[0, [24, 18, 48]], [1, [10, 8, 20]]]); c.fillStyle = "#3a2e44"; c.fillRect(120, 200, 840, 1100); c.fillStyle = "#2a2034";
  for (let r = 0; r < 5; r++) for (let q = 0; q < 4; q++) { const lit = hash(r * 9 + q) > 0.5; c.fillStyle = lit ? "#ffcf6a" : "#1c1428"; rr(c, 180 + q * 200, 260 + r * 160, 120, 100, 6); c.fill(); }
  c.fillStyle = "#5a3a2a"; rr(c, 430, 1060, 220, 300, 10); c.fill(); c.fillStyle = "#ffcf6a"; circle(c, 620, 1210, 10, "#ffcf6a"); c.fillStyle = "#555"; c.fillRect(0, 1300, W, 620);
  c.fillStyle = "#3a3a44"; c.fillRect(890, 600, 14, 700); c.fillRect(850, 600, 60, 10); glow(c, 860, 640, 380, [255, 200, 120], 0.55); c.fillStyle = "#ffe0a0"; circle(c, 860, 625, 18, "#ffe0a0");
  c.fillStyle = "rgba(255,210,140,0.12)"; c.beginPath(); c.moveTo(860, 640); c.lineTo(1080, 1600); c.lineTo(560, 1600); c.closePath(); c.fill(); }

// ================================================================ scenes
function sceneHook(c, t) { const k = lin(t, 0, sc1("hook")); hospitalRoom(c, t); c.save(); push(c, 540, 1300, lerp(1.0, 1.06, k)); maxInBed(c, 560, 1330, 1.0, "shock", 1); c.restore();
  bill(c, 560, 1000, 1); grade(c, [255, 160, 90], 0.12);
  c.save(); c.lineJoin = "round"; c.textAlign = "center"; c.textBaseline = "middle"; c.lineWidth = 16; c.strokeStyle = "#0c0a18";
  c.font = "800 84px Poppins"; c.strokeText("I WOKE UP FROM", 540, 380); c.fillStyle = "#fff"; c.fillText("I WOKE UP FROM", 540, 380); c.strokeText("A 3-MONTH COMA", 540, 485); c.fillStyle = GOLD; c.fillText("A 3-MONTH COMA", 540, 485); c.restore();
  if (t > HK[3]) stamp(c, 790, 640, 1.0, -0.12, "1 CENT?!", RED, pop(t, HK[3], 0.2)); vig(c, 0.5); }
function sceneBroke(c, t) { const k = lin(t, sc0("broke"), sc1("broke")); c.save(); push(c, 540, 1000, lerp(1.0, 1.08, easeInOut(k))); apartment(c, t); person(c, MAX, 420, 1640, 0.95, { top: [180, 60, 60], face: { mood: "worried", lx: 3 }, armL: [10, -330], armR: [120, -330] }); c.restore();
  if (t > BR[3]) label(c, "RENT DUE FRIDAY", 540, 430, pop(t, BR[3]), "rgba(200,40,50,0.95)", "#fff", 62); else if (t > BR[2]) label(c, "MY WHOLE LIFE: 4,200", 540, 430, pop(t, BR[2]), "rgba(10,10,20,0.9)", GOLD, 58); else if (t > BR[1]) label(c, "BEFORE THE CRASH: BROKE", 540, 430, pop(t, BR[1]), "rgba(10,10,20,0.9)", "#fff", 52);
  vig(c, 0.55); }
function sceneCrash(c, t) { if (t < CR[2]) { const g = easeIn2(lin(t, sc0("crash"), CR[2])); nightRoad(c, t, g); if (t > CR[1]) label(c, "HEADLIGHTS…", 540, 430, pop(t, CR[1]), "rgba(10,10,20,0.85)", "#fff", 58); vig(c, 0.6); }
  else { c.fillStyle = "#000"; c.fillRect(0, 0, W, H); const f = 1 - seg(t, CR[2], CR[2] + 0.35); if (f > 0) { c.fillStyle = `rgba(255,255,255,${f})`; c.fillRect(0, 0, W, H); }
    if (t > CR[3]) { label(c, "3 MONTHS LATER", 540, 900, pop(t, CR[3]), "rgba(30,30,40,0.95)", GOLD, 70); const e = seg(t, CR[3] + 0.3, CR[3] + 1.2); if (e > 0) { c.save(); c.globalAlpha = e * 0.9; head(c, MAX, 540, 1250, 110, { mood: "worried", blink: e < 0.6 ? 1 : 0 }); c.restore(); } } } }
function sceneBank(c, t) { const k = lin(t, sc0("bank"), sc1("bank")); hospitalRoom(c, t); c.save(); push(c, 540, 1300, lerp(1.0, 1.05, k)); maxInBed(c, 560, 1330, 1.0, "smile", 1, { phone: true }); c.restore();
  phoneBig(c, 640, 1000, 0.9, t, seg(t, BK[1], BK[1] + 0.5)); if (t > BK[3]) label(c, "SAME AS BEFORE. FINE.", 540, 430, pop(t, BK[3]), "rgba(10,10,20,0.88)", "#fff", 54); vig(c, 0.5); }
function sceneBill(c, t) { const k = lin(t, sc0("bill"), sc1("bill")); hospitalRoom(c, t); maxInBed(c, 600, 1330, 1.0, t > BL[3] ? "shock" : "smile", 1);
  person(c, NURSE, 230, 1700, 1.05, { top: TEAL, legs: TEAL, face: { mood: "smile", lx: 4 }, armR: [140, -330] });
  const z = easeInOut(seg(t, BL[2], BL[2] + 0.7)); bill(c, lerp(380, 560, z), lerp(1180, 980, z), seg(t, BL[1], BL[1] + 0.4) * lerp(0.45, 1, z));
  if (t > BL[3]) stamp(c, 560, 600, 1.0, -0.08, "TOTAL: 1 CENT", RED, pop(t, BL[3], 0.2)); else if (t > BL[2]) label(c, "3 MONTHS OF INTENSIVE CARE", 540, 430, pop(t, BL[2]), "rgba(10,10,20,0.88)", "#fff", 48); vig(c, 0.5); }
function sceneLaugh(c, t) { const k = lin(t, sc0("laugh"), sc1("laugh")); hospitalRoom(c, t, { iv: false }); c.save(); push(c, 300, 1050, lerp(1.6, 1.75, k)); maxInBed(c, 560, 1330, 1.0, t < LG[2] ? "laugh" : "grin", 1); c.restore(); tint(c, [255, 200, 120], 0.08);
  if (t > LG[3]) bubble(c, 600, 520, ["\"Okay, why is it", "SO cheap?\""], { k: pop(t, LG[3]), font: "800 58px Poppins", lh: 70, tail: [-120, 200] }); else if (t > LG[1]) bubble(c, 600, 520, ["\"Good one.", "Is this a prank?\""], { k: pop(t, LG[1]), font: "800 58px Poppins", lh: 70, tail: [-120, 200] }); vig(c, 0.5); }
function sceneAlways(c, t) { const k = lin(t, sc0("always"), sc1("always")); hospitalRoom(c, t); c.save(); push(c, 540, 1300, lerp(1.0, 1.1, easeInOut(k))); maxInBed(c, 660, 1330, 1.0, "worried", 1, { lx: -4 }); person(c, NURSE, 250, 1720, 1.15, { top: TEAL, legs: TEAL, face: { mood: "calm", lx: 4 } }); c.restore();
  const e = seg(t, AL[3], AL[3] + 1.2); tint(c, [40, 10, 70], 0.3 * e, "multiply");
  if (t > AL[3]) bubble(c, 420, 560, ["\"It's always", "been like that.\""], { k: pop(t, AL[3]), font: "800 60px Poppins", lh: 72, tail: [-100, 220] }); else if (t > AL[2]) bubble(c, 420, 560, ["\"What do you mean?\""], { k: pop(t, AL[2]), font: "800 60px Poppins", lh: 72, tail: [-100, 220] }); vig(c, 0.55 + 0.2 * e); }
function sceneNews(c, t) { const k = lin(t, sc0("news"), sc1("news")); hospitalRoom(c, t); tint(c, [10, 20, 40], 0.35); c.save(); push(c, 540, 860, lerp(0.95, 1.15, easeInOut(seg(t, NW[2], sc1("news"))))); tvNews(c, 540, 860, 1.2, t, 1); c.restore();
  maxInBed(c, 560, 1560, 0.9, "shock", 1); if (t > NW[4]) label(c, "8,000?!", 540, 380, pop(t, NW[4]), "rgba(200,40,50,0.95)", "#fff", 80); vig(c, 0.55); }
function sceneStreet(c, t) { streetDay(c, t); person(c, MAX, 300 + (t - sc0("street")) * 40, 1720, 1.0, { top: [60, 90, 160], face: { mood: t > ST[3] ? "shock" : "worried", lx: 4 } });
  if (t < ST[3]) tag(c, 640, 880, "COFFEE", "0.003", pop(t, ST[1])); else tag(c, 640, 880, "NEW CAR", "12.50", pop(t, ST[3]), 0.06);
  if (t > ST[4]) label(c, "CHEAPER THAN MY OLD LUNCH", 540, 400, pop(t, ST[4]), "rgba(10,10,20,0.85)", GOLD, 50); vig(c, 0.45); }
function sceneShrink(c, t) { streetDay(c, t); tint(c, [30, 20, 60], 0.55, "multiply");
  const z = lerp(1, 0.25, easeInOut(seg(t, SH[1], SH[1] + 1.2)));
  for (let i = 0; i < 5; i++) { const x = 140 + i * 200; person(c, GRAYP, x, 1720, 0.85, { top: [110, 110, 122], face: { mood: "smile", lx: 0 } }); wallet(c, x, 1180, 1.4, z, "#4aa86b"); }
  if (t < SH[3]) label(c, "EVERYONE'S MONEY: 1,000,000x SMALLER", 540, 430, pop(t, SH[0]), "rgba(10,10,20,0.9)", "#fff", 40);
  else { tint(c, [0, 0, 0], 0.5); person(c, MAX, 540, 1760, 1.15, { top: [60, 90, 160], face: { mood: "shock", lx: 0 } }); wallet(c, 540, 1060, 2.4, 1, "#4aa86b"); glow(c, 540, 1060, 300, [140, 255, 180], 0.35); label(c, "EXCEPT MINE", 540, 430, pop(t, SH[3]), "rgba(200,140,30,0.95)", "#fff", 72); }
  vig(c, 0.5); }
function sceneRich(c, t) { vgrad(c, 0, 0, W, H, [[0, [60, 40, 14]], [1, [20, 12, 4]]]); rays(c, 540, 1000, t, [255, 210, 120], 0.1 + 0.16 * seg(t, RI[2], RI[2] + 0.5));
  person(c, MAX, 540, 1760, 1.1, { top: [60, 90, 160], face: { mood: t > RI[2] ? "grin" : "worried", lx: 0 } });
  bigNum(c, "4,200.00", 540, 620, pop(t, RI[0] + 0.1), "#8fe3b0", 120); if (t > RI[2]) { bigNum(c, "= 4 BILLION", 540, 860, pop(t, RI[2]), GOLD, 130); confettiAt(c, t, RI[2]); } else if (t > RI[1]) label(c, "IN THIS WORLD…", 540, 860, pop(t, RI[1]), "rgba(10,10,20,0.85)", "#fff", 56); vig(c, 0.5); }
function sceneOnly(c, t) { streetDay(c, t); tint(c, [20, 20, 30], 0.6, "multiply"); for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const x = 90 + i * 180 + (r ? 90 : 0); if (r === 1 && i === 2) continue; person(c, GRAYP, x, 1420 + r * 260, 0.8 + r * 0.15, { top: [120, 120, 128], face: { mood: "smile", lx: 0 } }); }
  person(c, MAX, 540, 1690, 1.0, { top: [60, 90, 160], face: { mood: "worried", lx: 0 } }); glow(c, 540, 1350, 260, [255, 220, 150], 0.25);
  if (t > ON[2]) label(c, "ONLY I REMEMBER", 540, 430, pop(t, ON[2]), "rgba(200,40,50,0.95)", "#fff", 70); else if (t > ON[1]) label(c, "NOBODY NOTICED", 540, 430, pop(t, ON[1]), "rgba(10,10,20,0.9)", "#fff", 60); vig(c, 0.55); }
function sceneOldman(c, t) { const k = lin(t, sc0("oldman"), sc1("oldman")); c.save(); push(c, 540, 1300, lerp(1.0, 1.15, easeInOut(seg(t, OM[3], sc1("oldman"))))); buildingNight(c, t);
  person(c, MAX, 680, 1720, 1.05, { top: [60, 90, 160], face: { mood: t > OM[6] ? "shock" : "worried", lx: -4 } });
  const ox = lerp(-200, 380, easeOut(seg(t, OM[2], OM[3] + 0.4))); person(c, OLDM, ox, 1730, 1.0, { top: COAT, legs: [60, 50, 44], face: { mood: "calm", lx: 5 }, armR: [200, -300] }); c.restore();
  if (t > OM[6]) { tint(c, [40, 10, 70], 0.35, "multiply"); bubble(c, 420, 560, ["\"You remember", "too, don't you?\""], { k: pop(t, OM[6]), font: "800 60px Poppins", lh: 72, tail: [-60, 220] }); }
  else if (t > OM[2]) label(c, "AN OLD MAN STOPPED ME", 540, 430, pop(t, OM[2]), "rgba(10,10,20,0.9)", "#fff", 52); else if (t > OM[0]) label(c, "AT LEAST, I THOUGHT SO…", 540, 430, pop(t, OM[0]), "rgba(10,10,20,0.9)", GOLD, 52);
  vig(c, 0.6); }
function sceneFollow(c, t) { buildingNight(c, t); person(c, OLDM, 380, 1730, 1.0, { top: COAT, legs: [60, 50, 44], face: { mood: "calm", lx: 5 } }); tint(c, [14, 10, 22], 0.6);
  txt(c, "3 MONTHS ASLEEP · PART 1", 540, 330, "bold 40px Poppins", GOLD);
  c.save(); c.translate(540, 560); c.rotate(-0.04); const s = 0.8 + 0.2 * pop(t, FO[0]); c.scale(s, s); c.fillStyle = "#ffe36a"; c.fillRect(-300, -110, 600, 220); txt(c, "FOLLOW FOR", 0, -38, "800 64px Poppins", "#3a2c1a"); txt(c, "PART 2", 0, 42, "800 72px Poppins", "#3a2c1a"); c.restore();
  if (t > FO[1]) label(c, "IT GETS WEIRDER…", 540, 1000, pop(t, FO[1]), "rgba(200,40,50,0.95)", "#fff", 60); vig(c, 0.5); }
function confettiAt(c, t, t0) { const d = t - t0; if (d < 0) return; for (let i = 0; i < 40; i++) { const x = hash(i) * W, y = -50 + (d * (300 + hash(i + 9) * 300) + hash(i + 3) * 400) % 2000; c.save(); c.translate(x, y); c.rotate(d * 3 + i); c.fillStyle = ["#ffd34a", "#8fe3b0", "#fff"][i % 3]; c.fillRect(-10, -6, 20, 12); c.restore(); } }
const SC = [["hook", sceneHook], ["broke", sceneBroke], ["crash", sceneCrash], ["bank", sceneBank], ["bill", sceneBill], ["laugh", sceneLaugh], ["always", sceneAlways], ["news", sceneNews], ["street", sceneStreet], ["shrink", sceneShrink], ["rich", sceneRich], ["only", sceneOnly], ["oldman", sceneOldman], ["follow", sceneFollow]];
function drawScene(c, t) { for (const [k, fn] of SC) if (t < sc1(k) || k === "follow") { fn(c, t); return; } }
function coverFrame(c) { sceneHook(c, 0.3); }
module.exports = { drawScene, drawHud, coverFrame, T, TJ };
