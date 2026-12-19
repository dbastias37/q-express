/* Cliente de la tienda. La campaña sólo cambia mediante los comandos de partida.
   El banco tiene un monedero de prueba efímero. */
QX.compras=function({sim,O,panel,mission,params,avisar,clear,foley,dirty,coarse}){
 const J=QX.dopamine,T=QX.tienda,{catalogo,ice}=T,L=QBitsBatteryLiquid,a=sim.player,scene=sim.scene;
 const $=s=>document.getElementById(s),sin=Math.sin,cos=Math.cos,pi=Math.PI;
 const Lib=QX.libreria,books=params.has('libreria')&&!mission;
 const toys=params.has('dopamine')&&!mission,demo=(params.has('tienda')||toys||books)&&!mission;
 const minmax=(v,l,h)=>Math.max(l,Math.min(v,h));
 const bank={players:[{life:T.stats(books?40000:toys?37500:30000)}],i:0,goods:[],nextGood:0,demo:true,phase:'live'};
 const state=()=>mission?O.estado:bank,life=()=>{const s=state();return s?.players[s.i]?.life};
 // La elección la confirma el motor al recoger el producto del estante.
 // Inspeccionarlo o probar el juguete en el visor no consume la muestra.
 const gifts=()=>{const s=state();return s?.one&&s.practice?s.samples:null};
 const chosen=p=>gifts()?.[p.readable?'libreria':p.toy?'dopamine':'ocho'];
 const giftNote=p=>chosen(p)!=null?'Ya elegiste '+catalogo[chosen(p)].name:'Una elección gratis por tienda';
 const inStore=()=>a.z< -12.56&&a.x>.53&&a.x<26.5;
 const busy=()=>O.hand||O.paper||state()?.players[state().i]?.receipt||state()?.players[state().i]?.bundle||state()?.players[state().i]?.label16;
 if(demo){
   Object.assign(a,books?{x:QX.local.i?Lib.door:Lib.X,y:0,z:-12.93,yaw:0,pitch:.215}:{x:toys?J.X:T.center,y:0,z:-6.6,yaw:0,pitch:.026});
   a.y=sim.floor(a.x,a.z);Object.assign(life(),{stress:46,energy:55});
   document.body.classList.add('demo05')
 }
 const drawables=scene.actores.filter(t=>t.copies&&t.key.startsWith("o5"));
 const hands=[null,null];
 const samples=new Map(),previous=new Map(),falls=new Map();
 const base=(p,g)=>p.toy?(g.open?(p.family===0?.094:p.h*1.13):p.tall):!ice(p)?p.h:g.empty?.104:g.open?.155:p.h;
 let lockerParts=null;
 const project=(key,xyz,yaw=0,pitch=0,hand=false)=>{
   const [x,y,z]=xyz,j={tx:x,tz:z,door:{y},cos:cos(yaw),sin:sin(yaw),pitch,hand,visible:true,radius:.43};
   lockerParts?.push(j);O.actors['o5'+key].copies.push(j);return j
 };
 const basis=(v,yaw,pitch)=>{
   const [x,y,z]=v,w=z*cos(pitch)+y*sin(pitch);
   return [x*cos(yaw)+w*sin(yaw),y*cos(pitch)-z*sin(pitch),w*cos(yaw)-x*sin(yaw)]
 };
 const plus=(p,q)=>p.map((v,k)=>v+q[k]);
 const canto=(p,sign)=>[sign*p.w/2,-p.h*.276,0];
 const alturaAgarre=(p,g)=>ice(p)?(g.empty?.003:.044):p.h*.203;
 const toys3D=QX.animarJuguetes(project,basis,plus);
 function fluid(p,g,xyz,yaw,pitch,hand,dt,fraction=.887){
   const k=g.key??'preview',sample=samples.get(k)||{wave:L.createState()};
   samples.set(k,sample);
   let dp=sample.xyz?xyz.map((v,i)=>v-sample.xyz[i]):[0,0,0];
   const velocity=dp.map(v=>minmax(v/dt,-5,5)),omega=[(pitch-(sample.pitch??pitch))/dt,(yaw-(sample.yaw??yaw))/dt,0];
   const q=[cos(yaw/2)*sin(pitch/2),sin(yaw/2)*cos(pitch/2),-sin(yaw/2)*sin(pitch/2),cos(yaw/2)*cos(pitch/2)];
   const dims=[p.r*1.88,p.h*.858,p.r*1.88];
   const n=L.updateState(sample.wave,{position:xyz,velocity,quaternion:q,angularVelocity:omega,dt},dims,fraction);
   const normal=L.localNormal(n,q);
   const signature=normal.map(v=>v.toFixed(5)).join()+fraction;
   if(sample.sig!==signature){
     const surface=L.fillMesh(dims,normal,fraction);
     sample.offset=surface.offset-normal[1]*p.h*.046;
     sample.sig=signature
   }
   const offset=sample.offset;
   Object.assign(project('liquid'+p.id,xyz,yaw,pitch,hand),{
     pool:[...normal,offset],bottle:[p.r*.941,p.h,p.id===0?.645:.746,p.id===1?1:0]
   });
   if(p.id===2){
     const blob=sample.blob??=Array.from({length:23},(_,j)=>({
       v:[.021*sin(8*j),-.129+j*.0093,.022*cos(7*j)],speed:[0,0,0],rot:j*8
     }));
     const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
     const grav=L.localNormal([0,1,0],q);
     const shake=velocity.map((v,i)=>minmax(v-(sample.velocity?.[i]||0),-1.3,1.3));
     const force=[shake[0]*cos(yaw)-shake[2]*sin(yaw),shake[1],shake[0]*sin(yaw)+shake[2]*cos(yaw)];
     const steps=Math.max(1,Math.ceil(dt*75)),step=dt/steps;
     for(let idx=0;idx<blob.length;idx++){
       const b=blob[idx],v=b.v,h=b.speed;
       for(let i=0;i<3;i++)h[i]-=force[i]*.073;
       for(let j=0;j<steps;j++){
         // Flotación casi neutra, arrastre, inercia y choques con la pared y la superficie.
         const error=dot(grav,v)-(-.124+.0088*idx);
         for(let i=0;i<3;i++){
           const w=omega[1]*(i===0?-v[2]:i===2?v[0]:0)+omega[0]*(i===1?v[2]:i===2?-v[1]:0);
           h[i]+=(.48*(grav[i]-normal[i])-.41*error*grav[i]-v[i]*.038+minmax(w*3,-.43,.43))*step;
           h[i]*=Math.exp(-2.15*step);v[i]+=h[i]*step
         }
         const spill=dot(normal,v)-offset+.006;
         if(spill>0){const dv=1.27*Math.max(0,dot(h,normal));for(let i=0;i<3;i++){v[i]-=normal[i]*spill;h[i]-=normal[i]*dv}}
         if(Math.abs(v[1])>.447*p.h){v[1]=Math.sign(v[1])*.447*p.h;h[1]*=-.34}
         const d=Math.hypot(v[0],v[2]),max=Math.max(.002,T.inner(p,v[1]/p.h+.5)-.007);
         if(d>max){const nx=v[0]/d,nz=v[2]/d,u=Math.max(0,h[0]*nx+h[2]*nz);
           v[0]=nx*max;v[2]=nz*max;h[0]-=nx*u*1.38;h[2]-=nz*u*1.38}
       }
       b.rot+=dt*Math.hypot(...h)*21;
       if(dot(v,normal)<offset-.002)project('aloe',plus(xyz,basis(v,yaw,pitch)),yaw+b.rot,pitch+b.rot*.55,hand)
     }
   }
   Object.assign(sample,{xyz,yaw,pitch,velocity})
 }
 let inspection=null,drag=null,card='',hud='',t=0,prevTime=0,redrawAt=0;
 const game=$('game');
 game.insertAdjacentHTML('beforeend',`<section id="vitals05" hidden></section>
 <aside id="lia18" hidden><b>Lía · Para el que lee</b><span>¡Hola! Recién llegamos al barrio. Pasa a mirar lo que trajimos. ¡Ojalá encuentres algo que te guste!</span></aside>
 <button id="bag18" hidden></button>
 <section id="card05" hidden></section>
 <section id="study05" hidden role="dialog" aria-label="Inspeccionar producto">
   <div id="stage05"><button class="back05" data-look="close">‹ &nbsp; Volver <kbd>I</kbd></button>
   <div id="spin05"><button data-look="minus" aria-label="Alejar">−</button><span>Arrastra para girar</span><button data-look="plus" aria-label="Acercar">+</button></div></div>
   <article id="label05"></article>
 </section>`);
 const study=$('study05'),side=$('card05'),panelLife=$('vitals05'),label=$('label05'),stage=$('stage05');
 const personal=mission&&QX.hudPersonal?.(panelLife);
 function inhibited(){return mission&&(!state()||!['prep','live','close'].includes(state().phase))||panel.active}
 const wheel=QX.bolsillo({game,life,inhibited,send,clear,dirty,avisar,busy,gifts});
 let holdKey=null,nextUse=0,said=false,until=0,sleeve=null;
 const bag=$('bag18'),welcome=$('lia18');
 const librera=QX.libreraNPC(O,sim);
 const reader=QX.lector18({game,life,state,sim,clear,dirty,foley,avisar,inhibited,send});
 const pocket=()=>{const l=life();if(!l||inhibited()||wheel.active||inspection||reader.active)return;
   if(l.offhand)return send('swap',l.held,null,{otherKey:l.offhand.key});
   if(l.held&&!Lib.is(l.held)||busy())return avisar('Deja primero lo que llevas en la mano');
   if(l.book||Lib.is(l.held))send('bag',l.held||l.book)
 };
 bag.onclick=pocket;
 function read(g){
    if(g.open)reader.open(g);
    else send('unwrap',g).then(r=>{if(r?.ok)sleeve={key:g.key,start:t}})
 }
 document.addEventListener?.('keyup',e=>{if(e.code==='KeyE')holdKey=null});
 globalThis.addEventListener?.('blur',()=>holdKey=null);
 function preview(){
   if(!inspection||!J.toy(inspection.g)||inspection.g.broken)return;
   if(!inspection.open){inspection.open=true;details()}
   inspection.preview=(inspection.preview||0)+1;
   inspection.finger=(inspection.preview-1)%4;dirty()
 }
 const aim=()=>{
   if(inhibited())return;
   const s=state(),l=life(),g=l?.held;
   if(!s||busy())return;
   const hand=g&&{g,kind:'hand'};
   if(g&&(g.empty||g.broken||s.boardOwner===s.i||T.nearby(sim,a,T.bins,true)))return hand;
   const found=T.nearby(sim,a,s.goods);
   if(found&&!l.offhand)return {g:found,kind:'pick'};
   const id=T.aim(sim,a);
   if(id==null||s.frenzy&&s.clock>=s.frenzy.prep||g&&(chosen(catalogo[id])!=null||g.id===id&&J.toy(g)))return hand;
   if(l.offhand)return {...hand,full:true};
   return {g:{id,open:false,empty:false,...catalogo[id].readable&&Lib.fresh(catalogo[id])},kind:'buy'}
 };
 function pieceName(g){
   const p=catalogo[g.id];
   if(g.broken)return p.name+' · Roto';
   return g.empty?(ice(p)?'Palito y envoltorio':p.type==='lata'?'Lata vacía':'Botella vacía'):p.name
 }
 async function send(k,g,finger,extra={}){
   if(k==='buy'&&chosen(catalogo[g.id])!=null){avisar(giftNote(catalogo[g.id]));return}
   const cmd={op:'shop',k,id:g.id,key:g.key,finger,...extra};
   if(k==='buy'||k==='pick')cmd.otherKey=life()?.held?.key;
   const unwrap=k==='use'&&J.toy(g)&&!g.open;
   if(mission){const r=await panel.shop(cmd);dirty();return r}
   else{
     try{
       const msg=T.action(sim,bank,aWithLife(),cmd,busy());
       if(k==='buy'){avisar(msg,'ok');foley('tomar')}
       else if(k==='bag'||k==='unwrap'){avisar(msg);foley(k==='bag'?'tomar':'papel')}
       else if(['page','ink','read'].includes(k)){if(msg)avisar(msg,'ok')}
       else if(k==='discard'){foley('apoyo',0);avisar(msg)}
       else if(k==='place')foley('apoyo',catalogo[g.id].grams*.001);
       else if(k==='pick'||k==='equip'||k==='swap')foley('tomar');
       else if(J.toy(g)){if(msg)avisar(msg);foley(unwrap?'papel':catalogo[g.id].type,g.finger||0)}
       else{avisar(msg);foley(ice(catalogo[g.id])?(g.empty?'helado':'papel'):catalogo[g.id].type)}
     dirty();return {ok:true,msg}
     }catch(e){avisar(e.message,'aviso');return {ok:false,msg:e.message}}
   }
   dirty()
 }
 function aWithLife(){return {...a,life:life()}}
 function verbs(g){
   const p=catalogo[g.id];
   if(p.readable)return !g.open?'Retirar el plástico':p.group===2?'Resolver pasatiempos':'Leer '+p.name;
   if(p.toy)return g.open?p.action:'Abrir paquete';
   return ice(p)?g.open?'Comer helado':'Abrir envoltorio':p.type==='lata'?'Beber energética':'Beber agua'
 }
 function select(fallback){
   if(inhibited()||inspection||wheel.active||reader.active)return null;
   if(fallback?.kind?.startsWith('locker')||fallback?.kind==='cartel'||fallback?.kind==='cierre'||fallback?.kind==='confirm'){holdKey=null;return fallback}
   const v=aim();
   if(!v)return fallback;
   const {kind,g}=v,p=catalogo[g.id],make=(k,label,detail='')=>({kind:'shop',label,detail,run:()=>send(k,g)});
   const swap=life().offhand?(coarse?'Toca Cambiar de mano':'B para cambiar de mano'):null;
   if(v.full)return {kind:'shop',label:'Ambas manos ocupadas',detail:'Aparta la vista del estante para usar la compra',run:()=>avisar('Guarda o deja una compra para tomar otra')};
   if(kind==='pick')return make('pick','Recoger '+pieceName(g),gifts()?'Tu muestra gratis':'Ya pagado');
   if(kind==='buy'){
     if(p.readable)return {kind:'shop',label:'Ver '+p.name,detail:gifts()?giftNote(p):QX.clp(p.price)+' · Confirma en la ficha',run:inspect};
     if(!gifts())return make('buy','Comprar '+p.name+' · '+QX.clp(p.price),life().held?'Tomar en la mano izquierda':'Se descuenta al tomar');
     if(chosen(p)!=null)return {kind:'shop',label:'Inspeccionar '+p.name,detail:giftNote(p),run:inspect};
     return make('buy','Elegir '+p.name+' gratis','Uno por tienda')
   }
   if(T.nearby(sim,a,T.bins,true))return make('discard',g.empty||g.broken?'Botar en el basurero':p.readable?'Desechar ejemplar':p.toy?'Botar juguete':'Desechar sin consumir','Eliminación definitiva');
   const place=(p.toy||p.readable)&&T.aim(sim,a)!=null?null:T.support(sim,a,g);
   if(place)return make('place',place.floor?'Soltar en el suelo':'Dejar en el mesón','Puedes recogerlo después');
   if((fallback?.kind==='door'||/^(Abrir|Cerrar) (entrada|salida|personal|despacho|baño)/.test(fallback?.label))&&Math.abs(a.pitch)<.64)return fallback;
   if(a.pitch<-.66&&T.aim(sim,a)==null)return {kind:'shop',label:'Busca un espacio libre',detail:'Apunta más lejos de tus pies',run:()=>avisar('Apunta a un mesón o al suelo despejado')};
   if(p.readable)return {kind:'shop',label:verbs(g),detail:swap||'B para guardar · Mira abajo para dejarlo',run:()=>read(g)};
   if(g.broken)return {kind:'shop',label:'Se rompió',detail:'Apunta a un basurero o déjalo',run:()=>avisar('El juguete ya no tiene usos')};
   if(p.toy)return make('use',verbs(g),swap||(gifts()?(coarse?'Bolsillo y centro para guardar':'Q y centro para guardar'):!g.open?'Q para guardar el paquete':p.family===2?'1 a 4 para elegir dedo · Q para guardar':'Mantén E para repetir · Q para guardar'));
   if(g.empty)return {kind:'shop',label:'Envase vacío',detail:swap||'Apunta al mesón, al suelo o al basurero',run:()=>avisar('Mira hacia abajo para soltar o apunta a un basurero')};
   const lock=life().rest>0&&(!ice(p)||g.open);
   return make('use',lock?'Próximo beneficio en '+Math.ceil(life().rest)+' s':verbs(g),swap||(lock?'Puedes dejarlo en un mesón':'Mira hacia abajo para dejarlo'))
 }
 function prices(p,g,kind){
   const cost=gifts()?(kind!=='buy'?'Gratis':chosen(p)==null?'1 gratis':'Solo mirar'):(kind==='buy'?QX.clp(p.price):'Pagado');
   if(p.readable){
     const mag=p.group===2;
     const meta=mag?'4 juegos · +3 de alivio por cada par seguido':(!g.open?'Sellado · ':'')+(g.used?'Ya usaste la pausa. Puedes volver a leer.':'Una pausa por ejemplar · Puedes releerlo');
     return '<div class="row05"><small>'+p.title.toUpperCase()+'</small><b>'+cost+'</b></div><h2>'+p.name+'</h2><strong class="flav05">'+p.flavour+'</strong>'+
     '<div class="nums05"><span><b>−'+p.relief+'</b>Estrés'+(mag?' / hoja':'')+'</span><span><b>+'+p.power+'</b>Energía</span><span><b>'+p.seconds+' s</b>Efecto</span></div>'+
     '<small class="nota18">'+meta+'</small><p>'+p.joke+'</p>'
   }
   if(p.toy){
     const usos=J.left(g),pct=Math.round(100*usos/p.uses);
     return '<div class="row05"><small>'+p.title.toUpperCase()+'</small><b>'+cost+'</b></div>'+
       '<h2>'+pieceName(g)+'</h2><strong class="flav05">'+p.flavour+' · '+p.vol+'</strong>'+
       '<div class="wear06"><span>Durabilidad</span><b>'+usos+' / '+p.uses+'</b><i><em style="width:'+pct+'%"></em></i></div>'+
       (g.broken?'<p>Sin usos. Llévalo al basurero.</p>':'<div class="nums05"><span><b>−'+p.relief+'</b>Estrés</span><span><b>+'+p.power+'</b>Energía</span><span><b>'+p.seconds+' s</b>Efecto</span></div>'+
       (p.family===0?'<small class="extra06">−50 % de estrés en el primer reclamo o alerta roja durante 9 s.</small>':'')+'<p>'+p.joke+'</p>')
   }
   return '<div class="row05"><small>'+p.title.toUpperCase()+' &nbsp; / &nbsp; '+p.vol+'</small><b>'+cost+'</b></div>'+
    '<h2>'+pieceName(g)+'</h2><strong class="flav05">'+(g.empty?p.name:p.flavour)+'</strong>'+
    (g.empty?'<p>Déjalo en un mesón o apunta a un basurero para botarlo.</p>':
    '<div class="nums05"><span><b>−'+p.relief+'</b>Estrés</span><span><b>+'+p.power+'</b>Energía</span><span><b>'+p.seconds+' s</b>Efecto</span></div><p>'+p.joke+'</p>')
 }
 function details(){
   const {g,kind,open}=inspection,p=catalogo[g.id];
   const key=k=>globalThis.QXLocal19?.keyName?.(k)||k;
   const action=kind==='buy'?(gifts()?'Elegir gratis':'Comprar por '+QX.clp(p.price)):kind==='pick'?'Recoger':verbs(g);
   const viewOnly=kind==='buy'&&chosen(p)!=null;
   const note=gifts()?(kind==='buy'?giftNote(p):p.readable?'Guarda la lectura con B.':p.toy?'Guárdalo en el centro del bolsillo.':'Déjalo en el mesón o bota el envase en el basurero.'):'Sueldo disponible &nbsp; <b>'+QX.clp(life().balance)+'</b>';
   label.style.setProperty('--flavour',p.accent);
   label.innerHTML=(p.readable?'<div class="print05 imprint18"><span>Para el que lee</span><small>'+p.vol+'</small></div>':p.toy?'<div class="print05 pir06"><span>DOPAMINE MAXXING</span> <small>JUGUETES</small></div>':'<div class="print05"><span>OCHO</span> <small>AUTOSERVICIO</small></div>')+prices(p,g,kind)+
    '<div class="meta05">'+(g.empty?'Envase usado':p.speed+' &nbsp; · &nbsp; '+p.grams+' g')+'</div>'+
    (p.readable?'<div class="preview06 faces18"><button data-look="front">Portada</button><button data-look="spine">Lomo</button><button data-look="back">Reverso</button></div>':'')+
    (p.toy&&!g.broken?'<div class="preview06"><button data-look="wrap">'+(open?'Ver paquete':'Ver juguete')+' · '+key('R')+'</button><button data-look="test">Probar · '+key('F')+'</button></div><small class="extra06">La prueba no gasta usos ni da beneficios.</small>':'')+
    (ice(p)&&!g.empty?'<button class="unwrap05" data-look="wrap">'+(open?'Ver envoltorio':'Ver helado')+'</button>':'')+
    (viewOnly||kind==='hand'&&(g.empty||g.broken)?'':'<button class="take05" data-look="take"><kbd>E</kbd>'+action+'</button>')+
    '<small class="saldo05">'+note+'</small>'
 }
 function inspect(){
   const v=aim();if(!v)return;
   inspection={...v,yaw:0,pitch:.058,zoom:1,open:v.g.open,lock:!!document.pointerLockElement};
   sim.liberarRaton?.();
   clear();study.hidden=false;side.hidden=true;document.body.classList.add('inspect05');
   details();dirty()
 }
 function back(take=false){
   const was=inspection;if(!was)return;
   inspection=drag=null;study.hidden=true;scene.inspection=null;clear();
   document.body.classList.remove('inspect05');dirty();
   if(take&&was.kind==='hand'&&Lib.is(was.g)&&!inhibited()){
     if(was.g.open)reader.open(was.g,was.lock);else{if(was.lock)sim.centrarRaton?.();read(was.g)}
     return
   }
   if(was.lock&&!inhibited())sim.centrarRaton?.();
   if(take&&!inhibited()&&!(was.kind==='hand'&&(was.g.empty||was.g.broken)))send(was.kind==='hand'?'use':was.kind,was.g)
 }
 function zoom(v){inspection.zoom=minmax(inspection.zoom+v,.66,1.55);dirty()}
 study.onclick=e=>{
   const cmd=e.target.closest('[data-look]')?.dataset.look;
   if(cmd==='close'||cmd==='take')back(cmd==='take');
   if(['front','back','spine'].includes(cmd)){inspection.yaw=cmd==='front'?0:cmd==='back'?pi:pi/2;inspection.pitch=0;dirty()}
   if(cmd==='test')preview();
   if(cmd==='wrap'){inspection.open=!inspection.open;details();dirty()}
   if(cmd==='plus'||cmd==='minus')zoom(cmd==='plus'?.12:-.12)
 };
 stage.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?.09:-.09)};
 stage.onpointerdown=e=>{
   if(e.target.closest('button'))return;
   stage.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY];
 };
 stage.onpointermove=e=>{
   if(drag&&inspection){
     inspection.yaw+=(e.clientX-drag[0])*.013;inspection.pitch+=(e.clientY-drag[1])*.013;
     drag=[e.clientX,e.clientY];dirty()
   }
 };
 stage.onpointerup=stage.onpointercancel=()=>drag=null;
 side.onclick=inspect;
 function resetDemo(){
   if(!demo||!life().effect&&!life().bursts?.length&&!life().rest)return;
   Object.assign(life(),{effect:null,bursts:[],rest:0,stress:46,energy:55});
   avisar('Medidores de práctica reiniciados');dirty()
 }
 panelLife.onclick=e=>{if(e.target.closest('[data-reset]'))resetDemo()};
 function key(e){
   if(reader.active)return reader.key(e);
   if(inspection){
     if(e.code==='Tab')return true;
     if(['Space','Enter'].includes(e.code)&&e.target?.closest?.('button'))return true;
     e.preventDefault();
     if(!e.repeat){
       if(['Escape','KeyI','KeyE'].includes(e.code))back(e.code==='KeyE');
       if(e.code==='KeyF')preview();
       if(e.code==='KeyR'&&(ice(catalogo[inspection?.g?.id])||J.toy(inspection?.g))&&!inspection.g.empty&&!inspection.g.broken){inspection.open=!inspection.open;details()}
     }
     if(!inspection)return true;
     if(e.code==='ArrowLeft')inspection.yaw-=.14;
     if(e.code==='ArrowRight')inspection.yaw+=.14;
     if(e.code==='ArrowDown')inspection.pitch+=.14;
     if(e.code==='ArrowUp')inspection.pitch-=.14;
     if(e.code==='Equal'||e.code==='Minus')zoom(e.code==='Equal'?.1:-.1);
     dirty();return true
   }
   if(e.code==='KeyB'&&!inhibited()&&!wheel.active&&(life()?.offhand||Lib.is(life()?.held)||life()?.book)){
     e.preventDefault();if(!e.repeat)pocket();return true
   }
   if(wheel.key(e)){holdKey=null;return true}
   const g=life()?.held;
   if(J.toy(g)&&g.open&&!g.broken&&!inhibited()){
     if(e.code==='KeyE'&&!e.repeat&&select(null)?.label===catalogo[g.id].action){
       holdKey=g.key;nextUse=t+.39
     }
     if(catalogo[g.id].family===2&&/^Digit[1-4]$/.test(e.code)){
       e.preventDefault();if(!e.repeat)send('use',g,+e.code.at(-1)-1);return true
     }
   }
   if(demo&&e.code==='KeyN'&&!inhibited()){if(!e.repeat)resetDemo();return true}
   if(e.code==='KeyI'&&!inhibited()){e.preventDefault();if(!e.repeat)inspect();return true}
   return false
 }
 function display(){
   const l=life(),hide=!l||inhibited()||!!inspection||wheel.active||reader.active||$('hud').classList.contains('minimal');
   const carrying=Lib.is(l?.held);
   bag.hidden=hide||!!busy()||!l.offhand&&((!carrying&&!l.book)||!!l.held&&!carrying);
   if(!bag.hidden){
     const caption=l.offhand?'Cambiar de mano':carrying?(l.book?'Cambiar lectura':'Guardar lectura'):'Sacar '+catalogo[l.book.id].name;
     if(bag.dataset.title!==caption){bag.dataset.title=caption;bag.innerHTML='<kbd>B</kbd> '+caption}
   }
   welcome.hidden=hide||t>=until||!Lib.inside(a)||!!aim();
   wheel.display(!hide&&(mission||demo||inStore()||J.owned(l).length>0));
   panelLife.hidden=hide||(!mission&&!demo&&!inStore()&&!l?.held&&!l?.effect);
   const v=hide?null:aim();side.hidden=!v;
   document.body.classList.toggle('inShop05',!hide&&inStore());
   if(!panelLife.hidden){
     const status=l.bursts?.length?'Pasatiempo · '+Math.ceil(Math.max(...l.bursts.map(q=>q.left)))+' s':l.effect?(state().phase==='prep'?'Al abrir · ':catalogo[l.effect.id].name+' · ')+Math.ceil(l.effect.left)+' s':l.rest>0?'Próximo beneficio en '+Math.ceil(l.rest)+' s':'';
     if(personal)personal(state(),status);
     else{
       const st=Math.round(l.stress),en=Math.round(l.energy);
       const html='<div class="cash05"><small>'+(gifts()?'Práctica · CLP':mission?'Sueldo · CLP':'Sueldo de prueba')+'</small><b>'+QX.clp(l.balance)+'</b></div>'+
         [['Estrés',st,st>=70?'#ff745d':'#ffbf51'],['Energía',en,'#70e4b7']].map(([key,value,shade])=>'<div class="gauge05"><span>'+key+'</span><i><em style="width:'+value+'%;background:'+shade+'"></em></i><b>'+value+'</b></div>').join('')+
         (status?'<div class="active05">'+status+'</div>':'')+
         (demo&&(l.effect||l.rest||l.bursts?.length)?'<button data-reset><kbd>N</kbd> Reiniciar medidores</button>':'');
       if(html!==hud)panelLife.innerHTML=hud=html
     }
   }
   if(!v)return;
   const {g,kind}=v,p=catalogo[g.id],sig=[kind,p.id,g.empty,g.open,g.used,!!gifts(),chosen(p)].join();
   if(card===sig)return;
   card=sig;side.classList.toggle('print18',!!p.readable);side.classList.toggle('held18',!!p.readable&&kind==='hand');side.style.setProperty('--flavour',p.accent);
   side.innerHTML=prices(p,g,kind)+'<button><kbd>I</kbd> Inspeccionar en 3D</button>'
 }
 function model(g,xyz,yaw,pitch,hand,dt,sip=0,left=false){
   if(Lib.is(g)){
     const book=project('book'+g.id,xyz,yaw,pitch,hand);
     if(!g.open)project('film18',xyz,yaw,pitch,hand);
     if(hand&&sleeve?.key===g.key&&g.open){
       const u=Math.min(1,(t-sleeve.start)/.86);
       const film=project('film18',plus(xyz,basis([-.12*u**3,-.36*u*u,.02*u],yaw,pitch)),yaw-.23*u**3,pitch+u**3*.71,true);
       film.size=1-.36*Math.max(0,(u-.7)/.3);
       if(u>=1)sleeve=null
     }
     return book
   }
   if(J.toy(g))return toys3D.draw(g,xyz,yaw,pitch,hand,dt,inspection?'studio':'world',left);
   const p=catalogo[g.id],type=ice(p)?(g.empty?'empty':g.open?'open':'pack'):g.empty?'empty':'pack';
   const item=project(type+p.id,xyz,yaw,pitch,hand);
   if(p.id<3&&(!g.empty||sip>.01))fluid(p,g,xyz,yaw,pitch,hand,dt,g.empty?.887*sip:.887);
   return item
 }
 // El marco de la muñeca ya incluye la interpolación de la sala. No usar
 // aquí la última posición recibida por red, que puede ir por delante.
 function compraAjena(peer,side,q,dt){
   const wrist=O.actors['colegamano'+side];
   if(!wrist?.visible)return;
   const p=catalogo[q.id],flat=p.readable||p.toy&&!q.open;
   // El canto se acerca al cuerpo. Los envases y juguetes pequeños se
   // giran más hacia el centro para que los dedos rodeen el volumen.
   const angle=(flat||p.type==='giro') ? .48 : ice(p) ? .78 : p.toy ? 1.89 : 1.68;
   const yaw=peer.r-side*angle,pitch=p.readable ? -.21 : p.toy ? -.12 : .035;
   const center=plus([wrist.tx,wrist.door.y,wrist.tz],
     basis([-side*(flat?.072:.035),flat?.098:.068,-.053],peer.r,0));
   const pos=p.toy||p.readable?center:plus(center,basis([0,alturaAgarre(p,q),0],yaw,pitch));
   model(q,pos,yaw,pitch,false,dt);
   const handPos=p.readable?plus(pos,basis(canto(p,side),yaw,pitch)):center;
   (peer.compras??={})[side]={p,handPos,yaw,pitch,left:side<0,
     open:!!(q.open||q.empty),broken:!!q.broken,s:p.toy?toys3D.cache.get(q.key):null};
   previous.set(q.key,pos)
 }
 function update(dt){
   t+=dt;reader.update();
   if(!said&&!inhibited()&&Lib.inside(a)&&a.z< -15.52){said=true;until=t+6;dirty()}
   if(until){if(t>=until)until=0;dirty()}
   else if(!mission&&!panel.active&&!inspection&&!reader.active&&!sim.reducirMovimiento&&t-prevTime>=1/30&&Lib.inside(a))dirty();
   if(!mission&&!panel.active){
     const l=life();
     if(l.effect||l.rest||demo||l.bursts?.length)T.tick(l,dt,demo);
     if(t>redrawAt&&(demo||l.rest>0||l.effect||l.bursts?.length)){redrawAt=t+.18;dirty()}
   }
   if(inspection&&inhibited())back();
   if(wheel.active&&inhibited())wheel.close();
   if(holdKey!=null){
     const q=life()?.held;
     if(inhibited()||inspection||reader.active||wheel.active||q?.key!==holdKey||q.broken)holdKey=null;
     else if(t>=nextUse){
       const p=catalogo[q.id];
       if(select(null)?.label===p.action)send('use',q);else holdKey=null;
       nextUse=t+[.95,.54,.176][p.family]
     }
   }
   const g=life()?.held;
   if(g||inspection||falls.size||hands[0]||toys3D.moving())dirty()
 }
 function render(view){
   const dt=minmax(t-prevTime,1/240,.12);prevTime=t;
   toys3D.begin();
   for(const b of drawables)b.copies.length=0;
   scene.inspection=null;
   librera(dt,until?6-(until-t):0);
   const s=state(),l=life();if(!l||!['prep','live','close'].includes(s.phase)){toys3D.end();return view}
   const aspect=innerWidth/innerHeight,F=1.456*Math.min(1,aspect/1.13);
   if(inspection){
     const compact=innerWidth<680&&innerHeight>innerWidth,shift=compact?[0,.438]:[-.366,0];
     const obj={...inspection.g,open:inspection.open},p=catalogo[obj.id],h=base(p,obj);
     if(p.toy){obj.used=inspection.preview||0;obj.finger=inspection.finger}
     const scale=compact?2.65:1.72,focal=scale*F;
     const depth=h*focal/(2*inspection.zoom*(compact?.336:Math.min(.615,aspect*.437)));
     scene.inspection=shift;
     project('studio',[0,0,-3],0,0,false).radius=14;
     model(obj,[0,0,-depth],inspection.yaw,inspection.pitch,false,dt);toys3D.end();
     return [[0,0,0],0,0,scale]
   }
   const [cam,yaw,pitch]=view,other=s.players[1-s.i];
   const visible=new Set();
   for(const q of s.facility?.locker?[...s.goods,...QX.mejoras.displayed(s.facility)]:s.goods){
     const p=catalogo[q.id],flat=ice(p)||p.toy||p.readable,key=q.key;
     visible.add(key);
     const height=q.lockerScale?base(p,q)*q.lockerScale/2:p.readable?p.deep/2:p.toy?J.half(q):flat?.016:p.h/2;
     const dest=[q.x,q.y+height+.002,q.z];
     let drop=falls.get(key);
     if(!drop&&previous.has(key)){
       const from=previous.get(key);
       const height=Math.max(.01,from[1]-dest[1]);
       drop={from,start:t,duration:Math.max(.18,Math.sqrt(2*height/9.81))};
       falls.set(key,drop);previous.delete(key)
     }
     const pos=dest.slice();
     if(drop){
       const e=(t-drop.start)/drop.duration,b=Math.min(1,e);
       pos[1]+=Math.max(0,drop.from[1]-dest[1])*(1-b*b);
       for(let i of [0,2])pos[i]+=(drop.from[i]-dest[i])*(1-b);
       if(e>1){
         const bounce=(e-1)*drop.duration,rev=Math.min(.66,drop.duration*1.19);
         pos[1]+=Math.max(0,bounce*(rev-4.905*bounce));
         if(bounce>.16)falls.delete(key)
       }
     }
     if(Math.hypot(cam[0]-pos[0],cam[2]-pos[2])<11){
       // Las botellas altas y los blísteres caben sin atravesar el piso siguiente.
       const k=q.lockerScale;
       if(k&&k<1)lockerParts=[];
       model(q,pos,q.rot,flat&&!k?-pi*.5:0,false,dt);
       if(lockerParts){
         for(const part of lockerParts){
           part.tx=pos[0]+(part.tx-pos[0])*k;part.tz=pos[2]+(part.tz-pos[2])*k;
           part.door.y=pos[1]+(part.door.y-pos[1])*k;part.size=(part.size||1)*k
         }
         lockerParts=null
       }
     }
   }
   for(let k of falls.keys())if(!visible.has(k))falls.delete(k);
   const peer=O.actors.colega;
   if(peer?.visible&&peer.npc22&&other?.life.held&&s.online?.[other.id]!==false)for(const side of [1,-1]){
     const q=side===1?other.life.held:other.life.offhand;if(!q)continue;
     visible.add(q.key);compraAjena(peer.npc22,side,q,dt)
   }
   for(let index=0;index<2;index++){
     const left=index===1,g=left?l.offhand:l.held,sign=left?-1:1;
     if(!g){hands[index]=null;continue}
     if(panel.active||reader.active)continue;
     let animation=hands[index];
     visible.add(g.key);
     const p=catalogo[g.id],flat=ice(p),id=g.key+':'+g.open+':'+g.empty;
     if(animation?.id!==id)hands[index]=animation={id,key:g.key,empty:g.empty,start:t,
       consumed:g.empty&&animation?.key===g.key&&!animation.empty};
     const progress=Math.min(1,(t-animation.start)/(animation.consumed?.86:.32));
     if(p.readable){
       // Dejar espacio al guante en cada mitad de la pantalla dividida.
       const d=.455+p.h*.26,x=sign*Math.min(.238,aspect*d/F*.394);
       const handPos=plus(cam,basis([x,-.115-.21*(1-progress)+.29*a.bob+.004*sin(t*2.2),-d],yaw,pitch));
       const y=yaw-sign*.31+.016*sin(t*1.6),v=pitch-.21+.012*sin(t*2);
       const book=model(g,handPos,y,v,true,dt);previous.set(g.key,handPos);
       const corner=plus(handPos,basis(canto(p,sign),y,v));
       if(QX.figuras22?.prepare)book.manoEstudio={p,left,handPos:corner,open:!!g.open};
       else project('grip18',corner,y,v,true)
     }else if(p.toy){
       const depth=g.open?.278:.43;
       const drift=.0046*sin(t*2.63)+.31*a.bob;
       const side=sign*Math.min(g.open?.121:.174,aspect*depth/F*.51);
       const up=(g.open?-.078:-.104)+drift-.112*(1-progress);
       const pos=plus(cam,basis([side,up,-depth],yaw,pitch));
       const turn=yaw-sign*(.27+(g.open&&p.family===2?.23:0))+.021*sin(t*2);
       model(g,pos,turn,pitch+.126+.031*sin(t*2.31),true,dt,0,left);previous.set(g.key,pos)
     }else{
     const bite=animation.consumed?sin(pi*progress):0;
     const d=.427+p.h*.273-.165*bite,up=(-.266+.025*sin(a.phase*1.7)*Math.min(1,Math.abs(a.bob)*103)-.103*(1-progress)+bite*(flat?.191:.219))*Math.min(1,1/F*1.456);
     const side=sign*Math.min(.246,aspect*d/F*.57)*(1-.59*bite),handPos=plus(cam,basis([side,up,-d],yaw,pitch));
     const y=yaw-sign*.341+.013*sin(t*2),v=pitch*.85+.098+.024*sin(t*1.8)+bite*(flat?.49:1.31);
     const shown=flat&&animation.consumed&&progress<.57?{...g,empty:false}:g;
     // Al levantar la compra se desplaza el agarre completo, incluido el guante.
     if(!g.empty&&progress<1)handPos[1]-=.047*(1-progress);
     const pos=plus(handPos,basis([0,alturaAgarre(p,shown),0],y,v));
     const item=model(shown,pos,y,v,true,dt,animation.consumed&&p.id<3?Math.max(0,1-progress*1.64):0);
     if(QX.figuras22?.prepare)item.manoEstudio={p,left,handPos,open:!!(shown.open||shown.empty)};
     else toys3D.grip(handPos,y,v,0,p,shown,null,left);
     previous.set(g.key,pos)
     }
   }
   for(const map of [previous,samples])for(const k of map.keys())if(!visible.has(k))map.delete(k);
   toys3D.end();return view
 }
 sim.ritmo=run=>T.pace(life(),run);
 return {key,update,render,display,select,wheel,toys3D,
   get reading(){return reader.active},
   release(){holdKey=null;if(wheel.active)wheel.close()},
   resetTurn(){
     holdKey=null;hands.fill(null);sleeve=null;previous.clear();samples.clear();falls.clear();
     if(inspection)back();if(reader.active)reader.close(true);if(wheel.active)wheel.close()
   },
   get active(){return !!inspection||wheel.active||reader.active},get sample(){return samples},get state(){return state()}};
};
