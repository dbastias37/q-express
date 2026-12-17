// Equipamiento de la sucursal. Misma autoridad en navegador, salas de Node y Worker.
(()=>{
'use strict';
const point=QX.sitios,dist=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z),all=s=>s.boxes||Object.values(s.box);
const catalog={
 scale:{name:'Balanza digital',price:80,zone:'Mesón libre',ref:'B-30',g:3200,desc:'Pesa hasta 30 kg. El PC del turno recibe la lectura.'},
 locker:{name:'Locker metálico',price:120,zone:'Junto al baño',ref:'L-04',g:16500,desc:'Cuatro puertas con llave. Tres repisas de cuatro productos por persona.'},
 bot:{name:'Robot de bodega',price:380,zone:'Base junto a la escalera',ref:'Q-01',g:22000,desc:'Ordena las llegadas de cada canal A en su repisa L.'}
};
const cabinet={id:'locker',x:7.735,y:0,z:13.24,rot:-Math.PI/2,r:.64};
const dock={id:'bot',x:7.21,y:0,z:9.31,rot:Math.PI,r:.46};
const door=(n,level=1)=>({id:'locker'+n,x:cabinet.x-.227,y:.257+(1-(n>>1))*.864+level*.274,z:cabinet.z+(n%2?.257:-.257),r:.21});
const slots=[];
/* Posiciones en la cubierta. Dejar libres el PC, la impresora, la zona de
   embalaje, el dispensador, la abertura de Personal y las plataformas fijas. */
const freeX=x=>QX.planta.mesones.some(([a,b])=>x>=a+.39&&x<=b-.45)&&
 (!QX.local.i?Math.abs(x-16.665)>.94:true)&&
 Object.values(QX.local.balanzas).every(v=>Math.abs(v-x)>.86)&&
 QX.puestos.every(m=>Math.abs(x-m.printer)>.655&&Math.abs(x-m.x)>.7&&
 (!QX.local.envios.includes(m.i+1)||Math.abs(x-(m.x-1.29))>.73));
for(let k=40;k<=1885;k+=5){
 const x=k/100;if(!freeX(x))continue;
 const id='pesoM'+slots.length;
 slots.push(point[id]={id,x,y:1.0935,z:4.55,r:.41,ignore:'mesón'});
}
const cap=3,spacing=.78;
const blank=()=>({orders:[],serial:0,scales:[],locker:null,bot:null,names:[],sessions:[]});
// Posiciones 0, 1 y 2 conservan las repisas de las partidas antiguas.
const placeIndex=(level,col)=>level+3*col;
const lockerSpot=(n,level,col)=>{
 const m=door(n,level);
 return {...m,x:cabinet.x-.119,z:m.z+(col-1.5)*.111,y:m.y-.034,r:.059}
};
const newLocker=()=>Array.from({length:4},()=>({owner:null,guest:null,open:false,at:-1000,items:Array(12).fill(null)}));
function expand(f){
 for(const d of f?.locker||[])while(d.items.length<12)d.items.push(null)
}
const freshBot=()=>({x:dock.x,z:dock.z,yaw:dock.rot,height:.24,battery:100,enabled:false,phase:'idle',last:0,job:null,blocked:false,low:false,drive:0});
const atScale=(s,b,w)=>!!b&&(b.loc===QX.balanza(w)||s.facility?.scales.includes(b.loc));
const reading=(s,w)=>s.boxes.find(b=>atScale(s,b,w)&&(!b.window||b.window===w));
const scaleNear=(s,x,r=.71)=>s.facility?.scales.some(id=>Math.abs(point[id].x-x)<r);
const validSlot=(s,m)=>!scaleNear(s,m.x,spacing)&&!all(s).some(b=>/^base/.test(b.loc)&&Math.abs(point[b.loc].x-m.x)<.73)&&
 !(s.goods||[]).some(g=>Math.abs(g.x-m.x)<.59&&Math.abs(g.z-m.z)<.52&&g.y>.8&&g.y<1.5);
function space(s){
 const f=s.facility;
 let last=-1,count=0;
 for(const m of slots)if(m.x-last>=spacing&&validSlot(s,m)){last=m.x;count++}
 return Math.min(count,cap-f.scales.length)
}
function available(s,id){
 const f=s.facility;
 return (id==='scale'?space(s):Number(!f[id]))-f.orders.filter(o=>o.sku===id).length
}
function crates(s,item){
 for(const o of s.facility.orders){
   if(o.due>s.day||s.box[o.code])continue;
   const b=item({codigo:o.code,gramos:catalog[o.sku].g,canal:o.channel},1,'M');
   b.sku=o.sku;b.loc='camion'
 }
}
function reset(s,item){
 const f=s.facility??=blank();
 expand(f);f.sessions=[];
 for(const p of s.players)delete p.plan;
 for(const c of f.locker||[]){
   c.open=false;c.at=-1000;
   for(const g of c.items)if(g)s.nextGood=Math.max(g.key,s.nextGood)
 }
 if(f.bot)f.bot={...freshBot(),enabled:f.bot.enabled};
 // Al cambiar de plano reubicar las balanzas sobre cubiertas libres.
 if(f.site!==QX.local.i){
   const count=f.scales.length;f.scales=[];
   for(let j=0;j<count;j++){
     const m=slots.find(v=>validSlot(s,v));
     if(m)f.scales.push(m.id)
   }
   f.site=QX.local.i
 }
 crates(s,item)
}
function ensure(s,item){
 const f=s.facility??=blank();
 for(const turn of [s,s.inicio16,s.powerCheckpoint])expand(turn?.facility);
 if(f.site!==QX.local.i&&s.phase==='prep')reset(s,item);
 if(s.inicio16&&(!s.inicio16.facility||s.phase==='prep'&&s.inicio16.facility.site!==f.site))
   s.inicio16.facility=JSON.parse(JSON.stringify(f));
 // Las partidas anteriores conservan cualquier bulto apoyado al guardar.
 for(const b of Object.values(s.box))if(/^apoyo/.test(b.loc)){
   const m=point[b.loc];b.loc='piso'+b.id;b.floor={x:m.x,z:m.z,y:0}
 }
}
const inStore=p=>p.y<.07&&p.z>4.97&&p.z<QX.local.fondo&&p.x>.15&&p.x<19.26&&
 !(p.x<6&&p.z>12.74)&&!QX.enTramo(p.x,p.z);
const closest=(p,ms)=>ms.reduce((a,b)=>!a||dist(p,b)<dist(p,a)?b:a,null);
const floorConflict=(s,m,w,d)=>all(s).some(b=>b.floor?.y<1.84&&Math.abs(b.floor.x-m.x)<w+.32&&Math.abs(b.floor.z-m.z)<d+.32)||
 s.goods.some(g=>g.y<1.84&&Math.abs(g.x-m.x)<w+.15&&Math.abs(g.z-m.z)<d+.15);
function plan(s,p,sku){
 const scale=sku==='scale',fixed=sku==='locker'?cabinet:dock;
 const target=scale?closest(p,slots.filter(m=>validSlot(s,m))):fixed;
 const eye=p.y+1.62,dx=-Math.sin(p.yaw),dz=-Math.cos(p.yaw);
 const reach=Math.min(2.45,Math.max(.54,(eye-(scale?.95:.05))/Math.max(.01,-Math.tan(p.pitch))));
 const ghost={x:p.x+dx*reach,y:scale?.95:0,z:p.z+dz*reach,rot:scale?0:fixed.rot};
 let spot=null;
 if(scale){
   const t=(4.55-p.z)/dz,x=p.x+dx*t;
   if(dz<-.08&&t>0&&t<2.35&&Math.abs(eye+t*Math.tan(p.pitch)-1.05)<.52){
     const best=closest({x,z:4.55},slots.filter(m=>validSlot(s,m)));
     if(best&&Math.abs(best.x-x)<.24)spot=best;
   }
 }else{
   const x=fixed.x-p.x,z=fixed.z-p.z,t=x*dx+z*dz,y=eye+t*Math.tan(p.pitch);
   const clear=sku==='locker'?!floorConflict(s,fixed,.32,.54):!floorConflict(s,fixed,.44,.46);
   if(clear&&t>.38&&t<2.36&&Math.abs(x*dz-z*dx)<.62&&y>-.6&&y<(sku==='locker'?2.05:1.35)&&
      !s.players.some(v=>v.y<1&&dist(v,fixed)<.73))spot=fixed
 }
 return {target:target||slots[0],spot,ghost:spot||ghost,valid:!!spot&&inStore(p)}
}
function collision(f,x,z,y){
 if(f&&QX.energia){
   const [lo,hi]=QX.energia.sites;
   if(y<.5&&x>lo.x-.28&&x<8&&Math.abs(z-lo.z)<.62||
      y>2.3&&z>hi.z-.23&&z<15.2&&Math.abs(x-hi.x)<.62)return true
 }
 return y<1.91&&!!(f?.locker&&Math.abs(x-cabinet.x)<.515&&Math.abs(z-cabinet.z)<.807||
   f?.bot&&Math.abs(x-dock.x)<.74&&Math.abs(z-(dock.z+.382))<.36)
}
const norm=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
function command({s,p,i,c,sim,h,near,check,free,item,log}){
 const f=s.facility,{k,x}=c;
 check(f&&['live','close'].includes(s.phase)&&!s.practice,'Disponible durante la campaña');
 if(['login','request','dispatch','logout','control'].includes(k)){
   check(typeof c.pc==='string'&&(c.pc==='pc'||/^pc[1-7]$/.test(c.pc)&&point[c.pc]),'PC inválido');near(c.pc);
   if(k==='login'){
     const name=String(c.name||'').trim().replace(/\s+/g,' ');
     check(/^[\p{L}\p{M}\p{N} ._'-]{1,22}$/u.test(name),'Escribe tu nombre de operador (hasta 22 caracteres)');
     check(norm(c.password)===norm(QX.local.nombre),'Clave incorrecta. Usa el nombre de esta sucursal.');
     check(!f.names.some((v,j)=>j!==i&&v&&norm(v)===norm(name)),'Ese nombre ya corresponde a otro operador');
     f.names[i]=name;f.sessions[i]=c.pc;
     for(const d of f.locker||[])if(d.owner===i)d.name=name;
     return ''
   }
   check(f.sessions[i]===c.pc,'Ingresa en este computador');
   if(k==='logout'){f.sessions[i]=null;return ''}
   if(k==='request'){
     check(!s.mejorando&&(!s.test||s.test.tour)&&s.day<QX.planes.length-1,'No hay otro camión en esta partida');
     const product=typeof x==='string'&&Object.hasOwn(catalog,x)&&catalog[x];
     check(product&&available(s,x)>0,'No queda espacio para esa mejora');
     check(c.serial===f.serial,'Otro operador actualizó el pedido. Revisa el catálogo.');
     check(s.money>=product.price,'Falta prestigio acreditado. Se abona al firmar la salida.');
     const n=++f.serial,channel='B'+(1+(n-1)%3),code='M-'+String(n).padStart(2,'0');
     f.orders.push({code,sku:x,channel,due:s.day+1,by:i});
     s.money-=product.price;log('pedido21',code,channel);
     return code+' · Mañana por '+channel
   }
   if(k==='dispatch'){
     check(s.test?.tour&&s.one,'Solo en el recorrido de prueba');
     for(const o of f.orders)o.due=s.day;
     crates(s,item);return 'Simulación de mañana · Retira la orden en D1'
   }
 }
 if(k==='open'){
   check(h?.kind==='M'&&h.id===c.code&&h.inStore&&inStore(p),'Abre el pedido dentro de la bodega');
   check(!p.plan,'Ya tienes un plano abierto');p.plan=h.id;return 'Apunta a la zona azul y pulsa E'
 }
 if(k==='cancel'){delete p.plan;return 'Pedido cerrado'}
 if(k==='install'){
   check(h?.kind==='M'&&p.plan===h.id&&h.id===c.code&&h.inStore&&inStore(p),'Vuelve a abrir el pedido en bodega');
   const m=plan(s,p,h.sku);
   check(m.valid&&m.spot.id===x,'Zona ocupada o fuera de alcance · Apunta a la flecha');
   near({...m.spot,y:m.spot.y||.8});
   if(h.sku==='scale'){check(validSlot(s,m.spot)&&f.scales.length<cap,'Mesón ocupado');f.scales.push(x)}
   else{
     check(!f[h.sku],'El equipo ya está instalado');
     f[h.sku]=h.sku==='locker'?newLocker():{...freshBot(),last:s.clock}
   }
   delete p.plan;delete s.box[h.id];f.orders=f.orders.filter(o=>o.code!==h.id);
   log('instalar21',h.id);return catalog[h.sku].name+' · Instalación lista'
 }
 if(k==='locker'){
   const n=c.n,d=f.locker?.[n];
   check(Number.isInteger(n)&&d&&inStore(p)&&[0,1,2].includes(c.level??1),'Compartimento no disponible');
   near(door(n,c.level??1));check(p.x<cabinet.x-.21,'Ponte frente al locker');
   if(x==='register'){
     check(d.owner==null,'Este locker ya tiene dueño');
     check(!f.locker.some(v=>v.owner===i),'Ya tienes un compartimento');
     d.owner=i;d.name=f.names[i]||p.trabajador22?.nombre||'Operador '+(i+1);d.open=true;d.at=s.clock;
     return 'Locker '+(n+1)+' registrado a nombre de '+d.name
   }
   if(x==='permit'){
     check(d.owner===i&&s.players[1-i],'Solo el titular puede dar permiso a su compañero');
     d.guest=d.guest==null?1-i:null;
     return d.guest==null?'Permiso retirado':'Acceso concedido a '+(f.names[1-i]||'J'+(2-i))
   }
   check(d.owner===i||d.guest===i,'Locker privado · Pide permiso al titular');
   if(x==='door'){
     check(typeof c.open==='boolean'&&d.open!==c.open,'La puerta ya cambió');d.open=c.open===true;d.at=s.clock;return ''
   }
   check(d.open&&s.clock>=d.at+320,'Abre la puerta y espera que termine de girar');
   const level=c.level??1,col=c.col??0;
   check(Number.isInteger(col)&&col>=0&&col<4,'Espacio inválido');
   if(x==='store'){
     const g=p.life.held;
     check(g&&g.key===c.key&&!g.empty,'Toma un producto en la mano');
     const index=[0,1,2,3].map(j=>placeIndex(level,(j+col)%4)).find(j=>!d.items[j]);
     check(index!=null,'Repisa llena · Apunta a otro nivel');
     d.items[index]=g;QX.tienda.release(p.life);log('apoyo');
     return 'Repisa '+(level+1)+' · '+d.items.filter((v,j)=>v&&j%3===level).length+' / 4'
   }
   const index=placeIndex(level,col),g=d.items[index];
   check(x==='get'&&g&&g.key===c.key,'El producto ya no está en esa repisa');
   if(!p.life.held)free();
   QX.tienda.checkHand(s,p,c,h||p.receipt||p.bundle||p.label16);
   if(QX.dopamine.toy(g))QX.dopamine.reserve(p.life,g.id);
   QX.tienda.receive(p.life,g);d.items[index]=null;log('tomar');return QX.tienda.catalogo[g.id].name+' en mano'
 }
 if(k==='robot'||k==='control'||k==='retrieve'){
   const b=f.bot;check(b,'Todavía no hay un robot instalado');
   if(k==='robot')near({x:b.x,y:b.height+.29,z:b.z});
   if(k==='retrieve'){
     const v=s.box[c.code];check(v&&/^L[1-4]\./.test(v.loc)&&v.kind==='R'&&!v.pass,'Busca una llegada en su repisa');near(point[v.loc]);
     const ch='a'+(Number(v.loc[1])-1);
     check(point[ch]&&!b.low&&!b.job&&!b.request&&QX.robot21.free(s,ch),'Robot o canal ocupado');
     b.request=v.id;b.enabled=true;b.home=false;return v.id+' · Retirar hacia '+point[ch].ignore
   }
   check(['sort','stop','charge'].includes(x),'Orden desconocida');
   b.enabled=x==='sort';b.home=x==='charge';if(!b.enabled)b.request=null;
   b.finish=!!(x==='charge'&&b.job);
   return x==='sort'?'Q-01 · Ordenar llegadas':x==='charge'?'Q-01 · Regresar a la base':'Q-01 · Pausa'
 }
 throw Error('Operación de intranet desconocida')
}
function displayed(f){
 const list=[];
 f?.locker?.forEach((d,n)=>{if(d.open)d.items.forEach((g,j)=>{
   if(g){
     const m=lockerSpot(n,j%3,Math.floor(j/3)),p=QX.tienda.catalogo[g.id];
     const scale=Math.min(1,.24/(p.tall||p.h),.099/(p.toy?p.wide:p.readable?p.deep:p.r*2));
     list.push({...g,x:m.x+.031,y:m.y-.093,z:m.z,rot:p.readable?0:cabinet.rot,lockerScale:scale})
   }
 })});
 return list
}
QX.mejoras={newLocker,lockerSpot,placeIndex,freshBot,catalog,cabinet,dock,door,slots,dist,available,reset,ensure,command,atScale,reading,plan,collision,scaleNear,inStore,displayed};
})();
// Puntos interactivos en el mundo. El servidor vuelve a validar cada operación.
QX.mejoras.focus=function({p,s,h,t,send,offer,shift}){
 const f=s.facility,i=s.i,me=s.players[i],M=QX.mejoras;
 const cmd=(k,fields={})=>({op:'equipment',k,...fields});
 if(!f)return;
 if(p.y>.15)return;
 if(h?.kind==='M'&&me.plan===h.id&&shift)return {kind:'plano',label:'Cerrar plano',detail:'Conservas el pedido en la mano',run:()=>send(cmd('cancel'))};
 if(h?.kind==='M'&&M.inStore(p)){
   if(me.plan===h.id){
     const v=M.plan(s,p,h.sku),ok=v.valid;
     return {kind:'plano',label:ok?'Instalar '+M.catalog[h.sku].name:'Busca la zona azul',
       detail:M.catalog[h.sku].zone+' · Mayús + E para cancelar',
       run:()=>send(cmd('install',{x:v.spot?.id,code:h.id}))}
   }
   if(!shift&&h.inStore)return {kind:'pedido',label:'Abrir '+M.catalog[h.sku].name,detail:'E para desplegar el plano · Mayús para dejar la caja',run:()=>send(cmd('open',{code:h.id}))}
 }
 if(h?.kind==='Q'&&!h.accepted){
   for(const k of f.scales)if(!s.boxes.some(b=>b.loc===k))
     offer(k,'Pesar '+h.id,'Balanza B-30 · PC '+QX.numero(h.window),{op:'put',k},-.32,.04)
 }
 if(!h&&!t&&!me.receipt&&!me.bundle){
   f.locker?.forEach((d,n)=>{
     const name=d.owner==null?'Libre':d.name;
     const act=(x,o={})=>cmd('locker',{n,x,...o}),tip=d.owner===i&&s.players.length>1?' · Mayús + E para '+(d.guest==null?'compartir':'retirar permiso'):'';
     const center=M.door(n),handle={...center,x:center.x-(d.open?.48:0),z:center.z+(d.open?-.24:.17),r:.112};
     const owned=d.owner===i||d.guest===i;
     let label='Registrar locker '+(n+1),action=act('register'),hint='Quedará a tu nombre';
     if(d.owner!=null){
       label=owned?(d.open?'Cerrar':'Abrir')+' locker '+(n+1):'Locker privado';
       action=act('door',{open:!d.open});hint=name+tip;
       if(shift&&d.owner===i&&s.players.length>1){
         label=(d.guest==null?'Dar acceso a ':'Quitar acceso a ')+(f.names[1-i]||'J'+(2-i));action=act('permit')
       }
     }
     offer({...center,r:.237},label,hint,action,d.open?.24:-.15);
     offer(handle,label,hint,action,-.38);
     for(let level=0;level<3;level++){
       const m=M.door(n,level);
       if(!d.open||!owned||shift){offer(m,label,hint,action,-.16);continue}
       const held=me.life.held,cols=[0,1,2,3],count=cols.filter(j=>d.items[M.placeIndex(level,j)]).length;
       const info='Repisa '+(level+1)+' · '+count+' / 4';
       if(held)offer(m,count<4?'Guardar '+QX.tienda.catalogo[held.id].name:'Repisa llena',info,act('store',{level,key:held.key}),-.18);
       else if(!count)offer(m,label,hint,action,.06);
       for(const col of cols){
         const spot=M.lockerSpot(n,level,col),g=d.items[M.placeIndex(level,col)];
         if(g&&!me.life.offhand&&(!held||s.boardOwner!==i)){
           // Con una mano libre hay que apuntar directamente al producto para retirarlo.
           offer(spot,'Sacar '+QX.tienda.catalogo[g.id].name,info,act('get',{level,col,key:g.key,otherKey:held?.key}),held?-.22:-.37)
         }else if(held&&!g)offer(spot,'Guardar '+QX.tienda.catalogo[held.id].name,info,act('store',{level,col,key:held.key}),-.25)
       }
     }
   });
   const b=f.bot;
   if(b&&!me.life.held){
     const action=shift?'charge':b.enabled||b.home?'stop':'sort';
     const msg={charge:'Enviar a cargar',stop:'Detener Q-01',sort:'Ordenar llegadas'};
     offer({id:'qbot',x:b.x,y:b.height+.29,z:b.z,r:.42},msg[action],
       Math.ceil(b.battery)+' % · '+QX.robot21.status(b)+' · Mayús + E para cargar',cmd('robot',{x:action}),-.15)
   }
 }
};
