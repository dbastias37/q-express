// Q-Express · Música de la sucursal. Un archivo OGG por título.
// duration y end, en segundos, identifican la cola de silencio de esta mezcla.
// lufs es la sonoridad integrada antes de aplicar el volumen del juego.
(()=>{
'use strict';
const album=[
 {title:'Sol de cordillera',file:'sol.ogg',lufs:-10.3,duration:172.201,end:166.3},
 {title:'Bruma del puerto',file:'bruma.ogg',lufs:-15.9,duration:131.51,end:126.5},
 {title:'Reflejos en el vidrio',file:'reflejos.ogg',lufs:-17.9,duration:173.138,end:166.6},
 {title:'Luces de regreso',file:'luces.ogg',lufs:-19,duration:173.424,end:166.9},
 {title:'Primer reparto',file:'primer.ogg',lufs:-19.2,duration:172.578,end:166.4},
 {title:'Lluvia en los aleros',file:'lluvia.ogg',lufs:-18.2,duration:134.74,end:127}
];

// Las grabaciones ya vienen mezcladas. Los efectos conservan su propio volumen.
function connect(ctx){
 const gain=(to,v)=>{const g=ctx.createGain();g.gain.value=v;g.connect(to);return g};
 const master=gain(ctx.destination,1),music=gain(master,.91),effects=gain(master,1);
 const sr=ctx.sampleRate;
 let seed=137;
 const noise=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1};
 const now=()=>ctx.currentTime;
 const soft=(g,level,time)=>g.gain.setTargetAtTime(level,now(),time);
 // Pequeños transitorios de carcasa, tecla, rebote y roce. La familia de
 // sonidos más frecuente se sintetiza una vez y se reutiliza a distinta altura.
 const cache=new Map(),last=new Map();let keyNo=0;
 function sample(id){
   if(cache.has(id))return cache.get(id);
   const times={type:.073,vero:.083,key:.118,step:.23,door:.51,paper:.35,open:.23,cash:.23};
   const buffer=ctx.createBuffer(1,Math.ceil(sr*times[id]),sr),wave=buffer.getChannelData(0);
   function hit(start,duration,freq,volume,ring=0,bend=0){
     let a=0,b=0,pos=0;
     const f0=Math.min(.91,6.28*freq/sr),f1=f0*.32;
     for(let n=Math.round(start*sr),j=0;n<wave.length&&j<sr*duration;n++,j++){
       const t=j/sr,x=t/duration;
       const env=Math.min(t*1050,1)*Math.exp(-6*x)*(1-x);
       a+=f0*(noise()-a);b+=f1*(a-b);
       pos+=Math.PI*2*freq*(1+x*bend)/sr;
       wave[n]+=volume*env*((a-b)*1.55+ring*Math.sin(pos))
     }
   }
   switch(id){
     case 'type':
       hit(0,.027,3230,.19,.15);hit(.002,.041,736,.136,.54,-.42);hit(.033,.038,2180,.085,.12);break;
     case 'vero':{
       // Pulso de tecla amortiguado. El filtro se aplica una vez, al crear la muestra.
       hit(0,.079,295,.052,.61,-.58);hit(.003,.047,840,.039,.09);
       const k=1-Math.exp(-2*Math.PI*940/sr);
       let low=0;
       for(let n=0;n<wave.length;n++){
         low+=k*(wave[n]-low);
         wave[n]=low*Math.min(1,n/(sr*.0045))
       }
       break
     }
     case 'key':
       hit(0,.038,2310,.18,.24);hit(.002,.074,478,.15,.55,-.24);hit(.067,.045,1510,.104,.25);break;
     case 'step': {
       // Amortiguar el golpe y el roce de la suela una vez al generar la muestra.
       hit(0,.16,145,.09,.14,-.63);hit(.009,.105,465,.048);hit(.072,.157,650,.026);
       const alpha=1-Math.exp(-2*Math.PI*950/sr);
       for(let i=0,low=0;i<wave.length;i++){
         low+=alpha*(wave[i]-low);
         wave[i]=low
       }
       break;
     }
     case 'door':
       hit(0,.085,960,.17,.28);hit(.032,.16,224,.15,.39,-.18);
       hit(.084,.41,520,.081,.094,-.48);hit(.317,.19,108,.162,.36,-.37);break;
     case 'paper':
       for(let n=0;n<11;n++)hit(.018*n,.12,1520+noise()*790,.055);
       hit(.19,.148,3320,.041);break;
     case 'open':
       for(let n=0;n<7;n++)hit(n*.014,.126,468+n*211,.046);
       break;
     case 'cash':
       hit(0,.088,390,.12,.35);hit(.03,.1,3520,.055,.27);hit(.14,.082,2590,.037,.24);break;
   }
   cache.set(id,buffer);return buffer
 }
 function fx(id){
   const t=now()+.005;
   const gap=id==='vero'?.075:id==='type'?.064:id==='step'?.175:.036;
   if(t-(last.get(id)??-1)<gap)return;
   last.set(id,t);
   const tone=(offset,freq,amp,len,fall=1)=>{
     const o=ctx.createOscillator(),g=gain(effects,0),start=t+offset;
     o.connect(g);o.frequency.setValueAtTime(freq,start);
     if(fall!==1)o.frequency.exponentialRampToValueAtTime(freq*fall,start+len*.58);
     g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(amp,start+.007);
     g.gain.exponentialRampToValueAtTime(.00001,start+len);
     o.onended=()=>{o.disconnect();g.disconnect()};o.start(start);o.stop(start+len+.01)
   };
   if(['vero','type','key','step','door','open','cash','paper'].includes(id)){
     const v=ctx.createBufferSource();v.buffer=sample(id);
     v.playbackRate.value=1+noise()*(id==='type'?.12:.065);
     if(id==='type')v.playbackRate.value+=[-.06,.04,.08,0][keyNo++%4];
     v.connect(effects);v.onended=()=>v.disconnect();v.start(t)
   }
   switch(id){
     case 'select':tone(0,599,.044,.12,1.19);break;
     case 'confirm':tone(0,659,.058,.32);tone(.093,988,.044,.43);break;
     case 'error':tone(0,286,.066,.31,.89);tone(.13,215,.06,.28,.87);break;
     case 'scanner':tone(0,1230,.055,.16);tone(.09,1530,.048,.18);break;
     case 'call':tone(0,740,.054,.44);tone(.16,554,.064,.52);break;
     case 'arrival':tone(0,392,.074,.56);tone(.19,587,.056,.68);break;
     case 'save':tone(0,523,.063,.23);tone(.065,784,.04,.4);tone(.16,1047,.033,.28);break;
     case 'cash':tone(.05,1046,.035,.34);tone(.15,1396,.029,.37);break;
     case 'open':tone(.03,407,.034,.28,1.54);break;
   }
 }
 return {master,music,effects,soft,fx}
}

QX.ambient10=function(){
 let ctx=null,mixer=null,muted=false,enabled=true,index=0;
 let deck=null,playing=null,onAdvance=null,failures=0,needsGesture=false;
 try{const saved=Number(localStorage.getItem('qx3:track'));if(Number.isInteger(saved)&&album[saved])index=saved}catch{}
 const levels=QX.ajustes?.levels||{master:100,music:100,effects:100,alerts:100};
 // Las alarmas y los sonidos físicos proceden de otros contextos de Web Audio.
 // Mantener un único bus por grupo y contexto permite cambiar el nivel al vuelo.
 const buses=new Map();
 const volume=type=>muted?0:levels.master*levels[type]/10000;
 function output(ac,type){
   if(!buses.has(ac)){
     buses.set(ac,{});
     ac.addEventListener('statechange',()=>{if(ac.state==='closed')buses.delete(ac)})
   }
   const channels=buses.get(ac);
   if(!channels[type]){
     const gain=channels[type]=ac.createGain();gain.gain.value=volume(type);gain.connect(ac.destination)
   }
   return channels[type]
 }
 function mix(){
   for(const [ac,channels] of buses)for(const [type,g] of Object.entries(channels))
     if(ac.state!=='closed')g.gain.setTargetAtTime(volume(type),ac.currentTime,.013);
   if(!mixer)return;
   if(deck&&!deck.gain)deck.audio.volume=deck.trim*.91*volume('music');
   mixer.soft(mixer.master,muted?0:levels.master/100,.018);
   mixer.soft(mixer.music,enabled&&!muted ? .91*levels.music/100 : 0,.09);
   mixer.soft(mixer.effects,levels.effects/100,.018)
 }
 // Un solo elemento por contexto. Conserva el permiso de reproducción en móvil
 // y la posición al pausar, sin decodificar el álbum completo en memoria.
 function unload(){
   if(!deck?.audio.hasAttribute('src'))return;
   deck.audio.removeAttribute('src');deck.audio.load()
 }
 function pause(){
   needsGesture=false;
   if(!playing)return;
   playing=null;
   const {audio}=deck;
   audio.ontimeupdate=audio.onended=audio.onerror=null;
   audio.pause()
 }
 function select(track,save=false){
   pause();unload();index=track;failures=0;
   if(save)try{localStorage.setItem('qx3:track',index)}catch{}
   sync();
   if(!save)onAdvance?.();
   return album[index].title
 }
 function recording(){
   const song=album[index],path='audio/'+song.file,src=globalThis.PACK?.[path]||path;
   if(!deck){
     const audio=new Audio();
     if(!audio.canPlayType('audio/ogg; codecs="vorbis"'))return;
     // Los archivos vecinos de un HTML abierto con doble clic tienen origen
     // opaco. Usar su volumen nativo evita que Web Audio silencie la música.
     const local=globalThis.location?.protocol==='file:'&&!src.startsWith('data:');
     let gain=null;
     if(!local&&ctx.createMediaElementSource){
       gain=ctx.createGain();
       ctx.createMediaElementSource(audio).connect(gain);gain.connect(mixer.music)
     }
     deck={audio,gain,trim:0}
   }
   const {audio,gain}=deck;
   if(!audio.hasAttribute('src')){
     deck.trim=Math.min(1,10**((-33-song.lufs)/20));
     if(gain)gain.gain.value=deck.trim;
     else audio.volume=deck.trim*.91*volume('music');
     audio.src=src
   }
   // Una promesa pendiente de la pista anterior no puede interrumpir la actual.
   const run=playing={};
   function fail(error){
     if(playing!==run)return;
     pause();
     if(error?.name==='NotAllowedError'){needsGesture=true;return}
     unload();
     // Saltar un OGG ausente o dañado. Parar tras una vuelta si falla toda la lista.
     if(++failures>=album.length)return;
     index=(index+1)%album.length;
     sync();onAdvance?.()
   }
   function advance(){
     if(playing===run)select((index+1)%album.length)
   }
   audio.onerror=fail;
   audio.onended=advance;
   audio.ontimeupdate=()=>{
     if(Math.abs(audio.duration-song.duration)<.15&&audio.currentTime>=song.end)advance()
   };
   try{audio.play()?.catch(fail)}catch(error){fail(error)}
 }
 function sync(){
   mix();
   if(!ctx||!mixer)return;
   if(!enabled||muted){pause();return}
   if(!playing&&globalThis.Audio)recording()
 }
 function start(){
   if(muted)return;
   try{
     if(!ctx||ctx.state==='closed'){
       const AC=globalThis.AudioContext||globalThis.webkitAudioContext;
       if(!AC)return;
       ctx=new AC();mixer=connect(ctx);sync()
     }else if(needsGesture){
       needsGesture=false;sync()
     }
     if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{})
   }catch{
     // El juego sigue operativo sin Web Audio.
     stop()
   }
 }
 function stop(){
   if(!ctx)return;
   pause();unload();deck=null;failures=0;
   const old=ctx;
   mixer?.soft(mixer.master,0,.016);
   setTimeout(()=>{if(old.state!=='closed')old.close().catch(()=>{})},155);
   ctx=mixer=null
 }
 return {
   start,stop,mix,output,
   set onAdvance(fn){onAdvance=fn},
   get muted(){return muted},get enabled(){return enabled},
   mute(v){muted=!!v;sync()},
   music(v){enabled=!!v;if(enabled)failures=0;sync()},
   next(direction=1){return select((index+(direction<0?-1:1)+album.length)%album.length,true)},
   get title(){return album[index].title},
   get index(){return index},
   get count(){return album.length},
   fx(id){if(!muted&&ctx&&mixer&&ctx.state==='running')mixer.fx(id)}
 }
};
})();
