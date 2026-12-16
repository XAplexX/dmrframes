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

// ================================================================ scenes
function sceneHook(c, t) {
  if (t < HK[3]) { vgrad(c, 0, 0, W, H, [[0, [26, 22, 40]], [1, [10, 8, 16]]]); table(c); blackBox(c, 540, 1180, 1.5, t, 0.7);
    c.save(); c.lineJoin = "round"; c.lineWidth = 16; c.strokeStyle = "#0c0a18"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "800 84px Poppins"; c.strokeText("MY DAD OPENED", 540, 520); c.fillStyle = "#fff"; c.fillText("MY DAD OPENED", 540, 520);
    c.font = "800 84px Poppins"; c.strokeText("THE TIME MACHINE", 540, 625); c.fillStyle = GOLD; c.fillText("THE TIME MACHINE", 540, 625);
    c.font = "600 40px Poppins"; c.lineWidth = 10; c.strokeText("(…and found a note about himself)", 540, 725); c.fillStyle = "#ffd9a0"; c.fillText("(…and found a note about himself)", 540, 725); c.restore(); }
  else { const k = lin(t, HK[3], sc1("hook")); dadBust(c, t, "worried", k, [[40, 30, 50], [14, 10, 20]]); blackBox(c, 540, 1420, 0.8, t, 0.9); }
  soft(c, 0.4); dip(c, t, HK[3], 0.06);
}
function sceneCar(c, t) {
  cityNight(c, t, 0.7, 1); c.fillStyle = "#101018"; c.fillRect(0, 1250, W, 670); c.fillStyle = "#1a1a26"; rr(c, 60, 1180, 960, 180, 40); c.fill();
  for (let i = 0; i < 6; i++) { const y = 1500 + ((t * 300 + i * 120) % 420); c.fillStyle = "#e8d070"; c.fillRect(530, y, 20, 60); }
  silhouette(c, 330, 1060, 120, 0, 0.3); silhouette(c, 760, 1080, 100, 0, 0.3);
  if (t > CR[2]) bubble(c, 540, 560, t < CR[5] ? ["\"If he's really", "from the future…\""] : ["\"…why does he need", "you to trust him?\""], { k: pop(t, t < CR[5] ? CR[3] : CR[5]), font: "800 56px Poppins", lh: 68, tail: [-200, 200] });
  soft(c, 0.45);
}
function sceneLatch(c, t) {
  const k = lin(t, sc0("latch"), sc1("latch")); vgrad(c, 0, 0, W, H, [[0, [22, 20, 34]], [1, [8, 8, 14]]]); table(c);
  c.save(); push(c, 540, 1100, lerp(1.0, 1.15, easeInOut(k))); blackBox(c, 540, 1100, 2.0, t, 0.6);
  const o = easeOut(seg(t, LT[1] + 0.3, LT[2] + 0.5)); if (o > 0) { c.fillStyle = "#06060a"; rr(c, 540 - 280, 1100 - 190 - o * 160, 560, 40, 10); c.fill(); }
  const n = easeOut(seg(t, LT[4], LT[4] + 0.8)); if (n > 0) { c.save(); c.translate(540, 1000 - n * 220); c.rotate(-0.08); c.fillStyle = "#f6f0dc"; rr(c, -150, -90, 300, 180, 8); c.fill(); c.strokeStyle = "#c8bfa4"; c.lineWidth = 4; c.beginPath(); c.moveTo(-150, 0); c.lineTo(150, 0); c.stroke(); c.restore(); }
  c.restore();
  if (t > LT[1] && t < LT[4]) label(c, "A HIDDEN LATCH", 540, 560, pop(t, LT[1]), "rgba(10,10,20,0.9)", GOLD, 56);
  if (t > LT[5]) label(c, "MY HANDWRITING", 540, 560, pop(t, LT[5]), "rgba(200,40,50,0.95)", "#fff", 64);
  soft(c, 0.45);
}
const NOTE1 = (t) => [["Leo. It's me.", seg(t, NT[0] + 0.4, NT[0] + 0.9)], ["You, 40 years older.", seg(t, NT[2], NT[2] + 0.5)], ["Danny told you the truth.", seg(t, NT[3], NT[3] + 0.5)], ["But he doesn't know why", seg(t, NT[4], NT[4] + 0.5)], ["I really sent you back.", seg(t, NT[5], NT[5] + 0.5)]];
function sceneNote(c, t) { const k = lin(t, sc0("note"), sc1("note")); vgrad(c, 0, 0, W, H, [[0, [40, 34, 30]], [1, [16, 12, 10]]]); glow(c, 540, 950, 700, [255, 200, 120], 0.15);
  noteCard(c, 540, 950, lerp(1.0, 1.06, easeInOut(k)), NOTE1(t), 1); soft(c, 0.4); }
function sceneRh1(c, t) { sceneNote(c, sc1("note") - 0.02); tint(c, [8, 6, 16], 0.35); rehook(c, t, sc0("rh1"), "AND THAT'S WHEN EVERYTHING CHANGED…", sc1("rh1") - sc0("rh1") + 0.3); }
function sceneGone(c, t) {
  const k = lin(t, sc0("gone"), sc1("gone")); vgrad(c, 0, 0, W, H, [[0, [30, 30, 38]], [1, [10, 10, 14]]]);
  c.save(); push(c, 540, 960, lerp(1.0, 1.08, easeInOut(k))); frameDad(c, 540, 960, 1.05, t > GN[1]); c.restore();
  if (t < GN[1]) bigNum(c, "2026", 540, 500, pop(t, GN[0]), "#9ab4ff", 130);
  else if (t < GN[4]) label(c, "DAD IS GONE", 540, 500, pop(t, GN[1]), "rgba(10,10,20,0.92)", "#fff", 70);
  else label(c, "NO GOODBYE", 540, 500, pop(t, GN[4]), "rgba(10,10,20,0.92)", "#ffb2b2", 70);
  soft(c, 0.5);
}
function sceneTime(c, t) {
  const k = lin(t, sc0("time"), sc1("time")); livingRoom(c, t, 0.9); warm(c, t, 1); rays(c, 540, 700, t, [255, 210, 140], 0.12);
  c.save(); push(c, 540, 1500, lerp(1.0, 1.06, easeInOut(k))); person(c, DAD, 380, 1800, 1.05, { top: DENIM, face: { mood: "smile", lx: 3 } }); person(c, LEO, 740, 1800, 0.9, { top: HOODIE, face: { mood: "smile", lx: -3 } }); c.restore();
  if (t < TM[2]) label(c, "NOT THE MONEY", 540, 560, pop(t, TM[1]), "rgba(200,40,50,0.95)", "#fff", 66);
  else label(c, "MORE TIME WITH HIM", 540, 560, pop(t, TM[3]), "rgba(10,10,20,0.85)", GOLD, 64);
  soft(c, 0.4);
}
function sceneRh2(c, t) { sceneNote(c, sc1("note") - 0.02); tint(c, [8, 6, 16], 0.45); rehook(c, t, sc0("rh2"), "BUT THERE WAS ONE MORE LINE…", sc1("rh2") - sc0("rh2") + 0.3); }
function sceneBox(c, t) {
  const k = lin(t, sc0("box"), sc1("box")); vgrad(c, 0, 0, W, H, [[0, [16, 20, 34]], [1, [6, 8, 14]]]); c.save(); push(c, 540, 1000, lerp(1.0, 1.12, easeInOut(k))); blackBox(c, 540, 1000, 2.0, t, 0.9); c.restore();
  if (t < BX[1]) label(c, "HOME TO 2026", 540, 560, pop(t, BX[0] + 0.3), "rgba(10,10,20,0.9)", "#7fd8ff", 66);
  else if (t < BX[2]) label(c, "WORKS ONCE", 540, 560, pop(t, BX[1]), "rgba(200,40,50,0.95)", "#fff", 72);
  else stamp(c, 540, 580, 1.0, -0.06, "STAY = NO WAY BACK", RED, pop(t, BX[2], 0.2));
  soft(c, 0.45);
}
function sceneProud(c, t) {
  const k = lin(t, sc0("proud"), sc1("proud")); dadBust(c, t, t < PR[4] ? "worried" : "smile", k, [[70, 54, 40], [30, 22, 16]]); warm(c, t, seg(t, PR[4], PR[4] + 1.0));
  if (t > PR[4]) bubble(c, 540, 560, t < PR[5] ? ["\"Whatever you choose…\""] : ["\"…I'm proud of you.\""], { k: pop(t, t < PR[5] ? PR[4] : PR[5]), font: "800 60px Poppins", lh: 72, tail: [0, 200] });
  soft(c, 0.4);
}
function sceneVote(c, t) {
  const s0 = sc0("vote");
  livingRoom(c, t, 0.4); tint(c, [14, 10, 22], 0.72); if (t < s0 + 0.3) tint(c, [14, 10, 22], 1 - (t - s0) / 0.3);
  const b = seg(t, s0 + 0.15, s0 + 0.5, easeOut);
  if (b > 0) { c.save(); c.globalAlpha = b; txt(c, "THE LAST CHOICE", 540, 436, "bold 34px Poppins", GOLD); txt(c, "YOU DECIDE.", 540, 506, "bold 76px Poppins", "#fff"); c.restore(); }
  voteCard(c, t, VO[2], 290, "A", "GO HOME", "TO 2026", [46, 110, 170], "pc");
  voteCard(c, t, VO[3], 790, "B", "STAY WITH", "DAD", [200, 120, 40], "house");
  const ok = seg(t, VO[3] + 0.1, VO[3] + 0.4); if (ok > 0) { c.save(); c.globalAlpha = ok; circle(c, 540, 820, 54, CREAM); txt(c, "OR", 540, 822, "bold 40px Poppins", "#2a2240"); c.restore(); }
  const cm = seg(t, VO[5], VO[5] + 0.3); if (cm > 0) { c.save(); c.globalAlpha = cm; rr(c, 170, 1170, 740, 140, 30); c.fillStyle = "rgba(251,243,228,0.96)"; c.fill(); txt(c, "Comment  A  or  B", 520, 1222, "bold 50px Poppins", "#2a2240"); c.strokeStyle = "#2a2240"; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.moveTo(808, 1202); c.lineTo(808, 1240); c.moveTo(792, 1226); c.lineTo(808, 1242); c.lineTo(824, 1226); c.stroke(); txt(c, "the most-liked comment decides the finale", 540, 1275, "30px Poppins", "#5a5470"); c.restore(); }
  c.save(); c.translate(900, 1420); c.rotate(0.06); c.fillStyle = "#ffe36a"; c.fillRect(-100, -60, 200, 120); txt(c, "FOLLOW FOR", 0, -18, "bold 30px Poppins", "#3a2c1a"); txt(c, "THE FINALE", 0, 22, "bold 30px Poppins", "#3a2c1a"); c.restore();
  soft(c, 0.4);
}
const SC = [["hook", sceneHook], ["car", sceneCar], ["latch", sceneLatch], ["note", sceneNote], ["gone", sceneGone], ["time", sceneTime], ["box", sceneBox], ["proud", sceneProud], ["vote", sceneVote]];
function drawScene(c, t) { for (const [k, fn] of SC) if (t < sc1(k) || k === "vote") { fn(c, t); return; } }
function coverFrame(c) { sceneHook(c, 0.3); }
module.exports = { drawScene, drawHud, coverFrame, T, TJ };
