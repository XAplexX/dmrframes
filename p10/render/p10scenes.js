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

// ================================================================ scenes
function sceneHook(c, t) {
  if (t < HK[2]) { // stranger-proof first frame: the claim + a specific ending tease
    kitchen(c, t, 0.9); c.save(); push(c, 540, 1500, lerp(1.0, 1.05, lin(t, 0, HK[2])));
    person(c, DAD, 330, 1800, 1.0, { top: DENIM, face: { mood: "shock", lx: 3 } }); person(c, LEO, 760, 1800, 0.88, { top: HOODIE, face: { mood: "determined", lx: -3 } }); c.restore();
    c.save(); c.lineJoin = "round"; c.lineWidth = 16; c.strokeStyle = "#0c0a18"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "800 84px Poppins"; c.strokeText("I TOLD MY DAD", 540, 520); c.fillStyle = "#fff"; c.fillText("I TOLD MY DAD", 540, 520);
    c.font = "800 92px Poppins"; c.strokeText("I'M FROM THE FUTURE", 540, 630); c.fillStyle = GOLD; c.fillText("I'M FROM THE FUTURE", 540, 630);
    c.font = "600 40px Poppins"; c.lineWidth = 10; c.strokeText("(…and what he whispered at the end)", 540, 730); c.fillStyle = "#ffd9a0"; c.fillText("(…and what he whispered at the end)", 540, 730); c.restore();
  } else if (t < HK[5]) { vgrad(c, 0, 0, W, H, [[0, [24, 20, 44]], [1, [8, 8, 18]]]); silhouette(c, 540, 980, 210, 0.3, 0.5 + 0.5 * Math.sin(t * 3));
    label(c, "THE ONLY OTHER", 540, 540, pop(t, HK[3]), "rgba(10,10,20,0.9)", GOLD, 56); if (t > HK[4]) label(c, "TIME TRAVELER", 540, 640, pop(t, HK[4]), "rgba(10,10,20,0.9)", "#7dffa8", 66);
  } else { vgrad(c, 0, 0, W, H, [[0, [50, 14, 24]], [1, [18, 6, 10]]]); rays(c, 540, 1000, t, [255, 90, 90], 0.12); txt(c, "?", 540, 1060, "800 520px Poppins", "rgba(255,255,255,0.9)");
    label(c, "WHO SENT ME BACK?", 540, 560, pop(t, HK[6]), "rgba(200,40,50,0.95)", "#fff", 64); }
  soft(c, 0.4); dip(c, t, HK[2], 0.06); dip(c, t, HK[5], 0.06);
}
function sceneTell(c, t) {
  if (t < TL[1]) { vgrad(c, 0, 0, W, H, [[0, [24, 34, 60]], [1, [10, 12, 24]]]); calendar(c, 540, 820, 0.85, "FEB", "2014", 0); }
  else { const k = lin(t, TL[1], sc1("tell")); kitchen(c, t, 0.45); tint(c, [10, 10, 30], 0.35); c.save(); push(c, 540, 1500, lerp(1.0, 1.06, easeInOut(k)));
    person(c, DAD, 330, 1800, 1.0, { top: DENIM, face: { mood: t > TL[4] ? "worried" : "shock", lx: 3 } }); person(c, LEO, 760, 1800, 0.88, { top: HOODIE, face: { mood: "worried", lx: -3 } }); c.restore();
    if (t < TL[4]) bubble(c, 700, 560, t < TL[2] ? ["\"I'm from 2026.\""] : t < TL[3] ? ["\"That's how I knew", "about the crash.\""] : ["\"And the Super Bowl.", "And Apple.\""], { k: pop(t, t < TL[2] ? TL[1] : t < TL[3] ? TL[2] : TL[3]), font: "800 52px Poppins", lh: 64, tail: [40, 180] });
    else { const r = 130; c.save(); c.translate(540, 600); circle(c, 0, 0, r, CREAM); c.strokeStyle = "#2a2240"; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
      const a = (t - TL[4]) * 6; c.lineCap = "round"; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a) * 90, -Math.cos(a) * 90); c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a / 12) * 60, -Math.cos(a / 12) * 60); c.stroke(); c.restore();
      label(c, "1 HOUR. NOT ONE WORD.", 540, 800, pop(t, TL[5]), "rgba(10,10,20,0.9)", GOLD, 52); } }
  soft(c, 0.4); dip(c, t, TL[1], 0.06);
}
function sceneDad(c, t) {
  const k = lin(t, sc0("dad"), sc1("dad")); dadBust(c, t, t < DA[4] ? "smile" : "determined", k, [[70, 54, 40], [30, 22, 16]]);
  if (t < DA[4]) bubble(c, 540, 560, t < DA[1] ? ["\"I knew.\""] : t < DA[2] ? ["\"Since the", "Super Bowl.\""] : ["\"I was waiting for", "you to tell me.\""], { k: pop(t, t < DA[1] ? DA[0] + 0.5 : t < DA[2] ? DA[1] : DA[2]), font: "800 60px Poppins", lh: 72, tail: [0, 200] });
  else { keys(c, 780, 1180, t); label(c, "LET'S GO MEET HIM", 540, 560, pop(t, DA[5]), "rgba(10,10,20,0.9)", "#7dffa8", 58); }
  soft(c, 0.4);
}
function sceneTower(c, t) {
  if (t < TW[5]) { tower(c, t); if (t > TW[1]) label(c, "SAN FRANCISCO", 540, 1500, pop(t, TW[2]), "rgba(10,10,20,0.9)", "#fff", 52); if (t > TW[3]) label(c, "TOP FLOOR", 540, 360, pop(t, TW[3]), "rgba(200,40,50,0.95)", "#fff", 56); }
  else { const k = seg(t, TW[6] - 0.2, TW[6] + 0.6, easeOut); vgrad(c, 0, 0, W, H, [[0, [30, 40, 60]], [1, [10, 14, 22]]]); rays(c, 540, 1000, t, [255, 220, 140], 0.12 * k);
    c.save(); push(c, 540, 1000, lerp(1.15, 1.0, k)); dannyBust(c, 540, 960, 230, { mood: "smile", lx: 0 }); c.restore();
    if (k < 1) { c.save(); c.globalAlpha = 1 - k; c.fillStyle = "#06060a"; c.fillRect(0, 0, W, H); silhouette(c, 540, 980, 230, 0.3, 1); c.restore(); }
    if (t > TW[6] + 0.4) label(c, "THE GARAGE GUY FROM 1990", 540, 560, pop(t, TW[6] + 0.4), "rgba(10,10,20,0.9)", GOLD, 50); }
  soft(c, 0.4); dip(c, t, TW[5], 0.06);
}
function sceneRh1(c, t) { sceneTower(c, sc1("tower") - 0.02); tint(c, [8, 6, 16], 0.35); rehook(c, t, sc0("rh1"), "BUT THAT'S NOT EVEN THE CRAZY PART…", sc1("rh1") - sc0("rh1") + 0.3); }
function sceneRh2(c, t) { sceneFuture(c, sc1("future") - 0.02); tint(c, [8, 6, 16], 0.35); rehook(c, t, sc0("rh2"), "SO WHO SENT ME BACK?", sc1("rh2") - sc0("rh2") + 0.3); }
function sceneReveal(c, t) {
  const k = lin(t, sc0("reveal"), sc1("reveal")); vgrad(c, 0, 0, W, H, [[0, [24, 30, 50]], [1, [8, 10, 18]]]);
  c.save(); push(c, 540, 1000, lerp(1.0, 1.1, easeInOut(k))); dannyBust(c, 540, 1000, 230, { mood: "determined" }); c.restore();
  if (t > RV[1] && t < RV[3]) { stamp(c, 540, 700, 1.0, -0.08, "NOT 2026", RED, pop(t, RV[1], 0.2)); }
  if (t > RV[3]) { c.save(); c.translate(540, 700); c.fillStyle = "rgba(0,0,0,0.35)"; rr(c, -196 + 6, -86 + 8, 392, 172, 24); c.fill(); c.fillStyle = "#1e4a6a"; rr(c, -196, -86, 392, 172, 24); c.fill();
    const yr = t < RV[3] + 0.5 ? String(Math.round(lerp(2026, 2041, seg(t, RV[3], RV[3] + 0.5)))) : "2041"; for (let i = 0; i < 4; i++) flap(c, -132 + i * 88, 0, 76, 104, yr[i], 76); c.restore();
    if (t > RV[4]) label(c, "15 YEARS AFTER YOU LEFT", 540, 860, pop(t, RV[4]), "rgba(10,10,20,0.9)", "#7dffa8", 50); }
  soft(c, 0.45);
}
function sceneFuture(c, t) {
  vgrad(c, 0, 0, W, H, [[0, [20, 40, 70]], [1, [6, 12, 26]]]); for (let i = 0; i < 9; i++) { const x = 60 + i * 120, h = 300 + hash(i) * 600; c.fillStyle = `rgba(90,170,255,${0.25 + 0.2 * hash(i + 3)})`; c.fillRect(x, 1500 - h, 90, h); }
  bigNum(c, "2041", 540, 560, pop(t, FU[0]), "#7fd8ff", 150);
  if (t > FU[3] && t < FU[5]) bills(c, t, FU[3], 24);
  if (t > FU[1] && t < FU[5]) label(c, "RICHEST MAN ALIVE: YOU", 540, 760, pop(t, FU[1]), "rgba(10,10,20,0.9)", GOLD, 56);
  if (t > FU[5]) { machine(c, 540, 1060, 240, t, seg(t, FU[5], FU[5] + 0.5)); label(c, "…AND A MACHINE", 540, 760, pop(t, FU[5]), "rgba(10,10,20,0.9)", "#7fd8ff", 60); }
  soft(c, 0.4);
}
function sceneSent(c, t) {
  vgrad(c, 0, 0, W, H, [[0, [30, 24, 50]], [1, [10, 8, 20]]]); machine(c, 540, 1000, 300, t, 0.35);
  card(c, 540, 760, "2041", "OLD LEO", "#2e6c8a", pop(t, SN[0] + 0.3));
  arrowDown(c, 540, 900, 1010, seg(t, SN[1], SN[1] + 0.5)); card(c, 540, 1140, "1986", "YOU", "#8a2e3a", pop(t, SN[1] + 0.3));
  if (t > SN[2]) { arrowDown(c, 860, 900, 1010, seg(t, SN[2], SN[2] + 0.5)); card(c, 860, 1360, "1990", "DANNY", "#6a4a2e", pop(t, SN[2] + 0.3)); }
  if (t > SN[4]) label(c, "TO MAKE EVERY CHOICE RIGHT", 540, 1560, pop(t, SN[4]), "rgba(10,10,20,0.9)", GOLD, 46);
  soft(c, 0.4);
}
function sceneBox(c, t) {
  if (t < BX[2]) { const k = lin(t, sc0("box"), BX[2]); dadBust(c, t, "shock", k, [[60, 40, 40], [24, 16, 16]]); }
  else { vgrad(c, 0, 0, W, H, [[0, [30, 26, 40]], [1, [12, 10, 16]]]); table(c); const u = easeOut(seg(t, BX[3], BX[3] + 1.0)); blackBox(c, lerp(1250, 540, u), 1180, 1.3, t, 0.3 + 0.4 * u);
    if (t > BX[4]) label(c, "FROM 2041", 540, 600, pop(t, BX[4]), "rgba(10,10,20,0.9)", "#7fd8ff", 60); }
  soft(c, 0.4); dip(c, t, BX[2], 0.06);
}
function sceneOffer(c, t) {
  const k = lin(t, sc0("offer"), sc1("offer")); vgrad(c, 0, 0, W, H, [[0, [16, 20, 34]], [1, [6, 8, 14]]]); c.save(); push(c, 540, 1000, lerp(1.0, 1.15, easeInOut(k))); blackBox(c, 540, 1000, 2.0, t, 0.8); c.restore();
  if (t > OF[1] && t < OF[3]) label(c, "→ 2026", 540, 600, pop(t, OF[1]), "rgba(10,10,20,0.9)", "#7fd8ff", 80);
  if (t > OF[3] && t < OF[5]) label(c, "WORKS ONCE", 540, 600, pop(t, OF[3]), "rgba(200,40,50,0.95)", "#fff", 72);
  if (t > OF[5]) stamp(c, 540, 600, 1.2, -0.08, "TRUST ME", RED, pop(t, OF[5], 0.2));
  soft(c, 0.45);
}
function sceneWhisper(c, t) {
  const k = lin(t, sc0("whisper"), sc1("whisper")); vgrad(c, 0, 0, W, H, [[0, [40, 40, 50]], [1, [14, 14, 18]]]); c.fillStyle = "#2a2a34"; for (let i = 0; i < 6; i++) c.fillRect(i * 200 - 40, 0, 12, H);
  c.save(); push(c, 540, 1500, lerp(1.0, 1.12, easeInOut(k))); person(c, DAD, 420, 1800, 1.05, { top: DENIM, face: { mood: "worried", lx: 4 } }); person(c, LEO, 720, 1800, 0.9, { top: HOODIE, face: { mood: "shock", lx: -3 } }); c.restore();
  if (t > WH[3]) bubble(c, 540, 560, t < WH[4] ? ["\"Leo…\""] : ["\"I don't believe", "a word he said.\""], { k: pop(t, t < WH[4] ? WH[3] : WH[4]), font: "800 58px Poppins", lh: 70, tail: [-120, 200] });
  soft(c, 0.45);
}
function sceneVote(c, t) {
  const s0 = sc0("vote");
  livingRoom(c, t, 0.4); tint(c, [14, 10, 22], 0.72); if (t < s0 + 0.3) tint(c, [14, 10, 22], 1 - (t - s0) / 0.3);
  const b = seg(t, s0 + 0.15, s0 + 0.5, easeOut);
  if (b > 0) { c.save(); c.globalAlpha = b; txt(c, "2014 · DANNY IS FROM 2041", 540, 436, "bold 34px Poppins", GOLD); txt(c, "YOU DECIDE.", 540, 506, "bold 76px Poppins", "#fff"); c.restore(); }
  voteCard(c, t, VO[1], 290, "A", "TRUST", "DANNY", [46, 110, 170], "hands");
  voteCard(c, t, VO[2], 790, "B", "WALK AWAY", "WITH DAD", [200, 120, 40], "house");
  const ok = seg(t, VO[2] + 0.1, VO[2] + 0.4); if (ok > 0) { c.save(); c.globalAlpha = ok; circle(c, 540, 820, 54, CREAM); txt(c, "OR", 540, 822, "bold 40px Poppins", "#2a2240"); c.restore(); }
  const cm = seg(t, VO[3], VO[3] + 0.3); if (cm > 0) { c.save(); c.globalAlpha = cm; rr(c, 170, 1170, 740, 140, 30); c.fillStyle = "rgba(251,243,228,0.96)"; c.fill(); txt(c, "Comment  A  or  B", 520, 1222, "bold 50px Poppins", "#2a2240"); c.strokeStyle = "#2a2240"; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.moveTo(808, 1202); c.lineTo(808, 1240); c.moveTo(792, 1226); c.lineTo(808, 1242); c.lineTo(824, 1226); c.stroke(); txt(c, "the most-liked comment decides Part 11", 540, 1275, "30px Poppins", "#5a5470"); c.restore(); }
  c.save(); c.translate(900, 1420); c.rotate(0.06); c.fillStyle = "#ffe36a"; c.fillRect(-100, -60, 200, 120); txt(c, "FOLLOW", 0, -18, "bold 30px Poppins", "#3a2c1a"); txt(c, "FOR PART 11", 0, 22, "bold 30px Poppins", "#3a2c1a"); c.restore();
  soft(c, 0.4);
}
const SC = [["hook", sceneHook], ["tell", sceneTell], ["dad", sceneDad], ["tower", sceneTower], ["rh1", sceneRh1], ["reveal", sceneReveal], ["future", sceneFuture], ["rh2", sceneRh2], ["sent", sceneSent], ["box", sceneBox], ["offer", sceneOffer], ["whisper", sceneWhisper], ["vote", sceneVote]];
function drawScene(c, t) { for (const [k, fn] of SC) if (t < sc1(k) || k === "vote") { fn(c, t); return; } }
function coverFrame(c) { sceneHook(c, 0.3); }
module.exports = { drawScene, drawHud, coverFrame, T, TJ };
