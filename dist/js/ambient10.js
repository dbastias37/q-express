// Q-Express. Partituras originales para sintetizador, sin muestras externas.
// Cada frase dura dos compases. Las ternas de la melodía indican pulso, nota
// MIDI y duración en pulsos. El registro grave, los acordes y el eco se tocan
// por separado. No se usa el reloj de misión, que cambia con la dificultad.
(()=>{
'use strict';
const album=[
 {
  title:'Sol de cordillera',bpm:48,beats:8,
  // Re mayor. El motivo sube desde fa sostenido y vuelve por la novena.
  chords:{
   D:[38,57,61,64,66], Bm:[35,54,57,62,64], G:[43,54,57,59,62],
   A:[45,52,59,62,64], Fm:[42,52,57,61,64], Em:[40,55,59,62,66],
   DF:[42,57,62,64,69], A6:[33,52,57,61,66]
  },
  path:'D Bm G A Fm G Em A6 D DF G A Bm Em A6 D',
  pad:[1,.26,.12,.035,.016],lead:[1,.18,.06,.018],
  lines:[
   [1,66,1.5, 2.75,69,1, 4,76,2, 6.5,74,1],
   [0,73,1.8, 2.5,69,3, 6,66,1.5],
   [1,67,2, 3.5,71,1, 5,69,2.5],
   [0,64,2.5, 4,66,.8, 5,64,.6, 6,62,1.5],
   [.5,69,2.5, 4,73,1.2, 5.5,76,2],
   [0,74,3, 3.5,71,1, 5,69,.9, 6.5,67,1.2],
   [0,66,1.6, 2,64,2.7, 5.5,59,1],
   [.75,61,3, 5.5,64,1, 6.5,66,.4, 7,69,.6],
   [0,73,1.5, 2,76,1.5, 4,78,2.5, 7,76,.8],
   [0,74,2.5, 3,69,2, 6,66,1.6],
   [0,67,2, 2.75,71,.5, 3.5,74,1, 5,78,.5, 5.75,76,.45, 6.5,74,1],
   [0,71,1, 1.5,69,2, 5,64,2.25],
   [1,66,1, 2.5,69,1, 4,74,2, 6.5,73,1],
   [0,71,3, 4,66,1.5, 6,64,1],
   [.5,61,1, 2,64,1.7, 4.25,69,2.75],
   [0,66,2, 2.5,64,1.1, 4,62,3.4]
  ],
  answer:[0,2,1,3,2],rhythm:[.5,2,3.25,4,6.5],color:1
 },
 {
  title:'Bruma del puerto',bpm:42,beats:6,
  // Mi menor. Frases que caen en tres tiempos y se abren en sol mayor.
  chords:{
   Em:[40,54,59,62,67], C:[36,55,59,62,64], G:[43,55,59,62,69],
   D:[38,54,57,62,64], Am:[33,52,55,59,60], GB:[35,55,59,62,67],
   B:[35,54,57,62,66], E4:[40,52,57,59,64]
  },
  path:'Em C G D Am Em C B G GB C D Am C B E4',
  pad:[1,.12,.20,.024,.04,.008],lead:[1,.05,.16,.024,.03],
  lines:[
   [.75,71,2, 3,67,1.2, 4.5,66,1],
   [0,64,3.4, 4.5,62,1.2],
   [0,59,1.5, 2,62,1, 3,67,2.5],
   [.5,66,1, 2,64,2.5],
   [.5,60,1.6, 2.5,64,1, 4,67,1.5],
   [0,71,2.8, 3,69,1, 4.5,67,1.2],
   [0,64,2, 3,62,.65, 4,60,1.3],
   [0,59,3.5, 4.5,62,.5, 5.25,66,.7],
   [0,67,1.2, 1.5,71,1.2, 3,74,2],
   [0,79,2, 2.5,78,.6, 3.5,74,1.2, 5,71,.8],
   [0,72,2.3, 3,71,1, 4.5,67,1.5],
   [.25,69,1.5, 2.25,66,1.25, 4,64,1.5],
   [0,60,1.4, 1.5,64,.6, 2.25,67,.6, 3,71,1.8],
   [0,67,2.2, 3,64,2.3],
   [0,62,1.5, 2,59,2.5, 5,62,.85],
   [0,64,3.75]
  ],
  answer:[0,1,3,2],rhythm:[0,1.5,3,4.5],color:.91
 },
 {
  title:'Reflejos en el vidrio',bpm:52,beats:8,
  // Fa lidio. Campanas de seno con una respuesta sincopada muy suave.
  chords:{
   F:[41,53,57,60,64], C:[36,55,59,64,67], G:[43,55,57,62,71],
   Am:[33,52,55,60,64], CE:[40,55,60,62,67], Dm:[38,53,57,60,64],
   F9:[41,55,57,60,64], C6:[36,55,57,62,64]
  },
  path:'F CE G Am Dm C F9 G F C Dm CE F9 G Am C6',
  pad:[1,.18,.042,.063,.019],lead:[1,.28,.021,.13,.015,.018],
  lines:[
   [.5,69,1, 1.75,72,1, 3,76,1.5, 5,71,2.2],
   [0,72,3, 4.5,67,1.5, 6.5,64,1],
   [0,62,1, 1.5,67,1.5, 3.5,71,1, 5,74,2.5],
   [0,72,1, 1.5,69,2, 4,67,.7, 5,64,2.5],
   [.5,65,1, 2,69,.75, 3,72,.6, 3.75,74,.55, 4.5,76,1.8],
   [0,79,1.5, 2,76,2.5, 5,74,.8, 6,72,1.8],
   [0,69,1.25, 2,67,2, 4.5,64,1.35, 6.5,65,1],
   [.25,62,3, 5.5,67,1.5],
   [0,69,1.5, 2,72,1, 3.5,76,1, 5,79,1.4, 7,76,.7],
   [0,74,1, 1.5,71,2.75, 5,67,2],
   [.5,65,1, 2,69,1, 3.5,72,1, 5,74,2.4],
   [0,72,1.5, 2,67,1.4, 4.75,64,2],
   [0,65,1.2, 1.5,67,.75, 2.5,69,1.25, 4,71,.6, 5,72,1.6],
   [0,74,2.6, 3.5,71,.7, 4.5,67,2.5],
   [0,69,2.4, 3,64,1.8, 5.25,60,1.75],
   [0,62,1.8, 2.2,64,1.8, 4.5,67,2.5]
  ],
  answer:[0,1,2,1,3,2],rhythm:[.5,1.25,2,3.75,5.5,6.5],color:1.07
 },
 {
  title:'Luces de regreso',bpm:44,beats:8,
  // La mayor. Un pedal se desplaza a la sexta y regresa sobre mi suspendido.
  chords:{
   A:[33,52,59,61,64], E:[40,52,56,59,66], D:[38,54,57,61,64],
   Fm:[42,52,57,61,68], AC:[37,52,57,59,64], Bm:[35,54,57,62,66],
   Es:[40,52,57,59,66], A6:[33,54,57,61,64]
  },
  path:'A E D AC Bm Fm D Es Fm AC D A Bm D Es A6',
  pad:[1,.33,.07,.019,.01],lead:[1,.13,.032,.01],
  lines:[
   [1.25,64,2.5, 4.25,61,1.5, 6.25,59,1.25],
   [0,56,2.5, 3.5,59,2.7],
   [.5,57,2, 3,61,1, 4.5,64,2.75],
   [0,69,2.75, 4,68,1, 5.5,64,2],
   [.5,66,2.7, 3.5,62,1, 5,61,1, 6.25,59,1.5],
   [0,57,3.5, 5,61,2],
   [0,62,1.8, 2.5,64,1.8, 5,66,2],
   [0,69,2.5, 3.5,64,3],
   [.5,73,1.5, 2.5,69,1.6, 5,68,1.5],
   [0,64,2, 3,61,1, 4.5,59,2],
   [0,57,1.2, 1.5,61,.65, 2.25,64,.6, 3,66,1.7, 5.25,69,2],
   [0,68,2, 2.5,64,3.5],
   [0,62,1.5, 2,61,1, 3.5,59,2, 6,54,1],
   [0,57,2.5, 3,61,1, 4.5,64,2],
   [0,66,1.75, 2.25,64,2, 5,59,2],
   [0,61,2.75, 3.5,57,3.75]
  ],
  answer:[1,0,2,3],rhythm:[0,2.25,4.5,5.75],color:.95
 }
];

function score(song){
 const notes=[],pulse=60/song.bpm;
 const add=(at,len,midi,tone,level,pan,attack,release,cents=0)=>{
   notes.push({at:at*pulse,len:len*pulse,midi,tone,level,pan,attack,release,cents})
 };
 song.path.split(' ').forEach((symbol,i)=>{
   const base=song.beats*i,[root,...chord]=song.chords[symbol],arc=Math.sin(Math.PI*i/15);
   // Dos osciladores levemente desafinados en las voces exteriores.
   add(base,song.beats-.18,root,'bass',.026,0,i?1.85:.6,2.9);
   chord.forEach((m,n)=>{
     const offset=[.18,0,.47,.28][n],pan=[-.39,.23,-.21,.46][n],pitch=n%2?2:-2;
     const level=[.012,.011,.009,.008][n]*(.85+.21*arc);
     add(base+offset,song.beats-offset-.25,m,'pad',level,pan,i?2+.22*n:1+.15*n,3.1,pitch);
     if(n===0||n===3)add(base+offset+.14,song.beats-offset-.44,m,'pad',level*.65,-pan,2.45,3.55,-pitch*1.9);
   });
   const line=song.lines[i];
   for(let j=0;j<line.length;j+=3){
     const [offset,m,l]=line.slice(j,j+3);
     const accent=1-.11*((j/3+i)%3),level=.029*accent*(m>=75?.77:1);
     add(base+offset,l,m,'lead',level,.14*Math.sin(i*1.4+j*.16),Math.min(l*.29,.38)/song.color,1.9);
   }
   // Una segunda línea aparece en las secciones centrales y se retira al resolver.
   if([3,5,6,8,9,10,12,13].includes(i)){
     song.answer.forEach((n,k)=>{
       const m=chord[n]+(chord[n]<61?12:0);
       add(base+song.rhythm[k],.46,m,'light',.0088-.001*(k%3),k%2?.44:-.44,.09,1.52);
     })
   }
 });
 return {duration:song.beats*song.lines.length*pulse,notes:notes.sort((a,b)=>a.at-b.at)}
}
const scores=album.map(score);

// Los buses de música y efectos no comparten reverberación ni controles de mezcla.
function connect(ctx){
 const gain=(to,v)=>{const g=ctx.createGain();g.gain.value=v;g.connect(to);return g};
 const master=gain(ctx.destination,1),music=gain(master,.91),effects=gain(master,1);
 const wave=amps=>ctx.createPeriodicWave(new Float32Array(amps.length+1),new Float32Array([0,...amps]));
 const palette=album.map(s=>({pad:wave(s.pad),lead:wave(s.lead)}));
 const timbres={bass:wave([1,.26,.08,.024]),light:wave([1,.17,.018,.08])};
 // Una única sala estéreo para todos los sintes. La respuesta sintética
 // tiene pre-retardo y pierde brillo en la cola. No hay archivos de audio.
 const reverb=ctx.createConvolver(),sr=ctx.sampleRate,impulse=ctx.createBuffer(2,Math.round(sr*3.4),sr);
 let seed=137;
 const noise=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1};
 for(let ch=0;ch<2;ch++){
   const v=impulse.getChannelData(ch);let a=0,b=0;
   for(let n=Math.floor(sr*.027);n<v.length;n++){
     const t=n/sr-.027;
     a+=.38*(noise()-a);b+=.32*(a-b);
     v[n]=(b+.16*(a-b))*Math.min(t*25,1)*Math.exp(-2.06*t)
   }
 }
 reverb.buffer=impulse;
 reverb.connect(gain(music,.44));
 const send=gain(music,.9);send.connect(reverb);
 const echo=ctx.createGain();
 for(let side of [-1,1]){
   const delay=ctx.createDelay(1),low=ctx.createBiquadFilter(),pan=ctx.createStereoPanner();
   delay.delayTime.value=side===1?.77:.51;
   low.type='lowpass';low.frequency.value=1480;low.Q.value=.48;pan.pan.value=side*.81;
   echo.connect(delay);delay.connect(low);low.connect(pan);
   pan.connect(gain(send,.19));low.connect(gain(delay,.24));
 }
 const now=()=>ctx.currentTime;
 const soft=(g,level,time)=>g.gain.setTargetAtTime(level,now(),time);
 // Un transporte por sección evita el corte brusco de las colas al cambiar de pista.
 function section(index){
   const normal=gain(send,1),lead=gain(normal,1),sources=new Set();
   lead.connect(echo);
   function play(n,when){
     const at=Math.max(now()+.012,when);
     const until=when+n.len;
     if(until<=at+.045)return;
     const osc=ctx.createOscillator(),pan=ctx.createStereoPanner(),env=gain(pan,0);
     const t=Math.min(n.attack,(until-at)*.75),grow=(until-at-t)*.44;
     const end=until+n.release;
     osc.setPeriodicWave(timbres[n.tone]||palette[index][n.tone]);
     osc.frequency.value=440*2**((n.midi-69)/12);
     osc.detune.setValueAtTime(n.cents,at);
     osc.detune.linearRampToValueAtTime(n.cents*.5,end);
     pan.pan.setValueAtTime(n.pan,at);
     pan.pan.linearRampToValueAtTime(n.pan*.78,end);
     osc.connect(env);pan.connect(n.tone==='lead'||n.tone==='light'?lead:normal);
     const a=env.gain;
     a.setValueAtTime(0,at);
     a.linearRampToValueAtTime(n.level*.48,at+t*.52);
     a.linearRampToValueAtTime(n.level,at+t);
     a.linearRampToValueAtTime(n.level*(n.tone==='lead'?.74:.84),at+t+grow);
     a.linearRampToValueAtTime(n.level*(n.tone==='lead'?.48:.72),until);
     a.exponentialRampToValueAtTime(.00001,end);
     a.linearRampToValueAtTime(0,end+.02);
     osc.onended=()=>{sources.delete(osc);osc.disconnect();env.disconnect();pan.disconnect()};
     sources.add(osc);osc.start(at);osc.stop(end+.025);
   }
   return {play,end(){
     soft(normal,0,.15);soft(lead,0,.15);
     for(const v of sources)v.stop(now()+1.3);
     setTimeout(()=>{normal.disconnect();lead.disconnect()},1550)
   }}
 }
 // Pequeños transitorios de carcasa, tecla, rebote y roce. La familia de
 // sonidos más frecuente se sintetiza una vez y se reutiliza a distinta altura.
 const cache=new Map(),last=new Map();let keyNo=0;
 function sample(id){
   if(cache.has(id))return cache.get(id);
   const times={type:.073,key:.118,step:.23,door:.51,paper:.35,open:.23,cash:.23};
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
     case 'key':
       hit(0,.038,2310,.18,.24);hit(.002,.074,478,.15,.55,-.24);hit(.067,.045,1510,.104,.25);break;
     case 'step':
       hit(0,.16,172,.18,.22,-.63);hit(.009,.105,640,.10);hit(.072,.157,1020,.054);break;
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
   const gap=id==='type'?.064:id==='step'?.175:.036;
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
   if(['type','key','step','door','open','cash','paper'].includes(id)){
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
 return {master,music,section,soft,fx}
}

QX.ambient10=function(){
 let ctx=null,mixer=null,part=null,timer=0,muted=false,enabled=true;
 let index=0,offset=0,epoch=0,cursor=0;
 function tick(){
   if(!ctx||!part||ctx.state==='closed')return;
   const t=ctx.currentTime;
   let score=scores[index];
   if(t>=epoch+score.duration){
     // La pestaña puede haberse suspendido durante más de una canción.
     do{
       epoch+=score.duration;index=(index+1)%scores.length;score=scores[index]
     }while(t>=epoch+score.duration);
     part.end();part=mixer.section(index);cursor=0
   }
   while(cursor<score.notes.length&&score.notes[cursor].at+epoch<t+2.3){
     const n=score.notes[cursor++];
     part.play(n,epoch+n.at)
   }
 }
 function pause(){
   clearInterval(timer);timer=0;
   if(!part)return;
   offset=Math.max(0,ctx.currentTime-epoch);
   part.end();part=null
 }
 function sync(){
   if(!ctx||!mixer)return;
   const musicOn=enabled&&!muted;
   mixer.soft(mixer.master,muted?0:1,.018);
   mixer.soft(mixer.music,musicOn?.91:0,.09);
   if(!musicOn){pause();return}
   if(!part){
     part=mixer.section(index);
     epoch=ctx.currentTime+.03-offset;cursor=0;
     tick();timer=setInterval(tick,300)
   }
 }
 function start(){
   if(muted)return;
   try{
     if(!ctx||ctx.state==='closed'){
       const AC=globalThis.AudioContext||globalThis.webkitAudioContext;
       if(!AC)return;
       ctx=new AC();mixer=connect(ctx);sync()
     }
     if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{})
   }catch{
     // Sin Web Audio se mantiene operativo el juego.
     clearInterval(timer);timer=0;part=null;
     if(ctx&&ctx.state!=='closed')ctx.close?.()?.catch?.(()=>{});
     mixer=ctx=null
   }
 }
 function stop(){
   if(!ctx)return;
   pause();
   const old=ctx;
   mixer?.soft(mixer.master,0,.016);
   setTimeout(()=>{if(old.state!=='closed')old.close().catch(()=>{})},155);
   ctx=mixer=null;offset=0
 }
 return {
   start,stop,
   mute(v){muted=!!v;sync()},
   music(v){enabled=!!v;sync()},
   next(){pause();offset=0;index=(index+1)%album.length;sync();return album[index].title},
   get title(){return album[index].title},
   get index(){return index},
   fx(id){if(!muted&&ctx&&mixer&&ctx.state==='running')mixer.fx(id)}
 }
};
})();
