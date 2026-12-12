const { createCanvas, GlobalFonts } = require("/home/claude/p9/render/node_modules/@napi-rs/canvas");
const fs = require("fs"); const F = "/home/claude/p9/fonts/";
for (const w of ["400","600","700","800"]) GlobalFonts.registerFromPath(F + `Poppins-${w}.ttf`, "Poppins");
const clips = JSON.parse(fs.readFileSync("clips.json"));
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
for (const k of clips) {
  // hook band (first ~3 s)
  let cv = createCanvas(1080,1920), c = cv.getContext("2d");
  c.fillStyle = "rgba(12,10,24,0.92)"; c.fillRect(0, 70, 1080, 380);
  c.textAlign="center"; c.textBaseline="middle"; c.lineJoin="round";
  const fit=(s,max,sz)=>{c.font=`800 ${sz}px Poppins`;while(c.measureText(s).width>max&&sz>40){sz-=2;c.font=`800 ${sz}px Poppins`;}return sz;};
  let s1=fit(k.hook[0],1000,92); c.fillStyle="#fff"; c.fillText(k.hook[0],540,190);
  let s2=fit(k.hook[1],1000,92); c.fillStyle="#ffd34a"; c.fillText(k.hook[1],540,320);
  fs.writeFileSync(`ov/${k.id}_hook.png`, cv.toBuffer("image/png"));
  // always-on strip
  cv = createCanvas(1080,1920); c = cv.getContext("2d"); c.font="bold 34px Poppins"; c.textAlign="center"; c.textBaseline="middle";
  const t = `FULL STORY · PART ${k.part} ON MY PROFILE`; const w = c.measureText(t).width + 60;
  c.fillStyle="rgba(200,40,50,0.95)"; rr(c,540-w/2,1475,w,64,32); c.fill(); c.fillStyle="#fff"; c.fillText(t,540,1508);
  fs.writeFileSync(`ov/${k.id}_strip.png`, cv.toBuffer("image/png"));
}
