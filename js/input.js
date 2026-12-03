export class Input {
 constructor(canvas,onAction,onTilt,onRestart){
  this.canvas=canvas;this.onAction=onAction;this.onTilt=onTilt;this.onRestart=onRestart;
  window.addEventListener("keydown",e=>{const k=e.key.toLowerCase();if(["arrowleft","arrowright"," "].includes(k))e.preventDefault();if(k==="a"||k===" " )this.onAction(0);if(k==="l")this.onAction(1);if(k==="arrowleft"||k==="arrowright"||k==="a"||k==="d")this.onTilt(k);if(k==="r")this.onRestart();});
  canvas.addEventListener("pointerdown",e=>{const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*canvas.width/r.width;this.onAction(x<canvas.width/2?0:1);});
  document.querySelectorAll("[data-key]").forEach(b=>b.addEventListener("click",()=>{const k=b.dataset.key;if(k==="a"||k==="l")this.onAction(k==="a"?0:1);else this.onTilt(k);}));
 }
}
