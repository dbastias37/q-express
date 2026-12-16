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
(()=>{var i0="169";var ya=0,cl=1;var mc=1;var gc=100;var xc=204,_c=205;var vc=0,yc=1,bc=2,lo=3,Mc=4,Sc=5,Tc=6,Ec=7,ll=0;var s0=300;var Ac=1e3,Vr=1001,wc=1002;var ul=1006;var hl=1008;var fl=1009;var dl=1015;var pl=1023;var uo=2300,ba=2301,Zo=2302,Cc=2400,Rc=2401,Pc=2402;var ml=0;var r0="",is="srgb",Ya="srgb-linear",gl="display-p3",o0="display-p3-linear",Ma="linear",Ic="srgb",Lc="rec709",Uc="p3";var Os=7680;var Dc=519;var Nc=35044;var Hr=2e3,Fc=2001,$s=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Od=Math.PI/180,zd=180/Math.PI;function ir(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function xn(i,e,t){return Math.max(e,Math.min(t,i))}function xl(i,e){return(i%e+e)%e}function Jo(i,e,t){return(1-t)*i+t*e}function gr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],m=n[5],p=n[8],g=s[0],x=s[3],_=s[6],v=s[1],y=s[4],b=s[7],w=s[2],D=s[5],F=s[8];return r[0]=o*g+a*v+c*w,r[3]=o*x+a*y+c*D,r[6]=o*_+a*b+c*F,r[1]=l*g+u*v+h*w,r[4]=l*x+u*y+h*D,r[7]=l*_+u*b+h*F,r[2]=d*g+m*v+p*w,r[5]=d*x+m*y+p*D,r[8]=d*_+m*b+p*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,m=l*r-o*c,p=t*h+n*d+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=h*g,e[1]=(s*l-u*n)*g,e[2]=(a*n-s*o)*g,e[3]=d*g,e[4]=(u*t-s*c)*g,e[5]=(s*r-a*t)*g,e[6]=m*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply($o.makeScale(e,t)),this}rotate(e){return this.premultiply($o.makeRotation(-e)),this}translate(e,t){return this.premultiply($o.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$o=new et;function _l(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Oc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var zc=new et().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Bc=new et().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),xr={[Ya]:{transfer:Ma,primaries:Lc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[is]:{transfer:Ic,primaries:Lc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[o0]:{transfer:Ma,primaries:Uc,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Bc),fromReference:i=>i.applyMatrix3(zc)},[gl]:{transfer:Ic,primaries:Uc,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Bc),fromReference:i=>i.applyMatrix3(zc).convertLinearToSRGB()}},vl=new Set([Ya,o0]),ui={enabled:!0,_workingColorSpace:Ya,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!vl.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=xr[e].toReference,s=xr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return xr[i].primaries},getTransfer:function(i){return i===r0?Ma:xr[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(xr[e].luminanceCoefficients)}};function Js(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ko(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,Sa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zs===void 0&&(zs=Oc("canvas")),zs.width=e.width,zs.height=e.height;let n=zs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Js(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Js(t[n]/255)*255):t[n]=Js(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yl=0,Ta=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yl++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qo(s[o].image)):r.push(Qo(s[o]))}else r=Qo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bl=0,Tr=class i extends $s{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vr,s=Vr,r=ul,o=hl,a=pl,c=fl,l=i.DEFAULT_ANISOTROPY,u=r0){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bl++}),this.uuid=ir(),this.name="",this.source=new Ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==s0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ac:e.x=e.x-Math.floor(e.x);break;case Vr:e.x=e.x<0?0:1;break;case wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ac:e.y=e.y-Math.floor(e.y);break;case Vr:e.y=e.y<0?0:1;break;case wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tr.DEFAULT_IMAGE=null;Tr.DEFAULT_MAPPING=s0;Tr.DEFAULT_ANISOTROPY=1;var Er=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],m=c[5],p=c[9],g=c[2],x=c[6],_=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(p+x)<.1&&Math.abs(l+m+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,b=(m+1)/2,w=(_+1)/2,D=(u+d)/4,F=(h+g)/4,H=(p+x)/4;return y>b&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=D/n,r=F/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=D/s,r=H/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=F/r,s=H/r),this.set(n,s,r,t),this}let v=Math.sqrt((x-p)*(x-p)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(x-p)/v,this.y=(h-g)/v,this.z=(d-u)/v,this.w=Math.acos((l+m+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Ii=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],m=r[o+1],p=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=p,e[t+3]=g;return}if(h!==g||c!==d||l!==m||u!==p){let x=1-a,_=c*d+l*m+u*p+h*g,v=_>=0?1:-1,y=1-_*_;if(y>Number.EPSILON){let w=Math.sqrt(y),D=Math.atan2(w,_*v);x=Math.sin(x*D)/w,a=Math.sin(a*D)/w}let b=a*v;if(c=c*x+d*b,l=l*x+m*b,u=u*x+p*b,h=h*x+g*b,x===1-a){let w=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=w,l*=w,u*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],m=r[o+2],p=r[o+3];return e[t]=a*p+u*h+c*m-l*d,e[t+1]=c*p+u*d+l*h-a*m,e[t+2]=l*p+u*m+a*d-c*h,e[t+3]=u*p-a*h-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),m=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*m*p,this._y=l*m*h-d*u*p,this._z=l*u*p+d*m*h,this._w=l*u*h-d*m*p;break;case"YXZ":this._x=d*u*h+l*m*p,this._y=l*m*h-d*u*p,this._z=l*u*p-d*m*h,this._w=l*u*h+d*m*p;break;case"ZXY":this._x=d*u*h-l*m*p,this._y=l*m*h+d*u*p,this._z=l*u*p+d*m*h,this._w=l*u*h-d*m*p;break;case"ZYX":this._x=d*u*h-l*m*p,this._y=l*m*h+d*u*p,this._z=l*u*p-d*m*h,this._w=l*u*h+d*m*p;break;case"YZX":this._x=d*u*h+l*m*p,this._y=l*m*h+d*u*p,this._z=l*u*p-d*m*h,this._w=l*u*h-d*m*p;break;case"XZY":this._x=d*u*h-l*m*p,this._y=l*m*h-d*u*p,this._z=l*u*p+d*m*h,this._w=l*u*h+d*m*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>h){let m=2*Math.sqrt(1+n-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>h){let m=2*Math.sqrt(1+a-n-h);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ea.copy(this).projectOnVector(e),this.sub(ea)}reflect(e){return this.sub(ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ea=new U,kc=new Ii,Hi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_r),Wr.subVectors(this.max,_r),Bs.subVectors(e.a,_r),ks.subVectors(e.b,_r),Vs.subVectors(e.c,_r),Ki.subVectors(ks,Bs),Qi.subVectors(Vs,ks),ps.subVectors(Bs,Vs);let t=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-ps.z,ps.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,ps.z,0,-ps.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-ps.y,ps.x,0];return!ta(t,Bs,ks,Vs,Wr)||(t=[1,0,0,0,1,0,0,0,1],!ta(t,Bs,ks,Vs,Wr))?!1:(qr.crossVectors(Ki,Qi),t=[qr.x,qr.y,qr.z],ta(t,Bs,ks,Vs,Wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Oi=[new U,new U,new U,new U,new U,new U,new U,new U],hi=new U,Gr=new Hi,Bs=new U,ks=new U,Vs=new U,Ki=new U,Qi=new U,ps=new U,_r=new U,Wr=new U,qr=new U,ms=new U;function ta(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ms.fromArray(i,r);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),c=e.dot(ms),l=t.dot(ms),u=n.dot(ms);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Ml=new Hi,vr=new U,na=new U,ho=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ml.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);let t=vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(na.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(na)),this.expandByPoint(vr.copy(e.center).sub(na))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},zi=new U,ia=new U,Xr=new U,es=new U,sa=new U,jr=new U,ra=new U,Ea=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ia.copy(e).add(t).multiplyScalar(.5),Xr.copy(t).sub(e).normalize(),es.copy(this.origin).sub(ia);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Xr),a=es.dot(this.direction),c=-es.dot(Xr),l=es.lengthSq(),u=Math.abs(1-o*o),h,d,m,p;if(u>0)if(h=o*c-a,d=o*a-c,p=r*u,h>=0)if(d>=-p)if(d<=p){let g=1/u;h*=g,d*=g,m=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ia).addScaledVector(Xr,d),m}intersectSphere(e,t){zi.subVectors(e.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,s,r){sa.subVectors(t,e),jr.subVectors(n,e),ra.crossVectors(sa,jr);let o=this.direction.dot(ra),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,e);let c=a*this.direction.dot(jr.crossVectors(es,jr));if(c<0)return null;let l=a*this.direction.dot(sa.cross(es));if(l<0||c+l>o)return null;let u=-a*es.dot(ra);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qn=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,d,m,p,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,m,p,g,x)}set(e,t,n,s,r,o,a,c,l,u,h,d,m,p,g,x){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=c,_[2]=l,_[6]=u,_[10]=h,_[14]=d,_[3]=m,_[7]=p,_[11]=g,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),o=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,m=o*h,p=a*u,g=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+p*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=p+m*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,m=c*h,p=l*u,g=l*h;t[0]=d+g*a,t[4]=p*a-m,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-p,t[6]=g+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,m=c*h,p=l*u,g=l*h;t[0]=d-g*a,t[4]=-o*h,t[8]=p+m*a,t[1]=m+p*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,m=o*h,p=a*u,g=a*h;t[0]=c*u,t[4]=p*l-m,t[8]=d*l+g,t[1]=c*h,t[5]=g*l+d,t[9]=m*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*l,p=a*c,g=a*l;t[0]=c*u,t[4]=g-d*h,t[8]=p*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*h+p,t[10]=d-g*h}else if(e.order==="XZY"){let d=o*c,m=o*l,p=a*c,g=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+g,t[5]=o*u,t[9]=m*h-p,t[2]=p*h-m,t[6]=a*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sl,e,Tl)}lookAt(e,t,n){let s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ts.crossVectors(n,Gn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ts.crossVectors(n,Gn)),ts.normalize(),Yr.crossVectors(Gn,ts),s[0]=ts.x,s[4]=Yr.x,s[8]=Gn.x,s[1]=ts.y,s[5]=Yr.y,s[9]=Gn.y,s[2]=ts.z,s[6]=Yr.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],m=n[13],p=n[2],g=n[6],x=n[10],_=n[14],v=n[3],y=n[7],b=n[11],w=n[15],D=s[0],F=s[4],H=s[8],J=s[12],$=s[1],k=s[5],L=s[9],B=s[13],W=s[2],q=s[6],le=s[10],Be=s[14],te=s[3],re=s[7],K=s[11],j=s[15];return r[0]=o*D+a*$+c*W+l*te,r[4]=o*F+a*k+c*q+l*re,r[8]=o*H+a*L+c*le+l*K,r[12]=o*J+a*B+c*Be+l*j,r[1]=u*D+h*$+d*W+m*te,r[5]=u*F+h*k+d*q+m*re,r[9]=u*H+h*L+d*le+m*K,r[13]=u*J+h*B+d*Be+m*j,r[2]=p*D+g*$+x*W+_*te,r[6]=p*F+g*k+x*q+_*re,r[10]=p*H+g*L+x*le+_*K,r[14]=p*J+g*B+x*Be+_*j,r[3]=v*D+y*$+b*W+w*te,r[7]=v*F+y*k+b*q+w*re,r[11]=v*H+y*L+b*le+w*K,r[15]=v*J+y*B+b*Be+w*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],m=e[14],p=e[3],g=e[7],x=e[11],_=e[15];return p*(+r*c*h-s*l*h-r*a*d+n*l*d+s*a*m-n*c*m)+g*(+t*c*m-t*l*d+r*o*d-s*o*m+s*l*u-r*c*u)+x*(+t*l*h-t*a*m-r*o*h+n*o*m+r*a*u-n*l*u)+_*(-s*a*u-t*c*h+t*a*d+s*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],m=e[11],p=e[12],g=e[13],x=e[14],_=e[15],v=h*x*l-g*d*l+g*c*m-a*x*m-h*c*_+a*d*_,y=p*d*l-u*x*l-p*c*m+o*x*m+u*c*_-o*d*_,b=u*g*l-p*h*l+p*a*m-o*g*m-u*a*_+o*h*_,w=p*h*c-u*g*c-p*a*d+o*g*d+u*a*x-o*h*x,D=t*v+n*y+s*b+r*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return e[0]=v*F,e[1]=(g*d*r-h*x*r-g*s*m+n*x*m+h*s*_-n*d*_)*F,e[2]=(a*x*r-g*c*r+g*s*l-n*x*l-a*s*_+n*c*_)*F,e[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*m-n*c*m)*F,e[4]=y*F,e[5]=(u*x*r-p*d*r+p*s*m-t*x*m-u*s*_+t*d*_)*F,e[6]=(p*c*r-o*x*r-p*s*l+t*x*l+o*s*_-t*c*_)*F,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*m+t*c*m)*F,e[8]=b*F,e[9]=(p*h*r-u*g*r-p*n*m+t*g*m+u*n*_-t*h*_)*F,e[10]=(o*g*r-p*a*r+p*n*l-t*g*l-o*n*_+t*a*_)*F,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*m-t*a*m)*F,e[12]=w*F,e[13]=(u*g*s-p*h*s+p*n*d-t*g*d-u*n*x+t*h*x)*F,e[14]=(p*a*s-o*g*s-p*n*c+t*g*c+o*n*x-t*a*x)*F,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*d+t*a*d)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,m=r*u,p=r*h,g=o*u,x=o*h,_=a*h,v=c*l,y=c*u,b=c*h,w=n.x,D=n.y,F=n.z;return s[0]=(1-(g+_))*w,s[1]=(m+b)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(m-b)*D,s[5]=(1-(d+_))*D,s[6]=(x+v)*D,s[7]=0,s[8]=(p+y)*F,s[9]=(x-v)*F,s[10]=(1-(d+g))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),a=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fi.copy(this);let l=1/r,u=1/o,h=1/a;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,t.setFromRotationMatrix(fi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Hr){let c=this.elements,l=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),m,p;if(a===Hr)m=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Fc)m=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Hr){let c=this.elements,l=1/(t-e),u=1/(n-s),h=1/(o-r),d=(t+e)*l,m=(n+s)*u,p,g;if(a===Hr)p=(o+r)*h,g=-2*h;else if(a===Fc)p=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=g,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new U,fi=new qn,Sl=new U(0,0,0),Tl=new U(1,1,1),ts=new U,Yr=new U,Gn=new U,Vc=new qn,Hc=new Ii,Ks=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(xn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(xn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ks.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},El=0,Gc=new U,Gs=new Ii,Bi=new qn,Zr=new U,yr=new U,Al=new U,wl=new Ii,Wc=new U(1,0,0),qc=new U(0,1,0),Xc=new U(0,0,1),jc={type:"added"},Cl={type:"removed"},Ws={type:"childadded",child:null},oa={type:"childremoved",child:null},rs=class i extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:El++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Ks,n=new Ii,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qn},normalMatrix:{value:new et}}),this.matrix=new qn,this.matrixWorld=new qn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Wc,e)}rotateY(e){return this.rotateOnAxis(qc,e)}rotateZ(e){return this.rotateOnAxis(Xc,e)}translateOnAxis(e,t){return Gc.copy(e).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wc,e)}translateY(e){return this.translateOnAxis(qc,e)}translateZ(e){return this.translateOnAxis(Xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zr.copy(e):Zr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(yr,Zr,this.up):Bi.lookAt(Zr,yr,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Bi),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jc),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cl),oa.child=e,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jc),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,Al),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,wl,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),m=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};rs.DEFAULT_UP=new U(0,1,0);rs.DEFAULT_MATRIX_AUTO_UPDATE=!0;rs.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new U,ki=new U,aa=new U,Vi=new U,qs=new U,Xs=new U,Yc=new U,ca=new U,la=new U,ua=new U,ha=new Er,fa=new Er,da=new Er,_s=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){di.subVectors(s,t),ki.subVectors(n,t),aa.subVectors(e,t);let o=di.dot(di),a=di.dot(ki),c=di.dot(aa),l=ki.dot(ki),u=ki.dot(aa),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(l*c-a*u)*d,p=(o*u-a*c)*d;return r.set(1-m-p,p,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(o,Vi.y),c.addScaledVector(a,Vi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ha.setScalar(0),fa.setScalar(0),da.setScalar(0),ha.fromBufferAttribute(e,t),fa.fromBufferAttribute(e,n),da.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ha,r.x),o.addScaledVector(fa,r.y),o.addScaledVector(da,r.z),o}static isFrontFacing(e,t,n,s){return di.subVectors(n,t),ki.subVectors(e,t),di.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),di.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Xs.subVectors(r,n),ca.subVectors(e,n);let c=qs.dot(ca),l=Xs.dot(ca);if(c<=0&&l<=0)return t.copy(n);la.subVectors(e,s);let u=qs.dot(la),h=Xs.dot(la);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(qs,o);ua.subVectors(e,r);let m=qs.dot(ua),p=Xs.dot(ua);if(p>=0&&m<=p)return t.copy(r);let g=m*l-c*p;if(g<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Xs,a);let x=u*p-m*h;if(x<=0&&h-u>=0&&m-p>=0)return Yc.subVectors(r,s),a=(h-u)/(h-u+(m-p)),t.copy(s).addScaledVector(Yc,a);let _=1/(x+g+d);return o=g*_,a=d*_,t.copy(n).addScaledVector(qs,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},a0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function pa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ht=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=is){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ui.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ui.workingColorSpace){return this.r=e,this.g=t,this.b=n,ui.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ui.workingColorSpace){if(e=xl(e,1),t=xn(t,0,1),n=xn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=pa(o,r,e+1/3),this.g=pa(o,r,e),this.b=pa(o,r,e-1/3)}return ui.toWorkingColorSpace(this,s),this}setStyle(e,t=is){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=is){let n=a0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}copyLinearToSRGB(e){return this.r=Ko(e.r),this.g=Ko(e.g),this.b=Ko(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=is){return ui.fromWorkingColorSpace(gn.copy(this),e),Math.round(xn(gn.r*255,0,255))*65536+Math.round(xn(gn.g*255,0,255))*256+Math.round(xn(gn.b*255,0,255))}getHexString(e=is){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ui.workingColorSpace){ui.fromWorkingColorSpace(gn.copy(this),t);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ui.workingColorSpace){return ui.fromWorkingColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=is){ui.fromWorkingColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,s=gn.b;return e!==is?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(Jr);let n=Jo(ns.h,Jr.h,t),s=Jo(ns.s,Jr.s,t),r=Jo(ns.l,Jr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new ht;ht.NAMES=a0;var Rl=0,fo=class extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rl++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=mc,this.side=ya,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=_c,this.blendEquation=gc,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mc&&(n.blending=this.blending),this.side!==ya&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xc&&(n.blendSrc=this.blendSrc),this.blendDst!==_c&&(n.blendDst=this.blendDst),this.blendEquation!==gc&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==lo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wa=class extends fo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ks,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new U,$r=new xe,Xn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nc,this.updateRanges=[],this.gpuType=dl,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$r.fromBufferAttribute(this,t),$r.applyMatrix3(e),this.setXY(t,$r.x,$r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Fn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),n=Fn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),n=Fn(n,this.array),s=Fn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),n=Fn(n,this.array),s=Fn(s,this.array),r=Fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nc&&(e.usage=this.usage),e}};var Ca=class extends Xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ra=class extends Xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Xn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pl=0,Qn=new qn,ma=new rs,js=new U,Wn=new Hi,br=new Hi,sn=new U,Ht=class i extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pl++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_l(e)?Ra:Ca)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return ma.lookAt(e),ma.updateMatrix(),this.applyMatrix4(ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new lt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ho);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Wn.min,br.min),Wn.expandByPoint(sn),sn.addVectors(Wn.max,br.max),Wn.expandByPoint(sn)):(Wn.expandByPoint(br.min),Wn.expandByPoint(br.max))}Wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)sn.fromBufferAttribute(a,l),c&&(js.fromBufferAttribute(e,l),sn.add(js)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let H=0;H<n.count;H++)a[H]=new U,c[H]=new U;let l=new U,u=new U,h=new U,d=new xe,m=new xe,p=new xe,g=new U,x=new U;function _(H,J,$){l.fromBufferAttribute(n,H),u.fromBufferAttribute(n,J),h.fromBufferAttribute(n,$),d.fromBufferAttribute(r,H),m.fromBufferAttribute(r,J),p.fromBufferAttribute(r,$),u.sub(l),h.sub(l),m.sub(d),p.sub(d);let k=1/(m.x*p.y-p.x*m.y);isFinite(k)&&(g.copy(u).multiplyScalar(p.y).addScaledVector(h,-m.y).multiplyScalar(k),x.copy(h).multiplyScalar(m.x).addScaledVector(u,-p.x).multiplyScalar(k),a[H].add(g),a[J].add(g),a[$].add(g),c[H].add(x),c[J].add(x),c[$].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let H=0,J=v.length;H<J;++H){let $=v[H],k=$.start,L=$.count;for(let B=k,W=k+L;B<W;B+=3)_(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new U,b=new U,w=new U,D=new U;function F(H){w.fromBufferAttribute(s,H),D.copy(w);let J=a[H];y.copy(J),y.sub(w.multiplyScalar(w.dot(J))).normalize(),b.crossVectors(D,J);let k=b.dot(c[H])<0?-1:1;o.setXYZW(H,y.x,y.y,y.z,k)}for(let H=0,J=v.length;H<J;++H){let $=v[H],k=$.start,L=$.count;for(let B=k,W=k+L;B<W;B+=3)F(e.getX(B+0)),F(e.getX(B+1)),F(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,h=new U;if(e)for(let d=0,m=e.count;d<m;d+=3){let p=e.getX(d+0),g=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),m=0,p=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?m=c[g]*a.data.stride+a.offset:m=c[g]*u;for(let _=0;_<u;_++)d[p++]=l[m++]}return new Xn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],m=e(d,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zc=new qn,gs=new Ea,Kr=new ho,Jc=new U,Qr=new U,eo=new U,to=new U,ga=new U,no=new U,$c=new U,io=new U,Ar=class extends rs{constructor(e=new Ht,t=new wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){no.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(ga.fromBufferAttribute(h,e),o?no.addScaledVector(ga,u):no.addScaledVector(ga.sub(t),u))}t.add(no)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(Kr.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Kr,Jc)===null||gs.origin.distanceToSquared(Jc)>(e.far-e.near)**2))&&(Zc.copy(r).invert(),gs.copy(e.ray).applyMatrix4(Zc),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let x=d[p],_=o[x.materialIndex],v=Math.max(x.start,m.start),y=Math.min(a.count,Math.min(x.start+x.count,m.start+m.count));for(let b=v,w=y;b<w;b+=3){let D=a.getX(b),F=a.getX(b+1),H=a.getX(b+2);s=so(this,_,e,n,l,u,h,D,F,H),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let p=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let x=p,_=g;x<_;x+=3){let v=a.getX(x),y=a.getX(x+1),b=a.getX(x+2);s=so(this,o,e,n,l,u,h,v,y,b),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let x=d[p],_=o[x.materialIndex],v=Math.max(x.start,m.start),y=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let b=v,w=y;b<w;b+=3){let D=b,F=b+1,H=b+2;s=so(this,_,e,n,l,u,h,D,F,H),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let p=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let x=p,_=g;x<_;x+=3){let v=x,y=x+1,b=x+2;s=so(this,o,e,n,l,u,h,v,y,b),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Il(i,e,t,n,s,r,o,a){let c;if(e.side===cl?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ya,a),c===null)return null;io.copy(a),io.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(io);return l<t.near||l>t.far?null:{distance:l,point:io.clone(),object:i}}function so(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Qr),i.getVertexPosition(c,eo),i.getVertexPosition(l,to);let u=Il(i,e,t,n,Qr,eo,to,$c);if(u){let h=new U;_s.getBarycoord($c,Qr,eo,to,h),s&&(u.uv=_s.getInterpolatedAttribute(s,a,c,l,h,new xe)),r&&(u.uv1=_s.getInterpolatedAttribute(r,a,c,l,h,new xe)),o&&(u.normal=_s.getInterpolatedAttribute(o,a,c,l,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new U,materialIndex:0};_s.getNormal(Qr,eo,to,d.normal),u.face=d,u.barycoord=h}return u}var Li=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,m=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(h,2));function p(g,x,_,v,y,b,w,D,F,H,J){let $=b/F,k=w/H,L=b/2,B=w/2,W=D/2,q=F+1,le=H+1,Be=0,te=0,re=new U;for(let K=0;K<le;K++){let j=K*k-B;for(let He=0;He<q;He++){let at=He*$-L;re[g]=at*v,re[x]=j*y,re[_]=W,l.push(re.x,re.y,re.z),re[g]=0,re[x]=0,re[_]=D>0?1:-1,u.push(re.x,re.y,re.z),h.push(He/F),h.push(1-K/H),Be+=1}}for(let K=0;K<H;K++)for(let j=0;j<F;j++){let He=d+j+q*K,at=d+j+q*(K+1),We=d+(j+1)+q*(K+1),pt=d+(j+1)+q*K;c.push(He,at,pt),c.push(at,We,pt),te+=6}a.addGroup(m,te,J),m+=te,d+=Be}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ll(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=Ll(i[t]);for(let s in n)e[s]=n[s]}return e}var po=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,m=[],p=[],g=[],x=[];for(let _=0;_<u;_++){let v=_*d-o;for(let y=0;y<l;y++){let b=y*h-r;p.push(b,-v,0),g.push(0,0,1),x.push(y/a),x.push(1-_/c)}}for(let _=0;_<c;_++)for(let v=0;v<a;v++){let y=v+l*_,b=v+l*(_+1),w=v+1+l*(_+1),D=v+1+l*_;m.push(y,b,D),m.push(b,w,D)}this.setIndex(m),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ul=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dl=`#ifdef USE_ALPHAHASH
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
#endif`,Nl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ol=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bl=`#ifdef USE_AOMAP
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
#endif`,kl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vl=`#ifdef USE_BATCHING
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
#endif`,Hl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ql=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xl=`#ifdef USE_IRIDESCENCE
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
#endif`,jl=`#ifdef USE_BUMPMAP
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
#endif`,Yl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$l=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ql=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nu=`#define PI 3.141592653589793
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
} // validated`,iu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,su=`vec3 transformedNormal = objectNormal;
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
#endif`,ru=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ou=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,au=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lu="gl_FragColor = linearToOutputTexel( gl_FragColor );",uu=`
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
}`,hu=`#ifdef USE_ENVMAP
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
#endif`,fu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,du=`#ifdef USE_ENVMAP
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
#endif`,pu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mu=`#ifdef USE_ENVMAP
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
#endif`,gu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_u=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yu=`#ifdef USE_GRADIENTMAP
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
}`,bu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tu=`uniform bool receiveShadow;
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
#endif`,Eu=`#ifdef USE_ENVMAP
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
#endif`,Au=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pu=`PhysicalMaterial material;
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
#endif`,Iu=`struct PhysicalMaterial {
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
}`,Lu=`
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
#endif`,Uu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Du=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ou=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ku=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hu=`#if defined( USE_POINTS_UV )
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
#endif`,Gu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ju=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yu=`#ifdef USE_MORPHTARGETS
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
#endif`,Zu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ju=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$u=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ku=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,th=`#ifdef USE_NORMALMAP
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
#endif`,nh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ih=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,oh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ah=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ch=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ph=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xh=`float getShadowMask() {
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
}`,_h=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vh=`#ifdef USE_SKINNING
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
#endif`,yh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bh=`#ifdef USE_SKINNING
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
#endif`,Mh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Th=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ah=`#ifdef USE_TRANSMISSION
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
#endif`,wh=`#ifdef USE_TRANSMISSION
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
#endif`,Ch=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ph=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ih=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uh=`uniform sampler2D t2D;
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
}`,Dh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zh=`#include <common>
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
}`,Bh=`#if DEPTH_PACKING == 3200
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
}`,kh=`#define DISTANCE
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
}`,Vh=`#define DISTANCE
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
}`,Hh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wh=`uniform float scale;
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
}`,qh=`uniform vec3 diffuse;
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
}`,Xh=`#include <common>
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
}`,jh=`uniform vec3 diffuse;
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
}`,Yh=`#define LAMBERT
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
}`,Zh=`#define LAMBERT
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
}`,Jh=`#define MATCAP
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
}`,$h=`#define MATCAP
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
}`,Kh=`#define NORMAL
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
}`,Qh=`#define NORMAL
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
}`,ef=`#define PHONG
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
}`,tf=`#define PHONG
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
}`,nf=`#define STANDARD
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
}`,sf=`#define STANDARD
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
}`,rf=`#define TOON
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
}`,of=`#define TOON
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
}`,af=`uniform float size;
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
}`,cf=`uniform vec3 diffuse;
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
}`,lf=`#include <common>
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
}`,uf=`uniform vec3 color;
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
}`,hf=`uniform float rotation;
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
}`,ff=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Ul,alphahash_pars_fragment:Dl,alphamap_fragment:Nl,alphamap_pars_fragment:Fl,alphatest_fragment:Ol,alphatest_pars_fragment:zl,aomap_fragment:Bl,aomap_pars_fragment:kl,batching_pars_vertex:Vl,batching_vertex:Hl,begin_vertex:Gl,beginnormal_vertex:Wl,bsdfs:ql,iridescence_fragment:Xl,bumpmap_pars_fragment:jl,clipping_planes_fragment:Yl,clipping_planes_pars_fragment:Zl,clipping_planes_pars_vertex:Jl,clipping_planes_vertex:$l,color_fragment:Kl,color_pars_fragment:Ql,color_pars_vertex:eu,color_vertex:tu,common:nu,cube_uv_reflection_fragment:iu,defaultnormal_vertex:su,displacementmap_pars_vertex:ru,displacementmap_vertex:ou,emissivemap_fragment:au,emissivemap_pars_fragment:cu,colorspace_fragment:lu,colorspace_pars_fragment:uu,envmap_fragment:hu,envmap_common_pars_fragment:fu,envmap_pars_fragment:du,envmap_pars_vertex:pu,envmap_physical_pars_fragment:Eu,envmap_vertex:mu,fog_vertex:gu,fog_pars_vertex:xu,fog_fragment:_u,fog_pars_fragment:vu,gradientmap_pars_fragment:yu,lightmap_pars_fragment:bu,lights_lambert_fragment:Mu,lights_lambert_pars_fragment:Su,lights_pars_begin:Tu,lights_toon_fragment:Au,lights_toon_pars_fragment:wu,lights_phong_fragment:Cu,lights_phong_pars_fragment:Ru,lights_physical_fragment:Pu,lights_physical_pars_fragment:Iu,lights_fragment_begin:Lu,lights_fragment_maps:Uu,lights_fragment_end:Du,logdepthbuf_fragment:Nu,logdepthbuf_pars_fragment:Fu,logdepthbuf_pars_vertex:Ou,logdepthbuf_vertex:zu,map_fragment:Bu,map_pars_fragment:ku,map_particle_fragment:Vu,map_particle_pars_fragment:Hu,metalnessmap_fragment:Gu,metalnessmap_pars_fragment:Wu,morphinstance_vertex:qu,morphcolor_vertex:Xu,morphnormal_vertex:ju,morphtarget_pars_vertex:Yu,morphtarget_vertex:Zu,normal_fragment_begin:Ju,normal_fragment_maps:$u,normal_pars_fragment:Ku,normal_pars_vertex:Qu,normal_vertex:eh,normalmap_pars_fragment:th,clearcoat_normal_fragment_begin:nh,clearcoat_normal_fragment_maps:ih,clearcoat_pars_fragment:sh,iridescence_pars_fragment:rh,opaque_fragment:oh,packing:ah,premultiplied_alpha_fragment:ch,project_vertex:lh,dithering_fragment:uh,dithering_pars_fragment:hh,roughnessmap_fragment:fh,roughnessmap_pars_fragment:dh,shadowmap_pars_fragment:ph,shadowmap_pars_vertex:mh,shadowmap_vertex:gh,shadowmask_pars_fragment:xh,skinbase_vertex:_h,skinning_pars_vertex:vh,skinning_vertex:yh,skinnormal_vertex:bh,specularmap_fragment:Mh,specularmap_pars_fragment:Sh,tonemapping_fragment:Th,tonemapping_pars_fragment:Eh,transmission_fragment:Ah,transmission_pars_fragment:wh,uv_pars_fragment:Ch,uv_pars_vertex:Rh,uv_vertex:Ph,worldpos_vertex:Ih,background_vert:Lh,background_frag:Uh,backgroundCube_vert:Dh,backgroundCube_frag:Nh,cube_vert:Fh,cube_frag:Oh,depth_vert:zh,depth_frag:Bh,distanceRGBA_vert:kh,distanceRGBA_frag:Vh,equirect_vert:Hh,equirect_frag:Gh,linedashed_vert:Wh,linedashed_frag:qh,meshbasic_vert:Xh,meshbasic_frag:jh,meshlambert_vert:Yh,meshlambert_frag:Zh,meshmatcap_vert:Jh,meshmatcap_frag:$h,meshnormal_vert:Kh,meshnormal_frag:Qh,meshphong_vert:ef,meshphong_frag:tf,meshphysical_vert:nf,meshphysical_frag:sf,meshtoon_vert:rf,meshtoon_frag:of,points_vert:af,points_frag:cf,shadow_vert:lf,shadow_frag:uf,sprite_vert:hf,sprite_frag:ff},_e={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Kc={basic:{uniforms:On([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:On([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ht(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:On([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:On([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:On([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new ht(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:On([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:On([_e.points,_e.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:On([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:On([_e.common,_e.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:On([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:On([_e.sprite,_e.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:On([_e.common,_e.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:On([_e.lights,_e.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Kc.physical={uniforms:On([Kc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var xs=(1+Math.sqrt(5))/2,Ys=1/xs,Bd=[new U(-xs,Ys,0),new U(xs,Ys,0),new U(-Ys,0,xs),new U(Ys,0,xs),new U(0,xs,-Ys),new U(0,xs,Ys),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];var kd=new Float32Array(16),Vd=new Float32Array(9),Hd=new Float32Array(4);var Gd={[vc]:yc,[bc]:Tc,[Mc]:Ec,[lo]:Sc,[yc]:vc,[Tc]:bc,[Ec]:Mc,[Sc]:lo};var mo=class extends rs{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,m=(o-u)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new xe:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],r=[],o=[],a=new U,c=new qn;for(let m=0;m<=e;m++){let p=m/e;s[m]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(xn(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,p))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(xn(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],m*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wr=class extends ei{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*u-m*h+this.aX,l=d*h+m*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pa=class extends wr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Za(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,m*=u,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ro=new U,xa=new Za,_a=new Za,va=new Za,Qs=class extends ei{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(ro.subVectors(s[0],s[1]).add(s[0]),l=ro);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ro),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),m),g=Math.pow(h.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(u),m);g<1e-4&&(g=1),p<1e-4&&(p=g),x<1e-4&&(x=g),xa.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,p,g,x),_a.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,p,g,x),va.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,p,g,x)}else this.curveType==="catmullrom"&&(xa.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),_a.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),va.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(xa.calc(c),_a.calc(c),va.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qc(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function df(i,e){let t=1-i;return t*t*e}function pf(i,e){return 2*(1-i)*i*e}function mf(i,e){return i*i*e}function Mr(i,e,t,n){return df(i,e)+pf(i,t)+mf(i,n)}function gf(i,e){let t=1-i;return t*t*t*e}function xf(i,e){let t=1-i;return 3*t*t*i*e}function _f(i,e){return 3*(1-i)*i*i*e}function vf(i,e){return i*i*i*e}function Sr(i,e,t,n,s){return gf(i,e)+xf(i,t)+_f(i,n)+vf(i,s)}var go=class extends ei{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(e,s.x,r.x,o.x,a.x),Sr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends ei{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(e,s.x,r.x,o.x,a.x),Sr(e,s.y,r.y,o.y,a.y),Sr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xo=class extends ei{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends ei{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends ei{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Mr(e,s.x,r.x,o.x),Mr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends ei{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Mr(e,s.x,r.x,o.x),Mr(e,s.y,r.y,o.y),Mr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Qc(a,c.x,l.x,u.x,h.x),Qc(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Da=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:Qs,CubicBezierCurve:go,CubicBezierCurve3:Ia,EllipseCurve:wr,LineCurve:xo,LineCurve3:La,QuadraticBezierCurve:_o,QuadraticBezierCurve3:Ua,SplineCurve:vo}),Na=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Da[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Da[s.type]().fromJSON(s))}return this}},ti=class extends Na{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xo(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new _o(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new go(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new vo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new wr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var yo=class i extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new U,u=new xe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let m=n+h/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},os=class i extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],m=[],p=0,g=[],x=n/2,_=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(m,2));function v(){let b=new U,w=new U,D=0,F=(t-e)/n;for(let H=0;H<=r;H++){let J=[],$=H/r,k=$*(t-e)+e;for(let L=0;L<=s;L++){let B=L/s,W=B*c+a,q=Math.sin(W),le=Math.cos(W);w.x=k*q,w.y=-$*n+x,w.z=k*le,h.push(w.x,w.y,w.z),b.set(q,F,le).normalize(),d.push(b.x,b.y,b.z),m.push(B,1-$),J.push(p++)}g.push(J)}for(let H=0;H<s;H++)for(let J=0;J<r;J++){let $=g[J][H],k=g[J+1][H],L=g[J+1][H+1],B=g[J][H+1];e>0&&(u.push($,k,B),D+=3),t>0&&(u.push(k,L,B),D+=3)}l.addGroup(_,D,0),_+=D}function y(b){let w=p,D=new xe,F=new U,H=0,J=b===!0?e:t,$=b===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,x*$,0),d.push(0,$,0),m.push(.5,.5),p++;let k=p;for(let L=0;L<=s;L++){let W=L/s*c+a,q=Math.cos(W),le=Math.sin(W);F.x=J*le,F.y=x*$,F.z=J*q,h.push(F.x,F.y,F.z),d.push(0,$,0),D.x=q*.5+.5,D.y=le*.5*$+.5,m.push(D.x,D.y),p++}for(let L=0;L<s;L++){let B=w+L,W=k+L;b===!0?u.push(W,W+1,B):u.push(W+1,W,B),H+=3}l.addGroup(_,H,b===!0?1:2),_+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ot=class extends ti{constructor(e){super(e),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ti().fromJSON(s))}return this}},yf={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=c0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,d,m;if(n&&(r=Ef(i,e,r,t)),i.length>80*t){a=l=i[0],c=u=i[1];for(let p=t;p<s;p+=t)h=i[p],d=i[p+1],h<a&&(a=h),d<c&&(c=d),h>l&&(l=h),d>u&&(u=d);m=Math.max(l-a,u-c),m=m!==0?32767/m:0}return Cr(r,o,t,a,c,m,0),o}};function c0(i,e,t,n,s){let r,o;if(s===Ff(i,e,t,n)>0)for(r=e;r<t;r+=n)o=e0(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=e0(r,i[r],i[r+1],o);return o&&So(o,o.next)&&(Pr(o),o=o.next),o}function vs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(So(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Pr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Cr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Pf(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Mf(i,n,s,r):bf(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Pr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Sf(vs(i),e,t),Cr(i,e,t,n,s,r,2)):o===2&&Tf(i,e,t,n,s,r):Cr(vs(i),e,t,n,s,r,1);break}}}function bf(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=m&&Zs(s,a,r,c,o,l,p.x,p.y)&&Dt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Mf(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Dt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,m=a<c?a<l?a:l:c<l?c:l,p=u<h?u<d?u:d:h<d?h:d,g=a>c?a>l?a:l:c>l?c:l,x=u>h?u>d?u:d:h>d?h:d,_=Fa(m,p,e,t,n),v=Fa(g,x,e,t,n),y=i.prevZ,b=i.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=m&&y.x<=g&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&Zs(a,u,c,h,l,d,y.x,y.y)&&Dt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=m&&b.x<=g&&b.y>=p&&b.y<=x&&b!==s&&b!==o&&Zs(a,u,c,h,l,d,b.x,b.y)&&Dt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=m&&y.x<=g&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&Zs(a,u,c,h,l,d,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=m&&b.x<=g&&b.y>=p&&b.y<=x&&b!==s&&b!==o&&Zs(a,u,c,h,l,d,b.x,b.y)&&Dt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Sf(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!So(s,r)&&l0(s,n,n.next,r)&&Rr(s,r)&&Rr(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Pr(n),Pr(n.next),n=i=r),n=n.next}while(n!==i);return vs(n)}function Tf(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Uf(o,a)){let c=u0(o,a);o=vs(o,o.next),c=vs(c,c.next),Cr(o,e,t,n,s,r,0),Cr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ef(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=c0(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Lf(l));for(s.sort(Af),r=0;r<s.length;r++)t=wf(s[r],t);return t}function Af(i,e){return i.x-e.x}function wf(i,e){let t=Cf(i,e);if(!t)return e;let n=u0(t,i);return vs(n,n.next),vs(t,t.next)}function Cf(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Zs(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),Rr(t,i)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&Rf(s,t)))&&(s=t,u=h)),t=t.next;while(t!==a);return s}function Rf(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function Pf(i,e,t,n){let s=i;do s.z===0&&(s.z=Fa(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,If(s)}function If(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function Fa(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Lf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zs(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Uf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Df(i,e)&&(Rr(i,e)&&Rr(e,i)&&Nf(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||So(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function So(i,e){return i.x===e.x&&i.y===e.y}function l0(i,e,t,n){let s=ao(Dt(i,e,t)),r=ao(Dt(i,e,n)),o=ao(Dt(t,n,i)),a=ao(Dt(t,n,e));return!!(s!==r&&o!==a||s===0&&oo(i,t,e)||r===0&&oo(i,n,e)||o===0&&oo(t,i,n)||a===0&&oo(t,e,n))}function oo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ao(i){return i>0?1:i<0?-1:0}function Df(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&l0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Rr(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function Nf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function u0(i,e){let t=new Oa(i.i,i.x,i.y),n=new Oa(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function e0(i,e,t,n){let s=new Oa(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oa(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ff(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ss=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];t0(e),n0(n,e);let o=e.length;t.forEach(t0);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,n0(n,t[c]);let a=yf.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function t0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function n0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Gi=class i extends Ht{constructor(e=new Ot([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:m-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Of,y,b=!1,w,D,F,H;_&&(y=_.getSpacedPoints(u),b=!0,d=!1,w=_.computeFrenetFrames(u,!1),D=new U,F=new U,H=new U),d||(x=0,m=0,p=0,g=0);let J=a.extractPoints(l),$=J.shape,k=J.holes;if(!ss.isClockWise($)){$=$.reverse();for(let X=0,ne=k.length;X<ne;X++){let oe=k[X];ss.isClockWise(oe)&&(k[X]=oe.reverse())}}let B=ss.triangulateShape($,k),W=$;for(let X=0,ne=k.length;X<ne;X++){let oe=k[X];$=$.concat(oe)}function q(X,ne,oe){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(ne,oe)}let le=$.length,Be=B.length;function te(X,ne,oe){let we,R,z,se=X.x-ne.x,ge=X.y-ne.y,E=oe.x-X.x,C=oe.y-X.y,A=se*se+ge*ge,S=se*C-ge*E;if(Math.abs(S)>Number.EPSILON){let P=Math.sqrt(A),V=Math.sqrt(E*E+C*C),Y=ne.x-ge/P,he=ne.y+se/P,st=oe.x-C/V,ze=oe.y+E/V,$e=((st-Y)*C-(ze-he)*E)/(se*C-ge*E);we=Y+se*$e-X.x,R=he+ge*$e-X.y;let Qe=we*we+R*R;if(Qe<=2)return new xe(we,R);z=Math.sqrt(Qe/2)}else{let P=!1;se>Number.EPSILON?E>Number.EPSILON&&(P=!0):se<-Number.EPSILON?E<-Number.EPSILON&&(P=!0):Math.sign(ge)===Math.sign(C)&&(P=!0),P?(we=-ge,R=se,z=Math.sqrt(A)):(we=se,R=ge,z=Math.sqrt(A/2))}return new xe(we/z,R/z)}let re=[];for(let X=0,ne=W.length,oe=ne-1,we=X+1;X<ne;X++,oe++,we++)oe===ne&&(oe=0),we===ne&&(we=0),re[X]=te(W[X],W[oe],W[we]);let K=[],j,He=re.concat();for(let X=0,ne=k.length;X<ne;X++){let oe=k[X];j=[];for(let we=0,R=oe.length,z=R-1,se=we+1;we<R;we++,z++,se++)z===R&&(z=0),se===R&&(se=0),j[we]=te(oe[we],oe[z],oe[se]);K.push(j),He=He.concat(j)}for(let X=0;X<x;X++){let ne=X/x,oe=m*Math.cos(ne*Math.PI/2),we=p*Math.sin(ne*Math.PI/2)+g;for(let R=0,z=W.length;R<z;R++){let se=q(W[R],re[R],we);xt(se.x,se.y,-oe)}for(let R=0,z=k.length;R<z;R++){let se=k[R];j=K[R];for(let ge=0,E=se.length;ge<E;ge++){let C=q(se[ge],j[ge],we);xt(C.x,C.y,-oe)}}}let at=p+g;for(let X=0;X<le;X++){let ne=d?q($[X],He[X],at):$[X];b?(F.copy(w.normals[0]).multiplyScalar(ne.x),D.copy(w.binormals[0]).multiplyScalar(ne.y),H.copy(y[0]).add(F).add(D),xt(H.x,H.y,H.z)):xt(ne.x,ne.y,0)}for(let X=1;X<=u;X++)for(let ne=0;ne<le;ne++){let oe=d?q($[ne],He[ne],at):$[ne];b?(F.copy(w.normals[X]).multiplyScalar(oe.x),D.copy(w.binormals[X]).multiplyScalar(oe.y),H.copy(y[X]).add(F).add(D),xt(H.x,H.y,H.z)):xt(oe.x,oe.y,h/u*X)}for(let X=x-1;X>=0;X--){let ne=X/x,oe=m*Math.cos(ne*Math.PI/2),we=p*Math.sin(ne*Math.PI/2)+g;for(let R=0,z=W.length;R<z;R++){let se=q(W[R],re[R],we);xt(se.x,se.y,h+oe)}for(let R=0,z=k.length;R<z;R++){let se=k[R];j=K[R];for(let ge=0,E=se.length;ge<E;ge++){let C=q(se[ge],j[ge],we);b?xt(C.x,C.y+y[u-1].y,y[u-1].x+oe):xt(C.x,C.y,h+oe)}}}We(),pt();function We(){let X=s.length/3;if(d){let ne=0,oe=le*ne;for(let we=0;we<Be;we++){let R=B[we];$t(R[2]+oe,R[1]+oe,R[0]+oe)}ne=u+x*2,oe=le*ne;for(let we=0;we<Be;we++){let R=B[we];$t(R[0]+oe,R[1]+oe,R[2]+oe)}}else{for(let ne=0;ne<Be;ne++){let oe=B[ne];$t(oe[2],oe[1],oe[0])}for(let ne=0;ne<Be;ne++){let oe=B[ne];$t(oe[0]+le*u,oe[1]+le*u,oe[2]+le*u)}}n.addGroup(X,s.length/3-X,0)}function pt(){let X=s.length/3,ne=0;Ct(W,ne),ne+=W.length;for(let oe=0,we=k.length;oe<we;oe++){let R=k[oe];Ct(R,ne),ne+=R.length}n.addGroup(X,s.length/3-X,1)}function Ct(X,ne){let oe=X.length;for(;--oe>=0;){let we=oe,R=oe-1;R<0&&(R=X.length-1);for(let z=0,se=u+x*2;z<se;z++){let ge=le*z,E=le*(z+1),C=ne+we+ge,A=ne+R+ge,S=ne+R+E,P=ne+we+E;ft(C,A,S,P)}}}function xt(X,ne,oe){c.push(X),c.push(ne),c.push(oe)}function $t(X,ne,oe){At(X),At(ne),At(oe);let we=s.length/3,R=v.generateTopUV(n,s,we-3,we-2,we-1);Ke(R[0]),Ke(R[1]),Ke(R[2])}function ft(X,ne,oe,we){At(X),At(ne),At(we),At(ne),At(oe),At(we);let R=s.length/3,z=v.generateSideWallUV(n,s,R-6,R-3,R-2,R-1);Ke(z[0]),Ke(z[1]),Ke(z[3]),Ke(z[1]),Ke(z[2]),Ke(z[3])}function At(X){s.push(c[X*3+0]),s.push(c[X*3+1]),s.push(c[X*3+2])}function Ke(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return zf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Da[s.type]().fromJSON(s)),new i(n,e.options)}},Of={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new xe(r,o),new xe(a,c),new xe(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],m=e[s*3+1],p=e[s*3+2],g=e[r*3],x=e[r*3+1],_=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new xe(o,1-c),new xe(l,1-h),new xe(d,1-p),new xe(g,1-_)]:[new xe(a,1-c),new xe(u,1-h),new xe(m,1-p),new xe(x,1-_)]}};function zf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ir=class i extends Ht{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,d=(t-e)/s,m=new U,p=new xe;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){let _=r+x/n*o;m.x=h*Math.cos(_),m.y=h*Math.sin(_),c.push(m.x,m.y,m.z),l.push(0,0,1),p.x=(m.x/t+1)/2,p.y=(m.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let g=0;g<s;g++){let x=g*(n+1);for(let _=0;_<n;_++){let v=_+x,y=v,b=v+n+1,w=v+n+2,D=v+1;a.push(y,b,D),a.push(b,w,D)}}this.setIndex(a),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},jn=class i extends Ht{constructor(e=new Ot([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(r,3)),this.setAttribute("uv",new lt(o,2));function l(u){let h=s.length/3,d=u.extractPoints(t),m=d.shape,p=d.holes;ss.isClockWise(m)===!1&&(m=m.reverse());for(let x=0,_=p.length;x<_;x++){let v=p[x];ss.isClockWise(v)===!0&&(p[x]=v.reverse())}let g=ss.triangulateShape(m,p);for(let x=0,_=p.length;x<_;x++){let v=p[x];m=m.concat(v)}for(let x=0,_=m.length;x<_;x++){let v=m[x];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let x=0,_=g.length;x<_;x++){let v=g[x],y=v[0]+h,b=v[1]+h,w=v[2]+h;n.push(y,b,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Bf(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Bf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var er=class i extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new U,d=new U,m=[],p=[],g=[],x=[];for(let _=0;_<=n;_++){let v=[],y=_/n,b=0;_===0&&o===0?b=.5/t:_===n&&c===Math.PI&&(b=-.5/t);for(let w=0;w<=t;w++){let D=w/t;h.x=-e*Math.cos(s+D*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(s+D*r)*Math.sin(o+y*a),p.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),x.push(D+b,1-y),v.push(l++)}u.push(v)}for(let _=0;_<n;_++)for(let v=0;v<t;v++){let y=u[_][v+1],b=u[_][v],w=u[_+1][v],D=u[_+1][v+1];(_!==0||o>0)&&m.push(y,b,D),(_!==n-1||c<Math.PI)&&m.push(b,w,D)}this.setIndex(m),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var tr=class i extends Ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new U,h=new U,d=new U;for(let m=0;m<=n;m++)for(let p=0;p<=s;p++){let g=p/s*r,x=m/n*Math.PI*2;h.x=(e+t*Math.cos(x))*Math.cos(g),h.y=(e+t*Math.cos(x))*Math.sin(g),h.z=t*Math.sin(x),a.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let p=1;p<=s;p++){let g=(s+1)*m+p-1,x=(s+1)*(m-1)+p-1,_=(s+1)*(m-1)+p,v=(s+1)*m+p;o.push(g,x,v),o.push(x,_,v)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var bo=class extends fo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ks,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function co(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function kf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var nr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},za=class extends nr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rc:r=e,a=2*t-n;break;case Pc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rc:o=e,c=2*n-t;break;case Pc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,p=(n-t)/(s-t),g=p*p,x=g*p,_=-d*x+2*d*g-d*p,v=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*p+1,y=(-1-m)*x+(1.5+m)*g+.5*p,b=m*x-m*g;for(let w=0;w!==a;++w)r[w]=_*o[u+w]+v*o[l+w]+y*o[c+w]+b*o[h+w];return r}},Ba=class extends nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},ka=class extends nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=co(t,this.TimeBufferType),this.values=co(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:co(e.times,Array),values:co(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new za(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case uo:t=this.InterpolantFactoryMethodDiscrete;break;case ba:t=this.InterpolantFactoryMethodLinear;break;case Zo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return Zo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&kf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,m=h+n;for(let p=0;p!==n;++p){let g=t[h+p];if(g!==t[d+p]||g!==t[m+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[h+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=ba;var ys=class extends pi{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=uo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends pi{};Va.prototype.ValueTypeName="color";var Ha=class extends pi{};Ha.prototype.ValueTypeName="number";var Ga=class extends nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ii.slerpFlat(r,0,o,l-a,o,l,c);return r}},Mo=class extends pi{InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends pi{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=uo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends pi{};Wa.prototype.ValueTypeName="vector";var qa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let m=l[h],p=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return p}return null}}},Vf=new qa,Xa=class{constructor(e){this.manager=e!==void 0?e:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ja="\\[\\]\\.:\\/",Hf=new RegExp("["+Ja+"]","g"),$a="[^"+Ja+"]",Gf="[^"+Ja.replace("\\.","")+"]",Wf=/((?:WC+[\/:])*)/.source.replace("WC",$a),qf=/(WCOD+)?/.source.replace("WCOD",Gf),Xf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$a),jf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$a),Yf=new RegExp("^"+Wf+qf+Xf+jf+"$"),Zf=["material","materials","bones","map"],ja=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hf,"")}static parseTrackName(e){let t=Yf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=ja;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wd=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:i0}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=i0);var Lr=new U;function ii(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Lr.copy(e),Lr[n]=0,Lr.normalize();let l=.5*o/(o+a),u=1-Lr.angleTo(i)/c;return Math.sign(Lr[t])===1?u*l:a/(o+a)+l+l*(1-u)}var To=class extends Li{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,p=new U,g=.5/s;for(let x=0,_=0;x<u.length;x+=3,_+=2)switch(a.fromArray(u,x),c.copy(a),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[x+0]=l.x*Math.sign(a.x)+c.x*r,u[x+1]=l.y*Math.sign(a.y)+c.y*r,u[x+2]=l.z*Math.sign(a.z)+c.z*r,h[x+0]=c.x,h[x+1]=c.y,h[x+2]=c.z,Math.floor(x/m)){case 0:p.set(1,0,0),d[_+0]=ii(p,c,"z","y",r,n),d[_+1]=1-ii(p,c,"y","z",r,t);break;case 1:p.set(-1,0,0),d[_+0]=1-ii(p,c,"z","y",r,n),d[_+1]=1-ii(p,c,"y","z",r,t);break;case 2:p.set(0,1,0),d[_+0]=1-ii(p,c,"x","z",r,e),d[_+1]=ii(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),d[_+0]=1-ii(p,c,"x","z",r,e),d[_+1]=1-ii(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),d[_+0]=1-ii(p,c,"x","y",r,e),d[_+1]=1-ii(p,c,"y","x",r,t);break;case 5:p.set(0,0,-1),d[_+0]=ii(p,c,"x","y",r,e),d[_+1]=1-ii(p,c,"y","x",r,t);break}}};var{sin:T,cos:N,sqrt:Yn,abs:Rt,max:tt,min:sr,PI:I,exp:h0,pow:Eo}=Math,pe=2*I,zn=(i,e=0,t=1)=>tt(e,sr(t,i)),_t=(i,e,t)=>i+(e-i)*t,ve=(i=0,e=0,t=0)=>new U(i,e,t);function Ze(i){return i=zn(i),i*i*(3-2*i)}var as=(i,e)=>Math.sign(i)*Eo(Rt(i),e);function ye(i,e="",t=0,n=0,s=0){let r=new mo;return r.position.set(t,n,s),r.name=e,i?.add(r),r}var f0=new bo({vertexColors:!0,roughness:.82});function Ce(i,e,t,n=0,s=0,r=0){e.index||e.setIndex(Array.from({length:e.attributes.position.count},(l,u)=>u)),e.attributes.normal||e.computeVertexNormals(),e.deleteAttribute("uv"),e.clearGroups();let o=e.attributes.position,a=new Float32Array(o.count*3);if(typeof t=="function")for(let l=0;l<o.count;l++)t(o.getX(l),o.getY(l),o.getZ(l),l).toArray(a,l*3);else{let l=new ht(t);for(let u=0;u<o.count;u++)l.toArray(a,u*3)}e.setAttribute("color",new Xn(a,3));let c=new Ar(e,f0);return c.position.set(n,s,r),i.add(c),c}var Ms=1;function Ka(i,e){let t=Ms;try{return Ms=i,e()}finally{Ms=t}}var Ss=(i,e)=>Ms===1?i:Math.max(e,Math.round(i*Ms));function M(i,e,t,n,s,r,o=r,a=r,c=14){c=Ss(c,6);let l=new er(1,c,tt(Ms<.6?4:6,Math.floor(c*.67)));return l.scale(r,o,a),Ce(i,l,e,t,n,s)}function f(i,e,t,n,s,r,o,a,c=0){return Ce(i,c&&Ms>.64?new To(r,o,a,1,c):new Li(r,o,a),e,t,n,s)}function ke(i,e,t,n,s,r,o,a=28,c=pe){return Ce(i,new tr(r,o,Ss(7,4),Ss(a,9),c),e,t,n,s)}function dt(i,e,t,n=!0,s=new Ht){let r=n?i:i+1,o=s.attributes.position?.array||new Float32Array(r*(e+1)*3);for(let a=0,c=0;a<=e;a++)for(let l=0;l<r;l++,c+=3){let u=t(l/i,a/e,l,a);o[c]=u[0],o[c+1]=u[1],o[c+2]=u[2]}if(!s.index){let a=[];for(let c=0;c<e;c++)for(let l=0;l<i;l++){let u=r*c+l,h=r*c+(l+1)%r;a.push(u,h,u+r,h,h+r,u+r)}s.setIndex(a),s.setAttribute("position",new Xn(o,3))}return s.attributes.position.needsUpdate=!0,s.computeVertexNormals(),s}function Ui(i,e){let t=i.length-1,n=zn(e)*t,s=sr(t-1,Math.floor(n)),r=n-s,o=i[tt(0,s-1)],a=i[s],c=i[s+1],l=i[sr(t,s+2)];return a.map((u,h)=>{let d=c[h],m=(d-o[h])*.5,p=(l[h]-u)*.5;return u+r*(m+r*(3*(d-u)-2*m-p+r*(2*(u-d)+m+p)))})}function G(i,e,t,n=28,s=2,r=1,o=null){n=Ss(n,8),s=Ss(s,1);let a=t.map(([h,d,m=d,p=0,g=0])=>[h,d,m,p,g]),c=(a.length-1)*s,l=Array.from({length:c+1},(h,d)=>Ui(a,d/c)),u=dt(n,c,(h,d,m,p)=>{let[g,x,_,v,y]=l[p],b=pe*h,w=[y+tt(1e-5,x)*as(T(b),r),g,v+tt(1e-5,_)*as(N(b),r)];return o?o(...w,b,d):w});return Ce(i,u,e)}function Ge(i,e,t,n=[0,0,1],s=10,r=3){s=Ss(s,4),r=Ss(r,1);let o=t.map(([h,d,m,p,g=p])=>[h,d,m,p,g]),a=(o.length-1)*r,c=Array.from({length:a+1},(h,d)=>Ui(o,d/a)),l=ve(...n).normalize(),u=c.map((h,d)=>{let m=ve(...c[sr(a,d+1)]).sub(ve(...c[tt(0,d-1)])).normalize();Rt(m.dot(l))>.999&&(l=Rt(m.x)<.95?ve(1,0,0):ve(0,1,0));let p=ve().crossVectors(m,l).normalize(),g=ve().crossVectors(p,m).normalize();return l=g,[p,g]});return Ce(i,dt(s,a,(h,d,m,p)=>{let[g,x,_,v,y]=c[p],[b,w]=u[p],D=T(pe*h)*tt(1e-5,v),F=N(pe*h)*tt(1e-5,y);return[g+b.x*D+w.x*F,x+b.y*D+w.y*F,_+b.z*D+w.z*F]}),e)}function Q(i,e,t,n=.003,s=8,r=2){return Ge(i,e,t.map(o=>[...o,n]),[0,0,1],s,r)}function Wi(i){for(let l of i.children.slice())l.isGroup&&Wi(l);let e=i.children.filter(l=>l.isMesh&&!l.userData.flex);if(!e.length)return;let t=0,n=0;for(let l of e)t+=l.geometry.attributes.position.count,n+=l.geometry.index.count;let s=new Ht;for(let l of["position","normal","color"])s.setAttribute(l,new Xn(new Float32Array(3*t),3));let r=new(t>65535?Uint32Array:Uint16Array)(n),o=0,a=0;for(let l of e){l.updateMatrix(),l.geometry.applyMatrix4(l.matrix);let u=l.geometry;for(let h in s.attributes)s.attributes[h].array.set(u.attributes[h].array,3*a);for(let h of u.index.array)r[o++]=h+a;a+=u.attributes.position.count,i.remove(l),u.dispose()}s.setIndex(new Xn(r,1));let c=new Ar(s,f0);c.name=i.name+"_malla",i.add(c)}function Ao(i,e,t,n){let s=Ce(i,e,t);return s.frustumCulled=!1,s.userData.flex=!0,s.name=n,s}function si(i,e){let{position:t,color:n}=i.geometry.attributes,s=new ht;for(let r=0;r<t.count;r++)e(s.fromBufferAttribute(n,r),t.getX(r),t.getY(r),t.getZ(r),r).toArray(n.array,r*3);return i}var Co="#103b46",cn="#ffba39",_n="#1f3649",Es="#e0f3dc",Ts="#102a36",m0="#fff1dc",g0="#12635c",wo="#0b524e",Ro="#edc28b";function Ur(i){return i.perfil?.oficio==="operador"||i.perfil?.oficio==="libreria"}var d0=[{tipo:"polo",contraste:"#18616b",pantalon:"#2f4254",manga:"corta",banda:.219},{tipo:"polar",contraste:"#247078",pantalon:"#2e4553",manga:"larga",banda:.191},{tipo:"cargo",contraste:"#245565",pantalon:"#374856",manga:"corta",banda:.209},{tipo:"parka",contraste:"#23585a",pantalon:"#24354a",manga:"larga",banda:.202},{tipo:"lluvia",contraste:"#17616b",pantalon:"#324759",manga:"larga",banda:.154},{tipo:"camisa",contraste:"#277074",pantalon:"#42525a",manga:"vuelta",banda:.207},{tipo:"aviador",contraste:"#295463",pantalon:"#293f4a",manga:"larga",banda:.237},{tipo:"chaleco",contraste:"#1b6569",pantalon:"#314051",manga:"larga",banda:.191},{tipo:"jardinera",contraste:"#2b6567",pantalon:"#20424c",manga:"vuelta",banda:.201},{tipo:"pista",contraste:"#207783",pantalon:"#253648",manga:"larga",banda:.176}],Jf={tipo:"delantal",contraste:g0,pantalon:"#29374a",manga:"vuelta"},Qa=i=>i.perfil.oficio==="libreria"?Jf:d0[i.perfil.variante]||d0[0];function p0(i,e,t,n,s,r,o,a){let c=new Ot;c.moveTo(23,-3),c.lineTo(59,-3),c.quadraticCurveTo(79,-3,79,-23),c.lineTo(79,-59),c.quadraticCurveTo(79,-79,59,-79),c.lineTo(23,-79),c.quadraticCurveTo(3,-79,3,-59),c.lineTo(3,-23),c.quadraticCurveTo(3,-3,23,-3);let l=new ti;l.moveTo(27,-20),l.quadraticCurveTo(20,-20,20,-27),l.lineTo(20,-55),l.quadraticCurveTo(20,-62,27,-62),l.lineTo(55,-62),l.quadraticCurveTo(62,-62,62,-55),l.lineTo(62,-27),l.quadraticCurveTo(62,-20,55,-20),l.lineTo(48,-20),l.lineTo(48,-37),l.lineTo(41,-33),l.lineTo(34,-37),l.lineTo(34,-20),l.closePath(),c.holes.push(l);let u=new Ot;u.moveTo(39,-48),u.lineTo(62,-48),u.lineTo(91,-82),u.lineTo(68,-82),u.closePath();for(let[h,d,m]of[[c,"#ffffff",.006],[u,cn,.0095]]){let p=new jn(h,o?5:2),g=p.attributes.position;for(let x=0;x<g.count;x++){let _=t+r*(g.getX(x)-47)*s/88,v=n+(g.getY(x)+42)*s/88;g.setXYZ(x,_,v,r*(e(_,v)+a+m))}p.computeVertexNormals(),Ce(i,p,d)}}function x0(i,e,t){let{tipo:n,contraste:s,pantalon:r,banda:o}=Qa(t),{medio:a,lejano:c}=t.perfil,l=!a&&!c,u=n==="delantal",h=u||n==="jardinera",d=n==="chaleco"||n==="parka",m=(e?1.09:1)*(d?1.047:1),p=(e?1.065:1)*(d?1.04:1),g=c?12:a?22:38;G(i,r,[[-.089,.066,.058],[-.049,.17,.115],[-.01,.201,.145],[.091,.2,.147],[.128,.159,.119]],30,2,.88),G(i,t.skin,[[.42,.097,.096],[.51,.079,.074],[.593,.075,.07],[.64,.068,.063]],22,2);let x=[[0,.176,.138],[.014,.202,.154],[.049,.212,.161],[.077,.22,.169],[.119,.221,.171],[.188,.211,.164],[.243,.208,.16],[.305,.212,.163],[.359,.217,.162],[.401,.221,.155],[.428,.223,.144],[.452,.215,.134],[.472,.195,.12],[.489,.16,.107],[.501,.126,.095],[.505,.073,.072]];function _(L){let B=1;for(;B<x.length-1&&L>x[B][0];)B++;let W=x[B-1],q=x[B],le=zn((L-W[0])/(q[0]-W[0]));return[m*_t(W[1],q[1],le),p*_t(W[2],q[2],le)]}function v(L,B){let[W,q]=_(B);return q*Math.sqrt(tt(0,1-(L/W)**2))}function y(L,B,W,q=0,le=I,Be=0){let te=[B,...x.map(j=>j[0]).filter(j=>j>B&&j<W),W],re=Math.ceil(g*le/I),K=dt(re,te.length-1,(j,He,at,We)=>{let pt=te[We],Ct=(2*j-1)*le+Be,[xt,$t]=_(pt);return[(xt+q)*T(Ct),pt,($t+q)*N(Ct)]},le===I);return Ce(i,K,L)}function b(L,B,W,q,le,Be=.005,te=1){return Ce(i,dt(c?3:7,le>.06?4:1,(re,K)=>{let j=B+te*(re-.5)*q,He=W+(K-.5)*le;return[j,He,te*(v(j,He)+Be)]},!1),L)}function w(L,B,W,q,le=.009){M(i,L,B,W,v(B,W)+le,q,q,.004,10)}function D(L,B,W,q=.005,le=1){Q(i,L,B.map(([Be,te])=>[Be,te,le*(v(Be,te)+q)]),W,7,2)}let F=y(u?m0:h?s:Co,0,.505);si(F,(L,B,W)=>L.multiplyScalar(.78+.22*Ze(W/.1)-.26*Ze((W-.392)/.115)));let H=ke(i,u?"#e9c89d":Ts,0,.496,0,.089,.014,28);if(H.rotation.x=I/2-.2,n==="polo"||n==="camisa"||u)for(let L of[-1,1])Ge(i,u?"#ffe4b4":s,[[.141*L,.475,.018,.015],[.102*L,.489,.078,.041,.023],[.08*L,.462,.117,.041,.013],[.06*L,.427,.148,.021,.009],[.049*L,.416,.152,.001]],[0,0,1],12,3);else if(n==="lluvia"){M(i,s,0,.408,-.123,.187,.105,.116,23);let L=ke(i,Co,0,.478,-.031,.13,.034,29);L.rotation.x=I/2-.26,L.scale.x=1.12,l&&Q(i,cn,[[-.156,.405,-.182],[-.09,.385,-.229],[0,.375,-.235],[.09,.385,-.229],[.156,.405,-.182]],.004)}else h||(G(i,s,[[.447,.125,.132],[.467,.135,.141],[.504,.133,.124],[.518,.118,.114],[.517,.09,.089]],28,2),l&&G(i,Ts,[[.506,.133,.125],[.513,.131,.121]],28,1));if(h){let L=u?g0:Co;y(L,0,.206,.008,u?1.33:I),y(L,.195,.412,.008,.773),u||y(L,.195,.412,.008,.773,I),y(L,.105,.145,.011);for(let B of[-1,1]){let W=[[.113*B,.39,.139],[.121*B,.45,.123],[.135*B,.489,.079],[.135*B,.504,0],[.135*B,.489,-.079]];if(u)for(let q=0;q<12;q++){let le=_t(.123,-.124,q/11)*B,Be=_t(.466,.126,q/11);W.push([le,Be,-v(le,Be)-.009-(B===1?.008:0)])}else W.push([.121*B,.45,-.123],[.113*B,.39,-.139]);Ge(i,L,W.map(q=>[...q,.02,.008]),[0,0,1],10,2),w(cn,.113*B,.398,.012,.016)}if(u){if(b(wo,0,.178,.242,.099,.021),b(Ro,0,.224,.234,.006,.025),b("#fff1cf",0,.336,.153,.062,.016),c&&b(wo,0,.336,.068,.01,.021),!c){for(let B of[[[-.045,.353],[-.045,.32],[-.025,.32]],[[-.013,.344],[-.013,.32]],[[-.016,.35],[-.009,.358]],[[.001,.319],[.018,.353],[.034,.319]],[[.008,.331],[.029,.331]]])D(wo,B,.0032,.02);for(let[B,W]of[[-.087,"#eb7959"],[-.065,"#edc28b"]])D(W,[[B,.223],[B-.006,.262]],.007,.016),w(wo,B-.006,.262,.006,.018);D(Ro,[[.046,.134],[.046,.214]],.002,.025)}return}}else{if(y(Ts,.014,n==="aviador"?.077:.053,.004),(n==="polar"||n==="aviador"||n==="pista")&&y(s,.418,.49,.004),d&&l){for(let L of[.112,.265,.401])y(Ts,L,L+.006,.003);for(let L of[.072,.139,.276,.417])y(s,L,L+.004,.003)}if(n==="pista"||n==="lluvia")for(let L of[-1,1])D(s,[[.143*L,.056],[.174*L,.167],[.169*L,.252],[.176*L,.336],[.156*L,.451]],.021),l&&D(Es,[[.146*L,.256],[.156*L,.337],[.14*L,.449]],.004,.009)}let J=h?.015:.007,$=n==="lluvia"||n==="cargo"||n==="pista";if(y(cn,o-.019,o+.019,J),c||y(Es,o-.004,o+.004,J+.0017),$&&y(cn,o+.032,o+.044,J),n==="camisa"||n==="polo"){let L=n==="camisa"?.055:.323;if(b(s,0,(L+.461)*.5,.029,.461-L,.009),!c)for(let B=.418;B>L;B-=.07)w("#fff0c7",0,B,.007,.013)}else if(!h){let B=[[0,.034],[0,.085],[0,.145],[0,.225],[0,.32],[0,.4],[0,.428],[0,n==="lluvia"?.453:.477]];D(Ts,B,.011,.009),l&&D("#669297",B,.0026,.019),c||(w(cn,0,.413,.009,.024),f(i,cn,0,.394,v(0,.394)+.021,.013,.032,.008))}if(!c)for(let L of[-1,1])if(n==="cargo"||h||n==="camisa"){let B=.094*L;b(s,B,.119,.121,.112,.016),b(Ts,B,.146,.123,.024,.018),b("#39717a",B,.151,.125,.028,.021),l&&w(cn,B,.147,.005,.025)}else{let B=[[.081*L,o-.039],[.115*L,o-.072],[.152*L,o-.095]];D(Ts,B,.011),l&&D(s,B,.004,.014)}p0(i,v,.098,.344,.079,1,l,h?.011:0),p0(i,v,0,n==="lluvia"?.259:.334,n==="lluvia"?.106:.144,-1,l,h?.011:0);let k=h?-.074:-.095;if(b("#fff5db",k,.336,.075,.088,J+.006),b(cn,k,.368,.076,.024,J+.009),c&&b("#55797e",k,.33,.047,.021,J+.009),!c&&(b("#55797e",k,.387,.02,.029,J+.013),w(Es,k,.391,.004,J+.017),b("#86c9bc",k-.014,.332,.029,.036,J+.009),b(_n,k+.017,.343,.025,.006,J+.009),b("#6c979d",k+.016,.328,.021,.005,J+.009),l)){w(t.skin,k-.014,.334,.009,J+.011),b(_n,k-.014,.319,.024,.008,J+.011);for(let L=0;L<9;L++)b(_n,k-.026+L*.0065,.304,L%3===1?.004:.002,.009,J+.009)}}function _0(i,e,t){let{tipo:n,contraste:s,pantalon:r,manga:o}=Qa(e),a=n==="delantal",c=n==="cargo"||n==="parka"||n==="jardinera";if(!i){let h=r,d=c?_n:h;t(-.09,.066,h,.59),t(-.053,.09,h,.78,1.18),t(.024,.105,h,.77,1.26),t(.112,.105,h,.9,1.25),t(.231,.098,h,1,1.19),t(.346,.09,h,1,1.1),t(.404,.086,h),t(.406,.086,d,.88),t(.44,.085,d),t(.482,.083,d,.92),t(.523,.085,d),t(.572,.084,d),t(.604,.083,d),t(.607,.083,h,.92),t(.679,.082,h),a||(t(.711,.081,h),t(.713,.082,cn),t(.74,.082,cn),t(.742,.082,Es),t(.757,.081,Es),t(.759,.081,h)),t(.798,.078,h),t(.843,.08,h),t(.868,.073,h,.86),t(.877,.078,a?"#476079":_n),t(.925,.078,a?"#476079":_n),t(.932,.068,_n,.77),t(.94,.054,_n,.7),t(.995,.051,_n);return}let l=a?m0:["cargo","chaleco","jardinera","aviador","pista"].includes(n)?s:Co,u=a?"#e7bf93":cn;if(t(-.17,.001,l,.9),t(-.156,.039,l),t(-.127,.066,l),t(-.083,.085,l),t(-.034,.093,l),t(.012,.096,l),t(.07,.095,l),t(.138,.089,l),t(.188,.086,l),a||(t(.19,.086,u),t(.235,.085,u),t(.237,.085,Es),t(.252,.085,Es),t(.254,.085,l)),t(.282,.084,l),o==="corta"?(t(.302,.085,l),t(.306,.085,s),t(.348,.085,s),t(.351,.069,s,.69),t(.354,.066,e.skin,.7),t(.396,.062,e.skin)):(t(.367,.077,l),t(.425,.081,l),t(.463,.074,l,.89),o==="vuelta"&&(t(.469,.081,u),t(.493,.082,u),t(.496,.082,a?"#ffe4b7":s),t(.535,.08,a?"#ffe4b7":s),t(.54,.067,l,.76),t(.544,.066,e.skin,.72))),o==="larga")t(.503,.073,l,.94),t(.56,.078,l),t(.596,.075,l),t(.636,.079,l),t(.715,.077,l),t(.795,.073,l),t(.837,.077,l),t(.856,.068,l,.84);else if(o==="corta"&&t(.5,.061,e.skin),t(.596,.066,e.skin),t(.66,.064,e.skin),t(.77,.053,e.skin),t(.856,.047,e.skin),a){t(.91,.044,e.skin),t(.974,.044,e.skin);return}t(.859,.059,_n,.79),t(.878,.061,_n),t(.891,.06,_n),t(.893,.06,cn),t(.91,.059,cn),t(.912,.059,_n),t(.946,.055,_n),t(.967,.05,_n),t(.987,.041,_n,.83)}function v0(i,e,t,n){let{medio:s,lejano:r}=n.perfil,{tipo:o}=Qa(n),a=o==="delantal",c=a?"#9c5d46":o==="cargo"||o==="jardinera"?"#78513c":"#293b49",l=a?"#613c38":"#162733",u=a?"#ffc999":"#49616c",h=!s&&!r,d=t?1.08:1,m=(p,g,x)=>[d*p*(.977+.05*T((x+.049)*19)),g+tt(0,x-.117)**2*2.81,x*d];for(let[p,g]of[[l,[[-.096,.001,.001,.045],[-.096,.069,.13,.045],[-.093,.078,.146,.046],[-.073,.082,.151,.047]]],[u,[[-.075,.082,.151,.047],[-.061,.084,.152,.047],[-.055,.081,.147,.047]]],[c,[[-.058,.082,.15,.047],[-.029,.081,.148,.047],[-.007,.078,.121,.022],[.018,.074,.097,.004],[.051,.072,.082,-.004],[.071,.07,.079,-.003]]],[l,[[.043,.074,.085,-.004],[.064,.076,.084,-.005],[.073,.073,.081,-.006],[.078,.047,.059,0]]]])G(i,p,g,26,2,.78,m);if(!r&&(M(i,a?"#b16e51":l,0,-.036,.149*d,.076*d,.03,.055*d,18),f(i,a?Ro:cn,0,.05,-.092*d,.029,.049,.011),!!h)){for(let p=0;p<4;p++){let g=(.074+p*.016)*d,x=.042-p*.014;Q(i,a?"#ffe2b4":p===0?cn:"#8b9c9f",[[-.04*d,x-.006,g],[0,x,g+.009],[.04*d,x-.006,g]],.0045,6,3)}Ge(i,a?Ro:cn,[[.072*d*e,.026,-.038,.003],[.076*d*e,.013,-.011,.01,.005],[.079*d*e,-.016,.037,.01,.005],[.08*d*e,-.034,.096,.001]],[e,0,0],8,3);for(let p=0;p<5;p++)f(i,l,0,-.085,-.045+.039*p,.159*d,.019,.016)}}var $f={Casual:["capucha camisa polera peto chaqueta chaleco jardinera su\xE9ter buzo polo","JSLTJAPJCL","VVLTRMVLTV"],Cotel\u00E9:["chaqueta chaleco camisa parka polera peto jardinera su\xE9ter capucha polo","JTLPSCPJAL","VMVBRBMVTV"],Verano:["camisa musculosa polera jardinera polo peto ancha deportiva buzo chaleco","SCISLSCIAL","SVRSVSLRTV"],Chill:["su\xE9ter capucha ancha chaleco peto polera buzo jardinera polo camisa","APLJCTALPS","LVLMVVRLMS"],Grunge:["camisa ancha peto capucha chaqueta polera chaleco jardinera motera su\xE9ter","JLCATJSPTL","BVVBHVBMBV"],Rock:["motera polera peto camisa chaqueta ancha sastre musculosa su\xE9ter capucha","TTJSLCTIRT","BHVBHVMBHB"],Metal:["peto motera ancha musculosa polera chaqueta capucha camisa buzo sastre","PTCITPALJT","BBHVBBHVBH"],Urbano:["capucha ancha buzo peto chaqueta polera deportiva camisa parka jardinera","LACPSLJCPA","HRVHVRHVBR"],T\u00E9cnico:["parka peto buzo chaqueta polo deportiva capucha camisa ancha polera","PACPSIATCL","BRRBLRHMRV"],G\u00F3tico:["sastre chaleco motera su\xE9ter camisa peto polera chaqueta ancha capucha","TRJRTLTART","BMBHMBMBHV"],Escenario:["chaqueta sastre musculosa motera deportiva polera camisa chaleco buzo peto","RLTJISTRAP","HMBHVRMHVB"],Lector:["chaleco su\xE9ter sastre camisa jardinera polo peto capucha chaqueta polera","JTRLPJSPAL","MMMVMMMLVV"],Deportivo:["deportiva buzo musculosa polera polo capucha parka peto ancha chaqueta","IASCITPASJ","RRVRHRBRVH"],Andino:["su\xE9ter chaleco parka peto polo jardinera buzo camisa capucha chaqueta","JLPTSJAPAR","BMBBVBRVHB"],Skater:["ancha polera capucha camisa jardinera deportiva peto chaqueta buzo musculosa","LCASPLCJAI","VHVVHRVVHR"],Retro:["polo chaqueta chaleco buzo su\xE9ter camisa polera jardinera ancha sastre","RJLATRSPCT","VMMRVLVHVM"]},Kf={musculosa:0,deportiva:.16,polera:.26,ancha:.43,polo:.31,jardinera:.24,camisa:.63,capucha:.92,chaleco:.86,su\u00E9ter:.96,parka:.98,chaqueta:.9,peto:.36,motera:.94,buzo:.91,sastre:.82};function rr(i){let{estilo:e,variante:t,hombre:n,base:s}=i.perfil,[r,o,a]=$f[e],c=n&&s>1?[1,3,0,2,6,4,8,9,5,7][t]:t,l=r.split(" ")[c],u=o[t],h=a[t],d=["Metal","G\xF3tico","Rock"].includes(e),m=d?"#bbc2d2":"#f6c778",p=d?["#373442","#554252","#a9a0a1"][t%3]:["#fff1d2","#f6d394","#ffefd9"][t%3];return{prenda:l,pierna:u,pie:h,estilo:e,i:t,hombre:n,oscura:d,metal:m,forro:p,largo:Kf[l],ancho:1+((s*13+t*3)%7-3)*.009,adorno:(s+t)%3,detalle:!(i.perfil.lejano||i.perfil.medio)}}function y0(i,e,t,n){let{prenda:s,pierna:r,pie:o,largo:a,estilo:c,oscura:l,ancho:u,i:h,adorno:d,forro:m}=rr(t),{coat:p,rib:g,pants:x,jeans:_,skin:v,perfil:{acento:y}}=t,b=l?"#3d384b":"#fff4db",w=l?"#c5bccd":y;if(i){let q=["camisa","chaqueta","sastre"].includes(s),le=["capucha","ancha","parka","su\xE9ter"].includes(s),Be=s==="jardinera"||s==="peto"?m:s==="chaqueta"&&["Retro","Urbano","Escenario","Skater"].includes(c)?b:p,te=u*(le?1.08:q?1:.95),re=q?t.seam:g;if(a===0)n(-.146,.012,v,.8),n(-.117,.05,v,.92),n(-.045,.072,v),n(.04,.073,v),n(.105,.07,v);else{n(-.17,.002,Be,.82),n(-.147,.058*te,Be),n(-.08,.084*te,Be),n(.023,.094*te,Be);let K=a>.7?a-.078:a-.043;for(let[at,We]of[[.109,.093],[.19,.089],[.273,.084],[.39,.078],[.465,.072],[.498,.073],[.55,.079],[.617,.077],[.699,.076],[.787,.071],[.85,.069]])at<K-.014&&n(at,We*te,Be,at===.465?.88:1);let j=(K<.4?.091:K<.6?.084:le?.078:.07)*te,He=q?j+.003:a>.7?.058:j+.002;if(n(K,j,Be,.85),n(K+.002,He,re),["buzo","su\xE9ter","capucha","polo","deportiva","chaqueta"].includes(s)){let at=K+(a-K)*.38;n(at,He,re),n(at+.002,He+.001,w),n(at+.014,He+.001,w),n(at+.016,He,re)}n(a,He*.98,re),n(a+.002,a<.4?.067:a>.75?.046:.057,re,.68)}if(a>.8){n(a+.004,.045,v,.68),n(.991,.043,v);return}a&&n(a+.004,a<.4?.065:.056,v,.69);for(let[K,j]of[[.175,.066],[.278,.065],[.38,.06],[.451,.055],[.488,.054],[.54,.057],[.62,.06],[.706,.057],[.8,.051]])K>a+.012&&n(K,j,v);if(d!==2||l){let K=e===1?.876:.821,j=e===1?.042:.073;n(K,.049,v),n(K+.002,.054,g),n(K+.01,.055,g),n(K+.012,.055,w),n(K+j-.01,.055,w),n(K+j-.008,.055,g),n(K+j,.054,g),n(K+j+.002,.045,v,.75)}n(.954,.044,v),n(.995,.043,v);return}let D="SCI".includes(r),F="LPR".includes(r),H="BH".includes(o),J=r==="T",k=(D?{S:.315,C:.464,I:.226}[r]:H?.837:r==="R"?.962:r==="L"?.941:.897)+(D?(h%3-1)*.016:0),L=J?.073:F?.09:.082,B=r==="R"?.1:F?.093:J?.063:r==="A"?.062:.08;if(n(-.091,.066,x,.57),n(-.052,.09,x,.78,1.18),n(.024,.104,x,.78,1.28),n(.109,.105,x,.92,1.23),D){n(k-.043,.102,x,1,1.12),n(k-.042,.103,r==="I"?y:_,1,1.12),n(k,.104,r==="I"?y:_,1,1.13),n(k+.001,.08,_,.69),n(k+.003,.078,v,.67),k<.33&&n(.346,.075,v),k<.4&&n(.423,.068,v),n(.492,.065,v),n(.54,.064,v),n(.62,.07,v);let q=o==="S"?1:r==="C"?.712:r==="I"?.766:.866;if(q>.76&&n(.739,.061,v),q>.86&&n(.822,.053,v),q<1){let le=q>.86?.055:.063;n(q,.95*le,v),n(q+.003,le,b),n(q+.015,le,b),n(q+.017,le,y),n(q+.037,le,y),n(q+.039,le,b),n(.937,.052,b)}n(1,.049,q<1?b:v);return}n(.214,J?.091:.098,x,1,1.17),n(.328,L+.006,x,1,1.12),n(.409,L),n(.471,L-.001,x,.93),n(.504,L,x,.95),n(.556,L+.002),n(.661,L),n(.742,(L+B)*.51),n(k-.048,B*(r==="A"?1.22:.995),x,.94);let W=J?x:_;n(k-.046,B,W),n(k-.04,B+.002,W),n(k-.005,B+.001,W),n(k,B,W,.82),n(k+.001,.055,W,.7),n(k+.003,.052,b,.72),n(.997,.051,b)}function b0(i,e,t,n,s){let{estilo:r,prenda:o,pierna:a,largo:c}=rr(t),l=["Deportivo","Retro","T\xE9cnico","Escenario"].includes(r),u=r==="Grunge"&&["camisa","chaqueta","chaleco","su\xE9ter"].includes(o);return(h,d)=>{let m=n[d],p=Math.abs(h-Math.round(s*(e===1?.25:.75)));if(l&&s>=10&&p<=1&&(i?m.t<c-.065&&!["peto","jardinera"].includes(o):m.col===t.pants))return[1.022,p===0?t.perfil.acento:m.col];if(i&&u&&m.t<c-.049&&d%4<2!=Math.round(h*20/s)%5<3)return[1,t.rib];if(!i&&a==="P"&&m.t>=.214&&m.t<=.409&&p<=Math.ceil(s/10)){let g=m.t===.214||m.t===.409||p===Math.ceil(s/10);return[g?1.036:1.21,g?t.pants:t.jeans]}return[1,m.col]}}function Qf(i,e,t,n,s,r){let o=(l,u,h=.005)=>Q(i,l,u.map(([d,m])=>[d,m,-2*d*d]),h,6,2),a=(l,u,h,d,m=0)=>M(i,l,u,h,m-2*u*u,d,d,.004,r?10:18),c=(l,u,h=0)=>{let d=new Ot(u.map(([m,p])=>new xe(m,p)));Ce(i,new jn(d),l,0,0,h)};if(e==="Casual"||e==="Verano")if(e==="Verano"){a(t,0,.02,.048);for(let l=0;l<3;l++){let u=-.015-l*.018;o(l===1?s:n,[[-.078,u],[-.04,u+.009],[0,u],[.04,u+.009],[.078,u]],.007)}}else{for(let l=0;l<7;l++){let u=l*pe/7;M(i,n,.039*T(u),.039*N(u),0,.017,.032,.006,r?8:12).rotation.z=-u}a(t,0,0,.025,.005)}else if(e==="Chill"){a(t,0,0,.067);for(let l of[-1,1])M(i,s,l*.022,.019,.006,.007,.014,.003,9);Q(i,s,[[-.034,-.009,.005],[-.02,-.024,.006],[0,-.029,.007],[.02,-.024,.006],[.034,-.009,.005]],.005,6,2)}else if(e==="G\xF3tico"){let l=[];for(let u=0;u<=18;u++)l.push([.068*N(.79+u*(pe-1.58)/18),.068*T(.79+u*(pe-1.58)/18)]);for(let u=0;u<=14;u++)l.push([.044-.048*T(u*I/14),-.048*N(u*I/14)]);c(n,l),c(t,[[.048,.032],[.057,.009],[.078,0],[.057,-.008],[.048,-.033],[.04,-.008],[.017,0],[.04,.009]])}else if(e==="Escenario"){let l=Array.from({length:10},(u,h)=>[T(h*I/5)*(h%2?.035:.084),N(h*I/5)*(h%2?.035:.084)]);c(t,l),c(n,l.map(([u,h])=>[u*.49,h*.49]),.002)}else if(e==="Metal"){c(n,[[-.066,.02],[-.054,.052],[-.025,.069],[.024,.069],[.055,.052],[.067,.019],[.055,-.022],[.035,-.03],[.03,-.057],[-.03,-.057],[-.035,-.03],[-.055,-.022]]);for(let l of[-1,1])M(i,s,.026*l,.006,.003,.021,.016,.004,12).rotation.z=l*.42,f(i,s,.012*l,-.052,.003,.006,.022,.004),o(t,[[l*.049,.053],[l*.076,.061],[l*.087,.081]],.006);c(s,[[0,-.012],[-.011,-.028],[.011,-.028]],.003)}else if(e==="Urbano"){a(t,.011,.022,.047);for(let[l,u]of[[-.059,.057],[-.032,.096],[-.004,.038],[.025,.066],[.053,.049]])f(i,n,l,-.041+u/2,.007,.021,u,.005);o(t,[[-.088,-.056],[.083,-.056]],.006)}else if(e==="Grunge"){if(a("#262937",0,.005,.069),!r)for(let l of[.049,.058])ke(i,"#8b7380",0,.005,.003,l,.0019,26);a(t,0,.005,.031,.005),a("#262937",0,.005,.008,.01),o(n,[[-.066,-.063],[.028,-.068]],.005)}else if(e==="Rock"){let l=[[-.012,.077],[.055,.077],[.011,.014],[.058,.014],[-.038,-.083],[-.011,-.016],[-.054,-.016]];c(n,l.map(([u,h])=>[u-.011,h-.006])),c(t,l,.002)}else if(e==="Retro"){for(let l=0;l<3;l++){let u=.075-l*.025;o([n,t,s][l],Array.from({length:13},(h,d)=>[u*N(d*I/12),u*T(d*I/12)-.023]),.011)}o(n,[[-.082,-.05],[.082,-.05]])}else if(e==="Lector")for(let l of[-1,1])c(n,[[0,.038],[l*.035,.05],[l*.078,.052],[l*.078,-.03],[l*.042,-.035],[0,-.053]]),o(t,[[0,-.061],[l*.051,-.044],[l*.088,-.041]]),f(i,s,l*.031,.01,.003,.033,.004,.003);else if(e==="Skater"){o(n,[[-.078,.007],[-.056,-.008],[.057,-.008],[.079,.007]],.009);for(let l of[-1,1])a(t,.044*l,-.035,.017),o(t,[[.003*l,.055],[.029*l,.055],[.041*l,.028]],.007),o(n,[[.044*l,.053],[.058*l,.029]],.006)}else e==="Deportivo"?(c(n,[[-.078,.037],[-.049,.065],[-.028,.065],[-.028,-.063],[-.053,-.063],[-.053,.031],[-.067,.02]]),c(t,[[0,.065],[.078,.065],[.078,.041],[.029,-.063],[0,-.063],[.05,.041],[0,.041]])):(a(t,.045,.043,.022),o(n,[[-.085,-.03],[-.024,.056],[.03,-.027]],.01),o(t,[[-.001,-.029],[.036,.017],[.085,-.029]],.009),o(n,[[-.065,-.05],[.066,-.05]],.006))}function M0(i,e,t){let{skin:n,pants:s,coat:r,rib:o,seam:a,perfil:{acento:c,lejano:l,medio:u}}=t,{prenda:h,estilo:d,ancho:m,oscura:p,detalle:g,i:x,metal:_,forro:v,adorno:y}=rr(t),b=(...R)=>R.includes(h),w=b("chaqueta","camisa","chaleco","sastre","motera","peto"),D=b("parka","buzo"),F=b("parka","capucha","ancha","su\xE9ter"),H=d==="Grunge",J=d==="Andino",$=d==="Retro",k=h==="jardinera",L=["Lector","Chill","Andino","Casual","Cotel\xE9"].includes(d)&&b("su\xE9ter","chaleco","parka","capucha")&&(x>=2||d==="Chill"&&e||d==="Andino"&&e),B=["Urbano","T\xE9cnico","Skater"].includes(d)&&!k&&y!==1,W=d==="Deportivo",q=p?"#e1d8c9":"#fff2d7",le=l?12:u?20:40,Be=l?9:u?14:30,te=(e?1.062:1)*m,re=b("musculosa","deportiva","polo","buzo","sastre","motera")?-.014:F?.014:0,K=b("ancha","sastre","parka")?-.033:b("musculosa","motera","jardinera","deportiva")?.061:.012,j=ye(i,"Prenda_"+h);G(j,s,[[-.092,.075,.06],[-.057,.165,.112],[-.006,.205,.144],[.092,.199,.148],[.161,.163,.116]],le,g?3:1,.88),G(j,n,[[.418,.101,.097],[.505,.077,.072],[.593,.075,.069]],le,1);let He=[[K,.211,.157],[K+.03,.217,.165],[.13,.22,.167],[.204,.209,.156],[.284,.212,.165],[.351,.217,.163],[.411,.224,.15],[.449,.222,.139],[.48,.197,.117],[.5,.132,.094],[.502,.068,.064]].map(([R,z,se],ge)=>{let E=1-Ze((R-.051)/.119),C=.218+(w?.007:0)+(e?.005:0),A=.164+(w?.009:0);return[R,Math.max(C*E,z*te+(ge<8?re:0)),Math.max(A*E,se+(e?.006:0)+(ge<8?re*.42:0))]}),at=new Map;function We(R,z,se=0){let ge=at.get(z);ge||(ge=Ui(He,z),at.set(z,ge));let[E,C,A]=ge,S=.0024*T(7*R+4*z)*T(z*I)+(h==="parka"?.004*T(z*I*10):0);return[(C+se+S)*as(T(R),.945),E+.003*T(4*R+3*x)*T(z*I),(A+se+S)*as(N(R),.945)]}function pt(R){return w?b("sastre","chaleco")?.11+.4*Ze((R-.34)/.44):h==="motera"?.24+.38*Ze((R-.34)/.41):.32+.065*T(I*R)+.11*Ze((R-.6)/.3):0}let Ct=k?v:r,xt=(R,z)=>_t(pt(z),pe-pt(z),R),$t=Ce(j,dt(le,Be,(R,z)=>We(xt(R,z),z),!w),Ct),ft=new ht(o),At=new ht(a);if(si($t,(R,z,se,ge,E)=>{let C=w?le+1:le,A=E%C,S=Math.floor(E/C);if(H){let P=(A%5<2)+(S%5<2);R.lerp(ft,.46*P),(A%10===3||S%10===3)&&R.lerp(At,.24)}return(d==="Cotel\xE9"||h==="su\xE9ter")&&R.multiplyScalar(A%2?.93:1),R.multiplyScalar(.82+.18*Ze((se-K)/.104)-.31*Ze((se-.378)/.11))}),Ce(j,dt(le,1,(R,z)=>We(xt(R,0),0,_t(-.08,.001,z)),!w),o),w){let R=Ce(j,dt(g?le:6,Be,(z,se)=>{let ge=g?pe*z:(2*z-1)*(pt(se)+.114);return We(ge,se,-.012)},g),v);si(R,(z,se,ge,E)=>z.multiplyScalar(.89-.28*Ze((ge-.38)/.106)))}function Ke(R,z,se,ge,E,C=.004,A=6,S=3){return Ce(j,dt(A,S,(P,V)=>We(_t(z,se,P),_t(ge,E,V),C),!1),R)}function X(R,z,se,ge=0,E=12,C=.004){let A=ge?Math.max(le,E*4,l?20:40):le;Ce(j,dt(A,1,(S,P)=>{let V=z+P*se+ge*Math.asin(T(S*pe*E))/(I/2);return We(xt(S,V),V,C)},!w),R)}function ne(R,z,se=.005,ge=14){return Q(j,R,Array.from({length:ge+1},(E,C)=>z(C/ge)),se,g?7:5,1)}function oe(R,z,se,ge=.009,E=.012){let C=M(j,R,...We(z,se,E),ge,ge,ge*.52,g?11:7);C.rotation.y=z}function we(R,z,se,ge=o,E=!1){let C=ye(j,"Bordado",...We(R,z,E?.011:w?.002:.011));C.rotation.y=R,C.scale.setScalar(se),Qf(C,d,c,q,ge,!g)}if(l){if(J?(X(o,.332,.175),X(c,.392,.05,.046,8,.011)):(W||$||h==="su\xE9ter")&&(X(q,.508,.065),X(c,.445,.04)),k){Ke(s,-.73,.73,.021,.466,.01,5,4);for(let R of[-1,1])Ke(s,.41*R-.11,.41*R+.11,.405,.901,.014,2,4)}D&&Ke(o,-.064,.064,.012,.758,.012,2,7),h==="capucha"&&M(j,o,0,.407,-.147,.19,.117,.104,9),L&&M(j,c,0,.453,.02,.185,.064,.163,10),B&&Ce(j,dt(8,1,(R,z)=>We(-.97+1.85*R+.178*(z-.5),.73-.57*R+.051*(z-.5),.033),!1),s);return}if(X(k?s:o,.012,F?.09:.051),b("capucha","buzo","chaqueta","su\xE9ter")&&X(c,.044,.018,0,12,.006),J)X(o,.315,.22),X(q,.336,.023,0,12,.008),X(q,.492,.023,0,12,.008),X(c,.404,.045,.043,12,.009),g&&X(q,.417,.014,.043,12,.012);else if($||W||d==="Skater"&&x%2===1){let R=$?.524:.548,z=W?.07:0;X(q,R,.058,z,2),X(c,R-.047,.034,z,2),g&&X(o,R+.076,.018,z,2)}else if(h==="parka")for(let R=0;R<4;R++)X(o,.168+R*.17,.014);else if(h==="su\xE9ter"||d==="Chill"&&h==="ancha")for(let R=0;R<4;R++)X(R%2?a:o,.168+R*.103,.037);else d==="T\xE9cnico"&&(X(c,.534,.024),g&&X(q,.572,.014));if(w||D){for(let R of[-1,1]){let z=se=>R*(pt(se)+(w?.01:.028));if(ne(b("motera","sastre")?_:o,se=>We(z(se),se,.004),.009,20),g&&ne(b("parka","buzo")?c:a,se=>We(z(se)+.05*R,se,.008),.003,20),R===1&&w)for(let se=0;se<4;se++){let ge=.138+se*.116;oe(_,z(ge)+.077,ge,.009,.011)}}if(d==="Escenario"&&w)for(let R of[-1,1])for(let z=0;z<5;z++){let se=.162+.092*z;oe(z%2?c:q,R*(pt(se)+.163),se,.011,.011)}if(D){let R=f(j,_,...We(0,.61,.013),.019,.04,.009,.003);R.rotation.z=.14}if(d==="G\xF3tico"&&b("sastre","chaleco","peto"))for(let R=0;R<3;R++){let z=.141+.067*R;for(let se of[-1,1])ne(_,ge=>We(se*(ge-.5)*.43,z+.054*ge,.012),.0035,6)}if(b("camisa","motera","sastre","chaqueta"))for(let R of[-1,1]){let z=b("motera","sastre")?o:h==="chaqueta"?v:a,se=b("motera","sastre")?[[.18*R,.473,.028,.02],[.118*R,.477,.101,.053,.023],[.135*R,.401,.134,.05,.018],[.099*R,.355,.164,.044,.015],[.064*R,.268,.178,.001]]:[[.158*R,.466,.027,.024],[.114*R,.478,.093,.05,.027],[.124*R,.436,.129,.045,.015],[.093*R,.378,.167,.003]];Ge(j,z,se,[0,0,1],g?14:8,g?3:2),b("sastre","motera")&&M(j,_,R*.136,.397,.154,.01,.01,.006,9)}}else if(h==="capucha"){M(j,o,0,.407,-.147,.19,.117,.104,g?26:12);let R=ke(j,r,0,.466,-.016,.14,.033,le);R.scale.x=1.2,R.rotation.x=I/2-.21;for(let z of[-1,1])ne(q,se=>We(z*(.274+.024*T(se*pe)),.665-se*(z===1?.26:.293),.015),.005,9),oe(c,z*.269,z===1?.405:.372,.012,.016)}else if(h==="polo"){for(let R of[-1,1])Ge(j,o,[[R*.138,.477,.009,.015],[R*.102,.479,.094,.047,.025],[R*.079,.426,.148,.04,.015],[R*.068,.39,.166,.002]],[0,0,1],10,3);Ke(o,-.064,.064,.491,.765,.004,3,6),oe(q,0,.57),oe(q,0,.629)}else{let R=ke(j,k?v:o,0,.477,-.004,.106,h==="su\xE9ter"?.029:.014,le);R.rotation.x=I/2-.19,R.scale.x=1.28}if(k){Ke(s,-.73,.73,.049,.473,.007,14,10),Ke(s,I-.7,I+.7,.049,.446,.007,14,10);for(let R of[-1,1])Ke(s,.41*R-.114,.41*R+.114,.401,.925,.01,4,10),Ke(s,I+.41*R-.114,I+.41*R+.114,.412,.925,.01,4,10),oe(_,R*.414,.439,.014,.018);Ke(t.jeans,-.34,.34,.176,.352,.014,8,5),g&&Ke(c,-.21,.013,.29,.316,.019)}else if(w||D||h==="capucha")for(let R of[-1,1]){if(["T\xE9cnico","Urbano"].includes(d)||b("peto","parka","chaqueta")){let z=R*.753;Ke(o,z-.214,z+.214,.295,.486,.011,7,6),Ke(a,z-.232,z+.232,.427,.49,.016),oe(_,z,.449,.009,.024)}ne(b("motera","sastre")?_:o,z=>We(R*(.466+z*.45),.272-z*.098,.011),.008,7)}else if(!J){let R=h==="polo"||h==="su\xE9ter"||H||B;we(R?.596:0,R?.426:$||W?.337:.373,R?.437:.917,o)}if(!k&&w&&!B&&b("camisa","peto","chaqueta","motera")&&we(0,.419,.54,o),["Rock","Metal","G\xF3tico"].includes(d)&&!k){let R=d==="G\xF3tico"?c:_;ne(R,se=>We((se-.5)*1.26,.526+.178*Rt(2*se-1),.02),.0055,16),g&&d==="Metal"&&ne(_,se=>We((se-.5)*1.46,.474+.237*(2*se-1)**2,.021),.0038,17);let z=ke(j,R,...We(0,.497,.023),.02,.0055,16);z.scale.y=1.18}if(B){let R=(E,C)=>_t(-1.02,.863,E)+.104*(C-.5)*2,z=E=>Ce(j,dt(24,2,(C,A)=>{let S=E?1-A:A,P=R(C,S),V=.754-.57*C+.026*(S-.5)*2;return We(E?I-P:P,V,E?.019:.026)},!1),s);z(!1),z(!0);for(let E of[-1,1]){let C=E<0?-.975:.834,A=E<0?.747:.184;ne(s,S=>We(_t(C,E*I-C,S),A+(E<0?.089:0)*T(S*I),.024),.022,13)}f(j,_,...We(-.979,.739,.034),.056,.023,.012,.003).rotation.set(.12,-.966,-.598,"YXZ");let ge=ye(j,"Bananero",...We(.884,.191,.039));ge.rotation.y=.886,ge.rotation.z=-.19,f(ge,s,0,0,0,.144,.103,.059,.023),f(ge,t.jeans,0,-.009,.029,.118,.062,.019,.009),f(ge,c,0,.012,.039,.102,.009,.004),g&&f(ge,_,.034,.003,.046,.009,.025,.006,.002)}if(L){for(let R of[-1,1]){let z=Array.from({length:19},(se,ge)=>{let E=ge*pe/18+I;return[.168*T(E),.475+.013*R-.047*N(E),.158*N(E),.043-.005*R,.036]});Ge(j,c,z,[0,1,0],g?11:7,g?2:1)}for(let R of[-1,1]){let se=function(ge,E,C,A){Ce(j,dt(4,g?8:4,(S,P)=>{let V=_t(E,C,P),Y=.421+R*(.113+.146*V)+(S-.5)*.306;return We(Y,.694-z*1.58*V,A+R*.003+.002*T(I*S))},!1),ge)},z=R===1?.175:.243;se(c,1,0,.027),se(o,.921,.867,.029),g&&se(q,.84,.806,.029)}}if(!L&&d==="Lector"&&["chaleco","sastre","camisa"].includes(h)){let R=ye(j,"Corbat\xEDn",0,.391,.177);for(let z of[-1,1])M(R,c,.037*z,0,0,.034,.031,.014,12);f(R,o,0,0,.009,.036,.031,.031,.009)}g&&!k&&!J&&!B&&we(I,.349,w||D?.816:.46,o,!0)}function S0(i,e,t,n){let{pie:s,metal:r,detalle:o,oscura:a}=rr(n),{shoe:c,skin:l,perfil:{acento:u,lejano:h,medio:d}}=n,m=ye(i,"Zapatilla"+e),p=s==="B",g=s==="H",x=s==="V",_=s==="R",v=s==="S",y=s==="M",b=s==="L",w=s==="T",D=t?1.065:1;m.scale.set(D*(p?1.06:y?.95:1),1,D*(_?1.025:p?1.013:.991));let F=_?.111:.123,H=p||x?.73:_?.9:.818,J=(te,re)=>G(m,te,re,h?10:d?14:24,o?2:1,H,(K,j,He)=>[K*(.978+.056*T((He+.046)*17)),j+tt(0,He-F)**2*(_?3.6:2.54),He]),$=a?"#dfd8ca":"#fff4de",k=p||a?"#1c1b29":"#5f4031",L=w?n.rib:p?"#352d35":y?"#794733":v?"#e7b26d":$,W=-.096+(p||_||w?.05:y||v?.032:.042);if(h){let te=p?.126:g?.096:v?.008:.042;J(L,[[-.096,.002,.002,.05],[-.096,.078,.145,.05],[W,.08,.149,.05]]),J(c,[[W-.003,.08,.149,.05],[-.018,.074,.118,.023],[te,.063,.078,-.006],[te+.005,.045,.05]]);return}if(J(k,[[-.096,.002,.002,.05],[-.096,.068,.131,.05],[-.093,.078,.145,.05],[-.082,.08,.146,.05]]),J(L,[[-.083,.08,.146,.05],[W-.011,.082,.15,.05],[W-.004,.081,.149,.05],[W,.076,.146,.05]]),v){J(l,[[W-.007,.068,.143,.051],[-.038,.069,.141,.048],[-.021,.065,.115,.023],[.009,.053,.069],[.031,.05,.05]]);for(let te of[.052,.131]){let re=te<.1?.016:-.014;Ge(m,c,[[-.076,W-.003,te,.024],[-.071,re-.018,te,.024,.008],[0,re,te,.024,.007],[.071,re-.018,te,.024,.008],[.076,W-.003,te,.024]],[0,1,0],8,o?4:2),o&&(f(m,r,e*.059,re-.006,te,.023,.01,.039,.003).rotation.z=-e*.38)}M(m,l,0,.007,0,.053,.046,.058,o?16:8);return}let q=p?.126:g?.098:y?.023:w?.067:_?.059:b?.033:.043,le=[[W-.007,.079,.147,.049],[W+.019,.078,.144,.047],[y?-.019:-.007,.072,y?.126:.112,y?.035:.019],[y?.008:.018,.069,.085,-.003],[q,.067,.078,-.006]];if(J(c,le),J(y?k:p?"#272333":g?u:$,[[q-.016,.069,.08,-.006],[q-.003,.071,.082,-.006],[q+.006,.068,.079,-.006],[q+.008,.05,.055]]),M(m,p||g?c:n.skin,0,q-.006,0,.056,.024,.06,o?14:8),(x||g||w)&&M(m,w?k:$,0,W+.016,.149,.074,.024,.055,o?18:8),p&&J("#4e4141",[[W-.005,.08,.149,.049],[W+.002,.08,.15,.049]]),y){f(m,c,0,-.005,.107,.131,.029,.048,.012),f(m,r,0,.01,.11,.062,.009,.022,.004),o&&Q(m,n.seam,[[-.067,-.02,.07],[-.056,-.016,.144],[0,-.019,.18],[.056,-.016,.144],[.067,-.02,.07]],.003,6,3);return}if(b){for(let te=0;te<2;te++){let re=.08+.038*te,K=.031-te*.026;Ge(m,$,[[-.065,K-.041,re,.009],[-.049,K-.004,re,.014,.006],[0,K+.003,re,.013,.006],[.052,K-.003,re,.015,.006],[.063,K-.031,re,.012]],[0,1,0],7,o?3:1),o&&f(m,u,.046*e,K,re,.024,.009,.025,.003)}return}if(_||g||x){for(let te of[-1,1])Ge(m,_?u:x?$:n.coat,[[te*.066,.018,-.051,.002],[te*.074,.002,-.009,.015,.004],[te*.078,-.023,.029,.017,.006],[te*.08,_?.004:-.031,.09,.002]],[te,0,0],7,2);_&&J(c,[[W-.018,.083,.15,.05],[W-.01,.083,.15,.05]])}let Be=p?6:g?5:w?4:3;for(let te=0;te<Be;te++){let re=.119-.014*Math.min(te,3),K=-.007+te*.014+tt(0,te-3)*.014;Q(m,w?u:p?r:$,[[-.04,K-.009,re],[0,K,re+.005],[.04,K-.009,re]],.0057,6,o?3:1)}if(o&&(f(m,p?u:n.rib,0,q-.007,-.085,.033,.046,.012,.004),p||w)){for(let te=0;te<6;te++)f(m,k,0,-.093,-.05+te*.034,.141,.007,.017);p&&f(m,r,e*.068,.082,-.009,.009,.026,.037,.004)}}var rn="#fff2d3",or="#ffbc38",ed="#f9ecce",ec="#147e7c";var td="#d45732";function tc(i){let e=i.perfil;return!!e&&(e.base>=2||e.variante>0||e.lejano||e.medio)}function nd(i,e,t,n,s){let r=ye(i,"Margarita",e,t,n);r.scale.setScalar(s);for(let o=0;o<7;o++){let a=pe*o/7;M(r,rn,.022*T(a),.022*N(a),0,.009,.016,.005,10).rotation.z=-a}return M(r,or,0,0,.004,.014,.014,.006,14),r}function T0(i,e,t){if(tc(t))return M0(i,e,t);let{skin:n,coat:s,rib:r,pants:o,jeans:a,shoe:c,seam:l}=t;G(i,o,[[-.089,.075,.061],[-.051,.167,.113],[-.009,.201,.143],[.09,.198,.144],[.135,.16,.11]],32,3,.88),G(i,n,[[.42,.102,.095],[.505,.078,.072],[.589,.075,.07],[.65,.07,.06]],24,2);let u=ye(i,"Chaqueta");if(e){G(u,r,[[-.004,.197,.151],[.008,.21,.165],[.044,.221,.17],[.049,.208,.165]],40,2,.93);let h=[[.018,.197,.154],[.04,.23,.178],[.09,.242,.188],[.198,.235,.184],[.298,.233,.175],[.396,.249,.165],[.44,.243,.152],[.477,.211,.138],[.502,.151,.106],[.503,.076,.075]],d=G(u,rn,h.map(([x,_,v])=>[x,_*.95,v*.955]),38,3,.94);si(d,(x,_,v,y)=>x.multiplyScalar(.88-.32*Ze((v-.422)/.08)));let m=ke(u,"#f4dabb",0,.496,0,.086,.01);m.rotation.x=I/2-.14;let p=(x,_,v=0)=>{let[y,b,w]=Ui(h,_),D=.26+.085*T(I*_)+.12*Ze((_-.65)/.32),F=_t(D,pe-D,x);return[(b+v)*as(T(F),.94),y,(w+v)*as(N(F),.94)]},g=Ce(u,dt(60,36,(x,_)=>p(x,_),!1),s);si(g,(x,_,v,y)=>x.multiplyScalar(.94-.22*Ze((v-.395)/.096)-.12*Ze((.09-v)/.08)+.022*T(_*347)));for(let x of[-1,1]){let _=Array.from({length:29},(y,b)=>p(x===1?0:1,b/28));Q(u,r,_,.0085,7,1),Q(u,"#ffcc73",_.map(([y,b,w])=>[y+.006*x,b,w+.005]),.0035,6,1),Ge(u,"#f6dbb1",[[.17*x,.469,.012,.035],[.111*x,.49,.08,.058,.035],[.112*x,.454,.126,.053,.029],[.098*x,.39,.174,.028,.015],[.078*x,.365,.171,.001]],[0,0,1],18,4),Q(u,l,[[.1*x,.11,.176],[.15*x,.165,.143],[.187*x,.211,.113]],.009,7,3),Q(u,"#ffb85a",[[.105*x,.109,.176],[.155*x,.164,.143],[.194*x,.21,.111]],.004,7,3);let v=ye(u,"Bolsillo"+x,.149*x,.31,.143);v.rotation.y=.55*x,f(v,"#cc7022",0,0,0,.102,.043,.012,.006),f(v,"#f89c3d",0,.005,.003,.104,.037,.013,.006),M(v,"#6d3a2b",0,0,.012,.009,.009,.004,11)}for(let x=0;x<5;x++){let[_,v,y]=p(0,.15+x*.14);M(u,"#fbd28a",_+.014,v,y,.008,.008,.004,10)}f(u,"#913c23",-.151,.36,.14,.055,.026,.007,.003).rotation.y=-.57,f(u,rn,-.151,.36,.144,.036,.007,.006,.002).rotation.y=-.57}else{let h=G(u,s,[[.013,.168,.129],[.038,.205,.16],[.079,.221,.174],[.12,.216,.171],[.214,.205,.154],[.311,.21,.166,.007],[.389,.218,.15],[.429,.224,.142],[.473,.203,.116],[.498,.133,.102],[.5,.073,.073]],44,3,.95,(x,_,v,y)=>[x+.004*T(5*y+_*17)*T(_*7),_+.006*N(4*y+_*2),v+.005*T(8*y+2*_)*T(6*_)]);si(h,(x,_,v,y)=>x.multiplyScalar(.76+.24*Ze((v-.025)/.118)-.27*Ze((v-.38)/.12))),G(u,r,[[.004,.197,.15],[.008,.206,.159],[.043,.207,.161],[.05,.203,.158]],38,2,.94),G(u,"#40b4a5",[[.013,.207,.161],[.018,.207,.161]],38,1,.94);let d=ye(u,"Capucha",0,.44,-.105);d.rotation.x=.34,M(d,r,0,-.026,-.002,.193,.116,.136,30),Q(d,s,[[-.165,.011,-.069],[-.106,.014,-.111],[0,.011,-.133],[.106,.014,-.111],[.165,.011,-.069]],.008,8,3);let m=ke(u,s,0,.48,-.024,.124,.041,40);m.scale.set(1.21,1,1),m.rotation.x=I*.5-.27;let p=ke(u,"#074e56",0,.497,-.024,.111,.025,36);p.scale.x=1.17,p.rotation.x=I*.5-.27;let g=ke(u,"#30a69b",0,.477,-.028,.162,.004,38);g.scale.x=1.17,g.rotation.x=I*.5-.27;for(let x of[-1,1]){let _=.053*x;M(u,"#133f4c",_,.45,.138,.011,.011,.004);let v=.276+(x===1?.022:0);Q(u,rn,[[_,.45,.141],[.053*x,.422,.17],[.047*x,.362,.183],[.057*x,v,.182]],.0053,7,4),f(u,or,.057*x,v,.182,.013,.026,.014,.005),Q(u,r,[[.092*x,.201,.149],[.116*x,.165,.143],[.16*x,.136,.125]],.007,8,4),Q(u,"#29a49a",[[.097*x,.202,.147],[.121*x,.166,.14],[.163*x,.14,.122]],.004,7,3)}Q(u,r,[[-.151,.082,.136],[-.079,.078,.17],[0,.078,.175],[.079,.078,.17],[.151,.082,.136]],.002,6,4),nd(u,.129,.349,.143,.87).rotation.y=.5}}function E0(i,e,t,n){if(Ur(n))return v0(i,e,t,n);if(tc(n))return S0(i,e,t,n);let{shoe:s}=n,r=t?1.08:1,o=ye(i,"Zapatilla"+e);o.scale.set(r,1,r);let a=(c,l,u)=>[c*(.977+.05*T((u+.049)*19)),l+tt(0,u-.117)**2*2.81,u];for(let[c,l]of[["#533c36",[[-.096,.001,.001,.048],[-.096,.063,.125,.048],[-.094,.075,.144,.049],[-.085,.077,.147,.05]]],[ed,[[-.087,.077,.147,.05],[-.08,.081,.15,.05],[-.058,.082,.15,.05],[-.051,.078,.147,.049]]],[s,[[-.059,.079,.147,.049],[-.027,.077,.144,.047],[-.008,.074,.111,.019],[.026,.069,.087,0],[.042,.068,.081,-.006],[.046,.064,.078,-.006]]],[rn,[[.025,.071,.082,-.006],[.042,.071,.08,-.006],[.048,.069,.078,-.006],[.049,.047,.054,0]]]])G(o,c,l,28,2,.79,a);M(o,rn,0,-.04,.149,.073,.027,.056,22);for(let c=0;c<4;c++){let l=.066+c*.017,u=.034-c*.012;Q(o,rn,[[-.04,u-.008,l],[0,u,l+.004],[.04,u-.008,l]],.005,7,3)}for(let c of[-1,1])Ge(o,rn,[[c*.067,.011,-.038,.001],[c*.072,.007,-.014,.01,.005],[c*.076,-.018,.024,.014,.006],[c*.079,-.035,.103,.001]],[c,0,0],8,3),f(o,"#e5c998",c*.078,-.067,.014,.003,.01,.076,.001);f(o,t?td:ec,0,.033,-.089,.036,.045,.012,.005),M(i,rn,0,.027,0,.059,.034,.063,16);for(let c=0;c<6;c++)f(o,"#75503b",0,-.096,-.045+.036*c,.128,.003,.011,.001)}function nc(i,e,t,n,s){let r=[],o=e?s.coat:s.pants,a=e?s.rib:s.jeans;function c(v,y,b=o,w=1,D=1){r.push({t:v,w:y,col:b,ao:w,ratio:D})}let l=Ur(s),u=!l&&tc(s);l?_0(e,s,c):u?y0(e,t,s,c):e?(c(-.169,.001,o,.9),c(-.158,.038),c(-.128,.066),c(-.082,.084),c(-.034,.093),c(.012,.096),c(.07,.095),c(.137,.089),c(.234,.081),c(.327,.077),c(.382,.075,o,.96),c(.425,.081),c(.457,.074,o,.89),c(.489,.073,o,.94),c(.526,.075),c(.568,.078),c(.596,.075),c(.636,.079),c(.71,.078),c(.795,.075),c(.836,.077),c(.865,.07,o,.9),c(.878,.058,o,.77),c(.881,.059,a),c(.906,.058,a),c(.908,.058,n?rn:"#3eafa3"),c(.924,.057,n?rn:"#3eafa3"),c(.926,.057,a),c(.95,.055,a),c(.967,.051,a),c(.97,.04,a,.76)):(c(-.09,.065,o,.59),c(-.053,.09,o,.78,1.18),c(.024,.105,o,.77,1.26),c(.112,.105,o,.9,1.25),c(.231,.094,o,1,1.17),c(.346,.085,o,1,1.1),c(.405,.081),c(.459,.081),c(.489,.079,o,.92),c(.521,.082),c(.56,.082),c(.665,.082),c(.741,.079),c(.794,.074),c(.845,.076),c(.866,.071,o,.89),c(.875,.077,a),c(.881,.078,a),c(.925,.078,a),c(.93,.072,a,.8),c(.93,.055,a,.57),c(.932,.053,rn,.7),c(.96,.052,rn),c(.995,.051,rn));let h=s.perfil?.lejano?7:s.perfil?.medio?10:20;if(h===7){let v=-1;r=r.filter(({t:y,col:b,w},D)=>{let F=r[D+1],H=r[D-1],J=F&&Math.abs(F.w-w)>.012||H&&Math.abs(H.w-w)>.012;return l&&F&&F.col!==b?(v=y,!0):F&&H&&!J&&y-v<.114&&!(H.col!==b&&F.col===b)?!1:(v=y,!0)})}let d=r.length-1,m=u?b0(e,t,s,r,h):null,p=m&&r.map((v,y)=>Array.from({length:h},(b,w)=>m(w,y))),g=dt(h,d,(v,y,b,w)=>[T(v*pe),y,N(v*pe)]),x=Ao(i,g,(v,y,b,w)=>{let{col:D,ao:F}=r[Math.floor(w/h)],H=p?p[Math.floor(w/h)][w%h][1]:D;return new ht(H).multiplyScalar(F*(1+(v*t>.98?.045:0)))},(e?"Manga":"Pantal\xF3n")+t),_=r.map(({w:v,ratio:y,t:b},w)=>Array.from({length:h},(D,F)=>{let H=F/h*pe,J=v*(n&&e?1.055:1)*(1+.018*T(5*H+w*.38)),$=p?J*p[w][F][0]:J;return[T(H)*$,N(H)*$*y]}));return function(y,b,w){let D=b.clone().sub(y).normalize(),F=w.clone().sub(b).normalize(),H=g.attributes.position.array,J=ve(1,0,0);for(let $=0,k=0;$<r.length;$++){let L=r[$].t,B=e?.235:.165,W=zn((L-.5+B)/(B*2)),q=D.clone().lerp(F,W).normalize(),le=J.clone().addScaledVector(q,-J.dot(q)).normalize(),Be=ve().crossVectors(le,q),te=L<.5?y.clone().lerp(b,L*2):b.clone().lerp(w,(L-.5)*2);if(Rt(L-.5)<B){let re=y.clone().lerp(b,1-B*2),K=b.clone().lerp(w,B*2),j=W;te.copy(re).lerp(b,j).lerp(b.clone().lerp(K,j),j)}for(let re=0;re<h;re++){re===0&&x.captureFrame&&x.captureFrame($,te,le,q,Be);let[K,j]=_[$][re];H[k++]=te.x+le.x*K+Be.x*j,H[k++]=te.y+le.y*K+Be.y*j,H[k++]=te.z+le.z*K+Be.z*j}}g.attributes.position.needsUpdate=!0,g.computeVertexNormals()}}var mi="#103b46",id="#d99c5b",ic="#fff9e9";function Po(i,e,t,n,s,r=mi){let o=ye(i,"Sello",e,t,n);o.scale.setScalar(s/96);let a=new Ot;a.moveTo(-43,-12),a.lineTo(-43,23),a.quadraticCurveTo(-43,42,-24,42),a.lineTo(14,42),a.quadraticCurveTo(33,42,33,23),a.lineTo(33,-12),a.quadraticCurveTo(33,-32,14,-32),a.lineTo(-24,-32),a.quadraticCurveTo(-43,-32,-43,-12);let c=new ti;c.moveTo(-26,-9),c.quadraticCurveTo(-26,-16,-19,-16),c.lineTo(8,-16),c.quadraticCurveTo(16,-16,16,-9),c.lineTo(16,18),c.quadraticCurveTo(16,25,9,25),c.lineTo(2,25),c.lineTo(2,8),c.lineTo(-5,12),c.lineTo(-12,8),c.lineTo(-12,25),c.lineTo(-19,25),c.quadraticCurveTo(-26,25,-26,18),c.closePath(),a.holes.push(c),Ce(o,new jn(a,5),r);let l=new Ot;l.moveTo(-8,-1),l.lineTo(15,-1),l.lineTo(44,-36),l.lineTo(21,-36),l.closePath(),Ce(o,new jn(l),or,0,0,.35)}function A0(i,e,t,n,s){let r=ye(i,"Gu\xEDa",e,t,n);r.scale.setScalar(s),f(r,ic,0,0,0,.156,.099,.002,.001),f(r,mi,-.043,.032,.0014,.048,.012,4e-4);for(let o=0;o<3;o++)f(r,"#716b58",-.022-o*.007,.014-.009*o,.0014,.09-.014*o,.003,4e-4);for(let o=0;o<30;o++)f(r,mi,-.066+.00445*o,-.024,.0014,.0012+.0011*(o%3),.024+.003*(o%2),5e-4);return Po(r,.048,.016,.0016,.04),r}function w0(i){let e=ye(i,"Encomienda");f(e,id,0,0,0,.49,.305,.333,.007),f(e,"#c48b52",0,.119,0,.491,.009,.334,.003),f(e,"#e2ab69",0,.139,0,.493,.033,.337,.004);for(let t of[-1,1]){let n=ye(e,"Frente"+t);n.rotation.y=t>0?0:I,f(n,mi,0,.005,.17,.072,.303,.003,.001),f(n,or,.026,.005,.172,.006,.302,.001),Po(n,-.139,-.003,.168,.123),A0(n,.14,.033,.17,1).rotation.z=-.05;for(let r=0;r<2;r++){let o=.163+r*.026;f(n,mi,o,-.088,.168,.005,.04,.001),Q(n,mi,[[o-.009,-.078,.168],[o,-.067,.168],[o+.009,-.078,.168]],.003,5,1)}f(n,mi,.176,-.111,.168,.042,.004,.001);for(let r=0;r<3;r++)Po(n,-.004,.103-.098*r,.172,.037,ic);let s=ye(e,"Costado"+t,t*.247,0,0);s.rotation.y=t*I/2,f(s,"#966034",0,-.126,0,.27,.002,.001),Po(s,.082,.077,.001,.053),f(s,mi,-.105,.079,0,.05,.012,.001)}return f(e,mi,0,.157,0,.072,.003,.34,.001),f(e,or,.026,.159,0,.006,.001,.336),A0(e,-.14,.159,.01,1.08).rotation.x=-I/2,e}function C0(i){let e=ye(i,"Macetero");G(e,"#c55633",[[-.129,.002],[-.129,.101],[-.12,.11],[.065,.145],[.092,.14],[.098,.137]],32,2),G(e,"#ee7449",[[.045,.14],[.047,.157],[.055,.16],[.098,.16],[.106,.154],[.106,.132],[.086,.13]],38,2),G(e,"#ffe2ab",[[.024,.138],[.034,.14]],32,1),M(e,"#4f3028",0,.09,0,.136,.013,.136,22);let t=ye(e,"Hojas",0,.095,0);for(let n=0;n<10;n++){let s=n*2.4,r=.074+n%4*.021,o=.134+.032*T(n*4.5),a=ye(t,"Brote"+n);a.rotation.y=s,Ge(a,["#207057","#4a9f52","#68b249","#368843"][n%4],[[0,0,.024,.006],[0,r*.53,o*.52,.039,.009],[0,r*.92,o*.83,.046,.014],[0,r,o*1.26,.003,.002]],[0,1,0],10,4),Q(a,"#99c555",[[0,.01,.024],[0,r*.63,o*.52],[0,r*1.016,o*.83],[0,r*1.04,o*1.14]],.0018,5,2)}for(let n=0;n<3;n++){let s=[-.08,.012,.088][n],r=[.183,.25,.152][n];Q(t,"#41883e",[[0,-.008,0],[.65*s,.095,0],[s,r,.024]],.005);let o=ye(t,"Flor"+n,s,r,.024);o.rotation.set(-.3+.15*n,s*6,-s*6),n!==1&&o.scale.setScalar(.76);for(let a=0;a<9;a++){let c=a*pe/9;M(o,ic,.035*T(c),.035*N(c),0,.014,.029,.012,10).rotation.z=-c}M(o,"#ffab18",0,0,.01,.027,.027,.017)}return e}function R0(i){let e=ye(i,"Libros");for(let t=0;t<3;t++){let n=ye(e,"Tomo"+t,t===1?.015:0,.029+.057*t,0);n.rotation.y=[0,.082,-.033][t];let s=[ec,"#ca4931","#ffd155"][t],r=[.31,.27,.295][t];f(n,"#fff0c7",0,0,.006,r-.012,.044,.195,.004);for(let o of[-1,1])f(n,s,0,o*.025,.003,r,.009,.216,.004);f(n,s,0,0,.102,r,.056,.022,.01);for(let o of[-1,1])f(n,rn,o*(r/2-.026),0,.114,.006,.052,.002);f(n,t===2?mi:rn,0,.005,.115,.111,.009,.002),f(n,t===2?mi:rn,0,-.009,.115,.059,.005,.002),t===2&&f(n,"#d44534",-.04,-.017,-.133,.024,.003,.085)}return e}function Io(i,e,t,n=!1){let s=ye(i,"Mano"+e);M(s,t,0,0,-.012,.044,.044,.059,16),M(s,t,0,0,.035,.038,.057,.064,18);let r=[],o=[];for(let c=0;c<4;c++){let l=ye(s,"Dedo"+e+"_"+c,0,.038-c*.025,.062),u=[.084,.091,.084,.066][c],h=.0148-c*7e-4;if(n){let d=ye(l,"Punta"+e+"_"+c,0,0,u*.49);Ge(l,t,[[0,0,-.013,h*.8],[.002*e,0,.002,h*1.08],[.002*e,0,u*.38,h],[0,0,u*.52,h*.9]],[0,1,0],10,2),Ge(d,t,[[0,0,-.007,h*.92],[0,0,.004,h],[0,0,u*.3,h*.96],[-.005*e,0,u*.46,h*.78],[-.009*e,0,u*.51,1e-4]],[0,1,0],10,2),o.push(d)}else Ge(l,t,[[0,0,-.013,h*.8],[.002*e,0,.002,h*1.08],[.004*e,0,.033,h],[0,0,u*.72,h*.96],[-.009*e,0,u-.007,h*.8],[-.013*e,0,u,1e-4]],[0,1,0],10,2);r.push(l)}let a=ye(s,"Pulgar"+e,-e*.009,.026,.008);return Ge(a,t,[[0,-.013,-.017,.016],[-.009*e,.012,.003,.024],[-.013*e,.038,.025,.02],[-.016*e,.052,.051,.017],[-.016*e,.056,.067,5e-5]],[1,0,0],12,3),{wrist:s,grip(c,l,u,h=0){let d=u?.point||0,m=u?.spread||0;r.forEach((p,g)=>{let x=.067+.72*c+g*.043*c-.027*l,_=g&&d?1.16:u?.curl||.035;p.rotation.y=-e*(x+(_-x)*h),p.rotation.x=(g-1.5)*m*h,o[g]&&(o[g].rotation.y=-e*(g&&d?1.32:u?.curl||.035)*h)}),a.rotation.z=e*((.4*c-.22*l-.16)*(1-h)+(.62*d-.36)*h),a.rotation.y=-e*.59*d*h}}}function P0({kind:i,t:e,w:t}){let n=i==="risa"?t:0,s=i==="estres"?t:0,r=i==="no"?t:0,o=.5+.5*T(20*e+.58*T(7*e)),a=T(10*(e-.25));return{lean:s*.19+n*(.065+.045*o),lift:n*.019*o,nod:s*.57-n*(.06+.095*o)+r*.049,yaw:r*.49*a,roll:n*.071+s*.034*T(5*e)+r*.042*a,smile:n*(.8+.2*o)+(i==="saludo"?.56*t:0),frown:s*.7+r*.37,laugh:n,beat:o}}function Lo(i,e){let t=i.normalize(),n=e.cross(t).normalize(),s=ve().crossVectors(t,n);return new Ii().setFromRotationMatrix(new qn().makeBasis(n,s,t))}function I0(i,e,t,n=0,s=null){let{kind:r,t:o}=i,a=e<0,c=T(11.4*(o-.3)),l=T(10*(o-.25)),u=T(20*o+.58*T(7*o));if(r==="saludo"&&a||r==="no"){let h=r==="saludo",d=h?c:l,m=e*(h?.405:.244)+(h?.069:.061)*d,p=h?.665-.018*d*d:.46+.017*N(10*o);return{pos:t?ve(e*(h?.225:.19)+.044*d,h?-.085-.016*d*d:-.163+.014*N(10*o),h?.416:.45):ve(m,p,h?.24:.353),q:Lo(ve(d*(h?.45:.3),1,.09),ve(-e,0,.1*e)),spread:h?.16:.09,pole:ve(.64*e,-1,-.28)}}if(r==="estres"){let h=.009*T(o*9);return{pos:t?ve(e*(.155+h),-.064+h,.234+h):ve(e*.213,-.082+h,.113).applyMatrix4(s.head.matrix).applyMatrix4(s.pivot.matrix),q:Lo(t?ve(-e*.15,.96,-.22):ve(-e*.15,1,-.19),ve(0,-.22,-1)),spread:.118,pole:ve(.64*e,-.93,1.21)}}if(r==="apuntar"||r==="risa"){let h=r==="risa";if(a){let d=t?0:Math.max(-1.03,Math.min(.89,n)),m=h?.014*u:0;return{pos:t?ve(-.147,-.145+m,.461):ve(-.194,.398+.508*T(d)+m,.504*N(d)),q:Lo(t?ve(.32,.21+m,1):ve(.05,T(d)+m,N(d)),ve(.12,1,0)),point:1,pole:ve(-.55,-1,-.16)}}if(h)return{pos:t?ve(.155,-.176+.016*u,.314):ve(.095,.148+.013*u,.218),q:Lo(ve(-1,.06,.025),ve(0,1,-.08)),curl:.15,pole:ve(1,-.86,.13)}}}function L0(i,e,t,n,s,r,o,a,c){let l=I0(i,e,!1,s,n);if(!l)return;let u=i.w,h=4*u*(1-u);o.lerp(l.pos.applyMatrix4(t.matrix),u),o.z+=.128*h,o.x+=e*.042*h,a.lerp(l.pole,u);let d=o.clone().sub(r);return d.length()>c&&o.copy(r).add(d.setLength(c)),l}function U0(i){let e=ye(null,"Gesto"+i),t=ye(e,"Pu\xF1o"+i),{wrist:n,grip:s}=Io(e,i,"#1f3649",!0),r=(a,c)=>G(t,a,c,20,2);r("#103b46",[[-.53,.082],[-.27,.077],[-.173,.072],[-.113,.068],[-.093,.057]]),r("#1f3649",[[-.133,.062],[-.125,.066],[-.076,.061],[-.038,.052],[-.012,.045],[.003,.038],[.011,.021]]),r("#ffba39",[[-.122,.066],[-.12,.068],[-.107,.067],[-.104,.065]]),r("#365368",[[-.077,.061],[-.073,.063],[-.061,.06],[-.058,.055]]),Wi(e);let o=ve(0,-1,0);return function(c){let l=I0(c,i,!0);if(!l||c.w<=0)return;let{eye:u,yaw:h,pitch:d,w:m}=c;e.position.set(...u),e.rotation.set(-d,h+I,0,"YXZ");let p=n.position.set(i*.265,-.64,.315).lerp(l.pos,m);p.z+=.07*T(I*m),t.position.copy(p);let g=ve(i*.305,-.563,.023).sub(p).normalize();return t.quaternion.setFromUnitVectors(o,g),n.quaternion.identity().slerp(l.q,m),s((1-m)*.7,0,l,m),e}}var sd="#103b46",Uo="#ffba39";function rd(i,e){let t=new Ot,n=new ti,s=new Ot;t.moveTo(23,3),t.lineTo(59,3),t.quadraticCurveTo(79,3,79,23),t.lineTo(79,59),t.quadraticCurveTo(79,79,59,79),t.lineTo(23,79),t.quadraticCurveTo(3,79,3,59),t.lineTo(3,23),t.quadraticCurveTo(3,3,23,3),n.moveTo(27,20),n.quadraticCurveTo(20,20,20,27),n.lineTo(20,55),n.quadraticCurveTo(20,62,27,62),n.lineTo(55,62),n.quadraticCurveTo(62,62,62,55),n.lineTo(62,27),n.quadraticCurveTo(62,20,55,20);for(let[r,o]of[[48,20],[48,37],[41,33],[34,37],[34,20],[27,20]])n.lineTo(r,o);t.holes.push(n),s.moveTo(39,48),s.lineTo(62,48),s.lineTo(91,82),s.lineTo(68,82),s.closePath();for(let r of[t,s]){let h=function(g,x){return c.push(g,x,.216-.25*x-3.45*x*x-2*g*g+(r===s?.0025:0)),c.length/3-1},d=function(g,x,_){for(let v=0;v<3;v++){let y=c[g*3],b=c[g*3+1],w=c[x*3],D=c[x*3+1];if((y-w)**2+(b-D)**2>.032**2){let F=Math.min(g,x)*1024+Math.max(g,x);u.has(F)||u.set(F,h((y+w)/2,(b+D)/2));let H=u.get(F);d(g,H,_),d(H,x,_);return}[g,x,_]=[x,_,g]}l.push(g,_,x)},o=new jn(r,e(5,3,2)),a=o.attributes.position,c=[],l=[],u=new Map;for(let g=0;g<a.count;g++)h(.00124*(a.getX(g)-44),.00124*(41-a.getY(g)));let m=o.index.array;for(let g=0;g<m.length;g+=3)d(m[g],m[g+1],m[g+2]);let p=new Ht;p.setAttribute("position",new lt(c,3)),p.setIndex(l),Ce(i,p,r===s?Uo:"#fff5dc",0,.179,0)}}function D0(i,{n:e,fino:t,lejos:n,bola:s,hilo:r}){let o=[[.071,.237,.225],[.093,.241,.229],[.145,.236,.225],[.196,.22,.21],[.241,.181,.173],[.273,.114,.109],[.285,.001,.001]];function a(h,d,m=0){let[p,g,x]=Ui(o,d),_=N(h);return[(g+m)*T(h),p+.037*_*(1-d),-.011+(x+m)*_]}let c=e(60,36,24);if(Ce(i,dt(c,e(18,12,6),(h,d)=>a(pe*h,d)),sd),Ce(i,dt(c,e(4,3,2),(h,d)=>{let[m,p,g]=a(pe*h,0,-.068*(1-d)**3);return[m,p-.007*T(I*d),g]}),"#0d303a"),s(i,Uo,0,.286,-.011,.021,.012,.021,14),!n){for(let h=0;h<6;h++){let d=pe*(h+.5)/6;if(r(i,"#285560",Array.from({length:13},(m,p)=>a(d,p/12,4e-4)),.0022,6,1),t&&h>0&&h<5){let[m,p,g]=a(d+I/6,.54,.001);s(i,"#092d33",m,p,g,.006,.006,.006,8)}}if(Ce(i,dt(c,1,(h,d)=>a(pe*h,.059+.019*d,.001)),"#39717a"),f(i,"#092d35",0,.051,-.239,.128,.028,.013,.005),f(i,"#eea73a",.039,.051,-.247,.019,.035,.009,.004),t)for(let h=-2;h<=1;h++)s(i,"#34717b",.017*h,.051,-.246,.004,.004,.002,8)}function l(h,d,m){let p=(h-.5)*2.91,g=T(p),x=N(p);return[.213*g,.082+.03*x*x-.008*d+m,.078+x*_t(.077,.248,d)]}let u=e(42,26,16);Ce(i,dt(u,2,(h,d)=>l(h,1-d,.008),!1),Uo),Ce(i,dt(u,2,(h,d)=>l(h,d,-.008),!1),"#d48221"),Ce(i,dt(u,e(6,4,2),(h,d)=>{let m=I*d,[p,g,x]=l(h,1,-.008*N(m));return[p+.007*T(m)*T(2.91*(h-.5)),g,x+.007*T(m)*N(2.91*(h-.5))]},!1),Uo),t&&r(i,"#f9df8d",Array.from({length:31},(h,d)=>l(.012+.976*d/30,.94,.008)),.0016,5,1),rd(i,e)}var jt=[-1,1],od="#ffbd39",gi="#fff1d7";function N0(i,e,t,n,s,r){let{n:o,lejos:a,fino:c,bola:l,tira:u,hilo:h,aro:d,tono:m}=r,p=s.variante??0,g=p%2?-1:1,x=s.oficio==="operador",_=[2,5,8].includes(p),v=p%3===1?s.colores?.coat??n:p%3===2?s.colores?.shoe??n:n,y=m(t,"#ffb67d",.14),b=m(t,"#ffd0a0",.29),w=m(t,"#171222",.42),D=p===6||p===9?v:y,F=[6,8,10,16,17,18,19].includes(e),H=m(v,"#1f1830",.3),J=[];function $(E,C,A,S,P,V=.04){let Y=ye(E,C,A,S,P);return J.push([Y,V]),Y}let k=(E,C,A,S=36,P=null)=>G(E,C,A,o(S,Math.ceil(.66*S),16),o(2,2,1),1,P);function L(E,C,A,S=[0,0,1],P=12,V=3){return u(i,C,A.map(([Y,...he])=>[Y*E,...he]),[E*S[0],S[1],S[2]],P,V)}let B=[3,9,13,15,19,23].includes(e),W=B?.224:.227,q=B?.24:.244,le=T(1.3*e),Be=dt(o(58,36,22),x?o(9,6,5):o(18,12,8),(E,C)=>{let A=pe*E,S=N(A),P=T(A),V=1.76-.7*S+([22,24,29].includes(e)?.39:-.19)*tt(0,S)**4-.08*+B+.04*le*P,Y=(1-C)*V+(x?C*(1.14-.18*S):0)+.002,he=1+.014*N(A*14+.9*C)*T(Y)-.16*(1-Ze(C*8));return[W*he*T(Y)*P,.019+q*N(Y)*he,-.013+.213*he*T(Y)*S+.034*tt(0,-S)*(1-Ze(C*7))]});Ce(i,Be,B?w:t);function te(E=.003){for(let C of jt)L(C,t,[[.136,.14,.079,.02],[.175,.087,.086,.033],[.19,.033,.069,.024],[.184,-E,.057,.006]],[.6,0,1])}function re(E=1){for(let C of jt){let A=$(i,"Mech\xF3n"+C,C*(x?.164:.181),x?.072:.1,x?.096:.11,.042);u(A,C<0?t:y,[[0,.026,0,.01],[.013*C,-.028,.003,.021,.024],[.004*C,-.103*E,.003,.014],[.014*C,-.151*E,.001,.009],[.002*C,-.19*E,.003,1e-4]],[0,0,1],10,3)}}function K(E=g,C=0){L(E,t,[[.086,.203,.068,.023],[.025,.191,.13,.083,.059],[-.065,.15-C,.171,.071,.055],[-.149,.098-C,.133,.051,.041],[-.191,.033-C,.089,.01]],[0,.36,1],16,4),L(E,D,[[.077,.213,.073,.005],[-.018,.197,.161,.039,.026],[-.108,.147-C,.176,.042,.026],[-.175,.084-C,.136,.019,.015],[-.198,.068-C,.104,.001]],[0,.4,1],12,4),L(E,t,[[.058,.211,.067,.008],[.101,.161,.146,.059,.046],[.16,.109,.137,.052,.036],[.193,.071,.086,.026],[.198,.029,.064,.005]],[0,0,1],14,4),c&&(L(E,b,[[.056,.208,.12,.001],[-.022,.183,.2,.005],[-.109,.136-C,.201,.004],[-.161,.093-C,.169,.001]],[0,0,1],7,4),L(E,b,[[.112,.203,.131,.001],[.152,.155,.157,.004],[.191,.096,.135,.001]],[0,0,1],7,4))}function j(E=g){for(let C=0;C<2;C++)h(i,C?gi:v,[[E*(.126+C*.014),.126-C*.018,.198-C*.007],[E*(.153+C*.012),.134-C*.018,.185-C*.008],[E*(.178+C*.009),.141-C*.018,.156-C*.009]],.0055,8)}function He(E=g,C=.172,A=.14,S=.179){let P=ye(i,"Flor",E*C,A,S);P.rotation.y=E*.58;for(let V=0;V<6;V++){let Y=pe*V/6;l(P,gi,.028*T(Y),.028*N(Y),0,.014,.024,.009,9).rotation.z=-Y}l(P,v,0,0,.009,.021,.021,.01,12)}function at(E,C,A,S){let P=ye(i,"Lazo",C,A,S);P.rotation.y=E*.42;for(let V of jt)l(P,v,V*.036,V*E*.014,-.004,.039,.029,.016,12).rotation.z=V*.2+E*.21,a||(l(P,H,V*.025,V*E*.009,.008,.019,.011,.005,8).rotation.z=E*.35);l(P,v,0,0,.009,.019,.021,.013,12)}function We(E=.005){for(let C of jt)L(C,t,[[-.012,.205,.068,.025],[.041,.202,.132,.058,.051],[.105,.159+E,.148,.069,.056],[.175,.087,.112,.045,.034],[.19,.007,.093,.002]],[.45,.15,1],14,4),a||L(C,F&&C===g?v:y,[[0,.211,.121,.001],[.073,.183,.195,.012,.006],[.146,.126,.176,.009,.005],[.19,.051,.135,.001]],[.3,.1,1],9,3)}function pt(E=.071){let C=dt(o(34,22,12),o(14,10,6),(A,S)=>{let P=2.18*(A-.5),V=T(P),Y=N(P),he=sr(1,S*1.12),st=E-.017*P*P+.004*N(P*14)-.004*T(P*7),ze=(1-he)*Math.acos((st-.018)/.241)+.01,$e=1-.2*(1-Ze(12*S))+.012*N(14*P);return[.231*V*T(ze)*$e,_t(st,.018+.241*N(ze),Ze(S*10)),-.006+.23*Y*T(ze)*$e]},!1);Ce(i,C,t)}function Ct(E=g,C=0){L(E,t,[[-.148,.117,.09,.014],[-.078,.183,.124,.063],[.009,.207+C,.122,.083],[.119,.179+C,.094,.083],[.169,.102,.097,.027],[.193,.053,.071,.003]],[0,.35,1],15,4),L(E,t,[[.091,.186,.097,.028],[.047,.173+C,.167,.067,.055],[-.064,.148,.181,.069,.046],[-.15,.119,.13,.042],[-.19,.078,.079,.003]],[0,.33,1],14,4),L(E,D,[[.098,.21,.14,.001],[.019,.208+C,.199,.024,.018],[-.086,.165,.211,.024,.015],[-.148,.13,.169,.007],[-.171,.104,.118,1e-4]],[.1,.5,1],11,4)}function xt(E=g){Ct(E,.021),L(E,t,[[.047,.235,.063,.035],[.071,.239,.142,.068],[.001,.189,.197,.067,.047],[-.092,.17,.181,.066,.044],[-.163,.187,.12,.044],[-.179,.212,.094,.001]],[.1,.6,1],14,4),L(E,D,[[.071,.243,.15,.001],[.013,.215,.241,.018,.009],[-.069,.191,.228,.014,.01],[-.14,.18,.17,.001]],[.1,.5,1],9,4)}function $t(E=g){L(E,t,[[.135,.174,.077,.034],[.054,.19,.139,.063,.055],[-.025,.154,.177,.084,.055],[-.119,.083,.16,.056,.04],[-.166,.014,.129,.024],[-.161,-.055,.127,.001]],[.1,.3,1],16,4),L(E,t,[[.126,.178,.069,.009],[.153,.143,.129,.049],[.175,.08,.121,.036],[.196,.019,.099,.006]],[.4,0,1],14,4),L(E,v,[[.069,.205,.149,.001],[.016,.182,.227,.018,.009],[-.084,.124,.215,.015,.009],[-.15,.056,.174,.01,.006],[-.182,-.006,.12,.001]],[.2,.5,1],10,4)}function ft(E,C=0){let A=E*(1+.045*(p%4-1)),S=[7,26].includes(e);k(i,w,[[-A-.018,.11,.011,-.13],[-A-.013,.164,.055,-.126],[-A,.223,.088,-.127],[-A*.54,.235,.131,-.119],[-.012,.231,.167,-.097],[.097,S?.198:.222,S?.144:.17,S?-.045:-.071],[.192,.164,.122,-.064],[.236,.084,.07,-.061],[.25,.001,.001,-.058]],42,(P,V,Y,he,st)=>[P+.009*C*N(24*V),V-.009*(1-st)*N(8*he),Y+.005*T(11*he)]);for(let P of jt){let V=C*P;L(P,t,[[.126,.151,.061,.022],[S?.151:.179,.114,.049,S?.032:.063,.07],[.202,0,.041,.057,.075],[.206+.017*V,-.47*A,.031,.053,.067],[.205-.014*V,-.85*A,.053,.042,.055],[.179+.037*Rt(C),-A-.016,.063,.001]],[.65,0,1],14,4),a||L(P,F&&P===g?v:y,[[S?.167:.182,S?.065:.108,.082,.001],[.197,.03,.115,.015,.007],[.213+.017*V,-.47*A,.097,.013,.008],[.202-.014*V,-.86*A,.108,.01,.005],[.188+.036*Rt(C),-A,.075,.001]],[.2,0,1],9,3)}}function At(E,C,A,S,P,V,Y,he){l(E,t,C,A,S,P,V,Y,20);let st=a?Math.ceil(he*.55):he;for(let ze=0;ze<st;ze++){let $e=pe*ze/st,Qe=.36+.042*T(ze*12.3),Hn=.88+.07*N(ze*5.4);l(E,ze%5===1?m(t,y,.34):t,C+P*Hn*T($e),A+V*Hn*N($e),S+Y*.12*T(ze*1.5),Qe*P,Qe*V,Qe*Y,12)}if(!a)for(let ze of jt)for(let $e=0;$e<6;$e++){let Qe=pe*($e+.12)/6;l(E,t,C+P*.53*T(Qe),A+V*.53*N(Qe),S+ze*Y*.72,.36*P,.37*V,.32*Y,10)}}function Ke(E=.153,C=.059){let A=o(14,12,9)+p%3;E+=.003*(p%4);for(let S=0;S<A;S++){let P=pe*S/A,V=C*(1+.12*N(S*4));l(i,S%4===1?y:t,.169*T(P),E-.028*N(P)+.012*T(P*4),.153*N(P)-.016,V,V*1.16,V,13)}l(i,t,0,E+.043,-.015,.187,.108,.17,20)}function X(){if(l(i,t,0,.063,-.079,.216,.211,.18,26),!a)for(let A of jt)for(let S=0;S<4;S++){let P=.35*S+.17;L(A,S%2?t:y,[[.095,-.103,-.108,.017],[.167-.035*S,-.012,-.156-.028*S,.061,.033],[.172-.043*S,.14,-.147-.023*S,.072,.039],[.05,.266,-.075,.018]],[T(P),0,-1],11,3)}let E=$(i,"Mo\xF1o",-.025*g,.256,-.096);d(E,v,0,-.016,.003,.099,.019,26).rotation.x=I/2-.24,l(E,t,0,.063,-.016,.134,.121,.119,20);let C=a?6:8;for(let A=0;A<C;A++){let S=pe*A/C,P=T(S),V=N(S);u(E,A%3===0?D:t,[[.055*P,-.019,.055*V,.026],[.099*P,.033,.103*V,.053,.042],[.106*T(S+.33),.102,.098*N(S+.33),.06,.048],[.062*T(S+.85),.158,.051*N(S+.85),.052,.038],[.008,.166,0,.004]],[P,0,V],11,3)}for(let A of jt)L(A,t,[[.078,.202,.069,.039],[.174,.132,.074,.069,.069],[.191,.053,.076,.034],[.187,.002,.067,.017],[.171,-.053,.081,.002]],[.7,0,1],12,4)}function ne(E,C=!1){let A=C?.116:.028,S=C?.207:.167,P=C?-.113:-.198,V=$(i,"Coleta",E*A,S,P,.061);l(V,v,0,0,0,.063,.061,.06,16),u(V,t,[[0,0,0,.038],[E*.031,.023,-.047,.058],[E*.1,-.008,-.097,.086],[E*.141,-.115,-.125,.082],[E*.127,-.259,-.136,.063],[E*.167,-.329,-.14,.038],[E*.193,-.332,-.143,1e-4]],[0,0,1],15,4),a||u(V,D,[[0,0,0,.002],[E*.072,.004,-.015,.024],[E*.144,-.046,-.036,.028],[E*.168,-.176,-.054,.024],[E*.146,-.259,-.076,.013],[E*.176,-.33,-.111,.002]],[0,0,1],10,4)}function oe(E,C){let A=$(i,"Trenza"+E,E*(C?.173:.194),C?.105:.008,C?-.073:.031,.038*E),S=(C?7:6)-(_?1:0);for(let P=0;P<S;P++){let V=.046-P*.002,Y=-.048*P,he=E*(.021+.011*T(P*.8)+(C?.022:0)),st=.012*P;for(let ze of jt)l(A,ze===1?t:m(t,y,.41),he+.013*ze,Y+.008*ze,st,V*.78,V*1.23,V*.86,11).rotation.z=ze*.47;(P===2&&C||P===S-1)&&(d(A,v,he,Y-.019,st,.035,.008,16).rotation.x=I/2-.21)}l(A,t,.02*E,-.048*S-.009,.012*S,.03,.045,.028,12)}function we(E,C=.041,A=.095){let S=ye(i,"Cinta",0,A,-.011);S.rotation.z=g*.035,k(S,E,[[-C*.5,.22,.212],[-C*.41,.232,.22],[C*.36,.226,.21],[C*.5,.21,.193]],46),a||k(S,gi,[[-C*.22,.233,.221],[-C*.12,.233,.22]],44)}function R(E){let C=E==="lana",A=E==="andino",S=ye(i,"Gorro",0,C?.107:.119,-.013);S.rotation.z=-g*(A?.026:.078),S.rotation.x=-.09;let P=C?v:A?H:m(t,v,p%2?.28:.14),V=m(P,"#271934",.14);if(k(S,V,[[-.016,.217,.207],[.05,.228,.216],[.1,.216,.203,-.004],[.156,.18,.171,C?-.014:-.034],[.191,.127,.122,C?-.025:-.073],[.206,.072,.077,C?-.026:-.106],[.21,.005,.006,C?-.026:-.114]],54,(Y,he,st,ze)=>[Y*(1+.008*N(22*ze)),he,st*(1+.008*N(22*ze))]),k(S,P,[[-.036,.217,.203],[-.032,.234,.218],[-.019,.24,.224],[.031,.238,.222],[.046,.231,.216],[.049,.218,.205]],92,(Y,he,st,ze)=>[Y*(1+.006*N(ze*40)),he,st*(1+.006*N(ze*40))]),_&&!A&&(k(S,gi,[[-.022,.242,.226],[-.015,.243,.227]],44),k(S,H,[[.009,.243,.227],[.021,.242,.226]],44)),C&&(p===3||p===7)&&l(S,gi,0,.214,-.027,.054,.05,.054,14),c&&C)for(let Y=0;Y<10;Y++){let he=Y*pe/10;h(S,m(P,"#2d1920",.22),[[.224*T(he),.049,.213*N(he)],[.212*T(he),.111,.201*N(he)-.007],[.164*T(he),.169,.155*N(he)-.018],[.093*T(he),.202,.1*N(he)-.025],[.005*T(he),.211,.006*N(he)-.026]],.002,5,2)}if(A){l(S,v,0,.216,-.086,.059,.055,.058,14),k(S,v,[[-.023,.241,.226],[-.016,.242,.227],[.015,.242,.227],[.023,.24,.225]],42);for(let Y of jt){l(S,P,Y*.217,-.091,.021,.039,.113,.092,14);let he=$(S,"Borla"+Y,Y*.233,-.169,.025,.088);h(he,gi,[[0,0,0],[Y*.015,-.072,.003],[Y*.009,-.116,.03]],.008),l(he,v,Y*.009,-.116,.03,.028,.033,.028,11)}if(!a)for(let Y=0;Y<20;Y++){let he=Y*pe/20,st=f(S,gi,.242*T(he),0,.226*N(he),.019,.019,.004);st.rotation.order="YXZ",st.rotation.y=he,st.rotation.z=I/4}}else{let Y=ye(S,"Etiqueta",g*.121,.004,.195);Y.rotation.y=g*.54,f(Y,C?gi:v,0,0,0,.056,.068,.007,a?0:.004),a||(h(Y,"#7c382e",[[-.019,-.01,.004],[.001,.013,.004],[.019,-.01,.004]],.003,6,1),l(Y,od,.013,.012,.005,.005,.005,.002,8))}if(te(.046),!a)for(let Y of jt)for(let he=0;he<4;he++)l(i,he%2?w:t,Y*(.169-.042*he),-.027-.009*he,-.093-.035*he,.044,.068,.043,11);for(let Y=0;Y<4;Y++){let he=-.126+Y*.055;L(g,Y%2?y:t,[[he+.016,.125,.13,.01],[he+.017,.087,.151,.044,.026],[he-.01,.064+.006*Y,.163,.028,.021],[he-.03,.073+.006*Y,.163,.001]])}}function z(E){let C=ye(i,"Gorra",0,.114,-.009);C.rotation.y=(E?I:0)+g*(.14+.04*(p%3)),C.rotation.x=-.075;let A=m(s.colores?.coat??t,"#232137",p>5?.19:.4);if(k(C,A,[[-.043,.22,.209],[-.035,.241,.226],[.033,.233,.215],[.086,.224,.2],[.155,.169,.157],[.185,.095,.11],[.2,.003,.004]],48),l(C,v,0,.201,0,.023,.013,.022,12),l(C,v,0,-.038,.196,.211,.015,.153,24),!a)for(let S=0;S<6;S++){let P=pe*S/6+I/6;h(C,m(A,gi,.21),[[.239*T(P),-.034,.225*N(P)],[.232*T(P),.055,.212*N(P)],[.184*T(P),.14,.172*N(P)],[.088*T(P),.19,.102*N(P)],[0,.2,0]],.0026,6,4)}if(E){if(l(C,t,0,-.015,-.212,.087,.071,.018,16),f(C,v,0,-.026,-.229,.184,.028,.014,a?0:.006),!a)for(let S=-2;S<=2;S++)l(C,A,.018*S,-.026,-.238,.004,.004,.003,8)}else l(C,gi,0,.035,.214,.047,.047,.007,16),f(C,v,0,.035,.222,.04,.04,.004).rotation.z=I*.25}function se(){We(.008);for(let E of jt){let C=$(i,"Rodete"+E,E*.164,.209,-.065,.021*E);if(l(C,t,0,.018,0,.106,.103,.1,22),d(C,n,0,-.044,0,.081,.011,24).rotation.x=I/2,!a)for(let A=0;A<4;A++){let S=-.95+A*.59;u(C,A===2?"#ff98ba":t,[[.056*T(S),-.048,.053*N(S),.013],[.09*T(S),.013,.087*N(S),.023,.019],[.075*T(S+.44),.076,.07*N(S+.44),.026,.019],[0,.116,0,.005]],[T(S),0,N(S)],10,4)}L(E,t,[[.145,.159,.063,.021],[.185,.076,.088,.029],[.194,-.043,.097,.026],[.177,-.151,.082,.021],[.195,-.203,.082,.001]]),a||L(E,"#ffc3d8",[[.176,.11,.108,.001],[.189,.028,.124,.005],[.186,-.078,.119,.005],[.183,-.157,.1,.001]])}for(let E of[0,.022])h(i,"#ffcd68",[[-.17,.09+E,.166],[-.139,.11+E,.187],[-.107,.13+E,.202]],.0055,8,3)}function ge(){D0(i,r);let E=[1,5,13,23,25,29].includes(e),C={6:.18,7:.12,8:.22,10:.3,11:.269,20:.15,26:.21,28:.18}[e],A=([7,8,11,28].includes(e)?.016:.005)*g;if(C){let P=C*(1+.034*(p%4-1));k(i,w,[[-P-.01,.055,.022,-.127],[-P,.18,.064,-.131],[-.88*P,.213,.093,-.128],[-.48*P,.222,.128,-.112],[-.018,.226,.143,-.081],[.036,.208,.117,-.057],[.088,.154,.086,-.048]],36,(V,Y,he,st,ze)=>[V+A*T(24*Y)*(1-ze),Y-.009*(1-ze)*N(8*st),he+.004*T(11*st)]);for(let V of jt)L(V,t,[[.156,.092,.061,.017],[.182,.043,.069,.034,.041],[.205,-.04,.056,.049,.055],[.204+A,-.55*P,.057,.054,.062],[.199-A,-.89*P,.065,.041,.051],[.171+2*Rt(A),-P-.023,.063,.001]],[.5,0,1],13,4),a||L(V,F&&V===g?v:D,[[.181,.054,.093,.001],[.205,-.039,.112,.012,.005],[.21+A,-.55*P,.119,.016,.008],[.196-A,-.89*P,.115,.009,.005],[.174+2*Rt(A),-P-.015,.077,.001]],[.25,0,1],9,3)}else if(E){let P=o(13,10,8)+p%3;for(let V=0;V<P;V++){let Y=1.25+3.78*V/(P-1),he=(e===29?.068:e===5?.052:.042)*(1+.13*T(V*3.4));l(i,V%4===1?y:t,.186*T(Y),.021+.043*N(Y)-.68*he+.008*T(V*5),.177*N(Y)-.01,he,1.1*he,he,12)}}else if(e===4)for(let P of jt)At(i,.195*P,-.073,-.135,.092,.085,.098,10);else if(e===12||e===24)for(let P of jt)oe(P,!1);else if(e===0){if(l(i,t,0,-.052,-.227,.116,.1,.096,18),!a)for(let P=-2;P<=2;P++){let V=.52*P;u(i,P===1?D:t,[[.056*T(V),-.11,-.229,.021],[.105*T(V),-.067,-.219-.092*N(V),.037,.023],[.079*T(V+.3),-.003,-.219-.064*N(V+.3),.032],[0,.011,-.198,.013]],[T(V),0,-N(V)],10,3)}}else if([2,16,18,22].includes(e))for(let P of e===16?jt:[e===18?-g:g]){let V=$(i,"Coleta"+P,P*(e===16?.163:.11),-.015,-.156,.064);l(V,v,0,0,0,.046,.047,.042,12),u(V,t,[[0,0,0,.027],[.042*P,-.018,-.049,.052],[.089*P,-.083,-.065,.075],[.083*P,-.182,-.074,.061],[.121*P,-.254,-.076,.033],[.159*P,-.257,-.069,.001]],[0,0,1],14,4),a||u(V,F?v:y,[[.032*P,-.018,-.009,.001],[.082*P,-.077,.006,.017,.008],[.099*P,-.169,-.012,.014,.007],[.12*P,-.238,-.044,.001]],[0,0,1],9,3)}if([0,2,4,12,16,18,22].includes(e)?re(e===16?1.18:.95):C||te([14,17,21,27].includes(e)?.046:.015),[4,10,16,20].includes(e)&&!_)for(let P=-3;P<=3;P++){let V=P*.041,Y=.185-.0025*P*P;u(i,P===g&&F?v:t,[[V*.82,.132,Y-.04,.015],[V,.103,Y-.012,.03,.022],[V,.081,Y-.007,.025,.016],[V+.005*g,.074-.002*Rt(P),Y-.018,.001]],[0,0,1],10,3)}else if(![5,9,13,15,23,24,27,29].includes(e)||_){let P=(e%3===2?-1:1)*g,V=[6,8,17,19].includes(e);L(P,t,[[.054,.127,.143,.017],[.002,.111,.164,.028,.022],[-.064,.096,.164,.027,.021],[-.132,.074,.135,.025,.024],[-.17,.04,.104,.013],[-.175,V?-.036:.012,.096,.001]],[.24,.4,1],12,3),a||L(P,F?v:D,[[.015,.109,.176,.001],[-.061,.091,.184,.008,.005],[-.129,.067,.156,.008,.005],[-.171,.035,.116,.001]],[.2,.4,1],8,3)}if(e===18&&He(g,.216,.011,.095),e===28&&at(g,g*.219,.008,.096),!a&&[0,6,14,20].includes(e))for(let P of[0,.014])h(i,P?v:gi,[[.148*g,.043+P,.129],[.17*g,.033+P,.121],[.187*g,.023+P,.109]],.004,7,2)}if(x)ge();else if(s.oficio==="libreria")se();else switch(e){case 0:X(),K(),p===4||p===7?He(g):j(),re();break;case 1:R("lana");break;case 2:ne(g,!0),_?(K(-g),j(-g)):(We(.018),He(-g)),re(1.13);break;case 3:if(te(.01),_){xt(-g);break}Ct(-g,.014);for(let E=0;E<3;E++)L(g,E===1?y:t,[[.071-.053*E,.186,.097,.022],[.107-.06*E,.17,.171,.045],[.157-.068*E,.112,.154+.021*E,.034],[.202-.072*E,.097-.011*E,.13+.025*E,.001]]);break;case 4:_?We():pt(.085);for(let E of jt)At(i,.181*E,_?.116:.185,-.085,.113,.12,.106,12);re(.92);break;case 5:Ke(.158,.071),te(.03);break;case 6:ft(.188,.26),$t(-g),j(g);break;case 7:ft(.121,.56),R("ca\xEDdo");break;case 8:ft(.239,.92),Ct(g,.024),L(g,v,[[.092,.179,.07,.002],[.082,.14,.206,.02],[-.011,.103,.201,.016],[-.092,.061,.177,.001]]);break;case 9:_?Ct():xt();break;case 10:ft(.328,.19),_?pt(.067):We(.019);break;case 11:ft(.289,.61),_?K():We();break;case 12:for(let E of jt){oe(E,!0);for(let C=0;C<3;C++)L(E,C===2?y:t,[[.022+C*.039,.148-.02*C,.129-.016*C,.021],[.039+C*.047,.205-.018*C,.125-.024*C,.034],[.082+.03*C,.225-.02*C,.034,.046],[.162,.117,-.11,.018]],[1,0,0],11,4)}break;case 13:Ke(.188,_?.068:.05),te(.003);break;case 14:K(-g,.014),te(.055),j(-g);break;case 15:Ct(),te(.015);break;case 16:pt(.065);for(let E of jt)ne(E,!0),at(E,E*.188,.161,.101);re(1.32);break;case 17:$t(g),te(.045);break;case 18:ne(-g,!0),xt(-g),re(),He(g,.202,.113,.142);break;case 19:Ct(-g,.024),te(.018);for(let E=0;E<3;E++)L(g,E===1?v:t,[[-.112+E*.072,.171,.102,.036],[-.098+E*.072,.224,.16,.044],[-.077+E*.073,.272,.133,.036],[-.044+E*.078,.315-.016*E,.097,2e-4]],[0,.6,1],12,3);break;case 20:ft(.167),_?(K(),He()):(pt(.088),j());break;case 21:_?K():We(.013),te(.044);break;case 22:ne(g,!0),we(v,.072,.111),re(.91);break;case 23:Ke(.163,.053),we(v,.048);break;case 24:for(let E of jt)oe(E,!1);if(we(v,.057,.109),!a)for(let E=-6;E<=6;E++){let C=E*.233,A=f(i,H,.23*T(C),.115+g*.008*T(C),-.011+.218*N(C),.015,.015,.006);A.rotation.order="YXZ",A.rotation.y=C,A.rotation.z=I/4}break;case 25:R("andino");break;case 26:ft(.237,.32),z(!1);break;case 27:te(.029),z(!0);break;case 28:ft(.184,-.9),xt(-g),at(g,g*.178,.207,.174);break;case 29:At(i,0,.132,-.051,_?.242:.259,_?.185:.219,.207,20);break}return E=>{for(let C=0;C<J.length;C++){let[A,S]=J[C];A.rotation.z=S*T(17*E+C),A.rotation.x=S*(.61*T(29*E)+.43*T(11*E+C))}}}var As=(i,e,t,n)=>h0(-i*i/(t*t)-e*e/(n*n)),sc="#12101a",rc="#ffba35",ad="#fff1cb",cd="#dde3fc",F0=[-1,1],ld=[[1,1,.94,"punto",82,6,38,"","","aro"],[1.04,1,1.04,"punto",80,10,41,"redonda","corta",""],[.97,.98,.9,"\xF3valo",85,5,40,"","","perla"],[1.03,.98,1.06,"seda",82,8,47,"","",""],[1.06,.95,1.08,"arco",80,6,36,"","","gota"],[1.04,.96,1.13,"\xF3valo",79,9,40,"fina","sombra",""],[.96,1.02,.87,"ala",80,6,33,"","","doble"],[.95,1.04,.96,"luna",78,8,38,"","chivo","aro"],[.97,.98,.93,"ojal",83,6,41,"","","aro"],[1.05,1.01,1.17,"punto",84,10,46,"","patillas","perla"],[.98,1.04,.88,"ala",82,6,36,"","","doble"],[1.06,1.05,1.12,"luna",79,10,44,"","larga","doble"],[1.02,.96,.98,"punto",86,7,43,"","","grande"],[.99,1.03,1.1,"ojal",79,9,42,"","sombra","perla"],[.95,1.03,.91,"\xF3valo",77,6,34,"recta","","perla"],[.97,1.02,1.01,"punto",81,9,38,"recta","chivo",""],[.98,.99,.85,"ojal",83,5,33,"","","gota"],[.93,1.04,.93,"ala",80,6,37,"","mosca","doble"],[1,1,.92,"ala",84,7,43,"","","gota"],[.96,.98,.94,"\xF3valo",80,8,43,"","","doble"],[1.06,.95,1.05,"punto",81,6,36,"redonda","","perla"],[1.03,.99,1.13,"arco",81,10,40,"fina","bigote",""],[.96,1.01,1.04,"seda",80,7,44,"","","perla"],[1.04,1.04,1.15,"\xF3valo",83,10,47,"","corta",""],[1.03,.98,1.04,"\xF3valo",84,7,38,"","","gota"],[1.06,.98,1.09,"punto",79,9,42,"","bigote",""],[1,1.01,.94,"luna",82,6,42,"","","aro"],[1.03,.95,1.03,"arco",80,8,44,"","","perla"],[1.05,.96,.91,"ojal",81,6,42,"mariposa","","perla"],[.99,1.02,1.1,"seda",83,10,41,"recta","patillas",""]],ud={punto:[.021,.022,1,0],\u00F3valo:[.018,.026,1,0],seda:[.025,.016,.95,.04],ala:[.025,.018,1.42,.17],ojal:[.023,.021,1.24,.07],luna:[.021,.015,1,-.08],arco:[.021,.021,1,0]};function hd(i){let e=!!i.lejano,t=!!i.medio&&!e,n=!t&&!e,s=(u,h,d)=>e?d:t?h:u;function r(u,h,d,m,p,g,x=g,_=g,v=12){let y=v>16?s(v,Math.round(.66*v),9):s(v,tt(6,Math.round(.7*v)),6);return M(u,h,d,m,p,g,x,_,y)}function o(u,h,d,m=[0,0,1],p=10,g=3){return Ge(u,h,d,m,s(p,tt(5,Math.ceil(.72*p)),p>9?6:4),s(g,tt(1,g-1),1))}function a(u,h,d,m=.003,p=7,g=2){return o(u,h,d.map(x=>[...x,m]),[0,0,1],p,g)}function c(u,h,d,m,p,g,x,_=24){return Ce(u,new tr(g,x,s(7,5,4),s(_,Math.ceil(.68*_),10)),h,d,m,p)}function l(u,h,d){return new ht(u).convertLinearToSRGB().lerp(new ht(h).convertLinearToSRGB(),d).convertSRGBToLinear()}return{n:s,lejos:e,medio:t,fino:n,bola:r,tira:o,hilo:a,aro:c,tono:l}}function O0(i,e,t,n={}){let s=n.base??+e,r=n.variante??0,[o,a,c,l,u,h,d,m,p,g]=ld[s],x=ye(i,"Cuello"),_=ye(x,"Cabeza",0,.14,.004);_.scale.set(o,a,1);let v=hd(n),{n:y,lejos:b,fino:w,bola:D,tira:F,hilo:H,aro:J,tono:$}=v,k=n.oficio==="libreria",L=k?"#ed72a4":n.pelo??(e?"#30232d":"#712f25"),B=n.acento??(e?"#ec642f":rc),W=[6,7,8,10,11,14,16,17,19].includes(s)?cd:rc,q=k?"redonda":m?r===4?"fina":r===7?"recta":m:r===7&&l!=="ala"?"fina":"",le=q==="fina"?$(L,W,.42):$("#292438",B,[2,5,8].includes(r)?.42:0),Be=r===3?l==="\xF3valo"?"punto":"\xF3valo":r===5?"punto":r===8?e?"seda":"ojal":l,te=u*.001+(r===2?.003:r===6?-.003:0),re=-.012+(s%4-1.5)*.002,K=[[-.194,.001,.001,.033],[-.183,.071*c,.074,.032],[-.155,.131*c,.118,.019],[-.112,.17*(1+(c-1)*.45),.149,.008],[-.06,.195,.172,0],[.001,.202,.182,-.003],[.063,.2,.186,-.008],[.119,.188,.18,-.011],[.171,.157,.148,-.013],[.208,.099,.1,-.014],[.225,.001,.001,-.013]],j=y(48,30,18),He=Array.from({length:j+1},(A,S)=>Ui(K,S/j)),at=(A,S)=>.006*As(Rt(A)-.105,S+.066,.054,.038)+.007*As(A,S+.108,.071,.039)+.006*As(A,S+.026,.022,.038)+(e?.03:.022)*As(A,S+.053,e?.03:.024,.021);function We(A){let S=1;for(;S<j&&He[S][0]<A;)S++;let P=He[S-1],V=He[S],Y=zn((A-P[0])/(V[0]-P[0]));return[_t(P[1],V[1],Y),_t(P[2],V[2],Y),_t(P[3],V[3],Y)]}function pt(A,S){let[P,V,Y]=We(S);return Y+V*Yn(tt(0,1-(A/P)**2))+at(A,S)}let Ct=dt(y(66,42,26),j,(A,S,P,V)=>{let Y=pe*A-.46*T(pe*A),[he,st,ze,$e]=He[V],Qe=st*T(Y);return[Qe,he,$e+ze*N(Y)+(N(Y)>0?at(Qe,he):0)]}),xt=new ht(t),$t=$(t,"#db3346",e?.25:.27+.19*xt.r);Ce(_,Ct,(A,S,P)=>{let V=As(Rt(A)-.111,S+.06,.049,.03)+As(A,S+.054,.029,.022)*.49;return xt.clone().lerp($t,P>0?V:0).multiplyScalar(1-.13*Ze((-S-.125)/.065))});let ft=r===9&&e&&!p?"sombra":r===4&&p==="sombra"?"corta":r===6&&p==="chivo"?"mosca":p,At=$(L,"#251925",.33);if(["sombra","corta","larga"].includes(ft)){let A=ft==="larga",S=ft==="sombra",P=dt(y(52,34,22),y(9,6,4),(V,Y)=>{let he=(V-.5)*3.32,st=-.151+.05*Ze((Rt(he)-.14)/.55)+.102*Ze((Rt(he)-.65)/.78)+.011*As(he,0,.14,1),ze=_t(-.193,st,Y),[$e,Qe,Hn]=We(ze),An=$e*T(he),ai=(A?.016:S?.002:.006)+.002*Y;return[An+T(he)*ai,ze-(A?.065:.004)*(1-Y)**2,Hn+N(he)*(Qe+ai)+at(An,ze)]},!1);Ce(_,P,S?$(t,At,.34):$(L,t,.08))}if(["bigote","larga","chivo","mosca"].includes(ft)&&((ft==="mosca"||ft==="chivo")&&(F(_,At,[[-.021,-.147,.126,.001],[0,-.156,.136,.013],[.021,-.147,.126,.001]]),ft==="chivo"&&D(_,L,0,-.176,.104,.06,.032,.032,16)),ft!=="mosca"))for(let A of F0)F(_,L,[[A*.002,-.081,.174,.006],[A*.019,-.079,.175,.012],[A*.045,-.081,.17,.011],[A*.066,-.087,.161,.007],[A*.077,-.078,.154,1e-4]],[0,0,1],10,3);let Ke=[],X=[],ne=k?"#903e63":$(L,"#1d1320",.3);for(let A of F0){let S=ye(_,"Oreja"+A,A*.199,-.036,.005);if(S.rotation.z=-.24*A,D(S,t,0,0,0,.039,.052,.03,16),b||(D(S,$(t,"#9c3042",.45),A*.008,.002,.018,.022,.033,.014,10),w&&D(S,t,-A*.002,-.004,.024,.013,.018,.009,8)),g){if(g==="aro"||g==="doble"||g==="grande"){let dn=g==="grande";J(S,W,A*.011,-(dn?.07:.057),.02,dn?.039:.022,.005,20).rotation.y=A*.49,g==="doble"&&!b&&(J(S,W,A*.024,-.033,.015,.012,.003,16).rotation.y=A*.61)}g==="gota"&&(H(S,W,[[A*.009,-.037,.023],[A*.015,-.073,.023]],.003),D(S,B,A*.014,-.079,.022,.012,.02,.012,10)),D(S,g==="perla"&&r%3?B:g==="perla"?ad:W,A*.011,-.036,.021,g==="perla"?.012:.008,.01,.009,10)}ft==="patillas"&&F(_,L,[[A*.178,.116,.048,.016],[A*.194,.049,.061,.023],[A*.185,-.028,.067,.019],[A*.174,-.067,.07,.011]],[A,.3,.15]);let P=A*te,V=re,Y=pt(P,V),he=ye(_,"\xD3rbita"+A,P,V,Y+7e-4);he.rotation.y=.37*A;let st=ye(he,"Ojo"+A),ze=ye(st,"Mirada"+A),[$e,Qe,Hn,An]=ud[Be];Ce(ze,dt(y(24,16,10),y(5,4,3),(dn,$n)=>{let Kn=-pe*dn,kt=T(Kn),nn=N(Kn),ci=N($n*1.57);return[ci*$e*kt,ci*Qe*nn*(1-(Hn-1)*kt*kt),.009*T($n*1.57)-.0016]}),sc),D(ze,"#ffffff",-$e*.32,Qe*.35,.007,.0058,.0058,.002,10),(Be==="ala"||Be==="ojal")&&!b&&F(ze,sc,[[A*.002,Qe*.71,.002,.001],[A*.016,Qe*.52,.003,.0044],[A*($e+.001),Qe*.42,.001,.0032],[A*($e+.009),Qe*.77,0,1e-4]],[0,0,1],7,3);let ai=ye(he,"P\xE1rpado"+A);F(ai,sc,[[-$e*1.13,-.002,.002,.0018],[-$e*.72,.005,.003,.0047],[0,.01,.004,.0052],[$e*.72,.005,.003,.0047],[$e*1.13,-.002,.002,.0018]],[0,0,1],8,3),Ke.push({d:A,eye:st,iris:ze,blink:ai,angulo:An});let fs=ye(_,"Ceja"+A,P,.046,pt(P,.046)+.006);fs.rotation.y=.39*A;let Ji=.001*h,wi=Be==="punto"?.009:Be==="ala"?.004:.006;if(F(fs,ne,[[-A*.035,-.003,-.003,.001],[-A*.026,.001,-.001,Ji*.82],[A*.002,wi,0,Ji],[.024*A,wi*.65,-.002,Ji*.74],[.039*A,-.004,-.004,4e-4]],[0,0,1],9,3),X.push({d:A,brow:fs}),!b&&([0,2,6,20,22,25,26].includes(s)||r===4)){let dn=$(t,"#703532",.6);for(let[$n,Kn,kt]of[[.101,-.055,.0026],[.118,-.063,.0023],[.134,-.054,.0021],[.087,-.064,.0018],[.061,-.055,.0017]]){let nn=Kn+.002*A;D(_,dn,$n*A,nn,pt($n*A,nn)+3e-4,kt,kt,kt,6)}}if(q){let dn=le,$n=q==="mariposa",Kn=q==="recta",kt=ye(_,"Marco"+A,A*.082,-.008,.179);kt.rotation.y=.27*A;let nn=q==="fina"?.0038:.0056,ci=(Ci,Ri)=>Math.sign(Ci)*Eo(Rt(Ci),Ri),Ns=dt(y(36,26,16),y(7,5,4),(Ci,Ri)=>{let ds=-pe*Ci,$i=N(ds),Vt=T(ds),pn=nn*N(pe*Ri),wn=Kn?.5:$n?.77:1;return[(.061+pn)*ci(Vt,wn),((Kn?.044:.053)+pn)*ci($i,wn)+($n?.018*A*Vt*tt(0,$i+.7):0),nn*T(pe*Ri)]});Ce(kt,Ns,dn),H(_,dn,[[A*.14,.003,.164],[A*.163,.005,.141],[A*.198,.004,.045],[A*.204,-.011,-.014]],.005,7,3),b||D(_,W,A*.146,.004,.164,.006,.005,.005,8)}}if(q&&H(_,le,[[-.024,.002,.195],[0,.012,.199],[.024,.002,.195]],.005,8,4),!b&&[6,16,18,28].includes(s)&&D(_,At,-.107,-.057,pt(-.107,-.057),.0036,.0036,.0036,8),n.guia){let A=ye(_,"Auricular"),S="#152534";H(A,S,[[.197,.09,-.016],[.22,.038,-.009],[.227,-.028,.024]],.011,10,4),D(A,S,.223,-.038,.029,.037,.058,.053,20),D(A,"#294454",.245,-.038,.04,.022,.045,.041,18),D(A,rc,.257,-.035,.051,.011,.025,.022,16),H(A,S,[[.238,-.047,.068],[.214,-.088,.102],[.162,-.108,.149],[.091,-.114,.19]],.0065,9,4),D(A,S,.082,-.114,.193,.029,.016,.016,16).rotation.y=.3}let oe=N0(_,s,L,B,n,v),we=[],R=y(26,16,10),z=y(4,3,2);for(let A=0;A<(b?2:3);A++){let S=dt(R,z,(V,Y)=>[V,Y,0],!1),P=Ao(_,S,["#481929","#fff6e4","#ed716f"][A],"Labio"+A);we.push(P)}let se=["bigote","larga","chivo"].includes(ft),ge=se?-.113:-.104,E=[];function C(A,S,P,V,Y,he,st){let[ze,$e,Qe]=S,Hn=A+s%4*1.07,An=pe*Hn/18,ai=1-Ze((Rt((Hn+.83)%3.6-1.8)-.012)/.075),fs=1-Ze((Rt((Hn+1.42)%6-3)-.012)/.06),Ji=tt(ai,fs),wi=Be==="arco"?1-Ze(1.35*($e+Qe)):Ze((ze-.76)*4)*(Be==="seda"||Be==="luna"),dn=tt(Ji,wi),$n=(1-dn)*(1-.12*ze-.28*$e+.16*Qe),Kn=.002*T(An*4)+.0015*Math.tanh(6*T(An*7))+st*.006;for(let{d:Vt,eye:pn,iris:wn,blink:an,angulo:Pi}of Ke)pn.scale.y=tt(.001,$n),pn.scale.x=tt(.001,1-dn**4),an.scale.set(tt(.001,dn),tt(.001,dn*(1-.36*Ji*wi)),1),an.position.y=-.005,wn.position.x=Kn,wn.position.y=.001*N(An*6)-.002*$e,pn.rotation.z=(Pi+.32*$e)*Vt,wn.scale.setScalar(1+.07*Qe);for(let{d:Vt,brow:pn}of X){let wn=.003*T(6*An+Vt*.6)+.005*ze-.014*$e+.022*Qe+P*(.008*V+.004*Vt*T(11*An));pn.position.y=(q?.051:.043)+wn,pn.position.z=pt(Vt*te,pn.position.y)+.006,pn.rotation.z=Vt*(.52*$e-.1*ze-.12*Qe+.045*T(An*9+Vt))}let kt=zn(.54*ze+.77*Qe+Y*P,0,1.2),nn=zn(Qe*.8+he*P);if(oe(An),E[0]===ze&&E[1]===$e&&E[2]===Qe&&E[3]===kt&&E[4]===nn)return;E=[ze,$e,Qe,kt,nn];let ci=(.013+.01*ze-.029*$e-.013*Qe)*(1-.84*nn),Ns=_t(d*.001+.014*ze-.004*$e,.015+.004*kt,nn),Ci=.0074+(se?.029:.034)*kt,Ri=.31*tt(5e-4,zn((kt-.12)*1.95)*(1-.94*nn)),ds=nn*Ci*.43,$i=Ze(kt*2);for(let Vt=0;Vt<we.length;Vt++)dt(R,z,(pn,wn)=>{let an=pn*2-1,Pi=an*Ns,Nn=Eo(tt(0,1-an*an),.35+.18*kt),li=ge+ci*an*an+kt*.007*Nn+ds*(Nn-1),Fs=Ci*Nn,pr=li-Fs,mr=Vt===0?_t(pr,li,wn):Vt===1?li-Fs*(1-wn)*Ri:pr+Fs*wn*.39*tt(5e-4,$i*tt(0,1-an*an*2));return[Pi,mr,pt(Pi,mr)+.0023+45e-5*Vt]},!1,we[Vt].geometry)}return{pivot:x,head:_,act:C}}var Do=[["Emilia Alejandra Paula Ingrid Isabel M\xF3nica Karina Larissa Gladys P\xEDa","Casual",1,1,"ffb383","712f25","ffbc38"],["Bruno Rodrigo Javier Patricio Pascual Adri\xE1n Manuel \xC1lvaro Luciano Hugo","Cotel\xE9",1.064,1.064,"bd704c","30232d","ec642f"],["Josefa Amelia B\xE1rbara Mariana Matilde Marcia Luciana Pamela Ana Yasm\xEDn","Verano",.963,.939,"dc895a","4d2820","ffbd34"],["Tom\xE1s Clemente Mart\xEDn Ignacio Mario Gerardo Juan Eliseo Rafael Juli\xE1n","Verano",1.029,.968,"e9a56d","8e4922","ff6746"],["Isidora Clara Violeta Araceli Micaela Rosario Alma Teresa Susana Diana","Chill",.945,1.041,"ffbc90","66395b","ffc487"],["Vicente Salvador Valent\xEDn Sim\xF3n Facundo Ismael Rub\xE9n Ariel David Samuel","Chill",.987,1.096,"a16442","291d26","a8df95"],["Florencia Zo\xE9 Patricia Laura Gabriela Nicole Adela Ang\xE9lica Marcela Blanca","Grunge",1.035,.954,"f4ad84","4e202e","ee9c56"],["Benjam\xEDn Raimundo Carlos Jorge Leonardo Osvaldo Marcos Cristi\xE1n Ramiro Jos\xE9","Grunge",1.055,.924,"d08053","392725","e1be75"],["Antonia Bianca Camila Noelia Fernanda Paz Alicia Valeria Constanza Tamara","Rock",.985,.927,"b97050","2c202d","f44e54"],["Joaqu\xEDn Marcelo Renato Leandro Francisco Daniel Iv\xE1n Jerem\xEDas Dar\xEDo Sergio","Rock",1.018,1.071,"ffd0a3","733526","edab47"],["Martina Eliana Claudia Aurora Luc\xEDa Josefina Maite Bel\xE9n Mar\xEDa Roc\xEDo","Metal",1.019,1.031,"eb986d","231f31","d4d9eb"],["Mat\xEDas Benicio Maximiliano Eugenio Bernardo Omar Guillermo Pedro Emiliano C\xE9sar","Metal",1.07,1.11,"9d5b3d","241c25","f35d45"],["Catalina Consuelo Rebeca Jimena Sol Loreto Victoria Soledad Olga Mireya","Urbano",.979,1.082,"874935","291c2d","ffe245"],["Diego Dami\xE1n Alan Hernando Franco Mateo Ra\xFAl \xD3scar Lautaro Alfonso","Urbano",1.025,.988,"df8d5f","302431","56dec7"],["Francisca Beatriz In\xE9s Gloria Julieta Melissa Carolina Estefan\xEDa Ximena Paloma","T\xE9cnico",1.034,1.008,"eba878","483432","9ff456"],["Nicol\xE1s Andr\xE9s Gonzalo Ernesto Arturo Mauricio Mauro Alejandro Humberto F\xE9lix","T\xE9cnico",1.043,1.065,"ab6749","271f23","ffa329"],["Amparo Esperanza Margarita Carmen Luisa Noem\xED Natalia Marisol Elena Lorena","G\xF3tico",.975,.9,"f7c39f","301f3c","d783ff"],["Gabriel Esteban Marco Amaro Camilo Emilio Fabi\xE1n Abel Wilson Abelardo","G\xF3tico",1.053,.946,"c47a58","211f30","e35188"],["Trinidad Elisa Ignacia Cecilia Pilar Agustina Alel\xED Roxana Romina Michelle","Escenario",1.024,.964,"ad6240","753451","ffcf46"],["Crist\xF3bal H\xE9ctor Agust\xEDn Ricardo Ulises Gustavo Eloy Aurelio Claudio Ram\xF3n","Escenario",1.009,.936,"ffb284","593b76","44e7fc"],["Sof\xEDa Daniela Graciela Emma Sandra Macarena Sara D\xE9bora Manuela Eva","Lector",.94,.974,"ffc599","a0572c","e68e57"],["Alonso Hern\xE1n Lorenzo Lisandro Baltazar Orlando Fernando Julio Eduardo Fabio","Lector",.986,1.059,"d6885f","543028","ffc95d"],["Valentina Liliana Luz Maritza \xC1ngela Dominga Rosa Leonor Irene Guadalupe","Deportivo",1.041,.979,"d88550","462824","b9fa3f"],["Lucas Fabricio Santiago Jaime Joel Horacio Enzo Jacinto Brian Basti\xE1n","Deportivo",1.067,1.079,"854632","271f25","fd8038"],["Ray\xE9n Andrea Fabiola \xC1mbar Nerea Nadia Paulina Marlene Silvana Carla","Andino",.958,1.054,"b16a46","291d24","f8c973"],["Felipe Dante Abraham Federico I\xF1aki Pablo Le\xF3n Antonio Ezequiel Miguel","Andino",1.008,1.096,"e9a575","63382c","71d6cd"],["Javiera Roberta Malena Rub\xED Silvia Katerine Julia Mara Helena Antonella","Skater",.998,1.012,"f5af82","82472b","eefe51"],["Sebasti\xE1n Jacobo N\xE9stor \xC1ngel Alfredo Am\xE9rico Rogelio V\xEDctor Augusto Armando","Skater",.976,.987,"b66d4a","38212b","efa347"],["Renata Viviana Jacqueline Celeste Juliana Amanda Brenda Iris Vilma Olivia","Retro",.964,1.069,"fed2ab","ac4d24","ffe563"],["Gaspar Benito Roberto Alberto Ren\xE9 Axel El\xEDas Adolfo Nelson Isidro","Retro",1.058,.986,"c4754f","3b222c","f77d42"]],fd={Casual:["138c88 344a68 f5a429","ec7255 335677 eab15c","497fb5 50345e 5acbb2"],Cotel\u00E9:["e78c2e 263745 13797a","ac593d 293c55 cd872c","347967 654734 b23d28"],Verano:["ef644b 197f89 ffe071","23bbb5 1d5470 ff682d","ffe16e 34778a ee6642"],Chill:["ac86d9 405875 e9a7e8","7cc3a2 435867 ffd296","ee9b92 655686 b4efd6"],Grunge:["a94c48 3c4453 342936","325963 24303e 913b35","aa783e 3d3741 543f38"],Rock:["31293b 303c57 a33438","a12f36 262734 342a34","34405d 282837 99393b"],Metal:["262335 343343 272435","322f38 212030 41394a","453040 272433 332b38"],Urbano:["7954c6 353454 f7ad39","247b68 303245 ddf158","e67334 26334a 6de3de"],T\u00E9cnico:["295264 263645 667680","d76a29 334449 433842","37584e 242832 ccd454"],G\u00F3tico:["39274e 221d2e 332337","5c243f 261d2c 291e2f","282239 312238 523259"],Escenario:["e63f82 543669 ffcb50","2171b7 2f3266 ed54aa","7441bf 432656 50dede"],Lector:["a75635 614337 9a4d2b","457c65 59423a 7c4932","ba8638 4a5366 5d403b"],Deportivo:["1667c3 163455 e2ec5b","f45746 34365c aceffa","148770 233952 e8ab36"],Andino:["b54337 43405b ae6235","216f79 37384e a06b3b","d89041 373750 994f31"],Skater:["9676d8 3d4561 39315d","258d84 293953 fe904f","e69a36 42576b 354665"],Retro:["e08132 336875 9f432f","257e83 354571 d98837","bd5143 484570 309788"]},dd={Casual:["5e9582","f9bd48","b24d86"],Cotel\u00E9:["7a5067","486a8c","ae7658"],Verano:["2287c1","cf568e","65a85d"],Chill:["80adce","c4a473","a7c16f"],Grunge:["563857","516438","8b5547"],Rock:["7b3b63","5b4839","222533"],Metal:["352034","4a4942","253646"],Urbano:["cc4469","3d5eab","beaa48"],T\u00E9cnico:["55546f","1c8589","8e3d3c"],G\u00F3tico:["332b2f","352449","321a28"],Escenario:["e45837","279c8f","9539aa"],Lector:["813e59","455680","78733d"],Deportivo:["5b47c6","148ba3","e47e14"],Andino:["995178","446448","6b529e"],Skater:["3874a1","c05249","517945"],Retro:["aa3d64","699446","5062a1"]},z0=Do.map(([i])=>i.split(" ")),ar=(i,e,t)=>"#"+[0,2,4].map(n=>Math.round((1-t)*parseInt(i.slice(n,n+2),16)+t*parseInt(e.slice(n,n+2),16)).toString(16).padStart(2,"0")).join("");function oc(i,e=0){let[,t,n,s,r,o,a]=Do[i],c=z0[i][e],l=z0[(i+2*(e+1))%Do.length][e],u=!!(i%2),h=fd[t],m=((i<2?0:i%2)+e)%3,p=dd[t][m],[g,x,_]=h[m].split(" "),[,v,y]=h[(m+2)%3].split(" "),b=Math.floor(e/3),w=ar(g,p,[0,1,.49,.77][b]),D=ar(x,v,[0,.68,.28,1][b]),F={skin:"#"+r,coat:w,rib:ar(w.slice(1),"22172d",.38),pants:D,jeans:ar(D.slice(1),"f8eacf",.16),shoe:ar(_,y,[0,1,.31,.58][b]),seam:ar(w.slice(1),"fff0d9",.28)};return i<2&&!e&&Object.assign(F,i===0?{rib:"#0e696b",jeans:"#48607a",seam:"#267775"}:{rib:"#9d4924",jeans:"#344551",seam:"#a85528"}),{base:i,variante:e,hombre:u,piel:F.skin,pelo:"#"+o,estilo:t,acento:"#"+a,nombre:c,nombrePersonal:l,alto:n,ancho:s,colores:F}}var H1=Do.map((i,e)=>oc(e));var O=1514284,Re=2633282,ue=5398390,Ue=11188680,Mt=14411243,Xe=16775921,je=16769967,Rn=16741679,Ie=15610700,Qt=16347039,Cn=10363720,Le=16763698,qi=13400362,Nt=6417854,It=1489340,Di=5953532,yn=3568615,ws=1395336,vn=11836671,Bn=7623127,Zn=1405538,bn=12410924,cs=16299346,mt=6697511,Xi=1253954;function qe(i,e=0,t=0,n=0,s=0){let r=ye(i,"pieza",e,t,n);return r.rotation.z=s,r}function Yt(i,e=0,t=0,n=0){let s=qe(i,e,t,n);return s.rotation.x=-I/2,s}function Ae(i,e,t,n,s,r,o,a=r,c=20){return Ce(i,new os(a,r,o,c),e,t,n,s)}function de(i,e,t,n,s,r,o=.028,a=r,c=24){let l=Ae(i,e,t,n,s,r,o,a,c);return l.rotation.x=I/2,l}function Kt(i,e,t,n,s,r,o=.028,a=r,c=20){let l=Ae(i,e,t,n,s,r,o,a,c);return l.rotation.z=-I/2,l}function ln(i,e,t,n,s,r,o=.012,a=24,c=pe){return ke(i,e,t,n,s,r,o,a,c)}function on(i,e,t,n,s,r=s,o=10){let a=ve(...t),c=ve(...n),l=a.clone().lerp(c,.5),u=Ae(i,e,...l,s,a.distanceTo(c),r,o);return u.quaternion.setFromUnitVectors(ve(0,1,0),c.sub(a).normalize()),u}function Mn(i,e,t,n=.02){return Q(i,e,t,n,8,3)}function ae(i,e,t,n,s,r,o,a=0){let c=Ce(i,new po(r,o),e,t,n,s);return c.rotation.z=a,c}function Fe(i,e,t,n,s,r,o=28){return Ce(i,new yo(r,o),e,t,n,s)}function vt(i,e,t,n,s=0,r=0){let o=new Ot(t.map(c=>new xe(...c))),a=s?new Gi(o,{depth:s,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:2}):new jn(o);return Ce(i,a,e,0,0,n)}function kn(i,e,t,n,s,r,o=5){return vt(i,e,Array.from({length:2*o},(a,c)=>{let l=c*I/o,u=c%2?r*.43:r;return[t+u*T(l),n+u*N(l)]}),s)}var pd={\u00D3:"25552",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"67555",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247",0:"75557",1:"26227",2:"71247",3:"71317",4:"55711",5:"74717",6:"64757",7:"71122",8:"75757",9:"75713",":":"02020"," ":"00000"};function Pt(i,e,t,n,s,r,o){let a=[],c=[];for(let u=0;u<t.length;u++){let h=pd[t[u]];t[u]==="\xD3"&&ae(i,e,n+((u-t.length/2)*4+2.34)*o,s+3.134*o,r,1.374*o,.591*o,.432);for(let d=0;d<5;d++)for(let m=0;m<3;m++){if(!(h[d]&4>>m))continue;let p=n+((u-t.length/2)*4+m+.5)*o,g=s+(1.5-d)*o,x=1;for(;m<2&&h[d]&4>>m+1;)m++,x++;let _=a.length/3;a.push(p,g,r,p+o*x,g,r,p+o*x,g+o,r,p,g+o,r),c.push(_,_+1,_+2,_,_+2,_+3)}}let l=new Ht;return l.setAttribute("position",new lt(a,3)),l.setIndex(c),Ce(i,l,e)}function en(i,e,t,n,s,r,o,a=O){for(let c=0;c<r;c++)f(i,a,e,t+(c-(r-1)/2)*o,n,s,o*.42,.019,.004)}function xi(i,e,t,n,s,r=Re){de(i,O,e,t,n,s*1.18,s*.45),de(i,r,e,t,n+s*.39,s,s*.45,s*.9),ae(i,Xe,e,t+s*.57,n+s*.629,s*.14,s*.58)}function _i(i,e,t,n,s,r){de(i,O,t,n,s,r*1.16,.028),de(i,e,t,n,s+.027,r,.044,r*.89,16)}function Nr(i,e,t,n,s){de(i,ue,e,t,n,s*1.09,.01),f(i,O,e,t,n+.03,2*s,.63*s,.06,.014),f(i,O,e,t,n+.031,.63*s,2*s,.06,.014),de(i,Re,e,t,n+.064,.28*s,.012)}function cc(i,e,t,n,s){[Ie,Le,It,yn].forEach((r,o)=>_i(i,r,e+s*N(o*I/2),t+s*T(o*I/2),n,s*.51))}function Ft(i,e,t=0,n=0){let s=qe(i,t,n,e);return s.rotation.y=I,s}function Vn(i,e,t,n,s){let r=Ft(i,e,t,n);r.scale.setScalar(s),ae(r,Mt,0,0,.006,1,.353);for(let o=0;o<12;o++)ae(r,Re,-.431+o*.036,0,.013,.011+o%3*.01,.243);for(let o=0;o<3;o++)ae(r,ue,.186,.094-o*.094,.013,.439-.042*(o%2),.031)}function vi(i,e,t,n){for(let s of[-1,1])for(let r of[-1,1]){let o=Ft(i,e,s*t,r*n);de(o,ue,0,0,0,.034,.018,.03,10),ae(o,Ue,0,0,.011,.034,.008,.486)}}function Is(i,e,t,n,s,r=ue){let o=Ft(i,e,0,t);f(o,O,0,0,.003,n,s,.023,.01),f(o,r,0,0,.013,n-.031,s-.031,.024,.011),en(o,0,s*.199,.028,n*.303,3,.039,Re)}function yi(i,e,t,n,s,r=!1){let o=Ft(i,e,t,n);o.scale.setScalar(s),r&&en(o,0,.298,.006,.938,4,.06,O),f(o,ue,0,0,.004,1,.211,.036,.017);for(let a=0;a<2;a++)f(o,O,-.334+.29*a,0,.027,.213,.109,.032,.011),f(o,Ue,-.334+.29*a,.019,.044,.146,.021,.012),de(o,a?Ie:je,.204+a*.17,0,.037,.069,.057,.065,12),Fe(o,O,.204+a*.17,0,.069,.043,10)}function No(i,e,t,n,s,r,o){for(let a=0;a<8;a++){let c=.22+.73*Math.abs(T(a*1.8+.4));ae(i,a%2?r:o,e+(a-3.5)*s*.21,t,n,s*.132,c*s)}}var Fo=[],B0=[];function Me(i,e,t,n,s){Fo.push({nombre:e,categoria:i,frases:[t,n]}),B0.push(s)}function k0(i){let e=ye(null,Fo[i].nombre);return B0[i](e),e}var ls="Videojuegos",ri="Consolas y controles",Oo="M\xFAsica",ji="Audio",un="Instrumentos",cr="Fotograf\xEDa y video",oi="Tecnolog\xEDa";function lr(i,e,t,n,s,r=Xe){f(i,e,0,0,0,1.42,2,.21,.05),f(i,O,0,0,-.023,1.426,1.93,.023,.009),f(i,e,-.696,0,.003,.065,1.95,.22,.03);let o=qe(i,0,0,.109);ae(o,t,0,-.066,0,1.314,1.756),ae(o,O,0,.848,.002,1.314,.194),Pt(o,Xe,"JUEGO",-.35,.847,.006,.024);for(let u=0;u<3;u++)ae(o,e,.42+u*.07,.85,.007,.044,.11,-.3);s(o),Pt(o,O,n,.014,.536,.06,1.16/(4*n.length)),Pt(o,r,n,0,.555,.065,1.16/(4*n.length)),ae(o,Xe,-.51,-.791,.067,.19,.21),Pt(o,O,"7",-.51,-.79,.07,.03);let a=qe(i,-.732,0,0,0);a.rotation.y=-I/2;let c=qe(a,0,0,.001,I/2);Pt(c,Xe,n,0,0,.003,.027);let l=qe(i,0,0,-.108);l.rotation.y=I,ae(l,t,0,0,0,1.32,1.88),Pt(l,r,n,0,.67,.006,.04);for(let u=0;u<2;u++)ae(l,e,u*.59-.295,.18,.003,.54,.49),kn(l,r,u*.59-.295,.18,.006,.15,4+u);for(let u=0;u<5;u++)ae(l,r,-.04*(u%2),-.24-.071*u,.006,1.08-.08*(u%2),.025);ae(l,Xe,.29,-.78,.003,.53,.18);for(let u=0;u<13;u++)ae(l,O,.074+u*.036,-.78,.006,.011+.01*(u%3),.145)}Me(ls,"Videojuego Ruta 7","Vend\xED este juego de carreras. \xBFMe lo mandan con la caja original?","Va el Ruta 7. Adentro dej\xE9 el mapa con todos los atajos.",i=>{lr(i,yn,15090769,"RUTA 7",e=>{Fe(e,Le,.08,.044,.006,.303),vt(e,Cn,[[-.655,-.37],[-.655,.09],[-.43,.211],[-.12,-.07],[.16,-.167],[.5,.162],[.655,.07],[.655,-.37]],.01),ae(e,3416136,0,-.599,.013,1.31,.687);for(let t of[-1,1])vt(e,je,[[t*.087,-.256],[t*.64,-.94],[t*.493,-.94]],.017),ae(e,Ie,t*.354,-.503,.021,.23,.22),ae(e,O,t*.302,-.652,.027,.171,.247);vt(e,Ie,[[-.433,-.608],[-.434,-.423],[-.233,-.194],[.233,-.194],[.434,-.423],[.433,-.608]],.03),vt(e,Xi,[[-.316,-.375],[-.192,-.232],[.192,-.232],[.316,-.375]],.035);for(let t of[-1,1])ae(e,Le,t*.278,-.476,.04,.191,.069);ae(e,O,0,-.583,.04,.297,.076)},Le)});Me(ls,"Videojuego \xD3rbita","\xBFCu\xE1nto sale despachar este juego del espacio?","Ya pas\xE9 todos los planetas de \xD3rbita. Ahora le toca viajar al juego.",i=>{i.scale.set(1,.894,1.14),lr(i,Bn,1906256,"\xD3RBITA",e=>{for(let s=0;s<14;s++)kn(e,Xe,.57*T(2.1*s),.29-1.15*(s%9)/9,.004,.022+.008*(s%3),4);Fe(e,vn,-.049,-.209,.01,.383),Fe(e,Bn,.024,-.261,.014,.326);let t=qe(e,-.03,-.187,.024,.42);M(t,Qt,0,0,0,.63,.061,.006,20),M(t,Le,-.412,-.048,.01,.093,.039,.005);let n=qe(e,.282,.026,.037,-.69);vt(n,Rn,[[-.08,-.1],[0,-.36],[.08,-.1]],.002),vt(n,Xe,[[-.116,-.126],[-.093,.056],[0,.24],[.093,.056],[.116,-.126]],.006),Fe(n,It,0,.016,.01,.06)},Nt)});Me(ls,"Videojuego Cosecha","Env\xEDo el juego de la granja. Le puse un cartoncito para que no se abra.","Mando una copia de Cosecha. Adentro va el c\xF3digo de la huerta extra.",i=>{i.scale.set(.891,1,.782),lr(i,Zn,7134956,"COSECHA",e=>{Fe(e,Le,.391,.141,.007,.162);for(let t of[-.34,-.14])M(e,Xe,t,.148,.01,.173,.077,.004);ae(e,8502071,0,-.516,.02,1.31,.846),vt(e,4559696,[[-.65,-.94],[-.65,-.57],[.36,-.093],[.65,-.093],[.65,-.94]],.023),ae(e,Ie,-.11,-.231,.027,.62,.45),vt(e,mt,[[-.52,-.054],[-.11,.276],[.3,-.054]],.03),ae(e,je,-.11,-.286,.032,.27,.338),ae(e,mt,-.11,-.29,.035,.218,.304);for(let t of[-.62,.62])ae(e,je,-.11,-.29,.039,.03,.34,t);for(let t=0;t<4;t++){let n=.36+.078*(t%2),s=-.31-.142*t;Fe(e,Le,n,s,.042,.075),ae(e,Zn,n+.036,s+.076,.045,.05,.115,-.55)}},je)});Me(ls,"Videojuego Cumbre","Vengo a mandar este juego de nieve. Me qued\xF3 repetido.","Cumbre va cerrado de f\xE1brica. \xBFLo podemos envolver en papel burbuja?",i=>{i.scale.set(1,.923,1.461),lr(i,1604009,2976960,"CUMBRE",e=>{Fe(e,Qt,-.23,.023,.007,.265);for(let t=0;t<3;t++){let n=[-.36,.338,.034][t],s=[.086,.135,.34][t],r=[.29,.312,.51][t],o=.009+t*.009;vt(e,[9751039,6003679,12905471][t],[[n-r,-.941],[n,s],[n+r,-.941]],o),vt(e,[yn,ws,3373999][t],[[n,s],[n-.111,-.941],[n+r,-.941]],o+.003),vt(e,Xe,[[n,s],[n-r*.33,s-(s+.941)*.33],[n-.04,s-.231],[n+.045,s-.314],[n+.111,s-.225]],o+.006)}ae(e,O,.013,.334,.05,.013,.154),vt(e,Ie,[[.02,.408],[.185,.364],[.02,.323]],.052);for(let t=0;t<5;t++)kn(e,Xe,.54*N(t*2),.28-.184*t,.041,.031,4)})});Me(ls,"Videojuego Buceo","Mando el Buceo con su manual. Ojo que la caja tiene una patita suelta.","Traje un juego de aventuras submarinas para enviarlo por encomienda.",i=>{i.scale.set(.921,1,.92),lr(i,It,216963,"BUCEO",e=>{for(let n=0;n<8;n++)Fe(e,Di,.528*N(n*1.45),.322-n*.14,.003,.023+.009*(n%3));for(let n=0;n<6;n++){let s=-.51+n*.207;vt(e,1148545,[[s-.11,-.94],[s-.059,-.54+.141*T(n*7)],[s+.035,-.718],[s+.097,-.94]],.007)}let t=qe(e,.025,-.155,.012,.132);ae(t,Rn,-.34,0,.002,.287,.157),ae(t,Le,-.48,0,.004,.073,.32),ae(t,Le,.127,.26,.005,.064,.237),ae(t,Le,.182,.376,.008,.172,.06),M(t,Le,.019,0,.01,.429,.232,.006,22);for(let n=0;n<3;n++)Fe(t,Rn,n*.207-.169,0,.02,.094),Fe(t,Xi,n*.207-.169,0,.024,.071),Fe(t,Di,n*.207-.184,.017,.028,.032)},Le)});Me(ls,"Videojuego Ritmo","Es el juego de baile. \xBFPuedo enviarlo as\xED, con la funda?","Me pidieron el Ritmo para un carrete. Lo quiero mandar hoy.",i=>{i.scale.set(1,.759,.842),lr(i,Qt,5576032,"RITMO",e=>{for(let n=0;n<7;n++)ae(e,n%2?Ie:Bn,(n-3)*.167,-.292,.003,.118,.78+.347*T(4*n));Fe(e,O,0,-.163,.01,.486),Fe(e,3155269,0,-.163,.014,.39),Fe(e,Qt,0,-.163,.019,.32);let t=qe(e,0,-.172,.025,.154);for(let n of[-.116,.146])Fe(t,Xe,n-.052,-.106,.01,.083),ae(t,Xe,n,-.006,.012,.056,.311);ae(t,Xe,.015,.14,.015,.318,.072);for(let n of[-1,1])kn(e,Le,.464*n,.21*n-.2,.032,.117,4)},Xe)});Me(ls,"Cartucho de Lluvia","Encontr\xE9 este cartucho en una feria. \xBFMe lo pueden despachar?","Va un juego antiguo de puzles. Le limpi\xE9 los contactos antes de traerlo.",i=>{f(i,Ue,0,0,0,1.63,1.94,.34,.094),f(i,ue,0,-.778,.017,1.56,.404,.336,.043),f(i,O,0,-.875,.196,1.156,.201,.036,.014);for(let e=0;e<14;e++)f(i,Le,e*.077-.501,-.887,.219,.048,.13,.012);f(i,ue,0,.001,.169,1.203,1.174,.08,.049),ae(i,3424926,0,0,.213,1.128,1.101),Pt(i,Xe,"LLUVIA",0,.355,.22,.041);for(let e=0;e<5;e++)ae(i,Di,e*.186-.389,.133+e%2*.035,.23,.031,.112,-.32);M(i,Ie,0,-.126,.214,.386,.203,.019,18),ae(i,3424926,0,-.334,.236,.93,.393),Mn(i,Le,[[0,-.124,.244],[0,-.4,.244],[-.098,-.419,.244],[-.125,-.36,.244]],.023),en(i,0,.759,.179,1.32,3,.087,ue),Vn(i,-.17,0,.313,1.007),vi(i,-.17,.654,.631)});Me(ls,"Cartucho de Goleada","Consegu\xED el Goleada con los equipos de antes. Va bien envuelto.","Este cartucho es de colecci\xF3n. \xBFLe ponen algo para que no se raye?",i=>{f(i,Re,0,0,0,2,.92,.41,.065),f(i,O,0,.29,0,2.211,.579,.463,.086),f(i,ue,0,-.502,0,1.677,.129,.305,.03);for(let e of[-1,1]){for(let t=0;t<4;t++)f(i,ue,e*.921,.154+t*.097,.229,.228,.036,.027,.011);de(i,Ue,e*.835,-.27,.209,.051)}Vn(i,-.232,0,.256,1.367),f(i,Zn,0,.107,.228,1.456,.824,.062,.027),ae(i,Nt,0,.258,.265,1.413,.223),Pt(i,Zn,"GOLEADA",0,.26,.27,.034);for(let e=0;e<6;e++)ae(i,Le,-.411,e*.047-.214,.27,.45,.021);Fe(i,Xe,.185,-.064,.269,.188),Fe(i,O,.185,-.064,.272,.084,5);for(let e=0;e<5;e++)Fe(i,O,.185+.157*T(e*pe/5),-.064+.157*N(e*pe/5),.275,.032,5)});function Cs(i,e,t,n,s,r,o=O,a=!1){f(i,o,e,t,n,s,r,.074,.035);let c=qe(i,e,t,n+.04);if(c.scale.set(s*.86,r*.79,1),ae(c,5617904,0,0,0,1,1),Fe(c,Le,.238,.218,.003,.105),vt(c,ws,[[-.5,-.445],[-.5,-.091],[-.266,.215],[.046,-.036],[.258,.128],[.5,-.144],[.5,-.45]],.006),a){ae(c,1344647,0,-.364,.01,1,.272);for(let l=0;l<3;l++)ae(c,Nt,.135-l*.142,-.307-.071*l,.015,.171,.026);Fe(c,Ie,.398,.378,.019,.054);for(let l of[-1,1])for(let u of[-1,1])ae(c,Xe,.156*l,.169*u,.022,.098,.029),ae(c,Xe,.194*l,.112*u,.023,.022,.141);return}ae(c,Zn,0,-.4,.009,1,.201),ae(c,Nt,0,-.328,.012,1,.065),ae(c,je,-.153,-.193,.015,.091,.177),ae(c,Ie,-.158,-.089,.018,.128,.06);for(let l=0;l<3;l++)Fe(c,Le,.059+l*.12,-.106+.075*(l%2),.022,.036,8)}Me(ri,"Consola port\xE1til retro","Esta maquinita todav\xEDa funciona. La mando sin las pilas.","Quiero enviar mi primera consola. A\xFAn tiene el juego que m\xE1s me gustaba.",i=>{f(i,15918526,0,0,0,1.28,2,.397,.132),f(i,ue,0,.397,.193,1.081,.934,.127,.057),Cs(i,0,.4,.258,.841,.688,3622986),Nr(i,-.318,-.425,.2,.187);for(let e of[-1,1])_i(i,Cn,.325+.102*e,-.406+.062*e,.201,.099);for(let e of[-1,1])f(i,ue,.096*e,-.746,.205,.139,.05,.041,.018).rotation.z=.33;for(let e=0;e<5;e++)f(i,Re,.225+.057*e,-.828,.201,.021,.138,.021).rotation.z=-.298;Fe(i,Ie,-.486,.523,.261,.023),Is(i,-.199,-.456,.912,.644,15059866),Vn(i,-.199,0,.184,.728),vi(i,-.199,.469,.809),f(i,ue,0,.727,-.191,.878,.379,.084,.033),f(i,Re,0,.727,-.235,.754,.244,.027,.013)});Me(ri,"Consola de bolsillo","Vend\xED la consola chica por internet y qued\xE9 de mandarla hoy.","\xBFPuedo mandar esta consola con la mica puesta? Reci\xE9n se la cambi\xE9.",i=>{f(i,O,0,0,0,2.353,1.036,.264,.116),Cs(i,0,0,.113,1.561,1.013);for(let e of[-1,1]){f(i,e<0?It:Rn,e*1.017,0,.008,.467,1.079,.317,.138);let t=.225*e;de(i,O,e*1.027,-t,.156,.135,.087),de(i,ue,e*1.027,-t,.216,.107,.047),f(i,ue,e*.982,.536,-.043,.311,.066,.176,.029)}Nr(i,-1.008,-.215,.163,.134),cc(i,1.012,.227,.169,.118),vi(i,-.132,.659,.394),Vn(i,-.132,0,-.219,.864);for(let e of[-1,1])en(Ft(i,-.132),e*.414,.153,.003,.422,4,.079,ue)});Me(ri,"Consola plegable","Les traigo esta consola de dos pantallas. Guard\xE9 el l\xE1piz en su ranura.","Es una consola que se dobla. Porfa, cuiden la bisagra al embalarla.",i=>{f(i,Bn,0,-.42,.3,1.842,.189,1.004,.074);let e=Yt(i,0,-.326,.308);f(e,vn,0,0,.016,1.735,.915,.057,.028),Cs(e,0,0,.042,.945,.751),Nr(e,-.676,.068,.058,.136),cc(e,.673,.066,.055,.116),Kt(i,Re,0,-.31,-.176,.093,1.623);let t=qe(i,0,-.297,-.177);t.rotation.x=-.26,f(t,Bn,0,.513,0,1.834,1.018,.169,.082),f(t,vn,0,.508,.073,1.752,.955,.069,.034),Cs(t,0,.53,.102,1.258,.802);let n=Ft(t,-.085);kn(n,vn,0,.535,.004,.292,4),Fe(n,je,0,.534,.006,.099);for(let s of[-1,1])en(t,s*.737,.537,.108,.125,5,.054),Kt(i,vn,s*.623,-.293,-.176,.111,.36);i.rotation.x=.24});Me(ri,"M\xE1quina de arcade mini","Esta m\xE1quina de arcade cabe en el escritorio. \xBFSe va en una caja alta?","Mando la maquinita con la palanca. Dej\xE9 unas fichas en la base.",i=>{let e=[[-.541,-1.012],[.414,-1.012],[.499,-.145],[.499,-.026],[.199,.054],[.089,.713],[.423,.741],[.423,.943],[-.541,.943]],t=qe(i);t.rotation.y=-I/2,vt(t,O,e,-.503,1.006,.016);for(let r of[-1,1]){let o=qe(i,r*.574,0,0);o.rotation.y=-I/2,vt(o,Ie,e,-.048,.096,.017);let a=qe(o,.028,-.472,-r*.072);r===1&&(a.rotation.y=I),kn(a,Le,0,0,.006,.326)}f(i,Re,0,-.557,.385,1.007,.884,.112,.04),f(i,O,0,-.342,.452,.422,.311,.076,.035);for(let r of[-1,1])f(i,Ie,.103*r,-.301,.496,.069,.116,.041,.016);f(i,Le,0,.844,.432,1.016,.199,.042,.019),yi(i,-.558,0,-.663,.773),en(Ft(i,-.558),0,.231,0,.767,6,.115,ue),vi(i,-.556,.384,.805),Pt(i,O,"ARCADE",0,.845,.457,.031);let n=qe(i,0,.375,.164);n.rotation.x=-.176,Cs(n,0,0,.017,.97,.693);let s=Yt(i,0,.005,.37);f(s,yn,0,0,0,.989,.339,.1,.023),de(s,O,-.258,0,.055,.092,.026),de(s,Ue,-.258,0,.142,.029,.187),M(s,Ie,-.258,0,.234,.072);for(let r=0;r<3;r++)_i(s,r===1?Ie:Le,.086+r*.129,.006,.058,.051)});Me(ri,"Consola de cartuchos","Estoy mandando la consola antigua. Hay que ponerle el cartucho por arriba.","\xBFMe embalan esta consola? Me la compraron para una colecci\xF3n retro.",i=>{f(i,Re,0,-.119,0,2,.432,1.358,.097),f(i,je,0,.095,0,2.091,.32,1.434,.078),f(i,Re,0,.114,.716,1.742,.22,.041,.018);for(let t of[-1,1])f(i,ue,t*.434,.113,.732,.498,.164,.05,.023),f(i,O,t*.434,.113,.762,.363,.077,.034,.016);let e=Yt(i,0,.259,0);f(e,Ue,0,.087,0,1.43,.559,.093,.042),f(e,O,0,.094,.052,1.268,.208,.046,.018);for(let t=0;t<17;t++)f(e,ue,-.688+t*.086,.478,.002,.032,.177,.017);f(e,Cn,-.568,-.41,.018,.361,.162,.063,.03),f(e,Bn,.578,-.41,.018,.361,.162,.063,.03),Pt(e,ue,"8 BIT",0,-.4,.012,.022),yi(i,-.717,0,.087,1.117),i.rotation.x=.407});Me(ri,"Consola c\xFAbica","Vengo a enviar este cubito morado. Tiene el lector de discos reci\xE9n cambiado.","La consola va con la tarjeta de memoria puesta al frente.",i=>{f(i,6640302,0,0,0,1.72,1.215,1.612,.133),f(i,vn,0,.124,.802,1.576,.695,.111,.055);for(let e=0;e<4;e++){let t=-.574+e*.379;de(i,ue,t,.201,.867,.158,.059),de(i,O,t,.201,.902,.123,.022);for(let n of[-1,1])Fe(i,Ue,t+n*.046,.205,.917,.019)}for(let e of[-1,1])f(i,Re,e*.397,-.102,.868,.58,.082,.034,.017);for(let e=0;e<11;e++)f(i,O,-.86,.056,-.447+e*.09,.019,.694,.046);Ae(i,Re,0,.618,0,.659,.072),Ae(i,O,0,.668,0,.411,.042),Pt(Yt(i,0,.692,0),Xe,"CUBO",0,0,0,.037);for(let e of[-1,1])Ae(i,Ue,e*.632,.623,.569,.107,.081);Mn(i,vn,[[-.52,.187,-.744],[-.58,.235,-1.07],[0,.235,-1.137],[.58,.235,-1.07],[.52,.187,-.744]],.074),yi(i,-.806,0,-.276,1.216),i.rotation.x=.223});Me(ri,"Consola vertical","Esta consola se para sobre la base redonda. Me gustar\xEDa mandarlas juntas.","\xBFTienen una caja firme para la consola? El frente es bien delicado.",i=>{Ae(i,O,0,-.971,0,.69,.139,.637,36),f(i,Re,0,.015,0,.516,1.889,1.221,.122);for(let t of[-1,1]){let n=qe(i,t*.266,.034,0);n.rotation.z=-t*.041,f(n,Mt,0,0,0,.132,1.978,1.344,.063),f(n,Di,-t*.073,.174,.592,.029,1.414,.039,.014)}f(i,O,.075,-.339,.614,.067,.816,.051,.021),f(i,ue,-.095,-.546,.609,.063,.169,.018,.009),de(i,It,-.088,.669,.611,.041,.018);let e=Ft(i,-.614);en(e,0,.324,0,.356,8,.074,O);for(let t=0;t<4;t++)f(e,O,0,-.725+t*.177,0,.237,.106,.028,.011);for(let t=0;t<11;t++)f(i,O,0,.958,t*.076-.38,.342,.017,.034)});Me(ri,"Control de ocho bits","Va el control de dos botones. Le enroll\xE9 el cable para el viaje.","Acabo de probar este control antiguo. \xBFMe lo despachan?",i=>{f(i,Mt,0,0,0,2.104,.881,.336,.073),f(i,Re,0,0,.163,1.946,.719,.051,.025),vi(i,-.169,.903,.316),Vn(i,-.169,-.254,-.127,.699),Nr(i,-.627,0,.189,.235),en(i,-.028,.181,.191,.533,3,.109,ue),f(i,Ue,-.029,-.112,.187,.539,.173,.038,.014);for(let e of[-1,1])f(i,O,-.03+e*.116,-.11,.212,.146,.056,.043,.02),_i(i,Ie,.611+e*.162,-.07,.205,.132);Mn(i,O,[[-.139,.392,0],[-.143,.633,0],[.367,.686,-.034],[.74,.524,-.197],[.44,.277,-.26],[.264,.051,-.191],[.193,.026,-.138]],.029)});function md(i,e,t,n,s){de(i,O,e,t,n,s,.076),de(i,ue,e,t,n+.078,s*.53,.115),de(i,Re,e,t,n+.138,s*.83,.068,s*.804),ln(i,ue,e,t,n+.172,s*.641,.009,16)}Me(ri,"Control inal\xE1mbrico","Este control tiene las palanquitas nuevas. \xBFLo mandamos en caja?","Solo va el mando inal\xE1mbrico. La consola ya la envi\xE9 la semana pasada.",i=>{f(i,2711759,0,.138,0,1.892,.747,.478,.211);for(let e of[-1,1])Ge(i,yn,[[.566*e,.488,0,.04],[.592*e,.385,0,.309,.231],[.677*e,-.056,-.02,.32,.247],[.862*e,-.552,-.11,.157,.168],[.876*e,-.605,-.133,.008]],[0,0,1],18,4),f(i,O,e*.657,.468,-.078,.42,.151,.287,.071),md(i,e*.319,-.148,.205,.158),f(i,Ue,e*.233,.249,.244,.104,.042,.031,.013);de(i,Xe,0,.234,.236,.103,.056),kn(i,yn,0,.234,.266,.079,4),Is(i,-.238,.131,.713,.473,ws),Nr(i,-.642,.16,.244,.188),cc(i,.637,.141,.244,.158)});Me(ri,"Palanca de arcade","Arm\xE9 esta palanca para jugar en el computador. \xBFMe la reciben?","Mando una palanca de juego. Los botones hacen harto ruido, por si acaso.",i=>{f(i,O,0,-.16,0,2.084,.419,1.322,.095),f(i,Ie,0,.04,0,2.104,.107,1.356,.041);let e=Yt(i,0,.095,0);ae(e,Cn,0,0,0,1.983,1.214),kn(e,Rn,-.51,-.024,.007,.513),de(e,O,-.51,0,.042,.269,.066),de(e,Ue,-.51,0,.322,.054,.551),M(e,Ie,-.51,0,.598,.189);for(let t=0;t<6;t++)_i(e,[Le,Le,Nt,Qt,Qt,Di][t],.084+t%3*.315,.327*Math.floor(t/3)-.199+.083*(t%3),.042,.127);yi(i,-.662,0,-.171,.845),i.rotation.x=.464});Me(ri,"Volante para carreras","Estoy enviando un volante de simulador. La abrazadera va abajo.","\xBFMe ayudan a embalar el volante? Va sin los pedales esta vez.",i=>{f(i,Re,0,-.257,-.5,1.227,.866,.699,.165),f(i,O,0,-.722,-.399,1.417,.157,.97,.047),de(i,ue,0,0,-.147,.309,.396),ln(i,O,0,0,.144,.895,.122,48);for(let e of[-I/2,.13,I-.13]){let t=qe(i,0,0,.138,e);f(t,Ue,.564,0,0,.665,.218,.123,.046),f(t,Re,.643,0,.058,.203,.133,.035,.016)}de(i,Re,0,0,.149,.358,.225),de(i,Ie,0,0,.267,.176,.061),kn(i,Xe,0,0,.302,.137);for(let e of[-1,1])_i(i,Le,e*.44,.085,.224,.056),f(i,ue,e*.566,.13,-.048,.146,.544,.082,.04);f(i,Le,0,.894,.144,.113,.251,.25,.035),yi(i,-.852,0,-.364,.872),i.rotation.x=-.103});Me(ri,"Alfombra de baile","Quiero mandar esta alfombra de baile. \xBFLa podemos enrollar con cuidado?","La alfombra de las flechas va con su conector. Es para jugar en la tele.",i=>{f(i,O,0,0,0,2,2,.072,.03);for(let e=0;e<9;e++){let t=(e%3-1)*.638,n=(Math.floor(e/3)-1)*.638,s=qe(i,t,n,.039,e%2?Math.atan2(-t,n):0);f(s,e===4?Le:e%2?t?Qt:It:Bn,0,0,.024,.605,.605,.058,.028),e%2?vt(s,Xe,[[-.23,0],[0,.237],[.23,0],[.11,0],[.11,-.22],[-.11,-.22],[-.11,0]],.058):kn(s,e===4?Cn:vn,0,0,.059,e===4?.247:.133,e===4?5:4)}f(i,ue,0,1.013,0,.711,.168,.14,.056),i.rotation.x=-.384});function lc(i,e,t,n,s,r){let o=qe(i,e,t,n);o.scale.setScalar(s),de(o,1119268,0,0,0,1,.044,1,52);for(let a=0;a<5;a++)Ce(o,new Ir(.434+a*.117,.45+a*.117,40),3224651,0,0,.023);Fe(o,r,0,0,.025,.354),Fe(o,je,0,0,.027,.127),Fe(o,O,0,0,.03,.041);for(let a of[-1,1])ae(o,O,0,.214*a,.027,.235,.038);return o}Me(Oo,"Vinilo Puesta de Sol","Este vinilo va en su funda. \xBFLe ponen cart\xF3n por ambos lados?","Quiero enviar el Puesta de Sol. Me cost\xF3 harto conseguirlo en vinilo.",i=>{lc(i,.424,.03,0,.85,Le);let e=qe(i,-.44,0,0,-.046);for(let n of[-1,1])f(e,1586003,0,0,n*.056,1.793,1.793,.04,.019);f(e,1586003,-.88,0,0,.044,1.78,.146,.01),Fe(e,16009032,0,.05,.081,.693,48),Fe(e,Rn,0,.05,.084,.527,40),Fe(e,Le,0,.05,.087,.358),ae(e,1586003,0,-.436,.091,1.673,.812);for(let n=0;n<5;n++)ae(e,[16009032,Rn,Le,je,It][n],0,-.07-n*.105,.094,1.348-.144*n,.057);Pt(e,je,"PUESTA DE SOL",0,-.699,.095,.027);let t=Ft(e,-.076);Fe(t,Ie,-.344,.064,.005,.398),Fe(t,Le,-.344,.064,.008,.223);for(let n=0;n<10;n++)ae(t,je,.431,.571-.103*n,.012,.631-.107*(n%3),.034);Vn(e,-.076,.483,-.639,.597)});Me(Oo,"Casete de cuecas","Va una cinta de cuecas. En el lado B est\xE1n las m\xE1s antiguas.","\xBFMe pueden despachar este casete? Es una grabaci\xF3n de la familia.",i=>{f(i,Re,0,0,0,2,1.253,.223,.071),f(i,je,0,.112,.112,1.847,.842,.023,.011);for(let t=0;t<3;t++)ae(i,[Ie,Rn,Le][t],0,.132-t*.098,.128,1.844,.101);Pt(i,Cn,"CUECAS",0,.388,.129,.037);let e=Ft(i,-.112);ae(e,je,0,.08,.008,1.794,.875),Pt(e,Cn,"LADO B",0,.329,.012,.039);for(let t of[-1,1])Fe(e,ue,t*.451,-.079,.012,.168),Fe(e,Re,t*.451,-.079,.016,.087,8);vi(i,-.112,.903,.539),f(i,O,0,.02,.136,1.38,.391,.038,.019),ae(i,ue,0,.02,.158,.411,.23);for(let t of[-1,1]){de(i,Xe,t*.451,.023,.163,.139,.025),Fe(i,Re,t*.451,.023,.18,.086,8);for(let n of[-1,1])de(i,Ue,t*.924,n*.546,.11,.037,.021)}vt(i,ue,[[-.72,-.622],[-.619,-.336],[.619,-.336],[.72,-.622]],.105,.077,.008);for(let t=0;t<4;t++)de(i,O,(t-1.5)*.344,-.503,.186,.063,.018)});Me(Oo,"CD Brisa del Mar","Env\xEDo el CD con las letras de las canciones. Est\xE1n en el librito.","Es un disco de mi banda. \xBFPueden cuidar que no se quiebre el estuche?",i=>{de(i,Mt,.421,.081,-.061,.793,.047,.793,48);let e=qe(i,.421,.081,-.033);for(let s=0;s<8;s++)Ce(e,new Ir(.188,.741,5,1,s*I/4,.31),[Di,vn,Nt,je][s%4]);ln(e,Ue,0,0,.004,.145,.017),Fe(e,O,0,0,.005,.1);let t=qe(i,-.43,0,.058);f(t,Ue,0,0,0,1.736,1.565,.113,.037),ae(t,10283491,0,0,.059,1.608,1.465),f(t,O,-.733,0,.062,.179,1.502,.025,.012),Fe(t,je,.154,.156,.062,.408);for(let s=0;s<4;s++){let r=.044-.144*s;vt(t,[It,yn,ws,Xi][s],[[-.637,-.728],[-.637,r],[-.248,r-.163],[.345,r+.082],[.795,r],[.795,-.728]],.065+s*.004)}Pt(t,ws,"BRISA",.061,.457,.084,.059),Pt(t,Xe,"DEL MAR",.074,-.564,.084,.037);let n=Ft(t,-.057);ae(n,ws,0,0,.004,1.673,1.47);for(let s=0;s<8;s++)ae(n,je,-.172,.56-.119*s,.008,1.018-.13*(s%4),.039);Vn(t,-.067,-.372,-.534,.693)});Me(Oo,"Colecci\xF3n de vinilos","Me compraron los tres vinilos juntos. \xBFSe van en un solo paquete?","Van los discos de jazz con la caja de la edici\xF3n especial.",i=>{let e=[Qt,Le,Nt];for(let t=0;t<3;t++){let n=qe(i,.21*t-.229,.28-t*.13,-.221+t*.202,.089-t*.193);lc(n,0,.161,0,.808,e[t]),f(n,e[t],0,-.142,.07,1.716,1.67,.069,.018),f(n,e[t],0,-.142,-.05,1.716,1.67,.042,.016),Fe(n,O,0,-.097,.11,.598),No(n,0,-.033,.116,.597,e[t],Xe),Pt(n,Xi,"JAZZ 0"+(t+1),0,-.811,.116,.037);let s=Ft(n,-.071);No(s,0,.014,.005,.779,Xi,Xe),Vn(n,-.071,-.477,-.689,.593)}});Me(ji,"Tocadiscos","Al tocadiscos le dej\xE9 el brazo amarrado para el viaje. \xBFLo reciben as\xED?","Vengo a despachar esta tornamesa. Tiene una aguja bien delicada.",i=>{f(i,mt,0,0,0,2.08,.45,1.682,.097),f(i,bn,0,.14,0,2.106,.193,1.708,.068);let e=Yt(i,0,.246,0);de(e,Ue,-.165,0,0,.77,.096,.753,44),lc(e,-.165,0,.073,.716,Ie),de(e,Mt,-.165,0,.133,.037,.086),de(e,Re,.688,.502,.056,.166,.125),Mn(e,Mt,[[.695,.502,.088],[.681,.502,.199],[.638,-.128,.206],[.417,-.342,.171]],.031),f(e,O,.397,-.354,.158,.124,.185,.115,.028).rotation.z=-.844,xi(e,.758,-.59,.045,.119,Ue),_i(e,Ie,-.876,-.649,.017,.074);for(let t of[-1,1])for(let n of[-1,1])Ae(i,O,t*.824,-.249,.629*n,.092,.113);yi(i,-.844,.231,-.024,.741),i.rotation.x=.51});Me(ji,"Reproductor de casetes","Este personal est\xE9reo es de los noventa. Lo env\xEDo con la cinta adentro.","\xBFMe pueden mandar este reproductor? Ya le saqu\xE9 las pilas.",i=>{f(i,Re,0,0,0,1.567,1.964,.587,.139),f(i,Le,0,.087,.294,1.55,1.733,.138,.067),f(i,Re,0,.214,.368,1.113,.973,.067,.032),f(i,Xi,0,.214,.397,1.021,.884,.037,.017);for(let e of[-1,1])de(i,ue,e*.271,.192,.421,.184,.026),de(i,O,e*.271,.192,.437,.122,.017),Fe(i,Mt,e*.271,.192,.449,.071,6);ae(i,Di,0,.495,.42,.829,.043),Pt(i,O,"STEREO",-.18,-.538,.368,.036),en(i,.476,-.58,.366,.295,4,.071);for(let e=0;e<4;e++)f(i,e===0?Ie:Ue,-.497+e*.253,1.003,.029,.19,.127,.282,.029);Kt(i,Ue,.767,.714,0,.172,.146),de(i,Ie,-.568,-.875,.291,.039,.024),Is(i,-.294,-.543,1.188,.469,Re),Vn(i,-.294,0,.469,.779),vi(i,-.294,.601,.798)});function gd(i,e,t,n,s,r=ue){de(i,O,e,t,n,s,.083,s*.946,32),ln(i,ue,e,t,n+.041,s*.784,s*.068),de(i,Re,e,t,n+.047,s*.729,.052,s*.514),M(i,r,e,t,n+.073,s*.351,s*.351,s*.149)}Me(ji,"Radio de sobremesa","\xBFMe env\xEDan esta radio color menta? Todav\xEDa capta los partidos en AM.","Le arregl\xE9 la perilla a la radio. Ahora la tengo que mandar de vuelta.",i=>{f(i,Zn,0,0,0,2.046,1.187,.687,.188),f(i,Nt,0,0,.106,2.033,1.171,.63,.163),f(i,je,-.33,0,.406,1.147,.912,.105,.051);for(let e=0;e<11;e++){let t=(e-5)*.074;f(i,mt,-.33,t,.461,.989-.009*(e-5)**2,.035,.018,.008)}f(i,Zn,.58,.243,.427,.523,.269,.035,.017);for(let e=0;e<8;e++)ae(i,je,.384+e*.056,.272,.449,.017,e%2?.082:.136);ae(i,Ie,.546,.24,.452,.021,.229);for(let e of[-1,1])xi(i,.58+.146*e,-.199,.466,.118,je);Mn(i,mt,[[-.689,.516,0],[-.69,.821,0],[-.441,.936,0],[.45,.936,0],[.66,.811,0],[.672,.529,0]],.055),on(i,Ue,[.854,.46,-.115],[.598,1.369,-.115],.027,.019),M(i,mt,.598,1.369,-.115,.042),Is(i,-.344,-.219,1.166,.361,Zn),en(Ft(i,-.344),0,.191,.001,1.21,4,.061,O),vi(i,-.344,.82,.407)});Me(ji,"Radiocasete est\xE9reo","Vengo a despachar el equipo de dos parlantes. Se toma por el asa de arriba.","Este radiocasete lo us\xE1bamos para los asados. Va para una junta familiar.",i=>{f(i,Re,0,0,0,2.376,1.216,.692,.112),f(i,ue,0,-.044,.331,2.277,1.021,.092,.043);for(let e of[-1,1]){gd(i,e*.714,-.093,.373,.403,Ue),f(i,O,e*.742,.373,.377,.686,.114,.051,.018);for(let t=0;t<8;t++)ae(i,t<6?Le:Ie,e*.742-.263+t*.074,.372,.406,.048,.057);f(i,O,e*.74,.793,0,.096,.468,.131,.024)}f(i,O,0,.99,0,1.562,.104,.131,.031),Is(i,-.346,-.289,1.487,.342,Re),yi(i,-.346,0,.047,.889,!0),f(i,O,0,-.159,.385,.582,.461,.064,.03),ae(i,Ue,0,-.144,.419,.516,.287);for(let e of[-1,1])Fe(i,O,.136*e,-.132,.423,.064);for(let e=0;e<3;e++)xi(i,-.205+e*.205,.294,.388,.083,e===2?Ie:Ue);for(let e=0;e<6;e++)f(i,e===4?Ie:Mt,-.25+e*.098,.614,.114,.081,.102,.2,.011)});function Rs(i,e,t,n,s,r){let o=new Qs(t.map(([a,c])=>ve(a,c,0)),!0).getSpacedPoints(t.length*3);return vt(i,e,o.slice(0,-1).map(a=>[a.x,a.y]),n,s,r)}function V0(i){return[...i,...i.slice(1,-1).reverse().map(([e,t])=>[-e,t])]}function uc(i,e=6,t=bn,n=-.739,s=!1){f(i,t,0,.285,.072,.143,1.206,.129,.026),f(i,mt,0,.274,.148,.149,1.169,.04,.018);for(let r=0;r<13;r++)f(i,Ue,0,-.222+.063*r+.0023*r*r,.169,.143,.011,.009);f(i,t,0,1.012,.069,.191,.318,.094,.029),f(i,Xe,0,.859,.167,.155,.034,.033,.012);for(let r=0;r<e;r++){let o=r%2?1:-1,a=.922+.092*Math.floor(r/2);Kt(i,Ue,o*.11,a,.067,.016,.068,.016,8),M(i,s?Le:Mt,o*.14,a,.067,.023,.037,.023,9),de(i,Mt,o*.057,a,.123,.022,.042,.022,8);let c=(r/(e-1)-.5)*.111;on(i,s?je:Mt,[c,.857,.181],[c*1.3,n,.185],.0042,.0042,5)}}Me(un,"Guitarra ac\xFAstica","Le afloj\xE9 las cuerdas a la guitarra. Quiero que viaje bien protegida.","Es mi guitarra de palo. La estoy mandando para una pe\xF1a folcl\xF3rica.",i=>{let e=V0([[0,-1.084],[.265,-1.023],[.386,-.827],[.361,-.644],[.262,-.478],[.296,-.269],[.22,-.146],[0,-.108]]);Rs(i,mt,e,-.119,.224,.024),Rs(i,cs,e,.121,.013,.01),de(i,mt,0,-.403,.145,.16,.016),Fe(i,O,0,-.403,.155,.124),ln(i,je,0,-.403,.155,.145,.006),f(i,mt,0,-.764,.149,.369,.087,.044,.019),f(i,je,0,-.733,.172,.19,.019,.023,.006),uc(i,6,bn,-.742,!0),i.rotation.z=-.247});Me(un,"Guitarra el\xE9ctrica","Esta guitarra roja va para un ensayo. \xBFPueden marcar la caja como fr\xE1gil?","Voy a enviar la el\xE9ctrica que us\xE9 en mi primer recital.",i=>{Rs(i,Ie,[[0,-1.017],[.311,-.931],[.35,-.705],[.245,-.469],[.289,-.134],[.143,-.29],[.035,-.247],[-.111,-.143],[-.267,.015],[-.333,-.212],[-.277,-.502],[-.38,-.798],[-.298,-.976]],-.083,.167,.031),Rs(i,je,[[-.17,-.824],[.19,-.733],[.171,-.462],[.09,-.299],[-.166,-.31],[-.189,-.527]],.111,.012,.008);for(let n=0;n<3;n++)f(i,Re,0,-.372-n*.117,.146,.252,.062,.049,.019).rotation.z=n===2?.121:0;f(i,Ue,0,-.711,.134,.223,.099,.047,.013);for(let n=0;n<2;n++)xi(i,.201,-.69-n*.122,.131,.043,Mt);uc(i,6,cs,-.711);let t=Ft(i,-.114);f(t,je,0,-.642,.009,.286,.386,.018,.008);for(let n=0;n<5;n++)ae(t,mt,-.092+n*.046,-.753,.025,.019,.052);i.rotation.z=.286});Me(un,"Viol\xEDn","Me prestaron este viol\xEDn y ya toca devolverlo. Va con el arco.","\xBFTienen papel para envolver el viol\xEDn? Me preocupa el puente.",i=>{let e=V0([[0,-.985],[.254,-.945],[.363,-.797],[.349,-.601],[.235,-.451],[.284,-.402],[.208,-.357],[.192,-.235],[.259,-.202],[.211,-.132],[.277,.028],[.173,.174],[0,.219]]);Rs(i,mt,e,-.074,.148,.024),Rs(i,bn,e,.089,.012,.012),f(i,mt,0,.451,.076,.151,.975,.111,.046),vt(i,O,[[-.106,-.223],[.106,-.223],[.063,.837],[-.063,.837]],.14,.043,.009),vt(i,Re,[[-.07,-.893],[.07,-.893],[.113,-.627],[-.113,-.627]],.122,.048,.01),f(i,je,0,-.413,.167,.251,.038,.118,.012);for(let t=0;t<4;t++){let n=(t-1.5)*.037,s=t%2?1:-1;Mn(i,Mt,[[n,.835,.186],[n*1.6,-.417,.226],[n*1.5,-.689,.178]],.005),Kt(i,O,.119*s,.674+t*.068,.082,.024,.133),M(i,O,s*.183,.674+t*.068,.082,.027,.038,.04)}for(let t of[-1,1])Mn(i,mt,[[t*.138,-.285,.118],[t*.183,-.263,.118],[t*.167,-.464,.118],[t*.137,-.547,.118],[t*.163,-.55,.118]],.018);M(i,mt,0,.942,.062,.116,.139,.117),M(i,bn,0,.985,.09,.11,.084,.11),M(i,O,-.152,-.853,.136,.157,.105,.064),f(i,mt,.511,.072,.028,.028,2.091,.032),f(i,je,.459,.072,.028,.019,2.017,.022);for(let t of[-1,1])f(i,O,.488,.065+t*.998,.028,.091,t<0?.153:.057,.052,.018);i.rotation.z=-.112});Me(un,"Banjo","Vengo a enviar un banjo. \xBFMe lo forran bien por el lado del parche?","Este banjo lo compr\xE9 en una feria de las pulgas. Ahora toca despacharlo.",i=>{de(i,mt,0,-.612,0,.485,.218,.485,40),de(i,je,0,-.612,.119,.457,.032,.457,40),ln(i,Ue,0,-.612,.131,.46,.024,36);for(let e=0;e<16;e++)de(i,ue,.463*T(e*I/8),-.612+.463*N(e*I/8),.154,.021,.04,.021,8);f(i,bn,0,-.719,.156,.26,.035,.05),f(i,ue,0,-.966,.162,.177,.187,.049,.018),uc(i,4,bn,-.922),i.rotation.z=.28});function Dr(i,e,t,n,s,r,o,a){let c=new Li(r,o,a),l=c.attributes.position;for(let u=0;u<l.count;u++)l.getZ(u)>0&&l.setXY(u,l.getX(u)*.91,l.getY(u)*.93);c.computeVertexNormals(),Ce(i,c,e,t,n,s)}function zo(i,e,t,n,s,r,o){let a=s/o;f(i,O,e,t,n,s+.054,r+.054,.105,.019);for(let c=0;c<o;c++){let l=e+(c-(o-1)/2)*a;Dr(i,Xe,l,t,n+.063,a*.938,r,.079),c<o-1&&c%7!==2&&c%7!==6&&Dr(i,O,l+a/2,t+.196*r,n+.111,a*.542,r*.594,.088)}}Me(un,"Acorde\xF3n","Mando este acorde\xF3n para una tocata. Amarr\xE9 el fuelle con las correas.","Es un acorde\xF3n de piano. \xBFViaja mejor en una caja con relleno?",i=>{f(i,Cn,0,0,0,1.413,1.217,.63,.051);for(let t=0;t<11;t++)f(i,t%2?O:Re,-.603+t*.121,0,0,.086,1.298,.762,.03);for(let t of[-1,1]){f(i,Ie,t*.859,0,0,.454,1.4,.832,.092),f(i,qi,t*.669,0,.418,.039,1.279,.023);for(let n of[-1,1])f(i,Re,t*.612,n*.563,.415,.363,.087,.038,.016)}let e=qe(i,-.888,0,.442,-I/2);zo(e,0,0,0,1.161,.269,14);for(let t=0;t<18;t++)de(i,je,.814+t%3*.095,-.422+.162*Math.floor(t/3)+.042*(t%3),.424,.036,.037,.034,10);Mn(i,mt,[[-.878,.61,.036],[-.814,.824,.006],[-.397,.883,0],[.66,.812,0],[.834,.664,0]],.043)});Me(un,"Teclado electr\xF3nico","Env\xEDo este teclado para unas clases de m\xFAsica. El soporte se queda ac\xE1.","\xBFMe ayudan a proteger las teclas? El teclado es un regalo de cumplea\xF1os.",i=>{f(i,O,0,0,0,2.538,.844,.27,.089),f(i,ue,0,.022,.121,2.472,.762,.087,.043),zo(i,0,-.127,.167,2.256,.443,24);for(let e of[-1,1])en(i,.874*e,.247,.17,.515,5,.041);f(i,Xi,0,.249,.169,.445,.205,.05,.021),Pt(i,Di,"108",0,.251,.196,.02);for(let e=0;e<6;e++)_i(i,e%3===0?Ie:Ue,(e>2?1:-1)*(.305+e%3*.094),.256,.174,.034);Is(i,-.135,.018,1.081,.478,Re),Vn(i,-.135,.846,.012,.443),i.rotation.x=-.51});Me(un,"Sintetizador","El sinte tiene unos sonidos que program\xE9. Quiero mandarlo con mucho cuidado.","Vend\xED este sintetizador chico. Va con todas las perillas originales.",i=>{f(i,Bn,0,0,0,1.992,1.124,.297,.063);for(let e of[-1,1])f(i,bn,e*.989,0,0,.086,1.135,.363,.036);zo(i,.119,-.232,.151,1.531,.533,14);for(let e=0;e<2;e++)f(i,Re,-.845+e*.119,-.211,.172,.091,.331,.105,.043);for(let e=0;e<6;e++)xi(i,-.773+e*.192,.354,.176,.074,e===1?Ie:O),f(i,e%2?je:Le,-.773+e*.192,.134,.168,.134,.066,.051,.014);f(i,O,.574,.295,.157,.589,.385,.062,.027),No(i,.574,.295,.194,.295,Nt,It),vi(i,-.149,.842,.442),Vn(i,-.149,0,0,.838),i.rotation.x=-.473});Me(un,"Xil\xF3fono de colores","Mando este xil\xF3fono con las dos baquetas. \xBFLas sujetamos con una cinta?","Compr\xE9 un xil\xF3fono para regalo. \xBFLo pueden mandar sin la boleta adentro?",i=>{let e=[Ie,Rn,Le,7717972,It,yn,Bn,Qt];for(let t of[-1,1])f(i,bn,0,t*.374,-.032,2.092,.12,.15,.036).rotation.z=-.129*t;for(let t=0;t<8;t++){let n=(t-3.5)*.242;f(i,e[t],n,0,.082,.207,1.294-t*.081,.141,.057);for(let s of[-1,1])de(i,je,n,(.374-n*.129)*s,.153,.043,.029,.043,10)}for(let t of[-1,1])on(i,cs,[t*.277,-.742,.24],[-t*.597,.361,.24+t*.086],.03),M(i,je,-t*.597,.361,.24+t*.086,.106);i.rotation.x=-.203});Me(un,"Piano vertical en miniatura","Es un piano de juguete, de los que suenan de verdad. Va para regalo.","Vengo a mandar este pianito de madera. \xBFTienen una caja a su medida?",i=>{f(i,6497843,0,.108,-.172,1.876,1.367,.572,.061),f(i,9844804,0,.456,.116,1.741,.453,.062,.027),f(i,mt,0,.841,-.134,1.987,.133,.721,.051),f(i,qi,0,.778,.211,1.944,.037,.039),f(i,mt,0,-.046,.264,1.951,.213,.811,.041),zo(Yt(i,0,.069,.393),0,0,0,1.708,.441,21),f(i,6497843,0,-.641,-.153,1.707,.474,.495,.037),Pt(i,je,"PIANO",0,.453,.155,.034);for(let e of[-1,1])f(i,9123136,e*.894,-.524,.478,.132,.798,.167,.027),f(i,mt,e*.891,-.813,.071,.232,.171,1.019,.045),f(i,Le,e*.099,-.745,.243,.119,.069,.413,.027);i.rotation.x=.165});function ac(i,e,t,n,s,r,o=10,a=!0){Ae(i,r,e,t,0,n*.902,s,n,32);for(let c of[-1,1])!a&&c<0||(Ae(i,Mt,e,t+c*s/2,0,n*1.031,.096,n*1.031,32),Ae(i,je,e,t+c*s/2+c*.051,0,n*.939,.021,n*.939,32));for(let c=0;c<o;c++){let l=c*pe/o;on(i,Ue,[e+.959*n*T(l),t-s*.47,n*.959*N(l)],[e+1.007*n*T(l),t+s*.469,1.007*n*N(l)],.021),Ae(i,ue,e+n*T(l),t+.224*s,n*N(l),.043,.134,.041,8)}}Me(un,"Tambor de marcha","\xBFPueden mandar el tambor con las baquetas encima? Va para la banda.","Le cambi\xE9 el parche al tambor. Ahora tiene que viajar al desfile.",i=>{ac(i,0,0,.831,1.001,14100290);for(let e=0;e<10;e++){let t=qe(i);t.rotation.y=(e+.5)*I/5;let n=qe(t,0,-.066,.796);n.rotation.x=.077,kn(n,Le,0,0,0,.151)}for(let e of[-1,1])on(i,cs,[e*.374,.619,.738],[-e*.39,.683+e*.093,-.68],.041,.029),M(i,bn,-e*.39,.683+e*.093,-.68,.062);i.rotation.x=.116});Me(un,"Bong\xF3s","Estos dos tambores van unidos. Necesito mandarlos tal como est\xE1n.","Voy a enviar los bong\xF3s que toc\xE1bamos en el grupo del barrio.",i=>{ac(i,-.542,0,.503,.92,bn,6),ac(i,.531,-.043,.427,.839,cs,6),f(i,mt,.03,0,0,.475,.353,.24,.044);for(let e of[-1,1])Ae(i,mt,e*.535,-.321,0,e===1?.403:.474,.085,e===1?.403:.474,24);i.rotation.x=.232});Me(un,"Pandero","Mando este pandero con papel entre las sonajas para que no meta tanta bulla.","Va un pandero de cueca. \xBFMe lo pueden embalar para el viaje?",i=>{de(i,bn,0,0,0,.859,.363,.86,40),de(i,je,0,0,.191,.82,.026,.82,40),ln(i,mt,0,0,.18,.861,.034,36);for(let e=0;e<10;e++){let t=qe(i,0,0,0,e*pe/10);f(t,mt,0,.829,0,.332,.092,.248,.04);for(let n of[-1,1])de(t,n>0?Mt:Ue,0,.875,.046*n,.157,.037,.167,14);de(t,qi,0,.792,.209,.031,.026,.031,10)}kn(i,Rn,0,0,.206,.549,8),Fe(i,Le,0,0,.21,.272),i.rotation.y=-.258});Me(un,"Maracas","Voy a enviar este par de maracas. Lo que suena adentro son semillas.","Me encargaron estas maracas pintadas a mano. \xBFVan bien en una caja chica?",i=>{for(let e of[-1,1]){let t=qe(i,e*.361,0,0,-e*.27);Ae(t,bn,0,-.467,0,.109,.937,.09),M(t,cs,0,-.918,0,.122,.131,.122),Ae(t,mt,0,-.168,0,.125,.207,.135),G(t,e<0?Ie:It,[[-.128,.041],[-.023,.213],[.273,.373],[.596,.39],[.794,.295],[.904,.142],[.927,.001]],20);for(let n of[-1,1])Ae(t,Le,0,.439+n*.133,0,n<0?.386:.417,.105,n<0?.417:.395,24);for(let n=0;n<8;n++){let s=qe(t,0,.44,0);s.rotation.y=n*I/4,M(s,je,0,0,.407,.054,.056,.017,10)}}});Me(un,"Zampo\xF1a","Mando esta zampo\xF1a del norte. \xBFLa envuelven para que no se partan las ca\xF1as?","La zampo\xF1a va completa. \xBFMe envuelven bien las dos hileras de ca\xF1as?",i=>{for(let e=0;e<2;e++)for(let t=0;t<9-e;t++){let n=1.943-.135*t-.119*e,s=(t-4+e*.5)*.185,r=.836-e*.211,o=e*.158;Ae(i,e?16034387:cs,s,r-n/2,o,.087,n,.092,12),Ae(i,mt,s,r-.004,o,.064,.019,.068,12),Ae(i,bn,s,r-.071,o,.096,.034,.096,12),Ae(i,qi,s,r-n+.047,o,.091,.039,.091,12)}for(let e of[-1,1]){f(i,Cn,0,.237+e*.148,.077,1.736,.152,.387,.046),f(i,Le,0,.237+e*.148,.277,1.671,.042,.019,.009);for(let t=0;t<8;t++)f(i,It,-.695+t*.198,.237+e*.148,.286,.087,.087,.011).rotation.z=I/4}i.rotation.z=-.142});Me(un,"Saxof\xF3n","Vengo a mandar el saxo despu\xE9s de una afinaci\xF3n. Ojo con las llaves.","El saxof\xF3n es para un taller de m\xFAsica. \xBFMe lo despachan con cuidado?",i=>{Ge(i,15903784,[[-.52,.926,0,.051],[-.273,.978,0,.061],[-.175,.831,0,.071],[-.2,.498,0,.087],[-.277,-.5,0,.136],[-.167,-.776,0,.148],[.153,-.86,.011,.16],[.348,-.702,.037,.166],[.421,-.276,.167,.174]],[0,0,1],18,4),on(i,O,[-.478,.938,0],[-.697,.881,0],.069,.033);let t=qe(i,.417,-.348,.14,-.195);t.rotation.x=.522,G(t,Le,[[0,.168],[.226,.19],[.394,.249],[.48,.324],[.533,.359],[.563,.354],[.567,.29]],32),Ae(t,mt,0,.541,0,.285,.023,.334,32),Ae(t,16092963,0,.555,0,.318,.015,.314,32),Ae(t,mt,0,.563,0,.207,.009,.205,32);for(let n=0;n<8;n++){let s=-.19-.014*n,r=.604-.154*n;de(i,qi,s,r,.108,.079,.061,.08,12),de(i,je,s,r,.154,.06,.033,.057,12)}on(i,Mt,[-.317,.621,.061],[-.434,-.596,.086],.016);for(let n=0;n<3;n++)Kt(i,qi,-.257-n*.058,.586-.549*n,.066+n*.011,.021,.151);for(let n=0;n<3;n++)de(i,Le,.358,-.648+n*.146,.198,.076,.053,.072,12);i.rotation.z=-.259});Me(un,"Trompeta","Es la trompeta que toqu\xE9 en la banda del colegio. \xBFMe la mandan hoy?","Quiero enviar mi trompeta. Le puse un pa\xF1o para que no se raye.",i=>{Mn(i,16760623,[[-1.038,.146,0],[.477,.146,0],[.65,.081,0],[.689,-.168,0],[.522,-.309,0],[-.692,-.309,0],[-.85,-.197,0],[-.797,.063,0],[-.479,.277,0],[.431,.277,0]],.056);let t=qe(i,.214,.282,0,-I/2);G(t,16760623,[[0,.061],[.336,.08],[.589,.117],[.742,.183],[.849,.286],[.901,.398],[.92,.402],[.923,.373]],32),Ae(t,qi,0,.911,0,.333,.014,.381,32),Ae(t,10898720,0,.922,0,.231,.009,.217,32),Kt(i,Mt,-1.069,.143,0,.119,.147,.049),Kt(i,Ue,-1.142,.143,0,.127,.052,.122);for(let n=0;n<3;n++){let s=-.409+n*.208;Ae(i,qi,s,.052,.076,.089,.728),Ae(i,Ue,s,.453,.076,.034,.156),Ae(i,je,s,.527,.076,.088,.039),Ae(i,Le,s,-.32,.076,.093,.067),Mn(i,16760623,[[s-.054,-.043,.085],[s-.064,-.152,.213],[s+.072,-.174,.218],[s+.089,.073,.086]],.027)}i.rotation.y=-.693,i.rotation.z=.19});Me(un,"Arpa de madera","\xBFMe reciben esta arpa peque\xF1a? La hice en el taller de carpinter\xEDa.","Voy a enviar el arpa. P\xF3nganle algo a las esquinas, por favor.",i=>{let e=[[-.668,.884,0],[-.395,.959,0],[.136,.628,0],[.558,.714,0],[.728,.623,0]];Mn(i,bn,e,.106),on(i,bn,[-.668,.873,0],[-.613,-.852,0],.092,.124),on(i,cs,[.708,.632,0],[-.385,-.882,0],.103,.216),f(i,mt,-.49,-.913,0,.792,.186,.483,.074);let t=new Qs(e.map(n=>ve(...n)));for(let n=0;n<12;n++){let{x:s,y:r}=t.getPointAt(.136+.066*n);on(i,n%4===0?Ie:n%3===0?yn:qi,[s,r-.036,.03],[s,Math.max(-.86,-.342+1.38*s),.03],.011,.011,6),de(i,Le,s,r,.086,.033,.043,.031,8)}for(let n=0;n<4;n++)Ae(i,Le,-.67+.014*n,.742-n*.481,0,.137,.059)});function Ps(i,e,t,n,s,r=.278,o=O){let a=qe(i,e,t,n);de(a,Ue,0,0,.017,s*1.065,.098,s*1.028,32),de(a,o,0,0,r*.51,s,r,s,32),de(a,Re,0,0,r*.67,s*1.021,r*.282,s*1.021,32),de(a,O,0,0,r,s*.91,.044,s*.855,32),ln(a,Ue,0,0,r+.018,s*.759,.017),de(a,1254721,0,0,r+.024,s*.712,.027,s*.69,28),Fe(a,2577527,0,0,r+.041,s*.524),Fe(a,791085,0,0,r+.044,s*.36),Fe(a,Di,-.248*s,.321*s,r+.048,.188*s,16),Fe(a,Mt,.348*s,-.24*s,r+.05,.078*s,12)}Me(cr,"C\xE1mara de rollo","Me pidieron esta c\xE1mara de rollo para un curso. \xBFLa pueden enviar hoy?","La c\xE1mara an\xE1loga es antigua. \xBFHay c\xF3mo proteger bien el lente?",i=>{f(i,Ue,0,0,0,2.025,1.163,.644,.143),f(i,2434870,0,-.053,0,2.063,.806,.671,.126),f(i,O,-.728,-.082,.244,.429,.743,.366,.138),vt(i,Mt,[[-.358,.5],[-.208,.845],[.273,.845],[.445,.5]],-.246,.511,.042),f(i,O,.021,.864,0,.404,.067,.313,.021),f(i,Xi,.026,.685,.32,.359,.131,.057,.022);for(let t of[-1,1])Ae(i,ue,t*.693,.587,0,.141,.119);Ae(i,Ie,-.693,.667,0,.103,.071),Ps(i,.096,-.046,.326,.526,.449),de(i,Le,.796,.21,.332,.067),f(i,ue,0,.03,-.348,1.757,.795,.047,.023),f(i,Re,0,.03,-.383,1.661,.692,.041,.02);let e=Ft(i,-.404);f(e,ue,0,.03,.023,.773,.456,.061,.029),Pt(e,je,"ISO 100",0,.116,.057,.024),ae(e,Le,0,-.057,.057,.601,.08),f(e,O,.642,0,.009,.117,.551,.065,.032)});Me(cr,"C\xE1mara instant\xE1nea","Esta c\xE1mara imprime la foto al tiro. La quiero mandar para un matrimonio.","Env\xEDo la c\xE1mara rosada con una foto de prueba para que vean c\xF3mo sale.",i=>{f(i,Qt,0,.147,0,1.742,1.287,.769,.27),f(i,16039366,0,.167,.269,1.718,1.208,.398,.182),f(i,Qt,0,-.495,.163,1.763,.468,1.173,.146),f(i,Cn,0,-.512,.742,1.363,.142,.079,.029),Ps(i,.096,.107,.465,.396,.164,Xe),_i(i,Ie,-.591,.114,.478,.115);let e=Ft(i,-.385);f(e,Cn,0,.064,0,1.271,.742,.043,.021),f(e,Qt,0,.069,.022,1.222,.704,.039,.019),f(e,Re,-.481,.33,.051,.204,.084,.027,.012),f(e,O,-.521,.545,0,.287,.134,.056,.027),f(i,Xe,-.474,.524,.465,.404,.193,.069,.028),f(i,Re,.558,.512,.459,.3,.229,.044,.021),f(i,Di,.568,.528,.481,.191,.125,.018,.008);let t=Yt(i,-.003,-.529,1.076);t.rotation.x=-1.239,f(t,Xe,0,0,0,.818,.91,.026,.009),ae(t,It,0,.035,.017,.713,.672),Fe(t,Le,.121,.167,.021,.103),vt(t,Zn,[[-.351,-.297],[-.351,-.042],[-.176,.141],[.04,-.091],[.169,.018],[.35,-.087],[.35,-.297]],.026)});Me(cr,"C\xE1mara deportiva","Mando la c\xE1mara que us\xE9 en la bici. El enganche viene puesto.","Esta camarita graba bajo el agua. \xBFLa despachan con su carcasa?",i=>{f(i,Rn,0,.151,0,1.886,1.214,.715,.175),f(i,Re,0,.143,.266,1.849,1.153,.268,.104),f(i,O,.382,.176,.408,.921,.914,.153,.076),Ps(i,.382,.178,.49,.389,.158),f(i,O,-.486,.176,.408,.621,.514,.059,.029),ae(i,11918547,-.486,.176,.44,.549,.443),Pt(i,Re,"4K",-.486,.206,.445,.057),ae(i,Re,-.481,.047,.447,.317,.035),de(i,Ie,-.737,.561,.392,.045),Ae(i,ue,-.486,.771,0,.176,.091),Ae(i,Ie,-.486,.823,0,.108,.028);for(let e of[-1,1])f(i,O,.164*e,-.611,0,.164,.419,.341,.073);Kt(i,Ue,0,-.729,0,.092,.814),Kt(i,Re,.479,-.729,0,.159,.229),Cs(Ft(i,-.375),0,.143,0,1.611,.934,O,!0)});Me(cr,"Videoc\xE1mara","\xBFReciben esta filmadora? Dej\xE9 adentro la cinta del paseo de curso.","Estoy devolviendo la videoc\xE1mara que me prestaron para la licenciatura.",i=>{f(i,ue,0,0,0,1.082,1.053,1.683,.254),f(i,Re,-.389,-.071,0,.484,.809,1.453,.217),Ps(i,.042,.077,.78,.463,.269),f(i,O,.173,.559,-.617,.563,.452,.651,.137),f(i,Xi,.179,.588,-.958,.438,.28,.102,.05),f(i,Ue,.029,.509,.266,.487,.147,.561,.063),en(Yt(i,0,.585,.277),0,0,.008,.333,5,.075),Kt(i,Ie,-.537,.287,-.524,.082,.066);let e=qe(i,.488,.012,.338);e.rotation.y=-.349,f(e,Ue,.587,0,0,1.214,.791,.12,.059),Cs(e,.593,0,.061,1.121,.706,O,!0),Mn(i,O,[[-.541,-.198,.52],[-.814,-.147,.419],[-.891,-.024,-.326],[-.592,.035,-.555]],.06),i.rotation.y=.261});Me(cr,"Tr\xEDpode fotogr\xE1fico","Extend\xED y cerr\xE9 las tres patas para probarlas. Ya puedo mandar el tr\xEDpode.","El tr\xEDpode va con la placa para la c\xE1mara. \xBFTienen una caja larga?",i=>{Ae(i,ue,0,.124,0,.069,1.324),Ae(i,O,0,.463,0,.194,.232),Ae(i,Re,0,.765,0,.141,.196),f(i,O,0,.883,0,.431,.137,.412,.055),Ae(i,Ue,0,.986,0,.048,.113),on(i,ue,[.112,.674,0],[.58,.294,-.351],.028),on(i,Re,[.44,.411,-.248],[.599,.274,-.366],.062);for(let e=0;e<3;e++){let t=qe(i);t.rotation.y=e*pe/3+.51;let n=s=>[0,.461-1.461*s,.108+.748*s];on(t,O,n(0),n(.542),.074,.051),on(t,Ue,n(.54),n(.99),.047,.037);for(let s of[.502,.757])on(t,Ie,n(s-.021),n(s+.023),.059);on(t,ue,[0,-.491,.041],n(.467),.021),M(t,O,...n(.986),.068,.071,.068)}});Me(cr,"Proyector port\xE1til","Voy a enviar este proyector para una noche de pel\xEDculas en la sede.","\xBFLe ponen una capa extra al proyector? El vidrio del frente es delicado.",i=>{f(i,Re,0,-.267,0,1.998,.322,1.307,.121),f(i,Mt,0,.052,0,2.048,.729,1.377,.134),f(i,Xe,0,.277,0,2.062,.379,1.392,.129),Ps(i,.492,.036,.659,.336,.122),en(i,-.426,.048,.694,.869,7,.072,ue);for(let t=0;t<10;t++)f(i,ue,-1.023,.008,-.431+t*.092,.034,.365,.047,.014);let e=Yt(i,0,.464,0);for(let t=0;t<4;t++)_i(e,t===3?It:Ue,-.716+.177*t,.304,.004,.059);xi(e,.478,-.287,.021,.161,ue);for(let t of[-1,1])Ae(i,O,t*.702,-.418,.421,.096,.113);yi(i,-.695,0,-.067,1.009,!0),i.rotation.x=.137});Me(ji,"Micr\xF3fono de karaoke","Mando el micr\xF3fono para el karaoke del viernes. La pila ya se la saqu\xE9.","Este micr\xF3fono va de regalo. \xA1Que llegue antes de la fiesta, porfa!",i=>{Ae(i,Re,0,-.326,0,.131,1.437,.218),Ae(i,O,0,-1.028,0,.13,.164,.133),Ae(i,Ie,0,-.962,0,.138,.087,.151),Ae(i,O,0,.384,0,.227,.152,.277),Ae(i,Ie,0,.385,0,.264,.087,.276),M(i,Ue,0,.727,0,.387,.389,.387,22);for(let e=-3;e<=3;e++){let t=e*.084;ln(Yt(i,0,.727+t,0),e===0?Re:ue,0,0,0,Math.sqrt(.148-t*t),e===0?.03:.011)}f(i,O,0,-.117,.188,.199,.391,.089,.043),f(i,Ie,0,-.03,.231,.122,.136,.039,.018),i.rotation.z=-.563});Me(ji,"Micr\xF3fono de escritorio","Necesito mandar este micr\xF3fono para grabar un programa de radio.","El micr\xF3fono que usaba para grabar los p\xF3dcast va con la base incluida.",i=>{Ae(i,Re,0,-.862,0,.593,.137,.532,32),Ae(i,Ue,0,-.792,0,.271,.071,.234),Ae(i,ue,0,-.599,0,.084,.367),Mn(i,Ue,[[-.556,.369,0],[-.556,-.201,0],[-.402,-.383,0],[.402,-.383,0],[.556,-.201,0],[.556,.369,0]],.061);for(let t of[-1,1])Kt(i,O,t*.513,.231,0,.107,.293);let e=qe(i,0,.297,0);e.rotation.x=-.221,f(e,2272688,0,.039,0,.919,1.338,.669,.302),f(e,Re,0,.204,.181,.768,.907,.349,.157);for(let t=0;t<7;t++)f(e,Mt,0,-.113+t*.107,.357,.692-.019*(t-3)**2,.05,.043,.021);f(e,Mt,0,.201,.379,.102,.847,.035,.017),xi(e,0,-.411,.337,.106,O)});Me(ji,"Aud\xEDfonos de estudio","Estos aud\xEDfonos son para mezclar m\xFAsica. \xBFLes cuidan las almohadillas?","Me pidieron los aud\xEDfonos grandes del estudio. Dej\xE9 el cable enrollado.",i=>{ln(i,O,0,.041,0,.827,.114,32,I),ln(i,16744747,0,.043,0,.921,.048,32,I);for(let e of[-1,1]){f(i,ue,e*.829,-.114,0,.164,.494,.302,.079),f(i,Rn,e*.835,-.352,0,.168,.229,.279,.063);let t=qe(i,e*.663,-.526,.026,e*.156);Kt(t,Re,.019*e,0,0,.41,.316),Kt(t,ue,.188*e,0,0,.331,.159),Kt(t,Rn,.281*e,0,0,.206,.049),ln(t,O,-.169*e,0,0,.293,.136).rotation.y=I/2,Kt(t,O,-.193*e,0,0,.208,.051)}i.rotation.y=-.349});Me(ji,"Aud\xEDfonos con estuche","Los dos aud\xEDfonos est\xE1n adentro. \xBFSe puede mandar tambi\xE9n el estuche?","Quiero enviar estos aud\xEDfonos chicos. Acabo de limpiarles las gomitas.",i=>{f(i,14209786,0,-.401,0,1.793,.884,.963,.329),f(i,vn,0,-.004,0,1.748,.222,.959,.11),f(i,Bn,0,-.368,.454,.373,.099,.071,.034);for(let t=0;t<3;t++)de(i,Nt,-.096+t*.096,-.368,.494,.024,.017);let e=qe(i,0,.016,-.395);e.rotation.x=-.519,f(e,14209786,0,.441,0,1.776,.929,.439,.219);for(let t of[-1,1]){M(e,vn,t*.377,.511,.116,.361,.311,.127),M(i,Bn,t*.406,.099,0,.357,.079,.337);let n=qe(i,t*.39,.176,.064,.54*t);Ae(n,Xe,0,.094,0,.099,.476,.131),M(n,Xe,0,.332,0,.212,.243,.202),M(n,ue,-.2*t,.358,0,.122,.147,.135),de(n,O,.072*t,.384,.184,.051,.03)}});Me(ji,"Interfaz de audio","Estoy enviando la interfaz que usaba para grabar guitarra en casa.","Esta cajita roja es para conectar los micr\xF3fonos. \xBFLa pueden despachar?",i=>{f(i,12855622,0,0,0,2.265,.831,1.209,.144),f(i,Re,0,0,.603,2.112,.703,.113,.054);for(let e=0;e<2;e++){let t=-.783+.473*e;de(i,O,t,0,.671,.182,.051),ln(i,Ue,t,0,.699,.136,.018,18);for(let n=0;n<3;n++)Fe(i,ue,t+.071*T(n*pe/3),.072*N(n*pe/3),.698,.023,10);xi(i,t+.214,.18,.676,.063,ue)}xi(i,.39,.016,.694,.233,Ue);for(let e=0;e<4;e++)f(i,e<3?Nt:Le,.037,-.143+e*.091,.663,.063,.048,.018);xi(i,.832,.103,.683,.096,ue),de(i,Ue,.836,-.145,.689,.072,.037),Fe(i,O,.836,-.145,.713,.043),No(Yt(i,0,.419,0),0,0,0,.552,Xe,Qt),yi(i,-.605,0,0,1.732)});Me(oi,"Radiodespertador","Este reloj me despertaba con la radio. Dej\xE9 la alarma apagada para el viaje.","Arregl\xE9 el despertador que ten\xEDa en el velador. Ya lo puedo devolver.",i=>{f(i,3489883,0,0,0,2.071,.864,1.011,.183),f(i,Ue,0,.018,.451,1.96,.769,.194,.095),f(i,O,0,.018,.527,1.883,.681,.139,.067),Pt(i,16732229,"07:30",-.104,.013,.602,.076),Fe(i,Nt,.727,.177,.602,.046);for(let e=0;e<3;e++)ae(i,Ue,.728,-.012-.078*e,.602,.131,.024);f(i,Ie,0,.447,.199,.854,.127,.287,.059);for(let e=0;e<4;e++)f(i,ue,-.262+e*.174,.441,-.131,.13,.084,.167,.032);for(let e of[-1,1])en(Yt(i,e*.691,.433,0),0,0,.001,.217,9,.062);for(let e of[-1,1])Ae(i,O,.697*e,-.432,.336,.071,.067);Is(i,-.506,0,.947,.429,Re),Vn(i,-.506,.663,0,.291)});Me(oi,"Televisor de tubo","Esta tele es de las pesadas. \xBFMe ayudan a ponerla en una caja firme?","El televisor va con las antenas puestas. \xBFLas pueden proteger?",i=>{f(i,mt,0,0,0,2.088,1.343,1.279,.167),f(i,11624763,0,.007,.418,2.103,1.357,.651,.128),f(i,O,-.208,0,.739,1.486,1.124,.172,.081),f(i,11847875,-.208,0,.784,1.365,1.024,.224,.111);let e=[je,Le,It,6400579,Qt,Ie,yn];for(let t=0;t<7;t++)ae(i,e[t],-.723+.172*t,.072,.901,.172,.721);ae(i,Re,-.207,-.348,.902,1.201,.129);for(let t of[-1,1])xi(i,.751,.261+t*.163,.759,.114,je);en(i,.749,-.309,.747,.313,6,.062);for(let t of[-1,1])f(i,mt,t*.668,-.716,.201,.239,.179,.703,.047),on(i,Ue,[0,.674,0],[.643*t,1.272,0],.023,.017),M(i,O,t*.643,1.272,0,.043);M(i,O,0,.688,0,.197,.102,.163),yi(i,-.641,0,-.289,1.428,!0),vi(i,-.641,.826,.467)});Me(oi,"Computador con disquetera","Mando el computador que us\xE1bamos en el colegio. Lee disquetes todav\xEDa.","\xBFSe podr\xE1 enviar este computador antiguo con su teclado en la misma caja?",i=>{f(i,14931896,0,.029,-.204,1.546,1.599,1.391,.166),f(i,10524029,0,.202,.474,1.291,1.017,.105,.049),f(i,O,0,.204,.488,1.194,.918,.196,.094),f(i,1194817,0,.214,.531,1.093,.841,.184,.091),Pt(i,Nt,"HOLA",-.134,.319,.627,.051),ae(i,Nt,-.369,.086,.628,.129,.031),f(i,ue,.192,-.524,.496,.783,.083,.027,.013),f(i,O,.186,-.521,.512,.73,.039,.019),de(i,Nt,-.546,-.516,.493,.047,.018);for(let t=0;t<9;t++)f(i,ue,-.773,-.354,-.611+t*.079,.024,.427,.029);f(i,10261117,0,-.806,-.188,1.438,.157,1.24,.049),yi(i,-.901,0,-.435,1.151,!0),Vn(i,-.904,0,.176,.679),en(Ft(i,-.901),0,.471,0,1.119,4,.077,ue);let e=Yt(i,0,-.752,.813);e.rotation.x+=.151,f(e,15852997,0,0,0,1.674,.577,.154,.059);for(let t=0;t<4;t++)for(let n=0;n<13;n++){if(t===0&&n>3&&n<9)continue;let s=!t&&n===3;Dr(e,(t+n)%7===0?Ue:12893608,-.69+(n+(s?2.5:0))*.115,-.161+t*.109,.105,s?.66:.096,.086,.071)}i.rotation.x=.116});function xd(i,e,t,n,s,r){let o=qe(i,e,t,n);o.scale.set(s,r,1),ae(o,4210366,0,0,0,1,1),Fe(o,Qt,.213,.092,.004,.211),vt(o,7037938,[[-.5,-.5],[-.5,.356],[-.046,-.014],[.197,-.193],[.5,.075],[.5,-.5]],.008),vt(o,8637439,[[-.5,-.5],[-.5,.092],[-.287,-.144],[.132,-.327],[.5,-.089],[.5,-.5]],.013);for(let a=0;a<4;a++)ae(o,[Le,Nt,Rn,vn][a],-.421,.408-.134*a,.017,.064,.073);ae(o,O,0,-.447,.019,1,.104);for(let a=0;a<6;a++)ae(o,[je,yn,Nt,Qt,vn,Ie][a],-.147+.058*a,-.447,.022,.032,.043)}Me(oi,"Notebook","Voy a mandar el notebook al servicio t\xE9cnico. \xBFLe ponen protecci\xF3n extra?","Este notebook ya est\xE1 formateado. Lo vend\xED y qued\xE9 de despacharlo hoy.",i=>{let e=Yt(i,0,-.473,.113);f(e,Ue,0,0,0,2.213,1.431,.145,.062),f(e,ue,0,.177,.077,1.98,.796,.044,.021);for(let n=0;n<5;n++)for(let s=0;s<14;s++){if(!n&&s>3&&s<10)continue;let r=!n&&s===3;Dr(e,O,(-6.5+s+(r?3:0))*.134,.445-.134*(4-n),.102,r?.924:.119,.109,.041),r||ae(e,ue,(-6.5+s)*.134,.445-.134*(4-n),.127,.032,.015)}f(e,ue,0,-.456,.069,.665,.364,.017,.008),f(e,9544892,0,-.456,.079,.643,.341,.023,.011);let t=qe(i,0,-.453,-.511);t.rotation.x=-.215,f(t,Ue,0,.672,0,2.207,1.383,.105,.049),f(t,O,0,.682,.051,2.16,1.301,.041,.02),xd(t,0,.692,.076,2.029,1.149),kn(Ft(t,-.053),Mt,0,.715,.006,.193,6),Fe(t,ue,0,1.302,.076,.022),i.rotation.x=.174});Me(oi,"Mouse inal\xE1mbrico","Este mouse va con el receptor guardado en la tapa de abajo.","Quiero enviar el mouse. Es el que tiene la ruedita de color turquesa.",i=>{let e=qe(i);e.rotation.x=.629,G(e,O,[[-.341,.021,.044],[-.28,.598,.932],[-.094,.624,1.022],[.167,.567,.831,.118],[.353,.431,.55,.327],[.432,.021,.043,.369]],28,3,.733);let n=G(e,Mt,[[-.13,.617,.994,0],[-.061,.638,1.027,.004],[.198,.557,.832,.133],[.383,.443,.551,.33],[.463,.016,.037,.382]],28,3,.741);n.position.y=.015,Mn(e,ue,[[0,-.053,-1.028],[0,.083,-.922],[0,.219,-.689],[0,.326,-.414],[0,.397,-.103],[0,.412,.071]],.016),Kt(e,ue,0,.333,-.419,.181,.197),Kt(e,It,0,.339,-.419,.187,.141);for(let s=0;s<6;s++)f(e,Re,0,.34+.18*N((s-2)*.439),-.419+.18*T((s-2)*.439),.142,.02,.022);for(let s of[-1,1])M(e,ue,s*.61,.002,.188,.038,.083,.266);M(e,It,0,.46,.441,.073,.022,.118),i.rotation.y=.441});Me(oi,"Teclado mec\xE1nico","Va el teclado mec\xE1nico con las teclas de colores. \xBFLo envolvemos?","Estoy mandando un teclado que arm\xE9 pieza por pieza. Suena harto al escribir.",i=>{f(i,4735853,0,0,0,2.46,1.014,.252,.103),f(i,2367549,0,0,.115,2.364,.891,.075,.035);for(let e=0;e<5;e++)for(let t=0;t<14;t++){if(e===0&&t>3&&t<10)continue;let n=e===0&&t===3,s=t===0&&e===4?Ie:n?Nt:t>11||t<2?vn:Xe,r=(t-6.5+(n?3:0))*.164;Dr(i,s,r,(e-2)*.163,.181,n?1.125:.148,.146,.133),n||ae(i,Bn,r-.024,(e-2)*.163+.017,.249,.037,.016)}vi(i,-.126,1.038,.339),Vn(i,-.126,0,0,.637),i.rotation.x=-.384});Me(oi,"Tel\xE9fono de disco","Mando este tel\xE9fono de disco. La campanilla todav\xEDa suena fuerte.","Restaur\xE9 este tel\xE9fono rojo. \xBFMe lo despachan con el auricular bien sujeto?",i=>{f(i,Cn,0,-.388,0,1.772,.289,1.518,.133),G(i,Ie,[[-.383,.884,.736],[-.205,.851,.708],[.187,.736,.583,-.108],[.336,.621,.357,-.293],[.352,.031,.024,-.293]],28,3,.365);let e=Yt(i,0,.187,.247);e.rotation.x+=.492,de(e,Cn,0,0,.029,.593,.117,.544,36),de(e,je,0,0,.087,.491,.089,.473,36),de(e,Ie,0,0,.129,.267,.059),Fe(e,je,0,0,.161,.179);for(let n=0;n<10;n++){let s=.166+n*.534;de(e,Cn,.375*N(s),.375*T(s),.134,.074,.018,.071,12)}f(e,Ue,.367,-.232,.157,.221,.068,.047,.017),Mn(i,Ie,[[-.801,.457,-.335],[-.625,.669,-.335],[0,.717,-.335],[.625,.669,-.335],[.801,.457,-.335]],.132);for(let n of[-1,1])Ae(i,Ie,n*.783,.49,-.337,.248,.293,.167),Ae(i,Cn,n*.783,.334,-.337,.247,.073,.255),f(i,Ie,n*.534,.413,-.33,.142,.259,.34,.07);let t=[];for(let n=0;n<=64;n++)t.push([-1.011-.129*T(n*.049),.491-.917*n/64+.058*T(n*I/4),-.336+.084*N(n*I/4)]);t.push([-.91,-.388,-.361],[-.784,-.306,-.398]),Q(i,Re,t,.021,6,1),i.rotation.x=.13});Me(oi,"Celular","Le puse una l\xE1mina nueva al celular antes de mandarlo. \xBFEst\xE1 bien as\xED?","Ya saqu\xE9 el chip y borr\xE9 mis cosas. Voy a enviar el tel\xE9fono que vend\xED.",i=>{f(i,Bn,0,0,0,1.106,2.124,.182,.089),f(i,O,0,0,.047,1.073,2.079,.122,.06),ae(i,4151766,0,0,.109,.969,1.939),Fe(i,Qt,.051,.426,.114,.404),vt(i,7754949,[[-.482,-.969],[-.482,.551],[-.036,.127],[.484,.309],[.484,-.969]],.118),vt(i,3321013,[[-.482,-.969],[-.482,-.253],[.18,.047],[.484,-.081],[.484,-.969]],.121),Pt(i,Xe,"12:42",0,.611,.124,.036);for(let t=0;t<8;t++){let n=-.337+.224*(t%4),s=-.458-.24*Math.floor(t/4);f(i,[Ie,Nt,Bn,Le,yn,Zn,Rn,Qt][t],n,s,.132,.16,.16,.031,.015),t%2?kn(i,Xe,n,s,.152,.057,4):Fe(i,Xe,n,s,.151,.039)}f(i,O,0,.921,.114,.284,.063,.026,.013),f(i,Xe,0,-.919,.122,.393,.029,.018,.008),f(i,vn,-.559,.339,0,.032,.382,.075,.016);let e=qe(i,.235,.724,-.09);e.rotation.y=I,f(e,vn,0,0,.031,.477,.495,.108,.053),Ps(e,-.091,.114,.088,.102,.047),Ps(e,.092,-.113,.088,.102,.047),de(e,je,.103,.102,.098,.061,.03)});Me(oi,"Impresora a color","La impresora va vac\xEDa. Guard\xE9 los cartuchos de tinta por separado.","\xBFPueden enviar esta impresora sin inclinarla? Plegu\xE9 la bandeja de atr\xE1s.",i=>{f(i,Re,0,.005,0,2.108,.949,1.433,.138),f(i,Mt,0,.244,0,2.138,.543,1.491,.098),f(i,Xe,0,.524,-.047,2.029,.124,1.309,.054),f(i,O,0,-.205,.694,1.596,.334,.174,.065),f(i,ue,0,-.352,.953,1.518,.111,.791,.048);let e=Yt(i,0,-.247,1.055);f(e,Xe,0,0,0,1.127,.918,.019,.009),ae(e,ws,-.193,-.094,.016,.539,.366),Fe(e,Le,-.184,-.068,.021,.152);for(let n=0;n<4;n++)ae(e,ue,.294,-.244+n*.096,.017,.313,.037);f(i,O,-.413,.237,.751,.648,.331,.072,.036),ae(i,yn,-.414,.239,.793,.534,.231);for(let n=0;n<4;n++)ae(i,[Nt,Qt,Le,Xe][n],-.566+.106*n,.236,.798,.062,.134-.019*n);for(let n=0;n<3;n++)_i(i,[Ie,Ue,It][n],.284+n*.193,.242,.751,.069);let t=Ft(i,-.718);f(t,ue,0,-.248,.009,1.443,.293,.062,.03),f(t,O,0,-.276,.041,.531,.06,.026,.012),en(Ft(i,-.746),0,.19,.002,1.349,4,.051,ue),i.rotation.x=.209});Me(oi,"Router wifi","Me cambi\xE9 de casa y tengo que devolver este router. \xBFMe lo env\xEDan?","El router va con las tres antenas. Le pegu\xE9 una etiqueta al cable de red.",i=>{f(i,ue,0,-.379,0,2.097,.409,1.443,.128),f(i,O,0,-.374,0,2.127,.243,1.484,.092),f(i,15395317,0,-.184,0,2.124,.294,1.472,.11);for(let n=0;n<7;n++)de(i,n===5?Le:Nt,-.687+n*.189,-.387,.746,.039,.018,.037,10);for(let n of[-1,0,1]){let s=qe(i,n*.828,-.291,-.68,-.179*n);Ae(s,ue,0,.03,0,.104,.267),f(s,Mt,0,.686,0,.151,1.244,.137,.061),f(s,It,0,1.134,.071,.068,.136,.024,.01)}let e=Yt(i,0,-.028,0);for(let n=0;n<3;n++)ln(e,yn,0,-.289,.001,.182+n*.161,.03,16,I/2).rotation.z=I/4;de(e,yn,0,-.292,0,.061,.027);for(let n of[-1,1])en(e,.748*n,0,0,.284,11,.069,Ue);let t=Ft(i,-.743);for(let n=0;n<5;n++){let s=(n-2)*.263;f(t,n===4?yn:Le,s,-.389,.013,.211,.119,.066,.016),f(t,O,s,-.389,.044,.18,.085,.021)}i.rotation.x=.348});Me(oi,"Aspiradora robot","Limpi\xE9 el dep\xF3sito de la aspiradora robot. \xBFSe puede mandar as\xED?","Esta aspiradora redondita va al servicio t\xE9cnico. Se queda dando vueltas.",i=>{Ae(i,Re,0,0,0,.971,.446,.994,44),Ae(i,O,0,.024,0,1.014,.193,1.015,44),Ae(i,Mt,0,.225,0,1.027,.176,1.016,44),Ae(i,Xe,0,.309,0,.952,.053,.947,44),Ae(i,ue,0,.389,-.314,.326,.177,.298,28),Ae(i,Ie,0,.492,-.314,.314,.107,.307,28),Ae(i,O,0,.553,-.314,.216,.044,.204,24);let e=Yt(i,0,.348,.391);f(e,ue,0,0,0,.549,.244,.057,.026);for(let n=0;n<3;n++)de(e,n===1?Nt:Xe,-.153+n*.156,0,.039,.059,.034);f(i,ue,0,.039,.997,.513,.174,.071,.034),de(i,O,0,.028,1.045,.067,.024);for(let n of[-1,1]){Ae(i,ue,n*.59,-.241,.496,.144,.111);for(let s=0;s<3;s++)on(i,It,[n*.591,-.282,.496],[n*(.591+.531*T(s*1.294)),-.292,.496+.534*N(s*1.294)],.041)}let t=Yt(i,0,-.227,0);for(let n of[-1,1])f(t,ue,n*.691,0,0,.203,.536,.139,.067);f(t,Re,0,.064,0,.773,.482,.08,.036),Kt(t,It,0,.092,-.034,.105,.686),i.rotation.x=.454});Me(oi,"Ventilador de escritorio","Se viene el calor y quiero mandar este ventilador chico por encomienda.","\xBFMe embalan este ventilador de mesa? Tiene una rejilla bien fina.",i=>{Ae(i,Zn,0,-.942,0,.632,.131,.57,32),Ae(i,It,0,-.882,0,.579,.097,.514,32),f(i,It,0,-.533,-.141,.211,.757,.218,.092);let e=qe(i,0,.198,0);e.rotation.x=-.168,de(e,Zn,0,0,-.311,.311,.502,.366);let t=Ft(e,-.564);en(t,0,0,0,.393,5,.073,Re),ln(e,It,0,0,0,.812,.074,40),ln(e,Ue,0,0,.187,.697,.018,36),ln(e,Ue,0,0,.215,.437,.019,32);for(let n=0;n<4;n++){let s=qe(e,0,0,0,n*I/2);Rs(s,Nt,[[-.043,.069],[-.147,.317],[-.246,.544],[-.182,.679],[.104,.693],[.259,.587],[.169,.188],[.03,.074]],-.052,.079,.013)}for(let n=0;n<16;n++){let s=qe(e,0,0,0,n*I/8);Mn(s,Mt,[[.066,0,.251],[.664,0,.195],[.785,0,.126],[.813,0,.001]],.015)}de(e,Zn,0,0,.139,.171,.264),de(e,It,0,0,.275,.126,.048);for(let n=0;n<3;n++)Ae(i,n===2?Ie:je,-.133+n*.131,-.814,.282,.05,.082)});var Bo=[],H0=[];function Se(i,e,t,n,s){Bo.push({nombre:e,categoria:i,frases:[t,n]}),H0.push(s)}function G0(i){let e=ye(null,Bo[i].nombre);return H0[i](e),e}var rt="#fff1cd",ur="#fffcf4",De="#ffbd38",Gt="#a5bec5",yt="#34475a",Sn="#22795b",Us="#80b742",Je="#203950",Lt="#107780",hn="#df4639",gt="#e79a53",ut="#a15b32",St="#623930",Ls="#2963ac",W0="#fb817e",Ve=[-1,1];function Jt(i,e){for(let t=0;t<i;t++){let n=pe*t/i;e(T(n),N(n),n,t)}}function Ee(i,e,t,n,s=0,r=0,o=0){let a=ye(i,"Detalle",e,t,n);return a.rotation.set(o,r,s,"YXZ"),a}function fe(i,e,t,n,s,r,o,a=r,c=24){return Ce(i,new os(a,r,o,c),e,t,n,s)}function Ye(i,e,t,n,s,r,o=.05,a=24){let c=fe(i,e,t,n,s,r,o,r,a);return c.rotation.x=I/2,c}function Pe(i,e,t,n,s=.025,r=24){let o=ke(i,e,0,t,0,n,s,r);return o.rotation.x=I/2,o}function me(i,e,t,n,s,r,o=r,a=r,c=9){return M(i,e,t,n,s,r,o,a,c)}function bt(i,e,t,n,s,r=s,o=10){let a=ve(...t),c=ve(...n),l=a.clone().lerp(c,.5),u=fe(i,e,l.x,l.y,l.z,s,a.distanceTo(c),r,o);return u.quaternion.setFromUnitVectors(ve(0,1,0),c.sub(a).normalize()),u}function tn(i,e,t,n,s,r,o=.035){let a=new Ot(r.map(([c,l])=>new xe(c,l)));return Ce(i,new Gi(a,{depth:o,bevelEnabled:!1}),e,t,n,s)}function Yi(i,e,t,n,s,r,o=De,a=6){Jt(a,(c,l,u)=>me(i,r,e+s*.59*c,t+s*.59*l,n,.28*s,.48*s,.13*s,8).rotation.z=-u),me(i,o,e,t,n+s*.1,.35*s,.35*s,.19*s)}function _d(i,e,t,n,s=rt){fe(i,e,0,n/2,0,t*.74,n,t),fe(i,s,0,n*.9,0,t*1.05,.2*n,1.07*t),Pe(i,e,n,t*1.02,.05*t),fe(i,St,0,n*1.012,0,.965*t,.028*n)}var bi="Jard\xEDn y plantas";Se(bi,"Macetero con margaritas","Quiero mandar estas margaritas. Reci\xE9n abrieron las tres.","\xBFPodr\xEDan llevar el macetero derechito? La tierra est\xE1 suelta.",i=>C0(i));Se(bi,"Cactus en flor","\xA1Justo ahora que lo voy a mandar se llen\xF3 de flores!","Le puse cart\xF3n alrededor para que las espinas no rompan la caja.",i=>{_d(i,Lt,.58,.77,"#6ed3c2"),Pe(i,De,.53,.545,.023);for(let[e,t,n,s,r,o]of[[0,1.2,0,.37,.6,.08],[-.43,1.64,.03,.25,.42,.5],[.42,1.47,.02,.26,.39,-.65],[.09,2,-.03,.23,.38,-.3]]){let a=Ee(i,e,t,n,o);me(a,s>.3?"#308960":"#56ae68",0,0,0,s,r,s*.61,14);for(let c of Ve)for(let l=-1;l<=1;l++)for(let u of Ve)Ye(a,"#ffe89b",u*s*.41,l*r*.55,c*s*(l?.442:.558),.027,.036,7);if(t>1.6)for(let c of[-1,0,1])me(a,c?"#e43e6d":"#ff8881",c*.067,r+.045,.015,.064,.12,.07).rotation.z=-c*.57}});Se(bi,"Suculenta en maceta geom\xE9trica","Esta suculenta va en la maceta que pint\xE9 el domingo.","\xBFMe ayudan a proteger las hojas? Se sueltan con cualquier top\xF3n.",i=>{fe(i,"#ed8373",0,.32,0,.43,.64,.79,8),fe(i,"#ffd0a0",0,.72,0,.79,.16,.71,8),fe(i,St,0,.804,0,.66,.018,.66,8);for(let e=0;e<3;e++)Jt(9-2*e,(t,n,s,r)=>{let o=Ee(i,0,.78+r*.004,0,0,s+.45*e),a=.99-.32*e,c=.29+.25*e;Ge(o,["#2c8983","#57b69a","#97ce86"][e],[[0,0,0,.035],[0,c*.5,a*.56,.275-.057*e,.1],[0,c*.8,a*.85,.18-.04*e,.09],[0,c,a,.002]],[0,1,0],8,2)})});Se(bi,"Bons\xE1i de pino","Llevo a\xF1os d\xE1ndole forma a este pino. Va por encomienda.","Ojo con la ramita de la derecha, le cost\xF3 harto crecer.",i=>{for(let e of Ve)for(let t of Ve)f(i,Je,e*.51,.06,t*.27,.22,.12,.17,.03);G(i,"#386386",[[.09,0],[.09,.64,.36],[.15,.73,.4],[.43,.88,.5],[.47,.85,.49],[.47,0]],24,1,.44),f(i,"#7096b5",0,.46,0,1.81,.1,1.04,.05),f(i,St,0,.52,0,1.68,.079,.94,.04),Ge(i,"#82503b",[[-.2,.47,0,.23],[-.1,.82,.01,.13],[.25,1.18,0,.11],[.13,1.51,.04,.08],[-.18,1.83,0,.04]]);for(let[e,t,n,s]of[[-.62,1.21,0,.42],[.7,1.57,-.07,.39],[.03,1.94,0,.54],[.34,1.18,.24,.28]]){Q(i,ut,[[.14,t-.35,0],[e*.85,t-.17,n],[e,t,n]],.056,7);for(let r of[-1,0,1])me(i,r===0?"#539640":"#31794c",e+r*s*.52,t+(r?0:s*.18),n+r*.09,s*.72,s*.45,s*.77,11)}me(i,Us,.42,.56,.14,.28,.09,.2),me(i,Gt,-.55,.59,.21,.14,.1,.084)});Se(bi,"Girasol en tarro","\xBFMe consiguen una caja alta para este girasol?","Va con el tarro amarillo. Le hice hoyitos abajo para que drene.",i=>{fe(i,De,0,.4,0,.43,.8,.53);for(let t of[.04,.17,.64,.77])Pe(i,"#df7a21",t,.43+t*.125,.024);fe(i,St,0,.804,0,.49,.02),Q(i,Sn,[[0,.8,0],[-.04,1.4,0],[.08,1.9,.03]],.052);for(let t of Ve){let n=1.19-t*.14;Ge(i,Us,[[0,n,0,.03],[t*.4,n+.2,0,.23,.096],[t*.74,n+.13,0,.002]],[0,1,0])}let e=Ee(i,.085,2,.065,0,.08,-.18);Jt(15,(t,n,s,r)=>me(e,r%2?"#ffc719":"#ffa61a",.49*t,.49*n,0,.101,.28,.064,8).rotation.z=-s),me(e,St,0,0,0,.36,.36,.168,18),Jt(12,(t,n)=>me(e,ut,.265*t,.265*n,.102,.038,.038,.03,6))});Se(bi,"Jardinera de hierbas","En esta jardinera van mis matitas de albahaca y menta.","Les puse un letrerito para que sepan cu\xE1l es la menta.",i=>{f(i,ut,0,.35,0,2.19,.64,.88,.05),f(i,St,0,.678,0,2.06,.05,.76,.02);for(let t of Ve){for(let n of[.2,.52])f(i,gt,0,n,t*.456,2.22,.302,.067,.025);for(let n of[-.93,.93]){f(i,"#f9c179",n,.35,t*.49,.17,.67,.082,.018);for(let s of[.15,.55])Ye(i,St,n,s,t*.53,.034,.036,8)}}for(let t=0;t<6;t++){let n=-.825+t*.33,s=(t%2-.5)*.31,r=1.25+.2*T(t*4);bt(i,Sn,[n,.65,s],[n,r,s],.026);for(let o=0;o<5;o++){let a=Ee(i,n,r-.44+.104*o,s,0,o*2.4+t);me(a,[Sn,Us,"#42a950"][o%3],0,.1,.134,.117,.056,.22,8).rotation.x=-.6}}let e=Ee(i,.8,.69,.27,-.15);f(e,gt,0,.21,0,.066,.59,.03),f(e,rt,0,.54,0,.47,.23,.049,.024);for(let t of Ve)me(e,Sn,t*.055,.54,.026,.04,.09,.018).rotation.z=-t*.88});Se(bi,"Regadera","Vengo a enviar esta regadera para el huerto.","La vaci\xE9 bien antes de traerla. \xBFLe pueden cubrir el pico?",i=>{let e="#31ada0";fe(i,e,0,.56,0,.64,1.12,.56),Pe(i,Lt,.055,.65,.044),Pe(i,Lt,1.12,.553,.041),fe(i,"#165460",0,1.126,0,.51,.026),Q(i,e,[[-.46,.96,0],[-1.03,.99,0],[-1.12,.54,0],[-.94,.24,0],[-.5,.24,0]],.078,10,4),Q(i,Lt,[[-.46,1.06,0],[-.38,1.53,0],[.25,1.63,0],[.41,1.06,0]],.067,10,4),bt(i,e,[.39,.24,0],[1.44,1.29,0],.197,.072,18),bt(i,De,[1.34,1.19,0],[1.53,1.38,0],.073,.26,18),bt(i,rt,[1.53,1.38,0],[1.58,1.43,0],.26,.26,18),Jt(9,(t,n)=>me(i,St,1.58+t*.12,1.43-t*.12,n*.17,.027,.027,.027,6)),Yi(i,0,.6,.599,.27,rt)});Se(bi,"Rociador para plantas","\xBFLe envuelven la boquilla al rociador para que no se vaya a quebrar?","Le cambi\xE9 la gomita al rociador y qued\xF3 como nuevo.",i=>{G(i,"#87d7dc",[[0,0],[0,.48],[.08,.55],[.64,.53],[.94,.44],[1.19,.21],[1.57,.205],[1.58,0]],24,2,.75);for(let e of[1.24,1.35])Pe(i,"#42a6af",e,.212,.024);fe(i,Lt,0,1.57,0,.264,.23),f(i,"#fef9e9",.13,1.82,0,1,.34,.44,.09),f(i,De,.657,1.84,0,.21,.239,.341,.045),f(i,Je,.762,1.84,0,.075,.16,.22,.035),Ge(i,Lt,[[.29,1.74,0,.08],[.35,1.52,0,.076],[.51,1.31,0,.05],[.56,1.28,0,.01]]),tn(i,Lt,0,.48,.495,[[0,.35],[.19,.058],[.205,-.074],[.14,-.17],[0,-.22],[-.137,-.17],[-.205,-.074],[-.19,.058]],.085),me(i,rt,-.082,.446,.585,.04,.071,.02)});Se(bi,"Casita para p\xE1jaros","Hice esta casita para colgarla en un patio. \xBFMe la reciben?","Cuiden el palito de la entrada, ah\xED se paran los chincoles.",i=>{tn(i,"#f5b34b",0,0,-.51,[[-.66,0],[.66,0],[.66,1.1],[0,1.73],[-.66,1.1]],1.02);for(let e of[-.46,-.23,0,.23,.46])f(i,"#dc913f",e,.492,.518,.015,.984,.014);f(i,ut,0,.04,0,1.49,.13,1.18,.042);for(let e of Ve)f(i,"#bc4735",e*.397,1.46,0,1.23,.156,1.32,.038).rotation.z=-e*.744;Ye(i,St,0,.84,.534,.319),Ye(i,"#252135",0,.84,.564,.271),ke(i,rt,0,.84,.593,.285,.046),Ye(i,ut,0,.359,.738,.068,.46),Ye(i,gt,0,.359,.982,.068),ke(i,yt,0,1.916,0,.118,.03,14)});Se(bi,"Carretilla de jard\xEDn","\xBFCabe esta carretilla chica en la encomienda?","Le ajust\xE9 la rueda antes de traerla. As\xED viaja en una pieza.",i=>{for(let t of Ve)bt(i,gt,[-1.19,.38,t*.18],[1.56,1.08,t*.52],.069),bt(i,Sn,[1.16,.98,t*.47],[1.58,1.09,t*.522],.096),Q(i,yt,[[.02,.69,t*.36],[.08,.08,t*.36],[.58,.08,t*.36],[.53,.81,t*.36]],.057);Ye(i,yt,-1.04,.39,0,.389,.25),ke(i,Je,-1.04,.39,0,.283,.121),Ye(i,Gt,-1.04,.39,0,.214,.3),Ye(i,hn,-1.04,.39,0,.113,.39),Ye(i,Gt,-1.04,.39,0,.052,.6);let e=Ee(i,-.26,.77,0,.11);G(e,hn,[[0,0],[0,.62,.42],[.17,.8,.48],[.68,1.1,.61],[.68,1,.53],[.11,.56,.36],[.11,0]],24,1,.49),G(e,"#ff8453",[[.65,1.1,.61],[.66,1.15,.64],[.74,1.15,.64],[.74,.99,.52],[.65,.985,.52]],24,1,.49)});Se(bi,"Helecho colgante","Necesito que este helecho llegue con sus cordeles.","Le dej\xE9 el gancho puesto para que puedan colgarlo al tiro.",i=>{G(i,"#f6c68d",[[0,0],[.01,.19],[.18,.45],[.52,.61],[.61,.61],[.61,0]],24),Pe(i,"#aa6237",.48,.605,.026),Pe(i,rt,.58,.615,.048),fe(i,St,0,.615,0,.57,.028);for(let e=0;e<11;e++){let t=.84+.15*T(e*3.21),n=.21+.49*N(e*2.37),s=Ee(i,0,.61,0,0,e*2.4);Ge(s,[Sn,"#4f9f48","#78c757"][e%3],[[0,0,.12,.025],[0,.42,.44,.138,.037],[0,.26+n*.6,t*.9,.138,.032],[0,n-.15,t,.013]],[0,1,0],7,3)}Jt(3,(e,t)=>Q(i,ut,[[.07*e,.025,.07*t],[.367*e,.088,.367*t],[.566*e,.291,.566*t],[.66*e,.533,.66*t],[.635*e,.65,.635*t],[.074*e,1.92,.074*t],[0,2,0]],.029,6,1)),me(i,ut,0,1.99,0,.096),ke(i,De,0,2.179,0,.131,.034,14)});var Mi="Despensa";function Or(i,e,t,n,s,r=Sn){for(let o of Ve)me(i,o>0?r:Us,e+.48*o*s,t,n,.334*s,.72*s,.113*s).rotation.z=-o*1.01}function Zt(i,e,t,n,s,r,o){return f(i,e,t,n,s,r,o,.018)}function ko(i,e,t,n,s,r){Ye(i,rt,t,n,s,r,.092),ke(i,e,t,n,s+.046,r*.905,.018,24)}function hc(i,e,t,n,s,r,o=0){fe(i,e,0,n,0,t,s),Pe(i,e,n+s*.43,t*.97,.039*t),Pe(i,r,n+s*.5,t*.81,.027*t),o&&Jt(o,(a,c,l)=>f(i,r,t*a,n,t*c,.025,s*.7,.016).rotation.y=l)}function vd(i,e,t,n,s){let r=Ee(i,e,t,n,-.21);r.scale.setScalar(s),G(r,hn,[[-.24,0],[-.15,.109,.035],[.052,.183,.054],[.148,.11,.037],[.135,0]],16);for(let o of[-1,0,1]){me(r,Sn,.068*o,.136,.033,.038,.095,.022).rotation.z=-o*1.2;for(let a of[0,1])me(r,rt,o*(a?.062:.095),.037-a*.099,.053-.008*Math.abs(o),.014,.023,.008,6)}}Se(Mi,"Mermelada de frutilla","Esta mermelada la hice con frutillas de la feria.","Le at\xE9 un pa\xF1ito a la tapa. \xBFMe mandan el frasco as\xED?",i=>{G(i,"#bb223e",[[0,0],[0,.584],[.027,.637],[.106,.678],[1.03,.678],[1.12,.641],[1.207,.55],[1.4,.55],[1.4,0]],32,1),Pe(i,"#8b1d3c",.081,.649,.035,32),fe(i,"#ff9774",0,.598,0,.688,.572,.688,32),ko(i,hn,0,.606,.669,.409),vd(i,0,.599,.724,1.38),G(i,"#ffdbb0",[[1.127,.75],[1.246,.614],[1.316,.631],[1.482,.672],[1.526,.61],[1.526,0]],56,1,1,(e,t,n,s,r)=>{let o=r<.16?.071*N(s*14):0;return[e*(1+o),t+.51*o,n*(1+o)]}),Pe(i,hn,1.27,.628,.034);for(let e of Ve){let t=ke(i,hn,e*.103,1.31,.686,.088,.024,13);t.scale.set(1.39,.62,1),t.rotation.z=.45*e,Q(i,hn,[[0,1.27,.7],[.092*e,1.164,.791],[e*.124,1.047,.82]],.022)}});Se(Mi,"Mermelada de mora","Junt\xE9 las moras a mano y al fin pude mandar este frasquito.","Va mermelada de mora. Dej\xE9 la receta pegada en la parte de atr\xE1s.",i=>{let e="#542650",t="#e7ae49",n=Ee(i,0,0,0,0,I/8);G(n,e,[[0,0],[0,.477],[.098,.603],[1.29,.603],[1.41,.454],[1.57,.454],[1.57,0]],8,1),hc(i,t,.515,1.58,.22,rt,19),Pe(i,"#814480",1.429,.456,.038),f(i,"#bc779d",0,.72,.55,.47,.83,.043,.02),f(i,rt,0,.72,.579,.407,.77,.021);for(let s of[.414,1.021])Zt(i,t,0,s,.593,.31,.02);for(let s=0;s<3;s++)for(let r=0;r<3-s;r++)me(i,["#623775","#452449","#804080"][(r+2*s)%3],(r-(2-s)/2)*.095,.766-s*.085,.606,.066,.068,.045);Or(i,0,.862,.611,.128),f(i,rt,0,.707,-.562,.38,.62,.04);for(let s=0;s<5;s++)Zt(i,ut,0,.889-s*.071,-.588,.26-.03*(s%2),.018)});Se(Mi,"Miel de ulmo","Traigo miel de ulmo del sur para mandar por encomienda.","\xBFLe pueden poner algo blandito a este frasco de miel?",i=>{G(i,"#ee8915",[[0,0],[.005,.51],[.144,.66],[.86,.67],[1.18,.55],[1.39,.39],[1.415,0]],28);for(let[t,n]of[[.145,.642],[.285,.674],[1.012,.631],[1.142,.561]])Pe(i,"#ffb01b",t,n,.055);hc(i,ut,.476,1.434,.218,gt,12),Ye(i,"#ffd456",0,.648,.675,.42,.136,6),Ye(i,rt,0,.648,.745,.356,.028,6);let e=Ee(i,0,.641,.773,.29);for(let t of Ve)me(e,"#87d5d6",t*.067,.123,0,.066,.112,.031).rotation.z=-t*.6;me(e,De,0,0,.016,.193,.123,.062,16);for(let t of[-.075,.022])me(e,St,t,0,.031,.027,.119,.058);me(e,St,.154,0,.037,.093,.097,.066),me(e,ur,.18,.018,.095,.014)});Se(Mi,"Duraznos en conserva","En esta lata van duraznos para un kuchen.","\xBFLlegar\xE1 la conserva antes del domingo? Ese d\xEDa hacen el kuchen.",i=>{fe(i,"#46bfc8",0,.825,0,.64,1.65);for(let t of[.171,1.46])fe(i,"#ffdf89",0,t,0,.646,.18);for(let t of[.048,1.6])fe(i,Gt,0,t,0,.671,.108),Pe(i,"#d9e9e9",t+.047,.65,.021);Pe(i,"#79949d",1.654,.49,.015);let e=Pe(i,yt,1.68,.117,.041,15);e.position.z=.197,e.scale.set(1,1.52,1),Ye(i,rt,0,.819,.638,.48,.072);for(let t of Ve)me(i,t>0?"#ff9b37":"#ffb128",t*.098,.754,.682,.211,.242,.058,16).rotation.z=-t*.277;Or(i,-.028,1.04,.7,.22)});function yd(i,e,t,n){G(i,e,[[0,0],[0,t,.31],[.126,t*1.05,.38],[n*.72,t,.34],[n*.92,t,.045],[n,t,.035],[n,0]],24,1,.37);for(let s of Ve)f(i,"#87472d",s*t*.85,.075,.33,.055,.14,.04).rotation.z=s*.5,f(i,ut,0,n-.115+s*.046,0,2.03*t,.079,.119,.015)}Se(Mi,"Caf\xE9 en grano","Quiero enviar este caf\xE9 en grano. Lo tostaron ayer.","\xBFSe puede ir as\xED el caf\xE9? La bolsa est\xE1 sellada.",i=>{yd(i,"#995437",.61,1.905),f(i,rt,0,.86,.376,.892,.862,.085,.042),Zt(i,St,0,.56,.426,.62,.056),Zt(i,ut,0,.648,.426,.41,.021);let e=Ee(i,0,.969,.434,-.53);me(e,"#5a312b",0,0,0,.167,.239,.064,16),Q(e,gt,[[.015,-.218,.025],[.032,-.104,.057],[0,0,.067],[-.032,.104,.058],[-.015,.218,.025]],.018),f(i,De,0,1.788,.083,.59,.112,.051,.019)});Se(Mi,"Lata de t\xE9 de menta","Traigo una lata de t\xE9 de menta para la hora de once.","Ojal\xE1 no se abolle la lata. La van a usar de nuevo.",i=>{f(i,"#13827d",0,.704,0,1.196,1.408,.973,.135);for(let e of[.114,1.24])f(i,"#ffc966",0,e,0,1.211,.053,.986,.025);f(i,"#0c515e",0,1.451,0,1.27,.242,1.017,.094),fe(i,"#b98736",0,1.601,0,.104,.1),me(i,De,0,1.669,0,.17,.094,.17,14),ko(i,De,0,.706,.497,.425),Q(i,Sn,[[-.124,.434,.551],[0,.697,.554],[.095,.96,.552]],.018);for(let e=0;e<4;e++){let t=e%2?-1:1;me(i,t>0?Us:Sn,-.061+.041*e+t*.091,.59+e*.104,.559,.069,.133,.028).rotation.z=-t*.94}});Se(Mi,"Caja de tallarines","Vengo a mandar estos tallarines. \xBFTendr\xE1n una caja larga?","Van para una tallarinata y me pidieron que lleguen enteros.",i=>{f(i,"#2c518c",0,1.131,0,.923,2.262,.46,.022),f(i,"#152e50",0,.867,.24,.619,1.043,.032);for(let e=-5;e<6;e++)fe(i,e%3?"#edb842":"#ffd373",e*.052,.864,.272,.025,1.021,.025,8);for(let e of[.17,2.11])Zt(i,De,0,e,.232,.921,.058);for(let e of[.36,1.378])Zt(i,gt,0,e,.299,.615,.043);Ye(i,rt,0,1.765,.239,.254),Ye(i,"#c63b29",0,1.765,.27,.219);for(let e of Ve)me(i,hn,e*.05,1.735,.308,.09,.11,.029);Or(i,0,1.844,.323,.104)});Se(Mi,"Aceite de oliva","\xBFMe embalan esta botella de aceite de oliva? El vidrio es delgadito.","Mando aceite de la \xFAltima cosecha. Le asegur\xE9 la tapa con cinta.",i=>{G(i,"#425836",[[0,0],[0,.33],[.071,.41],[1.43,.41],[1.604,.34],[1.756,.177],[2.2,.174],[2.2,0]],24,2,.76),fe(i,"#b89139",0,2.174,0,.191,.367);for(let e of[2.025,2.283])Pe(i,St,e,.188,.02);f(i,"#f9edb1",0,.808,.391,.571,.859,.089,.026);for(let e of[.455,1.158])Zt(i,"#b38b20",0,e,.444,.475,.026);Q(i,ut,[[-.15,.639,.45],[0,.796,.457],[.155,1.078,.451]],.017,6);for(let e of Ve)me(i,e>0?"#555e2d":"#888833",e*.087,.698+e*.029,.462,.079,.118,.056).rotation.z=-.52*e,me(i,Sn,.08+e*.104,.939,.459,.054,.134,.028).rotation.z=-e*.932});Se(Mi,"Lata de galletas","Son galletitas de mantequilla. Las acomod\xE9 en dos capas.","\xBFMe ayudan con esta lata? Me dar\xEDa pena que llegaran puras migas.",i=>{let e=Ee(i,0,0,0,0,I/10);fe(e,"#c74045",0,.339,0,.932,.678,.932,10),fe(e,"#8f2739",0,.717,0,.986,.182,.986,10),fe(e,"#f3bd57",0,.804,0,.921,.069,.921,10),fe(e,"#c22d36",0,.842,0,.878,.023,.878,10),Pe(i,rt,.864,.73,.021);let t=Ee(i,0,.866,0,0,0,-I/2);Yi(t,0,0,0,.565,rt,De,9),Jt(10,(n,s,r,o)=>{let a=Ee(i,.891*n,.337,.891*s,0,r);Ye(a,o%2?gt:"#f7cd7d",0,0,0,.203,.054,14);for(let[c,l]of[[.08,.043],[-.062,.075],[-.02,-.081]])Ye(a,St,c,l,.033,.026,.024,6)})});Se(Mi,"Mermelada de naranja","Esta mermelada va con tiritas de c\xE1scara de naranja.","Le puse doble sello al frasco para que no se salga la mermelada.",i=>{let e="#fa8021";G(i,e,[[0,0],[0,.53],[.148,.703],[.618,.723],[.798,.55],[.848,.55],[.849,0]],28),Pe(i,"#b74a17",.089,.64,.046),hc(i,Sn,.654,.929,.186,"#90c957",23),ko(i,"#db5913",0,.434,.705,.329);for(let t=0;t<8;t++){let n=Ee(i,0,.434,.754,t*I/4);tn(n,e,0,0,0,[[0,.031],[.083,.23],[0,.25],[-.083,.23]],.017)}Or(i,.135,.763,.726,.153)});Se(Mi,"Barra de chocolate","\xBFPueden cuidar que al chocolate no le d\xE9 el sol en el viaje?","Puse un chocolate de avellanas en la encomienda. Que no se derrita.",i=>{f(i,St,0,1.1,0,1.185,2.179,.243,.045);for(let e=0;e<3;e++)for(let t=0;t<3;t++){let n=(t-1)*.393,s=1.219+e*.386;f(i,"#85462f",n,s,.137,.364,.355,.126,.039),f(i,"#a46443",n,s,.2,.254,.245,.021,.01)}f(i,"#812d53",0,.597,0,1.263,1.194,.493,.026),tn(i,"#efbd5d",0,0,-.257,[[-.641,1.24],[-.641,1.086],[-.23,1.172],[.16,1.063],[.651,1.19],[.651,1.355],[.16,1.23],[-.23,1.342]],.529),ko(i,De,0,.655,.247,.349);for(let e of Ve)me(i,ut,e*.106,.598,.314,.105,.135,.056).rotation.z=-e*.44;Or(i,0,.772,.326,.154),Zt(i,De,0,.134,.249,1.233,.053)});var Si="Tazas y cocina";function Vo(i,e,t,n,s,r,o,a){return Q(i,e,[[t,s,n],[t+o*.65,s+.038,n],[t+o,s-(s-r)*.32,n],[t+o*.77,r+.058,n],[t,r,n]],a,12,5)}function bd(i,e,t,n,s=1){let r=Ee(i,e,t,n);r.scale.setScalar(s),Ye(r,"#65b7d3",0,0,0,.415,.084,34),Ye(r,De,.134,.166,.044,.116,.028),tn(r,"#406291",0,0,.046,[[-.384,-.124],[-.123,.236],[.029,.053],[.149,.172],[.389,-.133],[.316,-.24],[-.314,-.24]],.021),tn(r,ur,0,0,.069,[[-.242,.062],[-.123,.236],[.022,.06],[-.064,.086],[-.124,.039],[-.177,.097]],.015),tn(r,"#208b89",0,0,.079,[[-.378,-.115],[.368,-.115],[.315,-.235],[.19,-.34],[0,-.39],[-.181,-.346],[-.31,-.241]],.014);for(let[o,a,c]of[[-.139,-.182,.22],[.088,-.24,.149],[.09,-.155,.23]])Zt(r,rt,o,a,.101,c,.019);ke(r,rt,0,0,.098,.406,.036,30)}Se(Si,"Taz\xF3n enlozado","Encontr\xE9 este taz\xF3n con la cordillera pintada. Lo quiero enviar.","\xBFLe ponen papel al asa? Si se golpea, se salta el enlozado.",i=>{G(i,"#f5ead2",[[0,0],[0,.562],[.068,.624],[1.111,.624],[1.156,.648],[1.156,.593],[.106,.557],[.106,0]],36,1),Pe(i,Je,1.154,.624,.042,36),Pe(i,Je,.053,.592,.04,32),Vo(i,Je,.566,0,.974,.237,.517,.072),bd(i,0,.6,.621,.947)});Se(Si,"Taza de t\xE9 con platillo","Van juntos la taza y el platillo. Eran parte de un juego de t\xE9.","\xBFPueden envolver la taza y el plato por separado?",i=>{G(i,ur,[[0,0],[0,.43],[.039,.716],[.15,1],[.206,1],[.199,.913],[.101,.636],[.105,0]],36),Pe(i,"#c68d3c",.2,.992,.02,36),Pe(i,Ls,.13,.672,.028,36),fe(i,Ls,0,.15,0,.346,.095),G(i,"#e4f2f4",[[.181,0],[.19,.366],[.313,.502],[.62,.607],[.915,.654],[.944,.624],[.635,.561],[.39,.444],[.27,0]],36),Pe(i,"#d99a32",.932,.645,.031,36),Vo(i,Ls,.524,0,.796,.36,.382,.058),Jt(10,(e,t,n,s)=>{let r=Ee(i,.61*e,.602,.61*t,0,n,.232);if(s%2)Yi(r,0,0,0,.149,Ls,De,5);else{for(let o of Ve)me(r,Lt,o*.048,0,0,.04,.104,.02).rotation.z=-o*.393;me(r,Ls,0,.117,.017,.032)}})});Se(Si,"Tetera de loza","Necesito mandar esta tetera para la once del s\xE1bado.","\xBFLe podemos afirmar la tapa a la tetera con un cordel para el viaje?",i=>{let e="#09988f";G(i,e,[[0,0],[0,.494],[.159,.745],[.622,.848],[1.02,.603],[1.12,.484],[1.135,0]],32),Pe(i,Lt,.048,.55,.048),Pe(i,De,1.105,.5,.033),G(i,"#28beb0",[[1.112,0],[1.126,.551],[1.198,.55],[1.328,.196],[1.341,0]],28),me(i,ut,0,1.409,0,.165,.112,.165,16),Vo(i,Lt,-.661,0,.937,.29,-.565,.101),Ge(i,e,[[.574,.433,0,.276],[.88,.621,0,.207],[1.118,.979,0,.127],[1.353,1.194,0,.145]],[0,0,1],16,4),bt(i,De,[1.323,1.166,0],[1.371,1.214,0],.151,.16,18),bt(i,Je,[1.37,1.213,0],[1.381,1.224,0],.112,.112,16),Yi(i,0,.62,.846,.208,rt,De,7);for(let t of Ve){let n=Ee(i,t*.382,.611,.737,0,t*.502);me(n,"#94ddb0",0,0,0,.077,.14,.031).rotation.z=-.58*t}});Se(Si,"Cafetera italiana","Quiero mandar esta cafetera italiana. Da justo para dos tacitas.","Casi se me queda el filtro de la cafetera. Ya va adentro.",i=>{let e=Ee(i,0,0,0,0,I/8);G(e,"#aec3cf",[[0,0],[0,.633],[.09,.661],[.857,.453],[.909,.453],[.956,.543],[1.808,.68],[1.808,0]],8,1),fe(i,yt,0,.904,0,.486,.109),Pe(i,Je,.817,.452,.027,16),fe(e,"#d7e6e8",0,1.902,0,.714,.165,.147,8),fe(e,yt,0,1.801,0,.726,.048,.726,8),fe(i,Je,0,2.02,0,.106,.142,.149),fe(i,Je,0,2.126,0,.185,.108,.184,8),tn(i,Gt,.49,1.071,-.172,[[0,0],[.185,.343],[.457,.739],[.118,.739],[-.097,.071]],.344),tn(i,Je,-.47,1.52,-.102,[[0,.163],[-.353,.263],[-.657,.139],[-.718,-.61],[-.546,-.6],[-.46,-.022],[-.32,.031],[0,-.031]],.204),Ye(i,De,0,.609,.487,.082,.094),Ye(i,yt,0,.609,.544,.038,.033)});Se(Si,"Olla de fierro","Vengo a mandar esta olla de fierro. Pesa m\xE1s de lo que parece.","La olla lleva su tapa. \xBFLe ponemos cart\xF3n entre medio?",i=>{let e="#e6542a";G(i,e,[[0,0],[0,.736],[.179,.921],[.814,.993],[.854,.959],[.854,0]],32,2),Pe(i,"#9e3522",.856,.986,.045,32);for(let t of Ve){let n=Ee(i,t*.948,.744,0,0,0,I/2);ke(n,e,0,0,0,.348,.084,18,I).rotation.z=-t*I/2}G(i,"#ff7345",[[.866,0],[.879,.99],[.942,1.027],[1.05,.761],[1.105,.447],[1.143,0]],32,2),Pe(i,e,1.048,.731,.026),Pe(i,e,1.094,.522,.026),fe(i,Je,0,1.182,0,.131,.189,.21),me(i,yt,0,1.281,0,.258,.077,.258,18),f(i,"#b23820",0,.511,.96,.686,.213,.049,.024);for(let t=-1;t<=1;t++)me(i,gt,t*.16,.517,.99,.038,.038,.021)});Se(Si,"Colador de pasta","Compr\xE9 este colador de dos asas y lo voy a mandar por encomienda.","Va un colador de metal. \xBFMe ayudan a que no se abolle?",i=>{G(i,"#78b5cd",[[0,0],[.042,.39],[.181,.62],[.5,.867],[.899,.958],[.933,.895],[.49,.805],[.182,.49],[.078,0]],32),fe(i,yt,0,.003,0,.49,.116,.426),Pe(i,"#d5f0ed",.926,.927,.064,34),Jt(17,(e,t,n)=>{let s=Ee(i,0,0,0,0,n);for(let[r,o,a,c]of[[.296,.732,.041,.649],[.526,.881,.061,.394],[.749,.947,.043,.205]])Ye(s,Je,0,r,o,a,.026,10).rotation.x=I/2+c,Ye(s,Je,0,r,o-.09,a,.036,10).rotation.x=I/2+c});for(let e of Ve)Q(i,yt,[[e*.863,.902,-.267],[1.282*e,.964,-.258],[e*1.31,.988,.255],[.863*e,.902,.266]],.068,9,4)});Se(Si,"Jarro de greda","Voy a mandar este jarro de greda que encontr\xE9 en la feria artesanal.","Este jarro es de ac\xE1 mismo. Quiero que llegue sin trizaduras.",i=>{G(i,"#874a3d",[[0,0],[.035,.396],[.482,.658],[1.06,.566],[1.46,.321],[1.681,.412],[1.722,.451],[1.751,.385],[1.456,.264],[.963,.52],[.28,.443],[.093,0]],32,3,1,(e,t,n,s)=>{let r=Math.pow(Math.max(0,T(s)),12)*Math.max(0,t-1.412);return[e+r*.721,t+r*.305,n]}),Vo(i,"#794135",-.345,0,1.593,.676,-.557,.092);for(let e of[.404,.94])Pe(i,"#ebb36e",e,e>.9?.605:.639,.031);Jt(12,(e,t,n,s)=>{let r=Ee(i,.673*e,.68,.673*t,0,n),o=s%2?"#f8d199":"#d77d46";tn(r,o,0,0,-.04,[[-.12,0],[0,.18],[.12,0],[0,-.18]],.046),Ye(r,"#7a3f34",0,0,.007,.048,.02,10)})});Se(Si,"Mortero de piedra","\xBFAguantar\xE1 la caja el peso de este mortero de piedra?","Acomod\xE9 la mano del mortero adentro para que no ande suelta.",i=>{G(i,"#505563",[[0,0],[0,.508],[.144,.547],[.207,.493],[.352,.713],[.673,.851],[.894,.867],[.951,.805],[.941,.674],[.803,.662],[.533,.524],[.414,0]],28,2),Pe(i,yt,.214,.505,.031);let e=Ee(i,.122,.561,0,-.549);fe(e,"#8b8891",0,.691,0,.234,1.346,.175),me(e,"#8b8891",0,1.354,0,.178,.1,.178,20),me(e,"#696877",0,.107,0,.298,.3,.298,16),Pe(e,"#485160",1.192,.18,.026),Jt(18,(t,n,s,r)=>{let o=Ee(i,.834*t,.621,.834*n,0,s,.32);me(o,r%2?"#91949c":"#373b49",0,.046*T(8*r),0,.038,.029,.029,7)})});Se(Si,"Uslero y tabla","El uslero va con su tabla. Es para hacer sopaipillas.","\xBFLes pueden poner papel? Reci\xE9n aceit\xE9 la madera.",i=>{let e=Ee(i,0,.783,-.106,-.187);f(e,"#df984f",0,0,0,1.537,1.57,.237,.101),f(e,"#df984f",0,.866,0,.427,.681,.21,.1),Ye(e,ut,0,1.04,0,.091,.226);for(let n of[-.469,-.369,.366,.466])Zt(e,ut,n,0,.123,.038,1.468);let t=Ee(i,0,.352,.285,1.31);fe(t,"#ffce84",0,0,0,.272,1.407,.272,24);for(let n of Ve)Pe(t,gt,n*.685,.259,.021),fe(t,ut,0,n*.748,0,.092,.149),me(t,"#b7612c",0,n*.974,0,.139,.277,.139,15)});Se(Si,"Salero y pimentero","Estos dos van juntos. Uno es para la sal y el otro para la pimienta.","Vaci\xE9 los frasquitos y les dej\xE9 la base de madera.",i=>{f(i,ut,0,.1,0,1.795,.204,.984,.075),f(i,gt,0,.2,0,1.896,.128,1.021,.052),f(i,ut,0,.715,-.403,.178,1.027,.119,.057),ke(i,gt,0,1.37,-.403,.211,.048,20);for(let e of Ve){let t=Ee(i,e*.424,.261,0);G(t,e<0?ur:"#58433b",[[0,0],[0,.271],[.133,.371],[.444,.355],[.827,.263],[.899,.28],[.899,0]],22),fe(t,e<0?De:Gt,0,.91,0,.291,.094),me(t,yt,0,.944,0,.29,.173,.29,16),Jt(e<0?7:3,(n,s)=>me(t,"#101928",n*.135,1.096,s*.135,.038,.018,.038,7)),Ye(t,e<0?St:rt,0,.461,.354,.098,.045,4)}});Se(Si,"Frutero con limones de madera","Van cuatro limones en el frutero. Son de madera, por si acaso.","Los tall\xE9 a mano y ahora quiero mandar el frutero completo.",i=>{G(i,"#166bb0",[[0,0],[0,.428],[.117,.473],[.157,.42],[.36,.82],[.692,1.036],[.734,.991],[.399,.696],[.211,0]],32),Pe(i,"#f9f2d6",.726,1.019,.039,32),Jt(15,(e,t,n)=>me(i,"#8cdacf",.94*e,.521,.94*t,.067,.094,.039).rotation.set(.604,n,0,"YXZ"));for(let[e,t,n,s]of[[-.427,.713,.15,-.2],[.377,.814,.14,.48],[-.134,.806,-.344,.234],[-.175,1.127,.176,-.226]]){let r=Ee(i,e,t,n,s);me(r,"#ffda3d",0,0,0,.395,.279,.273,15);for(let o of Ve)me(r,"#efb724",o*.382,0,0,.058);me(r,Sn,.19,.203,.135,.176,.077,.041).rotation.z=.55}});var Ti="Hogar y decoraci\xF3n";Se(Ti,"Espejo de sobremesa","\xBFPueden marcar este env\xEDo como fr\xE1gil? Es un espejo de tocador.","Me cost\xF3 encontrar un espejo con esa base. Lo quiero enviar hoy.",i=>{let e="#c47c3c";fe(i,e,0,.075,0,.573,.15,.521),Pe(i,De,.128,.505,.035),fe(i,e,0,.327,0,.102,.404,.081),me(i,De,0,.289,0,.174,.092,.174),Q(i,e,[[-.883,1.36,0],[-.807,.961,0],[-.485,.557,0],[0,.464,0],[.485,.557,0],[.807,.961,0],[.883,1.36,0]],.056,9,4),bt(i,De,[-.98,1.36,0],[.98,1.36,0],.082);let t=Ee(i,0,1.36,0,0,0,-.13);Ye(t,e,0,0,0,.796,.121,36),Ye(t,"#99c9d9",0,0,.067,.704,.031,36),ke(t,De,0,0,.078,.734,.049,36);let n=Ee(t,0,0,.09,-.631);for(let[s,r,o]of[[-.36,.15,.545],[-.197,.066,.628],[.389,.077,.518]])tn(n,"#d5eeed",s,0,0,[[-r/2,-o],[r/2,-o],[r/2,o],[-r/2,o]],.008)});Se(Ti,"Florero de copihues","Este florero lo pint\xE9 yo. \xBFPodr\xEDan ponerle harto papel?","Quiero mandar el florero de los copihues por encomienda.",i=>{G(i,"#16476c",[[0,0],[.016,.366],[.169,.426],[.645,.688],[1.107,.696],[1.477,.399],[1.778,.27],[2.014,.397],[2.067,.37],[2.034,.31],[1.779,.206],[1.496,.307],[1.122,.557],[.372,.45],[.083,0]],32);for(let[e,t]of[[.069,.393],[1.804,.266],[2.038,.377]])Pe(i,"#f5b44f",e,t,.03);Jt(4,(e,t,n)=>{let s=Ee(i,0,.867,0,0,n);Q(s,"#79b860",[[-.213,-.44,.511],[-.237,.038,.679],[-.176,.293,.639],[.129,.319,.632],[.206,.139,.676]],.023);let r=Ee(s,.182,.052,.663,-.238);for(let o of[-1,0,1])me(r,o===0?"#f96851":"#da3244",o*.075,-.066,o?.019:.042,.088,.233,.044).rotation.z=o*.287;for(let o of Ve)me(r,De,o*.041,-.291,.032,.019,.042,.019,6);me(s,"#62b77a",-.116,-.213,.658,.072,.183,.044).rotation.z=-.799,me(s,"#73bc6c",-.369,.129,.603,.077,.17,.048).rotation.z=.776})});Se(Ti,"Candelabro de bronce","Pill\xE9 este candelabro en el persa y lo quiero enviar.","Le saqu\xE9 las tres velas para que no se quiebren en el camino.",i=>{let e="#ce8037";G(i,e,[[0,0],[0,.528],[.122,.5],[.189,.311],[.272,.149],[.58,.09],[.801,.124],[1.422,.066],[1.458,0]],24),Pe(i,De,.087,.49,.044),me(i,De,0,.825,0,.163,.172,.163,12);for(let t of Ve)Q(i,e,[[0,.837,0],[t*.223,.714,0],[.591*t,.683,0],[.793*t,.867,0],[.809*t,1.13,0]],.074,10,4);for(let t of[-1,0,1]){let n=Ee(i,t*.809,t?1.123:1.442,0);G(n,e,[[0,0],[.01,.119],[.097,.327],[.152,.335],[.142,.185],[.39,.153],[.411,.178],[.414,.115],[.161,.096],[.141,0]],18,1),Pe(n,De,.396,.168,.025),Pe(n,De,.141,.318,.031)}});Se(Ti,"Reloj de arena","\xBFPueden proteger bien el vidrio de este reloj de arena?","Es un reloj de arena de cinco minutos. Va con su base de madera.",i=>{for(let e of[0,1.91])fe(i,ut,0,e,0,.731,.151),Pe(i,gt,e,.714,.035);for(let e of Ve)for(let t of Ve){fe(i,ut,.538*e,.951,.29*t,.047,1.799);for(let n of[.154,1.765])fe(i,De,.538*e,n,.29*t,.069,.179,.069,10)}for(let e of Ve){let t=Ee(i,0,.957,0,e>0?0:I);G(t,(n,s,r)=>new ht(e>0&&s<.596||e<0&&s>.586?"#fcab24":"#a4d9dd"),[[0,.04],[.057,.051],[.321,.249],[.518,.471],[.607,.509],[.663,.517],[.779,.451],[.876,.302],[.887,0]],24,2),Q(t,"#fff1c1",[[-.265,.456,.282],[-.336,.594,.385],[-.322,.716,.344]],.022,7)}});Se(Ti,"Cuadro de un faro","Pint\xE9 este faro despu\xE9s de conocer la costa. Quiero mandarlo tal cual.","El marco del cuadro es de madera. \xBFLe protegen las esquinas?",i=>{f(i,ut,0,0,0,2.27,1.804,.208,.066),f(i,"#f6d8a1",0,0,.097,2.059,1.582,.056,.024),f(i,"#f89377",0,0,.124,1.856,1.39,.046),Ye(i,"#ffdd67",.479,.286,.151,.257,.032);for(let t of[-.66,.162]){let n=Ee(i,t,.423,.157);n.scale.setScalar(.7),Q(n,Je,[[-.135,.044,0],[-.074,.041,0],[0,-.026,0],[.077,.04,0],[.139,.041,0]],.021)}Zt(i,Lt,0,-.419,.154,1.852,.552),tn(i,Je,0,0,.162,[[-.924,-.196],[-.605,-.072],[-.167,-.118],[.239,-.544],[.682,-.687],[-.924,-.687]],.016);for(let[t,n,s]of[[.56,-.271,.314],[.318,-.386,.15],[.748,-.532,.278],[.264,-.204,.143]])Zt(i,"#80cfbf",t,n,.167,s,.033);let e=Ee(i,-.375,0,.175);tn(e,rt,0,0,0,[[-.171,-.167],[.172,-.167],[.104,.347],[-.104,.347]],.024);for(let[t,n]of[[-.021,.283],[.194,.232]])Zt(e,hn,0,t,.027,n,.094);Zt(e,Je,0,.357,.022,.338,.056),f(e,De,0,.446,-.003,.209,.119,.065),tn(e,hn,0,.506,-.031,[[-.143,0],[.143,0],[0,.117]],.067),Q(i,St,[[-.643,.823,-.092],[0,1.135,-.077],[.643,.823,-.092]],.031,6,1)});Se(Ti,"Canasto de mimbre","Quiero mandar este canasto que compr\xE9 en Chimbarongo.","\xBFPueden cuidar el asa del canasto? Est\xE1 tejida a mano.",i=>{let e=Ee(i,0,0,0);e.scale.z=.77,G(e,"#ad6134",[[0,0],[0,.734],[.773,1],[.775,.88],[.118,.671],[.111,0]],32,1);for(let t=0;t<6;t++){let n=.092+t*.113,s=.747+.336*n;G(e,t%2?"#e7a05b":"#f7bf6d",[[n-.054,s-.035],[n-.033,s+.008],[n+.023,s+.021],[n+.052,s-.012]],60,1,1,(r,o,a,c)=>[r*(1+.024*N(12*c+I*t)),o,a*(1+.024*N(12*c+I*t))])}Jt(12,(t,n)=>bt(e,gt,[t*.714,.04,n*.714],[t*1.013,.74,n*1.013],.037,.04,6)),Pe(e,"#9b562c",.755,.971,.086),Pe(e,"#f6c270",.771,.978,.06),Q(i,"#a56435",[[-.922,.71,0],[-.878,1.333,0],[-.573,1.733,0],[0,1.877,0],[.58,1.734,0],[.878,1.333,0],[.922,.71,0]],.074,10,4);for(let t=-3;t<=3;t++)bt(i,gt,[t*.068-.03,1.881-t*t*.002,0],[t*.068+.03,1.881-t*t*.002,0],.09)});Se(Ti,"Coj\xEDn de rombos","\xBFPuedo mandar este coj\xEDn? Le hice la funda en el telar.","Si falta espacio en la caja, pueden apretar un poco el coj\xEDn.",i=>{let e=Ee(i,0,.885,0,-.112),t=new er(1,56,28),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s),a=n.getZ(s),c=l=>Math.sign(l)*Math.pow(Math.abs(l),.448);n.setXYZ(s,c(r)*(1.09+.207*o*o),c(o)*(.915+.219*r*r),c(a)*.398)}t.computeVertexNormals(),Ce(e,t,"#067c80");for(let s of Ve){let r=Ee(e,0,0,0,0,s===1?0:I);for(let[o,a]of[[-.616,.25],[0,.414],[.616,.25]])for(let[c,l,u]of[[1,rt,.299],[.73,"#d35831",.405],[.371,De,.424]]){let h=a*c;tn(r,l,o,0,u,[[-h,0],[0,h*1.39],[h,0],[0,-h*1.39]],c===1?.107:.019)}for(let o of Ve){let a=1.05*s,c=.884*o;me(e,De,a,c,0,.085),bt(e,De,[a,c,0],[a+.173*s,c+.109*o,0],.03,.116),bt(e,"#e4772d",[a+.064*s,c+.042*o,0],[a+.102*s,c+.066*o,0],.077)}}});Se(Ti,"Pala y escobilla","Mando esta palita con la escobilla para barrer la mesa del taller.","La escobilla va encajada en la pala. As\xED no se pierde.",i=>{let e=Ee(i,0,.644,-.09,-.24);tn(e,"#38b7b1",0,0,-.05,[[-.758,-.66],[.758,-.66],[.564,.466],[-.564,.466]],.113),f(e,Je,0,-.62,.05,1.576,.126,.151,.034);for(let n of Ve)f(e,Lt,.65*n,-.045,.136,.069,1.116,.258,.034).rotation.z=n*.181;f(e,Lt,0,.407,.127,1.161,.134,.299,.054),f(e,Lt,0,.903,0,.281,.971,.164,.074),Ye(e,Je,0,1.238,.071,.063,.034);let t=Ee(i,.166,.642,.244,.535);for(let n=-4;n<=4;n++)bt(t,n%2?"#ecb457":"#ffc773",[.089*n,.088,0],[.122*n,-.425,0],.052,.079,8);f(t,gt,0,.154,0,1.031,.243,.268,.082),f(t,ut,.36,.235,0,1.352,.17,.201,.074)});Se(Ti,"Alfombra enrollada","Traigo una alfombra chica. La amarr\xE9 para que no se abra.","\xBFHay una caja larga para esta alfombra de lana?",i=>{let e=Ee(i,0,0,0,.327,-.42);e.rotation.x=I/2,fe(e,"#9d3e4a",0,0,0,.507,2.38);for(let t of Ve){for(let[n,s,r]of[[.46,.168,rt],[.99,.204,"#df6d41"],[1.046,.049,De],[.211,.058,"#ef7f4b"]])fe(e,r,0,t*n,0,.511+s*.079,s);for(let n of[.134,.243,.348,.467])Pe(e,"#f09c6a",1.193*t,n,.034);fe(e,St,0,1.191*t,0,.09,.036)}Jt(10,(t,n,s)=>f(e,De,.509*t,0,.509*n,.133,.133,.027).rotation.set(0,s,.785,"YXZ"))});Se(Ti,"Jabonera de cer\xE1mica","Hice esta jabonera en el taller y le puse un jab\xF3n de lavanda.","\xBFPueden envolver bien la jabonera? Me da miedo que se quiebre.",i=>{f(i,"#5396be",0,.097,0,1.885,.193,1.287,.096),f(i,"#91d2de",0,.212,0,1.987,.175,1.372,.085);for(let n=-3;n<=3;n++)f(i,"#4586aa",n*.244,.301,0,.088,.086,1.028,.042);let e=Ee(i,.012,.556,0,0,-.213);f(e,"#bca2dd",0,0,0,1.358,.454,.887,.217);let t=Ee(e,0,.232,0,0,0,-I/2);Yi(t,0,0,0,.276,"#84569e",rt,6);for(let n of Ve)me(t,"#8f66ac",n*.388,0,0,.092,.044,.023)});Se(Ti,"Perchero de pared","Este perchero va para una casa nueva. \xBFC\xF3mo lo embalamos?","Le puse cuatro ganchos al perchero para las llaves de la casa.",i=>{f(i,ut,0,.66,0,2.503,.841,.241,.11),f(i,gt,0,.66,.118,2.393,.718,.068,.033);for(let e=0;e<4;e++){let t=(e-1.5)*.596;Ye(i,St,t,.684,.17,.123,.061),Q(i,Je,[[t,.68,.196],[t,.287,.221],[t,.224,.475],[t,.401,.531]],.058),me(i,[hn,De,Lt,Ls][e],t,.439,.538,.105)}for(let e of Ve){Ye(i,Gt,e*1.105,.918,.149,.044);let t=Ee(i,e*.45,1.181,0,0,e>0?I:0);me(t,e<0?Lt:"#ce6236",0,0,0,.273,.208,.139,14),me(t,e<0?"#58b9bb":"#f09b58",-.101,-.041,-.115*e,.176,.091,.041).rotation.z=-.322,me(t,Je,.139,.088,-.103*e,.03),tn(t,De,.23,.024,-.052,[[0,.081],[.15,0],[0,-.045]],.104),tn(t,e<0?Lt:"#ce6236",-.158,0,-.046,[[0,-.11],[-.274,.139],[-.189,.173],[.04,.067]],.092)}});var Ei="Herramientas";function Ho(i,e,t,n,s,r=Gt){Ye(i,r,e,t,n,s,.031,12),Zt(i,yt,e,t,n+.02,1.42*s,.016).rotation.z=.738}Se(Ei,"Huincha de medir","Me pidieron una huincha de cinco metros. \xBFMe mandan esta?","Esta huincha apareci\xF3 en mi taller y la quiero devolver.",i=>{f(i,Je,-.22,.69,0,1.496,1.39,.823,.321),f(i,De,-.22,.746,.012,1.473,1.316,.849,.311),f(i,Je,-.15,.119,0,1.466,.227,.849,.091),f(i,Je,-.047,1.401,0,.534,.117,.489,.052),Ye(i,yt,-.22,.766,.416,.493,.127),Ye(i,Je,-.22,.766,.48,.42,.047),ke(i,De,-.22,.766,.51,.335,.025);for(let e=-2;e<3;e++)Zt(i,rt,-.224+e*.081,.786,.502,.033,e%2?.126:.264);f(i,De,.937,.16,0,.896,.056,.46,.024);for(let e=0;e<10;e++)f(i,St,.583+e*.075,.192,.129,.023,.011,e%3?.105:.19);f(i,Gt,1.354,.116,0,.078,.283,.501,.024),Q(i,yt,[[-.828,.22,0],[-1.268,.499,0],[-1.387,.234,0],[-.815,.178,0]],.041,8,4)});Se(Ei,"Nivel de burbuja","Env\xEDo el nivel para que puedan instalar las repisas derechas.","\xBFLe ponen cart\xF3n a las puntas del nivel? Es de aluminio.",i=>{let e=Ee(i,0,0,0,.162);f(e,De,0,0,0,2.731,.644,.399,.043);for(let t of Ve)f(e,Je,t*1.296,0,0,.217,.704,.457,.039),f(e,"#ed7020",0,t*.257,.201,2.341,.055,.024);for(let t of[-1,0,1]){let n=Ee(e,.824*t,0,.205,t===-1?I/2:t*I/4);t?Ye(n,yt,0,0,0,.249,.079):f(n,yt,0,0,0,.797,.378,.091,.044),f(n,"#b8da39",0,0,.054,t?.376:.664,.165,.085,.04);for(let r of Ve)Zt(n,Je,.092*r,0,.098,.017,.156);me(n,ur,0,0,.098,.071,.055,.016)}});Se(Ei,"Rodillo para pintar","\xBFC\xF3mo hacemos para mandar este rodillo sin doblar el mango?","El rodillo tiene unas manchitas, pero todav\xEDa da para pintar otra pieza.",i=>{let e=Ee(i,0,0,0,-.19);bt(e,"#ebc28c",[-.737,1.927,0],[.737,1.927,0],.296,.296,28),bt(e,"#227a8b",[-.734,1.927,0],[.683,1.927,0],.303,.303,28);for(let t of Ve)bt(e,rt,[t*.741,1.927,0],[t*.797,1.927,0],.233,.233,18);for(let t=-4;t<=4;t++)me(e,"#70cabe",t*.136,1.95+T(t*4)*.08,.273,.086,.087+.1*Math.abs(T(t)),.039);Q(e,Gt,[[-.747,1.927,0],[-.991,1.927,0],[-1.009,1.666,0],[-.936,1.396,0],[-.167,1.29,0],[0,1.143,0],[0,.713,0]],.053,8,3),G(e,Je,[[0,0],[0,.159],[.117,.19],[.608,.129],[.798,.17],[.905,.136],[.905,0]],18,2);for(let t of[.104,.731])Pe(e,De,t,.173,.036,18)});Se(Ei,"Brocha ancha","Voy a mandar esta brocha para que terminen de pintar la reja.","La lav\xE9 con harto cuidado. \xBFPueden cubrirle las cerdas?",i=>{let e=Ee(i,0,0,0,-.334);G(e,"#b84638",[[0,0],[0,.139,.096],[.196,.181,.13],[.794,.143,.101],[1.107,.527,.159],[1.225,.523,.158],[1.225,0]],20,2,.471),Ye(e,St,0,.208,.01,.074,.246),f(e,Gt,0,1.337,0,1.076,.471,.348,.068);for(let t of[1.221,1.449])f(e,"#657f90",0,t,0,1.084,.027,.366,.011);for(let t of Ve)Ho(e,.388*t,1.349,.181,.041);for(let t=-7;t<=7;t++){let n=.779+.042*N(t*5.125),s=.072*t;f(e,["#dab06e","#f6d58c","#f6bb67"][Math.abs(t%3)],s,1.564+n/2,0,.069,n,.259,.031);let r=1.983+.083*T(t);f(e,t%2?Lt:"#0a8d94",s,(r+1.564+n)*.5,.004,.07,1.564+n-r,.267,.031)}});Se(Ei,"Caja de herramientas","Esta caja de herramientas va vac\xEDa, por si acaso.","Le cerr\xE9 los dos broches. \xBFLa podemos mandar as\xED?",i=>{f(i,"#c62e30",0,.428,0,2.131,.85,1.089,.1),f(i,Je,0,.836,0,2.176,.136,1.151,.048),f(i,"#f9563f",0,1.034,0,2.208,.357,1.174,.092);for(let e of Ve){f(i,yt,.697*e,.815,.588,.319,.428,.112,.048),f(i,Gt,.697*e,.805,.652,.241,.264,.079,.025),f(i,Je,.697*e,.746,.693,.152,.06,.022),f(i,Je,.443*e,1.232,0,.291,.118,.343,.043);for(let t of[.263,.432,.601])f(i,"#982a2d",e*1.058,t,0,.055,.055,.824,.026)}Q(i,Je,[[-.453,1.243,0],[-.453,1.574,0],[-.26,1.638,0],[.273,1.638,0],[.453,1.574,0],[.453,1.243,0]],.096,9,3),f(i,De,0,.47,.544,.633,.248,.058,.028);for(let e=-2;e<3;e++)Zt(i,Je,e*.094,.467,.579,.043,.171).rotation.z=-.327});Se(Ei,"Tarro de pintura","Quisiera mandar esta pintura al agua para terminar el mural.","Apret\xE9 bien la tapa del tarro. \xBFLo pueden dejar de pie?",i=>{let e="#5073ba";fe(i,Gt,0,.831,0,.728,1.662),fe(i,"#fff5cd",0,.83,0,.739,1.387);for(let n of[.051,1.616])Pe(i,"#647887",n,.723,.044);fe(i,e,0,1.667,0,.624,.027),Pe(i,Gt,1.675,.641,.042),fe(i,e,0,1.304,0,.75,.482),Jt(16,(n,s,r,o)=>{let a=Ee(i,.739*n,1.065,.739*s,0,r),c=.12+.064*(1+T(o*4));me(a,e,0,-c,0,.094,c+.111,.027,9)});for(let n of Ve)bt(i,yt,[n*.698,1.31,0],[n*.818,1.31,0],.098);let t=Ee(i,0,1.307,0,0,0,-.538);ke(t,Gt,0,0,0,.81,.028,28,I),f(t,yt,0,.802,0,.537,.129,.138,.064);for(let[n,s]of[[-.219,"#e64949"],[0,De],[.221,e]])f(i,s,n,.474,.728,.187,.202,.046,.02).rotation.y=1.278*n});Se(Ei,"Carrete de cordel","Traigo un carrete de cordel de yute para mandar por encomienda.","Amarr\xE9 la punta del cordel para que no se desenrolle en el viaje.",i=>{let e=Ee(i,0,.86,0,.393);fe(e,ut,0,0,0,.344,1.825);for(let t of Ve)fe(e,Sn,0,.852*t,0,.744,.144),fe(e,"#265844",0,.934*t,0,.282,.033),fe(e,Je,0,.955*t,0,.163,.03),Pe(e,De,t*.926,.591,.026,22);fe(e,"#b77738",0,0,0,.582,1.577);for(let t=-6;t<=6;t++)Pe(e,t%2?"#da9e5a":"#e8ac61",t*.118,.591,.069,17);for(let t of[.314,-.498])Pe(e,rt,0,.669,.031,20).rotation.z=t;Q(e,gt,[[.132,.147,.641],[.448,-.096,.542],[.812,-.263,.415],[1.14,-.588,.128],[1.02,-.828,.08]],.058,7)});Se(Ei,"Prensa de carpinter\xEDa","Ya termin\xE9 de encolar las sillas y quiero devolver esta prensa.","\xBFSe puede mandar esta prensa de taller? Es de fierro.",i=>{let e=Ee(i,0,0,0,.208),t="#24688d";Q(e,t,[[.449,1.397,0],[-.425,1.397,0],[-.634,1.217,0],[-.634,.314,0],[-.47,.154,0],[.43,.154,0]],.151,10,3),f(e,t,.46,.151,0,.384,.454,.392,.057),f(e,t,.461,1.42,0,.434,.288,.411,.047),f(e,yt,.462,1.252,0,.444,.108,.428,.038),fe(e,Gt,.46,-.093,0,.082,1.425);for(let n=-5;n<6;n++){let s=.13*n-.062;(s<-.086||s>.383)&&fe(e,yt,.46,s,0,.087,.046,.098,10)}fe(e,yt,.46,.646,0,.117,.207,.236),fe(e,De,.46,.764,0,.233,.089),fe(e,yt,.46,-.773,0,.142,.213),bt(e,Gt,[-.041,-.761,0],[.926,-.761,0],.055);for(let n of[-.04,.922])me(e,Je,n,-.761,0,.092)});Se(Ei,"Cepillo de lavar","Compr\xE9 este cepillo de madera para sacar el barro de los zapatos.","\xBFMe ayudan a enviar este cepillito? Las cerdas son bien firmes.",i=>{f(i,gt,0,.521,0,2.054,.237,.95,.112),f(i,ut,0,.401,0,1.944,.112,.891,.056),Q(i,Sn,[[-.659,.632,0],[-.525,1.065,0],[.513,1.065,0],[.657,.632,0]],.133,12,4);for(let e=-6;e<=6;e++)for(let t=-2;t<=2;t++)bt(i,Math.abs(e)>4||Math.abs(t)>1?"#16787d":"#6ac4ae",[e*.139,.391,t*.156],[e*.147,.017,t*.174],.059,.071,6);for(let e of[-.692,.692])Ho(i,e,.524,.47,.053)});Se(Ei,"Sopapo","No encontraban un sopapo chico, as\xED que voy a mandar este.","Est\xE1 nuevo el sopapo. \xBFTienen una caja donde quepa el mango?",i=>{let e=Ee(i,0,0,0,-.258);G(e,"#bf382c",[[.453,0],[.366,.279],[.038,.591],[.033,.642],[.103,.673],[.151,.604],[.487,.447],[.627,.212],[.841,.187],[.839,0]],28),Pe(e,"#932d2a",.124,.618,.046),fe(e,gt,0,1.705,0,.118,1.879),fe(e,"#9c2f23",0,.808,0,.216,.122),me(e,"#ce8244",0,2.612,0,.134,.123,.134);for(let t of[2.253,2.36])Pe(e,ut,t,.117,.021)});Se(Ei,"Escuadra de carpinter\xEDa","Me prestaron esta escuadra de taller y ahora la quiero devolver.","\xBFLe pueden poner un cart\xF3n a la escuadra para que no se doble?",i=>{let e=Ee(i,0,0,0,-.063);f(e,Gt,.914,1.616,0,2.323,.528,.115,.046),f(e,Je,0,.923,0,.518,1.882,.326,.059),f(e,gt,0,.923,0,.371,1.743,.336,.045);for(let t of[.208,.942,1.69])Ho(e,0,t,.174,.069);for(let t=0;t<24;t++){let n=t%4?.096:.218;Zt(e,yt,.306+t*.073,1.849-n*.5,.065,.023,n)}Ye(e,yt,1.931,1.496,.054,.069,.033)});var Ai="Oficios y manualidades",Fr=[hn,"#ff8035",De,Us,Lt,Ls,"#8048ab",W0];Se(Ai,"Paleta de pintor","Quiero mandar esta paleta de madera para las clases de pintura.","La pintura de la paleta ya se sec\xF3. No les va a manchar la caja.",i=>{let e=Ee(i,0,0,0,-.17,0,-.119),t=new Ot;t.moveTo(-.167,-.497),t.bezierCurveTo(-.577,-1.139,-1.305,-.489,-1.075,.178),t.bezierCurveTo(-.804,.885,.321,1.014,.971,.429),t.bezierCurveTo(1.546,-.042,1.021,-.87,.441,-.479),t.quadraticCurveTo(.032,-.233,-.167,-.497);let n=new ti;n.absellipse(-.49,-.25,.187,.145,0,pe,!0,-.473),t.holes.push(n),Ce(e,new Gi(t,{depth:.126,bevelEnabled:!0,bevelSize:.029,bevelThickness:.025,bevelSegments:1,curveSegments:10}),gt),[[-.865,-.058],[-.672,.293],[-.312,.519],[.113,.588],[.533,.48],[.87,.262],[.959,-.091],[.31,.079]].forEach(([r,o],a)=>{me(e,Fr[a],r,o,.172,.171,.127,.075,12).rotation.z=1.11*a,me(e,Fr[a],r+.085,o+.074,.192,.094,.076,.044),me(e,rt,r-.064,o+.05,.227,.037,.018,.008,6)})});Se(Ai,"Pinceles en tarro","\xBFSe pueden ir estos pinceles en el mismo tarro?","Van para un taller de acuarela. Ojal\xE1 no se doblen las puntas.",i=>{fe(i,"#ec8050",0,.574,0,.519,1.131,.551);for(let e of[.094,.222,.945,1.085])Pe(i,e>.9?rt:"#af573a",e,.519+e*.034,.027);fe(i,"#623b36",0,1.143,0,.507,.021);for(let e=0;e<7;e++){let t=(e-3)*.111,n=1.195+.171*N(2.137*e),s=e%3===1?.074:.051,r=Ee(i,t,.853,(e%2-.5)*.272,-t*1.13);fe(r,Fr[(2*e+1)%8],0,n/2,0,s,n,s*.86,10),fe(r,Gt,0,n-.049,0,s,.269,s*1.202,10),e%3===1?(f(r,ut,0,n+.207,0,.197,.268,.138,.05),f(r,Fr[e+1],0,n+.341,0,.205,.088,.148,.037)):Ge(r,e%2?ut:St,[[0,n+.073,0,s],[0,n+.181,0,s*1.441],[.04,n+.375,0,.003]],[0,0,1],9,3)}Yi(i,0,.576,.541,.254,rt,De)});Se(Ai,"Bastidor bordado","Termin\xE9 de bordar las flores y quiero enviarlas con el bastidor.","\xBFMe lo mandan tal cual? Me cost\xF3 dejar la tela bien estirada.",i=>{Ye(i,"#fff0cc",0,0,0,.869,.089,44),ke(i,ut,0,0,0,.913,.071,44),ke(i,gt,0,0,.051,.882,.035,44);for(let e of Ve)f(i,De,e*.126,.984,0,.105,.212,.143,.021);bt(i,Gt,[-.251,1.034,0],[.235,1.034,0],.039),bt(i,yt,[.204,1.034,0],[.293,1.034,0],.065);for(let[e,t,n,s]of[[-.367,.126,hn,.282],[.039,.411,W0,.271],[.389,.046,De,.249]]){Q(i,Sn,[[0,-.662,.058],[e*.5,-.154,.058],[e,t,.058]],.021,6),Yi(i,e,t,.079,s,n,St,7);for(let r of Ve)me(i,Us,e*.5+r*.091,-.287+.191*e,.078,.046,.113,.025,7).rotation.z=-r*.92}Jt(30,(e,t,n)=>Zt(i,"#cb7d4a",.769*e,.769*t,.05,.078,.021).rotation.z=-n)});Se(Ai,"Carretes de hilo","Me pidieron estos tres colores para arreglar unas cortinas.","\xBFMe ayudan a mandar los hilos? Les asegur\xE9 las puntas con cinta.",i=>{for(let[e,t,n,s,r]of[[-.486,.744,-.137,0,"#d03a6b"],[.503,.642,-.151,0,"#269689"],[.006,.4,.631,1.571,"#f5ae30"]]){let o=Ee(i,e,t,n,s);o.scale.y=t<.55?.889:t/.7,fe(o,r,0,0,0,.356,1.17);for(let a of Ve)fe(o,ut,0,a*.609,0,.441,.127),fe(o,gt,0,a*.662,0,.391,.051),fe(o,St,0,.689*a,0,.111,.011);for(let a=-4;a<=4;a++)fe(o,r,0,a*.116,0,.375,.089,.366,16);for(let a of[.241,-.421])fe(o,r,0,0,0,.392,.086,.39,16).rotation.z=a}});Se(Ai,"Ovillo de lana","Este ovillo es del color que les faltaba para terminar un chaleco.","Me sobr\xF3 lana del tejido y quiero enviarla para que la aprovechen.",i=>{let e=Ee(i,0,0,0,-.33,.177);me(e,"#ac385d",0,0,0,.808,.808,.808,22);for(let t=0;t<4;t++){let n=Ee(e,0,0,0,[.285,1.288,2.407,-.611][t],[0,.602,.189,-.583][t]);for(let s=-2;s<=2;s++){let r=s*.139,o=.809+.019*t;Pe(n,(s+t)%2?"#f67692":"#e15a80",r,Math.sqrt(o*o-r*r),.071,22)}}Q(i,"#e24470",[[.626,-.417,.491],[.8,-.838,.347],[1.21,-.88,.224],[1.365,-.837,.5],[1.137,-.891,.779]],.052,8,4);for(let t of Ve){let n=t*.413+.069;bt(i,gt,[.079*t,.169,-.193],[n,1.465,-.219],.038),me(i,"#b86637",n,1.482,-.219,.091)}});Se(Ai,"Telar de sobremesa","Quiero mandar este telar con el tejido a medio hacer.","Dej\xE9 las hebras puestas para que se pueda seguir tejiendo al tiro.",i=>{let e=Ee(i,0,0,0,0,0,-.124);for(let t of Ve){f(e,ut,.744*t,0,0,.141,2.216,.156,.04),f(e,gt,0,t*.946,.046,1.791,.221,.221,.046);for(let n of Ve)Ho(e,n*.741,t*.954,.154,.039)}for(let t=-7;t<8;t++){bt(e,rt,[.085*t,-1.076,.108],[.085*t,1.071,.108],.017,.017,6);for(let n of Ve)Ye(e,St,t*.085,.976*n,.168,.024,.04,8)}for(let t=0;t<14;t++){let n=-.786+.071*t,s=[Je,Lt,Lt,rt,De,hn,hn,"#a83439",hn,hn,De,rt,Lt,Je][t];bt(e,s,[-.657,n,.118],[.657,n,.118],.044,.044,7)}for(let t of[-.424,0,.424])tn(e,rt,t,-.319,.152,[[0,.194],[.181,0],[0,-.194],[-.181,0]],.022),Ye(e,Je,t,-.319,.176,.087,.011,4);f(e,gt,0,.438,.108,1.363,.102,.089,.043).rotation.z=-.131});Se(Ai,"Estuche de acuarelas","\xBFSe puede mandar esta cajita de acuarelas con el pincel adentro?","Traigo colores para un curso de pintura. Son acuarelas en pastilla.",i=>{let e=Ee(i,0,0,0,0,0,-.493);f(e,"#155786",0,0,0,2.128,1.364,.218,.104),f(e,ur,0,0,.082,2.029,1.241,.133,.063);for(let t=0;t<12;t++){let n=(t%6-2.5)*.313,s=.368-Math.floor(t/6)*.384;Ye(e,Gt,n,s,.153,.146,.048,16),Ye(e,Fr[t]||["#8b2340","#844835",Je,"#61c8e3"][t-8],n,s,.182,.128,.033,16)}f(e,"#c8d8e1",0,-.373,.149,1.864,.231,.053,.026),bt(e,gt,[-.845,-.368,.191],[.359,-.368,.191],.046,.052),bt(e,yt,[.313,-.369,.192],[.582,-.369,.192],.065,.065),Ge(e,St,[[.547,-.369,.192,.06],[.69,-.369,.192,.071],[.871,-.356,.192,.008]])});Se(Ai,"Timbre de goma","Tall\xE9 un timbre de flor para marcar unas bolsitas de papel.","\xBFMe pueden enviar este timbre? Ya lo limpi\xE9 para que no manche.",i=>{let e=Ee(i,0,0,0,.153,0,.431);f(e,ut,0,.304,0,1.558,.32,1.158,.078),f(e,Je,0,.141,0,1.424,.121,1.014,.058),f(e,"#db5658",0,.052,0,1.37,.096,.962,.046),G(e,"#be432c",[[.436,0],[.437,.416],[.576,.389],[.773,.211],[1.071,.209],[1.441,.412],[1.619,.344],[1.722,0]],28),Pe(e,De,.571,.379,.027),Pe(e,"#932d2a",1.456,.399,.028);let t=Ee(e,0,.001,0,0,0,I/2);Yi(t,0,0,0,.418,"#8d354d","#8d354d",7),f(e,rt,0,.31,.58,.441,.203,.044,.021),Yi(e,0,.312,.605,.084,"#822c4f",De,5)});Se(Ai,"Costurero con cajones","Este costurero va con botones en el primer caj\xF3n.","\xBFPodemos sujetar los cajones con cinta para que no se salgan los botones?",i=>{f(i,"#74452f",0,.736,0,1.946,1.399,.992,.083);for(let e of[.107,1.406])f(i,gt,0,e,0,2.113,.163,1.123,.058);for(let e=0;e<3;e++)for(let t of Ve){let n=.452*t,s=.39+.382*e;f(i,[Lt,"#42a99d","#e29548"][e],n,s,.501,.857,.344,.23,.046),Ye(i,St,n,s,.61,.112,.039),me(i,De,n,s,.665,.086,.086,.073)}Q(i,ut,[[-.423,1.476,0],[-.365,1.781,0],[.365,1.781,0],[.423,1.476,0]],.081,9,3);for(let e of Ve)f(i,De,e*.422,1.502,0,.252,.092,.252,.044)});Se(Ai,"Torneta de alfarer\xEDa","\xBFMe reciben esta torneta? La usaba para pintar piezas de greda.","Va la torneta con una vasija de muestra. \xBFPueden separarlas con cart\xF3n?",i=>{fe(i,Lt,0,.113,0,.826,.226,.751),Pe(i,Je,.047,.804,.038),fe(i,"#8aa5ad",0,.434,0,.209,.537,.291),fe(i,Je,0,.633,0,.456,.141,.528),fe(i,"#8b9eaa",0,.799,0,1.058,.214),fe(i,"#d0d7cf",0,.901,0,1.065,.056);for(let e of[.521,.746,.963])Pe(i,"#8a9c9f",.933,e,.016);Jt(16,(e,t,n)=>f(i,yt,e*1.056,.791,t*1.056,.052,.113,.027).rotation.y=n),G(i,"#bf6338",[[.922,0],[.933,.275],[1.057,.301],[1.281,.464],[1.535,.397],[1.644,.316],[1.694,.351],[1.747,.334],[1.747,.282],[1.649,.243],[1.352,.36],[1.09,0]],24);for(let[e,t]of[[1.201,.421],[1.27,.453],[1.345,.46]])Pe(i,"#e9985d",e,t,.031)});Se(Ai,"Tapiz de macram\xE9","Hice este tapiz de macram\xE9 para colgarlo en una entrada.","\xBFMe ayudan a envolver el tapiz sin enredar los flecos?",i=>{let e="#eecf99";bt(i,ut,[-1.032,1.58,0],[1.032,1.58,0],.071,.071,13),Q(i,gt,[[-.927,1.597,0],[0,2.204,0],[.927,1.597,0]],.031,6,1);for(let t=-5;t<=5;t++){let n=t*.147,s=.076*Math.abs(t),r=ke(i,rt,n,1.576,0,.084,.026,10);r.rotation.y=I/2;for(let o of Ve)Q(i,e,[[n,1.576,.081*o],[n+o*.034,1.213,0],[n+o*.034,.649,0],[n+o*.034,s,0]],.027,6,1);for(let o=0;o<4;o++)me(i,[gt,Lt,"#3aafa1",ut][o],n,s+.435+.157*o,.036,.093,.106,.074,8);bt(i,e,[n,s+.098,0],[n,s-.158,0],.037,.071,8),fe(i,"#cc653c",n,s+.119,0,.056,.075,.056,9)}});var Wo=[],q0=[];function fr(i){return(e,t,n,s)=>{Wo.push({nombre:e,categoria:i,frases:[t,n]}),q0.push(s)}}function X0(i){let e=ye(null,Wo[i].nombre);return q0[i](e),e}var ce=2106178,ie=16773835,it=16776433,Te=15748160,Oe=16758313,Tt=892822,Jn=9170892,zt=16745132,Pn=7487931,fn=1925307,dr=6014701,qt=1202019,Bt=11424301,ot=15644269,In=11978455,ee=[-1,1];function Z(i,e=0,t=0,n=0,s=0,r=0,o=0){let a=ye(i,"",e,t,n);return a.rotation.set(o,r,s),a}function nt(i,e,t,n,s,r,o,a=r,c=20){return Ce(i,new os(a,r,o,c),e,t,n,s)}function Ne(i,e,t,n,s,r,o=.025,a=20){let c=nt(i,e,t,n,s,r,o,r,a);return c.rotation.x=I/2,c}function Ln(i,e,t,n,s,r,o,a=24){let c=ke(i,e,t,n,s,r,o,a);return c.rotation.x=I/2,c}function Wt(i,e,t,n,s,r=s,o=10){let a=ve(...t),c=ve(...n),l=c.clone().sub(a),u=nt(i,e,...a.lerp(c,.5).toArray(),s,l.length(),r,o);return u.quaternion.setFromUnitVectors(ve(0,1,0),l.normalize()),u}function be(i,e,t,n,s,r,o,a=0,c=.012){let l=f(i,e,t,n,s,r,o,c);return l.rotation.z=a,l}function wt(i,e,t,n,s,r,o=.015,a=0){let c=new Ot(r.map(([u,h])=>new xe(u,h))),l=new Gi(c,{depth:o,bevelEnabled:a>0,bevelThickness:a,bevelSize:a,bevelSegments:1});return Ce(i,l.translate(0,0,-o/2),e,t,n,s)}function Et(i,e,t,n,s,r,o=5,a=.48){return wt(i,e,t,n,s,Array.from({length:2*o},(c,l)=>{let u=I*l/o,h=l%2?r*a:r;return[T(u)*h,N(u)*h]}),r*.15)}function Go(i,e,t,n,s,r){return wt(i,e,t,n,s,[[-1,.32],[-.88,.69],[-.56,.83],[-.28,.79],[0,.52],[.28,.79],[.56,.83],[.88,.69],[1,.32],[.94,.03],[.73,-.25],[0,-.91],[-.73,-.25],[-.94,.03]].map(([o,a])=>[r*o,r*a]),.12*r,.06*r)}function zr(i,e,t,n,s,r,o=Oe){for(let a=0;a<6;a++){let c=a*I/3;M(i,e,t+T(c)*r*.57,n+N(c)*r*.57,s,r*.31,r*.47,r*.17,8).rotation.z=-c}M(i,o,t,n,s+r*.12,r*.37,r*.37,r*.19,10)}function Ni(i,e,t,n,s,r=ce){for(let o of ee)M(i,r,e*o,t,n,s,s*1.13,s*.7,10),M(i,it,e*o-s*.2,t+s*.32,n+s*.61,s*.3,s*.3,s*.16,8)}function hs(i,e,t,n,s,r=ce){Q(i,r,[[e-s,t,n],[e-s*.56,t-s*.51,n],[e,t-s*.66,n],[e+s*.56,t-s*.51,n],[e+s,t,n]],s*.17,6)}function Tn(i,e,t,n,s,r,o=3,a=.022){for(let c=0;c<o;c++)be(i,e,t,n-c*a*1.85,s,r*(c===o-1?.63:1),a)}var Fi=fr("Libros y revistas");function Ds(i,e,t=1.03,n=1.4,s=.19,r=ie){f(i,r,-.011,0,0,t-.047,n-.05,s-.04,.012);for(let c of ee)f(i,e,0,0,c*(s-.021)/2,t,n,.028,.012);f(i,e,-t/2+.027,0,0,.081,n,s+.012,.034);for(let c of ee)f(i,14993304,t/2-.035,0,c*s*.19,.004,n-.082,.005);let o=Z(i,0,0,-s/2-.011,0,I),a=e===dr||e===16765261?ce:ie;Tn(o,a,0,n*.227,0,t*.623,5,.023),Ne(o,a,0,n*.33,0,.073,.014,14),Et(o,e,0,n*.33,.013,.051,4),be(o,it,t*.223,-n*.333,0,.289,.126);for(let c=0;c<11;c++)be(o,ce,t*.223+.022*(c-5),-n*.333,.009,c%3?.009:.017,.084);return Z(i,.022,0,s/2+.011)}Fi("Pila de libros","Termin\xE9 los tres y ya me los est\xE1n pidiendo de vuelta. \xBFLos mandamos juntos?","Van en orden de lectura. El amarillo de arriba se lee primero.",i=>{let t=R0(i).children[2],n=Z(t,0,.0302,0,0,0,-I/2);Ne(n,Te,-.079,0,0,.054,.001),Et(n,ie,-.079,0,.001,.035,4);for(let[s,r]of[.102,.116,.074].entries())be(n,qt,.054,.029-.021*s,.001,r,.011,0,.001);be(n,qt,.054,-.041,.001,.067,.005,0,.001)});Fi("Manga del gato lunar","En Para el que lee por fin encontr\xE9 el tomo que faltaba. Va de regalo.","Este manga se abre por el otro lado. Ojo con doblar la sobrecubierta.",i=>{let e=Ds(i,2238793,.97,1.44,.215,it);Ne(e,zt,.035,.011,.005,.392);for(let n of ee)wt(e,ce,0,0,.022,[[n*.032,.111],[n*.291,.295],[n*.262,-.04]]);M(e,ce,0,-.053,.034,.286,.226,.032,20);for(let n of ee){M(e,Oe,n*.106,-.02,.066,.061,.078,.012),M(e,ce,n*.106,-.021,.076,.026,.059,.009);for(let s=0;s<2;s++)be(e,it,.286*n,-.088-s*.042,.062,.17,.011,n*(.06-.23*s));Et(e,ie,n*.329,.28,.025,.055,4)}wt(e,zt,0,-.096,.068,[[-.033,0],[.033,0],[0,-.028]]);let t=Z(e,0,-.4,.037,.104);be(t,Te,-.006,0,0,.859,.191);for(let n=0;n<5;n++)be(t,ie,(n-2)*.133,0,.01,.081,.119,-.22);for(let n=0;n<2;n++)ke(e,it,.308,.508+.057*n,.013,.032,.01,12);Tn(e,it,-.112,.561,.017,.489,2,.039),Tn(e,zt,.005,-.593,.018,.383,2,.022)});Fi("Revista de crucigramas","\xBFMe puede mandar los crucigramas con el l\xE1piz? Los compr\xE9 en Para el que lee.","Resolv\xED una sola pista en el bus. El resto del cuadernillo va en blanco.",i=>{let e=Ds(i,16765261,1.1,1.44,.085);be(e,Te,0,.521,0,.944,.231),Tn(e,it,0,.567,.015,.743,2,.051),be(e,it,0,-.096,.005,.941,.943);for(let n=-4;n<=4;n++)be(e,ce,n*.108,-.096,.021,.009,.87),be(e,ce,0,-.096+n*.108,.022,.87,.009);for(let[n,s]of[[-3,3],[-2,3],[2,3],[-1,2],[1,2],[3,2],[-3,1],[0,1],[-1,-1],[-2,-2],[2,-2],[-2,0],[1,0],[2,0],[0,-3]])be(e,ce,(n+(n<0?-.5:.5))*.108,-.096+(s+.5)*.108,.024,.108,.108);let t=Z(e,.284,-.083,.074,-.294);nt(t,Tt,0,0,0,.052,1.07,.052,6),nt(t,ot,0,-.594,0,.008,.125,.052,6),nt(t,ce,0,-.658,0,0,.063,.024,6),nt(t,In,0,.542,0,.056,.107),nt(t,zt,0,.633,0,.051,.08)});Fi("Revista de surf","En la p\xE1gina diez sale una foto de Pichilemu que saqu\xE9 yo. \xBFMe la env\xEDa?","Consegu\xED la revista del campeonato. M\xE1ndemela sin enrollar, porfa.",i=>{let e=Ds(i,dr,1.1,1.44,.077);Ne(e,Oe,-.171,.082,.004,.256),wt(e,fn,0,0,.029,[[-.492,-.667],[.49,-.667],[.49,.23],[.32,.334],[.111,.314],[-.077,.188],[.082,.185],[.163,.04],[.069,-.123],[-.187,-.19],[-.492,-.082]]),Q(e,it,[[-.49,-.094,.045],[-.214,-.194,.045],[.071,-.13,.045],[.164,.02,.045],[.087,.161,.045],[-.059,.191,.045]],.031),M(e,Te,-.114,-.192,.081,.078,.432,.023).rotation.z=-.7,be(e,ie,-.114,-.192,.106,.013,.668,-.7);for(let t=0;t<5;t++)be(e,it,(t-2)*.18,.495,.024,.138,.19,-.2);Tn(e,Jn,.21,-.466,.051,.365,2,.041),be(e,it,-.333,-.556,.05,.209,.093);for(let t=0;t<9;t++)be(e,ce,-.419+.02*t,-.556,.064,t%3?.009:.015,.074)});Fi("Cuento desplegable","El castillo se levanta al abrir el cuento. \xBFLo cierra antes de embalarlo?","Este libro trae un reino entero de papel. \xBFLo puede poner arriba de todo?",i=>{for(let e of ee){let t=Z(i,.41*e,0,0,.083*e);f(t,Pn,0,0,0,.84,.059,1.03,.016),f(t,ie,0,.061,.014,.794,.092,.976,.02),f(t,10017391,0,.113,-.088,.771,.022,.706);for(let n=0;n<2;n++)f(t,ce,0,.114,.363+.038*n,.46-n*.12,.009,.012)}for(let[e,t,n]of[[-.37,.51,.044],[.37,.51,.044],[0,.711,-.122]])nt(i,16764032,e,t/2+.091,n,.126,t,.126,8),nt(i,Te,e,t+.236,n,.177,.29,0,8),f(i,ce,e,t+.003,n+.124,.056,.102,.018,.007);f(i,16557906,0,.284,.106,.616,.348,.075);for(let e=0;e<5;e++)f(i,ot,(e-2)*.122,.475,.106,.064,.082,.081);f(i,Bt,0,.209,.152,.209,.192,.02),Ne(i,Bt,0,.301,.152,.105,.02),Wt(i,ce,[0,1.015,-.122],[0,1.228,-.122],.012),wt(i,Oe,0,1.214,-.122,[[0,0],[.246,-.064],[0,-.127]]);for(let e of ee)for(let[t,n,s]of[[.65,-.243,.327],[.591,.136,.271]])nt(i,qt,e*t,s/2+.163,n,.105,s,0,8)});Fi("Gu\xEDa de aves de Chile","Sali\xF3 la nueva gu\xEDa con el siete colores en la portada. Se la quiero mandar hoy.","Dej\xE9 anotado d\xF3nde vimos cada ave. \xBFPuede enviar el libro tal cual est\xE1?",i=>{let e=Ds(i,qt,1.06,1.39,.239);Ne(e,ie,0,-.031,0,.418),be(e,Bt,-.012,-.242,.031,.828,.032,.176),be(e,fn,-.152,-.072,.041,.464,.107,.58),M(e,Oe,.011,-.009,.062,.226,.162,.026,18).rotation.z=.331,M(e,Tt,-.056,.008,.098,.167,.094,.02).rotation.z=.433,Ne(e,ce,.139,.126,.076,.133),wt(e,Te,.143,.215,.101,[[-.113,-.035],[-.066,.074],[.048,.065],[.099,.009]]),Ne(e,it,.176,.145,.097,.038),Ne(e,ce,.179,.145,.119,.021),wt(e,ce,.261,.116,.072,[[0,-.03],[0,.036],[.112,.007]]);for(let t of ee)be(e,ce,.021+t*.054,-.179,.069,.019,.114,-.2);Tn(e,ie,0,.55,.011,.677,2,.043),Tn(e,Jn,0,-.521,.014,.464,2,.026);for(let t=0;t<3;t++)be(i,Oe,.54,.24-.18*t,0,.096,.127,0,.052)});Fi("Recetario de pan amasado","Van las recetas de la familia pasadas en limpio. Hasta la de las dobladitas.","\xBFMe manda el recetario anillado? Tiene harina entre las hojas, eso s\xED.",i=>{let e=Ds(i,Te,1.18,1.26,.161);for(let t=0;t<7;t++)ke(i,ce,-.592,.494-.164*t,0,.115,.023,14).rotation.x=I/2;be(e,ie,.031,.004,.004,.819,1.064);for(let t of ee)for(let n=0;n<2;n++)be(e,Te,.031,(.456-.047*n)*t,.015,.653,.023);Ne(e,16761453,.032,-.076,.022,.275),M(e,Bt,.032,-.078,.044,.304,.178,.028,20).rotation.z=.48;for(let t=-1;t<=1;t++)be(e,ot,.035+.094*t,-.066+.053*t,.074,.042,.178,.84);Tn(e,Bt,.031,.322,.031,.511,2,.043)});Fi("Diario con candado","El diario va cerrado y la llave ya la mand\xE9 por otro lado.","Este cuaderno tiene candado de verdad. \xBFSe puede ir en un sobre acolchado?",i=>{let e=Ds(i,11827691,.994,1.32,.235);f(i,zt,.466,0,.003,.154,.251,.278,.039),be(e,8141978,.382,0,.051,.239,.218),Go(e,zt,-.091,.033,.014,.272),Go(e,ie,-.091,.033,.055,.162),Et(e,it,.274,.368,.017,.088,4),Et(e,it,-.295,-.356,.021,.085,4),ke(e,ce,.333,.073,.121,.094,.025,18),f(e,Oe,.333,-.053,.129,.275,.227,.117,.032),Ne(e,ce,.333,-.024,.191,.044),be(e,ce,.333,-.079,.194,.043,.077),be(e,zt,-.246,-.68,-.133,.103,.304,0,.013)});Fi("\xC1lbum de l\xE1minas","Va el \xE1lbum completo. Me cost\xF3 un mont\xF3n dar con la \xFAltima l\xE1mina brillante.","\xBFLe puede poner una bolsita a las l\xE1minas repetidas? Van junto con el \xE1lbum.",i=>{let e=Ds(i,1679206,1.12,1.397,.128);for(let n of ee)for(let s=-1;s<=1;s++){let r=Z(e,n*.236,s*.375-.077,.029,0);be(r,ie,0,0,0,.398,.325),be(r,[fn,Oe,Te,Pn,Tt,ce][(n===1?3:0)+s+1],0,.014,.014,.348,.247),M(r,[Bt,ot,16230002][s+1],0,.027,.041,.071,.084,.016,10),M(r,s<0?ce:7613739,.008,.089,.048,.075,.031,.021,10),M(r,it,0,-.078,.04,.12,.039,.013,10),be(r,ce,0,-.136,.019,.172,.015)}Tn(e,it,0,.583,.016,.739,2,.044);let t=Z(e,.221,-.253,.103,-.284);be(t,Oe,0,0,0,.408,.513),be(t,ce,0,0,.014,.363,.462),Et(t,Oe,0,.041,.036,.162),be(t,it,0,-.151,.036,.189,.029)});Fi("Mapa de senderos","Marqu\xE9 en el mapa la ruta que hicimos en el sur. Va doblado por los pliegues.","En Para el que lee ten\xEDan justo este mapa de la cordillera. \xBFMe lo despacha?",i=>{for(let e=0;e<4;e++){let t=Z(i,(e-1.5)*.407,0,0,0,e%2?.456:-.456,-.12);f(t,ie,0,0,0,.455,1.218,.027,.011),be(t,11655568,0,0,.017,.447,1.117),wt(t,dr,0,.3-.169*e,.029,[[-.223,.156],[.223,-.013],[.223,-.156],[-.223,.013]]);let n=[-.31,-.262,-.363,.163][e];for(let s=0;s<2;s++){let r=-.091+.171*s;wt(t,qt,r,n,.047,[[-.119,0],[0,.244],[.121,0]]),wt(t,it,r,n,.059,[[-.053,.139],[0,.244],[.052,.139]])}e===2&&(Ne(t,Te,.028,.16,.078,.13),wt(t,Te,.028,.144,.078,[[-.12,-.031],[0,-.236],[.12,-.031]]),Ne(t,ie,.028,.165,.099,.064)),Tn(t,ce,0,-.443,.04,.226,2,.018)}});var Zi=fr("Regalos");function Md(i,e,t=0){i.updateMatrixWorld(),i.traverse(n=>{if(!n.isMesh)return;let s=n.geometry.applyMatrix4(n.matrixWorld),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=r.getZ(o),u=a/e,h=e+l+c*t;r.setXYZ(o,h*T(u),c,h*N(u))}s.computeVertexNormals(),s.applyMatrix4(n.matrixWorld.clone().invert())})}function hr(i,e,t,n,s,r){for(let o of ee)ke(i,r,e,t+o*s*.85,n,s*(1-.052*o),s*.365,16)}Zi("Bebida de naranja","Traje esta lata del Ocho de enfrente. \xBFPuede ir con el resto del pedido?","Es la bebida de naranja que ya casi no se ve. Quiero mandarla sin abollones.",i=>{G(i,In,[[-.711,.002],[-.711,.324],[-.688,.355],[-.604,.391],[.581,.391],[.651,.343],[.69,.341],[.69,0]],28,1),nt(i,16740388,0,0,0,.397,1.191,.397,32);for(let n of ee)Ln(i,15264751,0,.689*n,0,.337,.023,30);nt(i,In,0,.684,0,.314,.022),M(i,7438490,0,.694,.121,.104,.008,.103);let e=Ln(i,it,0,.712,-.076,.08,.026,18);e.scale.y=1.54;let t=Z(i);hr(t,0,.073,.027,.147,ie);for(let n of ee){M(t,Jn,n*.125,.41,.027,.111,.056,.022,10).rotation.z=n*.51;for(let s=0;s<3;s++)Ne(t,ie,n*(.317+s%2*.07),-.19+s*.213,.026,.039-s*.007,.018,10)}for(let n=0;n<2;n++)Ce(t,new Li(n?.28:.452,.041,.012,10,1,1),ie,0,-.362-n*.076,.016);Md(t,.397)});Zi("Jugo de manzana","\xBFMe despacha este juguito del Ocho? La bombilla viene pegada al costado.","Va una cajita de jugo de manzana de regalo. Revise que no se aplaste, porfa.",i=>{f(i,9688394,0,-.154,0,.855,1.053,.723,.039);let e=Z(i,0,-.141,-.37,0,I);be(e,ie,0,0,0,.57,.664),Tn(e,qt,0,.23,.009,.401,4,.027),hr(e,0,-.128,.014,.077,qt);let t=wt(i,ie,0,.356,0,[[-.362,0],[.362,0],[.035,.267],[-.035,.267]],.84,.012);t.rotation.y=I/2,f(i,qt,0,.648,0,.852,.136,.072,.019),be(i,qt,0,-.152,.364,.717,.837);for(let n of ee)M(i,Te,.088*n,-.193,.389,.159,.208,.033).rotation.z=-.14*n;be(i,Bt,.005,.028,.403,.041,.178,-.252),M(i,Jn,.136,.075,.393,.11,.054,.03).rotation.z=.47,M(i,ie,-.133,-.111,.422,.026,.053,.017,10).rotation.z=-.52,Tn(i,it,0,-.467,.394,.406,2,.023),hr(i,-.251,.134,.389,.047,ie),f(i,ie,.429,-.145,.027,.041,.842,.169,.018),Q(i,it,[[.461,-.527,-.016],[.461,.196,-.016],[.461,.242,.064],[.461,-.071,.064]],.029)});Zi("T\xE9 con perlas de tapioca","La tapa viene sellada de f\xE1brica. Es el t\xE9 con perlas que venden en Ocho.","Ped\xED el t\xE9 de taro sin hielo para el viaje. \xBFPuede salir en el pr\xF3ximo reparto?",i=>{nt(i,13475818,0,-.113,0,.33,1.05,.453,28),Ln(i,16767727,0,-.609,0,.334,.025);for(let n=0;n<18;n++){let s=-.522+.059*(n%3)+.025*N(n*5),r=n*pe/18,o=.342+.107*(s+.51);M(i,5254476,o*T(r),s,o*N(r),.057,.062,.052,9)}nt(i,16176123,0,.372,0,.453,.1,.463),M(i,16773843,0,.383,0,.443,.275,.443,20);for(let n=0;n<12;n++)M(i,it,.339*T(pe*n/12),.498,.339*N(pe*n/12),.108,.091,.108,9);Ln(i,Pn,0,.418,0,.479,.038);let e=Z(i,.083,.726,0,-.264);nt(e,Te,0,0,0,.076,.692),nt(e,ce,0,.347,0,.055,.006);for(let n=0;n<2;n++)nt(e,ie,0,.16+.091*n,0,.078,.048);let t=Z(i,0,-.035,.389,0,0,.112);Ne(t,Pn,0,0,.007,.237,.076),hr(t,0,.005,.047,.082,ie)});Zi("Helado de chocolate","Al frente, en Ocho, vend\xEDan este helado con almendras. \xBFHacen env\xEDos en fr\xEDo?","Es un helado de palito para regalar. Ojal\xE1 llegue antes de que quede puro palo.",i=>{f(i,ot,0,-.612,0,.159,.777,.097,.043),f(i,ie,0,.164,0,.765,1.205,.37,.161),f(i,7222312,0,.346,0,.792,.891,.397,.173);for(let e of ee)for(let t=-2;t<=2;t++){let n=.214+.113*N(t*2.64);f(i,7222312,.139*t,.049-n*.26,.128*e,.14,n+.182,.132,.059)}for(let e=0;e<13;e++){let t=.237*T(e*2.45),n=.063+e*.048;M(i,e%2?ot:14259545,t,n,.191,.034,.068,.029,8).rotation.z=e*1.91}be(i,Bt,0,-.803,.054,.053,.018)});Zi("Cucurucho de frutilla","\xBFAlcanzo a mandar un helado del Ocho en el reparto de ahora?","Es para celebrar. Eleg\xED el cono de frutilla porque viene con una cereza.",i=>{nt(i,14388547,0,-.338,0,.046,.961,.377,20);for(let e=0;e<10;e++)for(let t of ee){let n=Array.from({length:10},(s,r)=>{let o=r/9,a=pe*e/10+o*t*1.67,c=.081+o*.283;return[c*T(a),-.716+o*.827,c*N(a)]});Q(i,ot,n,.012,5,1)}Ln(i,ot,0,.144,0,.359,.035),M(i,zt,0,.342,0,.441,.376,.441,20);for(let e=0;e<10;e++)M(i,zt,.338*T(e*pe/10),.213,.338*N(e*pe/10),.113,.116,.113,10);for(let e=0;e<14;e++){let t=e*2.4,n=.29+e%4*.237,s=Z(i,.437*N(n)*T(t),.34+.376*T(n),.437*N(n)*N(t),e*2.78,t,-n);f(s,[ie,Tt,Te,Pn][e%4],0,0,0,.088,.022,.032,.01)}M(i,Te,.025,.757,0,.122,.114,.122),Q(i,qt,[[.018,.829,.006],[.063,.944,.01],[.154,1,.015]],.018)});Zi("Helado familiar","Traigo un pote de helado de l\xFAcuma. \xBFTienen caja t\xE9rmica para el env\xEDo?","En Ocho encontr\xE9 el formato familiar. Con que llegue para el postre me basta.",i=>{G(i,16759360,[[-.391,0],[-.391,.526,.426],[-.353,.554,.452],[.338,.675,.54],[.339,.004]],32,1,.65),G(i,8271171,[[.249,.67,.541],[.259,.721,.578],[.389,.723,.578],[.421,.673,.543],[.423,0]],32,1,.65),f(i,ie,0,.425,0,.871,.018,.618,.009);let e=Z(i,0,.443,0,0,0,-I/2);hr(e,0,.012,0,.092,Bt);let t=Z(i,0,-.022,.5,0,0,.138);M(t,8271171,0,0,.011,.444,.235,.054,20),hr(t,-.163,.002,.064,.078,ie),Tn(t,ie,.124,.04,.068,.27,2,.045);for(let n of ee)M(i,qt,n*.478,.121,.456,.091,.047,.023,10).rotation.z=.61*n});Zi("Spinner de tres puntas","Compr\xE9 este spinner en Dopamine Maxxing. \xBFMe lo envuelve para regalo?","El rodamiento gira como un minuto entero. Va con los tres contrapesos puestos.",i=>{for(let e=0;e<3;e++){let t=Z(i,0,0,0,e*pe/3);f(t,Pn,0,.24,0,.427,.475,.171,.084),Ne(t,Pn,0,.525,0,.301,.174,28);for(let n of ee)Ne(t,ce,0,.525,.084*n,.224,.045),ke(t,In,0,.525,.106*n,.185,.027,19),Ne(t,Jn,0,.525,.11*n,.122,.024),Ne(t,Tt,0,.525,.122*n,.073,.016)}Ne(i,Pn,0,0,0,.326,.181);for(let e of ee)Ne(i,ce,0,0,.094*e,.248,.048),Ne(i,Oe,0,0,.13*e,.206,.057),Et(i,ie,0,0,.166*e,.129,4)});Zi("Squishy de nube","\xBFMe manda la nubecita de Dopamine Maxxing? La apret\xE9 todo el camino hasta ac\xE1.","El squishy se infla de nuevo en un ratito. Puede ir en una cajita chica.",i=>{for(let e=0;e<4;e++){let t=ke(i,[15423876,Oe,Jn,5746412][e],0,.162,-.058,.572-e*.099,.061,19,I);t.scale.y=1.03}f(i,16772862,0,-.126,0,1.304,.565,.561,.254);for(let e of ee)M(i,it,e*.515,-.096,.026,.299,.297,.307,15),M(i,it,e*.262,.048,.051,.313,.34,.313,15),M(i,zt,e*.337,-.136,.34,.094,.049,.031,12);M(i,it,0,-.11,.098,.504,.328,.312,19),Ni(i,.185,-.056,.388,.049),hs(i,0,-.109,.413,.074),Et(i,Oe,-.582,.122,.315,.135)});Zi("Teclado fidget","Son puras teclas para hacer clic. Me lo recomendaron en Dopamine Maxxing.","\xBFSe puede enviar este llavero de teclas? No lleva pilas ni cables.",i=>{let e=Z(i,0,0,0,-.125,0,-.352);f(e,Pn,0,0,0,1.406,.906,.297,.109),f(e,ce,0,0,.127,1.287,.799,.122,.059);for(let t=0;t<6;t++){let n=Z(e,(t%3-1)*.409,(t<3?.5:-.5)*.39,.191),s=Z(n,0,0,0,0,0,I/2);if(G(s,[zt,Oe,Jn,dr,11965167,ie][t],[[0,.18],[.116,.154],[.133,.139],[.136,.001]],16,1,.34),t===0)Go(n,ie,0,0,.14,.09);else if(t===4)Et(n,it,0,0,.141,.094,4);else{let r=Z(n,0,0,.148,[-1,0,-1,1,0,2][t]*I/2);for(let o of ee)be(r,ce,o*.041,.015,.001,.038,.13,o*.772)}}ke(e,In,.72,.236,0,.102,.028,15).rotation.x=I/2,ke(e,In,.923,.308,.017,.187,.031,23)});var En=fr("Calzado y ropa");function Br(i,e,t=.334){return ee.map(n=>Z(i,n*t,0,n*.102,0,e+n*.106))}function us(i,e,t,n,s=.268,r=.61,o=0){return G(i,e,[[t,.003,.003,o],[t,s*.92,r*.965,o],[t+.024,s,r,o],[t+n-.019,s,r,o],[t+n,s*.953,r*.976,o],[t+n,.003,.003,o]],20,1,.766)}function j0(i,e,t,n,s,r,o,a=.168){for(let c=0;c<t;c++){let l=n+c*o,u=s-c*r;Q(i,e,[[-a,l-.078,u],[-a*.61,l-.009,u],[0,l+.013,u],[a*.63,l-.015,u],[a,l-.075,u]],.019,7,2);for(let h of ee)M(i,ce,h*a,l-.076,u,.031,.031,.028,8)}}En("Zapatillas de lona","Me quedaron chicas estas zapatillas. \xBFLas puedo mandar de vuelta en la misma caja?","Son las zapatillas del baile del s\xE1bado. Ojal\xE1 lleguen antes del ensayo.",i=>{for(let e of Br(i,-.759)){us(e,ie,-.149,.153),G(e,ce,[[-.091,.269,.614],[-.062,.269,.614]],20,1,.76),G(e,Te,[[-.019,.247,.579],[.089,.244,.568],[.171,.22,.481,-.063],[.301,.222,.351,-.209],[.407,.215,.276,-.265],[.435,.171,.218,-.272],[.382,.156,.181,-.272]],20,2,.761),M(e,ce,0,.391,-.269,.174,.029,.218),M(e,ie,0,.067,.431,.233,.122,.176,16),f(e,Te,0,.273,.056,.304,.372,.083,.039).rotation.x=-.642,j0(e,it,4,.208,.289,.081,.054);for(let t of ee){let n=Z(e,t*.225,.217,-.277,0,t*I/2);Ne(n,ie,0,0,0,.108,.025),Et(n,fn,0,0,.019,.079)}}});En("Botas de agua","Dicen que all\xE1 llueve a c\xE1ntaros. Quiero mandar estas botas de agua hoy.","A las botas amarillas ya les saqu\xE9 todo el barro. \xBFMe las recibe as\xED?",i=>{for(let e of Br(i,-.723,.36)){us(e,qt,-.111,.128);for(let t=0;t<6;t++)f(e,ce,0,-.123,(t-2.5)*.181,.432-.042*Rt(t-2.5),.053,.117,.016);G(e,Oe,[[0,.247,.568],[.137,.248,.557],[.218,.237,.473,-.075],[.314,.234,.324,-.217],[.469,.229,.284,-.248],[.811,.264,.314,-.221],[1.036,.287,.322,-.21],[1.052,.238,.281,-.21],[.983,.224,.277,-.21]],20,2,.826),M(e,6765356,0,.996,-.21,.248,.032,.297);for(let t of[.856,.928,1.03]){let n=.276+(t-.847)*.122;G(e,t>1?qt:ie,[[t-.027,n,.325,-.216],[t+.021,n+.007,.333,-.216]],20,1,.826)}for(let t of ee){let n=Z(e,t*.247,.635,-.203,0,t*I/2);zr(n,it,0,0,.005,.123,Te)}}});En("Chalas de playa","Estas chalas quedaron en la caba\xF1a. \xBFMe ayuda a devolverlas por encomienda?","Creo que ya les saqu\xE9 toda la arena a las chalas. Van las dos en esa bolsa.",i=>{for(let e of Br(Z(i,0,0,0,0,0,.58),-.22,.344)){us(e,1265275,-.096,.112,.294),us(e,Jn,-.043,.092,.298);for(let t=0;t<4;t++){let n=-.441+t*.138;f(e,Tt,0,.051,n,.337+t*.034,.015,.039,.006).rotation.y=-.171}for(let t of ee)Q(e,Te,[[t*.257,.014,-.113],[t*.235,.133,.014],[t*.119,.183,.217],[0,.145,.317],[0,.045,.321]],.045,9);zr(Z(e,0,.22,.249,0,0,-1.034),ie,0,0,0,.109,Oe)}});En("Pantuflas de conejo","Tej\xED estas pantuflas para un cumplea\xF1os. \xBFSe puede mandar el par en una bolsita?","Les rellen\xE9 las orejas con algod\xF3n para que no se doblen en el viaje.",i=>{for(let e of Br(i,.038,.352)){us(e,14117020,-.128,.143,.298),M(e,zt,0,.067,-.051,.306,.138,.539,16),M(e,10041707,0,.16,-.274,.186,.058,.268),M(e,16761815,0,.189,.274,.311,.257,.364,18);for(let t of ee){let n=Z(e,t*.105,.462,.213,-t*.16,.009,-.39);M(n,16761815,0,0,0,.081,.236,.082),M(n,zt,0,.031,.056,.049,.148,.035,10)}Ni(e,.103,.266,.596,.027),M(e,Te,0,.224,.641,.046,.034,.02,9);for(let t of ee)hs(e,t*.036,.185,.637,.036)}});En("Botines de cuero","Les cambi\xE9 la suela a los botines. Ahora falta puro mandarlos de vuelta.","Van dos botines caf\xE9. Les puse papel adentro para que conserven la forma.",i=>{for(let e of Br(i,-.882,.319)){f(e,ce,0,-.164,-.346,.41,.181,.386,.041),us(e,4793649,-.129,.136),us(e,ot,-.034,.062,.261),G(e,Bt,[[.014,.246,.581],[.111,.241,.583],[.184,.239,.465,-.093],[.271,.224,.34,-.182],[.399,.204,.284,-.234],[.613,.216,.241,-.273],[.65,.168,.189,-.277],[.618,.154,.183,-.277]],20,2,.72),M(e,5188652,0,.615,-.268,.17,.025,.197),f(e,6960944,0,.648,-.499,.089,.194,.046,.022);for(let t of ee){let n=Z(e,t*.197,.388,-.267,.012,t*I/2);f(n,6304818,0,.021,0,.238,.407,.037,.018);for(let s=0;s<5;s++)be(n,4597047,(s-2)*.039,.016,.02,.012,.341);Q(n,ot,[[-.139,.215,0],[-.126,-.163,.01],[0,-.191,.019],[.126,-.166,.01],[.132,.21,0]],.009,5)}Q(e,6829357,[[-.211,.106,.347],[-.149,.178,.337],[0,.198,.314],[.149,.176,.337],[.21,.11,.345]],.012)}});En("Gorro con pomp\xF3n","Me sobr\xF3 lana y le hice un pomp\xF3n grandote al gorro. \xBFLo mandamos hoy?","Ya empez\xF3 a helar en el sur. Quiero hacer llegar este gorrito luego.",i=>{G(i,13780822,[[-.512,.002],[-.5,.56,.492],[-.313,.584,.519],[.015,.552,.51],[.253,.463,.43],[.407,.294,.266],[.49,.001]],28,2);for(let e=0;e<18;e++){let t=e*pe/18;Q(i,15751766,[[.573*T(t),-.263,.515*N(t)],[.551*T(t),.019,.507*N(t)],[.451*T(t),.253,.421*N(t)],[.275*T(t),.414,.25*N(t)],[0,.477,0]],.019,6)}G(i,10101831,[[-.494,.532,.443],[-.526,.587,.519],[-.481,.624,.565],[-.232,.634,.565],[-.203,.543,.469]],28,2);for(let e of[-.445,-.266])G(i,ie,[[e-.017,.632,.568],[e+.018,.635,.569]],28,1);f(i,ot,0,-.351,.565,.208,.191,.036,.016),Et(i,8530234,0,-.351,.591,.073,4),M(i,ie,0,.571,0,.217,.233,.217,13);for(let e=0;e<9;e++){let t=2.4*e,n=(e-4)*.045,s=Yn(.031-n*n*.85);M(i,it,s*T(t),.561+n,s*N(t),.093,.099,.093,9)}});En("Jockey bordado","Pill\xE9 el jockey perdido en el auto. \xBFHay alguna caja que le cuide la visera?","Le bord\xE9 una estrella al jockey. Va de regalo para el paseo del curso.",i=>{G(i,fn,[[-.264,.579,.588],[-.108,.593,.604],[.147,.547,.57],[.328,.441,.427],[.462,.276,.24],[.508,0]],28,2),M(i,ce,0,-.259,0,.58,.043,.586,21),M(i,Te,0,-.224,.68,.517,.061,.427,22).rotation.x=.1,M(i,Te,0,.495,0,.091,.061,.092);for(let t=0;t<6;t++){let n=pe*(t+.5)/6;Q(i,5016550,[[.585*T(n),-.214,.59*N(n)],[.564*T(n),.101,.584*N(n)],[.437*T(n),.34,.419*N(n)],[.238*T(n),.471,.202*N(n)],[0,.506,0]],.009,5);let s=Z(i,.475*T(n+.525),.286,.472*N(n+.525),0,n+.525,-.54);Ne(s,ce,0,0,.008,.034,.019,10)}let e=Z(i,0,.074,.581,0,0,-.232);Ne(e,ie,0,0,0,.184,.061),Et(e,Te,0,0,.039,.15)});En("Sombrero de paja","Se qued\xF3 este sombrero despu\xE9s de la vendimia. \xBFLo podemos mandar sin aplastarlo?","Va un sombrero tejido a mano. El ala es bien ancha, como para capear el sol.",i=>{G(i,14984783,[[-.132,.01],[-.091,.637,.584],[-.051,.874,.818],[-.004,.878,.822],[.023,.635,.589],[.032,.489,.456],[.377,.42,.382],[.446,.324,.292],[.435,.211,.19],[.362,.01]],32,2,1,(t,n,s)=>[t,n+.139*t*t,s]);for(let t=0;t<4;t++){let n=.552+.082*t;G(i,16767109,[[.034-t*.004,n-.012,(n-.012)*.935],[.035-t*.004,n+.012,(n+.012)*.937]],32,1,1,(s,r,o)=>[s,r+.138*s*s,o])}G(i,12336180,[[.052,.506,.473],[.19,.481,.433]],26,1);let e=Z(i,.257,.144,.382,0,.57);for(let t of ee)M(e,Te,t*.104,0,0,.121,.092,.064).rotation.z=.284*t;M(e,Oe,0,0,.05,.069,.069,.052)});En("Bufanda a rayas","\xBFPuede ir esta bufanda en sobre? La hice larga para darle dos vueltas.","El paquete lleva una bufanda tejida. Alcanc\xE9 a ponerle los flecos anoche.",i=>{for(let e of ee){let t=Z(i,e*.189,-.146,e>0?.112:-.066,.234*e),n=e>0?1.13:.873;f(t,qt,0,.491-n/2,0,.412,n,.154,.061);for(let s=0;s<4;s++)f(t,[Oe,ie,Tt,Jn][s],0,.596-n+.085*s,0,.414,.052,.159,.021);for(let s=-3;s<=3;s++){let r=s*.055,o=.516-n;Q(t,s%2?Tt:qt,[[r,o,0],[r,o-.067,.009],[r+.037*T(s),o-.181+.016*N(s),0]],.022,6),M(t,Tt,r,o-.095,0,.029,.041,.025,8)}}for(let e=0;e<2;e++){let t=Z(i,0,.37+e*.152,.014,-.117+.202*e);Ln(t,e?Tt:qt,0,0,0,.397,.146).scale.y=.83,Ln(t,e?Jn:Oe,0,.017,0,.509,.026).scale.y=.91}});En("Mitones de lana","\xBFMe recibe estos mitones? Los un\xED con una tira de lana para que no se pierdan.","Tej\xED el par para el viaje a la nieve. Van a juego con la bufanda que ya mand\xE9.",i=>{for(let e of ee){let t=Z(i,.378*e,0,0,-.223*e);M(t,9520562,0,.076,0,.267,.411,.171,18),M(t,9520562,-.236*e,-.024,.013,.112,.231,.104).rotation.z=.417*e,f(t,7550338,0,-.319,0,.441,.264,.304,.086);for(let n of[-.278,-.361])f(t,zt,0,n,0,.45,.039,.315,.018);Go(t,ie,0,.104,.166,.147)}Q(i,Pn,[[-.321,-.385,-.058],[-.208,-.529,-.101],[.135,-.592,-.102],[.275,-.425,-.049]],.018)});function Y0(i,e,t,n){G(i,e,[[-.669,.001],[-.65,.432,.165],[-.552,.473,.202],[-.183,.452,.186],[.332,.467,.188],[.48,.391,.176],[.551,.183,.127],[.524,.094,.089]],24,2,.56),f(i,n,0,-.614,0,.922,.132,.411,.052);for(let s of ee){Ge(i,t,[[s*.328,.327,0,.145,.166],[s*.447,.306,0,.161,.181],[s*.555,.109,-.018,.144,.167],[s*.589,-.147,.01,.14,.144],[s*.641,-.437,.06,.122,.126],[s*.641,-.449,.061,.001]],[0,0,1],14,3);let r=Z(i,s*.637,-.431,.066,s*.12);f(r,n,0,0,0,.25,.166,.287,.046)}}En("Poler\xF3n con capucha","Mand\xE9 a estampar un poler\xF3n para la gira. \xBFMe lo puede enviar doblado?","Se qued\xF3 el poler\xF3n en el camar\xEDn. Revis\xE9 el bolsillo y est\xE1 vac\xEDo.",i=>{Y0(i,Tt,Tt,qt),M(i,Tt,0,.507,-.063,.376,.343,.224,18),M(i,qt,0,.614,.039,.29,.203,.114,16),Q(i,Jn,[[-.114,.427,.178],[-.325,.609,.081],[-.215,.754,.084],[0,.81,.075],[.215,.754,.084],[.325,.609,.081],[.116,.427,.178]],.044,8,3);for(let e of ee)Q(i,ie,[[e*.114,.427,.169],[e*.121,.287,.204],[e*.141,.158,.212]],.014),f(i,Oe,e*.141,.15,.212,.036,.062,.034,.009);wt(i,1277818,0,-.348,.196,[[-.315,-.144],[.315,-.144],[.293,-.029],[.224,.137],[-.224,.137],[-.293,-.029]],.027,.017);for(let e of ee)be(i,Jn,.266*e,-.298,.23,.026,.212,.444*e);Et(i,Oe,0,.01,.214,.138,6,.65)});En("Jeans doblados","No le acert\xE9 a la talla del pantal\xF3n. Va para cambio, con la etiqueta puesta.","Estos jeans ya tienen la basta lista. \xBFLos puede mandar de vuelta a la tienda?",i=>{let e=Z(i,0,0,0,0,0,-.405);for(let n of ee)f(e,n>0?4550573:2375032,0,n*.027,n*.097,1.092,1.248,.262,.086);f(e,fn,0,.542,.128,1.13,.201,.247,.043);for(let n of[.483,.607])be(e,ot,0,n,.255,1.041,.016);for(let n=-1;n<=1;n++)f(e,5537463,.422*n,.541,.261,.069,.226,.056,.018);f(e,Bt,.217,.544,.269,.264,.146,.026,.012),Tn(e,ot,.217,.567,.291,.151,2,.024);let t=Z(e,-.068,-.045,.236,-.075);wt(t,fn,0,0,.006,[[-.325,.314],[.325,.314],[.289,-.171],[0,-.298],[-.289,-.171]],.028,.008),Q(t,ot,[[-.299,.295,.034],[-.262,-.149,.034],[0,-.26,.034],[.262,-.149,.034],[.299,.295,.034]],.012,5,1);for(let n of ee)Ne(t,ot,.265*n,.239,.044,.026,.019,9),be(t,ot,n*.125,.034,.041,.259,.018,.328*n),be(e,ot,n*.475,-.057,.232,.013,1.006);f(e,ce,0,-.506,-.039,1.099,.168,.456,.052),be(e,Oe,0,-.501,.192,1.016,.018)});En("Chaqueta universitaria","Juntamos plata para mandar la chaqueta del curso. \xBFCu\xE1nto sale el env\xEDo?","Las insignias van cosidas a mano. \xBFPuede ir la chaqueta con los broches cerrados?",i=>{Y0(i,9905217,ie,7805760),M(i,4462384,0,.524,0,.19,.034,.128);let e=Ln(i,7805760,0,.527,0,.221,.071);e.scale.y=.663;let t=Ln(i,ie,0,.556,0,.273,.016);t.scale.y=.714,f(i,11349575,0,-.071,.176,.085,1.121,.057,.024);for(let s=0;s<6;s++)Ne(i,ie,0,.394-.191*s,.216,.034,.026,12);for(let s of ee){be(i,ie,.294*s,-.339,.199,.059,.316,.43*s);for(let r of[-.464,-.4])f(i,ie,s*.637,r,.071,.256,.024,.292,.011).rotation.z=s*.12;for(let r of[-.639,-.588])be(i,ie,.231*s,r,.207,.397,.019)}let n=Z(i,.241,.211,.188);wt(n,ie,0,0,0,[[-.137,.123],[.137,.123],[.118,-.055],[0,-.157],[-.118,-.055]],.032),Et(n,Te,0,0,.027,.101)});En("Vestido floreado","Termin\xE9 de coser el vestido para la fiesta. \xBFLo manda con el lazo hacia arriba?","El vestido de flores va de regalo. Le guard\xE9 un bot\xF3n de repuesto en el doblez.",i=>{G(i,3694524,[[-.683,0],[-.666,.653,.283],[-.542,.591,.263],[-.21,.418,.211],[.104,.269,.155],[.305,.348,.178],[.481,.361,.16],[.55,.284,.13],[.552,0]],30,2,.798,(t,n,s,r)=>[t,n,s+.036*Math.max(-n,0)*N(r*10)]);for(let t of ee){M(i,3694524,.369*t,.409,0,.18,.162,.146,16),M(i,ie,.174*t,.511,.127,.168,.102,.051).rotation.z=.448*t,M(i,15090519,.124*t,.058,.163,.127,.088,.077).rotation.z=.313*t;for(let n=0;n<3;n++){let s=-.135-.175*n,r=t*(.142+.211*(n%2));zr(i,n%2?zt:ie,r,s,[.186,.19,.266][n],.082)}zr(i,ie,t*.191,.286,.171,.061)}f(i,Te,0,.066,0,.622,.113,.325,.053),M(i,Oe,0,.064,.214,.071),M(i,ce,0,.551,0,.141,.023,.095),G(i,ie,[[-.625,.675,.308],[-.593,.653,.299]],30,1,.798,(t,n,s,r)=>[t,n,s+.036*-n*N(r*10)])});En("Calcetines a rayas","Esta vez s\xED encontr\xE9 los dos calcetines. \xBFMe los despacha en el mismo sobre?","Van unos calcetines de lana para el fr\xEDo. Hice el tal\xF3n doble para que duren.",i=>{for(let e of ee){let t=Z(i,e*.302,e*.024,-e*.071,-.066*e,-.891);Ge(t,ie,[[0,.671,0,.184,.164],[0,.08,0,.181,.159],[0,-.188,.012,.183,.165],[0,-.272,.241,.169,.161],[0,-.309,.571,.149,.159],[0,-.311,.704,.002]],[1,0,0],16,3);for(let n=0;n<6;n++){let s=.607-.121*n;G(t,[fn,fn,Te,Oe,Tt,fn][n],[[s-.044,.167,.197],[s+.054,.168,.191]],16,1)}nt(t,ce,0,.661,0,.164,.012).scale.z=1.142,M(t,Te,0,-.218,-.043,.181,.184,.164),M(t,Te,0,-.31,.61,.165,.149,.176)}});En("Jardinera de mezclilla","\xBFPuede mandar esta jardinera? Le cos\xED una flor en el bolsillo.","Ya arregl\xE9 los tirantes de la jardinera. \xBFAlcanzar\xE1 a llegar para el acto?",i=>{f(i,3372193,0,.027,0,.923,.47,.381,.132),f(i,3372193,0,.344,.017,.635,.532,.327,.08);for(let t of ee){let n=Z(i,.258*t,-.387,0,.115*t);f(n,3372193,0,0,0,.442,.811,.389,.09),f(n,7978965,0,-.31,0,.47,.184,.427,.074),be(n,ie,0,-.31,.214,.348,.013),f(i,4232127,t*.177,.588,0,.127,.521,.259,.04).rotation.z=-.348*t,Ne(i,Oe,.208*t,.528,.194,.052),be(i,ot,.306*t,.065,.202,.171,.019,.57*t)}f(i,4298427,0,.307,.187,.331,.256,.069,.031),zr(i,ie,0,.312,.227,.081),f(i,2708865,0,-.026,0,.941,.099,.397,.034);for(let t of ee)be(i,ot,.219*t,-.027,.203,.062,.127)});var Un=fr("Juguetes y peluches");function Z0(i,e,t,n,s){for(let r of ee)M(i,16741267,r*e,t,n,s,s*.55,s*.36,10)}Un("Osito de peluche","Este osito me acompa\xF1\xF3 hartos a\xF1os. Ahora le toca viajar a una casa nueva.","El oso lleva un lazo que hice con una cinta de regalo. \xBFLo puede cuidar?",i=>{M(i,12416066,0,-.193,0,.383,.438,.339,18),M(i,16766105,0,-.213,.245,.253,.296,.127,14),M(i,12416066,0,.344,0,.484,.408,.384,20);for(let n of ee)M(i,12416066,.359*n,.634,0,.183,.185,.147),M(i,16766105,.365*n,.646,.091,.119,.115,.06,12),M(i,12416066,.359*n,-.174,.042,.151,.306,.162).rotation.z=.476*n,M(i,12416066,.29*n,-.478,.228,.204,.206,.241),M(i,16766105,.29*n,-.482,.427,.13,.124,.051,12),M(i,Te,.099*n,-.01,.339,.136,.097,.076,12).rotation.z=.266*n;M(i,11742009,0,-.003,.382,.063),Ni(i,.183,.399,.353,.047),M(i,16766105,0,.266,.365,.18,.138,.112),M(i,5254439,0,.316,.473,.071,.052,.034,12);for(let n of ee)hs(i,.044*n,.259,.473,.043);for(let n=0;n<3;n++)be(i,Bt,0,-.163-n*.063,.377,.046,.011,.24)});Un("Ajolote de peluche","Lo tej\xED mirando una foto de un ajolote. \xBFMe lo env\xEDa con las aletitas hacia arriba?","Este monito rosado es para una sorpresa. Se puede achicar un poco para que quepa.",i=>{M(i,16754877,0,-.185,-.181,.372,.263,.527,18),Ge(i,16754877,[[0,-.214,-.422,.271,.177],[.36,-.17,-.638,.193,.129],[.557,-.057,-.788,.157,.095],[.627,.262,-.84,.002]],[0,1,0],12),M(i,16754877,0,.133,.144,.568,.383,.428,22),M(i,16768223,0,-.167,.205,.24,.201,.189);for(let n of ee){for(let s=-1;s<=1;s++){let r=Z(i,n*(.583-.039*Rt(s)),.167+s*.182,.067,n*s*.718);M(r,15092088,0,0,0,.221,.081,.094,12),M(r,zt,.07*n,.018,.055,.117,.041,.051,9)}for(let s of[-.415,.107])M(i,16754877,.322*n,-.332,s,.129,.189,.157,12).rotation.z=.532*n}Ni(i,.232,.174,.533,.049),Z0(i,.312,.093,.487,.064),hs(i,0,.113,.573,.102)});Un("Dinosaurio de felpa","Va un dinosaurio de cuello largo. La cola se puede doblar para cerrar la caja.","Este dinosaurio verde es el \xFAltimo que me quedaba por entregar esta semana.",i=>{let e=Z(i,0,0,0,0,-.948);M(e,4501115,0,-.237,0,.337,.318,.531,19),M(e,12709e3,0,-.307,.147,.284,.268,.407,16),Ge(e,4501115,[[0,-.291,-.276,.283],[0,-.378,-.656,.147],[0,-.3,-.916,.068],[0,-.126,-1.06,.002]],[1,0,0],13),Ge(e,4501115,[[0,-.243,.341,.264],[0,.057,.404,.194],[0,.327,.385,.153],[0,.539,.391,.176]],[1,0,0],13);for(let n=0;n<5;n++){let[s,r]=[[.443,.19],[.241,.172],[.029,.079],[.041,-.162],[-.073,-.379]][n],o=Z(e,0,s,r,0,0,-1.486+n*.464);M(o,Oe,0,0,0,.069,.131,.125,10)}for(let n of ee)for(let s of[-.237,.249])M(e,4501115,n*.207,-.482,s,.134,.209,.148),M(e,12709e3,n*.207,-.621,s,.103,.081,.132,10);let t=Z(e,0,.533,.483,0,.283);M(t,6735748,0,0,0,.286,.241,.326,18),M(t,13364357,0,-.048,.194,.265,.148,.211,16),Ni(t,.152,.088,.253,.042);for(let n of ee)M(t,qt,.084*n,.016,.37,.022,.017,.015,9);hs(t,0,-.075,.403,.079)});fr("Hogar y decoraci\xF3n")("Zorrito de cer\xE1mica","Este zorrito va a una exposici\xF3n. \xBFMe ayuda a protegerle las orejas?","Pint\xE9 la cola del zorro a mano. \xBFLe puede poner algo blando alrededor?",i=>{G(i,qt,[[-.773,.001],[-.77,.501,.407],[-.744,.537,.449],[-.656,.537,.449],[-.626,.49,.401],[-.625,0]],32,1),G(i,Oe,[[-.725,.541,.454],[-.698,.541,.454]],32,1),Ge(i,15291684,[[.027,-.449,-.203,.117],[.284,-.517,-.198,.16],[.474,-.406,-.162,.165],[.527,-.181,-.096,.132],[.502,-.066,-.068,.083]],[0,0,1],14,3),Ge(i,16772550,[[.524,-.208,-.102,.114],[.526,-.151,-.08,.134],[.506,-.011,-.01,.102],[.448,.133,.087,.003]],[0,0,1],14,3);let r=Z(i,-.059,0,0);G(r,15291684,[[-.634,.169,.174],[-.566,.309,.284],[-.366,.309,.279],[-.128,.213,.226],[.07,.206,.197],[.11,.082,.07]],22,2),M(r,16772550,0,-.223,.179,.184,.292,.105,16);for(let a of ee)M(r,10762273,.237*a,-.475,-.016,.147,.17,.186,14),M(r,15291684,.144*a,-.343,.179,.087,.282,.101,14).rotation.z=-.107*a,M(r,4596791,.113*a,-.577,.24,.1,.071,.113,12);let o=Z(r,0,.313,0,.081,-.071);for(let a of ee){let c=Z(o,.279*a,.255,-.043,-.257*a);G(c,15291684,[[-.151,.166,.139],[.032,.173,.112],[.214,.084,.073],[.314,.009,.008]],16,2),G(c,4596791,[[.183,.107,.084],[.297,.051,.043],[.342,.007,.006]],16,2),wt(c,16772550,0,.001,.098,[[-.099,-.021],[0,.188],[.099,-.021]],.019,.019).rotation.x=-.239}G(o,15291684,[[-.295,0],[-.263,.198,.197],[-.136,.397,.308],[-.013,.47,.337],[.164,.38,.282],[.276,.227,.162],[.306,0]],26,3);for(let a of ee){let c=Z(o,a*.19,-.124,.209,.398*a,-.031*a);M(c,16772550,0,0,0,.23,.116,.119,16),M(o,16772550,a*.184,.133,.263,.042,.022,.026,10).rotation.z=-.32*a}M(o,16772550,0,-.135,.296,.139,.107,.14,15),Ni(o,.157,.023,.319,.049,4596791),M(o,4596791,0,-.094,.424,.069,.052,.051,13),M(o,it,-.021,-.073,.466,.016,.011,.008,8);for(let a of ee)hs(o,.043*a,-.148,.422,.042,4596791);Et(r,Oe,0,-.211,.291,.072,4,.384)});Un("Llama de lana","La compr\xE9 en una feria en el norte. Quiero enviar esta llamita con su mantita.","Es una llama de lana natural. \xBFLe cabe una dedicatoria dentro del paquete?",i=>{let e=Z(i,0,0,0,0,-.832);M(e,ie,0,-.172,-.062,.298,.302,.518,18),M(e,ie,0,.14,.308,.183,.441,.186,17),M(e,it,0,-.016,-.558,.092,.16,.099,12).rotation.x=-.516;for(let n of ee){for(let r of[-.327,.216])nt(e,ie,n*.161,-.454,r,.087,.447,.118,12),M(e,6963251,n*.161,-.666,r,.087,.069,.103,10);let s=Z(e,.294*n,-.091,-.094,0,n*I/2);f(s,Te,0,0,0,.439,.378,.082,.04);for(let r of[-.102,.097])be(s,Oe,0,r,.042,.402,.042);be(s,Tt,0,0,.052,.133,.133,I/4);for(let r=-2;r<=2;r++)M(s,r%2?Tt:Oe,.085*r,-.188,0,.041,.064,.044,8)}f(e,Te,0,.041,-.094,.625,.202,.438,.089);let t=Z(e,0,.483,.326,0,.506);M(t,ie,0,0,0,.268,.243,.243,18);for(let n of ee){let s=Z(t,.149*n,.225,0,-.254*n);M(s,ie,0,0,0,.072,.162,.092,11),M(s,zt,0,.032,.057,.04,.091,.032,9)}M(t,ot,0,-.056,.202,.142,.105,.094,12),Ni(t,.136,.029,.199,.033),M(t,Bt,0,-.03,.287,.046,.033,.021,9);for(let n=-1;n<=1;n++)M(t,it,n*.108,.166,.122,.088,.099,.091,9)});Un("Pulpito reversible","\xBFPuede dejar el pulpo por el lado feliz para cuando abran la encomienda?","Es reversible. Por dentro trae otra carita, pero as\xED se ve m\xE1s simp\xE1tico.",i=>{for(let e=0;e<8;e++){let t=pe*e/8+.391,n=Z(i,.43*T(t),-.208,.43*N(t),0,t,.112);M(n,7490760,0,-.056,0,.194,.127,.283,13),M(n,12163583,0,.009,0,.202,.142,.269,13)}M(i,12163583,0,.046,0,.534,.509,.519,21),Ni(i,.212,.086,.471,.056),hs(i,0,.049,.524,.099),Z0(i,.279,.005,.439,.073),Et(Z(i,-.287,.319,.348,0,-.579,-.537),Oe,0,0,0,.093)});function qo(i,e,t,n,s,r=ce){for(let o of ee){let a=Z(i,o*e,t,n,0,o*I/2);Ne(a,r,0,0,0,s,s*.675,18),Ne(a,ie,0,0,s*.334,s*.633,s*.127,16),Ne(a,Te,0,0,s*.429,s*.298,s*.134,12)}}Un("Avi\xF3n biplano de madera","El avi\xF3n lo tallamos en el taller del barrio. \xBFPuede viajar con la h\xE9lice puesta?","Las dos alas del avioncito est\xE1n reci\xE9n pintadas. P\xF3ngale papel entre medio, porfa.",i=>{let e=Z(i,0,0,0,0,-.856),t=Z(e,0,0,0,0,0,I/2);G(t,Te,[[-.873,.01],[-.774,.065],[-.371,.124],[.112,.207],[.473,.188],[.548,.121],[.548,.001]],18,2),M(e,ce,0,.161,.028,.116,.06,.153);for(let s of[-.128,.293]){f(e,Oe,0,s,.148,1.839,.079,.394,.039);for(let r of ee)f(e,Te,.731*r,s,.148,.083,.084,.406,.037)}for(let s of ee){for(let r of[.026,.277])Wt(e,ot,[s*.59,-.112,r],[s*.649,.277,r],.027);Wt(e,ce,[s*.091,-.091,.116],[s*.207,-.343,.192],.023)}qo(e,.214,-.321,.194,.137),Ne(e,ce,0,.001,.513,.184,.169),Ne(e,In,0,0,.605,.104,.087);let n=Z(e,0,0,.664,-.713);for(let s of ee)M(n,ot,0,s*.215,0,.073,.249,.035,12);M(e,Te,0,0,.684,.093),M(e,Oe,0,.104,-.666,.041,.234,.146,12).rotation.x=-.37,f(e,Oe,0,.01,-.646,.672,.062,.204,.031)});Un("Locomotora de juguete","Ya envi\xE9 los vagones la semana pasada. Hoy le toca a la locomotora.","El trencito es de madera. \xBFMe despacha la m\xE1quina con todas sus ruedas?",i=>{let e=Z(i,0,0,0,0,-.741);f(e,Te,0,-.251,0,.622,.136,1.349,.047),Ne(e,Tt,0,.027,.196,.259,.785,24),Ne(e,Oe,0,.027,.591,.261,.041),Ne(e,ce,0,.027,.614,.213,.036),Ne(e,Te,0,.027,.638,.133,.061),Ne(e,ie,0,.027,.68,.071,.055),f(e,fn,0,.138,-.391,.584,.661,.516,.047);for(let t of ee)f(e,ie,.293*t,.236,-.393,.026,.303,.317,.012),f(e,ce,.308*t,.236,-.393,.024,.245,.244,.012),Wt(e,ot,[t*.339,-.399,-.354],[t*.339,-.401,.416],.037);f(e,Oe,0,.476,-.38,.737,.108,.652,.042),nt(e,3555673,0,.404,.411,.079,.355,.156),nt(e,Te,0,.574,.411,.184,.094),nt(e,ce,0,.625,.411,.127,.011),M(e,Oe,0,.278,.058,.11,.113,.11);for(let t=-1;t<=1;t++)qo(e,.304,-.39,.402*t,.18)});Un("Cami\xF3n tolva","Este camioncito ya dio mil vueltas por el patio. Lo quiero mandar de regalo.","La tolva se levanta de verdad. \xBFMe la deja abajo para cerrar la caja?",i=>{let e=Z(i,0,0,0,0,-.681);f(e,ce,0,-.166,.014,.617,.151,1.353,.043),f(e,Oe,0,.069,.448,.664,.601,.471,.074),f(e,3766685,0,.163,.67,.556,.231,.047,.021),be(e,dr,.129,.173,.694,.039,.179,-.385);for(let t of ee){f(e,3766685,.327*t,.172,.459,.025,.242,.312,.012),f(e,ie,t*.241,-.076,.69,.114,.087,.045,.021);let n=Z(e,.359*t,.185,-.278,0,t*I/2);f(n,Te,0,0,0,.925,.438,.068,.024);for(let s=-1;s<=1;s++)be(n,16747063,.264*s,0,.046,.069,.337,-.27*t,.036)}f(e,Te,0,.006,-.28,.688,.073,.918,.018);for(let t of[-.716,.15])f(e,Te,0,.191,t,.7,.433,.072,.019);f(e,Oe,0,.377,.446,.714,.069,.549,.034),f(e,In,0,-.193,.689,.764,.116,.142,.036),f(e,ce,0,-.075,.689,.291,.081,.046,.017);for(let t of[-.489,-.087,.468])qo(e,.335,-.272,t,.186)});Un("Robot a cuerda","Le di una vuelta a la cuerda y cruz\xF3 toda la mesa. \xBFLo podemos mandar quietito?","Este robot es de colecci\xF3n. Me preocupa la antenita durante el viaje.",i=>{f(i,6798282,0,.326,0,.784,.523,.423,.067),f(i,ce,0,.341,.201,.661,.346,.063,.03),Ni(i,.148,.371,.232,.066,Oe);for(let e=-2;e<=2;e++)be(i,ie,e*.053,.251,.236,.031,.066);nt(i,ce,0,.694,0,.024,.248),M(i,Te,0,.831,0,.084),f(i,2193819,0,-.136,0,.56,.444,.389,.061),f(i,ie,0,-.119,.188,.383,.257,.083,.038);for(let e=-1;e<=1;e++)Ne(i,[Te,Oe,Tt][e+1],.107*e,-.074,.239,.039);Tn(i,ce,0,-.169,.241,.182,2,.017);for(let e of ee){f(i,Te,.408*e,.32,0,.094,.215,.197,.04);for(let t=0;t<4;t++)nt(i,t%2?In:ce,.373*e,-.056*t,0,t%2?.082:.077,.061),nt(i,t%2?In:ce,.155*e,-.341-.065*t,0,t%2?.091:.086,.066);ke(i,Te,.376*e,-.32,0,.103,.044,15,I*1.483).rotation.z=-I*.238,f(i,Te,e*.159,-.584,.064,.273,.152,.393,.056)}Wt(i,In,[0,-.201,-.179],[0,-.201,-.393],.031);for(let e of ee)ke(i,ot,.073*e,-.201,-.39,.071,.026,12)});Un("Patito de goma","Este patito chilla si uno lo aprieta. Por si acaso suena en el camino.","Traigo un pato amarillo de regalo para la hora del ba\xF1o. \xBFPuede ir en sobre?",i=>{let e=Z(i,0,0,0,0,-.712),t=16764194;M(e,t,0,-.149,-.063,.473,.369,.614,21),M(e,t,0,.289,.202,.404,.404,.41,21),M(e,t,0,.014,-.548,.211,.11,.26,13).rotation.x=.541;for(let n of ee){M(e,16755234,n*.395,-.117,-.128,.124,.184,.338,14).rotation.x=.17;let s=Z(e,n*.225,.342,.522,0,.573*n);M(s,ce,0,0,0,.064,.071,.038,12),M(s,it,-.012,.021,.031,.019,.019,.012,9)}M(e,14566435,0,.184,.633,.197,.066,.184,15),M(e,16741915,0,.232,.636,.212,.071,.197,15);for(let n of ee)M(e,Bt,.071*n,.291,.666,.018,.011,.026,8)});Un("Caballito balanc\xEDn","Restaur\xE9 este caballito para que lo sigan usando. \xBFLo puede mandar bien afirmado?","El caballito es de madera liviana. Lo \xFAnico largo son los patines de abajo.",i=>{let e=Z(i,0,0,0,0,-.832);for(let t of ee){let n=Z(e,t*.186,-.454,0,0,t*I/2);Q(n,Bt,[[-.866,.173,0],[-.684,.066,0],[0,-.044,0],[.684,.066,0],[.866,.173,0]],.055,9,4);for(let s of ee)Wt(e,ot,[.187*t,-.449,.41*s],[.137*t,-.024,.291*s],.068,.081);for(let s of ee)M(n,Bt,.866*s,.173,0,.057)}M(e,ot,0,.02,0,.23,.206,.549,17),f(e,Te,0,.171,.019,.462,.139,.446,.068),Ge(e,ot,[[0,.043,.304,.122],[0,.21,.369,.153],[0,.487,.459,.149]],[1,0,0],13),M(e,ot,0,.501,.559,.162,.168,.274,17).rotation.x=.299;for(let t of ee)M(e,ot,t*.087,.657,.484,.047,.098,.067,11).rotation.x=.388,M(e,ce,t*.155,.546,.568,.024,.028,.032,9),Wt(e,Tt,[0,.389,.411],[t*.303,.389,.411],.029),M(e,Te,t*.312,.389,.411,.055),Et(Z(e,.239*t,.151,0,0,t*I/2),ie,0,0,0,.064);for(let t=0;t<5;t++)M(e,8733482,0,.314+t*.062,.224+t*.029,.105,.084,.107,10);Ge(e,8733482,[[0,.096,-.418,.078],[0,.137,-.587,.092],[0,-.029,-.72,.101],[0,-.157,-.717,.003]],[1,0,0],10)});Un("Torre de argollas","Cont\xE9 dos veces las argollas antes de salir. Van las cinco m\xE1s la base.","Esta torre es para aprender los colores. \xBFPuede envolverla ya armada?",i=>{G(i,ot,[[-.67,.003],[-.656,.49],[-.573,.581],[-.476,.522],[-.471,.002]],26,2),nt(i,Bt,0,.111,0,.096,1.198);for(let e=0;e<5;e++){let t=.449-e*.057,n=e*.211-.378,s=Ln(i,[fn,Tt,7716149,Oe,Te][e],0,n,0,t,.118);s.scale.z=.917}M(i,ie,0,.689,0,.188,.19,.189),Ni(i,.067,.721,.167,.028),hs(i,0,.671,.192,.046);for(let e of ee)M(i,ot,.149*e,.827,0,.066,.071,.069,10)});Un("Cohete de juguete","\xBFLe hacemos un viaje de prueba al cohete? Esta vez por tierra, eso s\xED.","El cohete va para una maqueta del sistema solar. Cu\xEDdele la puntita, porfa.",i=>{G(i,ie,[[-.462,.175],[-.274,.273],[.108,.312],[.438,.207],[.52,.092]],26,3),G(i,Te,[[.392,.229],[.441,.218],[.673,.09],[.776,.006]],24,2),Ln(i,Oe,0,.402,0,.228,.019);for(let e=0;e<3;e++){let t=Z(i,0,0,0,0,-.096-e*pe/3);wt(t,Te,0,0,0,[[.151,-.133],[.294,-.078],[.451,-.301],[.47,-.574],[.392,-.574],[.194,-.391]],.079,.022)}nt(i,fn,0,-.487,0,.222,.129,.164),nt(i,Oe,0,-.632,0,0,.237,.164),Ne(i,Oe,0,.133,.307,.174,.056,24),Ne(i,ce,0,.133,.343,.132,.028,22),Ne(i,dr,0,.133,.366,.107,.025,22),M(i,it,-.031,.164,.379,.023,.041,.012,10).rotation.z=-.46;for(let e of ee)Ne(i,Te,e*.086,-.126,.307,.031,.016,12)});Un("Cubos del abecedario","\xBFMe env\xEDa estos cubitos? Son las tres primeras letras que aprendimos en casa.","Quiero mandar los bloques de madera del jard\xEDn infantil. Son tres piezas sueltas.",i=>{for(let e=0;e<3;e++){let t=Z(i,[0,-.351,.351][e],e?-.314:.371,0,0,[-.143,.076,-.095][e]),n=[Te,fn,Tt][e];f(t,ot,0,0,0,.683,.683,.683,.063);for(let r=0;r<4;r++){let o=Z(t,0,0,0,0,r*I/2);if(f(o,n,0,0,.337,.597,.597,.022,.011),r===1)Et(o,ie,0,0,.359,.212);else if(r>1)Ne(o,ie,0,0,.352,.161,.019,16);else if(e===0){for(let a of ee)be(o,ie,.084*a,0,.357,.081,.424,.374*a);be(o,ie,0,-.066,.358,.176,.066)}else if(e===1){be(o,ie,-.121,0,.368,.087,.424);for(let a of ee){let c=ke(o,ie,.043,.088*a,.37,.088,.036,12,I);c.rotation.z=-I/2}for(let a=-1;a<=1;a++)be(o,ie,-.036,a*.176,.368,.159,.069)}else ke(o,ie,0,0,.359,.166,.046,19,1.571*I).rotation.z=.214*I}let s=Z(t,0,.342,0,0,0,-I/2);Et(s,n,0,0,0,.183,4)}});Un("Velero en miniatura","El velero tiene una base para que no se vuelque. \xBFLo puede mandar con ella?","Lo hice a escala con madera de balsa. Ojal\xE1 llegue con las velas bien estiradas.",i=>{f(i,Bt,0,-.512,0,1.083,.09,.44,.039);for(let e of ee)f(i,ot,.322*e,-.411,0,.084,.165,.234,.029);G(i,fn,[[-.391,.01],[-.354,.515,.17],[-.274,.646,.221],[-.081,.808,.279],[-.055,.75,.233],[-.053,0]],24,1,.65),G(i,ie,[[-.19,.723,.26],[-.138,.777,.281]],24,1,.648),nt(i,Bt,.049,.399,0,.021,1.052,.021,10),wt(i,ie,0,0,0,[[-.617,.034],[.003,.034],[.003,.776]],.031),wt(i,Oe,0,0,0,[[.098,.064],[.566,.064],[.098,.667]],.03),wt(i,Te,0,0,0,[[-.236,.856],[.04,.784],[.04,.91]],.021),Et(i,Te,-.19,.236,.023,.121),Wt(i,Bt,[-.666,.019,.02],[.611,.019,.02],.021);for(let e=-2;e<=2;e++)Ne(i,Oe,e*.204,-.234,.242-.01*e*e,.026,.047,10)});var Dn=fr("Deportes");function Sd(i){let e=[],t=(1+Yn(5))/2;for(let o of ee)for(let a of ee)e.push(ve(0,o,a*t),ve(o,a*t,0),ve(a*t,0,o));let n=[],s=[];e.forEach((o,a)=>{let c=o.clone().normalize(),l=ve(1,.2,.3).cross(c).normalize(),u=c.clone().cross(l),h=e.filter(p=>Math.abs(p.distanceTo(o)-2)<1e-4),d=p=>Math.atan2(p.dot(u),p.dot(l));h.sort((p,g)=>d(p)-d(g));let m=h.map(p=>o.clone().lerp(p,1/3));for(let p=0;p<5;p++){if(e.indexOf(h[p])>a){let x=[m[p],o.clone().lerp(h[p],.6666666666666666)];Q(i,6648715,Array.from({length:6},(_,v)=>x[0].clone().lerp(x[1],v/5).setLength(.547).toArray()),.008,5,1)}let g=4;for(let x=0;x<=g;x++){let _=n.length/3;for(let v=0;v<=x;v++){let y=m[p].clone().lerp(m[(p+1)%5],v/(x||1));n.push(...o.clone().lerp(y,x/g).setLength(.556).toArray());let b=_+v;x<g&&s.push(b,b+x+1,b+x+2),v<x&&x<g&&s.push(b,b+x+2,b+1)}}}});let r=new Ht;r.setAttribute("position",new lt(n,3)),r.setAttribute("normal",new lt(n.map(o=>o/.556),3)),r.setIndex(s),Ce(i,r,ce)}Dn("Pelota de f\xFAtbol","Esta es la pelota de la final. Quedamos en mand\xE1rsela al equipo que gan\xF3.","Traigo un bal\xF3n para la escuela de f\xFAtbol. \xBFSe puede mandar inflado?",i=>{let e=Z(i,0,0,0,.193,.104,.316);M(e,it,0,0,0,.549,.549,.549,31),Sd(e)});Dn("Bal\xF3n de b\xE1squetbol","\xBFHay espacio para este bal\xF3n? Es para el primer entrenamiento de b\xE1squet.","La pelota naranja qued\xF3 en la cancha despu\xE9s del partido. Quiero devolverla.",i=>{let e=Z(i,0,0,0,-.253,.088,-.239);M(e,14838055,0,0,0,.552,.552,.552,31),Ln(e,4270389,0,0,0,.552,.014,38),ke(e,4270389,0,0,0,.552,.014,38).rotation.y=I/2;for(let t of ee){let n=Array.from({length:49},(s,r)=>{let o=r*pe/48,a=.174+.224*N(o)**2,c=Yn(.552**2-a*a);return[a*t,c*T(o),c*N(o)]});Q(e,4270389,n,.014,6,1)}});Dn("Pelota de rugby","Volvi\xF3 el campeonato de rugby y quiero mandar el bal\xF3n al club antes del s\xE1bado.","Es la pelota ovalada del entrenamiento. Le marqu\xE9 el lado de la costura.",i=>{let e=Z(i,0,0,0,.319,.024);M(e,11421993,0,0,0,.863,.477,.477,30);for(let n of ee){let s=Z(e,0,0,0,-I/2);G(s,ie,Array.from({length:5},(r,o)=>{let a=n*.521+(o-2)*.023;return[a,.482*Yn(1-(a/.863)**2)]}),24,1)}Q(e,6695720,Array.from({length:28},(n,s)=>{let r=s*pe/27;return[.864*N(r),0,.477*T(r)]}),.014,7);for(let n=-3;n<=3;n++){let s=.093*n,r=.484*Yn(1-(s/.863)**2);Q(e,ie,[[s,-.087,r-.017],[s,0,r+.017],[s,.087,r-.017]],.018,7)}});function Td(i,e,t=.431,n=.052){nt(i,e,0,-.471,0,n,t,n,12);for(let s=1;s<=5;s++)nt(i,5332341,0,-.471+t*(.5-s/6),0,n+.004,.014,n+.004,12).rotation.z=.18;nt(i,Te,0,-.471-t*.5,0,n*1.174,.056)}Dn("Raqueta de tenis","Reci\xE9n le cambi\xE9 las cuerdas a la raqueta. Va con una pelota para estrenarla.","Ya pas\xF3 el abierto del club. Necesito devolver esta raqueta prestada.",i=>{let e=Z(i,0,0,0,-.458);ke(e,ce,0,.343,0,.371,.044,30).scale.x=.823,ke(e,12840259,0,.343,.018,.398,.016,30).scale.x=.823;for(let n=-5;n<=5;n++){let s=n/6,r=.369*Yn(1-s*s);be(e,12767710,.302*s,.343,.004,.009,2*r),be(e,In,0,.343+.369*s,-.004,1.64*r,.009)}for(let n of ee)Wt(e,ce,[0,-.28,0],[n*.211,.056,0],.039,.028);Td(e,ce);let t=Z(i,.367,-.329,.066,-.355);M(t,13233205,0,0,0,.165,.165,.165,18);for(let n of ee)Q(t,it,Array.from({length:19},(s,r)=>{let o=r*pe/18,a=.074+.055*N(o)**2,c=Yn(.165**2-a*a);return[n*a,c*N(o),c*T(o)]}),.008,6)});Dn("Paletas de ping-pong","Les mandamos dos paletas de ping-pong para inaugurar la mesa nueva.","La pelotita se pierde al tiro. \xBFLa puede guardar junto a las paletas?",i=>{for(let e of ee){let t=Z(i,.263*e,.044*e,-.127*e,e*.542);Ne(t,ot,0,.195,0,.375,.102,28).scale.y=1.052;for(let n of ee)Ne(t,e*n<0?Te:ce,0,.201,.061*n,.362,.024,26).scale.y=1.038;f(t,ot,0,-.372,0,.178,.542,.133,.047),f(t,Bt,0,-.38,0,.16,.541,.153,.041),be(t,ie,0,-.391,.077,.038,.442)}M(i,16752434,0,.436,.227,.117,.117,.117,17)});Dn("Skate con ruedas verdes","Lo arm\xE9 el fin de semana. \xBFEl skate se puede mandar con las ruedas puestas?","La tabla tiene un dibujo por debajo. Me gustar\xEDa que viaje envuelta en cart\xF3n.",i=>{let e=Z(i,0,0,0,.431,0,.098),t=Z(e,0,0,0,0,0,-.337);f(t,ot,0,0,0,1.376,.463,.081,.039),f(t,Pn,0,0,.042,1.335,.458,.025,.011),f(t,3617349,0,0,-.043,1.335,.458,.025,.011);for(let n of ee){let s=Z(t,.65*n,0,.012,0,.221*n);Ne(s,ot,0,0,0,.232,.08,22),Ne(s,Pn,0,0,.041,.226,.026,22),Ne(s,3617349,0,0,-.045,.227,.02,22),f(t,ce,n*.493,0,.092,.18,.262,.093,.031),nt(t,In,n*.493,0,.176,.046,.608);for(let r of[-.223,.223])nt(t,8777072,n*.493,r,.176,.116,.136),nt(t,ce,n*.493,r*1.244,.176,.063,.049)}Et(t,Te,0,0,.071,.203,8,.63),Et(t,ie,0,0,.091,.132,4);for(let n of ee)for(let s=0;s<3;s++)be(t,zt,n*.279,(s-1)*.079,.063,.152-.053*Rt(s-1),.028)});Dn("Pat\xEDn de cuatro ruedas","El otro pat\xEDn lleg\xF3 bien. Este se qued\xF3 en la pista y me lo encargaron por ac\xE1.","\xBFMe recibe un pat\xEDn suelto? Va para que le ajusten las ruedas de atr\xE1s.",i=>{let e=Z(i,0,0,0,0,-.937);f(e,ce,0,-.094,0,.388,.116,.934,.052);for(let t of[-.347,.343])qo(e,.206,-.191,t,.151,zt);us(e,13191545,-.067,.114),G(e,it,[[.037,.259,.581],[.144,.241,.567],[.221,.242,.456,-.101],[.321,.217,.332,-.212],[.483,.226,.266,-.267],[.689,.246,.273,-.275],[.716,.197,.224,-.275],[.66,.175,.186,-.275]],20,2,.717),M(e,ce,0,.667,-.282,.199,.061,.227),f(e,zt,0,.393,.039,.239,.617,.102,.046).rotation.x=-.567,j0(e,Pn,5,.266,.312,.069,.066,.142);for(let t of ee){let n=Z(e,t*.227,.441,-.274,0,t*I/2);Ne(n,Jn,0,0,.009,.142,.029),Et(n,Pn,0,0,.032,.105)}G(e,zt,[[.633,.249,.281,-.275],[.689,.252,.282,-.275],[.703,.234,.273,-.275]],20,1,.717),Wt(e,Pn,[0,-.031,.446],[0,-.221,.649],.06,.091),M(e,zt,0,-.226,.65,.112,.072,.119)});Dn("M\xE1scara de buceo","\xBFMe manda la m\xE1scara y el tubo juntos? Quedaron en la mochila despu\xE9s de la playa.","Antes de traer los lentes de buceo los enjuagu\xE9 bien. Ya no tienen sal.",i=>{let e=Z(i,-.101,-.148,0);for(let n of ee){let s=Z(e,.297*n,0,0,.076*n,.146*n);f(s,ce,0,0,-.016,.608,.502,.256,.106),f(s,Tt,0,0,.081,.577,.476,.159,.078),f(s,6539746,0,0,.149,.478,.356,.078,.039),be(s,11333363,-.092,.029,.192,.04,.237,-.415),be(s,it,-.039,.056,.192,.016,.176,-.415),f(s,Oe,.301*n,0,-.09,.1,.211,.189,.043)}wt(e,ce,0,-.159,.179,[[-.112,-.129],[.112,-.129],[.051,.129],[-.051,.129]],.134,.03),f(e,Tt,0,.161,.135,.192,.102,.084,.039),Q(e,ce,[[-.576,0,-.108],[-.526,0,-.504],[0,0,-.628],[.526,0,-.504],[.576,0,-.108]],.048),Q(e,1686968,[[.391,-.497,.016],[.561,-.58,.017],[.789,-.456,.017],[.742,.288,.017],[.841,.817,.017]],.066,10,5);let t=Z(e,.831,.754,.019,-.185);nt(t,Oe,0,0,0,.084,.229),nt(t,ce,0,.115,0,.066,.014),f(e,ce,.384,-.478,.016,.187,.117,.211,.056)});Dn("Tabla de surf","Se viene el campeonato y la tabla sigue ac\xE1. \xBFTienen espacio en el cami\xF3n de hoy?","Ya le saqu\xE9 la pita a la tabla. Quiero proteger bien la punta para el viaje.",i=>{let e=Z(i,0,0,0,-.537);G(e,16766285,[[-.963,.001],[-.94,.17,.047],[-.733,.231,.064],[-.324,.292,.076],[.211,.296,.081],[.616,.222,.072],[.875,.111,.04],[.982,.005]],22,2),Q(e,Te,[[0,-.949,.024],[0,-.705,.065],[0,.218,.081],[0,.641,.072],[0,.963,.011]],.018,7,4);for(let t=0;t<3;t++){let n=-.447+t*.143;for(let s of ee)Wt(e,[Te,ie,Tt][t],[0,n,.081],[s*.271,n+.136,.019],.044,.046)}Ne(e,Te,0,.471,.068,.143,.035),Et(e,ie,0,.471,.094,.096,6);for(let t of ee){let n=Z(e,.113*t,-.67,-.054,0,I/2);wt(n,qt,0,0,0,[[0,.139],[.084,.087],[.146,-.088],[.111,-.081],[0,-.019]],.023)}});Dn("Volante de b\xE1dminton","Me encargaron un volante de plumas para probar en el torneo de b\xE1dminton.","\xBFLe encuentra una cajita angosta? Las plumas del volante se doblan f\xE1cil.",i=>{let e=Z(i,0,0,0,.411);M(e,it,0,-.457,0,.207,.224,.207,16),nt(e,ie,0,-.371,0,.208,.192,.208),nt(e,fn,0,-.306,0,.213,.074);for(let t=0;t<14;t++){let n=Z(e,0,0,0,0,t*pe/14);Wt(n,15124119,[0,-.292,.166],[0,.594,.478],.014,.01,6);let s=Z(n,0,.316,.373,.043,.331,.344);wt(s,t%2?16775656:15201279,0,0,0,[[-.056,-.246],[.063,-.246],[.12,.216],[.064,.356],[-.029,.367],[-.106,.272]],.016,.007),be(s,13950180,0,.018,.017,.011,.56)}for(let t of[-.153,-.051,.059])Ln(e,9950270,0,t,0,.271+.346*t,.015,21)});Dn("Monopat\xEDn","Quiero mandar este scooter a la casa de la playa. Se le puede bajar el manubrio.","El monopat\xEDn es de los que se impulsan con el pie. \xBFMe lo reciben armado?",i=>{let e=Z(i,0,0,0,0,-1.204);f(e,Tt,0,-.491,-.074,.283,.079,1.121,.036),f(e,ce,0,-.454,-.067,.239,.037,.816,.016);for(let t of[-.658,.529]){let n=Z(e,0,-.588,t,0,I/2);Ne(n,ce,0,0,0,.162,.086,24);for(let s of ee)Ne(n,Oe,0,0,s*.043,.118,.026,19),Ne(n,ce,0,0,s*.062,.054,.031,16)}for(let t of ee)Wt(e,Tt,[t*.076,-.583,.526],[t*.076,-.264,.467],.029),Wt(e,In,[t*.078,-.581,-.664],[t*.078,-.477,-.492],.033);Wt(e,Tt,[0,-.476,.229],[0,-.292,.469],.069),Wt(e,In,[0,-.326,.471],[0,.786,.349],.039),Wt(e,Tt,[0,-.309,.484],[0,.219,.408],.059),Wt(e,ce,[-.431,.753,.349],[.431,.753,.349],.032);for(let t of ee)Wt(e,Te,[t*.213,.753,.349],[t*.441,.753,.349],.052);M(e,Oe,0,.751,.349,.065)});Dn("Guante de b\xE9isbol","Pill\xE9 este guante de zurdo y quiero mandarlo antes de la pr\xE1ctica de b\xE9isbol.","La pelota va metida adentro del guante para que el cuero tome forma.",i=>{let e=Z(i,0,0,0,-.084);M(e,Bt,0,-.159,0,.494,.456,.213,17),M(e,7550246,0,-.024,.101,.376,.354,.149,16);for(let n=0;n<4;n++){let s=-.167+n*.197,r=[.285,.324,.283,.2][n],o=Z(e,s,r,0,.284-.234*n);M(o,13397559,0,0,0,.139,.386,.156,14),Q(o,16760180,[[.076,-.139,.091],[.089,.114,.118],[.069,.298,.059],[0,.347,.064],[-.071,.281,.077],[-.094,.116,.107]],.014,6);for(let a of[.158,.23])Q(o,6697244,[[-.114,a,.066],[0,a,.15-.179*a],[.115,a,.066]],.017,5)}M(e,13132075,-.478,.012,.044,.161,.384,.174).rotation.z=.532;for(let n=0;n<3;n++)Wt(e,8929569,[-.551,.104+.082*n,.051],[-.154,.169+.09*n,.103],.043);f(e,13992002,0,-.453,.133,.694,.214,.239,.091),f(e,7550246,0,-.464,.253,.359,.149,.035,.017),Et(e,Oe,0,-.464,.274,.063);let t=Z(e,-.073,-.007,.302,-.344);M(t,it,0,0,0,.242,.242,.242,19);for(let n of ee){let s=Array.from({length:9},(r,o)=>{let a=(o-4)*.043,c=n*(.094+a*a*2.15),l=Yn(.243**2-a*a-c*c);return[c,a,l]});Q(t,Te,s,.008,6);for(let[r,o,a]of s)be(t,Te,r,o,a,.041,.012,.443*n)}});Dn("Medalla de la corrida","Alguien se qued\xF3 sin medalla al cruzar la meta. \xBFPodemos mandarle esta?","Esta medalla es de mis primeros diez kil\xF3metros. Quiero enviarla de recuerdo.",i=>{for(let s of ee){let r=Z(i,.176*s,.334,.029*s,-.368*s);f(r,fn,0,0,0,.241,.969,.038,.014),be(r,ie,-.066*s,0,.02,.059,.96),be(r,Te,.049*s,0,.02,.077,.962)}ke(i,13993241,0,-.096,0,.085,.027,18),Ne(i,13993241,0,-.432,0,.392,.105,34),Ne(i,Oe,0,-.432,.051,.374,.042,32),ke(i,16767847,0,-.432,.078,.316,.021,27);let t=Z(i,0,-.432,-.052,0,I);ke(t,Oe,0,0,0,.292,.021),Et(t,ie,0,0,.007,.197,5);let n=[[-.116,.086],[-.036,.168],[.054,.168],[.054,-.113],[.128,-.113],[.128,-.178],[-.116,-.178],[-.116,-.113],[-.036,-.113],[-.036,.057],[-.077,.019]];wt(i,13993241,0,-.44,.091,n,.031,.006),wt(i,ie,0,-.419,.126,n,.021);for(let s of ee)Et(i,ie,s*.213,-.432,.097,.064)});Dn("Copa del campeonato","La copa se qued\xF3 en la sede despu\xE9s de la premiaci\xF3n. Hay que mandarla al club.","\xBFPuede envolver las dos asas del trofeo? Tiene que llegar entero para la foto.",i=>{f(i,ce,0,-.629,0,.841,.124,.623,.044),f(i,4927553,0,-.463,0,.722,.256,.526,.048),f(i,Oe,0,-.456,.263,.514,.157,.046,.021),Tn(i,8012064,0,-.431,.291,.321,2,.027),G(i,Oe,[[-.349,.305],[-.303,.324],[-.257,.196],[-.177,.108],[-.052,.107],[.024,.249],[.119,.342],[.334,.401],[.618,.439],[.626,.411],[.224,.31],[.181,.001]],30,2),Ln(i,16770421,0,.607,0,.432,.037),Ln(i,15307299,0,-.128,0,.112,.029);for(let n of ee)Q(i,15307299,[[.384*n,.458,0],[.607*n,.499,0],[.669*n,.397,0],[.566*n,.208,0],[.321*n,.108,0]],.049,9,4);let t=Z(i,0,.308,.389,0,0,.175);Ne(t,15307299,0,0,0,.182,.052),Et(t,ie,0,0,.037,.139)});Dn("Casco de bicicleta","El casco qued\xF3 colgando en el bicicletero. \xBFMe lo puede despachar aparte?","Va un casco nuevo para la cicletada del domingo. Trae la hebilla abrochada.",i=>{let e=Z(i,0,0,0,0,-.571);G(e,ce,[[-.134,.012],[-.129,.51,.633],[-.047,.531,.662],[.227,.414,.556],[.341,0]],28,2),G(e,15816236,[[-.091,.504,.663],[.016,.548,.702],[.258,.48,.601],[.444,.299,.412],[.523,0]],30,3);for(let t of ee){let n=Z(e,t*.449,.129,0,0,t*I/2,-.32);for(let r=-1;r<=1;r++)M(n,ce,r*.211,.036,.043-.022*r*r,.081,.152,.037,10).rotation.z=-.53*t;let s=Z(e,t*.209,.424,0,0,0,-.032);for(let r of[-.222,.212])M(s,ce,0,.022,r,.082,.047,.201,12).rotation.x=.86*r;Q(e,ce,[[t*.419,-.059,.279],[t*.367,-.306,.129],[t*.291,-.552,.071],[0,-.626,.014]],.029,7),Wt(e,ce,[t*.404,-.061,-.311],[t*.331,-.43,.103],.028)}f(e,Oe,0,-.611,.023,.214,.127,.139,.031),M(e,ce,0,-.046,.594,.439,.046,.26,17).rotation.x=.075,be(e,ie,0,.091,.685,.174,.043)});var Ed=[...Fo,...Bo,...Wo];function Xo(i,e=.38,t=.3,n=.25){let s=ye(null,Ed[i].nombre),r=i<68?k0(i):i<134?G0(i-68):X0(i-134);Wi(r);let o=new Hi().setFromObject(r,!0),a=o.getCenter(ve()),c=o.getSize(ve()),l=Math.min(e/c.x,t/c.y,n/c.z),u=ye(s,"Ajuste");return u.add(r),u.position.set(-a.x*l,-o.min.y*l,-a.z*l),u.scale.setScalar(l),s.userData.medidas=c.multiplyScalar(l),s}function J0(i,e){let t=(i+e*30)*37%200;return t===0?68:t===68?0:t===37?134:t===134?37:t}var K0=(i,e)=>i/e-Math.floor(i/e);function $0(i,e,t,n,s){let r=e.clone().sub(i),o=tt(.001,r.length());r.multiplyScalar(1/o);let a=(t*t-n*n+o*o)/(2*o),c=Yn(tt(0,t*t-a*a));return s.addScaledVector(r,-s.dot(r)).normalize(),i.clone().addScaledVector(r,a).addScaledVector(s,c)}var Ad=[[[0,0,0],[.14,.49,1],[.22,.21,.15],[.32,.84,0],[.45,0,0],[.76,.71,0],[.89,.23,0],[1.02,.78,.16],[1.17,.12,0],[1.31,.62,.8],[1.45,0,0],[1.6,.64,0],[1.75,.14,0],[1.87,.75,.62],[2.04,.24,0],[2.19,.51,0],[2.34,0,0],[2.9,0,0],[3.05,.7,.65],[3.23,.25,.3],[3.35,.81,0],[3.56,.04,0],[3.69,.66,.22],[3.82,.2,.2],[3.94,.47,.9],[4.11,0,0],[4.8,0,0]],[[0,0,0],[.17,.66,.88],[.28,.29,.23],[.46,.55,.05],[.59,0,0],[.72,.84,0],[.89,.28,.77],[1.03,.59,.33],[1.24,0,0],[1.32,.3,.18],[1.58,.76,0],[1.72,.21,.23],[1.9,.68,.76],[2.03,.23,0],[2.22,.81,.1],[2.39,0,0],[2.8,0,0],[3,.8,.24],[3.24,.14,0],[3.38,.78,.75],[3.51,.16,.42],[3.7,.62,0],[3.94,0,0],[4.8,0,0]]];function wd(i,e){let t=K0(e+(i?.56:.12),4.5)*4.8,n=Ad[+i],s=1;for(;n[s][0]<t;)s++;let r=n[s-1],o=n[s],a=Ze((t-r[0])/(o[0]-r[0]));return[_t(r[1],o[1],a),_t(r[2],o[2],a),T(t*7+.3)*Ze(t*6)*Ze((4.27-t)*3)]}function Q0(i=0,e={}){let t=e.oficio==="vero";t&&(e={...e,oficio:"operador"});let n={...oc(+i,e.variante||0),oficio:e.oficio,medio:e.medio,lejano:e.lejano};t&&(n.guia=!0,n.pelo="#432926",n.colores.skin="#e9a576");let s=t?"Ver\xF3nica Soto":e.oficio==="libreria"?"L\xEDa":e.oficio==="operador"?n.nombrePersonal:n.nombre,r=n.hombre,o=ye(null,s),a={...n.colores,perfil:n},c=ye(o,"Torso"),l=O0(c,r,a.skin,n);Ur(a)?x0(c,r,a):T0(c,r,a);let u=[-1,1].map(x=>{let _=ye(o,"Tobillo"+x);return E0(_,x,r,a),{d:x,ankle:_,leg:nc(o,!1,x,r,a),arm:nc(o,!0,x,r,a),...Io(o,x,e.oficio==="operador"?"#1f3649":a.skin,e.oficio==="operador")}}),h=e.juego?ye(o):w0(o),d=e.juego?ye(o):Xo(e.id??J0(+i,n.variante));e.juego||o.add(d);let m=d.userData.medidas||ve(),p=m.x<.22;Wi(o),o.scale.set(n.ancho,n.alto,n.ancho).multiplyScalar(e.juego?.957:1);function g({time:x=0,cycle:_=0,walk:v=1,box:y=0,own:b=0,talk:w=0,mood:D=[0,0,0],look:F=0,sit:H=0,pitch:J=0,manos:$=null,apoyo:k=null,run:L=0,forward:B=1,side:W=0,carga:q=0,emote:le=null,voz:Be=null}={}){let te=e.oficio==="operador"&&!q&&!y&&!b&&!k&&!$?.[1]&&!$?.[-1]&&le,re=te&&P0(te),K=x*pe/18,j=pe*_,He=y+(r?.58:.83)*b,at=y+b+q,[We,pt,Ct]=D,[xt,$t,ft]=Be||wd(r,x),At=T(2*j-I*.5),Ke=T(j),X=T(K*(r?6:7)),ne=(.025*Ke*v+.01*(1-v)*T(4*K))*(r?1.16:1),oe=.795+v*(-.014+.012*At)-He*.014-H*.31,we=v*.126*N(j-.09)*(1-.53*at),R=.038*v-.056*He+.012*X+w*.017*ft+pt*.068+(re?.lean||0),z=-(r?.105:.137)*v*N(j-.28)*(1-.74*at)+.033*T(K*6)*(1-at);if(c.position.set(ne,oe+.004*X+(re?.lift||0),-.008*He),c.rotation.set(R,z,-ne*.8+.013*ft*w,"YXZ"),c.updateMatrix(),l.pivot.position.set(0,.59+.004*X,.013),l.pivot.rotation.set(-J*.48-R*.63+.013*At*v+.018*T(K*6)+.034*ft*w+.067*pt-.045*Ct+.016*xt*w,F+.071*T(K*4)+.042*N(K*6)-.74*z+.079*ft*w,-.022*T(6*K)+.024*Ke*v+.052*We+.07*Ct),re){l.pivot.rotation.x+=re.nod+J*.48*te.w,l.pivot.rotation.y+=re.yaw,l.pivot.rotation.z+=re.roll,l.pivot.updateMatrix(),l.head.updateMatrix();let S=_t(We,1,re.smile),P=re.laugh||w;l.act(x,[S,re.frown,Ct],P,re.beat,re.laugh?.28+.44*re.beat:xt,re.laugh?.05:$t,F)}else l.act(x,D,w,ft,xt,$t,F);let se=(oe-.787)*.82+.004*X+.006*T(2*j-.84)*v,ge=ve(ne*.72,1.045+se,.375+R*.24+.011*v*T(j)),E=ve((p?.136:0)+ne,.987+se,.341+R*.22);function C(S,P,V){let Y=Ze((V-.48)/.52);S.visible=Y>.005,S.position.copy(P),S.position.y-=.15*(1-Y),S.rotation.set(.02*T(K*5)+.019*v*At,z*.52,.013*Ke*v),S.scale.setScalar(tt(1e-4,Y)),S.updateMatrix()}C(h,ge,y),C(d,E,b);let A=d.getObjectByName("Hojas");A&&A.rotation.set(.07*v*T(j*2-.62),.02*T(K*6),.062*v*N(j)+.025*T(K*9));for(let{d:S,ankle:P,leg:V,arm:Y,grip:he,wrist:st}of u){let ze=K0(_+(S===1?0:.5),1),$e=.58,Qe=zn((ze-$e)/(1-$e)),Hn=(e.juego?.311+L*.093:r?.232:.211)*(1-.15*He),An=ze<=$e?1-2*ze/$e:-1+2*Ze(Qe)-.22*T(pe*Qe),ai=T(I*Qe),fs=Ze((ze-.39)/.19)*(1-Ze(Qe/.57)),Ji=1-Ze(ze/.11)+Ze((Qe-.65)/.35),wi=v*(fs*.39+.225*T(I*Qe)*N(I*Qe)-.177*Ji),dn=.096+v*(ai*(.072+.024*(1-He)))+(.096*(N(wi)-1)+tt(0,T(wi)*.176,-T(wi)*.091))*(r?1.06:1),$n=S*((r?.122:.107)+.012*ai*v);P.position.set($n-W*Hn*An*v,dn,Hn*An*v*B+.016*S*(1-v)+H*.389),P.rotation.set(wi,S*(.09+.053*(1-v)),S*.02*ai*v,"YXZ");let Kn=ve(ne+S*.102,oe-.006+S*.01*Ke*v,we*S*.148),kt=$0(Kn,P.position,.357,.347,ve(.14*S,0,1));V(Kn,kt,P.position);let nn=ve(S*(r?.231:.211),.398,.004).applyMatrix4(c.matrix),ci=-S*N(j-.36),Ns=ve(ne+S*(r?.33:.307),oe-.068+.034*v*ci*ci+.01*X,.056+.183*v*ci),Ci=(.43+.33*T(10*K)+.135*ft+.07*T(K*7))*w*(1-.56*v),Ri=zn((S===-1?Ci:.18*Ci)+Ct*.52+.15*We*w+pt*(S===1?.51:.16));Ns.lerp(ve(ne+S*.327,1.158+.115*Ct+.052*ft,.351),Ri);let ds=ve(S*.271,-.026,-.076).applyMatrix4(h.matrix),$i=p?ve(-.007,-.04,-.051):ve(S*m.x*.353,-.035,-.071);$i.applyMatrix4(d.matrix);let Vt=b*(p&&S<0?0:1),pn=y>0&&Vt>0,wn=pn?y:Ze(y/.93),an=pn?Vt:Ze(Vt/.93),Pi=1-wn-an;ds.x+=S*.105*(1-h.scale.x),p||($i.x+=S*.09*(1-d.scale.x));let Nn=Ns.clone().multiplyScalar(Pi).addScaledVector(ds,wn).addScaledVector($i,an),li=$?.[-S];if(li){let Yo=li.pos;if(Nn.set(-Yo[0]/o.scale.x,Yo[1]/o.scale.y,-Yo[2]/o.scale.z),Nn.z-=.044,k){let[rl,ol,al]=k.center;Nn.set((-rl+S*k.separacion)/o.scale.x,(ol-k.bajar)/o.scale.y-.036,-al/o.scale.z-.068)}}else H&&Nn.lerp(ve(.21*S,.59,.302),H);let Fs=ve(S*(.42+at*.22),-.87,-.88),pr=r?.269:.26,mr=r?.266:.259,kr=te&&L0(te,S,c,l,J,nn,Nn,Fs,pr+mr-.001),jo=$0(nn,Nn,pr,mr,Fs);Y(nn,jo,Nn),st.position.copy(Nn);let sl=Math.atan2(jo.y-Nn.y,Nn.z-jo.z);st.rotation.set(sl*Pi-.046*y+an*(p?-.08:-.034),.015*S*Pi-S*.062*y-an*(p?.5:.078)*S,(-.17*S-.93*S*Ri)*Pi-S*1.47*an,"YXZ"),k?st.rotation.set(-.035,-S*.095,-S*1.48,"YXZ"):li&&st.rotation.set(-(li.pitch||0),li.yaw||0,-(li.roll||0),"YXZ"),kr&&st.quaternion.slerp(kr.q,te.w),he(k?0:li?.45:Pi*(1-Ri*.91),k?1:an,kr,kr?te.w:0)}return o.updateMatrixWorld(!0),o}return g(),{root:o,torso:c,face:l,parcel:h,item:d,sides:u,pose:g,name:s,b:r}}var fc="#1f3649",el="#152938",tl="#2d495e",Cd="#668498",Rd="#103b46",Pd="#ffba39";function nl(i){let e=ye(null,"Guante"+i);function t(s,r){let o=r.map(([a,c,l,u,h=0])=>[a,c,l,-u,i*h]);return G(e,s,o,20,2,.88,(a,c,l)=>[a,-l,c])}t(fc,[[-.048,.001,.001,0,-.013],[-.042,.021,.046,0,-.012],[-.028,.031,.056,0,-.007],[-.008,.039,.059,0],[.016,.041,.057,-.002,.002],[.043,.042,.055,-.008,.004],[.065,.044,.052,-.014,.005],[.087,.052,.053,-.023,.004],[.106,.054,.055,-.029,.001],[.111,.052,.053,-.03],[.12,.057,.057,-.032],[.146,.061,.061,-.04],[.165,.063,.063,-.047],[.193,.063,.065,-.059],[.2,.048,.046,-.063],[.203,.002,.002,-.064]]);for(let s=0;s<4;s++){let r=.038-.026*s,o=-[.103,.11,.104,.09][s],a=[.0133,.0137,.013,.0119][s],c=[.003,.001,-.001,-.002][s],l=Ge(e,fc,[[0,r,-.012,.006,.006],[-i*.008,r,-.026,.023,a*1.21],[-i*.014,r,-.045,.022,a*1.06],[-i*.016,r,-.057,.021,a],[-i*.018,r+c,o+.027,.021,a*1.02],[-i*.021,r+c,o+.012,.0188,a*.94],[-i*.023,r+c,o+.004,.014,a*.76],[-i*.023,r+c,o,1e-4,1e-4]],[0,1,0],12,2);si(l,(u,h,d,m)=>i*h<-.029&&m<-.046?u.set(el):u)}let n=Ge(e,fc,[[.003*i,.003,.005,.008,.008],[-.009*i,.018,.023,.029,.028],[-.012*i,.033,.045,.025,.025],[-.015*i,.045,.064,.022,.023],[-.025*i,.053,.081,.021,.021],[-.046*i,.059,.087,.0195,.02],[-.065*i,.062,.086,.0195,.019],[-.078*i,.062,.086,.016,.016],[-.085*i,.061,.086,.01,.011],[-.088*i,.061,.086,1e-4,1e-4]],[0,1,0],14,3);return si(n,(s,r,o,a)=>i*r<-.043&&a<.078?s.set(el):s),Q(e,tl,[[-.015*i,.051,.031],[-.018*i,.064,.054],[-.032*i,.075,.079],[-.055*i,.08,.086],[-.073*i,.079,.086]],.0017,6),t(tl,[[.117,.055,.055,-.031],[.121,.06,.06,-.032],[.129,.062,.062,-.034],[.14,.063,.063,-.038],[.143,.059,.059,-.039]]),Q(e,Cd,[[-i*.052,-.001,.126],[-i*.031,.021,.126],[0,.028,.126],[i*.031,.021,.126],[i*.052,-.001,.126]],.0011,6),t(Pd,[[.159,.06,.061,-.045],[.162,.066,.067,-.046],[.168,.067,.068,-.048],[.18,.067,.068,-.053],[.184,.066,.067,-.055],[.186,.061,.061,-.056]]),Ge(e,Rd,[[0,-.052,.162,.026,.027],[0,-.055,.182,.058,.059],[0,-.063,.202,.063,.064],[0,-.079,.225,.068,.069],[0,-.091,.24,.067,.068],[0,-.108,.257,.073,.076],[0,-.148,.287,.073,.079],[0,-.206,.37,.074,.079],[0,-.214,.382,.064,.067],[0,-.219,.389,.001,.001]],[0,1,0],20,2),Wi(e),e}var il=new WeakMap,dc=new WeakMap,Id=new et,Ld=i=>i<.0031308?i*12.92:1.055*i**(1/2.4)-.055;function Ud(i){return dc.has(i)||dc.set(i,i.attributes.color.array.map(Ld)),dc.get(i)}var pc=class{constructor(){this.v=new Float32Array(0),this.i=new Uint16Array(0)}clear(e){return this.hand=e,this.count=this.used=0,this}add(e,t=0,n=e.geometry.index.count){let s=e.geometry,{position:r,normal:o}=s.attributes,a=r.array,c=o.array,l=Ud(s),u=s.index.array,h=e.matrixWorld.elements,d=Id.getNormalMatrix(e.matrixWorld).elements,m=r.count,p=this.count;if(this.i.length<this.used+n-t){let x=new Uint16Array(Math.max(16384,this.used+n-t,this.i.length*2));x.set(this.i),this.i=x}if(this.v.length<14*(p+m)){let x=new Float32Array(Math.max(57344,14*(p+m),this.v.length*2));x.set(this.v),this.v=x}let g=this.v;for(let x=0,_=p*14;x<a.length;x+=3,_+=14){let v=a[x],y=a[x+1],b=a[x+2];g[_]=h[0]*v+h[4]*y+h[8]*b+h[12],g[_+1]=h[1]*v+h[5]*y+h[9]*b+h[13],g[_+2]=h[2]*v+h[6]*y+h[10]*b+h[14];let w=c[x],D=c[x+1],F=c[x+2];g[_+3]=d[0]*w+d[3]*D+d[6]*F,g[_+4]=d[1]*w+d[4]*D+d[7]*F,g[_+5]=d[2]*w+d[5]*D+d[8]*F,g[_+6]=l[x],g[_+7]=l[x+1],g[_+8]=l[x+2],g[_+9]=6,g[_+12]=g[_+13]=-1}for(let x=t;x<n;x++)this.i[this.used++]=p+u[x];this.count+=m}};function Dd(i){let e=new Map,t=[],n=[];for(let r of i.actores){r.key?.startsWith("m14")&&t.push(r),/^primera-?1$/.test(r.key)&&n.push(r);let o=r.key?.match(/^(publico(?:Lia|\d+)|colegaB?)(.*)$/);if(!o||["sombra","bulto","ticket"].includes(o[2]))continue;let a=o[1];e.has(a)||e.set(a,{bones:[],base:a==="colega"?1:a==="colegaB"?2:a==="publicoLia"?20:(Number(a.slice(7))*7+9)%30});let c=e.get(a);c.bones.push(r),o[2]||(c.ref=r)}let s={bodies:e,goods:t,gloves:n,cache:new Map,streams:[],hidden:new Set};return il.set(i,s),s}function Nd(i,e,t,n=!1){if(i.inspection)return;let{bodies:s,goods:r,gloves:o,cache:a,streams:c,hidden:l}=il.get(i)||Dd(i);l.clear();let u=null,h=0;function d(p,g=!1){p.updateMatrixWorld(!0),p.traverseVisible(x=>{if(!x.isMesh)return;let _=x.geometry.attributes.position.count;if(_>65535)throw Error("Grupo de geometr\xEDa demasiado grande");(!u||u.hand!==g||u.count+_>65535)&&(u=(c[h]??(c[h]=new pc)).clear(g),h++),u.add(x)})}function m(p,g){let x=a.get(p)||g();return a.delete(p),a.set(p,x),a.size>32&&a.delete(a.keys().next().value),x}for(let p of s.values()){let g=p.ref,x=g?.npc22;if(!x||!g.visible)continue;for(let D of p.bones)l.add(D);if(!t.intersectsSphere(x.x,x.y+.91,x.z,1.21))continue;let _=Math.hypot(x.x-e[0],x.y+1.35-e[1],x.z-e[2]),v=_>6.2?2:_>(n?1.5:2.85)?1:0,y=x.base??p.base,b=x.variante??0,w=m((x.oficio||"p")+y+"/"+b+"/"+v,()=>Ka([.79,.51,.32][v],()=>Q0(y,{variante:b,oficio:x.oficio,juego:!0,medio:v>0,lejano:v===2})));w.root.position.set(x.x,x.y,x.z),w.root.rotation.y=x.r+Math.PI,w.pose(x),d(w.root)}for(let p of r)for(let g of p.copies||[]){let x=g.art22;if(!Number.isInteger(x)||g.visible===!1||x<0||x>=200||(l.add(g),!g.hand&&!t.intersectsSphere(g.tx,g.door.y,g.tz,.45)))continue;let{h:_,w:v}=g.dim22,y=m("a"+x+"/"+v+"/"+_,()=>Ka(.73,()=>Xo(x,v,Math.min(.215,Math.max(_,.136)*1.29),.255)));y.position.set(g.tx,g.door.y,g.tz),y.rotation.set(g.pitch,Math.atan2(g.sin,g.cos),g.roll,"YXZ"),d(y,!!g.hand)}if(i.emote&&!o.some(p=>p.visible))for(let p of[-1,1]){let g=m("gesto"+p,()=>U0(p))(i.emote);g&&d(g,!0)}for(let p of o)if(p.visible){let g=m(p.key,()=>nl(p.key==="primera1"?1:-1));g.position.set(p.tx,p.door.y,p.tz),g.rotation.set(p.pitch||0,Math.atan2(p.sin,p.cos),p.roll||0,"YXZ"),l.add(p),d(g,!!p.hand)}return{hidden:l,streams:c.slice(0,h)}}function Fd(i,e,t,n,s,r,o,a,c,l,u,h,d,m,p,g){for(let x of i.streams){let _=x.v,v=x.i;(x.proj?.length||0)<x.count*6&&(x.proj=new Float32Array(x.count*6));let y=x.proj,b=x.hand?100:0;g.calls++,g.vertices+=x.used;for(let w=0,D=0;D<x.count*6;w+=14,D+=6){let F=_[w]-s[0],H=_[w+1]-s[1],J=_[w+2]-s[2],$=F*o+J*r,k=-$*a+H*c;y[D]=e*.5+n*(F*r-J*o)/k,y[D+1]=t*.5-n*(c*$+a*H)/k,y[D+2]=k>.04?1/k:0;let L=_[w+3],B=_[w+4],W=_[w+5],q=Math.sqrt(L*L+B*B+W*W)||1,le=255*h*((_[w+2]<-.15?.964:.832)+(.042*L+.155*B-.06*W)/q);y[D+3]=_[w+6]*le+d,y[D+4]=_[w+7]*le+m,y[D+5]=_[w+8]*le+p}for(let w=0;w<x.used;w+=3){let D=v[w]*6,F=v[w+1]*6,H=v[w+2]*6;if(!y[D+2]||!y[F+2]||!y[H+2])continue;let J=y[D],$=y[D+1],k=y[F],L=y[F+1],B=y[H],W=y[H+1],q=k-J,le=L-$,Be=B-J,te=W-$,re=q*te-le*Be;if(re>=-1e-6)continue;let K=Math.max(0,Math.ceil(Math.min(J,k,B))),j=Math.min(e-1,Math.floor(Math.max(J,k,B))),He=Math.max(0,Math.ceil(Math.min($,L,W))),at=Math.min(t-1,Math.floor(Math.max($,L,W)));if(K>j||He>at)continue;let We=te/re,pt=-le/re,Ct=-Be/re,xt=q/re,$t=(K-J)*We+(He-$)*Ct,ft=(K-J)*pt+(He-$)*xt;for(let At=He;At<=at;At++,$t+=Ct,ft+=xt){let Ke=$t,X=ft,ne=At*e+K;for(let oe=K;oe<=j;oe++,ne++,Ke+=We,X+=pt){let we=1-Ke-X;if(Ke<-1e-6||X<-1e-6||we<-1e-6)continue;let R=b+we*y[D+2]+Ke*y[F+2]+X*y[H+2];if(!(R<=l[ne])){l[ne]=R;for(let z=0;z<3;z++)u[ne*4+z]=we*y[D+3+z]+Ke*y[F+3+z]+X*y[H+3+z];u[ne*4+3]=255}}}}}}QX.figuras22={prepare:Nd,raster:Fd};})();
