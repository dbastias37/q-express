// Catálogo de los invitados · las ilustraciones, costuras y grabados son geometría.
import * as T from 'three';
import {PI,TAU,sin,cos,box as b,ball as s,cord as h,mesh,group,ring as r,form,lock} from '../forma.js';
const ink=0x181928,coal=0x303244,red=0xe62c3e,claret=0x8b203c,gold=0xe0a34b,honey=0xffd679,bronze=0x915029,paper=0xffe5b4,white=0xfffcf3,steel=0x98aab4,silver=0xcad5dd,teal=0x116061,sea=0x38b9bf,blue=0x2462ad,leaf=0x32724b,wood=0x723c2e;
const pair=[-1,1];
function part(g,x=0,y=0,z=0,a=0){const o=group(g,'Detalle',x,y,z);o.rotation.z=a;return o}
function cyl(g,c,x,y,z,rad,d,n=26,top=rad){
  return mesh(g,new T.CylinderGeometry(top,rad,d,n),c,x,y,z)
}
function disk(g,c,x,y,z,rad,d=.04,n=32){
  const o=cyl(g,c,x,y,z,rad,d,n);o.rotation.x=PI/2;return o
}
function hoop(g,c,y,rad,t){
  const o=r(g,c,0,y,0,rad,t,32);o.rotation.x=PI/2;return o
}
function plate(g,c,pts,z,depth=.016){
  const path=new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y)));
  return mesh(g,new T.ExtrudeGeometry(path,{depth,bevelEnabled:false}),c,0,0,z)
}
function star(g,c,x,y,z,rad,n=5) {
  plate(g,c,Array.from({length:n*2},(_,k)=>{
    const a=k*PI/n,l=rad*(k%2?.46:1);return [x+l*sin(a),y+l*cos(a)]
  }),z)
}
function line(g,c,x,y,z,w,d=.015,a=0){const o=b(g,c,x,y,z,w,d,.012);o.rotation.z=a;return o}

// Equipo de colección.
function pokeballs(g){
  b(g,coal,0,-.4,0,2.85,.23,1.08,.11);
  b(g,red,0,-.43,0,2.87,.052,1.1,.02);
  for(let i=-1;i<=1;i++){
    const q=part(g,i*.94,.076,0,i*.105);q.rotation.y=-i*.19;
    hoop(q,steel,-.4,.3,.045);
    for(const d of pair){
      mesh(q,new T.SphereGeometry(.46,32,13,0,TAU,d===1?0:PI/2,PI/2),d===1?red:white)
    }
    cyl(q,ink,0,0,0,.464,.087,40);
    disk(q,ink,0,0,.447,.18,.073);
    disk(q,white,0,0,.48,.129,.043);
    r(q,steel,0,0,.503,.091,.007); disk(q,white,0,0,.505,.079,.018);
    s(q,0xff9d9b,-.16,.28,.329,.068,.033,.021).rotation.x=-.64;
  }
}
function consoleRetro(g){
  b(g,0xdadbd3,0,0,0,1.43,2.17,.45,.096);
  b(g,steel,0,0,0,1.435,2.172,.04,.017);
  b(g,0x555475,0,.435,.22,1.24,1.023,.076,.039);
  b(g,0x37412c,0,.438,.261,.926,.784,.02);
  b(g,0xa9c969,0,.438,.274,.882,.74,.013);
  const lcd=0x465629;
  for(let j=0;j<5;j++)for(let i=0;i<9;i++)if([0b001110100,0b011111110,0b111111111,0b111111111,0b001100011][j]&(1<<i))line(g,lcd,(i-4)*.062,.58-.066*j,.287,.063,.068);
  disk(g,0xa9c969,.133,.45,.299,.047,.01);
  for(let k=0;k<6;k++)line(g,lcd,.19+.04*k,.15,.286,.024,.03);
  line(g,claret,0,.882,.269,1.1,.022);disk(g,red,-.535,.51,.266,.027,.026);
  b(g,ink,-.381,-.448,.262,.461,.137,.098,.026);
  b(g,ink,-.381,-.448,.263,.137,.459,.103,.025);
  disk(g,coal,-.381,-.448,.315,.06);
  for(const d of pair){
    disk(g,steel,.37+d*.133,-.43+d*.071,.227,.154,.04);
    disk(g,0xaa1650,.37+d*.133,-.43+d*.071,.276,.11,.091);
    b(g,0x706c7b,d*.125,-.831,.245,.192,.054,.062,.025).rotation.z=.34;
  }
  for(let j=0;j<5;j++)line(g,coal,.348+j*.065,-.875+j*.024,.23,.188,.024,-1.19);
  b(g,coal,.02,.862,-.224,1.144,.43,.061,.031);
  b(g,steel,0,-.554,-.225,1.16,.762,.022,.018);
  b(g,0xdadbd3,0,-.554,-.24,1.115,.717,.024,.018);
  b(g,coal,0,-.257,-.25,.374,.096,.043,.019);
  for(let j=0;j<4;j++)b(g,steel,0,-.72+j*.09,-.256,1.05,.034,.018);
  for(const d of pair)disk(g,coal,d*.527,.349,-.223,.045,.026,9);
}
function cartridges(g){
  for(let i=-1;i<=1;i++){
    const q=part(g,.754*i,-.015*i*i,.15-.32*i*i,-.205*i);
    let col=[blue,red,leaf][i+1];
    b(q,col,0,0,0,1,1.128,.25,.048);b(q,ink,0,-.55,0,.851,.062,.139);
    for(let j=0;j<10;j++)b(q,gold,-.38+.084*j,-.578,0,.049,.021,.078);
    for(let k=0;k<3;k++)line(q,coal,0,.348+k*.066,.13,.928,.022);
    b(q,paper,0,-.025,.136,.82,.591,.027,.016);
    b(q,ink,0,-.025,.152,.76,.531,.011);
    b(q,coal,0,.116,-.125,.613,.321,.019,.011);
    for(let j=0;j<3;j++)line(q,steel,-.04+j*.035,.039+j*.072,-.139,.432-.042*j,.024);
    disk(q,steel,0,-.322,-.125,.049,.033,8);
    disk(q,col,0,-.014,.165,.227,.013,18);star(q,honey,0,-.014,.178,.167,5+i);
    for(const d of pair)line(q,white,.29*d,-.194,.184,.092);
    plate(q,ink,[[-.106,-.4],[0,-.48],[.106,-.4]],.128)
  }
}
function badges(g){
  b(g,0x6c392a,0,0,0,2.5,1.54,.28,.105);b(g,gold,0,0,.095,2.44,1.48,.132,.061);
  b(g,ink,0,0,.154,2.337,1.373,.113,.05);
  for(let i=0;i<8;i++){
    const col=[steel,sea,honey,red,leaf,0xad79e0,0xf476ac,blue][i],x=(i%4-1.5)*.563,y=(i<4?.305:-.305);
    disk(g,0x070a16,x,y,.22,.255,.046);
    disk(g,gold,x,y,.277,.214,.079,i%4+5);disk(g,col,x,y,.32,.174,.026,i%4+5);
    star(g,i===2?bronze:white,x,y,.342,.132,4+i%4);
    disk(g,col,x,y,.364,.041,.028,8);
  }
  for(const d of pair)b(g,bronze,.76*d,.755,0,.354,.081,.205,.035);
  b(g,gold,0,-.735,.132,.357,.145,.151,.038);
  const back=part(g,0,0,-.141);back.rotation.y=PI;
  r(back,gold,0,0,.016,.419,.023);star(back,gold,0,0,.017,.307,8);
  for(const d of pair)for(const e of pair)b(back,bronze,1.098*d,.611*e,.007,.283,.279,.029,.032)
}

// Marinería.
function reel(g){
  const base=part(g,0,0,0,-.19);
  b(base,coal,0,.694,0,1.555,.193,.329,.061); b(base,gold,.09,.639,0,.987,.061,.34,.02);
  h(base,teal,[[.29,.63,0],[.19,.371,0],[-.297,.17,.019],[-.4,-.21,0]],.119,12,3);
  s(base,teal,-.395,-.185,0,.537,.39,.378,22);
  disk(base,ink,-.428,-.204,.276,.36,.16);
  disk(base,gold,-.428,-.204,.361,.285,.059);
  disk(base,teal,-.428,-.204,.403,.216,.057);
  const spool=part(base,.468,-.201,0,-PI/2);
  cyl(spool,coal,0,0,0,.345,1.061);
  for(let i=0;i<9;i++)hoop(spool,i%2?0x87cfc5:0xb2e5dd,-.252+i*.061,.356,.041);
  for(const d of pair){
    cyl(spool,gold,0,d*.354,0,.455,.119);hoop(spool,bronze,d*.354,.449,.025);
  }
  h(spool,steel,[[-.477,-.45,0],[-.527,.24,0],[-.407,.61,0],[0,.722,0],[.407,.61,0],[.527,.24,0],[.477,-.45,0]],.039,10,4);
  h(base,steel,[[-.428,-.204,.402],[-.428,-.204,.61],[-.723,-.408,.662],[-.976,-.577,.651]],.067,9,3);
  s(base,wood,-.976,-.577,.81,.133,.131,.265);disk(base,honey,-.428,-.204,.671,.079,.06)
}
function compass(g){
  const back=part(g,0,0,-.159);back.rotation.y=PI;
  r(back,gold,0,0,0,.843,.039);r(back,gold,0,0,0,.666,.012);
  for(let i=0;i<8;i++)disk(back,honey,.755*cos(PI*i/4),.755*sin(PI*i/4),0,.047,.055,7);
  star(back,gold,0,0,.01,.599,8);star(back,honey,0,0,.034,.512,4);
  r(g,gold,0,1.171,0,.229,.061);cyl(g,bronze,0,1,0,.115,.212);
  disk(g,bronze,0,0,0,1,.314,52);disk(g,gold,0,0,.127,.962,.152,52);
  r(g,honey,0,0,.198,.916,.052,46);disk(g,paper,0,0,.211,.86,.075,52);
  r(g,teal,0,0,.254,.647,.016,44);
  for(let i=0;i<48;i++){
    const a=i*PI/24;
    line(g,ink,.765*sin(a),.765*cos(a),.26,i%3?.056:.133,i%3?.018:.038,PI/2-a);
  }
  star(g,teal,0,0,.26,.66,4);star(g,gold,0,0,.278,.494,8);
  const needle=part(g,0,0,.29,-.28);
  plate(needle,red,[[-.134,0],[0,.722],[.134,0]],0,.04);
  plate(needle,ink,[[-.134,0],[0,-.722],[.134,0]],0,.04);
  disk(g,bronze,0,0,.341,.114,.069);disk(g,honey,0,0,.389,.067,.034)
}
function chart(g){
  b(g,paper,0,0,0,2.073,1.569,.069,.025);
  for(const d of pair){
    const q=part(g,d*1.016,0,.113);
    cyl(q,0xe8ba71,0,0,0,.166,1.65);
    for(let j=0;j<3;j++)for(const sign of pair)hoop(q,[white,gold,paper][j],.826*sign,.139-.04*j,.018);
    for(const sign of pair)hoop(q,wood,.478*sign,.167,.032);
    line(g,bronze,0,d*.7,.04,1.76,.018);
  }
  const shapes=[[[-.88,.53],[-.46,.599],[-.48,.37],[-.175,.35],[-.314,.1],[-.62,.13],[-.87,-.046]],[[.895,-.55],[.5,-.405],[.43,-.197],[.6,-.076],[.762,-.176],[.897,.06]]];
  for(const shape of shapes)plate(g,0x87ae76,shape,.045);
  for(let j=0;j<14;j++){
    const x=j*.087-.7, y=-.043+.323*sin(4.8*x);
    line(g,wood,x,y,.068,.066,.029,Math.atan(1.55*cos(4.8*x)))
  }
  for(const d of pair)line(g,red,.519,.184,.083,.322,.082,d*.78);
  star(g,teal,.646,.483,.052,.151,4);r(g,bronze,.646,.483,.065,.104,.014);
  for(let i=0;i<3;i++)line(g,bronze,-.5,-.496-.053*i,.05,.579-.099*i,.025)
}
function ship(g){
  form(g,wood,[[-.7,.1,.04],[-.666,.81,.205],[-.57,1.132,.298],[-.287,1.347,.376],[-.229,1.357,.349],[-.225,.01,.02]],40,2,.83);
  for(const y of [-.456,-.298])form(g,gold,[[y,1.321+(y+.405)*.65,.371+(y+.405)*.29],[y+.041,1.35+(y+.405)*.65,.377+(y+.405)*.29]],36,1,.83);
  for(let i=-3;i<4;i++)for(const d of pair){
    const z=d*(.34-.011*i*i);
    disk(g,gold,i*.281,-.512,z,.089,.067);disk(g,ink,i*.281,-.512,z+d*.038,.059,.025)
  }
  for(const d of pair){
    const q=part(g,d*.44,d<0?0:-.135);
    cyl(q,wood,0,.364,0,.037,1.185,12);
    plate(q,red,[[0,.96],[.398,.83],[0,.717]],-.026,.06);
    for(let i=0;i<2;i++){
      const sail=part(q,0,.452-i*.425,.084);
      b(sail,wood,0,.2,-.04,.86,.05,.048,.01);
      const geo=new T.BoxGeometry(.763,.403,.049,12,2,1),attr=geo.attributes.position;
      for(let k=0;k<attr.count;k++)attr.setZ(k,attr.getZ(k)+.149*cos(4.11*attr.getX(k)));
      geo.computeVertexNormals();mesh(sail,geo,i?paper:white);
      if(!i)star(sail,teal,0,0,.177,.137,4);
    }
    h(g,ink,[[d*.44,.719+(d<0?0:-.135),-.042],[d*1.204,-.252,0]],.015)
  }
  b(g,bronze,0,-.731,0,1.47,.173,.613,.067);b(g,honey,0,-.724,.308,.784,.102,.019)
}

// Fotografía y música.
function camera(g){
  b(g,ink,0,0,0,2.07,1.202,.713,.12);
  b(g,silver,0,.409,0,2.094,.381,.748,.063); b(g,steel,0,-.531,0,2.063,.143,.713,.046);
  b(g,coal,-.799,-.105,.297,.416,.746,.299,.091);
  for(let j=0;j<5;j++)line(g,ink,-.811,-.354+.12*j,.444,.272,.037);
  for(const d of pair){
    cyl(g,ink,d*.755,.652,.036,.176,.147,16);
    cyl(g,silver,d*.755,.722,.036,.154,.044,16);
    r(g,steel,d*1.034,.09,0,.092,.028)
  }
  b(g,ink,.119,.569,0,.621,.395,.688,.063);b(g,steel,.119,.688,0,.58,.165,.692,.026);
  b(g,ink,.119,.57,-.359,.388,.243,.119,.045);b(g,teal,.119,.57,-.423,.304,.17,.029,.015);
  b(g,white,-.668,.417,.379,.409,.166,.058,.015);
  disk(g,red,.814,.452,.38,.074,.039);
  const lens=part(g,.113,-.074,.339);
  disk(lens,steel,0,0,.074,.542,.17);disk(lens,ink,0,0,.313,.503,.422);
  for(let j=0;j<3;j++)r(lens,j===0?claret:coal,0,0,.22+j*.096,.492,.031,42);
  r(lens,steel,0,0,.53,.397,.032);disk(lens,0x1f324c,0,0,.53,.349,.073);
  s(lens,0x15152d,0,0,.563,.26,.26,.066);s(lens,0x9bdaee,-.153,.145,.621,.092,.053,.025).rotation.z=.46;
  s(lens,0x637ec9,.083,-.115,.625,.04,.04,.017)
}
function record(g){
  const sleeve=part(g,-.473);
  b(sleeve,0x294944,0,0,0,1.84,1.84,.124,.021);
  b(sleeve,0x193235,0,0,.06,1.664,1.664,.018);
  disk(sleeve,0xffa145,0,.082,.079,.644,.011,44);
  plate(sleeve,claret,[[-.82,-.72],[-.82,-.171],[-.448,.102],[-.12,-.261],[.33,.322],[.82,-.18],[.82,-.72]],.09);
  plate(sleeve,ink,[[-.82,-.786],[-.82,-.563],[-.25,-.068],[.216,-.395],[.561,-.159],[.82,-.318],[.82,-.786]],.112);
  for(let i=-3;i<=3;i++)line(sleeve,honey,0,-.566+.05*i,.135,.722-.049*Math.abs(i),.021);
  const back=part(sleeve,0,0,-.069);back.rotation.y=PI;
  disk(back,0xffa145,0,.416,0,.293,.026);
  for(let i=0;i<7;i++)line(back,paper,0,-.04-i*.078,.012,1.014-.287*sin(2.4*i),.023);
  for(let i=0;i<11;i++)line(back,white,.397+i*.036,-.751,.013,.146,i%3?.013:.027,PI/2);
  const lp=part(g,.458,0,-.021);
  disk(lp,ink,0,0,0,.901,.045,56);
  for(let i=0;i<6;i++)r(lp,coal,0,0,.023,.423+i*.078,.01,46);
  disk(lp,0xd95c49,0,0,.026,.339,.012);disk(lp,ink,0,0,.042,.041,.015);
  for(let j=0;j<2;j++)line(lp,paper,.183,.072+j*.039,.04,.159,.015);
  disk(lp,0xd95c49,0,0,-.026,.339,.012);disk(lp,ink,0,0,-.04,.041,.015)
}
function books(g){
  [teal,claret,0x444571,0xa65737].forEach((col,i)=>{
    const q=part(g,i%2?.06:-.04,i*.356-.54,0);q.rotation.y=[-.08,.129,.035,-.124][i];
    q.scale.x=[1.07,1.01,.92,.877][i];
    for(const d of pair)b(q,col,0,d*.145,0,2,.059,1.328,.017);
    b(q,paper,0,0,0,1.942,.265,1.266,.023);b(q,col,0,0,.634,2,.337,.185,.081);
    for(const d of pair)for(let j=0;j<2;j++)b(q,gold,d*(.731+.1*j),0,.635,.04,.338,.19,.017);
    for(let j=0;j<2;j++)line(q,honey,0,.045-j*.091,.727,1.03-.19*j-.063*i,.035);
    for(const d of pair)b(q,gold,d*.546,0,.727,.077,.077,.019).rotation.z=.785;
    if(i===3){const stamp=part(q,0,.183,0);stamp.rotation.x=-PI/2; r(stamp,gold,0,0,0,.298,.022);star(stamp,honey,0,0,0,.247,8)}
  })
}
function headphones(g){
  const hoop=r(g,ink,0,.084,0,.826,.108,32,PI);hoop.scale.z=1.68;
  r(g,claret,0,.084,0,.936,.033,36,PI);
  for(const d of pair){
    b(g,steel,.825*d,.031,0,.116,.397,.241,.033);
    const ear=part(g,d*.787,-.399,0,.213*d);ear.rotation.y=-.355*d;
    b(ear,coal,.105*d,.2,0,.17,.526,.184,.05);
    const cup=part(ear);cup.rotation.y=d*PI/2;
    disk(cup,claret,0,0,0,.441,.31);
    disk(cup,ink,0,0,.151,.376,.182);disk(cup,gold,0,0,.25,.27,.057);
    disk(cup,coal,0,0,.282,.203,.035);star(cup,honey,0,0,.305,.142,4);
    disk(cup,ink,0,0,-.199,.391,.132);r(cup,0x332939,0,0,-.26,.302,.121);
  }
  h(g,coal,[[-.937,-.787,.15],[-.83,-1.04,.167],[-.375,-1.123,.201],[.079,-1.073,.183]],.027);
  b(g,ink,.171,-1.067,.18,.235,.096,.09,.037);b(g,gold,.367,-1.067,.18,.167,.047,.049)
}

// Regalos para la mansión.
function candelabra(g){
  form(g,bronze,[[-.96,.001],[-.95,.474],[-.89,.513],[-.786,.368],[-.713,.222],[-.531,.151],[-.371,.185],[-.296,.115],[.15,.069],[.247,.184],[.32,.064],[.536,.081],[.556,.009]]);
  for(const [y,rad] of [[-.889,.488],[-.782,.344],[-.52,.148],[-.383,.177],[.224,.17]])hoop(g,gold,y,rad,.036);
  for(const d of pair){
    h(g,gold,[[.028*d,-.154,.011],[.383*d,-.231,0],[.733*d,-.096,0],[.799*d,.223,0]],.068,12,5);
    h(g,bronze,[[.761*d,.04,0],[.542*d,.144,0],[.417*d,.074,0],[.485*d,-.018,0],[.55*d,.022,0]],.034,9,4);
    s(g,0x801631,.485*d,-.237,.053,.073,.099,.037)
  }
  for(let j=-1;j<2;j++){
    const q=part(g,j*.794,j?.21:.479,0);
    cyl(q,bronze,0,.086,0,.079,.204,24,.192);hoop(q,honey,.17,.196,.034);
    cyl(q,paper,0,.511,0,.099,.656,24,.087);cyl(q,ink,0,.861,0,.014,.086,9);
    for(let k=-1;k<2;k++)s(q,white,.07*k,.788-.033*k,.078-.029*k*k,.022,.078+.044*k,.027);
    hoop(q,gold,.235,.111,.03);
  }
  disk(g,gold,0,-.549,.156,.104,.067);disk(g,claret,0,-.549,.201,.076,.046,7)
}
function skull(g){
  const bone=0xffe7c4,ivory=0xfff2d7;
  form(g,bone,[[-.474,.046,.053],[-.362,.507,.515,.11],[-.264,.661,.656,.071],[-.01,.748,.737],[.332,.782,.784,-.054],[.63,.657,.693,-.101],[.811,.42,.49,-.115],[.922,.001,.001,-.136]],36,4,.906);
  b(g,bone,0,-.583,.187,.937,.478,.972,.171);
  b(g,wood,0,-.573,.627,.859,.293,.239,.123);
  for(const d of pair){
    s(g,0xe8c597,d*.334,.049,.59,.305,.302,.149);
    s(g,ink,d*.33,.026,.639,.259,.246,.145,22).rotation.z=.23*d;
    s(g,ivory,d*.541,-.254,.431,.196,.109,.233);
    for(let j=0;j<3;j++)for(const t of pair)b(g,ivory,d*(.069+j*.134),-.59+t*.073,.73-.016*j*j,.125,.137,.139,.028);
  }
  plate(g,ink,[[-.131,-.351],[-.025,-.146],[.025,-.146],[.131,-.351],[.05,-.395],[0,-.354],[-.05,-.395]],.726,.072);
  for(let i=-3;i<4;i++){
    const x=.161*i, y=.461-.014*i*i, z=.713-.015*i*i;
    disk(g,claret,x,y,z,.071,.076,8);disk(g,gold,x,y,z+.051,.034,.04)
  }
  const crown=part(g,0,.628,.61);crown.rotation.x=-.65; star(crown,gold,0,0,.013,.129,4)
}
function tome(g,c,trim){
  b(g,paper,0,0,0,1.401,1.922,.382,.051);
  for(let i=0;i<5;i++)b(g,0xc89960,.7,0,-.135+i*.069,.014,1.804,.01);
  for(const d of pair){
    b(g,c,0,0,d*.213,1.548,2.046,.086,.04);
    line(g,trim,.046,.857*d,.263,1.135,.027);
    line(g,trim,.591*d+.045,0,.263,1.714,.027,PI/2)
  }
  b(g,c,-.703,0,0,.222,2.055,.503,.094);
  for(const y of [-.753,-.603,.591,.749])b(g,trim,-.702,y,0,.236,.06,.514,.027);
  b(g,claret,-.28,-1.016,.116,.16,.236,.04,.011)
}
function gothic(g){
  tome(g,0x322039,gold);
  for(const d of pair)for(const e of pair)star(g,honey,.049+d*.53,e*.801,.28,.134,4);
  const q=part(g,.037,.101,.286);
  r(q,gold,0,0,0,.408,.034);r(q,bronze,0,0,.02,.36,.016);
  disk(q,paper,0,0,.02,.279,.017);disk(q,0x322039,.097,.081,.034,.236,.014);
  star(q,honey,.087,.084,.048,.143,4);
  for(const d of pair)line(q,gold,0,-.637+d*.057,.02,.63+.088*d,.04);
  disk(q,claret,0,.589,.017,.085,.081,7)
}
function bouquet(g){
  for(let j=0;j<6;j++){
    const a=j*TAU/5, x=j===5?0:.586*sin(a),y=j===5?.5:.519+.464*cos(a),z=j===5?.479:.034-.16*cos(a);
    h(g,0x214539,[[x*.31,-1.24,-.083],[x*.091,-.642,-.093],[x*.643,-.11,-.148],[x,y,z]],.034,7,3);
    const q=part(g,x,y,z,a);q.rotation.x=-.4-.191*cos(a);
    s(q,ink,0,0,0,.272,.272,.214);
    for(let i=0;i<10;i++){
      const k=i*2.398;
      const radius=.235-.017*i, tip=.139+.013*i;
      const points=Array.from({length:6},(_,l)=>{
        const t=l/5-.5,a=t*2.435;
        return [radius*sin(a),radius*cos(a),tip+.089*cos(t*PI)-.035*t,.023+.038*cos(t*PI),.018]
      });
      lock(q,[0x302137,0x514060,0x473259][i%3],points,[0,0,1],7,2).rotation.z=-k
    }
    s(q,0x17101f,0,0,.31,.036,.039,.042)
  }
  for(const d of pair){
    lock(g,0x215140,[[d*.156,-.549,-.135,.018],[d*.529,-.389,-.092,.139,.071],[d*.956,-.279,-.104,.002]]);
    r(g,claret,d*.161,-.64,.091,.15,.065,19).scale.y=.724;
    b(g,red,.106*d,-.924,.049,.135,.519,.036,.017).rotation.z=d*.369
  }
  b(g,claret,0,-.65,-.04,.312,.207,.296,.051);s(g,gold,0,-.649,.148,.079)
}

// Recuerdos de expedición.
function scarf(g){
  for(let j=-1;j<=1;j++){
    const q=part(g,.036*j,.285*j,0);q.rotation.y=j*.054;
    b(q,[0x91172a,0xb1273e,0xc32a3a][j+1],0,0,0,2.018,.352,1.067,.165);
    for(const d of pair)line(q,0xe45159,0,d*.073,.521,1.731,.018)
  }
  const tail=part(g,.194,0,.093,-.055);
  b(tail,claret,0,.405,.104,.756,.21,1.064,.089);
  b(tail,0xb72638,0,-.07,.511,.757,1.124,.232,.103);
  for(let j=-3;j<=3;j++){
    line(tail,0xe2454e,j*.089,-.031,.63,.882,.018,PI/2);
    h(tail,claret,[[.093*j,-.572,.532],[.097*j,-.724,.533],[.104*j-.019,-.849+.034*sin(2*j),.572]],.029,7,2)
  }
  for(const d of pair)line(tail,0x791731,0,-.469+d*.038,.625,.634,.034);
  b(g,paper,-.609,.46,.141,.31,.028,.292,.014);b(g,wood,-.609,.477,.138,.185,.01,.03)
}
function key(g){
  const pts=Array.from({length:27},(_,i)=>{
    const a=TAU*i/26;
    return [.732*sin(a),.656+.648*cos(a),-.107+.052*sin(a)*cos(a)]
  });
  h(g,wood,pts,.034,9,3);
  for(let i=1;i<26;i+=2)s(g,bronze,...pts[i],.042);
  const q=part(g,0,-.073,0,-.11);
  r(q,gold,0,.053,-.04,.102,.025).rotation.y=.985;
  r(q,bronze,0,-.212,0,.249,.073);r(q,honey,0,-.212,.039,.261,.018);
  for(const d of pair)r(q,gold,d*.177,-.229,0,.09,.031);
  cyl(q,bronze,0,-.858,0,.071,.866,18);
  for(const y of [-.493,-.596,-.989,-1.242])hoop(q,gold,y,.078,.026);
  b(q,gold,.161,-1.098,0,.284,.082,.132,.021);
  for(let j=0;j<2;j++)b(q,bronze,.136+j*.143,-1.167,0,.076,.167+j*.056,.129,.018);
  disk(q,gold,0,-.443,.011,.096,.127);disk(q,teal,0,-.441,.079,.051,.033,7)
}
function notebook(g){
  tome(g,0x774738,0xb48052);
  const q=part(g,.033,.071,.28);
  plate(q,ink,[[-.523,.571],[.523,.571],[.523,-.254],[0,-.619],[-.523,-.254]],0,.04);
  plate(q,0x57626a,[[-.476,.521],[.476,.521],[.476,-.23],[0,-.554],[-.476,-.23]],.041,.016);
  for(const d of pair){
    const c=d===1?white:0x223457;
    for(let i=0;i<6;i++){
      const y=.631-.154*i;
      plate(q,c,[[d*.426,y],[d*.426,y-.136],[d*(.055+i*.024),y-.461],[d*.028,y-.371]],.062+.007*i,.012)
    }
    line(q,silver,.134*d,-.079,.127,1.054,.048,d*.88);
  }
  b(g,0x543326,.742,-.106,0,.121,.302,.548,.044);disk(g,gold,.743,-.125,.293,.057,.045,9)
}
function bread(g){
  form(g,bronze,[[-.445,.12,.091],[-.43,.86,.562],[-.365,.91,.57],[.077,1.02,.685],[.182,1.033,.684],[.176,.941,.608],[.078,.926,.59]],32,2,.88);
  for(let k=0;k<22;k++){
    const a=k*TAU/22;
    h(g,0xb77540,[[.911*sin(a),-.393,.573*cos(a)],[.988*sin(a),-.188,.646*cos(a)],[1.032*sin(a),.136,.685*cos(a)]],.043,6,2)
  }
  for(let j=0;j<6;j++)hoop(g,j%2?gold:0xca8545,-.371+j*.102,1,j===5?.076:.049).scale.set(.908+.031*j,.582+.024*j,1);
  h(g,0xb4703e,[[-1.048,.057,-.046],[-.978,.65,-.075],[-.541,.965,-.098],[0,1.01,-.129],[.541,.965,-.098],[.978,.65,-.075],[1.048,.057,-.046]],.075,9,5);
  for(let j=-1;j<=1;j++){
    const q=part(g,.544*j,.331+.119*(1-j*j),.028,j*-.237);
    s(q,0xd9893d,0,0,0,.306,.474,.4,22);
    for(let i=-1;i<=1;i++)s(q,paper,.015,i*.166,.397-.034*i*i,.214,.038,.031).rotation.z=.244;
    for(let i=-1;i<=1;i++)s(q,honey,.089*i,.407,.151,.022,.014,.038,8)
  }
}
const repertorio={
  ash:[pokeballs,consoleRetro,cartridges,badges],
  monkey:[reel,compass,chart,ship],
  daria:[camera,record,books,headphones],
  morticia:[candelabra,skull,gothic,bouquet],
  mikasa:[scarf,key,notebook,bread]
};
export function carga2(id,i){
  const model=repertorio[id]?.[i];
  if(!model)return null;
  const g=group(null,'Encomienda '+id+' '+(i+1));
  model(g);return g
}
