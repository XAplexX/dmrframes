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
