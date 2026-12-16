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
(()=>{var rl="169";var x0=0,vu=1;var gc=1;var _c=100;var vc=204,yc=205;var bc=0,Mc=1,Sc=2,Jo=3,Tc=4,Ec=5,Ac=6,wc=7,yu=0;var ol=300;var Cc=1e3,Co=1001,Rc=1002;var bu=1006;var Mu=1008;var Su=1009;var Tu=1015;var Eu=1023;var $o=2300,g0=2301,qa=2302,Pc=2400,Ic=2401,Lc=2402;var Au=0;var al="",ws="srgb",k0="srgb-linear",wu="display-p3",cl="display-p3-linear",_0="linear",Uc="srgb",Dc="rec709",Nc="p3";var pr=7680;var Fc=519;var zc=35044,ll=35048;var Ro=2e3,Oc=2001,Cr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yp=Math.PI/180,bp=180/Math.PI;function Ir(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function wn(i,e,t){return Math.max(e,Math.min(t,i))}function Cu(i,e){return(i%e+e)%e}function Xa(i,e,t){return(1-t)*i+t*e}function jr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],m=s[0],g=s[3],_=s[6],v=s[1],b=s[4],y=s[7],R=s[2],L=s[5],C=s[8];return r[0]=o*m+a*v+c*R,r[3]=o*g+a*b+c*L,r[6]=o*_+a*y+c*C,r[1]=l*m+u*v+f*R,r[4]=l*g+u*b+f*L,r[7]=l*_+u*y+f*C,r[2]=h*m+d*v+p*R,r[5]=h*g+d*b+p*L,r[8]=h*_+d*y+p*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,d=l*r-o*c,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=f*m,e[1]=(s*l-u*n)*m,e[2]=(a*n-s*o)*m,e[3]=h*m,e[4]=(u*t-s*c)*m,e[5]=(s*r-a*t)*m,e[6]=d*m,e[7]=(n*c-l*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ja.makeScale(e,t)),this}rotate(e){return this.premultiply(ja.makeRotation(-e)),this}translate(e,t){return this.premultiply(ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ja=new ct;function Ru(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Bc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var kc=new ct().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Vc=new ct().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Yr={[k0]:{transfer:_0,primaries:Dc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[ws]:{transfer:Uc,primaries:Dc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[cl]:{transfer:_0,primaries:Nc,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Vc),fromReference:i=>i.applyMatrix3(kc)},[wu]:{transfer:Uc,primaries:Nc,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Vc),fromReference:i=>i.applyMatrix3(kc).convertLinearToSRGB()}},Pu=new Set([k0,cl]),vi={enabled:!0,_workingColorSpace:k0,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Pu.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Yr[e].toReference,s=Yr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Yr[i].primaries},getTransfer:function(i){return i===al?_0:Yr[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(Yr[e].luminanceCoefficients)}};function wr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ya(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,v0=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{mr===void 0&&(mr=Bc("canvas")),mr.width=e.width,mr.height=e.height;let n=mr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=mr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wr(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wr(t[n]/255)*255):t[n]=wr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Iu=0,y0=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Ir(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Za(s[o].image)):r.push(Za(s[o]))}else r=Za(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?v0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lu=0,to=class i extends Cr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Co,s=Co,r=bu,o=Mu,a=Eu,c=Su,l=i.DEFAULT_ANISOTROPY,u=al){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Ir(),this.name="",this.source=new y0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ol)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cc:e.x=e.x-Math.floor(e.x);break;case Co:e.x=e.x<0?0:1;break;case Rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cc:e.y=e.y-Math.floor(e.y);break;case Co:e.y=e.y<0?0:1;break;case Rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};to.DEFAULT_IMAGE=null;to.DEFAULT_MAPPING=ol;to.DEFAULT_ANISOTROPY=1;var no=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],p=c[9],m=c[2],g=c[6],_=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(d+1)/2,R=(_+1)/2,L=(u+h)/4,C=(f+m)/4,T=(p+g)/4;return b>y&&b>R?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=L/n,r=C/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=L/s,r=T/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=C/r,s=T/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(f-m)*(f-m)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-m)/v,this.z=(h-u)/v,this.w=Math.acos((l+d+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var ci=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],m=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=p,e[t+3]=m;return}if(f!==m||c!==h||l!==d||u!==p){let g=1-a,_=c*h+l*d+u*p+f*m,v=_>=0?1:-1,b=1-_*_;if(b>Number.EPSILON){let R=Math.sqrt(b),L=Math.atan2(R,_*v);g=Math.sin(g*L)/R,a=Math.sin(a*L)/R}let y=a*v;if(c=c*g+h*y,l=l*g+d*y,u=u*g+p*y,f=f*g+m*y,g===1-a){let R=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=R,l*=R,u*=R,f*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+c*d-l*h,e[t+1]=c*p+u*h+l*f-a*d,e[t+2]=l*p+u*d+a*h-c*f,e[t+3]=u*p-a*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),h=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"YZX":this._x=h*u*f+l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f-h*d*p;break;case"XZY":this._x=h*u*f-l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ja.copy(this).projectOnVector(e),this.sub(Ja)}reflect(e){return this.sub(Ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ja=new V,Hc=new ci,ts=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),Io.subVectors(this.max,Zr),xr.subVectors(e.a,Zr),gr.subVectors(e.b,Zr),_r.subVectors(e.c,Zr),Ms.subVectors(gr,xr),Ss.subVectors(_r,gr),Ws.subVectors(xr,_r);let t=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-Ws.z,Ws.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,Ws.z,0,-Ws.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-Ws.y,Ws.x,0];return!$a(t,xr,gr,_r,Io)||(t=[1,0,0,0,1,0,0,0,1],!$a(t,xr,gr,_r,Io))?!1:(Lo.crossVectors(Ms,Ss),t=[Lo.x,Lo.y,Lo.z],$a(t,xr,gr,_r,Io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ji=[new V,new V,new V,new V,new V,new V,new V,new V],yi=new V,Po=new ts,xr=new V,gr=new V,_r=new V,Ms=new V,Ss=new V,Ws=new V,Zr=new V,Io=new V,Lo=new V,qs=new V;function $a(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qs.fromArray(i,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),c=e.dot(qs),l=t.dot(qs),u=n.dot(qs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Uu=new ts,Jr=new V,Ka=new V,Ko=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Uu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);let t=Jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(Ka)),this.expandByPoint(Jr.copy(e.center).sub(Ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$i=new V,Qa=new V,Uo=new V,Ts=new V,e0=new V,Do=new V,t0=new V,b0=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qa.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Ts.copy(this.origin).sub(Qa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Uo),a=Ts.dot(this.direction),c=-Ts.dot(Uo),l=Ts.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*c-a,h=o*a-c,p=r*u,f>=0)if(h>=-p)if(h<=p){let m=1/u;f*=m,h*=m,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=p?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Qa).addScaledVector(Uo,h),d}intersectSphere(e,t){$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,s,r){e0.subVectors(t,e),Do.subVectors(n,e),t0.crossVectors(e0,Do);let o=this.direction.dot(t0),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ts.subVectors(this.origin,e);let c=a*this.direction.dot(Do.crossVectors(Ts,Do));if(c<0)return null;let l=a*this.direction.dot(e0.cross(Ts));if(l<0||c+l>o)return null;let u=-a*Ts.dot(t0);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class i{constructor(e,t,n,s,r,o,a,c,l,u,f,h,d,p,m,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,f,h,d,p,m,g)}set(e,t,n,s,r,o,a,c,l,u,f,h,d,p,m,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=c,_[2]=l,_[6]=u,_[10]=f,_[14]=h,_[3]=d,_[7]=p,_[11]=m,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),o=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,m=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=h-m*l,t[9]=-a*c,t[2]=m-h*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,p=l*u,m=l*f;t[0]=h+m*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=m+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,p=l*u,m=l*f;t[0]=h-m*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=m-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,m=a*f;t[0]=c*u,t[4]=p*l-d,t[8]=h*l+m,t[1]=c*f,t[5]=m*l+h,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,d=o*l,p=a*c,m=a*l;t[0]=c*u,t[4]=m-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*f+p,t[10]=h-m*f}else if(e.order==="XZY"){let h=o*c,d=o*l,p=a*c,m=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+m,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=m*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Du,e,Nu)}lookAt(e,t,n){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Es.crossVectors(n,oi),Es.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Es.crossVectors(n,oi)),Es.normalize(),No.crossVectors(oi,Es),s[0]=Es.x,s[4]=No.x,s[8]=oi.x,s[1]=Es.y,s[5]=No.y,s[9]=oi.y,s[2]=Es.z,s[6]=No.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],m=n[6],g=n[10],_=n[14],v=n[3],b=n[7],y=n[11],R=n[15],L=s[0],C=s[4],T=s[8],M=s[12],E=s[1],S=s[5],A=s[9],w=s[13],D=s[2],O=s[6],Y=s[10],te=s[14],W=s[3],j=s[7],Z=s[11],H=s[15];return r[0]=o*L+a*E+c*D+l*W,r[4]=o*C+a*S+c*O+l*j,r[8]=o*T+a*A+c*Y+l*Z,r[12]=o*M+a*w+c*te+l*H,r[1]=u*L+f*E+h*D+d*W,r[5]=u*C+f*S+h*O+d*j,r[9]=u*T+f*A+h*Y+d*Z,r[13]=u*M+f*w+h*te+d*H,r[2]=p*L+m*E+g*D+_*W,r[6]=p*C+m*S+g*O+_*j,r[10]=p*T+m*A+g*Y+_*Z,r[14]=p*M+m*w+g*te+_*H,r[3]=v*L+b*E+y*D+R*W,r[7]=v*C+b*S+y*O+R*j,r[11]=v*T+b*A+y*Y+R*Z,r[15]=v*M+b*w+y*te+R*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],m=e[7],g=e[11],_=e[15];return p*(+r*c*f-s*l*f-r*a*h+n*l*h+s*a*d-n*c*d)+m*(+t*c*d-t*l*h+r*o*h-s*o*d+s*l*u-r*c*u)+g*(+t*l*f-t*a*d-r*o*f+n*o*d+r*a*u-n*l*u)+_*(-s*a*u-t*c*f+t*a*h+s*o*f-n*o*h+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],m=e[13],g=e[14],_=e[15],v=f*g*l-m*h*l+m*c*d-a*g*d-f*c*_+a*h*_,b=p*h*l-u*g*l-p*c*d+o*g*d+u*c*_-o*h*_,y=u*m*l-p*f*l+p*a*d-o*m*d-u*a*_+o*f*_,R=p*f*c-u*m*c-p*a*h+o*m*h+u*a*g-o*f*g,L=t*v+n*b+s*y+r*R;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/L;return e[0]=v*C,e[1]=(m*h*r-f*g*r-m*s*d+n*g*d+f*s*_-n*h*_)*C,e[2]=(a*g*r-m*c*r+m*s*l-n*g*l-a*s*_+n*c*_)*C,e[3]=(f*c*r-a*h*r-f*s*l+n*h*l+a*s*d-n*c*d)*C,e[4]=b*C,e[5]=(u*g*r-p*h*r+p*s*d-t*g*d-u*s*_+t*h*_)*C,e[6]=(p*c*r-o*g*r-p*s*l+t*g*l+o*s*_-t*c*_)*C,e[7]=(o*h*r-u*c*r+u*s*l-t*h*l-o*s*d+t*c*d)*C,e[8]=y*C,e[9]=(p*f*r-u*m*r-p*n*d+t*m*d+u*n*_-t*f*_)*C,e[10]=(o*m*r-p*a*r+p*n*l-t*m*l-o*n*_+t*a*_)*C,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*d-t*a*d)*C,e[12]=R*C,e[13]=(u*m*s-p*f*s+p*n*h-t*m*h-u*n*g+t*f*g)*C,e[14]=(p*a*s-o*m*s-p*n*c+t*m*c+o*n*g-t*a*g)*C,e[15]=(o*f*s-u*a*s+u*n*c-t*f*c-o*n*h+t*a*h)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,d=r*u,p=r*f,m=o*u,g=o*f,_=a*f,v=c*l,b=c*u,y=c*f,R=n.x,L=n.y,C=n.z;return s[0]=(1-(m+_))*R,s[1]=(d+y)*R,s[2]=(p-b)*R,s[3]=0,s[4]=(d-y)*L,s[5]=(1-(h+_))*L,s[6]=(g+v)*L,s[7]=0,s[8]=(p+b)*C,s[9]=(g-v)*C,s[10]=(1-(h+m))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=vr.set(s[0],s[1],s[2]).length(),o=vr.set(s[4],s[5],s[6]).length(),a=vr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bi.copy(this);let l=1/r,u=1/o,f=1/a;return bi.elements[0]*=l,bi.elements[1]*=l,bi.elements[2]*=l,bi.elements[4]*=u,bi.elements[5]*=u,bi.elements[6]*=u,bi.elements[8]*=f,bi.elements[9]*=f,bi.elements[10]*=f,t.setFromRotationMatrix(bi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ro){let c=this.elements,l=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),h=(n+s)/(n-s),d,p;if(a===Ro)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Oc)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ro){let c=this.elements,l=1/(t-e),u=1/(n-s),f=1/(o-r),h=(t+e)*l,d=(n+s)*u,p,m;if(a===Ro)p=(o+r)*f,m=-2*f;else if(a===Oc)p=r*f,m=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=m,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vr=new V,bi=new xn,Du=new V(0,0,0),Nu=new V(1,1,1),Es=new V,No=new V,oi=new V,Gc=new xn,Wc=new ci,Rr=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(wn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(wn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rr.DEFAULT_ORDER="XYZ";var M0=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fu=0,qc=new V,yr=new ci,Ki=new xn,Fo=new V,$r=new V,zu=new V,Ou=new ci,Xc=new V(1,0,0),jc=new V(0,1,0),Yc=new V(0,0,1),Zc={type:"added"},Bu={type:"removed"},br={type:"childadded",child:null},n0={type:"childremoved",child:null},Rs=class i extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Rr,n=new ci,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xn},normalMatrix:{value:new ct}}),this.matrix=new xn,this.matrixWorld=new xn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new M0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Xc,e)}rotateY(e){return this.rotateOnAxis(jc,e)}rotateZ(e){return this.rotateOnAxis(Yc,e)}translateOnAxis(e,t){return qc.copy(e).applyQuaternion(this.quaternion),this.position.add(qc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xc,e)}translateY(e){return this.translateOnAxis(jc,e)}translateZ(e){return this.translateOnAxis(Yc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fo.copy(e):Fo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt($r,Fo,this.up):Ki.lookAt(Fo,$r,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Ki),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zc),br.child=e,this.dispatchEvent(br),br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bu),n0.child=e,this.dispatchEvent(n0),n0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zc),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,zu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Ou,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Rs.DEFAULT_UP=new V(0,1,0);Rs.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rs.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=new V,Qi=new V,i0=new V,es=new V,Mr=new V,Sr=new V,Jc=new V,s0=new V,r0=new V,o0=new V,a0=new no,c0=new no,l0=new no,Ys=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mi.subVectors(e,t),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mi.subVectors(s,t),Qi.subVectors(n,t),i0.subVectors(e,t);let o=Mi.dot(Mi),a=Mi.dot(Qi),c=Mi.dot(i0),l=Qi.dot(Qi),u=Qi.dot(i0),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*c-a*u)*h,p=(o*u-a*c)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,es)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,es.x),c.addScaledVector(o,es.y),c.addScaledVector(a,es.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return a0.setScalar(0),c0.setScalar(0),l0.setScalar(0),a0.fromBufferAttribute(e,t),c0.fromBufferAttribute(e,n),l0.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(a0,r.x),o.addScaledVector(c0,r.y),o.addScaledVector(l0,r.z),o}static isFrontFacing(e,t,n,s){return Mi.subVectors(n,t),Qi.subVectors(e,t),Mi.cross(Qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Mi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,n),Sr.subVectors(r,n),s0.subVectors(e,n);let c=Mr.dot(s0),l=Sr.dot(s0);if(c<=0&&l<=0)return t.copy(n);r0.subVectors(e,s);let u=Mr.dot(r0),f=Sr.dot(r0);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Mr,o);o0.subVectors(e,r);let d=Mr.dot(o0),p=Sr.dot(o0);if(p>=0&&d<=p)return t.copy(r);let m=d*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Sr,a);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return Jc.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(Jc,a);let _=1/(g+m+h);return o=m*_,a=h*_,t.copy(n).addScaledVector(Mr,o).addScaledVector(Sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ul={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},zo={h:0,s:0,l:0};function u0(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ws){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vi.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=vi.workingColorSpace){return this.r=e,this.g=t,this.b=n,vi.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=vi.workingColorSpace){if(e=Cu(e,1),t=wn(t,0,1),n=wn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=u0(o,r,e+1/3),this.g=u0(o,r,e),this.b=u0(o,r,e-1/3)}return vi.toWorkingColorSpace(this,s),this}setStyle(e,t=ws){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ws){let n=ul[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}copyLinearToSRGB(e){return this.r=Ya(e.r),this.g=Ya(e.g),this.b=Ya(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ws){return vi.fromWorkingColorSpace(An.copy(this),e),Math.round(wn(An.r*255,0,255))*65536+Math.round(wn(An.g*255,0,255))*256+Math.round(wn(An.b*255,0,255))}getHexString(e=ws){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vi.workingColorSpace){vi.fromWorkingColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=vi.workingColorSpace){return vi.fromWorkingColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=ws){vi.fromWorkingColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==ws?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(zo);let n=Xa(As.h,zo.h,t),s=Xa(As.s,zo.s,t),r=Xa(As.l,zo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Je;Je.NAMES=ul;var ku=0,Qo=class extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=gc,this.side=x0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=yc,this.blendEquation=_c,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gc&&(n.blending=this.blending),this.side!==x0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vc&&(n.blendSrc=this.blendSrc),this.blendDst!==yc&&(n.blendDst=this.blendDst),this.blendEquation!==_c&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},S0=class extends Qo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rr,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new V,Oo=new ye,kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=Tu,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oo.fromBufferAttribute(this,t),Oo.applyMatrix3(e),this.setXY(t,Oo.x,Oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=jr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yn(t,this.array),n=Yn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Yn(t,this.array),n=Yn(n,this.array),s=Yn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Yn(t,this.array),n=Yn(n,this.array),s=Yn(s,this.array),r=Yn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zc&&(e.usage=this.usage),e}};var T0=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var E0=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ze=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vu=0,hi=new xn,f0=new Rs,Tr=new V,ai=new ts,Kr=new ts,fn=new V,bt=class i extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ru(e)?E0:T0)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,n){return hi.makeTranslation(e,t,n),this.applyMatrix4(hi),this}scale(e,t,n){return hi.makeScale(e,t,n),this.applyMatrix4(hi),this}lookAt(e){return f0.lookAt(e),f0.updateMatrix(),this.applyMatrix4(f0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ze(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ko);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(ai.min,Kr.min),ai.expandByPoint(fn),fn.addVectors(ai.max,Kr.max),ai.expandByPoint(fn)):(ai.expandByPoint(Kr.min),ai.expandByPoint(Kr.max))}ai.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)fn.fromBufferAttribute(a,l),c&&(Tr.fromBufferAttribute(e,l),fn.add(Tr)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new V,c[T]=new V;let l=new V,u=new V,f=new V,h=new ye,d=new ye,p=new ye,m=new V,g=new V;function _(T,M,E){l.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,E),h.fromBufferAttribute(r,T),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,E),u.sub(l),f.sub(l),d.sub(h),p.sub(h);let S=1/(d.x*p.y-p.x*d.y);isFinite(S)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(S),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(S),a[T].add(m),a[M].add(m),a[E].add(m),c[T].add(g),c[M].add(g),c[E].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let T=0,M=v.length;T<M;++T){let E=v[T],S=E.start,A=E.count;for(let w=S,D=S+A;w<D;w+=3)_(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let b=new V,y=new V,R=new V,L=new V;function C(T){R.fromBufferAttribute(s,T),L.copy(R);let M=a[T];b.copy(M),b.sub(R.multiplyScalar(R.dot(M))).normalize(),y.crossVectors(L,M);let S=y.dot(c[T])<0?-1:1;o.setXYZW(T,b.x,b.y,b.z,S)}for(let T=0,M=v.length;T<M;++T){let E=v[T],S=E.start,A=E.count;for(let w=S,D=S+A;w<D;w+=3)C(e.getX(w+0)),C(e.getX(w+1)),C(e.getX(w+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,u=new V,f=new V;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),m=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),d=0,p=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?d=c[m]*a.data.stride+a.offset:d=c[m]*u;for(let _=0;_<u;_++)h[p++]=l[d++]}return new kt(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$c=new xn,Xs=new b0,Bo=new Ko,Kc=new V,ko=new V,Vo=new V,Ho=new V,h0=new V,Go=new V,Qc=new V,Wo=new V,Si=class extends Rs{constructor(e=new bt,t=new S0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Go.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(h0.fromBufferAttribute(f,e),o?Go.addScaledVector(h0,u):Go.addScaledVector(h0.sub(t),u))}t.add(Go)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),Xs.copy(e.ray).recast(e.near),!(Bo.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Bo,Kc)===null||Xs.origin.distanceToSquared(Kc)>(e.far-e.near)**2))&&($c.copy(r).invert(),Xs.copy(e.ray).applyMatrix4($c),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let g=h[p],_=o[g.materialIndex],v=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,R=b;y<R;y+=3){let L=a.getX(y),C=a.getX(y+1),T=a.getX(y+2);s=qo(this,_,e,n,l,u,f,L,C,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=p,_=m;g<_;g+=3){let v=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);s=qo(this,o,e,n,l,u,f,v,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let g=h[p],_=o[g.materialIndex],v=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,R=b;y<R;y+=3){let L=y,C=y+1,T=y+2;s=qo(this,_,e,n,l,u,f,L,C,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let g=p,_=m;g<_;g+=3){let v=g,b=g+1,y=g+2;s=qo(this,o,e,n,l,u,f,v,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Hu(i,e,t,n,s,r,o,a){let c;if(e.side===vu?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===x0,a),c===null)return null;Wo.copy(a),Wo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Wo);return l<t.near||l>t.far?null:{distance:l,point:Wo.clone(),object:i}}function qo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ko),i.getVertexPosition(c,Vo),i.getVertexPosition(l,Ho);let u=Hu(i,e,t,n,ko,Vo,Ho,Qc);if(u){let f=new V;Ys.getBarycoord(Qc,ko,Vo,Ho,f),s&&(u.uv=Ys.getInterpolatedAttribute(s,a,c,l,f,new ye)),r&&(u.uv1=Ys.getInterpolatedAttribute(r,a,c,l,f,new ye)),o&&(u.normal=Ys.getInterpolatedAttribute(o,a,c,l,f,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new V,materialIndex:0};Ys.getNormal(ko,Vo,Ho,h.normal),u.face=h,u.barycoord=f}return u}var di=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(f,2));function p(m,g,_,v,b,y,R,L,C,T,M){let E=y/C,S=R/T,A=y/2,w=R/2,D=L/2,O=C+1,Y=T+1,te=0,W=0,j=new V;for(let Z=0;Z<Y;Z++){let H=Z*S-w;for(let K=0;K<O;K++){let ie=K*E-A;j[m]=ie*v,j[g]=H*b,j[_]=D,l.push(j.x,j.y,j.z),j[m]=0,j[g]=0,j[_]=L>0?1:-1,u.push(j.x,j.y,j.z),f.push(K/C),f.push(1-Z/T),te+=1}}for(let Z=0;Z<T;Z++)for(let H=0;H<C;H++){let K=h+H+O*Z,ie=h+H+O*(Z+1),pe=h+(H+1)+O*(Z+1),Ge=h+(H+1)+O*Z;c.push(K,ie,Ge),c.push(ie,pe,Ge),W+=6}a.addGroup(d,W,M),d+=W,h+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gu(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Zn(i){let e={};for(let t=0;t<i.length;t++){let n=Gu(i[t]);for(let s in n)e[s]=n[s]}return e}var ea=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=e/a,h=t/c,d=[],p=[],m=[],g=[];for(let _=0;_<u;_++){let v=_*h-o;for(let b=0;b<l;b++){let y=b*f-r;p.push(y,-v,0),m.push(0,0,1),g.push(b/a),g.push(1-_/c)}}for(let _=0;_<c;_++)for(let v=0;v<a;v++){let b=v+l*_,y=v+l*(_+1),R=v+1+l*(_+1),L=v+1+l*_;d.push(b,y,L),d.push(y,R,L)}this.setIndex(d),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(m,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qu=`#ifdef USE_ALPHAHASH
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
#endif`,Xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ju=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ju=`#ifdef USE_AOMAP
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
#endif`,$u=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ku=`#ifdef USE_BATCHING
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
#endif`,Qu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sf=`#ifdef USE_IRIDESCENCE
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
#endif`,rf=`#ifdef USE_BUMPMAP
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pf=`#define PI 3.141592653589793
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
} // validated`,mf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xf=`vec3 transformedNormal = objectNormal;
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
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mf=`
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
}`,Sf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,If=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lf=`#ifdef USE_GRADIENTMAP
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
}`,Uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ff=`uniform bool receiveShadow;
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
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,Of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hf=`PhysicalMaterial material;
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
#endif`,Gf=`struct PhysicalMaterial {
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
}`,Wf=`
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eh=`#if defined( USE_POINTS_UV )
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
#endif`,th=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ih=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oh=`#ifdef USE_MORPHTARGETS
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
#endif`,ah=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ch=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dh=`#ifdef USE_NORMALMAP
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
#endif`,ph=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_h=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Th=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ah=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ch=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rh=`float getShadowMask() {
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
}`,Ph=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ih=`#ifdef USE_SKINNING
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
#endif`,Lh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uh=`#ifdef USE_SKINNING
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
#endif`,Dh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Oh=`#ifdef USE_TRANSMISSION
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
#endif`,Bh=`#ifdef USE_TRANSMISSION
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
#endif`,kh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qh=`uniform sampler2D t2D;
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
}`,Xh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jh=`#include <common>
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
}`,$h=`#if DEPTH_PACKING == 3200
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
}`,Kh=`#define DISTANCE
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
}`,Qh=`#define DISTANCE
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 diffuse;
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
}`,o1=`#define LAMBERT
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
}`,a1=`#define LAMBERT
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
}`,c1=`#define MATCAP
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
}`,l1=`#define MATCAP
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
}`,u1=`#define NORMAL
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
}`,f1=`#define NORMAL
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
}`,h1=`#define PHONG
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
}`,d1=`#define PHONG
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
}`,p1=`#define STANDARD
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
}`,m1=`#define STANDARD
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
}`,x1=`#define TOON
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
}`,g1=`#define TOON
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
}`,_1=`uniform float size;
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,b1=`uniform vec3 color;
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
}`,M1=`uniform float rotation;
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
}`,S1=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Wu,alphahash_pars_fragment:qu,alphamap_fragment:Xu,alphamap_pars_fragment:ju,alphatest_fragment:Yu,alphatest_pars_fragment:Zu,aomap_fragment:Ju,aomap_pars_fragment:$u,batching_pars_vertex:Ku,batching_vertex:Qu,begin_vertex:ef,beginnormal_vertex:tf,bsdfs:nf,iridescence_fragment:sf,bumpmap_pars_fragment:rf,clipping_planes_fragment:of,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:cf,clipping_planes_vertex:lf,color_fragment:uf,color_pars_fragment:ff,color_pars_vertex:hf,color_vertex:df,common:pf,cube_uv_reflection_fragment:mf,defaultnormal_vertex:xf,displacementmap_pars_vertex:gf,displacementmap_vertex:_f,emissivemap_fragment:vf,emissivemap_pars_fragment:yf,colorspace_fragment:bf,colorspace_pars_fragment:Mf,envmap_fragment:Sf,envmap_common_pars_fragment:Tf,envmap_pars_fragment:Ef,envmap_pars_vertex:Af,envmap_physical_pars_fragment:zf,envmap_vertex:wf,fog_vertex:Cf,fog_pars_vertex:Rf,fog_fragment:Pf,fog_pars_fragment:If,gradientmap_pars_fragment:Lf,lightmap_pars_fragment:Uf,lights_lambert_fragment:Df,lights_lambert_pars_fragment:Nf,lights_pars_begin:Ff,lights_toon_fragment:Of,lights_toon_pars_fragment:Bf,lights_phong_fragment:kf,lights_phong_pars_fragment:Vf,lights_physical_fragment:Hf,lights_physical_pars_fragment:Gf,lights_fragment_begin:Wf,lights_fragment_maps:qf,lights_fragment_end:Xf,logdepthbuf_fragment:jf,logdepthbuf_pars_fragment:Yf,logdepthbuf_pars_vertex:Zf,logdepthbuf_vertex:Jf,map_fragment:$f,map_pars_fragment:Kf,map_particle_fragment:Qf,map_particle_pars_fragment:eh,metalnessmap_fragment:th,metalnessmap_pars_fragment:nh,morphinstance_vertex:ih,morphcolor_vertex:sh,morphnormal_vertex:rh,morphtarget_pars_vertex:oh,morphtarget_vertex:ah,normal_fragment_begin:ch,normal_fragment_maps:lh,normal_pars_fragment:uh,normal_pars_vertex:fh,normal_vertex:hh,normalmap_pars_fragment:dh,clearcoat_normal_fragment_begin:ph,clearcoat_normal_fragment_maps:mh,clearcoat_pars_fragment:xh,iridescence_pars_fragment:gh,opaque_fragment:_h,packing:vh,premultiplied_alpha_fragment:yh,project_vertex:bh,dithering_fragment:Mh,dithering_pars_fragment:Sh,roughnessmap_fragment:Th,roughnessmap_pars_fragment:Eh,shadowmap_pars_fragment:Ah,shadowmap_pars_vertex:wh,shadowmap_vertex:Ch,shadowmask_pars_fragment:Rh,skinbase_vertex:Ph,skinning_pars_vertex:Ih,skinning_vertex:Lh,skinnormal_vertex:Uh,specularmap_fragment:Dh,specularmap_pars_fragment:Nh,tonemapping_fragment:Fh,tonemapping_pars_fragment:zh,transmission_fragment:Oh,transmission_pars_fragment:Bh,uv_pars_fragment:kh,uv_pars_vertex:Vh,uv_vertex:Hh,worldpos_vertex:Gh,background_vert:Wh,background_frag:qh,backgroundCube_vert:Xh,backgroundCube_frag:jh,cube_vert:Yh,cube_frag:Zh,depth_vert:Jh,depth_frag:$h,distanceRGBA_vert:Kh,distanceRGBA_frag:Qh,equirect_vert:e1,equirect_frag:t1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:s1,meshbasic_frag:r1,meshlambert_vert:o1,meshlambert_frag:a1,meshmatcap_vert:c1,meshmatcap_frag:l1,meshnormal_vert:u1,meshnormal_frag:f1,meshphong_vert:h1,meshphong_frag:d1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:x1,meshtoon_frag:g1,points_vert:_1,points_frag:v1,shadow_vert:y1,shadow_frag:b1,sprite_vert:M1,sprite_frag:S1},Se={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},el={basic:{uniforms:Zn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Zn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Je(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Zn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Zn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Zn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Je(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Zn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Zn([Se.points,Se.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Zn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Zn([Se.common,Se.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Zn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Zn([Se.sprite,Se.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:Zn([Se.common,Se.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:Zn([Se.lights,Se.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};el.physical={uniforms:Zn([el.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var js=(1+Math.sqrt(5))/2,Er=1/js,Mp=[new V(-js,Er,0),new V(js,Er,0),new V(-Er,0,js),new V(Er,0,js),new V(0,js,-Er),new V(0,js,Er),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)];var Sp=new Float32Array(16),Tp=new Float32Array(9),Ep=new Float32Array(4);var Ap={[bc]:Mc,[Sc]:Ac,[Tc]:wc,[Jo]:Ec,[Mc]:bc,[Ac]:Sc,[wc]:Tc,[Ec]:Jo};var Ps=class extends Rs{constructor(){super(),this.isGroup=!0,this.type="Group"}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ye:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new V,s=[],r=[],o=[],a=new V,c=new xn;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(wn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(wn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},io=class extends pi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},A0=class extends io{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function V0(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Xo=new V,d0=new V0,p0=new V0,m0=new V0,Jn=class extends pi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Xo.subVectors(s[0],s[1]).add(s[0]),l=Xo);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Xo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),d0.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,p,m,g),p0.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,p,m,g),m0.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,p,m,g)}else this.curveType==="catmullrom"&&(d0.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),p0.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),m0.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(d0.calc(c),p0.calc(c),m0.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tl(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function T1(i,e){let t=1-i;return t*t*e}function E1(i,e){return 2*(1-i)*i*e}function A1(i,e){return i*i*e}function Qr(i,e,t,n){return T1(i,e)+E1(i,t)+A1(i,n)}function w1(i,e){let t=1-i;return t*t*t*e}function C1(i,e){let t=1-i;return 3*t*t*i*e}function R1(i,e){return 3*(1-i)*i*i*e}function P1(i,e){return i*i*i*e}function eo(i,e,t,n,s){return w1(i,e)+C1(i,t)+R1(i,n)+P1(i,s)}var ta=class extends pi{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(e,s.x,r.x,o.x,a.x),eo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},w0=class extends pi{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(e,s.x,r.x,o.x,a.x),eo(e,s.y,r.y,o.y,a.y),eo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},na=class extends pi{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends pi{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends pi{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends pi{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y),Qr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(tl(a,c.x,l.x,u.x,f.x),tl(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},oa=Object.freeze({__proto__:null,ArcCurve:A0,CatmullRomCurve3:Jn,CubicBezierCurve:ta,CubicBezierCurve3:w0,EllipseCurve:io,LineCurve:na,LineCurve3:so,QuadraticBezierCurve:ia,QuadraticBezierCurve3:sa,SplineCurve:ra}),ro=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new oa[s.type]().fromJSON(s))}return this}},$n=class extends ro{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new na(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ia(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ta(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ra(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new io(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var aa=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new V,u=new ye;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mi=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,m=[],g=n/2,_=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ze(f,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(d,2));function v(){let y=new V,R=new V,L=0,C=(t-e)/n;for(let T=0;T<=r;T++){let M=[],E=T/r,S=E*(t-e)+e;for(let A=0;A<=s;A++){let w=A/s,D=w*c+a,O=Math.sin(D),Y=Math.cos(D);R.x=S*O,R.y=-E*n+g,R.z=S*Y,f.push(R.x,R.y,R.z),y.set(O,C,Y).normalize(),h.push(y.x,y.y,y.z),d.push(w,1-E),M.push(p++)}m.push(M)}for(let T=0;T<s;T++)for(let M=0;M<r;M++){let E=m[M][T],S=m[M+1][T],A=m[M+1][T+1],w=m[M][T+1];e>0&&(u.push(E,S,w),L+=3),t>0&&(u.push(S,A,w),L+=3)}l.addGroup(_,L,0),_+=L}function b(y){let R=p,L=new ye,C=new V,T=0,M=y===!0?e:t,E=y===!0?1:-1;for(let A=1;A<=s;A++)f.push(0,g*E,0),h.push(0,E,0),d.push(.5,.5),p++;let S=p;for(let A=0;A<=s;A++){let D=A/s*c+a,O=Math.cos(D),Y=Math.sin(D);C.x=M*Y,C.y=g*E,C.z=M*O,f.push(C.x,C.y,C.z),h.push(0,E,0),L.x=O*.5+.5,L.y=Y*.5*E+.5,d.push(L.x,L.y),p++}for(let A=0;A<s;A++){let w=R+A,D=S+A;y===!0?u.push(D,D+1,w):u.push(D+1,D,w),T+=3}l.addGroup(_,T,y===!0?1:2),_+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var It=class extends $n{constructor(e){super(e),this.uuid=Ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new $n().fromJSON(s))}return this}},I1={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=fl(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,h,d;if(n&&(r=F1(i,e,r,t)),i.length>80*t){a=l=i[0],c=u=i[1];for(let p=t;p<s;p+=t)f=i[p],h=i[p+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return oo(r,o,t,a,c,d,0),o}};function fl(i,e,t,n,s){let r,o;if(s===j1(i,e,t,n)>0)for(r=e;r<t;r+=n)o=nl(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=nl(r,i[r],i[r+1],o);return o&&ua(o,o.next)&&(co(o),o=o.next),o}function Zs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ua(t,t.next)||Bt(t.prev,t,t.next)===0)){if(co(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function oo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&V1(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?U1(i,n,s,r):L1(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),co(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=D1(Zs(i),e,t),oo(i,e,t,n,s,r,2)):o===2&&N1(i,e,t,n,s,r):oo(Zs(i),e,t,n,s,r,1);break}}}function L1(i){let e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,h=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Ar(s,a,r,c,o,l,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function U1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Bt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,h=o.y,d=a<c?a<l?a:l:c<l?c:l,p=u<f?u<h?u:h:f<h?f:h,m=a>c?a>l?a:l:c>l?c:l,g=u>f?u>h?u:h:f>h?f:h,_=C0(d,p,e,t,n),v=C0(m,g,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=_&&y&&y.z<=v;){if(b.x>=d&&b.x<=m&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Ar(a,u,c,f,l,h,b.x,b.y)&&Bt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ar(a,u,c,f,l,h,y.x,y.y)&&Bt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=_;){if(b.x>=d&&b.x<=m&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Ar(a,u,c,f,l,h,b.x,b.y)&&Bt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ar(a,u,c,f,l,h,y.x,y.y)&&Bt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function D1(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ua(s,r)&&hl(s,n,n.next,r)&&ao(s,r)&&ao(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),co(n),co(n.next),n=i=r),n=n.next}while(n!==i);return Zs(n)}function N1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&W1(o,a)){let c=dl(o,a);o=Zs(o,o.next),c=Zs(c,c.next),oo(o,e,t,n,s,r,0),oo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function F1(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=fl(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(G1(l));for(s.sort(z1),r=0;r<s.length;r++)t=O1(s[r],t);return t}function z1(i,e){return i.x-e.x}function O1(i,e){let t=B1(i,e);if(!t)return e;let n=dl(t,i);return Zs(n,n.next),Zs(t,t.next)}function B1(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,s=t.x<t.next.x?t:t.next,h===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,f;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Ar(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),ao(t,i)&&(f<u||f===u&&(t.x>s.x||t.x===s.x&&k1(s,t)))&&(s=t,u=f)),t=t.next;while(t!==a);return s}function k1(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function V1(i,e,t,n){let s=i;do s.z===0&&(s.z=C0(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,H1(s)}function H1(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function C0(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function G1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ar(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function W1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!q1(i,e)&&(ao(i,e)&&ao(e,i)&&X1(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||ua(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ua(i,e){return i.x===e.x&&i.y===e.y}function hl(i,e,t,n){let s=Yo(Bt(i,e,t)),r=Yo(Bt(i,e,n)),o=Yo(Bt(t,n,i)),a=Yo(Bt(t,n,e));return!!(s!==r&&o!==a||s===0&&jo(i,t,e)||r===0&&jo(i,n,e)||o===0&&jo(t,i,n)||a===0&&jo(t,e,n))}function jo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yo(i){return i>0?1:i<0?-1:0}function q1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hl(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ao(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function X1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function dl(i,e){let t=new R0(i.i,i.x,i.y),n=new R0(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function nl(i,e,t,n){let s=new R0(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function co(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function R0(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function j1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];il(e),sl(n,e);let o=e.length;t.forEach(il);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,sl(n,t[c]);let a=I1.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function il(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function sl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ns=class i extends bt{constructor(e=new It([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Y1,b,y=!1,R,L,C,T;_&&(b=_.getSpacedPoints(u),y=!0,h=!1,R=_.computeFrenetFrames(u,!1),L=new V,C=new V,T=new V),h||(g=0,d=0,p=0,m=0);let M=a.extractPoints(l),E=M.shape,S=M.holes;if(!Cs.isClockWise(E)){E=E.reverse();for(let ne=0,le=S.length;ne<le;ne++){let fe=S[ne];Cs.isClockWise(fe)&&(S[ne]=fe.reverse())}}let w=Cs.triangulateShape(E,S),D=E;for(let ne=0,le=S.length;ne<le;ne++){let fe=S[ne];E=E.concat(fe)}function O(ne,le,fe){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(le,fe)}let Y=E.length,te=w.length;function W(ne,le,fe){let Ae,z,$,re=ne.x-le.x,ve=ne.y-le.y,U=fe.x-ne.x,F=fe.y-ne.y,N=re*re+ve*ve,B=re*F-ve*U;if(Math.abs(B)>Number.EPSILON){let k=Math.sqrt(N),Q=Math.sqrt(U*U+F*F),X=le.x-ve/k,ue=le.y+re/k,pt=fe.x-F/Q,We=fe.y+U/Q,ft=((pt-X)*F-(We-ue)*U)/(re*F-ve*U);Ae=X+re*ft-ne.x,z=ue+ve*ft-ne.y;let at=Ae*Ae+z*z;if(at<=2)return new ye(Ae,z);$=Math.sqrt(at/2)}else{let k=!1;re>Number.EPSILON?U>Number.EPSILON&&(k=!0):re<-Number.EPSILON?U<-Number.EPSILON&&(k=!0):Math.sign(ve)===Math.sign(F)&&(k=!0),k?(Ae=-ve,z=re,$=Math.sqrt(N)):(Ae=re,z=ve,$=Math.sqrt(N/2))}return new ye(Ae/$,z/$)}let j=[];for(let ne=0,le=D.length,fe=le-1,Ae=ne+1;ne<le;ne++,fe++,Ae++)fe===le&&(fe=0),Ae===le&&(Ae=0),j[ne]=W(D[ne],D[fe],D[Ae]);let Z=[],H,K=j.concat();for(let ne=0,le=S.length;ne<le;ne++){let fe=S[ne];H=[];for(let Ae=0,z=fe.length,$=z-1,re=Ae+1;Ae<z;Ae++,$++,re++)$===z&&($=0),re===z&&(re=0),H[Ae]=W(fe[Ae],fe[$],fe[re]);Z.push(H),K=K.concat(H)}for(let ne=0;ne<g;ne++){let le=ne/g,fe=d*Math.cos(le*Math.PI/2),Ae=p*Math.sin(le*Math.PI/2)+m;for(let z=0,$=D.length;z<$;z++){let re=O(D[z],j[z],Ae);Ue(re.x,re.y,-fe)}for(let z=0,$=S.length;z<$;z++){let re=S[z];H=Z[z];for(let ve=0,U=re.length;ve<U;ve++){let F=O(re[ve],H[ve],Ae);Ue(F.x,F.y,-fe)}}}let ie=p+m;for(let ne=0;ne<Y;ne++){let le=h?O(E[ne],K[ne],ie):E[ne];y?(C.copy(R.normals[0]).multiplyScalar(le.x),L.copy(R.binormals[0]).multiplyScalar(le.y),T.copy(b[0]).add(C).add(L),Ue(T.x,T.y,T.z)):Ue(le.x,le.y,0)}for(let ne=1;ne<=u;ne++)for(let le=0;le<Y;le++){let fe=h?O(E[le],K[le],ie):E[le];y?(C.copy(R.normals[ne]).multiplyScalar(fe.x),L.copy(R.binormals[ne]).multiplyScalar(fe.y),T.copy(b[ne]).add(C).add(L),Ue(T.x,T.y,T.z)):Ue(fe.x,fe.y,f/u*ne)}for(let ne=g-1;ne>=0;ne--){let le=ne/g,fe=d*Math.cos(le*Math.PI/2),Ae=p*Math.sin(le*Math.PI/2)+m;for(let z=0,$=D.length;z<$;z++){let re=O(D[z],j[z],Ae);Ue(re.x,re.y,f+fe)}for(let z=0,$=S.length;z<$;z++){let re=S[z];H=Z[z];for(let ve=0,U=re.length;ve<U;ve++){let F=O(re[ve],H[ve],Ae);y?Ue(F.x,F.y+b[u-1].y,b[u-1].x+fe):Ue(F.x,F.y,f+fe)}}}pe(),Ge();function pe(){let ne=s.length/3;if(h){let le=0,fe=Y*le;for(let Ae=0;Ae<te;Ae++){let z=w[Ae];st(z[2]+fe,z[1]+fe,z[0]+fe)}le=u+g*2,fe=Y*le;for(let Ae=0;Ae<te;Ae++){let z=w[Ae];st(z[0]+fe,z[1]+fe,z[2]+fe)}}else{for(let le=0;le<te;le++){let fe=w[le];st(fe[2],fe[1],fe[0])}for(let le=0;le<te;le++){let fe=w[le];st(fe[0]+Y*u,fe[1]+Y*u,fe[2]+Y*u)}}n.addGroup(ne,s.length/3-ne,0)}function Ge(){let ne=s.length/3,le=0;nt(D,le),le+=D.length;for(let fe=0,Ae=S.length;fe<Ae;fe++){let z=S[fe];nt(z,le),le+=z.length}n.addGroup(ne,s.length/3-ne,1)}function nt(ne,le){let fe=ne.length;for(;--fe>=0;){let Ae=fe,z=fe-1;z<0&&(z=ne.length-1);for(let $=0,re=u+g*2;$<re;$++){let ve=Y*$,U=Y*($+1),F=le+Ae+ve,N=le+z+ve,B=le+z+U,k=le+Ae+U;ot(F,N,B,k)}}}function Ue(ne,le,fe){c.push(ne),c.push(le),c.push(fe)}function st(ne,le,fe){vt(ne),vt(le),vt(fe);let Ae=s.length/3,z=v.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);qe(z[0]),qe(z[1]),qe(z[2])}function ot(ne,le,fe,Ae){vt(ne),vt(le),vt(Ae),vt(le),vt(fe),vt(Ae);let z=s.length/3,$=v.generateSideWallUV(n,s,z-6,z-3,z-2,z-1);qe($[0]),qe($[1]),qe($[3]),qe($[1]),qe($[2]),qe($[3])}function vt(ne){s.push(c[ne*3+0]),s.push(c[ne*3+1]),s.push(c[ne*3+2])}function qe(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Z1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new oa[s.type]().fromJSON(s)),new i(n,e.options)}},Y1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new ye(r,o),new ye(a,c),new ye(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],m=e[r*3],g=e[r*3+1],_=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ye(o,1-c),new ye(l,1-f),new ye(h,1-p),new ye(m,1-_)]:[new ye(a,1-c),new ye(u,1-f),new ye(d,1-p),new ye(g,1-_)]}};function Z1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var lo=class i extends bt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],f=e,h=(t-e)/s,d=new V,p=new ye;for(let m=0;m<=s;m++){for(let g=0;g<=n;g++){let _=r+g/n*o;d.x=f*Math.cos(_),d.y=f*Math.sin(_),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let m=0;m<s;m++){let g=m*(n+1);for(let _=0;_<n;_++){let v=_+g,b=v,y=v+n+1,R=v+n+2,L=v+1;a.push(b,y,L),a.push(y,R,L)}}this.setIndex(a),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Cn=class i extends bt{constructor(e=new It([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(r,3)),this.setAttribute("uv",new Ze(o,2));function l(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;Cs.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,_=p.length;g<_;g++){let v=p[g];Cs.isClockWise(v)===!0&&(p[g]=v.reverse())}let m=Cs.triangulateShape(d,p);for(let g=0,_=p.length;g<_;g++){let v=p[g];d=d.concat(v)}for(let g=0,_=d.length;g<_;g++){let v=d[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,_=m.length;g<_;g++){let v=m[g],b=v[0]+f,y=v[1]+f,R=v[2]+f;n.push(b,y,R),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return J1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function J1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var is=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new V,h=new V,d=[],p=[],m=[],g=[];for(let _=0;_<=n;_++){let v=[],b=_/n,y=0;_===0&&o===0?y=.5/t:_===n&&c===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let L=R/t;f.x=-e*Math.cos(s+L*r)*Math.sin(o+b*a),f.y=e*Math.cos(o+b*a),f.z=e*Math.sin(s+L*r)*Math.sin(o+b*a),p.push(f.x,f.y,f.z),h.copy(f).normalize(),m.push(h.x,h.y,h.z),g.push(L+y,1-b),v.push(l++)}u.push(v)}for(let _=0;_<n;_++)for(let v=0;v<t;v++){let b=u[_][v+1],y=u[_][v],R=u[_+1][v],L=u[_+1][v+1];(_!==0||o>0)&&d.push(b,y,L),(_!==n-1||c<Math.PI)&&d.push(y,R,L)}this.setIndex(d),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(m,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hi=class i extends bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new V,f=new V,h=new V;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let m=p/s*r,g=d/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(m),f.y=(e+t*Math.cos(g))*Math.sin(m),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(m),u.y=e*Math.sin(m),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let m=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,_=(s+1)*(d-1)+p,v=(s+1)*d+p;o.push(m,g,v),o.push(g,_,v)}this.setIndex(o),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ca=class i extends bt{constructor(e=new sa(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,c=new V,l=new ye,u=new V,f=[],h=[],d=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Ze(f,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(d,2));function m(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),v(),_()}function g(b){u=e.getPointAt(b/t,u);let y=o.normals[b],R=o.binormals[b];for(let L=0;L<=s;L++){let C=L/s*Math.PI*2,T=Math.sin(C),M=-Math.cos(C);c.x=M*y.x+T*R.x,c.y=M*y.y+T*R.y,c.z=M*y.z+T*R.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function _(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){let R=(s+1)*(b-1)+(y-1),L=(s+1)*b+(y-1),C=(s+1)*b+y,T=(s+1)*(b-1)+y;p.push(R,L,T),p.push(L,C,T)}}function v(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)l.x=b/t,l.y=y/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new oa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Is=class extends Qo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Au,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Zo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Pr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},P0=class extends Pr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ic:r=e,a=2*t-n;break;case Lc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ic:o=e,c=2*n-t;break;case Lc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),m=p*p,g=m*p,_=-h*g+2*h*m-h*p,v=(1+h)*g+(-1.5-2*h)*m+(-.5+h)*p+1,b=(-1-d)*g+(1.5+d)*m+.5*p,y=d*g-d*m;for(let R=0;R!==a;++R)r[R]=_*o[u+R]+v*o[l+R]+b*o[c+R]+y*o[f+R];return r}},I0=class extends Pr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}},L0=class extends Pr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ti=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zo(t,this.TimeBufferType),this.values=Zo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zo(e.times,Array),values:Zo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new L0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new I0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new P0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $o:t=this.InterpolantFactoryMethodDiscrete;break;case g0:t=this.InterpolantFactoryMethodLinear;break;case qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return g0;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&$1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let m=t[f+p];if(m!==t[h+p]||m!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=g0;var Js=class extends Ti{constructor(e,t,n){super(e,t,n)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=$o;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var U0=class extends Ti{};U0.prototype.ValueTypeName="color";var D0=class extends Ti{};D0.prototype.ValueTypeName="number";var N0=class extends Pr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)ci.slerpFlat(r,0,o,l-a,o,l,c);return r}},la=class extends Ti{InterpolantFactoryMethodLinear(e){return new N0(this.times,this.values,this.getValueSize(),e)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends Ti{constructor(e,t,n){super(e,t,n)}};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=$o;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var F0=class extends Ti{};F0.prototype.ValueTypeName="vector";var z0=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null}}},K1=new z0,O0=class{constructor(e){this.manager=e!==void 0?e:K1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};O0.DEFAULT_MATERIAL_NAME="__DEFAULT";var H0="\\[\\]\\.:\\/",Q1=new RegExp("["+H0+"]","g"),G0="[^"+H0+"]",ed="[^"+H0.replace("\\.","")+"]",td=/((?:WC+[\/:])*)/.source.replace("WC",G0),nd=/(WCOD+)?/.source.replace("WCOD",ed),id=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",G0),sd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",G0),rd=new RegExp("^"+td+nd+id+sd+"$"),od=["material","materials","bones","map"],B0=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q1,"")}static parseTrackName(e){let t=rd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);od.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=B0;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wp=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rl);var uo=new V;function xi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;uo.copy(e),uo[n]=0,uo.normalize();let l=.5*o/(o+a),u=1-uo.angleTo(i)/c;return Math.sign(uo[t])===1?u*l:a/(o+a)+l+l*(1-u)}var fa=class extends di{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,d=u.length/6,p=new V,m=.5/s;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=l.x*Math.sign(a.x)+c.x*r,u[g+1]=l.y*Math.sign(a.y)+c.y*r,u[g+2]=l.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/d)){case 0:p.set(1,0,0),h[_+0]=xi(p,c,"z","y",r,n),h[_+1]=1-xi(p,c,"y","z",r,t);break;case 1:p.set(-1,0,0),h[_+0]=1-xi(p,c,"z","y",r,n),h[_+1]=1-xi(p,c,"y","z",r,t);break;case 2:p.set(0,1,0),h[_+0]=1-xi(p,c,"x","z",r,e),h[_+1]=xi(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),h[_+0]=1-xi(p,c,"x","z",r,e),h[_+1]=1-xi(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),h[_+0]=1-xi(p,c,"x","y",r,e),h[_+1]=1-xi(p,c,"y","x",r,t);break;case 5:p.set(0,0,-1),h[_+0]=xi(p,c,"x","y",r,e),h[_+1]=1-xi(p,c,"y","x",r,t);break}}};var{sin:P,cos:q,sqrt:Pn,abs:Lt,max:Ke,min:Ls,PI:G,exp:fo,pow:ha}=Math,me=2*G,hn=(i,e=0,t=1)=>Ke(e,Ls(t,i)),_t=(i,e,t)=>i+(e-i)*t,Te=(i=0,e=0,t=0)=>new V(i,e,t);function Xe(i){return i=hn(i),i*i*(3-2*i)}var Us=(i,e)=>Math.sign(i)*ha(Lt(i),e);function be(i,e="",t=0,n=0,s=0){let r=new Ps;return r.position.set(t,n,s),r.name=e,i?.add(r),r}var da=new Is({vertexColors:!0,roughness:.82});function Pe(i,e,t,n=0,s=0,r=0){e.index||e.setIndex(Array.from({length:e.attributes.position.count},(l,u)=>u)),e.attributes.normal||e.computeVertexNormals(),e.deleteAttribute("uv"),e.clearGroups();let o=e.attributes.position,a=new Float32Array(o.count*3);if(typeof t=="function")for(let l=0;l<o.count;l++)t(o.getX(l),o.getY(l),o.getZ(l),l).toArray(a,l*3);else{let l=new Je(t);for(let u=0;u<o.count;u++)l.toArray(a,u*3)}e.setAttribute("color",new kt(a,3));let c=new Si(e,da);return c.position.set(n,s,r),i.add(c),c}var Ks=1;function W0(i,e){let t=Ks;try{return Ks=i,e()}finally{Ks=t}}var Qs=(i,e)=>Ks===1?i:Math.max(e,Math.round(i*Ks));function I(i,e,t,n,s,r,o=r,a=r,c=14){c=Qs(c,6);let l=new is(1,c,Ke(Ks<.6?4:6,Math.floor(c*.67)));return l.scale(r,o,a),Pe(i,l,e,t,n,s)}function x(i,e,t,n,s,r,o,a,c=0){return Pe(i,c&&Ks>.64?new fa(r,o,a,1,c):new di(r,o,a),e,t,n,s)}function je(i,e,t,n,s,r,o,a=28,c=me){return Pe(i,new Hi(r,o,Qs(7,4),Qs(a,9),c),e,t,n,s)}function gt(i,e,t,n=!0,s=new bt){let r=n?i:i+1,o=s.attributes.position?.array||new Float32Array(r*(e+1)*3);for(let a=0,c=0;a<=e;a++)for(let l=0;l<r;l++,c+=3){let u=t(l/i,a/e,l,a);o[c]=u[0],o[c+1]=u[1],o[c+2]=u[2]}if(!s.index){let a=[];for(let c=0;c<e;c++)for(let l=0;l<i;l++){let u=r*c+l,f=r*c+(l+1)%r;a.push(u,f,u+r,f,f+r,u+r)}s.setIndex(a),s.setAttribute("position",new kt(o,3))}return s.attributes.position.needsUpdate=!0,s.computeVertexNormals(),s}function Gi(i,e){let t=i.length-1,n=hn(e)*t,s=Ls(t-1,Math.floor(n)),r=n-s,o=i[Ke(0,s-1)],a=i[s],c=i[s+1],l=i[Ls(t,s+2)];return a.map((u,f)=>{let h=c[f],d=(h-o[f])*.5,p=(l[f]-u)*.5;return u+r*(d+r*(3*(h-u)-2*d-p+r*(2*(u-h)+d+p)))})}function ee(i,e,t,n=28,s=2,r=1,o=null){n=Qs(n,8),s=Qs(s,1);let a=t.map(([f,h,d=h,p=0,m=0])=>[f,h,d,p,m]),c=(a.length-1)*s,l=Array.from({length:c+1},(f,h)=>Gi(a,h/c)),u=gt(n,c,(f,h,d,p)=>{let[m,g,_,v,b]=l[p],y=me*f,R=[b+Ke(1e-5,g)*Us(P(y),r),m,v+Ke(1e-5,_)*Us(q(y),r)];return o?o(...R,y,h):R});return Pe(i,u,e)}function Qe(i,e,t,n=[0,0,1],s=10,r=3){s=Qs(s,4),r=Qs(r,1);let o=t.map(([f,h,d,p,m=p])=>[f,h,d,p,m]),a=(o.length-1)*r,c=Array.from({length:a+1},(f,h)=>Gi(o,h/a)),l=Te(...n).normalize(),u=c.map((f,h)=>{let d=Te(...c[Ls(a,h+1)]).sub(Te(...c[Ke(0,h-1)])).normalize();Lt(d.dot(l))>.999&&(l=Lt(d.x)<.95?Te(1,0,0):Te(0,1,0));let p=Te().crossVectors(d,l).normalize(),m=Te().crossVectors(p,d).normalize();return l=m,[p,m]});return Pe(i,gt(s,a,(f,h,d,p)=>{let[m,g,_,v,b]=c[p],[y,R]=u[p],L=P(me*f)*Ke(1e-5,v),C=q(me*f)*Ke(1e-5,b);return[m+y.x*L+R.x*C,g+y.y*L+R.y*C,_+y.z*L+R.z*C]}),e)}function ce(i,e,t,n=.003,s=8,r=2){return Qe(i,e,t.map(o=>[...o,n]),[0,0,1],s,r)}function Ei(i){for(let l of i.children.slice())l.isGroup&&Ei(l);let e=i.children.filter(l=>l.isMesh&&!l.userData.flex);if(!e.length)return;let t=0,n=0;for(let l of e)t+=l.geometry.attributes.position.count,n+=l.geometry.index.count;let s=new bt;for(let l of["position","normal","color"])s.setAttribute(l,new kt(new Float32Array(3*t),3));let r=new(t>65535?Uint32Array:Uint16Array)(n),o=0,a=0;for(let l of e){l.updateMatrix(),l.geometry.applyMatrix4(l.matrix);let u=l.geometry;for(let f in s.attributes)s.attributes[f].array.set(u.attributes[f].array,3*a);for(let f of u.index.array)r[o++]=f+a;a+=u.attributes.position.count,i.remove(l),u.dispose()}s.setIndex(new kt(r,1));let c=new Si(s,da);c.name=i.name+"_malla",i.add(c)}function pa(i,e,t,n){let s=Pe(i,e,t);return s.frustumCulled=!1,s.userData.flex=!0,s.name=n,s}function ss(i,e){let{position:t,color:n}=i.geometry.attributes,s=new Je;for(let r=0;r<t.count;r++)e(s.fromBufferAttribute(n,r),t.getX(r),t.getY(r),t.getZ(r),r).toArray(n.array,r*3);return i}var xa="#103b46",gn="#ffba39",In="#1f3649",tr="#e0f3dc",er="#102a36",xl="#fff1dc",gl="#12635c",ma="#0b524e",ga="#edc28b";function ho(i){return i.perfil?.oficio==="operador"||i.perfil?.oficio==="libreria"}var pl=[{tipo:"polo",contraste:"#18616b",pantalon:"#2f4254",manga:"corta",banda:.219},{tipo:"polar",contraste:"#247078",pantalon:"#2e4553",manga:"larga",banda:.191},{tipo:"cargo",contraste:"#245565",pantalon:"#374856",manga:"corta",banda:.209},{tipo:"parka",contraste:"#23585a",pantalon:"#24354a",manga:"larga",banda:.202},{tipo:"lluvia",contraste:"#17616b",pantalon:"#324759",manga:"larga",banda:.154},{tipo:"camisa",contraste:"#277074",pantalon:"#42525a",manga:"vuelta",banda:.207},{tipo:"aviador",contraste:"#295463",pantalon:"#293f4a",manga:"larga",banda:.237},{tipo:"chaleco",contraste:"#1b6569",pantalon:"#314051",manga:"larga",banda:.191},{tipo:"jardinera",contraste:"#2b6567",pantalon:"#20424c",manga:"vuelta",banda:.201},{tipo:"pista",contraste:"#207783",pantalon:"#253648",manga:"larga",banda:.176}],ad={tipo:"delantal",contraste:gl,pantalon:"#29374a",manga:"vuelta"},po=i=>i.perfil.oficio==="libreria"?ad:pl[i.perfil.variante]||pl[0];function ml(i,e,t,n,s,r,o,a){let c=new It;c.moveTo(23,-3),c.lineTo(59,-3),c.quadraticCurveTo(79,-3,79,-23),c.lineTo(79,-59),c.quadraticCurveTo(79,-79,59,-79),c.lineTo(23,-79),c.quadraticCurveTo(3,-79,3,-59),c.lineTo(3,-23),c.quadraticCurveTo(3,-3,23,-3);let l=new $n;l.moveTo(27,-20),l.quadraticCurveTo(20,-20,20,-27),l.lineTo(20,-55),l.quadraticCurveTo(20,-62,27,-62),l.lineTo(55,-62),l.quadraticCurveTo(62,-62,62,-55),l.lineTo(62,-27),l.quadraticCurveTo(62,-20,55,-20),l.lineTo(48,-20),l.lineTo(48,-37),l.lineTo(41,-33),l.lineTo(34,-37),l.lineTo(34,-20),l.closePath(),c.holes.push(l);let u=new It;u.moveTo(39,-48),u.lineTo(62,-48),u.lineTo(91,-82),u.lineTo(68,-82),u.closePath();for(let[f,h,d]of[[c,"#ffffff",.006],[u,gn,.0095]]){let p=new Cn(f,o?5:2),m=p.attributes.position;for(let g=0;g<m.count;g++){let _=t+r*(m.getX(g)-47)*s/88,v=n+(m.getY(g)+42)*s/88;m.setXYZ(g,_,v,r*(e(_,v)+a+d))}p.computeVertexNormals(),Pe(i,p,h)}}function _l(i,e,t){let{tipo:n,contraste:s,pantalon:r,banda:o}=po(t),{medio:a,lejano:c}=t.perfil,l=!a&&!c,u=n==="delantal",f=u||n==="jardinera",h=n==="chaleco"||n==="parka",d=(e?1.09:1)*(h?1.047:1),p=(e?1.065:1)*(h?1.04:1),m=c?12:a?22:38;ee(i,r,[[-.089,.066,.058],[-.049,.17,.115],[-.01,.201,.145],[.091,.2,.147],[.128,.159,.119]],30,2,.88),ee(i,t.skin,[[.42,.097,.096],[.51,.079,.074],[.593,.075,.07],[.64,.068,.063]],22,2);let g=[[0,.176,.138],[.014,.202,.154],[.049,.212,.161],[.077,.22,.169],[.119,.221,.171],[.188,.211,.164],[.243,.208,.16],[.305,.212,.163],[.359,.217,.162],[.401,.221,.155],[.428,.223,.144],[.452,.215,.134],[.472,.195,.12],[.489,.16,.107],[.501,.126,.095],[.505,.073,.072]];function _(A){let w=1;for(;w<g.length-1&&A>g[w][0];)w++;let D=g[w-1],O=g[w],Y=hn((A-D[0])/(O[0]-D[0]));return[d*_t(D[1],O[1],Y),p*_t(D[2],O[2],Y)]}function v(A,w){let[D,O]=_(w);return O*Math.sqrt(Ke(0,1-(A/D)**2))}function b(A,w,D,O=0,Y=G,te=0){let W=[w,...g.map(H=>H[0]).filter(H=>H>w&&H<D),D],j=Math.ceil(m*Y/G),Z=gt(j,W.length-1,(H,K,ie,pe)=>{let Ge=W[pe],nt=(2*H-1)*Y+te,[Ue,st]=_(Ge);return[(Ue+O)*P(nt),Ge,(st+O)*q(nt)]},Y===G);return Pe(i,Z,A)}function y(A,w,D,O,Y,te=.005,W=1){return Pe(i,gt(c?3:7,Y>.06?4:1,(j,Z)=>{let H=w+W*(j-.5)*O,K=D+(Z-.5)*Y;return[H,K,W*(v(H,K)+te)]},!1),A)}function R(A,w,D,O,Y=.009){I(i,A,w,D,v(w,D)+Y,O,O,.004,10)}function L(A,w,D,O=.005,Y=1){ce(i,A,w.map(([te,W])=>[te,W,Y*(v(te,W)+O)]),D,7,2)}let C=b(u?xl:f?s:xa,0,.505);ss(C,(A,w,D)=>A.multiplyScalar(.78+.22*Xe(D/.1)-.26*Xe((D-.392)/.115)));let T=je(i,u?"#e9c89d":er,0,.496,0,.089,.014,28);if(T.rotation.x=G/2-.2,n==="polo"||n==="camisa"||u)for(let A of[-1,1])Qe(i,u?"#ffe4b4":s,[[.141*A,.475,.018,.015],[.102*A,.489,.078,.041,.023],[.08*A,.462,.117,.041,.013],[.06*A,.427,.148,.021,.009],[.049*A,.416,.152,.001]],[0,0,1],12,3);else if(n==="lluvia"){I(i,s,0,.408,-.123,.187,.105,.116,23);let A=je(i,xa,0,.478,-.031,.13,.034,29);A.rotation.x=G/2-.26,A.scale.x=1.12,l&&ce(i,gn,[[-.156,.405,-.182],[-.09,.385,-.229],[0,.375,-.235],[.09,.385,-.229],[.156,.405,-.182]],.004)}else f||(ee(i,s,[[.447,.125,.132],[.467,.135,.141],[.504,.133,.124],[.518,.118,.114],[.517,.09,.089]],28,2),l&&ee(i,er,[[.506,.133,.125],[.513,.131,.121]],28,1));if(f){let A=u?gl:xa;b(A,0,.206,.008,u?1.33:G),b(A,.195,.412,.008,.773),u||b(A,.195,.412,.008,.773,G),b(A,.105,.145,.011);for(let w of[-1,1]){let D=[[.113*w,.39,.139],[.121*w,.45,.123],[.135*w,.489,.079],[.135*w,.504,0],[.135*w,.489,-.079]];if(u)for(let O=0;O<12;O++){let Y=_t(.123,-.124,O/11)*w,te=_t(.466,.126,O/11);D.push([Y,te,-v(Y,te)-.009-(w===1?.008:0)])}else D.push([.121*w,.45,-.123],[.113*w,.39,-.139]);Qe(i,A,D.map(O=>[...O,.02,.008]),[0,0,1],10,2),R(gn,.113*w,.398,.012,.016)}if(u){if(y(ma,0,.178,.242,.099,.021),y(ga,0,.224,.234,.006,.025),y("#fff1cf",0,.336,.153,.062,.016),c&&y(ma,0,.336,.068,.01,.021),!c){for(let w of[[[-.045,.353],[-.045,.32],[-.025,.32]],[[-.013,.344],[-.013,.32]],[[-.016,.35],[-.009,.358]],[[.001,.319],[.018,.353],[.034,.319]],[[.008,.331],[.029,.331]]])L(ma,w,.0032,.02);for(let[w,D]of[[-.087,"#eb7959"],[-.065,"#edc28b"]])L(D,[[w,.223],[w-.006,.262]],.007,.016),R(ma,w-.006,.262,.006,.018);L(ga,[[.046,.134],[.046,.214]],.002,.025)}return}}else{if(b(er,.014,n==="aviador"?.077:.053,.004),(n==="polar"||n==="aviador"||n==="pista")&&b(s,.418,.49,.004),h&&l){for(let A of[.112,.265,.401])b(er,A,A+.006,.003);for(let A of[.072,.139,.276,.417])b(s,A,A+.004,.003)}if(n==="pista"||n==="lluvia")for(let A of[-1,1])L(s,[[.143*A,.056],[.174*A,.167],[.169*A,.252],[.176*A,.336],[.156*A,.451]],.021),l&&L(tr,[[.146*A,.256],[.156*A,.337],[.14*A,.449]],.004,.009)}let M=f?.015:.007,E=n==="lluvia"||n==="cargo"||n==="pista";if(b(gn,o-.019,o+.019,M),c||b(tr,o-.004,o+.004,M+.0017),E&&b(gn,o+.032,o+.044,M),n==="camisa"||n==="polo"){let A=n==="camisa"?.055:.323;if(y(s,0,(A+.461)*.5,.029,.461-A,.009),!c)for(let w=.418;w>A;w-=.07)R("#fff0c7",0,w,.007,.013)}else if(!f){let w=[[0,.034],[0,.085],[0,.145],[0,.225],[0,.32],[0,.4],[0,.428],[0,n==="lluvia"?.453:.477]];L(er,w,.011,.009),l&&L("#669297",w,.0026,.019),c||(R(gn,0,.413,.009,.024),x(i,gn,0,.394,v(0,.394)+.021,.013,.032,.008))}if(!c)for(let A of[-1,1])if(n==="cargo"||f||n==="camisa"){let w=.094*A;y(s,w,.119,.121,.112,.016),y(er,w,.146,.123,.024,.018),y("#39717a",w,.151,.125,.028,.021),l&&R(gn,w,.147,.005,.025)}else{let w=[[.081*A,o-.039],[.115*A,o-.072],[.152*A,o-.095]];L(er,w,.011),l&&L(s,w,.004,.014)}ml(i,v,.098,.344,.079,1,l,f?.011:0),ml(i,v,0,n==="lluvia"?.259:.334,n==="lluvia"?.106:.144,-1,l,f?.011:0);let S=f?-.074:-.095;if(y("#fff5db",S,.336,.075,.088,M+.006),y(gn,S,.368,.076,.024,M+.009),c&&y("#55797e",S,.33,.047,.021,M+.009),!c&&(y("#55797e",S,.387,.02,.029,M+.013),R(tr,S,.391,.004,M+.017),y("#86c9bc",S-.014,.332,.029,.036,M+.009),y(In,S+.017,.343,.025,.006,M+.009),y("#6c979d",S+.016,.328,.021,.005,M+.009),l)){R(t.skin,S-.014,.334,.009,M+.011),y(In,S-.014,.319,.024,.008,M+.011);for(let A=0;A<9;A++)y(In,S-.026+A*.0065,.304,A%3===1?.004:.002,.009,M+.009)}}function vl(i,e,t){let{tipo:n,contraste:s,pantalon:r,manga:o}=po(e),a=n==="delantal",c=n==="cargo"||n==="parka"||n==="jardinera";if(!i){let f=r,h=c?In:f;t(-.09,.066,f,.59),t(-.053,.09,f,.78,1.18),t(.024,.105,f,.77,1.26),t(.112,.105,f,.9,1.25),t(.231,.098,f,1,1.19),t(.346,.09,f,1,1.1),t(.404,.086,f),t(.406,.086,h,.88),t(.44,.085,h),t(.482,.083,h,.92),t(.523,.085,h),t(.572,.084,h),t(.604,.083,h),t(.607,.083,f,.92),t(.679,.082,f),a||(t(.711,.081,f),t(.713,.082,gn),t(.74,.082,gn),t(.742,.082,tr),t(.757,.081,tr),t(.759,.081,f)),t(.798,.078,f),t(.843,.08,f),t(.868,.073,f,.86),t(.877,.078,a?"#476079":In),t(.925,.078,a?"#476079":In),t(.932,.068,In,.77),t(.94,.054,In,.7),t(.995,.051,In);return}let l=a?xl:["cargo","chaleco","jardinera","aviador","pista"].includes(n)?s:xa,u=a?"#e7bf93":gn;if(t(-.17,.001,l,.9),t(-.156,.039,l),t(-.127,.066,l),t(-.083,.085,l),t(-.034,.093,l),t(.012,.096,l),t(.07,.095,l),t(.138,.089,l),t(.188,.086,l),a||(t(.19,.086,u),t(.235,.085,u),t(.237,.085,tr),t(.252,.085,tr),t(.254,.085,l)),t(.282,.084,l),o==="corta"?(t(.302,.085,l),t(.306,.085,s),t(.348,.085,s),t(.351,.069,s,.69),t(.354,.066,e.skin,.7),t(.396,.062,e.skin)):(t(.367,.077,l),t(.425,.081,l),t(.463,.074,l,.89),o==="vuelta"&&(t(.469,.081,u),t(.493,.082,u),t(.496,.082,a?"#ffe4b7":s),t(.535,.08,a?"#ffe4b7":s),t(.54,.067,l,.76),t(.544,.066,e.skin,.72))),o==="larga")t(.503,.073,l,.94),t(.56,.078,l),t(.596,.075,l),t(.636,.079,l),t(.715,.077,l),t(.795,.073,l),t(.837,.077,l),t(.856,.068,l,.84);else if(o==="corta"&&t(.5,.061,e.skin),t(.596,.066,e.skin),t(.66,.064,e.skin),t(.77,.053,e.skin),t(.856,.047,e.skin),a){t(.91,.044,e.skin),t(.974,.044,e.skin);return}t(.859,.059,In,.79),t(.878,.061,In),t(.891,.06,In),t(.893,.06,gn),t(.91,.059,gn),t(.912,.059,In),t(.946,.055,In),t(.967,.05,In),t(.987,.041,In,.83)}function yl(i,e,t,n){let{medio:s,lejano:r}=n.perfil,{tipo:o}=po(n),a=o==="delantal",c=a?"#9c5d46":o==="cargo"||o==="jardinera"?"#78513c":"#293b49",l=a?"#613c38":"#162733",u=a?"#ffc999":"#49616c",f=!s&&!r,h=t?1.08:1,d=(p,m,g)=>[h*p*(.977+.05*P((g+.049)*19)),m+Ke(0,g-.117)**2*2.81,g*h];for(let[p,m]of[[l,[[-.096,.001,.001,.045],[-.096,.069,.13,.045],[-.093,.078,.146,.046],[-.073,.082,.151,.047]]],[u,[[-.075,.082,.151,.047],[-.061,.084,.152,.047],[-.055,.081,.147,.047]]],[c,[[-.058,.082,.15,.047],[-.029,.081,.148,.047],[-.007,.078,.121,.022],[.018,.074,.097,.004],[.051,.072,.082,-.004],[.071,.07,.079,-.003]]],[l,[[.043,.074,.085,-.004],[.064,.076,.084,-.005],[.073,.073,.081,-.006],[.078,.047,.059,0]]]])ee(i,p,m,26,2,.78,d);if(!r&&(I(i,a?"#b16e51":l,0,-.036,.149*h,.076*h,.03,.055*h,18),x(i,a?ga:gn,0,.05,-.092*h,.029,.049,.011),!!f)){for(let p=0;p<4;p++){let m=(.074+p*.016)*h,g=.042-p*.014;ce(i,a?"#ffe2b4":p===0?gn:"#8b9c9f",[[-.04*h,g-.006,m],[0,g,m+.009],[.04*h,g-.006,m]],.0045,6,3)}Qe(i,a?ga:gn,[[.072*h*e,.026,-.038,.003],[.076*h*e,.013,-.011,.01,.005],[.079*h*e,-.016,.037,.01,.005],[.08*h*e,-.034,.096,.001]],[e,0,0],8,3);for(let p=0;p<5;p++)x(i,l,0,-.085,-.045+.039*p,.159*h,.019,.016)}}var cd={Casual:["capucha camisa polera peto chaqueta chaleco jardinera su\xE9ter buzo polo","JSLTJAPJCL","VVLTRMVLTV"],Cotel\u00E9:["chaqueta chaleco camisa parka polera peto jardinera su\xE9ter capucha polo","JTLPSCPJAL","VMVBRBMVTV"],Verano:["camisa musculosa polera jardinera polo peto ancha deportiva buzo chaleco","SCISLSCIAL","SVRSVSLRTV"],Chill:["su\xE9ter capucha ancha chaleco peto polera buzo jardinera polo camisa","APLJCTALPS","LVLMVVRLMS"],Grunge:["camisa ancha peto capucha chaqueta polera chaleco jardinera motera su\xE9ter","JLCATJSPTL","BVVBHVBMBV"],Rock:["motera polera peto camisa chaqueta ancha sastre musculosa su\xE9ter capucha","TTJSLCTIRT","BHVBHVMBHB"],Metal:["peto motera ancha musculosa polera chaqueta capucha camisa buzo sastre","PTCITPALJT","BBHVBBHVBH"],Urbano:["capucha ancha buzo peto chaqueta polera deportiva camisa parka jardinera","LACPSLJCPA","HRVHVRHVBR"],T\u00E9cnico:["parka peto buzo chaqueta polo deportiva capucha camisa ancha polera","PACPSIATCL","BRRBLRHMRV"],G\u00F3tico:["sastre chaleco motera su\xE9ter camisa peto polera chaqueta ancha capucha","TRJRTLTART","BMBHMBMBHV"],Escenario:["chaqueta sastre musculosa motera deportiva polera camisa chaleco buzo peto","RLTJISTRAP","HMBHVRMHVB"],Lector:["chaleco su\xE9ter sastre camisa jardinera polo peto capucha chaqueta polera","JTRLPJSPAL","MMMVMMMLVV"],Deportivo:["deportiva buzo musculosa polera polo capucha parka peto ancha chaqueta","IASCITPASJ","RRVRHRBRVH"],Andino:["su\xE9ter chaleco parka peto polo jardinera buzo camisa capucha chaqueta","JLPTSJAPAR","BMBBVBRVHB"],Skater:["ancha polera capucha camisa jardinera deportiva peto chaqueta buzo musculosa","LCASPLCJAI","VHVVHRVVHR"],Retro:["polo chaqueta chaleco buzo su\xE9ter camisa polera jardinera ancha sastre","RJLATRSPCT","VMMRVLVHVM"]},ld={musculosa:0,deportiva:.16,polera:.26,ancha:.43,polo:.31,jardinera:.24,camisa:.63,capucha:.92,chaleco:.86,su\u00E9ter:.96,parka:.98,chaqueta:.9,peto:.36,motera:.94,buzo:.91,sastre:.82};function Ds(i){let{estilo:e,variante:t,hombre:n,base:s}=i.perfil,[r,o,a]=cd[e],c=n&&s>1?[1,3,0,2,6,4,8,9,5,7][t]:t,l=r.split(" ")[c],u=o[t],f=a[t],h=["Metal","G\xF3tico","Rock"].includes(e),d=h?"#bbc2d2":"#f6c778",p=h?["#373442","#554252","#a9a0a1"][t%3]:["#fff1d2","#f6d394","#ffefd9"][t%3];return{prenda:l,pierna:u,pie:f,estilo:e,i:t,hombre:n,oscura:h,metal:d,forro:p,largo:ld[l],ancho:1+((s*13+t*3)%7-3)*.009,adorno:(s+t)%3,detalle:!(i.perfil.lejano||i.perfil.medio)}}function bl(i,e,t,n){let{prenda:s,pierna:r,pie:o,largo:a,estilo:c,oscura:l,ancho:u,i:f,adorno:h,forro:d}=Ds(t),{coat:p,rib:m,pants:g,jeans:_,skin:v,perfil:{acento:b}}=t,y=l?"#3d384b":"#fff4db",R=l?"#c5bccd":b;if(i){let O=["camisa","chaqueta","sastre"].includes(s),Y=["capucha","ancha","parka","su\xE9ter"].includes(s),te=s==="jardinera"||s==="peto"?d:s==="chaqueta"&&["Retro","Urbano","Escenario","Skater"].includes(c)?y:p,W=u*(Y?1.08:O?1:.95),j=O?t.seam:m;if(a===0)n(-.146,.012,v,.8),n(-.117,.05,v,.92),n(-.045,.072,v),n(.04,.073,v),n(.105,.07,v);else{n(-.17,.002,te,.82),n(-.147,.058*W,te),n(-.08,.084*W,te),n(.023,.094*W,te);let Z=a>.7?a-.078:a-.043;for(let[ie,pe]of[[.109,.093],[.19,.089],[.273,.084],[.39,.078],[.465,.072],[.498,.073],[.55,.079],[.617,.077],[.699,.076],[.787,.071],[.85,.069]])ie<Z-.014&&n(ie,pe*W,te,ie===.465?.88:1);let H=(Z<.4?.091:Z<.6?.084:Y?.078:.07)*W,K=O?H+.003:a>.7?.058:H+.002;if(n(Z,H,te,.85),n(Z+.002,K,j),["buzo","su\xE9ter","capucha","polo","deportiva","chaqueta"].includes(s)){let ie=Z+(a-Z)*.38;n(ie,K,j),n(ie+.002,K+.001,R),n(ie+.014,K+.001,R),n(ie+.016,K,j)}n(a,K*.98,j),n(a+.002,a<.4?.067:a>.75?.046:.057,j,.68)}if(a>.8){n(a+.004,.045,v,.68),n(.991,.043,v);return}a&&n(a+.004,a<.4?.065:.056,v,.69);for(let[Z,H]of[[.175,.066],[.278,.065],[.38,.06],[.451,.055],[.488,.054],[.54,.057],[.62,.06],[.706,.057],[.8,.051]])Z>a+.012&&n(Z,H,v);if(h!==2||l){let Z=e===1?.876:.821,H=e===1?.042:.073;n(Z,.049,v),n(Z+.002,.054,m),n(Z+.01,.055,m),n(Z+.012,.055,R),n(Z+H-.01,.055,R),n(Z+H-.008,.055,m),n(Z+H,.054,m),n(Z+H+.002,.045,v,.75)}n(.954,.044,v),n(.995,.043,v);return}let L="SCI".includes(r),C="LPR".includes(r),T="BH".includes(o),M=r==="T",S=(L?{S:.315,C:.464,I:.226}[r]:T?.837:r==="R"?.962:r==="L"?.941:.897)+(L?(f%3-1)*.016:0),A=M?.073:C?.09:.082,w=r==="R"?.1:C?.093:M?.063:r==="A"?.062:.08;if(n(-.091,.066,g,.57),n(-.052,.09,g,.78,1.18),n(.024,.104,g,.78,1.28),n(.109,.105,g,.92,1.23),L){n(S-.043,.102,g,1,1.12),n(S-.042,.103,r==="I"?b:_,1,1.12),n(S,.104,r==="I"?b:_,1,1.13),n(S+.001,.08,_,.69),n(S+.003,.078,v,.67),S<.33&&n(.346,.075,v),S<.4&&n(.423,.068,v),n(.492,.065,v),n(.54,.064,v),n(.62,.07,v);let O=o==="S"?1:r==="C"?.712:r==="I"?.766:.866;if(O>.76&&n(.739,.061,v),O>.86&&n(.822,.053,v),O<1){let Y=O>.86?.055:.063;n(O,.95*Y,v),n(O+.003,Y,y),n(O+.015,Y,y),n(O+.017,Y,b),n(O+.037,Y,b),n(O+.039,Y,y),n(.937,.052,y)}n(1,.049,O<1?y:v);return}n(.214,M?.091:.098,g,1,1.17),n(.328,A+.006,g,1,1.12),n(.409,A),n(.471,A-.001,g,.93),n(.504,A,g,.95),n(.556,A+.002),n(.661,A),n(.742,(A+w)*.51),n(S-.048,w*(r==="A"?1.22:.995),g,.94);let D=M?g:_;n(S-.046,w,D),n(S-.04,w+.002,D),n(S-.005,w+.001,D),n(S,w,D,.82),n(S+.001,.055,D,.7),n(S+.003,.052,y,.72),n(.997,.051,y)}function Ml(i,e,t,n,s){let{estilo:r,prenda:o,pierna:a,largo:c}=Ds(t),l=["Deportivo","Retro","T\xE9cnico","Escenario"].includes(r),u=r==="Grunge"&&["camisa","chaqueta","chaleco","su\xE9ter"].includes(o);return(f,h)=>{let d=n[h],p=Math.abs(f-Math.round(s*(e===1?.25:.75)));if(l&&s>=10&&p<=1&&(i?d.t<c-.065&&!["peto","jardinera"].includes(o):d.col===t.pants))return[1.022,p===0?t.perfil.acento:d.col];if(i&&u&&d.t<c-.049&&h%4<2!=Math.round(f*20/s)%5<3)return[1,t.rib];if(!i&&a==="P"&&d.t>=.214&&d.t<=.409&&p<=Math.ceil(s/10)){let m=d.t===.214||d.t===.409||p===Math.ceil(s/10);return[m?1.036:1.21,m?t.pants:t.jeans]}return[1,d.col]}}function ud(i,e,t,n,s,r){let o=(l,u,f=.005)=>ce(i,l,u.map(([h,d])=>[h,d,-2*h*h]),f,6,2),a=(l,u,f,h,d=0)=>I(i,l,u,f,d-2*u*u,h,h,.004,r?10:18),c=(l,u,f=0)=>{let h=new It(u.map(([d,p])=>new ye(d,p)));Pe(i,new Cn(h),l,0,0,f)};if(e==="Casual"||e==="Verano")if(e==="Verano"){a(t,0,.02,.048);for(let l=0;l<3;l++){let u=-.015-l*.018;o(l===1?s:n,[[-.078,u],[-.04,u+.009],[0,u],[.04,u+.009],[.078,u]],.007)}}else{for(let l=0;l<7;l++){let u=l*me/7;I(i,n,.039*P(u),.039*q(u),0,.017,.032,.006,r?8:12).rotation.z=-u}a(t,0,0,.025,.005)}else if(e==="Chill"){a(t,0,0,.067);for(let l of[-1,1])I(i,s,l*.022,.019,.006,.007,.014,.003,9);ce(i,s,[[-.034,-.009,.005],[-.02,-.024,.006],[0,-.029,.007],[.02,-.024,.006],[.034,-.009,.005]],.005,6,2)}else if(e==="G\xF3tico"){let l=[];for(let u=0;u<=18;u++)l.push([.068*q(.79+u*(me-1.58)/18),.068*P(.79+u*(me-1.58)/18)]);for(let u=0;u<=14;u++)l.push([.044-.048*P(u*G/14),-.048*q(u*G/14)]);c(n,l),c(t,[[.048,.032],[.057,.009],[.078,0],[.057,-.008],[.048,-.033],[.04,-.008],[.017,0],[.04,.009]])}else if(e==="Escenario"){let l=Array.from({length:10},(u,f)=>[P(f*G/5)*(f%2?.035:.084),q(f*G/5)*(f%2?.035:.084)]);c(t,l),c(n,l.map(([u,f])=>[u*.49,f*.49]),.002)}else if(e==="Metal"){c(n,[[-.066,.02],[-.054,.052],[-.025,.069],[.024,.069],[.055,.052],[.067,.019],[.055,-.022],[.035,-.03],[.03,-.057],[-.03,-.057],[-.035,-.03],[-.055,-.022]]);for(let l of[-1,1])I(i,s,.026*l,.006,.003,.021,.016,.004,12).rotation.z=l*.42,x(i,s,.012*l,-.052,.003,.006,.022,.004),o(t,[[l*.049,.053],[l*.076,.061],[l*.087,.081]],.006);c(s,[[0,-.012],[-.011,-.028],[.011,-.028]],.003)}else if(e==="Urbano"){a(t,.011,.022,.047);for(let[l,u]of[[-.059,.057],[-.032,.096],[-.004,.038],[.025,.066],[.053,.049]])x(i,n,l,-.041+u/2,.007,.021,u,.005);o(t,[[-.088,-.056],[.083,-.056]],.006)}else if(e==="Grunge"){if(a("#262937",0,.005,.069),!r)for(let l of[.049,.058])je(i,"#8b7380",0,.005,.003,l,.0019,26);a(t,0,.005,.031,.005),a("#262937",0,.005,.008,.01),o(n,[[-.066,-.063],[.028,-.068]],.005)}else if(e==="Rock"){let l=[[-.012,.077],[.055,.077],[.011,.014],[.058,.014],[-.038,-.083],[-.011,-.016],[-.054,-.016]];c(n,l.map(([u,f])=>[u-.011,f-.006])),c(t,l,.002)}else if(e==="Retro"){for(let l=0;l<3;l++){let u=.075-l*.025;o([n,t,s][l],Array.from({length:13},(f,h)=>[u*q(h*G/12),u*P(h*G/12)-.023]),.011)}o(n,[[-.082,-.05],[.082,-.05]])}else if(e==="Lector")for(let l of[-1,1])c(n,[[0,.038],[l*.035,.05],[l*.078,.052],[l*.078,-.03],[l*.042,-.035],[0,-.053]]),o(t,[[0,-.061],[l*.051,-.044],[l*.088,-.041]]),x(i,s,l*.031,.01,.003,.033,.004,.003);else if(e==="Skater"){o(n,[[-.078,.007],[-.056,-.008],[.057,-.008],[.079,.007]],.009);for(let l of[-1,1])a(t,.044*l,-.035,.017),o(t,[[.003*l,.055],[.029*l,.055],[.041*l,.028]],.007),o(n,[[.044*l,.053],[.058*l,.029]],.006)}else e==="Deportivo"?(c(n,[[-.078,.037],[-.049,.065],[-.028,.065],[-.028,-.063],[-.053,-.063],[-.053,.031],[-.067,.02]]),c(t,[[0,.065],[.078,.065],[.078,.041],[.029,-.063],[0,-.063],[.05,.041],[0,.041]])):(a(t,.045,.043,.022),o(n,[[-.085,-.03],[-.024,.056],[.03,-.027]],.01),o(t,[[-.001,-.029],[.036,.017],[.085,-.029]],.009),o(n,[[-.065,-.05],[.066,-.05]],.006))}function Sl(i,e,t){let{skin:n,pants:s,coat:r,rib:o,seam:a,perfil:{acento:c,lejano:l,medio:u}}=t,{prenda:f,estilo:h,ancho:d,oscura:p,detalle:m,i:g,metal:_,forro:v,adorno:b}=Ds(t),y=(...z)=>z.includes(f),R=y("chaqueta","camisa","chaleco","sastre","motera","peto"),L=y("parka","buzo"),C=y("parka","capucha","ancha","su\xE9ter"),T=h==="Grunge",M=h==="Andino",E=h==="Retro",S=f==="jardinera",A=["Lector","Chill","Andino","Casual","Cotel\xE9"].includes(h)&&y("su\xE9ter","chaleco","parka","capucha")&&(g>=2||h==="Chill"&&e||h==="Andino"&&e),w=["Urbano","T\xE9cnico","Skater"].includes(h)&&!S&&b!==1,D=h==="Deportivo",O=p?"#e1d8c9":"#fff2d7",Y=l?12:u?20:40,te=l?9:u?14:30,W=(e?1.062:1)*d,j=y("musculosa","deportiva","polo","buzo","sastre","motera")?-.014:C?.014:0,Z=y("ancha","sastre","parka")?-.033:y("musculosa","motera","jardinera","deportiva")?.061:.012,H=be(i,"Prenda_"+f);ee(H,s,[[-.092,.075,.06],[-.057,.165,.112],[-.006,.205,.144],[.092,.199,.148],[.161,.163,.116]],Y,m?3:1,.88),ee(H,n,[[.418,.101,.097],[.505,.077,.072],[.593,.075,.069]],Y,1);let K=[[Z,.211,.157],[Z+.03,.217,.165],[.13,.22,.167],[.204,.209,.156],[.284,.212,.165],[.351,.217,.163],[.411,.224,.15],[.449,.222,.139],[.48,.197,.117],[.5,.132,.094],[.502,.068,.064]].map(([z,$,re],ve)=>{let U=1-Xe((z-.051)/.119),F=.218+(R?.007:0)+(e?.005:0),N=.164+(R?.009:0);return[z,Math.max(F*U,$*W+(ve<8?j:0)),Math.max(N*U,re+(e?.006:0)+(ve<8?j*.42:0))]}),ie=new Map;function pe(z,$,re=0){let ve=ie.get($);ve||(ve=Gi(K,$),ie.set($,ve));let[U,F,N]=ve,B=.0024*P(7*z+4*$)*P($*G)+(f==="parka"?.004*P($*G*10):0);return[(F+re+B)*Us(P(z),.945),U+.003*P(4*z+3*g)*P($*G),(N+re+B)*Us(q(z),.945)]}function Ge(z){return R?y("sastre","chaleco")?.11+.4*Xe((z-.34)/.44):f==="motera"?.24+.38*Xe((z-.34)/.41):.32+.065*P(G*z)+.11*Xe((z-.6)/.3):0}let nt=S?v:r,Ue=(z,$)=>_t(Ge($),me-Ge($),z),st=Pe(H,gt(Y,te,(z,$)=>pe(Ue(z,$),$),!R),nt),ot=new Je(o),vt=new Je(a);if(ss(st,(z,$,re,ve,U)=>{let F=R?Y+1:Y,N=U%F,B=Math.floor(U/F);if(T){let k=(N%5<2)+(B%5<2);z.lerp(ot,.46*k),(N%10===3||B%10===3)&&z.lerp(vt,.24)}return(h==="Cotel\xE9"||f==="su\xE9ter")&&z.multiplyScalar(N%2?.93:1),z.multiplyScalar(.82+.18*Xe((re-Z)/.104)-.31*Xe((re-.378)/.11))}),Pe(H,gt(Y,1,(z,$)=>pe(Ue(z,0),0,_t(-.08,.001,$)),!R),o),R){let z=Pe(H,gt(m?Y:6,te,($,re)=>{let ve=m?me*$:(2*$-1)*(Ge(re)+.114);return pe(ve,re,-.012)},m),v);ss(z,($,re,ve,U)=>$.multiplyScalar(.89-.28*Xe((ve-.38)/.106)))}function qe(z,$,re,ve,U,F=.004,N=6,B=3){return Pe(H,gt(N,B,(k,Q)=>pe(_t($,re,k),_t(ve,U,Q),F),!1),z)}function ne(z,$,re,ve=0,U=12,F=.004){let N=ve?Math.max(Y,U*4,l?20:40):Y;Pe(H,gt(N,1,(B,k)=>{let Q=$+k*re+ve*Math.asin(P(B*me*U))/(G/2);return pe(Ue(B,Q),Q,F)},!R),z)}function le(z,$,re=.005,ve=14){return ce(H,z,Array.from({length:ve+1},(U,F)=>$(F/ve)),re,m?7:5,1)}function fe(z,$,re,ve=.009,U=.012){let F=I(H,z,...pe($,re,U),ve,ve,ve*.52,m?11:7);F.rotation.y=$}function Ae(z,$,re,ve=o,U=!1){let F=be(H,"Bordado",...pe(z,$,U?.011:R?.002:.011));F.rotation.y=z,F.scale.setScalar(re),ud(F,h,c,O,ve,!m)}if(l){if(M?(ne(o,.332,.175),ne(c,.392,.05,.046,8,.011)):(D||E||f==="su\xE9ter")&&(ne(O,.508,.065),ne(c,.445,.04)),S){qe(s,-.73,.73,.021,.466,.01,5,4);for(let z of[-1,1])qe(s,.41*z-.11,.41*z+.11,.405,.901,.014,2,4)}L&&qe(o,-.064,.064,.012,.758,.012,2,7),f==="capucha"&&I(H,o,0,.407,-.147,.19,.117,.104,9),A&&I(H,c,0,.453,.02,.185,.064,.163,10),w&&Pe(H,gt(8,1,(z,$)=>pe(-.97+1.85*z+.178*($-.5),.73-.57*z+.051*($-.5),.033),!1),s);return}if(ne(S?s:o,.012,C?.09:.051),y("capucha","buzo","chaqueta","su\xE9ter")&&ne(c,.044,.018,0,12,.006),M)ne(o,.315,.22),ne(O,.336,.023,0,12,.008),ne(O,.492,.023,0,12,.008),ne(c,.404,.045,.043,12,.009),m&&ne(O,.417,.014,.043,12,.012);else if(E||D||h==="Skater"&&g%2===1){let z=E?.524:.548,$=D?.07:0;ne(O,z,.058,$,2),ne(c,z-.047,.034,$,2),m&&ne(o,z+.076,.018,$,2)}else if(f==="parka")for(let z=0;z<4;z++)ne(o,.168+z*.17,.014);else if(f==="su\xE9ter"||h==="Chill"&&f==="ancha")for(let z=0;z<4;z++)ne(z%2?a:o,.168+z*.103,.037);else h==="T\xE9cnico"&&(ne(c,.534,.024),m&&ne(O,.572,.014));if(R||L){for(let z of[-1,1]){let $=re=>z*(Ge(re)+(R?.01:.028));if(le(y("motera","sastre")?_:o,re=>pe($(re),re,.004),.009,20),m&&le(y("parka","buzo")?c:a,re=>pe($(re)+.05*z,re,.008),.003,20),z===1&&R)for(let re=0;re<4;re++){let ve=.138+re*.116;fe(_,$(ve)+.077,ve,.009,.011)}}if(h==="Escenario"&&R)for(let z of[-1,1])for(let $=0;$<5;$++){let re=.162+.092*$;fe($%2?c:O,z*(Ge(re)+.163),re,.011,.011)}if(L){let z=x(H,_,...pe(0,.61,.013),.019,.04,.009,.003);z.rotation.z=.14}if(h==="G\xF3tico"&&y("sastre","chaleco","peto"))for(let z=0;z<3;z++){let $=.141+.067*z;for(let re of[-1,1])le(_,ve=>pe(re*(ve-.5)*.43,$+.054*ve,.012),.0035,6)}if(y("camisa","motera","sastre","chaqueta"))for(let z of[-1,1]){let $=y("motera","sastre")?o:f==="chaqueta"?v:a,re=y("motera","sastre")?[[.18*z,.473,.028,.02],[.118*z,.477,.101,.053,.023],[.135*z,.401,.134,.05,.018],[.099*z,.355,.164,.044,.015],[.064*z,.268,.178,.001]]:[[.158*z,.466,.027,.024],[.114*z,.478,.093,.05,.027],[.124*z,.436,.129,.045,.015],[.093*z,.378,.167,.003]];Qe(H,$,re,[0,0,1],m?14:8,m?3:2),y("sastre","motera")&&I(H,_,z*.136,.397,.154,.01,.01,.006,9)}}else if(f==="capucha"){I(H,o,0,.407,-.147,.19,.117,.104,m?26:12);let z=je(H,r,0,.466,-.016,.14,.033,Y);z.scale.x=1.2,z.rotation.x=G/2-.21;for(let $ of[-1,1])le(O,re=>pe($*(.274+.024*P(re*me)),.665-re*($===1?.26:.293),.015),.005,9),fe(c,$*.269,$===1?.405:.372,.012,.016)}else if(f==="polo"){for(let z of[-1,1])Qe(H,o,[[z*.138,.477,.009,.015],[z*.102,.479,.094,.047,.025],[z*.079,.426,.148,.04,.015],[z*.068,.39,.166,.002]],[0,0,1],10,3);qe(o,-.064,.064,.491,.765,.004,3,6),fe(O,0,.57),fe(O,0,.629)}else{let z=je(H,S?v:o,0,.477,-.004,.106,f==="su\xE9ter"?.029:.014,Y);z.rotation.x=G/2-.19,z.scale.x=1.28}if(S){qe(s,-.73,.73,.049,.473,.007,14,10),qe(s,G-.7,G+.7,.049,.446,.007,14,10);for(let z of[-1,1])qe(s,.41*z-.114,.41*z+.114,.401,.925,.01,4,10),qe(s,G+.41*z-.114,G+.41*z+.114,.412,.925,.01,4,10),fe(_,z*.414,.439,.014,.018);qe(t.jeans,-.34,.34,.176,.352,.014,8,5),m&&qe(c,-.21,.013,.29,.316,.019)}else if(R||L||f==="capucha")for(let z of[-1,1]){if(["T\xE9cnico","Urbano"].includes(h)||y("peto","parka","chaqueta")){let $=z*.753;qe(o,$-.214,$+.214,.295,.486,.011,7,6),qe(a,$-.232,$+.232,.427,.49,.016),fe(_,$,.449,.009,.024)}le(y("motera","sastre")?_:o,$=>pe(z*(.466+$*.45),.272-$*.098,.011),.008,7)}else if(!M){let z=f==="polo"||f==="su\xE9ter"||T||w;Ae(z?.596:0,z?.426:E||D?.337:.373,z?.437:.917,o)}if(!S&&R&&!w&&y("camisa","peto","chaqueta","motera")&&Ae(0,.419,.54,o),["Rock","Metal","G\xF3tico"].includes(h)&&!S){let z=h==="G\xF3tico"?c:_;le(z,re=>pe((re-.5)*1.26,.526+.178*Lt(2*re-1),.02),.0055,16),m&&h==="Metal"&&le(_,re=>pe((re-.5)*1.46,.474+.237*(2*re-1)**2,.021),.0038,17);let $=je(H,z,...pe(0,.497,.023),.02,.0055,16);$.scale.y=1.18}if(w){let z=(U,F)=>_t(-1.02,.863,U)+.104*(F-.5)*2,$=U=>Pe(H,gt(24,2,(F,N)=>{let B=U?1-N:N,k=z(F,B),Q=.754-.57*F+.026*(B-.5)*2;return pe(U?G-k:k,Q,U?.019:.026)},!1),s);$(!1),$(!0);for(let U of[-1,1]){let F=U<0?-.975:.834,N=U<0?.747:.184;le(s,B=>pe(_t(F,U*G-F,B),N+(U<0?.089:0)*P(B*G),.024),.022,13)}x(H,_,...pe(-.979,.739,.034),.056,.023,.012,.003).rotation.set(.12,-.966,-.598,"YXZ");let ve=be(H,"Bananero",...pe(.884,.191,.039));ve.rotation.y=.886,ve.rotation.z=-.19,x(ve,s,0,0,0,.144,.103,.059,.023),x(ve,t.jeans,0,-.009,.029,.118,.062,.019,.009),x(ve,c,0,.012,.039,.102,.009,.004),m&&x(ve,_,.034,.003,.046,.009,.025,.006,.002)}if(A){for(let z of[-1,1]){let $=Array.from({length:19},(re,ve)=>{let U=ve*me/18+G;return[.168*P(U),.475+.013*z-.047*q(U),.158*q(U),.043-.005*z,.036]});Qe(H,c,$,[0,1,0],m?11:7,m?2:1)}for(let z of[-1,1]){let re=function(ve,U,F,N){Pe(H,gt(4,m?8:4,(B,k)=>{let Q=_t(U,F,k),X=.421+z*(.113+.146*Q)+(B-.5)*.306;return pe(X,.694-$*1.58*Q,N+z*.003+.002*P(G*B))},!1),ve)},$=z===1?.175:.243;re(c,1,0,.027),re(o,.921,.867,.029),m&&re(O,.84,.806,.029)}}if(!A&&h==="Lector"&&["chaleco","sastre","camisa"].includes(f)){let z=be(H,"Corbat\xEDn",0,.391,.177);for(let $ of[-1,1])I(z,c,.037*$,0,0,.034,.031,.014,12);x(z,o,0,0,.009,.036,.031,.031,.009)}m&&!S&&!M&&!w&&Ae(G,.349,R||L?.816:.46,o,!0)}function Tl(i,e,t,n){let{pie:s,metal:r,detalle:o,oscura:a}=Ds(n),{shoe:c,skin:l,perfil:{acento:u,lejano:f,medio:h}}=n,d=be(i,"Zapatilla"+e),p=s==="B",m=s==="H",g=s==="V",_=s==="R",v=s==="S",b=s==="M",y=s==="L",R=s==="T",L=t?1.065:1;d.scale.set(L*(p?1.06:b?.95:1),1,L*(_?1.025:p?1.013:.991));let C=_?.111:.123,T=p||g?.73:_?.9:.818,M=(W,j)=>ee(d,W,j,f?10:h?14:24,o?2:1,T,(Z,H,K)=>[Z*(.978+.056*P((K+.046)*17)),H+Ke(0,K-C)**2*(_?3.6:2.54),K]),E=a?"#dfd8ca":"#fff4de",S=p||a?"#1c1b29":"#5f4031",A=R?n.rib:p?"#352d35":b?"#794733":v?"#e7b26d":E,D=-.096+(p||_||R?.05:b||v?.032:.042);if(f){let W=p?.126:m?.096:v?.008:.042;M(A,[[-.096,.002,.002,.05],[-.096,.078,.145,.05],[D,.08,.149,.05]]),M(c,[[D-.003,.08,.149,.05],[-.018,.074,.118,.023],[W,.063,.078,-.006],[W+.005,.045,.05]]);return}if(M(S,[[-.096,.002,.002,.05],[-.096,.068,.131,.05],[-.093,.078,.145,.05],[-.082,.08,.146,.05]]),M(A,[[-.083,.08,.146,.05],[D-.011,.082,.15,.05],[D-.004,.081,.149,.05],[D,.076,.146,.05]]),v){M(l,[[D-.007,.068,.143,.051],[-.038,.069,.141,.048],[-.021,.065,.115,.023],[.009,.053,.069],[.031,.05,.05]]);for(let W of[.052,.131]){let j=W<.1?.016:-.014;Qe(d,c,[[-.076,D-.003,W,.024],[-.071,j-.018,W,.024,.008],[0,j,W,.024,.007],[.071,j-.018,W,.024,.008],[.076,D-.003,W,.024]],[0,1,0],8,o?4:2),o&&(x(d,r,e*.059,j-.006,W,.023,.01,.039,.003).rotation.z=-e*.38)}I(d,l,0,.007,0,.053,.046,.058,o?16:8);return}let O=p?.126:m?.098:b?.023:R?.067:_?.059:y?.033:.043,Y=[[D-.007,.079,.147,.049],[D+.019,.078,.144,.047],[b?-.019:-.007,.072,b?.126:.112,b?.035:.019],[b?.008:.018,.069,.085,-.003],[O,.067,.078,-.006]];if(M(c,Y),M(b?S:p?"#272333":m?u:E,[[O-.016,.069,.08,-.006],[O-.003,.071,.082,-.006],[O+.006,.068,.079,-.006],[O+.008,.05,.055]]),I(d,p||m?c:n.skin,0,O-.006,0,.056,.024,.06,o?14:8),(g||m||R)&&I(d,R?S:E,0,D+.016,.149,.074,.024,.055,o?18:8),p&&M("#4e4141",[[D-.005,.08,.149,.049],[D+.002,.08,.15,.049]]),b){x(d,c,0,-.005,.107,.131,.029,.048,.012),x(d,r,0,.01,.11,.062,.009,.022,.004),o&&ce(d,n.seam,[[-.067,-.02,.07],[-.056,-.016,.144],[0,-.019,.18],[.056,-.016,.144],[.067,-.02,.07]],.003,6,3);return}if(y){for(let W=0;W<2;W++){let j=.08+.038*W,Z=.031-W*.026;Qe(d,E,[[-.065,Z-.041,j,.009],[-.049,Z-.004,j,.014,.006],[0,Z+.003,j,.013,.006],[.052,Z-.003,j,.015,.006],[.063,Z-.031,j,.012]],[0,1,0],7,o?3:1),o&&x(d,u,.046*e,Z,j,.024,.009,.025,.003)}return}if(_||m||g){for(let W of[-1,1])Qe(d,_?u:g?E:n.coat,[[W*.066,.018,-.051,.002],[W*.074,.002,-.009,.015,.004],[W*.078,-.023,.029,.017,.006],[W*.08,_?.004:-.031,.09,.002]],[W,0,0],7,2);_&&M(c,[[D-.018,.083,.15,.05],[D-.01,.083,.15,.05]])}let te=p?6:m?5:R?4:3;for(let W=0;W<te;W++){let j=.119-.014*Math.min(W,3),Z=-.007+W*.014+Ke(0,W-3)*.014;ce(d,R?u:p?r:E,[[-.04,Z-.009,j],[0,Z,j+.005],[.04,Z-.009,j]],.0057,6,o?3:1)}if(o&&(x(d,p?u:n.rib,0,O-.007,-.085,.033,.046,.012,.004),p||R)){for(let W=0;W<6;W++)x(d,S,0,-.093,-.05+W*.034,.141,.007,.017);p&&x(d,r,e*.068,.082,-.009,.009,.026,.037,.004)}}var dn="#fff2d3",Lr="#ffbc38",fd="#f9ecce",q0="#147e7c";var hd="#d45732";function X0(i){let e=i.perfil;return!!e&&(e.base>=2||e.variante>0||e.lejano||e.medio)}function dd(i,e,t,n,s){let r=be(i,"Margarita",e,t,n);r.scale.setScalar(s);for(let o=0;o<7;o++){let a=me*o/7;I(r,dn,.022*P(a),.022*q(a),0,.009,.016,.005,10).rotation.z=-a}return I(r,Lr,0,0,.004,.014,.014,.006,14),r}function El(i,e,t){if(X0(t))return Sl(i,e,t);let{skin:n,coat:s,rib:r,pants:o,jeans:a,shoe:c,seam:l}=t;ee(i,o,[[-.089,.075,.061],[-.051,.167,.113],[-.009,.201,.143],[.09,.198,.144],[.135,.16,.11]],32,3,.88),ee(i,n,[[.42,.102,.095],[.505,.078,.072],[.589,.075,.07],[.65,.07,.06]],24,2);let u=be(i,"Chaqueta");if(e){ee(u,r,[[-.004,.197,.151],[.008,.21,.165],[.044,.221,.17],[.049,.208,.165]],40,2,.93);let f=[[.018,.197,.154],[.04,.23,.178],[.09,.242,.188],[.198,.235,.184],[.298,.233,.175],[.396,.249,.165],[.44,.243,.152],[.477,.211,.138],[.502,.151,.106],[.503,.076,.075]],h=ee(u,dn,f.map(([g,_,v])=>[g,_*.95,v*.955]),38,3,.94);ss(h,(g,_,v,b)=>g.multiplyScalar(.88-.32*Xe((v-.422)/.08)));let d=je(u,"#f4dabb",0,.496,0,.086,.01);d.rotation.x=G/2-.14;let p=(g,_,v=0)=>{let[b,y,R]=Gi(f,_),L=.26+.085*P(G*_)+.12*Xe((_-.65)/.32),C=_t(L,me-L,g);return[(y+v)*Us(P(C),.94),b,(R+v)*Us(q(C),.94)]},m=Pe(u,gt(60,36,(g,_)=>p(g,_),!1),s);ss(m,(g,_,v,b)=>g.multiplyScalar(.94-.22*Xe((v-.395)/.096)-.12*Xe((.09-v)/.08)+.022*P(_*347)));for(let g of[-1,1]){let _=Array.from({length:29},(b,y)=>p(g===1?0:1,y/28));ce(u,r,_,.0085,7,1),ce(u,"#ffcc73",_.map(([b,y,R])=>[b+.006*g,y,R+.005]),.0035,6,1),Qe(u,"#f6dbb1",[[.17*g,.469,.012,.035],[.111*g,.49,.08,.058,.035],[.112*g,.454,.126,.053,.029],[.098*g,.39,.174,.028,.015],[.078*g,.365,.171,.001]],[0,0,1],18,4),ce(u,l,[[.1*g,.11,.176],[.15*g,.165,.143],[.187*g,.211,.113]],.009,7,3),ce(u,"#ffb85a",[[.105*g,.109,.176],[.155*g,.164,.143],[.194*g,.21,.111]],.004,7,3);let v=be(u,"Bolsillo"+g,.149*g,.31,.143);v.rotation.y=.55*g,x(v,"#cc7022",0,0,0,.102,.043,.012,.006),x(v,"#f89c3d",0,.005,.003,.104,.037,.013,.006),I(v,"#6d3a2b",0,0,.012,.009,.009,.004,11)}for(let g=0;g<5;g++){let[_,v,b]=p(0,.15+g*.14);I(u,"#fbd28a",_+.014,v,b,.008,.008,.004,10)}x(u,"#913c23",-.151,.36,.14,.055,.026,.007,.003).rotation.y=-.57,x(u,dn,-.151,.36,.144,.036,.007,.006,.002).rotation.y=-.57}else{let f=ee(u,s,[[.013,.168,.129],[.038,.205,.16],[.079,.221,.174],[.12,.216,.171],[.214,.205,.154],[.311,.21,.166,.007],[.389,.218,.15],[.429,.224,.142],[.473,.203,.116],[.498,.133,.102],[.5,.073,.073]],44,3,.95,(g,_,v,b)=>[g+.004*P(5*b+_*17)*P(_*7),_+.006*q(4*b+_*2),v+.005*P(8*b+2*_)*P(6*_)]);ss(f,(g,_,v,b)=>g.multiplyScalar(.76+.24*Xe((v-.025)/.118)-.27*Xe((v-.38)/.12))),ee(u,r,[[.004,.197,.15],[.008,.206,.159],[.043,.207,.161],[.05,.203,.158]],38,2,.94),ee(u,"#40b4a5",[[.013,.207,.161],[.018,.207,.161]],38,1,.94);let h=be(u,"Capucha",0,.44,-.105);h.rotation.x=.34,I(h,r,0,-.026,-.002,.193,.116,.136,30),ce(h,s,[[-.165,.011,-.069],[-.106,.014,-.111],[0,.011,-.133],[.106,.014,-.111],[.165,.011,-.069]],.008,8,3);let d=je(u,s,0,.48,-.024,.124,.041,40);d.scale.set(1.21,1,1),d.rotation.x=G*.5-.27;let p=je(u,"#074e56",0,.497,-.024,.111,.025,36);p.scale.x=1.17,p.rotation.x=G*.5-.27;let m=je(u,"#30a69b",0,.477,-.028,.162,.004,38);m.scale.x=1.17,m.rotation.x=G*.5-.27;for(let g of[-1,1]){let _=.053*g;I(u,"#133f4c",_,.45,.138,.011,.011,.004);let v=.276+(g===1?.022:0);ce(u,dn,[[_,.45,.141],[.053*g,.422,.17],[.047*g,.362,.183],[.057*g,v,.182]],.0053,7,4),x(u,Lr,.057*g,v,.182,.013,.026,.014,.005),ce(u,r,[[.092*g,.201,.149],[.116*g,.165,.143],[.16*g,.136,.125]],.007,8,4),ce(u,"#29a49a",[[.097*g,.202,.147],[.121*g,.166,.14],[.163*g,.14,.122]],.004,7,3)}ce(u,r,[[-.151,.082,.136],[-.079,.078,.17],[0,.078,.175],[.079,.078,.17],[.151,.082,.136]],.002,6,4),dd(u,.129,.349,.143,.87).rotation.y=.5}}function Al(i,e,t,n){if(ho(n))return yl(i,e,t,n);if(X0(n))return Tl(i,e,t,n);let{shoe:s}=n,r=t?1.08:1,o=be(i,"Zapatilla"+e);o.scale.set(r,1,r);let a=(c,l,u)=>[c*(.977+.05*P((u+.049)*19)),l+Ke(0,u-.117)**2*2.81,u];for(let[c,l]of[["#533c36",[[-.096,.001,.001,.048],[-.096,.063,.125,.048],[-.094,.075,.144,.049],[-.085,.077,.147,.05]]],[fd,[[-.087,.077,.147,.05],[-.08,.081,.15,.05],[-.058,.082,.15,.05],[-.051,.078,.147,.049]]],[s,[[-.059,.079,.147,.049],[-.027,.077,.144,.047],[-.008,.074,.111,.019],[.026,.069,.087,0],[.042,.068,.081,-.006],[.046,.064,.078,-.006]]],[dn,[[.025,.071,.082,-.006],[.042,.071,.08,-.006],[.048,.069,.078,-.006],[.049,.047,.054,0]]]])ee(o,c,l,28,2,.79,a);I(o,dn,0,-.04,.149,.073,.027,.056,22);for(let c=0;c<4;c++){let l=.066+c*.017,u=.034-c*.012;ce(o,dn,[[-.04,u-.008,l],[0,u,l+.004],[.04,u-.008,l]],.005,7,3)}for(let c of[-1,1])Qe(o,dn,[[c*.067,.011,-.038,.001],[c*.072,.007,-.014,.01,.005],[c*.076,-.018,.024,.014,.006],[c*.079,-.035,.103,.001]],[c,0,0],8,3),x(o,"#e5c998",c*.078,-.067,.014,.003,.01,.076,.001);x(o,t?hd:q0,0,.033,-.089,.036,.045,.012,.005),I(i,dn,0,.027,0,.059,.034,.063,16);for(let c=0;c<6;c++)x(o,"#75503b",0,-.096,-.045+.036*c,.128,.003,.011,.001)}function j0(i,e,t,n,s){let r=[],o=e?s.coat:s.pants,a=e?s.rib:s.jeans;function c(v,b,y=o,R=1,L=1){r.push({t:v,w:b,col:y,ao:R,ratio:L})}let l=ho(s),u=!l&&X0(s);l?vl(e,s,c):u?bl(e,t,s,c):e?(c(-.169,.001,o,.9),c(-.158,.038),c(-.128,.066),c(-.082,.084),c(-.034,.093),c(.012,.096),c(.07,.095),c(.137,.089),c(.234,.081),c(.327,.077),c(.382,.075,o,.96),c(.425,.081),c(.457,.074,o,.89),c(.489,.073,o,.94),c(.526,.075),c(.568,.078),c(.596,.075),c(.636,.079),c(.71,.078),c(.795,.075),c(.836,.077),c(.865,.07,o,.9),c(.878,.058,o,.77),c(.881,.059,a),c(.906,.058,a),c(.908,.058,n?dn:"#3eafa3"),c(.924,.057,n?dn:"#3eafa3"),c(.926,.057,a),c(.95,.055,a),c(.967,.051,a),c(.97,.04,a,.76)):(c(-.09,.065,o,.59),c(-.053,.09,o,.78,1.18),c(.024,.105,o,.77,1.26),c(.112,.105,o,.9,1.25),c(.231,.094,o,1,1.17),c(.346,.085,o,1,1.1),c(.405,.081),c(.459,.081),c(.489,.079,o,.92),c(.521,.082),c(.56,.082),c(.665,.082),c(.741,.079),c(.794,.074),c(.845,.076),c(.866,.071,o,.89),c(.875,.077,a),c(.881,.078,a),c(.925,.078,a),c(.93,.072,a,.8),c(.93,.055,a,.57),c(.932,.053,dn,.7),c(.96,.052,dn),c(.995,.051,dn));let f=s.perfil?.lejano?7:s.perfil?.medio?10:20;if(f===7){let v=-1;r=r.filter(({t:b,col:y,w:R},L)=>{let C=r[L+1],T=r[L-1],M=C&&Math.abs(C.w-R)>.012||T&&Math.abs(T.w-R)>.012;return l&&C&&C.col!==y?(v=b,!0):C&&T&&!M&&b-v<.114&&!(T.col!==y&&C.col===y)?!1:(v=b,!0)})}let h=r.length-1,d=u?Ml(e,t,s,r,f):null,p=d&&r.map((v,b)=>Array.from({length:f},(y,R)=>d(R,b))),m=gt(f,h,(v,b,y,R)=>[P(v*me),b,q(v*me)]),g=pa(i,m,(v,b,y,R)=>{let{col:L,ao:C}=r[Math.floor(R/f)],T=p?p[Math.floor(R/f)][R%f][1]:L;return new Je(T).multiplyScalar(C*(1+(v*t>.98?.045:0)))},(e?"Manga":"Pantal\xF3n")+t),_=r.map(({w:v,ratio:b,t:y},R)=>Array.from({length:f},(L,C)=>{let T=C/f*me,M=v*(n&&e?1.055:1)*(1+.018*P(5*T+R*.38)),E=p?M*p[R][C][0]:M;return[P(T)*E,q(T)*E*b]}));return function(b,y,R){let L=y.clone().sub(b).normalize(),C=R.clone().sub(y).normalize(),T=m.attributes.position.array,M=Te(1,0,0);for(let E=0,S=0;E<r.length;E++){let A=r[E].t,w=e?.235:.165,D=hn((A-.5+w)/(w*2)),O=L.clone().lerp(C,D).normalize(),Y=M.clone().addScaledVector(O,-M.dot(O)).normalize(),te=Te().crossVectors(Y,O),W=A<.5?b.clone().lerp(y,A*2):y.clone().lerp(R,(A-.5)*2);if(Lt(A-.5)<w){let j=b.clone().lerp(y,1-w*2),Z=y.clone().lerp(R,w*2),H=D;W.copy(j).lerp(y,H).lerp(y.clone().lerp(Z,H),H)}for(let j=0;j<f;j++){j===0&&g.captureFrame&&g.captureFrame(E,W,Y,O,te);let[Z,H]=_[E][j];T[S++]=W.x+Y.x*Z+te.x*H,T[S++]=W.y+Y.y*Z+te.y*H,T[S++]=W.z+Y.z*Z+te.z*H}}m.attributes.position.needsUpdate=!0,m.computeVertexNormals()}}var Ai="#103b46",pd="#d99c5b",Y0="#fff9e9";function _a(i,e,t,n,s,r=Ai){let o=be(i,"Sello",e,t,n);o.scale.setScalar(s/96);let a=new It;a.moveTo(-43,-12),a.lineTo(-43,23),a.quadraticCurveTo(-43,42,-24,42),a.lineTo(14,42),a.quadraticCurveTo(33,42,33,23),a.lineTo(33,-12),a.quadraticCurveTo(33,-32,14,-32),a.lineTo(-24,-32),a.quadraticCurveTo(-43,-32,-43,-12);let c=new $n;c.moveTo(-26,-9),c.quadraticCurveTo(-26,-16,-19,-16),c.lineTo(8,-16),c.quadraticCurveTo(16,-16,16,-9),c.lineTo(16,18),c.quadraticCurveTo(16,25,9,25),c.lineTo(2,25),c.lineTo(2,8),c.lineTo(-5,12),c.lineTo(-12,8),c.lineTo(-12,25),c.lineTo(-19,25),c.quadraticCurveTo(-26,25,-26,18),c.closePath(),a.holes.push(c),Pe(o,new Cn(a,5),r);let l=new It;l.moveTo(-8,-1),l.lineTo(15,-1),l.lineTo(44,-36),l.lineTo(21,-36),l.closePath(),Pe(o,new Cn(l),Lr,0,0,.35)}function wl(i,e,t,n,s){let r=be(i,"Gu\xEDa",e,t,n);r.scale.setScalar(s),x(r,Y0,0,0,0,.156,.099,.002,.001),x(r,Ai,-.043,.032,.0014,.048,.012,4e-4);for(let o=0;o<3;o++)x(r,"#716b58",-.022-o*.007,.014-.009*o,.0014,.09-.014*o,.003,4e-4);for(let o=0;o<30;o++)x(r,Ai,-.066+.00445*o,-.024,.0014,.0012+.0011*(o%3),.024+.003*(o%2),5e-4);return _a(r,.048,.016,.0016,.04),r}function Cl(i){let e=be(i,"Encomienda");x(e,pd,0,0,0,.49,.305,.333,.007),x(e,"#c48b52",0,.119,0,.491,.009,.334,.003),x(e,"#e2ab69",0,.139,0,.493,.033,.337,.004);for(let t of[-1,1]){let n=be(e,"Frente"+t);n.rotation.y=t>0?0:G,x(n,Ai,0,.005,.17,.072,.303,.003,.001),x(n,Lr,.026,.005,.172,.006,.302,.001),_a(n,-.139,-.003,.168,.123),wl(n,.14,.033,.17,1).rotation.z=-.05;for(let r=0;r<2;r++){let o=.163+r*.026;x(n,Ai,o,-.088,.168,.005,.04,.001),ce(n,Ai,[[o-.009,-.078,.168],[o,-.067,.168],[o+.009,-.078,.168]],.003,5,1)}x(n,Ai,.176,-.111,.168,.042,.004,.001);for(let r=0;r<3;r++)_a(n,-.004,.103-.098*r,.172,.037,Y0);let s=be(e,"Costado"+t,t*.247,0,0);s.rotation.y=t*G/2,x(s,"#966034",0,-.126,0,.27,.002,.001),_a(s,.082,.077,.001,.053),x(s,Ai,-.105,.079,0,.05,.012,.001)}return x(e,Ai,0,.157,0,.072,.003,.34,.001),x(e,Lr,.026,.159,0,.006,.001,.336),wl(e,-.14,.159,.01,1.08).rotation.x=-G/2,e}function Rl(i){let e=be(i,"Macetero");ee(e,"#c55633",[[-.129,.002],[-.129,.101],[-.12,.11],[.065,.145],[.092,.14],[.098,.137]],32,2),ee(e,"#ee7449",[[.045,.14],[.047,.157],[.055,.16],[.098,.16],[.106,.154],[.106,.132],[.086,.13]],38,2),ee(e,"#ffe2ab",[[.024,.138],[.034,.14]],32,1),I(e,"#4f3028",0,.09,0,.136,.013,.136,22);let t=be(e,"Hojas",0,.095,0);for(let n=0;n<10;n++){let s=n*2.4,r=.074+n%4*.021,o=.134+.032*P(n*4.5),a=be(t,"Brote"+n);a.rotation.y=s,Qe(a,["#207057","#4a9f52","#68b249","#368843"][n%4],[[0,0,.024,.006],[0,r*.53,o*.52,.039,.009],[0,r*.92,o*.83,.046,.014],[0,r,o*1.26,.003,.002]],[0,1,0],10,4),ce(a,"#99c555",[[0,.01,.024],[0,r*.63,o*.52],[0,r*1.016,o*.83],[0,r*1.04,o*1.14]],.0018,5,2)}for(let n=0;n<3;n++){let s=[-.08,.012,.088][n],r=[.183,.25,.152][n];ce(t,"#41883e",[[0,-.008,0],[.65*s,.095,0],[s,r,.024]],.005);let o=be(t,"Flor"+n,s,r,.024);o.rotation.set(-.3+.15*n,s*6,-s*6),n!==1&&o.scale.setScalar(.76);for(let a=0;a<9;a++){let c=a*me/9;I(o,Y0,.035*P(c),.035*q(c),0,.014,.029,.012,10).rotation.z=-c}I(o,"#ffab18",0,0,.01,.027,.027,.017)}return e}function Pl(i){let e=be(i,"Libros");for(let t=0;t<3;t++){let n=be(e,"Tomo"+t,t===1?.015:0,.029+.057*t,0);n.rotation.y=[0,.082,-.033][t];let s=[q0,"#ca4931","#ffd155"][t],r=[.31,.27,.295][t];x(n,"#fff0c7",0,0,.006,r-.012,.044,.195,.004);for(let o of[-1,1])x(n,s,0,o*.025,.003,r,.009,.216,.004);x(n,s,0,0,.102,r,.056,.022,.01);for(let o of[-1,1])x(n,dn,o*(r/2-.026),0,.114,.006,.052,.002);x(n,t===2?Ai:dn,0,.005,.115,.111,.009,.002),x(n,t===2?Ai:dn,0,-.009,.115,.059,.005,.002),t===2&&x(n,"#d44534",-.04,-.017,-.133,.024,.003,.085)}return e}function va(i,e,t,n=!1){let s=be(i,"Mano"+e);I(s,t,0,0,-.012,.044,.044,.059,16),I(s,t,0,0,.035,.038,.057,.064,18);let r=[],o=[];for(let c=0;c<4;c++){let l=be(s,"Dedo"+e+"_"+c,0,.038-c*.025,.062),u=[.084,.091,.084,.066][c],f=.0148-c*7e-4;if(n){let h=be(l,"Punta"+e+"_"+c,0,0,u*.49);Qe(l,t,[[0,0,-.013,f*.8],[.002*e,0,.002,f*1.08],[.002*e,0,u*.38,f],[0,0,u*.52,f*.9]],[0,1,0],10,2),Qe(h,t,[[0,0,-.007,f*.92],[0,0,.004,f],[0,0,u*.3,f*.96],[-.005*e,0,u*.46,f*.78],[-.009*e,0,u*.51,1e-4]],[0,1,0],10,2),o.push(h)}else Qe(l,t,[[0,0,-.013,f*.8],[.002*e,0,.002,f*1.08],[.004*e,0,.033,f],[0,0,u*.72,f*.96],[-.009*e,0,u-.007,f*.8],[-.013*e,0,u,1e-4]],[0,1,0],10,2);r.push(l)}let a=be(s,"Pulgar"+e,-e*.009,.026,.008);return Qe(a,t,[[0,-.013,-.017,.016],[-.009*e,.012,.003,.024],[-.013*e,.038,.025,.02],[-.016*e,.052,.051,.017],[-.016*e,.056,.067,5e-5]],[1,0,0],12,3),{wrist:s,grip(c,l,u,f=0){let h=u?.point||0,d=u?.spread||0;r.forEach((p,m)=>{let g=.067+.72*c+m*.043*c-.027*l,_=m&&h?1.16:u?.curl||.035;p.rotation.y=-e*(g+(_-g)*f),p.rotation.x=(m-1.5)*d*f,o[m]&&(o[m].rotation.y=-e*(m&&h?1.32:u?.curl||.035)*f)}),a.rotation.z=e*((.4*c-.22*l-.16)*(1-f)+(.62*h-.36)*f),a.rotation.y=-e*.59*h*f}}}function Il({kind:i,t:e,w:t}){let n=i==="risa"?t:0,s=i==="estres"?t:0,r=i==="no"?t:0,o=.5+.5*P(20*e+.58*P(7*e)),a=P(10*(e-.25));return{lean:s*.19+n*(.065+.045*o),lift:n*.019*o,nod:s*.57-n*(.06+.095*o)+r*.049,yaw:r*.49*a,roll:n*.071+s*.034*P(5*e)+r*.042*a,smile:n*(.8+.2*o)+(i==="saludo"?.56*t:0),frown:s*.7+r*.37,laugh:n,beat:o}}function ya(i,e){let t=i.normalize(),n=e.cross(t).normalize(),s=Te().crossVectors(t,n);return new ci().setFromRotationMatrix(new xn().makeBasis(n,s,t))}function Ll(i,e,t,n=0,s=null){let{kind:r,t:o}=i,a=e<0,c=P(11.4*(o-.3)),l=P(10*(o-.25)),u=P(20*o+.58*P(7*o));if(r==="saludo"&&a||r==="no"){let f=r==="saludo",h=f?c:l,d=e*(f?.405:.244)+(f?.069:.061)*h,p=f?.665-.018*h*h:.46+.017*q(10*o);return{pos:t?Te(e*(f?.225:.19)+.044*h,f?-.085-.016*h*h:-.163+.014*q(10*o),f?.416:.45):Te(d,p,f?.24:.353),q:ya(Te(h*(f?.45:.3),1,.09),Te(-e,0,.1*e)),spread:f?.16:.09,pole:Te(.64*e,-1,-.28)}}if(r==="estres"){let f=.009*P(o*9);return{pos:t?Te(e*(.155+f),-.064+f,.234+f):Te(e*.213,-.082+f,.113).applyMatrix4(s.head.matrix).applyMatrix4(s.pivot.matrix),q:ya(t?Te(-e*.15,.96,-.22):Te(-e*.15,1,-.19),Te(0,-.22,-1)),spread:.118,pole:Te(.64*e,-.93,1.21)}}if(r==="apuntar"||r==="risa"){let f=r==="risa";if(a){let h=t?0:Math.max(-1.03,Math.min(.89,n)),d=f?.014*u:0;return{pos:t?Te(-.147,-.145+d,.461):Te(-.194,.398+.508*P(h)+d,.504*q(h)),q:ya(t?Te(.32,.21+d,1):Te(.05,P(h)+d,q(h)),Te(.12,1,0)),point:1,pole:Te(-.55,-1,-.16)}}if(f)return{pos:t?Te(.155,-.176+.016*u,.314):Te(.095,.148+.013*u,.218),q:ya(Te(-1,.06,.025),Te(0,1,-.08)),curl:.15,pole:Te(1,-.86,.13)}}}function Ul(i,e,t,n,s,r,o,a,c){let l=Ll(i,e,!1,s,n);if(!l)return;let u=i.w,f=4*u*(1-u);o.lerp(l.pos.applyMatrix4(t.matrix),u),o.z+=.128*f,o.x+=e*.042*f,a.lerp(l.pole,u);let h=o.clone().sub(r);return h.length()>c&&o.copy(r).add(h.setLength(c)),l}function Dl(i){let e=be(null,"Gesto"+i),t=be(e,"Pu\xF1o"+i),{wrist:n,grip:s}=va(e,i,"#1f3649",!0),r=(a,c)=>ee(t,a,c,20,2);r("#103b46",[[-.53,.082],[-.27,.077],[-.173,.072],[-.113,.068],[-.093,.057]]),r("#1f3649",[[-.133,.062],[-.125,.066],[-.076,.061],[-.038,.052],[-.012,.045],[.003,.038],[.011,.021]]),r("#ffba39",[[-.122,.066],[-.12,.068],[-.107,.067],[-.104,.065]]),r("#365368",[[-.077,.061],[-.073,.063],[-.061,.06],[-.058,.055]]),Ei(e);let o=Te(0,-1,0);return function(c){let l=Ll(c,i,!0);if(!l||c.w<=0)return;let{eye:u,yaw:f,pitch:h,w:d}=c;e.position.set(...u),e.rotation.set(-h,f+G,0,"YXZ");let p=n.position.set(i*.265,-.64,.315).lerp(l.pos,d);p.z+=.07*P(G*d),t.position.copy(p);let m=Te(i*.305,-.563,.023).sub(p).normalize();return t.quaternion.setFromUnitVectors(o,m),n.quaternion.identity().slerp(l.q,d),s((1-d)*.7,0,l,d),e}}var md="#103b46",ba="#ffba39";function xd(i,e){let t=new It,n=new $n,s=new It;t.moveTo(23,3),t.lineTo(59,3),t.quadraticCurveTo(79,3,79,23),t.lineTo(79,59),t.quadraticCurveTo(79,79,59,79),t.lineTo(23,79),t.quadraticCurveTo(3,79,3,59),t.lineTo(3,23),t.quadraticCurveTo(3,3,23,3),n.moveTo(27,20),n.quadraticCurveTo(20,20,20,27),n.lineTo(20,55),n.quadraticCurveTo(20,62,27,62),n.lineTo(55,62),n.quadraticCurveTo(62,62,62,55),n.lineTo(62,27),n.quadraticCurveTo(62,20,55,20);for(let[r,o]of[[48,20],[48,37],[41,33],[34,37],[34,20],[27,20]])n.lineTo(r,o);t.holes.push(n),s.moveTo(39,48),s.lineTo(62,48),s.lineTo(91,82),s.lineTo(68,82),s.closePath();for(let r of[t,s]){let f=function(m,g){return c.push(m,g,.216-.25*g-3.45*g*g-2*m*m+(r===s?.0025:0)),c.length/3-1},h=function(m,g,_){for(let v=0;v<3;v++){let b=c[m*3],y=c[m*3+1],R=c[g*3],L=c[g*3+1];if((b-R)**2+(y-L)**2>.032**2){let C=Math.min(m,g)*1024+Math.max(m,g);u.has(C)||u.set(C,f((b+R)/2,(y+L)/2));let T=u.get(C);h(m,T,_),h(T,g,_);return}[m,g,_]=[g,_,m]}l.push(m,_,g)},o=new Cn(r,e(5,3,2)),a=o.attributes.position,c=[],l=[],u=new Map;for(let m=0;m<a.count;m++)f(.00124*(a.getX(m)-44),.00124*(41-a.getY(m)));let d=o.index.array;for(let m=0;m<d.length;m+=3)h(d[m],d[m+1],d[m+2]);let p=new bt;p.setAttribute("position",new Ze(c,3)),p.setIndex(l),Pe(i,p,r===s?ba:"#fff5dc",0,.179,0)}}function Nl(i,{n:e,fino:t,lejos:n,bola:s,hilo:r}){let o=[[.071,.237,.225],[.093,.241,.229],[.145,.236,.225],[.196,.22,.21],[.241,.181,.173],[.273,.114,.109],[.285,.001,.001]];function a(f,h,d=0){let[p,m,g]=Gi(o,h),_=q(f);return[(m+d)*P(f),p+.037*_*(1-h),-.011+(g+d)*_]}let c=e(60,36,24);if(Pe(i,gt(c,e(18,12,6),(f,h)=>a(me*f,h)),md),Pe(i,gt(c,e(4,3,2),(f,h)=>{let[d,p,m]=a(me*f,0,-.068*(1-h)**3);return[d,p-.007*P(G*h),m]}),"#0d303a"),s(i,ba,0,.286,-.011,.021,.012,.021,14),!n){for(let f=0;f<6;f++){let h=me*(f+.5)/6;if(r(i,"#285560",Array.from({length:13},(d,p)=>a(h,p/12,4e-4)),.0022,6,1),t&&f>0&&f<5){let[d,p,m]=a(h+G/6,.54,.001);s(i,"#092d33",d,p,m,.006,.006,.006,8)}}if(Pe(i,gt(c,1,(f,h)=>a(me*f,.059+.019*h,.001)),"#39717a"),x(i,"#092d35",0,.051,-.239,.128,.028,.013,.005),x(i,"#eea73a",.039,.051,-.247,.019,.035,.009,.004),t)for(let f=-2;f<=1;f++)s(i,"#34717b",.017*f,.051,-.246,.004,.004,.002,8)}function l(f,h,d){let p=(f-.5)*2.91,m=P(p),g=q(p);return[.213*m,.082+.03*g*g-.008*h+d,.078+g*_t(.077,.248,h)]}let u=e(42,26,16);Pe(i,gt(u,2,(f,h)=>l(f,1-h,.008),!1),ba),Pe(i,gt(u,2,(f,h)=>l(f,h,-.008),!1),"#d48221"),Pe(i,gt(u,e(6,4,2),(f,h)=>{let d=G*h,[p,m,g]=l(f,1,-.008*q(d));return[p+.007*P(d)*P(2.91*(f-.5)),m,g+.007*P(d)*q(2.91*(f-.5))]},!1),ba),t&&r(i,"#f9df8d",Array.from({length:31},(f,h)=>l(.012+.976*h/30,.94,.008)),.0016,5,1),xd(i,e)}var Qt=[-1,1],gd="#ffbd39",wi="#fff1d7";function Fl(i,e,t,n,s,r){let{n:o,lejos:a,fino:c,bola:l,tira:u,hilo:f,aro:h,tono:d}=r,p=s.variante??0,m=p%2?-1:1,g=s.oficio==="operador",_=[2,5,8].includes(p),v=p%3===1?s.colores?.coat??n:p%3===2?s.colores?.shoe??n:n,b=d(t,"#ffb67d",.14),y=d(t,"#ffd0a0",.29),R=d(t,"#171222",.42),L=p===6||p===9?v:b,C=[6,8,10,16,17,18,19].includes(e),T=d(v,"#1f1830",.3),M=[];function E(U,F,N,B,k,Q=.04){let X=be(U,F,N,B,k);return M.push([X,Q]),X}let S=(U,F,N,B=36,k=null)=>ee(U,F,N,o(B,Math.ceil(.66*B),16),o(2,2,1),1,k);function A(U,F,N,B=[0,0,1],k=12,Q=3){return u(i,F,N.map(([X,...ue])=>[X*U,...ue]),[U*B[0],B[1],B[2]],k,Q)}let w=[3,9,13,15,19,23].includes(e),D=w?.224:.227,O=w?.24:.244,Y=P(1.3*e),te=gt(o(58,36,22),g?o(9,6,5):o(18,12,8),(U,F)=>{let N=me*U,B=q(N),k=P(N),Q=1.76-.7*B+([22,24,29].includes(e)?.39:-.19)*Ke(0,B)**4-.08*+w+.04*Y*k,X=(1-F)*Q+(g?F*(1.14-.18*B):0)+.002,ue=1+.014*q(N*14+.9*F)*P(X)-.16*(1-Xe(F*8));return[D*ue*P(X)*k,.019+O*q(X)*ue,-.013+.213*ue*P(X)*B+.034*Ke(0,-B)*(1-Xe(F*7))]});Pe(i,te,w?R:t);function W(U=.003){for(let F of Qt)A(F,t,[[.136,.14,.079,.02],[.175,.087,.086,.033],[.19,.033,.069,.024],[.184,-U,.057,.006]],[.6,0,1])}function j(U=1){for(let F of Qt){let N=E(i,"Mech\xF3n"+F,F*(g?.164:.181),g?.072:.1,g?.096:.11,.042);u(N,F<0?t:b,[[0,.026,0,.01],[.013*F,-.028,.003,.021,.024],[.004*F,-.103*U,.003,.014],[.014*F,-.151*U,.001,.009],[.002*F,-.19*U,.003,1e-4]],[0,0,1],10,3)}}function Z(U=m,F=0){A(U,t,[[.086,.203,.068,.023],[.025,.191,.13,.083,.059],[-.065,.15-F,.171,.071,.055],[-.149,.098-F,.133,.051,.041],[-.191,.033-F,.089,.01]],[0,.36,1],16,4),A(U,L,[[.077,.213,.073,.005],[-.018,.197,.161,.039,.026],[-.108,.147-F,.176,.042,.026],[-.175,.084-F,.136,.019,.015],[-.198,.068-F,.104,.001]],[0,.4,1],12,4),A(U,t,[[.058,.211,.067,.008],[.101,.161,.146,.059,.046],[.16,.109,.137,.052,.036],[.193,.071,.086,.026],[.198,.029,.064,.005]],[0,0,1],14,4),c&&(A(U,y,[[.056,.208,.12,.001],[-.022,.183,.2,.005],[-.109,.136-F,.201,.004],[-.161,.093-F,.169,.001]],[0,0,1],7,4),A(U,y,[[.112,.203,.131,.001],[.152,.155,.157,.004],[.191,.096,.135,.001]],[0,0,1],7,4))}function H(U=m){for(let F=0;F<2;F++)f(i,F?wi:v,[[U*(.126+F*.014),.126-F*.018,.198-F*.007],[U*(.153+F*.012),.134-F*.018,.185-F*.008],[U*(.178+F*.009),.141-F*.018,.156-F*.009]],.0055,8)}function K(U=m,F=.172,N=.14,B=.179){let k=be(i,"Flor",U*F,N,B);k.rotation.y=U*.58;for(let Q=0;Q<6;Q++){let X=me*Q/6;l(k,wi,.028*P(X),.028*q(X),0,.014,.024,.009,9).rotation.z=-X}l(k,v,0,0,.009,.021,.021,.01,12)}function ie(U,F,N,B){let k=be(i,"Lazo",F,N,B);k.rotation.y=U*.42;for(let Q of Qt)l(k,v,Q*.036,Q*U*.014,-.004,.039,.029,.016,12).rotation.z=Q*.2+U*.21,a||(l(k,T,Q*.025,Q*U*.009,.008,.019,.011,.005,8).rotation.z=U*.35);l(k,v,0,0,.009,.019,.021,.013,12)}function pe(U=.005){for(let F of Qt)A(F,t,[[-.012,.205,.068,.025],[.041,.202,.132,.058,.051],[.105,.159+U,.148,.069,.056],[.175,.087,.112,.045,.034],[.19,.007,.093,.002]],[.45,.15,1],14,4),a||A(F,C&&F===m?v:b,[[0,.211,.121,.001],[.073,.183,.195,.012,.006],[.146,.126,.176,.009,.005],[.19,.051,.135,.001]],[.3,.1,1],9,3)}function Ge(U=.071){let F=gt(o(34,22,12),o(14,10,6),(N,B)=>{let k=2.18*(N-.5),Q=P(k),X=q(k),ue=Ls(1,B*1.12),pt=U-.017*k*k+.004*q(k*14)-.004*P(k*7),We=(1-ue)*Math.acos((pt-.018)/.241)+.01,ft=1-.2*(1-Xe(12*B))+.012*q(14*k);return[.231*Q*P(We)*ft,_t(pt,.018+.241*q(We),Xe(B*10)),-.006+.23*X*P(We)*ft]},!1);Pe(i,F,t)}function nt(U=m,F=0){A(U,t,[[-.148,.117,.09,.014],[-.078,.183,.124,.063],[.009,.207+F,.122,.083],[.119,.179+F,.094,.083],[.169,.102,.097,.027],[.193,.053,.071,.003]],[0,.35,1],15,4),A(U,t,[[.091,.186,.097,.028],[.047,.173+F,.167,.067,.055],[-.064,.148,.181,.069,.046],[-.15,.119,.13,.042],[-.19,.078,.079,.003]],[0,.33,1],14,4),A(U,L,[[.098,.21,.14,.001],[.019,.208+F,.199,.024,.018],[-.086,.165,.211,.024,.015],[-.148,.13,.169,.007],[-.171,.104,.118,1e-4]],[.1,.5,1],11,4)}function Ue(U=m){nt(U,.021),A(U,t,[[.047,.235,.063,.035],[.071,.239,.142,.068],[.001,.189,.197,.067,.047],[-.092,.17,.181,.066,.044],[-.163,.187,.12,.044],[-.179,.212,.094,.001]],[.1,.6,1],14,4),A(U,L,[[.071,.243,.15,.001],[.013,.215,.241,.018,.009],[-.069,.191,.228,.014,.01],[-.14,.18,.17,.001]],[.1,.5,1],9,4)}function st(U=m){A(U,t,[[.135,.174,.077,.034],[.054,.19,.139,.063,.055],[-.025,.154,.177,.084,.055],[-.119,.083,.16,.056,.04],[-.166,.014,.129,.024],[-.161,-.055,.127,.001]],[.1,.3,1],16,4),A(U,t,[[.126,.178,.069,.009],[.153,.143,.129,.049],[.175,.08,.121,.036],[.196,.019,.099,.006]],[.4,0,1],14,4),A(U,v,[[.069,.205,.149,.001],[.016,.182,.227,.018,.009],[-.084,.124,.215,.015,.009],[-.15,.056,.174,.01,.006],[-.182,-.006,.12,.001]],[.2,.5,1],10,4)}function ot(U,F=0){let N=U*(1+.045*(p%4-1)),B=[7,26].includes(e);S(i,R,[[-N-.018,.11,.011,-.13],[-N-.013,.164,.055,-.126],[-N,.223,.088,-.127],[-N*.54,.235,.131,-.119],[-.012,.231,.167,-.097],[.097,B?.198:.222,B?.144:.17,B?-.045:-.071],[.192,.164,.122,-.064],[.236,.084,.07,-.061],[.25,.001,.001,-.058]],42,(k,Q,X,ue,pt)=>[k+.009*F*q(24*Q),Q-.009*(1-pt)*q(8*ue),X+.005*P(11*ue)]);for(let k of Qt){let Q=F*k;A(k,t,[[.126,.151,.061,.022],[B?.151:.179,.114,.049,B?.032:.063,.07],[.202,0,.041,.057,.075],[.206+.017*Q,-.47*N,.031,.053,.067],[.205-.014*Q,-.85*N,.053,.042,.055],[.179+.037*Lt(F),-N-.016,.063,.001]],[.65,0,1],14,4),a||A(k,C&&k===m?v:b,[[B?.167:.182,B?.065:.108,.082,.001],[.197,.03,.115,.015,.007],[.213+.017*Q,-.47*N,.097,.013,.008],[.202-.014*Q,-.86*N,.108,.01,.005],[.188+.036*Lt(F),-N,.075,.001]],[.2,0,1],9,3)}}function vt(U,F,N,B,k,Q,X,ue){l(U,t,F,N,B,k,Q,X,20);let pt=a?Math.ceil(ue*.55):ue;for(let We=0;We<pt;We++){let ft=me*We/pt,at=.36+.042*P(We*12.3),Mn=.88+.07*q(We*5.4);l(U,We%5===1?d(t,b,.34):t,F+k*Mn*P(ft),N+Q*Mn*q(ft),B+X*.12*P(We*1.5),at*k,at*Q,at*X,12)}if(!a)for(let We of Qt)for(let ft=0;ft<6;ft++){let at=me*(ft+.12)/6;l(U,t,F+k*.53*P(at),N+Q*.53*q(at),B+We*X*.72,.36*k,.37*Q,.32*X,10)}}function qe(U=.153,F=.059){let N=o(14,12,9)+p%3;U+=.003*(p%4);for(let B=0;B<N;B++){let k=me*B/N,Q=F*(1+.12*q(B*4));l(i,B%4===1?b:t,.169*P(k),U-.028*q(k)+.012*P(k*4),.153*q(k)-.016,Q,Q*1.16,Q,13)}l(i,t,0,U+.043,-.015,.187,.108,.17,20)}function ne(){if(l(i,t,0,.063,-.079,.216,.211,.18,26),!a)for(let N of Qt)for(let B=0;B<4;B++){let k=.35*B+.17;A(N,B%2?t:b,[[.095,-.103,-.108,.017],[.167-.035*B,-.012,-.156-.028*B,.061,.033],[.172-.043*B,.14,-.147-.023*B,.072,.039],[.05,.266,-.075,.018]],[P(k),0,-1],11,3)}let U=E(i,"Mo\xF1o",-.025*m,.256,-.096);h(U,v,0,-.016,.003,.099,.019,26).rotation.x=G/2-.24,l(U,t,0,.063,-.016,.134,.121,.119,20);let F=a?6:8;for(let N=0;N<F;N++){let B=me*N/F,k=P(B),Q=q(B);u(U,N%3===0?L:t,[[.055*k,-.019,.055*Q,.026],[.099*k,.033,.103*Q,.053,.042],[.106*P(B+.33),.102,.098*q(B+.33),.06,.048],[.062*P(B+.85),.158,.051*q(B+.85),.052,.038],[.008,.166,0,.004]],[k,0,Q],11,3)}for(let N of Qt)A(N,t,[[.078,.202,.069,.039],[.174,.132,.074,.069,.069],[.191,.053,.076,.034],[.187,.002,.067,.017],[.171,-.053,.081,.002]],[.7,0,1],12,4)}function le(U,F=!1){let N=F?.116:.028,B=F?.207:.167,k=F?-.113:-.198,Q=E(i,"Coleta",U*N,B,k,.061);l(Q,v,0,0,0,.063,.061,.06,16),u(Q,t,[[0,0,0,.038],[U*.031,.023,-.047,.058],[U*.1,-.008,-.097,.086],[U*.141,-.115,-.125,.082],[U*.127,-.259,-.136,.063],[U*.167,-.329,-.14,.038],[U*.193,-.332,-.143,1e-4]],[0,0,1],15,4),a||u(Q,L,[[0,0,0,.002],[U*.072,.004,-.015,.024],[U*.144,-.046,-.036,.028],[U*.168,-.176,-.054,.024],[U*.146,-.259,-.076,.013],[U*.176,-.33,-.111,.002]],[0,0,1],10,4)}function fe(U,F){let N=E(i,"Trenza"+U,U*(F?.173:.194),F?.105:.008,F?-.073:.031,.038*U),B=(F?7:6)-(_?1:0);for(let k=0;k<B;k++){let Q=.046-k*.002,X=-.048*k,ue=U*(.021+.011*P(k*.8)+(F?.022:0)),pt=.012*k;for(let We of Qt)l(N,We===1?t:d(t,b,.41),ue+.013*We,X+.008*We,pt,Q*.78,Q*1.23,Q*.86,11).rotation.z=We*.47;(k===2&&F||k===B-1)&&(h(N,v,ue,X-.019,pt,.035,.008,16).rotation.x=G/2-.21)}l(N,t,.02*U,-.048*B-.009,.012*B,.03,.045,.028,12)}function Ae(U,F=.041,N=.095){let B=be(i,"Cinta",0,N,-.011);B.rotation.z=m*.035,S(B,U,[[-F*.5,.22,.212],[-F*.41,.232,.22],[F*.36,.226,.21],[F*.5,.21,.193]],46),a||S(B,wi,[[-F*.22,.233,.221],[-F*.12,.233,.22]],44)}function z(U){let F=U==="lana",N=U==="andino",B=be(i,"Gorro",0,F?.107:.119,-.013);B.rotation.z=-m*(N?.026:.078),B.rotation.x=-.09;let k=F?v:N?T:d(t,v,p%2?.28:.14),Q=d(k,"#271934",.14);if(S(B,Q,[[-.016,.217,.207],[.05,.228,.216],[.1,.216,.203,-.004],[.156,.18,.171,F?-.014:-.034],[.191,.127,.122,F?-.025:-.073],[.206,.072,.077,F?-.026:-.106],[.21,.005,.006,F?-.026:-.114]],54,(X,ue,pt,We)=>[X*(1+.008*q(22*We)),ue,pt*(1+.008*q(22*We))]),S(B,k,[[-.036,.217,.203],[-.032,.234,.218],[-.019,.24,.224],[.031,.238,.222],[.046,.231,.216],[.049,.218,.205]],92,(X,ue,pt,We)=>[X*(1+.006*q(We*40)),ue,pt*(1+.006*q(We*40))]),_&&!N&&(S(B,wi,[[-.022,.242,.226],[-.015,.243,.227]],44),S(B,T,[[.009,.243,.227],[.021,.242,.226]],44)),F&&(p===3||p===7)&&l(B,wi,0,.214,-.027,.054,.05,.054,14),c&&F)for(let X=0;X<10;X++){let ue=X*me/10;f(B,d(k,"#2d1920",.22),[[.224*P(ue),.049,.213*q(ue)],[.212*P(ue),.111,.201*q(ue)-.007],[.164*P(ue),.169,.155*q(ue)-.018],[.093*P(ue),.202,.1*q(ue)-.025],[.005*P(ue),.211,.006*q(ue)-.026]],.002,5,2)}if(N){l(B,v,0,.216,-.086,.059,.055,.058,14),S(B,v,[[-.023,.241,.226],[-.016,.242,.227],[.015,.242,.227],[.023,.24,.225]],42);for(let X of Qt){l(B,k,X*.217,-.091,.021,.039,.113,.092,14);let ue=E(B,"Borla"+X,X*.233,-.169,.025,.088);f(ue,wi,[[0,0,0],[X*.015,-.072,.003],[X*.009,-.116,.03]],.008),l(ue,v,X*.009,-.116,.03,.028,.033,.028,11)}if(!a)for(let X=0;X<20;X++){let ue=X*me/20,pt=x(B,wi,.242*P(ue),0,.226*q(ue),.019,.019,.004);pt.rotation.order="YXZ",pt.rotation.y=ue,pt.rotation.z=G/4}}else{let X=be(B,"Etiqueta",m*.121,.004,.195);X.rotation.y=m*.54,x(X,F?wi:v,0,0,0,.056,.068,.007,a?0:.004),a||(f(X,"#7c382e",[[-.019,-.01,.004],[.001,.013,.004],[.019,-.01,.004]],.003,6,1),l(X,gd,.013,.012,.005,.005,.005,.002,8))}if(W(.046),!a)for(let X of Qt)for(let ue=0;ue<4;ue++)l(i,ue%2?R:t,X*(.169-.042*ue),-.027-.009*ue,-.093-.035*ue,.044,.068,.043,11);for(let X=0;X<4;X++){let ue=-.126+X*.055;A(m,X%2?b:t,[[ue+.016,.125,.13,.01],[ue+.017,.087,.151,.044,.026],[ue-.01,.064+.006*X,.163,.028,.021],[ue-.03,.073+.006*X,.163,.001]])}}function $(U){let F=be(i,"Gorra",0,.114,-.009);F.rotation.y=(U?G:0)+m*(.14+.04*(p%3)),F.rotation.x=-.075;let N=d(s.colores?.coat??t,"#232137",p>5?.19:.4);if(S(F,N,[[-.043,.22,.209],[-.035,.241,.226],[.033,.233,.215],[.086,.224,.2],[.155,.169,.157],[.185,.095,.11],[.2,.003,.004]],48),l(F,v,0,.201,0,.023,.013,.022,12),l(F,v,0,-.038,.196,.211,.015,.153,24),!a)for(let B=0;B<6;B++){let k=me*B/6+G/6;f(F,d(N,wi,.21),[[.239*P(k),-.034,.225*q(k)],[.232*P(k),.055,.212*q(k)],[.184*P(k),.14,.172*q(k)],[.088*P(k),.19,.102*q(k)],[0,.2,0]],.0026,6,4)}if(U){if(l(F,t,0,-.015,-.212,.087,.071,.018,16),x(F,v,0,-.026,-.229,.184,.028,.014,a?0:.006),!a)for(let B=-2;B<=2;B++)l(F,N,.018*B,-.026,-.238,.004,.004,.003,8)}else l(F,wi,0,.035,.214,.047,.047,.007,16),x(F,v,0,.035,.222,.04,.04,.004).rotation.z=G*.25}function re(){pe(.008);for(let U of Qt){let F=E(i,"Rodete"+U,U*.164,.209,-.065,.021*U);if(l(F,t,0,.018,0,.106,.103,.1,22),h(F,n,0,-.044,0,.081,.011,24).rotation.x=G/2,!a)for(let N=0;N<4;N++){let B=-.95+N*.59;u(F,N===2?"#ff98ba":t,[[.056*P(B),-.048,.053*q(B),.013],[.09*P(B),.013,.087*q(B),.023,.019],[.075*P(B+.44),.076,.07*q(B+.44),.026,.019],[0,.116,0,.005]],[P(B),0,q(B)],10,4)}A(U,t,[[.145,.159,.063,.021],[.185,.076,.088,.029],[.194,-.043,.097,.026],[.177,-.151,.082,.021],[.195,-.203,.082,.001]]),a||A(U,"#ffc3d8",[[.176,.11,.108,.001],[.189,.028,.124,.005],[.186,-.078,.119,.005],[.183,-.157,.1,.001]])}for(let U of[0,.022])f(i,"#ffcd68",[[-.17,.09+U,.166],[-.139,.11+U,.187],[-.107,.13+U,.202]],.0055,8,3)}function ve(){Nl(i,r);let U=[1,5,13,23,25,29].includes(e),F={6:.18,7:.12,8:.22,10:.3,11:.269,20:.15,26:.21,28:.18}[e],N=([7,8,11,28].includes(e)?.016:.005)*m;if(F){let k=F*(1+.034*(p%4-1));S(i,R,[[-k-.01,.055,.022,-.127],[-k,.18,.064,-.131],[-.88*k,.213,.093,-.128],[-.48*k,.222,.128,-.112],[-.018,.226,.143,-.081],[.036,.208,.117,-.057],[.088,.154,.086,-.048]],36,(Q,X,ue,pt,We)=>[Q+N*P(24*X)*(1-We),X-.009*(1-We)*q(8*pt),ue+.004*P(11*pt)]);for(let Q of Qt)A(Q,t,[[.156,.092,.061,.017],[.182,.043,.069,.034,.041],[.205,-.04,.056,.049,.055],[.204+N,-.55*k,.057,.054,.062],[.199-N,-.89*k,.065,.041,.051],[.171+2*Lt(N),-k-.023,.063,.001]],[.5,0,1],13,4),a||A(Q,C&&Q===m?v:L,[[.181,.054,.093,.001],[.205,-.039,.112,.012,.005],[.21+N,-.55*k,.119,.016,.008],[.196-N,-.89*k,.115,.009,.005],[.174+2*Lt(N),-k-.015,.077,.001]],[.25,0,1],9,3)}else if(U){let k=o(13,10,8)+p%3;for(let Q=0;Q<k;Q++){let X=1.25+3.78*Q/(k-1),ue=(e===29?.068:e===5?.052:.042)*(1+.13*P(Q*3.4));l(i,Q%4===1?b:t,.186*P(X),.021+.043*q(X)-.68*ue+.008*P(Q*5),.177*q(X)-.01,ue,1.1*ue,ue,12)}}else if(e===4)for(let k of Qt)vt(i,.195*k,-.073,-.135,.092,.085,.098,10);else if(e===12||e===24)for(let k of Qt)fe(k,!1);else if(e===0){if(l(i,t,0,-.052,-.227,.116,.1,.096,18),!a)for(let k=-2;k<=2;k++){let Q=.52*k;u(i,k===1?L:t,[[.056*P(Q),-.11,-.229,.021],[.105*P(Q),-.067,-.219-.092*q(Q),.037,.023],[.079*P(Q+.3),-.003,-.219-.064*q(Q+.3),.032],[0,.011,-.198,.013]],[P(Q),0,-q(Q)],10,3)}}else if([2,16,18,22].includes(e))for(let k of e===16?Qt:[e===18?-m:m]){let Q=E(i,"Coleta"+k,k*(e===16?.163:.11),-.015,-.156,.064);l(Q,v,0,0,0,.046,.047,.042,12),u(Q,t,[[0,0,0,.027],[.042*k,-.018,-.049,.052],[.089*k,-.083,-.065,.075],[.083*k,-.182,-.074,.061],[.121*k,-.254,-.076,.033],[.159*k,-.257,-.069,.001]],[0,0,1],14,4),a||u(Q,C?v:b,[[.032*k,-.018,-.009,.001],[.082*k,-.077,.006,.017,.008],[.099*k,-.169,-.012,.014,.007],[.12*k,-.238,-.044,.001]],[0,0,1],9,3)}if([0,2,4,12,16,18,22].includes(e)?j(e===16?1.18:.95):F||W([14,17,21,27].includes(e)?.046:.015),[4,10,16,20].includes(e)&&!_)for(let k=-3;k<=3;k++){let Q=k*.041,X=.185-.0025*k*k;u(i,k===m&&C?v:t,[[Q*.82,.132,X-.04,.015],[Q,.103,X-.012,.03,.022],[Q,.081,X-.007,.025,.016],[Q+.005*m,.074-.002*Lt(k),X-.018,.001]],[0,0,1],10,3)}else if(![5,9,13,15,23,24,27,29].includes(e)||_){let k=(e%3===2?-1:1)*m,Q=[6,8,17,19].includes(e);A(k,t,[[.054,.127,.143,.017],[.002,.111,.164,.028,.022],[-.064,.096,.164,.027,.021],[-.132,.074,.135,.025,.024],[-.17,.04,.104,.013],[-.175,Q?-.036:.012,.096,.001]],[.24,.4,1],12,3),a||A(k,C?v:L,[[.015,.109,.176,.001],[-.061,.091,.184,.008,.005],[-.129,.067,.156,.008,.005],[-.171,.035,.116,.001]],[.2,.4,1],8,3)}if(e===18&&K(m,.216,.011,.095),e===28&&ie(m,m*.219,.008,.096),!a&&[0,6,14,20].includes(e))for(let k of[0,.014])f(i,k?v:wi,[[.148*m,.043+k,.129],[.17*m,.033+k,.121],[.187*m,.023+k,.109]],.004,7,2)}if(g)ve();else if(s.oficio==="libreria")re();else switch(e){case 0:ne(),Z(),p===4||p===7?K(m):H(),j();break;case 1:z("lana");break;case 2:le(m,!0),_?(Z(-m),H(-m)):(pe(.018),K(-m)),j(1.13);break;case 3:if(W(.01),_){Ue(-m);break}nt(-m,.014);for(let U=0;U<3;U++)A(m,U===1?b:t,[[.071-.053*U,.186,.097,.022],[.107-.06*U,.17,.171,.045],[.157-.068*U,.112,.154+.021*U,.034],[.202-.072*U,.097-.011*U,.13+.025*U,.001]]);break;case 4:_?pe():Ge(.085);for(let U of Qt)vt(i,.181*U,_?.116:.185,-.085,.113,.12,.106,12);j(.92);break;case 5:qe(.158,.071),W(.03);break;case 6:ot(.188,.26),st(-m),H(m);break;case 7:ot(.121,.56),z("ca\xEDdo");break;case 8:ot(.239,.92),nt(m,.024),A(m,v,[[.092,.179,.07,.002],[.082,.14,.206,.02],[-.011,.103,.201,.016],[-.092,.061,.177,.001]]);break;case 9:_?nt():Ue();break;case 10:ot(.328,.19),_?Ge(.067):pe(.019);break;case 11:ot(.289,.61),_?Z():pe();break;case 12:for(let U of Qt){fe(U,!0);for(let F=0;F<3;F++)A(U,F===2?b:t,[[.022+F*.039,.148-.02*F,.129-.016*F,.021],[.039+F*.047,.205-.018*F,.125-.024*F,.034],[.082+.03*F,.225-.02*F,.034,.046],[.162,.117,-.11,.018]],[1,0,0],11,4)}break;case 13:qe(.188,_?.068:.05),W(.003);break;case 14:Z(-m,.014),W(.055),H(-m);break;case 15:nt(),W(.015);break;case 16:Ge(.065);for(let U of Qt)le(U,!0),ie(U,U*.188,.161,.101);j(1.32);break;case 17:st(m),W(.045);break;case 18:le(-m,!0),Ue(-m),j(),K(m,.202,.113,.142);break;case 19:nt(-m,.024),W(.018);for(let U=0;U<3;U++)A(m,U===1?v:t,[[-.112+U*.072,.171,.102,.036],[-.098+U*.072,.224,.16,.044],[-.077+U*.073,.272,.133,.036],[-.044+U*.078,.315-.016*U,.097,2e-4]],[0,.6,1],12,3);break;case 20:ot(.167),_?(Z(),K()):(Ge(.088),H());break;case 21:_?Z():pe(.013),W(.044);break;case 22:le(m,!0),Ae(v,.072,.111),j(.91);break;case 23:qe(.163,.053),Ae(v,.048);break;case 24:for(let U of Qt)fe(U,!1);if(Ae(v,.057,.109),!a)for(let U=-6;U<=6;U++){let F=U*.233,N=x(i,T,.23*P(F),.115+m*.008*P(F),-.011+.218*q(F),.015,.015,.006);N.rotation.order="YXZ",N.rotation.y=F,N.rotation.z=G/4}break;case 25:z("andino");break;case 26:ot(.237,.32),$(!1);break;case 27:W(.029),$(!0);break;case 28:ot(.184,-.9),Ue(-m),ie(m,m*.178,.207,.174);break;case 29:vt(i,0,.132,-.051,_?.242:.259,_?.185:.219,.207,20);break}return U=>{for(let F=0;F<M.length;F++){let[N,B]=M[F];N.rotation.z=B*P(17*U+F),N.rotation.x=B*(.61*P(29*U)+.43*P(11*U+F))}}}var nr=(i,e,t,n)=>fo(-i*i/(t*t)-e*e/(n*n)),Z0="#12101a",J0="#ffba35",_d="#fff1cb",vd="#dde3fc",zl=[-1,1],yd=[[1,1,.94,"punto",82,6,38,"","","aro"],[1.04,1,1.04,"punto",80,10,41,"redonda","corta",""],[.97,.98,.9,"\xF3valo",85,5,40,"","","perla"],[1.03,.98,1.06,"seda",82,8,47,"","",""],[1.06,.95,1.08,"arco",80,6,36,"","","gota"],[1.04,.96,1.13,"\xF3valo",79,9,40,"fina","sombra",""],[.96,1.02,.87,"ala",80,6,33,"","","doble"],[.95,1.04,.96,"luna",78,8,38,"","chivo","aro"],[.97,.98,.93,"ojal",83,6,41,"","","aro"],[1.05,1.01,1.17,"punto",84,10,46,"","patillas","perla"],[.98,1.04,.88,"ala",82,6,36,"","","doble"],[1.06,1.05,1.12,"luna",79,10,44,"","larga","doble"],[1.02,.96,.98,"punto",86,7,43,"","","grande"],[.99,1.03,1.1,"ojal",79,9,42,"","sombra","perla"],[.95,1.03,.91,"\xF3valo",77,6,34,"recta","","perla"],[.97,1.02,1.01,"punto",81,9,38,"recta","chivo",""],[.98,.99,.85,"ojal",83,5,33,"","","gota"],[.93,1.04,.93,"ala",80,6,37,"","mosca","doble"],[1,1,.92,"ala",84,7,43,"","","gota"],[.96,.98,.94,"\xF3valo",80,8,43,"","","doble"],[1.06,.95,1.05,"punto",81,6,36,"redonda","","perla"],[1.03,.99,1.13,"arco",81,10,40,"fina","bigote",""],[.96,1.01,1.04,"seda",80,7,44,"","","perla"],[1.04,1.04,1.15,"\xF3valo",83,10,47,"","corta",""],[1.03,.98,1.04,"\xF3valo",84,7,38,"","","gota"],[1.06,.98,1.09,"punto",79,9,42,"","bigote",""],[1,1.01,.94,"luna",82,6,42,"","","aro"],[1.03,.95,1.03,"arco",80,8,44,"","","perla"],[1.05,.96,.91,"ojal",81,6,42,"mariposa","","perla"],[.99,1.02,1.1,"seda",83,10,41,"recta","patillas",""]],bd={punto:[.021,.022,1,0],\u00F3valo:[.018,.026,1,0],seda:[.025,.016,.95,.04],ala:[.025,.018,1.42,.17],ojal:[.023,.021,1.24,.07],luna:[.021,.015,1,-.08],arco:[.021,.021,1,0]};function Md(i){let e=!!i.lejano,t=!!i.medio&&!e,n=!t&&!e,s=(u,f,h)=>e?h:t?f:u;function r(u,f,h,d,p,m,g=m,_=m,v=12){let b=v>16?s(v,Math.round(.66*v),9):s(v,Ke(6,Math.round(.7*v)),6);return I(u,f,h,d,p,m,g,_,b)}function o(u,f,h,d=[0,0,1],p=10,m=3){return Qe(u,f,h,d,s(p,Ke(5,Math.ceil(.72*p)),p>9?6:4),s(m,Ke(1,m-1),1))}function a(u,f,h,d=.003,p=7,m=2){return o(u,f,h.map(g=>[...g,d]),[0,0,1],p,m)}function c(u,f,h,d,p,m,g,_=24){return Pe(u,new Hi(m,g,s(7,5,4),s(_,Math.ceil(.68*_),10)),f,h,d,p)}function l(u,f,h){return new Je(u).convertLinearToSRGB().lerp(new Je(f).convertLinearToSRGB(),h).convertSRGBToLinear()}return{n:s,lejos:e,medio:t,fino:n,bola:r,tira:o,hilo:a,aro:c,tono:l}}function Ol(i,e,t,n={}){let s=n.base??+e,r=n.variante??0,[o,a,c,l,u,f,h,d,p,m]=yd[s],g=be(i,"Cuello"),_=be(g,"Cabeza",0,.14,.004);_.scale.set(o,a,1);let v=Md(n),{n:b,lejos:y,fino:R,bola:L,tira:C,hilo:T,aro:M,tono:E}=v,S=n.oficio==="libreria",A=S?"#ed72a4":n.pelo??(e?"#30232d":"#712f25"),w=n.acento??(e?"#ec642f":J0),D=[6,7,8,10,11,14,16,17,19].includes(s)?vd:J0,O=S?"redonda":d?r===4?"fina":r===7?"recta":d:r===7&&l!=="ala"?"fina":"",Y=O==="fina"?E(A,D,.42):E("#292438",w,[2,5,8].includes(r)?.42:0),te=r===3?l==="\xF3valo"?"punto":"\xF3valo":r===5?"punto":r===8?e?"seda":"ojal":l,W=u*.001+(r===2?.003:r===6?-.003:0),j=-.012+(s%4-1.5)*.002,Z=[[-.194,.001,.001,.033],[-.183,.071*c,.074,.032],[-.155,.131*c,.118,.019],[-.112,.17*(1+(c-1)*.45),.149,.008],[-.06,.195,.172,0],[.001,.202,.182,-.003],[.063,.2,.186,-.008],[.119,.188,.18,-.011],[.171,.157,.148,-.013],[.208,.099,.1,-.014],[.225,.001,.001,-.013]],H=b(48,30,18),K=Array.from({length:H+1},(N,B)=>Gi(Z,B/H)),ie=(N,B)=>.006*nr(Lt(N)-.105,B+.066,.054,.038)+.007*nr(N,B+.108,.071,.039)+.006*nr(N,B+.026,.022,.038)+(e?.03:.022)*nr(N,B+.053,e?.03:.024,.021);function pe(N){let B=1;for(;B<H&&K[B][0]<N;)B++;let k=K[B-1],Q=K[B],X=hn((N-k[0])/(Q[0]-k[0]));return[_t(k[1],Q[1],X),_t(k[2],Q[2],X),_t(k[3],Q[3],X)]}function Ge(N,B){let[k,Q,X]=pe(B);return X+Q*Pn(Ke(0,1-(N/k)**2))+ie(N,B)}let nt=gt(b(66,42,26),H,(N,B,k,Q)=>{let X=me*N-.46*P(me*N),[ue,pt,We,ft]=K[Q],at=pt*P(X);return[at,ue,ft+We*q(X)+(q(X)>0?ie(at,ue):0)]}),Ue=new Je(t),st=E(t,"#db3346",e?.25:.27+.19*Ue.r);Pe(_,nt,(N,B,k)=>{let Q=nr(Lt(N)-.111,B+.06,.049,.03)+nr(N,B+.054,.029,.022)*.49;return Ue.clone().lerp(st,k>0?Q:0).multiplyScalar(1-.13*Xe((-B-.125)/.065))});let ot=r===9&&e&&!p?"sombra":r===4&&p==="sombra"?"corta":r===6&&p==="chivo"?"mosca":p,vt=E(A,"#251925",.33);if(["sombra","corta","larga"].includes(ot)){let N=ot==="larga",B=ot==="sombra",k=gt(b(52,34,22),b(9,6,4),(Q,X)=>{let ue=(Q-.5)*3.32,pt=-.151+.05*Xe((Lt(ue)-.14)/.55)+.102*Xe((Lt(ue)-.65)/.78)+.011*nr(ue,0,.14,1),We=_t(-.193,pt,X),[ft,at,Mn]=pe(We),sn=ft*P(ue),rn=(N?.016:B?.002:.006)+.002*X;return[sn+P(ue)*rn,We-(N?.065:.004)*(1-X)**2,Mn+q(ue)*(at+rn)+ie(sn,We)]},!1);Pe(_,k,B?E(t,vt,.34):E(A,t,.08))}if(["bigote","larga","chivo","mosca"].includes(ot)&&((ot==="mosca"||ot==="chivo")&&(C(_,vt,[[-.021,-.147,.126,.001],[0,-.156,.136,.013],[.021,-.147,.126,.001]]),ot==="chivo"&&L(_,A,0,-.176,.104,.06,.032,.032,16)),ot!=="mosca"))for(let N of zl)C(_,A,[[N*.002,-.081,.174,.006],[N*.019,-.079,.175,.012],[N*.045,-.081,.17,.011],[N*.066,-.087,.161,.007],[N*.077,-.078,.154,1e-4]],[0,0,1],10,3);let qe=[],ne=[],le=S?"#903e63":E(A,"#1d1320",.3);for(let N of zl){let B=be(_,"Oreja"+N,N*.199,-.036,.005);if(B.rotation.z=-.24*N,L(B,t,0,0,0,.039,.052,.03,16),y||(L(B,E(t,"#9c3042",.45),N*.008,.002,.018,.022,.033,.014,10),R&&L(B,t,-N*.002,-.004,.024,.013,.018,.009,8)),m){if(m==="aro"||m==="doble"||m==="grande"){let Xt=m==="grande";M(B,D,N*.011,-(Xt?.07:.057),.02,Xt?.039:.022,.005,20).rotation.y=N*.49,m==="doble"&&!y&&(M(B,D,N*.024,-.033,.015,.012,.003,16).rotation.y=N*.61)}m==="gota"&&(T(B,D,[[N*.009,-.037,.023],[N*.015,-.073,.023]],.003),L(B,w,N*.014,-.079,.022,.012,.02,.012,10)),L(B,m==="perla"&&r%3?w:m==="perla"?_d:D,N*.011,-.036,.021,m==="perla"?.012:.008,.01,.009,10)}ot==="patillas"&&C(_,A,[[N*.178,.116,.048,.016],[N*.194,.049,.061,.023],[N*.185,-.028,.067,.019],[N*.174,-.067,.07,.011]],[N,.3,.15]);let k=N*W,Q=j,X=Ge(k,Q),ue=be(_,"\xD3rbita"+N,k,Q,X+7e-4);ue.rotation.y=.37*N;let pt=be(ue,"Ojo"+N),We=be(pt,"Mirada"+N),[ft,at,Mn,sn]=bd[te];Pe(We,gt(b(24,16,10),b(5,4,3),(Xt,ii)=>{let fi=-me*Xt,Gt=P(fi),on=q(fi),Yi=q(ii*1.57);return[Yi*ft*Gt,Yi*at*on*(1-(Mn-1)*Gt*Gt),.009*P(ii*1.57)-.0016]}),Z0),L(We,"#ffffff",-ft*.32,at*.35,.007,.0058,.0058,.002,10),(te==="ala"||te==="ojal")&&!y&&C(We,Z0,[[N*.002,at*.71,.002,.001],[N*.016,at*.52,.003,.0044],[N*(ft+.001),at*.42,.001,.0032],[N*(ft+.009),at*.77,0,1e-4]],[0,0,1],7,3);let rn=be(ue,"P\xE1rpado"+N);C(rn,Z0,[[-ft*1.13,-.002,.002,.0018],[-ft*.72,.005,.003,.0047],[0,.01,.004,.0052],[ft*.72,.005,.003,.0047],[ft*1.13,-.002,.002,.0018]],[0,0,1],8,3),qe.push({d:N,eye:pt,iris:We,blink:rn,angulo:sn});let xs=be(_,"Ceja"+N,k,.046,Ge(k,.046)+.006);xs.rotation.y=.39*N;let gs=.001*f,_s=te==="punto"?.009:te==="ala"?.004:.006;if(C(xs,le,[[-N*.035,-.003,-.003,.001],[-N*.026,.001,-.001,gs*.82],[N*.002,_s,0,gs],[.024*N,_s*.65,-.002,gs*.74],[.039*N,-.004,-.004,4e-4]],[0,0,1],9,3),ne.push({d:N,brow:xs}),!y&&([0,2,6,20,22,25,26].includes(s)||r===4)){let Xt=E(t,"#703532",.6);for(let[ii,fi,Gt]of[[.101,-.055,.0026],[.118,-.063,.0023],[.134,-.054,.0021],[.087,-.064,.0018],[.061,-.055,.0017]]){let on=fi+.002*N;L(_,Xt,ii*N,on,Ge(ii*N,on)+3e-4,Gt,Gt,Gt,6)}}if(O){let Xt=Y,ii=O==="mariposa",fi=O==="recta",Gt=be(_,"Marco"+N,N*.082,-.008,.179);Gt.rotation.y=.27*N;let on=O==="fina"?.0038:.0056,Yi=(Bi,vs)=>Math.sign(Bi)*ha(Lt(Bi),vs),Xr=gt(b(36,26,16),b(7,5,4),(Bi,vs)=>{let ys=-me*Bi,si=q(ys),Ot=P(ys),Sn=on*q(me*vs),Tn=fi?.5:ii?.77:1;return[(.061+Sn)*Yi(Ot,Tn),((fi?.044:.053)+Sn)*Yi(si,Tn)+(ii?.018*N*Ot*Ke(0,si+.7):0),on*P(me*vs)]});Pe(Gt,Xr,Xt),T(_,Xt,[[N*.14,.003,.164],[N*.163,.005,.141],[N*.198,.004,.045],[N*.204,-.011,-.014]],.005,7,3),y||L(_,D,N*.146,.004,.164,.006,.005,.005,8)}}if(O&&T(_,Y,[[-.024,.002,.195],[0,.012,.199],[.024,.002,.195]],.005,8,4),!y&&[6,16,18,28].includes(s)&&L(_,vt,-.107,-.057,Ge(-.107,-.057),.0036,.0036,.0036,8),n.guia){let N=be(_,"Auricular"),B="#152534";T(N,B,[[.197,.09,-.016],[.22,.038,-.009],[.227,-.028,.024]],.011,10,4),L(N,B,.223,-.038,.029,.037,.058,.053,20),L(N,"#294454",.245,-.038,.04,.022,.045,.041,18),L(N,J0,.257,-.035,.051,.011,.025,.022,16),T(N,B,[[.238,-.047,.068],[.214,-.088,.102],[.162,-.108,.149],[.091,-.114,.19]],.0065,9,4),L(N,B,.082,-.114,.193,.029,.016,.016,16).rotation.y=.3}let fe=Fl(_,s,A,w,n,v),Ae=[],z=b(26,16,10),$=b(4,3,2);for(let N=0;N<(y?2:3);N++){let B=gt(z,$,(Q,X)=>[Q,X,0],!1),k=pa(_,B,["#481929","#fff6e4","#ed716f"][N],"Labio"+N);Ae.push(k)}let re=["bigote","larga","chivo"].includes(ot),ve=re?-.113:-.104,U=[];function F(N,B,k,Q,X,ue,pt){let[We,ft,at]=B,Mn=N+s%4*1.07,sn=me*Mn/18,rn=1-Xe((Lt((Mn+.83)%3.6-1.8)-.012)/.075),xs=1-Xe((Lt((Mn+1.42)%6-3)-.012)/.06),gs=Ke(rn,xs),_s=te==="arco"?1-Xe(1.35*(ft+at)):Xe((We-.76)*4)*(te==="seda"||te==="luna"),Xt=Ke(gs,_s),ii=(1-Xt)*(1-.12*We-.28*ft+.16*at),fi=.002*P(sn*4)+.0015*Math.tanh(6*P(sn*7))+pt*.006;for(let{d:Ot,eye:Sn,iris:Tn,blink:ri,angulo:bs}of qe)Sn.scale.y=Ke(.001,ii),Sn.scale.x=Ke(.001,1-Xt**4),ri.scale.set(Ke(.001,Xt),Ke(.001,Xt*(1-.36*gs*_s)),1),ri.position.y=-.005,Tn.position.x=fi,Tn.position.y=.001*q(sn*6)-.002*ft,Sn.rotation.z=(bs+.32*ft)*Ot,Tn.scale.setScalar(1+.07*at);for(let{d:Ot,brow:Sn}of ne){let Tn=.003*P(6*sn+Ot*.6)+.005*We-.014*ft+.022*at+k*(.008*Q+.004*Ot*P(11*sn));Sn.position.y=(O?.051:.043)+Tn,Sn.position.z=Ge(Ot*W,Sn.position.y)+.006,Sn.rotation.z=Ot*(.52*ft-.1*We-.12*at+.045*P(sn*9+Ot))}let Gt=hn(.54*We+.77*at+X*k,0,1.2),on=hn(at*.8+ue*k);if(fe(sn),U[0]===We&&U[1]===ft&&U[2]===at&&U[3]===Gt&&U[4]===on)return;U=[We,ft,at,Gt,on];let Yi=(.013+.01*We-.029*ft-.013*at)*(1-.84*on),Xr=_t(h*.001+.014*We-.004*ft,.015+.004*Gt,on),Bi=.0074+(re?.029:.034)*Gt,vs=.31*Ke(5e-4,hn((Gt-.12)*1.95)*(1-.94*on)),ys=on*Bi*.43,si=Xe(Gt*2);for(let Ot=0;Ot<Ae.length;Ot++)gt(z,$,(Sn,Tn)=>{let ri=Sn*2-1,bs=ri*Xr,Hs=ha(Ke(0,1-ri*ri),.35+.18*Gt),hr=ve+Yi*ri*ri+Gt*.007*Hs+ys*(Hs-1),dr=Bi*Hs,Zi=hr-dr,ki=Ot===0?_t(Zi,hr,Tn):Ot===1?hr-dr*(1-Tn)*vs:Zi+dr*Tn*.39*Ke(5e-4,si*Ke(0,1-ri*ri*2));return[bs,ki,Ge(bs,ki)+.0023+45e-5*Ot]},!1,Ae[Ot].geometry)}return{pivot:g,head:_,act:F}}var Ma=[["Emilia Alejandra Paula Ingrid Isabel M\xF3nica Karina Larissa Gladys P\xEDa","Casual",1,1,"ffb383","712f25","ffbc38"],["Bruno Rodrigo Javier Patricio Pascual Adri\xE1n Manuel \xC1lvaro Luciano Hugo","Cotel\xE9",1.064,1.064,"bd704c","30232d","ec642f"],["Josefa Amelia B\xE1rbara Mariana Matilde Marcia Luciana Pamela Ana Yasm\xEDn","Verano",.963,.939,"dc895a","4d2820","ffbd34"],["Tom\xE1s Clemente Mart\xEDn Ignacio Mario Gerardo Juan Eliseo Rafael Juli\xE1n","Verano",1.029,.968,"e9a56d","8e4922","ff6746"],["Isidora Clara Violeta Araceli Micaela Rosario Alma Teresa Susana Diana","Chill",.945,1.041,"ffbc90","66395b","ffc487"],["Vicente Salvador Valent\xEDn Sim\xF3n Facundo Ismael Rub\xE9n Ariel David Samuel","Chill",.987,1.096,"a16442","291d26","a8df95"],["Florencia Zo\xE9 Patricia Laura Gabriela Nicole Adela Ang\xE9lica Marcela Blanca","Grunge",1.035,.954,"f4ad84","4e202e","ee9c56"],["Benjam\xEDn Raimundo Carlos Jorge Leonardo Osvaldo Marcos Cristi\xE1n Ramiro Jos\xE9","Grunge",1.055,.924,"d08053","392725","e1be75"],["Antonia Bianca Camila Noelia Fernanda Paz Alicia Valeria Constanza Tamara","Rock",.985,.927,"b97050","2c202d","f44e54"],["Joaqu\xEDn Marcelo Renato Leandro Francisco Daniel Iv\xE1n Jerem\xEDas Dar\xEDo Sergio","Rock",1.018,1.071,"ffd0a3","733526","edab47"],["Martina Eliana Claudia Aurora Luc\xEDa Josefina Maite Bel\xE9n Mar\xEDa Roc\xEDo","Metal",1.019,1.031,"eb986d","231f31","d4d9eb"],["Mat\xEDas Benicio Maximiliano Eugenio Bernardo Omar Guillermo Pedro Emiliano C\xE9sar","Metal",1.07,1.11,"9d5b3d","241c25","f35d45"],["Catalina Consuelo Rebeca Jimena Sol Loreto Victoria Soledad Olga Mireya","Urbano",.979,1.082,"874935","291c2d","ffe245"],["Diego Dami\xE1n Alan Hernando Franco Mateo Ra\xFAl \xD3scar Lautaro Alfonso","Urbano",1.025,.988,"df8d5f","302431","56dec7"],["Francisca Beatriz In\xE9s Gloria Julieta Melissa Carolina Estefan\xEDa Ximena Paloma","T\xE9cnico",1.034,1.008,"eba878","483432","9ff456"],["Nicol\xE1s Andr\xE9s Gonzalo Ernesto Arturo Mauricio Mauro Alejandro Humberto F\xE9lix","T\xE9cnico",1.043,1.065,"ab6749","271f23","ffa329"],["Amparo Esperanza Margarita Carmen Luisa Noem\xED Natalia Marisol Elena Lorena","G\xF3tico",.975,.9,"f7c39f","301f3c","d783ff"],["Gabriel Esteban Marco Amaro Camilo Emilio Fabi\xE1n Abel Wilson Abelardo","G\xF3tico",1.053,.946,"c47a58","211f30","e35188"],["Trinidad Elisa Ignacia Cecilia Pilar Agustina Alel\xED Roxana Romina Michelle","Escenario",1.024,.964,"ad6240","753451","ffcf46"],["Crist\xF3bal H\xE9ctor Agust\xEDn Ricardo Ulises Gustavo Eloy Aurelio Claudio Ram\xF3n","Escenario",1.009,.936,"ffb284","593b76","44e7fc"],["Sof\xEDa Daniela Graciela Emma Sandra Macarena Sara D\xE9bora Manuela Eva","Lector",.94,.974,"ffc599","a0572c","e68e57"],["Alonso Hern\xE1n Lorenzo Lisandro Baltazar Orlando Fernando Julio Eduardo Fabio","Lector",.986,1.059,"d6885f","543028","ffc95d"],["Valentina Liliana Luz Maritza \xC1ngela Dominga Rosa Leonor Irene Guadalupe","Deportivo",1.041,.979,"d88550","462824","b9fa3f"],["Lucas Fabricio Santiago Jaime Joel Horacio Enzo Jacinto Brian Basti\xE1n","Deportivo",1.067,1.079,"854632","271f25","fd8038"],["Ray\xE9n Andrea Fabiola \xC1mbar Nerea Nadia Paulina Marlene Silvana Carla","Andino",.958,1.054,"b16a46","291d24","f8c973"],["Felipe Dante Abraham Federico I\xF1aki Pablo Le\xF3n Antonio Ezequiel Miguel","Andino",1.008,1.096,"e9a575","63382c","71d6cd"],["Javiera Roberta Malena Rub\xED Silvia Katerine Julia Mara Helena Antonella","Skater",.998,1.012,"f5af82","82472b","eefe51"],["Sebasti\xE1n Jacobo N\xE9stor \xC1ngel Alfredo Am\xE9rico Rogelio V\xEDctor Augusto Armando","Skater",.976,.987,"b66d4a","38212b","efa347"],["Renata Viviana Jacqueline Celeste Juliana Amanda Brenda Iris Vilma Olivia","Retro",.964,1.069,"fed2ab","ac4d24","ffe563"],["Gaspar Benito Roberto Alberto Ren\xE9 Axel El\xEDas Adolfo Nelson Isidro","Retro",1.058,.986,"c4754f","3b222c","f77d42"]],Sd={Casual:["138c88 344a68 f5a429","ec7255 335677 eab15c","497fb5 50345e 5acbb2"],Cotel\u00E9:["e78c2e 263745 13797a","ac593d 293c55 cd872c","347967 654734 b23d28"],Verano:["ef644b 197f89 ffe071","23bbb5 1d5470 ff682d","ffe16e 34778a ee6642"],Chill:["ac86d9 405875 e9a7e8","7cc3a2 435867 ffd296","ee9b92 655686 b4efd6"],Grunge:["a94c48 3c4453 342936","325963 24303e 913b35","aa783e 3d3741 543f38"],Rock:["31293b 303c57 a33438","a12f36 262734 342a34","34405d 282837 99393b"],Metal:["262335 343343 272435","322f38 212030 41394a","453040 272433 332b38"],Urbano:["7954c6 353454 f7ad39","247b68 303245 ddf158","e67334 26334a 6de3de"],T\u00E9cnico:["295264 263645 667680","d76a29 334449 433842","37584e 242832 ccd454"],G\u00F3tico:["39274e 221d2e 332337","5c243f 261d2c 291e2f","282239 312238 523259"],Escenario:["e63f82 543669 ffcb50","2171b7 2f3266 ed54aa","7441bf 432656 50dede"],Lector:["a75635 614337 9a4d2b","457c65 59423a 7c4932","ba8638 4a5366 5d403b"],Deportivo:["1667c3 163455 e2ec5b","f45746 34365c aceffa","148770 233952 e8ab36"],Andino:["b54337 43405b ae6235","216f79 37384e a06b3b","d89041 373750 994f31"],Skater:["9676d8 3d4561 39315d","258d84 293953 fe904f","e69a36 42576b 354665"],Retro:["e08132 336875 9f432f","257e83 354571 d98837","bd5143 484570 309788"]},Td={Casual:["5e9582","f9bd48","b24d86"],Cotel\u00E9:["7a5067","486a8c","ae7658"],Verano:["2287c1","cf568e","65a85d"],Chill:["80adce","c4a473","a7c16f"],Grunge:["563857","516438","8b5547"],Rock:["7b3b63","5b4839","222533"],Metal:["352034","4a4942","253646"],Urbano:["cc4469","3d5eab","beaa48"],T\u00E9cnico:["55546f","1c8589","8e3d3c"],G\u00F3tico:["332b2f","352449","321a28"],Escenario:["e45837","279c8f","9539aa"],Lector:["813e59","455680","78733d"],Deportivo:["5b47c6","148ba3","e47e14"],Andino:["995178","446448","6b529e"],Skater:["3874a1","c05249","517945"],Retro:["aa3d64","699446","5062a1"]},Bl=Ma.map(([i])=>i.split(" ")),Ur=(i,e,t)=>"#"+[0,2,4].map(n=>Math.round((1-t)*parseInt(i.slice(n,n+2),16)+t*parseInt(e.slice(n,n+2),16)).toString(16).padStart(2,"0")).join("");function $0(i,e=0){let[,t,n,s,r,o,a]=Ma[i],c=Bl[i][e],l=Bl[(i+2*(e+1))%Ma.length][e],u=!!(i%2),f=Sd[t],d=((i<2?0:i%2)+e)%3,p=Td[t][d],[m,g,_]=f[d].split(" "),[,v,b]=f[(d+2)%3].split(" "),y=Math.floor(e/3),R=Ur(m,p,[0,1,.49,.77][y]),L=Ur(g,v,[0,.68,.28,1][y]),C={skin:"#"+r,coat:R,rib:Ur(R.slice(1),"22172d",.38),pants:L,jeans:Ur(L.slice(1),"f8eacf",.16),shoe:Ur(_,b,[0,1,.31,.58][y]),seam:Ur(R.slice(1),"fff0d9",.28)};return i<2&&!e&&Object.assign(C,i===0?{rib:"#0e696b",jeans:"#48607a",seam:"#267775"}:{rib:"#9d4924",jeans:"#344551",seam:"#a85528"}),{base:i,variante:e,hombre:u,piel:C.skin,pelo:"#"+o,estilo:t,acento:"#"+a,nombre:c,nombrePersonal:l,alto:n,ancho:s,colores:C}}var E2=Ma.map((i,e)=>$0(e));var Ns=V,Nr=Je,xo=Math.PI,go=2*xo,kn=Math.sin,ir=Math.cos,Sa=i=>Math.max(0,Math.min(1,i)),Bn=i=>(i=Sa(i),i*i*(3-2*i)),Fs=(i,e,t)=>new Nr(i).lerp(new Nr(e),t),rs=(i,e,t)=>new Ns(i,e,t),Q0=.9,Ed=1.62,Ad=.97,wd=(i,e)=>new Ns().fromBufferAttribute(i,e),Fr=class{constructor(){this.points=[],this.axis=[],this.shades=[],this.index=[]}cord(e,t,n,s=!1){let r=this.points,o=this.axis,a=this.shades,c=this.index,l=new Nr(n),u=rs(0,1,0),f=new Ns,h=new Ns;if(!(e.length<2))for(let d=0;d<e.length;d++){let p=e[d],m=r.length/3;h.subVectors(e[Math.min(d+1,e.length-1)],e[Math.max(0,d-1)]).normalize(),Math.abs(u.dot(h))>.97&&u.set(0,0,1),f.crossVectors(h,u).normalize(),u.crossVectors(f,h).normalize();for(let g=0;g<5;g++){let _=go*g/5,v=t*(s&&(d===0||d===e.length-1)?.46:1),b=ir(_)*v,y=kn(_)*v;if(r.push(p.x,p.y,p.z),o.push(u.x*b+f.x*y,u.y*b+f.y*y,u.z*b+f.z*y),a.push(l.r,l.g,l.b),d){let R=m+g,L=m+(g+1)%5;c.push(R-5,L-5,R,L-5,L,R)}}}}thread(e,t,n,s=.017){let r=new ro;for(let a=1;a<e.length;a++)r.add(new so(e[a-1],e[a]));let o=Math.max(1,Math.round(r.getLength()/s));for(let a=0;a<o;a++)this.cord([.13,.48,.85].map(c=>r.getPoint((a+c)/o)),t,n,!0)}bake(e,t,n="fabric"){if(!this.points.length)return;let s=new bt,r=new Float32Array(this.points),o=new Float32Array(this.axis),a=new kt(new Float32Array(r.length),3);s.setAttribute("position",a),s.setAttribute("color",new Ze(this.shades,3)),s.setIndex(this.index);let c=Ta(e,s,t,n);for(let l=0;l<r.length;l++)a.array[l]=r[l]+(.17+.83*Q0)*o[l];return s.computeVertexNormals(),c}},Cd=new Is({vertexColors:!0,roughness:.8});function Ta(i,e,t,n){let s=new Si(e,Cd);return s.name=t,s.userData.kind=n,s.userData.tailored=!0,s.frustumCulled=!1,i.add(s),s}function Dr(i,e,t,n,s=!1){let r=i.geometry.attributes.position,o=t+ +s;function a(c,l){return wd(r,e+(c%o+o)%o+Math.min(n,l)*o)}return function(c,l,u=.001){let f=Sa(l)*n,h=Math.floor(f),d=Sa(c)*t,p=Math.floor(d),m=a(p,h).lerp(a(p+1,h),d-p).lerp(a(p,h+1).lerp(a(p+1,h+1),d-p),f-h);if(u){let g=rs(m.x,0,m.z).normalize();m.addScaledVector(g,u)}return m}}var pn=(i,e)=>Array.from({length:i+1},(t,n)=>e(n/i));function Rd(i,e,t,n){let s=!!i.oficio,r=n&&i.base===0,o=n&&i.base===1,a=o||!n&&!s&&/^(chaqueta|camisa|chaleco|sastre|motera|peto)$/.test(e.prenda),c=s?Dr(t,424,38,15):r?Dr(t,0,44,30):o?Dr(t,1576,60,36,!0):Dr(t,640,40,30,a),l=(v,b,y)=>c(s?.5+v:v<0?1+v:v,b,y),u=s?i.oficio==="libreria"?"#12635c":"#174750":i.colores.coat,f=Fs(u,"#fff1c6",e.oscura?.138:.235),h=Fs(u,"#fff5e1",.112),d=Fs(u,"#100f24",.48),p=new Fr,m=s?.171:r?.164:o?.093:.137;p.thread(pn(64,v=>c(v,m,.0018)),.00192,f,.017);let g=(v,b,y)=>c(s?v<.5?v+.5:v-.5:v,b,y),_=(v,b)=>g(.31+.38*v,(s?.64:.66)-.073*kn(v*xo)+b,.0016);p.cord(pn(32,v=>_(v,0)),.0026,d),p.thread(pn(32,v=>_(v,.018)),.00172,h,.015);for(let v of[-1,1]){let b=(y,R)=>l(v*((a?.177:.196)+.008*kn(xo*y)+R),m+y*(.68-m),.0017);if(p.cord(pn(19,y=>b(y,0)),.00224,d),p.thread(pn(19,y=>b(y,.006)),.00168,h),a)p.thread(pn(25,y=>l(v*.018,.087+y*.49,.002)),.00183,f,.0145);else if(s&&e.tipo!=="delantal"&&e.tipo!=="jardinera"){let y=e.tipo==="polo"?.565:.17;p.thread(pn(16,R=>l(v*.014,y+R*(.774-y),.002)),.00164,h,.014)}}if(e.tipo==="delantal"){let v=(b,y)=>l(b,.27+y,.023);p.thread(pn(18,b=>v((b-.5)*.159,0)),.00155,"#e2bb84",.014)}return p.bake(t.parent,"Pespuntes de la prenda")}function Pd(i,e,t,n,s){let r=!!e.oficio,a=Dr(i,r?182:n?196:168,r?26:n?28:24,r?4:6),c=new Fr,l=new Fr,u=new Fr,f=r?"W":n?"V":t.pie,h=r||f==="B"||t.oscura,d=e.oficio==="libreria",p=d?"#dba262":h?"#a6b7be":"#b4986a",m=d?"#865236":r?"#273c4b":f==="B"?"#241e29":f==="M"?"#543320":"#b59e86",g=Fs(m,"#ffdfad",h?.35:.62);if(u.cord(pn(48,_=>a(_,.31,.001)),.00216,m),u.thread(pn(48,_=>a(_,.575,.001)),.00175,g,.013),!["S","M","L"].includes(f)){let _=r||n?4:f==="B"?6:f==="H"?5:f==="T"?4:3,v=Dr(i,r?312:n?392:336,r?26:n?28:24,n||r?10:8),b=r||n||"HVT".includes(f),y=r?780:n?896:870,R=r?1051:n?1241:{B:942,R:1040,H:1215,V:1215,T:1117}[f],L=i.geometry,C=L.attributes.color,T=R+(n?49:42)*_,M=L.index.array.filter(H=>!(b&&H>=y&&H<y+(n?345:247))&&!(H>=R&&H<T));L.setIndex(new kt(M,1));let E=(H,K,ie=0)=>{let pe=v(H<0?1+H:H,K,1e-4),Ge=v(H<0?1+H:H,K-.014,0),Ue=v(H<0?1+H:H,K+.014,0).sub(Ge).normalize();return pe.addScaledVector(rs(0,-Ue.z,Ue.y),ie)},S=r?.421:n?.37:.465,A=r?.733:n?.772:f==="B"?.893:f==="H"?.864:f==="T"?.834:.804,w=[0],D=E(.068,S);for(let H=1;H<=40;H++){let K=E(.068,S+(A-S)*H/40);w.push(w[H-1]+K.distanceTo(D)),D=K}let O=H=>{let K=H/(_-1)*w[40],ie=1;for(;ie<40&&K>w[ie];)ie++;return S+(A-S)*(ie-1+(K-w[ie-1])/(w[ie]-w[ie-1]))/40},Y=(H,K,ie)=>E(H*.068,O(K),ie);if(b){let H=[],K=[],ie=[],pe=new Nr().fromBufferAttribute(C,y),Ge=(Ue,st)=>{let ot=1-Ue*Ue,vt=.039+st*(.18+(S-.284)*ot),qe=E(.176*Ue,vt,.0038+.006*kn(xo*st)*ot);return qe.x+=Ue*.0038,qe.z+=.0034*ot,qe};for(let Ue=0;Ue<=7;Ue++)for(let st=0;st<=18;st++){let ot=Ge((st-9)/9,Ue/7),vt=.83+.17*kn(Math.PI*.6*Ue/7);if(H.push(ot.x,ot.y,ot.z),ie.push(pe.r*vt,pe.g*vt,pe.b*vt),Ue&&st){let qe=Ue*19+st;K.push(qe-20,qe-19,qe-1,qe-1,qe-19,qe)}}let nt=new bt;nt.setAttribute("position",new Ze(H,3)),nt.setAttribute("color",new Ze(ie,3)),nt.setIndex(K),nt.computeVertexNormals(),Ta(i.parent,nt,"Puntera","rubber"),u.cord(pn(24,Ue=>Ge(Ue*2-1,1)),.00263,pe),u.thread(pn(24,Ue=>Ge(Ue*2-1,.821)),.00147,Fs(pe,g,.66),.013)}for(let H of[-1,1]){let K=(ie,pe=.0025)=>Y(H,ie,pe);c.cord(pn(16,ie=>K(ie*(_-1),63e-5)),.0084,Fs(e.oficio?d?"#9c5d46":"#293b49":e.colores.shoe,m,.36));for(let ie=0;ie<_;ie++){let pe=K(ie,.0081),Ge=E(H*.068+.015,O(ie)).sub(E(H*.068-.015,O(ie))).normalize(),nt=K(ie+.17).sub(K(ie-.17)).normalize();l.cord(pn(10,Ue=>pe.clone().addScaledVector(Ge,.0071*ir(Ue*go)).addScaledVector(nt,.0071*kn(Ue*go))),.00204,p)}}let te=new Nr().fromBufferAttribute(C,R+(r?42:0));for(let H=1;H<_;H++)for(let K of[-1,1]){let ie=K*(H%2?1:-1)>0;c.cord(pn(10,pe=>E(.068*K*(pe*2-1),O(H-1+pe),.0101+kn(pe*xo)*(ie?.005:-.002))),.00374,te)}c.cord(pn(9,H=>E((H*2-1)*.068,S,.01)),.00366,te),r&&c.cord(pn(9,H=>E((H*2-1)*.068,A,.01)),.00388,new Nr().fromBufferAttribute(C,R));for(let H of[1,-1]){let K=(ie,pe)=>v(H===1?ie:1-ie,pe,.0016);u.thread(pn(21,ie=>K(.292+.068*ie,.098+.676*ie)),.0015,g,.0127)}let W=v(.5,.89,0),j=f==="B"?.009:.0068,Z=[W.clone().add(rs(0,-.018,.006)),W.clone().add(rs(0,.005,-.014)),W.clone().add(rs(0,.024,-.013)),W.clone().add(rs(0,.03,.002)),W.clone().add(rs(0,.014,.013)),W.clone().add(rs(0,-.003,.018))];c.cord(new Jn(Z).getPoints(14),j,d?"#ffc48a":r?"#ffba39":e.colores.rib)}return c.bake(i.parent,"Cordones y trabilla","fabric"),l.bake(i.parent,"Ojales","metal"),u.bake(i.parent,"Costura de suela y tal\xF3n","leather")}function Id(i,e,t,n,s){if(!s&&!t.oficio&&"SCI".includes(n.pierna))return null;let r=i.geometry.attributes.position,o=r.array,a=r.count/20,c=t.oficio?a-4:s?18:16,l=t.oficio?.078:s?.049:{B:.134,H:.106,M:.031,T:.075,R:.067,L:.041,S:.029,V:.051}[n.pie]||.051,u=new Ns,f=new Ns,h=new Ns,d=Array.from({length:20},(_,v)=>kn(go*v/20)),p=Array.from({length:20},(_,v)=>ir(go*v/20));function m(_){f.set(0,0,0);for(let v=0;v<20;v+=5)f.add(u.fromArray(o,(_*20+v)*3));return f.multiplyScalar(.25).sub(e.position).length()}let g=new Ns;return()=>{let _=m(c),v=Math.max(_,l+.006),b=Math.atan2(f.z,f.y)-e.rotation.x;e.rotation.x+=Math.min(.169,Math.max(0,b*.33))*Bn((e.position.y-.172)/.045),g.set(0,v,0).applyQuaternion(e.quaternion).sub(f);for(let y=Math.max(4,c-15);y<a;y++){let R=m(y),L=Sa((.317-R)/(.317-_));if(L<.001)continue;f.add(e.position);let C=.965*Bn(1-(R-_)/.128),T=L*(y===a-1?0:.94);for(let M=0;M<20;M++){let E=(y*20+M)*3,S=u.fromArray(o,E).distanceTo(f)*(y===a-1?.91:1);h.set(S*d[M],0,-S*p[M]*1.03).applyQuaternion(e.quaternion).add(f),u.lerp(h,C).addScaledVector(g,T).toArray(o,E)}}r.needsUpdate=!0}}function Ld(i,e,t,n,s){if(!e.oficio&&!n&&t.largo===0)return;let r=i.geometry.attributes,o=r.position.array,a=r.normal.array,c=!!e.oficio,l=e.oficio==="libreria",u;if(n)u=20;else if(c)u=l?9:t.manga==="corta"?16:t.manga==="vuelta"?14:23;else{let v=t.largo-(t.largo>.7?.078:.043);u=3+[.109,.19,.273,.39,.465,.498,.55,.617,.699,.787,.85].filter(b=>b<v-.014).length}u=Math.min(u,o.length/60-2);let f=Fs(l?"#ffd8a5":c?"#20505b":e.colores.rib,"#fff4d5",l?.47:t.oscura?.145:.22),h=new bt,d=new kt(new Float32Array(20*2*6*3),3),p=new kt(new Float32Array(d.array.length),3),m=new Float32Array(d.array.length),g=[];for(let v=0;v<40;v++){let b=6*v;for(let y=0;y<6;y++)f.toArray(m,(b+y)*3);for(let y=0;y<2;y++)g.push(b+y,b+y+3,b+y+1,b+y+1,b+y+3,b+y+4)}h.setIndex(g),h.setAttribute("position",d),h.setAttribute("normal",p),h.setAttribute("color",new kt(m,3));let _=Ta(i.parent,h,"Pespunte de manga"+s,"fabric");return(v,b)=>{_.visible=v>.005;let y=60*u;if(b!==0){for(let T=0;T<20;T++){let M=y+3*T,E=M+60,S=b*(.54+.46*ir(T*.94248+s))*.0029;for(let A=0;A<3;A++)o[M+A]+=a[M+A]*S,o[E+A]+=a[E+A]*S*.48}r.position.needsUpdate=!0}if(!_.visible)return;let R=Math.hypot(o[y]-o[y+60],o[y+1]-o[y+61],o[y+2]-o[y+62]),L=Math.min(.28,.00167*v/Math.max(.004,R)),C=0;for(let T=0;T<40;T++)for(let M=0;M<2;M++)for(let E=-1;E<=1;E++){let S=T%2*.5+.071+M*.35,A=.57+E*L,w=53e-5+(E===0?.00193*v:0),D=y+3*(T>>1),O=y+3*((1+(T>>1))%20);for(let Y=0;Y<3;Y++){let te=D+Y,W=O+Y,j=(1-A)*(a[te]*(1-S)+a[W]*S)+A*(a[te+60]*(1-S)+a[W+60]*S);p.array[C]=j,d.array[C++]=(1-A)*(o[te]*(1-S)+o[W]*S)+A*(o[te+60]*(1-S)+o[W+60]*S)+j*w}}d.needsUpdate=p.needsUpdate=!0}}function Ud(i,e,t,n,s){let r=!!e.oficio,o=!r&&!n&&"SCI".includes(t.pierna),a=Fs(r?t.pantalon:e.colores.jeans,"#ffdb9a",.28),c=i.geometry.attributes.position,l=[],u=[],f=[],h=[],d=20,p=s===1?5:15,m=c.count/d,g=o?5:r?m-6:n?m-5:14,_=n?[.024,.112,.231,.346,.405,.459,.489,.521,.56,.665,.741,.794,.845,.866,.875,.881,.925,.93]:r?[.024,.112,.231,.346,.404,.406,.44,.482,.523,.572,.604,.607,.679,...e.oficio==="libreria"?[]:[.711,.713,.74,.742,.757,.759],.798,.843,.868,.877,.925]:o?[.024,.109,{S:.315,C:.464,I:.226}[t.pierna]-.043,.34]:[.024,.109,.214,.328,.409,.471,.504,.556,.661,.742,.856,.858,.864,.89,.897];for(let L=3;L<Math.min(m-1,g);L++){let C=(_[L-1]||0)-(_[L-2]||0);if(C<.012||L>=_.length+2)continue;let T=Math.max(1,Math.round(C*39));for(let M=0;M<T;M++){let E=l.length;for(let S of[.13,.83])for(let A of[-1,0,1])l.push((L*d+p)*3),u.push((M+S)/T,s*.073+A*.076,A===0?1:0),f.push(a.r,a.g,a.b);for(let S=0;S<2;S++){let A=E+S;h.push(A,A+1,A+3,A+1,A+4,A+3)}}}let v=new bt,b=new kt(new Float32Array(l.length*3),3),y=new kt(new Float32Array(l.length*3),3);v.setAttribute("position",b),v.setAttribute("normal",y),v.setAttribute("color",new Ze(f,3)),v.setIndex(h);let R=Ta(i.parent,v,"Pespunte de pantal\xF3n"+s,"denim");return function(L){if(R.visible=L>.005,!R.visible)return;let C=c.array,T=i.geometry.attributes.normal.array;for(let M=0;M<l.length;M++){let E=M*3,S=u[E],A=u[E+1]*L,w=75e-5+u[E+2]*L*.00164;for(let D=0;D<3;D++){let O=l[M]+D,Y=O+60,te=T[O]+(T[Y]-T[O])*S;b.array[E+D]=C[O]+(C[Y]-C[O])*S+((C[O+3]-C[O-3])*(1-S)+(C[Y+3]-C[Y-3])*S)*A*.5+te*w,y.array[E+D]=te}}b.needsUpdate=y.needsUpdate=!0}}function K0(i,e,t){let n=i.geometry.attributes.position,s=n.array.slice(),r=[],o=[];for(let a=e*3;a<s.length;a+=3){let c=s[a],l=s[a+1],u=s[a+2];if(t){let f=Bn((Math.abs(c)-.155)/.052)+Bn((-u-.112)/.05),h=Bn((.103-l)/.327)*Math.min(1,f),d=Bn((u-.171)/.061)*Bn((l-.029)/.055)*Bn((.235-l)/.156),p=h+.38*d+.28*Bn((l-.185)/.119);p>.002&&(r.push(a),o.push(p,p*(c*4.5),p*(u>0?1:-1)))}else{let f=Bn((.305-l)/.255)*Bn((Math.hypot(c,u)-.06)/.061),h=Bn((u-.16)/.015)*Bn((l-.199)/.066)*Bn((.44-l)/.14)*(1-Bn((Math.abs(c)-.06)/.029)),d=f+.65*h;d>.002&&(r.push(a),o.push(d,d*c*4,Math.sin(c*31+u*23+l*5)*d))}}return function(a,c,l){let u=n.array;for(let f=0;f<r.length;f++){let h=r[f],d=f*3,p=o[d],m=o[d+1],g=o[d+2];u[h]=s[h]+a*p+(t?-.12*m*l:.21*g*c),u[h+1]=s[h+1]+c*p+a*.29*m+(t?.11*g*l:.25*g*c),u[h+2]=s[h+2]+l*p-.28*a*m+(t?.26*c*g:.48*g*l)}n.needsUpdate=!0}}function mo(i,e){let t=0,n=0,s=i*Math.sqrt(1-e*e),r=e*i;return function(o,a,c){if(c)return t=o,n=0,t;let l=t-o,u=(n+r*l)/s,f=Math.exp(-r*a),h=ir(s*a),d=kn(s*a);return t=o+f*(l*h+u*d),n=-r*(t-o)+f*s*(u*h-l*d),t}}function kl(i,e){let t=i.getObjectByName("Torso"),n=i.getObjectByName("Cuello"),s=t.getObjectByName("Capucha"),r=[],o=[],a=[],c=[],l,u,f;if(!e.medio&&!e.lejano){let d=e.oficio?po({perfil:e}):Ds({perfil:e}),p=!e.oficio&&e.base<2&&!e.variante,m=e.oficio?i.getObjectByName("Torso_malla"):t.children.find(_=>/^Prenda_|^Chaqueta$/.test(_.name)).children.find(_=>_.isMesh),g=i.getObjectByName("Cabeza_malla");l=K0(m,e.oficio?424:p?0:640,!1),u=K0(g,3234,!0),f=K0(Rd(e,d,m,p),0,!1);for(let _ of[-1,1]){let v=i.getObjectByName((e.oficio?"Tobillo":"Zapatilla")+_+"_malla");Pd(v,e,d,p,_);let b=i.getObjectByName("Pantal\xF3n"+_),y=Id(b,i.getObjectByName("Tobillo"+_),e,d,p);y&&a.push(y);let R=Ld(i.getObjectByName("Manga"+_),e,d,p,_);R&&c.push(R),o.push(Ud(b,e,d,p,_))}}if(i.getObjectByName("Cabeza").children.forEach(d=>{d.isGroup&&/^(Coleta|Rodete|Trenza|Mechón|Moño)/.test(d.name)&&r.push([d,/^Coleta|^Trenza/.test(d.name)?1.16:/^Moño|^Rodete/.test(d.name)?.58:.91])}),!l&&!r.length&&!s)return;let h=new WeakMap;return function(d,p,m,g,_){let v=h.get(p);v||(v={lateral:mo(10,.47),vertical:mo(14,.56),twist:mo(12,.51),belt:mo(13,.54),lift:mo(17,.57)},h.set(p,v));let{lateral:b,vertical:y,twist:R,belt:L,lift:C,oldTime:T}=v;for(let st of a)st();for(let st of o)st(Q0);let M=T==null?0:d-T,E=T==null||M<0||M>.19;v.oldTime=d;let S=E?0:Math.min(M,.15),A=t.position.x+.17*n.rotation.z+.065*n.rotation.y,w=t.position.y-.795+.14*n.rotation.x,D=.53*t.rotation.y+n.rotation.y,O=b(A,S,E)-A,Y=y(w,S,E)-w,te=R(D,S,E)-D,W=Ed,j=Ad*(1-.33*g),Z=W*.036*Math.tanh(12*O+2.86*te+.096*m*kn(_-.87)+.056*kn(d*2.11)),H=W*.019*Math.tanh(26*Y+.124*m*kn(2*_+.4)),K=W*.019*Math.tanh(1.6*te+.276*m*ir(_*.999)-Y*10);u?.(Z,H,K);for(let[st,ot]of r)st.rotation.z=st.rotation.z*W*.54+Z*8.12*ot,st.rotation.x=st.rotation.x*W*.44+ot*(-5.6*K+2.8*H),st.rotation.y=ot*2*Z;if(!s&&!l)return;let ie=t.position.x+.083*t.rotation.y,pe=t.position.y-.794,Ge=.013*j*Math.tanh((L(ie,S,E)-ie)*32+.19*m*kn(_-.6)),nt=.009*j*Math.tanh((C(pe,S,E)-pe)*51+.14*m*ir(2*_-.71)),Ue=j*(.0027*m*kn(_-.61)+.00126*kn(d*2.63))-.31*nt;for(let st of c)st(Q0,(Ge*.61+nt)*75);l?.(Ge,nt,Ue),f?.(Ge,nt,Ue),s&&(s.rotation.x=.34+nt*7,s.rotation.z=Ge*6.1)}}var J=1514284,De=2633282,xe=5398390,Oe=11188680,At=14411243,et=16775921,tt=16769967,Hn=16741679,Fe=15610700,cn=16347039,Vn=10363720,ze=16763698,os=13400362,Vt=6417854,Dt=1489340,Wi=5953532,Un=3568615,sr=1395336,Ln=11836671,Kn=7623127,li=1405538,Dn=12410924,zs=16299346,yt=6697511,as=1253954;function $e(i,e=0,t=0,n=0,s=0){let r=be(i,"pieza",e,t,n);return r.rotation.z=s,r}function en(i,e=0,t=0,n=0){let s=$e(i,e,t,n);return s.rotation.x=-G/2,s}function Le(i,e,t,n,s,r,o,a=r,c=20){return Pe(i,new mi(a,r,o,c),e,t,n,s)}function _e(i,e,t,n,s,r,o=.028,a=r,c=24){let l=Le(i,e,t,n,s,r,o,a,c);return l.rotation.x=G/2,l}function an(i,e,t,n,s,r,o=.028,a=r,c=20){let l=Le(i,e,t,n,s,r,o,a,c);return l.rotation.z=-G/2,l}function _n(i,e,t,n,s,r,o=.012,a=24,c=me){return je(i,e,t,n,s,r,o,a,c)}function mn(i,e,t,n,s,r=s,o=10){let a=Te(...t),c=Te(...n),l=a.clone().lerp(c,.5),u=Le(i,e,...l,s,a.distanceTo(c),r,o);return u.quaternion.setFromUnitVectors(Te(0,1,0),c.sub(a).normalize()),u}function Nn(i,e,t,n=.02){return ce(i,e,t,n,8,3)}function he(i,e,t,n,s,r,o,a=0){let c=Pe(i,new ea(r,o),e,t,n,s);return c.rotation.z=a,c}function Ve(i,e,t,n,s,r,o=28){return Pe(i,new aa(r,o),e,t,n,s)}function St(i,e,t,n,s=0,r=0){let o=new It(t.map(c=>new ye(...c))),a=s?new ns(o,{depth:s,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:2}):new Cn(o);return Pe(i,a,e,0,0,n)}function Qn(i,e,t,n,s,r,o=5){return St(i,e,Array.from({length:2*o},(a,c)=>{let l=c*G/o,u=c%2?r*.43:r;return[t+u*P(l),n+u*q(l)]}),s)}var Dd={\u00D3:"25552",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"67555",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247",0:"75557",1:"26227",2:"71247",3:"71317",4:"55711",5:"74717",6:"64757",7:"71122",8:"75757",9:"75713",":":"02020"," ":"00000"};function Ut(i,e,t,n,s,r,o){let a=[],c=[];for(let u=0;u<t.length;u++){let f=Dd[t[u]];t[u]==="\xD3"&&he(i,e,n+((u-t.length/2)*4+2.34)*o,s+3.134*o,r,1.374*o,.591*o,.432);for(let h=0;h<5;h++)for(let d=0;d<3;d++){if(!(f[h]&4>>d))continue;let p=n+((u-t.length/2)*4+d+.5)*o,m=s+(1.5-h)*o,g=1;for(;d<2&&f[h]&4>>d+1;)d++,g++;let _=a.length/3;a.push(p,m,r,p+o*g,m,r,p+o*g,m+o,r,p,m+o,r),c.push(_,_+1,_+2,_,_+2,_+3)}}let l=new bt;return l.setAttribute("position",new Ze(a,3)),l.setIndex(c),Pe(i,l,e)}function ln(i,e,t,n,s,r,o,a=J){for(let c=0;c<r;c++)x(i,a,e,t+(c-(r-1)/2)*o,n,s,o*.42,.019,.004)}function Ci(i,e,t,n,s,r=De){_e(i,J,e,t,n,s*1.18,s*.45),_e(i,r,e,t,n+s*.39,s,s*.45,s*.9),he(i,et,e,t+s*.57,n+s*.629,s*.14,s*.58)}function Ri(i,e,t,n,s,r){_e(i,J,t,n,s,r*1.16,.028),_e(i,e,t,n,s+.027,r,.044,r*.89,16)}function vo(i,e,t,n,s){_e(i,xe,e,t,n,s*1.09,.01),x(i,J,e,t,n+.03,2*s,.63*s,.06,.014),x(i,J,e,t,n+.031,.63*s,2*s,.06,.014),_e(i,De,e,t,n+.064,.28*s,.012)}function tc(i,e,t,n,s){[Fe,ze,Dt,Un].forEach((r,o)=>Ri(i,r,e+s*q(o*G/2),t+s*P(o*G/2),n,s*.51))}function Ht(i,e,t=0,n=0){let s=$e(i,t,n,e);return s.rotation.y=G,s}function ei(i,e,t,n,s){let r=Ht(i,e,t,n);r.scale.setScalar(s),he(r,At,0,0,.006,1,.353);for(let o=0;o<12;o++)he(r,De,-.431+o*.036,0,.013,.011+o%3*.01,.243);for(let o=0;o<3;o++)he(r,xe,.186,.094-o*.094,.013,.439-.042*(o%2),.031)}function Pi(i,e,t,n){for(let s of[-1,1])for(let r of[-1,1]){let o=Ht(i,e,s*t,r*n);_e(o,xe,0,0,0,.034,.018,.03,10),he(o,Oe,0,0,.011,.034,.008,.486)}}function cr(i,e,t,n,s,r=xe){let o=Ht(i,e,0,t);x(o,J,0,0,.003,n,s,.023,.01),x(o,r,0,0,.013,n-.031,s-.031,.024,.011),ln(o,0,s*.199,.028,n*.303,3,.039,De)}function Ii(i,e,t,n,s,r=!1){let o=Ht(i,e,t,n);o.scale.setScalar(s),r&&ln(o,0,.298,.006,.938,4,.06,J),x(o,xe,0,0,.004,1,.211,.036,.017);for(let a=0;a<2;a++)x(o,J,-.334+.29*a,0,.027,.213,.109,.032,.011),x(o,Oe,-.334+.29*a,.019,.044,.146,.021,.012),_e(o,a?Fe:tt,.204+a*.17,0,.037,.069,.057,.065,12),Ve(o,J,.204+a*.17,0,.069,.043,10)}function Ea(i,e,t,n,s,r,o){for(let a=0;a<8;a++){let c=.22+.73*Math.abs(P(a*1.8+.4));he(i,a%2?r:o,e+(a-3.5)*s*.21,t,n,s*.132,c*s)}}var Aa=[],Vl=[];function we(i,e,t,n,s){Aa.push({nombre:e,categoria:i,frases:[t,n]}),Vl.push(s)}function Hl(i){let e=be(null,Aa[i].nombre);return Vl[i](e),e}var Os="Videojuegos",gi="Consolas y controles",wa="M\xFAsica",cs="Audio",vn="Instrumentos",zr="Fotograf\xEDa y video",_i="Tecnolog\xEDa";function Or(i,e,t,n,s,r=et){x(i,e,0,0,0,1.42,2,.21,.05),x(i,J,0,0,-.023,1.426,1.93,.023,.009),x(i,e,-.696,0,.003,.065,1.95,.22,.03);let o=$e(i,0,0,.109);he(o,t,0,-.066,0,1.314,1.756),he(o,J,0,.848,.002,1.314,.194),Ut(o,et,"JUEGO",-.35,.847,.006,.024);for(let u=0;u<3;u++)he(o,e,.42+u*.07,.85,.007,.044,.11,-.3);s(o),Ut(o,J,n,.014,.536,.06,1.16/(4*n.length)),Ut(o,r,n,0,.555,.065,1.16/(4*n.length)),he(o,et,-.51,-.791,.067,.19,.21),Ut(o,J,"7",-.51,-.79,.07,.03);let a=$e(i,-.732,0,0,0);a.rotation.y=-G/2;let c=$e(a,0,0,.001,G/2);Ut(c,et,n,0,0,.003,.027);let l=$e(i,0,0,-.108);l.rotation.y=G,he(l,t,0,0,0,1.32,1.88),Ut(l,r,n,0,.67,.006,.04);for(let u=0;u<2;u++)he(l,e,u*.59-.295,.18,.003,.54,.49),Qn(l,r,u*.59-.295,.18,.006,.15,4+u);for(let u=0;u<5;u++)he(l,r,-.04*(u%2),-.24-.071*u,.006,1.08-.08*(u%2),.025);he(l,et,.29,-.78,.003,.53,.18);for(let u=0;u<13;u++)he(l,J,.074+u*.036,-.78,.006,.011+.01*(u%3),.145)}we(Os,"Videojuego Ruta 7","Vend\xED este juego de carreras. \xBFMe lo mandan con la caja original?","Va el Ruta 7. Adentro dej\xE9 el mapa con todos los atajos.",i=>{Or(i,Un,15090769,"RUTA 7",e=>{Ve(e,ze,.08,.044,.006,.303),St(e,Vn,[[-.655,-.37],[-.655,.09],[-.43,.211],[-.12,-.07],[.16,-.167],[.5,.162],[.655,.07],[.655,-.37]],.01),he(e,3416136,0,-.599,.013,1.31,.687);for(let t of[-1,1])St(e,tt,[[t*.087,-.256],[t*.64,-.94],[t*.493,-.94]],.017),he(e,Fe,t*.354,-.503,.021,.23,.22),he(e,J,t*.302,-.652,.027,.171,.247);St(e,Fe,[[-.433,-.608],[-.434,-.423],[-.233,-.194],[.233,-.194],[.434,-.423],[.433,-.608]],.03),St(e,as,[[-.316,-.375],[-.192,-.232],[.192,-.232],[.316,-.375]],.035);for(let t of[-1,1])he(e,ze,t*.278,-.476,.04,.191,.069);he(e,J,0,-.583,.04,.297,.076)},ze)});we(Os,"Videojuego \xD3rbita","\xBFCu\xE1nto sale despachar este juego del espacio?","Ya pas\xE9 todos los planetas de \xD3rbita. Ahora le toca viajar al juego.",i=>{i.scale.set(1,.894,1.14),Or(i,Kn,1906256,"\xD3RBITA",e=>{for(let s=0;s<14;s++)Qn(e,et,.57*P(2.1*s),.29-1.15*(s%9)/9,.004,.022+.008*(s%3),4);Ve(e,Ln,-.049,-.209,.01,.383),Ve(e,Kn,.024,-.261,.014,.326);let t=$e(e,-.03,-.187,.024,.42);I(t,cn,0,0,0,.63,.061,.006,20),I(t,ze,-.412,-.048,.01,.093,.039,.005);let n=$e(e,.282,.026,.037,-.69);St(n,Hn,[[-.08,-.1],[0,-.36],[.08,-.1]],.002),St(n,et,[[-.116,-.126],[-.093,.056],[0,.24],[.093,.056],[.116,-.126]],.006),Ve(n,Dt,0,.016,.01,.06)},Vt)});we(Os,"Videojuego Cosecha","Env\xEDo el juego de la granja. Le puse un cartoncito para que no se abra.","Mando una copia de Cosecha. Adentro va el c\xF3digo de la huerta extra.",i=>{i.scale.set(.891,1,.782),Or(i,li,7134956,"COSECHA",e=>{Ve(e,ze,.391,.141,.007,.162);for(let t of[-.34,-.14])I(e,et,t,.148,.01,.173,.077,.004);he(e,8502071,0,-.516,.02,1.31,.846),St(e,4559696,[[-.65,-.94],[-.65,-.57],[.36,-.093],[.65,-.093],[.65,-.94]],.023),he(e,Fe,-.11,-.231,.027,.62,.45),St(e,yt,[[-.52,-.054],[-.11,.276],[.3,-.054]],.03),he(e,tt,-.11,-.286,.032,.27,.338),he(e,yt,-.11,-.29,.035,.218,.304);for(let t of[-.62,.62])he(e,tt,-.11,-.29,.039,.03,.34,t);for(let t=0;t<4;t++){let n=.36+.078*(t%2),s=-.31-.142*t;Ve(e,ze,n,s,.042,.075),he(e,li,n+.036,s+.076,.045,.05,.115,-.55)}},tt)});we(Os,"Videojuego Cumbre","Vengo a mandar este juego de nieve. Me qued\xF3 repetido.","Cumbre va cerrado de f\xE1brica. \xBFLo podemos envolver en papel burbuja?",i=>{i.scale.set(1,.923,1.461),Or(i,1604009,2976960,"CUMBRE",e=>{Ve(e,cn,-.23,.023,.007,.265);for(let t=0;t<3;t++){let n=[-.36,.338,.034][t],s=[.086,.135,.34][t],r=[.29,.312,.51][t],o=.009+t*.009;St(e,[9751039,6003679,12905471][t],[[n-r,-.941],[n,s],[n+r,-.941]],o),St(e,[Un,sr,3373999][t],[[n,s],[n-.111,-.941],[n+r,-.941]],o+.003),St(e,et,[[n,s],[n-r*.33,s-(s+.941)*.33],[n-.04,s-.231],[n+.045,s-.314],[n+.111,s-.225]],o+.006)}he(e,J,.013,.334,.05,.013,.154),St(e,Fe,[[.02,.408],[.185,.364],[.02,.323]],.052);for(let t=0;t<5;t++)Qn(e,et,.54*q(t*2),.28-.184*t,.041,.031,4)})});we(Os,"Videojuego Buceo","Mando el Buceo con su manual. Ojo que la caja tiene una patita suelta.","Traje un juego de aventuras submarinas para enviarlo por encomienda.",i=>{i.scale.set(.921,1,.92),Or(i,Dt,216963,"BUCEO",e=>{for(let n=0;n<8;n++)Ve(e,Wi,.528*q(n*1.45),.322-n*.14,.003,.023+.009*(n%3));for(let n=0;n<6;n++){let s=-.51+n*.207;St(e,1148545,[[s-.11,-.94],[s-.059,-.54+.141*P(n*7)],[s+.035,-.718],[s+.097,-.94]],.007)}let t=$e(e,.025,-.155,.012,.132);he(t,Hn,-.34,0,.002,.287,.157),he(t,ze,-.48,0,.004,.073,.32),he(t,ze,.127,.26,.005,.064,.237),he(t,ze,.182,.376,.008,.172,.06),I(t,ze,.019,0,.01,.429,.232,.006,22);for(let n=0;n<3;n++)Ve(t,Hn,n*.207-.169,0,.02,.094),Ve(t,as,n*.207-.169,0,.024,.071),Ve(t,Wi,n*.207-.184,.017,.028,.032)},ze)});we(Os,"Videojuego Ritmo","Es el juego de baile. \xBFPuedo enviarlo as\xED, con la funda?","Me pidieron el Ritmo para un carrete. Lo quiero mandar hoy.",i=>{i.scale.set(1,.759,.842),Or(i,cn,5576032,"RITMO",e=>{for(let n=0;n<7;n++)he(e,n%2?Fe:Kn,(n-3)*.167,-.292,.003,.118,.78+.347*P(4*n));Ve(e,J,0,-.163,.01,.486),Ve(e,3155269,0,-.163,.014,.39),Ve(e,cn,0,-.163,.019,.32);let t=$e(e,0,-.172,.025,.154);for(let n of[-.116,.146])Ve(t,et,n-.052,-.106,.01,.083),he(t,et,n,-.006,.012,.056,.311);he(t,et,.015,.14,.015,.318,.072);for(let n of[-1,1])Qn(e,ze,.464*n,.21*n-.2,.032,.117,4)},et)});we(Os,"Cartucho de Lluvia","Encontr\xE9 este cartucho en una feria. \xBFMe lo pueden despachar?","Va un juego antiguo de puzles. Le limpi\xE9 los contactos antes de traerlo.",i=>{x(i,Oe,0,0,0,1.63,1.94,.34,.094),x(i,xe,0,-.778,.017,1.56,.404,.336,.043),x(i,J,0,-.875,.196,1.156,.201,.036,.014);for(let e=0;e<14;e++)x(i,ze,e*.077-.501,-.887,.219,.048,.13,.012);x(i,xe,0,.001,.169,1.203,1.174,.08,.049),he(i,3424926,0,0,.213,1.128,1.101),Ut(i,et,"LLUVIA",0,.355,.22,.041);for(let e=0;e<5;e++)he(i,Wi,e*.186-.389,.133+e%2*.035,.23,.031,.112,-.32);I(i,Fe,0,-.126,.214,.386,.203,.019,18),he(i,3424926,0,-.334,.236,.93,.393),Nn(i,ze,[[0,-.124,.244],[0,-.4,.244],[-.098,-.419,.244],[-.125,-.36,.244]],.023),ln(i,0,.759,.179,1.32,3,.087,xe),ei(i,-.17,0,.313,1.007),Pi(i,-.17,.654,.631)});we(Os,"Cartucho de Goleada","Consegu\xED el Goleada con los equipos de antes. Va bien envuelto.","Este cartucho es de colecci\xF3n. \xBFLe ponen algo para que no se raye?",i=>{x(i,De,0,0,0,2,.92,.41,.065),x(i,J,0,.29,0,2.211,.579,.463,.086),x(i,xe,0,-.502,0,1.677,.129,.305,.03);for(let e of[-1,1]){for(let t=0;t<4;t++)x(i,xe,e*.921,.154+t*.097,.229,.228,.036,.027,.011);_e(i,Oe,e*.835,-.27,.209,.051)}ei(i,-.232,0,.256,1.367),x(i,li,0,.107,.228,1.456,.824,.062,.027),he(i,Vt,0,.258,.265,1.413,.223),Ut(i,li,"GOLEADA",0,.26,.27,.034);for(let e=0;e<6;e++)he(i,ze,-.411,e*.047-.214,.27,.45,.021);Ve(i,et,.185,-.064,.269,.188),Ve(i,J,.185,-.064,.272,.084,5);for(let e=0;e<5;e++)Ve(i,J,.185+.157*P(e*me/5),-.064+.157*q(e*me/5),.275,.032,5)});function rr(i,e,t,n,s,r,o=J,a=!1){x(i,o,e,t,n,s,r,.074,.035);let c=$e(i,e,t,n+.04);if(c.scale.set(s*.86,r*.79,1),he(c,5617904,0,0,0,1,1),Ve(c,ze,.238,.218,.003,.105),St(c,sr,[[-.5,-.445],[-.5,-.091],[-.266,.215],[.046,-.036],[.258,.128],[.5,-.144],[.5,-.45]],.006),a){he(c,1344647,0,-.364,.01,1,.272);for(let l=0;l<3;l++)he(c,Vt,.135-l*.142,-.307-.071*l,.015,.171,.026);Ve(c,Fe,.398,.378,.019,.054);for(let l of[-1,1])for(let u of[-1,1])he(c,et,.156*l,.169*u,.022,.098,.029),he(c,et,.194*l,.112*u,.023,.022,.141);return}he(c,li,0,-.4,.009,1,.201),he(c,Vt,0,-.328,.012,1,.065),he(c,tt,-.153,-.193,.015,.091,.177),he(c,Fe,-.158,-.089,.018,.128,.06);for(let l=0;l<3;l++)Ve(c,ze,.059+l*.12,-.106+.075*(l%2),.022,.036,8)}we(gi,"Consola port\xE1til retro","Esta maquinita todav\xEDa funciona. La mando sin las pilas.","Quiero enviar mi primera consola. A\xFAn tiene el juego que m\xE1s me gustaba.",i=>{x(i,15918526,0,0,0,1.28,2,.397,.132),x(i,xe,0,.397,.193,1.081,.934,.127,.057),rr(i,0,.4,.258,.841,.688,3622986),vo(i,-.318,-.425,.2,.187);for(let e of[-1,1])Ri(i,Vn,.325+.102*e,-.406+.062*e,.201,.099);for(let e of[-1,1])x(i,xe,.096*e,-.746,.205,.139,.05,.041,.018).rotation.z=.33;for(let e=0;e<5;e++)x(i,De,.225+.057*e,-.828,.201,.021,.138,.021).rotation.z=-.298;Ve(i,Fe,-.486,.523,.261,.023),cr(i,-.199,-.456,.912,.644,15059866),ei(i,-.199,0,.184,.728),Pi(i,-.199,.469,.809),x(i,xe,0,.727,-.191,.878,.379,.084,.033),x(i,De,0,.727,-.235,.754,.244,.027,.013)});we(gi,"Consola de bolsillo","Vend\xED la consola chica por internet y qued\xE9 de mandarla hoy.","\xBFPuedo mandar esta consola con la mica puesta? Reci\xE9n se la cambi\xE9.",i=>{x(i,J,0,0,0,2.353,1.036,.264,.116),rr(i,0,0,.113,1.561,1.013);for(let e of[-1,1]){x(i,e<0?Dt:Hn,e*1.017,0,.008,.467,1.079,.317,.138);let t=.225*e;_e(i,J,e*1.027,-t,.156,.135,.087),_e(i,xe,e*1.027,-t,.216,.107,.047),x(i,xe,e*.982,.536,-.043,.311,.066,.176,.029)}vo(i,-1.008,-.215,.163,.134),tc(i,1.012,.227,.169,.118),Pi(i,-.132,.659,.394),ei(i,-.132,0,-.219,.864);for(let e of[-1,1])ln(Ht(i,-.132),e*.414,.153,.003,.422,4,.079,xe)});we(gi,"Consola plegable","Les traigo esta consola de dos pantallas. Guard\xE9 el l\xE1piz en su ranura.","Es una consola que se dobla. Porfa, cuiden la bisagra al embalarla.",i=>{x(i,Kn,0,-.42,.3,1.842,.189,1.004,.074);let e=en(i,0,-.326,.308);x(e,Ln,0,0,.016,1.735,.915,.057,.028),rr(e,0,0,.042,.945,.751),vo(e,-.676,.068,.058,.136),tc(e,.673,.066,.055,.116),an(i,De,0,-.31,-.176,.093,1.623);let t=$e(i,0,-.297,-.177);t.rotation.x=-.26,x(t,Kn,0,.513,0,1.834,1.018,.169,.082),x(t,Ln,0,.508,.073,1.752,.955,.069,.034),rr(t,0,.53,.102,1.258,.802);let n=Ht(t,-.085);Qn(n,Ln,0,.535,.004,.292,4),Ve(n,tt,0,.534,.006,.099);for(let s of[-1,1])ln(t,s*.737,.537,.108,.125,5,.054),an(i,Ln,s*.623,-.293,-.176,.111,.36);i.rotation.x=.24});we(gi,"M\xE1quina de arcade mini","Esta m\xE1quina de arcade cabe en el escritorio. \xBFSe va en una caja alta?","Mando la maquinita con la palanca. Dej\xE9 unas fichas en la base.",i=>{let e=[[-.541,-1.012],[.414,-1.012],[.499,-.145],[.499,-.026],[.199,.054],[.089,.713],[.423,.741],[.423,.943],[-.541,.943]],t=$e(i);t.rotation.y=-G/2,St(t,J,e,-.503,1.006,.016);for(let r of[-1,1]){let o=$e(i,r*.574,0,0);o.rotation.y=-G/2,St(o,Fe,e,-.048,.096,.017);let a=$e(o,.028,-.472,-r*.072);r===1&&(a.rotation.y=G),Qn(a,ze,0,0,.006,.326)}x(i,De,0,-.557,.385,1.007,.884,.112,.04),x(i,J,0,-.342,.452,.422,.311,.076,.035);for(let r of[-1,1])x(i,Fe,.103*r,-.301,.496,.069,.116,.041,.016);x(i,ze,0,.844,.432,1.016,.199,.042,.019),Ii(i,-.558,0,-.663,.773),ln(Ht(i,-.558),0,.231,0,.767,6,.115,xe),Pi(i,-.556,.384,.805),Ut(i,J,"ARCADE",0,.845,.457,.031);let n=$e(i,0,.375,.164);n.rotation.x=-.176,rr(n,0,0,.017,.97,.693);let s=en(i,0,.005,.37);x(s,Un,0,0,0,.989,.339,.1,.023),_e(s,J,-.258,0,.055,.092,.026),_e(s,Oe,-.258,0,.142,.029,.187),I(s,Fe,-.258,0,.234,.072);for(let r=0;r<3;r++)Ri(s,r===1?Fe:ze,.086+r*.129,.006,.058,.051)});we(gi,"Consola de cartuchos","Estoy mandando la consola antigua. Hay que ponerle el cartucho por arriba.","\xBFMe embalan esta consola? Me la compraron para una colecci\xF3n retro.",i=>{x(i,De,0,-.119,0,2,.432,1.358,.097),x(i,tt,0,.095,0,2.091,.32,1.434,.078),x(i,De,0,.114,.716,1.742,.22,.041,.018);for(let t of[-1,1])x(i,xe,t*.434,.113,.732,.498,.164,.05,.023),x(i,J,t*.434,.113,.762,.363,.077,.034,.016);let e=en(i,0,.259,0);x(e,Oe,0,.087,0,1.43,.559,.093,.042),x(e,J,0,.094,.052,1.268,.208,.046,.018);for(let t=0;t<17;t++)x(e,xe,-.688+t*.086,.478,.002,.032,.177,.017);x(e,Vn,-.568,-.41,.018,.361,.162,.063,.03),x(e,Kn,.578,-.41,.018,.361,.162,.063,.03),Ut(e,xe,"8 BIT",0,-.4,.012,.022),Ii(i,-.717,0,.087,1.117),i.rotation.x=.407});we(gi,"Consola c\xFAbica","Vengo a enviar este cubito morado. Tiene el lector de discos reci\xE9n cambiado.","La consola va con la tarjeta de memoria puesta al frente.",i=>{x(i,6640302,0,0,0,1.72,1.215,1.612,.133),x(i,Ln,0,.124,.802,1.576,.695,.111,.055);for(let e=0;e<4;e++){let t=-.574+e*.379;_e(i,xe,t,.201,.867,.158,.059),_e(i,J,t,.201,.902,.123,.022);for(let n of[-1,1])Ve(i,Oe,t+n*.046,.205,.917,.019)}for(let e of[-1,1])x(i,De,e*.397,-.102,.868,.58,.082,.034,.017);for(let e=0;e<11;e++)x(i,J,-.86,.056,-.447+e*.09,.019,.694,.046);Le(i,De,0,.618,0,.659,.072),Le(i,J,0,.668,0,.411,.042),Ut(en(i,0,.692,0),et,"CUBO",0,0,0,.037);for(let e of[-1,1])Le(i,Oe,e*.632,.623,.569,.107,.081);Nn(i,Ln,[[-.52,.187,-.744],[-.58,.235,-1.07],[0,.235,-1.137],[.58,.235,-1.07],[.52,.187,-.744]],.074),Ii(i,-.806,0,-.276,1.216),i.rotation.x=.223});we(gi,"Consola vertical","Esta consola se para sobre la base redonda. Me gustar\xEDa mandarlas juntas.","\xBFTienen una caja firme para la consola? El frente es bien delicado.",i=>{Le(i,J,0,-.971,0,.69,.139,.637,36),x(i,De,0,.015,0,.516,1.889,1.221,.122);for(let t of[-1,1]){let n=$e(i,t*.266,.034,0);n.rotation.z=-t*.041,x(n,At,0,0,0,.132,1.978,1.344,.063),x(n,Wi,-t*.073,.174,.592,.029,1.414,.039,.014)}x(i,J,.075,-.339,.614,.067,.816,.051,.021),x(i,xe,-.095,-.546,.609,.063,.169,.018,.009),_e(i,Dt,-.088,.669,.611,.041,.018);let e=Ht(i,-.614);ln(e,0,.324,0,.356,8,.074,J);for(let t=0;t<4;t++)x(e,J,0,-.725+t*.177,0,.237,.106,.028,.011);for(let t=0;t<11;t++)x(i,J,0,.958,t*.076-.38,.342,.017,.034)});we(gi,"Control de ocho bits","Va el control de dos botones. Le enroll\xE9 el cable para el viaje.","Acabo de probar este control antiguo. \xBFMe lo despachan?",i=>{x(i,At,0,0,0,2.104,.881,.336,.073),x(i,De,0,0,.163,1.946,.719,.051,.025),Pi(i,-.169,.903,.316),ei(i,-.169,-.254,-.127,.699),vo(i,-.627,0,.189,.235),ln(i,-.028,.181,.191,.533,3,.109,xe),x(i,Oe,-.029,-.112,.187,.539,.173,.038,.014);for(let e of[-1,1])x(i,J,-.03+e*.116,-.11,.212,.146,.056,.043,.02),Ri(i,Fe,.611+e*.162,-.07,.205,.132);Nn(i,J,[[-.139,.392,0],[-.143,.633,0],[.367,.686,-.034],[.74,.524,-.197],[.44,.277,-.26],[.264,.051,-.191],[.193,.026,-.138]],.029)});function Nd(i,e,t,n,s){_e(i,J,e,t,n,s,.076),_e(i,xe,e,t,n+.078,s*.53,.115),_e(i,De,e,t,n+.138,s*.83,.068,s*.804),_n(i,xe,e,t,n+.172,s*.641,.009,16)}we(gi,"Control inal\xE1mbrico","Este control tiene las palanquitas nuevas. \xBFLo mandamos en caja?","Solo va el mando inal\xE1mbrico. La consola ya la envi\xE9 la semana pasada.",i=>{x(i,2711759,0,.138,0,1.892,.747,.478,.211);for(let e of[-1,1])Qe(i,Un,[[.566*e,.488,0,.04],[.592*e,.385,0,.309,.231],[.677*e,-.056,-.02,.32,.247],[.862*e,-.552,-.11,.157,.168],[.876*e,-.605,-.133,.008]],[0,0,1],18,4),x(i,J,e*.657,.468,-.078,.42,.151,.287,.071),Nd(i,e*.319,-.148,.205,.158),x(i,Oe,e*.233,.249,.244,.104,.042,.031,.013);_e(i,et,0,.234,.236,.103,.056),Qn(i,Un,0,.234,.266,.079,4),cr(i,-.238,.131,.713,.473,sr),vo(i,-.642,.16,.244,.188),tc(i,.637,.141,.244,.158)});we(gi,"Palanca de arcade","Arm\xE9 esta palanca para jugar en el computador. \xBFMe la reciben?","Mando una palanca de juego. Los botones hacen harto ruido, por si acaso.",i=>{x(i,J,0,-.16,0,2.084,.419,1.322,.095),x(i,Fe,0,.04,0,2.104,.107,1.356,.041);let e=en(i,0,.095,0);he(e,Vn,0,0,0,1.983,1.214),Qn(e,Hn,-.51,-.024,.007,.513),_e(e,J,-.51,0,.042,.269,.066),_e(e,Oe,-.51,0,.322,.054,.551),I(e,Fe,-.51,0,.598,.189);for(let t=0;t<6;t++)Ri(e,[ze,ze,Vt,cn,cn,Wi][t],.084+t%3*.315,.327*Math.floor(t/3)-.199+.083*(t%3),.042,.127);Ii(i,-.662,0,-.171,.845),i.rotation.x=.464});we(gi,"Volante para carreras","Estoy enviando un volante de simulador. La abrazadera va abajo.","\xBFMe ayudan a embalar el volante? Va sin los pedales esta vez.",i=>{x(i,De,0,-.257,-.5,1.227,.866,.699,.165),x(i,J,0,-.722,-.399,1.417,.157,.97,.047),_e(i,xe,0,0,-.147,.309,.396),_n(i,J,0,0,.144,.895,.122,48);for(let e of[-G/2,.13,G-.13]){let t=$e(i,0,0,.138,e);x(t,Oe,.564,0,0,.665,.218,.123,.046),x(t,De,.643,0,.058,.203,.133,.035,.016)}_e(i,De,0,0,.149,.358,.225),_e(i,Fe,0,0,.267,.176,.061),Qn(i,et,0,0,.302,.137);for(let e of[-1,1])Ri(i,ze,e*.44,.085,.224,.056),x(i,xe,e*.566,.13,-.048,.146,.544,.082,.04);x(i,ze,0,.894,.144,.113,.251,.25,.035),Ii(i,-.852,0,-.364,.872),i.rotation.x=-.103});we(gi,"Alfombra de baile","Quiero mandar esta alfombra de baile. \xBFLa podemos enrollar con cuidado?","La alfombra de las flechas va con su conector. Es para jugar en la tele.",i=>{x(i,J,0,0,0,2,2,.072,.03);for(let e=0;e<9;e++){let t=(e%3-1)*.638,n=(Math.floor(e/3)-1)*.638,s=$e(i,t,n,.039,e%2?Math.atan2(-t,n):0);x(s,e===4?ze:e%2?t?cn:Dt:Kn,0,0,.024,.605,.605,.058,.028),e%2?St(s,et,[[-.23,0],[0,.237],[.23,0],[.11,0],[.11,-.22],[-.11,-.22],[-.11,0]],.058):Qn(s,e===4?Vn:Ln,0,0,.059,e===4?.247:.133,e===4?5:4)}x(i,xe,0,1.013,0,.711,.168,.14,.056),i.rotation.x=-.384});function nc(i,e,t,n,s,r){let o=$e(i,e,t,n);o.scale.setScalar(s),_e(o,1119268,0,0,0,1,.044,1,52);for(let a=0;a<5;a++)Pe(o,new lo(.434+a*.117,.45+a*.117,40),3224651,0,0,.023);Ve(o,r,0,0,.025,.354),Ve(o,tt,0,0,.027,.127),Ve(o,J,0,0,.03,.041);for(let a of[-1,1])he(o,J,0,.214*a,.027,.235,.038);return o}we(wa,"Vinilo Puesta de Sol","Este vinilo va en su funda. \xBFLe ponen cart\xF3n por ambos lados?","Quiero enviar el Puesta de Sol. Me cost\xF3 harto conseguirlo en vinilo.",i=>{nc(i,.424,.03,0,.85,ze);let e=$e(i,-.44,0,0,-.046);for(let n of[-1,1])x(e,1586003,0,0,n*.056,1.793,1.793,.04,.019);x(e,1586003,-.88,0,0,.044,1.78,.146,.01),Ve(e,16009032,0,.05,.081,.693,48),Ve(e,Hn,0,.05,.084,.527,40),Ve(e,ze,0,.05,.087,.358),he(e,1586003,0,-.436,.091,1.673,.812);for(let n=0;n<5;n++)he(e,[16009032,Hn,ze,tt,Dt][n],0,-.07-n*.105,.094,1.348-.144*n,.057);Ut(e,tt,"PUESTA DE SOL",0,-.699,.095,.027);let t=Ht(e,-.076);Ve(t,Fe,-.344,.064,.005,.398),Ve(t,ze,-.344,.064,.008,.223);for(let n=0;n<10;n++)he(t,tt,.431,.571-.103*n,.012,.631-.107*(n%3),.034);ei(e,-.076,.483,-.639,.597)});we(wa,"Casete de cuecas","Va una cinta de cuecas. En el lado B est\xE1n las m\xE1s antiguas.","\xBFMe pueden despachar este casete? Es una grabaci\xF3n de la familia.",i=>{x(i,De,0,0,0,2,1.253,.223,.071),x(i,tt,0,.112,.112,1.847,.842,.023,.011);for(let t=0;t<3;t++)he(i,[Fe,Hn,ze][t],0,.132-t*.098,.128,1.844,.101);Ut(i,Vn,"CUECAS",0,.388,.129,.037);let e=Ht(i,-.112);he(e,tt,0,.08,.008,1.794,.875),Ut(e,Vn,"LADO B",0,.329,.012,.039);for(let t of[-1,1])Ve(e,xe,t*.451,-.079,.012,.168),Ve(e,De,t*.451,-.079,.016,.087,8);Pi(i,-.112,.903,.539),x(i,J,0,.02,.136,1.38,.391,.038,.019),he(i,xe,0,.02,.158,.411,.23);for(let t of[-1,1]){_e(i,et,t*.451,.023,.163,.139,.025),Ve(i,De,t*.451,.023,.18,.086,8);for(let n of[-1,1])_e(i,Oe,t*.924,n*.546,.11,.037,.021)}St(i,xe,[[-.72,-.622],[-.619,-.336],[.619,-.336],[.72,-.622]],.105,.077,.008);for(let t=0;t<4;t++)_e(i,J,(t-1.5)*.344,-.503,.186,.063,.018)});we(wa,"CD Brisa del Mar","Env\xEDo el CD con las letras de las canciones. Est\xE1n en el librito.","Es un disco de mi banda. \xBFPueden cuidar que no se quiebre el estuche?",i=>{_e(i,At,.421,.081,-.061,.793,.047,.793,48);let e=$e(i,.421,.081,-.033);for(let s=0;s<8;s++)Pe(e,new lo(.188,.741,5,1,s*G/4,.31),[Wi,Ln,Vt,tt][s%4]);_n(e,Oe,0,0,.004,.145,.017),Ve(e,J,0,0,.005,.1);let t=$e(i,-.43,0,.058);x(t,Oe,0,0,0,1.736,1.565,.113,.037),he(t,10283491,0,0,.059,1.608,1.465),x(t,J,-.733,0,.062,.179,1.502,.025,.012),Ve(t,tt,.154,.156,.062,.408);for(let s=0;s<4;s++){let r=.044-.144*s;St(t,[Dt,Un,sr,as][s],[[-.637,-.728],[-.637,r],[-.248,r-.163],[.345,r+.082],[.795,r],[.795,-.728]],.065+s*.004)}Ut(t,sr,"BRISA",.061,.457,.084,.059),Ut(t,et,"DEL MAR",.074,-.564,.084,.037);let n=Ht(t,-.057);he(n,sr,0,0,.004,1.673,1.47);for(let s=0;s<8;s++)he(n,tt,-.172,.56-.119*s,.008,1.018-.13*(s%4),.039);ei(t,-.067,-.372,-.534,.693)});we(wa,"Colecci\xF3n de vinilos","Me compraron los tres vinilos juntos. \xBFSe van en un solo paquete?","Van los discos de jazz con la caja de la edici\xF3n especial.",i=>{let e=[cn,ze,Vt];for(let t=0;t<3;t++){let n=$e(i,.21*t-.229,.28-t*.13,-.221+t*.202,.089-t*.193);nc(n,0,.161,0,.808,e[t]),x(n,e[t],0,-.142,.07,1.716,1.67,.069,.018),x(n,e[t],0,-.142,-.05,1.716,1.67,.042,.016),Ve(n,J,0,-.097,.11,.598),Ea(n,0,-.033,.116,.597,e[t],et),Ut(n,as,"JAZZ 0"+(t+1),0,-.811,.116,.037);let s=Ht(n,-.071);Ea(s,0,.014,.005,.779,as,et),ei(n,-.071,-.477,-.689,.593)}});we(cs,"Tocadiscos","Al tocadiscos le dej\xE9 el brazo amarrado para el viaje. \xBFLo reciben as\xED?","Vengo a despachar esta tornamesa. Tiene una aguja bien delicada.",i=>{x(i,yt,0,0,0,2.08,.45,1.682,.097),x(i,Dn,0,.14,0,2.106,.193,1.708,.068);let e=en(i,0,.246,0);_e(e,Oe,-.165,0,0,.77,.096,.753,44),nc(e,-.165,0,.073,.716,Fe),_e(e,At,-.165,0,.133,.037,.086),_e(e,De,.688,.502,.056,.166,.125),Nn(e,At,[[.695,.502,.088],[.681,.502,.199],[.638,-.128,.206],[.417,-.342,.171]],.031),x(e,J,.397,-.354,.158,.124,.185,.115,.028).rotation.z=-.844,Ci(e,.758,-.59,.045,.119,Oe),Ri(e,Fe,-.876,-.649,.017,.074);for(let t of[-1,1])for(let n of[-1,1])Le(i,J,t*.824,-.249,.629*n,.092,.113);Ii(i,-.844,.231,-.024,.741),i.rotation.x=.51});we(cs,"Reproductor de casetes","Este personal est\xE9reo es de los noventa. Lo env\xEDo con la cinta adentro.","\xBFMe pueden mandar este reproductor? Ya le saqu\xE9 las pilas.",i=>{x(i,De,0,0,0,1.567,1.964,.587,.139),x(i,ze,0,.087,.294,1.55,1.733,.138,.067),x(i,De,0,.214,.368,1.113,.973,.067,.032),x(i,as,0,.214,.397,1.021,.884,.037,.017);for(let e of[-1,1])_e(i,xe,e*.271,.192,.421,.184,.026),_e(i,J,e*.271,.192,.437,.122,.017),Ve(i,At,e*.271,.192,.449,.071,6);he(i,Wi,0,.495,.42,.829,.043),Ut(i,J,"STEREO",-.18,-.538,.368,.036),ln(i,.476,-.58,.366,.295,4,.071);for(let e=0;e<4;e++)x(i,e===0?Fe:Oe,-.497+e*.253,1.003,.029,.19,.127,.282,.029);an(i,Oe,.767,.714,0,.172,.146),_e(i,Fe,-.568,-.875,.291,.039,.024),cr(i,-.294,-.543,1.188,.469,De),ei(i,-.294,0,.469,.779),Pi(i,-.294,.601,.798)});function Fd(i,e,t,n,s,r=xe){_e(i,J,e,t,n,s,.083,s*.946,32),_n(i,xe,e,t,n+.041,s*.784,s*.068),_e(i,De,e,t,n+.047,s*.729,.052,s*.514),I(i,r,e,t,n+.073,s*.351,s*.351,s*.149)}we(cs,"Radio de sobremesa","\xBFMe env\xEDan esta radio color menta? Todav\xEDa capta los partidos en AM.","Le arregl\xE9 la perilla a la radio. Ahora la tengo que mandar de vuelta.",i=>{x(i,li,0,0,0,2.046,1.187,.687,.188),x(i,Vt,0,0,.106,2.033,1.171,.63,.163),x(i,tt,-.33,0,.406,1.147,.912,.105,.051);for(let e=0;e<11;e++){let t=(e-5)*.074;x(i,yt,-.33,t,.461,.989-.009*(e-5)**2,.035,.018,.008)}x(i,li,.58,.243,.427,.523,.269,.035,.017);for(let e=0;e<8;e++)he(i,tt,.384+e*.056,.272,.449,.017,e%2?.082:.136);he(i,Fe,.546,.24,.452,.021,.229);for(let e of[-1,1])Ci(i,.58+.146*e,-.199,.466,.118,tt);Nn(i,yt,[[-.689,.516,0],[-.69,.821,0],[-.441,.936,0],[.45,.936,0],[.66,.811,0],[.672,.529,0]],.055),mn(i,Oe,[.854,.46,-.115],[.598,1.369,-.115],.027,.019),I(i,yt,.598,1.369,-.115,.042),cr(i,-.344,-.219,1.166,.361,li),ln(Ht(i,-.344),0,.191,.001,1.21,4,.061,J),Pi(i,-.344,.82,.407)});we(cs,"Radiocasete est\xE9reo","Vengo a despachar el equipo de dos parlantes. Se toma por el asa de arriba.","Este radiocasete lo us\xE1bamos para los asados. Va para una junta familiar.",i=>{x(i,De,0,0,0,2.376,1.216,.692,.112),x(i,xe,0,-.044,.331,2.277,1.021,.092,.043);for(let e of[-1,1]){Fd(i,e*.714,-.093,.373,.403,Oe),x(i,J,e*.742,.373,.377,.686,.114,.051,.018);for(let t=0;t<8;t++)he(i,t<6?ze:Fe,e*.742-.263+t*.074,.372,.406,.048,.057);x(i,J,e*.74,.793,0,.096,.468,.131,.024)}x(i,J,0,.99,0,1.562,.104,.131,.031),cr(i,-.346,-.289,1.487,.342,De),Ii(i,-.346,0,.047,.889,!0),x(i,J,0,-.159,.385,.582,.461,.064,.03),he(i,Oe,0,-.144,.419,.516,.287);for(let e of[-1,1])Ve(i,J,.136*e,-.132,.423,.064);for(let e=0;e<3;e++)Ci(i,-.205+e*.205,.294,.388,.083,e===2?Fe:Oe);for(let e=0;e<6;e++)x(i,e===4?Fe:At,-.25+e*.098,.614,.114,.081,.102,.2,.011)});function or(i,e,t,n,s,r){let o=new Jn(t.map(([a,c])=>Te(a,c,0)),!0).getSpacedPoints(t.length*3);return St(i,e,o.slice(0,-1).map(a=>[a.x,a.y]),n,s,r)}function Gl(i){return[...i,...i.slice(1,-1).reverse().map(([e,t])=>[-e,t])]}function ic(i,e=6,t=Dn,n=-.739,s=!1){x(i,t,0,.285,.072,.143,1.206,.129,.026),x(i,yt,0,.274,.148,.149,1.169,.04,.018);for(let r=0;r<13;r++)x(i,Oe,0,-.222+.063*r+.0023*r*r,.169,.143,.011,.009);x(i,t,0,1.012,.069,.191,.318,.094,.029),x(i,et,0,.859,.167,.155,.034,.033,.012);for(let r=0;r<e;r++){let o=r%2?1:-1,a=.922+.092*Math.floor(r/2);an(i,Oe,o*.11,a,.067,.016,.068,.016,8),I(i,s?ze:At,o*.14,a,.067,.023,.037,.023,9),_e(i,At,o*.057,a,.123,.022,.042,.022,8);let c=(r/(e-1)-.5)*.111;mn(i,s?tt:At,[c,.857,.181],[c*1.3,n,.185],.0042,.0042,5)}}we(vn,"Guitarra ac\xFAstica","Le afloj\xE9 las cuerdas a la guitarra. Quiero que viaje bien protegida.","Es mi guitarra de palo. La estoy mandando para una pe\xF1a folcl\xF3rica.",i=>{let e=Gl([[0,-1.084],[.265,-1.023],[.386,-.827],[.361,-.644],[.262,-.478],[.296,-.269],[.22,-.146],[0,-.108]]);or(i,yt,e,-.119,.224,.024),or(i,zs,e,.121,.013,.01),_e(i,yt,0,-.403,.145,.16,.016),Ve(i,J,0,-.403,.155,.124),_n(i,tt,0,-.403,.155,.145,.006),x(i,yt,0,-.764,.149,.369,.087,.044,.019),x(i,tt,0,-.733,.172,.19,.019,.023,.006),ic(i,6,Dn,-.742,!0),i.rotation.z=-.247});we(vn,"Guitarra el\xE9ctrica","Esta guitarra roja va para un ensayo. \xBFPueden marcar la caja como fr\xE1gil?","Voy a enviar la el\xE9ctrica que us\xE9 en mi primer recital.",i=>{or(i,Fe,[[0,-1.017],[.311,-.931],[.35,-.705],[.245,-.469],[.289,-.134],[.143,-.29],[.035,-.247],[-.111,-.143],[-.267,.015],[-.333,-.212],[-.277,-.502],[-.38,-.798],[-.298,-.976]],-.083,.167,.031),or(i,tt,[[-.17,-.824],[.19,-.733],[.171,-.462],[.09,-.299],[-.166,-.31],[-.189,-.527]],.111,.012,.008);for(let n=0;n<3;n++)x(i,De,0,-.372-n*.117,.146,.252,.062,.049,.019).rotation.z=n===2?.121:0;x(i,Oe,0,-.711,.134,.223,.099,.047,.013);for(let n=0;n<2;n++)Ci(i,.201,-.69-n*.122,.131,.043,At);ic(i,6,zs,-.711);let t=Ht(i,-.114);x(t,tt,0,-.642,.009,.286,.386,.018,.008);for(let n=0;n<5;n++)he(t,yt,-.092+n*.046,-.753,.025,.019,.052);i.rotation.z=.286});we(vn,"Viol\xEDn","Me prestaron este viol\xEDn y ya toca devolverlo. Va con el arco.","\xBFTienen papel para envolver el viol\xEDn? Me preocupa el puente.",i=>{let e=Gl([[0,-.985],[.254,-.945],[.363,-.797],[.349,-.601],[.235,-.451],[.284,-.402],[.208,-.357],[.192,-.235],[.259,-.202],[.211,-.132],[.277,.028],[.173,.174],[0,.219]]);or(i,yt,e,-.074,.148,.024),or(i,Dn,e,.089,.012,.012),x(i,yt,0,.451,.076,.151,.975,.111,.046),St(i,J,[[-.106,-.223],[.106,-.223],[.063,.837],[-.063,.837]],.14,.043,.009),St(i,De,[[-.07,-.893],[.07,-.893],[.113,-.627],[-.113,-.627]],.122,.048,.01),x(i,tt,0,-.413,.167,.251,.038,.118,.012);for(let t=0;t<4;t++){let n=(t-1.5)*.037,s=t%2?1:-1;Nn(i,At,[[n,.835,.186],[n*1.6,-.417,.226],[n*1.5,-.689,.178]],.005),an(i,J,.119*s,.674+t*.068,.082,.024,.133),I(i,J,s*.183,.674+t*.068,.082,.027,.038,.04)}for(let t of[-1,1])Nn(i,yt,[[t*.138,-.285,.118],[t*.183,-.263,.118],[t*.167,-.464,.118],[t*.137,-.547,.118],[t*.163,-.55,.118]],.018);I(i,yt,0,.942,.062,.116,.139,.117),I(i,Dn,0,.985,.09,.11,.084,.11),I(i,J,-.152,-.853,.136,.157,.105,.064),x(i,yt,.511,.072,.028,.028,2.091,.032),x(i,tt,.459,.072,.028,.019,2.017,.022);for(let t of[-1,1])x(i,J,.488,.065+t*.998,.028,.091,t<0?.153:.057,.052,.018);i.rotation.z=-.112});we(vn,"Banjo","Vengo a enviar un banjo. \xBFMe lo forran bien por el lado del parche?","Este banjo lo compr\xE9 en una feria de las pulgas. Ahora toca despacharlo.",i=>{_e(i,yt,0,-.612,0,.485,.218,.485,40),_e(i,tt,0,-.612,.119,.457,.032,.457,40),_n(i,Oe,0,-.612,.131,.46,.024,36);for(let e=0;e<16;e++)_e(i,xe,.463*P(e*G/8),-.612+.463*q(e*G/8),.154,.021,.04,.021,8);x(i,Dn,0,-.719,.156,.26,.035,.05),x(i,xe,0,-.966,.162,.177,.187,.049,.018),ic(i,4,Dn,-.922),i.rotation.z=.28});function _o(i,e,t,n,s,r,o,a){let c=new di(r,o,a),l=c.attributes.position;for(let u=0;u<l.count;u++)l.getZ(u)>0&&l.setXY(u,l.getX(u)*.91,l.getY(u)*.93);c.computeVertexNormals(),Pe(i,c,e,t,n,s)}function Ca(i,e,t,n,s,r,o){let a=s/o;x(i,J,e,t,n,s+.054,r+.054,.105,.019);for(let c=0;c<o;c++){let l=e+(c-(o-1)/2)*a;_o(i,et,l,t,n+.063,a*.938,r,.079),c<o-1&&c%7!==2&&c%7!==6&&_o(i,J,l+a/2,t+.196*r,n+.111,a*.542,r*.594,.088)}}we(vn,"Acorde\xF3n","Mando este acorde\xF3n para una tocata. Amarr\xE9 el fuelle con las correas.","Es un acorde\xF3n de piano. \xBFViaja mejor en una caja con relleno?",i=>{x(i,Vn,0,0,0,1.413,1.217,.63,.051);for(let t=0;t<11;t++)x(i,t%2?J:De,-.603+t*.121,0,0,.086,1.298,.762,.03);for(let t of[-1,1]){x(i,Fe,t*.859,0,0,.454,1.4,.832,.092),x(i,os,t*.669,0,.418,.039,1.279,.023);for(let n of[-1,1])x(i,De,t*.612,n*.563,.415,.363,.087,.038,.016)}let e=$e(i,-.888,0,.442,-G/2);Ca(e,0,0,0,1.161,.269,14);for(let t=0;t<18;t++)_e(i,tt,.814+t%3*.095,-.422+.162*Math.floor(t/3)+.042*(t%3),.424,.036,.037,.034,10);Nn(i,yt,[[-.878,.61,.036],[-.814,.824,.006],[-.397,.883,0],[.66,.812,0],[.834,.664,0]],.043)});we(vn,"Teclado electr\xF3nico","Env\xEDo este teclado para unas clases de m\xFAsica. El soporte se queda ac\xE1.","\xBFMe ayudan a proteger las teclas? El teclado es un regalo de cumplea\xF1os.",i=>{x(i,J,0,0,0,2.538,.844,.27,.089),x(i,xe,0,.022,.121,2.472,.762,.087,.043),Ca(i,0,-.127,.167,2.256,.443,24);for(let e of[-1,1])ln(i,.874*e,.247,.17,.515,5,.041);x(i,as,0,.249,.169,.445,.205,.05,.021),Ut(i,Wi,"108",0,.251,.196,.02);for(let e=0;e<6;e++)Ri(i,e%3===0?Fe:Oe,(e>2?1:-1)*(.305+e%3*.094),.256,.174,.034);cr(i,-.135,.018,1.081,.478,De),ei(i,-.135,.846,.012,.443),i.rotation.x=-.51});we(vn,"Sintetizador","El sinte tiene unos sonidos que program\xE9. Quiero mandarlo con mucho cuidado.","Vend\xED este sintetizador chico. Va con todas las perillas originales.",i=>{x(i,Kn,0,0,0,1.992,1.124,.297,.063);for(let e of[-1,1])x(i,Dn,e*.989,0,0,.086,1.135,.363,.036);Ca(i,.119,-.232,.151,1.531,.533,14);for(let e=0;e<2;e++)x(i,De,-.845+e*.119,-.211,.172,.091,.331,.105,.043);for(let e=0;e<6;e++)Ci(i,-.773+e*.192,.354,.176,.074,e===1?Fe:J),x(i,e%2?tt:ze,-.773+e*.192,.134,.168,.134,.066,.051,.014);x(i,J,.574,.295,.157,.589,.385,.062,.027),Ea(i,.574,.295,.194,.295,Vt,Dt),Pi(i,-.149,.842,.442),ei(i,-.149,0,0,.838),i.rotation.x=-.473});we(vn,"Xil\xF3fono de colores","Mando este xil\xF3fono con las dos baquetas. \xBFLas sujetamos con una cinta?","Compr\xE9 un xil\xF3fono para regalo. \xBFLo pueden mandar sin la boleta adentro?",i=>{let e=[Fe,Hn,ze,7717972,Dt,Un,Kn,cn];for(let t of[-1,1])x(i,Dn,0,t*.374,-.032,2.092,.12,.15,.036).rotation.z=-.129*t;for(let t=0;t<8;t++){let n=(t-3.5)*.242;x(i,e[t],n,0,.082,.207,1.294-t*.081,.141,.057);for(let s of[-1,1])_e(i,tt,n,(.374-n*.129)*s,.153,.043,.029,.043,10)}for(let t of[-1,1])mn(i,zs,[t*.277,-.742,.24],[-t*.597,.361,.24+t*.086],.03),I(i,tt,-t*.597,.361,.24+t*.086,.106);i.rotation.x=-.203});we(vn,"Piano vertical en miniatura","Es un piano de juguete, de los que suenan de verdad. Va para regalo.","Vengo a mandar este pianito de madera. \xBFTienen una caja a su medida?",i=>{x(i,6497843,0,.108,-.172,1.876,1.367,.572,.061),x(i,9844804,0,.456,.116,1.741,.453,.062,.027),x(i,yt,0,.841,-.134,1.987,.133,.721,.051),x(i,os,0,.778,.211,1.944,.037,.039),x(i,yt,0,-.046,.264,1.951,.213,.811,.041),Ca(en(i,0,.069,.393),0,0,0,1.708,.441,21),x(i,6497843,0,-.641,-.153,1.707,.474,.495,.037),Ut(i,tt,"PIANO",0,.453,.155,.034);for(let e of[-1,1])x(i,9123136,e*.894,-.524,.478,.132,.798,.167,.027),x(i,yt,e*.891,-.813,.071,.232,.171,1.019,.045),x(i,ze,e*.099,-.745,.243,.119,.069,.413,.027);i.rotation.x=.165});function ec(i,e,t,n,s,r,o=10,a=!0){Le(i,r,e,t,0,n*.902,s,n,32);for(let c of[-1,1])!a&&c<0||(Le(i,At,e,t+c*s/2,0,n*1.031,.096,n*1.031,32),Le(i,tt,e,t+c*s/2+c*.051,0,n*.939,.021,n*.939,32));for(let c=0;c<o;c++){let l=c*me/o;mn(i,Oe,[e+.959*n*P(l),t-s*.47,n*.959*q(l)],[e+1.007*n*P(l),t+s*.469,1.007*n*q(l)],.021),Le(i,xe,e+n*P(l),t+.224*s,n*q(l),.043,.134,.041,8)}}we(vn,"Tambor de marcha","\xBFPueden mandar el tambor con las baquetas encima? Va para la banda.","Le cambi\xE9 el parche al tambor. Ahora tiene que viajar al desfile.",i=>{ec(i,0,0,.831,1.001,14100290);for(let e=0;e<10;e++){let t=$e(i);t.rotation.y=(e+.5)*G/5;let n=$e(t,0,-.066,.796);n.rotation.x=.077,Qn(n,ze,0,0,0,.151)}for(let e of[-1,1])mn(i,zs,[e*.374,.619,.738],[-e*.39,.683+e*.093,-.68],.041,.029),I(i,Dn,-e*.39,.683+e*.093,-.68,.062);i.rotation.x=.116});we(vn,"Bong\xF3s","Estos dos tambores van unidos. Necesito mandarlos tal como est\xE1n.","Voy a enviar los bong\xF3s que toc\xE1bamos en el grupo del barrio.",i=>{ec(i,-.542,0,.503,.92,Dn,6),ec(i,.531,-.043,.427,.839,zs,6),x(i,yt,.03,0,0,.475,.353,.24,.044);for(let e of[-1,1])Le(i,yt,e*.535,-.321,0,e===1?.403:.474,.085,e===1?.403:.474,24);i.rotation.x=.232});we(vn,"Pandero","Mando este pandero con papel entre las sonajas para que no meta tanta bulla.","Va un pandero de cueca. \xBFMe lo pueden embalar para el viaje?",i=>{_e(i,Dn,0,0,0,.859,.363,.86,40),_e(i,tt,0,0,.191,.82,.026,.82,40),_n(i,yt,0,0,.18,.861,.034,36);for(let e=0;e<10;e++){let t=$e(i,0,0,0,e*me/10);x(t,yt,0,.829,0,.332,.092,.248,.04);for(let n of[-1,1])_e(t,n>0?At:Oe,0,.875,.046*n,.157,.037,.167,14);_e(t,os,0,.792,.209,.031,.026,.031,10)}Qn(i,Hn,0,0,.206,.549,8),Ve(i,ze,0,0,.21,.272),i.rotation.y=-.258});we(vn,"Maracas","Voy a enviar este par de maracas. Lo que suena adentro son semillas.","Me encargaron estas maracas pintadas a mano. \xBFVan bien en una caja chica?",i=>{for(let e of[-1,1]){let t=$e(i,e*.361,0,0,-e*.27);Le(t,Dn,0,-.467,0,.109,.937,.09),I(t,zs,0,-.918,0,.122,.131,.122),Le(t,yt,0,-.168,0,.125,.207,.135),ee(t,e<0?Fe:Dt,[[-.128,.041],[-.023,.213],[.273,.373],[.596,.39],[.794,.295],[.904,.142],[.927,.001]],20);for(let n of[-1,1])Le(t,ze,0,.439+n*.133,0,n<0?.386:.417,.105,n<0?.417:.395,24);for(let n=0;n<8;n++){let s=$e(t,0,.44,0);s.rotation.y=n*G/4,I(s,tt,0,0,.407,.054,.056,.017,10)}}});we(vn,"Zampo\xF1a","Mando esta zampo\xF1a del norte. \xBFLa envuelven para que no se partan las ca\xF1as?","La zampo\xF1a va completa. \xBFMe envuelven bien las dos hileras de ca\xF1as?",i=>{for(let e=0;e<2;e++)for(let t=0;t<9-e;t++){let n=1.943-.135*t-.119*e,s=(t-4+e*.5)*.185,r=.836-e*.211,o=e*.158;Le(i,e?16034387:zs,s,r-n/2,o,.087,n,.092,12),Le(i,yt,s,r-.004,o,.064,.019,.068,12),Le(i,Dn,s,r-.071,o,.096,.034,.096,12),Le(i,os,s,r-n+.047,o,.091,.039,.091,12)}for(let e of[-1,1]){x(i,Vn,0,.237+e*.148,.077,1.736,.152,.387,.046),x(i,ze,0,.237+e*.148,.277,1.671,.042,.019,.009);for(let t=0;t<8;t++)x(i,Dt,-.695+t*.198,.237+e*.148,.286,.087,.087,.011).rotation.z=G/4}i.rotation.z=-.142});we(vn,"Saxof\xF3n","Vengo a mandar el saxo despu\xE9s de una afinaci\xF3n. Ojo con las llaves.","El saxof\xF3n es para un taller de m\xFAsica. \xBFMe lo despachan con cuidado?",i=>{Qe(i,15903784,[[-.52,.926,0,.051],[-.273,.978,0,.061],[-.175,.831,0,.071],[-.2,.498,0,.087],[-.277,-.5,0,.136],[-.167,-.776,0,.148],[.153,-.86,.011,.16],[.348,-.702,.037,.166],[.421,-.276,.167,.174]],[0,0,1],18,4),mn(i,J,[-.478,.938,0],[-.697,.881,0],.069,.033);let t=$e(i,.417,-.348,.14,-.195);t.rotation.x=.522,ee(t,ze,[[0,.168],[.226,.19],[.394,.249],[.48,.324],[.533,.359],[.563,.354],[.567,.29]],32),Le(t,yt,0,.541,0,.285,.023,.334,32),Le(t,16092963,0,.555,0,.318,.015,.314,32),Le(t,yt,0,.563,0,.207,.009,.205,32);for(let n=0;n<8;n++){let s=-.19-.014*n,r=.604-.154*n;_e(i,os,s,r,.108,.079,.061,.08,12),_e(i,tt,s,r,.154,.06,.033,.057,12)}mn(i,At,[-.317,.621,.061],[-.434,-.596,.086],.016);for(let n=0;n<3;n++)an(i,os,-.257-n*.058,.586-.549*n,.066+n*.011,.021,.151);for(let n=0;n<3;n++)_e(i,ze,.358,-.648+n*.146,.198,.076,.053,.072,12);i.rotation.z=-.259});we(vn,"Trompeta","Es la trompeta que toqu\xE9 en la banda del colegio. \xBFMe la mandan hoy?","Quiero enviar mi trompeta. Le puse un pa\xF1o para que no se raye.",i=>{Nn(i,16760623,[[-1.038,.146,0],[.477,.146,0],[.65,.081,0],[.689,-.168,0],[.522,-.309,0],[-.692,-.309,0],[-.85,-.197,0],[-.797,.063,0],[-.479,.277,0],[.431,.277,0]],.056);let t=$e(i,.214,.282,0,-G/2);ee(t,16760623,[[0,.061],[.336,.08],[.589,.117],[.742,.183],[.849,.286],[.901,.398],[.92,.402],[.923,.373]],32),Le(t,os,0,.911,0,.333,.014,.381,32),Le(t,10898720,0,.922,0,.231,.009,.217,32),an(i,At,-1.069,.143,0,.119,.147,.049),an(i,Oe,-1.142,.143,0,.127,.052,.122);for(let n=0;n<3;n++){let s=-.409+n*.208;Le(i,os,s,.052,.076,.089,.728),Le(i,Oe,s,.453,.076,.034,.156),Le(i,tt,s,.527,.076,.088,.039),Le(i,ze,s,-.32,.076,.093,.067),Nn(i,16760623,[[s-.054,-.043,.085],[s-.064,-.152,.213],[s+.072,-.174,.218],[s+.089,.073,.086]],.027)}i.rotation.y=-.693,i.rotation.z=.19});we(vn,"Arpa de madera","\xBFMe reciben esta arpa peque\xF1a? La hice en el taller de carpinter\xEDa.","Voy a enviar el arpa. P\xF3nganle algo a las esquinas, por favor.",i=>{let e=[[-.668,.884,0],[-.395,.959,0],[.136,.628,0],[.558,.714,0],[.728,.623,0]];Nn(i,Dn,e,.106),mn(i,Dn,[-.668,.873,0],[-.613,-.852,0],.092,.124),mn(i,zs,[.708,.632,0],[-.385,-.882,0],.103,.216),x(i,yt,-.49,-.913,0,.792,.186,.483,.074);let t=new Jn(e.map(n=>Te(...n)));for(let n=0;n<12;n++){let{x:s,y:r}=t.getPointAt(.136+.066*n);mn(i,n%4===0?Fe:n%3===0?Un:os,[s,r-.036,.03],[s,Math.max(-.86,-.342+1.38*s),.03],.011,.011,6),_e(i,ze,s,r,.086,.033,.043,.031,8)}for(let n=0;n<4;n++)Le(i,ze,-.67+.014*n,.742-n*.481,0,.137,.059)});function ar(i,e,t,n,s,r=.278,o=J){let a=$e(i,e,t,n);_e(a,Oe,0,0,.017,s*1.065,.098,s*1.028,32),_e(a,o,0,0,r*.51,s,r,s,32),_e(a,De,0,0,r*.67,s*1.021,r*.282,s*1.021,32),_e(a,J,0,0,r,s*.91,.044,s*.855,32),_n(a,Oe,0,0,r+.018,s*.759,.017),_e(a,1254721,0,0,r+.024,s*.712,.027,s*.69,28),Ve(a,2577527,0,0,r+.041,s*.524),Ve(a,791085,0,0,r+.044,s*.36),Ve(a,Wi,-.248*s,.321*s,r+.048,.188*s,16),Ve(a,At,.348*s,-.24*s,r+.05,.078*s,12)}we(zr,"C\xE1mara de rollo","Me pidieron esta c\xE1mara de rollo para un curso. \xBFLa pueden enviar hoy?","La c\xE1mara an\xE1loga es antigua. \xBFHay c\xF3mo proteger bien el lente?",i=>{x(i,Oe,0,0,0,2.025,1.163,.644,.143),x(i,2434870,0,-.053,0,2.063,.806,.671,.126),x(i,J,-.728,-.082,.244,.429,.743,.366,.138),St(i,At,[[-.358,.5],[-.208,.845],[.273,.845],[.445,.5]],-.246,.511,.042),x(i,J,.021,.864,0,.404,.067,.313,.021),x(i,as,.026,.685,.32,.359,.131,.057,.022);for(let t of[-1,1])Le(i,xe,t*.693,.587,0,.141,.119);Le(i,Fe,-.693,.667,0,.103,.071),ar(i,.096,-.046,.326,.526,.449),_e(i,ze,.796,.21,.332,.067),x(i,xe,0,.03,-.348,1.757,.795,.047,.023),x(i,De,0,.03,-.383,1.661,.692,.041,.02);let e=Ht(i,-.404);x(e,xe,0,.03,.023,.773,.456,.061,.029),Ut(e,tt,"ISO 100",0,.116,.057,.024),he(e,ze,0,-.057,.057,.601,.08),x(e,J,.642,0,.009,.117,.551,.065,.032)});we(zr,"C\xE1mara instant\xE1nea","Esta c\xE1mara imprime la foto al tiro. La quiero mandar para un matrimonio.","Env\xEDo la c\xE1mara rosada con una foto de prueba para que vean c\xF3mo sale.",i=>{x(i,cn,0,.147,0,1.742,1.287,.769,.27),x(i,16039366,0,.167,.269,1.718,1.208,.398,.182),x(i,cn,0,-.495,.163,1.763,.468,1.173,.146),x(i,Vn,0,-.512,.742,1.363,.142,.079,.029),ar(i,.096,.107,.465,.396,.164,et),Ri(i,Fe,-.591,.114,.478,.115);let e=Ht(i,-.385);x(e,Vn,0,.064,0,1.271,.742,.043,.021),x(e,cn,0,.069,.022,1.222,.704,.039,.019),x(e,De,-.481,.33,.051,.204,.084,.027,.012),x(e,J,-.521,.545,0,.287,.134,.056,.027),x(i,et,-.474,.524,.465,.404,.193,.069,.028),x(i,De,.558,.512,.459,.3,.229,.044,.021),x(i,Wi,.568,.528,.481,.191,.125,.018,.008);let t=en(i,-.003,-.529,1.076);t.rotation.x=-1.239,x(t,et,0,0,0,.818,.91,.026,.009),he(t,Dt,0,.035,.017,.713,.672),Ve(t,ze,.121,.167,.021,.103),St(t,li,[[-.351,-.297],[-.351,-.042],[-.176,.141],[.04,-.091],[.169,.018],[.35,-.087],[.35,-.297]],.026)});we(zr,"C\xE1mara deportiva","Mando la c\xE1mara que us\xE9 en la bici. El enganche viene puesto.","Esta camarita graba bajo el agua. \xBFLa despachan con su carcasa?",i=>{x(i,Hn,0,.151,0,1.886,1.214,.715,.175),x(i,De,0,.143,.266,1.849,1.153,.268,.104),x(i,J,.382,.176,.408,.921,.914,.153,.076),ar(i,.382,.178,.49,.389,.158),x(i,J,-.486,.176,.408,.621,.514,.059,.029),he(i,11918547,-.486,.176,.44,.549,.443),Ut(i,De,"4K",-.486,.206,.445,.057),he(i,De,-.481,.047,.447,.317,.035),_e(i,Fe,-.737,.561,.392,.045),Le(i,xe,-.486,.771,0,.176,.091),Le(i,Fe,-.486,.823,0,.108,.028);for(let e of[-1,1])x(i,J,.164*e,-.611,0,.164,.419,.341,.073);an(i,Oe,0,-.729,0,.092,.814),an(i,De,.479,-.729,0,.159,.229),rr(Ht(i,-.375),0,.143,0,1.611,.934,J,!0)});we(zr,"Videoc\xE1mara","\xBFReciben esta filmadora? Dej\xE9 adentro la cinta del paseo de curso.","Estoy devolviendo la videoc\xE1mara que me prestaron para la licenciatura.",i=>{x(i,xe,0,0,0,1.082,1.053,1.683,.254),x(i,De,-.389,-.071,0,.484,.809,1.453,.217),ar(i,.042,.077,.78,.463,.269),x(i,J,.173,.559,-.617,.563,.452,.651,.137),x(i,as,.179,.588,-.958,.438,.28,.102,.05),x(i,Oe,.029,.509,.266,.487,.147,.561,.063),ln(en(i,0,.585,.277),0,0,.008,.333,5,.075),an(i,Fe,-.537,.287,-.524,.082,.066);let e=$e(i,.488,.012,.338);e.rotation.y=-.349,x(e,Oe,.587,0,0,1.214,.791,.12,.059),rr(e,.593,0,.061,1.121,.706,J,!0),Nn(i,J,[[-.541,-.198,.52],[-.814,-.147,.419],[-.891,-.024,-.326],[-.592,.035,-.555]],.06),i.rotation.y=.261});we(zr,"Tr\xEDpode fotogr\xE1fico","Extend\xED y cerr\xE9 las tres patas para probarlas. Ya puedo mandar el tr\xEDpode.","El tr\xEDpode va con la placa para la c\xE1mara. \xBFTienen una caja larga?",i=>{Le(i,xe,0,.124,0,.069,1.324),Le(i,J,0,.463,0,.194,.232),Le(i,De,0,.765,0,.141,.196),x(i,J,0,.883,0,.431,.137,.412,.055),Le(i,Oe,0,.986,0,.048,.113),mn(i,xe,[.112,.674,0],[.58,.294,-.351],.028),mn(i,De,[.44,.411,-.248],[.599,.274,-.366],.062);for(let e=0;e<3;e++){let t=$e(i);t.rotation.y=e*me/3+.51;let n=s=>[0,.461-1.461*s,.108+.748*s];mn(t,J,n(0),n(.542),.074,.051),mn(t,Oe,n(.54),n(.99),.047,.037);for(let s of[.502,.757])mn(t,Fe,n(s-.021),n(s+.023),.059);mn(t,xe,[0,-.491,.041],n(.467),.021),I(t,J,...n(.986),.068,.071,.068)}});we(zr,"Proyector port\xE1til","Voy a enviar este proyector para una noche de pel\xEDculas en la sede.","\xBFLe ponen una capa extra al proyector? El vidrio del frente es delicado.",i=>{x(i,De,0,-.267,0,1.998,.322,1.307,.121),x(i,At,0,.052,0,2.048,.729,1.377,.134),x(i,et,0,.277,0,2.062,.379,1.392,.129),ar(i,.492,.036,.659,.336,.122),ln(i,-.426,.048,.694,.869,7,.072,xe);for(let t=0;t<10;t++)x(i,xe,-1.023,.008,-.431+t*.092,.034,.365,.047,.014);let e=en(i,0,.464,0);for(let t=0;t<4;t++)Ri(e,t===3?Dt:Oe,-.716+.177*t,.304,.004,.059);Ci(e,.478,-.287,.021,.161,xe);for(let t of[-1,1])Le(i,J,t*.702,-.418,.421,.096,.113);Ii(i,-.695,0,-.067,1.009,!0),i.rotation.x=.137});we(cs,"Micr\xF3fono de karaoke","Mando el micr\xF3fono para el karaoke del viernes. La pila ya se la saqu\xE9.","Este micr\xF3fono va de regalo. \xA1Que llegue antes de la fiesta, porfa!",i=>{Le(i,De,0,-.326,0,.131,1.437,.218),Le(i,J,0,-1.028,0,.13,.164,.133),Le(i,Fe,0,-.962,0,.138,.087,.151),Le(i,J,0,.384,0,.227,.152,.277),Le(i,Fe,0,.385,0,.264,.087,.276),I(i,Oe,0,.727,0,.387,.389,.387,22);for(let e=-3;e<=3;e++){let t=e*.084;_n(en(i,0,.727+t,0),e===0?De:xe,0,0,0,Math.sqrt(.148-t*t),e===0?.03:.011)}x(i,J,0,-.117,.188,.199,.391,.089,.043),x(i,Fe,0,-.03,.231,.122,.136,.039,.018),i.rotation.z=-.563});we(cs,"Micr\xF3fono de escritorio","Necesito mandar este micr\xF3fono para grabar un programa de radio.","El micr\xF3fono que usaba para grabar los p\xF3dcast va con la base incluida.",i=>{Le(i,De,0,-.862,0,.593,.137,.532,32),Le(i,Oe,0,-.792,0,.271,.071,.234),Le(i,xe,0,-.599,0,.084,.367),Nn(i,Oe,[[-.556,.369,0],[-.556,-.201,0],[-.402,-.383,0],[.402,-.383,0],[.556,-.201,0],[.556,.369,0]],.061);for(let t of[-1,1])an(i,J,t*.513,.231,0,.107,.293);let e=$e(i,0,.297,0);e.rotation.x=-.221,x(e,2272688,0,.039,0,.919,1.338,.669,.302),x(e,De,0,.204,.181,.768,.907,.349,.157);for(let t=0;t<7;t++)x(e,At,0,-.113+t*.107,.357,.692-.019*(t-3)**2,.05,.043,.021);x(e,At,0,.201,.379,.102,.847,.035,.017),Ci(e,0,-.411,.337,.106,J)});we(cs,"Aud\xEDfonos de estudio","Estos aud\xEDfonos son para mezclar m\xFAsica. \xBFLes cuidan las almohadillas?","Me pidieron los aud\xEDfonos grandes del estudio. Dej\xE9 el cable enrollado.",i=>{_n(i,J,0,.041,0,.827,.114,32,G),_n(i,16744747,0,.043,0,.921,.048,32,G);for(let e of[-1,1]){x(i,xe,e*.829,-.114,0,.164,.494,.302,.079),x(i,Hn,e*.835,-.352,0,.168,.229,.279,.063);let t=$e(i,e*.663,-.526,.026,e*.156);an(t,De,.019*e,0,0,.41,.316),an(t,xe,.188*e,0,0,.331,.159),an(t,Hn,.281*e,0,0,.206,.049),_n(t,J,-.169*e,0,0,.293,.136).rotation.y=G/2,an(t,J,-.193*e,0,0,.208,.051)}i.rotation.y=-.349});we(cs,"Aud\xEDfonos con estuche","Los dos aud\xEDfonos est\xE1n adentro. \xBFSe puede mandar tambi\xE9n el estuche?","Quiero enviar estos aud\xEDfonos chicos. Acabo de limpiarles las gomitas.",i=>{x(i,14209786,0,-.401,0,1.793,.884,.963,.329),x(i,Ln,0,-.004,0,1.748,.222,.959,.11),x(i,Kn,0,-.368,.454,.373,.099,.071,.034);for(let t=0;t<3;t++)_e(i,Vt,-.096+t*.096,-.368,.494,.024,.017);let e=$e(i,0,.016,-.395);e.rotation.x=-.519,x(e,14209786,0,.441,0,1.776,.929,.439,.219);for(let t of[-1,1]){I(e,Ln,t*.377,.511,.116,.361,.311,.127),I(i,Kn,t*.406,.099,0,.357,.079,.337);let n=$e(i,t*.39,.176,.064,.54*t);Le(n,et,0,.094,0,.099,.476,.131),I(n,et,0,.332,0,.212,.243,.202),I(n,xe,-.2*t,.358,0,.122,.147,.135),_e(n,J,.072*t,.384,.184,.051,.03)}});we(cs,"Interfaz de audio","Estoy enviando la interfaz que usaba para grabar guitarra en casa.","Esta cajita roja es para conectar los micr\xF3fonos. \xBFLa pueden despachar?",i=>{x(i,12855622,0,0,0,2.265,.831,1.209,.144),x(i,De,0,0,.603,2.112,.703,.113,.054);for(let e=0;e<2;e++){let t=-.783+.473*e;_e(i,J,t,0,.671,.182,.051),_n(i,Oe,t,0,.699,.136,.018,18);for(let n=0;n<3;n++)Ve(i,xe,t+.071*P(n*me/3),.072*q(n*me/3),.698,.023,10);Ci(i,t+.214,.18,.676,.063,xe)}Ci(i,.39,.016,.694,.233,Oe);for(let e=0;e<4;e++)x(i,e<3?Vt:ze,.037,-.143+e*.091,.663,.063,.048,.018);Ci(i,.832,.103,.683,.096,xe),_e(i,Oe,.836,-.145,.689,.072,.037),Ve(i,J,.836,-.145,.713,.043),Ea(en(i,0,.419,0),0,0,0,.552,et,cn),Ii(i,-.605,0,0,1.732)});we(_i,"Radiodespertador","Este reloj me despertaba con la radio. Dej\xE9 la alarma apagada para el viaje.","Arregl\xE9 el despertador que ten\xEDa en el velador. Ya lo puedo devolver.",i=>{x(i,3489883,0,0,0,2.071,.864,1.011,.183),x(i,Oe,0,.018,.451,1.96,.769,.194,.095),x(i,J,0,.018,.527,1.883,.681,.139,.067),Ut(i,16732229,"07:30",-.104,.013,.602,.076),Ve(i,Vt,.727,.177,.602,.046);for(let e=0;e<3;e++)he(i,Oe,.728,-.012-.078*e,.602,.131,.024);x(i,Fe,0,.447,.199,.854,.127,.287,.059);for(let e=0;e<4;e++)x(i,xe,-.262+e*.174,.441,-.131,.13,.084,.167,.032);for(let e of[-1,1])ln(en(i,e*.691,.433,0),0,0,.001,.217,9,.062);for(let e of[-1,1])Le(i,J,.697*e,-.432,.336,.071,.067);cr(i,-.506,0,.947,.429,De),ei(i,-.506,.663,0,.291)});we(_i,"Televisor de tubo","Esta tele es de las pesadas. \xBFMe ayudan a ponerla en una caja firme?","El televisor va con las antenas puestas. \xBFLas pueden proteger?",i=>{x(i,yt,0,0,0,2.088,1.343,1.279,.167),x(i,11624763,0,.007,.418,2.103,1.357,.651,.128),x(i,J,-.208,0,.739,1.486,1.124,.172,.081),x(i,11847875,-.208,0,.784,1.365,1.024,.224,.111);let e=[tt,ze,Dt,6400579,cn,Fe,Un];for(let t=0;t<7;t++)he(i,e[t],-.723+.172*t,.072,.901,.172,.721);he(i,De,-.207,-.348,.902,1.201,.129);for(let t of[-1,1])Ci(i,.751,.261+t*.163,.759,.114,tt);ln(i,.749,-.309,.747,.313,6,.062);for(let t of[-1,1])x(i,yt,t*.668,-.716,.201,.239,.179,.703,.047),mn(i,Oe,[0,.674,0],[.643*t,1.272,0],.023,.017),I(i,J,t*.643,1.272,0,.043);I(i,J,0,.688,0,.197,.102,.163),Ii(i,-.641,0,-.289,1.428,!0),Pi(i,-.641,.826,.467)});we(_i,"Computador con disquetera","Mando el computador que us\xE1bamos en el colegio. Lee disquetes todav\xEDa.","\xBFSe podr\xE1 enviar este computador antiguo con su teclado en la misma caja?",i=>{x(i,14931896,0,.029,-.204,1.546,1.599,1.391,.166),x(i,10524029,0,.202,.474,1.291,1.017,.105,.049),x(i,J,0,.204,.488,1.194,.918,.196,.094),x(i,1194817,0,.214,.531,1.093,.841,.184,.091),Ut(i,Vt,"HOLA",-.134,.319,.627,.051),he(i,Vt,-.369,.086,.628,.129,.031),x(i,xe,.192,-.524,.496,.783,.083,.027,.013),x(i,J,.186,-.521,.512,.73,.039,.019),_e(i,Vt,-.546,-.516,.493,.047,.018);for(let t=0;t<9;t++)x(i,xe,-.773,-.354,-.611+t*.079,.024,.427,.029);x(i,10261117,0,-.806,-.188,1.438,.157,1.24,.049),Ii(i,-.901,0,-.435,1.151,!0),ei(i,-.904,0,.176,.679),ln(Ht(i,-.901),0,.471,0,1.119,4,.077,xe);let e=en(i,0,-.752,.813);e.rotation.x+=.151,x(e,15852997,0,0,0,1.674,.577,.154,.059);for(let t=0;t<4;t++)for(let n=0;n<13;n++){if(t===0&&n>3&&n<9)continue;let s=!t&&n===3;_o(e,(t+n)%7===0?Oe:12893608,-.69+(n+(s?2.5:0))*.115,-.161+t*.109,.105,s?.66:.096,.086,.071)}i.rotation.x=.116});function zd(i,e,t,n,s,r){let o=$e(i,e,t,n);o.scale.set(s,r,1),he(o,4210366,0,0,0,1,1),Ve(o,cn,.213,.092,.004,.211),St(o,7037938,[[-.5,-.5],[-.5,.356],[-.046,-.014],[.197,-.193],[.5,.075],[.5,-.5]],.008),St(o,8637439,[[-.5,-.5],[-.5,.092],[-.287,-.144],[.132,-.327],[.5,-.089],[.5,-.5]],.013);for(let a=0;a<4;a++)he(o,[ze,Vt,Hn,Ln][a],-.421,.408-.134*a,.017,.064,.073);he(o,J,0,-.447,.019,1,.104);for(let a=0;a<6;a++)he(o,[tt,Un,Vt,cn,Ln,Fe][a],-.147+.058*a,-.447,.022,.032,.043)}we(_i,"Notebook","Voy a mandar el notebook al servicio t\xE9cnico. \xBFLe ponen protecci\xF3n extra?","Este notebook ya est\xE1 formateado. Lo vend\xED y qued\xE9 de despacharlo hoy.",i=>{let e=en(i,0,-.473,.113);x(e,Oe,0,0,0,2.213,1.431,.145,.062),x(e,xe,0,.177,.077,1.98,.796,.044,.021);for(let n=0;n<5;n++)for(let s=0;s<14;s++){if(!n&&s>3&&s<10)continue;let r=!n&&s===3;_o(e,J,(-6.5+s+(r?3:0))*.134,.445-.134*(4-n),.102,r?.924:.119,.109,.041),r||he(e,xe,(-6.5+s)*.134,.445-.134*(4-n),.127,.032,.015)}x(e,xe,0,-.456,.069,.665,.364,.017,.008),x(e,9544892,0,-.456,.079,.643,.341,.023,.011);let t=$e(i,0,-.453,-.511);t.rotation.x=-.215,x(t,Oe,0,.672,0,2.207,1.383,.105,.049),x(t,J,0,.682,.051,2.16,1.301,.041,.02),zd(t,0,.692,.076,2.029,1.149),Qn(Ht(t,-.053),At,0,.715,.006,.193,6),Ve(t,xe,0,1.302,.076,.022),i.rotation.x=.174});we(_i,"Mouse inal\xE1mbrico","Este mouse va con el receptor guardado en la tapa de abajo.","Quiero enviar el mouse. Es el que tiene la ruedita de color turquesa.",i=>{let e=$e(i);e.rotation.x=.629,ee(e,J,[[-.341,.021,.044],[-.28,.598,.932],[-.094,.624,1.022],[.167,.567,.831,.118],[.353,.431,.55,.327],[.432,.021,.043,.369]],28,3,.733);let n=ee(e,At,[[-.13,.617,.994,0],[-.061,.638,1.027,.004],[.198,.557,.832,.133],[.383,.443,.551,.33],[.463,.016,.037,.382]],28,3,.741);n.position.y=.015,Nn(e,xe,[[0,-.053,-1.028],[0,.083,-.922],[0,.219,-.689],[0,.326,-.414],[0,.397,-.103],[0,.412,.071]],.016),an(e,xe,0,.333,-.419,.181,.197),an(e,Dt,0,.339,-.419,.187,.141);for(let s=0;s<6;s++)x(e,De,0,.34+.18*q((s-2)*.439),-.419+.18*P((s-2)*.439),.142,.02,.022);for(let s of[-1,1])I(e,xe,s*.61,.002,.188,.038,.083,.266);I(e,Dt,0,.46,.441,.073,.022,.118),i.rotation.y=.441});we(_i,"Teclado mec\xE1nico","Va el teclado mec\xE1nico con las teclas de colores. \xBFLo envolvemos?","Estoy mandando un teclado que arm\xE9 pieza por pieza. Suena harto al escribir.",i=>{x(i,4735853,0,0,0,2.46,1.014,.252,.103),x(i,2367549,0,0,.115,2.364,.891,.075,.035);for(let e=0;e<5;e++)for(let t=0;t<14;t++){if(e===0&&t>3&&t<10)continue;let n=e===0&&t===3,s=t===0&&e===4?Fe:n?Vt:t>11||t<2?Ln:et,r=(t-6.5+(n?3:0))*.164;_o(i,s,r,(e-2)*.163,.181,n?1.125:.148,.146,.133),n||he(i,Kn,r-.024,(e-2)*.163+.017,.249,.037,.016)}Pi(i,-.126,1.038,.339),ei(i,-.126,0,0,.637),i.rotation.x=-.384});we(_i,"Tel\xE9fono de disco","Mando este tel\xE9fono de disco. La campanilla todav\xEDa suena fuerte.","Restaur\xE9 este tel\xE9fono rojo. \xBFMe lo despachan con el auricular bien sujeto?",i=>{x(i,Vn,0,-.388,0,1.772,.289,1.518,.133),ee(i,Fe,[[-.383,.884,.736],[-.205,.851,.708],[.187,.736,.583,-.108],[.336,.621,.357,-.293],[.352,.031,.024,-.293]],28,3,.365);let e=en(i,0,.187,.247);e.rotation.x+=.492,_e(e,Vn,0,0,.029,.593,.117,.544,36),_e(e,tt,0,0,.087,.491,.089,.473,36),_e(e,Fe,0,0,.129,.267,.059),Ve(e,tt,0,0,.161,.179);for(let n=0;n<10;n++){let s=.166+n*.534;_e(e,Vn,.375*q(s),.375*P(s),.134,.074,.018,.071,12)}x(e,Oe,.367,-.232,.157,.221,.068,.047,.017),Nn(i,Fe,[[-.801,.457,-.335],[-.625,.669,-.335],[0,.717,-.335],[.625,.669,-.335],[.801,.457,-.335]],.132);for(let n of[-1,1])Le(i,Fe,n*.783,.49,-.337,.248,.293,.167),Le(i,Vn,n*.783,.334,-.337,.247,.073,.255),x(i,Fe,n*.534,.413,-.33,.142,.259,.34,.07);let t=[];for(let n=0;n<=64;n++)t.push([-1.011-.129*P(n*.049),.491-.917*n/64+.058*P(n*G/4),-.336+.084*q(n*G/4)]);t.push([-.91,-.388,-.361],[-.784,-.306,-.398]),ce(i,De,t,.021,6,1),i.rotation.x=.13});we(_i,"Celular","Le puse una l\xE1mina nueva al celular antes de mandarlo. \xBFEst\xE1 bien as\xED?","Ya saqu\xE9 el chip y borr\xE9 mis cosas. Voy a enviar el tel\xE9fono que vend\xED.",i=>{x(i,Kn,0,0,0,1.106,2.124,.182,.089),x(i,J,0,0,.047,1.073,2.079,.122,.06),he(i,4151766,0,0,.109,.969,1.939),Ve(i,cn,.051,.426,.114,.404),St(i,7754949,[[-.482,-.969],[-.482,.551],[-.036,.127],[.484,.309],[.484,-.969]],.118),St(i,3321013,[[-.482,-.969],[-.482,-.253],[.18,.047],[.484,-.081],[.484,-.969]],.121),Ut(i,et,"12:42",0,.611,.124,.036);for(let t=0;t<8;t++){let n=-.337+.224*(t%4),s=-.458-.24*Math.floor(t/4);x(i,[Fe,Vt,Kn,ze,Un,li,Hn,cn][t],n,s,.132,.16,.16,.031,.015),t%2?Qn(i,et,n,s,.152,.057,4):Ve(i,et,n,s,.151,.039)}x(i,J,0,.921,.114,.284,.063,.026,.013),x(i,et,0,-.919,.122,.393,.029,.018,.008),x(i,Ln,-.559,.339,0,.032,.382,.075,.016);let e=$e(i,.235,.724,-.09);e.rotation.y=G,x(e,Ln,0,0,.031,.477,.495,.108,.053),ar(e,-.091,.114,.088,.102,.047),ar(e,.092,-.113,.088,.102,.047),_e(e,tt,.103,.102,.098,.061,.03)});we(_i,"Impresora a color","La impresora va vac\xEDa. Guard\xE9 los cartuchos de tinta por separado.","\xBFPueden enviar esta impresora sin inclinarla? Plegu\xE9 la bandeja de atr\xE1s.",i=>{x(i,De,0,.005,0,2.108,.949,1.433,.138),x(i,At,0,.244,0,2.138,.543,1.491,.098),x(i,et,0,.524,-.047,2.029,.124,1.309,.054),x(i,J,0,-.205,.694,1.596,.334,.174,.065),x(i,xe,0,-.352,.953,1.518,.111,.791,.048);let e=en(i,0,-.247,1.055);x(e,et,0,0,0,1.127,.918,.019,.009),he(e,sr,-.193,-.094,.016,.539,.366),Ve(e,ze,-.184,-.068,.021,.152);for(let n=0;n<4;n++)he(e,xe,.294,-.244+n*.096,.017,.313,.037);x(i,J,-.413,.237,.751,.648,.331,.072,.036),he(i,Un,-.414,.239,.793,.534,.231);for(let n=0;n<4;n++)he(i,[Vt,cn,ze,et][n],-.566+.106*n,.236,.798,.062,.134-.019*n);for(let n=0;n<3;n++)Ri(i,[Fe,Oe,Dt][n],.284+n*.193,.242,.751,.069);let t=Ht(i,-.718);x(t,xe,0,-.248,.009,1.443,.293,.062,.03),x(t,J,0,-.276,.041,.531,.06,.026,.012),ln(Ht(i,-.746),0,.19,.002,1.349,4,.051,xe),i.rotation.x=.209});we(_i,"Router wifi","Me cambi\xE9 de casa y tengo que devolver este router. \xBFMe lo env\xEDan?","El router va con las tres antenas. Le pegu\xE9 una etiqueta al cable de red.",i=>{x(i,xe,0,-.379,0,2.097,.409,1.443,.128),x(i,J,0,-.374,0,2.127,.243,1.484,.092),x(i,15395317,0,-.184,0,2.124,.294,1.472,.11);for(let n=0;n<7;n++)_e(i,n===5?ze:Vt,-.687+n*.189,-.387,.746,.039,.018,.037,10);for(let n of[-1,0,1]){let s=$e(i,n*.828,-.291,-.68,-.179*n);Le(s,xe,0,.03,0,.104,.267),x(s,At,0,.686,0,.151,1.244,.137,.061),x(s,Dt,0,1.134,.071,.068,.136,.024,.01)}let e=en(i,0,-.028,0);for(let n=0;n<3;n++)_n(e,Un,0,-.289,.001,.182+n*.161,.03,16,G/2).rotation.z=G/4;_e(e,Un,0,-.292,0,.061,.027);for(let n of[-1,1])ln(e,.748*n,0,0,.284,11,.069,Oe);let t=Ht(i,-.743);for(let n=0;n<5;n++){let s=(n-2)*.263;x(t,n===4?Un:ze,s,-.389,.013,.211,.119,.066,.016),x(t,J,s,-.389,.044,.18,.085,.021)}i.rotation.x=.348});we(_i,"Aspiradora robot","Limpi\xE9 el dep\xF3sito de la aspiradora robot. \xBFSe puede mandar as\xED?","Esta aspiradora redondita va al servicio t\xE9cnico. Se queda dando vueltas.",i=>{Le(i,De,0,0,0,.971,.446,.994,44),Le(i,J,0,.024,0,1.014,.193,1.015,44),Le(i,At,0,.225,0,1.027,.176,1.016,44),Le(i,et,0,.309,0,.952,.053,.947,44),Le(i,xe,0,.389,-.314,.326,.177,.298,28),Le(i,Fe,0,.492,-.314,.314,.107,.307,28),Le(i,J,0,.553,-.314,.216,.044,.204,24);let e=en(i,0,.348,.391);x(e,xe,0,0,0,.549,.244,.057,.026);for(let n=0;n<3;n++)_e(e,n===1?Vt:et,-.153+n*.156,0,.039,.059,.034);x(i,xe,0,.039,.997,.513,.174,.071,.034),_e(i,J,0,.028,1.045,.067,.024);for(let n of[-1,1]){Le(i,xe,n*.59,-.241,.496,.144,.111);for(let s=0;s<3;s++)mn(i,Dt,[n*.591,-.282,.496],[n*(.591+.531*P(s*1.294)),-.292,.496+.534*q(s*1.294)],.041)}let t=en(i,0,-.227,0);for(let n of[-1,1])x(t,xe,n*.691,0,0,.203,.536,.139,.067);x(t,De,0,.064,0,.773,.482,.08,.036),an(t,Dt,0,.092,-.034,.105,.686),i.rotation.x=.454});we(_i,"Ventilador de escritorio","Se viene el calor y quiero mandar este ventilador chico por encomienda.","\xBFMe embalan este ventilador de mesa? Tiene una rejilla bien fina.",i=>{Le(i,li,0,-.942,0,.632,.131,.57,32),Le(i,Dt,0,-.882,0,.579,.097,.514,32),x(i,Dt,0,-.533,-.141,.211,.757,.218,.092);let e=$e(i,0,.198,0);e.rotation.x=-.168,_e(e,li,0,0,-.311,.311,.502,.366);let t=Ht(e,-.564);ln(t,0,0,0,.393,5,.073,De),_n(e,Dt,0,0,0,.812,.074,40),_n(e,Oe,0,0,.187,.697,.018,36),_n(e,Oe,0,0,.215,.437,.019,32);for(let n=0;n<4;n++){let s=$e(e,0,0,0,n*G/2);or(s,Vt,[[-.043,.069],[-.147,.317],[-.246,.544],[-.182,.679],[.104,.693],[.259,.587],[.169,.188],[.03,.074]],-.052,.079,.013)}for(let n=0;n<16;n++){let s=$e(e,0,0,0,n*G/8);Nn(s,At,[[.066,0,.251],[.664,0,.195],[.785,0,.126],[.813,0,.001]],.015)}_e(e,li,0,0,.139,.171,.264),_e(e,Dt,0,0,.275,.126,.048);for(let n=0;n<3;n++)Le(i,n===2?Fe:tt,-.133+n*.131,-.814,.282,.05,.082)});var Ra=[],Wl=[];function Ce(i,e,t,n,s){Ra.push({nombre:e,categoria:i,frases:[t,n]}),Wl.push(s)}function ql(i){let e=be(null,Ra[i].nombre);return Wl[i](e),e}var ht="#fff1cd",Br="#fffcf4",Be="#ffbd38",jt="#a5bec5",Tt="#34475a",Fn="#22795b",ur="#80b742",rt="#203950",Nt="#107780",yn="#df4639",Mt="#e79a53",xt="#a15b32",wt="#623930",lr="#2963ac",Xl="#fb817e",Ye=[-1,1];function nn(i,e){for(let t=0;t<i;t++){let n=me*t/i;e(P(n),q(n),n,t)}}function Ie(i,e,t,n,s=0,r=0,o=0){let a=be(i,"Detalle",e,t,n);return a.rotation.set(o,r,s,"YXZ"),a}function ge(i,e,t,n,s,r,o,a=r,c=24){return Pe(i,new mi(a,r,o,c),e,t,n,s)}function it(i,e,t,n,s,r,o=.05,a=24){let c=ge(i,e,t,n,s,r,o,r,a);return c.rotation.x=G/2,c}function Ne(i,e,t,n,s=.025,r=24){let o=je(i,e,0,t,0,n,s,r);return o.rotation.x=G/2,o}function Me(i,e,t,n,s,r,o=r,a=r,c=9){return I(i,e,t,n,s,r,o,a,c)}function Et(i,e,t,n,s,r=s,o=10){let a=Te(...t),c=Te(...n),l=a.clone().lerp(c,.5),u=ge(i,e,l.x,l.y,l.z,s,a.distanceTo(c),r,o);return u.quaternion.setFromUnitVectors(Te(0,1,0),c.sub(a).normalize()),u}function un(i,e,t,n,s,r,o=.035){let a=new It(r.map(([c,l])=>new ye(c,l)));return Pe(i,new ns(a,{depth:o,bevelEnabled:!1}),e,t,n,s)}function ls(i,e,t,n,s,r,o=Be,a=6){nn(a,(c,l,u)=>Me(i,r,e+s*.59*c,t+s*.59*l,n,.28*s,.48*s,.13*s,8).rotation.z=-u),Me(i,o,e,t,n+s*.1,.35*s,.35*s,.19*s)}function Od(i,e,t,n,s=ht){ge(i,e,0,n/2,0,t*.74,n,t),ge(i,s,0,n*.9,0,t*1.05,.2*n,1.07*t),Ne(i,e,n,t*1.02,.05*t),ge(i,wt,0,n*1.012,0,.965*t,.028*n)}var Li="Jard\xEDn y plantas";Ce(Li,"Macetero con margaritas","Quiero mandar estas margaritas. Reci\xE9n abrieron las tres.","\xBFPodr\xEDan llevar el macetero derechito? La tierra est\xE1 suelta.",i=>Rl(i));Ce(Li,"Cactus en flor","\xA1Justo ahora que lo voy a mandar se llen\xF3 de flores!","Le puse cart\xF3n alrededor para que las espinas no rompan la caja.",i=>{Od(i,Nt,.58,.77,"#6ed3c2"),Ne(i,Be,.53,.545,.023);for(let[e,t,n,s,r,o]of[[0,1.2,0,.37,.6,.08],[-.43,1.64,.03,.25,.42,.5],[.42,1.47,.02,.26,.39,-.65],[.09,2,-.03,.23,.38,-.3]]){let a=Ie(i,e,t,n,o);Me(a,s>.3?"#308960":"#56ae68",0,0,0,s,r,s*.61,14);for(let c of Ye)for(let l=-1;l<=1;l++)for(let u of Ye)it(a,"#ffe89b",u*s*.41,l*r*.55,c*s*(l?.442:.558),.027,.036,7);if(t>1.6)for(let c of[-1,0,1])Me(a,c?"#e43e6d":"#ff8881",c*.067,r+.045,.015,.064,.12,.07).rotation.z=-c*.57}});Ce(Li,"Suculenta en maceta geom\xE9trica","Esta suculenta va en la maceta que pint\xE9 el domingo.","\xBFMe ayudan a proteger las hojas? Se sueltan con cualquier top\xF3n.",i=>{ge(i,"#ed8373",0,.32,0,.43,.64,.79,8),ge(i,"#ffd0a0",0,.72,0,.79,.16,.71,8),ge(i,wt,0,.804,0,.66,.018,.66,8);for(let e=0;e<3;e++)nn(9-2*e,(t,n,s,r)=>{let o=Ie(i,0,.78+r*.004,0,0,s+.45*e),a=.99-.32*e,c=.29+.25*e;Qe(o,["#2c8983","#57b69a","#97ce86"][e],[[0,0,0,.035],[0,c*.5,a*.56,.275-.057*e,.1],[0,c*.8,a*.85,.18-.04*e,.09],[0,c,a,.002]],[0,1,0],8,2)})});Ce(Li,"Bons\xE1i de pino","Llevo a\xF1os d\xE1ndole forma a este pino. Va por encomienda.","Ojo con la ramita de la derecha, le cost\xF3 harto crecer.",i=>{for(let e of Ye)for(let t of Ye)x(i,rt,e*.51,.06,t*.27,.22,.12,.17,.03);ee(i,"#386386",[[.09,0],[.09,.64,.36],[.15,.73,.4],[.43,.88,.5],[.47,.85,.49],[.47,0]],24,1,.44),x(i,"#7096b5",0,.46,0,1.81,.1,1.04,.05),x(i,wt,0,.52,0,1.68,.079,.94,.04),Qe(i,"#82503b",[[-.2,.47,0,.23],[-.1,.82,.01,.13],[.25,1.18,0,.11],[.13,1.51,.04,.08],[-.18,1.83,0,.04]]);for(let[e,t,n,s]of[[-.62,1.21,0,.42],[.7,1.57,-.07,.39],[.03,1.94,0,.54],[.34,1.18,.24,.28]]){ce(i,xt,[[.14,t-.35,0],[e*.85,t-.17,n],[e,t,n]],.056,7);for(let r of[-1,0,1])Me(i,r===0?"#539640":"#31794c",e+r*s*.52,t+(r?0:s*.18),n+r*.09,s*.72,s*.45,s*.77,11)}Me(i,ur,.42,.56,.14,.28,.09,.2),Me(i,jt,-.55,.59,.21,.14,.1,.084)});Ce(Li,"Girasol en tarro","\xBFMe consiguen una caja alta para este girasol?","Va con el tarro amarillo. Le hice hoyitos abajo para que drene.",i=>{ge(i,Be,0,.4,0,.43,.8,.53);for(let t of[.04,.17,.64,.77])Ne(i,"#df7a21",t,.43+t*.125,.024);ge(i,wt,0,.804,0,.49,.02),ce(i,Fn,[[0,.8,0],[-.04,1.4,0],[.08,1.9,.03]],.052);for(let t of Ye){let n=1.19-t*.14;Qe(i,ur,[[0,n,0,.03],[t*.4,n+.2,0,.23,.096],[t*.74,n+.13,0,.002]],[0,1,0])}let e=Ie(i,.085,2,.065,0,.08,-.18);nn(15,(t,n,s,r)=>Me(e,r%2?"#ffc719":"#ffa61a",.49*t,.49*n,0,.101,.28,.064,8).rotation.z=-s),Me(e,wt,0,0,0,.36,.36,.168,18),nn(12,(t,n)=>Me(e,xt,.265*t,.265*n,.102,.038,.038,.03,6))});Ce(Li,"Jardinera de hierbas","En esta jardinera van mis matitas de albahaca y menta.","Les puse un letrerito para que sepan cu\xE1l es la menta.",i=>{x(i,xt,0,.35,0,2.19,.64,.88,.05),x(i,wt,0,.678,0,2.06,.05,.76,.02);for(let t of Ye){for(let n of[.2,.52])x(i,Mt,0,n,t*.456,2.22,.302,.067,.025);for(let n of[-.93,.93]){x(i,"#f9c179",n,.35,t*.49,.17,.67,.082,.018);for(let s of[.15,.55])it(i,wt,n,s,t*.53,.034,.036,8)}}for(let t=0;t<6;t++){let n=-.825+t*.33,s=(t%2-.5)*.31,r=1.25+.2*P(t*4);Et(i,Fn,[n,.65,s],[n,r,s],.026);for(let o=0;o<5;o++){let a=Ie(i,n,r-.44+.104*o,s,0,o*2.4+t);Me(a,[Fn,ur,"#42a950"][o%3],0,.1,.134,.117,.056,.22,8).rotation.x=-.6}}let e=Ie(i,.8,.69,.27,-.15);x(e,Mt,0,.21,0,.066,.59,.03),x(e,ht,0,.54,0,.47,.23,.049,.024);for(let t of Ye)Me(e,Fn,t*.055,.54,.026,.04,.09,.018).rotation.z=-t*.88});Ce(Li,"Regadera","Vengo a enviar esta regadera para el huerto.","La vaci\xE9 bien antes de traerla. \xBFLe pueden cubrir el pico?",i=>{let e="#31ada0";ge(i,e,0,.56,0,.64,1.12,.56),Ne(i,Nt,.055,.65,.044),Ne(i,Nt,1.12,.553,.041),ge(i,"#165460",0,1.126,0,.51,.026),ce(i,e,[[-.46,.96,0],[-1.03,.99,0],[-1.12,.54,0],[-.94,.24,0],[-.5,.24,0]],.078,10,4),ce(i,Nt,[[-.46,1.06,0],[-.38,1.53,0],[.25,1.63,0],[.41,1.06,0]],.067,10,4),Et(i,e,[.39,.24,0],[1.44,1.29,0],.197,.072,18),Et(i,Be,[1.34,1.19,0],[1.53,1.38,0],.073,.26,18),Et(i,ht,[1.53,1.38,0],[1.58,1.43,0],.26,.26,18),nn(9,(t,n)=>Me(i,wt,1.58+t*.12,1.43-t*.12,n*.17,.027,.027,.027,6)),ls(i,0,.6,.599,.27,ht)});Ce(Li,"Rociador para plantas","\xBFLe envuelven la boquilla al rociador para que no se vaya a quebrar?","Le cambi\xE9 la gomita al rociador y qued\xF3 como nuevo.",i=>{ee(i,"#87d7dc",[[0,0],[0,.48],[.08,.55],[.64,.53],[.94,.44],[1.19,.21],[1.57,.205],[1.58,0]],24,2,.75);for(let e of[1.24,1.35])Ne(i,"#42a6af",e,.212,.024);ge(i,Nt,0,1.57,0,.264,.23),x(i,"#fef9e9",.13,1.82,0,1,.34,.44,.09),x(i,Be,.657,1.84,0,.21,.239,.341,.045),x(i,rt,.762,1.84,0,.075,.16,.22,.035),Qe(i,Nt,[[.29,1.74,0,.08],[.35,1.52,0,.076],[.51,1.31,0,.05],[.56,1.28,0,.01]]),un(i,Nt,0,.48,.495,[[0,.35],[.19,.058],[.205,-.074],[.14,-.17],[0,-.22],[-.137,-.17],[-.205,-.074],[-.19,.058]],.085),Me(i,ht,-.082,.446,.585,.04,.071,.02)});Ce(Li,"Casita para p\xE1jaros","Hice esta casita para colgarla en un patio. \xBFMe la reciben?","Cuiden el palito de la entrada, ah\xED se paran los chincoles.",i=>{un(i,"#f5b34b",0,0,-.51,[[-.66,0],[.66,0],[.66,1.1],[0,1.73],[-.66,1.1]],1.02);for(let e of[-.46,-.23,0,.23,.46])x(i,"#dc913f",e,.492,.518,.015,.984,.014);x(i,xt,0,.04,0,1.49,.13,1.18,.042);for(let e of Ye)x(i,"#bc4735",e*.397,1.46,0,1.23,.156,1.32,.038).rotation.z=-e*.744;it(i,wt,0,.84,.534,.319),it(i,"#252135",0,.84,.564,.271),je(i,ht,0,.84,.593,.285,.046),it(i,xt,0,.359,.738,.068,.46),it(i,Mt,0,.359,.982,.068),je(i,Tt,0,1.916,0,.118,.03,14)});Ce(Li,"Carretilla de jard\xEDn","\xBFCabe esta carretilla chica en la encomienda?","Le ajust\xE9 la rueda antes de traerla. As\xED viaja en una pieza.",i=>{for(let t of Ye)Et(i,Mt,[-1.19,.38,t*.18],[1.56,1.08,t*.52],.069),Et(i,Fn,[1.16,.98,t*.47],[1.58,1.09,t*.522],.096),ce(i,Tt,[[.02,.69,t*.36],[.08,.08,t*.36],[.58,.08,t*.36],[.53,.81,t*.36]],.057);it(i,Tt,-1.04,.39,0,.389,.25),je(i,rt,-1.04,.39,0,.283,.121),it(i,jt,-1.04,.39,0,.214,.3),it(i,yn,-1.04,.39,0,.113,.39),it(i,jt,-1.04,.39,0,.052,.6);let e=Ie(i,-.26,.77,0,.11);ee(e,yn,[[0,0],[0,.62,.42],[.17,.8,.48],[.68,1.1,.61],[.68,1,.53],[.11,.56,.36],[.11,0]],24,1,.49),ee(e,"#ff8453",[[.65,1.1,.61],[.66,1.15,.64],[.74,1.15,.64],[.74,.99,.52],[.65,.985,.52]],24,1,.49)});Ce(Li,"Helecho colgante","Necesito que este helecho llegue con sus cordeles.","Le dej\xE9 el gancho puesto para que puedan colgarlo al tiro.",i=>{ee(i,"#f6c68d",[[0,0],[.01,.19],[.18,.45],[.52,.61],[.61,.61],[.61,0]],24),Ne(i,"#aa6237",.48,.605,.026),Ne(i,ht,.58,.615,.048),ge(i,wt,0,.615,0,.57,.028);for(let e=0;e<11;e++){let t=.84+.15*P(e*3.21),n=.21+.49*q(e*2.37),s=Ie(i,0,.61,0,0,e*2.4);Qe(s,[Fn,"#4f9f48","#78c757"][e%3],[[0,0,.12,.025],[0,.42,.44,.138,.037],[0,.26+n*.6,t*.9,.138,.032],[0,n-.15,t,.013]],[0,1,0],7,3)}nn(3,(e,t)=>ce(i,xt,[[.07*e,.025,.07*t],[.367*e,.088,.367*t],[.566*e,.291,.566*t],[.66*e,.533,.66*t],[.635*e,.65,.635*t],[.074*e,1.92,.074*t],[0,2,0]],.029,6,1)),Me(i,xt,0,1.99,0,.096),je(i,Be,0,2.179,0,.131,.034,14)});var Ui="Despensa";function bo(i,e,t,n,s,r=Fn){for(let o of Ye)Me(i,o>0?r:ur,e+.48*o*s,t,n,.334*s,.72*s,.113*s).rotation.z=-o*1.01}function tn(i,e,t,n,s,r,o){return x(i,e,t,n,s,r,o,.018)}function Pa(i,e,t,n,s,r){it(i,ht,t,n,s,r,.092),je(i,e,t,n,s+.046,r*.905,.018,24)}function sc(i,e,t,n,s,r,o=0){ge(i,e,0,n,0,t,s),Ne(i,e,n+s*.43,t*.97,.039*t),Ne(i,r,n+s*.5,t*.81,.027*t),o&&nn(o,(a,c,l)=>x(i,r,t*a,n,t*c,.025,s*.7,.016).rotation.y=l)}function Bd(i,e,t,n,s){let r=Ie(i,e,t,n,-.21);r.scale.setScalar(s),ee(r,yn,[[-.24,0],[-.15,.109,.035],[.052,.183,.054],[.148,.11,.037],[.135,0]],16);for(let o of[-1,0,1]){Me(r,Fn,.068*o,.136,.033,.038,.095,.022).rotation.z=-o*1.2;for(let a of[0,1])Me(r,ht,o*(a?.062:.095),.037-a*.099,.053-.008*Math.abs(o),.014,.023,.008,6)}}Ce(Ui,"Mermelada de frutilla","Esta mermelada la hice con frutillas de la feria.","Le at\xE9 un pa\xF1ito a la tapa. \xBFMe mandan el frasco as\xED?",i=>{ee(i,"#bb223e",[[0,0],[0,.584],[.027,.637],[.106,.678],[1.03,.678],[1.12,.641],[1.207,.55],[1.4,.55],[1.4,0]],32,1),Ne(i,"#8b1d3c",.081,.649,.035,32),ge(i,"#ff9774",0,.598,0,.688,.572,.688,32),Pa(i,yn,0,.606,.669,.409),Bd(i,0,.599,.724,1.38),ee(i,"#ffdbb0",[[1.127,.75],[1.246,.614],[1.316,.631],[1.482,.672],[1.526,.61],[1.526,0]],56,1,1,(e,t,n,s,r)=>{let o=r<.16?.071*q(s*14):0;return[e*(1+o),t+.51*o,n*(1+o)]}),Ne(i,yn,1.27,.628,.034);for(let e of Ye){let t=je(i,yn,e*.103,1.31,.686,.088,.024,13);t.scale.set(1.39,.62,1),t.rotation.z=.45*e,ce(i,yn,[[0,1.27,.7],[.092*e,1.164,.791],[e*.124,1.047,.82]],.022)}});Ce(Ui,"Mermelada de mora","Junt\xE9 las moras a mano y al fin pude mandar este frasquito.","Va mermelada de mora. Dej\xE9 la receta pegada en la parte de atr\xE1s.",i=>{let e="#542650",t="#e7ae49",n=Ie(i,0,0,0,0,G/8);ee(n,e,[[0,0],[0,.477],[.098,.603],[1.29,.603],[1.41,.454],[1.57,.454],[1.57,0]],8,1),sc(i,t,.515,1.58,.22,ht,19),Ne(i,"#814480",1.429,.456,.038),x(i,"#bc779d",0,.72,.55,.47,.83,.043,.02),x(i,ht,0,.72,.579,.407,.77,.021);for(let s of[.414,1.021])tn(i,t,0,s,.593,.31,.02);for(let s=0;s<3;s++)for(let r=0;r<3-s;r++)Me(i,["#623775","#452449","#804080"][(r+2*s)%3],(r-(2-s)/2)*.095,.766-s*.085,.606,.066,.068,.045);bo(i,0,.862,.611,.128),x(i,ht,0,.707,-.562,.38,.62,.04);for(let s=0;s<5;s++)tn(i,xt,0,.889-s*.071,-.588,.26-.03*(s%2),.018)});Ce(Ui,"Miel de ulmo","Traigo miel de ulmo del sur para mandar por encomienda.","\xBFLe pueden poner algo blandito a este frasco de miel?",i=>{ee(i,"#ee8915",[[0,0],[.005,.51],[.144,.66],[.86,.67],[1.18,.55],[1.39,.39],[1.415,0]],28);for(let[t,n]of[[.145,.642],[.285,.674],[1.012,.631],[1.142,.561]])Ne(i,"#ffb01b",t,n,.055);sc(i,xt,.476,1.434,.218,Mt,12),it(i,"#ffd456",0,.648,.675,.42,.136,6),it(i,ht,0,.648,.745,.356,.028,6);let e=Ie(i,0,.641,.773,.29);for(let t of Ye)Me(e,"#87d5d6",t*.067,.123,0,.066,.112,.031).rotation.z=-t*.6;Me(e,Be,0,0,.016,.193,.123,.062,16);for(let t of[-.075,.022])Me(e,wt,t,0,.031,.027,.119,.058);Me(e,wt,.154,0,.037,.093,.097,.066),Me(e,Br,.18,.018,.095,.014)});Ce(Ui,"Duraznos en conserva","En esta lata van duraznos para un kuchen.","\xBFLlegar\xE1 la conserva antes del domingo? Ese d\xEDa hacen el kuchen.",i=>{ge(i,"#46bfc8",0,.825,0,.64,1.65);for(let t of[.171,1.46])ge(i,"#ffdf89",0,t,0,.646,.18);for(let t of[.048,1.6])ge(i,jt,0,t,0,.671,.108),Ne(i,"#d9e9e9",t+.047,.65,.021);Ne(i,"#79949d",1.654,.49,.015);let e=Ne(i,Tt,1.68,.117,.041,15);e.position.z=.197,e.scale.set(1,1.52,1),it(i,ht,0,.819,.638,.48,.072);for(let t of Ye)Me(i,t>0?"#ff9b37":"#ffb128",t*.098,.754,.682,.211,.242,.058,16).rotation.z=-t*.277;bo(i,-.028,1.04,.7,.22)});function kd(i,e,t,n){ee(i,e,[[0,0],[0,t,.31],[.126,t*1.05,.38],[n*.72,t,.34],[n*.92,t,.045],[n,t,.035],[n,0]],24,1,.37);for(let s of Ye)x(i,"#87472d",s*t*.85,.075,.33,.055,.14,.04).rotation.z=s*.5,x(i,xt,0,n-.115+s*.046,0,2.03*t,.079,.119,.015)}Ce(Ui,"Caf\xE9 en grano","Quiero enviar este caf\xE9 en grano. Lo tostaron ayer.","\xBFSe puede ir as\xED el caf\xE9? La bolsa est\xE1 sellada.",i=>{kd(i,"#995437",.61,1.905),x(i,ht,0,.86,.376,.892,.862,.085,.042),tn(i,wt,0,.56,.426,.62,.056),tn(i,xt,0,.648,.426,.41,.021);let e=Ie(i,0,.969,.434,-.53);Me(e,"#5a312b",0,0,0,.167,.239,.064,16),ce(e,Mt,[[.015,-.218,.025],[.032,-.104,.057],[0,0,.067],[-.032,.104,.058],[-.015,.218,.025]],.018),x(i,Be,0,1.788,.083,.59,.112,.051,.019)});Ce(Ui,"Lata de t\xE9 de menta","Traigo una lata de t\xE9 de menta para la hora de once.","Ojal\xE1 no se abolle la lata. La van a usar de nuevo.",i=>{x(i,"#13827d",0,.704,0,1.196,1.408,.973,.135);for(let e of[.114,1.24])x(i,"#ffc966",0,e,0,1.211,.053,.986,.025);x(i,"#0c515e",0,1.451,0,1.27,.242,1.017,.094),ge(i,"#b98736",0,1.601,0,.104,.1),Me(i,Be,0,1.669,0,.17,.094,.17,14),Pa(i,Be,0,.706,.497,.425),ce(i,Fn,[[-.124,.434,.551],[0,.697,.554],[.095,.96,.552]],.018);for(let e=0;e<4;e++){let t=e%2?-1:1;Me(i,t>0?ur:Fn,-.061+.041*e+t*.091,.59+e*.104,.559,.069,.133,.028).rotation.z=-t*.94}});Ce(Ui,"Caja de tallarines","Vengo a mandar estos tallarines. \xBFTendr\xE1n una caja larga?","Van para una tallarinata y me pidieron que lleguen enteros.",i=>{x(i,"#2c518c",0,1.131,0,.923,2.262,.46,.022),x(i,"#152e50",0,.867,.24,.619,1.043,.032);for(let e=-5;e<6;e++)ge(i,e%3?"#edb842":"#ffd373",e*.052,.864,.272,.025,1.021,.025,8);for(let e of[.17,2.11])tn(i,Be,0,e,.232,.921,.058);for(let e of[.36,1.378])tn(i,Mt,0,e,.299,.615,.043);it(i,ht,0,1.765,.239,.254),it(i,"#c63b29",0,1.765,.27,.219);for(let e of Ye)Me(i,yn,e*.05,1.735,.308,.09,.11,.029);bo(i,0,1.844,.323,.104)});Ce(Ui,"Aceite de oliva","\xBFMe embalan esta botella de aceite de oliva? El vidrio es delgadito.","Mando aceite de la \xFAltima cosecha. Le asegur\xE9 la tapa con cinta.",i=>{ee(i,"#425836",[[0,0],[0,.33],[.071,.41],[1.43,.41],[1.604,.34],[1.756,.177],[2.2,.174],[2.2,0]],24,2,.76),ge(i,"#b89139",0,2.174,0,.191,.367);for(let e of[2.025,2.283])Ne(i,wt,e,.188,.02);x(i,"#f9edb1",0,.808,.391,.571,.859,.089,.026);for(let e of[.455,1.158])tn(i,"#b38b20",0,e,.444,.475,.026);ce(i,xt,[[-.15,.639,.45],[0,.796,.457],[.155,1.078,.451]],.017,6);for(let e of Ye)Me(i,e>0?"#555e2d":"#888833",e*.087,.698+e*.029,.462,.079,.118,.056).rotation.z=-.52*e,Me(i,Fn,.08+e*.104,.939,.459,.054,.134,.028).rotation.z=-e*.932});Ce(Ui,"Lata de galletas","Son galletitas de mantequilla. Las acomod\xE9 en dos capas.","\xBFMe ayudan con esta lata? Me dar\xEDa pena que llegaran puras migas.",i=>{let e=Ie(i,0,0,0,0,G/10);ge(e,"#c74045",0,.339,0,.932,.678,.932,10),ge(e,"#8f2739",0,.717,0,.986,.182,.986,10),ge(e,"#f3bd57",0,.804,0,.921,.069,.921,10),ge(e,"#c22d36",0,.842,0,.878,.023,.878,10),Ne(i,ht,.864,.73,.021);let t=Ie(i,0,.866,0,0,0,-G/2);ls(t,0,0,0,.565,ht,Be,9),nn(10,(n,s,r,o)=>{let a=Ie(i,.891*n,.337,.891*s,0,r);it(a,o%2?Mt:"#f7cd7d",0,0,0,.203,.054,14);for(let[c,l]of[[.08,.043],[-.062,.075],[-.02,-.081]])it(a,wt,c,l,.033,.026,.024,6)})});Ce(Ui,"Mermelada de naranja","Esta mermelada va con tiritas de c\xE1scara de naranja.","Le puse doble sello al frasco para que no se salga la mermelada.",i=>{let e="#fa8021";ee(i,e,[[0,0],[0,.53],[.148,.703],[.618,.723],[.798,.55],[.848,.55],[.849,0]],28),Ne(i,"#b74a17",.089,.64,.046),sc(i,Fn,.654,.929,.186,"#90c957",23),Pa(i,"#db5913",0,.434,.705,.329);for(let t=0;t<8;t++){let n=Ie(i,0,.434,.754,t*G/4);un(n,e,0,0,0,[[0,.031],[.083,.23],[0,.25],[-.083,.23]],.017)}bo(i,.135,.763,.726,.153)});Ce(Ui,"Barra de chocolate","\xBFPueden cuidar que al chocolate no le d\xE9 el sol en el viaje?","Puse un chocolate de avellanas en la encomienda. Que no se derrita.",i=>{x(i,wt,0,1.1,0,1.185,2.179,.243,.045);for(let e=0;e<3;e++)for(let t=0;t<3;t++){let n=(t-1)*.393,s=1.219+e*.386;x(i,"#85462f",n,s,.137,.364,.355,.126,.039),x(i,"#a46443",n,s,.2,.254,.245,.021,.01)}x(i,"#812d53",0,.597,0,1.263,1.194,.493,.026),un(i,"#efbd5d",0,0,-.257,[[-.641,1.24],[-.641,1.086],[-.23,1.172],[.16,1.063],[.651,1.19],[.651,1.355],[.16,1.23],[-.23,1.342]],.529),Pa(i,Be,0,.655,.247,.349);for(let e of Ye)Me(i,xt,e*.106,.598,.314,.105,.135,.056).rotation.z=-e*.44;bo(i,0,.772,.326,.154),tn(i,Be,0,.134,.249,1.233,.053)});var Di="Tazas y cocina";function Ia(i,e,t,n,s,r,o,a){return ce(i,e,[[t,s,n],[t+o*.65,s+.038,n],[t+o,s-(s-r)*.32,n],[t+o*.77,r+.058,n],[t,r,n]],a,12,5)}function Vd(i,e,t,n,s=1){let r=Ie(i,e,t,n);r.scale.setScalar(s),it(r,"#65b7d3",0,0,0,.415,.084,34),it(r,Be,.134,.166,.044,.116,.028),un(r,"#406291",0,0,.046,[[-.384,-.124],[-.123,.236],[.029,.053],[.149,.172],[.389,-.133],[.316,-.24],[-.314,-.24]],.021),un(r,Br,0,0,.069,[[-.242,.062],[-.123,.236],[.022,.06],[-.064,.086],[-.124,.039],[-.177,.097]],.015),un(r,"#208b89",0,0,.079,[[-.378,-.115],[.368,-.115],[.315,-.235],[.19,-.34],[0,-.39],[-.181,-.346],[-.31,-.241]],.014);for(let[o,a,c]of[[-.139,-.182,.22],[.088,-.24,.149],[.09,-.155,.23]])tn(r,ht,o,a,.101,c,.019);je(r,ht,0,0,.098,.406,.036,30)}Ce(Di,"Taz\xF3n enlozado","Encontr\xE9 este taz\xF3n con la cordillera pintada. Lo quiero enviar.","\xBFLe ponen papel al asa? Si se golpea, se salta el enlozado.",i=>{ee(i,"#f5ead2",[[0,0],[0,.562],[.068,.624],[1.111,.624],[1.156,.648],[1.156,.593],[.106,.557],[.106,0]],36,1),Ne(i,rt,1.154,.624,.042,36),Ne(i,rt,.053,.592,.04,32),Ia(i,rt,.566,0,.974,.237,.517,.072),Vd(i,0,.6,.621,.947)});Ce(Di,"Taza de t\xE9 con platillo","Van juntos la taza y el platillo. Eran parte de un juego de t\xE9.","\xBFPueden envolver la taza y el plato por separado?",i=>{ee(i,Br,[[0,0],[0,.43],[.039,.716],[.15,1],[.206,1],[.199,.913],[.101,.636],[.105,0]],36),Ne(i,"#c68d3c",.2,.992,.02,36),Ne(i,lr,.13,.672,.028,36),ge(i,lr,0,.15,0,.346,.095),ee(i,"#e4f2f4",[[.181,0],[.19,.366],[.313,.502],[.62,.607],[.915,.654],[.944,.624],[.635,.561],[.39,.444],[.27,0]],36),Ne(i,"#d99a32",.932,.645,.031,36),Ia(i,lr,.524,0,.796,.36,.382,.058),nn(10,(e,t,n,s)=>{let r=Ie(i,.61*e,.602,.61*t,0,n,.232);if(s%2)ls(r,0,0,0,.149,lr,Be,5);else{for(let o of Ye)Me(r,Nt,o*.048,0,0,.04,.104,.02).rotation.z=-o*.393;Me(r,lr,0,.117,.017,.032)}})});Ce(Di,"Tetera de loza","Necesito mandar esta tetera para la once del s\xE1bado.","\xBFLe podemos afirmar la tapa a la tetera con un cordel para el viaje?",i=>{let e="#09988f";ee(i,e,[[0,0],[0,.494],[.159,.745],[.622,.848],[1.02,.603],[1.12,.484],[1.135,0]],32),Ne(i,Nt,.048,.55,.048),Ne(i,Be,1.105,.5,.033),ee(i,"#28beb0",[[1.112,0],[1.126,.551],[1.198,.55],[1.328,.196],[1.341,0]],28),Me(i,xt,0,1.409,0,.165,.112,.165,16),Ia(i,Nt,-.661,0,.937,.29,-.565,.101),Qe(i,e,[[.574,.433,0,.276],[.88,.621,0,.207],[1.118,.979,0,.127],[1.353,1.194,0,.145]],[0,0,1],16,4),Et(i,Be,[1.323,1.166,0],[1.371,1.214,0],.151,.16,18),Et(i,rt,[1.37,1.213,0],[1.381,1.224,0],.112,.112,16),ls(i,0,.62,.846,.208,ht,Be,7);for(let t of Ye){let n=Ie(i,t*.382,.611,.737,0,t*.502);Me(n,"#94ddb0",0,0,0,.077,.14,.031).rotation.z=-.58*t}});Ce(Di,"Cafetera italiana","Quiero mandar esta cafetera italiana. Da justo para dos tacitas.","Casi se me queda el filtro de la cafetera. Ya va adentro.",i=>{let e=Ie(i,0,0,0,0,G/8);ee(e,"#aec3cf",[[0,0],[0,.633],[.09,.661],[.857,.453],[.909,.453],[.956,.543],[1.808,.68],[1.808,0]],8,1),ge(i,Tt,0,.904,0,.486,.109),Ne(i,rt,.817,.452,.027,16),ge(e,"#d7e6e8",0,1.902,0,.714,.165,.147,8),ge(e,Tt,0,1.801,0,.726,.048,.726,8),ge(i,rt,0,2.02,0,.106,.142,.149),ge(i,rt,0,2.126,0,.185,.108,.184,8),un(i,jt,.49,1.071,-.172,[[0,0],[.185,.343],[.457,.739],[.118,.739],[-.097,.071]],.344),un(i,rt,-.47,1.52,-.102,[[0,.163],[-.353,.263],[-.657,.139],[-.718,-.61],[-.546,-.6],[-.46,-.022],[-.32,.031],[0,-.031]],.204),it(i,Be,0,.609,.487,.082,.094),it(i,Tt,0,.609,.544,.038,.033)});Ce(Di,"Olla de fierro","Vengo a mandar esta olla de fierro. Pesa m\xE1s de lo que parece.","La olla lleva su tapa. \xBFLe ponemos cart\xF3n entre medio?",i=>{let e="#e6542a";ee(i,e,[[0,0],[0,.736],[.179,.921],[.814,.993],[.854,.959],[.854,0]],32,2),Ne(i,"#9e3522",.856,.986,.045,32);for(let t of Ye){let n=Ie(i,t*.948,.744,0,0,0,G/2);je(n,e,0,0,0,.348,.084,18,G).rotation.z=-t*G/2}ee(i,"#ff7345",[[.866,0],[.879,.99],[.942,1.027],[1.05,.761],[1.105,.447],[1.143,0]],32,2),Ne(i,e,1.048,.731,.026),Ne(i,e,1.094,.522,.026),ge(i,rt,0,1.182,0,.131,.189,.21),Me(i,Tt,0,1.281,0,.258,.077,.258,18),x(i,"#b23820",0,.511,.96,.686,.213,.049,.024);for(let t=-1;t<=1;t++)Me(i,Mt,t*.16,.517,.99,.038,.038,.021)});Ce(Di,"Colador de pasta","Compr\xE9 este colador de dos asas y lo voy a mandar por encomienda.","Va un colador de metal. \xBFMe ayudan a que no se abolle?",i=>{ee(i,"#78b5cd",[[0,0],[.042,.39],[.181,.62],[.5,.867],[.899,.958],[.933,.895],[.49,.805],[.182,.49],[.078,0]],32),ge(i,Tt,0,.003,0,.49,.116,.426),Ne(i,"#d5f0ed",.926,.927,.064,34),nn(17,(e,t,n)=>{let s=Ie(i,0,0,0,0,n);for(let[r,o,a,c]of[[.296,.732,.041,.649],[.526,.881,.061,.394],[.749,.947,.043,.205]])it(s,rt,0,r,o,a,.026,10).rotation.x=G/2+c,it(s,rt,0,r,o-.09,a,.036,10).rotation.x=G/2+c});for(let e of Ye)ce(i,Tt,[[e*.863,.902,-.267],[1.282*e,.964,-.258],[e*1.31,.988,.255],[.863*e,.902,.266]],.068,9,4)});Ce(Di,"Jarro de greda","Voy a mandar este jarro de greda que encontr\xE9 en la feria artesanal.","Este jarro es de ac\xE1 mismo. Quiero que llegue sin trizaduras.",i=>{ee(i,"#874a3d",[[0,0],[.035,.396],[.482,.658],[1.06,.566],[1.46,.321],[1.681,.412],[1.722,.451],[1.751,.385],[1.456,.264],[.963,.52],[.28,.443],[.093,0]],32,3,1,(e,t,n,s)=>{let r=Math.pow(Math.max(0,P(s)),12)*Math.max(0,t-1.412);return[e+r*.721,t+r*.305,n]}),Ia(i,"#794135",-.345,0,1.593,.676,-.557,.092);for(let e of[.404,.94])Ne(i,"#ebb36e",e,e>.9?.605:.639,.031);nn(12,(e,t,n,s)=>{let r=Ie(i,.673*e,.68,.673*t,0,n),o=s%2?"#f8d199":"#d77d46";un(r,o,0,0,-.04,[[-.12,0],[0,.18],[.12,0],[0,-.18]],.046),it(r,"#7a3f34",0,0,.007,.048,.02,10)})});Ce(Di,"Mortero de piedra","\xBFAguantar\xE1 la caja el peso de este mortero de piedra?","Acomod\xE9 la mano del mortero adentro para que no ande suelta.",i=>{ee(i,"#505563",[[0,0],[0,.508],[.144,.547],[.207,.493],[.352,.713],[.673,.851],[.894,.867],[.951,.805],[.941,.674],[.803,.662],[.533,.524],[.414,0]],28,2),Ne(i,Tt,.214,.505,.031);let e=Ie(i,.122,.561,0,-.549);ge(e,"#8b8891",0,.691,0,.234,1.346,.175),Me(e,"#8b8891",0,1.354,0,.178,.1,.178,20),Me(e,"#696877",0,.107,0,.298,.3,.298,16),Ne(e,"#485160",1.192,.18,.026),nn(18,(t,n,s,r)=>{let o=Ie(i,.834*t,.621,.834*n,0,s,.32);Me(o,r%2?"#91949c":"#373b49",0,.046*P(8*r),0,.038,.029,.029,7)})});Ce(Di,"Uslero y tabla","El uslero va con su tabla. Es para hacer sopaipillas.","\xBFLes pueden poner papel? Reci\xE9n aceit\xE9 la madera.",i=>{let e=Ie(i,0,.783,-.106,-.187);x(e,"#df984f",0,0,0,1.537,1.57,.237,.101),x(e,"#df984f",0,.866,0,.427,.681,.21,.1),it(e,xt,0,1.04,0,.091,.226);for(let n of[-.469,-.369,.366,.466])tn(e,xt,n,0,.123,.038,1.468);let t=Ie(i,0,.352,.285,1.31);ge(t,"#ffce84",0,0,0,.272,1.407,.272,24);for(let n of Ye)Ne(t,Mt,n*.685,.259,.021),ge(t,xt,0,n*.748,0,.092,.149),Me(t,"#b7612c",0,n*.974,0,.139,.277,.139,15)});Ce(Di,"Salero y pimentero","Estos dos van juntos. Uno es para la sal y el otro para la pimienta.","Vaci\xE9 los frasquitos y les dej\xE9 la base de madera.",i=>{x(i,xt,0,.1,0,1.795,.204,.984,.075),x(i,Mt,0,.2,0,1.896,.128,1.021,.052),x(i,xt,0,.715,-.403,.178,1.027,.119,.057),je(i,Mt,0,1.37,-.403,.211,.048,20);for(let e of Ye){let t=Ie(i,e*.424,.261,0);ee(t,e<0?Br:"#58433b",[[0,0],[0,.271],[.133,.371],[.444,.355],[.827,.263],[.899,.28],[.899,0]],22),ge(t,e<0?Be:jt,0,.91,0,.291,.094),Me(t,Tt,0,.944,0,.29,.173,.29,16),nn(e<0?7:3,(n,s)=>Me(t,"#101928",n*.135,1.096,s*.135,.038,.018,.038,7)),it(t,e<0?wt:ht,0,.461,.354,.098,.045,4)}});Ce(Di,"Frutero con limones de madera","Van cuatro limones en el frutero. Son de madera, por si acaso.","Los tall\xE9 a mano y ahora quiero mandar el frutero completo.",i=>{ee(i,"#166bb0",[[0,0],[0,.428],[.117,.473],[.157,.42],[.36,.82],[.692,1.036],[.734,.991],[.399,.696],[.211,0]],32),Ne(i,"#f9f2d6",.726,1.019,.039,32),nn(15,(e,t,n)=>Me(i,"#8cdacf",.94*e,.521,.94*t,.067,.094,.039).rotation.set(.604,n,0,"YXZ"));for(let[e,t,n,s]of[[-.427,.713,.15,-.2],[.377,.814,.14,.48],[-.134,.806,-.344,.234],[-.175,1.127,.176,-.226]]){let r=Ie(i,e,t,n,s);Me(r,"#ffda3d",0,0,0,.395,.279,.273,15);for(let o of Ye)Me(r,"#efb724",o*.382,0,0,.058);Me(r,Fn,.19,.203,.135,.176,.077,.041).rotation.z=.55}});var Ni="Hogar y decoraci\xF3n";Ce(Ni,"Espejo de sobremesa","\xBFPueden marcar este env\xEDo como fr\xE1gil? Es un espejo de tocador.","Me cost\xF3 encontrar un espejo con esa base. Lo quiero enviar hoy.",i=>{let e="#c47c3c";ge(i,e,0,.075,0,.573,.15,.521),Ne(i,Be,.128,.505,.035),ge(i,e,0,.327,0,.102,.404,.081),Me(i,Be,0,.289,0,.174,.092,.174),ce(i,e,[[-.883,1.36,0],[-.807,.961,0],[-.485,.557,0],[0,.464,0],[.485,.557,0],[.807,.961,0],[.883,1.36,0]],.056,9,4),Et(i,Be,[-.98,1.36,0],[.98,1.36,0],.082);let t=Ie(i,0,1.36,0,0,0,-.13);it(t,e,0,0,0,.796,.121,36),it(t,"#99c9d9",0,0,.067,.704,.031,36),je(t,Be,0,0,.078,.734,.049,36);let n=Ie(t,0,0,.09,-.631);for(let[s,r,o]of[[-.36,.15,.545],[-.197,.066,.628],[.389,.077,.518]])un(n,"#d5eeed",s,0,0,[[-r/2,-o],[r/2,-o],[r/2,o],[-r/2,o]],.008)});Ce(Ni,"Florero de copihues","Este florero lo pint\xE9 yo. \xBFPodr\xEDan ponerle harto papel?","Quiero mandar el florero de los copihues por encomienda.",i=>{ee(i,"#16476c",[[0,0],[.016,.366],[.169,.426],[.645,.688],[1.107,.696],[1.477,.399],[1.778,.27],[2.014,.397],[2.067,.37],[2.034,.31],[1.779,.206],[1.496,.307],[1.122,.557],[.372,.45],[.083,0]],32);for(let[e,t]of[[.069,.393],[1.804,.266],[2.038,.377]])Ne(i,"#f5b44f",e,t,.03);nn(4,(e,t,n)=>{let s=Ie(i,0,.867,0,0,n);ce(s,"#79b860",[[-.213,-.44,.511],[-.237,.038,.679],[-.176,.293,.639],[.129,.319,.632],[.206,.139,.676]],.023);let r=Ie(s,.182,.052,.663,-.238);for(let o of[-1,0,1])Me(r,o===0?"#f96851":"#da3244",o*.075,-.066,o?.019:.042,.088,.233,.044).rotation.z=o*.287;for(let o of Ye)Me(r,Be,o*.041,-.291,.032,.019,.042,.019,6);Me(s,"#62b77a",-.116,-.213,.658,.072,.183,.044).rotation.z=-.799,Me(s,"#73bc6c",-.369,.129,.603,.077,.17,.048).rotation.z=.776})});Ce(Ni,"Candelabro de bronce","Pill\xE9 este candelabro en el persa y lo quiero enviar.","Le saqu\xE9 las tres velas para que no se quiebren en el camino.",i=>{let e="#ce8037";ee(i,e,[[0,0],[0,.528],[.122,.5],[.189,.311],[.272,.149],[.58,.09],[.801,.124],[1.422,.066],[1.458,0]],24),Ne(i,Be,.087,.49,.044),Me(i,Be,0,.825,0,.163,.172,.163,12);for(let t of Ye)ce(i,e,[[0,.837,0],[t*.223,.714,0],[.591*t,.683,0],[.793*t,.867,0],[.809*t,1.13,0]],.074,10,4);for(let t of[-1,0,1]){let n=Ie(i,t*.809,t?1.123:1.442,0);ee(n,e,[[0,0],[.01,.119],[.097,.327],[.152,.335],[.142,.185],[.39,.153],[.411,.178],[.414,.115],[.161,.096],[.141,0]],18,1),Ne(n,Be,.396,.168,.025),Ne(n,Be,.141,.318,.031)}});Ce(Ni,"Reloj de arena","\xBFPueden proteger bien el vidrio de este reloj de arena?","Es un reloj de arena de cinco minutos. Va con su base de madera.",i=>{for(let e of[0,1.91])ge(i,xt,0,e,0,.731,.151),Ne(i,Mt,e,.714,.035);for(let e of Ye)for(let t of Ye){ge(i,xt,.538*e,.951,.29*t,.047,1.799);for(let n of[.154,1.765])ge(i,Be,.538*e,n,.29*t,.069,.179,.069,10)}for(let e of Ye){let t=Ie(i,0,.957,0,e>0?0:G);ee(t,(n,s,r)=>new Je(e>0&&s<.596||e<0&&s>.586?"#fcab24":"#a4d9dd"),[[0,.04],[.057,.051],[.321,.249],[.518,.471],[.607,.509],[.663,.517],[.779,.451],[.876,.302],[.887,0]],24,2),ce(t,"#fff1c1",[[-.265,.456,.282],[-.336,.594,.385],[-.322,.716,.344]],.022,7)}});Ce(Ni,"Cuadro de un faro","Pint\xE9 este faro despu\xE9s de conocer la costa. Quiero mandarlo tal cual.","El marco del cuadro es de madera. \xBFLe protegen las esquinas?",i=>{x(i,xt,0,0,0,2.27,1.804,.208,.066),x(i,"#f6d8a1",0,0,.097,2.059,1.582,.056,.024),x(i,"#f89377",0,0,.124,1.856,1.39,.046),it(i,"#ffdd67",.479,.286,.151,.257,.032);for(let t of[-.66,.162]){let n=Ie(i,t,.423,.157);n.scale.setScalar(.7),ce(n,rt,[[-.135,.044,0],[-.074,.041,0],[0,-.026,0],[.077,.04,0],[.139,.041,0]],.021)}tn(i,Nt,0,-.419,.154,1.852,.552),un(i,rt,0,0,.162,[[-.924,-.196],[-.605,-.072],[-.167,-.118],[.239,-.544],[.682,-.687],[-.924,-.687]],.016);for(let[t,n,s]of[[.56,-.271,.314],[.318,-.386,.15],[.748,-.532,.278],[.264,-.204,.143]])tn(i,"#80cfbf",t,n,.167,s,.033);let e=Ie(i,-.375,0,.175);un(e,ht,0,0,0,[[-.171,-.167],[.172,-.167],[.104,.347],[-.104,.347]],.024);for(let[t,n]of[[-.021,.283],[.194,.232]])tn(e,yn,0,t,.027,n,.094);tn(e,rt,0,.357,.022,.338,.056),x(e,Be,0,.446,-.003,.209,.119,.065),un(e,yn,0,.506,-.031,[[-.143,0],[.143,0],[0,.117]],.067),ce(i,wt,[[-.643,.823,-.092],[0,1.135,-.077],[.643,.823,-.092]],.031,6,1)});Ce(Ni,"Canasto de mimbre","Quiero mandar este canasto que compr\xE9 en Chimbarongo.","\xBFPueden cuidar el asa del canasto? Est\xE1 tejida a mano.",i=>{let e=Ie(i,0,0,0);e.scale.z=.77,ee(e,"#ad6134",[[0,0],[0,.734],[.773,1],[.775,.88],[.118,.671],[.111,0]],32,1);for(let t=0;t<6;t++){let n=.092+t*.113,s=.747+.336*n;ee(e,t%2?"#e7a05b":"#f7bf6d",[[n-.054,s-.035],[n-.033,s+.008],[n+.023,s+.021],[n+.052,s-.012]],60,1,1,(r,o,a,c)=>[r*(1+.024*q(12*c+G*t)),o,a*(1+.024*q(12*c+G*t))])}nn(12,(t,n)=>Et(e,Mt,[t*.714,.04,n*.714],[t*1.013,.74,n*1.013],.037,.04,6)),Ne(e,"#9b562c",.755,.971,.086),Ne(e,"#f6c270",.771,.978,.06),ce(i,"#a56435",[[-.922,.71,0],[-.878,1.333,0],[-.573,1.733,0],[0,1.877,0],[.58,1.734,0],[.878,1.333,0],[.922,.71,0]],.074,10,4);for(let t=-3;t<=3;t++)Et(i,Mt,[t*.068-.03,1.881-t*t*.002,0],[t*.068+.03,1.881-t*t*.002,0],.09)});Ce(Ni,"Coj\xEDn de rombos","\xBFPuedo mandar este coj\xEDn? Le hice la funda en el telar.","Si falta espacio en la caja, pueden apretar un poco el coj\xEDn.",i=>{let e=Ie(i,0,.885,0,-.112),t=new is(1,56,28),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s),a=n.getZ(s),c=l=>Math.sign(l)*Math.pow(Math.abs(l),.448);n.setXYZ(s,c(r)*(1.09+.207*o*o),c(o)*(.915+.219*r*r),c(a)*.398)}t.computeVertexNormals(),Pe(e,t,"#067c80");for(let s of Ye){let r=Ie(e,0,0,0,0,s===1?0:G);for(let[o,a]of[[-.616,.25],[0,.414],[.616,.25]])for(let[c,l,u]of[[1,ht,.299],[.73,"#d35831",.405],[.371,Be,.424]]){let f=a*c;un(r,l,o,0,u,[[-f,0],[0,f*1.39],[f,0],[0,-f*1.39]],c===1?.107:.019)}for(let o of Ye){let a=1.05*s,c=.884*o;Me(e,Be,a,c,0,.085),Et(e,Be,[a,c,0],[a+.173*s,c+.109*o,0],.03,.116),Et(e,"#e4772d",[a+.064*s,c+.042*o,0],[a+.102*s,c+.066*o,0],.077)}}});Ce(Ni,"Pala y escobilla","Mando esta palita con la escobilla para barrer la mesa del taller.","La escobilla va encajada en la pala. As\xED no se pierde.",i=>{let e=Ie(i,0,.644,-.09,-.24);un(e,"#38b7b1",0,0,-.05,[[-.758,-.66],[.758,-.66],[.564,.466],[-.564,.466]],.113),x(e,rt,0,-.62,.05,1.576,.126,.151,.034);for(let n of Ye)x(e,Nt,.65*n,-.045,.136,.069,1.116,.258,.034).rotation.z=n*.181;x(e,Nt,0,.407,.127,1.161,.134,.299,.054),x(e,Nt,0,.903,0,.281,.971,.164,.074),it(e,rt,0,1.238,.071,.063,.034);let t=Ie(i,.166,.642,.244,.535);for(let n=-4;n<=4;n++)Et(t,n%2?"#ecb457":"#ffc773",[.089*n,.088,0],[.122*n,-.425,0],.052,.079,8);x(t,Mt,0,.154,0,1.031,.243,.268,.082),x(t,xt,.36,.235,0,1.352,.17,.201,.074)});Ce(Ni,"Alfombra enrollada","Traigo una alfombra chica. La amarr\xE9 para que no se abra.","\xBFHay una caja larga para esta alfombra de lana?",i=>{let e=Ie(i,0,0,0,.327,-.42);e.rotation.x=G/2,ge(e,"#9d3e4a",0,0,0,.507,2.38);for(let t of Ye){for(let[n,s,r]of[[.46,.168,ht],[.99,.204,"#df6d41"],[1.046,.049,Be],[.211,.058,"#ef7f4b"]])ge(e,r,0,t*n,0,.511+s*.079,s);for(let n of[.134,.243,.348,.467])Ne(e,"#f09c6a",1.193*t,n,.034);ge(e,wt,0,1.191*t,0,.09,.036)}nn(10,(t,n,s)=>x(e,Be,.509*t,0,.509*n,.133,.133,.027).rotation.set(0,s,.785,"YXZ"))});Ce(Ni,"Jabonera de cer\xE1mica","Hice esta jabonera en el taller y le puse un jab\xF3n de lavanda.","\xBFPueden envolver bien la jabonera? Me da miedo que se quiebre.",i=>{x(i,"#5396be",0,.097,0,1.885,.193,1.287,.096),x(i,"#91d2de",0,.212,0,1.987,.175,1.372,.085);for(let n=-3;n<=3;n++)x(i,"#4586aa",n*.244,.301,0,.088,.086,1.028,.042);let e=Ie(i,.012,.556,0,0,-.213);x(e,"#bca2dd",0,0,0,1.358,.454,.887,.217);let t=Ie(e,0,.232,0,0,0,-G/2);ls(t,0,0,0,.276,"#84569e",ht,6);for(let n of Ye)Me(t,"#8f66ac",n*.388,0,0,.092,.044,.023)});Ce(Ni,"Perchero de pared","Este perchero va para una casa nueva. \xBFC\xF3mo lo embalamos?","Le puse cuatro ganchos al perchero para las llaves de la casa.",i=>{x(i,xt,0,.66,0,2.503,.841,.241,.11),x(i,Mt,0,.66,.118,2.393,.718,.068,.033);for(let e=0;e<4;e++){let t=(e-1.5)*.596;it(i,wt,t,.684,.17,.123,.061),ce(i,rt,[[t,.68,.196],[t,.287,.221],[t,.224,.475],[t,.401,.531]],.058),Me(i,[yn,Be,Nt,lr][e],t,.439,.538,.105)}for(let e of Ye){it(i,jt,e*1.105,.918,.149,.044);let t=Ie(i,e*.45,1.181,0,0,e>0?G:0);Me(t,e<0?Nt:"#ce6236",0,0,0,.273,.208,.139,14),Me(t,e<0?"#58b9bb":"#f09b58",-.101,-.041,-.115*e,.176,.091,.041).rotation.z=-.322,Me(t,rt,.139,.088,-.103*e,.03),un(t,Be,.23,.024,-.052,[[0,.081],[.15,0],[0,-.045]],.104),un(t,e<0?Nt:"#ce6236",-.158,0,-.046,[[0,-.11],[-.274,.139],[-.189,.173],[.04,.067]],.092)}});var Fi="Herramientas";function La(i,e,t,n,s,r=jt){it(i,r,e,t,n,s,.031,12),tn(i,Tt,e,t,n+.02,1.42*s,.016).rotation.z=.738}Ce(Fi,"Huincha de medir","Me pidieron una huincha de cinco metros. \xBFMe mandan esta?","Esta huincha apareci\xF3 en mi taller y la quiero devolver.",i=>{x(i,rt,-.22,.69,0,1.496,1.39,.823,.321),x(i,Be,-.22,.746,.012,1.473,1.316,.849,.311),x(i,rt,-.15,.119,0,1.466,.227,.849,.091),x(i,rt,-.047,1.401,0,.534,.117,.489,.052),it(i,Tt,-.22,.766,.416,.493,.127),it(i,rt,-.22,.766,.48,.42,.047),je(i,Be,-.22,.766,.51,.335,.025);for(let e=-2;e<3;e++)tn(i,ht,-.224+e*.081,.786,.502,.033,e%2?.126:.264);x(i,Be,.937,.16,0,.896,.056,.46,.024);for(let e=0;e<10;e++)x(i,wt,.583+e*.075,.192,.129,.023,.011,e%3?.105:.19);x(i,jt,1.354,.116,0,.078,.283,.501,.024),ce(i,Tt,[[-.828,.22,0],[-1.268,.499,0],[-1.387,.234,0],[-.815,.178,0]],.041,8,4)});Ce(Fi,"Nivel de burbuja","Env\xEDo el nivel para que puedan instalar las repisas derechas.","\xBFLe ponen cart\xF3n a las puntas del nivel? Es de aluminio.",i=>{let e=Ie(i,0,0,0,.162);x(e,Be,0,0,0,2.731,.644,.399,.043);for(let t of Ye)x(e,rt,t*1.296,0,0,.217,.704,.457,.039),x(e,"#ed7020",0,t*.257,.201,2.341,.055,.024);for(let t of[-1,0,1]){let n=Ie(e,.824*t,0,.205,t===-1?G/2:t*G/4);t?it(n,Tt,0,0,0,.249,.079):x(n,Tt,0,0,0,.797,.378,.091,.044),x(n,"#b8da39",0,0,.054,t?.376:.664,.165,.085,.04);for(let r of Ye)tn(n,rt,.092*r,0,.098,.017,.156);Me(n,Br,0,0,.098,.071,.055,.016)}});Ce(Fi,"Rodillo para pintar","\xBFC\xF3mo hacemos para mandar este rodillo sin doblar el mango?","El rodillo tiene unas manchitas, pero todav\xEDa da para pintar otra pieza.",i=>{let e=Ie(i,0,0,0,-.19);Et(e,"#ebc28c",[-.737,1.927,0],[.737,1.927,0],.296,.296,28),Et(e,"#227a8b",[-.734,1.927,0],[.683,1.927,0],.303,.303,28);for(let t of Ye)Et(e,ht,[t*.741,1.927,0],[t*.797,1.927,0],.233,.233,18);for(let t=-4;t<=4;t++)Me(e,"#70cabe",t*.136,1.95+P(t*4)*.08,.273,.086,.087+.1*Math.abs(P(t)),.039);ce(e,jt,[[-.747,1.927,0],[-.991,1.927,0],[-1.009,1.666,0],[-.936,1.396,0],[-.167,1.29,0],[0,1.143,0],[0,.713,0]],.053,8,3),ee(e,rt,[[0,0],[0,.159],[.117,.19],[.608,.129],[.798,.17],[.905,.136],[.905,0]],18,2);for(let t of[.104,.731])Ne(e,Be,t,.173,.036,18)});Ce(Fi,"Brocha ancha","Voy a mandar esta brocha para que terminen de pintar la reja.","La lav\xE9 con harto cuidado. \xBFPueden cubrirle las cerdas?",i=>{let e=Ie(i,0,0,0,-.334);ee(e,"#b84638",[[0,0],[0,.139,.096],[.196,.181,.13],[.794,.143,.101],[1.107,.527,.159],[1.225,.523,.158],[1.225,0]],20,2,.471),it(e,wt,0,.208,.01,.074,.246),x(e,jt,0,1.337,0,1.076,.471,.348,.068);for(let t of[1.221,1.449])x(e,"#657f90",0,t,0,1.084,.027,.366,.011);for(let t of Ye)La(e,.388*t,1.349,.181,.041);for(let t=-7;t<=7;t++){let n=.779+.042*q(t*5.125),s=.072*t;x(e,["#dab06e","#f6d58c","#f6bb67"][Math.abs(t%3)],s,1.564+n/2,0,.069,n,.259,.031);let r=1.983+.083*P(t);x(e,t%2?Nt:"#0a8d94",s,(r+1.564+n)*.5,.004,.07,1.564+n-r,.267,.031)}});Ce(Fi,"Caja de herramientas","Esta caja de herramientas va vac\xEDa, por si acaso.","Le cerr\xE9 los dos broches. \xBFLa podemos mandar as\xED?",i=>{x(i,"#c62e30",0,.428,0,2.131,.85,1.089,.1),x(i,rt,0,.836,0,2.176,.136,1.151,.048),x(i,"#f9563f",0,1.034,0,2.208,.357,1.174,.092);for(let e of Ye){x(i,Tt,.697*e,.815,.588,.319,.428,.112,.048),x(i,jt,.697*e,.805,.652,.241,.264,.079,.025),x(i,rt,.697*e,.746,.693,.152,.06,.022),x(i,rt,.443*e,1.232,0,.291,.118,.343,.043);for(let t of[.263,.432,.601])x(i,"#982a2d",e*1.058,t,0,.055,.055,.824,.026)}ce(i,rt,[[-.453,1.243,0],[-.453,1.574,0],[-.26,1.638,0],[.273,1.638,0],[.453,1.574,0],[.453,1.243,0]],.096,9,3),x(i,Be,0,.47,.544,.633,.248,.058,.028);for(let e=-2;e<3;e++)tn(i,rt,e*.094,.467,.579,.043,.171).rotation.z=-.327});Ce(Fi,"Tarro de pintura","Quisiera mandar esta pintura al agua para terminar el mural.","Apret\xE9 bien la tapa del tarro. \xBFLo pueden dejar de pie?",i=>{let e="#5073ba";ge(i,jt,0,.831,0,.728,1.662),ge(i,"#fff5cd",0,.83,0,.739,1.387);for(let n of[.051,1.616])Ne(i,"#647887",n,.723,.044);ge(i,e,0,1.667,0,.624,.027),Ne(i,jt,1.675,.641,.042),ge(i,e,0,1.304,0,.75,.482),nn(16,(n,s,r,o)=>{let a=Ie(i,.739*n,1.065,.739*s,0,r),c=.12+.064*(1+P(o*4));Me(a,e,0,-c,0,.094,c+.111,.027,9)});for(let n of Ye)Et(i,Tt,[n*.698,1.31,0],[n*.818,1.31,0],.098);let t=Ie(i,0,1.307,0,0,0,-.538);je(t,jt,0,0,0,.81,.028,28,G),x(t,Tt,0,.802,0,.537,.129,.138,.064);for(let[n,s]of[[-.219,"#e64949"],[0,Be],[.221,e]])x(i,s,n,.474,.728,.187,.202,.046,.02).rotation.y=1.278*n});Ce(Fi,"Carrete de cordel","Traigo un carrete de cordel de yute para mandar por encomienda.","Amarr\xE9 la punta del cordel para que no se desenrolle en el viaje.",i=>{let e=Ie(i,0,.86,0,.393);ge(e,xt,0,0,0,.344,1.825);for(let t of Ye)ge(e,Fn,0,.852*t,0,.744,.144),ge(e,"#265844",0,.934*t,0,.282,.033),ge(e,rt,0,.955*t,0,.163,.03),Ne(e,Be,t*.926,.591,.026,22);ge(e,"#b77738",0,0,0,.582,1.577);for(let t=-6;t<=6;t++)Ne(e,t%2?"#da9e5a":"#e8ac61",t*.118,.591,.069,17);for(let t of[.314,-.498])Ne(e,ht,0,.669,.031,20).rotation.z=t;ce(e,Mt,[[.132,.147,.641],[.448,-.096,.542],[.812,-.263,.415],[1.14,-.588,.128],[1.02,-.828,.08]],.058,7)});Ce(Fi,"Prensa de carpinter\xEDa","Ya termin\xE9 de encolar las sillas y quiero devolver esta prensa.","\xBFSe puede mandar esta prensa de taller? Es de fierro.",i=>{let e=Ie(i,0,0,0,.208),t="#24688d";ce(e,t,[[.449,1.397,0],[-.425,1.397,0],[-.634,1.217,0],[-.634,.314,0],[-.47,.154,0],[.43,.154,0]],.151,10,3),x(e,t,.46,.151,0,.384,.454,.392,.057),x(e,t,.461,1.42,0,.434,.288,.411,.047),x(e,Tt,.462,1.252,0,.444,.108,.428,.038),ge(e,jt,.46,-.093,0,.082,1.425);for(let n=-5;n<6;n++){let s=.13*n-.062;(s<-.086||s>.383)&&ge(e,Tt,.46,s,0,.087,.046,.098,10)}ge(e,Tt,.46,.646,0,.117,.207,.236),ge(e,Be,.46,.764,0,.233,.089),ge(e,Tt,.46,-.773,0,.142,.213),Et(e,jt,[-.041,-.761,0],[.926,-.761,0],.055);for(let n of[-.04,.922])Me(e,rt,n,-.761,0,.092)});Ce(Fi,"Cepillo de lavar","Compr\xE9 este cepillo de madera para sacar el barro de los zapatos.","\xBFMe ayudan a enviar este cepillito? Las cerdas son bien firmes.",i=>{x(i,Mt,0,.521,0,2.054,.237,.95,.112),x(i,xt,0,.401,0,1.944,.112,.891,.056),ce(i,Fn,[[-.659,.632,0],[-.525,1.065,0],[.513,1.065,0],[.657,.632,0]],.133,12,4);for(let e=-6;e<=6;e++)for(let t=-2;t<=2;t++)Et(i,Math.abs(e)>4||Math.abs(t)>1?"#16787d":"#6ac4ae",[e*.139,.391,t*.156],[e*.147,.017,t*.174],.059,.071,6);for(let e of[-.692,.692])La(i,e,.524,.47,.053)});Ce(Fi,"Sopapo","No encontraban un sopapo chico, as\xED que voy a mandar este.","Est\xE1 nuevo el sopapo. \xBFTienen una caja donde quepa el mango?",i=>{let e=Ie(i,0,0,0,-.258);ee(e,"#bf382c",[[.453,0],[.366,.279],[.038,.591],[.033,.642],[.103,.673],[.151,.604],[.487,.447],[.627,.212],[.841,.187],[.839,0]],28),Ne(e,"#932d2a",.124,.618,.046),ge(e,Mt,0,1.705,0,.118,1.879),ge(e,"#9c2f23",0,.808,0,.216,.122),Me(e,"#ce8244",0,2.612,0,.134,.123,.134);for(let t of[2.253,2.36])Ne(e,xt,t,.117,.021)});Ce(Fi,"Escuadra de carpinter\xEDa","Me prestaron esta escuadra de taller y ahora la quiero devolver.","\xBFLe pueden poner un cart\xF3n a la escuadra para que no se doble?",i=>{let e=Ie(i,0,0,0,-.063);x(e,jt,.914,1.616,0,2.323,.528,.115,.046),x(e,rt,0,.923,0,.518,1.882,.326,.059),x(e,Mt,0,.923,0,.371,1.743,.336,.045);for(let t of[.208,.942,1.69])La(e,0,t,.174,.069);for(let t=0;t<24;t++){let n=t%4?.096:.218;tn(e,Tt,.306+t*.073,1.849-n*.5,.065,.023,n)}it(e,Tt,1.931,1.496,.054,.069,.033)});var zi="Oficios y manualidades",yo=[yn,"#ff8035",Be,ur,Nt,lr,"#8048ab",Xl];Ce(zi,"Paleta de pintor","Quiero mandar esta paleta de madera para las clases de pintura.","La pintura de la paleta ya se sec\xF3. No les va a manchar la caja.",i=>{let e=Ie(i,0,0,0,-.17,0,-.119),t=new It;t.moveTo(-.167,-.497),t.bezierCurveTo(-.577,-1.139,-1.305,-.489,-1.075,.178),t.bezierCurveTo(-.804,.885,.321,1.014,.971,.429),t.bezierCurveTo(1.546,-.042,1.021,-.87,.441,-.479),t.quadraticCurveTo(.032,-.233,-.167,-.497);let n=new $n;n.absellipse(-.49,-.25,.187,.145,0,me,!0,-.473),t.holes.push(n),Pe(e,new ns(t,{depth:.126,bevelEnabled:!0,bevelSize:.029,bevelThickness:.025,bevelSegments:1,curveSegments:10}),Mt),[[-.865,-.058],[-.672,.293],[-.312,.519],[.113,.588],[.533,.48],[.87,.262],[.959,-.091],[.31,.079]].forEach(([r,o],a)=>{Me(e,yo[a],r,o,.172,.171,.127,.075,12).rotation.z=1.11*a,Me(e,yo[a],r+.085,o+.074,.192,.094,.076,.044),Me(e,ht,r-.064,o+.05,.227,.037,.018,.008,6)})});Ce(zi,"Pinceles en tarro","\xBFSe pueden ir estos pinceles en el mismo tarro?","Van para un taller de acuarela. Ojal\xE1 no se doblen las puntas.",i=>{ge(i,"#ec8050",0,.574,0,.519,1.131,.551);for(let e of[.094,.222,.945,1.085])Ne(i,e>.9?ht:"#af573a",e,.519+e*.034,.027);ge(i,"#623b36",0,1.143,0,.507,.021);for(let e=0;e<7;e++){let t=(e-3)*.111,n=1.195+.171*q(2.137*e),s=e%3===1?.074:.051,r=Ie(i,t,.853,(e%2-.5)*.272,-t*1.13);ge(r,yo[(2*e+1)%8],0,n/2,0,s,n,s*.86,10),ge(r,jt,0,n-.049,0,s,.269,s*1.202,10),e%3===1?(x(r,xt,0,n+.207,0,.197,.268,.138,.05),x(r,yo[e+1],0,n+.341,0,.205,.088,.148,.037)):Qe(r,e%2?xt:wt,[[0,n+.073,0,s],[0,n+.181,0,s*1.441],[.04,n+.375,0,.003]],[0,0,1],9,3)}ls(i,0,.576,.541,.254,ht,Be)});Ce(zi,"Bastidor bordado","Termin\xE9 de bordar las flores y quiero enviarlas con el bastidor.","\xBFMe lo mandan tal cual? Me cost\xF3 dejar la tela bien estirada.",i=>{it(i,"#fff0cc",0,0,0,.869,.089,44),je(i,xt,0,0,0,.913,.071,44),je(i,Mt,0,0,.051,.882,.035,44);for(let e of Ye)x(i,Be,e*.126,.984,0,.105,.212,.143,.021);Et(i,jt,[-.251,1.034,0],[.235,1.034,0],.039),Et(i,Tt,[.204,1.034,0],[.293,1.034,0],.065);for(let[e,t,n,s]of[[-.367,.126,yn,.282],[.039,.411,Xl,.271],[.389,.046,Be,.249]]){ce(i,Fn,[[0,-.662,.058],[e*.5,-.154,.058],[e,t,.058]],.021,6),ls(i,e,t,.079,s,n,wt,7);for(let r of Ye)Me(i,ur,e*.5+r*.091,-.287+.191*e,.078,.046,.113,.025,7).rotation.z=-r*.92}nn(30,(e,t,n)=>tn(i,"#cb7d4a",.769*e,.769*t,.05,.078,.021).rotation.z=-n)});Ce(zi,"Carretes de hilo","Me pidieron estos tres colores para arreglar unas cortinas.","\xBFMe ayudan a mandar los hilos? Les asegur\xE9 las puntas con cinta.",i=>{for(let[e,t,n,s,r]of[[-.486,.744,-.137,0,"#d03a6b"],[.503,.642,-.151,0,"#269689"],[.006,.4,.631,1.571,"#f5ae30"]]){let o=Ie(i,e,t,n,s);o.scale.y=t<.55?.889:t/.7,ge(o,r,0,0,0,.356,1.17);for(let a of Ye)ge(o,xt,0,a*.609,0,.441,.127),ge(o,Mt,0,a*.662,0,.391,.051),ge(o,wt,0,.689*a,0,.111,.011);for(let a=-4;a<=4;a++)ge(o,r,0,a*.116,0,.375,.089,.366,16);for(let a of[.241,-.421])ge(o,r,0,0,0,.392,.086,.39,16).rotation.z=a}});Ce(zi,"Ovillo de lana","Este ovillo es del color que les faltaba para terminar un chaleco.","Me sobr\xF3 lana del tejido y quiero enviarla para que la aprovechen.",i=>{let e=Ie(i,0,0,0,-.33,.177);Me(e,"#ac385d",0,0,0,.808,.808,.808,22);for(let t=0;t<4;t++){let n=Ie(e,0,0,0,[.285,1.288,2.407,-.611][t],[0,.602,.189,-.583][t]);for(let s=-2;s<=2;s++){let r=s*.139,o=.809+.019*t;Ne(n,(s+t)%2?"#f67692":"#e15a80",r,Math.sqrt(o*o-r*r),.071,22)}}ce(i,"#e24470",[[.626,-.417,.491],[.8,-.838,.347],[1.21,-.88,.224],[1.365,-.837,.5],[1.137,-.891,.779]],.052,8,4);for(let t of Ye){let n=t*.413+.069;Et(i,Mt,[.079*t,.169,-.193],[n,1.465,-.219],.038),Me(i,"#b86637",n,1.482,-.219,.091)}});Ce(zi,"Telar de sobremesa","Quiero mandar este telar con el tejido a medio hacer.","Dej\xE9 las hebras puestas para que se pueda seguir tejiendo al tiro.",i=>{let e=Ie(i,0,0,0,0,0,-.124);for(let t of Ye){x(e,xt,.744*t,0,0,.141,2.216,.156,.04),x(e,Mt,0,t*.946,.046,1.791,.221,.221,.046);for(let n of Ye)La(e,n*.741,t*.954,.154,.039)}for(let t=-7;t<8;t++){Et(e,ht,[.085*t,-1.076,.108],[.085*t,1.071,.108],.017,.017,6);for(let n of Ye)it(e,wt,t*.085,.976*n,.168,.024,.04,8)}for(let t=0;t<14;t++){let n=-.786+.071*t,s=[rt,Nt,Nt,ht,Be,yn,yn,"#a83439",yn,yn,Be,ht,Nt,rt][t];Et(e,s,[-.657,n,.118],[.657,n,.118],.044,.044,7)}for(let t of[-.424,0,.424])un(e,ht,t,-.319,.152,[[0,.194],[.181,0],[0,-.194],[-.181,0]],.022),it(e,rt,t,-.319,.176,.087,.011,4);x(e,Mt,0,.438,.108,1.363,.102,.089,.043).rotation.z=-.131});Ce(zi,"Estuche de acuarelas","\xBFSe puede mandar esta cajita de acuarelas con el pincel adentro?","Traigo colores para un curso de pintura. Son acuarelas en pastilla.",i=>{let e=Ie(i,0,0,0,0,0,-.493);x(e,"#155786",0,0,0,2.128,1.364,.218,.104),x(e,Br,0,0,.082,2.029,1.241,.133,.063);for(let t=0;t<12;t++){let n=(t%6-2.5)*.313,s=.368-Math.floor(t/6)*.384;it(e,jt,n,s,.153,.146,.048,16),it(e,yo[t]||["#8b2340","#844835",rt,"#61c8e3"][t-8],n,s,.182,.128,.033,16)}x(e,"#c8d8e1",0,-.373,.149,1.864,.231,.053,.026),Et(e,Mt,[-.845,-.368,.191],[.359,-.368,.191],.046,.052),Et(e,Tt,[.313,-.369,.192],[.582,-.369,.192],.065,.065),Qe(e,wt,[[.547,-.369,.192,.06],[.69,-.369,.192,.071],[.871,-.356,.192,.008]])});Ce(zi,"Timbre de goma","Tall\xE9 un timbre de flor para marcar unas bolsitas de papel.","\xBFMe pueden enviar este timbre? Ya lo limpi\xE9 para que no manche.",i=>{let e=Ie(i,0,0,0,.153,0,.431);x(e,xt,0,.304,0,1.558,.32,1.158,.078),x(e,rt,0,.141,0,1.424,.121,1.014,.058),x(e,"#db5658",0,.052,0,1.37,.096,.962,.046),ee(e,"#be432c",[[.436,0],[.437,.416],[.576,.389],[.773,.211],[1.071,.209],[1.441,.412],[1.619,.344],[1.722,0]],28),Ne(e,Be,.571,.379,.027),Ne(e,"#932d2a",1.456,.399,.028);let t=Ie(e,0,.001,0,0,0,G/2);ls(t,0,0,0,.418,"#8d354d","#8d354d",7),x(e,ht,0,.31,.58,.441,.203,.044,.021),ls(e,0,.312,.605,.084,"#822c4f",Be,5)});Ce(zi,"Costurero con cajones","Este costurero va con botones en el primer caj\xF3n.","\xBFPodemos sujetar los cajones con cinta para que no se salgan los botones?",i=>{x(i,"#74452f",0,.736,0,1.946,1.399,.992,.083);for(let e of[.107,1.406])x(i,Mt,0,e,0,2.113,.163,1.123,.058);for(let e=0;e<3;e++)for(let t of Ye){let n=.452*t,s=.39+.382*e;x(i,[Nt,"#42a99d","#e29548"][e],n,s,.501,.857,.344,.23,.046),it(i,wt,n,s,.61,.112,.039),Me(i,Be,n,s,.665,.086,.086,.073)}ce(i,xt,[[-.423,1.476,0],[-.365,1.781,0],[.365,1.781,0],[.423,1.476,0]],.081,9,3);for(let e of Ye)x(i,Be,e*.422,1.502,0,.252,.092,.252,.044)});Ce(zi,"Torneta de alfarer\xEDa","\xBFMe reciben esta torneta? La usaba para pintar piezas de greda.","Va la torneta con una vasija de muestra. \xBFPueden separarlas con cart\xF3n?",i=>{ge(i,Nt,0,.113,0,.826,.226,.751),Ne(i,rt,.047,.804,.038),ge(i,"#8aa5ad",0,.434,0,.209,.537,.291),ge(i,rt,0,.633,0,.456,.141,.528),ge(i,"#8b9eaa",0,.799,0,1.058,.214),ge(i,"#d0d7cf",0,.901,0,1.065,.056);for(let e of[.521,.746,.963])Ne(i,"#8a9c9f",.933,e,.016);nn(16,(e,t,n)=>x(i,Tt,e*1.056,.791,t*1.056,.052,.113,.027).rotation.y=n),ee(i,"#bf6338",[[.922,0],[.933,.275],[1.057,.301],[1.281,.464],[1.535,.397],[1.644,.316],[1.694,.351],[1.747,.334],[1.747,.282],[1.649,.243],[1.352,.36],[1.09,0]],24);for(let[e,t]of[[1.201,.421],[1.27,.453],[1.345,.46]])Ne(i,"#e9985d",e,t,.031)});Ce(zi,"Tapiz de macram\xE9","Hice este tapiz de macram\xE9 para colgarlo en una entrada.","\xBFMe ayudan a envolver el tapiz sin enredar los flecos?",i=>{let e="#eecf99";Et(i,xt,[-1.032,1.58,0],[1.032,1.58,0],.071,.071,13),ce(i,Mt,[[-.927,1.597,0],[0,2.204,0],[.927,1.597,0]],.031,6,1);for(let t=-5;t<=5;t++){let n=t*.147,s=.076*Math.abs(t),r=je(i,ht,n,1.576,0,.084,.026,10);r.rotation.y=G/2;for(let o of Ye)ce(i,e,[[n,1.576,.081*o],[n+o*.034,1.213,0],[n+o*.034,.649,0],[n+o*.034,s,0]],.027,6,1);for(let o=0;o<4;o++)Me(i,[Mt,Nt,"#3aafa1",xt][o],n,s+.435+.157*o,.036,.093,.106,.074,8);Et(i,e,[n,s+.098,0],[n,s-.158,0],.037,.071,8),ge(i,"#cc653c",n,s+.119,0,.056,.075,.056,9)}});var Da=[],jl=[];function Vr(i){return(e,t,n,s)=>{Da.push({nombre:e,categoria:i,frases:[t,n]}),jl.push(s)}}function Yl(i){let e=be(null,Da[i].nombre);return jl[i](e),e}var de=2106178,ae=16773835,ut=16776433,Re=15748160,He=16758313,Ct=892822,ui=9170892,Wt=16745132,Gn=7487931,bn=1925307,Hr=6014701,Zt=1202019,qt=11424301,dt=15644269,Wn=11978455,oe=[-1,1];function se(i,e=0,t=0,n=0,s=0,r=0,o=0){let a=be(i,"",e,t,n);return a.rotation.set(o,r,s),a}function lt(i,e,t,n,s,r,o,a=r,c=20){return Pe(i,new mi(a,r,o,c),e,t,n,s)}function ke(i,e,t,n,s,r,o=.025,a=20){let c=lt(i,e,t,n,s,r,o,r,a);return c.rotation.x=G/2,c}function qn(i,e,t,n,s,r,o,a=24){let c=je(i,e,t,n,s,r,o,a);return c.rotation.x=G/2,c}function Yt(i,e,t,n,s,r=s,o=10){let a=Te(...t),c=Te(...n),l=c.clone().sub(a),u=lt(i,e,...a.lerp(c,.5).toArray(),s,l.length(),r,o);return u.quaternion.setFromUnitVectors(Te(0,1,0),l.normalize()),u}function Ee(i,e,t,n,s,r,o,a=0,c=.012){let l=x(i,e,t,n,s,r,o,c);return l.rotation.z=a,l}function Pt(i,e,t,n,s,r,o=.015,a=0){let c=new It(r.map(([u,f])=>new ye(u,f))),l=new ns(c,{depth:o,bevelEnabled:a>0,bevelThickness:a,bevelSize:a,bevelSegments:1});return Pe(i,l.translate(0,0,-o/2),e,t,n,s)}function Rt(i,e,t,n,s,r,o=5,a=.48){return Pt(i,e,t,n,s,Array.from({length:2*o},(c,l)=>{let u=G*l/o,f=l%2?r*a:r;return[P(u)*f,q(u)*f]}),r*.15)}function Ua(i,e,t,n,s,r){return Pt(i,e,t,n,s,[[-1,.32],[-.88,.69],[-.56,.83],[-.28,.79],[0,.52],[.28,.79],[.56,.83],[.88,.69],[1,.32],[.94,.03],[.73,-.25],[0,-.91],[-.73,-.25],[-.94,.03]].map(([o,a])=>[r*o,r*a]),.12*r,.06*r)}function Mo(i,e,t,n,s,r,o=He){for(let a=0;a<6;a++){let c=a*G/3;I(i,e,t+P(c)*r*.57,n+q(c)*r*.57,s,r*.31,r*.47,r*.17,8).rotation.z=-c}I(i,o,t,n,s+r*.12,r*.37,r*.37,r*.19,10)}function qi(i,e,t,n,s,r=de){for(let o of oe)I(i,r,e*o,t,n,s,s*1.13,s*.7,10),I(i,ut,e*o-s*.2,t+s*.32,n+s*.61,s*.3,s*.3,s*.16,8)}function ks(i,e,t,n,s,r=de){ce(i,r,[[e-s,t,n],[e-s*.56,t-s*.51,n],[e,t-s*.66,n],[e+s*.56,t-s*.51,n],[e+s,t,n]],s*.17,6)}function zn(i,e,t,n,s,r,o=3,a=.022){for(let c=0;c<o;c++)Ee(i,e,t,n-c*a*1.85,s,r*(c===o-1?.63:1),a)}var Xi=Vr("Libros y revistas");function fr(i,e,t=1.03,n=1.4,s=.19,r=ae){x(i,r,-.011,0,0,t-.047,n-.05,s-.04,.012);for(let c of oe)x(i,e,0,0,c*(s-.021)/2,t,n,.028,.012);x(i,e,-t/2+.027,0,0,.081,n,s+.012,.034);for(let c of oe)x(i,14993304,t/2-.035,0,c*s*.19,.004,n-.082,.005);let o=se(i,0,0,-s/2-.011,0,G),a=e===Hr||e===16765261?de:ae;zn(o,a,0,n*.227,0,t*.623,5,.023),ke(o,a,0,n*.33,0,.073,.014,14),Rt(o,e,0,n*.33,.013,.051,4),Ee(o,ut,t*.223,-n*.333,0,.289,.126);for(let c=0;c<11;c++)Ee(o,de,t*.223+.022*(c-5),-n*.333,.009,c%3?.009:.017,.084);return se(i,.022,0,s/2+.011)}Xi("Pila de libros","Termin\xE9 los tres y ya me los est\xE1n pidiendo de vuelta. \xBFLos mandamos juntos?","Van en orden de lectura. El amarillo de arriba se lee primero.",i=>{let t=Pl(i).children[2],n=se(t,0,.0302,0,0,0,-G/2);ke(n,Re,-.079,0,0,.054,.001),Rt(n,ae,-.079,0,.001,.035,4);for(let[s,r]of[.102,.116,.074].entries())Ee(n,Zt,.054,.029-.021*s,.001,r,.011,0,.001);Ee(n,Zt,.054,-.041,.001,.067,.005,0,.001)});Xi("Manga del gato lunar","En Para el que lee por fin encontr\xE9 el tomo que faltaba. Va de regalo.","Este manga se abre por el otro lado. Ojo con doblar la sobrecubierta.",i=>{let e=fr(i,2238793,.97,1.44,.215,ut);ke(e,Wt,.035,.011,.005,.392);for(let n of oe)Pt(e,de,0,0,.022,[[n*.032,.111],[n*.291,.295],[n*.262,-.04]]);I(e,de,0,-.053,.034,.286,.226,.032,20);for(let n of oe){I(e,He,n*.106,-.02,.066,.061,.078,.012),I(e,de,n*.106,-.021,.076,.026,.059,.009);for(let s=0;s<2;s++)Ee(e,ut,.286*n,-.088-s*.042,.062,.17,.011,n*(.06-.23*s));Rt(e,ae,n*.329,.28,.025,.055,4)}Pt(e,Wt,0,-.096,.068,[[-.033,0],[.033,0],[0,-.028]]);let t=se(e,0,-.4,.037,.104);Ee(t,Re,-.006,0,0,.859,.191);for(let n=0;n<5;n++)Ee(t,ae,(n-2)*.133,0,.01,.081,.119,-.22);for(let n=0;n<2;n++)je(e,ut,.308,.508+.057*n,.013,.032,.01,12);zn(e,ut,-.112,.561,.017,.489,2,.039),zn(e,Wt,.005,-.593,.018,.383,2,.022)});Xi("Revista de crucigramas","\xBFMe puede mandar los crucigramas con el l\xE1piz? Los compr\xE9 en Para el que lee.","Resolv\xED una sola pista en el bus. El resto del cuadernillo va en blanco.",i=>{let e=fr(i,16765261,1.1,1.44,.085);Ee(e,Re,0,.521,0,.944,.231),zn(e,ut,0,.567,.015,.743,2,.051),Ee(e,ut,0,-.096,.005,.941,.943);for(let n=-4;n<=4;n++)Ee(e,de,n*.108,-.096,.021,.009,.87),Ee(e,de,0,-.096+n*.108,.022,.87,.009);for(let[n,s]of[[-3,3],[-2,3],[2,3],[-1,2],[1,2],[3,2],[-3,1],[0,1],[-1,-1],[-2,-2],[2,-2],[-2,0],[1,0],[2,0],[0,-3]])Ee(e,de,(n+(n<0?-.5:.5))*.108,-.096+(s+.5)*.108,.024,.108,.108);let t=se(e,.284,-.083,.074,-.294);lt(t,Ct,0,0,0,.052,1.07,.052,6),lt(t,dt,0,-.594,0,.008,.125,.052,6),lt(t,de,0,-.658,0,0,.063,.024,6),lt(t,Wn,0,.542,0,.056,.107),lt(t,Wt,0,.633,0,.051,.08)});Xi("Revista de surf","En la p\xE1gina diez sale una foto de Pichilemu que saqu\xE9 yo. \xBFMe la env\xEDa?","Consegu\xED la revista del campeonato. M\xE1ndemela sin enrollar, porfa.",i=>{let e=fr(i,Hr,1.1,1.44,.077);ke(e,He,-.171,.082,.004,.256),Pt(e,bn,0,0,.029,[[-.492,-.667],[.49,-.667],[.49,.23],[.32,.334],[.111,.314],[-.077,.188],[.082,.185],[.163,.04],[.069,-.123],[-.187,-.19],[-.492,-.082]]),ce(e,ut,[[-.49,-.094,.045],[-.214,-.194,.045],[.071,-.13,.045],[.164,.02,.045],[.087,.161,.045],[-.059,.191,.045]],.031),I(e,Re,-.114,-.192,.081,.078,.432,.023).rotation.z=-.7,Ee(e,ae,-.114,-.192,.106,.013,.668,-.7);for(let t=0;t<5;t++)Ee(e,ut,(t-2)*.18,.495,.024,.138,.19,-.2);zn(e,ui,.21,-.466,.051,.365,2,.041),Ee(e,ut,-.333,-.556,.05,.209,.093);for(let t=0;t<9;t++)Ee(e,de,-.419+.02*t,-.556,.064,t%3?.009:.015,.074)});Xi("Cuento desplegable","El castillo se levanta al abrir el cuento. \xBFLo cierra antes de embalarlo?","Este libro trae un reino entero de papel. \xBFLo puede poner arriba de todo?",i=>{for(let e of oe){let t=se(i,.41*e,0,0,.083*e);x(t,Gn,0,0,0,.84,.059,1.03,.016),x(t,ae,0,.061,.014,.794,.092,.976,.02),x(t,10017391,0,.113,-.088,.771,.022,.706);for(let n=0;n<2;n++)x(t,de,0,.114,.363+.038*n,.46-n*.12,.009,.012)}for(let[e,t,n]of[[-.37,.51,.044],[.37,.51,.044],[0,.711,-.122]])lt(i,16764032,e,t/2+.091,n,.126,t,.126,8),lt(i,Re,e,t+.236,n,.177,.29,0,8),x(i,de,e,t+.003,n+.124,.056,.102,.018,.007);x(i,16557906,0,.284,.106,.616,.348,.075);for(let e=0;e<5;e++)x(i,dt,(e-2)*.122,.475,.106,.064,.082,.081);x(i,qt,0,.209,.152,.209,.192,.02),ke(i,qt,0,.301,.152,.105,.02),Yt(i,de,[0,1.015,-.122],[0,1.228,-.122],.012),Pt(i,He,0,1.214,-.122,[[0,0],[.246,-.064],[0,-.127]]);for(let e of oe)for(let[t,n,s]of[[.65,-.243,.327],[.591,.136,.271]])lt(i,Zt,e*t,s/2+.163,n,.105,s,0,8)});Xi("Gu\xEDa de aves de Chile","Sali\xF3 la nueva gu\xEDa con el siete colores en la portada. Se la quiero mandar hoy.","Dej\xE9 anotado d\xF3nde vimos cada ave. \xBFPuede enviar el libro tal cual est\xE1?",i=>{let e=fr(i,Zt,1.06,1.39,.239);ke(e,ae,0,-.031,0,.418),Ee(e,qt,-.012,-.242,.031,.828,.032,.176),Ee(e,bn,-.152,-.072,.041,.464,.107,.58),I(e,He,.011,-.009,.062,.226,.162,.026,18).rotation.z=.331,I(e,Ct,-.056,.008,.098,.167,.094,.02).rotation.z=.433,ke(e,de,.139,.126,.076,.133),Pt(e,Re,.143,.215,.101,[[-.113,-.035],[-.066,.074],[.048,.065],[.099,.009]]),ke(e,ut,.176,.145,.097,.038),ke(e,de,.179,.145,.119,.021),Pt(e,de,.261,.116,.072,[[0,-.03],[0,.036],[.112,.007]]);for(let t of oe)Ee(e,de,.021+t*.054,-.179,.069,.019,.114,-.2);zn(e,ae,0,.55,.011,.677,2,.043),zn(e,ui,0,-.521,.014,.464,2,.026);for(let t=0;t<3;t++)Ee(i,He,.54,.24-.18*t,0,.096,.127,0,.052)});Xi("Recetario de pan amasado","Van las recetas de la familia pasadas en limpio. Hasta la de las dobladitas.","\xBFMe manda el recetario anillado? Tiene harina entre las hojas, eso s\xED.",i=>{let e=fr(i,Re,1.18,1.26,.161);for(let t=0;t<7;t++)je(i,de,-.592,.494-.164*t,0,.115,.023,14).rotation.x=G/2;Ee(e,ae,.031,.004,.004,.819,1.064);for(let t of oe)for(let n=0;n<2;n++)Ee(e,Re,.031,(.456-.047*n)*t,.015,.653,.023);ke(e,16761453,.032,-.076,.022,.275),I(e,qt,.032,-.078,.044,.304,.178,.028,20).rotation.z=.48;for(let t=-1;t<=1;t++)Ee(e,dt,.035+.094*t,-.066+.053*t,.074,.042,.178,.84);zn(e,qt,.031,.322,.031,.511,2,.043)});Xi("Diario con candado","El diario va cerrado y la llave ya la mand\xE9 por otro lado.","Este cuaderno tiene candado de verdad. \xBFSe puede ir en un sobre acolchado?",i=>{let e=fr(i,11827691,.994,1.32,.235);x(i,Wt,.466,0,.003,.154,.251,.278,.039),Ee(e,8141978,.382,0,.051,.239,.218),Ua(e,Wt,-.091,.033,.014,.272),Ua(e,ae,-.091,.033,.055,.162),Rt(e,ut,.274,.368,.017,.088,4),Rt(e,ut,-.295,-.356,.021,.085,4),je(e,de,.333,.073,.121,.094,.025,18),x(e,He,.333,-.053,.129,.275,.227,.117,.032),ke(e,de,.333,-.024,.191,.044),Ee(e,de,.333,-.079,.194,.043,.077),Ee(e,Wt,-.246,-.68,-.133,.103,.304,0,.013)});Xi("\xC1lbum de l\xE1minas","Va el \xE1lbum completo. Me cost\xF3 un mont\xF3n dar con la \xFAltima l\xE1mina brillante.","\xBFLe puede poner una bolsita a las l\xE1minas repetidas? Van junto con el \xE1lbum.",i=>{let e=fr(i,1679206,1.12,1.397,.128);for(let n of oe)for(let s=-1;s<=1;s++){let r=se(e,n*.236,s*.375-.077,.029,0);Ee(r,ae,0,0,0,.398,.325),Ee(r,[bn,He,Re,Gn,Ct,de][(n===1?3:0)+s+1],0,.014,.014,.348,.247),I(r,[qt,dt,16230002][s+1],0,.027,.041,.071,.084,.016,10),I(r,s<0?de:7613739,.008,.089,.048,.075,.031,.021,10),I(r,ut,0,-.078,.04,.12,.039,.013,10),Ee(r,de,0,-.136,.019,.172,.015)}zn(e,ut,0,.583,.016,.739,2,.044);let t=se(e,.221,-.253,.103,-.284);Ee(t,He,0,0,0,.408,.513),Ee(t,de,0,0,.014,.363,.462),Rt(t,He,0,.041,.036,.162),Ee(t,ut,0,-.151,.036,.189,.029)});Xi("Mapa de senderos","Marqu\xE9 en el mapa la ruta que hicimos en el sur. Va doblado por los pliegues.","En Para el que lee ten\xEDan justo este mapa de la cordillera. \xBFMe lo despacha?",i=>{for(let e=0;e<4;e++){let t=se(i,(e-1.5)*.407,0,0,0,e%2?.456:-.456,-.12);x(t,ae,0,0,0,.455,1.218,.027,.011),Ee(t,11655568,0,0,.017,.447,1.117),Pt(t,Hr,0,.3-.169*e,.029,[[-.223,.156],[.223,-.013],[.223,-.156],[-.223,.013]]);let n=[-.31,-.262,-.363,.163][e];for(let s=0;s<2;s++){let r=-.091+.171*s;Pt(t,Zt,r,n,.047,[[-.119,0],[0,.244],[.121,0]]),Pt(t,ut,r,n,.059,[[-.053,.139],[0,.244],[.052,.139]])}e===2&&(ke(t,Re,.028,.16,.078,.13),Pt(t,Re,.028,.144,.078,[[-.12,-.031],[0,-.236],[.12,-.031]]),ke(t,ae,.028,.165,.099,.064)),zn(t,de,0,-.443,.04,.226,2,.018)}});var us=Vr("Regalos");function Hd(i,e,t=0){i.updateMatrixWorld(),i.traverse(n=>{if(!n.isMesh)return;let s=n.geometry.applyMatrix4(n.matrixWorld),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=r.getZ(o),u=a/e,f=e+l+c*t;r.setXYZ(o,f*P(u),c,f*q(u))}s.computeVertexNormals(),s.applyMatrix4(n.matrixWorld.clone().invert())})}function kr(i,e,t,n,s,r){for(let o of oe)je(i,r,e,t+o*s*.85,n,s*(1-.052*o),s*.365,16)}us("Bebida de naranja","Traje esta lata del Ocho de enfrente. \xBFPuede ir con el resto del pedido?","Es la bebida de naranja que ya casi no se ve. Quiero mandarla sin abollones.",i=>{ee(i,Wn,[[-.711,.002],[-.711,.324],[-.688,.355],[-.604,.391],[.581,.391],[.651,.343],[.69,.341],[.69,0]],28,1),lt(i,16740388,0,0,0,.397,1.191,.397,32);for(let n of oe)qn(i,15264751,0,.689*n,0,.337,.023,30);lt(i,Wn,0,.684,0,.314,.022),I(i,7438490,0,.694,.121,.104,.008,.103);let e=qn(i,ut,0,.712,-.076,.08,.026,18);e.scale.y=1.54;let t=se(i);kr(t,0,.073,.027,.147,ae);for(let n of oe){I(t,ui,n*.125,.41,.027,.111,.056,.022,10).rotation.z=n*.51;for(let s=0;s<3;s++)ke(t,ae,n*(.317+s%2*.07),-.19+s*.213,.026,.039-s*.007,.018,10)}for(let n=0;n<2;n++)Pe(t,new di(n?.28:.452,.041,.012,10,1,1),ae,0,-.362-n*.076,.016);Hd(t,.397)});us("Jugo de manzana","\xBFMe despacha este juguito del Ocho? La bombilla viene pegada al costado.","Va una cajita de jugo de manzana de regalo. Revise que no se aplaste, porfa.",i=>{x(i,9688394,0,-.154,0,.855,1.053,.723,.039);let e=se(i,0,-.141,-.37,0,G);Ee(e,ae,0,0,0,.57,.664),zn(e,Zt,0,.23,.009,.401,4,.027),kr(e,0,-.128,.014,.077,Zt);let t=Pt(i,ae,0,.356,0,[[-.362,0],[.362,0],[.035,.267],[-.035,.267]],.84,.012);t.rotation.y=G/2,x(i,Zt,0,.648,0,.852,.136,.072,.019),Ee(i,Zt,0,-.152,.364,.717,.837);for(let n of oe)I(i,Re,.088*n,-.193,.389,.159,.208,.033).rotation.z=-.14*n;Ee(i,qt,.005,.028,.403,.041,.178,-.252),I(i,ui,.136,.075,.393,.11,.054,.03).rotation.z=.47,I(i,ae,-.133,-.111,.422,.026,.053,.017,10).rotation.z=-.52,zn(i,ut,0,-.467,.394,.406,2,.023),kr(i,-.251,.134,.389,.047,ae),x(i,ae,.429,-.145,.027,.041,.842,.169,.018),ce(i,ut,[[.461,-.527,-.016],[.461,.196,-.016],[.461,.242,.064],[.461,-.071,.064]],.029)});us("T\xE9 con perlas de tapioca","La tapa viene sellada de f\xE1brica. Es el t\xE9 con perlas que venden en Ocho.","Ped\xED el t\xE9 de taro sin hielo para el viaje. \xBFPuede salir en el pr\xF3ximo reparto?",i=>{lt(i,13475818,0,-.113,0,.33,1.05,.453,28),qn(i,16767727,0,-.609,0,.334,.025);for(let n=0;n<18;n++){let s=-.522+.059*(n%3)+.025*q(n*5),r=n*me/18,o=.342+.107*(s+.51);I(i,5254476,o*P(r),s,o*q(r),.057,.062,.052,9)}lt(i,16176123,0,.372,0,.453,.1,.463),I(i,16773843,0,.383,0,.443,.275,.443,20);for(let n=0;n<12;n++)I(i,ut,.339*P(me*n/12),.498,.339*q(me*n/12),.108,.091,.108,9);qn(i,Gn,0,.418,0,.479,.038);let e=se(i,.083,.726,0,-.264);lt(e,Re,0,0,0,.076,.692),lt(e,de,0,.347,0,.055,.006);for(let n=0;n<2;n++)lt(e,ae,0,.16+.091*n,0,.078,.048);let t=se(i,0,-.035,.389,0,0,.112);ke(t,Gn,0,0,.007,.237,.076),kr(t,0,.005,.047,.082,ae)});us("Helado de chocolate","Al frente, en Ocho, vend\xEDan este helado con almendras. \xBFHacen env\xEDos en fr\xEDo?","Es un helado de palito para regalar. Ojal\xE1 llegue antes de que quede puro palo.",i=>{x(i,dt,0,-.612,0,.159,.777,.097,.043),x(i,ae,0,.164,0,.765,1.205,.37,.161),x(i,7222312,0,.346,0,.792,.891,.397,.173);for(let e of oe)for(let t=-2;t<=2;t++){let n=.214+.113*q(t*2.64);x(i,7222312,.139*t,.049-n*.26,.128*e,.14,n+.182,.132,.059)}for(let e=0;e<13;e++){let t=.237*P(e*2.45),n=.063+e*.048;I(i,e%2?dt:14259545,t,n,.191,.034,.068,.029,8).rotation.z=e*1.91}Ee(i,qt,0,-.803,.054,.053,.018)});us("Cucurucho de frutilla","\xBFAlcanzo a mandar un helado del Ocho en el reparto de ahora?","Es para celebrar. Eleg\xED el cono de frutilla porque viene con una cereza.",i=>{lt(i,14388547,0,-.338,0,.046,.961,.377,20);for(let e=0;e<10;e++)for(let t of oe){let n=Array.from({length:10},(s,r)=>{let o=r/9,a=me*e/10+o*t*1.67,c=.081+o*.283;return[c*P(a),-.716+o*.827,c*q(a)]});ce(i,dt,n,.012,5,1)}qn(i,dt,0,.144,0,.359,.035),I(i,Wt,0,.342,0,.441,.376,.441,20);for(let e=0;e<10;e++)I(i,Wt,.338*P(e*me/10),.213,.338*q(e*me/10),.113,.116,.113,10);for(let e=0;e<14;e++){let t=e*2.4,n=.29+e%4*.237,s=se(i,.437*q(n)*P(t),.34+.376*P(n),.437*q(n)*q(t),e*2.78,t,-n);x(s,[ae,Ct,Re,Gn][e%4],0,0,0,.088,.022,.032,.01)}I(i,Re,.025,.757,0,.122,.114,.122),ce(i,Zt,[[.018,.829,.006],[.063,.944,.01],[.154,1,.015]],.018)});us("Helado familiar","Traigo un pote de helado de l\xFAcuma. \xBFTienen caja t\xE9rmica para el env\xEDo?","En Ocho encontr\xE9 el formato familiar. Con que llegue para el postre me basta.",i=>{ee(i,16759360,[[-.391,0],[-.391,.526,.426],[-.353,.554,.452],[.338,.675,.54],[.339,.004]],32,1,.65),ee(i,8271171,[[.249,.67,.541],[.259,.721,.578],[.389,.723,.578],[.421,.673,.543],[.423,0]],32,1,.65),x(i,ae,0,.425,0,.871,.018,.618,.009);let e=se(i,0,.443,0,0,0,-G/2);kr(e,0,.012,0,.092,qt);let t=se(i,0,-.022,.5,0,0,.138);I(t,8271171,0,0,.011,.444,.235,.054,20),kr(t,-.163,.002,.064,.078,ae),zn(t,ae,.124,.04,.068,.27,2,.045);for(let n of oe)I(i,Zt,n*.478,.121,.456,.091,.047,.023,10).rotation.z=.61*n});us("Spinner de tres puntas","Compr\xE9 este spinner en Dopamine Maxxing. \xBFMe lo envuelve para regalo?","El rodamiento gira como un minuto entero. Va con los tres contrapesos puestos.",i=>{for(let e=0;e<3;e++){let t=se(i,0,0,0,e*me/3);x(t,Gn,0,.24,0,.427,.475,.171,.084),ke(t,Gn,0,.525,0,.301,.174,28);for(let n of oe)ke(t,de,0,.525,.084*n,.224,.045),je(t,Wn,0,.525,.106*n,.185,.027,19),ke(t,ui,0,.525,.11*n,.122,.024),ke(t,Ct,0,.525,.122*n,.073,.016)}ke(i,Gn,0,0,0,.326,.181);for(let e of oe)ke(i,de,0,0,.094*e,.248,.048),ke(i,He,0,0,.13*e,.206,.057),Rt(i,ae,0,0,.166*e,.129,4)});us("Squishy de nube","\xBFMe manda la nubecita de Dopamine Maxxing? La apret\xE9 todo el camino hasta ac\xE1.","El squishy se infla de nuevo en un ratito. Puede ir en una cajita chica.",i=>{for(let e=0;e<4;e++){let t=je(i,[15423876,He,ui,5746412][e],0,.162,-.058,.572-e*.099,.061,19,G);t.scale.y=1.03}x(i,16772862,0,-.126,0,1.304,.565,.561,.254);for(let e of oe)I(i,ut,e*.515,-.096,.026,.299,.297,.307,15),I(i,ut,e*.262,.048,.051,.313,.34,.313,15),I(i,Wt,e*.337,-.136,.34,.094,.049,.031,12);I(i,ut,0,-.11,.098,.504,.328,.312,19),qi(i,.185,-.056,.388,.049),ks(i,0,-.109,.413,.074),Rt(i,He,-.582,.122,.315,.135)});us("Teclado fidget","Son puras teclas para hacer clic. Me lo recomendaron en Dopamine Maxxing.","\xBFSe puede enviar este llavero de teclas? No lleva pilas ni cables.",i=>{let e=se(i,0,0,0,-.125,0,-.352);x(e,Gn,0,0,0,1.406,.906,.297,.109),x(e,de,0,0,.127,1.287,.799,.122,.059);for(let t=0;t<6;t++){let n=se(e,(t%3-1)*.409,(t<3?.5:-.5)*.39,.191),s=se(n,0,0,0,0,0,G/2);if(ee(s,[Wt,He,ui,Hr,11965167,ae][t],[[0,.18],[.116,.154],[.133,.139],[.136,.001]],16,1,.34),t===0)Ua(n,ae,0,0,.14,.09);else if(t===4)Rt(n,ut,0,0,.141,.094,4);else{let r=se(n,0,0,.148,[-1,0,-1,1,0,2][t]*G/2);for(let o of oe)Ee(r,de,o*.041,.015,.001,.038,.13,o*.772)}}je(e,Wn,.72,.236,0,.102,.028,15).rotation.x=G/2,je(e,Wn,.923,.308,.017,.187,.031,23)});var On=Vr("Calzado y ropa");function So(i,e,t=.334){return oe.map(n=>se(i,n*t,0,n*.102,0,e+n*.106))}function Bs(i,e,t,n,s=.268,r=.61,o=0){return ee(i,e,[[t,.003,.003,o],[t,s*.92,r*.965,o],[t+.024,s,r,o],[t+n-.019,s,r,o],[t+n,s*.953,r*.976,o],[t+n,.003,.003,o]],20,1,.766)}function Zl(i,e,t,n,s,r,o,a=.168){for(let c=0;c<t;c++){let l=n+c*o,u=s-c*r;ce(i,e,[[-a,l-.078,u],[-a*.61,l-.009,u],[0,l+.013,u],[a*.63,l-.015,u],[a,l-.075,u]],.019,7,2);for(let f of oe)I(i,de,f*a,l-.076,u,.031,.031,.028,8)}}On("Zapatillas de lona","Me quedaron chicas estas zapatillas. \xBFLas puedo mandar de vuelta en la misma caja?","Son las zapatillas del baile del s\xE1bado. Ojal\xE1 lleguen antes del ensayo.",i=>{for(let e of So(i,-.759)){Bs(e,ae,-.149,.153),ee(e,de,[[-.091,.269,.614],[-.062,.269,.614]],20,1,.76),ee(e,Re,[[-.019,.247,.579],[.089,.244,.568],[.171,.22,.481,-.063],[.301,.222,.351,-.209],[.407,.215,.276,-.265],[.435,.171,.218,-.272],[.382,.156,.181,-.272]],20,2,.761),I(e,de,0,.391,-.269,.174,.029,.218),I(e,ae,0,.067,.431,.233,.122,.176,16),x(e,Re,0,.273,.056,.304,.372,.083,.039).rotation.x=-.642,Zl(e,ut,4,.208,.289,.081,.054);for(let t of oe){let n=se(e,t*.225,.217,-.277,0,t*G/2);ke(n,ae,0,0,0,.108,.025),Rt(n,bn,0,0,.019,.079)}}});On("Botas de agua","Dicen que all\xE1 llueve a c\xE1ntaros. Quiero mandar estas botas de agua hoy.","A las botas amarillas ya les saqu\xE9 todo el barro. \xBFMe las recibe as\xED?",i=>{for(let e of So(i,-.723,.36)){Bs(e,Zt,-.111,.128);for(let t=0;t<6;t++)x(e,de,0,-.123,(t-2.5)*.181,.432-.042*Lt(t-2.5),.053,.117,.016);ee(e,He,[[0,.247,.568],[.137,.248,.557],[.218,.237,.473,-.075],[.314,.234,.324,-.217],[.469,.229,.284,-.248],[.811,.264,.314,-.221],[1.036,.287,.322,-.21],[1.052,.238,.281,-.21],[.983,.224,.277,-.21]],20,2,.826),I(e,6765356,0,.996,-.21,.248,.032,.297);for(let t of[.856,.928,1.03]){let n=.276+(t-.847)*.122;ee(e,t>1?Zt:ae,[[t-.027,n,.325,-.216],[t+.021,n+.007,.333,-.216]],20,1,.826)}for(let t of oe){let n=se(e,t*.247,.635,-.203,0,t*G/2);Mo(n,ut,0,0,.005,.123,Re)}}});On("Chalas de playa","Estas chalas quedaron en la caba\xF1a. \xBFMe ayuda a devolverlas por encomienda?","Creo que ya les saqu\xE9 toda la arena a las chalas. Van las dos en esa bolsa.",i=>{for(let e of So(se(i,0,0,0,0,0,.58),-.22,.344)){Bs(e,1265275,-.096,.112,.294),Bs(e,ui,-.043,.092,.298);for(let t=0;t<4;t++){let n=-.441+t*.138;x(e,Ct,0,.051,n,.337+t*.034,.015,.039,.006).rotation.y=-.171}for(let t of oe)ce(e,Re,[[t*.257,.014,-.113],[t*.235,.133,.014],[t*.119,.183,.217],[0,.145,.317],[0,.045,.321]],.045,9);Mo(se(e,0,.22,.249,0,0,-1.034),ae,0,0,0,.109,He)}});On("Pantuflas de conejo","Tej\xED estas pantuflas para un cumplea\xF1os. \xBFSe puede mandar el par en una bolsita?","Les rellen\xE9 las orejas con algod\xF3n para que no se doblen en el viaje.",i=>{for(let e of So(i,.038,.352)){Bs(e,14117020,-.128,.143,.298),I(e,Wt,0,.067,-.051,.306,.138,.539,16),I(e,10041707,0,.16,-.274,.186,.058,.268),I(e,16761815,0,.189,.274,.311,.257,.364,18);for(let t of oe){let n=se(e,t*.105,.462,.213,-t*.16,.009,-.39);I(n,16761815,0,0,0,.081,.236,.082),I(n,Wt,0,.031,.056,.049,.148,.035,10)}qi(e,.103,.266,.596,.027),I(e,Re,0,.224,.641,.046,.034,.02,9);for(let t of oe)ks(e,t*.036,.185,.637,.036)}});On("Botines de cuero","Les cambi\xE9 la suela a los botines. Ahora falta puro mandarlos de vuelta.","Van dos botines caf\xE9. Les puse papel adentro para que conserven la forma.",i=>{for(let e of So(i,-.882,.319)){x(e,de,0,-.164,-.346,.41,.181,.386,.041),Bs(e,4793649,-.129,.136),Bs(e,dt,-.034,.062,.261),ee(e,qt,[[.014,.246,.581],[.111,.241,.583],[.184,.239,.465,-.093],[.271,.224,.34,-.182],[.399,.204,.284,-.234],[.613,.216,.241,-.273],[.65,.168,.189,-.277],[.618,.154,.183,-.277]],20,2,.72),I(e,5188652,0,.615,-.268,.17,.025,.197),x(e,6960944,0,.648,-.499,.089,.194,.046,.022);for(let t of oe){let n=se(e,t*.197,.388,-.267,.012,t*G/2);x(n,6304818,0,.021,0,.238,.407,.037,.018);for(let s=0;s<5;s++)Ee(n,4597047,(s-2)*.039,.016,.02,.012,.341);ce(n,dt,[[-.139,.215,0],[-.126,-.163,.01],[0,-.191,.019],[.126,-.166,.01],[.132,.21,0]],.009,5)}ce(e,6829357,[[-.211,.106,.347],[-.149,.178,.337],[0,.198,.314],[.149,.176,.337],[.21,.11,.345]],.012)}});On("Gorro con pomp\xF3n","Me sobr\xF3 lana y le hice un pomp\xF3n grandote al gorro. \xBFLo mandamos hoy?","Ya empez\xF3 a helar en el sur. Quiero hacer llegar este gorrito luego.",i=>{ee(i,13780822,[[-.512,.002],[-.5,.56,.492],[-.313,.584,.519],[.015,.552,.51],[.253,.463,.43],[.407,.294,.266],[.49,.001]],28,2);for(let e=0;e<18;e++){let t=e*me/18;ce(i,15751766,[[.573*P(t),-.263,.515*q(t)],[.551*P(t),.019,.507*q(t)],[.451*P(t),.253,.421*q(t)],[.275*P(t),.414,.25*q(t)],[0,.477,0]],.019,6)}ee(i,10101831,[[-.494,.532,.443],[-.526,.587,.519],[-.481,.624,.565],[-.232,.634,.565],[-.203,.543,.469]],28,2);for(let e of[-.445,-.266])ee(i,ae,[[e-.017,.632,.568],[e+.018,.635,.569]],28,1);x(i,dt,0,-.351,.565,.208,.191,.036,.016),Rt(i,8530234,0,-.351,.591,.073,4),I(i,ae,0,.571,0,.217,.233,.217,13);for(let e=0;e<9;e++){let t=2.4*e,n=(e-4)*.045,s=Pn(.031-n*n*.85);I(i,ut,s*P(t),.561+n,s*q(t),.093,.099,.093,9)}});On("Jockey bordado","Pill\xE9 el jockey perdido en el auto. \xBFHay alguna caja que le cuide la visera?","Le bord\xE9 una estrella al jockey. Va de regalo para el paseo del curso.",i=>{ee(i,bn,[[-.264,.579,.588],[-.108,.593,.604],[.147,.547,.57],[.328,.441,.427],[.462,.276,.24],[.508,0]],28,2),I(i,de,0,-.259,0,.58,.043,.586,21),I(i,Re,0,-.224,.68,.517,.061,.427,22).rotation.x=.1,I(i,Re,0,.495,0,.091,.061,.092);for(let t=0;t<6;t++){let n=me*(t+.5)/6;ce(i,5016550,[[.585*P(n),-.214,.59*q(n)],[.564*P(n),.101,.584*q(n)],[.437*P(n),.34,.419*q(n)],[.238*P(n),.471,.202*q(n)],[0,.506,0]],.009,5);let s=se(i,.475*P(n+.525),.286,.472*q(n+.525),0,n+.525,-.54);ke(s,de,0,0,.008,.034,.019,10)}let e=se(i,0,.074,.581,0,0,-.232);ke(e,ae,0,0,0,.184,.061),Rt(e,Re,0,0,.039,.15)});On("Sombrero de paja","Se qued\xF3 este sombrero despu\xE9s de la vendimia. \xBFLo podemos mandar sin aplastarlo?","Va un sombrero tejido a mano. El ala es bien ancha, como para capear el sol.",i=>{ee(i,14984783,[[-.132,.01],[-.091,.637,.584],[-.051,.874,.818],[-.004,.878,.822],[.023,.635,.589],[.032,.489,.456],[.377,.42,.382],[.446,.324,.292],[.435,.211,.19],[.362,.01]],32,2,1,(t,n,s)=>[t,n+.139*t*t,s]);for(let t=0;t<4;t++){let n=.552+.082*t;ee(i,16767109,[[.034-t*.004,n-.012,(n-.012)*.935],[.035-t*.004,n+.012,(n+.012)*.937]],32,1,1,(s,r,o)=>[s,r+.138*s*s,o])}ee(i,12336180,[[.052,.506,.473],[.19,.481,.433]],26,1);let e=se(i,.257,.144,.382,0,.57);for(let t of oe)I(e,Re,t*.104,0,0,.121,.092,.064).rotation.z=.284*t;I(e,He,0,0,.05,.069,.069,.052)});On("Bufanda a rayas","\xBFPuede ir esta bufanda en sobre? La hice larga para darle dos vueltas.","El paquete lleva una bufanda tejida. Alcanc\xE9 a ponerle los flecos anoche.",i=>{for(let e of oe){let t=se(i,e*.189,-.146,e>0?.112:-.066,.234*e),n=e>0?1.13:.873;x(t,Zt,0,.491-n/2,0,.412,n,.154,.061);for(let s=0;s<4;s++)x(t,[He,ae,Ct,ui][s],0,.596-n+.085*s,0,.414,.052,.159,.021);for(let s=-3;s<=3;s++){let r=s*.055,o=.516-n;ce(t,s%2?Ct:Zt,[[r,o,0],[r,o-.067,.009],[r+.037*P(s),o-.181+.016*q(s),0]],.022,6),I(t,Ct,r,o-.095,0,.029,.041,.025,8)}}for(let e=0;e<2;e++){let t=se(i,0,.37+e*.152,.014,-.117+.202*e);qn(t,e?Ct:Zt,0,0,0,.397,.146).scale.y=.83,qn(t,e?ui:He,0,.017,0,.509,.026).scale.y=.91}});On("Mitones de lana","\xBFMe recibe estos mitones? Los un\xED con una tira de lana para que no se pierdan.","Tej\xED el par para el viaje a la nieve. Van a juego con la bufanda que ya mand\xE9.",i=>{for(let e of oe){let t=se(i,.378*e,0,0,-.223*e);I(t,9520562,0,.076,0,.267,.411,.171,18),I(t,9520562,-.236*e,-.024,.013,.112,.231,.104).rotation.z=.417*e,x(t,7550338,0,-.319,0,.441,.264,.304,.086);for(let n of[-.278,-.361])x(t,Wt,0,n,0,.45,.039,.315,.018);Ua(t,ae,0,.104,.166,.147)}ce(i,Gn,[[-.321,-.385,-.058],[-.208,-.529,-.101],[.135,-.592,-.102],[.275,-.425,-.049]],.018)});function Jl(i,e,t,n){ee(i,e,[[-.669,.001],[-.65,.432,.165],[-.552,.473,.202],[-.183,.452,.186],[.332,.467,.188],[.48,.391,.176],[.551,.183,.127],[.524,.094,.089]],24,2,.56),x(i,n,0,-.614,0,.922,.132,.411,.052);for(let s of oe){Qe(i,t,[[s*.328,.327,0,.145,.166],[s*.447,.306,0,.161,.181],[s*.555,.109,-.018,.144,.167],[s*.589,-.147,.01,.14,.144],[s*.641,-.437,.06,.122,.126],[s*.641,-.449,.061,.001]],[0,0,1],14,3);let r=se(i,s*.637,-.431,.066,s*.12);x(r,n,0,0,0,.25,.166,.287,.046)}}On("Poler\xF3n con capucha","Mand\xE9 a estampar un poler\xF3n para la gira. \xBFMe lo puede enviar doblado?","Se qued\xF3 el poler\xF3n en el camar\xEDn. Revis\xE9 el bolsillo y est\xE1 vac\xEDo.",i=>{Jl(i,Ct,Ct,Zt),I(i,Ct,0,.507,-.063,.376,.343,.224,18),I(i,Zt,0,.614,.039,.29,.203,.114,16),ce(i,ui,[[-.114,.427,.178],[-.325,.609,.081],[-.215,.754,.084],[0,.81,.075],[.215,.754,.084],[.325,.609,.081],[.116,.427,.178]],.044,8,3);for(let e of oe)ce(i,ae,[[e*.114,.427,.169],[e*.121,.287,.204],[e*.141,.158,.212]],.014),x(i,He,e*.141,.15,.212,.036,.062,.034,.009);Pt(i,1277818,0,-.348,.196,[[-.315,-.144],[.315,-.144],[.293,-.029],[.224,.137],[-.224,.137],[-.293,-.029]],.027,.017);for(let e of oe)Ee(i,ui,.266*e,-.298,.23,.026,.212,.444*e);Rt(i,He,0,.01,.214,.138,6,.65)});On("Jeans doblados","No le acert\xE9 a la talla del pantal\xF3n. Va para cambio, con la etiqueta puesta.","Estos jeans ya tienen la basta lista. \xBFLos puede mandar de vuelta a la tienda?",i=>{let e=se(i,0,0,0,0,0,-.405);for(let n of oe)x(e,n>0?4550573:2375032,0,n*.027,n*.097,1.092,1.248,.262,.086);x(e,bn,0,.542,.128,1.13,.201,.247,.043);for(let n of[.483,.607])Ee(e,dt,0,n,.255,1.041,.016);for(let n=-1;n<=1;n++)x(e,5537463,.422*n,.541,.261,.069,.226,.056,.018);x(e,qt,.217,.544,.269,.264,.146,.026,.012),zn(e,dt,.217,.567,.291,.151,2,.024);let t=se(e,-.068,-.045,.236,-.075);Pt(t,bn,0,0,.006,[[-.325,.314],[.325,.314],[.289,-.171],[0,-.298],[-.289,-.171]],.028,.008),ce(t,dt,[[-.299,.295,.034],[-.262,-.149,.034],[0,-.26,.034],[.262,-.149,.034],[.299,.295,.034]],.012,5,1);for(let n of oe)ke(t,dt,.265*n,.239,.044,.026,.019,9),Ee(t,dt,n*.125,.034,.041,.259,.018,.328*n),Ee(e,dt,n*.475,-.057,.232,.013,1.006);x(e,de,0,-.506,-.039,1.099,.168,.456,.052),Ee(e,He,0,-.501,.192,1.016,.018)});On("Chaqueta universitaria","Juntamos plata para mandar la chaqueta del curso. \xBFCu\xE1nto sale el env\xEDo?","Las insignias van cosidas a mano. \xBFPuede ir la chaqueta con los broches cerrados?",i=>{Jl(i,9905217,ae,7805760),I(i,4462384,0,.524,0,.19,.034,.128);let e=qn(i,7805760,0,.527,0,.221,.071);e.scale.y=.663;let t=qn(i,ae,0,.556,0,.273,.016);t.scale.y=.714,x(i,11349575,0,-.071,.176,.085,1.121,.057,.024);for(let s=0;s<6;s++)ke(i,ae,0,.394-.191*s,.216,.034,.026,12);for(let s of oe){Ee(i,ae,.294*s,-.339,.199,.059,.316,.43*s);for(let r of[-.464,-.4])x(i,ae,s*.637,r,.071,.256,.024,.292,.011).rotation.z=s*.12;for(let r of[-.639,-.588])Ee(i,ae,.231*s,r,.207,.397,.019)}let n=se(i,.241,.211,.188);Pt(n,ae,0,0,0,[[-.137,.123],[.137,.123],[.118,-.055],[0,-.157],[-.118,-.055]],.032),Rt(n,Re,0,0,.027,.101)});On("Vestido floreado","Termin\xE9 de coser el vestido para la fiesta. \xBFLo manda con el lazo hacia arriba?","El vestido de flores va de regalo. Le guard\xE9 un bot\xF3n de repuesto en el doblez.",i=>{ee(i,3694524,[[-.683,0],[-.666,.653,.283],[-.542,.591,.263],[-.21,.418,.211],[.104,.269,.155],[.305,.348,.178],[.481,.361,.16],[.55,.284,.13],[.552,0]],30,2,.798,(t,n,s,r)=>[t,n,s+.036*Math.max(-n,0)*q(r*10)]);for(let t of oe){I(i,3694524,.369*t,.409,0,.18,.162,.146,16),I(i,ae,.174*t,.511,.127,.168,.102,.051).rotation.z=.448*t,I(i,15090519,.124*t,.058,.163,.127,.088,.077).rotation.z=.313*t;for(let n=0;n<3;n++){let s=-.135-.175*n,r=t*(.142+.211*(n%2));Mo(i,n%2?Wt:ae,r,s,[.186,.19,.266][n],.082)}Mo(i,ae,t*.191,.286,.171,.061)}x(i,Re,0,.066,0,.622,.113,.325,.053),I(i,He,0,.064,.214,.071),I(i,de,0,.551,0,.141,.023,.095),ee(i,ae,[[-.625,.675,.308],[-.593,.653,.299]],30,1,.798,(t,n,s,r)=>[t,n,s+.036*-n*q(r*10)])});On("Calcetines a rayas","Esta vez s\xED encontr\xE9 los dos calcetines. \xBFMe los despacha en el mismo sobre?","Van unos calcetines de lana para el fr\xEDo. Hice el tal\xF3n doble para que duren.",i=>{for(let e of oe){let t=se(i,e*.302,e*.024,-e*.071,-.066*e,-.891);Qe(t,ae,[[0,.671,0,.184,.164],[0,.08,0,.181,.159],[0,-.188,.012,.183,.165],[0,-.272,.241,.169,.161],[0,-.309,.571,.149,.159],[0,-.311,.704,.002]],[1,0,0],16,3);for(let n=0;n<6;n++){let s=.607-.121*n;ee(t,[bn,bn,Re,He,Ct,bn][n],[[s-.044,.167,.197],[s+.054,.168,.191]],16,1)}lt(t,de,0,.661,0,.164,.012).scale.z=1.142,I(t,Re,0,-.218,-.043,.181,.184,.164),I(t,Re,0,-.31,.61,.165,.149,.176)}});On("Jardinera de mezclilla","\xBFPuede mandar esta jardinera? Le cos\xED una flor en el bolsillo.","Ya arregl\xE9 los tirantes de la jardinera. \xBFAlcanzar\xE1 a llegar para el acto?",i=>{x(i,3372193,0,.027,0,.923,.47,.381,.132),x(i,3372193,0,.344,.017,.635,.532,.327,.08);for(let t of oe){let n=se(i,.258*t,-.387,0,.115*t);x(n,3372193,0,0,0,.442,.811,.389,.09),x(n,7978965,0,-.31,0,.47,.184,.427,.074),Ee(n,ae,0,-.31,.214,.348,.013),x(i,4232127,t*.177,.588,0,.127,.521,.259,.04).rotation.z=-.348*t,ke(i,He,.208*t,.528,.194,.052),Ee(i,dt,.306*t,.065,.202,.171,.019,.57*t)}x(i,4298427,0,.307,.187,.331,.256,.069,.031),Mo(i,ae,0,.312,.227,.081),x(i,2708865,0,-.026,0,.941,.099,.397,.034);for(let t of oe)Ee(i,dt,.219*t,-.027,.203,.062,.127)});var Xn=Vr("Juguetes y peluches");function $l(i,e,t,n,s){for(let r of oe)I(i,16741267,r*e,t,n,s,s*.55,s*.36,10)}Xn("Osito de peluche","Este osito me acompa\xF1\xF3 hartos a\xF1os. Ahora le toca viajar a una casa nueva.","El oso lleva un lazo que hice con una cinta de regalo. \xBFLo puede cuidar?",i=>{I(i,12416066,0,-.193,0,.383,.438,.339,18),I(i,16766105,0,-.213,.245,.253,.296,.127,14),I(i,12416066,0,.344,0,.484,.408,.384,20);for(let n of oe)I(i,12416066,.359*n,.634,0,.183,.185,.147),I(i,16766105,.365*n,.646,.091,.119,.115,.06,12),I(i,12416066,.359*n,-.174,.042,.151,.306,.162).rotation.z=.476*n,I(i,12416066,.29*n,-.478,.228,.204,.206,.241),I(i,16766105,.29*n,-.482,.427,.13,.124,.051,12),I(i,Re,.099*n,-.01,.339,.136,.097,.076,12).rotation.z=.266*n;I(i,11742009,0,-.003,.382,.063),qi(i,.183,.399,.353,.047),I(i,16766105,0,.266,.365,.18,.138,.112),I(i,5254439,0,.316,.473,.071,.052,.034,12);for(let n of oe)ks(i,.044*n,.259,.473,.043);for(let n=0;n<3;n++)Ee(i,qt,0,-.163-n*.063,.377,.046,.011,.24)});Xn("Ajolote de peluche","Lo tej\xED mirando una foto de un ajolote. \xBFMe lo env\xEDa con las aletitas hacia arriba?","Este monito rosado es para una sorpresa. Se puede achicar un poco para que quepa.",i=>{I(i,16754877,0,-.185,-.181,.372,.263,.527,18),Qe(i,16754877,[[0,-.214,-.422,.271,.177],[.36,-.17,-.638,.193,.129],[.557,-.057,-.788,.157,.095],[.627,.262,-.84,.002]],[0,1,0],12),I(i,16754877,0,.133,.144,.568,.383,.428,22),I(i,16768223,0,-.167,.205,.24,.201,.189);for(let n of oe){for(let s=-1;s<=1;s++){let r=se(i,n*(.583-.039*Lt(s)),.167+s*.182,.067,n*s*.718);I(r,15092088,0,0,0,.221,.081,.094,12),I(r,Wt,.07*n,.018,.055,.117,.041,.051,9)}for(let s of[-.415,.107])I(i,16754877,.322*n,-.332,s,.129,.189,.157,12).rotation.z=.532*n}qi(i,.232,.174,.533,.049),$l(i,.312,.093,.487,.064),ks(i,0,.113,.573,.102)});Xn("Dinosaurio de felpa","Va un dinosaurio de cuello largo. La cola se puede doblar para cerrar la caja.","Este dinosaurio verde es el \xFAltimo que me quedaba por entregar esta semana.",i=>{let e=se(i,0,0,0,0,-.948);I(e,4501115,0,-.237,0,.337,.318,.531,19),I(e,12709e3,0,-.307,.147,.284,.268,.407,16),Qe(e,4501115,[[0,-.291,-.276,.283],[0,-.378,-.656,.147],[0,-.3,-.916,.068],[0,-.126,-1.06,.002]],[1,0,0],13),Qe(e,4501115,[[0,-.243,.341,.264],[0,.057,.404,.194],[0,.327,.385,.153],[0,.539,.391,.176]],[1,0,0],13);for(let n=0;n<5;n++){let[s,r]=[[.443,.19],[.241,.172],[.029,.079],[.041,-.162],[-.073,-.379]][n],o=se(e,0,s,r,0,0,-1.486+n*.464);I(o,He,0,0,0,.069,.131,.125,10)}for(let n of oe)for(let s of[-.237,.249])I(e,4501115,n*.207,-.482,s,.134,.209,.148),I(e,12709e3,n*.207,-.621,s,.103,.081,.132,10);let t=se(e,0,.533,.483,0,.283);I(t,6735748,0,0,0,.286,.241,.326,18),I(t,13364357,0,-.048,.194,.265,.148,.211,16),qi(t,.152,.088,.253,.042);for(let n of oe)I(t,Zt,.084*n,.016,.37,.022,.017,.015,9);ks(t,0,-.075,.403,.079)});Vr("Hogar y decoraci\xF3n")("Zorrito de cer\xE1mica","Este zorrito va a una exposici\xF3n. \xBFMe ayuda a protegerle las orejas?","Pint\xE9 la cola del zorro a mano. \xBFLe puede poner algo blando alrededor?",i=>{ee(i,Zt,[[-.773,.001],[-.77,.501,.407],[-.744,.537,.449],[-.656,.537,.449],[-.626,.49,.401],[-.625,0]],32,1),ee(i,He,[[-.725,.541,.454],[-.698,.541,.454]],32,1),Qe(i,15291684,[[.027,-.449,-.203,.117],[.284,-.517,-.198,.16],[.474,-.406,-.162,.165],[.527,-.181,-.096,.132],[.502,-.066,-.068,.083]],[0,0,1],14,3),Qe(i,16772550,[[.524,-.208,-.102,.114],[.526,-.151,-.08,.134],[.506,-.011,-.01,.102],[.448,.133,.087,.003]],[0,0,1],14,3);let r=se(i,-.059,0,0);ee(r,15291684,[[-.634,.169,.174],[-.566,.309,.284],[-.366,.309,.279],[-.128,.213,.226],[.07,.206,.197],[.11,.082,.07]],22,2),I(r,16772550,0,-.223,.179,.184,.292,.105,16);for(let a of oe)I(r,10762273,.237*a,-.475,-.016,.147,.17,.186,14),I(r,15291684,.144*a,-.343,.179,.087,.282,.101,14).rotation.z=-.107*a,I(r,4596791,.113*a,-.577,.24,.1,.071,.113,12);let o=se(r,0,.313,0,.081,-.071);for(let a of oe){let c=se(o,.279*a,.255,-.043,-.257*a);ee(c,15291684,[[-.151,.166,.139],[.032,.173,.112],[.214,.084,.073],[.314,.009,.008]],16,2),ee(c,4596791,[[.183,.107,.084],[.297,.051,.043],[.342,.007,.006]],16,2),Pt(c,16772550,0,.001,.098,[[-.099,-.021],[0,.188],[.099,-.021]],.019,.019).rotation.x=-.239}ee(o,15291684,[[-.295,0],[-.263,.198,.197],[-.136,.397,.308],[-.013,.47,.337],[.164,.38,.282],[.276,.227,.162],[.306,0]],26,3);for(let a of oe){let c=se(o,a*.19,-.124,.209,.398*a,-.031*a);I(c,16772550,0,0,0,.23,.116,.119,16),I(o,16772550,a*.184,.133,.263,.042,.022,.026,10).rotation.z=-.32*a}I(o,16772550,0,-.135,.296,.139,.107,.14,15),qi(o,.157,.023,.319,.049,4596791),I(o,4596791,0,-.094,.424,.069,.052,.051,13),I(o,ut,-.021,-.073,.466,.016,.011,.008,8);for(let a of oe)ks(o,.043*a,-.148,.422,.042,4596791);Rt(r,He,0,-.211,.291,.072,4,.384)});Xn("Llama de lana","La compr\xE9 en una feria en el norte. Quiero enviar esta llamita con su mantita.","Es una llama de lana natural. \xBFLe cabe una dedicatoria dentro del paquete?",i=>{let e=se(i,0,0,0,0,-.832);I(e,ae,0,-.172,-.062,.298,.302,.518,18),I(e,ae,0,.14,.308,.183,.441,.186,17),I(e,ut,0,-.016,-.558,.092,.16,.099,12).rotation.x=-.516;for(let n of oe){for(let r of[-.327,.216])lt(e,ae,n*.161,-.454,r,.087,.447,.118,12),I(e,6963251,n*.161,-.666,r,.087,.069,.103,10);let s=se(e,.294*n,-.091,-.094,0,n*G/2);x(s,Re,0,0,0,.439,.378,.082,.04);for(let r of[-.102,.097])Ee(s,He,0,r,.042,.402,.042);Ee(s,Ct,0,0,.052,.133,.133,G/4);for(let r=-2;r<=2;r++)I(s,r%2?Ct:He,.085*r,-.188,0,.041,.064,.044,8)}x(e,Re,0,.041,-.094,.625,.202,.438,.089);let t=se(e,0,.483,.326,0,.506);I(t,ae,0,0,0,.268,.243,.243,18);for(let n of oe){let s=se(t,.149*n,.225,0,-.254*n);I(s,ae,0,0,0,.072,.162,.092,11),I(s,Wt,0,.032,.057,.04,.091,.032,9)}I(t,dt,0,-.056,.202,.142,.105,.094,12),qi(t,.136,.029,.199,.033),I(t,qt,0,-.03,.287,.046,.033,.021,9);for(let n=-1;n<=1;n++)I(t,ut,n*.108,.166,.122,.088,.099,.091,9)});Xn("Pulpito reversible","\xBFPuede dejar el pulpo por el lado feliz para cuando abran la encomienda?","Es reversible. Por dentro trae otra carita, pero as\xED se ve m\xE1s simp\xE1tico.",i=>{for(let e=0;e<8;e++){let t=me*e/8+.391,n=se(i,.43*P(t),-.208,.43*q(t),0,t,.112);I(n,7490760,0,-.056,0,.194,.127,.283,13),I(n,12163583,0,.009,0,.202,.142,.269,13)}I(i,12163583,0,.046,0,.534,.509,.519,21),qi(i,.212,.086,.471,.056),ks(i,0,.049,.524,.099),$l(i,.279,.005,.439,.073),Rt(se(i,-.287,.319,.348,0,-.579,-.537),He,0,0,0,.093)});function Na(i,e,t,n,s,r=de){for(let o of oe){let a=se(i,o*e,t,n,0,o*G/2);ke(a,r,0,0,0,s,s*.675,18),ke(a,ae,0,0,s*.334,s*.633,s*.127,16),ke(a,Re,0,0,s*.429,s*.298,s*.134,12)}}Xn("Avi\xF3n biplano de madera","El avi\xF3n lo tallamos en el taller del barrio. \xBFPuede viajar con la h\xE9lice puesta?","Las dos alas del avioncito est\xE1n reci\xE9n pintadas. P\xF3ngale papel entre medio, porfa.",i=>{let e=se(i,0,0,0,0,-.856),t=se(e,0,0,0,0,0,G/2);ee(t,Re,[[-.873,.01],[-.774,.065],[-.371,.124],[.112,.207],[.473,.188],[.548,.121],[.548,.001]],18,2),I(e,de,0,.161,.028,.116,.06,.153);for(let s of[-.128,.293]){x(e,He,0,s,.148,1.839,.079,.394,.039);for(let r of oe)x(e,Re,.731*r,s,.148,.083,.084,.406,.037)}for(let s of oe){for(let r of[.026,.277])Yt(e,dt,[s*.59,-.112,r],[s*.649,.277,r],.027);Yt(e,de,[s*.091,-.091,.116],[s*.207,-.343,.192],.023)}Na(e,.214,-.321,.194,.137),ke(e,de,0,.001,.513,.184,.169),ke(e,Wn,0,0,.605,.104,.087);let n=se(e,0,0,.664,-.713);for(let s of oe)I(n,dt,0,s*.215,0,.073,.249,.035,12);I(e,Re,0,0,.684,.093),I(e,He,0,.104,-.666,.041,.234,.146,12).rotation.x=-.37,x(e,He,0,.01,-.646,.672,.062,.204,.031)});Xn("Locomotora de juguete","Ya envi\xE9 los vagones la semana pasada. Hoy le toca a la locomotora.","El trencito es de madera. \xBFMe despacha la m\xE1quina con todas sus ruedas?",i=>{let e=se(i,0,0,0,0,-.741);x(e,Re,0,-.251,0,.622,.136,1.349,.047),ke(e,Ct,0,.027,.196,.259,.785,24),ke(e,He,0,.027,.591,.261,.041),ke(e,de,0,.027,.614,.213,.036),ke(e,Re,0,.027,.638,.133,.061),ke(e,ae,0,.027,.68,.071,.055),x(e,bn,0,.138,-.391,.584,.661,.516,.047);for(let t of oe)x(e,ae,.293*t,.236,-.393,.026,.303,.317,.012),x(e,de,.308*t,.236,-.393,.024,.245,.244,.012),Yt(e,dt,[t*.339,-.399,-.354],[t*.339,-.401,.416],.037);x(e,He,0,.476,-.38,.737,.108,.652,.042),lt(e,3555673,0,.404,.411,.079,.355,.156),lt(e,Re,0,.574,.411,.184,.094),lt(e,de,0,.625,.411,.127,.011),I(e,He,0,.278,.058,.11,.113,.11);for(let t=-1;t<=1;t++)Na(e,.304,-.39,.402*t,.18)});Xn("Cami\xF3n tolva","Este camioncito ya dio mil vueltas por el patio. Lo quiero mandar de regalo.","La tolva se levanta de verdad. \xBFMe la deja abajo para cerrar la caja?",i=>{let e=se(i,0,0,0,0,-.681);x(e,de,0,-.166,.014,.617,.151,1.353,.043),x(e,He,0,.069,.448,.664,.601,.471,.074),x(e,3766685,0,.163,.67,.556,.231,.047,.021),Ee(e,Hr,.129,.173,.694,.039,.179,-.385);for(let t of oe){x(e,3766685,.327*t,.172,.459,.025,.242,.312,.012),x(e,ae,t*.241,-.076,.69,.114,.087,.045,.021);let n=se(e,.359*t,.185,-.278,0,t*G/2);x(n,Re,0,0,0,.925,.438,.068,.024);for(let s=-1;s<=1;s++)Ee(n,16747063,.264*s,0,.046,.069,.337,-.27*t,.036)}x(e,Re,0,.006,-.28,.688,.073,.918,.018);for(let t of[-.716,.15])x(e,Re,0,.191,t,.7,.433,.072,.019);x(e,He,0,.377,.446,.714,.069,.549,.034),x(e,Wn,0,-.193,.689,.764,.116,.142,.036),x(e,de,0,-.075,.689,.291,.081,.046,.017);for(let t of[-.489,-.087,.468])Na(e,.335,-.272,t,.186)});Xn("Robot a cuerda","Le di una vuelta a la cuerda y cruz\xF3 toda la mesa. \xBFLo podemos mandar quietito?","Este robot es de colecci\xF3n. Me preocupa la antenita durante el viaje.",i=>{x(i,6798282,0,.326,0,.784,.523,.423,.067),x(i,de,0,.341,.201,.661,.346,.063,.03),qi(i,.148,.371,.232,.066,He);for(let e=-2;e<=2;e++)Ee(i,ae,e*.053,.251,.236,.031,.066);lt(i,de,0,.694,0,.024,.248),I(i,Re,0,.831,0,.084),x(i,2193819,0,-.136,0,.56,.444,.389,.061),x(i,ae,0,-.119,.188,.383,.257,.083,.038);for(let e=-1;e<=1;e++)ke(i,[Re,He,Ct][e+1],.107*e,-.074,.239,.039);zn(i,de,0,-.169,.241,.182,2,.017);for(let e of oe){x(i,Re,.408*e,.32,0,.094,.215,.197,.04);for(let t=0;t<4;t++)lt(i,t%2?Wn:de,.373*e,-.056*t,0,t%2?.082:.077,.061),lt(i,t%2?Wn:de,.155*e,-.341-.065*t,0,t%2?.091:.086,.066);je(i,Re,.376*e,-.32,0,.103,.044,15,G*1.483).rotation.z=-G*.238,x(i,Re,e*.159,-.584,.064,.273,.152,.393,.056)}Yt(i,Wn,[0,-.201,-.179],[0,-.201,-.393],.031);for(let e of oe)je(i,dt,.073*e,-.201,-.39,.071,.026,12)});Xn("Patito de goma","Este patito chilla si uno lo aprieta. Por si acaso suena en el camino.","Traigo un pato amarillo de regalo para la hora del ba\xF1o. \xBFPuede ir en sobre?",i=>{let e=se(i,0,0,0,0,-.712),t=16764194;I(e,t,0,-.149,-.063,.473,.369,.614,21),I(e,t,0,.289,.202,.404,.404,.41,21),I(e,t,0,.014,-.548,.211,.11,.26,13).rotation.x=.541;for(let n of oe){I(e,16755234,n*.395,-.117,-.128,.124,.184,.338,14).rotation.x=.17;let s=se(e,n*.225,.342,.522,0,.573*n);I(s,de,0,0,0,.064,.071,.038,12),I(s,ut,-.012,.021,.031,.019,.019,.012,9)}I(e,14566435,0,.184,.633,.197,.066,.184,15),I(e,16741915,0,.232,.636,.212,.071,.197,15);for(let n of oe)I(e,qt,.071*n,.291,.666,.018,.011,.026,8)});Xn("Caballito balanc\xEDn","Restaur\xE9 este caballito para que lo sigan usando. \xBFLo puede mandar bien afirmado?","El caballito es de madera liviana. Lo \xFAnico largo son los patines de abajo.",i=>{let e=se(i,0,0,0,0,-.832);for(let t of oe){let n=se(e,t*.186,-.454,0,0,t*G/2);ce(n,qt,[[-.866,.173,0],[-.684,.066,0],[0,-.044,0],[.684,.066,0],[.866,.173,0]],.055,9,4);for(let s of oe)Yt(e,dt,[.187*t,-.449,.41*s],[.137*t,-.024,.291*s],.068,.081);for(let s of oe)I(n,qt,.866*s,.173,0,.057)}I(e,dt,0,.02,0,.23,.206,.549,17),x(e,Re,0,.171,.019,.462,.139,.446,.068),Qe(e,dt,[[0,.043,.304,.122],[0,.21,.369,.153],[0,.487,.459,.149]],[1,0,0],13),I(e,dt,0,.501,.559,.162,.168,.274,17).rotation.x=.299;for(let t of oe)I(e,dt,t*.087,.657,.484,.047,.098,.067,11).rotation.x=.388,I(e,de,t*.155,.546,.568,.024,.028,.032,9),Yt(e,Ct,[0,.389,.411],[t*.303,.389,.411],.029),I(e,Re,t*.312,.389,.411,.055),Rt(se(e,.239*t,.151,0,0,t*G/2),ae,0,0,0,.064);for(let t=0;t<5;t++)I(e,8733482,0,.314+t*.062,.224+t*.029,.105,.084,.107,10);Qe(e,8733482,[[0,.096,-.418,.078],[0,.137,-.587,.092],[0,-.029,-.72,.101],[0,-.157,-.717,.003]],[1,0,0],10)});Xn("Torre de argollas","Cont\xE9 dos veces las argollas antes de salir. Van las cinco m\xE1s la base.","Esta torre es para aprender los colores. \xBFPuede envolverla ya armada?",i=>{ee(i,dt,[[-.67,.003],[-.656,.49],[-.573,.581],[-.476,.522],[-.471,.002]],26,2),lt(i,qt,0,.111,0,.096,1.198);for(let e=0;e<5;e++){let t=.449-e*.057,n=e*.211-.378,s=qn(i,[bn,Ct,7716149,He,Re][e],0,n,0,t,.118);s.scale.z=.917}I(i,ae,0,.689,0,.188,.19,.189),qi(i,.067,.721,.167,.028),ks(i,0,.671,.192,.046);for(let e of oe)I(i,dt,.149*e,.827,0,.066,.071,.069,10)});Xn("Cohete de juguete","\xBFLe hacemos un viaje de prueba al cohete? Esta vez por tierra, eso s\xED.","El cohete va para una maqueta del sistema solar. Cu\xEDdele la puntita, porfa.",i=>{ee(i,ae,[[-.462,.175],[-.274,.273],[.108,.312],[.438,.207],[.52,.092]],26,3),ee(i,Re,[[.392,.229],[.441,.218],[.673,.09],[.776,.006]],24,2),qn(i,He,0,.402,0,.228,.019);for(let e=0;e<3;e++){let t=se(i,0,0,0,0,-.096-e*me/3);Pt(t,Re,0,0,0,[[.151,-.133],[.294,-.078],[.451,-.301],[.47,-.574],[.392,-.574],[.194,-.391]],.079,.022)}lt(i,bn,0,-.487,0,.222,.129,.164),lt(i,He,0,-.632,0,0,.237,.164),ke(i,He,0,.133,.307,.174,.056,24),ke(i,de,0,.133,.343,.132,.028,22),ke(i,Hr,0,.133,.366,.107,.025,22),I(i,ut,-.031,.164,.379,.023,.041,.012,10).rotation.z=-.46;for(let e of oe)ke(i,Re,e*.086,-.126,.307,.031,.016,12)});Xn("Cubos del abecedario","\xBFMe env\xEDa estos cubitos? Son las tres primeras letras que aprendimos en casa.","Quiero mandar los bloques de madera del jard\xEDn infantil. Son tres piezas sueltas.",i=>{for(let e=0;e<3;e++){let t=se(i,[0,-.351,.351][e],e?-.314:.371,0,0,[-.143,.076,-.095][e]),n=[Re,bn,Ct][e];x(t,dt,0,0,0,.683,.683,.683,.063);for(let r=0;r<4;r++){let o=se(t,0,0,0,0,r*G/2);if(x(o,n,0,0,.337,.597,.597,.022,.011),r===1)Rt(o,ae,0,0,.359,.212);else if(r>1)ke(o,ae,0,0,.352,.161,.019,16);else if(e===0){for(let a of oe)Ee(o,ae,.084*a,0,.357,.081,.424,.374*a);Ee(o,ae,0,-.066,.358,.176,.066)}else if(e===1){Ee(o,ae,-.121,0,.368,.087,.424);for(let a of oe){let c=je(o,ae,.043,.088*a,.37,.088,.036,12,G);c.rotation.z=-G/2}for(let a=-1;a<=1;a++)Ee(o,ae,-.036,a*.176,.368,.159,.069)}else je(o,ae,0,0,.359,.166,.046,19,1.571*G).rotation.z=.214*G}let s=se(t,0,.342,0,0,0,-G/2);Rt(s,n,0,0,0,.183,4)}});Xn("Velero en miniatura","El velero tiene una base para que no se vuelque. \xBFLo puede mandar con ella?","Lo hice a escala con madera de balsa. Ojal\xE1 llegue con las velas bien estiradas.",i=>{x(i,qt,0,-.512,0,1.083,.09,.44,.039);for(let e of oe)x(i,dt,.322*e,-.411,0,.084,.165,.234,.029);ee(i,bn,[[-.391,.01],[-.354,.515,.17],[-.274,.646,.221],[-.081,.808,.279],[-.055,.75,.233],[-.053,0]],24,1,.65),ee(i,ae,[[-.19,.723,.26],[-.138,.777,.281]],24,1,.648),lt(i,qt,.049,.399,0,.021,1.052,.021,10),Pt(i,ae,0,0,0,[[-.617,.034],[.003,.034],[.003,.776]],.031),Pt(i,He,0,0,0,[[.098,.064],[.566,.064],[.098,.667]],.03),Pt(i,Re,0,0,0,[[-.236,.856],[.04,.784],[.04,.91]],.021),Rt(i,Re,-.19,.236,.023,.121),Yt(i,qt,[-.666,.019,.02],[.611,.019,.02],.021);for(let e=-2;e<=2;e++)ke(i,He,e*.204,-.234,.242-.01*e*e,.026,.047,10)});var jn=Vr("Deportes");function Gd(i){let e=[],t=(1+Pn(5))/2;for(let o of oe)for(let a of oe)e.push(Te(0,o,a*t),Te(o,a*t,0),Te(a*t,0,o));let n=[],s=[];e.forEach((o,a)=>{let c=o.clone().normalize(),l=Te(1,.2,.3).cross(c).normalize(),u=c.clone().cross(l),f=e.filter(p=>Math.abs(p.distanceTo(o)-2)<1e-4),h=p=>Math.atan2(p.dot(u),p.dot(l));f.sort((p,m)=>h(p)-h(m));let d=f.map(p=>o.clone().lerp(p,1/3));for(let p=0;p<5;p++){if(e.indexOf(f[p])>a){let g=[d[p],o.clone().lerp(f[p],.6666666666666666)];ce(i,6648715,Array.from({length:6},(_,v)=>g[0].clone().lerp(g[1],v/5).setLength(.547).toArray()),.008,5,1)}let m=4;for(let g=0;g<=m;g++){let _=n.length/3;for(let v=0;v<=g;v++){let b=d[p].clone().lerp(d[(p+1)%5],v/(g||1));n.push(...o.clone().lerp(b,g/m).setLength(.556).toArray());let y=_+v;g<m&&s.push(y,y+g+1,y+g+2),v<g&&g<m&&s.push(y,y+g+2,y+1)}}}});let r=new bt;r.setAttribute("position",new Ze(n,3)),r.setAttribute("normal",new Ze(n.map(o=>o/.556),3)),r.setIndex(s),Pe(i,r,de)}jn("Pelota de f\xFAtbol","Esta es la pelota de la final. Quedamos en mand\xE1rsela al equipo que gan\xF3.","Traigo un bal\xF3n para la escuela de f\xFAtbol. \xBFSe puede mandar inflado?",i=>{let e=se(i,0,0,0,.193,.104,.316);I(e,ut,0,0,0,.549,.549,.549,31),Gd(e)});jn("Bal\xF3n de b\xE1squetbol","\xBFHay espacio para este bal\xF3n? Es para el primer entrenamiento de b\xE1squet.","La pelota naranja qued\xF3 en la cancha despu\xE9s del partido. Quiero devolverla.",i=>{let e=se(i,0,0,0,-.253,.088,-.239);I(e,14838055,0,0,0,.552,.552,.552,31),qn(e,4270389,0,0,0,.552,.014,38),je(e,4270389,0,0,0,.552,.014,38).rotation.y=G/2;for(let t of oe){let n=Array.from({length:49},(s,r)=>{let o=r*me/48,a=.174+.224*q(o)**2,c=Pn(.552**2-a*a);return[a*t,c*P(o),c*q(o)]});ce(e,4270389,n,.014,6,1)}});jn("Pelota de rugby","Volvi\xF3 el campeonato de rugby y quiero mandar el bal\xF3n al club antes del s\xE1bado.","Es la pelota ovalada del entrenamiento. Le marqu\xE9 el lado de la costura.",i=>{let e=se(i,0,0,0,.319,.024);I(e,11421993,0,0,0,.863,.477,.477,30);for(let n of oe){let s=se(e,0,0,0,-G/2);ee(s,ae,Array.from({length:5},(r,o)=>{let a=n*.521+(o-2)*.023;return[a,.482*Pn(1-(a/.863)**2)]}),24,1)}ce(e,6695720,Array.from({length:28},(n,s)=>{let r=s*me/27;return[.864*q(r),0,.477*P(r)]}),.014,7);for(let n=-3;n<=3;n++){let s=.093*n,r=.484*Pn(1-(s/.863)**2);ce(e,ae,[[s,-.087,r-.017],[s,0,r+.017],[s,.087,r-.017]],.018,7)}});function Wd(i,e,t=.431,n=.052){lt(i,e,0,-.471,0,n,t,n,12);for(let s=1;s<=5;s++)lt(i,5332341,0,-.471+t*(.5-s/6),0,n+.004,.014,n+.004,12).rotation.z=.18;lt(i,Re,0,-.471-t*.5,0,n*1.174,.056)}jn("Raqueta de tenis","Reci\xE9n le cambi\xE9 las cuerdas a la raqueta. Va con una pelota para estrenarla.","Ya pas\xF3 el abierto del club. Necesito devolver esta raqueta prestada.",i=>{let e=se(i,0,0,0,-.458);je(e,de,0,.343,0,.371,.044,30).scale.x=.823,je(e,12840259,0,.343,.018,.398,.016,30).scale.x=.823;for(let n=-5;n<=5;n++){let s=n/6,r=.369*Pn(1-s*s);Ee(e,12767710,.302*s,.343,.004,.009,2*r),Ee(e,Wn,0,.343+.369*s,-.004,1.64*r,.009)}for(let n of oe)Yt(e,de,[0,-.28,0],[n*.211,.056,0],.039,.028);Wd(e,de);let t=se(i,.367,-.329,.066,-.355);I(t,13233205,0,0,0,.165,.165,.165,18);for(let n of oe)ce(t,ut,Array.from({length:19},(s,r)=>{let o=r*me/18,a=.074+.055*q(o)**2,c=Pn(.165**2-a*a);return[n*a,c*q(o),c*P(o)]}),.008,6)});jn("Paletas de ping-pong","Les mandamos dos paletas de ping-pong para inaugurar la mesa nueva.","La pelotita se pierde al tiro. \xBFLa puede guardar junto a las paletas?",i=>{for(let e of oe){let t=se(i,.263*e,.044*e,-.127*e,e*.542);ke(t,dt,0,.195,0,.375,.102,28).scale.y=1.052;for(let n of oe)ke(t,e*n<0?Re:de,0,.201,.061*n,.362,.024,26).scale.y=1.038;x(t,dt,0,-.372,0,.178,.542,.133,.047),x(t,qt,0,-.38,0,.16,.541,.153,.041),Ee(t,ae,0,-.391,.077,.038,.442)}I(i,16752434,0,.436,.227,.117,.117,.117,17)});jn("Skate con ruedas verdes","Lo arm\xE9 el fin de semana. \xBFEl skate se puede mandar con las ruedas puestas?","La tabla tiene un dibujo por debajo. Me gustar\xEDa que viaje envuelta en cart\xF3n.",i=>{let e=se(i,0,0,0,.431,0,.098),t=se(e,0,0,0,0,0,-.337);x(t,dt,0,0,0,1.376,.463,.081,.039),x(t,Gn,0,0,.042,1.335,.458,.025,.011),x(t,3617349,0,0,-.043,1.335,.458,.025,.011);for(let n of oe){let s=se(t,.65*n,0,.012,0,.221*n);ke(s,dt,0,0,0,.232,.08,22),ke(s,Gn,0,0,.041,.226,.026,22),ke(s,3617349,0,0,-.045,.227,.02,22),x(t,de,n*.493,0,.092,.18,.262,.093,.031),lt(t,Wn,n*.493,0,.176,.046,.608);for(let r of[-.223,.223])lt(t,8777072,n*.493,r,.176,.116,.136),lt(t,de,n*.493,r*1.244,.176,.063,.049)}Rt(t,Re,0,0,.071,.203,8,.63),Rt(t,ae,0,0,.091,.132,4);for(let n of oe)for(let s=0;s<3;s++)Ee(t,Wt,n*.279,(s-1)*.079,.063,.152-.053*Lt(s-1),.028)});jn("Pat\xEDn de cuatro ruedas","El otro pat\xEDn lleg\xF3 bien. Este se qued\xF3 en la pista y me lo encargaron por ac\xE1.","\xBFMe recibe un pat\xEDn suelto? Va para que le ajusten las ruedas de atr\xE1s.",i=>{let e=se(i,0,0,0,0,-.937);x(e,de,0,-.094,0,.388,.116,.934,.052);for(let t of[-.347,.343])Na(e,.206,-.191,t,.151,Wt);Bs(e,13191545,-.067,.114),ee(e,ut,[[.037,.259,.581],[.144,.241,.567],[.221,.242,.456,-.101],[.321,.217,.332,-.212],[.483,.226,.266,-.267],[.689,.246,.273,-.275],[.716,.197,.224,-.275],[.66,.175,.186,-.275]],20,2,.717),I(e,de,0,.667,-.282,.199,.061,.227),x(e,Wt,0,.393,.039,.239,.617,.102,.046).rotation.x=-.567,Zl(e,Gn,5,.266,.312,.069,.066,.142);for(let t of oe){let n=se(e,t*.227,.441,-.274,0,t*G/2);ke(n,ui,0,0,.009,.142,.029),Rt(n,Gn,0,0,.032,.105)}ee(e,Wt,[[.633,.249,.281,-.275],[.689,.252,.282,-.275],[.703,.234,.273,-.275]],20,1,.717),Yt(e,Gn,[0,-.031,.446],[0,-.221,.649],.06,.091),I(e,Wt,0,-.226,.65,.112,.072,.119)});jn("M\xE1scara de buceo","\xBFMe manda la m\xE1scara y el tubo juntos? Quedaron en la mochila despu\xE9s de la playa.","Antes de traer los lentes de buceo los enjuagu\xE9 bien. Ya no tienen sal.",i=>{let e=se(i,-.101,-.148,0);for(let n of oe){let s=se(e,.297*n,0,0,.076*n,.146*n);x(s,de,0,0,-.016,.608,.502,.256,.106),x(s,Ct,0,0,.081,.577,.476,.159,.078),x(s,6539746,0,0,.149,.478,.356,.078,.039),Ee(s,11333363,-.092,.029,.192,.04,.237,-.415),Ee(s,ut,-.039,.056,.192,.016,.176,-.415),x(s,He,.301*n,0,-.09,.1,.211,.189,.043)}Pt(e,de,0,-.159,.179,[[-.112,-.129],[.112,-.129],[.051,.129],[-.051,.129]],.134,.03),x(e,Ct,0,.161,.135,.192,.102,.084,.039),ce(e,de,[[-.576,0,-.108],[-.526,0,-.504],[0,0,-.628],[.526,0,-.504],[.576,0,-.108]],.048),ce(e,1686968,[[.391,-.497,.016],[.561,-.58,.017],[.789,-.456,.017],[.742,.288,.017],[.841,.817,.017]],.066,10,5);let t=se(e,.831,.754,.019,-.185);lt(t,He,0,0,0,.084,.229),lt(t,de,0,.115,0,.066,.014),x(e,de,.384,-.478,.016,.187,.117,.211,.056)});jn("Tabla de surf","Se viene el campeonato y la tabla sigue ac\xE1. \xBFTienen espacio en el cami\xF3n de hoy?","Ya le saqu\xE9 la pita a la tabla. Quiero proteger bien la punta para el viaje.",i=>{let e=se(i,0,0,0,-.537);ee(e,16766285,[[-.963,.001],[-.94,.17,.047],[-.733,.231,.064],[-.324,.292,.076],[.211,.296,.081],[.616,.222,.072],[.875,.111,.04],[.982,.005]],22,2),ce(e,Re,[[0,-.949,.024],[0,-.705,.065],[0,.218,.081],[0,.641,.072],[0,.963,.011]],.018,7,4);for(let t=0;t<3;t++){let n=-.447+t*.143;for(let s of oe)Yt(e,[Re,ae,Ct][t],[0,n,.081],[s*.271,n+.136,.019],.044,.046)}ke(e,Re,0,.471,.068,.143,.035),Rt(e,ae,0,.471,.094,.096,6);for(let t of oe){let n=se(e,.113*t,-.67,-.054,0,G/2);Pt(n,Zt,0,0,0,[[0,.139],[.084,.087],[.146,-.088],[.111,-.081],[0,-.019]],.023)}});jn("Volante de b\xE1dminton","Me encargaron un volante de plumas para probar en el torneo de b\xE1dminton.","\xBFLe encuentra una cajita angosta? Las plumas del volante se doblan f\xE1cil.",i=>{let e=se(i,0,0,0,.411);I(e,ut,0,-.457,0,.207,.224,.207,16),lt(e,ae,0,-.371,0,.208,.192,.208),lt(e,bn,0,-.306,0,.213,.074);for(let t=0;t<14;t++){let n=se(e,0,0,0,0,t*me/14);Yt(n,15124119,[0,-.292,.166],[0,.594,.478],.014,.01,6);let s=se(n,0,.316,.373,.043,.331,.344);Pt(s,t%2?16775656:15201279,0,0,0,[[-.056,-.246],[.063,-.246],[.12,.216],[.064,.356],[-.029,.367],[-.106,.272]],.016,.007),Ee(s,13950180,0,.018,.017,.011,.56)}for(let t of[-.153,-.051,.059])qn(e,9950270,0,t,0,.271+.346*t,.015,21)});jn("Monopat\xEDn","Quiero mandar este scooter a la casa de la playa. Se le puede bajar el manubrio.","El monopat\xEDn es de los que se impulsan con el pie. \xBFMe lo reciben armado?",i=>{let e=se(i,0,0,0,0,-1.204);x(e,Ct,0,-.491,-.074,.283,.079,1.121,.036),x(e,de,0,-.454,-.067,.239,.037,.816,.016);for(let t of[-.658,.529]){let n=se(e,0,-.588,t,0,G/2);ke(n,de,0,0,0,.162,.086,24);for(let s of oe)ke(n,He,0,0,s*.043,.118,.026,19),ke(n,de,0,0,s*.062,.054,.031,16)}for(let t of oe)Yt(e,Ct,[t*.076,-.583,.526],[t*.076,-.264,.467],.029),Yt(e,Wn,[t*.078,-.581,-.664],[t*.078,-.477,-.492],.033);Yt(e,Ct,[0,-.476,.229],[0,-.292,.469],.069),Yt(e,Wn,[0,-.326,.471],[0,.786,.349],.039),Yt(e,Ct,[0,-.309,.484],[0,.219,.408],.059),Yt(e,de,[-.431,.753,.349],[.431,.753,.349],.032);for(let t of oe)Yt(e,Re,[t*.213,.753,.349],[t*.441,.753,.349],.052);I(e,He,0,.751,.349,.065)});jn("Guante de b\xE9isbol","Pill\xE9 este guante de zurdo y quiero mandarlo antes de la pr\xE1ctica de b\xE9isbol.","La pelota va metida adentro del guante para que el cuero tome forma.",i=>{let e=se(i,0,0,0,-.084);I(e,qt,0,-.159,0,.494,.456,.213,17),I(e,7550246,0,-.024,.101,.376,.354,.149,16);for(let n=0;n<4;n++){let s=-.167+n*.197,r=[.285,.324,.283,.2][n],o=se(e,s,r,0,.284-.234*n);I(o,13397559,0,0,0,.139,.386,.156,14),ce(o,16760180,[[.076,-.139,.091],[.089,.114,.118],[.069,.298,.059],[0,.347,.064],[-.071,.281,.077],[-.094,.116,.107]],.014,6);for(let a of[.158,.23])ce(o,6697244,[[-.114,a,.066],[0,a,.15-.179*a],[.115,a,.066]],.017,5)}I(e,13132075,-.478,.012,.044,.161,.384,.174).rotation.z=.532;for(let n=0;n<3;n++)Yt(e,8929569,[-.551,.104+.082*n,.051],[-.154,.169+.09*n,.103],.043);x(e,13992002,0,-.453,.133,.694,.214,.239,.091),x(e,7550246,0,-.464,.253,.359,.149,.035,.017),Rt(e,He,0,-.464,.274,.063);let t=se(e,-.073,-.007,.302,-.344);I(t,ut,0,0,0,.242,.242,.242,19);for(let n of oe){let s=Array.from({length:9},(r,o)=>{let a=(o-4)*.043,c=n*(.094+a*a*2.15),l=Pn(.243**2-a*a-c*c);return[c,a,l]});ce(t,Re,s,.008,6);for(let[r,o,a]of s)Ee(t,Re,r,o,a,.041,.012,.443*n)}});jn("Medalla de la corrida","Alguien se qued\xF3 sin medalla al cruzar la meta. \xBFPodemos mandarle esta?","Esta medalla es de mis primeros diez kil\xF3metros. Quiero enviarla de recuerdo.",i=>{for(let s of oe){let r=se(i,.176*s,.334,.029*s,-.368*s);x(r,bn,0,0,0,.241,.969,.038,.014),Ee(r,ae,-.066*s,0,.02,.059,.96),Ee(r,Re,.049*s,0,.02,.077,.962)}je(i,13993241,0,-.096,0,.085,.027,18),ke(i,13993241,0,-.432,0,.392,.105,34),ke(i,He,0,-.432,.051,.374,.042,32),je(i,16767847,0,-.432,.078,.316,.021,27);let t=se(i,0,-.432,-.052,0,G);je(t,He,0,0,0,.292,.021),Rt(t,ae,0,0,.007,.197,5);let n=[[-.116,.086],[-.036,.168],[.054,.168],[.054,-.113],[.128,-.113],[.128,-.178],[-.116,-.178],[-.116,-.113],[-.036,-.113],[-.036,.057],[-.077,.019]];Pt(i,13993241,0,-.44,.091,n,.031,.006),Pt(i,ae,0,-.419,.126,n,.021);for(let s of oe)Rt(i,ae,s*.213,-.432,.097,.064)});jn("Copa del campeonato","La copa se qued\xF3 en la sede despu\xE9s de la premiaci\xF3n. Hay que mandarla al club.","\xBFPuede envolver las dos asas del trofeo? Tiene que llegar entero para la foto.",i=>{x(i,de,0,-.629,0,.841,.124,.623,.044),x(i,4927553,0,-.463,0,.722,.256,.526,.048),x(i,He,0,-.456,.263,.514,.157,.046,.021),zn(i,8012064,0,-.431,.291,.321,2,.027),ee(i,He,[[-.349,.305],[-.303,.324],[-.257,.196],[-.177,.108],[-.052,.107],[.024,.249],[.119,.342],[.334,.401],[.618,.439],[.626,.411],[.224,.31],[.181,.001]],30,2),qn(i,16770421,0,.607,0,.432,.037),qn(i,15307299,0,-.128,0,.112,.029);for(let n of oe)ce(i,15307299,[[.384*n,.458,0],[.607*n,.499,0],[.669*n,.397,0],[.566*n,.208,0],[.321*n,.108,0]],.049,9,4);let t=se(i,0,.308,.389,0,0,.175);ke(t,15307299,0,0,0,.182,.052),Rt(t,ae,0,0,.037,.139)});jn("Casco de bicicleta","El casco qued\xF3 colgando en el bicicletero. \xBFMe lo puede despachar aparte?","Va un casco nuevo para la cicletada del domingo. Trae la hebilla abrochada.",i=>{let e=se(i,0,0,0,0,-.571);ee(e,de,[[-.134,.012],[-.129,.51,.633],[-.047,.531,.662],[.227,.414,.556],[.341,0]],28,2),ee(e,15816236,[[-.091,.504,.663],[.016,.548,.702],[.258,.48,.601],[.444,.299,.412],[.523,0]],30,3);for(let t of oe){let n=se(e,t*.449,.129,0,0,t*G/2,-.32);for(let r=-1;r<=1;r++)I(n,de,r*.211,.036,.043-.022*r*r,.081,.152,.037,10).rotation.z=-.53*t;let s=se(e,t*.209,.424,0,0,0,-.032);for(let r of[-.222,.212])I(s,de,0,.022,r,.082,.047,.201,12).rotation.x=.86*r;ce(e,de,[[t*.419,-.059,.279],[t*.367,-.306,.129],[t*.291,-.552,.071],[0,-.626,.014]],.029,7),Yt(e,de,[t*.404,-.061,-.311],[t*.331,-.43,.103],.028)}x(e,He,0,-.611,.023,.214,.127,.139,.031),I(e,de,0,-.046,.594,.439,.046,.26,17).rotation.x=.075,Ee(e,ae,0,.091,.685,.174,.043)});var qd=[...Aa,...Ra,...Da];function Fa(i,e=.38,t=.3,n=.25){let s=be(null,qd[i].nombre),r=i<68?Hl(i):i<134?ql(i-68):Yl(i-134);Ei(r);let o=new ts().setFromObject(r,!0),a=o.getCenter(Te()),c=o.getSize(Te()),l=Math.min(e/c.x,t/c.y,n/c.z),u=be(s,"Ajuste");return u.add(r),u.position.set(-a.x*l,-o.min.y*l,-a.z*l),u.scale.setScalar(l),s.userData.medidas=c.multiplyScalar(l),s}function Kl(i,e){let t=(i+e*30)*37%200;return t===0?68:t===68?0:t===37?134:t===134?37:t}var ti=.13,za=1.22,Xd=1.73,Oa=1.3,eu=(i,e)=>i/e-Math.floor(i/e);function Ql(i,e,t,n,s){let r=e.clone().sub(i),o=Ke(.001,r.length());r.multiplyScalar(1/o);let a=(t*t-n*n+o*o)/(2*o),c=Pn(Ke(0,t*t-a*a));return s.addScaledVector(r,-s.dot(r)).normalize(),i.clone().addScaledVector(r,a).addScaledVector(s,c)}var jd=[[[0,0,0],[.14,.49,1],[.22,.21,.15],[.32,.84,0],[.45,0,0],[.76,.71,0],[.89,.23,0],[1.02,.78,.16],[1.17,.12,0],[1.31,.62,.8],[1.45,0,0],[1.6,.64,0],[1.75,.14,0],[1.87,.75,.62],[2.04,.24,0],[2.19,.51,0],[2.34,0,0],[2.9,0,0],[3.05,.7,.65],[3.23,.25,.3],[3.35,.81,0],[3.56,.04,0],[3.69,.66,.22],[3.82,.2,.2],[3.94,.47,.9],[4.11,0,0],[4.8,0,0]],[[0,0,0],[.17,.66,.88],[.28,.29,.23],[.46,.55,.05],[.59,0,0],[.72,.84,0],[.89,.28,.77],[1.03,.59,.33],[1.24,0,0],[1.32,.3,.18],[1.58,.76,0],[1.72,.21,.23],[1.9,.68,.76],[2.03,.23,0],[2.22,.81,.1],[2.39,0,0],[2.8,0,0],[3,.8,.24],[3.24,.14,0],[3.38,.78,.75],[3.51,.16,.42],[3.7,.62,0],[3.94,0,0],[4.8,0,0]]];function Yd(i,e){let t=eu(e+(i?.56:.12),4.5)*4.8,n=jd[+i],s=1;for(;n[s][0]<t;)s++;let r=n[s-1],o=n[s],a=Xe((t-r[0])/(o[0]-r[0]));return[_t(r[1],o[1],a),_t(r[2],o[2],a),P(t*7+.3)*Xe(t*6)*Xe((4.27-t)*3)]}function tu(i=0,e={}){let t=e.oficio==="vero";t&&(e={...e,oficio:"operador"});let n={...$0(+i,e.variante||0),oficio:e.oficio,medio:e.medio,lejano:e.lejano};t&&(n.guia=!0,n.pelo="#432926",n.colores.skin="#e9a576");let s=t?"Ver\xF3nica Soto":e.oficio==="libreria"?"L\xEDa":e.oficio==="operador"?n.nombrePersonal:n.nombre,r=n.hombre,o=be(null,s),a={...n.colores,perfil:n},c=be(o,"Torso"),l=Ol(c,r,a.skin,n);ho(a)?_l(c,r,a):El(c,r,a);let u=[-1,1].map(_=>{let v=be(o,"Tobillo"+_);return Al(v,_,r,a),{d:_,ankle:v,leg:j0(o,!1,_,r,a),arm:j0(o,!0,_,r,a),...va(o,_,e.oficio==="operador"?"#1f3649":a.skin,e.oficio==="operador")}}),f=e.juego?be(o):Cl(o),h=e.juego?be(o):Fa(e.id??Kl(+i,n.variante));e.juego||o.add(h);let d=h.userData.medidas||Te(),p=d.x<.22;Ei(o),o.scale.set(n.ancho,n.alto,n.ancho).multiplyScalar(e.juego?.957:1);let m=kl(o,n);function g({identidad:_=o,time:v=0,cycle:b=0,walk:y=1,box:R=0,own:L=0,talk:C=0,mood:T=[0,0,0],look:M=0,sit:E=0,pitch:S=0,manos:A=null,apoyo:w=null,run:D=0,forward:O=1,side:Y=0,carga:te=0,emote:W=null,voz:j=null}={}){let Z=e.oficio==="operador"&&!te&&!R&&!L&&!w&&!A?.[1]&&!A?.[-1]&&W,H=Z&&Il(Z),K=v*me/18,ie=me*b,pe=R+(r?.58:.83)*L,Ge=R+L+te,[nt,Ue,st]=T,[ot,vt,qe]=j||Yd(r,v),ne=P(2*ie-G*.5),le=P(ie),fe=P(K*(r?6:7)),Ae=(.025*le*y+.01*(1-y)*P(4*K))*(r?1.16:1)+ti*(.012*P(ie-.22)*y+.015*P(K*3-.72)*(1-y)),z=.795+y*(-.014+.012*ne)-pe*.014-E*.31+za*.006*P(K*5-.4)+y*ti*(.005*P(ie*2-2)+.002*P(ie*4-.56)),$=y*.126*q(ie-.09)*(1-.53*Ge)+ti*y*.058*q(ie+.16),re=.038*y-.056*pe+.012*fe+C*.017*qe+Ue*.068+(H?.lean||0)+ti*(y*.014*P(2*ie-.8)+.014*pe)+za*.009*P(K*5),ve=-(r?.105:.137)*y*q(ie-.28)*(1-.74*Ge)+.033*P(K*6)*(1-Ge)+ti*(.043*y*q(ie-.77)*(1-.71*Ge)+.027*P(K*5-.29)*(1-y));c.position.set(Ae,z+.004*fe+(H?.lift||0),-.008*pe),c.rotation.set(re,ve,-Ae*.8+.013*qe*C,"YXZ"),c.updateMatrix(),l.pivot.position.set(0,.59+.004*fe,.013),l.pivot.rotation.set(-S*.48-re*.63+.013*ne*y+.018*P(K*6)+.034*qe*C+.067*Ue-.045*st+.016*ot*C,M+.071*P(K*4)+.042*q(K*6)-.74*ve+.079*qe*C,-.022*P(6*K)+.024*le*y+.052*nt+.07*st);let U=Xd*(1-(Z?.w||0));if(l.pivot.rotation.y+=U*(.095*P(K*3-.18)+.027*P(K*7)+.084*Xe((P(K*4+.55)-.6)*3))*(1-.61*Ge)-ve*.08,l.pivot.rotation.x+=U*(.018*P(K*7)+C*(.038*P(K*10-.42)+.018*P(K*16))),l.pivot.rotation.z+=U*.032*P(K*4-.71),H){l.pivot.rotation.x+=H.nod+S*.48*Z.w,l.pivot.rotation.y+=H.yaw,l.pivot.rotation.z+=H.roll,l.pivot.updateMatrix(),l.head.updateMatrix();let X=_t(nt,1,H.smile),ue=H.laugh||C;l.act(v,[X,H.frown,st],ue,H.beat,H.laugh?.28+.44*H.beat:ot,H.laugh?.05:vt,M)}else l.act(v,T,C,qe,ot,vt,M);let F=(z-.787)*.82+.004*fe+.006*P(2*ie-.84)*y,N=Te(Ae*.72,1.045+F,.375+re*.24+.011*y*P(ie)),B=Te((p?.136:0)+Ae,.987+F,.341+re*.22);function k(X,ue,pt){ue.y+=.006*za*P(K*5+.6)+.006*y*ti*P(ie*2-1.88),ue.z-=.011*y*ti*q(ie*2-.83),ue.x+=.009*ti*P(ie-.7)*y;let We=Xe((pt-.48)/.52);X.visible=We>.005,X.position.copy(ue),X.position.y-=.15*(1-We),X.rotation.set(.02*P(K*5)+.019*y*ne,ve*.52,.013*le*y),X.rotation.y+=ti*.023*P(2*ie-.51)*y,X.scale.setScalar(Ke(1e-4,We)),X.updateMatrix()}k(f,N,R),k(h,B,L);let Q=h.getObjectByName("Hojas");Q&&Q.rotation.set(.07*y*P(ie*2-.62),.02*P(K*6),.062*y*q(ie)+.025*P(K*9));for(let{d:X,ankle:ue,leg:pt,arm:We,grip:ft,wrist:at}of u){let Mn=eu(b+(X===1?0:.5),1),sn=.58,rn=hn((Mn-sn)/(1-sn)),xs=(e.juego?.311+D*.093:r?.232:.211)*(1-.15*pe),gs=-2*(1-sn)/sn,_s=Mn<=sn?1-2*Mn/sn:-1+2*Xe(rn)+_t(-.22*P(me*rn),gs*rn*(rn-1)*(2*rn-1),Oa),Xt=P(G*rn),ii=Xe((Mn-.39)/.19)*(1-Xe(rn/.57)),fi=1-Xe(Mn/.11)+Xe((rn-.65)/.35),Gt=Xt*Xt*(1.04+.22*q(G*rn)),on=y*_t(ii*.39+.225*Xt*q(G*rn)-.177*fi,.36*ii+.165*P(me*rn)-.15*fi,Oa),Yi=.096+y*Ke(0,_t(Xt,Gt,Oa))*(.077+.027*(1-pe))+(.096*(q(on)-1)+Ke(0,P(on)*.178,-P(on)*.09))*(r?1.06:1),Xr=X*((r?.122:.107)+.012*Xt*y+.011*Gt*y*Oa);ue.position.set(Xr-Y*xs*_s*y,Yi,xs*_s*y*O+.016*X*(1-y)+E*.389),ue.rotation.set(on,X*(.09+.053*(1-y)),X*.02*Xt*y,"YXZ");let Bi=Te(Ae+X*.102,z-.006+X*.01*le*y,$*X*.148),vs=Ql(Bi,ue.position,.357,.347,Te(.14*X,0,1));pt(Bi,vs,ue.position);let ys=Te(X*(r?.231:.211),.398,.004).applyMatrix4(c.matrix),si=-X*q(ie-.36),Ot=Te(Ae+X*(r?.33:.307),z-.068+.034*y*si*si+.01*fe,.056+.183*y*si);Ot.x+=X*ti*(.018*y*si*si+.007*P(K*4+X)),Ot.y+=ti*.046*y*si*si+.012*za*P(K*5+X*.34),Ot.z+=ti*(y*(-.04*X*q(ie-.76)+.037)+.016*P(K*4-.37+X));let Sn=(.43+.33*P(10*K)+.135*qe+.07*P(K*7))*C*(1-.56*y),Tn=hn((X===-1?Sn:.18*Sn)+st*.52+.15*nt*C+Ue*(X===1?.51:.16));Ot.lerp(Te(Ae+X*.327,1.158+.115*st+.052*qe,.351),Tn);let ri=Te(X*.271,-.026,-.076).applyMatrix4(f.matrix),bs=p?Te(-.007,-.04,-.051):Te(X*d.x*.353,-.035,-.071);bs.applyMatrix4(h.matrix);let Hs=L*(p&&X<0?0:1),hr=R>0&&Hs>0,dr=hr?R:Xe(R/.93),Zi=hr?Hs:Xe(Hs/.93),ki=1-dr-Zi;ri.x+=X*.105*(1-f.scale.x),p||(bs.x+=X*.09*(1-h.scale.x));let Vi=Ot.clone().multiplyScalar(ki).addScaledVector(ri,dr).addScaledVector(bs,Zi),Gs=A?.[-X];if(Gs){let Wa=Gs.pos;if(Vi.set(-Wa[0]/o.scale.x,Wa[1]/o.scale.y,-Wa[2]/o.scale.z),Vi.z-=.044,w){let[xu,gu,_u]=w.center;Vi.set((-xu+X*w.separacion)/o.scale.x,(gu-w.bajar)/o.scale.y-.036,-_u/o.scale.z-.068)}}else E&&Vi.lerp(Te(.21*X,.59,.302),E);let pc=Te(X*(.42+Ge*.22),-.87,-.88),mc=r?.269:.26,xc=r?.266:.259,wo=Z&&Ul(Z,X,c,l,S,ys,Vi,pc,mc+xc-.001),Ga=Ql(ys,Vi,mc,xc,pc);We(ys,Ga,Vi),at.position.copy(Vi);let mu=Math.atan2(Ga.y-Vi.y,Vi.z-Ga.z);at.rotation.set(mu*ki-.046*R+Zi*(p?-.08:-.034),.015*X*ki-X*.062*R-Zi*(p?.5:.078)*X,(-.17*X-.93*X*Tn)*ki-X*1.47*Zi,"YXZ"),at.rotation.x+=.073*ti*si*ki*y,at.rotation.z+=X*(.061*y*P(ie-.6)+.017*P(5*K))*ti*ki,w?at.rotation.set(-.035,-X*.095,-X*1.48,"YXZ"):Gs&&at.rotation.set(-(Gs.pitch||0),Gs.yaw||0,-(Gs.roll||0),"YXZ"),wo&&at.quaternion.slerp(wo.q,Z.w),ft(w?0:Gs?.45:ki*(1-Tn*.91),w?1:Zi,wo,wo?Z.w:0)}return m?.(v,_,y,Ge,ie),o.updateMatrixWorld(!0),o}return g(),{root:o,torso:c,face:l,parcel:f,item:h,sides:u,pose:g,name:s,b:r,profile:n}}var fs=(...i)=>new V(...i),Ba=i=>fs(...i).multiplyScalar(.01),To=(i,e,t=0,n=0,s=0)=>{let r=new Ps;return r.name=e,r.position.set(t*.01,n*.01,s*.01),i.add(r),r};function rc(i,e,t,n,s){let r=e.attributes.color?new Si(e,da):Pe(i,e,t);return r.parent||i.add(r),r.userData.kind=n,r.name=s,r}function Zd(i,e,t,n,s,r){let o=To(i,"Sello",e,t,n);o.scale.setScalar(s/96);let a=new It;a.moveTo(-43,-12),a.lineTo(-43,23),a.quadraticCurveTo(-43,42,-24,42),a.lineTo(14,42),a.quadraticCurveTo(33,42,33,23),a.lineTo(33,-12),a.quadraticCurveTo(33,-32,14,-32),a.lineTo(-24,-32),a.quadraticCurveTo(-43,-32,-43,-12);let c=new $n;c.moveTo(-26,-9),c.quadraticCurveTo(-26,-16,-19,-16),c.lineTo(8,-16),c.quadraticCurveTo(16,-16,16,-9),c.lineTo(16,18),c.quadraticCurveTo(16,25,9,25),c.lineTo(2,25),c.lineTo(2,8),c.lineTo(-5,12),c.lineTo(-12,8),c.lineTo(-12,25),c.lineTo(-19,25),c.quadraticCurveTo(-26,25,-26,18),c.closePath(),a.holes.push(c),Pe(o,new Cn(a,5),r);let l=new It;l.moveTo(-8,-1),l.lineTo(15,-1),l.lineTo(44,-36),l.lineTo(21,-36),l.closePath(),Pe(o,new Cn(l),"#ffba39",0,0,.35)}function Jd(i,e,t,n,s,r="metal"){let o=rc(i,new Hi(t*.01,n*.01,7,42),s,r,"Anillo");return o.position.copy(Ba(e)),o}function $d(i,e,t,n,s,r,o,a=32){let c=Ba(e),l=Ba(t),u=l.clone().sub(c),f=rc(i,new mi(.01*s,.01*n,u.length(),a),r,o,"Pu\xF1o");return f.position.lerpVectors(c,l,.5),f.quaternion.setFromUnitVectors(fs(0,1,0),u.normalize()),f}function Gr(i,e,t,n,s,r,o){return $d(i,[0,e,0],[0,t,0],n,s,r,o)}function oc(i,e,t,n,s,r,o=[0,1,0]){let a=(t+1)*n,c=new bt,l=[],u=[],f=[],h=[],d=new kt(new Float32Array(3*a),3).setUsage(ll),p=Array.from({length:t+1},()=>fs()),m=fs(),g=fs(),_=fs(),v=new Je;for(let L=0;L<=t;L++)for(let C=0;C<n;C++){let T=L*n+C,M=L*n+(C+1)%n;L<t&&l.push(T,M,T+n,M,M+n,T+n);let E=me*C/n,[S,A,w=A,D=1]=r(L/t,E,L,C);v.set(S).multiplyScalar(D),u.push(v.r,v.g,v.b),f.push(q(E)*A),h.push(P(E)*w)}c.setIndex(l),c.setAttribute("position",d),c.setAttribute("color",new Ze(u,3));let b=rc(i,c,16777215,s,e);b.frustumCulled=!1;let y=new Jn([],!1,"catmullrom",.44);function R(L,C=o){y.points.length!==L.length?y.points=L.map(Ba):L.forEach((T,M)=>y.points[M].set(...T).multiplyScalar(.01)),g.set(...C);for(let T=0;T<=t;T++)y.getPoint(T/t,p[T]);for(let T=0;T<=t;T++){m.subVectors(p[Ls(t,T+1)],p[Ke(T-1,0)]).normalize(),g.addScaledVector(m,-g.dot(m)),g.lengthSq()<1e-6&&(g.set(1,.2,0),g.addScaledVector(m,-g.dot(m))),g.normalize(),_.crossVectors(m,g);let M=p[T];for(let E=0;E<n;E++){let S=n*T+E,A=.01*f[S],w=.01*h[S];d.setXYZ(S,M.x+g.x*A+_.x*w,M.y+g.y*A+_.y*w,M.z+g.z*A+_.z*w)}}d.needsUpdate=!0,c.computeVertexNormals()}return R}var Kd=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),ka=(i,e)=>{e=hn(e)*(i.length-1);let t=Math.floor(e);return i[t]+((i[t+1]??i[t])-i[t])*(e-t)},iu="#254966",su="#172f46",ru="#46758c",ou="#102e42";function Eo(i,e,t=[0,1,0]){let n=e===4,s=[.95,.99,.93,.835,1.16][e],r=oc(i,["\xCDndice","Medio","Anular","Me\xF1ique","Pulgar"][e],32,24,"fabric",(a,c,l,u)=>{let f=s*ka(n?[1.37,1.36,1.31,1.25,1.18,1.15,1.11,1.09,1.04,1.03,1.01,.97,.963]:[1.07,1.04,1.01,1,.997,.99,.98,.987,1,.965,.953,.942,.94],a/.75)*Pn(Ke(1e-5,1-hn((l-24)/8)**2)),h=(u===0||u===12)&&l>=2&&l<=29,d=(l===8||l===16)&&e!==4,p=u>0&&u<12&&l>=18||u>2&&u<10&&l>=11&&l<15,m=h&&l%3===1,g=p&&l%3===0&&u%2===1,_=h?m?ru:ou:p?g?"#254457":su:d?"#1e3c54":iu,v=f*(1+(h?.022:p?.012:0)-(d?.045:0));return[_,v,v*(1-.068*Xe((a-.7)/.25)),1]},t),o=new Float32Array(12).fill(NaN);return(a,c)=>{let l=!1;for(let m=0,g=0;m<4;m++)for(let _=0;_<3;_++,g++){let v=Math.fround(a[m][_]);v!==o[g]&&(l=!0,o[g]=v)}if(!l)return;let[u,f,h,d]=a,p=Kd(h,d,1+s*.94/(Math.hypot(...d.map((m,g)=>m-h[g]))||1));r([u,f,h,d,p],c||t)}}function hs(i,e,t,n=31,s=!1){let r=To(i,"Manga Q-Express",...e),o=fs(...t).normalize(),a=fs(0,0,1);a.addScaledVector(o,-a.dot(o)).normalize();let c=fs().crossVectors(o,a);r.quaternion.setFromRotationMatrix(new xn().makeBasis(c,o,a)),oc(r,"Tela de uniforme",42,32,"fabric",(f,h,d,p)=>{let m=(1-.9999*Xe((f-.93)/.07))*ka([4.02,4.33,4.48,4.62,4.39,4.66,4.78,4.71,4.96,5.13,5.18,5.39],f)+.088*P(12*h+.3*me*f)+.075*q(21*f+3*h);return[p===25||p===23?d%3===1?"#34788a":"#0b3041":"#0c4353",m,m*.985,1-.03*q(2*h+5*f)]},[1,0,0])([[0,-n,0],[0,-n*.7,0],[0,-n*.44,0],[0,-n*.2,0],[0,-2.84,0]].reverse()),Gr(r,-n,-n*.934,3.8,5.3,"#0c4353","fabric"),Gr(r,-3.62,-3.25,4.17,4.31,"#112e43","knit"),Gr(r,-3.25,-.2,4.29,3.74,"#19344d","knit"),Gr(r,-2.97,-2.46,4.32,4.23,"#f9a927","fabric"),Gr(r,-2.33,-2.22,4.16,4.14,"#f4e8bc","fabric"),Gr(r,-.38,-.05,3.86,3.64,"#2b5371","knit");for(let f of[-3.15,-.48]){let h=Jd(r,[0,f,0],f<-2?4.29:3.8,.052,"#427083","knit");h.rotation.x=G/2}let u=To(r,"Insignia",0,-1.36,3.968);Zd(u,0,0,0,.0175,"#ffe5aa"),Ei(u),u.traverse(f=>{f.isMesh&&(f.userData.kind="fabric")}),u.rotation.x=-.177,s&&(u.scale.x=-1)}function ds(i,e,t,n=1,s=1){oc(i,"Palma reforzada",32,32,"fabric",(o,a,c,l)=>{let u=ka([.1,2.69,3.05,3.42,3.72,3.95,4.08,3.43,.01],o)*n,f=ka([.1,2.53,2.62,2.42,2.22,2.08,1.85,1.47,.01],o)*s,h=l===1||l===15||l===17||l===31,d=l>4&&l<12&&c>6&&c<22;return[h?c%3===1?ru:ou:d?su:iu,u,f]},t)(e)}var Wr=[-.55,1,-.46];function Qd(i,e,t){let n=To(i,"Guante derecho"),s=[0,1,2,3,4].map(d=>Eo(n,d)),[r,o,a,c,l]=s;if(!t){let d=e.family===1,p=e.wide*50,m=-e.deep*50,g=d?-m:m+.18,_=(m+g)*.5;ds(n,[[p+5.68,-6.31,_-.3],[p+4.84,-5.68,_-.56],[p+3.93,-4.43,_-.85],[p+3.47,-3.92,_-1.41],[p+3.08,-3.51,_-1.98],[p+2.29,-3.23,_-2.31],[p+1.99,-3.2,_-2.42]],[.09,1,.06]),hs(n,[p+5.03,-5.89,_-.39],Wr);for(let v=0;v<4;v++){let b=-.76-1.86*v;s[v]([[p+2.45,b,_-2.17],[p+1.52,b,m-1.02],[p-.61,b,m-1.07],[p-2.51+.18*v,b,m-.98]])}return l([[p+3.31,-4.29,_-1.28],[p+2.42,-3.17,_+1.48],[p+1.47,-2.01,g+.72],[p-.96,-1.66,g+1.1]],[.23,1,.05]),null}if(e.family===0)return ds(n,[[6.55,-7.77,-1.98],[5.85,-7.14,-2.6],[4.54,-5.85,-3.27],[3.15,-4.46,-3.55],[1.92,-3.61,-3.78],[.64,-3.01,-3.89],[-.35,-2.74,-3.87]],[.42,.91,.07]),hs(n,[5.96,-7.29,-2.45],Wr),d=>{let p=d.grip,m=d.twitch,g=d.hit;r([[2.95,-1.23,-3.72],[1,.22,-3.43],[-.75,.22,-2.54],[-.08,.07,-1.675]]);let _=4.046-.99*g,v=5.48-.42*d.contact+.24*d.release;o([[1.11,-2.9,-3.88],[-1.78,-2.81+1.32*g,-3.22],[-3.46-.75*g,-3.31+2.28*g,-1.91],[v*q(_),v*P(_),-.74+.77*d.contact-.14*p-.43*d.release]]);for(let b=2;b<4;b++){let y=b-2,R=-5.38-1.68*y,L=p*.29-m*.11*(y+1)+g*.14;s[b]([[.82+.44*y,R+.98,-3.55],[-1.79+.53*y-L*.32,R+.38,-3.42+.16*y],[-2.69+.69*y,R,-1.29],[-1.35+.8*y+L,R-.02,.08+L*.57]])}l([[4.51,-4.17,-2.69],[4.6+.15*m,-3.49,.39],[2.36+.15*m,-1.66-.22*p,1.79],[.33,-.19,1.92-.1*p]],[.62,.75,.02])};if(e.family===2)return ds(n,[[5.77,-4.07,-2.33],[4.94,-3.34,-2.69],[3.47,-1.93,-3.25],[1.59,-.67,-3.59],[.23,-.34,-3.75],[-1.34,-.02,-3.7],[-2.23,.02,-3.46]],[.07,1,.05],1.11,.95),hs(n,[5.13,-3.69,-2.63],[-.72,1,-.51]),d=>{for(let p=0;p<4;p++){let m=3.225-p*2.15,g=d.spring[p],_=d.raise[p],v=d.grip,b=.55*(1-g)+1.9+.09*_-.075*v,y=-2.4-.48*_+.04*p+.07*v;s[p]([[-.81,m*.878-.02,-3.57],[-2.55-.09*_,m+.13*(1-p*.64),-1.69],[y-.17,m,.78+.25*_],[-1.71+1.16*g-.16*_+.14*v,m,b]])}l([[3.17,-2.23,-3.22],[3.69,-1.63,-.41],[2.88,-.03,.44],[2.22,.9+.22*d.twitch,.51+.14*d.grip]],[.4,.63,1])};ds(n,[[6.13,-4.21,-3.8],[5.89,-3.85,-4.09],[4.1,-2.2,-4.83],[1.94,-.78,-5.67],[.24,-.18,-5.79],[-1.66,-.07,-5.02],[-2.48,0,-4.44]],[.1,1,.04],1.05,.94),hs(n,[5.91,-3.83,-4.11],Wr);let u=e.variant===0,f=e.variant===1,h=f?3.7:u?3.72:3.75;return d=>{let p=d.pinch,m=d.grip;for(let v=0;v<4;v++){let b=(v-1.5)/1.5,y=2.79-v*1.88+.055*d.twitch-b*.21*p+.08*b*m,R=y/(1+.36*p),L=fo(-((R*.57)**2)),C=f?1:u?Math.pow(Ke(.015,1-Math.pow(Math.abs(R+.2)/3.4,2.59)),.386):Pn(Ke(.01,1-(R/h)**2)),T=h*C*(1+p*(.196-.676*L)),M=(u?3.4:h)*C*(1+p*(.195-.306*L)),E=-T-.91+.05*m;s[v]([[-1.15+.26*b,y*.92,-4.71+.42*b*b],[E-.06,y+b*.11,-M*(f?.79:.41)],[E-.095,y,M*(f?.72:.46)],[-(f?T-.23:T*.817+.22)+.11*m+(v===3?.18:0),y,(f?M+.81:M*.754+.84)-.07*m]])}let g=(f||u?3.38:2.83)*(1-.37*p),_=(f?4.74:u?3.05:3.79)-.32*p;l([[3.96,-2.48,-4.23],[5.43-.35*p,-1.81,-.5],[4.79-.95*p,-.86,2.11],[g-.11*m,(u?.88:.22)+.22*d.twitch,_-.09*m]],[0,1,0])}}function ep(i,e,t){let n=Qd(i,e,t),s={grip:0,spring:[0,0,0,0],raise:[0,0,0,0]};return{root:i,update(r,o){if(!n)return;let a=r.time;if(s.twitch=.47*P(r.age*2.1)*fo(-a*3),e.family===0)s.hit=Xe(a/.054)*(1-Xe((a-.054)/.094)),s.contact=Xe((a-.035)/.026)*(1-Xe((a-.109)/.034)),s.release=Xe((a-.11)/.037)*(1-Xe((a-.157)/.11));else if(e.family===1)s.pinch=r.pinch;else for(let c=0;c<4;c++)s.spring[c]=r.spring[c]+(o&&c===1?.006/.0056:0),s.raise[c]=hn(-r.ds[c]*.017,0,.46);n(s)}}}function tp(i,e){let t=new Ps,n=To(t,"Guante derecho"),s=[0,1,2,3,4].map(d=>Eo(n,d)),r=s[4];if(i.readable){let d=i.deep*50+(i.group===0&&!e?.1:0);ds(n,[[4.77,-4.19,-.38],[4.13,-3.54,-.76],[3.57,-2.45,-1.31],[2.97,-1.46,-1.99],[2.25,-.78,-2.31],[1.48,-.41,-2.63],[.89,-.21,-2.75]],[.13,1,.18]),hs(n,[4.34,-3.91,-.76],Wr,39);for(let p=0;p<4;p++){let m=3.02-1.82*p,g=[3.92,4.37,4.06,3.43][p];s[p]([[1.84,m-.47,-2.8],[.15,m-.13,-d-1.22],[-2.11,m,-d-1.06],[-g,m+.22-.14*p,-d-.96]])}return r([[3.21,-2.03,-1.06],[2.34,-.61,d+.42],[.04,1.11,d+1.21],[-2.15,2.41,d+1.12]],[.25,1,.08]),t}let o=i.type==="helado";if(o&&e){ds(n,[[5.03,-6.1,-1.32],[4.55,-5.62,-1.67],[3.45,-4.67,-2.15],[2.25,-3.49,-2.59],[1.09,-3.15,-2.71],[.37,-2.84,-2.88],[-.18,-2.73,-2.78]],[.24,1,.08],.98,.94),hs(n,[4.68,-5.74,-1.57],Wr,37),s[0]([[1.9,-.37,-2.63],[-.31,-.23,-2.53],[-1.69,-.21,-1.54],[-.26,-.21,-1.1]]);for(let d=1;d<4;d++){let p=-.19-d*1.84,m=d-1;s[d]([[.81+.21*m,p,-2.83],[-1.45+.15*m,p,-2.44],[-2.05+.31*m,p-.11,-.32],[-.26+.34*m,p-.23,1.1]])}return r([[3.47,-3.65,-1.99],[3.75,-2.33,.24],[2.56,-1.18,1.37],[.33,-.47,1.31]],[.46,1,.14]),t}let a=i.id===1,c=!o&&!a,l=i.r*100*(o?.956:1),u=o?1.42:l,f=l+2,h=-u-1.86;ds(n,[[f+.36,-4.5,h+1.17],[f,-3.91,h+.82],[f-.96,-2.38,h+.36],[2.13,-1.19,h+.06],[.37,-.36,h],[-1.15,-.08,h+.27],[-2.27,0,h+.53]],[.12,1,.08],1.05,.91),hs(n,[f,-4.03,h+.89],Wr,39);for(let d=0;d<4;d++){let p=2.8-1.87*d,m=(d-1.5)/1.5,g=-l-.98,_=d===3?.19:0;s[d]([[-1.57+.21*m,p*.92,h+.75],[g+.05,p+.13*m,-u*(c?.39:.75)],[g,p,u*(c?.41:.74)],[c?-.75*l-.68+_:-l+.42+_,p,c?.66*l+.74:u+(o?.69:.93)]])}return r([[l+.05,-2.4,h+1.05],[l+1.62,-1.91,-.39],[l+1.21,-.76,.68*u],[c?.73*l+.82:l-.68,.38,c?.68*l+.78:u+(o?.95:1.07)]],[.31,1,.08]),t}var nu=new WeakMap;function au(i,e,t){if(i.inspection)return;let n=nu.get(i);n||(n=i.actores.filter(s=>/^o5(?:jbox|jpin|jsoft|jkeys|book|pack|open|empty)\d+$/.test(s.key)),nu.set(i,n));for(let s of n)for(let r of s.copies||[]){if(!r.hand||r.visible===!1||!r.manoEstudio)continue;let{p:o,s:a,broken:c,open:l,handPos:u}=r.manoEstudio;if(u){let h=o.readable?"libro/"+o.group+"/"+l:o.type==="helado"?"helado/"+l+"/"+o.r:"bebida/"+o.id,d=t("guanteTienda/"+h,()=>tp(o,l));d.position.set(...u),d.rotation.set(r.pitch,Math.atan2(r.sin,r.cos),0,"YXZ"),e(d,!0);continue}let f=t("guanteJuguete/"+o.id+"/"+l,()=>ep(new Ps,o,l));f.update(a,c),f.root.position.set(r.tx,r.door.y,r.tz),f.root.rotation.set(r.pitch,Math.atan2(r.sin,r.cos),r.roll,"YXZ"),e(f.root,!0)}}function cu(i){let e=be(null,"Esquina",-.04*i,0,.065);e.scale.x=i,ds(e,[[3.09,-4.22,4.43],[2.59,-3.65,3.78],[2.16,-1.9,2.11],[2.04,-.57,-.08],[2.03,-.24,-2.18],[2.11,0,-3.69],[2.17,.09,-4.76]],[0,1,.12],1.03,.94),hs(e,[2.81,-3.9,3.86],[-.16,1.05,-.74],47,i<0);for(let r=0;r<4;r++){let o=2.82-r*1.91,a=r===3?.91:r===1?1.1:1;Eo(e,r)([[2.01,o,-2.69],[1.46,o+.28-.14*r,-5.51*a],[1.12,o+.38-.19*r,-7.73*a],[.92,o+.58-.27*r,-9.11*a]])}Eo(e,4)([[2.31,-1.42,2.6],[.01,.56,2.76],[-2.43,2.39,1.65],[-4.38,3.72,1.075]],[.43,.81,.07]);let t=be(null,"Guante"+i),n=new Map,s=[];e.updateMatrixWorld(!0),e.traverse(r=>{r.isMesh&&s.push(r)});for(let r of s){let o=r.userData.kind;if(n.has(o)||n.set(o,be(t,o)),r.geometry.applyMatrix4(r.matrixWorld),r.matrixWorld.determinant()<0){let a=r.geometry.index.array;for(let c=0;c<a.length;c+=3){let l=a[c];a[c]=a[c+1],a[c+1]=l}}r.position.set(0,0,0),r.quaternion.identity(),r.scale.setScalar(1),n.get(o).add(r)}Ei(t);for(let[r,o]of n)for(let a of o.children)a.userData.kind=r;return t}var qr=Math.PI*2,np=Math.PI,Jt=Math.sin,$t=Math.cos,zt=[-1,1],Vs=(i,e,t)=>new V(i,e,t),ms=2106178,ji=16773835,Oi=11978455,ip=1925307,lu=16758313,cc=15748160,ac=9170892,ps=15644269,uu=[153,169,45,163,178,24,92,164,150,151,152,165,157],sp={153:(i,e,t)=>i.parent.position.y>.21||t===cc||t===16776433?"fabric":e.y<.196?"rubber":"fabric",157:(i,e,t)=>e.y<-.038||t===6304818||t===4597047?"rubber":t===ps?"fabric":"leather",169:(i,e,t)=>t===ms||t===16776433?"glass":t===5254439?"leather":t===12416066||t===16766105?"knit":"fabric",45:(i,e,t)=>t===1253954||i.parent.position.z>0&&e.z>.467?"glass":t===2434870?"leather":t===1514284||t===2633282?"rubber":t===15610700?"plastic":"metal",163:(i,e,t)=>t===1202019?"knit":"fabric",165:(i,e,t)=>t===ji&&i.parent.position.y===0&&Math.abs(e.x)>.4?"leather":t===7805760?"knit":"fabric",164:(i,e,t)=>t===11424301?"leather":t===ps?"fabric":"denim",178:(i,e,t)=>t===lu||t===16776433?"glass":t===ms?"rubber":t===Oi||t===ps?"metal":"plastic",24:(i,e,t)=>t===6697511||t===12410924?"wood":t===1119268||t===3224651?"plastic":t===15610700||t===16769967?"paper":t===1514284?"rubber":"metal",92:(i,e,t)=>t===10574642?"wood":"ceramic",150:(i,e,t)=>t===Oi?"metal":t===ms?"rubber":"plastic",151:(i,e,t)=>t===ms?"plastic":"rubber",152:(i,e,t)=>t===Oi?"metal":t===ms?"rubber":"plastic"},Va=(i,e)=>Math.sign(i)*Math.pow(Math.abs(i),e);function Ha(i,e){if(!uu.includes(e))return null;let t=i?.getObjectByName("Ajuste")?.children[0];if(!t)return null;let n=sp[e],s=(T,M,E)=>T.userData.kind||n(T,M,E.getHex());if(t.userData.trimmed)return s;t.userData.trimmed=!0;let r=new Map,o=new Map,a=Vs(0,0,1),c=Vs(0,1,0);function l(T){if(!o.has(T)){let M=new xn;for(let E=T;E&&E!==t;E=E.parent)E.updateMatrix(),M.premultiply(E.matrix);o.set(T,M)}return o.get(T)}function u(T,M,E,S,A,w){w&&S.rotateX(w[0]||0).rotateY(w[1]||0).rotateZ(w[2]||0),A&&S.translate(...A),T!==t&&S.applyMatrix4(l(T)),r.has(M)||r.set(M,{p:[],n:[],c:[],i:[]});let D=r.get(M),O=D.p.length/3,Y=new Je(E),{position:te,normal:W}=S.attributes;for(let j=0;j<te.count;j++)D.p.push(te.getX(j),te.getY(j),te.getZ(j)),D.n.push(W.getX(j),W.getY(j),W.getZ(j)),D.c.push(Y.r,Y.g,Y.b);for(let j=0;j<S.index.count;j++)D.i.push(S.index.getX(j)+O);S.dispose()}let f=(T,M,E,S,A,w,D=[0,0,1],O=28)=>u(T,M,E,new Hi(A,w,6,O).applyQuaternion(new ci().setFromUnitVectors(a,Vs(...D).normalize())),S),h=(T,M,E,S,A,w=A,D=A,O=10)=>u(T,M,E,new is(1,O,6).scale(A,w,D),S),d=(T,M,E,S,A,w)=>u(T,M,E,new di(...A),S,w),p=(T,M,E,S,A,w,D=6)=>{let O=Vs(...S),Y=Vs(...A),te=Y.clone().sub(O);te.length()<1e-6||u(T,M,E,new mi(w,w,te.length(),D,1,!0).applyQuaternion(new ci().setFromUnitVectors(c,te.normalize())),O.lerp(Y,.5).toArray())},m=(T,M,E,S,A,w=!1,D=20)=>u(T,M,E,new ca(new Jn(S.map(O=>Vs(...O)),w),D,A,5,w)),g=(T,M,E=1)=>{for(let S=0;S<T;S+=E)M(S*qr/T,S)},_=(T,M)=>Array.from({length:T},(E,S)=>M(S*qr/T,S)),v=(T,M,E,S,A=.004,w=.62,D="fabric")=>{for(let O=0;O<E;O++)p(T,D,M,S((O+.5-w*.5)/E),S((O+.5+w*.5)/E),A,5)},b=(T,M,E,S,A,w=.004,D=.62)=>v(T,M,E,O=>S.map((Y,te)=>Y+(A[te]-Y)*O),w,D),y=(T,M,E,S=1)=>{h(T,"metal",Oi,M,E,E,E*.35),d(T,"metal",ms,[M[0],M[1],M[2]+E*.31*S],[E*1.22,E*.23,E*.16],[0,0,.68])},R=T=>T.children.filter(M=>M.isGroup);function L(T,M,E){let S=T.children.find(W=>W.isMesh).geometry,A=S.attributes.position.array,w=S.attributes.color.array,D=[],O=new Je,Y=(M+1)%3,te=(M+2)%3;for(let W=0,j=S.index.array;W<j.length;W+=3){let Z=j[W]*3,H=j[W+1]*3,K=j[W+2]*3;if(E&&!E.includes(O.fromArray(w,Z).getHex()))continue;let ie=A[H+Y]-A[Z+Y],pe=A[H+te]-A[Z+te],Ge=A[K+Y]-A[Z+Y],nt=A[K+te]-A[Z+te],Ue=ie*nt-pe*Ge;Math.abs(Ue)>1e-9&&D.push([A[Z+Y],A[Z+te],nt/Ue,-Ge/Ue,-pe/Ue,ie/Ue,A[Z+M],A[H+M]-A[Z+M],A[K+M]-A[Z+M]])}return(W,j=.0015)=>{let Z=Math.sign(W[M])||1,H=-1/0;for(let K of D){let ie=W[Y]-K[0],pe=W[te]-K[1],Ge=K[2]*ie+K[3]*pe,nt=K[4]*ie+K[5]*pe;Ge>=-1e-6&&nt>=-1e-6&&Ge+nt<1.000001&&(H=Math.max(H,Z*(K[6]+Ge*K[7]+nt*K[8])))}return H>0&&(W[M]=(H+j)*Z),W}}let C=t;if(e===153||e===157){let T=e===157;for(let M of R(C)){let E=(w,D,O,Y,te=0)=>[O*Va(Jt(w),.76),D,te+Y*Va($t(w),.76)],S=(w,D,O,Y,te,W,j)=>m(M,j,te,_(20,Z=>E(Z,w,D,O,Y)),W,!0,40);S(T?-.008:-.027,T?.262:.269,.609,0,T?7620148:14862745,.008,"rubber"),S(T?.039:.028,.248,.578,0,T?8536873:12006457,.007,T?"leather":"fabric"),v(M,T?15449977:16762012,56,w=>E(w*qr,T?.058:.045,.245,.575),.0045);for(let w=-5;w<=5;w++){let D=.48*Math.sqrt(1-w*w/32);d(M,"rubber",T?3746345:14929055,[0,T?w>=-1?-.131:-.255:-.151,w*.096],[T&&w<-1?.36:D,.014,.035])}let A=L(M,0,T?[11424301]:[cc]);if(!T){let w=M.children.find(W=>W.isMesh).geometry,D=new Je,O=w.index.array,Y=[];for(let W=0;W<O.length;W+=3){let j=O[W],Z=D.fromBufferAttribute(w.attributes.color,j).getHex();Z===16776433||Z===ms&&w.attributes.position.getY(j)>.04&&w.attributes.position.getZ(j)>0||Y.push(j,O[W+1],O[W+2])}w.setIndex(Y);let te=L(M,1,[cc]);for(let W=0;W<4;W++){let j=.208+W*.054-.076,Z=.289-W*.081,H=A([.171,j,Z],.012);for(let ie of zt){let pe=[ie*H[0],j,Z];f(M,"metal",15065298,pe,.03,.007,[ie*.8,.45,.35],14),h(M,"rubber",ms,pe,.022,.024,.022)}let K=[[-H[0],j+.01,Z],...[-1,-.66,0,.66,1].map(ie=>te([ie*.149,j+.075,Z],.011)),[H[0],j+.01,Z]];m(M,"fabric",16776433,K,.019,!1,16)}}for(let w of zt)if(T){let D=R(M).find(O=>O.position.x*w>0);b(D,15711357,12,[-.109,.201,.025],[-.108,-.155,.025],.005),b(D,15711357,12,[.108,.201,.025],[.108,-.155,.025],.005);for(let O of[-1,1])h(D,"metal",14987112,[.112*O,.165,.031],.014,.014,.009)}else{let D=R(M).find(W=>W.position.x*w>0);h(D,"fabric",12334646,[0,0,-.018],.11,.11,.032),f(D,"fabric",13471591,[0,0,.012],.095,.004);let O=[[.03,.286],[.146,.189],[.213,.081],[.291,-.041],[.4,-.109]],Y=new Jn(O.map(([W,j])=>Vs(w,W,j))),te=W=>A(Y.getPointAt(W).toArray());m(M,"fabric",12006457,Array.from({length:17},(W,j)=>te(j/16)),.006),v(M,16767917,16,W=>{let j=te(W);return j[2]-=.025,A(j)},.005);for(let W=0;W<2;W++){let j=.243-.001*W,Z=.027-.069*W;f(M,"metal",ji,[j*w,.092,Z],.019,.005,[w,0,0],12),h(M,"rubber",ms,[(j+.001)*w,.092,Z],.004,.016,.016)}}if(!T)S(.424,.21,.269,-.267,10367805,.009,"fabric"),S(.433,.175,.218,-.272,16359035,.008,"fabric"),m(M,"fabric",ji,[[0,.313,-.562],[0,.455,-.563],[0,.474,-.532],[0,.43,-.488]],.017),d(M,"fabric",ji,[0,.411,.001],[.107,.034,.012],[-.642,0,0]),d(M,"fabric",ip,[0,.415,.007],[.076,.011,.011],[-.642,0,0]);else{S(.643,.197,.219,-.277,7550494,.014,"leather"),S(.652,.167,.191,-.277,14787684,.007,"leather"),b(M,ps,5,[-.034,.591,-.525],[-.034,.725,-.525]),b(M,ps,5,[.034,.591,-.525],[.034,.725,-.525]);let w=L(M,2,[11424301]);for(let D of zt)v(M,15249001,9,O=>w([D*O*.202,.171-O*O*.09,.374]),.0055)}}}if(e===169){let S=(w,D,O,Y,te,W,j,Z,H)=>v(C,Z,j,K=>[w+Y*$t(K*qr)*W,D+te*Jt(K*qr)*W,O+H*Math.sqrt(1-W*W)],.0048,.59);S(0,-.213,.245,.253,.296,.92,38,13203526,.127);for(let w of zt){S(.29*w,-.482,.427,.13,.124,.88,19,13203526,.051),S(.365*w,.646,.091,.119,.115,.88,17,13203526,.06);for(let D=-1;D<2;D++)h(C,"knit",15578997,[.29*w+.043*D,-.435-.013*D*D,.473-.002*D*D],.015,.021,.007);m(C,"knit",9390378,[[.153*w,.475,.342],[.187*w,.482,.331],[.218*w,.468,.327]],.007,!1,9),m(C,"fabric",13056312,[[.039*w,.005,.403],[.091*w,.008,.412],[.125*w,.013,.407]],.006,!1,8),m(C,"fabric",16746612,[[.055*w,.038,.383],[.16*w,.085,.374],[.217*w,.024,.364]],.004,!1,8)}let A=w=>[0,.344+.406*Jt(w),.382*$t(w)];m(C,"knit",11099700,Array.from({length:33},(w,D)=>A(.18+D*.102)),.0055,!1,55);for(let w=0;w<28;w++){let D=.23+.114*w,[O,Y,te]=A(D);p(C,"fabric",16768155,[-.012,Y-.004*$t(D),te+.004*Jt(D)],[.012,Y+.004*$t(D),te-.004*Jt(D)],.0044)}m(C,"fabric",9390378,[[0,-.475,.285],[0,-.358,.353],[0,-.198,.374],[0,-.11,.363]],.004),m(C,"fabric",16298628,[[-.042,.328,.5],[-.015,.342,.503],[.013,.339,.501]],.0048,!1,8)}if(e===45){let T=R(C)[0];for(let M of[-1,1]){f(T,"metal",M===1?9215401:4542040,[0,0,.301+M*.067],.526,.012,[0,0,1],40);for(let E of[-.418,.442])y(C,[.902*M,E,.313],.023);f(C,"metal",Oi,[1.016*M,.242,0],.073,.015,[0,0,1],16),d(C,"metal",5596024,[.982*M,.242,0],[.074,.097,.093]);for(let E=0;E<18;E++){let S=qr*E/18;d(C,"metal",7701658,[.693*M+.139*$t(S),.59,.139*Jt(S)],[.012,.086,.013],[0,-S,0])}f(C,"metal",2897479,[.693*M,.649,0],.118,.009,[0,1,0])}g(54,(M,E)=>d(T,"rubber",3949399,[$t(M)*.535,Jt(M)*.535,.301],[.019,.019,.103],[0,0,M])),g(36,(M,E)=>d(T,"metal",E===9?15611977:E%3?8358299:15131611,[$t(M)*.432,Jt(M)*.432,.471],[E%3?.018:.038,E===9?.034:.011,.008],[0,0,M])),f(T,"metal",4609642,[0,0,.491],.324,.008,[0,0,1],40),f(T,"glass",4619427,[0,0,.492],.275,.005,[0,0,1],40),f(C,"metal",14720552,[.796,.21,.351],.071,.008);for(let M=0;M<5;M++)d(C,"rubber",2699073,[-.83+M*.051,-.093,.427],[.017,.433,.014]);for(let M=-4;M<5;M++)d(C,"glass",4348021,[.026+M*.035,.685,.349],[.009,.082,.006]);for(let M=-2;M<=2;M++)d(C,"metal",2435900,[.693+M*.033,.649,0],[.016,.006,.042]);for(let M=0;M<3;M++)d(C,"metal",15003125,[.853-M*.065,-.24,.337],[.033,.106,.014],[0,0,-.24]);for(let M of[.29,-.396])for(let E of zt){d(C,"rubber",3224132,[0,M,E*.33],[1.89,.039,.013]),d(C,"rubber",3224132,[1.016*E,M,0],[.016,.033,.466]);for(let S of zt)m(C,"rubber",3224132,[[.91*E,M,S*.328],[.97*E,M,S*.297],[1.015*E,M,S*.222]],.016,!1,6)}}if(e===163||e===165){let T=e===163,M=T?1467252:7280703,E=T?7720902:15973535,S=T?1602929:8987723,A=L(C,2,T?[892822]:[9905217,ji]);for(let w of zt){let D=R(C).find(O=>O.position.x*w>.58);for(let O=-4;O<=4;O++)for(let Y of zt)p(D,"knit",M,[O*.023,-.053,Y*.143],[O*.023,.05,Y*.143],.006);for(let O of zt){b(D,E,9,[-.09,.054,O*.141],[.09,.054,O*.141],.003);let Y=[[.268,.49,.119],[.336,.397,.145],[.399,.282,.17],[.417,.138,.135],[.432,.055,.099]].map(([W,j,Z])=>Vs(w*W,j,O*Z)),te=new Jn(Y);m(C,"fabric",S,Array.from({length:20},(W,j)=>A(te.getPoint(j/19).toArray())),.007),v(C,E,13,W=>A(te.getPoint(W).toArray(),.006),.004)}T?(f(C,"metal",12112333,[.113*w,.416,.192],.027,.006,[w*.04,-.05,1],15),b(C,ac,7,[w*.218,-.224,.227],[w*.288,-.391,.227]),w>0&&d(C,"fabric",2521478,[0,-.609,.206],[.82,.011,.009]),v(C,7058860,17,O=>A([w*(.525+.123*Math.sqrt(O)),.24-.572*O,.14]),.004)):(b(C,15641749,10,[w*.263,-.205,.214],[w*.39,-.476,.214]),b(C,E,29,[w*.028,.456,.206],[w*.028,-.576,.206],.0032),b(C,12883576,7,[.241+w*.119,.319,.205],[.241+w*.103,.164,.205],.0035),b(C,12883576,5,[.241+w*.103,.164,.205],[.241,.077,.205],.0035))}for(let w=-16;w<=16;w++)for(let D of zt)p(C,"knit",M,[w*.025,-.65,D*.205],[w*.025,-.583,D*.205],.0055);if(T){b(C,ac,14,[-.208,-.224,.224],[.208,-.224,.224]),b(C,9557446,19,[-.294,-.476,.224],[.294,-.476,.224]),b(C,2652799,30,[-.397,-.557,.205],[.397,-.557,.205]),d(C,"fabric",16759610,[.274,-.411,.23],[.091,.062,.012]),d(C,"fabric",ji,[.274,-.411,.238],[.053,.012,.007]);let w=_(12,(D,O)=>[Jt(D)*(O%2?.072:.114),.01+$t(D)*(O%2?.072:.114),.226]);for(let D=0;D<12;D++)b(C,ji,3,w[D],w[(D+1)%12],.0035);v(C,7060680,21,D=>[0,.507+.34*Jt(D*2.73+1.56),-.063+.224*$t(D*2.73+1.56)],.005)}else{for(let w=0;w<6;w++){f(C,"metal",14071180,[0,.394-.191*w,.229],.025,.004,[0,0,1],14);for(let D of zt)h(C,"fabric",9525319,[D*.008,.394-.191*w,.23],.004,.005,.003,6)}b(C,12883576,10,[.122,.316,.205],[.358,.316,.205],.0035)}}if(e===178){for(let T of zt){let M=T*.159;d(C,"rubber",3293271,[M,-.648,.066],[.23,.03,.334]);for(let E of[-1,0,1])d(C,"rubber",5395047,[M,-.666,.065+.098*E],[.185,.012,.032]);f(C,"metal",15901513,[.148*T,.371,.247],.066,.007),f(C,"metal",11850971,[.408*T,.325,.098],.033,.006),h(C,"metal",16696704,[.408*T,.325,.103],.021,.021,.008);for(let E of zt)y(C,[T*.351,.332+.198*E,.205],.015),y(C,[T*.23,-.14+.15*E,.192],.017);for(let E=0;E<4;E++)d(C,"rubber",2185336,[T*.203,.3+.039*E,-.212],[.088,.014,.012]);d(C,"metal",16762243,[T*.223,.489,.209],[.084,.009,.009]),d(C,"plastic",16555632,[T*.159,-.59,.262],[.126,.014,.008]);for(let E of[0,1])f(C,"metal",7177886,[T*.373,-.056-.112*E,0],.082,.006,[0,1,0],16)}for(let T of[-1,0,1])f(C,"metal",9529156,[T*.107,-.074,.244],.041,.0045,[0,0,1],15);for(let T=0;T<3;T++)f(C,"metal",5408924,[0,.592+.015*T,0],.051-.006*T,.01,[0,1,0],16);f(C,"metal",Oi,[0,-.201,-.197],.066,.013),d(C,"metal",Oi,[0,-.304,-.19],[.226,.02,.021])}if(e===24){let T=R(C)[0],M=R(T)[0];for(let E=0;E<14;E++)f(M,"plastic",E%3?2435135:3817558,[0,0,.0225],.401+E*.043,.0028,[0,0,1],54);f(M,"paper",16750198,[0,0,.028],.316,.007,[0,0,1],32);for(let E of zt){for(let S=0;S<4;S++)d(M,"paper",ji,[E*.19,.068-S*.036,.028],[.103-.014*S,.011,.006]);for(let S of zt)y(T,[E*.949,S*.758,.001],.021)}g(60,(E,S)=>d(T,"metal",6780032,[-.165+.758*$t(E),.758*Jt(E),.03],[.018,.011,.028],[0,0,E]));for(let E=-5;E<=5;E++){let S=E*.36;d(T,"metal",ji,[.758+.166*Jt(S),-.59+.166*$t(S),-.004],[.01,E%5?.028:.054,.018],[0,0,-S])}f(T,"metal",Oi,[.688,.502,.12],.125,.01),f(T,"metal",Oi,[-.876,-.649,.034],.085,.008);for(let E=0;E<3;E++)d(C,"metal",13740668,[.69+E*.07,-.074,.841],[.026,.112,.018],[0,0,-.31]);d(C,"wood",14981720,[0,-.012,.843],[1.87,.019,.013]),d(C,"wood",12217923,[0,-.043,.843],[1.87,.011,.013])}if(e===92){let E=(S,A,w,D)=>f(C,"ceramic",D,[0,S,0],A,w,[0,1,0],32);E(.161,.744,.009,16772547),E(.198,.761,.006,11266247),E(1.17,.555,.01,16772547),E(1.217,.523,.005,ac),E(1.327,.173,.021,12949332),g(24,(S,A)=>{h(C,"ceramic",A%2?16772547:11266247,[.606*Jt(S),1.019,.606*$t(S)],.018,.018,.018,7),h(C,"ceramic",11266247,[.776*Jt(S),.272,.776*$t(S)],.014,.014,.014,7)});for(let S of zt)m(C,"ceramic",11853738,[[.125*S,.501,.831],[.291*S,.481,.784],[.408*S,.563,.736],[.473*S,.682,.7]],.01),h(C,"ceramic",16772547,[.541*S,.677,.637],.029,.029,.024),h(C,"ceramic",16772547,[.517*S,.609,.667],.018,.018,.018),m(C,"ceramic",11266247,[[.161*S,.519,-.829],[.338*S,.499,-.763],[.42*S,.592,-.736]],.011);g(7,S=>u(C,"ceramic",16772547,new is(1,10,6).scale(.056,.096,.027),[.122*Jt(S),.613+.122*$t(S),-.841],[0,0,-S])),h(C,"ceramic",lu,[0,.613,-.861],.072,.072,.035),f(C,"ceramic",16768385,[1.295,1.139,0],.145,.008,[1,1,0],20)}if(e===164){let T=R(C)[0],M=R(T)[0],E=16765578;for(let S of zt)b(M,E,14,[S*.276,.287,.031],[S*.243,-.138,.031]),b(M,E,8,[S*.243,-.138,.031],[0,-.238,.031]),b(T,ps,26,[S*.452,.437,.23],[S*.452,-.42,.23]),f(M,"metal",11100209,[.265*S,.239,.052],.022,.006,[0,0,1],14),h(M,"metal",E,[.265*S,.239,.056],.011,.011,.005),b(T,E,9,[.1,.544+.055*S,.284],[.335,.544+.055*S,.284],.003);b(M,E,19,[-.293,.254,.031],[.293,.254,.031]),b(T,ps,34,[-.49,-.545,.193],[.49,-.545,.193]);for(let S of[-1,0,1])for(let A of zt)b(T,ps,6,[S*.422+.019*A,.456,.288],[S*.422+.019*A,.625,.288],.003);for(let S of zt)b(T,ps,26,[S*.457,.46,-.23],[S*.457,-.387,-.23],.0045)}if(e===150){for(let T of R(C))for(let M of zt){let E=[0,0,1];f(T,"metal",5399160,[0,.525,M*.111],.158,.008,E),f(T,"metal",9544891,[0,.525,M*.114],.222,.006,E),f(T,"plastic",11372255,[0,.525,M*.088],.26,.007,E,28),f(T,"metal",16377805,[0,.525,M*.126],.094,.005,E,16),g(10,S=>h(T,"metal",Oi,[.14*$t(S),.525+.14*Jt(S),.107*M],.017,.017,.011,7))}for(let T of zt)f(C,"metal",10844212,[0,0,.155*T],.179,.008)}if(e===151){for(let M of zt){for(let S of[-1,0,1])p(C,"rubber",15949193,[.337*M+.034*S-.008,-.151,.369-.004*S*S],[.337*M+.034*S+.008,-.125,.369-.004*S*S],.0045);m(C,"rubber",16766112,[[.143*M,.025,.376],[.174*M,.034,.377],[.201*M,.028,.368]],.006,!1,8);let E=S=>[M*(.515+.299*$t(S)),-.096+.297*Jt(S),.026];m(C,"rubber",16768241,Array.from({length:24},(S,A)=>E(-1.6+A*.118)),.009,!1,30)}for(let[M,E]of[[.572,16752060],[.473,16767324],[.374,11991008],[.275,9557501]]){let S=A=>[$t(A)*M,.162+1.03*M*Jt(A),.002];m(C,"rubber",E,Array.from({length:24},(A,w)=>S(.18+w*(np-.36)/23)),.007,!1,32)}let T=_(10,(M,E)=>[-.582+Jt(M)*(E%2?.045:.097),.122+$t(M)*(E%2?.045:.097),.327]);for(let M=0;M<10;M++)p(C,"rubber",ji,T[M],T[(M+1)%10],.0045)}if(e===152){let T=R(C)[0],M=[16760533,16768895,12910571,10083070,14732025,16776433],E=(S,A,w)=>[Va(Jt(S),.34)*A,Va($t(S),.34)*A,w];R(T).forEach((S,A)=>{m(S,"plastic",M[A],_(32,w=>E(w,.131,.134)),.005,!0,40),m(S,"rubber",5461617,_(32,w=>E(w,.183,.001)),.007,!0,40);for(let w of[-1,0,1])d(S,"plastic",M[A],[w*.027,-.165,.07],[.01,.007,.052],[-.165,0,0])});for(let S of zt){for(let A of zt)y(T,[.591*S,.351*A,-.149],.024,-1),d(T,"rubber",3876444,[S*.47,A*.347,-.15],[.128,.056,.015]);d(T,"plastic",11570409,[S*.69,0,.083],[.012,.572,.012])}m(T,"metal",7703711,Array.from({length:18},(S,A)=>[.923+.184*$t(A*.105),.308+.184*Jt(A*.105),.05]),.009,!1,20),f(T,"metal",Oi,[.678,.236,.005],.054,.016,[1,0,0],14)}for(let[T,M]of r){let E=new bt;for(let[A,w]of[["position",M.p],["color",M.c],["normal",M.n]])E.setAttribute(A,new Ze(w,3));E.setIndex(M.i);let S=new Si(E,new Is({vertexColors:!0,roughness:T==="metal"?.34:.73,metalness:T==="metal"?.38:0}));S.userData.kind=T,S.name="Detalle de "+i.name+" \xB7 "+T,t.add(S)}return s}Ha.ids=uu;var fu=V,Ao={fabric:[.8,0,0,.85,6.5,0,.37],denim:[.84,0,1,.97,7.4,0,.34],knit:[.87,0,2,1.15,5.5,0,.47],leather:[.52,0,3,.58,8,3,.11],rubber:[.78,0,3,.38,11,3,.07],hair:[.52,0,4,.38,4.8,1,.25],skin:[.77,0,3,.085,10,2,.08],plastic:[.42,0,3,.12,12,4,.06],ceramic:[.32,0,3,.075,10,4,.08],wood:[.62,0,5,.46,3.3,5,.04],paper:[.9,0,3,.52,8,5,.1],metal:[.33,.72,6,.27,7,6,.06],glass:[.2,.08,3,.02,7,6,.1],eye:[.35,0,3,0,6,2,0]};Object.values(Ao).forEach((i,e)=>i[5]=e);function rp(){let t=new Uint8Array(262144),n=new Uint8Array(65536*4),s=f=>Math.cos(6.28318530718*f),r=f=>Math.sin(6.28318530718*f),o=73846318,a=()=>(o=1664525*o+1013904223>>>0)/4294967296-.5,c=Float32Array.from({length:64*64},a),l=Float32Array.from({length:256},a),u=f=>Math.max(0,Math.min(255,Math.round((.5+f)*255)));for(let f=0;f<256;f++)for(let h=0;h<256;h++){let d=h/8,p=f/8,m=(f*256+h)*4,g=a(),_=a(),v=c[(f>>2)*64+(h>>2)],b=.13*s(d*.5)*s(p*.5);t[m]=u(.17*(s(d)+s(p))+.16*(s(d)-s(p))*s(d*.5)*s(p*.5)+.16*g),t[m+1]=u(.235*s(d+p*.5)+.085*s(2*p-d)+.085*s(2*d)+.23*g),t[m+2]=u(.245*s(d+.42*Math.abs(r(.5*d))*r(p))+.105*s(.5*d+p)+.1*s(p*2)+.21*g),t[m+3]=u(.41*g+.31*v+.24*_),n[m]=u(.185*s(1.5*d+.3*s(p*.125))+.22*l[h]+.075*g+.055*s(d*5)),n[m+1]=u(.095*s(p+.48*s(.125*d)+.43*r(p*.25))+.24*l[f]+.13*g),n[m+2]=u(.42*l[f]+.33*g),n[m+3]=u(.5*_+.24*v+.24*g)}return[t,n]}var op=new Set([28,30,31,35,36,37,38,39,40,41,44,76,98,100,105,106,111,123,128,131,132,175,176,180,181,183,184,189,190]),ap=new Set([42,43,49,74,77,84,87,93,94,95,103,112,117,119,122,197,198]),cp=new Set([68,69,70,71,90,91,92,96,97,102,110,172]),lp=new Set([107,109,118,125,126,127,133,153,156,158,159,160,161,162,163,164,165,166,167,168,169,170,171,173,174]);function up(i,e){return i>=134&&i<144||i===85||i===83?"paper":i===157||i===187||i===188||i===196?"leather":i===154||i===155||i===179||i===185||i===186||i===192?"rubber":lp.has(i)?i===164||i===168?"denim":i===153||i===159?"fabric":"knit":op.has(i)?"wood":ap.has(i)?"metal":cp.has(i)?"ceramic":[79,80,81,82,86,88,99,101,104].includes(i)?"glass":(i<8||i===20||i===21||i===23)&&e.r>.32?"paper":Math.abs(e.r-e.b)+Math.abs(e.b-e.g)<.06&&e.g>.26&&e.g<.71&&i<67?"metal":"plastic"}var lc=new WeakMap;function uc(i,e,t,n){let s=i.geometry;if(lc.has(s))return lc.get(s);let r=!e&&t==null,o=t!=null,a=e&&new Je(e.piel),c=e&&new Je(e.oficio==="libreria"?"#ed72a4":e.pelo),l=new Je,u=new fu,f=new fu;function h(g,_,v){if(Ao[g.userData.kind])return g.userData.kind;if(o)return n?.(g,_,v)||up(t,v);let b=g.name;return/Sello|Guía|Encomienda|Frente|Costado/.test(b)?"paper":r?/Manga|Puño|Brazo/.test(b)?"fabric":"rubber":/Pantalón|Jeans/.test(b)?a&&Math.abs(v.r-a.r)+Math.abs(v.g-a.g)+Math.abs(v.b-a.b)<.05?"skin":"denim":/Tobillo|Bota|Zapatilla|Calzado|Zapato/.test(b)?_.y<-.05?"rubber":"leather":/Mano|Pulgar|Dedo/.test(b)?e.oficio==="operador"?"rubber":"skin":/Labio|Párpado|Oreja/.test(b)?"skin":/Mirada|Ojo/.test(b)?"eye":/Mechón|Ceja|Trenza|Moño|Coleta|Rizo|Flequillo|Patilla|Cola|Pelo/.test(b)?"hair":a&&Math.abs(v.r-a.r)+Math.abs(v.g-a.g)+Math.abs(v.b-a.b)<.085?"skin":/Cabeza/.test(b)?v.g>.13&&v.g>v.r*1.45||v.r>.85&&v.g>.26&&v.b<.09||e.oficio==="operador"&&v.g>v.r*1.23?"fabric":v.r>a.r*.75&&v.g>a.g*.63&&v.b>a.b*.6&&v.r>=v.g?"skin":Math.abs(v.r-c.r)+Math.abs(v.g-c.g)+Math.abs(v.b-c.b)<.28||_.y>.11?"hair":v.r>v.g*1.6&&v.g>=v.b?"skin":"plastic":/Lente|Gafa/.test(b)?"plastic":/Polar|tejido|s[uú]eter|poler[oó]n|jersey|lana|buzo/i.test(b+" "+e.estilo)?"knit":"fabric"}let d=s.attributes,p=d.position.count,m=new Float32Array(p*4);i.getWorldScale(f);for(let g=0;g<p;g++){u.fromBufferAttribute(d.position,g),l.fromBufferAttribute(d.color,g);let _=h(i,u,l),v=Ao[_]||Ao.plastic;u.multiply(f),r&&(_==="fabric"||_==="knit")&&u.multiplyScalar(2.35),u.toArray(m,4*g),m[4*g+3]=-2-v[5]}return lc.set(s,m),m}function fc(i,e,t,n){return i.updateMatrixWorld(!0),i.traverse(s=>{s.isMesh&&uc(s,e,t,n)}),i}var hu={relieve:1.35,granulado:1.51,trama:.84,brillo:1.34,principal:1.09,ambiente:1.1,contraluz:1.02,sombra:.74,direccion:-19,altura:48,rugosidad:[.07,.41,0,-.08,-.22,.18,-.04,-.21,0,0,0,0,0,0]},fp;function hp(i,e,t=12){if(i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS)<t+2)return;let n=i.getParameter(i.ACTIVE_TEXTURE),s=fp??(fp=rp());["qeTex","qeFibres"].forEach((r,o)=>{i.activeTexture(i.TEXTURE0+t+o),i.bindTexture(i.TEXTURE_2D,i.createTexture()),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,256,256,0,i.RGBA,i.UNSIGNED_BYTE,s[o]),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.generateMipmap(i.TEXTURE_2D),i.uniform1i(i.getUniformLocation(e,r),t+o)}),i.activeTexture(n)}var ni=i=>Number(i).toFixed(5);function dp(i,e){let t=hu,n=t.direccion*Math.PI/180,s=t.altura*Math.PI/180,r=Object.values(Ao).map(([o,a,c,l,u,f,h])=>`${f?"else ":""}if(k<${f}.5){s=vec4(${[o+t.rugosidad[f],a,c,l].map(ni)});freq=${ni(u)};sheen=${ni(h)};}`).join(`
`);return`
 ${i?"uniform sampler2D qeTex,qeFibres;":""}
 vec3 qeLight(vec3 col,vec3 N,vec3 V,vec3 pos,vec3 rest,float k,float night){
   vec4 s=vec4(.8,0.,0.,0.);
   float freq=1.,sheen=0.;
   ${r}
   vec3 uvw=rest*freq/${ni(t.trama)};
   ${i?`
   ${e?`vec3 tw=abs(cross(dFdx(rest),dFdy(rest)));
   tw/=max(.000000001,max(tw.x,max(tw.y,tw.z)));
   tw*=tw;tw*=tw;tw/=max(.00001,dot(tw,vec3(1.)));
   vec4 warp=texture2D(qeTex,uvw.zy)*tw.x+texture2D(qeTex,uvw.xz)*tw.y+texture2D(qeTex,uvw.xy)*tw.z;
   vec4 strands=texture2D(qeFibres,uvw.zy)*tw.x+texture2D(qeFibres,uvw.xz)*tw.y+texture2D(qeFibres,uvw.xy)*tw.z;`:`
   vec2 uv=uvw.xy+uvw.z*vec2(.81,.49);
   vec4 warp=texture2D(qeTex,uv),strands=texture2D(qeFibres,uv);`}
   float thread=(s.z<.5?warp.x:s.z<1.5?warp.y:s.z<2.5?warp.z:s.z<3.5?warp.w:s.z<4.5?strands.x:s.z<5.5?strands.y:strands.z)-.5;
   float grain=thread*.81+(strands.w-.5)*.62;`:`
   float thread=.08*cos(uvw.x*201.)*cos(uvw.y*201.);
   float grain=thread;`}
   float amount=s.w*grain*${ni(t.granulado)};
   col*=sqrt(max(.52,1.+amount*.82));
   float rough=clamp(s.x+amount*.15,.16,.99);
   ${e?`
   vec3 dx=dFdx(pos),dy=dFdy(pos);
   vec3 q1=cross(dy,N),q2=cross(N,dx);
   float det=dot(dx,q1),h=thread*.00069*s.w*${ni(t.trama*t.relieve)};
   vec3 gradH=sign(det)*(dFdx(h)*q1+dFdy(h)*q2)/max(abs(det),1.e-10);
   N=normalize(N-gradH);`:`N=normalize(N+vec3(thread,-thread,0.)*s.w*${ni(t.relieve)});`}
   vec3 L=vec3(${[Math.sin(n)*Math.cos(s),Math.sin(s),Math.cos(n)*Math.cos(s)].map(ni)});
   vec3 back=normalize(vec3(${[-Math.sin(n)*1.2,.7,-Math.cos(n)*1.26].map(ni)}));
   vec3 R=reflect(-V,N);
   float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
   float polish=1.-rough,sky=smoothstep(-.23,.95,R.y);
   float diffuse=max(0.,.8*dot(N,L)+.2);
   vec3 key=mix(vec3(1.,.96,.90),vec3(.773,.875,1.),night);
   vec3 rim=mix(vec3(.85,.94,1.),vec3(.624,.937,1.),night);
   float glint=pow(max(0.,dot(R,L)),6.+polish*67.);
   float bar=pow(max(0.,dot(R,normalize(vec3(.76,.26,-.42)))),8.+polish*24.);
   vec3 env=key*glint+rim*bar*.64+vec3(.54,.67,.75)*sky*.2;
   vec3 shine=env*(.085+polish*polish*1.32)*mix(vec3(.17+.39*edge),col*.97,s.y);
   vec3 ambient=mix(vec3(1.),vec3(.91,.93,1.),night)*(.67+.087*N.y)*${ni(t.ambiente)};
   vec3 light=ambient+key*(.296-.043*night)*diffuse*${ni(t.principal)};
   light+=rim*max(0.,dot(N,back))*(.09+.12*edge)*${ni(t.contraluz)};
   vec3 c=col*light+rim*edge*sheen*(.10+.24*sky)*${ni(t.contraluz)}+shine*${ni(t.brillo)};
   vec3 excess=max(c-.87,0.);
   return min(c,.87)+excess/(1.+7.69*excess);
 }`}var du={ajuste:hu,fragment:dp,bind:hp};var pu=new WeakMap,hc=new WeakMap,pp=new ct,mp=i=>i<.0031308?i*12.92:1.055*i**(1/2.4)-.055;function xp(i){return hc.has(i)||hc.set(i,i.attributes.color.array.map(mp)),hc.get(i)}var dc=class{constructor(){this.v=new Float32Array(0),this.i=new Uint16Array(0)}clear(e){return this.hand=e,this.count=this.used=0,this}add(e,t=0,n=e.geometry.index.count){let s=e.geometry,{position:r,normal:o}=s.attributes,a=r.array,c=o.array,l=xp(s),u=s.index.array,f=e.matrixWorld.elements,h=pp.getNormalMatrix(e.matrixWorld).elements,d=r.count,p=this.count;if(this.i.length<this.used+n-t){let _=new Uint16Array(Math.max(16384,this.used+n-t,this.i.length*2));_.set(this.i),this.i=_}if(this.v.length<14*(p+d)){let _=new Float32Array(Math.max(57344,14*(p+d),this.v.length*2));_.set(this.v),this.v=_}let m=this.v,g=uc(e);for(let _=0,v=p*14,b=0;_<a.length;_+=3,v+=14,b+=4){let y=a[_],R=a[_+1],L=a[_+2];m[v]=f[0]*y+f[4]*R+f[8]*L+f[12],m[v+1]=f[1]*y+f[5]*R+f[9]*L+f[13],m[v+2]=f[2]*y+f[6]*R+f[10]*L+f[14];let C=c[_],T=c[_+1],M=c[_+2];m[v+3]=h[0]*C+h[3]*T+h[6]*M,m[v+4]=h[1]*C+h[4]*T+h[7]*M,m[v+5]=h[2]*C+h[5]*T+h[8]*M,m[v+6]=l[_],m[v+7]=l[_+1],m[v+8]=l[_+2],m[v+9]=6,m[v+10]=g[b],m[v+11]=g[b+1],m[v+12]=g[b+2],m[v+13]=g[b+3]}for(let _=t;_<n;_++)this.i[this.used++]=p+u[_];this.count+=d}};function gp(i){let e=new Map,t=[],n=[];for(let r of i.actores){r.key?.startsWith("m14")&&t.push(r),/^primera-?1$/.test(r.key)&&n.push(r);let o=r.key?.match(/^(publico(?:Lia|\d+)|colegaB?)(.*)$/);if(!o||["sombra","bulto","ticket"].includes(o[2]))continue;let a=o[1];e.has(a)||e.set(a,{bones:[],base:a==="colega"?1:a==="colegaB"?2:a==="publicoLia"?20:(Number(a.slice(7))*7+9)%30});let c=e.get(a);c.bones.push(r),o[2]||(c.ref=r)}let s={bodies:e,goods:t,gloves:n,cache:new Map,streams:[],hidden:new Set};return pu.set(i,s),s}function _p(i,e,t,n=!1){if(i.inspection)return;let{bodies:s,goods:r,gloves:o,cache:a,streams:c,hidden:l}=pu.get(i)||gp(i);l.clear();let u=null,f=0;function h(p,m=!1){p.updateMatrixWorld(!0),p.traverseVisible(g=>{if(!g.isMesh)return;let _=g.geometry.attributes.position.count;if(_>65535)throw Error("Grupo de geometr\xEDa demasiado grande");(!u||u.hand!==m||u.count+_>65535)&&(u=(c[f]??(c[f]=new dc)).clear(m),f++),u.add(g)})}function d(p,m){let g=a.get(p)||m();return a.delete(p),a.set(p,g),a.size>32&&a.delete(a.keys().next().value),g}for(let p of s.values()){let m=p.ref,g=m?.npc22;if(!g||!m.visible)continue;for(let L of p.bones)l.add(L);if(!t.intersectsSphere(g.x,g.y+.91,g.z,1.21))continue;let _=Math.hypot(g.x-e[0],g.y+1.35-e[1],g.z-e[2]),v=_>6.2?2:_>(n?1.5:2.85)?1:0,b=g.base??p.base,y=g.variante??0,R=d((g.oficio||"p")+b+"/"+y+"/"+v,()=>{let L=W0([1,.51,.32][v],()=>tu(b,{variante:y,oficio:g.oficio,juego:!0,medio:v>0,lejano:v===2}));return fc(L.root,L.profile),L});R.root.position.set(g.x,g.y,g.z),R.root.rotation.y=g.r+Math.PI,R.pose({...g,identidad:m}),h(R.root)}for(let p of r)for(let m of p.copies||[]){let g=m.art22;if(!Number.isInteger(g)||m.visible===!1||g<0||g>=200||(l.add(m),!m.hand&&!t.intersectsSphere(m.tx,m.door.y,m.tz,.45)))continue;let{h:_,w:v}=m.dim22,b=d("a"+g+"/"+v+"/"+_,()=>{let y=W0(Ha.ids.includes(g)?1:.73,()=>Fa(g,v,Math.min(.215,Math.max(_,.136)*1.29),.255));return fc(y,null,g,Ha(y,g))});b.position.set(m.tx,m.door.y,m.tz),b.rotation.set(m.pitch,Math.atan2(m.sin,m.cos),m.roll,"YXZ"),h(b,!!m.hand)}if(i.emote&&!o.some(p=>p.visible))for(let p of[-1,1]){let m=d("gesto"+p,()=>Dl(p))(i.emote);m&&h(m,!0)}for(let p of o)if(p.visible){let m=d(p.key,()=>cu(p.key==="primera1"?1:-1));m.position.set(p.tx,p.door.y,p.tz),m.rotation.set(p.pitch||0,Math.atan2(p.sin,p.cos),p.roll||0,"YXZ"),l.add(p),h(m,!!p.hand)}return au(i,h,d),{hidden:l,streams:c.slice(0,f)}}function vp(i,e,t,n,s,r,o,a,c,l,u,f,h,d,p,m){for(let g of i.streams){let _=g.v,v=g.i;(g.proj?.length||0)<g.count*6&&(g.proj=new Float32Array(g.count*6));let b=g.proj,y=g.hand?100:0;m.calls++,m.vertices+=g.used;for(let R=0,L=0;L<g.count*6;R+=14,L+=6){let C=_[R]-s[0],T=_[R+1]-s[1],M=_[R+2]-s[2],E=C*o+M*r,S=-E*a+T*c;b[L]=e*.5+n*(C*r-M*o)/S,b[L+1]=t*.5-n*(c*E+a*T)/S,b[L+2]=S>.04?1/S:0;let A=_[R+3],w=_[R+4],D=_[R+5],O=Math.sqrt(A*A+w*w+D*D)||1,Y=255*f*((_[R+2]<-.15?.964:.832)+(.042*A+.155*w-.06*D)/O);b[L+3]=_[R+6]*Y+h,b[L+4]=_[R+7]*Y+d,b[L+5]=_[R+8]*Y+p}for(let R=0;R<g.used;R+=3){let L=v[R]*6,C=v[R+1]*6,T=v[R+2]*6;if(!b[L+2]||!b[C+2]||!b[T+2])continue;let M=b[L],E=b[L+1],S=b[C],A=b[C+1],w=b[T],D=b[T+1],O=S-M,Y=A-E,te=w-M,W=D-E,j=O*W-Y*te;if(j>=-1e-6)continue;let Z=Math.max(0,Math.ceil(Math.min(M,S,w))),H=Math.min(e-1,Math.floor(Math.max(M,S,w))),K=Math.max(0,Math.ceil(Math.min(E,A,D))),ie=Math.min(t-1,Math.floor(Math.max(E,A,D)));if(Z>H||K>ie)continue;let pe=W/j,Ge=-Y/j,nt=-te/j,Ue=O/j,st=(Z-M)*pe+(K-E)*nt,ot=(Z-M)*Ge+(K-E)*Ue;for(let vt=K;vt<=ie;vt++,st+=nt,ot+=Ue){let qe=st,ne=ot,le=vt*e+Z;for(let fe=Z;fe<=H;fe++,le++,qe+=pe,ne+=Ge){let Ae=1-qe-ne;if(qe<-1e-6||ne<-1e-6||Ae<-1e-6)continue;let z=y+Ae*b[L+2]+qe*b[C+2]+ne*b[T+2];if(!(z<=l[le])){l[le]=z;for(let $=0;$<3;$++)u[le*4+$]=Ae*b[L+3+$]+qe*b[C+3+$]+ne*b[T+3+$];u[le*4+3]=255}}}}}}QX.figuras22={prepare:_p,raster:vp,estudio:du};})();
