'use strict';
const path=require('node:path'),fs=require('node:fs'),os=require('node:os'),crypto=require('node:crypto');
const {spawn}=require('node:child_process'),readline=require('node:readline');
const {privado,abrir,folder}=require('./red.cjs');
const {dial,OFFICIAL}=require('../tools/enlace.cjs');
const direct=process.argv.includes('--directo');
const port=8080,home='http://127.0.0.1:'+port;
function direcciones(){
 let redes;
 try{redes=os.networkInterfaces()}catch{return []}
 return [...new Set(Object.values(redes).flat()
  .filter(n=>!n.internal&&privado(n.address)).map(n=>'http://'+n.address+':'+port))]
}
const sitioTailscale='https://tailscale.com/download/windows';
let link,child,funnel='',previous='',closing=false,host,consoleIn;
function publicar(){
 if(child){console.log('Funnel ya está iniciado. Usa X para detenerlo.');return}
 const cli=path.join(process.env.ProgramFiles||'C:\\Program Files','Tailscale','tailscale.exe');
 if(!fs.existsSync(cli)){
   console.log('Instala Tailscale en este PC, entra con tu cuenta personal y vuelve a pulsar F.\n'+sitioTailscale);
   abrir(sitioTailscale);return
 }
 console.log('Conectando. Si Tailscale pide autorización, abre su enlace en tu navegador.\nComparte solo la dirección de juego que termina en .ts.net:8443.');
 const task=child=spawn(cli,['funnel','--https=8443',home],{stdio:['ignore','pipe','pipe'],windowsHide:true});
 function line(s){
   console.log(s);
   const match=s.match(/https:\/\/[a-z0-9.-]+\.ts\.net:8443\b/i);
   if(match&&child===task){
     funnel=match[0];console.log('Dirección pública del juego  '+funnel+'/');
     if(direct&&funnel.toLowerCase()!==require('./cliente.cjs')().status().invite)
       console.warn('La dirección es distinta de la configurada en el launcher.')
   }
 }
 for(const stream of [task.stdout,task.stderr])readline.createInterface({input:stream}).on('line',line);
 task.on('error',()=>console.log('No se pudo abrir Tailscale. Verifica la instalación.'));
 task.on('close',()=>{if(child===task){child=null;funnel='';if(!closing)console.log('Funnel cerrado. El host local sigue funcionando.')}})
}
function stop(){
 if(closing)return;
 closing=true;consoleIn?.close();process.stdin.unref?.();child?.kill();link?.stop();
 if(host){
   host.flush();
   host.server.close();host.server.closeAllConnections()
 }
 console.log('Servidor detenido. Puedes cerrar esta ventana.')
}
async function iniciar(){
 const dir=path.join(folder,'partidas');
 let key;
 if(!direct){
   key=fs.readFileSync(path.join(__dirname,'..','anfitrion.key'));
   const pub=crypto.createPublicKey(key).export({type:'spki',format:'pem'});
   if(pub.trim()!==fs.readFileSync(path.join(__dirname,'..','tools','anfitrion.public'),'utf8').trim())
      throw Error('La llave de este equipo no corresponde al servidor de Q-Express.');
 }
 console.log('Q-EXPRESS   /   HOST DE WINDOWS\nCargando sucursal, física y reglas…');
 host=require('../servidor.cjs')({dir,publicOrigin:()=>funnel,allow:req=>privado(req.socket.remoteAddress),info:req=>{
   const fromHere=req.headers.host==='127.0.0.1:8080'||req.headers.host==='localhost:8080';
   const redes=fromHere?direcciones():[];
   return {authoritative:true,invite:fromHere?(funnel||(link?.online?OFFICIAL:redes.find(s=>!s.startsWith('http://100.'))||redes[0]||'')):''}
 }});
 await new Promise((resolve,reject)=>host.server.once('error',reject).listen(port,'0.0.0.0',resolve));
 const health=await fetch(home+'/servicio.json',{signal:AbortSignal.timeout(6000)});
 if(!(await health.json()).authoritative)throw Error('La comprobación local falló.');
 console.log('\nSERVIDOR LISTO  ·  2 jugadores por sala\nEn este PC  '+home+'/');
 for(const ip of direcciones())console.log((ip.startsWith('http://100.')?'Red privada Tailscale  ':'Red local  ')+ip+'/');
 console.log('Guardado  '+dir+'\n\nS + Enter   Ver salas y estado\nF + Enter   Hacer público el juego por Tailscale Funnel. Cualquiera con el enlace podrá entrar.\nX + Enter   Cerrar Funnel\nQ + Enter   Guardar y apagar el host\n\nDeja esta ventana abierta. '+(direct?'Pulsa F y Enter para conectar los launchers por internet.':'Conectando a la web oficial…'));
 if(!direct)link=dial({privateKey:key,api:host.api,report:(ok,msg)=>{
   if(msg!==previous)console.log(ok?'WEB OFICIAL LISTA  '+OFFICIAL+'/':msg+'. Reintento automático. Para internet también puedes usar F.');
   previous=msg
 }});
 abrir(home+'/');
 consoleIn=readline.createInterface({input:process.stdin,output:process.stdout});
 consoleIn.on('line',line=>{
   switch(line.trim().toUpperCase()){
     case 'F':publicar();break;
     case 'X':if(child)child.kill();else console.log('Funnel no está abierto.');break;
     case 'Q':stop();break;
     case 'S':console.log((direct?'Q-Express':'Web oficial '+(link.online?'conectada':'en espera'))+'  ·  '+(funnel||'Funnel apagado'));
       console.log('Salas en memoria  '+host.rooms.size);
       for(const r of host.rooms.values())console.log(r.code+'   '+r.last.filter(t=>Date.now()-t<4900).length+'/2   Canal rápido '+host.fastCount(r)+'/2   Día '+(r.game.state.day+1));
       break;
     default:console.log('S  Estado    F  Publicar    X  Cerrar Funnel    Q  Apagar')
   }
 });
 consoleIn.on('close',stop);process.on('SIGINT',stop);process.on('SIGTERM',stop)
}
iniciar().catch(e=>{
 console.error(e.code==='EADDRINUSE'?'El puerto 8080 está ocupado. Cierra el servidor anterior e intenta de nuevo.':e.code==='ENOENT'?'Faltan archivos del host. Extrae el ZIP privado completo.':e.message);
 stop();process.exitCode=1
})
