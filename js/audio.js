export class AudioFX{
 constructor(){this.ctx=null;this.enabled=true}
 toggle(){this.enabled=!this.enabled;return this.enabled}
 tone(freq=440,duration=.09,type="sine"){if(!this.enabled)return;try{this.ctx??=new (window.AudioContext||window.webkitAudioContext)();const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.07,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+duration);o.connect(g);g.connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+duration)}catch{}}
}
