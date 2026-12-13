(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const uo="174",Mh=0,Wo=1,yh=2,cl=1,ll=2,Rn=3,qn=0,ke=1,Qt=2,In=0,Oi=1,he=2,Xo=3,qo=4,wh=5,ai=100,Sh=101,bh=102,Th=103,Eh=104,Ch=200,Ah=201,Rh=202,Ph=203,xa=204,_a=205,Ih=206,Lh=207,Dh=208,Nh=209,Uh=210,Fh=211,Bh=212,Oh=213,kh=214,Ma=0,ya=1,wa=2,Hi=3,Sa=4,ba=5,Ta=6,Ea=7,hl=0,zh=1,Hh=2,Vn=0,ul=1,dl=2,fl=3,_r=4,pl=5,ml=6,gl=7,vl=300,Gi=301,Vi=302,Ca=303,Aa=304,Mr=306,Mn=1e3,ci=1001,Ra=1002,en=1003,Gh=1004,Cs=1005,xn=1006,Cr=1007,li=1008,Un=1009,xl=1010,_l=1011,gs=1012,fo=1013,hi=1014,_n=1015,Ln=1016,po=1017,mo=1018,Wi=1020,Ml=35902,yl=1021,wl=1022,pn=1023,Sl=1024,bl=1025,ki=1026,Xi=1027,go=1028,vo=1029,Tl=1030,xo=1031,_o=1033,ar=33776,or=33777,cr=33778,lr=33779,Pa=35840,Ia=35841,La=35842,Da=35843,Na=36196,Ua=37492,Fa=37496,Ba=37808,Oa=37809,ka=37810,za=37811,Ha=37812,Ga=37813,Va=37814,Wa=37815,Xa=37816,qa=37817,$a=37818,Ya=37819,Ka=37820,Za=37821,hr=36492,ja=36494,Ja=36495,El=36283,Qa=36284,to=36285,eo=36286,Vh=3200,Wh=3201,Cl=0,Xh=1,Gn="",ae="srgb",qi="srgb-linear",dr="linear",fe="srgb",gi=7680,$o=519,qh=512,$h=513,Yh=514,Al=515,Kh=516,Zh=517,jh=518,Jh=519,no=35044,Yo="300 es",Pn=2e3,fr=2001;class Yi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ar=Math.PI/180,io=180/Math.PI;function Dn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[s&255]+Ge[s>>8&255]+Ge[s>>16&255]+Ge[s>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function Qh(s,t){return(s%t+t)%t}function Rr(s,t,e){return(1-e)*s+e*t}function vn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Mt{constructor(t=0,e=0){Mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,n,i,r,a,o,c,l){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],m=n[2],u=n[5],v=n[8],g=i[0],p=i[3],d=i[6],M=i[1],x=i[4],_=i[7],R=i[2],P=i[5],L=i[8];return r[0]=a*g+o*M+c*R,r[3]=a*p+o*x+c*P,r[6]=a*d+o*_+c*L,r[1]=l*g+h*M+f*R,r[4]=l*p+h*x+f*P,r[7]=l*d+h*_+f*L,r[2]=m*g+u*M+v*R,r[5]=m*p+u*x+v*P,r[8]=m*d+u*_+v*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,m=o*c-h*r,u=l*r-a*c,v=e*f+n*m+i*u;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=f*g,t[1]=(i*l-h*n)*g,t[2]=(o*n-i*a)*g,t[3]=m*g,t[4]=(h*e-i*c)*g,t[5]=(i*r-o*e)*g,t[6]=u*g,t[7]=(n*c-l*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Pr.makeScale(t,e)),this}rotate(t){return this.premultiply(Pr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Pr=new $t;function Rl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function vs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tu(){const s=vs("canvas");return s.style.display="block",s}const Ko={};function ii(s){s in Ko||(Ko[s]=!0,console.warn(s))}function eu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function nu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function iu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zo=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jo=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function su(){const s={enabled:!0,workingColorSpace:qi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gn?dr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[qi]:{primaries:t,whitePoint:n,transfer:dr,toXYZ:Zo,fromXYZ:jo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ae},outputColorSpaceConfig:{drawingBufferColorSpace:ae}},[ae]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:Zo,fromXYZ:jo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ae}}}),s}const ie=su();function Nn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let vi;class ru{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vi===void 0&&(vi=vs("canvas")),vi.width=t.width,vi.height=t.height;const n=vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Nn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let au=0;class Mo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=Dn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ir(i[a].image)):r.push(Ir(i[a]))}else r=Ir(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ir(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ru.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ou=0;class ze extends Yi{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=ci,i=ci,r=xn,a=li,o=pn,c=Un,l=ze.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Dn(),this.name="",this.source=new Mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mn:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mn:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=vl;ze.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,n=0,i=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],f=c[8],m=c[1],u=c[5],v=c[9],g=c[2],p=c[6],d=c[10];if(Math.abs(h-m)<.01&&Math.abs(f-g)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+m)<.1&&Math.abs(f+g)<.1&&Math.abs(v+p)<.1&&Math.abs(l+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(u+1)/2,R=(d+1)/2,P=(h+m)/4,L=(f+g)/4,D=(v+p)/4;return x>_&&x>R?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=P/n,r=L/n):_>R?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=P/i,r=D/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=L/r,i=D/r),this.set(n,i,r,e),this}let M=Math.sqrt((p-v)*(p-v)+(f-g)*(f-g)+(m-h)*(m-h));return Math.abs(M)<.001&&(M=1),this.x=(p-v)/M,this.y=(f-g)/M,this.z=(m-h)/M,this.w=Math.acos((l+u+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cu extends Yi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ze(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Mo(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mn extends cu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Pl extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class lu extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=en,this.minFilter=en,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3];const m=r[a+0],u=r[a+1],v=r[a+2],g=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=m,t[e+1]=u,t[e+2]=v,t[e+3]=g;return}if(f!==g||c!==m||l!==u||h!==v){let p=1-o;const d=c*m+l*u+h*v+f*g,M=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const R=Math.sqrt(x),P=Math.atan2(R,d*M);p=Math.sin(p*P)/R,o=Math.sin(o*P)/R}const _=o*M;if(c=c*p+m*_,l=l*p+u*_,h=h*p+v*_,f=f*p+g*_,p===1-o){const R=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=R,l*=R,h*=R,f*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=r[a],m=r[a+1],u=r[a+2],v=r[a+3];return t[e]=o*v+h*f+c*u-l*m,t[e+1]=c*v+h*m+l*f-o*u,t[e+2]=l*v+h*u+o*m-c*f,t[e+3]=h*v-o*f-c*m-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),f=o(r/2),m=c(n/2),u=c(i/2),v=c(r/2);switch(a){case"XYZ":this._x=m*h*f+l*u*v,this._y=l*u*f-m*h*v,this._z=l*h*v+m*u*f,this._w=l*h*f-m*u*v;break;case"YXZ":this._x=m*h*f+l*u*v,this._y=l*u*f-m*h*v,this._z=l*h*v-m*u*f,this._w=l*h*f+m*u*v;break;case"ZXY":this._x=m*h*f-l*u*v,this._y=l*u*f+m*h*v,this._z=l*h*v+m*u*f,this._w=l*h*f-m*u*v;break;case"ZYX":this._x=m*h*f-l*u*v,this._y=l*u*f+m*h*v,this._z=l*h*v-m*u*f,this._w=l*h*f+m*u*v;break;case"YZX":this._x=m*h*f+l*u*v,this._y=l*u*f+m*h*v,this._z=l*h*v-m*u*f,this._w=l*h*f-m*u*v;break;case"XZY":this._x=m*h*f-l*u*v,this._y=l*u*f-m*h*v,this._z=l*h*v+m*u*f,this._w=l*h*f+m*u*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],m=n+o+f;if(m>0){const u=.5/Math.sqrt(m+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-i)*u}else if(n>o&&n>f){const u=2*Math.sqrt(1+n-o-f);this._w=(h-c)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+l)/u}else if(o>f){const u=2*Math.sqrt(1+o-n-f);this._w=(r-l)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-n-o);this._w=(a-i)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,m=Math.sin(e*h)/l;return this._w=a*f+this._w*m,this._x=n*f+this._x*m,this._y=i*f+this._y*m,this._z=r*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=i+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lr.copy(this).projectOnVector(t),this.sub(Lr)}reflect(t){return this.sub(Lr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lr=new A,Jo=new bs;class fi{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),As.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),As.copy(n.boundingBox)),As.applyMatrix4(t.matrixWorld),this.union(As)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ji),Rs.subVectors(this.max,Ji),xi.subVectors(t.a,Ji),_i.subVectors(t.b,Ji),Mi.subVectors(t.c,Ji),Fn.subVectors(_i,xi),Bn.subVectors(Mi,_i),Zn.subVectors(xi,Mi);let e=[0,-Fn.z,Fn.y,0,-Bn.z,Bn.y,0,-Zn.z,Zn.y,Fn.z,0,-Fn.x,Bn.z,0,-Bn.x,Zn.z,0,-Zn.x,-Fn.y,Fn.x,0,-Bn.y,Bn.x,0,-Zn.y,Zn.x,0];return!Dr(e,xi,_i,Mi,Rs)||(e=[1,0,0,0,1,0,0,0,1],!Dr(e,xi,_i,Mi,Rs))?!1:(Ps.crossVectors(Fn,Bn),e=[Ps.x,Ps.y,Ps.z],Dr(e,xi,_i,Mi,Rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bn=[new A,new A,new A,new A,new A,new A,new A,new A],un=new A,As=new fi,xi=new A,_i=new A,Mi=new A,Fn=new A,Bn=new A,Zn=new A,Ji=new A,Rs=new A,Ps=new A,jn=new A;function Dr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){jn.fromArray(s,r);const o=i.x*Math.abs(jn.x)+i.y*Math.abs(jn.y)+i.z*Math.abs(jn.z),c=t.dot(jn),l=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const hu=new fi,Qi=new A,Nr=new A;class pi{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):hu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qi.subVectors(t,this.center);const e=Qi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Qi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qi.copy(t.center).add(Nr)),this.expandByPoint(Qi.copy(t.center).sub(Nr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new A,Ur=new A,Is=new A,On=new A,Fr=new A,Ls=new A,Br=new A;class yo{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ur.copy(t).add(e).multiplyScalar(.5),Is.copy(e).sub(t).normalize(),On.copy(this.origin).sub(Ur);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Is),o=On.dot(this.direction),c=-On.dot(Is),l=On.lengthSq(),h=Math.abs(1-a*a);let f,m,u,v;if(h>0)if(f=a*c-o,m=a*o-c,v=r*h,f>=0)if(m>=-v)if(m<=v){const g=1/h;f*=g,m*=g,u=f*(f+a*m+2*o)+m*(a*f+m+2*c)+l}else m=r,f=Math.max(0,-(a*m+o)),u=-f*f+m*(m+2*c)+l;else m=-r,f=Math.max(0,-(a*m+o)),u=-f*f+m*(m+2*c)+l;else m<=-v?(f=Math.max(0,-(-a*r+o)),m=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+m*(m+2*c)+l):m<=v?(f=0,m=Math.min(Math.max(-r,-c),r),u=m*(m+2*c)+l):(f=Math.max(0,-(a*r+o)),m=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+m*(m+2*c)+l);else m=a>0?-r:r,f=Math.max(0,-(a*m+o)),u=-f*f+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Ur).addScaledVector(Is,m),u}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);const n=Tn.dot(this.direction),i=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,m=this.origin;return l>=0?(n=(t.min.x-m.x)*l,i=(t.max.x-m.x)*l):(n=(t.max.x-m.x)*l,i=(t.min.x-m.x)*l),h>=0?(r=(t.min.y-m.y)*h,a=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,a=(t.min.y-m.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-m.z)*f,c=(t.max.z-m.z)*f):(o=(t.max.z-m.z)*f,c=(t.min.z-m.z)*f),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,i,r){Fr.subVectors(e,t),Ls.subVectors(n,t),Br.crossVectors(Fr,Ls);let a=this.direction.dot(Br),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;On.subVectors(this.origin,t);const c=o*this.direction.dot(Ls.crossVectors(On,Ls));if(c<0)return null;const l=o*this.direction.dot(Fr.cross(On));if(l<0||c+l>a)return null;const h=-o*On.dot(Br);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,n,i,r,a,o,c,l,h,f,m,u,v,g,p){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,f,m,u,v,g,p)}set(t,e,n,i,r,a,o,c,l,h,f,m,u,v,g,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=m,d[3]=u,d[7]=v,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/yi.setFromMatrixColumn(t,0).length(),r=1/yi.setFromMatrixColumn(t,1).length(),a=1/yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const m=a*h,u=a*f,v=o*h,g=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+v*l,e[5]=m-g*l,e[9]=-o*c,e[2]=g-m*l,e[6]=v+u*l,e[10]=a*c}else if(t.order==="YXZ"){const m=c*h,u=c*f,v=l*h,g=l*f;e[0]=m+g*o,e[4]=v*o-u,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-v,e[6]=g+m*o,e[10]=a*c}else if(t.order==="ZXY"){const m=c*h,u=c*f,v=l*h,g=l*f;e[0]=m-g*o,e[4]=-a*f,e[8]=v+u*o,e[1]=u+v*o,e[5]=a*h,e[9]=g-m*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const m=a*h,u=a*f,v=o*h,g=o*f;e[0]=c*h,e[4]=v*l-u,e[8]=m*l+g,e[1]=c*f,e[5]=g*l+m,e[9]=u*l-v,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const m=a*c,u=a*l,v=o*c,g=o*l;e[0]=c*h,e[4]=g-m*f,e[8]=v*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*f+v,e[10]=m-g*f}else if(t.order==="XZY"){const m=a*c,u=a*l,v=o*c,g=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=m*f+g,e[5]=a*h,e[9]=u*f-v,e[2]=v*f-u,e[6]=o*h,e[10]=g*f+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uu,t,du)}lookAt(t,e,n){const i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),kn.crossVectors(n,Je),kn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),kn.crossVectors(n,Je)),kn.normalize(),Ds.crossVectors(Je,kn),i[0]=kn.x,i[4]=Ds.x,i[8]=Je.x,i[1]=kn.y,i[5]=Ds.y,i[9]=Je.y,i[2]=kn.z,i[6]=Ds.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],m=n[9],u=n[13],v=n[2],g=n[6],p=n[10],d=n[14],M=n[3],x=n[7],_=n[11],R=n[15],P=i[0],L=i[4],D=i[8],b=i[12],S=i[1],C=i[5],K=i[9],$=i[13],Q=i[2],U=i[6],O=i[10],V=i[14],k=i[3],ht=i[7],ft=i[11],yt=i[15];return r[0]=a*P+o*S+c*Q+l*k,r[4]=a*L+o*C+c*U+l*ht,r[8]=a*D+o*K+c*O+l*ft,r[12]=a*b+o*$+c*V+l*yt,r[1]=h*P+f*S+m*Q+u*k,r[5]=h*L+f*C+m*U+u*ht,r[9]=h*D+f*K+m*O+u*ft,r[13]=h*b+f*$+m*V+u*yt,r[2]=v*P+g*S+p*Q+d*k,r[6]=v*L+g*C+p*U+d*ht,r[10]=v*D+g*K+p*O+d*ft,r[14]=v*b+g*$+p*V+d*yt,r[3]=M*P+x*S+_*Q+R*k,r[7]=M*L+x*C+_*U+R*ht,r[11]=M*D+x*K+_*O+R*ft,r[15]=M*b+x*$+_*V+R*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],m=t[10],u=t[14],v=t[3],g=t[7],p=t[11],d=t[15];return v*(+r*c*f-i*l*f-r*o*m+n*l*m+i*o*u-n*c*u)+g*(+e*c*u-e*l*m+r*a*m-i*a*u+i*l*h-r*c*h)+p*(+e*l*f-e*o*u-r*a*f+n*a*u+r*o*h-n*l*h)+d*(-i*o*h-e*c*f+e*o*m+i*a*f-n*a*m+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],m=t[10],u=t[11],v=t[12],g=t[13],p=t[14],d=t[15],M=f*p*l-g*m*l+g*c*u-o*p*u-f*c*d+o*m*d,x=v*m*l-h*p*l-v*c*u+a*p*u+h*c*d-a*m*d,_=h*g*l-v*f*l+v*o*u-a*g*u-h*o*d+a*f*d,R=v*f*c-h*g*c-v*o*m+a*g*m+h*o*p-a*f*p,P=e*M+n*x+i*_+r*R;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/P;return t[0]=M*L,t[1]=(g*m*r-f*p*r-g*i*u+n*p*u+f*i*d-n*m*d)*L,t[2]=(o*p*r-g*c*r+g*i*l-n*p*l-o*i*d+n*c*d)*L,t[3]=(f*c*r-o*m*r-f*i*l+n*m*l+o*i*u-n*c*u)*L,t[4]=x*L,t[5]=(h*p*r-v*m*r+v*i*u-e*p*u-h*i*d+e*m*d)*L,t[6]=(v*c*r-a*p*r-v*i*l+e*p*l+a*i*d-e*c*d)*L,t[7]=(a*m*r-h*c*r+h*i*l-e*m*l-a*i*u+e*c*u)*L,t[8]=_*L,t[9]=(v*f*r-h*g*r-v*n*u+e*g*u+h*n*d-e*f*d)*L,t[10]=(a*g*r-v*o*r+v*n*l-e*g*l-a*n*d+e*o*d)*L,t[11]=(h*o*r-a*f*r-h*n*l+e*f*l+a*n*u-e*o*u)*L,t[12]=R*L,t[13]=(h*g*i-v*f*i+v*n*m-e*g*m-h*n*p+e*f*p)*L,t[14]=(v*o*i-a*g*i-v*n*c+e*g*c+a*n*p-e*o*p)*L,t[15]=(a*f*i-h*o*i+h*n*c-e*f*c-a*n*m+e*o*m)*L,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,m=r*l,u=r*h,v=r*f,g=a*h,p=a*f,d=o*f,M=c*l,x=c*h,_=c*f,R=n.x,P=n.y,L=n.z;return i[0]=(1-(g+d))*R,i[1]=(u+_)*R,i[2]=(v-x)*R,i[3]=0,i[4]=(u-_)*P,i[5]=(1-(m+d))*P,i[6]=(p+M)*P,i[7]=0,i[8]=(v+x)*L,i[9]=(p-M)*L,i[10]=(1-(m+g))*L,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=yi.set(i[0],i[1],i[2]).length();const a=yi.set(i[4],i[5],i[6]).length(),o=yi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],dn.copy(this);const l=1/r,h=1/a,f=1/o;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=f,dn.elements[9]*=f,dn.elements[10]*=f,e.setFromRotationMatrix(dn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Pn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),f=(e+t)/(e-t),m=(n+i)/(n-i);let u,v;if(o===Pn)u=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===fr)u=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Pn){const c=this.elements,l=1/(e-t),h=1/(n-i),f=1/(a-r),m=(e+t)*l,u=(n+i)*h;let v,g;if(o===Pn)v=(a+r)*f,g=-2*f;else if(o===fr)v=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=g,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const yi=new A,dn=new ue,uu=new A(0,0,0),du=new A(1,1,1),kn=new A,Ds=new A,Je=new A,Qo=new ue,tc=new bs;class yn{constructor(t=0,e=0,n=0,i=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],f=i[2],m=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tc.setFromEuler(this),this.setFromQuaternion(tc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class Il{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let fu=0;const ec=new A,wi=new bs,En=new ue,Ns=new A,ts=new A,pu=new A,mu=new bs,nc=new A(1,0,0),ic=new A(0,1,0),sc=new A(0,0,1),rc={type:"added"},gu={type:"removed"},Si={type:"childadded",child:null},Or={type:"childremoved",child:null};class Ae extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new A,e=new yn,n=new bs,i=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new $t}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.multiply(wi),this}rotateOnWorldAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.premultiply(wi),this}rotateX(t){return this.rotateOnAxis(nc,t)}rotateY(t){return this.rotateOnAxis(ic,t)}rotateZ(t){return this.rotateOnAxis(sc,t)}translateOnAxis(t,e){return ec.copy(t).applyQuaternion(this.quaternion),this.position.add(ec.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nc,t)}translateY(t){return this.translateOnAxis(ic,t)}translateZ(t){return this.translateOnAxis(sc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ns.copy(t):Ns.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(ts,Ns,this.up):En.lookAt(Ns,ts,this.up),this.quaternion.setFromRotationMatrix(En),i&&(En.extractRotation(i.matrixWorld),wi.setFromRotationMatrix(En),this.quaternion.premultiply(wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rc),Si.child=t,this.dispatchEvent(Si),Si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gu),Or.child=t,this.dispatchEvent(Or),Or.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rc),Si.child=t,this.dispatchEvent(Si),Si.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,t,pu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,mu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),m=a(t.skeletons),u=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),m.length>0&&(n.skeletons=m),u.length>0&&(n.animations=u),v.length>0&&(n.nodes=v)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ae.DEFAULT_UP=new A(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new A,Cn=new A,kr=new A,An=new A,bi=new A,Ti=new A,ac=new A,zr=new A,Hr=new A,Gr=new A,Vr=new me,Wr=new me,Xr=new me;class on{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),fn.subVectors(t,e),i.cross(fn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){fn.subVectors(i,e),Cn.subVectors(n,e),kr.subVectors(t,e);const a=fn.dot(fn),o=fn.dot(Cn),c=fn.dot(kr),l=Cn.dot(Cn),h=Cn.dot(kr),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const m=1/f,u=(l*c-o*h)*m,v=(a*h-o*c)*m;return r.set(1-u-v,v,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,An)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,An.x),c.addScaledVector(a,An.y),c.addScaledVector(o,An.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Vr.setScalar(0),Wr.setScalar(0),Xr.setScalar(0),Vr.fromBufferAttribute(t,e),Wr.fromBufferAttribute(t,n),Xr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Vr,r.x),a.addScaledVector(Wr,r.y),a.addScaledVector(Xr,r.z),a}static isFrontFacing(t,e,n,i){return fn.subVectors(n,e),Cn.subVectors(t,e),fn.cross(Cn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),fn.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return on.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return on.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return on.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return on.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return on.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;bi.subVectors(i,n),Ti.subVectors(r,n),zr.subVectors(t,n);const c=bi.dot(zr),l=Ti.dot(zr);if(c<=0&&l<=0)return e.copy(n);Hr.subVectors(t,i);const h=bi.dot(Hr),f=Ti.dot(Hr);if(h>=0&&f<=h)return e.copy(i);const m=c*f-h*l;if(m<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(bi,a);Gr.subVectors(t,r);const u=bi.dot(Gr),v=Ti.dot(Gr);if(v>=0&&u<=v)return e.copy(r);const g=u*l-c*v;if(g<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(n).addScaledVector(Ti,o);const p=h*v-u*f;if(p<=0&&f-h>=0&&u-v>=0)return ac.subVectors(r,i),o=(f-h)/(f-h+(u-v)),e.copy(i).addScaledVector(ac,o);const d=1/(p+g+m);return a=g*d,o=m*d,e.copy(n).addScaledVector(bi,a).addScaledVector(Ti,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ll={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Us={h:0,s:0,l:0};function qr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=Qh(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qr(a,r,t+1/3),this.g=qr(a,r,t),this.b=qr(a,r,t-1/3)}return ie.toWorkingColorSpace(this,i),this}setStyle(t,e=ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ae){const n=Ll[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ae){return ie.fromWorkingColorSpace(Ve.copy(this),t),Math.round(te(Ve.r*255,0,255))*65536+Math.round(te(Ve.g*255,0,255))*256+Math.round(te(Ve.b*255,0,255))}getHexString(t=ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Ve.copy(this),e);const n=Ve.r,i=Ve.g,r=Ve.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=ae){ie.fromWorkingColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,i=Ve.b;return t!==ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(Us);const n=Rr(zn.h,Us.h,e),i=Rr(zn.s,Us.s,e),r=Rr(zn.l,Us.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Ft;Ft.NAMES=Ll;let vu=0;class $n extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=Oi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xa,this.blendDst=_a,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$o,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xa&&(n.blendSrc=this.blendSrc),this.blendDst!==_a&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$o&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class le extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new A,Fs=new Mt;let xu=0;class Be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=no,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fs.fromBufferAttribute(this,e),Fs.applyMatrix3(t),this.setXY(e,Fs.x,Fs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==no&&(t.usage=this.usage),t}}class Dl extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Nl extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let _u=0;const an=new ue,$r=new Ae,Ei=new A,Qe=new fi,es=new fi,Fe=new A;class Re extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rl(t)?Nl:Dl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return $r.lookAt(t),$r.updateMatrix(),this.applyMatrix4($r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ei).negate(),this.translate(Ei.x,Ei.y,Ei.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];es.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(Qe.min,es.min),Qe.expandByPoint(Fe),Fe.addVectors(Qe.max,es.max),Qe.expandByPoint(Fe)):(Qe.expandByPoint(es.min),Qe.expandByPoint(es.max))}Qe.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Fe.fromBufferAttribute(o,l),c&&(Ei.fromBufferAttribute(t,l),Fe.add(Ei)),i=Math.max(i,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new A,c[D]=new A;const l=new A,h=new A,f=new A,m=new Mt,u=new Mt,v=new Mt,g=new A,p=new A;function d(D,b,S){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,S),m.fromBufferAttribute(r,D),u.fromBufferAttribute(r,b),v.fromBufferAttribute(r,S),h.sub(l),f.sub(l),u.sub(m),v.sub(m);const C=1/(u.x*v.y-v.x*u.y);isFinite(C)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-u.y).multiplyScalar(C),p.copy(f).multiplyScalar(u.x).addScaledVector(h,-v.x).multiplyScalar(C),o[D].add(g),o[b].add(g),o[S].add(g),c[D].add(p),c[b].add(p),c[S].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,b=M.length;D<b;++D){const S=M[D],C=S.start,K=S.count;for(let $=C,Q=C+K;$<Q;$+=3)d(t.getX($+0),t.getX($+1),t.getX($+2))}const x=new A,_=new A,R=new A,P=new A;function L(D){R.fromBufferAttribute(i,D),P.copy(R);const b=o[D];x.copy(b),x.sub(R.multiplyScalar(R.dot(b))).normalize(),_.crossVectors(P,b);const C=_.dot(c[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,C)}for(let D=0,b=M.length;D<b;++D){const S=M[D],C=S.start,K=S.count;for(let $=C,Q=C+K;$<Q;$+=3)L(t.getX($+0)),L(t.getX($+1)),L(t.getX($+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,u=n.count;m<u;m++)n.setXYZ(m,0,0,0);const i=new A,r=new A,a=new A,o=new A,c=new A,l=new A,h=new A,f=new A;if(t)for(let m=0,u=t.count;m<u;m+=3){const v=t.getX(m+0),g=t.getX(m+1),p=t.getX(m+2);i.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let m=0,u=e.count;m<u;m+=3)i.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,f=o.normalized,m=new l.constructor(c.length*h);let u=0,v=0;for(let g=0,p=c.length;g<p;g++){o.isInterleavedBufferAttribute?u=c[g]*o.data.stride+o.offset:u=c[g]*h;for(let d=0;d<h;d++)m[v++]=l[u++]}return new Be(m,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){const m=l[h],u=t(m,n);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,m=l.length;f<m;f++){const u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let m=0,u=f.length;m<u;m++)h.push(f[m].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const oc=new ue,Jn=new yo,Bs=new pi,cc=new A,Os=new A,ks=new A,zs=new A,Yr=new A,Hs=new A,lc=new A,Gs=new A;class I extends Ae{constructor(t=new Re,e=new le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Hs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],f=r[c];h!==0&&(Yr.fromBufferAttribute(f,t),a?Hs.addScaledVector(Yr,h):Hs.addScaledVector(Yr.sub(e),h))}e.add(Hs)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere),Bs.applyMatrix4(r),Jn.copy(t.ray).recast(t.near),!(Bs.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(Bs,cc)===null||Jn.origin.distanceToSquared(cc)>(t.far-t.near)**2))&&(oc.copy(r).invert(),Jn.copy(t.ray).applyMatrix4(oc),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Jn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,m=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=m.length;v<g;v++){const p=m[v],d=a[p.materialIndex],M=Math.max(p.start,u.start),x=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let _=M,R=x;_<R;_+=3){const P=o.getX(_),L=o.getX(_+1),D=o.getX(_+2);i=Vs(this,d,t,n,l,h,f,P,L,D),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const v=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let p=v,d=g;p<d;p+=3){const M=o.getX(p),x=o.getX(p+1),_=o.getX(p+2);i=Vs(this,a,t,n,l,h,f,M,x,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,g=m.length;v<g;v++){const p=m[v],d=a[p.materialIndex],M=Math.max(p.start,u.start),x=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let _=M,R=x;_<R;_+=3){const P=_,L=_+1,D=_+2;i=Vs(this,d,t,n,l,h,f,P,L,D),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const v=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let p=v,d=g;p<d;p+=3){const M=p,x=p+1,_=p+2;i=Vs(this,a,t,n,l,h,f,M,x,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Mu(s,t,e,n,i,r,a,o){let c;if(t.side===ke?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===qn,o),c===null)return null;Gs.copy(o),Gs.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Gs);return l<e.near||l>e.far?null:{distance:l,point:Gs.clone(),object:s}}function Vs(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,Os),s.getVertexPosition(c,ks),s.getVertexPosition(l,zs);const h=Mu(s,t,e,n,Os,ks,zs,lc);if(h){const f=new A;on.getBarycoord(lc,Os,ks,zs,f),i&&(h.uv=on.getInterpolatedAttribute(i,o,c,l,f,new Mt)),r&&(h.uv1=on.getInterpolatedAttribute(r,o,c,l,f,new Mt)),a&&(h.normal=on.getInterpolatedAttribute(a,o,c,l,f,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const m={a:o,b:c,c:l,normal:new A,materialIndex:0};on.getNormal(Os,ks,zs,m.normal),h.face=m,h.barycoord=f}return h}class Yt extends Re{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],f=[];let m=0,u=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,i,a,2),v("x","z","y",1,-1,t,n,-e,i,a,3),v("x","y","z",1,-1,t,e,n,i,r,4),v("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(f,2));function v(g,p,d,M,x,_,R,P,L,D,b){const S=_/L,C=R/D,K=_/2,$=R/2,Q=P/2,U=L+1,O=D+1;let V=0,k=0;const ht=new A;for(let ft=0;ft<O;ft++){const yt=ft*C-$;for(let St=0;St<U;St++){const Tt=St*S-K;ht[g]=Tt*M,ht[p]=yt*x,ht[d]=Q,l.push(ht.x,ht.y,ht.z),ht[g]=0,ht[p]=0,ht[d]=P>0?1:-1,h.push(ht.x,ht.y,ht.z),f.push(St/L),f.push(1-ft/D),V+=1}}for(let ft=0;ft<D;ft++)for(let yt=0;yt<L;yt++){const St=m+yt+U*ft,Tt=m+yt+U*(ft+1),Z=m+(yt+1)+U*(ft+1),rt=m+(yt+1)+U*ft;c.push(St,Tt,rt),c.push(Tt,Z,rt),k+=6}o.addGroup(u,k,b),u+=k,m+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function $i(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function $e(s){const t={};for(let e=0;e<s.length;e++){const n=$i(s[e]);for(const i in n)t[i]=n[i]}return t}function yu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ul(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const xs={clone:$i,merge:$e};var wu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Su=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ce extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wu,this.fragmentShader=Su,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$i(t.uniforms),this.uniformsGroups=yu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Fl extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new A,hc=new Mt,uc=new Mt;class Ze extends Fl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return io*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,hc,uc),e.subVectors(uc,hc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ci=-90,Ai=1;class bu extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ze(Ci,Ai,t,e);i.layers=this.layers,this.add(i);const r=new Ze(Ci,Ai,t,e);r.layers=this.layers,this.add(r);const a=new Ze(Ci,Ai,t,e);a.layers=this.layers,this.add(a);const o=new Ze(Ci,Ai,t,e);o.layers=this.layers,this.add(o);const c=new Ze(Ci,Ai,t,e);c.layers=this.layers,this.add(c);const l=new Ze(Ci,Ai,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),m=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,m,u),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Bl extends ze{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Gi,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Tu extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Bl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Yt(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:In});r.uniforms.tEquirect.value=e;const a=new I(i,r),o=e.minFilter;return e.minFilter===li&&(e.minFilter=xn),new bu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class Ut extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Eu={type:"move"};class Kr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const g of t.hand.values()){const p=e.getJointPose(g,n),d=this._getHandJoint(l,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],m=h.position.distanceTo(f.position),u=.02,v=.005;l.inputState.pinching&&m>u+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&m<=u-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Eu)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class wo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new wo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class So extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Cu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=no,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qe=new A;class pr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),i=pe(i,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new pr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ve extends $n{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ri;const ns=new A,Pi=new A,Ii=new A,Li=new Mt,is=new Mt,Ol=new ue,Ws=new A,ss=new A,Xs=new A,dc=new Mt,Zr=new Mt,fc=new Mt;class Me extends Ae{constructor(t=new ve){if(super(),this.isSprite=!0,this.type="Sprite",Ri===void 0){Ri=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cu(e,5);Ri.setIndex([0,1,2,0,2,3]),Ri.setAttribute("position",new pr(n,3,0,!1)),Ri.setAttribute("uv",new pr(n,2,3,!1))}this.geometry=Ri,this.material=t,this.center=new Mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pi.setFromMatrixScale(this.matrixWorld),Ol.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ii.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pi.multiplyScalar(-Ii.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;qs(Ws.set(-.5,-.5,0),Ii,a,Pi,i,r),qs(ss.set(.5,-.5,0),Ii,a,Pi,i,r),qs(Xs.set(.5,.5,0),Ii,a,Pi,i,r),dc.set(0,0),Zr.set(1,0),fc.set(1,1);let o=t.ray.intersectTriangle(Ws,ss,Xs,!1,ns);if(o===null&&(qs(ss.set(-.5,.5,0),Ii,a,Pi,i,r),Zr.set(0,1),o=t.ray.intersectTriangle(Ws,Xs,ss,!1,ns),o===null))return;const c=t.ray.origin.distanceTo(ns);c<t.near||c>t.far||e.push({distance:c,point:ns.clone(),uv:on.getInterpolation(ns,Ws,ss,Xs,dc,Zr,fc,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function qs(s,t,e,n,i,r){Li.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(is.x=r*Li.x-i*Li.y,is.y=i*Li.x+r*Li.y):is.copy(Li),s.copy(t),s.x+=is.x,s.y+=is.y,s.applyMatrix4(Ol)}class Au extends ze{constructor(t=null,e=1,n=1,i,r,a,o,c,l=en,h=en,f,m){super(null,a,o,c,l,h,i,r,f,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pc extends Be{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Di=new ue,mc=new ue,$s=[],gc=new fi,Ru=new ue,rs=new I,as=new pi;class ge extends I{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ru)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Di),gc.copy(t.boundingBox).applyMatrix4(Di),this.boundingBox.union(gc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Di),as.copy(t.boundingSphere).applyMatrix4(Di),this.boundingSphere.union(as)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(rs.geometry=this.geometry,rs.material=this.material,rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(n),t.ray.intersectsSphere(as)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Di),mc.multiplyMatrices(n,Di),rs.matrixWorld=mc,rs.raycast(t,$s);for(let a=0,o=$s.length;a<o;a++){const c=$s[a];c.instanceId=r,c.object=this,e.push(c)}$s.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Au(new Float32Array(i*this.count),i,this.count,go,_n));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const jr=new A,Pu=new A,Iu=new $t;class si{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=jr.subVectors(n,e).cross(Pu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(jr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Iu.getNormalMatrix(t),i=this.coplanarPoint(jr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qn=new pi,Ys=new A;class bo{constructor(t=new si,e=new si,n=new si,i=new si,r=new si,a=new si){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],f=i[6],m=i[7],u=i[8],v=i[9],g=i[10],p=i[11],d=i[12],M=i[13],x=i[14],_=i[15];if(n[0].setComponents(c-r,m-l,p-u,_-d).normalize(),n[1].setComponents(c+r,m+l,p+u,_+d).normalize(),n[2].setComponents(c+a,m+h,p+v,_+M).normalize(),n[3].setComponents(c-a,m-h,p-v,_-M).normalize(),n[4].setComponents(c-o,m-f,p-g,_-x).normalize(),e===Pn)n[5].setComponents(c+o,m+f,p+g,_+x).normalize();else if(e===fr)n[5].setComponents(o,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(t){return Qn.center.set(0,0,0),Qn.radius=.7071067811865476,Qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ys.x=i.normal.x>0?t.max.x:t.min.x,Ys.y=i.normal.y>0?t.max.y:t.min.y,Ys.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kl extends $n{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const mr=new A,gr=new A,vc=new ue,os=new yo,Ks=new pi,Jr=new A,xc=new A;class Lu extends Ae{constructor(t=new Re,e=new kl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)mr.fromBufferAttribute(e,i-1),gr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=mr.distanceTo(gr);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(i),Ks.radius+=r,t.ray.intersectsSphere(Ks)===!1)return;vc.copy(i).invert(),os.copy(t.ray).applyMatrix4(vc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,m=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let g=u,p=v-1;g<p;g+=l){const d=h.getX(g),M=h.getX(g+1),x=Zs(this,t,os,c,d,M,g);x&&e.push(x)}if(this.isLineLoop){const g=h.getX(v-1),p=h.getX(u),d=Zs(this,t,os,c,g,p,v-1);d&&e.push(d)}}else{const u=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let g=u,p=v-1;g<p;g+=l){const d=Zs(this,t,os,c,g,g+1,g);d&&e.push(d)}if(this.isLineLoop){const g=Zs(this,t,os,c,v-1,u,v-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Zs(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(mr.fromBufferAttribute(o,i),gr.fromBufferAttribute(o,r),e.distanceSqToSegment(mr,gr,Jr,xc)>n)return;Jr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Jr);if(!(l<t.near||l>t.far))return{distance:l,point:xc.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}class To extends $n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _c=new ue,so=new yo,js=new pi,Js=new A;class zl extends Ae{constructor(t=new Re,e=new To){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(i),js.radius+=r,t.ray.intersectsSphere(js)===!1)return;_c.copy(i).invert(),so.copy(t.ray).applyMatrix4(_c);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){const m=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let v=m,g=u;v<g;v++){const p=l.getX(v);Js.fromBufferAttribute(f,p),Mc(Js,p,c,i,t,e,this)}}else{const m=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let v=m,g=u;v<g;v++)Js.fromBufferAttribute(f,v),Mc(Js,v,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Mc(s,t,e,n,i,r,a){const o=so.distanceSqToPoint(s);if(o<e){const c=new A;so.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class be extends ze{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hl extends ze{constructor(t,e,n,i,r,a,o,c,l,h=ki){if(h!==ki&&h!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ki&&(n=hi),n===void 0&&h===Xi&&(n=Wi),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:en,this.minFilter=c!==void 0?c:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],m=n[i+1]-h,u=(a-h)/m;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new Mt:new A);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new A,i=[],r=[],a=[],o=new A,c=new ue;for(let u=0;u<=t;u++){const v=u/t;i[u]=this.getTangentAt(v,new A)}r[0]=new A,a[0]=new A;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),f=Math.abs(i[0].y),m=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),m<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(te(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,v))}a[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(te(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(i[v],u*v)),a[v].crossVectors(i[v],r[v])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Eo extends wn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Mt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=c-this.aX,u=l-this.aY;c=m*h-u*f+this.aX,l=m*f+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Du extends Eo{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Co(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let m=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+f)+(c-o)/f;m*=h,u*=h,i(a,o,m,u)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Qs=new A,Qr=new Co,ta=new Co,ea=new Co;class nn extends wn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Qs.subVectors(i[0],i[1]).add(i[0]),l=Qs);const f=i[o%r],m=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Qs.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Qs),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(m),u),p=Math.pow(m.distanceToSquared(h),u);g<1e-4&&(g=1),v<1e-4&&(v=g),p<1e-4&&(p=g),Qr.initNonuniformCatmullRom(l.x,f.x,m.x,h.x,v,g,p),ta.initNonuniformCatmullRom(l.y,f.y,m.y,h.y,v,g,p),ea.initNonuniformCatmullRom(l.z,f.z,m.z,h.z,v,g,p)}else this.curveType==="catmullrom"&&(Qr.initCatmullRom(l.x,f.x,m.x,h.x,this.tension),ta.initCatmullRom(l.y,f.y,m.y,h.y,this.tension),ea.initCatmullRom(l.z,f.z,m.z,h.z,this.tension));return n.set(Qr.calc(c),ta.calc(c),ea.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function yc(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function Nu(s,t){const e=1-s;return e*e*t}function Uu(s,t){return 2*(1-s)*s*t}function Fu(s,t){return s*s*t}function ds(s,t,e,n){return Nu(s,t)+Uu(s,e)+Fu(s,n)}function Bu(s,t){const e=1-s;return e*e*e*t}function Ou(s,t){const e=1-s;return 3*e*e*s*t}function ku(s,t){return 3*(1-s)*s*s*t}function zu(s,t){return s*s*s*t}function fs(s,t,e,n,i){return Bu(s,t)+Ou(s,e)+ku(s,n)+zu(s,i)}class Gl extends wn{constructor(t=new Mt,e=new Mt,n=new Mt,i=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Mt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fs(t,i.x,r.x,a.x,o.x),fs(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hu extends wn{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fs(t,i.x,r.x,a.x,o.x),fs(t,i.y,r.y,a.y,o.y),fs(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vl extends wn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gu extends wn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wl extends wn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ds(t,i.x,r.x,a.x),ds(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xl extends wn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ds(t,i.x,r.x,a.x),ds(t,i.y,r.y,a.y),ds(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ql extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(yc(o,c.x,l.x,h.x,f.x),yc(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Mt().fromArray(i))}return this}}var vr=Object.freeze({__proto__:null,ArcCurve:Du,CatmullRomCurve3:nn,CubicBezierCurve:Gl,CubicBezierCurve3:Hu,EllipseCurve:Eo,LineCurve:Vl,LineCurve3:Gu,QuadraticBezierCurve:Wl,QuadraticBezierCurve3:Xl,SplineCurve:ql});class Vu extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new vr[i.type]().fromJSON(i))}return this}}class wc extends Vu{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Vl(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Wl(this.currentPoint.clone(),new Mt(t,e),new Mt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new Gl(this.currentPoint.clone(),new Mt(t,e),new Mt(n,i),new Mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ql(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){const l=new Eo(t,e,n,i,r,a,o,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ye extends Re{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new A,h=new Mt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,m=3;f<=e;f++,m+=3){const u=n+f/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[m]/t+1)/2,h.y=(a[m+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Bt extends Re{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],f=[],m=[],u=[];let v=0;const g=[],p=n/2;let d=0;M(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(m,3)),this.setAttribute("uv",new se(u,2));function M(){const _=new A,R=new A;let P=0;const L=(e-t)/n;for(let D=0;D<=r;D++){const b=[],S=D/r,C=S*(e-t)+t;for(let K=0;K<=i;K++){const $=K/i,Q=$*c+o,U=Math.sin(Q),O=Math.cos(Q);R.x=C*U,R.y=-S*n+p,R.z=C*O,f.push(R.x,R.y,R.z),_.set(U,L,O).normalize(),m.push(_.x,_.y,_.z),u.push($,1-S),b.push(v++)}g.push(b)}for(let D=0;D<i;D++)for(let b=0;b<r;b++){const S=g[b][D],C=g[b+1][D],K=g[b+1][D+1],$=g[b][D+1];(t>0||b!==0)&&(h.push(S,C,$),P+=3),(e>0||b!==r-1)&&(h.push(C,K,$),P+=3)}l.addGroup(d,P,0),d+=P}function x(_){const R=v,P=new Mt,L=new A;let D=0;const b=_===!0?t:e,S=_===!0?1:-1;for(let K=1;K<=i;K++)f.push(0,p*S,0),m.push(0,S,0),u.push(.5,.5),v++;const C=v;for(let K=0;K<=i;K++){const Q=K/i*c+o,U=Math.cos(Q),O=Math.sin(Q);L.x=b*O,L.y=p*S,L.z=b*U,f.push(L.x,L.y,L.z),m.push(0,S,0),P.x=U*.5+.5,P.y=O*.5*S+.5,u.push(P.x,P.y),v++}for(let K=0;K<i;K++){const $=R+K,Q=C+K;_===!0?h.push(Q,Q+1,$):h.push(Q+1,Q,$),D+=3}l.addGroup(d,D,_===!0?1:2),d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xt extends Bt{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Xt(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yr extends Re{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const x=new A,_=new A,R=new A;for(let P=0;P<e.length;P+=3)u(e[P+0],x),u(e[P+1],_),u(e[P+2],R),c(x,_,R,M)}function c(M,x,_,R){const P=R+1,L=[];for(let D=0;D<=P;D++){L[D]=[];const b=M.clone().lerp(_,D/P),S=x.clone().lerp(_,D/P),C=P-D;for(let K=0;K<=C;K++)K===0&&D===P?L[D][K]=b:L[D][K]=b.clone().lerp(S,K/C)}for(let D=0;D<P;D++)for(let b=0;b<2*(P-D)-1;b++){const S=Math.floor(b/2);b%2===0?(m(L[D][S+1]),m(L[D+1][S]),m(L[D][S])):(m(L[D][S+1]),m(L[D+1][S+1]),m(L[D+1][S]))}}function l(M){const x=new A;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(M),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){const M=new A;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const _=p(M)/2/Math.PI+.5,R=d(M)/Math.PI+.5;a.push(_,1-R)}v(),f()}function f(){for(let M=0;M<a.length;M+=6){const x=a[M+0],_=a[M+2],R=a[M+4],P=Math.max(x,_,R),L=Math.min(x,_,R);P>.9&&L<.1&&(x<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function m(M){r.push(M.x,M.y,M.z)}function u(M,x){const _=M*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function v(){const M=new A,x=new A,_=new A,R=new A,P=new Mt,L=new Mt,D=new Mt;for(let b=0,S=0;b<r.length;b+=9,S+=6){M.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),P.set(a[S+0],a[S+1]),L.set(a[S+2],a[S+3]),D.set(a[S+4],a[S+5]),R.copy(M).add(x).add(_).divideScalar(3);const C=p(R);g(P,S+0,M,C),g(L,S+2,x,C),g(D,S+4,_,C)}}function g(M,x,_,R){R<0&&M.x===1&&(a[x]=M.x-1),_.x===0&&_.z===0&&(a[x]=R/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yr(t.vertices,t.indices,t.radius,t.details)}}class _s extends yr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _s(t.radius,t.detail)}}class Ao extends wc{constructor(t){super(t),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new wc().fromJSON(i))}return this}}class Wu{static triangulate(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let a=$l(t,0,r,n,!0);const o=[];if(!a||a.next===a.prev)return o;let c,l,h,f,m,u,v;if(i&&(a=Ku(t,e,a,n)),t.length>80*n){c=h=t[0],l=f=t[1];for(let g=n;g<r;g+=n)m=t[g],u=t[g+1],m<c&&(c=m),u<l&&(l=u),m>h&&(h=m),u>f&&(f=u);v=Math.max(h-c,f-l),v=v!==0?32767/v:0}return Ms(a,o,n,c,l,v,0),o}}function $l(s,t,e,n,i){let r,a;if(i===ad(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Sc(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Sc(r,s[r],s[r+1],a);return a&&wr(a,a.next)&&(ws(a),a=a.next),a}function ui(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(wr(e,e.next)||Se(e.prev,e,e.next)===0)){if(ws(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ms(s,t,e,n,i,r,a){if(!s)return;!a&&r&&td(s,n,i,r);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?qu(s,n,i,r):Xu(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),ws(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=$u(ui(s),t,e),Ms(s,t,e,n,i,r,2)):a===2&&Yu(s,t,e,n,i,r):Ms(ui(s),t,e,n,i,r,1);break}}}function Xu(s){const t=s.prev,e=s,n=s.next;if(Se(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=i<r?i<a?i:a:r<a?r:a,f=o<c?o<l?o:l:c<l?c:l,m=i>r?i>a?i:a:r>a?r:a,u=o>c?o>l?o:l:c>l?c:l;let v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=m&&v.y>=f&&v.y<=u&&Fi(i,o,r,c,a,l,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function qu(s,t,e,n){const i=s.prev,r=s,a=s.next;if(Se(i,r,a)>=0)return!1;const o=i.x,c=r.x,l=a.x,h=i.y,f=r.y,m=a.y,u=o<c?o<l?o:l:c<l?c:l,v=h<f?h<m?h:m:f<m?f:m,g=o>c?o>l?o:l:c>l?c:l,p=h>f?h>m?h:m:f>m?f:m,d=ro(u,v,t,e,n),M=ro(g,p,t,e,n);let x=s.prevZ,_=s.nextZ;for(;x&&x.z>=d&&_&&_.z<=M;){if(x.x>=u&&x.x<=g&&x.y>=v&&x.y<=p&&x!==i&&x!==a&&Fi(o,h,c,f,l,m,x.x,x.y)&&Se(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=u&&_.x<=g&&_.y>=v&&_.y<=p&&_!==i&&_!==a&&Fi(o,h,c,f,l,m,_.x,_.y)&&Se(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=d;){if(x.x>=u&&x.x<=g&&x.y>=v&&x.y<=p&&x!==i&&x!==a&&Fi(o,h,c,f,l,m,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=M;){if(_.x>=u&&_.x<=g&&_.y>=v&&_.y<=p&&_!==i&&_!==a&&Fi(o,h,c,f,l,m,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function $u(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!wr(i,r)&&Yl(i,n,n.next,r)&&ys(i,r)&&ys(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ws(n),ws(n.next),n=s=r),n=n.next}while(n!==s);return ui(n)}function Yu(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&id(a,o)){let c=Kl(a,o);a=ui(a,a.next),c=ui(c,c.next),Ms(a,t,e,n,i,r,0),Ms(c,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Ku(s,t,e,n){const i=[];let r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:s.length,l=$l(s,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(nd(l));for(i.sort(Zu),r=0;r<i.length;r++)e=ju(i[r],e);return e}function Zu(s,t){return s.x-t.x}function ju(s,t){const e=Ju(s,t);if(!e)return t;const n=Kl(e,s);return ui(n,n.next),ui(e,e.next)}function Ju(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const m=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=r&&m>n&&(n=m,i=e.x<e.next.x?e:e.next,m===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,c=i.x,l=i.y;let h=1/0,f;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Fi(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),ys(e,s)&&(f<h||f===h&&(e.x>i.x||e.x===i.x&&Qu(i,e)))&&(i=e,h=f)),e=e.next;while(e!==o);return i}function Qu(s,t){return Se(s.prev,s,t.prev)<0&&Se(t.next,s,s.next)<0}function td(s,t,e,n){let i=s;do i.z===0&&(i.z=ro(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ed(i)}function ed(s){let t,e,n,i,r,a,o,c,l=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(a>1);return s}function ro(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function nd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Fi(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function id(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!sd(s,t)&&(ys(s,t)&&ys(t,s)&&rd(s,t)&&(Se(s.prev,s,t.prev)||Se(s,t.prev,t))||wr(s,t)&&Se(s.prev,s,s.next)>0&&Se(t.prev,t,t.next)>0)}function Se(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function wr(s,t){return s.x===t.x&&s.y===t.y}function Yl(s,t,e,n){const i=er(Se(s,t,e)),r=er(Se(s,t,n)),a=er(Se(e,n,s)),o=er(Se(e,n,t));return!!(i!==r&&a!==o||i===0&&tr(s,e,t)||r===0&&tr(s,n,t)||a===0&&tr(e,s,n)||o===0&&tr(e,t,n))}function tr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function er(s){return s>0?1:s<0?-1:0}function sd(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Yl(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ys(s,t){return Se(s.prev,s,s.next)<0?Se(s,t,s.next)>=0&&Se(s,s.prev,t)>=0:Se(s,t,s.prev)<0||Se(s,s.next,t)<0}function rd(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Kl(s,t){const e=new ao(s.i,s.x,s.y),n=new ao(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Sc(s,t,e,n){const i=new ao(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ws(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ao(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ad(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class ps{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return ps.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];bc(t),Tc(n,t);let a=t.length;e.forEach(bc);for(let c=0;c<e.length;c++)i.push(a),a+=e[c].length,Tc(n,e[c]);const o=Wu.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function bc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Tc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Sr extends Re{constructor(t=new Ao([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new se(i,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:u-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:od;let x,_=!1,R,P,L,D;d&&(x=d.getSpacedPoints(h),_=!0,m=!1,R=d.computeFrenetFrames(h,!1),P=new A,L=new A,D=new A),m||(p=0,u=0,v=0,g=0);const b=o.extractPoints(l);let S=b.shape;const C=b.holes;if(!ps.isClockWise(S)){S=S.reverse();for(let j=0,z=C.length;j<z;j++){const y=C[j];ps.isClockWise(y)&&(C[j]=y.reverse())}}const $=ps.triangulateShape(S,C),Q=S;for(let j=0,z=C.length;j<z;j++){const y=C[j];S=S.concat(y)}function U(j,z,y){return z||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(z,y)}const O=S.length,V=$.length;function k(j,z,y){let it,H,pt;const dt=j.x-z.x,bt=j.y-z.y,st=y.x-j.x,E=y.y-j.y,w=dt*dt+bt*bt,X=dt*E-bt*st;if(Math.abs(X)>Number.EPSILON){const N=Math.sqrt(w),F=Math.sqrt(st*st+E*E),Y=z.x-bt/N,mt=z.y+dt/N,at=y.x-E/F,xt=y.y+st/F,kt=((at-Y)*E-(xt-mt)*st)/(dt*E-bt*st);it=Y+dt*kt-j.x,H=mt+bt*kt-j.y;const _t=it*it+H*H;if(_t<=2)return new Mt(it,H);pt=Math.sqrt(_t/2)}else{let N=!1;dt>Number.EPSILON?st>Number.EPSILON&&(N=!0):dt<-Number.EPSILON?st<-Number.EPSILON&&(N=!0):Math.sign(bt)===Math.sign(E)&&(N=!0),N?(it=-bt,H=dt,pt=Math.sqrt(w)):(it=dt,H=bt,pt=Math.sqrt(w/2))}return new Mt(it/pt,H/pt)}const ht=[];for(let j=0,z=Q.length,y=z-1,it=j+1;j<z;j++,y++,it++)y===z&&(y=0),it===z&&(it=0),ht[j]=k(Q[j],Q[y],Q[it]);const ft=[];let yt,St=ht.concat();for(let j=0,z=C.length;j<z;j++){const y=C[j];yt=[];for(let it=0,H=y.length,pt=H-1,dt=it+1;it<H;it++,pt++,dt++)pt===H&&(pt=0),dt===H&&(dt=0),yt[it]=k(y[it],y[pt],y[dt]);ft.push(yt),St=St.concat(yt)}for(let j=0;j<p;j++){const z=j/p,y=u*Math.cos(z*Math.PI/2),it=v*Math.sin(z*Math.PI/2)+g;for(let H=0,pt=Q.length;H<pt;H++){const dt=U(Q[H],ht[H],it);lt(dt.x,dt.y,-y)}for(let H=0,pt=C.length;H<pt;H++){const dt=C[H];yt=ft[H];for(let bt=0,st=dt.length;bt<st;bt++){const E=U(dt[bt],yt[bt],it);lt(E.x,E.y,-y)}}}const Tt=v+g;for(let j=0;j<O;j++){const z=m?U(S[j],St[j],Tt):S[j];_?(L.copy(R.normals[0]).multiplyScalar(z.x),P.copy(R.binormals[0]).multiplyScalar(z.y),D.copy(x[0]).add(L).add(P),lt(D.x,D.y,D.z)):lt(z.x,z.y,0)}for(let j=1;j<=h;j++)for(let z=0;z<O;z++){const y=m?U(S[z],St[z],Tt):S[z];_?(L.copy(R.normals[j]).multiplyScalar(y.x),P.copy(R.binormals[j]).multiplyScalar(y.y),D.copy(x[j]).add(L).add(P),lt(D.x,D.y,D.z)):lt(y.x,y.y,f/h*j)}for(let j=p-1;j>=0;j--){const z=j/p,y=u*Math.cos(z*Math.PI/2),it=v*Math.sin(z*Math.PI/2)+g;for(let H=0,pt=Q.length;H<pt;H++){const dt=U(Q[H],ht[H],it);lt(dt.x,dt.y,f+y)}for(let H=0,pt=C.length;H<pt;H++){const dt=C[H];yt=ft[H];for(let bt=0,st=dt.length;bt<st;bt++){const E=U(dt[bt],yt[bt],it);_?lt(E.x,E.y+x[h-1].y,x[h-1].x+y):lt(E.x,E.y,f+y)}}}Z(),rt();function Z(){const j=i.length/3;if(m){let z=0,y=O*z;for(let it=0;it<V;it++){const H=$[it];B(H[2]+y,H[1]+y,H[0]+y)}z=h+p*2,y=O*z;for(let it=0;it<V;it++){const H=$[it];B(H[0]+y,H[1]+y,H[2]+y)}}else{for(let z=0;z<V;z++){const y=$[z];B(y[2],y[1],y[0])}for(let z=0;z<V;z++){const y=$[z];B(y[0]+O*h,y[1]+O*h,y[2]+O*h)}}n.addGroup(j,i.length/3-j,0)}function rt(){const j=i.length/3;let z=0;ut(Q,z),z+=Q.length;for(let y=0,it=C.length;y<it;y++){const H=C[y];ut(H,z),z+=H.length}n.addGroup(j,i.length/3-j,1)}function ut(j,z){let y=j.length;for(;--y>=0;){const it=y;let H=y-1;H<0&&(H=j.length-1);for(let pt=0,dt=h+p*2;pt<dt;pt++){const bt=O*pt,st=O*(pt+1),E=z+it+bt,w=z+H+bt,X=z+H+st,N=z+it+st;tt(E,w,X,N)}}}function lt(j,z,y){c.push(j),c.push(z),c.push(y)}function B(j,z,y){nt(j),nt(z),nt(y);const it=i.length/3,H=M.generateTopUV(n,i,it-3,it-2,it-1);vt(H[0]),vt(H[1]),vt(H[2])}function tt(j,z,y,it){nt(j),nt(z),nt(it),nt(z),nt(y),nt(it);const H=i.length/3,pt=M.generateSideWallUV(n,i,H-6,H-3,H-2,H-1);vt(pt[0]),vt(pt[1]),vt(pt[3]),vt(pt[1]),vt(pt[2]),vt(pt[3])}function nt(j){i.push(c[j*3+0]),i.push(c[j*3+1]),i.push(c[j*3+2])}function vt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new vr[i.type]().fromJSON(i)),new Sr(n,t.options)}}const od={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new Mt(r,a),new Mt(o,c),new Mt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],m=t[i*3],u=t[i*3+1],v=t[i*3+2],g=t[r*3],p=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Mt(a,1-c),new Mt(l,1-f),new Mt(m,1-v),new Mt(g,1-d)]:[new Mt(o,1-c),new Mt(h,1-f),new Mt(u,1-v),new Mt(p,1-d)]}};function cd(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class xe extends yr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xe(t.radius,t.detail)}}class ye extends Re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,f=t/o,m=e/c,u=[],v=[],g=[],p=[];for(let d=0;d<h;d++){const M=d*m-a;for(let x=0;x<l;x++){const _=x*f-r;v.push(_,-M,0),g.push(0,0,1),p.push(x/o),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<o;M++){const x=M+l*d,_=M+l*(d+1),R=M+1+l*(d+1),P=M+1+l*d;u.push(x,_,P),u.push(_,R,P)}this.setIndex(u),this.setAttribute("position",new se(v,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.width,t.height,t.widthSegments,t.heightSegments)}}class cn extends Re{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let f=t;const m=(e-t)/i,u=new A,v=new Mt;for(let g=0;g<=i;g++){for(let p=0;p<=n;p++){const d=r+p/n*a;u.x=f*Math.cos(d),u.y=f*Math.sin(d),c.push(u.x,u.y,u.z),l.push(0,0,1),v.x=(u.x/e+1)/2,v.y=(u.y/e+1)/2,h.push(v.x,v.y)}f+=m}for(let g=0;g<i;g++){const p=g*(n+1);for(let d=0;d<n;d++){const M=d+p,x=M,_=M+n+1,R=M+n+2,P=M+1;o.push(x,_,P),o.push(_,R,P)}}this.setIndex(o),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class De extends Re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],f=new A,m=new A,u=[],v=[],g=[],p=[];for(let d=0;d<=n;d++){const M=[],x=d/n;let _=0;d===0&&a===0?_=.5/e:d===n&&c===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){const P=R/e;f.x=-t*Math.cos(i+P*r)*Math.sin(a+x*o),f.y=t*Math.cos(a+x*o),f.z=t*Math.sin(i+P*r)*Math.sin(a+x*o),v.push(f.x,f.y,f.z),m.copy(f).normalize(),g.push(m.x,m.y,m.z),p.push(P+_,1-x),M.push(l++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){const x=h[d][M+1],_=h[d][M],R=h[d+1][M],P=h[d+1][M+1];(d!==0||a>0)&&u.push(x,_,P),(d!==n-1||c<Math.PI)&&u.push(_,R,P)}this.setIndex(u),this.setAttribute("position",new se(v,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Jt extends Re{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new A,f=new A,m=new A;for(let u=0;u<=n;u++)for(let v=0;v<=i;v++){const g=v/i*r,p=u/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(g),f.y=(t+e*Math.cos(p))*Math.sin(g),f.z=e*Math.sin(p),o.push(f.x,f.y,f.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),m.subVectors(f,h).normalize(),c.push(m.x,m.y,m.z),l.push(v/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let v=1;v<=i;v++){const g=(i+1)*u+v-1,p=(i+1)*(u-1)+v-1,d=(i+1)*(u-1)+v,M=(i+1)*u+v;a.push(g,p,M),a.push(p,d,M)}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jt(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class We extends Re{constructor(t=new Xl(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new A,c=new A,l=new Mt;let h=new A;const f=[],m=[],u=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(m,3)),this.setAttribute("uv",new se(u,2));function g(){for(let x=0;x<e;x++)p(x);p(r===!1?e:0),M(),d()}function p(x){h=t.getPointAt(x/e,h);const _=a.normals[x],R=a.binormals[x];for(let P=0;P<=i;P++){const L=P/i*Math.PI*2,D=Math.sin(L),b=-Math.cos(L);c.x=b*_.x+D*R.x,c.y=b*_.y+D*R.y,c.z=b*_.z+D*R.z,c.normalize(),m.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function d(){for(let x=1;x<=e;x++)for(let _=1;_<=i;_++){const R=(i+1)*(x-1)+(_-1),P=(i+1)*x+(_-1),L=(i+1)*x+_,D=(i+1)*(x-1)+_;v.push(R,P,D),v.push(P,L,D)}}function M(){for(let x=0;x<=e;x++)for(let _=0;_<=i;_++)l.x=x/e,l.y=_/i,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new We(new vr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ld extends Ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ot extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hd extends ot{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ud extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class dd extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ec={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class fd{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,m=l.length;f<m;f+=2){const u=l[f],v=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return v}return null}}}const pd=new fd;class Ro{constructor(t){this.manager=t!==void 0?t:pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";class md extends Ro{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Ec.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=vs("img");function c(){h(),Ec.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(f){h(),i&&i(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class gd extends Ro{constructor(t){super(t)}load(t,e,n,i){const r=new ze,a=new md(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Po extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Zl extends Po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const na=new ue,Cc=new A,Ac=new A;class jl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bo,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Cc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cc),Ac.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ac),e.updateMatrixWorld(),na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Rc=new ue,cs=new A,ia=new A;class vd extends jl{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),cs.setFromMatrixPosition(t.matrixWorld),n.position.copy(cs),ia.copy(n.position),ia.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ia),n.updateMatrixWorld(),i.makeTranslation(-cs.x,-cs.y,-cs.z),Rc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc)}}class xd extends Po{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new vd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Io extends Fl{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class _d extends jl{constructor(){super(new Io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jl extends Po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new _d}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Md extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Ql{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Pc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Pc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Pc(){return performance.now()}function Ic(s,t,e,n){const i=yd(n);switch(e){case yl:return s*t;case Sl:return s*t;case bl:return s*t*2;case go:return s*t/i.components*i.byteLength;case vo:return s*t/i.components*i.byteLength;case Tl:return s*t*2/i.components*i.byteLength;case xo:return s*t*2/i.components*i.byteLength;case wl:return s*t*3/i.components*i.byteLength;case pn:return s*t*4/i.components*i.byteLength;case _o:return s*t*4/i.components*i.byteLength;case ar:case or:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case cr:case lr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ia:case Da:return Math.max(s,16)*Math.max(t,8)/4;case Pa:case La:return Math.max(s,8)*Math.max(t,8)/2;case Na:case Ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ka:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case za:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Va:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Xa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case qa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case $a:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Za:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case hr:case ja:case Ja:return Math.ceil(s/4)*Math.ceil(t/4)*16;case El:case Qa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case to:case eo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yd(s){switch(s){case Un:case xl:return{byteLength:1,components:1};case gs:case _l:case Ln:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case hi:case fo:case _n:return{byteLength:4,components:1};case Ml:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function th(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function wd(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,f=l.byteLength,m=s.createBuffer();s.bindBuffer(c,m),s.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=s.SHORT;else if(l instanceof Uint32Array)u=s.UNSIGNED_INT;else if(l instanceof Int32Array)u=s.INT;else if(l instanceof Int8Array)u=s.BYTE;else if(l instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const h=c.array,f=c.updateRanges;if(s.bindBuffer(l,o),f.length===0)s.bufferSubData(l,0,h);else{f.sort((u,v)=>u.start-v.start);let m=0;for(let u=1;u<f.length;u++){const v=f[m],g=f[u];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++m,f[m]=g)}f.length=m+1;for(let u=0,v=f.length;u<v;u++){const g=f[u];s.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bd=`#ifdef USE_ALPHAHASH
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
#endif`,Td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rd=`#ifdef USE_AOMAP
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
#endif`,Pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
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
#endif`,Ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fd=`#ifdef USE_IRIDESCENCE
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
#endif`,Bd=`#ifdef USE_BUMPMAP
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qd=`#define PI 3.141592653589793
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
} // validated`,$d=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yd=`vec3 transformedNormal = objectNormal;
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
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uf=`#ifdef USE_GRADIENTMAP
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
}`,df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mf=`uniform bool receiveShadow;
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
#endif`,gf=`#ifdef USE_ENVMAP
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
#endif`,vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yf=`PhysicalMaterial material;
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
#endif`,wf=`struct PhysicalMaterial {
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
}`,Sf=`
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ef=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,If=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Df=`#if defined( USE_POINTS_UV )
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
#endif`,Nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`#ifdef USE_MORPHTARGETS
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
#endif`,zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qf=`#ifdef USE_NORMALMAP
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
#endif`,$f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cp=`float getShadowMask() {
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
}`,lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hp=`#ifdef USE_SKINNING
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
#endif`,up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dp=`#ifdef USE_SKINNING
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
#endif`,fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vp=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bp=`uniform sampler2D t2D;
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ep=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`#include <common>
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
}`,Pp=`#if DEPTH_PACKING == 3200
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
}`,Ip=`#define DISTANCE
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
}`,Lp=`#define DISTANCE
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Np=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`uniform float scale;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,Op=`uniform vec3 diffuse;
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
}`,kp=`#define LAMBERT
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
}`,zp=`#define LAMBERT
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
}`,Hp=`#define MATCAP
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
}`,Gp=`#define MATCAP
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
}`,Vp=`#define NORMAL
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
}`,Wp=`#define NORMAL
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
}`,Xp=`#define PHONG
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
}`,qp=`#define PHONG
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
}`,$p=`#define STANDARD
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
}`,Yp=`#define STANDARD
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
}`,Kp=`#define TOON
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
}`,Zp=`#define TOON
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
}`,jp=`uniform float size;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,tm=`uniform vec3 color;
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
}`,em=`uniform float rotation;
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
}`,nm=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Sd,alphahash_pars_fragment:bd,alphamap_fragment:Td,alphamap_pars_fragment:Ed,alphatest_fragment:Cd,alphatest_pars_fragment:Ad,aomap_fragment:Rd,aomap_pars_fragment:Pd,batching_pars_vertex:Id,batching_vertex:Ld,begin_vertex:Dd,beginnormal_vertex:Nd,bsdfs:Ud,iridescence_fragment:Fd,bumpmap_pars_fragment:Bd,clipping_planes_fragment:Od,clipping_planes_pars_fragment:kd,clipping_planes_pars_vertex:zd,clipping_planes_vertex:Hd,color_fragment:Gd,color_pars_fragment:Vd,color_pars_vertex:Wd,color_vertex:Xd,common:qd,cube_uv_reflection_fragment:$d,defaultnormal_vertex:Yd,displacementmap_pars_vertex:Kd,displacementmap_vertex:Zd,emissivemap_fragment:jd,emissivemap_pars_fragment:Jd,colorspace_fragment:Qd,colorspace_pars_fragment:tf,envmap_fragment:ef,envmap_common_pars_fragment:nf,envmap_pars_fragment:sf,envmap_pars_vertex:rf,envmap_physical_pars_fragment:gf,envmap_vertex:af,fog_vertex:of,fog_pars_vertex:cf,fog_fragment:lf,fog_pars_fragment:hf,gradientmap_pars_fragment:uf,lightmap_pars_fragment:df,lights_lambert_fragment:ff,lights_lambert_pars_fragment:pf,lights_pars_begin:mf,lights_toon_fragment:vf,lights_toon_pars_fragment:xf,lights_phong_fragment:_f,lights_phong_pars_fragment:Mf,lights_physical_fragment:yf,lights_physical_pars_fragment:wf,lights_fragment_begin:Sf,lights_fragment_maps:bf,lights_fragment_end:Tf,logdepthbuf_fragment:Ef,logdepthbuf_pars_fragment:Cf,logdepthbuf_pars_vertex:Af,logdepthbuf_vertex:Rf,map_fragment:Pf,map_pars_fragment:If,map_particle_fragment:Lf,map_particle_pars_fragment:Df,metalnessmap_fragment:Nf,metalnessmap_pars_fragment:Uf,morphinstance_vertex:Ff,morphcolor_vertex:Bf,morphnormal_vertex:Of,morphtarget_pars_vertex:kf,morphtarget_vertex:zf,normal_fragment_begin:Hf,normal_fragment_maps:Gf,normal_pars_fragment:Vf,normal_pars_vertex:Wf,normal_vertex:Xf,normalmap_pars_fragment:qf,clearcoat_normal_fragment_begin:$f,clearcoat_normal_fragment_maps:Yf,clearcoat_pars_fragment:Kf,iridescence_pars_fragment:Zf,opaque_fragment:jf,packing:Jf,premultiplied_alpha_fragment:Qf,project_vertex:tp,dithering_fragment:ep,dithering_pars_fragment:np,roughnessmap_fragment:ip,roughnessmap_pars_fragment:sp,shadowmap_pars_fragment:rp,shadowmap_pars_vertex:ap,shadowmap_vertex:op,shadowmask_pars_fragment:cp,skinbase_vertex:lp,skinning_pars_vertex:hp,skinning_vertex:up,skinnormal_vertex:dp,specularmap_fragment:fp,specularmap_pars_fragment:pp,tonemapping_fragment:mp,tonemapping_pars_fragment:gp,transmission_fragment:vp,transmission_pars_fragment:xp,uv_pars_fragment:_p,uv_pars_vertex:Mp,uv_vertex:yp,worldpos_vertex:wp,background_vert:Sp,background_frag:bp,backgroundCube_vert:Tp,backgroundCube_frag:Ep,cube_vert:Cp,cube_frag:Ap,depth_vert:Rp,depth_frag:Pp,distanceRGBA_vert:Ip,distanceRGBA_frag:Lp,equirect_vert:Dp,equirect_frag:Np,linedashed_vert:Up,linedashed_frag:Fp,meshbasic_vert:Bp,meshbasic_frag:Op,meshlambert_vert:kp,meshlambert_frag:zp,meshmatcap_vert:Hp,meshmatcap_frag:Gp,meshnormal_vert:Vp,meshnormal_frag:Wp,meshphong_vert:Xp,meshphong_frag:qp,meshphysical_vert:$p,meshphysical_frag:Yp,meshtoon_vert:Kp,meshtoon_frag:Zp,points_vert:jp,points_frag:Jp,shadow_vert:Qp,shadow_frag:tm,sprite_vert:em,sprite_frag:nm},Et={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},gn={basic:{uniforms:$e([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:$e([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:$e([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:$e([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:$e([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:$e([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:$e([Et.points,Et.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:$e([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:$e([Et.common,Et.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:$e([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:$e([Et.sprite,Et.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:$e([Et.common,Et.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:$e([Et.lights,Et.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};gn.physical={uniforms:$e([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const nr={r:0,b:0,g:0},ti=new yn,im=new ue;function sm(s,t,e,n,i,r,a){const o=new Ft(0);let c=r===!0?0:1,l,h,f=null,m=0,u=null;function v(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function g(x){let _=!1;const R=v(x);R===null?d(o,c):R&&R.isColor&&(d(R,1),_=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(x,_){const R=v(_);R&&(R.isCubeTexture||R.mapping===Mr)?(h===void 0&&(h=new I(new Yt(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:$i(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ti.copy(_.backgroundRotation),ti.x*=-1,ti.y*=-1,ti.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(im.makeRotationFromEuler(ti)),h.material.toneMapped=ie.getTransfer(R.colorSpace)!==fe,(f!==R||m!==R.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,f=R,m=R.version,u=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new I(new ye(2,2),new Ce({name:"BackgroundMaterial",uniforms:$i(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ie.getTransfer(R.colorSpace)!==fe,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||m!==R.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,f=R,m=R.version,u=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,_){x.getRGB(nr,Ul(s)),n.buffers.color.setClear(nr.r,nr.g,nr.b,_,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),c=_,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(o,c)},render:g,addToRenderList:p,dispose:M}}function rm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=m(null);let r=i,a=!1;function o(S,C,K,$,Q){let U=!1;const O=f($,K,C);r!==O&&(r=O,l(r.object)),U=u(S,$,K,Q),U&&v(S,$,K,Q),Q!==null&&t.update(Q,s.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,_(S,C,K,$),Q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function f(S,C,K){const $=K.wireframe===!0;let Q=n[S.id];Q===void 0&&(Q={},n[S.id]=Q);let U=Q[C.id];U===void 0&&(U={},Q[C.id]=U);let O=U[$];return O===void 0&&(O=m(c()),U[$]=O),O}function m(S){const C=[],K=[],$=[];for(let Q=0;Q<e;Q++)C[Q]=0,K[Q]=0,$[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:K,attributeDivisors:$,object:S,attributes:{},index:null}}function u(S,C,K,$){const Q=r.attributes,U=C.attributes;let O=0;const V=K.getAttributes();for(const k in V)if(V[k].location>=0){const ft=Q[k];let yt=U[k];if(yt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor)),ft===void 0||ft.attribute!==yt||yt&&ft.data!==yt.data)return!0;O++}return r.attributesNum!==O||r.index!==$}function v(S,C,K,$){const Q={},U=C.attributes;let O=0;const V=K.getAttributes();for(const k in V)if(V[k].location>=0){let ft=U[k];ft===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(ft=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(ft=S.instanceColor));const yt={};yt.attribute=ft,ft&&ft.data&&(yt.data=ft.data),Q[k]=yt,O++}r.attributes=Q,r.attributesNum=O,r.index=$}function g(){const S=r.newAttributes;for(let C=0,K=S.length;C<K;C++)S[C]=0}function p(S){d(S,0)}function d(S,C){const K=r.newAttributes,$=r.enabledAttributes,Q=r.attributeDivisors;K[S]=1,$[S]===0&&(s.enableVertexAttribArray(S),$[S]=1),Q[S]!==C&&(s.vertexAttribDivisor(S,C),Q[S]=C)}function M(){const S=r.newAttributes,C=r.enabledAttributes;for(let K=0,$=C.length;K<$;K++)C[K]!==S[K]&&(s.disableVertexAttribArray(K),C[K]=0)}function x(S,C,K,$,Q,U,O){O===!0?s.vertexAttribIPointer(S,C,K,Q,U):s.vertexAttribPointer(S,C,K,$,Q,U)}function _(S,C,K,$){g();const Q=$.attributes,U=K.getAttributes(),O=C.defaultAttributeValues;for(const V in U){const k=U[V];if(k.location>=0){let ht=Q[V];if(ht===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(ht=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(ht=S.instanceColor)),ht!==void 0){const ft=ht.normalized,yt=ht.itemSize,St=t.get(ht);if(St===void 0)continue;const Tt=St.buffer,Z=St.type,rt=St.bytesPerElement,ut=Z===s.INT||Z===s.UNSIGNED_INT||ht.gpuType===fo;if(ht.isInterleavedBufferAttribute){const lt=ht.data,B=lt.stride,tt=ht.offset;if(lt.isInstancedInterleavedBuffer){for(let nt=0;nt<k.locationSize;nt++)d(k.location+nt,lt.meshPerAttribute);S.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let nt=0;nt<k.locationSize;nt++)p(k.location+nt);s.bindBuffer(s.ARRAY_BUFFER,Tt);for(let nt=0;nt<k.locationSize;nt++)x(k.location+nt,yt/k.locationSize,Z,ft,B*rt,(tt+yt/k.locationSize*nt)*rt,ut)}else{if(ht.isInstancedBufferAttribute){for(let lt=0;lt<k.locationSize;lt++)d(k.location+lt,ht.meshPerAttribute);S.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let lt=0;lt<k.locationSize;lt++)p(k.location+lt);s.bindBuffer(s.ARRAY_BUFFER,Tt);for(let lt=0;lt<k.locationSize;lt++)x(k.location+lt,yt/k.locationSize,Z,ft,yt*rt,yt/k.locationSize*lt*rt,ut)}}else if(O!==void 0){const ft=O[V];if(ft!==void 0)switch(ft.length){case 2:s.vertexAttrib2fv(k.location,ft);break;case 3:s.vertexAttrib3fv(k.location,ft);break;case 4:s.vertexAttrib4fv(k.location,ft);break;default:s.vertexAttrib1fv(k.location,ft)}}}}M()}function R(){D();for(const S in n){const C=n[S];for(const K in C){const $=C[K];for(const Q in $)h($[Q].object),delete $[Q];delete C[K]}delete n[S]}}function P(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const K in C){const $=C[K];for(const Q in $)h($[Q].object),delete $[Q];delete C[K]}delete n[S.id]}function L(S){for(const C in n){const K=n[C];if(K[S.id]===void 0)continue;const $=K[S.id];for(const Q in $)h($[Q].object),delete $[Q];delete K[S.id]}}function D(){b(),a=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:g,enableAttribute:p,disableUnusedAttributes:M}}function am(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,f){f!==0&&(s.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let v=0;v<f;v++)u+=h[v];e.update(u,n,1)}function c(l,h,f,m){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let v=0;v<l.length;v++)a(l[v],h[v],m[v]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,m,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g]*m[g];e.update(v,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function om(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(L){return!(L!==pn&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){const D=L===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Un&&n.convert(L)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==_n&&!D)}function c(L){if(L==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=v>0,P=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:m,maxTextures:u,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:R,maxSamples:P}}function cm(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new si,o=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){const u=f.length!==0||m||n!==0||i;return i=m,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){e=h(f,m,0)},this.setState=function(f,m,u){const v=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,d=s.get(f);if(!i||v===null||v.length===0||r&&!p)r?h(null):l();else{const M=r?0:n,x=M*4;let _=d.clippingState||null;c.value=_,_=h(v,m,x,u);for(let R=0;R!==x;++R)_[R]=e[R];d.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,m,u,v){const g=f!==null?f.length:0;let p=null;if(g!==0){if(p=c.value,v!==!0||p===null){const d=u+g*4,M=m.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let x=0,_=u;x!==g;++x,_+=4)a.copy(f[x]).applyMatrix4(M,o),a.normal.toArray(p,_),p[_+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function lm(s){let t=new WeakMap;function e(a,o){return o===Ca?a.mapping=Gi:o===Aa&&(a.mapping=Vi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ca||o===Aa)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Tu(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Bi=4,Lc=[.125,.215,.35,.446,.526,.582],oi=20,sa=new Io,Dc=new Ft;let ra=null,aa=0,oa=0,ca=!1;const ri=(1+Math.sqrt(5))/2,Ni=1/ri,Nc=[new A(-ri,Ni,0),new A(ri,Ni,0),new A(-Ni,0,ri),new A(Ni,0,ri),new A(0,ri,-Ni),new A(0,ri,Ni),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],hm=new A;class xr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=hm}=r;ra=this._renderer.getRenderTarget(),aa=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ra,aa,oa),this._renderer.xr.enabled=ca,t.scissorTest=!1,ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gi||t.mapping===Vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ra=this._renderer.getRenderTarget(),aa=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Ln,format:pn,colorSpace:qi,depthBuffer:!1},i=Uc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=um(r)),this._blurMaterial=dm(r,t,e)}return i}_compileMaterial(t){const e=new I(this._lodPlanes[0],t);this._renderer.compile(e,sa)}_sceneToCubeUV(t,e,n,i,r){const c=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,u=f.toneMapping;f.getClearColor(Dc),f.toneMapping=Vn,f.autoClear=!1;const v=new le({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new I(new Yt,v);let p=!1;const d=t.background;d?d.isColor&&(v.color.copy(d),t.background=null,p=!0):(v.color.copy(Dc),p=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const _=this._cubeSize;ir(i,x*_,M>2?_:0,_,_),f.setRenderTarget(i),p&&f.render(g,c),f.render(t,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=m,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Gi||t.mapping===Vi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new I(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;ir(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,sa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nc[(i-r-1)%Nc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new I(this._lodPlanes[i],l),m=l.uniforms,u=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*oi-1),g=r/v,p=isFinite(r)?1+Math.floor(h*g):oi;p>oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${oi}`);const d=[];let M=0;for(let L=0;L<oi;++L){const D=L/g,b=Math.exp(-D*D/2);d.push(b),L===0?M+=b:L<p&&(M+=2*b)}for(let L=0;L<d.length;L++)d[L]=d[L]/M;m.envMap.value=t.texture,m.samples.value=p,m.weights.value=d,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);const{_lodMax:x}=this;m.dTheta.value=v,m.mipInt.value=x-n;const _=this._sizeLods[i],R=3*_*(i>x-Bi?i-x+Bi:0),P=4*(this._cubeSize-_);ir(e,R,P,3*_,2*_),c.setRenderTarget(e),c.render(f,sa)}}function um(s){const t=[],e=[],n=[];let i=s;const r=s-Bi+1+Lc.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-Bi?c=Lc[a-s+Bi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,f=1+l,m=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,v=6,g=3,p=2,d=1,M=new Float32Array(g*v*u),x=new Float32Array(p*v*u),_=new Float32Array(d*v*u);for(let P=0;P<u;P++){const L=P%3*2/3-1,D=P>2?0:-1,b=[L,D,0,L+2/3,D,0,L+2/3,D+1,0,L,D,0,L+2/3,D+1,0,L,D+1,0];M.set(b,g*v*P),x.set(m,p*v*P);const S=[P,P,P,P,P,P];_.set(S,d*v*P)}const R=new Re;R.setAttribute("position",new Be(M,g)),R.setAttribute("uv",new Be(x,p)),R.setAttribute("faceIndex",new Be(_,d)),t.push(R),i>Bi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uc(s,t,e){const n=new mn(s,t,e);return n.texture.mapping=Mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ir(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function dm(s,t,e){const n=new Float32Array(oi),i=new A(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Fc(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Bc(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Lo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function fm(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Ca||c===Aa,h=c===Gi||c===Vi;if(l||h){let f=t.get(o);const m=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return e===null&&(e=new xr(s)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const u=o.image;return l&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new xr(s)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function pm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ii("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function mm(s,t,e,n){const i={},r=new WeakMap;function a(f){const m=f.target;m.index!==null&&t.remove(m.index);for(const v in m.attributes)t.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete i[m.id];const u=r.get(m);u&&(t.remove(u),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function o(f,m){return i[m.id]===!0||(m.addEventListener("dispose",a),i[m.id]=!0,e.memory.geometries++),m}function c(f){const m=f.attributes;for(const u in m)t.update(m[u],s.ARRAY_BUFFER)}function l(f){const m=[],u=f.index,v=f.attributes.position;let g=0;if(u!==null){const M=u.array;g=u.version;for(let x=0,_=M.length;x<_;x+=3){const R=M[x+0],P=M[x+1],L=M[x+2];m.push(R,P,P,L,L,R)}}else if(v!==void 0){const M=v.array;g=v.version;for(let x=0,_=M.length/3-1;x<_;x+=3){const R=x+0,P=x+1,L=x+2;m.push(R,P,P,L,L,R)}}else return;const p=new(Rl(m)?Nl:Dl)(m,1);p.version=g;const d=r.get(f);d&&t.remove(d),r.set(f,p)}function h(f){const m=r.get(f);if(m){const u=f.index;u!==null&&m.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function gm(s,t,e){let n;function i(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function c(m,u){s.drawElements(n,u,r,m*a),e.update(u,n,1)}function l(m,u,v){v!==0&&(s.drawElementsInstanced(n,u,r,m*a,v),e.update(u,n,v))}function h(m,u,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,v);let p=0;for(let d=0;d<v;d++)p+=u[d];e.update(p,n,1)}function f(m,u,v,g){if(v===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<m.length;d++)l(m[d]/a,u[d],g[d]);else{p.multiDrawElementsInstancedWEBGL(n,u,0,r,m,0,g,0,v);let d=0;for(let M=0;M<v;M++)d+=u[M]*g[M];e.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function vm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function xm(s,t,e){const n=new WeakMap,i=new me;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let m=n.get(o);if(m===void 0||m.count!==f){let S=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var u=S;m!==void 0&&m.texture.dispose();const v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let _=0;v===!0&&(_=1),g===!0&&(_=2),p===!0&&(_=3);let R=o.attributes.position.count*_,P=1;R>t.maxTextureSize&&(P=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const L=new Float32Array(R*P*4*f),D=new Pl(L,R,P,f);D.type=_n,D.needsUpdate=!0;const b=_*4;for(let C=0;C<f;C++){const K=d[C],$=M[C],Q=x[C],U=R*P*4*C;for(let O=0;O<K.count;O++){const V=O*b;v===!0&&(i.fromBufferAttribute(K,O),L[U+V+0]=i.x,L[U+V+1]=i.y,L[U+V+2]=i.z,L[U+V+3]=0),g===!0&&(i.fromBufferAttribute($,O),L[U+V+4]=i.x,L[U+V+5]=i.y,L[U+V+6]=i.z,L[U+V+7]=0),p===!0&&(i.fromBufferAttribute(Q,O),L[U+V+8]=i.x,L[U+V+9]=i.y,L[U+V+10]=i.z,L[U+V+11]=Q.itemSize===4?i.w:1)}}m={count:f,texture:D,size:new Mt(R,P)},n.set(o,m),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let v=0;for(let p=0;p<l.length;p++)v+=l[p];const g=o.morphTargetsRelative?1:1-v;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}return{update:r}}function _m(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(i.get(f)!==l&&(t.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const m=c.skeleton;i.get(m)!==l&&(m.update(),i.set(m,l))}return f}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const eh=new ze,Oc=new Hl(1,1),nh=new Pl,ih=new lu,sh=new Bl,kc=[],zc=[],Hc=new Float32Array(16),Gc=new Float32Array(9),Vc=new Float32Array(4);function Ki(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=kc[i];if(r===void 0&&(r=new Float32Array(i),kc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ne(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function br(s,t){let e=zc[t];e===void 0&&(e=new Int32Array(t),zc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Mm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ym(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2fv(this.addr,t),Ue(e,t)}}function wm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;s.uniform3fv(this.addr,t),Ue(e,t)}}function Sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4fv(this.addr,t),Ue(e,t)}}function bm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Vc.set(n),s.uniformMatrix2fv(this.addr,!1,Vc),Ue(e,n)}}function Tm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Gc.set(n),s.uniformMatrix3fv(this.addr,!1,Gc),Ue(e,n)}}function Em(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Hc.set(n),s.uniformMatrix4fv(this.addr,!1,Hc),Ue(e,n)}}function Cm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2iv(this.addr,t),Ue(e,t)}}function Rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3iv(this.addr,t),Ue(e,t)}}function Pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4iv(this.addr,t),Ue(e,t)}}function Im(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2uiv(this.addr,t),Ue(e,t)}}function Dm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3uiv(this.addr,t),Ue(e,t)}}function Nm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4uiv(this.addr,t),Ue(e,t)}}function Um(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Oc.compareFunction=Al,r=Oc):r=eh,e.setTexture2D(t||r,i)}function Fm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ih,i)}function Bm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||sh,i)}function Om(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||nh,i)}function km(s){switch(s){case 5126:return Mm;case 35664:return ym;case 35665:return wm;case 35666:return Sm;case 35674:return bm;case 35675:return Tm;case 35676:return Em;case 5124:case 35670:return Cm;case 35667:case 35671:return Am;case 35668:case 35672:return Rm;case 35669:case 35673:return Pm;case 5125:return Im;case 36294:return Lm;case 36295:return Dm;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return Om}}function zm(s,t){s.uniform1fv(this.addr,t)}function Hm(s,t){const e=Ki(t,this.size,2);s.uniform2fv(this.addr,e)}function Gm(s,t){const e=Ki(t,this.size,3);s.uniform3fv(this.addr,e)}function Vm(s,t){const e=Ki(t,this.size,4);s.uniform4fv(this.addr,e)}function Wm(s,t){const e=Ki(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Xm(s,t){const e=Ki(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function qm(s,t){const e=Ki(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function $m(s,t){s.uniform1iv(this.addr,t)}function Ym(s,t){s.uniform2iv(this.addr,t)}function Km(s,t){s.uniform3iv(this.addr,t)}function Zm(s,t){s.uniform4iv(this.addr,t)}function jm(s,t){s.uniform1uiv(this.addr,t)}function Jm(s,t){s.uniform2uiv(this.addr,t)}function Qm(s,t){s.uniform3uiv(this.addr,t)}function t0(s,t){s.uniform4uiv(this.addr,t)}function e0(s,t,e){const n=this.cache,i=t.length,r=br(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||eh,r[a])}function n0(s,t,e){const n=this.cache,i=t.length,r=br(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ih,r[a])}function i0(s,t,e){const n=this.cache,i=t.length,r=br(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||sh,r[a])}function s0(s,t,e){const n=this.cache,i=t.length,r=br(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||nh,r[a])}function r0(s){switch(s){case 5126:return zm;case 35664:return Hm;case 35665:return Gm;case 35666:return Vm;case 35674:return Wm;case 35675:return Xm;case 35676:return qm;case 5124:case 35670:return $m;case 35667:case 35671:return Ym;case 35668:case 35672:return Km;case 35669:case 35673:return Zm;case 5125:return jm;case 36294:return Jm;case 36295:return Qm;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return s0}}class a0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=km(e.type)}}class o0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r0(e.type)}}class c0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const la=/(\w+)(\])?(\[|\.)?/g;function Wc(s,t){s.seq.push(t),s.map[t.id]=t}function l0(s,t,e){const n=s.name,i=n.length;for(la.lastIndex=0;;){const r=la.exec(n),a=la.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Wc(e,l===void 0?new a0(o,s,t):new o0(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new c0(o),Wc(e,f)),e=f}}}class ur{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);l0(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Xc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const h0=37297;let u0=0;function d0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const qc=new $t;function f0(s){ie._getMatrix(qc,ie.workingColorSpace,s);const t=`mat3( ${qc.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(s)){case dr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function $c(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+d0(s.getShaderSource(t),a)}else return i}function p0(s,t){const e=f0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function m0(s,t){let e;switch(t){case ul:e="Linear";break;case dl:e="Reinhard";break;case fl:e="Cineon";break;case _r:e="ACESFilmic";break;case ml:e="AgX";break;case gl:e="Neutral";break;case pl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const sr=new A;function g0(){ie.getLuminanceCoefficients(sr);const s=sr.x.toFixed(4),t=sr.y.toFixed(4),e=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ls).join(`
`)}function x0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ls(s){return s!==""}function Yc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const M0=/^[ \t]*#include +<([\w\d./]+)>/gm;function oo(s){return s.replace(M0,w0)}const y0=new Map;function w0(s,t){let e=Zt[t];if(e===void 0){const n=y0.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oo(e)}const S0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(s){return s.replace(S0,b0)}function b0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function jc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function T0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===cl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ll?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function E0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Gi:case Vi:t="ENVMAP_TYPE_CUBE";break;case Mr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function C0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Vi:t="ENVMAP_MODE_REFRACTION";break}return t}function A0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case hl:t="ENVMAP_BLENDING_MULTIPLY";break;case zh:t="ENVMAP_BLENDING_MIX";break;case Hh:t="ENVMAP_BLENDING_ADD";break}return t}function R0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function P0(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=T0(e),l=E0(e),h=C0(e),f=A0(e),m=R0(e),u=v0(e),v=x0(r),g=i.createProgram();let p,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ls).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ls).join(`
`),d.length>0&&(d+=`
`)):(p=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),d=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?m0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,p0("linearToOutputTexel",e.outputColorSpace),g0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ls).join(`
`)),a=oo(a),a=Yc(a,e),a=Kc(a,e),o=oo(o),o=Yc(o,e),o=Kc(o,e),a=Zc(a),o=Zc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===Yo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=M+p+a,_=M+d+o,R=Xc(i,i.VERTEX_SHADER,x),P=Xc(i,i.FRAGMENT_SHADER,_);i.attachShader(g,R),i.attachShader(g,P),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function L(C){if(s.debug.checkShaderErrors){const K=i.getProgramInfoLog(g).trim(),$=i.getShaderInfoLog(R).trim(),Q=i.getShaderInfoLog(P).trim();let U=!0,O=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,R,P);else{const V=$c(i,R,"vertex"),k=$c(i,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+K+`
`+V+`
`+k)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):($===""||Q==="")&&(O=!1);O&&(C.diagnostics={runnable:U,programLog:K,vertexShader:{log:$,prefix:p},fragmentShader:{log:Q,prefix:d}})}i.deleteShader(R),i.deleteShader(P),D=new ur(i,g),b=_0(i,g)}let D;this.getUniforms=function(){return D===void 0&&L(this),D};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(g,h0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=P,this}let I0=0;class L0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new D0(t),e.set(t,n)),n}}class D0{constructor(t){this.id=I0++,this.code=t,this.usedTimes=0}}function N0(s,t,e,n,i,r,a){const o=new Il,c=new L0,l=new Set,h=[],f=i.logarithmicDepthBuffer,m=i.vertexTextures;let u=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,S,C,K,$){const Q=K.fog,U=$.geometry,O=b.isMeshStandardMaterial?K.environment:null,V=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),k=V&&V.mapping===Mr?V.image.height:null,ht=v[b.type];b.precision!==null&&(u=i.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const ft=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,yt=ft!==void 0?ft.length:0;let St=0;U.morphAttributes.position!==void 0&&(St=1),U.morphAttributes.normal!==void 0&&(St=2),U.morphAttributes.color!==void 0&&(St=3);let Tt,Z,rt,ut;if(ht){const de=gn[ht];Tt=de.vertexShader,Z=de.fragmentShader}else Tt=b.vertexShader,Z=b.fragmentShader,c.update(b),rt=c.getVertexShaderID(b),ut=c.getFragmentShaderID(b);const lt=s.getRenderTarget(),B=s.state.buffers.depth.getReversed(),tt=$.isInstancedMesh===!0,nt=$.isBatchedMesh===!0,vt=!!b.map,j=!!b.matcap,z=!!V,y=!!b.aoMap,it=!!b.lightMap,H=!!b.bumpMap,pt=!!b.normalMap,dt=!!b.displacementMap,bt=!!b.emissiveMap,st=!!b.metalnessMap,E=!!b.roughnessMap,w=b.anisotropy>0,X=b.clearcoat>0,N=b.dispersion>0,F=b.iridescence>0,Y=b.sheen>0,mt=b.transmission>0,at=w&&!!b.anisotropyMap,xt=X&&!!b.clearcoatMap,kt=X&&!!b.clearcoatNormalMap,_t=X&&!!b.clearcoatRoughnessMap,Rt=F&&!!b.iridescenceMap,Ot=F&&!!b.iridescenceThicknessMap,zt=Y&&!!b.sheenColorMap,Lt=Y&&!!b.sheenRoughnessMap,ee=!!b.specularMap,Kt=!!b.specularColorMap,_e=!!b.specularIntensityMap,G=mt&&!!b.transmissionMap,Ct=mt&&!!b.thicknessMap,ct=!!b.gradientMap,gt=!!b.alphaMap,It=b.alphaTest>0,Pt=!!b.alphaHash,qt=!!b.extensions;let Te=Vn;b.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Te=s.toneMapping);const He={shaderID:ht,shaderType:b.type,shaderName:b.name,vertexShader:Tt,fragmentShader:Z,defines:b.defines,customVertexShaderID:rt,customFragmentShaderID:ut,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:nt,batchingColor:nt&&$._colorsTexture!==null,instancing:tt,instancingColor:tt&&$.instanceColor!==null,instancingMorph:tt&&$.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:qi,alphaToCoverage:!!b.alphaToCoverage,map:vt,matcap:j,envMap:z,envMapMode:z&&V.mapping,envMapCubeUVHeight:k,aoMap:y,lightMap:it,bumpMap:H,normalMap:pt,displacementMap:m&&dt,emissiveMap:bt,normalMapObjectSpace:pt&&b.normalMapType===Xh,normalMapTangentSpace:pt&&b.normalMapType===Cl,metalnessMap:st,roughnessMap:E,anisotropy:w,anisotropyMap:at,clearcoat:X,clearcoatMap:xt,clearcoatNormalMap:kt,clearcoatRoughnessMap:_t,dispersion:N,iridescence:F,iridescenceMap:Rt,iridescenceThicknessMap:Ot,sheen:Y,sheenColorMap:zt,sheenRoughnessMap:Lt,specularMap:ee,specularColorMap:Kt,specularIntensityMap:_e,transmission:mt,transmissionMap:G,thicknessMap:Ct,gradientMap:ct,opaque:b.transparent===!1&&b.blending===Oi&&b.alphaToCoverage===!1,alphaMap:gt,alphaTest:It,alphaHash:Pt,combine:b.combine,mapUv:vt&&g(b.map.channel),aoMapUv:y&&g(b.aoMap.channel),lightMapUv:it&&g(b.lightMap.channel),bumpMapUv:H&&g(b.bumpMap.channel),normalMapUv:pt&&g(b.normalMap.channel),displacementMapUv:dt&&g(b.displacementMap.channel),emissiveMapUv:bt&&g(b.emissiveMap.channel),metalnessMapUv:st&&g(b.metalnessMap.channel),roughnessMapUv:E&&g(b.roughnessMap.channel),anisotropyMapUv:at&&g(b.anisotropyMap.channel),clearcoatMapUv:xt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:kt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&g(b.sheenRoughnessMap.channel),specularMapUv:ee&&g(b.specularMap.channel),specularColorMapUv:Kt&&g(b.specularColorMap.channel),specularIntensityMapUv:_e&&g(b.specularIntensityMap.channel),transmissionMapUv:G&&g(b.transmissionMap.channel),thicknessMapUv:Ct&&g(b.thicknessMap.channel),alphaMapUv:gt&&g(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pt||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!U.attributes.uv&&(vt||gt),fog:!!Q,useFog:b.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:B,skinning:$.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:St,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Te,decodeVideoTexture:vt&&b.map.isVideoTexture===!0&&ie.getTransfer(b.map.colorSpace)===fe,decodeVideoTextureEmissive:bt&&b.emissiveMap.isVideoTexture===!0&&ie.getTransfer(b.emissiveMap.colorSpace)===fe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Qt,flipSided:b.side===ke,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&b.extensions.multiDraw===!0||nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function d(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)S.push(C),S.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(M(S,b),x(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function M(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function x(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const S=v[b.type];let C;if(S){const K=gn[S];C=xs.clone(K.uniforms)}else C=b.uniforms;return C}function R(b,S){let C;for(let K=0,$=h.length;K<$;K++){const Q=h[K];if(Q.cacheKey===S){C=Q,++C.usedTimes;break}}return C===void 0&&(C=new P0(s,S,b,r),h.push(C)),C}function P(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function L(b){c.remove(b)}function D(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:R,releaseProgram:P,releaseShaderCache:L,programs:h,dispose:D}}function U0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function F0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Jc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Qc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f,m,u,v,g,p){let d=s[t];return d===void 0?(d={id:f.id,object:f,geometry:m,material:u,groupOrder:v,renderOrder:f.renderOrder,z:g,group:p},s[t]=d):(d.id=f.id,d.object=f,d.geometry=m,d.material=u,d.groupOrder=v,d.renderOrder=f.renderOrder,d.z=g,d.group=p),t++,d}function o(f,m,u,v,g,p){const d=a(f,m,u,v,g,p);u.transmission>0?n.push(d):u.transparent===!0?i.push(d):e.push(d)}function c(f,m,u,v,g,p){const d=a(f,m,u,v,g,p);u.transmission>0?n.unshift(d):u.transparent===!0?i.unshift(d):e.unshift(d)}function l(f,m){e.length>1&&e.sort(f||F0),n.length>1&&n.sort(m||Jc),i.length>1&&i.sort(m||Jc)}function h(){for(let f=t,m=s.length;f<m;f++){const u=s[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function B0(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Qc,s.set(n,[a])):i>=r.length?(a=new Qc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function O0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Ft};break;case"SpotLight":e={position:new A,direction:new A,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function k0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let z0=0;function H0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function G0(s){const t=new O0,e=k0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);const i=new A,r=new ue,a=new ue;function o(l){let h=0,f=0,m=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,v=0,g=0,p=0,d=0,M=0,x=0,_=0,R=0,P=0,L=0;l.sort(H0);for(let b=0,S=l.length;b<S;b++){const C=l[b],K=C.color,$=C.intensity,Q=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=K.r*$,f+=K.g*$,m+=K.b*$;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],$);L++}else if(C.isDirectionalLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const V=C.shadow,k=e.get(C);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,n.directionalShadow[u]=k,n.directionalShadowMap[u]=U,n.directionalShadowMatrix[u]=C.shadow.matrix,M++}n.directional[u]=O,u++}else if(C.isSpotLight){const O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(K).multiplyScalar($),O.distance=Q,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[g]=O;const V=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,V.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[g]=V.matrix,C.castShadow){const k=e.get(C);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,n.spotShadow[g]=k,n.spotShadowMap[g]=U,_++}g++}else if(C.isRectAreaLight){const O=t.get(C);O.color.copy(K).multiplyScalar($),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=O,p++}else if(C.isPointLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const V=C.shadow,k=e.get(C);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,k.shadowCameraNear=V.camera.near,k.shadowCameraFar=V.camera.far,n.pointShadow[v]=k,n.pointShadowMap[v]=U,n.pointShadowMatrix[v]=C.shadow.matrix,x++}n.point[v]=O,v++}else if(C.isHemisphereLight){const O=t.get(C);O.skyColor.copy(C.color).multiplyScalar($),O.groundColor.copy(C.groundColor).multiplyScalar($),n.hemi[d]=O,d++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=m;const D=n.hash;(D.directionalLength!==u||D.pointLength!==v||D.spotLength!==g||D.rectAreaLength!==p||D.hemiLength!==d||D.numDirectionalShadows!==M||D.numPointShadows!==x||D.numSpotShadows!==_||D.numSpotMaps!==R||D.numLightProbes!==L)&&(n.directional.length=u,n.spot.length=g,n.rectArea.length=p,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+R-P,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=L,D.directionalLength=u,D.pointLength=v,D.spotLength=g,D.rectAreaLength=p,D.hemiLength=d,D.numDirectionalShadows=M,D.numPointShadows=x,D.numSpotShadows=_,D.numSpotMaps=R,D.numLightProbes=L,n.version=z0++)}function c(l,h){let f=0,m=0,u=0,v=0,g=0;const p=h.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){const x=l[d];if(x.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(x.isSpotLight){const _=n.spot[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(x.isRectAreaLight){const _=n.rectArea[v];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){const _=n.point[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),m++}else if(x.isHemisphereLight){const _=n.hemi[g];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function tl(s){const t=new G0(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function V0(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new tl(s),t.set(i,[o])):r>=a.length?(o=new tl(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const W0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function q0(s,t,e){let n=new bo;const i=new Mt,r=new Mt,a=new me,o=new ud({depthPacking:Wh}),c=new dd,l={},h=e.maxTextureSize,f={[qn]:ke,[ke]:qn,[Qt]:Qt},m=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:W0,fragmentShader:X0}),u=m.clone();u.defines.HORIZONTAL_PASS=1;const v=new Re;v.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new I(v,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cl;let d=this.type;this.render=function(P,L,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;const b=s.getRenderTarget(),S=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),K=s.state;K.setBlending(In),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const $=d!==Rn&&this.type===Rn,Q=d===Rn&&this.type!==Rn;for(let U=0,O=P.length;U<O;U++){const V=P[U],k=V.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const ht=k.getFrameExtents();if(i.multiply(ht),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ht.x),i.x=r.x*ht.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ht.y),i.y=r.y*ht.y,k.mapSize.y=r.y)),k.map===null||$===!0||Q===!0){const yt=this.type!==Rn?{minFilter:en,magFilter:en}:{};k.map!==null&&k.map.dispose(),k.map=new mn(i.x,i.y,yt),k.map.texture.name=V.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const ft=k.getViewportCount();for(let yt=0;yt<ft;yt++){const St=k.getViewport(yt);a.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),K.viewport(a),k.updateMatrices(V,yt),n=k.getFrustum(),_(L,D,k.camera,V,this.type)}k.isPointLightShadow!==!0&&this.type===Rn&&M(k,D),k.needsUpdate=!1}d=this.type,p.needsUpdate=!1,s.setRenderTarget(b,S,C)};function M(P,L){const D=t.update(g);m.defines.VSM_SAMPLES!==P.blurSamples&&(m.defines.VSM_SAMPLES=P.blurSamples,u.defines.VSM_SAMPLES=P.blurSamples,m.needsUpdate=!0,u.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new mn(i.x,i.y)),m.uniforms.shadow_pass.value=P.map.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,s.setRenderTarget(P.mapPass),s.clear(),s.renderBufferDirect(L,null,D,m,g,null),u.uniforms.shadow_pass.value=P.mapPass.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,s.setRenderTarget(P.map),s.clear(),s.renderBufferDirect(L,null,D,u,g,null)}function x(P,L,D,b){let S=null;const C=D.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(C!==void 0)S=C;else if(S=D.isPointLight===!0?c:o,s.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const K=S.uuid,$=L.uuid;let Q=l[K];Q===void 0&&(Q={},l[K]=Q);let U=Q[$];U===void 0&&(U=S.clone(),Q[$]=U,L.addEventListener("dispose",R)),S=U}if(S.visible=L.visible,S.wireframe=L.wireframe,b===Rn?S.side=L.shadowSide!==null?L.shadowSide:L.side:S.side=L.shadowSide!==null?L.shadowSide:f[L.side],S.alphaMap=L.alphaMap,S.alphaTest=L.alphaTest,S.map=L.map,S.clipShadows=L.clipShadows,S.clippingPlanes=L.clippingPlanes,S.clipIntersection=L.clipIntersection,S.displacementMap=L.displacementMap,S.displacementScale=L.displacementScale,S.displacementBias=L.displacementBias,S.wireframeLinewidth=L.wireframeLinewidth,S.linewidth=L.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const K=s.properties.get(S);K.light=D}return S}function _(P,L,D,b,S){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&S===Rn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,P.matrixWorld);const $=t.update(P),Q=P.material;if(Array.isArray(Q)){const U=$.groups;for(let O=0,V=U.length;O<V;O++){const k=U[O],ht=Q[k.materialIndex];if(ht&&ht.visible){const ft=x(P,ht,b,S);P.onBeforeShadow(s,P,L,D,$,ft,k),s.renderBufferDirect(D,null,$,ft,P,k),P.onAfterShadow(s,P,L,D,$,ft,k)}}}else if(Q.visible){const U=x(P,Q,b,S);P.onBeforeShadow(s,P,L,D,$,U,null),s.renderBufferDirect(D,null,$,U,P,null),P.onAfterShadow(s,P,L,D,$,U,null)}}const K=P.children;for(let $=0,Q=K.length;$<Q;$++)_(K[$],L,D,b,S)}function R(P){P.target.removeEventListener("dispose",R);for(const D in l){const b=l[D],S=P.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const $0={[Ma]:ya,[wa]:Ta,[Sa]:Ea,[Hi]:ba,[ya]:Ma,[Ta]:wa,[Ea]:Sa,[ba]:Hi};function Y0(s,t){function e(){let G=!1;const Ct=new me;let ct=null;const gt=new me(0,0,0,0);return{setMask:function(It){ct!==It&&!G&&(s.colorMask(It,It,It,It),ct=It)},setLocked:function(It){G=It},setClear:function(It,Pt,qt,Te,He){He===!0&&(It*=Te,Pt*=Te,qt*=Te),Ct.set(It,Pt,qt,Te),gt.equals(Ct)===!1&&(s.clearColor(It,Pt,qt,Te),gt.copy(Ct))},reset:function(){G=!1,ct=null,gt.set(-1,0,0,0)}}}function n(){let G=!1,Ct=!1,ct=null,gt=null,It=null;return{setReversed:function(Pt){if(Ct!==Pt){const qt=t.get("EXT_clip_control");Ct?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const Te=It;It=null,this.setClear(Te)}Ct=Pt},getReversed:function(){return Ct},setTest:function(Pt){Pt?lt(s.DEPTH_TEST):B(s.DEPTH_TEST)},setMask:function(Pt){ct!==Pt&&!G&&(s.depthMask(Pt),ct=Pt)},setFunc:function(Pt){if(Ct&&(Pt=$0[Pt]),gt!==Pt){switch(Pt){case Ma:s.depthFunc(s.NEVER);break;case ya:s.depthFunc(s.ALWAYS);break;case wa:s.depthFunc(s.LESS);break;case Hi:s.depthFunc(s.LEQUAL);break;case Sa:s.depthFunc(s.EQUAL);break;case ba:s.depthFunc(s.GEQUAL);break;case Ta:s.depthFunc(s.GREATER);break;case Ea:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}gt=Pt}},setLocked:function(Pt){G=Pt},setClear:function(Pt){It!==Pt&&(Ct&&(Pt=1-Pt),s.clearDepth(Pt),It=Pt)},reset:function(){G=!1,ct=null,gt=null,It=null,Ct=!1}}}function i(){let G=!1,Ct=null,ct=null,gt=null,It=null,Pt=null,qt=null,Te=null,He=null;return{setTest:function(de){G||(de?lt(s.STENCIL_TEST):B(s.STENCIL_TEST))},setMask:function(de){Ct!==de&&!G&&(s.stencilMask(de),Ct=de)},setFunc:function(de,ln,Sn){(ct!==de||gt!==ln||It!==Sn)&&(s.stencilFunc(de,ln,Sn),ct=de,gt=ln,It=Sn)},setOp:function(de,ln,Sn){(Pt!==de||qt!==ln||Te!==Sn)&&(s.stencilOp(de,ln,Sn),Pt=de,qt=ln,Te=Sn)},setLocked:function(de){G=de},setClear:function(de){He!==de&&(s.clearStencil(de),He=de)},reset:function(){G=!1,Ct=null,ct=null,gt=null,It=null,Pt=null,qt=null,Te=null,He=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},f={},m=new WeakMap,u=[],v=null,g=!1,p=null,d=null,M=null,x=null,_=null,R=null,P=null,L=new Ft(0,0,0),D=0,b=!1,S=null,C=null,K=null,$=null,Q=null;const U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,V=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=V>=1):k.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=V>=2);let ht=null,ft={};const yt=s.getParameter(s.SCISSOR_BOX),St=s.getParameter(s.VIEWPORT),Tt=new me().fromArray(yt),Z=new me().fromArray(St);function rt(G,Ct,ct,gt){const It=new Uint8Array(4),Pt=s.createTexture();s.bindTexture(G,Pt),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qt=0;qt<ct;qt++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(Ct,0,s.RGBA,1,1,gt,0,s.RGBA,s.UNSIGNED_BYTE,It):s.texImage2D(Ct+qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,It);return Pt}const ut={};ut[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(s.DEPTH_TEST),a.setFunc(Hi),H(!1),pt(Wo),lt(s.CULL_FACE),y(In);function lt(G){h[G]!==!0&&(s.enable(G),h[G]=!0)}function B(G){h[G]!==!1&&(s.disable(G),h[G]=!1)}function tt(G,Ct){return f[G]!==Ct?(s.bindFramebuffer(G,Ct),f[G]=Ct,G===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Ct),G===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Ct),!0):!1}function nt(G,Ct){let ct=u,gt=!1;if(G){ct=m.get(Ct),ct===void 0&&(ct=[],m.set(Ct,ct));const It=G.textures;if(ct.length!==It.length||ct[0]!==s.COLOR_ATTACHMENT0){for(let Pt=0,qt=It.length;Pt<qt;Pt++)ct[Pt]=s.COLOR_ATTACHMENT0+Pt;ct.length=It.length,gt=!0}}else ct[0]!==s.BACK&&(ct[0]=s.BACK,gt=!0);gt&&s.drawBuffers(ct)}function vt(G){return v!==G?(s.useProgram(G),v=G,!0):!1}const j={[ai]:s.FUNC_ADD,[Sh]:s.FUNC_SUBTRACT,[bh]:s.FUNC_REVERSE_SUBTRACT};j[Th]=s.MIN,j[Eh]=s.MAX;const z={[Ch]:s.ZERO,[Ah]:s.ONE,[Rh]:s.SRC_COLOR,[xa]:s.SRC_ALPHA,[Uh]:s.SRC_ALPHA_SATURATE,[Dh]:s.DST_COLOR,[Ih]:s.DST_ALPHA,[Ph]:s.ONE_MINUS_SRC_COLOR,[_a]:s.ONE_MINUS_SRC_ALPHA,[Nh]:s.ONE_MINUS_DST_COLOR,[Lh]:s.ONE_MINUS_DST_ALPHA,[Fh]:s.CONSTANT_COLOR,[Bh]:s.ONE_MINUS_CONSTANT_COLOR,[Oh]:s.CONSTANT_ALPHA,[kh]:s.ONE_MINUS_CONSTANT_ALPHA};function y(G,Ct,ct,gt,It,Pt,qt,Te,He,de){if(G===In){g===!0&&(B(s.BLEND),g=!1);return}if(g===!1&&(lt(s.BLEND),g=!0),G!==wh){if(G!==p||de!==b){if((d!==ai||_!==ai)&&(s.blendEquation(s.FUNC_ADD),d=ai,_=ai),de)switch(G){case Oi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case he:s.blendFunc(s.ONE,s.ONE);break;case Xo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case he:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Xo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}M=null,x=null,R=null,P=null,L.set(0,0,0),D=0,p=G,b=de}return}It=It||Ct,Pt=Pt||ct,qt=qt||gt,(Ct!==d||It!==_)&&(s.blendEquationSeparate(j[Ct],j[It]),d=Ct,_=It),(ct!==M||gt!==x||Pt!==R||qt!==P)&&(s.blendFuncSeparate(z[ct],z[gt],z[Pt],z[qt]),M=ct,x=gt,R=Pt,P=qt),(Te.equals(L)===!1||He!==D)&&(s.blendColor(Te.r,Te.g,Te.b,He),L.copy(Te),D=He),p=G,b=!1}function it(G,Ct){G.side===Qt?B(s.CULL_FACE):lt(s.CULL_FACE);let ct=G.side===ke;Ct&&(ct=!ct),H(ct),G.blending===Oi&&G.transparent===!1?y(In):y(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);const gt=G.stencilWrite;o.setTest(gt),gt&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),bt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):B(s.SAMPLE_ALPHA_TO_COVERAGE)}function H(G){S!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),S=G)}function pt(G){G!==Mh?(lt(s.CULL_FACE),G!==C&&(G===Wo?s.cullFace(s.BACK):G===yh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):B(s.CULL_FACE),C=G}function dt(G){G!==K&&(O&&s.lineWidth(G),K=G)}function bt(G,Ct,ct){G?(lt(s.POLYGON_OFFSET_FILL),($!==Ct||Q!==ct)&&(s.polygonOffset(Ct,ct),$=Ct,Q=ct)):B(s.POLYGON_OFFSET_FILL)}function st(G){G?lt(s.SCISSOR_TEST):B(s.SCISSOR_TEST)}function E(G){G===void 0&&(G=s.TEXTURE0+U-1),ht!==G&&(s.activeTexture(G),ht=G)}function w(G,Ct,ct){ct===void 0&&(ht===null?ct=s.TEXTURE0+U-1:ct=ht);let gt=ft[ct];gt===void 0&&(gt={type:void 0,texture:void 0},ft[ct]=gt),(gt.type!==G||gt.texture!==Ct)&&(ht!==ct&&(s.activeTexture(ct),ht=ct),s.bindTexture(G,Ct||ut[G]),gt.type=G,gt.texture=Ct)}function X(){const G=ft[ht];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function N(){try{s.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function F(){try{s.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Y(){try{s.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{s.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{s.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xt(){try{s.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function kt(){try{s.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{s.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Rt(){try{s.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ot(){try{s.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function zt(G){Tt.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),Tt.copy(G))}function Lt(G){Z.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),Z.copy(G))}function ee(G,Ct){let ct=l.get(Ct);ct===void 0&&(ct=new WeakMap,l.set(Ct,ct));let gt=ct.get(G);gt===void 0&&(gt=s.getUniformBlockIndex(Ct,G.name),ct.set(G,gt))}function Kt(G,Ct){const gt=l.get(Ct).get(G);c.get(Ct)!==gt&&(s.uniformBlockBinding(Ct,gt,G.__bindingPointIndex),c.set(Ct,gt))}function _e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ht=null,ft={},f={},m=new WeakMap,u=[],v=null,g=!1,p=null,d=null,M=null,x=null,_=null,R=null,P=null,L=new Ft(0,0,0),D=0,b=!1,S=null,C=null,K=null,$=null,Q=null,Tt.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:B,bindFramebuffer:tt,drawBuffers:nt,useProgram:vt,setBlending:y,setMaterial:it,setFlipSided:H,setCullFace:pt,setLineWidth:dt,setPolygonOffset:bt,setScissorTest:st,activeTexture:E,bindTexture:w,unbindTexture:X,compressedTexImage2D:N,compressedTexImage3D:F,texImage2D:Rt,texImage3D:Ot,updateUBOMapping:ee,uniformBlockBinding:Kt,texStorage2D:kt,texStorage3D:_t,texSubImage2D:Y,texSubImage3D:mt,compressedTexSubImage2D:at,compressedTexSubImage3D:xt,scissor:zt,viewport:Lt,reset:_e}}function K0(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Mt,h=new WeakMap;let f;const m=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(E,w){return u?new OffscreenCanvas(E,w):vs("canvas")}function g(E,w,X){let N=1;const F=st(E);if((F.width>X||F.height>X)&&(N=X/Math.max(F.width,F.height)),N<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Y=Math.floor(N*F.width),mt=Math.floor(N*F.height);f===void 0&&(f=v(Y,mt));const at=w?v(Y,mt):f;return at.width=Y,at.height=mt,at.getContext("2d").drawImage(E,0,0,Y,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+Y+"x"+mt+")."),at}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),E;return E}function p(E){return E.generateMipmaps}function d(E){s.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(E,w,X,N,F=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=w;if(w===s.RED&&(X===s.FLOAT&&(Y=s.R32F),X===s.HALF_FLOAT&&(Y=s.R16F),X===s.UNSIGNED_BYTE&&(Y=s.R8)),w===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Y=s.R8UI),X===s.UNSIGNED_SHORT&&(Y=s.R16UI),X===s.UNSIGNED_INT&&(Y=s.R32UI),X===s.BYTE&&(Y=s.R8I),X===s.SHORT&&(Y=s.R16I),X===s.INT&&(Y=s.R32I)),w===s.RG&&(X===s.FLOAT&&(Y=s.RG32F),X===s.HALF_FLOAT&&(Y=s.RG16F),X===s.UNSIGNED_BYTE&&(Y=s.RG8)),w===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Y=s.RG8UI),X===s.UNSIGNED_SHORT&&(Y=s.RG16UI),X===s.UNSIGNED_INT&&(Y=s.RG32UI),X===s.BYTE&&(Y=s.RG8I),X===s.SHORT&&(Y=s.RG16I),X===s.INT&&(Y=s.RG32I)),w===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),X===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),X===s.UNSIGNED_INT&&(Y=s.RGB32UI),X===s.BYTE&&(Y=s.RGB8I),X===s.SHORT&&(Y=s.RGB16I),X===s.INT&&(Y=s.RGB32I)),w===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),X===s.UNSIGNED_INT&&(Y=s.RGBA32UI),X===s.BYTE&&(Y=s.RGBA8I),X===s.SHORT&&(Y=s.RGBA16I),X===s.INT&&(Y=s.RGBA32I)),w===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),w===s.RGBA){const mt=F?dr:ie.getTransfer(N);X===s.FLOAT&&(Y=s.RGBA32F),X===s.HALF_FLOAT&&(Y=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Y=mt===fe?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(E,w){let X;return E?w===null||w===hi||w===Wi?X=s.DEPTH24_STENCIL8:w===_n?X=s.DEPTH32F_STENCIL8:w===gs&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===hi||w===Wi?X=s.DEPTH_COMPONENT24:w===_n?X=s.DEPTH_COMPONENT32F:w===gs&&(X=s.DEPTH_COMPONENT16),X}function R(E,w){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==en&&E.minFilter!==xn?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function P(E){const w=E.target;w.removeEventListener("dispose",P),D(w),w.isVideoTexture&&h.delete(w)}function L(E){const w=E.target;w.removeEventListener("dispose",L),S(w)}function D(E){const w=n.get(E);if(w.__webglInit===void 0)return;const X=E.source,N=m.get(X);if(N){const F=N[w.__cacheKey];F.usedTimes--,F.usedTimes===0&&b(E),Object.keys(N).length===0&&m.delete(X)}n.remove(E)}function b(E){const w=n.get(E);s.deleteTexture(w.__webglTexture);const X=E.source,N=m.get(X);delete N[w.__cacheKey],a.memory.textures--}function S(E){const w=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(w.__webglFramebuffer[N]))for(let F=0;F<w.__webglFramebuffer[N].length;F++)s.deleteFramebuffer(w.__webglFramebuffer[N][F]);else s.deleteFramebuffer(w.__webglFramebuffer[N]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[N])}else{if(Array.isArray(w.__webglFramebuffer))for(let N=0;N<w.__webglFramebuffer.length;N++)s.deleteFramebuffer(w.__webglFramebuffer[N]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let N=0;N<w.__webglColorRenderbuffer.length;N++)w.__webglColorRenderbuffer[N]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[N]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const X=E.textures;for(let N=0,F=X.length;N<F;N++){const Y=n.get(X[N]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(X[N])}n.remove(E)}let C=0;function K(){C=0}function $(){const E=C;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),C+=1,E}function Q(E){const w=[];return w.push(E.wrapS),w.push(E.wrapT),w.push(E.wrapR||0),w.push(E.magFilter),w.push(E.minFilter),w.push(E.anisotropy),w.push(E.internalFormat),w.push(E.format),w.push(E.type),w.push(E.generateMipmaps),w.push(E.premultiplyAlpha),w.push(E.flipY),w.push(E.unpackAlignment),w.push(E.colorSpace),w.join()}function U(E,w){const X=n.get(E);if(E.isVideoTexture&&dt(E),E.isRenderTargetTexture===!1&&E.version>0&&X.__version!==E.version){const N=E.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(X,E,w);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+w)}function O(E,w){const X=n.get(E);if(E.version>0&&X.__version!==E.version){Z(X,E,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+w)}function V(E,w){const X=n.get(E);if(E.version>0&&X.__version!==E.version){Z(X,E,w);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+w)}function k(E,w){const X=n.get(E);if(E.version>0&&X.__version!==E.version){rt(X,E,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+w)}const ht={[Mn]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[Ra]:s.MIRRORED_REPEAT},ft={[en]:s.NEAREST,[Gh]:s.NEAREST_MIPMAP_NEAREST,[Cs]:s.NEAREST_MIPMAP_LINEAR,[xn]:s.LINEAR,[Cr]:s.LINEAR_MIPMAP_NEAREST,[li]:s.LINEAR_MIPMAP_LINEAR},yt={[qh]:s.NEVER,[Jh]:s.ALWAYS,[$h]:s.LESS,[Al]:s.LEQUAL,[Yh]:s.EQUAL,[jh]:s.GEQUAL,[Kh]:s.GREATER,[Zh]:s.NOTEQUAL};function St(E,w){if(w.type===_n&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===xn||w.magFilter===Cr||w.magFilter===Cs||w.magFilter===li||w.minFilter===xn||w.minFilter===Cr||w.minFilter===Cs||w.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,ht[w.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,ht[w.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,ht[w.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,ft[w.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,ft[w.minFilter]),w.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,yt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===en||w.minFilter!==Cs&&w.minFilter!==li||w.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Tt(E,w){let X=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",P));const N=w.source;let F=m.get(N);F===void 0&&(F={},m.set(N,F));const Y=Q(w);if(Y!==E.__cacheKey){F[Y]===void 0&&(F[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),F[Y].usedTimes++;const mt=F[E.__cacheKey];mt!==void 0&&(F[E.__cacheKey].usedTimes--,mt.usedTimes===0&&b(w)),E.__cacheKey=Y,E.__webglTexture=F[Y].texture}return X}function Z(E,w,X){let N=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(N=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(N=s.TEXTURE_3D);const F=Tt(E,w),Y=w.source;e.bindTexture(N,E.__webglTexture,s.TEXTURE0+X);const mt=n.get(Y);if(Y.version!==mt.__version||F===!0){e.activeTexture(s.TEXTURE0+X);const at=ie.getPrimaries(ie.workingColorSpace),xt=w.colorSpace===Gn?null:ie.getPrimaries(w.colorSpace),kt=w.colorSpace===Gn||at===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let _t=g(w.image,!1,i.maxTextureSize);_t=bt(w,_t);const Rt=r.convert(w.format,w.colorSpace),Ot=r.convert(w.type);let zt=x(w.internalFormat,Rt,Ot,w.colorSpace,w.isVideoTexture);St(N,w);let Lt;const ee=w.mipmaps,Kt=w.isVideoTexture!==!0,_e=mt.__version===void 0||F===!0,G=Y.dataReady,Ct=R(w,_t);if(w.isDepthTexture)zt=_(w.format===Xi,w.type),_e&&(Kt?e.texStorage2D(s.TEXTURE_2D,1,zt,_t.width,_t.height):e.texImage2D(s.TEXTURE_2D,0,zt,_t.width,_t.height,0,Rt,Ot,null));else if(w.isDataTexture)if(ee.length>0){Kt&&_e&&e.texStorage2D(s.TEXTURE_2D,Ct,zt,ee[0].width,ee[0].height);for(let ct=0,gt=ee.length;ct<gt;ct++)Lt=ee[ct],Kt?G&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,Lt.width,Lt.height,Rt,Ot,Lt.data):e.texImage2D(s.TEXTURE_2D,ct,zt,Lt.width,Lt.height,0,Rt,Ot,Lt.data);w.generateMipmaps=!1}else Kt?(_e&&e.texStorage2D(s.TEXTURE_2D,Ct,zt,_t.width,_t.height),G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t.width,_t.height,Rt,Ot,_t.data)):e.texImage2D(s.TEXTURE_2D,0,zt,_t.width,_t.height,0,Rt,Ot,_t.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Kt&&_e&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,zt,ee[0].width,ee[0].height,_t.depth);for(let ct=0,gt=ee.length;ct<gt;ct++)if(Lt=ee[ct],w.format!==pn)if(Rt!==null)if(Kt){if(G)if(w.layerUpdates.size>0){const It=Ic(Lt.width,Lt.height,w.format,w.type);for(const Pt of w.layerUpdates){const qt=Lt.data.subarray(Pt*It/Lt.data.BYTES_PER_ELEMENT,(Pt+1)*It/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,Pt,Lt.width,Lt.height,1,Rt,qt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,Lt.width,Lt.height,_t.depth,Rt,Lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,zt,Lt.width,Lt.height,_t.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?G&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,Lt.width,Lt.height,_t.depth,Rt,Ot,Lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,zt,Lt.width,Lt.height,_t.depth,0,Rt,Ot,Lt.data)}else{Kt&&_e&&e.texStorage2D(s.TEXTURE_2D,Ct,zt,ee[0].width,ee[0].height);for(let ct=0,gt=ee.length;ct<gt;ct++)Lt=ee[ct],w.format!==pn?Rt!==null?Kt?G&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,Lt.width,Lt.height,Rt,Lt.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,zt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?G&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,Lt.width,Lt.height,Rt,Ot,Lt.data):e.texImage2D(s.TEXTURE_2D,ct,zt,Lt.width,Lt.height,0,Rt,Ot,Lt.data)}else if(w.isDataArrayTexture)if(Kt){if(_e&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,zt,_t.width,_t.height,_t.depth),G)if(w.layerUpdates.size>0){const ct=Ic(_t.width,_t.height,w.format,w.type);for(const gt of w.layerUpdates){const It=_t.data.subarray(gt*ct/_t.data.BYTES_PER_ELEMENT,(gt+1)*ct/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,gt,_t.width,_t.height,1,Rt,Ot,It)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Rt,Ot,_t.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,zt,_t.width,_t.height,_t.depth,0,Rt,Ot,_t.data);else if(w.isData3DTexture)Kt?(_e&&e.texStorage3D(s.TEXTURE_3D,Ct,zt,_t.width,_t.height,_t.depth),G&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Rt,Ot,_t.data)):e.texImage3D(s.TEXTURE_3D,0,zt,_t.width,_t.height,_t.depth,0,Rt,Ot,_t.data);else if(w.isFramebufferTexture){if(_e)if(Kt)e.texStorage2D(s.TEXTURE_2D,Ct,zt,_t.width,_t.height);else{let ct=_t.width,gt=_t.height;for(let It=0;It<Ct;It++)e.texImage2D(s.TEXTURE_2D,It,zt,ct,gt,0,Rt,Ot,null),ct>>=1,gt>>=1}}else if(ee.length>0){if(Kt&&_e){const ct=st(ee[0]);e.texStorage2D(s.TEXTURE_2D,Ct,zt,ct.width,ct.height)}for(let ct=0,gt=ee.length;ct<gt;ct++)Lt=ee[ct],Kt?G&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,Rt,Ot,Lt):e.texImage2D(s.TEXTURE_2D,ct,zt,Rt,Ot,Lt);w.generateMipmaps=!1}else if(Kt){if(_e){const ct=st(_t);e.texStorage2D(s.TEXTURE_2D,Ct,zt,ct.width,ct.height)}G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Rt,Ot,_t)}else e.texImage2D(s.TEXTURE_2D,0,zt,Rt,Ot,_t);p(w)&&d(N),mt.__version=Y.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function rt(E,w,X){if(w.image.length!==6)return;const N=Tt(E,w),F=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+X);const Y=n.get(F);if(F.version!==Y.__version||N===!0){e.activeTexture(s.TEXTURE0+X);const mt=ie.getPrimaries(ie.workingColorSpace),at=w.colorSpace===Gn?null:ie.getPrimaries(w.colorSpace),xt=w.colorSpace===Gn||mt===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const kt=w.isCompressedTexture||w.image[0].isCompressedTexture,_t=w.image[0]&&w.image[0].isDataTexture,Rt=[];for(let gt=0;gt<6;gt++)!kt&&!_t?Rt[gt]=g(w.image[gt],!0,i.maxCubemapSize):Rt[gt]=_t?w.image[gt].image:w.image[gt],Rt[gt]=bt(w,Rt[gt]);const Ot=Rt[0],zt=r.convert(w.format,w.colorSpace),Lt=r.convert(w.type),ee=x(w.internalFormat,zt,Lt,w.colorSpace),Kt=w.isVideoTexture!==!0,_e=Y.__version===void 0||N===!0,G=F.dataReady;let Ct=R(w,Ot);St(s.TEXTURE_CUBE_MAP,w);let ct;if(kt){Kt&&_e&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,ee,Ot.width,Ot.height);for(let gt=0;gt<6;gt++){ct=Rt[gt].mipmaps;for(let It=0;It<ct.length;It++){const Pt=ct[It];w.format!==pn?zt!==null?Kt?G&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It,0,0,Pt.width,Pt.height,zt,Pt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It,ee,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It,0,0,Pt.width,Pt.height,zt,Lt,Pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It,ee,Pt.width,Pt.height,0,zt,Lt,Pt.data)}}}else{if(ct=w.mipmaps,Kt&&_e){ct.length>0&&Ct++;const gt=st(Rt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,ee,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(_t){Kt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Rt[gt].width,Rt[gt].height,zt,Lt,Rt[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ee,Rt[gt].width,Rt[gt].height,0,zt,Lt,Rt[gt].data);for(let It=0;It<ct.length;It++){const qt=ct[It].image[gt].image;Kt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It+1,0,0,qt.width,qt.height,zt,Lt,qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It+1,ee,qt.width,qt.height,0,zt,Lt,qt.data)}}else{Kt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,zt,Lt,Rt[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ee,zt,Lt,Rt[gt]);for(let It=0;It<ct.length;It++){const Pt=ct[It];Kt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It+1,0,0,zt,Lt,Pt.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It+1,ee,zt,Lt,Pt.image[gt])}}}p(w)&&d(s.TEXTURE_CUBE_MAP),Y.__version=F.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function ut(E,w,X,N,F,Y){const mt=r.convert(X.format,X.colorSpace),at=r.convert(X.type),xt=x(X.internalFormat,mt,at,X.colorSpace),kt=n.get(w),_t=n.get(X);if(_t.__renderTarget=w,!kt.__hasExternalTextures){const Rt=Math.max(1,w.width>>Y),Ot=Math.max(1,w.height>>Y);F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?e.texImage3D(F,Y,xt,Rt,Ot,w.depth,0,mt,at,null):e.texImage2D(F,Y,xt,Rt,Ot,0,mt,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),pt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,N,F,_t.__webglTexture,0,H(w)):(F===s.TEXTURE_2D||F>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,N,F,_t.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(E,w,X){if(s.bindRenderbuffer(s.RENDERBUFFER,E),w.depthBuffer){const N=w.depthTexture,F=N&&N.isDepthTexture?N.type:null,Y=_(w.stencilBuffer,F),mt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=H(w);pt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,Y,w.width,w.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,Y,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Y,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,E)}else{const N=w.textures;for(let F=0;F<N.length;F++){const Y=N[F],mt=r.convert(Y.format,Y.colorSpace),at=r.convert(Y.type),xt=x(Y.internalFormat,mt,at,Y.colorSpace),kt=H(w);X&&pt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,xt,w.width,w.height):pt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,kt,xt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,xt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function B(E,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const N=n.get(w.depthTexture);N.__renderTarget=w,(!N.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);const F=N.__webglTexture,Y=H(w);if(w.depthTexture.format===ki)pt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,F,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,F,0);else if(w.depthTexture.format===Xi)pt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,F,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,F,0);else throw new Error("Unknown depthTexture format")}function tt(E){const w=n.get(E),X=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==E.depthTexture){const N=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),N){const F=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,N.removeEventListener("dispose",F)};N.addEventListener("dispose",F),w.__depthDisposeCallback=F}w.__boundDepthTexture=N}if(E.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");B(w.__webglFramebuffer,E)}else if(X){w.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[N]),w.__webglDepthbuffer[N]===void 0)w.__webglDepthbuffer[N]=s.createRenderbuffer(),lt(w.__webglDepthbuffer[N],E,!1);else{const F=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer[N];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,F,s.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),lt(w.__webglDepthbuffer,E,!1);else{const N=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,F),s.framebufferRenderbuffer(s.FRAMEBUFFER,N,s.RENDERBUFFER,F)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(E,w,X){const N=n.get(E);w!==void 0&&ut(N.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&tt(E)}function vt(E){const w=E.texture,X=n.get(E),N=n.get(w);E.addEventListener("dispose",L);const F=E.textures,Y=E.isWebGLCubeRenderTarget===!0,mt=F.length>1;if(mt||(N.__webglTexture===void 0&&(N.__webglTexture=s.createTexture()),N.__version=w.version,a.memory.textures++),Y){X.__webglFramebuffer=[];for(let at=0;at<6;at++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[at]=[];for(let xt=0;xt<w.mipmaps.length;xt++)X.__webglFramebuffer[at][xt]=s.createFramebuffer()}else X.__webglFramebuffer[at]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let at=0;at<w.mipmaps.length;at++)X.__webglFramebuffer[at]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(mt)for(let at=0,xt=F.length;at<xt;at++){const kt=n.get(F[at]);kt.__webglTexture===void 0&&(kt.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&pt(E)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let at=0;at<F.length;at++){const xt=F[at];X.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[at]);const kt=r.convert(xt.format,xt.colorSpace),_t=r.convert(xt.type),Rt=x(xt.internalFormat,kt,_t,xt.colorSpace,E.isXRRenderTarget===!0),Ot=H(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,Rt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,X.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),lt(X.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture),St(s.TEXTURE_CUBE_MAP,w);for(let at=0;at<6;at++)if(w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)ut(X.__webglFramebuffer[at][xt],E,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,xt);else ut(X.__webglFramebuffer[at],E,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);p(w)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let at=0,xt=F.length;at<xt;at++){const kt=F[at],_t=n.get(kt);e.bindTexture(s.TEXTURE_2D,_t.__webglTexture),St(s.TEXTURE_2D,kt),ut(X.__webglFramebuffer,E,kt,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,0),p(kt)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(at=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,N.__webglTexture),St(at,w),w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)ut(X.__webglFramebuffer[xt],E,w,s.COLOR_ATTACHMENT0,at,xt);else ut(X.__webglFramebuffer,E,w,s.COLOR_ATTACHMENT0,at,0);p(w)&&d(at),e.unbindTexture()}E.depthBuffer&&tt(E)}function j(E){const w=E.textures;for(let X=0,N=w.length;X<N;X++){const F=w[X];if(p(F)){const Y=M(E),mt=n.get(F).__webglTexture;e.bindTexture(Y,mt),d(Y),e.unbindTexture()}}}const z=[],y=[];function it(E){if(E.samples>0){if(pt(E)===!1){const w=E.textures,X=E.width,N=E.height;let F=s.COLOR_BUFFER_BIT;const Y=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=n.get(E),at=w.length>1;if(at)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(F|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(F|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,mt.__webglColorRenderbuffer[xt]);const kt=n.get(w[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,kt,0)}s.blitFramebuffer(0,0,X,N,0,0,X,N,F,s.NEAREST),c===!0&&(z.length=0,y.length=0,z.push(s.COLOR_ATTACHMENT0+xt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(z.push(Y),y.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,y)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,z))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,mt.__webglColorRenderbuffer[xt]);const kt=n.get(w[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const w=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function H(E){return Math.min(i.maxSamples,E.samples)}function pt(E){const w=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function dt(E){const w=a.render.frame;h.get(E)!==w&&(h.set(E,w),E.update())}function bt(E,w){const X=E.colorSpace,N=E.format,F=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||X!==qi&&X!==Gn&&(ie.getTransfer(X)===fe?(N!==pn||F!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function st(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=K,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=V,this.setTextureCube=k,this.rebindTextures=nt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=pt}function Z0(s,t){function e(n,i=Gn){let r;const a=ie.getTransfer(i);if(n===Un)return s.UNSIGNED_BYTE;if(n===po)return s.UNSIGNED_SHORT_4_4_4_4;if(n===mo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ml)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===xl)return s.BYTE;if(n===_l)return s.SHORT;if(n===gs)return s.UNSIGNED_SHORT;if(n===fo)return s.INT;if(n===hi)return s.UNSIGNED_INT;if(n===_n)return s.FLOAT;if(n===Ln)return s.HALF_FLOAT;if(n===yl)return s.ALPHA;if(n===wl)return s.RGB;if(n===pn)return s.RGBA;if(n===Sl)return s.LUMINANCE;if(n===bl)return s.LUMINANCE_ALPHA;if(n===ki)return s.DEPTH_COMPONENT;if(n===Xi)return s.DEPTH_STENCIL;if(n===go)return s.RED;if(n===vo)return s.RED_INTEGER;if(n===Tl)return s.RG;if(n===xo)return s.RG_INTEGER;if(n===_o)return s.RGBA_INTEGER;if(n===ar||n===or||n===cr||n===lr)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===Ia||n===La||n===Da)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Na||n===Ua||n===Fa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Na||n===Ua)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ba||n===Oa||n===ka||n===za||n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===qa||n===$a||n===Ya||n===Ka||n===Za)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ba)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ka)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ga)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Va)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Za)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hr||n===ja||n===Ja)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hr)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Qa||n===to||n===eo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const j0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Q0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ze,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ce({vertexShader:j0,fragmentShader:J0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new I(new ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tg extends Yi{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,m=null,u=null,v=null;const g=new Q0,p=e.getContextAttributes();let d=null,M=null;const x=[],_=[],R=new Mt;let P=null;const L=new Ze;L.viewport=new me;const D=new Ze;D.viewport=new me;const b=[L,D],S=new Md;let C=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=x[Z];return rt===void 0&&(rt=new Kr,x[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=x[Z];return rt===void 0&&(rt=new Kr,x[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=x[Z];return rt===void 0&&(rt=new Kr,x[Z]=rt),rt.getHandSpace()};function $(Z){const rt=_.indexOf(Z.inputSource);if(rt===-1)return;const ut=x[rt];ut!==void 0&&(ut.update(Z.inputSource,Z.frame,l||a),ut.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Q(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",U);for(let Z=0;Z<x.length;Z++){const rt=_[Z];rt!==null&&(_[Z]=null,x[Z].disconnect(rt))}C=null,K=null,g.reset(),t.setRenderTarget(d),u=null,m=null,f=null,i=null,M=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return m!==null?m:u},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(d=t.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",U),p.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,lt=null,B=null;p.depth&&(B=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=p.stencil?Xi:ki,lt=p.stencil?Wi:hi);const tt={colorFormat:e.RGBA8,depthFormat:B,scaleFactor:r};f=new XRWebGLBinding(i,e),m=f.createProjectionLayer(tt),i.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),M=new mn(m.textureWidth,m.textureHeight,{format:pn,type:Un,depthTexture:new Hl(m.textureWidth,m.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{const ut={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,ut),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new mn(u.framebufferWidth,u.framebufferHeight,{format:pn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Tt.setContext(i),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(Z){for(let rt=0;rt<Z.removed.length;rt++){const ut=Z.removed[rt],lt=_.indexOf(ut);lt>=0&&(_[lt]=null,x[lt].disconnect(ut))}for(let rt=0;rt<Z.added.length;rt++){const ut=Z.added[rt];let lt=_.indexOf(ut);if(lt===-1){for(let tt=0;tt<x.length;tt++)if(tt>=_.length){_.push(ut),lt=tt;break}else if(_[tt]===null){_[tt]=ut,lt=tt;break}if(lt===-1)break}const B=x[lt];B&&B.connect(ut)}}const O=new A,V=new A;function k(Z,rt,ut){O.setFromMatrixPosition(rt.matrixWorld),V.setFromMatrixPosition(ut.matrixWorld);const lt=O.distanceTo(V),B=rt.projectionMatrix.elements,tt=ut.projectionMatrix.elements,nt=B[14]/(B[10]-1),vt=B[14]/(B[10]+1),j=(B[9]+1)/B[5],z=(B[9]-1)/B[5],y=(B[8]-1)/B[0],it=(tt[8]+1)/tt[0],H=nt*y,pt=nt*it,dt=lt/(-y+it),bt=dt*-y;if(rt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(bt),Z.translateZ(dt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),B[10]===-1)Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const st=nt+dt,E=vt+dt,w=H-bt,X=pt+(lt-bt),N=j*vt/E*st,F=z*vt/E*st;Z.projectionMatrix.makePerspective(w,X,N,F,st,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ht(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let rt=Z.near,ut=Z.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(ut=g.depthFar)),S.near=D.near=L.near=rt,S.far=D.far=L.far=ut,(C!==S.near||K!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,K=S.far),L.layers.mask=Z.layers.mask|2,D.layers.mask=Z.layers.mask|4,S.layers.mask=L.layers.mask|D.layers.mask;const lt=Z.parent,B=S.cameras;ht(S,lt);for(let tt=0;tt<B.length;tt++)ht(B[tt],lt);B.length===2?k(S,L,D):S.projectionMatrix.copy(L.projectionMatrix),ft(Z,S,lt)};function ft(Z,rt,ut){ut===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(ut.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=io*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(m===null&&u===null))return c},this.setFoveation=function(Z){c=Z,m!==null&&(m.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let yt=null;function St(Z,rt){if(h=rt.getViewerPose(l||a),v=rt,h!==null){const ut=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let lt=!1;ut.length!==S.cameras.length&&(S.cameras.length=0,lt=!0);for(let nt=0;nt<ut.length;nt++){const vt=ut[nt];let j=null;if(u!==null)j=u.getViewport(vt);else{const y=f.getViewSubImage(m,vt);j=y.viewport,nt===0&&(t.setRenderTargetTextures(M,y.colorTexture,m.ignoreDepthValues?void 0:y.depthStencilTexture),t.setRenderTarget(M))}let z=b[nt];z===void 0&&(z=new Ze,z.layers.enable(nt),z.viewport=new me,b[nt]=z),z.matrix.fromArray(vt.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(vt.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(j.x,j.y,j.width,j.height),nt===0&&(S.matrix.copy(z.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),lt===!0&&S.cameras.push(z)}const B=i.enabledFeatures;if(B&&B.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&f){const nt=f.getDepthInformation(ut[0]);nt&&nt.isValid&&nt.texture&&g.init(t,nt,i.renderState)}}for(let ut=0;ut<x.length;ut++){const lt=_[ut],B=x[ut];lt!==null&&B!==void 0&&B.update(lt,rt,l||a)}yt&&yt(Z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),v=null}const Tt=new th;Tt.setAnimationLoop(St),this.setAnimationLoop=function(Z){yt=Z},this.dispose=function(){}}}const ei=new yn,eg=new ue;function ng(s,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Ul(s)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,M,x,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),m(p,d),d.isMeshPhysicalMaterial&&u(p,d,_)):d.isMeshMatcapMaterial?(r(p,d),v(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),g(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?c(p,d,M,x):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===ke&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===ke&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const M=t.get(d),x=M.envMap,_=M.envMapRotation;x&&(p.envMap.value=x,ei.copy(_),ei.x*=-1,ei.y*=-1,ei.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),p.envMapRotation.value.setFromMatrix4(eg.makeRotationFromEuler(ei)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,M,x){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=x*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function m(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function u(p,d,M){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ke&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){const M=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ig(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const _=x.program;n.uniformBlockBinding(M,_)}function l(M,x){let _=i[M.id];_===void 0&&(v(M),_=h(M),i[M.id]=_,M.addEventListener("dispose",p));const R=x.program;n.updateUBOMapping(M,R);const P=t.render.frame;r[M.id]!==P&&(m(M),r[M.id]=P)}function h(M){const x=f();M.__bindingPointIndex=x;const _=s.createBuffer(),R=M.__size,P=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,R,P),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(M){const x=i[M.id],_=M.uniforms,R=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let P=0,L=_.length;P<L;P++){const D=Array.isArray(_[P])?_[P]:[_[P]];for(let b=0,S=D.length;b<S;b++){const C=D[b];if(u(C,P,b,R)===!0){const K=C.__offset,$=Array.isArray(C.value)?C.value:[C.value];let Q=0;for(let U=0;U<$.length;U++){const O=$[U],V=g(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,K+Q,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,Q),Q+=V.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,K,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,x,_,R){const P=M.value,L=x+"_"+_;if(R[L]===void 0)return typeof P=="number"||typeof P=="boolean"?R[L]=P:R[L]=P.clone(),!0;{const D=R[L];if(typeof P=="number"||typeof P=="boolean"){if(D!==P)return R[L]=P,!0}else if(D.equals(P)===!1)return D.copy(P),!0}return!1}function v(M){const x=M.uniforms;let _=0;const R=16;for(let L=0,D=x.length;L<D;L++){const b=Array.isArray(x[L])?x[L]:[x[L]];for(let S=0,C=b.length;S<C;S++){const K=b[S],$=Array.isArray(K.value)?K.value:[K.value];for(let Q=0,U=$.length;Q<U;Q++){const O=$[Q],V=g(O),k=_%R,ht=k%V.boundary,ft=k+ht;_+=ht,ft!==0&&R-ft<V.storage&&(_+=R-ft),K.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=_,_+=V.storage}}}const P=_%R;return P>0&&(_+=R-P),M.__size=_,M.__cache={},this}function g(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function p(M){const x=M.target;x.removeEventListener("dispose",p);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function d(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:c,update:l,dispose:d}}class rh{constructor(t={}){const{canvas:e=tu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const v=new Uint32Array(4),g=new Int32Array(4);let p=null,d=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ae,this.toneMapping=Vn,this.toneMappingExposure=1;const _=this;let R=!1,P=0,L=0,D=null,b=-1,S=null;const C=new me,K=new me;let $=null;const Q=new Ft(0);let U=0,O=e.width,V=e.height,k=1,ht=null,ft=null;const yt=new me(0,0,O,V),St=new me(0,0,O,V);let Tt=!1;const Z=new bo;let rt=!1,ut=!1;this.transmissionResolutionScale=1;const lt=new ue,B=new ue,tt=new A,nt=new me,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function z(){return D===null?k:1}let y=n;function it(T,W){return e.getContext(T,W)}try{const T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${uo}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),y===null){const W="webgl2";if(y=it(W,T),y===null)throw it(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let H,pt,dt,bt,st,E,w,X,N,F,Y,mt,at,xt,kt,_t,Rt,Ot,zt,Lt,ee,Kt,_e,G;function Ct(){H=new pm(y),H.init(),Kt=new Z0(y,H),pt=new om(y,H,t,Kt),dt=new Y0(y,H),pt.reverseDepthBuffer&&m&&dt.buffers.depth.setReversed(!0),bt=new vm(y),st=new U0,E=new K0(y,H,dt,st,pt,Kt,bt),w=new lm(_),X=new fm(_),N=new wd(y),_e=new rm(y,N),F=new mm(y,N,bt,_e),Y=new _m(y,F,N,bt),zt=new xm(y,pt,E),_t=new cm(st),mt=new N0(_,w,X,H,pt,_e,_t),at=new ng(_,st),xt=new B0,kt=new V0(H),Ot=new sm(_,w,X,dt,Y,u,c),Rt=new q0(_,Y,pt),G=new ig(y,bt,pt,dt),Lt=new am(y,H,bt),ee=new gm(y,H,bt),bt.programs=mt.programs,_.capabilities=pt,_.extensions=H,_.properties=st,_.renderLists=xt,_.shadowMap=Rt,_.state=dt,_.info=bt}Ct();const ct=new tg(_,y);this.xr=ct,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){const T=H.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=H.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(T){T!==void 0&&(k=T,this.setSize(O,V,!1))},this.getSize=function(T){return T.set(O,V)},this.setSize=function(T,W,J=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,V=W,e.width=Math.floor(T*k),e.height=Math.floor(W*k),J===!0&&(e.style.width=T+"px",e.style.height=W+"px"),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(O*k,V*k).floor()},this.setDrawingBufferSize=function(T,W,J){O=T,V=W,k=J,e.width=Math.floor(T*J),e.height=Math.floor(W*J),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(yt)},this.setViewport=function(T,W,J,et){T.isVector4?yt.set(T.x,T.y,T.z,T.w):yt.set(T,W,J,et),dt.viewport(C.copy(yt).multiplyScalar(k).round())},this.getScissor=function(T){return T.copy(St)},this.setScissor=function(T,W,J,et){T.isVector4?St.set(T.x,T.y,T.z,T.w):St.set(T,W,J,et),dt.scissor(K.copy(St).multiplyScalar(k).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(T){dt.setScissorTest(Tt=T)},this.setOpaqueSort=function(T){ht=T},this.setTransparentSort=function(T){ft=T},this.getClearColor=function(T){return T.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,J=!0){let et=0;if(T){let q=!1;if(D!==null){const wt=D.texture.format;q=wt===_o||wt===xo||wt===vo}if(q){const wt=D.texture.type,At=wt===Un||wt===hi||wt===gs||wt===Wi||wt===po||wt===mo,Dt=Ot.getClearColor(),Nt=Ot.getClearAlpha(),Vt=Dt.r,Wt=Dt.g,Ht=Dt.b;At?(v[0]=Vt,v[1]=Wt,v[2]=Ht,v[3]=Nt,y.clearBufferuiv(y.COLOR,0,v)):(g[0]=Vt,g[1]=Wt,g[2]=Ht,g[3]=Nt,y.clearBufferiv(y.COLOR,0,g))}else et|=y.COLOR_BUFFER_BIT}W&&(et|=y.DEPTH_BUFFER_BIT),J&&(et|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Ot.dispose(),xt.dispose(),kt.dispose(),st.dispose(),w.dispose(),X.dispose(),Y.dispose(),_e.dispose(),G.dispose(),mt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Bo),ct.removeEventListener("sessionend",Oo),Yn.stop()};function gt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const T=bt.autoReset,W=Rt.enabled,J=Rt.autoUpdate,et=Rt.needsUpdate,q=Rt.type;Ct(),bt.autoReset=T,Rt.enabled=W,Rt.autoUpdate=J,Rt.needsUpdate=et,Rt.type=q}function Pt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qt(T){const W=T.target;W.removeEventListener("dispose",qt),Te(W)}function Te(T){He(T),st.remove(T)}function He(T){const W=st.get(T).programs;W!==void 0&&(W.forEach(function(J){mt.releaseProgram(J)}),T.isShaderMaterial&&mt.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,J,et,q,wt){W===null&&(W=vt);const At=q.isMesh&&q.matrixWorld.determinant()<0,Dt=ph(T,W,J,et,q);dt.setMaterial(et,At);let Nt=J.index,Vt=1;if(et.wireframe===!0){if(Nt=F.getWireframeAttribute(J),Nt===void 0)return;Vt=2}const Wt=J.drawRange,Ht=J.attributes.position;let ne=Wt.start*Vt,oe=(Wt.start+Wt.count)*Vt;wt!==null&&(ne=Math.max(ne,wt.start*Vt),oe=Math.min(oe,(wt.start+wt.count)*Vt)),Nt!==null?(ne=Math.max(ne,0),oe=Math.min(oe,Nt.count)):Ht!=null&&(ne=Math.max(ne,0),oe=Math.min(oe,Ht.count));const Pe=oe-ne;if(Pe<0||Pe===1/0)return;_e.setup(q,et,Dt,J,Nt);let Ee,re=Lt;if(Nt!==null&&(Ee=N.get(Nt),re=ee,re.setIndex(Ee)),q.isMesh)et.wireframe===!0?(dt.setLineWidth(et.wireframeLinewidth*z()),re.setMode(y.LINES)):re.setMode(y.TRIANGLES);else if(q.isLine){let Gt=et.linewidth;Gt===void 0&&(Gt=1),dt.setLineWidth(Gt*z()),q.isLineSegments?re.setMode(y.LINES):q.isLineLoop?re.setMode(y.LINE_LOOP):re.setMode(y.LINE_STRIP)}else q.isPoints?re.setMode(y.POINTS):q.isSprite&&re.setMode(y.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ii("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))re.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Gt=q._multiDrawStarts,Oe=q._multiDrawCounts,ce=q._multiDrawCount,hn=Nt?N.get(Nt).bytesPerElement:1,mi=st.get(et).currentProgram.getUniforms();for(let je=0;je<ce;je++)mi.setValue(y,"_gl_DrawID",je),re.render(Gt[je]/hn,Oe[je])}else if(q.isInstancedMesh)re.renderInstances(ne,Pe,q.count);else if(J.isInstancedBufferGeometry){const Gt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Oe=Math.min(J.instanceCount,Gt);re.renderInstances(ne,Pe,Oe)}else re.render(ne,Pe)};function de(T,W,J){T.transparent===!0&&T.side===Qt&&T.forceSinglePass===!1?(T.side=ke,T.needsUpdate=!0,Es(T,W,J),T.side=qn,T.needsUpdate=!0,Es(T,W,J),T.side=Qt):Es(T,W,J)}this.compile=function(T,W,J=null){J===null&&(J=T),d=kt.get(J),d.init(W),x.push(d),J.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),T!==J&&T.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),d.setupLights();const et=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const wt=q.material;if(wt)if(Array.isArray(wt))for(let At=0;At<wt.length;At++){const Dt=wt[At];de(Dt,J,q),et.add(Dt)}else de(wt,J,q),et.add(wt)}),d=x.pop(),et},this.compileAsync=function(T,W,J=null){const et=this.compile(T,W,J);return new Promise(q=>{function wt(){if(et.forEach(function(At){st.get(At).currentProgram.isReady()&&et.delete(At)}),et.size===0){q(T);return}setTimeout(wt,10)}H.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let ln=null;function Sn(T){ln&&ln(T)}function Bo(){Yn.stop()}function Oo(){Yn.start()}const Yn=new th;Yn.setAnimationLoop(Sn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(T){ln=T,ct.setAnimationLoop(T),T===null?Yn.stop():Yn.start()},ct.addEventListener("sessionstart",Bo),ct.addEventListener("sessionend",Oo),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(W),W=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,W,D),d=kt.get(T,x.length),d.init(W),x.push(d),B.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Z.setFromProjectionMatrix(B),ut=this.localClippingEnabled,rt=_t.init(this.clippingPlanes,ut),p=xt.get(T,M.length),p.init(),M.push(p),ct.enabled===!0&&ct.isPresenting===!0){const wt=_.xr.getDepthSensingMesh();wt!==null&&Tr(wt,W,-1/0,_.sortObjects)}Tr(T,W,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(ht,ft),j=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,j&&Ot.addToRenderList(p,T),this.info.render.frame++,rt===!0&&_t.beginShadows();const J=d.state.shadowsArray;Rt.render(J,T,W),rt===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=p.opaque,q=p.transmissive;if(d.setupLights(),W.isArrayCamera){const wt=W.cameras;if(q.length>0)for(let At=0,Dt=wt.length;At<Dt;At++){const Nt=wt[At];zo(et,q,T,Nt)}j&&Ot.render(T);for(let At=0,Dt=wt.length;At<Dt;At++){const Nt=wt[At];ko(p,T,Nt,Nt.viewport)}}else q.length>0&&zo(et,q,T,W),j&&Ot.render(T),ko(p,T,W);D!==null&&L===0&&(E.updateMultisampleRenderTarget(D),E.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(_,T,W),_e.resetDefaultState(),b=-1,S=null,x.pop(),x.length>0?(d=x[x.length-1],rt===!0&&_t.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Tr(T,W,J,et){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Z.intersectsSprite(T)){et&&nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(B);const At=Y.update(T),Dt=T.material;Dt.visible&&p.push(T,At,Dt,J,nt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Z.intersectsObject(T))){const At=Y.update(T),Dt=T.material;if(et&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),nt.copy(T.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),nt.copy(At.boundingSphere.center)),nt.applyMatrix4(T.matrixWorld).applyMatrix4(B)),Array.isArray(Dt)){const Nt=At.groups;for(let Vt=0,Wt=Nt.length;Vt<Wt;Vt++){const Ht=Nt[Vt],ne=Dt[Ht.materialIndex];ne&&ne.visible&&p.push(T,At,ne,J,nt.z,Ht)}}else Dt.visible&&p.push(T,At,Dt,J,nt.z,null)}}const wt=T.children;for(let At=0,Dt=wt.length;At<Dt;At++)Tr(wt[At],W,J,et)}function ko(T,W,J,et){const q=T.opaque,wt=T.transmissive,At=T.transparent;d.setupLightsView(J),rt===!0&&_t.setGlobalState(_.clippingPlanes,J),et&&dt.viewport(C.copy(et)),q.length>0&&Ts(q,W,J),wt.length>0&&Ts(wt,W,J),At.length>0&&Ts(At,W,J),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function zo(T,W,J,et){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[et.id]===void 0&&(d.state.transmissionRenderTarget[et.id]=new mn(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?Ln:Un,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const wt=d.state.transmissionRenderTarget[et.id],At=et.viewport||C;wt.setSize(At.z*_.transmissionResolutionScale,At.w*_.transmissionResolutionScale);const Dt=_.getRenderTarget();_.setRenderTarget(wt),_.getClearColor(Q),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),j&&Ot.render(J);const Nt=_.toneMapping;_.toneMapping=Vn;const Vt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),d.setupLightsView(et),rt===!0&&_t.setGlobalState(_.clippingPlanes,et),Ts(T,J,et),E.updateMultisampleRenderTarget(wt),E.updateRenderTargetMipmap(wt),H.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Ht=0,ne=W.length;Ht<ne;Ht++){const oe=W[Ht],Pe=oe.object,Ee=oe.geometry,re=oe.material,Gt=oe.group;if(re.side===Qt&&Pe.layers.test(et.layers)){const Oe=re.side;re.side=ke,re.needsUpdate=!0,Ho(Pe,J,et,Ee,re,Gt),re.side=Oe,re.needsUpdate=!0,Wt=!0}}Wt===!0&&(E.updateMultisampleRenderTarget(wt),E.updateRenderTargetMipmap(wt))}_.setRenderTarget(Dt),_.setClearColor(Q,U),Vt!==void 0&&(et.viewport=Vt),_.toneMapping=Nt}function Ts(T,W,J){const et=W.isScene===!0?W.overrideMaterial:null;for(let q=0,wt=T.length;q<wt;q++){const At=T[q],Dt=At.object,Nt=At.geometry,Vt=et===null?At.material:et,Wt=At.group;Dt.layers.test(J.layers)&&Ho(Dt,W,J,Nt,Vt,Wt)}}function Ho(T,W,J,et,q,wt){T.onBeforeRender(_,W,J,et,q,wt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(_,W,J,et,T,wt),q.transparent===!0&&q.side===Qt&&q.forceSinglePass===!1?(q.side=ke,q.needsUpdate=!0,_.renderBufferDirect(J,W,et,q,T,wt),q.side=qn,q.needsUpdate=!0,_.renderBufferDirect(J,W,et,q,T,wt),q.side=Qt):_.renderBufferDirect(J,W,et,q,T,wt),T.onAfterRender(_,W,J,et,q,wt)}function Es(T,W,J){W.isScene!==!0&&(W=vt);const et=st.get(T),q=d.state.lights,wt=d.state.shadowsArray,At=q.state.version,Dt=mt.getParameters(T,q.state,wt,W,J),Nt=mt.getProgramCacheKey(Dt);let Vt=et.programs;et.environment=T.isMeshStandardMaterial?W.environment:null,et.fog=W.fog,et.envMap=(T.isMeshStandardMaterial?X:w).get(T.envMap||et.environment),et.envMapRotation=et.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Vt===void 0&&(T.addEventListener("dispose",qt),Vt=new Map,et.programs=Vt);let Wt=Vt.get(Nt);if(Wt!==void 0){if(et.currentProgram===Wt&&et.lightsStateVersion===At)return Vo(T,Dt),Wt}else Dt.uniforms=mt.getUniforms(T),T.onBeforeCompile(Dt,_),Wt=mt.acquireProgram(Dt,Nt),Vt.set(Nt,Wt),et.uniforms=Dt.uniforms;const Ht=et.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ht.clippingPlanes=_t.uniform),Vo(T,Dt),et.needsLights=gh(T),et.lightsStateVersion=At,et.needsLights&&(Ht.ambientLightColor.value=q.state.ambient,Ht.lightProbe.value=q.state.probe,Ht.directionalLights.value=q.state.directional,Ht.directionalLightShadows.value=q.state.directionalShadow,Ht.spotLights.value=q.state.spot,Ht.spotLightShadows.value=q.state.spotShadow,Ht.rectAreaLights.value=q.state.rectArea,Ht.ltc_1.value=q.state.rectAreaLTC1,Ht.ltc_2.value=q.state.rectAreaLTC2,Ht.pointLights.value=q.state.point,Ht.pointLightShadows.value=q.state.pointShadow,Ht.hemisphereLights.value=q.state.hemi,Ht.directionalShadowMap.value=q.state.directionalShadowMap,Ht.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ht.spotShadowMap.value=q.state.spotShadowMap,Ht.spotLightMatrix.value=q.state.spotLightMatrix,Ht.spotLightMap.value=q.state.spotLightMap,Ht.pointShadowMap.value=q.state.pointShadowMap,Ht.pointShadowMatrix.value=q.state.pointShadowMatrix),et.currentProgram=Wt,et.uniformsList=null,Wt}function Go(T){if(T.uniformsList===null){const W=T.currentProgram.getUniforms();T.uniformsList=ur.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Vo(T,W){const J=st.get(T);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function ph(T,W,J,et,q){W.isScene!==!0&&(W=vt),E.resetTextureUnits();const wt=W.fog,At=et.isMeshStandardMaterial?W.environment:null,Dt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:qi,Nt=(et.isMeshStandardMaterial?X:w).get(et.envMap||At),Vt=et.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Wt=!!J.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Ht=!!J.morphAttributes.position,ne=!!J.morphAttributes.normal,oe=!!J.morphAttributes.color;let Pe=Vn;et.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Pe=_.toneMapping);const Ee=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,re=Ee!==void 0?Ee.length:0,Gt=st.get(et),Oe=d.state.lights;if(rt===!0&&(ut===!0||T!==S)){const Xe=T===S&&et.id===b;_t.setState(et,T,Xe)}let ce=!1;et.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Oe.state.version||Gt.outputColorSpace!==Dt||q.isBatchedMesh&&Gt.batching===!1||!q.isBatchedMesh&&Gt.batching===!0||q.isBatchedMesh&&Gt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Gt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Gt.instancing===!1||!q.isInstancedMesh&&Gt.instancing===!0||q.isSkinnedMesh&&Gt.skinning===!1||!q.isSkinnedMesh&&Gt.skinning===!0||q.isInstancedMesh&&Gt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Gt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Gt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Gt.instancingMorph===!1&&q.morphTexture!==null||Gt.envMap!==Nt||et.fog===!0&&Gt.fog!==wt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==_t.numPlanes||Gt.numIntersection!==_t.numIntersection)||Gt.vertexAlphas!==Vt||Gt.vertexTangents!==Wt||Gt.morphTargets!==Ht||Gt.morphNormals!==ne||Gt.morphColors!==oe||Gt.toneMapping!==Pe||Gt.morphTargetsCount!==re)&&(ce=!0):(ce=!0,Gt.__version=et.version);let hn=Gt.currentProgram;ce===!0&&(hn=Es(et,W,q));let mi=!1,je=!1,ji=!1;const we=hn.getUniforms(),sn=Gt.uniforms;if(dt.useProgram(hn.program)&&(mi=!0,je=!0,ji=!0),et.id!==b&&(b=et.id,je=!0),mi||S!==T){dt.buffers.depth.getReversed()?(lt.copy(T.projectionMatrix),nu(lt),iu(lt),we.setValue(y,"projectionMatrix",lt)):we.setValue(y,"projectionMatrix",T.projectionMatrix),we.setValue(y,"viewMatrix",T.matrixWorldInverse);const Ke=we.map.cameraPosition;Ke!==void 0&&Ke.setValue(y,tt.setFromMatrixPosition(T.matrixWorld)),pt.logarithmicDepthBuffer&&we.setValue(y,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&we.setValue(y,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,je=!0,ji=!0)}if(q.isSkinnedMesh){we.setOptional(y,q,"bindMatrix"),we.setOptional(y,q,"bindMatrixInverse");const Xe=q.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),we.setValue(y,"boneTexture",Xe.boneTexture,E))}q.isBatchedMesh&&(we.setOptional(y,q,"batchingTexture"),we.setValue(y,"batchingTexture",q._matricesTexture,E),we.setOptional(y,q,"batchingIdTexture"),we.setValue(y,"batchingIdTexture",q._indirectTexture,E),we.setOptional(y,q,"batchingColorTexture"),q._colorsTexture!==null&&we.setValue(y,"batchingColorTexture",q._colorsTexture,E));const rn=J.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&zt.update(q,J,hn),(je||Gt.receiveShadow!==q.receiveShadow)&&(Gt.receiveShadow=q.receiveShadow,we.setValue(y,"receiveShadow",q.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(sn.envMap.value=Nt,sn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&W.environment!==null&&(sn.envMapIntensity.value=W.environmentIntensity),je&&(we.setValue(y,"toneMappingExposure",_.toneMappingExposure),Gt.needsLights&&mh(sn,ji),wt&&et.fog===!0&&at.refreshFogUniforms(sn,wt),at.refreshMaterialUniforms(sn,et,k,V,d.state.transmissionRenderTarget[T.id]),ur.upload(y,Go(Gt),sn,E)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(ur.upload(y,Go(Gt),sn,E),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&we.setValue(y,"center",q.center),we.setValue(y,"modelViewMatrix",q.modelViewMatrix),we.setValue(y,"normalMatrix",q.normalMatrix),we.setValue(y,"modelMatrix",q.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const Xe=et.uniformsGroups;for(let Ke=0,Er=Xe.length;Ke<Er;Ke++){const Kn=Xe[Ke];G.update(Kn,hn),G.bind(Kn,hn)}}return hn}function mh(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function gh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,W,J){st.get(T.texture).__webglTexture=W,st.get(T.depthTexture).__webglTexture=J;const et=st.get(T);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=J===void 0,et.__autoAllocateDepthBuffer||H.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,W){const J=st.get(T);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};const vh=y.createFramebuffer();this.setRenderTarget=function(T,W=0,J=0){D=T,P=W,L=J;let et=!0,q=null,wt=!1,At=!1;if(T){const Nt=st.get(T);if(Nt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(y.FRAMEBUFFER,null),et=!1;else if(Nt.__webglFramebuffer===void 0)E.setupRenderTarget(T);else if(Nt.__hasExternalTextures)E.rebindTextures(T,st.get(T.texture).__webglTexture,st.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ht=T.depthTexture;if(Nt.__boundDepthTexture!==Ht){if(Ht!==null&&st.has(Ht)&&(T.width!==Ht.image.width||T.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(T)}}const Vt=T.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(At=!0);const Wt=st.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[W])?q=Wt[W][J]:q=Wt[W],wt=!0):T.samples>0&&E.useMultisampledRTT(T)===!1?q=st.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?q=Wt[J]:q=Wt,C.copy(T.viewport),K.copy(T.scissor),$=T.scissorTest}else C.copy(yt).multiplyScalar(k).floor(),K.copy(St).multiplyScalar(k).floor(),$=Tt;if(J!==0&&(q=vh),dt.bindFramebuffer(y.FRAMEBUFFER,q)&&et&&dt.drawBuffers(T,q),dt.viewport(C),dt.scissor(K),dt.setScissorTest($),wt){const Nt=st.get(T.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+W,Nt.__webglTexture,J)}else if(At){const Nt=st.get(T.texture),Vt=W;y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,Nt.__webglTexture,J,Vt)}else if(T!==null&&J!==0){const Nt=st.get(T.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Nt.__webglTexture,J)}b=-1},this.readRenderTargetPixels=function(T,W,J,et,q,wt,At){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=st.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt){dt.bindFramebuffer(y.FRAMEBUFFER,Dt);try{const Nt=T.texture,Vt=Nt.format,Wt=Nt.type;if(!pt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-et&&J>=0&&J<=T.height-q&&y.readPixels(W,J,et,q,Kt.convert(Vt),Kt.convert(Wt),wt)}finally{const Nt=D!==null?st.get(D).__webglFramebuffer:null;dt.bindFramebuffer(y.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(T,W,J,et,q,wt,At){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=st.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt){const Nt=T.texture,Vt=Nt.format,Wt=Nt.type;if(!pt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=T.width-et&&J>=0&&J<=T.height-q){dt.bindFramebuffer(y.FRAMEBUFFER,Dt);const Ht=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,Ht),y.bufferData(y.PIXEL_PACK_BUFFER,wt.byteLength,y.STREAM_READ),y.readPixels(W,J,et,q,Kt.convert(Vt),Kt.convert(Wt),0);const ne=D!==null?st.get(D).__webglFramebuffer:null;dt.bindFramebuffer(y.FRAMEBUFFER,ne);const oe=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await eu(y,oe,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,Ht),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,wt),y.deleteBuffer(Ht),y.deleteSync(oe),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,W=null,J=0){T.isTexture!==!0&&(ii("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1]);const et=Math.pow(2,-J),q=Math.floor(T.image.width*et),wt=Math.floor(T.image.height*et),At=W!==null?W.x:0,Dt=W!==null?W.y:0;E.setTexture2D(T,0),y.copyTexSubImage2D(y.TEXTURE_2D,J,0,0,At,Dt,q,wt),dt.unbindTexture()};const xh=y.createFramebuffer(),_h=y.createFramebuffer();this.copyTextureToTexture=function(T,W,J=null,et=null,q=0,wt=null){T.isTexture!==!0&&(ii("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,T=arguments[1],W=arguments[2],wt=arguments[3]||0,J=null),wt===null&&(q!==0?(ii("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),wt=q,q=0):wt=0);let At,Dt,Nt,Vt,Wt,Ht,ne,oe,Pe;const Ee=T.isCompressedTexture?T.mipmaps[wt]:T.image;if(J!==null)At=J.max.x-J.min.x,Dt=J.max.y-J.min.y,Nt=J.isBox3?J.max.z-J.min.z:1,Vt=J.min.x,Wt=J.min.y,Ht=J.isBox3?J.min.z:0;else{const rn=Math.pow(2,-q);At=Math.floor(Ee.width*rn),Dt=Math.floor(Ee.height*rn),T.isDataArrayTexture?Nt=Ee.depth:T.isData3DTexture?Nt=Math.floor(Ee.depth*rn):Nt=1,Vt=0,Wt=0,Ht=0}et!==null?(ne=et.x,oe=et.y,Pe=et.z):(ne=0,oe=0,Pe=0);const re=Kt.convert(W.format),Gt=Kt.convert(W.type);let Oe;W.isData3DTexture?(E.setTexture3D(W,0),Oe=y.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(E.setTexture2DArray(W,0),Oe=y.TEXTURE_2D_ARRAY):(E.setTexture2D(W,0),Oe=y.TEXTURE_2D),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,W.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,W.unpackAlignment);const ce=y.getParameter(y.UNPACK_ROW_LENGTH),hn=y.getParameter(y.UNPACK_IMAGE_HEIGHT),mi=y.getParameter(y.UNPACK_SKIP_PIXELS),je=y.getParameter(y.UNPACK_SKIP_ROWS),ji=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,Ee.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Ee.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Vt),y.pixelStorei(y.UNPACK_SKIP_ROWS,Wt),y.pixelStorei(y.UNPACK_SKIP_IMAGES,Ht);const we=T.isDataArrayTexture||T.isData3DTexture,sn=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){const rn=st.get(T),Xe=st.get(W),Ke=st.get(rn.__renderTarget),Er=st.get(Xe.__renderTarget);dt.bindFramebuffer(y.READ_FRAMEBUFFER,Ke.__webglFramebuffer),dt.bindFramebuffer(y.DRAW_FRAMEBUFFER,Er.__webglFramebuffer);for(let Kn=0;Kn<Nt;Kn++)we&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,st.get(T).__webglTexture,q,Ht+Kn),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,st.get(W).__webglTexture,wt,Pe+Kn)),y.blitFramebuffer(Vt,Wt,At,Dt,ne,oe,At,Dt,y.DEPTH_BUFFER_BIT,y.NEAREST);dt.bindFramebuffer(y.READ_FRAMEBUFFER,null),dt.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||st.has(T)){const rn=st.get(T),Xe=st.get(W);dt.bindFramebuffer(y.READ_FRAMEBUFFER,xh),dt.bindFramebuffer(y.DRAW_FRAMEBUFFER,_h);for(let Ke=0;Ke<Nt;Ke++)we?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,rn.__webglTexture,q,Ht+Ke):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,rn.__webglTexture,q),sn?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Xe.__webglTexture,wt,Pe+Ke):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Xe.__webglTexture,wt),q!==0?y.blitFramebuffer(Vt,Wt,At,Dt,ne,oe,At,Dt,y.COLOR_BUFFER_BIT,y.NEAREST):sn?y.copyTexSubImage3D(Oe,wt,ne,oe,Pe+Ke,Vt,Wt,At,Dt):y.copyTexSubImage2D(Oe,wt,ne,oe,Vt,Wt,At,Dt);dt.bindFramebuffer(y.READ_FRAMEBUFFER,null),dt.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else sn?T.isDataTexture||T.isData3DTexture?y.texSubImage3D(Oe,wt,ne,oe,Pe,At,Dt,Nt,re,Gt,Ee.data):W.isCompressedArrayTexture?y.compressedTexSubImage3D(Oe,wt,ne,oe,Pe,At,Dt,Nt,re,Ee.data):y.texSubImage3D(Oe,wt,ne,oe,Pe,At,Dt,Nt,re,Gt,Ee):T.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,wt,ne,oe,At,Dt,re,Gt,Ee.data):T.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,wt,ne,oe,Ee.width,Ee.height,re,Ee.data):y.texSubImage2D(y.TEXTURE_2D,wt,ne,oe,At,Dt,re,Gt,Ee);y.pixelStorei(y.UNPACK_ROW_LENGTH,ce),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,hn),y.pixelStorei(y.UNPACK_SKIP_PIXELS,mi),y.pixelStorei(y.UNPACK_SKIP_ROWS,je),y.pixelStorei(y.UNPACK_SKIP_IMAGES,ji),wt===0&&W.generateMipmaps&&y.generateMipmap(Oe),dt.unbindTexture()},this.copyTextureToTexture3D=function(T,W,J=null,et=null,q=0){return T.isTexture!==!0&&(ii("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,et=arguments[1]||null,T=arguments[2],W=arguments[3],q=arguments[4]||0),ii('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,W,J,et,q)},this.initRenderTarget=function(T){st.get(T).__webglFramebuffer===void 0&&E.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?E.setTextureCube(T,0):T.isData3DTexture?E.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?E.setTexture2DArray(T,0):E.setTexture2D(T,0),dt.unbindTexture()},this.resetState=function(){P=0,L=0,D=null,dt.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}const ah={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Zi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const sg=new Io(-1,1,1,-1,0,1);class rg extends Re{constructor(){super(),this.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new se([0,2,0,0,2,0],2))}}const ag=new rg;class Do{constructor(t){this._mesh=new I(ag,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,sg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class og extends Zi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ce?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=xs.clone(t.uniforms),this.material=new Ce({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Do(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class el extends Zi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class cg extends Zi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class oh{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Mt);this._width=n.width,this._height=n.height,e=new mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ln}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new og(ah),this.copyPass.material.blending=In,this.clock=new Ql}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}el!==void 0&&(a instanceof el?n=!0:a instanceof cg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Mt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ch extends Zi{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ft}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const lg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ft(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class di extends Zi{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Mt(t.x,t.y):new Mt(256,256),this.clearColor=new Ft(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new mn(r,a,{type:Ln}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const m=new mn(r,a,{type:Ln});m.texture.name="UnrealBloomPass.h"+f,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);const u=new mn(r,a,{type:Ln});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}const o=lg;this.highPassUniforms=xs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ce({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Mt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=ah;this.copyUniforms=xs.clone(h.uniforms),this.blendMaterial=new Ce({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:he,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ft,this.oldClearAlpha=1,this.basic=new le,this.fsQuad=new Do(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Mt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=di.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=di.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ce({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Mt(.5,.5)},direction:{value:new Mt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ce({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}di.BlurDirectionX=new Mt(1,0);di.BlurDirectionY=new Mt(0,1);const hg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class lh extends Zi{constructor(){super();const t=hg;this.uniforms=xs.clone(t.uniforms),this.material=new ld({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Do(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ul?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_r?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ml?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class hh extends So{constructor(){super();const t=new Yt;t.deleteAttribute("uv");const e=new ot({side:ke}),n=new ot,i=new xd(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new I(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new I(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new I(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const c=new I(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new I(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new I(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const f=new I(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const m=new I(t,Ui(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);const u=new I(t,Ui(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const v=new I(t,Ui(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const g=new I(t,Ui(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const p=new I(t,Ui(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const d=new I(t,Ui(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ui(s){const t=new le;return t.color.setScalar(s),t}const Le={kim:{id:"kim",name:"Hệ Kim",englishName:"Metal",title:"Kiếm Sĩ Vương Quốc Đá",defaultName:"Lâm Thạch",altDefaultName:"Bạch Kim Anh",primaryGender:"Nam",altGender:"Nữ",color:"#f5c542",colorHex:16106818,secondaryColor:"#fff1b8",accentDark:"#23201b",hairColor:"#e4e8f0",eyeColor:"#f0b429",skinTone:"#fce1cc",stoneColorName:"Vàng Kim",stoneName:"Kim Thạch Bảo Ngọc (Aurelia Stone)",stoneIndex:0,altLineupIndex:0,weaponType:"Kiếm Đá Sắc Bén",weaponClass:"sword",weaponSummary:"Thanh kiếm sắc bén mang sức mạnh của đá cổ và kim loại vàng, chém nát giáp Hắc Ám.",weapons:[{tier:1,name:"Bazan Sơn Kiếm",rarity:"Khởi đầu",desc:"Thanh kiếm rèn từ đá bazan vùng núi Vương Quốc Đá."},{tier:2,name:"Hoàng Kim Thạch Đao",rarity:"Tinh luyện",desc:"Lưỡi cong tinh gọn khảm mảnh tinh thể vàng sắc bén."},{tier:3,name:"Cự Thạch Đại Kiếm",rarity:"Sử thi",desc:"Đại kiếm hắc diện thạch viền vàng nặng ký và kiên cố."},{tier:4,name:"Đỉnh Đá Mẹ Phá Không Kiếm",rarity:"Truyền thuyết",desc:"Lưỡi đá phân mảnh liên kết bằng mạch kim quang lơ lửng."},{tier:5,name:"Kim Thạch Vương Thần Kiếm",rarity:"Thần Khí",desc:"Thần kiếm khảm trực tiếp Đá Hệ Kim Vàng, triệu hồi mưa đá kim."}],kingdom:{name:"Vương Quốc Đá — Stonework Kingdom",shortName:"Vương Quốc Đá",enName:"Stonework Kingdom",direction:"Phương Bắc",landmark:"Đỉnh Đá Mẹ (Motherstone Peak)",desc:"Stonework Kingdom tọa lạc giữa dãy núi đá hiểm trở, nơi cư dân mang năng lực điều khiển đá kiến tạo nên những pháo đài kỳ vĩ xung quanh Đỉnh Đá Mẹ bí ẩn."},fashionStyle:"Giáp phiến đá chạm khắc hình học, viền kim loại vàng bóng, áo cổ đứng đen-trắng sắc gọn.",primaryArt:"./assets/characters/01_he_kim_nam_kiem_si.jpg",turnaroundArt:"./assets/turnarounds/01_kim_turnaround.jpg",weaponSheet:"./assets/weapons/01_bo_5_kiem_he_kim.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/01_kiem_kim_multiangle.jpg",stoneLore:"Viên đá Hệ Kim màu vàng kết tinh từ tinh hoa Đỉnh Đá Mẹ (Motherstone Peak), sở hữu các giác cắt sắc như lưỡi kiếm và khả năng ngưng tụ giáp đá vàng tức thì.",stats:{attack:92,defense:80,support:60,agility:84},skills:[{key:"1",type:"basic",name:"Thạch Kiếm Trảm",cooldown:.7,desc:"Vung thanh Kiếm Đá chém luồng kim quang sắc bén về phía trước."},{key:"2",type:"tactical",name:"Hoàng Kim Phi Đao",cooldown:2.5,desc:"Phóng 5 mảnh đá bọc vàng xoay tít theo hình quạt xuyên phá mục tiêu."},{key:"3",type:"shield",name:"Thạch Giáp Đỉnh Đá Mẹ",cooldown:5,desc:"Ngưng tụ 6 phiến đá vàng xoay quanh thân tạo hộ thuẫn kim thạch."},{key:"Q",type:"aoe",name:"Đỉnh Đá Mẹ Phán Quyết",cooldown:6.5,desc:"Cắm kiếm triệu hồi vòng trụ kiếm đá vàng trồi lên hất tung kẻ địch."},{key:"R",type:"ultimate",name:"Kim Thạch Vạn Kiếm Quy Tông",cooldown:11,desc:"Kích hoạt Đá Hệ Kim vàng giáng cơn mưa kiếm và cột ánh kim chấn thiên."}]},moc:{id:"moc",name:"Hệ Mộc",englishName:"Wood / Nature",title:"Pháp Sư Vương Quốc Thiên Nhiên",defaultName:"Diệp Linh",altDefaultName:"Mộc Thanh Phong",primaryGender:"Nữ",altGender:"Nam",color:"#2ecc71",colorHex:3066993,secondaryColor:"#b9ffd6",accentDark:"#10261a",hairColor:"#9c6e44",eyeColor:"#22c55e",skinTone:"#fde5d2",stoneColorName:"Xanh Lá Ngọc",stoneName:"Lục Bảo Sinh Mệnh Thạch (Sylvan Gem)",stoneIndex:1,altLineupIndex:1,weaponType:"Trượng Phép Thiên Nhiên",weaponClass:"staff",weaponSummary:"Trượng phép thuật mang sức mạnh thiên nhiên chữa lành, thanh tẩy Hắc Ám và hỗ trợ đồng đội.",weapons:[{tier:1,name:"Chồi Non Khởi Nguyên Trượng",rarity:"Khởi đầu",desc:"Thân gỗ non quấn dây leo mang mầm sáng đầu tiên."},{tier:2,name:"Bạch Liên Thảo Nguyên Trượng",rarity:"Tinh luyện",desc:"Đỉnh hoa sen pha lê tỏa hào quang hồi phục nhẹ nhàng."},{tier:3,name:"Lồng Đèn Tinh Linh Rừng Sâu",rarity:"Sử thi",desc:"Cành cổ thụ treo đèn đom đóm soi sáng màn đêm."},{tier:4,name:"Cổ Rễ Ngọc Lục Bảo Trượng",rarity:"Truyền thuyết",desc:"Rễ cổ thụ ôm cầu năng lượng xanh cùng cánh lá xoay quanh."},{tier:5,name:"Thế Giới Thụ Thánh Trượng",rarity:"Thần Khí",desc:"Chế tác từ nhánh Cây Thế Giới, khảm Đá Hệ Mộc xanh lá thanh tẩy Hắc Ám."}],kingdom:{name:"Vương Quốc Thiên Nhiên — Naturalia Kingdom",shortName:"Vương Quốc Thiên Nhiên",enName:"Naturalia Kingdom",direction:"Phương Đông",landmark:"Cây Siêu Đại Thụ — The World Tree",desc:"Naturalia Kingdom trải dài qua thảo nguyên, đồng bằng và rừng rậm nguyên sinh dưới tán Cây Thế Giới (World Tree) vĩ đại — nơi con người hòa hợp tuyệt đối với thiên nhiên."},fashionStyle:"Lụa xếp tầng dáng lá và cánh hoa màu lục bảo – trắng kem, dây leo sống thêu chỉ vàng thanh thoát.",primaryArt:"./assets/characters/02_he_moc_nu_phap_su.jpg",turnaroundArt:"./assets/turnarounds/02_moc_turnaround.jpg",weaponSheet:"./assets/weapons/02_bo_5_truong_he_moc.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/02_truong_moc_multiangle.jpg",stoneLore:"Viên đá Hệ Mộc màu xanh lá trong suốt như ngọc lục bảo, nuôi dưỡng dòng chảy sự sống bất tận từ Cây Thế Giới và xua tan ô uế của Ác Mộng.",stats:{attack:72,defense:74,support:98,agility:80},skills:[{key:"1",type:"basic",name:"Diệp Quang Tiễn",cooldown:.75,desc:"Vung Trượng Phép bắn luồng lá xanh phát sáng và phấn hoa về phía trước."},{key:"2",type:"tactical",name:"Dây Leo Trói Buộc",cooldown:3,desc:"Triệu hồi dây leo sống vươn dài phía trước trói chặt và làm chậm kẻ địch."},{key:"3",type:"shield",name:"Hương Rừng Thanh Tẩy",cooldown:4.5,desc:"Tỏa vòng hoa lá lục bảo xoay quanh cơ thể hồi phục và xua tan Ác Mộng."},{key:"Q",type:"aoe",name:"Vườn Hoa Sinh Mệnh",cooldown:7,desc:"Tạo kết giới thiên nhiên nở rộ hoa lá xanh hỗ trợ đồng đội diện rộng."},{key:"R",type:"ultimate",name:"Cây Thế Giới Giáng Lâm",cooldown:11.5,desc:"Thức tỉnh Đá Hệ Mộc xanh lá dựng đại thụ ánh sáng kèm đàn bướm phát quang."}]},thuy:{id:"thuy",name:"Hệ Thủy",englishName:"Water / Ocean",title:"Chiến Binh Vương Quốc Đại Dương",defaultName:"Hải Lam",altDefaultName:"Thủy Minh Triều",primaryGender:"Nữ",altGender:"Nam",color:"#2998ff",colorHex:2726143,secondaryColor:"#b5e8ff",accentDark:"#0d1e33",hairColor:"#5ec8e8",eyeColor:"#1d8ff2",skinTone:"#fce4d6",stoneColorName:"Xanh Dương Sapphire",stoneName:"Thương Hải Huyền Châu (Abyssal Pearl)",stoneIndex:2,altLineupIndex:2,weaponType:"Đinh Ba Đại Dương",weaponClass:"trident",weaponSummary:"Đinh ba mang sức mạnh của nước thao túng đại dương, sông ngòi và tạo sóng thủy triều.",weapons:[{tier:1,name:"San Hô Ngọc Trai Kích",rarity:"Khởi đầu",desc:"Đinh ba thanh mảnh bọc san hô hồng và hạt ngọc biển."},{tier:2,name:"Lãng Triều Thanh Long Đinh Ba",rarity:"Tinh luyện",desc:"Lưỡi uốn hình ngọn sóng kết hợp cánh vây thép xanh."},{tier:3,name:"Vỏ Ốc Biển Sâu Đinh Ba",rarity:"Sử thi",desc:"Khảm vỏ ốc xà cừ phát sáng ánh biển sâu huyền bí."},{tier:4,name:"Thủy Môn Hoàng Gia Đinh Ba",rarity:"Truyền thuyết",desc:"Quấn quanh bởi dòng nước tinh khiết từ Cánh Cổng Đại Dương."},{tier:5,name:"Hải Vương Leviathan Thần Đinh Ba",rarity:"Thần Khí",desc:"Khảm Đá Hệ Thủy xanh dương, hiệu triệu đại dương và cơn sóng thần."}],kingdom:{name:"Vương Quốc Đại Dương — Oceana Kingdom",shortName:"Vương Quốc Đại Dương",enName:"Oceana Kingdom",direction:"Phương Tây",landmark:"Đảo Cánh Cổng (Gate Isle) & Hải Đô Biển Sâu",desc:"Oceana Kingdom ẩn mình dưới lòng đại dương bao la; du khách đặt chân lên Hòn Đảo Cánh Cổng (Gate Isle), ăn Trái Thần Kì để hô hấp và sinh hoạt tự do dưới đáy biển."},fashionStyle:"Giáp vảy ánh xà cừ xanh sapphire – trắng ngọc trai, dải lụa vây cá mềm mại điểm san hô biển.",primaryArt:"./assets/characters/03_he_thuy_nu_chien_binh.jpg",turnaroundArt:"./assets/turnarounds/03_thuy_turnaround.jpg",weaponSheet:"./assets/weapons/03_bo_5_dinh_ba_he_thuy.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/03_dinh_ba_thuy_multiangle.jpg",stoneLore:"Viên đá Hệ Thủy màu xanh dương giọt lệ chứa xoáy đại dương thu nhỏ bên trong, ban quyền năng điều khiển sông ngòi và đại dương vô tận.",stats:{attack:86,defense:78,support:84,agility:90},skills:[{key:"1",type:"basic",name:"Thương Hải Xung Kích",cooldown:.75,desc:"Đâm Đinh Ba phóng luồng xoáy nước xanh sắc lẹm về phía trước."},{key:"2",type:"tactical",name:"Lướt Sóng Bạch Triều",cooldown:2.8,desc:"Lướt nhanh về phía trước trên ngọn sóng đại dương tung bọt trắng xóa."},{key:"3",type:"shield",name:"Bọt Biển Hộ Thể",cooldown:5,desc:"Tạo bong bóng pha lê đại dương xoay quanh bảo vệ và đẩy lùi kẻ áp sát."},{key:"Q",type:"aoe",name:"Thủy Triều Luân Chuyển",cooldown:6.5,desc:"Xoay Đinh Ba tạo xoáy nước đại dương cuốn bay bóng tối kèm mưa pha lê."},{key:"R",type:"ultimate",name:"Đại Dương Nộ Triều",cooldown:11,desc:"Thức tỉnh Đá Hệ Thủy xanh dương triệu hồi cột sóng thần Hải Vương Leviathan."}]},hoa:{id:"hoa",name:"Hệ Hỏa",englishName:"Fire / Flame",title:"Cung Thủ Vương Quốc Hỏa",defaultName:"Viêm Phong",altDefaultName:"Hồng Liệt Diễm",primaryGender:"Nam",altGender:"Nữ",color:"#ff4733",colorHex:16729907,secondaryColor:"#ffd280",accentDark:"#2b0e0b",hairColor:"#8c1d18",eyeColor:"#ff6a1a",skinTone:"#f8d8c0",stoneColorName:"Đỏ Hồng Ngọc",stoneName:"Thái Dương Viêm Tinh (Ignis Core)",stoneIndex:3,altLineupIndex:3,weaponType:"Cung Thần Ngọn Lửa",weaponClass:"bow",weaponSummary:"Cung thần mang sức mạnh của ngọn lửa vĩ đại, bắn ra những mũi tên mặt trời thiêu rụi bóng đêm.",weapons:[{tier:1,name:"Tro Tàn Thợ Săn Cung",rarity:"Khởi đầu",desc:"Cung gỗ cháy tôi lửa khắc hoa văn than hồng nhẹ."},{tier:2,name:"Hắc Diện Thạch Chiến Cung",rarity:"Tinh luyện",desc:"Cánh cung đá núi lửa sắc cạnh kéo dây lửa rực sáng."},{tier:3,name:"Dung Nham Địa Mạch Cung",rarity:"Sử thi",desc:"Thân cung nứt rãnh dung nham chảy cuộn nóng rực."},{tier:4,name:"Xích Phượng Hoàng Vũ Cung",rarity:"Truyền thuyết",desc:"Tạo hình đôi cánh phượng hoàng lửa rực rỡ uy nghi."},{tier:5,name:"Ngũ Hỏa Sơn Thái Dương Thần Cung",rarity:"Thần Khí",desc:"Khảm Đá Hệ Hỏa đỏ rực, giương dây lửa mặt trời thiêu đốt Hắc Ám."}],kingdom:{name:"Vương Quốc Hỏa — Ignis Caldera",shortName:"Vương Quốc Hỏa",enName:"Ignis Caldera",direction:"Phương Nam",landmark:"Ngũ Hỏa Sơn (Five Volcanoes Ring)",desc:"Ignis Caldera nằm dưới chân cụm năm ngọn núi lửa vây quanh một ngọn núi lửa trung tâm hùng vĩ; cư dân mang dòng máu điều khiển ngọn lửa bất khuất."},fashionStyle:"Giáp hắc diện thạch bất đối xứng màu đỏ thẫm – than đen – vàng nóng chảy, áo choàng viền tàn lửa.",primaryArt:"./assets/characters/04_he_hoa_nam_cung_thu.jpg",turnaroundArt:"./assets/turnarounds/04_hoa_turnaround.jpg",weaponSheet:"./assets/weapons/04_bo_5_cung_he_hoa.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/04_cung_hoa_multiangle.jpg",stoneLore:"Viên đá Hệ Hỏa màu đỏ núi lửa rạn mạch dung nham, lưu giữ trái tim ngọn lửa nguyên thủy từ trung tâm Ngũ Hỏa Sơn (Ignis Caldera).",stats:{attack:98,defense:68,support:62,agility:92},skills:[{key:"1",type:"basic",name:"Liệt Diễm Tiễn",cooldown:.65,desc:"Giương Cung Thần bắn mũi tên lửa mặt trời tốc độ cao xuyên không gian."},{key:"2",type:"tactical",name:"Tam Hỏa Liên Xạ",cooldown:2.6,desc:"Bắn loạt 3 mũi tên lửa dung nham theo hình rẻ quạt thiêu rụi màn đêm."},{key:"3",type:"shield",name:"Vòng Lửa Tro Tàn",cooldown:4.8,desc:"Bừng cháy vòng lửa xoay quanh thân đốt cháy mọi thế lực Hắc Ám áp sát."},{key:"Q",type:"aoe",name:"Mưa Tên Phượng Hoàng",cooldown:6.8,desc:"Bắn mũi tên phượng hoàng lên trời tạo trận mưa tên lửa giáng xuống phía trước."},{key:"R",type:"ultimate",name:"Ngũ Sơn Bùng Nổ",cooldown:11.5,desc:"Kích hoạt Đá Hệ Hỏa đỏ triệu hồi hỏa trụ thái dương từ 5 ngọn núi lửa."}]},tho:{id:"tho",name:"Hệ Thổ",englishName:"Earth / Terra",title:"Đấu Sĩ Vương Quốc Thổ",defaultName:"Sơn Cương",altDefaultName:"Sa Mạc Lan",primaryGender:"Nam",altGender:"Nữ",color:"#c68346",colorHex:13009734,secondaryColor:"#f5d29d",accentDark:"#261a10",hairColor:"#3b2517",eyeColor:"#c47b2b",skinTone:"#d9a47a",stoneColorName:"Nâu Đất Hổ Phách",stoneName:"Đại Địa Mẫu Thạch (Terra Heart)",stoneIndex:4,altLineupIndex:4,weaponType:"Búa Chiến Đất Mẹ",weaponClass:"hammer",weaponSummary:"Cây búa mang sức mạnh của đất mẹ bền bỉ vững chắc, giáng chấn động nghiền nát thế lực tà ác.",weapons:[{tier:1,name:"Sa Thạch Du Mục Chùy",rarity:"Khởi đầu",desc:"Búa đá sa thạch buộc dây da bền chắc của người du mục."},{tier:2,name:"Ốc Đảo Thanh Đồng Chiến Búa",rarity:"Tinh luyện",desc:"Đầu búa đồng cổ khảm ngọc lam ốc đảo sắc nét."},{tier:3,name:"Hẻm Núi Cổ Văn Đại Búa",rarity:"Sử thi",desc:"Khối đá hẻm núi khắc cổ văn nứt sáng ánh địa chấn."},{tier:4,name:"Địa Chấn Hắc Thiết Búa",rarity:"Truyền thuyết",desc:"Lõi tinh thể nâu hổ phách rực sáng giữa khung sắt rèn."},{tier:5,name:"Đất Mẹ Thái Cổ Thần Chùy",rarity:"Thần Khí",desc:"Khảm Đá Hệ Thổ màu nâu, triệu hồi địa chấn và khiên đất mẹ bất hoại."}],kingdom:{name:"Vương Quốc Thổ — Terrasand Oasis",shortName:"Vương Quốc Thổ",enName:"Terrasand Oasis",direction:"Tây Nam",landmark:"Chuỗi Ốc Đảo Hoàng Kim (Golden Oases)",desc:"Terrasand Oasis trải dài giữa sa mạc mênh mông nhưng quây quần quanh các ốc đảo trù phú, nơi người dân chăn nuôi, giao thương nhộn nhịp và tôn thờ Đất Mẹ."},fashionStyle:"Trang phục du mục sa mạc nâu đất – vàng cát phối giáp đồng cổ và khăn thắt lưng xanh ngọc ốc đảo.",primaryArt:"./assets/characters/05_he_tho_nam_dau_si.jpg",turnaroundArt:"./assets/turnarounds/05_tho_turnaround.jpg",weaponSheet:"./assets/weapons/05_bo_5_bua_he_tho.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/05_bua_tho_multiangle.jpg",stoneLore:"Viên đá Hệ Thổ màu nâu vững chãi khắc phù văn địa mạch, kết nối nhịp đập bền bỉ bất khuất của Đất Mẹ vùng Terrasand Oasis.",stats:{attack:88,defense:98,support:76,agility:68},skills:[{key:"1",type:"basic",name:"Trọng Chùy Phá Thạch",cooldown:.85,desc:"Vung Búa Chiến giáng sóng đất hất tung cát vàng và mảnh đá phía trước."},{key:"2",type:"tactical",name:"Bão Cát Ốc Đảo",cooldown:3,desc:"Quay búa tạo cơn lốc cát hổ phách đẩy văng kẻ thù xung quanh."},{key:"3",type:"shield",name:"Khiên Đất Mẹ Bất Hoại",cooldown:5.2,desc:"Triệu hồi 5 khối đá cổ văn nâu hổ phách lơ lửng quay quanh bảo vệ cơ thể."},{key:"Q",type:"aoe",name:"Địa Chấn Hẻm Núi",cooldown:6.8,desc:"Đập búa chấn địa làm trồi lên vòng trụ đá nhọn và sóng địa chấn mạnh mẽ."},{key:"R",type:"ultimate",name:"Đất Mẹ Chấn Thiên",cooldown:12,desc:"Thức tỉnh Đá Hệ Thổ nâu dựng đại địa trận đồ và mưa thiên thạch đất mẹ."}]}},ms=["kim","moc","thuy","hoa","tho"],tn=[{id:"serpent_lord",order:1,icon:"🐍",name:"Người – Rắn",title:"Xà Vương Ác Mộng (Nightmare Naga)",power:"Điều khiển ác mộng, bóng tối và linh lực rắn",colorName:"Tím",color:"#a855f7",targetElementId:"kim",targetKingdom:"Vương Quốc Đá — Stonework Kingdom",art:"./assets/villains/01_nguoi_ran.jpg",lore:"Hóa thân của Ác Mộng và Bóng Tối, quấn thân rắn khổng lồ gieo rắc ảo ảnh lên các pháo đài đá quanh Đỉnh Đá Mẹ (Motherstone Peak)."},{id:"bat_lord",order:2,icon:"🦇",name:"Người – Dơi",title:"Huyết Dực Ma Vương (Crimson Bat Sovereign)",power:"Điều khiển bóng đêm, ma lực và đôi cánh quỷ",colorName:"Đen – Đỏ",color:"#e11d48",targetElementId:"hoa",targetKingdom:"Vương Quốc Hỏa — Ignis Caldera",art:"./assets/villains/02_nguoi_doi.jpg",lore:"Chúa tể Bóng Đêm dang đôi cánh quỷ dưới trăng máu, triệu hồi ma lực nuốt chửng ánh lửa tại cụm Ngũ Hỏa Sơn (Ignis Caldera)."},{id:"scorpion_lord",order:3,icon:"🦂",name:"Người – Bọ Cạp",title:"Độc Hạt Tôn Giả (Venomous Scorpion Lord)",power:"Điều khiển độc tố và năng lượng độc",colorName:"Xanh lá đậm",color:"#22c55e",targetElementId:"moc",targetKingdom:"Vương Quốc Thiên Nhiên — Naturalia Kingdom",art:"./assets/villains/03_nguoi_bo_cap.jpg",lore:"Kẻ gieo rắc kịch độc xanh thẫm hòng đầu độc rễ Cây Thế Giới (The World Tree) và phá hủy sự hòa hợp tại Naturalia Kingdom."},{id:"cat_lady",order:4,icon:"🐈",name:"Nữ Nhân – Mèo",title:"Linh Miêu U Hồn (Phantom Cat Mistress)",power:"Điều khiển linh hồn, triệu hồi linh miêu",colorName:"Xám",color:"#94a3b8",targetElementId:"thuy",targetKingdom:"Vương Quốc Đại Dương — Oceana Kingdom",art:"./assets/villains/04_nu_nhan_meo.jpg",lore:"Nữ chủ nhân cõi linh hồn triệu hồi đàn linh miêu ma quái dưới ánh trăng bạc, phong tỏa sương mù quanh Đảo Cánh Cổng (Gate Isle)."},{id:"beast_empress",order:5,icon:"🐺",name:"Nữ Nhân – Yêu Thú",title:"Nữ Hoàng Yêu Thú (Feral Beast Empress)",power:"Điều khiển các yêu thú và linh thú",colorName:"Cam – Đen",color:"#f97316",targetElementId:"tho",targetKingdom:"Vương Quốc Thổ — Terrasand Oasis",art:"./assets/villains/05_nu_nhan_yeu_thu.jpg",lore:"Nữ vương hiệu triệu bầy sói hỏa ngục, hồ ly và báo đen công kích các tuyến thương đoàn và ốc đảo xanh của Terrasand Oasis."},{id:"supreme_overlord",order:6,icon:"👑",name:"Đại Phản Diện",title:"Chúa Tể Hắc Ám Tối Thượng (Abyssal Chimera Overlord)",power:"Kết hợp Bạch tuộc – Cá sấu – Sư tử",colorName:"Đen",color:"#7c3aed",targetElementId:"capital",targetKingdom:"Thánh Đô Nguyên Tố — Luminaria Sanctum",art:"./assets/villains/06_dai_phan_dien.jpg",lore:"Trùm cuối thống lĩnh toàn bộ Thế Lực Hắc Ám, mang quyền năng hợp nhất của Xúc Tu Bạch Tuộc Vực Thẳm, Quái Thú Cá Sấu Hắc Ám và Sư Tử Vương Bóng Đêm, khao khát cướp đoạt 5 Viên Đá Thần và lật đổ Ngai Vàng Ánh Sáng."}],co={light:[{name:"Ánh Sáng (Light)",color:"#fff3c4",desc:"Chủ nhân Ngai Vàng tại Thánh Đô Nguyên Tố (Luminaria Sanctum) nhờ tài năng quản lý và giữ cân bằng muôn tộc."},{name:"Băng (Frost)",color:"#9be7ff",desc:"Hệ phụ phe Thiện mang quyền năng hàn băng tinh khiết bảo vệ biên cương."},{name:"Lôi (Volt)",color:"#c084fc",desc:"Hệ phụ phe Thiện tốc độ sấm sét, chuyên truy quét dị biến bóng tối."},{name:"Gió (Zephyr)",color:"#5eead4",desc:"Hệ phụ phe Thiện tự do linh hoạt, đưa tin giữa các vương quốc và Thánh Đô."}],dark:[{name:"Bóng Đêm (Shadow)",color:"#64748b",desc:"Ẩn mình trong màn tối, xâm nhập lặng lẽ gieo rắc nghi kỵ giữa các bộ tộc."},{name:"Hắc Ám (Abyss)",color:"#dc2626",desc:"Sức mạnh hủy diệt từ khe nứt vực sâu, khao khát nuốt chửng 5 Viên Đá Thần."},{name:"Ác Mộng (Nightmare)",color:"#a855f7",desc:"Thao túng tâm trí và ảo ảnh khiến chiến binh lạc lối trong nỗi sợ hãi."}]},ni=[{id:"chaos",duration:10,chapter:"HỒI I • THỜI NGUYÊN THỦY",title:"Đại Phản Diện & Ngũ Tướng Hắc Ám Trỗi Dậy",subtitle:"Từ thuở nguyên thủy, Đại Phản Diện mang sức mạnh Bạch Tuộc – Cá Sấu – Sư Tử cùng 5 Tướng Hắc Ám (Người Rắn, Người Dơi, Người Bọ Cạp, Nữ Nhân Mèo, Nữ Nhân Yêu Thú) đã nhấn chìm thế gian trong ác mộng và bóng đêm."},{id:"stones",duration:9,chapter:"HỒI II • NGŨ HÀNH BẢO THẠCH",title:"Năm Viên Đá Thần Giáng Lâm Hội Tụ",subtitle:"Giữa tuyệt vọng vô tận, 5 Viên Đá Thần Ngũ Hành — Kim vàng, Mộc xanh lá, Thủy xanh dương, Hỏa đỏ và Thổ nâu — bừng sáng giáng xuống, lập nên pháp trận nguyên sơ."},{id:"clash",duration:8.5,chapter:"HỒI III • ĐẠI CHIẾN ĐẨY LÙI HẮC ÁM",title:"Ngũ Hành Hợp Sức Xé Toạc Màn Đêm",subtitle:"Năm luồng năng lượng tối thượng từ 5 Viên Đá Thần hợp nhất thành luồng sáng thiên hà, đánh vỡ lõi Nhật Thực Hắc Ám và đẩy lùi Bóng Đêm xuống khe nứt vực sâu!"},{id:"scatter",duration:13.5,chapter:"HỒI IV • KHAI SINH NGŨ ĐẠI VƯƠNG QUỐC",title:"Năm Viên Đá Bay Về Năm Miền Đất",subtitle:"Hoàn tất sứ mệnh, 5 Viên Đá tỏa bay về 5 phương trời, hóa thành Stonework Kingdom (Đá), Naturalia Kingdom (Thiên Nhiên), Oceana Kingdom (Đại Dương), Ignis Caldera (Hỏa) và Terrasand Oasis (Thổ)."},{id:"capital",duration:9.5,chapter:"HỒI V • THÁNH ĐÔ NGUYÊN TỐ — LUMINARIA SANCTUM",title:"Ngai Vàng Hoàng Kim Của Tộc Ánh Sáng",subtitle:"Tại tâm điểm giao thoa, Thánh Đô Nguyên Tố (Luminaria Sanctum) vươn lên huy hoàng. Tộc Ánh Sáng nắm giữ Ngai Vàng bằng tài năng quản lý anh minh, cùng Băng – Lôi – Gió che chở muôn tộc."},{id:"awakening",duration:7,chapter:"HỒI VI • ĐỊNH MỆNH THỨC TỈNH",title:"Vết Nứt Hắc Ám Trở Lại — Chọn Nguyên Tố Của Bạn",subtitle:"Hàng nghìn năm trôi qua, Hắc Ám lại rục rịch nơi chân trời. Năm Viên Đá Thần cộng hưởng gọi tên vị anh hùng bước vào Thánh Đô Nguyên Tố để bắt đầu cuộc phiêu lưu!"}],ug=[{id:"light_herald",name:"Đại Sứ Quang Minh — Seraphiel",role:"Tộc Ánh Sáng • Điện Ngai Vàng Luminaria Sanctum",color:16773314,accent:15120460,hairColor:"#fff5d6",eyeColor:"#f5b82e",pos:{x:0,z:-24},questTrigger:"talk_herald",getDialogue:s=>[`Chào mừng ${s.name}, Người Được Chọn của ${s.element.name}! Hãy nhìn quanh Thánh Đô Nguyên Tố (Luminaria Sanctum) — qua 4 cây cầu đá bắc ngang Kênh Đào Hoàng Gia là các đại lộ thương mại, hội quán và khu dân cư của hàng vạn cư dân từ khắp 5 Vương Quốc.`,"Tộc Ánh Sáng chúng ta nắm giữ Ngai Vàng trên Hoàng Thành phía Bắc không phải bằng vũ lực, mà bằng tài năng quản lý giao thương, thuế khóa và giữ hòa bình giữa Stonework, Naturalia, Oceana, Ignis Caldera và Terrasand Oasis.",`Gần đây trinh sát hệ Gió và Lôi báo về dị biến Hắc Ám! Hãy kiểm tra Đài 5 Viên Đá ở trung tâm, dạo qua các khu chợ giao thương rồi đánh thức Cổng hướng về ${s.element.kingdom.name}!`]},{id:"east_guild_master",name:"Hội Trưởng Thương Hội — Aurelius",role:"Đại Lộ Thương Mại Đông • Sở Giao Dịch Ngũ Tộc",color:16106818,accent:8002596,hairColor:"#d4c3a3",eyeColor:"#eab308",pos:{x:70,z:0},getDialogue:()=>["Chào mừng đến Đại Lộ Thương Mại Đông! Mọi ngày có hàng trăm thuyền hàng cập Kênh Đào Hoàng Gia mang thảo mộc từ Naturalia Kingdom, ngọc trai từ Oceana Kingdom và gia vị từ Terrasand Oasis đổ về đây.","Đi thẳng hết đại lộ về phía Đông là Cổng Naturalia Kingdom (Vương Quốc Thiên Nhiên). Cứ thoải mái dạo quanh các cửa hiệu và gian hàng nhé!"]},{id:"west_smith_master",name:"Đại Sư Rèn Thạch Hỏa — Borin",role:"Phố Cổ Giao Thương Tây • Xưởng Rèn Stonework & Ignis",color:14248743,accent:3025445,hairColor:"#c9ccd4",eyeColor:"#f97316",pos:{x:-70,z:0},getDialogue:()=>["Phố Tây là nơi thợ đá của Stonework Kingdom hợp tác cùng thợ luyện lửa từ Ignis Caldera rèn ra những thanh Kiếm Đá, Đinh Ba và Búa Chiến tốt nhất thế gian!","Đi tiếp về cuối đại lộ phía Tây là Cổng dẫn thẳng tới Stonework Kingdom và Đỉnh Đá Mẹ (Motherstone Peak)."]},{id:"south_caravan_chief",name:"Thủ Lĩnh Thương Đoàn — Tariq",role:"Khu Dân Cư & Cổng Nam • Terrasand Oasis",color:13009734,accent:889992,hairColor:"#3f2818",eyeColor:"#d97706",pos:{x:0,z:72},getDialogue:()=>["Cổng Nam này là cửa ngõ đón hàng chục đoàn lữ hành mỗi ngày từ Terrasand Oasis (Vương Quốc Thổ) tiến vào Thánh Đô Nguyên Tố!","Quanh các ốc đảo sa mạc quê tôi, người dân chăn nuôi và dệt lụa giao thương tấp nập. Đi thêm vài bước về phía Nam là Cổng Terrasand Oasis với hàng cọ xanh mát."]},{id:"ocean_envoy",name:"Sứ Giả San Hô — Nerina",role:"Khu Bến Nước Đông Bắc • Oceana Kingdom (Hệ Thủy)",color:3718648,accent:1461859,hairColor:"#67e8f9",eyeColor:"#0284c7",pos:{x:24,z:-14},getDialogue:()=>["Muốn đến Oceana Kingdom (Vương Quốc Đại Dương), trước tiên bạn đi qua Cổng Thủy ngay cạnh đây để tới Đảo Cánh Cổng (Gate Isle) nằm giữa đại dương bao la.","Trên đảo có mọc loại Trái Thần Kì — chỉ cần ăn vào là bạn có thể hô hấp, bơi lội và sinh hoạt tự do dưới đáy biển sâu cùng người thủy tộc!"]},{id:"wind_scout",name:"Trinh Sát Phong Vệ — Kael",role:"Hệ Phụ Gió • Băng • Lôi (Phe Thiện)",color:3003583,accent:1265226,hairColor:"#5eead4",eyeColor:"#14b8a6",pos:{x:-24,z:14},getDialogue:()=>["Nhấn giữ Shift để chạy nhanh hoặc nhấn F bật Lướt Nhanh Nguyên Tố để băng qua toàn bộ đô thị rộng lớn và 5 Vương Quốc nhé!","Các chiến binh hệ phụ Băng, Lôi và Gió chúng tôi luôn tuần tra dọc tường thành để bảo vệ Thánh Đô khỏi Bóng Đêm và Ác Mộng."]}],dg={kim:[{id:"kim_elder",name:"Trưởng Lão Đá Cổ — Kaelen",role:"Tộc Đá • Đỉnh Đá Mẹ (Stonework Kingdom)",color:15120460,accent:2893858,hairColor:"#e5e7eb",eyeColor:"#f5b82e",pos:{x:0,z:-48},getDialogue:s=>[`Chào mừng ${s.name} tới Vương Quốc Đá (Stonework Kingdom)! Ngọn núi sừng sững phía trước chính là Đỉnh Đá Mẹ (Motherstone Peak) — nơi Viên Đá Hệ Kim màu vàng hạ xuống từ thời nguyên thủy.`,"Người dân Tộc Đá chúng tôi có thể điều khiển đá tự nhiên để dựng thành lũy, cầu đá và nhà tầng chỉ trong nháy mắt. Nhưng gần đây 🐍 Người – Rắn đang gieo ác mộng quanh các mỏ quặng phía Tây!"]},{id:"kim_architect",name:"Kiến Trúc Sư Thạch Tượng — Orin",role:"Khu Thương Nghiệp & Xây Dựng Stonework",color:13938487,accent:4143668,hairColor:"#cbd5e1",eyeColor:"#eab308",pos:{x:115,z:35},getDialogue:()=>["Đây là Khu Thương Nghiệp Đá & Luyện Kim! Thương nhân từ Thánh Đô Nguyên Tố kéo tới đây mỗi ngày để mua đá cẩm thạch, quặng vàng và Kiếm Đá sắc bén.","Nhờ năng lực khống chế đá của người dân, từng dãy phố đá và tháp chuông ở đây đều bền vững hàng nghìn năm không hề nứt vỡ!"]},{id:"kim_farmer",name:"Nông Dân Cao Nguyên — Balthar",role:"Làng Nông Nghiệp Ruộng Bậc Thang Núi Đá",color:11900235,accent:4865582,hairColor:"#d6d3d1",eyeColor:"#ca8a04",pos:{x:-160,z:120},getDialogue:()=>["Đừng tưởng núi đá hiểm trở thì không trồng trọt được nhé! Tộc Đá chúng tôi đẽo hẳn sườn núi thành hàng trăm thửa ruộng bậc thang lúa mì vàng và dựng cối xay gió bằng đá nguyên khối!","Nhờ vậy lương thực ở Stonework Kingdom luôn dồi dào cho cả thợ mỏ lẫn quân đội canh giữ Đỉnh Đá Mẹ."]},{id:"kim_miner",name:"Đội Trưởng Khai Khoáng — Darek",role:"Khu Khai Thác Quặng Vàng & Tinh Thể Kim",color:16106818,accent:2499101,hairColor:"#9ca3af",eyeColor:"#f59e0b",pos:{x:-135,z:-140},getDialogue:()=>["Khu mỏ này nằm sát mạch năng lượng của Đỉnh Đá Mẹ! Từng khối quặng vàng phát sáng đây sẽ được rèn thành những thanh Hoàng Kim Thạch Đao và Kim Thạch Vương Thần Kiếm."]}],moc:[{id:"moc_priestess",name:"Đại Tư Tế Cây Thế Giới — Sylvara",role:"Tộc Thiên Nhiên • Naturalia Kingdom",color:3066993,accent:1458728,hairColor:"#a67b5b",eyeColor:"#22c55e",pos:{x:0,z:-55},getDialogue:s=>[`Thiên nhiên ban phước lành cho ${s.name}! Ngươi đang đứng ngay dưới tán Cây Siêu Đại Thụ — Cây Thế Giới (The World Tree) của Naturalia Kingdom.`,"Người dân chúng tôi sống hòa hợp tuyệt đối với cỏ cây, thú rừng và dòng sông. Nhưng 🦂 Người – Bọ Cạp đang lén lút rải kịch độc xanh nơi rìa rừng sâu hòng làm héo úa Cây Thế Giới!"]},{id:"moc_farmer",name:"Nông Dân Thảo Nguyên — Liora",role:"Vùng Nông Nghiệp Đồng Bằng & Vườn Dược Liệu",color:4906624,accent:2968102,hairColor:"#8d6e4e",eyeColor:"#16a34a",pos:{x:-165,z:110},getDialogue:()=>["Cánh đồng thảo nguyên rộng mênh mông này là vựa nông nghiệp lớn nhất ngũ quốc! Chúng tôi trồng lúa mạch, hoa chữa lành và thảo dược quý không cần chặt phá rừng.","Mỗi mùa thu hoạch, hàng trăm cối xay gió quay rộn ràng và các đoàn xe chở lương thực đi thẳng qua Cổng về Thánh Đô Nguyên Tố."]},{id:"moc_trader",name:"Thương Nhân Thảo Mộc — Cedric",role:"Chợ Thương Nghiệp Lá Ngọc Naturalia",color:1096065,accent:1980975,hairColor:"#7c5c3e",eyeColor:"#34d399",pos:{x:140,z:45},getDialogue:()=>["Khu thương nghiệp ở đây bán đủ loại mật hoa rừng, trượng gỗ cổ thụ, trà lá ngọc và thuốc giải độc chữa lành. Khách từ Vương Quốc Đá và Sa Mạc cực kỳ mê hàng của Naturalia!"]},{id:"moc_fisher",name:"Ngư Dân Sông Ngọc — Rowan",role:"Làng Chài Ven Suối Rừng Sâu",color:3462041,accent:1394484,hairColor:"#6b4c35",eyeColor:"#10b981",pos:{x:170,z:-135},getDialogue:()=>["Dòng sông chảy từ rễ Cây Thế Giới trong vắt đầy cá ngọc! Làng chài chúng tôi chỉ đánh bắt vừa đủ và thả giống lại để giữ cân bằng tự nhiên."]}],thuy:[{id:"thuy_fruit_keeper",name:"Người Giữ Trái Thần Kì — Coralie",role:"Đảo Cánh Cổng (Gate Isle) • Oceana Kingdom",color:3718648,accent:934246,hairColor:"#67e8f9",eyeColor:"#0ea5e9",pos:{x:0,z:-26},getDialogue:s=>[`Chào mừng ${s.name} đặt chân lên Đảo Cánh Cổng (Gate Isle) giữa đại dương bao la!`,"Ngay cạnh tôi là Cây Trái Thần Kì phát sáng xanh ngọc. Hãy lại gần cây nhấn phím E để ăn Trái Thần Kì — sau đó bạn có thể tự do đi xuống & thở dưới đáy biển để khám phá Hải Đô San Hô khổng lồ của Vương Quốc Đại Dương!"]},{id:"thuy_fisher",name:"Lão Ngư Dân Biển Khơi — Maris",role:"Làng Ngư Nghiệp Bến Thuyền Đảo Cổng",color:959977,accent:1461859,hairColor:"#bae6fd",eyeColor:"#0284c7",pos:{x:75,z:42},getDialogue:()=>["Bến cảng ngư nghiệp này có hàng chục thuyền buồm đánh bắt cá biển sâu và thu hoạch tảo phát sáng! Cá biển Oceana tươi ngọt nức tiếng khắp Thánh Đô Nguyên Tố.","Gần đây sương mù xám lạnh và những bóng 🐈 Linh Miêu của Nữ Nhân – Mèo hay xuất hiện ngoài khơi lúc hoàng hôn, ngư dân chúng tôi lo lắng lắm!"]},{id:"thuy_underwater_lord",name:"Tổng Quản Hải Đô — Thalassa",role:"Thành Phố Dưới Đáy Biển • Oceana Abyssal",color:2726143,accent:730437,hairColor:"#38bdf8",eyeColor:"#7dd3fc",pos:{x:0,z:-230},getDialogue:()=>["Tuyệt vời! Hiệu lực của Trái Thần Kì đã giúp bạn bước xuống tận Hải Đô Dưới Đáy Biển của Vương Quốc Đại Dương!","Xung quanh bạn là các trang trại nuôi ngọc trai khổng lồ, vườn tảo biển, khu chợ thương nghiệp san hô và cung điện thủy tộc — tất cả đều vận hành nhịp nhàng giữa làn nước xanh thẳm!"]},{id:"thuy_pearl_merchant",name:"Thương Nhân Ngọc Trai — Sirena",role:"Chợ Thương Nghiệp Hải Sản & Ngọc Trai",color:8246268,accent:1981023,hairColor:"#a5f3fc",eyeColor:"#38bdf8",pos:{x:-80,z:-200},getDialogue:()=>["Ngọc trai biển sâu và san hô phát sáng ở chợ dưới nước này được chuyển lên Đảo Cánh Cổng rồi đưa thẳng qua Cổng Nguyên Tố vào chợ lớn Thánh Đô!"]}],hoa:[{id:"hoa_commander",name:"Hỏa Soái Ngũ Sơn — Ignatius",role:"Tộc Hỏa • Ngũ Hỏa Sơn (Ignis Caldera)",color:16729907,accent:2821643,hairColor:"#991b1b",eyeColor:"#ff6a1a",pos:{x:0,z:-52},getDialogue:s=>[`Chào mừng chiến binh ${s.name} tới Vương Quốc Hỏa — Ignis Caldera! Trước mắt ngươi là cụm 5 ngọn núi lửa vây quanh 1 ngọn trung tâm phun trào bất diệt.`,"Người dân chúng tôi sinh ra đã có khả năng điều khiển ngọn lửa để rèn đúc, sưởi ấm và bảo vệ vương quốc. Hãy cảnh giác với 🦇 Người – Dơi đang ẩn nấp trên bầu trời đêm vùng núi lửa!"]},{id:"hoa_blacksmith",name:"Đại Thợ Rèn Dung Nham — Vulcan",role:"Khu Thương Nghiệp & Xưởng Rèn Cung Thần",color:16347926,accent:2494990,hairColor:"#b91c1c",eyeColor:"#fb923c",pos:{x:135,z:50},getDialogue:()=>["Chợ thương nghiệp và đại công xưởng lửa này rèn ra những cây Cung Thần, giáp hắc diện thạch và đá nhiệt năng xuất khẩu đi khắp 5 vương quốc!","Chúng tôi dẫn thẳng dòng dung nham vào lò luyện kim để tạo nên hợp kim nhẹ mà cứng gấp mười lần thép thường."]},{id:"hoa_farmer",name:"Nông Dân Đất Đỏ — Pyra",role:"Vùng Nông Nghiệp Đất Bazan Màu Mỡ",color:15357964,accent:3872786,hairColor:"#dc2626",eyeColor:"#f59e0b",pos:{x:-160,z:120},getDialogue:()=>["Tro núi lửa cổ đại biến đất bazan dưới chân Ngũ Hỏa Sơn thành vùng nông nghiệp màu mỡ kỳ diệu! Nho đỏ, ớt lửa và ngũ cốc địa nhiệt ở đây nuôi sống toàn bộ vương quốc."]},{id:"hoa_trader",name:"Thương Gia Than Hồng — Cinder",role:"Bến Xe Thương Đoàn Hỏa Sơn",color:15680580,accent:2034955,hairColor:"#7f1d1d",eyeColor:"#f97316",pos:{x:-120,z:-130},getDialogue:()=>["Mỗi ngày các thương đoàn từ Vương Quốc Thổ và Thánh Đô đều lên đây đổi nước ốc đảo, vải vóc lấy pha lê nhiệt năng và vũ khí rèn lửa!"]}],tho:[{id:"tho_chieftain",name:"Tộc Trưởng Đất Mẹ — Zarif",role:"Tộc Thổ • Đại Ốc Đảo Hoàng Kim (Terrasand Oasis)",color:13009734,accent:889992,hairColor:"#3f2818",eyeColor:"#d97706",pos:{x:0,z:-48},getDialogue:s=>[`Bình an của Đất Mẹ ở cùng ${s.name}! Chào mừng tới Vương Quốc Thổ — Terrasand Oasis.`,"Tuy sống giữa sa mạc bao la nhưng nhờ các ốc đảo trù phú, người dân chúng tôi chăn nuôi đàn gia súc đông đúc, trồng chà là và mở mạng lưới giao thương lớn nhất lục địa. Nhưng 🐺 Nữ Nhân – Yêu Thú đang xua bầy quái thú lửa tập kích các ốc đảo ngoài rìa!"]},{id:"tho_herder",name:"Người Chăn Nuôi Sa Mạc — Farid",role:"Trang Trại Chăn Nuôi & Nông Nghiệp Ốc Đảo",color:14261074,accent:1138265,hairColor:"#452b17",eyeColor:"#b45309",pos:{x:-165,z:95},getDialogue:()=>["Nhìn đàn gia súc béo tốt và những ruộng chà là, lúa mạch xanh rì quanh hồ ốc đảo kìa! Chúng tôi đào kênh dẫn nước ngầm từ hồ ra tưới mát cả vùng nông nghiệp rộng lớn.","Sữa, len và thịt khô của Terrasand Oasis nuôi sống các đoàn thương nhân băng qua sa mạc hàng tháng trời!"]},{id:"tho_bazaar_king",name:"Chủ Chợ Thương Đoàn — Yasmin",role:"Đại Chợ Thương Nghiệp Ốc Đảo Hoàng Kim",color:1357990,accent:6043416,hairColor:"#2e1b0e",eyeColor:"#f59e0b",pos:{x:145,z:55},getDialogue:()=>["Chào mừng đến Đại Chợ Ốc Đảo! Lụa cát vàng, thảm dệt ngọc lam, gốm đất nung, gia vị quý và những cây Búa Chiến Đất Mẹ đều hội tụ tại đây để giao thương thẳng với Thánh Đô Nguyên Tố!"]},{id:"tho_fisher",name:"Người Đánh Cá Hồ Ốc Đảo — Nadir",role:"Bến Hồ Nước Ngọt & Chợ Thủy Sản Sa Mạc",color:3003583,accent:4860946,hairColor:"#3b2414",eyeColor:"#0d9488",pos:{x:140,z:-145},getDialogue:()=>["Hồ ốc đảo sâu tận mạch nước ngầm nên có rất nhiều cá vàng sa mạc quý hiếm! Ngư nghiệp ốc đảo tuy nhỏ nhưng mang lại nguồn thực phẩm tươi quý giá giữa biển cát."]}]};class fg{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.ambienceNodes=[],this.ambienceTimer=null,this.currentMode=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.42,this.master.connect(this.ctx.destination))}toggleMute(){return this.muted=!this.muted,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.42,this.ctx.currentTime,.08),this.muted}stopAmbience(){this.ambienceTimer&&(clearInterval(this.ambienceTimer),this.ambienceTimer=null),this.ambienceNodes.forEach(t=>{var e,n;try{(e=t.stop)==null||e.call(t),(n=t.disconnect)==null||n.call(t)}catch{}}),this.ambienceNodes=[],this.currentMode=null}playTone({freq:t=440,type:e="sine",duration:n=.4,gain:i=.18,attack:r=.02,endFreq:a=null,delay:o=0}){if(!this.ctx||!this.master||this.muted)return;const c=this.ctx.currentTime+o,l=this.ctx.createOscillator(),h=this.ctx.createGain();l.type=e,l.frequency.setValueAtTime(t,c),a&&l.frequency.exponentialRampToValueAtTime(Math.max(20,a),c+n),h.gain.setValueAtTime(1e-4,c),h.gain.linearRampToValueAtTime(i,c+r),h.gain.exponentialRampToValueAtTime(1e-4,c+n),l.connect(h),h.connect(this.master),l.start(c),l.stop(c+n+.05)}playNoiseBurst({duration:t=.35,gain:e=.16,filterFreq:n=800,filterType:i="lowpass",delay:r=0}){if(!this.ctx||!this.master||this.muted)return;const a=this.ctx.currentTime+r,o=Math.floor(this.ctx.sampleRate*t),c=this.ctx.createBuffer(1,o,this.ctx.sampleRate),l=c.getChannelData(0);for(let u=0;u<o;u++)l[u]=(Math.random()*2-1)*Math.exp(-u/(o*.45));const h=this.ctx.createBufferSource();h.buffer=c;const f=this.ctx.createBiquadFilter();f.type=i,f.frequency.setValueAtTime(n,a);const m=this.ctx.createGain();m.gain.setValueAtTime(e,a),m.gain.exponentialRampToValueAtTime(1e-4,a+t),h.connect(f),f.connect(m),m.connect(this.master),h.start(a)}playUIClick(){this.init(),this.playTone({freq:660,endFreq:880,type:"triangle",duration:.11,gain:.11,attack:.008})}playElementSelect(t){this.init();const e={kim:[523.25,659.25,783.99,1046.5],moc:[440,554.37,659.25,880],thuy:[392,493.88,587.33,783.99],hoa:[329.63,440,523.25,659.25],tho:[261.63,329.63,392,523.25]};(e[t]||e.kim).forEach((i,r)=>{this.playTone({freq:i,type:t==="tho"?"triangle":"sine",duration:.65,gain:.09,attack:.03,delay:r*.055})})}playIntroCue(t){this.init(),t==="chaos"?(this.playTone({freq:72,endFreq:48,type:"sawtooth",duration:2.2,gain:.14,attack:.4}),this.playNoiseBurst({duration:1.4,gain:.12,filterFreq:260})):t==="stones"?[523.25,587.33,659.25,783.99,1046.5].forEach((e,n)=>{this.playTone({freq:e,type:"sine",duration:1.4,gain:.11,attack:.06,delay:n*.18})}):t==="clash"?(this.playNoiseBurst({duration:1.2,gain:.28,filterFreq:1400}),this.playTone({freq:140,endFreq:38,type:"triangle",duration:1.6,gain:.25,attack:.02}),this.playTone({freq:880,endFreq:1320,type:"sine",duration:1.1,gain:.12,attack:.05,delay:.12})):t==="scatter"?[440,523.25,659.25,783.99,987.77].forEach((e,n)=>{this.playTone({freq:e,endFreq:e*1.35,type:"triangle",duration:.85,gain:.1,attack:.04,delay:n*.25})}):t==="capital"?[261.63,329.63,392,523.25,659.25].forEach((e,n)=>{this.playTone({freq:e,type:"sine",duration:2.4,gain:.09,attack:.35,delay:n*.09})}):t==="awakening"&&(this.playTone({freq:110,type:"triangle",duration:2,gain:.12,attack:.25}),this.playTone({freq:659.25,type:"sine",duration:1.6,gain:.1,attack:.15,delay:.4}))}playSkillSFX(t,e=1){this.init();const n=e===3?1.5:e===2?1.2:1;t==="kim"?(this.playTone({freq:1200,endFreq:420,type:"sawtooth",duration:.24*n,gain:.12*n,attack:.005}),this.playTone({freq:1760,endFreq:980,type:"triangle",duration:.35*n,gain:.1,attack:.01,delay:.04})):t==="moc"?[523.25,659.25,783.99,1046.5].slice(0,e+1).forEach((i,r)=>{this.playTone({freq:i,type:"sine",duration:.55*n,gain:.1,attack:.03,delay:r*.06})}):t==="thuy"?(this.playNoiseBurst({duration:.5*n,gain:.18,filterFreq:1800,filterType:"bandpass"}),this.playTone({freq:420,endFreq:760,type:"sine",duration:.4*n,gain:.1,attack:.02})):t==="hoa"?(this.playNoiseBurst({duration:.45*n,gain:.22,filterFreq:950,filterType:"lowpass"}),this.playTone({freq:520,endFreq:180,type:"sawtooth",duration:.35*n,gain:.11,attack:.01})):t==="tho"&&(this.playTone({freq:135,endFreq:42,type:"triangle",duration:.5*n,gain:.24,attack:.008}),this.playNoiseBurst({duration:.4*n,gain:.2,filterFreq:380,filterType:"lowpass"}))}startAmbience(t){if(this.init(),!this.ctx||this.currentMode===t)return;this.stopAmbience(),this.currentMode=t;const e={intro:[220,261.63,329.63,392,440,523.25],select:[261.63,293.66,329.63,392,440,523.25,659.25],capital:[293.66,329.63,440,493.88,587.33,659.25,880]},n=e[t]||e.capital;let i=0;const r=()=>{if(!this.ctx||this.muted||this.currentMode!==t)return;const a=n[i%n.length];i+=t==="capital"?2:1,this.playTone({freq:a,type:"sine",duration:t==="capital"?2.8:2.1,gain:t==="capital"?.048:.04,attack:.35}),i%3===0&&this.playTone({freq:a*.5,type:"triangle",duration:3.4,gain:.032,attack:.6})};r(),this.ambienceTimer=setInterval(r,t==="capital"?1900:1550)}}const jt=new fg;function Wn(s="#ffffff",t="#ffe082",e="rgba(255,190,60,0)"){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d"),r=i.createRadialGradient(128,128,2,128,128,126);r.addColorStop(0,s),r.addColorStop(.28,t),r.addColorStop(.65,e),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,256,256);const a=new be(n);return a.colorSpace=ae,a}function pg(){const t=document.createElement("canvas"),e=document.createElement("canvas");t.width=e.width=1024,t.height=e.height=1024;const n=t.getContext("2d"),i=e.getContext("2d"),r=n.createRadialGradient(512,512,40,512,512,520);r.addColorStop(0,"#fbf6eb"),r.addColorStop(.55,"#eee5d4"),r.addColorStop(1,"#ddd0b7"),n.fillStyle=r,n.fillRect(0,0,1024,1024),i.fillStyle="#c8c8c8",i.fillRect(0,0,1024,1024);for(let c=0;c<80;c++){n.strokeStyle=c%3===0?"rgba(170, 152, 122, 0.22)":"rgba(255, 252, 244, 0.35)",n.lineWidth=1+Math.random()*2.5,i.strokeStyle="rgba(145, 145, 145, 0.28)",i.lineWidth=1.5,n.beginPath(),i.beginPath();let l=Math.random()*1024,h=Math.random()*1024;n.moveTo(l,h),i.moveTo(l,h);for(let f=0;f<6;f++)l+=(Math.random()-.5)*140,h+=(Math.random()-.5)*140,n.lineTo(l,h),i.lineTo(l,h);n.stroke(),i.stroke()}[115,210,315,420,488].forEach((c,l)=>{n.strokeStyle=l%2===0?"#d8a63c":"rgba(155, 138, 108, 0.55)",n.lineWidth=l%2===0?6:2.5,n.beginPath(),n.arc(512,512,c,0,Math.PI*2),n.stroke(),i.strokeStyle="#555555",i.lineWidth=4,i.beginPath(),i.arc(512,512,c,0,Math.PI*2),i.stroke()});for(let c=0;c<20;c++){const l=c/20*Math.PI*2;n.strokeStyle=c%2===0?"rgba(216, 166, 60, 0.52)":"rgba(150, 135, 110, 0.36)",n.lineWidth=c%2===0?3.5:2,n.beginPath(),n.moveTo(512+Math.cos(l)*115,512+Math.sin(l)*115),n.lineTo(512+Math.cos(l)*500,512+Math.sin(l)*500),n.stroke(),i.strokeStyle="#686868",i.lineWidth=3,i.beginPath(),i.moveTo(512+Math.cos(l)*115,512+Math.sin(l)*115),i.lineTo(512+Math.cos(l)*500,512+Math.sin(l)*500),i.stroke()}n.strokeStyle="#e3b03b",n.lineWidth=5,n.beginPath();for(let c=0;c<=5;c++){const l=c*2%5/5*Math.PI*2-Math.PI/2,h=512+Math.cos(l)*108,f=512+Math.sin(l)*108;c===0?n.moveTo(h,f):n.lineTo(h,f)}n.stroke();const a=new be(t);a.colorSpace=ae,a.anisotropy=8;const o=new be(e);return o.anisotropy=8,{map:a,bumpMap:o}}function mg(){const s=document.createElement("canvas"),t=document.createElement("canvas");s.width=t.width=512,s.height=t.height=512;const e=s.getContext("2d"),n=t.getContext("2d");e.fillStyle="#f2ebdc",e.fillRect(0,0,512,512),n.fillStyle="#a0a0a0",n.fillRect(0,0,512,512);const i=16,r=512/i;for(let c=0;c<i;c++){const l=c*r,h=e.createLinearGradient(l,0,l+r,0);h.addColorStop(0,"#d8ccb4"),h.addColorStop(.5,"#fbf7ee"),h.addColorStop(1,"#d8ccb4"),e.fillStyle=h,e.fillRect(l,0,r,512);const f=n.createLinearGradient(l,0,l+r,0);f.addColorStop(0,"#555"),f.addColorStop(.5,"#efefef"),f.addColorStop(1,"#555"),n.fillStyle=f,n.fillRect(l,0,r,512)}e.fillStyle="#d9a438",e.fillRect(0,24,512,16),e.fillRect(0,470,512,16);const a=new be(s);a.colorSpace=ae;const o=new be(t);return{map:a,bumpMap:o}}function gg(){const s=document.createElement("canvas");s.width=512,s.height=1024;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,512,0);e.addColorStop(0,"#590d16"),e.addColorStop(.12,"#8b1623"),e.addColorStop(.5,"#a61c2c"),e.addColorStop(.88,"#8b1623"),e.addColorStop(1,"#590d16"),t.fillStyle=e,t.fillRect(0,0,512,1024);for(let i=0;i<6e3;i++)t.fillStyle=Math.random()>.5?"rgba(255,215,170,0.035)":"rgba(0,0,0,0.06)",t.fillRect(Math.random()*512,Math.random()*1024,3,2);t.fillStyle="#e8b948",t.fillRect(28,0,18,1024),t.fillRect(466,0,18,1024),t.fillStyle="#fff0b3",t.fillRect(54,0,5,1024),t.fillRect(453,0,5,1024),t.strokeStyle="#f3c654",t.lineWidth=5;for(let i=128;i<1024;i+=256){t.beginPath(),t.arc(256,i,64,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(256,i,42,0,Math.PI*2),t.stroke();for(let r=0;r<8;r++){const a=r/8*Math.PI*2;t.beginPath(),t.moveTo(256+Math.cos(a)*44,i+Math.sin(a)*44),t.lineTo(256+Math.cos(a)*76,i+Math.sin(a)*76),t.stroke()}}const n=new be(s);return n.wrapS=n.wrapT=Mn,n.repeat.set(1,3.5),n.colorSpace=ae,n}function vg(){const s=document.createElement("canvas");s.width=512,s.height=768;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,768);e.addColorStop(0,"#fff7cc"),e.addColorStop(.28,"#f5c542"),e.addColorStop(.55,"#3b82f6"),e.addColorStop(.82,"#1e3a8a"),e.addColorStop(1,"#1e1b4b"),t.fillStyle=e,t.fillRect(0,0,512,768);const n=t.createRadialGradient(256,210,12,256,210,160);n.addColorStop(0,"#ffffff"),n.addColorStop(.45,"#fde047"),n.addColorStop(1,"rgba(245, 197, 66, 0)"),t.fillStyle=n,t.beginPath(),t.arc(256,210,160,0,Math.PI*2),t.fill(),["#f5c542","#2ecc71","#2998ff","#ff4733","#c68346"].forEach((a,o)=>{const c=o/5*Math.PI*2-Math.PI/2,l=256+Math.cos(c)*115,h=480+Math.sin(c)*115;t.fillStyle=a,t.beginPath(),t.arc(l,h,42,0,Math.PI*2),t.fill(),t.strokeStyle="#1f1912",t.lineWidth=8,t.stroke()}),t.strokeStyle="#231b12",t.lineWidth=10;for(let a=64;a<512;a+=128)t.beginPath(),t.moveTo(a,0),t.lineTo(a,768),t.stroke();for(let a=128;a<768;a+=128)t.beginPath(),t.moveTo(0,a),t.lineTo(512,a),t.stroke();t.strokeRect(10,10,492,748);const r=new be(s);return r.colorSpace=ae,r}function xg(){const s=document.createElement("canvas"),t=document.createElement("canvas");s.width=t.width=512,s.height=t.height=512;const e=s.getContext("2d"),n=t.getContext("2d");e.fillStyle="#4f3523",e.fillRect(0,0,512,512),n.fillStyle="#777",n.fillRect(0,0,512,512);for(let a=0;a<420;a++){const o=Math.random()*512,c=Math.random()*512,l=35+Math.random()*110,h=3+Math.random()*8;e.fillStyle=Math.random()>.5?"#3b2517":"#6b4931",e.fillRect(o,c,h,l),n.fillStyle=Math.random()>.5?"#2a2a2a":"#d6d6d6",n.fillRect(o,c,h,l)}const i=new be(s);i.wrapS=i.wrapT=Mn,i.repeat.set(2,4),i.colorSpace=ae;const r=new be(t);return r.wrapS=r.wrapT=Mn,r.repeat.set(2,4),{map:i,bumpMap:r}}function Xn(s="green"){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.clearRect(0,0,512,512);const n={green:["#24592c","#337a3a","#489e47","#6cc255","#9ee06e"],golden:["#b56e1c","#d98f24","#f2b838","#ffd966","#fff0a8"],blossom:["#c95b84","#e37ba2","#f7a6c4","#ffd0e2","#fff0f6"]},i=n[s]||n.green;for(let a=0;a<88;a++){const o=Math.random()*Math.PI*2,c=Math.pow(Math.random(),.72)*165,l=256+Math.cos(o)*c,h=256+Math.sin(o)*c,f=o+(Math.random()-.5)*1.1,m=34+Math.random()*34,u=16+Math.random()*14,v=Math.max(0,Math.min(4,Math.floor((256-h)*.009+2.1+Math.random()*1.3)));e.save(),e.translate(l,h),e.rotate(f),e.fillStyle=i[v],e.beginPath(),e.moveTo(-m*.5,0),e.quadraticCurveTo(0,-u,m*.5,0),e.quadraticCurveTo(0,u,-m*.5,0),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,220,0.22)",e.lineWidth=1.5,e.beginPath(),e.moveTo(-m*.4,0),e.lineTo(m*.35,0),e.stroke(),e.restore()}const r=new be(t);return r.colorSpace=ae,r}function _g(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,512,512);e.addColorStop(0,"#4f8c42"),e.addColorStop(.5,"#5da34c"),e.addColorStop(1,"#447a39"),t.fillStyle=e,t.fillRect(0,0,512,512);for(let i=0;i<6500;i++){const r=Math.random()*512,a=Math.random()*512;t.fillStyle=i%3===0?"rgba(135, 200, 92, 0.45)":i%3===1?"rgba(52, 95, 42, 0.4)":"rgba(225, 240, 145, 0.16)",t.fillRect(r,a,2,7+Math.random()*4)}const n=new be(s);return n.wrapS=n.wrapT=Mn,n.repeat.set(22,22),n.colorSpace=ae,n}function Mg(){const t=document.createElement("canvas"),e=document.createElement("canvas");t.width=e.width=512,t.height=e.height=512;const n=t.getContext("2d"),i=e.getContext("2d");n.fillStyle="#9a8e7a",n.fillRect(0,0,512,512),i.fillStyle="#404040",i.fillRect(0,0,512,512);const r=16,a=12,o=512/r,c=512/a;for(let f=0;f<r;f++){const m=f%2*(c*.5);for(let u=-1;u<=a;u++){const v=u*c+m+2,g=f*o+2,p=192+(f*37+u*53)%36-18;n.fillStyle=`rgb(${p+12}, ${p+4}, ${p-12})`,n.fillRect(v,g,c-4,o-4),i.fillStyle=`rgb(${180+(f*19+u*29)%45}, ${180+(f*19+u*29)%45}, ${180+(f*19+u*29)%45})`,i.fillRect(v+1,g+1,c-6,o-6)}}const l=new be(t);l.wrapS=l.wrapT=Mn,l.repeat.set(18,18),l.colorSpace=ae,l.anisotropy=8;const h=new be(e);return h.wrapS=h.wrapT=Mn,h.repeat.set(18,18),{map:l,bumpMap:h}}function hs(s="#e6dcc8",t="#593e28",e="#ffd984"){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,512,340),i.fillStyle="#bfb4a0",i.fillRect(0,340,512,172),i.strokeStyle="rgba(90, 82, 70, 0.45)",i.lineWidth=3;for(let c=368;c<512;c+=36)i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.stroke();i.fillStyle=t,i.fillRect(0,0,512,18),i.fillRect(0,168,512,16),i.fillRect(0,332,512,18),[0,165,335,494].forEach(c=>i.fillRect(c,0,18,340)),i.strokeStyle=t,i.lineWidth=10,i.beginPath(),i.moveTo(18,18),i.lineTo(165,168),i.moveTo(494,18),i.lineTo(353,168),i.stroke();const r=[86,256,424];[68,224].forEach(c=>{r.forEach(l=>{i.fillStyle=t,i.fillRect(l-34,c-6,68,86);const h=i.createLinearGradient(l,c,l,c+74);h.addColorStop(0,"#6a87a8"),h.addColorStop(.55,e),h.addColorStop(1,"#f0a848"),i.fillStyle=h,i.fillRect(l-26,c+2,52,70),i.fillStyle=t,i.fillRect(l-2,c+2,4,70),i.fillRect(l-26,c+35,52,4),i.fillStyle="#d4c8b2",i.fillRect(l-38,c+76,76,8)})}),i.fillStyle=t,i.fillRect(216,392,80,120),i.fillStyle="#422c1b",i.fillRect(224,400,64,112),i.fillStyle="#e6b84c",i.beginPath(),i.arc(274,460,5,0,Math.PI*2),i.fill(),[92,420].forEach(c=>{i.fillStyle=t,i.fillRect(c-44,396,88,72),i.fillStyle=e,i.fillRect(c-36,404,72,56),i.fillStyle=t,i.fillRect(c-2,404,4,56)});const o=new be(n);return o.colorSpace=ae,o}function us(s="#9e4738",t="#733024"){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle=s,n.fillRect(0,0,256,256);for(let r=0;r<256;r+=22){n.fillStyle=t,n.fillRect(0,r,256,4);for(let a=r%44===0?0:12;a<256;a+=24)n.strokeStyle="rgba(0,0,0,0.22)",n.lineWidth=2,n.beginPath(),n.arc(a+12,r+10,11,0,Math.PI),n.stroke()}const i=new be(e);return i.wrapS=i.wrapT=Mn,i.repeat.set(3,2),i.colorSpace=ae,i}function yg({skinTone:s="#fde4cf",eyeColor:t="#f5b82e",hairColor:e="#e4e8f0"}){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,512,512),[196,316].forEach(a=>{const o=i.createRadialGradient(a,294,4,a,294,32);o.addColorStop(0,"rgba(255, 130, 125, 0.34)"),o.addColorStop(1,"rgba(255, 130, 125, 0)"),i.fillStyle=o,i.beginPath(),i.arc(a,294,32,0,Math.PI*2),i.fill()}),[212,300].forEach((a,o)=>{const c=o===0?-1:1;i.fillStyle="#ffffff",i.beginPath(),i.ellipse(a,260,22,19,0,0,Math.PI*2),i.fill();const l=i.createLinearGradient(a,244,a,276);l.addColorStop(0,"#141422"),l.addColorStop(.45,t),l.addColorStop(1,"#fff3cc"),i.fillStyle=l,i.beginPath(),i.ellipse(a,262,14,16,0,0,Math.PI*2),i.fill(),i.fillStyle="#0e0e18",i.beginPath(),i.ellipse(a,261,6,7.5,0,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(a-5,253,4.5,0,Math.PI*2),i.fill(),i.beginPath(),i.arc(a+5,268,2.3,0,Math.PI*2),i.fill(),i.strokeStyle="#1b161a",i.lineWidth=5.5,i.lineCap="round",i.beginPath(),i.moveTo(a-24,255),i.quadraticCurveTo(a,236,a+24,256),i.stroke(),i.strokeStyle=e==="#e4e8f0"?"#7a7e8a":e,i.lineWidth=3.5,i.beginPath(),i.moveTo(a-18,231-c*2),i.quadraticCurveTo(a,225,a+18,231+c*2),i.stroke()}),i.fillStyle="rgba(175, 115, 85, 0.35)",i.beginPath(),i.moveTo(256,278),i.lineTo(252,294),i.lineTo(258,294),i.closePath(),i.fill(),i.strokeStyle="#9c5248",i.lineWidth=3,i.lineCap="round",i.beginPath(),i.moveTo(242,316),i.quadraticCurveTo(256,323,270,316),i.stroke();const r=new be(n);return r.colorSpace=ae,r}function uh(){return new Promise(s=>{const t=new Image;t.crossOrigin="anonymous",t.onload=()=>{const e=[],n=t.width/5,i=Math.floor(t.height*.74),r=Math.floor(t.height*.08);for(let a=0;a<5;a++){const o=document.createElement("canvas"),c=384;o.width=c,o.height=c;const l=o.getContext("2d"),h=Math.floor(a*n+n*.06),f=Math.floor(n*.88);l.drawImage(t,h,r,f,i,32,16,c-64,c-32);const m=l.getImageData(0,0,c,c),u=m.data;for(let g=0;g<u.length;g+=4){const p=u[g],d=u[g+1],M=u[g+2],x=Math.max(p,d,M),_=Math.min(p,d,M),R=x-_,P=.299*p+.587*d+.114*M,L=Math.max(P-40,R*1.45-16),D=Math.max(0,Math.min(1,L/38)),b=g/4%c,S=Math.floor(g/4/c),C=(b-c/2)/(c*.48),K=(S-c/2)/(c*.48),$=Math.max(0,Math.min(1,(1-Math.hypot(C,K))*3.8));u[g+3]=Math.round(D*$*255)}l.putImageData(m,0,0);const v=new be(o);v.colorSpace=ae,e.push(v)}s(e)},t.onerror=()=>s([]),t.src="./assets/stones/bo_5_vien_da_ngu_hanh.jpg"})}function dh(){const s=new Ut,t=[],e=[],n=mg(),i=gg(),r=vg(),a=Wn("#ffffff","#ffe082","rgba(245,197,66,0)"),o=new ot({color:14603458,roughness:.44,metalness:.06}),c=new ot({color:13221028,roughness:.56,metalness:.05}),l=new ot({map:n.map,bumpMap:n.bumpMap,bumpScale:.18,color:14866888,roughness:.46,metalness:.08}),h=new ot({color:14395444,roughness:.28,metalness:.9}),f=new ot({color:16770204,emissive:14261030,emissiveIntensity:.65,roughness:.24,metalness:.55}),m=new ot({color:8524832,roughness:.86,metalness:.04}),u=new I(new Bt(14.2,15.6,2.8,24),o);u.position.y=1.4,u.receiveShadow=!0,u.castShadow=!0,s.add(u);const v=new I(new Jt(14.28,.22,12,64),h);v.rotation.x=Math.PI/2,v.position.y=2.82,s.add(v);for(let Tt=0;Tt<9;Tt++){const Z=10.6+(8-Tt)*.45,rt=new I(new Yt(Z,.32,1.05),o);rt.position.set(0,.16+Tt*.31,18.2-Tt*.82),rt.receiveShadow=!0,rt.castShadow=!0,s.add(rt)}const g=new I(new ye(4.4,8.6),new ot({map:i,roughness:.85}));g.rotation.x=-Math.PI/2+.36,g.position.set(0,1.56,14.8),g.receiveShadow=!0,s.add(g);const p=new I(new ye(4.4,15.5),new ot({map:i,roughness:.85}));p.rotation.x=-Math.PI/2,p.position.set(0,2.84,3.3),p.receiveShadow=!0,s.add(p),[-5.6,5.6].forEach(Tt=>{const Z=new I(new Yt(.7,1.4,8.2),o);Z.position.set(Tt,1.8,14.6),Z.rotation.x=.36,Z.castShadow=!0,s.add(Z),[18.8,10.6].forEach((rt,ut)=>{const lt=ut===0?1.2:3.8,B=new I(new Bt(.55,.72,2.1,8),c);B.position.set(Tt,lt,rt),B.castShadow=!0,s.add(B);const tt=new I(new Bt(.85,.45,.55,10),h);tt.position.set(Tt,lt+1.25,rt),s.add(tt);const nt=new I(new xe(.45,1),f);nt.scale.set(.8,1.5,.8),nt.position.set(Tt,lt+1.85,rt),s.add(nt),e.push(nt)})});const d=10,M=11.4;for(let Tt=0;Tt<d;Tt++){const Z=Tt/d*Math.PI*2+Math.PI/10,rt=Math.sin(Z)*M,ut=Math.cos(Z)*M,lt=new I(new Yt(1.7,1,1.7),c);lt.position.set(rt,3.3,ut),lt.rotation.y=Z,lt.castShadow=!0,s.add(lt);const B=new I(new Bt(.58,.7,11.2,16),l);B.position.set(rt,9.4,ut),B.castShadow=!0,s.add(B);const tt=new I(new Bt(1.12,.62,.95,12),h);tt.position.set(rt,15.3,ut),s.add(tt);const nt=(Tt+1)/d*Math.PI*2+Math.PI/10,vt=(Z+nt)/2,j=Math.cos(vt)*M,z=Math.sin(vt)*M,y=new I(new Jt(3.45,.24,10,24,Math.PI),h);if(y.position.set(z,15.2,j),y.rotation.y=vt,s.add(y),j<-2.5){const it=new I(new Yt(5.2,9.4,.45),o);it.position.set(z*1.04,8.6,j*1.04),it.rotation.y=vt,s.add(it);const H=new I(new ye(4.3,8.3),new ot({map:r,emissiveMap:r,emissive:new Ft(16770208),emissiveIntensity:.36,roughness:.22,side:Qt}));H.position.set(z*1.01,8.6,j*1.01),H.rotation.y=vt,s.add(H)}}const x=new I(new Bt(12.6,12.2,1.5,32),o);x.position.y=16.4,x.castShadow=!0,s.add(x);const _=new I(new Jt(12.65,.24,10,64),h);_.rotation.x=Math.PI/2,_.position.y=17.15,s.add(_);const R=new I(new De(11.6,36,20,0,Math.PI*2,0,Math.PI*.48),new ot({color:14472130,roughness:.42,metalness:.08}));R.position.y=17,R.castShadow=!0,s.add(R);for(let Tt=0;Tt<12;Tt++){const Z=new I(new Jt(11.68,.14,8,24,Math.PI*.48),h);Z.position.y=17,Z.rotation.y=Tt/12*Math.PI*2,s.add(Z)}const P=new I(new Bt(1.6,2.6,2.2,12),h);P.position.y=28.8,s.add(P);const L=new I(new Xt(1.05,6.2,8),h);L.position.y=32.8,s.add(L);const D=new Ut;D.position.set(0,2.82,-4.6);for(let Tt=0;Tt<3;Tt++){const Z=new I(new Bt(4.2-Tt*.72,4.5-Tt*.72,.34,8),Tt===2?h:o);Z.position.y=.17+Tt*.34,Z.receiveShadow=!0,Z.castShadow=!0,D.add(Z)}const b=new I(new Yt(2.5,.95,2),h);b.position.set(0,1.5,0),b.castShadow=!0,D.add(b);const S=new I(new Yt(2.05,.38,1.65),m);S.position.set(0,2.05,.08),D.add(S),[-1.25,1.25].forEach(Tt=>{const Z=new I(new Yt(.38,1.15,1.95),h);Z.position.set(Tt,2.22,.02),Z.castShadow=!0,D.add(Z);const rt=new I(new De(.24,14,14),f);rt.position.set(Tt,2.86,.85),D.add(rt)});const C=new I(new Yt(2.4,4.6,.42),h);C.position.set(0,4.1,-.82),C.castShadow=!0,D.add(C);const K=new I(new Yt(1.75,3.85,.46),m);K.position.set(0,4.1,-.8),D.add(K);const $=new I(new Xt(.92,1.8,4),h);$.rotation.y=Math.PI/4,$.position.set(0,7.15,-.82),D.add($),[-1,1].forEach(Tt=>{for(let Z=0;Z<3;Z++){const rt=3.8-Z*.62,ut=new I(new Xt(.42-Z*.05,rt,4),h);ut.scale.set(.35,1,1.25),ut.position.set(Tt*(1.55+Z*.55),5.6-Z*.72,-1.08),ut.rotation.z=-Tt*(.72+Z*.28),ut.castShadow=!0,D.add(ut)}});const Q=new I(new Jt(2.85,.11,12,48),f);Q.position.set(0,5.2,-1.25),D.add(Q),t.push(Q);const U=new Me(new ve({map:a,transparent:!0,blending:he,opacity:.2,depthWrite:!1}));U.scale.set(5.4,5.4,1),U.position.set(0,5.2,-1.3),D.add(U),s.add(D);const O=34.5,V=new I(new Jt(9.8,.34,14,72),h);V.position.y=O,s.add(V);const k=new I(new Jt(6.8,.24,12,56),f);k.position.y=O,s.add(k);const ht=new I(new xe(2.1,2),f);ht.position.y=O,s.add(ht);const ft=new Me(new ve({map:a,transparent:!0,blending:he,opacity:.24,depthWrite:!1}));ft.scale.set(10.5,10.5,1),ft.position.y=O,s.add(ft),t.push(V,k,ht);const yt=new le({color:16770208,transparent:!0,opacity:.032,blending:he,depthWrite:!1,side:Qt}),St=new I(new Xt(7.2,24,24,1,!0),yt);return St.position.set(0,14.5,-2.5),St.rotation.x=.16,s.add(St),{palace:s,sunRings:t,braziers:e}}const nl=[{id:"kim",pos:new A(0,1.8,-11.5),label:"Vương Quốc Đá",en:"Stonework Kingdom",sub:"Đỉnh Đá Mẹ • Đá Kim Vàng"},{id:"moc",pos:new A(12.2,1.5,-2.5),label:"Vương Quốc Thiên Nhiên",en:"Naturalia Kingdom",sub:"Cây Thế Giới • Đá Mộc Xanh Lá"},{id:"thuy",pos:new A(-12.8,1.1,-3.2),label:"Vương Quốc Đại Dương",en:"Oceana Kingdom",sub:"Đảo Cánh Cổng & Biển Sâu • Đá Thủy Xanh Dương"},{id:"hoa",pos:new A(7.6,1.6,10.2),label:"Vương Quốc Hỏa",en:"Ignis Caldera",sub:"Ngũ Hỏa Sơn • Đá Hỏa Đỏ"},{id:"tho",pos:new A(-8.2,1.4,9.6),label:"Vương Quốc Thổ",en:"Terrasand Oasis",sub:"Sa Mạc Ốc Đảo • Đá Thổ Nâu"}];function wg(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");t.clearRect(0,0,128,128);const e=t.createLinearGradient(16,64,112,64);e.addColorStop(0,"#1e7a3c"),e.addColorStop(.55,"#4ade80"),e.addColorStop(1,"#bbf7d0"),t.fillStyle=e,t.beginPath(),t.moveTo(14,64),t.quadraticCurveTo(64,14,114,64),t.quadraticCurveTo(64,114,14,64),t.closePath(),t.fill(),t.strokeStyle="rgba(255,255,230,0.65)",t.lineWidth=3,t.beginPath(),t.moveTo(18,64),t.lineTo(106,64),t.stroke();const n=new be(s);return n.colorSpace=ae,n}function Sg(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");t.clearRect(0,0,128,128);const e=t.createRadialGradient(54,48,4,64,64,52);e.addColorStop(0,"rgba(255, 255, 255, 0.96)"),e.addColorStop(.35,"rgba(125, 211, 252, 0.85)"),e.addColorStop(.72,"rgba(14, 116, 204, 0.55)"),e.addColorStop(1,"rgba(14, 116, 204, 0)"),t.fillStyle=e,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.fill();const n=new be(s);return n.colorSpace=ae,n}function ha(s="rgba(255,140,40,0.85)",t="rgba(180,25,10,0)"){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.clearRect(0,0,256,256);for(let r=0;r<14;r++){const a=r/14*Math.PI*2,o=128+Math.cos(a)*(18+r%3*16),c=128+Math.sin(a)*(18+r%4*14),l=55+r%3*20,h=n.createRadialGradient(o,c,6,o,c,l);h.addColorStop(0,s),h.addColorStop(1,t),n.fillStyle=h,n.beginPath(),n.arc(o,c,l,0,Math.PI*2),n.fill()}const i=new be(e);return i.colorSpace=ae,i}function bg(s,t){return new Ce({uniforms:{uTime:{value:0},uColor:{value:new Ft(t)},uIntensity:{value:1},uMode:{value:s}},vertexShader:`
      uniform float uTime;
      uniform int uMode;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        // Organic wave / flame / wind undulation along beam length (z in 0..1)!
        float taper = sin(uv.y * 3.14159);
        if (uMode == 2) {
          // Surging ocean wave ripple
          pos.x += sin(uv.y * 18.0 - uTime * 11.0) * 0.22 * taper;
          pos.y += cos(uv.y * 14.0 - uTime * 9.0) * 0.16 * taper;
        } else if (uMode == 3) {
          // Flickering roaring fire tongue
          pos.x += sin(uv.y * 24.0 - uTime * 16.0) * 0.18 * taper;
          pos.y += sin(uv.y * 19.0 - uTime * 13.0 + 1.4) * 0.18 * taper;
        } else if (uMode == 1) {
          // Flowing vine/nature ribbon sway
          pos.x += sin(uv.y * 10.0 - uTime * 6.5) * 0.14 * taper;
        }
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform int uMode;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.1;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        float radial = 1.0 - abs(vUv.x - 0.5) * 2.0;
        float endFade = smoothstep(0.0, 0.07, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
        vec3 col = uColor;
        float alpha = 0.0;

        if (uMode == 0) {
          // KIM: Razor-sharp metallic light slashes & crystalline streaks
          float streak = pow(noise(vec2(vUv.x * 26.0, vUv.y * 14.0 - uTime * 18.0)), 1.7);
          float edge = pow(max(0.0, radial), 1.3);
          col = mix(vec3(0.85, 0.62, 0.12), vec3(1.0, 0.98, 0.85), streak * 0.85 + pow(edge, 2.0) * 0.6);
          alpha = edge * (0.45 + 0.8 * streak);
        } else if (uMode == 1) {
          // MOC: Flowing emerald wind ribbons + glowing botanical veins
          float vein = smoothstep(0.42, 0.78, fbm(vec2(vUv.x * 7.0 + sin(vUv.y * 8.0 - uTime * 5.0), vUv.y * 9.0 - uTime * 7.0)));
          col = mix(vec3(0.08, 0.58, 0.28), vec3(0.75, 1.0, 0.78), vein);
          alpha = pow(max(0.0, radial), 1.4) * (0.35 + 0.85 * vein);
        } else if (uMode == 2) {
          // THUY: Surging ocean-wave caustic torrent with white sea-foam crests!
          float wave = fbm(vec2(vUv.x * 9.0, vUv.y * 15.0 - uTime * 11.0));
          float foam = smoothstep(0.62, 0.82, wave);
          col = mix(vec3(0.05, 0.42, 0.88), vec3(0.45, 0.88, 1.0), wave);
          col = mix(col, vec3(0.96, 0.99, 1.0), foam * 0.9);
          alpha = pow(max(0.0, radial), 1.15) * (0.45 + 0.75 * wave + foam * 0.35);
        } else if (uMode == 3) {
          // HOA: Roaring turbulent solar fire & molten magma flames!
          float fire = fbm(vec2(vUv.x * 10.0, vUv.y * 16.0 - uTime * 14.0));
          float core = pow(max(0.0, radial), 1.5) * fire;
          col = mix(vec3(0.78, 0.12, 0.04), vec3(1.0, 0.52, 0.08), smoothstep(0.25, 0.65, fire));
          col = mix(col, vec3(1.0, 0.96, 0.72), smoothstep(0.62, 0.88, core * 1.6));
          alpha = smoothstep(0.18, 0.75, pow(max(0.0, radial), 1.1) * (0.55 + fire));
        } else {
          // THO: Swirling amber-brown desert sandstorm & glowing tectonic veins!
          float sand = fbm(vec2(vUv.x * 12.0 + uTime * 2.0, vUv.y * 14.0 - uTime * 10.0));
          float crack = smoothstep(0.68, 0.86, sand);
          col = mix(vec3(0.45, 0.26, 0.12), vec3(0.84, 0.56, 0.28), sand);
          col = mix(col, vec3(1.0, 0.84, 0.48), crack * 0.75);
          alpha = pow(max(0.0, radial), 1.2) * (0.48 + 0.65 * sand);
        }

        gl_FragColor = vec4(col * (1.25 * uIntensity), clamp(alpha * endFade * uIntensity, 0.0, 0.95));
      }
    `,transparent:!0,blending:he,depthWrite:!1,side:Qt})}function Tg(){return new Ce({uniforms:{uTime:{value:0},uPower:{value:1},uShatter:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uPower;
      uniform float uShatter;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p *= 2.05;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float ang = atan(p.y, p.x);

        // Twisted swirling dark abyssal smoke clouds
        vec2 swirlUv = vec2(ang * 2.2 + r * 4.5 - uTime * 1.4, r * 3.5 - uTime * 0.9);
        float smoke = fbm(swirlUv);
        float smoke2 = fbm(swirlUv * 1.9 + vec2(uTime * 0.7, -uTime * 0.5));

        // Pitch-black abyssal maw at center with ragged smoky crimson-violet edges
        float coreMask = smoothstep(0.24, 0.42, r + smoke * 0.14);
        float rimGlow = smoothstep(0.18, 0.46, r) * smoothstep(0.95, 0.34, r);
        float lightning = pow(smoothstep(0.62, 0.85, smoke2), 3.0);

        vec3 voidBlack = vec3(0.02, 0.008, 0.035);
        vec3 darkPurple = vec3(0.28, 0.05, 0.46);
        vec3 bloodCrimson = vec3(0.68, 0.07, 0.18);
        vec3 crackGold = vec3(1.0, 0.92, 0.72);

        vec3 col = mix(voidBlack, mix(darkPurple, bloodCrimson, smoke2), rimGlow * smoke * 1.45);
        col += vec3(0.85, 0.25, 1.0) * lightning * rimGlow * 1.3;
        // Golden purifying fractures splitting Darkness during Act 3 clash!
        float fractures = smoothstep(0.56, 0.72, smoke2) * uShatter;
        col = mix(col, crackGold * 1.6, fractures * smoothstep(0.85, 0.1, r));

        float outerFade = smoothstep(1.0, 0.32, r + (smoke - 0.5) * 0.32);
        float alpha = outerFade * (0.94 - coreMask * 0.12) * uPower;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.98));
      }
    `,transparent:!0,depthWrite:!1,side:Qt})}function Eg(){return new Ce({uniforms:{uTime:{value:0},uDarkness:{value:1},uGolden:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uDarkness;
      uniform float uGolden;
      varying vec3 vDir;

      float hash(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }
      float noise(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
              mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
              mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z
        );
      }
      float fbm(vec3 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = p * 2.06 + vec3(0.3, -0.2, 0.15);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 p = vDir * 3.6 + vec3(uTime * 0.055, -uTime * 0.035, uTime * 0.045);
        float n = fbm(p);
        float n2 = fbm(p * 2.2 - vec3(uTime * 0.1));

        vec3 voidCol = vec3(0.012, 0.008, 0.028);
        vec3 abyssCol = mix(vec3(0.28, 0.03, 0.14), vec3(0.18, 0.04, 0.34), n2);
        vec3 cosmosCol = mix(vec3(0.03, 0.06, 0.16), vec3(0.10, 0.15, 0.30), n);
        vec3 dawnCol = mix(vec3(0.16, 0.34, 0.62), vec3(0.86, 0.72, 0.46), clamp(vDir.y * -0.5 + 0.62, 0.0, 1.0));

        vec3 darkNebula = mix(voidCol, abyssCol, smoothstep(0.36, 0.80, n) * uDarkness);
        vec3 base = mix(cosmosCol, darkNebula, uDarkness);
        base = mix(base, dawnCol, uGolden);

        float star = pow(hash(floor(vDir * 240.0)), 22.0) * (1.0 - uGolden * 0.72);
        base += vec3(1.0, 0.95, 0.86) * star * 1.4;

        gl_FragColor = vec4(base, 1.0);
      }
    `,side:ke,depthWrite:!1})}class Cg{constructor(t){this.onComplete=t,this.canvas=document.getElementById("intro-canvas"),this.badgeEl=document.getElementById("intro-chapter-badge"),this.titleEl=document.getElementById("intro-act-title"),this.subEl=document.getElementById("intro-subtitle"),this.fillEl=document.getElementById("intro-timeline-fill"),this.dotsEl=document.getElementById("intro-act-dots"),this.trackEl=document.getElementById("intro-timeline-track"),this.stonesOverlay=document.getElementById("intro-stones-overlay"),this.villainsOverlay=document.getElementById("intro-villains-overlay"),this.realmCardsEl=document.getElementById("intro-realm-cards"),this.btnPause=document.getElementById("btn-intro-pause"),this.btnMute=document.getElementById("btn-intro-mute"),this.btnSkip=document.getElementById("btn-intro-skip"),this.totalDuration=ni.reduce((n,i)=>n+i.duration,0),this.actStarts=[];let e=0;for(const n of ni)this.actStarts.push(e),e+=n.duration;this.elapsed=0,this.currentActIdx=-1,this.running=!1,this.paused=!1,this.rafId=null,this.lastTime=0,this.stoneGroups=[],this.elementalStreams=[],this.darkSmokeLayers=[],this.darkLightningBolts=[],this.worldComets=[],this.palaceRings=[],this.starParticles=null,this.shockwaveSphere=null,this._initWebGL(),this._build3DCinemaStages(),this._buildTimeline(),this._bindEvents(),uh().then(n=>{n.length&&this.stoneGroups.forEach((i,r)=>{i.userData.sprite&&n[r]&&(i.userData.sprite.material.map=n[r],i.userData.sprite.material.needsUpdate=!0)})})}_initWebGL(){this.scene=new So,this.camera=new Ze(50,window.innerWidth/window.innerHeight,.1,400),this.renderer=new rh({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.toneMapping=_r,this.renderer.toneMappingExposure=.88;const t=new xr(this.renderer);this.scene.environment=t.fromScene(new hh,.04).texture,this.scene.environmentIntensity=.34,t.dispose(),this.composer=new oh(this.renderer),this.composer.addPass(new ch(this.scene,this.camera)),this.bloomPass=new di(new Mt(window.innerWidth,window.innerHeight),.34,.38,.96),this.composer.addPass(this.bloomPass),this.composer.addPass(new lh),this.scene.add(new Zl(12114175,2497075,.58)),this.keyLight=new Jl(16773324,1.45),this.keyLight.position.set(22,36,20),this.scene.add(this.keyLight),this.skyMat=Eg(),this.scene.add(new I(new De(190,32,24),this.skyMat))}_build3DCinemaStages(){const t=Wn("#ffffff","#ffe8a3","rgba(0,0,0,0)"),e=wg(),n=Xn("green"),i=Sg(),r=ha("rgba(255,135,35,0.85)","rgba(180,25,10,0)"),a=ha("rgba(198,131,70,0.75)","rgba(92,55,22,0)"),o=ha("rgba(46,12,68,0.72)","rgba(5,2,10,0)");this.darkGroup=new Ut,this.abyssVortexMat=Tg(),this.abyssVortexMesh=new I(new ye(16,16),this.abyssVortexMat),this.darkGroup.add(this.abyssVortexMesh);for(let U=0;U<10;U++){const O=new Me(new ve({map:o,transparent:!0,opacity:.65,depthWrite:!1})),V=U/10*Math.PI*2,k=2.8+U%3*1.4;O.position.set(Math.cos(V)*k,Math.sin(V)*k*.8,(U%2-.5)*2);const ht=5.5+U%3*2.2;O.scale.set(ht,ht,1),this.darkGroup.add(O),this.darkSmokeLayers.push({sprite:O,ang:V,dist:k,speed:.35+U%3*.14})}for(let U=0;U<6;U++){const O=new Re,V=new Float32Array(27);O.setAttribute("position",new Be(V,3));const k=new Lu(O,new kl({color:U%2===0?15235577:16007006,transparent:!0,opacity:.85,blending:he}));this.darkGroup.add(k),this.darkLightningBolts.push({line:k,phase:U*1.3})}const l=new gd().load("./assets/villains/06_dai_phan_dien.jpg");l.colorSpace=ae,this.bossApparition=new I(new ye(7.2,9.2),new Ce({uniforms:{uMap:{value:l},uOpacity:{value:0},uDissolve:{value:0}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,fragmentShader:`
          uniform sampler2D uMap;
          uniform float uOpacity;
          uniform float uDissolve;
          varying vec2 vUv;
          float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          void main() {
            vec4 tex = texture2D(uMap, vUv);
            // Soft elliptical dark-mist feather mask so image melts organically into the dark vortex!
            vec2 d = (vUv - 0.5) * vec2(2.0, 2.0);
            float mask = smoothstep(1.0, 0.38, length(d));
            float n = hash(floor(vUv * 42.0));
            if (n < uDissolve) discard;
            float burnEdge = smoothstep(uDissolve, uDissolve + 0.14, n);
            vec3 col = mix(vec3(1.0, 0.85, 0.45) * 1.5, tex.rgb * vec3(1.05, 0.9, 1.15), burnEdge);
            gl_FragColor = vec4(col, mask * uOpacity);
          }
        `,transparent:!0,depthWrite:!1})),this.bossApparition.position.set(0,.8,.5),this.darkGroup.add(this.bossApparition),this.scene.add(this.darkGroup),this.stonesStageGroup=new Ut;const h=new le({color:16106818,transparent:!0,opacity:.42});this.sacredRing=new Ut,this.sacredRing.add(new I(new Jt(6.8,.05,8,72),h),new I(new Jt(5.6,.035,8,72),h)),this.stonesStageGroup.add(this.sacredRing),ms.forEach((U,O)=>{const V=Le[U],k=new Ut,ht=new Me(new ve({map:Wn("#ffffff",V.color,"rgba(0,0,0,0)"),transparent:!0,depthWrite:!1}));ht.scale.set(3.2,3.2,1),k.add(ht),k.userData.sprite=ht;const ft=new Me(new ve({map:Wn("#ffffff",V.color,"rgba(0,0,0,0)"),transparent:!0,blending:he,opacity:.25,depthWrite:!1}));ft.scale.set(4.1,4.1,1),k.add(ft);const yt=new Ut;for(let lt=0;lt<6;lt++){const B=lt/6*Math.PI*2;let tt;U==="kim"?(tt=new I(new xe(.16,0),new ot({color:16106818,metalness:.9,roughness:.2})),tt.scale.set(.5,1.8,.5)):U==="moc"?(tt=new Me(new ve({map:e,transparent:!0,depthWrite:!1})),tt.scale.set(.52,.52,1)):U==="thuy"?(tt=new Me(new ve({map:i,transparent:!0,depthWrite:!1})),tt.scale.set(.38,.38,1)):U==="hoa"?(tt=new Me(new ve({map:r,transparent:!0,blending:he,depthWrite:!1})),tt.scale.set(.65,.65,1)):tt=new I(new _s(.16,0),new ot({color:10906168,roughness:.82})),tt.position.set(Math.cos(B)*1.45,Math.sin(B)*1.2,(lt%2-.5)*.6),yt.add(tt)}k.add(yt),k.userData.orbitGroup=yt,this.stonesStageGroup.add(k),this.stoneGroups.push(k);const St=new Ut;St.visible=!1;const Tt=bg(O,V.colorHex),Z=new Bt(.24,.48,1,20,28,!0);Z.translate(0,.5,0),Z.rotateX(Math.PI/2);const rt=new I(Z,Tt);St.add(rt);const ut=[];if(U==="kim"){const lt=new ot({color:16106818,emissive:14261030,emissiveIntensity:.85,metalness:.92,roughness:.18}),B=new ot({color:3025445,roughness:.5,metalness:.4});for(let tt=0;tt<18;tt++){const nt=tt%2===0,vt=nt?new I(new Xt(.14,1.1,4),lt):new I(new xe(.2,0),B);nt&&(vt.rotation.x=Math.PI/2),St.add(vt),ut.push({mesh:vt,phase:tt/18,rad:.35+tt%3*.25,spin:5.5,speed:1.65})}}else if(U==="moc"){const lt=new ot({color:2263867,emissive:1467700,emissiveIntensity:.55,roughness:.65});for(let B=0;B<2;B++){const tt=[];for(let vt=0;vt<=24;vt++){const j=vt/24,z=j*Math.PI*6+B*Math.PI,y=.35+Math.sin(j*Math.PI)*.35;tt.push(new A(Math.cos(z)*y,Math.sin(z)*y,j))}const nt=new I(new We(new nn(tt),40,.055,6,!1),lt);St.add(nt)}for(let B=0;B<24;B++){const tt=new Me(new ve({map:B%4===0?n:e,transparent:!0,depthWrite:!1})),nt=B%4===0?.95:.58;tt.scale.set(nt,nt,1),St.add(tt),ut.push({mesh:tt,phase:B/24,rad:.45+B%4*.22,spin:3.8,speed:1.25,isSprite:!0})}}else if(U==="thuy"){const lt=new ot({color:3718648,emissive:165063,emissiveIntensity:.7,roughness:.12,metalness:.2,transparent:!0,opacity:.78});for(let B=0;B<2;B++){const tt=[];for(let vt=0;vt<=28;vt++){const j=vt/28,z=j*Math.PI*5+B*Math.PI,y=.42+Math.sin(j*Math.PI)*.38;tt.push(new A(Math.cos(z)*y,Math.sin(z)*y,j))}const nt=new I(new We(new nn(tt),44,.09,8,!1),lt);St.add(nt)}for(let B=0;B<26;B++){const tt=new Me(new ve({map:i,transparent:!0,depthWrite:!1})),nt=.35+B%4*.14;tt.scale.set(nt,nt,1),St.add(tt),ut.push({mesh:tt,phase:B/26,rad:.42+B%4*.24,spin:4.5,speed:1.5,isSprite:!0})}}else if(U==="hoa")for(let lt=0;lt<26;lt++){const B=lt%2===0,tt=new Me(new ve({map:B?r:t,color:B?16777215:16743209,transparent:!0,blending:he,opacity:B?.85:.95,depthWrite:!1})),nt=B?1.15+lt%3*.35:.36;tt.scale.set(nt,nt,1),St.add(tt),ut.push({mesh:tt,phase:lt/26,rad:.32+lt%4*.22,spin:6.2,speed:1.85,isSprite:!0})}else{const lt=new ot({color:9395508,roughness:.85,metalness:.1}),B=new le({color:16103524,transparent:!0,opacity:.72});for(let tt=0;tt<4;tt++){const nt=new I(new Jt(.68,.04,6,8),B);nt.position.z=(tt+1)*.2,St.add(nt)}for(let tt=0;tt<20;tt++){const nt=tt%2===0,vt=nt?new Me(new ve({map:a,transparent:!0,opacity:.68,depthWrite:!1})):new I(new _s(.24+tt%3*.08,0),lt);nt&&vt.scale.set(1.3,1.3,1),St.add(vt),ut.push({mesh:vt,phase:tt/20,rad:.45+tt%3*.26,spin:3.4,speed:1.3,isSprite:nt})}}this.stonesStageGroup.add(St),this.elementalStreams.push({root:St,mat:Tt,riders:ut,id:U})}),this.shockwaveSphere=new I(new De(1,32,24),new le({color:16774614,transparent:!0,opacity:0,blending:he,side:Qt,depthWrite:!1})),this.stonesStageGroup.add(this.shockwaveSphere),this.clashFlashSprite=new Me(new ve({map:t,transparent:!0,blending:he,opacity:0,depthWrite:!1})),this.clashFlashSprite.scale.set(14,14,1),this.stonesStageGroup.add(this.clashFlashSprite),this.scene.add(this.stonesStageGroup),this.worldGroup=new Ut,this.worldGroup.visible=!1;const f=new I(new Ye(38,64),new ot({color:1068162,roughness:.18,metalness:.45}));f.rotation.x=-Math.PI/2,this.worldGroup.add(f);const m=new ye(34,32,64,64);m.rotateX(-Math.PI/2);const u=m.attributes.position,v=new Float32Array(u.count*3),g=new Ft;for(let U=0;U<u.count;U++){const O=u.getX(U),V=u.getZ(U),k=Math.hypot(O*.92,V),ht=13.5+Math.sin(Math.atan2(V,O)*5)*2.4;let ft=-.8;if(k<ht){const yt=Math.min(1,(ht-k)/3.8);ft=yt*(.65+Math.sin(O*.35)*.35+Math.cos(V*.35)*.35),V<-6&&(ft+=yt*1.4*Math.abs(Math.sin(O*.6)))}if(O<-9.5&&V<3&&V>-8){const yt=Math.hypot(O+12.8,V+3.2);ft=yt<2.2?(1-yt/2.2)*1:-.9}u.setY(U,ft),ft<.05?g.setHex(1466004):V<-6.5?g.setHex(7367780):O>5.5&&V<4?g.setHex(3115591):O>2&&V>=4?g.setHex(3875358):O<=2&&V>=4?g.setHex(13212251):g.setHex(8959340),v[U*3]=g.r,v[U*3+1]=g.g,v[U*3+2]=g.b}m.setAttribute("color",new Be(v,3)),m.computeVertexNormals(),this.worldGroup.add(new I(m,new ot({vertexColors:!0,roughness:.82})));const p=new I(new Xt(2.1,4.4,6),new ot({color:5722698,roughness:.6}));p.position.set(0,2.2,-11.5),this.worldGroup.add(p);const d=new I(new Bt(.45,.75,2.8,8),new ot({color:7031602}));d.position.set(12.2,1.8,-2.5);const M=new I(new De(2.3,14,12),new ot({color:3066993,roughness:.65}));M.scale.set(1.25,.75,1.25),M.position.set(12.2,3.6,-2.5),this.worldGroup.add(d,M);const x=new ot({color:2759192,roughness:.85}),_=new le({color:16733986}),R=new I(new Xt(1.6,3.2,10),x);R.position.set(7.6,1.6,10.2);const P=new I(new Ye(.52,12),_);P.rotation.x=-Math.PI/2,P.position.set(7.6,3.22,10.2),this.worldGroup.add(R,P);for(let U=0;U<5;U++){const O=U/5*Math.PI*2,V=new I(new Xt(.95,1.8,8),x);V.position.set(7.6+Math.cos(O)*2.5,.9,10.2+Math.sin(O)*2.5),this.worldGroup.add(V)}const L=new I(new Ye(1.7,20),new le({color:3003583}));L.rotation.x=-Math.PI/2,L.position.set(-8.2,.85,9.6),this.worldGroup.add(L);const D=new I(new Jt(1.6,.14,10,32),new ot({color:3718648,emissive:2726143,emissiveIntensity:1.2}));D.position.set(-12.8,1.7,-3.2),this.worldGroup.add(D),nl.forEach(U=>{const O=Le[U.id],V=U.pos.clone().multiplyScalar(.5);V.y=9.5;const k=new nn([new A(0,2.2,0),V,U.pos]),ht=new I(new We(k,36,.1,8,!1),new le({color:O.colorHex,transparent:!0,opacity:.75,blending:he}));ht.visible=!1,this.worldGroup.add(ht);const ft=new I(new cn(.8,1.25,32),new le({color:O.colorHex,transparent:!0,opacity:.85,side:Qt}));ft.rotation.x=-Math.PI/2,ft.position.set(U.pos.x,U.pos.y+.1,U.pos.z),ft.visible=!1,this.worldGroup.add(ft),this.worldComets.push({target:U,curve:k,trail:ht,impactRing:ft})}),this.scene.add(this.worldGroup),this.capitalGroup=new Ut;const{palace:b,sunRings:S}=dh();this.palaceRings=S,this.capitalGroup.add(b);const C=new I(new Bt(36,38,.5,48),new ot({color:14208700,roughness:.48}));C.position.y=-.25,this.capitalGroup.add(C),this.capitalGroup.visible=!1,this.scene.add(this.capitalGroup);const K=260,$=new Float32Array(K*3);for(let U=0;U<K;U++)$[U*3]=(Math.random()-.5)*70,$[U*3+1]=(Math.random()-.5)*45,$[U*3+2]=(Math.random()-.5)*70;const Q=new Re;Q.setAttribute("position",new Be($,3)),this.starParticles=new zl(Q,new To({color:16771235,size:.16,transparent:!0,opacity:.65,blending:he})),this.scene.add(this.starParticles)}_updateLightningBolts(t){for(let e=0;e<this.darkLightningBolts.length;e++){const n=this.darkLightningBolts[e],i=Math.sin(t*22+n.phase*7)>.35;if(n.line.visible=i,!i)continue;const r=n.line.geometry.attributes.position,a=e/this.darkLightningBolts.length*Math.PI*2+Math.floor(t*9+e)*.6;for(let o=0;o<9;o++){const l=1.8+o/8*8.2,h=o===0?0:Math.sin(t*40+o*13+e)*.95,f=a+Math.PI/2;r.setXYZ(o,Math.cos(a)*l+Math.cos(f)*h,Math.sin(a)*l*.85+Math.sin(f)*h,Math.cos(o*3+t*15)*.8)}r.needsUpdate=!0}}_buildTimeline(){this.dotsEl.innerHTML="",ni.forEach((t,e)=>{const n=document.createElement("button");n.className="act-dot",n.innerHTML=`<span class="dot-pip"></span><span class="dot-name">${e+1}. ${t.title.split(" ").slice(0,2).join(" ")}</span>`,n.addEventListener("click",()=>{jt.playUIClick(),this.elapsed=this.actStarts[e]+.05,this._syncAct(!0)}),this.dotsEl.appendChild(n)})}_bindEvents(){window.addEventListener("resize",()=>this.resize()),this.btnPause.addEventListener("click",()=>{jt.playUIClick(),this.paused=!this.paused,this.btnPause.textContent=this.paused?"Tiếp tục ▶":"Tạm dừng",this.paused||(this.lastTime=performance.now())}),this.btnMute.addEventListener("click",()=>{const t=jt.toggleMute();this.btnMute.textContent=t?"Âm thanh: Tắt":"Âm thanh: Bật"}),this.btnSkip.addEventListener("click",()=>{jt.playUIClick(),this.stop(),this.onComplete()}),this.trackEl.addEventListener("click",t=>{const e=this.trackEl.getBoundingClientRect(),n=Math.max(0,Math.min(.995,(t.clientX-e.left)/e.width));this.elapsed=n*this.totalDuration,this._syncAct(!0)})}resize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer.setSize(t,e)}start(){this.resize(),this.elapsed=0,this.currentActIdx=-1,this.paused=!1,this.btnPause.textContent="Tạm dừng",this.btnMute.textContent=jt.muted?"Âm thanh: Tắt":"Âm thanh: Bật",this.running=!0,this.lastTime=performance.now(),jt.startAmbience("intro"),this._syncAct(!0),this._loop(this.lastTime)}stop(){this.running=!1,this.rafId&&cancelAnimationFrame(this.rafId),this.stonesOverlay.classList.add("hidden"),this.villainsOverlay.classList.add("hidden"),this.realmCardsEl.classList.add("hidden")}_getActState(){let t=ni.length-1;for(let r=0;r<ni.length;r++)if(this.elapsed<this.actStarts[r]+ni[r].duration){t=r;break}const e=ni[t],n=Math.max(0,this.elapsed-this.actStarts[t]),i=Math.min(1,n/e.duration);return{idx:t,act:e,localT:n,progress:i}}_syncAct(t=!1){const{idx:e,act:n}=this._getActState();e!==this.currentActIdx&&(this.currentActIdx=e,this.badgeEl.textContent=n.chapter,this.titleEl.textContent=n.title,this.subEl.textContent=n.subtitle,this.titleEl.classList.remove("fade-in"),this.subEl.classList.remove("fade-in"),this.titleEl.offsetWidth,this.titleEl.classList.add("fade-in"),this.subEl.classList.add("fade-in"),this.dotsEl.querySelectorAll(".act-dot").forEach((r,a)=>{r.classList.toggle("active",a===e),r.classList.toggle("done",a<e)}),this.stonesOverlay.classList.add("hidden"),n.id==="chaos"?(this._populateVillainsShowcase("all"),this.villainsOverlay.classList.remove("hidden")):n.id==="awakening"?(this._populateVillainsShowcase("boss"),this.villainsOverlay.classList.remove("hidden")):this.villainsOverlay.classList.add("hidden"),this.realmCardsEl.classList.toggle("hidden",n.id!=="scatter"),n.id==="scatter"&&this._populateRealmCards(),(t||this.running)&&jt.playIntroCue(n.id))}_populateVillainsShowcase(t="all"){if(t==="boss"){const n=tn[5];this.villainsOverlay.innerHTML=`
        <div class="villain-mist-boss" style="--c:${n.color}">
          <img src="${n.art}" alt="${n.name}" />
          <div class="villain-mist-title">
            <span>${n.icon} ${n.name.toUpperCase()}</span>
            <small>${n.power}</small>
          </div>
        </div>
      `;return}const e=[tn[0],tn[1],tn[5],tn[2],tn[3],tn[4]];this.villainsOverlay.innerHTML=`
      <div class="villain-mural-stage">
        ${e.map((n,i)=>`
          <div class="villain-mist-panel ${n.id==="supreme_overlord"?"overlord":""}" style="--c:${n.color}; animation-delay:${i*.16}s">
            <img src="${n.art}" alt="${n.name}" />
            <div class="v-mist-label">
              <strong>${n.icon} ${n.name}</strong>
              <span>${n.colorName}</span>
            </div>
          </div>
        `).join("")}
      </div>
    `}_populateRealmCards(){this.realmCardsEl.innerHTML=nl.map((t,e)=>{const n=Le[t.id];return`
        <div class="realm-pin" data-idx="${e}" style="--c:${n.color}">
          <div class="realm-pin-dot"></div>
          <div class="realm-pin-card">
            <strong>${t.label}</strong>
            <em class="realm-en-name">${t.en}</em>
            <span>${t.sub}</span>
          </div>
        </div>
      `}).join("")}_loop(t){if(!this.running)return;this.rafId=requestAnimationFrame(n=>this._loop(n));const e=Math.min(.05,(t-this.lastTime)/1e3);if(this.lastTime=t,!this.paused){if(this.elapsed+=e,this.elapsed>=this.totalDuration){this.stop(),this.onComplete();return}this._syncAct(!1)}this.fillEl.style.width=`${this.elapsed/this.totalDuration*100}%`,this._update3DScene(t/1e3,e),this.composer.render()}_update3DScene(t,e){const{act:n,progress:i}=this._getActState();if(this.skyMat.uniforms.uTime.value=t,this.abyssVortexMat.uniforms.uTime.value=t,this.starParticles.rotation.y=t*.03,this.darkGroup.visible=n.id==="chaos"||n.id==="clash"||n.id==="awakening",this.stonesStageGroup.visible=n.id==="stones"||n.id==="clash"||n.id==="scatter"||n.id==="awakening",this.worldGroup.visible=n.id==="scatter",this.capitalGroup.visible=n.id==="capital",this.sacredRing.visible=n.id==="stones",this.shockwaveSphere.material.opacity=0,this.clashFlashSprite.material.opacity=0,this.bossApparition.material.uniforms.uOpacity.value=0,this.bossApparition.material.uniforms.uDissolve.value=0,this.elementalStreams.forEach(r=>{r.root.visible=!1,r.mat.uniforms.uTime.value=t}),this.stoneGroups.forEach((r,a)=>{r.userData.orbitGroup&&(r.userData.orbitGroup.rotation.y=t*1.45+a,r.userData.orbitGroup.rotation.z=Math.sin(t*.9+a)*.35)}),this.darkGroup.visible){this.abyssVortexMesh.lookAt(this.camera.position),this.bossApparition.lookAt(this.camera.position),this._updateLightningBolts(t);for(const r of this.darkSmokeLayers){const a=r.ang+t*r.speed;r.sprite.position.x=Math.cos(a)*r.dist,r.sprite.position.y=Math.sin(a)*r.dist*.8}}if(n.id==="chaos")this.skyMat.uniforms.uDarkness.value=1,this.skyMat.uniforms.uGolden.value=0,this.bloomPass.strength=.36,this.abyssVortexMat.uniforms.uPower.value=.95,this.abyssVortexMat.uniforms.uShatter.value=0,this.darkGroup.position.set(0,.5,-5),this.darkGroup.scale.setScalar(1+i*.25),this.camera.position.set(Math.sin(t*.35)*3.5,1.5,18-i*3.5),this.camera.lookAt(0,.5,-4);else if(n.id==="stones")this.skyMat.uniforms.uDarkness.value=.25,this.skyMat.uniforms.uGolden.value=0,this.bloomPass.strength=.3,this.sacredRing.rotation.z=t*.28,this.sacredRing.position.set(0,.6,-2),this.stoneGroups.forEach((r,a)=>{const o=Math.min(1,Math.max(0,(i-a*.09)/.35)),c=1-Math.pow(1-o,3),l=(a-2)*3.85,h=.8+Math.sin(t*2.1+a*1.1)*.35+(1-c)*11,f=Math.abs(a-2)*-1.1;r.position.set(l,h,f),r.scale.setScalar(.3+c*.95)}),this.camera.position.set(Math.sin(t*.35)*3,1.8,16.5-i*1.8),this.camera.lookAt(0,.7,0);else if(n.id==="clash"){this.skyMat.uniforms.uDarkness.value=Math.max(.12,1-Math.max(0,i-.58)*2.1),this.skyMat.uniforms.uGolden.value=Math.max(0,(i-.62)*.82),this.bloomPass.strength=.44;const r=new A(0,.8,-5.5),a=Math.max(.12,1-Math.max(0,i-.5)*1.65);this.darkGroup.position.copy(r),this.darkGroup.scale.setScalar(a),this.abyssVortexMat.uniforms.uPower.value=Math.max(.08,1-Math.max(0,i-.62)*2.4),this.abyssVortexMat.uniforms.uShatter.value=Math.min(1,Math.max(0,(i-.25)*1.8)),this.bossApparition.material.uniforms.uOpacity.value=Math.max(0,.88*(1-Math.max(0,i-.65)*2.8)),this.bossApparition.material.uniforms.uDissolve.value=Math.min(.98,Math.max(0,(i-.42)*1.85));const o=Math.min(1,i*3)*(i>.82?Math.max(0,1-(i-.82)*5.2):1),c=Math.min(1,i*3.4);if(this.stoneGroups.forEach((h,f)=>{const m=f/5*Math.PI*2-Math.PI/2+t*.32,u=7.6-Math.min(1,i)*1.1,v=new A(Math.cos(m)*u,Math.sin(m)*u*.68+.9,5.2);h.position.copy(v),h.scale.setScalar(1.02);const g=this.elementalStreams[f];g.root.visible=o>.02,g.root.position.copy(v),g.root.lookAt(r);const p=v.distanceTo(r)*c;g.root.scale.set(1,1,Math.max(.1,p)),g.mat.uniforms.uIntensity.value=o;for(const d of g.riders){const M=(t*d.speed+d.phase)%1,x=M*Math.PI*6+t*d.spin+d.phase*12,_=d.rad*(.35+Math.sin(M*Math.PI)*.95);d.mesh.position.set(Math.cos(x)*_,Math.sin(x)*_,M),d.isSprite||(d.mesh.rotation.z=x,d.mesh.rotation.y+=e*5);const R=1/Math.max(1,p);d.isSprite||(d.mesh.scale.z=R*1.25)}}),i>.48){const h=(i-.48)/.52;this.shockwaveSphere.position.copy(r),this.shockwaveSphere.scale.setScalar(1+h*24),this.shockwaveSphere.material.opacity=Math.max(0,.28*(1-h)),this.clashFlashSprite.position.copy(r),this.clashFlashSprite.scale.setScalar(7+Math.sin(h*Math.PI)*14),this.clashFlashSprite.material.opacity=Math.max(0,Math.sin(h*Math.PI)*.36)}const l=i>.36&&i<.72?.24:0;this.camera.position.set(Math.sin(i*1.25-.55)*14.5+(Math.random()-.5)*l,3.2+(Math.random()-.5)*l,16.2-i*2),this.camera.lookAt(0,.8,-1.8)}else if(n.id==="scatter"){this.skyMat.uniforms.uDarkness.value=0,this.skyMat.uniforms.uGolden.value=.38,this.bloomPass.strength=.24;const r=-.35+i*.65;this.camera.position.set(Math.sin(r)*26,21.5-i*3,Math.cos(r)*26),this.camera.lookAt(0,.5,.5);const a=this.realmCardsEl.querySelectorAll(".realm-pin");this.worldComets.forEach((o,c)=>{var u,v;const l=this.stoneGroups[c],h=c*.14,f=Math.max(0,Math.min(1,(i-h)/.26));if(f<=0){l.position.set(0,2.2,0),l.scale.setScalar(.5),o.trail.visible=!1,o.impactRing.visible=!1,(u=a[c])==null||u.classList.remove("revealed");return}const m=o.curve.getPoint(f);if(l.position.copy(m),l.position.y+=f>=.98?1.8+Math.sin(t*2.5+c)*.35:0,l.scale.setScalar(.88),o.trail.visible=!0,f>=.96){o.impactRing.visible=!0;const g=1+.35*Math.sin(t*4+c);o.impactRing.scale.set(g,g,1);const p=o.target.pos.clone();p.y+=3,p.project(this.camera);const d=(p.x*.5+.5)*window.innerWidth,M=(-p.y*.5+.5)*window.innerHeight,x=a[c];x&&(x.style.left=`${Math.max(120,Math.min(window.innerWidth-120,d))}px`,x.style.top=`${Math.max(105,Math.min(window.innerHeight-210,M))}px`,x.classList.add("revealed"))}else o.impactRing.visible=!1,(v=a[c])==null||v.classList.remove("revealed")})}else if(n.id==="capital"){this.skyMat.uniforms.uDarkness.value=0,this.skyMat.uniforms.uGolden.value=.85,this.bloomPass.strength=.22,this.palaceRings.length>=4&&(this.palaceRings[0].rotation.z=t*.45,this.palaceRings[1].rotation.y=t*.35,this.palaceRings[1].rotation.x=Math.sin(t*.5)*.25,this.palaceRings[2].rotation.y=-t*.52,this.palaceRings[3].rotation.y=t*1.1);const r=1-Math.pow(1-i,2.2),a=Math.sin(i*Math.PI*.65)*14*(1-r*.85),o=29*(1-r)+7.2*r,c=34*(1-r)+12.5*r;this.camera.position.set(a,o,c),this.camera.lookAt(0,14*(1-r)+6.4*r,-3.5)}else n.id==="awakening"&&(this.skyMat.uniforms.uDarkness.value=.72,this.skyMat.uniforms.uGolden.value=.06,this.bloomPass.strength=.34,this.abyssVortexMat.uniforms.uPower.value=.85,this.abyssVortexMat.uniforms.uShatter.value=0,this.darkGroup.position.set(0,1.8,-14),this.darkGroup.scale.setScalar(.85+Math.sin(t*2.5)*.06),this.stoneGroups.forEach((r,a)=>{const o=a/5*Math.PI*2+t*.8,c=6.2*(1-i*.32);r.position.set(Math.cos(o)*c,Math.sin(o)*c*.58+.5,4),r.scale.setScalar(.95+i*.35)}),this.camera.position.set(0,1,16-i*5.8),this.camera.lookAt(0,.8,0))}}class Ag{constructor({onReplayIntro:t,onStartWorld:e}){this.onReplayIntro=t,this.onStartWorld=e,this.selectedElement="kim",this.useAltGender=!1,this.activeTab="overview",this.selectedWeaponTier=5,this.customNameTouched=!1,this.pickerEl=document.getElementById("element-picker"),this.primaryImg=document.getElementById("char-primary-img"),this.altCropEl=document.getElementById("char-alt-crop"),this.auraEl=document.getElementById("character-aura"),this.badgeBarEl=document.getElementById("character-badge-bar"),this.inspectorBody=document.getElementById("inspector-body"),this.nameInput=document.getElementById("hero-name-input"),this.btnPrimaryGender=document.getElementById("btn-gender-primary"),this.btnAltGender=document.getElementById("btn-gender-alt"),this.btnEnter=document.getElementById("btn-enter-capital"),this.btnReplay=document.getElementById("btn-replay-intro"),this.btnMute=document.getElementById("btn-select-mute"),this.bgCanvas=document.getElementById("select-bg-canvas"),this.bgCtx=this.bgCanvas.getContext("2d"),this.bgParticles=[],this.running=!1,this.rafId=null,this._initBackgroundParticles(),this._buildElementPicker(),this._bindEvents()}_initBackgroundParticles(){this.bgParticles=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*5e-4,vy:-3e-4-Math.random()*9e-4,size:2+Math.random()*4.5,phase:Math.random()*Math.PI*2}))}_buildElementPicker(){const t={kim:"⚔",moc:"🌿",thuy:"🔱",hoa:"🔥",tho:"🔨"};this.pickerEl.innerHTML=ms.map(e=>{const n=Le[e];return`
        <button class="elem-orb-btn" data-element="${e}" style="--c:${n.color}">
          <span class="orb-circle">${t[e]}</span>
          <span class="orb-text">
            <strong>${n.name}</strong>
            <small>${n.weaponType}</small>
          </span>
        </button>
      `}).join("")}_bindEvents(){window.addEventListener("resize",()=>this.resize()),this.pickerEl.addEventListener("click",t=>{const e=t.target.closest(".elem-orb-btn");if(!e)return;const n=e.dataset.element;n!==this.selectedElement&&(this.selectedElement=n,jt.playElementSelect(n),this._renderSelection())}),this.btnPrimaryGender.addEventListener("click",()=>{jt.playUIClick(),this.useAltGender=!1,this._renderSelection()}),this.btnAltGender.addEventListener("click",()=>{jt.playUIClick(),this.useAltGender=!0,this._renderSelection()}),document.querySelectorAll(".insp-tab").forEach(t=>{t.addEventListener("click",()=>{jt.playUIClick(),this.activeTab=t.dataset.tab,document.querySelectorAll(".insp-tab").forEach(e=>e.classList.toggle("active",e===t)),this._renderInspector()})}),this.nameInput.addEventListener("input",()=>{this.customNameTouched=this.nameInput.value.trim().length>0}),this.btnReplay.addEventListener("click",()=>{jt.playUIClick(),this.stop(),this.onReplayIntro()}),this.btnMute.addEventListener("click",()=>{const t=jt.toggleMute();this.btnMute.textContent=t?"🔇 Đã tắt":"🔊 Âm thanh"}),this.btnEnter.addEventListener("click",()=>{jt.playElementSelect(this.selectedElement);const t=Le[this.selectedElement],e=this.useAltGender?t.altDefaultName:t.defaultName,n=this.nameInput.value.trim()||e,i=t.weapons[this.selectedWeaponTier-1]||t.weapons[4];this.stop(),this.onStartWorld({name:n,elementId:this.selectedElement,element:t,gender:this.useAltGender?t.altGender:t.primaryGender,useAltGender:this.useAltGender,weaponTier:this.selectedWeaponTier,weapon:i})})}resize(){const t=Math.min(window.devicePixelRatio||1,2);this.w=window.innerWidth,this.h=window.innerHeight,this.bgCanvas.width=Math.floor(this.w*t),this.bgCanvas.height=Math.floor(this.h*t),this.bgCtx.setTransform(t,0,0,t,0,0)}start(){this.resize(),this.running=!0,this.btnMute.textContent=jt.muted?"🔇 Đã tắt":"🔊 Âm thanh",jt.startAmbience("select"),this._renderSelection(),this._loop(performance.now())}stop(){this.running=!1,this.rafId&&cancelAnimationFrame(this.rafId)}_renderSelection(){const t=Le[this.selectedElement];if(this.pickerEl.querySelectorAll(".elem-orb-btn").forEach(e=>{e.classList.toggle("active",e.dataset.element===this.selectedElement)}),this.btnPrimaryGender.textContent=`Bản ${t.primaryGender} (Splash Art)`,this.btnAltGender.textContent=`Bản ${t.altGender} (Trang phục tộc)`,this.btnPrimaryGender.classList.toggle("active",!this.useAltGender),this.btnAltGender.classList.toggle("active",this.useAltGender),this.auraEl.style.setProperty("--c",t.color),document.getElementById("screen-select").style.setProperty("--elem-color",t.color),!this.useAltGender)this.primaryImg.classList.remove("hidden"),this.altCropEl.classList.add("hidden"),this.primaryImg.src=t.primaryArt,this.primaryImg.classList.remove("art-enter"),this.primaryImg.offsetWidth,this.primaryImg.classList.add("art-enter");else{this.primaryImg.classList.add("hidden"),this.altCropEl.classList.remove("hidden");const e=t.altLineupIndex*25;this.altCropEl.style.backgroundImage="url('./assets/characters/06_ngu_hanh_ban_gioi_tinh_thu_2.jpg')",this.altCropEl.style.backgroundPosition=`${e}% 45%`,this.altCropEl.classList.remove("art-enter"),this.altCropEl.offsetWidth,this.altCropEl.classList.add("art-enter")}this.badgeBarEl.innerHTML=`
      <span class="stage-pill" style="--c:${t.color}">${t.name} • ${t.title}</span>
      <span class="stage-pill subtle">🏰 ${t.kingdom.name}</span>
      <span class="stage-pill subtle">💎 Đá ${t.stoneColorName}</span>
    `,this.customNameTouched||(this.nameInput.value=this.useAltGender?t.altDefaultName:t.defaultName),this._renderInspector()}_renderInspector(){const t=Le[this.selectedElement];if(this.activeTab==="overview")this.inspectorBody.innerHTML=`
        <div class="insp-section">
          <div class="insp-kicker" style="color:${t.color}">${t.kingdom.name} • ${t.kingdom.direction}</div>
          <p class="insp-desc">${t.kingdom.desc}</p>
          <p class="insp-style-note"><strong>Style trang phục:</strong> ${t.fashionStyle}</p>
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Bản Vẽ Đa Góc Độ Nhân Vật (Trước • Nghiêng 90° • Sau • 3/4)</div>
          <div class="weapon-sheet-frame">
            <img src="${t.turnaroundArt}" alt="Bản vẽ đa góc độ ${t.name}" />
          </div>
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Chỉ số Ngũ Hành</div>
          <div class="stat-bars">
            ${this._statRow("Sát thương",t.stats.attack,t.color)}
            ${this._statRow("Phòng thủ",t.stats.defense,t.color)}
            ${this._statRow("Hỗ trợ / Chữa lành",t.stats.support,t.color)}
            ${this._statRow("Cơ động",t.stats.agility,t.color)}
          </div>
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Bộ Kỹ Năng Thực Chiến Trong Thánh Đô</div>
          <div class="skills-list">
            ${t.skills.map(e=>`
              <div class="skill-item">
                <span class="skill-key" style="--c:${t.color}">${e.key}</span>
                <div>
                  <strong>${e.name}</strong>
                  <p>${e.desc}</p>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;else if(this.activeTab==="weapons"){const e=t.weapons[this.selectedWeaponTier-1];this.inspectorBody.innerHTML=`
        <div class="insp-section">
          <div class="insp-kicker" style="color:${t.color}">${t.weaponType} • 5 Cấp Độ Tiến Hóa</div>
          <p class="insp-desc">${t.weaponSummary}</p>
          <div class="weapon-sheet-frame">
            <img src="${t.weaponSheet}" alt="5 mẫu ${t.weaponType}" />
          </div>
          <div class="weapon-tier-selector">
            ${t.weapons.map(n=>`
              <button class="tier-btn ${n.tier===this.selectedWeaponTier?"active":""}" data-tier="${n.tier}" style="--c:${t.color}">
                Bậc ${n.tier}
              </button>
            `).join("")}
          </div>
          <div class="weapon-detail-box" style="--c:${t.color}">
            <div class="weapon-detail-head">
              <strong>${e.name}</strong>
              <span class="rarity-tag">${e.rarity}</span>
            </div>
            <p>${e.desc}</p>
          </div>
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Bản Vẽ Kỹ Thuật Đa Góc Độ — ${t.weapons[4].name}</div>
          <div class="weapon-sheet-frame">
            <img src="${t.weaponMultiAngleArt}" alt="Đa góc độ ${t.weapons[4].name}" />
          </div>
        </div>
      `,this.inspectorBody.querySelectorAll(".tier-btn").forEach(n=>{n.addEventListener("click",()=>{jt.playUIClick(),this.selectedWeaponTier=Number(n.dataset.tier),this._renderInspector()})})}else if(this.activeTab==="stone"){const e=t.stoneIndex*25;this.inspectorBody.innerHTML=`
        <div class="insp-section">
          <div class="insp-kicker" style="color:${t.color}">${t.stoneName} • Màu ${t.stoneColorName}</div>
          <div class="stone-showcase-box" style="--c:${t.color}">
            <div class="stone-crop-preview" style="background-image:url('./assets/stones/bo_5_vien_da_ngu_hanh.jpg'); background-position:${e}% 52%;"></div>
            <div class="stone-lore-col">
              <p>${t.stoneLore}</p>
              <div class="stone-perk">✦ Nội tại: Bay quanh vai nhân vật & cộng hưởng với Đài Ngũ Hành tại Thánh Đô Nguyên Tố.</div>
            </div>
          </div>
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Kẻ Thù Phản Diện Đe Dọa Vương Quốc Của Bạn</div>
          ${(()=>{const n=tn.find(i=>i.targetElementId===t.id)||tn[5];return`
              <div class="nemesis-mini-card" style="--c:${n.color}">
                <img src="${n.art}" alt="${n.name}" />
                <div>
                  <strong style="color:${n.color}">${n.icon} ${n.name} (${n.colorName})</strong>
                  <p>${n.power}</p>
                  <small>Trùm cuối: 👑 Đại Phản Diện (Bạch tuộc – Cá sấu – Sư tử)</small>
                </div>
              </div>
            `})()}
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Hệ Phụ Phe Thiện Đồng Minh</div>
          <div class="faction-pills">
            ${co.light.map(n=>`<span class="f-pill light" style="--c:${n.color}">✦ ${n.name}</span>`).join("")}
          </div>
          <p class="insp-style-note">Dù chọn nguyên tố nào trong 5 hệ, bạn đều khởi đầu tại <strong>Thánh Đô Nguyên Tố (Luminaria Sanctum)</strong> dưới sự dẫn dắt của Tộc Ánh Sáng.</p>
        </div>
      `}}_statRow(t,e,n){return`
      <div class="stat-row">
        <span>${t}</span>
        <div class="stat-track"><div class="stat-fill" style="width:${e}%; background:${n}"></div></div>
        <b>${e}</b>
      </div>
    `}_loop(t){if(!this.running)return;this.rafId=requestAnimationFrame(c=>this._loop(c));const e=this.bgCtx,n=this.w,i=this.h,r=Le[this.selectedElement],a=t/1e3;e.clearRect(0,0,n,i);const o=e.createRadialGradient(n*.45,i*.5,40,n*.45,i*.5,Math.max(n,i)*.65);o.addColorStop(0,`${r.color}2b`),o.addColorStop(.55,`${r.accentDark}ee`),o.addColorStop(1,"#070912"),e.fillStyle=o,e.fillRect(0,0,n,i);for(const c of this.bgParticles){c.x=(c.x+c.vx+1)%1,c.y=(c.y+c.vy+1)%1;const l=.25+.55*(.5+.5*Math.sin(a*2+c.phase));e.fillStyle=r.color,e.globalAlpha=l,e.beginPath(),e.arc(c.x*n,c.y*i,c.size,0,Math.PI*2),e.fill()}e.globalAlpha=1}}const ua=new Map;function Rg(s){return ua.has(s)||ua.set(s,Wn("#ffffff",s,"rgba(0,0,0,0)")),ua.get(s)}function Ss({primaryColor:s=16106818,accentColor:t=2499359,capeColor:e=2367516,trimColor:n=15251784,hairColor:i="#e4e8f0",eyeColor:r="#f5b82e",skinTone:a="#fce1cc",isLightTribe:o=!1,isFemale:c=!1,elementStoneTex:l=null,elementHexStr:h="#f5c542"}){const f=new Ut,m=new ot({color:s,roughness:.45,metalness:.18}),u=new ot({color:t,roughness:.72,metalness:.08}),v=new ot({color:n,roughness:.22,metalness:.9}),g=new ot({color:new Ft(i),roughness:.38,metalness:.06}),p=new ot({color:new Ft(a),roughness:.52}),d=new ot({color:s,emissive:s,emissiveIntensity:.85,roughness:.2}),M=z=>{const y=new Ut;y.position.set(z*.155,.98,0);const it=new I(new Bt(.115,.092,.48,12),u);it.position.y=-.24,it.castShadow=!0,y.add(it);const H=new I(new xe(.095,1),v);H.scale.set(.95,1.15,.8),H.position.set(0,-.48,.05),y.add(H);const pt=new I(new Bt(.096,.072,.44,12),u);pt.position.y=-.71,pt.castShadow=!0,y.add(pt);const dt=new I(new Jt(.096,.018,8,16),v);dt.rotation.x=Math.PI/2,dt.position.y=-.52,y.add(dt);const bt=new I(new Yt(.13,.09,.26),u);bt.position.set(0,-.92,.055),bt.castShadow=!0,y.add(bt);const st=new I(new De(.072,10,8),v);return st.scale.set(.9,.6,1.1),st.position.set(0,-.92,.16),y.add(st),y},x=M(-1),_=M(1);f.add(x,_);const R=new I(new Bt(.21,.24,.22,14),u);R.position.y=1.02,R.castShadow=!0,f.add(R);const P=new I(new Bt(.225,.23,.09,16),v);P.position.y=1.11,f.add(P);const L=new I(new xe(.068,0),d);L.scale.set(.85,1.2,.5),L.position.set(0,1.11,.23),f.add(L);const D=c?6:4;for(let z=0;z<D;z++){const y=z/D*Math.PI*2+(c?0:Math.PI/4);if(!c&&Math.abs(Math.sin(y))<.2&&Math.cos(y)>0)continue;const it=new I(new Yt(c?.26:.28,.56,.03),z%2===0?m:u);it.position.set(Math.sin(y)*.25,.82,Math.cos(y)*.22),it.rotation.y=y,it.rotation.x=-.18,it.castShadow=!0,f.add(it);const H=new I(new Yt(c?.27:.29,.045,.038),v);H.position.set(Math.sin(y)*.29,.56,Math.cos(y)*.26),H.rotation.y=y,H.rotation.x=-.18,f.add(H)}const b=c?.22:.26,S=c?.16:.19,C=new I(new Bt(b,S,.56,14),m);C.position.y=1.42,C.scale.set(1.12,1,.82),C.castShadow=!0,f.add(C);const K=new I(new Bt(b*1.04,S*.98,.34,8),u);K.position.set(0,1.49,.02),K.scale.set(1.06,1,.82),f.add(K);const $=new I(new xe(.065,0),d);$.scale.set(.9,1.3,.55),$.position.set(0,1.56,.22),f.add($);const Q=new I(new Bt(.165,.14,.14,14,1,!0,Math.PI*.25,Math.PI*1.5),v);Q.material=v.clone(),Q.material.side=Qt,Q.position.set(0,1.74,-.01),f.add(Q),[-1,1].forEach(z=>{const y=new Ut;y.position.set(z*(c?.29:.34),1.66,0);for(let it=0;it<2;it++){const H=new I(new De(.145-it*.015,12,8,0,Math.PI*2,0,Math.PI*.55),it===0?v:u);H.scale.set(1.15,.8,1.05),H.position.set(z*it*.03,-it*.055,0),H.rotation.z=-z*(.32+it*.14),H.castShadow=!0,y.add(H)}f.add(y)});const U=new ye(.76,1.32,6,12);U.translate(0,-.66,0);const O=new ot({color:e,roughness:.52,metalness:.15,side:Qt}),V=new I(U,O);V.position.set(0,1.68,-.19),V.castShadow=!0,V.userData.basePos=U.attributes.position.array.slice(),f.add(V);const k=z=>{const y=new Ut;y.position.set(z*(c?.3:.35),1.64,0);const it=new I(new Bt(.072,.062,.32,10),m);it.position.y=-.16,it.castShadow=!0,y.add(it);const H=new I(new Bt(.068,.056,.3,10),u);H.position.y=-.45,H.castShadow=!0,y.add(H);const pt=new I(new Jt(.066,.015,6,14),v);pt.rotation.x=Math.PI/2,pt.position.y=-.34,y.add(pt);const dt=new I(new De(.058,10,10),p);return dt.position.y=-.63,y.add(dt),y},ht=k(-1),ft=k(1);f.add(ht,ft);const yt=new I(new Bt(.072,.082,.14,10),p);yt.position.y=1.75,f.add(yt);const St=new Ut;St.position.set(0,1.98,0);const Tt=yg({skinTone:a,eyeColor:r,hairColor:i}),Z=new ot({map:Tt,roughness:.45}),rt=new I(new De(.215,24,24),Z);rt.rotation.y=-Math.PI/2,rt.scale.set(.95,1.04,.96),rt.castShadow=!0,St.add(rt);const ut=new I(new De(.232,18,16,0,Math.PI*2,0,Math.PI*.62),g);ut.position.set(0,.025,-.015),ut.rotation.x=-.18,ut.castShadow=!0,St.add(ut),[-.55,-.28,0,.28,.55].forEach((z,y)=>{const it=new I(new Xt(.055,.22+y%2*.04,6),g);it.position.set(Math.sin(z)*.17,.07,Math.cos(z)*.18),it.rotation.x=Math.PI+.16,it.rotation.z=-z*.45,St.add(it)}),[-1,1].forEach(z=>{const y=new I(new Xt(.062,c?.44:.3,7),g);y.position.set(z*.19,c?-.1:-.04,.05),y.rotation.x=Math.PI,y.rotation.z=z*.12,St.add(y)});const B=new Ut;B.position.set(0,.02,-.21);const tt=new I(new Jt(.055,.016,8,14),v);B.add(tt);const nt=c?4:2;for(let z=0;z<nt;z++){const y=(z-(nt-1)/2)*.085,it=new I(new Xt(c?.09:.075,c?.72:.48,7),g);it.position.set(y,c?-.34:-.22,-.05),it.rotation.x=Math.PI-.18,it.rotation.z=y*.8,it.castShadow=!0,B.add(it)}St.add(B);const vt=new I(new Jt(.22,.014,6,24,Math.PI*.85),v);if(vt.rotation.x=Math.PI/2-.25,vt.rotation.z=Math.PI*.08,vt.position.set(0,.12,.01),St.add(vt),f.add(St),o){const z=new Ut;z.position.set(0,2.02,-.36);const y=new I(new Jt(.62,.028,10,40),new ot({color:16773299,emissive:16106818,emissiveIntensity:2.2,metalness:.8})),it=new I(new Jt(.42,.018,8,32),new ot({color:16777215,emissive:16770181,emissiveIntensity:2.4}));z.add(y,it),f.add(z),f.userData.halo=z}let j=null;if(l){j=new Ut,j.position.set(-.78,1.95,-.05);const z=new ve({map:l,transparent:!0,depthWrite:!1}),y=new Me(z);y.scale.set(.62,.62,1),j.add(y);const it=new Me(new ve({map:Rg(h),transparent:!0,blending:he,opacity:.24,depthWrite:!1}));it.scale.set(.82,.82,1),j.add(it),f.add(j)}return{group:f,leftLeg:x,rightLeg:_,leftArm:ht,rightArm:ft,cape:V,ponytailPivot:B,stoneOrb:j}}function Pg(s){const t=new Ut,e=new ot({color:s.colorHex,emissive:s.colorHex,emissiveIntensity:.95,roughness:.18,metalness:.3}),n=new ot({color:15450194,roughness:.2,metalness:.92}),i=new ot({color:2499618,roughness:.42,metalness:.65});if(s.weaponClass==="sword"){const r=new I(new Bt(.032,.036,.38,10),i),a=new I(new xe(.065,0),n);a.position.y=-.22;const o=new I(new xe(.095,0),e);o.scale.set(.9,1.2,.6),o.position.y=.22,[-1,1].forEach(m=>{const u=new I(new Xt(.075,.36,4),n);u.position.set(m*.18,.26,0),u.rotation.z=-m*1.15,t.add(u)});const c=new Ao;c.moveTo(0,0),c.lineTo(.11,.08),c.lineTo(.085,1.18),c.lineTo(0,1.48),c.lineTo(-.085,1.18),c.lineTo(-.11,.08),c.closePath();const l=new Sr(c,{depth:.03,bevelEnabled:!0,bevelThickness:.018,bevelSize:.015,bevelSegments:2});l.translate(0,.24,-.015);const h=new I(l,i);h.castShadow=!0;const f=new I(new Yt(.038,1.12,.072),e);f.position.y=.92;for(let m=0;m<3;m++){const u=new I(new xe(.04,0),n);u.position.set(Math.cos(m*2.1)*.16,1.1+m*.16,Math.sin(m*2.1)*.08),t.add(u)}t.add(r,a,o,h,f)}else if(s.weaponClass==="staff"){const r=new nn([new A(0,-.25,0),new A(.03,.45,.02),new A(-.025,1.1,-.02),new A(0,1.68,0)]),a=new I(new We(r,24,.038,10,!1),new ot({color:7360822,roughness:.72}));a.castShadow=!0;const o=new I(new Jt(.28,.032,10,32),n);o.position.y=1.94;const c=new I(new Jt(.2,.018,8,24),n);c.position.y=1.94,c.rotation.y=Math.PI/3;const l=new I(new xe(.15,0),e);l.scale.set(.75,1.45,.75),l.position.y=1.94;for(let h=0;h<6;h++){const f=h/6*Math.PI*2,m=new I(new Xt(.045,.16,4),n);m.position.set(Math.cos(f)*.3,1.94+Math.sin(f)*.3,0),m.rotation.z=f-Math.PI/2,t.add(m)}t.add(a,o,c,l)}else if(s.weaponClass==="trident"){const r=new I(new Bt(.032,.038,2.05,12),n);r.position.y=.72,r.castShadow=!0;const a=new I(new Xt(.05,.24,4),e);a.rotation.x=Math.PI,a.position.y=-.4;const o=new I(new xe(.11,0),e);o.scale.set(.8,1.35,.65),o.position.y=1.72;const c=new I(new Jt(.26,.035,8,20,Math.PI),n);c.rotation.z=Math.PI,c.position.y=1.92;const l=new I(new Xt(.068,.72,4),e);l.position.y=2.18,[-1,1].forEach(h=>{const f=new I(new Xt(.052,.52,4),e);f.position.set(h*.26,2.08,0),f.rotation.z=-h*.14,t.add(f)}),t.add(r,a,o,c,l)}else if(s.weaponClass==="bow"){const r=new nn([new A(0,.05,0),new A(.24,.38,0),new A(.18,.76,0),new A(-.08,1.02,0)]),a=new nn([new A(0,-.05,0),new A(.24,-.38,0),new A(.18,-.76,0),new A(-.08,-1.02,0)]),o=new I(new We(r,20,.044,8,!1),i),c=new I(new We(a,20,.044,8,!1),i),l=new I(new We(r,20,.022,6,!1),n);l.position.x=.03;const h=new I(new We(a,20,.022,6,!1),n);h.position.x=.03;const f=new I(new xe(.1,0),e);f.position.set(.06,0,0);const m=new I(new Bt(.012,.012,2.02,6),e);m.position.set(-.08,0,0);const u=new I(new Bt(.014,.014,.92,6),e);u.rotation.z=Math.PI/2,u.position.set(.32,0,0);const v=new I(new Xt(.052,.22,4),e);v.rotation.z=-Math.PI/2,v.position.set(.84,0,0),t.add(o,c,l,h,f,m,u,v),t.position.y=.55}else if(s.weaponClass==="hammer"){const r=new I(new Bt(.045,.052,1.78,10),i);r.position.y=.56,r.castShadow=!0;const a=new I(new Jt(.08,.022,8,16),n);a.position.y=-.36;const o=new I(new Bt(.28,.28,.88,8),new ot({color:9200185,roughness:.62,metalness:.25}));o.rotation.z=Math.PI/2,o.position.y=1.48,o.castShadow=!0;const c=new I(new Bt(.31,.31,.34,8),n);c.rotation.z=Math.PI/2,c.position.y=1.48,[-1,1].forEach(l=>{const h=new I(new Bt(.29,.31,.09,8),n);h.rotation.z=Math.PI/2,h.position.set(l*.44,1.48,0),t.add(h)}),[-1,1].forEach(l=>{const h=new I(new xe(.14,0),e);h.scale.set(1,1,.45),h.position.set(0,1.48,l*.3),t.add(h)}),t.add(r,a,o,c)}return t}let da=null,fa=null;function fh(){return da||(da=xg()),fa||(fa={green:new ot({map:Xn("green"),alphaTest:.35,side:Qt,roughness:.72,metalness:.02}),golden:new ot({map:Xn("golden"),alphaTest:.35,side:Qt,roughness:.68,metalness:.04}),blossom:new ot({map:Xn("blossom"),alphaTest:.35,side:Qt,roughness:.65,metalness:.02})}),{bark:da,leafMats:fa}}function Ig({scale:s=1,tint:t="green",withPlanter:e=!0,seed:n=0}){const{bark:i,leafMats:r}=fh(),a=new Ut;if(e){const p=new I(new Bt(1.75,1.95,.56,16),new ot({color:15656404,roughness:.42}));p.position.y=.28,p.receiveShadow=!0,p.castShadow=!0,a.add(p);const d=new I(new Jt(1.78,.09,8,24),new ot({color:15120460,roughness:.24,metalness:.85}));d.rotation.x=Math.PI/2,d.position.y=.56,a.add(d);const M=new I(new Bt(1.62,1.62,.08,16),new ot({color:4152876,roughness:.95}));M.position.y=.54,a.add(M)}const o=new ot({map:i.map,bumpMap:i.bumpMap,bumpScale:.16,roughness:.9}),c=Math.sin(n*2.3)*.42*s,l=Math.cos(n*1.7)*.38*s,h=new nn([new A(0,.4,0),new A(c*.4,1.8*s,l*.3),new A(c,3.4*s,l),new A(c*.7,4.7*s,l*.8)]),f=new I(new We(h,12,.34*s,9,!1),o);f.castShadow=!0,f.receiveShadow=!0,a.add(f);for(let p=0;p<4;p++){const d=p/4*Math.PI*2+n,M=new I(new Xt(.22*s,1*s,6),o);M.position.set(Math.cos(d)*.36*s,.65,Math.sin(d)*.36*s),M.rotation.z=-Math.cos(d)*.65,M.rotation.x=Math.sin(d)*.65,a.add(M)}const m=new Ut,u=r[t]||r.green,v=[new A(c*.7,4.8*s,l*.8)];for(let p=0;p<4;p++){const d=p/4*Math.PI*2+n*.9,M=(2.6+p%2*.7)*s,x=new A(c+Math.cos(d)*(1.85+p%2*.45)*s,(4.2+p%2*.65)*s,l+Math.sin(d)*(1.85+p%2*.45)*s);v.push(x);const _=new nn([new A(c*.6,M,l*.6),new A((c+x.x)*.55,M+.9*s,(l+x.z)*.55),x]),R=new I(new We(_,8,.14*s,7,!1),o);R.castShadow=!0,a.add(R)}const g=new ye(2.55*s,2.55*s);return v.forEach((p,d)=>{const M=d===0?12:9;for(let x=0;x<M;x++){const _=new I(g,u),R=x/M*Math.PI*2+n+d,P=(.35+x*37%10*.085)*s;_.position.set(p.x+Math.cos(R)*P,p.y+(x*19%10/10-.35)*1.15*s,p.z+Math.sin(R)*P),_.rotation.set((x*29%10/10-.5)*1.2,R+x%3*.9,(x*13%10/10-.5)*.8),_.castShadow=!0,m.add(_)}}),a.add(m),a.userData.foliage=m,a}function Lg(s=1,t=0){const{bark:e,leafMats:n}=fh(),i=new Ut,r=new ot({map:e.map,bumpMap:e.bumpMap,bumpScale:.12,roughness:.92}),a=new nn([new A(0,0,0),new A(Math.sin(t)*.6*s,2.2*s,Math.cos(t)*.5*s),new A(Math.sin(t)*1.3*s,4.6*s,Math.cos(t)*.9*s)]),o=new I(new We(a,12,.22*s,8,!1),r);o.castShadow=!0,i.add(o);const c=new Ut,l=a.getPoint(1);c.position.copy(l);const h=new ye(2.6*s,.95*s);h.translate(1.25*s,0,0);for(let f=0;f<8;f++){const m=new I(h,n.green);m.rotation.y=f/8*Math.PI*2,m.rotation.z=-.35-f%2*.18,m.rotation.x=.25,c.add(m)}return i.add(c),i.userData.foliage=c,i}function Dg(){const i=new cn(805,1320,144,18);i.rotateX(-Math.PI/2);const r=i.attributes.position,a=new Float32Array(r.count*3),o=new Ft(5406040),c=new Ft(6585750),l=new Ft(15660540),h=new Ft;for(let u=0;u<r.count;u++){const v=r.getX(u),g=r.getZ(u),p=Math.hypot(v,g),d=Math.atan2(g,v),M=Math.max(0,Math.min(1,(p-805)/515)),x=Math.sin(M*Math.PI),_=Math.sin(d*6+.4)*.5+.5,R=Math.cos(d*13-M*4.2)*.5+.5,P=Math.sin(d*25+p*.02)*.5+.5,L=x*(65+_*120+R*65+P*28);r.setY(u,L-2),L<65?h.copy(o).lerp(c,Math.max(0,L/65)):L<155?h.copy(c):h.copy(c).lerp(l,Math.min(1,(L-155)/70)),a[u*3]=h.r,a[u*3+1]=h.g,a[u*3+2]=h.b}i.setAttribute("color",new Be(a,3)),i.computeVertexNormals();const f=new ot({vertexColors:!0,roughness:.92,metalness:.02}),m=new I(i,f);return m.receiveShadow=!0,m}function Ng({waterShaderMat:s}){const t=new Ut,e=[],n=[],i=[],r=[],a=Mg();a.map.repeat.set(70,70),a.bumpMap.repeat.set(70,70);const o=new ot({map:a.map,bumpMap:a.bumpMap,bumpScale:.14,roughness:.68,metalness:.05}),c=new ot({color:14537664,roughness:.44,metalness:.06}),l=new ot({color:12892830,roughness:.65,metalness:.05}),h=new ot({color:14395444,roughness:.28,metalness:.88}),f=new ot({color:7030056,roughness:.8}),m=new ot({color:16771496,emissive:15116334,emissiveIntensity:.95}),u=[new ot({map:hs("#e8decb","#5e4028","#ffd478"),roughness:.72}),new ot({map:hs("#dfd8cc","#493c31","#ffe29c"),roughness:.72}),new ot({map:hs("#ebe0c8","#6b4728","#ffcf6e"),roughness:.72}),new ot({map:hs("#d9e3eb","#3b4a5e","#b5ecff"),roughness:.68})],v=[new ot({map:us("#9e4534","#6e2c20"),roughness:.66}),new ot({map:us("#2e587d","#1c3a54"),roughness:.62}),new ot({map:us("#3d6b4c","#254730"),roughness:.66}),new ot({map:us("#8a6230","#5c3f1c"),roughness:.65})],g=[14395444,3066993,2726143,14042422,13009734,9379116],p=new I(new cn(54.5,445,96),o);p.rotation.x=-Math.PI/2,p.position.y=-.02,p.receiveShadow=!0,t.add(p),[0,Math.PI/2].forEach(N=>{const F=new I(new ye(18,1510),o);F.rotation.x=-Math.PI/2,F.rotation.z=N,F.position.y=.01,F.receiveShadow=!0,t.add(F)});const d=new I(new cn(44.5,55.5,72),new ot({color:1066086,roughness:.8}));d.rotation.x=-Math.PI/2,d.position.y=-.68,t.add(d);const M=new I(new cn(44.8,55.2,72),s);M.rotation.x=-Math.PI/2,M.position.y=-.32,t.add(M);const x=new I(new cn(445,465,96),s);x.rotation.x=-Math.PI/2,x.position.y=-.25,t.add(x),[44.9,55.1].forEach(N=>{const F=new I(new Jt(N,.45,8,72),c);F.rotation.x=Math.PI/2,F.position.y=.08,t.add(F)}),[0,Math.PI/2,Math.PI,-Math.PI/2].forEach(N=>{const F=new Ut;F.rotation.y=N;const Y=new I(new Yt(11,.55,13.8),c);Y.position.set(0,.05,50),Y.receiveShadow=!0,F.add(Y),[-5.3,5.3].forEach(at=>{const xt=new I(new Yt(.55,1.15,13.6),c);xt.position.set(at,.65,50),F.add(xt),[44.2,50,55.8].forEach(kt=>{const _t=new I(new xe(.28,0),m);_t.position.set(at,2.5,kt),F.add(_t)})});const mt=new I(new Yt(20,.7,26),c);mt.position.set(0,.15,455),mt.receiveShadow=!0,F.add(mt),[-9.5,9.5].forEach(at=>{const xt=new I(new Yt(.8,1.5,25.5),c);xt.position.set(at,1,455),F.add(xt)}),t.add(F)});for(let N=0;N<10;N++){const F=N>=6,Y=F?455:50,mt=N/(F?4:6)*Math.PI*2+.35,at=new Ut,xt=new I(new Yt(F?3.2:2.1,.7,F?8:5.2),f);xt.position.y=.08;const kt=new I(new Yt(1.4,1,1.8),new ot({color:g[N%g.length],roughness:.7}));kt.position.set(0,.85,-.5),at.add(xt,kt),at.position.set(Math.sin(mt)*Y,-.22,Math.cos(mt)*Y),at.rotation.y=mt+Math.PI/2,t.add(at),n.push({mesh:at,angle:mt,radius:Y,speed:F?.012:.045})}[-28,28].forEach((N,F)=>{const Y=new Ut;Y.position.set(N,0,-76),Y.rotation.y=F===0?.32:-.32;const mt=new I(new Yt(18,15,14),u[1]);mt.position.y=7.5,mt.castShadow=!0,mt.receiveShadow=!0;const at=new I(new De(7.2,20,12,0,Math.PI*2,0,Math.PI*.5),v[1]);at.position.y=15.2;const xt=new I(new Xt(.55,3.8,8),h);xt.position.y=24.2,Y.add(mt,at,xt),t.add(Y),e.push({x:N,z:-76,r:10.5})});const R=[],P=[{r:78,count:20,scaleMin:1,scaleMax:1.35},{r:112,count:32,scaleMin:1,scaleMax:1.45},{r:152,count:44,scaleMin:1.05,scaleMax:1.5},{r:198,count:56,scaleMin:1,scaleMax:1.45},{r:250,count:68,scaleMin:.95,scaleMax:1.4},{r:308,count:80,scaleMin:.9,scaleMax:1.35},{r:370,count:92,scaleMin:.9,scaleMax:1.3},{r:422,count:96,scaleMin:.85,scaleMax:1.25}];let L=17;const D=()=>(L=L*16807%2147483647,(L-1)/2147483646);P.forEach((N,F)=>{for(let Y=0;Y<N.count;Y++){const mt=Y/N.count*Math.PI*2+F%2*.08,at=N.r+(D()-.5)*14,xt=Math.cos(mt)*at,kt=Math.sin(mt)*at;if(Math.abs(xt)<18||Math.abs(kt)<18||kt<-48&&kt>-108&&Math.abs(xt)<48)continue;const _t=N.scaleMin+D()*(N.scaleMax-N.scaleMin),Rt=(9+D()*5)*_t,Ot=(10+D()*8)*_t,zt=(8.5+D()*4.5)*_t,Lt=Math.atan2(-xt,-kt)+(D()-.5)*.25;R.push({x:xt,z:kt,w:Rt,h:Ot,d:zt,rotY:Lt,style:Y%4,roof:(Y+F)%4}),at<210&&e.push({x:xt,z:kt,r:Math.max(Rt,zt)*.5})}});const b=new Yt(1,1,1),S=new Xt(.78,1,4);S.rotateY(Math.PI/4);const C=new Ae;for(let N=0;N<4;N++){const F=R.filter(at=>at.style===N),Y=new ge(b,u[N],F.length),mt=new ge(S,v[N],F.length);Y.receiveShadow=!0,F.forEach((at,xt)=>{C.position.set(at.x,at.h/2,at.z),C.rotation.set(0,at.rotY,0),C.scale.set(at.w,at.h,at.d),C.updateMatrix(),Y.setMatrixAt(xt,C.matrix);const kt=4.2+xt%3*1.1;C.position.set(at.x,at.h+kt/2,at.z),C.scale.set(Math.max(at.w,at.d),kt,Math.max(at.w,at.d)),C.updateMatrix(),mt.setMatrixAt(xt,C.matrix)}),t.add(Y,mt)}const K=[];[-130,-114,-98,-82,-66,66,82,98,114,130].forEach((N,F)=>{K.push({x:N,z:-11,rot:0,c:F%5}),K.push({x:N,z:11,rot:Math.PI,c:(F+2)%5})}),[68,84,100,116].forEach((N,F)=>{K.push({x:-11,z:N,rot:Math.PI/2,c:(F+1)%5}),K.push({x:11,z:N,rot:-Math.PI/2,c:(F+3)%5})});const $=new Yt(4.4,1.1,1.6),Q=new Xt(3.3,1.2,4);Q.rotateY(Math.PI/4);const U=new ge($,f,K.length),O=new ge(Q,new ot({color:16777215,roughness:.62}),K.length),V=new Ft;K.forEach((N,F)=>{C.position.set(N.x,.55,N.z),C.rotation.set(0,N.rot,0),C.scale.set(1,1,1),C.updateMatrix(),U.setMatrixAt(F,C.matrix),C.position.set(N.x,3.4,N.z),C.updateMatrix(),O.setMatrixAt(F,C.matrix),O.setColorAt(F,V.setHex(g[N.c])),e.push({x:N.x,z:N.z,r:2.2})}),t.add(U,O);const k=new ot({color:14264380,roughness:.9}),ht=new ot({color:5214525,roughness:.9}),ft=new ye(52,34);ft.rotateX(-Math.PI/2);const yt=[];for(let N=0;N<36;N++){const F=N/36*Math.PI*2+.09,Y=530+N%3*68,mt=Math.cos(F)*Y,at=Math.sin(F)*Y;Math.abs(mt)<28||Math.abs(at)<28||yt.push({x:mt,z:at,rot:F,isWheat:N%2===0})}const St=yt.filter(N=>N.isWheat),Tt=yt.filter(N=>!N.isWheat),Z=new ge(ft,k,St.length),rt=new ge(ft,ht,Tt.length);St.forEach((N,F)=>{C.position.set(N.x,.04,N.z),C.rotation.set(0,N.rot,0),C.scale.set(1,1,1),C.updateMatrix(),Z.setMatrixAt(F,C.matrix)}),Tt.forEach((N,F)=>{C.position.set(N.x,.04,N.z),C.rotation.set(0,N.rot,0),C.scale.set(1,1,1),C.updateMatrix(),rt.setMatrixAt(F,C.matrix)}),t.add(Z,rt);const ut=new ot({color:16050898,roughness:.85,side:Qt});for(let N=0;N<12;N++){const F=N/12*Math.PI*2+.25,Y=555+N%2*85,mt=Math.cos(F)*Y,at=Math.sin(F)*Y;if(Math.abs(mt)<30||Math.abs(at)<30)continue;const xt=new Ut;xt.position.set(mt,0,at),xt.rotation.y=F+Math.PI;const kt=new I(new Bt(2.4,4.2,18,10),l);kt.position.y=9;const _t=new I(new Xt(3.2,4.5,10),v[0]);_t.position.y=20.2;const Rt=new Ut;Rt.position.set(0,15.8,2.9);for(let Ot=0;Ot<4;Ot++){const zt=new I(new ye(1.9,9.5),ut);zt.position.set(Math.cos(Ot*Math.PI/2)*4.8,Math.sin(Ot*Math.PI/2)*4.8,0),zt.rotation.z=Ot*Math.PI/2+Math.PI/2,Rt.add(zt)}xt.add(kt,_t,Rt),t.add(xt),r.push(Rt)}const lt=new ot({map:Xn("green"),alphaTest:.35,side:Qt,roughness:.72}),B=[];for(let N=0;N<260;N++){const F=D()*Math.PI*2,Y=N<80?64+D()*365:475+D()*255,mt=Math.cos(F)*Y,at=Math.sin(F)*Y;Math.abs(mt)<16||Math.abs(at)<16||B.push({x:mt,z:at,s:1+D()*.9})}const tt=new ge(new Bt(.32,.55,5.2,6),f,B.length),nt=new ye(6.2,6.2),vt=new ge(nt,lt,B.length),j=new ge(nt,lt,B.length);B.forEach((N,F)=>{C.position.set(N.x,2.6*N.s,N.z),C.rotation.set(0,F,0),C.scale.set(N.s,N.s,N.s),C.updateMatrix(),tt.setMatrixAt(F,C.matrix),C.position.set(N.x,6.2*N.s,N.z),C.rotation.set(0,F*.7,0),C.updateMatrix(),vt.setMatrixAt(F,C.matrix),C.rotation.set(0,F*.7+Math.PI/2,0),C.updateMatrix(),j.setMatrixAt(F,C.matrix)}),t.add(tt,vt,j);const z=760,y=24,it=new Bt(8.5,10.5,42,12),H=new Xt(11.2,18,12),pt=2*z*Math.sin(Math.PI/y)+4,dt=new Yt(pt,26,7),bt=new ge(it,l,y),st=new ge(H,v[1],y),E=new ge(dt,l,y);for(let N=0;N<y;N++){const F=N/y*Math.PI*2,Y=(N+1)/y*Math.PI*2,mt=(F+Y)/2;C.position.set(Math.sin(F)*z,21,Math.cos(F)*z),C.rotation.set(0,0,0),C.scale.set(1,1,1),C.updateMatrix(),bt.setMatrixAt(N,C.matrix),C.position.set(Math.sin(F)*z,51,Math.cos(F)*z),C.updateMatrix(),st.setMatrixAt(N,C.matrix),C.position.set(Math.sin(mt)*z,13,Math.cos(mt)*z),C.rotation.set(0,mt,0),C.updateMatrix(),E.setMatrixAt(N,C.matrix)}t.add(bt,st,E);const w=[{primary:15120460,accent:2893858,hair:"#dcdde4",eye:"#f5b82e",f:!1},{primary:3066993,accent:1456164,hair:"#8f623c",eye:"#22c55e",f:!0},{primary:2726143,accent:1256519,hair:"#5bc2e0",eye:"#2998ff",f:!0},{primary:14700344,accent:3019794,hair:"#7c1c16",eye:"#ff6a1a",f:!1},{primary:13009734,accent:3022354,hair:"#3b2517",eye:"#c47b2b",f:!1},{primary:16051416,accent:14395444,hair:"#f7e6b7",eye:"#f5b82e",f:!0}],X=[{type:"circle",r:16,speed:.14},{type:"circle",r:30,speed:-.09},{type:"circle",r:62,speed:.05},{type:"line",x1:60,z1:-3.5,x2:185,z2:-3.5,speed:2.6},{type:"line",x1:185,z1:3.5,x2:60,z2:3.5,speed:2.5},{type:"line",x1:-60,z1:-3.5,x2:-185,z2:-3.5,speed:2.5},{type:"line",x1:-185,z1:3.5,x2:-60,z2:3.5,speed:2.4},{type:"line",x1:-3.5,z1:60,x2:-3.5,z2:185,speed:2.4},{type:"line",x1:3.5,z1:185,x2:3.5,z2:60,speed:2.6}];for(let N=0;N<34;N++){const F=w[N%w.length],Y=Ss({primaryColor:F.primary,accentColor:F.accent,capeColor:F.primary,hairColor:F.hair,eyeColor:F.eye,isFemale:F.f}),mt=X[N%X.length],at=N/34*Math.PI*2+N*.7;t.add(Y.group),i.push({rig:Y,route:mt,phase:at,walkT:at*3})}return{cityGroup:t,colliders:e,barges:n,citizens:i,windmills:r}}function Ug(s,t){const e=Math.hypot(s,t);return t<-42&&t>-115&&Math.abs(s)<48?"Hoàng Thành Ánh Sáng • Palace Acropolis":e<44?"Quảng Trường Ngũ Hành • Central Elemental Plaza":e>=44&&e<=56?"Kênh Đào Nội Thành • Inner Imperial Canal":e>465?"Vành Đai Nông Nghiệp & Cối Xay Gió • Outer Farmlands":e>=440&&e<=465?"Đại Kênh Vành Đai • Outer Canal":s>55&&Math.abs(t)<42?"Đại Lộ Thương Mại Đông • East Grand Bazaar":s<-55&&Math.abs(t)<42?"Phố Cổ Thủ Công & Rèn Tây • West Market Quarter":t>55&&Math.abs(s)<42?"Đại Lộ Cổng Nam & Khu Dân Cư • South Metropolis":"Khu Đô Thị Đa Bộ Tộc • Outer Imperial Wards"}function Fg(s,{waterShaderMat:t,createPortalVortexShader:e}){const n=new Ut,i=[],r=[],a=[],o=[],c=[],l=[],h=[],f=Le[s],m=new Ae,u=new Ft;let v=s.charCodeAt(0)*1337+s.charCodeAt(1)*97;const g=()=>(v=v*16807%2147483647,(v-1)/2147483646),p=(B,tt)=>{const nt=Math.hypot(B,tt);if(s==="thuy"){const H=Math.hypot(B,tt-5);if(H<95)return Math.max(.2,(1-H/95)*3.8);if(H<140){const pt=(H-95)/45;return .2*(1-pt)-16.5*pt}return-16.5+Math.sin(B*.015)*Math.cos(tt*.015)*2.2}const vt=Math.max(0,Math.min(1,(nt-190)/380));if(s==="kim"){const H=(Math.sin(B*.008)*Math.cos(tt*.008)*24+Math.sin(B*.022+tt*.018)*10)*vt;return Math.max(0,Math.round(H/3.5)*3.5*.65+H*.35)}if(s==="moc")return(Math.sin(B*.006)*12+Math.cos(tt*.007)*11)*vt;if(s==="hoa")return Math.abs(Math.sin(B*.009)*Math.cos(tt*.009))*28*vt;const j=Math.hypot(B,tt+30),z=Math.hypot(B+170,tt-100),y=Math.hypot(B-160,tt+150),it=Math.min(1,Math.min(j,z,y)/115);return(Math.sin(B*.012+Math.cos(tt*.008))*16+Math.cos(tt*.015)*9)*it*vt},d=2200,M=128,x=new ye(d,d,M,M);x.rotateX(-Math.PI/2);const _=x.attributes.position,R=new Float32Array(_.count*3),P={kim:{low:7235935,mid:8880501,high:13942410},moc:{low:4754498,mid:6071884,high:3829305},thuy:{low:936558,mid:13219979,high:5219931},hoa:{low:3023134,mid:4336164,high:7024412},tho:{low:14264422,mid:13210189,high:10907445}}[s],L=new Ft(P.low),D=new Ft(P.mid),b=new Ft(P.high);for(let B=0;B<_.count;B++){const tt=_.getX(B),nt=_.getZ(B),vt=p(tt,nt);if(_.setY(B,vt),s==="thuy")vt<-6?u.copy(L):vt<1.2?u.copy(D):u.copy(b);else if(s==="tho")Math.min(Math.hypot(tt,nt+30),Math.hypot(tt+170,nt-100),Math.hypot(tt-160,nt+150))<72?u.setHex(5018693):u.copy(L).lerp(b,Math.min(1,Math.abs(vt)/22));else{const j=Math.max(0,Math.min(1,vt/28));u.copy(L).lerp(D,Math.min(1,j*2)).lerp(b,Math.max(0,j*2-1))}R[B*3]=u.r,R[B*3+1]=u.g,R[B*3+2]=u.b}x.setAttribute("color",new Be(R,3)),x.computeVertexNormals();const S=new I(x,new ot({vertexColors:!0,roughness:.88,metalness:.04}));S.receiveShadow=!0,n.add(S);const C=p(0,28),K=new Ut;K.position.set(0,C,28);const $=new ot({color:14932680,roughness:.4}),Q=new ot({color:14857020,roughness:.25,metalness:.9});[-3.2,3.2].forEach(B=>{const tt=new I(new Bt(.55,.72,7.2,10),$);tt.position.set(B,3.6,0),K.add(tt)});const U=new I(new Jt(3.25,.48,10,28,Math.PI),Q);U.position.set(0,7,0),K.add(U);const O=e(16769154),V=new I(new Ye(2.8,32),O);V.position.set(0,4,0),K.add(V),a.push({type:"portal",mat:O}),n.add(K),r.push({id:"return_capital",label:"Quay về Thánh Đô Nguyên Tố (Luminaria Sanctum)",pos:new A(0,C,28),radius:7.5,type:"return_capital"}),h.push({x:0,z:28,color:"#ffe484",label:"Cổng về Thánh Đô"});const k=new ot({color:7030056,roughness:.82}),ht=new Yt(1,1,1),ft=new Xt(.76,1,4);ft.rotateY(Math.PI/4);const yt=new De(.62,12,8,0,Math.PI*2,0,Math.PI*.5),St=({wallHex:B,accentHex:tt,winHex:nt,roofHex:vt,roofDark:j,useDomeRoof:z=!1,clusters:y=[]})=>{const it=new ot({map:hs(B,tt,nt),roughness:.72}),H=new ot({map:us(vt,j),roughness:.65}),pt=[];y.forEach(st=>{h.push({x:st.cx,z:st.cz,color:st.color||f.color,label:st.name});for(let E=0;E<st.count;E++){const w=E/st.count*Math.PI*2+g()*.35,X=st.minR+g()*(st.maxR-st.minR),N=st.cx+Math.cos(w)*X,F=st.cz+Math.sin(w)*X,Y=p(N,F),mt=8+g()*5.5,at=7.5+g()*7,xt=8+g()*5;pt.push({x:N,y:Y,z:F,w:mt,h:at,d:xt,rot:Math.atan2(st.cx-N,st.cz-F)+(g()-.5)*.4})}});const dt=new ge(ht,it,pt.length),bt=new ge(z?yt:ft,H,pt.length);dt.receiveShadow=!0,pt.forEach((st,E)=>{m.position.set(st.x,st.y+st.h/2,st.z),m.rotation.set(0,st.rot,0),m.scale.set(st.w,st.h,st.d),m.updateMatrix(),dt.setMatrixAt(E,m.matrix);const w=z?Math.max(st.w,st.d)*.6:4.2+E%3*1.1;m.position.set(st.x,st.y+st.h+(z?0:w/2),st.z),m.scale.set(Math.max(st.w,st.d),w,Math.max(st.w,st.d)),m.updateMatrix(),bt.setMatrixAt(E,m.matrix)}),n.add(dt,bt)},Tt=(B,tt,nt,vt)=>{const j=new Yt(4.4,1.1,1.6),z=new Xt(3.3,1.2,4);z.rotateY(Math.PI/4);const y=new ge(j,k,nt),it=new ge(z,new ot({color:16777215,roughness:.62}),nt);for(let H=0;H<nt;H++){const pt=Math.floor(H/6),dt=H%6,bt=B+(dt-2.5)*10.5,st=tt+(pt-1)*14,E=p(bt,st);m.position.set(bt,E+.55,st),m.rotation.set(0,pt%2===0?0:Math.PI,0),m.scale.set(1,1,1),m.updateMatrix(),y.setMatrixAt(H,m.matrix),m.position.set(bt,E+3.4,st),m.updateMatrix(),it.setMatrixAt(H,m.matrix),it.setColorAt(H,u.setHex(vt[H%vt.length]))}n.add(y,it)},Z=(B,tt,nt,vt,j,z=3)=>{const y=new ye(38,24);y.rotateX(-Math.PI/2);const it=new ge(y,new ot({color:vt,roughness:.9}),Math.ceil(nt/2)),H=new ge(y,new ot({color:j,roughness:.9}),Math.floor(nt/2));let pt=0,dt=0;for(let E=0;E<nt;E++){const w=B+(E%4-1.5)*48+(g()-.5)*10,X=tt+(Math.floor(E/4)-1.5)*36+(g()-.5)*10,N=p(w,X)+.15;m.position.set(w,N,X),m.rotation.set(0,(g()-.5)*.2,0),m.scale.set(1,1,1),m.updateMatrix(),E%2===0?it.setMatrixAt(pt++,m.matrix):H.setMatrixAt(dt++,m.matrix)}n.add(it,H);const bt=new ot({color:16050898,roughness:.85,side:Qt}),st=new ot({color:12761251,roughness:.7});for(let E=0;E<z;E++){const w=B-75+E*75,X=tt-55,N=p(w,X),F=new Ut;F.position.set(w,N,X);const Y=new I(new Bt(2.3,4,17,10),st);Y.position.y=8.5;const mt=new Ut;mt.position.set(0,15.2,2.7);for(let at=0;at<4;at++){const xt=new I(new ye(1.8,9),bt);xt.position.set(Math.cos(at*Math.PI/2)*4.5,Math.sin(at*Math.PI/2)*4.5,0),xt.rotation.z=at*Math.PI/2+Math.PI/2,mt.add(xt)}F.add(Y,mt),n.add(F),l.push(mt)}},rt=(B,tt,nt,vt,j=null)=>{const z=new ot({map:Xn(tt),alphaTest:.35,side:Qt,roughness:.72}),y=[];for(let bt=0;bt<B*2&&y.length<B;bt++){const st=g()*Math.PI*2,E=nt+g()*(vt-nt),w=Math.cos(st)*E,X=Math.sin(st)*E;j&&!j(w,X)||y.push({x:w,y:p(w,X),z:X,s:1+g()*1.4})}const it=new ge(new Bt(.35,.6,6.2,6),k,y.length),H=new ye(7.6,7.6),pt=new ge(H,z,y.length),dt=new ge(H,z,y.length);y.forEach((bt,st)=>{m.position.set(bt.x,bt.y+3.1*bt.s,bt.z),m.rotation.set(0,st,0),m.scale.set(bt.s,bt.s,bt.s),m.updateMatrix(),it.setMatrixAt(st,m.matrix),m.position.set(bt.x,bt.y+7.2*bt.s,bt.z),m.rotation.set(0,st*.7,0),m.updateMatrix(),pt.setMatrixAt(st,m.matrix),m.rotation.set(0,st*.7+Math.PI/2,0),m.updateMatrix(),dt.setMatrixAt(st,m.matrix)}),n.add(it,pt,dt)};let ut={zenith:2121912,mid:6464738,horizon:15127736,fog:14215416,fogDensity:95e-5};if(s==="kim"){ut={zenith:2381450,mid:7249092,horizon:15260088,fog:14276296,fogDensity:9e-4};const B=new Ut;B.position.set(0,0,-290);const tt=new ot({color:4538683,roughness:.65,metalness:.25}),nt=new I(new Xt(88,250,7),tt);nt.position.y=120,B.add(nt);for(let y=0;y<8;y++){const it=y/8*Math.PI*2,H=new I(new xe(12,0),y%2===0?Q:tt);H.scale.set(.7,2.5,.7),H.position.set(Math.cos(it)*76,95+y%3*32,Math.sin(it)*76),B.add(H),a.push({type:"float",mesh:H,baseY:H.position.y,phase:y})}n.add(B),h.push({x:0,z:-290,color:"#f5c542",label:"Đỉnh Đá Mẹ"}),St({wallHex:"#d4cec2",accentHex:"#3d372e",winHex:"#ffe082",roofHex:"#635c4e",roofDark:"#3d3830",clusters:[{name:"Khu Thương Nghiệp Đá",cx:130,cz:40,minR:22,maxR:115,count:42},{name:"Làng Khai Khoáng Quặng Vàng",cx:-155,cz:-140,minR:20,maxR:105,count:34},{name:"Làng Nông Nghiệp Ruộng Bậc Thang",cx:-175,cz:135,minR:25,maxR:115,count:32},{name:"Làng Đá Ngoại Ô",cx:210,cz:-175,minR:25,maxR:130,count:34}]}),Tt(120,40,18,[16106818,8747107,13934630,4933181]),Z(-185,145,16,14264380,9412166,3);const vt=new xe(3.2,0),j=new ot({color:16106818,emissive:14261030,emissiveIntensity:.75,metalness:.85,roughness:.2}),z=new ge(vt,j,55);for(let y=0;y<55;y++){const it=-155+(g()-.5)*190,H=-145+(g()-.5)*190;m.position.set(it,p(it,H)+2.2,H),m.rotation.set(g(),g(),g()),m.scale.set(.7,1.8+g(),.7),m.updateMatrix(),z.setMatrixAt(y,m.matrix)}n.add(z),rt(180,"golden",140,750)}else if(s==="moc"){ut={zenith:1927344,mid:6863072,horizon:14676690,fog:13954008,fogDensity:85e-5};const B=new Ut;B.position.set(0,0,-280);const tt=new I(new Bt(16,34,175,16),new ot({color:6045222,roughness:.88}));tt.position.y=85,B.add(tt);const nt=new ot({map:Xn("green"),alphaTest:.3,side:Qt,roughness:.65}),vt=new ye(92,92);for(let z=0;z<36;z++){const y=z/36*Math.PI*2,it=22+z%4*24,H=new I(vt,nt);H.position.set(Math.cos(y)*it,155+z%4*18,Math.sin(y)*it),H.rotation.set((z%3-1)*.45,y,0),B.add(H)}n.add(B),h.push({x:0,z:-280,color:"#2ecc71",label:"Cây Thế Giới"});const j=new I(new ye(52,1600),t);j.rotation.x=-Math.PI/2,j.rotation.z=.28,j.position.set(205,.35,-80),n.add(j),St({wallHex:"#e6eadb",accentHex:"#4f3a24",winHex:"#bbf7d0",roofHex:"#2f7a44",roofDark:"#1c4f2a",clusters:[{name:"Làng Dưới Tán Cây Thế Giới",cx:0,cz:-140,minR:35,maxR:110,count:38},{name:"Chợ Thương Nghiệp Thảo Mộc",cx:140,cz:45,minR:22,maxR:105,count:34},{name:"Vùng Nông Nghiệp Thảo Nguyên",cx:-175,cz:120,minR:25,maxR:120,count:32},{name:"Làng Ngư Nghiệp Ven Sông Ngọc",cx:185,cz:-150,minR:22,maxR:95,count:28}]}),Tt(140,45,18,[3066993,8843180,15120460,1096065]),Z(-185,130,20,6469702,13939263,4),rt(420,"green",90,820),rt(140,"blossom",110,680)}else if(s==="thuy"){ut={zenith:1006504,mid:4563941,horizon:12774655,fog:12379903,fogDensity:8e-4};const B=new I(new ye(2200,2200),t);B.rotation.x=-Math.PI/2,B.position.y=0,n.add(B);const tt=p(12,-14),nt=new Ut;nt.position.set(12,tt,-14);const vt=new I(new Bt(.45,.75,5.5,10),k);vt.position.y=2.75;const j=new I(new De(3.2,16,12),new ot({color:3718648,emissive:165063,emissiveIntensity:.65,roughness:.4}));j.position.y=6.2,nt.add(vt,j);const z=new ot({color:8246268,emissive:3718648,emissiveIntensity:1.8});for(let N=0;N<6;N++){const F=N/6*Math.PI*2,Y=new I(new De(.35,12,12),z);Y.position.set(Math.cos(F)*2.1,4.8+N%2*.6,Math.sin(F)*2.1),nt.add(Y),a.push({type:"float",mesh:Y,baseY:Y.position.y,phase:N})}n.add(nt),r.push({id:"miracle_fruit_tree",label:"Ăn Trái Thần Kì (Hô hấp & đi dưới đáy đại dương!)",pos:new A(12,tt,-14),radius:6.5,type:"miracle_fruit"}),h.push({x:12,z:-14,color:"#38bdf8",label:"Cây Trái Thần Kì"}),St({wallHex:"#e4eff5",accentHex:"#255273",winHex:"#7dd3fc",roofHex:"#1f6ba6",roofDark:"#124269",useDomeRoof:!0,clusters:[{name:"Làng Ngư Nghiệp Đảo Cánh Cổng",cx:52,cz:26,minR:12,maxR:48,count:22},{name:"Hải Đô Dưới Đáy Biển (Oceana)",cx:0,cz:-255,minR:32,maxR:130,count:55},{name:"Chợ Ngọc Trai & Hải Sản Biển Sâu",cx:-115,cz:-210,minR:18,maxR:75,count:28},{name:"Trang Trại Tảo & Ngọc Trai Biển",cx:135,cz:-230,minR:20,maxR:85,count:26}]}),Tt(-85,-205,18,[2726143,3718648,16020150,8246268]);const y=new Yt(3.2,1.1,7.6),it=new Xt(2.6,5.5,3),H=new ge(y,k,24),pt=new ge(it,new ot({color:16054524,roughness:.8}),24);for(let N=0;N<24;N++){const F=N/24*Math.PI*2,Y=112+N%4*28,mt=Math.cos(F)*Y,at=Math.sin(F)*Y+5;m.position.set(mt,.3,at),m.rotation.set(0,F+1.2,0),m.scale.set(1,1,1),m.updateMatrix(),H.setMatrixAt(N,m.matrix),m.position.set(mt,3.6,at),m.updateMatrix(),pt.setMatrixAt(N,m.matrix)}n.add(H,pt);const dt=new I(new xe(26,2),new ot({color:8246268,emissive:165063,emissiveIntensity:.9,roughness:.15,metalness:.3}));dt.scale.set(1,1.8,1),dt.position.set(0,12,-295),n.add(dt),h.push({x:0,z:-295,color:"#2998ff",label:"Hải Đô Dưới Biển"});const bt=new Xt(3.2,18,6),st=new ot({color:16777215,roughness:.6}),E=new ge(bt,st,180),w=[16020150,3718648,3003583,10980346,16478597];for(let N=0;N<180;N++){const F=(g()-.5)*780,Y=-155-g()*520,mt=p(F,Y);m.position.set(F,mt+7,Y),m.rotation.set((g()-.5)*.3,g()*6,(g()-.5)*.3),m.scale.set(.6+g()*1.4,.6+g()*1.8,.6+g()*1.4),m.updateMatrix(),E.setMatrixAt(N,m.matrix),E.setColorAt(N,u.setHex(w[N%w.length]))}n.add(E);const X=new le({color:8246268});for(let N=0;N<40;N++){const F=new I(new Xt(.42,1.6,4),X);F.rotation.x=Math.PI/2,n.add(F),c.push({mesh:F,cx:(g()-.5)*260,cz:-245+(g()-.5)*220,r:18+g()*55,y:-12+g()*9,phase:g()*Math.PI*2,speed:.4+g()*.5})}}else if(s==="hoa"){ut={zenith:3872804,mid:9384994,horizon:15898187,fog:8009766,fogDensity:95e-5};const B=-340,tt=new ot({color:2365205,roughness:.88}),nt=new le({color:16734751}),vt=new I(new Xt(125,240,14),tt);vt.position.set(0,110,B);const j=new I(new Ye(32,20),nt);j.rotation.x=-Math.PI/2,j.position.set(0,229,B),n.add(vt,j);for(let y=0;y<5;y++){const it=y/5*Math.PI*2-Math.PI/2,H=Math.cos(it)*230,pt=B+Math.sin(it)*230,dt=new I(new Xt(82,165,12),tt);dt.position.set(H,76,pt);const bt=new I(new Ye(18,16),nt);bt.rotation.x=-Math.PI/2,bt.position.set(H,158,pt),n.add(dt,bt)}h.push({x:0,z:B,color:"#ff4733",label:"Ngũ Hỏa Sơn"});const z=new I(new ye(24,650),nt);z.rotation.x=-Math.PI/2,z.rotation.z=.4,z.position.set(-190,.25,-240),n.add(z),St({wallHex:"#4a3531",accentHex:"#1f1210",winHex:"#ff944d",roofHex:"#9c2419",roofDark:"#5e130d",clusters:[{name:"Thị Trấn Chân Núi Lửa",cx:0,cz:-70,minR:32,maxR:115,count:40},{name:"Khu Thương Nghiệp & Xưởng Rèn Lửa",cx:145,cz:50,minR:22,maxR:110,count:38},{name:"Vùng Nông Nghiệp Đất Đỏ Bazan",cx:-175,cz:125,minR:24,maxR:115,count:32},{name:"Trạm Thương Đoàn Dung Nham",cx:-135,cz:-135,minR:20,maxR:95,count:28}]}),Tt(140,50,18,[16729907,16347926,16096779,10033947]),Z(-180,135,16,10242605,6064696,2)}else if(s==="tho"){ut={zenith:2386088,mid:7581916,horizon:15912864,fog:15126440,fogDensity:85e-5},[{x:0,z:-30,r:44,label:"Đại Ốc Đảo Hoàng Kim"},{x:-170,z:100,r:34,label:"Ốc Đảo Chăn Nuôi"},{x:160,z:-150,r:36,label:"Hồ Ngư Nghiệp Sa Mạc"}].forEach(H=>{const pt=new I(new Ye(H.r,32),t);pt.rotation.x=-Math.PI/2,pt.position.set(H.x,p(H.x,H.z)+.15,H.z),n.add(pt),h.push({x:H.x,z:H.z,color:"#14b8a6",label:H.label})});const tt=new I(new Xt(68,120,4),new ot({color:12091460,roughness:.72}));tt.rotation.y=Math.PI/4,tt.position.set(0,58,-245),n.add(tt),h.push({x:0,z:-245,color:"#c68346",label:"Đền Đất Mẹ"}),St({wallHex:"#e3c79b",accentHex:"#784c24",winHex:"#ffe0a3",roofHex:"#c48a47",roofDark:"#8c5c28",useDomeRoof:!0,clusters:[{name:"Làng Du Mục Ốc Đảo Hoàng Kim",cx:0,cz:-105,minR:35,maxR:105,count:38},{name:"Đại Chợ Thương Đoàn Sa Mạc",cx:155,cz:55,minR:22,maxR:110,count:36},{name:"Khu Chăn Nuôi & Nông Trại Ốc Đảo",cx:-175,cz:100,minR:38,maxR:120,count:32},{name:"Làng Đánh Cá Hồ Ốc Đảo",cx:160,cz:-150,minR:40,maxR:105,count:26}]}),Tt(150,55,18,[1357990,14261074,15120460,10372404]),Z(-180,145,16,7250754,14267221,2);const nt=new Yt(1.4,.95,2.2),vt=new Yt(.65,.65,.85),j=new ot({color:16777215,roughness:.85}),z=new ge(nt,j,45),y=new ge(vt,j,45),it=[16116694,13212776,9397049,15127992];for(let H=0;H<45;H++){const pt=g()*Math.PI*2,dt=38+g()*78,bt=-170+Math.cos(pt)*dt,st=100+Math.sin(pt)*dt,E=p(bt,st),w=g()*Math.PI*2,X=u.setHex(it[H%it.length]);m.position.set(bt,E+.9,st),m.rotation.set(0,w,0),m.scale.set(1,1,1),m.updateMatrix(),z.setMatrixAt(H,m.matrix),z.setColorAt(H,X),m.position.set(bt+Math.sin(w)*1.25,E+1.45,st+Math.cos(w)*1.25),m.updateMatrix(),y.setMatrixAt(H,m.matrix),y.setColorAt(H,X)}n.add(z,y),rt(210,"green",35,360,(H,pt)=>Math.min(Math.hypot(H,pt+30),Math.hypot(H+170,pt-100),Math.hypot(H-160,pt+150))<98)}(dg[s]||[]).forEach(B=>{const tt=p(B.pos.x,B.pos.z),nt=Ss({primaryColor:B.color,accentColor:B.accent,capeColor:B.color,hairColor:B.hairColor,eyeColor:B.eyeColor,isFemale:B.id.includes("priestess")||B.id.includes("farmer")||B.id.includes("keeper")||B.id.includes("merchant")||B.id.includes("bazaar")});nt.group.position.set(B.pos.x,tt,B.pos.z),nt.group.lookAt(0,tt,10);const vt=new I(new xe(.32,0),new ot({color:16774084,emissive:f.colorHex,emissiveIntensity:1.4}));vt.position.y=3.1,nt.group.add(vt),a.push({type:"float",mesh:vt,baseY:3.1,phase:B.pos.x}),n.add(nt.group),r.push({id:B.id,label:`Trò chuyện với ${B.name}`,pos:new A(B.pos.x,tt,B.pos.z),radius:5.5,type:"npc",npc:B}),h.push({x:B.pos.x,z:B.pos.z,color:"#ffffff",isNPC:!0})});for(let B=0;B<24;B++){const tt=Ss({primaryColor:f.colorHex,accentColor:f.accentDark?parseInt(f.accentDark.replace("#","0x")):2500134,capeColor:f.colorHex,hairColor:f.hairColor,eyeColor:f.eyeColor,skinTone:f.skinTone,isFemale:B%2===1}),nt=B/24*Math.PI*2,vt=s==="thuy"?B<12?25+B%4*14:45+B%5*20:45+B%6*32,j=s==="thuy"&&B>=12?-240:0;n.add(tt.group),o.push({rig:tt,centerZ:j,r:vt,phase:nt,speed:(B%2===0?1:-1)*(.04+B%3*.02),walkT:B})}return{root:n,getHeight:p,colliders:i,interactables:r,animatedObjects:a,villagers:o,swimmingFish:c,windmills:l,poiMarkers:h,skyConfig:ut,boundaryRadius:960,spawnPos:new A(0,p(0,12),12),info:{viName:f.kingdom.shortName.toUpperCase(),enName:f.kingdom.enName.toUpperCase(),subtitle:`${f.kingdom.landmark} • Lãnh Địa ${f.name}`}}}let rr=null;function Bg(){if(rr)return rr;const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createLinearGradient(16,64,112,64);e.addColorStop(0,"#166534"),e.addColorStop(.55,"#4ade80"),e.addColorStop(1,"#dcfce7"),t.fillStyle=e,t.beginPath(),t.moveTo(14,64),t.quadraticCurveTo(64,14,114,64),t.quadraticCurveTo(64,114,14,64),t.closePath(),t.fill();const n=new be(s);n.colorSpace=ae;const i=document.createElement("canvas");i.width=i.height=128;const r=i.getContext("2d"),a=r.createRadialGradient(54,48,4,64,64,50);a.addColorStop(0,"rgba(255,255,255,0.96)"),a.addColorStop(.4,"rgba(125,211,252,0.85)"),a.addColorStop(1,"rgba(14,116,204,0)"),r.fillStyle=a,r.beginPath(),r.arc(64,64,50,0,Math.PI*2),r.fill();const o=new be(i);o.colorSpace=ae;const c=(l,h)=>{const f=document.createElement("canvas");f.width=f.height=192;const m=f.getContext("2d");for(let v=0;v<10;v++){const g=v/10*Math.PI*2,p=96+Math.cos(g)*18,d=96+Math.sin(g)*18,M=m.createRadialGradient(p,d,4,p,d,56);M.addColorStop(0,l),M.addColorStop(1,h),m.fillStyle=M,m.beginPath(),m.arc(p,d,56,0,Math.PI*2),m.fill()}const u=new be(f);return u.colorSpace=ae,u};return rr={leafTex:n,leafClusterTex:Xn("green"),dropletTex:o,firePuffTex:c("rgba(255,145,40,0.85)","rgba(190,25,8,0)"),sandPuffTex:c("rgba(210,148,82,0.78)","rgba(110,68,28,0)"),glowTex:Wn("#ffffff","#ffe49c","rgba(0,0,0,0)")},rr}function pa(s=1){const t=new Ut,e=new ot({color:16106818,emissive:14261030,emissiveIntensity:.9,metalness:.9,roughness:.18}),n=new ot({color:2893600,emissive:9397780,emissiveIntensity:.45,metalness:.7,roughness:.28}),i=new I(new Bt(.04*s,.045*s,.4*s,6),n);i.position.y=-.22*s;const r=new I(new Yt(.55*s,.1*s,.12*s),e),a=new I(new Yt(.18*s,1.5*s,.05*s),n);a.position.y=.78*s;const o=new I(new Yt(.06*s,1.48*s,.07*s),e);o.position.y=.78*s;const c=new I(new Xt(.11*s,.38*s,4),e);return c.position.y=1.72*s,t.add(i,r,a,o,c),t}function ma(s=1){const t=new Ut,e=new ot({color:16738842,emissive:16726784,emissiveIntensity:1.5,roughness:.2}),n=new le({color:16774064}),i=new I(new Bt(.024*s,.024*s,1.45*s,6),e),r=new I(new Xt(.1*s,.36*s,4),n);r.position.y=.85*s;for(let a=0;a<3;a++){const o=new I(new Yt(.02*s,.34*s,.18*s),e),c=a/3*Math.PI*2;o.position.set(Math.cos(c)*.06*s,-.58*s,Math.sin(c)*.06*s),o.rotation.y=c,t.add(o)}return t.add(i,r),t}function il(s=1){const t=new Ut,e=new ot({color:4906624,emissive:2278750,emissiveIntensity:.75,roughness:.3,side:Qt}),n=new ot({color:14285213,emissive:8843180,emissiveIntensity:1.1}),i=new I(new De(.22*s,10,10),n);i.position.y=.18*s,t.add(i);for(let r=0;r<2;r++){const a=r===0?6:8;for(let o=0;o<a;o++){const c=o/a*Math.PI*2+r*.4,l=new I(new Xt(.18*s,.68*s,4),r===0?n:e);l.scale.set(1,1,.3),l.position.set(Math.cos(c)*(.28+r*.22)*s,.24*s,Math.sin(c)*(.28+r*.22)*s),l.rotation.y=-c+Math.PI/2,l.rotation.x=.55+r*.42,t.add(l)}}return t}function sl(s=8843180){const t=new Ut,e=new le({color:s,side:Qt,transparent:!0,opacity:.9,blending:he}),n=new Ye(.18,5);n.translate(.16,0,0);const i=new I(n,e),r=new I(n,e);return r.rotation.y=Math.PI,t.add(i,r),t.userData.leftW=i,t.userData.rightW=r,t}function rl(s=1){const t=new Ut,e=new ot({color:3718648,emissive:165063,emissiveIntensity:1.25,roughness:.12,metalness:.25,transparent:!0,opacity:.92}),n=new I(new Bt(.05*s,.06*s,2.2*s,8),e),i=new I(new Jt(.4*s,.06*s,8,16,Math.PI),e);i.rotation.z=Math.PI,i.position.y=1.35*s;const r=new I(new Xt(.11*s,1.05*s,4),e);return r.position.y=1.75*s,[-1,1].forEach(a=>{const o=new I(new Xt(.08*s,.78*s,4),e);o.position.set(a*.4*s,1.62*s,0),t.add(o)}),t.add(n,i,r),t}function Og({scene:s,vfxEffects:t,element:e,skillIdx:n,playerPos:i,playerFacing:r}){const a=Bg(),o=new A(Math.sin(r),0,Math.cos(r)),c=new A(o.z,0,-o.x),l=i.clone().add(new A(0,1.3,0)),h=(u,v,g)=>{s.add(u),t.push({mesh:u,age:0,maxAge:v,update:g})},f=(u,v,g,p=.14)=>{const d=new I(new cn(.45,.95,40),new le({color:u,transparent:!0,opacity:.85,blending:he,side:Qt}));d.rotation.x=-Math.PI/2,d.position.set(i.x,i.y+p,i.z),h(d,g,(M,x,_)=>{const R=1+x/_*v;d.scale.set(R,R,1),d.material.opacity=Math.max(0,.85*(1-x/_))})},m=e.id;if(m==="kim"){if(n===0){const u=new Ut,v=new I(new Jt(1.5,.11,8,28,Math.PI*.82),new ot({color:16770180,emissive:16106818,emissiveIntensity:1.4,metalness:.9})),g=new I(new Jt(1.36,.05,6,24,Math.PI*.78),new le({color:16777215}));u.add(v,g),u.rotation.set(Math.PI/2-.18,r-Math.PI*.41,.25),u.position.copy(l).addScaledVector(o,.8),h(u,.55,(p,d,M)=>{u.position.addScaledVector(o,20*p),u.scale.setScalar(1+d/M*.9)})}else if(n===1)for(let u=0;u<5;u++){const v=(u-2)*.22,g=new A(Math.sin(r+v),0,Math.cos(r+v)).normalize(),p=pa(.72);p.position.copy(l).addScaledVector(c,(u-2)*.3),p.lookAt(p.position.clone().add(g)),p.rotateX(Math.PI/2),h(p,.85,(d,M,x)=>{p.position.addScaledVector(g,22*d),p.rotateY(d*12),M>x*.7&&p.scale.setScalar(Math.max(.01,(x-M)/(x*.3)))})}else if(n===2){const u=new Ut,v=new Ao;v.moveTo(0,.48),v.lineTo(.32,.32),v.lineTo(.24,-.25),v.lineTo(0,-.52),v.lineTo(-.24,-.25),v.lineTo(-.32,.32),v.closePath();const g=new Sr(v,{depth:.08,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03}),p=new ot({color:3880236,emissive:10055701,emissiveIntensity:.55,metalness:.75,roughness:.3}),d=new ot({color:16106818,emissive:16106818,emissiveIntensity:1,metalness:.92});for(let M=0;M<6;M++){const x=M/6*Math.PI*2,_=new I(g,M%2===0?p:d);_.position.set(Math.cos(x)*1.65,1.38,Math.sin(x)*1.65),_.lookAt(0,1.38,0),u.add(_)}h(u,4,(M,x,_)=>{u.position.copy(i),u.rotation.y+=M*2.8,x>_-.5&&u.scale.setScalar(Math.max(.01,(_-x)/.5))})}else if(n===3){f(16106818,9.5,1.1);for(let u=0;u<8;u++){const v=u/8*Math.PI*2,g=pa(1.55);g.position.set(i.x+Math.cos(v)*4.2,i.y-2.6,i.z+Math.sin(v)*4.2),g.rotation.y=-v,g.rotation.z=.16,h(g,1.65,(p,d,M)=>{const x=d/M;x<.2?g.position.y=i.y-2.6+x/.2*3.5:x>.75&&(g.position.y=i.y+.9-(x-.75)/.25*3.5)})}}else{f(16106818,13,1.8);const u=new I(new Jt(6.5,.16,10,48),new le({color:16770180,transparent:!0,opacity:.9,blending:he}));u.rotation.x=Math.PI/2,u.position.set(i.x,i.y+13.5,i.z),h(u,2.2,(v,g,p)=>{u.rotation.z+=v*2.5,u.material.opacity=Math.max(0,.9*(1-g/p))});for(let v=0;v<18;v++){const g=v/18*Math.PI*2,p=2+v%3*2.2,d=pa(1.35);d.rotation.x=Math.PI,d.position.set(i.x+Math.cos(g)*p,i.y+13.5+v%4*2.4,i.z+Math.sin(g)*p);const M=v%6*.08;h(d,2.1,(x,_,R)=>{_<M||(d.position.y=Math.max(i.y+1.85,d.position.y-28*x),_>R-.4&&d.scale.setScalar(Math.max(.01,(R-_)/.4)))})}}return}if(m==="moc"){if(n===0)for(let u=0;u<12;u++){const v=new Me(new ve({map:a.leafTex,transparent:!0,depthWrite:!1}));v.scale.set(.55,.55,1),v.position.copy(l);const g=u*.55;h(v,.72,(p,d,M)=>{const x=d*19,_=d*14+g;v.position.copy(l).addScaledVector(o,x).addScaledVector(c,Math.cos(_)*.55),v.position.y+=Math.sin(_)*.45,v.material.opacity=Math.max(0,1-d/M)})}else if(n===1){const u=new ot({color:2001468,emissive:1409085,emissiveIntensity:.65,roughness:.65}),v=new Ut;v.position.set(i.x,i.y+.12,i.z),v.rotation.y=r;for(let g=0;g<3;g++){const p=(g-1)*.85,d=[];for(let x=0;x<=14;x++){const _=x*.75;d.push(new A(p+Math.sin(x*.85+g)*.55,.2+Math.abs(Math.sin(x*.5))*.85,_))}const M=new I(new We(new nn(d),32,.11,7,!1),u);v.add(M);for(let x=2;x<=12;x+=2){const _=new Me(new ve({map:a.leafTex,transparent:!0,depthWrite:!1}));_.scale.set(.75,.75,1),_.position.copy(d[x]).add(new A(0,.25,0)),v.add(_)}}v.scale.set(1,1,.05),h(v,1.5,(g,p,d)=>{const M=p/d,x=M<.28?M/.28:M>.75?Math.max(.01,(1-M)/.25):1;v.scale.set(1,x,Math.max(.05,x))})}else if(n===2){const u=new Ut,v=il(1.65);u.add(v);const g=[];for(let p=0;p<8;p++){const d=sl(p%2===0?8843180:16707722),M=p/8*Math.PI*2;d.position.set(Math.cos(M)*1.55,.8+p%3*.55,Math.sin(M)*1.55),u.add(d),g.push({mesh:d,a:M,baseY:d.position.y,phase:p})}h(u,3.8,(p,d,M)=>{u.position.copy(i),v.rotation.y+=p*1.2;for(const x of g){const _=x.a+d*2.2;x.mesh.position.set(Math.cos(_)*1.6,x.baseY+Math.sin(d*4+x.phase)*.28,Math.sin(_)*1.6),x.mesh.rotation.y=-_;const R=Math.sin(d*18+x.phase)*.75;x.mesh.userData.leftW.rotation.y=R,x.mesh.userData.rightW.rotation.y=Math.PI-R}d>M-.5&&u.scale.setScalar(Math.max(.01,(M-d)/.5))})}else if(n===3){f(3066993,10,1.8);const u=new Ut;u.position.copy(i);for(let g=0;g<8;g++){const p=g/8*Math.PI*2,d=il(1.25);d.position.set(Math.cos(p)*4,.05,Math.sin(p)*4),u.add(d)}const v=[];for(let g=0;g<18;g++){const p=new Me(new ve({map:a.leafTex,transparent:!0,depthWrite:!1}));p.scale.set(.65,.65,1),u.add(p),v.push({sp:p,a:g/18*Math.PI*2,r:2.2+g%3*1.1})}h(u,2.4,(g,p,d)=>{const M=p/d,x=M<.2?M/.2:M>.8?Math.max(.01,(1-M)/.2):1;u.scale.setScalar(x);for(const _ of v){const R=_.a+p*2.6;_.sp.position.set(Math.cos(R)*_.r,.4+(p*2.2+_.a)%3.2,Math.sin(R)*_.r)}})}else{f(4906624,13,2.2);const u=new Ut;u.position.copy(i).addScaledVector(o,-1.6);const v=new ot({color:8843180,emissive:2278750,emissiveIntensity:.9,roughness:.3,transparent:!0,opacity:.92}),g=new nn([new A(0,0,0),new A(.4,3.2,.2),new A(-.2,6.8,-.1),new A(0,10.2,0)]);u.add(new I(new We(g,18,.68,10,!1),v));const p=new le({map:a.leafClusterTex,alphaTest:.25,side:Qt,transparent:!0,opacity:.95}),d=new ye(5.8,5.8);for(let x=0;x<18;x++){const _=x/18*Math.PI*2,R=1.2+x%3*1.65,P=new I(d,p);P.position.set(Math.cos(_)*R,9.2+x%3*1.1,Math.sin(_)*R),P.rotation.set((x%3-1)*.4,_,0),u.add(P)}const M=[];for(let x=0;x<14;x++){const _=sl(x%2===0?8843180:16638023);u.add(_),M.push({mesh:_,a:x/14*Math.PI*2,r:2.5+x%4*1.3,y:1.5+x%5*1.6})}u.scale.set(.1,.05,.1),h(u,3,(x,_,R)=>{const P=_/R,L=P<.22?P/.22:P>.78?Math.max(.01,(1-P)/.22):1;u.scale.set(L,L,L),u.rotation.y+=x*.25;for(const D of M){const b=D.a+_*1.8;D.mesh.position.set(Math.cos(b)*(D.r+_*1.1),D.y+Math.sin(_*4+D.a)*.5,Math.sin(b)*(D.r+_*1.1));const S=Math.sin(_*18+D.a)*.8;D.mesh.userData.leftW.rotation.y=S,D.mesh.userData.rightW.rotation.y=Math.PI-S}})}return}if(m==="thuy"){if(n===0){const u=rl(.95);u.position.copy(l),u.lookAt(l.clone().add(o)),u.rotateX(Math.PI/2),h(u,.65,(v,g,p)=>{u.position.addScaledVector(o,21*v),u.rotateY(v*8),g>p*.7&&u.scale.setScalar(Math.max(.01,(p-g)/(p*.3)))})}else if(n===1){const u=new Ut,v=new I(new Bt(1.4,1.8,3.2,16,1,!0,0,Math.PI*.9),new ot({color:959977,emissive:165063,emissiveIntensity:.8,transparent:!0,opacity:.82,side:Qt}));v.rotation.z=Math.PI/2,v.position.set(0,.9,0);const g=new I(new Bt(.28,.28,3.3,10),new le({color:14742270,transparent:!0,opacity:.9}));g.rotation.z=Math.PI/2,g.position.set(0,1.95,.9),u.add(v,g),u.position.copy(i),u.rotation.y=r,h(u,.85,(p,d,M)=>{u.position.addScaledVector(o,14*p),u.scale.set(1+d*.6,Math.max(.1,1-d/M*.5),1+d*.5)});for(let p=0;p<16;p++){const d=new Me(new ve({map:a.dropletTex,transparent:!0,depthWrite:!1}));d.scale.set(.45,.45,1),d.position.copy(i).add(new A((Math.random()-.5)*2.5,.6,(Math.random()-.5)*2.5));const M=o.clone().multiplyScalar(8+Math.random()*6).add(new A((Math.random()-.5)*4,3+Math.random()*3,(Math.random()-.5)*4));h(d,.75,(x,_,R)=>{M.y-=12*x,d.position.addScaledVector(M,x),d.material.opacity=Math.max(0,1-_/R)})}}else if(n===2){const u=new Ut,v=new I(new De(1.55,28,22),new hd({color:8246268,emissive:165063,emissiveIntensity:.45,roughness:.05,metalness:.1,transparent:!0,opacity:.34,side:Qt}));v.position.y=1.38,u.add(v);const g=new I(new Jt(1.68,.07,10,40),new ot({color:12248829,emissive:3718648,emissiveIntensity:1}));g.position.y=1.38,g.rotation.x=Math.PI/2.4,u.add(g);for(let p=0;p<12;p++){const d=new Me(new ve({map:a.dropletTex,transparent:!0,depthWrite:!1}));d.scale.set(.32,.32,1);const M=p/12*Math.PI*2;d.position.set(Math.cos(M)*1.65,.8+p%3*.55,Math.sin(M)*1.65),u.add(d)}h(u,3.8,(p,d,M)=>{u.position.copy(i),u.rotation.y+=p*2.2,g.rotation.z+=p*3.5,d>M-.5&&u.scale.setScalar(Math.max(.01,(M-d)/.5))})}else if(n===3){f(3718648,10,1.5);const u=new Ut;u.position.copy(i);const v=new I(new Bt(4.5,1.3,4.2,28,1,!0),new ot({color:959977,emissive:223649,emissiveIntensity:.9,transparent:!0,opacity:.52,side:Qt}));v.position.y=2.1,u.add(v);for(let g=0;g<2;g++){const p=[];for(let d=0;d<=24;d++){const M=d/24,x=M*Math.PI*4+g*Math.PI,_=1.4+M*3.2;p.push(new A(Math.cos(x)*_,M*4.4,Math.sin(x)*_))}u.add(new I(new We(new nn(p),40,.16,8,!1),new le({color:12248829,transparent:!0,opacity:.85})))}h(u,1.9,(g,p,d)=>{u.rotation.y+=g*5.2;const M=p/d,x=M<.2?M/.2:M>.75?Math.max(.01,(1-M)/.25):1;u.scale.set(x,x,x)})}else{for(let v=0;v<3;v++)f(3718648,10+v*4,1.5+v*.25,.2+v*.6);const u=rl(4.2);u.position.set(i.x,i.y-4,i.z),h(u,2.3,(v,g,p)=>{const d=g/p;u.position.y=d<.25?i.y-4+d/.25*9.5:i.y+5.5,u.rotation.y+=v*2.2,d>.78&&u.scale.setScalar(Math.max(.01,(1-d)/.22))});for(let v=0;v<28;v++){const g=new Me(new ve({map:a.dropletTex,transparent:!0,depthWrite:!1}));g.scale.set(.65,.65,1);const p=v/28*Math.PI*2;g.position.set(i.x+Math.cos(p)*2.2,i.y+.5,i.z+Math.sin(p)*2.2);const d=new A(Math.cos(p)*5.5,9+v%4*2.5,Math.sin(p)*5.5);h(g,1.6,(M,x,_)=>{d.y-=11*M,g.position.addScaledVector(d,M),g.material.opacity=Math.max(0,1-x/_)})}}return}if(m==="hoa"){if(n===0){const u=ma(1.2);u.position.copy(l),u.lookAt(l.clone().add(o)),u.rotateX(Math.PI/2),h(u,.65,v=>{u.position.addScaledVector(o,28*v),u.rotateY(v*14)})}else if(n===1)for(let u=-1;u<=1;u++){const v=new A(Math.sin(r+u*.26),.02,Math.cos(r+u*.26)).normalize(),g=ma(1.3),p=new Me(new ve({map:a.firePuffTex,transparent:!0,blending:he,depthWrite:!1}));p.scale.set(1.2,1.2,1),g.add(p),g.position.copy(l),g.lookAt(l.clone().add(v)),g.rotateX(Math.PI/2),h(g,.85,(d,M,x)=>{g.position.addScaledVector(v,24*d),M>x*.75&&g.scale.setScalar(Math.max(.01,(x-M)/(x*.25)))})}else if(n===2){const u=new Ut,v=new le({color:16738842,transparent:!0,opacity:.85,blending:he}),g=new I(new Jt(1.75,.09,8,40),v);g.rotation.x=Math.PI/2,g.position.y=1.2,u.add(g);for(let p=0;p<10;p++){const d=p/10*Math.PI*2,M=new Me(new ve({map:a.firePuffTex,transparent:!0,blending:he,depthWrite:!1}));M.scale.set(1.1,1.1,1),M.position.set(Math.cos(d)*1.75,1.15+p%2*.35,Math.sin(d)*1.75),u.add(M)}h(u,3.8,(p,d,M)=>{u.position.copy(i),u.rotation.y+=p*4.2,d>M-.5&&u.scale.setScalar(Math.max(.01,(M-d)/.5))})}else if(n===3){const u=i.clone().addScaledVector(o,5.5),v=new I(new cn(3.4,4,36),new le({color:16729907,transparent:!0,opacity:.85,blending:he,side:Qt}));v.rotation.x=-Math.PI/2,v.position.set(u.x,i.y+.14,u.z),h(v,1.8,(g,p,d)=>{v.rotation.z+=g*2.5,v.material.opacity=Math.max(0,.85*(1-p/d))});for(let g=0;g<16;g++){const p=g/16*Math.PI*2,d=.6+g%4*.95,M=ma(1.25);M.rotation.x=Math.PI,M.position.set(u.x+Math.cos(p)*d,i.y+12+g%5*1.8,u.z+Math.sin(p)*d);const x=g%5*.08;h(M,1.8,(_,R,P)=>{R<x||(M.position.y=Math.max(i.y+.75,M.position.y-26*_),R>P-.35&&M.scale.setScalar(Math.max(.01,(P-R)/.35)))})}}else{f(16729907,13,2);const u=new Ut;u.position.copy(i);const v=new ot({color:2495763,emissive:7017479,emissiveIntensity:.6,roughness:.85}),g=new le({color:16738842}),p=[];for(let M=0;M<5;M++){const x=M/5*Math.PI*2,_=Math.cos(x)*5.2,R=Math.sin(x)*5.2,P=new I(new Xt(1.6,2.6,8),v);P.position.set(_,1.2,R),u.add(P);const L=new I(new Ye(.58,12),g);L.rotation.x=-Math.PI/2,L.position.set(_,2.52,R),u.add(L);const D=new I(new Bt(.28,.65,7.5,10,1,!0),new le({color:16733986,transparent:!0,opacity:.75,blending:he,side:Qt}));D.position.set(_,6,R),u.add(D),p.push(D)}const d=new I(new Bt(1.4,2.4,16,18,1,!0),new le({color:16752412,transparent:!0,opacity:.58,blending:he,side:Qt}));d.position.y=8,u.add(d),u.scale.set(1,.05,1),h(u,2.5,(M,x,_)=>{const R=x/_,P=R<.2?R/.2:R>.78?Math.max(.01,(1-R)/.22):1;u.scale.set(1,P,1),d.rotation.y+=M*4.5,p.forEach((L,D)=>{L.rotation.y-=M*(3+D)})})}return}if(m==="tho"){const u=new ot({color:9263922,emissive:7028248,emissiveIntensity:.45,roughness:.82}),v=new ot({color:14261048,emissive:10052885,emissiveIntensity:.6,metalness:.85,roughness:.3});if(n===0)for(let g=0;g<5;g++){const p=new I(new Xt(.45+g*.08,1.5+g*.25,6),u),d=i.clone().addScaledVector(o,2.2+g*1.75);p.position.set(d.x,i.y-1.5,d.z),p.rotation.y=g*1.1;const M=g*.07;h(p,1,(x,_,R)=>{if(_<M)return;const P=(_-M)/(R-M),L=P<.25?P/.25:P>.7?Math.max(0,(1-P)/.3):1;p.position.y=i.y-1.2+L*(1.85+g*.14)})}else if(n===1){const g=new Ut;g.position.copy(i);for(let p=0;p<8;p++){const d=1.1+p*.42,M=new I(new Jt(d,.16,6,20),new le({color:14261074,transparent:!0,opacity:.45}));M.rotation.x=Math.PI/2,M.position.y=.4+p*.52,g.add(M);const x=new Me(new ve({map:a.sandPuffTex,transparent:!0,opacity:.72,depthWrite:!1})),_=p/8*Math.PI*2;x.scale.set(2.2,2.2,1),x.position.set(Math.cos(_)*d,.6+p*.5,Math.sin(_)*d),g.add(x)}h(g,1.8,(p,d,M)=>{g.position.addScaledVector(o,5.5*p),g.rotation.y+=p*7.5;const x=d/M,_=x<.18?x/.18:x>.75?Math.max(.01,(1-x)/.25):1;g.scale.set(_,_,_)})}else if(n===2){const g=new Ut;for(let p=0;p<5;p++){const d=p/5*Math.PI*2,M=new Ut,x=new I(new Yt(.75,1.35,.24),u),_=new I(new Yt(.8,.22,.28),v);M.add(x,_),M.position.set(Math.cos(d)*1.85,1.35,Math.sin(d)*1.85),M.lookAt(0,1.35,0),g.add(M)}h(g,4.2,(p,d,M)=>{g.position.copy(i),g.rotation.y+=p*2,d>M-.5&&g.scale.setScalar(Math.max(.01,(M-d)/.5))})}else if(n===3){f(13009734,10.5,1.4);for(let g=0;g<10;g++){const p=g/10*Math.PI*2,d=new I(new Bt(.32,.72,3.8,6),u);d.position.set(i.x+Math.cos(p)*4.6,i.y-2.2,i.z+Math.sin(p)*4.6),d.rotation.z=-Math.cos(p)*.22,d.rotation.x=Math.sin(p)*.22,h(d,1.85,(M,x,_)=>{const R=x/_,P=R<.2?R/.2:R>.75?Math.max(0,(1-R)/.25):1;d.position.y=i.y-2+P*3.6})}}else{f(16103524,14,2.2);const g=new I(new cn(4.8,5.8,8),new le({color:16103524,transparent:!0,opacity:.9,blending:he,side:Qt}));g.rotation.x=-Math.PI/2,g.position.set(i.x,i.y+.16,i.z),h(g,2.4,(p,d,M)=>{g.rotation.z+=p*1.4,g.material.opacity=Math.max(0,.9*(1-d/M))});for(let p=0;p<12;p++){const d=p/12*Math.PI*2,M=2.2+p%3*2.1,x=new I(new _s(.75+p%3*.22,0),p%2===0?u:v);x.position.set(i.x+Math.cos(d)*M,i.y+14+p%4*2.5,i.z+Math.sin(d)*M);const _=p%4*.12;h(x,2.3,(R,P,L)=>{P<_||(x.position.y=Math.max(i.y+.65,x.position.y-24*R),x.rotation.x+=R*4,x.rotation.y+=R*5,P>L-.45&&x.scale.setScalar(Math.max(.01,(L-P)/.45)))})}}}}function kg(){return new Ce({uniforms:{uTime:{value:0},uSunDir:{value:new A(.32,.42,-.84).normalize()},uZenith:{value:new Ft(2055352)},uMid:{value:new Ft(6069977)},uHorizon:{value:new Ft(14404013)}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vWorldDir);
        float h = clamp(d.y, 0.0, 1.0);

        vec3 sky = mix(uHorizon, uMid, smoothstep(0.0, 0.30, h));
        sky = mix(sky, uZenith, smoothstep(0.24, 0.85, h));

        float sunAmt = max(dot(d, uSunDir), 0.0);
        sky += vec3(0.95, 0.84, 0.64) * pow(sunAmt, 10.0) * 0.22;
        sky += vec3(1.0, 0.96, 0.86) * pow(sunAmt, 220.0) * 0.55;

        if (d.y > 0.03) {
          vec2 uv = d.xz / (d.y + 0.24) * 1.6 + vec2(uTime * 0.012, uTime * 0.006);
          float cl = fbm(uv);
          float mask = smoothstep(0.50, 0.80, cl) * smoothstep(0.03, 0.24, d.y);
          vec3 cloudCol = mix(vec3(0.84, 0.88, 0.94), uHorizon * 1.05, pow(sunAmt, 2.5));
          sky = mix(sky, cloudCol, mask * 0.58);
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `,side:ke,depthWrite:!1})}function ga(s=746393,t=6809849){return new Ce({uniforms:{uTime:{value:0},uDeep:{value:new Ft(s)},uBright:{value:new Ft(t)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uDeep;
      uniform vec3 uBright;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float dist = length(p);
        float ripple1 = sin(dist * 18.0 - uTime * 3.4) * 0.5 + 0.5;
        float ripple2 = sin(p.x * 16.0 + uTime * 2.2) * cos(p.y * 16.0 - uTime * 1.9) * 0.5 + 0.5;
        float caustic = pow(ripple1 * 0.55 + ripple2 * 0.45, 2.2);

        vec3 col = mix(uDeep, uBright, 0.35 + caustic * 0.55);
        // Sparkling sunlit water foam glints
        float foam = smoothstep(0.84, 0.98, caustic) + smoothstep(0.88, 1.0, dist) * 0.55;
        col += vec3(0.92, 0.98, 1.0) * foam * 0.65;
        gl_FragColor = vec4(col, 0.92);
      }
    `,transparent:!0})}function al(s){return new Ce({uniforms:{uTime:{value:0},uColor:{value:new Ft(s)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float ang = atan(p.y, p.x);
        float swirl = sin(ang * 5.0 + r * 11.0 - uTime * 4.5) * 0.5 + 0.5;
        float swirl2 = cos(ang * 3.0 - r * 7.0 + uTime * 3.1) * 0.5 + 0.5;
        float energy = smoothstep(1.0, 0.15, r) * (0.45 + 0.55 * (swirl * 0.65 + swirl2 * 0.35));
        vec3 col = mix(uColor * 0.85, vec3(1.0, 0.98, 0.94), pow(1.0 - r, 2.4) * 0.85 + swirl * 0.25);
        float rim = smoothstep(0.75, 0.98, r) * smoothstep(1.0, 0.94, r);
        col += uColor * rim * 2.2;
        gl_FragColor = vec4(col * 1.4, clamp(energy + rim, 0.0, 0.95));
      }
    `,transparent:!0,blending:he,side:Qt,depthWrite:!1})}class zg{constructor({onChangeHero:t,onReplayIntro:e}){this.onChangeHero=t,this.onReplayIntro=e,this.mountEl=document.getElementById("world-3d-mount"),this.bannerEl=document.getElementById("location-banner"),this.minimapCanvas=document.getElementById("minimap-canvas"),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.minimapLabelEl=document.querySelector(".minimap-label"),this.questTitleEl=document.getElementById("quest-title"),this.questStepsEl=document.getElementById("quest-steps"),this.interactPromptEl=document.getElementById("interact-prompt"),this.interactLabelEl=document.getElementById("interact-label"),this.toastEl=document.getElementById("world-toast"),this.hudAvatarImg=document.getElementById("hud-avatar-img"),this.hudAvatarRing=document.getElementById("hud-avatar-ring"),this.hudHeroName=document.getElementById("hud-hero-name"),this.hudHeroElem=document.getElementById("hud-hero-elem"),this.hudWeaponName=document.getElementById("hud-weapon-name"),this.hudEnergyFill=document.getElementById("hud-energy-fill"),this.skillDockEl=document.getElementById("skill-dock"),this.dialogueModal=document.getElementById("dialogue-modal"),this.dialoguePortraitWrap=document.getElementById("dialogue-portrait-wrap"),this.dialoguePortraitImg=document.getElementById("dialogue-portrait-img"),this.dialoguePortraitTag=document.getElementById("dialogue-portrait-tag"),this.dialogueSpeaker=document.getElementById("dialogue-speaker"),this.dialogueRole=document.getElementById("dialogue-role"),this.dialogueText=document.getElementById("dialogue-text"),this.dialogueActions=document.getElementById("dialogue-actions"),this.codexModal=document.getElementById("codex-modal"),this.codexBody=document.getElementById("codex-body"),this.worldMapModal=document.getElementById("worldmap-modal"),this.worldMapBody=document.getElementById("worldmap-body"),this.btnSpeedStride=document.getElementById("btn-speed-stride"),this.curtainEl=document.getElementById("transition-curtain"),this.hero=null,this.running=!1,this.rafId=null,this.clock=new Ql,this.extractedStoneTextures=[],this.currentRegion="capital",this.capitalRoot=new Ut,this.activeKingdom=null,this.speedStride=!1,this.ateMiracleFruit=!1,this.portalCooldown=0,this.capitalWindmills=[],this.sharedWaterMat=null,this.keys={},this.camYaw=Math.PI,this.camPitch=.26,this.camDist=8.4,this.isDragging=!1,this.dragMoved=!1,this.lastPointer={x:0,y:0},this.introPanTimer=0,this.playerPos=new A(0,0,21),this.playerVelY=0,this.playerFacing=Math.PI,this.isGrounded=!0,this.walkCycle=0,this.attackAnim=0,this.cooldowns=[0,0,0,0,0],this.interactables=[],this.nearestInteractable=null,this.animatedTrees=[],this.animatedPortals=[],this.waterShaders=[],this.floatingCrystals=[],this.altarStoneSprites=[],this.sunRings=[],this.braziers=[],this.vfxEffects=[],this.ambientPetals=null,this.npcRigs=[],this.colliders=[],this.barges=[],this.citizens=[],this.sunLight=null,this.lastDistrict="",this.questState={talkedHerald:!1,inspectedAltar:!1,resonatedPortal:!1},this.dialogueQueue=null,this.toastTimer=null,this._initThree(),this._buildHolyCapitalWorld(),this._bindEvents(),uh().then(n=>{this.extractedStoneTextures=n,this.altarStoneSprites.forEach((i,r)=>{n[r]&&(i.material.map=n[r],i.material.needsUpdate=!0)}),this.hero&&this.playerRig&&this._spawnHero(this.hero)})}_initThree(){this.scene=new So,this.scene.fog=new wo(14215416,85e-5),this.camera=new Ze(54,window.innerWidth/window.innerHeight,.1,2400),this.renderer=new rh({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ll,this.renderer.toneMapping=_r,this.renderer.toneMappingExposure=.84,this.mountEl.appendChild(this.renderer.domElement);const t=new xr(this.renderer);this.scene.environment=t.fromScene(new hh,.04).texture,this.scene.environmentIntensity=.34,t.dispose(),this.composer=new oh(this.renderer),this.composer.addPass(new ch(this.scene,this.camera)),this.bloomPass=new di(new Mt(window.innerWidth,window.innerHeight),.16,.32,1.18),this.composer.addPass(this.bloomPass),this.composer.addPass(new lh),this.skyMat=kg(),this.scene.add(new I(new De(1750,36,24),this.skyMat));const e=new Zl(12115199,7035975,.56);this.scene.add(e);const n=new Jl(16773332,1.42);n.position.set(45,72,-62),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.camera.near=10,n.shadow.camera.far=260;const i=75;n.shadow.camera.left=-i,n.shadow.camera.right=i,n.shadow.camera.top=i,n.shadow.camera.bottom=-i,n.shadow.bias=-4e-4,this.scene.add(n),this.scene.add(n.target),this.sunLight=n,this.scene.add(this.capitalRoot)}_buildHolyCapitalWorld(){const t=this.capitalRoot,e=pg(),n=_g();n.repeat.set(60,60);const i=Wn("#ffffff","#ffe082","rgba(245,197,66,0)"),r=new ot({color:14537664,roughness:.45,metalness:.05}),a=new ot({color:13221028,roughness:.58,metalness:.05}),o=new ot({color:14264376,roughness:.28,metalness:.88}),c=new I(new Ye(1180,72),new ot({map:n,roughness:.9}));c.rotation.x=-Math.PI/2,c.position.y=-.74,c.receiveShadow=!0,t.add(c),t.add(Dg());const l=new I(new Bt(45,45.8,.4,72),new ot({map:e.map,bumpMap:e.bumpMap,bumpScale:.12,color:14472388,roughness:.48,metalness:.08}));l.position.y=-.2,l.receiveShadow=!0,t.add(l);for(let U=0;U<40;U++){const O=U/40*Math.PI*2,V=Math.cos(O)*43.8,k=Math.sin(O)*43.8;if(Math.abs(V)<6.4||Math.abs(k)<6.4)continue;const ht=new I(new Bt(.24,.34,1.85,10),r);if(ht.position.set(V,.92,k),t.add(ht),U%4===0){const ft=new I(new Bt(.42,.26,.32,8),o);ft.position.set(V,1.98,k),t.add(ft);const yt=new I(new xe(.32,0),new ot({color:16771496,emissive:15116334,emissiveIntensity:1}));yt.position.set(V,2.42,k),t.add(yt)}}const h=ga(809354,6809849);this.sharedWaterMat=h,this.waterShaders.push(h);const f=Ng({waterShaderMat:h});t.add(f.cityGroup),this.colliders.push(...f.colliders),this.barges=f.barges,this.citizens=f.citizens,this.capitalWindmills=f.windmills||[];const m=new Ut,u=new I(new Bt(6.4,7.1,1.05,40),r);u.position.y=.52,u.castShadow=!0,u.receiveShadow=!0,m.add(u);const v=new I(new Jt(6.48,.16,12,56),o);v.rotation.x=Math.PI/2,v.position.y=1.06,m.add(v);const g=ga(746393,8246268);this.waterShaders.push(g);const p=new I(new Ye(5.95,40),g);p.rotation.x=-Math.PI/2,p.position.y=.98,m.add(p);const d=new I(new Bt(.55,1.55,5.2,16),r);d.position.y=2.8,d.castShadow=!0,m.add(d);const M=new I(new Bt(2.1,.7,.6,20),o);M.position.y=4.2,m.add(M);const x=new I(new xe(.95,2),new ot({color:16770206,emissive:15116334,emissiveIntensity:.9,roughness:.18}));x.position.y=6.5,m.add(x),this.floatingCrystals.push({mesh:x,baseY:6.5,phase:0,speed:1.6});const _=new Me(new ve({map:i,transparent:!0,blending:he,opacity:.24,depthWrite:!1}));_.scale.set(3.2,3.2,1),_.position.y=6.5,m.add(_),ms.forEach((U,O)=>{const V=Le[U],k=O/5*Math.PI*2-Math.PI/2,ht=4.85,ft=new I(new Bt(.48,.68,2,10),a);ft.position.set(Math.cos(k)*ht,1.2,Math.sin(k)*ht),ft.castShadow=!0,m.add(ft);const yt=new I(new Jt(.52,.06,8,20),o);yt.rotation.x=Math.PI/2,yt.position.set(Math.cos(k)*ht,2.2,Math.sin(k)*ht),m.add(yt);const St=new Me(new ve({map:Wn("#ffffff",V.color,"rgba(0,0,0,0)"),transparent:!0,depthWrite:!1}));St.scale.set(1.45,1.45,1),St.position.set(Math.cos(k)*ht,3.15,Math.sin(k)*ht),m.add(St),this.altarStoneSprites.push(St),this.floatingCrystals.push({mesh:St,baseY:3.15,phase:O*1.15,speed:2.2,isSprite:!0})}),t.add(m),this.colliders.push({x:0,z:0,r:6.9}),this.interactables.push({id:"central_altar",label:"Cộng hưởng Đài 5 Viên Đá Nguyên Tố",pos:new A(0,0,0),radius:9.4,type:"altar"});const{palace:R,sunRings:P,braziers:L}=dh();R.position.set(0,0,-78),this.sunRings=P,this.braziers=L,t.add(R),this.colliders.push({x:0,z:-83.2,r:3.5}),this.interactables.push({id:"golden_throne",label:"Chiêm ngưỡng Ngai Vàng Tộc Ánh Sáng",pos:new A(0,2.8,-82.6),radius:7.5,type:"throne"}),[{id:"kim",x:-25,z:-18,rotY:.92},{id:"moc",x:25,z:-18,rotY:-.92},{id:"thuy",x:30,z:12,rotY:-1.92},{id:"hoa",x:-30,z:12,rotY:1.92},{id:"tho",x:0,z:33,rotY:Math.PI}].forEach(U=>{const O=Le[U.id],V=new Ut;V.position.set(U.x,0,U.z),V.rotation.y=U.rotY;const k=new I(new Bt(4.4,5,.5,12),a);k.position.y=.25,k.receiveShadow=!0,V.add(k);const ht=new ot({color:U.id==="kim"?3880752:U.id==="hoa"?2758678:U.id==="tho"?10054980:U.id==="moc"?6046252:15397624,roughness:.48,metalness:.25});[-2.7,2.7].forEach(rt=>{const ut=new I(new Bt(.52,.68,6.2,10),ht);ut.position.set(rt,3.4,0),ut.castShadow=!0,V.add(ut);const lt=new I(new Jt(.65,.1,8,16),o);lt.rotation.x=Math.PI/2,lt.position.set(rt,6.45,0),V.add(lt)});const ft=new I(new Jt(2.75,.46,12,28,Math.PI),ht);ft.position.set(0,6.3,0),ft.castShadow=!0,V.add(ft);const yt=new I(new Jt(2.75,.14,10,28,Math.PI),o);if(yt.position.set(0,6.3,.35),V.add(yt),U.id==="kim")for(let rt=0;rt<4;rt++){const ut=new I(new xe(.55,0),ht);ut.scale.set(.7,1.8,.7),ut.position.set(rt<2?-3.9:3.9,2.5+rt%2*2.2,(rt%2-.5)*1.4),V.add(ut),this.floatingCrystals.push({mesh:ut,baseY:ut.position.y,phase:rt*1.4,speed:1.7})}else if(U.id==="thuy"){const rt=ga(805486,3718648);this.waterShaders.push(rt);const ut=new I(new Ye(4.1,24),rt);ut.rotation.x=-Math.PI/2,ut.position.y=.52,V.add(ut)}else U.id==="hoa"?[-3.9,3.9].forEach(rt=>{const ut=new I(new xe(.52,1),new ot({color:16739125,emissive:16727296,emissiveIntensity:2.2}));ut.scale.set(.8,1.5,.8),ut.position.set(rt,2.2,.6),V.add(ut),this.braziers.push(ut)}):U.id==="tho"&&[-5.2,5.2].forEach((rt,ut)=>{const lt=Lg(.95,ut*2.5+1);lt.position.set(rt,0,-.5),V.add(lt),this.animatedTrees.push({mesh:lt,phase:ut*1.7})});const St=al(O.colorHex),Tt=new I(new Ye(2.35,36),St);Tt.position.set(0,3.7,0),V.add(Tt);const Z=new I(new Jt(2.42,.1,10,44),new ot({color:O.colorHex,emissive:O.colorHex,emissiveIntensity:2}));Z.position.set(0,3.7,0),V.add(Z),this.animatedPortals.push({mat:St,ring:Z}),t.add(V),this.interactables.push({id:`portal_${U.id}`,label:`⚡ Dịch chuyển sang ${O.kingdom.name} (hoặc đi thẳng vào Cổng)`,pos:new A(U.x,0,U.z),radius:6.5,type:"portal",elementId:U.id})});const b=[{x:-19.5,z:-5.5,rotY:Math.PI/2,color:15120460},{x:19.5,z:-5.5,rotY:-Math.PI/2,color:2726143},{x:-19,z:12,rotY:Math.PI/2.4,color:13009734},{x:19,z:12,rotY:-Math.PI/2.4,color:3066993}],S=new ot({color:7030056,roughness:.78});b.forEach(U=>{const O=new Ut;O.position.set(U.x,0,U.z),O.rotation.y=U.rotY;const V=new I(new Yt(4.6,1.15,1.65),S);V.position.y=.58,V.castShadow=!0,V.receiveShadow=!0,O.add(V),[[-2.1,-.65],[2.1,-.65],[-2.1,.65],[2.1,.65]].forEach(([ft,yt])=>{const St=new I(new Bt(.08,.1,3.3,8),S);St.position.set(ft,1.65,yt),O.add(St)});const k=new I(new Xt(3.6,1.35,4),new ot({color:U.color,roughness:.58}));k.rotation.y=Math.PI/4,k.position.y=3.85,k.castShadow=!0,O.add(k);const ht=new I(new xe(.24,0),o);ht.position.y=4.65,O.add(ht),t.add(O),this.colliders.push({x:U.x,z:U.z,r:2.5})}),[{x:-14,z:-29,scale:1.15,tint:"golden"},{x:14,z:-29,scale:1.15,tint:"golden"},{x:-19,z:25,scale:1.1,tint:"blossom"},{x:19,z:25,scale:1.1,tint:"blossom"},{x:-18,z:-60,scale:1.25,tint:"golden"},{x:18,z:-60,scale:1.25,tint:"golden"},{x:-32,z:-92,scale:1.35,tint:"green",planter:!1},{x:32,z:-92,scale:1.35,tint:"green",planter:!1}].forEach((U,O)=>{const V=Ig({scale:U.scale,tint:U.tint,withPlanter:U.planter!==!1,seed:O+1});V.position.set(U.x,0,U.z),t.add(V),this.animatedTrees.push({mesh:V,phase:O*.9}),this.colliders.push({x:U.x,z:U.z,r:1.75})}),ug.forEach(U=>{const O=Ss({primaryColor:U.color,accentColor:U.accent,capeColor:U.color,hairColor:U.hairColor,eyeColor:U.eyeColor,isLightTribe:U.id==="light_herald",isFemale:U.id==="ocean_envoy"});O.group.position.set(U.pos.x,0,U.pos.z),O.group.lookAt(0,0,5);const V=new I(new xe(.24,0),new ot({color:16774084,emissive:16106818,emissiveIntensity:1.8}));V.position.y=2.95,O.group.add(V),this.floatingCrystals.push({mesh:V,baseY:2.95,phase:U.pos.x,speed:3}),t.add(O.group),this.npcRigs.push(O),this.interactables.push({id:U.id,label:`Trò chuyện với ${U.name}`,pos:new A(U.pos.x,0,U.pos.z),radius:4.8,type:"npc",npc:U})}),this.capitalInteractables=this.interactables.slice(),this.capitalColliders=this.colliders.slice();const K=300,$=new Float32Array(K*3);for(let U=0;U<K;U++)$[U*3]=(Math.random()-.5)*95,$[U*3+1]=.8+Math.random()*24,$[U*3+2]=(Math.random()-.5)*95;const Q=new Re;Q.setAttribute("position",new Be($,3)),this.ambientPetals=new zl(Q,new To({color:16770204,size:.18,map:i,transparent:!0,blending:he,depthWrite:!1,opacity:.36})),this.scene.add(this.ambientPetals)}_spawnHero(t){this.playerRig&&this.scene.remove(this.playerRig.group);const e=t.element,n=this.extractedStoneTextures[e.stoneIndex]||null,i=t.gender==="Nữ";this.playerRig=Ss({primaryColor:e.colorHex,accentColor:e.id==="kim"?2499358:e.id==="hoa"?2364178:e.id==="thuy"?1058880:e.id==="tho"?4533530:1456164,capeColor:e.id==="kim"?2301980:e.colorHex,hairColor:e.hairColor,eyeColor:e.eyeColor,skinTone:e.skinTone,isFemale:i,elementStoneTex:n,elementHexStr:e.color});const r=Pg(e);r.position.set(0,-.6,.14),r.rotation.x=Math.PI/2.25,this.playerRig.rightArm.add(r);const a=new I(new cn(.58,.72,32),new le({color:e.colorHex,transparent:!0,opacity:.45,blending:he,side:Qt}));a.rotation.x=-Math.PI/2,a.position.y=.04,this.playerRig.group.add(a),this.playerRig.group.position.copy(this.playerPos),this.playerRig.group.rotation.y=this.playerFacing,this.scene.add(this.playerRig.group)}_getGroundHeight(t,e){if(this.currentRegion!=="capital"&&this.activeKingdom)return this.activeKingdom.getHeight(t,e);if(Math.abs(t)<6.4&&e<-59.2&&e>-68.2)return Math.max(0,Math.min(1,(-59.2-e)/9))*2.82;if(Math.hypot(t,e+78)<14.2)return 2.82;const i=Math.hypot(t,e);return i>=43.5&&i<=56.5&&(Math.abs(t)<=5.5||Math.abs(e)<=5.5)?.34:i>=442&&i<=468&&(Math.abs(t)<=10.2||Math.abs(e)<=10.2)?.45:0}_bindEvents(){window.addEventListener("resize",()=>{if(!this.renderer)return;const e=window.innerWidth,n=window.innerHeight;this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,n),this.composer.setSize(e,n)}),window.addEventListener("keydown",e=>{if(!this.running)return;const n=e.key.toLowerCase();if(this.keys[n]=!0,n==="escape"){this._closeCodex(),this._closeWorldMap(),this._closeDialogue();return}if(n==="m"){this.worldMapModal.classList.contains("hidden")?(this._closeCodex(),this._closeDialogue(),this._openWorldMap()):this._closeWorldMap();return}if(!(!this.codexModal.classList.contains("hidden")||!this.worldMapModal.classList.contains("hidden"))){if(n==="c"){this._openCodex();return}if(n==="f"){this._toggleSpeedStride();return}if(!this.dialogueModal.classList.contains("hidden")){(n==="e"||n===" "||n==="enter")&&(e.preventDefault(),this._advanceDialogue());return}n==="e"&&this.nearestInteractable?this._triggerInteract(this.nearestInteractable):n==="1"?this._castSkill(0):n==="2"?this._castSkill(1):n==="3"?this._castSkill(2):n==="q"||n==="4"?this._castSkill(3):n==="r"||n==="5"?this._castSkill(4):n===" "&&this.isGrounded&&(this.playerVelY=8.4,this.isGrounded=!1)}}),window.addEventListener("keyup",e=>{this.keys[e.key.toLowerCase()]=!1});const t=this.renderer.domElement;t.addEventListener("pointerdown",e=>{this.running&&(this.isDragging=!0,this.dragMoved=!1,this.lastPointer={x:e.clientX,y:e.clientY})}),window.addEventListener("pointermove",e=>{if(!this.isDragging||!this.running)return;const n=e.clientX-this.lastPointer.x,i=e.clientY-this.lastPointer.y;Math.abs(n)+Math.abs(i)>4&&(this.dragMoved=!0),this.lastPointer={x:e.clientX,y:e.clientY},this.camYaw-=n*.006,this.camPitch=Math.max(.08,Math.min(.85,this.camPitch+i*.0045))}),window.addEventListener("pointerup",()=>{this.isDragging&&!this.dragMoved&&this.running&&this.dialogueModal.classList.contains("hidden")&&this.codexModal.classList.contains("hidden")&&this.worldMapModal.classList.contains("hidden")&&this._castSkill(0),this.isDragging=!1}),t.addEventListener("wheel",e=>{this.running&&(this.camDist=Math.max(4.8,Math.min(26,this.camDist+e.deltaY*.01)))},{passive:!0}),document.getElementById("btn-world-map").addEventListener("click",()=>{jt.playUIClick(),this._openWorldMap()}),document.getElementById("btn-close-worldmap").addEventListener("click",()=>{jt.playUIClick(),this._closeWorldMap()}),this.btnSpeedStride.addEventListener("click",()=>{jt.playUIClick(),this._toggleSpeedStride()}),document.getElementById("btn-open-codex").addEventListener("click",()=>{jt.playUIClick(),this._openCodex()}),document.getElementById("btn-close-codex").addEventListener("click",()=>{jt.playUIClick(),this._closeCodex()}),document.getElementById("btn-change-hero").addEventListener("click",()=>{jt.playUIClick(),this.stop(),this.onChangeHero()}),document.getElementById("btn-world-intro").addEventListener("click",()=>{jt.playUIClick(),this.stop(),this.onReplayIntro()}),document.getElementById("btn-world-mute").addEventListener("click",e=>{const n=jt.toggleMute();e.currentTarget.textContent=n?"🔇":"🔊"})}_toggleSpeedStride(){this.speedStride=!this.speedStride,this.btnSpeedStride.textContent=this.speedStride?"⚡ Lướt Nhanh (F): Bật":"⚡ Lướt Nhanh (F): Tắt",this.btnSpeedStride.classList.toggle("active-mode",this.speedStride),this._showToast(this.speedStride?"⚡ Đã bật Lướt Nhanh Nguyên Tố (55 m/s) để khám phá đại bản đồ!":"Đã về tốc độ chạy thường.")}travelToRegion(t){if(this.currentRegion===t&&this.running){this._closeWorldMap(),this._closeDialogue();return}this._closeWorldMap(),this._closeDialogue(),jt.playElementSelect(t==="capital"?"kim":t),this.portalCooldown=3.5,this.curtainEl.classList.add("active"),setTimeout(()=>{if(this.activeKingdom&&(this.scene.remove(this.activeKingdom.root),this.activeKingdom.root.traverse(e=>{var n,i,r,a;(i=(n=e.geometry)==null?void 0:n.dispose)==null||i.call(n),Array.isArray(e.material)?e.material.forEach(o=>{var c;return o!==this.sharedWaterMat&&((c=o.dispose)==null?void 0:c.call(o))}):e.material&&e.material!==this.sharedWaterMat&&((a=(r=e.material).dispose)==null||a.call(r))}),this.activeKingdom=null),this.currentRegion=t,this.lastDistrict="",t==="capital")this.capitalRoot.visible=!0,this.interactables=this.capitalInteractables.slice(),this.colliders=this.capitalColliders.slice(),this.playerPos.set(0,0,19),this.playerFacing=Math.PI,this.camYaw=Math.PI,this.skyMat.uniforms.uZenith.value.setHex(2055352),this.skyMat.uniforms.uMid.value.setHex(6069977),this.skyMat.uniforms.uHorizon.value.setHex(14404013),this.scene.fog.color.setHex(14215416),this.scene.fog.density=85e-5,this._showLocationBanner("THÁNH ĐÔ NGUYÊN TỐ","LUMINARIA SANCTUM • Đại Đô Thị Trung Tâm Kinh Tế (50×)");else{this.capitalRoot.visible=!1,this.activeKingdom=Fg(t,{waterShaderMat:this.sharedWaterMat,createPortalVortexShader:al}),this.scene.add(this.activeKingdom.root),this.interactables=this.activeKingdom.interactables,this.colliders=this.activeKingdom.colliders,this.playerPos.copy(this.activeKingdom.spawnPos),this.playerFacing=Math.PI,this.camYaw=Math.PI;const e=this.activeKingdom.skyConfig;this.skyMat.uniforms.uZenith.value.setHex(e.zenith),this.skyMat.uniforms.uMid.value.setHex(e.mid),this.skyMat.uniforms.uHorizon.value.setHex(e.horizon),this.scene.fog.color.setHex(e.fog),this.scene.fog.density=e.fogDensity,this._showLocationBanner(this.activeKingdom.info.viName,`${this.activeKingdom.info.enName} • ${this.activeKingdom.info.subtitle}`),t===this.hero.elementId&&!this.questState.resonatedPortal&&(this.questState.resonatedPortal=!0,this._renderQuestUI()),t==="thuy"?this._showToast("🏝 Bạn đang ở Đảo Cánh Cổng! Hãy ăn Trái Thần Kì (phím E) để lặn xuống Hải Đô Dưới Đáy Biển!"):this._showToast(`✨ Đã dịch chuyển đến ${Le[t].kingdom.name} (Nhấn F để Lướt Nhanh khám phá bản đồ 100×)!`)}this.introPanTimer=1.6,setTimeout(()=>this.curtainEl.classList.remove("active"),160)},320)}_showLocationBanner(t,e){this.bannerEl.querySelector(".banner-title").textContent=t,this.bannerEl.querySelector(".banner-sub").textContent=e,this.bannerEl.classList.remove("hidden"),this.bannerEl.classList.remove("banner-show"),this.bannerEl.offsetWidth,this.bannerEl.classList.add("banner-show"),setTimeout(()=>this.bannerEl.classList.add("hidden"),5200)}_openWorldMap(){this.worldMapModal.classList.remove("hidden");const t=[{id:"capital",title:"🏛 Thánh Đô Nguyên Tố",en:"Luminaria Sanctum (50× Đô Thị)",color:"#f5c542",desc:"Trung tâm kinh tế & giao thương của muôn bộ tộc do Tộc Ánh Sáng trị vì. Gồm Quảng Trường 5 Cổng, 2 vòng kênh đào, 420+ công trình đô thị và vành đai nông trại cối xay gió.",tags:["Thương nghiệp","Đô thị lớn","Nông nghiệp vành đai","Ngai Vàng Ánh Sáng"]},...ms.map(e=>{const n=Le[e],i=tn.find(a=>a.targetElementId===e),r={kim:["Làng Đá","Khai khoáng vàng","Ruộng bậc thang","Thương nghiệp đá"],moc:["Làng Tán Cây","Nông nghiệp thảo nguyên","Thương nghiệp thảo mộc","Ngư nghiệp sông"],thuy:["Đảo Cánh Cổng","Trái Thần Kì","Làng Ngư Nghiệp","Hải Đô Dưới Đáy Biển"],hoa:["5 Núi Lửa + 1 Trung Tâm","Lò Rèn Thương Nghiệp","Nông nghiệp đất bazan","Thị trấn Hỏa Sơn"],tho:["3 Ốc Đảo Xanh","Chăn nuôi gia súc","Đại Chợ Thương Đoàn","Ngư nghiệp hồ ốc đảo"]};return{id:e,title:`${n.kingdom.shortName} (${n.name})`,en:`${n.kingdom.enName} (100× Bản Đồ)`,color:n.color,desc:`${n.kingdom.desc} ${i?`Địch: ${i.icon} ${i.name}.`:""}`,tags:r[e]}})];this.worldMapBody.innerHTML=`
      <div class="worldmap-grid">
        ${t.map(e=>`
          <div class="wm-card ${this.currentRegion===e.id?"current":""}" style="--c:${e.color}">
            <div>
              <h4>${e.title}</h4>
              <div class="wm-en">${e.en}</div>
              <p class="wm-desc">${e.desc}</p>
            </div>
            <div>
              <div class="wm-tags">${e.tags.map(n=>`<span>${n}</span>`).join("")}</div>
              <button class="wm-go-btn" data-region="${e.id}" ${this.currentRegion===e.id?"disabled":""}>
                ${this.currentRegion===e.id?"📍 Đang ở đây":"⚡ Dịch Chuyển Ngay"}
              </button>
            </div>
          </div>
        `).join("")}
      </div>
    `,this.worldMapBody.querySelectorAll(".wm-go-btn:not(:disabled)").forEach(e=>{e.addEventListener("click",()=>this.travelToRegion(e.dataset.region))})}_closeWorldMap(){this.worldMapModal.classList.add("hidden")}start(t){this.hero=t,this.questState={talkedHerald:!1,inspectedAltar:!1,resonatedPortal:!1},this.cooldowns=[0,0,0,0,0],this.currentRegion="capital",this.ateMiracleFruit=!1,this.portalCooldown=1.5,this.activeKingdom&&(this.scene.remove(this.activeKingdom.root),this.activeKingdom=null),this.capitalRoot.visible=!0,this.interactables=this.capitalInteractables.slice(),this.colliders=this.capitalColliders.slice(),this.playerPos.set(0,0,19),this.playerFacing=Math.PI,this.camYaw=Math.PI,this.camPitch=.25,this.camDist=8.4,this.introPanTimer=3.2,this._spawnHero(t),this._setupHUD(t),this._renderQuestUI(),document.getElementById("btn-world-mute").textContent=jt.muted?"🔇":"🔊",jt.startAmbience("capital"),this._showLocationBanner("THÁNH ĐÔ NGUYÊN TỐ","LUMINARIA SANCTUM • Đại Đô Thị Trung Tâm Kinh Tế (50×)"),this._showToast(`Chào mừng ${t.name}! Đi thẳng vào 1 trong 5 Cổng tại Quảng Trường để dịch chuyển sang 5 Vương Quốc (100×)!`),this.running=!0,this.clock.start(),this._loop()}stop(){this.running=!1,this.rafId&&cancelAnimationFrame(this.rafId),this._closeDialogue(),this._closeCodex(),this._closeWorldMap()}_setupHUD(t){const e=t.element;this.hudAvatarImg.src=e.primaryArt,this.hudAvatarRing.style.borderColor=e.color,this.hudHeroName.textContent=t.name,this.hudHeroElem.textContent=e.name,this.hudHeroElem.style.background=`${e.color}30`,this.hudHeroElem.style.color=e.color,this.hudWeaponName.textContent=t.weapon.name,this.hudEnergyFill.style.background=`linear-gradient(90deg, ${e.color}, #fff)`,this.skillDockEl.innerHTML=e.skills.map((n,i)=>`
      <button class="skill-btn" data-idx="${i}" style="--c:${e.color}" title="${n.desc}">
        <span class="sk-key">${n.key}</span>
        <span class="sk-name">${n.name}</span>
        <span class="sk-cd" id="sk-cd-${i}"></span>
      </button>
    `).join(""),this.skillDockEl.querySelectorAll(".skill-btn").forEach(n=>{n.addEventListener("click",()=>this._castSkill(Number(n.dataset.idx)))})}_renderQuestUI(){const t=this.hero.element;this.questTitleEl.textContent="Ánh Sáng Thức Tỉnh Tại Luminaria Sanctum";const e=[{done:this.questState.talkedHerald,text:"Gặp Đại Sứ Tộc Ánh Sáng trước bậc thang Điện Ngai Vàng"},{done:this.questState.inspectedAltar,text:"Cộng hưởng Đài 5 Viên Đá Nguyên Tố ở trung tâm"},{done:this.questState.resonatedPortal,text:`Kiểm tra Cổng ${t.kingdom.name}`}];this.questStepsEl.innerHTML=e.map(n=>`
      <li class="${n.done?"done":""}">
        <span>${n.done?"✓":"○"}</span>
        <span>${n.text}</span>
      </li>
    `).join("")}_showToast(t){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.toastEl.classList.add("hidden"),3800)}_castSkill(t){if(!this.hero||t<0||t>=5||this.cooldowns[t]>0)return;const e=this.hero.element,n=e.skills[t];if(this.cooldowns[t]=n.cooldown,this.attackAnim=.45,jt.playSkillSFX(e.id,t===4?3:t>=2?2:1),e.id==="thuy"&&t===1){const i=new A(Math.sin(this.playerFacing),0,Math.cos(this.playerFacing)),r=this.playerPos.x+i.x*7.5,a=this.playerPos.z+i.z*7.5,o=Math.hypot(r,a),c=o>44.6&&o<55.4&&Math.abs(r)>4.7&&Math.abs(a)>4.7;o<108&&!c&&(this.playerPos.x=r,this.playerPos.z=a)}Og({scene:this.scene,vfxEffects:this.vfxEffects,element:e,skillIdx:t,playerPos:this.playerPos,playerFacing:this.playerFacing}),t===1?this._showToast(`✦ ${n.name}`):t===2?this._showToast(`🛡 ${n.name}`):t===3?this._showToast(`✦ Kỹ năng: ${n.name}!`):t===4&&this._showToast(`👑 Tuyệt Kỹ Bảo Thạch: ${n.name}!`)}_triggerInteract(t){if(jt.playUIClick(),t.type==="npc"){const e=t.npc.getDialogue(this.hero);this._openDialogue(t.npc.name,t.npc.role,e,()=>{t.npc.id==="light_herald"&&!this.questState.talkedHerald&&(this.questState.talkedHerald=!0,this._renderQuestUI(),this._showToast("✓ Hoàn thành: Hội kiến Đại Sứ Tộc Ánh Sáng!"))})}else if(t.type==="throne"){jt.playElementSelect("kim");const e=tn[5];this._openDialogue("Ngai Vàng Hoàng Kim — Throne of Luminance","Biểu Tượng Trị Vì Của Tộc Ánh Sáng",["Ngai Vàng 6 Cánh tỏa ánh thái dương — nơi Tộc Ánh Sáng điều phối hòa bình, thương mại và liên minh giữa 5 Đại Vương Quốc: Stonework, Naturalia, Oceana, Ignis Caldera và Terrasand Oasis.",`Cảnh báo tối mật từ Điện Quang Minh: ${e.icon} ${e.name} (${e.power}) cùng 5 Tướng Hắc Ám đang nhắm thẳng vào Thánh Đô Nguyên Tố và 5 Viên Đá Thần!`],null,{img:e.art,tag:`${e.icon} Mối Đe Dọa Tối Thượng: ${e.name}`,color:e.color})}else if(t.type==="altar")jt.playElementSelect(this.hero.elementId),this._openDialogue("Đài Cộng Hưởng Ngũ Hành Bảo Thạch","Thánh Tích Trung Tâm Thánh Đô Nguyên Tố (Luminaria Sanctum)",["Năm Viên Đá Nguyên Tố — Kim vàng, Mộc xanh lá, Thủy xanh dương, Hỏa đỏ và Thổ nâu — đang phát sáng đồng điệu với sức mạnh trong cơ thể bạn.",`Viên ${this.hero.element.stoneName} trên vai bạn cộng hưởng mạnh mẽ! Nhấn phím C bất kỳ lúc nào để mở Cẩm Nang xem toàn bộ tạo hình nhân vật, 25 vũ khí, 5 Viên Đá và Hồ sơ 6 Đại Phản Diện.`],()=>{this.questState.inspectedAltar||(this.questState.inspectedAltar=!0,this._renderQuestUI(),this._showToast("✓ Hoàn thành: Cộng hưởng Đài Ngũ Hành Bảo Thạch!"))});else if(t.type==="portal"){const e=Le[t.elementId],n=tn.find(i=>i.targetElementId===t.elementId);jt.playElementSelect(t.elementId),this._openDialogue(`Cổng Dịch Chuyển — ${e.kingdom.name}`,`${e.name} • ${e.kingdom.landmark}`,[e.kingdom.desc,n?`⚠ Tình báo chiến sự: ${n.icon} ${n.name} (Màu ${n.colorName} — ${n.power}) đang đe dọa ${e.kingdom.shortName}!`:`Bảo thạch trấn giữ: ${e.stoneName}.`,`Bạn có muốn bước qua cánh cổng để dịch chuyển trực tiếp sang bản đồ 3D rộng lớn của ${e.kingdom.name} ngay bây giờ không?`],()=>this.travelToRegion(t.elementId),n?{img:n.art,tag:`${n.icon} Tướng Địch: ${n.name}`,color:n.color}:null,{label:`⚡ Dịch chuyển sang ${e.kingdom.shortName}`,onClick:()=>this.travelToRegion(t.elementId)})}else t.type==="return_capital"?this.travelToRegion("capital"):t.type==="miracle_fruit"&&(jt.playElementSelect("thuy"),this.ateMiracleFruit=!0,this._openDialogue("Cây Trái Thần Kì (Miracle Aqua-Fruit)","Bảo Vật Của Đảo Cánh Cổng — Oceana Kingdom",["Bạn đã thưởng thức Trái Thần Kì tỏa ánh xanh ngọc mát lạnh! Một lớp hào quang bọt khí bao bọc cơ thể giúp bạn hô hấp và di chuyển tự do dưới lòng đại dương.","Hãy đi về phía Bắc rời khỏi bãi cát Đảo Cánh Cổng để tiến thẳng xuống Hải Đô Dưới Đáy Biển (Oceana Abyssal) thăm chợ ngọc trai và rạn san hô!"]),this._showToast("🫧 Đã ăn Trái Thần Kì! Bạn có thể đi thẳng xuống đáy đại dương!"))}_openDialogue(t,e,n,i,r=null,a=null){this.dialogueQueue={speaker:t,role:e,lines:n,idx:0,onDone:i,extraAction:a},r&&this.dialoguePortraitWrap?(this.dialoguePortraitImg.src=r.img,this.dialoguePortraitTag.textContent=r.tag,this.dialoguePortraitWrap.style.setProperty("--c",r.color||"#a855f7"),this.dialoguePortraitWrap.classList.remove("hidden")):this.dialoguePortraitWrap&&this.dialoguePortraitWrap.classList.add("hidden"),this.dialogueModal.classList.remove("hidden"),this._renderDialogueStep()}_renderDialogueStep(){if(!this.dialogueQueue)return;const{speaker:t,role:e,lines:n,idx:i,extraAction:r}=this.dialogueQueue;this.dialogueSpeaker.textContent=t,this.dialogueRole.textContent=e,this.dialogueText.textContent=n[i];const a=i>=n.length-1;this.dialogueActions.innerHTML=`
      ${r?`<button class="dialogue-teleport-btn" id="btn-dlg-extra">${r.label}</button>`:""}
      <button class="dialogue-next-btn" id="btn-dlg-next">
        ${a?r?"Đóng":"Kết thúc hội thoại (E)":`Tiếp theo (${i+1}/${n.length}) →`}
      </button>
    `,r&&document.getElementById("btn-dlg-extra").addEventListener("click",()=>r.onClick()),document.getElementById("btn-dlg-next").addEventListener("click",()=>{a&&r?this._closeDialogue():this._advanceDialogue()})}_advanceDialogue(){if(this.dialogueQueue)if(jt.playUIClick(),this.dialogueQueue.idx++,this.dialogueQueue.idx>=this.dialogueQueue.lines.length){const t=this.dialogueQueue.onDone;this._closeDialogue(),t==null||t()}else this._renderDialogueStep()}_closeDialogue(){this.dialogueQueue=null,this.dialogueModal.classList.add("hidden")}_openCodex(){this.codexModal.classList.remove("hidden");const t=this.hero.element;this.codexBody.innerHTML=`
      <div class="codex-grid">
        <div class="codex-card wide">
          <h4>Bộ 5 Viên Đá Nguyên Tố & Ngũ Đại Vương Quốc</h4>
          <img src="./assets/stones/bo_5_vien_da_ngu_hanh.jpg" alt="5 Viên Đá" />
          <div class="codex-kingdom-tags">
            ${ms.map(e=>`<span style="--c:${Le[e].color}"><b>${Le[e].kingdom.shortName}</b> (${Le[e].kingdom.enName})</span>`).join("")}
          </div>
        </div>
        <div class="codex-card">
          <h4>Nhân vật đang nhập vai: ${this.hero.name} (${t.name})</h4>
          <img src="${t.primaryArt}" alt="${t.name}" />
        </div>
        <div class="codex-card">
          <h4>Kho 5 Cấp ${t.weaponType}</h4>
          <img src="${t.weaponSheet}" alt="${t.weaponType}" />
        </div>
        <div class="codex-card wide">
          <h4>Bản Vẽ Đa Góc Độ Nhân Vật — ${t.name} (Trước • Nghiêng 90° • Sau • 3/4 & Cận Cảnh)</h4>
          <img src="${t.turnaroundArt}" alt="Turnaround ${t.name}" />
        </div>
        <div class="codex-card wide">
          <h4>Bản Vẽ Kỹ Thuật Đa Góc Độ Vũ Khí Trấn Phái — ${t.weapons[4].name}</h4>
          <img src="${t.weaponMultiAngleArt}" alt="Weapon Blueprint ${t.name}" />
        </div>
        <div class="codex-card wide">
          <h4>Dàn 5 Nhân Vật Phiên Bản Giới Tính Thứ 2 & Thời Trang Các Tộc</h4>
          <img src="./assets/characters/06_ngu_hanh_ban_gioi_tinh_thu_2.jpg" alt="Bản giới tính 2" />
        </div>
        <div class="codex-card wide">
          <h4>Hồ Sơ 6 Đại Phản Diện — Thế Lực Hắc Ám</h4>
          <div class="codex-villains-grid">
            ${tn.map(e=>`
              <div class="codex-villain-item" style="--c:${e.color}">
                <img src="${e.art}" alt="${e.name}" />
                <div class="cv-meta">
                  <strong>${e.icon} ${e.order}. ${e.name}</strong>
                  <span class="cv-color">${e.colorName}</span>
                  <p>${e.power}</p>
                  <small>Mục tiêu: ${e.targetKingdom}</small>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
      <div class="codex-factions">
        <div>
          <h5>Phe Thiện — Hệ Phụ Đồng Minh</h5>
          ${co.light.map(e=>`<p><strong style="color:${e.color}">✦ ${e.name}:</strong> ${e.desc}</p>`).join("")}
        </div>
        <div>
          <h5>Phe Ác — Thế Lực Hắc Ám</h5>
          ${co.dark.map(e=>`<p><strong style="color:${e.color}">☠ ${e.name}:</strong> ${e.desc}</p>`).join("")}
        </div>
      </div>
    `}_closeCodex(){this.codexModal.classList.add("hidden")}_loop(){if(!this.running)return;this.rafId=requestAnimationFrame(()=>this._loop());const t=Math.min(.05,this.clock.getDelta()),e=this.clock.elapsedTime;this._updateWorldAnimations(t,e),this._updatePlayer(t,e),this._updateCamera(t),this._updateVFX(t),this._updateInteractables(),this._updateCooldownUI(t),this._drawMinimap(),this.composer.render()}_updateWorldAnimations(t,e){this.skyMat.uniforms.uTime.value=e;for(const n of this.waterShaders)n.uniforms.uTime.value=e;this.sunRings.length>=4&&(this.sunRings[0].rotation.z=e*.45,this.sunRings[1].rotation.y=e*.3,this.sunRings[1].rotation.x=Math.sin(e*.5)*.24,this.sunRings[2].rotation.y=-e*.48,this.sunRings[2].rotation.z=Math.cos(e*.4)*.3,this.sunRings[3].rotation.y=e*.9);for(let n=0;n<this.braziers.length;n++){const i=this.braziers[n];i.scale.y=1.35+Math.sin(e*8.5+n*1.7)*.22,i.rotation.y=e*1.8+n}for(const n of this.floatingCrystals)n.mesh.position.y=n.baseY+Math.sin(e*n.speed+n.phase)*.22,n.isSprite||(n.mesh.rotation.y+=t*1.1);for(const n of this.animatedTrees)n.mesh.userData.foliage&&(n.mesh.userData.foliage.rotation.z=Math.sin(e*1.25+n.phase)*.028,n.mesh.userData.foliage.rotation.x=Math.cos(e*.95+n.phase)*.018);for(const n of this.animatedPortals)n.mat.uniforms.uTime.value=e,n.ring.rotation.z+=t*.75;for(const n of this.npcRigs)n.group.userData.halo&&(n.group.userData.halo.rotation.z=e*.45);this.ambientPetals&&(this.ambientPetals.rotation.y=e*.022);for(const n of this.barges)n.angle+=n.speed*t,n.mesh.position.set(Math.sin(n.angle)*n.radius,-.24+Math.sin(e*2.2+n.angle)*.04,Math.cos(n.angle)*n.radius),n.mesh.rotation.y=n.angle+Math.PI/2;for(const n of this.citizens){n.walkT+=t*7;let i=0,r=0,a=0;if(n.route.type==="circle"){const c=n.phase+e*n.route.speed;i=Math.cos(c)*n.route.r,r=Math.sin(c)*n.route.r;const l=n.route.speed>=0?1:-1;a=Math.atan2(-Math.sin(c)*l,Math.cos(c)*l)}else{const c=Math.hypot(n.route.x2-n.route.x1,n.route.z2-n.route.z1),l=(e*n.route.speed+n.phase*9)%(c*2)/c,h=l<=1?l:2-l;i=n.route.x1+(n.route.x2-n.route.x1)*h,r=n.route.z1+(n.route.z2-n.route.z1)*h;const f=l<=1?1:-1;a=Math.atan2((n.route.x2-n.route.x1)*f,(n.route.z2-n.route.z1)*f)}n.rig.group.position.set(i,0,r),n.rig.group.rotation.y=a;const o=Math.sin(n.walkT)*.44;n.rig.leftLeg.rotation.x=o,n.rig.rightLeg.rotation.x=-o,n.rig.leftArm.rotation.x=-o*.65,n.rig.rightArm.rotation.x=o*.65}for(const n of this.capitalWindmills)n.rotation.z-=t*.75;if(this.currentRegion!=="capital"&&this.activeKingdom){const n=this.activeKingdom;for(const i of n.animatedObjects)i.type==="portal"?i.mat.uniforms.uTime.value=e:i.type==="float"&&(i.mesh.position.y=i.baseY+Math.sin(e*2.2+i.phase)*.45,i.mesh.rotation.y+=t*.8);for(const i of n.windmills)i.rotation.z-=t*.85;for(const i of n.swimmingFish){const r=i.phase+e*i.speed,a=i.cx+Math.cos(r)*i.r,o=i.cz+Math.sin(r)*i.r;i.mesh.position.set(a,i.y+Math.sin(e*2+i.phase)*.8,o),i.mesh.rotation.y=-r}for(const i of n.villagers){i.walkT+=t*6.5;const r=i.phase+e*i.speed,a=Math.cos(r)*i.r,o=i.centerZ+Math.sin(r)*i.r,c=n.getHeight(a,o);i.rig.group.position.set(a,c,o);const l=i.speed>=0?1:-1;i.rig.group.rotation.y=Math.atan2(-Math.sin(r)*l,Math.cos(r)*l);const h=Math.sin(i.walkT)*.42;i.rig.leftLeg.rotation.x=h,i.rig.rightLeg.rotation.x=-h,i.rig.leftArm.rotation.x=-h*.6,i.rig.rightArm.rotation.x=h*.6}}}_updatePlayer(t,e){if(!this.playerRig)return;this.portalCooldown>0&&(this.portalCooldown=Math.max(0,this.portalCooldown-t));const n=!this.dialogueModal.classList.contains("hidden")||!this.codexModal.classList.contains("hidden")||!this.worldMapModal.classList.contains("hidden");let i=0,r=0;!n&&this.introPanTimer<=.6&&((this.keys.w||this.keys.arrowup)&&(r-=1),(this.keys.s||this.keys.arrowdown)&&(r+=1),(this.keys.a||this.keys.arrowleft)&&(i-=1),(this.keys.d||this.keys.arrowright)&&(i+=1));const a=i!==0||r!==0,o=this.keys.shift||this.speedStride,c=this.speedStride?55:this.keys.shift?22:10.5;if(a){const u=Math.atan2(i,r),v=this.camYaw+u,g=this.playerPos.x+Math.sin(v)*c*t,p=this.playerPos.z+Math.cos(v)*c*t,d=Math.hypot(g,p);let M=!1;if(this.currentRegion==="capital"){const _=d>44.6&&d<55.4&&Math.abs(g)>5&&Math.abs(p)>5,R=d>445&&d<465&&Math.abs(g)>9.5&&Math.abs(p)>9.5;M=d>748||_||R}else this.activeKingdom&&(M=d>this.activeKingdom.boundaryRadius,!M&&this.currentRegion==="thuy"&&!this.ateMiracleFruit&&this.activeKingdom.getHeight(g,p)<-2.4&&(M=!0,this._showToast("🌊 Hãy ăn Trái Thần Kì (phím E ở cây xanh phát sáng trên Đảo Cánh Cổng) để thở dưới đáy đại dương!")));if(!M){for(const _ of this.colliders)if(Math.hypot(g-_.x,p-_.z)<_.r+.65){M=!0;break}}M||(this.playerPos.x=g,this.playerPos.z=p);let x=v-this.playerFacing;for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;this.playerFacing+=x*Math.min(1,t*12),this.walkCycle+=t*(o?14:9)}else this.walkCycle*=.86;const l=this._getGroundHeight(this.playerPos.x,this.playerPos.z);if(this.isGrounded?this.playerPos.y+=(l-this.playerPos.y)*Math.min(1,t*15):(this.playerVelY-=20*t,this.playerPos.y+=this.playerVelY*t,this.playerPos.y<=l&&(this.playerPos.y=l,this.playerVelY=0,this.isGrounded=!0)),this.currentRegion==="thuy"){const u=this.playerPos.y<-1.5;this.scene.fog.color.setHex(u?742010:12379903),this.scene.fog.density=u?.0042:8e-4}this.playerRig.group.position.copy(this.playerPos),this.playerRig.group.rotation.y=this.playerFacing;const h=a?Math.sin(this.walkCycle)*.56:0;if(this.playerRig.leftLeg.rotation.x=h,this.playerRig.rightLeg.rotation.x=-h,this.playerRig.leftArm.rotation.x=-h*.72,this.attackAnim>0){this.attackAnim=Math.max(0,this.attackAnim-t);const u=1-this.attackAnim/.45;this.playerRig.rightArm.rotation.x=-Math.sin(u*Math.PI)*2.15}else this.playerRig.rightArm.rotation.x=h*.6-.14;this.playerRig.ponytailPivot&&(this.playerRig.ponytailPivot.rotation.x=a?.25+Math.abs(Math.sin(this.walkCycle))*.22:Math.sin(e*2)*.05);const f=this.playerRig.cape;if(f&&f.userData.basePos){const u=f.geometry.attributes.position,v=f.userData.basePos,g=a?o?1:.62:.18;for(let p=0;p<u.count;p++){const d=v[p*3],M=v[p*3+1],x=Math.min(1,Math.abs(M)/1.32),_=Math.sin(e*(a?9.5:3.2)-x*4.2+d*3)*.12*x*g,R=-(x*x)*(.14+g*.45);u.setZ(p,R+_)}u.needsUpdate=!0}this.playerRig.stoneOrb&&(this.playerRig.stoneOrb.position.y=1.98+Math.sin(e*3)*.14),this.sunLight&&(this.sunLight.position.set(this.playerPos.x+42,72,this.playerPos.z-55),this.sunLight.target.position.copy(this.playerPos),this.sunLight.target.updateMatrixWorld());let m="";if(this.currentRegion==="capital")m=Ug(this.playerPos.x,this.playerPos.z);else{const u=Le[this.currentRegion];this.currentRegion==="thuy"?m=this.playerPos.y<-2?"Hải Đô Dưới Đáy Biển • Oceana Abyssal":"Đảo Cánh Cổng & Làng Ngư Nghiệp • Gate Isle":m=`${u.kingdom.shortName} • ${u.kingdom.enName}`}m!==this.lastDistrict&&(this.lastDistrict=m,this.minimapLabelEl&&(this.minimapLabelEl.textContent=m.split(" • ")[0]),this.introPanTimer<=0&&this._showToast(`📍 ${m}`))}_updateCamera(t){if(this.introPanTimer>0){this.introPanTimer=Math.max(0,this.introPanTimer-t);const a=1-this.introPanTimer/3.4,o=1-Math.pow(1-a,3),c=new A(46,44,-22),l=new A(this.playerPos.x+Math.sin(this.camYaw)*this.camDist,this.playerPos.y+3.6,this.playerPos.z+Math.cos(this.camYaw)*this.camDist);this.camera.position.lerpVectors(c,l,o);const h=new A(0,8*(1-o)+1.65*o,-28*(1-o)+this.playerPos.z*o);this.camera.lookAt(h);return}const e=new A(this.playerPos.x,this.playerPos.y+1.68,this.playerPos.z),n=e.x+Math.sin(this.camYaw)*Math.cos(this.camPitch)*this.camDist,i=e.y+Math.sin(this.camPitch)*this.camDist+.55,r=e.z+Math.cos(this.camYaw)*Math.cos(this.camPitch)*this.camDist;this.camera.position.lerp(new A(n,Math.max(1.2,i),r),Math.min(1,t*10)),this.camera.lookAt(e)}_updateVFX(t){var e,n;for(let i=this.vfxEffects.length-1;i>=0;i--){const r=this.vfxEffects[i];r.age+=t,r.age>=r.maxAge?(this.scene.remove(r.mesh),(n=(e=r.mesh).traverse)==null||n.call(e,a=>{var o,c,l,h;(c=(o=a.geometry)==null?void 0:o.dispose)==null||c.call(o),Array.isArray(a.material)?a.material.forEach(f=>{var m;return(m=f.dispose)==null?void 0:m.call(f)}):(h=(l=a.material)==null?void 0:l.dispose)==null||h.call(l)}),this.vfxEffects.splice(i,1)):r.update(t,r.age,r.maxAge)}}_updateInteractables(){if(!this.dialogueModal.classList.contains("hidden")||!this.codexModal.classList.contains("hidden")||!this.worldMapModal.classList.contains("hidden")){this.interactPromptEl.classList.add("hidden");return}let t=null,e=1/0;for(const n of this.interactables){const i=Math.hypot(this.playerPos.x-n.pos.x,this.playerPos.z-n.pos.z);if(this.portalCooldown<=0&&i<2.6){if(n.type==="portal"){this.travelToRegion(n.elementId);return}if(n.type==="return_capital"){this.travelToRegion("capital");return}}i<=n.radius&&i<e&&(t=n,e=i)}this.nearestInteractable=t,t?(this.interactLabelEl.textContent=t.label,this.interactPromptEl.classList.remove("hidden")):this.interactPromptEl.classList.add("hidden")}_updateCooldownUI(t){var e;for(let n=0;n<5;n++){this.cooldowns[n]>0&&(this.cooldowns[n]=Math.max(0,this.cooldowns[n]-t));const i=document.getElementById(`sk-cd-${n}`);i&&(i.textContent=this.cooldowns[n]>.05?`${this.cooldowns[n].toFixed(1)}s`:"",(e=i.parentElement)==null||e.classList.toggle("cooling",this.cooldowns[n]>.05))}}_drawMinimap(){const t=this.minimapCtx,e=168,n=e/2;if(t.clearRect(0,0,e,e),t.fillStyle="rgba(12, 16, 28, 0.90)",t.beginPath(),t.arc(n,n,n-2,0,Math.PI*2),t.fill(),this.currentRegion==="capital"){const r=Math.hypot(this.playerPos.x,this.playerPos.z)>160?.105:.42;t.strokeStyle="rgba(220, 200, 150, 0.48)",t.lineWidth=2,t.beginPath(),t.arc(n,n,760*r,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(56, 189, 248, 0.55)",t.lineWidth=3,t.beginPath(),t.arc(n,n,455*r,0,Math.PI*2),t.stroke(),t.lineWidth=Math.max(2,5*r),t.beginPath(),t.arc(n,n,50*r,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(245, 224, 175, 0.45)",t.lineWidth=2.5,t.beginPath(),t.moveTo(n,n-750*r),t.lineTo(n,n+750*r),t.moveTo(n-750*r,n),t.lineTo(n+750*r,n),t.stroke(),t.fillStyle="#fff1b8",t.beginPath(),t.arc(n,n-78*r,5.5,0,Math.PI*2),t.fill(),this.interactables.filter(c=>c.type==="portal").forEach(c=>{const l=Le[c.elementId];t.fillStyle=l.color,t.beginPath(),t.arc(n+c.pos.x*r,n+c.pos.z*r,4.2,0,Math.PI*2),t.fill()});const a=Math.max(14,Math.min(e-14,n+this.playerPos.x*r)),o=Math.max(14,Math.min(e-14,n+this.playerPos.z*r));t.save(),t.translate(a,o),t.rotate(-this.playerFacing+Math.PI),t.fillStyle=this.hero?this.hero.element.color:"#f5c542",t.beginPath(),t.moveTo(0,-6),t.lineTo(4.5,5),t.lineTo(0,2.5),t.lineTo(-4.5,5),t.closePath(),t.fill(),t.restore()}else if(this.activeKingdom){const r=Le[this.currentRegion];t.strokeStyle=`${r.color}55`,t.lineWidth=1.5,t.beginPath(),t.arc(n,n,54,0,Math.PI*2),t.stroke();for(const a of this.activeKingdom.poiMarkers){const o=(a.x-this.playerPos.x)*.22,c=(a.z-this.playerPos.z)*.22;Math.hypot(o,c)>74||(t.fillStyle=a.color,t.beginPath(),t.arc(n+o,n+c,a.isNPC?2.6:4.5,0,Math.PI*2),t.fill())}t.save(),t.translate(n,n),t.rotate(-this.playerFacing+Math.PI),t.fillStyle=this.hero?this.hero.element.color:"#f5c542",t.beginPath(),t.moveTo(0,-6),t.lineTo(4.5,5),t.lineTo(0,2.5),t.lineTo(-4.5,5),t.closePath(),t.fill(),t.restore()}}}const Hg={title:document.getElementById("screen-title"),intro:document.getElementById("screen-intro"),select:document.getElementById("screen-select"),world:document.getElementById("screen-world")},ol=document.getElementById("transition-curtain");let lo=!0,ho=null;function Gg(){const s=document.getElementById("title-bg-canvas"),t=s.getContext("2d"),e=["#f5c542","#2ecc71","#2998ff","#ff4733","#c68346"],n=Array.from({length:95},(a,o)=>({x:Math.random(),y:Math.random(),r:1.2+Math.random()*3.2,vy:-25e-5-Math.random()*6e-4,vx:(Math.random()-.5)*3e-4,color:e[o%5],phase:Math.random()*Math.PI*2}));function i(){const a=Math.min(window.devicePixelRatio||1,2);s.width=window.innerWidth*a,s.height=window.innerHeight*a,t.setTransform(a,0,0,a,0,0)}i(),window.addEventListener("resize",i);function r(a){if(!lo)return;ho=requestAnimationFrame(r);const o=a/1e3,c=window.innerWidth,l=window.innerHeight,h=t.createRadialGradient(c*.5,l*.42,30,c*.5,l*.5,Math.max(c,l)*.72);h.addColorStop(0,"#2a223b"),h.addColorStop(.5,"#111528"),h.addColorStop(1,"#060812"),t.fillStyle=h,t.fillRect(0,0,c,l),t.save(),t.translate(c*.5,l*.47),t.rotate(o*.07),t.strokeStyle="rgba(245, 197, 66, 0.16)",t.lineWidth=1.5,t.beginPath(),t.arc(0,0,Math.min(c,l)*.36,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(0,0,Math.min(c,l)*.3,0,Math.PI*2),t.stroke(),t.restore();for(const f of n)f.x=(f.x+f.vx+1)%1,f.y=(f.y+f.vy+1)%1,t.fillStyle=f.color,t.globalAlpha=.25+.55*(.5+.5*Math.sin(o*2+f.phase)),t.beginPath(),t.arc(f.x*c,f.y*l,f.r,0,Math.PI*2),t.fill();t.globalAlpha=1}r(performance.now())}function No(s,t){ol.classList.add("active"),setTimeout(()=>{lo=s==="title",!lo&&ho&&cancelAnimationFrame(ho),Object.entries(Hg).forEach(([e,n])=>{n.classList.toggle("active",e===s)}),t==null||t(),setTimeout(()=>{ol.classList.remove("active")},120)},360)}let va=null;const Vg=new Ag({onReplayIntro:()=>Uo(),onStartWorld:s=>Xg(s)}),Wg=new Cg(()=>{Fo()});function Uo(){No("intro",()=>{Wg.start()})}function Fo(){No("select",()=>{Vg.start()})}function Xg(s){No("world",()=>{va||(va=new zg({onChangeHero:()=>Fo(),onReplayIntro:()=>Uo()})),va.start(s)})}document.getElementById("btn-start-game").addEventListener("click",()=>{jt.init(),jt.playUIClick(),Uo()});document.getElementById("btn-skip-to-select").addEventListener("click",()=>{jt.init(),jt.playUIClick(),Fo()});Gg();
