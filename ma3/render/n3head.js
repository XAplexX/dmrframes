// BACK TO 1986 · 3 MONTHS ASLEEP — Part 3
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
const HK = segs("H1"), WI = segs("X1"), RN = segs("A1"), MI = segs("R1"), DO = segs("B1"), WL = segs("Y1"), PA = segs("C1"), NA = segs("D1"), SL = segs("E1"), YR = segs("F1"), CT = segs("Z1"), CL = segs("G1"), KN = segs("K1"), FO = segs("M1");
const fmt = (n) => Math.round(n).toLocaleString("en-US");

// ---------------- HUD: balance 1,950.00 (hidden in newspaper/flashback scenes and at the end)
function drawHud(c, t) {
  for (const k of ["paper", "noage", "years"]) if (t > sc0(k) && t < sc1(k)) return; if (t > sc0("follow")) return;
  c.save(); c.translate(540, 170); c.fillStyle = "rgba(0,0,0,0.35)"; rr(c, -230 + 6, -80 + 8, 460, 160, 24); c.fill(); c.fillStyle = "#1f3a34"; rr(c, -230, -80, 460, 160, 24); c.fill();
  txt(c, "MY BALANCE", 0, -40, "bold 28px Poppins", "#8fe3b0"); txt(c, "1,950.00", 0, 22, "bold 70px DejaVu Sans Mono", "#fff"); c.restore();
}
