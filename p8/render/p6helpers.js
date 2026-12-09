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

