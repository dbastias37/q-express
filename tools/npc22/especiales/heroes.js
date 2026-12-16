// Vestuario de los clientes invitados. El molde de la cara y los anclajes de
// brazos, tobillos y manos son los mismos que usa el resto de la sucursal.
import {group,mesh,ball,box,form,shell,ring,lock,cord,sample,tint,TAU,PI,sin,cos,smooth,sp} from '../forma.js';

const both=[-1,1], gold='#ffc23c', milk='#fff9e7', leather='#633421', seam='#b17445',
      leaf='#378338', apple='#70b643', darkLeaf='#1e5f32',
      denim='#2665b4', navy='#163558', mint='#276255', fade='#a7c9e9',
      red='#ca2536', wine='#921b27', straw='#edb04c', lemon='#ffc733';
const path=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
const bend=(g,c,x,y,z,rx,rz,t,n=38)=>{const o=ring(g,c,x,y,z,rx,t,n);o.scale.y=rz/rx;o.rotation.x=PI/2;return o};
const legs=(...sets)=>sets.flat().map(([t,w,col,ao=1,ratio=1])=>({t,w,col,ao,ratio}));
const shoulder=c=>[[-.164,.001,c,.84],[-.154,.036,c,.94],[-.126,.063,c],[-.08,.081,c],[-.02,.089,c],[.06,.087,c],[.14,.083,c]];
const topLeg=c=>[[-.09,.052,c,.59],[-.05,.075,c,.73,1.04],[.016,.086,c,.78,1.11],[.113,.104,c,.93,1.17],[.23,.098,c,1,1.16],[.35,.09,c,1,1.09]];
const forearm=c=>[[.41,.061,c,.85],[.464,.058,c],[.5,.058,c,.95],[.559,.06,c],[.63,.062,c],[.735,.057,c],[.81,.053,c],[.89,.047,c],[.99,.042,c],[1,.037,c]];
function pelvis(g,p,trouser){
  form(g,trouser,[[-.095,.022,.04],[-.065,.128,.103],[-.011,.197,.143],[.062,.203,.147],[.108,.177,.136],[.113,.001,.01]],36,2,.88);
  form(g,p.colores.skin,[[.405,.099,.089],[.47,.078,.074],[.511,.078,.071],[.56,.076,.072],[.65,.072,.067]],28,2);
}
function mitt(g,d,c,trim){
  ball(g,c,0,0,-.01,.046,.047,.061,20);
  ball(g,c,0,0,.034,.04,.059,.065,20);
  const palm=ring(g,trim,0,0,-.015,.045,.004);palm.scale.y=1.06;
  const heel=ring(g,trim,0,0,.063,.036,.0032);heel.scale.y=1.43;
  for(let i=0;i<4;i++){
    const f=g.getObjectByName('Dedo'+d+'_'+i);
    if(!f)continue;
    lock(f,c,[[0,0,.002,.0159],[.003*d,0,.018,.0168-i*.00065],[.004*d,0,.032,.0165-i*.00065],[.004*d,0,.033,.014-i*.00065]],[0,1,0],11,2)
  }
  const thumb=g.getObjectByName('Pulgar'+d);
  if(thumb)lock(thumb,c,[[0,-.007,-.01,.021],[-.009*d,.012,.003,.025],[-.014*d,.038,.025,.0215],[-.014*d,.039,.026,.019]],[1,0,0],12,3);
}
// La raíz se hunde en el cuero cabelludo. La frente queda libre para las cejas.
function crown(g,c){
  mesh(g,shell(54,16,(u,t)=>{
    const a=u*TAU,brim=1.74-.65*cos(a)-.052*cos(6*a);
    const th=(1-t)*brim+.001,k=(.84+.16*smooth(t*8))*(1+.014*sin(a*15+2*t));
    return [.223*k*sin(th)*sin(a),.017+.229*k*cos(th),-.011+.214*k*sin(th)*cos(a)]
  }),c);
}
function windswept(g,p,wide){
  const hair=p.pelo,hi=wide?'#283044':'#352635';
  crown(g,hair);
  for(const d of both){
    // Mechones que sobresalen bajo el borde de los dos sombreros.
    for(let i=0;i<4;i++){
      const z=.038-i*.057,base=.177-.007*i,tip=wide?[.28,.308,.26,.243][i]:[.237,.257,.233,.218][i];
      lock(g,i%2?hi:hair,[[base*d,.059,z,.035,.039],[(base+.019)*d,.035-i*.018,z,.054,.05],[(tip-.045)*d,.026-i*.023,z-.018,.037,.029],[tip*d,(wide?.04:.009)-i*.045,z-.043,.0005]],[d*.22,0,1],12,3);
    }
    lock(g,hair,[[.138*d,.128,.103,.041],[.172*d,.065,.091,.036],[.18*d,.018,.084,.023],[.184*d,-.041,.067,.0001]],[d*.5,0,1]);
  }
  const fringe=wide?[[.038,-.049,.014,.044],[-.015,-.121,.043,.048],[.084,.139,.033,.039],[-.128,-.163,.002,.026],[.145,.167,-.006,.027]]
    :[[0,-.048,.036,.031],[.022,.054,.018,.038],[.059,.12,.049,.037],[-.059,-.123,.042,.033],[-.109,-.145,.01,.032],[.135,.156,.005,.031]];
  fringe.forEach(([x,tip,h,r],i)=>{
    const depth=(wide?.192:.203)-.092*(tip/.18)**2;
    lock(g,i%2?hi:hair,[[x,.137,.099,r*.67,.019],[x,.096,depth-.024,r,.022],[(x+tip)*.5,.077,depth+.001,r*.73,.019],[tip,h,depth+.008,.0002]],[0,.15,1],10,3)
  });
  for(let i=-3;i<4;i++){
    const x=i*.046,z=-.206+.073*(i/3)**2;
    lock(g,i%2?hi:hair,[[x,.093,z+.046,.033],[x,-.009,z,.042,.021],[x*1.02,-.071,z+.006,.035,.028],[x*1.19,-.124-.015*cos(i*4),z+.032,.0001]],[0,0,-1],10,3);
  }
  return ()=>{}
}
function collar(g,c,d){
  lock(g,c,[[d*.149,.469,-.037,.023],[d*.128,.506,.007,.048,.024],[d*.107,.497,.07,.061,.029],[d*.093,.443,.133,.048,.019],[d*.067,.395,.168,.001]],[0,.14,1],14,3);
}
// Chaqueta abierta con el borde, los pespuntes y los botones siguiendo la misma curva.
function openJacket(g,p,trainer){
  const layer=trainer?'#143b3b':p.colores.skin,cover=trainer?denim:red,hem=trainer?navy:wine;
  const rows=[[.005,.208,.157],[.022,.224,.168],[.085,.223,.175],[.178,.214,.169],[.288,.223,.165],[.39,.238,.156],[.455,.216,.135],[.491,.157,.104],[.505,.075,.072]];
  const inner=form(g,layer,rows.map(([y,x,z])=>[y,.947*x,.932*z]),42,3,.929);
  tint(inner,(c,x,y)=>c.multiplyScalar(.91-.19*smooth((y-.414)/.082)));
  const point=(u,t,delta=0)=>{
    const [y,w,z]=sample(rows,t),open=(trainer?.32:.43)+(trainer?.087:.035)*cos(PI*t)+.26*smooth((t-.5)*2);
    const a=open+(TAU-2*open)*u;
    return [(w+delta)*sp(sin(a),.929),y,(z+delta)*sp(cos(a),.929)]
  };
  const outer=mesh(g,shell(72,36,(u,t)=>point(u,t),false),cover);
  tint(outer,(c,x,y)=>c.multiplyScalar(.94+.05*sin(38*y+.1*x)-.17*smooth((y-.403)/.1)));
  for(const d of both){
    const u=d===1?0:1;
    cord(g,hem,path(33,t=>point(u,t)),.008,8,1);
    cord(g,trainer?'#5289d1':'#ed5245',path(27,t=>point(d>0?.009:.991,t,.003)),.002,6,1);
    const stud=trainer?[.522]:d===-1?[.31,.406,.502,.6]:[];
    for(const v of stud){
      const [x,y,z]=point(d===1?.015:.985,v,.011);
      ball(g,hem,x,y,z,.022,.022,.009,16).rotation.y=.45*d;
      ball(g,gold,x,y,z+.007,.017,.017,.009,16).rotation.y=.45*d;
      ball(g,'#fff3ad',x-.004,y+.005,z+.015,.005,.005,.002,8)
    }
  }
  cord(g,hem,path(56,u=>point(u,.115,.002)),.003,6,1);
  cord(g,cover,path(51,u=>point(u,0)),.006,7,1);
  if(trainer)mesh(g,shell(68,6,(u,t)=>point(u,t*.148,.005),false),gold);
  cord(g,hem,path(26,t=>point(.32+.36*t,.57-.04*sin(t*PI),.002)),.002,6,1);
}
function soles(g,c,top,dark,light){
  const size=1.065;
  const warp=(x,y,z)=>[size*x*(.97+.05*sin((z+.049)*19)),y+Math.max(0,z-.117)**2*2.74,size*z];
  for(const [color,prof] of [
    [dark,[[-.096,.001,.001,.049],[-.096,.07,.133,.049],[-.089,.081,.148,.05],[-.083,.082,.149,.05]]],
    [light,[[-.084,.082,.15,.05],[-.078,.084,.151,.05],[-.061,.083,.15,.05],[-.056,.077,.147,.049]]],
    [c,[[-.062,.081,.148,.049],[-.033,.08,.145,.048],[-.008,.075,.112,.019],[.025,.071,.09,0],[.047,.07,.08,-.006],[.051,.062,.076,-.006]]],
    [top,[[.025,.071,.084,-.006],[.042,.071,.082,-.006],[.05,.069,.078,-.006],[.053,.047,.055,0]]]
  ])form(g,color,prof,32,2,.8,warp);
  for(let i=0;i<6;i++)box(g,dark,0,-.095,-.052+.036*i,.13,.003,.012)
}

const link={
  base:19,skin:'#f5ba87',hair:'#eaa036',width:.97,height:.995,
  head(g,p){
    const hair=p.pelo;
    crown(g,'#cc7a20');
    // Gorro cosido con punta caída, unido a la coronilla.
    const cap=group(g,'Gorro de viaje',0,.142,-.029);
    cap.rotation.x=-.054;cap.position.y=.157;
    const top=form(cap,leaf,[[-.064,.209,.201],[-.034,.23,.214],[.01,.233,.215],[.068,.212,.203,-.017],[.117,.167,.155,-.046],[.149,.101,.102,-.07],[.161,.001,.001,-.102]],44,3,1,
      (x,y,z,a,t)=>[x,y+.004*sin(5*a+t),z]);
    tint(top,(c,x,y)=>c.multiplyScalar(.91+.7*y));
    bend(cap,darkLeaf,0,-.024,-.002,.228,.211,.012);
    bend(cap,'#84b348',0,-.012,-.003,.233,.217,.0035);
    const tail=group(g,'Punta del gorro',0,.176,-.123);
    lock(tail,'#337731',[[0,.003,.036,.139,.118],[.019,.001,-.046,.155,.119],[.061,-.054,-.132,.138,.103],[.101,-.147,-.161,.111,.079],[.092,-.241,-.183,.064,.055],[.118,-.31,-.179,.025,.023],[.151,-.333,-.159,.0001]],[0,1,0],28,4);
    cord(tail,'#64a641',[[.031,.117,-.078],[.072,.043,-.194],[.099,-.084,-.227],[.105,-.17,-.246],[.092,-.238,-.237],[.124,-.306,-.198]],.0035,7,3);
    for(const d of both){
      // Las orejas del cliente permanecen debajo de las patillas.
      ring(g,'#1b99c7',d*.206,-.081,.021,.018,.0045,20).rotation.y=.39*d;
      for(let i=0;i<3;i++){
        lock(g,i%2?hair:'#cc7e23',[[.133*d,.135,-.048,.057],[.176*d,.073-i*.033,-.052-i*.021,.057,.043],[.201*d,.033-i*.058,-.071-i*.025,.033,.037],[(.265-.01*i)*d,.02-i*.065,-.107,.0001]],[.32*d,0,1],12,3)
      }
      lock(g,hair,[[.135*d,.147,.112,.043],[.172*d,.093,.106,.044],[.182*d,.014,.092,.032,.035],[.182*d,-.075,.082,.022],[.169*d,-.135,.091,.0002]],[d*.58,.04,1],14,4);
      lock(g,'#ffcb59',[[.147*d,.129,.129,.004],[.176*d,.061,.141,.007],[.187*d,-.037,.112,.005],[.174*d,-.104,.104,.0001]],[0,0,1],7,3)
    }
    ball(g,'#dd8e25',0,.126,.105,.198,.084,.091,30);
    // Capa larga de flequillo con mechones dorados superpuestos.
    for(const [i,[x,x2,y,z,w]] of [[.106,.207,.029,.095,.058],[.084,.127,.033,.159,.051],[-.036,-.222,.04,.084,.075],[.004,-.145,.011,.157,.074],[.07,-.05,.036,.198,.075],[.039,.051,.072,.189,.048]].entries()){
      const m=.68*x+.32*x2;
      lock(g,[hair,'#ffbd44',hair,'#f6ad31',hair,'#ffbf46'][i],
        [[x,.184,.086,.021],[x,.161,.139,w,.05],[m,.122,z+.007,w*.79,.035],[.35*m+.65*x2,.076,z+.011,w*.42,.02],[x2,y,z,.0001]],[0,.35,1],16,4)
    }
    lock(g,'#ffd05b',[[.067,.172,.179,.001],[.06,.136,.232,.005],[.024,.106,.241,.004],[-.019,.067,.221,.0001]]);
    lock(g,'#ffcb4b',[[-.026,.154,.19,.001],[-.072,.113,.202,.006],[-.108,.077,.195,.0035],[-.128,.05,.177,.0002]]);
    return phase=>{tail.rotation.z=.059*sin(phase*4);tail.rotation.x=.024*cos(phase*5)}
  },
  body(g,p){
    pelvis(g,p,'#e5ac4a');
    const tunic=group(g,'Túnica');
    const shirt=form(tunic,leaf,[[-.15,.166,.13],[-.146,.234,.178],[-.126,.257,.196],[-.043,.249,.193],[.083,.216,.168],[.119,.208,.164],[.172,.221,.17],[.273,.219,.159],[.39,.241,.153],[.448,.232,.14],[.49,.168,.109],[.503,.076,.073]],52,3,.957,
      (x,y,z,a,t)=>[x+.005*cos(11*a+4*t),y+.004*cos(4*a),z+.004*sin(12*a+2*t)]);
    tint(shirt,(c,x,y,z)=>c.multiplyScalar(.96+.044*sin(70*x+6*y)-.17*smooth((y-.385)/.125)));
    form(tunic,'#c5c1a3',[[-.164,.211,.164],[-.163,.26,.208],[-.158,.265,.213],[-.143,.264,.212],[-.141,.254,.199]],52,2,.955);
    form(tunic,darkLeaf,[[-.142,.27,.211],[-.137,.274,.214],[-.121,.269,.212],[-.12,.265,.206]],52,2,.955);
    bend(tunic,'#90be56',0,-.126,0,.274,.218,.0036);
    form(g,milk,[[.468,.077,.078],[.483,.121,.113],[.501,.135,.12],[.514,.113,.093],[.531,.092,.079],[.53,.064,.059]],36,3);
    bend(g,'#e0dacc',0,.502,0,.135,.12,.0032);
    mesh(g,shell(20,10,(u,t)=>{
      const [y,r,z]=sample([[.371,.001,.162],[.414,.046,.161],[.471,.103,.138],[.49,.111,.116],[.504,.105,.107]],t);
      return [(2*u-1)*r,y,z+.007-.028*t*(2*u-1)**2]
    },false),milk);
    for(const d of both){
      lock(g,darkLeaf,[[d*.148,.481,.018,.012],[d*.124,.48,.107,.021,.014],[d*.056,.42,.162,.011],[0,.372,.166,.009]],[0,0,1]);
      cord(g,apple,[[d*.16,.477,.057],[d*.114,.472,.131],[d*.057,.404,.16],[0,.357,.167]],.004);
    }
    // Correa de cuero con pespunte, hebilla, remaches y funda en el costado.
    const belt=group(g,'Cinturón',0,.092,0);belt.rotation.z=-.041;
    form(belt,leather,[[-.043,.213,.164],[-.041,.23,.177],[.039,.228,.176],[.042,.211,.159]],44,2,.947);
    for(const y of [-.032,.032])bend(belt,seam,0,y,0,.232,.18,.0026);
    for(const d of both){
      box(belt,'#e5d099',.054*d,0,.19,.013,.088,.014,.005);
      box(belt,'#e5d099',0,.041*d,.19,.106,.013,.014,.005);
      box(belt,'#472826',.125*d,0,.157,.025,.091,.018,.006).rotation.y=.5*d;
    }
    box(belt,'#f2d895',-.029,0,.197,.063,.009,.01,.003);
    const bag=group(belt,'Bolsa',.18,-.039,-.132);bag.rotation.y=2.31;
    box(bag,'#7d4023',0,0,0,.135,.129,.075,.023);
    box(bag,'#95542e',0,.028,.034,.14,.073,.031,.014);
    ball(bag,gold,0,.007,.05,.012,.012,.006);
    const sling=[[-.159,.462,-.103,.035,.012],[-.156,.492,-.031,.037,.014],[-.143,.492,.063,.037,.013],[-.114,.446,.131,.035,.012],[-.067,.358,.161,.034,.012],[.044,.289,.171,.033,.012],[.14,.232,.139,.033,.012],[.203,.177,.082,.031,.012],[.219,.121,-.01,.032,.012]];
    lock(g,'#6b3420',sling,[0,-.8,1],14,4);
    lock(g,'#552a1b',[[-.156,.466,-.089,.034,.012],[-.111,.407,-.143,.035,.012],[.015,.301,-.168,.034,.012],[.171,.187,-.13,.034,.012],[.217,.126,-.017,.03,.01]],[0,0,-1],12,3);
    lock(g,leather,[[-.066,.354,.158,.026,.01],[-.119,.29,.15,.026,.01],[-.185,.214,.107,.025,.01],[-.221,.141,.029,.022,.009],[-.225,.116,.016,.022,.009]],[0,0,1]);
    ball(g,'#522615',-.066,.351,.172,.047,.045,.014);
    ball(g,'#ffcf78',-.066,.351,.188,.016,.016,.008);
  },
  animate({torso,walk,phi}){
    // La tela sale con la rodilla y vuelve a caer bajo su propio peso.
    const tunic=torso.getObjectByName('Túnica');
    const geom=tunic.children[0].geometry, pos=geom.attributes.position;
    if(!tunic.home)tunic.home=pos.array.slice();
    const src=tunic.home;
    const lead=.5+.5*cos(phi+.63);
    for(let i=0;i<src.length;i+=3)if(src[i+1]<.062){
      const x=src[i],y=src[i+1],z=src[i+2];
      const right=smooth(.5+x/.147), sideLift=lead*right+(1-lead)*(1-right);
      const f=walk*smooth((.062-y)/.227),push=.137*sideLift*f;
      pos.array[i]=x*(1+.082*f);
      pos.array[i+2]=z+smooth(z/.108)*(push+.016*f)-smooth(-z/.112)*.014*f;
      pos.array[i+1]=y+.149*push*smooth(z/.118)
    }
    pos.needsUpdate=true;
    geom.computeVertexNormals()
  },
  limb(arm,d,p){
    return arm?legs(shoulder(leaf),[[.228,.081,leaf],[.305,.084,leaf],[.321,.085,darkLeaf],[.349,.084,darkLeaf],[.353,.082,'#bdbea0'],[.377,.082,'#dfd9bf'],[.381,.064,milk,.82],[.465,.064,milk],[.5,.062,milk,.87],[.53,.065,milk],[.581,.065,milk],[.584,.073,navy],[.596,.075,'#bfc2b0'],[.615,.074,'#bfc2b0'],[.618,.072,navy],[.682,.071,'#253765'],[.811,.062,'#273463'],[.871,.057,navy],[.876,.057,'#b3b495'],[.89,.058,'#b3b495'],[.895,.057,leather],[.946,.051,leather],[.951,.053,seam],[.966,.053,seam],[.967,.049,leather],[1,.041,leather]]) :
      legs(topLeg('#efb452'),[[.405,.088,'#f0b452'],[.445,.081,'#f0b452',.87],[.475,.085,'#f0b452'],[.5,.082,'#e6a948'],[.526,.076,'#e6a948',.93],[.536,.092,'#743d27'],[.55,.095,'#7e4025'],[.616,.092,'#854828'],[.621,.092,seam],[.632,.091,seam],[.636,.081,leather],[.722,.081,leather],[.83,.071,leather],[.883,.072,leather],[.905,.068,leather,.85],[.922,.07,leather],[1,.059,leather]])
  },
  hands(g,d){mitt(g,d,leather,seam)},
  shoe(g,d){
    soles(g,leather,'#743c24','#3f251c','#8c4c2b');
    bend(g,'#512718',0,.013,-.008,.08,.091,.012);
    box(g,'#d0a05c',.077*d,.018,.043,.017,.046,.048,.008).rotation.y=-.5*d;
    box(g,'#663419',.081*d,.018,.048,.017,.026,.033,.004).rotation.y=-.5*d;
    cord(g,seam,[[-.073,-.031,.135],[-.044,-.016,.119],[0,-.009,.118],[.044,-.016,.119],[.073,-.031,.135]],.003)
  }
};

const ash={
  base:1,skin:'#f2ae79',hair:'#151928',width:.937,height:.94,
  head(g,p){
    windswept(g,p,true);
    const cap=group(g,'Gorra bicolor',0,.086,-.009);
    cap.rotation.x=-.046;
    const rows=[[-.015,.227,.215],[-.009,.234,.22],[.068,.234,.22],[.13,.213,.207],[.174,.168,.176],[.199,.096,.108],[.205,.001,.001]];
    const point=(a,t,pad=0)=>{
      const [y,w,d]=sample(rows,t);
      return [(w+pad)*sin(a),y+.008*cos(a),(d+pad)*cos(a)]
    };
    form(cap,'#df2730',rows,52,3,1,(x,y,z,a)=>[x,y+.008*cos(a),z]);
    mesh(cap,shell(36,24,(u,t)=>point((2*u-1)*1.03,t,.002),false),milk);
    for(const a of [-2,-1.03,0,1.03,2,PI]){
      cord(cap,a===0?'#e9dcce':wine,path(20,t=>point(a,t,.0023)),.0021,6,1);
      if(Math.abs(a)===2){
        const [x,y,z]=point(a,.57,.002);
        ring(cap,wine,x,y,z,.009,.0034,14).rotation.set(-.42,a,0,'YXZ')
      }
    }
    ball(cap,wine,0,.208,0,.026,.016,.026,18);
    bend(cap,wine,0,-.01,0,.231,.217,.006);
    // Curvatura transversal y cara inferior independiente de la visera.
    const visor=(u,t,h)=>{
      const a=(u-.5)*2.29;
      return [(.229+.03*t)*sin(a),.007-.037*sin(a)**2-.015*t+h,(.192+.151*t)*cos(a)]
    };
    mesh(cap,shell(40,9,(u,t)=>visor(u,t,-.01),false),'#aa2130');
    mesh(cap,shell(40,9,(u,t)=>visor(1-u,t,0),false),'#f03c36');
    cord(cap,'#d52330',path(35,u=>visor(u,1,-.005)),.006,8,1);
    cord(cap,'#ff6552',path(34,u=>visor(u,.89,.001)),.0017,6,1);
    // Insignia bordada con extremos redondeados.
    const emblem=[[.048,.141,.21],[-.006,.142,.216],[-.032,.135,.216],[-.056,.096,.22],[-.07,.047,.215],[.004,.047,.226],[.063,.047,.216]];
    cord(cap,'#2b7546',emblem,.011,10,4);
    for(const i of [0,6])ball(cap,'#2b7546',...emblem[i],.011);
    return ()=>{}
  },
  body(g,p){
    pelvis(g,p,fade);
    form(g,'#86513d',[[-.008,.197,.152],[-.006,.213,.16],[.045,.214,.159],[.051,.18,.133]],38,2,.947);
    box(g,'#c5ced1',0,.013,.166,.081,.051,.015,.007);
    box(g,'#88929d',0,.013,.176,.035,.026,.007,.005);
    // La pretina asoma bajo la polera verde.
    const vest=group(g,'Chaleco',0,.038,0);vest.scale.y=.927;
    openJacket(vest,p,true);
    bend(g,'#255449',0,.493,.005,.097,.096,.011).rotation.x=1.41;
    form(g,'#d8e5ef',[[.461,.111,.094],[.509,.156,.114,-.025],[.536,.154,.108,-.032],[.543,.078,.07]],32,2);
    for(const d of both){
      collar(g,'#effaff',d);
      cord(g,'#cee0ed',[[.163*d,.505,.031],[.112*d,.481,.133],[.065*d,.406,.173]],.0038);
      const pocket=group(g,'Bolsillo de chaleco',.156*d,.135,.126);pocket.rotation.y=.676*d;
      box(pocket,'#174885',0,0,0,.094,.113,.022,.006);
      box(pocket,'#296ec0',0,0,.009,.086,.108,.02,.005);
      box(pocket,gold,0,.047,.021,.091,.027,.011,.003);
      cord(pocket,'#659dd1',[[-.036,.024,.02],[-.036,-.044,.02],[0,-.046,.02],[.036,-.044,.02],[.036,.024,.02]],.0016,5,1)
    }
  },
  limb(arm,d,p){
    const skin=p.colores.skin;
    return arm?legs(shoulder(milk),[[.222,.086,milk],[.291,.09,milk],[.318,.092,'#dfe8e1'],[.331,.091,milk],[.346,.092,milk],[.35,.069,'#dedacc'],[.352,.061,skin,.73]],forearm(skin).slice(0,7),[[.848,.049,skin],[.85,.057,'#88b953'],[.864,.065,'#abd864'],[.936,.063,'#b4dc6d'],[.942,.06,'#85b057'],[.944,.049,mint],[.99,.047,mint],[1,.041,mint]]):
      legs(topLeg(fade),[[.403,.087,fade],[.456,.089,fade],[.485,.087,fade,.92],[.52,.091,fade],[.584,.091,fade],[.714,.092,fade],[.783,.088,fade,.94],[.828,.09,fade],[.858,.086,fade,.8],[.861,.092,'#dceff6'],[.87,.094,'#eaf9fa'],[.934,.093,'#eaf9fa'],[.942,.09,'#c3d9e8'],[.945,.063,'#bed4de'],[.95,.054,milk],[1,.051,milk]])
  },
  hands(g,d){mitt(g,d,mint,'#98c759')},
  shoe(g,d){
    soles(g,'#344055',milk,'#283341','#f2f6ef');
    ball(g,'#f6fff6',0,-.039,.154,.08,.029,.063,24);
    for(const s of both){
      lock(g,'#f4fcf7',[[s*.071,.017,-.057,.003],[s*.078,.012,.002,.013,.005],[s*.08,-.018,.037,.018,.006],[s*.086,-.035,.111,.002]],[s,0,0],10,3);
      box(g,'#bccfcf',s*.087,-.071,.013,.003,.005,.106,.001)
    }
    for(let j=0;j<3;j++){
      const y=.032-j*.014,z=.079+j*.018;
      cord(g,'#e8f2e9',[[-.043,y-.008,z],[0,y,z+.006],[.043,y-.008,z]],.005,7,3)
    }
    box(g,'#33415b',0,.016,-.094,.04,.052,.016,.005)
  }
};

const monkey={
  base:3,skin:'#e9a66d',hair:'#201a21',width:.975,height:.987,
  head(g,p){
    windswept(g,p,false);
    const hat=group(g,'Sombrero de paja',0,.086,-.018);hat.rotation.set(-.145,.01,.045);
    const weave=(o,w)=>tint(o,(c,x,y,z)=>c.multiplyScalar(.978+.052*sin(x*284+z*123)+.073*cos(y*w)));
    const crownProfile=[[0,.231,.222],[.026,.24,.225],[.088,.24,.218],[.149,.219,.198],[.204,.175,.168],[.237,.108,.102],[.25,.047,.045],[.252,.001,.001]];
    weave(form(hat,straw,crownProfile,72,5,.984),420);
    const brim=[[.009,.213,.192],[-.003,.267,.25],[-.039,.332,.301],[-.058,.368,.336],[-.054,.376,.344],[-.043,.374,.343],[-.03,.36,.33],[.017,.266,.246],[.025,.216,.209]];
    function wave(a){return .006*cos(3*a)+.004*sin(5*a+.37)+.0025*sin(31*a)}
    weave(form(hat,'#f4be5d',brim,112,2,1,(x,y,z,a)=>[x,y+wave(a),z]),304);
    const edge=(a,r=.376,h=-.048)=>[r*sin(a),h+wave(a),r*.916*cos(a)];
    cord(hat,'#c97a29',path(124,u=>edge(TAU*u)),.007,7,1);
    cord(hat,'#f2ba4e',path(123,u=>edge(TAU*u,.38,-.044)),.0034,6,1);
    // Puntos alternos y huellas concéntricas del tejido en la copa y en el ala.
    for(let i=0;i<62;i++){
      const a=i*TAU/62;
      cord(hat,i%3===0?'#a46629':'#e39b37',[edge(a,.366,-.036),edge(a+.032,.38,-.044),edge(a+.052,.377,-.055)],.0024,5,1);
      if(i%2===0)cord(hat,'#cd8a3d',[edge(a+.041,.338,-.014),edge(a+.014,.32,-.005)],.0025,5,1)
    }
    const capPoint=(a,t)=>{
      const [y,w,z]=sample(crownProfile,t);
      return [(w+.003)*sp(sin(a),.984),y,(z+.003)*sp(cos(a),.984)]
    };
    for(let j=0;j<3;j++){
      const t=.382+j*.136;
      for(let i=0;i<22;i++){
        const a=i*TAU/22+.117*j,v=t+.022*sin(i*8.21+j);
        cord(hat,i%3!==0?'#bc742d':'#ffda7d',[capPoint(a,v),capPoint(a+.029,v+.028),capPoint(a+.042,v+.046)],.0025,6,1)
      }
    }
    form(hat,'#dc2936',[[.008,.233,.222],[.017,.244,.231],[.079,.246,.226],[.085,.232,.211]],50,2,.974);
    bend(hat,'#951f30',0,.022,0,.245,.232,.0048);
    bend(hat,'#fb594b',0,.076,0,.245,.226,.003);
    return ()=>{}
  },
  body(g,p){
    pelvis(g,p,'#385caf');
    openJacket(g,p,false);
    // Puntadas cruzadas sobre la camiseta color piel.
    for(const d of both){
      lock(g,'#bd6640',[[.116*d,.399,.124,.0002],[.069*d,.359,.149,.008],[0,.306,.158,.012],[-.06*d,.258,.15,.009],[-.089*d,.224,.148,.0005]],[0,0,1],10,3);
      for(const k of [-1,1]){
        const x=.048*d*k,y=.305+.043*k;
        cord(g,'#d8855b',[[x-.012*d,y+.01,.155],[x+.009*d,y-.01,.157]],.003,6,1);
      }
    }
    const sash=group(g,'Faja',0,.052,0);sash.rotation.z=-.065;
    const knot=group(sash,'Nudo',.146,.009,.147);knot.rotation.y=.486;
    for(let i=0;i<3;i++){
      const fold=group(sash,'Pliegue'+i,0,.033*(i-1),0);
      fold.rotation.z=.036*sin(i*5);
      form(fold,[straw,'#ffcf33',lemon][i],[[-.033,.204,.157],[-.025,.228,.188],[-.005,.233,.193],[.017,.227,.188],[.024,.208,.167]],40,2,.924,(x,y,z,a)=>[x,y+.009*cos(3*a+i),z]);
    }
    lock(knot,'#dfa021',[[0,0,0,.042,.023],[.002,-.076,.028,.052,.019],[.033,-.193,.051,.053,.02],[.056,-.292,.054,.04,.016],[.039,-.309,.058,.013,.005]],[0,0,1],14,3);
    lock(knot,'#ffce30',[[0,.02,.018,.043,.022],[-.022,-.085,.066,.056,.024],[-.021,-.18,.085,.054,.022],[-.03,-.309,.083,.063,.018],[-.02,-.346,.085,.046,.014],[0,-.361,.077,.001]],[0,0,1],16,4);
    cord(knot,'#ffe27a',[[0,.016,.053],[-.03,-.088,.09],[-.035,-.206,.106],[-.055,-.322,.098]],.004);
    ball(knot,lemon,0,0,.036,.066,.059,.051,20);
    cord(knot,'#dd9520',[[-.025,.051,.058],[.005,.015,.087],[.029,-.039,.067]],.005);

  },
  limb(arm,d,p){
    const skin=p.colores.skin,blue='#385caf';
    return arm?legs(shoulder(red),[[.227,.08,red],[.336,.079,red],[.4,.086,red],[.452,.084,red,.92],[.49,.082,red],[.54,.089,red],[.57,.09,'#d73331'],[.626,.094,red],[.661,.102,'#d73435'],[.671,.104,wine],[.676,.101,'#a51822'],[.678,.059,wine,.7],[.681,.057,skin,.83]],forearm(skin).slice(5)):
      legs(topLeg(blue),[[.392,.091,blue],[.447,.095,blue],[.483,.091,blue,.93],[.512,.092,blue],[.554,.095,blue],[.585,.093,'#284896'],[.588,.093,milk,.86],[.602,.102,milk],[.62,.103,milk],[.638,.099,milk,.93],[.644,.104,milk],[.664,.102,milk],[.67,.093,'#f2e8d9'],[.67,.066,'#e6d6c3'],[.673,.065,skin,.84],[.721,.064,skin],[.812,.06,skin],[.915,.049,skin],[1,.048,skin]])
  },
  animate({torso,walk,phi,time}){
    const knot=torso.getObjectByName('Nudo');
    knot.rotation.x=-.52*walk*(.47+.53*cos(phi+.47))-.024*sin(time*3);
    knot.rotation.z=.09*walk*sin(phi)-.016*sin(time*2.5)
  },
  shoe(g,d,p){
    const skin=p.colores.skin;
    form(g,'#85532c',[[-.096,.002,.002,.051],[-.096,.071,.138,.056],[-.091,.085,.153,.055],[-.074,.088,.153,.055],[-.064,.084,.153,.055],[-.062,.003,.002,.056]],32,2,.78);
    form(g,'#e69d3e',[[-.085,.088,.155,.055],[-.077,.09,.156,.055],[-.063,.089,.155,.055],[-.057,.079,.143,.055],[-.057,.003,.002,.055]],32,2,.78);
    form(g,skin,[[-.06,.066,.125,.046],[-.045,.07,.128,.045],[-.024,.071,.112,.036],[.004,.058,.081,.011],[.03,.049,.064,.008],[.043,.035,.04,.009]],26,2,.8);
    for(let i=0;i<5;i++){
      const x=(-.049+.026*i)*d;
      ball(g,skin,x,-.041,.164-.006*i,.017-.001*i,.017-.001*i,.036-.002*i,11);
    }
    for(const s of both){
      lock(g,'#47251e',[[s*.081,-.067,.007,.01],[s*.069,-.009,.048,.016,.011],[s*.04-.013*d,.004,.087,.017,.012],[-.025*d,-.014,.129,.015,.011],[-.025*d,-.044,.138,.008]],[0,1,0],10,4)
    }
    ball(g,'#7b4424',-.025*d,-.011,.131,.014,.012,.014)
  }
};

export const heroes={link,ash,monkey};
