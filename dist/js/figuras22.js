// Generado con tools/npc22/construir.mjs. Editar los módulos fuente.
/*
The MIT License

Copyright © 2010-2024 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
(()=>{var zc="169";var sa=0,Al=1;var Ja=1;var $a=100;var Ka=204,Qa=205;var ec=0,tc=1,nc=2,no=3,ic=4,sc=5,rc=6,oc=7,wl=0;var Bc=300;var ac=1e3,Dr=1001,cc=1002;var Cl=1006;var Rl=1008;var Pl=1009;var Il=1015;var Ll=1023;var io=2300,ra=2301,Uo=2302,lc=2400,uc=2401,hc=2402;var Ul=0;var kc="",Xi="srgb",La="srgb-linear",Dl="display-p3",Vc="display-p3-linear",oa="linear",fc="srgb",dc="rec709",pc="p3";var Rs=7680;var mc=519;var gc=35044;var Nr=2e3,xc=2001,Gs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zf=Math.PI/180,Jf=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function pn(i,e,t){return Math.max(e,Math.min(t,i))}function Nl(i,e){return(i%e+e)%e}function Do(i,e,t){return(1-t)*i+t*e}function cr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],p=n[5],m=n[8],g=s[0],_=s[3],x=s[6],b=s[1],T=s[4],M=s[7],C=s[2],U=s[5],O=s[8];return r[0]=o*g+a*b+c*C,r[3]=o*_+a*T+c*U,r[6]=o*x+a*M+c*O,r[1]=l*g+u*b+f*C,r[4]=l*_+u*T+f*U,r[7]=l*x+u*M+f*O,r[2]=d*g+p*b+m*C,r[5]=d*_+p*T+m*U,r[8]=d*x+p*M+m*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,d=a*c-u*r,p=l*r-o*c,m=t*f+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=f*g,e[1]=(s*l-u*n)*g,e[2]=(a*n-s*o)*g,e[3]=d*g,e[4]=(u*t-s*c)*g,e[5]=(s*r-a*t)*g,e[6]=p*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(No.makeScale(e,t)),this}rotate(e){return this.premultiply(No.makeRotation(-e)),this}translate(e,t){return this.premultiply(No.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},No=new je;function Fl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _c(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var vc=new je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),yc=new je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),lr={[La]:{transfer:oa,primaries:dc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Xi]:{transfer:fc,primaries:dc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Vc]:{transfer:oa,primaries:pc,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(yc),fromReference:i=>i.applyMatrix3(vc)},[Dl]:{transfer:fc,primaries:pc,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(yc),fromReference:i=>i.applyMatrix3(vc).convertLinearToSRGB()}},Ol=new Set([La,Vc]),ei={enabled:!0,_workingColorSpace:La,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Ol.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=lr[e].toReference,s=lr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return lr[i].primaries},getTransfer:function(i){return i===kc?oa:lr[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(lr[e].luminanceCoefficients)}};function Hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ps,aa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ps===void 0&&(Ps=_c("canvas")),Ps.width=e.width,Ps.height=e.height;let n=Ps.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_c("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hs(t[n]/255)*255):t[n]=Hs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zl=0,ca=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zl++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oo(s[o].image)):r.push(Oo(s[o]))}else r=Oo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bl=0,gr=class i extends Gs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Dr,s=Dr,r=Cl,o=Rl,a=Ll,c=Pl,l=i.DEFAULT_ANISOTROPY,u=kc){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bl++}),this.uuid=Zs(),this.name="",this.source=new ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ac:e.x=e.x-Math.floor(e.x);break;case Dr:e.x=e.x<0?0:1;break;case cc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ac:e.y=e.y-Math.floor(e.y);break;case Dr:e.y=e.y<0?0:1;break;case cc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gr.DEFAULT_IMAGE=null;gr.DEFAULT_MAPPING=Bc;gr.DEFAULT_ANISOTROPY=1;var xr=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],p=c[5],m=c[9],g=c[2],_=c[6],x=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-g)<.01&&Math.abs(m-_)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+g)<.1&&Math.abs(m+_)<.1&&Math.abs(l+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,M=(p+1)/2,C=(x+1)/2,U=(u+d)/4,O=(f+g)/4,G=(m+_)/4;return T>M&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=U/n,r=O/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=U/s,r=G/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=O/r,s=G/r),this.set(n,s,r,t),this}let b=Math.sqrt((_-m)*(_-m)+(f-g)*(f-g)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(_-m)/b,this.y=(f-g)/b,this.z=(d-u)/b,this.w=Math.acos((l+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Yi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],m=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=m,e[t+3]=g;return}if(f!==g||c!==d||l!==p||u!==m){let _=1-a,x=c*d+l*p+u*m+f*g,b=x>=0?1:-1,T=1-x*x;if(T>Number.EPSILON){let C=Math.sqrt(T),U=Math.atan2(C,x*b);_=Math.sin(_*U)/C,a=Math.sin(a*U)/C}let M=a*b;if(c=c*_+d*M,l=l*_+p*M,u=u*_+m*M,f=f*_+g*M,_===1-a){let C=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=C,l*=C,u*=C,f*=C}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],d=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+u*f+c*p-l*d,e[t+1]=c*m+u*d+l*f-a*p,e[t+2]=l*m+u*p+a*d-c*f,e[t+3]=u*m-a*f-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),d=c(n/2),p=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*u*f+l*p*m,this._y=l*p*f-d*u*m,this._z=l*u*m+d*p*f,this._w=l*u*f-d*p*m;break;case"YXZ":this._x=d*u*f+l*p*m,this._y=l*p*f-d*u*m,this._z=l*u*m-d*p*f,this._w=l*u*f+d*p*m;break;case"ZXY":this._x=d*u*f-l*p*m,this._y=l*p*f+d*u*m,this._z=l*u*m+d*p*f,this._w=l*u*f-d*p*m;break;case"ZYX":this._x=d*u*f-l*p*m,this._y=l*p*f+d*u*m,this._z=l*u*m-d*p*f,this._w=l*u*f+d*p*m;break;case"YZX":this._x=d*u*f+l*p*m,this._y=l*p*f+d*u*m,this._z=l*u*m-d*p*f,this._w=l*u*f-d*p*m;break;case"XZY":this._x=d*u*f-l*p*m,this._y=l*p*f-d*u*m,this._z=l*u*m+d*p*f,this._w=l*u*f+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zo.copy(this).projectOnVector(e),this.sub(zo)}reflect(e){return this.sub(zo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zo=new R,bc=new Yi,Li=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(e.matrixWorld),this.union(Fr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),Or.subVectors(this.max,ur),Is.subVectors(e.a,ur),Ls.subVectors(e.b,ur),Us.subVectors(e.c,ur),Vi.subVectors(Ls,Is),Hi.subVectors(Us,Ls),ls.subVectors(Is,Us);let t=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-ls.z,ls.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,ls.z,0,-ls.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-ls.y,ls.x,0];return!Bo(t,Is,Ls,Us,Or)||(t=[1,0,0,0,1,0,0,0,1],!Bo(t,Is,Ls,Us,Or))?!1:(zr.crossVectors(Vi,Hi),t=[zr.x,zr.y,zr.z],Bo(t,Is,Ls,Us,Or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wi=[new R,new R,new R,new R,new R,new R,new R,new R],ti=new R,Fr=new Li,Is=new R,Ls=new R,Us=new R,Vi=new R,Hi=new R,ls=new R,ur=new R,Or=new R,zr=new R,us=new R;function Bo(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){us.fromArray(i,r);let a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),c=e.dot(us),l=t.dot(us),u=n.dot(us);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var kl=new Li,hr=new R,ko=new R,so=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kl.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);let t=hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ko.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(ko)),this.expandByPoint(hr.copy(e.center).sub(ko))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ci=new R,Vo=new R,Br=new R,Gi=new R,Ho=new R,kr=new R,Go=new R,la=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vo.copy(e).add(t).multiplyScalar(.5),Br.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(Vo);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Br),a=Gi.dot(this.direction),c=-Gi.dot(Br),l=Gi.lengthSq(),u=Math.abs(1-o*o),f,d,p,m;if(u>0)if(f=o*c-a,d=o*a-c,m=r*u,f>=0)if(d>=-m)if(d<=m){let g=1/u;f*=g,d*=g,p=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Vo).addScaledVector(Br,d),p}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){Ho.subVectors(t,e),kr.subVectors(n,e),Go.crossVectors(Ho,kr);let o=this.direction.dot(Go),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,e);let c=a*this.direction.dot(kr.crossVectors(Gi,kr));if(c<0)return null;let l=a*this.direction.dot(Ho.cross(Gi));if(l<0||c+l>o)return null;let u=-a*Gi.dot(Go);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class i{constructor(e,t,n,s,r,o,a,c,l,u,f,d,p,m,g,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,f,d,p,m,g,_)}set(e,t,n,s,r,o,a,c,l,u,f,d,p,m,g,_){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=f,x[14]=d,x[3]=p,x[7]=m,x[11]=g,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ds.setFromMatrixColumn(e,0).length(),r=1/Ds.setFromMatrixColumn(e,1).length(),o=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*u,p=o*f,m=a*u,g=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=p+m*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=m+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,p=c*f,m=l*u,g=l*f;t[0]=d+g*a,t[4]=m*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-m,t[6]=g+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,p=c*f,m=l*u,g=l*f;t[0]=d-g*a,t[4]=-o*f,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,p=o*f,m=a*u,g=a*f;t[0]=c*u,t[4]=m*l-p,t[8]=d*l+g,t[1]=c*f,t[5]=g*l+d,t[9]=p*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,m=a*c,g=a*l;t[0]=c*u,t[4]=g-d*f,t[8]=m*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*f+m,t[10]=d-g*f}else if(e.order==="XZY"){let d=o*c,p=o*l,m=a*c,g=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+g,t[5]=o*u,t[9]=p*f-m,t[2]=m*f-p,t[6]=a*u,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vl,e,Hl)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Wi.crossVectors(n,On),Wi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Wi.crossVectors(n,On)),Wi.normalize(),Vr.crossVectors(On,Wi),s[0]=Wi.x,s[4]=Vr.x,s[8]=On.x,s[1]=Wi.y,s[5]=Vr.y,s[9]=On.y,s[2]=Wi.z,s[6]=Vr.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],p=n[13],m=n[2],g=n[6],_=n[10],x=n[14],b=n[3],T=n[7],M=n[11],C=n[15],U=s[0],O=s[4],G=s[8],K=s[12],W=s[1],F=s[5],me=s[9],ge=s[13],te=s[2],Y=s[6],re=s[10],De=s[14],ae=s[3],le=s[7],$=s[11],ie=s[15];return r[0]=o*U+a*W+c*te+l*ae,r[4]=o*O+a*F+c*Y+l*le,r[8]=o*G+a*me+c*re+l*$,r[12]=o*K+a*ge+c*De+l*ie,r[1]=u*U+f*W+d*te+p*ae,r[5]=u*O+f*F+d*Y+p*le,r[9]=u*G+f*me+d*re+p*$,r[13]=u*K+f*ge+d*De+p*ie,r[2]=m*U+g*W+_*te+x*ae,r[6]=m*O+g*F+_*Y+x*le,r[10]=m*G+g*me+_*re+x*$,r[14]=m*K+g*ge+_*De+x*ie,r[3]=b*U+T*W+M*te+C*ae,r[7]=b*O+T*F+M*Y+C*le,r[11]=b*G+T*me+M*re+C*$,r[15]=b*K+T*ge+M*De+C*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],p=e[14],m=e[3],g=e[7],_=e[11],x=e[15];return m*(+r*c*f-s*l*f-r*a*d+n*l*d+s*a*p-n*c*p)+g*(+t*c*p-t*l*d+r*o*d-s*o*p+s*l*u-r*c*u)+_*(+t*l*f-t*a*p-r*o*f+n*o*p+r*a*u-n*l*u)+x*(-s*a*u-t*c*f+t*a*d+s*o*f-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],p=e[11],m=e[12],g=e[13],_=e[14],x=e[15],b=f*_*l-g*d*l+g*c*p-a*_*p-f*c*x+a*d*x,T=m*d*l-u*_*l-m*c*p+o*_*p+u*c*x-o*d*x,M=u*g*l-m*f*l+m*a*p-o*g*p-u*a*x+o*f*x,C=m*f*c-u*g*c-m*a*d+o*g*d+u*a*_-o*f*_,U=t*b+n*T+s*M+r*C;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return e[0]=b*O,e[1]=(g*d*r-f*_*r-g*s*p+n*_*p+f*s*x-n*d*x)*O,e[2]=(a*_*r-g*c*r+g*s*l-n*_*l-a*s*x+n*c*x)*O,e[3]=(f*c*r-a*d*r-f*s*l+n*d*l+a*s*p-n*c*p)*O,e[4]=T*O,e[5]=(u*_*r-m*d*r+m*s*p-t*_*p-u*s*x+t*d*x)*O,e[6]=(m*c*r-o*_*r-m*s*l+t*_*l+o*s*x-t*c*x)*O,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*p+t*c*p)*O,e[8]=M*O,e[9]=(m*f*r-u*g*r-m*n*p+t*g*p+u*n*x-t*f*x)*O,e[10]=(o*g*r-m*a*r+m*n*l-t*g*l-o*n*x+t*a*x)*O,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*p-t*a*p)*O,e[12]=C*O,e[13]=(u*g*s-m*f*s+m*n*d-t*g*d-u*n*_+t*f*_)*O,e[14]=(m*a*s-o*g*s-m*n*c+t*g*c+o*n*_-t*a*_)*O,e[15]=(o*f*s-u*a*s+u*n*c-t*f*c-o*n*d+t*a*d)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,d=r*l,p=r*u,m=r*f,g=o*u,_=o*f,x=a*f,b=c*l,T=c*u,M=c*f,C=n.x,U=n.y,O=n.z;return s[0]=(1-(g+x))*C,s[1]=(p+M)*C,s[2]=(m-T)*C,s[3]=0,s[4]=(p-M)*U,s[5]=(1-(d+x))*U,s[6]=(_+b)*U,s[7]=0,s[8]=(m+T)*O,s[9]=(_-b)*O,s[10]=(1-(d+g))*O,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),a=Ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ni.copy(this);let l=1/r,u=1/o,f=1/a;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=f,ni.elements[9]*=f,ni.elements[10]*=f,t.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Nr){let c=this.elements,l=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,m;if(a===Nr)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===xc)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Nr){let c=this.elements,l=1/(t-e),u=1/(n-s),f=1/(o-r),d=(t+e)*l,p=(n+s)*u,m,g;if(a===Nr)m=(o+r)*f,g=-2*f;else if(a===xc)m=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ds=new R,ni=new si,Vl=new R(0,0,0),Hl=new R(1,1,1),Wi=new R,Vr=new R,On=new R,Mc=new si,Sc=new Yi,Ws=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ws.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gl=0,Ec=new R,Ns=new Yi,Ri=new si,Hr=new R,fr=new R,Wl=new R,ql=new Yi,Tc=new R(1,0,0),Ac=new R(0,1,0),wc=new R(0,0,1),Cc={type:"added"},Xl={type:"removed"},Fs={type:"childadded",child:null},Wo={type:"childremoved",child:null},Zi=class i extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gl++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Ws,n=new Yi,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new si},normalMatrix:{value:new je}}),this.matrix=new si,this.matrixWorld=new si,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(Tc,e)}rotateY(e){return this.rotateOnAxis(Ac,e)}rotateZ(e){return this.rotateOnAxis(wc,e)}translateOnAxis(e,t){return Ec.copy(e).applyQuaternion(this.quaternion),this.position.add(Ec.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tc,e)}translateY(e){return this.translateOnAxis(Ac,e)}translateZ(e){return this.translateOnAxis(wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hr.copy(e):Hr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(fr,Hr,this.up):Ri.lookAt(Hr,fr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(Ri),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cc),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xl),Wo.child=e,this.dispatchEvent(Wo),Wo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cc),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,Wl),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,ql,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Zi.DEFAULT_UP=new R(0,1,0);Zi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new R,Pi=new R,qo=new R,Ii=new R,Os=new R,zs=new R,Rc=new R,Xo=new R,jo=new R,Yo=new R,Zo=new xr,Jo=new xr,$o=new xr,ds=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),Pi.subVectors(n,t),qo.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Pi),c=ii.dot(qo),l=Pi.dot(Pi),u=Pi.dot(qo),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(l*c-a*u)*d,m=(o*u-a*c)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(o,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Zo.setScalar(0),Jo.setScalar(0),$o.setScalar(0),Zo.fromBufferAttribute(e,t),Jo.fromBufferAttribute(e,n),$o.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zo,r.x),o.addScaledVector(Jo,r.y),o.addScaledVector($o,r.z),o}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Pi.subVectors(e,t),ii.cross(Pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ii.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Os.subVectors(s,n),zs.subVectors(r,n),Xo.subVectors(e,n);let c=Os.dot(Xo),l=zs.dot(Xo);if(c<=0&&l<=0)return t.copy(n);jo.subVectors(e,s);let u=Os.dot(jo),f=zs.dot(jo);if(u>=0&&f<=u)return t.copy(s);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Os,o);Yo.subVectors(e,r);let p=Os.dot(Yo),m=zs.dot(Yo);if(m>=0&&p<=m)return t.copy(r);let g=p*l-c*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(zs,a);let _=u*m-p*f;if(_<=0&&f-u>=0&&p-m>=0)return Rc.subVectors(r,s),a=(f-u)/(f-u+(p-m)),t.copy(s).addScaledVector(Rc,a);let x=1/(_+g+d);return o=g*x,a=d*x,t.copy(n).addScaledVector(Os,o).addScaledVector(zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function Ko(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ei.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ei.workingColorSpace){return this.r=e,this.g=t,this.b=n,ei.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ei.workingColorSpace){if(e=Nl(e,1),t=pn(t,0,1),n=pn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ko(o,r,e+1/3),this.g=Ko(o,r,e),this.b=Ko(o,r,e-1/3)}return ei.toWorkingColorSpace(this,s),this}setStyle(e,t=Xi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xi){let n=Hc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}copyLinearToSRGB(e){return this.r=Fo(e.r),this.g=Fo(e.g),this.b=Fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xi){return ei.fromWorkingColorSpace(dn.copy(this),e),Math.round(pn(dn.r*255,0,255))*65536+Math.round(pn(dn.g*255,0,255))*256+Math.round(pn(dn.b*255,0,255))}getHexString(e=Xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ei.workingColorSpace){ei.fromWorkingColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ei.workingColorSpace){return ei.fromWorkingColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Xi){ei.fromWorkingColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==Xi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Gr);let n=Do(qi.h,Gr.h,t),s=Do(qi.s,Gr.s,t),r=Do(qi.l,Gr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new rt;rt.NAMES=Hc;var jl=0,ro=class extends Gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jl++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Ja,this.side=sa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=Qa,this.blendEquation=$a,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=no,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ja&&(n.blending=this.blending),this.side!==sa&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ka&&(n.blendSrc=this.blendSrc),this.blendDst!==Qa&&(n.blendDst=this.blendDst),this.blendEquation!==$a&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==no&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ha=class extends ro{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ws,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new R,Wr=new he,Bn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gc,this.updateRanges=[],this.gpuType=Il,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wr.fromBufferAttribute(this,t),Wr.applyMatrix3(e),this.setXY(t,Wr.x,Wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=cr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),n=Ln(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),n=Ln(n,this.array),s=Ln(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),n=Ln(n,this.array),s=Ln(s,this.array),r=Ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gc&&(e.usage=this.usage),e}};var fa=class extends Bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var da=class extends Bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yl=0,Xn=new si,Qo=new Zi,Bs=new R,zn=new Li,dr=new Li,nn=new R,Zt=class i extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yl++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fl(e)?da:fa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Qo.lookAt(e),Qo.updateMatrix(),this.applyMatrix4(Qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ot(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];dr.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(zn.min,dr.min),zn.expandByPoint(nn),nn.addVectors(zn.max,dr.max),zn.expandByPoint(nn)):(zn.expandByPoint(dr.min),zn.expandByPoint(dr.max))}zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(nn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)nn.fromBufferAttribute(a,l),c&&(Bs.fromBufferAttribute(e,l),nn.add(Bs)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let G=0;G<n.count;G++)a[G]=new R,c[G]=new R;let l=new R,u=new R,f=new R,d=new he,p=new he,m=new he,g=new R,_=new R;function x(G,K,W){l.fromBufferAttribute(n,G),u.fromBufferAttribute(n,K),f.fromBufferAttribute(n,W),d.fromBufferAttribute(r,G),p.fromBufferAttribute(r,K),m.fromBufferAttribute(r,W),u.sub(l),f.sub(l),p.sub(d),m.sub(d);let F=1/(p.x*m.y-m.x*p.y);isFinite(F)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(F),_.copy(f).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(F),a[G].add(g),a[K].add(g),a[W].add(g),c[G].add(_),c[K].add(_),c[W].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let G=0,K=b.length;G<K;++G){let W=b[G],F=W.start,me=W.count;for(let ge=F,te=F+me;ge<te;ge+=3)x(e.getX(ge+0),e.getX(ge+1),e.getX(ge+2))}let T=new R,M=new R,C=new R,U=new R;function O(G){C.fromBufferAttribute(s,G),U.copy(C);let K=a[G];T.copy(K),T.sub(C.multiplyScalar(C.dot(K))).normalize(),M.crossVectors(U,K);let F=M.dot(c[G])<0?-1:1;o.setXYZW(G,T.x,T.y,T.z,F)}for(let G=0,K=b.length;G<K;++G){let W=b[G],F=W.start,me=W.count;for(let ge=F,te=F+me;ge<te;ge+=3)O(e.getX(ge+0)),O(e.getX(ge+1)),O(e.getX(ge+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,u=new R,f=new R;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),g=e.getX(d+1),_=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,_),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u),p=0,m=0;for(let g=0,_=c.length;g<_;g++){a.isInterleavedBufferAttribute?p=c[g]*a.data.stride+a.offset:p=c[g]*u;for(let x=0;x<u;x++)d[m++]=l[p++]}return new Bn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let d=l[u],p=e(d,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pc=new si,hs=new la,qr=new so,Ic=new R,Xr=new R,jr=new R,Yr=new R,ea=new R,Zr=new R,Lc=new R,Jr=new R,_r=class extends Zi{constructor(e=new Zt,t=new ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Zr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(ea.fromBufferAttribute(f,e),o?Zr.addScaledVector(ea,u):Zr.addScaledVector(ea.sub(t),u))}t.add(Zr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(qr.containsPoint(hs.origin)===!1&&(hs.intersectSphere(qr,Ic)===null||hs.origin.distanceToSquared(Ic)>(e.far-e.near)**2))&&(Pc.copy(r).invert(),hs.copy(e.ray).applyMatrix4(Pc),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let _=d[m],x=o[_.materialIndex],b=Math.max(_.start,p.start),T=Math.min(a.count,Math.min(_.start+_.count,p.start+p.count));for(let M=b,C=T;M<C;M+=3){let U=a.getX(M),O=a.getX(M+1),G=a.getX(M+2);s=$r(this,x,e,n,l,u,f,U,O,G),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let _=m,x=g;_<x;_+=3){let b=a.getX(_),T=a.getX(_+1),M=a.getX(_+2);s=$r(this,o,e,n,l,u,f,b,T,M),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let _=d[m],x=o[_.materialIndex],b=Math.max(_.start,p.start),T=Math.min(c.count,Math.min(_.start+_.count,p.start+p.count));for(let M=b,C=T;M<C;M+=3){let U=M,O=M+1,G=M+2;s=$r(this,x,e,n,l,u,f,U,O,G),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let _=m,x=g;_<x;_+=3){let b=_,T=_+1,M=_+2;s=$r(this,o,e,n,l,u,f,b,T,M),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function Zl(i,e,t,n,s,r,o,a){let c;if(e.side===Al?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===sa,a),c===null)return null;Jr.copy(a),Jr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Jr);return l<t.near||l>t.far?null:{distance:l,point:Jr.clone(),object:i}}function $r(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Xr),i.getVertexPosition(c,jr),i.getVertexPosition(l,Yr);let u=Zl(i,e,t,n,Xr,jr,Yr,Lc);if(u){let f=new R;ds.getBarycoord(Lc,Xr,jr,Yr,f),s&&(u.uv=ds.getInterpolatedAttribute(s,a,c,l,f,new he)),r&&(u.uv1=ds.getInterpolatedAttribute(r,a,c,l,f,new he)),o&&(u.normal=ds.getInterpolatedAttribute(o,a,c,l,f,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new R,materialIndex:0};ds.getNormal(Xr,jr,Yr,d.normal),u.face=d,u.barycoord=f}return u}var _i=class i extends Zt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],d=0,p=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(f,2));function m(g,_,x,b,T,M,C,U,O,G,K){let W=M/O,F=C/G,me=M/2,ge=C/2,te=U/2,Y=O+1,re=G+1,De=0,ae=0,le=new R;for(let $=0;$<re;$++){let ie=$*F-ge;for(let $e=0;$e<Y;$e++){let at=$e*W-me;le[g]=at*b,le[_]=ie*T,le[x]=te,l.push(le.x,le.y,le.z),le[g]=0,le[_]=0,le[x]=U>0?1:-1,u.push(le.x,le.y,le.z),f.push($e/O),f.push(1-$/G),De+=1}}for(let $=0;$<G;$++)for(let ie=0;ie<O;ie++){let $e=d+ie+Y*$,at=d+ie+Y*($+1),Oe=d+(ie+1)+Y*($+1),bt=d+(ie+1)+Y*$;c.push($e,at,bt),c.push(at,Oe,bt),ae+=6}a.addGroup(p,ae,K),p+=ae,d+=De}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Jl(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Un(i){let e={};for(let t=0;t<i.length;t++){let n=Jl(i[t]);for(let s in n)e[s]=n[s]}return e}var oo=class i extends Zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=e/a,d=t/c,p=[],m=[],g=[],_=[];for(let x=0;x<u;x++){let b=x*d-o;for(let T=0;T<l;T++){let M=T*f-r;m.push(M,-b,0),g.push(0,0,1),_.push(T/a),_.push(1-x/c)}}for(let x=0;x<c;x++)for(let b=0;b<a;b++){let T=b+l*x,M=b+l*(x+1),C=b+1+l*(x+1),U=b+1+l*x;p.push(T,M,U),p.push(M,C,U)}this.setIndex(p),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(g,3)),this.setAttribute("uv",new ot(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},$l=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kl=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ql=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,u0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,h0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,y0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,b0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,M0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w0="gl_FragColor = linearToOutputTexel( gl_FragColor );",C0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,D0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,G0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Z0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,J0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,K0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,su=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ru=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ou=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,au=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fu=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,du=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mu=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_u=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vu=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,yu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Su=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Au=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ru=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Uu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Du=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Nu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ou=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,zu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bu=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ku=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gu=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wu=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qu=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ju=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Zu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ju=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$u=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ku=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qu=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,th=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nh=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ih=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sh=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,rh=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,oh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ah=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ch=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lh=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uh=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,hh=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fh=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dh=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ph=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mh=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gh=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xh=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_h=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vh=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yh=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,bh=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mh=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sh=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eh=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Th=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ah=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wh=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ch=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rh=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,it={alphahash_fragment:$l,alphahash_pars_fragment:Kl,alphamap_fragment:Ql,alphamap_pars_fragment:e0,alphatest_fragment:t0,alphatest_pars_fragment:n0,aomap_fragment:i0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:o0,begin_vertex:a0,beginnormal_vertex:c0,bsdfs:l0,iridescence_fragment:u0,bumpmap_pars_fragment:h0,clipping_planes_fragment:f0,clipping_planes_pars_fragment:d0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:x0,color_pars_vertex:_0,color_vertex:v0,common:y0,cube_uv_reflection_fragment:b0,defaultnormal_vertex:M0,displacementmap_pars_vertex:S0,displacementmap_vertex:E0,emissivemap_fragment:T0,emissivemap_pars_fragment:A0,colorspace_fragment:w0,colorspace_pars_fragment:C0,envmap_fragment:R0,envmap_common_pars_fragment:P0,envmap_pars_fragment:I0,envmap_pars_vertex:L0,envmap_physical_pars_fragment:G0,envmap_vertex:U0,fog_vertex:D0,fog_pars_vertex:N0,fog_fragment:F0,fog_pars_fragment:O0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:B0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:V0,lights_pars_begin:H0,lights_toon_fragment:W0,lights_toon_pars_fragment:q0,lights_phong_fragment:X0,lights_phong_pars_fragment:j0,lights_physical_fragment:Y0,lights_physical_pars_fragment:Z0,lights_fragment_begin:J0,lights_fragment_maps:$0,lights_fragment_end:K0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:eu,logdepthbuf_pars_vertex:tu,logdepthbuf_vertex:nu,map_fragment:iu,map_pars_fragment:su,map_particle_fragment:ru,map_particle_pars_fragment:ou,metalnessmap_fragment:au,metalnessmap_pars_fragment:cu,morphinstance_vertex:lu,morphcolor_vertex:uu,morphnormal_vertex:hu,morphtarget_pars_vertex:fu,morphtarget_vertex:du,normal_fragment_begin:pu,normal_fragment_maps:mu,normal_pars_fragment:gu,normal_pars_vertex:xu,normal_vertex:_u,normalmap_pars_fragment:vu,clearcoat_normal_fragment_begin:yu,clearcoat_normal_fragment_maps:bu,clearcoat_pars_fragment:Mu,iridescence_pars_fragment:Su,opaque_fragment:Eu,packing:Tu,premultiplied_alpha_fragment:Au,project_vertex:wu,dithering_fragment:Cu,dithering_pars_fragment:Ru,roughnessmap_fragment:Pu,roughnessmap_pars_fragment:Iu,shadowmap_pars_fragment:Lu,shadowmap_pars_vertex:Uu,shadowmap_vertex:Du,shadowmask_pars_fragment:Nu,skinbase_vertex:Fu,skinning_pars_vertex:Ou,skinning_vertex:zu,skinnormal_vertex:Bu,specularmap_fragment:ku,specularmap_pars_fragment:Vu,tonemapping_fragment:Hu,tonemapping_pars_fragment:Gu,transmission_fragment:Wu,transmission_pars_fragment:qu,uv_pars_fragment:Xu,uv_pars_vertex:ju,uv_vertex:Yu,worldpos_vertex:Zu,background_vert:Ju,background_frag:$u,backgroundCube_vert:Ku,backgroundCube_frag:Qu,cube_vert:eh,cube_frag:th,depth_vert:nh,depth_frag:ih,distanceRGBA_vert:sh,distanceRGBA_frag:rh,equirect_vert:oh,equirect_frag:ah,linedashed_vert:ch,linedashed_frag:lh,meshbasic_vert:uh,meshbasic_frag:hh,meshlambert_vert:fh,meshlambert_frag:dh,meshmatcap_vert:ph,meshmatcap_frag:mh,meshnormal_vert:gh,meshnormal_frag:xh,meshphong_vert:_h,meshphong_frag:vh,meshphysical_vert:yh,meshphysical_frag:bh,meshtoon_vert:Mh,meshtoon_frag:Sh,points_vert:Eh,points_frag:Th,shadow_vert:Ah,shadow_frag:wh,sprite_vert:Ch,sprite_frag:Rh},fe={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Uc={basic:{uniforms:Un([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Un([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new rt(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Un([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Un([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Un([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new rt(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Un([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Un([fe.points,fe.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Un([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Un([fe.common,fe.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Un([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Un([fe.sprite,fe.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:Un([fe.common,fe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:Un([fe.lights,fe.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Uc.physical={uniforms:Un([Uc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var fs=(1+Math.sqrt(5))/2,ks=1/fs,$f=[new R(-fs,ks,0),new R(fs,ks,0),new R(-ks,0,fs),new R(ks,0,fs),new R(0,fs,-ks),new R(0,fs,ks),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];var Kf=new Float32Array(16),Qf=new Float32Array(9),ed=new Float32Array(4);var td={[ec]:tc,[nc]:rc,[ic]:oc,[no]:sc,[tc]:ec,[rc]:nc,[oc]:ic,[sc]:no};var ao=class extends Zi{constructor(){super(),this.isGroup=!0,this.type="Group"}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new he:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,s=[],r=[],o=[],a=new R,c=new si;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(pn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(pn(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},vr=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*u-p*f+this.aX,l=d*f+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pa=class extends vr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ua(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,p*=u,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Kr=new R,ta=new Ua,na=new Ua,ia=new Ua,qs=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Kr.subVectors(s[0],s[1]).add(s[0]),l=Kr);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Kr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Kr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p);g<1e-4&&(g=1),m<1e-4&&(m=g),_<1e-4&&(_=g),ta.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,m,g,_),na.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,m,g,_),ia.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,m,g,_)}else this.curveType==="catmullrom"&&(ta.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),na.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),ia.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return n.set(ta.calc(c),na.calc(c),ia.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dc(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Ph(i,e){let t=1-i;return t*t*e}function Ih(i,e){return 2*(1-i)*i*e}function Lh(i,e){return i*i*e}function pr(i,e,t,n){return Ph(i,e)+Ih(i,t)+Lh(i,n)}function Uh(i,e){let t=1-i;return t*t*t*e}function Dh(i,e){let t=1-i;return 3*t*t*i*e}function Nh(i,e){return 3*(1-i)*i*i*e}function Fh(i,e){return i*i*i*e}function mr(i,e,t,n,s){return Uh(i,e)+Dh(i,t)+Nh(i,n)+Fh(i,s)}var co=class extends jn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(e,s.x,r.x,o.x,a.x),mr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ma=class extends jn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(e,s.x,r.x,o.x,a.x),mr(e,s.y,r.y,o.y,a.y),mr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends jn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends jn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends jn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(pr(e,s.x,r.x,o.x),pr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends jn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(pr(e,s.x,r.x,o.x),pr(e,s.y,r.y,o.y),pr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Dc(a,c.x,l.x,u.x,f.x),Dc(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},_a=Object.freeze({__proto__:null,ArcCurve:pa,CatmullRomCurve3:qs,CubicBezierCurve:co,CubicBezierCurve3:ma,EllipseCurve:vr,LineCurve:lo,LineCurve3:ga,QuadraticBezierCurve:uo,QuadraticBezierCurve3:xa,SplineCurve:ho}),va=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _a[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new _a[s.type]().fromJSON(s))}return this}},Ji=class extends va{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lo(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new uo(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new co(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ho(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new vr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var fo=class i extends Zt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new R,u=new he;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let p=n+f/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$i=class i extends Zt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],p=[],m=0,g=[],_=n/2,x=0;b(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new ot(f,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(p,2));function b(){let M=new R,C=new R,U=0,O=(t-e)/n;for(let G=0;G<=r;G++){let K=[],W=G/r,F=W*(t-e)+e;for(let me=0;me<=s;me++){let ge=me/s,te=ge*c+a,Y=Math.sin(te),re=Math.cos(te);C.x=F*Y,C.y=-W*n+_,C.z=F*re,f.push(C.x,C.y,C.z),M.set(Y,O,re).normalize(),d.push(M.x,M.y,M.z),p.push(ge,1-W),K.push(m++)}g.push(K)}for(let G=0;G<s;G++)for(let K=0;K<r;K++){let W=g[K][G],F=g[K+1][G],me=g[K+1][G+1],ge=g[K][G+1];e>0&&(u.push(W,F,ge),U+=3),t>0&&(u.push(F,me,ge),U+=3)}l.addGroup(x,U,0),x+=U}function T(M){let C=m,U=new he,O=new R,G=0,K=M===!0?e:t,W=M===!0?1:-1;for(let me=1;me<=s;me++)f.push(0,_*W,0),d.push(0,W,0),p.push(.5,.5),m++;let F=m;for(let me=0;me<=s;me++){let te=me/s*c+a,Y=Math.cos(te),re=Math.sin(te);O.x=K*re,O.y=_*W,O.z=K*Y,f.push(O.x,O.y,O.z),d.push(0,W,0),U.x=Y*.5+.5,U.y=re*.5*W+.5,p.push(U.x,U.y),m++}for(let me=0;me<s;me++){let ge=C+me,te=F+me;M===!0?u.push(te,te+1,ge):u.push(te+1,te,ge),G+=3}l.addGroup(x,G,M===!0?1:2),x+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var mn=class extends Ji{constructor(e){super(e),this.uuid=Zs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ji().fromJSON(s))}return this}},Oh={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Gc(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,d,p;if(n&&(r=Hh(i,e,r,t)),i.length>80*t){a=l=i[0],c=u=i[1];for(let m=t;m<s;m+=t)f=i[m],d=i[m+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>u&&(u=d);p=Math.max(l-a,u-c),p=p!==0?32767/p:0}return yr(r,o,t,a,c,p,0),o}};function Gc(i,e,t,n,s){let r,o;if(s===Qh(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Nc(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Nc(r,i[r],i[r+1],o);return o&&go(o,o.next)&&(Mr(o),o=o.next),o}function ps(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(go(t,t.next)||Lt(t.prev,t,t.next)===0)){if(Mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function yr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&jh(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Bh(i,n,s,r):zh(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Mr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=kh(ps(i),e,t),yr(i,e,t,n,s,r,2)):o===2&&Vh(i,e,t,n,s,r):yr(ps(i),e,t,n,s,r,1);break}}}function zh(i){let e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=f&&m.y<=p&&Vs(s,a,r,c,o,l,m.x,m.y)&&Lt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Bh(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Lt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,d=o.y,p=a<c?a<l?a:l:c<l?c:l,m=u<f?u<d?u:d:f<d?f:d,g=a>c?a>l?a:l:c>l?c:l,_=u>f?u>d?u:d:f>d?f:d,x=ya(p,m,e,t,n),b=ya(g,_,e,t,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=x&&M&&M.z<=b;){if(T.x>=p&&T.x<=g&&T.y>=m&&T.y<=_&&T!==s&&T!==o&&Vs(a,u,c,f,l,d,T.x,T.y)&&Lt(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=p&&M.x<=g&&M.y>=m&&M.y<=_&&M!==s&&M!==o&&Vs(a,u,c,f,l,d,M.x,M.y)&&Lt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=x;){if(T.x>=p&&T.x<=g&&T.y>=m&&T.y<=_&&T!==s&&T!==o&&Vs(a,u,c,f,l,d,T.x,T.y)&&Lt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=b;){if(M.x>=p&&M.x<=g&&M.y>=m&&M.y<=_&&M!==s&&M!==o&&Vs(a,u,c,f,l,d,M.x,M.y)&&Lt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function kh(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!go(s,r)&&Wc(s,n,n.next,r)&&br(s,r)&&br(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Mr(n),Mr(n.next),n=i=r),n=n.next}while(n!==i);return ps(n)}function Vh(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jh(o,a)){let c=qc(o,a);o=ps(o,o.next),c=ps(c,c.next),yr(o,e,t,n,s,r,0),yr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Hh(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Gc(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Zh(l));for(s.sort(Gh),r=0;r<s.length;r++)t=Wh(s[r],t);return t}function Gh(i,e){return i.x-e.x}function Wh(i,e){let t=qh(i,e);if(!t)return e;let n=qc(t,i);return ps(n,n.next),ps(t,t.next)}function qh(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,f;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Vs(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),br(t,i)&&(f<u||f===u&&(t.x>s.x||t.x===s.x&&Xh(s,t)))&&(s=t,u=f)),t=t.next;while(t!==a);return s}function Xh(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function jh(i,e,t,n){let s=i;do s.z===0&&(s.z=ya(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yh(s)}function Yh(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function ya(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zh(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Vs(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Jh(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$h(i,e)&&(br(i,e)&&br(e,i)&&Kh(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||go(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function go(i,e){return i.x===e.x&&i.y===e.y}function Wc(i,e,t,n){let s=eo(Lt(i,e,t)),r=eo(Lt(i,e,n)),o=eo(Lt(t,n,i)),a=eo(Lt(t,n,e));return!!(s!==r&&o!==a||s===0&&Qr(i,t,e)||r===0&&Qr(i,n,e)||o===0&&Qr(t,i,n)||a===0&&Qr(t,e,n))}function Qr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function eo(i){return i>0?1:i<0?-1:0}function $h(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Wc(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function br(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function Kh(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qc(i,e){let t=new ba(i.i,i.x,i.y),n=new ba(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nc(i,e,t,n){let s=new ba(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ba(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qh(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ji=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Fc(e),Oc(n,e);let o=e.length;t.forEach(Fc);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Oc(n,t[c]);let a=Oh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Fc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Oc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ui=class i extends Zt{constructor(e=new mn([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:ef,T,M=!1,C,U,O,G;x&&(T=x.getSpacedPoints(u),M=!0,d=!1,C=x.computeFrenetFrames(u,!1),U=new R,O=new R,G=new R),d||(_=0,p=0,m=0,g=0);let K=a.extractPoints(l),W=K.shape,F=K.holes;if(!ji.isClockWise(W)){W=W.reverse();for(let k=0,J=F.length;k<J;k++){let ne=F[k];ji.isClockWise(ne)&&(F[k]=ne.reverse())}}let ge=ji.triangulateShape(W,F),te=W;for(let k=0,J=F.length;k<J;k++){let ne=F[k];W=W.concat(ne)}function Y(k,J,ne){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(J,ne)}let re=W.length,De=ge.length;function ae(k,J,ne){let Se,A,y,v=k.x-J.x,I=k.y-J.y,P=ne.x-k.x,E=ne.y-k.y,z=v*v+I*I,B=v*E-I*P;if(Math.abs(B)>Number.EPSILON){let q=Math.sqrt(z),Ue=Math.sqrt(P*P+E*E),Ne=J.x-I/q,wt=J.y+v/q,ct=ne.x-E/Ue,lt=ne.y+P/Ue,yt=((ct-Ne)*E-(lt-wt)*P)/(v*E-I*P);Se=Ne+v*yt-k.x,A=wt+I*yt-k.y;let Gn=Se*Se+A*A;if(Gn<=2)return new he(Se,A);y=Math.sqrt(Gn/2)}else{let q=!1;v>Number.EPSILON?P>Number.EPSILON&&(q=!0):v<-Number.EPSILON?P<-Number.EPSILON&&(q=!0):Math.sign(I)===Math.sign(E)&&(q=!0),q?(Se=-I,A=v,y=Math.sqrt(z)):(Se=v,A=I,y=Math.sqrt(z/2))}return new he(Se/y,A/y)}let le=[];for(let k=0,J=te.length,ne=J-1,Se=k+1;k<J;k++,ne++,Se++)ne===J&&(ne=0),Se===J&&(Se=0),le[k]=ae(te[k],te[ne],te[Se]);let $=[],ie,$e=le.concat();for(let k=0,J=F.length;k<J;k++){let ne=F[k];ie=[];for(let Se=0,A=ne.length,y=A-1,v=Se+1;Se<A;Se++,y++,v++)y===A&&(y=0),v===A&&(v=0),ie[Se]=ae(ne[Se],ne[y],ne[v]);$.push(ie),$e=$e.concat(ie)}for(let k=0;k<_;k++){let J=k/_,ne=p*Math.cos(J*Math.PI/2),Se=m*Math.sin(J*Math.PI/2)+g;for(let A=0,y=te.length;A<y;A++){let v=Y(te[A],le[A],Se);vt(v.x,v.y,-ne)}for(let A=0,y=F.length;A<y;A++){let v=F[A];ie=$[A];for(let I=0,P=v.length;I<P;I++){let E=Y(v[I],ie[I],Se);vt(E.x,E.y,-ne)}}}let at=m+g;for(let k=0;k<re;k++){let J=d?Y(W[k],$e[k],at):W[k];M?(O.copy(C.normals[0]).multiplyScalar(J.x),U.copy(C.binormals[0]).multiplyScalar(J.y),G.copy(T[0]).add(O).add(U),vt(G.x,G.y,G.z)):vt(J.x,J.y,0)}for(let k=1;k<=u;k++)for(let J=0;J<re;J++){let ne=d?Y(W[J],$e[J],at):W[J];M?(O.copy(C.normals[k]).multiplyScalar(ne.x),U.copy(C.binormals[k]).multiplyScalar(ne.y),G.copy(T[k]).add(O).add(U),vt(G.x,G.y,G.z)):vt(ne.x,ne.y,f/u*k)}for(let k=_-1;k>=0;k--){let J=k/_,ne=p*Math.cos(J*Math.PI/2),Se=m*Math.sin(J*Math.PI/2)+g;for(let A=0,y=te.length;A<y;A++){let v=Y(te[A],le[A],Se);vt(v.x,v.y,f+ne)}for(let A=0,y=F.length;A<y;A++){let v=F[A];ie=$[A];for(let I=0,P=v.length;I<P;I++){let E=Y(v[I],ie[I],Se);M?vt(E.x,E.y+T[u-1].y,T[u-1].x+ne):vt(E.x,E.y,f+ne)}}}Oe(),bt();function Oe(){let k=s.length/3;if(d){let J=0,ne=re*J;for(let Se=0;Se<De;Se++){let A=ge[Se];et(A[2]+ne,A[1]+ne,A[0]+ne)}J=u+_*2,ne=re*J;for(let Se=0;Se<De;Se++){let A=ge[Se];et(A[0]+ne,A[1]+ne,A[2]+ne)}}else{for(let J=0;J<De;J++){let ne=ge[J];et(ne[2],ne[1],ne[0])}for(let J=0;J<De;J++){let ne=ge[J];et(ne[0]+re*u,ne[1]+re*u,ne[2]+re*u)}}n.addGroup(k,s.length/3-k,0)}function bt(){let k=s.length/3,J=0;Gt(te,J),J+=te.length;for(let ne=0,Se=F.length;ne<Se;ne++){let A=F[ne];Gt(A,J),J+=A.length}n.addGroup(k,s.length/3-k,1)}function Gt(k,J){let ne=k.length;for(;--ne>=0;){let Se=ne,A=ne-1;A<0&&(A=k.length-1);for(let y=0,v=u+_*2;y<v;y++){let I=re*y,P=re*(y+1),E=J+Se+I,z=J+A+I,B=J+A+P,q=J+Se+P;en(E,z,B,q)}}}function vt(k,J,ne){c.push(k),c.push(J),c.push(ne)}function et(k,J,ne){At(k),At(J),At(ne);let Se=s.length/3,A=b.generateTopUV(n,s,Se-3,Se-2,Se-1);Ke(A[0]),Ke(A[1]),Ke(A[2])}function en(k,J,ne,Se){At(k),At(J),At(Se),At(J),At(ne),At(Se);let A=s.length/3,y=b.generateSideWallUV(n,s,A-6,A-3,A-2,A-1);Ke(y[0]),Ke(y[1]),Ke(y[3]),Ke(y[1]),Ke(y[2]),Ke(y[3])}function At(k){s.push(c[k*3+0]),s.push(c[k*3+1]),s.push(c[k*3+2])}function Ke(k){r.push(k.x),r.push(k.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _a[s.type]().fromJSON(s)),new i(n,e.options)}},ef={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new he(r,o),new he(a,c),new he(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[s*3],p=e[s*3+1],m=e[s*3+2],g=e[r*3],_=e[r*3+1],x=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new he(o,1-c),new he(l,1-f),new he(d,1-m),new he(g,1-x)]:[new he(a,1-c),new he(u,1-f),new he(p,1-m),new he(_,1-x)]}};function tf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Sr=class i extends Zt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],f=e,d=(t-e)/s,p=new R,m=new he;for(let g=0;g<=s;g++){for(let _=0;_<=n;_++){let x=r+_/n*o;p.x=f*Math.cos(x),p.y=f*Math.sin(x),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,u.push(m.x,m.y)}f+=d}for(let g=0;g<s;g++){let _=g*(n+1);for(let x=0;x<n;x++){let b=x+_,T=b,M=b+n+1,C=b+n+2,U=b+1;a.push(T,M,U),a.push(M,C,U)}}this.setIndex(a),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Di=class i extends Zt{constructor(e=new mn([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(r,3)),this.setAttribute("uv",new ot(o,2));function l(u){let f=s.length/3,d=u.extractPoints(t),p=d.shape,m=d.holes;ji.isClockWise(p)===!1&&(p=p.reverse());for(let _=0,x=m.length;_<x;_++){let b=m[_];ji.isClockWise(b)===!0&&(m[_]=b.reverse())}let g=ji.triangulateShape(p,m);for(let _=0,x=m.length;_<x;_++){let b=m[_];p=p.concat(b)}for(let _=0,x=p.length;_<x;_++){let b=p[_];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let _=0,x=g.length;_<x;_++){let b=g[_],T=b[0]+f,M=b[1]+f,C=b[2]+f;n.push(T,M,C),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return nf(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function nf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Xs=class i extends Zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new R,d=new R,p=[],m=[],g=[],_=[];for(let x=0;x<=n;x++){let b=[],T=x/n,M=0;x===0&&o===0?M=.5/t:x===n&&c===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){let U=C/t;f.x=-e*Math.cos(s+U*r)*Math.sin(o+T*a),f.y=e*Math.cos(o+T*a),f.z=e*Math.sin(s+U*r)*Math.sin(o+T*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),_.push(U+M,1-T),b.push(l++)}u.push(b)}for(let x=0;x<n;x++)for(let b=0;b<t;b++){let T=u[x][b+1],M=u[x][b],C=u[x+1][b],U=u[x+1][b+1];(x!==0||o>0)&&p.push(T,M,U),(x!==n-1||c<Math.PI)&&p.push(M,C,U)}this.setIndex(p),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(g,3)),this.setAttribute("uv",new ot(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var js=class i extends Zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new R,f=new R,d=new R;for(let p=0;p<=n;p++)for(let m=0;m<=s;m++){let g=m/s*r,_=p/n*Math.PI*2;f.x=(e+t*Math.cos(_))*Math.cos(g),f.y=(e+t*Math.cos(_))*Math.sin(g),f.z=t*Math.sin(_),a.push(f.x,f.y,f.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=s;m++){let g=(s+1)*p+m-1,_=(s+1)*(p-1)+m-1,x=(s+1)*(p-1)+m,b=(s+1)*p+m;o.push(g,_,b),o.push(_,x,b)}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var po=class extends ro{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ws,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function to(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function sf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ys=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ma=class extends Ys{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uc:r=e,a=2*t-n;break;case hc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case uc:o=e,c=2*n-t;break;case hc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),g=m*m,_=g*m,x=-d*_+2*d*g-d*m,b=(1+d)*_+(-1.5-2*d)*g+(-.5+d)*m+1,T=(-1-p)*_+(1.5+p)*g+.5*m,M=p*_-p*g;for(let C=0;C!==a;++C)r[C]=x*o[u+C]+b*o[l+C]+T*o[c+C]+M*o[f+C];return r}},Sa=class extends Ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),f=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*u;return r}},Ea=class extends Ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ri=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=to(t,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:to(e.times,Array),values:to(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ma(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case io:t=this.InterpolantFactoryMethodDiscrete;break;case ra:t=this.InterpolantFactoryMethodLinear;break;case Uo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return ra;case this.InterpolantFactoryMethodSmooth:return Uo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&sf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,d=f-n,p=f+n;for(let m=0;m!==n;++m){let g=t[f+m];if(g!==t[d+m]||g!==t[p+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=ra;var ms=class extends ri{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=io;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends ri{};Ta.prototype.ValueTypeName="color";var Aa=class extends ri{};Aa.prototype.ValueTypeName="number";var wa=class extends Ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Yi.slerpFlat(r,0,o,l-a,o,l,c);return r}},mo=class extends ri{InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}};mo.prototype.ValueTypeName="quaternion";mo.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends ri{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=io;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends ri{};Ca.prototype.ValueTypeName="vector";var Ra=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],m=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null}}},rf=new Ra,Pa=class{constructor(e){this.manager=e!==void 0?e:rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Da="\\[\\]\\.:\\/",of=new RegExp("["+Da+"]","g"),Na="[^"+Da+"]",af="[^"+Da.replace("\\.","")+"]",cf=/((?:WC+[\/:])*)/.source.replace("WC",Na),lf=/(WCOD+)?/.source.replace("WCOD",af),uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Na),hf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Na),ff=new RegExp("^"+cf+lf+uf+hf+"$"),df=["material","materials","bones","map"],Ia=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(of,"")}static parseTrackName(e){let t=ff.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);df.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Ia;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nd=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zc);var Er=new R;function Yn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Er.copy(e),Er[n]=0,Er.normalize();let l=.5*o/(o+a),u=1-Er.angleTo(i)/c;return Math.sign(Er[t])===1?u*l:a/(o+a)+l+l*(1-u)}var xo=class extends _i{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new R,c=new R,l=new R(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,m=new R,g=.5/s;for(let _=0,x=0;_<u.length;_+=3,x+=2)switch(a.fromArray(u,_),c.copy(a),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[_+0]=l.x*Math.sign(a.x)+c.x*r,u[_+1]=l.y*Math.sign(a.y)+c.y*r,u[_+2]=l.z*Math.sign(a.z)+c.z*r,f[_+0]=c.x,f[_+1]=c.y,f[_+2]=c.z,Math.floor(_/p)){case 0:m.set(1,0,0),d[x+0]=Yn(m,c,"z","y",r,n),d[x+1]=1-Yn(m,c,"y","z",r,t);break;case 1:m.set(-1,0,0),d[x+0]=1-Yn(m,c,"z","y",r,n),d[x+1]=1-Yn(m,c,"y","z",r,t);break;case 2:m.set(0,1,0),d[x+0]=1-Yn(m,c,"x","z",r,e),d[x+1]=Yn(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),d[x+0]=1-Yn(m,c,"x","z",r,e),d[x+1]=1-Yn(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),d[x+0]=1-Yn(m,c,"x","y",r,e),d[x+1]=1-Yn(m,c,"y","x",r,t);break;case 5:m.set(0,0,-1),d[x+0]=Yn(m,c,"x","y",r,e),d[x+1]=1-Yn(m,c,"y","x",r,t);break}}};var{sin:w,cos:N,sqrt:kn,abs:Ft,max:tt,min:Js,PI:L,exp:Xc,pow:_o}=Math,de=2*L,Zn=(i,e=0,t=1)=>tt(e,Js(t,i)),Ot=(i,e,t)=>i+(e-i)*t,Ge=(i=0,e=0,t=0)=>new R(i,e,t);function Xe(i){return i=Zn(i),i*i*(3-2*i)}var Ki=(i,e)=>Math.sign(i)*_o(Ft(i),e);function ye(i,e="",t=0,n=0,s=0){let r=new ao;return r.position.set(t,n,s),r.name=e,i?.add(r),r}var jc=new po({vertexColors:!0,roughness:.82});function ze(i,e,t,n=0,s=0,r=0){e.index||e.setIndex(Array.from({length:e.attributes.position.count},(l,u)=>u)),e.attributes.normal||e.computeVertexNormals(),e.deleteAttribute("uv"),e.clearGroups();let o=e.attributes.position,a=new Float32Array(o.count*3);if(typeof t=="function")for(let l=0;l<o.count;l++)t(o.getX(l),o.getY(l),o.getZ(l),l).toArray(a,l*3);else{let l=new rt(t);for(let u=0;u<o.count;u++)l.toArray(a,u*3)}e.setAttribute("color",new Bn(a,3));let c=new _r(e,jc);return c.position.set(n,s,r),i.add(c),c}var xs=1;function Fa(i,e){let t=xs;try{return xs=i,e()}finally{xs=t}}var _s=(i,e)=>xs===1?i:Math.max(e,Math.round(i*xs));function S(i,e,t,n,s,r,o=r,a=r,c=14){c=_s(c,6);let l=new Xs(1,c,tt(xs<.6?4:6,Math.floor(c*.67)));return l.scale(r,o,a),ze(i,l,e,t,n,s)}function h(i,e,t,n,s,r,o,a,c=0){return ze(i,c&&xs>.64?new xo(r,o,a,1,c):new _i(r,o,a),e,t,n,s)}function Be(i,e,t,n,s,r,o,a=28,c=de){return ze(i,new js(r,o,_s(7,4),_s(a,9),c),e,t,n,s)}function Rt(i,e,t,n=!0,s=new Zt){let r=n?i:i+1,o=s.attributes.position?.array||new Float32Array(r*(e+1)*3);for(let a=0,c=0;a<=e;a++)for(let l=0;l<r;l++,c+=3){let u=t(l/i,a/e,l,a);o[c]=u[0],o[c+1]=u[1],o[c+2]=u[2]}if(!s.index){let a=[];for(let c=0;c<e;c++)for(let l=0;l<i;l++){let u=r*c+l,f=r*c+(l+1)%r;a.push(u,f,u+r,f,f+r,u+r)}s.setIndex(a),s.setAttribute("position",new Bn(o,3))}return s.attributes.position.needsUpdate=!0,s.computeVertexNormals(),s}function Qi(i,e){let t=i.length-1,n=Zn(e)*t,s=Js(t-1,Math.floor(n)),r=n-s,o=i[tt(0,s-1)],a=i[s],c=i[s+1],l=i[Js(t,s+2)];return a.map((u,f)=>{let d=c[f],p=(d-o[f])*.5,m=(l[f]-u)*.5;return u+r*(p+r*(3*(d-u)-2*p-m+r*(2*(u-d)+p+m)))})}function V(i,e,t,n=28,s=2,r=1,o=null){n=_s(n,8),s=_s(s,1);let a=t.map(([f,d,p=d,m=0,g=0])=>[f,d,p,m,g]),c=(a.length-1)*s,l=Array.from({length:c+1},(f,d)=>Qi(a,d/c)),u=Rt(n,c,(f,d,p,m)=>{let[g,_,x,b,T]=l[m],M=de*f,C=[T+tt(1e-5,_)*Ki(w(M),r),g,b+tt(1e-5,x)*Ki(N(M),r)];return o?o(...C,M,d):C});return ze(i,u,e)}function Ye(i,e,t,n=[0,0,1],s=10,r=3){s=_s(s,4),r=_s(r,1);let o=t.map(([f,d,p,m,g=m])=>[f,d,p,m,g]),a=(o.length-1)*r,c=Array.from({length:a+1},(f,d)=>Qi(o,d/a)),l=Ge(...n).normalize(),u=c.map((f,d)=>{let p=Ge(...c[Js(a,d+1)]).sub(Ge(...c[tt(0,d-1)])).normalize();Ft(p.dot(l))>.999&&(l=Ft(p.x)<.95?Ge(1,0,0):Ge(0,1,0));let m=Ge().crossVectors(p,l).normalize(),g=Ge().crossVectors(m,p).normalize();return l=g,[m,g]});return ze(i,Rt(s,a,(f,d,p,m)=>{let[g,_,x,b,T]=c[m],[M,C]=u[m],U=w(de*f)*tt(1e-5,b),O=N(de*f)*tt(1e-5,T);return[g+M.x*U+C.x*O,_+M.y*U+C.y*O,x+M.z*U+C.z*O]}),e)}function Z(i,e,t,n=.003,s=8,r=2){return Ye(i,e,t.map(o=>[...o,n]),[0,0,1],s,r)}function Tr(i){for(let l of i.children.slice())l.isGroup&&Tr(l);let e=i.children.filter(l=>l.isMesh&&!l.userData.flex);if(!e.length)return;let t=0,n=0;for(let l of e)t+=l.geometry.attributes.position.count,n+=l.geometry.index.count;let s=new Zt;for(let l of["position","normal","color"])s.setAttribute(l,new Bn(new Float32Array(3*t),3));let r=new(t>65535?Uint32Array:Uint16Array)(n),o=0,a=0;for(let l of e){l.updateMatrix(),l.geometry.applyMatrix4(l.matrix);let u=l.geometry;for(let f in s.attributes)s.attributes[f].array.set(u.attributes[f].array,3*a);for(let f of u.index.array)r[o++]=f+a;a+=u.attributes.position.count,i.remove(l),u.dispose()}s.setIndex(new Bn(r,1));let c=new _r(s,jc);c.name=i.name+"_malla",i.add(c)}function vo(i,e,t,n){let s=ze(i,e,t);return s.frustumCulled=!1,s.userData.flex=!0,s.name=n,s}function vs(i,e){let{position:t,color:n}=i.geometry.attributes,s=new rt;for(let r=0;r<t.count;r++)e(s.fromBufferAttribute(n,r),t.getX(r),t.getY(r),t.getZ(r),r).toArray(n.array,r*3);return i}var Sn=[-1,1],pf="#ffbd39",yi="#fff1d7";function Yc(i,e,t,n,s,r){let{n:o,lejos:a,fino:c,bola:l,tira:u,hilo:f,aro:d,tono:p}=r,m=s.variante??0,g=m%2?-1:1,_=[2,5,8].includes(m),x=m%3===1?s.colores?.coat??n:m%3===2?s.colores?.shoe??n:n,b=p(t,"#ffb67d",.14),T=p(t,"#ffd0a0",.29),M=p(t,"#171222",.42),C=m===6||m===9?x:b,U=[6,8,10,16,17,18,19].includes(e),O=p(x,"#1f1830",.3),G=[];function K(y,v,I,P,E,z=.04){let B=ye(y,v,I,P,E);return G.push([B,z]),B}let W=(y,v,I,P=36,E=null)=>V(y,v,I,o(P,Math.ceil(.66*P),16),o(2,2,1),1,E);function F(y,v,I,P=[0,0,1],E=12,z=3){return u(i,v,I.map(([B,...q])=>[B*y,...q]),[y*P[0],P[1],P[2]],E,z)}let me=[3,9,13,15,19,23].includes(e),ge=me?.224:.227,te=me?.24:.244,Y=w(1.3*e),re=Rt(o(58,36,22),o(18,12,8),(y,v)=>{let I=de*y,P=N(I),E=w(I),z=1.76-.7*P+([22,24,29].includes(e)?.39:-.19)*tt(0,P)**4-.08*+me+.04*Y*E,B=(1-v)*z+.002,q=1+.014*N(I*14+.9*v)*w(B)-.16*(1-Xe(v*8));return[ge*q*w(B)*E,.019+te*N(B)*q,-.013+.213*q*w(B)*P+.034*tt(0,-P)*(1-Xe(v*7))]});ze(i,re,me?M:t);function De(y=.003){for(let v of Sn)F(v,t,[[.136,.14,.079,.02],[.175,.087,.086,.033],[.19,.033,.069,.024],[.184,-y,.057,.006]],[.6,0,1])}function ae(y=1){for(let v of Sn){let I=K(i,"Mech\xF3n"+v,v*.181,.1,.11,.042);u(I,v<0?t:b,[[0,.026,0,.01],[.013*v,-.028,.003,.021,.024],[.004*v,-.103*y,.003,.014],[.014*v,-.151*y,.001,.009],[.002*v,-.19*y,.003,1e-4]],[0,0,1],10,3)}}function le(y=g,v=0){F(y,t,[[.086,.203,.068,.023],[.025,.191,.13,.083,.059],[-.065,.15-v,.171,.071,.055],[-.149,.098-v,.133,.051,.041],[-.191,.033-v,.089,.01]],[0,.36,1],16,4),F(y,C,[[.077,.213,.073,.005],[-.018,.197,.161,.039,.026],[-.108,.147-v,.176,.042,.026],[-.175,.084-v,.136,.019,.015],[-.198,.068-v,.104,.001]],[0,.4,1],12,4),F(y,t,[[.058,.211,.067,.008],[.101,.161,.146,.059,.046],[.16,.109,.137,.052,.036],[.193,.071,.086,.026],[.198,.029,.064,.005]],[0,0,1],14,4),c&&(F(y,T,[[.056,.208,.12,.001],[-.022,.183,.2,.005],[-.109,.136-v,.201,.004],[-.161,.093-v,.169,.001]],[0,0,1],7,4),F(y,T,[[.112,.203,.131,.001],[.152,.155,.157,.004],[.191,.096,.135,.001]],[0,0,1],7,4))}function $(y=g){for(let v=0;v<2;v++)f(i,v?yi:x,[[y*(.126+v*.014),.126-v*.018,.198-v*.007],[y*(.153+v*.012),.134-v*.018,.185-v*.008],[y*(.178+v*.009),.141-v*.018,.156-v*.009]],.0055,8)}function ie(y=g,v=.172,I=.14,P=.179){let E=ye(i,"Flor",y*v,I,P);E.rotation.y=y*.58;for(let z=0;z<6;z++){let B=de*z/6;l(E,yi,.028*w(B),.028*N(B),0,.014,.024,.009,9).rotation.z=-B}l(E,x,0,0,.009,.021,.021,.01,12)}function $e(y,v,I,P){let E=ye(i,"Lazo",v,I,P);E.rotation.y=y*.42;for(let z of Sn)l(E,x,z*.036,z*y*.014,-.004,.039,.029,.016,12).rotation.z=z*.2+y*.21,a||(l(E,O,z*.025,z*y*.009,.008,.019,.011,.005,8).rotation.z=y*.35);l(E,x,0,0,.009,.019,.021,.013,12)}function at(y=.005){for(let v of Sn)F(v,t,[[-.012,.205,.068,.025],[.041,.202,.132,.058,.051],[.105,.159+y,.148,.069,.056],[.175,.087,.112,.045,.034],[.19,.007,.093,.002]],[.45,.15,1],14,4),a||F(v,U&&v===g?x:b,[[0,.211,.121,.001],[.073,.183,.195,.012,.006],[.146,.126,.176,.009,.005],[.19,.051,.135,.001]],[.3,.1,1],9,3)}function Oe(y=.071){let v=Rt(o(34,22,12),o(14,10,6),(I,P)=>{let E=2.18*(I-.5),z=w(E),B=N(E),q=Js(1,P*1.12),Ue=y-.017*E*E+.004*N(E*14)-.004*w(E*7),Ne=(1-q)*Math.acos((Ue-.018)/.241)+.01,wt=1-.2*(1-Xe(12*P))+.012*N(14*E);return[.231*z*w(Ne)*wt,Ot(Ue,.018+.241*N(Ne),Xe(P*10)),-.006+.23*B*w(Ne)*wt]},!1);ze(i,v,t)}function bt(y=g,v=0){F(y,t,[[-.148,.117,.09,.014],[-.078,.183,.124,.063],[.009,.207+v,.122,.083],[.119,.179+v,.094,.083],[.169,.102,.097,.027],[.193,.053,.071,.003]],[0,.35,1],15,4),F(y,t,[[.091,.186,.097,.028],[.047,.173+v,.167,.067,.055],[-.064,.148,.181,.069,.046],[-.15,.119,.13,.042],[-.19,.078,.079,.003]],[0,.33,1],14,4),F(y,C,[[.098,.21,.14,.001],[.019,.208+v,.199,.024,.018],[-.086,.165,.211,.024,.015],[-.148,.13,.169,.007],[-.171,.104,.118,1e-4]],[.1,.5,1],11,4)}function Gt(y=g){bt(y,.021),F(y,t,[[.047,.235,.063,.035],[.071,.239,.142,.068],[.001,.189,.197,.067,.047],[-.092,.17,.181,.066,.044],[-.163,.187,.12,.044],[-.179,.212,.094,.001]],[.1,.6,1],14,4),F(y,C,[[.071,.243,.15,.001],[.013,.215,.241,.018,.009],[-.069,.191,.228,.014,.01],[-.14,.18,.17,.001]],[.1,.5,1],9,4)}function vt(y=g){F(y,t,[[.135,.174,.077,.034],[.054,.19,.139,.063,.055],[-.025,.154,.177,.084,.055],[-.119,.083,.16,.056,.04],[-.166,.014,.129,.024],[-.161,-.055,.127,.001]],[.1,.3,1],16,4),F(y,t,[[.126,.178,.069,.009],[.153,.143,.129,.049],[.175,.08,.121,.036],[.196,.019,.099,.006]],[.4,0,1],14,4),F(y,x,[[.069,.205,.149,.001],[.016,.182,.227,.018,.009],[-.084,.124,.215,.015,.009],[-.15,.056,.174,.01,.006],[-.182,-.006,.12,.001]],[.2,.5,1],10,4)}function et(y,v=0){let I=y*(1+.045*(m%4-1)),P=[7,26].includes(e);W(i,M,[[-I-.018,.11,.011,-.13],[-I-.013,.164,.055,-.126],[-I,.223,.088,-.127],[-I*.54,.235,.131,-.119],[-.012,.231,.167,-.097],[.097,P?.198:.222,P?.144:.17,P?-.045:-.071],[.192,.164,.122,-.064],[.236,.084,.07,-.061],[.25,.001,.001,-.058]],42,(E,z,B,q,Ue)=>[E+.009*v*N(24*z),z-.009*(1-Ue)*N(8*q),B+.005*w(11*q)]);for(let E of Sn){let z=v*E;F(E,t,[[.126,.151,.061,.022],[P?.151:.179,.114,.049,P?.032:.063,.07],[.202,0,.041,.057,.075],[.206+.017*z,-.47*I,.031,.053,.067],[.205-.014*z,-.85*I,.053,.042,.055],[.179+.037*Ft(v),-I-.016,.063,.001]],[.65,0,1],14,4),a||F(E,U&&E===g?x:b,[[P?.167:.182,P?.065:.108,.082,.001],[.197,.03,.115,.015,.007],[.213+.017*z,-.47*I,.097,.013,.008],[.202-.014*z,-.86*I,.108,.01,.005],[.188+.036*Ft(v),-I,.075,.001]],[.2,0,1],9,3)}}function en(y,v,I,P,E,z,B,q){l(y,t,v,I,P,E,z,B,20);let Ue=a?Math.ceil(q*.55):q;for(let Ne=0;Ne<Ue;Ne++){let wt=de*Ne/Ue,ct=.36+.042*w(Ne*12.3),lt=.88+.07*N(Ne*5.4);l(y,Ne%5===1?p(t,b,.34):t,v+E*lt*w(wt),I+z*lt*N(wt),P+B*.12*w(Ne*1.5),ct*E,ct*z,ct*B,12)}if(!a)for(let Ne of Sn)for(let wt=0;wt<6;wt++){let ct=de*(wt+.12)/6;l(y,t,v+E*.53*w(ct),I+z*.53*N(ct),P+Ne*B*.72,.36*E,.37*z,.32*B,10)}}function At(y=.153,v=.059){let I=o(14,12,9)+m%3;y+=.003*(m%4);for(let P=0;P<I;P++){let E=de*P/I,z=v*(1+.12*N(P*4));l(i,P%4===1?b:t,.169*w(E),y-.028*N(E)+.012*w(E*4),.153*N(E)-.016,z,z*1.16,z,13)}l(i,t,0,y+.043,-.015,.187,.108,.17,20)}function Ke(){if(l(i,t,0,.063,-.079,.216,.211,.18,26),!a)for(let I of Sn)for(let P=0;P<4;P++){let E=.35*P+.17;F(I,P%2?t:b,[[.095,-.103,-.108,.017],[.167-.035*P,-.012,-.156-.028*P,.061,.033],[.172-.043*P,.14,-.147-.023*P,.072,.039],[.05,.266,-.075,.018]],[w(E),0,-1],11,3)}let y=K(i,"Mo\xF1o",-.025*g,.256,-.096);d(y,x,0,-.016,.003,.099,.019,26).rotation.x=L/2-.24,l(y,t,0,.063,-.016,.134,.121,.119,20);let v=a?6:8;for(let I=0;I<v;I++){let P=de*I/v,E=w(P),z=N(P);u(y,I%3===0?C:t,[[.055*E,-.019,.055*z,.026],[.099*E,.033,.103*z,.053,.042],[.106*w(P+.33),.102,.098*N(P+.33),.06,.048],[.062*w(P+.85),.158,.051*N(P+.85),.052,.038],[.008,.166,0,.004]],[E,0,z],11,3)}for(let I of Sn)F(I,t,[[.078,.202,.069,.039],[.174,.132,.074,.069,.069],[.191,.053,.076,.034],[.187,.002,.067,.017],[.171,-.053,.081,.002]],[.7,0,1],12,4)}function k(y,v=!1){let I=v?.116:.028,P=v?.207:.167,E=v?-.113:-.198,z=K(i,"Coleta",y*I,P,E,.061);l(z,x,0,0,0,.063,.061,.06,16),u(z,t,[[0,0,0,.038],[y*.031,.023,-.047,.058],[y*.1,-.008,-.097,.086],[y*.141,-.115,-.125,.082],[y*.127,-.259,-.136,.063],[y*.167,-.329,-.14,.038],[y*.193,-.332,-.143,1e-4]],[0,0,1],15,4),a||u(z,C,[[0,0,0,.002],[y*.072,.004,-.015,.024],[y*.144,-.046,-.036,.028],[y*.168,-.176,-.054,.024],[y*.146,-.259,-.076,.013],[y*.176,-.33,-.111,.002]],[0,0,1],10,4)}function J(y,v){let I=K(i,"Trenza"+y,y*(v?.173:.194),v?.105:.008,v?-.073:.031,.038*y),P=(v?7:6)-(_?1:0);for(let E=0;E<P;E++){let z=.046-E*.002,B=-.048*E,q=y*(.021+.011*w(E*.8)+(v?.022:0)),Ue=.012*E;for(let Ne of Sn)l(I,Ne===1?t:p(t,b,.41),q+.013*Ne,B+.008*Ne,Ue,z*.78,z*1.23,z*.86,11).rotation.z=Ne*.47;(E===2&&v||E===P-1)&&(d(I,x,q,B-.019,Ue,.035,.008,16).rotation.x=L/2-.21)}l(I,t,.02*y,-.048*P-.009,.012*P,.03,.045,.028,12)}function ne(y,v=.041,I=.095){let P=ye(i,"Cinta",0,I,-.011);P.rotation.z=g*.035,W(P,y,[[-v*.5,.22,.212],[-v*.41,.232,.22],[v*.36,.226,.21],[v*.5,.21,.193]],46),a||W(P,yi,[[-v*.22,.233,.221],[-v*.12,.233,.22]],44)}function Se(y){let v=y==="lana",I=y==="andino",P=ye(i,"Gorro",0,v?.107:.119,-.013);P.rotation.z=-g*(I?.026:.078),P.rotation.x=-.09;let E=v?x:I?O:p(t,x,m%2?.28:.14),z=p(E,"#271934",.14);if(W(P,z,[[-.016,.217,.207],[.05,.228,.216],[.1,.216,.203,-.004],[.156,.18,.171,v?-.014:-.034],[.191,.127,.122,v?-.025:-.073],[.206,.072,.077,v?-.026:-.106],[.21,.005,.006,v?-.026:-.114]],54,(B,q,Ue,Ne)=>[B*(1+.008*N(22*Ne)),q,Ue*(1+.008*N(22*Ne))]),W(P,E,[[-.036,.217,.203],[-.032,.234,.218],[-.019,.24,.224],[.031,.238,.222],[.046,.231,.216],[.049,.218,.205]],92,(B,q,Ue,Ne)=>[B*(1+.006*N(Ne*40)),q,Ue*(1+.006*N(Ne*40))]),_&&!I&&(W(P,yi,[[-.022,.242,.226],[-.015,.243,.227]],44),W(P,O,[[.009,.243,.227],[.021,.242,.226]],44)),v&&(m===3||m===7)&&l(P,yi,0,.214,-.027,.054,.05,.054,14),c&&v)for(let B=0;B<10;B++){let q=B*de/10;f(P,p(E,"#2d1920",.22),[[.224*w(q),.049,.213*N(q)],[.212*w(q),.111,.201*N(q)-.007],[.164*w(q),.169,.155*N(q)-.018],[.093*w(q),.202,.1*N(q)-.025],[.005*w(q),.211,.006*N(q)-.026]],.002,5,2)}if(I){l(P,x,0,.216,-.086,.059,.055,.058,14),W(P,x,[[-.023,.241,.226],[-.016,.242,.227],[.015,.242,.227],[.023,.24,.225]],42);for(let B of Sn){l(P,E,B*.217,-.091,.021,.039,.113,.092,14);let q=K(P,"Borla"+B,B*.233,-.169,.025,.088);f(q,yi,[[0,0,0],[B*.015,-.072,.003],[B*.009,-.116,.03]],.008),l(q,x,B*.009,-.116,.03,.028,.033,.028,11)}if(!a)for(let B=0;B<20;B++){let q=B*de/20,Ue=h(P,yi,.242*w(q),0,.226*N(q),.019,.019,.004);Ue.rotation.order="YXZ",Ue.rotation.y=q,Ue.rotation.z=L/4}}else{let B=ye(P,"Etiqueta",g*.121,.004,.195);B.rotation.y=g*.54,h(B,v?yi:x,0,0,0,.056,.068,.007,a?0:.004),a||(f(B,"#7c382e",[[-.019,-.01,.004],[.001,.013,.004],[.019,-.01,.004]],.003,6,1),l(B,pf,.013,.012,.005,.005,.005,.002,8))}if(De(.046),!a)for(let B of Sn)for(let q=0;q<4;q++)l(i,q%2?M:t,B*(.169-.042*q),-.027-.009*q,-.093-.035*q,.044,.068,.043,11);for(let B=0;B<4;B++){let q=-.126+B*.055;F(g,B%2?b:t,[[q+.016,.125,.13,.01],[q+.017,.087,.151,.044,.026],[q-.01,.064+.006*B,.163,.028,.021],[q-.03,.073+.006*B,.163,.001]])}}function A(y){let v=ye(i,"Gorra",0,.114,-.009);v.rotation.y=(y?L:0)+g*(.14+.04*(m%3)),v.rotation.x=-.075;let I=p(s.colores?.coat??t,"#232137",m>5?.19:.4);if(W(v,I,[[-.043,.22,.209],[-.035,.241,.226],[.033,.233,.215],[.086,.224,.2],[.155,.169,.157],[.185,.095,.11],[.2,.003,.004]],48),l(v,x,0,.201,0,.023,.013,.022,12),l(v,x,0,-.038,.196,.211,.015,.153,24),!a)for(let P=0;P<6;P++){let E=de*P/6+L/6;f(v,p(I,yi,.21),[[.239*w(E),-.034,.225*N(E)],[.232*w(E),.055,.212*N(E)],[.184*w(E),.14,.172*N(E)],[.088*w(E),.19,.102*N(E)],[0,.2,0]],.0026,6,4)}if(y){if(l(v,t,0,-.015,-.212,.087,.071,.018,16),h(v,x,0,-.026,-.229,.184,.028,.014,a?0:.006),!a)for(let P=-2;P<=2;P++)l(v,I,.018*P,-.026,-.238,.004,.004,.003,8)}else l(v,yi,0,.035,.214,.047,.047,.007,16),h(v,x,0,.035,.222,.04,.04,.004).rotation.z=L*.25}switch(e){case 0:Ke(),le(),m===4||m===7?ie(g):$(),ae();break;case 1:Se("lana");break;case 2:k(g,!0),_?(le(-g),$(-g)):(at(.018),ie(-g)),ae(1.13);break;case 3:if(De(.01),_){Gt(-g);break}bt(-g,.014);for(let y=0;y<3;y++)F(g,y===1?b:t,[[.071-.053*y,.186,.097,.022],[.107-.06*y,.17,.171,.045],[.157-.068*y,.112,.154+.021*y,.034],[.202-.072*y,.097-.011*y,.13+.025*y,.001]]);break;case 4:_?at():Oe(.085);for(let y of Sn)en(i,.181*y,_?.116:.185,-.085,.113,.12,.106,12);ae(.92);break;case 5:At(.158,.071),De(.03);break;case 6:et(.188,.26),vt(-g),$(g);break;case 7:et(.121,.56),Se("ca\xEDdo");break;case 8:et(.239,.92),bt(g,.024),F(g,x,[[.092,.179,.07,.002],[.082,.14,.206,.02],[-.011,.103,.201,.016],[-.092,.061,.177,.001]]);break;case 9:_?bt():Gt();break;case 10:et(.328,.19),_?Oe(.067):at(.019);break;case 11:et(.289,.61),_?le():at();break;case 12:for(let y of Sn){J(y,!0);for(let v=0;v<3;v++)F(y,v===2?b:t,[[.022+v*.039,.148-.02*v,.129-.016*v,.021],[.039+v*.047,.205-.018*v,.125-.024*v,.034],[.082+.03*v,.225-.02*v,.034,.046],[.162,.117,-.11,.018]],[1,0,0],11,4)}break;case 13:At(.188,_?.068:.05),De(.003);break;case 14:le(-g,.014),De(.055),$(-g);break;case 15:bt(),De(.015);break;case 16:Oe(.065);for(let y of Sn)k(y,!0),$e(y,y*.188,.161,.101);ae(1.32);break;case 17:vt(g),De(.045);break;case 18:k(-g,!0),Gt(-g),ae(),ie(g,.202,.113,.142);break;case 19:bt(-g,.024),De(.018);for(let y=0;y<3;y++)F(g,y===1?x:t,[[-.112+y*.072,.171,.102,.036],[-.098+y*.072,.224,.16,.044],[-.077+y*.073,.272,.133,.036],[-.044+y*.078,.315-.016*y,.097,2e-4]],[0,.6,1],12,3);break;case 20:et(.167),_?(le(),ie()):(Oe(.088),$());break;case 21:_?le():at(.013),De(.044);break;case 22:k(g,!0),ne(x,.072,.111),ae(.91);break;case 23:At(.163,.053),ne(x,.048);break;case 24:for(let y of Sn)J(y,!1);if(ne(x,.057,.109),!a)for(let y=-6;y<=6;y++){let v=y*.233,I=h(i,O,.23*w(v),.115+g*.008*w(v),-.011+.218*N(v),.015,.015,.006);I.rotation.order="YXZ",I.rotation.y=v,I.rotation.z=L/4}break;case 25:Se("andino");break;case 26:et(.237,.32),A(!1);break;case 27:De(.029),A(!0);break;case 28:et(.184,-.9),Gt(-g),$e(g,g*.178,.207,.174);break;case 29:en(i,0,.132,-.051,_?.242:.259,_?.185:.219,.207,20);break}return y=>{for(let v=0;v<G.length;v++){let[I,P]=G[v];I.rotation.z=P*w(17*y+v),I.rotation.x=P*(.61*w(29*y)+.43*w(11*y+v))}}}var ys=(i,e,t,n)=>Xc(-i*i/(t*t)-e*e/(n*n)),Oa="#12101a",Zc="#ffba35",mf="#fff1cb",gf="#dde3fc",Jc=[-1,1],xf=[[1,1,.94,"punto",82,6,38,"","","aro"],[1.04,1,1.04,"punto",80,10,41,"redonda","corta",""],[.97,.98,.9,"\xF3valo",85,5,40,"","","perla"],[1.03,.98,1.06,"seda",82,8,47,"","",""],[1.06,.95,1.08,"arco",80,6,36,"","","gota"],[1.04,.96,1.13,"\xF3valo",79,9,40,"fina","sombra",""],[.96,1.02,.87,"ala",80,6,33,"","","doble"],[.95,1.04,.96,"luna",78,8,38,"","chivo","aro"],[.97,.98,.93,"ojal",83,6,41,"","","aro"],[1.05,1.01,1.17,"punto",84,10,46,"","patillas","perla"],[.98,1.04,.88,"ala",82,6,36,"","","doble"],[1.06,1.05,1.12,"luna",79,10,44,"","larga","doble"],[1.02,.96,.98,"punto",86,7,43,"","","grande"],[.99,1.03,1.1,"ojal",79,9,42,"","sombra","perla"],[.95,1.03,.91,"\xF3valo",77,6,34,"recta","","perla"],[.97,1.02,1.01,"punto",81,9,38,"recta","chivo",""],[.98,.99,.85,"ojal",83,5,33,"","","gota"],[.93,1.04,.93,"ala",80,6,37,"","mosca","doble"],[1,1,.92,"ala",84,7,43,"","","gota"],[.96,.98,.94,"\xF3valo",80,8,43,"","","doble"],[1.06,.95,1.05,"punto",81,6,36,"redonda","","perla"],[1.03,.99,1.13,"arco",81,10,40,"fina","bigote",""],[.96,1.01,1.04,"seda",80,7,44,"","","perla"],[1.04,1.04,1.15,"\xF3valo",83,10,47,"","corta",""],[1.03,.98,1.04,"\xF3valo",84,7,38,"","","gota"],[1.06,.98,1.09,"punto",79,9,42,"","bigote",""],[1,1.01,.94,"luna",82,6,42,"","","aro"],[1.03,.95,1.03,"arco",80,8,44,"","","perla"],[1.05,.96,.91,"ojal",81,6,42,"mariposa","","perla"],[.99,1.02,1.1,"seda",83,10,41,"recta","patillas",""]],_f={punto:[.021,.022,1,0],\u00F3valo:[.018,.026,1,0],seda:[.025,.016,.95,.04],ala:[.025,.018,1.42,.17],ojal:[.023,.021,1.24,.07],luna:[.021,.015,1,-.08],arco:[.021,.021,1,0]};function vf(i){let e=!!i.lejano,t=!!i.medio&&!e,n=!t&&!e,s=(u,f,d)=>e?d:t?f:u;function r(u,f,d,p,m,g,_=g,x=g,b=12){let T=b>16?s(b,Math.round(.66*b),9):s(b,tt(6,Math.round(.7*b)),6);return S(u,f,d,p,m,g,_,x,T)}function o(u,f,d,p=[0,0,1],m=10,g=3){return Ye(u,f,d,p,s(m,tt(5,Math.ceil(.72*m)),m>9?6:4),s(g,tt(1,g-1),1))}function a(u,f,d,p=.003,m=7,g=2){return o(u,f,d.map(_=>[..._,p]),[0,0,1],m,g)}function c(u,f,d,p,m,g,_,x=24){return ze(u,new js(g,_,s(7,5,4),s(x,Math.ceil(.68*x),10)),f,d,p,m)}function l(u,f,d){return new rt(u).convertLinearToSRGB().lerp(new rt(f).convertLinearToSRGB(),d).convertSRGBToLinear()}return{n:s,lejos:e,medio:t,fino:n,bola:r,tira:o,hilo:a,aro:c,tono:l}}function $c(i,e,t,n={}){let s=n.base??+e,r=n.variante??0,[o,a,c,l,u,f,d,p,m,g]=xf[s],_=ye(i,"Cuello"),x=ye(_,"Cabeza",0,.14,.004);x.scale.set(o,a,1);let b=vf(n),{n:T,lejos:M,fino:C,bola:U,tira:O,hilo:G,aro:K,tono:W}=b,F=n.pelo??(e?"#30232d":"#712f25"),me=n.acento??(e?"#ec642f":Zc),ge=[6,7,8,10,11,14,16,17,19].includes(s)?gf:Zc,te=p?r===4?"fina":r===7?"recta":p:r===7&&l!=="ala"?"fina":"",Y=te==="fina"?W(F,ge,.42):W("#292438",me,[2,5,8].includes(r)?.42:0),re=r===3?l==="\xF3valo"?"punto":"\xF3valo":r===5?"punto":r===8?e?"seda":"ojal":l,De=u*.001+(r===2?.003:r===6?-.003:0),ae=-.012+(s%4-1.5)*.002,le=[[-.194,.001,.001,.033],[-.183,.071*c,.074,.032],[-.155,.131*c,.118,.019],[-.112,.17*(1+(c-1)*.45),.149,.008],[-.06,.195,.172,0],[.001,.202,.182,-.003],[.063,.2,.186,-.008],[.119,.188,.18,-.011],[.171,.157,.148,-.013],[.208,.099,.1,-.014],[.225,.001,.001,-.013]],$=T(48,30,18),ie=Array.from({length:$+1},(E,z)=>Qi(le,z/$)),$e=(E,z)=>.006*ys(Ft(E)-.105,z+.066,.054,.038)+.007*ys(E,z+.108,.071,.039)+.006*ys(E,z+.026,.022,.038)+(e?.03:.022)*ys(E,z+.053,e?.03:.024,.021);function at(E){let z=1;for(;z<$&&ie[z][0]<E;)z++;let B=ie[z-1],q=ie[z],Ue=Zn((E-B[0])/(q[0]-B[0]));return[Ot(B[1],q[1],Ue),Ot(B[2],q[2],Ue),Ot(B[3],q[3],Ue)]}function Oe(E,z){let[B,q,Ue]=at(z);return Ue+q*kn(tt(0,1-(E/B)**2))+$e(E,z)}let bt=Rt(T(66,42,26),$,(E,z,B,q)=>{let Ue=de*E-.46*w(de*E),[Ne,wt,ct,lt]=ie[q],yt=wt*w(Ue);return[yt,Ne,lt+ct*N(Ue)+(N(Ue)>0?$e(yt,Ne):0)]}),Gt=new rt(t),vt=W(t,"#db3346",e?.25:.27+.19*Gt.r);ze(x,bt,(E,z,B)=>{let q=ys(Ft(E)-.111,z+.06,.049,.03)+ys(E,z+.054,.029,.022)*.49;return Gt.clone().lerp(vt,B>0?q:0).multiplyScalar(1-.13*Xe((-z-.125)/.065))});let et=r===9&&e&&!m?"sombra":r===4&&m==="sombra"?"corta":r===6&&m==="chivo"?"mosca":m,en=W(F,"#251925",.33);if(["sombra","corta","larga"].includes(et)){let E=et==="larga",z=et==="sombra",B=Rt(T(52,34,22),T(9,6,4),(q,Ue)=>{let Ne=(q-.5)*3.32,wt=-.151+.05*Xe((Ft(Ne)-.14)/.55)+.102*Xe((Ft(Ne)-.65)/.78)+.011*ys(Ne,0,.14,1),ct=Ot(-.193,wt,Ue),[lt,yt,Gn]=at(ct),on=lt*w(Ne),Ei=(E?.016:z?.002:.006)+.002*Ue;return[on+w(Ne)*Ei,ct-(E?.065:.004)*(1-Ue)**2,Gn+N(Ne)*(yt+Ei)+$e(on,ct)]},!1);ze(x,B,z?W(t,en,.34):W(F,t,.08))}if(["bigote","larga","chivo","mosca"].includes(et)&&((et==="mosca"||et==="chivo")&&(O(x,en,[[-.021,-.147,.126,.001],[0,-.156,.136,.013],[.021,-.147,.126,.001]]),et==="chivo"&&U(x,F,0,-.176,.104,.06,.032,.032,16)),et!=="mosca"))for(let E of Jc)O(x,F,[[E*.002,-.081,.174,.006],[E*.019,-.079,.175,.012],[E*.045,-.081,.17,.011],[E*.066,-.087,.161,.007],[E*.077,-.078,.154,1e-4]],[0,0,1],10,3);let At=[],Ke=[],k=W(F,"#1d1320",.3);for(let E of Jc){let z=ye(x,"Oreja"+E,E*.199,-.036,.005);if(z.rotation.z=-.24*E,U(z,t,0,0,0,.039,.052,.03,16),M||(U(z,W(t,"#9c3042",.45),E*.008,.002,.018,.022,.033,.014,10),C&&U(z,t,-E*.002,-.004,.024,.013,.018,.009,8)),g){if(g==="aro"||g==="doble"||g==="grande"){let an=g==="grande";K(z,ge,E*.011,-(an?.07:.057),.02,an?.039:.022,.005,20).rotation.y=E*.49,g==="doble"&&!M&&(K(z,ge,E*.024,-.033,.015,.012,.003,16).rotation.y=E*.61)}g==="gota"&&(G(z,ge,[[E*.009,-.037,.023],[E*.015,-.073,.023]],.003),U(z,me,E*.014,-.079,.022,.012,.02,.012,10)),U(z,g==="perla"&&r%3?me:g==="perla"?mf:ge,E*.011,-.036,.021,g==="perla"?.012:.008,.01,.009,10)}et==="patillas"&&O(x,F,[[E*.178,.116,.048,.016],[E*.194,.049,.061,.023],[E*.185,-.028,.067,.019],[E*.174,-.067,.07,.011]],[E,.3,.15]);let B=E*De,q=ae,Ue=Oe(B,q),Ne=ye(x,"\xD3rbita"+E,B,q,Ue+7e-4);Ne.rotation.y=.37*E;let wt=ye(Ne,"Ojo"+E),ct=ye(wt,"Mirada"+E),[lt,yt,Gn,on]=_f[re];ze(ct,Rt(T(24,16,10),T(5,4,3),(an,In)=>{let Wn=-de*an,Nt=w(Wn),tn=N(Wn),xi=N(In*1.57);return[xi*lt*Nt,xi*yt*tn*(1-(Gn-1)*Nt*Nt),.009*w(In*1.57)-.0016]}),Oa),U(ct,"#ffffff",-lt*.32,yt*.35,.007,.0058,.0058,.002,10),(re==="ala"||re==="ojal")&&!M&&O(ct,Oa,[[E*.002,yt*.71,.002,.001],[E*.016,yt*.52,.003,.0044],[E*(lt+.001),yt*.42,.001,.0032],[E*(lt+.009),yt*.77,0,1e-4]],[0,0,1],7,3);let Ei=ye(Ne,"P\xE1rpado"+E);O(Ei,Oa,[[-lt*1.13,-.002,.002,.0018],[-lt*.72,.005,.003,.0047],[0,.01,.004,.0052],[lt*.72,.005,.003,.0047],[lt*1.13,-.002,.002,.0018]],[0,0,1],8,3),At.push({d:E,eye:wt,iris:ct,blink:Ei,angulo:on});let ss=ye(x,"Ceja"+E,B,.046,Oe(B,.046)+.006);ss.rotation.y=.39*E;let Ti=.001*f,rs=re==="punto"?.009:re==="ala"?.004:.006;if(O(ss,k,[[-E*.035,-.003,-.003,.001],[-E*.026,.001,-.001,Ti*.82],[E*.002,rs,0,Ti],[.024*E,rs*.65,-.002,Ti*.74],[.039*E,-.004,-.004,4e-4]],[0,0,1],9,3),Ke.push({d:E,brow:ss}),!M&&([0,2,6,20,22,25,26].includes(s)||r===4)){let an=W(t,"#703532",.6);for(let[In,Wn,Nt]of[[.101,-.055,.0026],[.118,-.063,.0023],[.134,-.054,.0021],[.087,-.064,.0018],[.061,-.055,.0017]]){let tn=Wn+.002*E;U(x,an,In*E,tn,Oe(In*E,tn)+3e-4,Nt,Nt,Nt,6)}}if(te){let an=Y,In=te==="mariposa",Wn=te==="recta",Nt=ye(x,"Marco"+E,E*.082,-.008,.179);Nt.rotation.y=.27*E;let tn=te==="fina"?.0038:.0056,xi=(Kn,Ai)=>Math.sign(Kn)*_o(Ft(Kn),Ai),os=Rt(T(36,26,16),T(7,5,4),(Kn,Ai)=>{let as=-de*Kn,Qn=N(as),Pt=w(as),It=tn*N(de*Ai),Wt=Wn?.5:In?.77:1;return[(.061+It)*xi(Pt,Wt),((Wn?.044:.053)+It)*xi(Qn,Wt)+(In?.018*E*Pt*tt(0,Qn+.7):0),tn*w(de*Ai)]});ze(Nt,os,an),G(x,an,[[E*.14,.003,.164],[E*.163,.005,.141],[E*.198,.004,.045],[E*.204,-.011,-.014]],.005,7,3),M||U(x,ge,E*.146,.004,.164,.006,.005,.005,8)}}te&&G(x,Y,[[-.024,.002,.195],[0,.012,.199],[.024,.002,.195]],.005,8,4),!M&&[6,16,18,28].includes(s)&&U(x,en,-.107,-.057,Oe(-.107,-.057),.0036,.0036,.0036,8);let J=Yc(x,s,F,me,n,b),ne=[],Se=T(26,16,10),A=T(4,3,2);for(let E=0;E<(M?2:3);E++){let z=Rt(Se,A,(q,Ue)=>[q,Ue,0],!1),B=vo(x,z,["#481929","#fff6e4","#ed716f"][E],"Labio"+E);ne.push(B)}let y=["bigote","larga","chivo"].includes(et),v=y?-.113:-.104,I=[];function P(E,z,B,q,Ue,Ne,wt){let[ct,lt,yt]=z,Gn=E+s%4*1.07,on=de*Gn/18,Ei=1-Xe((Ft((Gn+.83)%3.6-1.8)-.012)/.075),ss=1-Xe((Ft((Gn+1.42)%6-3)-.012)/.06),Ti=tt(Ei,ss),rs=re==="arco"?1-Xe(1.35*(lt+yt)):Xe((ct-.76)*4)*(re==="seda"||re==="luna"),an=tt(Ti,rs),In=(1-an)*(1-.12*ct-.28*lt+.16*yt),Wn=.002*w(on*4)+.0015*Math.tanh(6*w(on*7))+wt*.006;for(let{d:Pt,eye:It,iris:Wt,blink:qn,angulo:ki}of At)It.scale.y=tt(.001,In),It.scale.x=tt(.001,1-an**4),qn.scale.set(tt(.001,an),tt(.001,an*(1-.36*Ti*rs)),1),qn.position.y=-.005,Wt.position.x=Wn,Wt.position.y=.001*N(on*6)-.002*lt,It.rotation.z=(ki+.32*lt)*Pt,Wt.scale.setScalar(1+.07*yt);for(let{d:Pt,brow:It}of Ke){let Wt=.003*w(6*on+Pt*.6)+.005*ct-.014*lt+.022*yt+B*(.008*q+.004*Pt*w(11*on));It.position.y=(te?.051:.043)+Wt,It.position.z=Oe(Pt*De,It.position.y)+.006,It.rotation.z=Pt*(.52*lt-.1*ct-.12*yt+.045*w(on*9+Pt))}let Nt=Zn(.54*ct+.77*yt+Ue*B,0,1.2),tn=Zn(yt*.8+Ne*B);if(J(on),I[0]===ct&&I[1]===lt&&I[2]===yt&&I[3]===Nt&&I[4]===tn)return;I=[ct,lt,yt,Nt,tn];let xi=(.013+.01*ct-.029*lt-.013*yt)*(1-.84*tn),os=Ot(d*.001+.014*ct-.004*lt,.015+.004*Nt,tn),Kn=.0074+(y?.029:.034)*Nt,Ai=.31*tt(5e-4,Zn((Nt-.12)*1.95)*(1-.94*tn)),as=tn*Kn*.43,Qn=Xe(Nt*2);for(let Pt=0;Pt<ne.length;Pt++)Rt(Se,A,(It,Wt)=>{let qn=It*2-1,ki=qn*os,or=_o(tt(0,1-qn*qn),.35+.18*Nt),cs=v+xi*qn*qn+Nt*.007*or+as*(or-1),ar=Kn*or,Lr=cs-ar,Ur=Pt===0?Ot(Lr,cs,Wt):Pt===1?cs-ar*(1-Wt)*Ai:Lr+ar*Wt*.39*tt(5e-4,Qn*tt(0,1-qn*qn*2));return[ki,Ur,Oe(ki,Ur)+.0023+45e-5*Pt]},!1,ne[Pt].geometry)}return{pivot:_,head:x,act:P}}var yf={Casual:["capucha camisa polera peto chaqueta chaleco jardinera su\xE9ter buzo polo","JSLTJAPJCL","VVLTRMVLTV"],Cotel\u00E9:["chaqueta chaleco camisa parka polera peto jardinera su\xE9ter capucha polo","JTLPSCPJAL","VMVBRBMVTV"],Verano:["camisa musculosa polera jardinera polo peto ancha deportiva buzo chaleco","SCISLSCIAL","SVRSVSLRTV"],Chill:["su\xE9ter capucha ancha chaleco peto polera buzo jardinera polo camisa","APLJCTALPS","LVLMVVRLMS"],Grunge:["camisa ancha peto capucha chaqueta polera chaleco jardinera motera su\xE9ter","JLCATJSPTL","BVVBHVBMBV"],Rock:["motera polera peto camisa chaqueta ancha sastre musculosa su\xE9ter capucha","TTJSLCTIRT","BHVBHVMBHB"],Metal:["peto motera ancha musculosa polera chaqueta capucha camisa buzo sastre","PTCITPALJT","BBHVBBHVBH"],Urbano:["capucha ancha buzo peto chaqueta polera deportiva camisa parka jardinera","LACPSLJCPA","HRVHVRHVBR"],T\u00E9cnico:["parka peto buzo chaqueta polo deportiva capucha camisa ancha polera","PACPSIATCL","BRRBLRHMRV"],G\u00F3tico:["sastre chaleco motera su\xE9ter camisa peto polera chaqueta ancha capucha","TRJRTLTART","BMBHMBMBHV"],Escenario:["chaqueta sastre musculosa motera deportiva polera camisa chaleco buzo peto","RLTJISTRAP","HMBHVRMHVB"],Lector:["chaleco su\xE9ter sastre camisa jardinera polo peto capucha chaqueta polera","JTRLPJSPAL","MMMVMMMLVV"],Deportivo:["deportiva buzo musculosa polera polo capucha parka peto ancha chaqueta","IASCITPASJ","RRVRHRBRVH"],Andino:["su\xE9ter chaleco parka peto polo jardinera buzo camisa capucha chaqueta","JLPTSJAPAR","BMBBVBRVHB"],Skater:["ancha polera capucha camisa jardinera deportiva peto chaqueta buzo musculosa","LCASPLCJAI","VHVVHRVVHR"],Retro:["polo chaqueta chaleco buzo su\xE9ter camisa polera jardinera ancha sastre","RJLATRSPCT","VMMRVLVHVM"]},bf={musculosa:0,deportiva:.16,polera:.26,ancha:.43,polo:.31,jardinera:.24,camisa:.63,capucha:.92,chaleco:.86,su\u00E9ter:.96,parka:.98,chaqueta:.9,peto:.36,motera:.94,buzo:.91,sastre:.82};function $s(i){let{estilo:e,variante:t,hombre:n,base:s}=i.perfil,[r,o,a]=yf[e],c=n&&s>1?[1,3,0,2,6,4,8,9,5,7][t]:t,l=r.split(" ")[c],u=o[t],f=a[t],d=["Metal","G\xF3tico","Rock"].includes(e),p=d?"#bbc2d2":"#f6c778",m=d?["#373442","#554252","#a9a0a1"][t%3]:["#fff1d2","#f6d394","#ffefd9"][t%3];return{prenda:l,pierna:u,pie:f,estilo:e,i:t,hombre:n,oscura:d,metal:p,forro:m,largo:bf[l],ancho:1+((s*13+t*3)%7-3)*.009,adorno:(s+t)%3,detalle:!(i.perfil.lejano||i.perfil.medio)}}function Kc(i,e,t,n){let{prenda:s,pierna:r,pie:o,largo:a,estilo:c,oscura:l,ancho:u,i:f,adorno:d,forro:p}=$s(t),{coat:m,rib:g,pants:_,jeans:x,skin:b,perfil:{acento:T}}=t,M=l?"#3d384b":"#fff4db",C=l?"#c5bccd":T;if(i){let Y=["camisa","chaqueta","sastre"].includes(s),re=["capucha","ancha","parka","su\xE9ter"].includes(s),De=s==="jardinera"||s==="peto"?p:s==="chaqueta"&&["Retro","Urbano","Escenario","Skater"].includes(c)?M:m,ae=u*(re?1.08:Y?1:.95),le=Y?t.seam:g;if(a===0)n(-.146,.012,b,.8),n(-.117,.05,b,.92),n(-.045,.072,b),n(.04,.073,b),n(.105,.07,b);else{n(-.17,.002,De,.82),n(-.147,.058*ae,De),n(-.08,.084*ae,De),n(.023,.094*ae,De);let $=a>.7?a-.078:a-.043;for(let[at,Oe]of[[.109,.093],[.19,.089],[.273,.084],[.39,.078],[.465,.072],[.498,.073],[.55,.079],[.617,.077],[.699,.076],[.787,.071],[.85,.069]])at<$-.014&&n(at,Oe*ae,De,at===.465?.88:1);let ie=($<.4?.091:$<.6?.084:re?.078:.07)*ae,$e=Y?ie+.003:a>.7?.058:ie+.002;if(n($,ie,De,.85),n($+.002,$e,le),["buzo","su\xE9ter","capucha","polo","deportiva","chaqueta"].includes(s)){let at=$+(a-$)*.38;n(at,$e,le),n(at+.002,$e+.001,C),n(at+.014,$e+.001,C),n(at+.016,$e,le)}n(a,$e*.98,le),n(a+.002,a<.4?.067:a>.75?.046:.057,le,.68)}if(a>.8){n(a+.004,.045,b,.68),n(.991,.043,b);return}a&&n(a+.004,a<.4?.065:.056,b,.69);for(let[$,ie]of[[.175,.066],[.278,.065],[.38,.06],[.451,.055],[.488,.054],[.54,.057],[.62,.06],[.706,.057],[.8,.051]])$>a+.012&&n($,ie,b);if(d!==2||l){let $=e===1?.876:.821,ie=e===1?.042:.073;n($,.049,b),n($+.002,.054,g),n($+.01,.055,g),n($+.012,.055,C),n($+ie-.01,.055,C),n($+ie-.008,.055,g),n($+ie,.054,g),n($+ie+.002,.045,b,.75)}n(.954,.044,b),n(.995,.043,b);return}let U="SCI".includes(r),O="LPR".includes(r),G="BH".includes(o),K=r==="T",F=(U?{S:.315,C:.464,I:.226}[r]:G?.837:r==="R"?.962:r==="L"?.941:.897)+(U?(f%3-1)*.016:0),me=K?.073:O?.09:.082,ge=r==="R"?.1:O?.093:K?.063:r==="A"?.062:.08;if(n(-.091,.066,_,.57),n(-.052,.09,_,.78,1.18),n(.024,.104,_,.78,1.28),n(.109,.105,_,.92,1.23),U){n(F-.043,.102,_,1,1.12),n(F-.042,.103,r==="I"?T:x,1,1.12),n(F,.104,r==="I"?T:x,1,1.13),n(F+.001,.08,x,.69),n(F+.003,.078,b,.67),F<.33&&n(.346,.075,b),F<.4&&n(.423,.068,b),n(.492,.065,b),n(.54,.064,b),n(.62,.07,b);let Y=o==="S"?1:r==="C"?.712:r==="I"?.766:.866;if(Y>.76&&n(.739,.061,b),Y>.86&&n(.822,.053,b),Y<1){let re=Y>.86?.055:.063;n(Y,.95*re,b),n(Y+.003,re,M),n(Y+.015,re,M),n(Y+.017,re,T),n(Y+.037,re,T),n(Y+.039,re,M),n(.937,.052,M)}n(1,.049,Y<1?M:b);return}n(.214,K?.091:.098,_,1,1.17),n(.328,me+.006,_,1,1.12),n(.409,me),n(.471,me-.001,_,.93),n(.504,me,_,.95),n(.556,me+.002),n(.661,me),n(.742,(me+ge)*.51),n(F-.048,ge*(r==="A"?1.22:.995),_,.94);let te=K?_:x;n(F-.046,ge,te),n(F-.04,ge+.002,te),n(F-.005,ge+.001,te),n(F,ge,te,.82),n(F+.001,.055,te,.7),n(F+.003,.052,M,.72),n(.997,.051,M)}function Qc(i,e,t,n,s){let{estilo:r,prenda:o,pierna:a,largo:c}=$s(t),l=["Deportivo","Retro","T\xE9cnico","Escenario"].includes(r),u=r==="Grunge"&&["camisa","chaqueta","chaleco","su\xE9ter"].includes(o);return(f,d)=>{let p=n[d],m=Math.abs(f-Math.round(s*(e===1?.25:.75)));if(l&&s>=10&&m<=1&&(i?p.t<c-.065&&!["peto","jardinera"].includes(o):p.col===t.pants))return[1.022,m===0?t.perfil.acento:p.col];if(i&&u&&p.t<c-.049&&d%4<2!=Math.round(f*20/s)%5<3)return[1,t.rib];if(!i&&a==="P"&&p.t>=.214&&p.t<=.409&&m<=Math.ceil(s/10)){let g=p.t===.214||p.t===.409||m===Math.ceil(s/10);return[g?1.036:1.21,g?t.pants:t.jeans]}return[1,p.col]}}function Mf(i,e,t,n,s,r){let o=(l,u,f=.005)=>Z(i,l,u.map(([d,p])=>[d,p,-2*d*d]),f,6,2),a=(l,u,f,d,p=0)=>S(i,l,u,f,p-2*u*u,d,d,.004,r?10:18),c=(l,u,f=0)=>{let d=new mn(u.map(([p,m])=>new he(p,m)));ze(i,new Di(d),l,0,0,f)};if(e==="Casual"||e==="Verano")if(e==="Verano"){a(t,0,.02,.048);for(let l=0;l<3;l++){let u=-.015-l*.018;o(l===1?s:n,[[-.078,u],[-.04,u+.009],[0,u],[.04,u+.009],[.078,u]],.007)}}else{for(let l=0;l<7;l++){let u=l*de/7;S(i,n,.039*w(u),.039*N(u),0,.017,.032,.006,r?8:12).rotation.z=-u}a(t,0,0,.025,.005)}else if(e==="Chill"){a(t,0,0,.067);for(let l of[-1,1])S(i,s,l*.022,.019,.006,.007,.014,.003,9);Z(i,s,[[-.034,-.009,.005],[-.02,-.024,.006],[0,-.029,.007],[.02,-.024,.006],[.034,-.009,.005]],.005,6,2)}else if(e==="G\xF3tico"){let l=[];for(let u=0;u<=18;u++)l.push([.068*N(.79+u*(de-1.58)/18),.068*w(.79+u*(de-1.58)/18)]);for(let u=0;u<=14;u++)l.push([.044-.048*w(u*L/14),-.048*N(u*L/14)]);c(n,l),c(t,[[.048,.032],[.057,.009],[.078,0],[.057,-.008],[.048,-.033],[.04,-.008],[.017,0],[.04,.009]])}else if(e==="Escenario"){let l=Array.from({length:10},(u,f)=>[w(f*L/5)*(f%2?.035:.084),N(f*L/5)*(f%2?.035:.084)]);c(t,l),c(n,l.map(([u,f])=>[u*.49,f*.49]),.002)}else if(e==="Metal"){c(n,[[-.066,.02],[-.054,.052],[-.025,.069],[.024,.069],[.055,.052],[.067,.019],[.055,-.022],[.035,-.03],[.03,-.057],[-.03,-.057],[-.035,-.03],[-.055,-.022]]);for(let l of[-1,1])S(i,s,.026*l,.006,.003,.021,.016,.004,12).rotation.z=l*.42,h(i,s,.012*l,-.052,.003,.006,.022,.004),o(t,[[l*.049,.053],[l*.076,.061],[l*.087,.081]],.006);c(s,[[0,-.012],[-.011,-.028],[.011,-.028]],.003)}else if(e==="Urbano"){a(t,.011,.022,.047);for(let[l,u]of[[-.059,.057],[-.032,.096],[-.004,.038],[.025,.066],[.053,.049]])h(i,n,l,-.041+u/2,.007,.021,u,.005);o(t,[[-.088,-.056],[.083,-.056]],.006)}else if(e==="Grunge"){if(a("#262937",0,.005,.069),!r)for(let l of[.049,.058])Be(i,"#8b7380",0,.005,.003,l,.0019,26);a(t,0,.005,.031,.005),a("#262937",0,.005,.008,.01),o(n,[[-.066,-.063],[.028,-.068]],.005)}else if(e==="Rock"){let l=[[-.012,.077],[.055,.077],[.011,.014],[.058,.014],[-.038,-.083],[-.011,-.016],[-.054,-.016]];c(n,l.map(([u,f])=>[u-.011,f-.006])),c(t,l,.002)}else if(e==="Retro"){for(let l=0;l<3;l++){let u=.075-l*.025;o([n,t,s][l],Array.from({length:13},(f,d)=>[u*N(d*L/12),u*w(d*L/12)-.023]),.011)}o(n,[[-.082,-.05],[.082,-.05]])}else if(e==="Lector")for(let l of[-1,1])c(n,[[0,.038],[l*.035,.05],[l*.078,.052],[l*.078,-.03],[l*.042,-.035],[0,-.053]]),o(t,[[0,-.061],[l*.051,-.044],[l*.088,-.041]]),h(i,s,l*.031,.01,.003,.033,.004,.003);else if(e==="Skater"){o(n,[[-.078,.007],[-.056,-.008],[.057,-.008],[.079,.007]],.009);for(let l of[-1,1])a(t,.044*l,-.035,.017),o(t,[[.003*l,.055],[.029*l,.055],[.041*l,.028]],.007),o(n,[[.044*l,.053],[.058*l,.029]],.006)}else e==="Deportivo"?(c(n,[[-.078,.037],[-.049,.065],[-.028,.065],[-.028,-.063],[-.053,-.063],[-.053,.031],[-.067,.02]]),c(t,[[0,.065],[.078,.065],[.078,.041],[.029,-.063],[0,-.063],[.05,.041],[0,.041]])):(a(t,.045,.043,.022),o(n,[[-.085,-.03],[-.024,.056],[.03,-.027]],.01),o(t,[[-.001,-.029],[.036,.017],[.085,-.029]],.009),o(n,[[-.065,-.05],[.066,-.05]],.006))}function el(i,e,t){let{skin:n,pants:s,coat:r,rib:o,seam:a,perfil:{acento:c,lejano:l,medio:u}}=t,{prenda:f,estilo:d,ancho:p,oscura:m,detalle:g,i:_,metal:x,forro:b,adorno:T}=$s(t),M=(...A)=>A.includes(f),C=M("chaqueta","camisa","chaleco","sastre","motera","peto"),U=M("parka","buzo"),O=M("parka","capucha","ancha","su\xE9ter"),G=d==="Grunge",K=d==="Andino",W=d==="Retro",F=f==="jardinera",me=["Lector","Chill","Andino","Casual","Cotel\xE9"].includes(d)&&M("su\xE9ter","chaleco","parka","capucha")&&(_>=2||d==="Chill"&&e||d==="Andino"&&e),ge=["Urbano","T\xE9cnico","Skater"].includes(d)&&!F&&T!==1,te=d==="Deportivo",Y=m?"#e1d8c9":"#fff2d7",re=l?12:u?20:40,De=l?9:u?14:30,ae=(e?1.062:1)*p,le=M("musculosa","deportiva","polo","buzo","sastre","motera")?-.014:O?.014:0,$=M("ancha","sastre","parka")?-.033:M("musculosa","motera","jardinera","deportiva")?.061:.012,ie=ye(i,"Prenda_"+f);V(ie,s,[[-.092,.075,.06],[-.057,.165,.112],[-.006,.205,.144],[.092,.199,.148],[.161,.163,.116]],re,g?3:1,.88),V(ie,n,[[.418,.101,.097],[.505,.077,.072],[.593,.075,.069]],re,1);let $e=[[$,.211,.157],[$+.03,.217,.165],[.13,.22,.167],[.204,.209,.156],[.284,.212,.165],[.351,.217,.163],[.411,.224,.15],[.449,.222,.139],[.48,.197,.117],[.5,.132,.094],[.502,.068,.064]].map(([A,y,v],I)=>{let P=1-Xe((A-.051)/.119),E=.218+(C?.007:0)+(e?.005:0),z=.164+(C?.009:0);return[A,Math.max(E*P,y*ae+(I<8?le:0)),Math.max(z*P,v+(e?.006:0)+(I<8?le*.42:0))]}),at=new Map;function Oe(A,y,v=0){let I=at.get(y);I||(I=Qi($e,y),at.set(y,I));let[P,E,z]=I,B=.0024*w(7*A+4*y)*w(y*L)+(f==="parka"?.004*w(y*L*10):0);return[(E+v+B)*Ki(w(A),.945),P+.003*w(4*A+3*_)*w(y*L),(z+v+B)*Ki(N(A),.945)]}function bt(A){return C?M("sastre","chaleco")?.11+.4*Xe((A-.34)/.44):f==="motera"?.24+.38*Xe((A-.34)/.41):.32+.065*w(L*A)+.11*Xe((A-.6)/.3):0}let Gt=F?b:r,vt=(A,y)=>Ot(bt(y),de-bt(y),A),et=ze(ie,Rt(re,De,(A,y)=>Oe(vt(A,y),y),!C),Gt),en=new rt(o),At=new rt(a);if(vs(et,(A,y,v,I,P)=>{let E=C?re+1:re,z=P%E,B=Math.floor(P/E);if(G){let q=(z%5<2)+(B%5<2);A.lerp(en,.46*q),(z%10===3||B%10===3)&&A.lerp(At,.24)}return(d==="Cotel\xE9"||f==="su\xE9ter")&&A.multiplyScalar(z%2?.93:1),A.multiplyScalar(.82+.18*Xe((v-$)/.104)-.31*Xe((v-.378)/.11))}),ze(ie,Rt(re,1,(A,y)=>Oe(vt(A,0),0,Ot(-.08,.001,y)),!C),o),C){let A=ze(ie,Rt(g?re:6,De,(y,v)=>{let I=g?de*y:(2*y-1)*(bt(v)+.114);return Oe(I,v,-.012)},g),b);vs(A,(y,v,I,P)=>y.multiplyScalar(.89-.28*Xe((I-.38)/.106)))}function Ke(A,y,v,I,P,E=.004,z=6,B=3){return ze(ie,Rt(z,B,(q,Ue)=>Oe(Ot(y,v,q),Ot(I,P,Ue),E),!1),A)}function k(A,y,v,I=0,P=12,E=.004){let z=I?Math.max(re,P*4,l?20:40):re;ze(ie,Rt(z,1,(B,q)=>{let Ue=y+q*v+I*Math.asin(w(B*de*P))/(L/2);return Oe(vt(B,Ue),Ue,E)},!C),A)}function J(A,y,v=.005,I=14){return Z(ie,A,Array.from({length:I+1},(P,E)=>y(E/I)),v,g?7:5,1)}function ne(A,y,v,I=.009,P=.012){let E=S(ie,A,...Oe(y,v,P),I,I,I*.52,g?11:7);E.rotation.y=y}function Se(A,y,v,I=o,P=!1){let E=ye(ie,"Bordado",...Oe(A,y,P?.011:C?.002:.011));E.rotation.y=A,E.scale.setScalar(v),Mf(E,d,c,Y,I,!g)}if(l){if(K?(k(o,.332,.175),k(c,.392,.05,.046,8,.011)):(te||W||f==="su\xE9ter")&&(k(Y,.508,.065),k(c,.445,.04)),F){Ke(s,-.73,.73,.021,.466,.01,5,4);for(let A of[-1,1])Ke(s,.41*A-.11,.41*A+.11,.405,.901,.014,2,4)}U&&Ke(o,-.064,.064,.012,.758,.012,2,7),f==="capucha"&&S(ie,o,0,.407,-.147,.19,.117,.104,9),me&&S(ie,c,0,.453,.02,.185,.064,.163,10),ge&&ze(ie,Rt(8,1,(A,y)=>Oe(-.97+1.85*A+.178*(y-.5),.73-.57*A+.051*(y-.5),.033),!1),s);return}if(k(F?s:o,.012,O?.09:.051),M("capucha","buzo","chaqueta","su\xE9ter")&&k(c,.044,.018,0,12,.006),K)k(o,.315,.22),k(Y,.336,.023,0,12,.008),k(Y,.492,.023,0,12,.008),k(c,.404,.045,.043,12,.009),g&&k(Y,.417,.014,.043,12,.012);else if(W||te||d==="Skater"&&_%2===1){let A=W?.524:.548,y=te?.07:0;k(Y,A,.058,y,2),k(c,A-.047,.034,y,2),g&&k(o,A+.076,.018,y,2)}else if(f==="parka")for(let A=0;A<4;A++)k(o,.168+A*.17,.014);else if(f==="su\xE9ter"||d==="Chill"&&f==="ancha")for(let A=0;A<4;A++)k(A%2?a:o,.168+A*.103,.037);else d==="T\xE9cnico"&&(k(c,.534,.024),g&&k(Y,.572,.014));if(C||U){for(let A of[-1,1]){let y=v=>A*(bt(v)+(C?.01:.028));if(J(M("motera","sastre")?x:o,v=>Oe(y(v),v,.004),.009,20),g&&J(M("parka","buzo")?c:a,v=>Oe(y(v)+.05*A,v,.008),.003,20),A===1&&C)for(let v=0;v<4;v++){let I=.138+v*.116;ne(x,y(I)+.077,I,.009,.011)}}if(d==="Escenario"&&C)for(let A of[-1,1])for(let y=0;y<5;y++){let v=.162+.092*y;ne(y%2?c:Y,A*(bt(v)+.163),v,.011,.011)}if(U){let A=h(ie,x,...Oe(0,.61,.013),.019,.04,.009,.003);A.rotation.z=.14}if(d==="G\xF3tico"&&M("sastre","chaleco","peto"))for(let A=0;A<3;A++){let y=.141+.067*A;for(let v of[-1,1])J(x,I=>Oe(v*(I-.5)*.43,y+.054*I,.012),.0035,6)}if(M("camisa","motera","sastre","chaqueta"))for(let A of[-1,1]){let y=M("motera","sastre")?o:f==="chaqueta"?b:a,v=M("motera","sastre")?[[.18*A,.473,.028,.02],[.118*A,.477,.101,.053,.023],[.135*A,.401,.134,.05,.018],[.099*A,.355,.164,.044,.015],[.064*A,.268,.178,.001]]:[[.158*A,.466,.027,.024],[.114*A,.478,.093,.05,.027],[.124*A,.436,.129,.045,.015],[.093*A,.378,.167,.003]];Ye(ie,y,v,[0,0,1],g?14:8,g?3:2),M("sastre","motera")&&S(ie,x,A*.136,.397,.154,.01,.01,.006,9)}}else if(f==="capucha"){S(ie,o,0,.407,-.147,.19,.117,.104,g?26:12);let A=Be(ie,r,0,.466,-.016,.14,.033,re);A.scale.x=1.2,A.rotation.x=L/2-.21;for(let y of[-1,1])J(Y,v=>Oe(y*(.274+.024*w(v*de)),.665-v*(y===1?.26:.293),.015),.005,9),ne(c,y*.269,y===1?.405:.372,.012,.016)}else if(f==="polo"){for(let A of[-1,1])Ye(ie,o,[[A*.138,.477,.009,.015],[A*.102,.479,.094,.047,.025],[A*.079,.426,.148,.04,.015],[A*.068,.39,.166,.002]],[0,0,1],10,3);Ke(o,-.064,.064,.491,.765,.004,3,6),ne(Y,0,.57),ne(Y,0,.629)}else{let A=Be(ie,F?b:o,0,.477,-.004,.106,f==="su\xE9ter"?.029:.014,re);A.rotation.x=L/2-.19,A.scale.x=1.28}if(F){Ke(s,-.73,.73,.049,.473,.007,14,10),Ke(s,L-.7,L+.7,.049,.446,.007,14,10);for(let A of[-1,1])Ke(s,.41*A-.114,.41*A+.114,.401,.925,.01,4,10),Ke(s,L+.41*A-.114,L+.41*A+.114,.412,.925,.01,4,10),ne(x,A*.414,.439,.014,.018);Ke(t.jeans,-.34,.34,.176,.352,.014,8,5),g&&Ke(c,-.21,.013,.29,.316,.019)}else if(C||U||f==="capucha")for(let A of[-1,1]){if(["T\xE9cnico","Urbano"].includes(d)||M("peto","parka","chaqueta")){let y=A*.753;Ke(o,y-.214,y+.214,.295,.486,.011,7,6),Ke(a,y-.232,y+.232,.427,.49,.016),ne(x,y,.449,.009,.024)}J(M("motera","sastre")?x:o,y=>Oe(A*(.466+y*.45),.272-y*.098,.011),.008,7)}else if(!K){let A=f==="polo"||f==="su\xE9ter"||G||ge;Se(A?.596:0,A?.426:W||te?.337:.373,A?.437:.917,o)}if(!F&&C&&!ge&&M("camisa","peto","chaqueta","motera")&&Se(0,.419,.54,o),["Rock","Metal","G\xF3tico"].includes(d)&&!F){let A=d==="G\xF3tico"?c:x;J(A,v=>Oe((v-.5)*1.26,.526+.178*Ft(2*v-1),.02),.0055,16),g&&d==="Metal"&&J(x,v=>Oe((v-.5)*1.46,.474+.237*(2*v-1)**2,.021),.0038,17);let y=Be(ie,A,...Oe(0,.497,.023),.02,.0055,16);y.scale.y=1.18}if(ge){let A=(P,E)=>Ot(-1.02,.863,P)+.104*(E-.5)*2,y=P=>ze(ie,Rt(24,2,(E,z)=>{let B=P?1-z:z,q=A(E,B),Ue=.754-.57*E+.026*(B-.5)*2;return Oe(P?L-q:q,Ue,P?.019:.026)},!1),s);y(!1),y(!0);for(let P of[-1,1]){let E=P<0?-.975:.834,z=P<0?.747:.184;J(s,B=>Oe(Ot(E,P*L-E,B),z+(P<0?.089:0)*w(B*L),.024),.022,13)}h(ie,x,...Oe(-.979,.739,.034),.056,.023,.012,.003).rotation.set(.12,-.966,-.598,"YXZ");let I=ye(ie,"Bananero",...Oe(.884,.191,.039));I.rotation.y=.886,I.rotation.z=-.19,h(I,s,0,0,0,.144,.103,.059,.023),h(I,t.jeans,0,-.009,.029,.118,.062,.019,.009),h(I,c,0,.012,.039,.102,.009,.004),g&&h(I,x,.034,.003,.046,.009,.025,.006,.002)}if(me){for(let A of[-1,1]){let y=Array.from({length:19},(v,I)=>{let P=I*de/18+L;return[.168*w(P),.475+.013*A-.047*N(P),.158*N(P),.043-.005*A,.036]});Ye(ie,c,y,[0,1,0],g?11:7,g?2:1)}for(let A of[-1,1]){let v=function(I,P,E,z){ze(ie,Rt(4,g?8:4,(B,q)=>{let Ue=Ot(P,E,q),Ne=.421+A*(.113+.146*Ue)+(B-.5)*.306;return Oe(Ne,.694-y*1.58*Ue,z+A*.003+.002*w(L*B))},!1),I)},y=A===1?.175:.243;v(c,1,0,.027),v(o,.921,.867,.029),g&&v(Y,.84,.806,.029)}}if(!me&&d==="Lector"&&["chaleco","sastre","camisa"].includes(f)){let A=ye(ie,"Corbat\xEDn",0,.391,.177);for(let y of[-1,1])S(A,c,.037*y,0,0,.034,.031,.014,12);h(A,o,0,0,.009,.036,.031,.031,.009)}g&&!F&&!K&&!ge&&Se(L,.349,C||U?.816:.46,o,!0)}function tl(i,e,t,n){let{pie:s,metal:r,detalle:o,oscura:a}=$s(n),{shoe:c,skin:l,perfil:{acento:u,lejano:f,medio:d}}=n,p=ye(i,"Zapatilla"+e),m=s==="B",g=s==="H",_=s==="V",x=s==="R",b=s==="S",T=s==="M",M=s==="L",C=s==="T",U=t?1.065:1;p.scale.set(U*(m?1.06:T?.95:1),1,U*(x?1.025:m?1.013:.991));let O=x?.111:.123,G=m||_?.73:x?.9:.818,K=(ae,le)=>V(p,ae,le,f?10:d?14:24,o?2:1,G,($,ie,$e)=>[$*(.978+.056*w(($e+.046)*17)),ie+tt(0,$e-O)**2*(x?3.6:2.54),$e]),W=a?"#dfd8ca":"#fff4de",F=m||a?"#1c1b29":"#5f4031",me=C?n.rib:m?"#352d35":T?"#794733":b?"#e7b26d":W,te=-.096+(m||x||C?.05:T||b?.032:.042);if(f){let ae=m?.126:g?.096:b?.008:.042;K(me,[[-.096,.002,.002,.05],[-.096,.078,.145,.05],[te,.08,.149,.05]]),K(c,[[te-.003,.08,.149,.05],[-.018,.074,.118,.023],[ae,.063,.078,-.006],[ae+.005,.045,.05]]);return}if(K(F,[[-.096,.002,.002,.05],[-.096,.068,.131,.05],[-.093,.078,.145,.05],[-.082,.08,.146,.05]]),K(me,[[-.083,.08,.146,.05],[te-.011,.082,.15,.05],[te-.004,.081,.149,.05],[te,.076,.146,.05]]),b){K(l,[[te-.007,.068,.143,.051],[-.038,.069,.141,.048],[-.021,.065,.115,.023],[.009,.053,.069],[.031,.05,.05]]);for(let ae of[.052,.131]){let le=ae<.1?.016:-.014;Ye(p,c,[[-.076,te-.003,ae,.024],[-.071,le-.018,ae,.024,.008],[0,le,ae,.024,.007],[.071,le-.018,ae,.024,.008],[.076,te-.003,ae,.024]],[0,1,0],8,o?4:2),o&&(h(p,r,e*.059,le-.006,ae,.023,.01,.039,.003).rotation.z=-e*.38)}S(p,l,0,.007,0,.053,.046,.058,o?16:8);return}let Y=m?.126:g?.098:T?.023:C?.067:x?.059:M?.033:.043,re=[[te-.007,.079,.147,.049],[te+.019,.078,.144,.047],[T?-.019:-.007,.072,T?.126:.112,T?.035:.019],[T?.008:.018,.069,.085,-.003],[Y,.067,.078,-.006]];if(K(c,re),K(T?F:m?"#272333":g?u:W,[[Y-.016,.069,.08,-.006],[Y-.003,.071,.082,-.006],[Y+.006,.068,.079,-.006],[Y+.008,.05,.055]]),S(p,m||g?c:n.skin,0,Y-.006,0,.056,.024,.06,o?14:8),(_||g||C)&&S(p,C?F:W,0,te+.016,.149,.074,.024,.055,o?18:8),m&&K("#4e4141",[[te-.005,.08,.149,.049],[te+.002,.08,.15,.049]]),T){h(p,c,0,-.005,.107,.131,.029,.048,.012),h(p,r,0,.01,.11,.062,.009,.022,.004),o&&Z(p,n.seam,[[-.067,-.02,.07],[-.056,-.016,.144],[0,-.019,.18],[.056,-.016,.144],[.067,-.02,.07]],.003,6,3);return}if(M){for(let ae=0;ae<2;ae++){let le=.08+.038*ae,$=.031-ae*.026;Ye(p,W,[[-.065,$-.041,le,.009],[-.049,$-.004,le,.014,.006],[0,$+.003,le,.013,.006],[.052,$-.003,le,.015,.006],[.063,$-.031,le,.012]],[0,1,0],7,o?3:1),o&&h(p,u,.046*e,$,le,.024,.009,.025,.003)}return}if(x||g||_){for(let ae of[-1,1])Ye(p,x?u:_?W:n.coat,[[ae*.066,.018,-.051,.002],[ae*.074,.002,-.009,.015,.004],[ae*.078,-.023,.029,.017,.006],[ae*.08,x?.004:-.031,.09,.002]],[ae,0,0],7,2);x&&K(c,[[te-.018,.083,.15,.05],[te-.01,.083,.15,.05]])}let De=m?6:g?5:C?4:3;for(let ae=0;ae<De;ae++){let le=.119-.014*Math.min(ae,3),$=-.007+ae*.014+tt(0,ae-3)*.014;Z(p,C?u:m?r:W,[[-.04,$-.009,le],[0,$,le+.005],[.04,$-.009,le]],.0057,6,o?3:1)}if(o&&(h(p,m?u:n.rib,0,Y-.007,-.085,.033,.046,.012,.004),m||C)){for(let ae=0;ae<6;ae++)h(p,F,0,-.093,-.05+ae*.034,.141,.007,.017);m&&h(p,r,e*.068,.082,-.009,.009,.026,.037,.004)}}var sn="#fff2d3",Ks="#ffbc38",Sf="#f9ecce",za="#147e7c";var Ef="#d45732";function Ba(i){let e=i.perfil;return!!e&&(e.base>=2||e.variante>0||e.lejano||e.medio)}function Tf(i,e,t,n,s){let r=ye(i,"Margarita",e,t,n);r.scale.setScalar(s);for(let o=0;o<7;o++){let a=de*o/7;S(r,sn,.022*w(a),.022*N(a),0,.009,.016,.005,10).rotation.z=-a}return S(r,Ks,0,0,.004,.014,.014,.006,14),r}function nl(i,e,t){if(Ba(t))return el(i,e,t);let{skin:n,coat:s,rib:r,pants:o,jeans:a,shoe:c,seam:l}=t;V(i,o,[[-.089,.075,.061],[-.051,.167,.113],[-.009,.201,.143],[.09,.198,.144],[.135,.16,.11]],32,3,.88),V(i,n,[[.42,.102,.095],[.505,.078,.072],[.589,.075,.07],[.65,.07,.06]],24,2);let u=ye(i,"Chaqueta");if(e){V(u,r,[[-.004,.197,.151],[.008,.21,.165],[.044,.221,.17],[.049,.208,.165]],40,2,.93);let f=[[.018,.197,.154],[.04,.23,.178],[.09,.242,.188],[.198,.235,.184],[.298,.233,.175],[.396,.249,.165],[.44,.243,.152],[.477,.211,.138],[.502,.151,.106],[.503,.076,.075]],d=V(u,sn,f.map(([_,x,b])=>[_,x*.95,b*.955]),38,3,.94);vs(d,(_,x,b,T)=>_.multiplyScalar(.88-.32*Xe((b-.422)/.08)));let p=Be(u,"#f4dabb",0,.496,0,.086,.01);p.rotation.x=L/2-.14;let m=(_,x,b=0)=>{let[T,M,C]=Qi(f,x),U=.26+.085*w(L*x)+.12*Xe((x-.65)/.32),O=Ot(U,de-U,_);return[(M+b)*Ki(w(O),.94),T,(C+b)*Ki(N(O),.94)]},g=ze(u,Rt(60,36,(_,x)=>m(_,x),!1),s);vs(g,(_,x,b,T)=>_.multiplyScalar(.94-.22*Xe((b-.395)/.096)-.12*Xe((.09-b)/.08)+.022*w(x*347)));for(let _ of[-1,1]){let x=Array.from({length:29},(T,M)=>m(_===1?0:1,M/28));Z(u,r,x,.0085,7,1),Z(u,"#ffcc73",x.map(([T,M,C])=>[T+.006*_,M,C+.005]),.0035,6,1),Ye(u,"#f6dbb1",[[.17*_,.469,.012,.035],[.111*_,.49,.08,.058,.035],[.112*_,.454,.126,.053,.029],[.098*_,.39,.174,.028,.015],[.078*_,.365,.171,.001]],[0,0,1],18,4),Z(u,l,[[.1*_,.11,.176],[.15*_,.165,.143],[.187*_,.211,.113]],.009,7,3),Z(u,"#ffb85a",[[.105*_,.109,.176],[.155*_,.164,.143],[.194*_,.21,.111]],.004,7,3);let b=ye(u,"Bolsillo"+_,.149*_,.31,.143);b.rotation.y=.55*_,h(b,"#cc7022",0,0,0,.102,.043,.012,.006),h(b,"#f89c3d",0,.005,.003,.104,.037,.013,.006),S(b,"#6d3a2b",0,0,.012,.009,.009,.004,11)}for(let _=0;_<5;_++){let[x,b,T]=m(0,.15+_*.14);S(u,"#fbd28a",x+.014,b,T,.008,.008,.004,10)}h(u,"#913c23",-.151,.36,.14,.055,.026,.007,.003).rotation.y=-.57,h(u,sn,-.151,.36,.144,.036,.007,.006,.002).rotation.y=-.57}else{let f=V(u,s,[[.013,.168,.129],[.038,.205,.16],[.079,.221,.174],[.12,.216,.171],[.214,.205,.154],[.311,.21,.166,.007],[.389,.218,.15],[.429,.224,.142],[.473,.203,.116],[.498,.133,.102],[.5,.073,.073]],44,3,.95,(_,x,b,T)=>[_+.004*w(5*T+x*17)*w(x*7),x+.006*N(4*T+x*2),b+.005*w(8*T+2*x)*w(6*x)]);vs(f,(_,x,b,T)=>_.multiplyScalar(.76+.24*Xe((b-.025)/.118)-.27*Xe((b-.38)/.12))),V(u,r,[[.004,.197,.15],[.008,.206,.159],[.043,.207,.161],[.05,.203,.158]],38,2,.94),V(u,"#40b4a5",[[.013,.207,.161],[.018,.207,.161]],38,1,.94);let d=ye(u,"Capucha",0,.44,-.105);d.rotation.x=.34,S(d,r,0,-.026,-.002,.193,.116,.136,30),Z(d,s,[[-.165,.011,-.069],[-.106,.014,-.111],[0,.011,-.133],[.106,.014,-.111],[.165,.011,-.069]],.008,8,3);let p=Be(u,s,0,.48,-.024,.124,.041,40);p.scale.set(1.21,1,1),p.rotation.x=L*.5-.27;let m=Be(u,"#074e56",0,.497,-.024,.111,.025,36);m.scale.x=1.17,m.rotation.x=L*.5-.27;let g=Be(u,"#30a69b",0,.477,-.028,.162,.004,38);g.scale.x=1.17,g.rotation.x=L*.5-.27;for(let _ of[-1,1]){let x=.053*_;S(u,"#133f4c",x,.45,.138,.011,.011,.004);let b=.276+(_===1?.022:0);Z(u,sn,[[x,.45,.141],[.053*_,.422,.17],[.047*_,.362,.183],[.057*_,b,.182]],.0053,7,4),h(u,Ks,.057*_,b,.182,.013,.026,.014,.005),Z(u,r,[[.092*_,.201,.149],[.116*_,.165,.143],[.16*_,.136,.125]],.007,8,4),Z(u,"#29a49a",[[.097*_,.202,.147],[.121*_,.166,.14],[.163*_,.14,.122]],.004,7,3)}Z(u,r,[[-.151,.082,.136],[-.079,.078,.17],[0,.078,.175],[.079,.078,.17],[.151,.082,.136]],.002,6,4),Tf(u,.129,.349,.143,.87).rotation.y=.5}}function il(i,e,t,n){if(Ba(n))return tl(i,e,t,n);let{shoe:s}=n,r=t?1.08:1,o=ye(i,"Zapatilla"+e);o.scale.set(r,1,r);let a=(c,l,u)=>[c*(.977+.05*w((u+.049)*19)),l+tt(0,u-.117)**2*2.81,u];for(let[c,l]of[["#533c36",[[-.096,.001,.001,.048],[-.096,.063,.125,.048],[-.094,.075,.144,.049],[-.085,.077,.147,.05]]],[Sf,[[-.087,.077,.147,.05],[-.08,.081,.15,.05],[-.058,.082,.15,.05],[-.051,.078,.147,.049]]],[s,[[-.059,.079,.147,.049],[-.027,.077,.144,.047],[-.008,.074,.111,.019],[.026,.069,.087,0],[.042,.068,.081,-.006],[.046,.064,.078,-.006]]],[sn,[[.025,.071,.082,-.006],[.042,.071,.08,-.006],[.048,.069,.078,-.006],[.049,.047,.054,0]]]])V(o,c,l,28,2,.79,a);S(o,sn,0,-.04,.149,.073,.027,.056,22);for(let c=0;c<4;c++){let l=.066+c*.017,u=.034-c*.012;Z(o,sn,[[-.04,u-.008,l],[0,u,l+.004],[.04,u-.008,l]],.005,7,3)}for(let c of[-1,1])Ye(o,sn,[[c*.067,.011,-.038,.001],[c*.072,.007,-.014,.01,.005],[c*.076,-.018,.024,.014,.006],[c*.079,-.035,.103,.001]],[c,0,0],8,3),h(o,"#e5c998",c*.078,-.067,.014,.003,.01,.076,.001);h(o,t?Ef:za,0,.033,-.089,.036,.045,.012,.005),S(i,sn,0,.027,0,.059,.034,.063,16);for(let c=0;c<6;c++)h(o,"#75503b",0,-.096,-.045+.036*c,.128,.003,.011,.001)}function ka(i,e,t,n,s){let r=[],o=e?s.coat:s.pants,a=e?s.rib:s.jeans;function c(x,b,T=o,M=1,C=1){r.push({t:x,w:b,col:T,ao:M,ratio:C})}let l=Ba(s);l?Kc(e,t,s,c):e?(c(-.169,.001,o,.9),c(-.158,.038),c(-.128,.066),c(-.082,.084),c(-.034,.093),c(.012,.096),c(.07,.095),c(.137,.089),c(.234,.081),c(.327,.077),c(.382,.075,o,.96),c(.425,.081),c(.457,.074,o,.89),c(.489,.073,o,.94),c(.526,.075),c(.568,.078),c(.596,.075),c(.636,.079),c(.71,.078),c(.795,.075),c(.836,.077),c(.865,.07,o,.9),c(.878,.058,o,.77),c(.881,.059,a),c(.906,.058,a),c(.908,.058,n?sn:"#3eafa3"),c(.924,.057,n?sn:"#3eafa3"),c(.926,.057,a),c(.95,.055,a),c(.967,.051,a),c(.97,.04,a,.76)):(c(-.09,.065,o,.59),c(-.053,.09,o,.78,1.18),c(.024,.105,o,.77,1.26),c(.112,.105,o,.9,1.25),c(.231,.094,o,1,1.17),c(.346,.085,o,1,1.1),c(.405,.081),c(.459,.081),c(.489,.079,o,.92),c(.521,.082),c(.56,.082),c(.665,.082),c(.741,.079),c(.794,.074),c(.845,.076),c(.866,.071,o,.89),c(.875,.077,a),c(.881,.078,a),c(.925,.078,a),c(.93,.072,a,.8),c(.93,.055,a,.57),c(.932,.053,sn,.7),c(.96,.052,sn),c(.995,.051,sn));let u=s.perfil?.lejano?7:s.perfil?.medio?10:20;if(u===7){let x=-1;r=r.filter(({t:b,col:T,w:M},C)=>{let U=r[C+1],O=r[C-1],G=U&&Math.abs(U.w-M)>.012||O&&Math.abs(O.w-M)>.012;return U&&O&&!G&&b-x<.114&&!(O.col!==T&&U.col===T)?!1:(x=b,!0)})}let f=r.length-1,d=l?Qc(e,t,s,r,u):null,p=d&&r.map((x,b)=>Array.from({length:u},(T,M)=>d(M,b))),m=Rt(u,f,(x,b,T,M)=>[w(x*de),b,N(x*de)]),g=vo(i,m,(x,b,T,M)=>{let{col:C,ao:U}=r[Math.floor(M/u)],O=p?p[Math.floor(M/u)][M%u][1]:C;return new rt(O).multiplyScalar(U*(1+(x*t>.98?.045:0)))},(e?"Manga":"Pantal\xF3n")+t),_=r.map(({w:x,ratio:b,t:T},M)=>Array.from({length:u},(C,U)=>{let O=U/u*de,G=x*(n&&e?1.055:1)*(1+.018*w(5*O+M*.38)),K=p?G*p[M][U][0]:G;return[w(O)*K,N(O)*K*b]}));return function(b,T,M){let C=T.clone().sub(b).normalize(),U=M.clone().sub(T).normalize(),O=m.attributes.position.array,G=Ge(1,0,0);for(let K=0,W=0;K<r.length;K++){let F=r[K].t,me=e?.235:.165,ge=Zn((F-.5+me)/(me*2)),te=C.clone().lerp(U,ge).normalize(),Y=G.clone().addScaledVector(te,-G.dot(te)).normalize(),re=Ge().crossVectors(Y,te),De=F<.5?b.clone().lerp(T,F*2):T.clone().lerp(M,(F-.5)*2);if(Ft(F-.5)<me){let ae=b.clone().lerp(T,1-me*2),le=T.clone().lerp(M,me*2),$=ge;De.copy(ae).lerp(T,$).lerp(T.clone().lerp(le,$),$)}for(let ae=0;ae<u;ae++){ae===0&&g.captureFrame&&g.captureFrame(K,De,Y,te,re);let[le,$]=_[K][ae];O[W++]=De.x+Y.x*le+re.x*$,O[W++]=De.y+Y.y*le+re.y*$,O[W++]=De.z+Y.z*le+re.z*$}}m.attributes.position.needsUpdate=!0,m.computeVertexNormals()}}var oi="#103b46",Af="#d99c5b",Va="#fff9e9";function yo(i,e,t,n,s,r=oi){let o=ye(i,"Sello",e,t,n);o.scale.setScalar(s/96);let a=new mn;a.moveTo(-43,-12),a.lineTo(-43,23),a.quadraticCurveTo(-43,42,-24,42),a.lineTo(14,42),a.quadraticCurveTo(33,42,33,23),a.lineTo(33,-12),a.quadraticCurveTo(33,-32,14,-32),a.lineTo(-24,-32),a.quadraticCurveTo(-43,-32,-43,-12);let c=new Ji;c.moveTo(-26,-9),c.quadraticCurveTo(-26,-16,-19,-16),c.lineTo(8,-16),c.quadraticCurveTo(16,-16,16,-9),c.lineTo(16,18),c.quadraticCurveTo(16,25,9,25),c.lineTo(2,25),c.lineTo(2,8),c.lineTo(-5,12),c.lineTo(-12,8),c.lineTo(-12,25),c.lineTo(-19,25),c.quadraticCurveTo(-26,25,-26,18),c.closePath(),a.holes.push(c),ze(o,new Di(a,5),r);let l=new mn;l.moveTo(-8,-1),l.lineTo(15,-1),l.lineTo(44,-36),l.lineTo(21,-36),l.closePath(),ze(o,new Di(l),Ks,0,0,.35)}function sl(i,e,t,n,s){let r=ye(i,"Gu\xEDa",e,t,n);r.scale.setScalar(s),h(r,Va,0,0,0,.156,.099,.002,.001),h(r,oi,-.043,.032,.0014,.048,.012,4e-4);for(let o=0;o<3;o++)h(r,"#716b58",-.022-o*.007,.014-.009*o,.0014,.09-.014*o,.003,4e-4);for(let o=0;o<30;o++)h(r,oi,-.066+.00445*o,-.024,.0014,.0012+.0011*(o%3),.024+.003*(o%2),5e-4);return yo(r,.048,.016,.0016,.04),r}function rl(i){let e=ye(i,"Encomienda");h(e,Af,0,0,0,.49,.305,.333,.007),h(e,"#c48b52",0,.119,0,.491,.009,.334,.003),h(e,"#e2ab69",0,.139,0,.493,.033,.337,.004);for(let t of[-1,1]){let n=ye(e,"Frente"+t);n.rotation.y=t>0?0:L,h(n,oi,0,.005,.17,.072,.303,.003,.001),h(n,Ks,.026,.005,.172,.006,.302,.001),yo(n,-.139,-.003,.168,.123),sl(n,.14,.033,.17,1).rotation.z=-.05;for(let r=0;r<2;r++){let o=.163+r*.026;h(n,oi,o,-.088,.168,.005,.04,.001),Z(n,oi,[[o-.009,-.078,.168],[o,-.067,.168],[o+.009,-.078,.168]],.003,5,1)}h(n,oi,.176,-.111,.168,.042,.004,.001);for(let r=0;r<3;r++)yo(n,-.004,.103-.098*r,.172,.037,Va);let s=ye(e,"Costado"+t,t*.247,0,0);s.rotation.y=t*L/2,h(s,"#966034",0,-.126,0,.27,.002,.001),yo(s,.082,.077,.001,.053),h(s,oi,-.105,.079,0,.05,.012,.001)}return h(e,oi,0,.157,0,.072,.003,.34,.001),h(e,Ks,.026,.159,0,.006,.001,.336),sl(e,-.14,.159,.01,1.08).rotation.x=-L/2,e}function ol(i){let e=ye(i,"Macetero");V(e,"#c55633",[[-.129,.002],[-.129,.101],[-.12,.11],[.065,.145],[.092,.14],[.098,.137]],32,2),V(e,"#ee7449",[[.045,.14],[.047,.157],[.055,.16],[.098,.16],[.106,.154],[.106,.132],[.086,.13]],38,2),V(e,"#ffe2ab",[[.024,.138],[.034,.14]],32,1),S(e,"#4f3028",0,.09,0,.136,.013,.136,22);let t=ye(e,"Hojas",0,.095,0);for(let n=0;n<10;n++){let s=n*2.4,r=.074+n%4*.021,o=.134+.032*w(n*4.5),a=ye(t,"Brote"+n);a.rotation.y=s,Ye(a,["#207057","#4a9f52","#68b249","#368843"][n%4],[[0,0,.024,.006],[0,r*.53,o*.52,.039,.009],[0,r*.92,o*.83,.046,.014],[0,r,o*1.26,.003,.002]],[0,1,0],10,4),Z(a,"#99c555",[[0,.01,.024],[0,r*.63,o*.52],[0,r*1.016,o*.83],[0,r*1.04,o*1.14]],.0018,5,2)}for(let n=0;n<3;n++){let s=[-.08,.012,.088][n],r=[.183,.25,.152][n];Z(t,"#41883e",[[0,-.008,0],[.65*s,.095,0],[s,r,.024]],.005);let o=ye(t,"Flor"+n,s,r,.024);o.rotation.set(-.3+.15*n,s*6,-s*6),n!==1&&o.scale.setScalar(.76);for(let a=0;a<9;a++){let c=a*de/9;S(o,Va,.035*w(c),.035*N(c),0,.014,.029,.012,10).rotation.z=-c}S(o,"#ffab18",0,0,.01,.027,.027,.017)}return e}function al(i){let e=ye(i,"Libros");for(let t=0;t<3;t++){let n=ye(e,"Tomo"+t,t===1?.015:0,.029+.057*t,0);n.rotation.y=[0,.082,-.033][t];let s=[za,"#ca4931","#ffd155"][t],r=[.31,.27,.295][t];h(n,"#fff0c7",0,0,.006,r-.012,.044,.195,.004);for(let o of[-1,1])h(n,s,0,o*.025,.003,r,.009,.216,.004);h(n,s,0,0,.102,r,.056,.022,.01);for(let o of[-1,1])h(n,sn,o*(r/2-.026),0,.114,.006,.052,.002);h(n,t===2?oi:sn,0,.005,.115,.111,.009,.002),h(n,t===2?oi:sn,0,-.009,.115,.059,.005,.002),t===2&&h(n,"#d44534",-.04,-.017,-.133,.024,.003,.085)}return e}function cl(i,e,t){let n=ye(i,"Mano"+e);S(n,t,0,0,-.012,.044,.044,.059,16),S(n,t,0,0,.035,.038,.057,.064,18);let s=[];for(let o=0;o<4;o++){let a=ye(n,"Dedo"+e+"_"+o,0,.038-o*.025,.062),c=[.084,.091,.084,.066][o],l=.0148-o*7e-4;Ye(a,t,[[0,0,-.013,l*.8],[.002*e,0,.002,l*1.08],[.004*e,0,.033,l],[0,0,c*.72,l*.96],[-.009*e,0,c-.007,l*.8],[-.013*e,0,c,1e-4]],[0,1,0],10,2),s.push(a)}let r=ye(n,"Pulgar"+e,-e*.009,.026,.008);return Ye(r,t,[[0,-.013,-.017,.016],[-.009*e,.012,.003,.024],[-.013*e,.038,.025,.02],[-.016*e,.052,.051,.017],[-.016*e,.056,.067,5e-5]],[1,0,0],12,3),{wrist:n,grip(o,a){s.forEach((c,l)=>c.rotation.y=-e*(.067+.72*o+l*.043*o-.027*a)),r.rotation.z=e*(.4*o-.22*a-.16)}}}var ll=[["Emilia","Casual",1,1,"ffb383","712f25","ffbc38"],["Bruno","Cotel\xE9",1.064,1.064,"bd704c","30232d","ec642f"],["Josefa","Verano",.963,.939,"dc895a","4d2820","ffbd34"],["Tom\xE1s","Verano",1.029,.968,"e9a56d","8e4922","ff6746"],["Isidora","Chill",.945,1.041,"ffbc90","66395b","ffc487"],["Vicente","Chill",.987,1.096,"a16442","291d26","a8df95"],["Florencia","Grunge",1.035,.954,"f4ad84","4e202e","ee9c56"],["Benjam\xEDn","Grunge",1.055,.924,"d08053","392725","e1be75"],["Antonia","Rock",.985,.927,"b97050","2c202d","f44e54"],["Joaqu\xEDn","Rock",1.018,1.071,"ffd0a3","733526","edab47"],["Martina","Metal",1.019,1.031,"eb986d","231f31","d4d9eb"],["Mat\xEDas","Metal",1.07,1.11,"9d5b3d","241c25","f35d45"],["Catalina","Urbano",.979,1.082,"874935","291c2d","ffe245"],["Diego","Urbano",1.025,.988,"df8d5f","302431","56dec7"],["Francisca","T\xE9cnico",1.034,1.008,"eba878","483432","9ff456"],["Nicol\xE1s","T\xE9cnico",1.043,1.065,"ab6749","271f23","ffa329"],["Amparo","G\xF3tico",.975,.9,"f7c39f","301f3c","d783ff"],["Gabriel","G\xF3tico",1.053,.946,"c47a58","211f30","e35188"],["Trinidad","Escenario",1.024,.964,"ad6240","753451","ffcf46"],["Crist\xF3bal","Escenario",1.009,.936,"ffb284","593b76","44e7fc"],["Sof\xEDa","Lector",.94,.974,"ffc599","a0572c","e68e57"],["Alonso","Lector",.986,1.059,"d6885f","543028","ffc95d"],["Valentina","Deportivo",1.041,.979,"d88550","462824","b9fa3f"],["Lucas","Deportivo",1.067,1.079,"854632","271f25","fd8038"],["Ray\xE9n","Andino",.958,1.054,"b16a46","291d24","f8c973"],["Felipe","Andino",1.008,1.096,"e9a575","63382c","71d6cd"],["Javiera","Skater",.998,1.012,"f5af82","82472b","eefe51"],["Sebasti\xE1n","Skater",.976,.987,"b66d4a","38212b","efa347"],["Renata","Retro",.964,1.069,"fed2ab","ac4d24","ffe563"],["Gaspar","Retro",1.058,.986,"c4754f","3b222c","f77d42"]],wf={Casual:["138c88 344a68 f5a429","ec7255 335677 eab15c","497fb5 50345e 5acbb2"],Cotel\u00E9:["e78c2e 263745 13797a","ac593d 293c55 cd872c","347967 654734 b23d28"],Verano:["ef644b 197f89 ffe071","23bbb5 1d5470 ff682d","ffe16e 34778a ee6642"],Chill:["ac86d9 405875 e9a7e8","7cc3a2 435867 ffd296","ee9b92 655686 b4efd6"],Grunge:["a94c48 3c4453 342936","325963 24303e 913b35","aa783e 3d3741 543f38"],Rock:["31293b 303c57 a33438","a12f36 262734 342a34","34405d 282837 99393b"],Metal:["262335 343343 272435","322f38 212030 41394a","453040 272433 332b38"],Urbano:["7954c6 353454 f7ad39","247b68 303245 ddf158","e67334 26334a 6de3de"],T\u00E9cnico:["295264 263645 667680","d76a29 334449 433842","37584e 242832 ccd454"],G\u00F3tico:["39274e 221d2e 332337","5c243f 261d2c 291e2f","282239 312238 523259"],Escenario:["e63f82 543669 ffcb50","2171b7 2f3266 ed54aa","7441bf 432656 50dede"],Lector:["a75635 614337 9a4d2b","457c65 59423a 7c4932","ba8638 4a5366 5d403b"],Deportivo:["1667c3 163455 e2ec5b","f45746 34365c aceffa","148770 233952 e8ab36"],Andino:["b54337 43405b ae6235","216f79 37384e a06b3b","d89041 373750 994f31"],Skater:["9676d8 3d4561 39315d","258d84 293953 fe904f","e69a36 42576b 354665"],Retro:["e08132 336875 9f432f","257e83 354571 d98837","bd5143 484570 309788"]},Cf={Casual:["5e9582","f9bd48","b24d86"],Cotel\u00E9:["7a5067","486a8c","ae7658"],Verano:["2287c1","cf568e","65a85d"],Chill:["80adce","c4a473","a7c16f"],Grunge:["563857","516438","8b5547"],Rock:["7b3b63","5b4839","222533"],Metal:["352034","4a4942","253646"],Urbano:["cc4469","3d5eab","beaa48"],T\u00E9cnico:["55546f","1c8589","8e3d3c"],G\u00F3tico:["332b2f","352449","321a28"],Escenario:["e45837","279c8f","9539aa"],Lector:["813e59","455680","78733d"],Deportivo:["5b47c6","148ba3","e47e14"],Andino:["995178","446448","6b529e"],Skater:["3874a1","c05249","517945"],Retro:["aa3d64","699446","5062a1"]},Qs=(i,e,t)=>"#"+[0,2,4].map(n=>Math.round((1-t)*parseInt(i.slice(n,n+2),16)+t*parseInt(e.slice(n,n+2),16)).toString(16).padStart(2,"0")).join("");function Ha(i,e=0){let[t,n,s,r,o,a,c]=ll[i],l=!!(i%2),u=wf[n],d=((i<2?0:i%2)+e)%3,p=Cf[n][d],[m,g,_]=u[d].split(" "),[,x,b]=u[(d+2)%3].split(" "),T=Math.floor(e/3),M=Qs(m,p,[0,1,.49,.77][T]),C=Qs(g,x,[0,.68,.28,1][T]),U={skin:"#"+o,coat:M,rib:Qs(M.slice(1),"22172d",.38),pants:C,jeans:Qs(C.slice(1),"f8eacf",.16),shoe:Qs(_,b,[0,1,.31,.58][T]),seam:Qs(M.slice(1),"fff0d9",.28)};return i<2&&!e&&Object.assign(U,i===0?{rib:"#0e696b",jeans:"#48607a",seam:"#267775"}:{rib:"#9d4924",jeans:"#344551",seam:"#a85528"}),{base:i,variante:e,hombre:l,piel:U.skin,pelo:"#"+a,estilo:n,acento:"#"+c,nombre:t,alto:s,ancho:r,colores:U}}var Gd=ll.map((i,e)=>Ha(e));var D=1514284,Ee=2633282,se=5398390,Ce=11188680,mt=14411243,Ve=16775921,He=16769967,Tn=16741679,Ae=15610700,$t=16347039,En=10363720,we=16763698,Ni=13400362,Ut=6417854,Et=1489340,bi=5953532,xn=3568615,bs=1395336,gn=11836671,Dn=7623127,Vn=1405538,_n=12410924,es=16299346,ut=6697511,Fi=1253954;function ke(i,e=0,t=0,n=0,s=0){let r=ye(i,"pieza",e,t,n);return r.rotation.z=s,r}function Xt(i,e=0,t=0,n=0){let s=ke(i,e,t,n);return s.rotation.x=-L/2,s}function Me(i,e,t,n,s,r,o,a=r,c=20){return ze(i,new $i(a,r,o,c),e,t,n,s)}function ce(i,e,t,n,s,r,o=.028,a=r,c=24){let l=Me(i,e,t,n,s,r,o,a,c);return l.rotation.x=L/2,l}function Jt(i,e,t,n,s,r,o=.028,a=r,c=20){let l=Me(i,e,t,n,s,r,o,a,c);return l.rotation.z=-L/2,l}function cn(i,e,t,n,s,r,o=.012,a=24,c=de){return Be(i,e,t,n,s,r,o,a,c)}function rn(i,e,t,n,s,r=s,o=10){let a=Ge(...t),c=Ge(...n),l=a.clone().lerp(c,.5),u=Me(i,e,...l,s,a.distanceTo(c),r,o);return u.quaternion.setFromUnitVectors(Ge(0,1,0),c.sub(a).normalize()),u}function vn(i,e,t,n=.02){return Z(i,e,t,n,8,3)}function Q(i,e,t,n,s,r,o,a=0){let c=ze(i,new oo(r,o),e,t,n,s);return c.rotation.z=a,c}function Ie(i,e,t,n,s,r,o=28){return ze(i,new fo(r,o),e,t,n,s)}function ft(i,e,t,n,s=0,r=0){let o=new mn(t.map(c=>new he(...c))),a=s?new Ui(o,{depth:s,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:2}):new Di(o);return ze(i,a,e,0,0,n)}function Nn(i,e,t,n,s,r,o=5){return ft(i,e,Array.from({length:2*o},(a,c)=>{let l=c*L/o,u=c%2?r*.43:r;return[t+u*w(l),n+u*N(l)]}),s)}var Rf={\u00D3:"25552",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"67555",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247",0:"75557",1:"26227",2:"71247",3:"71317",4:"55711",5:"74717",6:"64757",7:"71122",8:"75757",9:"75713",":":"02020"," ":"00000"};function St(i,e,t,n,s,r,o){let a=[],c=[];for(let u=0;u<t.length;u++){let f=Rf[t[u]];t[u]==="\xD3"&&Q(i,e,n+((u-t.length/2)*4+2.34)*o,s+3.134*o,r,1.374*o,.591*o,.432);for(let d=0;d<5;d++)for(let p=0;p<3;p++){if(!(f[d]&4>>p))continue;let m=n+((u-t.length/2)*4+p+.5)*o,g=s+(1.5-d)*o,_=1;for(;p<2&&f[d]&4>>p+1;)p++,_++;let x=a.length/3;a.push(m,g,r,m+o*_,g,r,m+o*_,g+o,r,m,g+o,r),c.push(x,x+1,x+2,x,x+2,x+3)}}let l=new Zt;return l.setAttribute("position",new ot(a,3)),l.setIndex(c),ze(i,l,e)}function Kt(i,e,t,n,s,r,o,a=D){for(let c=0;c<r;c++)h(i,a,e,t+(c-(r-1)/2)*o,n,s,o*.42,.019,.004)}function ai(i,e,t,n,s,r=Ee){ce(i,D,e,t,n,s*1.18,s*.45),ce(i,r,e,t,n+s*.39,s,s*.45,s*.9),Q(i,Ve,e,t+s*.57,n+s*.629,s*.14,s*.58)}function ci(i,e,t,n,s,r){ce(i,D,t,n,s,r*1.16,.028),ce(i,e,t,n,s+.027,r,.044,r*.89,16)}function wr(i,e,t,n,s){ce(i,se,e,t,n,s*1.09,.01),h(i,D,e,t,n+.03,2*s,.63*s,.06,.014),h(i,D,e,t,n+.031,.63*s,2*s,.06,.014),ce(i,Ee,e,t,n+.064,.28*s,.012)}function Wa(i,e,t,n,s){[Ae,we,Et,xn].forEach((r,o)=>ci(i,r,e+s*N(o*L/2),t+s*w(o*L/2),n,s*.51))}function Dt(i,e,t=0,n=0){let s=ke(i,t,n,e);return s.rotation.y=L,s}function Fn(i,e,t,n,s){let r=Dt(i,e,t,n);r.scale.setScalar(s),Q(r,mt,0,0,.006,1,.353);for(let o=0;o<12;o++)Q(r,Ee,-.431+o*.036,0,.013,.011+o%3*.01,.243);for(let o=0;o<3;o++)Q(r,se,.186,.094-o*.094,.013,.439-.042*(o%2),.031)}function li(i,e,t,n){for(let s of[-1,1])for(let r of[-1,1]){let o=Dt(i,e,s*t,r*n);ce(o,se,0,0,0,.034,.018,.03,10),Q(o,Ce,0,0,.011,.034,.008,.486)}}function Ts(i,e,t,n,s,r=se){let o=Dt(i,e,0,t);h(o,D,0,0,.003,n,s,.023,.01),h(o,r,0,0,.013,n-.031,s-.031,.024,.011),Kt(o,0,s*.199,.028,n*.303,3,.039,Ee)}function ui(i,e,t,n,s,r=!1){let o=Dt(i,e,t,n);o.scale.setScalar(s),r&&Kt(o,0,.298,.006,.938,4,.06,D),h(o,se,0,0,.004,1,.211,.036,.017);for(let a=0;a<2;a++)h(o,D,-.334+.29*a,0,.027,.213,.109,.032,.011),h(o,Ce,-.334+.29*a,.019,.044,.146,.021,.012),ce(o,a?Ae:He,.204+a*.17,0,.037,.069,.057,.065,12),Ie(o,D,.204+a*.17,0,.069,.043,10)}function bo(i,e,t,n,s,r,o){for(let a=0;a<8;a++){let c=.22+.73*Math.abs(w(a*1.8+.4));Q(i,a%2?r:o,e+(a-3.5)*s*.21,t,n,s*.132,c*s)}}var Mo=[],ul=[];function xe(i,e,t,n,s){Mo.push({nombre:e,categoria:i,frases:[t,n]}),ul.push(s)}function hl(i){let e=ye(null,Mo[i].nombre);return ul[i](e),e}var ts="Videojuegos",Jn="Consolas y controles",So="M\xFAsica",Oi="Audio",ln="Instrumentos",er="Fotograf\xEDa y video",$n="Tecnolog\xEDa";function tr(i,e,t,n,s,r=Ve){h(i,e,0,0,0,1.42,2,.21,.05),h(i,D,0,0,-.023,1.426,1.93,.023,.009),h(i,e,-.696,0,.003,.065,1.95,.22,.03);let o=ke(i,0,0,.109);Q(o,t,0,-.066,0,1.314,1.756),Q(o,D,0,.848,.002,1.314,.194),St(o,Ve,"JUEGO",-.35,.847,.006,.024);for(let u=0;u<3;u++)Q(o,e,.42+u*.07,.85,.007,.044,.11,-.3);s(o),St(o,D,n,.014,.536,.06,1.16/(4*n.length)),St(o,r,n,0,.555,.065,1.16/(4*n.length)),Q(o,Ve,-.51,-.791,.067,.19,.21),St(o,D,"7",-.51,-.79,.07,.03);let a=ke(i,-.732,0,0,0);a.rotation.y=-L/2;let c=ke(a,0,0,.001,L/2);St(c,Ve,n,0,0,.003,.027);let l=ke(i,0,0,-.108);l.rotation.y=L,Q(l,t,0,0,0,1.32,1.88),St(l,r,n,0,.67,.006,.04);for(let u=0;u<2;u++)Q(l,e,u*.59-.295,.18,.003,.54,.49),Nn(l,r,u*.59-.295,.18,.006,.15,4+u);for(let u=0;u<5;u++)Q(l,r,-.04*(u%2),-.24-.071*u,.006,1.08-.08*(u%2),.025);Q(l,Ve,.29,-.78,.003,.53,.18);for(let u=0;u<13;u++)Q(l,D,.074+u*.036,-.78,.006,.011+.01*(u%3),.145)}xe(ts,"Videojuego Ruta 7","Vend\xED este juego de carreras. \xBFMe lo mandan con la caja original?","Va el Ruta 7. Adentro dej\xE9 el mapa con todos los atajos.",i=>{tr(i,xn,15090769,"RUTA 7",e=>{Ie(e,we,.08,.044,.006,.303),ft(e,En,[[-.655,-.37],[-.655,.09],[-.43,.211],[-.12,-.07],[.16,-.167],[.5,.162],[.655,.07],[.655,-.37]],.01),Q(e,3416136,0,-.599,.013,1.31,.687);for(let t of[-1,1])ft(e,He,[[t*.087,-.256],[t*.64,-.94],[t*.493,-.94]],.017),Q(e,Ae,t*.354,-.503,.021,.23,.22),Q(e,D,t*.302,-.652,.027,.171,.247);ft(e,Ae,[[-.433,-.608],[-.434,-.423],[-.233,-.194],[.233,-.194],[.434,-.423],[.433,-.608]],.03),ft(e,Fi,[[-.316,-.375],[-.192,-.232],[.192,-.232],[.316,-.375]],.035);for(let t of[-1,1])Q(e,we,t*.278,-.476,.04,.191,.069);Q(e,D,0,-.583,.04,.297,.076)},we)});xe(ts,"Videojuego \xD3rbita","\xBFCu\xE1nto sale despachar este juego del espacio?","Ya pas\xE9 todos los planetas de \xD3rbita. Ahora le toca viajar al juego.",i=>{i.scale.set(1,.894,1.14),tr(i,Dn,1906256,"\xD3RBITA",e=>{for(let s=0;s<14;s++)Nn(e,Ve,.57*w(2.1*s),.29-1.15*(s%9)/9,.004,.022+.008*(s%3),4);Ie(e,gn,-.049,-.209,.01,.383),Ie(e,Dn,.024,-.261,.014,.326);let t=ke(e,-.03,-.187,.024,.42);S(t,$t,0,0,0,.63,.061,.006,20),S(t,we,-.412,-.048,.01,.093,.039,.005);let n=ke(e,.282,.026,.037,-.69);ft(n,Tn,[[-.08,-.1],[0,-.36],[.08,-.1]],.002),ft(n,Ve,[[-.116,-.126],[-.093,.056],[0,.24],[.093,.056],[.116,-.126]],.006),Ie(n,Et,0,.016,.01,.06)},Ut)});xe(ts,"Videojuego Cosecha","Env\xEDo el juego de la granja. Le puse un cartoncito para que no se abra.","Mando una copia de Cosecha. Adentro va el c\xF3digo de la huerta extra.",i=>{i.scale.set(.891,1,.782),tr(i,Vn,7134956,"COSECHA",e=>{Ie(e,we,.391,.141,.007,.162);for(let t of[-.34,-.14])S(e,Ve,t,.148,.01,.173,.077,.004);Q(e,8502071,0,-.516,.02,1.31,.846),ft(e,4559696,[[-.65,-.94],[-.65,-.57],[.36,-.093],[.65,-.093],[.65,-.94]],.023),Q(e,Ae,-.11,-.231,.027,.62,.45),ft(e,ut,[[-.52,-.054],[-.11,.276],[.3,-.054]],.03),Q(e,He,-.11,-.286,.032,.27,.338),Q(e,ut,-.11,-.29,.035,.218,.304);for(let t of[-.62,.62])Q(e,He,-.11,-.29,.039,.03,.34,t);for(let t=0;t<4;t++){let n=.36+.078*(t%2),s=-.31-.142*t;Ie(e,we,n,s,.042,.075),Q(e,Vn,n+.036,s+.076,.045,.05,.115,-.55)}},He)});xe(ts,"Videojuego Cumbre","Vengo a mandar este juego de nieve. Me qued\xF3 repetido.","Cumbre va cerrado de f\xE1brica. \xBFLo podemos envolver en papel burbuja?",i=>{i.scale.set(1,.923,1.461),tr(i,1604009,2976960,"CUMBRE",e=>{Ie(e,$t,-.23,.023,.007,.265);for(let t=0;t<3;t++){let n=[-.36,.338,.034][t],s=[.086,.135,.34][t],r=[.29,.312,.51][t],o=.009+t*.009;ft(e,[9751039,6003679,12905471][t],[[n-r,-.941],[n,s],[n+r,-.941]],o),ft(e,[xn,bs,3373999][t],[[n,s],[n-.111,-.941],[n+r,-.941]],o+.003),ft(e,Ve,[[n,s],[n-r*.33,s-(s+.941)*.33],[n-.04,s-.231],[n+.045,s-.314],[n+.111,s-.225]],o+.006)}Q(e,D,.013,.334,.05,.013,.154),ft(e,Ae,[[.02,.408],[.185,.364],[.02,.323]],.052);for(let t=0;t<5;t++)Nn(e,Ve,.54*N(t*2),.28-.184*t,.041,.031,4)})});xe(ts,"Videojuego Buceo","Mando el Buceo con su manual. Ojo que la caja tiene una patita suelta.","Traje un juego de aventuras submarinas para enviarlo por encomienda.",i=>{i.scale.set(.921,1,.92),tr(i,Et,216963,"BUCEO",e=>{for(let n=0;n<8;n++)Ie(e,bi,.528*N(n*1.45),.322-n*.14,.003,.023+.009*(n%3));for(let n=0;n<6;n++){let s=-.51+n*.207;ft(e,1148545,[[s-.11,-.94],[s-.059,-.54+.141*w(n*7)],[s+.035,-.718],[s+.097,-.94]],.007)}let t=ke(e,.025,-.155,.012,.132);Q(t,Tn,-.34,0,.002,.287,.157),Q(t,we,-.48,0,.004,.073,.32),Q(t,we,.127,.26,.005,.064,.237),Q(t,we,.182,.376,.008,.172,.06),S(t,we,.019,0,.01,.429,.232,.006,22);for(let n=0;n<3;n++)Ie(t,Tn,n*.207-.169,0,.02,.094),Ie(t,Fi,n*.207-.169,0,.024,.071),Ie(t,bi,n*.207-.184,.017,.028,.032)},we)});xe(ts,"Videojuego Ritmo","Es el juego de baile. \xBFPuedo enviarlo as\xED, con la funda?","Me pidieron el Ritmo para un carrete. Lo quiero mandar hoy.",i=>{i.scale.set(1,.759,.842),tr(i,$t,5576032,"RITMO",e=>{for(let n=0;n<7;n++)Q(e,n%2?Ae:Dn,(n-3)*.167,-.292,.003,.118,.78+.347*w(4*n));Ie(e,D,0,-.163,.01,.486),Ie(e,3155269,0,-.163,.014,.39),Ie(e,$t,0,-.163,.019,.32);let t=ke(e,0,-.172,.025,.154);for(let n of[-.116,.146])Ie(t,Ve,n-.052,-.106,.01,.083),Q(t,Ve,n,-.006,.012,.056,.311);Q(t,Ve,.015,.14,.015,.318,.072);for(let n of[-1,1])Nn(e,we,.464*n,.21*n-.2,.032,.117,4)},Ve)});xe(ts,"Cartucho de Lluvia","Encontr\xE9 este cartucho en una feria. \xBFMe lo pueden despachar?","Va un juego antiguo de puzles. Le limpi\xE9 los contactos antes de traerlo.",i=>{h(i,Ce,0,0,0,1.63,1.94,.34,.094),h(i,se,0,-.778,.017,1.56,.404,.336,.043),h(i,D,0,-.875,.196,1.156,.201,.036,.014);for(let e=0;e<14;e++)h(i,we,e*.077-.501,-.887,.219,.048,.13,.012);h(i,se,0,.001,.169,1.203,1.174,.08,.049),Q(i,3424926,0,0,.213,1.128,1.101),St(i,Ve,"LLUVIA",0,.355,.22,.041);for(let e=0;e<5;e++)Q(i,bi,e*.186-.389,.133+e%2*.035,.23,.031,.112,-.32);S(i,Ae,0,-.126,.214,.386,.203,.019,18),Q(i,3424926,0,-.334,.236,.93,.393),vn(i,we,[[0,-.124,.244],[0,-.4,.244],[-.098,-.419,.244],[-.125,-.36,.244]],.023),Kt(i,0,.759,.179,1.32,3,.087,se),Fn(i,-.17,0,.313,1.007),li(i,-.17,.654,.631)});xe(ts,"Cartucho de Goleada","Consegu\xED el Goleada con los equipos de antes. Va bien envuelto.","Este cartucho es de colecci\xF3n. \xBFLe ponen algo para que no se raye?",i=>{h(i,Ee,0,0,0,2,.92,.41,.065),h(i,D,0,.29,0,2.211,.579,.463,.086),h(i,se,0,-.502,0,1.677,.129,.305,.03);for(let e of[-1,1]){for(let t=0;t<4;t++)h(i,se,e*.921,.154+t*.097,.229,.228,.036,.027,.011);ce(i,Ce,e*.835,-.27,.209,.051)}Fn(i,-.232,0,.256,1.367),h(i,Vn,0,.107,.228,1.456,.824,.062,.027),Q(i,Ut,0,.258,.265,1.413,.223),St(i,Vn,"GOLEADA",0,.26,.27,.034);for(let e=0;e<6;e++)Q(i,we,-.411,e*.047-.214,.27,.45,.021);Ie(i,Ve,.185,-.064,.269,.188),Ie(i,D,.185,-.064,.272,.084,5);for(let e=0;e<5;e++)Ie(i,D,.185+.157*w(e*de/5),-.064+.157*N(e*de/5),.275,.032,5)});function Ms(i,e,t,n,s,r,o=D,a=!1){h(i,o,e,t,n,s,r,.074,.035);let c=ke(i,e,t,n+.04);if(c.scale.set(s*.86,r*.79,1),Q(c,5617904,0,0,0,1,1),Ie(c,we,.238,.218,.003,.105),ft(c,bs,[[-.5,-.445],[-.5,-.091],[-.266,.215],[.046,-.036],[.258,.128],[.5,-.144],[.5,-.45]],.006),a){Q(c,1344647,0,-.364,.01,1,.272);for(let l=0;l<3;l++)Q(c,Ut,.135-l*.142,-.307-.071*l,.015,.171,.026);Ie(c,Ae,.398,.378,.019,.054);for(let l of[-1,1])for(let u of[-1,1])Q(c,Ve,.156*l,.169*u,.022,.098,.029),Q(c,Ve,.194*l,.112*u,.023,.022,.141);return}Q(c,Vn,0,-.4,.009,1,.201),Q(c,Ut,0,-.328,.012,1,.065),Q(c,He,-.153,-.193,.015,.091,.177),Q(c,Ae,-.158,-.089,.018,.128,.06);for(let l=0;l<3;l++)Ie(c,we,.059+l*.12,-.106+.075*(l%2),.022,.036,8)}xe(Jn,"Consola port\xE1til retro","Esta maquinita todav\xEDa funciona. La mando sin las pilas.","Quiero enviar mi primera consola. A\xFAn tiene el juego que m\xE1s me gustaba.",i=>{h(i,15918526,0,0,0,1.28,2,.397,.132),h(i,se,0,.397,.193,1.081,.934,.127,.057),Ms(i,0,.4,.258,.841,.688,3622986),wr(i,-.318,-.425,.2,.187);for(let e of[-1,1])ci(i,En,.325+.102*e,-.406+.062*e,.201,.099);for(let e of[-1,1])h(i,se,.096*e,-.746,.205,.139,.05,.041,.018).rotation.z=.33;for(let e=0;e<5;e++)h(i,Ee,.225+.057*e,-.828,.201,.021,.138,.021).rotation.z=-.298;Ie(i,Ae,-.486,.523,.261,.023),Ts(i,-.199,-.456,.912,.644,15059866),Fn(i,-.199,0,.184,.728),li(i,-.199,.469,.809),h(i,se,0,.727,-.191,.878,.379,.084,.033),h(i,Ee,0,.727,-.235,.754,.244,.027,.013)});xe(Jn,"Consola de bolsillo","Vend\xED la consola chica por internet y qued\xE9 de mandarla hoy.","\xBFPuedo mandar esta consola con la mica puesta? Reci\xE9n se la cambi\xE9.",i=>{h(i,D,0,0,0,2.353,1.036,.264,.116),Ms(i,0,0,.113,1.561,1.013);for(let e of[-1,1]){h(i,e<0?Et:Tn,e*1.017,0,.008,.467,1.079,.317,.138);let t=.225*e;ce(i,D,e*1.027,-t,.156,.135,.087),ce(i,se,e*1.027,-t,.216,.107,.047),h(i,se,e*.982,.536,-.043,.311,.066,.176,.029)}wr(i,-1.008,-.215,.163,.134),Wa(i,1.012,.227,.169,.118),li(i,-.132,.659,.394),Fn(i,-.132,0,-.219,.864);for(let e of[-1,1])Kt(Dt(i,-.132),e*.414,.153,.003,.422,4,.079,se)});xe(Jn,"Consola plegable","Les traigo esta consola de dos pantallas. Guard\xE9 el l\xE1piz en su ranura.","Es una consola que se dobla. Porfa, cuiden la bisagra al embalarla.",i=>{h(i,Dn,0,-.42,.3,1.842,.189,1.004,.074);let e=Xt(i,0,-.326,.308);h(e,gn,0,0,.016,1.735,.915,.057,.028),Ms(e,0,0,.042,.945,.751),wr(e,-.676,.068,.058,.136),Wa(e,.673,.066,.055,.116),Jt(i,Ee,0,-.31,-.176,.093,1.623);let t=ke(i,0,-.297,-.177);t.rotation.x=-.26,h(t,Dn,0,.513,0,1.834,1.018,.169,.082),h(t,gn,0,.508,.073,1.752,.955,.069,.034),Ms(t,0,.53,.102,1.258,.802);let n=Dt(t,-.085);Nn(n,gn,0,.535,.004,.292,4),Ie(n,He,0,.534,.006,.099);for(let s of[-1,1])Kt(t,s*.737,.537,.108,.125,5,.054),Jt(i,gn,s*.623,-.293,-.176,.111,.36);i.rotation.x=.24});xe(Jn,"M\xE1quina de arcade mini","Esta m\xE1quina de arcade cabe en el escritorio. \xBFSe va en una caja alta?","Mando la maquinita con la palanca. Dej\xE9 unas fichas en la base.",i=>{let e=[[-.541,-1.012],[.414,-1.012],[.499,-.145],[.499,-.026],[.199,.054],[.089,.713],[.423,.741],[.423,.943],[-.541,.943]],t=ke(i);t.rotation.y=-L/2,ft(t,D,e,-.503,1.006,.016);for(let r of[-1,1]){let o=ke(i,r*.574,0,0);o.rotation.y=-L/2,ft(o,Ae,e,-.048,.096,.017);let a=ke(o,.028,-.472,-r*.072);r===1&&(a.rotation.y=L),Nn(a,we,0,0,.006,.326)}h(i,Ee,0,-.557,.385,1.007,.884,.112,.04),h(i,D,0,-.342,.452,.422,.311,.076,.035);for(let r of[-1,1])h(i,Ae,.103*r,-.301,.496,.069,.116,.041,.016);h(i,we,0,.844,.432,1.016,.199,.042,.019),ui(i,-.558,0,-.663,.773),Kt(Dt(i,-.558),0,.231,0,.767,6,.115,se),li(i,-.556,.384,.805),St(i,D,"ARCADE",0,.845,.457,.031);let n=ke(i,0,.375,.164);n.rotation.x=-.176,Ms(n,0,0,.017,.97,.693);let s=Xt(i,0,.005,.37);h(s,xn,0,0,0,.989,.339,.1,.023),ce(s,D,-.258,0,.055,.092,.026),ce(s,Ce,-.258,0,.142,.029,.187),S(s,Ae,-.258,0,.234,.072);for(let r=0;r<3;r++)ci(s,r===1?Ae:we,.086+r*.129,.006,.058,.051)});xe(Jn,"Consola de cartuchos","Estoy mandando la consola antigua. Hay que ponerle el cartucho por arriba.","\xBFMe embalan esta consola? Me la compraron para una colecci\xF3n retro.",i=>{h(i,Ee,0,-.119,0,2,.432,1.358,.097),h(i,He,0,.095,0,2.091,.32,1.434,.078),h(i,Ee,0,.114,.716,1.742,.22,.041,.018);for(let t of[-1,1])h(i,se,t*.434,.113,.732,.498,.164,.05,.023),h(i,D,t*.434,.113,.762,.363,.077,.034,.016);let e=Xt(i,0,.259,0);h(e,Ce,0,.087,0,1.43,.559,.093,.042),h(e,D,0,.094,.052,1.268,.208,.046,.018);for(let t=0;t<17;t++)h(e,se,-.688+t*.086,.478,.002,.032,.177,.017);h(e,En,-.568,-.41,.018,.361,.162,.063,.03),h(e,Dn,.578,-.41,.018,.361,.162,.063,.03),St(e,se,"8 BIT",0,-.4,.012,.022),ui(i,-.717,0,.087,1.117),i.rotation.x=.407});xe(Jn,"Consola c\xFAbica","Vengo a enviar este cubito morado. Tiene el lector de discos reci\xE9n cambiado.","La consola va con la tarjeta de memoria puesta al frente.",i=>{h(i,6640302,0,0,0,1.72,1.215,1.612,.133),h(i,gn,0,.124,.802,1.576,.695,.111,.055);for(let e=0;e<4;e++){let t=-.574+e*.379;ce(i,se,t,.201,.867,.158,.059),ce(i,D,t,.201,.902,.123,.022);for(let n of[-1,1])Ie(i,Ce,t+n*.046,.205,.917,.019)}for(let e of[-1,1])h(i,Ee,e*.397,-.102,.868,.58,.082,.034,.017);for(let e=0;e<11;e++)h(i,D,-.86,.056,-.447+e*.09,.019,.694,.046);Me(i,Ee,0,.618,0,.659,.072),Me(i,D,0,.668,0,.411,.042),St(Xt(i,0,.692,0),Ve,"CUBO",0,0,0,.037);for(let e of[-1,1])Me(i,Ce,e*.632,.623,.569,.107,.081);vn(i,gn,[[-.52,.187,-.744],[-.58,.235,-1.07],[0,.235,-1.137],[.58,.235,-1.07],[.52,.187,-.744]],.074),ui(i,-.806,0,-.276,1.216),i.rotation.x=.223});xe(Jn,"Consola vertical","Esta consola se para sobre la base redonda. Me gustar\xEDa mandarlas juntas.","\xBFTienen una caja firme para la consola? El frente es bien delicado.",i=>{Me(i,D,0,-.971,0,.69,.139,.637,36),h(i,Ee,0,.015,0,.516,1.889,1.221,.122);for(let t of[-1,1]){let n=ke(i,t*.266,.034,0);n.rotation.z=-t*.041,h(n,mt,0,0,0,.132,1.978,1.344,.063),h(n,bi,-t*.073,.174,.592,.029,1.414,.039,.014)}h(i,D,.075,-.339,.614,.067,.816,.051,.021),h(i,se,-.095,-.546,.609,.063,.169,.018,.009),ce(i,Et,-.088,.669,.611,.041,.018);let e=Dt(i,-.614);Kt(e,0,.324,0,.356,8,.074,D);for(let t=0;t<4;t++)h(e,D,0,-.725+t*.177,0,.237,.106,.028,.011);for(let t=0;t<11;t++)h(i,D,0,.958,t*.076-.38,.342,.017,.034)});xe(Jn,"Control de ocho bits","Va el control de dos botones. Le enroll\xE9 el cable para el viaje.","Acabo de probar este control antiguo. \xBFMe lo despachan?",i=>{h(i,mt,0,0,0,2.104,.881,.336,.073),h(i,Ee,0,0,.163,1.946,.719,.051,.025),li(i,-.169,.903,.316),Fn(i,-.169,-.254,-.127,.699),wr(i,-.627,0,.189,.235),Kt(i,-.028,.181,.191,.533,3,.109,se),h(i,Ce,-.029,-.112,.187,.539,.173,.038,.014);for(let e of[-1,1])h(i,D,-.03+e*.116,-.11,.212,.146,.056,.043,.02),ci(i,Ae,.611+e*.162,-.07,.205,.132);vn(i,D,[[-.139,.392,0],[-.143,.633,0],[.367,.686,-.034],[.74,.524,-.197],[.44,.277,-.26],[.264,.051,-.191],[.193,.026,-.138]],.029)});function Pf(i,e,t,n,s){ce(i,D,e,t,n,s,.076),ce(i,se,e,t,n+.078,s*.53,.115),ce(i,Ee,e,t,n+.138,s*.83,.068,s*.804),cn(i,se,e,t,n+.172,s*.641,.009,16)}xe(Jn,"Control inal\xE1mbrico","Este control tiene las palanquitas nuevas. \xBFLo mandamos en caja?","Solo va el mando inal\xE1mbrico. La consola ya la envi\xE9 la semana pasada.",i=>{h(i,2711759,0,.138,0,1.892,.747,.478,.211);for(let e of[-1,1])Ye(i,xn,[[.566*e,.488,0,.04],[.592*e,.385,0,.309,.231],[.677*e,-.056,-.02,.32,.247],[.862*e,-.552,-.11,.157,.168],[.876*e,-.605,-.133,.008]],[0,0,1],18,4),h(i,D,e*.657,.468,-.078,.42,.151,.287,.071),Pf(i,e*.319,-.148,.205,.158),h(i,Ce,e*.233,.249,.244,.104,.042,.031,.013);ce(i,Ve,0,.234,.236,.103,.056),Nn(i,xn,0,.234,.266,.079,4),Ts(i,-.238,.131,.713,.473,bs),wr(i,-.642,.16,.244,.188),Wa(i,.637,.141,.244,.158)});xe(Jn,"Palanca de arcade","Arm\xE9 esta palanca para jugar en el computador. \xBFMe la reciben?","Mando una palanca de juego. Los botones hacen harto ruido, por si acaso.",i=>{h(i,D,0,-.16,0,2.084,.419,1.322,.095),h(i,Ae,0,.04,0,2.104,.107,1.356,.041);let e=Xt(i,0,.095,0);Q(e,En,0,0,0,1.983,1.214),Nn(e,Tn,-.51,-.024,.007,.513),ce(e,D,-.51,0,.042,.269,.066),ce(e,Ce,-.51,0,.322,.054,.551),S(e,Ae,-.51,0,.598,.189);for(let t=0;t<6;t++)ci(e,[we,we,Ut,$t,$t,bi][t],.084+t%3*.315,.327*Math.floor(t/3)-.199+.083*(t%3),.042,.127);ui(i,-.662,0,-.171,.845),i.rotation.x=.464});xe(Jn,"Volante para carreras","Estoy enviando un volante de simulador. La abrazadera va abajo.","\xBFMe ayudan a embalar el volante? Va sin los pedales esta vez.",i=>{h(i,Ee,0,-.257,-.5,1.227,.866,.699,.165),h(i,D,0,-.722,-.399,1.417,.157,.97,.047),ce(i,se,0,0,-.147,.309,.396),cn(i,D,0,0,.144,.895,.122,48);for(let e of[-L/2,.13,L-.13]){let t=ke(i,0,0,.138,e);h(t,Ce,.564,0,0,.665,.218,.123,.046),h(t,Ee,.643,0,.058,.203,.133,.035,.016)}ce(i,Ee,0,0,.149,.358,.225),ce(i,Ae,0,0,.267,.176,.061),Nn(i,Ve,0,0,.302,.137);for(let e of[-1,1])ci(i,we,e*.44,.085,.224,.056),h(i,se,e*.566,.13,-.048,.146,.544,.082,.04);h(i,we,0,.894,.144,.113,.251,.25,.035),ui(i,-.852,0,-.364,.872),i.rotation.x=-.103});xe(Jn,"Alfombra de baile","Quiero mandar esta alfombra de baile. \xBFLa podemos enrollar con cuidado?","La alfombra de las flechas va con su conector. Es para jugar en la tele.",i=>{h(i,D,0,0,0,2,2,.072,.03);for(let e=0;e<9;e++){let t=(e%3-1)*.638,n=(Math.floor(e/3)-1)*.638,s=ke(i,t,n,.039,e%2?Math.atan2(-t,n):0);h(s,e===4?we:e%2?t?$t:Et:Dn,0,0,.024,.605,.605,.058,.028),e%2?ft(s,Ve,[[-.23,0],[0,.237],[.23,0],[.11,0],[.11,-.22],[-.11,-.22],[-.11,0]],.058):Nn(s,e===4?En:gn,0,0,.059,e===4?.247:.133,e===4?5:4)}h(i,se,0,1.013,0,.711,.168,.14,.056),i.rotation.x=-.384});function qa(i,e,t,n,s,r){let o=ke(i,e,t,n);o.scale.setScalar(s),ce(o,1119268,0,0,0,1,.044,1,52);for(let a=0;a<5;a++)ze(o,new Sr(.434+a*.117,.45+a*.117,40),3224651,0,0,.023);Ie(o,r,0,0,.025,.354),Ie(o,He,0,0,.027,.127),Ie(o,D,0,0,.03,.041);for(let a of[-1,1])Q(o,D,0,.214*a,.027,.235,.038);return o}xe(So,"Vinilo Puesta de Sol","Este vinilo va en su funda. \xBFLe ponen cart\xF3n por ambos lados?","Quiero enviar el Puesta de Sol. Me cost\xF3 harto conseguirlo en vinilo.",i=>{qa(i,.424,.03,0,.85,we);let e=ke(i,-.44,0,0,-.046);for(let n of[-1,1])h(e,1586003,0,0,n*.056,1.793,1.793,.04,.019);h(e,1586003,-.88,0,0,.044,1.78,.146,.01),Ie(e,16009032,0,.05,.081,.693,48),Ie(e,Tn,0,.05,.084,.527,40),Ie(e,we,0,.05,.087,.358),Q(e,1586003,0,-.436,.091,1.673,.812);for(let n=0;n<5;n++)Q(e,[16009032,Tn,we,He,Et][n],0,-.07-n*.105,.094,1.348-.144*n,.057);St(e,He,"PUESTA DE SOL",0,-.699,.095,.027);let t=Dt(e,-.076);Ie(t,Ae,-.344,.064,.005,.398),Ie(t,we,-.344,.064,.008,.223);for(let n=0;n<10;n++)Q(t,He,.431,.571-.103*n,.012,.631-.107*(n%3),.034);Fn(e,-.076,.483,-.639,.597)});xe(So,"Casete de cuecas","Va una cinta de cuecas. En el lado B est\xE1n las m\xE1s antiguas.","\xBFMe pueden despachar este casete? Es una grabaci\xF3n de la familia.",i=>{h(i,Ee,0,0,0,2,1.253,.223,.071),h(i,He,0,.112,.112,1.847,.842,.023,.011);for(let t=0;t<3;t++)Q(i,[Ae,Tn,we][t],0,.132-t*.098,.128,1.844,.101);St(i,En,"CUECAS",0,.388,.129,.037);let e=Dt(i,-.112);Q(e,He,0,.08,.008,1.794,.875),St(e,En,"LADO B",0,.329,.012,.039);for(let t of[-1,1])Ie(e,se,t*.451,-.079,.012,.168),Ie(e,Ee,t*.451,-.079,.016,.087,8);li(i,-.112,.903,.539),h(i,D,0,.02,.136,1.38,.391,.038,.019),Q(i,se,0,.02,.158,.411,.23);for(let t of[-1,1]){ce(i,Ve,t*.451,.023,.163,.139,.025),Ie(i,Ee,t*.451,.023,.18,.086,8);for(let n of[-1,1])ce(i,Ce,t*.924,n*.546,.11,.037,.021)}ft(i,se,[[-.72,-.622],[-.619,-.336],[.619,-.336],[.72,-.622]],.105,.077,.008);for(let t=0;t<4;t++)ce(i,D,(t-1.5)*.344,-.503,.186,.063,.018)});xe(So,"CD Brisa del Mar","Env\xEDo el CD con las letras de las canciones. Est\xE1n en el librito.","Es un disco de mi banda. \xBFPueden cuidar que no se quiebre el estuche?",i=>{ce(i,mt,.421,.081,-.061,.793,.047,.793,48);let e=ke(i,.421,.081,-.033);for(let s=0;s<8;s++)ze(e,new Sr(.188,.741,5,1,s*L/4,.31),[bi,gn,Ut,He][s%4]);cn(e,Ce,0,0,.004,.145,.017),Ie(e,D,0,0,.005,.1);let t=ke(i,-.43,0,.058);h(t,Ce,0,0,0,1.736,1.565,.113,.037),Q(t,10283491,0,0,.059,1.608,1.465),h(t,D,-.733,0,.062,.179,1.502,.025,.012),Ie(t,He,.154,.156,.062,.408);for(let s=0;s<4;s++){let r=.044-.144*s;ft(t,[Et,xn,bs,Fi][s],[[-.637,-.728],[-.637,r],[-.248,r-.163],[.345,r+.082],[.795,r],[.795,-.728]],.065+s*.004)}St(t,bs,"BRISA",.061,.457,.084,.059),St(t,Ve,"DEL MAR",.074,-.564,.084,.037);let n=Dt(t,-.057);Q(n,bs,0,0,.004,1.673,1.47);for(let s=0;s<8;s++)Q(n,He,-.172,.56-.119*s,.008,1.018-.13*(s%4),.039);Fn(t,-.067,-.372,-.534,.693)});xe(So,"Colecci\xF3n de vinilos","Me compraron los tres vinilos juntos. \xBFSe van en un solo paquete?","Van los discos de jazz con la caja de la edici\xF3n especial.",i=>{let e=[$t,we,Ut];for(let t=0;t<3;t++){let n=ke(i,.21*t-.229,.28-t*.13,-.221+t*.202,.089-t*.193);qa(n,0,.161,0,.808,e[t]),h(n,e[t],0,-.142,.07,1.716,1.67,.069,.018),h(n,e[t],0,-.142,-.05,1.716,1.67,.042,.016),Ie(n,D,0,-.097,.11,.598),bo(n,0,-.033,.116,.597,e[t],Ve),St(n,Fi,"JAZZ 0"+(t+1),0,-.811,.116,.037);let s=Dt(n,-.071);bo(s,0,.014,.005,.779,Fi,Ve),Fn(n,-.071,-.477,-.689,.593)}});xe(Oi,"Tocadiscos","Al tocadiscos le dej\xE9 el brazo amarrado para el viaje. \xBFLo reciben as\xED?","Vengo a despachar esta tornamesa. Tiene una aguja bien delicada.",i=>{h(i,ut,0,0,0,2.08,.45,1.682,.097),h(i,_n,0,.14,0,2.106,.193,1.708,.068);let e=Xt(i,0,.246,0);ce(e,Ce,-.165,0,0,.77,.096,.753,44),qa(e,-.165,0,.073,.716,Ae),ce(e,mt,-.165,0,.133,.037,.086),ce(e,Ee,.688,.502,.056,.166,.125),vn(e,mt,[[.695,.502,.088],[.681,.502,.199],[.638,-.128,.206],[.417,-.342,.171]],.031),h(e,D,.397,-.354,.158,.124,.185,.115,.028).rotation.z=-.844,ai(e,.758,-.59,.045,.119,Ce),ci(e,Ae,-.876,-.649,.017,.074);for(let t of[-1,1])for(let n of[-1,1])Me(i,D,t*.824,-.249,.629*n,.092,.113);ui(i,-.844,.231,-.024,.741),i.rotation.x=.51});xe(Oi,"Reproductor de casetes","Este personal est\xE9reo es de los noventa. Lo env\xEDo con la cinta adentro.","\xBFMe pueden mandar este reproductor? Ya le saqu\xE9 las pilas.",i=>{h(i,Ee,0,0,0,1.567,1.964,.587,.139),h(i,we,0,.087,.294,1.55,1.733,.138,.067),h(i,Ee,0,.214,.368,1.113,.973,.067,.032),h(i,Fi,0,.214,.397,1.021,.884,.037,.017);for(let e of[-1,1])ce(i,se,e*.271,.192,.421,.184,.026),ce(i,D,e*.271,.192,.437,.122,.017),Ie(i,mt,e*.271,.192,.449,.071,6);Q(i,bi,0,.495,.42,.829,.043),St(i,D,"STEREO",-.18,-.538,.368,.036),Kt(i,.476,-.58,.366,.295,4,.071);for(let e=0;e<4;e++)h(i,e===0?Ae:Ce,-.497+e*.253,1.003,.029,.19,.127,.282,.029);Jt(i,Ce,.767,.714,0,.172,.146),ce(i,Ae,-.568,-.875,.291,.039,.024),Ts(i,-.294,-.543,1.188,.469,Ee),Fn(i,-.294,0,.469,.779),li(i,-.294,.601,.798)});function If(i,e,t,n,s,r=se){ce(i,D,e,t,n,s,.083,s*.946,32),cn(i,se,e,t,n+.041,s*.784,s*.068),ce(i,Ee,e,t,n+.047,s*.729,.052,s*.514),S(i,r,e,t,n+.073,s*.351,s*.351,s*.149)}xe(Oi,"Radio de sobremesa","\xBFMe env\xEDan esta radio color menta? Todav\xEDa capta los partidos en AM.","Le arregl\xE9 la perilla a la radio. Ahora la tengo que mandar de vuelta.",i=>{h(i,Vn,0,0,0,2.046,1.187,.687,.188),h(i,Ut,0,0,.106,2.033,1.171,.63,.163),h(i,He,-.33,0,.406,1.147,.912,.105,.051);for(let e=0;e<11;e++){let t=(e-5)*.074;h(i,ut,-.33,t,.461,.989-.009*(e-5)**2,.035,.018,.008)}h(i,Vn,.58,.243,.427,.523,.269,.035,.017);for(let e=0;e<8;e++)Q(i,He,.384+e*.056,.272,.449,.017,e%2?.082:.136);Q(i,Ae,.546,.24,.452,.021,.229);for(let e of[-1,1])ai(i,.58+.146*e,-.199,.466,.118,He);vn(i,ut,[[-.689,.516,0],[-.69,.821,0],[-.441,.936,0],[.45,.936,0],[.66,.811,0],[.672,.529,0]],.055),rn(i,Ce,[.854,.46,-.115],[.598,1.369,-.115],.027,.019),S(i,ut,.598,1.369,-.115,.042),Ts(i,-.344,-.219,1.166,.361,Vn),Kt(Dt(i,-.344),0,.191,.001,1.21,4,.061,D),li(i,-.344,.82,.407)});xe(Oi,"Radiocasete est\xE9reo","Vengo a despachar el equipo de dos parlantes. Se toma por el asa de arriba.","Este radiocasete lo us\xE1bamos para los asados. Va para una junta familiar.",i=>{h(i,Ee,0,0,0,2.376,1.216,.692,.112),h(i,se,0,-.044,.331,2.277,1.021,.092,.043);for(let e of[-1,1]){If(i,e*.714,-.093,.373,.403,Ce),h(i,D,e*.742,.373,.377,.686,.114,.051,.018);for(let t=0;t<8;t++)Q(i,t<6?we:Ae,e*.742-.263+t*.074,.372,.406,.048,.057);h(i,D,e*.74,.793,0,.096,.468,.131,.024)}h(i,D,0,.99,0,1.562,.104,.131,.031),Ts(i,-.346,-.289,1.487,.342,Ee),ui(i,-.346,0,.047,.889,!0),h(i,D,0,-.159,.385,.582,.461,.064,.03),Q(i,Ce,0,-.144,.419,.516,.287);for(let e of[-1,1])Ie(i,D,.136*e,-.132,.423,.064);for(let e=0;e<3;e++)ai(i,-.205+e*.205,.294,.388,.083,e===2?Ae:Ce);for(let e=0;e<6;e++)h(i,e===4?Ae:mt,-.25+e*.098,.614,.114,.081,.102,.2,.011)});function Ss(i,e,t,n,s,r){let o=new qs(t.map(([a,c])=>Ge(a,c,0)),!0).getSpacedPoints(t.length*3);return ft(i,e,o.slice(0,-1).map(a=>[a.x,a.y]),n,s,r)}function fl(i){return[...i,...i.slice(1,-1).reverse().map(([e,t])=>[-e,t])]}function Xa(i,e=6,t=_n,n=-.739,s=!1){h(i,t,0,.285,.072,.143,1.206,.129,.026),h(i,ut,0,.274,.148,.149,1.169,.04,.018);for(let r=0;r<13;r++)h(i,Ce,0,-.222+.063*r+.0023*r*r,.169,.143,.011,.009);h(i,t,0,1.012,.069,.191,.318,.094,.029),h(i,Ve,0,.859,.167,.155,.034,.033,.012);for(let r=0;r<e;r++){let o=r%2?1:-1,a=.922+.092*Math.floor(r/2);Jt(i,Ce,o*.11,a,.067,.016,.068,.016,8),S(i,s?we:mt,o*.14,a,.067,.023,.037,.023,9),ce(i,mt,o*.057,a,.123,.022,.042,.022,8);let c=(r/(e-1)-.5)*.111;rn(i,s?He:mt,[c,.857,.181],[c*1.3,n,.185],.0042,.0042,5)}}xe(ln,"Guitarra ac\xFAstica","Le afloj\xE9 las cuerdas a la guitarra. Quiero que viaje bien protegida.","Es mi guitarra de palo. La estoy mandando para una pe\xF1a folcl\xF3rica.",i=>{let e=fl([[0,-1.084],[.265,-1.023],[.386,-.827],[.361,-.644],[.262,-.478],[.296,-.269],[.22,-.146],[0,-.108]]);Ss(i,ut,e,-.119,.224,.024),Ss(i,es,e,.121,.013,.01),ce(i,ut,0,-.403,.145,.16,.016),Ie(i,D,0,-.403,.155,.124),cn(i,He,0,-.403,.155,.145,.006),h(i,ut,0,-.764,.149,.369,.087,.044,.019),h(i,He,0,-.733,.172,.19,.019,.023,.006),Xa(i,6,_n,-.742,!0),i.rotation.z=-.247});xe(ln,"Guitarra el\xE9ctrica","Esta guitarra roja va para un ensayo. \xBFPueden marcar la caja como fr\xE1gil?","Voy a enviar la el\xE9ctrica que us\xE9 en mi primer recital.",i=>{Ss(i,Ae,[[0,-1.017],[.311,-.931],[.35,-.705],[.245,-.469],[.289,-.134],[.143,-.29],[.035,-.247],[-.111,-.143],[-.267,.015],[-.333,-.212],[-.277,-.502],[-.38,-.798],[-.298,-.976]],-.083,.167,.031),Ss(i,He,[[-.17,-.824],[.19,-.733],[.171,-.462],[.09,-.299],[-.166,-.31],[-.189,-.527]],.111,.012,.008);for(let n=0;n<3;n++)h(i,Ee,0,-.372-n*.117,.146,.252,.062,.049,.019).rotation.z=n===2?.121:0;h(i,Ce,0,-.711,.134,.223,.099,.047,.013);for(let n=0;n<2;n++)ai(i,.201,-.69-n*.122,.131,.043,mt);Xa(i,6,es,-.711);let t=Dt(i,-.114);h(t,He,0,-.642,.009,.286,.386,.018,.008);for(let n=0;n<5;n++)Q(t,ut,-.092+n*.046,-.753,.025,.019,.052);i.rotation.z=.286});xe(ln,"Viol\xEDn","Me prestaron este viol\xEDn y ya toca devolverlo. Va con el arco.","\xBFTienen papel para envolver el viol\xEDn? Me preocupa el puente.",i=>{let e=fl([[0,-.985],[.254,-.945],[.363,-.797],[.349,-.601],[.235,-.451],[.284,-.402],[.208,-.357],[.192,-.235],[.259,-.202],[.211,-.132],[.277,.028],[.173,.174],[0,.219]]);Ss(i,ut,e,-.074,.148,.024),Ss(i,_n,e,.089,.012,.012),h(i,ut,0,.451,.076,.151,.975,.111,.046),ft(i,D,[[-.106,-.223],[.106,-.223],[.063,.837],[-.063,.837]],.14,.043,.009),ft(i,Ee,[[-.07,-.893],[.07,-.893],[.113,-.627],[-.113,-.627]],.122,.048,.01),h(i,He,0,-.413,.167,.251,.038,.118,.012);for(let t=0;t<4;t++){let n=(t-1.5)*.037,s=t%2?1:-1;vn(i,mt,[[n,.835,.186],[n*1.6,-.417,.226],[n*1.5,-.689,.178]],.005),Jt(i,D,.119*s,.674+t*.068,.082,.024,.133),S(i,D,s*.183,.674+t*.068,.082,.027,.038,.04)}for(let t of[-1,1])vn(i,ut,[[t*.138,-.285,.118],[t*.183,-.263,.118],[t*.167,-.464,.118],[t*.137,-.547,.118],[t*.163,-.55,.118]],.018);S(i,ut,0,.942,.062,.116,.139,.117),S(i,_n,0,.985,.09,.11,.084,.11),S(i,D,-.152,-.853,.136,.157,.105,.064),h(i,ut,.511,.072,.028,.028,2.091,.032),h(i,He,.459,.072,.028,.019,2.017,.022);for(let t of[-1,1])h(i,D,.488,.065+t*.998,.028,.091,t<0?.153:.057,.052,.018);i.rotation.z=-.112});xe(ln,"Banjo","Vengo a enviar un banjo. \xBFMe lo forran bien por el lado del parche?","Este banjo lo compr\xE9 en una feria de las pulgas. Ahora toca despacharlo.",i=>{ce(i,ut,0,-.612,0,.485,.218,.485,40),ce(i,He,0,-.612,.119,.457,.032,.457,40),cn(i,Ce,0,-.612,.131,.46,.024,36);for(let e=0;e<16;e++)ce(i,se,.463*w(e*L/8),-.612+.463*N(e*L/8),.154,.021,.04,.021,8);h(i,_n,0,-.719,.156,.26,.035,.05),h(i,se,0,-.966,.162,.177,.187,.049,.018),Xa(i,4,_n,-.922),i.rotation.z=.28});function Ar(i,e,t,n,s,r,o,a){let c=new _i(r,o,a),l=c.attributes.position;for(let u=0;u<l.count;u++)l.getZ(u)>0&&l.setXY(u,l.getX(u)*.91,l.getY(u)*.93);c.computeVertexNormals(),ze(i,c,e,t,n,s)}function Eo(i,e,t,n,s,r,o){let a=s/o;h(i,D,e,t,n,s+.054,r+.054,.105,.019);for(let c=0;c<o;c++){let l=e+(c-(o-1)/2)*a;Ar(i,Ve,l,t,n+.063,a*.938,r,.079),c<o-1&&c%7!==2&&c%7!==6&&Ar(i,D,l+a/2,t+.196*r,n+.111,a*.542,r*.594,.088)}}xe(ln,"Acorde\xF3n","Mando este acorde\xF3n para una tocata. Amarr\xE9 el fuelle con las correas.","Es un acorde\xF3n de piano. \xBFViaja mejor en una caja con relleno?",i=>{h(i,En,0,0,0,1.413,1.217,.63,.051);for(let t=0;t<11;t++)h(i,t%2?D:Ee,-.603+t*.121,0,0,.086,1.298,.762,.03);for(let t of[-1,1]){h(i,Ae,t*.859,0,0,.454,1.4,.832,.092),h(i,Ni,t*.669,0,.418,.039,1.279,.023);for(let n of[-1,1])h(i,Ee,t*.612,n*.563,.415,.363,.087,.038,.016)}let e=ke(i,-.888,0,.442,-L/2);Eo(e,0,0,0,1.161,.269,14);for(let t=0;t<18;t++)ce(i,He,.814+t%3*.095,-.422+.162*Math.floor(t/3)+.042*(t%3),.424,.036,.037,.034,10);vn(i,ut,[[-.878,.61,.036],[-.814,.824,.006],[-.397,.883,0],[.66,.812,0],[.834,.664,0]],.043)});xe(ln,"Teclado electr\xF3nico","Env\xEDo este teclado para unas clases de m\xFAsica. El soporte se queda ac\xE1.","\xBFMe ayudan a proteger las teclas? El teclado es un regalo de cumplea\xF1os.",i=>{h(i,D,0,0,0,2.538,.844,.27,.089),h(i,se,0,.022,.121,2.472,.762,.087,.043),Eo(i,0,-.127,.167,2.256,.443,24);for(let e of[-1,1])Kt(i,.874*e,.247,.17,.515,5,.041);h(i,Fi,0,.249,.169,.445,.205,.05,.021),St(i,bi,"108",0,.251,.196,.02);for(let e=0;e<6;e++)ci(i,e%3===0?Ae:Ce,(e>2?1:-1)*(.305+e%3*.094),.256,.174,.034);Ts(i,-.135,.018,1.081,.478,Ee),Fn(i,-.135,.846,.012,.443),i.rotation.x=-.51});xe(ln,"Sintetizador","El sinte tiene unos sonidos que program\xE9. Quiero mandarlo con mucho cuidado.","Vend\xED este sintetizador chico. Va con todas las perillas originales.",i=>{h(i,Dn,0,0,0,1.992,1.124,.297,.063);for(let e of[-1,1])h(i,_n,e*.989,0,0,.086,1.135,.363,.036);Eo(i,.119,-.232,.151,1.531,.533,14);for(let e=0;e<2;e++)h(i,Ee,-.845+e*.119,-.211,.172,.091,.331,.105,.043);for(let e=0;e<6;e++)ai(i,-.773+e*.192,.354,.176,.074,e===1?Ae:D),h(i,e%2?He:we,-.773+e*.192,.134,.168,.134,.066,.051,.014);h(i,D,.574,.295,.157,.589,.385,.062,.027),bo(i,.574,.295,.194,.295,Ut,Et),li(i,-.149,.842,.442),Fn(i,-.149,0,0,.838),i.rotation.x=-.473});xe(ln,"Xil\xF3fono de colores","Mando este xil\xF3fono con las dos baquetas. \xBFLas sujetamos con una cinta?","Compr\xE9 un xil\xF3fono para regalo. \xBFLo pueden mandar sin la boleta adentro?",i=>{let e=[Ae,Tn,we,7717972,Et,xn,Dn,$t];for(let t of[-1,1])h(i,_n,0,t*.374,-.032,2.092,.12,.15,.036).rotation.z=-.129*t;for(let t=0;t<8;t++){let n=(t-3.5)*.242;h(i,e[t],n,0,.082,.207,1.294-t*.081,.141,.057);for(let s of[-1,1])ce(i,He,n,(.374-n*.129)*s,.153,.043,.029,.043,10)}for(let t of[-1,1])rn(i,es,[t*.277,-.742,.24],[-t*.597,.361,.24+t*.086],.03),S(i,He,-t*.597,.361,.24+t*.086,.106);i.rotation.x=-.203});xe(ln,"Piano vertical en miniatura","Es un piano de juguete, de los que suenan de verdad. Va para regalo.","Vengo a mandar este pianito de madera. \xBFTienen una caja a su medida?",i=>{h(i,6497843,0,.108,-.172,1.876,1.367,.572,.061),h(i,9844804,0,.456,.116,1.741,.453,.062,.027),h(i,ut,0,.841,-.134,1.987,.133,.721,.051),h(i,Ni,0,.778,.211,1.944,.037,.039),h(i,ut,0,-.046,.264,1.951,.213,.811,.041),Eo(Xt(i,0,.069,.393),0,0,0,1.708,.441,21),h(i,6497843,0,-.641,-.153,1.707,.474,.495,.037),St(i,He,"PIANO",0,.453,.155,.034);for(let e of[-1,1])h(i,9123136,e*.894,-.524,.478,.132,.798,.167,.027),h(i,ut,e*.891,-.813,.071,.232,.171,1.019,.045),h(i,we,e*.099,-.745,.243,.119,.069,.413,.027);i.rotation.x=.165});function Ga(i,e,t,n,s,r,o=10,a=!0){Me(i,r,e,t,0,n*.902,s,n,32);for(let c of[-1,1])!a&&c<0||(Me(i,mt,e,t+c*s/2,0,n*1.031,.096,n*1.031,32),Me(i,He,e,t+c*s/2+c*.051,0,n*.939,.021,n*.939,32));for(let c=0;c<o;c++){let l=c*de/o;rn(i,Ce,[e+.959*n*w(l),t-s*.47,n*.959*N(l)],[e+1.007*n*w(l),t+s*.469,1.007*n*N(l)],.021),Me(i,se,e+n*w(l),t+.224*s,n*N(l),.043,.134,.041,8)}}xe(ln,"Tambor de marcha","\xBFPueden mandar el tambor con las baquetas encima? Va para la banda.","Le cambi\xE9 el parche al tambor. Ahora tiene que viajar al desfile.",i=>{Ga(i,0,0,.831,1.001,14100290);for(let e=0;e<10;e++){let t=ke(i);t.rotation.y=(e+.5)*L/5;let n=ke(t,0,-.066,.796);n.rotation.x=.077,Nn(n,we,0,0,0,.151)}for(let e of[-1,1])rn(i,es,[e*.374,.619,.738],[-e*.39,.683+e*.093,-.68],.041,.029),S(i,_n,-e*.39,.683+e*.093,-.68,.062);i.rotation.x=.116});xe(ln,"Bong\xF3s","Estos dos tambores van unidos. Necesito mandarlos tal como est\xE1n.","Voy a enviar los bong\xF3s que toc\xE1bamos en el grupo del barrio.",i=>{Ga(i,-.542,0,.503,.92,_n,6),Ga(i,.531,-.043,.427,.839,es,6),h(i,ut,.03,0,0,.475,.353,.24,.044);for(let e of[-1,1])Me(i,ut,e*.535,-.321,0,e===1?.403:.474,.085,e===1?.403:.474,24);i.rotation.x=.232});xe(ln,"Pandero","Mando este pandero con papel entre las sonajas para que no meta tanta bulla.","Va un pandero de cueca. \xBFMe lo pueden embalar para el viaje?",i=>{ce(i,_n,0,0,0,.859,.363,.86,40),ce(i,He,0,0,.191,.82,.026,.82,40),cn(i,ut,0,0,.18,.861,.034,36);for(let e=0;e<10;e++){let t=ke(i,0,0,0,e*de/10);h(t,ut,0,.829,0,.332,.092,.248,.04);for(let n of[-1,1])ce(t,n>0?mt:Ce,0,.875,.046*n,.157,.037,.167,14);ce(t,Ni,0,.792,.209,.031,.026,.031,10)}Nn(i,Tn,0,0,.206,.549,8),Ie(i,we,0,0,.21,.272),i.rotation.y=-.258});xe(ln,"Maracas","Voy a enviar este par de maracas. Lo que suena adentro son semillas.","Me encargaron estas maracas pintadas a mano. \xBFVan bien en una caja chica?",i=>{for(let e of[-1,1]){let t=ke(i,e*.361,0,0,-e*.27);Me(t,_n,0,-.467,0,.109,.937,.09),S(t,es,0,-.918,0,.122,.131,.122),Me(t,ut,0,-.168,0,.125,.207,.135),V(t,e<0?Ae:Et,[[-.128,.041],[-.023,.213],[.273,.373],[.596,.39],[.794,.295],[.904,.142],[.927,.001]],20);for(let n of[-1,1])Me(t,we,0,.439+n*.133,0,n<0?.386:.417,.105,n<0?.417:.395,24);for(let n=0;n<8;n++){let s=ke(t,0,.44,0);s.rotation.y=n*L/4,S(s,He,0,0,.407,.054,.056,.017,10)}}});xe(ln,"Zampo\xF1a","Mando esta zampo\xF1a del norte. \xBFLa envuelven para que no se partan las ca\xF1as?","La zampo\xF1a va completa. \xBFMe envuelven bien las dos hileras de ca\xF1as?",i=>{for(let e=0;e<2;e++)for(let t=0;t<9-e;t++){let n=1.943-.135*t-.119*e,s=(t-4+e*.5)*.185,r=.836-e*.211,o=e*.158;Me(i,e?16034387:es,s,r-n/2,o,.087,n,.092,12),Me(i,ut,s,r-.004,o,.064,.019,.068,12),Me(i,_n,s,r-.071,o,.096,.034,.096,12),Me(i,Ni,s,r-n+.047,o,.091,.039,.091,12)}for(let e of[-1,1]){h(i,En,0,.237+e*.148,.077,1.736,.152,.387,.046),h(i,we,0,.237+e*.148,.277,1.671,.042,.019,.009);for(let t=0;t<8;t++)h(i,Et,-.695+t*.198,.237+e*.148,.286,.087,.087,.011).rotation.z=L/4}i.rotation.z=-.142});xe(ln,"Saxof\xF3n","Vengo a mandar el saxo despu\xE9s de una afinaci\xF3n. Ojo con las llaves.","El saxof\xF3n es para un taller de m\xFAsica. \xBFMe lo despachan con cuidado?",i=>{Ye(i,15903784,[[-.52,.926,0,.051],[-.273,.978,0,.061],[-.175,.831,0,.071],[-.2,.498,0,.087],[-.277,-.5,0,.136],[-.167,-.776,0,.148],[.153,-.86,.011,.16],[.348,-.702,.037,.166],[.421,-.276,.167,.174]],[0,0,1],18,4),rn(i,D,[-.478,.938,0],[-.697,.881,0],.069,.033);let t=ke(i,.417,-.348,.14,-.195);t.rotation.x=.522,V(t,we,[[0,.168],[.226,.19],[.394,.249],[.48,.324],[.533,.359],[.563,.354],[.567,.29]],32),Me(t,ut,0,.541,0,.285,.023,.334,32),Me(t,16092963,0,.555,0,.318,.015,.314,32),Me(t,ut,0,.563,0,.207,.009,.205,32);for(let n=0;n<8;n++){let s=-.19-.014*n,r=.604-.154*n;ce(i,Ni,s,r,.108,.079,.061,.08,12),ce(i,He,s,r,.154,.06,.033,.057,12)}rn(i,mt,[-.317,.621,.061],[-.434,-.596,.086],.016);for(let n=0;n<3;n++)Jt(i,Ni,-.257-n*.058,.586-.549*n,.066+n*.011,.021,.151);for(let n=0;n<3;n++)ce(i,we,.358,-.648+n*.146,.198,.076,.053,.072,12);i.rotation.z=-.259});xe(ln,"Trompeta","Es la trompeta que toqu\xE9 en la banda del colegio. \xBFMe la mandan hoy?","Quiero enviar mi trompeta. Le puse un pa\xF1o para que no se raye.",i=>{vn(i,16760623,[[-1.038,.146,0],[.477,.146,0],[.65,.081,0],[.689,-.168,0],[.522,-.309,0],[-.692,-.309,0],[-.85,-.197,0],[-.797,.063,0],[-.479,.277,0],[.431,.277,0]],.056);let t=ke(i,.214,.282,0,-L/2);V(t,16760623,[[0,.061],[.336,.08],[.589,.117],[.742,.183],[.849,.286],[.901,.398],[.92,.402],[.923,.373]],32),Me(t,Ni,0,.911,0,.333,.014,.381,32),Me(t,10898720,0,.922,0,.231,.009,.217,32),Jt(i,mt,-1.069,.143,0,.119,.147,.049),Jt(i,Ce,-1.142,.143,0,.127,.052,.122);for(let n=0;n<3;n++){let s=-.409+n*.208;Me(i,Ni,s,.052,.076,.089,.728),Me(i,Ce,s,.453,.076,.034,.156),Me(i,He,s,.527,.076,.088,.039),Me(i,we,s,-.32,.076,.093,.067),vn(i,16760623,[[s-.054,-.043,.085],[s-.064,-.152,.213],[s+.072,-.174,.218],[s+.089,.073,.086]],.027)}i.rotation.y=-.693,i.rotation.z=.19});xe(ln,"Arpa de madera","\xBFMe reciben esta arpa peque\xF1a? La hice en el taller de carpinter\xEDa.","Voy a enviar el arpa. P\xF3nganle algo a las esquinas, por favor.",i=>{let e=[[-.668,.884,0],[-.395,.959,0],[.136,.628,0],[.558,.714,0],[.728,.623,0]];vn(i,_n,e,.106),rn(i,_n,[-.668,.873,0],[-.613,-.852,0],.092,.124),rn(i,es,[.708,.632,0],[-.385,-.882,0],.103,.216),h(i,ut,-.49,-.913,0,.792,.186,.483,.074);let t=new qs(e.map(n=>Ge(...n)));for(let n=0;n<12;n++){let{x:s,y:r}=t.getPointAt(.136+.066*n);rn(i,n%4===0?Ae:n%3===0?xn:Ni,[s,r-.036,.03],[s,Math.max(-.86,-.342+1.38*s),.03],.011,.011,6),ce(i,we,s,r,.086,.033,.043,.031,8)}for(let n=0;n<4;n++)Me(i,we,-.67+.014*n,.742-n*.481,0,.137,.059)});function Es(i,e,t,n,s,r=.278,o=D){let a=ke(i,e,t,n);ce(a,Ce,0,0,.017,s*1.065,.098,s*1.028,32),ce(a,o,0,0,r*.51,s,r,s,32),ce(a,Ee,0,0,r*.67,s*1.021,r*.282,s*1.021,32),ce(a,D,0,0,r,s*.91,.044,s*.855,32),cn(a,Ce,0,0,r+.018,s*.759,.017),ce(a,1254721,0,0,r+.024,s*.712,.027,s*.69,28),Ie(a,2577527,0,0,r+.041,s*.524),Ie(a,791085,0,0,r+.044,s*.36),Ie(a,bi,-.248*s,.321*s,r+.048,.188*s,16),Ie(a,mt,.348*s,-.24*s,r+.05,.078*s,12)}xe(er,"C\xE1mara de rollo","Me pidieron esta c\xE1mara de rollo para un curso. \xBFLa pueden enviar hoy?","La c\xE1mara an\xE1loga es antigua. \xBFHay c\xF3mo proteger bien el lente?",i=>{h(i,Ce,0,0,0,2.025,1.163,.644,.143),h(i,2434870,0,-.053,0,2.063,.806,.671,.126),h(i,D,-.728,-.082,.244,.429,.743,.366,.138),ft(i,mt,[[-.358,.5],[-.208,.845],[.273,.845],[.445,.5]],-.246,.511,.042),h(i,D,.021,.864,0,.404,.067,.313,.021),h(i,Fi,.026,.685,.32,.359,.131,.057,.022);for(let t of[-1,1])Me(i,se,t*.693,.587,0,.141,.119);Me(i,Ae,-.693,.667,0,.103,.071),Es(i,.096,-.046,.326,.526,.449),ce(i,we,.796,.21,.332,.067),h(i,se,0,.03,-.348,1.757,.795,.047,.023),h(i,Ee,0,.03,-.383,1.661,.692,.041,.02);let e=Dt(i,-.404);h(e,se,0,.03,.023,.773,.456,.061,.029),St(e,He,"ISO 100",0,.116,.057,.024),Q(e,we,0,-.057,.057,.601,.08),h(e,D,.642,0,.009,.117,.551,.065,.032)});xe(er,"C\xE1mara instant\xE1nea","Esta c\xE1mara imprime la foto al tiro. La quiero mandar para un matrimonio.","Env\xEDo la c\xE1mara rosada con una foto de prueba para que vean c\xF3mo sale.",i=>{h(i,$t,0,.147,0,1.742,1.287,.769,.27),h(i,16039366,0,.167,.269,1.718,1.208,.398,.182),h(i,$t,0,-.495,.163,1.763,.468,1.173,.146),h(i,En,0,-.512,.742,1.363,.142,.079,.029),Es(i,.096,.107,.465,.396,.164,Ve),ci(i,Ae,-.591,.114,.478,.115);let e=Dt(i,-.385);h(e,En,0,.064,0,1.271,.742,.043,.021),h(e,$t,0,.069,.022,1.222,.704,.039,.019),h(e,Ee,-.481,.33,.051,.204,.084,.027,.012),h(e,D,-.521,.545,0,.287,.134,.056,.027),h(i,Ve,-.474,.524,.465,.404,.193,.069,.028),h(i,Ee,.558,.512,.459,.3,.229,.044,.021),h(i,bi,.568,.528,.481,.191,.125,.018,.008);let t=Xt(i,-.003,-.529,1.076);t.rotation.x=-1.239,h(t,Ve,0,0,0,.818,.91,.026,.009),Q(t,Et,0,.035,.017,.713,.672),Ie(t,we,.121,.167,.021,.103),ft(t,Vn,[[-.351,-.297],[-.351,-.042],[-.176,.141],[.04,-.091],[.169,.018],[.35,-.087],[.35,-.297]],.026)});xe(er,"C\xE1mara deportiva","Mando la c\xE1mara que us\xE9 en la bici. El enganche viene puesto.","Esta camarita graba bajo el agua. \xBFLa despachan con su carcasa?",i=>{h(i,Tn,0,.151,0,1.886,1.214,.715,.175),h(i,Ee,0,.143,.266,1.849,1.153,.268,.104),h(i,D,.382,.176,.408,.921,.914,.153,.076),Es(i,.382,.178,.49,.389,.158),h(i,D,-.486,.176,.408,.621,.514,.059,.029),Q(i,11918547,-.486,.176,.44,.549,.443),St(i,Ee,"4K",-.486,.206,.445,.057),Q(i,Ee,-.481,.047,.447,.317,.035),ce(i,Ae,-.737,.561,.392,.045),Me(i,se,-.486,.771,0,.176,.091),Me(i,Ae,-.486,.823,0,.108,.028);for(let e of[-1,1])h(i,D,.164*e,-.611,0,.164,.419,.341,.073);Jt(i,Ce,0,-.729,0,.092,.814),Jt(i,Ee,.479,-.729,0,.159,.229),Ms(Dt(i,-.375),0,.143,0,1.611,.934,D,!0)});xe(er,"Videoc\xE1mara","\xBFReciben esta filmadora? Dej\xE9 adentro la cinta del paseo de curso.","Estoy devolviendo la videoc\xE1mara que me prestaron para la licenciatura.",i=>{h(i,se,0,0,0,1.082,1.053,1.683,.254),h(i,Ee,-.389,-.071,0,.484,.809,1.453,.217),Es(i,.042,.077,.78,.463,.269),h(i,D,.173,.559,-.617,.563,.452,.651,.137),h(i,Fi,.179,.588,-.958,.438,.28,.102,.05),h(i,Ce,.029,.509,.266,.487,.147,.561,.063),Kt(Xt(i,0,.585,.277),0,0,.008,.333,5,.075),Jt(i,Ae,-.537,.287,-.524,.082,.066);let e=ke(i,.488,.012,.338);e.rotation.y=-.349,h(e,Ce,.587,0,0,1.214,.791,.12,.059),Ms(e,.593,0,.061,1.121,.706,D,!0),vn(i,D,[[-.541,-.198,.52],[-.814,-.147,.419],[-.891,-.024,-.326],[-.592,.035,-.555]],.06),i.rotation.y=.261});xe(er,"Tr\xEDpode fotogr\xE1fico","Extend\xED y cerr\xE9 las tres patas para probarlas. Ya puedo mandar el tr\xEDpode.","El tr\xEDpode va con la placa para la c\xE1mara. \xBFTienen una caja larga?",i=>{Me(i,se,0,.124,0,.069,1.324),Me(i,D,0,.463,0,.194,.232),Me(i,Ee,0,.765,0,.141,.196),h(i,D,0,.883,0,.431,.137,.412,.055),Me(i,Ce,0,.986,0,.048,.113),rn(i,se,[.112,.674,0],[.58,.294,-.351],.028),rn(i,Ee,[.44,.411,-.248],[.599,.274,-.366],.062);for(let e=0;e<3;e++){let t=ke(i);t.rotation.y=e*de/3+.51;let n=s=>[0,.461-1.461*s,.108+.748*s];rn(t,D,n(0),n(.542),.074,.051),rn(t,Ce,n(.54),n(.99),.047,.037);for(let s of[.502,.757])rn(t,Ae,n(s-.021),n(s+.023),.059);rn(t,se,[0,-.491,.041],n(.467),.021),S(t,D,...n(.986),.068,.071,.068)}});xe(er,"Proyector port\xE1til","Voy a enviar este proyector para una noche de pel\xEDculas en la sede.","\xBFLe ponen una capa extra al proyector? El vidrio del frente es delicado.",i=>{h(i,Ee,0,-.267,0,1.998,.322,1.307,.121),h(i,mt,0,.052,0,2.048,.729,1.377,.134),h(i,Ve,0,.277,0,2.062,.379,1.392,.129),Es(i,.492,.036,.659,.336,.122),Kt(i,-.426,.048,.694,.869,7,.072,se);for(let t=0;t<10;t++)h(i,se,-1.023,.008,-.431+t*.092,.034,.365,.047,.014);let e=Xt(i,0,.464,0);for(let t=0;t<4;t++)ci(e,t===3?Et:Ce,-.716+.177*t,.304,.004,.059);ai(e,.478,-.287,.021,.161,se);for(let t of[-1,1])Me(i,D,t*.702,-.418,.421,.096,.113);ui(i,-.695,0,-.067,1.009,!0),i.rotation.x=.137});xe(Oi,"Micr\xF3fono de karaoke","Mando el micr\xF3fono para el karaoke del viernes. La pila ya se la saqu\xE9.","Este micr\xF3fono va de regalo. \xA1Que llegue antes de la fiesta, porfa!",i=>{Me(i,Ee,0,-.326,0,.131,1.437,.218),Me(i,D,0,-1.028,0,.13,.164,.133),Me(i,Ae,0,-.962,0,.138,.087,.151),Me(i,D,0,.384,0,.227,.152,.277),Me(i,Ae,0,.385,0,.264,.087,.276),S(i,Ce,0,.727,0,.387,.389,.387,22);for(let e=-3;e<=3;e++){let t=e*.084;cn(Xt(i,0,.727+t,0),e===0?Ee:se,0,0,0,Math.sqrt(.148-t*t),e===0?.03:.011)}h(i,D,0,-.117,.188,.199,.391,.089,.043),h(i,Ae,0,-.03,.231,.122,.136,.039,.018),i.rotation.z=-.563});xe(Oi,"Micr\xF3fono de escritorio","Necesito mandar este micr\xF3fono para grabar un programa de radio.","El micr\xF3fono que usaba para grabar los p\xF3dcast va con la base incluida.",i=>{Me(i,Ee,0,-.862,0,.593,.137,.532,32),Me(i,Ce,0,-.792,0,.271,.071,.234),Me(i,se,0,-.599,0,.084,.367),vn(i,Ce,[[-.556,.369,0],[-.556,-.201,0],[-.402,-.383,0],[.402,-.383,0],[.556,-.201,0],[.556,.369,0]],.061);for(let t of[-1,1])Jt(i,D,t*.513,.231,0,.107,.293);let e=ke(i,0,.297,0);e.rotation.x=-.221,h(e,2272688,0,.039,0,.919,1.338,.669,.302),h(e,Ee,0,.204,.181,.768,.907,.349,.157);for(let t=0;t<7;t++)h(e,mt,0,-.113+t*.107,.357,.692-.019*(t-3)**2,.05,.043,.021);h(e,mt,0,.201,.379,.102,.847,.035,.017),ai(e,0,-.411,.337,.106,D)});xe(Oi,"Aud\xEDfonos de estudio","Estos aud\xEDfonos son para mezclar m\xFAsica. \xBFLes cuidan las almohadillas?","Me pidieron los aud\xEDfonos grandes del estudio. Dej\xE9 el cable enrollado.",i=>{cn(i,D,0,.041,0,.827,.114,32,L),cn(i,16744747,0,.043,0,.921,.048,32,L);for(let e of[-1,1]){h(i,se,e*.829,-.114,0,.164,.494,.302,.079),h(i,Tn,e*.835,-.352,0,.168,.229,.279,.063);let t=ke(i,e*.663,-.526,.026,e*.156);Jt(t,Ee,.019*e,0,0,.41,.316),Jt(t,se,.188*e,0,0,.331,.159),Jt(t,Tn,.281*e,0,0,.206,.049),cn(t,D,-.169*e,0,0,.293,.136).rotation.y=L/2,Jt(t,D,-.193*e,0,0,.208,.051)}i.rotation.y=-.349});xe(Oi,"Aud\xEDfonos con estuche","Los dos aud\xEDfonos est\xE1n adentro. \xBFSe puede mandar tambi\xE9n el estuche?","Quiero enviar estos aud\xEDfonos chicos. Acabo de limpiarles las gomitas.",i=>{h(i,14209786,0,-.401,0,1.793,.884,.963,.329),h(i,gn,0,-.004,0,1.748,.222,.959,.11),h(i,Dn,0,-.368,.454,.373,.099,.071,.034);for(let t=0;t<3;t++)ce(i,Ut,-.096+t*.096,-.368,.494,.024,.017);let e=ke(i,0,.016,-.395);e.rotation.x=-.519,h(e,14209786,0,.441,0,1.776,.929,.439,.219);for(let t of[-1,1]){S(e,gn,t*.377,.511,.116,.361,.311,.127),S(i,Dn,t*.406,.099,0,.357,.079,.337);let n=ke(i,t*.39,.176,.064,.54*t);Me(n,Ve,0,.094,0,.099,.476,.131),S(n,Ve,0,.332,0,.212,.243,.202),S(n,se,-.2*t,.358,0,.122,.147,.135),ce(n,D,.072*t,.384,.184,.051,.03)}});xe(Oi,"Interfaz de audio","Estoy enviando la interfaz que usaba para grabar guitarra en casa.","Esta cajita roja es para conectar los micr\xF3fonos. \xBFLa pueden despachar?",i=>{h(i,12855622,0,0,0,2.265,.831,1.209,.144),h(i,Ee,0,0,.603,2.112,.703,.113,.054);for(let e=0;e<2;e++){let t=-.783+.473*e;ce(i,D,t,0,.671,.182,.051),cn(i,Ce,t,0,.699,.136,.018,18);for(let n=0;n<3;n++)Ie(i,se,t+.071*w(n*de/3),.072*N(n*de/3),.698,.023,10);ai(i,t+.214,.18,.676,.063,se)}ai(i,.39,.016,.694,.233,Ce);for(let e=0;e<4;e++)h(i,e<3?Ut:we,.037,-.143+e*.091,.663,.063,.048,.018);ai(i,.832,.103,.683,.096,se),ce(i,Ce,.836,-.145,.689,.072,.037),Ie(i,D,.836,-.145,.713,.043),bo(Xt(i,0,.419,0),0,0,0,.552,Ve,$t),ui(i,-.605,0,0,1.732)});xe($n,"Radiodespertador","Este reloj me despertaba con la radio. Dej\xE9 la alarma apagada para el viaje.","Arregl\xE9 el despertador que ten\xEDa en el velador. Ya lo puedo devolver.",i=>{h(i,3489883,0,0,0,2.071,.864,1.011,.183),h(i,Ce,0,.018,.451,1.96,.769,.194,.095),h(i,D,0,.018,.527,1.883,.681,.139,.067),St(i,16732229,"07:30",-.104,.013,.602,.076),Ie(i,Ut,.727,.177,.602,.046);for(let e=0;e<3;e++)Q(i,Ce,.728,-.012-.078*e,.602,.131,.024);h(i,Ae,0,.447,.199,.854,.127,.287,.059);for(let e=0;e<4;e++)h(i,se,-.262+e*.174,.441,-.131,.13,.084,.167,.032);for(let e of[-1,1])Kt(Xt(i,e*.691,.433,0),0,0,.001,.217,9,.062);for(let e of[-1,1])Me(i,D,.697*e,-.432,.336,.071,.067);Ts(i,-.506,0,.947,.429,Ee),Fn(i,-.506,.663,0,.291)});xe($n,"Televisor de tubo","Esta tele es de las pesadas. \xBFMe ayudan a ponerla en una caja firme?","El televisor va con las antenas puestas. \xBFLas pueden proteger?",i=>{h(i,ut,0,0,0,2.088,1.343,1.279,.167),h(i,11624763,0,.007,.418,2.103,1.357,.651,.128),h(i,D,-.208,0,.739,1.486,1.124,.172,.081),h(i,11847875,-.208,0,.784,1.365,1.024,.224,.111);let e=[He,we,Et,6400579,$t,Ae,xn];for(let t=0;t<7;t++)Q(i,e[t],-.723+.172*t,.072,.901,.172,.721);Q(i,Ee,-.207,-.348,.902,1.201,.129);for(let t of[-1,1])ai(i,.751,.261+t*.163,.759,.114,He);Kt(i,.749,-.309,.747,.313,6,.062);for(let t of[-1,1])h(i,ut,t*.668,-.716,.201,.239,.179,.703,.047),rn(i,Ce,[0,.674,0],[.643*t,1.272,0],.023,.017),S(i,D,t*.643,1.272,0,.043);S(i,D,0,.688,0,.197,.102,.163),ui(i,-.641,0,-.289,1.428,!0),li(i,-.641,.826,.467)});xe($n,"Computador con disquetera","Mando el computador que us\xE1bamos en el colegio. Lee disquetes todav\xEDa.","\xBFSe podr\xE1 enviar este computador antiguo con su teclado en la misma caja?",i=>{h(i,14931896,0,.029,-.204,1.546,1.599,1.391,.166),h(i,10524029,0,.202,.474,1.291,1.017,.105,.049),h(i,D,0,.204,.488,1.194,.918,.196,.094),h(i,1194817,0,.214,.531,1.093,.841,.184,.091),St(i,Ut,"HOLA",-.134,.319,.627,.051),Q(i,Ut,-.369,.086,.628,.129,.031),h(i,se,.192,-.524,.496,.783,.083,.027,.013),h(i,D,.186,-.521,.512,.73,.039,.019),ce(i,Ut,-.546,-.516,.493,.047,.018);for(let t=0;t<9;t++)h(i,se,-.773,-.354,-.611+t*.079,.024,.427,.029);h(i,10261117,0,-.806,-.188,1.438,.157,1.24,.049),ui(i,-.901,0,-.435,1.151,!0),Fn(i,-.904,0,.176,.679),Kt(Dt(i,-.901),0,.471,0,1.119,4,.077,se);let e=Xt(i,0,-.752,.813);e.rotation.x+=.151,h(e,15852997,0,0,0,1.674,.577,.154,.059);for(let t=0;t<4;t++)for(let n=0;n<13;n++){if(t===0&&n>3&&n<9)continue;let s=!t&&n===3;Ar(e,(t+n)%7===0?Ce:12893608,-.69+(n+(s?2.5:0))*.115,-.161+t*.109,.105,s?.66:.096,.086,.071)}i.rotation.x=.116});function Lf(i,e,t,n,s,r){let o=ke(i,e,t,n);o.scale.set(s,r,1),Q(o,4210366,0,0,0,1,1),Ie(o,$t,.213,.092,.004,.211),ft(o,7037938,[[-.5,-.5],[-.5,.356],[-.046,-.014],[.197,-.193],[.5,.075],[.5,-.5]],.008),ft(o,8637439,[[-.5,-.5],[-.5,.092],[-.287,-.144],[.132,-.327],[.5,-.089],[.5,-.5]],.013);for(let a=0;a<4;a++)Q(o,[we,Ut,Tn,gn][a],-.421,.408-.134*a,.017,.064,.073);Q(o,D,0,-.447,.019,1,.104);for(let a=0;a<6;a++)Q(o,[He,xn,Ut,$t,gn,Ae][a],-.147+.058*a,-.447,.022,.032,.043)}xe($n,"Notebook","Voy a mandar el notebook al servicio t\xE9cnico. \xBFLe ponen protecci\xF3n extra?","Este notebook ya est\xE1 formateado. Lo vend\xED y qued\xE9 de despacharlo hoy.",i=>{let e=Xt(i,0,-.473,.113);h(e,Ce,0,0,0,2.213,1.431,.145,.062),h(e,se,0,.177,.077,1.98,.796,.044,.021);for(let n=0;n<5;n++)for(let s=0;s<14;s++){if(!n&&s>3&&s<10)continue;let r=!n&&s===3;Ar(e,D,(-6.5+s+(r?3:0))*.134,.445-.134*(4-n),.102,r?.924:.119,.109,.041),r||Q(e,se,(-6.5+s)*.134,.445-.134*(4-n),.127,.032,.015)}h(e,se,0,-.456,.069,.665,.364,.017,.008),h(e,9544892,0,-.456,.079,.643,.341,.023,.011);let t=ke(i,0,-.453,-.511);t.rotation.x=-.215,h(t,Ce,0,.672,0,2.207,1.383,.105,.049),h(t,D,0,.682,.051,2.16,1.301,.041,.02),Lf(t,0,.692,.076,2.029,1.149),Nn(Dt(t,-.053),mt,0,.715,.006,.193,6),Ie(t,se,0,1.302,.076,.022),i.rotation.x=.174});xe($n,"Mouse inal\xE1mbrico","Este mouse va con el receptor guardado en la tapa de abajo.","Quiero enviar el mouse. Es el que tiene la ruedita de color turquesa.",i=>{let e=ke(i);e.rotation.x=.629,V(e,D,[[-.341,.021,.044],[-.28,.598,.932],[-.094,.624,1.022],[.167,.567,.831,.118],[.353,.431,.55,.327],[.432,.021,.043,.369]],28,3,.733);let n=V(e,mt,[[-.13,.617,.994,0],[-.061,.638,1.027,.004],[.198,.557,.832,.133],[.383,.443,.551,.33],[.463,.016,.037,.382]],28,3,.741);n.position.y=.015,vn(e,se,[[0,-.053,-1.028],[0,.083,-.922],[0,.219,-.689],[0,.326,-.414],[0,.397,-.103],[0,.412,.071]],.016),Jt(e,se,0,.333,-.419,.181,.197),Jt(e,Et,0,.339,-.419,.187,.141);for(let s=0;s<6;s++)h(e,Ee,0,.34+.18*N((s-2)*.439),-.419+.18*w((s-2)*.439),.142,.02,.022);for(let s of[-1,1])S(e,se,s*.61,.002,.188,.038,.083,.266);S(e,Et,0,.46,.441,.073,.022,.118),i.rotation.y=.441});xe($n,"Teclado mec\xE1nico","Va el teclado mec\xE1nico con las teclas de colores. \xBFLo envolvemos?","Estoy mandando un teclado que arm\xE9 pieza por pieza. Suena harto al escribir.",i=>{h(i,4735853,0,0,0,2.46,1.014,.252,.103),h(i,2367549,0,0,.115,2.364,.891,.075,.035);for(let e=0;e<5;e++)for(let t=0;t<14;t++){if(e===0&&t>3&&t<10)continue;let n=e===0&&t===3,s=t===0&&e===4?Ae:n?Ut:t>11||t<2?gn:Ve,r=(t-6.5+(n?3:0))*.164;Ar(i,s,r,(e-2)*.163,.181,n?1.125:.148,.146,.133),n||Q(i,Dn,r-.024,(e-2)*.163+.017,.249,.037,.016)}li(i,-.126,1.038,.339),Fn(i,-.126,0,0,.637),i.rotation.x=-.384});xe($n,"Tel\xE9fono de disco","Mando este tel\xE9fono de disco. La campanilla todav\xEDa suena fuerte.","Restaur\xE9 este tel\xE9fono rojo. \xBFMe lo despachan con el auricular bien sujeto?",i=>{h(i,En,0,-.388,0,1.772,.289,1.518,.133),V(i,Ae,[[-.383,.884,.736],[-.205,.851,.708],[.187,.736,.583,-.108],[.336,.621,.357,-.293],[.352,.031,.024,-.293]],28,3,.365);let e=Xt(i,0,.187,.247);e.rotation.x+=.492,ce(e,En,0,0,.029,.593,.117,.544,36),ce(e,He,0,0,.087,.491,.089,.473,36),ce(e,Ae,0,0,.129,.267,.059),Ie(e,He,0,0,.161,.179);for(let n=0;n<10;n++){let s=.166+n*.534;ce(e,En,.375*N(s),.375*w(s),.134,.074,.018,.071,12)}h(e,Ce,.367,-.232,.157,.221,.068,.047,.017),vn(i,Ae,[[-.801,.457,-.335],[-.625,.669,-.335],[0,.717,-.335],[.625,.669,-.335],[.801,.457,-.335]],.132);for(let n of[-1,1])Me(i,Ae,n*.783,.49,-.337,.248,.293,.167),Me(i,En,n*.783,.334,-.337,.247,.073,.255),h(i,Ae,n*.534,.413,-.33,.142,.259,.34,.07);let t=[];for(let n=0;n<=64;n++)t.push([-1.011-.129*w(n*.049),.491-.917*n/64+.058*w(n*L/4),-.336+.084*N(n*L/4)]);t.push([-.91,-.388,-.361],[-.784,-.306,-.398]),Z(i,Ee,t,.021,6,1),i.rotation.x=.13});xe($n,"Celular","Le puse una l\xE1mina nueva al celular antes de mandarlo. \xBFEst\xE1 bien as\xED?","Ya saqu\xE9 el chip y borr\xE9 mis cosas. Voy a enviar el tel\xE9fono que vend\xED.",i=>{h(i,Dn,0,0,0,1.106,2.124,.182,.089),h(i,D,0,0,.047,1.073,2.079,.122,.06),Q(i,4151766,0,0,.109,.969,1.939),Ie(i,$t,.051,.426,.114,.404),ft(i,7754949,[[-.482,-.969],[-.482,.551],[-.036,.127],[.484,.309],[.484,-.969]],.118),ft(i,3321013,[[-.482,-.969],[-.482,-.253],[.18,.047],[.484,-.081],[.484,-.969]],.121),St(i,Ve,"12:42",0,.611,.124,.036);for(let t=0;t<8;t++){let n=-.337+.224*(t%4),s=-.458-.24*Math.floor(t/4);h(i,[Ae,Ut,Dn,we,xn,Vn,Tn,$t][t],n,s,.132,.16,.16,.031,.015),t%2?Nn(i,Ve,n,s,.152,.057,4):Ie(i,Ve,n,s,.151,.039)}h(i,D,0,.921,.114,.284,.063,.026,.013),h(i,Ve,0,-.919,.122,.393,.029,.018,.008),h(i,gn,-.559,.339,0,.032,.382,.075,.016);let e=ke(i,.235,.724,-.09);e.rotation.y=L,h(e,gn,0,0,.031,.477,.495,.108,.053),Es(e,-.091,.114,.088,.102,.047),Es(e,.092,-.113,.088,.102,.047),ce(e,He,.103,.102,.098,.061,.03)});xe($n,"Impresora a color","La impresora va vac\xEDa. Guard\xE9 los cartuchos de tinta por separado.","\xBFPueden enviar esta impresora sin inclinarla? Plegu\xE9 la bandeja de atr\xE1s.",i=>{h(i,Ee,0,.005,0,2.108,.949,1.433,.138),h(i,mt,0,.244,0,2.138,.543,1.491,.098),h(i,Ve,0,.524,-.047,2.029,.124,1.309,.054),h(i,D,0,-.205,.694,1.596,.334,.174,.065),h(i,se,0,-.352,.953,1.518,.111,.791,.048);let e=Xt(i,0,-.247,1.055);h(e,Ve,0,0,0,1.127,.918,.019,.009),Q(e,bs,-.193,-.094,.016,.539,.366),Ie(e,we,-.184,-.068,.021,.152);for(let n=0;n<4;n++)Q(e,se,.294,-.244+n*.096,.017,.313,.037);h(i,D,-.413,.237,.751,.648,.331,.072,.036),Q(i,xn,-.414,.239,.793,.534,.231);for(let n=0;n<4;n++)Q(i,[Ut,$t,we,Ve][n],-.566+.106*n,.236,.798,.062,.134-.019*n);for(let n=0;n<3;n++)ci(i,[Ae,Ce,Et][n],.284+n*.193,.242,.751,.069);let t=Dt(i,-.718);h(t,se,0,-.248,.009,1.443,.293,.062,.03),h(t,D,0,-.276,.041,.531,.06,.026,.012),Kt(Dt(i,-.746),0,.19,.002,1.349,4,.051,se),i.rotation.x=.209});xe($n,"Router wifi","Me cambi\xE9 de casa y tengo que devolver este router. \xBFMe lo env\xEDan?","El router va con las tres antenas. Le pegu\xE9 una etiqueta al cable de red.",i=>{h(i,se,0,-.379,0,2.097,.409,1.443,.128),h(i,D,0,-.374,0,2.127,.243,1.484,.092),h(i,15395317,0,-.184,0,2.124,.294,1.472,.11);for(let n=0;n<7;n++)ce(i,n===5?we:Ut,-.687+n*.189,-.387,.746,.039,.018,.037,10);for(let n of[-1,0,1]){let s=ke(i,n*.828,-.291,-.68,-.179*n);Me(s,se,0,.03,0,.104,.267),h(s,mt,0,.686,0,.151,1.244,.137,.061),h(s,Et,0,1.134,.071,.068,.136,.024,.01)}let e=Xt(i,0,-.028,0);for(let n=0;n<3;n++)cn(e,xn,0,-.289,.001,.182+n*.161,.03,16,L/2).rotation.z=L/4;ce(e,xn,0,-.292,0,.061,.027);for(let n of[-1,1])Kt(e,.748*n,0,0,.284,11,.069,Ce);let t=Dt(i,-.743);for(let n=0;n<5;n++){let s=(n-2)*.263;h(t,n===4?xn:we,s,-.389,.013,.211,.119,.066,.016),h(t,D,s,-.389,.044,.18,.085,.021)}i.rotation.x=.348});xe($n,"Aspiradora robot","Limpi\xE9 el dep\xF3sito de la aspiradora robot. \xBFSe puede mandar as\xED?","Esta aspiradora redondita va al servicio t\xE9cnico. Se queda dando vueltas.",i=>{Me(i,Ee,0,0,0,.971,.446,.994,44),Me(i,D,0,.024,0,1.014,.193,1.015,44),Me(i,mt,0,.225,0,1.027,.176,1.016,44),Me(i,Ve,0,.309,0,.952,.053,.947,44),Me(i,se,0,.389,-.314,.326,.177,.298,28),Me(i,Ae,0,.492,-.314,.314,.107,.307,28),Me(i,D,0,.553,-.314,.216,.044,.204,24);let e=Xt(i,0,.348,.391);h(e,se,0,0,0,.549,.244,.057,.026);for(let n=0;n<3;n++)ce(e,n===1?Ut:Ve,-.153+n*.156,0,.039,.059,.034);h(i,se,0,.039,.997,.513,.174,.071,.034),ce(i,D,0,.028,1.045,.067,.024);for(let n of[-1,1]){Me(i,se,n*.59,-.241,.496,.144,.111);for(let s=0;s<3;s++)rn(i,Et,[n*.591,-.282,.496],[n*(.591+.531*w(s*1.294)),-.292,.496+.534*N(s*1.294)],.041)}let t=Xt(i,0,-.227,0);for(let n of[-1,1])h(t,se,n*.691,0,0,.203,.536,.139,.067);h(t,Ee,0,.064,0,.773,.482,.08,.036),Jt(t,Et,0,.092,-.034,.105,.686),i.rotation.x=.454});xe($n,"Ventilador de escritorio","Se viene el calor y quiero mandar este ventilador chico por encomienda.","\xBFMe embalan este ventilador de mesa? Tiene una rejilla bien fina.",i=>{Me(i,Vn,0,-.942,0,.632,.131,.57,32),Me(i,Et,0,-.882,0,.579,.097,.514,32),h(i,Et,0,-.533,-.141,.211,.757,.218,.092);let e=ke(i,0,.198,0);e.rotation.x=-.168,ce(e,Vn,0,0,-.311,.311,.502,.366);let t=Dt(e,-.564);Kt(t,0,0,0,.393,5,.073,Ee),cn(e,Et,0,0,0,.812,.074,40),cn(e,Ce,0,0,.187,.697,.018,36),cn(e,Ce,0,0,.215,.437,.019,32);for(let n=0;n<4;n++){let s=ke(e,0,0,0,n*L/2);Ss(s,Ut,[[-.043,.069],[-.147,.317],[-.246,.544],[-.182,.679],[.104,.693],[.259,.587],[.169,.188],[.03,.074]],-.052,.079,.013)}for(let n=0;n<16;n++){let s=ke(e,0,0,0,n*L/8);vn(s,mt,[[.066,0,.251],[.664,0,.195],[.785,0,.126],[.813,0,.001]],.015)}ce(e,Vn,0,0,.139,.171,.264),ce(e,Et,0,0,.275,.126,.048);for(let n=0;n<3;n++)Me(i,n===2?Ae:He,-.133+n*.131,-.814,.282,.05,.082)});var To=[],dl=[];function _e(i,e,t,n,s){To.push({nombre:e,categoria:i,frases:[t,n]}),dl.push(s)}function pl(i){let e=ye(null,To[i].nombre);return dl[i](e),e}var Qe="#fff1cd",nr="#fffcf4",Re="#ffbd38",kt="#a5bec5",dt="#34475a",yn="#22795b",ws="#80b742",qe="#203950",Tt="#107780",un="#df4639",ht="#e79a53",st="#a15b32",gt="#623930",As="#2963ac",ml="#fb817e",Fe=[-1,1];function Yt(i,e){for(let t=0;t<i;t++){let n=de*t/i;e(w(n),N(n),n,t)}}function be(i,e,t,n,s=0,r=0,o=0){let a=ye(i,"Detalle",e,t,n);return a.rotation.set(o,r,s,"YXZ"),a}function oe(i,e,t,n,s,r,o,a=r,c=24){return ze(i,new $i(a,r,o,c),e,t,n,s)}function We(i,e,t,n,s,r,o=.05,a=24){let c=oe(i,e,t,n,s,r,o,r,a);return c.rotation.x=L/2,c}function Te(i,e,t,n,s=.025,r=24){let o=Be(i,e,0,t,0,n,s,r);return o.rotation.x=L/2,o}function ue(i,e,t,n,s,r,o=r,a=r,c=9){return S(i,e,t,n,s,r,o,a,c)}function pt(i,e,t,n,s,r=s,o=10){let a=Ge(...t),c=Ge(...n),l=a.clone().lerp(c,.5),u=oe(i,e,l.x,l.y,l.z,s,a.distanceTo(c),r,o);return u.quaternion.setFromUnitVectors(Ge(0,1,0),c.sub(a).normalize()),u}function Qt(i,e,t,n,s,r,o=.035){let a=new mn(r.map(([c,l])=>new he(c,l)));return ze(i,new Ui(a,{depth:o,bevelEnabled:!1}),e,t,n,s)}function zi(i,e,t,n,s,r,o=Re,a=6){Yt(a,(c,l,u)=>ue(i,r,e+s*.59*c,t+s*.59*l,n,.28*s,.48*s,.13*s,8).rotation.z=-u),ue(i,o,e,t,n+s*.1,.35*s,.35*s,.19*s)}function Uf(i,e,t,n,s=Qe){oe(i,e,0,n/2,0,t*.74,n,t),oe(i,s,0,n*.9,0,t*1.05,.2*n,1.07*t),Te(i,e,n,t*1.02,.05*t),oe(i,gt,0,n*1.012,0,.965*t,.028*n)}var hi="Jard\xEDn y plantas";_e(hi,"Macetero con margaritas","Quiero mandar estas margaritas. Reci\xE9n abrieron las tres.","\xBFPodr\xEDan llevar el macetero derechito? La tierra est\xE1 suelta.",i=>ol(i));_e(hi,"Cactus en flor","\xA1Justo ahora que lo voy a mandar se llen\xF3 de flores!","Le puse cart\xF3n alrededor para que las espinas no rompan la caja.",i=>{Uf(i,Tt,.58,.77,"#6ed3c2"),Te(i,Re,.53,.545,.023);for(let[e,t,n,s,r,o]of[[0,1.2,0,.37,.6,.08],[-.43,1.64,.03,.25,.42,.5],[.42,1.47,.02,.26,.39,-.65],[.09,2,-.03,.23,.38,-.3]]){let a=be(i,e,t,n,o);ue(a,s>.3?"#308960":"#56ae68",0,0,0,s,r,s*.61,14);for(let c of Fe)for(let l=-1;l<=1;l++)for(let u of Fe)We(a,"#ffe89b",u*s*.41,l*r*.55,c*s*(l?.442:.558),.027,.036,7);if(t>1.6)for(let c of[-1,0,1])ue(a,c?"#e43e6d":"#ff8881",c*.067,r+.045,.015,.064,.12,.07).rotation.z=-c*.57}});_e(hi,"Suculenta en maceta geom\xE9trica","Esta suculenta va en la maceta que pint\xE9 el domingo.","\xBFMe ayudan a proteger las hojas? Se sueltan con cualquier top\xF3n.",i=>{oe(i,"#ed8373",0,.32,0,.43,.64,.79,8),oe(i,"#ffd0a0",0,.72,0,.79,.16,.71,8),oe(i,gt,0,.804,0,.66,.018,.66,8);for(let e=0;e<3;e++)Yt(9-2*e,(t,n,s,r)=>{let o=be(i,0,.78+r*.004,0,0,s+.45*e),a=.99-.32*e,c=.29+.25*e;Ye(o,["#2c8983","#57b69a","#97ce86"][e],[[0,0,0,.035],[0,c*.5,a*.56,.275-.057*e,.1],[0,c*.8,a*.85,.18-.04*e,.09],[0,c,a,.002]],[0,1,0],8,2)})});_e(hi,"Bons\xE1i de pino","Llevo a\xF1os d\xE1ndole forma a este pino. Va por encomienda.","Ojo con la ramita de la derecha, le cost\xF3 harto crecer.",i=>{for(let e of Fe)for(let t of Fe)h(i,qe,e*.51,.06,t*.27,.22,.12,.17,.03);V(i,"#386386",[[.09,0],[.09,.64,.36],[.15,.73,.4],[.43,.88,.5],[.47,.85,.49],[.47,0]],24,1,.44),h(i,"#7096b5",0,.46,0,1.81,.1,1.04,.05),h(i,gt,0,.52,0,1.68,.079,.94,.04),Ye(i,"#82503b",[[-.2,.47,0,.23],[-.1,.82,.01,.13],[.25,1.18,0,.11],[.13,1.51,.04,.08],[-.18,1.83,0,.04]]);for(let[e,t,n,s]of[[-.62,1.21,0,.42],[.7,1.57,-.07,.39],[.03,1.94,0,.54],[.34,1.18,.24,.28]]){Z(i,st,[[.14,t-.35,0],[e*.85,t-.17,n],[e,t,n]],.056,7);for(let r of[-1,0,1])ue(i,r===0?"#539640":"#31794c",e+r*s*.52,t+(r?0:s*.18),n+r*.09,s*.72,s*.45,s*.77,11)}ue(i,ws,.42,.56,.14,.28,.09,.2),ue(i,kt,-.55,.59,.21,.14,.1,.084)});_e(hi,"Girasol en tarro","\xBFMe consiguen una caja alta para este girasol?","Va con el tarro amarillo. Le hice hoyitos abajo para que drene.",i=>{oe(i,Re,0,.4,0,.43,.8,.53);for(let t of[.04,.17,.64,.77])Te(i,"#df7a21",t,.43+t*.125,.024);oe(i,gt,0,.804,0,.49,.02),Z(i,yn,[[0,.8,0],[-.04,1.4,0],[.08,1.9,.03]],.052);for(let t of Fe){let n=1.19-t*.14;Ye(i,ws,[[0,n,0,.03],[t*.4,n+.2,0,.23,.096],[t*.74,n+.13,0,.002]],[0,1,0])}let e=be(i,.085,2,.065,0,.08,-.18);Yt(15,(t,n,s,r)=>ue(e,r%2?"#ffc719":"#ffa61a",.49*t,.49*n,0,.101,.28,.064,8).rotation.z=-s),ue(e,gt,0,0,0,.36,.36,.168,18),Yt(12,(t,n)=>ue(e,st,.265*t,.265*n,.102,.038,.038,.03,6))});_e(hi,"Jardinera de hierbas","En esta jardinera van mis matitas de albahaca y menta.","Les puse un letrerito para que sepan cu\xE1l es la menta.",i=>{h(i,st,0,.35,0,2.19,.64,.88,.05),h(i,gt,0,.678,0,2.06,.05,.76,.02);for(let t of Fe){for(let n of[.2,.52])h(i,ht,0,n,t*.456,2.22,.302,.067,.025);for(let n of[-.93,.93]){h(i,"#f9c179",n,.35,t*.49,.17,.67,.082,.018);for(let s of[.15,.55])We(i,gt,n,s,t*.53,.034,.036,8)}}for(let t=0;t<6;t++){let n=-.825+t*.33,s=(t%2-.5)*.31,r=1.25+.2*w(t*4);pt(i,yn,[n,.65,s],[n,r,s],.026);for(let o=0;o<5;o++){let a=be(i,n,r-.44+.104*o,s,0,o*2.4+t);ue(a,[yn,ws,"#42a950"][o%3],0,.1,.134,.117,.056,.22,8).rotation.x=-.6}}let e=be(i,.8,.69,.27,-.15);h(e,ht,0,.21,0,.066,.59,.03),h(e,Qe,0,.54,0,.47,.23,.049,.024);for(let t of Fe)ue(e,yn,t*.055,.54,.026,.04,.09,.018).rotation.z=-t*.88});_e(hi,"Regadera","Vengo a enviar esta regadera para el huerto.","La vaci\xE9 bien antes de traerla. \xBFLe pueden cubrir el pico?",i=>{let e="#31ada0";oe(i,e,0,.56,0,.64,1.12,.56),Te(i,Tt,.055,.65,.044),Te(i,Tt,1.12,.553,.041),oe(i,"#165460",0,1.126,0,.51,.026),Z(i,e,[[-.46,.96,0],[-1.03,.99,0],[-1.12,.54,0],[-.94,.24,0],[-.5,.24,0]],.078,10,4),Z(i,Tt,[[-.46,1.06,0],[-.38,1.53,0],[.25,1.63,0],[.41,1.06,0]],.067,10,4),pt(i,e,[.39,.24,0],[1.44,1.29,0],.197,.072,18),pt(i,Re,[1.34,1.19,0],[1.53,1.38,0],.073,.26,18),pt(i,Qe,[1.53,1.38,0],[1.58,1.43,0],.26,.26,18),Yt(9,(t,n)=>ue(i,gt,1.58+t*.12,1.43-t*.12,n*.17,.027,.027,.027,6)),zi(i,0,.6,.599,.27,Qe)});_e(hi,"Rociador para plantas","\xBFLe envuelven la boquilla al rociador para que no se vaya a quebrar?","Le cambi\xE9 la gomita al rociador y qued\xF3 como nuevo.",i=>{V(i,"#87d7dc",[[0,0],[0,.48],[.08,.55],[.64,.53],[.94,.44],[1.19,.21],[1.57,.205],[1.58,0]],24,2,.75);for(let e of[1.24,1.35])Te(i,"#42a6af",e,.212,.024);oe(i,Tt,0,1.57,0,.264,.23),h(i,"#fef9e9",.13,1.82,0,1,.34,.44,.09),h(i,Re,.657,1.84,0,.21,.239,.341,.045),h(i,qe,.762,1.84,0,.075,.16,.22,.035),Ye(i,Tt,[[.29,1.74,0,.08],[.35,1.52,0,.076],[.51,1.31,0,.05],[.56,1.28,0,.01]]),Qt(i,Tt,0,.48,.495,[[0,.35],[.19,.058],[.205,-.074],[.14,-.17],[0,-.22],[-.137,-.17],[-.205,-.074],[-.19,.058]],.085),ue(i,Qe,-.082,.446,.585,.04,.071,.02)});_e(hi,"Casita para p\xE1jaros","Hice esta casita para colgarla en un patio. \xBFMe la reciben?","Cuiden el palito de la entrada, ah\xED se paran los chincoles.",i=>{Qt(i,"#f5b34b",0,0,-.51,[[-.66,0],[.66,0],[.66,1.1],[0,1.73],[-.66,1.1]],1.02);for(let e of[-.46,-.23,0,.23,.46])h(i,"#dc913f",e,.492,.518,.015,.984,.014);h(i,st,0,.04,0,1.49,.13,1.18,.042);for(let e of Fe)h(i,"#bc4735",e*.397,1.46,0,1.23,.156,1.32,.038).rotation.z=-e*.744;We(i,gt,0,.84,.534,.319),We(i,"#252135",0,.84,.564,.271),Be(i,Qe,0,.84,.593,.285,.046),We(i,st,0,.359,.738,.068,.46),We(i,ht,0,.359,.982,.068),Be(i,dt,0,1.916,0,.118,.03,14)});_e(hi,"Carretilla de jard\xEDn","\xBFCabe esta carretilla chica en la encomienda?","Le ajust\xE9 la rueda antes de traerla. As\xED viaja en una pieza.",i=>{for(let t of Fe)pt(i,ht,[-1.19,.38,t*.18],[1.56,1.08,t*.52],.069),pt(i,yn,[1.16,.98,t*.47],[1.58,1.09,t*.522],.096),Z(i,dt,[[.02,.69,t*.36],[.08,.08,t*.36],[.58,.08,t*.36],[.53,.81,t*.36]],.057);We(i,dt,-1.04,.39,0,.389,.25),Be(i,qe,-1.04,.39,0,.283,.121),We(i,kt,-1.04,.39,0,.214,.3),We(i,un,-1.04,.39,0,.113,.39),We(i,kt,-1.04,.39,0,.052,.6);let e=be(i,-.26,.77,0,.11);V(e,un,[[0,0],[0,.62,.42],[.17,.8,.48],[.68,1.1,.61],[.68,1,.53],[.11,.56,.36],[.11,0]],24,1,.49),V(e,"#ff8453",[[.65,1.1,.61],[.66,1.15,.64],[.74,1.15,.64],[.74,.99,.52],[.65,.985,.52]],24,1,.49)});_e(hi,"Helecho colgante","Necesito que este helecho llegue con sus cordeles.","Le dej\xE9 el gancho puesto para que puedan colgarlo al tiro.",i=>{V(i,"#f6c68d",[[0,0],[.01,.19],[.18,.45],[.52,.61],[.61,.61],[.61,0]],24),Te(i,"#aa6237",.48,.605,.026),Te(i,Qe,.58,.615,.048),oe(i,gt,0,.615,0,.57,.028);for(let e=0;e<11;e++){let t=.84+.15*w(e*3.21),n=.21+.49*N(e*2.37),s=be(i,0,.61,0,0,e*2.4);Ye(s,[yn,"#4f9f48","#78c757"][e%3],[[0,0,.12,.025],[0,.42,.44,.138,.037],[0,.26+n*.6,t*.9,.138,.032],[0,n-.15,t,.013]],[0,1,0],7,3)}Yt(3,(e,t)=>Z(i,st,[[.07*e,.025,.07*t],[.367*e,.088,.367*t],[.566*e,.291,.566*t],[.66*e,.533,.66*t],[.635*e,.65,.635*t],[.074*e,1.92,.074*t],[0,2,0]],.029,6,1)),ue(i,st,0,1.99,0,.096),Be(i,Re,0,2.179,0,.131,.034,14)});var fi="Despensa";function Rr(i,e,t,n,s,r=yn){for(let o of Fe)ue(i,o>0?r:ws,e+.48*o*s,t,n,.334*s,.72*s,.113*s).rotation.z=-o*1.01}function jt(i,e,t,n,s,r,o){return h(i,e,t,n,s,r,o,.018)}function Ao(i,e,t,n,s,r){We(i,Qe,t,n,s,r,.092),Be(i,e,t,n,s+.046,r*.905,.018,24)}function ja(i,e,t,n,s,r,o=0){oe(i,e,0,n,0,t,s),Te(i,e,n+s*.43,t*.97,.039*t),Te(i,r,n+s*.5,t*.81,.027*t),o&&Yt(o,(a,c,l)=>h(i,r,t*a,n,t*c,.025,s*.7,.016).rotation.y=l)}function Df(i,e,t,n,s){let r=be(i,e,t,n,-.21);r.scale.setScalar(s),V(r,un,[[-.24,0],[-.15,.109,.035],[.052,.183,.054],[.148,.11,.037],[.135,0]],16);for(let o of[-1,0,1]){ue(r,yn,.068*o,.136,.033,.038,.095,.022).rotation.z=-o*1.2;for(let a of[0,1])ue(r,Qe,o*(a?.062:.095),.037-a*.099,.053-.008*Math.abs(o),.014,.023,.008,6)}}_e(fi,"Mermelada de frutilla","Esta mermelada la hice con frutillas de la feria.","Le at\xE9 un pa\xF1ito a la tapa. \xBFMe mandan el frasco as\xED?",i=>{V(i,"#bb223e",[[0,0],[0,.584],[.027,.637],[.106,.678],[1.03,.678],[1.12,.641],[1.207,.55],[1.4,.55],[1.4,0]],32,1),Te(i,"#8b1d3c",.081,.649,.035,32),oe(i,"#ff9774",0,.598,0,.688,.572,.688,32),Ao(i,un,0,.606,.669,.409),Df(i,0,.599,.724,1.38),V(i,"#ffdbb0",[[1.127,.75],[1.246,.614],[1.316,.631],[1.482,.672],[1.526,.61],[1.526,0]],56,1,1,(e,t,n,s,r)=>{let o=r<.16?.071*N(s*14):0;return[e*(1+o),t+.51*o,n*(1+o)]}),Te(i,un,1.27,.628,.034);for(let e of Fe){let t=Be(i,un,e*.103,1.31,.686,.088,.024,13);t.scale.set(1.39,.62,1),t.rotation.z=.45*e,Z(i,un,[[0,1.27,.7],[.092*e,1.164,.791],[e*.124,1.047,.82]],.022)}});_e(fi,"Mermelada de mora","Junt\xE9 las moras a mano y al fin pude mandar este frasquito.","Va mermelada de mora. Dej\xE9 la receta pegada en la parte de atr\xE1s.",i=>{let e="#542650",t="#e7ae49",n=be(i,0,0,0,0,L/8);V(n,e,[[0,0],[0,.477],[.098,.603],[1.29,.603],[1.41,.454],[1.57,.454],[1.57,0]],8,1),ja(i,t,.515,1.58,.22,Qe,19),Te(i,"#814480",1.429,.456,.038),h(i,"#bc779d",0,.72,.55,.47,.83,.043,.02),h(i,Qe,0,.72,.579,.407,.77,.021);for(let s of[.414,1.021])jt(i,t,0,s,.593,.31,.02);for(let s=0;s<3;s++)for(let r=0;r<3-s;r++)ue(i,["#623775","#452449","#804080"][(r+2*s)%3],(r-(2-s)/2)*.095,.766-s*.085,.606,.066,.068,.045);Rr(i,0,.862,.611,.128),h(i,Qe,0,.707,-.562,.38,.62,.04);for(let s=0;s<5;s++)jt(i,st,0,.889-s*.071,-.588,.26-.03*(s%2),.018)});_e(fi,"Miel de ulmo","Traigo miel de ulmo del sur para mandar por encomienda.","\xBFLe pueden poner algo blandito a este frasco de miel?",i=>{V(i,"#ee8915",[[0,0],[.005,.51],[.144,.66],[.86,.67],[1.18,.55],[1.39,.39],[1.415,0]],28);for(let[t,n]of[[.145,.642],[.285,.674],[1.012,.631],[1.142,.561]])Te(i,"#ffb01b",t,n,.055);ja(i,st,.476,1.434,.218,ht,12),We(i,"#ffd456",0,.648,.675,.42,.136,6),We(i,Qe,0,.648,.745,.356,.028,6);let e=be(i,0,.641,.773,.29);for(let t of Fe)ue(e,"#87d5d6",t*.067,.123,0,.066,.112,.031).rotation.z=-t*.6;ue(e,Re,0,0,.016,.193,.123,.062,16);for(let t of[-.075,.022])ue(e,gt,t,0,.031,.027,.119,.058);ue(e,gt,.154,0,.037,.093,.097,.066),ue(e,nr,.18,.018,.095,.014)});_e(fi,"Duraznos en conserva","En esta lata van duraznos para un kuchen.","\xBFLlegar\xE1 la conserva antes del domingo? Ese d\xEDa hacen el kuchen.",i=>{oe(i,"#46bfc8",0,.825,0,.64,1.65);for(let t of[.171,1.46])oe(i,"#ffdf89",0,t,0,.646,.18);for(let t of[.048,1.6])oe(i,kt,0,t,0,.671,.108),Te(i,"#d9e9e9",t+.047,.65,.021);Te(i,"#79949d",1.654,.49,.015);let e=Te(i,dt,1.68,.117,.041,15);e.position.z=.197,e.scale.set(1,1.52,1),We(i,Qe,0,.819,.638,.48,.072);for(let t of Fe)ue(i,t>0?"#ff9b37":"#ffb128",t*.098,.754,.682,.211,.242,.058,16).rotation.z=-t*.277;Rr(i,-.028,1.04,.7,.22)});function Nf(i,e,t,n){V(i,e,[[0,0],[0,t,.31],[.126,t*1.05,.38],[n*.72,t,.34],[n*.92,t,.045],[n,t,.035],[n,0]],24,1,.37);for(let s of Fe)h(i,"#87472d",s*t*.85,.075,.33,.055,.14,.04).rotation.z=s*.5,h(i,st,0,n-.115+s*.046,0,2.03*t,.079,.119,.015)}_e(fi,"Caf\xE9 en grano","Quiero enviar este caf\xE9 en grano. Lo tostaron ayer.","\xBFSe puede ir as\xED el caf\xE9? La bolsa est\xE1 sellada.",i=>{Nf(i,"#995437",.61,1.905),h(i,Qe,0,.86,.376,.892,.862,.085,.042),jt(i,gt,0,.56,.426,.62,.056),jt(i,st,0,.648,.426,.41,.021);let e=be(i,0,.969,.434,-.53);ue(e,"#5a312b",0,0,0,.167,.239,.064,16),Z(e,ht,[[.015,-.218,.025],[.032,-.104,.057],[0,0,.067],[-.032,.104,.058],[-.015,.218,.025]],.018),h(i,Re,0,1.788,.083,.59,.112,.051,.019)});_e(fi,"Lata de t\xE9 de menta","Traigo una lata de t\xE9 de menta para la hora de once.","Ojal\xE1 no se abolle la lata. La van a usar de nuevo.",i=>{h(i,"#13827d",0,.704,0,1.196,1.408,.973,.135);for(let e of[.114,1.24])h(i,"#ffc966",0,e,0,1.211,.053,.986,.025);h(i,"#0c515e",0,1.451,0,1.27,.242,1.017,.094),oe(i,"#b98736",0,1.601,0,.104,.1),ue(i,Re,0,1.669,0,.17,.094,.17,14),Ao(i,Re,0,.706,.497,.425),Z(i,yn,[[-.124,.434,.551],[0,.697,.554],[.095,.96,.552]],.018);for(let e=0;e<4;e++){let t=e%2?-1:1;ue(i,t>0?ws:yn,-.061+.041*e+t*.091,.59+e*.104,.559,.069,.133,.028).rotation.z=-t*.94}});_e(fi,"Caja de tallarines","Vengo a mandar estos tallarines. \xBFTendr\xE1n una caja larga?","Van para una tallarinata y me pidieron que lleguen enteros.",i=>{h(i,"#2c518c",0,1.131,0,.923,2.262,.46,.022),h(i,"#152e50",0,.867,.24,.619,1.043,.032);for(let e=-5;e<6;e++)oe(i,e%3?"#edb842":"#ffd373",e*.052,.864,.272,.025,1.021,.025,8);for(let e of[.17,2.11])jt(i,Re,0,e,.232,.921,.058);for(let e of[.36,1.378])jt(i,ht,0,e,.299,.615,.043);We(i,Qe,0,1.765,.239,.254),We(i,"#c63b29",0,1.765,.27,.219);for(let e of Fe)ue(i,un,e*.05,1.735,.308,.09,.11,.029);Rr(i,0,1.844,.323,.104)});_e(fi,"Aceite de oliva","\xBFMe embalan esta botella de aceite de oliva? El vidrio es delgadito.","Mando aceite de la \xFAltima cosecha. Le asegur\xE9 la tapa con cinta.",i=>{V(i,"#425836",[[0,0],[0,.33],[.071,.41],[1.43,.41],[1.604,.34],[1.756,.177],[2.2,.174],[2.2,0]],24,2,.76),oe(i,"#b89139",0,2.174,0,.191,.367);for(let e of[2.025,2.283])Te(i,gt,e,.188,.02);h(i,"#f9edb1",0,.808,.391,.571,.859,.089,.026);for(let e of[.455,1.158])jt(i,"#b38b20",0,e,.444,.475,.026);Z(i,st,[[-.15,.639,.45],[0,.796,.457],[.155,1.078,.451]],.017,6);for(let e of Fe)ue(i,e>0?"#555e2d":"#888833",e*.087,.698+e*.029,.462,.079,.118,.056).rotation.z=-.52*e,ue(i,yn,.08+e*.104,.939,.459,.054,.134,.028).rotation.z=-e*.932});_e(fi,"Lata de galletas","Son galletitas de mantequilla. Las acomod\xE9 en dos capas.","\xBFMe ayudan con esta lata? Me dar\xEDa pena que llegaran puras migas.",i=>{let e=be(i,0,0,0,0,L/10);oe(e,"#c74045",0,.339,0,.932,.678,.932,10),oe(e,"#8f2739",0,.717,0,.986,.182,.986,10),oe(e,"#f3bd57",0,.804,0,.921,.069,.921,10),oe(e,"#c22d36",0,.842,0,.878,.023,.878,10),Te(i,Qe,.864,.73,.021);let t=be(i,0,.866,0,0,0,-L/2);zi(t,0,0,0,.565,Qe,Re,9),Yt(10,(n,s,r,o)=>{let a=be(i,.891*n,.337,.891*s,0,r);We(a,o%2?ht:"#f7cd7d",0,0,0,.203,.054,14);for(let[c,l]of[[.08,.043],[-.062,.075],[-.02,-.081]])We(a,gt,c,l,.033,.026,.024,6)})});_e(fi,"Mermelada de naranja","Esta mermelada va con tiritas de c\xE1scara de naranja.","Le puse doble sello al frasco para que no se salga la mermelada.",i=>{let e="#fa8021";V(i,e,[[0,0],[0,.53],[.148,.703],[.618,.723],[.798,.55],[.848,.55],[.849,0]],28),Te(i,"#b74a17",.089,.64,.046),ja(i,yn,.654,.929,.186,"#90c957",23),Ao(i,"#db5913",0,.434,.705,.329);for(let t=0;t<8;t++){let n=be(i,0,.434,.754,t*L/4);Qt(n,e,0,0,0,[[0,.031],[.083,.23],[0,.25],[-.083,.23]],.017)}Rr(i,.135,.763,.726,.153)});_e(fi,"Barra de chocolate","\xBFPueden cuidar que al chocolate no le d\xE9 el sol en el viaje?","Puse un chocolate de avellanas en la encomienda. Que no se derrita.",i=>{h(i,gt,0,1.1,0,1.185,2.179,.243,.045);for(let e=0;e<3;e++)for(let t=0;t<3;t++){let n=(t-1)*.393,s=1.219+e*.386;h(i,"#85462f",n,s,.137,.364,.355,.126,.039),h(i,"#a46443",n,s,.2,.254,.245,.021,.01)}h(i,"#812d53",0,.597,0,1.263,1.194,.493,.026),Qt(i,"#efbd5d",0,0,-.257,[[-.641,1.24],[-.641,1.086],[-.23,1.172],[.16,1.063],[.651,1.19],[.651,1.355],[.16,1.23],[-.23,1.342]],.529),Ao(i,Re,0,.655,.247,.349);for(let e of Fe)ue(i,st,e*.106,.598,.314,.105,.135,.056).rotation.z=-e*.44;Rr(i,0,.772,.326,.154),jt(i,Re,0,.134,.249,1.233,.053)});var di="Tazas y cocina";function wo(i,e,t,n,s,r,o,a){return Z(i,e,[[t,s,n],[t+o*.65,s+.038,n],[t+o,s-(s-r)*.32,n],[t+o*.77,r+.058,n],[t,r,n]],a,12,5)}function Ff(i,e,t,n,s=1){let r=be(i,e,t,n);r.scale.setScalar(s),We(r,"#65b7d3",0,0,0,.415,.084,34),We(r,Re,.134,.166,.044,.116,.028),Qt(r,"#406291",0,0,.046,[[-.384,-.124],[-.123,.236],[.029,.053],[.149,.172],[.389,-.133],[.316,-.24],[-.314,-.24]],.021),Qt(r,nr,0,0,.069,[[-.242,.062],[-.123,.236],[.022,.06],[-.064,.086],[-.124,.039],[-.177,.097]],.015),Qt(r,"#208b89",0,0,.079,[[-.378,-.115],[.368,-.115],[.315,-.235],[.19,-.34],[0,-.39],[-.181,-.346],[-.31,-.241]],.014);for(let[o,a,c]of[[-.139,-.182,.22],[.088,-.24,.149],[.09,-.155,.23]])jt(r,Qe,o,a,.101,c,.019);Be(r,Qe,0,0,.098,.406,.036,30)}_e(di,"Taz\xF3n enlozado","Encontr\xE9 este taz\xF3n con la cordillera pintada. Lo quiero enviar.","\xBFLe ponen papel al asa? Si se golpea, se salta el enlozado.",i=>{V(i,"#f5ead2",[[0,0],[0,.562],[.068,.624],[1.111,.624],[1.156,.648],[1.156,.593],[.106,.557],[.106,0]],36,1),Te(i,qe,1.154,.624,.042,36),Te(i,qe,.053,.592,.04,32),wo(i,qe,.566,0,.974,.237,.517,.072),Ff(i,0,.6,.621,.947)});_e(di,"Taza de t\xE9 con platillo","Van juntos la taza y el platillo. Eran parte de un juego de t\xE9.","\xBFPueden envolver la taza y el plato por separado?",i=>{V(i,nr,[[0,0],[0,.43],[.039,.716],[.15,1],[.206,1],[.199,.913],[.101,.636],[.105,0]],36),Te(i,"#c68d3c",.2,.992,.02,36),Te(i,As,.13,.672,.028,36),oe(i,As,0,.15,0,.346,.095),V(i,"#e4f2f4",[[.181,0],[.19,.366],[.313,.502],[.62,.607],[.915,.654],[.944,.624],[.635,.561],[.39,.444],[.27,0]],36),Te(i,"#d99a32",.932,.645,.031,36),wo(i,As,.524,0,.796,.36,.382,.058),Yt(10,(e,t,n,s)=>{let r=be(i,.61*e,.602,.61*t,0,n,.232);if(s%2)zi(r,0,0,0,.149,As,Re,5);else{for(let o of Fe)ue(r,Tt,o*.048,0,0,.04,.104,.02).rotation.z=-o*.393;ue(r,As,0,.117,.017,.032)}})});_e(di,"Tetera de loza","Necesito mandar esta tetera para la once del s\xE1bado.","\xBFLe podemos afirmar la tapa a la tetera con un cordel para el viaje?",i=>{let e="#09988f";V(i,e,[[0,0],[0,.494],[.159,.745],[.622,.848],[1.02,.603],[1.12,.484],[1.135,0]],32),Te(i,Tt,.048,.55,.048),Te(i,Re,1.105,.5,.033),V(i,"#28beb0",[[1.112,0],[1.126,.551],[1.198,.55],[1.328,.196],[1.341,0]],28),ue(i,st,0,1.409,0,.165,.112,.165,16),wo(i,Tt,-.661,0,.937,.29,-.565,.101),Ye(i,e,[[.574,.433,0,.276],[.88,.621,0,.207],[1.118,.979,0,.127],[1.353,1.194,0,.145]],[0,0,1],16,4),pt(i,Re,[1.323,1.166,0],[1.371,1.214,0],.151,.16,18),pt(i,qe,[1.37,1.213,0],[1.381,1.224,0],.112,.112,16),zi(i,0,.62,.846,.208,Qe,Re,7);for(let t of Fe){let n=be(i,t*.382,.611,.737,0,t*.502);ue(n,"#94ddb0",0,0,0,.077,.14,.031).rotation.z=-.58*t}});_e(di,"Cafetera italiana","Quiero mandar esta cafetera italiana. Da justo para dos tacitas.","Casi se me queda el filtro de la cafetera. Ya va adentro.",i=>{let e=be(i,0,0,0,0,L/8);V(e,"#aec3cf",[[0,0],[0,.633],[.09,.661],[.857,.453],[.909,.453],[.956,.543],[1.808,.68],[1.808,0]],8,1),oe(i,dt,0,.904,0,.486,.109),Te(i,qe,.817,.452,.027,16),oe(e,"#d7e6e8",0,1.902,0,.714,.165,.147,8),oe(e,dt,0,1.801,0,.726,.048,.726,8),oe(i,qe,0,2.02,0,.106,.142,.149),oe(i,qe,0,2.126,0,.185,.108,.184,8),Qt(i,kt,.49,1.071,-.172,[[0,0],[.185,.343],[.457,.739],[.118,.739],[-.097,.071]],.344),Qt(i,qe,-.47,1.52,-.102,[[0,.163],[-.353,.263],[-.657,.139],[-.718,-.61],[-.546,-.6],[-.46,-.022],[-.32,.031],[0,-.031]],.204),We(i,Re,0,.609,.487,.082,.094),We(i,dt,0,.609,.544,.038,.033)});_e(di,"Olla de fierro","Vengo a mandar esta olla de fierro. Pesa m\xE1s de lo que parece.","La olla lleva su tapa. \xBFLe ponemos cart\xF3n entre medio?",i=>{let e="#e6542a";V(i,e,[[0,0],[0,.736],[.179,.921],[.814,.993],[.854,.959],[.854,0]],32,2),Te(i,"#9e3522",.856,.986,.045,32);for(let t of Fe){let n=be(i,t*.948,.744,0,0,0,L/2);Be(n,e,0,0,0,.348,.084,18,L).rotation.z=-t*L/2}V(i,"#ff7345",[[.866,0],[.879,.99],[.942,1.027],[1.05,.761],[1.105,.447],[1.143,0]],32,2),Te(i,e,1.048,.731,.026),Te(i,e,1.094,.522,.026),oe(i,qe,0,1.182,0,.131,.189,.21),ue(i,dt,0,1.281,0,.258,.077,.258,18),h(i,"#b23820",0,.511,.96,.686,.213,.049,.024);for(let t=-1;t<=1;t++)ue(i,ht,t*.16,.517,.99,.038,.038,.021)});_e(di,"Colador de pasta","Compr\xE9 este colador de dos asas y lo voy a mandar por encomienda.","Va un colador de metal. \xBFMe ayudan a que no se abolle?",i=>{V(i,"#78b5cd",[[0,0],[.042,.39],[.181,.62],[.5,.867],[.899,.958],[.933,.895],[.49,.805],[.182,.49],[.078,0]],32),oe(i,dt,0,.003,0,.49,.116,.426),Te(i,"#d5f0ed",.926,.927,.064,34),Yt(17,(e,t,n)=>{let s=be(i,0,0,0,0,n);for(let[r,o,a,c]of[[.296,.732,.041,.649],[.526,.881,.061,.394],[.749,.947,.043,.205]])We(s,qe,0,r,o,a,.026,10).rotation.x=L/2+c,We(s,qe,0,r,o-.09,a,.036,10).rotation.x=L/2+c});for(let e of Fe)Z(i,dt,[[e*.863,.902,-.267],[1.282*e,.964,-.258],[e*1.31,.988,.255],[.863*e,.902,.266]],.068,9,4)});_e(di,"Jarro de greda","Voy a mandar este jarro de greda que encontr\xE9 en la feria artesanal.","Este jarro es de ac\xE1 mismo. Quiero que llegue sin trizaduras.",i=>{V(i,"#874a3d",[[0,0],[.035,.396],[.482,.658],[1.06,.566],[1.46,.321],[1.681,.412],[1.722,.451],[1.751,.385],[1.456,.264],[.963,.52],[.28,.443],[.093,0]],32,3,1,(e,t,n,s)=>{let r=Math.pow(Math.max(0,w(s)),12)*Math.max(0,t-1.412);return[e+r*.721,t+r*.305,n]}),wo(i,"#794135",-.345,0,1.593,.676,-.557,.092);for(let e of[.404,.94])Te(i,"#ebb36e",e,e>.9?.605:.639,.031);Yt(12,(e,t,n,s)=>{let r=be(i,.673*e,.68,.673*t,0,n),o=s%2?"#f8d199":"#d77d46";Qt(r,o,0,0,-.04,[[-.12,0],[0,.18],[.12,0],[0,-.18]],.046),We(r,"#7a3f34",0,0,.007,.048,.02,10)})});_e(di,"Mortero de piedra","\xBFAguantar\xE1 la caja el peso de este mortero de piedra?","Acomod\xE9 la mano del mortero adentro para que no ande suelta.",i=>{V(i,"#505563",[[0,0],[0,.508],[.144,.547],[.207,.493],[.352,.713],[.673,.851],[.894,.867],[.951,.805],[.941,.674],[.803,.662],[.533,.524],[.414,0]],28,2),Te(i,dt,.214,.505,.031);let e=be(i,.122,.561,0,-.549);oe(e,"#8b8891",0,.691,0,.234,1.346,.175),ue(e,"#8b8891",0,1.354,0,.178,.1,.178,20),ue(e,"#696877",0,.107,0,.298,.3,.298,16),Te(e,"#485160",1.192,.18,.026),Yt(18,(t,n,s,r)=>{let o=be(i,.834*t,.621,.834*n,0,s,.32);ue(o,r%2?"#91949c":"#373b49",0,.046*w(8*r),0,.038,.029,.029,7)})});_e(di,"Uslero y tabla","El uslero va con su tabla. Es para hacer sopaipillas.","\xBFLes pueden poner papel? Reci\xE9n aceit\xE9 la madera.",i=>{let e=be(i,0,.783,-.106,-.187);h(e,"#df984f",0,0,0,1.537,1.57,.237,.101),h(e,"#df984f",0,.866,0,.427,.681,.21,.1),We(e,st,0,1.04,0,.091,.226);for(let n of[-.469,-.369,.366,.466])jt(e,st,n,0,.123,.038,1.468);let t=be(i,0,.352,.285,1.31);oe(t,"#ffce84",0,0,0,.272,1.407,.272,24);for(let n of Fe)Te(t,ht,n*.685,.259,.021),oe(t,st,0,n*.748,0,.092,.149),ue(t,"#b7612c",0,n*.974,0,.139,.277,.139,15)});_e(di,"Salero y pimentero","Estos dos van juntos. Uno es para la sal y el otro para la pimienta.","Vaci\xE9 los frasquitos y les dej\xE9 la base de madera.",i=>{h(i,st,0,.1,0,1.795,.204,.984,.075),h(i,ht,0,.2,0,1.896,.128,1.021,.052),h(i,st,0,.715,-.403,.178,1.027,.119,.057),Be(i,ht,0,1.37,-.403,.211,.048,20);for(let e of Fe){let t=be(i,e*.424,.261,0);V(t,e<0?nr:"#58433b",[[0,0],[0,.271],[.133,.371],[.444,.355],[.827,.263],[.899,.28],[.899,0]],22),oe(t,e<0?Re:kt,0,.91,0,.291,.094),ue(t,dt,0,.944,0,.29,.173,.29,16),Yt(e<0?7:3,(n,s)=>ue(t,"#101928",n*.135,1.096,s*.135,.038,.018,.038,7)),We(t,e<0?gt:Qe,0,.461,.354,.098,.045,4)}});_e(di,"Frutero con limones de madera","Van cuatro limones en el frutero. Son de madera, por si acaso.","Los tall\xE9 a mano y ahora quiero mandar el frutero completo.",i=>{V(i,"#166bb0",[[0,0],[0,.428],[.117,.473],[.157,.42],[.36,.82],[.692,1.036],[.734,.991],[.399,.696],[.211,0]],32),Te(i,"#f9f2d6",.726,1.019,.039,32),Yt(15,(e,t,n)=>ue(i,"#8cdacf",.94*e,.521,.94*t,.067,.094,.039).rotation.set(.604,n,0,"YXZ"));for(let[e,t,n,s]of[[-.427,.713,.15,-.2],[.377,.814,.14,.48],[-.134,.806,-.344,.234],[-.175,1.127,.176,-.226]]){let r=be(i,e,t,n,s);ue(r,"#ffda3d",0,0,0,.395,.279,.273,15);for(let o of Fe)ue(r,"#efb724",o*.382,0,0,.058);ue(r,yn,.19,.203,.135,.176,.077,.041).rotation.z=.55}});var pi="Hogar y decoraci\xF3n";_e(pi,"Espejo de sobremesa","\xBFPueden marcar este env\xEDo como fr\xE1gil? Es un espejo de tocador.","Me cost\xF3 encontrar un espejo con esa base. Lo quiero enviar hoy.",i=>{let e="#c47c3c";oe(i,e,0,.075,0,.573,.15,.521),Te(i,Re,.128,.505,.035),oe(i,e,0,.327,0,.102,.404,.081),ue(i,Re,0,.289,0,.174,.092,.174),Z(i,e,[[-.883,1.36,0],[-.807,.961,0],[-.485,.557,0],[0,.464,0],[.485,.557,0],[.807,.961,0],[.883,1.36,0]],.056,9,4),pt(i,Re,[-.98,1.36,0],[.98,1.36,0],.082);let t=be(i,0,1.36,0,0,0,-.13);We(t,e,0,0,0,.796,.121,36),We(t,"#99c9d9",0,0,.067,.704,.031,36),Be(t,Re,0,0,.078,.734,.049,36);let n=be(t,0,0,.09,-.631);for(let[s,r,o]of[[-.36,.15,.545],[-.197,.066,.628],[.389,.077,.518]])Qt(n,"#d5eeed",s,0,0,[[-r/2,-o],[r/2,-o],[r/2,o],[-r/2,o]],.008)});_e(pi,"Florero de copihues","Este florero lo pint\xE9 yo. \xBFPodr\xEDan ponerle harto papel?","Quiero mandar el florero de los copihues por encomienda.",i=>{V(i,"#16476c",[[0,0],[.016,.366],[.169,.426],[.645,.688],[1.107,.696],[1.477,.399],[1.778,.27],[2.014,.397],[2.067,.37],[2.034,.31],[1.779,.206],[1.496,.307],[1.122,.557],[.372,.45],[.083,0]],32);for(let[e,t]of[[.069,.393],[1.804,.266],[2.038,.377]])Te(i,"#f5b44f",e,t,.03);Yt(4,(e,t,n)=>{let s=be(i,0,.867,0,0,n);Z(s,"#79b860",[[-.213,-.44,.511],[-.237,.038,.679],[-.176,.293,.639],[.129,.319,.632],[.206,.139,.676]],.023);let r=be(s,.182,.052,.663,-.238);for(let o of[-1,0,1])ue(r,o===0?"#f96851":"#da3244",o*.075,-.066,o?.019:.042,.088,.233,.044).rotation.z=o*.287;for(let o of Fe)ue(r,Re,o*.041,-.291,.032,.019,.042,.019,6);ue(s,"#62b77a",-.116,-.213,.658,.072,.183,.044).rotation.z=-.799,ue(s,"#73bc6c",-.369,.129,.603,.077,.17,.048).rotation.z=.776})});_e(pi,"Candelabro de bronce","Pill\xE9 este candelabro en el persa y lo quiero enviar.","Le saqu\xE9 las tres velas para que no se quiebren en el camino.",i=>{let e="#ce8037";V(i,e,[[0,0],[0,.528],[.122,.5],[.189,.311],[.272,.149],[.58,.09],[.801,.124],[1.422,.066],[1.458,0]],24),Te(i,Re,.087,.49,.044),ue(i,Re,0,.825,0,.163,.172,.163,12);for(let t of Fe)Z(i,e,[[0,.837,0],[t*.223,.714,0],[.591*t,.683,0],[.793*t,.867,0],[.809*t,1.13,0]],.074,10,4);for(let t of[-1,0,1]){let n=be(i,t*.809,t?1.123:1.442,0);V(n,e,[[0,0],[.01,.119],[.097,.327],[.152,.335],[.142,.185],[.39,.153],[.411,.178],[.414,.115],[.161,.096],[.141,0]],18,1),Te(n,Re,.396,.168,.025),Te(n,Re,.141,.318,.031)}});_e(pi,"Reloj de arena","\xBFPueden proteger bien el vidrio de este reloj de arena?","Es un reloj de arena de cinco minutos. Va con su base de madera.",i=>{for(let e of[0,1.91])oe(i,st,0,e,0,.731,.151),Te(i,ht,e,.714,.035);for(let e of Fe)for(let t of Fe){oe(i,st,.538*e,.951,.29*t,.047,1.799);for(let n of[.154,1.765])oe(i,Re,.538*e,n,.29*t,.069,.179,.069,10)}for(let e of Fe){let t=be(i,0,.957,0,e>0?0:L);V(t,(n,s,r)=>new rt(e>0&&s<.596||e<0&&s>.586?"#fcab24":"#a4d9dd"),[[0,.04],[.057,.051],[.321,.249],[.518,.471],[.607,.509],[.663,.517],[.779,.451],[.876,.302],[.887,0]],24,2),Z(t,"#fff1c1",[[-.265,.456,.282],[-.336,.594,.385],[-.322,.716,.344]],.022,7)}});_e(pi,"Cuadro de un faro","Pint\xE9 este faro despu\xE9s de conocer la costa. Quiero mandarlo tal cual.","El marco del cuadro es de madera. \xBFLe protegen las esquinas?",i=>{h(i,st,0,0,0,2.27,1.804,.208,.066),h(i,"#f6d8a1",0,0,.097,2.059,1.582,.056,.024),h(i,"#f89377",0,0,.124,1.856,1.39,.046),We(i,"#ffdd67",.479,.286,.151,.257,.032);for(let t of[-.66,.162]){let n=be(i,t,.423,.157);n.scale.setScalar(.7),Z(n,qe,[[-.135,.044,0],[-.074,.041,0],[0,-.026,0],[.077,.04,0],[.139,.041,0]],.021)}jt(i,Tt,0,-.419,.154,1.852,.552),Qt(i,qe,0,0,.162,[[-.924,-.196],[-.605,-.072],[-.167,-.118],[.239,-.544],[.682,-.687],[-.924,-.687]],.016);for(let[t,n,s]of[[.56,-.271,.314],[.318,-.386,.15],[.748,-.532,.278],[.264,-.204,.143]])jt(i,"#80cfbf",t,n,.167,s,.033);let e=be(i,-.375,0,.175);Qt(e,Qe,0,0,0,[[-.171,-.167],[.172,-.167],[.104,.347],[-.104,.347]],.024);for(let[t,n]of[[-.021,.283],[.194,.232]])jt(e,un,0,t,.027,n,.094);jt(e,qe,0,.357,.022,.338,.056),h(e,Re,0,.446,-.003,.209,.119,.065),Qt(e,un,0,.506,-.031,[[-.143,0],[.143,0],[0,.117]],.067),Z(i,gt,[[-.643,.823,-.092],[0,1.135,-.077],[.643,.823,-.092]],.031,6,1)});_e(pi,"Canasto de mimbre","Quiero mandar este canasto que compr\xE9 en Chimbarongo.","\xBFPueden cuidar el asa del canasto? Est\xE1 tejida a mano.",i=>{let e=be(i,0,0,0);e.scale.z=.77,V(e,"#ad6134",[[0,0],[0,.734],[.773,1],[.775,.88],[.118,.671],[.111,0]],32,1);for(let t=0;t<6;t++){let n=.092+t*.113,s=.747+.336*n;V(e,t%2?"#e7a05b":"#f7bf6d",[[n-.054,s-.035],[n-.033,s+.008],[n+.023,s+.021],[n+.052,s-.012]],60,1,1,(r,o,a,c)=>[r*(1+.024*N(12*c+L*t)),o,a*(1+.024*N(12*c+L*t))])}Yt(12,(t,n)=>pt(e,ht,[t*.714,.04,n*.714],[t*1.013,.74,n*1.013],.037,.04,6)),Te(e,"#9b562c",.755,.971,.086),Te(e,"#f6c270",.771,.978,.06),Z(i,"#a56435",[[-.922,.71,0],[-.878,1.333,0],[-.573,1.733,0],[0,1.877,0],[.58,1.734,0],[.878,1.333,0],[.922,.71,0]],.074,10,4);for(let t=-3;t<=3;t++)pt(i,ht,[t*.068-.03,1.881-t*t*.002,0],[t*.068+.03,1.881-t*t*.002,0],.09)});_e(pi,"Coj\xEDn de rombos","\xBFPuedo mandar este coj\xEDn? Le hice la funda en el telar.","Si falta espacio en la caja, pueden apretar un poco el coj\xEDn.",i=>{let e=be(i,0,.885,0,-.112),t=new Xs(1,56,28),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s),a=n.getZ(s),c=l=>Math.sign(l)*Math.pow(Math.abs(l),.448);n.setXYZ(s,c(r)*(1.09+.207*o*o),c(o)*(.915+.219*r*r),c(a)*.398)}t.computeVertexNormals(),ze(e,t,"#067c80");for(let s of Fe){let r=be(e,0,0,0,0,s===1?0:L);for(let[o,a]of[[-.616,.25],[0,.414],[.616,.25]])for(let[c,l,u]of[[1,Qe,.299],[.73,"#d35831",.405],[.371,Re,.424]]){let f=a*c;Qt(r,l,o,0,u,[[-f,0],[0,f*1.39],[f,0],[0,-f*1.39]],c===1?.107:.019)}for(let o of Fe){let a=1.05*s,c=.884*o;ue(e,Re,a,c,0,.085),pt(e,Re,[a,c,0],[a+.173*s,c+.109*o,0],.03,.116),pt(e,"#e4772d",[a+.064*s,c+.042*o,0],[a+.102*s,c+.066*o,0],.077)}}});_e(pi,"Pala y escobilla","Mando esta palita con la escobilla para barrer la mesa del taller.","La escobilla va encajada en la pala. As\xED no se pierde.",i=>{let e=be(i,0,.644,-.09,-.24);Qt(e,"#38b7b1",0,0,-.05,[[-.758,-.66],[.758,-.66],[.564,.466],[-.564,.466]],.113),h(e,qe,0,-.62,.05,1.576,.126,.151,.034);for(let n of Fe)h(e,Tt,.65*n,-.045,.136,.069,1.116,.258,.034).rotation.z=n*.181;h(e,Tt,0,.407,.127,1.161,.134,.299,.054),h(e,Tt,0,.903,0,.281,.971,.164,.074),We(e,qe,0,1.238,.071,.063,.034);let t=be(i,.166,.642,.244,.535);for(let n=-4;n<=4;n++)pt(t,n%2?"#ecb457":"#ffc773",[.089*n,.088,0],[.122*n,-.425,0],.052,.079,8);h(t,ht,0,.154,0,1.031,.243,.268,.082),h(t,st,.36,.235,0,1.352,.17,.201,.074)});_e(pi,"Alfombra enrollada","Traigo una alfombra chica. La amarr\xE9 para que no se abra.","\xBFHay una caja larga para esta alfombra de lana?",i=>{let e=be(i,0,0,0,.327,-.42);e.rotation.x=L/2,oe(e,"#9d3e4a",0,0,0,.507,2.38);for(let t of Fe){for(let[n,s,r]of[[.46,.168,Qe],[.99,.204,"#df6d41"],[1.046,.049,Re],[.211,.058,"#ef7f4b"]])oe(e,r,0,t*n,0,.511+s*.079,s);for(let n of[.134,.243,.348,.467])Te(e,"#f09c6a",1.193*t,n,.034);oe(e,gt,0,1.191*t,0,.09,.036)}Yt(10,(t,n,s)=>h(e,Re,.509*t,0,.509*n,.133,.133,.027).rotation.set(0,s,.785,"YXZ"))});_e(pi,"Jabonera de cer\xE1mica","Hice esta jabonera en el taller y le puse un jab\xF3n de lavanda.","\xBFPueden envolver bien la jabonera? Me da miedo que se quiebre.",i=>{h(i,"#5396be",0,.097,0,1.885,.193,1.287,.096),h(i,"#91d2de",0,.212,0,1.987,.175,1.372,.085);for(let n=-3;n<=3;n++)h(i,"#4586aa",n*.244,.301,0,.088,.086,1.028,.042);let e=be(i,.012,.556,0,0,-.213);h(e,"#bca2dd",0,0,0,1.358,.454,.887,.217);let t=be(e,0,.232,0,0,0,-L/2);zi(t,0,0,0,.276,"#84569e",Qe,6);for(let n of Fe)ue(t,"#8f66ac",n*.388,0,0,.092,.044,.023)});_e(pi,"Perchero de pared","Este perchero va para una casa nueva. \xBFC\xF3mo lo embalamos?","Le puse cuatro ganchos al perchero para las llaves de la casa.",i=>{h(i,st,0,.66,0,2.503,.841,.241,.11),h(i,ht,0,.66,.118,2.393,.718,.068,.033);for(let e=0;e<4;e++){let t=(e-1.5)*.596;We(i,gt,t,.684,.17,.123,.061),Z(i,qe,[[t,.68,.196],[t,.287,.221],[t,.224,.475],[t,.401,.531]],.058),ue(i,[un,Re,Tt,As][e],t,.439,.538,.105)}for(let e of Fe){We(i,kt,e*1.105,.918,.149,.044);let t=be(i,e*.45,1.181,0,0,e>0?L:0);ue(t,e<0?Tt:"#ce6236",0,0,0,.273,.208,.139,14),ue(t,e<0?"#58b9bb":"#f09b58",-.101,-.041,-.115*e,.176,.091,.041).rotation.z=-.322,ue(t,qe,.139,.088,-.103*e,.03),Qt(t,Re,.23,.024,-.052,[[0,.081],[.15,0],[0,-.045]],.104),Qt(t,e<0?Tt:"#ce6236",-.158,0,-.046,[[0,-.11],[-.274,.139],[-.189,.173],[.04,.067]],.092)}});var mi="Herramientas";function Co(i,e,t,n,s,r=kt){We(i,r,e,t,n,s,.031,12),jt(i,dt,e,t,n+.02,1.42*s,.016).rotation.z=.738}_e(mi,"Huincha de medir","Me pidieron una huincha de cinco metros. \xBFMe mandan esta?","Esta huincha apareci\xF3 en mi taller y la quiero devolver.",i=>{h(i,qe,-.22,.69,0,1.496,1.39,.823,.321),h(i,Re,-.22,.746,.012,1.473,1.316,.849,.311),h(i,qe,-.15,.119,0,1.466,.227,.849,.091),h(i,qe,-.047,1.401,0,.534,.117,.489,.052),We(i,dt,-.22,.766,.416,.493,.127),We(i,qe,-.22,.766,.48,.42,.047),Be(i,Re,-.22,.766,.51,.335,.025);for(let e=-2;e<3;e++)jt(i,Qe,-.224+e*.081,.786,.502,.033,e%2?.126:.264);h(i,Re,.937,.16,0,.896,.056,.46,.024);for(let e=0;e<10;e++)h(i,gt,.583+e*.075,.192,.129,.023,.011,e%3?.105:.19);h(i,kt,1.354,.116,0,.078,.283,.501,.024),Z(i,dt,[[-.828,.22,0],[-1.268,.499,0],[-1.387,.234,0],[-.815,.178,0]],.041,8,4)});_e(mi,"Nivel de burbuja","Env\xEDo el nivel para que puedan instalar las repisas derechas.","\xBFLe ponen cart\xF3n a las puntas del nivel? Es de aluminio.",i=>{let e=be(i,0,0,0,.162);h(e,Re,0,0,0,2.731,.644,.399,.043);for(let t of Fe)h(e,qe,t*1.296,0,0,.217,.704,.457,.039),h(e,"#ed7020",0,t*.257,.201,2.341,.055,.024);for(let t of[-1,0,1]){let n=be(e,.824*t,0,.205,t===-1?L/2:t*L/4);t?We(n,dt,0,0,0,.249,.079):h(n,dt,0,0,0,.797,.378,.091,.044),h(n,"#b8da39",0,0,.054,t?.376:.664,.165,.085,.04);for(let r of Fe)jt(n,qe,.092*r,0,.098,.017,.156);ue(n,nr,0,0,.098,.071,.055,.016)}});_e(mi,"Rodillo para pintar","\xBFC\xF3mo hacemos para mandar este rodillo sin doblar el mango?","El rodillo tiene unas manchitas, pero todav\xEDa da para pintar otra pieza.",i=>{let e=be(i,0,0,0,-.19);pt(e,"#ebc28c",[-.737,1.927,0],[.737,1.927,0],.296,.296,28),pt(e,"#227a8b",[-.734,1.927,0],[.683,1.927,0],.303,.303,28);for(let t of Fe)pt(e,Qe,[t*.741,1.927,0],[t*.797,1.927,0],.233,.233,18);for(let t=-4;t<=4;t++)ue(e,"#70cabe",t*.136,1.95+w(t*4)*.08,.273,.086,.087+.1*Math.abs(w(t)),.039);Z(e,kt,[[-.747,1.927,0],[-.991,1.927,0],[-1.009,1.666,0],[-.936,1.396,0],[-.167,1.29,0],[0,1.143,0],[0,.713,0]],.053,8,3),V(e,qe,[[0,0],[0,.159],[.117,.19],[.608,.129],[.798,.17],[.905,.136],[.905,0]],18,2);for(let t of[.104,.731])Te(e,Re,t,.173,.036,18)});_e(mi,"Brocha ancha","Voy a mandar esta brocha para que terminen de pintar la reja.","La lav\xE9 con harto cuidado. \xBFPueden cubrirle las cerdas?",i=>{let e=be(i,0,0,0,-.334);V(e,"#b84638",[[0,0],[0,.139,.096],[.196,.181,.13],[.794,.143,.101],[1.107,.527,.159],[1.225,.523,.158],[1.225,0]],20,2,.471),We(e,gt,0,.208,.01,.074,.246),h(e,kt,0,1.337,0,1.076,.471,.348,.068);for(let t of[1.221,1.449])h(e,"#657f90",0,t,0,1.084,.027,.366,.011);for(let t of Fe)Co(e,.388*t,1.349,.181,.041);for(let t=-7;t<=7;t++){let n=.779+.042*N(t*5.125),s=.072*t;h(e,["#dab06e","#f6d58c","#f6bb67"][Math.abs(t%3)],s,1.564+n/2,0,.069,n,.259,.031);let r=1.983+.083*w(t);h(e,t%2?Tt:"#0a8d94",s,(r+1.564+n)*.5,.004,.07,1.564+n-r,.267,.031)}});_e(mi,"Caja de herramientas","Esta caja de herramientas va vac\xEDa, por si acaso.","Le cerr\xE9 los dos broches. \xBFLa podemos mandar as\xED?",i=>{h(i,"#c62e30",0,.428,0,2.131,.85,1.089,.1),h(i,qe,0,.836,0,2.176,.136,1.151,.048),h(i,"#f9563f",0,1.034,0,2.208,.357,1.174,.092);for(let e of Fe){h(i,dt,.697*e,.815,.588,.319,.428,.112,.048),h(i,kt,.697*e,.805,.652,.241,.264,.079,.025),h(i,qe,.697*e,.746,.693,.152,.06,.022),h(i,qe,.443*e,1.232,0,.291,.118,.343,.043);for(let t of[.263,.432,.601])h(i,"#982a2d",e*1.058,t,0,.055,.055,.824,.026)}Z(i,qe,[[-.453,1.243,0],[-.453,1.574,0],[-.26,1.638,0],[.273,1.638,0],[.453,1.574,0],[.453,1.243,0]],.096,9,3),h(i,Re,0,.47,.544,.633,.248,.058,.028);for(let e=-2;e<3;e++)jt(i,qe,e*.094,.467,.579,.043,.171).rotation.z=-.327});_e(mi,"Tarro de pintura","Quisiera mandar esta pintura al agua para terminar el mural.","Apret\xE9 bien la tapa del tarro. \xBFLo pueden dejar de pie?",i=>{let e="#5073ba";oe(i,kt,0,.831,0,.728,1.662),oe(i,"#fff5cd",0,.83,0,.739,1.387);for(let n of[.051,1.616])Te(i,"#647887",n,.723,.044);oe(i,e,0,1.667,0,.624,.027),Te(i,kt,1.675,.641,.042),oe(i,e,0,1.304,0,.75,.482),Yt(16,(n,s,r,o)=>{let a=be(i,.739*n,1.065,.739*s,0,r),c=.12+.064*(1+w(o*4));ue(a,e,0,-c,0,.094,c+.111,.027,9)});for(let n of Fe)pt(i,dt,[n*.698,1.31,0],[n*.818,1.31,0],.098);let t=be(i,0,1.307,0,0,0,-.538);Be(t,kt,0,0,0,.81,.028,28,L),h(t,dt,0,.802,0,.537,.129,.138,.064);for(let[n,s]of[[-.219,"#e64949"],[0,Re],[.221,e]])h(i,s,n,.474,.728,.187,.202,.046,.02).rotation.y=1.278*n});_e(mi,"Carrete de cordel","Traigo un carrete de cordel de yute para mandar por encomienda.","Amarr\xE9 la punta del cordel para que no se desenrolle en el viaje.",i=>{let e=be(i,0,.86,0,.393);oe(e,st,0,0,0,.344,1.825);for(let t of Fe)oe(e,yn,0,.852*t,0,.744,.144),oe(e,"#265844",0,.934*t,0,.282,.033),oe(e,qe,0,.955*t,0,.163,.03),Te(e,Re,t*.926,.591,.026,22);oe(e,"#b77738",0,0,0,.582,1.577);for(let t=-6;t<=6;t++)Te(e,t%2?"#da9e5a":"#e8ac61",t*.118,.591,.069,17);for(let t of[.314,-.498])Te(e,Qe,0,.669,.031,20).rotation.z=t;Z(e,ht,[[.132,.147,.641],[.448,-.096,.542],[.812,-.263,.415],[1.14,-.588,.128],[1.02,-.828,.08]],.058,7)});_e(mi,"Prensa de carpinter\xEDa","Ya termin\xE9 de encolar las sillas y quiero devolver esta prensa.","\xBFSe puede mandar esta prensa de taller? Es de fierro.",i=>{let e=be(i,0,0,0,.208),t="#24688d";Z(e,t,[[.449,1.397,0],[-.425,1.397,0],[-.634,1.217,0],[-.634,.314,0],[-.47,.154,0],[.43,.154,0]],.151,10,3),h(e,t,.46,.151,0,.384,.454,.392,.057),h(e,t,.461,1.42,0,.434,.288,.411,.047),h(e,dt,.462,1.252,0,.444,.108,.428,.038),oe(e,kt,.46,-.093,0,.082,1.425);for(let n=-5;n<6;n++){let s=.13*n-.062;(s<-.086||s>.383)&&oe(e,dt,.46,s,0,.087,.046,.098,10)}oe(e,dt,.46,.646,0,.117,.207,.236),oe(e,Re,.46,.764,0,.233,.089),oe(e,dt,.46,-.773,0,.142,.213),pt(e,kt,[-.041,-.761,0],[.926,-.761,0],.055);for(let n of[-.04,.922])ue(e,qe,n,-.761,0,.092)});_e(mi,"Cepillo de lavar","Compr\xE9 este cepillo de madera para sacar el barro de los zapatos.","\xBFMe ayudan a enviar este cepillito? Las cerdas son bien firmes.",i=>{h(i,ht,0,.521,0,2.054,.237,.95,.112),h(i,st,0,.401,0,1.944,.112,.891,.056),Z(i,yn,[[-.659,.632,0],[-.525,1.065,0],[.513,1.065,0],[.657,.632,0]],.133,12,4);for(let e=-6;e<=6;e++)for(let t=-2;t<=2;t++)pt(i,Math.abs(e)>4||Math.abs(t)>1?"#16787d":"#6ac4ae",[e*.139,.391,t*.156],[e*.147,.017,t*.174],.059,.071,6);for(let e of[-.692,.692])Co(i,e,.524,.47,.053)});_e(mi,"Sopapo","No encontraban un sopapo chico, as\xED que voy a mandar este.","Est\xE1 nuevo el sopapo. \xBFTienen una caja donde quepa el mango?",i=>{let e=be(i,0,0,0,-.258);V(e,"#bf382c",[[.453,0],[.366,.279],[.038,.591],[.033,.642],[.103,.673],[.151,.604],[.487,.447],[.627,.212],[.841,.187],[.839,0]],28),Te(e,"#932d2a",.124,.618,.046),oe(e,ht,0,1.705,0,.118,1.879),oe(e,"#9c2f23",0,.808,0,.216,.122),ue(e,"#ce8244",0,2.612,0,.134,.123,.134);for(let t of[2.253,2.36])Te(e,st,t,.117,.021)});_e(mi,"Escuadra de carpinter\xEDa","Me prestaron esta escuadra de taller y ahora la quiero devolver.","\xBFLe pueden poner un cart\xF3n a la escuadra para que no se doble?",i=>{let e=be(i,0,0,0,-.063);h(e,kt,.914,1.616,0,2.323,.528,.115,.046),h(e,qe,0,.923,0,.518,1.882,.326,.059),h(e,ht,0,.923,0,.371,1.743,.336,.045);for(let t of[.208,.942,1.69])Co(e,0,t,.174,.069);for(let t=0;t<24;t++){let n=t%4?.096:.218;jt(e,dt,.306+t*.073,1.849-n*.5,.065,.023,n)}We(e,dt,1.931,1.496,.054,.069,.033)});var gi="Oficios y manualidades",Cr=[un,"#ff8035",Re,ws,Tt,As,"#8048ab",ml];_e(gi,"Paleta de pintor","Quiero mandar esta paleta de madera para las clases de pintura.","La pintura de la paleta ya se sec\xF3. No les va a manchar la caja.",i=>{let e=be(i,0,0,0,-.17,0,-.119),t=new mn;t.moveTo(-.167,-.497),t.bezierCurveTo(-.577,-1.139,-1.305,-.489,-1.075,.178),t.bezierCurveTo(-.804,.885,.321,1.014,.971,.429),t.bezierCurveTo(1.546,-.042,1.021,-.87,.441,-.479),t.quadraticCurveTo(.032,-.233,-.167,-.497);let n=new Ji;n.absellipse(-.49,-.25,.187,.145,0,de,!0,-.473),t.holes.push(n),ze(e,new Ui(t,{depth:.126,bevelEnabled:!0,bevelSize:.029,bevelThickness:.025,bevelSegments:1,curveSegments:10}),ht),[[-.865,-.058],[-.672,.293],[-.312,.519],[.113,.588],[.533,.48],[.87,.262],[.959,-.091],[.31,.079]].forEach(([r,o],a)=>{ue(e,Cr[a],r,o,.172,.171,.127,.075,12).rotation.z=1.11*a,ue(e,Cr[a],r+.085,o+.074,.192,.094,.076,.044),ue(e,Qe,r-.064,o+.05,.227,.037,.018,.008,6)})});_e(gi,"Pinceles en tarro","\xBFSe pueden ir estos pinceles en el mismo tarro?","Van para un taller de acuarela. Ojal\xE1 no se doblen las puntas.",i=>{oe(i,"#ec8050",0,.574,0,.519,1.131,.551);for(let e of[.094,.222,.945,1.085])Te(i,e>.9?Qe:"#af573a",e,.519+e*.034,.027);oe(i,"#623b36",0,1.143,0,.507,.021);for(let e=0;e<7;e++){let t=(e-3)*.111,n=1.195+.171*N(2.137*e),s=e%3===1?.074:.051,r=be(i,t,.853,(e%2-.5)*.272,-t*1.13);oe(r,Cr[(2*e+1)%8],0,n/2,0,s,n,s*.86,10),oe(r,kt,0,n-.049,0,s,.269,s*1.202,10),e%3===1?(h(r,st,0,n+.207,0,.197,.268,.138,.05),h(r,Cr[e+1],0,n+.341,0,.205,.088,.148,.037)):Ye(r,e%2?st:gt,[[0,n+.073,0,s],[0,n+.181,0,s*1.441],[.04,n+.375,0,.003]],[0,0,1],9,3)}zi(i,0,.576,.541,.254,Qe,Re)});_e(gi,"Bastidor bordado","Termin\xE9 de bordar las flores y quiero enviarlas con el bastidor.","\xBFMe lo mandan tal cual? Me cost\xF3 dejar la tela bien estirada.",i=>{We(i,"#fff0cc",0,0,0,.869,.089,44),Be(i,st,0,0,0,.913,.071,44),Be(i,ht,0,0,.051,.882,.035,44);for(let e of Fe)h(i,Re,e*.126,.984,0,.105,.212,.143,.021);pt(i,kt,[-.251,1.034,0],[.235,1.034,0],.039),pt(i,dt,[.204,1.034,0],[.293,1.034,0],.065);for(let[e,t,n,s]of[[-.367,.126,un,.282],[.039,.411,ml,.271],[.389,.046,Re,.249]]){Z(i,yn,[[0,-.662,.058],[e*.5,-.154,.058],[e,t,.058]],.021,6),zi(i,e,t,.079,s,n,gt,7);for(let r of Fe)ue(i,ws,e*.5+r*.091,-.287+.191*e,.078,.046,.113,.025,7).rotation.z=-r*.92}Yt(30,(e,t,n)=>jt(i,"#cb7d4a",.769*e,.769*t,.05,.078,.021).rotation.z=-n)});_e(gi,"Carretes de hilo","Me pidieron estos tres colores para arreglar unas cortinas.","\xBFMe ayudan a mandar los hilos? Les asegur\xE9 las puntas con cinta.",i=>{for(let[e,t,n,s,r]of[[-.486,.744,-.137,0,"#d03a6b"],[.503,.642,-.151,0,"#269689"],[.006,.4,.631,1.571,"#f5ae30"]]){let o=be(i,e,t,n,s);o.scale.y=t<.55?.889:t/.7,oe(o,r,0,0,0,.356,1.17);for(let a of Fe)oe(o,st,0,a*.609,0,.441,.127),oe(o,ht,0,a*.662,0,.391,.051),oe(o,gt,0,.689*a,0,.111,.011);for(let a=-4;a<=4;a++)oe(o,r,0,a*.116,0,.375,.089,.366,16);for(let a of[.241,-.421])oe(o,r,0,0,0,.392,.086,.39,16).rotation.z=a}});_e(gi,"Ovillo de lana","Este ovillo es del color que les faltaba para terminar un chaleco.","Me sobr\xF3 lana del tejido y quiero enviarla para que la aprovechen.",i=>{let e=be(i,0,0,0,-.33,.177);ue(e,"#ac385d",0,0,0,.808,.808,.808,22);for(let t=0;t<4;t++){let n=be(e,0,0,0,[.285,1.288,2.407,-.611][t],[0,.602,.189,-.583][t]);for(let s=-2;s<=2;s++){let r=s*.139,o=.809+.019*t;Te(n,(s+t)%2?"#f67692":"#e15a80",r,Math.sqrt(o*o-r*r),.071,22)}}Z(i,"#e24470",[[.626,-.417,.491],[.8,-.838,.347],[1.21,-.88,.224],[1.365,-.837,.5],[1.137,-.891,.779]],.052,8,4);for(let t of Fe){let n=t*.413+.069;pt(i,ht,[.079*t,.169,-.193],[n,1.465,-.219],.038),ue(i,"#b86637",n,1.482,-.219,.091)}});_e(gi,"Telar de sobremesa","Quiero mandar este telar con el tejido a medio hacer.","Dej\xE9 las hebras puestas para que se pueda seguir tejiendo al tiro.",i=>{let e=be(i,0,0,0,0,0,-.124);for(let t of Fe){h(e,st,.744*t,0,0,.141,2.216,.156,.04),h(e,ht,0,t*.946,.046,1.791,.221,.221,.046);for(let n of Fe)Co(e,n*.741,t*.954,.154,.039)}for(let t=-7;t<8;t++){pt(e,Qe,[.085*t,-1.076,.108],[.085*t,1.071,.108],.017,.017,6);for(let n of Fe)We(e,gt,t*.085,.976*n,.168,.024,.04,8)}for(let t=0;t<14;t++){let n=-.786+.071*t,s=[qe,Tt,Tt,Qe,Re,un,un,"#a83439",un,un,Re,Qe,Tt,qe][t];pt(e,s,[-.657,n,.118],[.657,n,.118],.044,.044,7)}for(let t of[-.424,0,.424])Qt(e,Qe,t,-.319,.152,[[0,.194],[.181,0],[0,-.194],[-.181,0]],.022),We(e,qe,t,-.319,.176,.087,.011,4);h(e,ht,0,.438,.108,1.363,.102,.089,.043).rotation.z=-.131});_e(gi,"Estuche de acuarelas","\xBFSe puede mandar esta cajita de acuarelas con el pincel adentro?","Traigo colores para un curso de pintura. Son acuarelas en pastilla.",i=>{let e=be(i,0,0,0,0,0,-.493);h(e,"#155786",0,0,0,2.128,1.364,.218,.104),h(e,nr,0,0,.082,2.029,1.241,.133,.063);for(let t=0;t<12;t++){let n=(t%6-2.5)*.313,s=.368-Math.floor(t/6)*.384;We(e,kt,n,s,.153,.146,.048,16),We(e,Cr[t]||["#8b2340","#844835",qe,"#61c8e3"][t-8],n,s,.182,.128,.033,16)}h(e,"#c8d8e1",0,-.373,.149,1.864,.231,.053,.026),pt(e,ht,[-.845,-.368,.191],[.359,-.368,.191],.046,.052),pt(e,dt,[.313,-.369,.192],[.582,-.369,.192],.065,.065),Ye(e,gt,[[.547,-.369,.192,.06],[.69,-.369,.192,.071],[.871,-.356,.192,.008]])});_e(gi,"Timbre de goma","Tall\xE9 un timbre de flor para marcar unas bolsitas de papel.","\xBFMe pueden enviar este timbre? Ya lo limpi\xE9 para que no manche.",i=>{let e=be(i,0,0,0,.153,0,.431);h(e,st,0,.304,0,1.558,.32,1.158,.078),h(e,qe,0,.141,0,1.424,.121,1.014,.058),h(e,"#db5658",0,.052,0,1.37,.096,.962,.046),V(e,"#be432c",[[.436,0],[.437,.416],[.576,.389],[.773,.211],[1.071,.209],[1.441,.412],[1.619,.344],[1.722,0]],28),Te(e,Re,.571,.379,.027),Te(e,"#932d2a",1.456,.399,.028);let t=be(e,0,.001,0,0,0,L/2);zi(t,0,0,0,.418,"#8d354d","#8d354d",7),h(e,Qe,0,.31,.58,.441,.203,.044,.021),zi(e,0,.312,.605,.084,"#822c4f",Re,5)});_e(gi,"Costurero con cajones","Este costurero va con botones en el primer caj\xF3n.","\xBFPodemos sujetar los cajones con cinta para que no se salgan los botones?",i=>{h(i,"#74452f",0,.736,0,1.946,1.399,.992,.083);for(let e of[.107,1.406])h(i,ht,0,e,0,2.113,.163,1.123,.058);for(let e=0;e<3;e++)for(let t of Fe){let n=.452*t,s=.39+.382*e;h(i,[Tt,"#42a99d","#e29548"][e],n,s,.501,.857,.344,.23,.046),We(i,gt,n,s,.61,.112,.039),ue(i,Re,n,s,.665,.086,.086,.073)}Z(i,st,[[-.423,1.476,0],[-.365,1.781,0],[.365,1.781,0],[.423,1.476,0]],.081,9,3);for(let e of Fe)h(i,Re,e*.422,1.502,0,.252,.092,.252,.044)});_e(gi,"Torneta de alfarer\xEDa","\xBFMe reciben esta torneta? La usaba para pintar piezas de greda.","Va la torneta con una vasija de muestra. \xBFPueden separarlas con cart\xF3n?",i=>{oe(i,Tt,0,.113,0,.826,.226,.751),Te(i,qe,.047,.804,.038),oe(i,"#8aa5ad",0,.434,0,.209,.537,.291),oe(i,qe,0,.633,0,.456,.141,.528),oe(i,"#8b9eaa",0,.799,0,1.058,.214),oe(i,"#d0d7cf",0,.901,0,1.065,.056);for(let e of[.521,.746,.963])Te(i,"#8a9c9f",.933,e,.016);Yt(16,(e,t,n)=>h(i,dt,e*1.056,.791,t*1.056,.052,.113,.027).rotation.y=n),V(i,"#bf6338",[[.922,0],[.933,.275],[1.057,.301],[1.281,.464],[1.535,.397],[1.644,.316],[1.694,.351],[1.747,.334],[1.747,.282],[1.649,.243],[1.352,.36],[1.09,0]],24);for(let[e,t]of[[1.201,.421],[1.27,.453],[1.345,.46]])Te(i,"#e9985d",e,t,.031)});_e(gi,"Tapiz de macram\xE9","Hice este tapiz de macram\xE9 para colgarlo en una entrada.","\xBFMe ayudan a envolver el tapiz sin enredar los flecos?",i=>{let e="#eecf99";pt(i,st,[-1.032,1.58,0],[1.032,1.58,0],.071,.071,13),Z(i,ht,[[-.927,1.597,0],[0,2.204,0],[.927,1.597,0]],.031,6,1);for(let t=-5;t<=5;t++){let n=t*.147,s=.076*Math.abs(t),r=Be(i,Qe,n,1.576,0,.084,.026,10);r.rotation.y=L/2;for(let o of Fe)Z(i,e,[[n,1.576,.081*o],[n+o*.034,1.213,0],[n+o*.034,.649,0],[n+o*.034,s,0]],.027,6,1);for(let o=0;o<4;o++)ue(i,[ht,Tt,"#3aafa1",st][o],n,s+.435+.157*o,.036,.093,.106,.074,8);pt(i,e,[n,s+.098,0],[n,s-.158,0],.037,.071,8),oe(i,"#cc653c",n,s+.119,0,.056,.075,.056,9)}});var Po=[],gl=[];function sr(i){return(e,t,n,s)=>{Po.push({nombre:e,categoria:i,frases:[t,n]}),gl.push(s)}}function xl(i){let e=ye(null,Po[i].nombre);return gl[i](e),e}var ee=2106178,j=16773835,Je=16776433,ve=15748160,Le=16758313,xt=892822,Hn=9170892,zt=16745132,An=7487931,hn=1925307,rr=6014701,Ht=1202019,Bt=11424301,nt=15644269,wn=11978455,X=[-1,1];function H(i,e=0,t=0,n=0,s=0,r=0,o=0){let a=ye(i,"",e,t,n);return a.rotation.set(o,r,s),a}function Ze(i,e,t,n,s,r,o,a=r,c=20){return ze(i,new $i(a,r,o,c),e,t,n,s)}function Pe(i,e,t,n,s,r,o=.025,a=20){let c=Ze(i,e,t,n,s,r,o,r,a);return c.rotation.x=L/2,c}function Cn(i,e,t,n,s,r,o,a=24){let c=Be(i,e,t,n,s,r,o,a);return c.rotation.x=L/2,c}function Vt(i,e,t,n,s,r=s,o=10){let a=Ge(...t),c=Ge(...n),l=c.clone().sub(a),u=Ze(i,e,...a.lerp(c,.5).toArray(),s,l.length(),r,o);return u.quaternion.setFromUnitVectors(Ge(0,1,0),l.normalize()),u}function pe(i,e,t,n,s,r,o,a=0,c=.012){let l=h(i,e,t,n,s,r,o,c);return l.rotation.z=a,l}function Mt(i,e,t,n,s,r,o=.015,a=0){let c=new mn(r.map(([u,f])=>new he(u,f))),l=new Ui(c,{depth:o,bevelEnabled:a>0,bevelThickness:a,bevelSize:a,bevelSegments:1});return ze(i,l.translate(0,0,-o/2),e,t,n,s)}function _t(i,e,t,n,s,r,o=5,a=.48){return Mt(i,e,t,n,s,Array.from({length:2*o},(c,l)=>{let u=L*l/o,f=l%2?r*a:r;return[w(u)*f,N(u)*f]}),r*.15)}function Ro(i,e,t,n,s,r){return Mt(i,e,t,n,s,[[-1,.32],[-.88,.69],[-.56,.83],[-.28,.79],[0,.52],[.28,.79],[.56,.83],[.88,.69],[1,.32],[.94,.03],[.73,-.25],[0,-.91],[-.73,-.25],[-.94,.03]].map(([o,a])=>[r*o,r*a]),.12*r,.06*r)}function Pr(i,e,t,n,s,r,o=Le){for(let a=0;a<6;a++){let c=a*L/3;S(i,e,t+w(c)*r*.57,n+N(c)*r*.57,s,r*.31,r*.47,r*.17,8).rotation.z=-c}S(i,o,t,n,s+r*.12,r*.37,r*.37,r*.19,10)}function Mi(i,e,t,n,s,r=ee){for(let o of X)S(i,r,e*o,t,n,s,s*1.13,s*.7,10),S(i,Je,e*o-s*.2,t+s*.32,n+s*.61,s*.3,s*.3,s*.16,8)}function is(i,e,t,n,s,r=ee){Z(i,r,[[e-s,t,n],[e-s*.56,t-s*.51,n],[e,t-s*.66,n],[e+s*.56,t-s*.51,n],[e+s,t,n]],s*.17,6)}function bn(i,e,t,n,s,r,o=3,a=.022){for(let c=0;c<o;c++)pe(i,e,t,n-c*a*1.85,s,r*(c===o-1?.63:1),a)}var Si=sr("Libros y revistas");function Cs(i,e,t=1.03,n=1.4,s=.19,r=j){h(i,r,-.011,0,0,t-.047,n-.05,s-.04,.012);for(let c of X)h(i,e,0,0,c*(s-.021)/2,t,n,.028,.012);h(i,e,-t/2+.027,0,0,.081,n,s+.012,.034);for(let c of X)h(i,14993304,t/2-.035,0,c*s*.19,.004,n-.082,.005);let o=H(i,0,0,-s/2-.011,0,L),a=e===rr||e===16765261?ee:j;bn(o,a,0,n*.227,0,t*.623,5,.023),Pe(o,a,0,n*.33,0,.073,.014,14),_t(o,e,0,n*.33,.013,.051,4),pe(o,Je,t*.223,-n*.333,0,.289,.126);for(let c=0;c<11;c++)pe(o,ee,t*.223+.022*(c-5),-n*.333,.009,c%3?.009:.017,.084);return H(i,.022,0,s/2+.011)}Si("Pila de libros","Termin\xE9 los tres y ya me los est\xE1n pidiendo de vuelta. \xBFLos mandamos juntos?","Van en orden de lectura. El amarillo de arriba se lee primero.",i=>{let t=al(i).children[2],n=H(t,0,.0302,0,0,0,-L/2);Pe(n,ve,-.079,0,0,.054,.001),_t(n,j,-.079,0,.001,.035,4);for(let[s,r]of[.102,.116,.074].entries())pe(n,Ht,.054,.029-.021*s,.001,r,.011,0,.001);pe(n,Ht,.054,-.041,.001,.067,.005,0,.001)});Si("Manga del gato lunar","En Para el que lee por fin encontr\xE9 el tomo que faltaba. Va de regalo.","Este manga se abre por el otro lado. Ojo con doblar la sobrecubierta.",i=>{let e=Cs(i,2238793,.97,1.44,.215,Je);Pe(e,zt,.035,.011,.005,.392);for(let n of X)Mt(e,ee,0,0,.022,[[n*.032,.111],[n*.291,.295],[n*.262,-.04]]);S(e,ee,0,-.053,.034,.286,.226,.032,20);for(let n of X){S(e,Le,n*.106,-.02,.066,.061,.078,.012),S(e,ee,n*.106,-.021,.076,.026,.059,.009);for(let s=0;s<2;s++)pe(e,Je,.286*n,-.088-s*.042,.062,.17,.011,n*(.06-.23*s));_t(e,j,n*.329,.28,.025,.055,4)}Mt(e,zt,0,-.096,.068,[[-.033,0],[.033,0],[0,-.028]]);let t=H(e,0,-.4,.037,.104);pe(t,ve,-.006,0,0,.859,.191);for(let n=0;n<5;n++)pe(t,j,(n-2)*.133,0,.01,.081,.119,-.22);for(let n=0;n<2;n++)Be(e,Je,.308,.508+.057*n,.013,.032,.01,12);bn(e,Je,-.112,.561,.017,.489,2,.039),bn(e,zt,.005,-.593,.018,.383,2,.022)});Si("Revista de crucigramas","\xBFMe puede mandar los crucigramas con el l\xE1piz? Los compr\xE9 en Para el que lee.","Resolv\xED una sola pista en el bus. El resto del cuadernillo va en blanco.",i=>{let e=Cs(i,16765261,1.1,1.44,.085);pe(e,ve,0,.521,0,.944,.231),bn(e,Je,0,.567,.015,.743,2,.051),pe(e,Je,0,-.096,.005,.941,.943);for(let n=-4;n<=4;n++)pe(e,ee,n*.108,-.096,.021,.009,.87),pe(e,ee,0,-.096+n*.108,.022,.87,.009);for(let[n,s]of[[-3,3],[-2,3],[2,3],[-1,2],[1,2],[3,2],[-3,1],[0,1],[-1,-1],[-2,-2],[2,-2],[-2,0],[1,0],[2,0],[0,-3]])pe(e,ee,(n+(n<0?-.5:.5))*.108,-.096+(s+.5)*.108,.024,.108,.108);let t=H(e,.284,-.083,.074,-.294);Ze(t,xt,0,0,0,.052,1.07,.052,6),Ze(t,nt,0,-.594,0,.008,.125,.052,6),Ze(t,ee,0,-.658,0,0,.063,.024,6),Ze(t,wn,0,.542,0,.056,.107),Ze(t,zt,0,.633,0,.051,.08)});Si("Revista de surf","En la p\xE1gina diez sale una foto de Pichilemu que saqu\xE9 yo. \xBFMe la env\xEDa?","Consegu\xED la revista del campeonato. M\xE1ndemela sin enrollar, porfa.",i=>{let e=Cs(i,rr,1.1,1.44,.077);Pe(e,Le,-.171,.082,.004,.256),Mt(e,hn,0,0,.029,[[-.492,-.667],[.49,-.667],[.49,.23],[.32,.334],[.111,.314],[-.077,.188],[.082,.185],[.163,.04],[.069,-.123],[-.187,-.19],[-.492,-.082]]),Z(e,Je,[[-.49,-.094,.045],[-.214,-.194,.045],[.071,-.13,.045],[.164,.02,.045],[.087,.161,.045],[-.059,.191,.045]],.031),S(e,ve,-.114,-.192,.081,.078,.432,.023).rotation.z=-.7,pe(e,j,-.114,-.192,.106,.013,.668,-.7);for(let t=0;t<5;t++)pe(e,Je,(t-2)*.18,.495,.024,.138,.19,-.2);bn(e,Hn,.21,-.466,.051,.365,2,.041),pe(e,Je,-.333,-.556,.05,.209,.093);for(let t=0;t<9;t++)pe(e,ee,-.419+.02*t,-.556,.064,t%3?.009:.015,.074)});Si("Cuento desplegable","El castillo se levanta al abrir el cuento. \xBFLo cierra antes de embalarlo?","Este libro trae un reino entero de papel. \xBFLo puede poner arriba de todo?",i=>{for(let e of X){let t=H(i,.41*e,0,0,.083*e);h(t,An,0,0,0,.84,.059,1.03,.016),h(t,j,0,.061,.014,.794,.092,.976,.02),h(t,10017391,0,.113,-.088,.771,.022,.706);for(let n=0;n<2;n++)h(t,ee,0,.114,.363+.038*n,.46-n*.12,.009,.012)}for(let[e,t,n]of[[-.37,.51,.044],[.37,.51,.044],[0,.711,-.122]])Ze(i,16764032,e,t/2+.091,n,.126,t,.126,8),Ze(i,ve,e,t+.236,n,.177,.29,0,8),h(i,ee,e,t+.003,n+.124,.056,.102,.018,.007);h(i,16557906,0,.284,.106,.616,.348,.075);for(let e=0;e<5;e++)h(i,nt,(e-2)*.122,.475,.106,.064,.082,.081);h(i,Bt,0,.209,.152,.209,.192,.02),Pe(i,Bt,0,.301,.152,.105,.02),Vt(i,ee,[0,1.015,-.122],[0,1.228,-.122],.012),Mt(i,Le,0,1.214,-.122,[[0,0],[.246,-.064],[0,-.127]]);for(let e of X)for(let[t,n,s]of[[.65,-.243,.327],[.591,.136,.271]])Ze(i,Ht,e*t,s/2+.163,n,.105,s,0,8)});Si("Gu\xEDa de aves de Chile","Sali\xF3 la nueva gu\xEDa con el siete colores en la portada. Se la quiero mandar hoy.","Dej\xE9 anotado d\xF3nde vimos cada ave. \xBFPuede enviar el libro tal cual est\xE1?",i=>{let e=Cs(i,Ht,1.06,1.39,.239);Pe(e,j,0,-.031,0,.418),pe(e,Bt,-.012,-.242,.031,.828,.032,.176),pe(e,hn,-.152,-.072,.041,.464,.107,.58),S(e,Le,.011,-.009,.062,.226,.162,.026,18).rotation.z=.331,S(e,xt,-.056,.008,.098,.167,.094,.02).rotation.z=.433,Pe(e,ee,.139,.126,.076,.133),Mt(e,ve,.143,.215,.101,[[-.113,-.035],[-.066,.074],[.048,.065],[.099,.009]]),Pe(e,Je,.176,.145,.097,.038),Pe(e,ee,.179,.145,.119,.021),Mt(e,ee,.261,.116,.072,[[0,-.03],[0,.036],[.112,.007]]);for(let t of X)pe(e,ee,.021+t*.054,-.179,.069,.019,.114,-.2);bn(e,j,0,.55,.011,.677,2,.043),bn(e,Hn,0,-.521,.014,.464,2,.026);for(let t=0;t<3;t++)pe(i,Le,.54,.24-.18*t,0,.096,.127,0,.052)});Si("Recetario de pan amasado","Van las recetas de la familia pasadas en limpio. Hasta la de las dobladitas.","\xBFMe manda el recetario anillado? Tiene harina entre las hojas, eso s\xED.",i=>{let e=Cs(i,ve,1.18,1.26,.161);for(let t=0;t<7;t++)Be(i,ee,-.592,.494-.164*t,0,.115,.023,14).rotation.x=L/2;pe(e,j,.031,.004,.004,.819,1.064);for(let t of X)for(let n=0;n<2;n++)pe(e,ve,.031,(.456-.047*n)*t,.015,.653,.023);Pe(e,16761453,.032,-.076,.022,.275),S(e,Bt,.032,-.078,.044,.304,.178,.028,20).rotation.z=.48;for(let t=-1;t<=1;t++)pe(e,nt,.035+.094*t,-.066+.053*t,.074,.042,.178,.84);bn(e,Bt,.031,.322,.031,.511,2,.043)});Si("Diario con candado","El diario va cerrado y la llave ya la mand\xE9 por otro lado.","Este cuaderno tiene candado de verdad. \xBFSe puede ir en un sobre acolchado?",i=>{let e=Cs(i,11827691,.994,1.32,.235);h(i,zt,.466,0,.003,.154,.251,.278,.039),pe(e,8141978,.382,0,.051,.239,.218),Ro(e,zt,-.091,.033,.014,.272),Ro(e,j,-.091,.033,.055,.162),_t(e,Je,.274,.368,.017,.088,4),_t(e,Je,-.295,-.356,.021,.085,4),Be(e,ee,.333,.073,.121,.094,.025,18),h(e,Le,.333,-.053,.129,.275,.227,.117,.032),Pe(e,ee,.333,-.024,.191,.044),pe(e,ee,.333,-.079,.194,.043,.077),pe(e,zt,-.246,-.68,-.133,.103,.304,0,.013)});Si("\xC1lbum de l\xE1minas","Va el \xE1lbum completo. Me cost\xF3 un mont\xF3n dar con la \xFAltima l\xE1mina brillante.","\xBFLe puede poner una bolsita a las l\xE1minas repetidas? Van junto con el \xE1lbum.",i=>{let e=Cs(i,1679206,1.12,1.397,.128);for(let n of X)for(let s=-1;s<=1;s++){let r=H(e,n*.236,s*.375-.077,.029,0);pe(r,j,0,0,0,.398,.325),pe(r,[hn,Le,ve,An,xt,ee][(n===1?3:0)+s+1],0,.014,.014,.348,.247),S(r,[Bt,nt,16230002][s+1],0,.027,.041,.071,.084,.016,10),S(r,s<0?ee:7613739,.008,.089,.048,.075,.031,.021,10),S(r,Je,0,-.078,.04,.12,.039,.013,10),pe(r,ee,0,-.136,.019,.172,.015)}bn(e,Je,0,.583,.016,.739,2,.044);let t=H(e,.221,-.253,.103,-.284);pe(t,Le,0,0,0,.408,.513),pe(t,ee,0,0,.014,.363,.462),_t(t,Le,0,.041,.036,.162),pe(t,Je,0,-.151,.036,.189,.029)});Si("Mapa de senderos","Marqu\xE9 en el mapa la ruta que hicimos en el sur. Va doblado por los pliegues.","En Para el que lee ten\xEDan justo este mapa de la cordillera. \xBFMe lo despacha?",i=>{for(let e=0;e<4;e++){let t=H(i,(e-1.5)*.407,0,0,0,e%2?.456:-.456,-.12);h(t,j,0,0,0,.455,1.218,.027,.011),pe(t,11655568,0,0,.017,.447,1.117),Mt(t,rr,0,.3-.169*e,.029,[[-.223,.156],[.223,-.013],[.223,-.156],[-.223,.013]]);let n=[-.31,-.262,-.363,.163][e];for(let s=0;s<2;s++){let r=-.091+.171*s;Mt(t,Ht,r,n,.047,[[-.119,0],[0,.244],[.121,0]]),Mt(t,Je,r,n,.059,[[-.053,.139],[0,.244],[.052,.139]])}e===2&&(Pe(t,ve,.028,.16,.078,.13),Mt(t,ve,.028,.144,.078,[[-.12,-.031],[0,-.236],[.12,-.031]]),Pe(t,j,.028,.165,.099,.064)),bn(t,ee,0,-.443,.04,.226,2,.018)}});var Bi=sr("Regalos");function Of(i,e,t=0){i.updateMatrixWorld(),i.traverse(n=>{if(!n.isMesh)return;let s=n.geometry.applyMatrix4(n.matrixWorld),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=r.getZ(o),u=a/e,f=e+l+c*t;r.setXYZ(o,f*w(u),c,f*N(u))}s.computeVertexNormals(),s.applyMatrix4(n.matrixWorld.clone().invert())})}function ir(i,e,t,n,s,r){for(let o of X)Be(i,r,e,t+o*s*.85,n,s*(1-.052*o),s*.365,16)}Bi("Bebida de naranja","Traje esta lata del Ocho de enfrente. \xBFPuede ir con el resto del pedido?","Es la bebida de naranja que ya casi no se ve. Quiero mandarla sin abollones.",i=>{V(i,wn,[[-.711,.002],[-.711,.324],[-.688,.355],[-.604,.391],[.581,.391],[.651,.343],[.69,.341],[.69,0]],28,1),Ze(i,16740388,0,0,0,.397,1.191,.397,32);for(let n of X)Cn(i,15264751,0,.689*n,0,.337,.023,30);Ze(i,wn,0,.684,0,.314,.022),S(i,7438490,0,.694,.121,.104,.008,.103);let e=Cn(i,Je,0,.712,-.076,.08,.026,18);e.scale.y=1.54;let t=H(i);ir(t,0,.073,.027,.147,j);for(let n of X){S(t,Hn,n*.125,.41,.027,.111,.056,.022,10).rotation.z=n*.51;for(let s=0;s<3;s++)Pe(t,j,n*(.317+s%2*.07),-.19+s*.213,.026,.039-s*.007,.018,10)}for(let n=0;n<2;n++)ze(t,new _i(n?.28:.452,.041,.012,10,1,1),j,0,-.362-n*.076,.016);Of(t,.397)});Bi("Jugo de manzana","\xBFMe despacha este juguito del Ocho? La bombilla viene pegada al costado.","Va una cajita de jugo de manzana de regalo. Revise que no se aplaste, porfa.",i=>{h(i,9688394,0,-.154,0,.855,1.053,.723,.039);let e=H(i,0,-.141,-.37,0,L);pe(e,j,0,0,0,.57,.664),bn(e,Ht,0,.23,.009,.401,4,.027),ir(e,0,-.128,.014,.077,Ht);let t=Mt(i,j,0,.356,0,[[-.362,0],[.362,0],[.035,.267],[-.035,.267]],.84,.012);t.rotation.y=L/2,h(i,Ht,0,.648,0,.852,.136,.072,.019),pe(i,Ht,0,-.152,.364,.717,.837);for(let n of X)S(i,ve,.088*n,-.193,.389,.159,.208,.033).rotation.z=-.14*n;pe(i,Bt,.005,.028,.403,.041,.178,-.252),S(i,Hn,.136,.075,.393,.11,.054,.03).rotation.z=.47,S(i,j,-.133,-.111,.422,.026,.053,.017,10).rotation.z=-.52,bn(i,Je,0,-.467,.394,.406,2,.023),ir(i,-.251,.134,.389,.047,j),h(i,j,.429,-.145,.027,.041,.842,.169,.018),Z(i,Je,[[.461,-.527,-.016],[.461,.196,-.016],[.461,.242,.064],[.461,-.071,.064]],.029)});Bi("T\xE9 con perlas de tapioca","La tapa viene sellada de f\xE1brica. Es el t\xE9 con perlas que venden en Ocho.","Ped\xED el t\xE9 de taro sin hielo para el viaje. \xBFPuede salir en el pr\xF3ximo reparto?",i=>{Ze(i,13475818,0,-.113,0,.33,1.05,.453,28),Cn(i,16767727,0,-.609,0,.334,.025);for(let n=0;n<18;n++){let s=-.522+.059*(n%3)+.025*N(n*5),r=n*de/18,o=.342+.107*(s+.51);S(i,5254476,o*w(r),s,o*N(r),.057,.062,.052,9)}Ze(i,16176123,0,.372,0,.453,.1,.463),S(i,16773843,0,.383,0,.443,.275,.443,20);for(let n=0;n<12;n++)S(i,Je,.339*w(de*n/12),.498,.339*N(de*n/12),.108,.091,.108,9);Cn(i,An,0,.418,0,.479,.038);let e=H(i,.083,.726,0,-.264);Ze(e,ve,0,0,0,.076,.692),Ze(e,ee,0,.347,0,.055,.006);for(let n=0;n<2;n++)Ze(e,j,0,.16+.091*n,0,.078,.048);let t=H(i,0,-.035,.389,0,0,.112);Pe(t,An,0,0,.007,.237,.076),ir(t,0,.005,.047,.082,j)});Bi("Helado de chocolate","Al frente, en Ocho, vend\xEDan este helado con almendras. \xBFHacen env\xEDos en fr\xEDo?","Es un helado de palito para regalar. Ojal\xE1 llegue antes de que quede puro palo.",i=>{h(i,nt,0,-.612,0,.159,.777,.097,.043),h(i,j,0,.164,0,.765,1.205,.37,.161),h(i,7222312,0,.346,0,.792,.891,.397,.173);for(let e of X)for(let t=-2;t<=2;t++){let n=.214+.113*N(t*2.64);h(i,7222312,.139*t,.049-n*.26,.128*e,.14,n+.182,.132,.059)}for(let e=0;e<13;e++){let t=.237*w(e*2.45),n=.063+e*.048;S(i,e%2?nt:14259545,t,n,.191,.034,.068,.029,8).rotation.z=e*1.91}pe(i,Bt,0,-.803,.054,.053,.018)});Bi("Cucurucho de frutilla","\xBFAlcanzo a mandar un helado del Ocho en el reparto de ahora?","Es para celebrar. Eleg\xED el cono de frutilla porque viene con una cereza.",i=>{Ze(i,14388547,0,-.338,0,.046,.961,.377,20);for(let e=0;e<10;e++)for(let t of X){let n=Array.from({length:10},(s,r)=>{let o=r/9,a=de*e/10+o*t*1.67,c=.081+o*.283;return[c*w(a),-.716+o*.827,c*N(a)]});Z(i,nt,n,.012,5,1)}Cn(i,nt,0,.144,0,.359,.035),S(i,zt,0,.342,0,.441,.376,.441,20);for(let e=0;e<10;e++)S(i,zt,.338*w(e*de/10),.213,.338*N(e*de/10),.113,.116,.113,10);for(let e=0;e<14;e++){let t=e*2.4,n=.29+e%4*.237,s=H(i,.437*N(n)*w(t),.34+.376*w(n),.437*N(n)*N(t),e*2.78,t,-n);h(s,[j,xt,ve,An][e%4],0,0,0,.088,.022,.032,.01)}S(i,ve,.025,.757,0,.122,.114,.122),Z(i,Ht,[[.018,.829,.006],[.063,.944,.01],[.154,1,.015]],.018)});Bi("Helado familiar","Traigo un pote de helado de l\xFAcuma. \xBFTienen caja t\xE9rmica para el env\xEDo?","En Ocho encontr\xE9 el formato familiar. Con que llegue para el postre me basta.",i=>{V(i,16759360,[[-.391,0],[-.391,.526,.426],[-.353,.554,.452],[.338,.675,.54],[.339,.004]],32,1,.65),V(i,8271171,[[.249,.67,.541],[.259,.721,.578],[.389,.723,.578],[.421,.673,.543],[.423,0]],32,1,.65),h(i,j,0,.425,0,.871,.018,.618,.009);let e=H(i,0,.443,0,0,0,-L/2);ir(e,0,.012,0,.092,Bt);let t=H(i,0,-.022,.5,0,0,.138);S(t,8271171,0,0,.011,.444,.235,.054,20),ir(t,-.163,.002,.064,.078,j),bn(t,j,.124,.04,.068,.27,2,.045);for(let n of X)S(i,Ht,n*.478,.121,.456,.091,.047,.023,10).rotation.z=.61*n});Bi("Spinner de tres puntas","Compr\xE9 este spinner en Dopamine Maxxing. \xBFMe lo envuelve para regalo?","El rodamiento gira como un minuto entero. Va con los tres contrapesos puestos.",i=>{for(let e=0;e<3;e++){let t=H(i,0,0,0,e*de/3);h(t,An,0,.24,0,.427,.475,.171,.084),Pe(t,An,0,.525,0,.301,.174,28);for(let n of X)Pe(t,ee,0,.525,.084*n,.224,.045),Be(t,wn,0,.525,.106*n,.185,.027,19),Pe(t,Hn,0,.525,.11*n,.122,.024),Pe(t,xt,0,.525,.122*n,.073,.016)}Pe(i,An,0,0,0,.326,.181);for(let e of X)Pe(i,ee,0,0,.094*e,.248,.048),Pe(i,Le,0,0,.13*e,.206,.057),_t(i,j,0,0,.166*e,.129,4)});Bi("Squishy de nube","\xBFMe manda la nubecita de Dopamine Maxxing? La apret\xE9 todo el camino hasta ac\xE1.","El squishy se infla de nuevo en un ratito. Puede ir en una cajita chica.",i=>{for(let e=0;e<4;e++){let t=Be(i,[15423876,Le,Hn,5746412][e],0,.162,-.058,.572-e*.099,.061,19,L);t.scale.y=1.03}h(i,16772862,0,-.126,0,1.304,.565,.561,.254);for(let e of X)S(i,Je,e*.515,-.096,.026,.299,.297,.307,15),S(i,Je,e*.262,.048,.051,.313,.34,.313,15),S(i,zt,e*.337,-.136,.34,.094,.049,.031,12);S(i,Je,0,-.11,.098,.504,.328,.312,19),Mi(i,.185,-.056,.388,.049),is(i,0,-.109,.413,.074),_t(i,Le,-.582,.122,.315,.135)});Bi("Teclado fidget","Son puras teclas para hacer clic. Me lo recomendaron en Dopamine Maxxing.","\xBFSe puede enviar este llavero de teclas? No lleva pilas ni cables.",i=>{let e=H(i,0,0,0,-.125,0,-.352);h(e,An,0,0,0,1.406,.906,.297,.109),h(e,ee,0,0,.127,1.287,.799,.122,.059);for(let t=0;t<6;t++){let n=H(e,(t%3-1)*.409,(t<3?.5:-.5)*.39,.191),s=H(n,0,0,0,0,0,L/2);if(V(s,[zt,Le,Hn,rr,11965167,j][t],[[0,.18],[.116,.154],[.133,.139],[.136,.001]],16,1,.34),t===0)Ro(n,j,0,0,.14,.09);else if(t===4)_t(n,Je,0,0,.141,.094,4);else{let r=H(n,0,0,.148,[-1,0,-1,1,0,2][t]*L/2);for(let o of X)pe(r,ee,o*.041,.015,.001,.038,.13,o*.772)}}Be(e,wn,.72,.236,0,.102,.028,15).rotation.x=L/2,Be(e,wn,.923,.308,.017,.187,.031,23)});var Mn=sr("Calzado y ropa");function Ir(i,e,t=.334){return X.map(n=>H(i,n*t,0,n*.102,0,e+n*.106))}function ns(i,e,t,n,s=.268,r=.61,o=0){return V(i,e,[[t,.003,.003,o],[t,s*.92,r*.965,o],[t+.024,s,r,o],[t+n-.019,s,r,o],[t+n,s*.953,r*.976,o],[t+n,.003,.003,o]],20,1,.766)}function _l(i,e,t,n,s,r,o,a=.168){for(let c=0;c<t;c++){let l=n+c*o,u=s-c*r;Z(i,e,[[-a,l-.078,u],[-a*.61,l-.009,u],[0,l+.013,u],[a*.63,l-.015,u],[a,l-.075,u]],.019,7,2);for(let f of X)S(i,ee,f*a,l-.076,u,.031,.031,.028,8)}}Mn("Zapatillas de lona","Me quedaron chicas estas zapatillas. \xBFLas puedo mandar de vuelta en la misma caja?","Son las zapatillas del baile del s\xE1bado. Ojal\xE1 lleguen antes del ensayo.",i=>{for(let e of Ir(i,-.759)){ns(e,j,-.149,.153),V(e,ee,[[-.091,.269,.614],[-.062,.269,.614]],20,1,.76),V(e,ve,[[-.019,.247,.579],[.089,.244,.568],[.171,.22,.481,-.063],[.301,.222,.351,-.209],[.407,.215,.276,-.265],[.435,.171,.218,-.272],[.382,.156,.181,-.272]],20,2,.761),S(e,ee,0,.391,-.269,.174,.029,.218),S(e,j,0,.067,.431,.233,.122,.176,16),h(e,ve,0,.273,.056,.304,.372,.083,.039).rotation.x=-.642,_l(e,Je,4,.208,.289,.081,.054);for(let t of X){let n=H(e,t*.225,.217,-.277,0,t*L/2);Pe(n,j,0,0,0,.108,.025),_t(n,hn,0,0,.019,.079)}}});Mn("Botas de agua","Dicen que all\xE1 llueve a c\xE1ntaros. Quiero mandar estas botas de agua hoy.","A las botas amarillas ya les saqu\xE9 todo el barro. \xBFMe las recibe as\xED?",i=>{for(let e of Ir(i,-.723,.36)){ns(e,Ht,-.111,.128);for(let t=0;t<6;t++)h(e,ee,0,-.123,(t-2.5)*.181,.432-.042*Ft(t-2.5),.053,.117,.016);V(e,Le,[[0,.247,.568],[.137,.248,.557],[.218,.237,.473,-.075],[.314,.234,.324,-.217],[.469,.229,.284,-.248],[.811,.264,.314,-.221],[1.036,.287,.322,-.21],[1.052,.238,.281,-.21],[.983,.224,.277,-.21]],20,2,.826),S(e,6765356,0,.996,-.21,.248,.032,.297);for(let t of[.856,.928,1.03]){let n=.276+(t-.847)*.122;V(e,t>1?Ht:j,[[t-.027,n,.325,-.216],[t+.021,n+.007,.333,-.216]],20,1,.826)}for(let t of X){let n=H(e,t*.247,.635,-.203,0,t*L/2);Pr(n,Je,0,0,.005,.123,ve)}}});Mn("Chalas de playa","Estas chalas quedaron en la caba\xF1a. \xBFMe ayuda a devolverlas por encomienda?","Creo que ya les saqu\xE9 toda la arena a las chalas. Van las dos en esa bolsa.",i=>{for(let e of Ir(H(i,0,0,0,0,0,.58),-.22,.344)){ns(e,1265275,-.096,.112,.294),ns(e,Hn,-.043,.092,.298);for(let t=0;t<4;t++){let n=-.441+t*.138;h(e,xt,0,.051,n,.337+t*.034,.015,.039,.006).rotation.y=-.171}for(let t of X)Z(e,ve,[[t*.257,.014,-.113],[t*.235,.133,.014],[t*.119,.183,.217],[0,.145,.317],[0,.045,.321]],.045,9);Pr(H(e,0,.22,.249,0,0,-1.034),j,0,0,0,.109,Le)}});Mn("Pantuflas de conejo","Tej\xED estas pantuflas para un cumplea\xF1os. \xBFSe puede mandar el par en una bolsita?","Les rellen\xE9 las orejas con algod\xF3n para que no se doblen en el viaje.",i=>{for(let e of Ir(i,.038,.352)){ns(e,14117020,-.128,.143,.298),S(e,zt,0,.067,-.051,.306,.138,.539,16),S(e,10041707,0,.16,-.274,.186,.058,.268),S(e,16761815,0,.189,.274,.311,.257,.364,18);for(let t of X){let n=H(e,t*.105,.462,.213,-t*.16,.009,-.39);S(n,16761815,0,0,0,.081,.236,.082),S(n,zt,0,.031,.056,.049,.148,.035,10)}Mi(e,.103,.266,.596,.027),S(e,ve,0,.224,.641,.046,.034,.02,9);for(let t of X)is(e,t*.036,.185,.637,.036)}});Mn("Botines de cuero","Les cambi\xE9 la suela a los botines. Ahora falta puro mandarlos de vuelta.","Van dos botines caf\xE9. Les puse papel adentro para que conserven la forma.",i=>{for(let e of Ir(i,-.882,.319)){h(e,ee,0,-.164,-.346,.41,.181,.386,.041),ns(e,4793649,-.129,.136),ns(e,nt,-.034,.062,.261),V(e,Bt,[[.014,.246,.581],[.111,.241,.583],[.184,.239,.465,-.093],[.271,.224,.34,-.182],[.399,.204,.284,-.234],[.613,.216,.241,-.273],[.65,.168,.189,-.277],[.618,.154,.183,-.277]],20,2,.72),S(e,5188652,0,.615,-.268,.17,.025,.197),h(e,6960944,0,.648,-.499,.089,.194,.046,.022);for(let t of X){let n=H(e,t*.197,.388,-.267,.012,t*L/2);h(n,6304818,0,.021,0,.238,.407,.037,.018);for(let s=0;s<5;s++)pe(n,4597047,(s-2)*.039,.016,.02,.012,.341);Z(n,nt,[[-.139,.215,0],[-.126,-.163,.01],[0,-.191,.019],[.126,-.166,.01],[.132,.21,0]],.009,5)}Z(e,6829357,[[-.211,.106,.347],[-.149,.178,.337],[0,.198,.314],[.149,.176,.337],[.21,.11,.345]],.012)}});Mn("Gorro con pomp\xF3n","Me sobr\xF3 lana y le hice un pomp\xF3n grandote al gorro. \xBFLo mandamos hoy?","Ya empez\xF3 a helar en el sur. Quiero hacer llegar este gorrito luego.",i=>{V(i,13780822,[[-.512,.002],[-.5,.56,.492],[-.313,.584,.519],[.015,.552,.51],[.253,.463,.43],[.407,.294,.266],[.49,.001]],28,2);for(let e=0;e<18;e++){let t=e*de/18;Z(i,15751766,[[.573*w(t),-.263,.515*N(t)],[.551*w(t),.019,.507*N(t)],[.451*w(t),.253,.421*N(t)],[.275*w(t),.414,.25*N(t)],[0,.477,0]],.019,6)}V(i,10101831,[[-.494,.532,.443],[-.526,.587,.519],[-.481,.624,.565],[-.232,.634,.565],[-.203,.543,.469]],28,2);for(let e of[-.445,-.266])V(i,j,[[e-.017,.632,.568],[e+.018,.635,.569]],28,1);h(i,nt,0,-.351,.565,.208,.191,.036,.016),_t(i,8530234,0,-.351,.591,.073,4),S(i,j,0,.571,0,.217,.233,.217,13);for(let e=0;e<9;e++){let t=2.4*e,n=(e-4)*.045,s=kn(.031-n*n*.85);S(i,Je,s*w(t),.561+n,s*N(t),.093,.099,.093,9)}});Mn("Jockey bordado","Pill\xE9 el jockey perdido en el auto. \xBFHay alguna caja que le cuide la visera?","Le bord\xE9 una estrella al jockey. Va de regalo para el paseo del curso.",i=>{V(i,hn,[[-.264,.579,.588],[-.108,.593,.604],[.147,.547,.57],[.328,.441,.427],[.462,.276,.24],[.508,0]],28,2),S(i,ee,0,-.259,0,.58,.043,.586,21),S(i,ve,0,-.224,.68,.517,.061,.427,22).rotation.x=.1,S(i,ve,0,.495,0,.091,.061,.092);for(let t=0;t<6;t++){let n=de*(t+.5)/6;Z(i,5016550,[[.585*w(n),-.214,.59*N(n)],[.564*w(n),.101,.584*N(n)],[.437*w(n),.34,.419*N(n)],[.238*w(n),.471,.202*N(n)],[0,.506,0]],.009,5);let s=H(i,.475*w(n+.525),.286,.472*N(n+.525),0,n+.525,-.54);Pe(s,ee,0,0,.008,.034,.019,10)}let e=H(i,0,.074,.581,0,0,-.232);Pe(e,j,0,0,0,.184,.061),_t(e,ve,0,0,.039,.15)});Mn("Sombrero de paja","Se qued\xF3 este sombrero despu\xE9s de la vendimia. \xBFLo podemos mandar sin aplastarlo?","Va un sombrero tejido a mano. El ala es bien ancha, como para capear el sol.",i=>{V(i,14984783,[[-.132,.01],[-.091,.637,.584],[-.051,.874,.818],[-.004,.878,.822],[.023,.635,.589],[.032,.489,.456],[.377,.42,.382],[.446,.324,.292],[.435,.211,.19],[.362,.01]],32,2,1,(t,n,s)=>[t,n+.139*t*t,s]);for(let t=0;t<4;t++){let n=.552+.082*t;V(i,16767109,[[.034-t*.004,n-.012,(n-.012)*.935],[.035-t*.004,n+.012,(n+.012)*.937]],32,1,1,(s,r,o)=>[s,r+.138*s*s,o])}V(i,12336180,[[.052,.506,.473],[.19,.481,.433]],26,1);let e=H(i,.257,.144,.382,0,.57);for(let t of X)S(e,ve,t*.104,0,0,.121,.092,.064).rotation.z=.284*t;S(e,Le,0,0,.05,.069,.069,.052)});Mn("Bufanda a rayas","\xBFPuede ir esta bufanda en sobre? La hice larga para darle dos vueltas.","El paquete lleva una bufanda tejida. Alcanc\xE9 a ponerle los flecos anoche.",i=>{for(let e of X){let t=H(i,e*.189,-.146,e>0?.112:-.066,.234*e),n=e>0?1.13:.873;h(t,Ht,0,.491-n/2,0,.412,n,.154,.061);for(let s=0;s<4;s++)h(t,[Le,j,xt,Hn][s],0,.596-n+.085*s,0,.414,.052,.159,.021);for(let s=-3;s<=3;s++){let r=s*.055,o=.516-n;Z(t,s%2?xt:Ht,[[r,o,0],[r,o-.067,.009],[r+.037*w(s),o-.181+.016*N(s),0]],.022,6),S(t,xt,r,o-.095,0,.029,.041,.025,8)}}for(let e=0;e<2;e++){let t=H(i,0,.37+e*.152,.014,-.117+.202*e);Cn(t,e?xt:Ht,0,0,0,.397,.146).scale.y=.83,Cn(t,e?Hn:Le,0,.017,0,.509,.026).scale.y=.91}});Mn("Mitones de lana","\xBFMe recibe estos mitones? Los un\xED con una tira de lana para que no se pierdan.","Tej\xED el par para el viaje a la nieve. Van a juego con la bufanda que ya mand\xE9.",i=>{for(let e of X){let t=H(i,.378*e,0,0,-.223*e);S(t,9520562,0,.076,0,.267,.411,.171,18),S(t,9520562,-.236*e,-.024,.013,.112,.231,.104).rotation.z=.417*e,h(t,7550338,0,-.319,0,.441,.264,.304,.086);for(let n of[-.278,-.361])h(t,zt,0,n,0,.45,.039,.315,.018);Ro(t,j,0,.104,.166,.147)}Z(i,An,[[-.321,-.385,-.058],[-.208,-.529,-.101],[.135,-.592,-.102],[.275,-.425,-.049]],.018)});function vl(i,e,t,n){V(i,e,[[-.669,.001],[-.65,.432,.165],[-.552,.473,.202],[-.183,.452,.186],[.332,.467,.188],[.48,.391,.176],[.551,.183,.127],[.524,.094,.089]],24,2,.56),h(i,n,0,-.614,0,.922,.132,.411,.052);for(let s of X){Ye(i,t,[[s*.328,.327,0,.145,.166],[s*.447,.306,0,.161,.181],[s*.555,.109,-.018,.144,.167],[s*.589,-.147,.01,.14,.144],[s*.641,-.437,.06,.122,.126],[s*.641,-.449,.061,.001]],[0,0,1],14,3);let r=H(i,s*.637,-.431,.066,s*.12);h(r,n,0,0,0,.25,.166,.287,.046)}}Mn("Poler\xF3n con capucha","Mand\xE9 a estampar un poler\xF3n para la gira. \xBFMe lo puede enviar doblado?","Se qued\xF3 el poler\xF3n en el camar\xEDn. Revis\xE9 el bolsillo y est\xE1 vac\xEDo.",i=>{vl(i,xt,xt,Ht),S(i,xt,0,.507,-.063,.376,.343,.224,18),S(i,Ht,0,.614,.039,.29,.203,.114,16),Z(i,Hn,[[-.114,.427,.178],[-.325,.609,.081],[-.215,.754,.084],[0,.81,.075],[.215,.754,.084],[.325,.609,.081],[.116,.427,.178]],.044,8,3);for(let e of X)Z(i,j,[[e*.114,.427,.169],[e*.121,.287,.204],[e*.141,.158,.212]],.014),h(i,Le,e*.141,.15,.212,.036,.062,.034,.009);Mt(i,1277818,0,-.348,.196,[[-.315,-.144],[.315,-.144],[.293,-.029],[.224,.137],[-.224,.137],[-.293,-.029]],.027,.017);for(let e of X)pe(i,Hn,.266*e,-.298,.23,.026,.212,.444*e);_t(i,Le,0,.01,.214,.138,6,.65)});Mn("Jeans doblados","No le acert\xE9 a la talla del pantal\xF3n. Va para cambio, con la etiqueta puesta.","Estos jeans ya tienen la basta lista. \xBFLos puede mandar de vuelta a la tienda?",i=>{let e=H(i,0,0,0,0,0,-.405);for(let n of X)h(e,n>0?4550573:2375032,0,n*.027,n*.097,1.092,1.248,.262,.086);h(e,hn,0,.542,.128,1.13,.201,.247,.043);for(let n of[.483,.607])pe(e,nt,0,n,.255,1.041,.016);for(let n=-1;n<=1;n++)h(e,5537463,.422*n,.541,.261,.069,.226,.056,.018);h(e,Bt,.217,.544,.269,.264,.146,.026,.012),bn(e,nt,.217,.567,.291,.151,2,.024);let t=H(e,-.068,-.045,.236,-.075);Mt(t,hn,0,0,.006,[[-.325,.314],[.325,.314],[.289,-.171],[0,-.298],[-.289,-.171]],.028,.008),Z(t,nt,[[-.299,.295,.034],[-.262,-.149,.034],[0,-.26,.034],[.262,-.149,.034],[.299,.295,.034]],.012,5,1);for(let n of X)Pe(t,nt,.265*n,.239,.044,.026,.019,9),pe(t,nt,n*.125,.034,.041,.259,.018,.328*n),pe(e,nt,n*.475,-.057,.232,.013,1.006);h(e,ee,0,-.506,-.039,1.099,.168,.456,.052),pe(e,Le,0,-.501,.192,1.016,.018)});Mn("Chaqueta universitaria","Juntamos plata para mandar la chaqueta del curso. \xBFCu\xE1nto sale el env\xEDo?","Las insignias van cosidas a mano. \xBFPuede ir la chaqueta con los broches cerrados?",i=>{vl(i,9905217,j,7805760),S(i,4462384,0,.524,0,.19,.034,.128);let e=Cn(i,7805760,0,.527,0,.221,.071);e.scale.y=.663;let t=Cn(i,j,0,.556,0,.273,.016);t.scale.y=.714,h(i,11349575,0,-.071,.176,.085,1.121,.057,.024);for(let s=0;s<6;s++)Pe(i,j,0,.394-.191*s,.216,.034,.026,12);for(let s of X){pe(i,j,.294*s,-.339,.199,.059,.316,.43*s);for(let r of[-.464,-.4])h(i,j,s*.637,r,.071,.256,.024,.292,.011).rotation.z=s*.12;for(let r of[-.639,-.588])pe(i,j,.231*s,r,.207,.397,.019)}let n=H(i,.241,.211,.188);Mt(n,j,0,0,0,[[-.137,.123],[.137,.123],[.118,-.055],[0,-.157],[-.118,-.055]],.032),_t(n,ve,0,0,.027,.101)});Mn("Vestido floreado","Termin\xE9 de coser el vestido para la fiesta. \xBFLo manda con el lazo hacia arriba?","El vestido de flores va de regalo. Le guard\xE9 un bot\xF3n de repuesto en el doblez.",i=>{V(i,3694524,[[-.683,0],[-.666,.653,.283],[-.542,.591,.263],[-.21,.418,.211],[.104,.269,.155],[.305,.348,.178],[.481,.361,.16],[.55,.284,.13],[.552,0]],30,2,.798,(t,n,s,r)=>[t,n,s+.036*Math.max(-n,0)*N(r*10)]);for(let t of X){S(i,3694524,.369*t,.409,0,.18,.162,.146,16),S(i,j,.174*t,.511,.127,.168,.102,.051).rotation.z=.448*t,S(i,15090519,.124*t,.058,.163,.127,.088,.077).rotation.z=.313*t;for(let n=0;n<3;n++){let s=-.135-.175*n,r=t*(.142+.211*(n%2));Pr(i,n%2?zt:j,r,s,[.186,.19,.266][n],.082)}Pr(i,j,t*.191,.286,.171,.061)}h(i,ve,0,.066,0,.622,.113,.325,.053),S(i,Le,0,.064,.214,.071),S(i,ee,0,.551,0,.141,.023,.095),V(i,j,[[-.625,.675,.308],[-.593,.653,.299]],30,1,.798,(t,n,s,r)=>[t,n,s+.036*-n*N(r*10)])});Mn("Calcetines a rayas","Esta vez s\xED encontr\xE9 los dos calcetines. \xBFMe los despacha en el mismo sobre?","Van unos calcetines de lana para el fr\xEDo. Hice el tal\xF3n doble para que duren.",i=>{for(let e of X){let t=H(i,e*.302,e*.024,-e*.071,-.066*e,-.891);Ye(t,j,[[0,.671,0,.184,.164],[0,.08,0,.181,.159],[0,-.188,.012,.183,.165],[0,-.272,.241,.169,.161],[0,-.309,.571,.149,.159],[0,-.311,.704,.002]],[1,0,0],16,3);for(let n=0;n<6;n++){let s=.607-.121*n;V(t,[hn,hn,ve,Le,xt,hn][n],[[s-.044,.167,.197],[s+.054,.168,.191]],16,1)}Ze(t,ee,0,.661,0,.164,.012).scale.z=1.142,S(t,ve,0,-.218,-.043,.181,.184,.164),S(t,ve,0,-.31,.61,.165,.149,.176)}});Mn("Jardinera de mezclilla","\xBFPuede mandar esta jardinera? Le cos\xED una flor en el bolsillo.","Ya arregl\xE9 los tirantes de la jardinera. \xBFAlcanzar\xE1 a llegar para el acto?",i=>{h(i,3372193,0,.027,0,.923,.47,.381,.132),h(i,3372193,0,.344,.017,.635,.532,.327,.08);for(let t of X){let n=H(i,.258*t,-.387,0,.115*t);h(n,3372193,0,0,0,.442,.811,.389,.09),h(n,7978965,0,-.31,0,.47,.184,.427,.074),pe(n,j,0,-.31,.214,.348,.013),h(i,4232127,t*.177,.588,0,.127,.521,.259,.04).rotation.z=-.348*t,Pe(i,Le,.208*t,.528,.194,.052),pe(i,nt,.306*t,.065,.202,.171,.019,.57*t)}h(i,4298427,0,.307,.187,.331,.256,.069,.031),Pr(i,j,0,.312,.227,.081),h(i,2708865,0,-.026,0,.941,.099,.397,.034);for(let t of X)pe(i,nt,.219*t,-.027,.203,.062,.127)});var Rn=sr("Juguetes y peluches");function yl(i,e,t,n,s){for(let r of X)S(i,16741267,r*e,t,n,s,s*.55,s*.36,10)}Rn("Osito de peluche","Este osito me acompa\xF1\xF3 hartos a\xF1os. Ahora le toca viajar a una casa nueva.","El oso lleva un lazo que hice con una cinta de regalo. \xBFLo puede cuidar?",i=>{S(i,12416066,0,-.193,0,.383,.438,.339,18),S(i,16766105,0,-.213,.245,.253,.296,.127,14),S(i,12416066,0,.344,0,.484,.408,.384,20);for(let n of X)S(i,12416066,.359*n,.634,0,.183,.185,.147),S(i,16766105,.365*n,.646,.091,.119,.115,.06,12),S(i,12416066,.359*n,-.174,.042,.151,.306,.162).rotation.z=.476*n,S(i,12416066,.29*n,-.478,.228,.204,.206,.241),S(i,16766105,.29*n,-.482,.427,.13,.124,.051,12),S(i,ve,.099*n,-.01,.339,.136,.097,.076,12).rotation.z=.266*n;S(i,11742009,0,-.003,.382,.063),Mi(i,.183,.399,.353,.047),S(i,16766105,0,.266,.365,.18,.138,.112),S(i,5254439,0,.316,.473,.071,.052,.034,12);for(let n of X)is(i,.044*n,.259,.473,.043);for(let n=0;n<3;n++)pe(i,Bt,0,-.163-n*.063,.377,.046,.011,.24)});Rn("Ajolote de peluche","Lo tej\xED mirando una foto de un ajolote. \xBFMe lo env\xEDa con las aletitas hacia arriba?","Este monito rosado es para una sorpresa. Se puede achicar un poco para que quepa.",i=>{S(i,16754877,0,-.185,-.181,.372,.263,.527,18),Ye(i,16754877,[[0,-.214,-.422,.271,.177],[.36,-.17,-.638,.193,.129],[.557,-.057,-.788,.157,.095],[.627,.262,-.84,.002]],[0,1,0],12),S(i,16754877,0,.133,.144,.568,.383,.428,22),S(i,16768223,0,-.167,.205,.24,.201,.189);for(let n of X){for(let s=-1;s<=1;s++){let r=H(i,n*(.583-.039*Ft(s)),.167+s*.182,.067,n*s*.718);S(r,15092088,0,0,0,.221,.081,.094,12),S(r,zt,.07*n,.018,.055,.117,.041,.051,9)}for(let s of[-.415,.107])S(i,16754877,.322*n,-.332,s,.129,.189,.157,12).rotation.z=.532*n}Mi(i,.232,.174,.533,.049),yl(i,.312,.093,.487,.064),is(i,0,.113,.573,.102)});Rn("Dinosaurio de felpa","Va un dinosaurio de cuello largo. La cola se puede doblar para cerrar la caja.","Este dinosaurio verde es el \xFAltimo que me quedaba por entregar esta semana.",i=>{let e=H(i,0,0,0,0,-.948);S(e,4501115,0,-.237,0,.337,.318,.531,19),S(e,12709e3,0,-.307,.147,.284,.268,.407,16),Ye(e,4501115,[[0,-.291,-.276,.283],[0,-.378,-.656,.147],[0,-.3,-.916,.068],[0,-.126,-1.06,.002]],[1,0,0],13),Ye(e,4501115,[[0,-.243,.341,.264],[0,.057,.404,.194],[0,.327,.385,.153],[0,.539,.391,.176]],[1,0,0],13);for(let n=0;n<5;n++){let[s,r]=[[.443,.19],[.241,.172],[.029,.079],[.041,-.162],[-.073,-.379]][n],o=H(e,0,s,r,0,0,-1.486+n*.464);S(o,Le,0,0,0,.069,.131,.125,10)}for(let n of X)for(let s of[-.237,.249])S(e,4501115,n*.207,-.482,s,.134,.209,.148),S(e,12709e3,n*.207,-.621,s,.103,.081,.132,10);let t=H(e,0,.533,.483,0,.283);S(t,6735748,0,0,0,.286,.241,.326,18),S(t,13364357,0,-.048,.194,.265,.148,.211,16),Mi(t,.152,.088,.253,.042);for(let n of X)S(t,Ht,.084*n,.016,.37,.022,.017,.015,9);is(t,0,-.075,.403,.079)});sr("Hogar y decoraci\xF3n")("Zorrito de cer\xE1mica","Este zorrito va a una exposici\xF3n. \xBFMe ayuda a protegerle las orejas?","Pint\xE9 la cola del zorro a mano. \xBFLe puede poner algo blando alrededor?",i=>{V(i,Ht,[[-.773,.001],[-.77,.501,.407],[-.744,.537,.449],[-.656,.537,.449],[-.626,.49,.401],[-.625,0]],32,1),V(i,Le,[[-.725,.541,.454],[-.698,.541,.454]],32,1),Ye(i,15291684,[[.027,-.449,-.203,.117],[.284,-.517,-.198,.16],[.474,-.406,-.162,.165],[.527,-.181,-.096,.132],[.502,-.066,-.068,.083]],[0,0,1],14,3),Ye(i,16772550,[[.524,-.208,-.102,.114],[.526,-.151,-.08,.134],[.506,-.011,-.01,.102],[.448,.133,.087,.003]],[0,0,1],14,3);let r=H(i,-.059,0,0);V(r,15291684,[[-.634,.169,.174],[-.566,.309,.284],[-.366,.309,.279],[-.128,.213,.226],[.07,.206,.197],[.11,.082,.07]],22,2),S(r,16772550,0,-.223,.179,.184,.292,.105,16);for(let a of X)S(r,10762273,.237*a,-.475,-.016,.147,.17,.186,14),S(r,15291684,.144*a,-.343,.179,.087,.282,.101,14).rotation.z=-.107*a,S(r,4596791,.113*a,-.577,.24,.1,.071,.113,12);let o=H(r,0,.313,0,.081,-.071);for(let a of X){let c=H(o,.279*a,.255,-.043,-.257*a);V(c,15291684,[[-.151,.166,.139],[.032,.173,.112],[.214,.084,.073],[.314,.009,.008]],16,2),V(c,4596791,[[.183,.107,.084],[.297,.051,.043],[.342,.007,.006]],16,2),Mt(c,16772550,0,.001,.098,[[-.099,-.021],[0,.188],[.099,-.021]],.019,.019).rotation.x=-.239}V(o,15291684,[[-.295,0],[-.263,.198,.197],[-.136,.397,.308],[-.013,.47,.337],[.164,.38,.282],[.276,.227,.162],[.306,0]],26,3);for(let a of X){let c=H(o,a*.19,-.124,.209,.398*a,-.031*a);S(c,16772550,0,0,0,.23,.116,.119,16),S(o,16772550,a*.184,.133,.263,.042,.022,.026,10).rotation.z=-.32*a}S(o,16772550,0,-.135,.296,.139,.107,.14,15),Mi(o,.157,.023,.319,.049,4596791),S(o,4596791,0,-.094,.424,.069,.052,.051,13),S(o,Je,-.021,-.073,.466,.016,.011,.008,8);for(let a of X)is(o,.043*a,-.148,.422,.042,4596791);_t(r,Le,0,-.211,.291,.072,4,.384)});Rn("Llama de lana","La compr\xE9 en una feria en el norte. Quiero enviar esta llamita con su mantita.","Es una llama de lana natural. \xBFLe cabe una dedicatoria dentro del paquete?",i=>{let e=H(i,0,0,0,0,-.832);S(e,j,0,-.172,-.062,.298,.302,.518,18),S(e,j,0,.14,.308,.183,.441,.186,17),S(e,Je,0,-.016,-.558,.092,.16,.099,12).rotation.x=-.516;for(let n of X){for(let r of[-.327,.216])Ze(e,j,n*.161,-.454,r,.087,.447,.118,12),S(e,6963251,n*.161,-.666,r,.087,.069,.103,10);let s=H(e,.294*n,-.091,-.094,0,n*L/2);h(s,ve,0,0,0,.439,.378,.082,.04);for(let r of[-.102,.097])pe(s,Le,0,r,.042,.402,.042);pe(s,xt,0,0,.052,.133,.133,L/4);for(let r=-2;r<=2;r++)S(s,r%2?xt:Le,.085*r,-.188,0,.041,.064,.044,8)}h(e,ve,0,.041,-.094,.625,.202,.438,.089);let t=H(e,0,.483,.326,0,.506);S(t,j,0,0,0,.268,.243,.243,18);for(let n of X){let s=H(t,.149*n,.225,0,-.254*n);S(s,j,0,0,0,.072,.162,.092,11),S(s,zt,0,.032,.057,.04,.091,.032,9)}S(t,nt,0,-.056,.202,.142,.105,.094,12),Mi(t,.136,.029,.199,.033),S(t,Bt,0,-.03,.287,.046,.033,.021,9);for(let n=-1;n<=1;n++)S(t,Je,n*.108,.166,.122,.088,.099,.091,9)});Rn("Pulpito reversible","\xBFPuede dejar el pulpo por el lado feliz para cuando abran la encomienda?","Es reversible. Por dentro trae otra carita, pero as\xED se ve m\xE1s simp\xE1tico.",i=>{for(let e=0;e<8;e++){let t=de*e/8+.391,n=H(i,.43*w(t),-.208,.43*N(t),0,t,.112);S(n,7490760,0,-.056,0,.194,.127,.283,13),S(n,12163583,0,.009,0,.202,.142,.269,13)}S(i,12163583,0,.046,0,.534,.509,.519,21),Mi(i,.212,.086,.471,.056),is(i,0,.049,.524,.099),yl(i,.279,.005,.439,.073),_t(H(i,-.287,.319,.348,0,-.579,-.537),Le,0,0,0,.093)});function Io(i,e,t,n,s,r=ee){for(let o of X){let a=H(i,o*e,t,n,0,o*L/2);Pe(a,r,0,0,0,s,s*.675,18),Pe(a,j,0,0,s*.334,s*.633,s*.127,16),Pe(a,ve,0,0,s*.429,s*.298,s*.134,12)}}Rn("Avi\xF3n biplano de madera","El avi\xF3n lo tallamos en el taller del barrio. \xBFPuede viajar con la h\xE9lice puesta?","Las dos alas del avioncito est\xE1n reci\xE9n pintadas. P\xF3ngale papel entre medio, porfa.",i=>{let e=H(i,0,0,0,0,-.856),t=H(e,0,0,0,0,0,L/2);V(t,ve,[[-.873,.01],[-.774,.065],[-.371,.124],[.112,.207],[.473,.188],[.548,.121],[.548,.001]],18,2),S(e,ee,0,.161,.028,.116,.06,.153);for(let s of[-.128,.293]){h(e,Le,0,s,.148,1.839,.079,.394,.039);for(let r of X)h(e,ve,.731*r,s,.148,.083,.084,.406,.037)}for(let s of X){for(let r of[.026,.277])Vt(e,nt,[s*.59,-.112,r],[s*.649,.277,r],.027);Vt(e,ee,[s*.091,-.091,.116],[s*.207,-.343,.192],.023)}Io(e,.214,-.321,.194,.137),Pe(e,ee,0,.001,.513,.184,.169),Pe(e,wn,0,0,.605,.104,.087);let n=H(e,0,0,.664,-.713);for(let s of X)S(n,nt,0,s*.215,0,.073,.249,.035,12);S(e,ve,0,0,.684,.093),S(e,Le,0,.104,-.666,.041,.234,.146,12).rotation.x=-.37,h(e,Le,0,.01,-.646,.672,.062,.204,.031)});Rn("Locomotora de juguete","Ya envi\xE9 los vagones la semana pasada. Hoy le toca a la locomotora.","El trencito es de madera. \xBFMe despacha la m\xE1quina con todas sus ruedas?",i=>{let e=H(i,0,0,0,0,-.741);h(e,ve,0,-.251,0,.622,.136,1.349,.047),Pe(e,xt,0,.027,.196,.259,.785,24),Pe(e,Le,0,.027,.591,.261,.041),Pe(e,ee,0,.027,.614,.213,.036),Pe(e,ve,0,.027,.638,.133,.061),Pe(e,j,0,.027,.68,.071,.055),h(e,hn,0,.138,-.391,.584,.661,.516,.047);for(let t of X)h(e,j,.293*t,.236,-.393,.026,.303,.317,.012),h(e,ee,.308*t,.236,-.393,.024,.245,.244,.012),Vt(e,nt,[t*.339,-.399,-.354],[t*.339,-.401,.416],.037);h(e,Le,0,.476,-.38,.737,.108,.652,.042),Ze(e,3555673,0,.404,.411,.079,.355,.156),Ze(e,ve,0,.574,.411,.184,.094),Ze(e,ee,0,.625,.411,.127,.011),S(e,Le,0,.278,.058,.11,.113,.11);for(let t=-1;t<=1;t++)Io(e,.304,-.39,.402*t,.18)});Rn("Cami\xF3n tolva","Este camioncito ya dio mil vueltas por el patio. Lo quiero mandar de regalo.","La tolva se levanta de verdad. \xBFMe la deja abajo para cerrar la caja?",i=>{let e=H(i,0,0,0,0,-.681);h(e,ee,0,-.166,.014,.617,.151,1.353,.043),h(e,Le,0,.069,.448,.664,.601,.471,.074),h(e,3766685,0,.163,.67,.556,.231,.047,.021),pe(e,rr,.129,.173,.694,.039,.179,-.385);for(let t of X){h(e,3766685,.327*t,.172,.459,.025,.242,.312,.012),h(e,j,t*.241,-.076,.69,.114,.087,.045,.021);let n=H(e,.359*t,.185,-.278,0,t*L/2);h(n,ve,0,0,0,.925,.438,.068,.024);for(let s=-1;s<=1;s++)pe(n,16747063,.264*s,0,.046,.069,.337,-.27*t,.036)}h(e,ve,0,.006,-.28,.688,.073,.918,.018);for(let t of[-.716,.15])h(e,ve,0,.191,t,.7,.433,.072,.019);h(e,Le,0,.377,.446,.714,.069,.549,.034),h(e,wn,0,-.193,.689,.764,.116,.142,.036),h(e,ee,0,-.075,.689,.291,.081,.046,.017);for(let t of[-.489,-.087,.468])Io(e,.335,-.272,t,.186)});Rn("Robot a cuerda","Le di una vuelta a la cuerda y cruz\xF3 toda la mesa. \xBFLo podemos mandar quietito?","Este robot es de colecci\xF3n. Me preocupa la antenita durante el viaje.",i=>{h(i,6798282,0,.326,0,.784,.523,.423,.067),h(i,ee,0,.341,.201,.661,.346,.063,.03),Mi(i,.148,.371,.232,.066,Le);for(let e=-2;e<=2;e++)pe(i,j,e*.053,.251,.236,.031,.066);Ze(i,ee,0,.694,0,.024,.248),S(i,ve,0,.831,0,.084),h(i,2193819,0,-.136,0,.56,.444,.389,.061),h(i,j,0,-.119,.188,.383,.257,.083,.038);for(let e=-1;e<=1;e++)Pe(i,[ve,Le,xt][e+1],.107*e,-.074,.239,.039);bn(i,ee,0,-.169,.241,.182,2,.017);for(let e of X){h(i,ve,.408*e,.32,0,.094,.215,.197,.04);for(let t=0;t<4;t++)Ze(i,t%2?wn:ee,.373*e,-.056*t,0,t%2?.082:.077,.061),Ze(i,t%2?wn:ee,.155*e,-.341-.065*t,0,t%2?.091:.086,.066);Be(i,ve,.376*e,-.32,0,.103,.044,15,L*1.483).rotation.z=-L*.238,h(i,ve,e*.159,-.584,.064,.273,.152,.393,.056)}Vt(i,wn,[0,-.201,-.179],[0,-.201,-.393],.031);for(let e of X)Be(i,nt,.073*e,-.201,-.39,.071,.026,12)});Rn("Patito de goma","Este patito chilla si uno lo aprieta. Por si acaso suena en el camino.","Traigo un pato amarillo de regalo para la hora del ba\xF1o. \xBFPuede ir en sobre?",i=>{let e=H(i,0,0,0,0,-.712),t=16764194;S(e,t,0,-.149,-.063,.473,.369,.614,21),S(e,t,0,.289,.202,.404,.404,.41,21),S(e,t,0,.014,-.548,.211,.11,.26,13).rotation.x=.541;for(let n of X){S(e,16755234,n*.395,-.117,-.128,.124,.184,.338,14).rotation.x=.17;let s=H(e,n*.225,.342,.522,0,.573*n);S(s,ee,0,0,0,.064,.071,.038,12),S(s,Je,-.012,.021,.031,.019,.019,.012,9)}S(e,14566435,0,.184,.633,.197,.066,.184,15),S(e,16741915,0,.232,.636,.212,.071,.197,15);for(let n of X)S(e,Bt,.071*n,.291,.666,.018,.011,.026,8)});Rn("Caballito balanc\xEDn","Restaur\xE9 este caballito para que lo sigan usando. \xBFLo puede mandar bien afirmado?","El caballito es de madera liviana. Lo \xFAnico largo son los patines de abajo.",i=>{let e=H(i,0,0,0,0,-.832);for(let t of X){let n=H(e,t*.186,-.454,0,0,t*L/2);Z(n,Bt,[[-.866,.173,0],[-.684,.066,0],[0,-.044,0],[.684,.066,0],[.866,.173,0]],.055,9,4);for(let s of X)Vt(e,nt,[.187*t,-.449,.41*s],[.137*t,-.024,.291*s],.068,.081);for(let s of X)S(n,Bt,.866*s,.173,0,.057)}S(e,nt,0,.02,0,.23,.206,.549,17),h(e,ve,0,.171,.019,.462,.139,.446,.068),Ye(e,nt,[[0,.043,.304,.122],[0,.21,.369,.153],[0,.487,.459,.149]],[1,0,0],13),S(e,nt,0,.501,.559,.162,.168,.274,17).rotation.x=.299;for(let t of X)S(e,nt,t*.087,.657,.484,.047,.098,.067,11).rotation.x=.388,S(e,ee,t*.155,.546,.568,.024,.028,.032,9),Vt(e,xt,[0,.389,.411],[t*.303,.389,.411],.029),S(e,ve,t*.312,.389,.411,.055),_t(H(e,.239*t,.151,0,0,t*L/2),j,0,0,0,.064);for(let t=0;t<5;t++)S(e,8733482,0,.314+t*.062,.224+t*.029,.105,.084,.107,10);Ye(e,8733482,[[0,.096,-.418,.078],[0,.137,-.587,.092],[0,-.029,-.72,.101],[0,-.157,-.717,.003]],[1,0,0],10)});Rn("Torre de argollas","Cont\xE9 dos veces las argollas antes de salir. Van las cinco m\xE1s la base.","Esta torre es para aprender los colores. \xBFPuede envolverla ya armada?",i=>{V(i,nt,[[-.67,.003],[-.656,.49],[-.573,.581],[-.476,.522],[-.471,.002]],26,2),Ze(i,Bt,0,.111,0,.096,1.198);for(let e=0;e<5;e++){let t=.449-e*.057,n=e*.211-.378,s=Cn(i,[hn,xt,7716149,Le,ve][e],0,n,0,t,.118);s.scale.z=.917}S(i,j,0,.689,0,.188,.19,.189),Mi(i,.067,.721,.167,.028),is(i,0,.671,.192,.046);for(let e of X)S(i,nt,.149*e,.827,0,.066,.071,.069,10)});Rn("Cohete de juguete","\xBFLe hacemos un viaje de prueba al cohete? Esta vez por tierra, eso s\xED.","El cohete va para una maqueta del sistema solar. Cu\xEDdele la puntita, porfa.",i=>{V(i,j,[[-.462,.175],[-.274,.273],[.108,.312],[.438,.207],[.52,.092]],26,3),V(i,ve,[[.392,.229],[.441,.218],[.673,.09],[.776,.006]],24,2),Cn(i,Le,0,.402,0,.228,.019);for(let e=0;e<3;e++){let t=H(i,0,0,0,0,-.096-e*de/3);Mt(t,ve,0,0,0,[[.151,-.133],[.294,-.078],[.451,-.301],[.47,-.574],[.392,-.574],[.194,-.391]],.079,.022)}Ze(i,hn,0,-.487,0,.222,.129,.164),Ze(i,Le,0,-.632,0,0,.237,.164),Pe(i,Le,0,.133,.307,.174,.056,24),Pe(i,ee,0,.133,.343,.132,.028,22),Pe(i,rr,0,.133,.366,.107,.025,22),S(i,Je,-.031,.164,.379,.023,.041,.012,10).rotation.z=-.46;for(let e of X)Pe(i,ve,e*.086,-.126,.307,.031,.016,12)});Rn("Cubos del abecedario","\xBFMe env\xEDa estos cubitos? Son las tres primeras letras que aprendimos en casa.","Quiero mandar los bloques de madera del jard\xEDn infantil. Son tres piezas sueltas.",i=>{for(let e=0;e<3;e++){let t=H(i,[0,-.351,.351][e],e?-.314:.371,0,0,[-.143,.076,-.095][e]),n=[ve,hn,xt][e];h(t,nt,0,0,0,.683,.683,.683,.063);for(let r=0;r<4;r++){let o=H(t,0,0,0,0,r*L/2);if(h(o,n,0,0,.337,.597,.597,.022,.011),r===1)_t(o,j,0,0,.359,.212);else if(r>1)Pe(o,j,0,0,.352,.161,.019,16);else if(e===0){for(let a of X)pe(o,j,.084*a,0,.357,.081,.424,.374*a);pe(o,j,0,-.066,.358,.176,.066)}else if(e===1){pe(o,j,-.121,0,.368,.087,.424);for(let a of X){let c=Be(o,j,.043,.088*a,.37,.088,.036,12,L);c.rotation.z=-L/2}for(let a=-1;a<=1;a++)pe(o,j,-.036,a*.176,.368,.159,.069)}else Be(o,j,0,0,.359,.166,.046,19,1.571*L).rotation.z=.214*L}let s=H(t,0,.342,0,0,0,-L/2);_t(s,n,0,0,0,.183,4)}});Rn("Velero en miniatura","El velero tiene una base para que no se vuelque. \xBFLo puede mandar con ella?","Lo hice a escala con madera de balsa. Ojal\xE1 llegue con las velas bien estiradas.",i=>{h(i,Bt,0,-.512,0,1.083,.09,.44,.039);for(let e of X)h(i,nt,.322*e,-.411,0,.084,.165,.234,.029);V(i,hn,[[-.391,.01],[-.354,.515,.17],[-.274,.646,.221],[-.081,.808,.279],[-.055,.75,.233],[-.053,0]],24,1,.65),V(i,j,[[-.19,.723,.26],[-.138,.777,.281]],24,1,.648),Ze(i,Bt,.049,.399,0,.021,1.052,.021,10),Mt(i,j,0,0,0,[[-.617,.034],[.003,.034],[.003,.776]],.031),Mt(i,Le,0,0,0,[[.098,.064],[.566,.064],[.098,.667]],.03),Mt(i,ve,0,0,0,[[-.236,.856],[.04,.784],[.04,.91]],.021),_t(i,ve,-.19,.236,.023,.121),Vt(i,Bt,[-.666,.019,.02],[.611,.019,.02],.021);for(let e=-2;e<=2;e++)Pe(i,Le,e*.204,-.234,.242-.01*e*e,.026,.047,10)});var Pn=sr("Deportes");function zf(i){let e=[],t=(1+kn(5))/2;for(let o of X)for(let a of X)e.push(Ge(0,o,a*t),Ge(o,a*t,0),Ge(a*t,0,o));let n=[],s=[];e.forEach((o,a)=>{let c=o.clone().normalize(),l=Ge(1,.2,.3).cross(c).normalize(),u=c.clone().cross(l),f=e.filter(m=>Math.abs(m.distanceTo(o)-2)<1e-4),d=m=>Math.atan2(m.dot(u),m.dot(l));f.sort((m,g)=>d(m)-d(g));let p=f.map(m=>o.clone().lerp(m,1/3));for(let m=0;m<5;m++){if(e.indexOf(f[m])>a){let _=[p[m],o.clone().lerp(f[m],.6666666666666666)];Z(i,6648715,Array.from({length:6},(x,b)=>_[0].clone().lerp(_[1],b/5).setLength(.547).toArray()),.008,5,1)}let g=4;for(let _=0;_<=g;_++){let x=n.length/3;for(let b=0;b<=_;b++){let T=p[m].clone().lerp(p[(m+1)%5],b/(_||1));n.push(...o.clone().lerp(T,_/g).setLength(.556).toArray());let M=x+b;_<g&&s.push(M,M+_+1,M+_+2),b<_&&_<g&&s.push(M,M+_+2,M+1)}}}});let r=new Zt;r.setAttribute("position",new ot(n,3)),r.setAttribute("normal",new ot(n.map(o=>o/.556),3)),r.setIndex(s),ze(i,r,ee)}Pn("Pelota de f\xFAtbol","Esta es la pelota de la final. Quedamos en mand\xE1rsela al equipo que gan\xF3.","Traigo un bal\xF3n para la escuela de f\xFAtbol. \xBFSe puede mandar inflado?",i=>{let e=H(i,0,0,0,.193,.104,.316);S(e,Je,0,0,0,.549,.549,.549,31),zf(e)});Pn("Bal\xF3n de b\xE1squetbol","\xBFHay espacio para este bal\xF3n? Es para el primer entrenamiento de b\xE1squet.","La pelota naranja qued\xF3 en la cancha despu\xE9s del partido. Quiero devolverla.",i=>{let e=H(i,0,0,0,-.253,.088,-.239);S(e,14838055,0,0,0,.552,.552,.552,31),Cn(e,4270389,0,0,0,.552,.014,38),Be(e,4270389,0,0,0,.552,.014,38).rotation.y=L/2;for(let t of X){let n=Array.from({length:49},(s,r)=>{let o=r*de/48,a=.174+.224*N(o)**2,c=kn(.552**2-a*a);return[a*t,c*w(o),c*N(o)]});Z(e,4270389,n,.014,6,1)}});Pn("Pelota de rugby","Volvi\xF3 el campeonato de rugby y quiero mandar el bal\xF3n al club antes del s\xE1bado.","Es la pelota ovalada del entrenamiento. Le marqu\xE9 el lado de la costura.",i=>{let e=H(i,0,0,0,.319,.024);S(e,11421993,0,0,0,.863,.477,.477,30);for(let n of X){let s=H(e,0,0,0,-L/2);V(s,j,Array.from({length:5},(r,o)=>{let a=n*.521+(o-2)*.023;return[a,.482*kn(1-(a/.863)**2)]}),24,1)}Z(e,6695720,Array.from({length:28},(n,s)=>{let r=s*de/27;return[.864*N(r),0,.477*w(r)]}),.014,7);for(let n=-3;n<=3;n++){let s=.093*n,r=.484*kn(1-(s/.863)**2);Z(e,j,[[s,-.087,r-.017],[s,0,r+.017],[s,.087,r-.017]],.018,7)}});function Bf(i,e,t=.431,n=.052){Ze(i,e,0,-.471,0,n,t,n,12);for(let s=1;s<=5;s++)Ze(i,5332341,0,-.471+t*(.5-s/6),0,n+.004,.014,n+.004,12).rotation.z=.18;Ze(i,ve,0,-.471-t*.5,0,n*1.174,.056)}Pn("Raqueta de tenis","Reci\xE9n le cambi\xE9 las cuerdas a la raqueta. Va con una pelota para estrenarla.","Ya pas\xF3 el abierto del club. Necesito devolver esta raqueta prestada.",i=>{let e=H(i,0,0,0,-.458);Be(e,ee,0,.343,0,.371,.044,30).scale.x=.823,Be(e,12840259,0,.343,.018,.398,.016,30).scale.x=.823;for(let n=-5;n<=5;n++){let s=n/6,r=.369*kn(1-s*s);pe(e,12767710,.302*s,.343,.004,.009,2*r),pe(e,wn,0,.343+.369*s,-.004,1.64*r,.009)}for(let n of X)Vt(e,ee,[0,-.28,0],[n*.211,.056,0],.039,.028);Bf(e,ee);let t=H(i,.367,-.329,.066,-.355);S(t,13233205,0,0,0,.165,.165,.165,18);for(let n of X)Z(t,Je,Array.from({length:19},(s,r)=>{let o=r*de/18,a=.074+.055*N(o)**2,c=kn(.165**2-a*a);return[n*a,c*N(o),c*w(o)]}),.008,6)});Pn("Paletas de ping-pong","Les mandamos dos paletas de ping-pong para inaugurar la mesa nueva.","La pelotita se pierde al tiro. \xBFLa puede guardar junto a las paletas?",i=>{for(let e of X){let t=H(i,.263*e,.044*e,-.127*e,e*.542);Pe(t,nt,0,.195,0,.375,.102,28).scale.y=1.052;for(let n of X)Pe(t,e*n<0?ve:ee,0,.201,.061*n,.362,.024,26).scale.y=1.038;h(t,nt,0,-.372,0,.178,.542,.133,.047),h(t,Bt,0,-.38,0,.16,.541,.153,.041),pe(t,j,0,-.391,.077,.038,.442)}S(i,16752434,0,.436,.227,.117,.117,.117,17)});Pn("Skate con ruedas verdes","Lo arm\xE9 el fin de semana. \xBFEl skate se puede mandar con las ruedas puestas?","La tabla tiene un dibujo por debajo. Me gustar\xEDa que viaje envuelta en cart\xF3n.",i=>{let e=H(i,0,0,0,.431,0,.098),t=H(e,0,0,0,0,0,-.337);h(t,nt,0,0,0,1.376,.463,.081,.039),h(t,An,0,0,.042,1.335,.458,.025,.011),h(t,3617349,0,0,-.043,1.335,.458,.025,.011);for(let n of X){let s=H(t,.65*n,0,.012,0,.221*n);Pe(s,nt,0,0,0,.232,.08,22),Pe(s,An,0,0,.041,.226,.026,22),Pe(s,3617349,0,0,-.045,.227,.02,22),h(t,ee,n*.493,0,.092,.18,.262,.093,.031),Ze(t,wn,n*.493,0,.176,.046,.608);for(let r of[-.223,.223])Ze(t,8777072,n*.493,r,.176,.116,.136),Ze(t,ee,n*.493,r*1.244,.176,.063,.049)}_t(t,ve,0,0,.071,.203,8,.63),_t(t,j,0,0,.091,.132,4);for(let n of X)for(let s=0;s<3;s++)pe(t,zt,n*.279,(s-1)*.079,.063,.152-.053*Ft(s-1),.028)});Pn("Pat\xEDn de cuatro ruedas","El otro pat\xEDn lleg\xF3 bien. Este se qued\xF3 en la pista y me lo encargaron por ac\xE1.","\xBFMe recibe un pat\xEDn suelto? Va para que le ajusten las ruedas de atr\xE1s.",i=>{let e=H(i,0,0,0,0,-.937);h(e,ee,0,-.094,0,.388,.116,.934,.052);for(let t of[-.347,.343])Io(e,.206,-.191,t,.151,zt);ns(e,13191545,-.067,.114),V(e,Je,[[.037,.259,.581],[.144,.241,.567],[.221,.242,.456,-.101],[.321,.217,.332,-.212],[.483,.226,.266,-.267],[.689,.246,.273,-.275],[.716,.197,.224,-.275],[.66,.175,.186,-.275]],20,2,.717),S(e,ee,0,.667,-.282,.199,.061,.227),h(e,zt,0,.393,.039,.239,.617,.102,.046).rotation.x=-.567,_l(e,An,5,.266,.312,.069,.066,.142);for(let t of X){let n=H(e,t*.227,.441,-.274,0,t*L/2);Pe(n,Hn,0,0,.009,.142,.029),_t(n,An,0,0,.032,.105)}V(e,zt,[[.633,.249,.281,-.275],[.689,.252,.282,-.275],[.703,.234,.273,-.275]],20,1,.717),Vt(e,An,[0,-.031,.446],[0,-.221,.649],.06,.091),S(e,zt,0,-.226,.65,.112,.072,.119)});Pn("M\xE1scara de buceo","\xBFMe manda la m\xE1scara y el tubo juntos? Quedaron en la mochila despu\xE9s de la playa.","Antes de traer los lentes de buceo los enjuagu\xE9 bien. Ya no tienen sal.",i=>{let e=H(i,-.101,-.148,0);for(let n of X){let s=H(e,.297*n,0,0,.076*n,.146*n);h(s,ee,0,0,-.016,.608,.502,.256,.106),h(s,xt,0,0,.081,.577,.476,.159,.078),h(s,6539746,0,0,.149,.478,.356,.078,.039),pe(s,11333363,-.092,.029,.192,.04,.237,-.415),pe(s,Je,-.039,.056,.192,.016,.176,-.415),h(s,Le,.301*n,0,-.09,.1,.211,.189,.043)}Mt(e,ee,0,-.159,.179,[[-.112,-.129],[.112,-.129],[.051,.129],[-.051,.129]],.134,.03),h(e,xt,0,.161,.135,.192,.102,.084,.039),Z(e,ee,[[-.576,0,-.108],[-.526,0,-.504],[0,0,-.628],[.526,0,-.504],[.576,0,-.108]],.048),Z(e,1686968,[[.391,-.497,.016],[.561,-.58,.017],[.789,-.456,.017],[.742,.288,.017],[.841,.817,.017]],.066,10,5);let t=H(e,.831,.754,.019,-.185);Ze(t,Le,0,0,0,.084,.229),Ze(t,ee,0,.115,0,.066,.014),h(e,ee,.384,-.478,.016,.187,.117,.211,.056)});Pn("Tabla de surf","Se viene el campeonato y la tabla sigue ac\xE1. \xBFTienen espacio en el cami\xF3n de hoy?","Ya le saqu\xE9 la pita a la tabla. Quiero proteger bien la punta para el viaje.",i=>{let e=H(i,0,0,0,-.537);V(e,16766285,[[-.963,.001],[-.94,.17,.047],[-.733,.231,.064],[-.324,.292,.076],[.211,.296,.081],[.616,.222,.072],[.875,.111,.04],[.982,.005]],22,2),Z(e,ve,[[0,-.949,.024],[0,-.705,.065],[0,.218,.081],[0,.641,.072],[0,.963,.011]],.018,7,4);for(let t=0;t<3;t++){let n=-.447+t*.143;for(let s of X)Vt(e,[ve,j,xt][t],[0,n,.081],[s*.271,n+.136,.019],.044,.046)}Pe(e,ve,0,.471,.068,.143,.035),_t(e,j,0,.471,.094,.096,6);for(let t of X){let n=H(e,.113*t,-.67,-.054,0,L/2);Mt(n,Ht,0,0,0,[[0,.139],[.084,.087],[.146,-.088],[.111,-.081],[0,-.019]],.023)}});Pn("Volante de b\xE1dminton","Me encargaron un volante de plumas para probar en el torneo de b\xE1dminton.","\xBFLe encuentra una cajita angosta? Las plumas del volante se doblan f\xE1cil.",i=>{let e=H(i,0,0,0,.411);S(e,Je,0,-.457,0,.207,.224,.207,16),Ze(e,j,0,-.371,0,.208,.192,.208),Ze(e,hn,0,-.306,0,.213,.074);for(let t=0;t<14;t++){let n=H(e,0,0,0,0,t*de/14);Vt(n,15124119,[0,-.292,.166],[0,.594,.478],.014,.01,6);let s=H(n,0,.316,.373,.043,.331,.344);Mt(s,t%2?16775656:15201279,0,0,0,[[-.056,-.246],[.063,-.246],[.12,.216],[.064,.356],[-.029,.367],[-.106,.272]],.016,.007),pe(s,13950180,0,.018,.017,.011,.56)}for(let t of[-.153,-.051,.059])Cn(e,9950270,0,t,0,.271+.346*t,.015,21)});Pn("Monopat\xEDn","Quiero mandar este scooter a la casa de la playa. Se le puede bajar el manubrio.","El monopat\xEDn es de los que se impulsan con el pie. \xBFMe lo reciben armado?",i=>{let e=H(i,0,0,0,0,-1.204);h(e,xt,0,-.491,-.074,.283,.079,1.121,.036),h(e,ee,0,-.454,-.067,.239,.037,.816,.016);for(let t of[-.658,.529]){let n=H(e,0,-.588,t,0,L/2);Pe(n,ee,0,0,0,.162,.086,24);for(let s of X)Pe(n,Le,0,0,s*.043,.118,.026,19),Pe(n,ee,0,0,s*.062,.054,.031,16)}for(let t of X)Vt(e,xt,[t*.076,-.583,.526],[t*.076,-.264,.467],.029),Vt(e,wn,[t*.078,-.581,-.664],[t*.078,-.477,-.492],.033);Vt(e,xt,[0,-.476,.229],[0,-.292,.469],.069),Vt(e,wn,[0,-.326,.471],[0,.786,.349],.039),Vt(e,xt,[0,-.309,.484],[0,.219,.408],.059),Vt(e,ee,[-.431,.753,.349],[.431,.753,.349],.032);for(let t of X)Vt(e,ve,[t*.213,.753,.349],[t*.441,.753,.349],.052);S(e,Le,0,.751,.349,.065)});Pn("Guante de b\xE9isbol","Pill\xE9 este guante de zurdo y quiero mandarlo antes de la pr\xE1ctica de b\xE9isbol.","La pelota va metida adentro del guante para que el cuero tome forma.",i=>{let e=H(i,0,0,0,-.084);S(e,Bt,0,-.159,0,.494,.456,.213,17),S(e,7550246,0,-.024,.101,.376,.354,.149,16);for(let n=0;n<4;n++){let s=-.167+n*.197,r=[.285,.324,.283,.2][n],o=H(e,s,r,0,.284-.234*n);S(o,13397559,0,0,0,.139,.386,.156,14),Z(o,16760180,[[.076,-.139,.091],[.089,.114,.118],[.069,.298,.059],[0,.347,.064],[-.071,.281,.077],[-.094,.116,.107]],.014,6);for(let a of[.158,.23])Z(o,6697244,[[-.114,a,.066],[0,a,.15-.179*a],[.115,a,.066]],.017,5)}S(e,13132075,-.478,.012,.044,.161,.384,.174).rotation.z=.532;for(let n=0;n<3;n++)Vt(e,8929569,[-.551,.104+.082*n,.051],[-.154,.169+.09*n,.103],.043);h(e,13992002,0,-.453,.133,.694,.214,.239,.091),h(e,7550246,0,-.464,.253,.359,.149,.035,.017),_t(e,Le,0,-.464,.274,.063);let t=H(e,-.073,-.007,.302,-.344);S(t,Je,0,0,0,.242,.242,.242,19);for(let n of X){let s=Array.from({length:9},(r,o)=>{let a=(o-4)*.043,c=n*(.094+a*a*2.15),l=kn(.243**2-a*a-c*c);return[c,a,l]});Z(t,ve,s,.008,6);for(let[r,o,a]of s)pe(t,ve,r,o,a,.041,.012,.443*n)}});Pn("Medalla de la corrida","Alguien se qued\xF3 sin medalla al cruzar la meta. \xBFPodemos mandarle esta?","Esta medalla es de mis primeros diez kil\xF3metros. Quiero enviarla de recuerdo.",i=>{for(let s of X){let r=H(i,.176*s,.334,.029*s,-.368*s);h(r,hn,0,0,0,.241,.969,.038,.014),pe(r,j,-.066*s,0,.02,.059,.96),pe(r,ve,.049*s,0,.02,.077,.962)}Be(i,13993241,0,-.096,0,.085,.027,18),Pe(i,13993241,0,-.432,0,.392,.105,34),Pe(i,Le,0,-.432,.051,.374,.042,32),Be(i,16767847,0,-.432,.078,.316,.021,27);let t=H(i,0,-.432,-.052,0,L);Be(t,Le,0,0,0,.292,.021),_t(t,j,0,0,.007,.197,5);let n=[[-.116,.086],[-.036,.168],[.054,.168],[.054,-.113],[.128,-.113],[.128,-.178],[-.116,-.178],[-.116,-.113],[-.036,-.113],[-.036,.057],[-.077,.019]];Mt(i,13993241,0,-.44,.091,n,.031,.006),Mt(i,j,0,-.419,.126,n,.021);for(let s of X)_t(i,j,s*.213,-.432,.097,.064)});Pn("Copa del campeonato","La copa se qued\xF3 en la sede despu\xE9s de la premiaci\xF3n. Hay que mandarla al club.","\xBFPuede envolver las dos asas del trofeo? Tiene que llegar entero para la foto.",i=>{h(i,ee,0,-.629,0,.841,.124,.623,.044),h(i,4927553,0,-.463,0,.722,.256,.526,.048),h(i,Le,0,-.456,.263,.514,.157,.046,.021),bn(i,8012064,0,-.431,.291,.321,2,.027),V(i,Le,[[-.349,.305],[-.303,.324],[-.257,.196],[-.177,.108],[-.052,.107],[.024,.249],[.119,.342],[.334,.401],[.618,.439],[.626,.411],[.224,.31],[.181,.001]],30,2),Cn(i,16770421,0,.607,0,.432,.037),Cn(i,15307299,0,-.128,0,.112,.029);for(let n of X)Z(i,15307299,[[.384*n,.458,0],[.607*n,.499,0],[.669*n,.397,0],[.566*n,.208,0],[.321*n,.108,0]],.049,9,4);let t=H(i,0,.308,.389,0,0,.175);Pe(t,15307299,0,0,0,.182,.052),_t(t,j,0,0,.037,.139)});Pn("Casco de bicicleta","El casco qued\xF3 colgando en el bicicletero. \xBFMe lo puede despachar aparte?","Va un casco nuevo para la cicletada del domingo. Trae la hebilla abrochada.",i=>{let e=H(i,0,0,0,0,-.571);V(e,ee,[[-.134,.012],[-.129,.51,.633],[-.047,.531,.662],[.227,.414,.556],[.341,0]],28,2),V(e,15816236,[[-.091,.504,.663],[.016,.548,.702],[.258,.48,.601],[.444,.299,.412],[.523,0]],30,3);for(let t of X){let n=H(e,t*.449,.129,0,0,t*L/2,-.32);for(let r=-1;r<=1;r++)S(n,ee,r*.211,.036,.043-.022*r*r,.081,.152,.037,10).rotation.z=-.53*t;let s=H(e,t*.209,.424,0,0,0,-.032);for(let r of[-.222,.212])S(s,ee,0,.022,r,.082,.047,.201,12).rotation.x=.86*r;Z(e,ee,[[t*.419,-.059,.279],[t*.367,-.306,.129],[t*.291,-.552,.071],[0,-.626,.014]],.029,7),Vt(e,ee,[t*.404,-.061,-.311],[t*.331,-.43,.103],.028)}h(e,Le,0,-.611,.023,.214,.127,.139,.031),S(e,ee,0,-.046,.594,.439,.046,.26,17).rotation.x=.075,pe(e,j,0,.091,.685,.174,.043)});var kf=[...Mo,...To,...Po];function Lo(i,e=.38,t=.3,n=.25){let s=ye(null,kf[i].nombre),r=i<68?hl(i):i<134?pl(i-68):xl(i-134);Tr(r);let o=new Li().setFromObject(r,!0),a=o.getCenter(Ge()),c=o.getSize(Ge()),l=Math.min(e/c.x,t/c.y,n/c.z),u=ye(s,"Ajuste");return u.add(r),u.position.set(-a.x*l,-o.min.y*l,-a.z*l),u.scale.setScalar(l),s.userData.medidas=c.multiplyScalar(l),s}function bl(i,e){let t=(i+e*30)*37%200;return t===0?68:t===68?0:t===37?134:t===134?37:t}var Sl=(i,e)=>i/e-Math.floor(i/e);function Ml(i,e,t,n,s){let r=e.clone().sub(i),o=tt(.001,r.length());r.multiplyScalar(1/o);let a=(t*t-n*n+o*o)/(2*o),c=kn(tt(0,t*t-a*a));return s.addScaledVector(r,-s.dot(r)).normalize(),i.clone().addScaledVector(r,a).addScaledVector(s,c)}var Vf=[[[0,0,0],[.14,.49,1],[.22,.21,.15],[.32,.84,0],[.45,0,0],[.76,.71,0],[.89,.23,0],[1.02,.78,.16],[1.17,.12,0],[1.31,.62,.8],[1.45,0,0],[1.6,.64,0],[1.75,.14,0],[1.87,.75,.62],[2.04,.24,0],[2.19,.51,0],[2.34,0,0],[2.9,0,0],[3.05,.7,.65],[3.23,.25,.3],[3.35,.81,0],[3.56,.04,0],[3.69,.66,.22],[3.82,.2,.2],[3.94,.47,.9],[4.11,0,0],[4.8,0,0]],[[0,0,0],[.17,.66,.88],[.28,.29,.23],[.46,.55,.05],[.59,0,0],[.72,.84,0],[.89,.28,.77],[1.03,.59,.33],[1.24,0,0],[1.32,.3,.18],[1.58,.76,0],[1.72,.21,.23],[1.9,.68,.76],[2.03,.23,0],[2.22,.81,.1],[2.39,0,0],[2.8,0,0],[3,.8,.24],[3.24,.14,0],[3.38,.78,.75],[3.51,.16,.42],[3.7,.62,0],[3.94,0,0],[4.8,0,0]]];function Hf(i,e){let t=Sl(e+(i?.56:.12),4.5)*4.8,n=Vf[+i],s=1;for(;n[s][0]<t;)s++;let r=n[s-1],o=n[s],a=Xe((t-r[0])/(o[0]-r[0]));return[Ot(r[1],o[1],a),Ot(r[2],o[2],a),w(t*7+.3)*Xe(t*6)*Xe((4.27-t)*3)]}function El(i=0,e={}){let t={...Ha(+i,e.variante||0),medio:e.medio,lejano:e.lejano},n=t.nombre,s=t.hombre,r=ye(null,n),o={...t.colores,perfil:t},a=ye(r,"Torso"),c=$c(a,s,o.skin,t);nl(a,s,o);let l=[-1,1].map(g=>{let _=ye(r,"Tobillo"+g);return il(_,g,s,o),{d:g,ankle:_,leg:ka(r,!1,g,s,o),arm:ka(r,!0,g,s,o),...cl(r,g,o.skin)}}),u=e.juego?ye(r):rl(r),f=e.juego?ye(r):Lo(e.id??bl(+i,t.variante));e.juego||r.add(f);let d=f.userData.medidas||Ge(),p=d.x<.22;Tr(r),r.scale.set(t.ancho,t.alto,t.ancho).multiplyScalar(e.juego?.957:1);function m({time:g=0,cycle:_=0,walk:x=1,box:b=0,own:T=0,talk:M=0,mood:C=[0,0,0],look:U=0,sit:O=0,pitch:G=0,manos:K=null,apoyo:W=null,run:F=0,forward:me=1,side:ge=0,carga:te=0}={}){let Y=g*de/18,re=de*_,De=b+(s?.58:.83)*T,ae=b+T+te,[le,$,ie]=C,[$e,at,Oe]=Hf(s,g),bt=w(2*re-L*.5),Gt=w(re),vt=w(Y*(s?6:7)),et=(.025*Gt*x+.01*(1-x)*w(4*Y))*(s?1.16:1),en=.795+x*(-.014+.012*bt)-De*.014-O*.31,At=x*.126*N(re-.09)*(1-.53*ae),Ke=.038*x-.056*De+.012*vt+M*.017*Oe+$*.068,k=-(s?.105:.137)*x*N(re-.28)*(1-.74*ae)+.033*w(Y*6)*(1-ae);a.position.set(et,en+.004*vt,-.008*De),a.rotation.set(Ke,k,-et*.8+.013*Oe*M,"YXZ"),a.updateMatrix(),c.pivot.position.set(0,.59+.004*vt,.013),c.pivot.rotation.set(-G*.48-Ke*.63+.013*bt*x+.018*w(Y*6)+.034*Oe*M+.067*$-.045*ie+.016*$e*M,U+.071*w(Y*4)+.042*N(Y*6)-.74*k+.079*Oe*M,-.022*w(6*Y)+.024*Gt*x+.052*le+.07*ie),c.act(g,C,M,Oe,$e,at,U);let J=(en-.787)*.82+.004*vt+.006*w(2*re-.84)*x,ne=Ge(et*.72,1.045+J,.375+Ke*.24+.011*x*w(re)),Se=Ge((p?.136:0)+et,.987+J,.341+Ke*.22);function A(v,I,P){let E=Xe((P-.48)/.52);v.visible=E>.005,v.position.copy(I),v.position.y-=.15*(1-E),v.rotation.set(.02*w(Y*5)+.019*x*bt,k*.52,.013*Gt*x),v.scale.setScalar(tt(1e-4,E)),v.updateMatrix()}A(u,ne,b),A(f,Se,T);let y=f.getObjectByName("Hojas");y&&y.rotation.set(.07*x*w(re*2-.62),.02*w(Y*6),.062*x*N(re)+.025*w(Y*9));for(let{d:v,ankle:I,leg:P,arm:E,grip:z,wrist:B}of l){let q=Sl(_+(v===1?0:.5),1),Ue=.58,Ne=Zn((q-Ue)/(1-Ue)),wt=(e.juego?.311+F*.093:s?.232:.211)*(1-.15*De),ct=q<=Ue?1-2*q/Ue:-1+2*Xe(Ne)-.22*w(de*Ne),lt=w(L*Ne),yt=Xe((q-.39)/.19)*(1-Xe(Ne/.57)),Gn=1-Xe(q/.11)+Xe((Ne-.65)/.35),on=x*(yt*.39+.225*w(L*Ne)*N(L*Ne)-.177*Gn),Ei=.096+x*(lt*(.072+.024*(1-De)))+(.096*(N(on)-1)+tt(0,w(on)*.176,-w(on)*.091))*(s?1.06:1),ss=v*((s?.122:.107)+.012*lt*x);I.position.set(ss-ge*wt*ct*x,Ei,wt*ct*x*me+.016*v*(1-x)+O*.389),I.rotation.set(on,v*(.09+.053*(1-x)),v*.02*lt*x,"YXZ");let Ti=Ge(et+v*.102,en-.006+v*.01*Gt*x,At*v*.148),rs=Ml(Ti,I.position,.357,.347,Ge(.14*v,0,1));P(Ti,rs,I.position);let an=Ge(v*(s?.231:.211),.398,.004).applyMatrix4(a.matrix),In=-v*N(re-.36),Wn=Ge(et+v*(s?.33:.307),en-.068+.034*x*In*In+.01*vt,.056+.183*x*In),Nt=(.43+.33*w(10*Y)+.135*Oe+.07*w(Y*7))*M*(1-.56*x),tn=Zn((v===-1?Nt:.18*Nt)+ie*.52+.15*le*M+$*(v===1?.51:.16));Wn.lerp(Ge(et+v*.327,1.158+.115*ie+.052*Oe,.351),tn);let xi=Ge(v*.271,-.026,-.076).applyMatrix4(u.matrix),os=p?Ge(-.007,-.04,-.051):Ge(v*d.x*.353,-.035,-.071);os.applyMatrix4(f.matrix);let Kn=T*(p&&v<0?0:1),Ai=b>0&&Kn>0,as=Ai?b:Xe(b/.93),Qn=Ai?Kn:Xe(Kn/.93),Pt=1-as-Qn;xi.x+=v*.105*(1-u.scale.x),p||(os.x+=v*.09*(1-f.scale.x));let It=Wn.clone().multiplyScalar(Pt).addScaledVector(xi,as).addScaledVector(os,Qn),Wt=K?.[-v];if(Wt){let cs=Wt.pos;if(It.set(-cs[0]/r.scale.x,cs[1]/r.scale.y,-cs[2]/r.scale.z),It.z-=.044,W){let[ar,Lr,Ur]=W.center;It.set((-ar+v*W.separacion)/r.scale.x,(Lr-W.bajar)/r.scale.y-.036,-Ur/r.scale.z-.068)}}else O&&It.lerp(Ge(.21*v,.59,.302),O);let qn=Ge(v*(.42+ae*.22),-.87,-.88),ki=Ml(an,It,s?.269:.26,s?.266:.259,qn);E(an,ki,It),B.position.copy(It);let or=Math.atan2(ki.y-It.y,It.z-ki.z);B.rotation.set(or*Pt-.046*b+Qn*(p?-.08:-.034),.015*v*Pt-v*.062*b-Qn*(p?.5:.078)*v,(-.17*v-.93*v*tn)*Pt-v*1.47*Qn,"YXZ"),W?B.rotation.set(-.035,-v*.095,-v*1.48,"YXZ"):Wt&&B.rotation.set(-(Wt.pitch||0),Wt.yaw||0,-(Wt.roll||0),"YXZ"),z(W?0:Wt?.45:Pt*(1-tn*.91),W?1:Qn)}return r.updateMatrixWorld(!0),r}return m(),{root:r,torso:a,face:c,parcel:u,item:f,sides:l,pose:m,name:n,b:s}}var Tl=new WeakMap,Ya=new WeakMap,Gf=new je,Wf=i=>i<.0031308?i*12.92:1.055*i**(1/2.4)-.055;function qf(i){return Ya.has(i)||Ya.set(i,i.attributes.color.array.map(Wf)),Ya.get(i)}var Za=class{constructor(){this.v=new Float32Array(0),this.i=new Uint16Array(0)}clear(e){return this.hand=e,this.count=this.used=0,this}add(e,t=0,n=e.geometry.index.count){let s=e.geometry,{position:r,normal:o}=s.attributes,a=r.array,c=o.array,l=qf(s),u=s.index.array,f=e.matrixWorld.elements,d=Gf.getNormalMatrix(e.matrixWorld).elements,p=r.count,m=this.count;if(this.i.length<this.used+n-t){let _=new Uint16Array(Math.max(16384,this.used+n-t,this.i.length*2));_.set(this.i),this.i=_}if(this.v.length<14*(m+p)){let _=new Float32Array(Math.max(57344,14*(m+p),this.v.length*2));_.set(this.v),this.v=_}let g=this.v;for(let _=0,x=m*14;_<a.length;_+=3,x+=14){let b=a[_],T=a[_+1],M=a[_+2];g[x]=f[0]*b+f[4]*T+f[8]*M+f[12],g[x+1]=f[1]*b+f[5]*T+f[9]*M+f[13],g[x+2]=f[2]*b+f[6]*T+f[10]*M+f[14];let C=c[_],U=c[_+1],O=c[_+2];g[x+3]=d[0]*C+d[3]*U+d[6]*O,g[x+4]=d[1]*C+d[4]*U+d[7]*O,g[x+5]=d[2]*C+d[5]*U+d[8]*O,g[x+6]=l[_],g[x+7]=l[_+1],g[x+8]=l[_+2],g[x+9]=6,g[x+12]=g[x+13]=-1}for(let _=t;_<n;_++)this.i[this.used++]=m+u[_];this.count+=p}};function Xf(i){let e=new Map,t=[];for(let s of i.actores){s.key?.startsWith("m14")&&t.push(s);let r=s.key?.match(/^(publico(?:Lia|\d+))(.*)$/);if(!r||["sombra","bulto","ticket"].includes(r[2]))continue;let o=r[1];e.has(o)||e.set(o,{bones:[],base:o==="publicoLia"?20:(Number(o.slice(7))*7+9)%30});let a=e.get(o);a.bones.push(s),r[2]||(a.ref=s)}let n={bodies:e,goods:t,cache:new Map,streams:[],hidden:new Set};return Tl.set(i,n),n}function jf(i,e,t,n=!1){if(i.inspection)return;let{bodies:s,goods:r,cache:o,streams:a,hidden:c}=Tl.get(i)||Xf(i);c.clear();let l=null,u=0;function f(p,m=!1){p.updateMatrixWorld(!0),p.traverseVisible(g=>{if(!g.isMesh)return;let _=g.geometry.attributes.position.count;if(_>65535)throw Error("Grupo de geometr\xEDa demasiado grande");(!l||l.hand!==m||l.count+_>65535)&&(l=(a[u]??(a[u]=new Za)).clear(m),u++),l.add(g)})}function d(p,m){let g=o.get(p)||m();return o.delete(p),o.set(p,g),o.size>32&&o.delete(o.keys().next().value),g}for(let p of s.values()){let m=p.ref,g=m?.npc22;if(!g||!m.visible)continue;for(let C of p.bones)c.add(C);if(!t.intersectsSphere(g.x,g.y+.91,g.z,1.21))continue;let _=Math.hypot(g.x-e[0],g.y+1.35-e[1],g.z-e[2]),x=_>6.2?2:_>(n?1.5:2.85)?1:0,b=g.base??p.base,T=g.variante??0,M=d("p"+b+"/"+T+"/"+x,()=>Fa([.79,.51,.32][x],()=>El(b,{variante:T,juego:!0,medio:x>0,lejano:x===2})));M.root.position.set(g.x,g.y,g.z),M.root.rotation.y=g.r+Math.PI,M.pose(g),f(M.root)}for(let p of r)for(let m of p.copies||[]){let g=m.art22;if(!Number.isInteger(g)||m.visible===!1||g<0||g>=200||(c.add(m),!m.hand&&!t.intersectsSphere(m.tx,m.door.y,m.tz,.45)))continue;let{h:_,w:x}=m.dim22,b=d("a"+g+"/"+x+"/"+_,()=>Fa(.73,()=>Lo(g,x,Math.min(.215,Math.max(_,.136)*1.29),.255)));b.position.set(m.tx,m.door.y,m.tz),b.rotation.set(m.pitch,Math.atan2(m.sin,m.cos),m.roll,"YXZ"),f(b,!!m.hand)}return{hidden:c,streams:a.slice(0,u)}}function Yf(i,e,t,n,s,r,o,a,c,l,u,f,d,p,m,g){for(let _ of i.streams){let x=_.v,b=_.i;(_.proj?.length||0)<_.count*6&&(_.proj=new Float32Array(_.count*6));let T=_.proj,M=_.hand?100:0;g.calls++,g.vertices+=_.used;for(let C=0,U=0;U<_.count*6;C+=14,U+=6){let O=x[C]-s[0],G=x[C+1]-s[1],K=x[C+2]-s[2],W=O*o+K*r,F=-W*a+G*c;T[U]=e*.5+n*(O*r-K*o)/F,T[U+1]=t*.5-n*(c*W+a*G)/F,T[U+2]=F>.04?1/F:0;let me=x[C+3],ge=x[C+4],te=x[C+5],Y=Math.sqrt(me*me+ge*ge+te*te)||1,re=255*f*((x[C+2]<-.15?.964:.832)+(.042*me+.155*ge-.06*te)/Y);T[U+3]=x[C+6]*re+d,T[U+4]=x[C+7]*re+p,T[U+5]=x[C+8]*re+m}for(let C=0;C<_.used;C+=3){let U=b[C]*6,O=b[C+1]*6,G=b[C+2]*6;if(!T[U+2]||!T[O+2]||!T[G+2])continue;let K=T[U],W=T[U+1],F=T[O],me=T[O+1],ge=T[G],te=T[G+1],Y=F-K,re=me-W,De=ge-K,ae=te-W,le=Y*ae-re*De;if(le>=-1e-6)continue;let $=Math.max(0,Math.ceil(Math.min(K,F,ge))),ie=Math.min(e-1,Math.floor(Math.max(K,F,ge))),$e=Math.max(0,Math.ceil(Math.min(W,me,te))),at=Math.min(t-1,Math.floor(Math.max(W,me,te)));if($>ie||$e>at)continue;let Oe=ae/le,bt=-re/le,Gt=-De/le,vt=Y/le,et=($-K)*Oe+($e-W)*Gt,en=($-K)*bt+($e-W)*vt;for(let At=$e;At<=at;At++,et+=Gt,en+=vt){let Ke=et,k=en,J=At*e+$;for(let ne=$;ne<=ie;ne++,J++,Ke+=Oe,k+=bt){let Se=1-Ke-k;if(Ke<-1e-6||k<-1e-6||Se<-1e-6)continue;let A=M+Se*T[U+2]+Ke*T[O+2]+k*T[G+2];if(!(A<=l[J])){l[J]=A;for(let y=0;y<3;y++)u[J*4+y]=Se*T[U+3+y]+Ke*T[O+3+y]+k*T[G+3+y];u[J*4+3]=255}}}}}}QX.figuras22={prepare:jf,raster:Yf};})();
