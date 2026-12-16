// Ejecuta la proyección real sin servidor ni WebGL. La cámara simulada difiere
// de la cámara renderizada para detectar errores al salir de un PC o al girar.
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const file=process.argv[2]||[path.join(__dirname,'escena03.js'),path.resolve(__dirname,'../dist/js/escena03.js')].find(f=>fs.existsSync(f));
const noop=()=>{},q={numero:String,regiones:{},partes:[],local:{i:0,filas:0},planta:{salidas:[],llegadas:[],vanos:[]},
 sitios:{cartel:{x:4,y:2,z:0},ficha:{x:0,y:0,z:0},cierre:{x:0,y:0,z:0},v1:{x:5}},
 gestos:{playback:()=>({sync:noop,pose:()=>null})}};
vm.runInNewContext(fs.readFileSync(file,'utf8'),{QX:q},{filename:file});
const {sin,cos,PI}=Math;
let maxDrift=0,ticks=0;
function near(a,b,eps=1e-10){
 const err=Math.abs(a-b);
 assert(err<=eps,'Diferencia '+err+' entre '+a+' y '+b);
 if(eps===1e-10)maxDrift=Math.max(maxDrift,err)
}
function point(a){return [a.tx,a.door.y,a.tz]}
function inView(a,[eye,yaw,pitch]){
 const [x,y,z]=point(a).map((u,j)=>u-eye[j]),d=x*sin(yaw)+z*cos(yaw);
 return [x*cos(yaw)-z*sin(yaw),y*cos(pitch)+d*sin(pitch),d*cos(pitch)-y*sin(pitch)]
}
function sameMatrix(a,b){
 point(a).forEach((v,k)=>near(v,point(b)[k]));
 for(const key of ['cos','sin','pitch','roll'])near(a[key],b[key])
}
function test(i){
 const actors=new Proxy({},{get(o,k){return o[k]??=( {key:k,visible:false,door:{y:0},sin:0,cos:1} )}});
 const arm=actors.primera1,paper=actors.recibo13,client=actors.publico8ticket;
 const O={actors,solid:noop,frame:0,boxes:[],canales:[],dirty:noop,
   pose(v,x,y,z,r=0){Object.assign(v,{visible:true,tx:x,tz:z,sin:sin(r),cos:cos(r)});v.door.y=y}};
 const sim={player:{x:5,y:0,z:4.6,yaw:.29,pitch:.21},scene:{puertas:[]},camera:()=>[5,1.62,4.6]};
 const projection=q.proyectar(O,sim,{maniobraS:6,portonS:1.6});
 const me={id:i},s={i,players:[],boxes:[],lot:1,day:1,clock:0,phase:'prep',events:[],list:[],damage:[],shift:{people:[]}};
 s.players[i]=me;
 projection.sync(s);
 const draw=(view,ms=0)=>{
   O.visualMs=ms;O.frame++;ticks++;
   for(const v of Object.values(actors)){v.visible=false;v.pitch=0;v.hand=false}
   projection.draw(view)
 };
 const attached=()=>{
   assert(paper.visible&&arm.visible,'Falta hoja o mano');
   assert.equal(arm.papel20,true);assert.equal(arm.soltarPapel20,0);
   assert.equal(arm.hand,paper.hand,'Capas de profundidad incompatibles');
   sameMatrix(arm,paper)
 };
 for(const label of [false,true]){
   me.receipt=label?null:{win:1,code:'Q-17'};me.label16=label?'Q-21':null;
   const local=label?[.22,-.20,-.5]:[.159,-.103,-.47];
   const tilt=label?-.24:.165;
   for(let j=0;j<=720;j++){
     const t=j*PI/180;
     const view=[[5+.46*cos(t),1.62+.015*sin(8*t),4.6+.18*sin(t)],2*t-4*PI,1.546*cos(2.5*t)];
     draw(view);attached();
     for(const obj of [arm,paper]){
       inView(obj,view).forEach((v,k)=>near(v,local[k]));
       near(obj.sin,sin(view[1]));near(obj.cos,cos(view[1]));near(obj.pitch,view[2]+tilt)
     }
   }
   draw();attached();
   inView(paper,[sim.camera(),sim.player.yaw,sim.player.pitch]).forEach((v,k)=>near(v,local[k]))
 }
 me.label16=null;draw();
 assert(!arm.visible&&!paper.visible&&!arm.papel20,'Quedó la pose al dejar el rótulo');
 const customer={style:8,no:2,x:5,z:3.2,sit:0,yaw:PI,receipt:true};
 s.shift.people=[customer];s.shift.handOff={no:2,at:0,win:1,i};
 let last;
 for(let t=0;t<=1000;t+=5){
   const yaw=PI-.03+t*.0012;
   draw([[5,1.62,4.6],Math.atan2(sin(yaw),cos(yaw)),.33*sin(.004*t)],t);
   if(t<530){attached();assert(!client.visible);assert.equal(arm.hand,t<310)}
   if(t===530){
     assert(!client.visible&&paper.visible);
     sameMatrix(arm,paper);sameMatrix(paper,client);
     point(paper).forEach((v,k)=>near(v,last.pt[k],.0005))
   }
   if(t>530&&t<1000){
     assert(paper.visible&&!client.visible&&arm.visible&&arm.soltarPapel20>0);
     sameMatrix(paper,client)
   }
   if(t>0&&t<530)assert(Math.abs(arm.cos-last.cos)+Math.abs(arm.sin-last.sin)<.1,'Salto de giro');
   last={pt:point(arm),sin:arm.sin,cos:arm.cos}
 }
 assert(paper.visible&&!arm.visible&&!arm.papel20&&arm.soltarPapel20===0);
 me.receipt={win:1,code:'Q-18'};draw(undefined,1100);
 assert(client.visible);attached();me.receipt=null;
 s.shift.handOff=null;s.shift.people=[];s.shift.flip={open:true,at:0,i};draw(undefined,350);
 assert(arm.visible&&!arm.papel20,'El cartel heredó la pose de papel')
}
test(0);test(1);
console.log('OK · '+ticks+' cuadros · J1/J2 · giro e inclinación, entrega y salida de pose · error máximo '+maxDrift.toExponential(2));
