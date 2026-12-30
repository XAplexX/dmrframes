// BACK TO 1986 · Part 4 — "sell before March 10"
const K = require("./kit");
const { W, H, clamp, lerp, lin, easeOut, easeInOut, easeIn2, seg, hash, pulse, rgba, ink, dk, rr, circle, vgrad, glow, tint, push, soft, dip, flashAt, retro, LEO, DAD, MOM, HOODIE, DENIM, PINK, GOLD, CREAM, RED, GREEN, head, body, limb, person, handHold, flap } = K;
const { ticker, envelope, sky, streetBg, stamp, calendar, livingRoom, bubble, desk, rays, tri } = require("./props");
const { DANNY, FLANNEL, BEIGE, money, txt, pop, bigNum, label, glasses, danny, dannyBust, confetti, bills, garageExt, garageInt, kitchen, cityNight, browser, voteCard, stockBoard, fireworks } = require("./lib");
function tv(c, x, y, w, h, drawIn) { c.fillStyle = "#3a3236"; rr(c, x - 24, y - 24, w + 48, h + 48, 30); c.fill(); c.save(); c.beginPath(); rr(c, x, y, w, h, 16); c.clip(); drawIn(); c.fillStyle = "rgba(255,255,255,0.04)"; for (let yy = y; yy < y + h; yy += 6) c.fillRect(x, yy, w, 2); c.restore(); }
function notepad(c, x, y, rot, lines, k = 1, red = -1) {
  c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = "rgba(0,0,0,0.3)"; rr(c, -330 + 10, -380 + 14, 660, 760, 14); c.fill(); c.fillStyle = "#fbf6e6"; rr(c, -330, -380, 660, 760, 14); c.fill();
  c.strokeStyle = "rgba(80,120,200,0.35)"; c.lineWidth = 3; for (let yy = -255; yy < 360; yy += 100) { c.beginPath(); c.moveTo(-300, yy); c.lineTo(300, yy); c.stroke(); }
  c.fillStyle = "rgba(220,60,60,0.5)"; c.fillRect(-250, -380, 4, 760);
  lines.forEach((l, i) => { const a = clamp(k * lines.length - i); if (a <= 0) return; const yb = -280 + i * 100; c.save(); c.beginPath(); c.rect(-240, yb - 95, 560 * a, 125); c.clip(); c.fillStyle = i === red ? "#c8343a" : "#2a3a8a"; c.font = (i === 0 ? "bold 92px" : i === 4 ? "bold 72px" : "bold 80px") + " Caveat"; c.textAlign = "left"; c.textBaseline = "alphabetic"; c.fillText(l, -230, yb); c.restore(); });
  c.restore();
}
function chart(c, bx, by, bw, bh, pts, k, col, lw = 12) { c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = "round"; c.lineCap = "round"; c.beginPath(); const n = Math.max(1, Math.floor((pts.length - 1) * k)); for (let i = 0; i <= n; i++) { const [u, v] = pts[i]; c.lineTo(bx + u * bw, by + bh - v * bh); } if (k < 1 && n < pts.length - 1) { const f = (pts.length - 1) * k - n, [u0, v0] = pts[n], [u1, v1] = pts[n + 1]; c.lineTo(bx + lerp(u0, u1, f) * bw, by + bh - lerp(v0, v1, f) * bh); } c.stroke(); }
function screen(c, x, y, w, h) { c.fillStyle = "#0e1218"; rr(c, x, y, w, h, 24); c.fill(); c.strokeStyle = "rgba(255,255,255,0.07)"; c.lineWidth = 2; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(x + 20, y + (h * i) / 6); c.lineTo(x + w - 20, y + (h * i) / 6); c.stroke(); } }
function houseNight(c, t, open = 0) {
  vgrad(c, 0, 0, W, H, [[0, [12, 14, 34]], [1, [30, 26, 50]]]);
  for (let i = 0; i < 70; i++) { const x = (hash(i) * W + t * 40) % W, y = ((hash(i + 9) * H + t * 900) % H); c.strokeStyle = "rgba(170,190,255,0.35)"; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 8, y + 34); c.stroke(); }
  c.fillStyle = "#3c3448"; c.fillRect(120, 560, 840, 900); c.fillStyle = "#2a2234"; c.beginPath(); c.moveTo(60, 580); c.lineTo(540, 330); c.lineTo(1020, 580); c.closePath(); c.fill();
  c.fillStyle = "#ffd98a"; c.fillRect(190, 700, 180, 200); c.fillRect(710, 700, 180, 200); glow(c, 280, 800, 220, [255, 210, 130], 0.3); glow(c, 800, 800, 220, [255, 210, 130], 0.3);
  c.fillStyle = "#5a3a2a"; c.fillRect(430, 960, 220, 500); c.fillStyle = "#ffe0a0"; c.fillRect(430, 960, 220 * open, 500);
  if (open > 0) { glow(c, 540, 1200, 500, [255, 220, 150], 0.4 * open); c.fillStyle = "#18121a"; c.beginPath(); c.ellipse(540, 1120, 56, 64, 0, 0, Math.PI * 2); c.fill(); c.fillRect(470, 1170, 140, 290); }
  circle(c, 610, 1220, 10, "#d8b060"); c.fillStyle = "#2a2a32"; c.fillRect(0, 1460, W, 460); c.fillStyle = "rgba(160,180,255,0.12)"; for (let i = 0; i < 5; i++) c.fillRect(0, 1520 + i * 80, W, 4);
}
const wig = (n, f) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [u, f(u) + Math.sin(i * 2.1) * 0.015]; });
module.exports = { tv, notepad, chart, wig, screen, houseNight };
