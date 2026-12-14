// Gráfica de juguetería en un atlas independiente. Coordenadas en píxeles lógicos.
QX.arteDopamine=function(){
 const {items,groups,keys}=QX.dopamine;
 const sheet=document.createElement('canvas');sheet.width=sheet.height=2048;
 const c=sheet.getContext('2d'),navy='#252643',pink='#f65070',mint='#08a099',sun='#ffc026',ivory='#fff8e7',white='#ffffff';
 const fill=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 function disk(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 function poly(coords,color){
   c.fillStyle=color;c.beginPath();for(const [x,y] of coords)c.lineTo(x,y);c.closePath();c.fill()
 }
 function area(key,base,fn){
   const [x,y,w,h]=keys[key];c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();fill(0,0,w,h,base);
   c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';fn(w,h);c.restore()
 }
 function txt(str,x,y,size,color,width,border,thick=6,face='900'){
    c.font=face+' '+size+'px "Arial Black", "DejaVu Sans", Arial, sans-serif';
    if(border){c.lineWidth=thick;c.strokeStyle=border;c.strokeText(str,x,y,width)}
    c.fillStyle=color;c.fillText(str,x,y,width)
 }
 function star(x,y,r,col,n=4){
   poly(Array.from({length:2*n},(_,i)=>{
     const a=i*Math.PI/n,R=r*(i%2?.41:1);return [x+Math.sin(a)*R,y+Math.cos(a)*R]
   }),col)
 }
 function top(x,y,s){
   c.save();c.translate(x,y);c.rotate(.29);c.scale(s,s);
   fill(-11,-89,22,73,ivory);disk(0,-83,15,sun);
   poly([[-86,-14],[-49,-50],[49,-50],[86,-14]],pink);
   poly([[-86,-6],[86,-6],[58,25],[-58,25]],sun);
   poly([[-53,33],[53,33],[0,96]],'#43d8c1');disk(0,93,7,white);c.restore()
 }
 area('logo',navy,(w,h)=>{
    top(106,124,.94);
    for(const [word,x,col] of [['DOPAMINE',425,ivory],['MAXXING',837,sun]]){
      txt(word,x-3,134,132,'#10132c',390,'#10132c',14,'italic 900');
      txt(word,x,121,132,col,390,col,2,'italic 900')
    }
    poly([[636,186],[1014,180],[992,202],[621,211]],pink);
    star(1078,54,35,sun);star(1047,155,19,pink);star(202,193,16,'#43d8c1')
 });
 for(const [k,col,s] of [['sub',navy,'J U G U E T E S    +    R E C U E R D O S'],['hours',mint,'PASA A JUGAR'],['side',navy,'RECUERDOS DE CHILE'],['exit',mint,'HASTA LA VUELTA'],['kiosk',navy,'PAGO AL TOMAR']])
    area(k,col,(w,h)=>txt(s,w/2,h*.54,h*.79,k==='hours'?ivory:sun,w*.93));
 const shades=[sun,pink,mint];
 for(const [j,g] of groups.entries())area('band'+j,shades[j],(w,h)=>{
   txt(['SPINNERS','SQUISHIES','TECLADOS'][j],w*.361,60,69,j?white:navy,w*.62);
   fill(w*.728,12,w*.256,87,navy);
   txt(QX.clp(g.price),w*.853,h*.537,55,ivory,w*.21)
 });
 area('sale',sun,(w,h)=>{
   for(let i=0;i<40;i++)disk(i*139%w,i*67%h,3,navy+'22');
   star(35,79,21,white);star(396,206,28,pink);top(57,271,.50);
   txt('¿MUCHA',w/2,79,71,navy,w*.77);txt('PEGA?',w/2,166,101,pink,w*.81,white,11);
   txt('APRIETA ALGO',w*.577,268,42,navy,w*.624)
 });
 for(const k of ['city','sea','mount'])area(k,k==='sea'?'#88dbdb':'#ffbda3',(w,h)=>{
   disk(w*.74,h*.36,72,'#ffea96');
   for(let j=0;j<3;j++){
     const x=-80+j*160,y=60+(j%2)*64;
     poly([[x-10,235],[x+137,y],[x+300,235]],['#6763a7','#a9628a','#636ba8'][j]);
     poly([[x+86,y+60],[x+137,y],[x+191,y+58],[x+154,y+42],[x+141,y+62],[x+113,y+41]],ivory)
   }
   fill(0,220,w,135,k==='sea'?'#266999':'#227373');
   if(k!=='sea')for(let j=0;j<13;j++){
     const x=j*36,y=161+(j*69)%83;
     fill(x,y,28,270-y,j%3===0?navy:mint);
     for(let b=0;b<3;b++)fill(x+5,y+9+13*b,14,5,sun)
   }
   else{poly([[110,220],[199,79],[199,220]],white);poly([[212,100],[212,220],[266,220]],pink);poly([[108,229],[274,229],[245,254],[154,254]],navy)}
   fill(0,h-78,w,78,navy);txt(k==='city'?'SANTIAGO':k==='sea'?'VALPARAÍSO':'LOS ANDES',w/2,h-37,48,sun,w*.9)
 });
 function bars(x,y,w,h){
   fill(x,y,w,h,white);for(let a=7;a<w-8;){const d=1+(a*17)%4;fill(a+x,y+7,d,h-14,navy);a+=d+2+(a%2)}
 }
 area('back',ivory,(w,h)=>{
   fill(0,0,w,71,navy);txt('DOPAMINE MAXXING',w/2,40,37,sun,350,null,0,'italic 900');
   txt('PAUSA DE BOLSILLO',w/2,106,26,navy,w-40);
   for(const [i,s] of ['Saca el juguete de su envase.','Juega con E. Guárdalo con Q.','No incluye día administrativo.'].entries())txt(s,w/2,147+i*28,18,navy,w-32);
   fill(19,228,362,3,pink);bars(25,250,204,72);
   txt('CÓD. STGO 06',126,341,16,navy,184);txt('8+',310,289,64,navy,118);
   txt('CHILE',310,337,18,navy,100)
 });
 area('wrap',sun,(w,h)=>{
   for(let i=0;i<27;i++)star(27+i*151%352,18+i*77%h,15,i%2?pink:white);
   top(w/2,198,1.1);txt('DOPAMINE MAXXING',200,341,42,ivory,360,navy,12,'italic 900');
   txt('JUEGA UN RATO',200,408,28,navy,308)
 });
 for(const [k,p] of items.entries()){
   area('tag'+k,navy,(w,h)=>txt(p.name.toUpperCase(),w/2,31,41,white,w*.9));
   area('pack'+k,p.family===1?['#ffb4c1','#ffcb48','#c4a3f9'][p.variant]:sun,(w,h)=>{
     const gel=p.family===1;
     for(let j=0;j<22;j++){
       const a=j*.285,b=a+.142;
       poly([[203,264],[203+420*Math.cos(a),264+420*Math.sin(a)],[203+420*Math.cos(b),264+420*Math.sin(b)]],'#ffffff2b')
     }
     for(let j=0;j<92;j++)disk(j*73%w,j*151%h,j%4+1,'#31285826');
     if(!gel){
       poly([[0,49],[400,9],[400,118],[0,145]],navy);
       for(const dx of [0,366])for(let j=0;j<10;j++)poly([[dx,j*18+164],[dx+34,j*18+146],[dx+34,j*18+156],[dx,j*18+174]],'#43234542');
       txt(p.family===2?'CLIC CLUB':'GIRO 360',w/2,89,66,ivory,350,'#10152c',9,'italic 900');
       fill(0,400,w,70,navy);
       txt('DOPAMINE',92,422,26,sun,150,null,0,'italic 900');txt('MAXXING',92,450,26,sun,150,null,0,'italic 900');
       txt(p.name.toUpperCase(),274,439,30,white,174);star(345,157,18,pink);star(65,347,17,white)
     }else{
       for(let j=0;j<15;j++)star(j*173%400,j*53%466,18,ivory);
       txt('DOPAMINE MAXXING',200,58,39,white,359,navy,11,'italic 900');
       txt(p.name.toUpperCase(),200,409,48,white,356,navy,15);
       txt('S Q U I S H Y',200,450,20,navy,216)
     }
   })
 }
 return sheet
};
