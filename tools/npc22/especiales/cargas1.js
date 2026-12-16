// Encomiendas del estudio. +Z mira al mostrador, +Y apunta hacia arriba.
// El visor normaliza cada conjunto y calcula el apoyo con los dos extremos.
import * as T from 'three';
import {group,form,box,ball,cord,lock,ring,mesh,pack,PI,TAU,sin,cos} from '../forma.js';
const gold='#e39a22',light='#ffda65',honey='#b9651d',wood='#844025',dark='#41212c',
  deep='#151729',grey='#4b5168',silver='#c1cbd0',ivory='#fff1ca',white='#fff8ed',
  red='#e21b43',mint='#37c9aa',blue='#2c51c2',plum='#4d297b',pink='#ff3e8e',lilac='#b78df5';
const both=[-1,1];
// Cilindros con eje vertical y discos con eje normal a la cara impresa.
function cyl(g,c,x,y,z,r,h,rt=r,n=28){
  return mesh(g,new T.CylinderGeometry(rt,r,h,n),c,x,y,z)
}
function disk(g,c,x,y,z,r,h=.016,n=32){
  const o=cyl(g,c,x,y,z,r,h,r,n);o.rotation.x=PI/2;return o
}
function bead(g,c,x,y,z,r=.014){
  return ball(g,c,x,y,z,r,r,r*.64,9)
}
function rim(g,c,y,r,t=.01){
  return ring(g,c,0,y,0,r,t).rotateX(PI/2)
}
function stripe(g,c,x,y,z,width,height=.009){
  return box(g,c,x,y,z,width,height,.005)
}
function plano(g,c,x,y,z,points,d=.006,b=.001){
  const s=new T.Shape(points.map(([a,b])=>new T.Vector2(a,b)));
  return mesh(g,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:!!b,bevelSegments:1,bevelThickness:b,bevelSize:b}),c,x,y,z)
}
function fruit(g,x,y,z,r,pear=false,appleColor='#cc1833'){
  const a=group(g,pear?'Pera':'Manzana',x,y,z);a.scale.setScalar(r);
  form(a,pear?'#b2c535':appleColor,pear?
    [[0,.04],[.035,.47],[.28,.83],[.86,.99],[1.34,.78],[1.85,.52],[2.28,.34],[2.34,.03]]:
    [[.05,.04],[.02,.39],[.26,.74],[1,.99],[1.55,.81],[1.7,.48],[1.52,.03]],18,2,1,
    (x,y,z,t)=>[x*(1+.035*sin(5*t)),y+.035*sin(5*t),z*(1+.035*sin(5*t))]);
  const top=pear?2.26:1.5;
  cord(a,wood,[[0,top,0],[.03,top+.27,0],[.17,top+.48,0]],.075);
  ball(a,'#309050',-.25,top+.34,.015,.43,.17,.135,12).rotation.z=-.41;
  ball(a,pear?'#edeb8d':'#ff8672',-.39,pear?1.02:1.18,.827,.115,.193,.05,12).rotation.set(-.25,-.39,-.51)
}
function jam(g,berry=false){
  const pulp=berry?'#47215a':'#af1538',cloth=berry?'#435aaf':'#de2940';
  form(g,pulp,[[0,.01],[0,.32],[.04,.37],[.16,.38],[.6,.38],[.68,.364],[.744,.3],[.785,.3]],36);
  for(const [y,r] of [[.044,.36],[.071,.368],[.722,.319]])rim(g,berry?'#927db3':'#ff8977',y,r,.013);
  cyl(g,ivory,0,.375,0,.385,.414);
  for(const y of [.197,.555])rim(g,honey,y,.386,.008);
  for(const d of both){
    ball(g,berry?blue:'#e62235',d*.053,.363,.383,.083,.079,.036);
    bead(g,berry?lilac:'#fff0bf',d*.053-.023,.393,.414,.014);
    ball(g,'#449044',d*.055,.453,.394,.072,.025,.019).rotation.z=d*.4;
    for(const y of [.34,.385,.43])stripe(g,dark,d*.217,y,.313,.09).rotation.y=d*.605;
    ball(g,'#ffa89c',d*.197,.649,.315,.018,.044,.01).rotation.y=d*.5;
  }
  cyl(g,honey,0,.792,0,.345,.095);
  form(g,cloth,[[.69,.403],[.73,.381],[.79,.351],[.852,.357],[.874,.29],[.874,.001]],48,2,1,
    (x,y,z,a)=>[x,y+.037*sin(a*10)*Math.max(0,(.8-y)/.11),z]);
  for(let i=0;i<18;i++){
    const t=TAU*i/18;
    box(g,'#ffedda',.365*sin(t),.77,.365*cos(t),.047,.073,.009).rotation.y=t
  }
  for(let i=-2;i<=2;i++){
    const offset=.102*i,len=Math.sqrt(.31**2-offset**2)*2;
    box(g,ivory,offset,.876,0,.034,.005,len);
    box(g,'#ffbd91',0,.879,offset,len,.005,.033)
  }
  rim(g,light,.811,.357,.014);
  for(const d of both){
    cord(g,light,[[0,.81,.367],[.1*d,.867,.39],[.15*d,.815,.398],[.078*d,.783,.373],[0,.81,.369],[.09*d,.66,.397]],.012);
  }
  bead(g,gold,0,.808,.385,.036)
}
// Los nervios de las hojas siguen su curvatura, desde el tallo a la punta.
function greens(g,tone,trim,handful=false){
  const n=handful?7:13;
  for(let i=0;i<n;i++){
    const t=i*2.399,rad=i<6?.48:i<10?.32:.16;
    const x=sin(t)*rad,z=cos(t)*rad,h=1.07-rad*1.22+sin(i*5)*.082;
    const c=i%2?tone:trim;
    const p=[[x*.12,0,z*.12],[x*.34,h*.45,z*.34],[x*.71,h*.87,z*.71],[x,h,z]];
    cord(g,'#538345',p.slice(0,3),.013,6);
    lock(g,c,p.map((a,j)=>[...a,[.007,.113,.088,.001][j],[.005,.026,.02,.001][j]]),[sin(t),.3,cos(t)],9,4);
    cord(g,trim,p.map(([a,b,c])=>[a+.017*sin(t),b+.008,c+.017*cos(t)]),.006,5)
  }
  if(handful){
    cyl(g,wood,0,.04,0,.065,.28,.095);rim(g,light,.097,.099,.018);
    for(let i=0;i<3;i++)ball(g,'#e44889',.07*i-.07,.584+.071*(i%2),.154,.068,.105,.064)
  }
}
function plant(g,i){
  const [c,b]=[['#cd1032','#ff5549'],['#10744a','#66bf4b'],['#eba20e','#ffe04a']][i];
  cyl(g,'#a5523b',0,.212,0,.271,.423,.369);
  cyl(g,'#dd7b52',0,.411,0,.386,.117,.395);
  rim(g,'#ffaf69',.465,.383,.012);rim(g,'#7c3929',.35,.363,.012);
  cyl(g,'#4b3029',0,.47,0,.362,.024);
  for(let k=0;k<13;k++){
    const r=.243+.077*sin(k*9);
    ball(g,k%2?wood:'#8f6441',r*sin(k*7),.484,r*cos(k*7),.029,.02,.03,8);
  }
  const leaves=group(g,'Hojas',0,.48,0);greens(leaves,c,b);
  const label=group(g,'Etiqueta botánica',0,.211,.327);label.rotation.x=.215;
  box(label,ivory,0,0,0,.293,.158,.012,.006);
  ball(label,c,-.08,.008,.009,.028,.056,.007).rotation.z=-.6;
  for(let k=0;k<3;k++)stripe(label,'#68431e',.046,.037-.036*k,.01,.119-k*.015,.012)
}
function chest(g,i){
  // Caja de cedro con cantoneras, herrajes y forro de terciopelo.
  box(g,'#492328',0,.143,0,1.108,.277,.55,.03);
  box(g,'#8a1134',0,.279,0,1.044,.073,.48,.035);
  for(const y of [.023,.283])box(g,gold,0,y,0,1.141,.048,.598,.013);
  box(g,'#c53642',.185,.319,.075,.528,.028,.173,.013);
  for(const d of both){
    for(let k=0;k<3;k++){
      box(g,k===1?'#aa562c':'#984225',0,.06+k*.088,d*.272,1.065,.082,.032,.009);
      box(g,k===1?'#9e5326':'#783923',d*.551,.059+k*.089,0,.021,.081,.502,.006);
    }
    const cap=group(g,'Refuerzo',d*.453,0,0);
    box(cap,honey,0,.154,0,.11,.271,.598,.01);
    box(cap,light,0,.152,0,.082,.257,.606,.009);
    for(const z of [-.308,.308])for(const y of [.059,.246])bead(cap,honey,0,y,z,.017);
    ball(g,gold,d*.567,.168,0,.028,.049,.047);
    ring(g,honey,d*.583,.096,0,.073,.018,18).rotation.y=PI/2
  }
  box(g,gold,0,.232,.313,.178,.19,.033,.016);
  box(g,light,0,.232,.334,.137,.148,.014,.007);
  disk(g,dark,0,.241,.345,.029,.009,14);stripe(g,dark,0,.209,.346,.029,.052);
  const lid=group(g,'Tapa',0,.293,-.259);lid.rotation.x=-.41;
  box(lid,wood,0,.246,-.048,1.111,.52,.123,.04);
  box(lid,'#681738',0,.247,.019,1.034,.43,.027,.013);
  for(const d of both){
    box(lid,light,.532*d,.249,.002,.063,.522,.124,.023);
    box(lid,honey,.459*d,.235,-.113,.088,.476,.021,.009);
    box(lid,honey,.405*d,.012,.019,.15,.06,.08,.016);
    for(const y of [.066,.438])bead(lid,gold,d*.534,y,.069,.018);
  }
  box(lid,gold,0,.491,-.009,1.119,.059,.161,.015);
  box(lid,light,0,.511,.034,.144,.093,.066,.013);
  for(const y of [.048,.439])stripe(lid,'#ef9762',0,y,.034,.972,.012);
  const relic=group(g,'Trifuerza',.185,.52,.075);
  const triangle=[[-.119,-.069],[.119,-.069],[0,.136]];
  for(const [x,y] of [[-.13,-.113],[.13,-.113],[0,.112]]){
    plano(relic,gold,x,y,-.039,triangle,.078,.008);
    plano(relic,light,x,y,.04,triangle.map(([a,b])=>[a*.87,b*.87]),.008,.002);
    plano(relic,'#fff1a3',x,y,.048,[[-.103,-.06],[-.064,-.04],[0,.116]],.002,0)
  }
  const goods=group(g,'Provisiones',-.29,.312,.026);
  if(i===0){
    goods.scale.setScalar(.57);greens(goods,'#177d56','#87c641',true)
  }else if(i===1){
    goods.scale.setScalar(.484);jam(goods)
  }else{
    fruit(goods,-.084,0,-.069,.123,i===3);
    fruit(goods,.092,.02,.082,.121,i===3,i===2?'#ef3a1e':'#afd324');
    fruit(goods,-.05,.188,.037,.116,i===3)
  }
}
function keyboard(g,mini){
  // Panel inclinado hacia quien recibe el encargo.
  const rack=group(g,'Teclado',0,.228,0);rack.rotation.x=-.48;
  const n=mini?10:15,w=.068,L=n*w+.146;
  box(rack,mini?plum:deep,0,0,0,L,.426,.139,.029);
  for(const d of both){
    box(rack,mini?pink:wood,d*(L/2-.029),0,.019,.055,.428,.164,.017);
    for(const y of [-.18,.182])bead(rack,light,d*(L/2-.029),y,.102,.008)
  }
  for(let i=0;i<n;i++){
    const x=(i-(n-1)/2)*w;
    box(rack,ivory,x,-.058,.091,w-.004,.278,.046,.006);
    if(i<n-1&&![2,6].includes(i%7))box(rack,deep,x+w*.5,-.006,.129,.036,.173,.047,.005)
  }
  box(rack,mini?'#703bb7':'#343445',0,.142,.074,n*w,.113,.022,.009);
  box(rack,deep,0,.145,.086,.168,.078,.011,.005);
  box(rack,mint,0,.145,.094,.137,.051,.008);
  for(let i=-4;i<5;i++)stripe(rack,'#137578',i*.013,.143,.1,.008,.017+.014*sin(i*5));
  for(let i=0;i<(mini?3:5);i++){
    const x=L*.5-.112-i*.079;
    disk(rack,mini?light:silver,-x,.143,.107,.029,.04,16);
    stripe(rack,deep,-x,.159,.129,.005,.017);
    for(let k=0;k<2;k++)box(rack,[red,blue,mint,ivory,pink][i],x,.121+k*.043,.1,.057,.031,.024,.004)
  }
  for(let i=0;i<4;i++)disk(rack,silver,-.164+i*.093,.114,-.071,.024,.012,14)
}
function microphone(g){
  const m=group(g,'Micrófono',0,.47,0);m.rotation.z=-.41;
  form(m,deep,[[-.49,.001],[-.49,.064],[-.46,.081],[.056,.115],[.112,.113],[.127,.075]],25);
  cyl(m,grey,0,-.468,0,.069,.073);cyl(m,pink,0,.079,0,.119,.063);
  box(m,grey,0,-.126,.10,.052,.131,.022,.01);
  box(m,red,0,-.104,.118,.036,.064,.016,.006);
  ball(m,'#5f6784',0,.274,0,.189,.202,.189,24);
  for(let j=-4;j<=4;j++)rim(m,silver,.274+.042*j,.191*Math.sqrt(1-(.042*j/.202)**2),.006);
  for(let j=0;j<9;j++){
    const hoop=ring(m,silver,0,.274,0,.19,.006,24);hoop.scale.y=1.076;hoop.rotation.y=j*PI/9
  }
  rim(m,pink,.265,.193,.015);rim(m,light,.286,.193,.007);
  box(m,ivory,0,.016,.115,.09,.019,.012)
}
function vinyl(g,oli){
  const disc=group(g,'Vinilo',.171,.375,0);
  disk(disc,oli?'#6020a6':'#1c1930',0,0,0,.366,.027,60);
  for(const d of both){
    for(let i=0;i<8;i++)ring(disc,oli?'#8a46c0':'#414358',0,0,d*.014,.16+i*.027,.0035,48);
    for(let i=0;i<2;i++){
      const glint=ring(disc,oli?lilac:'#72748a',0,0,d*.017,.271,.009,24,.36);glint.rotation.z=.38+i*PI;
    }
    disk(disc,oli?pink:light,0,0,d*.015,.139,.007);
    disk(disc,ivory,0,0,d*.022,.061,.006);
    disk(disc,deep,0,0,d*.027,.018,.006);
  }
  const cover=group(g,'Funda',-.25,.377,.04);cover.rotation.z=.035;
  box(cover,oli?'#2948aa':ivory,0,0,0,.738,.757,.05,.011);
  stripe(cover,oli?pink:dark,-.337,0,.026,.018,.723);
  if(oli){
    disk(cover,pink,0,.042,.031,.272,.008);
    for(let i=0;i<7;i++){
      const x=(i-3)*.067;
      stripe(cover,[mint,lilac,ivory,light,ivory,lilac,mint][i],x,.042,.039,.038,.111+.3*Math.abs(cos(i*1.24)))
    }
  }else{
    for(let i=0;i<4;i++)disk(cover,[red,blue,light,dark][i],.0,.037,.029+i*.006,.267-.056*i,.008);
    for(let i=0;i<6;i++)stripe(cover,deep,(i-2.5)*.077,-.205,.038,.059,.128-i*.011)
  }
  stripe(cover,oli?white:dark,-.115,-.301,.031,.33,.018);
  stripe(cover,oli?mint:red,.221,-.301,.031,.152,.018)
}
function headphones(g){
  ring(g,deep,0,.377,0,.383,.056,42,PI);
  ring(g,pink,0,.378,0,.425,.028,42,PI);
  for(const d of both){
    const ear=group(g,'Auricular',.38*d,.226,0);ear.rotation.z=-.165*d;
    box(ear,silver,.036*d,.144,0,.062,.221,.093,.018);
    ball(ear,deep,-.083*d,0,0,.104,.212,.188);
    ball(ear,blue,.014*d,0,0,.104,.201,.178);
    ball(ear,pink,.067*d,0,.012,.097,.162,.154);
    ball(ear,light,.139*d,.014,.05,.039,.094,.073);
    bead(ear,mint,.01*d,.036,.18,.028)
  }
}
function cassette(g){
  box(g,deep,0,.316,0,.982,.628,.128,.037);
  for(const d of both){
    const side=group(g,'Cara '+(d===1?'A':'B'),0,.377,d*.064);
    side.rotation.y=d===1?0:PI;
    box(side,ivory,0,0,.002,.878,.385,.009,.004);
    stripe(side,red,0,.021,.008,.874,.056);
    stripe(side,gold,0,-.026,.008,.874,.034);
    stripe(side,'#2d83a3',0,-.063,.008,.874,.029);
    box(side,deep,0,-.032,.015,.675,.196,.022,.011);
    box(side,'#644537',0,-.032,.03,.236,.091,.012,.005);
    box(side,'#8db8bc',-.016,-.032,.039,.147,.086,.009);
    for(let k=-3;k<=3;k++)stripe(side,ivory,k*.026,-.027,.046,.005,k%2===0?.056:.032);
    for(const x of [-.224,.224]){
      disk(side,silver,x,-.035,.03,.085,.016,26);
      disk(side,deep,x,-.035,.041,.056,.01,24);
      for(let k=0;k<6;k++){
        const t=k*PI/3;
        box(side,white,x+.053*sin(t),-.035+.053*cos(t),.049,.021,.028,.011).rotation.z=-t
      }
    }
    for(const x of [-.448,.448])for(const y of [-.329,.208]){
      disk(side,silver,x,y,.003,.019,.006,12);
      stripe(side,deep,x,y,.007,.027,.007).rotation.z=-.67
    }
    for(let k=0;k<3;k++)stripe(side,dark,-.055,.091+k*.031,.011,.492-k*.089,.009);
    stripe(side,red,.337,.118,.011,.12,.073);
    plano(side,'#313348',0,-.281,.0,[[-.352,-.09],[.352,-.09],[.315,.069],[-.315,.069]],.036,.003);
    for(const x of [-.246,-.116,.116,.246])disk(side,deep,x,-.295,.041,.028,.011,16)
  }
}
function shades(g){
  // Lentes en su estuche rígido, con el puente y las patillas plegadas.
  const caseLid=group(g,'Estuche abierto',0,.128,-.163);caseLid.rotation.x=-.37;
  box(g,'#58402f',0,.065,0,1.076,.131,.416,.062);
  box(g,ivory,0,.131,0,1.042,.026,.355,.012);
  box(g,gold,0,.101,.208,.141,.058,.023,.01);
  box(caseLid,wood,0,.181,0,1.076,.401,.105,.048);
  box(caseLid,'#d3a360',0,.187,.051,1.012,.341,.036,.017);
  const front=group(g,'Lentes',0,.322,.095);
  front.rotation.x=-.148;
  for(const d of both){
    const f=group(front,'Montura',d*.222,0,0);
    f.rotation.y=d*.097;
    ring(f,deep,0,0,0,.179,.027,32).scale.x=1.092;
    disk(f,'#25253d',0,0,-.004,.167,.039,36).scale.x=1.089;
    stripe(f,'#60798e',-.056,.064,.018,.038,.161).rotation.z=-.6;
    stripe(f,'#7290a7',-.012,.04,.018,.014,.155).rotation.z=-.6;
    box(f,deep,.186*d,.088,0,.087,.059,.073,.018);
    bead(f,light,.202*d,.088,.038,.012);
    cord(f,deep,[[.215*d,.1,-.013],[.206*d,.101,-.139],[-.234*d,.088,-.151],[-.401*d,.038,-.132]],.018)
  }
  cord(front,deep,[[-.059,.092,0],[0,.107,.004],[.059,.092,0]],.024);
  cord(front,gold,[[-.051,.038,0],[0,.058,.004],[.051,.038,0]],.014)
}
function mail(g){
  const paper=['#f7d8a2','#edc382',ivory,'#e6c08d',white];
  for(let i=0;i<5;i++){
    const a=group(g,'Sobre',.022*sin(i*7),.34,-.068+i*.043);
    a.rotation.z=.063*cos(i*8.5);a.rotation.x=-.18;
    box(a,paper[i],0,0,0,.885,.551,.043,.011);
    if(i===4){
      for(const d of both)cord(a,'#ca9b6f',[[d*.429,-.258,.025],[d*.07,-.007,.026]],.004);
      plano(a,'#ecd0a4',0,0,.025,[[-.431,.258],[0,-.086],[.429,.258]],.009);
      stripe(a,'#ad8556',0,0,.043,.023,.552);
      stripe(a,'#c0946c',0,-.035,.045,.883,.027);
      disk(a,'#ac1731',0,-.035,.062,.109,.028,17);
      ring(a,'#dd453a',0,-.035,.077,.082,.012,18);
      const star=Array.from({length:10},(_,j)=>{const t=TAU*j/10,r=j%2?.027:.06;return [sin(t)*r,cos(t)*r]});
      plano(a,'#f1783c',0,-.035,.079,star,.005);
      box(a,'#776e45',.31,.138,.036,.119,.145,.012);
      ball(a,'#dbc375',.309,.139,.044,.044,.059,.007);
      ring(a,'#73402f',.266,.098,.052,.085,.006,24);
      for(let k=0;k<3;k++)stripe(a,'#774729',.195,.072+.026*k,.052,.179,.006)
    }
  }
  for(const d of both)box(g,'#bd905d',0,.339+d*.273,.017-d*.049,.023,.023,.275)
}
function crate(g){
  box(g,wood,0,.038,0,.965,.076,.63,.01);
  for(let x=-1;x<=1;x++)for(const d of both)fruit(g,.279*x,.118,.134*d,.148,false,(x+d)%3?'#cf1e2d':'#f7b027');
  for(const d of both){
    fruit(g,.151*d,.357,.013,.136,false,d===1?'#e73521':'#aece45');
    for(let i=0;i<3;i++){
      const y=.068+i*.111;
      box(g,i===1?'#c4863f':'#d99854',0,y,d*.331,.994,.096,.036,.005);
      box(g,i===1?'#97552f':'#bf7942',.473*d,y,0,.04,.096,.642,.005);
      for(const x of [-.443,.443])bead(g,dark,x,y,.351,.011);
    }
    for(const x of [-.427,.427])box(g,wood,x,.181,d*.272,.088,.366,.082,.005);
    box(g,'#f5dda4',0,.179,d*.356,.293,.171,.014,.006);
    ball(g,red,0,.169,d*.368,.061,.057,.008);
    ball(g,'#548742',.021,.225,d*.369,.031,.014,.009).rotation.z=.57
  }
}
function sketch(g){
  // Dibujo en relieve de la sierra del Oeste en un cuaderno de campo.
  const book=group(g,'Cuaderno',0,.528,0);book.rotation.x=-.23;
  box(book,wood,0,0,0,.733,1,.132,.028);
  box(book,'#edd4a1',.018,0,.023,.703,.954,.115,.017);
  box(book,ivory,.017,-.003,.083,.679,.945,.014,.006);
  box(book,'#57311d',-.311,0,.035,.079,.966,.151,.022);
  for(let i=0;i<16;i++)bead(book,'#ecb45a',-.318,-.431+.057*i,.111,.011);
  const ink='#674735';
  ring(book,ink,.178,.254,.092,.079,.005,27);
  for(let i=0;i<3;i++){
    const u=.073-i*.059;
    cord(book,ink,[[-.239,u,.095],[-.121,u+.114,.095],[-.068,u+.061,.095],[.045,u+.17,.095],[.146,u+.084,.095],[.21,u+.11,.095],[.313,u+.031,.095]],.005,7,1)
  }
  for(let i=0;i<5;i++){
    const x=-.192+i*.1,y=-.185+i*.009,h=.122+.047*cos(i*3);
    stripe(book,ink,x,y+.5*h,.093,.007,h);
    for(let k=1;k<=4;k++)for(const d of both)stripe(book,ink,x+d*.005*k,y+h-k*.02,.094,.019*k,.006).rotation.z=-d*.5
  }
  for(let j=0;j<4;j++)stripe(book,ink,-.043,-.236-j*.039,.097,.391-j*.067,.008);
  const pencil=group(book,'Lápiz',.219,-.061,.133);pencil.rotation.z=-.18;
  cyl(pencil,'#df8517',0,0,0,.033,.695,.033,6);cyl(pencil,silver,0,-.36,0,.035,.061);
  cyl(pencil,'#cf5e56',0,-.41,0,.032,.044);cyl(pencil,'#d4a364',0,.393,0,.033,.091,.009,6);
  cyl(pencil,deep,0,.448,0,.01,.031,.001,6);
  box(book,'#5a2e1f',.211,-.117,.137,.09,.047,.094,.006)
}
function typewriter(g){
  const metal='#245157',highlight='#427d79',bronze='#d2a665';
  box(g,deep,0,.071,0,.886,.118,.741,.042);
  const desk=group(g,'Teclas',0,.132,.12);desk.rotation.x=.19;
  box(desk,metal,0,0,0,.892,.133,.523,.039);
  for(const d of both)box(desk,highlight,.406*d,.081,0,.075,.124,.486,.03);
  for(let r=0;r<3;r++){
    const count=11-r;
    for(let k=0;k<count;k++){
      const x=(k-(count-1)*.5)*.065,z=-.17+r*.112,h=.121-r*.013;
      cyl(desk,bronze,x,.091,z,.009,.087);
      cyl(desk,deep,x,h,z,.031,.029,.031,13);
      cyl(desk,k===0&&r===2?red:ivory,x,h+.016,z,.024,.005,.024,13);
      box(desk,dark,x,h+.02,z,.009,.003,.017)
    }
  }
  box(desk,deep,0,.114,.189,.42,.05,.054,.019);
  box(g,metal,0,.254,-.127,.892,.248,.344,.043);
  box(g,highlight,0,.351,-.141,.895,.103,.335,.028);
  box(g,bronze,0,.313,.052,.227,.073,.018,.009);
  stripe(g,dark,0,.311,.063,.163,.019);
  for(const d of both){
    cyl(g,deep,.28*d,.414,-.099,.12,.023);
    cyl(g,grey,.28*d,.429,-.099,.085,.019);
    cyl(g,bronze,.28*d,.441,-.099,.044,.017);
    box(g,highlight,d*.403,.446,-.254,.084,.148,.127,.024);
    cyl(g,grey,d*.479,.473,-.252,.022,.13).rotation.z=PI/2;
    cyl(g,deep,d*.531,.473,-.252,.059,.052).rotation.z=PI/2;
  }
  cyl(g,deep,0,.468,-.27,.059,.755).rotation.z=PI/2;
  cyl(g,bronze,0,.446,-.171,.016,.715).rotation.z=PI/2;
  cord(g,silver,[[-.418,.46,-.243],[-.54,.585,-.246],[-.551,.605,-.076]],.015);
  const sheet=group(g,'Hoja',0,.682,-.267);sheet.rotation.x=-.197;
  box(sheet,ivory,0,0,0,.561,.528,.013,.005);
  for(let j=0;j<7;j++){
    const y=.183-.042*j;
    for(let k=0;k<(j===6?2:4);k++)stripe(sheet,grey,-.166+k*.109,y,.009,.087+.007*sin(j*4+k),.01)
  }
}
const variants={
  link: [chest,chest,chest,chest],
  oli: [g=>keyboard(g,true),microphone,g=>vinyl(g,true),headphones],
  charli: [g=>keyboard(g,false),cassette,g=>vinyl(g,false),shades],
  artur: [mail,g=>jam(g,true),crate,sketch],
  leon: [plant,plant,plant,typewriter]
};
export function carga1(id,i=0){
  const create=variants[id]?.[i];
  if(!create)return null;
  const g=group(null,'Encargo '+id+' '+(i+1));
  create(g,i);
  pack(g);
  return g
}
