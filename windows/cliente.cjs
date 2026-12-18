'use strict';
const fs=require('node:fs'),path=require('node:path');
const {folder,destino,abrir}=require('./red.cjs');
const {OFFICIAL,VERSION}=require('../tools/enlace.cjs');
const config=path.join(folder,'destino.txt'),port=17724,home='http://127.0.0.1:'+port;
const fault=(status,message)=>Object.assign(Error(message),{status});
// Los launchers ya instalados pasan OFFICIAL si no hay destino.txt.
// Las direcciones elegidas explícitamente (LAN u otro Funnel) se conservan.
const hostPC='https://desktop-61br9o7.tailb95580.ts.net:8443';
function cliente(target=OFFICIAL){
 const selected=destino(target);
 const invite=selected===OFFICIAL?hostPC:selected;
 const status=()=>({desktop:true,invite,version:VERSION});
 const loopback='http://127.0.0.1:8080';
 let checkedUntil=0,route=invite;
 // Sólo usar el atajo si la sala pública y el proceso de este equipo
 // anuncian el mismo identificador efímero. No enviar credenciales al sondear.
 async function localInstance(){
   try{
     const r=await fetch(loopback+'/servicio.json',{redirect:'error',signal:AbortSignal.timeout(450)});
     const v=await r.json();
     if(v.authoritative&&v.version===VERSION)return v.instance
   }catch{}
 }
 async function request(data){
   let r,body;
   const opening=['create','join','resume'].includes(data.type);
   const probe=opening&&invite.startsWith('https:')?localInstance():null;
   try{
     if(Date.now()>checkedUntil&&['join','create','resume','scores','startScore'].includes(data.type)){
       const info=await (await fetch(invite+'/servicio.json',{redirect:'error',signal:AbortSignal.timeout(10000)})).json();
       if(info.version!==VERSION||!info.salas||info.desktop||invite===hostPC&&!info.authoritative)
         throw fault(409,'Actualiza el servidor de Q-Express. La versión instalada y la web no coinciden.');
       checkedUntil=Date.now()+60000
     }
     r=await fetch((opening?invite:route)+'/sala',{method:'POST',redirect:'error',headers:{'content-type':'application/json'},
        body:JSON.stringify(data),signal:AbortSignal.timeout(data.type==='sync'?9000:20000)});
     if(!r.headers.get('content-type')?.includes('application/json'))throw Error();
     body=await r.json()
   }catch(e){if(e.status===409)throw e;throw fault(503,'No se pudo conectar al PC anfitrión. Comprueba tu conexión y que el anfitrión tenga el servidor y Funnel activos.')}
   if(!r.ok)throw fault(r.status,body.error||'No se pudo conectar con la sala.');
   if(opening){
     route=body.instance&&probe&&body.instance===await probe?loopback:invite;
     body.loopback=route===loopback
   }
   return body
 }
 return {status,request}
}
function actual(){
 return fs.existsSync(config)?destino(fs.readFileSync(config,'utf8')):OFFICIAL
}
async function cambiar(){
 const rl=require('node:readline/promises').createInterface({input:process.stdin,output:process.stdout});
 try{
   console.log('Q-EXPRESS   /   SERVIDOR\nActual  '+actual()+'\nPega el enlace de tu anfitrión, su IP privada o escribe OFICIAL.');
   const value=await rl.question('Dirección (Enter para cancelar) > ');
   if(!value.trim())return;
   const next=destino(value);
   fs.mkdirSync(folder,{recursive:true});fs.writeFileSync(config,next+'\n');
   console.log('Guardado  '+next+'\nCierra la ventana del cliente y el juego. Vuelve a abrir Q-Express desde el escritorio.')
 }finally{rl.close();process.stdin.unref?.()}
}
async function iniciar(){
 const remote=cliente(actual());
 const {server}=require('../servidor.cjs')({dir:path.join(folder,'cliente'),remote,
    allow:req=>req.headers.host==='127.0.0.1:'+port&&(!req.headers.origin||req.headers.origin===home)});
 try{await new Promise((ok,fail)=>server.once('error',fail).listen(port,'127.0.0.1',ok))}
 catch(e){
   if(e.code!=='EADDRINUSE')throw e;
   const v=await(await fetch(home+'/servicio.json',{signal:AbortSignal.timeout(2000)})).json();
   if(!v.desktop||v.version!==VERSION)throw Error('El puerto del cliente está ocupado.');
   if(v.invite!==actual())throw Error('Cierra primero la consola anterior de Q-Express y vuelve a abrir el cliente.');
   abrir(home+'/',true);return
 }
 console.log('Q-EXPRESS   /   CLIENTE\nServidor  '+actual()+'\nMantén esta consola abierta mientras juegas.\nQ + Enter para salir.\nSi no aparece la ventana del juego, abre '+home+'/');
 abrir(home+'/',true);
 const rl=require('node:readline').createInterface({input:process.stdin,output:process.stdout});
 rl.on('line',s=>{if(s.trim().toUpperCase()==='Q')rl.close()});
 rl.on('close',()=>{process.stdin.unref?.();server.close();server.closeAllConnections()})
}
if(require.main===module)(process.argv.includes('--config')?cambiar():iniciar()).catch(e=>{console.error(e.message);process.exitCode=1});
module.exports=cliente;
