// BACK TO 1986 · Part 11 — the note from old Leo, the final choice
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
const HK = segs("L1"), CR = segs("T1"), LT = segs("B1"), NT = segs("N1"), GN = segs("W1"), TM = segs("D1"), BX = segs("K1"), PR = segs("Z1"), VO = segs("V1");
const fmt = (n) => Math.round(n).toLocaleString("en-US");

// ---------------- HUD: just the year (2014), hidden during the big reveal scenes
function drawHud(c, t) {
  if (t > sc0("note") && t < sc0("vote")) return;
  c.save(); c.translate(540, 168);
  c.fillStyle = "rgba(0,0,0,0.35)"; rr(c, -196 + 6, -86 + 8, 392, 172, 24); c.fill(); c.fillStyle = "#3a2c4e"; rr(c, -196, -86, 392, 172, 24); c.fill();
  txt(c, "THE YEAR IS", 0, -58, "bold 26px Poppins", GOLD);
  for (let i = 0; i < 4; i++) flap(c, -132 + i * 88, 22, 76, 104, "2014"[i], 76);
  c.restore();
}
