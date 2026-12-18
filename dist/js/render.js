/* WebGL 2/1. Camera projection, geometry bindings and visibility use Q-bits.
   A draw contains one spatial cell of static faces or one articulated leaf. */
QX.pintor=function(canvas,scene,assets){
 const {gl:g,version}=QBitsGraphics.context(canvas);
 const map=QX.empaquetar(scene,assets.meta.density),ok=!!assets.luz&&map.hash===assets.meta.hash&&assets.luz.height===map.h;
 if(!ok)console.warn('Geometría modificada. Ejecuta tools/bake.sh para actualizar el mapa de luz.');
 const layer=assets.acabados;
 const calidad=version===2&&!assets.cine&&ok&&layer?.hash===map.hash&&layer.solar.width===4096&&
   layer.solar.height===map.h&&g.getParameter(g.MAX_TEXTURE_SIZE)>=4096&&!!QX.superficies21;
 const batches=QX.lotes(scene,assets,map,calidad);
 if(!g)return QX.raster(canvas,scene,assets,batches,ok);
 const gradients=version===1&&g.getExtension('OES_standard_derivatives')&&g.getExtension('EXT_shader_texture_lod');
 const estudio=QX.figuras22?.estudio;
 const trama=!!estudio&&g.getParameter(g.MAX_TEXTURE_IMAGE_UNITS)>=14;
 const relieve=version===2||!!gradients;
 const frustum=QBitsCulling.createFrustum(),prog=g.createProgram();
 function compile(kind,src){
   // WebGL 2 solo expone las derivadas en GLSL ES 3.00.
   if(version===2)src='#version 300 es\n'+(kind===g.VERTEX_SHADER?
     '#define attribute in\n#define varying out\n':
     '#define varying in\n#define texture2D texture\nout highp vec4 qColor;\n#define gl_FragColor qColor\n')+src;
   let s=g.createShader(kind);g.shaderSource(s,src);g.compileShader(s);
   if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(s));g.attachShader(prog,s)
 }
 compile(g.VERTEX_SHADER,`
 attribute vec3 pos,normal;
 attribute vec4 tint,tex;
 uniform vec3 uCamera;
 uniform vec2 uLook,shift;
 uniform float uAspect,uFocal;
 uniform vec4 pose;
 uniform float lift;
 uniform vec4 toyPose;
 uniform vec2 fold;
 varying vec3 n,p,local;
 varying vec4 tc,tone;
 varying float depth;
 vec3 spin(vec3 v){v.yz=mat2(fold.x,fold.y,-fold.y,fold.x)*v.yz;return vec3(pose.z*v.x+pose.w*v.z,v.y,pose.z*v.z-pose.w*v.x);}
 void main(){
   float sy=sin(uLook.x),cy=cos(uLook.x),sp=sin(uLook.y),cp=cos(uLook.y);
   vec3 right=vec3(cy,0.,-sy),up=vec3(sy*sp,cp,cy*sp),forward=vec3(-sy*cp,sp,-cy*cp);
   local=pos;
   vec3 pos1=pos,nn=normal;
   if(toyPose.y>0.){
     float k=toyPose.y;
     float u=pos.y*57.,g=exp(-u*u),a=1.+k*(.196-.676*g);
     float h=1.+.36*k,b=1.+k*(.195-.306*g);
     pos1*=vec3(a,h,b);
     nn.y=(nn.y-k*114.*u*g*(.676*pos.x*nn.x/a+.306*pos.z*nn.z/b))/h;
     nn.x/=a;nn.z/=b;
   }
   float sn=sin(toyPose.x),cs=cos(toyPose.x);
   pos1.xy=mat2(cs,sn,-sn,cs)*pos1.xy;nn.xy=mat2(cs,sn,-sn,cs)*nn.xy;
   p=spin(pos1*toyPose.z)+vec3(pose.x,lift,pose.y);n=spin(nn);
   vec3 relative=p-uCamera;
   depth=dot(relative,forward);
   float nearClip=.04,farClip=60.;
   gl_Position=vec4(dot(relative,right)*uFocal/uAspect,dot(relative,up)*uFocal,
      (farClip+nearClip)/(farClip-nearClip)*depth-2.*farClip*nearClip/(farClip-nearClip),depth);
   // La serigrafía y las etiquetas quedan a fracciones de mm de su soporte.
   // Dos unidades de profundidad de margen en 24 bits, sin atravesar el muro.
   if((tint.w>=14.&&tint.w<=23.)||tint.w==33.)
     gl_Position.z-=min(2.4e-7*max(depth,0.),.00048/max(depth,.04));
   gl_Position.xy+=shift*depth;tc=tex;tone=tint;
 }`);
 compile(g.FRAGMENT_SHADER,(gradients?`#extension GL_OES_standard_derivatives : enable
#extension GL_EXT_shader_texture_lod : enable
#define LIMIT_SHEETS
`:'')+`
 precision highp float;
 vec4 sheetColor(sampler2D sheet,vec2 uv,float pixels){
   #ifdef LIMIT_SHEETS
     // WebGL 1 sin TEXTURE_MAX_LEVEL. Acotar el muestreo a un solo rótulo.
     vec2 dx=dFdx(uv),dy=dFdy(uv);
     float scale=min(1.,(pixels/2048.)/max(1.e-8,max(length(dx),length(dy))));
     return texture2DGradEXT(sheet,uv,dx*scale,dy*scale);
   #else
     return texture2D(sheet,uv);
   #endif
 }
 varying vec3 n,p,local;
 varying vec4 tc,tone;
 varying float depth;
 uniform vec3 uCamera;
 uniform sampler2D atlas,wood,kraft,metal,concrete,lum,info;
 uniform float baked;
 uniform vec3 turno;
 uniform float failure,cabinet;
 uniform sampler2D retail;
 uniform vec4 fluid, bottle, toyPose;
 uniform vec4 pose;
 uniform vec2 fold;
 vec3 invSpin(vec3 a){
   vec3 v=vec3(a.x*pose.z-a.z*pose.w,a.y,a.x*pose.w+a.z*pose.z);
   v.yz=mat2(fold.x,-fold.y,fold.y,fold.x)*v.yz;return v;
 }
 float linearBar(float x,float period,float size,float edge){
   return 1.-smoothstep(size,size+edge,abs(fract(x/period+.5)-.5)*period);
 }
 vec3 softclip(vec3 k){
   vec3 b=max(k-.86,0.);
   return min(k,.86)+.14*b/(b+.14);
 }
 ${estudio?estudio.fragment(trama,relieve):'vec3 qeLight(vec3 c,vec3 N,vec3 V,vec3 p,vec3 uv,float k,float t){return c;}'}
 void material(){
   float id=tone.w;
   vec3 N=normalize(n),V=normalize(uCamera-p),R=reflect(-V,N);
   float f=pow(clamp(1.-dot(V,N),0.,1.),4.);
   vec3 base=tone.rgb;
   vec2 uv=tc.xy;
   float gloss=.007;
   // En la malla articulada se reserva tc.w <= -2. Los atlas siguen usando sus UV originales.
   if(id>5.5&&id<6.5&&tc.w< -1.5){
     gl_FragColor=vec4(qeLight(base,N,V,p,tc.xyz,-tc.w-2.,turno.y),1.);
     return;
   }
   // La sombra de cada personaje ya está en el plano del suelo (XZ).
   if(id>39.5){gl_FragColor=vec4(.035,.083,.10,.45*.74*(1.-smoothstep(.03,.5,length(local.xz/vec2(1.08,.82)))));return;}
   if(id>20.5){
     if(id>32.5){
       if(id<33.5){gl_FragColor=vec4(sheetColor(retail,uv,4.).rgb*(.94+.06*N.y),1.);return;}
       float v=max(0.,dot(N,V)),rim=pow(1.-v,2.28);
       float spec=pow(max(0.,dot(R,normalize(vec3(-.51,.63,.62)))),55.);
       float area=smoothstep(.76,.92,dot(R,normalize(vec3(.71,.47,.52))));
       float line=pow(max(0.,1.-abs(R.x+.74)),24.)+pow(max(0.,1.-abs(R.x-.84)),32.);
       float shine=1.34*(.68*line+spec+.29*area);
       if(id<35.5){
         float hard=step(34.5,id);
         float alpha=.121+.52*rim+.64*shine+hard*(.04-.07*rim);
         gl_FragColor=vec4(mix(qeLight(base,N,V,p,local,12.,turno.y),vec3(.95,1.,1.),min(1.,.19+shine+rim*.48)),alpha);return;
       }
       float light=.64+.24*v+.16*N.y-.09*N.x+.08*rim;
       if(id<36.5){
         gl_FragColor=vec4(qeLight(base,N,V,p,local,7.,turno.y)+vec3(.13*shine+.062*rim),1.);return;
       }
       if(id<37.5||id>38.5){
         if(id>38.5){
           vec3 q=abs(local);
           float relief=1.-smoothstep(.0315,.037,max(max(q.x,q.y),q.z));
           base=mix(base,vec3(.94,.48,.074),relief);
         }
         float fuzz=fract(sin(dot(floor(local.xy*2040.),vec2(11.8,22.3)))*5527.);
         gl_FragColor=vec4(qeLight(base,N,V,p,local,4.,turno.y)+vec3(.016*fuzz+.052*rim+.042*shine),1.);return;
       }
       gl_FragColor=vec4(base*(light+.39+toyPose.w*.75)+vec3(.115+.14*shine+.17*toyPose.w),1.);return;
     }
     if(id>31.5){
       float fleck=fract(sin(dot(floor(local.xy*1370.),vec2(41.1,17.21)))*524.82);
       gl_FragColor=vec4(vec3(1.,.978,.922)*(.92+.078*fleck+.04*N.y),1.);return;
     }
     if(id>30.5){
       vec2 q=local.xy;
       vec3 mist=mix(vec3(.52,.69,.71),vec3(.96,.98,.952),exp(-dot(q,q)*.22));
       mist-=vec3(.12,.096,.09)*exp(-(q.x*q.x*8.41)-((q.y+1.04)*(q.y+1.04)*196.));
       gl_FragColor=vec4(mist,1.);return;
     }
     if(id<23.5)base=sheetColor(retail,uv,4.).rgb;
     if(id<21.5){gl_FragColor=vec4(base,1.);return;}
     float nv=clamp(dot(V,N),0.,1.);
     float fres=pow(1.-nv,2.5);
     float lux=.67+.29*nv+.122*N.y-.073*N.x;
     float spec1=pow(max(0.,dot(R,normalize(vec3(-.56,.46,.68)))),32.);
     float spec2=pow(max(0.,dot(R,normalize(vec3(.75,.37,-.54)))),42.);
     float strip=.52*pow(max(0.,1.-abs(R.x+.73)),18.)+.46*pow(max(0.,1.-abs(R.x-.91)),12.);
     if(id>24.5&&id<25.5){
       float sd=dot(fluid.xyz,local)-fluid.w;
       vec3 view=invSpin(V);
       float line=1.-smoothstep(.00012,.00125,abs(sd));
       if(sd>0.){
          float v=dot(view,fluid.xyz);
          if(v<=.00001)discard;
          vec3 z=local-view*(sd/v);
          float h=z.y/bottle.y+.5;
          float radius=bottle.x*mix(1.,.4,smoothstep(bottle.z,.89,h));
          float rr=bottle.w>.5?pow(pow(abs(z.x/radius),6.)+pow(abs(z.z/radius),6.),.166667):length(z.xz)/radius;
          if(h<.02||h>.903||rr>1.)discard;
          float edge=smoothstep(.86,1.,rr);
          gl_FragColor=vec4(mix(base,vec3(.96,1.,1.),.59+edge*.38),.65+edge*.34);return;
       }
       vec3 col=mix(base,vec3(1.),.16+nv*.29);
       col=mix(col,vec3(.41,.67,.75),fres*.33);
       gl_FragColor=vec4(col+strip*.31+line*.48,.365+.26*fres+.27*line);return;
     }
     if(id>25.5&&id<27.5){
       float rib=step(26.5,id);
       float edge=pow(1.-nv,1.54);
       float sky=clamp(.52+.54*R.y,.0,1.);
       float streak=1.34*(strip+spec1*.42+spec2);
       vec3 col=mix(vec3(.21,.42,.51),base,sky*.8+.13);
       col=mix(col,vec3(1.),min(1.,streak*2.));
       gl_FragColor=vec4(col,.088+.48*edge+.55*streak+.19*rib);return;
     }
     float shiny=.19;
     if(id>21.5&&id<22.5){
       float edge1=exp(-92.*(R.x+.78)*(R.x+.78));
       float edge2=exp(-44.*(R.x-.972)*(R.x-.972));
       base+=vec3(.92,.965,1.)*(.108*edge1+.091*edge2);
     }
     if(id>23.5&&id<24.5){shiny=.71;lux=.62+.43*nv+.27*R.y;}
     if(id>27.5&&id<28.5)shiny=.32;
     if(id>28.5&&id<29.5){shiny=.41;lux+=.061;}
     if(id>29.5){shiny=.22;lux=.94+.14*N.y;}
     if(id>22.5&&id<23.5)shiny=.29;
     vec3 highlight=vec3(.96,.98,1.)*shiny*(spec1+.58*spec2+.85*strip+fres*.41);
     float kind=id<23.5?10.:id<24.5?11.:id>29.5?10.:7.;
     vec3 shaded=qeLight(base,N,V,p,local,kind,turno.y);
     gl_FragColor=vec4(softclip(mix(base*lux,shaded,.73)+highlight*.74*1.34),1.);return;
   }
   if(id>19.5){gl_FragColor=texture2D(info,uv);return;}
   // Acrílico opalino. La luz sigue el anochecer del turno y se mantiene
   // al cerrar la tienda. El resto de la señalética queda fuera del circuito.
   if(id>6.5&&id<8.5){
     float on=smoothstep(.18,.88,turno.y);
     float rim=pow(1.-clamp(dot(V,N),0.,1.),3.);
     float sheen=pow(max(0.,dot(R,normalize(vec3(-.52,.39,-.76)))),32.);
     float edge=step(id,7.5);
     float shade=mix(.94+.04*R.y,.56+.23*N.y-.09*N.x,edge);
     vec3 matte=base*shade+vec3(.09*rim+.085*sheen);
     vec3 lit=base*mix(1.,.8+.11*N.y,edge)+.08*rim;
     gl_FragColor=vec4(mix(matte,lit,on),1.);return;
   }
   if(id>8.5){
     if(id<9.5){
       float t=clamp(R.y*1.9+.42,0.,1.);
       vec3 col=mix(vec3(.39,.54,.59),vec3(.86,.944,1.),t);
       vec3 q=p+R*(abs(3.16-p.y)/max(.001,R.y));
       float panel=linearBar(q.x-1.8,2.4,.46,.15)*linearBar(q.z-1.,2.,.164,.09);
       float room=step(.01,p.z)*step(p.z,4.08)+step(9.74,p.z)*step(2.8,p.y);
       if(R.y>.01)col+=panel*.4*min(1.,room);
       float side=clamp(-R.z*2.1,0.,1.);
       vec2 wall=p.xy-R.xy*((p.z+13.)/min(-.02,R.z));
       float frame=linearBar(wall.x,1.55,.5,.14)*linearBar(wall.y-1.,2.85,.66,.2);
       col+=side*vec3(.047,.032,.018)*(1.-frame);
       col-=vec3(.22,.125,.08)*side*frame*(1.-smoothstep(3.,8.,wall.y));
       col+=vec3(.12,.164,.184)*linearBar(p.x+p.z+p.y*.52,4.13,.141,.28);
       gl_FragColor=vec4(col,.153+.27*f);return;
     }
     if(id<10.5){gl_FragColor=vec4(base,.8);return;}
     if(id<11.5){gl_FragColor=vec4(base,1.);return;}
     if(id<12.5){gl_FragColor=vec4(base*(.83+.18*R.y)+.045*f,1.);return;}
     if(id<13.5){gl_FragColor=vec4(base,1.);return;}
     vec4 art=sheetColor(atlas,uv,8.);
     if(id>18.5){
       float on=smoothstep(.18,.88,turno.y);
       vec3 panel=vec3(16.,59.,70.)/255.;
       vec3 halo=art.g*vec3(1.)+art.b*vec3(1.,.7294,.2235);
       gl_FragColor=vec4(panel*(1.-.68*art.r*(1.-on))+.74*halo*on,1.);return;
     }
     if(art.a<.47)discard;
     base=art.rgb;
     float sheen=step(15.5,id)*(.031*f+.04*pow(max(0.,R.y),8.));
     gl_FragColor=vec4(base*(id<14.5?.966:1.)+sheen,1.);return;
   }
   if(id>.5){
     if(id<1.5){base*=texture2D(wood,uv).rgb;gloss=.048;}
     else if(id<2.5){base*=texture2D(concrete,uv).rgb;gloss=.030;}
     else if(id<3.5){base*=texture2D(metal,uv).rgb*1.038;gloss=.069;}
     else if(id<4.5){
       vec3 papel=texture2D(kraft,uv).rgb;
       ${calidad?`base*=papel+(papel.r-.738)*.95;gloss=.003;`:`base*=papel;gloss=.008;`}
     }
     else if(id<5.5){gloss=.089;}
     else if(id<6.5){gloss=.004;}
   }
   if(id>3.5&&id<4.5){
     base=mix(base,qeLight(base,N,V,p,local,10.,turno.y),.63);
   }
   gloss*=1.34;
   float outdoors=step(p.z,-.15);
   vec3 L=mix(vec3(.793,.813,.833),vec3(.92,.95,.999),outdoors)+N.y*.151+N.x*.041-N.z*.06;
   if(tc.z>=0.&&baked>.5)L=texture2D(lum,tc.zw).rgb*(255./175.);
   // Plafones del furgón estacionado. El rebote cae hacia el piso y el umbral.
   if(abs(p.x-22.961)<1.12 && p.z>6.42 && p.z<12.07 && p.y>1.01 && p.y<3.32){
     float dz=min(abs(p.z-6.91),min(abs(p.z-9.07),abs(p.z-11.33)));
     float pool=1.-smoothstep(.16,2.9,length(vec2(dz,(3.31-p.y)*.61)));
     L+=pool*vec3(.20,.17,.11);
   }
   vec3 c=base*L;
   float horizon=clamp(.4+R.y*.6,0.,1.);
   float spec=gloss*(.21*horizon+.78*f);
   vec3 lamp=normalize(vec3(-.4,.75,-.57));
   spec+=gloss*pow(max(dot(lamp,R),0.),16.)*.72;
   // Analytic broad reflections from ceiling strips and sky openings.
   if(R.y>.005&&N.y>.42&&p.z>0.){
     float front=1.-step(4.,p.z);
     vec3 q=p+R*((mix(5.46,3.16,front)-p.y)/R.y);
     float glow=linearBar(q.z-mix(.45,1.,front),mix(2.69,2.,front),.088,.52);
     spec+=gloss*glow*.84*min(1.,R.y*3.);
   }
   c=softclip(c+spec*vec3(.92,.974,1.));
   c=mix(c,vec3(.797,.87,.907),min(.54,.0023*depth+max(0.,depth-15.)*.018));
   gl_FragColor=vec4(c,1.);
 }
 // Mantener legibles la señalética, las pantallas y las lámparas del interior.
 void main(){
   ${assets.cine?`if(tone.w>41.5){
     // Cordillera al fondo. Horizonte ámbar, nubes de invierno y primeras luces.
     vec3 d=normalize(p-uCamera);
     float x=d.x+.11,h=d.y;
     float streak=sin(x*8.+h*56.)*.012+sin(x*28.-h*40.)*.004;
     vec3 top=vec3(.055,.098,.199),mid=vec3(.43,.398,.57),sunset=vec3(1.,.565,.342);
     vec3 sky=mix(sunset,mid,smoothstep(.018,.32,h+streak));
     sky=mix(sky,top,smoothstep(.15,.64,h+streak));
     float line=.115+.035*sin(x*8.)+.022*sin(x*19.)+.009*sin(x*58.)+.005*sin(x*111.);
     sky+=vec3(.36,.124,.055)*exp(-4.7*length(vec2(x-.42,(h-.02)*1.13)));
     if(h<line)sky=mix(vec3(.115,.15,.23),vec3(.41,.38,.50),smoothstep(.01,.245,h));
     vec2 v=vec2(x,h)*232.;
     float star=fract(sin(dot(floor(v),vec2(12.9898,78.233)))*43758.545);
     sky+=smoothstep(.979,1.,star)*(1.-smoothstep(.0,.24,length(fract(v)-.5)))*smoothstep(.27,.62,h)*.67;
     gl_FragColor=vec4(sky,1.);return;
   }`:''}
   material();
   if(cabinet>.5)return;
   if(failure>.001&&p.z> -1.6&&p.x<19.55&&p.x>-.1){
     float led=step(10.5,tone.w)*(1.-step(11.5,tone.w));
     vec3 dark=gl_FragColor.rgb*vec3(.235,.315,.425)+vec3(.018,.028,.043);
     if(led>.5||abs(tone.w-16.)<.5)dark=vec3(.048,.061,.067);
     gl_FragColor.rgb=mix(gl_FragColor.rgb,dark,failure);
     return;
   }
   if(turno.x+turno.y+turno.z<.001)return;
   float id=tone.w;
   bool techo=id>10.5&&id<11.5&&p.y>5.81;
   if((id>6.5&&id<8.5)||(!techo&&((id>10.5&&id<11.5)||id>12.5)))return;
   float calle=1.-smoothstep(-.3,1.4,p.z);
   float galeria=step(p.z,-15.35)*step(-.25,p.x)*step(p.x,26.6)*step(p.y,4.);
   float exterior=techo?1.:calle*(1.-.86*galeria);
   // Baños de luz cálida en la vereda, bajo los faroles.
   float luz=0.;
   if(calle>.01&&p.y<2.75){
     vec2 delta=p.xz-vec2(p.x<12.67?1.34:24.,-11.24);
     luz=(1.-smoothstep(.4,3.8,length(delta)))*.35;
   }
   vec3 interior=vec3(.87,.91,.99)-turno.z*vec3(.32,.31,.28);
   vec3 noche=mix(interior,vec3(.22,.31,.52)+luz*vec3(1.,.79,.42),exterior);
   vec3 tarde=mix(vec3(1.02,.955,.92),vec3(1.09,.78,.63),exterior);
   vec3 col=gl_FragColor.rgb*mix(mix(vec3(1.),tarde,turno.x),noche,turno.y);
   if(id>11.5&&id<12.5&&p.z< -15.4&&p.y>4.&&mod(floor(p.x/1.5)+floor(p.y/2.86),3.)<1.)
     col=mix(col,vec3(.99,.76,.43),turno.y*.82);
   ${assets.cine?`col*=mix(vec3(1.126,1.025,.904),vec3(1.045,.948,1.096),exterior);
   if(p.z<-.28&&p.z>-.95&&p.y>2.8)col+=vec3(.11,.082,.046);
   if(id>8.5&&id<9.5&&abs(p.z)<.32)gl_FragColor.a*=.65;`:''}
   gl_FragColor.rgb=col;
 }`);
 g.linkProgram(prog);
 if(!g.getProgramParameter(prog,g.LINK_STATUS))throw Error(g.getProgramInfoLog(prog));
 const U=n=>g.getUniformLocation(prog,n);
 const shiftLoc=U('shift'),camera=U('uCamera'),look=U('uLook'),aspect=U('uAspect'),focal=U('uFocal'),pose=U('pose'),lift=U('lift');
 g.useProgram(prog);
 estudio?.bind(g,prog);
 const aniso=g.getExtension('EXT_texture_filter_anisotropic');
 function upload(unit,name,source,repeat=false,mipmap=true){
  // Las hojas de rótulos tienen calles estrechas entre dibujos.
  const sheet=unit===0||unit===7;
  if(sheet&&version!==2&&!gradients)mipmap=false;
  const tex=g.createTexture();g.activeTexture(g.TEXTURE0+unit);g.bindTexture(g.TEXTURE_2D,tex);
  g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);
  g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,source);
  if(sheet&&version===2)g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAX_LEVEL,!unit||source.width>=4096?3:2);
  if(mipmap)g.generateMipmap(g.TEXTURE_2D);
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,mipmap?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
  for(let k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,repeat?g.REPEAT:g.CLAMP_TO_EDGE);
  if(aniso&&mipmap&&!sheet)g.texParameterf(g.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,g.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  g.uniform1i(U(name),unit);return tex
 }
 upload(0,'atlas',assets.im);
 ['madera','hormigon','metal','kraft'].forEach((name,i)=>upload(i+1,['wood','concrete','metal','kraft'][i],QExpressMateriales.crear(name),true));
 let lighting=assets.luz;
 if(ok&&typeof document!=='undefined'&&Number(g.getParameter(g.MAX_TEXTURE_SIZE))<4096){
   // WebGL 1 can report a 2048 px texture ceiling. The light UVs are normalized.
   lighting=document.createElement('canvas');lighting.width=2048;lighting.height=Math.ceil(map.h/2);
   lighting.getContext('2d').drawImage(assets.luz,0,0,lighting.width,lighting.height);
 }
 upload(5,'lum',lighting||assets.im,false,false);g.uniform1f(U('baked'),Number(ok));
 const fold=U('fold'),live=assets.live;
 g.uniform2f(fold,1,0);
 upload(6,'info',live?.sheet||assets.im,false,false);
 const infoTex=g.getParameter(g.TEXTURE_BINDING_2D);let revision=live?.version;
 const poolLoc=U('fluid'),bottleLoc=U('bottle');
 const toyUniform=U('toyPose');g.uniform4f(toyUniform,0,0,1,0);
 // La hoja ocupa una textura propia. Comparte la unidad de impresos y se
 // actualiza solo si cambia la página, una anotación o el foco de lectura.
 const guia=live?.guia;
 const guiaTex=guia&&upload(7,'retail',guia.paper,false,version===2);
 let lectura=false;
 let guiaVersion=guia?.version;
 const powerTexture=QX.powerArt?upload(7,'retail',QX.powerArt,false,true):null;
 const booksTexture=upload(7,'retail',QX.arteLibreria(),false,true);
 const toyTexture=upload(7,'retail',QX.arteDopamine(),false,true);
 const originalTexture=upload(7,'retail',QX.arteOcho(g.getParameter(g.MAX_TEXTURE_SIZE)>=4096?2:1),false,true);
 const attr=['pos','normal','tint','tex'].map(n=>g.getAttribLocation(prog,n));
 const binding=QBitsGraphics.geometryBindings(g,[]);
 function setup(){attr.forEach((a,i)=>{g.enableVertexAttribArray(a);g.vertexAttribPointer(a,i>1?4:3,g.FLOAT,false,56,[0,12,24,40][i])})}

 // Neighbouring visible cells use one contiguous range. Leaf matrices remain independent.
 const store=new Float32Array(batches.reduce((n,b)=>n+b.data.length,0));
 let offset=0;
 for(let b of batches){
   b.first=offset/14;b.count=(b.activos||b.data.length)/14;
   store.set(b.data,offset);offset+=b.data.length;b.data=null;
 }
 const buffer=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,buffer);g.bufferData(g.ARRAY_BUFFER,store,g.STATIC_DRAW);
 const stats={baked:ok,version,batches:batches.length,vertices:0,calls:0,vao:binding.supported};
 g.enable(g.DEPTH_TEST);g.enable(g.CULL_FACE);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);
 let fx=null;
 if(calidad){
   try{fx=QX.superficies21.crear(g,assets,buffer,store,batches,scene,binding,stats,prog)}
   catch(e){console.warn('Se conserva el renderizado base.',e)}
   finally{binding.unbind();g.useProgram(prog);g.activeTexture(g.TEXTURE0+7)}
 }
 stats.superficies21=!!fx;
 const hour=U('turno'),failure=U('failure'),cabinet=U('cabinet');
 const figuras=g.createBuffer(),indices=g.createBuffer();
 function draw(cam,yaw,pitch,scale=1){
   const light=scene.turno||[0,0,0],dusk=light[0],night=light[1];
   g.uniform3fv(hour,light);g.uniform1f(failure,scene.failure||0);g.uniform1f(cabinet,0);
   g.clearColor(.64+.33*dusk-.593*night,.805-.21*dusk-.727*night,.909-.411*dusk-.733*night,1);
   if(live&&revision!==live.version){
     g.activeTexture(g.TEXTURE0+6);g.bindTexture(g.TEXTURE_2D,infoTex);
     for(let [x,y,src] of live.pull())g.texSubImage2D(g.TEXTURE_2D,0,x,y,g.RGBA,g.UNSIGNED_BYTE,src);
     revision=live.version
   }
   if(guia&&guiaVersion!==guia.version){
     g.activeTexture(g.TEXTURE0+7);g.bindTexture(g.TEXTURE_2D,guiaTex);
     g.texSubImage2D(g.TEXTURE_2D,0,0,0,g.RGBA,g.UNSIGNED_BYTE,guia.paper);
     if(version===2){
       if(lectura!==guia.reading){
         lectura=guia.reading;
         g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,lectura?g.LINEAR:g.LINEAR_MIPMAP_LINEAR)
       }
       if(!lectura)g.generateMipmap(g.TEXTURE_2D)
     }
     guiaVersion=guia.version
   }
   const asp=canvas.width/canvas.height,F=1.456*scale*Math.min(1,asp/1.13);
   g.uniform2fv(shiftLoc,scene.inspection||[0,0]);
   g.viewport(0,0,canvas.width,canvas.height);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
   g.uniform3fv(camera,cam);g.uniform2f(look,yaw,pitch);g.uniform1f(aspect,asp);g.uniform1f(focal,F);
   frustum.set(cam,yaw,pitch,asp,F);
   stats.calls=0;stats.vertices=0;
   let leaf=-2,pass=0,start=0,count=0,toyBatch=0;
   g.activeTexture(g.TEXTURE0+7);g.bindTexture(g.TEXTURE_2D,originalTexture);
   g.uniform4f(toyUniform,0,0,1,0);
   if(fx&&!scene.inspection)fx.entorno(cam,yaw,pitch,asp,F,light,frustum);
   binding.bind(buffer,setup);
   function flush(){
     if(count){g.drawArrays(g.TRIANGLES,start,count);stats.calls++;stats.vertices+=count;count=0}
   }
   const frame=QX.figuras22?.prepare(scene,cam,frustum);
   QX.rubor(frame,scene.rubor);
   let pendiente=!!frame?.streams.length;
   function figurasOpacas(){
     if(!pendiente)return;
     flush();pendiente=false;
     if(g.__qxEmergency){g.uniform1f(cabinet,0);g.__qxEmergency=false}
     g.uniform4f(toyUniform,0,0,1,0);g.uniform2f(fold,1,0);
     g.uniform4f(pose,0,0,1,0);g.uniform1f(lift,0);
     binding.bind(figuras,setup);
     g.bindBuffer(g.ARRAY_BUFFER,figuras);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,indices);
     for(const q of frame.streams){
       if(q.emergency)g.uniform1f(cabinet,1);
       g.depthRange(0,q.hand?.09:1);
       g.bufferData(g.ARRAY_BUFFER,q.v.subarray(0,q.count*14),g.STREAM_DRAW);
       g.bufferData(g.ELEMENT_ARRAY_BUFFER,q.i.subarray(0,q.used),g.STREAM_DRAW);
       g.drawElements(g.TRIANGLES,q.used,g.UNSIGNED_SHORT,0);stats.calls++;stats.vertices+=q.used;
       if(q.emergency)g.uniform1f(cabinet,0)
     }
     g.depthRange(0,1);g.__qxHand=g.__qxTilt=false;leaf=-2;
     binding.bind(buffer,setup)
   }
   for(let b of fx?fx.rest:batches){
    if(pendiente&&b.pass>0)figurasOpacas();
    const ref=b.leaf>=100?scene.actores[b.leaf-100]:null;
    if(ref?.wrapped||scene.inspection&&(!ref?.copies||ref.key.startsWith('m14')))continue;
    for(const actor of ref?.copies||[ref]){
    if(frame?.hidden.has(actor))continue;
    if(actor&&(!actor.visible||!actor.hand&&!frustum.intersectsSphere(actor.tx,actor.door.y,actor.tz,actor.radius||.74)))continue;
    if(b.original){
      const mesh=QX.pliegues(b,actor);
      if(mesh){
        flush();b.count=b.activos/14;g.bindBuffer(g.ARRAY_BUFFER,buffer);
        g.bufferSubData(g.ARRAY_BUFFER,b.first*14*4,mesh)
      }
    }
    if(b.leaf<0&&!frustum.intersectsSphere(...b.mid,b.r))continue;
    if(b.toyBatch!==toyBatch){
      flush();toyBatch=b.toyBatch;g.bindTexture(g.TEXTURE_2D,toyBatch===4?guiaTex:toyBatch===3?powerTexture:toyBatch===2?booksTexture:toyBatch?toyTexture:originalTexture)
    }
    if(ref?.copies||b.pass!==pass||leaf!==b.leaf||b.first!==start+count)flush();
    if(b.pass!==pass){
      g.enable(g.BLEND);if(b.pass>1)g.depthMask(false);pass=b.pass
    }
    if(ref?.copies||leaf!==b.leaf){
      leaf=b.leaf;
      let o=actor||scene.piezas[leaf];
      const lit=ref?.emergencyLight===true;
      if(lit||g.__qxEmergency){g.uniform1f(cabinet,+lit);g.__qxEmergency=lit}
      if(actor?.hand||g.__qxHand){g.depthRange(0,actor?.hand?.09:1);g.__qxHand=!!actor?.hand}
      if(actor?.pitch||g.__qxTilt){g.uniform2f(fold,Math.cos(actor?.pitch||0),Math.sin(actor?.pitch||0));g.__qxTilt=!!actor?.pitch}
      g.uniform4f(toyUniform,actor?.roll||0,actor?.pinch||0,actor?.size||1,actor?.lit||0);
      if(actor?.pool){g.uniform4fv(poolLoc,actor.pool);g.uniform4fv(bottleLoc,actor.bottle)}
      if(o){g.uniform4f(pose,o.tx,o.tz,o.cos,o.sin);g.uniform1f(lift,o.door.y)}
      else{g.uniform4f(pose,0,0,1,0);g.uniform1f(lift,0)}
    }
    if(!count)start=b.first;count+=b.count
    }
   }
   figurasOpacas();flush();if(g.__qxHand){g.depthRange(0,1);g.__qxHand=false}g.depthMask(true);g.disable(g.BLEND);
   if(fx&&!scene.inspection)fx.cristales(frustum);
 }
 return {draw,stats,gl:g};
};

// Recortar una vez, después del horneado, mantiene el UV de luz y la planta
// de colisiones intactos. Nunca combinar hojas con movimientos independientes.
QX.carasVisibles=function(caras){
 const groups=new Map(),cuts=new Map(),eps=1e-7;
 const clear=new Set(['glass','film','water','pet','rib','gel','blister','sombra']);
 // Proyección sobre el plano dominante. Las calcomanías con transparencia
 // necesitan su soporte y las superficies curvas llevan normales interpoladas.
 for(const face of caras){
   if(face.key||face.norm)continue;
   const {n,v,hoja}=face,[a,b,c,d]=v;
   const offset=n[0]*a[0]+n[1]*a[1]+n[2]*a[2];
   if(Math.abs(n[0]*c[0]+n[1]*c[1]+n[2]*c[2]-offset)>eps)continue;
   let k=0;
   if(Math.abs(n[1])>Math.abs(n[k]))k=1;
   if(Math.abs(n[2])>Math.abs(n[k]))k=2;
   const i=(k+1)%3,j=(k+2)%3,sign=Math.sign(n[k]);
   const x=Math.min(a[i],b[i],c[i],d[i]),y=Math.min(a[j],b[j],c[j],d[j]);
   const r=Math.max(a[i],b[i],c[i],d[i]),t=Math.max(a[j],b[j],c[j],d[j]);
   const area=sign*((c[i]-a[i])*(d[j]-b[j])-(c[j]-a[j])*(d[i]-b[i]));
   if(area<eps*eps)continue;
   const key=[hoja,k,Math.round(n[0]*1e6),Math.round(n[1]*1e6),Math.round(n[2]*1e6),Math.round(offset*1e6)].join('/');
   if(!groups.has(key))groups.set(key,[]);
   groups.get(key).push({face,i,j,sign,x,y,r,t,area,alpha:+clear.has(face.m)});
 }
 // Restar una máscara convexa conservando cada fragmento exterior. Al
 // cortar un borde interpolamos posición y UV de la superficie de origen.
 function subtract(poly,{face,i,j,sign},out){
   let part=poly,start=out.length;
   for(let a=0;a<4;a++){
     const A=face.v[a],B=face.v[(a+1)%4],dx=B[i]-A[i],dy=B[j]-A[j];
     const len=Math.hypot(dx,dy);
     if(len<eps)continue;
     const dist=p=>sign*(dx*(p[j]-A[j])-dy*(p[i]-A[i]))/len;
     const inside=[],outside=[];
     let prev=part[part.length-1],p=dist(prev);
     for(const cur of part){
       const c=dist(cur);
       if((p>eps&&c< -eps)||(p< -eps&&c>eps)){
         const s=p/(p-c),cross=prev.map((v,k)=>v+(cur[k]-v)*s);
         inside.push(cross);outside.push(cross)
       }
       if(c>=-eps)inside.push(cur);
       if(c<=eps)outside.push(cur);
       prev=cur;p=c
     }
     if(inside.length<3){out.length=start;out.push(poly);return}
     if(outside.length>=3)out.push(outside);
     part=inside
   }
 }
 for(const list of groups.values()){
   if(list.length<2)continue;
   // Conservar primero el detalle opaco, luego el fondo y por último el cristal.
   list.sort((a,b)=>a.alpha-b.alpha||a.area-b.area);
   for(let h=1;h<list.length;h++){
     const {face,x,y,r,t}=list[h];
     let pieces=null,original=null;
     for(let p=0;p<h;p++){
       const mask=list[p];
       if(mask.r<=x+eps||mask.x>=r-eps||mask.t<=y+eps||mask.y>=t-eps)continue;
       if(!pieces){
         original=face.v.map((v,k)=>[...v,+(k===1||k===2),+(k>=2)]);
         if(face.v[2].every((v,k)=>Math.abs(v-face.v[3][k])<eps))original.pop();
         pieces=[original];
       }
       const rest=[];
       for(const part of pieces)subtract(part,mask,rest);
       pieces=rest;
       if(!pieces.length)break;
     }
     if(!pieces||pieces.length===1&&pieces[0]===original)continue;
     const fragments=[];
     // El lote espera cuatro vértices. Cerramos cada abanico impar
     // con un triángulo degenerado, igual que el generador de cilindros.
     for(const part of pieces)for(let p=1;p+1<part.length;p+=2){
       const points=[part[0],part[p],part[p+1],part[p+2]||part[p+1]];
       fragments.push({...face,v:points.map(q=>q.slice(0,3)),slice:points.map(q=>q.slice(3))});
     }
     cuts.set(face,fragments);
   }
 }
 const result=[];
 for(const face of caras)if(cuts.has(face))result.push(...cuts.get(face));else result.push(face);
 return result;
};

// Subdividir las caras originales conservando el atlas, los biseles y las normales.
// Las guías y el precinto se pliegan en el mismo espacio local que el cartón.
function panelCaja(b,pts,tag){
 const [a,c,d,e]=pts;
 const cortes=(u,v)=>Math.max(1,Math.ceil(Math.hypot(u[0]-v[0],u[1]-v[1],u[2]-v[2])/.085));
 const nx=cortes(a,c),ny=cortes(a,e);
 const vert=(i,j)=>{
   const x=i/nx,y=j/ny;
   return a.map((v,k)=>v+(c[k]-v)*x+(e[k]-v)*y+(v+d[k]-c[k]-e[k])*x*y)
 };
 if(tag!=='fragil'&&tag!=='refuerzo'){
   b.sana??=[];b.sana.push(...a,...c,...d,...a,...d,...e)
 }
 const start=b.data.length;
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
   const u=vert(i,j),v=vert(i+1,j),w=vert(i+1,j+1),t=vert(i,j+1);
   b.data.push(...u,...v,...w,...u,...w,...t)
 }
 if(tag==='fragil'||tag==='refuerzo')b.tiras.push({tag,start,end:b.data.length})
}
QX.pliegues=function(b,actor){
 const etapa=actor.etapa||0,clave=etapa+16*(+!!actor.fragil+2*!!actor.refuerzo);
 if(b.clave===clave)return null;
 const [w,d,h]=actor.carton,base=b.original;
 // Reservar el espacio una vez. Las cajas intactas dibujan exactamente la malla anterior.
 b.activos=clave?base.length:b.sana.length;
 if(!clave){
   b.clave=0;
   if(b.data&&b.data.length===base.length&&!(b.data instanceof Float32Array)){
     const initial=new Float32Array(base.length);initial.set(b.sana);return initial
   }
   return b.sana
 }
 const m=new Float32Array(base),f=etapa/15;
 // Doblez diagonal en las paredes, vértices hundidos y tapa vencida.
 if(f)for(let i=0;i<m.length;i+=14){
   const x=base[i]*2/w,z=base[i+2]*2/d,y=base[i+1]/h;
   const esquina=Math.pow(Math.abs(x*z),3)*(.66+.22*x-.12*z);
   const linea=y-.46-.12*x+.09*z;
   const arruga=Math.max(0,1-3.6*Math.abs(linea));
   const pliegue=Math.sin(8*x+4*z+11*y)*.011+Math.sin(14*z-4*x)*.009;
   const borde=f*(.16*esquina*(.4+y)+.13*arruga-.045*Math.sin(Math.PI*y)+pliegue);
   m[i]=base[i]*(1-borde)+f*w*.039*y;
   m[i+1]=h*y*(1-f*(.44+.23*esquina+.085*(1-x*x)*(1-z*z)-pliegue));
   m[i+2]=base[i+2]*(1-borde*1.18)+f*d*.037*Math.sin(5*y);
   // Las láminas finas tienen otra teselación. Separarlas del pliegue sin cambiar el grosor físico.
   const offset=f*(base[i+9]===20?.009:base[i+9]===18?.009:base[i+9]===14?.011:0);
   for(let k=0;k<3;k++)m[i+k]+=offset*base[i+3+k]
 }
 for(const {tag,start,end} of b.tiras)if(!actor[tag])m.fill(0,start,end);
 if(f)for(let i=0;i<m.length;i+=42){
   const x=m[i+14]-m[i],y=m[i+15]-m[i+1],z=m[i+16]-m[i+2],
     u=m[i+28]-m[i],v=m[i+29]-m[i+1],w=m[i+30]-m[i+2];
   const n=[y*w-z*v,z*u-x*w,x*v-y*u],l=Math.hypot(...n);
   if(l>1e-8)for(let j=i;j<i+42;j+=14)for(let k=0;k<3;k++)m[j+3+k]=n[k]/l
 }
 b.clave=clave;return m
};
QX.lotes=function(scene,assets,map,dividir=false){
 const types={paint:0,wood:1,crete:2,metal:3,kraft:4,satin:5,mat:6,canto:7,frenteLogo:8,glass:9,film:10,light:11,mirror:12,brand:13,sign:14,graphic:15,screen:16,label:17,tape:18,halo:19,skyroof:11,retail:21,print:22,wrapper:23,alloy:24,water:25,pet:26,rib:27,lacquer:28,frost:29,stock:30,pulp:30,cream:32,studio:31,vinyl:33,gel:34,blister:35,abs:36,sponge:37,led:38,cheese:39,sombra:40,crepusculo:42};
 const chunks=new Map(),rgba={};
 const extents=(v,k)=>Math.floor(v[k]/4);
 const visibles=QX.carasVisibles(scene.caras.filter(c=>!c.soloAtlas));
 if(dividir)visibles.push(...QX.superficies21.detalles(scene.p));
 for(let c of visibles){
   if(c.tag==='pulsador-antiguo')continue;
   let id=types[c.m]||0,pass=id===40?1.98:id===34?1.3:id===35?1.85:id===9?2:id===10?1:id===25?1.2:id===26?1.4:id===27?1.6:0;
   const mid=c.v[0].map((v,k)=>(v+c.v[2][k])/2);
   const guia=c.key==='@despachoD1';
   if(guia)id=33;
   const toyBatch=guia?4:id===33?(c.key?.startsWith('@elec')?3:c.key?.startsWith('@l18')?2:1):0;let name=('s'+toyBatch+'_')+pass+'_'+(c.hoja>=0?'door'+c.hoja:extents(mid,0)+'_'+extents(mid,2)+'_'+Math.floor(mid[1]/3.75));
   // La serigrafía y los efectos conservan su pasada y sus UV originales.
   const fondo21=dividir&&c.hoja<0&&!c.key&&((id<=6&&id!==4)||id===12);
   if(fondo21)name='entorno_'+name;
   if(!chunks.has(name))chunks.set(name,{fondo21,pass,toyBatch,cell:extents(mid,2)*100+extents(mid,0)*3+Math.floor(mid[1]/3.75),leaf:c.hoja,data:[],min:[1e5,1e5,1e5],max:[-1e5,-1e5,-1e5]});
   let b=chunks.get(name);
   let col=rgba[c.c]||(rgba[c.c]=[1,3,5].map(j=>parseInt(c.c.slice(j,j+2),16)/255));
   const liveKey=c.key?.startsWith('@');
   let art=liveKey?QX.regiones[c.key.slice(1)]:c.key?assets.json.regiones[c.key]:null;
   if(liveKey&&id<21)id=20;
   let side=([1,2.4,2.4,.5,.6])[id]||1,t=Math.abs(c.n[0])>.74,h=Math.abs(c.n[1])>.74;
   let points=[];
   for(let j=0;j<4;j++){
     const pt=c.v[j],norm=c.norm?.[j]||c.n;
     for(let k=0;k<3;k++){b.min[k]=Math.min(b.min[k],pt[k]);b.max[k]=Math.max(b.max[k],pt[k])}
     let u=j===1||j===2?1:0,v=j>=2?1:0;
     if(c.slice)[u,v]=c.slice[j];
     let au=(t?pt[2]:pt[0])/side,av=(h?pt[2]:pt[1])/side;
     let lx=-1,ly=-1;
     if(guia){au=u;av=1-v}
     else if(art){
       const [x,y,w,z]=art,[i,a,d,e]=c.uv||[0,0,1,1];
       // El margen se aplica antes del recorte del dibujo para conservar
       // la continuidad entre las distintas caras de un mismo envoltorio.
       const border=id===20?.5:toyBatch?2:3;
       au=(x+border+(w-2*border)*(i+u*d))/2048;av=(y+border+(z-2*border)*(a+(1-v)*e))/2048
     }
     if(c.lm){
       let [x,y,w,z]=c.lm;
       lx=(x+1+(w-2)*u)/4096;ly=(y+1+(z-2)*v)/map.h
     }
     points.push([...pt,...norm,...col,id,au,av,lx,ly])
   }
   const actor=c.hoja>=100&&scene.actores?.[c.hoja-100];
   if(actor?.carton){b.tiras??=[];panelCaja(b,points,c.tag)}
   else for(let k of [0,1,2,0,2,3])b.data.push(...points[k])
 }
 let batches=Array.from(chunks.values()).sort((a,b)=>Number(b.fondo21)-Number(a.fondo21)||a.pass-b.pass||a.toyBatch-b.toyBatch||a.leaf-b.leaf||a.cell-b.cell);
 for(let b of batches){
  if(b.tiras){
    b.original=new Float32Array(b.data);b.sana=new Float32Array(b.sana);
    b.data=QX.pliegues(b,scene.actores[b.leaf-100])
  }
  b.mid=b.min.map((v,i)=>(b.max[i]+v)/2);b.r=Math.hypot(...b.mid.map((v,i)=>v-b.min[i]))
 }
 return batches;
};

// Las figuras generan vértices nuevos en cada cuadro. El enrojecimiento
// se limita a la piel de la cabeza del compañero que recibió el golpe.
QX.rubor=function(frame,golpe){
 if(!golpe||!frame)return;
 const {x,y,z,fade}=golpe;
 for(const q of frame.streams)if(!q.hand&&!q.emergency){
   const v=q.v;
   for(let i=0;i<q.count*14;i+=14){
     const h=v[i+1]-y;
     if(h<1.3||h>1.83||Math.abs(v[i]-x)>.255||Math.abs(v[i+2]-z)>.29)continue;
     if(v[i+6]>.23&&v[i+6]>1.08*v[i+7]&&v[i+7]>=v[i+8]){
       v[i+6]+=(1-v[i+6])*fade*.58;v[i+7]*=1-.56*fade;v[i+8]*=1-.42*fade
     }
   }
 }
};
