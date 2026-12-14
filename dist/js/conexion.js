// El cliente no suministra hora ni elige el trabajador de una orden de red.
// Una única solicitud en curso conserva el orden de los pasos y de las acciones.
QX.conexion=function({sim,config,onView,onError,onDisconnect}){
 let transient=false,auth,local,base,player=0,steps=[],pending=[],running=false,stopped=false,view,offline=false,force=true,last=0,seq=0;
 const store=(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v))}catch{}};
 const read=k=>{try{return JSON.parse(sessionStorage.getItem(k))}catch{return null}};
 const pos=()=>{let {x,y,z,yaw,pitch}=sim.player;return {x,y,z,yaw,pitch}};
 const reset=()=>Object.assign(sim.player,view.players[player],{side:0,bob:0,phase:0,distance:0,gait:0});
 const now=()=>['live','close'].includes(local.state.phase)?(Date.now()-base)*local.state.speed:local.state.clock;
 function show(v){
   if(stopped)return;
   if(!view||v.day!==view.day||v.practice!==view.practice||v.one!==view.one)force=true;
   view=v;
   if(force){reset();force=false;steps=[]}
   onView(view)
 }
 function soloTick(){
   let s=local.state;if(['lost','end','balance'].includes(s.phase))return;
   Object.assign(s.players[player],pos());local.advance(now());show(local.view(player));
   if(['balance','end','lost'].includes(s.phase)||Date.now()-last>1400)saveLocal()
 }
 function saveLocal(){
   if(!local||transient)return;last=Date.now();
   const s=local.state;
   if(s.practice)return;
   if(s.history.length)try{localStorage.setItem('qx3:historial:ensayo',JSON.stringify(s.history))}catch{}
   store(s.one?'qx9:individual':'qx3:partida',{s,base,player})
 }
 async function request(data){
   // Dar margen a la primera carga de WebGL al entrar en una sala.
   // Una vez dentro, mantener breve el ciclo de reconexión.
   const timeout=data.type==='sync'?4200:20000;
   const r=await fetch('sala',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(timeout)});
   const v=await r.json();if(!r.ok)throw Object.assign(new Error(v.error||'Error de red'),{fatal:r.status===403||r.status===409||r.status===404,status:r.status});
   return v
 }
 function push(precise=false){
   if(local||!auth||!view||offline||stopped)return;
   const {x,y,z,yaw,pitch}=sim.player,q=steps.at(-1);
   if(q&&q[0]===x&&q[1]===y&&q[2]===z&&q[3]===yaw&&q[4]===pitch)return;
   if(precise||!q||Math.hypot(q[0]-x,q[2]-z)>.119||Math.abs(yaw-q[3])>.14||Math.abs(pitch-q[4])>.14)steps.push([x,y,z,yaw,pitch]);
 }
 async function sync(){
   if(!auth||stopped||running||['lost','end'].includes(view?.phase))return;
   running=true;
   // Cerrar cada lote con la posición actual, incluso si el último tramo
   // aún no alcanza la separación de las muestras intermedias.
   const item=pending[0];push(true);
   const batch=steps.splice(0,72);
   try{
     const a=await request({...auth,type:'sync',steps:batch,...item&&{action:item.action,id:item.id}});
     if(stopped)return;
     if(a.correct||offline)force=true;
     if(offline){offline=false;onDisconnect(false)}
     show(a.view);
     if(item){pending.shift();item.resolve(a.result)}
   }catch(e){
     if(e.fatal){stopped=true;onError(e.message,true);return}
     if(e.status===400&&item){pending.shift();item.resolve({ok:false,msg:e.message})}
     offline=true;onDisconnect(true)
   }finally{running=false;if(pending.length&&!offline)setTimeout(sync,0)}
 }
 const timer=setInterval(()=>{if(stopped)return;if(local)soloTick();else if(auth)sync()},85);
 addEventListener('pagehide',saveLocal);
 return {
  get solo(){return !!local},get id(){return player},get code(){return auth?.code},
  get saved(){return read('qx9:individual')?.s?.phase},get sharedSave(){return read('qx3:partida')?.s?.phase},get online(){return !offline},
  async local(speed,resume=false,practice=false,one=true,difficulty='normal',sample=null){
    if(!config.jornadas)Object.assign(config,await(await fetch('datos/jornadas.json')).json());
    transient=!!sample;
    const old=sample?{s:sample}:resume?read(one?'qx9:individual':'qx3:partida'):null;
    force=true;steps=[];
    local=QX.partida(config,{sim,state:old?.s,speed,solo:true,practice,one,difficulty});player=old?.player||0;base=old?.base||Date.now();
    // La campaña individual se congela al volver al menú. Una práctica
    // aparte no consume el tiempo guardado de quienes esperan en la fila.
    if(old&&one)base=Date.now()-local.state.clock/local.state.speed;
    local.advance(now());show(local.view(player));saveLocal()
  },
  async connect(type,code,practice=false,difficulty='normal'){
    let token=read('qx3:'+code);
    const a=await request({type:token?'resume':type,code,token,...(type==='create'?{practice,difficulty}:{})});
    auth={token:a.token,session:a.session,code:a.code};store('qx3:'+a.code,a.token);
    player=a.i;show(a.view);return a.code
  },
  swap(){
    if(!local||local.state.one||stopped)return;
    Object.assign(local.state.players[player],pos());player=1-player;force=true;
    local.advance(now());show(local.view(player));saveLocal()
  },
  async command(c){
    if(stopped||offline)return {ok:false,msg:'Esperando conexión'};
    if(local){
      const s=local.state;Object.assign(s.players[player],pos());
      let before=s.phase,result=local.command(player,c,now());
      if(before==='prep'&&s.phase==='live')base=Date.now();
      show(local.view(player));saveLocal();return result
    }
    return new Promise(resolve=>{
      pending.push({action:{...c,day:view.day},id:auth.session+'-'+(++seq),resolve});sync()
    })
  },
  step:push,
  stop(clear=false){if(!clear&&local?.state.one)saveLocal();stopped=true;clearInterval(timer);removeEventListener('pagehide',saveLocal);if(clear&&local&&!transient&&!local.state.practice)store(local.state.one?'qx9:individual':'qx3:partida',null)}
 }
};
