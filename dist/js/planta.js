/* Metros. X hacia el este, Z al fondo, Y arriba. Cada intervalo especifica caras. */
globalThis.QX = { partes:[], planta:{
  calle:[0,26.25,-4,-.25], hall:[0,19.30,0,3.95], servicio:[0,19.30,4.07,15.20],
  porche:[19.55,26.25,0,15.20], bano:[0,5.82,12.85,15.20],
  oficina:[9.82,19.30,9.87,15.20], alto:2.88, techo:5.85, cielo:3.15,
  entrada:[15.92,17.78], salida:[.43,2.33], carga:[20.16,25.65],
  sillas:{x:5.60,paso:.63,n:13,z:.47}, tv:[.95,2.72], maquina:[16.26,17.99,3.43,3.95],
  vanos:[[.13,2.90],[5.04,7.04],[8.48,10.48],[12.36,14.36]],
  mesones:[[0,3],[4.2,19.3]], fondo:4.98, cubierta:.95,
  personal:[3.05,4.15], D1:[5.1,6.1], aseo:[13.6,14.5], puerta:[13.83,14.83],
  escalera:{izq:8,der:9.70,pie:9.75,n:16,huella:.26,peralte:.18,
    get fin(){return this.pie+(this.n-1)*this.huella}},
  norte:[10.03,19.13], lateral:[10.31,13.05], antepecho:.80,
  mesa:[10.28,12.26,10.05,11.65], archivo:[11.34,17.36,14.6,15.2],
  salidas:[6.82,8.86,10.90].map(z=>[.86,4.48,z,z+.86]),
  llegadas:[11.58,14.7,17.58].map(x=>[x,x+.86,6.35,9.73]),
  A:{enlace:'interno',centros:[10.65,13.60,16.70],z:9.45,arriba:[15.75,17.72,9.87,10.67]},
  B:{enlace:'porche',centros:[10.95,12.51,14.18],x:18.9},
  avatar:{radio:.30,altura:1.78,ojos:1.62,marcha:1.85,carrera:4.25},
  inicio:{x:16.85,z:-1.8,yaw:Math.PI,pitch:.07}, inspeccion:{x:20.5,z:2.35,yaw:3.47,pitch:.05}
}};

// Coordenadas del camión estacionado frente a D1. La cabina mira a la calle.
(()=>{
 const x=22.961,rear=12.08,front=6.36,deck=1.018,foot=14.85,scanner=18.62;
 const slots=[];
 for(let row=0;row<8;row++)for(let level=0;level<3;level++)for(const side of [-1,1]){
   slots.push({x:x+side*.862,y:deck+.17+level*.65,z:rear-.42-row*.674,
     rot:Math.PI/2,r:.29,side,level,row})
 }
 const shelves=slots.length;
 for(let row=0;row<8;row++)slots.push({x:x-.27,y:deck,z:rear-.42-row*.674,rot:Math.PI/2,r:.30,row});
 const channel=k=>({id:'t'+k,x:20.52,y:1.05,z:QX.planta.B.centros[k],r:.44,rot:Math.PI/2,ignore:'tubos B'});
 const inPass=(x,z)=>z>QX.planta.porche[3]+.18&&z<QX.planta.porche[3]+2.18;
 const crossing=(p,X,Z)=>inPass(X,Z)&&Math.abs(X-scanner)<.32&&Math.abs(X-scanner)<Math.abs(p.x-scanner)+1e-6;
 const lane=p=>Math.abs(p.x-x)<1.56&&p.z>0&&p.z<foot+.18;
 function support(X,Z){
   if(Math.abs(X-x)>1.14||Z<front-.12||Z>foot)return null;
   return deck*Math.min(1,(foot-Z)/(foot-rear))
 }
 function blocked(s,X,Z){
   if(!s||!lane({x:X,z:Z}))return false;
   if(s.truck!=='listo')return true;
   const width=Math.abs(X-x);
   return (Z>=4.12&&Z<front+.16&&width<1.44)||
     (Z>=front&&Z<=rear+.07&&width>=.86&&width<1.45)||
     (!s.doors?.furgon&&width<1.3&&Math.abs(Z-rear)<.31)
 }
 const latch={x,y:1.93,z:rear+.10,r:.70};
 const onDeck=p=>Math.abs(p.x-x)<1.13&&p.z>front&&p.z<rear+.29&&Math.abs(p.y-deck)<.15;
 const nearScanner=p=>inPass(p.x,p.z)&&Math.abs(p.x-scanner)<1.95;
 QX.patio={x,rear,front,foot,deck,slots,shelves,scanner,channel,crossing,lane,support,blocked,latch,onDeck,nearScanner};
})();
