// La ficha guarda índices. Las mallas, los colores y los textos se resuelven
// localmente para el estudio, la credencial y la persona de la sucursal.
(() => {
  'use strict';
  const {bases}=QX.catalogo22;
  const numero=i=>String(i+1).padStart(2,'0');
  const piel=['#ffd0a3','#ffc599','#f4ad84','#e9a56d','#d88550','#bd704c','#ab6749','#9d5b3d','#874935','#683a32'];
  const tintes=['#211b27','#392725','#63382c','#8e4922','#ac4d24','#dc9646','#ffe0a3',
    '#817578','#e8dbcf','#982f41','#ed72a4','#8449a7','#355a9b','#187e78'];
  const ojos=['punto','óvalo','seda','ala','ojal','luna','arco'];
  const lentes=['','redonda','fina','recta','mariposa'];
  const barbas=['','sombra','corta','larga','bigote','chivo','mosca','patillas'];
  const aros=['','aro','perla','doble','gota','grande'];
  const gorros=['','empresa','lana','caído','andino','visera','invertida'];
  const bocas=[[33,.007],[38,.013],[43,.017],[47,.013],[41,.002]];
  const grupos=[
    {id:'uniforme',titulo:'Uniforme',cerca:false,campos:[
      {id:'variante',titulo:'Ropa de trabajo',opciones:['Polera piqué','Polar','Cargo','Parka','Impermeable','Camisa','Aviador','Chaleco','Jardinera','Deportivo']},
      {id:'gorro',titulo:'Gorro',opciones:['Sin gorro','Q-Express','Lana','Lana suelta','Andino','Jockey','Jockey al revés']}
    ]},
    {id:'rostro',titulo:'Rostro',cerca:true,campos:[
      {id:'base',titulo:'Modelo',opciones:bases.map((b,i)=>(b.hombre?'Operador ':'Operadora ')+numero(i))},
      {id:'piel',titulo:'Tono de piel',opciones:piel.map((_,i)=>'Tono '+numero(i)),colores:piel},
      {id:'ojos',titulo:'Ojos',opciones:['Redondos','Ovalados','Finos','Alados','Almendrados','Media luna','Sonrientes']},
      {id:'cejas',titulo:'Cejas',opciones:['Finas','Suaves','Marcadas','Gruesas']},
      {id:'boca',titulo:'Boca',opciones:['Pequeña','Natural','Sonriente','Amplia','Seria']}
    ]},
    {id:'pelo',titulo:'Pelo',cerca:true,campos:[
      {id:'peinado',titulo:'Peinado',opciones:[
        'Moño alto','Corto rizado','Cola alta','Jopo','Dos moños','Rizos cortos',
        'Melena con pinzas','Melena corta','Ondas','Copete','Largo liso','Largo ondulado',
        'Trenzas altas','Bucles','Raya al lado','Cresta corta','Dos coletas','Flequillo largo',
        'Cola con flor','Puntas','Melena recta','Raya al medio','Cola deportiva','Rizos con cinta',
        'Trenzas bajas','Rizos bajos','Melena larga','Corto liso','Ondas con lazo','Afro',
        'Dos rodetes','Sin pelo'
      ]},
      {id:'tinte',titulo:'Color de pelo',opciones:['Negro','Castaño oscuro','Castaño','Avellana','Cobrizo','Dorado','Rubio','Gris','Platinado','Borgoña','Rosado','Violeta','Azul','Turquesa'],colores:tintes},
      {id:'detalle',titulo:'Estilo',opciones:Array.from({length:10},(_,i)=>'Estilo '+numero(i))},
      {id:'barba',titulo:'Barba',opciones:['Sin barba','Sombra','Corta','Larga','Bigote','Chiva','Mosca','Patillas']}
    ]},
    {id:'accesorios',titulo:'Accesorios',cerca:true,campos:[
      {id:'lentes',titulo:'Lentes',opciones:['Sin lentes','Redondos','Finos','Rectos','Mariposa']},
      {id:'aros',titulo:'Aros',opciones:['Sin aros','Argollas','Perlas','Dobles','Gotas','Grandes']},
      {id:'pecas',titulo:'Pecas',opciones:['Sin pecas','Con pecas']}
    ]}
  ];
  const campos=grupos.flatMap(g=>g.campos);
  const inicial={gorro:1,piel:3,cejas:1,boca:1,tinte:2};

  function normalizar(datos){
    const salida={};
    for(const {id,opciones} of campos){
      const n=datos?.[id];
      salida[id]=Number.isInteger(n)&&n>=0&&n<opciones.length?n:inicial[id]??0;
    }
    return salida
  }
  function nombre(texto){
    const valor=String(texto??'').trim().replace(/\s+/g,' ');
    return /^[\p{L}\p{M}\p{N} ._'-]{1,22}$/u.test(valor)?valor:''
  }
  function trabajador(datos,texto){
    const apariencia=normalizar(datos);
    return {base:apariencia.base,variante:apariencia.variante,apariencia,nombre:nombre(texto)||'Operador 01'}
  }
  // Solo se resuelve la ficha al construir una malla nueva. La variante
  // pertenece a la prenda, nunca altera los ojos, el corte de pelo ni la barba.
  function perfil(datos){
    const a=normalizar(datos);
    const [boca,sonrisa]=bocas[a.boca];
    return {
      piel:piel[a.piel],pelo:tintes[a.tinte],tipo:ojos[a.ojos],ceja:[5,7,9,11][a.cejas],
      boca,sonrisa,gafas:lentes[a.lentes],vello:barbas[a.barba],joya:aros[a.aros],pecas:!!a.pecas,
      peinado:a.peinado,detalle:a.detalle,gorro:gorros[a.gorro]
    }
  }
  QX.apariencia={grupos,normalizar,trabajador,perfil,nombre};
})();
