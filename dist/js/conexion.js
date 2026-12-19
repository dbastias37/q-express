// El cliente no suministra hora ni elige el trabajador de una orden de red.
// El socket conserva el orden de pasos y acciones. HTTP usa una sola consulta a la vez.
QX.conexion=function({sim,config,onView,onError,onDisconnect,onMotion}){
 let paused=false,restartVote=false,pausedAt=0,pausedMs=0;
 let transient=false,auth,local,base,player=0,steps=[],pending=[],running=false,stopped=false,view,offline=false,force=true,last=0,seq=0;
 const store=(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v))}catch{}};
 const read=k=>{try{return JSON.parse(sessionStorage.getItem(k))}catch{return null}};
 const backup='qx17:cierre',key='qx17:individual';
 const leer=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
 const persist=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
 function valid(data){
   const s=data?.s;
   return s&&s.one&&!s.frenzy&&!s.practice&&!s.test&&s.players?.length===1&&s.players[0].life&&s.box&&Array.isArray(s.history)&&
     (s.edition<16||s.plan16?.lote&&QX.planes[s.day])&&['prep','live','close','balance','lost','end'].includes(s.phase)
 }
 function guardado(){
   for(const data of [leer(key),read(key),leer(backup),leer('qx16:individual'),read('qx16:individual'),leer('qx16:cierre')])if(valid(data)&&!(data.s.phase==='lost'&&data.s.edition<16))return data;
   const original=read('qx9:individual');
   if(valid(original)&&!['lost','end'].includes(original.s.phase))return original;
   const hist=leer('qx3:historial:ensayo');
   if(!Array.isArray(hist))return null;
   const h=hist.filter(v=>v&&v.lot!=='000'&&!v.practice&&v.wages?.length===1&&v.medal&&!(v.edition>=16));
   if(!h.length)return null;
   const last=h.at(-1),day=Math.min(7,h.length);
   return {arranque:{day,history:h,money:last.after??last.balance??0,upgrade:last.purchase||'',life:{balance:last.wages[0].balance,pocket:[]}},
     s:{edition:15,phase:'prep',day,history:h,one:true}}
 }
 let writing=false,going=false,warning16=false;
 function cambio(v){
    if(going)return true;
    if((v.scene??0)===QX.local.i)return false;
    if(local)saveLocal();
    if(view&&v.camp?.dia===1&&v.phase==='prep'&&view.day!==v.day)store('qx16:llegada',v.day);
    const url=new URL(location.href);url.search='';
    url.searchParams.set('sede',v.scene||0);
    url.searchParams.set('volver',auth?'red':v.one?'solo':'duo');
    if(auth)url.searchParams.set('sala',auth.code);
    if(writing){url.search='?mapa=1'}
    going=true;
    // El destino ya muestra el camión durante la carga de la nueva sede.
    location.replace(url.href);return true
 }
 const pos=()=>{let {x,y,z,yaw,pitch}=sim.player;return {x,y,z,yaw,pitch}};
 const reset=()=>Object.assign(sim.player,view.players[player],{side:0,bob:0,phase:0,distance:0,gait:0});
 const now=()=>['live','close'].includes(local.state.phase)?(Date.now()-base)*local.state.speed:local.state.clock;
 function show(v){
   if(stopped||cambio(v))return;
   if(!view||v.day!==view.day||v.attempt!==view.attempt||v.practice!==view.practice||v.one!==view.one){
     force=true;restartVote=false
   }
   view=v;
   if(force){reset();force=false;steps=[];previous=null}
   onView(view)
 }
 function soloTick(){
   if(paused)return;
   let s=local.state;if(['lost','end','balance'].includes(s.phase))return;
   Object.assign(s.players[player],pos());local.advance(now());show(local.view(player));
   if(['balance','end','lost'].includes(s.phase)||Date.now()-last>1400)saveLocal()
 }
 function saveLocal(){
   if(!local||transient)return;last=Date.now();
   const s=local.state;
   if(s.frenzy||s.practice||s.test||s.mejorando)return;
   const data={s,base,player,version:17};
   if(!s.one){store('qx3:partida',data);return}
   if(s.edition<16&&!leer('qx16:original'))persist('qx16:original',read('qx9:individual')||data);
   const ok=persist(key,data);
   if(!ok){store(key,data);if(!warning16){warning16=true;onError('No se pudo guardar entre sesiones. Conserva esta pestaña abierta.')}}
   if(ok&&(s.phase==='balance'||s.phase==='prep'&&!s.players[0].punched))persist(backup,data)
 }
 let receivedAt=0,latency=0,cache=null,serverInfo,channel=null,retryAt=0,enabled=false,previous=null;
 // Una sola cola ordenada para pasos y acciones. Los pasos no esperan
 // la respuesta de la vista general y nunca modifican la caché de deltas.
 function openChannel(){
   if(!enabled||channel||stopped||going||Date.now()<retryAt||typeof WebSocket!=='function')return;
   retryAt=Date.now()+8000;
   let ws;
   try{
     const origin=serverInfo?.desktop?serverInfo.invite:location.origin;
     const url=new URL('/sala-v1',origin);
     url.protocol=url.protocol==='https:'?'wss:':'ws:';
     ws=new WebSocket(url)
   }catch{return}
   const link=channel={ws,ready:false,epoch:0,waiting:[]};
   const opening=setTimeout(drop,4500);
   function drop(){
     if(channel!==link)return;
     clearTimeout(opening);channel=null;retryAt=Date.now()+5000;
     for(const done of link.waiting.splice(0))done(null);
     if(link.ready){previous=null;steps=[];cache=null}
     ws.close()
   }
   link.drop=drop;
   ws.onclose=ws.onerror=drop;
   ws.onopen=()=>{clearTimeout(opening);if(!running)sync()};
   ws.onmessage=e=>{
     if(channel!==link||stopped)return;
     let m;
     try{m=JSON.parse(e.data)}catch{return drop()}
     if(m.status){
       const done=link.waiting.shift();
       if(!done)return drop();
       if(m.status===200)link.ready=true;
       done(m);return
     }
     if(m.fix)link.epoch=m.epoch;
     if(m.day!==view.day||m.attempt!==view.attempt)return;
     if(m.fix){
       Object.assign(sim.player,m.fix);steps=[];previous=null;return
     }
     const peer=view.players[1-player];
     if(!peer||!m.steps?.length)return;
     const [x,y,z,yaw,pitch]=m.steps.at(-1);
     Object.assign(peer,{x,y,z,yaw,pitch});
     onMotion?.(m.steps)
   }
 }
 function exchange(link,data){
   return new Promise(resolve=>{
     const timeout=setTimeout(link.drop,2500);
     link.waiting.push(message=>{clearTimeout(timeout);resolve(message)});
     try{link.ws.send(JSON.stringify({...data,epoch:link.epoch}))}catch{link.drop()}
   })
 }
 function flushMoves(){
   if(!channel?.ready||!steps.length)return;
   if(channel.ws.readyState!==1||channel.ws.bufferedAmount>16384){channel.drop();return}
   try{
     channel.ws.send(JSON.stringify({type:'move',day:view.day,attempt:view.attempt,
       epoch:channel.epoch,steps:steps.splice(0,72)}))
   }catch{channel.drop()}
 }
 async function request(data,recover=true){
   // Dar margen a la primera carga de WebGL al entrar en una sala.
   // Una vez dentro, mantener breve el ciclo de reconexión.
   const timeout=data.type==='sync'?9500:25000;
   const delta=['sync','resume','create','join'].includes(data.type);
   if(delta)data={...data,delta:1,base:data.type==='sync'?cache?.id:undefined};
   if(data.type==='sync'&&channel?.ws.readyState===1){
     const link=channel;
     const reply=await exchange(link,data);
     if(reply?.status===200)return decode(reply.data);
     link.drop();
     if(stopped)throw Error('Sala cerrada');
     // El id original hace que un reintento no duplique la acción.
     data={...data,base:undefined}
   }
   const r=await fetch('sala',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(timeout)});
   const v=await r.json().catch(()=>({error:'El servidor no está disponible.'}));
   if(recover&&r.status===410&&data.type==='sync'&&auth&&!stopped){
     const next=await request({type:'resume',code:auth.code,token:auth.token});
     auth.session=next.session;force=true;
     return request({...data,session:auth.session,steps:[],restart:false},false)
   }
   if(!r.ok)throw Object.assign(new Error(v.error||'Error de red'),{fatal:r.status===403||r.status===409||r.status===404,status:r.status});
   return delta?decode(v):v
 }
 function decode(v){
   if(v.changed){
     if(!cache||v.base!==cache.id){cache=null;throw Error('Actualizando sala…')}
     v.view={...cache.snapshot,...v.changed};
     for(const k of v.removed||[])delete v.view[k]
   }
   if(!v.view)throw Error('Respuesta de sala incompleta.');
   receivedAt=Date.now();
   cache=v.frame?{id:v.frame,snapshot:JSON.parse(JSON.stringify(v.view))}:null
   return v
 }
 function push(precise=false){
   if(paused||local||!auth||!view||offline||stopped||!['prep','live','close'].includes(view.phase))return;
   const {x,y,z,yaw,pitch}=sim.player,q=previous;
   if(q&&q[0]===x&&q[1]===y&&q[2]===z&&q[3]===yaw&&q[4]===pitch){
     if(steps.length)flushMoves();
     return
   }
   // Conservar las esquinas de cada paso físico, incluso en móvil a 30 FPS.
   steps.push(previous=[x,y,z,yaw,pitch]);
   if(steps.length>72)steps.splice(0,steps.length-72);
   if(precise||steps.length>=2)flushMoves()
 }
 // Si queda una consulta de fondo en vuelo, encadenar el pase en el
 // mismo socket sin pagar otra ida y vuelta. Se consume después de la
 // consulta anterior, con una vista completa porque su base aún no llegó.
 function expedite(item){
   if(!channel?.ready||channel.waiting.length!==1||pending.length!==1)return;
   push(true);flushMoves();
   if(!channel?.ready)return;
   item.started=Date.now();
   item.sent=exchange(channel,{...auth,type:'sync',overlay:true,day:view.day,attempt:view.attempt,
     delta:1,steps:[],action:item.action,id:item.id})
 }
 async function sync(){
   if(!auth||stopped||going||running||view?.phase==='end')return;
   running=true;
   openChannel();
   const started=Date.now();
   // Las acciones nunca adelantan el último paso de su trabajador.
   const item=pending[0];
   const sent=item?.sent;
   if(sent)delete item.sent;
   if(!sent&&(!channel?.ready||item))push(true);
   if(!sent&&item)flushMoves();
   const batch=sent||channel?.ready?[]:steps.splice(0,72);
   try{
     const early=sent&&await sent;
     if(stopped)return;
     // Ante un corte se reintenta con el mismo id. La jornada deduplica el cobro.
     const a=early?.status===200?decode(early.data):await request({...auth,type:'sync',overlay:true,pause:paused&&!item&&!batch.length,restart:restartVote,day:view.day,attempt:view.attempt,steps:batch,
       ...sim.cargaTiro&&!paused&&!item&&{cargaTiro:sim.cargaTiro},...item&&{action:item.action,id:item.id}});
     if(stopped)return;
     const elapsed=Math.max(0,Date.now()-(sent?item.started:started));
     latency=latency?latency*.75+elapsed*.25:elapsed;
     if(a.correct||offline)force=true;
     if(offline){offline=false;onDisconnect(false)}
     show(a.view);
     if(item){pending.shift();item.resolve(a.result)}
   }catch(e){
     if(e.fatal){
       stopped=true;channel?.drop();
       for(const cmd of pending.splice(0))cmd.resolve({ok:false,msg:e.message});
       onError(e.message,true);return
     }
     if(e.status===400&&item){pending.shift();item.resolve({ok:false,msg:e.message})}
     offline=true;onDisconnect(true)
   }finally{
     running=false;
     const period=offline?500:channel?.ready?100:60;
     schedule(pending.length&&!offline?0:Math.max(0,period-(Date.now()-started)))
   }
 }
 let wake;
 function schedule(ms){
   clearTimeout(wake);
   if(!stopped&&!going&&auth&&view?.phase!=='end')wake=setTimeout(sync,ms)
 }
 let timer;
 addEventListener('pagehide',saveLocal);
 return {
  pause(value){
    if(value===paused)return;
    if(local&&value){soloTick();saveLocal();pausedAt=Date.now()}
    if(local&&!value)pausedMs+=Date.now()-pausedAt;
    if(value&&auth)push(true);
    paused=value;restartVote=false;if(auth)sync();
    if(local&&!value)base=Date.now()-local.state.clock/local.state.speed
  },
  vote(value){restartVote=paused&&!!auth&&value;if(auth)sync()},
  restart(kind){
    if(!paused||!local?.restart(kind))return false;
    force=true;show(local.view(player));saveLocal();return true
  },
  get network(){return auth?(channel?.ready?'WebSocket':'HTTP')+' · ida y vuelta '+Math.round(latency)+' ms':''},
  get solo(){return !!local},get id(){return player},get code(){return auth?.code},
  get campaign(){return guardado()?.s},get relocating(){return going},mapExit(){writing=true},get saved(){return guardado()?.s?.phase},get sharedSave(){return read('qx3:partida')?.s?.phase},get online(){return !offline},
  async local(speed,resume=false,practice=false,one=true,difficulty='normal',sample=null,test=null,incidencias=true,trabajador=null,frenzy=false){
    if(!config.jornadas)Object.assign(config,await(await fetch('datos/jornadas.json')).json());
    timer??=setInterval(()=>{if(!stopped&&local)soloTick()},85);
    transient=!!sample||!!test||frenzy;
    const old=sample?{s:sample}:resume?one?guardado():read('qx3:partida'):null;
    force=true;steps=[];
    local=QX.partida(config,{sim,nowMs:()=>(paused?pausedAt:Date.now())-pausedMs,apagones:true,state:old?.arranque?null:old?.s,arranque:old?.arranque,speed,solo:true,frenzy,practice,one,difficulty,test,incidencias,
      trabajador:one&&!resume&&!transient?trabajador:null});
    player=old?.player||0;base=old?.base||Date.now();
    // La campaña individual se congela al volver al menú. Una práctica
    // aparte no consume el tiempo guardado de quienes esperan en la fila.
    if(old)base=Date.now()-local.state.clock/local.state.speed;
    local.advance(now());show(local.view(player));saveLocal()
  },
  async connect(type,code,practice=false,difficulty='normal',incidencias=true,frenzy=false){
    if(QX.serverReady)serverInfo=await QX.serverReady;
    let token=code?read((QX.salaKey||'qx3:')+code):null;
    const a=await request({type:token?'resume':type,code,token,...(type==='create'?{practice,difficulty,incidencias,frenzy}:{})});
    auth={token:a.token,session:a.session,code:a.code};store((QX.salaKey||'qx3:')+a.code,a.token);
    player=a.i;show(a.view);
    if(a.loopback&&location.origin==='http://127.0.0.1:17724')serverInfo={desktop:true,invite:'http://127.0.0.1:8080'};
    enabled=a.motion===1&&!serverInfo?.relay;
    openChannel();schedule(60);return a.code
  },
  swap(){
    if(paused||!local||local.state.one||stopped)return;
    Object.assign(local.state.players[player],pos());player=1-player;force=true;
    local.advance(now());show(local.view(player));saveLocal()
  },
  score(data){return request({...data,...auth})},
  async command(c){
    if(paused)return {ok:false,msg:'Partida en pausa'};
    if(stopped||offline)return {ok:false,msg:'Esperando conexión'};
    if(local){
      const s=local.state;Object.assign(s.players[player],pos());
      let before=s.phase,result=local.command(player,c,now());
      if((before==='prep'||before==='lost')&&s.phase==='live')base=Date.now()-s.clock/s.speed;
      show(local.view(player));if(c.op!=='emote')saveLocal();return result
    }
    return new Promise(resolve=>{
      if(c.op==='atrapar'&&cache)c={...c,frame:cache.id,elapsed:Math.max(0,Date.now()-receivedAt)};
      const item={action:{...c,day:view.day,attempt:view.attempt},id:auth.session+'-'+(++seq),resolve};
      pending.push(item);
      if(['lanzar','atrapar','door','furgon','pack','take','put','drop','stick','peel','attach16','power','emote','reforzar','estibar','desestibar','handoff','paperUp','paperDown','returnPaper'].includes(c.op))expedite(item);
      sync()
    })
  },
  step:push,
  stop(clear=false){if(!clear&&local)saveLocal();stopped=true;channel?.drop();if(wake)clearTimeout(wake);clearInterval(timer);removeEventListener('pagehide',saveLocal);if(clear&&local&&!transient&&!local.state.practice&&!local.state.one)store('qx3:partida',null)}
 }
};
