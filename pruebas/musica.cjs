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

// Con soporte Vorbis solo se abre un archivo. Los efectos del juego
// siguen usando el contexto de Web Audio aunque la música esté en pausa.
const songs=['sol','bruma','reflejos','luces','primer','lluvia'];
assert.deepEqual(titles.slice(0,6),['Sol de cordillera','Bruma del puerto','Reflejos en el vidrio','Luces de regreso','Primer reparto','Lluvia en los aleros']);
let media,gain,created=0;
scope.Audio=class{
 constructor(){media=this;created++;this.paused=true;this.currentTime=0}
 canPlayType(type){return type.includes('vorbis')?'probably':''}
 hasAttribute(k){return !!this[k]}
 removeAttribute(k){delete this[k]}
 load(){this.currentTime=0}
 play(){this.paused=false;return Promise.resolve()}
 pause(){this.paused=true}
};
AudioContext.prototype.createMediaElementSource=function(audio){
 assert.equal(audio,media);return node({connect(g){gain=g.gain}})
};
const ogg=scope.QX.ambient10(),before=starts;
ogg.start();
assert.equal(media.src,'audio/sol.ogg');
assert.equal(tick,null);assert(!media.paused);
media.currentTime=32;
ogg.music(false);assert(media.paused);
ogg.music(true);assert.equal(media.currentTime,32);assert(!media.paused);
ogg.mute(true);assert(media.paused);
ogg.mute(false);assert.equal(media.currentTime,32);assert(!media.paused);
const oldError=media.onerror,oldEnd=media.onended;
ogg.next();oldError();oldEnd();
assert.equal(ogg.index,1);assert.equal(tick,null);assert.equal(media.currentTime,0);
ogg.next(-1);
for(const [i,id] of songs.entries()){
 assert.equal(ogg.index,i);
 assert.equal(media.src,'audio/'+id+'.ogg');
 assert.equal(fs.readFileSync(require.resolve('../dist/'+media.src)).toString('ascii',0,4),'OggS');
 assert(gain.value>0&&gain.value<1);assert.equal(starts,before);
 if(i===0){
   media.duration=172.201;media.currentTime=159;media.ontimeupdate();assert.equal(ogg.index,0);
   media.currentTime=167;media.ontimeupdate()
 }else media.onended()
}
assert.equal(created,1);assert.equal(ogg.index,6);
assert(media.paused&&!media.src);assert.equal(typeof tick,'function');assert(starts>before);
clock.currentTime+=1100;tick();
assert.equal(ogg.index,0);assert.equal(media.src,'audio/sol.ogg');
media.onerror();
assert.equal(ogg.index,0);assert.equal(typeof tick,'function');assert(media.paused&&!media.src);
scope.PACK={'audio/bruma.ogg':'data:audio/ogg;base64,T2dnUw=='};
ogg.next();assert.equal(media.src,scope.PACK['audio/bruma.ogg']);
ogg.stop();assert(media.paused&&!media.src);assert.equal(tick,null);
console.log('OK · 6 grabaciones, sin duplicar pistas, pausa y reanudación, cambio rápido, silencio final, respaldo y HTML autónomo.');
