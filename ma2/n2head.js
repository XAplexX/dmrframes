// BACK TO 1986 · 3 MONTHS ASLEEP — Part 2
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
const HK = segs("H1"), WA = segs("W1"), TK = segs("T1"), WH = segs("X1"), WN = segs("G1"), IG = segs("I1"), DL = segs("B1"), CA = segs("P1"), SP = segs("L1"), LL = segs("R1"), NT = segs("N1"), MS = segs("M1"), CR = segs("K1"), FO = segs("F1");
const fmt = (n) => Math.round(n).toLocaleString("en-US");

// ---------------- HUD: his balance drops as he spends (hidden in the flashback and at the end)
function balAt(t) { const steps = [[CA[0] + 0.3, 3950], [SP[2], 2750], [SP[4], 1950]]; let v = 4200, last = -9; for (const [tt, val] of steps) if (t >= tt) { v = val; last = tt; } return [v, last]; }
function drawHud(c, t) {
  if ((t > sc0("walter") && t < sc1("walter")) || t > sc0("follow")) return;
  const [v, last] = balAt(t), fl = clamp(1 - (t - last) / 0.8);
  c.save(); c.translate(540, 170);
  c.fillStyle = "rgba(0,0,0,0.35)"; rr(c, -230 + 6, -80 + 8, 460, 160, 24); c.fill(); c.fillStyle = fl > 0 ? `rgb(${31 + 150 * fl},${58 - 20 * fl},${52 - 10 * fl})` : "#1f3a34"; rr(c, -230, -80, 460, 160, 24); c.fill();
  txt(c, "MY BALANCE", 0, -40, "bold 28px Poppins", "#8fe3b0"); txt(c, v.toLocaleString("en-US") + ".00", 0, 22, "bold 70px DejaVu Sans Mono", "#fff");
  if (fl > 0) { c.globalAlpha = fl; txt(c, "SPENT", 170, -40, "bold 24px Poppins", "#ffb0b0"); }
  c.restore();
}
