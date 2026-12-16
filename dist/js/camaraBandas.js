// El rótulo y la puerta son dos tomas del mismo local. El tiempo de
// los peatones es independiente del recorrido de la cámara.
QX.camaraBandas=function(){
 'use strict';
 const smooth=t=>t*t*t*(10+t*(6*t-15))
 const lerp=(a,b,t)=>a+(b-a)*t
 let moving=null,atMenu=false,still=false,lastView=null,finish
 // En la portada se sigue la curva del rótulo original. La altura compensa
 // el campo de visión para dejar los mostradores debajo del nombre.
 const clamp=x=>Math.max(0,Math.min(1,x))
 const focal=aspect=>.728*Math.min(1,aspect/1.13)
 function titleView(t,aspect){
   const v=QX.vistaLetrero(t,aspect)
   const h=focal(aspect)*v[3]
   v[2]-=Math.atan2(.269,h)
   if(aspect>=1.18)return v
   // La toma vertical recorre el letrero desde un extremo y aprovecha
   // la perspectiva para que quepan la marca y la vereda.
   const ratio=smooth(clamp((1.18-aspect)/.74))
   const phase=t*Math.PI/13
   const delta=lerp(v[0][0]-9.65,6.92+.72*Math.sin(phase),ratio)
   const eyeY=lerp(v[0][1],2.06+.078*Math.sin(phase*2),ratio)
   const distance=lerp(-v[0][2]-.544-QX.local.frente,3.35-.31*Math.sin(phase),ratio)
   const a=Math.atan2(delta-3.465,distance),b=Math.atan2(delta+3.465,distance)
   const centre=(b+a)*.5
   // Deja margen al extremo más cercano del acrílico en pantallas
   // intermedias y enlaza la lente con la órbita horizontal sin saltos.
   const span=lerp(.82,.87,ratio) - .052*Math.exp(-Math.pow((aspect-.79)/.17,2)) - .07*clamp((.435-aspect)/.12)
   const f=aspect*span/(2*Math.tan((b-a)/2))
   const front=distance/Math.cos(centre)
   const offset=lerp(.269,.228,ratio)-.034*Math.exp(-Math.pow((aspect-.59)/.12,2))
   const pitch=Math.atan2(3.51-eyeY,front)-Math.atan2(offset,f)
   const mix=smooth(clamp((1.18-aspect)/.21))
   return [[9.65+delta,eyeY,-distance-.544-QX.local.frente],Math.PI-centre,lerp(v[2],pitch,mix),lerp(v[3],f/focal(aspect),mix)]
 }
 function glass(aspect){
   // El centro óptico queda a media altura de la vidriera. Se compensa
   // la distancia oblicua para conservar las proporciones de los peatones.
   const wide=smooth(clamp((aspect-.56)/1.13))
   const x=lerp(18.98,21.62,wide),y=lerp(1.81,1.98,wide),z=lerp(-5.96,-6.46,wide)
   const aim=lerp(16.28,16.32,wide)
   const dx=x-aim,dist=Math.hypot(dx,z)
   const pitch=Math.atan2(1.42-y,dist)
   const lens=dist*lerp(.157,.184,wide)/focal(aspect)
   return [[x,y,z-QX.local.frente],Math.PI+Math.atan2(-dx,-z),pitch,lens]
 }
 return {
   get travelling(){return !!moving},
   view(clock,aspect,menu,reduce){
     if(!moving){atMenu=menu;still=reduce}
     const target=atMenu?glass(aspect):titleView(still?0:clock,aspect)
     if(!moving)return lastView=target
     const {from,start,duration}=moving
     const t=smooth(Math.max(0,Math.min(1,(performance.now()-start)/duration)))
     const angle=target[1]-from[1]
     lastView=[from[0].map((n,i)=>lerp(n,target[0][i],t)),from[1]+Math.atan2(Math.sin(angle),Math.cos(angle))*t,lerp(from[2],target[2],t),lerp(from[3],target[3],t)]
     if(t>=1){moving=null;finish?.();finish=null}
     return lastView
   },
   travel(toMenu,reduce=false){
     still=reduce
     if(toMenu===atMenu && !moving)return Promise.resolve()
     const from=lastView||titleView(0,innerWidth/innerHeight)
     atMenu=toMenu
     finish?.()
     if(still){moving=null;return Promise.resolve()}
     moving={from,start:performance.now(),duration:atMenu?1190:815}
     return new Promise(resolve=>finish=resolve)
   }
 };
};
