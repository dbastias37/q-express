/* OCHO. Un único catálogo para estantes, caja, cliente y autoridad de las salas.
   Metros, segundos de simulación y pesos chilenos. */
(()=>{
'use strict';
const pesos=new Intl.NumberFormat('es-CL',{style:'currency',currency:'CLP',maximumFractionDigits:0});
QX.clp=value=>pesos.format(value);
const familias={
 agua:{title:'Agua',price:1000,relief:6,power:26,seconds:72,accent:'#177c83',speed:'Suave y duradera'},
 helado:{title:'Helado',price:1500,relief:13,power:36,seconds:38,accent:'#d45c26',speed:'Alivio gradual'},
 lata:{title:'Energética',price:2250,relief:19,power:55,seconds:10,accent:'#7350ad',speed:'Impulso rápido'}
};
const catalogo=[
 ['agua','Cachacún','Mineral con gas','600 ml','Lo único con burbujas que te dejan abrir en horario laboral.',.228,.034,638,'#eefaff'],
 ['agua','FIKA','Agua de isla','500 ml','Viajó más que tú en tus últimas tres vacaciones.',.194,.034,532,'#da204b'],
 ['agua','Aloe Nativa','Con pulpa de aloe','1,5 L','Trae trocitos. Por fin algo que masticar en la colación.',.303,.043,1549,'#15bc79'],
 ['lata','Mordax','Original','473 ml','El café de la oficina se tomó el día libre.',.165,.033,493,'#98e932'],
 ['lata','Mordax Ultra','Sin azúcar','473 ml','Cero azúcar. Los correos pendientes siguen siendo doce.',.165,.033,493,'#f0f5fa'],
 ['lata','Sube Gorila','Uva eléctrica','500 ml','La lata dice que puedes con todo. Parte por la caja grande.',.171,.033,521,'#b135d6'],
 ['helado','Estrella','Savroso · Piña y limón','50 ml','La parte verde dura menos que la paciencia del A024.',.196,.036,61,'#194da2'],
 ['helado','Chiri Frú','Fruma · Naranja y crema','70 ml','La crema va por dentro. Como tus ganas de irte temprano.',.177,.034,82,'#f78717'],
 ['helado','Choco Frú','Fruma · Chocolate y crema','70 ml','La cobertura se quiebra antes que el vidrio de la 04.',.177,.034,86,'#673726']
].map(([type,name,flavour,vol,joke,h,r,grams,color],id)=>({id,type,name,flavour,vol,joke,h,r,grams,color,...familias[type]}));
const ice=p=>p?.type==='helado';
const center=16.65+QX.local.ocho,front=-15.42,back=-22.50,wallZ=-21.68,freezer=[14.32+QX.local.ocho,-18.36];
const bays=catalogo.slice(0,6).map((v,id)=>({id,x:center+(id-2.5)*.92,z:wallZ}));
const shelves=[.335,.73,1.125,1.52];
const bins=[[20.86+QX.local.ocho,-16.24],[15.14,-2.12-QX.local.frente],[.40,2.43],[4.84,12.43]].map(([x,z])=>({x,z,y:.81,ignore:'basurero'}));
const counters=[
 [18.62,20.76,-18.11,-17.39,.964,'mostrador'],
 [12.05,14.43,-16.25,-15.83,1.021,'barra'],
 [.16,2.86,3.63,4.97,.95,'mesón'],[4.28,19.17,3.63,4.97,.95,'mesón'],
 [10.74,10.97,10.12,10.73,3.639,'PC'],[10.35,10.93,11.38,11.64,3.639,'PC']
];
for(const a of counters.slice(0,2)){a[0]+=QX.local.ocho;a[1]+=QX.local.ocho}
const clamp=(x,min=0,max=100)=>Math.max(min,Math.min(max,x));
const salary=4500,bonus=1000,cooldown=45;
const stats=(balance=salary)=>({balance,pocket:[],stress:0,energy:100,held:null,offhand:null,effect:null,rest:0,spent:0,earned:balance});
function reset(s){
 s.goods=[];s.nextGood=0;
 QX.dopamine.reset(s);
 for(const p of s.players){
   const prev=p.life,share=salary/s.players.length;
   p.life=stats(share+(prev?.balance||0));p.life.earned=share;
   p.life.pocket=prev?.pocket||[];
   const edition=prev?.book||(QX.libreria.is(prev?.held)?prev.held:QX.libreria.is(prev?.offhand)?prev.offhand:null);
   if(edition){p.life.book=edition;s.nextGood=Math.max(s.nextGood,edition.key)}
 }
}
function peak(s,by){
 for(const p of s.players){
   const l=p.life,shield=(by===12||by===6)&&l.effect?.shield;
   if(shield)l.effect.shield=false;
   l.stress=clamp(l.stress+by*(shield?.5:1))
 }
}
function tick(l,dt,onShift=true){
 // Integrar premios cortos sin sustituir la lectura larga ni reiniciar el descanso.
 const pulses=l.bursts;
 if(pulses?.length){
   const end=Math.min(...pulses.map(b=>b.left),l.effect?.left??Infinity);
   if(end>0&&end<dt-1e-8){tick(l,end,onShift);return tick(l,dt-end,onShift)}
 }
 const e=l.effect;
 // El último intervalo se integra por separado. No se multiplica el beneficio
 // al variar la tasa de sondeo, recargar una sala o saltar varios eventos.
 const dose=e?Math.min(e.left,dt):0,prod=e?catalogo[e.id]:null;
 let force=onShift?.22:0,drain=onShift?.12:0;
 // Integrar los efectos simultáneos antes de acotar ambos medidores a 0–100.
 for(const b of pulses||[]){
   force-=b.relief/b.duration;drain-=b.power/b.duration
 }
 if(dose>0){
   // Un sorbo de agua se nota de inmediato y deja una cola suave de hidratación.
   // Integrar la curva acumulada, no sumar puntos por fotograma.
   const age=prod.seconds-e.left;
   if((prod.type==='agua'||prod.type==='gel')&&age<13-1e-8&&age+dose>13+1e-8){
     const first=13-age;tick(l,first,onShift);return tick(l,dt-first,onShift)
   }
   const delivered=x=>(prod.type==='agua'||prod.type==='gel')?.64*Math.min(1,x/13)+.36*x/prod.seconds:x/prod.seconds;
   const ratio=delivered(age+dose)-delivered(age);
   l.stress=clamp(l.stress+dose*force-prod.relief*ratio);
   l.energy=clamp(l.energy+prod.power*ratio-dose*drain);
   e.left-=dose;if(e.left<1e-8)l.effect=null
 }
 l.stress=clamp(l.stress+(dt-dose)*force);
 l.energy=clamp(l.energy-(dt-dose)*drain);l.rest=Math.max(0,l.rest-dt);
 if(pulses?.length){
   for(const b of pulses)b.left-=dt;
   l.bursts=pulses.filter(b=>b.left>1e-8)
 }
}
function pace(l,run){
 if(!l)return 1;
 const grams=g=>g&&!g.empty?catalogo[g.id].grams:0;
 const load=(grams(l.held)+grams(l.offhand))*.000016;
 return 1-load-(run?.16:.06)*clamp((l.stress-65)/35,0,1)-(run?.24:.07)*clamp((60-l.energy)/60,0,1)
}
function ray(p){
 const t=Math.cos(p.pitch);
 return [-Math.sin(p.yaw)*t,Math.sin(p.pitch),-Math.cos(p.yaw)*t]
}
function see(sim,p,q,r=2.36){
 if(Math.hypot(q.x-p.x,q.y-p.y-1.62,q.z-p.z)>r)return false;
 if(!sim)return true;
 if(sim.occluded(q.x,q.y+.013,q.z,q.ignore,p))return false;
 return true
}
function aim(sim,p){
 const [u,v,w]=ray(p),Y=p.y+1.62;
 if(p.z>-15.55||p.y>.15)return;
 if(QX.libreria.inside(p))return QX.libreria.aim(p,[u,v,w],q=>see(sim,p,q));
 if(Math.abs(p.x-QX.dopamine.X)<4.9)return QX.dopamine.aim(p,[u,v,w],q=>see(sim,p,q));
 if(w<-.02&&p.z>wallZ){
   const d=(wallZ-p.z)/w,x=p.x+u*d,y=Y+v*d;
   const bay=bays.find(b=>Math.abs(b.x-x)<.46);
   if(bay&&y>.23&&y<1.99&&d<2.24){
     const q={x,y,z:wallZ,ignore:'vitrina'};
     if(see(sim,p,q))return bay.id
   }
 }
 if(v<-.06){
   const d=(.86-Y)/v,x=p.x+d*u,z=p.z+d*w;
   if(d>0&&d<2.38&&Math.abs(z-freezer[1])<.54&&Math.abs(x-freezer[0])<1.2&&see(sim,p,{x,y:.86,z,ignore:'congelador'}))
     return 7+Math.round((x-freezer[0])/.8)
 }
}
function nearby(sim,p,arr,byBin=false){
 let best=null,score=1e3;const [u,v,w]=ray(p);
 for(const g of arr){
   const q=byBin?g:{x:g.x,y:g.y+(QX.libreria.is(g)?catalogo[g.id].deep/2:QX.dopamine.toy(g)?QX.dopamine.half(g):ice(catalogo[g.id])?.032:catalogo[g.id].h*.46),z:g.z,ignore:g.ignore};
   const x=q.x-p.x,y=q.y-p.y-1.62,z=q.z-p.z,d=x*u+y*v+z*w;
   const err=Math.sqrt(Math.max(0,x*x+y*y+z*z-d*d));
   if(d<.07||err>(byBin?.32:.102)+d*.048||err+d*.026>=score||!see(sim,p,q,2.49))continue;
   best=g;score=err+d*.026
 }
 return best
}
function support(sim,p,held){
 const [u,v,w]=ray(p),Y=p.y+1.62;
 if(v>-.12)return;
 const brim=QX.libreria.is(held)?.145:QX.dopamine.toy(held)?.128:ice(catalogo[held.id])?.118:.066;
 for(const [a,b,c,d,y,ignore] of counters){
   const t=(y-Y)/v,x=p.x+t*u,z=p.z+t*w;
   if(ignore==='caja DOPAMINE MAXXING'&&x>9.29||ignore==='isla DOPAMINE MAXXING'&&x<2.69)continue;
   if(ignore==='caja librería'&&Math.abs(x-QX.libreria.desk)>.238)continue;
   if(ignore==='mostrador'&&x>20.07&&z< -17.62)continue;
   if(ignore==='mesón'&&((z>=3.918&&z<4.129)||z>4.129&&z<4.87&&[2.28,6.735,10.175,14.055,15.52,16.665].some(v=>Math.abs(x-v)<.61)))continue;
   if(t<.1||t>2.27||x<a-.02||x>b+.02||z<c-.02||z>d+.02)continue;
   const spot={x:clamp(x,a+brim,b-brim),z:clamp(z,c+brim,d-brim),y,ignore};
   if(see(sim,p,spot))return spot
 }
 if(v>-.62)return;
 const k=clamp(-1.62/v,.75,1.94),x=p.x+u*k,z=p.z+w*k;
 const y=sim.floor(x,z,p.y);
 const loc={x,z,y,floor:true};
 if(Math.abs(y-p.y)>.205||Math.hypot(x-p.x,z-p.z)<.28||!see(sim,p,loc,2.54))return null;
 if(x>7.73&&x<10.02&&z>9.61||z>8.8&&z<9.74&&x>6&&x<7.9||sim.scene.puertas.some(d=>Math.hypot(x-d.x,z-d.z)<1.1))return null;
 if(sim.scene.obstaculos.some(o=>o.y+o.h/2>y+.012&&o.y-o.h/2<y+.32&&
    Math.abs(o.cos*(x-o.x)-o.sin*(z-o.z))<o.w/2+brim&&Math.abs(o.cos*(z-o.z)+o.sin*(x-o.x))<o.d/2+brim))return null;
 return loc
}
function freeHandHint(g){
 if(!g)return 'Necesitas una mano libre';
 if(QX.libreria.is(g))return 'Guarda tu lectura con B o déjala en un espacio libre con E';
 if(g.broken)return 'Apunta al basurero y pulsa E para botar el juguete roto';
 if(QX.dopamine.toy(g))return 'Pulsa Q y elige el centro del bolsillo para guardar el juguete';
 if(g.empty)return 'Apunta al basurero o a un mesón libre y pulsa E para dejar el envase';
 return 'Apunta a un mesón libre o al suelo y pulsa E para dejar el producto'
}
// La mano principal conserva las acciones del juego. Al dejar su contenido,
// el objeto de la izquierda pasa a la derecha sin cambiar su identidad.
function release(l){
 l.held=l.offhand||null;l.offhand=null
}
function receive(l,g){
 if(l.held)l.offhand=g;else l.held=g
}
function checkHand(s,p,c,occupied){
 const l=p.life;
 if(occupied)throw Error('Deja primero lo que llevas en la mano');
 if(l.offhand)throw Error('Ambas manos ocupadas');
 if(l.held&&s.boardOwner!=null&&s.boardOwner===s.players.indexOf(p))throw Error('Devuelve la tablilla en D1 para liberar la otra mano');
 if((l.held?.key??null)!==(c.otherKey??null))throw Error('Cambió lo que llevas en la mano')
}
function action(sim,s,p,c,occupied){
 const l=p.life,g=l.held,item=g&&catalogo[g.id],fail=m=>{throw Error(m)};
 const samples=s.one&&s.practice?s.samples:null;
 switch(c.k){
 case 'swap':
   if(!l.offhand||!g||g.key!==c.key||l.offhand.key!==c.otherKey)fail('Necesitas una compra en cada mano');
   [l.held,l.offhand]=[l.offhand,g];return catalogo[l.held.id].name+' en la mano derecha';
 case 'bag':
   if(l.offhand)fail('Deja primero una de las compras');
   return QX.libreria.bag(l,occupied);
 case 'equip':{
   const result=QX.dopamine.equip(l,c.key,occupied);
   if(!l.held)release(l);
   return result
 }
 case 'buy':{
   checkHand(s,p,c,occupied);
   const id=aim(sim,p),prod=catalogo[id];
   if(!prod||id!==c.id)fail('Acércate al producto y apunta al estante');
   const store=prod.readable?'libreria':prod.toy?'dopamine':'ocho';
   if(samples&&samples[store]!=null)fail('Ya elegiste tu muestra de '+(prod.readable?'Para el que lee':prod.toy?'DOPAMINE MAXXING':'OCHO'));
   if(prod.toy)QX.dopamine.reserve(l,id);
   if(!samples&&l.balance<prod.price)fail('Sueldo insuficiente · Te faltan '+QX.clp(prod.price-l.balance));
   receive(l,{id,key:++s.nextGood,open:false,empty:false,...prod.toy&&{used:0},...prod.readable&&QX.libreria.fresh(prod)});
   if(samples){samples[store]=id;return prod.name+' · Muestra gratis'}
   l.balance-=prod.price;l.spent+=prod.price;
   return prod.name+' · −'+QX.clp(prod.price)
 }
 case 'pick':{
   checkHand(s,p,c,occupied);
   const q=s.goods.find(x=>x.key===c.key);
   if(!q||nearby(sim,p,[q])!==q)fail('El producto ya no está al alcance');
   if(QX.dopamine.toy(q))QX.dopamine.reserve(l,q.id);
   s.goods.splice(s.goods.indexOf(q),1);
   const {x,y,z,rot,ignore,floor,...clean}=q;receive(l,clean);
   return samples?'Muestra recuperada':'Recogido · Ya estaba pagado'
 }
 }
 if(!g||g.key!==c.key)fail('No tienes ese producto');
 if(c.k==='discard'){
   if(!nearby(sim,p,bins,true))fail('Apunta a un basurero');
   release(l);return 'Depositado en el basurero'
 }
 if(c.k==='place'){
   const q=support(sim,p,g);
   if(!q)fail('Apunta a un espacio libre');
   if(s.drawers&&QX.embalaje.surfaces.some(m=>Math.abs(m.x-q.x)<.44&&Math.abs(m.z-q.z)<.4&&Math.abs(m.y-q.y)<.1))fail('Deja libre el tapete de embalaje');
   if(QX.mejoras?.collision(s.facility,q.x,q.z,q.y)||q.ignore==='mesón'&&QX.mejoras?.scaleNear(s,q.x,.56))fail('El equipo ocupa ese lugar');
   if(s.goods.some(t=>Math.abs(t.y-q.y)<.28&&Math.hypot(t.x-q.x,t.z-q.z)<(item.readable||QX.libreria.is(t)?.292:item.toy||QX.dopamine.toy(t)?.245:ice(item)||ice(catalogo[t.id])?.205:.104)))fail('Ese espacio está ocupado');
   if(Object.values(s.box||{}).some(b=>{
     const m=b.floor||QX.sitios?.[b.loc];
     return m&&Math.abs(m.y-q.y)<.14&&Math.abs(m.x-q.x)<.39&&Math.abs(m.z-q.z)<.32
   }))fail('Hay una caja en ese lugar');
   s.goods.push({...g,...q,rot:p.yaw});release(l);return q.floor?'En el suelo':'Sobre el mesón'
 }
 if(item.readable)return QX.libreria.apply(l,s,g,c);
 if(c.k!=='use'||g.empty)fail('El envase está vacío');
 if(item.toy){
   if(!samples||!g.open)return QX.dopamine.play(l,s,g,c);
   // La muestra activa sustituye a la anterior solo si el uso fue válido.
   // Se conservan el desgaste y la protección de un efecto ya en curso.
   const trial={...l,rest:0,effect:l.effect?.id===g.id?l.effect:null};
   const msg=QX.dopamine.play(trial,s,g,c);
   l.effect=trial.effect;l.rest=0;return msg
 }
 if(ice(item)&&!g.open){g.open=true;return 'Helado abierto · I para verlo de cerca'}
 if(!samples&&l.rest>1e-6)fail('Espera '+Math.ceil(l.rest)+' s antes de consumir otro producto');
 g.open=g.empty=true;l.effect={id:item.id,left:item.seconds};l.rest=samples?0:s.demo?item.seconds:Math.max(cooldown,item.seconds);
 return item.name+(s.phase==='prep'?' · El efecto empieza al abrir':' · '+item.speed)
}
QX.tienda={checkHand,receive,release,catalogo,familias,center,front,back,wallZ,freezer,bays,shelves,bins,counters,ice,salary,bonus,cooldown,stats,reset,peak,tick,pace,aim,nearby,support,freeHandHint,action};
})();
