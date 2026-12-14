'use strict';
// Recorridos continuos desde el inicio de la visita. La segunda verificación
// comprueba cada casillero por visibilidad y distancia desde suelo conectado.
const assert=require('node:assert/strict');
const {mundo}=require('../tools/sedes.cjs');
const atlas=require('../dist/marca/atlas.json').regiones;
for(const i of [0,1,2,3,4,5]){
 const {QX:m,sim,config}=mundo(i),p=sim.player,T=m.tienda;
 const g=m.partida(config,{solo:true,one:true,sim,test:{day:i*7,tour:true}}),s=g.state;
 Object.assign(p,s.players[0]);
 const scene=sim.scene,name=m.local.nombre;
 assert.equal(scene.obstaculos.filter(o=>o.id==='basurero').length,5);
 // El jugador está en la sala de espera y mira al mostrador.
 const orden=m.planta.vanos.map(([a,b],k)=>({id:k+1,x:(a+b)*.5})).sort((a,b)=>b.x-a.x);
 assert.equal(orden.length,m.local.ventanas);
 for(const [j,{id}] of orden.entries()){
   const num=String(j+1).padStart(2,'0');
   assert.equal(m.numero(id),num,name+' en '+id);
   assert.equal(m.retiro(id),m.local.retiros.includes(id));
   assert.notEqual(m.local.retiros.includes(id),m.local.envios.includes(id));
 }
 assert.equal(m.numero(4),['01','02','03','04','03','04'][i]);
 if(i>=2)assert.equal(m.numero(6),[0,0,'02','03','02','03'][i]);
 const geo=m.construir();
 for(const face of geo.caras)if(face.key)assert(face.key[0]==='@'?m.regiones[face.key.slice(1)]:atlas[face.key],face.key);
 assert(!geo.caras.some(f=>/basura|envase/i.test(f.key||'')));
 assert.equal(geo.caras.filter(f=>f.key==='futuro').length,i?1:0);
 geo.caras.length=0;
 const go=(x,z)=>{
   for(let k=0;Math.hypot(x-p.x,z-p.z)>.038;k++){
     if(k>480)throw Error(name+' hacia '+[x,z]+' desde '+[p.x,p.z,p.y]);
     p.yaw=Math.atan2(p.x-x,p.z-z);p.pitch=0;sim.tick(1,0,true)
   }
 };
 const door=id=>{
   const d=scene.puertas.find(a=>a.id===id);p.pitch=0;p.yaw=Math.atan2(p.x-d.x,p.z-d.z);
   assert.equal(sim.use(),id,name+' '+id);for(let k=0;k<50;k++)sim.tick();assert.equal(d.t,+d.open)
 };
 const shop=(k,fields)=>{
   Object.assign(s.players[0],{x:p.x,y:p.y,z:p.z,yaw:p.yaw,pitch:p.pitch});
   const v=g.command(0,{op:'shop',k,...fields});assert(v.ok,v.msg)
 };
 const cross=m.local.cebra,ocho=16.65+m.local.ocho,toy=m.dopamine.X;
 // El portal de entrada del local de juguetes está alineado con su góndola central.
 go(16.85,-2.19);go(cross,-2.19);go(cross,-14.32);
 for(const x of [toy,ocho]){
   const item=x===toy?m.dopamine.items[4]:T.bays[2];
   go(x,-14.32);go(x,-19.74);go(item.x,x===toy?-19.918:-20.615);
   p.yaw=0;p.pitch=x===toy?-.188:-.22;
   assert.equal(T.aim(sim,p),item.id,name+' tienda '+x);shop('buy',{id:item.id});
   const held=s.players[0].life.held;
   if(x===toy){shop('use',{key:held.key});shop('use',{key:held.key});shop('equip',{key:0})}else shop('use',{key:held.key});
   g.advance(s.clock+92000);go(x,-19.74);go(x,-14.32)
 }
 assert(s.players[0].life.pocket[0].used===1&&s.players[0].life.held.empty);
 if(i)for(const x of [11.46,15.07]){go(x,-14.36);p.yaw=0;assert.equal(T.aim(sim,p),undefined);assert.equal(sim.target(),null);go(x,-14.32)}
 go(cross,-14.32);go(cross,-2.19);go(16.85,-2.19);door('entrada');go(16.85,1.75);go(3.6,1.75);
 go(3.6,2.7);door('personal');go(3.6,5.73);
 for(const k of [...m.local.envios,...m.local.retiros]){
   const t=m.sitios['pc'+k];go(Math.min(t.x,18.38),5.61);
   for(const id of ['imp','pc','v'])assert(m.aMano(sim,p,m.sitios[id+k]),name+' '+id+k)
 }
 go(17.99,5.67);assert(m.aMano(sim,p,m.sitios.D1));go(8.85,5.71);go(8.85,14.26);assert.equal(p.y,2.88);
 door('despacho');go(11.02,14.27);go(8.85,14.27);go(8.85,5.74);assert.equal(p.y,0);
 go(3.6,5.74);go(3.6,1.76);go(1.39,1.76);go(1.39,1.26-m.local.frente);door('salida');go(1.39,-2.33);
 // El espacio libre se explora con el radio, la altura y la oclusión del motor.
 const pending=new Set(Object.values(m.sitios).filter(a=>/^[LS][1-9]\.\d+$/.test(a.id)));
 assert.equal(pending.size,24*m.local.filas);
 const points=[[36,23]],seen=new Set(),blocked=scene.obstaculos;
 for(let j=0;j<points.length;j++){
   const [a,b]=points[j],key=a+100*b;if(seen.has(key))continue;seen.add(key);
   const x=a/4,z=b/4;if(x<.3||z<5.26||x>19||z>m.local.fondo-.28||m.enTramo(x,z)||m.extra(false,x,z,0)||blocked.some(o=>sim.touches(o,x,z,0)))continue;
   for(const t of pending)if(m.aMano(sim,{x,y:0,z},t))pending.delete(t);
   points.push([a+1,b],[a-1,b],[a,b+1],[a,b-1])
 }
 assert.deepEqual([...pending].map(x=>x.id),[],name+' casilleros');
 console.log('OK',name,'rutas y compras, dos pisos, portales, 5 basureros,',24*m.local.filas,'casilleros')
}
