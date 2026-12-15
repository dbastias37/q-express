// Recorre el álbum con el reloj de Web Audio adelantado, sin altavoces ni dependencias.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(require.resolve('../dist/js/ambient10.js'),'utf8');
let clock,tick,starts=0;
const noop=()=>{};
function set(v,t){assert(Number.isFinite(v)&&Number.isFinite(t)&&t>=0)}
function param(){return {setValueAtTime:set,setTargetAtTime:set,linearRampToValueAtTime:set,exponentialRampToValueAtTime:set}}
const node=props=>({connect:noop,disconnect:noop,...props});
class AudioContext{
 constructor(){clock=this;this.state='running';this.currentTime=0;this.sampleRate=8000}
 createGain(){return node({gain:param()})}
 createBuffer(channels,n){return {getChannelData:()=>new Float32Array(n)}}
 createPeriodicWave(real,imag){assert.equal(real.length,imag.length);assert(imag.every(Number.isFinite));return imag}
 createConvolver(){return node()}
 createDelay(){return node({delayTime:param()})}
 createBiquadFilter(){return node({frequency:param(),Q:param()})}
 createStereoPanner(){return node({pan:param()})}
 createOscillator(){
   return node({frequency:param(),detune:param(),setPeriodicWave(w){assert(w?.length>1)},
     start(at){assert(Number.isFinite(at)&&this.frequency.value>0);starts++},stop:noop})
 }
 close(){this.state='closed';return Promise.resolve()}
}
const scope={QX:{},AudioContext,setInterval(fn){tick=fn;return 1},clearInterval(){tick=null},setTimeout(fn){fn()}};
vm.runInNewContext(source,scope);
const player=scope.QX.ambient10();
assert.equal(player.count,14);
const titles=Array.from({length:player.count},()=>{const name=player.title;player.next();return name});
assert.equal(new Set(titles).size,player.count);
assert.equal(player.index,0);
assert.equal(player.title,'Sol de cordillera');
player.start();
assert.equal(typeof tick,'function');
for(let i=0;i<titles.length;i++){
 assert.equal(player.index,i);
 assert.equal(player.title,titles[i]);
 const before=starts,first=clock.currentTime;
 while(player.index===i&&clock.currentTime-first<200){clock.currentTime+=.3;tick()}
 assert.equal(player.index,(i+1)%titles.length);
 assert(starts-before>100,titles[i])
}
player.music(false);assert.equal(tick,null);
player.music(true);assert.equal(typeof tick,'function');
player.mute(true);assert.equal(tick,null);
assert.equal(player.next(),titles[1]);assert.equal(tick,null);
player.mute(false);assert.equal(typeof tick,'function');
player.stop();assert.equal(tick,null);
console.log('OK · 14 temas, avance manual y automático, vuelta al inicio, pausa y silencio.');
