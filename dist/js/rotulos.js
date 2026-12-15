// Cada zona del atlas se vuelve a subir únicamente si sus datos cambiaron.
QX.rotulos=function(O){
 const sheet=document.createElement('canvas');sheet.width=sheet.height=2048;
 const all=sheet.getContext('2d'),cache=new Map(),changes=new Map();
 const P='#103b46',A='#ffba39',W='#ffffff',M='#78dfba',B='#1b4651';
 const r={sheet,version:0,pull(){const a=Array.from(changes.values());changes.clear();return a},update};
 function paint(key,sig,cb){
  const emergency=QX.pantallaEnergia?.(key,O.estado);
  if(emergency)[sig,cb]=emergency;
  const [x,y,w,h]=QX.regiones[key];
  const old=cache.get(key);if(old&&old.sig===sig)return;
  const surface=old?.surface||document.createElement('canvas');
  surface.width=w;surface.height=h;
  const c=surface.getContext('2d');
  function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function text(s,x,y,size,col=W,weight=700,align='left',max=w-10){
    c.fillStyle=col;c.font=weight+' '+size+'px Arial, sans-serif';c.textAlign=align;
    c.fillText(s,x,y,max)
  }
  rect(0,0,w,h,P);
  cb(text,rect,w,h,c);
  all.drawImage(surface,x,y);changes.set(key,[x,y,surface]);cache.set(key,{sig,surface});r.version++
 }
 // Pequeñas cajas decorativas. Ningún artículo nuevo en el catálogo.
 for(let [i,[name,line,base,ink,flavor]] of [
   ['Rondas','GALLETAS','#f4a425','#963825','MANTEQUILLA'],
   ['Hojita','TÉ VERDE','#127364','#fff6bd','20 BOLSITAS'],
   ['Croc','BARRITAS','#cc3229','#ffdd66','CACAO'],
   ['Altura','CAFÉ','#184b83','#f1d5a0','MOLIDO'],
   ['Copos','CEREAL','#e9b86d','#703622','AVENA']
 ].entries())paint('despensa'+i,1,(t,b,w,h,c)=>{
    const x=w/2;c.scale(1,h/171);h=171;
    const oval=(u,v,a,d,r,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(u,v,a,d,r,0,Math.PI*2);c.fill()};
    b(0,0,w,h,base);b(0,2,w,3,ink);
    c.save();c.translate(x,0);c.rotate(-.09);
    oval(-4,50,87,24,0,ink);t(name,-4,63,40,base,900,'center');c.restore();
    t(line,x,23,14,'#fff9df',800,'center');
    oval(x,142,115,47,0,'#fff6de');
    for(let k=-1;k<=1;k++){
      const u=x+37*k,v=100+9*Math.abs(k);
      if(i===0){oval(u,v,24,21,0,'#965126');oval(u,v-4,23,20,0,'#e9a248');
       for(let n=0;n<6;n++)oval(u+Math.cos(n*2)*14,v-4+Math.sin(n*2)*12,3,3,0,'#642e13')}
      if(i===1){oval(u,v,14,31,k*.8,'#75a929');oval(u,v,1,27,k*.8,'#d8ec96')}
      if(i===2){b(u-18,v-18,36,35,'#452216');b(u-16,v-17,31,27,'#6f3616');b(u-16,v-17,31,4,'#ca8650')}
      if(i===3){oval(u,v,21,27,.62,'#452320');oval(u,v,2,23,.62,'#c57a48')}
      if(i===4){for(let n=-1;n<=1;n++)oval(u+10*n,v+n*6,8,18,-.57,['#bb7c3b','#dda752','#f7cc76'][n+1])}
    }
    t(flavor,x,155,15,'#593324',900,'center');b(0,164,w,5,ink);
 });
 paint('llamar',1,(t,b,w,h)=>t('LLAMAR',w/2,74,66,W,800,'center'));
 if(!QX.local.i)paint('banco',1,(t,b,w,h)=>{t(O.mission?'Q-express':'BANCO DE PRUEBAS',w/2,89,48,W,800,'center');t(O.mission?'ENCOMIENDAS    /    '+QX.numero(4):'GENERADOR    /    '+QX.numero(4),w/2,141,29,A,700,'center')});
 paint('papel',1,(t,b,w,h)=>{
   b(0,0,w,h,'#fcfaf1');t('Q-express',23,52,33,P);t('CONTROL DE LOTE',23,103,26,P);b(21,122,275,3,P);
   for(let i=0;i<6;i++){let y=170+i*40;b(18,y-19,20,20,P);b(21,y-16,14,14,W);b(48,y-18,228,4,P);b(48,y-9,134,4,'#b4c0c0')}
 });
 // El marco y la barra también se ven antes de acercarse al monitor.
 function frame(t,b,w,h,c,title,status){
   const blue=c.createLinearGradient(0,0,0,44);
   for(const [y,color] of [[0,'#7acaff'],[.16,'#1670fa'],[.6,'#034ae1'],[1,'#096afe']])blue.addColorStop(y,color);
   b(0,0,w,44,blue);b(0,43,3,h-43,'#074ada');b(w-3,43,3,h-43,'#074ada');
   if(title==='Inventario de Despacho'){
     b(10,8,28,28,'#0c774b');b(32,10,8,24,W);
     for(const j of [15,21,27])b(32,j,7,2,'#3d9d75');
     t('X',21,30,22,W,700,'center')
   }else{
     c.save();c.translate(21,22);c.rotate(-Math.PI/4);c.lineWidth=2.6;c.strokeStyle=W;
     c.beginPath();c.moveTo(-10,12);c.lineTo(-10,-6);c.lineTo(-4,-12);c.lineTo(4,-12);c.lineTo(10,-6);c.lineTo(10,12);c.closePath();c.stroke();b(-2,-6,4,4,W);c.restore()
   }
   t(title,47,31,26,W,700,'left',w-160);
   b(w-100,9,25,25,'#5197ff');b(w-69,9,25,25,'#5197ff');
   b(w-64,15,15,13,W);b(w-62,19,11,7,'#3271e6');b(w-38,8,28,27,'#e65226');
   t('−',w-87,32,24,W,700,'center');t('×',w-24,31,25,W,700,'center');
   b(0,h-39,w,39,'#1b59d2');b(0,h-39,w,3,'#6aa9ff');
   const green=c.createLinearGradient(0,h-37,0,h);
   green.addColorStop(0,'#88d37a');green.addColorStop(.28,'#3d9e38');green.addColorStop(1,'#217420');
   b(0,h-37,109,37,green);
   c.save();c.translate(11,h-30);c.transform(1,0,-.16,1,0,0);
   b(0,0,10,10,'#ff5423');b(12,1,10,10,'#91df3b');b(0,12,10,10,'#59b9ff');b(12,13,10,10,'#ffd436');c.restore();
   t('Inicio',39,h-10,22,W,700,'left',62);
   b(116,h-34,245,30,'#0c45ab');t(title,127,h-11,20,W,700,'left',221);
   if(status)t(status,w-13,h-10,20,W,700,'right',108)
 }
 function update(){
  // Las pantallas de reposo comparten la paleta y los datos de cada aplicación.
  const st=O.estado,rows=st?.rows||[],scale=st?.boxes.find(q=>q.loc==='peso');
  paint('guia',(scale?.id||'')+'/'+(st?.list?.length||0),(t,b,w,h,c)=>{
    b(0,0,w,h,'#edf3fa');
    b(17,68,205,146,W);b(234,68,239,146,W);
    t('BALANZA  '+QX.numero(4),28,100,22,'#47739e');t(scale?.id||'En espera',28,153,30,P);
    t(scale?QX.kg(scale.g):'Plataforma libre',28,185,20,B);
    t('GUÍA',250,99,22,'#47739e');
    if(scale){
      t(QX.centros[scale.center],250,141,26,P,700,'left',211);
      for(let i=0;i<45;i++)b(250+i*4.2,157,1+i%3,34,P)
    }else t('Sin encomienda',250,152,25,B);
    frame(t,b,w,h,c,'Atención y guías','Fila  '+(st?.list.length||0))
  });
  paint('inventario',JSON.stringify(rows.map(v=>[v.codigo,v.entry]))+st?.sent,(t,b,w,h,c)=>{
    b(0,0,w,h,W);
    b(0,50,w,48,'#dcece5');
    ['#','Código','Canal','Repisa'].forEach((v,j)=>t(v,[11,65,211,347][j],83,23,P));
    for(let j=0;j<3;j++){
      const y=98+j*44,row=rows[j];
      b(0,y,w,2,'#b4ccc2');t(String(j+1),12,y+30,20,P);
      if(row){t(row.codigo,65,y+30,22,P);t(row.canal,211,y+30,22,P);t(row.entry||'—',347,y+30,22,P,700,'left',130)}
    }
    for(const x of [45,193,330])b(x,50,2,180,'#b4ccc2');
    frame(t,b,w,h,c,'Inventario de Despacho',st?.sent?'Enviado':rows.length+' cajas');
  });
  if(O.mission){QX.carteles(paint,st);QX.marcadores21?.(paint,st)}
  const {turn}=O,peso=st?{g:scale?.g||0,stable:scale&&scale.scale.at<=st.clock}:O.peso;
  if(QX.local.i>=2){
    const v=st?.boxes.find(b=>b.loc==='peso6'),ok=v&&v.scale.at<=st.clock;
    paint('guia6',[v?.id,ok,st?.list?.length].join('/'),(t,b,w,h,c)=>{
      b(0,0,w,h,'#edf3fa');
      t('BALANZA '+QX.numero(6),15,71,21,B);t(v?.id||'En espera',15,103,29,P);t(ok?QX.kg(v.g):'— kg',15,130,22,B);
      t('DESTINO',270,71,21,B);t(v?QX.centros[v.center]:'—',270,109,27,P,700,'left',230);frame(t,b,w,h,c,'Atención y guías',QX.numero(6))
    });
    paint('peso6',[v?.id,ok].join('/'),(t,b,w,h)=>{b(0,0,w,h,'#092527');t(ok?QX.kg(v.g):QX.numero(6)+'  /  — kg',w/2,72,58,ok?M:W,700,'center')});
  }
  if(O.mission){const list=O.estado?.list||[];paint('tv',JSON.stringify(list.map(t=>[t.no,t.win,t.red])),(t,b,w,h)=>{t('TURNO',25,54,29,A);t('VENTANILLA',315,54,29,A);if(!list.length)t('Sin turnos',26,179,58);list.slice(0,3).forEach((o,j)=>{const y=126+76*j;t(o.no,27,y,59);t(o.red?'RECLAMO '+QX.numero(o.win):o.win?QX.numero(o.win):'En espera',306,y,o.red?32:47,o.red?'#ff9087':W,700,'left',233)})})}else paint('tv',turn.n+'-'+turn.i,(t,b,w,h)=>{
   t('T U R N O',42,72,31); t('VENTANILLA',353,72,23,W,700,'left',184);
   t('A'+String(turn.n).padStart(3,'0'),28,226,110,W,800,'left',285);
   b(331,46,3,206,'#789a9a');t(QX.numero((turn.i+1)),360,226,119,A)
  });
  paint('peso',peso.g+'-'+peso.stable,(t,b,w,h)=>{
   b(0,0,w,h,'#092527');t((peso.g/1000).toFixed(3).replace('.',','),22,122,111,peso.stable?M:'#c4dcd9',700,'left',312);
   t('kg',368,119,58,W);b(17,150,435,8,peso.stable?M:peso.g?A:B)
  });
  O.canales.forEach((ch,j)=>{
    const v=ch.busy?'EN TRÁNSITO':ch.box?ch.box.code:ch.tipo==='camión'?QX.centros[ch.k]:(ch.tipo==='bajar'?'BODEGA':'DESPACHO');
    paint('l'+j,v,(t,b,w,h)=>{b(0,0,10,h,ch.busy?A:ch.box?M:'#c0d3d8');t(v.toUpperCase(),w/2,h*.7,Math.min(34,h*.72),W,700,'center',185)})
  });
  for(let q of O.boxes)if(q&&q.kind!=='M'){
   for(let k of (q.ticket?['e','g']:['g'])){
   let label=k==='e'?q.ticket:q.label;
   const key=(q.rotulo||q.code)+q.wrap+'-'+(label?.id||0);
   paint(k+q.j,key,(t,b,w,h,c)=>{c.scale(w/250,h/162);w=250;h=162;
    b(0,0,w,h,'#fffef8');b(0,0,w,33,P);t(q.rotulo?'⚠ REVISAR':q.wrap||'Q-express',9,25,22,W,700,'left',140);t(label?(String(label.id).startsWith('DEV')?'DEVOLVER':'GUÍA'):'ORIGEN',237,24,16,A,700,'right');
    t(q.rotulo||q.code,8,76,40,q.rotulo?'#9d2918':P,700,'left',117);t(label?QX.kg(label.g):q.kind==='R'?QX.kg(q.g):'SIN GUÍA',241,74,21,P,700,'right',108);
    t(QX.centros[q.center].toUpperCase()+(label?'  /  B'+(q.center+1):''),9,105,22,P,700,'left',225);
    for(let x=11,n=q.j+1;x<238;){n=(n*9301+49297)%233280;let width=1+n%5;b(x,115,width,33,'#20373d');x+=width+2+n%3}
   })}
  }
 }
 update();changes.clear();return r
};
