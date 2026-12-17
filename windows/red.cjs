'use strict';
const fs=require('node:fs'),path=require('node:path'),net=require('node:net');
const {spawn}=require('node:child_process');
const {OFFICIAL}=require('../tools/enlace.cjs');
const folder=path.join(process.env.LOCALAPPDATA||require('node:os').homedir(),'Q-Express');
function privado(ip){
 if(net.isIP(ip)!==4)return false;
 const [a,b]=ip.split('.').map(Number);
 return a===127||a===10||a===192&&b===168||a===172&&b>=16&&b<=31||a===100&&b>=64&&b<=127
}
function destino(value){
 const s=value.trim();
 if(!s||s.toLowerCase()==='oficial')return OFFICIAL;
 const u=new URL(/^https?:\/\//i.test(s)?s:'http://'+s);
 if(u.username||u.password)throw Error('No uses credenciales en el enlace.');
 if(u.protocol==='https:'&&(u.origin===OFFICIAL||u.hostname.endsWith('.ts.net')&&['','8443','10000'].includes(u.port)))return u.origin;
 if(u.protocol==='http:'&&privado(u.hostname)&&(!u.port||u.port==='8080'))return 'http://'+u.hostname+':8080';
 throw Error('Usa OFICIAL, la IP privada del host o su enlace HTTPS de Tailscale.')
}
function abrir(url,app=false){
 if(process.platform!=='win32')return;
 const edge=app&&[process.env['ProgramFiles(x86)'],process.env.ProgramFiles,process.env.LOCALAPPDATA].filter(Boolean)
   .map(p=>path.join(p,'Microsoft','Edge','Application','msedge.exe')).find(p=>fs.existsSync(p));
 const child=spawn(edge||'rundll32.exe',edge?['--app='+url]:['url.dll,FileProtocolHandler',url],{detached:true,stdio:'ignore',windowsHide:true});
 child.on('error',()=>console.log('Abre '+url+' en tu navegador.'));child.unref()
}
module.exports={privado,destino,abrir,folder};
