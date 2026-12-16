// La impresión es una textura del objeto, incluso en el soporte y en la vista
// del compañero. Los blancos de interacción siguen el mismo plano de la hoja.
QX.guiaD1=function(O,sim,atlas,logo){
 'use strict';
 const paper=document.createElement('canvas'),W=paper.width=1024,H=paper.height=1326;
 const c=paper.getContext('2d',{alpha:false}),ink='#103b46',muted='#48646a',gold='#ffba39',pen='#194899',red='#ac3628';
 const {sin,cos,min,max,PI}=Math;
 const perPage=6,marks=['Conforme','Revisar','Falta'];
 let root=null,layer,dispatch,sound,focus='',page=0,extra=false,coach=null,mode='',stamp='',layout='',revision=0;
 let previous=null,entered=0,raise=0,since=0,from=null,last=0;
 const api={paper,get reading(){return !!mode},get moving(){return !!mode||!!from||raise>0||O.frame-entered<25},get version(){return revision},open,close,key,draw,refresh,bankView};
 let bank=null,bankRev=-1;
 function bankView(){
   if(bankRev===O.rev&&bank?.boardOwner===(O.lista.taken?0:null))return bank;
   bankRev=O.rev;
   const l=O.lista,rows=l.rows.map(({q,received,mark})=>({codigo:q.code,canal:'B'+(q.center+1),
     gramos:q.g,received,mark:QX.fases[mark],ack:l.sent?QX.fases[mark]:null,where:QX.centros[q.center]}));
   const checked=rows.filter(r=>r.received).length;
   return bank={bank:true,rows,boardOwner:l.taken?0:null,i:0,truck:'listo',practice:true,day:0,lot:String(l.id).padStart(3,'0'),
     stats:{received:checked,accepted:0,loaded:O.sent,returned:0,delivered:0},audit:{ok:checked},differences:[],tasks:[],
     downloaded:true,delivered:!!l.sent,sent:!!O.inv.sent}
 }
 const state=()=>O.mission?O.estado:bankView();
 const clamp=x=>max(0,min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
 const lerp=(a,b,t)=>a+(b-a)*t;
 const keyName=k=>sim.hints?.keyName?.(k)||k;
 const hits=[];
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function line(x,y,w,color=ink,h=2){rect(x,y,w,h,color)}
 function text(v,x,y,size,color=ink,align='left',width=920,bold=700){
   c.fillStyle=color;c.font=bold+' '+size+'px Plex, sans-serif';c.textAlign=align;c.fillText(v,x,y,width)
 }
 function hit(cmd,label,x,y,w,h,pressed){
   if(!mode)return;
   hits.push({cmd,label,x,y,w,h,pressed});
   if(cmd===focus)rect(x+3,y+3,w-6,h-6,'#ffbb4266')
 }
 function stampBox(cmd,label,x,y,w,h,color=ink){
   hit(cmd,label,x,y,w,h);
   c.save();c.translate(x+w/2,y+h/2);c.rotate(-.014);
   c.strokeStyle=color;c.lineWidth=4;c.strokeRect(-w/2+4,-h/2+4,w-8,h-8);
   text(label.toUpperCase(),0,12,35,color,'center',w-38);c.restore()
 }
 // Sombreado de la pinza y pequeñas fibras de papel, calculados una sola vez.
 const fondo=document.createElement('canvas');fondo.width=W;fondo.height=H;
 {
   const g=c.createLinearGradient(0,0,220,H);
   for(const [t,color] of [[0,'#e1d7bf'],[.08,'#fffef4'],[.52,'#fffdf2'],[1,'#eee8d5']])g.addColorStop(t,color);
   rect(0,0,W,H,g);
   let seed=26;
   const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
   for(let j=0;j<30000;j++)rect(W*rnd(),H*rnd(),1+4*rnd(),1+rnd(),j%2?'#5c45230d':'#ffffff70');
   c.save();c.shadowColor='#442f1d88';c.shadowOffsetY=9;c.shadowBlur=19;
   rect(296,-14,432,55,'#75654b');c.restore();
   fondo.getContext('2d').drawImage(paper,0,0)
 }
 function heading(s,pages){
   c.drawImage(fondo,0,0);
   rect(53,69,349,83,ink);c.drawImage(atlas,...logo,76,81,302,59);
   rect(53,152,349,8,gold);
   text('D1',964,151,86,ink,'right');
   const id=String(s.lot||'000');
   for(let x=534,k=0;x<825;k++){
     const w=2+((id.charCodeAt(k%id.length)+k*7)%4)*2;
     rect(x,74,w,52,ink);x+=w+3+k%4
   }
   text('LOTE  '+id,678,159,29,ink,'center',292);
   text(extra?'ANEXO DE CONTROL':'GUÍA DE DESPACHO',53,242,68,ink,'left',715);
   text('HOJA  '+(page+1)+' / '+pages,967,233,32,muted,'right',212);
   line(54,266,914,ink,5);
   text(QX.local.nombre.toUpperCase()+'   /   '+(s.practice?'PRÁCTICA':'DÍA '+(s.day%7+1)),55,317,36,ink,'left',560);
   text((s.rows.length||s.shift?.arrivals||'—')+(s.rows.length===1?' BULTO':' BULTOS'),962,317,34,muted,'right');
 }
 function row(v,j,s){
   const y=411+91*j;
   line(76,y+90,890,'#a1b1ac');
   if(!v){
     if(!s.order&&!s.bank&&!s.rows.length&&j<(s.shift?.arrivals||3)){
       for(const [x,w] of [[84,195],[316,70],[419,98]])line(x,y+42,w,'#a1b1ac',9);
       for(let i=0;i<3;i++){c.strokeStyle=muted;c.lineWidth=3;c.strokeRect(592+i*143,y+23,44,44)}
     }
     return
   }
   const alert=s.cases?.R?.code===v.codigo&&s.cases.R.status!=='resuelta'||s.differences.some(k=>k.startsWith(v.codigo+' '));
   const info=[v.direct?'Directo':v.first?QX.sector(s.scene,v.first):'',v.pass,v.where,v.ack&&v.ack!==v.mark?'Acuse '+v.ack:''].filter(Boolean).join(' · ');
   text(v.codigo,84,y+(info?41:59),42,alert?red:ink,'left',227);
   if(info)text(info,84,y+77,29,pen,'left',432);
   text(v.canal,355,y+54,36,ink,'center',68);
   text(QX.kg(v.gramos),473,y+54,32,ink,'center',141);
   for(let k=0;k<3;k++){
     const x=614+143*k,m=marks[k],cmd='mark:'+v.codigo+':'+m;
     if(!s.bank||!s.delivered)hit(cmd,v.codigo+' · '+v.canal+' · '+QX.kg(v.gramos)+' · '+m,x-70,y,141,90,v.mark===m);
     if(coach?.code===cmd&&focus!==cmd)rect(x-38,y+11,76,69,'#ffdb82');
     c.strokeStyle='#58727a';c.lineWidth=3;c.strokeRect(x-22,y+23,44,44);
     if(v.mark===m){
       const b=y+43;
       c.beginPath();c.moveTo(x-20,b-2+j%3);c.quadraticCurveTo(x-13,b+2,x-5,b+19);
       c.quadraticCurveTo(x+9,b-13,x+35,b-30+j%3);
       c.strokeStyle=pen;c.lineWidth=9;c.lineCap='round';c.stroke()
     }
   }
 }
 function appendix(s){
   const a=s.audit||{},q=s.stats||{};
   return [
     'Registros conciliados   '+(a.ok||0)+' / '+(a.total||0)+'     ·     Inventario '+(s.sent?'enviado':'pendiente'),
     'Recepción   '+q.received+' recibidas, '+q.delivered+' entregadas, '+q.returned+' devueltas',
     'Envíos   '+q.accepted+' aceptados, '+q.loaded+' cargados',
     ...s.differences,...s.tasks,
     ...(a.packed||[]).map(v=>v.code+' · '+v.items+' · '+v.status+' · '+v.channel),
     ...(a.adjusted||[]).map(v=>v.code+' · '+QX.kg(v.declared)+' → '+QX.kg(v.g)),
     ...(a.stops?['Pasos con caja bloqueados en escalera   '+a.stops]:[]),
     ...s.rows.filter(v=>v.ack).map(v=>'Acuse D1     '+v.codigo+'     '+v.ack)
   ]
 }
 function observations(s,dock){
   const {R,G}=s.cases||{},prev=s.previous,actions=[];
   const pending=R&&R.status!=='resuelta';
   let note='';
   if(pending){
     const marked=s.rows.find(v=>v.codigo===R.code)?.mark==='Revisar';
     note=R.code+' · '+(R.status==='impreso'?'Pega el rótulo en la caja.':!marked?'Marca Revisar y comprueba el sello de origen.':
       !s.observed16?'Mira la etiqueta en Llegadas.':!dock?'Vuelve a D1 para imprimir.':'Elige el código del sello de origen.');
     if(dock&&s.observed16&&R.status==='pendiente')
       for(const code of [R.falso,R.code].sort())actions.push(['label16:'+R.code+':'+code,'Imprimir '+code])
   }
   if(!actions.length&&dock&&G?.status==='pendiente'&&s.cargadaG){
     note=G.code+' · Guía '+G.previa+'   /   Comprobante '+G.original;
     actions.push(['rectify16:'+G.code,'Rectificar referencia']);
     if(s.phase==='close'&&s.tasks.length===1&&s.delivered)actions.push(['returnAndRelease','Liberar sin rectificar'])
   }
   if(!actions.length&&dock&&prev?.status==='reclamo'&&s.shift?.morning){
     note='Reclamo '+prev.code+' · Guía '+prev.previa+'   /   Comprobante '+prev.original;
     actions.push(['answer:'+prev.code,'Responder con comprobante'])
   }
   if(!note)note=s.differences[0]||'';
   if(s.bank&&!s.delivered)note='Repite la marca para borrarla. Entrega la guía en D1.';
   const current=s.delivered&&s.rows.every(v=>v.ack===v.mark);
   const ready=s.downloaded&&!pending&&s.rows.every(v=>v.mark==='Conforme'||v.mark==='Falta'||s.bank&&v.mark==='Revisar');
   if(!actions.length&&coach?.text)note=note||coach.text;
   if(!s.order&&!s.bank&&!s.rows.length)note='Recepción de bultos en sucursal.';
   if(!note)note=current?'Acuse D1 recibido · Inventario '+(s.sent?'enviado':'pendiente.'):
     !s.downloaded?'Descarga pendiente en B. Revisa cada bulto.':!ready?'Completa las marcas antes de entregar la guía.':
     dock?'Entrega la tablilla con la guía al chofer.':'Vuelve a D1 para entregar la tablilla y la guía.';
   const top=988;
   if(!actions.length){
     if(dock&&ready&&!current)actions.push(['present',s.delivered?'Actualizar lista':'Entregar lista']);
     if(dock&&!actions.length)actions.push(['boardPut','Devolver tablilla'])
   }
   const width=886;
   const words=note.split(' '),lines=[''];
   c.font='700 32px Plex, sans-serif';
   for(const w of words){
     const i=lines.length-1,full=lines[i]?lines[i]+' '+w:w;
     if(c.measureText(full).width>width&&i<1)lines.push(w);else lines[i]=full
   }
   lines.forEach((v,i)=>text(v,80,top+32+i*38,32,pending||s.differences.length?red:ink,'left',width));
   if(actions.length){
     const w=width/actions.length;
     actions.forEach(([cmd,title],i)=>stampBox(cmd,title,80+w*i,1078,w-12,84,i===0&&cmd!=='boardPut'?'#096351':muted))
   }else{
     text('CONTROL DE RECEPCIÓN',80,1106,28,muted);
     text(s.bank?s.stats.received+' / '+s.rows.length+' recibidos':(s.audit?.ok||0)+' / '+(s.rows.length||s.shift?.arrivals||'—')+' conciliados',80,1151,34);
     c.save();c.translate(756,1122);c.rotate(-.055);c.lineWidth=5;c.strokeStyle=current?'#277358':'#8f6242';
     c.strokeRect(-181,-40,362,80);text(current?'RECIBIDO · D1':'COPIA CHOFER',0,14,39,c.strokeStyle,'center',332);c.restore()
   }
 }
 function print(s){
   const more=extra?appendix(s):null;
   const pages=max(1,Math.ceil(more?more.length/10:s.rows.length/perPage));
   page=min(page,pages-1);
   const dock=mode==='D1',T=keyName('T');
   const sig=JSON.stringify([mode,extra,page,T,focus,coach?.code,coach?.text,s.day,s.lot,s.rows,s.audit,s.downloaded,
     s.sent,s.delivered,s.differences,s.tasks.length,s.phase,s.cases,s.previous,s.observed16,s.cargadaG,s.shift?.morning,more]);
   if(stamp===sig)return;
   stamp=sig;hits.length=0;heading(s,pages);
   rect(54,345,914,66,ink);
   if(more){
     text('AUDITORÍA   /   DOCUMENTOS D1',80,389,33,'#fff');
     more.slice(page*10,page*10+10).forEach((v,k)=>{
       text(v,80,458+k*56,33,ink,'left',875);line(80,472+k*56,875,'#a3b1aa')
     })
   }else{
     text('BULTO',84,388,31,'#fff');text('VÍA',355,388,30,'#fff','center');
     text('PESO',473,388,30,'#fff','center');
     marks.forEach((m,i)=>text(m,614+143*i,388,29,'#fff','center',133));
     for(let j=0;j<perPage;j++)row(s.rows[page*perPage+j],j,s)
   }
   line(76,965,890,ink,4);
   observations(s,dock);
   line(54,1190,914,muted,3);
   if(mode){
     const link=(id,label,x,w)=>{
       hit(id,label,x,1200,w,103);text(label,x+w/2,1263,34,ink,'center',w-15);
       line(x+12,1280,w-24,id===focus?gold:muted,3)
     };
     if(pages>1){
       link('prevD1','‹ '+(page+1)+' / '+pages,57,178);link('nextD1','Siguiente ›',238,219)
     }
     link('annexD1',extra?'Ver guía':'Anexo',pages>1?464:55,pages>1?179:262);
     link('close',T+'  ·  Bajar',672,295)
   }else text('ORIGINAL     /     CONTROL DE CARGA                                     DOCUMENTOS  D1',62,1264,29,muted,'left',892);
   revision++;
   if(mode)targets()
 }
 // Botones accesibles transparentes. Las marcas, las leyendas y el foco se
 // imprimen en el papel. No se reconstruye el árbol al pasar por una casilla.
 function targets(){
   const sig=JSON.stringify(hits);
   if(sig===layout)return;
   layout=sig;
   const keep=layer.contains(document.activeElement);
   const nodes=hits.map(h=>{
     const b=document.createElement('button');
     b.type='button';b.dataset.c=h.cmd;b.setAttribute('aria-label',h.label);
     if(h.pressed!==undefined)b.setAttribute('aria-pressed',String(h.pressed));
     Object.assign(b.style,{left:h.x+'px',top:h.y+'px',width:h.w+'px',height:h.h+'px'});
     b.onpointerenter=b.onfocus=()=>{if(focus!==h.cmd){focus=h.cmd;stamp=''}};
     return b
   });
   layer.replaceChildren(...nodes);
   if(keep)nodes.find(v=>v.dataset.c===focus)?.focus({preventScroll:true})
 }
 function refresh(s,guide){
   if(!mode)return;
   coach=guide;print(s)
 }
 function open(desk,k,click,fx){
   root=desk;mode=k;sound=fx||(()=>{});dispatch=click;layout=stamp=focus='';extra=false;
   const s=state(),active=s.rows.findIndex(v=>v.received&&!v.mark);
   page=max(0,Math.floor(active/perPage));
   root.className=k+' guiaD1';layer=document.createElement('div');
   layer.setAttribute('role','group');layer.setAttribute('aria-label','Guía de despacho · Lote '+s.lot);
   layer.style.visibility='hidden';root.replaceChildren(layer);
   root.onwheel=e=>{e.preventDefault();if(e.deltaY&&performance.now()-last>220){last=performance.now();turn(Math.sign(e.deltaY))}}
 }
 function close(){
   if(!mode)return;
   mode='';root.onwheel=null;layout=stamp=focus='';coach=layer=root=null;page=0;extra=false
 }
 function turn(d){
   const n=Math.ceil(extra?appendix(state()).length/10:state().rows.length/perPage);
   if(n<=1)return;
   page=(page+n+d)%n;focus='';sound('hoja');print(state())
 }
 function key(e){
   const k=e.code;
   if(k==='KeyT'||k==='Escape'){dispatch('close');return}
   if(k==='PageUp'||k==='PageDown'){turn(k==='PageUp'?-1:1);return}
   let i=hits.findIndex(v=>v.cmd===focus);
   if(['KeyE','Enter','Space','NumpadEnter'].includes(k)){
     if(i>=0)dispatch(focus);else focus=hits[0]?.cmd;stamp='';
     return
   }
   const step={ArrowRight:1,KeyD:1,ArrowLeft:-1,KeyA:-1,ArrowUp:-3,KeyW:-3,ArrowDown:3,KeyS:3,Tab:e.shiftKey?-1:1}[k];
   if(!step||!hits.length)return;
   const byRow=Math.abs(step)===3&&focus.startsWith('mark:');
   const d=byRow?step:Math.sign(step);
   if(i<0)i=d>0?0:hits.length-1;
   else if(byRow&&i+d>=0&&!hits[i+d]?.cmd.startsWith('mark:'))i=hits.findIndex(h=>!h.cmd.startsWith('mark:'));
   else i=(i+d+hits.length)%hits.length;
   focus=hits[i].cmd;stamp=''
 }
 api.command=cmd=>{
   if(cmd==='annexD1'){extra=!extra;page=0;focus='';sound('hoja');print(state());return true}
   if(cmd==='prevD1'||cmd==='nextD1'){turn(cmd==='prevD1'?-1:1);return true}
   return false
 };
 // Proyectar las coordenadas en milímetros de la hoja sobre el mismo plano
 // que usa el vértice WebGL. Así cada toque coincide con la tinta al rotarla.
 function align(w,h,F,side,up,d,tilt,roll){
   const anchor=(u,v)=>{
     const x=.231*(u/W-.5),y=.299*(.5-v/H)-.002;
     const X=x*cos(roll)-y*sin(roll),Y=x*sin(roll)+y*cos(roll);
     const Z=d-(Y*sin(tilt)+.006*cos(tilt));
     return [w*.5*Z+F*(X+side),h*.5*Z-F*(up+Y*cos(tilt)-.006*sin(tilt)),0,Z]
   };
   const p=anchor(0,0),basis=q=>q.map((v,i)=>v-p[i]);
   const matrix=[...basis(anchor(1,0)),...basis(anchor(0,1)),0,0,1,0,...p];
   layer.style.transform='matrix3d('+matrix.join(',')+')';layer.style.visibility='visible'
 }
 function draw(view,obscured){
   const s=state(),a=O.actors,hand=a.guiaMano,t=O.frame;
   hand.visible=false;
   if(!s||s.truck!=='listo'){previous=null;return}
   const own=s.boardOwner===s.i,atDock=s.boardOwner==null;
   const pickup=own&&previous?.dock,put=atDock&&previous?.own;
   if(!previous||previous.i!==s.i||previous.lot!==s.lot){
     entered=t-60;raise=own&&mode?1:0;from=null
   }else if(pickup||put){
     entered=t;from=put?previous.pose:null
   }
   if(!previous||previous.state!==s||!stamp)print(s);
   previous={own,dock:atDock,i:s.i,lot:s.lot,state:s};
   const elapsed=sim.reducirMovimiento?1:smooth((t-entered)/24);
   if(!own&&(!from||elapsed>=1)){from=null;raise=0;return}
   // Cada estado de la guía se interpola en tiempo de simulación. Una
   // pulsación en mitad del recorrido invierte el movimiento desde ahí.
   const dt=max(0,t-since);since=t;
   raise=sim.reducirMovimiento?Number(!!mode):clamp(raise+(mode?1:-1)*min(8,dt)/17);
   if(obscured&&!mode)return;
   const u=smooth(raise),[eye,yaw,pitch]=view,w=innerWidth,h=innerHeight;
   const F=.728*h*min(1,w/h/1.13),size=min(h*.928,w*1.164);
   const lowered=F*.345/min(.449*h,.39*w),reading=F*.347/size+.006;
   const walk=sim.reducirMovimiento?0:sim.player.gait||0,bob=walk*sin(2*sim.player.phase);
   const d=lerp(lowered,reading,u);
   const side=lerp(-w*.254*lowered/F+.008*walk*cos(sim.player.phase),min(.022,w*.025*reading/F),u);
   const up=lerp(-h*(w/h>1.30?.204:.247)*lowered/F+.006*bob,-.008,u);
   const tilt=lerp(-.46+.026*bob,-.064,u),roll=lerp(.145-.027*bob,.019,u);
   const z=up*sin(pitch)-d*cos(pitch);
   const pos=[eye[0]+side*cos(yaw)+z*sin(yaw),eye[1]+up*cos(pitch)+d*sin(pitch),eye[2]-side*sin(yaw)+z*cos(yaw)];
   const goal=from||{pos,yaw,tilt:pitch+tilt,roll},v=from?1-elapsed:elapsed;
   const start=-PI/2,angle=start+Math.atan2(sin(goal.yaw-start),cos(goal.yaw-start))*v;
   const p=[lerp(18.865,goal.pos[0],v),lerp(1.059,goal.pos[1],v)+.085*sin(PI*v),lerp(5.604,goal.pos[2],v)];
   O.pose(hand,...p,angle);hand.hand=v>.22;hand.pitch=lerp(start,goal.tilt,v);hand.roll=goal.roll*v;
   previous.pose={pos:p,yaw:angle,tilt:hand.pitch,roll:hand.roll};
   a.tablilla.visible=false;
   if(mode&&layer&&v===1)align(w,h,F,side,up,d,tilt,roll);
   // Apuntar y saludar se hacen con la derecha. Los gestos de dos manos
   // bajan la tabla por debajo del encuadre durante el gesto.
   const gesture=sim.scene.emote;
   if(gesture&&['no','estres','risa'].includes(gesture.kind)){
     const drop=.52*gesture.w;
     hand.door.y-=drop*cos(pitch);hand.tx-=drop*sin(pitch)*sin(yaw);hand.tz-=drop*sin(pitch)*cos(yaw)
   }
 }
 return api
};
