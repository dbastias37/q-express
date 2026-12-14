// El mismo original alimenta las cubiertas de la vitrina, la mano y el visor 3D.
QX.arteLibreria=function(){
 const L=QX.libreria,sheet=document.createElement('canvas');
 sheet.width=sheet.height=2048;
 const c=sheet.getContext('2d'),ivory='#fff1cf',gold='#ffc967',ink='#182a35',teal='#12625b',coral='#eb655a';
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 function txt(s,x,y,h,color,w,font='bold sans-serif'){
   c.fillStyle=color;c.font=font.replace(/(sans-serif|serif|monospace)$/,h+'px $1');c.fillText(s,x,y,w)
 }
 function area(key,bg,draw){
   const [x,y,w,h]=L.areas[key];c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();
   c.textAlign='center';c.textBaseline='middle';rect(0,0,w,h,bg);draw(w,h);c.restore()
 }
 function shape(points,color){
   c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.closePath();c.fillStyle=color;c.fill()
 }
 function mark(x,y,s){
   c.save();c.translate(x,y);c.scale(s,s);
   for(const k of [-1,1]){
     c.save();c.scale(k,1);
     shape([[0,8],[77,-26],[77,43],[0,66]],gold);
     shape([[5,-3],[56,-36],[56,28],[5,51]],ivory);
     c.restore()
   }
   shape([[0,-88],[8,-57],[30,-48],[8,-39],[0,-16],[-8,-39],[-30,-48],[-8,-57]],coral);
   c.restore()
 }
 area('logo',teal,(w,h)=>{
   mark(138,119,1.08);txt('Para el que lee',656,96,124,ivory,819,'bold italic serif');
   txt('L I B R E R Í A    /    R E V I S T A S    /    M A N G A',659,190,28,gold,804)
 });
 area('band',teal,(w,h)=>txt('✦   TOMO  01     /     EDICIÓN  SELLADA   ✦',w/2,h/2,52,ivory,w-64));
 area('exit',teal,(w,h)=>txt('GRACIAS POR LEER    •    SALIDA',w/2,h/2,51,ivory,w-40));
 area('name',ivory,(w,h)=>{mark(71,66,.55);txt('Lía',242,64,91,teal,182,'bold italic serif')});
 area('hello',ivory,(w,h)=>txt('Pasa a mirar  ✦',w/2,h/2,86,teal,w-86,'bold italic serif'));
 for(const [n,p] of L.items.entries()){
   if(n<3)area('cat'+n,teal,(w,h)=>{
     txt(['Manga','Libros','Revistas'][n],w/2,h*.37,57,ivory,w-35,'bold italic serif');
     txt(QX.clp(L.items[n*3].price),w/2,h*.77,38,gold,w-23)
   });
   area('price'+n,ivory,(w,h)=>txt(p.name,w/2,h*.53,n===0||n===3||n===4?24:28,ink,w-24));
   area('f'+n,p.color,(w,h)=>{
     const v=p.variant;
     if(n<=2)c.drawImage(L.manga,2+v*341,1,337,543,0,0,w,h);
     else c.drawImage(L.kiosco,1+418*v,n<6?1:628,416,625,0,0,w,h);
     const g=c.createLinearGradient(0,0,17,0);
     for(const [a,b] of [[0,'#0009'],[.42,'#fff3'],[.66,'#0003'],[1,'#0000']])g.addColorStop(a,b);
     rect(0,0,17,h,g);
     if(n<3){rect(12,h-60,37,49,ink);txt('01',30,h-36,25,ivory,33,'bold serif')}
   });
   area('s'+n,p.color,(w,h)=>{
     rect(0,5,w,7,gold);mark(w/2,47,.29);rect(0,366,w,67,ivory);
     c.save();c.rotate(Math.PI/2);
     txt(p.name,216,-w/2,35,ivory,269,'bold serif');c.restore();
     txt(n<3?'01':'0'+(p.variant+1),w/2,401,29,p.color,w-9)
   });
   area('b'+n,p.color,(w,h)=>{
     rect(13,12,w-26,2,gold);mark(w/2,47,.32);
     txt(p.name,w/2,93,24,ivory,w-31,'bold serif');
     txt(p.author,w/2,122,15,gold,w-39);
     c.save();c.textAlign='left';c.font='17px serif';c.fillStyle=ivory;let line='',y=166;
     for(const word of p.joke.split(' ')){
       if(c.measureText(line+word).width>w-56){c.fillText(line,28,y);line='';y+=22}
       line+=word+' '
     }
     c.fillText(line,28,y);c.restore();
     if(n<3)c.drawImage(L.manga,8+341*n,921,326,115,20,275,250,77);
     else{
       rect(28,300,236,1,gold);txt(n<6?'Biblioteca de bolsillo':'Dos sopas y dos crucigramas',145,326,15,ivory,250,'italic serif')
     }
     txt('PARA EL QUE LEE',73,389,12,gold,119);
     txt('SANTIAGO • CHILE',73,412,10,ivory,117);
     rect(142,366,134,68,'#ffffff');
     for(let k=0;k<57;k++)rect(148+k*2.1,373,1+(k*n+3*k)%7*.19,36,ink);
     txt('7  802026  1800'+(n+1)+'2',209,421,12,ink,122,'bold monospace')
   })
 }
 area('series',ink,(w,h)=>{
   for(let i=0;i<18;i++){
     const x=i*w/18,p=L.items[(i*5+1)%9],bright=i%4!==0,tint=bright?ivory:p.color,fg=bright?p.color:ivory;
     rect(x+1,0,w/18-2,h,tint);rect(x+1,0,w/18-2,12,p.color);rect(x+1,193,w/18-2,43,p.color);
     c.save();c.rotate(Math.PI/2);txt(p.name,102,-x-26,23,fg,159,'bold serif');c.restore();
     txt('0'+(i%3+1),x+25,214,21,ivory,39)
   }
 });
 return sheet
};
