/* Selector radial del bolsillo. La misma elección pasa por la autoridad de la partida. */
(()=>{
const J=QX.dopamine,PI=Math.PI,step=2*PI/9;
const at=(r,a)=>[270+r*Math.sin(a),270-r*Math.cos(a)];
function sector(i,inner,outer,fraction=1){
 const a=i*step-step*.481,b=a+step*.962*fraction;
 return 'M'+at(inner,a)+'L'+at(outer,a)+'A'+outer+' '+outer+' 0 0 1 '+at(outer,b)+'L'+at(inner,b)+'A'+inner+' '+inner+' 0 0 0 '+at(inner,a)+'Z'
}
const dot=(x,y,r,col)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/>';
function icon(p){
 let a='';
 if(p.family===0){
   for(let i=0;i<3;i++)a+='<g transform="rotate('+i*120+')"><rect x="-10" y="-19" width="20" height="24" rx="9" fill="'+p.color+'"/>'+dot(0,-18,12,p.color)+dot(0,-18,8,'#121922')+dot(0,-18,4,'#839dab')+'</g>';
   a+=dot(0,0,9,p.color)+dot(0,0,7,'#ffffff46')
 }else if(p.family===2){
   for(let i=0;i<4;i++)a+='<rect x="'+(-29+i*15)+'" y="-11" rx="3" width="13" height="24" fill="'+J.pastels[p.variant][i]+'"/><rect x="'+(-28+i*15)+'" y="3" width="11" height="6" rx="1" fill="'+(p.variant?'#14273a33':J.LEDs[i])+'"/>'
 }else if(p.variant===0)a+=dot(-13,-17,8,p.color)+dot(13,-17,8,p.color)+dot(0,0,23,p.color)+dot(-9,-3,3,'#321d35')+dot(9,-3,3,'#321d35')+dot(0,5,6,'#ffc6cd')+dot(-2,5,1.4,'#be515c')+dot(2,5,1.4,'#be515c');
 else if(p.variant===1)a+='<rect x="-21" y="-21" rx="6" width="42" height="42" fill="#ffd34b"/>'+dot(-10,-9,6,'#ea951a')+dot(9,-4,5,'#ea951a')+dot(-3,10,7,'#ea951a');
 else{a+=dot(0,0,23,'#976cd8');for(let j=0;j<27;j++){const r=3.8*Math.sqrt(j);a+=dot(r*Math.sin(j*2.41),r*Math.cos(j*2.41),3.09,J.perlas[j%7])}}
 return a
}
function svg(l,index=-1,trial=null){
 const all=J.owned(l),active=J.items[index],obj=all.find(g=>g.id===active?.id);
 const chosen=QX.tienda.catalogo[trial?.dopamine],offer=trial&&!chosen;
 let content='';
 const text=(x,y,size,str,col='#fff',weight=700)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-weight="'+weight+'" font-size="'+size+'" fill="'+col+'">'+str+'</text>';
 for(let i=0;i<9;i++){
   const p=J.items[i],g=all.find(o=>o.id===p.id),lit=i===index,eq=g&&g===l.held;
   const [x,y]=at(176,i*step),[xx,yy]=at(242,i*step),wear=g?J.left(g)/p.uses:0;
   content+='<g data-slot="'+i+'"><path d="'+sector(i,119,226)+'" fill="'+(lit?(g?'#246474':'#303c4b'):(eq?'#17535c':'#122a39'))+'" fill-opacity="'+(g?'.98':'.74')+'" stroke="'+(lit?'#ffca5d':'#567381')+'" stroke-width="'+(lit?2.8:.7)+'"/>';
   content+='<g transform="translate('+x+' '+(y-4)+')" opacity="'+(g?1:.19)+'">'+icon(p)+'</g>';
   if(g)content+='<path d="'+sector(i,220,226,Math.max(.004,wear))+'" fill="'+(wear>.3?'#62ddbe':'#ff8369')+'"/>';
   content+=text(x,y+36,12,g?(g.broken?'ROTO':p.name):'—',g?'#eaf9ff':'#90a7b4');
   content+=dot(xx,yy,11,lit?'#ffca5d':'#294657')+text(xx,yy+4.5,12,i+1,lit?'#1a2430':'#e3efef')+'</g>'
 }
 content+='<g data-slot="-1">'+dot(270,270,112,index===-1?'#174858':'#0d2231')+'<circle cx="270" cy="270" r="111" fill="none" stroke="'+(index===-1?'#ffca5d':'#517488')+'" stroke-width="2"/>';
 content+=text(270,217,12,trial?'PRÁCTICA  ·  BOLSILLO':'BOLSILLO  ·  '+all.length+' / 9','#85e9d2');
 content+=text(270,257,26,active?.name||(offer?'1 gratis':J.toy(l.held)?'Guardar':'Mano libre'));
 content+=text(270,281,14,active?.title||(offer?'Elige un juguete en':all.length?'Dejar la mano libre':'Bolsillo vacío'),'#b7d1dc',400);
 const hint=offer?'DOPAMINE MAXXING':chosen&&(!all.length||active&&!obj)?'Elegiste '+chosen.name:null;
 content+=text(270,315,16,hint||(active?(obj?J.left(obj)+' / '+active.uses+' usos':'Sin comprar'):(J.toy(l.held)?QX.tienda.catalogo[l.held.id].name:'Centro')),'#ffcd67');
 content+=text(270,339,12,active?(obj?(obj===l.held?'EN MANO':obj.open?'EQUIPAR':'EN SU ENVASE'):''):'')+'</g>';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 540" font-family="Plex, Arial, DejaVu Sans, sans-serif" role="img" aria-label="Bolsillo de juguetes">'+content+'</svg>'
}
J.rueda=svg;
QX.bolsillo=function({game,life,inhibited,send,clear,dirty,avisar,busy,gifts=()=>null}){
 const $=s=>document.getElementById(s);
 game.insertAdjacentHTML('beforeend','<button id="pocket06"><kbd>Q</kbd> Bolsillo <b id="num06"></b></button><section id="radial06" role="dialog" aria-label="Elegir juguete" hidden><div id="dial06"></div><div id="help06"><b>Q</b> Elegir &nbsp; · &nbsp; Centro para guardar &nbsp; · &nbsp; Esc para volver</div><button id="back06">Volver</button></section>');
 const dial=$('dial06'),root=$('radial06'),button=$('pocket06');
 let active=false,x=0,y=0,current=-1,moved=false,held=false,start=0;
 const draw=()=>{dial.innerHTML=svg(life(),current,gifts());dirty()};
 function highlight(n){moved=true;if(n===current)return;current=n;draw()}
 function choose(n){
   if(!active)return;
   const l=life(),g=J.owned(l).find(q=>q.id===J.items[n]?.id);
   if(n!==-1&&!g){
     const trial=gifts(),chosen=QX.tienda.catalogo[trial?.dopamine];
     avisar(chosen?'Ya elegiste '+chosen.name:trial?'Elige un juguete gratis en DOPAMINE MAXXING':'Todavía no tienes ese modelo');return
   }
   close();
   if(g===l.held||!g&&!J.toy(l.held))return;
   send('equip',g||{id:l.held?.id,key:0})
 }
 function open(holding){
   const l=life();if(inhibited()||!l)return;
   if(gifts()&&l.held&&(!J.toy(l.held)||l.held.broken)){avisar(QX.tienda.freeHandHint(l.held));return}
   if(busy()||l.held&&!J.toy(l.held)){avisar('Deja primero lo que llevas en la mano');return}
   current=-1;held=holding;active=true;start=performance.now();x=y=0;moved=false;
   clear();root.hidden=false;document.body.classList.add('pocketOpen06');draw()
 }
 function close(){
   active=held=false;root.hidden=true;document.body.classList.remove('pocketOpen06');clear();dirty()
 }
 const point=(xx,yy)=>{
   const r=Math.hypot(xx,yy);
   if(r<.435)highlight(-1);
   else highlight((Math.round(Math.atan2(xx,-yy)/step)+9)%9)
 };
 function move(e){
   if(!active||document.pointerLockElement)return;
   const r=dial.getBoundingClientRect();
   point((e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1)
 }
 root.onpointermove=move;
 root.onpointerdown=e=>{
   if(!active||e.target.closest?.('#back06'))return;
   e.preventDefault();move(e);choose(current)
 };
 root.onwheel=e=>{e.preventDefault();highlight((Math.max(0,current)+(e.deltaY>0?1:8))%9)};
 document.addEventListener?.('mousemove',e=>{
   if(!active||!document.pointerLockElement)return;
   x+=e.movementX*.013;y+=e.movementY*.013;
   const l=Math.max(1,Math.hypot(x,y));x/=l;y/=l;point(x,y)
 });
 document.addEventListener?.('mousedown',e=>{if(active&&document.pointerLockElement&&e.button===0)choose(current)});
 document.addEventListener?.('keyup',e=>{
   if(e.code!=='KeyQ'||!active||!held)return;
   held=false;if(moved||performance.now()-start>245)choose(current)
 });
 globalThis.addEventListener?.('blur',()=>{if(active)close()});
 button.onclick=()=>open(false);$('back06').onclick=close;
 function key(e){
   if(!active&&(e.code!=='KeyQ'||inhibited()))return false;
   e.preventDefault();if(e.repeat)return true;
   if(!active)open(true);
   else if(e.code==='Escape')close();
   else if(['Enter','Space','KeyE','KeyQ'].includes(e.code))choose(current);
   else if(e.code==='Digit0'||e.code==='Backspace')choose(-1);
   else if(/^Digit[1-9]$/.test(e.code))choose(+e.code.at(-1)-1);
   else if(e.code.startsWith('Arrow')){
     const next=['ArrowRight','ArrowDown'].includes(e.code)?1:-1;
     highlight(current===-1?(next>0?0:8):(9+current+next)%9)
   }
   return true
 }
 return {key,open,close,choose,highlight,get active(){return active},display(show){
   if(active&&inhibited())close();button.hidden=!show||active;
   if(show)$('num06').textContent=J.owned(life()).length+(gifts()?'/1':'/9')
 }}
};
})();
