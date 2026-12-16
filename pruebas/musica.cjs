// Audio simulado para verificar los eventos tardíos y las cargas fallidas.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const tracks=require('./pistas.cjs');
const source=fs.readFileSync(require.resolve('../dist/js/ambient10.js'),'utf8');
const files=tracks.map(([name])=>name+'.ogg');
const folder=path.resolve(__dirname,'../dist/audio');
assert.deepEqual(fs.readdirSync(folder).sort(),[...files,'invierno.ogg'].sort());
for(const file of [...files,'invierno.ogg']){
 const bytes=fs.readFileSync(path.join(folder,file));
 assert.equal(bytes.toString('ascii',0,4),'OggS',file);
 assert(bytes.subarray(0,128).includes('vorbis'),file)
}
let media,gain,created=0,plays=0,oscillators=0;
const noop=()=>{},param=()=>({setValueAtTime:noop,setTargetAtTime:noop,linearRampToValueAtTime:noop,exponentialRampToValueAtTime:noop});
class AudioContext{
 state='running';currentTime=0;sampleRate=44100;
 createGain(){return {gain:param(),connect:noop,disconnect:noop}}
 createOscillator(){
   oscillators++;return {frequency:param(),connect:noop,start:noop,stop:noop}
 }
 createMediaElementSource(audio){
   assert.equal(audio,media);return {connect(g){gain=g.gain}}
 }
 close(){this.state='closed';return Promise.resolve()}
}
class Audio{
 constructor(){media=this;created++;this.paused=true;this.currentTime=0}
 canPlayType(type){return type.includes('vorbis')?'probably':''}
 hasAttribute(k){return !!this[k]}
 removeAttribute(k){delete this[k]}
 load(){this.currentTime=0}
 play(){plays++;this.paused=false;return {catch:fn=>{this.reject=fn}}}
 pause(){this.paused=true}
}
let saved='13';
const scope={QX:{},AudioContext,Audio,setTimeout(fn){fn()},localStorage:{getItem:()=>saved,setItem(k,v){saved=String(v)}}};
vm.runInNewContext(source,scope);
const player=scope.QX.ambient10();
assert.equal(player.count,tracks.length);
assert.equal(player.index,0);
assert.equal(created,0);
player.start();player.start();assert.equal(plays,1);
media.currentTime=32;
player.music(false);assert(media.paused);
player.music(true);assert.equal(media.currentTime,32);assert(!media.paused);
player.mute(true);assert(media.paused);
player.mute(false);assert.equal(media.currentTime,32);assert(!media.paused);
const oldError=media.onerror,oldEnd=media.onended,oldReject=media.reject;
player.next();oldError();oldEnd();oldReject();
assert.equal(player.index,1);assert.equal(saved,'1');assert.equal(media.currentTime,0);
player.next(-1);
for(const [i,[id,title]] of tracks.entries()){
 assert.equal(player.index,i);assert.equal(player.title,title);
 assert.equal(media.src,'audio/'+id+'.ogg');
 assert(gain.value>0&&gain.value<=1);assert.equal(oscillators,0);
 if(i===0){
   media.duration=200;media.currentTime=167;media.ontimeupdate();assert.equal(player.index,0);
   media.duration=172.201;media.ontimeupdate()
 }else media.onended()
}
assert.equal(created,1);assert.equal(player.index,0);assert.equal(media.src,'audio/sol.ogg');
media.onerror();assert.equal(player.index,1);assert.equal(media.src,'audio/bruma.ogg');
const first=plays;
for(let i=1;i<tracks.length;i++)media.onerror();
assert.equal(plays-first,tracks.length-2);assert(media.paused&&!media.src);
assert.equal(oscillators,0);
player.fx('confirm');assert(oscillators>0);
player.next();assert.equal(player.index,0);
media.reject({name:'NotAllowedError'});assert(media.paused);
player.start();assert.equal(player.index,0);assert(!media.paused);
scope.PACK={'audio/bruma.ogg':'data:audio/ogg;base64,T2dnUw=='};
player.next();assert.equal(media.src,scope.PACK['audio/bruma.ogg']);
player.stop();assert(media.paused&&!media.src);
console.log('OK · '+tracks.length+' pistas OGG, epílogo independiente, rotación, posición, errores de carga, efectos y copia sin conexión.');
