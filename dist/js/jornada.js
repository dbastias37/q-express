/* Una instancia por partida. El reloj y todos los comandos usan milisegundos
   de misión. Las decisiones no dependen del render ni de la tasa de sondeo. */
(()=>{
'use strict';
const copy=x=>JSON.parse(JSON.stringify(x)), vals=Object.values, ms=n=>Math.round(n*1000);
const fail=m=>{throw new Error(m)}, check=(ok,m)=>{if(!ok)fail(m)};
const slot=loc=>loc.split('.')[0], label=loc=>QX.sitios[loc]?.ignore||loc;
const point=QX.sitios,done=b=>['cliente','cargada','devuelta','extraviada','anulada'].includes(b.loc);
// Reglas compartidas por la jornada, la mira y las manos. Las acciones de red
// solo declaran la fuerza. El servidor decide masa, posición, gasto y contactos.
const tiro=QX.tiro={
 carga:1200,toque:220,umbral:65,
 estado:b=>Math.max(0,100-Math.round(100*(b.golpes||0)/(b.fragil?2:15))+(b.refuerzo?13:0)),
 costo:f=>Math.round(10*(.4+1.6*f*f))/10,
 ventana:p=>Math.round(280-1.7*p.life.stress),
 cansado:p=>p.life.stress>=75&&p.life.energy<=25,
 manos:(p,board)=>!p.life.held&&!p.life.offhand&&!p.receipt&&!p.bundle&&!p.label16&&!p.plan&&board!==p.id,
 zona:(x,z,y,fondo)=>x>.36&&x<19&&z>5.18&&z<fondo-.39&&(y===0||y===2.88)&&
   !(x>7.52&&x<10.3&&z>9.05&&z<15.65)&&!QX.enTramo(x,z)&&
   !(y===0&&QX.patio.nearScanner({x,z})&&x>QX.patio.scanner-.32),
 fragil(uid){
   // La misma guía conserva su condición al reintentar sin consumir el azar de la fila.
   let n=2166136261;
   for(const c of uid)n=Math.imul(n^c.charCodeAt(0),16777619);
   return (n>>>0)%100<15
 },
 viene(f,p){
   if(!f||f.owner===p.id||f.hit||f.bounce||Math.abs(f.base-p.y)>.2)return false;
   const x=f.x-p.x,z=f.z-p.z,d=Math.hypot(x,z);
   return d<Math.hypot(f.vx,f.vz)*.42+.7&&x*f.vx+z*f.vz<0&&
     -(Math.sin(p.yaw)*x+Math.cos(p.yaw)*z)>.45*d
 }
};
// La vista usa la misma salida, resistencia, gravedad y geometría que la
// jornada. Sólo el servidor decide posesión, daño, energía y recepciones.
tiro.apoyo=function(sim,s,b,x,z,y,fondo){
   if(!tiro.zona(x,z,y,fondo)||Math.abs(sim.floor(x,z,y)-y)>.03||
      QX.extra(s.upgrade==='mesa',x,z,y,s.facility)||sim.scene.puertas.some(v=>Math.hypot(x-v.x,z-v.z)<1.45))return false;
   const [w,d,h]=QX.tamanos[b.size];
   return !sim.scene.obstaculos.some(v=>v.y+v.h/2>y+.01&&v.y-v.h/2<y+h&&Math.abs(v.x-x)<(v.w+w)/2+.03&&Math.abs(v.z-z)<(v.d+d)/2+.03)&&
     !(s.boxes||vals(s.box)).some(q=>q.floor&&Math.hypot(q.floor.x-x,q.floor.z-z)<.69&&q.floor.y+QX.tamanos[q.size][2]>y+.01)
};
tiro.salida=function(sim,s,b,p,f,fondo,caida=false){
   const y=p.y,dx=-Math.sin(p.yaw),dz=-Math.cos(p.yaw);
   // Reservar un apoyo alcanzable por si se golpea una estantería o una puerta.
   const apoyo=[.63,.36,0].map(d=>({x:p.x+d*dx,z:p.z+d*dz,y})).find(q=>tiro.apoyo(sim,s,b,q.x,q.z,y,fondo));
   if(!apoyo)return false;
   const v=caida? .63 : 13.5*(.18+.82*f)/(1+.38*(Math.sqrt(Math.max(.02,b.g/1000)/2)-1)*.77);
   const ang=caida?-.78:Math.max(-1.1,Math.min(1.19,p.pitch||0));
   return {owner:p.id,t:s.clock,start:s.clock,base:y,apoyo,x:p.x,y:y+1.34,z:p.z,
     vx:v*dx*Math.cos(ang),vy:v*Math.sin(ang),vz:v*dz*Math.cos(ang),
     yaw:p.yaw,spin:1.4/(.76+.17*Math.sqrt(b.g/1000)),caida};
};
tiro.bloqueado=function(sim,s,b,x,y,z,base,fondo){
   const [w,d,h]=QX.tamanos[b.size],R=Math.max(w,d)/2,H=h/2;
   // La zona de juego comparte las restricciones del detector, el tramo y las puertas.
   return !tiro.zona(x,z,base,fondo)||QX.extra(s.upgrade==='mesa',x,z,base,s.facility)||
     sim.scene.puertas.some(v=>Math.hypot(x-v.x,z-v.z)<.75)||
     sim.scene.obstaculos.some(v=>Math.abs(v.y-y)<v.h/2+H&&Math.abs(v.x-x)<v.w/2+R&&Math.abs(v.z-z)<v.d/2+R)||
     (s.boxes||vals(s.box)).some(q=>q.floor&&Math.abs(q.floor.y+QX.tamanos[q.size][2]/2-y)<(QX.tamanos[q.size][2]+h)/2&&
       Math.hypot(q.floor.x-x,q.floor.z-z)<R+QX.tamanos[q.size][0]/2);
};
tiro.desplazar=function(sim,s,b,f,dx,dy,dz,fondo){
   const H=QX.tamanos[b.size][2]/2;
   const x=f.x+dx,z=f.z+dz,y=f.y+dy,base=f.base;
   if(tiro.bloqueado(sim,s,b,x,y,z,base,fondo)){
     f.vx*=-.19;f.vz*=-.19;f.vy=Math.min(0,f.vy);f.hit=true;
   }else{
     f.x=x;f.z=z;
     if(s.box&&tiro.apoyo(sim,s,b,x,z,base,fondo))f.apoyo={x,z,y:base}
   }
   f.y=y;
   if(y>base+2.77-H){f.y=base+2.77-H;f.vy=-Math.abs(f.vy)*.19}
   if(y<=base+H){
     if(f.bounce||f.vy>-.85)return false;
     f.y=base+H;f.bounce=true;f.vy*=-.19;f.vx*=.24;f.vz*=.24;f.spin*=-.34;return true
   }
   return true
};
tiro.impulso=function(f){
   f.t+=8;
   const dt=.008,k=.92**dt;
   f.vx*=k;f.vz*=k;f.vy=f.vy*k-9.81*dt;
};
function weigh(g,size){
 // Misma plataforma, apoyos, masa y umbral de estabilidad de Banco 02.
 const sc={p:QX.planta,actores:['c0','s0'].map(key=>({key,door:{}})),muestras:[{size}]};
 const driver=QX.operar({scene:sc,player:{}},undefined,undefined,true),q=driver.fresh(0,'peso',g,0);
 const {x,y,z}=driver.bascula;driver.put(q,'balanza',x,y,z,0,.12);
 for(let i=1;i<=160;i++){driver.tick();if(driver.peso.stable)return {g:driver.peso.g,delay:Math.ceil(i*1000/60)}}
 fail('No se estabilizó la balanza')
}
// Las hojas de entrada y salida también se abren al paso del público.
// Tanto las salas como el cliente consultan esta misma ventana de tiempo.
QX.paseos10=Object.freeze([75000,190000]);
// Las vistas de Personal, la ayuda y la acción de salida comparten el mismo estado.
QX.salidaDisponible=s=>s?.phase==='close'&&s.truck==='salio'&&(s.locked||!s.shift&&s.practice&&!s.one);
QX.puertaPublica=id=>id==='entrada'||id==='salida';
QX.pasoAbierto=(s,id)=>!(s.locked&&QX.puertaPublica(id))&&(!!s.doors[id]||(s.visitas?.[id]||0)>s.clock);
// Solo se admite un identificador de la tabla común. Las partidas previas a la
// edición 10 y las solicitudes desconocidas conservan los tiempos originales.
QX.nivel10=(r,id)=>r.dificultades.find(d=>d.id===id)||r.dificultades.find(d=>d.id==='normal');
// El mismo índice produce la misma jornada en una sala nueva o restaurada.
// El plan base conserva sus códigos y sus horarios para partidas anteriores.
QX.jornada10=(config,i)=>{
 if(i<2)return config.jornadas[i];
 const numero=i+1,doble=i%2===0,base=config.jornadas[i%2];
 const nombre=['Valle','Puerto','Altiplano','Bosque','Pampa','Bahía'][(i-2)%6]+' '+numero;
 const ajuste=3*(Math.floor((i-2)/2)%4);
 const tiempos=doble?[30+ajuste,65-ajuste,95,165+ajuste,230]:[30+ajuste,45+ajuste,95+ajuste,165-ajuste,230];
 const serie=code=>code[0]+(code[0]==='R'?numero:numero+1)+code.slice(-2);
 const cargaDeclarada=base.cargaDeclarada.map(d=>({...d,codigo:serie(d.codigo)}));
 const solicitudes=base.solicitudes.map((d,j)=>({...d,codigo:serie(d.codigo),enS:tiempos[j]}));
 const {codigo,canal}=cargaDeclarada[2];
 return {id:'jornada-'+numero,nombre,lote:String(numero).padStart(3,'0'),cargaDeclarada,
   cargaReal:base.cargaReal.map(serie),solicitudes,descarga:doble?{enS:tiempos[2],codigo,canal}:null}
};
// Los identificadores de ruta y el lote distinguen las cajas. Una boca B
// puede recibir varios bultos. Se conserva el plan anterior para reanudarlo.
QX.volumen15=i=>{
 // Limitar la descarga a ocho por estante L. Los envíos de mostrador
 // siguen aumentando, reutilizando espacios que quedan libres al cargar.
 const retiros=Math.min(24,i===0?3:4+2*i),envios=2+i;
 return {retiros,envios,total:retiros+envios}
};
QX.volumen13=i=>{
 const p=QX.planes[i];return p?{retiros:p.C,envios:p.E,total:p.C+p.E}:QX.volumen15(i)
};
QX.plan13=(config,i,level,practice=false)=>config.version>=16&&!practice&&QX.planes[i]?QX.semana16.crear(config,i,level):QX.plan15(config,i,level,practice);
QX.plan15=(config,i,level,practice=false)=>{
 const {retiros,envios,total}=practice?{retiros:1,envios:1,total:2}:QX.volumen15(i);
 const names=['Cordillera','Costa','Valle','Puerto','Altiplano','Bosque','Pampa','Bahía'];
 const cargaDeclarada=[],solicitudes=[];
 const create=(n,out)=>{
   const r=(n+i+(out?1:0))%3;
   const num=out&&n>=49?100+n-49:1+(i*13+n+(out?50:0))%99;
   const codigo=config.rutas[r].sigla+'-'+String(num).padStart(2,'0');
   const gramos=!i&&!out?[1720,4850,3160][n]:560+10*((49*i+97*n+(out?179:116))%502);
   return {codigo,canal:'B'+(r+1),gramos}
 };
 for(let n=0;n<retiros;n++)cargaDeclarada.push(create(n,false));
 // El primer turno entra al abrir. Espaciar los demás sin dejar pausas
 // largas entre pedidos. La capacidad de la sala regula el acceso real.
 let r=0,e=0,at=0;
 for(let j=0;j<total;j++){
   const env=practice?j===1:e<envios&&(j===1||r>=retiros||Math.floor((j+1)*envios/total)>e);
   const d=env?{...create(e,true),tipo:'envio',formato:['mediana','pequeña','grande'][(i+e++)%3]}:
     {codigo:cargaDeclarada[r++].codigo,tipo:'retiro'};
   solicitudes.push({...d,enS:at});
   at+=Math.max(6,13-i)+[0,4,2,1][(j+i)%4]
 }
 // Aumenta el tiempo total, pero se reduce el disponible por trámite.
 const duracion=level.duracionAtencionS+Math.round((total-5)*12);
 return {id:i<2?config.jornadas[i].id:'jornada-'+(i+1),nombre:practice?'Inducción':names[i%8]+(i>=2?' '+(i+1):''),
   lote:practice?'000':String(i+1).padStart(3,'0'),cargaDeclarada,
   cargaReal:cargaDeclarada.map(d=>d.codigo),solicitudes,duracion}
};
// Generar al abrir cada jornada, sin mutar el plan del resto de las salas.
// Un guardado anterior a la edición 12 conserva los turnos ya programados.
QX.planTurnos=(config,i,level,actual=true)=>{
 if(config.version>=13&&actual===true)return QX.plan13(config,i,level);
 const base=QX.jornada10(config,i);
 if(!actual||!level.enviosExtra?.length)return base;
 const extra=level.enviosExtra.map((d,j)=>({...d,tipo:'envio',codigo:'Q'+(i+2)+'0'+(3+j)}));
 return {...base,solicitudes:[...base.solicitudes,...extra].sort((a,b)=>a.enS-b.enS)}
};
function partida(config,{sim=null,state=null,speed=1,solo=false,one=false,practice=false,duoPractice=false,difficulty='normal',test=null,incidencias=true,arranque=null,apagones=false,nowMs=Date.now,emotes,trabajador=null,frenzy=false,onlineFrenzy=false}={}){
 const gestures=QX.gestos.session(nowMs,emotes);
 // Ambos jugadores operan sobre la misma jornada. Solo las manos y el bolsillo son personales.
 one=state?!!state.one:!!(solo&&one);
 let s=state||{day:0,history:[],money:0,upgrade:'',speed,solo,one,seq:0,rev:0,seen:{},doors:{},players:(one?[0]:[0,1]).map(id=>({id}))};
 // Solo la creación decide el tipo de sala. El tutorial no entrega premios.
 if(!state&&(solo?practice:duoPractice))s.practice=true;
 // Los cierres de la edición anterior pasan a ser traslados normales.
 if(config.version>=17&&s.day===20&&s.completed16)delete s.completed16;
 const training=!!s.practice;
 frenzy=state?!!state.frenzy:!!frenzy&&!training&&!test&&!arranque;
 if(frenzy){
   s.speed=1;s.difficulty=difficulty='normal';incidencias=apagones=false;
   onlineFrenzy=state?!!state.frenzy.online:onlineFrenzy
 }
 if(config.version>=16){
   s.nombres22??=QX.clientes22.crearNombres(!!state);
   const equipo=QX.clientes22.crearEquipo(s.nombres22);
   // El perfil pertenece al guardado. Reanudar o reiniciar recupera la
   // elección de esa campaña aunque se haya probado otra en el estudio.
   const ficha=state?s.players[0].trabajador22:trabajador;
   if(one&&!test&&!arranque&&ficha?.apariencia&&QX.apariencia){
     const elegido=QX.apariencia.trabajador(ficha.apariencia,ficha.nombre);
     s.players[0].trabajador22=elegido;
     if(s.inicio16?.players?.[0])s.inicio16.players[0].trabajador22=copy(elegido)
   }
   // El mismo compañero en la sala, en cada vista y al reintentar un día.
   for(const p of s.players)p.trabajador22??=equipo[p.id];
   for(const p of s.inicio16?.players||[])p.trabajador22??=s.players[p.id].trabajador22
 }
 const power=QX.energia;
 if(!state&&apagones&&!training)s.apagones=true;
 if(!state&&!training){
   s.incidencias=incidencias;
   if((solo&&one||test?.power)&&test&&QX.planes[test.day]){s.day=test.day;s.test={tour:!!test.tour,power:!!test.power,...test.patio&&{patio:true}}}
   if(arranque&&!test){
     s.day=arranque.day;s.history=arranque.history;s.money=arranque.money;s.upgrade=arranque.upgrade;
     s.players[0].life=arranque.life;s.reviews=arranque.reviews;s.migrated=true
   }
 }
 let cierreOriginal=null;
 const campaña=()=>s.edition>=16&&!training;
 const sede=()=>campaña()?QX.mapa(s.day):QX.sedes[0];
 const dia=()=>QX.planes[s.day];
 const saldo=()=>({facility:s.facility,nextGood:s.nextGood,money:s.money,reviews:s.reviews,players:s.players,upgrade:s.upgrade,goods:s.goods,previous:s.previous});
 

 // El ID 0 es una elección válida. La muestra queda anotada incluso si
 // el jugador la consume, la guarda, la deja en el mesón o la desecha.
 if(training&&one)s.samples??={ocho:null,dopamine:null};
 const level=QX.nivel10(config.reglas,training?'normal':state?s.difficulty:difficulty);
 s.difficulty=level.id;
 const r={...config.reglas,...level},levels=r.presion,orange=ms(level.naranja),red=ms(level.rojo),leave=ms(r.abandonoS);
 let end=ms(r.duracionAtencionS);
 const modern=()=>s.edition>=13,morning=()=>modern()&&s.openAt==null;
 // El historial viaja con la partida, también en una sala recuperada.
 // Las tres opiniones anteriores cuentan hasta que salgan de las ocho últimas.
 s.reviews??=training?[]:[
   {id:1,day:0,name:'Mario L.',stars:3,code:'',text:'El local es bonito. Me costó encontrar dónde retirar.'},
   {id:2,day:0,name:'Renata P.',stars:3,code:'',text:'Solo pasé a preguntar un precio y terminé sacando número.'},
   {id:3,day:0,name:'Cecilia R.',stars:2,code:'',text:'Firmé el reclamo por una caja que, según ellos, ya había retirado. Sigo esperando.'}
 ];
 function rating(){
   const recent=s.reviews.slice(-8);
   return recent.length?Math.round(recent.reduce((a,v)=>a+v.stars,0)*10/recent.length)/10:null
 }
 function review(stars,code,options){
   if(training)return;
   const names=['Trinidad V.','Felipe C.','Tamara S.','Nicolás A.','Camila B.','Hugo M.','Sofía L.','Mateo J.','Josefa T.','Gabriel P.','Francisca G.','Andrés Z.','Isidora O.','Emilio F.','Antonia R.','Simón N.','Laura D.'];
   const id=(s.reviews.at(-1)?.id||0)+1;
   const o=code&&s.orders.find(v=>v.code===code),person=o&&customer(o);
   s.reviews.push({id,day:s.day+1,name:person?.nombre||names[(id*7)%names.length],stars,code,
    text:stars===5&&person?person.resena:options[(id+s.day)%options.length]});
   if(s.reviews.length>64)s.reviews.shift();
   log('opinion',code,stars)
 }
 function clientReview(o){
   if(training)return;
   if(o.state==='abandono')return review(1,o.code,['Me fui sin que me atendieran. No vuelvo a hacer esta fila.','Pedí permiso en la pega para venir y me fui con las manos vacías.']);
   const delay=stage(o);
   if(delay===2)return review(2,o.code,['Me atendieron recién cuando reclamé en la ventanilla.','Me dio tiempo de leer todos los carteles. Dos veces.']);
   if(delay===1)return review(4,o.code,['La espera se hizo larga, pero resolvieron todo a la primera.','Tuve que esperar un rato. Muy amable la persona del mesón.']);
   review(5,o.code,o.type==='retiro'?['Dije el código y ya tenían mi caja lista. ¡Así da gusto!','Mi pedido estaba impecable. Alcancé a tomar la micro de vuelta.','Entré, retiré y salí en un ratito. Excelente atención.']:['Pesaron la caja y revisaron el destino conmigo. ¡Todo clarito!','Traje un regalo para mi mamá. Lo etiquetaron al tiro.','La guía salió en un segundo y me confirmaron la ciudad.'])
 }
 function passerReview(){
   if(s.damage.length)return review(2,'',['Pasé frente al local y vi una ventana trizada. Ojalá la reparen pronto.']);
   if(boxes().some(b=>b.floor&&b.floor.y<2))return review(3,'',['Pasé por fuera y vi cajas tiradas en el piso.','Se ven paquetes en el suelo desde la entrada. Cuesta pasar.']);
   if(active().some(o=>stage(o)>0)||!modern()&&active().length>1)return review(3,'',['Iba a entrar a cotizar, pero vi la fila y seguí de largo.','Pasé dos veces y seguían esperando en el mesón.']);
   return review(5,'',['Pasé por fuera y se veía todo ordenado. Voy a traer mis envíos acá.','Miré por la ventana. El pasillo estaba despejado y la fila avanzaba rápido.','Se nota el orden desde la calle. Hasta se ve el tablero de turnos.'])
 }
 const first=config.jornadas[0];
 const lesson=training&&{...first,nombre:'Inducción',lote:'000',
   cargaDeclarada:first.cargaDeclarada.slice(0,1),cargaReal:first.cargaReal.slice(0,1),
   solicitudes:[first.solicitudes.find(o=>o.tipo==='retiro'),first.solicitudes.find(o=>o.tipo==='envio')]};
 const plan=()=>campaña()?s.plan16||QX.semana16.crear(config,s.day,level,s.incidencias!==false):modern()?QX.plan15(config,s.day,level,training):lesson||QX.planTurnos(config,s.day,level,s.edition>=12?12:false);
 let current=plan();end=ms(current.duracion??r.duracionAtencionS);
 const customer=o=>{
   const ficha=o.perfil||config.clientes?.[o.type]?.[o.person],b=s.box[o.code];
   if(o.especial22){
     const quien=QX.clientes22.dialogoEspecial(o);
     if(b?.pack)quien.entrada+=' ¿Me lo embalas para {ciudad}?';
     return quien
   }
   if(o.articulo22!=null)return QX.clientes22.dialogo(o,b?.pack);
   const who=ficha&&o.nombre22?{...ficha,nombre:o.nombre22}:ficha;
   if(o.perfil)return {...who,entrada:who.entrada+(b?.pack?' '+QX.embalaje.text(b.pack,'{ciudad}'):o.type==='envio'?' Va a {ciudad}.':'')};
   if(!who||!b?.pack)return who;
   return {...who,entrada:QX.embalaje.text(b.pack,'{ciudad}'),
    despedida:'¡Gracias por embalarlo! Me quedo con el recibo.',
    resena:'Llegué sin caja y me ayudaron a embalar todo. Hasta rellenaron los huequitos.'}
 };
 function conversation(o){
   const who=customer(o);
   if(!who||!o.win)return;
   return {name:who.nombre,text:who.entrada.replace('{ciudad}',config.rutas[s.box[o.code].center].nombreProvisional)}
 }
 const day=()=>current,boxes=()=>vals(s.box),active=()=>s.orders.filter(o=>o.out==null);
 const qAt=loc=>boxes().find(b=>b.loc===loc),paper=i=>boxes().find(b=>b.guide?.loc==='papel'+i),hand=i=>qAt('mano'+i);
 const declared=()=>day().descarga&&s.t<ms(day().descarga.enS)?day().cargaDeclarada.slice(0,2):day().cargaDeclarada;
 const loaded=()=>declared().every(d=>!s.box[d.codigo]||s.box[d.codigo].received);
 const stage=o=>frenzy?o.level:modern()?(o.calledAt!=null&&s.t-o.calledAt>=red+(campaña()?sede().i*5500+(s.box[o.code].pack?22000:0):0)?1:0):s.t-o.at>=red?2:s.t-o.at>=orange?1:0;
 const ready=()=>!!(s.order&&s.boardOwner==null&&s.truck==='listo'&&s.list&&s.sent&&compare().every(a=>a.ok)&&
   declared().every(d=>!s.box[d.codigo]||/^L[1-9]\./.test(s.box[d.codigo].loc)));
 const log=(kind,code='',v=0,priv=null,reward=null)=>{
   s.events.push({id:++s.seq,kind,code,v,at:s.clock,priv,...reward&&{reward}});if(s.events.length>40)s.events.shift()
 };
 function item(d,size,kind){
   const id=d.codigo,fragil=!training&&modern()&&tiro.fragil(day().lote+'-'+id);
   return s.box[id]={id,uid:day().lote+'-'+id,g:d.gramos,size,kind,...fragil&&{fragil},channel:d.canal,center:+d.canal.slice(1)-1,loc:kind==='R'?'camion':'turno',trace:[]}
 }
 function place(b,loc,floor){
   const old=b.loc;
   delete b.flight;
   if(old.startsWith('mano'))delete s.players[+old.at(-1)].agarre;
   delete b.estiba;delete b.alturaEstiba;
   if(b.return21)delete b.return21;
   b.loc=loc;b.floor=floor||null;b.trace.push([s.clock,loc]);
   if(old.startsWith('piso'))for(const q of boxes())if(q.floor?.base===b.id){
    q.floor.base=null;q.floor.y=b.floor?.y||(+q.floor.y>2.85?2.88:0);
   }
   if(loc.startsWith('L')&&!b.first)b.first=slot(loc);
   if(loc.startsWith('a')&&/^a\d$/.test(loc))b.inStore=true
 }
 function prepare(start=null){
   gestures.events.length=0;
   delete s.powerCheckpoint;
   s.edition=config.version>=17?17:config.version>=16?16:config.version>=15?15:config.version>=14?14:config.version>=13?13:12;
   s.drawers=s.packPlan=null;
   // Las boletas cerradas retienen folios, pagos e incidencias. Los objetos físicos
   // y los registros de pasos ya no participan en un turno posterior.
   if(s.edition>=17)for(const h of s.history){delete h.parcels;delete h.book;delete h.orders}
   s.plan16=null;s.cases=null;s.pendingLabel=null;s.observed16=false;
   if(campaña()){
     s.plan16=start?.plan||QX.semana16.crear(config,s.day,level,s.incidencias!==false);
     if(!frenzy&&!start?.plan)QX.clientes22.programarEspecial(s.plan16,s.day,s.nombres22.semilla);
     s.cases=copy(s.plan16.casos);delete s.reason;s.attempt=(s.attempt||0)+1
   }
   if(s.edition>=14&&!training&&s.day>=2){
     s.drawers=Object.fromEntries(sede().envios.map(w=>[w,{open:false,at:-1000}]));
     s.packPlan=s.plan16?.pack||QX.embalaje.generate(s.day,QX.volumen15(s.day).envios)
   }
   current=plan();end=ms(current.duracion??r.duracionAtencionS);
   if(modern())Object.assign(s,{openAt:null,flip:null,people:[],lastStep:0,handOff:null,nextArrival:0});
   s.patioManual=false;s.cameraStops=[];
   s.lastPasser=0;
   // Los identificadores de acciones pertenecen a una jornada concreta.
   s.seen={};
   Object.assign(s,{phase:'prep',t:0,clock:0,orders:[],box:{},events:[],trip:[],costs:[],docs:{},draft:{},list:null,sent:null,
    bill:[],numbers:s.day>0,truck:'fuera',truckAt:0,order:false,boardOwner:null,
    damage:[],visitas:{},locked:false,closed:s.players.map(()=>false),votes:s.players.map(()=>null),doors:{},admission:true,issued:0,logbook:[],saved:false});
   for(const p of s.players){delete p.impacto;delete p.agarre}
   for(let p of s.players)Object.assign(p,QX.inicioOperador(p.id),{punched:false,receipt:null,bundle:null,label16:null});
   // El saldo del inicio ya incluye el sueldo y las compras de días anteriores.
   if(start)Object.assign(s,start.saldo);
   else QX.tienda.reset(s);
   if(training&&one)s.samples={ocho:null,dopamine:null};
   if(!frenzy)for(let [i,d] of declared().entries())if(day().cargaReal.includes(d.codigo)){
      const b=item(d,(modern()?[1,2,0]:[1,2,1])[i%3],'R');
      if(s.cases?.R?.code===b.id)b.rotulo=s.cases.R.falso;
      if(campaña()&&s.day===6&&i<3){b.wrap='Foto de curso';b.size=1}
      if(campaña()&&s.day===15&&(!i||i===25)){b.wrap='Regalo';b.size=2}
   }
   if(campaña())QX.mejoras.reset(s,item);
   if(s.test?.tour){
     s.money=900;
     Object.assign(s.players[0],{x:16.85,z:-3.41,y:0,yaw:Math.PI,pitch:.085,punched:true});
     Object.assign(s,{phase:'live',truck:'listo',doors:{despacho:true,personal:true}});
   }
   if(s.test?.patio){
     Object.assign(s,{phase:'live',truck:'listo',order:true,doors:{personal:true,despacho:true}});
     Object.assign(s.players[0],{x:6.84,y:0,z:12.05,yaw:Math.PI,pitch:0,punched:true});
     for(let n=0;n<3;n++){
       const d={codigo:'RUTA-'+(101+n),gramos:1820+350*n,canal:'B'+(n+1)};
       const b=item(d,n,'Q');b.accepted=true;b.guide={code:b.id,g:b.g,center:n,loc:'pegada'};place(b,'t'+n)
     }
   }
   if(campaña()&&s.apagones){
     s.power=power.fresh(s,end,true);
     if(s.test?.power)drill()
   }
   if(training)s.attempt=(s.attempt||0)+1;
   if(frenzy)setupFrenzy();
   if(campaña()||training)s.inicio16=copy(saldo())
 }
 // Frenesí mantiene las mismas cajas y ventanillas durante los viajes.
 // Solo el manifiesto, las marcas y la planilla son propios de cada camión.
 function setupFrenzy(){
   const f=s.frenzy={online:onlineFrenzy,prep:120000,limit:180000,ready:s.players.map(()=>!onlineFrenzy),
     serial:0,round:0,delivered:0,accepted:0,loaded:0,returnsAt:null};
   end=f.limit;
   Object.assign(s,{phase:onlineFrenzy?'prep':'live',doors:{despacho:true,personal:true},numbers:true});
   for(const p of s.players){
     p.punched=!onlineFrenzy;
     p.life.balance=p.life.earned=QX.tienda.salary
   }
   s.facility.locker=QX.mejoras.newLocker();
   manifest(true)
 }
 function parcel(out){
   const n=++s.frenzy.serial,k=(n-1)%config.rutas.length;
   const sizes=['pequeña','mediana','grande'];
   return {codigo:config.rutas[k].sigla+'-'+String(n).padStart(2,'0'),canal:'B'+(k+1),
     gramos:560+10*((97*n+(out?179:116))%502),...(out?{formato:sizes[(n+1)%3]}:{})}
 }
 function manifest(initial){
   const f=s.frenzy;s.patioManual=false;s.doors.furgon=false;
   for(const b of boxes()){delete b.estiba;delete b.alturaEstiba}
   // No serializar todo el historial de la sesión en cada sincronización.
   // Conservar al cliente hasta el final de su animación de salida.
   const present=new Set(s.people.map(p=>p.no));
   s.orders=s.orders.filter(o=>o.out==null||present.has(o.no));
   const visible=new Set(s.orders.map(o=>o.code));
   for(const b of boxes())if(done(b)&&!visible.has(b.id))delete s.box[b.id];
   s.costs=[];
   const stock=boxes().filter(b=>b.kind==='R'&&!done(b)).length;
   // Reservar espacio para los envíos y no acumular retiros sin cliente.
   const n=initial?9:Math.min(3,Math.max(0,12-stock));
   const rows=Array.from({length:n},()=>parcel(false));
   current=s.plan16={nombre:'Frenesí',lote:String(++f.round).padStart(3,'0'),
     cargaDeclarada:rows,cargaReal:rows.map(d=>d.codigo),solicitudes:[],casos:{},asignado:true};
   Object.assign(s,{docs:{},draft:{},list:initial?{}:null,sent:initial?{}:null,
     saved:initial,boardOwner:null,order:initial,logbook:[],truck:initial?'listo':'entrando',truckAt:s.clock});
   rows.forEach((d,j)=>{
     const b=item(d,[1,2,0][(j+f.round)%3],'R');
     if(!initial)return;
     const key='L'+(b.center+1);
     place(b,key+'.'+[5,6,4][Math.floor(j/3)]);
     b.received=b.inStore=true;
     s.list[b.id]=s.docs[b.id]='Conforme';
     s.sent[b.id]=s.draft[b.id]=key
   });
   if(!n){s.list={};s.sent={};s.saved=true}
 }
 function startCountdown(){
   const f=s.frenzy;
   f.prep=s.clock;
   for(let j=0;j<QX.planta.turnos.length;j++)admitFrenzy(true);
   s.flip={at:s.clock,open:true,i:0};
   log('cuenta')
 }
 function depart(){
   s.truck='saliendo';s.truckAt=s.clock;
   s.frenzy.returnsAt=s.clock+240000;
   log('salida')
 }
 function admitFrenzy(seated=false){
   if(!seated&&(s.t<s.nextArrival||!QX.fila13.available(s)))return;
   const waiting=active().filter(o=>!o.win);
   const pickup=boxes().find(b=>b.kind==='R'&&b.inStore&&!b.assigned&&!done(b)&&
     (b.first||b.direct)&&(!declared().some(d=>d.codigo===b.id)||s.sent&&compare().every(a=>a.ok)));
   const rCount=waiting.filter(o=>o.type==='retiro').length;
   // Mantener sitio para las llegadas del siguiente viaje.
   const take=pickup&&rCount<=waiting.length-rCount;
   if(!take&&waiting.length-rCount>=4)return;
   if(take)pickup.assigned=true;
   const d=take?{tipo:'retiro',codigo:pickup.id}:{tipo:'envio',...parcel(true)};
   issue({...d,enS:s.t/1000});s.issued++;
   if(seated){
     const p=s.people.at(-1),[x,z]=QX.planta.turnos[p.seat];
     Object.assign(p,{step:'sentado',x,z:z+.04,sit:1,yaw:Math.PI})
   }
   s.nextArrival=s.t+6000
 }
 function tickFrenzy(){
   const f=s.frenzy;
   if(morning()&&s.clock>=f.prep&&!s.people.length)startCountdown();
   if(morning()&&s.clock>=f.prep+3000){
     s.openAt=s.clock;s.t=0;
     log('apertura');depart()
   }
   if(f.returnsAt!=null&&s.truck==='salio'&&s.clock>=f.returnsAt-ms(r.maniobraS))manifest(false);
   if(s.truck==='listo'&&f.returnsAt!=null)f.returnsAt=null
 }
 function pressure(){
   if(s.t>=end){lose('tiempo');return}
   for(const o of active()){
     if(o.calledAt==null)continue;
     const age=s.t-o.calledAt;
     const level=age>=red?2:age>=orange?1:0;
     if(level>o.level){
       o.level=level;log(levels[level].estado,o.code,levels[level].pitidosPrivados);
       if(level===2)log('protesta',o.code,o.win)
     }
     // La espera sentada no rompe el vidrio. Una llamada repetida no reinicia el plazo.
     const hit=r.golpesDesdeRojoS[o.hits];
     if(hit!=null&&age>=red+ms(hit)){
       o.hits++;s.damage.push(o.win);QX.tienda.peak(s,3);log('golpe',o.code,o.win);
       if(s.damage.length>=r.resistenciaVentana){lose('ventana');return}
     }
   }
 }
 function truckTasks(){
   if(!s.order)return ['Recibir orden en D1'];
   const tasks=[];
   for(const a of compare())if(!a.ok)tasks.push(a.code+' · '+a.why);
   if(s.boardOwner!=null)tasks.push('Devolver la tablilla en D1');
   for(const b of boxes())if(b.kind==='Q'&&b.accepted&&!done(b))tasks.push(b.id+' · Cargar por '+b.channel);
   if(s.trip.length)tasks.push('Tránsito en curso');
   return tasks
 }
 // El historial y el inicio de jornada no cambian durante el corte. La copia
 // vive en el guardado de la autoridad, nunca en las vistas de los clientes.
 function saveCheckpoint(){
   const {history,inicio16,seen,events,powerCheckpoint,...turn}=s;
   s.powerCheckpoint=copy(turn)
 }
 function canCheckpoint(){
   return !!s.powerCheckpoint&&power.off(s)&&(s.phase==='live'||s.phase==='lost'&&s.reason==='apagon')
 }
 function restartCheckpoint(){
   if(!canCheckpoint())return false;
   const {attempt,rev,seq}=s;
   Object.assign(s,copy(s.powerCheckpoint),{attempt:attempt+1,rev,seq,events:[],seen:{}});
   delete s.reason;
   gestures.events.length=0;
   current=s.plan16;
   if(s.drawers)s.packPlan=current.pack;
   power.resetBoards(s);
   for(const p of s.players){
     Object.assign(p,power.spawn(s.one?Number(p.y>2.1):p.id));
     delete p.umbral
   }
   log('apagado');
   return true
 }
 function restartDay(){
   if(!s.inicio16)return false;
   const inicial=copy(s.inicio16);
   if(inicial.previous?.status==='reclamo'&&s.history.at(-1)?.cases?.G?.id===inicial.previous.id)
     s.history.at(-1).cases.G.status='reclamo';
   if(frenzy){
     // En una sala ya estamos los dos. Volver al inicio sin esperar otra invitación.
     const online=onlineFrenzy;
     onlineFrenzy=false;prepare({saldo:inicial});onlineFrenzy=online;s.frenzy.online=online
   }else prepare({saldo:inicial,plan:copy(s.plan16)});
   return true
 }
 // En plena partida sólo el anfitrión o el acuerdo de la sala permite reiniciar.
 function restart(kind='day'){
   if(!['prep','live','close'].includes(s.phase))return false;
   if(!(kind==='checkpoint'?restartCheckpoint():restartDay()))return false;
   s.rev++;
   return true
 }
 // El banco usa la misma jornada y la misma cola. No escribe en el progreso.
 function drill(){
   Object.assign(s,{phase:'live',truck:'listo',order:true,doors:{despacho:true,personal:true},
     list:{},sent:{},openAt:0,clock:0,power:{...s.power,next:1800,limit:1}});
   let n=0;
   for(const d of declared()){
     const b=s.box[d.codigo];
     if(!b){s.list[d.codigo]=s.sent[d.codigo]='Falta';continue}
     const key='L'+(1+n%3);place(b,key+'.'+Math.floor(n++/3));b.received=true;b.inStore=true;
     s.list[b.id]=s.docs[b.id]='Conforme';s.sent[b.id]=s.draft[b.id]=key
   }
   s.facility.locker=QX.mejoras.newLocker();
   s.facility.bot={...QX.mejoras.freshBot(),x:6.7,z:7.6,enabled:true};
   for(const p of s.players)Object.assign(p,{punched:true},power.spawn(p.id));
   admit()
 }
 // Conversión única para salas y ensayos guardados antes de la edición 07.
 if(state&&s.moneda!=='CLP'){
   const convert=v=>{if(v)for(const k of ['balance','spent','earned'])if(Number.isFinite(v[k]))v[k]*=250};
   for(const p of s.players)convert(p.life);
   for(const h of s.history||[])for(const wage of h.wages||[])convert(wage)
 }
 s.moneda='CLP';
 // Una sala guardada con un permiso vencido conserva el trabajo y las firmas.
 // El fichaje incompleto de la interfaz anterior se repite en el lector.
 if(state&&('deadline' in s||s.players.some(p=>'role' in p||'ready' in p))){
   for(const k of ['met','swaps','deadline','expired','reboot','fallCount'])delete s[k];
   for(const p of [...s.players,...(s.inicio16?.players||[])]){
     if(s.phase==='prep'&&p.ready===false)p.punched=false;
     delete p.ready;delete p.role
   }
   if(s.phase==='prep'&&s.players.every(p=>p.punched))for(const p of s.players)p.punched=false;
   s.events=(s.events||[]).filter(e=>!['relevo','caida','permiso','encuentro','activo'].includes(e.kind))
 }
 if(!state)prepare();else if(!s.players[0].life)QX.tienda.reset(s);
 if(frenzy)end=s.frenzy.limit;
 // Las salas anteriores guardaban la orden y sus marcas, sin portador.
 // Su tablilla queda disponible en D1 y el acuse se conserva.
 if(!s.order||s.truck!=='listo'||!Number.isInteger(s.boardOwner)||!s.players[s.boardOwner])s.boardOwner=null;
 // Una partida guardada con gente en la fila conserva sus turnos, pasos y asientos.
 if(state)for(const p of s.people||[])if(p.base==null){
   const o=s.orders.find(o=>o.no===p.no);
   if(o)Object.assign(p,QX.clientes22.apariencia(o))
 }
 for(const player of s.players)player.life.pocket??=[];
 s.cameraStops??=[];
 if(campaña())QX.mejoras.ensure(s,item);
 if(campaña()&&state&&apagones&&!s.power){
   s.apagones=true;s.power=power.fresh(s,end,true);s.power.next+=s.t
 }
 if(state&&s.power)power.migrate(s);
 // Guardados anteriores a los puntos de control. La derrota ya había borrado
 // la fila, pero cada turno aún conserva su código y la ventanilla asignada.
 if(state&&power.off(s)&&!s.powerCheckpoint&&(s.phase==='live'||s.reason==='apagon')){
   saveCheckpoint();
   const cp=s.powerCheckpoint;
   cp.openAt+=cp.clock-cp.power.cut;cp.t=cp.clock-cp.openAt;
   if(cp.phase==='lost'){
     cp.phase='live';cp.admission=cp.issued<cp.plan16.solicitudes.length;
     for(const o of cp.orders)if(o.state==='abandono'&&o.out===s.t){
       delete o.out;delete o.points;o.state=o.win?'llamado':'fila';
       QX.fila13.enter(cp,o);
       const p=cp.people.at(-1);
       if(o.win)Object.assign(p,{win:o.win,x:QX.sitios['v'+o.win].x,z:3.20,step:'atencion',seat:null});
       else Object.assign(p,{x:QX.planta.turnos[p.seat][0],z:QX.planta.turnos[p.seat][1]+.04,step:'sentado',sit:1})
     }
   }
 }
 function issue(d){
   if(d.tipo==='retiro'&&!s.box[d.codigo])return;
   const index=frenzy?(d.tipo==='retiro'?s.frenzy.delivered:s.frenzy.accepted)+
     active().filter(o=>o.type===d.tipo).length:s.orders.filter(o=>o.type===d.tipo).length;
   const count=config.clientes?.[d.tipo]?.length||1;
   // El primer turno de la campaña no repite a la persona de la inducción.
   let person=training?count-1:d.persona??((index+s.day*(d.tipo==='retiro'?3:level.enviosExtra?4:2))%count);
   if(campaña()&&!d.perfil&&d.npc22==null){
     const seen=new Set(s.people.map(p=>s.orders.find(o=>o.no===p.no)).filter(o=>o&&!o.perfil&&o.type===d.tipo).map(o=>o.person));
     for(let n=0;n<count&&seen.has(person);n++)person=(person+1)%count
   }
   if(d.tipo==='envio'){
     const b=item(d,Math.max(0,['pequeña','mediana','grande'].indexOf(d.formato)),'Q');
     if(s.packPlan?.[index]){
       b.pack=QX.embalaje.create(s.packPlan[index]);
       b.size=1;b.g=b.pack.net+b.pack.tare
     }
     // La declaración pertenece a la persona. La masa física de la caja no cambia.
     const delta=[-180,260,-90,140][(s.day+Math.floor(index/2))%4];
     b.declared=b.g+(!training&&(index+s.day)%2?delta:0)
   }
   const no='A'+String(r.primerNumero+(frenzy?s.issued:s.orders.length)).padStart(3,'0');
   const {npc22,articulo22,frase22}=d;
   const orden={id:day().lote+'-'+no,no,person,...d.perfil&&{perfil:d.perfil},
     ...d.especial22&&{especial22:d.especial22},
     ...npc22!=null&&{npc22},...articulo22!=null&&{articulo22},...frase22!=null&&{frase22},
     code:d.codigo,type:d.tipo,at:ms(d.enS),hits:0,level:0,win:0,state:'fila'};
   if(s.edition>=16&&s.nombres22)orden.nombre22=QX.clientes22.nombreVisita(s,orden);
   s.orders.push(orden);
   if(modern())QX.fila13.enter(s,s.orders.at(-1));
   (s.visitas??={}).entrada=s.clock+3600;log('turno',d.codigo,no)
 }
 function call(w){
   check(Number.isInteger(w)&&w>=1&&w<=sede().ventanas,'Ventanilla inválida');
   const existing=active().find(o=>o.win===w);
   if(modern()&&existing){
     const p=s.people.find(p=>p.no===existing.no);
     if(p.step!=='atencion')QX.fila13.call(p,w);
     log('llamar',existing.code,w);return existing.no+' · Nueva llamada en '+QX.numero(w)
   }
   check(!existing,'Termina el trámite activo en la '+QX.numero(w));
   const o=active().find(o=>!o.win&&(o.type==='retiro')===QX.retiro(w));
   check(o,'No hay más turnos para esta ventanilla');o.win=w;o.state='llamado';
   if(modern()){o.calledAt=s.t;QX.fila13.call(s.people.find(p=>p.no===o.no),w)}
   log('llamar',o.code,w);return o.no+' · '+o.code+' en '+QX.numero(w)
 }
 function debit(code,cause,cost){
   if(!s.costs.some(c=>c.code===code&&c.cause===cause))s.costs.push({code,cause,cost})
 }
 function award(b){
   if(frenzy)return;
   if(s.bill.some(a=>a.code===b.id))return;
   const salud=tiro.estado(b);
   if(!training&&salud<=tiro.umbral){
     delete b.opinionPendiente;
     const multa=Math.round(12*(1-salud/100));
     s.bill.push({code:b.id,value:0});
     debit(b.id,'Caja estropeada',multa);
     const pedido=s.orders.find(o=>o.code===b.id);
     if(pedido){pedido.points=0;pedido.estropeada=true}
     // Un envío pudo recibir opinión en ventanilla antes de llegar al camión.
     s.reviews=s.reviews.filter(v=>v.day!==s.day+1||v.code!==b.id);
     review(1,b.id,[b.refuerzo?'Mi caja llegó aplastada y cubierta de cinta. El pedido está estropeado.':
       b.fragil?'La caja decía FRÁGIL y llegó estropeada. El contenido venía golpeado.':
       'Mi caja llegó estropeada, con las esquinas hundidas y el cartón aplastado.']);
     log('estropeada',b.id,multa);return
   }
   if(b.opinionPendiente){
     const pedido=s.orders.find(o=>o.code===b.id);
     if(pedido)clientReview(pedido);
     delete b.opinionPendiente
   }
   const value=b.kind==='R'?r.creditosPorRetiroEntregado:r.creditosPorEnvioCargado;
   s.bill.push({code:b.id,value});
   if(!training&&!s.test){
     const part=QX.tienda.bonus/s.players.length;
     for(const {life} of s.players){life.balance+=part;life.earned+=part}
     // La sucursal comparte el prestigio. La boleta muestra solo el bono de cada jugador.
     if(!s.mejorando)return {prestige:value,bonus:part}
   }
 }
 function serve(o){
   check(o&&o.out==null&&(modern()||s.t-o.at<leave),'El turno ya terminó');
   o.color=levels[stage(o)].estado;o.points=levels[stage(o)].puntos;o.state='atendido';o.out=o.served=s.t;
   const b=s.box[o.code];
   if(!frenzy){
     if(tiro.estado(b)>tiro.umbral)clientReview(o);
     else if(b.kind==='Q')b.opinionPendiente=true
   }
   let reward;
   if(b.kind==='R'){
     // La primera repisa, si se usó, nunca cambia. Una entrega desde el
     // canal o la mesa queda identificada en el borrador de Despacho.
     if(!b.first){b.direct=true;s.draft[b.id]='Directo';s.saved=false}
     place(b,'cliente');reward=award(b)
   }else b.accepted=true;
   if(frenzy){
     const f=s.frenzy;
     if(b.kind==='R')f.delivered++;else f.accepted++;
     end=f.limit+=45000;
     reward={seconds:45,kind:b.kind}
   }
   if(modern()){
     QX.fila13.finish(s,o);
     // Si se vacía la fila antes de lo previsto, adelantar al próximo cliente.
     if(!active().length)s.nextArrival=Math.min(s.nextArrival,s.t+3500)
   }
   (s.visitas??={}).salida=s.clock+(o.win===1?4000:11000);
   log('atendido',o.code,!frenzy&&tiro.estado(b)<=tiro.umbral?'Mi caja está estropeada.':customer(o)?.despedida||'',null,reward);
   return o.code+' · '+(b.kind==='Q'?'Envío aceptado':'Retiro entregado')
 }
 function abandon(o){
   (s.visitas??={}).salida=s.clock+(o.win===1?4000:11000);o.out=s.t;o.state='abandono';o.points=0;
   if(!frenzy)clientReview(o);
   QX.tienda.peak(s,6);debit(o.code,'Reclamo',r.multaPorReclamo);
   const b=s.box[o.code];
   if(b.kind==='R'){b.pass='DEV-'+b.uid;log('devolucion',o.code,b.channel)}
   else{b.guide=null;b.scale=null;place(b,'anulada');log('envio_cancelado',o.code)}
 }
 function transfer(b,from,to){
   const ch=[from,to].filter(Boolean);
   check(!s.trip.some(j=>ch.includes(j.from)||ch.includes(j.to))&&!ch.some(c=>qAt(c)),'Canal reservado · Retiren la caja del otro extremo');
   const dur=ms(ch.some(k=>k[0]==='t')?r.transitoBS:ch[0][0]==='b'?r.transitoBS:r.transitoAS);
   s.trip.push({id:b.uid+'-'+s.seq,code:b.id,from,to,start:s.clock,until:s.clock+dur});
   place(b,'transito');log('canal',b.id,label(ch[0]));return b.id+' · En tránsito por '+label(ch[0])
 }
 // Sólo los bultos aún presentes en el vehículo reservan una posición.
 function arrangeCargo(){
   const stored=boxes().filter(b=>b.loc==='camion'||b.estiba!=null);
   const occupied=new Set(stored.filter(b=>b.estiba!=null).map(b=>b.estiba));
   for(const b of stored)if(b.estiba==null){
     const slot=QX.patio.slots.findIndex((_,n)=>!occupied.has(n));
     if(slot>=0){b.estiba=slot;b.alturaEstiba=QX.patio.slots[slot].y;occupied.add(slot)}
   }
 }
 function finishCargo(){
   check(!s.players.some(QX.patio.lane),'Antes de salir, despejen el camión y la rampa');
   const q=boxes().filter(b=>b.loc==='cargada'&&b.estiba!=null);
   if(!training&&!frenzy&&q.length>1){
     let right=0,pairs=0;
     for(const a of q)for(const b of q)if(a.center<b.center){
       pairs++;if(QX.patio.slots[a.estiba].row<QX.patio.slots[b.estiba].row)right++;
     }
     const value=pairs?Math.round(15*right/pairs):0;
     if(value&&!s.bill.some(b=>b.code==='Estiba por ruta'))s.bill.push({code:'Estiba por ruta',value});
   }
   s.doors.furgon=false
 }
 function arrive(j){
   const b=s.box[j.code];
   let reward;
   if(j.to){place(b,j.to);if(!j.from||j.from[0]==='t')b.received=true}
   else{place(b,b.pass?'devuelta':'cargada');if(frenzy)s.frenzy.loaded++;else if(!b.pass)reward=award(b)}
   s.trip.splice(s.trip.indexOf(j),1);log('llego',b.id,j.to?label(j.to):'Camión');
   if(!j.to)log(b.pass?'retornoCompleto':'cargaCompleta',b.id,0,null,reward)
 }
 function lose(reason){
   if(s.phase!=='live')return;
   s.phase='lost';s.reason=reason;s.events=[];log(reason);
 }
 // Las cajas en vuelo tienen un único dueño lógico, al igual que los canales.
 // El reloj de misión se detiene durante la pausa. No hay temporizadores de red.
 function zona(p){return tiro.zona(p.x,p.z,p.y,sede().fondo)}
 function libre(p){return !s.closed[p.id]&&tiro.manos(p,s.boardOwner)&&!paper(p.id)&&!hand(p.id)&&!(p.impacto?.hasta>s.clock)}
 const piso=(b,x,z,y)=>tiro.apoyo(sim,s,b,x,z,y,sede().fondo);
 function iniciar(b,p,f,caida=false){
   const flight=tiro.salida(sim,s,b,p,f,sede().fondo,caida);
   if(!flight)return false;
   place(b,'vuelo');b.flight=flight;
   const dx=-Math.sin(p.yaw),dz=-Math.cos(p.yaw);
   // Recorrer también el espacio entre el pecho y las manos al soltar.
   for(let i=0;i<6&&b.flight&&!b.flight.hit;i++)avanzarCaja(b,b.flight,dx*.52/6,0,dz*.52/6);
   return true
 }
 function caer(b,f){
   const a=f.apoyo;
   // Si dos tiros coinciden en el mismo sitio, respetar la reserva que quede libre.
   if(!piso(b,a.x,a.z,a.y)){
     for(let n=0;n<24;n++){
       const x=a.x+.72*(1+(n>>3))*Math.cos(n*Math.PI/4),z=a.z+.72*(1+(n>>3))*Math.sin(n*Math.PI/4);
       if(piso(b,x,z,a.y)){a.x=x;a.z=z;break}
     }
   }
   b.golpes=Math.min((b.fragil?2:15)+(b.refuerzo?2:0),(b.golpes||0)+1);
   if(!s.drawers&&s.edition>=14&&tiro.estado(b)<=tiro.umbral)
     s.drawers=Object.fromEntries(sede().envios.map(w=>[w,{open:false,at:-1000}]));
   place(b,'piso'+b.id,a);log('apoyo',b.id);log('caida',b.id,tiro.estado(b));s.rev++
 }
 // Un contacto sólo sirve para este objeto en este vuelo. Las referencias
 // se descartan al soltar otra vez, cambiar de jornada o restaurar la sala.
 const contacts=new WeakMap();
 function receiveBox(b,p){
   place(b,'mano'+p.id);log('tomar',b.id);log('atrapada',b.id,0,p.id);s.rev++
 }
 function lateCatch(b,p,ref,c){
   const f=b?.flight;
   if(!ref||!f||f.intento||f.caida||f.bounce||f.owner===p.id||
      ref.day!==s.day||ref.attempt!==s.attempt||s.clock-ref.clock>240||s.clock<ref.clock)return false;
   const seen=ref.flights.find(q=>q.code===b.id&&q.live===f)?.flight,at=contacts.get(f);
   if(!seen||seen.start!==f.start||!at||at.id!==p.id||at.t<ref.clock||
      !zona(p)||Math.hypot(at.x-p.x,at.z-p.z)>.95||Math.abs(p.y-f.base)>.2)return false;
   // El tiempo local sólo puede acotar la ventana dentro del intervalo
   // demostrado por el servidor. Se conserva la dificultad por estrés.
   const elapsed=Number.isFinite(c.elapsed)?Math.max(0,c.elapsed):0;
   const press=ref.clock+Math.min(s.clock-ref.clock,elapsed);
   if(at.t<press||at.t-press>tiro.ventana(p)||!tiro.viene(seen,{...at,yaw:p.yaw}))return false;
   const sameHit=at.hit&&at.hit===p.impacto;
   if(!libre(sameHit?{...p,impacto:null}:p)||f.hit&&!sameHit)return false;
   if(sameHit){
     delete p.impacto;
     s.events=s.events.filter(e=>e.id!==at.event)
   }
   receiveBox(b,p);return true
 }
 function avanzarCaja(b,f,dx,dy,dz){
   if(!tiro.desplazar(sim,s,b,f,dx,dy,dz,sede().fondo))return caer(b,f);
   const [w,d,h]=QX.tamanos[b.size],R=Math.max(w,d)/2,H=h/2;
   const base=f.base,y=f.y;
   if(f.hit||f.bounce||f.caida)return;
   for(const p of s.players){
     if(p.id===f.owner||Math.abs(p.y-base)>.2)continue;
     const dist=Math.hypot(p.x-f.x,p.z-f.z),alt=y-p.y;
     if(dist>R+.48||alt-H>1.78)continue;
     if(alt>=.74&&alt<=1.67&&libre(p)&&zona(p)&&tiro.viene(f,p)){
       if(f.intento?.id===p.id&&f.t>=f.intento.desde&&f.t<=f.intento.hasta){
         receiveBox(b,p);return
       }
       if(!f.intento&&!s.one)contacts.set(f,{id:p.id,t:f.t,x:p.x,y:p.y,z:p.z})
     }
     const cara=alt>=1.39;
     if(dist>R+(cara?.155:.235))continue;
     f.hit=true;f.vx*=-.19;f.vz*=-.19;f.vy=Math.min(.45,f.vy*.2);
     p.impacto={at:f.t,cara,hasta:f.t+(cara?1600:460)};
     log('impacto',b.id,cara?1:0,p.id);
     const contact=contacts.get(f);
     if(contact?.id===p.id){contact.hit=p.impacto;contact.event=s.seq}
     s.rev++;return
   }
 }
 function moverCajas(){
   for(const b of boxes())if(b.flight){
     const f=b.flight;
     while(b.flight&&f.t+8<=s.clock){
       tiro.impulso(f);
       avanzarCaja(b,f,f.vx*.008,f.vy*.008,f.vz*.008);
       if(b.flight&&f.t-f.start>3000)caer(b,f)
     }
   }
   if(training||!modern()||!sim||power.off(s))return;
   for(const p of s.players){
     if(p.impacto?.hasta<=s.clock)delete p.impacto;
     const b=hand(p.id);
     if(!b||b.kind==='M'||!tiro.cansado(p)||!zona(p)||!tiro.manos(p,s.boardOwner)){delete p.agarre;continue}
     // Solo acumula fatiga caminando. No castiga pausas, lectura de guías o PC.
     const a=p.agarre;
     let metros=a?.uid===b.uid?a.metros+Math.min(1,Math.hypot(a.x-p.x,a.z-p.z)):0;
     if(metros>=4+(100-p.life.stress)*.09+p.life.energy*.09&&iniciar(b,p,0,true)){
       log('resbala',b.id,0,p.id);delete p.agarre;s.rev++
     }else p.agarre={uid:b.uid,x:p.x,z:p.z,metros}
   }
 }
 function pre(delta){
   moverCajas();
   if(s.power){
     power.tick(s,delta,end,log,lose);
     if(s.phase==='lost')return
   }
   if(s.facility?.bot)QX.robot21.tick(s,sim,place,log);
   if(s.drawers)for(const b of boxes())if(b.loc==='turno'&&b.pack?.tapeAt!=null&&s.clock>=b.pack.tapeAt+QX.embalaje.seal){
     b.pack.done=s.clock;place(b,'pack'+b.pack.win);log('sellada14',b.id,b.pack.win)
   }
   for(const j of [...s.trip])if(j.until<=s.clock)arrive(j);
   for(const b of boxes())if(b.guide?.until<=s.clock){
     const g=b.guide;delete g.until;g.loc=g.loc==='pegando'?'pegada':'imp'+g.printer;log(g.loc,b.id)
   }
   if(s.truck==='entrando'&&s.clock>=s.truckAt+ms(r.maniobraS)){s.truck='listo';log('bocina')}
   if(s.truck==='saliendo'&&s.clock>=s.truckAt+ms(r.maniobraS)){s.truck='salio';log('salio')}
   if(frenzy)tickFrenzy();
   if(modern())QX.fila13.tick(s);
   if(power.off(s)&&!s.powerCheckpoint)saveCheckpoint();
   if(s.phase!=='live'||training||morning())return;
   if(frenzy){pressure();if(s.phase==='live')admitFrenzy();return}
   if(modern()){if(!power.off(s))admit();return}
   // La segunda tanda llega con el tercer turno. Las dos primeras filas
   // conservan sus marcas y borrador, pero el acuse solo cubría esas cajas.
   const late=day().descarga;
   if(late&&s.t>=ms(late.enS)&&!s.box[late.codigo]){
     item(day().cargaDeclarada[2],1,'R');
     s.list=null;s.sent=null;s.saved=false;
     if(s.patioManual)arrangeCargo();
     log('descarga',late.codigo,late.canal)
   }
   // Los transeúntes observan el local en instantes de simulación, nunca por fotograma.
   for(const at of QX.paseos10)if(s.t>=at&&(s.lastPasser||0)<at){
     s.lastPasser=at;passerReview()
   }
   const plan=day().solicitudes;
   while(plan[s.issued]&&ms(plan[s.issued].enS)<=s.t)issue(plan[s.issued++]);
   if(s.t>=ms(r.finAdmisionS))s.admission=false;
   for(const o of active()){
     const age=s.t-o.at,l=stage(o);
     if(age>=leave){abandon(o);continue}
     if(l>o.level){
       o.level=l;QX.tienda.peak(s,l===2?12:4);
       if(l===2){
         o.win ||= o.type==='retiro'?1:([4,3,2].find(w=>!active().some(a=>a.win===w))||4);
         o.state='reclamo';log('protesta',o.code,o.win)
       }
       log(levels[l].estado,o.code,levels[l].pitidosPrivados)
     }
   }
 }
 function admit(){
   const jobs=day().solicitudes;
   if(s.issued<jobs.length&&s.t>=s.nextArrival&&QX.fila13.available(s)){
     const d=jobs[s.issued++];
     issue({...d,enS:s.t/1000});
     const next=jobs[s.issued];
     s.nextArrival=next?s.t+ms(next.enS-d.enS):Infinity;
     if(!next){s.nextArrival=null;s.admission=false}
   }
   if(!training)for(const at of QX.paseos10)if(s.t>=at&&s.lastPasser<at){
     s.lastPasser=at;passerReview()
   }
 }
 function post(){
   if(frenzy||s.phase!=='live'||morning())return;
   if(training){
     const plan=day().solicitudes;
     // En solitario llega el cliente al bajar la primera caja por A.
     // La lista y el inventario se pueden conciliar después del retiro.
     const audited=s.sent&&compare().every(row=>row.ok);
     if(!s.issued&&(one?s.box[plan[0].codigo]?.inStore:audited)){
       issue({...plan[0],enS:0});s.issued=1
     }else if(s.issued===1&&!active().length&&audited&&(!one||s.samples.ocho!=null&&s.samples.dopamine!=null)){
       issue({...plan[1],enS:0});s.issued=2
     }
     if(s.issued===2&&!active().length&&s.box[plan[1].codigo]?.loc==='cargada'&&audited){
       s.admission=false;
       s.phase='close';log('cierre')
     }
     return
   }
   if(!modern())for(const o of active()){
     const offset=r.golpesDesdeRojoS[o.hits];
     if(offset!=null&&s.t>=o.at+red+ms(offset)){
       QX.tienda.peak(s,3);o.hits++;s.damage.push(o.win);log('golpe',o.code,o.win);
       if(s.damage.length>=r.resistenciaVentana){lose('ventana');return}
     }
   }
   if(!power.off(s)&&!s.admission&&!active().length){s.phase='close';log('cierre');return}
   if(!s.test?.tour&&s.t>=end){lose('publico');return}
 }
 // Avanzar por fronteras también cuando el navegador recupera una pestaña suspendida.
 function nextTime(goal){
   let next=goal;
   const visit=v=>{if(v>s.clock&&v<next)next=v};
   power.boundary(s,visit);
   if(frenzy){
     visit(s.frenzy.prep);visit(s.frenzy.prep+3000);
     if(s.frenzy.returnsAt!=null)visit(s.frenzy.returnsAt-ms(r.maniobraS));
     for(const o of active())if(o.calledAt!=null){
       const called=s.openAt+o.calledAt;
       visit(called+orange);visit(called+red);
       for(const hit of r.golpesDesdeRojoS)visit(called+red+ms(hit))
     }
   }
   if(!power.off(s))for(let j of s.trip)visit(j.until);
   for(let b of boxes()){
     if(!power.off(s)||b.guide?.loc!=='imprimiendo')visit(b.guide?.until);
     if(b.loc==='turno'&&b.pack?.tapeAt!=null)visit(b.pack.tapeAt+QX.embalaje.seal)
   }
   if(s.truck==='entrando'||s.truck==='saliendo')visit(s.truckAt+ms(r.maniobraS));
   if(s.phase==='live'&&!training&&!morning()){
     if(modern()){
       const at=t=>visit(s.openAt+t);
       if(!power.off(s)&&s.admission)at(s.nextArrival>s.t?s.nextArrival:s.t+250);
       QX.paseos10.forEach(at);at(end);
       return next
     }
     if(day().descarga)visit(ms(day().descarga.enS));
     QX.paseos10.forEach(visit);
     visit(ms(day().solicitudes[s.issued]?.enS));visit(ms(r.finAdmisionS));visit(end);
     for(let o of active()){
       visit(o.at+orange);visit(o.at+red);visit(o.at+leave);
       visit(o.at+red+ms(r.golpesDesdeRojoS[o.hits]))
     }
   }
   return next
 }
 function advance(until,command){
   const goal=Math.max(s.clock,Math.round(until));
   while(['live','close'].includes(s.phase)&&s.clock<goal){
     const until=nextTime(goal);
     for(const p of s.players)QX.tienda.tick(p.life,(until-s.clock)/1000,s.phase==='live'&&!training&&!morning());
     const delta=until-s.clock;s.clock=until;
     if(s.phase==='live'&&!training&&!morning()){
       s.t=s.clock-(s.openAt||0);
     }
     pre(delta);
     if(s.clock<goal||!command)post()
   }
   if(command){try{return command()}finally{post()}}
 }
 function compare(){
   return declared().map(d=>{
     const code=d.codigo,b=s.box[code],missing=!b;
     const target=missing?'Falta':b.first||(b.direct?'Directo':b.loc==='devuelta'?'Devuelta sin guardar':b.loc==='extraviada'?'Incidencia':'');
     const pending=!loaded()||b&&(!b.received||b.loc==='transito'||!target);
     const badList=s.list&&s.list[code]!== (missing?'Falta':'Conforme');
     const badPc=s.sent&&s.sent[code]!==target;
     const why=code===s.cases?.R?.code&&b?.rotulo?'⚠ Por revisar · Marca Revisar, mira el sello y vuelve a D1':pending?(b?.pass?'Devolver por '+d.canal:'Descargar y entregar o guardar'):!s.list?'Presentar lista en D1':badList?'Corregir tablilla en D1':!s.sent?'Enviar inventario en el PC':badPc?'Corregir casillero en el PC':'';
     return {code,why,pending:!!pending,missing,ok:!why,wrong:!!(loaded()&&badList||!pending&&badPc)}
   })
 }
 function audit(){
   const rows=compare();for(const a of rows)if(a.wrong)debit(a.code,'Registro incorrecto',r.multaPorCodigoErroneo);
   s.logbook.push({at:s.clock,list:copy(s.list),sent:copy(s.sent),rows});return rows
 }
 function present(){
   if(s.cases?.R&&s.cases.R.status!=='resuelta')fail(s.cases.R.code+' · Por revisar. Marca Revisar en la tablilla, mira la etiqueta de la caja y vuelve a D1.');
   check(loaded(),'Descarga pendiente en B. La firma no reemplaza las cajas.');
   check(declared().every(d=>['Conforme','Falta'].includes(s.docs[d.codigo])),'Resuelve las filas sin marcar o en revisión');
   s.list=copy(s.docs);s.boardOwner=null;audit();log('acuse');return 'Chofer · Guía y tablilla recibidas. Espero las salidas.'
 }
 function record(){
   check(s.list,'Falta presentar la lista al chofer en D1');
   check(compare().every(a=>!a.pending),'Entrega o guarda las llegadas y completa los retornos pendientes');
   check(declared().every(d=>s.draft[d.codigo]),'Faltan filas por registrar');
   s.sent=copy(s.draft);const rows=audit();s.saved=true;log('inventario');
   if(!frenzy&&campaña()&&rows.every(x=>x.ok))QX.semana16.asignar(day(),s);
   return rows.find(x=>!x.ok)?.code?'Hay diferencias · Revisen el cotejo':'Central · Inventario conciliado'
 }
 function location(b){
   if(!b)return 'Faltante de origen';
   if(b.flight)return 'En vuelo';
   if(b.loc==='transito')return 'En tránsito';
   if(b.loc.startsWith('pack'))return 'Embalaje '+QX.numero(b.pack.win);
   if(b.loc.startsWith('mano'))return 'Operario '+(+b.loc.at(-1)+1);
   if(/^t[012]$/.test(b.loc))return 'Patio · B'+(1+Number(b.loc[1]));
   if(b.floor)return 'Piso '+(b.floor.y>2?'alto':'bajo')+' · X '+b.floor.x.toFixed(1)+' Z '+b.floor.z.toFixed(1);
   if(/^[LS]/.test(b.loc))return QX.sector(sede().i,label(b.loc));
   return ({peso6:'Balanza '+QX.numero(6),camion:'Camión',robot21:'En Q-01',peso:'Balanza',turno:'Mesón',cliente:'Entregada',anulada:'Anulada',cargada:'Cargada',devuelta:'Devuelta',extraviada:'Incidencia'})[b.loc]||label(b.loc)
 }
 function tasks(){
   const tasks=[];
   if(!s.order)tasks.push('Recibir orden en D1');
   for(const b of boxes()){
     if(done(b)||b.kind==='M')continue;
     if(b.pack&&!b.accepted){tasks.push(b.id+' · '+(!b.pack.done?'Terminar embalaje':!b.guide?'Pesar e imprimir etiqueta':'Entregar recibo')+' · '+location(b));continue}
     const lower=b.loc.startsWith('peso')||/^(?:a[0123]|[SLM]|base|apoyo)/.test(b.loc)||
       b.floor?.y<2||b.loc.startsWith('mano')&&s.players[+b.loc.at(-1)].y<2;
     const action=b.loc==='camion'?'Descargar por '+b.channel:b.loc==='transito'?'Esperar llegada':
       lower?'Subir por un canal A':(b.pass?'Devolver por ':'Cargar por ')+b.channel;
     if(/^t[012]$/.test(b.loc)){tasks.push(b.id+' · Retirar en el patio y guardar en el camión');continue}
     tasks.push(b.id+' · '+action+' · '+location(b))
   }
   for(const a of compare())if(!a.ok&&!a.pending)tasks.push(a.code+' · '+a.why);
   if(!s.list&&!tasks.some(v=>v.includes('Presentar lista')))tasks.push('Presentar lista en D1');
   if(s.list&&s.boardOwner!=null)tasks.push('J'+(s.boardOwner+1)+' · Devolver la tablilla en D1');
   if(!s.sent&&!tasks.some(v=>v.includes('Enviar inventario')))tasks.push('Enviar inventario en el PC');
   return tasks
 }
 function auditStatus(){
   const rows=compare(),out=boxes().filter(b=>b.kind==='Q'&&b.guide);
   return {total:rows.length,ok:rows.filter(a=>a.ok).length,
    adjusted:out.filter(b=>b.declared!=null&&b.declared!==b.guide.g).map(b=>({code:b.id,declared:b.declared,g:b.guide.g})),
    packed:boxes().filter(b=>b.pack?.agreedAt!=null).map(b=>({code:b.id,items:QX.embalaje.contents(b.pack),g:b.g,channel:b.channel,
      status:b.loc==='cargada'?'Cargada':b.accepted?'Recibida':b.pack.done?'Sellada':'En preparación'})),
    stops:s.cameraStops.length}
 }
 function summary(){
   return {received:boxes().filter(b=>b.received&&b.kind!=='M').length,delivered:boxes().filter(b=>b.loc==='cliente').length,
    returned:boxes().filter(b=>b.loc==='devuelta').length,accepted:boxes().filter(b=>b.accepted).length,
    loaded:boxes().filter(b=>b.loc==='cargada').length,lost:boxes().filter(b=>b.loc==='extraviada').map(b=>b.id)}
 }
 function prestigeToday(){
   const income=s.bill.reduce((t,o)=>t+o.value,0);
   // Solo el deterioro puede gastar prestigio anterior, sin llevar el saldo bajo cero.
   const damage=s.costs.reduce((t,o)=>t+(o.cause==='Caja estropeada'?o.cost:0),0);
   const net=Math.max(r.saldoMinimoJornada,income+damage-s.costs.reduce((t,o)=>t+o.cost,0));
   return {income,net:Math.max(-s.money,net-damage)}
 }
 function victory(){
   if(training){s.phase='end';log('victoria');return}
   const points=s.orders.reduce((t,o)=>t+o.points,0),max=s.orders.length*levels[0].puntos;
   const pct=max?100*points/max:0,medal=pct>=r.porcentajeOro?'Oro':pct>=r.porcentajePlata?'Plata':'Bronce';
   const {income,net}=prestigeToday();
   if(cierreOriginal){
     // El segundo intento solo puede mejorar el sello. Se recupera la boleta
     // ya firmada, incluso si las compras, los reclamos o las notas cambiaron.
     const attempt=s.attempt,best=cierreOriginal.history.at(-1);
     const rank={Bronce:1,Plata:2,Oro:3};
     if(rank[medal]>rank[best.mejor||best.medal])best.mejor=medal;
     for(const key of Object.keys(s))delete s[key];
     Object.assign(s,cierreOriginal,{attempt});cierreOriginal=null;current=s.plan16;
     return
   }
   if(!s.test)s.money+=net;
   s.history.push({edition:s.edition,index:s.day,localDay:s.day%7+1,cases:s.cases?copy(s.cases):null,seconds:Math.round(s.clock/1000),service:Math.round(s.t/1000),audit:auditStatus(),rating:rating(),day:day().nombre,lot:day().lote,difficulty:s.difficulty,points,max,medal,income,net,balance:s.money,costs:s.costs,bill:s.bill,
    rescued:s.orders.filter(o=>o.color==='rojo').map(o=>o.code),
    average:Math.round(s.orders.reduce((a,o)=>a+o.out-o.at,0)/Math.max(1,s.orders.length)/100)/10,
    claims:s.orders.filter(o=>o.state==='abandono'||o.estropeada).length+Number(s.cases?.G?.status==='reclamo'),errors:s.costs.filter(c=>c.cause==='Registro incorrecto').length,
    wages:s.players.map(({life})=>({earned:life.earned,spent:life.spent,balance:life.balance})),stats:summary(),orders:s.orders,book:s.logbook,parcels:s.box});
   // Con siete turnos y dos peatones ya se pueden renovar las ocho notas el día 1.
   if(campaña()&&s.day===20&&config.version===16)s.completed16=true;
   if(campaña()&&s.day===41&&config.version>=17)s.completed17=true;
   s.phase=!modern()&&s.day>=1&&rating()===5?'end':'balance';log(s.phase==='end'?'victoria':'balance')
 }
 function apply(i,c,ref){
   check(s.players[i]&&Number.isInteger(i)&&c&&typeof c.op==='string','Acción desconocida');
   const p=s.players[i],other=s.players[1-i],{op,k,x,code}=c;
   const h=hand(i),paperIn=paper(i),b=Object.hasOwn(s.box,code)?s.box[code]:null,guide=b?.guide;
   const near=key=>check(QX.aMano(sim,p,typeof key==='string'?Object.hasOwn(point,key)&&point[key]:key),'Acércate al punto de trabajo sin obstáculos');
   const free=()=>check(!h&&!paperIn&&!p.life.held&&!p.receipt&&!p.bundle&&!p.label16,p.bundle?'Termina de embalar en la '+QX.numero(p.bundle.win):p.receipt?'Entrega el recibo en la '+QX.numero(p.receipt.win):p.life.held?QX.tienda.freeHandHint(p.life.held):'Deja primero lo que llevas en la mano');
   const take=q=>{free();check(!QX.enTramo(p.x,p.z),'Baja de la escalera antes de tomar una caja');place(q,'mano'+i);log('tomar',q.id);return q.id+' en mano'};
   const set=(t,q)=>{check(!qAt(t)&&!boxes().some(w=>w.guide?.loc===t),'Espacio ocupado');place(q,t);log('apoyo',q.id);return q.id+' · '+label(t)};
   check(c.day==null||c.day===s.day,'Acción de otra jornada');
   check(c.attempt==null||c.attempt===s.attempt,'Intento anterior');
   if(op==='checkpoint'&&s.phase==='lost'){
     check(restartCheckpoint(),'El punto de control ya no está disponible');
     return 'Tablero reiniciado'
   }
   if(op==='retry'&&s.phase==='lost'){
     check(restartDay(),'No hay inicio de jornada guardado');
     return 'Mismo lote · Sin cobros duplicados'
   }
   check(!['lost','end'].includes(s.phase),'Partida terminada');
   if(frenzy){
     if(op==='ready'&&s.phase==='prep'){
       s.frenzy.ready[i]=p.punched=true;
       if(s.frenzy.ready.every(Boolean))s.phase='live';
       return ''
     }
     check(s.phase==='live','Falta tu compañero');
     if(morning()){
       if(op==='open'&&s.clock<s.frenzy.prep){near('cartel');startCountdown();return '¡Todo listo!'}
       check(['door','shop','equipment','handoff'].includes(op),'La atención comienza después de la cuenta atrás')
     }
     if(op==='shop'&&c.k==='buy')check(s.clock<s.frenzy.prep,'Compras cerradas · Usa tus provisiones del locker');
     if(op==='equipment')check(!['request','dispatch'].includes(k),'Frenesí no usa prestigio');
     if(op==='release'){
       near('D1');check(s.truck==='listo','Espera al camión');
       const pending=truckTasks();check(!pending.length,pending[0]);
       finishCargo();depart();return 'Chofer · Vuelvo en 4 minutos'
     }
   }
   if(op==='power')return power.action(s,i,c,check,near,log);
   if(s.power)power.block(s,i,c,check);
   if(['lanzar','atrapar','reforzar'].includes(op)){
     check(sim&&modern()&&!training&&!s.closed[i]&&['live','close'].includes(s.phase)&&!(frenzy&&morning())&&!power.off(s),'Espera a que la sucursal esté operativa');
     if(op==='atrapar'){
       if(lateCatch(b,p,ref,c))return '';
       check(b?.flight&&libre(p)&&zona(p)&&tiro.viene(b.flight,p),'Mira la caja y libera las manos');
       check(!b.flight.intento,'Ya intentaste recibir esta caja');
       b.flight.intento={id:i,desde:s.clock,hasta:s.clock+tiro.ventana(p)};return ''
     }
     check(h&&h===b&&h.kind!=='M'&&tiro.manos(p,s.boardOwner)&&!paperIn,'Sujeta el pedido con las dos manos');
     if(op==='reforzar'){
       const cajon=Number.isInteger(k)&&s.drawers?.[k];
       check(cajon&&!h.refuerzo&&tiro.estado(h)<=tiro.umbral,'Esta caja no necesita más cinta');
       near((cajon.open?'tape':'drawer')+k);
       check(s.clock-cajon.at>=QX.embalaje.slide,'Espera a que se abra el cajón');
       if(!cajon.open){cajon.open=true;cajon.at=s.clock;log('drawer14','',k);return 'Apunta a la cinta del lado derecho'}
       h.refuerzo=true;log('cinta14',h.id,k);return 'Caja reforzada · '+tiro.estado(h)+' %'
     }
     check(zona(p)&&!(p.impacto?.hasta>s.clock),'Busca espacio dentro de la sucursal');
     check(Number.isFinite(c.fuerza)&&c.fuerza>=0&&c.fuerza<=1,'Fuerza inválida');
     const gasto=tiro.costo(c.fuerza);
     check(p.life.energy>=gasto,'Recupera energía antes de lanzar');
     check(iniciar(h,p,c.fuerza),'Busca un espacio despejado para lanzar');
     p.life.energy-=gasto;log('lanzada',h.id,gasto,i);return ''
   }
   // Traspaso físico: una única operación, junto al compañero y con la mano libre.
   if(op==='handoff'){
     check(other&&['live','close'].includes(s.phase),'No hay compañero disponible');
     free();near(QX.puntoEntrega(other));
     check(Math.abs(p.y-other.y)<.5&&!QX.enTramo(p.x,p.z),'Recibe en el mismo piso');
     const obj=QX.enMano(other,boxes());
     check(obj&&obj.code===code&&obj.kind===k,'Tu compañero ya no tiene ese objeto');
     if(k==='box'){
       const yard=QX.patio;
       check(!(yard.nearScanner(p)||yard.nearScanner(other))||(p.x-yard.scanner)*(other.x-yard.scanner)>=0,'Las cajas cruzan por B');
       delete other.plan;place(b,'mano'+i)}
     else if(k==='guide')guide.loc='papel'+i;
     else {p[k]=other[k];other[k]=null}
     log('traspaso',code,i);
     return code+' · Recibido de J'+(other.id+1)
   }
   if(op==='answer'){
     const week=s.phase==='balance'&&s.day%7===6;
     if(!week){check(morning()&&s.phase==='live','Sólo durante la preparación');near('D1')}
     const g=week?s.cases?.G:s.previous;
     check(g?.status==='reclamo'&&code===g.code,'El caso ya está cerrado');
     g.status='respondido';
     const h=s.history.find(h=>h.cases?.G?.id===g.id);if(h)h.cases.G.status=g.status;
     return 'Respuesta registrada · Comprobante enviado'
   }
   if(op==='medal16'){
     check(one&&campaña()&&!s.test&&s.phase==='balance'&&!cierreOriginal,'Repetición no disponible');
     cierreOriginal=copy(s);
     const start=copy(s.inicio16),plan=copy(s.plan16);
     s.history.pop();delete s.completed16;delete s.completed17;prepare();
     Object.assign(s,start,{mejorando:true,plan16:plan,inicio16:copy(start)});current=plan;if(s.drawers)s.packPlan=plan.pack;
     if(s.facility){for(const v of boxes())if(v.kind==='M')delete s.box[v.id];QX.mejoras.reset(s,item)}
     return 'Mismo lote · Solo se guarda tu mejor medalla'
   }
   if(s.phase==='balance'){
     check(op==='buy'&&!s.test&&!s.completed16&&!s.completed17,'Jornada cerrada');
     const upgrade=x==='ahorro'?{precio:0}:config.mejoras.find(a=>a.id===x&&!a.automaticaTras);
     check(upgrade&&upgrade.precio<=s.money,'Faltan puntos de prestigio para esta mejora');
     s.votes[i]=x;
     if(s.votes.every(v=>v===x)){
       s.money-=upgrade.precio;s.upgrade=x;
       Object.assign(s.history.at(-1),{purchase:x,paid:upgrade.precio,after:s.money});s.previous=s.cases?.G?.status==='reclamo'?copy(s.cases.G):null;
       if(s.edition<16&&config.version>=16){
         s.day=Math.min(7,s.history.filter(h=>h.lot!=='000'&&!h.practice).length);s.migrated=true
       }else s.day++;
       prepare()
     }
     return 'Elección registrada'
   }
   if(op==='equipment')return QX.mejoras.command({s,p,i,c,sim,h,near,check,free,item,log});
   const R=s.cases?.R,G=s.cases?.G;
   if(op==='inspect16'||op==='label16'||op==='attach16'){
     check(morning()&&s.order&&R&&R.code===code&&b?.rotulo,'No hay rótulo pendiente');
     check(s.docs[code]==='Revisar','Marca Revisar en la tablilla');
     if(op==='inspect16'){
       check(b.inStore&&QX.sitioCaja(b),'Deja el bulto en Llegadas');near(QX.sitioCaja(b));
       s.observed16=true;return 'Sello de origen · '+code+' / Rótulo lateral · '+b.rotulo
     }
     if(op==='label16'){
       near('D1');free();check(s.observed16,'Amplía el sello en la caja');
       check(x===code,'El código no coincide con la orden de D1');
       check(!s.players.some(a=>a.label16),'Rótulo ya impreso');
       p.label16=code;R.status='impreso';return 'Rótulo impreso · Pégalo en '+code
     }
     check(p.label16===code&&R.status==='impreso','Falta imprimir en D1');near(QX.sitioCaja(b));
     p.label16=null;delete b.rotulo;R.status='resuelta';s.docs[code]='Conforme';log('rotulo',code);
     return 'Conforme · '+code
   }
   if(p.label16&&op!=='door')fail('Pega el rótulo en '+p.label16);
   if(op==='fix16'||op==='rectify16'){
     check(G&&G.code===code&&G.status==='pendiente'&&b,'Referencia ya resuelta');
     if(op==='fix16'){
       near('pc'+k);check(QX.mejoras.atScale(s,b,k)&&!guide&&b.window===k,'Corrige en el PC de origen')
     }else{
       near('D1');check(b.loc==='cargada'&&s.truck==='listo','Sólo antes de liberar el camión');
       guide.ref=G.original
     }
     G.status='resuelta';G.via=op==='fix16'?'Mesón':'D1';return 'Referencia actualizada · '+G.original
   }
   if(op==='shop')return QX.tienda.action(sim,s,p,c,h||paperIn||p.receipt||p.bundle||p.label16);
   if(op==='pack'){
     return QX.embalaje.command({s,b,p,w:k,x,near,check,free,log,active:active()})
   }
   if(p.bundle&&op!=='door')fail('Termina este paso en la '+QX.numero(p.bundle.win));
   if(p.life.held&&['take','receive','peel','paperUp','channel'].includes(op))fail(QX.tienda.freeHandHint(p.life.held));
   if(op==='door'){
     const door=sim?.scene.puertas.find(d=>d.id===k);
     check(!s.locked||!QX.puertaPublica(k),'El local está cerrado');
     check(door&&Math.hypot(p.x-door.x,p.z-door.z)<2.95&&Math.abs(p.y-door.y)<.5,'Puerta fuera de alcance');
     s.doors[k]=!!x;return ''
   }
   if(s.phase==='prep'){
     check(op==='punch'&&!p.punched,'Cada persona marca su entrada una sola vez');
     near('ficha');
     p.punched=true;
     if(s.players.every(a=>a.punched)){
       s.phase='live';s.truck='entrando';s.doors.despacho=true;
       log('inicio');return '07:00 · Camión en maniobra. Retira la orden en D1.'
     }
     return 'Entrada registrada · Falta J'+(other.id+1)
   }
   if(op==='camera'){
     check(h&&Math.abs(p.x-8.85)<1.2&&Math.min(Math.abs(p.z-QX.planta.escalera.pie),Math.abs(p.z-QX.planta.escalera.fin))<1.1,'Fuera de la escalera');
     if(!s.cameraStops.some(v=>v.code===h.id)){
       s.cameraStops.push({at:s.clock,i,code:h.id});log('camera',h.id)
     }
     return ''
   }
   if(op==='open'){
     check(morning()&&s.phase==='live','El local ya abrió');near('cartel');free();
     check(p.z>.3-QX.local.frente,'Gira el cartel desde el interior');
     check(ready(),'Guarda todas las llegadas en L, entrega la lista en D1 y concilia el inventario');
     s.openAt=s.clock;s.flip={at:s.clock,i,open:true};
     log('apertura');admit();return 'Abierto · Primer turno en camino'
   }
   if(op==='lock'){
     if(modern()){
       near('cartel');free();
       check(!s.locked&&s.phase==='close','Faltan turnos por atender');
       check(!s.people.some(a=>a.z>-.6-QX.local.frente),'Espera que salga el último cliente')
     }else{
       check((one||!training)&&!s.locked&&s.phase==='close'&&s.truck==='salio'&&!tasks().length,'Espera la salida del camión para cerrar el local');
       near('cierre')
     }
     // Mantener libres las hojas durante el giro y no dejar a nadie en la calle.
     const clear=p=>p.x<QX.planta.hall[1]&&p.z>.3-QX.local.frente&&(p.z>1.25-QX.local.frente||
       [QX.planta.entrada,QX.planta.salida].every(([l,r])=>p.x<l-.35||p.x>r+.35));
     check(s.players.every(clear),'Para cerrar, entren a la sucursal y aléjense de las puertas de calle');
     s.locked=true;s.doors.entrada=s.doors.salida=false;s.visitas={};
     if(modern())s.flip={at:s.clock,i,open:false};
     log('locked');return 'Local cerrado · '+(s.truck==='salio'?'Marca tu salida en el lector de Personal':'Completa el despacho en D1')
   }
   if(op==='close'){
     check(s.phase==='close'&&s.truck==='salio'&&!tasks().length,'Faltan operaciones o la salida del camión');
     check((!modern()&&training&&!one)||s.locked,modern()?'Gira el cartel de la entrada':'Cierra el local con el interruptor sobre el fichador de Personal');
     check(p.punched&&!s.closed[i],'Tu salida ya está firmada');
     near('ficha');
     s.closed[i]=true;
     if(s.closed.every(Boolean))victory();
     return 'Salida firmada'
   }
   if(op==='release'){
     near('D1');check(s.phase==='close'&&s.truck==='listo','Aún no se puede liberar');
     check(!tasks().length&&!s.trip.length,tasks()[0]||'Tránsito en curso');
     check(!s.players.some(QX.patio.lane),'Antes de salir, despejen el camión y la rampa');
     if(G?.status==='pendiente'){
       G.status='reclamo';const prev=s.reviews.find(v=>v.code===G.code&&v.day===s.day+1);
       if(prev){prev.stars=2;prev.text=G.code+' · La guía decía «'+G.previa+'». Pedí «'+G.original+'».'}
       log('reclamo16',G.code)
     }
     finishCargo();s.truck='saliendo';s.truckAt=s.clock;log('salida');return 'Chofer · ¡Nos vemos!'
   }
   if(!frenzy)check(!['saliendo','salio'].includes(s.truck),'El camión ya salió');
   // Una única tablilla en la otra mano. No ocupa manoN, el bolsillo ni
   // el lugar de etiquetas y recibos. El acuse se emite sólo al presentar.
   if(op==='order'){
     check(!p.life.offhand,'Deja una compra para tomar la tablilla');
     near('D1');check(s.truck==='listo','Espera la bocina');check(!s.order,'Ya recibieron la orden');
     s.order=true;s.boardOwner=i;log('orden');return 'Chofer · Devuélveme la tablilla con la guía en D1.'
   }
   if(op==='boardTake'||op==='boardPut'){
     near('D1');check(s.order&&s.truck==='listo','Recibe la orden en D1');
     if(op==='boardTake'){
       check(!p.life.offhand,'Deja una compra para tomar la tablilla');
       check(s.boardOwner==null,'Tu compañero lleva la tablilla');
       s.boardOwner=i;return 'Tablilla en mano'
     }
     check(s.boardOwner===i,'No llevas la tablilla');
     s.boardOwner=null;return 'Tablilla en D1 · Marcas guardadas'
   }
   if(op==='boardPass'){
     check(!p.life.offhand,'Deja una compra para tomar la tablilla');
     check(other&&s.boardOwner===other.id,'Tu compañero no lleva la tablilla');
     near(QX.puntoEntrega(other));check(Math.abs(p.y-other.y)<.5,'Recibe en el mismo piso');
     s.boardOwner=i;return 'Tablilla recibida de J'+(other.id+1)
   }
   if(op==='mark'||op==='present'){
     // Las ediciones anteriores compartían una copia tras el acuse. Los
     // clientes con tablilla física identifican también las correcciones.
     if(c.boardOwner!==undefined)check(c.boardOwner===i&&s.boardOwner===i,'Ya no llevas la tablilla');
     else if(modern()&&(!s.list||s.boardOwner!=null||op==='present'))check(s.boardOwner===i,'Necesitas la tablilla');
   }
   if(op==='mark'){
     check(s.order&&declared().some(d=>d.codigo===code)&&['Conforme','Falta','Revisar'].includes(x),'Fila inválida');
     check(c.previous===undefined||c.previous===(s.docs[code]??null),'La marca cambió. Revisa la fila.');
     check(!(R?.code===code&&R.status!=='resuelta'&&x!=='Revisar'),'⚠ Por revisar · Coteja el rótulo en D1');s.docs[code]=x;return ''
   }
   if(op==='present'){near('D1');check(s.order,'Recibe la orden');return present()}
   if(['draft','save','record','loss'].includes(op)){
     // Antes la planilla ignoraba k. En Despacho se conserva ese contrato.
     // Abajo solo se acepta el PC de la ventanilla al alcance del jugador.
     if(p.y>2.1)near('pc');
     else{
       check(Number.isInteger(k)&&k>=1&&k<=sede().ventanas,'PC inválido');
       near('pc'+k)
     }
     check(s.order,'Falta recibir la orden en D1');
     if(op==='save'){s.saved=true;return 'Borrador guardado'}
     if(op==='record')return record();
     if(op==='loss'){
       check(s.phase==='close'&&b&&!done(b)&&b.received&&b.pass&&b.loc!=='transito','Solo para retiros extraviados al cierre');
       b.incident=location(b);place(b,'extraviada');s.sent=null;debit(b.id,'Extravío',0);return 'Incidencia registrada · '+code
     }
     check(declared().some(v=>v.codigo===code)&&((x==='Falta'||/^L[1-9]$/.test(x)&&+x[1]<=sede().filas)||x==='Directo'&&b?.direct||x==='Devuelta sin guardar'&&b?.loc==='devuelta'&&!b.first||x==='Incidencia'&&b?.loc==='extraviada'&&!b.first),'Selección inválida');
     check(c.previous===undefined||c.previous===(s.draft[code]??null),'El registro cambió. Revisa la fila.');
     s.draft[code]=x;s.saved=false;return ''
   }
   if(op==='paperDown'||op==='paperUp'){
     check(!s.facility||op==='paperUp','Usa la bandeja de la impresora');
     check(k==='apoyo1'||k==='apoyo2','Apoyo inválido');near(k);
     if(op==='paperDown'){
       check(paperIn&&!qAt(k)&&!boxes().some(w=>w.guide?.loc===k),'Deja la guía en un apoyo vacío');
       paperIn.guide.loc=k;log('papel',paperIn.id);return 'Guía de '+paperIn.id+' en el apoyo'
     }
     free();check(guide&&guide.loc===k,'Guía no disponible');guide.loc='papel'+i;log('papel',code);return 'Guía de '+code+' recuperada'
   }
   if(op==='furgon'){
     check(s.truck==='listo','Espera al camión estacionado');near(QX.patio.latch);
     if(!x)check(!s.players.some(a=>QX.patio.onDeck(a)||Math.abs(a.x-QX.patio.x)<1.25&&Math.abs(a.z-QX.patio.rear)<.70),'Sal del camión y despeja las puertas');
     s.doors.furgon=!!x;
     if(x){s.patioManual=true;arrangeCargo()}
     return x?'Camión abierto · Envía las llegadas por B y guarda los despachos en las repisas':'Puertas del camión cerradas'
   }
   if(op==='estibar'||op==='desestibar'){
     const yard=QX.patio;
     check(s.truck==='listo'&&s.doors.furgon&&yard.onDeck(p),'Entra al camión estacionado');
     check(Number.isInteger(k)&&yard.slots[k],'Posición de carga inválida');
     const m=yard.slots[k],stack=boxes().filter(v=>v.estiba===k).sort((a,b)=>b.alturaEstiba-a.alturaEstiba),top=stack[0];
     if(op==='desestibar'){
       check(b&&b===top,'Retira primero la caja de arriba');
       if(b.loc==='camion')check(s.order,'Recibe la orden en D1');
       near({...m,y:b.alturaEstiba+.12});return take(b)
     }
     check(h,'Toma una caja');check(!top||k>=yard.shelves,'Repisa ocupada');
     const y=top?top.alturaEstiba+QX.tamanos[top.size][2]:m.y;
     near({...m,y:y+.12});
     check(!top||h.size<=top.size&&y+QX.tamanos[h.size][2]<yard.deck+1.65,'Usa una base estable y deja espacio arriba');
     const incoming=!h.received&&!h.accepted&&!h.pass;
     check(incoming||h.pass||h.accepted&&h.guide?.loc==='pegada','Falta recibir y etiquetar el envío');
     place(h,incoming?'camion':h.pass?'devuelta':'cargada');h.estiba=k;h.alturaEstiba=y;
     if(!incoming&&!h.cargaPatio){
       h.cargaPatio=true;const reward=!h.pass&&award(h);if(frenzy)s.frenzy.loaded++;
       log(h.pass?'retornoCompleto':'cargaCompleta',h.id,0,null,reward)
     }
     return h.id+' · '+(top?'Apilada':k<yard.shelves?'En repisa':'En el piso')
   }
   if(op==='bocaPatio'){
     check(Number.isInteger(k)&&k>=0&&k<3&&s.truck==='listo'&&s.patioManual&&s.order,'Abre el camión y recibe la orden en D1');
     near('t'+k);check(h&&!h.received&&!h.accepted&&!h.pass,'Introduce una caja de llegada');
     check(h.channel==='B'+(k+1),'Usa '+h.channel);
     return transfer(h,'t'+k,'b'+k)
   }
   if(op==='channel'){
     check(typeof k==='string'&&/^[bau][0123]$/.test(k)&&QX.canales.some(c=>c.id===k),'Canal inválido');
     near(k);check(!paperIn,'Guarda la guía');
     const num=k[1];
     if(!frenzy||k[0]==='b')check(s.order&&s.truck==='listo','Reciban la orden en D1');
     if(k[0]==='b'){
       if(!h){
         check(!s.patioManual,'Recepción manual · Introduce la caja en B'+(1+Number(num))+' en el patio lateral');
         const row=declared().find(d=>d.canal===label(k)&&s.box[d.codigo]?.loc==='camion'),q=boxes().find(v=>v.kind==='M'&&v.channel===label(k)&&v.loc==='camion')||(row&&s.box[row.codigo]);
         if(modern()){
           check(q,'Ya descargaste todas las cajas de '+label(k));
           check(sede().A.some(n=>!qAt('a'+n)&&!qAt('u'+n)&&!s.trip.some(j=>[j.from,j.to].includes('a'+n))),'Baja y despeja un conducto A antes de pedir otra caja')
         }
         check(q,'Faltante de origen · Anoten Falta');check(q.loc==='camion','Esa caja ya salió del camión');return transfer(q,null,k)
       }
       check(h.pass||h.accepted&&h.guide?.loc==='pegada'&&h.guide.code===h.id&&h.guide.g===h.g&&h.guide.center===h.center,'Falta guía válida y recepción o pase de retorno');
       check(h.channel===label(k),'Usa '+h.channel+' · '+config.rutas[h.center].nombreProvisional);
       return transfer(h,k,s.patioManual?'t'+num:null)
     }
     check(h,'Toma una caja');
     if(h.pack)check(h.pack.done&&h.receipt,'Falta sellar y entregar el recibo');
     if(k[0]==='a')check(h.pass||h.kind==='Q'&&h.accepted,'Solo envíos aceptados o retornos');
     else check((h.kind==='R'||h.kind==='M')&&!h.pass,'Esta caja debe salir por '+h.channel);
     check(!QX.robot21.locked(s,'a'+num),'Q-01 está usando este canal');
     return transfer(h,k,(k[0]==='a'?'u':'a')+num)
   }
   if(op==='take'||op==='stick'){
     check(b&&QX.sitioCaja(b)&&!done(b),'Ya se retiró la caja');check(!QX.robot21.locked(s,b.loc),'Q-01 está trasladando esta caja');near(QX.sitioCaja(b));
     if(op==='stick'){
       check(paperIn===b&&guide?.code===code&&guide.g===b.g&&guide.center===b.center,'La guía no corresponde a esta caja');
       guide.loc='pegando';guide.until=s.clock+ms(r.adhesionS);log('pegar',b.id);return 'Pegando guía · '+code
     }
     check(guide?.loc!=='pegando','Espera a que se pegue la guía');
     if(modern()&&b.kind==='Q'&&guide&&!b.accepted)fail('Deja la caja aquí. Emite y entrega el recibo al cliente.');
     const wasOnScale=b.loc.startsWith('peso'),msg=take(b);
     if(wasOnScale)b.scale=null;
     return msg
   }
   if(op==='put'){
     check(h&&typeof k==='string','No llevas caja');near(k);
     check(!QX.robot21.locked(s,k),'Q-01 reservó este espacio');
     check(!p.plan,'Cierra el plano con Mayús + E');
     if(!s.facility&&(k==='apoyo1'||k==='apoyo2'))return set(k,h);
     if(s.facility?.scales.includes(k)){
       check(h.kind==='Q'&&!h.accepted&&!qAt(k),'Balanza ocupada o trámite inválido');
       const reading=weigh(h.g,h.size);h.scale={at:s.clock+reading.delay,g:reading.g};return set(k,h)
     }
     if(k.startsWith('base'))check(!QX.mejoras.scaleNear(s,point[k].x),'Hay una balanza en este lugar');
     if(Object.hasOwn(sede().balanzas,k)){
       check(!campaña()||k===QX.balanza(h.window),'Usa la balanza '+QX.numero(h.window===6?6:4));
       check(h.kind==='Q'&&!h.accepted&&!qAt(k),'Balanza ocupada o trámite inválido');
       let reading=weigh(h.g,h.size);h.scale={at:s.clock+reading.delay,g:reading.g};return set(k,h)
     }
     if(/^L[1-9]\./.test(k))check(h.kind==='R'&&!h.pass&&h.inStore,'Solo retiros de Llegadas');
     else if(/^S[1-9]\./.test(k))check(h.kind==='Q'&&h.accepted,'Confirma Recibir envío primero');
     else if(/^M[12]$/.test(k))check(s.upgrade==='mesa'&&h.kind==='R'&&h.inStore&&!h.pass,'La mesa es para cajas de retiro recibidas por A');
     else check(/^base[0-4]$/.test(k),'Superficie inválida');
     return set(k,h)
   }
   if(op==='drop'){
     check(h&&sim&&[c.px,c.pz].every(Number.isFinite),'Busca un piso despejado');
     let x=c.px,z=c.pz,y=p.y,[w,d,H]=QX.tamanos[h.size];
     const base=b?.floor?b:null;
     if(base){
       check(h.size<=base.size&&base.floor.y+QX.tamanos[base.size][2]+H<y+1.84,'Usa una base estable');
       x=base.floor.x;z=base.floor.z;y=base.floor.y+QX.tamanos[base.size][2]
     }
     check(!p.plan,'Cierra el plano con Mayús + E');near({x,y,z});check(x>.36&&x<19&&z>5.18&&z<sede().fondo-.39&&(p.y===0||p.y===2.88)&&!(x>7.52&&x<10.3&&z>9.05&&z<15.65)&&Math.abs(sim.floor(x,z,p.y)-p.y)<.03&&
      !QX.extra(s.upgrade==='mesa',x,z,y,s.facility)&&!sim.scene.puertas.some(v=>Math.hypot(x-v.x,z-v.z)<1.45)&&!sim.scene.obstaculos.some(v=>v.y+v.h/2>y+.01&&v.y-v.h/2<y+H&&Math.abs(v.x-x)<(v.w+w)/2+.03&&Math.abs(v.z-z)<(v.d+d)/2+.03)&&
      !boxes().some(u=>u.floor&&Math.hypot(x-u.floor.x,z-u.floor.z)<.69&&u.floor.y+QX.tamanos[u.size][2]>y+.01),
      'Busca espacio en el piso o el mesón');
     place(h,'piso'+h.id,{x,y,z,base:base?.id});log('apoyo',h.id);return 'Caja en el piso'
   }
   if(op==='call'||op==='read'||op==='serve'||op==='receive'||op==='receipt'){
     check(Number.isInteger(k)&&k>=1&&k<=sede().ventanas,'Ventanilla inválida');
     if(op==='call'){near('pc'+k);return call(k)}
     check(['v','pc'].some(prefix=>QX.aMano(sim,p,point[prefix+k])),'Acércate a la ventanilla '+QX.numero(k));
     const o=active().find(v=>v.code===code&&v.win===k);
     check(o,'Primero llama al cliente en su ventanilla');
     const client=modern()&&s.people.find(p=>p.no===o.no);
     if(op==='receipt'){
       check(modern()&&k>1&&b?.kind==='Q','El recibo es para envíos');near('pc'+k);free();
       check(guide?.loc==='pegada'&&guide.code===code&&guide.g===b.g&&guide.center===b.center,'Primero pega la guía correcta');
       check(!b.accepted&&!s.players.some(a=>a.receipt?.code===code),'Recibo ya emitido');
       p.receipt={win:k,code,id:'C-'+b.uid,at:s.clock};log('recibo',code,k);
       return 'Recibo '+code+' · Entrégalo con E en la '+QX.numero(k)
     }
     if(op==='read'){
       check(QX.retiro(k)&&o.type==='retiro'&&b?.kind==='R'&&!b.pass&&(modern()||s.t-o.at<leave),'No hay una boleta de retiro vigente en la '+QX.numero(k));
       if(!o.read){o.read=true;log('boleta',code,o.no)}
       return 'Boleta leída · '+o.no+' · '+code
     }
     if(modern())check(client?.step==='atencion','Espera a que llegue al mesón');
     if(op==='receive'){
       check(k>1&&b?.loc==='turno','La caja ya fue retirada');
       // Hay al menos doce modelos disponibles de cada tamaño, contando
       // ambos pisos y los conductos. Las cargas terminadas liberan el suyo.
       if(modern())check(boxes().filter(q=>q.kind!=='M'&&q.size===b.size&&!done(q)&&(q.loc!=='turno'||q.pack?.agreedAt!=null)).length<(QX.local.i>=3?24:12),
         'Falta espacio. Carga en el camión un envío de este tamaño antes de recibir otro.');
       free();if(campaña())b.window=k;
       if(b.pack){
         check(b.pack.agreedAt==null,'Ya aceptaste el embalaje');
         b.pack.agreedAt=s.clock;b.pack.win=k;
         log('encargo14',b.id,k);return 'Mira bajo el PC '+QX.numero(k)+' y abre el cajón con E'
       }
       const msg=take(b);if(client)client.box=false;return msg
     }
     if(QX.retiro(k)){
       check(o.read,'Lee la boleta de retiro en la ventanilla '+QX.numero(k));
       check(h===b,'Corresponde '+o.code+' · Conservas lo que llevas');
       check(b?.kind==='R'&&b.received&&b.inStore&&!b.pass,'La caja debe llegar a Atención por un canal A')
     }else if(modern()){
       check(guide?.loc==='pegada'&&p.receipt?.code===code&&p.receipt.win===k,'Emite el recibo en el PC '+QX.numero(k)+' y entrégalo con E');
       near('v'+k);b.receipt=p.receipt.id;p.receipt=null;
       s.handOff={i,win:k,at:s.clock,no:o.no,code};log('entregaRecibo',code,k)
     }else check(b&&b.guide?.loc==='pegada'&&b.guide.code===code&&b.guide.g===b.g&&b.guide.center===b.center&&
       (h===b||QX.aMano(sim,p,QX.sitioCaja(b))),'Trae la caja con la guía pegada');
     return serve(o)
   }
   // Las selecciones pertenecen al pesaje actual. Dos personas pueden completar
   // campos distintos sin sobrescribir la elección de la otra.
   if(op==='guideField'){
     check(Number.isInteger(k)&&k>0&&k<=sede().ventanas,'Puesto inválido');near('pc'+k);
     check(QX.mejoras.atScale(s,b,k)&&b.scale&&!guide&&(!b.window||b.window===k),'La caja ya cambió');
     const field=c.field;
     check(field==='dest'?Number.isInteger(x)&&!!config.rutas[x]:field==='weight'&&['adjust','same'].includes(x)&&b.scale.at<=s.clock,'Dato de guía inválido');
     check(c.at===b.scale.at&&c.previous===(b.scale[field]??null),'El pesaje ya cambió. Revisa la guía.');
     b.scale[field]=x;return ''
   }
   if(op==='print'){
     check(Number.isInteger(k)&&k>=1&&k<=sede().ventanas,'Impresora inválida');near('pc'+k);
     if(campaña())check(b?.window===k,'Imprime en el PC del turno');
     check(b&&QX.mejoras.atScale(s,b,k)&&b.scale?.at<=s.clock&&b.scale.g===b.g&&b.g>=20&&b.g<=30000,'Espera un peso válido y estable en la balanza del puesto');
     check(!guide&&!boxes().some(q=>q.guide?.printer===k&&['imprimiendo','imp'+k,'papel0','papel1'].includes(q.guide.loc)),'Retira o pega la guía anterior');
     check((c.at==null||c.at===b.scale.at)&&(b.scale.dest==null||b.scale.dest===x)&&(b.scale.weight==null||b.scale.weight===c.weight),'La guía cambió. Revisa los datos.');
     check(x===b.center,'Corrige el centro · '+config.rutas[b.center].nombreProvisional);
     if(!training&&b.declared!=null){
       const adjust=b.declared!==b.scale.g;
       check(c.weight===(adjust?'adjust':'same'),adjust?'El peso declarado difiere. Corrígelo con la lectura de la balanza.':'Los pesos coinciden. Confirma la declaración.');
       if(adjust)log('pesoCorregido',b.id,b.scale.g)
     }
     b.guide={code,...G?.code===code&&{ref:G.status==='resuelta'?G.original:G.previa},g:b.scale.g,center:x,printer:k,id:'G-'+b.uid,loc:'imprimiendo',until:s.clock+ms(r.impresionS)};
     log('impresora',code,k);return 'Imprimiendo · Bandeja '+QX.numero(k)
   }
   if(op==='peel'||op==='returnPaper'){
     check(guide&&guide.printer===k,'Guía no disponible');near('imp'+k);
     if(op==='peel'){free();check(guide.loc==='imp'+k,'Espera la impresión');guide.loc='papel'+i;log('papel',code);return 'Pega la guía en '+code}
     check(paperIn===b&&!boxes().some(q=>q.guide?.loc==='imp'+k),'Bandeja ocupada');guide.loc='imp'+k;return 'Guía devuelta'
   }
   fail('Acción no disponible en misión')
 }
 function command(i,c,at=s.clock,id,ref){
   if(c.op==='emote'){
     advance(at);
     return gestures.start(s,i,c,id)
   }
   if(['lost','end'].includes(s.phase)&&c.op!=='retry'&&c.op!=='checkpoint')return {ok:false,msg:'Partida terminada'};
   if(id&&Object.hasOwn(s.seen,i+'-'+id))return s.seen[i+'-'+id];
   let res;
   advance(at,()=>{
    try{let msg=apply(i,c,ref);gestures.sample(s);s.rev++;res={ok:true,msg}}
    catch(e){res={ok:false,msg:e.message}}
   });
   if(id&&s.phase!=='lost'&&(c.day==null||c.day===s.day))s.seen[i+'-'+id]=res;
   return res
 }
 function view(i){
   const closing=s.phase==='close';
   const publicBoxes=boxes().filter(b=>!done(b)&&b.loc!=='camion'&&b.loc!=='turno');
   const list=active().map(o=>{
     let row={code:o.code,no:o.no,type:o.type,win:o.win,red:o.level===2,waiting:s.box[o.code].loc==='turno'};
     if(modern()){
       const npc=s.people.find(a=>a.no===o.no);
       row.seated=npc?.step==='sentado';row.arrived=npc?.step==='atencion'
     }else Object.assign(row,QX.clientes22.apariencia(o));
     const packing=s.box[o.code].pack;
     if(packing&&!packing.done){
       row.pack=packing;row.waiting=packing.agreedAt==null
     }
     if(o.type==='retiro')row.read=!!o.read;
     if(o.win){
       row.person=conversation(o);
       if(o.type==='envio'){const b=s.box[o.code];row.center=b.center;row.declared=b.declared??b.g}
     }
     if(modern()){row.level=stage(o);row.wait=Math.floor((s.t-o.at)/1000)}
     else{
       const lvl=stage(o),limit=o.at+leave<end;
       Object.assign(row,{level:lvl,wait:Math.floor((s.t-o.at)/1000),seconds:Math.ceil((Math.min(end,o.at+[orange,red,leave][lvl])-s.t)/1000),
        limit:limit?'que se vaya':'el cierre'})
     }
     return row
   });
   if(!modern())list.sort((a,b)=>b.level-a.level||b.wait-a.wait);
   const lit=s.upgrade==='luz'?active().filter(o=>QX.retiro(o.win)).map(o=>s.draft[o.code]).filter(v=>/^L[1-9]$/.test(v)):[];
   const rows=s.order?declared().map(o=>{
     const b=s.box[o.codigo],row={...o,direct:!!b?.direct};
     Object.assign(row,{first:b?.first,mark:s.docs[o.codigo],ack:s.list?.[o.codigo]});
     Object.assign(row,{entry:s.draft[o.codigo],sent:s.sent?.[o.codigo],received:!!b?.received,missing:loaded()&&!b,emptyReturn:b?.loc==='devuelta'&&!b.first,incident:b?.loc==='extraviada'&&!b.first});
     if(b?.pass)row.pass=b.pass;
     if(closing)Object.assign(row,{where:location(b),loss:b?.pass&&b.received&&!done(b)&&b.loc!=='transito'});
     return row
   }):[];
   const {phase,t,day:dayNo,history,money,upgrade,speed,players,doors,clock,truck,truckAt,damage,order,closed,votes,admission,trip,reason,numbers,rev}=s;
   // El piloto de cada conducto solo revela si está ocupado, nunca el contenido.
   const busyA=sede().A.map(n=>!!(qAt('a'+n)||qAt('u'+n)||QX.robot21.locked(s,'a'+n)||s.trip.some(j=>[j.from,j.to].includes('a'+n))));
   // El rendimiento define la medalla. El prestigio de la sucursal se acredita al firmar.
   const rated=s.orders.filter(o=>Number.isFinite(o.points));
   const prestige=frenzy?0:s.money+(!training&&!s.test&&['live','close'].includes(phase)?prestigeToday().net:0);
   const performance=rated.length?Math.round(100*rated.reduce((a,o)=>a+o.points,0)/(rated.length*levels[0].puntos)):null;
   const shift=modern()?{morning:morning(),openAt:s.openAt,ready:morning()&&ready(),end,
     total:frenzy?s.issued:day().solicitudes.length,arrivals:declared().length,issued:s.issued,
     left:frenzy?0:day().solicitudes.length-s.issued,people:s.people,flip:s.flip,handOff:s.handOff}:null;
   return copy({i,one,...frenzy&&{frenzy:s.frenzy},emotes:gestures.sample(s),canRestart:!!s.inicio16,canCheckpoint:canCheckpoint(),...training&&{attempt:s.attempt},...s.power&&{power:{...s.power,next:undefined,limit:undefined,sequential:power.sequential(s)}},...!campaña()&&!training&&config.version>=16&&{migrarA:Math.min(7,s.history.filter(h=>h.lot!=='000'&&!h.practice).length)},...campaña()&&{camp:dia(),scene:sede().i,attempt:s.attempt,incidencias:s.incidencias,cases:s.cases,cargadaG:s.box[s.cases?.G?.code]?.loc==='cargada',observed16:s.observed16,mejorando:s.mejorando,previous:s.previous,test:s.test,completed16:s.completed16,completed17:s.completed17},
    patioManual:!!s.patioManual,cargo:boxes().filter(b=>b.estiba!=null).map(b=>({id:b.id,size:b.size,center:b.center,k:b.estiba,y:b.alturaEstiba,incoming:b.loc==='camion'})),
    facility:s.facility,shift,drawers:s.drawers,difficulty:s.difficulty,phase,t,prestige,performance,busyA,goods:s.goods,practice:training,day:dayNo,money,upgrade,speed,players,
    rating:rating(),reviews:s.reviews,samples:training&&one?s.samples:undefined,
    doors:{...doors,entrada:QX.pasoAbierto(s,'entrada'),salida:QX.pasoAbierto(s,'salida')},clock,truck,truckAt,damage,order,boardOwner:s.boardOwner,closed,votes,admission,trip,reason,numbers,rev,
    name:day().nombre,lot:day().lote,descarga:day().descarga?{...day().descarga,disponible:!!s.box[day().descarga.codigo],recibida:!!s.box[day().descarga.codigo]?.received}:null,
    list,rows,lit,boxes:publicBoxes.map(({trace,first,...rest})=>rest),
    events:s.events.filter(e=>(e.priv===null||e.priv===i)&&s.clock-e.at<3200),
    audit:auditStatus(),locked:!!s.locked,stats:summary(),history:history.map(({parcels,book,...v},n)=>n===history.length-1||!campaña()?v:{day:v.day,average:v.average,max:v.max,points:v.points,index:v.index,lot:v.lot,medal:v.medal,mejor:v.mejor,stats:v.stats,claims:v.claims,cases:v.cases,packed:v.audit?.packed.length||0}),
    canAudit:!!(s.order&&compare().every(a=>!a.pending)),
    delivered:!!s.list,sent:!!s.sent,saved:s.saved,downloaded:order&&loaded(),tasks:frenzy&&s.truck==='listo'?truckTasks():closing?tasks():[],
    differences:s.list?compare().filter(a=>a.wrong).map(a=>a.code+' · '+a.why):[]})
 }
 return {get state(){return s},emotes:gestures.events,advance,command,restart,view,compare,tasks,location}
}
QX.partida=partida;
})();
