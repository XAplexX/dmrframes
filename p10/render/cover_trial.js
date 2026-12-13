const { createCanvas, GlobalFonts } = require("@napi-rs/canvas");
const fs = require("fs");
const F = "/home/claude/p10/fonts/";
for (const w of ["400", "600", "700", "800"]) GlobalFonts.registerFromPath(F + `Poppins-${w}.ttf`, "Poppins");
GlobalFonts.registerFromPath(F + "Caveat-700.ttf", "Caveat");
GlobalFonts.registerFromPath("/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf", "DejaVu Sans Mono");
const K = require("./kit"); const { coverFrame } = require("./scenes");
const cv = createCanvas(1080, 1920), c = cv.getContext("2d");
c.save(); coverFrame(c, 330); c.restore();
// title band inside the 3:4 safe middle (y 240–1680)
const g = c.createLinearGradient(0, 0, 0, 780); g.addColorStop(0, "rgba(6,6,20,0.6)"); g.addColorStop(0.45, "rgba(6,6,20,0.6)"); g.addColorStop(1, "rgba(6,6,20,0)"); c.fillStyle = g; c.fillRect(0, 0, 1080, 780);
c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round"; c.lineWidth = 16; c.strokeStyle = "#0c0a18";
c.font = "800 84px Poppins"; c.strokeText("HE KNEW THE CRASH", 540, 380); c.fillStyle = "#fff"; c.fillText("HE KNEW THE CRASH", 540, 380);
c.strokeText("WAS COMING. SO", 540, 480); c.fillText("WAS COMING. SO", 540, 480);
c.font = "800 112px Poppins"; c.strokeText("DID I.", 540, 600); c.fillStyle = "#ff4a5a"; c.fillText("DID I.", 540, 600);
c.font = "bold 34px Poppins"; const pt = "BACK TO 1986 · PART 6 · START AT PART 1"; const pw = c.measureText(pt).width + 56; K.rr(c, 540 - pw / 2, 1580, pw, 56, 28); c.fillStyle = "#3a2c4e"; c.fill(); c.fillStyle = "#fff"; c.fillText(pt, 540, 1609);
fs.writeFileSync(process.argv[2], cv.toBuffer("image/png"));
