// Q-Express. Grabaciones OGG y partituras originales para sintetizador.
// Cada grabación declara su sonoridad integrada en LUFS, su duración y el
// comienzo de la cola de silencio. Los tiempos pertenecen a esa exportación.
// Cada frase dura dos compases. Las ternas de la melodía indican pulso, nota
// MIDI y duración en pulsos. El registro grave, los acordes y el eco se tocan
// por separado. No se usa el reloj de misión, que cambia con la dificultad.
(()=>{
'use strict';
const album=[
 {
  title:'Sol de cordillera',bpm:48,beats:8,
  ogg:{file:'sol.ogg',lufs:-10.3,duration:172.201,end:166.3},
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
  ogg:{file:'bruma.ogg',lufs:-15.9,duration:131.51,end:126.5},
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
  ogg:{file:'reflejos.ogg',lufs:-17.9,duration:173.138,end:166.6},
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
  ogg:{file:'luces.ogg',lufs:-19,duration:173.424,end:166.9},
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

// Rutas de reparto. Cada frase abarca dos compases. Los tiempos están en negras,
// también en 6/8 y 12/8. Cada acorde contiene el bajo seguido de cuatro voces.
// En bass se indican semitonos sobre el bajo. En figures, 1–4 son las voces
// del acorde y 5–8 son las mismas una octava arriba. lines y reply usan notas MIDI.
function partituraRuta(s){
 const notes=[],pulse=60/s.bpm;
 const put=(at,len,midi,tone,level,pan,attack,release)=>{
   notes.push({at:at*pulse,len:len*pulse,midi,tone,level,pan,attack,release,cents:0})
 };
 const path=s.path.split(' ');
 path.forEach((symbol,i)=>{
   const base=i*s.beats,c=s.chords[symbol],mode=Number(s.form[i]);
   // 0 deja la melodía sobre el colchón. 1 añade el bajo rítmico.
   // 2 y 3 incorporan el arpegio, primero con sordina y luego abierto.
   const swell=[.82,.91,1,1.06][mode];
   function play(seq,fn){
     for(let j=0;j<seq.length;j+=3)fn(base+seq[j],seq[j+1],seq[j+2],j/3)
   }
   const bass=mode?s.bass[i%s.bass.length]:[0,0,s.beats-.3];
   play(bass,(at,step,len,k)=>put(at,len,c[0]+step,'bass',
     (k?.019:.025)*swell,0,mode?s.attack[0]:.63,mode?.73:1.75));
   c.slice(1).forEach((m,k)=>{
     const offset=s.spread*[0,2,1,3][k];
     put(base+offset,s.beats-offset-.25,m,'pad',[.013,.012,.011,.009][k]*swell,
       [-.45,.28,-.26,.48][k],s.attack[1],2.35)
   });
   if(mode>=2){
     play(s.figures[i%s.figures.length],(at,n,len,k)=>{
       const pitch=c[1+(n-1)%4]+(n>4?12:0);
       put(at,len,pitch,'light',s.pluck*(mode===2?.72:1)*[1,.76,.84,.68][k%4],
         (k+i)%2?.36:-.36,s.attack[2],s.tail)
     })
   }
   play(s.lines[i],(at,m,len,k)=>{
     const v=.030*(m>75?.79:1)*(len<.5?.8:1)*[1,.85,.94,.77][k%4];
     put(at,len,m,'lead',v,.1,Math.min(s.attack[3],len*pulse*.35),s.tail+.48)
   });
   if(s.reply[i])play(s.reply[i],(at,m,len,k)=>{
     put(at,len,m,'reply',k%2?.012:.015,-.23,s.attack[4],1.24)
   })
 });
 return {duration:path.length*s.beats*pulse,notes:notes.sort((a,b)=>a.at-b.at)}
}
const rutas=[
 {
  // Sol mayor, 4/4. Un anticipo en el bajo contesta a las teclas.
  title:'Primer reparto',bpm:76,beats:8,
  ogg:{file:'primer.ogg',lufs:-19.2,duration:172.578,end:166.4},
  chords:{
   G:[43,54,57,59,62],Bm:[35,54,57,62,66],C:[36,55,59,62,64],D:[38,54,57,60,64],
   Em:[40,55,59,62,66],Am:[33,55,59,60,64],GB:[35,55,57,62,67],G6:[43,52,57,59,62]
  },
  path:'G Bm C D Em C Am D C GB Am Bm Em C D G6',form:'1233212313233320',
  pad:[1,.21,.09,.025],lead:[1,.23,.11,.02,.08,.02],light:[1,.13,.025,.18,.02],
  attack:[.065,.84,.016,.052,.29],pluck:.014,tail:.83,spread:.09,
  bass:[[0,0,2.2,3.5,12,.43,4,7,1.4,6.5,0,1.2],[0,0,2.6,3,7,.66,4.5,12,1,6,7,1.45]],
  figures:[[.5,2,.4,1.5,3,.6,3,4,.36,4.5,5,.6,6,3,.52,7.5,2,.4],
           [.5,1,.55,2,3,.4,2.5,4,.48,4.5,2,.5,5.5,3,.65,7,4,.6]],
  lines:[
   [.5,71,.68,1.5,74,.43,2,76,1.26,4.5,74,.6,5.5,71,.7,6.5,69,.98],
   [0,66,1.48,2,69,.5,2.75,71,1,4,74,2.15,7,69,.6],
   [.5,67,.66,1.5,71,.41,2,72,1.3,4.5,76,.75,5.5,74,.65,6.5,71,1.18],
   [0,69,1.2,1.5,66,.6,2.5,64,1.32,4,66,.75,5,69,1.66],
   [0,67,1.3,1.5,71,.4,2,74,1.86,4.5,76,.6,5.5,78,.41,6,79,1.42],
   [.5,76,1.22,2,74,.56,3,72,1.77,6,67,1.34],
   [.5,64,.67,1.5,67,.4,2,71,1.45,4,69,1.1,5.5,64,.6,6.5,60,1],
   [0,62,2,3.5,66,.39,4,69,.68,5,72,1.4,7,74,.8],
   [0,76,2.4,3,74,.65,4,71,1.45,6,72,.8],
   [.5,74,1.15,2,71,.71,3.5,69,1.2,5,67,1.6],
   [0,69,.96,1.5,72,.36,2,76,1.79,4.5,79,1.2,6,76,1.6],
   [0,78,1.7,2.5,74,.48,3,71,1.35,5.5,66,.67,6.5,69,1.27],
   [.5,71,.67,1.5,74,.42,2,76,1.28,4.5,79,.75,5.5,78,.72,6.5,76,1.27],
   [0,74,1.47,2,72,.61,3,71,1.92,5.5,67,.65,6.5,64,1],
   [0,66,.65,1,69,.7,2,72,1.32,4,74,1.32,5.5,69,.53,6.5,66,.94],
   [0,67,1.6,2,71,.73,3,69,1,4.5,67,3]
  ],
  reply:{3:[5.5,54,.85,6.5,57,.54,7.25,60,.55],5:[3.5,60,1.5,5.5,59,.8,6.5,55,1.3],
    8:[1,60,1.4,3,64,1,4.5,67,2.5],9:[0,62,2.3,3,59,.9,5,55,2.3],15:[1.5,62,1,3,59,1.25,4.5,55,2.7]}
 },
 {
  // Do menor, 6/8. Gotas agudas en dos grupos de tres corcheas.
  title:'Lluvia en los aleros',bpm:54,beats:6,
  ogg:{file:'lluvia.ogg',lufs:-18.2,duration:134.74,end:127},
  chords:{
   Cm:[36,55,58,62,63],Ab:[32,51,55,58,60],Eb:[39,55,58,62,65],
   Bb:[34,53,58,60,62],Fm:[41,51,55,56,60],G:[31,53,55,59,62],EbG:[43,51,58,62,63]
  },
  path:'Cm Ab Eb Bb Fm Cm Ab G Eb EbG Ab Fm Cm Bb G Cm',form:'0223012313322200',
  pad:[1,.12,.16,.042],lead:[1,.102,.17,.02,.008],light:[1,.01,.08,.004,.12,.017,.04],
  attack:[.49,1.2,.014,.33,.45],pluck:.0115,tail:1.31,spread:.17,
  bass:[[0,0,2.7,3,7,2.5],[0,0,3.85,4.5,12,1.24]],
  figures:[[0,8,.33,1,6,.3,1.5,5,.32,2,3,.48,3,7,.37,4,4,.47,5.5,2,.3],
           [.5,6,.41,1.5,8,.39,2.5,7,.35,3.5,5,.36,4.5,3,.55]],
  lines:[
   [0,67,1.35,1.5,63,.88,2.5,62,.4,3,60,2.4],
   [.5,58,.8,1.5,60,1.1,3,63,1.44,5,67,.77],
   [0,70,1.36,1.5,67,.86,2.5,65,.38,3,63,2.29],
   [0,62,1.65,2,60,.77,3,58,2.31],
   [0,56,1.18,1.5,60,.94,2.5,63,.42,3,67,1.8],
   [.5,63,1,1.75,62,.62,3,60,2.4],
   [0,63,.94,1,67,.41,1.5,72,1.2,3,70,1.2,4.5,68,1.1],
   [0,67,2.12,2.5,65,.48,3,62,1.3,4.5,59,1.32],
   [0,63,1.1,1.5,67,1,3,70,1.2,4.5,74,1.04],
   [0,75,2.47,3,74,.83,4,70,.43,4.5,67,1.18],
   [0,72,1.3,1.5,70,.88,2.5,68,.45,3,67,2.43],
   [0,65,1.9,2.5,63,.4,3,60,1,4.5,56,1],
   [0,67,1.35,1.5,63,.88,2.5,62,.4,3,60,1.38,5,63,.63],
   [0,65,1.28,1.5,62,.91,2.5,60,.38,3,58,2.3],
   [0,59,1.37,1.5,62,.92,3,65,1.3,4.5,62,1.1],
   [0,63,1.3,1.5,62,.87,3,60,2.77]
  ],
  reply:{1:[1.5,72,1.2,3,70,1.1,4.5,68,1.15],4:[3,72,1.2,4.5,68,1.2],
    5:[0,67,2.45,3,63,1.2,4.5,62,1.03],10:[.5,60,2.1,3,58,1.18,4.5,56,1.02],
    14:[0,67,2,3,71,1,4.5,74,1.05]}
 },
 {
  // La dórico, 4/4. Frases cortas de lengüeta sobre un bajo sincopado.
  title:'La vuelta de la micro',bpm:88,beats:8,
  chords:{
   Am:[33,55,59,60,64],D:[38,54,57,60,64],Em:[40,55,59,62,66],G:[43,53,57,59,62],
   C:[36,55,59,62,64],F:[41,53,57,60,64],E:[40,52,56,59,62],A6:[33,54,60,64,71]
  },
  path:'Am D Am D Em D C E Am G F E Am D Em A6',form:'1332313201233331',
  pad:[1,.16,.07,.034],lead:[1,.07,.34,.018,.11,.02],light:[1,.41,.15,.06,.03],
  attack:[.03,.57,.022,.07,.09],pluck:.014,tail:.47,spread:.04,
  bass:[[0,0,.9,1.5,12,.47,2.75,7,.41,3.5,0,1.21,5,7,.47,6.5,12,.4,7.25,7,.38],
        [0,0,1.37,1.75,7,.41,2.5,12,.82,4,0,.89,5.5,7,.46,6.75,0,.96]],
  figures:[[.75,3,.29,1.5,4,.31,2.5,3,.45,3.75,2,.42,5.5,4,.32,6.25,3,.38,7.5,1,.36],
           [.5,4,.42,1.75,2,.33,2.5,1,.31,4.75,3,.3,5.5,4,.39,7,2,.4]],
  lines:[
   [.75,64,.53,1.5,67,.39,2,69,1,3.5,72,.44,4.25,71,.77,5.5,67,.46,6.5,64,.94],
   [.5,66,.69,1.5,69,1.19,3,64,.33,3.75,62,1.38,6.5,60,.91],
   [.75,64,.56,1.5,67,.38,2,69,1,3.5,72,.45,4.25,76,1.19,6,74,.43,6.75,72,.72],
   [0,69,1.68,2.5,66,.69,3.5,64,.37,4,62,1.83],
   [.5,67,.63,1.5,71,.43,2,74,.85,3.5,76,.54,4.5,71,1.44,6.75,67,.75],
   [0,66,.77,1,64,.41,1.75,62,.84,3,60,.77,4.5,64,1,6,69,1.28],
   [0,67,1.4,1.75,71,.39,2.5,72,1.1,4.5,67,1.1,6,64,1.2],
   [0,62,.71,1.5,59,.44,2.25,56,.72,3.5,59,1.5,6.5,64,1.02],
   [0,72,1.39,2,71,.89,3.5,69,2.8],
   [.5,67,1.03,2,65,.64,3,62,1.75,5.5,59,.73,6.5,62,.88],
   [0,60,1,1.5,65,.42,2.25,69,.73,3.5,72,.69,4.5,76,1.26,6.5,72,.9],
   [.5,71,.7,1.5,68,.41,2,64,.87,3.5,68,.45,4,71,1.25,5.75,74,.43,6.5,71,.98],
   [.75,76,.58,1.5,79,.38,2,81,1,3.5,76,.43,4.25,72,.73,5.5,71,.42,6.5,69,1.01],
   [.5,69,.79,1.5,66,1.18,3,64,.33,3.75,62,1.31,6.5,60,.94],
   [.5,59,.73,1.5,62,.42,2,64,.97,3.5,67,.5,4.5,71,1.21,6.5,67,.9],
   [0,69,1.75,2.5,72,.56,3.5,71,.41,4,69,2.6]
  ],
  reply:{1:[3.75,54,.55,4.5,57,.43,5.25,60,.41,6,62,.63],3:[4.75,69,.41,5.5,72,.39,6,71,.54,7,69,.62],
    6:[5,55,.7,6,59,.65,7,60,.42],8:[3.75,52,.75,5,55,.41,5.5,57,.72,7,60,.63],
    13:[3.75,54,.55,4.5,57,.43,5.25,60,.41,6,62,.63],15:[4.5,64,1,6,60,.78,7,57,.78]}
 },
 {
  // Si bemol mayor, 3/4. Vals con un silbido largo y respuestas en terceras.
  title:'Postales de Chiloé',bpm:58,beats:6,
  chords:{
   Bb:[34,53,57,60,62],Dm:[38,53,57,60,65],Eb:[39,55,58,62,65],F:[41,53,57,60,63],
   Gm:[43,53,57,58,62],Cm:[36,51,55,58,62],BbD:[38,53,58,60,65],B6:[34,55,58,60,62]
  },
  path:'Bb Dm Eb F Gm Dm Cm F Eb BbD Cm Gm Eb Cm F B6',form:'1223212302333230',
  pad:[1,.36,.14,.061,.018],lead:[1,.08,.021,.011],light:[1,.29,.16,.07,.05,.024],
  attack:[.14,1.07,.024,.18,.24],pluck:.014,tail:.88,spread:.08,
  bass:[[0,0,2.37,3,7,2.58],[0,0,2.52,3,12,2.08,5.5,7,.4]],
  figures:[[1,2,.77,1,4,.68,2,1,.63,2,3,.61,4,2,.76,4,4,.7,5,1,.65,5,3,.6],
           [1,1,.68,1,3,.67,2,2,.59,2,4,.62,4,1,.63,4,3,.71,5,2,.67,5,4,.67]],
  lines:[
   [0,65,.8,1,70,1.72,3,74,1.39,4.5,72,.45,5,70,.8],
   [0,69,1.95,2,65,.82,3,62,2.55],
   [0,63,.8,1,67,1.72,3,70,1.39,4.5,69,.44,5,67,.84],
   [0,65,1.68,2,63,.67,3,60,1.1,4.5,65,1.15],
   [0,67,1.76,2,69,.81,3,70,.77,4,74,1.63],
   [0,77,1.74,2,76,.53,3,74,1.4,4.5,72,.47,5,69,.8],
   [0,70,.8,1,67,1.68,3,63,1.3,4.5,62,.42,5,60,.81],
   [0,57,1.2,1.5,60,.41,2,63,.81,3,65,2.31],
   [0,67,2.56,3,70,1.72,5,74,.7],
   [0,72,1.46,1.5,70,.43,2,65,.75,3,62,2.19],
   [0,63,1.73,2,65,.74,3,67,.75,4,70,1.7],
   [0,69,1.29,1.5,67,.39,2,62,.72,3,58,2.34],
   [0,67,.8,1,70,1.7,3,75,1.36,4.5,74,.46,5,70,.78],
   [0,72,1.74,2,70,.77,3,67,1.11,4.5,63,1.16],
   [0,65,.87,1,69,1.58,3,72,1.38,4.5,69,.35,5,65,.78],
   [0,62,1.46,1.5,65,1.24,3,70,2.8]
  ],
  reply:{2:[0,60,.76,1,63,1.7,3,67,1.2,4.5,65,.42,5,63,.75],
    3:[0,60,1.73,2,57,.66,3,53,1.9],8:[1,58,.7,2,62,.8,3,63,2.6],9:[0,65,1.65,2,62,.77,3,58,2.33],
    12:[0,63,.83,1,67,1.69,3,70,1.3,4.5,70,.33,5,67,.75],15:[0,58,1.32,1.5,62,1.2,3,65,2.46]}
 },
 {
  // Fa sostenido menor, 5/4. El motivo deja respirar el grupo de dos.
  title:'Cinco para las seis',bpm:74,beats:10,
  chords:{
   Fm:[42,52,57,61,68],D:[38,54,57,61,64],A:[33,52,59,61,64],E:[40,54,56,59,64],
   Bm:[35,54,57,61,62],Cs:[37,56,59,61,66],C:[37,53,56,59,61],AM:[45,52,56,61,66]
  },
  path:'Fm D A E Bm D Cs C Fm AM E Bm D A C Fm',form:'2133223101233321',
  pad:[1,.19,.04,.07,.014],lead:[1,.45,.08,.11,.01],light:[1,.064,.022,.015,.26,.005,.015],
  attack:[.067,1.1,.012,.116,.36],pluck:.0123,tail:.61,spread:.11,
  bass:[[0,0,2.68,3,7,1.2,5,12,1.8,7,7,.67,8,0,1.68],
        [0,0,1.84,2,7,.73,3,12,1.25,5,0,2.8,8,7,1.72]],
  figures:[[0,2,.3,1,3,.28,2,4,.32,3.5,3,.4,4.5,1,.32,5,2,.3,6,3,.33,7,4,.38,8.5,5,.5],
           [0,1,.34,1,2,.36,2,3,.28,3.5,6,.42,4.5,5,.35,5,4,.35,6,3,.38,7,2,.31,8.5,1,.44]],
  lines:[
   [0,66,1.3,1.5,69,.78,2.5,68,.42,3,64,1.3,5,61,2.4,8,64,1.31],
   [0,66,1.3,1.5,69,.78,2.5,68,.43,3,64,1.28,5,62,2.48,8,61,1.4],
   [0,59,.68,1,61,.63,2,64,.75,3,69,1.39,5,73,1.78,7,71,.8,8,69,1.59],
   [0,68,2.3,3,66,1.25,5,64,3.15],
   [.5,62,1,2,66,.84,3,71,1.58,5,73,1.31,6.5,74,.9,8,73,1.67],
   [0,69,1.36,1.5,66,.98,3,64,1.66,5,62,1.92,7.5,61,.42,8,62,1.49],
   [0,61,2.43,3,66,1.21,5,68,1.7,7,71,.73,8,73,1.57],
   [0,71,1.78,2,68,.82,3,65,1.62,5,61,3.64],
   [0,57,2.22,3,61,1.34,5,66,3.35],
   [0,64,1.28,1.5,61,1.25,3,59,1.32,5,57,2.6,8,61,1.3],
   [0,64,.68,1,66,.69,2,68,.77,3,71,1.37,5,76,1.81,7,73,.68,8,71,1.52],
   [0,74,1.3,1.5,73,.83,2.5,71,.44,3,69,1.27,5,66,2.9,8,62,1.31],
   [0,66,1.31,1.5,69,.78,2.5,68,.44,3,64,1.25,5,74,1.36,6.5,73,1,8,69,1.58],
   [0,68,.71,1,69,.61,2,73,.78,3,76,1.38,5,73,2.1,8,69,1.34],
   [0,68,1.3,1.5,71,.8,2.5,68,.41,3,65,1.37,5,61,2.52,8,65,1.5],
   [0,66,2.4,3,61,1.2,5,57,1.5,7,56,.69,8,54,1.6]
  ],
  reply:{3:[4,56,1.59,6,59,.81,7,64,1.56,9,61,.58],6:[0,56,2.52,3,59,1.38,5,61,3.45],
    8:[3,69,1.3,5,73,1.61,7,71,.61,8,68,1.61],9:[0,69,2.5,3,64,1.29,5,61,2.44],
    12:[5,62,1.4,6.5,61,1.15,8,57,1.32],14:[5,68,1.52,7,71,.8,8,68,1.46]}
 },
 {
  // Mi mayor, 4/4. Guitarra a contratiempo y notas largas sobre el quinto grado.
  title:'La plaza a mediodía',bpm:64,beats:8,
  chords:{
   E:[40,56,59,63,66],Cm:[37,52,56,59,63],Fm:[42,52,56,57,61],B:[35,54,57,61,63],
   A:[33,52,56,59,61],Gm:[44,54,59,63,66],Am:[33,52,55,60,64],E6:[40,56,59,61,66]
  },
  path:'E Cm Fm B E Gm A Am Cm Gm Fm B A Am B E6',form:'2323332012313331',
  pad:[1,.24,.07,.023,.022],lead:[1,.32,.014,.025],light:[1,.54,.22,.11,.04,.03,.009],
  attack:[.112,1.45,.013,.218,.14],pluck:.012,tail:.68,spread:.054,
  bass:[[0,0,1.38,1.75,0,.19,2,7,1.55,4,0,1.63,6,7,1.48],
        [0,0,1.77,2,7,1.51,3.75,7,.22,4,12,1.37,6,7,1.41]],
  figures:[[0,2,.49,0,4,.55,1.5,1,.31,1.5,3,.35,3,2,.73,3,4,.67,4.5,1,.54,4.5,3,.59,6,2,.55,6,4,.52,7.5,3,.36],
           [.5,1,.5,.5,3,.53,2,2,.65,2,4,.62,3.5,1,.4,3.5,3,.49,5,2,.8,5,4,.76,6.5,1,.7,6.5,3,.69]],
  lines:[
   [1.5,71,.85,2.5,68,.44,3,66,1.56,5.5,64,.7,6.5,63,.98],
   [0,64,1.9,2.5,68,.55,3.5,71,1.31,5,73,1.83],
   [.5,69,.77,1.5,68,.89,3,66,1.5,5.5,64,.8,6.5,61,.89],
   [0,63,1.35,1.5,66,.6,2.5,69,1.4,4.5,68,.87,5.5,66,1.58],
   [0,64,2.2,2.5,66,.41,3,68,1.3,5.5,71,.71,6.5,75,1.12],
   [0,73,.95,1.5,71,1.58,3.5,68,.96,5,66,1.91],
   [.5,64,.88,1.5,68,1.28,3,69,1.43,5,71,.36,5.5,73,1.73],
   [0,72,2.51,3,69,1.74,5.5,67,1.98],
   [0,68,3,4,64,.83,5,63,1.31,6.5,61,1.13],
   [.5,59,.65,1.5,63,1.21,3,66,1.77,5.5,68,1.29],
   [0,69,.92,1.5,73,1.14,3,76,1.32,4.5,73,.98,6,69,1.65],
   [.5,66,1.2,2,63,.52,3,59,1.57,5,63,.74,6,66,1.42],
   [1.5,71,.88,2.5,68,.44,3,64,1.65,5.5,69,.7,6.5,73,1.02],
   [0,72,1.66,2,71,.7,3,69,1.27,4.5,67,.81,6,64,1.32],
   [.5,63,.79,1.5,66,.75,2.5,69,1.21,4,71,1.43,5.5,68,.49,6.5,66,1.13],
   [0,64,2.18,2.5,63,.43,3,61,1.32,4.5,59,2.99]
  ],
  reply:{1:[5.5,56,.85,6.5,59,.55,7.25,61,.55],5:[4,59,.87,5,56,.96,6.5,54,1.06],
    7:[1.5,60,1.15,3,57,1.3,5,55,1.17,6.5,52,1.11],9:[3,71,1.45,4.5,70,.83,6,66,1.6],
    11:[4.5,71,.64,5.5,69,.68,6.5,66,1.1],15:[.5,56,2.1,3,54,1.2,4.5,52,2.99]}
 },
 {
  // Do mixolidio, 4/4. El arpegio acentúa 3 + 3 + 2 corcheas y cambia de dirección.
  title:'Cinta transportadora',bpm:96,beats:8,
  chords:{
   C:[36,55,58,62,64],Bb:[34,53,57,60,62],F:[41,53,57,60,67],Gm:[43,53,57,58,62],
   Dm:[38,53,57,60,64],Am:[33,52,55,60,64],Cs:[36,53,55,58,62],C6:[36,55,57,62,64]
  },
  path:'C Bb F C Dm Gm Bb Cs Am Bb Gm F C Bb F C6',form:'2333223301233332',
  pad:[1,.13,.08,.035],lead:[1,.18,.24,.05,.09],light:[1,.25,.08,.095,.013,.022,.023],
  attack:[.028,.51,.009,.063,.16],pluck:.0134,tail:.4,spread:.02,
  bass:[[0,0,.83,1.5,7,.69,3,12,.65,4,0,.84,5.5,7,.73,7,12,.62],
        [0,0,1.02,1.5,7,.42,2.5,12,.33,3,7,.56,4,0,.91,5.5,12,.58,7,7,.61]],
  figures:[[0,1,.23,.5,2,.23,1,3,.23,1.5,5,.36,2,4,.23,2.5,3,.22,3,6,.39,3.5,4,.18,
            4,1,.23,4.5,2,.23,5,3,.23,5.5,5,.36,6,4,.23,6.5,3,.22,7,6,.39,7.5,4,.17],
           [0,4,.24,.5,3,.22,1,2,.23,1.5,1,.33,2,2,.24,2.5,3,.2,3,5,.35,3.5,4,.19,
            4,6,.22,4.5,5,.23,5,4,.22,5.5,3,.36,6,2,.21,6.5,1,.2,7,4,.45]],
  lines:[
   [0,64,.82,1.5,67,.82,3,70,.44,3.5,72,1.68,6,67,1.21],
   [0,65,.77,1.5,62,.84,3,60,.41,3.5,58,1.67,6.5,62,.96],
   [0,60,.85,1.5,65,.8,3,69,.45,3.5,72,1.67,6,74,1.21],
   [0,76,1.25,1.5,72,1.2,3,70,.68,4,67,2.56],
   [.5,65,.72,1.5,64,.7,2.5,62,1,4,65,1.26,5.5,69,1.05,7,72,.67],
   [0,70,.77,1,69,.81,2,67,1.58,4.5,65,.79,5.5,62,1.66],
   [0,65,.82,1.5,70,.8,3,74,.44,3.5,77,1.62,6,72,1.42],
   [0,74,1.14,1.5,72,1.05,3,70,.73,4,67,1.41,5.5,65,1.82],
   [0,64,2.57,3,60,.68,4,57,3.14],
   [0,58,.75,1.5,60,.82,3,62,.76,4,65,2.13,7,69,.65],
   [0,70,1.19,1.5,67,1.04,3,65,.74,4,62,1.15,5.5,65,.76,7,67,.73],
   [0,69,1.22,1.5,72,1.02,3,74,.7,4,77,1.3,5.5,74,.76,7,72,.76],
   [0,76,.82,1.5,79,.82,3,82,.44,3.5,79,1.67,6,76,1.22],
   [0,77,.74,1.5,74,.83,3,72,.4,3.5,70,1.65,6.5,65,1.21],
   [0,69,.82,1.5,72,.89,3,74,.46,3.5,77,1.6,6,74,1.39],
   [0,76,1.25,1.5,72,1.21,3,67,.73,4,64,1.27,5.5,62,.83,7,60,.84]
  ],
  reply:{0:[4,52,.7,5.5,55,.85,7,58,.62],2:[4,53,.72,5.5,57,.8,7,60,.64],
    8:[2,72,.84,3.5,69,.83,5,67,1.03,6.5,64,.82],9:[4,53,.75,5.5,58,.84,7,62,.65],
    12:[4,64,.7,5.5,67,.85,7,70,.62],14:[4,65,.74,5.5,69,.81,7,72,.63]}
 },
 {
  // Mi bemol mayor, 4/4. Pedales largos y dos líneas que se cruzan en el centro.
  title:'Nieve en la ventana',bpm:46,beats:8,
  chords:{
   Eb:[39,55,58,62,65],Bb:[34,53,58,60,62],Cm:[36,55,58,62,63],Ab:[32,51,55,58,60],
   Fm:[41,51,55,56,60],Gm:[43,53,57,58,62],Bs:[34,53,56,60,63],E6:[39,55,58,60,65]
  },
  path:'Eb Bb Cm Ab Eb Fm Ab Bs Gm Cm Fm Bb Ab Cm Bs E6',form:'0012022313320220',
  pad:[1,.16,.023,.012,.028],lead:[1,.035,.011,.08,.014,.01],light:[1,.031,.12,.014,.023,.043],
  attack:[.94,1.97,.28,.56,.71],pluck:.0104,tail:1.93,spread:.28,
  bass:[[0,0,7.53],[0,0,5.52,6,12,1.69]],
  figures:[[1,5,1.48,3.25,7,1.12,5.5,8,1.66],[.25,6,1.55,2.75,5,1.46,6,4,1.36]],
  lines:[
   [1,70,3.39,5,74,2.57],
   [.5,72,1.55,2.5,70,1.68,5,65,2.68],
   [0,67,2.35,3,63,3.08,6.75,62,.89],
   [0,60,3.8,5,58,2.12],
   [.75,62,2.93,4,65,1.63,6,67,1.53],
   [0,68,2.55,3,67,1.65,5,63,2.45],
   [1,60,1.57,3,63,1.33,4.5,67,2.99],
   [0,65,1.88,2.5,63,1.13,4,60,3.41],
   [0,58,2.92,3.75,62,1.9,6,65,1.5],
   [0,67,1.5,2,70,2.28,5,72,2.63],
   [0,75,3.05,3.5,72,1.04,5,68,2.62],
   [.5,70,2.6,3.5,65,1.3,5,62,2.2],
   [1,70,3.39,5,75,2.5],
   [0,74,1.73,2.5,72,1.69,5,67,2.67],
   [0,68,1.45,2,65,2.05,4.5,63,1.28,6,62,1.49],
   [0,63,3.52,4.5,58,1.37,6,55,1.76]
  ],
  reply:{3:[1,67,1.72,3,63,2.42,6,60,1.5],6:[0,72,2.79,3.5,70,1.55,5.5,68,1.82],
    8:[0,74,1.79,2.5,70,2.04,5.5,67,2.17],9:[0,63,2,2.5,60,1.76,5,58,2.22],
    10:[0,56,2.81,3.5,60,1.5,5.5,63,1.82],13:[1,63,2.41,4,62,1.41,6,60,1.53],15:[0,70,2.21,3,67,2.37,6,63,1.66]}
 },
 {
  // Re menor, 12/8. Arpegio de seis corcheas y una voz grave a modo de eco.
  title:'Cruce de andenes',bpm:90,beats:12,
  chords:{
   Dm:[38,53,57,60,64],Bb:[34,53,57,60,62],F:[41,53,57,60,64],C:[36,52,55,60,62],
   Gm:[43,53,57,58,62],A:[33,52,55,58,61],Am:[33,52,55,60,64],D9:[38,53,57,62,64]
  },
  path:'Dm Bb F C Gm Dm Bb A F Am Bb C Gm Bb A D9',form:'1223223302323331',
  pad:[1,.32,.17,.09,.029,.018],lead:[1,.18,.22,.08,.06,.015,.008],light:[1,.36,.11,.07,.035],
  attack:[.19,1.39,.027,.3,.39],pluck:.011,tail:1.06,spread:.13,
  bass:[[0,0,2.45,3,7,2.53,6,12,2.54,9,7,2.56],[0,0,4.32,4.5,7,1.19,6,0,2.54,9,12,2.38]],
  figures:[[0,1,.49,.5,2,.42,1,3,.33,1.5,4,.59,2.5,3,.33,3,2,.42,3.5,3,.42,4,4,.4,4.5,5,.86,
            6,3,.42,6.5,4,.44,7,5,.42,7.5,6,.57,8.5,5,.39,9,4,.46,9.5,3,.4,10,2,.37,10.5,1,.85],
           [0,1,.4,.5,2,.4,1,4,.42,1.5,3,.63,2.5,1,.43,3,2,.4,3.5,3,.4,4,5,.39,4.5,4,.77,
            6,4,.4,6.5,3,.42,7,2,.41,7.5,1,.71,8.5,3,.43,9,2,.41,9.5,3,.4,10,4,.44,10.5,5,.88]],
  lines:[
   [0,62,2.34,2.5,64,.44,3,65,1.34,4.5,69,2.27,7.5,67,1.1,9,65,2.59],
   [0,62,1.35,1.5,60,.92,3,58,2.37,6,62,2.09,8.5,65,.37,9,69,2.48],
   [0,72,2.32,2.5,74,.41,3,76,1.28,4.5,77,2.5,7.5,76,1.06,9,72,2.45],
   [0,67,2.07,2.5,64,.43,3,62,1.29,4.5,60,2.84,9,64,2.35],
   [0,65,1.39,1.5,67,1.17,3,70,2.66,6,74,1.38,7.5,72,.85,9,70,1.32,10.5,67,1.17],
   [0,69,3.65,4.5,65,1.13,6,62,2.33,9,60,1.17,10.5,57,1.18],
   [0,58,1.19,1.5,60,1.12,3,62,2.44,6,65,1.27,7.5,69,.91,9,70,2.38],
   [0,69,2.16,2.5,67,.44,3,64,1.32,4.5,61,2.67,7.5,64,1.26,9,57,2.48],
   [0,60,3.84,4.5,64,1.21,6,65,3.48,10,69,1.69],
   [0,67,1.38,1.5,64,1.09,3,60,2.55,6,57,3.5,10.5,60,1.13],
   [0,62,2.28,2.5,65,.44,3,69,1.2,4.5,70,2.18,7.5,72,1.16,9,74,2.6],
   [0,76,2.48,3,74,1.31,4.5,72,1.08,6,67,2.2,9,64,2.11],
   [0,67,2.31,2.5,69,.4,3,70,1.36,4.5,74,2.31,7.5,72,1.11,9,70,2.5],
   [0,69,1.27,1.5,65,1.18,3,62,2.44,6,65,2.21,8.5,69,.44,9,74,2.65],
   [0,73,2.32,2.5,70,.45,3,69,1.31,4.5,67,2.39,7.5,64,1.18,9,61,2.46],
   [0,62,2.4,3,65,1.29,4.5,64,1.18,6,62,5.19]
  ],
  reply:{2:[0,53,2.35,3,57,2.4,6,60,2.48,9,64,2.05],3:[0,60,2.31,3,55,2.63,6,52,3.71],
    5:[0,53,2.2,3,57,2.38,6,53,2.09,9,52,2.37],8:[3,72,2.22,6,69,2.5,9,65,2.22],
    9:[0,60,2.47,3,57,2.28,6,52,2.43,9,55,2.19],13:[0,53,2.27,3,58,2.39,6,62,2.31,9,65,2.4],
    14:[0,61,2.38,3,57,2.37,6,55,2.38,9,52,2.4],15:[0,53,2.21,3,57,2.52,6,50,4.87]}
 },
 {
  // Si mayor, 4/4. La segunda voz anticipa el tema de la última frase.
  title:'A la luz del letrero',bpm:60,beats:8,
  chords:{
   B:[35,54,58,61,63],Fs:[42,54,58,61,68],Gs:[44,54,59,63,70],E:[40,56,59,63,66],
   Cs:[37,52,56,59,63],Ds:[39,54,58,61,66],F4:[42,52,59,61,66],B6:[35,54,56,61,63]
  },
  path:'B Fs Gs E Cs Ds E F4 Gs Ds E Cs B E Fs B6',form:'0122233213323210',
  pad:[1,.31,.093,.037,.016],lead:[1,.46,.18,.036,.022,.011],light:[1,.093,.032,.14,.033,.05],
  attack:[.34,1.68,.068,.39,.18],pluck:.0128,tail:1.55,spread:.2,
  bass:[[0,0,3.15,3.5,7,1.85,6,12,1.8],[0,0,1.36,2,7,1.74,4,12,3.65]],
  figures:[[.75,1,.56,1.5,3,.74,3.5,5,.76,5.25,7,.68,6.5,6,.75],
           [0,4,.83,1.75,6,.53,2.5,5,.92,4.5,3,.73,6.25,1,1.13]],
  lines:[
   [.75,63,1.86,3,61,1.12,4.5,59,2.88],
   [0,58,1.71,2.25,61,.88,3.5,66,2.15,6.25,68,1.28],
   [.75,71,1.85,3,70,1.14,4.5,68,2.81],
   [0,66,1.73,2.25,63,.9,3.5,59,2.21,6.25,56,1.35],
   [0,61,2.37,3,63,.92,4,64,1.26,5.5,68,1.94],
   [.5,66,1.36,2,63,1.72,4.5,61,1.12,6,58,1.45],
   [0,59,1.1,1.5,63,1.19,3,66,2.13,5.75,68,.88,7,71,.83],
   [0,73,2.64,3.5,71,1.18,5,66,2.58],
   [0,63,3.46,4,66,1.23,5.5,68,1.95],
   [.5,70,1.86,3,73,1.33,4.5,75,2.97],
   [0,76,1.43,1.75,75,.89,3,71,2.21,5.75,68,1.8],
   [0,64,1.82,2.5,63,.92,4,61,3.13],
   [.75,75,1.86,3,73,1.13,4.5,71,2.87],
   [0,68,1.5,2,66,1.25,3.5,63,2.18,6.25,59,1.22],
   [0,58,1.25,1.5,61,1.2,3,66,1.76,5,61,1.22,6.5,58,1.25],
   [0,59,1.43,1.75,63,1.28,3.5,61,.77,4.5,59,3.19]
  ],
  reply:{3:[1,56,1.16,2.5,59,.87,4,63,2.5],5:[1,58,1.7,3,54,1.77,5.5,51,1.39],
    7:[0,59,1.43,1.75,63,1.28,3.5,61,.77,4.5,59,3.14],8:[1,71,1.3,2.5,70,1.12,4,68,2.39],
    9:[0,54,2.42,3,58,1.27,4.5,63,2.94],10:[0,59,1.58,2,63,1.18,3.5,66,2.17,6,64,1.29],
    12:[.75,63,1.83,3,61,1.14,4.5,59,2.69],14:[0,66,2.28,3,70,1.36,5,73,2.21]}
 }
];
for(const song of rutas){
 album.push(song);
 scores.push(partituraRuta(song))
}

// Los buses de música y efectos no comparten reverberación ni controles de mezcla.
function connect(ctx){
 const gain=(to,v)=>{const g=ctx.createGain();g.gain.value=v;g.connect(to);return g};
 const master=gain(ctx.destination,1),music=gain(master,.91),effects=gain(master,1);
 const wave=amps=>ctx.createPeriodicWave(new Float32Array(amps.length+1),new Float32Array([0,...amps]));
 const palette=album.map(s=>({pad:wave(s.pad),lead:wave(s.lead),light:s.light&&wave(s.light)}));
 const timbres={bass:wave([1,.26,.08,.024]),light:wave([1,.17,.018,.08]),reply:wave([1,.24,.14,.045,.02])};
 // Una única sala estéreo para todos los sintes. La respuesta sintética
 // tiene pre-retardo y pierde brillo en la cola. Las grabaciones ya vienen mezcladas.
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
     osc.setPeriodicWave(palette[index][n.tone]||timbres[n.tone]);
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
 return {master,music,effects,section,soft,fx}
}

QX.ambient10=function(){
 let ctx=null,mixer=null,part=null,timer=0,muted=false,enabled=true;
 let index=0,offset=0,epoch=0,cursor=0;
 let deck=null,playing=null,fallback=false,onAdvance=null;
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
 function recording(ogg){
   if(!ogg||fallback||!globalThis.Audio)return false;
   const path='audio/'+ogg.file,src=globalThis.PACK?.[path]||path;
   try{
     if(!deck){
       const audio=new Audio();
       if(!audio.canPlayType('audio/ogg; codecs="vorbis"'))return false;
       // En file:// los OGG vecinos tienen origen opaco. Web Audio entregaría
       // silencio, así que el HTML con archivos locales usa el volumen nativo.
       const direct=globalThis.location?.protocol==='file:'&&!src.startsWith('data:');
       let gain=null;
       if(!direct){
         if(!ctx.createMediaElementSource)return false;
         gain=ctx.createGain();
         ctx.createMediaElementSource(audio).connect(gain);gain.connect(mixer.music)
       }
       deck={audio,gain,trim:0}
     }
     const {audio,gain}=deck;
     if(!audio.hasAttribute('src')){
       // Igualar la sonoridad de los sintetizadores antes del volumen de música.
       deck.trim=10**((-33-ogg.lufs)/20);
       if(gain)gain.gain.value=deck.trim;
       else audio.volume=deck.trim*.91*volume('music');
       audio.src=src
     }
     // Ignorar eventos y promesas de una reproducción ya pausada o sustituida.
     const run=playing={};
     const fail=()=>{
       if(playing!==run)return;
       pause();unload();fallback=true;sync()
     };
     audio.onerror=fail;
     audio.onended=()=>{if(playing===run)select((index+1)%album.length)};
     audio.ontimeupdate=()=>{
       if(playing===run&&Math.abs(audio.duration-ogg.duration)<.15&&audio.currentTime>=ogg.end)
         select((index+1)%album.length)
     };
     audio.play().catch(fail);
     return true
   }catch{
     pause();unload();fallback=true;return false
   }
 }
 function tick(){
   if(!ctx||!part||ctx.state==='closed')return;
   const t=ctx.currentTime,score=scores[index];
   if(t>=epoch+score.duration){
     // Recuperar el reloj al volver de una pestaña suspendida. Las grabaciones
     // avanzan según su propio audio, no según la duración de las partituras.
     let next=(index+1)%album.length,elapsed=t-epoch-score.duration;
     while(!album[next].ogg&&elapsed>=scores[next].duration){
       elapsed-=scores[next].duration;next=(next+1)%album.length
     }
     select(next,false,album[next].ogg?0:elapsed);return
   }
   while(cursor<score.notes.length&&score.notes[cursor].at+epoch<t+2.3){
     const n=score.notes[cursor++];
     part.play(n,epoch+n.at)
   }
 }
 function pause(){
   clearInterval(timer);timer=0;
   if(playing){
     playing=null;
     const {audio}=deck;
     audio.ontimeupdate=audio.onended=audio.onerror=null;
     audio.pause()
   }
   if(!part)return;
   offset=Math.max(0,ctx.currentTime-epoch);
   part.end();part=null
 }
 function select(track,save=false,at=0){
   pause();unload();fallback=false;offset=at;index=track;
   if(save)try{localStorage.setItem('qx3:track',index)}catch{}
   sync();
   if(!save)onAdvance?.();
   return album[index].title
 }
 function sync(){
   mix();
   if(!ctx||!mixer)return;
   if(!enabled||muted){pause();return}
   if(playing||part||recording(album[index].ogg))return;
   part=mixer.section(index);
   epoch=ctx.currentTime+.03-offset;cursor=0;
   timer=setInterval(tick,300);tick()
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
   pause();unload();deck=null;fallback=false;
   const old=ctx;
   mixer?.soft(mixer.master,0,.016);
   setTimeout(()=>{if(old.state!=='closed')old.close().catch(()=>{})},155);
   ctx=mixer=null;offset=0
 }
 return {
   start,stop,mix,output,
   set onAdvance(fn){onAdvance=fn},
   get muted(){return muted},get enabled(){return enabled},
   mute(v){muted=!!v;sync()},
   music(v){enabled=!!v;sync()},
   next(direction=1){return select((index+(direction<0?-1:1)+album.length)%album.length,true)},
   get title(){return album[index].title},
   get index(){return index},
   get count(){return album.length},
   fx(id){if(!muted&&ctx&&mixer&&ctx.state==='running')mixer.fx(id)}
 }
};
})();
