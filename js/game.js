import {BEAT_MS,LEVELS} from "./config.js";
import {freshState} from "./state.js";
import {levelData} from "./levels.js";
export class Game{
 constructor(audio){this.audio=audio;this.s=freshState();this.last=0;this.keys={};}
 start(){this.s=freshState();this.s.screen="play";this.s.start=performance.now();this.s.feedback="FIND THE MASTER BEAT";this.s.feedbackTimer=1.2}
 restart(){this.s=freshState()}
 action(hand,now){
  const s=this.s;if(s.screen==="title"){this.start();return}if(s.screen==="win"){if(s.level===0){const keep=s.level;this.start();this.s.level=keep+1;this.s.start=now;this.s.feedback="THE VAULT IS LIVE";}return}
  if(s.screen!=="play")return;
  const level=levelData(s.level),idx=Math.min(hand,level.nodes.length-1),node=level.nodes[idx];
  const beat=((now-s.start+node.offset)%BEAT_MS)/BEAT_MS,dist=Math.min(beat,1-beat);
  const damp=level.dampeners&&Math.sin((now-s.start)/500)>.83;
  if(damp){s.damage+=12;s.streak=0;s.feedback="DAMPENER! WAIT FOR THE CLEAR BEAT";this.audio.tone(130,.18,"sawtooth")}
  else if(dist<.105){s.relays[idx]=(s.relays[idx]||0)+1;s.score++;s.streak++;s.feedback="PERFECT PITCH!";this.audio.tone(520+idx*100,.12);if(s.score>=level.goal){s.screen="win";this.audio.tone(760,.35)}}
  else{s.streak=0;s.damage+=4;s.feedback="MISS — LISTEN FOR THE PULSE";this.audio.tone(180,.12,"triangle")}
  if(s.damage>=100)s.screen="lose";
 }
 tilt(key){const s=this.s;if(s.screen!=="play"||s.level!==1)return;if(key==="arrowleft"||key==="a")s.tilt=Math.max(-30,s.tilt-3);if(key==="arrowright"||key==="d")s.tilt=Math.min(30,s.tilt+3)}
 update(dt,now){const s=this.s;if(s.screen!=="play")return;const level=levelData(s.level);if(level.balance){s.tilt*=Math.pow(.94,dt*60);s.crystalV+=s.tilt*.025*dt*60;s.crystalV+=(480-s.crystalX)*-.018*dt*60;s.crystalV*=.94;s.crystalX+=s.crystalV*dt*60;if(s.crystalX<245||s.crystalX>715)s.damage+=dt*18;if(Math.abs(s.crystalX-480)>160)s.damage+=dt*12;if(s.damage>=100)s.screen="lose"}}
}
