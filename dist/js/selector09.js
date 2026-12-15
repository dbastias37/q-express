// Los personajes comparten una lámina transparente. Cada prenda y cada etiqueta
// usan los dos SVG del juego para conservar la marca en todas las resoluciones.
QX.selector09=function(paths,selected,touch){
 const groups=[
   [0,600,[[307,32,52,43,8,15],[419,454,40,32,14,23],[396,587,54,52,0,-6,1]]],
   [603,796,[[835,132,50,47,4,-16],[1133,31,34,42,12,26],[904,512,41,40,0,-12],[762,628,44,44,-8,-13,1]]],
   [1400,583,[[1624,35,56,49,-6,4],[1816,477,45,43,2,-3]]]
 ];
 const W=1983,H=793;
 function staff(j){
   const [left,width,logos]=groups[j];
   const symbol=logos.map(([x,y,w,h,turn,skew,dark])=>'<span class="mark09 '+(dark?'paper09':'cloth09')+'" style="left:'+100*(x-left)/width+'%;top:'+100*y/H+'%;width:'+100*h/width+'%;aspect-ratio:1;transform:translate(-50%,-50%) rotate('+turn+'deg) skewX('+skew+'deg) scaleX('+w/h+')"></span>').join('');
   return '<span aria-hidden="true" class="team09" style="aspect-ratio:'+width+'/'+H+';background-size:'+W*100/width+'% 100%;background-position:'+100*left/(W-width)+'% 0">'+symbol+'</span>'
 }
 return '<main class="switch09"><header><span class="brand04" role="img" aria-label="Q-Express"></span><h1>Elige cómo jugar</h1>'+
  '<button type="button" data-c="settings" aria-label="Configuración" aria-haspopup="dialog" class="settings09">'+
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 5h4m6 0h10M2 12h11m6 0h3M2 19h4m6 0h10"/><circle cx="9" cy="5" r="3"/><circle cx="16" cy="12" r="3"/><circle cx="9" cy="19" r="3"/></svg>'+
  '<span>Configuración</span></button></header>'+
  '<nav class="route04" aria-label="Modos de juego">'+paths.map(([id,title,sub],j)=>
    '<button type="button" class="option09 option'+j+' '+(j===selected?'selected04':'')+'" data-c="'+id+'" aria-current="'+(j===selected)+'">'+
    '<span class="speed09" aria-hidden="true"></span><span class="top09"><strong>'+title+'</strong><span>'+sub+'</span></span>'+
    staff(j)+(j===2?'<span class="ask09" aria-hidden="true">?</span>':'')+
    '<span class="go09" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><path d="M3 12h17m-8-8 8 8-8 8"/></svg></span></button>'
  ).join('')+'</nav><footer><span>'+(touch?'Toca un modo para empezar':'<kbd>←</kbd> <kbd>→</kbd> Elegir &nbsp; &nbsp; <kbd>Enter</kbd> Confirmar')+'</span><button type="button" data-c="bank">Banco libre <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><path d="m4 20 15-15M6 5h13v13"/></svg></button></footer></main>'
};
