import {W,H,COLORS} from "./config.js";
const c=(ctx,x,y,r,color)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()};
export class Renderer{
 constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext("2d")}
 draw(s,level,now){
  const x=this.ctx, t=now/1000; x.clearRect(0,0,W,H);
  const bg=x.createLinearGradient(0,0,0,H);bg.addColorStop(0,"#17243a");bg.addColorStop(1,"#090e19");x.fillStyle=bg;x.fillRect(0,0,W,H);
  // Amphitheater arches
  for(let i=0;i<5;i++){x.strokeStyle=`rgba(112,240,226,${.12-i*.015})`;x.lineWidth=3;x.beginPath();x.ellipse(480,325,180+i*82,210+i*32,0,Math.PI,Math.PI*2);x.stroke()}
  x.fillStyle="#1c2b42";x.fillRect(0,465,W,135);x.strokeStyle="#52627b";x.lineWidth=2;x.beginPath();x.moveTo(0,465);x.lineTo(W,465);x.stroke();
  if(s.screen==="title"){this.centerText("CHRONOBEAT",235,48,COLORS.cyan);this.centerText("CRYSTAL RELAY",282,18,COLORS.gold);this.centerText("PRESS ENTER OR CLICK TO BEGIN",385,16,COLORS.white);this.centerText("A / LEFT CLICK  •  L / RIGHT CLICK",420,12,COLORS.muted);return}
  if(s.screen==="win"||s.screen==="lose"){this.centerText(s.screen==="win"?"CHAMBER SYNCHRONIZED":"CRYSTAL OUT OF BALANCE",245,34,s.screen==="win"?COLORS.cyan:COLORS.red);this.centerText(s.screen==="win"?"PRESS ENTER FOR NEXT STAGE":"PRESS R TO TRY AGAIN",315,17,COLORS.white);this.centerText("R  •  RESTART",355,13,COLORS.muted);return}
  this.centerText(`STAGE ${s.level+1}  /  ${level.name}`,38,18,COLORS.gold);
  this.centerText(`RELAY ${s.score} / ${level.goal}`,75,14,COLORS.white);
  // beat pulse
  const phase=(now-s.start)%900/900;const pulse=Math.max(0,1-Math.abs(phase-.5)*2);
  x.fillStyle="#24364f";x.fillRect(330,105,300,8);x.fillStyle=COLORS.cyan;x.fillRect(330,105,300*phase,8);c(x,480,109,8+pulse*7,COLORS.gold);
  this.centerText("MASTER BEAT",137,11,COLORS.muted);
  level.nodes.forEach((n,i)=>{const active=s.relays[i]||0;c(x,n.x,n.y,39,"#233650");c(x,n.x,n.y,30,active?COLORS.cyan:"#40516b");c(x,n.x,n.y,16,"#0e1727");this.centerText(`${i+1}`,n.y+5,17,COLORS.white);this.centerText(`RELAY ${i+1}`,n.y+66,11,COLORS.muted);});
  // beams and connecting signal
  x.strokeStyle="#6a7c98";x.lineWidth=8;x.beginPath();x.moveTo(300,390);x.lineTo(660,390);x.stroke();
  if(level.balance){const bx=480,by=390,angle=s.tilt*.018;x.save();x.translate(bx,by);x.rotate(angle);x.fillStyle="#8da0b8";x.fillRect(-205,-7,410,14);x.fillStyle=COLORS.gold;x.fillRect(-8,-25,16,36);x.restore();c(x,s.crystalX,390-Math.abs(s.tilt)*.5,17,"#a8f7ff");c(x,s.crystalX-5,384,5,"#fff");this.centerText("KEEP THE CRYSTAL CENTERED",445,12,COLORS.cyan);}
  if(level.dampeners){const danger=Math.sin((now-s.start)/500)>0.83;c(x,480,205, danger?25:15,danger?COLORS.red:"#653b52");this.centerText(danger?"DAMPENER ACTIVE":"DAMPENER IDLE",175,11,danger?COLORS.red:COLORS.muted);}
  // HUD
  x.fillStyle="#0c1422";x.fillRect(18,18,180,58);x.strokeStyle="#3a4d69";x.strokeRect(18,18,180,58);x.textAlign="left";x.fillStyle=COLORS.white;x.font="12px DM Mono";x.fillText(`STREAK  ${s.streak}`,30,42);x.fillStyle=COLORS.gold;x.fillText(`STABILITY  ${Math.max(0,100-s.damage)}%`,30,62);
  this.centerText(s.feedback,535,16,s.feedback.includes("MISS")||s.feedback.includes("DAMPENER")?COLORS.red:COLORS.cyan);
  this.centerText("A / LEFT HAND     L / RIGHT HAND     ← → BALANCE",575,11,COLORS.muted);
 }
 centerText(txt,y,size,color){const x=this.ctx;x.textAlign="center";x.fillStyle=color;x.font=`600 ${size}px "DM Mono",monospace`;x.fillText(txt,W/2,y)}
}
