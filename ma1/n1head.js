// BACK TO 1986 · 3 MONTHS ASLEEP — Part 1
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
const HK = segs("H1"), BR = segs("P1"), CR = segs("A1"), BK = segs("B1"), BL = segs("C1"), LG = segs("D1"), AL = segs("E1"), NW = segs("N1"), ST = segs("F1"), SH = segs("G1"), RI = segs("K1"), ON = segs("L1"), OM = segs("Q1"), FO = segs("M1");
const fmt = (n) => Math.round(n).toLocaleString("en-US");

// ---------------- HUD: his bank balance, from the bank scene on (hidden in rich/follow)
function drawHud(c, t) {
  if (t < BK[2] || (t > sc0("news") && t < sc1("news")) || (t > sc0("rich") && t < sc1("rich")) || t > sc0("oldman")) return;
  const k = clamp((t - BK[2]) / 0.3); c.save(); c.globalAlpha = k; c.translate(540, 170);
  c.fillStyle = "rgba(0,0,0,0.35)"; rr(c, -230 + 6, -80 + 8, 460, 160, 24); c.fill(); c.fillStyle = "#1f3a34"; rr(c, -230, -80, 460, 160, 24); c.fill();
  txt(c, "MY BALANCE", 0, -40, "bold 28px Poppins", "#8fe3b0"); txt(c, "4,200.00", 0, 22, "bold 70px DejaVu Sans Mono", "#fff");
  c.restore();
}
