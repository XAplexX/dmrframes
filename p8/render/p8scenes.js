// ---------------- Part 8 props
function exchangeWin(c, x, y, w, h, t, o = {}) { // generic exchange window
  c.fillStyle = "#10161e"; rr(c, x, y, w, h, 18); c.fill(); c.fillStyle = "#1e2a3a"; rr(c, x, y, w, 70, 18); c.fill(); c.fillRect(x, y + 50, w, 20);
  txt(c, o.title ?? "BTC / USD EXCHANGE", x + 28, y + 36, "bold 30px Poppins", "#cfe0ff", "left");
  circle(c, x + w - 40, y + 35, 10, o.dot ?? "#5dff9a");
}
function orders(c, x, y, w, t, t0, n = 9, col = "#ff5a64", label = "SELL") { for (let i = 0; i < n; i++) { const a = clamp((t - t0) * 6 - i); if (a <= 0) continue; c.globalAlpha = a; txt(c, `${label}  ${fmt(20000 + hash(i) * 60000)} BTC`, x, y + i * 46, "bold 30px DejaVu Sans Mono", col, "left"); } c.globalAlpha = 1; }

// ================================================================ scenes
function sceneHook(c, t) {
  if (t < HK[1]) { // first frame must work for a stranger: big claim + price tag
    vgrad(c, 0, 0, W, H, [[0, [50, 34, 10]], [1, [18, 12, 4]]]); rays(c, 540, 1050, t, [255, 200, 80], 0.14);
    coin(c, 540, 1040, 230, 1); c.save(); c.translate(760, 860); c.rotate(0.12); c.fillStyle = CREAM; rr(c, -130, -60, 260, 120, 18); c.fill(); txt(c, "$0.01", 0, 4, "bold 68px DejaVu Sans Mono", "#c8343e"); c.restore();
    c.save(); c.lineJoin = "round"; c.lineWidth = 16; c.strokeStyle = "#0c0a18"; c.font = "800 92px Poppins"; c.textAlign = "center"; c.textBaseline = "middle";
    c.strokeText("I BOUGHT BITCOIN", 540, 560); c.fillStyle = "#fff"; c.fillText("I BOUGHT BITCOIN", 540, 560); c.strokeText("FOR 1 CENT", 540, 670); c.fillStyle = GOLD; c.fillText("FOR 1 CENT", 540, 670); c.restore();
  } else if (t < HK[3]) { // "that never happened"
    vgrad(c, 0, 0, W, H, [[0, [24, 28, 40]], [1, [10, 12, 18]]]); exchangeWin(c, 90, 520, 900, 760, t, { dot: "#ff5a64" });
    txt(c, "ORDER #4471", 540, 700, "bold 40px DejaVu Sans Mono", "#8aa0c0"); txt(c, "BUY 300,000 BTC @ $0.01", 540, 790, "bold 44px DejaVu Sans Mono", "#5dff9a");
    stamp(c, 540, 1010, 1.3, -0.1, "CANCELLED", RED, pop(t, HK[2] + 0.1, 0.2));
  } else { // Danny's biggest mistake
    const k = lin(t, HK[3], sc1("hook")); vgrad(c, 0, 0, W, H, [[0, [16, 16, 30]], [1, [6, 6, 12]]]); glow(c, 540, 900, 700, [100, 140, 255], 0.2);
    c.save(); push(c, 540, 900, lerp(1.0, 1.12, easeInOut(k))); silhouette(c, 540, 860, 230, 0, 0.5 + 0.5 * Math.sin(t * 3)); c.restore();
    label(c, "BIGGEST MISTAKE YET", 540, 1430, pop(t, HK[3] + 0.8), "rgba(200,40,50,0.95)", "#fff", 54);
  }
  soft(c, 0.4); dip(c, t, HK[1], 0.05); dip(c, t, HK[3], 0.06);
}
function sceneCrash(c, t) {
  if (t < CR[2]) { vgrad(c, 0, 0, W, H, [[0, [50, 14, 20]], [1, [20, 6, 10]]]); calendar(c, 540, 780, 0.8, "JUN 19", "2011", 0); if (t > CR[1]) label(c, "5:15 PM", 540, 1260, pop(t, CR[1]), "rgba(10,10,20,0.9)", GOLD, 64); }
  else if (t < CR[4]) { vgrad(c, 0, 0, W, H, [[0, [24, 28, 40]], [1, [10, 12, 18]]]); exchangeWin(c, 90, 520, 900, 820, t, { title: "ORDER BOOK" }); orders(c, 140, 640, 820, t, CR[2] + 0.2, 13); }
  else { // price hits one cent
    vgrad(c, 0, 0, W, H, [[0, [50, 8, 14]], [1, [16, 4, 8]]]); screen(c, 70, 520, 940, 720);
    const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([u, u < 0.4 ? 0.82 + 0.03 * Math.sin(i) : 0.82 * Math.max(0.002, 1 - (u - 0.4) * 10)]); }
    chart(c, 110, 560, 860, 640, pts, seg(t, CR[4], CR[5] + 0.6), "#ff4a5a", 12); txt(c, "$17.50", 130, 610, "bold 40px DejaVu Sans Mono", "#fff", "left");
    bigNum(c, "$0.01", 540, 1400, pop(t, CR[5] + 0.5), "#ff4a5a", 160); flashAt(c, t, CR[5] + 0.5, 0.3, 0.35, [255, 60, 70]);
  }
  soft(c, 0.4); dip(c, t, CR[2], 0.06); dip(c, t, CR[4], 0.06);
}
function sceneBuy(c, t) {
  if (t < BY[2]) { // Leo at the laptop, clicking BUY
    const k = lin(t, sc0("buy"), BY[2]); basement(c, t, 0.7); farm(c, t, 1, false); tint(c, [14, 10, 22], 0.4);
    c.save(); push(c, 540, 1200, lerp(1.0, 1.08, k)); laptop(c, 540, 1300, 0.9, 1, () => { exchangeWin(c, -304, -456, 608, 430, t); bigButton(c, 0, -170, seg(t, BY[1] + 0.3, BY[1] + 0.5), "BUY", [46, 140, 84]); }); c.restore();
    flashAt(c, t, BY[1] + 0.45, 0.2, 0.25, [200, 255, 200]);
  } else { // 300,000 BTC for $3,000
    vgrad(c, 0, 0, W, H, [[0, [60, 40, 10]], [1, [24, 16, 4]]]); rays(c, 540, 1000, t, [255, 200, 80], 0.15);
    for (let i = 0; i < 40; i++) coin(c, 140 + (i % 8) * 114 + (Math.floor(i / 8) % 2) * 57, 1420 - Math.floor(i / 8) * 60, 60, pop(t, BY[2] + i * 0.025));
    bigNum(c, "300,000 BTC", 540, 700, pop(t, BY[2]), "#ffbf3a", 120); if (t > BY[3]) label(c, "FOR $3,000", 540, 880, pop(t, BY[3]), "rgba(10,10,20,0.9)", "#7dffa8", 64);
  }
  soft(c, 0.4); dip(c, t, BY[2], 0.06);
}
function sceneDad(c, t) {
  const k = lin(t, sc0("dad"), sc1("dad")); kitchen(c, t); c.save(); push(c, 540, 1300, lerp(1.0, 1.05, k));
  person(c, DAD, 380, 1800, 1.05, { top: DENIM, face: { mood: t < DD[2] ? "worried" : "grin", lx: 1.5 } }); person(c, LEO, 780, 1800, 0.9, { top: HOODIE, face: { mood: "grin", lx: -1.5 } }); c.restore();
  if (t < DD[1]) bubble(c, 400, 640, ["How much", "did you spend?"], { k: pop(t, sc0("dad") + 0.2), font: "800 62px Poppins", lh: 74, tail: [0, 220] });
  else if (t < DD[2]) bubble(c, 720, 640, ["$3,000."], { k: pop(t, DD[1]), font: "800 80px Poppins", tail: [0, 260] });
  else bubble(c, 420, 640, ["Cheapest thing", "you ever bought."], { k: pop(t, DD[2]), font: "800 62px Poppins", lh: 74, tail: [0, 220] });
  soft(c, 0.4);
}
function sceneCancel(c, t) {
  if (t < CN[2]) { // the exchange shut down for a week
    vgrad(c, 0, 0, W, H, [[0, [24, 28, 40]], [1, [10, 12, 18]]]); exchangeWin(c, 90, 520, 900, 700, t, { dot: "#ff5a64" });
    txt(c, "TRADING HALTED", 540, 760, "800 70px Poppins", "#ff5a64"); txt(c, "under maintenance", 540, 850, "36px Poppins", "#8aa0c0");
    if (t > CN[1]) { const d = Math.min(7, 1 + Math.floor((t - CN[1]) * 5)); label(c, `DAY ${d} OF 7`, 540, 1340, 1, "rgba(10,10,20,0.9)", GOLD, 60); }
  } else { // every trade from the crash cancelled — including mine
    const k = lin(t, CN[2], sc1("cancel")); vgrad(c, 0, 0, W, H, [[0, [24, 28, 40]], [1, [10, 12, 18]]]); exchangeWin(c, 90, 520, 900, 700, t);
    txt(c, "ALL TRADES FROM JUNE 19", 540, 700, "bold 40px Poppins", "#cfe0ff"); txt(c, "HAVE BEEN ROLLED BACK", 540, 760, "bold 40px Poppins", "#cfe0ff");
    txt(c, "BUY 300,000 BTC @ $0.01", 540, 900, "bold 40px DejaVu Sans Mono", "#5dff9a"); stamp(c, 540, 920, 1.2, -0.1, "CANCELLED", RED, pop(t, CN[4], 0.2));
    if (t > CN[5]) { c.save(); c.globalAlpha = seg(t, CN[5], CN[5] + 0.2); c.translate(0, 0); leoMini(c, t); c.restore(); }
  }
  soft(c, 0.4); dip(c, t, CN[2], 0.06);
}
function leoMini(c, t) { c.save(); c.beginPath(); c.rect(0, 1100, W, 600); c.clip(); body(c, 540, 1560, 460, 400, HOODIE); head(c, LEO, 540, 1330, 150, { mood: "shock" }); c.restore(); }
function sceneDead(c, t) {
  if (t < DE[1]) { vgrad(c, 0, 0, W, H, [[0, [40, 30, 70]], [1, [16, 12, 30]]]); rays(c, 540, 900, t, [180, 140, 255], 0.12); bigNum(c, "THE CRAZY PART", 540, 900, pop(t, sc0("dead")), GOLD, 96); }
  else if (t < DE[3]) { basement(c, t, 0.8); farm(c, t, 1, false); tint(c, [20, 14, 4], 0.35); bigNum(c, "150,000 BTC", 540, 1150, pop(t, DE[1] + 0.2), "#ffbf3a", 110); label(c, "STILL OURS", 540, 1300, pop(t, DE[2]), "rgba(10,10,20,0.9)", "#7dffa8", 50); }
  else { // fell to $2, "Bitcoin is dead"
    vgrad(c, 0, 0, W, H, [[0, [40, 8, 14]], [1, [16, 4, 8]]]); screen(c, 70, 520, 940, 560);
    chart(c, 110, 560, 860, 480, wig(24, (u) => 0.85 - 0.8 * Math.pow(u, 0.6)), seg(t, DE[3], DE[4] + 0.8), "#ff4a5a", 12); txt(c, "NOV 2011", 130, 600, "bold 38px Poppins", "rgba(255,255,255,0.75)", "left");
    bigNum(c, "$2", 860, 960, pop(t, DE[4] + 0.6), "#ff4a5a", 110);
    if (t > DE[5]) { headline(c, 330, 1300, -0.06, "BITCOIN", "IS DEAD", pop(t, DE[5]), "#c8343a", 50); headline(c, 770, 1380, 0.06, "\"TOLD YOU", "SO\"", pop(t, DE[5] + 0.3), "#c8343a", 50); }
  }
  soft(c, 0.4); dip(c, t, DE[1], 0.06); dip(c, t, DE[3], 0.06);
}
function sceneMoon(c, t) {
  if (t < MO[6]) {
    vgrad(c, 0, 0, W, H, [[0, [40, 26, 10]], [1, [16, 10, 4]]]); screen(c, 70, 540, 940, 720);
    const pts = []; for (let i = 0; i <= 50; i++) { const u = i / 50; pts.push([u, 0.04 + 0.3 * Math.exp(-Math.pow((u - 0.45) * 9, 2)) + (u > 0.7 ? 0.9 * Math.pow((u - 0.7) / 0.3, 1.5) : 0) + 0.015 * Math.sin(i * 1.3)]); }
    chart(c, 110, 580, 860, 640, pts, seg(t, MO[0], MO[5]), "#ffbf3a", 12); txt(c, "BTC · 2012–2013", 110, 620, "bold 38px Poppins", "rgba(255,255,255,0.75)", "left");
    if (t > MO[2]) label(c, "APR 2013: $266", 430, 1010, pop(t, MO[2] + 0.3), "rgba(10,10,20,0.9)", "#ffbf3a", 40);
    if (t > MO[4]) bigNum(c, "$1,000+", 540, 1400, pop(t, MO[4] + 0.2), "#ffbf3a", 140);
  } else { vgrad(c, 0, 0, W, H, [[0, [20, 60, 30]], [1, [8, 24, 12]]]); bills(c, t, MO[6], 30); rays(c, 540, 900, t, [120, 255, 160], 0.1); bigNum(c, "$150,000,000", 540, 900, pop(t, MO[6] + 0.2), "#7dffa8", 104); }
  soft(c, 0.4); dip(c, t, MO[6], 0.06);
}
function sceneDanny(c, t) {
  const k = lin(t, sc0("danny"), sc1("danny")); vgrad(c, 0, 0, W, H, [[0, [16, 18, 34]], [1, [6, 6, 14]]]); glow(c, 540, 900, 700, [120, 160, 255], 0.2);
  c.save(); push(c, 540, 950, lerp(1.0, 1.1, easeInOut(k)));
  laptop(c, 540, 1240, 1.25, 1, () => { forum(c, -304, -456, 608, 430, t, { lines: [["\"Look at my account 😏\"", DN[0] + 0.2]] });
    if (t > DN[1]) { c.save(); c.globalAlpha = seg(t, DN[1], DN[1] + 0.3); c.fillStyle = "#10161e"; rr(c, -260, -200, 520, 160, 12); c.fill(); txt(c, "EXCHANGE ACCOUNT · DannyNet", 0, -170, "bold 22px Poppins", "#8aa0c0"); txt(c, t > DN[3] ? "200,000 BTC" : "", 0, -105, "bold 56px DejaVu Sans Mono", "#ffbf3a"); c.restore(); } });
  c.restore(); if (t > DN[2]) label(c, "SAME EXCHANGE", 540, 1480, pop(t, DN[2]), "rgba(200,40,50,0.95)", "#fff", 50);
  soft(c, 0.45);
}
function sceneTrap(c, t) {
  if (t < TP[1]) { const k = lin(t, sc0("trap"), TP[1]); leoBust(c, t, "shock", k, [[20, 24, 60], [8, 8, 20]]); }
  else if (t < TP[5]) { // Feb 2014: the exchange collapses, 850,000 BTC gone
    vgrad(c, 0, 0, W, H, [[0, [50, 14, 20]], [1, [20, 6, 10]]]);
    if (t < TP[2]) calendar(c, 540, 820, 0.85, "FEB", "2014", 0);
    else { const f = easeIn2(seg(t, TP[2] + 0.3, TP[2] + 1.6)); exchangeWin(c, 90, 520 + f * 260, 900, 600, t, { dot: "#ff5a64", title: "WITHDRAWALS HALTED" }); c.save(); c.translate(540, 820 + f * 260); c.rotate(f * 0.25); txt(c, "BANKRUPT", 0, 0, "800 90px Poppins", "#ff5a64"); c.restore();
      if (t > TP[3]) bigNum(c, "850,000 BTC", 540, 1380, pop(t, TP[3] + 0.3), "#ff4a5a", 110); if (t > TP[4]) label(c, "GONE", 540, 1520, pop(t, TP[4]), "rgba(200,40,50,0.95)", "#fff", 60); }
  } else { // forgot… or a trap
    const k = lin(t, TP[5], sc1("trap")); vgrad(c, 0, 0, W, H, [[0, [16, 16, 30]], [1, [6, 6, 12]]]); glow(c, 540, 900, 700, [255, 60, 70], 0.18);
    c.save(); push(c, 540, 900, lerp(1.05, 1.25, easeInOut(k))); silhouette(c, 540, 860, 230, seg(t, TP[6], TP[6] + 0.5), 0.6 + 0.4 * Math.sin(t * 3)); c.restore();
    label(c, t < TP[6] ? "FORGOT…?" : "…OR A TRAP?", 540, 1430, pop(t, t < TP[6] ? TP[5] : TP[6]), "rgba(200,40,50,0.95)", "#fff", 60); flashAt(c, t, TP[6] + 0.3, 0.3, 0.35, [255, 60, 70]);
  }
  soft(c, 0.45); dip(c, t, TP[1], 0.06); dip(c, t, TP[5], 0.06);
}
function sceneVote(c, t) {
  const s0 = sc0("vote");
  basement(c, t, 0.5); farm(c, t, 1, false); tint(c, [14, 10, 22], 0.72); if (t < s0 + 0.3) tint(c, [14, 10, 22], 1 - (t - s0) / 0.3);
  const b = seg(t, s0 + 0.15, s0 + 0.5, easeOut);
  if (b > 0) { c.save(); c.globalAlpha = b; txt(c, "2013 · DANNY HAS 200,000 BTC ON THE EXCHANGE", 540, 436, "bold 32px Poppins", GOLD); txt(c, "YOU DECIDE.", 540, 506, "bold 76px Poppins", "#fff"); c.restore(); }
  voteCard(c, t, VO[1], 290, "A", "WARN", "DANNY", [46, 140, 84], "hands");
  voteCard(c, t, VO[3], 790, "B", "LET HIM", "LOSE IT", [200, 52, 64], "cash");
  const ok = seg(t, VO[3] + 0.1, VO[3] + 0.4); if (ok > 0) { c.save(); c.globalAlpha = ok; circle(c, 540, 820, 54, CREAM); txt(c, "OR", 540, 822, "bold 40px Poppins", "#2a2240"); c.restore(); }
  const cm = seg(t, VO[5], VO[5] + 0.3); if (cm > 0) { c.save(); c.globalAlpha = cm; rr(c, 170, 1170, 740, 140, 30); c.fillStyle = "rgba(251,243,228,0.96)"; c.fill(); txt(c, "Comment  A  or  B", 520, 1222, "bold 50px Poppins", "#2a2240"); c.strokeStyle = "#2a2240"; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.moveTo(808, 1202); c.lineTo(808, 1240); c.moveTo(792, 1226); c.lineTo(808, 1242); c.lineTo(824, 1226); c.stroke(); txt(c, "the most-liked comment decides Part 9", 540, 1275, "30px Poppins", "#5a5470"); c.restore(); }
  c.save(); c.translate(900, 1420); c.rotate(0.06); c.fillStyle = "#ffe36a"; c.fillRect(-90, -60, 180, 120); txt(c, "FOLLOW", 0, -18, "bold 30px Poppins", "#3a2c1a"); txt(c, "FOR PART 9", 0, 22, "bold 30px Poppins", "#3a2c1a"); c.restore();
  soft(c, 0.4);
}
const SC = [["hook", sceneHook], ["crash", sceneCrash], ["buy", sceneBuy], ["dad", sceneDad], ["cancel", sceneCancel], ["dead", sceneDead], ["moon", sceneMoon], ["danny", sceneDanny], ["trap", sceneTrap], ["vote", sceneVote]];
function drawScene(c, t) { for (const [k, fn] of SC) if (t < sc1(k) || k === "vote") { fn(c, t); return; } }
function coverFrame(c) { sceneHook(c, 0.3); }
module.exports = { drawScene, drawHud, coverFrame, T, TJ };
