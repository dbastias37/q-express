// Puntos físicos compartidos por el selector de acciones y la autoridad de salas.
(()=>{
 const points=QX.sitios={};
 function at(id,x,y,z,r=.42,ignore=null,rot=0){return points[id]={id,x,y,z,r,ignore,rot}}
 at('ficha',4.49,1.44,4.64,.56);
 at('cartel',QX.local.i>=2?15.61:15.30,1.58,.385-QX.local.frente,.40);
 at('cierre',4.49,1.975,4.64,.33);
 at('D1',18.86,1.20,5.6,.66,'D1');
 at('pc',11.48,3.963,10.34,.59);for(const [k,x] of Object.entries(QX.local.balanzas))at(k,x,1.0935,4.49,.52);
 QX.puestos.forEach(({x,y,z,button,printer},i)=>{
   const [l,h]=QX.planta.vanos[i],k=i+1;
   at('v'+k,(l+h)/2-.23,1.23,4.54,.57);
   at('bot'+k,button,1.04,4.69,.23);
   at('pc'+k,x,y,z,.295);at('imp'+k,printer,1.063,4.73,.246);
 });
 for(const c of QX.canales)at(c.id,c.x,c.y,c.z,c.tipo==='bajar'?.303:.49,c.name,c.rot);
 for(let [j,[l,h,f,b]] of [...QX.planta.salidas,...QX.planta.llegadas].entries()){
   let long=j>=QX.local.filas,id=(long?'L':'S')+(j%QX.local.filas+1);
   for(let n=0;n<3;n++)for(let i=0;i<4;i++)
    at(id+'.'+(n*4+i),(l+h)/2+(long?0:(i-1.5)*.804),.178+.529*n,(f+b)/2+(long?(i-1.5)*.776:0),.36,id,long?Math.PI/2:0)
 }
 for(let k=0;k<3;k++){const m=QX.patio.channel(k);points[m.id]=m}
 at('M1',.485,.91,5.35,.36,'mesa');at('M2',1.185,.91,5.35,.36,'mesa');
 at('apoyo1',7.32,.92,9.24,.47,'apoyo');at('apoyo2',6.53,.92,9.24,.47,'apoyo');
 for(const [i,x] of (QX.local.i?[.63,2.86]:[1.12,4.81,8.14,12.02,17.79]).entries())at('base'+i,x,.95,4.62,.33,'mesón');
 QX.extra=(mesa,x,z,y,f)=>!!(y<.91&&mesa&&x<1.85&&z>4.72&&z<5.95||QX.mejoras?.collision(f,x,z,y));
 QX.inicioOperador=i=>({x:i?4.96:4.04,y:0,z:5.87,yaw:i?.36:-.35,pitch:-.14});
 // Las manos deben estar libres de cajas al entrar al tramo inclinado.
 // Quien reanuda una partida antigua en la escalera puede volver al rellano.
 QX.enTramo=(x,z)=>{
   const {izq,der,pie,fin}=QX.planta.escalera;
   return x>=izq&&x<der&&z>pie&&z<fin
 };
 QX.pasoConCaja=(p,x,z)=>QX.enTramo(x,z)&&!QX.enTramo(p.x,p.z);
 QX.puntoEntrega=p=>({x:p.x,y:p.y+1.22,z:p.z,r:.36,id:'compañero'});
 QX.enMano=(p,boxes)=>{
   if(!p)return null;
   const held=boxes.find(b=>b.loc==='mano'+p.id),guide=boxes.find(b=>b.guide?.loc==='papel'+p.id);
   if(held)return {kind:'box',code:held.id,name:'caja'};
   if(guide)return {kind:'guide',code:guide.id,name:'guía'};
   if(p.receipt)return {kind:'receipt',code:p.receipt.code,name:'recibo'};
   if(p.label16)return {kind:'label16',code:p.label16,name:'rótulo'};
   if(p.bundle)return {kind:'bundle',code:p.bundle.code,name:'embalaje'};
   return null
 };
 QX.sitioCaja=b=>b.floor||points[b.loc];
 QX.aMano=(sim,p,obj,dist=2.49)=>{
   if(!obj)return false;
   const {x,y,z,ignore}=obj;
   if(Math.hypot(p.x-x,p.y+1.62-y,p.z-z)>dist)return false;
   if(obj.id==='D1'&&p.x>=QX.planta.porche[0])return false;
   if(p.z<4.07&&z>=4.07)return false;
   if((y>=2.88)!==(p.y>2.1)&&obj.id!=='compañero'&&!QX.patio.onDeck(p))return false;
   if(sim){const prev=sim.player;const {x:X,y:Y,z:Z}=prev;Object.assign(prev,{x:p.x,y:p.y,z:p.z});
    const blocked=sim.occluded(x,y+.055,z,ignore);Object.assign(prev,{x:X,y:Y,z:Z});if(blocked)return false}
   return true
 };
})();
