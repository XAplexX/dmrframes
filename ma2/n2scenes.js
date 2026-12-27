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


// ---------------- Part 2 props
function bust(c, P, mood, k, bg, top) { vgrad(c, 0, 0, W, H, [[0, bg[0]], [1, bg[1]]]); c.save(); push(c, 540, 1000, lerp(1.0, 1.08, easeInOut(k))); body(c, 540, 1290, 660, 700, top); head(c, P, 540, 980, 250, { mood }); c.restore(); }
const YWALT = { skin: [226, 186, 156], hair: [70, 50, 36], style: "dad" };
const SUIT = [40, 44, 64], SALES = { skin: [238, 200, 170], hair: [140, 90, 50], style: "dad" };
function sepia(c, a = 1) { tint(c, [112, 66, 20], 0.35 * a, "color"); tint(c, [255, 220, 170], 0.18 * a, "multiply"); }
function sportsCar(c, x, y, s, col = [210, 30, 40]) { c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = "rgba(0,0,0,0.3)"; c.beginPath(); c.ellipse(0, 70, 380, 30, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = ink(col); c.beginPath(); c.moveTo(-360, 40); c.lineTo(-340, -10); c.quadraticCurveTo(-200, -40, -120, -50); c.quadraticCurveTo(-40, -120, 80, -110); c.quadraticCurveTo(200, -60, 330, -30); c.lineTo(370, 10); c.lineTo(360, 50); c.closePath(); c.fill();
  c.fillStyle = "#1a2030"; c.beginPath(); c.moveTo(-90, -50); c.quadraticCurveTo(-20, -102, 70, -98); c.quadraticCurveTo(150, -70, 200, -45); c.closePath(); c.fill();
  c.fillStyle = "rgba(255,255,255,0.35)"; c.fillRect(-300, -12, 560, 6); c.fillStyle = "#ffe9a0"; rr(c, 320, -20, 40, 16, 6); c.fill();
  for (const wx of [-220, 220]) { circle(c, wx, 50, 62, "#111"); circle(c, wx, 50, 34, "#c0c4cc"); circle(c, wx, 50, 12, "#555"); } c.restore(); }
function showroom(c, t) { vgrad(c, 0, 0, W, 1300, [[0, [240, 244, 248]], [1, [206, 214, 224]]]);
  c.fillStyle = "#d8e2ec"; for (let i = 0; i < 5; i++) { c.fillRect(i * 230 - 20, 220, 210, 760); } skyline(c, 0, 240, W, 720, t, true); c.fillStyle = "rgba(255,255,255,0.25)"; c.fillRect(0, 240, W, 720); c.fillStyle = "#9aa6b4"; for (let i = 0; i < 6; i++) c.fillRect(i * 216 - 8, 220, 16, 780);
  c.fillStyle = "#1c2432"; c.fillRect(0, 960, W, 50); txt(c, "PRESTIGE MOTORS", 540, 986, "800 36px Poppins", "#f2c94c");
  vgrad(c, 0, 1000, W, 920, [[0, [60, 66, 80]], [1, [26, 28, 36]]]); c.fillStyle = "rgba(255,255,255,0.06)"; for (let i = 0; i < 8; i++) c.fillRect(0, 1040 + i * i * 14, W, 4);
  for (const sx of [200, 540, 880]) glow(c, sx, 1000, 260, [255, 255, 240], 0.18); }
function priceStand(c, x, y, txt1, k) { if (k <= 0) return; c.save(); c.translate(x, y); const s = lerp(0.5, 1, easeOut(clamp(k))); c.scale(s, s); c.fillStyle = "#333"; c.fillRect(-8, 0, 16, 200); c.fillStyle = "#fff"; rr(c, -170, -150, 340, 160, 16); c.fill(); c.strokeStyle = "#f2c94c"; c.lineWidth = 8; rr(c, -170, -150, 340, 160, 16); c.stroke();
  txt(c, "PRICE", 0, -110, "bold 30px Poppins", "#555"); txt(c, txt1, 0, -45, "800 72px DejaVu Sans Mono", RED); c.restore(); }
function cash(c, x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? "#5cb87a" : "#4aa86b"; rr(c, -110 + i * 3, -60 - i * 14, 220, 90, 8); c.fill(); c.strokeStyle = "#2f7a4a"; c.lineWidth = 3; c.stroke(); } c.fillStyle = "#e8d070"; c.fillRect(-20, -140, 40, 110); c.restore(); }
function penthouse(c, t, night = false) { vgrad(c, 0, 0, W, 1300, night ? [[0, [20, 16, 44]], [1, [44, 30, 70]]] : [[0, [250, 238, 220]], [1, [228, 214, 196]]]);
  c.fillStyle = night ? "#120e24" : "#c9b8a2"; c.fillRect(60, 200, 960, 860); skyline(c, 80, 220, 920, 820, t, !night); c.fillStyle = night ? "#120e24" : "#c9b8a2"; for (let i = 1; i < 4; i++) c.fillRect(60 + i * 240, 200, 14, 860);
  vgrad(c, 0, 1060, W, 860, night ? [[0, [50, 40, 60]], [1, [24, 20, 30]]] : [[0, [190, 160, 130]], [1, [140, 110, 86]]]);
  c.fillStyle = night ? "#3a2c5a" : "#e6dccb"; rr(c, 120, 1180, 840, 200, 40); c.fill(); rr(c, 120, 1100, 840, 120, 40); c.fill(); c.fillStyle = night ? "#2a2044" : "#d4c6b0"; rr(c, 140, 1250, 260, 110, 30); c.fill(); rr(c, 410, 1250, 260, 110, 30); c.fill(); rr(c, 680, 1250, 260, 110, 30); c.fill();
  if (night) glow(c, 540, 600, 700, [120, 100, 255], 0.12); }
function sold(c, x, y, s, k) { if (k <= 0) return; stamp(c, x, y, s, -0.14, "SOLD", RED, k); }
function panel(c, x, y, w, h, k, draw) { if (k <= 0) return; c.save(); const s = lerp(0.6, 1, easeOut(clamp(k))); c.translate(x, y); c.scale(s, s); c.globalAlpha = clamp(k * 2); c.fillStyle = "#fff"; rr(c, -w / 2 - 10, -h / 2 - 10, w + 20, h + 20, 24); c.fill(); c.beginPath(); rr(c, -w / 2, -h / 2, w, h, 18); c.clip(); draw(); c.restore(); }
function phoneMsg(c, x, y, s, t, lines, k) { if (k <= 0) return; c.save(); c.translate(x, y + (1 - easeOut(k)) * 500); c.scale(s, s);
  c.fillStyle = "rgba(0,0,0,0.4)"; rr(c, -260 + 14, -470 + 18, 520, 940, 64); c.fill(); c.fillStyle = "#15151c"; rr(c, -260, -470, 520, 940, 64); c.fill(); c.fillStyle = "#0d0d12"; rr(c, -235, -440, 470, 880, 44); c.fill();
  c.fillStyle = "#1c1c26"; rr(c, -235, -440, 470, 130, 44); c.fill(); c.fillRect(-235, -360, 470, 50); circle(c, -150, -372, 36, "#444"); txt(c, "?", -150, -370, "bold 40px Poppins", "#bbb"); txt(c, "Unknown", 10, -390, "bold 36px Poppins", "#fff"); txt(c, "+00 000 000 000", 10, -348, "24px DejaVu Sans Mono", "#888");
  let yy = -240; lines.forEach(([l, kk]) => { if (kk <= 0) return; c.save(); c.globalAlpha = clamp(kk * 2); c.font = "600 38px Poppins"; const w = Math.min(390, c.measureText(l).width + 50); c.fillStyle = "#2a2a36"; rr(c, -205, yy - 38, w, 76, 26); c.fill(); c.fillStyle = "#fff"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(l, -180, yy); c.restore(); yy += 100; });
  c.restore(); }
function blackCar(c, x, y, s, lights) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = "#0a0a10"; rr(c, -260, -60, 520, 110, 30); c.fill(); rr(c, -160, -130, 320, 90, 30); c.fill(); c.fillStyle = "#1a1a28"; rr(c, -140, -118, 130, 66, 14); c.fill(); rr(c, 10, -118, 130, 66, 14); c.fill();
  for (const wx of [-170, 170]) circle(c, wx, 50, 46, "#000"); c.restore(); if (lights > 0) for (const sx of [-1, 1]) glow(c, x + sx * 210 * s, y - 10 * s, 260 * s, [255, 250, 220], lights); }
function streetNightView(c, t, lights) { vgrad(c, 0, 0, W, H, [[0, [10, 10, 26]], [1, [4, 4, 10]]]); skyline(c, 0, 300, W, 700, t, false); c.fillStyle = "#1c1c24"; c.fillRect(0, 1000, W, 920);
  c.fillStyle = "#3a3a44"; c.fillRect(150, 640, 12, 380); glow(c, 156, 650, 260, [255, 190, 100], 0.45); blackCar(c, 560, 1180, 1.1, lights);
  c.strokeStyle = "#2a2034"; c.lineWidth = 40; c.strokeRect(20, 20, W - 40, H - 40); c.fillStyle = "#2a2034"; c.fillRect(530, 0, 20, H); c.fillRect(0, 940, W, 20); }

// ================================================================ scenes
function sceneHook(c, t) { const k = lin(t, 0, sc1("hook")); c.save(); push(c, 540, 1300, lerp(1.0, 1.08, k)); buildingNight(c, t);
  person(c, MAX, 680, 1720, 1.05, { top: [60, 90, 160], face: { mood: "shock", lx: -4 } }); person(c, OLDM, 380, 1730, 1.0, { top: COAT, legs: [60, 50, 44], face: { mood: "calm", lx: 5 } }); c.restore();
  c.save(); c.lineJoin = "round"; c.textAlign = "center"; c.textBaseline = "middle"; c.lineWidth = 16; c.strokeStyle = "#0c0a18"; c.font = "800 84px Poppins";
  c.strokeText("HE WAS THE FIRST", 540, 400); c.fillStyle = GOLD; c.fillText("HE WAS THE FIRST", 540, 400); c.font = "800 60px Poppins"; c.lineWidth = 12; c.strokeText("…to wake up rich", 540, 495); c.fillStyle = "#fff"; c.fillText("…to wake up rich", 540, 495); c.restore();
  if (t > HK[5]) stamp(c, 540, 660, 1.0, -0.06, "THE FIRST ONE", RED, pop(t, HK[5], 0.2)); vig(c, 0.6); }
function sceneWalter(c, t) { const k = lin(t, sc0("walter"), sc1("walter")); c.save(); push(c, 540, 1300, lerp(1.0, 1.06, k)); hospitalRoom(c, t); maxInBed.call(null, c, 560, 1330, 1.0, "shock", 1); c.restore();
  // repaint the patient as young Walter
  c.save(); push(c, 540, 1300, lerp(1.0, 1.06, k)); head(c, YWALT, 560 - 250, 1330 - 290, 78, { mood: t > WA[4] ? "shock" : "worried", lx: 0 }); c.restore();
  sepia(c, 1); c.save(); c.globalAlpha = 0.12; for (let i = 0; i < 60; i++) { c.fillStyle = "#fff"; c.fillRect(hash(i + Math.floor(t * 12)) * W, hash(i * 3 + Math.floor(t * 12)) * H, 2, 30); } c.restore();
  label(c, "30 YEARS AGO", 540, 300, pop(t, sc0("walter") + 0.1), "rgba(60,36,12,0.92)", "#ffd9a0", 60);
  if (t > WA[5]) label(c, "EXCEPT HIS SAVINGS", 540, 470, pop(t, WA[5]), "rgba(200,140,30,0.95)", "#fff", 60); else if (t > WA[4]) label(c, "1,000x CHEAPER", 540, 470, pop(t, WA[4]), "rgba(10,10,20,0.88)", "#fff", 64); else if (t > WA[1]) label(c, "WALTER. COMA.", 540, 470, pop(t, WA[1]), "rgba(10,10,20,0.88)", "#fff", 60);
  vig(c, 0.65); }
function sceneTook(c, t) { const k = lin(t, sc0("took"), sc1("took")); bust(c, OLDM, t > TK[2] ? "worried" : "calm", k, [[40, 30, 60], [14, 10, 24]], COAT); glow(c, 760, 300, 500, [255, 200, 120], 0.15);
  if (t > TK[4]) { tint(c, [30, 0, 40], 0.25, "multiply"); bubble(c, 540, 520, ["\"They took it.\""], { k: pop(t, TK[4]), font: "800 68px Poppins", lh: 80, tail: [0, 220] }); } else if (t > TK[0]) label(c, "WHAT HAPPENED TO HIS MONEY?", 540, 430, pop(t, TK[0]), "rgba(10,10,20,0.9)", "#fff", 46); vig(c, 0.6); }
function sceneWho(c, t) { const k = lin(t, sc0("who"), sc1("who")); buildingNight(c, t); c.save(); push(c, 540, 1300, lerp(1.0, 1.1, easeInOut(k)));
  person(c, MAX, 680, 1720, 1.05, { top: [60, 90, 160], face: { mood: "worried", lx: -4 } }); person(c, OLDM, 380, 1730, 1.0, { top: COAT, legs: [60, 50, 44], face: { mood: "worried", lx: 5 } }); c.restore();
  const e = seg(t, WH[2], WH[2] + 1); if (e > 0) { c.save(); c.globalAlpha = e; for (let i = 0; i < 3; i++) { const x = 220 + i * 320; c.fillStyle = "#06040c"; c.beginPath(); c.ellipse(x, 1000, 70, 260, 0, 0, Math.PI * 2); c.fill(); circle(c, x, 720, 60, "#06040c"); } c.restore(); }
  if (t > WH[2]) bubble(c, 420, 520, ["\"The people who make", "sure everyone forgets.\""], { k: pop(t, WH[2]), font: "800 52px Poppins", lh: 64, tail: [-60, 220] }); else label(c, "WHO ARE \"THEY\"?", 540, 430, pop(t, sc0("who") + 0.1), "rgba(10,10,20,0.9)", "#fff", 60); vig(c, 0.6); }
function sceneWarn(c, t) { const k = lin(t, sc0("warn"), sc1("warn")); buildingNight(c, t); c.save(); push(c, 520, 1250, lerp(1.25, 1.4, easeInOut(k)));
  person(c, MAX, 680, 1720, 1.05, { top: [60, 90, 160], face: { mood: "shock", lx: -4 } }); person(c, OLDM, 420, 1730, 1.0, { top: COAT, legs: [60, 50, 44], face: { mood: "worried", lx: 5 }, armR: [170, -320] }); c.restore();
  if (t > WN[3]) { const g = seg(t, WN[3], WN[3] + 0.4); glow(c, 260, 330, 120, [255, 40, 40], 0.5 * g); circle(c, 240, 330, 8 * g, "#ff4040"); circle(c, 280, 330, 8 * g, "#ff4040"); }
  if (t > WN[1]) bubble(c, 540, 560, t < WN[3] ? ["\"Whatever you do,", "don't spend it.\""] : ["\"They're watching.\""], { k: pop(t, t < WN[3] ? WN[1] : WN[3]), font: "800 58px Poppins", lh: 70, tail: [-120, 220] }); vig(c, 0.6); }
function sceneIgnore(c, t) { const k = lin(t, sc0("ignore"), sc1("ignore")); vgrad(c, 0, 0, W, H, [[0, [255, 170, 60]], [1, [200, 70, 40]]]); rays(c, 540, 900, t, [255, 240, 180], 0.18); c.save(); push(c, 540, 1000, lerp(1.0, 1.08, easeInOut(k))); body(c, 540, 1290, 660, 700, [60, 90, 160]); head(c, MAX, 540, 980, 250, { mood: "grin" }); c.restore();
  label(c, t > IG[1] ? "I DIDN'T LISTEN" : "OF COURSE…", 540, 430, pop(t, t > IG[1] ? IG[1] : sc0("ignore") + 0.05), "rgba(10,10,20,0.9)", GOLD, 70); vig(c, 0.45); }
function sceneDealer(c, t) { const k = lin(t, sc0("dealer"), sc1("dealer")); showroom(c, t); c.save(); push(c, 540, 1300, lerp(1.0, 1.06, k)); sportsCar(c, 560, 1260, 1.25); person(c, MAX, 180, 1760, 1.0, { top: [60, 90, 160], face: { mood: t > DL[7] ? "shock" : "grin", lx: 4 }, armR: [260, -380] }); person(c, SALES, 920, 1760, 0.98, { top: SUIT, legs: SUIT, face: { mood: "smile", lx: -4 } }); c.restore();
  priceStand(c, 820, 900, "250.00", pop(t, DL[7])); if (t > DL[4] && t < DL[7]) label(c, "THE MOST EXPENSIVE ONE", 540, 430, pop(t, DL[4]), "rgba(10,10,20,0.85)", "#fff", 54); vig(c, 0.45); }
function sceneCash(c, t) { const k = lin(t, sc0("cash"), sc1("cash")); showroom(c, t); c.save(); push(c, 540, 1500, lerp(1.0, 1.05, easeInOut(k))); sportsCar(c, 560, 1260, 1.25); person(c, MAX, 300, 1760, 1.0, { top: [60, 90, 160], face: { mood: "grin", lx: 4 }, armR: [200, -330] }); person(c, SALES, 760, 1760, 0.98, { top: SUIT, legs: SUIT, face: { mood: t > CA[1] ? "shock" : "smile", lx: -4 }, armL: [-160, -330] }); c.restore();
  cash(c, 520, 1340, 1.0, pop(t, CA[0])); if (t > CA[3]) { for (let i = 0; i < 18; i++) { const d = t - CA[3], x = hash(i) * W, y = -60 + (d * 500 + hash(i + 7) * 900) % 1900; c.save(); c.translate(x, y); c.rotate(d * 2 + i); c.fillStyle = "#5cb87a"; c.fillRect(-40, -20, 80, 40); c.restore(); } label(c, "HE'D NEVER SEEN THAT MUCH", 540, 430, pop(t, CA[3]), "rgba(10,10,20,0.88)", GOLD, 50); } vig(c, 0.45); }
function sceneSpree(c, t) { vgrad(c, 0, 0, W, H, [[0, [255, 196, 80]], [1, [230, 90, 60]]]); rays(c, 540, 1000, t, [255, 255, 220], 0.16);
  label(c, "BY LUNCH…", 540, 330, pop(t, sc0("spree") + 0.1), "rgba(10,10,20,0.88)", "#fff", 60);
  panel(c, 300, 720, 440, 300, pop(t, SP[1]), () => { vgrad(c, -220, -150, 440, 300, [[0, [200, 220, 240]], [1, [150, 160, 180]]]); sportsCar(c, 0, 40, 0.5); }); sold(c, 380, 640, 0.7, pop(t, SP[1] + 0.3, 0.2));
  panel(c, 780, 920, 440, 300, pop(t, SP[2]), () => { c.save(); c.translate(-540, -700); c.scale(1, 1); c.restore(); skyline(c, -220, -150, 440, 300, t, true); c.fillStyle = "#e9e4d6"; c.fillRect(-60, -150, 120, 300); c.fillStyle = "#9fd0e8"; for (let r = 0; r < 6; r++) c.fillRect(-44, -130 + r * 46, 88, 30); }); sold(c, 860, 840, 0.7, pop(t, SP[2] + 0.3, 0.2));
  panel(c, 300, 1140, 440, 300, pop(t, SP[4]), () => { vgrad(c, -220, -150, 440, 300, [[0, [40, 30, 70]], [1, [20, 14, 40]]]); c.fillStyle = "#3a2e44"; c.fillRect(-140, -120, 280, 280); for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) { c.fillStyle = hash(r * 3 + q) > 0.4 ? "#ffcf6a" : "#1c1428"; c.fillRect(-110 + q * 80, -100 + r * 80, 50, 50); } }); sold(c, 380, 1060, 0.7, pop(t, SP[4] + 0.3, 0.2));
  vig(c, 0.4); }
function sceneLandlord(c, t) { const k = lin(t, sc0("landlord"), sc1("landlord")); apartment(c, t); tint(c, [255, 200, 120], 0.15); c.save(); push(c, 540, 1000, lerp(1.0, 1.06, k)); person(c, MAX, 540, 1680, 1.05, { top: [60, 90, 160], face: { mood: "laugh", lx: 0 }, armL: [-140, -420], armR: [140, -420] }); c.restore();
  if (t > LL[1]) { const r = seg(t, LL[1], LL[1] + 0.6); c.save(); c.translate(880, 980); c.rotate(0.08 + r * 0.6); c.globalAlpha = 1 - r * 0.6; c.fillStyle = "#ffe36a"; c.fillRect(-80, -70, 160, 140); txt(c, "RENT", 0, -22, "800 34px Poppins", "#a02030"); txt(c, "DUE FRI!", 0, 26, "800 30px Poppins", "#a02030"); c.restore(); }
  if (t > LL[2]) label(c, "I'M THE LANDLORD NOW", 540, 430, pop(t, LL[2]), "rgba(200,140,30,0.95)", "#fff", 62); else if (t > LL[1]) label(c, "RENT? NOT A PROBLEM.", 540, 430, pop(t, LL[1]), "rgba(10,10,20,0.88)", "#fff", 56); vig(c, 0.5); }
function sceneNight(c, t) { const k = lin(t, sc0("night"), sc1("night")); c.save(); push(c, 540, 1300, lerp(1.0, 1.08, k)); penthouse(c, t, true); person(c, MAX, 540, 1520, 0.95, { top: [60, 90, 160], face: { mood: t > NT[1] ? "worried" : "smile", lx: 0 } }); c.restore();
  if (t > NT[1]) { const b = Math.sin(t * 60) * 6; c.save(); c.translate(820 + b, 1460); c.fillStyle = "#15151c"; rr(c, -40, -70, 80, 140, 14); c.fill(); c.fillStyle = "#3a8aff"; rr(c, -32, -60, 64, 110, 8); c.fill(); c.restore(); c.strokeStyle = "rgba(255,255,255,0.7)"; c.lineWidth = 5; for (const s of [-1, 1]) for (let i = 1; i < 3; i++) { c.beginPath(); c.arc(820, 1460, 70 + i * 26, s > 0 ? -0.5 : Math.PI - 0.5, s > 0 ? 0.5 : Math.PI + 0.5); c.stroke(); } }
  if (t > NT[3]) label(c, "UNKNOWN NUMBER", 540, 430, pop(t, NT[3]), "rgba(200,40,50,0.95)", "#fff", 60); vig(c, 0.55); }
function sceneMsg(c, t) { penthouse(c, t, true); tint(c, [10, 0, 20], 0.6); glow(c, 540, 1000, 700, [255, 40, 60], 0.12 + 0.06 * Math.sin(t * 6));
  phoneMsg(c, 540, 1020, 1.15, t, [["We know what you are.", seg(t, MS[0], MS[0] + 0.4)], ["Stop spending.", seg(t, MS[1], MS[1] + 0.4)], ["Or we'll put you", seg(t, MS[2], MS[2] + 0.4)], ["back to sleep.", seg(t, MS[3], MS[3] + 0.4)]], seg(t, sc0("msg"), sc0("msg") + 0.4));
  if (t > MS[3]) { tint(c, [120, 0, 20], 0.18 * (0.5 + 0.5 * Math.sin(t * 20))); } vig(c, 0.65); }
function sceneCar(c, t) { const lights = easeOut(seg(t, CR[3], CR[3] + 0.4)); const k = lin(t, sc0("car"), sc1("car")); c.save(); push(c, 560, 1180, lerp(1.0, 1.25, easeInOut(seg(t, CR[1], sc1("car"))))); streetNightView(c, t, lights); c.restore();
  if (t > CR[3]) label(c, "THEY'RE HERE.", 540, 430, pop(t, CR[3] + 0.2), "rgba(200,40,50,0.95)", "#fff", 70); else if (t > CR[1]) label(c, "A BLACK CAR", 540, 430, pop(t, CR[1]), "rgba(10,10,20,0.9)", "#fff", 60); vig(c, 0.65); }
function sceneFollow(c, t) { streetNightView(c, t, 0.9); tint(c, [14, 10, 22], 0.6);
  txt(c, "3 MONTHS ASLEEP · PART 2", 540, 330, "bold 40px Poppins", GOLD);
  c.save(); c.translate(540, 560); c.rotate(-0.04); const s = 0.8 + 0.2 * pop(t, FO[0]); c.scale(s, s); c.fillStyle = "#ffe36a"; c.fillRect(-300, -110, 600, 220); txt(c, "FOLLOW FOR", 0, -38, "800 64px Poppins", "#3a2c1a"); txt(c, "PART 3", 0, 42, "800 72px Poppins", "#3a2c1a"); c.restore(); vig(c, 0.5); }
function confettiAt(c, t, t0) { const d = t - t0; if (d < 0) return; for (let i = 0; i < 40; i++) { const x = hash(i) * W, y = -50 + (d * (300 + hash(i + 9) * 300) + hash(i + 3) * 400) % 2000; c.save(); c.translate(x, y); c.rotate(d * 3 + i); c.fillStyle = ["#ffd34a", "#8fe3b0", "#fff"][i % 3]; c.fillRect(-10, -6, 20, 12); c.restore(); } }
const SC = [["hook", sceneHook], ["walter", sceneWalter], ["took", sceneTook], ["who", sceneWho], ["warn", sceneWarn], ["ignore", sceneIgnore], ["dealer", sceneDealer], ["cash", sceneCash], ["spree", sceneSpree], ["landlord", sceneLandlord], ["night", sceneNight], ["msg", sceneMsg], ["car", sceneCar], ["follow", sceneFollow]];
function drawScene(c, t) { for (const [k, fn] of SC) if (t < sc1(k) || k === "follow") { fn(c, t); return; } }
function coverFrame(c) { sceneHook(c, 0.3); }
module.exports = { drawScene, drawHud, coverFrame, T, TJ };
