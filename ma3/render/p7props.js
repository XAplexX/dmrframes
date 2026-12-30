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

