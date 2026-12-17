// Shared UV layout. Independent geometry edits trigger a neutral fallback until rebaked.
QX.empaquetar=function(scene,density=32){
 const todo=[]; let hash=2166136261;
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
 for(const c of scene.caras){
   if(c.tag==='patio lateral')continue;
   const v=c.v;
   let w=dist(v[0],v[1]),h=dist(v[0],v[3]);
   if(c.tag==='acrílico'||c.tag==='mercadería'||c.hoja>=0||c.key||['light','skyroof','glass','film'].includes(c.m)||c.tag==='barrio'||dist(v[2],v[3])<w*.91||Math.min(w,h)<.026||w*h<.0021)continue;
   let k=c.tag==='calle'?density*.43:density;
   if(c.tag==='estructura')k*=.67;
   const a=Math.ceil(w*k)+2,b=Math.ceil(h*k)+2;
   todo.push({a,b,c});
   for(const n of [...v[0],...v[2],a,b])hash=Math.imul(hash^Math.round(n*1000),16777619);
 }
 let x=0,y=0,row=0;
 todo.sort((a,b)=>b.b-a.b);
 for(const {a,b,c} of todo){
   if(x+a>4096){y+=row;x=0;row=0}
   c.lm=[x,y,a,b];x+=a;row=Math.max(row,b)
 }
 return {hash:hash>>>0,h:y+row,n:todo.length,density};
};
