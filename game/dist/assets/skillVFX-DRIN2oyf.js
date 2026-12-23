(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const La="174",Ih=0,sc=1,Lh=2,Ll=1,Nh=2,Hn=3,Xn=0,Ke=1,ce=2,ei=0,ni=1,pe=2,rc=3,oc=4,Dh=5,_i=100,Uh=101,Fh=102,Oh=103,Bh=104,zh=200,kh=201,Hh=202,Vh=203,zo=204,ko=205,Gh=206,Wh=207,Xh=208,qh=209,Yh=210,Kh=211,Zh=212,jh=213,$h=214,Ho=0,Vo=1,Go=2,ts=3,Wo=4,Xo=5,qo=6,Yo=7,Nl=0,Jh=1,Qh=2,ii=0,tu=1,eu=2,nu=3,iu=4,su=5,ru=6,ou=7,Dl=300,es=301,ns=302,Ko=303,Zo=304,Br=306,Ne=1e3,yi=1001,jo=1002,hn=1003,au=1004,Gs=1005,_n=1006,Yr=1007,Si=1008,qn=1009,Ul=1010,Fl=1011,Ps=1012,Na=1013,bi=1014,An=1015,Bs=1016,Da=1017,Ua=1018,is=1020,Ol=35902,Bl=1021,zl=1022,Tn=1023,kl=1024,Hl=1025,$i=1026,ss=1027,Fa=1028,Oa=1029,Vl=1030,Ba=1031,za=1033,br=33776,Tr=33777,Er=33778,Cr=33779,$o=35840,Jo=35841,Qo=35842,ta=35843,ea=36196,na=37492,ia=37496,sa=37808,ra=37809,oa=37810,aa=37811,ca=37812,la=37813,ha=37814,ua=37815,fa=37816,da=37817,pa=37818,ma=37819,ga=37820,xa=37821,Ar=36492,_a=36494,va=36495,Gl=36283,Ma=36284,ya=36285,Sa=36286,cu=3200,lu=3201,ka=0,hu=1,ti="",$t="srgb",rs="srgb-linear",Ir="linear",ye="srgb",Ri=7680,ac=519,uu=512,fu=513,du=514,Wl=515,pu=516,mu=517,gu=518,xu=519,wa=35044,_u=35048,cc="300 es",Gn=2e3,Lr=2001;class as{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lc=1234567;const Es=Math.PI/180,Is=180/Math.PI;function Rn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[s&255]+Ge[s>>8&255]+Ge[s>>16&255]+Ge[s>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function se(s,t,e){return Math.max(t,Math.min(e,s))}function Ha(s,t){return(s%t+t)%t}function vu(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Mu(s,t,e){return s!==t?(e-s)/(t-s):0}function Cs(s,t,e){return(1-e)*s+e*t}function yu(s,t,e,n){return Cs(s,t,1-Math.exp(-e*n))}function Su(s,t=1){return t-Math.abs(Ha(s,t*2)-t)}function wu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function bu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Tu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Eu(s,t){return s+Math.random()*(t-s)}function Cu(s){return s*(.5-Math.random())}function Au(s){s!==void 0&&(lc=s);let t=lc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ru(s){return s*Es}function Pu(s){return s*Is}function Iu(s){return(s&s-1)===0&&s!==0}function Lu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Nu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Du(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function bn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _e(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Xl={DEG2RAD:Es,RAD2DEG:Is,generateUUID:Rn,clamp:se,euclideanModulo:Ha,mapLinear:vu,inverseLerp:Mu,lerp:Cs,damp:yu,pingpong:Su,smoothstep:wu,smootherstep:bu,randInt:Tu,randFloat:Eu,randFloatSpread:Cu,seededRandom:Au,degToRad:Ru,radToDeg:Pu,isPowerOfTwo:Iu,ceilPowerOfTwo:Lu,floorPowerOfTwo:Nu,setQuaternionFromProperEuler:Du,normalize:_e,denormalize:bn};class ${constructor(t=0,e=0){$.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,n,i,r,o,a,c,l){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],M=i[0],x=i[3],g=i[6],v=i[1],m=i[4],_=i[7],T=i[2],w=i[5],b=i[8];return r[0]=o*M+a*v+c*T,r[3]=o*x+a*m+c*w,r[6]=o*g+a*_+c*b,r[1]=l*M+h*v+u*T,r[4]=l*x+h*m+u*w,r[7]=l*g+h*_+u*b,r[2]=d*M+f*v+p*T,r[5]=d*x+f*m+p*w,r[8]=d*g+f*_+p*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/p;return t[0]=u*M,t[1]=(i*l-h*n)*M,t[2]=(a*n-i*o)*M,t[3]=d*M,t[4]=(h*e-i*c)*M,t[5]=(i*r-a*e)*M,t[6]=f*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Kr.makeScale(t,e)),this}rotate(t){return this.premultiply(Kr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Kr=new ee;function ql(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ls(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Uu(){const s=Ls("canvas");return s.style.display="block",s}const hc={};function mi(s){s in hc||(hc[s]=!0,console.warn(s))}function Fu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ou(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Bu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const uc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fc=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zu(){const s={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(i.r=Wn(i.r),i.g=Wn(i.g),i.b=Wn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(i.r=Ji(i.r),i.g=Ji(i.g),i.b=Ji(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ti?Ir:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[rs]:{primaries:t,whitePoint:n,transfer:Ir,toXYZ:uc,fromXYZ:fc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:uc,fromXYZ:fc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),s}const me=zu();function Wn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ji(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Pi;class ku{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Pi===void 0&&(Pi=Ls("canvas")),Pi.width=t.width,Pi.height=t.height;const n=Pi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Pi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ls("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Wn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Hu=0;class Va{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Rn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Zr(i[o].image)):r.push(Zr(i[o]))}else r=Zr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Zr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ku.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vu=0;class Ve extends as{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=yi,i=yi,r=_n,o=Si,a=Tn,c=qn,l=Ve.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Rn(),this.name="",this.source=new Va(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ne:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ne:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Dl;Ve.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,i=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],M=c[2],x=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(p+x)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const m=(l+1)/2,_=(f+1)/2,T=(g+1)/2,w=(h+d)/4,b=(u+M)/4,E=(p+x)/4;return m>_&&m>T?m<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(m),i=w/n,r=b/n):_>T?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=E/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=b/r,i=E/r),this.set(n,i,r,e),this}let v=Math.sqrt((x-p)*(x-p)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(x-p)/v,this.y=(u-M)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gu extends as{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ve(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Va(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends Gu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yl extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wu extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],p=r[o+2],M=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=M;return}if(u!==M||c!==d||l!==f||h!==p){let x=1-a;const g=c*d+l*f+h*p+u*M,v=g>=0?1:-1,m=1-g*g;if(m>Number.EPSILON){const T=Math.sqrt(m),w=Math.atan2(T,g*v);x=Math.sin(x*w)/T,a=Math.sin(a*w)/T}const _=a*v;if(c=c*x+d*_,l=l*x+f*_,h=h*x+p*_,u=u*x+M*_,x===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-a*f,t[e+2]=l*p+h*f+a*d-c*u,t[e+3]=h*p-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jr.copy(this).projectOnVector(t),this.sub(jr)}reflect(t){return this.sub(jr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jr=new R,dc=new zs;class Ci{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ws.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ws.copy(n.boundingBox)),Ws.applyMatrix4(t.matrixWorld),this.union(Ws)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hs),Xs.subVectors(this.max,hs),Ii.subVectors(t.a,hs),Li.subVectors(t.b,hs),Ni.subVectors(t.c,hs),Kn.subVectors(Li,Ii),Zn.subVectors(Ni,Li),li.subVectors(Ii,Ni);let e=[0,-Kn.z,Kn.y,0,-Zn.z,Zn.y,0,-li.z,li.y,Kn.z,0,-Kn.x,Zn.z,0,-Zn.x,li.z,0,-li.x,-Kn.y,Kn.x,0,-Zn.y,Zn.x,0,-li.y,li.x,0];return!$r(e,Ii,Li,Ni,Xs)||(e=[1,0,0,0,1,0,0,0,1],!$r(e,Ii,Li,Ni,Xs))?!1:(qs.crossVectors(Kn,Zn),e=[qs.x,qs.y,qs.z],$r(e,Ii,Li,Ni,Xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Un=[new R,new R,new R,new R,new R,new R,new R,new R],Mn=new R,Ws=new Ci,Ii=new R,Li=new R,Ni=new R,Kn=new R,Zn=new R,li=new R,hs=new R,Xs=new R,qs=new R,hi=new R;function $r(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){hi.fromArray(s,r);const a=i.x*Math.abs(hi.x)+i.y*Math.abs(hi.y)+i.z*Math.abs(hi.z),c=t.dot(hi),l=e.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Xu=new Ci,us=new R,Jr=new R;class ai{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Xu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);const e=us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(us,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(Jr)),this.expandByPoint(us.copy(t.center).sub(Jr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fn=new R,Qr=new R,Ys=new R,jn=new R,to=new R,Ks=new R,eo=new R;class zr{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Qr.copy(t).add(e).multiplyScalar(.5),Ys.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(Qr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ys),a=jn.dot(this.direction),c=-jn.dot(Ys),l=jn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){const M=1/h;u*=M,d*=M,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Qr).addScaledVector(Ys,d),f}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);const n=Fn.dot(this.direction),i=Fn.dot(Fn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,i,r){to.subVectors(e,t),Ks.subVectors(n,t),eo.crossVectors(to,Ks);let o=this.direction.dot(eo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,t);const c=a*this.direction.dot(Ks.crossVectors(jn,Ks));if(c<0)return null;const l=a*this.direction.dot(to.cross(jn));if(l<0||c+l>o)return null;const h=-a*jn.dot(eo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,n,i,r,o,a,c,l,h,u,d,f,p,M,x){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,d,f,p,M,x)}set(t,e,n,i,r,o,a,c,l,h,u,d,f,p,M,x){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=M,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Di.setFromMatrixColumn(t,0).length(),r=1/Di.setFromMatrixColumn(t,1).length(),o=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,p=a*h,M=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-M*l,e[9]=-a*c,e[2]=M-d*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,p=l*h,M=l*u;e[0]=d+M*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=M+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,p=l*h,M=l*u;e[0]=d-M*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=M-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,p=a*h,M=a*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+M,e[1]=c*u,e[5]=M*l+d,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,p=a*c,M=a*l;e[0]=c*h,e[4]=M-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-M*u}else if(t.order==="XZY"){const d=o*c,f=o*l,p=a*c,M=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+M,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qu,t,Yu)}lookAt(t,e,n){const i=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),$n.crossVectors(n,on),$n.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),$n.crossVectors(n,on)),$n.normalize(),Zs.crossVectors(on,$n),i[0]=$n.x,i[4]=Zs.x,i[8]=on.x,i[1]=$n.y,i[5]=Zs.y,i[9]=on.y,i[2]=$n.z,i[6]=Zs.z,i[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],M=n[6],x=n[10],g=n[14],v=n[3],m=n[7],_=n[11],T=n[15],w=i[0],b=i[4],E=i[8],S=i[12],y=i[1],C=i[5],z=i[9],F=i[13],H=i[2],j=i[6],J=i[10],it=i[14],Z=i[3],xt=i[7],St=i[11],At=i[15];return r[0]=o*w+a*y+c*H+l*Z,r[4]=o*b+a*C+c*j+l*xt,r[8]=o*E+a*z+c*J+l*St,r[12]=o*S+a*F+c*it+l*At,r[1]=h*w+u*y+d*H+f*Z,r[5]=h*b+u*C+d*j+f*xt,r[9]=h*E+u*z+d*J+f*St,r[13]=h*S+u*F+d*it+f*At,r[2]=p*w+M*y+x*H+g*Z,r[6]=p*b+M*C+x*j+g*xt,r[10]=p*E+M*z+x*J+g*St,r[14]=p*S+M*F+x*it+g*At,r[3]=v*w+m*y+_*H+T*Z,r[7]=v*b+m*C+_*j+T*xt,r[11]=v*E+m*z+_*J+T*St,r[15]=v*S+m*F+_*it+T*At,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],M=t[7],x=t[11],g=t[15];return p*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+M*(+e*c*f-e*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+x*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+g*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],M=t[13],x=t[14],g=t[15],v=u*x*l-M*d*l+M*c*f-a*x*f-u*c*g+a*d*g,m=p*d*l-h*x*l-p*c*f+o*x*f+h*c*g-o*d*g,_=h*M*l-p*u*l+p*a*f-o*M*f-h*a*g+o*u*g,T=p*u*c-h*M*c-p*a*d+o*M*d+h*a*x-o*u*x,w=e*v+n*m+i*_+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return t[0]=v*b,t[1]=(M*d*r-u*x*r-M*i*f+n*x*f+u*i*g-n*d*g)*b,t[2]=(a*x*r-M*c*r+M*i*l-n*x*l-a*i*g+n*c*g)*b,t[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*b,t[4]=m*b,t[5]=(h*x*r-p*d*r+p*i*f-e*x*f-h*i*g+e*d*g)*b,t[6]=(p*c*r-o*x*r-p*i*l+e*x*l+o*i*g-e*c*g)*b,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*f+e*c*f)*b,t[8]=_*b,t[9]=(p*u*r-h*M*r-p*n*f+e*M*f+h*n*g-e*u*g)*b,t[10]=(o*M*r-p*a*r+p*n*l-e*M*l-o*n*g+e*a*g)*b,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*b,t[12]=T*b,t[13]=(h*M*i-p*u*i+p*n*d-e*M*d-h*n*x+e*u*x)*b,t[14]=(p*a*i-o*M*i-p*n*c+e*M*c+o*n*x-e*a*x)*b,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*b,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,M=o*h,x=o*u,g=a*u,v=c*l,m=c*h,_=c*u,T=n.x,w=n.y,b=n.z;return i[0]=(1-(M+g))*T,i[1]=(f+_)*T,i[2]=(p-m)*T,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(d+g))*w,i[6]=(x+v)*w,i[7]=0,i[8]=(p+m)*b,i[9]=(x-v)*b,i[10]=(1-(d+M))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Di.set(i[0],i[1],i[2]).length();const o=Di.set(i[4],i[5],i[6]).length(),a=Di.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],yn.copy(this);const l=1/r,h=1/o,u=1/a;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,e.setFromRotationMatrix(yn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Gn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,p;if(a===Gn)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Lr)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Gn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*l,f=(n+i)*h;let p,M;if(a===Gn)p=(o+r)*u,M=-2*u;else if(a===Lr)p=r*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=M,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Di=new R,yn=new ue,qu=new R(0,0,0),Yu=new R(1,1,1),$n=new R,Zs=new R,on=new R,pc=new ue,mc=new zs;class Pn{constructor(t=0,e=0,n=0,i=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mc.setFromEuler(this),this.setFromQuaternion(mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class Ga{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ku=0;const gc=new R,Ui=new zs,On=new ue,js=new R,fs=new R,Zu=new R,ju=new zs,xc=new R(1,0,0),_c=new R(0,1,0),vc=new R(0,0,1),Mc={type:"added"},$u={type:"removed"},Fi={type:"childadded",child:null},no={type:"childremoved",child:null};class Te extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new R,e=new Pn,n=new zs,i=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new ee}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(xc,t)}rotateY(t){return this.rotateOnAxis(_c,t)}rotateZ(t){return this.rotateOnAxis(vc,t)}translateOnAxis(t,e){return gc.copy(t).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xc,t)}translateY(t){return this.translateOnAxis(_c,t)}translateZ(t){return this.translateOnAxis(vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?js.copy(t):js.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(fs,js,this.up):On.lookAt(js,fs,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),Ui.setFromRotationMatrix(On),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($u),no.child=t,this.dispatchEvent(no),no.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,Zu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,ju,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Te.DEFAULT_UP=new R(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new R,Bn=new R,io=new R,zn=new R,Oi=new R,Bi=new R,yc=new R,so=new R,ro=new R,oo=new R,ao=new Se,co=new Se,lo=new Se;class xn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Sn.subVectors(t,e),i.cross(Sn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Sn.subVectors(i,e),Bn.subVectors(n,e),io.subVectors(t,e);const o=Sn.dot(Sn),a=Sn.dot(Bn),c=Sn.dot(io),l=Bn.dot(Bn),h=Bn.dot(io),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(o,zn.y),c.addScaledVector(a,zn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return ao.setScalar(0),co.setScalar(0),lo.setScalar(0),ao.fromBufferAttribute(t,e),co.fromBufferAttribute(t,n),lo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ao,r.x),o.addScaledVector(co,r.y),o.addScaledVector(lo,r.z),o}static isFrontFacing(t,e,n,i){return Sn.subVectors(n,e),Bn.subVectors(t,e),Sn.cross(Bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),Sn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return xn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Oi.subVectors(i,n),Bi.subVectors(r,n),so.subVectors(t,n);const c=Oi.dot(so),l=Bi.dot(so);if(c<=0&&l<=0)return e.copy(n);ro.subVectors(t,i);const h=Oi.dot(ro),u=Bi.dot(ro);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Oi,o);oo.subVectors(t,r);const f=Oi.dot(oo),p=Bi.dot(oo);if(p>=0&&f<=p)return e.copy(r);const M=f*l-c*p;if(M<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Bi,a);const x=h*p-f*u;if(x<=0&&u-h>=0&&f-p>=0)return yc.subVectors(r,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(yc,a);const g=1/(x+M+d);return o=M*g,a=d*g,e.copy(n).addScaledVector(Oi,o).addScaledVector(Bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},$s={h:0,s:0,l:0};function ho(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ct{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$t){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=Ha(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ho(o,r,t+1/3),this.g=ho(o,r,t),this.b=ho(o,r,t-1/3)}return me.toWorkingColorSpace(this,i),this}setStyle(t,e=$t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$t){const n=Kl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$t){return me.fromWorkingColorSpace(We.copy(this),t),Math.round(se(We.r*255,0,255))*65536+Math.round(se(We.g*255,0,255))*256+Math.round(se(We.b*255,0,255))}getHexString(t=$t){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(We.copy(this),e);const n=We.r,i=We.g,r=We.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=$t){me.fromWorkingColorSpace(We.copy(this),t);const e=We.r,n=We.g,i=We.b;return t!==$t?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL($s);const n=Cs(Jn.h,$s.h,e),i=Cs(Jn.s,$s.s,e),r=Cs(Jn.l,$s.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new Ct;Ct.NAMES=Kl;let Ju=0;class Yn extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=ni,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=ko,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ni&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zo&&(n.blendSrc=this.blendSrc),this.blendDst!==ko&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ie extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new R,Js=new $;let Qu=0;class Qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wa,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Js.fromBufferAttribute(this,e),Js.applyMatrix3(t),this.setXY(e,Js.x,Js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wa&&(t.usage=this.usage),t}}class Zl extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class jl extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qt extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let tf=0;const pn=new ue,uo=new Te,zi=new R,an=new Ci,ds=new Ci,Fe=new R;class be extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ql(t)?jl:Zl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return uo.lookAt(t),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(an.min,ds.min),an.expandByPoint(Fe),Fe.addVectors(an.max,ds.max),an.expandByPoint(Fe)):(an.expandByPoint(ds.min),an.expandByPoint(ds.max))}an.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Fe.fromBufferAttribute(a,l),c&&(zi.fromBufferAttribute(t,l),Fe.add(zi)),i=Math.max(i,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new R,c[E]=new R;const l=new R,h=new R,u=new R,d=new $,f=new $,p=new $,M=new R,x=new R;function g(E,S,y){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),p.sub(d);const C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(M.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(C),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(C),a[E].add(M),a[S].add(M),a[y].add(M),c[E].add(x),c[S].add(x),c[y].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,S=v.length;E<S;++E){const y=v[E],C=y.start,z=y.count;for(let F=C,H=C+z;F<H;F+=3)g(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const m=new R,_=new R,T=new R,w=new R;function b(E){T.fromBufferAttribute(i,E),w.copy(T);const S=a[E];m.copy(S),m.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(w,S);const C=_.dot(c[E])<0?-1:1;o.setXYZW(E,m.x,m.y,m.z,C)}for(let E=0,S=v.length;E<S;++E){const y=v[E],C=y.start,z=y.count;for(let F=C,H=C+z;F<H;F+=3)b(t.getX(F+0)),b(t.getX(F+1)),b(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),M=t.getX(d+1),x=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,p=0;for(let M=0,x=c.length;M<x;M++){a.isInterleavedBufferAttribute?f=c[M]*a.data.stride+a.offset:f=c[M]*h;for(let g=0;g<h;g++)d[p++]=l[f++]}return new Qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sc=new ue,ui=new zr,Qs=new ai,wc=new R,tr=new R,er=new R,nr=new R,fo=new R,ir=new R,bc=new R,sr=new R;class P extends Te{constructor(t=new be,e=new ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){ir.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(fo.fromBufferAttribute(u,t),o?ir.addScaledVector(fo,h):ir.addScaledVector(fo.sub(e),h))}e.add(ir)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(Qs.containsPoint(ui.origin)===!1&&(ui.intersectSphere(Qs,wc)===null||ui.origin.distanceToSquared(wc)>(t.far-t.near)**2))&&(Sc.copy(r).invert(),ui.copy(t.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,M=d.length;p<M;p++){const x=d[p],g=o[x.materialIndex],v=Math.max(x.start,f.start),m=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let _=v,T=m;_<T;_+=3){const w=a.getX(_),b=a.getX(_+1),E=a.getX(_+2);i=rr(this,g,t,n,l,h,u,w,b,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),M=Math.min(a.count,f.start+f.count);for(let x=p,g=M;x<g;x+=3){const v=a.getX(x),m=a.getX(x+1),_=a.getX(x+2);i=rr(this,o,t,n,l,h,u,v,m,_),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,M=d.length;p<M;p++){const x=d[p],g=o[x.materialIndex],v=Math.max(x.start,f.start),m=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let _=v,T=m;_<T;_+=3){const w=_,b=_+1,E=_+2;i=rr(this,g,t,n,l,h,u,w,b,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),M=Math.min(c.count,f.start+f.count);for(let x=p,g=M;x<g;x+=3){const v=x,m=x+1,_=x+2;i=rr(this,o,t,n,l,h,u,v,m,_),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}}function ef(s,t,e,n,i,r,o,a){let c;if(t.side===Ke?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Xn,a),c===null)return null;sr.copy(a),sr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(sr);return l<e.near||l>e.far?null:{distance:l,point:sr.clone(),object:s}}function rr(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,tr),s.getVertexPosition(c,er),s.getVertexPosition(l,nr);const h=ef(s,t,e,n,tr,er,nr,bc);if(h){const u=new R;xn.getBarycoord(bc,tr,er,nr,u),i&&(h.uv=xn.getInterpolatedAttribute(i,a,c,l,u,new $)),r&&(h.uv1=xn.getInterpolatedAttribute(r,a,c,l,u,new $)),o&&(h.normal=xn.getInterpolatedAttribute(o,a,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new R,materialIndex:0};xn.getNormal(tr,er,nr,d.normal),h.face=d,h.barycoord=u}return h}class te extends be{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function p(M,x,g,v,m,_,T,w,b,E,S){const y=_/b,C=T/E,z=_/2,F=T/2,H=w/2,j=b+1,J=E+1;let it=0,Z=0;const xt=new R;for(let St=0;St<J;St++){const At=St*C-F;for(let Wt=0;Wt<j;Wt++){const Jt=Wt*y-z;xt[M]=Jt*v,xt[x]=At*m,xt[g]=H,l.push(xt.x,xt.y,xt.z),xt[M]=0,xt[x]=0,xt[g]=w>0?1:-1,h.push(xt.x,xt.y,xt.z),u.push(Wt/b),u.push(1-St/E),it+=1}}for(let St=0;St<E;St++)for(let At=0;At<b;At++){const Wt=d+At+j*St,Jt=d+At+j*(St+1),X=d+(At+1)+j*(St+1),ot=d+(At+1)+j*St;c.push(Wt,Jt,ot),c.push(Jt,X,ot),Z+=6}a.addGroup(f,Z,S),f+=Z,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function os(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function $e(s){const t={};for(let e=0;e<s.length;e++){const n=os(s[e]);for(const i in n)t[i]=n[i]}return t}function nf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function $l(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const sf={clone:os,merge:$e};var rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sn extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rf,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Jl extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new R,Tc=new $,Ec=new $;class gn extends Jl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,Tc,Ec),e.subVectors(Ec,Tc)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Es*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ki=-90,Hi=1;class af extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new gn(ki,Hi,t,e);i.layers=this.layers,this.add(i);const r=new gn(ki,Hi,t,e);r.layers=this.layers,this.add(r);const o=new gn(ki,Hi,t,e);o.layers=this.layers,this.add(o);const a=new gn(ki,Hi,t,e);a.layers=this.layers,this.add(a);const c=new gn(ki,Hi,t,e);c.layers=this.layers,this.add(c);const l=new gn(ki,Hi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Ql extends Ve{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:es,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cf extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ql(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new te(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:ei});r.uniforms.tEquirect.value=e;const o=new P(i,r),a=e.minFilter;return e.minFilter===Si&&(e.minFilter=_n),new af(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class bt extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lf={type:"move"};class po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const M of t.hand.values()){const x=e.getJointPose(M,n),g=this._getHandJoint(l,M);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lf)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class th{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=e}clone(){return new th(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class hf extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class uf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=wa,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const je=new R;class Nr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Nr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Oe extends Yn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Vi;const ps=new R,Gi=new R,Wi=new R,Xi=new $,ms=new $,eh=new ue,or=new R,gs=new R,ar=new R,Cc=new $,mo=new $,Ac=new $;class ze extends Te{constructor(t=new Oe){if(super(),this.isSprite=!0,this.type="Sprite",Vi===void 0){Vi=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new uf(e,5);Vi.setIndex([0,1,2,0,2,3]),Vi.setAttribute("position",new Nr(n,3,0,!1)),Vi.setAttribute("uv",new Nr(n,2,3,!1))}this.geometry=Vi,this.material=t,this.center=new $(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gi.setFromMatrixScale(this.matrixWorld),eh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gi.multiplyScalar(-Wi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;cr(or.set(-.5,-.5,0),Wi,o,Gi,i,r),cr(gs.set(.5,-.5,0),Wi,o,Gi,i,r),cr(ar.set(.5,.5,0),Wi,o,Gi,i,r),Cc.set(0,0),mo.set(1,0),Ac.set(1,1);let a=t.ray.intersectTriangle(or,gs,ar,!1,ps);if(a===null&&(cr(gs.set(-.5,.5,0),Wi,o,Gi,i,r),mo.set(0,1),a=t.ray.intersectTriangle(or,ar,gs,!1,ps),a===null))return;const c=t.ray.origin.distanceTo(ps);c<t.near||c>t.far||e.push({distance:c,point:ps.clone(),uv:xn.getInterpolation(ps,or,gs,ar,Cc,mo,Ac,new $),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function cr(s,t,e,n,i,r){Xi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ms.x=r*Xi.x-i*Xi.y,ms.y=i*Xi.x+r*Xi.y):ms.copy(Xi),s.copy(t),s.x+=ms.x,s.y+=ms.y,s.applyMatrix4(eh)}const lr=new R,Rc=new R;class ff extends Te{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let n=0,i=e.length;n<i;n++){const r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const i=this.levels;let r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){lr.setFromMatrixPosition(this.matrixWorld);const i=t.ray.origin.distanceTo(lr);this.getObjectForDistance(i).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){lr.setFromMatrixPosition(t.matrixWorld),Rc.setFromMatrixPosition(this.matrixWorld);const n=lr.distanceTo(Rc)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let o=e[i].distance;if(e[i].object.visible&&(o-=o*e[i].hysteresis),n>=o)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let i=0,r=n.length;i<r;i++){const o=n[i];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}}class df extends Ve{constructor(t=null,e=1,n=1,i,r,o,a,c,l=hn,h=hn,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pc extends Qe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const qi=new ue,Ic=new ue,hr=[],Lc=new Ci,pf=new ue,xs=new P,_s=new ai;class si extends P{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,pf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),Lc.copy(t.boundingBox).applyMatrix4(qi),this.boundingBox.union(Lc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),_s.copy(t.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(_s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),t.ray.intersectsSphere(_s)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,qi),Ic.multiplyMatrices(n,qi),xs.matrixWorld=Ic,xs.raycast(t,hr);for(let o=0,a=hr.length;o<a;o++){const c=hr[o];c.instanceId=r,c.object=this,e.push(c)}hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new df(new Float32Array(i*this.count),i,this.count,Fa,An));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const go=new R,mf=new R,gf=new ee;class gi{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=go.subVectors(n,e).cross(mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(go),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||gf.getNormalMatrix(t),i=this.coplanarPoint(go).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new ai,ur=new R;class Wa{constructor(t=new gi,e=new gi,n=new gi,i=new gi,r=new gi,o=new gi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],M=i[10],x=i[11],g=i[12],v=i[13],m=i[14],_=i[15];if(n[0].setComponents(c-r,d-l,x-f,_-g).normalize(),n[1].setComponents(c+r,d+l,x+f,_+g).normalize(),n[2].setComponents(c+o,d+h,x+p,_+v).normalize(),n[3].setComponents(c-o,d-h,x-p,_-v).normalize(),n[4].setComponents(c-a,d-u,x-M,_-m).normalize(),e===Gn)n[5].setComponents(c+a,d+u,x+M,_+m).normalize();else if(e===Lr)n[5].setComponents(a,u,M,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ur.x=i.normal.x>0?t.max.x:t.min.x,ur.y=i.normal.y>0?t.max.y:t.min.y,ur.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ur)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nh extends Yn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Dr=new R,Ur=new R,Nc=new ue,vs=new zr,fr=new ai,xo=new R,Dc=new R;class xf extends Te{constructor(t=new be,e=new nh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Dr.fromBufferAttribute(e,i-1),Ur.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Dr.distanceTo(Ur);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(i),fr.radius+=r,t.ray.intersectsSphere(fr)===!1)return;Nc.copy(i).invert(),vs.copy(t.ray).applyMatrix4(Nc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let M=f,x=p-1;M<x;M+=l){const g=h.getX(M),v=h.getX(M+1),m=dr(this,t,vs,c,g,v,M);m&&e.push(m)}if(this.isLineLoop){const M=h.getX(p-1),x=h.getX(f),g=dr(this,t,vs,c,M,x,p-1);g&&e.push(g)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let M=f,x=p-1;M<x;M+=l){const g=dr(this,t,vs,c,M,M+1,M);g&&e.push(g)}if(this.isLineLoop){const M=dr(this,t,vs,c,p-1,f,p-1);M&&e.push(M)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function dr(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(Dr.fromBufferAttribute(a,i),Ur.fromBufferAttribute(a,r),e.distanceSqToSegment(Dr,Ur,xo,Dc)>n)return;xo.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(xo);if(!(l<t.near||l>t.far))return{distance:l,point:Dc.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Uc=new R,Fc=new R;class _f extends xf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Uc.fromBufferAttribute(e,i),Fc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Uc.distanceTo(Fc);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vf extends Yn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Oc=new ue,ba=new zr,pr=new ai,mr=new R;class x1 extends Te{constructor(t=new be,e=new vf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(i),pr.radius+=r,t.ray.intersectsSphere(pr)===!1)return;Oc.copy(i).invert(),ba.copy(t.ray).applyMatrix4(Oc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,M=f;p<M;p++){const x=l.getX(p);mr.fromBufferAttribute(u,x),Bc(mr,x,c,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,M=f;p<M;p++)mr.fromBufferAttribute(u,p),Bc(mr,p,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Bc(s,t,e,n,i,r,o){const a=ba.distanceSqToPoint(s);if(a<e){const c=new R;ba.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ae extends Ve{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ih extends Ve{constructor(t,e,n,i,r,o,a,c,l,h=$i){if(h!==$i&&h!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$i&&(n=bi),n===void 0&&h===ss&&(n=is),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hn,this.minFilter=c!==void 0?c:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Va(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new $:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new R,i=[],r=[],o=[],a=new R,c=new ue;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(se(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Xa extends Ln{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new $){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Mf extends Xa{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function qa(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const gr=new R,_o=new qa,vo=new qa,Mo=new qa;class en extends Ln{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(gr.subVectors(i[0],i[1]).add(i[0]),l=gr);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(gr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=gr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),p<1e-4&&(p=M),x<1e-4&&(x=M),_o.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,M,x),vo.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,M,x),Mo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,M,x)}else this.curveType==="catmullrom"&&(_o.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),vo.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Mo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(_o.calc(c),vo.calc(c),Mo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zc(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function yf(s,t){const e=1-s;return e*e*t}function Sf(s,t){return 2*(1-s)*s*t}function wf(s,t){return s*s*t}function As(s,t,e,n){return yf(s,t)+Sf(s,e)+wf(s,n)}function bf(s,t){const e=1-s;return e*e*e*t}function Tf(s,t){const e=1-s;return 3*e*e*s*t}function Ef(s,t){return 3*(1-s)*s*s*t}function Cf(s,t){return s*s*s*t}function Rs(s,t,e,n,i){return bf(s,t)+Tf(s,e)+Ef(s,n)+Cf(s,i)}class sh extends Ln{constructor(t=new $,e=new $,n=new $,i=new $){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new $){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rs(t,i.x,r.x,o.x,a.x),Rs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Af extends Ln{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rs(t,i.x,r.x,o.x,a.x),Rs(t,i.y,r.y,o.y,a.y),Rs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rh extends Ln{constructor(t=new $,e=new $){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new $){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rf extends Ln{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class oh extends Ln{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(As(t,i.x,r.x,o.x),As(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ya extends Ln{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(As(t,i.x,r.x,o.x),As(t,i.y,r.y,o.y),As(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ah extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new $){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(zc(a,c.x,l.x,h.x,u.x),zc(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new $().fromArray(i))}return this}}var Fr=Object.freeze({__proto__:null,ArcCurve:Mf,CatmullRomCurve3:en,CubicBezierCurve:sh,CubicBezierCurve3:Af,EllipseCurve:Xa,LineCurve:rh,LineCurve3:Rf,QuadraticBezierCurve:oh,QuadraticBezierCurve3:Ya,SplineCurve:ah});class Pf extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Fr[i.type]().fromJSON(i))}return this}}class Ta extends Pf{constructor(t){super(),this.type="Path",this.currentPoint=new $,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new rh(this.currentPoint.clone(),new $(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new oh(this.currentPoint.clone(),new $(t,e),new $(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new sh(this.currentPoint.clone(),new $(t,e),new $(n,i),new $(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ah(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new Xa(t,e,n,i,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ln extends be{constructor(t=[new $(0,-.5),new $(.5,0),new $(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=se(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new R,d=new $,f=new R,p=new R,M=new R;let x=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:x=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-x,f.z=g*0,M.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(M.x,M.y,M.z);break;default:x=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-x,f.z=g*0,p.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),c.push(f.x,f.y,f.z),M.copy(p)}for(let v=0;v<=e;v++){const m=n+v*h*i,_=Math.sin(m),T=Math.cos(m);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*_,u.y=t[w].y,u.z=t[w].x*T,o.push(u.x,u.y,u.z),d.x=v/e,d.y=w/(t.length-1),a.push(d.x,d.y);const b=c[3*w+0]*_,E=c[3*w+1],S=c[3*w+0]*T;l.push(b,E,S)}}for(let v=0;v<e;v++)for(let m=0;m<t.length-1;m++){const _=m+v*t.length,T=_,w=_+t.length,b=_+t.length+1,E=_+1;r.push(T,w,E),r.push(b,E,w)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.points,t.segments,t.phiStart,t.phiLength)}}class ch extends ln{constructor(t=1,e=1,n=4,i=8){const r=new Ta;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new ch(t.radius,t.length,t.capSegments,t.radialSegments)}}class Or extends be{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new R,h=new $;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Or(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Rt extends be{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let p=0;const M=[],x=n/2;let g=0;v(),o===!1&&(t>0&&m(!0),e>0&&m(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function v(){const _=new R,T=new R;let w=0;const b=(e-t)/n;for(let E=0;E<=r;E++){const S=[],y=E/r,C=y*(e-t)+t;for(let z=0;z<=i;z++){const F=z/i,H=F*c+a,j=Math.sin(H),J=Math.cos(H);T.x=C*j,T.y=-y*n+x,T.z=C*J,u.push(T.x,T.y,T.z),_.set(j,b,J).normalize(),d.push(_.x,_.y,_.z),f.push(F,1-y),S.push(p++)}M.push(S)}for(let E=0;E<i;E++)for(let S=0;S<r;S++){const y=M[S][E],C=M[S+1][E],z=M[S+1][E+1],F=M[S][E+1];(t>0||S!==0)&&(h.push(y,C,F),w+=3),(e>0||S!==r-1)&&(h.push(C,z,F),w+=3)}l.addGroup(g,w,0),g+=w}function m(_){const T=p,w=new $,b=new R;let E=0;const S=_===!0?t:e,y=_===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,x*y,0),d.push(0,y,0),f.push(.5,.5),p++;const C=p;for(let z=0;z<=i;z++){const H=z/i*c+a,j=Math.cos(H),J=Math.sin(H);b.x=S*J,b.y=x*y,b.z=S*j,u.push(b.x,b.y,b.z),d.push(0,y,0),w.x=j*.5+.5,w.y=J*.5*y+.5,f.push(w.x,w.y),p++}for(let z=0;z<i;z++){const F=T+z,H=C+z;_===!0?h.push(H,H+1,F):h.push(H+1,H,F),E+=3}l.addGroup(g,E,_===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class He extends Rt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new He(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ks extends be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const m=new R,_=new R,T=new R;for(let w=0;w<e.length;w+=3)f(e[w+0],m),f(e[w+1],_),f(e[w+2],T),c(m,_,T,v)}function c(v,m,_,T){const w=T+1,b=[];for(let E=0;E<=w;E++){b[E]=[];const S=v.clone().lerp(_,E/w),y=m.clone().lerp(_,E/w),C=w-E;for(let z=0;z<=C;z++)z===0&&E===w?b[E][z]=S:b[E][z]=S.clone().lerp(y,z/C)}for(let E=0;E<w;E++)for(let S=0;S<2*(w-E)-1;S++){const y=Math.floor(S/2);S%2===0?(d(b[E][y+1]),d(b[E+1][y]),d(b[E][y])):(d(b[E][y+1]),d(b[E+1][y+1]),d(b[E+1][y]))}}function l(v){const m=new R;for(let _=0;_<r.length;_+=3)m.x=r[_+0],m.y=r[_+1],m.z=r[_+2],m.normalize().multiplyScalar(v),r[_+0]=m.x,r[_+1]=m.y,r[_+2]=m.z}function h(){const v=new R;for(let m=0;m<r.length;m+=3){v.x=r[m+0],v.y=r[m+1],v.z=r[m+2];const _=x(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;o.push(_,1-T)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){const m=o[v+0],_=o[v+2],T=o[v+4],w=Math.max(m,_,T),b=Math.min(m,_,T);w>.9&&b<.1&&(m<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,m){const _=v*3;m.x=t[_+0],m.y=t[_+1],m.z=t[_+2]}function p(){const v=new R,m=new R,_=new R,T=new R,w=new $,b=new $,E=new $;for(let S=0,y=0;S<r.length;S+=9,y+=6){v.set(r[S+0],r[S+1],r[S+2]),m.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),w.set(o[y+0],o[y+1]),b.set(o[y+2],o[y+3]),E.set(o[y+4],o[y+5]),T.copy(v).add(m).add(_).divideScalar(3);const C=x(T);M(w,y+0,v,C),M(b,y+2,m,C),M(E,y+4,_,C)}}function M(v,m,_,T){T<0&&v.x===1&&(o[m]=v.x-1),_.x===0&&_.z===0&&(o[m]=T/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.vertices,t.indices,t.radius,t.details)}}class Vn extends ks{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vn(t.radius,t.detail)}}class Ye extends Ta{constructor(t){super(t),this.uuid=Rn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Ta().fromJSON(i))}return this}}class If{static triangulate(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let o=lh(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let c,l,h,u,d,f,p;if(i&&(o=Ff(t,e,o,n)),t.length>80*n){c=h=t[0],l=u=t[1];for(let M=n;M<r;M+=n)d=t[M],f=t[M+1],d<c&&(c=d),f<l&&(l=f),d>h&&(h=d),f>u&&(u=f);p=Math.max(h-c,u-l),p=p!==0?32767/p:0}return Ns(o,a,n,c,l,p,0),a}}function lh(s,t,e,n,i){let r,o;if(i===Yf(s,t,e,n)>0)for(r=t;r<e;r+=n)o=kc(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=kc(r,s[r],s[r+1],o);return o&&kr(o,o.next)&&(Us(o),o=o.next),o}function Ei(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(kr(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Us(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ns(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Hf(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Nf(s,n,i,r):Lf(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Us(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Df(Ei(s),t,e),Ns(s,t,e,n,i,r,2)):o===2&&Uf(s,t,e,n,i,r):Ns(Ei(s),t,e,n,i,r,1);break}}}function Lf(s){const t=s.prev,e=s,n=s.next;if(Ce(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l;let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Zi(i,a,r,c,o,l,p.x,p.y)&&Ce(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Nf(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Ce(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,p=h<u?h<d?h:d:u<d?u:d,M=a>c?a>l?a:l:c>l?c:l,x=h>u?h>d?h:d:u>d?u:d,g=Ea(f,p,t,e,n),v=Ea(M,x,t,e,n);let m=s.prevZ,_=s.nextZ;for(;m&&m.z>=g&&_&&_.z<=v;){if(m.x>=f&&m.x<=M&&m.y>=p&&m.y<=x&&m!==i&&m!==o&&Zi(a,h,c,u,l,d,m.x,m.y)&&Ce(m.prev,m,m.next)>=0||(m=m.prevZ,_.x>=f&&_.x<=M&&_.y>=p&&_.y<=x&&_!==i&&_!==o&&Zi(a,h,c,u,l,d,_.x,_.y)&&Ce(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;m&&m.z>=g;){if(m.x>=f&&m.x<=M&&m.y>=p&&m.y<=x&&m!==i&&m!==o&&Zi(a,h,c,u,l,d,m.x,m.y)&&Ce(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=M&&_.y>=p&&_.y<=x&&_!==i&&_!==o&&Zi(a,h,c,u,l,d,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Df(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!kr(i,r)&&hh(i,n,n.next,r)&&Ds(i,r)&&Ds(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Us(n),Us(n.next),n=s=r),n=n.next}while(n!==s);return Ei(n)}function Uf(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wf(o,a)){let c=uh(o,a);o=Ei(o,o.next),c=Ei(c,c.next),Ns(o,t,e,n,i,r,0),Ns(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Ff(s,t,e,n){const i=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=lh(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Gf(l));for(i.sort(Of),r=0;r<i.length;r++)e=Bf(i[r],e);return e}function Of(s,t){return s.x-t.x}function Bf(s,t){const e=zf(s,t);if(!e)return t;const n=uh(e,s);return Ei(n,n.next),Ei(e,e.next)}function zf(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Zi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Ds(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&kf(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function kf(s,t){return Ce(s.prev,s,t.prev)<0&&Ce(t.next,s,s.next)<0}function Hf(s,t,e,n){let i=s;do i.z===0&&(i.z=Ea(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Vf(i)}function Vf(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function Ea(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Gf(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Zi(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Wf(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Xf(s,t)&&(Ds(s,t)&&Ds(t,s)&&qf(s,t)&&(Ce(s.prev,s,t.prev)||Ce(s,t.prev,t))||kr(s,t)&&Ce(s.prev,s,s.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function kr(s,t){return s.x===t.x&&s.y===t.y}function hh(s,t,e,n){const i=_r(Ce(s,t,e)),r=_r(Ce(s,t,n)),o=_r(Ce(e,n,s)),a=_r(Ce(e,n,t));return!!(i!==r&&o!==a||i===0&&xr(s,e,t)||r===0&&xr(s,n,t)||o===0&&xr(e,s,n)||a===0&&xr(e,t,n))}function xr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function _r(s){return s>0?1:s<0?-1:0}function Xf(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&hh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ds(s,t){return Ce(s.prev,s,s.next)<0?Ce(s,t,s.next)>=0&&Ce(s,s.prev,t)>=0:Ce(s,t,s.prev)<0||Ce(s,s.next,t)<0}function qf(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function uh(s,t){const e=new Ca(s.i,s.x,s.y),n=new Ca(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function kc(s,t,e,n){const i=new Ca(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Us(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ca(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yf(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class ri{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return ri.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Hc(t),Vc(n,t);let o=t.length;e.forEach(Hc);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Vc(n,e[c]);const a=If.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Hc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Vc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class nn extends be{constructor(t=new Ye([new $(.5,.5),new $(-.5,.5),new $(-.5,-.5),new $(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new qt(i,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Kf;let m,_=!1,T,w,b,E;g&&(m=g.getSpacedPoints(h),_=!0,d=!1,T=g.computeFrenetFrames(h,!1),w=new R,b=new R,E=new R),d||(x=0,f=0,p=0,M=0);const S=a.extractPoints(l);let y=S.shape;const C=S.holes;if(!ri.isClockWise(y)){y=y.reverse();for(let ft=0,ut=C.length;ft<ut;ft++){const U=C[ft];ri.isClockWise(U)&&(C[ft]=U.reverse())}}const F=ri.triangulateShape(y,C),H=y;for(let ft=0,ut=C.length;ft<ut;ft++){const U=C[ft];y=y.concat(U)}function j(ft,ut,U){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(ut,U)}const J=y.length,it=F.length;function Z(ft,ut,U){let Nt,lt,Pt;const gt=ft.x-ut.x,zt=ft.y-ut.y,Mt=U.x-ft.x,N=U.y-ft.y,A=gt*gt+zt*zt,K=gt*N-zt*Mt;if(Math.abs(K)>Number.EPSILON){const ct=Math.sqrt(A),at=Math.sqrt(Mt*Mt+N*N),tt=ut.x-zt/ct,wt=ut.y+gt/ct,vt=U.x-N/at,Tt=U.y+Mt/at,Kt=((vt-tt)*N-(Tt-wt)*Mt)/(gt*N-zt*Mt);Nt=tt+gt*Kt-ft.x,lt=wt+zt*Kt-ft.y;const dt=Nt*Nt+lt*lt;if(dt<=2)return new $(Nt,lt);Pt=Math.sqrt(dt/2)}else{let ct=!1;gt>Number.EPSILON?Mt>Number.EPSILON&&(ct=!0):gt<-Number.EPSILON?Mt<-Number.EPSILON&&(ct=!0):Math.sign(zt)===Math.sign(N)&&(ct=!0),ct?(Nt=-zt,lt=gt,Pt=Math.sqrt(A)):(Nt=gt,lt=zt,Pt=Math.sqrt(A/2))}return new $(Nt/Pt,lt/Pt)}const xt=[];for(let ft=0,ut=H.length,U=ut-1,Nt=ft+1;ft<ut;ft++,U++,Nt++)U===ut&&(U=0),Nt===ut&&(Nt=0),xt[ft]=Z(H[ft],H[U],H[Nt]);const St=[];let At,Wt=xt.concat();for(let ft=0,ut=C.length;ft<ut;ft++){const U=C[ft];At=[];for(let Nt=0,lt=U.length,Pt=lt-1,gt=Nt+1;Nt<lt;Nt++,Pt++,gt++)Pt===lt&&(Pt=0),gt===lt&&(gt=0),At[Nt]=Z(U[Nt],U[Pt],U[gt]);St.push(At),Wt=Wt.concat(At)}for(let ft=0;ft<x;ft++){const ut=ft/x,U=f*Math.cos(ut*Math.PI/2),Nt=p*Math.sin(ut*Math.PI/2)+M;for(let lt=0,Pt=H.length;lt<Pt;lt++){const gt=j(H[lt],xt[lt],Nt);mt(gt.x,gt.y,-U)}for(let lt=0,Pt=C.length;lt<Pt;lt++){const gt=C[lt];At=St[lt];for(let zt=0,Mt=gt.length;zt<Mt;zt++){const N=j(gt[zt],At[zt],Nt);mt(N.x,N.y,-U)}}}const Jt=p+M;for(let ft=0;ft<J;ft++){const ut=d?j(y[ft],Wt[ft],Jt):y[ft];_?(b.copy(T.normals[0]).multiplyScalar(ut.x),w.copy(T.binormals[0]).multiplyScalar(ut.y),E.copy(m[0]).add(b).add(w),mt(E.x,E.y,E.z)):mt(ut.x,ut.y,0)}for(let ft=1;ft<=h;ft++)for(let ut=0;ut<J;ut++){const U=d?j(y[ut],Wt[ut],Jt):y[ut];_?(b.copy(T.normals[ft]).multiplyScalar(U.x),w.copy(T.binormals[ft]).multiplyScalar(U.y),E.copy(m[ft]).add(b).add(w),mt(E.x,E.y,E.z)):mt(U.x,U.y,u/h*ft)}for(let ft=x-1;ft>=0;ft--){const ut=ft/x,U=f*Math.cos(ut*Math.PI/2),Nt=p*Math.sin(ut*Math.PI/2)+M;for(let lt=0,Pt=H.length;lt<Pt;lt++){const gt=j(H[lt],xt[lt],Nt);mt(gt.x,gt.y,u+U)}for(let lt=0,Pt=C.length;lt<Pt;lt++){const gt=C[lt];At=St[lt];for(let zt=0,Mt=gt.length;zt<Mt;zt++){const N=j(gt[zt],At[zt],Nt);_?mt(N.x,N.y+m[h-1].y,m[h-1].x+U):mt(N.x,N.y,u+U)}}}X(),ot();function X(){const ft=i.length/3;if(d){let ut=0,U=J*ut;for(let Nt=0;Nt<it;Nt++){const lt=F[Nt];Ot(lt[2]+U,lt[1]+U,lt[0]+U)}ut=h+x*2,U=J*ut;for(let Nt=0;Nt<it;Nt++){const lt=F[Nt];Ot(lt[0]+U,lt[1]+U,lt[2]+U)}}else{for(let ut=0;ut<it;ut++){const U=F[ut];Ot(U[2],U[1],U[0])}for(let ut=0;ut<it;ut++){const U=F[ut];Ot(U[0]+J*h,U[1]+J*h,U[2]+J*h)}}n.addGroup(ft,i.length/3-ft,0)}function ot(){const ft=i.length/3;let ut=0;ht(H,ut),ut+=H.length;for(let U=0,Nt=C.length;U<Nt;U++){const lt=C[U];ht(lt,ut),ut+=lt.length}n.addGroup(ft,i.length/3-ft,1)}function ht(ft,ut){let U=ft.length;for(;--U>=0;){const Nt=U;let lt=U-1;lt<0&&(lt=ft.length-1);for(let Pt=0,gt=h+x*2;Pt<gt;Pt++){const zt=J*Pt,Mt=J*(Pt+1),N=ut+Nt+zt,A=ut+lt+zt,K=ut+lt+Mt,ct=ut+Nt+Mt;Qt(N,A,K,ct)}}}function mt(ft,ut,U){c.push(ft),c.push(ut),c.push(U)}function Ot(ft,ut,U){Dt(ft),Dt(ut),Dt(U);const Nt=i.length/3,lt=v.generateTopUV(n,i,Nt-3,Nt-2,Nt-1);re(lt[0]),re(lt[1]),re(lt[2])}function Qt(ft,ut,U,Nt){Dt(ft),Dt(ut),Dt(Nt),Dt(ut),Dt(U),Dt(Nt);const lt=i.length/3,Pt=v.generateSideWallUV(n,i,lt-6,lt-3,lt-2,lt-1);re(Pt[0]),re(Pt[1]),re(Pt[3]),re(Pt[1]),re(Pt[2]),re(Pt[3])}function Dt(ft){i.push(c[ft*3+0]),i.push(c[ft*3+1]),i.push(c[ft*3+2])}function re(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Zf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Fr[i.type]().fromJSON(i)),new nn(n,t.options)}}const Kf={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new $(r,o),new $(a,c),new $(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],M=t[r*3],x=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new $(o,1-c),new $(l,1-u),new $(d,1-p),new $(M,1-g)]:[new $(a,1-c),new $(h,1-u),new $(f,1-p),new $(x,1-g)]}};function Zf(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Fs extends ks{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fs(t.radius,t.detail)}}class oe extends ks{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new oe(t.radius,t.detail)}}class Me extends be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],p=[],M=[],x=[];for(let g=0;g<h;g++){const v=g*d-o;for(let m=0;m<l;m++){const _=m*u-r;p.push(_,-v,0),M.push(0,0,1),x.push(m/a),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){const m=v+l*g,_=v+l*(g+1),T=v+1+l*(g+1),w=v+1+l*g;f.push(m,_,w),f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(M,3)),this.setAttribute("uv",new qt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.width,t.height,t.widthSegments,t.heightSegments)}}class Os extends be{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/i,f=new R,p=new $;for(let M=0;M<=i;M++){for(let x=0;x<=n;x++){const g=r+x/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let M=0;M<i;M++){const x=M*(n+1);for(let g=0;g<n;g++){const v=g+x,m=v,_=v+n+1,T=v+n+2,w=v+1;a.push(m,_,w),a.push(_,T,w)}}this.setIndex(a),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Os(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Hr extends be{constructor(t=new Ye([new $(0,.5),new $(-.5,-.5),new $(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new qt(i,3)),this.setAttribute("normal",new qt(r,3)),this.setAttribute("uv",new qt(o,2));function l(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const p=d.holes;ri.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,g=p.length;x<g;x++){const v=p[x];ri.isClockWise(v)===!0&&(p[x]=v.reverse())}const M=ri.triangulateShape(f,p);for(let x=0,g=p.length;x<g;x++){const v=p[x];f=f.concat(v)}for(let x=0,g=f.length;x<g;x++){const v=f[x];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let x=0,g=M.length;x<g;x++){const v=M[x],m=v[0]+u,_=v[1]+u,T=v[2]+u;n.push(m,_,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return jf(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new Hr(n,t.curveSegments)}}function jf(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class le extends be{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new R,d=new R,f=[],p=[],M=[],x=[];for(let g=0;g<=n;g++){const v=[],m=g/n;let _=0;g===0&&o===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const w=T/e;u.x=-t*Math.cos(i+w*r)*Math.sin(o+m*a),u.y=t*Math.cos(o+m*a),u.z=t*Math.sin(i+w*r)*Math.sin(o+m*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),x.push(w+_,1-m),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const m=h[g][v+1],_=h[g][v],T=h[g+1][v],w=h[g+1][v+1];(g!==0||o>0)&&f.push(m,_,w),(g!==n-1||c<Math.PI)&&f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(M,3)),this.setAttribute("uv",new qt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new le(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class jt extends be{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const M=p/i*r,x=f/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(M),u.y=(t+e*Math.cos(x))*Math.sin(M),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const M=(i+1)*f+p-1,x=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,v=(i+1)*f+p;o.push(M,x,v),o.push(x,g,v)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class qe extends be{constructor(t=new Ya(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,c=new R,l=new $;let h=new R;const u=[],d=[],f=[],p=[];M(),this.setIndex(p),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function M(){for(let m=0;m<e;m++)x(m);x(r===!1?e:0),v(),g()}function x(m){h=t.getPointAt(m/e,h);const _=o.normals[m],T=o.binormals[m];for(let w=0;w<=i;w++){const b=w/i*Math.PI*2,E=Math.sin(b),S=-Math.cos(b);c.x=S*_.x+E*T.x,c.y=S*_.y+E*T.y,c.z=S*_.z+E*T.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function g(){for(let m=1;m<=e;m++)for(let _=1;_<=i;_++){const T=(i+1)*(m-1)+(_-1),w=(i+1)*m+(_-1),b=(i+1)*m+_,E=(i+1)*(m-1)+_;p.push(T,w,E),p.push(w,b,E)}}function v(){for(let m=0;m<=e;m++)for(let _=0;_<=i;_++)l.x=m/e,l.y=_/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new qe(new Fr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class _1 extends sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Lt extends Yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class In extends Lt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class $f extends Yn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ct(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Jf extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qf extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Gc={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class td{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}}const ed=new td;class Ka{constructor(t){this.manager=t!==void 0?t:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";class nd extends Ka{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Gc.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Ls("img");function c(){h(),Gc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class v1 extends Ka{constructor(t){super(t)}load(t,e,n,i){const r=new Ve,o=new nd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Za extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class M1 extends Za{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const yo=new ue,Wc=new R,Xc=new R;class fh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new $(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wc),Xc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xc),e.updateMatrixWorld(),yo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const qc=new ue,Ms=new R,So=new R;class id extends fh{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ms.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ms),So.copy(n.position),So.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(So),n.updateMatrixWorld(),i.makeTranslation(-Ms.x,-Ms.y,-Ms.z),qc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qc)}}class dh extends Za{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new id}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ph extends Jl{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class sd extends fh{constructor(){super(new ph(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class y1 extends Za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new sd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class rd extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class S1{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Yc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Yc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Yc(){return performance.now()}const Kc=new ue;class w1{constructor(t,e,n=0,i=1/0){this.ray=new zr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Kc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kc),this}intersectObject(t,e=!0,n=[]){return Aa(t,this,n,e),n.sort(Zc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Aa(t[i],this,n,e);return n.sort(Zc),n}}function Zc(s,t){return s.distance-t.distance}function Aa(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Aa(r[o],t,e,!0)}}class b1 extends _f{constructor(t=10,e=10,n=4473924,i=8947848){n=new Ct(n),i=new Ct(i);const r=e/2,o=t/e,a=t/2,c=[],l=[];for(let d=0,f=0,p=-a;d<=e;d++,p+=o){c.push(-a,0,p,a,0,p),c.push(p,0,-a,p,0,a);const M=d===r?n:i;M.toArray(l,f),f+=3,M.toArray(l,f),f+=3,M.toArray(l,f),f+=3,M.toArray(l,f),f+=3}const h=new be;h.setAttribute("position",new qt(c,3)),h.setAttribute("color",new qt(l,3));const u=new nh({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function jc(s,t,e,n){const i=od(n);switch(e){case Bl:return s*t;case kl:return s*t;case Hl:return s*t*2;case Fa:return s*t/i.components*i.byteLength;case Oa:return s*t/i.components*i.byteLength;case Vl:return s*t*2/i.components*i.byteLength;case Ba:return s*t*2/i.components*i.byteLength;case zl:return s*t*3/i.components*i.byteLength;case Tn:return s*t*4/i.components*i.byteLength;case za:return s*t*4/i.components*i.byteLength;case br:case Tr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Er:case Cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jo:case ta:return Math.max(s,16)*Math.max(t,8)/4;case $o:case Qo:return Math.max(s,8)*Math.max(t,8)/2;case ea:case na:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case oa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case aa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ca:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case la:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ha:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ua:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case fa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case da:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case pa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ma:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ga:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case xa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ar:case _a:case va:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Gl:case Ma:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ya:case Sa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function od(s){switch(s){case qn:case Ul:return{byteLength:1,components:1};case Ps:case Fl:case Bs:return{byteLength:2,components:1};case Da:case Ua:return{byteLength:2,components:4};case bi:case Na:case An:return{byteLength:4,components:1};case Ol:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:La}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=La);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mh(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ad(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],M=u[f];M.start<=p.start+p.count+1?p.count=Math.max(p.count,M.start+M.count-p.start):(++d,u[d]=M)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const M=u[f];s.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ld=`#ifdef USE_ALPHAHASH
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
#endif`,hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pd=`#ifdef USE_AOMAP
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
#endif`,md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gd=`#ifdef USE_BATCHING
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
#endif`,xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,Sd=`#ifdef USE_BUMPMAP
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Id=`#define PI 3.141592653589793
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
} // validated`,Ld=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nd=`vec3 transformedNormal = objectNormal;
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
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zd=`#ifdef USE_GRADIENTMAP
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
}`,jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$d=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qd=`uniform bool receiveShadow;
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
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r0=`PhysicalMaterial material;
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
#endif`,o0=`struct PhysicalMaterial {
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
}`,a0=`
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P0=`#ifdef USE_NORMALMAP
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
#endif`,I0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,Z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ep=`#ifdef USE_TRANSMISSION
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
#endif`,np=`#ifdef USE_TRANSMISSION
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cp=`uniform sampler2D t2D;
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dp=`#include <common>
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
}`,pp=`#if DEPTH_PACKING == 3200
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
}`,mp=`#define DISTANCE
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
}`,gp=`#define DISTANCE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`uniform float scale;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,Sp=`uniform vec3 diffuse;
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
}`,wp=`#define LAMBERT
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
}`,bp=`#define LAMBERT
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
}`,Tp=`#define MATCAP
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
}`,Ep=`#define MATCAP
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
}`,Cp=`#define NORMAL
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
}`,Ap=`#define NORMAL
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
}`,Rp=`#define PHONG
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
}`,Pp=`#define PHONG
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
}`,Ip=`#define STANDARD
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
}`,Lp=`#define STANDARD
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
}`,Np=`#define TOON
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
}`,Dp=`#define TOON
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
}`,Up=`uniform float size;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Op=`#include <common>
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
}`,Bp=`uniform vec3 color;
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
}`,zp=`uniform float rotation;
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
}`,kp=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:cd,alphahash_pars_fragment:ld,alphamap_fragment:hd,alphamap_pars_fragment:ud,alphatest_fragment:fd,alphatest_pars_fragment:dd,aomap_fragment:pd,aomap_pars_fragment:md,batching_pars_vertex:gd,batching_vertex:xd,begin_vertex:_d,beginnormal_vertex:vd,bsdfs:Md,iridescence_fragment:yd,bumpmap_pars_fragment:Sd,clipping_planes_fragment:wd,clipping_planes_pars_fragment:bd,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Ed,color_fragment:Cd,color_pars_fragment:Ad,color_pars_vertex:Rd,color_vertex:Pd,common:Id,cube_uv_reflection_fragment:Ld,defaultnormal_vertex:Nd,displacementmap_pars_vertex:Dd,displacementmap_vertex:Ud,emissivemap_fragment:Fd,emissivemap_pars_fragment:Od,colorspace_fragment:Bd,colorspace_pars_fragment:zd,envmap_fragment:kd,envmap_common_pars_fragment:Hd,envmap_pars_fragment:Vd,envmap_pars_vertex:Gd,envmap_physical_pars_fragment:t0,envmap_vertex:Wd,fog_vertex:Xd,fog_pars_vertex:qd,fog_fragment:Yd,fog_pars_fragment:Kd,gradientmap_pars_fragment:Zd,lightmap_pars_fragment:jd,lights_lambert_fragment:$d,lights_lambert_pars_fragment:Jd,lights_pars_begin:Qd,lights_toon_fragment:e0,lights_toon_pars_fragment:n0,lights_phong_fragment:i0,lights_phong_pars_fragment:s0,lights_physical_fragment:r0,lights_physical_pars_fragment:o0,lights_fragment_begin:a0,lights_fragment_maps:c0,lights_fragment_end:l0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:u0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:d0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:g0,map_particle_pars_fragment:x0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:v0,morphinstance_vertex:M0,morphcolor_vertex:y0,morphnormal_vertex:S0,morphtarget_pars_vertex:w0,morphtarget_vertex:b0,normal_fragment_begin:T0,normal_fragment_maps:E0,normal_pars_fragment:C0,normal_pars_vertex:A0,normal_vertex:R0,normalmap_pars_fragment:P0,clearcoat_normal_fragment_begin:I0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:D0,opaque_fragment:U0,packing:F0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:z0,dithering_pars_fragment:k0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:V0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:q0,skinbase_vertex:Y0,skinning_pars_vertex:K0,skinning_vertex:Z0,skinnormal_vertex:j0,specularmap_fragment:$0,specularmap_pars_fragment:J0,tonemapping_fragment:Q0,tonemapping_pars_fragment:tp,transmission_fragment:ep,transmission_pars_fragment:np,uv_pars_fragment:ip,uv_pars_vertex:sp,uv_vertex:rp,worldpos_vertex:op,background_vert:ap,background_frag:cp,backgroundCube_vert:lp,backgroundCube_frag:hp,cube_vert:up,cube_frag:fp,depth_vert:dp,depth_frag:pp,distanceRGBA_vert:mp,distanceRGBA_frag:gp,equirect_vert:xp,equirect_frag:_p,linedashed_vert:vp,linedashed_frag:Mp,meshbasic_vert:yp,meshbasic_frag:Sp,meshlambert_vert:wp,meshlambert_frag:bp,meshmatcap_vert:Tp,meshmatcap_frag:Ep,meshnormal_vert:Cp,meshnormal_frag:Ap,meshphong_vert:Rp,meshphong_frag:Pp,meshphysical_vert:Ip,meshphysical_frag:Lp,meshtoon_vert:Np,meshtoon_frag:Dp,points_vert:Up,points_frag:Fp,shadow_vert:Op,shadow_frag:Bp,sprite_vert:zp,sprite_frag:kp},yt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Cn={basic:{uniforms:$e([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:$e([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:$e([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:$e([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:$e([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:$e([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:$e([yt.points,yt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:$e([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:$e([yt.common,yt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:$e([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:$e([yt.sprite,yt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:$e([yt.common,yt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:$e([yt.lights,yt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Cn.physical={uniforms:$e([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new $(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new $},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new $},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const vr={r:0,b:0,g:0},di=new Pn,Hp=new ue;function Vp(s,t,e,n,i,r,o){const a=new Ct(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function p(m){let _=m.isScene===!0?m.background:null;return _&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_}function M(m){let _=!1;const T=p(m);T===null?g(a,c):T&&T.isColor&&(g(T,1),_=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(m,_){const T=p(_);T&&(T.isCubeTexture||T.mapping===Br)?(h===void 0&&(h=new P(new te(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:os(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),di.copy(_.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hp.makeRotationFromEuler(di)),h.material.toneMapped=me.getTransfer(T.colorSpace)!==ye,(u!==T||d!==T.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new P(new Me(2,2),new sn({name:"BackgroundMaterial",uniforms:os(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=me.getTransfer(T.colorSpace)!==ye,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,_){m.getRGB(vr,$l(s)),n.buffers.color.setClear(vr.r,vr.g,vr.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(m,_=1){a.set(m),c=_,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,g(a,c)},render:M,addToRenderList:x,dispose:v}}function Gp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(y,C,z,F,H){let j=!1;const J=u(F,z,C);r!==J&&(r=J,l(r.object)),j=f(y,F,z,H),j&&p(y,F,z,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,_(y,C,z,F),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,C,z){const F=z.wireframe===!0;let H=n[y.id];H===void 0&&(H={},n[y.id]=H);let j=H[C.id];j===void 0&&(j={},H[C.id]=j);let J=j[F];return J===void 0&&(J=d(c()),j[F]=J),J}function d(y){const C=[],z=[],F=[];for(let H=0;H<e;H++)C[H]=0,z[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:F,object:y,attributes:{},index:null}}function f(y,C,z,F){const H=r.attributes,j=C.attributes;let J=0;const it=z.getAttributes();for(const Z in it)if(it[Z].location>=0){const St=H[Z];let At=j[Z];if(At===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(At=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(At=y.instanceColor)),St===void 0||St.attribute!==At||At&&St.data!==At.data)return!0;J++}return r.attributesNum!==J||r.index!==F}function p(y,C,z,F){const H={},j=C.attributes;let J=0;const it=z.getAttributes();for(const Z in it)if(it[Z].location>=0){let St=j[Z];St===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(St=y.instanceColor));const At={};At.attribute=St,St&&St.data&&(At.data=St.data),H[Z]=At,J++}r.attributes=H,r.attributesNum=J,r.index=F}function M(){const y=r.newAttributes;for(let C=0,z=y.length;C<z;C++)y[C]=0}function x(y){g(y,0)}function g(y,C){const z=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;z[y]=1,F[y]===0&&(s.enableVertexAttribArray(y),F[y]=1),H[y]!==C&&(s.vertexAttribDivisor(y,C),H[y]=C)}function v(){const y=r.newAttributes,C=r.enabledAttributes;for(let z=0,F=C.length;z<F;z++)C[z]!==y[z]&&(s.disableVertexAttribArray(z),C[z]=0)}function m(y,C,z,F,H,j,J){J===!0?s.vertexAttribIPointer(y,C,z,H,j):s.vertexAttribPointer(y,C,z,F,H,j)}function _(y,C,z,F){M();const H=F.attributes,j=z.getAttributes(),J=C.defaultAttributeValues;for(const it in j){const Z=j[it];if(Z.location>=0){let xt=H[it];if(xt===void 0&&(it==="instanceMatrix"&&y.instanceMatrix&&(xt=y.instanceMatrix),it==="instanceColor"&&y.instanceColor&&(xt=y.instanceColor)),xt!==void 0){const St=xt.normalized,At=xt.itemSize,Wt=t.get(xt);if(Wt===void 0)continue;const Jt=Wt.buffer,X=Wt.type,ot=Wt.bytesPerElement,ht=X===s.INT||X===s.UNSIGNED_INT||xt.gpuType===Na;if(xt.isInterleavedBufferAttribute){const mt=xt.data,Ot=mt.stride,Qt=xt.offset;if(mt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<Z.locationSize;Dt++)g(Z.location+Dt,mt.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Dt=0;Dt<Z.locationSize;Dt++)x(Z.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let Dt=0;Dt<Z.locationSize;Dt++)m(Z.location+Dt,At/Z.locationSize,X,St,Ot*ot,(Qt+At/Z.locationSize*Dt)*ot,ht)}else{if(xt.isInstancedBufferAttribute){for(let mt=0;mt<Z.locationSize;mt++)g(Z.location+mt,xt.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let mt=0;mt<Z.locationSize;mt++)x(Z.location+mt);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let mt=0;mt<Z.locationSize;mt++)m(Z.location+mt,At/Z.locationSize,X,St,At*ot,At/Z.locationSize*mt*ot,ht)}}else if(J!==void 0){const St=J[it];if(St!==void 0)switch(St.length){case 2:s.vertexAttrib2fv(Z.location,St);break;case 3:s.vertexAttrib3fv(Z.location,St);break;case 4:s.vertexAttrib4fv(Z.location,St);break;default:s.vertexAttrib1fv(Z.location,St)}}}}v()}function T(){E();for(const y in n){const C=n[y];for(const z in C){const F=C[z];for(const H in F)h(F[H].object),delete F[H];delete C[z]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const z in C){const F=C[z];for(const H in F)h(F[H].object),delete F[H];delete C[z]}delete n[y.id]}function b(y){for(const C in n){const z=n[C];if(z[y.id]===void 0)continue;const F=z[y.id];for(const H in F)h(F[H].object),delete F[H];delete z[y.id]}}function E(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:M,enableAttribute:x,disableUnusedAttributes:v}}function Wp(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let p=0;for(let M=0;M<u;M++)p+=h[M]*d[M];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Xp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==Tn&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const E=b===Bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==qn&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==An&&!E)}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:v,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:T,maxSamples:w}}function qp(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new gi,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,M=u.clipIntersection,x=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!x)r?h(null):l();else{const v=r?0:n,m=v*4;let _=g.clippingState||null;c.value=_,_=h(p,d,m,f);for(let T=0;T!==m;++T)_[T]=e[T];g.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const M=u!==null?u.length:0;let x=null;if(M!==0){if(x=c.value,p!==!0||x===null){const g=f+M*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<g)&&(x=new Float32Array(g));for(let m=0,_=f;m!==M;++m,_+=4)o.copy(u[m]).applyMatrix4(v,a),o.normal.toArray(x,_),x[_+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,x}}function Yp(s){let t=new WeakMap;function e(o,a){return a===Ko?o.mapping=es:a===Zo&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ko||a===Zo)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new cf(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ji=4,$c=[.125,.215,.35,.446,.526,.582],vi=20,wo=new ph,Jc=new Ct;let bo=null,To=0,Eo=0,Co=!1;const xi=(1+Math.sqrt(5))/2,Yi=1/xi,Qc=[new R(-xi,Yi,0),new R(xi,Yi,0),new R(-Yi,0,xi),new R(Yi,0,xi),new R(0,xi,-Yi),new R(0,xi,Yi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Kp=new R;class tl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=Kp}=r;bo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bo,To,Eo),this._renderer.xr.enabled=Co,t.scissorTest=!1,Mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Bs,format:Tn,colorSpace:rs,depthBuffer:!1},i=el(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=el(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zp(r)),this._blurMaterial=jp(r,t,e)}return i}_compileMaterial(t){const e=new P(this._lodPlanes[0],t);this._renderer.compile(e,wo)}_sceneToCubeUV(t,e,n,i,r){const c=new gn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Jc),u.toneMapping=ii,u.autoClear=!1;const p=new ie({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),M=new P(new te,p);let x=!1;const g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,x=!0):(p.color.copy(Jc),x=!0);for(let v=0;v<6;v++){const m=v%3;m===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):m===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const _=this._cubeSize;Mr(i,m*_,v>2?_:0,_,_),u.setRenderTarget(i),x&&u.render(M,c),u.render(t,c)}M.geometry.dispose(),M.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===es||t.mapping===ns;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=il()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new P(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Mr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,wo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qc[(i-r-1)%Qc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new P(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vi-1),M=r/p,x=isFinite(r)?1+Math.floor(h*M):vi;x>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${vi}`);const g=[];let v=0;for(let b=0;b<vi;++b){const E=b/M,S=Math.exp(-E*E/2);g.push(S),b===0?v+=S:b<x&&(v+=2*S)}for(let b=0;b<g.length;b++)g[b]=g[b]/v;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:m}=this;d.dTheta.value=p,d.mipInt.value=m-n;const _=this._sizeLods[i],T=3*_*(i>m-ji?i-m+ji:0),w=4*(this._cubeSize-_);Mr(e,T,w,3*_,2*_),c.setRenderTarget(e),c.render(u,wo)}}function Zp(s){const t=[],e=[],n=[];let i=s;const r=s-ji+1+$c.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-ji?c=$c[o-s+ji-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,M=3,x=2,g=1,v=new Float32Array(M*p*f),m=new Float32Array(x*p*f),_=new Float32Array(g*p*f);for(let w=0;w<f;w++){const b=w%3*2/3-1,E=w>2?0:-1,S=[b,E,0,b+2/3,E,0,b+2/3,E+1,0,b,E,0,b+2/3,E+1,0,b,E+1,0];v.set(S,M*p*w),m.set(d,x*p*w);const y=[w,w,w,w,w,w];_.set(y,g*p*w)}const T=new be;T.setAttribute("position",new Qe(v,M)),T.setAttribute("uv",new Qe(m,x)),T.setAttribute("faceIndex",new Qe(_,g)),t.push(T),i>ji&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function el(s,t,e){const n=new Ti(s,t,e);return n.texture.mapping=Br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function jp(s,t,e){const n=new Float32Array(vi),i=new R(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ja(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function nl(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ja(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function il(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function ja(){return`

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
	`}function $p(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ko||c===Zo,h=c===es||c===ns;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new tl(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new tl(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Jp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&mi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Qp(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,p=u.attributes.position;let M=0;if(f!==null){const v=f.array;M=f.version;for(let m=0,_=v.length;m<_;m+=3){const T=v[m+0],w=v[m+1],b=v[m+2];d.push(T,w,w,b,b,T)}}else if(p!==void 0){const v=p.array;M=p.version;for(let m=0,_=v.length/3-1;m<_;m+=3){const T=m+0,w=m+1,b=m+2;d.push(T,w,w,b,b,T)}}else return;const x=new(ql(d)?jl:Zl)(d,1);x.version=M;const g=r.get(u);g&&t.remove(g),r.set(u,x)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function tm(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];e.update(x,n,1)}function u(d,f,p,M){if(p===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<d.length;g++)l(d[g]/o,f[g],M[g]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,M,0,p);let g=0;for(let v=0;v<p;v++)g+=f[v]*M[v];e.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function em(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function nm(s,t,e){const n=new WeakMap,i=new Se;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let m=0;f===!0&&(m=1),p===!0&&(m=2),M===!0&&(m=3);let _=a.attributes.position.count*m,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const w=new Float32Array(_*T*4*u),b=new Yl(w,_,T,u);b.type=An,b.needsUpdate=!0;const E=m*4;for(let y=0;y<u;y++){const C=x[y],z=g[y],F=v[y],H=_*T*4*y;for(let j=0;j<C.count;j++){const J=j*E;f===!0&&(i.fromBufferAttribute(C,j),w[H+J+0]=i.x,w[H+J+1]=i.y,w[H+J+2]=i.z,w[H+J+3]=0),p===!0&&(i.fromBufferAttribute(z,j),w[H+J+4]=i.x,w[H+J+5]=i.y,w[H+J+6]=i.z,w[H+J+7]=0),M===!0&&(i.fromBufferAttribute(F,j),w[H+J+8]=i.x,w[H+J+9]=i.y,w[H+J+10]=i.z,w[H+J+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:b,size:new $(_,T)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let M=0;M<l.length;M++)f+=l[M];const p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function im(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const gh=new Ve,sl=new ih(1,1),xh=new Yl,_h=new Wu,vh=new Ql,rl=[],ol=[],al=new Float32Array(16),cl=new Float32Array(9),ll=new Float32Array(4);function cs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=rl[i];if(r===void 0&&(r=new Float32Array(i),rl[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Vr(s,t){let e=ol[t];e===void 0&&(e=new Int32Array(t),ol[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function sm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Ue(e,t)}}function om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Ue(e,t)}}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Ue(e,t)}}function cm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;ll.set(n),s.uniformMatrix2fv(this.addr,!1,ll),Ue(e,n)}}function lm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;cl.set(n),s.uniformMatrix3fv(this.addr,!1,cl),Ue(e,n)}}function hm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;al.set(n),s.uniformMatrix4fv(this.addr,!1,al),Ue(e,n)}}function um(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function fm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Ue(e,t)}}function dm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Ue(e,t)}}function pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Ue(e,t)}}function mm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Ue(e,t)}}function xm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Ue(e,t)}}function _m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Ue(e,t)}}function vm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(sl.compareFunction=Wl,r=sl):r=gh,e.setTexture2D(t||r,i)}function Mm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||_h,i)}function ym(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||vh,i)}function Sm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||xh,i)}function wm(s){switch(s){case 5126:return sm;case 35664:return rm;case 35665:return om;case 35666:return am;case 35674:return cm;case 35675:return lm;case 35676:return hm;case 5124:case 35670:return um;case 35667:case 35671:return fm;case 35668:case 35672:return dm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return gm;case 36295:return xm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return Sm}}function bm(s,t){s.uniform1fv(this.addr,t)}function Tm(s,t){const e=cs(t,this.size,2);s.uniform2fv(this.addr,e)}function Em(s,t){const e=cs(t,this.size,3);s.uniform3fv(this.addr,e)}function Cm(s,t){const e=cs(t,this.size,4);s.uniform4fv(this.addr,e)}function Am(s,t){const e=cs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Rm(s,t){const e=cs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Pm(s,t){const e=cs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Im(s,t){s.uniform1iv(this.addr,t)}function Lm(s,t){s.uniform2iv(this.addr,t)}function Nm(s,t){s.uniform3iv(this.addr,t)}function Dm(s,t){s.uniform4iv(this.addr,t)}function Um(s,t){s.uniform1uiv(this.addr,t)}function Fm(s,t){s.uniform2uiv(this.addr,t)}function Om(s,t){s.uniform3uiv(this.addr,t)}function Bm(s,t){s.uniform4uiv(this.addr,t)}function zm(s,t,e){const n=this.cache,i=t.length,r=Vr(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||gh,r[o])}function km(s,t,e){const n=this.cache,i=t.length,r=Vr(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||_h,r[o])}function Hm(s,t,e){const n=this.cache,i=t.length,r=Vr(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||vh,r[o])}function Vm(s,t,e){const n=this.cache,i=t.length,r=Vr(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||xh,r[o])}function Gm(s){switch(s){case 5126:return bm;case 35664:return Tm;case 35665:return Em;case 35666:return Cm;case 35674:return Am;case 35675:return Rm;case 35676:return Pm;case 5124:case 35670:return Im;case 35667:case 35671:return Lm;case 35668:case 35672:return Nm;case 35669:case 35673:return Dm;case 5125:return Um;case 36294:return Fm;case 36295:return Om;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Vm}}class Wm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wm(e.type)}}class Xm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gm(e.type)}}class qm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Ao=/(\w+)(\])?(\[|\.)?/g;function hl(s,t){s.seq.push(t),s.map[t.id]=t}function Ym(s,t,e){const n=s.name,i=n.length;for(Ao.lastIndex=0;;){const r=Ao.exec(n),o=Ao.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){hl(e,l===void 0?new Wm(a,s,t):new Xm(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new qm(a),hl(e,u)),e=u}}}class Rr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Ym(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function ul(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Km=37297;let Zm=0;function jm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const fl=new ee;function $m(s){me._getMatrix(fl,me.workingColorSpace,s);const t=`mat3( ${fl.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(s)){case Ir:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function dl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+jm(s.getShaderSource(t),o)}else return i}function Jm(s,t){const e=$m(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Qm(s,t){let e;switch(t){case tu:e="Linear";break;case eu:e="Reinhard";break;case nu:e="Cineon";break;case iu:e="ACESFilmic";break;case ru:e="AgX";break;case ou:e="Neutral";break;case su:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const yr=new R;function tg(){me.getLuminanceCoefficients(yr);const s=yr.x.toFixed(4),t=yr.y.toFixed(4),e=yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function ng(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ig(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ts(s){return s!==""}function pl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ml(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ra(s){return s.replace(sg,og)}const rg=new Map;function og(s,t){let e=ne[t];if(e===void 0){const n=rg.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ra(e)}const ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gl(s){return s.replace(ag,cg)}function cg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function xl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function lg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ll?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Nh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function hg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case Br:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ug(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ns:t="ENVMAP_MODE_REFRACTION";break}return t}function fg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Nl:t="ENVMAP_BLENDING_MULTIPLY";break;case Jh:t="ENVMAP_BLENDING_MIX";break;case Qh:t="ENVMAP_BLENDING_ADD";break}return t}function dg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function pg(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=lg(e),l=hg(e),h=ug(e),u=fg(e),d=dg(e),f=eg(e),p=ng(r),M=i.createProgram();let x,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ts).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ts).join(`
`),g.length>0&&(g+=`
`)):(x=[xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),g=[xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?ne.tonemapping_pars_fragment:"",e.toneMapping!==ii?Qm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Jm("linearToOutputTexel",e.outputColorSpace),tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ts).join(`
`)),o=Ra(o),o=pl(o,e),o=ml(o,e),a=Ra(a),a=pl(a,e),a=ml(a,e),o=gl(o),a=gl(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const m=v+x+o,_=v+g+a,T=ul(i,i.VERTEX_SHADER,m),w=ul(i,i.FRAGMENT_SHADER,_);i.attachShader(M,T),i.attachShader(M,w),e.index0AttributeName!==void 0?i.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function b(C){if(s.debug.checkShaderErrors){const z=i.getProgramInfoLog(M).trim(),F=i.getShaderInfoLog(T).trim(),H=i.getShaderInfoLog(w).trim();let j=!0,J=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,M,T,w);else{const it=dl(i,T,"vertex"),Z=dl(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+it+`
`+Z)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||H==="")&&(J=!1);J&&(C.diagnostics={runnable:j,programLog:z,vertexShader:{log:F,prefix:x},fragmentShader:{log:H,prefix:g}})}i.deleteShader(T),i.deleteShader(w),E=new Rr(i,M),S=ig(i,M)}let E;this.getUniforms=function(){return E===void 0&&b(this),E};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(M,Km)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zm++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=T,this.fragmentShader=w,this}let mg=0;class gg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new xg(t),e.set(t,n)),n}}class xg{constructor(t){this.id=mg++,this.code=t,this.usedTimes=0}}function _g(s,t,e,n,i,r,o){const a=new Ga,c=new gg,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(S){return l.add(S),S===0?"uv":`uv${S}`}function x(S,y,C,z,F){const H=z.fog,j=F.geometry,J=S.isMeshStandardMaterial?z.environment:null,it=(S.isMeshStandardMaterial?e:t).get(S.envMap||J),Z=it&&it.mapping===Br?it.image.height:null,xt=p[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const St=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,At=St!==void 0?St.length:0;let Wt=0;j.morphAttributes.position!==void 0&&(Wt=1),j.morphAttributes.normal!==void 0&&(Wt=2),j.morphAttributes.color!==void 0&&(Wt=3);let Jt,X,ot,ht;if(xt){const Ht=Cn[xt];Jt=Ht.vertexShader,X=Ht.fragmentShader}else Jt=S.vertexShader,X=S.fragmentShader,c.update(S),ot=c.getVertexShaderID(S),ht=c.getFragmentShaderID(S);const mt=s.getRenderTarget(),Ot=s.state.buffers.depth.getReversed(),Qt=F.isInstancedMesh===!0,Dt=F.isBatchedMesh===!0,re=!!S.map,ft=!!S.matcap,ut=!!it,U=!!S.aoMap,Nt=!!S.lightMap,lt=!!S.bumpMap,Pt=!!S.normalMap,gt=!!S.displacementMap,zt=!!S.emissiveMap,Mt=!!S.metalnessMap,N=!!S.roughnessMap,A=S.anisotropy>0,K=S.clearcoat>0,ct=S.dispersion>0,at=S.iridescence>0,tt=S.sheen>0,wt=S.transmission>0,vt=A&&!!S.anisotropyMap,Tt=K&&!!S.clearcoatMap,Kt=K&&!!S.clearcoatNormalMap,dt=K&&!!S.clearcoatRoughnessMap,It=at&&!!S.iridescenceMap,Vt=at&&!!S.iridescenceThicknessMap,B=tt&&!!S.sheenColorMap,k=tt&&!!S.sheenRoughnessMap,V=!!S.specularMap,Y=!!S.specularColorMap,Q=!!S.specularIntensityMap,D=wt&&!!S.transmissionMap,rt=wt&&!!S.thicknessMap,I=!!S.gradientMap,O=!!S.alphaMap,G=S.alphaTest>0,nt=!!S.alphaHash,_t=!!S.extensions;let Bt=ii;S.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Bt=s.toneMapping);const kt={shaderID:xt,shaderType:S.type,shaderName:S.name,vertexShader:Jt,fragmentShader:X,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:ht,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Dt,batchingColor:Dt&&F._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&F.instanceColor!==null,instancingMorph:Qt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:mt===null?s.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:rs,alphaToCoverage:!!S.alphaToCoverage,map:re,matcap:ft,envMap:ut,envMapMode:ut&&it.mapping,envMapCubeUVHeight:Z,aoMap:U,lightMap:Nt,bumpMap:lt,normalMap:Pt,displacementMap:d&&gt,emissiveMap:zt,normalMapObjectSpace:Pt&&S.normalMapType===hu,normalMapTangentSpace:Pt&&S.normalMapType===ka,metalnessMap:Mt,roughnessMap:N,anisotropy:A,anisotropyMap:vt,clearcoat:K,clearcoatMap:Tt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:dt,dispersion:ct,iridescence:at,iridescenceMap:It,iridescenceThicknessMap:Vt,sheen:tt,sheenColorMap:B,sheenRoughnessMap:k,specularMap:V,specularColorMap:Y,specularIntensityMap:Q,transmission:wt,transmissionMap:D,thicknessMap:rt,gradientMap:I,opaque:S.transparent===!1&&S.blending===ni&&S.alphaToCoverage===!1,alphaMap:O,alphaTest:G,alphaHash:nt,combine:S.combine,mapUv:re&&M(S.map.channel),aoMapUv:U&&M(S.aoMap.channel),lightMapUv:Nt&&M(S.lightMap.channel),bumpMapUv:lt&&M(S.bumpMap.channel),normalMapUv:Pt&&M(S.normalMap.channel),displacementMapUv:gt&&M(S.displacementMap.channel),emissiveMapUv:zt&&M(S.emissiveMap.channel),metalnessMapUv:Mt&&M(S.metalnessMap.channel),roughnessMapUv:N&&M(S.roughnessMap.channel),anisotropyMapUv:vt&&M(S.anisotropyMap.channel),clearcoatMapUv:Tt&&M(S.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&M(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&M(S.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&M(S.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&M(S.iridescenceThicknessMap.channel),sheenColorMapUv:B&&M(S.sheenColorMap.channel),sheenRoughnessMapUv:k&&M(S.sheenRoughnessMap.channel),specularMapUv:V&&M(S.specularMap.channel),specularColorMapUv:Y&&M(S.specularColorMap.channel),specularIntensityMapUv:Q&&M(S.specularIntensityMap.channel),transmissionMapUv:D&&M(S.transmissionMap.channel),thicknessMapUv:rt&&M(S.thicknessMap.channel),alphaMapUv:O&&M(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Pt||A),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!j.attributes.uv&&(re||O),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ot,skinning:F.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Wt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Bt,decodeVideoTexture:re&&S.map.isVideoTexture===!0&&me.getTransfer(S.map.colorSpace)===ye,decodeVideoTextureEmissive:zt&&S.emissiveMap.isVideoTexture===!0&&me.getTransfer(S.emissiveMap.colorSpace)===ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ce,flipSided:S.side===Ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:_t&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&S.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function g(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(v(y,S),m(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function v(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function m(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const y=p[S.type];let C;if(y){const z=Cn[y];C=sf.clone(z.uniforms)}else C=S.uniforms;return C}function T(S,y){let C;for(let z=0,F=h.length;z<F;z++){const H=h[z];if(H.cacheKey===y){C=H,++C.usedTimes;break}}return C===void 0&&(C=new pg(s,y,S,r),h.push(C)),C}function w(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function b(S){c.remove(S)}function E(){c.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:_,acquireProgram:T,releaseProgram:w,releaseShaderCache:b,programs:h,dispose:E}}function vg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Mg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function _l(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function vl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,p,M,x){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:M,group:x},s[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=M,g.group=x),t++,g}function a(u,d,f,p,M,x){const g=o(u,d,f,p,M,x);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):e.push(g)}function c(u,d,f,p,M,x){const g=o(u,d,f,p,M,x);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):e.unshift(g)}function l(u,d){e.length>1&&e.sort(u||Mg),n.length>1&&n.sort(d||_l),i.length>1&&i.sort(d||_l)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function yg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new vl,s.set(n,[o])):i>=r.length?(o=new vl,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Sg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Ct};break;case"SpotLight":e={position:new R,direction:new R,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function wg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let bg=0;function Tg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Eg(s){const t=new Sg,e=wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);const i=new R,r=new ue,o=new ue;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,p=0,M=0,x=0,g=0,v=0,m=0,_=0,T=0,w=0,b=0;l.sort(Tg);for(let S=0,y=l.length;S<y;S++){const C=l[S],z=C.color,F=C.intensity,H=C.distance,j=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=z.r*F,u+=z.g*F,d+=z.b*F;else if(C.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(C.sh.coefficients[J],F);b++}else if(C.isDirectionalLight){const J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const it=C.shadow,Z=e.get(C);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,n.directionalShadow[f]=Z,n.directionalShadowMap[f]=j,n.directionalShadowMatrix[f]=C.shadow.matrix,v++}n.directional[f]=J,f++}else if(C.isSpotLight){const J=t.get(C);J.position.setFromMatrixPosition(C.matrixWorld),J.color.copy(z).multiplyScalar(F),J.distance=H,J.coneCos=Math.cos(C.angle),J.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),J.decay=C.decay,n.spot[M]=J;const it=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,it.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[M]=it.matrix,C.castShadow){const Z=e.get(C);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,n.spotShadow[M]=Z,n.spotShadowMap[M]=j,_++}M++}else if(C.isRectAreaLight){const J=t.get(C);J.color.copy(z).multiplyScalar(F),J.halfWidth.set(C.width*.5,0,0),J.halfHeight.set(0,C.height*.5,0),n.rectArea[x]=J,x++}else if(C.isPointLight){const J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),J.distance=C.distance,J.decay=C.decay,C.castShadow){const it=C.shadow,Z=e.get(C);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,Z.shadowCameraNear=it.camera.near,Z.shadowCameraFar=it.camera.far,n.pointShadow[p]=Z,n.pointShadowMap[p]=j,n.pointShadowMatrix[p]=C.shadow.matrix,m++}n.point[p]=J,p++}else if(C.isHemisphereLight){const J=t.get(C);J.skyColor.copy(C.color).multiplyScalar(F),J.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[g]=J,g++}}x>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const E=n.hash;(E.directionalLength!==f||E.pointLength!==p||E.spotLength!==M||E.rectAreaLength!==x||E.hemiLength!==g||E.numDirectionalShadows!==v||E.numPointShadows!==m||E.numSpotShadows!==_||E.numSpotMaps!==T||E.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=M,n.rectArea.length=x,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=m,n.pointShadowMap.length=m,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=m,n.spotLightMatrix.length=_+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,E.directionalLength=f,E.pointLength=p,E.spotLength=M,E.rectAreaLength=x,E.hemiLength=g,E.numDirectionalShadows=v,E.numPointShadows=m,E.numSpotShadows=_,E.numSpotMaps=T,E.numLightProbes=b,n.version=bg++)}function c(l,h){let u=0,d=0,f=0,p=0,M=0;const x=h.matrixWorldInverse;for(let g=0,v=l.length;g<v;g++){const m=l[g];if(m.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(m.matrixWorld),i.setFromMatrixPosition(m.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(x),u++}else if(m.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(m.matrixWorld),i.setFromMatrixPosition(m.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(x),f++}else if(m.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(x),o.identity(),r.copy(m.matrixWorld),r.premultiply(x),o.extractRotation(r),_.halfWidth.set(m.width*.5,0,0),_.halfHeight.set(0,m.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(m.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(x),d++}else if(m.isHemisphereLight){const _=n.hemi[M];_.direction.setFromMatrixPosition(m.matrixWorld),_.direction.transformDirection(x),M++}}}return{setup:a,setupView:c,state:n}}function Ml(s){const t=new Eg(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Cg(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Ml(s),t.set(i,[a])):r>=o.length?(a=new Ml(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rg=`uniform sampler2D shadow_pass;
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
}`;function Pg(s,t,e){let n=new Wa;const i=new $,r=new $,o=new Se,a=new Jf({depthPacking:lu}),c=new Qf,l={},h=e.maxTextureSize,u={[Xn]:Ke,[Ke]:Xn,[ce]:ce},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $},radius:{value:4}},vertexShader:Ag,fragmentShader:Rg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new be;p.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new P(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ll;let g=this.type;this.render=function(w,b,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;const S=s.getRenderTarget(),y=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),z=s.state;z.setBlending(ei),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const F=g!==Hn&&this.type===Hn,H=g===Hn&&this.type!==Hn;for(let j=0,J=w.length;j<J;j++){const it=w[j],Z=it.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);const xt=Z.getFrameExtents();if(i.multiply(xt),r.copy(Z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/xt.x),i.x=r.x*xt.x,Z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/xt.y),i.y=r.y*xt.y,Z.mapSize.y=r.y)),Z.map===null||F===!0||H===!0){const At=this.type!==Hn?{minFilter:hn,magFilter:hn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Ti(i.x,i.y,At),Z.map.texture.name=it.name+".shadowMap",Z.camera.updateProjectionMatrix()}s.setRenderTarget(Z.map),s.clear();const St=Z.getViewportCount();for(let At=0;At<St;At++){const Wt=Z.getViewport(At);o.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),z.viewport(o),Z.updateMatrices(it,At),n=Z.getFrustum(),_(b,E,Z.camera,it,this.type)}Z.isPointLightShadow!==!0&&this.type===Hn&&v(Z,E),Z.needsUpdate=!1}g=this.type,x.needsUpdate=!1,s.setRenderTarget(S,y,C)};function v(w,b){const E=t.update(M);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ti(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(b,null,E,d,M,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(b,null,E,f,M,null)}function m(w,b,E,S){let y=null;const C=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)y=C;else if(y=E.isPointLight===!0?c:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const z=y.uuid,F=b.uuid;let H=l[z];H===void 0&&(H={},l[z]=H);let j=H[F];j===void 0&&(j=y.clone(),H[F]=j,b.addEventListener("dispose",T)),y=j}if(y.visible=b.visible,y.wireframe=b.wireframe,S===Hn?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:u[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=s.properties.get(y);z.light=E}return y}function _(w,b,E,S,y){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Hn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const F=t.update(w),H=w.material;if(Array.isArray(H)){const j=F.groups;for(let J=0,it=j.length;J<it;J++){const Z=j[J],xt=H[Z.materialIndex];if(xt&&xt.visible){const St=m(w,xt,S,y);w.onBeforeShadow(s,w,b,E,F,St,Z),s.renderBufferDirect(E,null,F,St,w,Z),w.onAfterShadow(s,w,b,E,F,St,Z)}}}else if(H.visible){const j=m(w,H,S,y);w.onBeforeShadow(s,w,b,E,F,j,null),s.renderBufferDirect(E,null,F,j,w,null),w.onAfterShadow(s,w,b,E,F,j,null)}}const z=w.children;for(let F=0,H=z.length;F<H;F++)_(z[F],b,E,S,y)}function T(w){w.target.removeEventListener("dispose",T);for(const E in l){const S=l[E],y=w.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Ig={[Ho]:Vo,[Go]:qo,[Wo]:Yo,[ts]:Xo,[Vo]:Ho,[qo]:Go,[Yo]:Wo,[Xo]:ts};function Lg(s,t){function e(){let D=!1;const rt=new Se;let I=null;const O=new Se(0,0,0,0);return{setMask:function(G){I!==G&&!D&&(s.colorMask(G,G,G,G),I=G)},setLocked:function(G){D=G},setClear:function(G,nt,_t,Bt,kt){kt===!0&&(G*=Bt,nt*=Bt,_t*=Bt),rt.set(G,nt,_t,Bt),O.equals(rt)===!1&&(s.clearColor(G,nt,_t,Bt),O.copy(rt))},reset:function(){D=!1,I=null,O.set(-1,0,0,0)}}}function n(){let D=!1,rt=!1,I=null,O=null,G=null;return{setReversed:function(nt){if(rt!==nt){const _t=t.get("EXT_clip_control");rt?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT);const Bt=G;G=null,this.setClear(Bt)}rt=nt},getReversed:function(){return rt},setTest:function(nt){nt?mt(s.DEPTH_TEST):Ot(s.DEPTH_TEST)},setMask:function(nt){I!==nt&&!D&&(s.depthMask(nt),I=nt)},setFunc:function(nt){if(rt&&(nt=Ig[nt]),O!==nt){switch(nt){case Ho:s.depthFunc(s.NEVER);break;case Vo:s.depthFunc(s.ALWAYS);break;case Go:s.depthFunc(s.LESS);break;case ts:s.depthFunc(s.LEQUAL);break;case Wo:s.depthFunc(s.EQUAL);break;case Xo:s.depthFunc(s.GEQUAL);break;case qo:s.depthFunc(s.GREATER);break;case Yo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}O=nt}},setLocked:function(nt){D=nt},setClear:function(nt){G!==nt&&(rt&&(nt=1-nt),s.clearDepth(nt),G=nt)},reset:function(){D=!1,I=null,O=null,G=null,rt=!1}}}function i(){let D=!1,rt=null,I=null,O=null,G=null,nt=null,_t=null,Bt=null,kt=null;return{setTest:function(Ht){D||(Ht?mt(s.STENCIL_TEST):Ot(s.STENCIL_TEST))},setMask:function(Ht){rt!==Ht&&!D&&(s.stencilMask(Ht),rt=Ht)},setFunc:function(Ht,he,we){(I!==Ht||O!==he||G!==we)&&(s.stencilFunc(Ht,he,we),I=Ht,O=he,G=we)},setOp:function(Ht,he,we){(nt!==Ht||_t!==he||Bt!==we)&&(s.stencilOp(Ht,he,we),nt=Ht,_t=he,Bt=we)},setLocked:function(Ht){D=Ht},setClear:function(Ht){kt!==Ht&&(s.clearStencil(Ht),kt=Ht)},reset:function(){D=!1,rt=null,I=null,O=null,G=null,nt=null,_t=null,Bt=null,kt=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,M=!1,x=null,g=null,v=null,m=null,_=null,T=null,w=null,b=new Ct(0,0,0),E=0,S=!1,y=null,C=null,z=null,F=null,H=null;const j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,it=0;const Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Z)[1]),J=it>=1):Z.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),J=it>=2);let xt=null,St={};const At=s.getParameter(s.SCISSOR_BOX),Wt=s.getParameter(s.VIEWPORT),Jt=new Se().fromArray(At),X=new Se().fromArray(Wt);function ot(D,rt,I,O){const G=new Uint8Array(4),nt=s.createTexture();s.bindTexture(D,nt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let _t=0;_t<I;_t++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,O,0,s.RGBA,s.UNSIGNED_BYTE,G):s.texImage2D(rt+_t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,G);return nt}const ht={};ht[s.TEXTURE_2D]=ot(s.TEXTURE_2D,s.TEXTURE_2D,1),ht[s.TEXTURE_CUBE_MAP]=ot(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[s.TEXTURE_2D_ARRAY]=ot(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ht[s.TEXTURE_3D]=ot(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(s.DEPTH_TEST),o.setFunc(ts),lt(!1),Pt(sc),mt(s.CULL_FACE),U(ei);function mt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Ot(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Qt(D,rt){return u[D]!==rt?(s.bindFramebuffer(D,rt),u[D]=rt,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=rt),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=rt),!0):!1}function Dt(D,rt){let I=f,O=!1;if(D){I=d.get(rt),I===void 0&&(I=[],d.set(rt,I));const G=D.textures;if(I.length!==G.length||I[0]!==s.COLOR_ATTACHMENT0){for(let nt=0,_t=G.length;nt<_t;nt++)I[nt]=s.COLOR_ATTACHMENT0+nt;I.length=G.length,O=!0}}else I[0]!==s.BACK&&(I[0]=s.BACK,O=!0);O&&s.drawBuffers(I)}function re(D){return p!==D?(s.useProgram(D),p=D,!0):!1}const ft={[_i]:s.FUNC_ADD,[Uh]:s.FUNC_SUBTRACT,[Fh]:s.FUNC_REVERSE_SUBTRACT};ft[Oh]=s.MIN,ft[Bh]=s.MAX;const ut={[zh]:s.ZERO,[kh]:s.ONE,[Hh]:s.SRC_COLOR,[zo]:s.SRC_ALPHA,[Yh]:s.SRC_ALPHA_SATURATE,[Xh]:s.DST_COLOR,[Gh]:s.DST_ALPHA,[Vh]:s.ONE_MINUS_SRC_COLOR,[ko]:s.ONE_MINUS_SRC_ALPHA,[qh]:s.ONE_MINUS_DST_COLOR,[Wh]:s.ONE_MINUS_DST_ALPHA,[Kh]:s.CONSTANT_COLOR,[Zh]:s.ONE_MINUS_CONSTANT_COLOR,[jh]:s.CONSTANT_ALPHA,[$h]:s.ONE_MINUS_CONSTANT_ALPHA};function U(D,rt,I,O,G,nt,_t,Bt,kt,Ht){if(D===ei){M===!0&&(Ot(s.BLEND),M=!1);return}if(M===!1&&(mt(s.BLEND),M=!0),D!==Dh){if(D!==x||Ht!==S){if((g!==_i||_!==_i)&&(s.blendEquation(s.FUNC_ADD),g=_i,_=_i),Ht)switch(D){case ni:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pe:s.blendFunc(s.ONE,s.ONE);break;case rc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case oc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ni:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pe:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case rc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case oc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,m=null,T=null,w=null,b.set(0,0,0),E=0,x=D,S=Ht}return}G=G||rt,nt=nt||I,_t=_t||O,(rt!==g||G!==_)&&(s.blendEquationSeparate(ft[rt],ft[G]),g=rt,_=G),(I!==v||O!==m||nt!==T||_t!==w)&&(s.blendFuncSeparate(ut[I],ut[O],ut[nt],ut[_t]),v=I,m=O,T=nt,w=_t),(Bt.equals(b)===!1||kt!==E)&&(s.blendColor(Bt.r,Bt.g,Bt.b,kt),b.copy(Bt),E=kt),x=D,S=!1}function Nt(D,rt){D.side===ce?Ot(s.CULL_FACE):mt(s.CULL_FACE);let I=D.side===Ke;rt&&(I=!I),lt(I),D.blending===ni&&D.transparent===!1?U(ei):U(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const O=D.stencilWrite;a.setTest(O),O&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),zt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):Ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(D){y!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),y=D)}function Pt(D){D!==Ih?(mt(s.CULL_FACE),D!==C&&(D===sc?s.cullFace(s.BACK):D===Lh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ot(s.CULL_FACE),C=D}function gt(D){D!==z&&(J&&s.lineWidth(D),z=D)}function zt(D,rt,I){D?(mt(s.POLYGON_OFFSET_FILL),(F!==rt||H!==I)&&(s.polygonOffset(rt,I),F=rt,H=I)):Ot(s.POLYGON_OFFSET_FILL)}function Mt(D){D?mt(s.SCISSOR_TEST):Ot(s.SCISSOR_TEST)}function N(D){D===void 0&&(D=s.TEXTURE0+j-1),xt!==D&&(s.activeTexture(D),xt=D)}function A(D,rt,I){I===void 0&&(xt===null?I=s.TEXTURE0+j-1:I=xt);let O=St[I];O===void 0&&(O={type:void 0,texture:void 0},St[I]=O),(O.type!==D||O.texture!==rt)&&(xt!==I&&(s.activeTexture(I),xt=I),s.bindTexture(D,rt||ht[D]),O.type=D,O.texture=rt)}function K(){const D=St[xt];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ct(){try{s.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{s.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{s.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function wt(){try{s.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function vt(){try{s.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Kt(){try{s.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{s.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(){try{s.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Vt(){try{s.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function B(D){Jt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Jt.copy(D))}function k(D){X.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function V(D,rt){let I=l.get(rt);I===void 0&&(I=new WeakMap,l.set(rt,I));let O=I.get(D);O===void 0&&(O=s.getUniformBlockIndex(rt,D.name),I.set(D,O))}function Y(D,rt){const O=l.get(rt).get(D);c.get(rt)!==O&&(s.uniformBlockBinding(rt,O,D.__bindingPointIndex),c.set(rt,O))}function Q(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},xt=null,St={},u={},d=new WeakMap,f=[],p=null,M=!1,x=null,g=null,v=null,m=null,_=null,T=null,w=null,b=new Ct(0,0,0),E=0,S=!1,y=null,C=null,z=null,F=null,H=null,Jt.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Ot,bindFramebuffer:Qt,drawBuffers:Dt,useProgram:re,setBlending:U,setMaterial:Nt,setFlipSided:lt,setCullFace:Pt,setLineWidth:gt,setPolygonOffset:zt,setScissorTest:Mt,activeTexture:N,bindTexture:A,unbindTexture:K,compressedTexImage2D:ct,compressedTexImage3D:at,texImage2D:It,texImage3D:Vt,updateUBOMapping:V,uniformBlockBinding:Y,texStorage2D:Kt,texStorage3D:dt,texSubImage2D:tt,texSubImage3D:wt,compressedTexSubImage2D:vt,compressedTexSubImage3D:Tt,scissor:B,viewport:k,reset:Q}}function Ng(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,A){return f?new OffscreenCanvas(N,A):Ls("canvas")}function M(N,A,K){let ct=1;const at=Mt(N);if((at.width>K||at.height>K)&&(ct=K/Math.max(at.width,at.height)),ct<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const tt=Math.floor(ct*at.width),wt=Math.floor(ct*at.height);u===void 0&&(u=p(tt,wt));const vt=A?p(tt,wt):u;return vt.width=tt,vt.height=wt,vt.getContext("2d").drawImage(N,0,0,tt,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+tt+"x"+wt+")."),vt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),N;return N}function x(N){return N.generateMipmaps}function g(N){s.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function m(N,A,K,ct,at=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let tt=A;if(A===s.RED&&(K===s.FLOAT&&(tt=s.R32F),K===s.HALF_FLOAT&&(tt=s.R16F),K===s.UNSIGNED_BYTE&&(tt=s.R8)),A===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(tt=s.R8UI),K===s.UNSIGNED_SHORT&&(tt=s.R16UI),K===s.UNSIGNED_INT&&(tt=s.R32UI),K===s.BYTE&&(tt=s.R8I),K===s.SHORT&&(tt=s.R16I),K===s.INT&&(tt=s.R32I)),A===s.RG&&(K===s.FLOAT&&(tt=s.RG32F),K===s.HALF_FLOAT&&(tt=s.RG16F),K===s.UNSIGNED_BYTE&&(tt=s.RG8)),A===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(tt=s.RG8UI),K===s.UNSIGNED_SHORT&&(tt=s.RG16UI),K===s.UNSIGNED_INT&&(tt=s.RG32UI),K===s.BYTE&&(tt=s.RG8I),K===s.SHORT&&(tt=s.RG16I),K===s.INT&&(tt=s.RG32I)),A===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),K===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),K===s.UNSIGNED_INT&&(tt=s.RGB32UI),K===s.BYTE&&(tt=s.RGB8I),K===s.SHORT&&(tt=s.RGB16I),K===s.INT&&(tt=s.RGB32I)),A===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),K===s.UNSIGNED_INT&&(tt=s.RGBA32UI),K===s.BYTE&&(tt=s.RGBA8I),K===s.SHORT&&(tt=s.RGBA16I),K===s.INT&&(tt=s.RGBA32I)),A===s.RGB&&K===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),A===s.RGBA){const wt=at?Ir:me.getTransfer(ct);K===s.FLOAT&&(tt=s.RGBA32F),K===s.HALF_FLOAT&&(tt=s.RGBA16F),K===s.UNSIGNED_BYTE&&(tt=wt===ye?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(N,A){let K;return N?A===null||A===bi||A===is?K=s.DEPTH24_STENCIL8:A===An?K=s.DEPTH32F_STENCIL8:A===Ps&&(K=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===bi||A===is?K=s.DEPTH_COMPONENT24:A===An?K=s.DEPTH_COMPONENT32F:A===Ps&&(K=s.DEPTH_COMPONENT16),K}function T(N,A){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==hn&&N.minFilter!==_n?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function w(N){const A=N.target;A.removeEventListener("dispose",w),E(A),A.isVideoTexture&&h.delete(A)}function b(N){const A=N.target;A.removeEventListener("dispose",b),y(A)}function E(N){const A=n.get(N);if(A.__webglInit===void 0)return;const K=N.source,ct=d.get(K);if(ct){const at=ct[A.__cacheKey];at.usedTimes--,at.usedTimes===0&&S(N),Object.keys(ct).length===0&&d.delete(K)}n.remove(N)}function S(N){const A=n.get(N);s.deleteTexture(A.__webglTexture);const K=N.source,ct=d.get(K);delete ct[A.__cacheKey],o.memory.textures--}function y(N){const A=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(A.__webglFramebuffer[ct]))for(let at=0;at<A.__webglFramebuffer[ct].length;at++)s.deleteFramebuffer(A.__webglFramebuffer[ct][at]);else s.deleteFramebuffer(A.__webglFramebuffer[ct]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[ct])}else{if(Array.isArray(A.__webglFramebuffer))for(let ct=0;ct<A.__webglFramebuffer.length;ct++)s.deleteFramebuffer(A.__webglFramebuffer[ct]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ct=0;ct<A.__webglColorRenderbuffer.length;ct++)A.__webglColorRenderbuffer[ct]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[ct]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const K=N.textures;for(let ct=0,at=K.length;ct<at;ct++){const tt=n.get(K[ct]);tt.__webglTexture&&(s.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(K[ct])}n.remove(N)}let C=0;function z(){C=0}function F(){const N=C;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),C+=1,N}function H(N){const A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function j(N,A){const K=n.get(N);if(N.isVideoTexture&&gt(N),N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){const ct=N.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(K,N,A);return}}e.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+A)}function J(N,A){const K=n.get(N);if(N.version>0&&K.__version!==N.version){X(K,N,A);return}e.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+A)}function it(N,A){const K=n.get(N);if(N.version>0&&K.__version!==N.version){X(K,N,A);return}e.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+A)}function Z(N,A){const K=n.get(N);if(N.version>0&&K.__version!==N.version){ot(K,N,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+A)}const xt={[Ne]:s.REPEAT,[yi]:s.CLAMP_TO_EDGE,[jo]:s.MIRRORED_REPEAT},St={[hn]:s.NEAREST,[au]:s.NEAREST_MIPMAP_NEAREST,[Gs]:s.NEAREST_MIPMAP_LINEAR,[_n]:s.LINEAR,[Yr]:s.LINEAR_MIPMAP_NEAREST,[Si]:s.LINEAR_MIPMAP_LINEAR},At={[uu]:s.NEVER,[xu]:s.ALWAYS,[fu]:s.LESS,[Wl]:s.LEQUAL,[du]:s.EQUAL,[gu]:s.GEQUAL,[pu]:s.GREATER,[mu]:s.NOTEQUAL};function Wt(N,A){if(A.type===An&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===_n||A.magFilter===Yr||A.magFilter===Gs||A.magFilter===Si||A.minFilter===_n||A.minFilter===Yr||A.minFilter===Gs||A.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,xt[A.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,xt[A.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,xt[A.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,St[A.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,St[A.minFilter]),A.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,At[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===hn||A.minFilter!==Gs&&A.minFilter!==Si||A.type===An&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const K=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Jt(N,A){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",w));const ct=A.source;let at=d.get(ct);at===void 0&&(at={},d.set(ct,at));const tt=H(A);if(tt!==N.__cacheKey){at[tt]===void 0&&(at[tt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,K=!0),at[tt].usedTimes++;const wt=at[N.__cacheKey];wt!==void 0&&(at[N.__cacheKey].usedTimes--,wt.usedTimes===0&&S(A)),N.__cacheKey=tt,N.__webglTexture=at[tt].texture}return K}function X(N,A,K){let ct=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ct=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ct=s.TEXTURE_3D);const at=Jt(N,A),tt=A.source;e.bindTexture(ct,N.__webglTexture,s.TEXTURE0+K);const wt=n.get(tt);if(tt.version!==wt.__version||at===!0){e.activeTexture(s.TEXTURE0+K);const vt=me.getPrimaries(me.workingColorSpace),Tt=A.colorSpace===ti?null:me.getPrimaries(A.colorSpace),Kt=A.colorSpace===ti||vt===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let dt=M(A.image,!1,i.maxTextureSize);dt=zt(A,dt);const It=r.convert(A.format,A.colorSpace),Vt=r.convert(A.type);let B=m(A.internalFormat,It,Vt,A.colorSpace,A.isVideoTexture);Wt(ct,A);let k;const V=A.mipmaps,Y=A.isVideoTexture!==!0,Q=wt.__version===void 0||at===!0,D=tt.dataReady,rt=T(A,dt);if(A.isDepthTexture)B=_(A.format===ss,A.type),Q&&(Y?e.texStorage2D(s.TEXTURE_2D,1,B,dt.width,dt.height):e.texImage2D(s.TEXTURE_2D,0,B,dt.width,dt.height,0,It,Vt,null));else if(A.isDataTexture)if(V.length>0){Y&&Q&&e.texStorage2D(s.TEXTURE_2D,rt,B,V[0].width,V[0].height);for(let I=0,O=V.length;I<O;I++)k=V[I],Y?D&&e.texSubImage2D(s.TEXTURE_2D,I,0,0,k.width,k.height,It,Vt,k.data):e.texImage2D(s.TEXTURE_2D,I,B,k.width,k.height,0,It,Vt,k.data);A.generateMipmaps=!1}else Y?(Q&&e.texStorage2D(s.TEXTURE_2D,rt,B,dt.width,dt.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt.width,dt.height,It,Vt,dt.data)):e.texImage2D(s.TEXTURE_2D,0,B,dt.width,dt.height,0,It,Vt,dt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Y&&Q&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,B,V[0].width,V[0].height,dt.depth);for(let I=0,O=V.length;I<O;I++)if(k=V[I],A.format!==Tn)if(It!==null)if(Y){if(D)if(A.layerUpdates.size>0){const G=jc(k.width,k.height,A.format,A.type);for(const nt of A.layerUpdates){const _t=k.data.subarray(nt*G/k.data.BYTES_PER_ELEMENT,(nt+1)*G/k.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,I,0,0,nt,k.width,k.height,1,It,_t)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,I,0,0,0,k.width,k.height,dt.depth,It,k.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,I,B,k.width,k.height,dt.depth,0,k.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,I,0,0,0,k.width,k.height,dt.depth,It,Vt,k.data):e.texImage3D(s.TEXTURE_2D_ARRAY,I,B,k.width,k.height,dt.depth,0,It,Vt,k.data)}else{Y&&Q&&e.texStorage2D(s.TEXTURE_2D,rt,B,V[0].width,V[0].height);for(let I=0,O=V.length;I<O;I++)k=V[I],A.format!==Tn?It!==null?Y?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,I,0,0,k.width,k.height,It,k.data):e.compressedTexImage2D(s.TEXTURE_2D,I,B,k.width,k.height,0,k.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?D&&e.texSubImage2D(s.TEXTURE_2D,I,0,0,k.width,k.height,It,Vt,k.data):e.texImage2D(s.TEXTURE_2D,I,B,k.width,k.height,0,It,Vt,k.data)}else if(A.isDataArrayTexture)if(Y){if(Q&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,B,dt.width,dt.height,dt.depth),D)if(A.layerUpdates.size>0){const I=jc(dt.width,dt.height,A.format,A.type);for(const O of A.layerUpdates){const G=dt.data.subarray(O*I/dt.data.BYTES_PER_ELEMENT,(O+1)*I/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,O,dt.width,dt.height,1,It,Vt,G)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,It,Vt,dt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,B,dt.width,dt.height,dt.depth,0,It,Vt,dt.data);else if(A.isData3DTexture)Y?(Q&&e.texStorage3D(s.TEXTURE_3D,rt,B,dt.width,dt.height,dt.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,It,Vt,dt.data)):e.texImage3D(s.TEXTURE_3D,0,B,dt.width,dt.height,dt.depth,0,It,Vt,dt.data);else if(A.isFramebufferTexture){if(Q)if(Y)e.texStorage2D(s.TEXTURE_2D,rt,B,dt.width,dt.height);else{let I=dt.width,O=dt.height;for(let G=0;G<rt;G++)e.texImage2D(s.TEXTURE_2D,G,B,I,O,0,It,Vt,null),I>>=1,O>>=1}}else if(V.length>0){if(Y&&Q){const I=Mt(V[0]);e.texStorage2D(s.TEXTURE_2D,rt,B,I.width,I.height)}for(let I=0,O=V.length;I<O;I++)k=V[I],Y?D&&e.texSubImage2D(s.TEXTURE_2D,I,0,0,It,Vt,k):e.texImage2D(s.TEXTURE_2D,I,B,It,Vt,k);A.generateMipmaps=!1}else if(Y){if(Q){const I=Mt(dt);e.texStorage2D(s.TEXTURE_2D,rt,B,I.width,I.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,It,Vt,dt)}else e.texImage2D(s.TEXTURE_2D,0,B,It,Vt,dt);x(A)&&g(ct),wt.__version=tt.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function ot(N,A,K){if(A.image.length!==6)return;const ct=Jt(N,A),at=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+K);const tt=n.get(at);if(at.version!==tt.__version||ct===!0){e.activeTexture(s.TEXTURE0+K);const wt=me.getPrimaries(me.workingColorSpace),vt=A.colorSpace===ti?null:me.getPrimaries(A.colorSpace),Tt=A.colorSpace===ti||wt===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const Kt=A.isCompressedTexture||A.image[0].isCompressedTexture,dt=A.image[0]&&A.image[0].isDataTexture,It=[];for(let O=0;O<6;O++)!Kt&&!dt?It[O]=M(A.image[O],!0,i.maxCubemapSize):It[O]=dt?A.image[O].image:A.image[O],It[O]=zt(A,It[O]);const Vt=It[0],B=r.convert(A.format,A.colorSpace),k=r.convert(A.type),V=m(A.internalFormat,B,k,A.colorSpace),Y=A.isVideoTexture!==!0,Q=tt.__version===void 0||ct===!0,D=at.dataReady;let rt=T(A,Vt);Wt(s.TEXTURE_CUBE_MAP,A);let I;if(Kt){Y&&Q&&e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,V,Vt.width,Vt.height);for(let O=0;O<6;O++){I=It[O].mipmaps;for(let G=0;G<I.length;G++){const nt=I[G];A.format!==Tn?B!==null?Y?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,G,0,0,nt.width,nt.height,B,nt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,G,V,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,G,0,0,nt.width,nt.height,B,k,nt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,G,V,nt.width,nt.height,0,B,k,nt.data)}}}else{if(I=A.mipmaps,Y&&Q){I.length>0&&rt++;const O=Mt(It[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,V,O.width,O.height)}for(let O=0;O<6;O++)if(dt){Y?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,It[O].width,It[O].height,B,k,It[O].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,V,It[O].width,It[O].height,0,B,k,It[O].data);for(let G=0;G<I.length;G++){const _t=I[G].image[O].image;Y?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,G+1,0,0,_t.width,_t.height,B,k,_t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,G+1,V,_t.width,_t.height,0,B,k,_t.data)}}else{Y?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,B,k,It[O]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,V,B,k,It[O]);for(let G=0;G<I.length;G++){const nt=I[G];Y?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,G+1,0,0,B,k,nt.image[O]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,G+1,V,B,k,nt.image[O])}}}x(A)&&g(s.TEXTURE_CUBE_MAP),tt.__version=at.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function ht(N,A,K,ct,at,tt){const wt=r.convert(K.format,K.colorSpace),vt=r.convert(K.type),Tt=m(K.internalFormat,wt,vt,K.colorSpace),Kt=n.get(A),dt=n.get(K);if(dt.__renderTarget=A,!Kt.__hasExternalTextures){const It=Math.max(1,A.width>>tt),Vt=Math.max(1,A.height>>tt);at===s.TEXTURE_3D||at===s.TEXTURE_2D_ARRAY?e.texImage3D(at,tt,Tt,It,Vt,A.depth,0,wt,vt,null):e.texImage2D(at,tt,Tt,It,Vt,0,wt,vt,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),Pt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,at,dt.__webglTexture,0,lt(A)):(at===s.TEXTURE_2D||at>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ct,at,dt.__webglTexture,tt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(N,A,K){if(s.bindRenderbuffer(s.RENDERBUFFER,N),A.depthBuffer){const ct=A.depthTexture,at=ct&&ct.isDepthTexture?ct.type:null,tt=_(A.stencilBuffer,at),wt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=lt(A);Pt(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,tt,A.width,A.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,tt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,tt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,N)}else{const ct=A.textures;for(let at=0;at<ct.length;at++){const tt=ct[at],wt=r.convert(tt.format,tt.colorSpace),vt=r.convert(tt.type),Tt=m(tt.internalFormat,wt,vt,tt.colorSpace),Kt=lt(A);K&&Pt(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,Tt,A.width,A.height):Pt(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Kt,Tt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ot(N,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ct=n.get(A.depthTexture);ct.__renderTarget=A,(!ct.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),j(A.depthTexture,0);const at=ct.__webglTexture,tt=lt(A);if(A.depthTexture.format===$i)Pt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0);else if(A.depthTexture.format===ss)Pt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Qt(N){const A=n.get(N),K=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){const ct=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ct){const at=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ct.removeEventListener("dispose",at)};ct.addEventListener("dispose",at),A.__depthDisposeCallback=at}A.__boundDepthTexture=ct}if(N.depthTexture&&!A.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");Ot(A.__webglFramebuffer,N)}else if(K){A.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ct]),A.__webglDepthbuffer[ct]===void 0)A.__webglDepthbuffer[ct]=s.createRenderbuffer(),mt(A.__webglDepthbuffer[ct],N,!1);else{const at=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=A.__webglDepthbuffer[ct];s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),mt(A.__webglDepthbuffer,N,!1);else{const ct=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(N,A,K){const ct=n.get(N);A!==void 0&&ht(ct.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&Qt(N)}function re(N){const A=N.texture,K=n.get(N),ct=n.get(A);N.addEventListener("dispose",b);const at=N.textures,tt=N.isWebGLCubeRenderTarget===!0,wt=at.length>1;if(wt||(ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture()),ct.__version=A.version,o.memory.textures++),tt){K.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer[vt]=[];for(let Tt=0;Tt<A.mipmaps.length;Tt++)K.__webglFramebuffer[vt][Tt]=s.createFramebuffer()}else K.__webglFramebuffer[vt]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer=[];for(let vt=0;vt<A.mipmaps.length;vt++)K.__webglFramebuffer[vt]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(wt)for(let vt=0,Tt=at.length;vt<Tt;vt++){const Kt=n.get(at[vt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&Pt(N)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let vt=0;vt<at.length;vt++){const Tt=at[vt];K.__webglColorRenderbuffer[vt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[vt]);const Kt=r.convert(Tt.format,Tt.colorSpace),dt=r.convert(Tt.type),It=m(Tt.internalFormat,Kt,dt,Tt.colorSpace,N.isXRRenderTarget===!0),Vt=lt(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt,It,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,K.__webglColorRenderbuffer[vt])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),mt(K.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(tt){e.bindTexture(s.TEXTURE_CUBE_MAP,ct.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,A);for(let vt=0;vt<6;vt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)ht(K.__webglFramebuffer[vt][Tt],N,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Tt);else ht(K.__webglFramebuffer[vt],N,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);x(A)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let vt=0,Tt=at.length;vt<Tt;vt++){const Kt=at[vt],dt=n.get(Kt);e.bindTexture(s.TEXTURE_2D,dt.__webglTexture),Wt(s.TEXTURE_2D,Kt),ht(K.__webglFramebuffer,N,Kt,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,0),x(Kt)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let vt=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(vt=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(vt,ct.__webglTexture),Wt(vt,A),A.mipmaps&&A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)ht(K.__webglFramebuffer[Tt],N,A,s.COLOR_ATTACHMENT0,vt,Tt);else ht(K.__webglFramebuffer,N,A,s.COLOR_ATTACHMENT0,vt,0);x(A)&&g(vt),e.unbindTexture()}N.depthBuffer&&Qt(N)}function ft(N){const A=N.textures;for(let K=0,ct=A.length;K<ct;K++){const at=A[K];if(x(at)){const tt=v(N),wt=n.get(at).__webglTexture;e.bindTexture(tt,wt),g(tt),e.unbindTexture()}}}const ut=[],U=[];function Nt(N){if(N.samples>0){if(Pt(N)===!1){const A=N.textures,K=N.width,ct=N.height;let at=s.COLOR_BUFFER_BIT;const tt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(N),vt=A.length>1;if(vt)for(let Tt=0;Tt<A.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Tt=0;Tt<A.length;Tt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(at|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(at|=s.STENCIL_BUFFER_BIT)),vt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[Tt]);const Kt=n.get(A[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Kt,0)}s.blitFramebuffer(0,0,K,ct,0,0,K,ct,at,s.NEAREST),c===!0&&(ut.length=0,U.length=0,ut.push(s.COLOR_ATTACHMENT0+Tt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ut.push(tt),U.push(tt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),vt)for(let Tt=0;Tt<A.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,wt.__webglColorRenderbuffer[Tt]);const Kt=n.get(A[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,Kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const A=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function lt(N){return Math.min(i.maxSamples,N.samples)}function Pt(N){const A=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function gt(N){const A=o.render.frame;h.get(N)!==A&&(h.set(N,A),N.update())}function zt(N,A){const K=N.colorSpace,ct=N.format,at=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==rs&&K!==ti&&(me.getTransfer(K)===ye?(ct!==Tn||at!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),A}function Mt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=j,this.setTexture2DArray=J,this.setTexture3D=it,this.setTextureCube=Z,this.rebindTextures=Dt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Pt}function Dg(s,t){function e(n,i=ti){let r;const o=me.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===Da)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ol)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ul)return s.BYTE;if(n===Fl)return s.SHORT;if(n===Ps)return s.UNSIGNED_SHORT;if(n===Na)return s.INT;if(n===bi)return s.UNSIGNED_INT;if(n===An)return s.FLOAT;if(n===Bs)return s.HALF_FLOAT;if(n===Bl)return s.ALPHA;if(n===zl)return s.RGB;if(n===Tn)return s.RGBA;if(n===kl)return s.LUMINANCE;if(n===Hl)return s.LUMINANCE_ALPHA;if(n===$i)return s.DEPTH_COMPONENT;if(n===ss)return s.DEPTH_STENCIL;if(n===Fa)return s.RED;if(n===Oa)return s.RED_INTEGER;if(n===Vl)return s.RG;if(n===Ba)return s.RG_INTEGER;if(n===za)return s.RGBA_INTEGER;if(n===br||n===Tr||n===Er||n===Cr)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Jo||n===Qo||n===ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ea||n===na||n===ia)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ea||n===na)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ia)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sa||n===ra||n===oa||n===aa||n===ca||n===la||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===xa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ra)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===aa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===la)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ha)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ua)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===da)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ma)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ga)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xa)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ar||n===_a||n===va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ar)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Ma||n===ya||n===Sa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ar)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fg=`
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

}`;class Og{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ve,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new sn({vertexShader:Ug,fragmentShader:Fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new P(new Me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bg extends as{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null;const M=new Og,x=e.getContextAttributes();let g=null,v=null;const m=[],_=[],T=new $;let w=null;const b=new gn;b.viewport=new Se;const E=new gn;E.viewport=new Se;const S=[b,E],y=new rd;let C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ot=m[X];return ot===void 0&&(ot=new po,m[X]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(X){let ot=m[X];return ot===void 0&&(ot=new po,m[X]=ot),ot.getGripSpace()},this.getHand=function(X){let ot=m[X];return ot===void 0&&(ot=new po,m[X]=ot),ot.getHandSpace()};function F(X){const ot=_.indexOf(X.inputSource);if(ot===-1)return;const ht=m[ot];ht!==void 0&&(ht.update(X.inputSource,X.frame,l||o),ht.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",j);for(let X=0;X<m.length;X++){const ot=_[X];ot!==null&&(_[X]=null,m[X].disconnect(ot))}C=null,z=null,M.reset(),t.setRenderTarget(g),f=null,d=null,u=null,i=null,v=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",H),i.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,mt=null,Ot=null;x.depth&&(Ot=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=x.stencil?ss:$i,mt=x.stencil?is:bi);const Qt={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Qt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ti(d.textureWidth,d.textureHeight,{format:Tn,type:qn,depthTexture:new ih(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ht={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ti(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function j(X){for(let ot=0;ot<X.removed.length;ot++){const ht=X.removed[ot],mt=_.indexOf(ht);mt>=0&&(_[mt]=null,m[mt].disconnect(ht))}for(let ot=0;ot<X.added.length;ot++){const ht=X.added[ot];let mt=_.indexOf(ht);if(mt===-1){for(let Qt=0;Qt<m.length;Qt++)if(Qt>=_.length){_.push(ht),mt=Qt;break}else if(_[Qt]===null){_[Qt]=ht,mt=Qt;break}if(mt===-1)break}const Ot=m[mt];Ot&&Ot.connect(ht)}}const J=new R,it=new R;function Z(X,ot,ht){J.setFromMatrixPosition(ot.matrixWorld),it.setFromMatrixPosition(ht.matrixWorld);const mt=J.distanceTo(it),Ot=ot.projectionMatrix.elements,Qt=ht.projectionMatrix.elements,Dt=Ot[14]/(Ot[10]-1),re=Ot[14]/(Ot[10]+1),ft=(Ot[9]+1)/Ot[5],ut=(Ot[9]-1)/Ot[5],U=(Ot[8]-1)/Ot[0],Nt=(Qt[8]+1)/Qt[0],lt=Dt*U,Pt=Dt*Nt,gt=mt/(-U+Nt),zt=gt*-U;if(ot.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(zt),X.translateZ(gt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ot[10]===-1)X.projectionMatrix.copy(ot.projectionMatrix),X.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Mt=Dt+gt,N=re+gt,A=lt-zt,K=Pt+(mt-zt),ct=ft*re/N*Mt,at=ut*re/N*Mt;X.projectionMatrix.makePerspective(A,K,ct,at,Mt,N),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function xt(X,ot){ot===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ot.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let ot=X.near,ht=X.far;M.texture!==null&&(M.depthNear>0&&(ot=M.depthNear),M.depthFar>0&&(ht=M.depthFar)),y.near=E.near=b.near=ot,y.far=E.far=b.far=ht,(C!==y.near||z!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,z=y.far),b.layers.mask=X.layers.mask|2,E.layers.mask=X.layers.mask|4,y.layers.mask=b.layers.mask|E.layers.mask;const mt=X.parent,Ot=y.cameras;xt(y,mt);for(let Qt=0;Qt<Ot.length;Qt++)xt(Ot[Qt],mt);Ot.length===2?Z(y,b,E):y.projectionMatrix.copy(b.projectionMatrix),St(X,y,mt)};function St(X,ot,ht){ht===null?X.matrix.copy(ot.matrixWorld):(X.matrix.copy(ht.matrixWorld),X.matrix.invert(),X.matrix.multiply(ot.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ot.projectionMatrix),X.projectionMatrixInverse.copy(ot.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Is*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(y)};let At=null;function Wt(X,ot){if(h=ot.getViewerPose(l||o),p=ot,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let mt=!1;ht.length!==y.cameras.length&&(y.cameras.length=0,mt=!0);for(let Dt=0;Dt<ht.length;Dt++){const re=ht[Dt];let ft=null;if(f!==null)ft=f.getViewport(re);else{const U=u.getViewSubImage(d,re);ft=U.viewport,Dt===0&&(t.setRenderTargetTextures(v,U.colorTexture,d.ignoreDepthValues?void 0:U.depthStencilTexture),t.setRenderTarget(v))}let ut=S[Dt];ut===void 0&&(ut=new gn,ut.layers.enable(Dt),ut.viewport=new Se,S[Dt]=ut),ut.matrix.fromArray(re.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(re.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(ft.x,ft.y,ft.width,ft.height),Dt===0&&(y.matrix.copy(ut.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),mt===!0&&y.cameras.push(ut)}const Ot=i.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Dt=u.getDepthInformation(ht[0]);Dt&&Dt.isValid&&Dt.texture&&M.init(t,Dt,i.renderState)}}for(let ht=0;ht<m.length;ht++){const mt=_[ht],Ot=m[ht];mt!==null&&Ot!==void 0&&Ot.update(mt,ot,l||o)}At&&At(X,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),p=null}const Jt=new mh;Jt.setAnimationLoop(Wt),this.setAnimationLoop=function(X){At=X},this.dispose=function(){}}}const pi=new Pn,zg=new ue;function kg(s,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,$l(s)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function i(x,g,v,m,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),u(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g)):g.isMeshStandardMaterial?(r(x,g),d(x,g),g.isMeshPhysicalMaterial&&f(x,g,_)):g.isMeshMatcapMaterial?(r(x,g),p(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),M(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?c(x,g,v,m):g.isSpriteMaterial?l(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Ke&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Ke&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);const v=t.get(g),m=v.envMap,_=v.envMapRotation;m&&(x.envMap.value=m,pi.copy(_),pi.x*=-1,pi.y*=-1,pi.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),x.envMapRotation.value.setFromMatrix4(zg.makeRotationFromEuler(pi)),x.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function c(x,g,v,m){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*v,x.scale.value=m*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function l(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function u(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function d(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,v){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ke&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function M(x,g){const v=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Hg(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,m){const _=m.program;n.uniformBlockBinding(v,_)}function l(v,m){let _=i[v.id];_===void 0&&(p(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",x));const T=m.program;n.updateUBOMapping(v,T);const w=t.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function h(v){const m=u();v.__bindingPointIndex=m;const _=s.createBuffer(),T=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,T,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,m,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const m=i[v.id],_=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,m);for(let w=0,b=_.length;w<b;w++){const E=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,y=E.length;S<y;S++){const C=E[S];if(f(C,w,S,T)===!0){const z=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let H=0;for(let j=0;j<F.length;j++){const J=F[j],it=M(J);typeof J=="number"||typeof J=="boolean"?(C.__data[0]=J,s.bufferSubData(s.UNIFORM_BUFFER,z+H,C.__data)):J.isMatrix3?(C.__data[0]=J.elements[0],C.__data[1]=J.elements[1],C.__data[2]=J.elements[2],C.__data[3]=0,C.__data[4]=J.elements[3],C.__data[5]=J.elements[4],C.__data[6]=J.elements[5],C.__data[7]=0,C.__data[8]=J.elements[6],C.__data[9]=J.elements[7],C.__data[10]=J.elements[8],C.__data[11]=0):(J.toArray(C.__data,H),H+=it.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,m,_,T){const w=v.value,b=m+"_"+_;if(T[b]===void 0)return typeof w=="number"||typeof w=="boolean"?T[b]=w:T[b]=w.clone(),!0;{const E=T[b];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return T[b]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function p(v){const m=v.uniforms;let _=0;const T=16;for(let b=0,E=m.length;b<E;b++){const S=Array.isArray(m[b])?m[b]:[m[b]];for(let y=0,C=S.length;y<C;y++){const z=S[y],F=Array.isArray(z.value)?z.value:[z.value];for(let H=0,j=F.length;H<j;H++){const J=F[H],it=M(J),Z=_%T,xt=Z%it.boundary,St=Z+xt;_+=xt,St!==0&&T-St<it.storage&&(_+=T-St),z.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=it.storage}}}const w=_%T;return w>0&&(_+=T-w),v.__size=_,v.__cache={},this}function M(v){const m={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(m.boundary=4,m.storage=4):v.isVector2?(m.boundary=8,m.storage=8):v.isVector3||v.isColor?(m.boundary=16,m.storage=12):v.isVector4?(m.boundary=16,m.storage=16):v.isMatrix3?(m.boundary=48,m.storage=48):v.isMatrix4?(m.boundary=64,m.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),m}function x(v){const m=v.target;m.removeEventListener("dispose",x);const _=o.indexOf(m.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[m.id]),delete i[m.id],delete r[m.id]}function g(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:g}}class T1{constructor(t={}){const{canvas:e=Uu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),M=new Int32Array(4);let x=null,g=null;const v=[],m=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$t,this.toneMapping=ii,this.toneMappingExposure=1;const _=this;let T=!1,w=0,b=0,E=null,S=-1,y=null;const C=new Se,z=new Se;let F=null;const H=new Ct(0);let j=0,J=e.width,it=e.height,Z=1,xt=null,St=null;const At=new Se(0,0,J,it),Wt=new Se(0,0,J,it);let Jt=!1;const X=new Wa;let ot=!1,ht=!1;this.transmissionResolutionScale=1;const mt=new ue,Ot=new ue,Qt=new R,Dt=new Se,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function ut(){return E===null?Z:1}let U=n;function Nt(L,W){return e.getContext(L,W)}try{const L={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${La}`),e.addEventListener("webglcontextlost",O,!1),e.addEventListener("webglcontextrestored",G,!1),e.addEventListener("webglcontextcreationerror",nt,!1),U===null){const W="webgl2";if(U=Nt(W,L),U===null)throw Nt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let lt,Pt,gt,zt,Mt,N,A,K,ct,at,tt,wt,vt,Tt,Kt,dt,It,Vt,B,k,V,Y,Q,D;function rt(){lt=new Jp(U),lt.init(),Y=new Dg(U,lt),Pt=new Xp(U,lt,t,Y),gt=new Lg(U,lt),Pt.reverseDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),zt=new em(U),Mt=new vg,N=new Ng(U,lt,gt,Mt,Pt,Y,zt),A=new Yp(_),K=new $p(_),ct=new ad(U),Q=new Gp(U,ct),at=new Qp(U,ct,zt,Q),tt=new im(U,at,ct,zt),B=new nm(U,Pt,N),dt=new qp(Mt),wt=new _g(_,A,K,lt,Pt,Q,dt),vt=new kg(_,Mt),Tt=new yg,Kt=new Cg(lt),Vt=new Vp(_,A,K,gt,tt,f,c),It=new Pg(_,tt,Pt),D=new Hg(U,zt,Pt,gt),k=new Wp(U,lt,zt),V=new tm(U,lt,zt),zt.programs=wt.programs,_.capabilities=Pt,_.extensions=lt,_.properties=Mt,_.renderLists=Tt,_.shadowMap=It,_.state=gt,_.info=zt}rt();const I=new Bg(_,U);this.xr=I,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const L=lt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=lt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(L){L!==void 0&&(Z=L,this.setSize(J,it,!1))},this.getSize=function(L){return L.set(J,it)},this.setSize=function(L,W,et=!0){if(I.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=L,it=W,e.width=Math.floor(L*Z),e.height=Math.floor(W*Z),et===!0&&(e.style.width=L+"px",e.style.height=W+"px"),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(J*Z,it*Z).floor()},this.setDrawingBufferSize=function(L,W,et){J=L,it=W,Z=et,e.width=Math.floor(L*et),e.height=Math.floor(W*et),this.setViewport(0,0,L,W)},this.getCurrentViewport=function(L){return L.copy(C)},this.getViewport=function(L){return L.copy(At)},this.setViewport=function(L,W,et,st){L.isVector4?At.set(L.x,L.y,L.z,L.w):At.set(L,W,et,st),gt.viewport(C.copy(At).multiplyScalar(Z).round())},this.getScissor=function(L){return L.copy(Wt)},this.setScissor=function(L,W,et,st){L.isVector4?Wt.set(L.x,L.y,L.z,L.w):Wt.set(L,W,et,st),gt.scissor(z.copy(Wt).multiplyScalar(Z).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(L){gt.setScissorTest(Jt=L)},this.setOpaqueSort=function(L){xt=L},this.setTransparentSort=function(L){St=L},this.getClearColor=function(L){return L.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(L=!0,W=!0,et=!0){let st=0;if(L){let q=!1;if(E!==null){const pt=E.texture.format;q=pt===za||pt===Ba||pt===Oa}if(q){const pt=E.texture.type,Et=pt===qn||pt===bi||pt===Ps||pt===is||pt===Da||pt===Ua,Ut=Vt.getClearColor(),Ft=Vt.getClearAlpha(),Yt=Ut.r,Zt=Ut.g,Gt=Ut.b;Et?(p[0]=Yt,p[1]=Zt,p[2]=Gt,p[3]=Ft,U.clearBufferuiv(U.COLOR,0,p)):(M[0]=Yt,M[1]=Zt,M[2]=Gt,M[3]=Ft,U.clearBufferiv(U.COLOR,0,M))}else st|=U.COLOR_BUFFER_BIT}W&&(st|=U.DEPTH_BUFFER_BIT),et&&(st|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",O,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Vt.dispose(),Tt.dispose(),Kt.dispose(),Mt.dispose(),A.dispose(),K.dispose(),tt.dispose(),Q.dispose(),D.dispose(),wt.dispose(),I.dispose(),I.removeEventListener("sessionstart",un),I.removeEventListener("sessionend",En),Dn.stop()};function O(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const L=zt.autoReset,W=It.enabled,et=It.autoUpdate,st=It.needsUpdate,q=It.type;rt(),zt.autoReset=L,It.enabled=W,It.autoUpdate=et,It.needsUpdate=st,It.type=q}function nt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function _t(L){const W=L.target;W.removeEventListener("dispose",_t),Bt(W)}function Bt(L){kt(L),Mt.remove(L)}function kt(L){const W=Mt.get(L).programs;W!==void 0&&(W.forEach(function(et){wt.releaseProgram(et)}),L.isShaderMaterial&&wt.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,et,st,q,pt){W===null&&(W=re);const Et=q.isMesh&&q.matrixWorld.determinant()<0,Ut=Th(L,W,et,st,q);gt.setMaterial(st,Et);let Ft=et.index,Yt=1;if(st.wireframe===!0){if(Ft=at.getWireframeAttribute(et),Ft===void 0)return;Yt=2}const Zt=et.drawRange,Gt=et.attributes.position;let fe=Zt.start*Yt,ge=(Zt.start+Zt.count)*Yt;pt!==null&&(fe=Math.max(fe,pt.start*Yt),ge=Math.min(ge,(pt.start+pt.count)*Yt)),Ft!==null?(fe=Math.max(fe,0),ge=Math.min(ge,Ft.count)):Gt!=null&&(fe=Math.max(fe,0),ge=Math.min(ge,Gt.count));const Pe=ge-fe;if(Pe<0||Pe===1/0)return;Q.setup(q,st,Ut,et,Ft);let Ae,de=k;if(Ft!==null&&(Ae=ct.get(Ft),de=V,de.setIndex(Ae)),q.isMesh)st.wireframe===!0?(gt.setLineWidth(st.wireframeLinewidth*ut()),de.setMode(U.LINES)):de.setMode(U.TRIANGLES);else if(q.isLine){let Xt=st.linewidth;Xt===void 0&&(Xt=1),gt.setLineWidth(Xt*ut()),q.isLineSegments?de.setMode(U.LINES):q.isLineLoop?de.setMode(U.LINE_LOOP):de.setMode(U.LINE_STRIP)}else q.isPoints?de.setMode(U.POINTS):q.isSprite&&de.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)mi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))de.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Xt=q._multiDrawStarts,Be=q._multiDrawCounts,xe=q._multiDrawCount,vn=Ft?ct.get(Ft).bytesPerElement:1,Ai=Mt.get(st).currentProgram.getUniforms();for(let rn=0;rn<xe;rn++)Ai.setValue(U,"_gl_DrawID",rn),de.render(Xt[rn]/vn,Be[rn])}else if(q.isInstancedMesh)de.renderInstances(fe,Pe,q.count);else if(et.isInstancedBufferGeometry){const Xt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Be=Math.min(et.instanceCount,Xt);de.renderInstances(fe,Pe,Be)}else de.render(fe,Pe)};function Ht(L,W,et){L.transparent===!0&&L.side===ce&&L.forceSinglePass===!1?(L.side=Ke,L.needsUpdate=!0,Vs(L,W,et),L.side=Xn,L.needsUpdate=!0,Vs(L,W,et),L.side=ce):Vs(L,W,et)}this.compile=function(L,W,et=null){et===null&&(et=L),g=Kt.get(et),g.init(W),m.push(g),et.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),L!==et&&L.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),g.setupLights();const st=new Set;return L.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const pt=q.material;if(pt)if(Array.isArray(pt))for(let Et=0;Et<pt.length;Et++){const Ut=pt[Et];Ht(Ut,et,q),st.add(Ut)}else Ht(pt,et,q),st.add(pt)}),g=m.pop(),st},this.compileAsync=function(L,W,et=null){const st=this.compile(L,W,et);return new Promise(q=>{function pt(){if(st.forEach(function(Et){Mt.get(Et).currentProgram.isReady()&&st.delete(Et)}),st.size===0){q(L);return}setTimeout(pt,10)}lt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let he=null;function we(L){he&&he(L)}function un(){Dn.stop()}function En(){Dn.start()}const Dn=new mh;Dn.setAnimationLoop(we),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(L){he=L,I.setAnimationLoop(L),L===null?Dn.stop():Dn.start()},I.addEventListener("sessionstart",un),I.addEventListener("sessionend",En),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),I.enabled===!0&&I.isPresenting===!0&&(I.cameraAutoUpdate===!0&&I.updateCamera(W),W=I.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,W,E),g=Kt.get(L,m.length),g.init(W),m.push(g),Ot.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),X.setFromProjectionMatrix(Ot),ht=this.localClippingEnabled,ot=dt.init(this.clippingPlanes,ht),x=Tt.get(L,v.length),x.init(),v.push(x),I.enabled===!0&&I.isPresenting===!0){const pt=_.xr.getDepthSensingMesh();pt!==null&&Xr(pt,W,-1/0,_.sortObjects)}Xr(L,W,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(xt,St),ft=I.enabled===!1||I.isPresenting===!1||I.hasDepthSensing()===!1,ft&&Vt.addToRenderList(x,L),this.info.render.frame++,ot===!0&&dt.beginShadows();const et=g.state.shadowsArray;It.render(et,L,W),ot===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=x.opaque,q=x.transmissive;if(g.setupLights(),W.isArrayCamera){const pt=W.cameras;if(q.length>0)for(let Et=0,Ut=pt.length;Et<Ut;Et++){const Ft=pt[Et];tc(st,q,L,Ft)}ft&&Vt.render(L);for(let Et=0,Ut=pt.length;Et<Ut;Et++){const Ft=pt[Et];Qa(x,L,Ft,Ft.viewport)}}else q.length>0&&tc(st,q,L,W),ft&&Vt.render(L),Qa(x,L,W);E!==null&&b===0&&(N.updateMultisampleRenderTarget(E),N.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(_,L,W),Q.resetDefaultState(),S=-1,y=null,m.pop(),m.length>0?(g=m[m.length-1],ot===!0&&dt.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function Xr(L,W,et,st){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)et=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)g.pushLight(L),L.castShadow&&g.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||X.intersectsSprite(L)){st&&Dt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ot);const Et=tt.update(L),Ut=L.material;Ut.visible&&x.push(L,Et,Ut,et,Dt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||X.intersectsObject(L))){const Et=tt.update(L),Ut=L.material;if(st&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Dt.copy(L.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Dt.copy(Et.boundingSphere.center)),Dt.applyMatrix4(L.matrixWorld).applyMatrix4(Ot)),Array.isArray(Ut)){const Ft=Et.groups;for(let Yt=0,Zt=Ft.length;Yt<Zt;Yt++){const Gt=Ft[Yt],fe=Ut[Gt.materialIndex];fe&&fe.visible&&x.push(L,Et,fe,et,Dt.z,Gt)}}else Ut.visible&&x.push(L,Et,Ut,et,Dt.z,null)}}const pt=L.children;for(let Et=0,Ut=pt.length;Et<Ut;Et++)Xr(pt[Et],W,et,st)}function Qa(L,W,et,st){const q=L.opaque,pt=L.transmissive,Et=L.transparent;g.setupLightsView(et),ot===!0&&dt.setGlobalState(_.clippingPlanes,et),st&&gt.viewport(C.copy(st)),q.length>0&&Hs(q,W,et),pt.length>0&&Hs(pt,W,et),Et.length>0&&Hs(Et,W,et),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function tc(L,W,et,st){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[st.id]===void 0&&(g.state.transmissionRenderTarget[st.id]=new Ti(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Bs:qn,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));const pt=g.state.transmissionRenderTarget[st.id],Et=st.viewport||C;pt.setSize(Et.z*_.transmissionResolutionScale,Et.w*_.transmissionResolutionScale);const Ut=_.getRenderTarget();_.setRenderTarget(pt),_.getClearColor(H),j=_.getClearAlpha(),j<1&&_.setClearColor(16777215,.5),_.clear(),ft&&Vt.render(et);const Ft=_.toneMapping;_.toneMapping=ii;const Yt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),g.setupLightsView(st),ot===!0&&dt.setGlobalState(_.clippingPlanes,st),Hs(L,et,st),N.updateMultisampleRenderTarget(pt),N.updateRenderTargetMipmap(pt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Gt=0,fe=W.length;Gt<fe;Gt++){const ge=W[Gt],Pe=ge.object,Ae=ge.geometry,de=ge.material,Xt=ge.group;if(de.side===ce&&Pe.layers.test(st.layers)){const Be=de.side;de.side=Ke,de.needsUpdate=!0,ec(Pe,et,st,Ae,de,Xt),de.side=Be,de.needsUpdate=!0,Zt=!0}}Zt===!0&&(N.updateMultisampleRenderTarget(pt),N.updateRenderTargetMipmap(pt))}_.setRenderTarget(Ut),_.setClearColor(H,j),Yt!==void 0&&(st.viewport=Yt),_.toneMapping=Ft}function Hs(L,W,et){const st=W.isScene===!0?W.overrideMaterial:null;for(let q=0,pt=L.length;q<pt;q++){const Et=L[q],Ut=Et.object,Ft=Et.geometry,Yt=st===null?Et.material:st,Zt=Et.group;Ut.layers.test(et.layers)&&ec(Ut,W,et,Ft,Yt,Zt)}}function ec(L,W,et,st,q,pt){L.onBeforeRender(_,W,et,st,q,pt),L.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),q.onBeforeRender(_,W,et,st,L,pt),q.transparent===!0&&q.side===ce&&q.forceSinglePass===!1?(q.side=Ke,q.needsUpdate=!0,_.renderBufferDirect(et,W,st,q,L,pt),q.side=Xn,q.needsUpdate=!0,_.renderBufferDirect(et,W,st,q,L,pt),q.side=ce):_.renderBufferDirect(et,W,st,q,L,pt),L.onAfterRender(_,W,et,st,q,pt)}function Vs(L,W,et){W.isScene!==!0&&(W=re);const st=Mt.get(L),q=g.state.lights,pt=g.state.shadowsArray,Et=q.state.version,Ut=wt.getParameters(L,q.state,pt,W,et),Ft=wt.getProgramCacheKey(Ut);let Yt=st.programs;st.environment=L.isMeshStandardMaterial?W.environment:null,st.fog=W.fog,st.envMap=(L.isMeshStandardMaterial?K:A).get(L.envMap||st.environment),st.envMapRotation=st.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,Yt===void 0&&(L.addEventListener("dispose",_t),Yt=new Map,st.programs=Yt);let Zt=Yt.get(Ft);if(Zt!==void 0){if(st.currentProgram===Zt&&st.lightsStateVersion===Et)return ic(L,Ut),Zt}else Ut.uniforms=wt.getUniforms(L),L.onBeforeCompile(Ut,_),Zt=wt.acquireProgram(Ut,Ft),Yt.set(Ft,Zt),st.uniforms=Ut.uniforms;const Gt=st.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Gt.clippingPlanes=dt.uniform),ic(L,Ut),st.needsLights=Ch(L),st.lightsStateVersion=Et,st.needsLights&&(Gt.ambientLightColor.value=q.state.ambient,Gt.lightProbe.value=q.state.probe,Gt.directionalLights.value=q.state.directional,Gt.directionalLightShadows.value=q.state.directionalShadow,Gt.spotLights.value=q.state.spot,Gt.spotLightShadows.value=q.state.spotShadow,Gt.rectAreaLights.value=q.state.rectArea,Gt.ltc_1.value=q.state.rectAreaLTC1,Gt.ltc_2.value=q.state.rectAreaLTC2,Gt.pointLights.value=q.state.point,Gt.pointLightShadows.value=q.state.pointShadow,Gt.hemisphereLights.value=q.state.hemi,Gt.directionalShadowMap.value=q.state.directionalShadowMap,Gt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Gt.spotShadowMap.value=q.state.spotShadowMap,Gt.spotLightMatrix.value=q.state.spotLightMatrix,Gt.spotLightMap.value=q.state.spotLightMap,Gt.pointShadowMap.value=q.state.pointShadowMap,Gt.pointShadowMatrix.value=q.state.pointShadowMatrix),st.currentProgram=Zt,st.uniformsList=null,Zt}function nc(L){if(L.uniformsList===null){const W=L.currentProgram.getUniforms();L.uniformsList=Rr.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function ic(L,W){const et=Mt.get(L);et.outputColorSpace=W.outputColorSpace,et.batching=W.batching,et.batchingColor=W.batchingColor,et.instancing=W.instancing,et.instancingColor=W.instancingColor,et.instancingMorph=W.instancingMorph,et.skinning=W.skinning,et.morphTargets=W.morphTargets,et.morphNormals=W.morphNormals,et.morphColors=W.morphColors,et.morphTargetsCount=W.morphTargetsCount,et.numClippingPlanes=W.numClippingPlanes,et.numIntersection=W.numClipIntersection,et.vertexAlphas=W.vertexAlphas,et.vertexTangents=W.vertexTangents,et.toneMapping=W.toneMapping}function Th(L,W,et,st,q){W.isScene!==!0&&(W=re),N.resetTextureUnits();const pt=W.fog,Et=st.isMeshStandardMaterial?W.environment:null,Ut=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:rs,Ft=(st.isMeshStandardMaterial?K:A).get(st.envMap||Et),Yt=st.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Zt=!!et.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Gt=!!et.morphAttributes.position,fe=!!et.morphAttributes.normal,ge=!!et.morphAttributes.color;let Pe=ii;st.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Pe=_.toneMapping);const Ae=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,de=Ae!==void 0?Ae.length:0,Xt=Mt.get(st),Be=g.state.lights;if(ot===!0&&(ht===!0||L!==y)){const Ze=L===y&&st.id===S;dt.setState(st,L,Ze)}let xe=!1;st.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Be.state.version||Xt.outputColorSpace!==Ut||q.isBatchedMesh&&Xt.batching===!1||!q.isBatchedMesh&&Xt.batching===!0||q.isBatchedMesh&&Xt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Xt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Xt.instancing===!1||!q.isInstancedMesh&&Xt.instancing===!0||q.isSkinnedMesh&&Xt.skinning===!1||!q.isSkinnedMesh&&Xt.skinning===!0||q.isInstancedMesh&&Xt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Xt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Xt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Xt.instancingMorph===!1&&q.morphTexture!==null||Xt.envMap!==Ft||st.fog===!0&&Xt.fog!==pt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==dt.numPlanes||Xt.numIntersection!==dt.numIntersection)||Xt.vertexAlphas!==Yt||Xt.vertexTangents!==Zt||Xt.morphTargets!==Gt||Xt.morphNormals!==fe||Xt.morphColors!==ge||Xt.toneMapping!==Pe||Xt.morphTargetsCount!==de)&&(xe=!0):(xe=!0,Xt.__version=st.version);let vn=Xt.currentProgram;xe===!0&&(vn=Vs(st,W,q));let Ai=!1,rn=!1,ls=!1;const Ee=vn.getUniforms(),fn=Xt.uniforms;if(gt.useProgram(vn.program)&&(Ai=!0,rn=!0,ls=!0),st.id!==S&&(S=st.id,rn=!0),Ai||y!==L){gt.buffers.depth.getReversed()?(mt.copy(L.projectionMatrix),Ou(mt),Bu(mt),Ee.setValue(U,"projectionMatrix",mt)):Ee.setValue(U,"projectionMatrix",L.projectionMatrix),Ee.setValue(U,"viewMatrix",L.matrixWorldInverse);const tn=Ee.map.cameraPosition;tn!==void 0&&tn.setValue(U,Qt.setFromMatrixPosition(L.matrixWorld)),Pt.logarithmicDepthBuffer&&Ee.setValue(U,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Ee.setValue(U,"isOrthographic",L.isOrthographicCamera===!0),y!==L&&(y=L,rn=!0,ls=!0)}if(q.isSkinnedMesh){Ee.setOptional(U,q,"bindMatrix"),Ee.setOptional(U,q,"bindMatrixInverse");const Ze=q.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Ee.setValue(U,"boneTexture",Ze.boneTexture,N))}q.isBatchedMesh&&(Ee.setOptional(U,q,"batchingTexture"),Ee.setValue(U,"batchingTexture",q._matricesTexture,N),Ee.setOptional(U,q,"batchingIdTexture"),Ee.setValue(U,"batchingIdTexture",q._indirectTexture,N),Ee.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&Ee.setValue(U,"batchingColorTexture",q._colorsTexture,N));const dn=et.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&B.update(q,et,vn),(rn||Xt.receiveShadow!==q.receiveShadow)&&(Xt.receiveShadow=q.receiveShadow,Ee.setValue(U,"receiveShadow",q.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(fn.envMap.value=Ft,fn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&W.environment!==null&&(fn.envMapIntensity.value=W.environmentIntensity),rn&&(Ee.setValue(U,"toneMappingExposure",_.toneMappingExposure),Xt.needsLights&&Eh(fn,ls),pt&&st.fog===!0&&vt.refreshFogUniforms(fn,pt),vt.refreshMaterialUniforms(fn,st,Z,it,g.state.transmissionRenderTarget[L.id]),Rr.upload(U,nc(Xt),fn,N)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Rr.upload(U,nc(Xt),fn,N),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Ee.setValue(U,"center",q.center),Ee.setValue(U,"modelViewMatrix",q.modelViewMatrix),Ee.setValue(U,"normalMatrix",q.normalMatrix),Ee.setValue(U,"modelMatrix",q.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const Ze=st.uniformsGroups;for(let tn=0,qr=Ze.length;tn<qr;tn++){const ci=Ze[tn];D.update(ci,vn),D.bind(ci,vn)}}return vn}function Eh(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function Ch(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,W,et){Mt.get(L.texture).__webglTexture=W,Mt.get(L.depthTexture).__webglTexture=et;const st=Mt.get(L);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=et===void 0,st.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,W){const et=Mt.get(L);et.__webglFramebuffer=W,et.__useDefaultFramebuffer=W===void 0};const Ah=U.createFramebuffer();this.setRenderTarget=function(L,W=0,et=0){E=L,w=W,b=et;let st=!0,q=null,pt=!1,Et=!1;if(L){const Ft=Mt.get(L);if(Ft.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(U.FRAMEBUFFER,null),st=!1;else if(Ft.__webglFramebuffer===void 0)N.setupRenderTarget(L);else if(Ft.__hasExternalTextures)N.rebindTextures(L,Mt.get(L.texture).__webglTexture,Mt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Gt=L.depthTexture;if(Ft.__boundDepthTexture!==Gt){if(Gt!==null&&Mt.has(Gt)&&(L.width!==Gt.image.width||L.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(L)}}const Yt=L.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Et=!0);const Zt=Mt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Zt[W])?q=Zt[W][et]:q=Zt[W],pt=!0):L.samples>0&&N.useMultisampledRTT(L)===!1?q=Mt.get(L).__webglMultisampledFramebuffer:Array.isArray(Zt)?q=Zt[et]:q=Zt,C.copy(L.viewport),z.copy(L.scissor),F=L.scissorTest}else C.copy(At).multiplyScalar(Z).floor(),z.copy(Wt).multiplyScalar(Z).floor(),F=Jt;if(et!==0&&(q=Ah),gt.bindFramebuffer(U.FRAMEBUFFER,q)&&st&&gt.drawBuffers(L,q),gt.viewport(C),gt.scissor(z),gt.setScissorTest(F),pt){const Ft=Mt.get(L.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ft.__webglTexture,et)}else if(Et){const Ft=Mt.get(L.texture),Yt=W;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ft.__webglTexture,et,Yt)}else if(L!==null&&et!==0){const Ft=Mt.get(L.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ft.__webglTexture,et)}S=-1},this.readRenderTargetPixels=function(L,W,et,st,q,pt,Et){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Mt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Et!==void 0&&(Ut=Ut[Et]),Ut){gt.bindFramebuffer(U.FRAMEBUFFER,Ut);try{const Ft=L.texture,Yt=Ft.format,Zt=Ft.type;if(!Pt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-st&&et>=0&&et<=L.height-q&&U.readPixels(W,et,st,q,Y.convert(Yt),Y.convert(Zt),pt)}finally{const Ft=E!==null?Mt.get(E).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(L,W,et,st,q,pt,Et){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Mt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Et!==void 0&&(Ut=Ut[Et]),Ut){const Ft=L.texture,Yt=Ft.format,Zt=Ft.type;if(!Pt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=L.width-st&&et>=0&&et<=L.height-q){gt.bindFramebuffer(U.FRAMEBUFFER,Ut);const Gt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Gt),U.bufferData(U.PIXEL_PACK_BUFFER,pt.byteLength,U.STREAM_READ),U.readPixels(W,et,st,q,Y.convert(Yt),Y.convert(Zt),0);const fe=E!==null?Mt.get(E).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,fe);const ge=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Fu(U,ge,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Gt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pt),U.deleteBuffer(Gt),U.deleteSync(ge),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,W=null,et=0){L.isTexture!==!0&&(mi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,L=arguments[1]);const st=Math.pow(2,-et),q=Math.floor(L.image.width*st),pt=Math.floor(L.image.height*st),Et=W!==null?W.x:0,Ut=W!==null?W.y:0;N.setTexture2D(L,0),U.copyTexSubImage2D(U.TEXTURE_2D,et,0,0,Et,Ut,q,pt),gt.unbindTexture()};const Rh=U.createFramebuffer(),Ph=U.createFramebuffer();this.copyTextureToTexture=function(L,W,et=null,st=null,q=0,pt=null){L.isTexture!==!0&&(mi("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,L=arguments[1],W=arguments[2],pt=arguments[3]||0,et=null),pt===null&&(q!==0?(mi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=q,q=0):pt=0);let Et,Ut,Ft,Yt,Zt,Gt,fe,ge,Pe;const Ae=L.isCompressedTexture?L.mipmaps[pt]:L.image;if(et!==null)Et=et.max.x-et.min.x,Ut=et.max.y-et.min.y,Ft=et.isBox3?et.max.z-et.min.z:1,Yt=et.min.x,Zt=et.min.y,Gt=et.isBox3?et.min.z:0;else{const dn=Math.pow(2,-q);Et=Math.floor(Ae.width*dn),Ut=Math.floor(Ae.height*dn),L.isDataArrayTexture?Ft=Ae.depth:L.isData3DTexture?Ft=Math.floor(Ae.depth*dn):Ft=1,Yt=0,Zt=0,Gt=0}st!==null?(fe=st.x,ge=st.y,Pe=st.z):(fe=0,ge=0,Pe=0);const de=Y.convert(W.format),Xt=Y.convert(W.type);let Be;W.isData3DTexture?(N.setTexture3D(W,0),Be=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(N.setTexture2DArray(W,0),Be=U.TEXTURE_2D_ARRAY):(N.setTexture2D(W,0),Be=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);const xe=U.getParameter(U.UNPACK_ROW_LENGTH),vn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ai=U.getParameter(U.UNPACK_SKIP_PIXELS),rn=U.getParameter(U.UNPACK_SKIP_ROWS),ls=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ae.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ae.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Yt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Zt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Gt);const Ee=L.isDataArrayTexture||L.isData3DTexture,fn=W.isDataArrayTexture||W.isData3DTexture;if(L.isDepthTexture){const dn=Mt.get(L),Ze=Mt.get(W),tn=Mt.get(dn.__renderTarget),qr=Mt.get(Ze.__renderTarget);gt.bindFramebuffer(U.READ_FRAMEBUFFER,tn.__webglFramebuffer),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,qr.__webglFramebuffer);for(let ci=0;ci<Ft;ci++)Ee&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(L).__webglTexture,q,Gt+ci),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(W).__webglTexture,pt,Pe+ci)),U.blitFramebuffer(Yt,Zt,Et,Ut,fe,ge,Et,Ut,U.DEPTH_BUFFER_BIT,U.NEAREST);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||L.isRenderTargetTexture||Mt.has(L)){const dn=Mt.get(L),Ze=Mt.get(W);gt.bindFramebuffer(U.READ_FRAMEBUFFER,Rh),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ph);for(let tn=0;tn<Ft;tn++)Ee?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dn.__webglTexture,q,Gt+tn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dn.__webglTexture,q),fn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ze.__webglTexture,pt,Pe+tn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ze.__webglTexture,pt),q!==0?U.blitFramebuffer(Yt,Zt,Et,Ut,fe,ge,Et,Ut,U.COLOR_BUFFER_BIT,U.NEAREST):fn?U.copyTexSubImage3D(Be,pt,fe,ge,Pe+tn,Yt,Zt,Et,Ut):U.copyTexSubImage2D(Be,pt,fe,ge,Yt,Zt,Et,Ut);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else fn?L.isDataTexture||L.isData3DTexture?U.texSubImage3D(Be,pt,fe,ge,Pe,Et,Ut,Ft,de,Xt,Ae.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(Be,pt,fe,ge,Pe,Et,Ut,Ft,de,Ae.data):U.texSubImage3D(Be,pt,fe,ge,Pe,Et,Ut,Ft,de,Xt,Ae):L.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pt,fe,ge,Et,Ut,de,Xt,Ae.data):L.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pt,fe,ge,Ae.width,Ae.height,de,Ae.data):U.texSubImage2D(U.TEXTURE_2D,pt,fe,ge,Et,Ut,de,Xt,Ae);U.pixelStorei(U.UNPACK_ROW_LENGTH,xe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ai),U.pixelStorei(U.UNPACK_SKIP_ROWS,rn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ls),pt===0&&W.generateMipmaps&&U.generateMipmap(Be),gt.unbindTexture()},this.copyTextureToTexture3D=function(L,W,et=null,st=null,q=0){return L.isTexture!==!0&&(mi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,st=arguments[1]||null,L=arguments[2],W=arguments[3],q=arguments[4]||0),mi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,W,et,st,q)},this.initRenderTarget=function(L){Mt.get(L).__webglFramebuffer===void 0&&N.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?N.setTextureCube(L,0):L.isData3DTexture?N.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?N.setTexture2DArray(L,0):N.setTexture2D(L,0),gt.unbindTexture()},this.resetState=function(){w=0,b=0,E=null,gt.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}function Mh(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new be;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=yl(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let M=0;M<o[h].length;++M)f.push(o[h][M][d]);const p=yl(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function yl(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Qe(o,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){const M=h.getComponent(d,p);a.setComponent(d+u,p,M)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const Nn=(navigator.maxTouchPoints||0)>0||window.innerWidth<=860;function E1(s,t=Nn){const{innerWidth:e,innerHeight:n,devicePixelRatio:i}=window;return Math.min(i||1,s==="low"?1:s==="medium"?1.35:1.75,Math.sqrt((t?65e4:s==="high"?26e5:15e5)/Math.max(1,e*n)))}function Re(s,t,e=256){const n=document.createElement("canvas"),i=Nn?Math.min(1,e/Math.max(s,t)):1;n.width=Math.round(s*i),n.height=Math.round(t*i);const r=n.getContext("2d");return r.scale(n.width/s,n.height/t),{canvas:n,ctx:r}}function Je(s,t=[]){const e=new Set(t),n=new Map;s.updateWorldMatrix(!0,!0);const i=s.matrixWorld.clone().invert();function r(o){var c;if(e.has(o)||!o.visible||o.isInstancedMesh)return;const a=o.material;if(o.isMesh&&!Array.isArray(a)&&!a.transparent&&!a.isShaderMaterial&&o.matrixWorld.determinant()>0&&o.geometry.attributes.normal){const u=(!a.map&&!a.bumpMap&&!a.vertexColors&&!a.alphaTest&&(a.isMeshBasicMaterial&&!Object.hasOwn(a,"onBeforeCompile")&&o.name!=="anime_outline"||a.isMeshStandardMaterial&&!a.isMeshPhysicalMaterial)?[a.type,a.color.getHex(),a.metalness,a.roughness,a.side,(c=a.emissive)==null?void 0:c.getHex(),a.emissiveIntensity,a.flatShading].join(":"):a.id)+"/"+Object.keys(o.geometry.attributes).sort().join();n.has(u)||n.set(u,[]),n.get(u).push(o)}for(const l of o.children)r(l)}r(s);for(const o of n.values()){if(o.length<2)continue;const a=o.map(h=>{const u=h.geometry.clone().applyMatrix4(new ue().multiplyMatrices(i,h.matrixWorld));return u.index||u.setIndex(Array.from({length:u.attributes.position.count},(d,f)=>f)),u}),c=Mh(a);if(!c)continue;const l=new P(c,o[0].material);l.castShadow=o.some(h=>h.castShadow),l.receiveShadow=o.some(h=>h.receiveShadow),s.add(l);for(const h of o){for(;h.children.length;)s.attach(h.children[0]);h.removeFromParent()}}return s}function C1(s,t=new Set){var n;const e=new Set;s.traverse(i=>{i.isInstancedMesh&&e.add(i),i.geometry&&!i.isSprite&&e.add(i.geometry);for(const r of[].concat(i.material||[]))if(!t.has(r)){e.add(r);for(const o of Object.values(r))o!=null&&o.isTexture&&e.add(o)}}),s.removeFromParent();for(const i of e)!t.has(i)&&!((n=i.userData)!=null&&n.shared)&&i.dispose()}function A1(s,t,e,n){const i=new Map,r=new ue,o=new Ct;for(let a=0;a<s.count;a++){s.getMatrixAt(a,r);const c=Math.floor(r.elements[12]/t),l=Math.floor(r.elements[14]/t),h=c+","+l;i.has(h)||i.set(h,{x:c,z:l,ids:[]}),i.get(h).ids.push(a)}for(const{x:a,z:c,ids:l}of i.values()){const h=new si(s.geometry,s.material,l.length);h.castShadow=s.castShadow,h.receiveShadow=s.receiveShadow,l.forEach((u,d)=>{s.getMatrixAt(u,r),h.setMatrixAt(d,r),s.instanceColor&&(s.getColorAt(u,o),h.setColorAt(d,o))}),s.parent.add(h),n.push({group:h,x:(a+.5)*t,z:(c+.5)*t,radius:t*.71,maxDistance:e})}s.removeFromParent()}function R1(s,t){s.updateWorldMatrix(!0,!0);const e=new ai;s.traverse(n=>{!n.isMesh||n.isInstancedMesh||n.children.length||!n.visible||(n.geometry.boundingSphere||n.geometry.computeBoundingSphere(),e.copy(n.geometry.boundingSphere).applyMatrix4(n.matrixWorld),!(e.radius>12)&&t.push({group:n,x:e.center.x,z:e.center.z,radius:e.radius,maxDistance:Math.max(30,e.radius*(Nn?13:23))}))})}const P1={kim:{id:"kim",name:"Hệ Kim",englishName:"Metal",title:"Kiếm Sĩ Vương Quốc Đá",defaultName:"Lâm Thạch",altDefaultName:"Bạch Kim Anh",primaryGender:"Nam",altGender:"Nữ",color:"#f5c542",colorHex:16106818,secondaryColor:"#fff1b8",accentDark:"#23201b",hairColor:"#e4e8f0",eyeColor:"#f0b429",skinTone:"#fce1cc",stoneColorName:"Vàng Kim",stoneName:"Kim Thạch Bảo Ngọc (Aurelia Stone)",stoneIndex:0,altLineupIndex:0,weaponType:"Kiếm Đá Sắc Bén",weaponClass:"sword",weaponSummary:"Thanh kiếm sắc bén mang sức mạnh của đá cổ và kim loại vàng, chém nát giáp Hắc Ám.",weapons:[{tier:1,name:"Bazan Sơn Kiếm",rarity:"Khởi đầu",desc:"Thanh kiếm rèn từ đá bazan vùng núi Vương Quốc Đá."},{tier:2,name:"Hoàng Kim Thạch Đao",rarity:"Tinh luyện",desc:"Lưỡi cong tinh gọn khảm mảnh tinh thể vàng sắc bén."},{tier:3,name:"Cự Thạch Đại Kiếm",rarity:"Sử thi",desc:"Đại kiếm hắc diện thạch viền vàng nặng ký và kiên cố."},{tier:4,name:"Đỉnh Đá Mẹ Phá Không Kiếm",rarity:"Truyền thuyết",desc:"Lưỡi đá phân mảnh liên kết bằng mạch kim quang lơ lửng."},{tier:5,name:"Kim Thạch Vương Thần Kiếm",rarity:"Thần Khí",desc:"Thần kiếm khảm trực tiếp Đá Hệ Kim Vàng, triệu hồi mưa đá kim."}],kingdom:{name:"Vương Quốc Đá — Stonework Kingdom",shortName:"Vương Quốc Đá",enName:"Stonework Kingdom",direction:"Phương Bắc",landmark:"Đỉnh Đá Mẹ (Motherstone Peak)",desc:"Stonework Kingdom tọa lạc giữa dãy núi đá hiểm trở, nơi cư dân mang năng lực điều khiển đá kiến tạo nên những pháo đài kỳ vĩ xung quanh Đỉnh Đá Mẹ bí ẩn."},fashionStyle:"Giáp phiến đá chạm khắc hình học, viền kim loại vàng bóng, áo cổ đứng đen-trắng sắc gọn.",primaryArt:"./assets/characters/01_he_kim_nam_kiem_si.jpg",turnaroundArt:"./assets/turnarounds/01_kim_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_01_kim.png",weaponSheet:"./assets/weapons/01_bo_5_kiem_he_kim.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/01_kiem_kim_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_01_kim.png",skillsSheetArt:"./assets/skills/skills_01_kim.png",stoneLore:"Viên đá Hệ Kim màu vàng kết tinh từ tinh hoa Đỉnh Đá Mẹ (Motherstone Peak), sở hữu các giác cắt sắc như lưỡi kiếm và khả năng ngưng tụ giáp đá vàng tức thì.",stats:{attack:92,defense:80,support:60,agility:84},skills:[{key:"1",type:"crossSlash",name:"Hoàng Kim Thập Tự Trảm",cooldown:.65,desc:"Vung Kiếm Đá chém 2 đường sáng chữ X vàng – hắc diện thạch xé gió lao tới."},{key:"2",type:"blinkDash",name:"Thuấn Bộ Kiếm Ảnh",cooldown:2.8,desc:"Lướt biến ảnh 10m về phía trước, để lại 3 tàn ảnh kiếm quang vàng chém cắt dọc đường."},{key:"3",type:"flyingSwords",name:"Thạch Kiếm Luân Hồi",cooldown:4.6,desc:"Triệu hồi 6 phi kiếm đá-vàng xếp cánh quạt sau lưng rồi phóng liên thanh xuyên phá phía trước."},{key:"Q",type:"colossalCleave",name:"Cự Thạch Trảm Thiên",cooldown:6.8,desc:"Ngưng tụ Cự Kiếm Đá 8m bổ thẳng từ trên cao xuống xé toạc khe kim quang dài 12m."},{key:"R",type:"motherstoneJudgment",name:"Đỉnh Đá Mẹ Phán Quyết",cooldown:11.5,desc:"Mở thiên ấn vàng giáng Thần Kiếm Đỉnh Đá Mẹ khổng lồ 16m kèm 12 trụ tinh thể bùng nổ."}]},moc:{id:"moc",name:"Hệ Mộc",englishName:"Wood / Nature",title:"Pháp Sư Vương Quốc Thiên Nhiên",defaultName:"Diệp Linh",altDefaultName:"Mộc Thanh Phong",primaryGender:"Nữ",altGender:"Nam",color:"#2ecc71",colorHex:3066993,secondaryColor:"#b9ffd6",accentDark:"#10261a",hairColor:"#9c6e44",eyeColor:"#22c55e",skinTone:"#fde5d2",stoneColorName:"Xanh Lá Ngọc",stoneName:"Lục Bảo Sinh Mệnh Thạch (Sylvan Gem)",stoneIndex:1,altLineupIndex:1,weaponType:"Trượng Phép Thiên Nhiên",weaponClass:"staff",weaponSummary:"Trượng phép thuật mang sức mạnh thiên nhiên chữa lành, thanh tẩy Hắc Ám và hỗ trợ đồng đội.",weapons:[{tier:1,name:"Chồi Non Khởi Nguyên Trượng",rarity:"Khởi đầu",desc:"Thân gỗ non quấn dây leo mang mầm sáng đầu tiên."},{tier:2,name:"Bạch Liên Thảo Nguyên Trượng",rarity:"Tinh luyện",desc:"Đỉnh hoa sen pha lê tỏa hào quang hồi phục nhẹ nhàng."},{tier:3,name:"Lồng Đèn Tinh Linh Rừng Sâu",rarity:"Sử thi",desc:"Cành cổ thụ treo đèn đom đóm soi sáng màn đêm."},{tier:4,name:"Cổ Rễ Ngọc Lục Bảo Trượng",rarity:"Truyền thuyết",desc:"Rễ cổ thụ ôm cầu năng lượng xanh cùng cánh lá xoay quanh."},{tier:5,name:"Thế Giới Thụ Thánh Trượng",rarity:"Thần Khí",desc:"Chế tác từ nhánh Cây Thế Giới, khảm Đá Hệ Mộc xanh lá thanh tẩy Hắc Ám."}],kingdom:{name:"Vương Quốc Thiên Nhiên — Naturalia Kingdom",shortName:"Vương Quốc Thiên Nhiên",enName:"Naturalia Kingdom",direction:"Phương Đông",landmark:"Cây Siêu Đại Thụ — The World Tree",desc:"Naturalia Kingdom trải dài qua thảo nguyên, đồng bằng và rừng rậm nguyên sinh dưới tán Cây Thế Giới (World Tree) vĩ đại — nơi con người hòa hợp tuyệt đối với thiên nhiên."},fashionStyle:"Lụa xếp tầng dáng lá và cánh hoa màu lục bảo – trắng kem, dây leo sống thêu chỉ vàng thanh thoát.",primaryArt:"./assets/characters/02_he_moc_nu_phap_su.jpg",turnaroundArt:"./assets/turnarounds/02_moc_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_02_moc.png",weaponSheet:"./assets/weapons/02_bo_5_truong_he_moc.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/02_truong_moc_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_02_moc.png",skillsSheetArt:"./assets/skills/skills_02_moc.png",stoneLore:"Viên đá Hệ Mộc màu xanh lá trong suốt như ngọc lục bảo, nuôi dưỡng dòng chảy sự sống bất tận từ Cây Thế Giới và xua tan ô uế của Ác Mộng.",stats:{attack:72,defense:74,support:98,agility:80},skills:[{key:"1",type:"bloomSeed",name:"Hạt Giống Nở Rộ",cooldown:.75,desc:"Phóng hạt sáng vòng cung chạm đất nở bung khóm hoa gai lục bảo tỏa phấn chữa lành."},{key:"2",type:"thornWall",name:"Tường Gai Trường Sinh",cooldown:3.4,desc:"Dựng hàng rào dây leo sống & hoa gai 3D rộng 8m uốn lượn chặn ngang trước mặt."},{key:"3",type:"healingSanctuary",name:"Suối Nguồn Thanh Tẩy",cooldown:5.5,desc:"Tạo Vòm Thánh Đường Hoa Sen cùng suối phấn hoa vàng-lục hồi phục và thanh tẩy Hắc Ám."},{key:"Q",type:"ancientRoots",name:"Cánh Đồng Rễ Cổ Thụ",cooldown:7,desc:"Phóng 6 nhánh rễ đại thụ 3D bò lan 14m, trồi tua dây leo xoắn trói chặt kẻ địch."},{key:"R",type:"worldTreeGenesis",name:"Cây Thế Giới Khởi Nguyên",cooldown:12,desc:"Dựng Cây Thế Giới cao 15m bộ rễ tỏa sáng rộng 14m rải mưa lá lục bảo và 18 linh điệp."}]},thuy:{id:"thuy",name:"Hệ Thủy",englishName:"Water / Ocean",title:"Chiến Binh Vương Quốc Đại Dương",defaultName:"Hải Lam",altDefaultName:"Thủy Minh Triều",primaryGender:"Nữ",altGender:"Nam",color:"#2998ff",colorHex:2726143,secondaryColor:"#b5e8ff",accentDark:"#0d1e33",hairColor:"#5ec8e8",eyeColor:"#1d8ff2",skinTone:"#fce4d6",stoneColorName:"Xanh Dương Sapphire",stoneName:"Thương Hải Huyền Châu (Abyssal Pearl)",stoneIndex:2,altLineupIndex:2,weaponType:"Đinh Ba Đại Dương",weaponClass:"trident",weaponSummary:"Đinh ba mang sức mạnh của nước thao túng đại dương, sông ngòi và tạo sóng thủy triều.",weapons:[{tier:1,name:"San Hô Ngọc Trai Kích",rarity:"Khởi đầu",desc:"Đinh ba thanh mảnh bọc san hô hồng và hạt ngọc biển."},{tier:2,name:"Lãng Triều Thanh Long Đinh Ba",rarity:"Tinh luyện",desc:"Lưỡi uốn hình ngọn sóng kết hợp cánh vây thép xanh."},{tier:3,name:"Vỏ Ốc Biển Sâu Đinh Ba",rarity:"Sử thi",desc:"Khảm vỏ ốc xà cừ phát sáng ánh biển sâu huyền bí."},{tier:4,name:"Thủy Môn Hoàng Gia Đinh Ba",rarity:"Truyền thuyết",desc:"Quấn quanh bởi dòng nước tinh khiết từ Cánh Cổng Đại Dương."},{tier:5,name:"Hải Vương Leviathan Thần Đinh Ba",rarity:"Thần Khí",desc:"Khảm Đá Hệ Thủy xanh dương, hiệu triệu đại dương và cơn sóng thần."}],kingdom:{name:"Vương Quốc Đại Dương — Oceana Kingdom",shortName:"Vương Quốc Đại Dương",enName:"Oceana Kingdom",direction:"Phương Tây",landmark:"Đảo Cánh Cổng (Gate Isle) & Hải Đô Biển Sâu",desc:"Oceana Kingdom ẩn mình dưới lòng đại dương bao la; chiến binh Thủy tự hóa người cá khi bơi. Các hệ khác cần ăn Trái Thần Kì trên Đảo Cánh Cổng."},fashionStyle:"Giáp vảy ánh xà cừ xanh sapphire – trắng ngọc trai, dải lụa vây cá mềm mại điểm san hô biển.",primaryArt:"./assets/characters/03_he_thuy_nu_chien_binh.jpg",turnaroundArt:"./assets/turnarounds/03_thuy_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_03_thuy.png",weaponSheet:"./assets/weapons/03_bo_5_dinh_ba_he_thuy.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/03_dinh_ba_thuy_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_03_thuy.png",skillsSheetArt:"./assets/skills/skills_03_thuy.png",stoneLore:"Viên đá Hệ Thủy màu xanh dương giọt lệ chứa xoáy đại dương thu nhỏ bên trong, ban quyền năng điều khiển sông ngòi và đại dương vô tận.",stats:{attack:86,defense:78,support:84,agility:90},skills:[{key:"1",type:"tripleHydroLance",name:"Đinh Ba Liên Hoàn Thích",cooldown:.7,desc:"Phóng liên hoàn 3 mũi thương nước xoắn ốc nối tiếp tốc độ cao xuyên thẳng phía trước."},{key:"2",type:"tidalSurf",name:"Lướt Sóng Bạch Triều",cooldown:2.9,desc:"Cưỡi ngọn sóng đại dương 3D cuộn bọt trắng lướt trượt 11m về phía trước."},{key:"3",type:"twinWaterDragons",name:"Thủy Long Song Quyển",cooldown:5,desc:"Triệu hồi 2 con Rồng Nước 3D sapphire quấn xoắn ốc lao thẳng 16m càn quét địch."},{key:"Q",type:"geyserPlunge",name:"Thủy Trụ Phóng Không",cooldown:6.5,desc:"Bắn vòi rồng nước đẩy nhân vật bay vút lên cao 7m rồi lao xuống kích nổ sóng xoáy."},{key:"R",type:"leviathanTsunami",name:"Sóng Thần Leviathan",cooldown:11.5,desc:"Dựng Bức Tường Sóng Thần cao 9m rộng 20m cuộn trào cùng Thủy Long Leviathan chồm lên."}]},hoa:{id:"hoa",name:"Hệ Hỏa",englishName:"Fire / Flame",title:"Cung Thủ Vương Quốc Hỏa",defaultName:"Viêm Phong",altDefaultName:"Hồng Liệt Diễm",primaryGender:"Nam",altGender:"Nữ",color:"#ff4733",colorHex:16729907,secondaryColor:"#ffd280",accentDark:"#2b0e0b",hairColor:"#8c1d18",eyeColor:"#ff6a1a",skinTone:"#f8d8c0",stoneColorName:"Đỏ Hồng Ngọc",stoneName:"Thái Dương Viêm Tinh (Ignis Core)",stoneIndex:3,altLineupIndex:3,weaponType:"Cung Thần Ngọn Lửa",weaponClass:"bow",weaponSummary:"Cung thần mang sức mạnh của ngọn lửa vĩ đại, bắn ra những mũi tên mặt trời thiêu rụi bóng đêm.",weapons:[{tier:1,name:"Tro Tàn Thợ Săn Cung",rarity:"Khởi đầu",desc:"Cung gỗ cháy tôi lửa khắc hoa văn than hồng nhẹ."},{tier:2,name:"Hắc Diện Thạch Chiến Cung",rarity:"Tinh luyện",desc:"Cánh cung đá núi lửa sắc cạnh kéo dây lửa rực sáng."},{tier:3,name:"Dung Nham Địa Mạch Cung",rarity:"Sử thi",desc:"Thân cung nứt rãnh dung nham chảy cuộn nóng rực."},{tier:4,name:"Xích Phượng Hoàng Vũ Cung",rarity:"Truyền thuyết",desc:"Tạo hình đôi cánh phượng hoàng lửa rực rỡ uy nghi."},{tier:5,name:"Ngũ Hỏa Sơn Thái Dương Thần Cung",rarity:"Thần Khí",desc:"Khảm Đá Hệ Hỏa đỏ rực, giương dây lửa mặt trời thiêu đốt Hắc Ám."}],kingdom:{name:"Vương Quốc Hỏa — Ignis Caldera",shortName:"Vương Quốc Hỏa",enName:"Ignis Caldera",direction:"Phương Nam",landmark:"Ngũ Hỏa Sơn (Five Volcanoes Ring)",desc:"Ignis Caldera nằm dưới chân cụm năm ngọn núi lửa vây quanh một ngọn núi lửa trung tâm hùng vĩ; cư dân mang dòng máu điều khiển ngọn lửa bất khuất."},fashionStyle:"Giáp hắc diện thạch bất đối xứng màu đỏ thẫm – than đen – vàng nóng chảy, áo choàng viền tàn lửa.",primaryArt:"./assets/characters/04_he_hoa_nam_cung_thu.jpg",turnaroundArt:"./assets/turnarounds/04_hoa_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_04_hoa.png",weaponSheet:"./assets/weapons/04_bo_5_cung_he_hoa.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/04_cung_hoa_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_04_hoa.png",skillsSheetArt:"./assets/skills/skills_04_hoa.png",stoneLore:"Viên đá Hệ Hỏa màu đỏ núi lửa rạn mạch dung nham, lưu giữ trái tim ngọn lửa nguyên thủy từ trung tâm Ngũ Hỏa Sơn (Ignis Caldera).",stats:{attack:98,defense:68,support:62,agility:92},skills:[{key:"1",type:"solarSpiralShot",name:"Thái Dương Xuyên Tâm Tiễn",cooldown:.65,desc:"Bắn mũi tên lửa mặt trời xoáy tia nắng siêu thanh kèm các vòng sốc nhiệt giữa không trung."},{key:"2",type:"phoenixBackflip",name:"Phượng Vũ Hậu Nhảy",cooldown:3,desc:"Nhào lộn bật lùi 7m né đòn đồng thời rải 3 quả cầu dung nham nổ cháy rực phía trước."},{key:"3",type:"solarRailbeam",name:"Tia Nắng Xuyên Không",cooldown:5.2,desc:"Giương cung phóng chùm tia Phượng Hoàng mặt trời dài 32m quấn dải lửa kép xuyên phá."},{key:"Q",type:"phoenixSwoop",name:"Hỏa Phượng Hoàng Giáng Thế",cooldown:7,desc:"Triệu hồi Chim Phượng Hoàng Lửa 3D vỗ cánh khổng lồ bay sà 22m thiêu rụi mặt đất."},{key:"R",type:"fiveVolcanoes",name:"Ngũ Hỏa Sơn Phun Trào",cooldown:12,desc:"Dựng 5 ngọn núi lửa vây quanh 1 núi trung tâm bắn 18 quả bom dung nham parabol rực trời."}]},tho:{id:"tho",name:"Hệ Thổ",englishName:"Earth / Terra",title:"Đấu Sĩ Vương Quốc Thổ",defaultName:"Sơn Cương",altDefaultName:"Sa Mạc Lan",primaryGender:"Nam",altGender:"Nữ",color:"#c68346",colorHex:13009734,secondaryColor:"#f5d29d",accentDark:"#261a10",hairColor:"#3b2517",eyeColor:"#c47b2b",skinTone:"#d9a47a",stoneColorName:"Nâu Đất Hổ Phách",stoneName:"Đại Địa Mẫu Thạch (Terra Heart)",stoneIndex:4,altLineupIndex:4,weaponType:"Búa Chiến Đất Mẹ",weaponClass:"hammer",weaponSummary:"Cây búa mang sức mạnh của đất mẹ bền bỉ vững chắc, giáng chấn động nghiền nát thế lực tà ác.",weapons:[{tier:1,name:"Sa Thạch Du Mục Chùy",rarity:"Khởi đầu",desc:"Búa đá sa thạch buộc dây da bền chắc của người du mục."},{tier:2,name:"Ốc Đảo Thanh Đồng Chiến Búa",rarity:"Tinh luyện",desc:"Đầu búa đồng cổ khảm ngọc lam ốc đảo sắc nét."},{tier:3,name:"Hẻm Núi Cổ Văn Đại Búa",rarity:"Sử thi",desc:"Khối đá hẻm núi khắc cổ văn nứt sáng ánh địa chấn."},{tier:4,name:"Địa Chấn Hắc Thiết Búa",rarity:"Truyền thuyết",desc:"Lõi tinh thể nâu hổ phách rực sáng giữa khung sắt rèn."},{tier:5,name:"Đất Mẹ Thái Cổ Thần Chùy",rarity:"Thần Khí",desc:"Khảm Đá Hệ Thổ màu nâu, triệu hồi địa chấn và khiên đất mẹ bất hoại."}],kingdom:{name:"Vương Quốc Thổ — Terrasand Oasis",shortName:"Vương Quốc Thổ",enName:"Terrasand Oasis",direction:"Tây Nam",landmark:"Chuỗi Ốc Đảo Hoàng Kim (Golden Oases)",desc:"Terrasand Oasis trải dài giữa sa mạc mênh mông nhưng quây quần quanh các ốc đảo trù phú, nơi người dân chăn nuôi, giao thương nhộn nhịp và tôn thờ Đất Mẹ."},fashionStyle:"Trang phục du mục sa mạc nâu đất – vàng cát phối giáp đồng cổ và khăn thắt lưng xanh ngọc ốc đảo.",primaryArt:"./assets/characters/05_he_tho_nam_dau_si.jpg",turnaroundArt:"./assets/turnarounds/05_tho_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_05_tho.png",weaponSheet:"./assets/weapons/05_bo_5_bua_he_tho.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/05_bua_tho_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_05_tho.png",skillsSheetArt:"./assets/skills/skills_05_tho.png",stoneLore:"Viên đá Hệ Thổ màu nâu vững chãi khắc phù văn địa mạch, kết nối nhịp đập bền bỉ bất khuất của Đất Mẹ vùng Terrasand Oasis.",stats:{attack:88,defense:98,support:76,agility:68},skills:[{key:"1",type:"fissureSmash",name:"Trọng Chùy Liệt Địa",cooldown:.85,desc:"Nện búa xé toạc vết nứt địa chấn phát sáng dài 13m cùng hai hàng răng đá sa thạch."},{key:"2",type:"meteorLeapSlam",name:"Nhảy Búa Thiên Thạch",cooldown:3.5,desc:"Bật nhảy vọt 9m lên cao rồi giáng búa tạo hố nứt địa chấn hất văng 10 tảng đá lớn."},{key:"3",type:"sandstoneBastion",name:"Thành Lũy Sa Thạch",cooldown:5.5,desc:"Dựng Bức Tường Pháo Đài Cự Thạch Đồng Cổ vòng cung rộng 9m khắc phù văn đất mẹ."},{key:"Q",type:"quicksandFists",name:"Vực Cát Lún Ốc Đảo",cooldown:7.2,desc:"Mở vực xoáy cát hổ phách rộng 10m phía trước triệu hồi 4 Bàn Tay Đá Khổng Lồ nghiền nát."},{key:"R",type:"titanHammerDrop",name:"Đất Mẹ Thái Cổ Cự Chùy",cooldown:12.5,desc:"Triệu hồi Thần Chùy Khổng Lồ 14m từ hư không bổ nát mặt đất tạo khe nứt vàng & mưa đá."}]}},I1=["kim","moc","thuy","hoa","tho"],L1=[{id:"serpent_lord",order:1,icon:"🐍",name:"Người – Rắn",title:"Xà Vương Ác Mộng (Nightmare Naga)",power:"Điều khiển ác mộng, bóng tối và linh lực rắn",colorName:"Tím",color:"#a855f7",targetElementId:"kim",targetKingdom:"Vương Quốc Đá — Stonework Kingdom",art:"./assets/villains/01_nguoi_ran.jpg",lore:"Hóa thân của Ác Mộng và Bóng Tối, quấn thân rắn khổng lồ gieo rắc ảo ảnh lên các pháo đài đá quanh Đỉnh Đá Mẹ (Motherstone Peak)."},{id:"bat_lord",order:2,icon:"🦇",name:"Người – Dơi",title:"Huyết Dực Ma Vương (Crimson Bat Sovereign)",power:"Điều khiển bóng đêm, ma lực và đôi cánh quỷ",colorName:"Đen – Đỏ",color:"#e11d48",targetElementId:"hoa",targetKingdom:"Vương Quốc Hỏa — Ignis Caldera",art:"./assets/villains/02_nguoi_doi.jpg",lore:"Chúa tể Bóng Đêm dang đôi cánh quỷ dưới trăng máu, triệu hồi ma lực nuốt chửng ánh lửa tại cụm Ngũ Hỏa Sơn (Ignis Caldera)."},{id:"scorpion_lord",order:3,icon:"🦂",name:"Người – Bọ Cạp",title:"Độc Hạt Tôn Giả (Venomous Scorpion Lord)",power:"Điều khiển độc tố và năng lượng độc",colorName:"Xanh lá đậm",color:"#22c55e",targetElementId:"moc",targetKingdom:"Vương Quốc Thiên Nhiên — Naturalia Kingdom",art:"./assets/villains/03_nguoi_bo_cap.jpg",lore:"Kẻ gieo rắc kịch độc xanh thẫm hòng đầu độc rễ Cây Thế Giới (The World Tree) và phá hủy sự hòa hợp tại Naturalia Kingdom."},{id:"cat_lady",order:4,icon:"🐈",name:"Nữ Nhân – Mèo",title:"Linh Miêu U Hồn (Phantom Cat Mistress)",power:"Điều khiển linh hồn, triệu hồi linh miêu",colorName:"Xám",color:"#94a3b8",targetElementId:"thuy",targetKingdom:"Vương Quốc Đại Dương — Oceana Kingdom",art:"./assets/villains/04_nu_nhan_meo.jpg",lore:"Nữ chủ nhân cõi linh hồn triệu hồi đàn linh miêu ma quái dưới ánh trăng bạc, phong tỏa sương mù quanh Đảo Cánh Cổng (Gate Isle)."},{id:"beast_empress",order:5,icon:"🐺",name:"Nữ Nhân – Yêu Thú",title:"Nữ Hoàng Yêu Thú (Feral Beast Empress)",power:"Điều khiển các yêu thú và linh thú",colorName:"Cam – Đen",color:"#f97316",targetElementId:"tho",targetKingdom:"Vương Quốc Thổ — Terrasand Oasis",art:"./assets/villains/05_nu_nhan_yeu_thu.jpg",lore:"Nữ vương hiệu triệu bầy sói hỏa ngục, hồ ly và báo đen công kích các tuyến thương đoàn và ốc đảo xanh của Terrasand Oasis."},{id:"supreme_overlord",order:6,icon:"👑",name:"Đại Phản Diện",title:"Chúa Tể Hắc Ám Tối Thượng (Abyssal Chimera Overlord)",power:"Kết hợp Bạch tuộc – Cá sấu – Sư tử",colorName:"Đen",color:"#7c3aed",targetElementId:"capital",targetKingdom:"Thánh Đô Nguyên Tố — Luminaria Sanctum",art:"./assets/villains/06_dai_phan_dien.jpg",lore:"Trùm cuối thống lĩnh toàn bộ Thế Lực Hắc Ám, mang quyền năng hợp nhất của Xúc Tu Bạch Tuộc Vực Thẳm, Quái Thú Cá Sấu Hắc Ám và Sư Tử Vương Bóng Đêm, khao khát cướp đoạt 5 Viên Đá Thần và lật đổ Ngai Vàng Ánh Sáng."}],N1={light:[{name:"Ánh Sáng (Light)",color:"#fff3c4",desc:"Chủ nhân Ngai Vàng tại Thánh Đô Nguyên Tố (Luminaria Sanctum) nhờ tài năng quản lý và giữ cân bằng muôn tộc."},{name:"Băng (Frost)",color:"#9be7ff",desc:"Hệ phụ phe Thiện mang quyền năng hàn băng tinh khiết bảo vệ biên cương."},{name:"Lôi (Volt)",color:"#c084fc",desc:"Hệ phụ phe Thiện tốc độ sấm sét, chuyên truy quét dị biến bóng tối."},{name:"Gió (Zephyr)",color:"#5eead4",desc:"Hệ phụ phe Thiện tự do linh hoạt, đưa tin giữa các vương quốc và Thánh Đô."}],dark:[{name:"Bóng Đêm (Shadow)",color:"#64748b",desc:"Ẩn mình trong màn tối, xâm nhập lặng lẽ gieo rắc nghi kỵ giữa các bộ tộc."},{name:"Hắc Ám (Abyss)",color:"#dc2626",desc:"Sức mạnh hủy diệt từ khe nứt vực sâu, khao khát nuốt chửng 5 Viên Đá Thần."},{name:"Ác Mộng (Nightmare)",color:"#a855f7",desc:"Thao túng tâm trí và ảo ảnh khiến chiến binh lạc lối trong nỗi sợ hãi."}]},D1=[{id:"chaos",duration:10,chapter:"HỒI I • THỜI NGUYÊN THỦY",title:"Đại Phản Diện & Ngũ Tướng Hắc Ám Trỗi Dậy",subtitle:"Từ thuở nguyên thủy, Đại Phản Diện mang sức mạnh Bạch Tuộc – Cá Sấu – Sư Tử cùng 5 Tướng Hắc Ám (Người Rắn, Người Dơi, Người Bọ Cạp, Nữ Nhân Mèo, Nữ Nhân Yêu Thú) đã nhấn chìm thế gian trong ác mộng và bóng đêm."},{id:"stones",duration:9,chapter:"HỒI II • NGŨ HÀNH BẢO THẠCH",title:"Năm Viên Đá Thần Giáng Lâm Hội Tụ",subtitle:"Giữa tuyệt vọng vô tận, 5 Viên Đá Thần Ngũ Hành — Kim vàng, Mộc xanh lá, Thủy xanh dương, Hỏa đỏ và Thổ nâu — bừng sáng giáng xuống, lập nên pháp trận nguyên sơ."},{id:"clash",duration:8.5,chapter:"HỒI III • ĐẠI CHIẾN ĐẨY LÙI HẮC ÁM",title:"Ngũ Hành Hợp Sức Xé Toạc Màn Đêm",subtitle:"Năm luồng năng lượng tối thượng từ 5 Viên Đá Thần hợp nhất thành luồng sáng thiên hà, đánh vỡ lõi Nhật Thực Hắc Ám và đẩy lùi Bóng Đêm xuống khe nứt vực sâu!"},{id:"scatter",duration:13.5,chapter:"HỒI IV • KHAI SINH NGŨ ĐẠI VƯƠNG QUỐC",title:"Năm Viên Đá Bay Về Năm Miền Đất",subtitle:"Hoàn tất sứ mệnh, 5 Viên Đá tỏa bay về 5 phương trời, hóa thành Stonework Kingdom (Đá), Naturalia Kingdom (Thiên Nhiên), Oceana Kingdom (Đại Dương), Ignis Caldera (Hỏa) và Terrasand Oasis (Thổ)."},{id:"capital",duration:9.5,chapter:"HỒI V • THÁNH ĐÔ NGUYÊN TỐ — LUMINARIA SANCTUM",title:"Ngai Vàng Hoàng Kim Của Tộc Ánh Sáng",subtitle:"Tại tâm điểm giao thoa, Thánh Đô Nguyên Tố (Luminaria Sanctum) vươn lên huy hoàng. Tộc Ánh Sáng nắm giữ Ngai Vàng bằng tài năng quản lý anh minh, cùng Băng – Lôi – Gió che chở muôn tộc."},{id:"awakening",duration:7,chapter:"HỒI VI • ĐỊNH MỆNH THỨC TỈNH",title:"Vết Nứt Hắc Ám Trở Lại — Chọn Nguyên Tố Của Bạn",subtitle:"Hàng nghìn năm trôi qua, Hắc Ám lại rục rịch nơi chân trời. Năm Viên Đá Thần cộng hưởng gọi tên vị anh hùng bước vào Thánh Đô Nguyên Tố để bắt đầu cuộc phiêu lưu!"}],U1=[{id:"light_herald",name:"Đại Sứ Quang Minh — Seraphiel",role:"Tộc Ánh Sáng • Điện Ngai Vàng Luminaria Sanctum",color:16773314,accent:15120460,hairColor:"#fff5d6",eyeColor:"#f5b82e",pos:{x:0,z:-24},questTrigger:"talk_herald",getDialogue:s=>[`Chào mừng ${s.name}, Người Được Chọn của ${s.element.name}! Hãy nhìn quanh Thánh Đô Nguyên Tố (Luminaria Sanctum) — qua 4 cây cầu đá bắc ngang Kênh Đào Hoàng Gia là các đại lộ thương mại, hội quán và khu dân cư của hàng vạn cư dân từ khắp 5 Vương Quốc.`,"Tộc Ánh Sáng chúng ta nắm giữ Ngai Vàng trên Hoàng Thành phía Bắc không phải bằng vũ lực, mà bằng tài năng quản lý giao thương, thuế khóa và giữ hòa bình giữa Stonework, Naturalia, Oceana, Ignis Caldera và Terrasand Oasis.",`Gần đây trinh sát hệ Gió và Lôi báo về dị biến Hắc Ám! Hãy kiểm tra Đài 5 Viên Đá ở trung tâm, dạo qua các khu chợ giao thương rồi đánh thức Cổng hướng về ${s.element.kingdom.name}!`]},{id:"east_guild_master",name:"Hội Trưởng Thương Hội — Aurelius",role:"Đại Lộ Thương Mại Đông • Sở Giao Dịch Ngũ Tộc",color:16106818,accent:8002596,hairColor:"#d4c3a3",eyeColor:"#eab308",pos:{x:70,z:0},getDialogue:()=>["Chào mừng đến Đại Lộ Thương Mại Đông! Mọi ngày có hàng trăm thuyền hàng cập Kênh Đào Hoàng Gia mang thảo mộc từ Naturalia Kingdom, ngọc trai từ Oceana Kingdom và gia vị từ Terrasand Oasis đổ về đây.","Đi thẳng hết đại lộ về phía Đông là Cổng Naturalia Kingdom (Vương Quốc Thiên Nhiên). Cứ thoải mái dạo quanh các cửa hiệu và gian hàng nhé!"]},{id:"west_smith_master",name:"Đại Sư Rèn Thạch Hỏa — Borin",role:"Phố Cổ Giao Thương Tây • Xưởng Rèn Stonework & Ignis",color:14248743,accent:3025445,hairColor:"#c9ccd4",eyeColor:"#f97316",pos:{x:-70,z:0},getDialogue:()=>["Phố Tây là nơi thợ đá của Stonework Kingdom hợp tác cùng thợ luyện lửa từ Ignis Caldera rèn ra những thanh Kiếm Đá, Đinh Ba và Búa Chiến tốt nhất thế gian!","Đi tiếp về cuối đại lộ phía Tây là Cổng dẫn thẳng tới Stonework Kingdom và Đỉnh Đá Mẹ (Motherstone Peak)."]},{id:"south_caravan_chief",name:"Thủ Lĩnh Thương Đoàn — Tariq",role:"Khu Dân Cư & Cổng Nam • Terrasand Oasis",color:13009734,accent:889992,hairColor:"#3f2818",eyeColor:"#d97706",pos:{x:0,z:72},getDialogue:()=>["Cổng Nam này là cửa ngõ đón hàng chục đoàn lữ hành mỗi ngày từ Terrasand Oasis (Vương Quốc Thổ) tiến vào Thánh Đô Nguyên Tố!","Quanh các ốc đảo sa mạc quê tôi, người dân chăn nuôi và dệt lụa giao thương tấp nập. Đi thêm vài bước về phía Nam là Cổng Terrasand Oasis với hàng cọ xanh mát."]},{id:"ocean_envoy",name:"Sứ Giả San Hô — Nerina",role:"Khu Bến Nước Đông Bắc • Oceana Kingdom (Hệ Thủy)",color:3718648,accent:1461859,hairColor:"#67e8f9",eyeColor:"#0284c7",pos:{x:24,z:-14},getDialogue:()=>["Muốn đến Oceana Kingdom (Vương Quốc Đại Dương), trước tiên bạn đi qua Cổng Thủy ngay cạnh đây để tới Đảo Cánh Cổng (Gate Isle) nằm giữa đại dương bao la.","Chiến binh hệ Thủy tự hóa người cá khi xuống nước. Bốn hệ còn lại cần ăn Trái Thần Kì ở Đảo Cánh Cổng trước khi lặn."]},{id:"wind_scout",name:"Trinh Sát Phong Vệ — Kael",role:"Hệ Phụ Gió • Băng • Lôi (Phe Thiện)",color:3003583,accent:1265226,hairColor:"#5eead4",eyeColor:"#14b8a6",pos:{x:-24,z:14},getDialogue:()=>["Nhấn giữ Shift để chạy nhanh hoặc nhấn F bật Lướt Nhanh Nguyên Tố để băng qua toàn bộ đô thị rộng lớn và 5 Vương Quốc nhé!","Các chiến binh hệ phụ Băng, Lôi và Gió chúng tôi luôn tuần tra dọc tường thành để bảo vệ Thánh Đô khỏi Bóng Đêm và Ác Mộng."]}],F1={kim:[{id:"kim_elder",name:"Trưởng Lão Đá Cổ — Kaelen",role:"Tộc Đá • Đỉnh Đá Mẹ (Stonework Kingdom)",color:15120460,accent:2893858,hairColor:"#e5e7eb",eyeColor:"#f5b82e",pos:{x:0,z:-48},getDialogue:s=>[`Chào mừng ${s.name} tới Vương Quốc Đá (Stonework Kingdom)! Ngọn núi sừng sững phía trước chính là Đỉnh Đá Mẹ (Motherstone Peak) — nơi Viên Đá Hệ Kim màu vàng hạ xuống từ thời nguyên thủy.`,"Người dân Tộc Đá chúng tôi có thể điều khiển đá tự nhiên để dựng thành lũy, cầu đá và nhà tầng chỉ trong nháy mắt. Nhưng gần đây 🐍 Người – Rắn đang gieo ác mộng quanh các mỏ quặng phía Tây!"]},{id:"kim_architect",name:"Kiến Trúc Sư Thạch Tượng — Orin",role:"Khu Thương Nghiệp & Xây Dựng Stonework",color:13938487,accent:4143668,hairColor:"#cbd5e1",eyeColor:"#eab308",pos:{x:115,z:35},getDialogue:()=>["Đây là Khu Thương Nghiệp Đá & Luyện Kim! Thương nhân từ Thánh Đô Nguyên Tố kéo tới đây mỗi ngày để mua đá cẩm thạch, quặng vàng và Kiếm Đá sắc bén.","Nhờ năng lực khống chế đá của người dân, từng dãy phố đá và tháp chuông ở đây đều bền vững hàng nghìn năm không hề nứt vỡ!"]},{id:"kim_farmer",name:"Nông Dân Cao Nguyên — Balthar",role:"Làng Nông Nghiệp Ruộng Bậc Thang Núi Đá",color:11900235,accent:4865582,hairColor:"#d6d3d1",eyeColor:"#ca8a04",pos:{x:-160,z:120},getDialogue:()=>["Đừng tưởng núi đá hiểm trở thì không trồng trọt được nhé! Tộc Đá chúng tôi đẽo hẳn sườn núi thành hàng trăm thửa ruộng bậc thang lúa mì vàng và dựng cối xay gió bằng đá nguyên khối!","Nhờ vậy lương thực ở Stonework Kingdom luôn dồi dào cho cả thợ mỏ lẫn quân đội canh giữ Đỉnh Đá Mẹ."]},{id:"kim_miner",name:"Đội Trưởng Khai Khoáng — Darek",role:"Khu Khai Thác Quặng Vàng & Tinh Thể Kim",color:16106818,accent:2499101,hairColor:"#9ca3af",eyeColor:"#f59e0b",pos:{x:-135,z:-140},getDialogue:()=>["Khu mỏ này nằm sát mạch năng lượng của Đỉnh Đá Mẹ! Từng khối quặng vàng phát sáng đây sẽ được rèn thành những thanh Hoàng Kim Thạch Đao và Kim Thạch Vương Thần Kiếm."]}],moc:[{id:"moc_priestess",name:"Đại Tư Tế Cây Thế Giới — Sylvara",role:"Tộc Thiên Nhiên • Naturalia Kingdom",color:3066993,accent:1458728,hairColor:"#a67b5b",eyeColor:"#22c55e",pos:{x:0,z:-55},getDialogue:s=>[`Thiên nhiên ban phước lành cho ${s.name}! Ngươi đang đứng ngay dưới tán Cây Siêu Đại Thụ — Cây Thế Giới (The World Tree) của Naturalia Kingdom.`,"Người dân chúng tôi sống hòa hợp tuyệt đối với cỏ cây, thú rừng và dòng sông. Nhưng 🦂 Người – Bọ Cạp đang lén lút rải kịch độc xanh nơi rìa rừng sâu hòng làm héo úa Cây Thế Giới!"]},{id:"moc_farmer",name:"Nông Dân Thảo Nguyên — Liora",role:"Vùng Nông Nghiệp Đồng Bằng & Vườn Dược Liệu",color:4906624,accent:2968102,hairColor:"#8d6e4e",eyeColor:"#16a34a",pos:{x:-165,z:110},getDialogue:()=>["Cánh đồng thảo nguyên rộng mênh mông này là vựa nông nghiệp lớn nhất ngũ quốc! Chúng tôi trồng lúa mạch, hoa chữa lành và thảo dược quý không cần chặt phá rừng.","Mỗi mùa thu hoạch, hàng trăm cối xay gió quay rộn ràng và các đoàn xe chở lương thực đi thẳng qua Cổng về Thánh Đô Nguyên Tố."]},{id:"moc_trader",name:"Thương Nhân Thảo Mộc — Cedric",role:"Chợ Thương Nghiệp Lá Ngọc Naturalia",color:1096065,accent:1980975,hairColor:"#7c5c3e",eyeColor:"#34d399",pos:{x:140,z:45},getDialogue:()=>["Khu thương nghiệp ở đây bán đủ loại mật hoa rừng, trượng gỗ cổ thụ, trà lá ngọc và thuốc giải độc chữa lành. Khách từ Vương Quốc Đá và Sa Mạc cực kỳ mê hàng của Naturalia!"]},{id:"moc_fisher",name:"Ngư Dân Sông Ngọc — Rowan",role:"Làng Chài Ven Suối Rừng Sâu",color:3462041,accent:1394484,hairColor:"#6b4c35",eyeColor:"#10b981",pos:{x:170,z:-135},getDialogue:()=>["Dòng sông chảy từ rễ Cây Thế Giới trong vắt đầy cá ngọc! Làng chài chúng tôi chỉ đánh bắt vừa đủ và thả giống lại để giữ cân bằng tự nhiên."]}],thuy:[{id:"thuy_fruit_keeper",name:"Người Giữ Trái Thần Kì — Coralie",role:"Đảo Cánh Cổng (Gate Isle) • Oceana Kingdom",color:3718648,accent:934246,hairColor:"#67e8f9",eyeColor:"#0ea5e9",pos:{x:0,z:-26},getDialogue:s=>[`Chào mừng ${s.name} đặt chân lên Đảo Cánh Cổng (Gate Isle) giữa đại dương bao la!`,"Người hệ Thủy chỉ cần xuống nước là hóa người cá. Nếu thuộc hệ khác, hãy đến cây phát sáng cạnh tôi và nhấn E ăn Trái Thần Kì trước nhé."]},{id:"thuy_fisher",name:"Lão Ngư Dân Biển Khơi — Maris",role:"Làng Ngư Nghiệp Bến Thuyền Đảo Cổng",color:959977,accent:1461859,hairColor:"#bae6fd",eyeColor:"#0284c7",pos:{x:75,z:42},getDialogue:()=>["Bến cảng ngư nghiệp này có hàng chục thuyền buồm đánh bắt cá biển sâu và thu hoạch tảo phát sáng! Cá biển Oceana tươi ngọt nức tiếng khắp Thánh Đô Nguyên Tố.","Gần đây sương mù xám lạnh và những bóng 🐈 Linh Miêu của Nữ Nhân – Mèo hay xuất hiện ngoài khơi lúc hoàng hôn, ngư dân chúng tôi lo lắng lắm!"]},{id:"thuy_underwater_lord",name:"Tổng Quản Hải Đô — Thalassa",role:"Thành Phố Dưới Đáy Biển • Oceana Abyssal",color:2726143,accent:730437,hairColor:"#38bdf8",eyeColor:"#7dd3fc",pos:{x:0,z:-230},getDialogue:()=>["Mừng bạn đến Hải Đô! Lễ phục và đuôi cá sẽ theo bạn khi bơi. Khi đặt chân lên bờ, bạn sẽ trở lại hình dáng cũ.","Xung quanh bạn là các trang trại nuôi ngọc trai khổng lồ, vườn tảo biển, khu chợ thương nghiệp san hô và cung điện thủy tộc — tất cả đều vận hành nhịp nhàng giữa làn nước xanh thẳm!"]},{id:"thuy_pearl_merchant",name:"Thương Nhân Ngọc Trai — Sirena",role:"Chợ Thương Nghiệp Hải Sản & Ngọc Trai",color:8246268,accent:1981023,hairColor:"#a5f3fc",eyeColor:"#38bdf8",pos:{x:-80,z:-200},getDialogue:()=>["Ngọc trai biển sâu và san hô phát sáng ở chợ dưới nước này được chuyển lên Đảo Cánh Cổng rồi đưa thẳng qua Cổng Nguyên Tố vào chợ lớn Thánh Đô!"]}],hoa:[{id:"hoa_commander",name:"Hỏa Soái Ngũ Sơn — Ignatius",role:"Tộc Hỏa • Ngũ Hỏa Sơn (Ignis Caldera)",color:16729907,accent:2821643,hairColor:"#991b1b",eyeColor:"#ff6a1a",pos:{x:0,z:-52},getDialogue:s=>[`Chào mừng chiến binh ${s.name} tới Vương Quốc Hỏa — Ignis Caldera! Trước mắt ngươi là cụm 5 ngọn núi lửa vây quanh 1 ngọn trung tâm phun trào bất diệt.`,"Người dân chúng tôi sinh ra đã có khả năng điều khiển ngọn lửa để rèn đúc, sưởi ấm và bảo vệ vương quốc. Hãy cảnh giác với 🦇 Người – Dơi đang ẩn nấp trên bầu trời đêm vùng núi lửa!"]},{id:"hoa_blacksmith",name:"Đại Thợ Rèn Dung Nham — Vulcan",role:"Khu Thương Nghiệp & Xưởng Rèn Cung Thần",color:16347926,accent:2494990,hairColor:"#b91c1c",eyeColor:"#fb923c",pos:{x:135,z:50},getDialogue:()=>["Chợ thương nghiệp và đại công xưởng lửa này rèn ra những cây Cung Thần, giáp hắc diện thạch và đá nhiệt năng xuất khẩu đi khắp 5 vương quốc!","Chúng tôi dẫn thẳng dòng dung nham vào lò luyện kim để tạo nên hợp kim nhẹ mà cứng gấp mười lần thép thường."]},{id:"hoa_farmer",name:"Nông Dân Đất Đỏ — Pyra",role:"Vùng Nông Nghiệp Đất Bazan Màu Mỡ",color:15357964,accent:3872786,hairColor:"#dc2626",eyeColor:"#f59e0b",pos:{x:-160,z:120},getDialogue:()=>["Tro núi lửa cổ đại biến đất bazan dưới chân Ngũ Hỏa Sơn thành vùng nông nghiệp màu mỡ kỳ diệu! Nho đỏ, ớt lửa và ngũ cốc địa nhiệt ở đây nuôi sống toàn bộ vương quốc."]},{id:"hoa_trader",name:"Thương Gia Than Hồng — Cinder",role:"Bến Xe Thương Đoàn Hỏa Sơn",color:15680580,accent:2034955,hairColor:"#7f1d1d",eyeColor:"#f97316",pos:{x:-120,z:-130},getDialogue:()=>["Mỗi ngày các thương đoàn từ Vương Quốc Thổ và Thánh Đô đều lên đây đổi nước ốc đảo, vải vóc lấy pha lê nhiệt năng và vũ khí rèn lửa!"]}],tho:[{id:"tho_chieftain",name:"Tộc Trưởng Đất Mẹ — Zarif",role:"Tộc Thổ • Đại Ốc Đảo Hoàng Kim (Terrasand Oasis)",color:13009734,accent:889992,hairColor:"#3f2818",eyeColor:"#d97706",pos:{x:0,z:-48},getDialogue:s=>[`Bình an của Đất Mẹ ở cùng ${s.name}! Chào mừng tới Vương Quốc Thổ — Terrasand Oasis.`,"Tuy sống giữa sa mạc bao la nhưng nhờ các ốc đảo trù phú, người dân chúng tôi chăn nuôi đàn gia súc đông đúc, trồng chà là và mở mạng lưới giao thương lớn nhất lục địa. Nhưng 🐺 Nữ Nhân – Yêu Thú đang xua bầy quái thú lửa tập kích các ốc đảo ngoài rìa!"]},{id:"tho_herder",name:"Người Chăn Nuôi Sa Mạc — Farid",role:"Trang Trại Chăn Nuôi & Nông Nghiệp Ốc Đảo",color:14261074,accent:1138265,hairColor:"#452b17",eyeColor:"#b45309",pos:{x:-165,z:95},getDialogue:()=>["Nhìn đàn gia súc béo tốt và những ruộng chà là, lúa mạch xanh rì quanh hồ ốc đảo kìa! Chúng tôi đào kênh dẫn nước ngầm từ hồ ra tưới mát cả vùng nông nghiệp rộng lớn.","Sữa, len và thịt khô của Terrasand Oasis nuôi sống các đoàn thương nhân băng qua sa mạc hàng tháng trời!"]},{id:"tho_bazaar_king",name:"Chủ Chợ Thương Đoàn — Yasmin",role:"Đại Chợ Thương Nghiệp Ốc Đảo Hoàng Kim",color:1357990,accent:6043416,hairColor:"#2e1b0e",eyeColor:"#f59e0b",pos:{x:145,z:55},getDialogue:()=>["Chào mừng đến Đại Chợ Ốc Đảo! Lụa cát vàng, thảm dệt ngọc lam, gốm đất nung, gia vị quý và những cây Búa Chiến Đất Mẹ đều hội tụ tại đây để giao thương thẳng với Thánh Đô Nguyên Tố!"]},{id:"tho_fisher",name:"Người Đánh Cá Hồ Ốc Đảo — Nadir",role:"Bến Hồ Nước Ngọt & Chợ Thủy Sản Sa Mạc",color:3003583,accent:4860946,hairColor:"#3b2414",eyeColor:"#0d9488",pos:{x:140,z:-145},getDialogue:()=>["Hồ ốc đảo sâu tận mạch nước ngầm nên có rất nhiều cá vàng sa mạc quý hiếm! Ngư nghiệp ốc đảo tuy nhỏ nhưng mang lại nguồn thực phẩm tươi quý giá giữa biển cát."]}]};class O1 extends hf{constructor(){super();const t=new te;t.deleteAttribute("uv");const e=new Lt({side:Ke}),n=new Lt,i=new dh(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new P(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new P(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new P(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new P(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new P(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new P(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new P(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new P(t,Ki(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new P(t,Ki(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const p=new P(t,Ki(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);const M=new P(t,Ki(43));M.position.set(-.462,8.89,14.52),M.scale.set(4.38,5.441,.088),this.add(M);const x=new P(t,Ki(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);const g=new P(t,Ki(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ki(s){const t=new ie;return t.color.setScalar(s),t}function $a(s="#ffffff",t="#ffe082",e="rgba(255,190,60,0)"){const{canvas:n,ctx:i}=Re(256,256),r=i.createRadialGradient(128,128,2,128,128,126);r.addColorStop(0,s),r.addColorStop(.28,t),r.addColorStop(.65,e),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,256,256);const o=new ae(n);return o.colorSpace=$t,o}function B1(){const t=document.createElement("canvas"),e=document.createElement("canvas");t.width=e.width=1024,t.height=e.height=1024;const n=t.getContext("2d"),i=e.getContext("2d"),r=n.createRadialGradient(512,512,40,512,512,520);r.addColorStop(0,"#fbf6eb"),r.addColorStop(.55,"#eee5d4"),r.addColorStop(1,"#ddd0b7"),n.fillStyle=r,n.fillRect(0,0,1024,1024),i.fillStyle="#c8c8c8",i.fillRect(0,0,1024,1024);for(let c=0;c<80;c++){n.strokeStyle=c%3===0?"rgba(170, 152, 122, 0.22)":"rgba(255, 252, 244, 0.35)",n.lineWidth=1+Math.random()*2.5,i.strokeStyle="rgba(145, 145, 145, 0.28)",i.lineWidth=1.5,n.beginPath(),i.beginPath();let l=Math.random()*1024,h=Math.random()*1024;n.moveTo(l,h),i.moveTo(l,h);for(let u=0;u<6;u++)l+=(Math.random()-.5)*140,h+=(Math.random()-.5)*140,n.lineTo(l,h),i.lineTo(l,h);n.stroke(),i.stroke()}[115,210,315,420,488].forEach((c,l)=>{n.strokeStyle=l%2===0?"#d8a63c":"rgba(155, 138, 108, 0.55)",n.lineWidth=l%2===0?6:2.5,n.beginPath(),n.arc(512,512,c,0,Math.PI*2),n.stroke(),i.strokeStyle="#555555",i.lineWidth=4,i.beginPath(),i.arc(512,512,c,0,Math.PI*2),i.stroke()});for(let c=0;c<20;c++){const l=c/20*Math.PI*2;n.strokeStyle=c%2===0?"rgba(216, 166, 60, 0.52)":"rgba(150, 135, 110, 0.36)",n.lineWidth=c%2===0?3.5:2,n.beginPath(),n.moveTo(512+Math.cos(l)*115,512+Math.sin(l)*115),n.lineTo(512+Math.cos(l)*500,512+Math.sin(l)*500),n.stroke(),i.strokeStyle="#686868",i.lineWidth=3,i.beginPath(),i.moveTo(512+Math.cos(l)*115,512+Math.sin(l)*115),i.lineTo(512+Math.cos(l)*500,512+Math.sin(l)*500),i.stroke()}n.strokeStyle="#e3b03b",n.lineWidth=5,n.beginPath();for(let c=0;c<=5;c++){const l=c*2%5/5*Math.PI*2-Math.PI/2,h=512+Math.cos(l)*108,u=512+Math.sin(l)*108;c===0?n.moveTo(h,u):n.lineTo(h,u)}n.stroke();const o=new ae(t);o.colorSpace=$t,o.anisotropy=8;const a=new ae(e);return a.anisotropy=8,{map:o,bumpMap:a}}function Vg(){const s=document.createElement("canvas"),t=document.createElement("canvas");s.width=t.width=512,s.height=t.height=512;const e=s.getContext("2d"),n=t.getContext("2d");e.fillStyle="#f2ebdc",e.fillRect(0,0,512,512),n.fillStyle="#a0a0a0",n.fillRect(0,0,512,512);const i=16,r=512/i;for(let c=0;c<i;c++){const l=c*r,h=e.createLinearGradient(l,0,l+r,0);h.addColorStop(0,"#d8ccb4"),h.addColorStop(.5,"#fbf7ee"),h.addColorStop(1,"#d8ccb4"),e.fillStyle=h,e.fillRect(l,0,r,512);const u=n.createLinearGradient(l,0,l+r,0);u.addColorStop(0,"#555"),u.addColorStop(.5,"#efefef"),u.addColorStop(1,"#555"),n.fillStyle=u,n.fillRect(l,0,r,512)}e.fillStyle="#d9a438",e.fillRect(0,24,512,16),e.fillRect(0,470,512,16);const o=new ae(s);o.colorSpace=$t;const a=new ae(t);return{map:o,bumpMap:a}}function Gg(){const{canvas:s,ctx:t}=Re(512,1024),e=t.createLinearGradient(0,0,512,0);e.addColorStop(0,"#590d16"),e.addColorStop(.12,"#8b1623"),e.addColorStop(.5,"#a61c2c"),e.addColorStop(.88,"#8b1623"),e.addColorStop(1,"#590d16"),t.fillStyle=e,t.fillRect(0,0,512,1024);for(let i=0;i<6e3;i++)t.fillStyle=Math.random()>.5?"rgba(255,215,170,0.035)":"rgba(0,0,0,0.06)",t.fillRect(Math.random()*512,Math.random()*1024,3,2);t.fillStyle="#e8b948",t.fillRect(28,0,18,1024),t.fillRect(466,0,18,1024),t.fillStyle="#fff0b3",t.fillRect(54,0,5,1024),t.fillRect(453,0,5,1024),t.strokeStyle="#f3c654",t.lineWidth=5;for(let i=128;i<1024;i+=256){t.beginPath(),t.arc(256,i,64,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(256,i,42,0,Math.PI*2),t.stroke();for(let r=0;r<8;r++){const o=r/8*Math.PI*2;t.beginPath(),t.moveTo(256+Math.cos(o)*44,i+Math.sin(o)*44),t.lineTo(256+Math.cos(o)*76,i+Math.sin(o)*76),t.stroke()}}const n=new ae(s);return n.wrapS=n.wrapT=Ne,n.repeat.set(1,3.5),n.colorSpace=$t,n}function Wg(){const{canvas:s,ctx:t}=Re(512,768),e=t.createLinearGradient(0,0,0,768);e.addColorStop(0,"#fff7cc"),e.addColorStop(.28,"#f5c542"),e.addColorStop(.55,"#3b82f6"),e.addColorStop(.82,"#1e3a8a"),e.addColorStop(1,"#1e1b4b"),t.fillStyle=e,t.fillRect(0,0,512,768);const n=t.createRadialGradient(256,210,12,256,210,160);n.addColorStop(0,"#ffffff"),n.addColorStop(.45,"#fde047"),n.addColorStop(1,"rgba(245, 197, 66, 0)"),t.fillStyle=n,t.beginPath(),t.arc(256,210,160,0,Math.PI*2),t.fill(),["#f5c542","#2ecc71","#2998ff","#ff4733","#c68346"].forEach((o,a)=>{const c=a/5*Math.PI*2-Math.PI/2,l=256+Math.cos(c)*115,h=480+Math.sin(c)*115;t.fillStyle=o,t.beginPath(),t.arc(l,h,42,0,Math.PI*2),t.fill(),t.strokeStyle="#1f1912",t.lineWidth=8,t.stroke()}),t.strokeStyle="#231b12",t.lineWidth=10;for(let o=64;o<512;o+=128)t.beginPath(),t.moveTo(o,0),t.lineTo(o,768),t.stroke();for(let o=128;o<768;o+=128)t.beginPath(),t.moveTo(0,o),t.lineTo(512,o),t.stroke();t.strokeRect(10,10,492,748);const r=new ae(s);return r.colorSpace=$t,r}function z1(){const s=document.createElement("canvas"),t=document.createElement("canvas");s.width=t.width=512,s.height=t.height=512;const e=s.getContext("2d"),n=t.getContext("2d");e.fillStyle="#4f3523",e.fillRect(0,0,512,512),n.fillStyle="#777",n.fillRect(0,0,512,512);for(let o=0;o<420;o++){const a=Math.random()*512,c=Math.random()*512,l=35+Math.random()*110,h=3+Math.random()*8;e.fillStyle=Math.random()>.5?"#3b2517":"#6b4931",e.fillRect(a,c,h,l),n.fillStyle=Math.random()>.5?"#2a2a2a":"#d6d6d6",n.fillRect(a,c,h,l)}const i=new ae(s);i.wrapS=i.wrapT=Ne,i.repeat.set(2,4),i.colorSpace=$t;const r=new ae(t);return r.wrapS=r.wrapT=Ne,r.repeat.set(2,4),{map:i,bumpMap:r}}function Xg(s="green"){const{canvas:t,ctx:e}=Re(512,512);e.clearRect(0,0,512,512);const n={green:["#24592c","#337a3a","#489e47","#6cc255","#9ee06e"],golden:["#b56e1c","#d98f24","#f2b838","#ffd966","#fff0a8"],blossom:["#c95b84","#e37ba2","#f7a6c4","#ffd0e2","#fff0f6"]},i=n[s]||n.green;for(let o=0;o<88;o++){const a=Math.random()*Math.PI*2,c=Math.pow(Math.random(),.72)*165,l=256+Math.cos(a)*c,h=256+Math.sin(a)*c,u=a+(Math.random()-.5)*1.1,d=34+Math.random()*34,f=16+Math.random()*14,p=Math.max(0,Math.min(4,Math.floor((256-h)*.009+2.1+Math.random()*1.3)));e.save(),e.translate(l,h),e.rotate(u),e.fillStyle=i[p],e.beginPath(),e.moveTo(-d*.5,0),e.quadraticCurveTo(0,-f,d*.5,0),e.quadraticCurveTo(0,f,-d*.5,0),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,220,0.22)",e.lineWidth=1.5,e.beginPath(),e.moveTo(-d*.4,0),e.lineTo(d*.35,0),e.stroke(),e.restore()}const r=new ae(t);return r.colorSpace=$t,r}function k1(){const{canvas:s,ctx:t}=Re(512,512),e=t.createLinearGradient(0,0,512,512);e.addColorStop(0,"#58a146"),e.addColorStop(.5,"#6cb852"),e.addColorStop(1,"#4b9040"),t.fillStyle=e,t.fillRect(0,0,512,512);for(let r=0;r<28;r++){const o=Math.random()*512,a=Math.random()*512,c=28+Math.random()*64,l=t.createRadialGradient(o,a,2,o,a,c);l.addColorStop(0,r%2===0?"rgba(155, 224, 96, 0.28)":"rgba(48, 108, 46, 0.24)"),l.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=l,t.beginPath(),t.arc(o,a,c,0,Math.PI*2),t.fill()}for(let r=0;r<7200;r++){const o=Math.random()*512,a=Math.random()*512;t.fillStyle=r%3===0?"rgba(152, 224, 98, 0.52)":r%3===1?"rgba(46, 98, 42, 0.42)":"rgba(235, 248, 148, 0.22)",t.fillRect(o,a,2.2,7+Math.random()*5)}const n=["#fffdf2","#fde047","#fbcfe8","#bae6fd"];for(let r=0;r<65;r++){const o=Math.random()*512,a=Math.random()*512;t.fillStyle=n[r%n.length],t.beginPath(),t.arc(o,a,2.2+r%2,0,Math.PI*2),t.fill()}const i=new ae(s);return i.wrapS=i.wrapT=Ne,i.repeat.set(22,22),i.colorSpace=$t,i}function H1(){const{canvas:s,ctx:t}=Re(256,256);t.clearRect(0,0,256,256);for(let n=0;n<15;n++){const i=28+n/14*200,r=(n-7)/7*42+(Math.random()-.5)*20,o=115+Math.random()*110,a=t.createLinearGradient(i,256,i+r,256-o);a.addColorStop(0,"#2a6b2e"),a.addColorStop(.55,"#59b848"),a.addColorStop(1,"#bdf278"),t.fillStyle=a,t.beginPath(),t.moveTo(i-10,256),t.quadraticCurveTo(i+r*.4-4,256-o*.55,i+r,256-o),t.quadraticCurveTo(i+r*.4+6,256-o*.55,i+10,256),t.closePath(),t.fill()}["#fff8d6","#fde047","#fda4af"].forEach((n,i)=>{t.fillStyle=n,t.beginPath(),t.arc(72+i*56,92+i%2*26,9,0,Math.PI*2),t.fill()});const e=new ae(s);return e.colorSpace=$t,e}function V1(){const{canvas:s,ctx:t}=Re(512,512),e=t.createLinearGradient(0,0,512,512);e.addColorStop(0,"#787266"),e.addColorStop(.5,"#625c52"),e.addColorStop(1,"#4c4740"),t.fillStyle=e,t.fillRect(0,0,512,512);for(let i=0;i<48;i++){const r=Math.random()*512,o=Math.random()*512,a=36+Math.random()*72,c=24+Math.random()*48;t.fillStyle=i%2===0?"rgba(218, 208, 190, 0.14)":"rgba(28, 25, 22, 0.22)",t.fillRect(r,o,a,c),t.strokeStyle="rgba(24, 20, 18, 0.35)",t.lineWidth=2,t.strokeRect(r,o,a,c)}t.strokeStyle="#f5c542",t.shadowColor="#f5c542",t.shadowBlur=10,t.lineWidth=4;for(let i=0;i<5;i++){t.beginPath();let r=i*105+24,o=0;t.moveTo(r,o);for(let a=0;a<8;a++)r+=(Math.random()-.5)*65,o+=68,t.lineTo(r,o);t.stroke()}const n=new ae(s);return n.wrapS=n.wrapT=Ne,n.colorSpace=$t,n}function G1(){const{canvas:s,ctx:t}=Re(512,512);t.fillStyle="#5e3d24",t.fillRect(0,0,512,512);for(let n=0;n<240;n++){const i=Math.random()*512,r=Math.random()*512,o=5+Math.random()*14,a=40+Math.random()*120;t.fillStyle=n%3===0?"#785031":n%3===1?"#422917":"#8c5e3a",t.fillRect(i,r,o,a)}for(let n=0;n<45;n++){const i=Math.random()*512,r=Math.random()*512,o=t.createRadialGradient(i,r,3,i,r,32);o.addColorStop(0,"rgba(74, 184, 86, 0.55)"),o.addColorStop(1,"rgba(34, 120, 52, 0)"),t.fillStyle=o,t.beginPath(),t.arc(i,r,32,0,Math.PI*2),t.fill()}const e=new ae(s);return e.wrapS=e.wrapT=Ne,e.colorSpace=$t,e}function W1(){const t=document.createElement("canvas"),e=document.createElement("canvas");t.width=e.width=512,t.height=e.height=512;const n=t.getContext("2d"),i=e.getContext("2d");n.fillStyle="#9a8e7a",n.fillRect(0,0,512,512),i.fillStyle="#404040",i.fillRect(0,0,512,512);const r=16,o=12,a=512/r,c=512/o;for(let u=0;u<r;u++){const d=u%2*(c*.5);for(let f=-1;f<=o;f++){const p=f*c+d+2,M=u*a+2,x=192+(u*37+f*53)%36-18;n.fillStyle=`rgb(${x+12}, ${x+4}, ${x-12})`,n.fillRect(p,M,c-4,a-4),i.fillStyle=`rgb(${180+(u*19+f*29)%45}, ${180+(u*19+f*29)%45}, ${180+(u*19+f*29)%45})`,i.fillRect(p+1,M+1,c-6,a-6)}}const l=new ae(t);l.wrapS=l.wrapT=Ne,l.repeat.set(18,18),l.colorSpace=$t,l.anisotropy=8;const h=new ae(e);return h.wrapS=h.wrapT=Ne,h.repeat.set(18,18),{map:l,bumpMap:h}}function X1(s="#e6dcc8",t="#593e28",e="#ffd984"){const{canvas:n,ctx:i}=Re(512,512);i.fillStyle=s,i.fillRect(0,0,512,340),i.fillStyle="#bfb4a0",i.fillRect(0,340,512,172),i.strokeStyle="rgba(90, 82, 70, 0.45)",i.lineWidth=3;for(let c=368;c<512;c+=36)i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.stroke();i.fillStyle=t,i.fillRect(0,0,512,18),i.fillRect(0,168,512,16),i.fillRect(0,332,512,18),[0,165,335,494].forEach(c=>i.fillRect(c,0,18,340)),i.strokeStyle=t,i.lineWidth=10,i.beginPath(),i.moveTo(18,18),i.lineTo(165,168),i.moveTo(494,18),i.lineTo(353,168),i.stroke();const r=[86,256,424];[68,224].forEach(c=>{r.forEach(l=>{i.fillStyle=t,i.fillRect(l-34,c-6,68,86);const h=i.createLinearGradient(l,c,l,c+74);h.addColorStop(0,"#6a87a8"),h.addColorStop(.55,e),h.addColorStop(1,"#f0a848"),i.fillStyle=h,i.fillRect(l-26,c+2,52,70),i.fillStyle=t,i.fillRect(l-2,c+2,4,70),i.fillRect(l-26,c+35,52,4),i.fillStyle="#d4c8b2",i.fillRect(l-38,c+76,76,8),i.fillStyle="#5c381f",i.fillRect(l-34,c+80,68,12),i.fillStyle="#3c8c42";for(let u=-26;u<=26;u+=13)i.beginPath(),i.arc(l+u,c+78,7,0,Math.PI*2),i.fill();["#f43f5e","#fbbf24","#f472b6"].forEach((u,d)=>{i.fillStyle=u,i.beginPath(),i.arc(l-20+d*20,c+76,4.5,0,Math.PI*2),i.fill()})})}),i.fillStyle=t,i.fillRect(216,392,80,120),i.fillStyle="#422c1b",i.fillRect(224,400,64,112),i.fillStyle="#e6b84c",i.beginPath(),i.arc(274,460,5,0,Math.PI*2),i.fill(),[92,420].forEach(c=>{i.fillStyle=t,i.fillRect(c-44,396,88,72),i.fillStyle=e,i.fillRect(c-36,404,72,56),i.fillStyle=t,i.fillRect(c-2,404,4,56)});const a=new ae(n);return a.colorSpace=$t,a}function q1(s="#9e4738",t="#733024"){const{canvas:e,ctx:n}=Re(256,256);n.fillStyle=s,n.fillRect(0,0,256,256);for(let r=0;r<256;r+=22){n.fillStyle=t,n.fillRect(0,r,256,4);for(let o=r%44===0?0:12;o<256;o+=24)n.strokeStyle="rgba(0,0,0,0.22)",n.lineWidth=2,n.beginPath(),n.arc(o+12,r+10,11,0,Math.PI),n.stroke()}const i=new ae(e);return i.wrapS=i.wrapT=Ne,i.repeat.set(3,2),i.colorSpace=$t,i}function qg({skinTone:s="#fde4cf",eyeColor:t="#f5b82e",hairColor:e="#e4e8f0"}){const{canvas:n,ctx:i}=Re(1024,1024,512),r=i.createLinearGradient(0,260,0,780);r.addColorStop(0,s),r.addColorStop(.7,s),r.addColorStop(1,"#ecc0a8"),i.fillStyle=r,i.fillRect(0,0,1024,1024),[412,612].forEach(a=>{const c=i.createRadialGradient(a,608,6,a,608,56);c.addColorStop(0,"rgba(255, 118, 128, 0.34)"),c.addColorStop(1,"rgba(255, 118, 128, 0)"),i.fillStyle=c,i.beginPath(),i.ellipse(a,608,36,52,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255, 110, 125, 0.24)",i.lineWidth=3;for(let l=-1;l<=1;l++)i.beginPath(),i.moveTo(a+l*11-5,616),i.lineTo(a+l*11+5,598),i.stroke()}),[444,580].forEach((a,c)=>{const l=c===0?-1:1;i.fillStyle="rgba(130, 74, 78, 0.20)",i.beginPath(),i.ellipse(a,496,36,52,0,Math.PI,Math.PI*2),i.fill();const h=i.createLinearGradient(a,476,a,594);h.addColorStop(0,"#cfd4e6"),h.addColorStop(.28,"#f8f9ff"),h.addColorStop(1,"#ffffff"),i.fillStyle=h,i.beginPath(),i.ellipse(a,534,33,60,0,0,Math.PI*2),i.fill();const u=i.createLinearGradient(a,480,a,590);u.addColorStop(0,"#0e1022"),u.addColorStop(.22,"#241c38"),u.addColorStop(.48,t),u.addColorStop(.76,t),u.addColorStop(.92,"#fff5c8"),u.addColorStop(1,"#ffffff"),i.fillStyle=u,i.beginPath(),i.ellipse(a,536,24.5,49,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(15, 12, 28, 0.55)",i.lineWidth=4,i.beginPath(),i.ellipse(a,536,24.5,49,0,0,Math.PI*2),i.stroke(),i.fillStyle="#0c0c1a",i.beginPath(),i.ellipse(a,533,10.5,22,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255, 255, 248, 0.88)",i.lineWidth=6.5,i.beginPath(),i.arc(a,544,17,.22,Math.PI-.22),i.stroke(),i.fillStyle="#ffffff",i.beginPath(),i.ellipse(a-9.5,506,8.2,13.5,-.15,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(a+9.5,554,4.4,7.2,0,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(a+7,496,3.2,4.8,0,0,Math.PI*2),i.fill(),i.strokeStyle="#181118",i.lineWidth=13.5,i.lineCap="round",i.beginPath(),i.moveTo(a-33,514+l*4),i.quadraticCurveTo(a,456,a+33,514-l*4),i.stroke(),i.lineWidth=8.5,i.beginPath(),i.moveTo(a+l*30,508),i.lineTo(a+l*41,494),i.stroke(),i.strokeStyle="rgba(42, 26, 34, 0.52)",i.lineWidth=4.2,i.beginPath(),i.moveTo(a-22,586),i.quadraticCurveTo(a,598,a+22,586),i.stroke(),i.strokeStyle="rgba(104, 62, 54, 0.58)",i.lineWidth=4,i.beginPath(),i.moveTo(a-26,466),i.quadraticCurveTo(a,444,a+26,466),i.stroke(),i.strokeStyle=e==="#e4e8f0"?"#707486":e,i.lineWidth=7.2,i.beginPath(),i.moveTo(a-27,428-l*6),i.quadraticCurveTo(a,412,a+27,428+l*6),i.stroke()}),i.fillStyle="rgba(175, 112, 88, 0.36)",i.beginPath(),i.ellipse(515,598,3.6,8.5,.15,0,Math.PI*2),i.fill(),i.fillStyle="rgba(255, 250, 245, 0.55)",i.beginPath(),i.ellipse(509,593,2.5,6.5,0,0,Math.PI*2),i.fill(),i.fillStyle="rgba(218, 118, 118, 0.34)",i.beginPath(),i.ellipse(512,656,17,10,0,0,Math.PI*2),i.fill(),i.strokeStyle="#9c4a46",i.lineWidth=5.5,i.lineCap="round",i.beginPath(),i.moveTo(492,648),i.quadraticCurveTo(512,664,532,648),i.stroke(),i.fillStyle="rgba(255, 245, 245, 0.65)",i.beginPath(),i.ellipse(512,659,6,3.5,0,0,Math.PI*2),i.fill();const o=new ae(n);return o.colorSpace=$t,o.anisotropy=8,o}let Yg;function Y1(){return Yg??(Yg=new Promise(s=>{const t=new Image;t.crossOrigin="anonymous",t.onload=()=>{const e=[],n=t.width/5,i=Math.floor(t.height*.74),r=Math.floor(t.height*.08);for(let o=0;o<5;o++){const a=document.createElement("canvas"),c=192;a.width=c,a.height=c;const l=a.getContext("2d"),h=Math.floor(o*n+n*.06),u=Math.floor(n*.88);l.drawImage(t,h,r,u,i,16,8,c-32,c-16);const d=l.getImageData(0,0,c,c),f=d.data;for(let M=0;M<f.length;M+=4){const x=f[M],g=f[M+1],v=f[M+2],m=Math.max(x,g,v),_=Math.min(x,g,v),T=m-_,w=.299*x+.587*g+.114*v,b=Math.max(w-40,T*1.45-16),E=Math.max(0,Math.min(1,b/38)),S=M/4%c,y=Math.floor(M/4/c),C=(S-c/2)/(c*.48),z=(y-c/2)/(c*.48),F=Math.max(0,Math.min(1,(1-Math.hypot(C,z))*3.8));f[M+3]=Math.round(E*F*255)}l.putImageData(d,0,0);const p=new ae(a);p.colorSpace=$t,e.push(p)}s(e)},t.onerror=()=>s([]),t.src="./assets/stones/bo_5_vien_da_ngu_hanh.jpg"}))}function K1(s="#5d3e24",t="#7c5534",e="#3a2414"){const i=document.createElement("canvas"),r=document.createElement("canvas");i.width=r.width=512,i.height=r.height=512;const o=i.getContext("2d"),a=r.getContext("2d");o.fillStyle=s,o.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512);const c=12,l=512/c;for(let d=0;d<c;d++){const f=d*l,p=o.createLinearGradient(0,f,0,f+l);p.addColorStop(0,e),p.addColorStop(.28,t),p.addColorStop(.55,s),p.addColorStop(.88,e),o.fillStyle=p,o.fillRect(0,f,512,l);const M=a.createLinearGradient(0,f,0,f+l);M.addColorStop(0,"#181818"),M.addColorStop(.32,"#f0f0f0"),M.addColorStop(.62,"#a8a8a8"),M.addColorStop(1,"#181818"),a.fillStyle=M,a.fillRect(0,f,512,l)}for(let d=0;d<2200;d++){const f=Math.random()*512,p=Math.random()*512,M=1+Math.random()*2.8;o.fillStyle=d%3===0?"rgba(42,24,12,0.35)":d%3===1?"rgba(155,112,72,0.28)":"rgba(92,118,58,0.16)",o.beginPath(),o.arc(f,p,M,0,Math.PI*2),o.fill()}const h=new ae(i);h.wrapS=h.wrapT=Ne,h.colorSpace=$t,h.anisotropy=4;const u=new ae(r);return u.wrapS=u.wrapT=Ne,{map:h,bumpMap:u}}function Z1(s="rice"){const{canvas:t,ctx:e}=Re(256,256);e.clearRect(0,0,256,256);const n=(o,a,c,l,h,u,d,f)=>{e.strokeStyle=f,e.lineWidth=d,e.lineCap="round",e.beginPath(),e.moveTo(o,a),e.quadraticCurveTo(c,l,h,u),e.stroke()},i=(o,a,c,l,h,u)=>{e.save(),e.translate(o,a),e.rotate(h),e.fillStyle=u,e.beginPath(),e.ellipse(0,0,c,l,0,0,Math.PI*2),e.fill(),e.restore()};if(s==="rice"||s==="wheat")for(let o=0;o<24;o++){const a=50+o/23*156,c=(a-128)*.72+(o%3-1)*18,l=26+o%4*14;n(a,252,a+c*.4,145,a+c,l+22,4.5,o%3===0?"#659632":"#c8a832"),e.fillStyle=o%2===0?"#f6c83b":"#eab308";for(let h=0;h<6;h++){const u=h/5,d=a+c*(.72+u*.34),f=l+12+u*28;e.beginPath(),e.ellipse(d,f,5.5,9.5,c>0?.55:-.55,0,Math.PI*2),e.fill()}}else if(s==="sunflower")[[78,72,34],[134,52,40],[186,84,32]].forEach(([a,c,l])=>{n(a,252,a+8,175,a,c+10,9,"#2e7d32"),i(a-24,168,28,13,-.45,"#3da342"),i(a+24,195,26,12,.5,"#2e7d32");for(let h=0;h<16;h++){const u=h/16*Math.PI*2;i(a+Math.cos(u)*l,c+Math.sin(u)*l,13,6,u,h%2===0?"#facc15":"#eab308")}e.fillStyle="#4a2511",e.beginPath(),e.arc(a,c,l*.56,0,Math.PI*2),e.fill()});else if(s==="lavender")for(let o=0;o<20;o++){const a=42+o/19*172,c=(a-128)*.35,l=34+o%4*18;n(a,252,a+c*.4,165,a+c,l+35,4,"#3e7c4c");for(let h=0;h<7;h++)e.fillStyle=h%2===0?"#9333ea":"#c084fc",e.beginPath(),e.ellipse(a+c*(.75+h*.04)+(h%2*6-3),l+h*10,6.5,5,0,0,Math.PI*2),e.fill()}else if(s==="rose"||s==="tulip"||s==="daisy"){const o=s==="rose"?"#e11d48":s==="tulip"?"#f43f5e":"#ffffff",a=s==="rose"?"#fb7185":s==="tulip"?"#facc15":"#fef08a";for(let c=0;c<16;c++){const l=38+c/15*180,h=58+c%3*32;n(l,252,l+(c%2?10:-10),180,l,h+12,4.5,"#2d7a36"),i(l-14,h+62,16,8,-.5,"#399e44"),i(l+14,h+80,16,8,.5,"#2d7a36"),e.fillStyle=c%2===0?o:a,e.beginPath(),e.arc(l,h,15,0,Math.PI*2),e.fill(),e.fillStyle=s==="daisy"?"#f59e0b":"#ffe4e6",e.beginPath(),e.arc(l,h,6,0,Math.PI*2),e.fill()}}else if(s==="tomato"||s==="cucumber"||s==="grape"){e.strokeStyle="#9e7540",e.lineWidth=8,e.beginPath(),e.moveTo(64,254),e.lineTo(118,22),e.moveTo(192,254),e.lineTo(138,22),e.moveTo(46,118),e.lineTo(210,118),e.stroke();for(let o=0;o<36;o++){const a=48+Math.random()*160,c=45+Math.random()*185;i(a,c,18+Math.random()*10,11+Math.random()*6,Math.random()*Math.PI,o%2===0?"#277a32":"#43a847")}for(let o=0;o<14;o++){const a=58+o%5*34+o%2*8,c=62+Math.floor(o/5)*56+o%3*8;if(s==="tomato")e.fillStyle="#ef4444",e.beginPath(),e.arc(a,c,13,0,Math.PI*2),e.fill(),e.fillStyle="#fca5a5",e.beginPath(),e.arc(a-4,c-4,4,0,Math.PI*2),e.fill();else if(s==="cucumber")i(a,c,8,22,.25,"#16a34a"),i(a-2,c-4,3,14,.25,"#86efac");else for(let l=0;l<6;l++)e.fillStyle=l%2===0?"#7e22ce":"#a855f7",e.beginPath(),e.arc(a+(l%3-1)*7,c+Math.floor(l/3)*9,6.5,0,Math.PI*2),e.fill()}}else{const o=s==="carrot",a=s==="radish",c=s==="strawberry",l=s==="pumpkin",h=s==="watermelon";for(let u=0;u<28;u++){const d=40+u/27*176,f=l||h?115+u%3*20:62+u%4*20;n(d,238,d+(d-128)*.35,160,d+(d-128)*.55,f,6,u%2===0?"#2e8a38":"#4cc452"),i(d+(d-128)*.42,f+12,18,10,(d-128)*.01,"#3da846")}if(o||a)[74,128,182].forEach(u=>{e.fillStyle=o?"#f97316":"#f8fafc",e.beginPath(),e.moveTo(u-14,212),e.lineTo(u+14,212),e.lineTo(u,254),e.closePath(),e.fill()});else if(c)for(let u=0;u<12;u++){const d=54+u%4*48+u%2*10,f=152+Math.floor(u/4)*32;e.fillStyle="#e11d48",e.beginPath(),e.ellipse(d,f,9,12,0,0,Math.PI*2),e.fill()}else l||h?[82,174].forEach(u=>{e.fillStyle=l?"#ea580c":"#15803d",e.beginPath(),e.ellipse(u,216,36,26,0,0,Math.PI*2),e.fill(),e.strokeStyle=l?"#9a3412":"#052e16",e.lineWidth=4,e.beginPath(),e.ellipse(u,216,18,25,0,0,Math.PI*2),e.stroke()}):[76,128,180].forEach(u=>{e.fillStyle="#c49250",e.beginPath(),e.ellipse(u,228,22,15,.2,0,Math.PI*2),e.fill()})}const r=new ae(t);return r.colorSpace=$t,r}const Mi=Math.PI*2,oi=(s,t=.08,e=.62)=>new Lt({color:s,metalness:t,roughness:e});function Le(s,t,e,n,i,r){const o=new P(t,e);return o.position.set(n,i,r),o.castShadow=o.receiveShadow=!0,s.add(o),o}function ve(s,t,e,n,i,r,o,a){return Le(s,new te(e,n,i),t,r,o,a)}function kn(s,t,e,...n){return Le(s,new ln(n.map(([i,r])=>new $(i,r)),64),t,0,e,0)}let Sr;function yh(s,t,e=.45){if(!Sr){const i=document.createElement("canvas");i.width=i.height=96;const r=i.getContext("2d"),o=r.createRadialGradient(48,48,0,48,48,48);o.addColorStop(0,"#ffffff"),o.addColorStop(.42,"#ffffffba"),o.addColorStop(1,"#ffffff00"),r.fillStyle=o,r.fillRect(0,0,96,96),Sr=new ae(i),Sr.userData.shared=!0}const n=new P(new Me(s,t),new ie({map:Sr,color:2827329,transparent:!0,depthWrite:!1,opacity:e,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));return n.rotation.x=-Math.PI/2,n.position.y=.04,n}function j1(){const s=[],t=[],e=new Ct;function n(a,c,l,h,u,d,f=1){e.setHex(u).multiplyScalar(f);for(const[p,M]of[a,c,l,a,l,h])s.push(Math.sin(p)*M,d,Math.cos(p)*M),t.push(e.r,e.g,e.b)}const i=[7.4,10.5,17,24,33,42];for(let a=0;a<29;a++){const c=6.9+a*1.31,l=Math.ceil(c/5)*16;for(let h=0;h<l;h++){const u=Mi*(h+a%2*.5)/l,d=u+Mi/l-.016/c,f=a%3===0?11123658:a%3===1?14076861:15260874;n([u,c],[u,c+1.301],[d,c+1.301],[d,c],f,.007,.91+.085*Math.sin(a*17+h*4.71))}}for(const a of i){for(let c=0;c<144;c++){const l=c*Mi/144,h=(c+1)*Mi/144;for(const[u,d,f]of[[-.33,.66,3232627],[-.36,.083,16764787],[.28,.083,16764787]])n([l,a+u],[l,a+u+d],[h,a+u+d],[h,a+u],f,.014);c%3===0&&n([l-.024,a],[l,a+.24],[l+.024,a],[l,a-.24],16372354,.019)}if(!(a<10))for(let c=0;c<32;c++){const l=c*Mi/32,h=c%4===0?3.5:c%2===0?2.1:1.3;n([l-.041,a+.32],[l,a+h],[l+.041,a+.32],[l,a+.62],12618823,.018),n([l-.027,a+.5],[l,a+h*.86],[l+.027,a+.5],[l,a+.75],16768926,.021)}}const r=new be;r.setAttribute("position",new qt(s,3)),r.setAttribute("color",new qt(t,3)),r.computeVertexNormals();const o=new P(r,new Lt({vertexColors:!0,roughness:.64,side:ce}));return o.receiveShadow=!0,o}function $1(s,t,e){const n=oi(2640490),i=oi(1148562,.28,.32),r=new Lt({color:8646399,emissive:3578582,emissiveIntensity:.44,roughness:.13});kn(s,n,0,[7.34,0],[7.28,.19],[6.94,.26],[6.8,.88],[6.96,1.03],[6.36,1.1]),kn(s,t,0,[7.4,0],[7.4,.12],[7.3,.19],[7.05,.26],[7.05,.35],[6.84,.39]),kn(s,e,0,[7.09,.31],[7.1,.38],[6.82,.44]),kn(s,t,0,[6.86,.86],[7.1,.97],[7.1,1.08],[6.53,1.14]),kn(s,e,0,[7.14,.93],[7.13,1.01],[7.08,1.03]),kn(s,n,0,[2.22,1],[2.2,1.42],[1.25,1.85],[.87,3.7],[2.1,4.35]),kn(s,e,0,[2.33,1.33],[2.35,1.5],[1.1,2.04],[1.04,2.28]),kn(s,i,0,[1.35,3.56],[2.48,4.2],[2.69,4.47],[2.72,4.71]),kn(s,e,0,[2.65,4.58],[2.89,4.72],[2.89,4.84],[2.33,4.84]);const o=yh(19,19,.7);s.add(o);for(let M=0;M<48;M++){const x=M*Mi/48,g=Le(s,new oe(.28),M%2?e:i,Math.sin(x)*6.94,.65,Math.cos(x)*6.94);g.rotation.y=x,g.scale.set(1.34,.93,.46)}const a=[],c=9.81,l=1.52,h=4.81-1.09,u=(l+Math.sqrt(l*l+2*c*h))/c;for(let M=0;M<10;M++){const x=(M+.35)*Mi/10,g=(w,b=new R)=>{const E=w*u,S=2.67+2.86*w;return b.set(Math.cos(x)*S,4.81+l*E-.5*c*E*E,Math.sin(x)*S)};a.push(g);const v=new en(Array.from({length:12},(w,b)=>g(b/11)));Le(s,new qe(v,14,.062,5,!1),r,0,0,0);const m=g(1),_=Le(s,new jt(.35,.034,5,16),r,m.x,1.11,m.z);_.rotation.x=Math.PI/2;const T=Le(s,new Rt(.08,.14,2.18,6),e,1.2*Math.cos(x),2.84,1.2*Math.sin(x));T.rotation.z=Math.cos(x)*.21,T.rotation.x=-Math.sin(x)*.21}const d=new si(new oe(.055),new ie({color:14023935}),100);d.frustumCulled=!1,s.add(d);const f=new ue,p=new R;return M=>{a.forEach((x,g)=>{for(let v=0;v<10;v++){const m=(v*.1+M/u+g*.397)%1,_=x(m,p);_.x+=Math.sin(v*7+g)*.13,_.z+=Math.cos(v*4+g)*.14,f.makeScale(.67,.9+m*1.5,.67).setPosition(_),d.setMatrixAt(g*10+v,f)}}),d.instanceMatrix.needsUpdate=!0}}function J1(s){return new sn({uniforms:{time:s,tint:{value:new Ct},charge:{value:0}},vertexShader:`
      varying vec3 vN, vP;
      void main(){
        vN=normalize(normalMatrix*normal);
        vP=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 vN, vP;
      uniform float time, charge;
      uniform vec3 tint;
      void main(){
        vec3 n=normalize(vN);
        vec3 p=normalize(vP);
        float edge=pow(1.-abs(n.z),1.6);
        float wave=sin(p.y*9.+time*1.4+sin(p.z*5.+time)+p.x*3.);
        float cloud=smoothstep(-.55,1.,wave+cos(p.y*12.+p.z*3.-time));
        vec3 col=mix(vec3(.012,.052,.29),vec3(.01,.59,.91),.32+.42*cloud+n.y*.2);
        col+=vec3(.29,.98,1.)*(edge*1.7+.7*pow(max(0.,wave),14.));
        col+=vec3(1.,.96,.76)*1.7*pow(max(dot(n,normalize(vec3(-.36,.54,1.))),0.),52.);
        col+=vec3(.6,1.,1.)*pow(max(n.z,0.),24.);
        col=mix(col,col*tint+tint*1.45,charge);
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Kg(s,t,e){const n=new Rt(.01,1,1,4,3,!0,Math.PI/4),{position:i,uv:r}=n.attributes;for(let o=0;o<i.count;o++){const a=i.getY(o)+.5,c=Math.sign(i.getX(o)),l=Math.sign(i.getZ(o));i.setXYZ(o,c*s*(.56-.35*a),t*(a-.5-.1*Math.sin(a*Math.PI)),l*e*.56*(1-a)),r.setX(o,r.getX(o)*4)}return n.computeVertexNormals(),n}function Q1(s,t,e,n){const i=oi(n),r=oi(16773055),o=oi(15097395),a=Le(s,Kg(4.8,1.42,3.15),i,0,3.86,0);a.material.side=ce,ve(s,e,2.2,.13,.15,0,4.56,0),ve(s,t,5.32,.16,3.42,0,3.13,0);for(let c=-6;c<=6;c++){const l=Le(s,new Rt(.19,.19,.09,10),c%2?r:i,c*.4,3,1.7);l.rotation.x=Math.PI/2}for(const c of[-1,1]){ve(s,e,4.78,.1,.1,0,1.1,c*.87);for(const l of[-.7,.7]){const h=Le(s,new le(.21,8,6),r,c*2.3,2.74,l);h.scale.y=1.38,ve(s,e,.18,.12,.18,c*2.3,2.43,l)}for(let l=0;l<6;l++)Le(s,new le(.175,6,5),l%2?o:e,c*(.3+l%3*.37),1.31,Math.floor(l/3)*.35)}s.add(yh(7,5)),Je(s)}function t2(s,t,e,n,i){const r=oi(2184563,.42,.15);r.emissive.setHex(1391440);const o=oi(4618315),a=oi(15100288);for(const c of[4.6,9.2])for(const l of[-1,1]){ve(s,e,20.7,.38,.46,0,c-.14,l*8.1),ve(s,t,20.85,.11,.49,0,c+.08,l*8.12),ve(s,e,.48,.38,16.15,l*10.05,c-.14,0),ve(s,t,.49,.11,16.24,l*10.08,c+.08,0);for(const h of[-7.5,6.65]){const u=c-2.48,d=8.07*l;ve(s,e,2.45,2.64,.21,h,u,d),ve(s,r,2.17,2.33,.11,h,u,d+l*.11),ve(s,i,2.96,.19,.48,h,u-1.27,d),ve(s,n,3.22,.22,.8,h,u+1.4,d).rotation.x=l*.19;for(const f of[-1,1])ve(s,n,.58,2.37,.17,h+f*1.56,u,d),ve(s,t,.065,2.3,.08,h+f*.36,u,d+l*.19);ve(s,t,2.21,.065,.08,h,u+.43,d+l*.19),ve(s,e,2.2,.35,.61,h,u-1.17,d+l*.32);for(let f=-3;f<=3;f++)Le(s,new Fs(.234),o,h+f*.28,u-.92,d+l*.35),Le(s,new Fs(.124),a,h+f*.29,u-.77+Math.sin(f)*.07,d+l*.51)}}for(const c of[-3.6,.4])for(const l of[.22,3.97])Le(s,new Rt(.48,.52,.32,12),i,c,l,9.5),Le(s,new Rt(.44,.44,.11,12),t,c,l+.21,9.5);for(const c of[-9.2,9.2])for(const l of[-7.2,7.2])Le(s,new Rt(1.22,1.06,1.05,8),i,c,9.57,l),Le(s,new Rt(1.52,1.55,.15,8),t,c,10.02,l);ve(s,t,6.61,.16,3.8,-1.6,4.31,9.04),ve(s,n,6.68,.1,3.85,-1.6,4.23,9.04)}function Zg(s,t,e,n,i,r){const o=new Ye;o.moveTo(-1.45,0),o.lineTo(1.45,0),o.lineTo(1.45,3.4),o.absarc(0,3.4,1.45,0,Math.PI,!1),o.closePath();const a=new Hr(o,8),c=a.attributes.uv;for(let u=0;u<c.count;++u)c.setXY(u,c.getX(u)/2.9+.5,c.getY(u)/4.85);const l=new Lt({color:7837139,map:e,roughness:.26,emissive:16763512,emissiveMap:e,emissiveIntensity:.28});function h(u,d,f,p,M){const x=new bt;x.position.set(u,0,d),x.rotation.y=f,s.add(x);const g=p/M;for(const v of t)ve(x,i,p,.65,.54,0,v+.06,.19),ve(x,r,p,.14,.68,0,v+.37,.24);for(let v=0;v<=M;++v){const m=v*g-p/2;if(ve(x,n,.74,t[2]-t[0],.68,m,(t[2]+t[0])/2,.21),ve(x,r,1.02,.42,.96,m,t[2]-.48,.25),v===M)break;const _=m+g/2;for(const T of t.slice(0,2)){const w=T+1.24;Le(x,a,i,_,w-.1,.07).scale.set(1.22,1.1,1),Le(x,a,l,_,w,.13),ve(x,r,.1,4.78,.12,_,w+2.39,.2),ve(x,r,2.94,.1,.12,_,w+3.24,.2),ve(x,n,3.9,.34,.82,_,w-.17,.24)}}}for(const u of[-1,1]){h(u*41.5,24.8,0,37,6),h(u*41.5,-24.8,Math.PI,37,6),h(u*64.2,0,u*Math.PI/2,40,6);const d=ve(s,i,3.2,11.5,.22,u*18.5,12.3,25);ve(s,r,3.38,.28,.32,d.position.x,6.6,25),Le(s,new oe(1.35),r,d.position.x,13,25.15).scale.set(.86,2,.25)}ve(s,i,14,5.8,.32,0,15.5,24.95),ve(s,r,14.3,.24,.52,0,12.57,25.05);for(let u=-2;u<=2;u++)Le(s,new oe(1.12),r,u*2.45,15.5,25.15).scale.set(.88,2.15-Math.abs(u)*.57,.36)}let Ro=null,Po=null;function Sh(s){const{canvas:t,ctx:e}=Re(256,1),n=e.createLinearGradient(0,0,256,0);s.forEach(([r,o])=>n.addColorStop(r,o)),e.fillStyle=n,e.fillRect(0,0,256,1);const i=new ae(t);return i.minFilter=_n,i.magFilter=_n,i.generateMipmaps=!1,i}function jg(){return Ro||(Ro=Sh([[0,"#6a6d85"],[.36,"#767a96"],[.44,"#c7cad8"],[.74,"#eceef5"],[.82,"#ffffff"],[1,"#ffffff"]])),Ro}function $g(){return Po||(Po=Sh([[0,"#d89b8d"],[.34,"#e3ad9e"],[.44,"#f8dfd4"],[.84,"#fff7f2"],[1,"#ffffff"]])),Po}function mn({color:s=16777215,map:t=null,bumpMap:e=null,bumpScale:n=.04,isSkin:i=!1,isHair:r=!1,isMetal:o=!1,rimColor:a=16774097,rimStrength:c=.42,emissive:l=0,emissiveIntensity:h=0,side:u=Xn,transparent:d=!1,opacity:f=1}){if(o)return new Lt({color:s,map:t,bumpMap:e,bumpScale:n,roughness:.24,metalness:.88,emissive:l,emissiveIntensity:h,side:u,transparent:d,opacity:f});const p=new $f({color:s,map:t,bumpMap:e,bumpScale:n,gradientMap:i?$g():jg(),emissive:l,emissiveIntensity:h,side:u,transparent:d,opacity:f}),M=new Ct(a);return p.customProgramCacheKey=()=>"anime_toon_rim_v1",p.onBeforeCompile=x=>{x.uniforms.uAnimeRimColor={value:M},x.uniforms.uAnimeRimStrength={value:c},x.uniforms.uIsHair={value:r?1:0},x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uAnimeRimColor;
        uniform float uAnimeRimStrength;
        uniform float uIsHair;`).replace("#include <dithering_fragment>",`
        vec3 nView = normalize(normal);
        vec3 vDir = normalize(vViewPosition);
        float ndotv = clamp(dot(nView, vDir), 0.0, 1.0);
        float rim = smoothstep(0.58, 0.94, 1.0 - ndotv) * uAnimeRimStrength * 0.58;
        // Upward-biased directional Fresnel rim glow (Genshin anime highlight!)
        float upBias = smoothstep(-0.2, 0.7, nView.y);
        gl_FragColor.rgb += uAnimeRimColor * rim * (0.45 + 0.55 * upBias);
        if (uIsHair > 0.5) {
          // Silky horizontal "Angel-Ring" anime hair sheen highlight!
          vec3 halfV = normalize(vDir + normalize(vec3(0.25, 0.75, 0.55)));
          float band = pow(max(0.0, 1.0 - abs(dot(nView, halfV) - 0.86) * 9.5), 3.0);
          float specMask = smoothstep(0.15, 0.85, ndotv) * smoothstep(-0.1, 0.65, nView.y);
          gl_FragColor.rgb += vec3(1.0, 0.98, 0.94) * band * specMask * 0.36;
        }
        #include <dithering_fragment>`)},p}const Sl=new Map;function Xe(s,t=.0085,e=2497828){t=t<.006?.0035:.0055;const n=`${e}_${t.toFixed(4)}`;let i=Sl.get(n);i||(i=new ie({color:e,side:Ke}),i.customProgramCacheKey=()=>"anime_outline_v2",i.onBeforeCompile=o=>{o.uniforms.uOutlineThick={value:t},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uOutlineThick;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += normal * uOutlineThick;`)},Sl.set(n,i));const r=new P(s.geometry,i);return r.name="anime_outline",r.castShadow=!1,r.receiveShadow=!1,s.add(r),r}const Io=new Map;function Jg(s="#e4e8f0"){if(Io.has(s))return Io.get(s);const{canvas:t,ctx:e}=Re(256,512),n=new Ct(s),i=n.clone().multiplyScalar(.76),r=n.clone().lerp(new Ct(16777215),.28),o=e.createLinearGradient(0,0,0,512);o.addColorStop(0,"#"+i.getHexString()),o.addColorStop(.28,"#"+n.getHexString()),o.addColorStop(.52,"#"+r.getHexString()),o.addColorStop(.78,"#"+n.getHexString()),o.addColorStop(1,"#"+i.getHexString()),e.fillStyle=o,e.fillRect(0,0,256,512);for(let l=0;l<256;l+=3){const h=Math.sin(l*.42)*.5+.5;e.fillStyle=h>.55?"rgba(255,255,255,0.14)":"rgba(20,16,32,0.10)",e.fillRect(l,0,1.8,512)}const a=e.createLinearGradient(0,165,0,245);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,0.34)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.fillRect(0,165,256,80);const c=new ae(t);return c.colorSpace=$t,c.wrapS=c.wrapT=Ne,Io.set(s,c),c}const Lo=new Map;function wl(s,t=15251784,e=1973030,n="geometric"){const i=`${s}_${t}_${e}_${n}`;if(Lo.has(i))return Lo.get(i);const{canvas:r,ctx:o}=Re(512,512),a=new Ct(s),c=a.clone().multiplyScalar(.68),l=new Ct(t),h=new Ct(e),u=o.createLinearGradient(0,0,0,512);u.addColorStop(0,"#"+a.getHexString()),u.addColorStop(.65,"#"+a.clone().multiplyScalar(.88).getHexString()),u.addColorStop(1,"#"+c.getHexString()),o.fillStyle=u,o.fillRect(0,0,512,512),o.strokeStyle="rgba(255,255,255,0.06)",o.lineWidth=1;for(let f=0;f<512;f+=8)o.beginPath(),o.moveTo(0,f),o.lineTo(512,f),o.stroke(),o.beginPath(),o.moveTo(f,0),o.lineTo(f,512),o.stroke();if(o.strokeStyle="rgba(255, 245, 205, 0.30)",o.lineWidth=2.6,n==="botanical")for(let f=40;f<420;f+=72){o.beginPath();for(let p=0;p<=512;p+=16){const M=f+Math.sin(p*.04)*16;p===0?o.moveTo(p,M):o.lineTo(p,M)}o.stroke();for(let p=32;p<512;p+=64)o.beginPath(),o.ellipse(p,f-10,12,5,-.5,0,Math.PI*2),o.stroke(),o.beginPath(),o.ellipse(p+18,f+10,12,5,.5,0,Math.PI*2),o.stroke()}else if(n==="wave")for(let f=32;f<430;f+=44){const p=Math.floor(f/44)%2*32;for(let M=-32;M<544;M+=64)[30,20,10].forEach(x=>{o.beginPath(),o.arc(M+p,f,x,Math.PI,Math.PI*2),o.stroke()})}else if(n==="flame")for(let f=80;f<430;f+=84)for(let p=32;p<512;p+=64)o.beginPath(),o.moveTo(p,f+24),o.quadraticCurveTo(p-22,f,p,f-30),o.quadraticCurveTo(p+22,f,p,f+24),o.stroke();else if(n==="tribal")for(let f=36;f<420;f+=56){o.beginPath();for(let p=0;p<=512;p+=32)o.lineTo(p,f+(p/32%2===0?-14:14));o.stroke(),o.fillStyle="#"+l.getHexString();for(let p=32;p<512;p+=64)o.fillRect(p-5,f-5,10,10)}else if(n==="royal")for(let f=64;f<420;f+=96)for(let p=64;p<512;p+=96){o.beginPath(),o.arc(p,f,22,0,Math.PI*2),o.stroke();for(let M=0;M<8;M++){const x=M/8*Math.PI*2;o.beginPath(),o.moveTo(p+Math.cos(x)*14,f+Math.sin(x)*14),o.lineTo(p+Math.cos(x)*32,f+Math.sin(x)*32),o.stroke()}}else for(let f=32;f<440;f+=64)for(let p=32;p<512;p+=64)o.beginPath(),o.moveTo(p,f-22),o.lineTo(p+22,f),o.lineTo(p,f+22),o.lineTo(p-22,f),o.closePath(),o.stroke(),o.beginPath(),o.arc(p,f,5,0,Math.PI*2),o.stroke();o.fillStyle="#"+h.getHexString(),o.fillRect(0,444,512,68),o.fillStyle="#"+l.getHexString(),o.fillRect(0,434,512,12),o.fillRect(0,496,512,10),o.fillRect(0,12,512,8),o.strokeStyle="#"+l.getHexString(),o.lineWidth=3;for(let f=16;f<512;f+=32)o.beginPath(),o.arc(f,470,12,0,Math.PI*2),o.stroke();const d=new ae(r);return d.colorSpace=$t,d.wrapS=d.wrapT=Ne,Lo.set(i,d),d}const No=new Map;function Qg(s=2893860,t=16106818){const e=`${s}_${t}`;if(No.has(e))return No.get(e);const{canvas:n,ctx:i}=Re(256,512),r=new Ct(s),o=new Ct(t),a=i.createLinearGradient(0,0,256,0);a.addColorStop(0,"#"+r.clone().multiplyScalar(.65).getHexString()),a.addColorStop(.5,"#"+r.clone().lerp(new Ct(16777215),.18).getHexString()),a.addColorStop(1,"#"+r.clone().multiplyScalar(.65).getHexString()),i.fillStyle=a,i.fillRect(0,0,256,512),i.strokeStyle="rgba(255,255,255,0.12)",i.lineWidth=2;for(let l=0;l<512;l+=10){i.beginPath();for(let h=0;h<=256;h+=16){const u=l+Math.sin(h*.06+l*.04)*7;h===0?i.moveTo(h,u):i.lineTo(h,u)}i.stroke()}i.strokeStyle="#"+o.getHexString(),i.shadowColor="#"+o.getHexString(),i.shadowBlur=10,i.lineWidth=3.5,i.beginPath(),i.moveTo(128,24),i.lineTo(128,488),i.stroke();for(let l=64;l<460;l+=56)i.beginPath(),i.moveTo(128,l-16),i.lineTo(148,l),i.lineTo(128,l+16),i.lineTo(108,l),i.closePath(),i.stroke();const c=new ae(n);return c.colorSpace=$t,c.wrapS=c.wrapT=Ne,No.set(e,c),c}const Qi=new Map;function t1(s="#8c5e35",t="#59381d"){const e=`wood_${s}_${t}`;if(Qi.has(e))return Qi.get(e);const{canvas:n,ctx:i}=Re(512,512);i.fillStyle=s,i.fillRect(0,0,512,512);const r=64;for(let a=0;a<8;a++){const c=a*r;i.fillStyle=a%2===0?"rgba(255,240,210,0.06)":"rgba(20,10,0,0.07)",i.fillRect(0,c,512,r);for(let h=0;h<16;h++){i.strokeStyle=h%2===0?"rgba(60,32,12,0.16)":"rgba(255,220,175,0.08)",i.lineWidth=1.4,i.beginPath();const u=c+4+h/16*(r-8);i.moveTo(0,u),i.bezierCurveTo(160,u+Math.sin(h+a)*3,350,u-Math.cos(h)*3,512,u),i.stroke()}i.fillStyle=t,i.fillRect(0,c,512,3);const l=a*173%420+40;i.fillRect(l,c,3,r)}const o=new ae(n);return o.colorSpace=$t,o.wrapS=o.wrapT=Ne,Qi.set(e,o),o}function e1(s="#ede5d5",t="#c5b89e",e="#d4a644"){const n=`tile_${s}_${t}_${e}`;if(Qi.has(n))return Qi.get(n);const{canvas:i,ctx:r}=Re(512,512);r.fillStyle=s,r.fillRect(0,0,512,512);for(let a=0;a<512;a+=128)for(let c=0;c<512;c+=128)r.strokeStyle=t,r.lineWidth=4,r.strokeRect(c+2,a+2,124,124),r.fillStyle=e,r.beginPath(),r.moveTo(c+64,a+54),r.lineTo(c+74,a+64),r.lineTo(c+64,a+74),r.lineTo(c+54,a+64),r.closePath(),r.fill();const o=new ae(i);return o.colorSpace=$t,o.wrapS=o.wrapT=Ne,Qi.set(n,o),o}function bl(s,t="",e="#f5c542"){const{canvas:n,ctx:i}=Re(512,144);i.fillStyle="#121728",i.fillRect(0,0,512,144),i.strokeStyle=e,i.lineWidth=8,i.strokeRect(8,8,496,128),i.strokeStyle="rgba(255,255,255,0.28)",i.lineWidth=2,i.strokeRect(16,16,480,112),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff8e2",i.font='bold 28px "Segoe UI", system-ui, sans-serif',i.fillText(s,256,t?56:72,460),t&&(i.fillStyle=e,i.font='bold 20px "Segoe UI", system-ui, sans-serif',i.fillText(t,256,102,460));const r=new ae(n);return r.colorSpace=$t,r}class e2{constructor(){this.reset()}reset(){this.solidBoxes=[],this.solidCylinders=[],this.walkSurfaces=[],this.basementCuts=[],this.roomZones=[]}addBox(t,e,n,i,r,o,a={}){this.solidBoxes.push({minX:Math.min(t,e),maxX:Math.max(t,e),minY:Math.min(n,i),maxY:Math.max(n,i),minZ:Math.min(r,o),maxZ:Math.max(r,o),blockCam:a.blockCam!==!1,tag:a.tag||"",dynamicState:a.dynamicState||null})}addBoxCenter(t,e,n,i,r,o,a={}){this.addBox(t-i/2,t+i/2,e-r/2,e+r/2,n-o/2,n+o/2,a)}addCylinder(t,e,n,i=-20,r=80){this.solidCylinders.push({x:t,z:e,r:n,minY:i,maxY:r})}addFloor(t,e,n,i,r,o=.42){const a=Math.min(t,e),c=Math.max(t,e),l=Math.min(n,i),h=Math.max(n,i);this.walkSurfaces.push({minX:a,maxX:c,minZ:l,maxZ:h,minY:r-o,maxY:r,thickness:o,getY:()=>r})}addRamp(t,e,n,i,r,o,a,c,l){const h=Math.min(t,e),u=Math.max(t,e),d=Math.min(n,i),f=Math.max(n,i),p=a-o||1;this.walkSurfaces.push({minX:h,maxX:u,minZ:d,maxZ:f,minY:Math.min(c,l)-.5,maxY:Math.max(c,l),thickness:.45,isStair:!0,getY:(M,x)=>{const v=Math.max(0,Math.min(1,((r==="x"?M:x)-o)/p));return c+(l-c)*v}})}addBasementCut(t,e,n,i,r=-6.5){this.basementCuts.push({minX:Math.min(t,e),maxX:Math.max(t,e),minZ:Math.min(n,i),maxZ:Math.max(n,i),minY:r})}addRoomZone({minX:t,maxX:e,minY:n,maxY:i,minZ:r,maxZ:o,building:a,floor:c,room:l,roomNumber:h=null}){this.roomZones.push({minX:Math.min(t,e),maxX:Math.max(t,e),minY:Math.min(n,i),maxY:Math.max(n,i),minZ:Math.min(r,o),maxZ:Math.max(r,o),building:a,floor:c,room:l,roomNumber:h})}mergeLocal(t,e=0,n=0,i=0){if(t){if(t.solidBoxes)for(const r of t.solidBoxes)this.addBox(r.minX+e,r.maxX+e,r.minY+n,r.maxY+n,r.minZ+i,r.maxZ+i,r);if(t.solidCylinders)for(const r of t.solidCylinders)this.addCylinder(r.x+e,r.z+i,r.r,r.minY+n,r.maxY+n);if(t.walkSurfaces)for(const r of t.walkSurfaces)if(r.type==="ramp"){const o=r.axis==="x"?r.axisStart+e:r.axisStart+i,a=r.axis==="x"?r.axisEnd+e:r.axisEnd+i;this.addRamp(r.minX+e,r.maxX+e,r.minZ+i,r.maxZ+i,r.axis,o,a,r.yStart+n,r.yEnd+n)}else this.addFloor(r.minX+e,r.maxX+e,r.minZ+i,r.maxZ+i,r.topY+n,r.thickness??.42);if(t.basementCuts)for(const r of t.basementCuts)this.addBasementCut(r.minX+e,r.maxX+e,r.minZ+i,r.maxZ+i,r.minY+n);if(t.roomZones)for(const r of t.roomZones)this.addRoomZone({minX:r.minX+e,maxX:r.maxX+e,minY:r.minY+n,maxY:r.maxY+n,minZ:r.minZ+i,maxZ:r.maxZ+i,building:r.building,floor:r.floor,room:r.room,roomNumber:r.roomNumber})}}getSupportHeight(t,e,n,i,r=.72){let o=!1,a=-999;for(let h=0;h<this.basementCuts.length;h++){const u=this.basementCuts[h];t>=u.minX&&t<=u.maxX&&e>=u.minZ&&e<=u.maxZ&&(o=!0,a=Math.max(a,u.minY))}let c=o&&n<i-.15?a:i;o&&n<=i+.35&&(c=a);const l=n+r;for(let h=0;h<this.walkSurfaces.length;h++){const u=this.walkSurfaces[h];if(t>=u.minX&&t<=u.maxX&&e>=u.minZ&&e<=u.maxZ){const d=u.getY(t,e);d<=l&&d>c&&(c=d)}}return c}getCeilingHeight(t,e,n){let i=1/0;for(let r=0;r<this.walkSurfaces.length;r++){const o=this.walkSurfaces[r];if(!o.isStair&&t>=o.minX&&t<=o.maxX&&e>=o.minZ&&e<=o.maxZ){const a=o.maxY-(o.thickness||.42);a>n+.8&&a<i&&(i=a)}}for(let r=0;r<this.solidBoxes.length;r++){const o=this.solidBoxes[r];o.dynamicState&&!o.dynamicState.enabled||t>=o.minX&&t<=o.maxX&&e>=o.minZ&&e<=o.maxZ&&o.minY>n+.8&&o.minY<i&&(i=o.minY)}return i}collidesHorizontal(t,e,n,i=.42,r=2.24,o=.56){const a=n+o,c=n+r;for(let l=0;l<this.solidBoxes.length;l++){const h=this.solidBoxes[l];if(h.dynamicState&&!h.dynamicState.enabled||c<=h.minY||a>=h.maxY)continue;const u=Math.max(h.minX,Math.min(t,h.maxX)),d=Math.max(h.minZ,Math.min(e,h.maxZ)),f=t-u,p=e-d;if(f*f+p*p<i*i)return!0}for(let l=0;l<this.solidCylinders.length;l++){const h=this.solidCylinders[l];if(c<=h.minY||a>=h.maxY)continue;const u=t-h.x,d=e-h.z,f=h.r+i;if(u*u+d*d<f*f)return!0}return!1}sweepFraction(t,e,n,i=null){const r=Math.max(1,Math.ceil(Math.hypot(e,n)/.25));for(let o=1;o<=r;o++){const a=t.x+e*o/r,c=t.z+n*o/r;if(i!=null&&i(a,c,t.y)||this.collidesHorizontal(a,c,t.y))return(o-1)/r}return 1}flyAndCollide(t,e,n,i,r,o=null){const a=Math.max(1,Math.ceil(Math.hypot(e,n,i)/.25));let c=!1;for(let l=0;l<a;l++){const h=t.x+e/a,u=t.z+i/a;!(o!=null&&o(h,u,t.y))&&!this.collidesHorizontal(h,u,t.y,.42,2.24,0)&&(t.x=h,t.z=u);const d=this.getSupportHeight(t.x,t.z,t.y,r(t.x,t.z),.3),f=this.getCeilingHeight(t.x,t.z,t.y),p=Math.min(190,f-2.24,t.y+n/a);if(n<0&&p<=d+.08){t.y=d,c=!0;break}const M=Math.max(d+.05,p);this.collidesHorizontal(t.x,t.z,M,.42,2.24,0)||(t.y=M)}return c}moveAndCollide({pos:t,velY:e,isGrounded:n,dx:i,dz:r,dt:o,getBaseTerrainY:a,extraBlockCheck:c=null,radius:l=.42,height:h=2.24}){const d=Math.hypot(i,r),f=Math.max(1,Math.ceil(d/.32)),p=i/f,M=r/f;let x=n;for(let T=0;T<f;T++){if(Math.abs(p)>1e-6){const w=t.x+p;c&&c(w,t.z,t.y)||this.collidesHorizontal(w,t.z,t.y,l,h)||(t.x=w)}if(Math.abs(M)>1e-6){const w=t.z+M;c&&c(t.x,w,t.y)||this.collidesHorizontal(t.x,w,t.y,l,h)||(t.z=w)}if(x&&f>1){const w=this.getSupportHeight(t.x,t.z,t.y,a(t.x,t.z)),b=w-t.y;b<-.36?x=!1:b<=.72&&(t.y=w)}}const g=a(t.x,t.z),v=this.getSupportHeight(t.x,t.z,t.y,g,.72),m=this.getCeilingHeight(t.x,t.z,t.y);let _=e;if(x&&t.y>v+.36&&(x=!1,_=Math.min(_,-.5)),!x)_-=26*o,_=Math.max(-42,_),t.y+=_*o,_>0&&t.y+h>m&&(t.y=Math.max(v,m-h),_=-.6),t.y<=v&&(t.y=v,_=0,x=!0);else{const T=v-t.y;Math.abs(T)<.04?t.y=v:t.y+=T*Math.min(1,o*18),_=0}return{velY:_,isGrounded:x,supportY:v}}getRoomAt(t,e,n){const i=e+.9;for(let r=0;r<this.roomZones.length;r++){const o=this.roomZones[r];if(t>=o.minX&&t<=o.maxX&&i>=o.minY&&i<=o.maxY&&n>=o.minZ&&n<=o.maxZ)return o}return null}clampCameraPosition(t,e){const n=e.clone(),i=this.getCeilingHeight(t.x,t.z,t.y-1.5);if(Number.isFinite(i)){const h=i-.52;n.y>h&&(n.y=Math.max(t.y-.35,h))}const r=new R().subVectors(n,t),o=r.length();if(o<.2)return n;const a=Math.max(16,Math.ceil(o/.4)),c=new R;let l=1;for(let h=1;h<=a;h++){const u=h/a;c.copy(t).addScaledVector(r,u);let d=!1;for(let f=0;f<this.solidBoxes.length;f++){const p=this.solidBoxes[f];if(p.blockCam&&!(p.dynamicState&&!p.dynamicState.enabled)&&c.x>=p.minX-.28&&c.x<=p.maxX+.28&&c.y>=p.minY-.22&&c.y<=p.maxY+.22&&c.z>=p.minZ-.28&&c.z<=p.maxZ+.28){d=!0;break}}if(!d){for(const f of this.solidCylinders)if(!(c.y<f.minY||c.y>f.maxY)&&(c.x-f.x)**2+(c.z-f.z)**2<(f.r+.14)**2){d=!0;break}}if(!d&&Number.isFinite(i))for(let f=0;f<this.walkSurfaces.length;f++){const p=this.walkSurfaces[f];if(!p.isStair&&c.x>=p.minX&&c.x<=p.maxX&&c.z>=p.minZ&&c.z<=p.maxZ&&c.y>=p.minY-.15&&c.y<=p.maxY+.15){d=!0;break}}if(d){l=Math.max(0,(h-1.2)/a);break}}return t.clone().addScaledVector(r,l)}}function n1(){const s={solidBoxes:[],solidCylinders:[],walkSurfaces:[],basementCuts:[],roomZones:[]};return{data:s,addBox(t,e,n,i,r,o,a={}){s.solidBoxes.push({minX:Math.min(t,e),maxX:Math.max(t,e),minY:Math.min(n,i),maxY:Math.max(n,i),minZ:Math.min(r,o),maxZ:Math.max(r,o),blockCam:a.blockCam!==!1,tag:a.tag||"",dynamicState:a.dynamicState||null})},addBoxCenter(t,e,n,i,r,o,a={}){this.addBox(t-i/2,t+i/2,e-r/2,e+r/2,n-o/2,n+o/2,a)},addCylinder(t,e,n,i=-20,r=80){s.solidCylinders.push({x:t,z:e,r:n,minY:i,maxY:r})},addFloor(t,e,n,i,r,o=.42){s.walkSurfaces.push({type:"floor",minX:Math.min(t,e),maxX:Math.max(t,e),minZ:Math.min(n,i),maxZ:Math.max(n,i),topY:r,thickness:o})},addRamp(t,e,n,i,r,o,a,c,l){s.walkSurfaces.push({type:"ramp",minX:Math.min(t,e),maxX:Math.max(t,e),minZ:Math.min(n,i),maxZ:Math.max(n,i),axis:r,axisStart:o,axisEnd:a,yStart:c,yEnd:l})},addBasementCut(t,e,n,i,r=-6.5){s.basementCuts.push({minX:Math.min(t,e),maxX:Math.max(t,e),minZ:Math.min(n,i),maxZ:Math.max(n,i),minY:r})},addRoomZone(t){s.roomZones.push(t)}}}function n2(){const s=new bt,t=[],e=[],n=[],i=n1(),r=Vg(),o=Gg(),a=Wg(),c=e1("#efe8da","#c9bca2","#e0b341");c.repeat.set(16,8);const l=t1("#8a5a32","#523218");l.repeat.set(12,8);const h=$a("#ffffff","#ffe082","rgba(245,197,66,0)"),u=new Lt({color:15393749,roughness:.42,metalness:.06}),d=new Lt({color:16051938,roughness:.62,metalness:.04}),f=new Lt({color:14208182,roughness:.52,metalness:.05}),p=new Lt({map:c,roughness:.36,metalness:.08}),M=new Lt({map:l,roughness:.56,metalness:.05}),x=new Lt({map:r.map,bumpMap:r.bumpMap,bumpScale:.16,color:15656662,roughness:.42,metalness:.08}),g=new Lt({color:14141103,roughness:.52,metalness:.08}),v=new Lt({color:1919866,roughness:.34,metalness:.42}),m=new Lt({color:15054141,roughness:.22,metalness:.92}),_=new Lt({color:16771235,emissive:14261030,emissiveIntensity:.85,roughness:.2,metalness:.5}),T=new Lt({color:9311782,roughness:.82,metalness:.05}),w=new Lt({color:6043165,roughness:.68}),b=new Lt({color:10053949,roughness:.65}),E=new Lt({color:2513295,roughness:.6}),S=new Lt({color:12735608,roughness:.6}),y=new Lt({color:2062933,roughness:.6}),C=new In({color:8246268,emissive:959977,emissiveIntensity:.6,roughness:.1,clearcoat:1,transparent:!0,opacity:.82}),z=new In({color:14742270,roughness:.06,metalness:.05,transparent:!0,opacity:.34,clearcoat:1}),F=(B,k,V,Y,Q,D,rt=d,I=!0)=>{const O=Math.abs(k-B),G=Math.abs(Y-V),nt=Math.abs(D-Q);if(O<.02||G<.02||nt<.02)return;const _t=(B+k)/2,Bt=(V+Y)/2,kt=(Q+D)/2,Ht=new P(new te(O,G,nt),rt);Ht.position.set(_t,Bt,kt),Ht.receiveShadow=!0,s.add(Ht),i.addBox(B,k,V,Y,Q,D,{blockCam:I})},H=(B,k,V,Y,Q,D=4.6,rt=4.6,I=d,O=.65)=>{const G=(B+k)/2,nt=G-D/2,_t=G+D/2,Bt=V-O/2,kt=V+O/2;nt>B+.1&&F(B,nt,Y,Q,Bt,kt,I),k>_t+.1&&F(_t,k,Y,Q,Bt,kt,I),Q>Y+rt+.1&&F(nt,_t,Y+rt,Q,Bt,kt,I);const Ht=new P(new te(D+.5,.28,O+.22),m);Ht.position.set(G,Y+rt,V),[-1,1].forEach(he=>{const we=new P(new te(.24,rt,O+.18),m);we.position.set(G+he*(D/2+.12),Y+rt/2,V),s.add(we)}),s.add(Ht)},j=(B,k,V,Y=16770204)=>{const Q=new bt;Q.position.set(B,k-1.05,V);const D=new P(new Rt(.06,.06,1.1,8),m);D.position.y=.55;const rt=new P(new jt(1.15,.07,8,22),m);rt.rotation.x=Math.PI/2;const I=new P(new oe(.32,1),new ie({color:Y}));I.position.y=-.1,Q.add(D,rt,I);for(let O=0;O<6;O++){const G=O/6*Math.PI*2,nt=new P(new le(.11,8,8),new ie({color:Y}));nt.position.set(Math.cos(G)*1.15,.16,Math.sin(G)*1.15),Q.add(nt)}s.add(Q)},J=(B,k,V,Y,Q,D)=>{const rt=bl(Q,D,"#f5c542"),I=new P(new Me(3.8,1.05),new ie({map:rt,side:ce}));I.position.set(B,k,V+(Y?.48:-.48)),Y||(I.rotation.y=Math.PI),s.add(I)},it=(B,k,V,Y,Q,D,rt,I=!0)=>{const O=new P(new te(Y,Q,D),rt);return O.position.set(B,k+Q/2,V),O.receiveShadow=!0,s.add(O),I&&i.addBoxCenter(B,k+Q/2,V,Y,Q,D,{blockCam:!1}),O},Z=54;[-11.5,11.5].forEach(B=>{const k=new P(new te(7.2,16.5,7.2),u);k.position.set(B,8.25,Z),k.castShadow=!0,k.receiveShadow=!0;const V=new P(new te(7.8,.65,7.8),m);V.position.set(B,16.6,Z);const Y=new P(new He(5.2,7.5,4),v);Y.rotation.y=Math.PI/4,Y.position.set(B,20.6,Z);const Q=new P(new He(.45,3.2,8),m);Q.position.set(B,25.8,Z),s.add(k,V,Y,Q),i.addBoxCenter(B,8.25,Z,7.2,16.5,7.2);const D=new P(new te(2.6,2,3.2),f);D.position.set(B*.72,1,Z+5.2);const rt=new P(new te(1.4,1.4,2.2),m);rt.position.set(B*.72,2.7,Z+5.2);const I=new P(new le(.75,14,12),m);I.position.set(B*.72,3.65,Z+6),s.add(D,rt,I),i.addBoxCenter(B*.72,2,Z+5.2,2.6,4.2,3.2);const O=new P(new te(4.4,7.6,.35),m);O.position.set(B-Math.sign(B)*4.4,3.8,Z-2.2),O.rotation.y=Math.sign(B)*1.15,s.add(O)});const xt=new P(new te(16.5,3.8,6.2),u);xt.position.set(0,12.8,Z),xt.castShadow=!0;const St=new P(new jt(6.8,.55,10,32,Math.PI),m);St.position.set(0,5.2,Z+2.8);const At=new P(new jt(2.4,.28,10,32),_);At.position.set(0,16.5,Z+2.5);const Wt=new P(new Me(11,2.4),new ie({map:bl("HOÀNG CUNG QUANG MINH","Cổng Chính Điện • 20 Phòng Hoàng Gia","#f5c542"),side:ce}));Wt.position.set(0,12.8,Z+3.22),s.add(xt,St,At,Wt),[-1,1].forEach(B=>{F(B*15,B*56,0,5.5,Z-.8,Z+.8,u),F(B*55.2,B*56.8,0,5.5,24,Z,u)});const Jt=new P(new Me(6.4,24),new Lt({map:o,roughness:.85}));Jt.rotation.x=-Math.PI/2,Jt.position.set(0,.04,46),Jt.receiveShadow=!0,s.add(Jt);const X=3.6,ot=11.4,ht=18.8;Zg(s,[X,ot,ht],a,u,v,m);const mt=new P(new te(128,X,50),u);mt.position.set(0,X/2,0),mt.receiveShadow=!0,s.add(mt);const Ot=new P(new Me(127.4,49.4),p);Ot.rotation.x=-Math.PI/2,Ot.position.set(0,X+.02,0),Ot.receiveShadow=!0,s.add(Ot);const Qt=new P(new te(129.2,.45,51.2),m);Qt.position.set(0,X-.24,0),s.add(Qt),i.addBox(-64,64,0,X-.25,-25,25,{blockCam:!1}),i.addFloor(-64,64,-25,25,X,.45);const Dt=12;for(let B=0;B<Dt;B++){const k=16+(Dt-1-B)*.36,V=new P(new te(k,.32,1.05),u);V.position.set(0,.16+B*(X/Dt),35.6-B*(10.6/Dt)),V.receiveShadow=!0,s.add(V)}i.addRamp(-8.2,8.2,24.8,36.2,"z",36,25,0,X);const re=new P(new Me(6,12.2),new Lt({map:o,roughness:.85}));re.rotation.x=-Math.PI/2+.31,re.position.set(0,X*.52,30.5),s.add(re),[-1,1].forEach(B=>{F(B*8.4,B*9.5,0,X+1.1,25,36,u,!1);const k=new P(new te(9,3.4,1.4),f);k.position.set(B*14.2,1.7,25.6);const V=new P(new Me(8.2,3.3),C);V.position.set(B*14.2,1.7,26.4);const Y=new P(new te(9.6,.6,5.2),u);Y.position.set(B*14.2,.3,28.8);const Q=new P(new Me(8.8,4.4),C);Q.rotation.x=-Math.PI/2,Q.position.set(B*14.2,.62,28.8),s.add(k,V,Y,Q),[36.2,25.2].forEach((D,rt)=>{const I=rt===0?1.2:X+1,O=new P(new Rt(.55,.78,2.2,10),f);O.position.set(B*9.1,I,D);const G=new P(new Rt(.95,.48,.55,12),m);G.position.set(B*9.1,I+1.35,D);const nt=new P(new oe(.5,1),_);nt.scale.set(.85,1.55,.85),nt.position.set(B*9.1,I+2,D),s.add(O,G,nt),e.push(nt)})}),i.addRoomZone({minX:-16,maxX:16,minY:X,maxY:ht,minZ:-24,maxZ:24,building:"Hoàng Cung Quang Minh",floor:"Chánh Điện",room:"Chánh Điện Ngai Vàng (Điện Quang Minh)"});const ft=new P(new Me(6.2,38),new Lt({map:o,roughness:.84}));ft.rotation.x=-Math.PI/2,ft.position.set(0,X+.05,5),s.add(ft),[-12.5,-8.5,8.5,12.5].forEach(B=>{const k=new P(new Rt(.75,.9,15.6,16),x);k.position.set(B,X+7.8,24.4),k.castShadow=!0;const V=new P(new Rt(1.3,.8,1,12),m);V.position.set(B,X+15.8,24.4),s.add(k,V),i.addCylinder(B,24.4,.95,X,X+16)});const ut=new Ye;ut.moveTo(-16.5,0),ut.lineTo(16.5,0),ut.lineTo(0,6.8),ut.closePath();const U=new P(new nn(ut,{depth:3.6,bevelEnabled:!0,bevelThickness:.25,bevelSize:.25}),u);U.position.set(0,ht+.8,22.8);const Nt=new P(new jt(2.1,.24,10,32),_);Nt.position.set(0,ht+3.6,26.8),s.add(U,Nt),F(-16.5,16.5,X,ht,-25,-23.8,u),[-11,-5.5,0,5.5,11].forEach(B=>{const k=new P(new Me(4.4,12.2),new Lt({map:a,emissiveMap:a,emissive:new Ct(16770208),emissiveIntensity:.55,roughness:.2,side:ce}));k.position.set(B,X+7.6,-23.6),s.add(k)}),[-12.2,12.2].forEach(B=>{[-16,-8,8,16].forEach(k=>{const V=new P(new Rt(.62,.74,15,14),x);V.position.set(B,X+7.5,k),s.add(V),i.addCylinder(B,k,.82,X,ht)})}),F(-24,-7.2,X,ht,23.6,24.8,u),F(7.2,24,X,ht,23.6,24.8,u),F(-7.2,7.2,X+8.5,ht,23.6,24.8,u);const lt=new bt;lt.position.set(0,X,-15.5);for(let B=0;B<3;B++){const k=new P(new Rt(5.5-B*.85,5.9-B*.85,.36,8),B===2?m:u);k.position.y=.18+B*.36,lt.add(k)}const Pt=new P(new te(3,1.15,2.3),m);Pt.position.set(0,1.65,0);const gt=new P(new te(2.4,.45,1.85),T);gt.position.set(0,2.3,.08);const zt=new P(new te(2.9,5.6,.5),m);zt.position.set(0,4.75,-.92);const Mt=new P(new te(2.15,4.6,.54),T);Mt.position.set(0,4.75,-.9);const N=new P(new He(1.15,2.2,4),m);N.rotation.y=Math.PI/4,N.position.set(0,8.4,-.92),lt.add(Pt,gt,zt,Mt,N),[-1,1].forEach(B=>{for(let k=0;k<3;k++){const V=new P(new He(.5-k*.06,4.8-k*.72,4),m);V.scale.set(.35,1,1.25),V.position.set(B*(1.9+k*.7),6.5-k*.85,-1.22),V.rotation.z=-B*(.72+k*.28),lt.add(V)}});const A=new P(new jt(3.5,.15,12,48),_);A.position.set(0,6,-1.5),lt.add(A),t.push(A);const K=new ze(new Oe({map:h,transparent:!0,blending:pe,opacity:.24,depthWrite:!1}));K.scale.set(6.8,6.8,1),K.position.set(0,6,-1.55),lt.add(K),s.add(lt),i.addBoxCenter(0,X+2.5,-15.5,4.2,5,3.6,{blockCam:!1}),[-1,1].forEach(B=>{const k=B*20.5,V=22;for(let rt=0;rt<V;rt++){const I=rt/V,O=new P(new te(5.8,.36,.88),u);O.position.set(k,X+.18+I*(ot-X),9.6-I*15.4),O.receiveShadow=!0,s.add(O)}const Y=new P(new Me(3.4,17.6),new Lt({map:o,roughness:.85}));Y.rotation.x=-Math.PI/2+Math.atan2(ot-X,16),Y.position.set(k,(X+ot)/2+.22,2),s.add(Y),i.addRamp(k-3,k+3,-6.2,10.2,"z",10,-6,X,ot);const Q=new P(new te(8.2,.45,18),p);Q.position.set(B*20,ot-.22,-14.8),s.add(Q),i.addFloor(Math.min(B*16,B*24.2),Math.max(B*16,B*24.2),-23.8,-5.8,ot,.45);const D=new P(new te(3.6,.45,31),p);D.position.set(B*15.8,ot-.22,7.5),s.add(D),i.addFloor(Math.min(B*14,B*17.6),Math.max(B*14,B*17.6),-8,23.2,ot,.45),F(B*14,B*14.35,ot,ot+1.15,-8,16.5,m,!1),F(Math.min(B*16,B*24),Math.max(B*16,B*24),X,ht,-24.8,-23.8,u)});const ct=new P(new te(33,.48,7.2),p);ct.position.set(0,ot-.24,19.8),s.add(ct),i.addFloor(-16.5,16.5,16.2,23.6,ot,.48),F(-14.2,14.2,ot,ot+1.15,16.2,16.55,m,!1),[-1,1].forEach(B=>{const k=B*64,V=B*24,Y=Math.min(k,V),Q=Math.max(k,V),D=Q-Y,rt=(Y+Q)/2,I=new P(new te(D,.45,48.8),M);I.position.set(rt,ot-.22,0),I.receiveShadow=!0,s.add(I),i.addFloor(Y,Q,-24.4,24.4,ot,.45);const O=new P(new te(D+1,.6,49.6),u);O.position.set(rt,ht+.3,0),s.add(O),i.addBox(Y,Q,ht,ht+.8,-24.8,24.8,{blockCam:!0}),F(Y,Q,X,ht,-24.8,-23.8,g),F(Y,Q,X,ht,23.8,24.8,g),F(k-B*.9,k+B*.2,X,ht,-24.8,24.8,g),F(V-.35,V+.35,X,ot,-24,-4.6,d),F(V-.35,V+.35,X,ot,4.6,24,d),F(V-.35,V+.35,ot,ht,-24,-10.8,d),F(V-.35,V+.35,ot,ht,4.6,24,d),[X,ot].forEach(Bt=>{const kt=new P(new Me(38.5,4),new Lt({map:o,roughness:.85}));kt.rotation.x=-Math.PI/2,kt.position.set(rt,Bt+.04,0),s.add(kt);for(let Ht=Y+7;Ht<Q-3;Ht+=13)j(Ht,Bt+7.2,0,16771235)});const G=new P(new Rt(12.5,22,9.5,4),v);G.rotation.y=Math.PI/4,G.scale.set(1.28,1,1.56),G.position.set(rt,ht+5.2,0),G.castShadow=!0;const nt=new P(new le(7.2,24,14,0,Math.PI*2,0,Math.PI*.5),m);nt.position.set(rt,ht+9.8,0);const _t=new P(new He(.85,6.8,8),m);_t.position.set(rt,ht+19.6,0),s.add(G,nt,_t),[-23.5,23.5].forEach(Bt=>{const kt=B*63.5,Ht=new P(new Rt(3.8,4.6,32,14),u);Ht.position.set(kt,16,Bt),Ht.castShadow=!0;const he=new P(new jt(4.1,.28,8,24),m);he.rotation.x=Math.PI/2,he.position.set(kt,32,Bt);const we=new P(new He(4.3,14.5,14),v);we.position.set(kt,39.2,Bt);const un=new P(new He(.55,5.2,8),m);un.position.set(kt,49,Bt),s.add(Ht,he,we,un),i.addCylinder(kt,Bt,4.35,0,32)})});const at=({num:B,name:k,floorName:V,x0:Y,x1:Q,z0:D,z1:rt,y0:I,y1:O,doorOnSouth:G,furnishFn:nt,interactSpec:_t})=>{const Bt=Math.min(Y,Q),kt=Math.max(Y,Q),Ht=Math.min(D,rt),he=Math.max(D,rt),we=(Bt+kt)/2,un=(Ht+he)/2;i.addRoomZone({minX:Bt+.3,maxX:kt-.3,minY:I,maxY:O,minZ:Ht+.3,maxZ:he-.3,building:"Hoàng Cung Quang Minh",floor:V,room:`Phòng ${B}/20: ${k}`,roomNumber:B});const En=G?he:Ht;H(Bt,kt,En,I,O,4.8,4.8,d,.55),J(we,I+5.55,En,G,`PHÒNG ${B} / 20`,k),j(we,O-.25,un),nt({cx:we,cz:un,minX:Bt,maxX:kt,minZ:Ht,maxZ:he,y0:I,w:kt-Bt,d:he-Ht}),_t&&n.push({id:`palace_room_${B}`,label:_t.label,pos:new R(we,I,un),radius:4.5,type:"lore_spot",speaker:`Hoàng Cung Quang Minh — Phòng ${B}/20: ${k}`,role:`${V} • Kiến Trúc Tộc Ánh Sáng`,lines:_t.lines})},tt=(B,k,V,Y,Q=3.6,D=4.4)=>{it(B,k,V,Q,.72,D,w),it(B,k+.72,V,Q-.25,.38,D-.25,Y,!1),[-Q*.24,Q*.24].forEach(rt=>{it(B+rt,k+1.1,V-D*.34,1,.28,.65,u,!1)}),[-Q/2+.14,Q/2-.14].forEach(rt=>{[-D/2+.14,D/2-.14].forEach(I=>{const O=new P(new Rt(.09,.11,3.6,10),m);O.position.set(B+rt,k+1.8,V+I),s.add(O)})}),it(B,k+3.5,V,Q+.2,.22,D+.2,Y,!1)},wt=(B,k,V,Y=0)=>{const Q=new bt;Q.position.set(B,k,V),Q.rotation.y=Y;const D=new P(new te(3.2,4.2,.75),w);D.position.y=2.1,Q.add(D);const rt=[10033947,1920728,1409085,11817737,7153881];for(let G=0;G<4;G++)for(let nt=0;nt<6;nt++){const _t=new P(new te(.38,.65,.48),new Lt({color:rt[(G+nt)%5],roughness:.7}));_t.position.set(-1.15+nt*.46,.65+G*.92,.18),Q.add(_t)}s.add(Q);const I=Math.abs(Math.sin(Y))>.5?.85:3.2,O=Math.abs(Math.sin(Y))>.5?3.2:.85;i.addBoxCenter(B,k+2.1,V,I,4.2,O,{blockCam:!1})};[-1,1].forEach(B=>{[37.3,50.6].forEach(V=>{const Y=B*V;F(Y-.28,Y+.28,X,ot,-24,-4.5,d),F(Y-.28,Y+.28,X,ot,4.5,24,d)});const k=B*44;F(k-.3,k+.3,ot,ht,-24,-4.5,d),F(k-.3,k+.3,ot,ht,4.5,24,d)}),at({num:1,name:"Phòng Tiệc Hoàng Gia",floorName:"Tầng 1 • Cánh Tây",x0:-37.3,x1:-24,z0:-24,z1:-4.5,y0:X,y1:ot,doorOnSouth:!0,interactSpec:{label:"Xem Đại Yến Tiệc Ngũ Hành",lines:["Phòng Tiệc Hoàng Gia có sức chứa hơn 80 sứ giả từ cả 5 Vương Quốc, nơi tổ chức quốc yến mừng chiến thắng trước Thế Lực Hắc Ám."]},furnishFn:({cx:B,cz:k,y0:V})=>{it(B,V,k-1,3.2,1.05,11.5,w),it(B,V+1.06,k-1,2.7,.06,11,T,!1);for(let Y=-4;Y<=4;Y+=2){const Q=new P(new Rt(.45,.35,.14,12),m);Q.position.set(B,V+1.16,k-1+Y),s.add(Q),[-2.2,2.2].forEach(D=>{it(B+D,V,k-1+Y,.8,1.3,.8,T)})}}}),at({num:2,name:"Phòng Bếp Hoàng Cung",floorName:"Tầng 1 • Cánh Tây",x0:-50.6,x1:-37.3,z0:-24,z1:-4.5,y0:X,y1:ot,doorOnSouth:!0,furnishFn:({cx:B,cz:k,minZ:V,y0:Y})=>{[-2.8,2.8].forEach(Q=>{it(B+Q,Y,V+2,3.2,2.8,2.2,f);const D=new P(new te(1.4,.9,.4),new ie({color:16739098}));D.position.set(B+Q,Y+1.1,V+3.15),s.add(D)}),it(B,Y,k+.5,5.2,1.1,2.4,b),n.push({id:"palace_kitchen_cook",label:"🍳 Nấu Yến Tiệc tại Phòng Bếp Hoàng Cung",pos:new R(B,Y,k-1.5),radius:4.5,type:"cook_stove"});for(let Q=-1.6;Q<=1.6;Q+=1.6){const D=new P(new Rt(.48,.42,.55,14),m);D.position.set(B+Q,Y+1.38,k+.5),s.add(D)}}}),at({num:3,name:"Hầm Rượu & Kho Lương Thực",floorName:"Tầng 1 • Cánh Tây",x0:-64,x1:-50.6,z0:-24,z1:-4.5,y0:X,y1:ot,doorOnSouth:!0,furnishFn:({cx:B,cz:k,minX:V,maxX:Y,y0:Q})=>{for(let D=0;D<4;D++)[-3.4,3.4].forEach(rt=>{const I=new P(new Rt(.85,.85,1.8,14),w);I.rotation.z=Math.PI/2,I.position.set(B+rt,Q+.9,k-5+D*2.8),s.add(I),i.addBoxCenter(B+rt,Q+.9,k-5+D*2.8,1.8,1.8,1.7,{blockCam:!1})});it(B,Q,k-6.2,2.6,1.4,2.2,b)}}),at({num:4,name:"Phòng Họp Hội Đồng Ngũ Hành",floorName:"Tầng 1 • Cánh Tây",x0:-37.3,x1:-24,z0:4.5,z1:24,y0:X,y1:ot,doorOnSouth:!1,interactSpec:{label:"Kiểm tra Bản Đồ Chiến Lược Ngũ Hành",lines:["Tại chiếc bàn tròn Ngũ Hành này, Vua Tộc Ánh Sáng cùng 5 vị Nguyên Tố Sứ lên kế hoạch đẩy lùi 6 Đại Phản Diện Hắc Ám!"]},furnishFn:({cx:B,cz:k,y0:V})=>{const Y=new P(new Rt(3.4,3.2,1.05,24),w);Y.position.set(B,V+.52,k+1);const Q=new P(new jt(3.1,.12,8,32),m);Q.rotation.x=Math.PI/2,Q.position.set(B,V+1.08,k+1);const D=new P(new oe(.75,1),_);D.position.set(B,V+2.1,k+1),s.add(Y,Q,D),i.addCylinder(B,k+1,3.4,V,V+2);for(let rt=0;rt<6;rt++){const I=rt/6*Math.PI*2;it(B+Math.cos(I)*4.5,V,k+1+Math.sin(I)*4.5,1.05,1.9,1.05,T)}}}),at({num:5,name:"Phòng Tiếp Sứ Giả Ngoại Giao",floorName:"Tầng 1 • Cánh Tây",x0:-50.6,x1:-37.3,z0:4.5,z1:24,y0:X,y1:ot,doorOnSouth:!1,furnishFn:({cx:B,cz:k,y0:V})=>{it(B,V,k+1.2,3.2,.72,2,u),it(B-3.6,V,k+1.2,1.4,1.3,4.6,T),it(B+3.6,V,k+1.2,1.4,1.3,4.6,E),it(B,V,k+5.6,5,1.3,1.4,m)}}),at({num:6,name:"Văn Khố & Lưu Trữ Triều Đình",floorName:"Tầng 1 • Cánh Tây",x0:-64,x1:-50.6,z0:4.5,z1:24,y0:X,y1:ot,doorOnSouth:!1,furnishFn:({cx:B,cz:k,minX:V,maxX:Y,y0:Q})=>{wt(V+1.1,Q,k-2,Math.PI/2),wt(V+1.1,Q,k+3.2,Math.PI/2),wt(Y-1.1,Q,k+1,-Math.PI/2),it(B,Q,k+1.8,3.6,1.05,1.8,w)}}),at({num:7,name:"Kho Đạo Cụ Phép Thuật Hoàng Gia",floorName:"Tầng 1 • Cánh Đông",x0:24,x1:37.3,z0:-24,z1:-4.5,y0:X,y1:ot,doorOnSouth:!0,interactSpec:{label:"Chiêm ngưỡng Bảo Vật & Đạo Cụ Phép Thuật",lines:["Kho Đạo Cụ Phép Thuật Hoàng Gia lưu giữ hàng chục thánh vật cổ đại: Quyền Trượng Tinh Tú, Gương Thấu Thị Bóng Đêm, Cầu Pha Lê Ngũ Hành và Dây Chuyền Hộ Mệnh.","Mọi đạo cụ đều được phong ấn trong lồng kính quang năng để ngăn Thế Lực Hắc Ám đánh cắp!"]},furnishFn:({cx:B,cz:k,y0:V})=>{const Y=[16106818,3066993,2726143,16729907,13009734,11032055];for(let Q=0;Q<6;Q++){const D=Q%2,rt=Math.floor(Q/2),I=B+(D===0?-3:3),O=k-4.6+rt*4.4;it(I,V,O,1.5,1.35,1.5,u);const G=new P(new oe(.45,1),new Lt({color:Y[Q],emissive:Y[Q],emissiveIntensity:1.5}));G.position.set(I,V+2.15,O);const nt=new P(new Rt(.68,.68,1.6,12),z);nt.position.set(I,V+2.15,O),s.add(G,nt)}}}),at({num:8,name:"Phòng Thí Nghiệm Giả Kim Hoàng Gia",floorName:"Tầng 1 • Cánh Đông",x0:37.3,x1:50.6,z0:-24,z1:-4.5,y0:X,y1:ot,doorOnSouth:!0,furnishFn:({cx:B,cz:k,y0:V})=>{const Y=new P(new Os(2,2.4,32),new ie({color:3718648,side:ce}));n.push({id:"palace_alchemy_research",label:"🔮 Nghiên Cứu Phép Thuật tại Phòng Giả Kim Hoàng Gia",pos:new R(B,V,k),radius:4.5,type:"magic_research"}),Y.rotation.x=-Math.PI/2,Y.position.set(B,V+.06,k+1.2),s.add(Y),[-3.4,3.4].forEach(Q=>{it(B+Q,V,k-2,1.8,1.1,7.6,w);for(let D=-2.4;D<=2.4;D+=1.6){const rt=new P(new le(.28,10,10),C);rt.position.set(B+Q,V+1.4,k-2+D),s.add(rt)}})}}),at({num:9,name:"Thư Viện Cổ Thư Hoàng Cung",floorName:"Tầng 1 • Cánh Đông",x0:50.6,x1:64,z0:-24,z1:-4.5,y0:X,y1:ot,doorOnSouth:!0,furnishFn:({cx:B,cz:k,minX:V,maxX:Y,minZ:Q,y0:D})=>{wt(V+1.1,D,k-4,Math.PI/2),wt(V+1.1,D,k+1.2,Math.PI/2),wt(Y-1.1,D,k-4,-Math.PI/2),wt(Y-1.1,D,k+1.2,-Math.PI/2),wt(B,D,Q+1.1,0),it(B,D,k-.5,3.2,1,2.2,b)}}),at({num:10,name:"Phòng Vũ Khí & Giáp Trụ Hoàng Gia",floorName:"Tầng 1 • Cánh Đông",x0:24,x1:37.3,z0:4.5,z1:24,y0:X,y1:ot,doorOnSouth:!1,furnishFn:({cx:B,cz:k,y0:V})=>{[-3.4,3.4].forEach(Y=>{for(let Q=0;Q<3;Q++){const D=k-3.2+Q*4.2;it(B+Y,V,D,1.3,.55,1.3,u);const rt=new P(new Rt(.42,.34,1.65,10),m);rt.position.set(B+Y,V+1.4,D);const I=new P(new le(.32,12,10),m);I.position.set(B+Y,V+2.48,D),s.add(rt,I)}})}}),at({num:11,name:"Phòng Nhạc & Khiêu Vũ Cung Đình",floorName:"Tầng 1 • Cánh Đông",x0:37.3,x1:50.6,z0:4.5,z1:24,y0:X,y1:ot,doorOnSouth:!1,furnishFn:({cx:B,cz:k,maxZ:V,y0:Y})=>{const Q=new P(new Os(3.2,3.8,36),m);Q.rotation.x=-Math.PI/2,Q.position.set(B,Y+.05,k-.8),s.add(Q),it(B,Y,V-3.2,7.6,.65,3.8,T);const D=new P(new jt(1.1,.14,8,22,Math.PI*1.4),m);D.position.set(B,Y+1.9,V-3.2),s.add(D)}}),at({num:12,name:"Phòng Y Tế & Thảo Dược Cung Đình",floorName:"Tầng 1 • Cánh Đông",x0:50.6,x1:64,z0:4.5,z1:24,y0:X,y1:ot,doorOnSouth:!1,furnishFn:({cx:B,cz:k,y0:V})=>{const Y=new P(new Rt(1.4,1.6,.9,18),u);Y.position.set(B,V+.45,k-2.2);const Q=new P(new Or(1.2,18),new ie({color:4906624}));Q.rotation.x=-Math.PI/2,Q.position.set(B,V+.92,k-2.2),s.add(Y,Q),i.addCylinder(B,k-2.2,1.6,V,V+1.2),[-3.5,3.5].forEach(D=>{it(B+D,V,k+3.8,2.2,.85,3.4,y)})}}),at({num:13,name:"Long Tẩm Nhà Vua",floorName:"Tầng 2 • Cánh Tây",x0:-44,x1:-24,z0:-24,z1:-4.5,y0:ot,y1:ht,doorOnSouth:!0,interactSpec:{label:"Tham quan Long Tẩm Quốc Vương Tộc Ánh Sáng",lines:["Long Tẩm Nhà Vua được thiết kế bằng đá cẩm thạch hoàng kim và lụa đỏ cung đình, nhìn thẳng ra bầu trời quang đãng của Thánh Đô."]},furnishFn:({cx:B,cz:k,minZ:V,y0:Y})=>{tt(B,Y,V+4.4,T,4.6,5.2),it(B-6.8,Y,k+1.5,2.2,3.8,3.4,f),it(B+5.8,Y,k+2,2.6,1,2.2,w)}}),at({num:14,name:"Phòng Ngủ Hoàng Hậu",floorName:"Tầng 2 • Cánh Tây",x0:-64,x1:-44,z0:-24,z1:-4.5,y0:ot,y1:ht,doorOnSouth:!0,furnishFn:({cx:B,cz:k,minZ:V,y0:Y})=>{tt(B,Y,V+4.4,S,4.2,4.8),it(B-5.8,Y,k+2,3,1.1,1.4,u);const Q=new P(new Or(.95,20),C);Q.position.set(B-5.8,Y+2.35,k+1.4),s.add(Q)}}),at({num:15,name:"Phòng Ngủ Hoàng Tử",floorName:"Tầng 2 • Cánh Tây",x0:-44,x1:-24,z0:4.5,z1:24,y0:ot,y1:ht,doorOnSouth:!1,furnishFn:({cx:B,cz:k,maxZ:V,y0:Y})=>{tt(B,Y,V-4.4,E,3.8,4.6),it(B+5.6,Y,k-1.5,3.2,1.05,1.6,w),wt(B-6.4,Y,k,Math.PI/2)}}),at({num:16,name:"Phòng Ngủ Công Chúa",floorName:"Tầng 2 • Cánh Tây",x0:-64,x1:-44,z0:4.5,z1:24,y0:ot,y1:ht,doorOnSouth:!1,furnishFn:({cx:B,cz:k,maxZ:V,y0:Y})=>{tt(B,Y,V-4.4,S,3.8,4.6),it(B-5.4,Y,k-1.2,2.8,.9,2.8,u),it(B+5.6,Y,k-1.2,2.6,1.1,1.4,b)}}),at({num:17,name:"Ngự Thư Phòng Của Nhà Vua",floorName:"Tầng 2 • Cánh Đông",x0:24,x1:44,z0:-24,z1:-4.5,y0:ot,y1:ht,doorOnSouth:!0,interactSpec:{label:"Đọc Thánh Chỉ Tại Ngự Thư Phòng",lines:["Bàn làm việc Hoàng Gia lưu giữ các hiệp ước giao thương giữa Thánh Đô với Vương Quốc Đá, Thiên Nhiên, Đại Dương, Hỏa và Thổ."]},furnishFn:({cx:B,cz:k,minZ:V,y0:Y})=>{it(B,Y,k-1.5,5.2,1.15,2.4,w),it(B,Y,k-4.2,1.4,2.2,1.4,T);const Q=new P(new le(.68,16,14),_);Q.position.set(B+3.6,Y+1.85,k-1.5),s.add(Q),wt(B-6.8,Y,k,Math.PI/2),wt(B+6.8,Y,k,-Math.PI/2)}}),at({num:18,name:"Phòng Tắm Suối Nóng Hoàng Gia",floorName:"Tầng 2 • Cánh Đông",x0:44,x1:64,z0:-24,z1:-4.5,y0:ot,y1:ht,doorOnSouth:!0,furnishFn:({cx:B,cz:k,y0:V})=>{const Y=new P(new te(10.5,.72,9.2),u);Y.position.set(B,V+.36,k-1);const Q=new P(new Me(9.4,8.1),C);Q.rotation.x=-Math.PI/2,Q.position.set(B,V+.75,k-1),s.add(Y,Q),[[-4.8,-5],[4.8,-5],[-4.8,3],[4.8,3]].forEach(([D,rt])=>{const I=new P(new Rt(.38,.44,6.8,12),x);I.position.set(B+D,V+3.4,k+rt),s.add(I),i.addCylinder(B+D,k+rt,.5,V,V+7)})}}),at({num:19,name:"Phòng Kho Báu & Vương Miện",floorName:"Tầng 2 • Cánh Đông",x0:24,x1:44,z0:4.5,z1:24,y0:ot,y1:ht,doorOnSouth:!1,furnishFn:({cx:B,cz:k,y0:V})=>{it(B,V,k+1,2.6,1.4,2.6,T);const Y=new P(new jt(.62,.16,10,24),_);Y.rotation.x=Math.PI/2,Y.position.set(B,V+1.85,k+1),s.add(Y),[-5.6,5.6].forEach(Q=>{for(let D=-1;D<=1;D++)it(B+Q,V,k+1+D*3.4,2,1.25,1.4,m)})}}),at({num:20,name:"Đài Chiêm Tinh & Nguyện Đường Ánh Sáng",floorName:"Tầng 2 • Cánh Đông",x0:44,x1:64,z0:4.5,z1:24,y0:ot,y1:ht,doorOnSouth:!1,interactSpec:{label:"Quan sát Tinh Cầu Chiêm Tinh Ngũ Hành",lines:["Đài Chiêm Tinh theo dõi quỹ đạo 5 Ngôi Sao Nguyên Tố và cảnh báo sớm mỗi khi khe nứt Hắc Ám mở ra trên đại lục."]},furnishFn:({cx:B,cz:k,y0:V})=>{const Y=new P(new Rt(2.6,3,1.1,20),u);Y.position.set(B,V+.55,k+1),s.add(Y),i.addCylinder(B,k+1,2.9,V,V+4.5),[2.2,1.7,1.2].forEach((D,rt)=>{const I=new P(new jt(D,.09,10,36),_);I.position.set(B,V+3.6,k+1),I.rotation.set(rt*.65,rt*.85,0),s.add(I),t.push(I)});const Q=new P(new oe(.52,1),_);Q.position.set(B,V+3.6,k+1),s.add(Q)}});const vt=new P(new Rt(20.5,20,6.2,36),u);vt.position.set(0,ht+3.1,0);const Tt=new P(new jt(20.6,.42,12,64),m);Tt.rotation.x=Math.PI/2,Tt.position.set(0,ht+6.2,0),s.add(vt,Tt);const Kt=new P(new le(19.5,42,24,0,Math.PI*2,0,Math.PI*.5),v);Kt.position.set(0,ht+6,0),Kt.castShadow=!0,s.add(Kt);for(let B=0;B<16;B++){const k=new P(new jt(19.65,.24,8,28,Math.PI*.5),m);k.position.set(0,ht+6,0),k.rotation.y=B/16*Math.PI*2,s.add(k)}const dt=new P(new Rt(3.5,4.5,6,16),u);dt.position.set(0,ht+26.8,0);const It=new P(new le(3.6,20,12,0,Math.PI*2,0,Math.PI*.5),m);It.position.set(0,ht+29.8,0);const Vt=new P(new He(1.6,13,10),m);return Vt.position.set(0,ht+39.2,0),s.add(dt,It,Vt),[{r:8.8,tube:.28,rotX:.35},{r:6.6,tube:.22,rotX:-.5},{r:4.5,tube:.18,rotX:.8}].forEach(B=>{const k=new P(new jt(B.r,B.tube,12,56),_);k.position.set(0,ht+42.5,0),k.rotation.x=B.rotX,s.add(k),t.push(k)}),[{x:0,y:X+11,z:-4,dist:60},{x:-44,y:X+5.8,z:0,dist:45},{x:44,y:X+5.8,z:0,dist:45},{x:-44,y:ot+5.8,z:0,dist:45},{x:44,y:ot+5.8,z:0,dist:45}].forEach(B=>{const k=new dh(16771509,1.4,B.dist,1.1);k.position.set(B.x,B.y,B.z),s.add(k)}),{palace:s,sunRings:t,braziers:e,physics:i.data,interactablesLocal:n}}const Tl=Math.PI*2,Do=Xl.clamp,i1=new R(0,1,0);function wi(s,t=1){return new ie({color:s,transparent:!0,opacity:t,depthWrite:!1,side:ce,blending:pe,toneMapped:!1})}function Pa(s){const t=new P(new jt(1,.024,6,64),wi(s));return t.rotation.x=Math.PI/2,t}function Gr(s,t,e,n,i=Nn?20:42){const r=n==="water",o=n==="rock",a=o?new Lt({color:5452344,roughness:.85}):wi(t),c=new si(r?new le(1,8,6):o?new Vn(1):new oe(1),a,i);c.frustumCulled=!1,s.add(c);const l=new Te,h=new R,u=new Ct;for(let d=0;d<i;d++)c.setColorAt(d,u.setHex(d%4===0?16759664:16777215));return d=>{if(c.visible=d>0&&d<1,!!c.visible){o||(a.opacity=(r?.48:.96)*(1-d*d));for(let f=0;f<i;f++){const p=Math.max(0,(d-f%5*.034)*1.14),M=f*2.39996,x=e*(.35+.65*(f%7)/6),g=x*p*(r?.46:1.24-.5*p),v=e*(.26+f*13%17*.071),m=r?0:o?1.3*e:.55*e;l.position.set(Math.cos(M)*g,p*(v-m*p),Math.sin(M)*g),r&&(l.position.x+=Math.sin(M+p*6)*.09),h.set(Math.cos(M)*x,v-2*m*p,Math.sin(M)*x).normalize(),l.quaternion.setFromUnitVectors(i1,h);const _=e*(o?.066:r?.026:.012)*(1-p)*(.65+f%4*.16);l.scale.set(_,r||o?_:_*6,_),l.updateMatrix(),c.setMatrixAt(f,l.matrix)}c.instanceMatrix.needsUpdate=!0}}}function i2(s,t){const e=new bt;s.scene.add(e);const n=Gr(e,8977151,2,"water"),i=Pa(11926527);e.add(i),s.vfxEffects.push({mesh:e,age:0,maxAge:.94,update(r,o,a){const c=o/a;e.position.copy(s.playerPos),e.position.y+=.24,i.position.y=(t?c:1-c)*1.9,i.scale.setScalar(.3+Math.sin(c*Math.PI)*.46),i.material.opacity=1-c*c,n(c)}})}function Ia(s,t,e,n=15){const i=new be,r=[],o=[],a=new Qe(new Float32Array(n*6),3).setUsage(_u),c=new Ct(t),l=new Ct(16776163);for(let p=0;p<n;p++){const M=p/(n-1),x=p*2,g=c.clone().lerp(l,.38*(1-M)).multiplyScalar((1-M)**1.8);o.push(...g.toArray(),...g.toArray()),p&&r.push(x-2,x-1,x,x-1,x+1,x)}i.setIndex(r),i.setAttribute("position",a),i.setAttribute("color",new qt(o,3));const h=wi(16777215,.82);h.vertexColors=!0;const u=new P(i,h);u.frustumCulled=!1,s.add(u);const d=Array.from({length:n},()=>new R);let f=!1;return(p,M,x=1)=>{if(!f){for(const g of d)g.copy(p);f=!0}for(let g=n-1;g>=1;g--)d[g].lerp(d[g-1],Math.min(1,M*47));d[0].copy(p);for(let g=0;g<n;g++){const v=d[g],m=e*(1-g/n)*x;a.setXYZ(g*2,v.x-m*.48,v.y-m,v.z),a.setXYZ(g*2+1,v.x+m*.48,v.y+m,v.z)}a.needsUpdate=!0}}function s2(s,t,e,n,i,r=!1){const o=new bt,a=new bt,c=new bt;o.add(a,c),a.position.copy(s),a.lookAt(t),c.position.copy(t);const l=Math.max(.01,s.distanceTo(t)),h=new P(new Rt(.036,.016,l,10),wi(16775380));h.rotation.x=Math.PI/2,h.position.z=l/2,a.add(h);const u=new P(new Rt(.13,.066,l,12,1,!0),wi(e,.25));u.rotation.x=Math.PI/2,u.position.z=l/2,a.add(u);for(const g of[-1,1]){const v=[];for(let m=0;m<=40;m++){const _=m/40,T=g*.18*Math.sin(_*Math.PI);v.push(new R(Math.cos(_*Tl*2)*T,Math.sin(_*Tl*2)*T,l*_))}a.add(new P(new qe(new en(v),52,.014,5,!1),wi(e)))}const d=new P(new Fs(.135,2),wi(16774870));o.add(d);const f=Pa(e),p=Pa(e);p.rotation.x=0,p.lookAt(s.clone().sub(t)),c.add(f,p);const M=Gr(c,e,n==="rock"?2.8:1.8,n),x=new P(new oe(.17),new Lt({color:e,emissive:e,emissiveIntensity:1.4,metalness:.45}));return o.add(x),{root:o,from:s,update(g){const v=Do((g-.4)/.24,0,1),m=Do(g/.36,0,1),_=Do((g-.36)/.64,0,1);a.position.lerpVectors(s,t,v),a.lookAt(t),a.rotateZ(g*12),a.scale.z=(m-v)*s.distanceTo(t)/l,a.visible=!r&&m>v,d.visible=!r,d.position.lerpVectors(s,t,m),d.scale.setScalar(Math.max(0,1-_*2.4));const T=(n==="bell"?3.4:1.9)*Math.sqrt(_);return f.scale.setScalar(T),p.scale.setScalar(T*.88),f.material.opacity=p.material.opacity=1-_,c.visible=_>0,M(_),x.visible=i&&_>0,i&&(x.position.lerpVectors(t,s,_),x.position.y+=Math.sin(Math.PI*_)*1.05,x.scale.setScalar(Math.sin(Math.PI*_)),x.rotation.y=9*_),_}}}const El={kim:[{id:"kim_01",name:"Giáp Thạch Vệ Hoàng Kim",primary:15120444,accent:2499358,cape:3353892,trim:16109410,hair:"#e5e7eb",eye:"#f5b82e",motif:"geometric",silhouette:"armor_plate",shoulder:"pauldron",headgear:"stone_crown",isFemale:!1},{id:"kim_02",name:"Lễ Phục Quý Tộc Đỉnh Đá Mẹ",primary:15919576,accent:3551529,cape:14264370,trim:15778371,hair:"#d4d4d8",eye:"#eab308",motif:"geometric",silhouette:"coat",shoulder:"pauldron",headgear:"circlet",isFemale:!0},{id:"kim_03",name:"Áo Thợ Rèn Bạch Kim",primary:6051663,accent:2367515,cape:9399076,trim:15120460,hair:"#a1a1aa",eye:"#d97706",motif:"geometric",silhouette:"armor_plate",shoulder:"pauldron",headgear:"none",isFemale:!1},{id:"kim_04",name:"Kiếm Khách Hắc Thạch Viền Vàng",primary:2894116,accent:1512722,cape:13212206,trim:16106818,hair:"#f4f4f5",eye:"#facc15",motif:"geometric",silhouette:"coat",shoulder:"pauldron",headgear:"circlet",isFemale:!1},{id:"kim_05",name:"Nữ Hiệp Phấn Thạch Hoàng Kim",primary:14272419,accent:4668716,cape:2696479,trim:16106818,hair:"#f5e6cc",eye:"#eab308",motif:"geometric",silhouette:"petal_dress",shoulder:"pauldron",headgear:"stone_crown",isFemale:!0},{id:"kim_06",name:"Thương Nhân Khoáng Thạch",primary:9205843,accent:3024928,cape:5391924,trim:15120460,hair:"#78716c",eye:"#ca8a04",motif:"geometric",silhouette:"coat",shoulder:"desert_scarf",headgear:"wide_hat",isFemale:!1},{id:"kim_07",name:"Học Giả Khắc Ấn Đá Cổ",primary:4540756,accent:1974310,cape:13935671,trim:15779678,hair:"#cbd5e1",eye:"#fbbf24",motif:"geometric",silhouette:"flowing_robe",shoulder:"pauldron",headgear:"scholar_cap",isFemale:!0},{id:"kim_08",name:"Vệ Binh Thành Đá Khổng Lồ",primary:10063479,accent:2828066,cape:8018204,trim:16106818,hair:"#e4e4e7",eye:"#d97706",motif:"geometric",silhouette:"armor_plate",shoulder:"pauldron",headgear:"stone_crown",isFemale:!1},{id:"kim_09",name:"Vũ Nữ Kim Sa Hoàng Đạo",primary:15781747,accent:3878685,cape:16446432,trim:14393384,hair:"#fef3c7",eye:"#b45309",motif:"geometric",silhouette:"petal_dress",shoulder:"coral_shawl",headgear:"circlet",isFemale:!0},{id:"kim_10",name:"Kiến Trúc Sư Pháo Đài Đá",primary:7564126,accent:3156772,cape:12225324,trim:16109410,hair:"#9ca3af",eye:"#f59e0b",motif:"geometric",silhouette:"coat",shoulder:"pauldron",headgear:"none",isFemale:!1}],moc:[{id:"moc_01",name:"Váy Lá Thế Giới Thụ",primary:3066993,accent:1458728,cape:5428865,trim:14285213,hair:"#a7f3d0",eye:"#22c55e",motif:"botanical",silhouette:"petal_dress",shoulder:"vine_mantle",headgear:"leaf_wreath",isFemale:!0},{id:"moc_02",name:"Áo Choàng Dược Sư Thảo Mộc",primary:4033618,accent:2694676,cape:7055434,trim:15324034,hair:"#8c5e3c",eye:"#16a34a",motif:"botanical",silhouette:"flowing_robe",shoulder:"vine_mantle",headgear:"wide_hat",isFemale:!0},{id:"moc_03",name:"Thợ Săn Thảo Nguyên Xanh",primary:2778683,accent:3877145,cape:4557900,trim:12116089,hair:"#6b4423",eye:"#4ade80",motif:"botanical",silhouette:"coat",shoulder:"vine_mantle",headgear:"none",isFemale:!1},{id:"moc_04",name:"Tiên Nữ Hoa Sen Ngọc Lục",primary:7268279,accent:1332013,cape:16642808,trim:16109822,hair:"#d1fae5",eye:"#10b981",motif:"botanical",silhouette:"petal_dress",shoulder:"vine_mantle",headgear:"leaf_wreath",isFemale:!0},{id:"moc_05",name:"Nông Dân Đồng Cỏ Hoa Vàng",primary:7252047,accent:5191200,cape:14267221,trim:15531211,hair:"#9e6b43",eye:"#65a30d",motif:"botanical",silhouette:"coat",shoulder:"desert_scarf",headgear:"wide_hat",isFemale:!1},{id:"moc_06",name:"Nghệ Sĩ Đàn Lá Mùa Xuân",primary:4765812,accent:2116916,cape:10741301,trim:16707722,hair:"#bbf7d0",eye:"#22c55e",motif:"botanical",silhouette:"flowing_robe",shoulder:"vine_mantle",headgear:"leaf_wreath",isFemale:!0},{id:"moc_07",name:"Tu Sĩ Cổ Thụ Ngàn Năm",primary:1987123,accent:1125148,cape:3046731,trim:13938487,hair:"#e5e7eb",eye:"#34d399",motif:"botanical",silhouette:"flowing_robe",shoulder:"vine_mantle",headgear:"circlet",isFemale:!1},{id:"moc_08",name:"Thương Nhân Hương Hoa Rừng",primary:9092946,accent:4862749,cape:4028999,trim:16638023,hair:"#7c4d2b",eye:"#84cc16",motif:"botanical",silhouette:"coat",shoulder:"vine_mantle",headgear:"wide_hat",isFemale:!0},{id:"moc_09",name:"Kỵ Sĩ Tán Cây Vệ Rừng",primary:2259014,accent:3023125,cape:1332013,trim:8843180,hair:"#3f6212",eye:"#4ade80",motif:"botanical",silhouette:"armor_plate",shoulder:"vine_mantle",headgear:"leaf_wreath",isFemale:!1},{id:"moc_10",name:"Học Sĩ Thực Vật Hoàng Hoa",primary:12513892,accent:2444587,cape:3704135,trim:16106818,hair:"#854d0e",eye:"#16a34a",motif:"botanical",silhouette:"petal_dress",shoulder:"vine_mantle",headgear:"scholar_cap",isFemale:!0}],thuy:[{id:"thuy_01",name:"Lễ Phục Ngọc Trai Hải Vương",primary:2726143,accent:928327,cape:8246268,trim:14742270,hair:"#93c5fd",eye:"#0ea5e9",motif:"wave",silhouette:"flowing_robe",shoulder:"coral_shawl",headgear:"pearl_tiara",isFemale:!0},{id:"thuy_02",name:"Áo Thủy Thủ Đảo Cánh Cổng",primary:15792639,accent:1981023,cape:165063,trim:16106818,hair:"#60a5fa",eye:"#2563eb",motif:"wave",silhouette:"coat",shoulder:"coral_shawl",headgear:"sailor_beret",isFemale:!1},{id:"thuy_03",name:"Vũ Công San Hô Hồng Ngọc",primary:3718648,accent:1461859,cape:16020150,trim:16317180,hair:"#bae6fd",eye:"#06b6d4",motif:"wave",silhouette:"petal_dress",shoulder:"coral_shawl",headgear:"pearl_tiara",isFemale:!0},{id:"thuy_04",name:"Ngư Dân Sóng Bạc Đại Dương",primary:947344,accent:1976635,cape:6809849,trim:14870768,hair:"#475569",eye:"#0284c7",motif:"wave",silhouette:"coat",shoulder:"desert_scarf",headgear:"sailor_beret",isFemale:!1},{id:"thuy_05",name:"Hải Sĩ Thâm Hải Bích Ngọc",primary:1920728,accent:988970,cape:2282478,trim:13358561,hair:"#38bdf8",eye:"#67e8f9",motif:"wave",silhouette:"armor_plate",shoulder:"coral_shawl",headgear:"circlet",isFemale:!1},{id:"thuy_06",name:"Pháp Sư Bọt Biển Pha Lê",primary:8246268,accent:1981066,cape:14742270,trim:3718648,hair:"#e0f2fe",eye:"#3b82f6",motif:"wave",silhouette:"flowing_robe",shoulder:"coral_shawl",headgear:"pearl_tiara",isFemale:!0},{id:"thuy_07",name:"Thuyền Trưởng Hạm Đội Xanh",primary:1981023,accent:792875,cape:223649,trim:16106818,hair:"#1e293b",eye:"#38bdf8",motif:"wave",silhouette:"coat",shoulder:"pauldron",headgear:"sailor_beret",isFemale:!1},{id:"thuy_08",name:"Quý Tộc Hải Lưu Trân Châu",primary:440020,accent:1265226,cape:15857145,trim:12248829,hair:"#a5f3fc",eye:"#0891b2",motif:"wave",silhouette:"petal_dress",shoulder:"coral_shawl",headgear:"pearl_tiara",isFemale:!0},{id:"thuy_09",name:"Thợ Lặn Trái Thần Kì",primary:2450411,accent:1516884,cape:1357990,trim:10090212,hair:"#67e8f9",eye:"#2dd4bf",motif:"wave",silhouette:"coat",shoulder:"coral_shawl",headgear:"none",isFemale:!0},{id:"thuy_10",name:"Học Giả Hải Đồ Thủy Tinh",primary:3900150,accent:1976635,cape:12573694,trim:16638023,hair:"#94a3b8",eye:"#0284c7",motif:"wave",silhouette:"flowing_robe",shoulder:"coral_shawl",headgear:"scholar_cap",isFemale:!1}],hoa:[{id:"hoa_01",name:"Chiến Y Phượng Hoàng Lửa",primary:15219495,accent:2494478,cape:16743168,trim:16765286,hair:"#ef4444",eye:"#ff9500",motif:"flame",silhouette:"haori",shoulder:"flame_collar",headgear:"phoenix_plume",isFemale:!1},{id:"hoa_02",name:"Áo Thợ Rèn Dung Nham Đỏ",primary:8138002,accent:1839632,cape:14427686,trim:16347926,hair:"#451a03",eye:"#ea580c",motif:"flame",silhouette:"armor_plate",shoulder:"flame_collar",headgear:"oni_band",isFemale:!1},{id:"hoa_03",name:"Cung Thủ Ngũ Hỏa Sơn",primary:14427686,accent:2822417,cape:16096779,trim:16707722,hair:"#b91c1c",eye:"#fbbf24",motif:"flame",silhouette:"haori",shoulder:"flame_collar",headgear:"phoenix_plume",isFemale:!0},{id:"hoa_04",name:"Vũ Giả Tàn Tro Hoàng Hôn",primary:16347926,accent:3871246,cape:16708551,trim:16729344,hair:"#fb923c",eye:"#ef4444",motif:"flame",silhouette:"petal_dress",shoulder:"flame_collar",headgear:"phoenix_plume",isFemale:!0},{id:"hoa_05",name:"Thương Gia Hỏa Sơn Bazan",primary:10033947,accent:2365205,cape:14251782,trim:16106818,hair:"#57534e",eye:"#f97316",motif:"flame",silhouette:"coat",shoulder:"desert_scarf",headgear:"oni_band",isFemale:!1},{id:"hoa_06",name:"Tế Tư Mặt Trời Rực Cháy",primary:16733986,accent:4524554,cape:16638023,trim:16777215,hair:"#fca5a5",eye:"#f59e0b",motif:"flame",silhouette:"flowing_robe",shoulder:"flame_collar",headgear:"sun_crown",isFemale:!0},{id:"hoa_07",name:"Lính Gác Hắc Diện Thạch",primary:2693657,accent:1182218,cape:14753096,trim:16739072,hair:"#1f2937",eye:"#ff3b00",motif:"flame",silhouette:"armor_plate",shoulder:"flame_collar",headgear:"oni_band",isFemale:!1},{id:"hoa_08",name:"Đầu Bếp Bếp Lửa Cung Đình",primary:16708338,accent:10033947,cape:15357964,trim:16498468,hair:"#7f1d1d",eye:"#dc2626",motif:"flame",silhouette:"haori",shoulder:"desert_scarf",headgear:"oni_band",isFemale:!1},{id:"hoa_09",name:"Kỵ Sĩ Nhật Thực Đỏ Thẫm",primary:12131356,accent:1841431,cape:8330525,trim:16096779,hair:"#991b1b",eye:"#fb923c",motif:"flame",silhouette:"coat",shoulder:"pauldron",headgear:"phoenix_plume",isFemale:!1},{id:"hoa_10",name:"Học Trò Hỏa Viêm Quạt Lửa",primary:16478597,accent:4982041,cape:16347926,trim:16638023,hair:"#fda4af",eye:"#f43f5e",motif:"flame",silhouette:"petal_dress",shoulder:"flame_collar",headgear:"phoenix_plume",isFemale:!0}],tho:[{id:"tho_01",name:"Áo Choàng Ốc Đảo Sa Thạch",primary:13009734,accent:3875603,cape:1357990,trim:15778371,hair:"#452815",eye:"#d97706",motif:"tribal",silhouette:"nomad_poncho",shoulder:"desert_scarf",headgear:"turban",isFemale:!1},{id:"tho_02",name:"Du Mục Bão Cát Hoàng Kim",primary:14264422,accent:5189656,cape:10246695,trim:3003583,hair:"#784826",eye:"#b45309",motif:"tribal",silhouette:"nomad_poncho",shoulder:"desert_scarf",headgear:"desert_hood",isFemale:!1},{id:"tho_03",name:"Vũ Công Ốc Đảo Ngọc Lam",primary:1357990,accent:6043416,cape:16109706,trim:16106818,hair:"#3b2010",eye:"#14b8a6",motif:"tribal",silhouette:"petal_dress",shoulder:"desert_scarf",headgear:"circlet",isFemale:!0},{id:"tho_04",name:"Thương Đoàn Lạc Đà Phương Nam",primary:10907445,accent:3021838,cape:15124374,trim:889992,hair:"#29170b",eye:"#ca8a04",motif:"tribal",silhouette:"coat",shoulder:"desert_scarf",headgear:"turban",isFemale:!1},{id:"tho_05",name:"Người Chăn Cừu Thảo Cát",primary:15127475,accent:7029795,cape:12090686,trim:1357990,hair:"#92400e",eye:"#a16207",motif:"tribal",silhouette:"nomad_poncho",shoulder:"desert_scarf",headgear:"wide_hat",isFemale:!0},{id:"tho_06",name:"Thợ Gốm Đất Nung Sa Mạc",primary:11817737,accent:3874571,cape:14251782,trim:16708551,hair:"#523018",eye:"#d97706",motif:"tribal",silhouette:"coat",shoulder:"desert_scarf",headgear:"none",isFemale:!1},{id:"tho_07",name:"Vệ Sĩ Kim Tự Tháp Đồng Cổ",primary:8736014,accent:2364936,cape:1013358,trim:16106818,hair:"#1c1917",eye:"#f59e0b",motif:"tribal",silhouette:"armor_plate",shoulder:"pauldron",headgear:"turban",isFemale:!1},{id:"tho_08",name:"Chiêm Tinh Sao Sa Mạc",primary:1013358,accent:3875858,cape:15778371,trim:16707722,hair:"#713f12",eye:"#2dd4bf",motif:"tribal",silhouette:"flowing_robe",shoulder:"desert_scarf",headgear:"desert_hood",isFemale:!0},{id:"tho_09",name:"Thủ Lĩnh Lữ Hành Cát Vàng",primary:12744756,accent:2036748,cape:8138002,trim:16498468,hair:"#27170e",eye:"#ea580c",motif:"tribal",silhouette:"nomad_poncho",shoulder:"pauldron",headgear:"turban",isFemale:!1},{id:"tho_10",name:"Nữ Chiến Binh Đất Mẹ Ốc Đảo",primary:14261074,accent:4333574,cape:1357990,trim:16106818,hair:"#5c3317",eye:"#f59e0b",motif:"tribal",silhouette:"petal_dress",shoulder:"pauldron",headgear:"circlet",isFemale:!0}]},r2={kim:{id:"hero_kim",name:"★ Chiến Giáp Độc Quyền: Kim Thạch Kiếm Thánh",primary:16106818,accent:2038808,cape:2301979,trim:16769154,motif:"geometric",silhouette:"royal_regalia",shoulder:"pauldron",headgear:"stone_crown"},moc:{id:"hero_moc",name:"★ Thánh Y Độc Quyền: Hiền Giả Thế Giới Thụ",primary:3066993,accent:1127968,cape:2062916,trim:15531211,motif:"botanical",silhouette:"petal_dress",shoulder:"vine_mantle",headgear:"leaf_wreath"},thuy:{id:"hero_thuy",name:"★ Thần Phục Độc Quyền: Hải Vương Leviathan",primary:2726143,accent:795709,cape:165063,trim:14742270,motif:"wave",silhouette:"flowing_robe",shoulder:"coral_shawl",headgear:"pearl_tiara"},hoa:{id:"hero_hoa",name:"★ Chiến Y Độc Quyền: Phượng Hoàng Ngũ Hỏa",primary:16729907,accent:2166027,cape:12131356,trim:16765286,motif:"flame",silhouette:"haori",shoulder:"flame_collar",headgear:"phoenix_plume"},tho:{id:"hero_tho",name:"★ Thần Giáp Độc Quyền: Đất Mẹ Thái Cổ",primary:13009734,accent:3678223,cape:1013358,trim:16106818,motif:"tribal",silhouette:"nomad_poncho",shoulder:"pauldron",headgear:"turban"}},o2={king:{id:"royal_king",name:"👑 Long Bào Hoàng Kim Quốc Vương Ánh Sáng",primary:16775399,accent:9049124,cape:10361644,trim:16106818,hair:"#fef08a",eye:"#f5b82e",motif:"royal",silhouette:"royal_regalia",shoulder:"royal_cape",headgear:"sun_crown",isLightTribe:!0,isFemale:!1},queen:{id:"royal_queen",name:"👑 Phượng Bào Quang Minh Hoàng Hậu",primary:16776693,accent:1985915,cape:2450411,trim:16109410,hair:"#fef9c3",eye:"#38bdf8",motif:"royal",silhouette:"petal_dress",shoulder:"royal_cape",headgear:"sun_crown",isLightTribe:!0,isFemale:!0},herald:{id:"royal_herald",name:"✦ Lễ Phục Đại Sứ Quang Minh",primary:16577756,accent:14264370,cape:16106818,trim:16770180,hair:"#fff7d6",eye:"#f5b82e",motif:"royal",silhouette:"flowing_robe",shoulder:"royal_cape",headgear:"circlet",isLightTribe:!0,isFemale:!1},guard:{id:"royal_guard",name:"🛡 Giáp Cận Vệ Hoàng Cung Luminaria",primary:15789281,accent:1981023,cape:1920728,trim:15251770,hair:"#e2e8f0",eye:"#eab308",motif:"royal",silhouette:"armor_plate",shoulder:"pauldron",headgear:"stone_crown",isLightTribe:!1,isFemale:!1}},a2=[{id:"acad_01",name:"Đồng Phục Học Viện Nguyên Tố (Nam)",primary:1981023,accent:16317180,cape:2450411,trim:16106818,hair:"#334155",eye:"#38bdf8",motif:"royal",silhouette:"coat",shoulder:"desert_scarf",headgear:"scholar_cap",isFemale:!1},{id:"acad_02",name:"Đồng Phục Học Viện Nguyên Tố (Nữ)",primary:2444154,accent:16776171,cape:3900150,trim:16106818,hair:"#92400e",eye:"#f59e0b",motif:"royal",silhouette:"petal_dress",shoulder:"coral_shawl",headgear:"scholar_cap",isFemale:!0}];function c2(s,t=0){const e=El[s]||El.kim;return e[Math.abs(t)%e.length]}function wh(s,t){const e=new bt,n=new ln([[0,-1],[.68,-.12],[.6,.48],[.31,.85],[0,1]].map(([a,c])=>new $(a,c)),6),i=new P(n,new Lt({color:s,emissive:s,emissiveIntensity:.38,roughness:.12,metalness:.34,flatShading:!0})),r=new P(new jt(.91,.056,5,6),new Lt({color:16766592,metalness:.68,roughness:.24}));r.rotation.x=1.16;const o=new ze(new Oe({map:$a("#ffffff","#"+new Ct(s).getHexString(),"rgba(0,0,0,0)"),color:s,opacity:.48,transparent:!0,depthWrite:!1,blending:pe}));return o.scale.setScalar(3.8),e.add(i,r,o),e.scale.setScalar(t),e}function s1(s,t,e,n){const{canvas:i,ctx:r}=Re(384,640,384),o=h=>"#"+new Ct(h).getHexString(),a=r.createLinearGradient(0,0,0,640);a.addColorStop(0,o(t)),a.addColorStop(.3,o(s)),a.addColorStop(.92,o(new Ct(s).multiplyScalar(.43))),a.addColorStop(1,o(t)),r.fillStyle=a,r.fillRect(0,0,384,640),r.strokeStyle=o(e),r.lineWidth=7,r.strokeRect(10,10,364,620),r.lineWidth=2,r.strokeRect(23,23,338,594);for(const h of[-1,1]){r.save(),r.translate(192,0),r.scale(h,1),r.fillStyle=o(e),r.fill(new Path2D("M 172 350 L 162 542 L 0 607 L 94 528 L 40 582 L 152 518 Z")),r.fill(new Path2D("M 10 120 Q 112 128 177 24 L 156 114 L 98 148 L 140 101 Z"));for(let u=0;u<10;u++)r.beginPath(),r.arc(149,172+u*33,3,0,Math.PI*2),r.fill();r.restore()}const c={geometric:"M 0 -99 L 35 -18 L 0 82 L -35 -18 Z M 0 -61 V 42 M -48 -19 H 48",botanical:"M -8 72 Q -90 -34 52 -88 Q 76 32 -8 72 M -19 97 Q -8 18 33 -53 M 6 19 L 42 -2",flame:"M 0 78 Q -94 43 -44 -28 L -27 4 Q 0 -20 -7 -95 Q 85 -12 48 41 L 37 6 Z",wave:"M 0 -89 Q -110 59 0 76 Q 112 55 0 -89 M -43 19 Q 0 -20 43 19 Q 2 66 -18 25",tribal:"M -63 -45 L 0 -90 L 63 -45 L 0 -3 Z M -58 4 L 0 48 L 58 4 M -45 52 L 0 86 L 45 52"};r.translate(192,322),r.lineWidth=9,r.stroke(new Path2D(c[n]||c.geometric)),r.lineWidth=3,r.stroke(new Path2D("M 0 -148 L 102 0 L 0 145 L -102 0 Z M 0 144 V 227"));for(let h=0;h<8;h++)r.rotate(Math.PI/4),r.fillStyle=o(e),r.fill(new Path2D("M 0 105 L 7 119 L 0 139 L -7 119 Z"));const l=new ae(i);return l.colorSpace=$t,l}function r1({primaryColor:s,accentColor:t,trimColor:e,hairColor:n,isFemale:i,skinTone:r,headgear:o,silhouette:a}){const c=new bt,l=new Lt({vertexColors:!0,roughness:.76});function h(x){const g=Mh(x.map(([m,_,T,w,b])=>{const E=new Float32Array(m.attributes.position.count*3),S=new Ct(_);for(let y=0;y<E.length;y+=3)S.toArray(E,y);return m.setAttribute("color",new Qe(E,3)),m.translate(T,w,b)})),v=new P(g,l);return v.castShadow=!0,c.add(v),v}const u=(x,g,v)=>new le(1,10,8).scale(x,g,v),d=(x,g,v)=>new Rt(x,g,v,10),f=i||a==="flowing_robe",p=[[d(.25,.16,.52),s,0,1.36,0],[d(.18,.31,f?.72:.39),s,0,f?.79:.955,0],[d(.2,.2,.09),e,0,1.14,0],[u(.28,.095,.24),t,0,1.59,0],[d(.08,.09,.2),r,0,1.7,0],[u(.19,.22,.19),r,0,1.89,0],[u(.216,.154,.213),n,0,2.02,-.03],[u(.195,f?.34:.19,.126),n,0,1.84,-.124]];for(const x of[-1,1])p.push([u(.021,.035,.012),3679803,.07*x,1.88,.177]),p.push([u(.056,.14,.071),n,.17*x,1.92,.07]);["wide_hat","scholar_cap","turban"].includes(o)?p.push([d(.18,.38,.16),t,0,2.15,0]):p.push([d(.21,.22,.042),e,0,2.024,-.028]),h(p);function M(x,g){const v=h(g?[[d(.084,.062,.53),s,0,-.23,0],[d(.078,.076,.065),e,0,-.49,0],[u(.06,.09,.06),r,0,-.56,0]]:[[d(.09,.063,.86),t,0,-.44,0],[u(.087,.083,.14),3548728,0,-.85,.035]]);return v.position.set(x*(g?.274:.115),g?1.56:.93,0),v}return{group:c,leftArm:M(-1,!0),rightArm:M(1,!0),leftLeg:M(-1,!1),rightLeg:M(1,!1)}}function wn(s,t,e,n,i=18,r=8,o=.56){Nn&&(i=Math.min(i,9),r=Math.min(r,5));const a=new en(s),c=new qe(a,i,1,r,!1),l=c.attributes.position,h=a.computeFrenetFrames(i,!1),u=new R,d=new R;for(let f=0;f<=i;f++){const p=f/i;a.getPointAt(p,u);const M=p<.32?t+(e-t)*(p/.32):e*Math.pow(1-(p-.32)/.68,.85)+n*((p-.32)/.68),x=h.normals[f],g=h.binormals[f];for(let v=0;v<=r;v++){const m=f*(r+1)+v,_=v/r*Math.PI*2,T=-Math.cos(_)*M*1.24,w=Math.sin(_)*M*o;d.copy(u).addScaledVector(x,T).addScaledVector(g,w),l.setXYZ(m,d.x,d.y,d.z)}}return c.computeVertexNormals(),c}function o1(){const s=new le(.208,36,32),t=s.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),i=t.getY(e),r=t.getZ(e);if(r*=.94,i*=1.04,i<-.015){const o=Math.min(1,(-i-.015)/.195),a=Math.pow(o,1.35);r*=1-a*.34,n*=1-a*.16,n>0&&(n+=Math.sin(o*Math.PI)*.012),i-=a*.018}if(n>.06&&i<.01&&i>-.11){const o=Math.abs(Math.abs(r)-.095);if(o<.06){const a=Math.cos(o/.06*Math.PI*.5)*.008;n+=a,r+=Math.sign(r)*a*.6}}if(n>.14&&Math.abs(r)<.026&&i<.015&&i>-.068){const o=1-Math.abs(r)/.026,a=Math.sin((i+.068)/.083*Math.PI);n+=o*a*.019}t.setXYZ(e,n,i,r)}return s.computeVertexNormals(),s}function a1(s,t,e=!1){const n=new bt,i=new Ye;i.moveTo(-.026,0),i.quadraticCurveTo(-.036,-.03,-.032,-.065),i.quadraticCurveTo(0,-.078,.032,-.065),i.quadraticCurveTo(.036,-.03,.026,0),i.closePath();const r=new nn(i,{depth:.024,bevelEnabled:!0,bevelThickness:.008,bevelSize:.007,bevelSegments:2});r.translate(0,0,-.012);const o=new P(r,t);e&&Xe(o,.004),n.add(o),[-.022,-.007,.008,.022].forEach((c,l)=>{const h=l===1||l===2?.056:.048,u=wn([new R(c,-.064,0),new R(c,-.064-h*.55,.012),new R(c*.9,-.064-h,.026)],.0078,.0068,.0042,6,5,.9);n.add(new P(u,s))});const a=wn([new R(.028,-.024,.01),new R(.045,-.045,.024),new R(.038,-.068,.034)],.0085,.0072,.0045,6,5,.9);return n.add(new P(a,s)),n}function l2(s){const t=new ff,e=Cl({...s,isHero:!1}),n=Cl({...s,isHero:!0});return t.addLevel(n.group,0),t.addLevel(e.group,Nn?14:25,.12),t.userData.halo=n.group.userData.halo,{group:t}}function Cl({primaryColor:s=16106818,accentColor:t=2499359,capeColor:e=2367516,trimColor:n=15251784,hairColor:i="#e4e8f0",eyeColor:r="#f5b82e",skinTone:o="#fce1cc",isLightTribe:a=!1,isFemale:c=!1,isHero:l=!0,motif:h="geometric",silhouette:u="coat",shoulder:d="pauldron",headgear:f="circlet",elementStoneTex:p=null,showStone:M=!1,separateClothes:x=!1,elementHexStr:g="#f5c542"}){const v=new bt;if(!l)return r1({primaryColor:s,accentColor:t,trimColor:n,hairColor:i,skinTone:o,isFemale:c,headgear:f,silhouette:u});const m=l,_=wl(s,n,t,h),T=wl(t,n,1183770,h),w=Jg(i),b=mn({color:16777215,map:_,rimColor:s,rimStrength:.45}),E=mn({color:16777215,map:T,rimColor:n,rimStrength:.34}),S=mn({color:n,isMetal:!0}),y=mn({color:16777215,map:w,isHair:!0,rimColor:16775398,rimStrength:.52}),C=mn({color:new Ct(o),isSkin:!0,rimColor:16770262,rimStrength:.32}),z=new In({color:s,emissive:s,emissiveIntensity:1.05,roughness:.08,metalness:.12,clearcoat:1}),F=(I,O=.0072,G=2234916)=>(m&&(!Nn||O>=.006)&&Xe(I,O,G),I),H=c?[new $(.056,-.5),new $(.072,-.34),new $(.094,-.14),new $(.092,0)]:[new $(.066,-.5),new $(.086,-.34),new $(.104,-.14),new $(.102,0)],j=new ln(H,22),J=[new $(.048,-.92),new $(.054,-.82),new $(.08,-.66),new $(.084,-.54),new $(.092,-.47),new $(.076,-.45)],it=new ln(J,22),Z=new Ye;Z.moveTo(-.048,-.05),Z.quadraticCurveTo(-.056,.04,-.042,.14),Z.quadraticCurveTo(0,.21,.042,.14),Z.quadraticCurveTo(.056,.04,.048,-.05),Z.quadraticCurveTo(0,-.08,-.048,-.05);const xt=new nn(Z,{depth:.058,bevelEnabled:!0,bevelThickness:.016,bevelSize:.012,bevelSegments:2,curveSegments:5});xt.rotateX(Math.PI/2);const St=I=>{const O=new bt;O.position.set(I*(c?.118:.142),1,0);const G=F(new P(j,c?C:E),.006);G.castShadow=!0,O.add(G);const nt=new P(new jt(c?.086:.096,.011,8,22),S);nt.rotation.x=Math.PI/2+I*.12,nt.position.y=-.22,O.add(nt);const _t=new P(new oe(.062,1),S);_t.scale.set(.85,1.35,.52),_t.position.set(0,-.49,.048),O.add(_t);const Bt=F(new P(it,E),.0065);Bt.castShadow=!0;const kt=new bt;kt.position.y=-.48,O.userData.shin=kt,O.add(kt),Bt.position.y=.48,kt.add(Bt);const Ht=new P(new jt(.088,.015,10,24),S);Ht.rotation.x=Math.PI/2,Ht.position.y=-.49,O.add(Ht);const he=F(new P(xt,E),.005);he.position.set(0,-.445,.01),he.castShadow=!0,kt.add(he);const we=new P(new Rt(.036,.028,.05,10),S);return we.position.set(0,-.495,-.025),kt.add(we),O},At=St(-1),Wt=St(1);v.add(At,Wt);const Jt=x?new bt:null,X=c?[new $(.165,.98),new $(.195,1.07),new $(.128,1.26),new $(.188,1.48),new $(.196,1.59),new $(.128,1.71)]:[new $(.175,.98),new $(.205,1.09),new $(.164,1.27),new $(.228,1.5),new $(.246,1.63),new $(.145,1.72)],ot=F(new P(new ln(X,30),b),.0075);ot.scale.set(1.06,1,.78),ot.castShadow=!0,v.add(ot),[-1,1].forEach(I=>{const O=[new R(I*.11,1.7,.07),new R(I*(c?.13:.16),1.54,.16),new R(I*.04,1.32,.17),new R(I*.09,1.12,.17)],G=new P(wn(O,.032,.036,.024,16,8,.45),E),nt=new P(wn(O,.011,.012,.009,14,6,.7),S);nt.position.z=.012,v.add(G,nt)});const ht=F(new P(new jt(c?.185:.215,.048,12,28),E),.006);ht.rotation.x=Math.PI/2+.18,ht.scale.set(1.12,.88,.85),ht.position.set(0,1.68,-.01),v.add(ht);const mt=new P(new jt(.056,.012,8,22),S);mt.position.set(0,1.55,c?.175:.205);const Ot=new P(new oe(.048,1),z);Ot.scale.set(.88,1.25,.5),Ot.position.set(0,1.55,c?.18:.21),v.add(mt,Ot);const Qt=new P(new jt(c?.155:.182,.034,12,28),S);Qt.rotation.x=Math.PI/2,Qt.scale.set(1.06,.8,1),Qt.position.y=1.15,v.add(Qt);const Dt=new P(new oe(.058,1),z);Dt.scale.set(.85,1.22,.45),Dt.position.set(0,1.15,c?.165:.195),v.add(Dt),[-1,1].forEach(I=>{const O=[new R(I*.16,1.13,.06),new R(I*.24,.86,.1),new R(I*.26,.54,.04)],G=new P(wn(O,.034,.044,.012,14,6,.25),b),nt=new P(new le(.022,10,10),S);nt.position.set(I*.26,.53,.04),v.add(G,nt)});const re=b.clone();re.side=ce;const ft=c||u==="petal_dress"||u==="flowing_robe"||u==="royal_regalia",ut=ft?[0,1.05,2.1,3.14,4.19,5.24]:[.85,1.65,3.14,4.63,5.43],U=u==="flowing_robe"||u==="royal_regalia"?.86:u==="petal_dress"?.56:u==="haori"?.62:.66;if(ut.forEach((I,O)=>{const G=u==="petal_dress"?.27:ft?.25:.27,nt=U,_t=new Me(G,nt,5,8);_t.translate(0,-nt/2,0);const Bt=_t.attributes.position;for(let he=0;he<Bt.count;he++){const we=Bt.getX(he),un=Bt.getY(he),En=Math.abs(un)/nt,Dn=u==="petal_dress"?.78:u==="flowing_robe"?.52:.64;Bt.setX(he,we*(.68+En*Dn)),Bt.setZ(he,En*(ft?.21:.14)+Math.sin(we/G*Math.PI*3)*.028*En),En>.8&&Bt.setY(he,un-(1-Math.abs(we/(G*.6)))*(u==="petal_dress"?.1:.06))}_t.computeVertexNormals();const kt=new P(_t,O%2===0?re:E);kt.material.side=ce;const Ht=c?.16:.185;kt.position.set(Math.sin(I)*Ht,1.13,Math.cos(I)*Ht*.85),kt.rotation.y=I,kt.castShadow=!0,v.add(kt)}),u==="nomad_poncho"||d==="desert_scarf"){const I=new P(new He(.42,.36,12,1,!0),b.clone());I.material.side=ce,I.position.set(0,1.54,0),I.scale.set(1.06,1,.86),v.add(I)}if(d==="vine_mantle")[-1,1].forEach(I=>{for(let O=0;O<3;O++){const G=new P(new le(.1,10,8),O%2===0?b:S);G.scale.set(1.4,.32,.85),G.position.set(I*(.24+O*.03),1.66-O*.04,(O-1)*.06),G.rotation.z=-I*(.35+O*.15),v.add(G)}});else if(d==="coral_shawl"){const I=new P(new jt(.34,.045,8,28),mn({color:n,rimColor:14742270,rimStrength:.7,transparent:!0,opacity:.82}));I.rotation.x=Math.PI/2-.15,I.position.set(0,1.58,-.02),v.add(I)}else d==="flame_collar"?[-1,1].forEach(I=>{const O=new P(new He(.1,.32,5),S);O.position.set(I*.25,1.78,-.06),O.rotation.z=-I*.55,O.rotation.x=-.25,v.add(O)}):d==="royal_cape"?[-1,1].forEach(I=>{const O=new P(new te(.18,.06,.16),S);O.position.set(I*.27,1.71,0),O.rotation.z=-I*.22,v.add(O)}):[-1,1].forEach(I=>{const O=new bt;O.position.set(I*(c?.24:.295),1.64,0);for(let G=0;G<2;G++){const nt=F(new P(new le(.125-G*.012,m?18:10,m?12:8,0,Math.PI*2,0,Math.PI*.48),G===0?S:E),.0055);nt.scale.set(1.16,.72,1),nt.position.set(I*G*.024,-G*.048,0),nt.rotation.z=-I*(.36+G*.14),nt.castShadow=!0,O.add(nt)}v.add(O)});const Nt=new Me(.8,1.36,20,18);Nt.translate(0,-.68,0);const lt=Nt.attributes.position;for(let I=0;I<lt.count;I++){const O=Math.abs(lt.getY(I))/1.36,G=lt.getX(I);if(lt.setX(I,G*(.62+O*.64)),lt.setZ(I,Math.sin(G*31)*(.016+.025*O)-.1*O+G*G*.42),O>.82){const nt=Math.max(0,1-Math.abs(G)/.17)*(O-.82)*1.48;lt.setY(I,lt.getY(I)+nt)}}Nt.computeVertexNormals();const Pt=s1(e,t,n,h),gt=mn({color:16777215,map:Pt,rimColor:s,rimStrength:.35,side:ce}),zt=new P(Nt,gt);if(zt.position.set(0,1.67,-.24),zt.rotation.x=.08,zt.castShadow=!0,zt.userData.basePos=Nt.attributes.position.array.slice(),v.add(zt),Jt){for(const I of v.children.slice())I!==At&&I!==Wt&&Jt.add(I);Je(Jt,[zt]),v.add(Jt)}const Mt=[new $(.038,-.57),new $(.056,-.44),new $(.046,-.3),new $(.06,-.12),new $(.058,0)],N=new ln(Mt,20),A=I=>{const O=new bt;O.position.set(I*(c?.25:.305),1.61,0);const G=F(new P(N,b),.0055);G.castShadow=!0,O.add(G);const nt=new P(new Rt(.052,.082,.14,18,1,!0),E.clone());nt.material.side=ce,nt.position.y=-.38,O.add(nt);const _t=new P(new jt(.058,.012,8,20),S);_t.rotation.x=Math.PI/2,_t.position.y=-.32,O.add(_t);const Bt=F(new P(new Rt(.046,.038,.16,16),E),.0045);Bt.position.y=-.5,O.add(Bt);const kt=m?a1(C,E,!0):new P(new le(.044,8,8),C);return kt.position.y=m?-.57:-.6,m&&I<0&&(kt.scale.x=-1),O.add(kt),O},K=A(-1),ct=A(1);v.add(K,ct);const at=F(new P(new Rt(.055,.068,.15,16),C),.004);at.position.y=1.75,v.add(at);const tt=new bt;tt.position.set(0,1.98,0);const wt=qg({skinTone:o,eyeColor:r,hairColor:i}),vt=mn({color:16777215,map:wt,isSkin:!0,rimColor:16767432,rimStrength:.16}),Tt=m?o1():new le(.205,16,14),Kt=F(new P(Tt,vt),.0068,3876390);Kt.rotation.y=-Math.PI/2,Kt.castShadow=!0,tt.add(Kt),m&&[-1,1].forEach(I=>{const O=new P(new le(.032,10,8),C);O.scale.set(.42,1.25,.72),O.position.set(I*.194,-.015,-.015),O.rotation.z=I*.18,tt.add(O)});const dt=F(new P(new le(.226,m?28:14,m?22:12,0,Math.PI*2,0,Math.PI*.52),y),.007,2366764);dt.position.set(0,.058,-.022),dt.rotation.x=-.34,dt.castShadow=!0,tt.add(dt);const It=new P(new le(.225,m?22:12,m?18:10,Math.PI,Math.PI,Math.PI*.25,Math.PI*.54),y);It.position.set(0,.012,-.014),It.scale.z=1.08,tt.add(It);const Vt=[{x0:-.09,x1:-.17,x2:-.21,y2:-.01,z2:.14,r:.038},{x0:-.06,x1:-.12,x2:-.155,y2:.045,z2:.18,r:.034},{x0:-.03,x1:-.065,x2:-.085,y2:.082,z2:.2,r:.032},{x0:-.005,x1:-.015,x2:-.022,y2:.088,z2:.208,r:.024},{x0:.012,x1:.028,x2:.045,y2:.085,z2:.205,r:.03},{x0:.04,x1:.082,x2:.115,y2:.068,z2:.195,r:.034},{x0:.07,x1:.135,x2:.175,y2:.032,z2:.175,r:.035},{x0:.095,x1:.175,x2:.21,y2:-.015,z2:.135,r:.038},{x0:0,x1:.04,x2:.095,y2:.305,z2:.01,r:.018,isAhoge:!0}];(m?Vt:[Vt[1],Vt[4],Vt[6]]).forEach(I=>{const O=I.isAhoge?[new R(0,.24,.02),new R(.02,.31,.02),new R(I.x2,I.y2,I.z2)]:[new R(I.x0,.215,.055),new R(I.x1-.024,.16,.18),new R(I.x2,I.y2-.035,I.z2+.009)],G=wn(O,I.r,I.r*1.19,.001,m?14:7,m?7:5,.48);tt.add(F(new P(G,y),.0042,2366764))});for(let I=0;I<11;I++){const O=Math.PI*I/10,G=Math.cos(O),nt=-Math.sin(O),_t=.13+Math.sin(O)*.08+I%3*.026,Bt=[new R(.09*G,.24,.12*nt),new R(.194*G,.13,.214*nt),new R(.218*G,-.01,.24*nt),new R(.19*G+.015,-_t,.21*nt-.04)];tt.add(new P(wn(Bt,.053,.055,.002,9,6,.6),y))}const k=m?[0,1]:[0];[-1,1].forEach(I=>{const O=c?-.44:-.22;k.forEach(G=>{const nt=wn([new R(I*(.125+G*.02),.165,.02-G*.04),new R(I*(.218+G*.015),.01,.085-G*.04),new R(I*(.205+G*.01),O*(.55+G*.1),.11-G*.04),new R(I*(.155+G*.02),O*(1+G*.18),.075-G*.05)],.044-G*.006,.04-G*.005,.004,m?16:8,m?7:5,.5);tt.add(F(new P(nt,y),.0045,2366764))})});const V=new bt;V.position.set(0,.03,-.205);const Y=new P(new jt(.058,.016,8,16),S),Q=new P(new oe(.036,1),z);Q.position.set(0,0,-.02),V.add(Y,Q);const D=m?c?7:5:2;for(let I=0;I<D;I++){const O=(I-(D-1)/2)/((D-1)/2||1),G=O*(c?.18:.14),nt=(c?.76:.43)-Math.abs(O)*.16,_t=-.08-(1-Math.abs(O))*.06,Bt=wn([new R(G*.25,.03,0),new R(G*.92,-nt*.34,_t),new R(G*1.18,-nt*.68,_t-.05),new R(G*.88,-nt,_t+.04)],.054,.05,.005,m?18:8,m?7:5,.48),kt=F(new P(Bt,y),.0048,2366764);kt.castShadow=!0,V.add(kt)}if(tt.add(V),f==="stone_crown"){const I=new P(new jt(.22,.018,8,24),S);I.rotation.x=Math.PI/2-.12,I.position.set(0,.16,0);const O=new P(new oe(.055,0),z);O.scale.set(.65,1.8,.5),O.position.set(0,.23,.2),tt.add(I,O)}else if(f==="leaf_wreath"){const I=mn({color:3462041,rimColor:14285213,rimStrength:.55}),O=new P(new jt(.225,.022,8,24),I);O.rotation.x=Math.PI/2-.16,O.position.set(0,.15,0),tt.add(O);for(let G=0;G<5;G++){const nt=-.8+G*.4,_t=new P(new le(.032,8,8),G%2===0?z:S);_t.position.set(Math.sin(nt)*.23,.17,Math.cos(nt)*.23),tt.add(_t)}}else if(f==="wide_hat"){const I=new P(new Rt(.42,.44,.03,20),b);I.position.set(0,.18,-.02);const O=new P(new He(.23,.26,16),E);O.position.set(0,.31,-.02),tt.add(I,O)}else if(f==="pearl_tiara"){const I=new P(new jt(.215,.015,8,24,Math.PI),S);I.rotation.x=Math.PI/2-.35,I.position.set(0,.16,.02),tt.add(I),[-.1,0,.1].forEach((O,G)=>{const nt=new P(new le(G===1?.038:.026,10,10),new Lt({color:16317439,roughness:.08}));nt.position.set(O,.22+(G===1?.02:0),.18),tt.add(nt)})}else if(f==="sailor_beret"){const I=new P(new Rt(.25,.21,.12,18),b);I.position.set(.03,.22,-.01),I.rotation.z=-.18;const O=new P(new oe(.036,0),S);O.position.set(.08,.21,.2),tt.add(I,O)}else if(f==="phoenix_plume"){const I=new P(new jt(.218,.016,8,22),S);I.rotation.x=Math.PI/2-.15,I.position.set(0,.15,0),[-1,1].forEach(O=>{const G=new P(new He(.045,.32,6),z);G.position.set(O*.2,.24,.04),G.rotation.z=-O*.55,G.rotation.x=-.35,tt.add(G)}),tt.add(I)}else if(f==="oni_band"){const I=new P(new jt(.216,.024,8,22),E);I.rotation.x=Math.PI/2-.1,I.position.set(0,.14,0);const O=new P(new te(.11,.055,.03),S);O.position.set(0,.14,.21),tt.add(I,O)}else if(f==="turban"||f==="desert_hood"){const I=new P(new jt(.21,.068,10,22),b);I.rotation.x=Math.PI/2-.12,I.position.set(0,.17,-.01);const O=new P(new oe(.044,1),z);O.position.set(0,.19,.24),tt.add(I,O)}else if(f==="sun_crown"){const I=new P(new Rt(.22,.2,.09,16),S);I.position.set(0,.21,0),tt.add(I);for(let O=0;O<6;O++){const G=O/6*Math.PI*2,nt=new P(new He(.034,O===0?.22:.14,4),S);nt.position.set(Math.sin(G)*.2,.3,Math.cos(G)*.2),tt.add(nt)}}else if(f==="scholar_cap"){const I=new P(new Rt(.19,.2,.09,14),E);I.position.set(0,.21,-.01);const O=new P(new te(.42,.025,.42),E);O.position.set(0,.26,-.01),O.rotation.y=Math.PI/4;const G=new P(new Rt(.012,.018,.18,6),S);G.position.set(.2,.17,.08),tt.add(I,O,G)}else if(f==="circlet"){const I=new P(new jt(.216,.013,8,28,Math.PI*.88),S);I.rotation.x=Math.PI/2-.26,I.rotation.z=Math.PI*.06,I.position.set(0,.152,.008);const O=new P(new oe(.034,1),z);O.scale.set(.85,1.35,.5),O.position.set(.14,.14,.14),tt.add(I,O)}if(v.add(tt),a){const I=new bt;I.position.set(0,2.04,-.36);const O=new P(new jt(.62,.026,12,48),new Lt({color:16773299,emissive:16106818,emissiveIntensity:1.9,metalness:.85})),G=new P(new jt(.42,.016,10,36),new Lt({color:16777215,emissive:16770181,emissiveIntensity:2.1}));I.add(O,G),v.add(I),v.userData.halo=I}const rt=M||p?wh(g,.2):null;rt&&(rt.position.set(-.72,1.92,-.05),v.add(rt));for(const I of[At,Wt])Je(I.userData.shin),Je(I,[I.userData.shin]);for(const I of[K,ct,V])Je(I);return Je(v,[Jt,At,Wt,K,ct,V,rt,zt,v.userData.halo]),{group:v,landOutfit:Jt,leftLeg:At,rightLeg:Wt,leftArm:K,rightArm:ct,cape:zt,ponytailPivot:V,stoneOrb:rt}}function h2(s,{fireStone:t=!0}={}){const e=new bt,n=Qg(s.weaponClass==="staff"?6045222:s.weaponClass==="hammer"?7030568:2499628,s.colorHex),i=new In({color:s.colorHex,emissive:s.colorHex,emissiveIntensity:1.25,roughness:.06,metalness:.14,clearcoat:1,clearcoatRoughness:.04}),r=new ie({color:s.colorHex,transparent:!0,opacity:.28,blending:pe,depthWrite:!1,side:ce}),o=new Lt({color:15911262,roughness:.18,metalness:.94}),a=new Lt({map:n,roughness:.28,metalness:.82});if(s.weaponClass==="sword"){const c=[new $(.01,-.3),new $(.056,-.23),new $(.032,-.16),new $(.038,-.02),new $(.032,.16),new $(.062,.22)],l=new P(new ln(c,22),a);Xe(l,.005),e.add(l);const h=[];for(let T=0;T<=24;T++){const w=T/24,b=w*Math.PI*8;h.push(new R(Math.cos(b)*.038,-.15+w*.3,Math.sin(b)*.038))}e.add(new P(new qe(new en(h),32,.006,6,!1),o));const u=new P(new oe(.078,1),o);u.scale.set(.9,1.45,.72),u.position.y=-.3,Xe(u,.005),e.add(u);const d=new Ye;d.moveTo(0,-.07),d.bezierCurveTo(.16,-.06,.3,.02,.42,.22),d.bezierCurveTo(.28,.14,.18,.13,.08,.14),d.lineTo(0,.2),d.lineTo(-.08,.14),d.bezierCurveTo(-.18,.13,-.28,.14,-.42,.22),d.bezierCurveTo(-.3,.02,-.16,-.06,0,-.07);const f=new nn(d,{depth:.048,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelSegments:4});f.translate(0,.2,-.024);const p=new P(f,o);Xe(p,.0055),e.add(p);const M=new P(new oe(.095,1),i);M.scale.set(.82,1.32,.62),M.position.y=.27,e.add(M);const x=new Ye;x.moveTo(0,0),x.bezierCurveTo(.135,.08,.125,.42,.095,.78),x.lineTo(.118,.84),x.bezierCurveTo(.105,1.15,.072,1.42,0,1.66),x.bezierCurveTo(-.072,1.42,-.105,1.15,-.118,.84),x.lineTo(-.095,.78),x.bezierCurveTo(-.125,.42,-.135,.08,0,0);const g=new nn(x,{depth:.024,bevelEnabled:!0,bevelThickness:.024,bevelSize:.02,bevelSegments:4});g.translate(0,.26,-.012);const v=new P(g,a);v.castShadow=!0,Xe(v,.006,1840656),e.add(v);const m=new P(g,r);m.scale.set(1.18,1.04,1.5),m.position.y=-.02,e.add(m);const _=new P(new Rt(.016,.028,1.24,12),i);_.scale.set(1.15,1,2.4),_.position.y=1.02,e.add(_);for(let T=0;T<4;T++){const w=new P(new oe(.044,1),T%2===0?o:i);w.scale.set(.65,1.65,.65);const b=T*1.65;w.position.set(Math.cos(b)*.19,.92+T*.2,Math.sin(b)*.07),w.rotation.z=Math.cos(b)*.22,e.add(w)}}else if(s.weaponClass==="staff"){const c=mn({color:8147764,map:n,rimColor:4906624,rimStrength:.4}),l=mn({color:3462041,emissive:1409085,emissiveIntensity:.65,rimColor:15531211,rimStrength:.65,side:ce});for(let f=0;f<2;f++){const p=[];for(let x=0;x<=22;x++){const g=x/22,v=g*Math.PI*4+f*Math.PI,m=.028*Math.sin(g*Math.PI)+.006;p.push(new R(Math.cos(v)*m,-.32+g*2.02,Math.sin(v)*m))}const M=new P(new qe(new en(p),36,f===0?.032:.019,10,!1),f===0?c:o);Xe(M,.0045),e.add(M)}[-1,1].forEach(f=>{const p=new en([new R(0,1.64,0),new R(f*.26,1.76,.05),new R(f*.34,2.04,-.02),new R(f*.14,2.28,.03),new R(0,2.4,0)]),M=new P(new qe(p,30,.028,10,!1),o);Xe(M,.0045),e.add(M);for(let g=0;g<4;g++){const v=new Ye;v.moveTo(0,0),v.bezierCurveTo(.07,.05,.08,.14,0,.2),v.bezierCurveTo(-.08,.14,-.07,.05,0,0);const m=new nn(v,{depth:.009,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004}),_=new P(m,g%2===0?l:o);_.position.set(f*(.2+g*.055),1.78+g*.15,(g%2-.5)*.03),_.rotation.z=-f*(.55+g*.24),e.add(_)}const x=wn([new R(f*.12,1.66,0),new R(f*.2,1.42,.06),new R(f*.15,1.18,-.02)],.022,.018,.003,12,6,.35);e.add(new P(x,l))});const h=new P(new jt(.24,.012,8,32),i);h.position.y=2.02;const u=new P(new oe(.16,1),i);u.scale.set(.75,1.55,.75),u.position.y=2.02;const d=new P(new le(.26,16,14),r);d.position.y=2.02,e.add(h,u,d)}else if(s.weaponClass==="trident"){const c=new P(new Rt(.032,.04,2.05,18),o);c.position.y=.7,Xe(c,.0045);const l=[];for(let x=0;x<=26;x++){const g=x/26,v=g*Math.PI*5;l.push(new R(Math.cos(v)*.052,-.15+g*1.75,Math.sin(v)*.052))}e.add(new P(new qe(new en(l),36,.012,8,!1),i));const h=new P(new oe(.08,1),i);h.scale.set(.7,1.9,.7),h.position.y=-.38,e.add(c,h);const u=new Ye;u.moveTo(0,0),u.bezierCurveTo(.11,.16,.1,.44,.05,.68),u.lineTo(0,.98),u.lineTo(-.05,.68),u.bezierCurveTo(-.1,.44,-.11,.16,0,0);const d=new nn(u,{depth:.026,bevelEnabled:!0,bevelThickness:.02,bevelSize:.015,bevelSegments:4});d.translate(0,1.72,-.013);const f=new P(d,i);Xe(f,.005,799838),e.add(f);const p=new P(d,r);p.scale.set(1.25,1.06,1.5),p.position.y=-.05,e.add(p),[-1,1].forEach(x=>{const g=new Ye;g.moveTo(0,0),g.bezierCurveTo(x*.28,.04,x*.42,.28,x*.28,.76),g.bezierCurveTo(x*.22,.48,x*.16,.26,0,.15);const v=new nn(g,{depth:.022,bevelEnabled:!0,bevelThickness:.015,bevelSize:.011,bevelSegments:3});v.translate(0,1.66,-.011);const m=new P(v,i);Xe(m,.005,799838),e.add(m);const _=new P(new le(.054,18,16),new In({color:16317439,roughness:.06,clearcoat:1}));_.position.set(x*.15,1.72,.032),e.add(_)});const M=new P(new oe(.125,1),i);M.scale.set(.85,1.38,.62),M.position.y=1.68,e.add(M)}else if(s.weaponClass==="bow"){if(e.name=t?"thai-duong-than-cung":"xich-phuong-cung",!t){const M=new Lt({color:10562345,metalness:.26,roughness:.42});for(const m of[-1,1]){const _=new en([new R(0,0,0),new R(.17,m*.42,0),new R(.11,m*.72,0),new R(-.12,m*1.02,0)]);e.add(new P(new qe(_,18,.048,8),M));for(let T=0;T<3;T++){const w=new P(new oe(.14),T===0?o:M);w.position.set(.21-T*.04,m*(.53+T*.15),0),w.scale.set(.42,1.6,.32),w.rotation.z=-m*.52,e.add(w)}}const x=new P(new Rt(.009,.009,2.04,5),o);x.position.x=-.12;const g=new P(new Rt(.065,.065,.36,10),a),v=new P(new jt(.11,.022,6,20),o);return v.position.x=.12,e.add(g,x,v),Je(e)}const c=new Lt({color:16747520,emissive:16726784,emissiveIntensity:1.6,roughness:.16});[-1,1].forEach(M=>{const x=new en([new R(.02,M*.06,0),new R(.32,M*.38,0),new R(.24,M*.8,0),new R(-.08,M*1.12,0)]),g=new P(new qe(x,32,.048,12,!1),a);Xe(g,.005);const v=new P(new qe(x,32,.026,10,!1),o);v.position.x=.018,e.add(g,v);for(let m=0;m<4;m++){const _=new Ye;_.moveTo(0,0),_.bezierCurveTo(.14,M*.1,.12,M*.26,.03,M*.38),_.bezierCurveTo(-.04,M*.22,-.03,M*.1,0,0);const T=new nn(_,{depth:.014,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008}),w=new P(T,m>=2?c:o);w.position.set(.28-m*.075,M*(.24+m*.22),-.007),w.rotation.z=M*(-.38+m*.16),Xe(w,.004,3870470),e.add(w)}});const l=wh(16721932,.24);l.name="thai-duong-viem-tinh",l.position.set(.22,.08,0);const h=new P(new jt(.16,.015,8,28),o);h.position.set(.22,.08,0);const u=new P(new Rt(.012,.012,2.22,8),c);u.position.set(-.08,0,0);const d=new P(new Rt(.016,.016,1.04,10),c);d.rotation.z=Math.PI/2,d.position.set(.38,0,0);const f=new P(new oe(.075,1),i);f.scale.set(2.2,.9,.55),f.position.set(.94,0,0);const p=new P(new le(.15,14,12),r);return p.scale.set(2.2,.8,.8),p.position.set(.86,0,0),e.add(l,h,u,d,f,p),Je(e,[l])}else if(s.weaponClass==="hammer"){const c=[new $(.01,-.38),new $(.08,-.29),new $(.044,-.18),new $(.05,.56),new $(.045,1.12),new $(.084,1.25),new $(.058,1.34)],l=new P(new ln(c,22),a);Xe(l,.005),e.add(l);const h=new P(new jt(.088,.022,10,22),o);h.position.y=-.38,e.add(h);const u=[new $(.01,-.52),new $(.26,-.52),new $(.34,-.42),new $(.33,-.18),new $(.36,-.14),new $(.36,.14),new $(.33,.18),new $(.34,.42),new $(.26,.52),new $(.01,.52)],d=new P(new ln(u,8),new Lt({map:n,color:13210204,roughness:.48,metalness:.34}));d.rotation.z=Math.PI/2,d.position.y=1.5,d.castShadow=!0,Xe(d,.007,2824460),e.add(d),[-.31,0,.31].forEach((p,M)=>{const x=new P(new Rt(M===1?.375:.352,M===1?.375:.352,M===1?.26:.11,8),o);x.rotation.z=Math.PI/2,x.position.set(p,1.5,0),Xe(x,.005,2824460),e.add(x)}),[-1,1].forEach(p=>{const M=new P(new oe(.165,1),i);M.scale.set(1,1.18,.48),M.position.set(0,1.5,p*.365),e.add(M)});const f=mn({color:2077621,rimColor:11006928,rimStrength:.5});[-1,1].forEach(p=>{const M=wn([new R(p*.04,1.16,0),new R(p*.18,1,p*.08),new R(p*.25,.78,.02),new R(p*.2,.62,-.06)],.032,.028,.005,16,7,.32);e.add(new P(M,f))})}return Je(e)}const cn=R,ys=2*Math.PI;function Ss(s){const t=[],e=[],n=[],i=Nn?10:17,r=new Ct,o=new Ct(11800613),a=new Ct(16732176),c=new Ct(16760354),l=new Ct(16774310),h=new be,u=new P(h,new Lt({vertexColors:!0,side:ce,emissive:5703685,roughness:.42,metalness:.14}));return s.add(u),{add(d,f,p,M,x=0,g=0){const v=new Ya(new cn(...d),new cn(...f),new cn(...p)),m=[-1,-.91,-.28,-.06,0,.06,.46,.95,1],_=t.length/3;for(let T=0;T<=i;T++){const w=T/i,b=v.getPoint(w),E=v.getTangent(w),S=new cn(E.z,g,-E.x).normalize(),y=M*(.02+Math.sin(Math.PI*Math.pow(w,1.12))**.7);for(let C=0;C<m.length;C++){const z=m[C],F=Math.abs(z),H=b.clone().addScaledVector(S,y*z);if(H.y+=y*(.32-.51*F),F===1&&T%3===0&&w<.85&&H.addScaledVector(E,-.048),t.push(...H.toArray()),r.copy(o).lerp(a,Math.max(0,.48-.36*F+x*.39)),r.lerp(c,Math.min(1,x*.57+Math.pow(w,4))).multiplyScalar(.56+.44*Math.sin(w*2.1)),(F===1||z===0)&&r.lerp(l,.3+.54*w),T===i&&r.copy(l),e.push(...r.toArray()),T<i&&C<m.length-1){const j=_+T*m.length+C,J=j+m.length;n.push(j,J,j+1,J,J+1,j+1)}}}},finish(){h.setAttribute("position",new qt(t,3)),h.setAttribute("color",new qt(e,3)),h.setIndex(n),h.computeVertexNormals()}}}function c1(){const s=new bt;s.name="fire-phoenix";const t=new Lt({color:16757536,emissive:13190916,metalness:.45,roughness:.27}),e=new Lt({color:14032915,emissive:8393473,roughness:.44}),n=new ie({color:16775101}),i=new Lt({color:2164759,roughness:.2}),r=new le(1,18,12);function o(f,p,M,x,g,v,m,_){const T=new P(r,p);return T.position.set(M,x,g),T.scale.set(v,m,_),f.add(T),T}o(s,e,0,0,0,.45,.43,1.15),o(s,t,0,-.11,.43,.36,.37,.74).rotation.x=-.25;const a=new en([new cn(0,.03,.55),new cn(0,.26,.87),new cn(0,.6,1.01),new cn(0,.71,1.34)]);s.add(new P(new qe(a,18,.231,14),t));const c=Ss(s),l=new bt;l.position.set(0,.72,1.36),s.add(l),o(l,e,0,0,0,.288,.306,.418),o(l,t,0,.095,.116,.252,.21,.31);const h=Ss(l);for(let f=-2;f<=2;f++){const p=f/2;h.add([p*.15,.18,.12],[p*.27,.24,-.82],[p*.41,.85-.38*Math.abs(p),-1.52+.34*Math.abs(p)],.086,1-Math.abs(p)*.44)}h.finish();for(const[f,p]of[[[[0,.014,.27],[0,.05,.52],[0,.015,.69],[0,-.18,.745]],.145],[[[0,-.12,.24],[0,-.15,.46],[0,-.09,.67]],.099]]){const M=new en(f.map(v=>new cn(...v))),x=new qe(M,12,p,10),g=x.attributes.position;for(let v=0;v<=12;v++){const m=M.getPointAt(v/12);for(let _=0;_<=10;_++){const T=v*11+_,w=new cn().fromBufferAttribute(g,T).lerp(m,(v/12)**1.65);g.setXYZ(T,w.x,w.y,w.z)}}x.computeVertexNormals(),l.add(new P(x,t))}const u=[];for(const f of[-1,1]){o(l,i,.22*f,.042,.217,.071,.078,.135).rotation.x=.29,o(l,n,.268*f,.042,.231,.036,.056,.085),o(l,i,.29*f,.044,.258,.021,.044,.025),o(l,n,.3*f,.069,.275,.012,.016,.015),o(l,t,.255*f,.138,.064,.043,.042,.29).rotation.x=.32;for(let v=0;v<7;v++){const m=v/6;c.add([f*.18,.56-m*.42,1.1-m*.61],[f*.37,.76-m*.5,.76-m*.75],[f*(.41+.29*m),.35-m*.37,-.18-m*1.05],.12,1-m,f*.6)}const p=new bt,M=new bt;p.position.set(f*.26,.14,.38),p.scale.x=f,M.position.set(1.54,.24,.18),p.add(M),s.add(p),u.push({shoulder:p,wrist:M}),o(p,e,.78,.12,-.05,.96,.202,.43).rotation.z=.16;const x=Ss(p),g=Ss(M);for(let v=0;v<11;v++){const m=v/10;x.add([.01+m*1.3,.08+m*.19,.19],[.24+m*1.56,.19+.18*m,-.75],[.26+m*2.16,-.15+.17*m,-1.48-.42*m],.229,.11+m*.24),x.add([.05+1.3*m,.18+.18*m,.27],[.39+1.48*m,.25+.15*m,-.2],[.55+1.6*m,.06+.14*m,-.8-.29*m],.179,.98-m*.48)}for(let v=0;v<12;v++){const m=v/11,_=.93+m*2.02,T=-2.08+m*2.35;g.add([-.23,0,-.27+.45*m],[.56+1.01*m,.23+m*.16,T*.25+.18],[_,.01+m*m*.74,T],.25-.035*m,.11+m*.31),g.add([-.38,.089,.11],[.63,.35,T*.14+.22],[_*.62,.21+.32*m*m,T*.56+.12],.174,.45+.43*m)}x.finish(),g.finish()}c.finish();const d=[];for(let f=-3;f<=3;f++){const p=f/3,M=4.55-Math.abs(p)*1.62,x=new bt;x.position.set(p*.23,0,-.77);const g=Ss(x);g.add([0,0,0],[p*1.18,-.48,-M*.48],[1.62*p,.48+.33*Math.abs(p),-M],.214,1-.72*Math.abs(p)),g.add([0,.09,0],[.75*p,.07,-1.23],[p*1.29,.26,-2.26],.18,.5),g.finish(),s.add(x),d.push({joint:x,n:p})}return Je(l),Je(s,[l,...u.map(f=>f.shoulder),...d.map(f=>f.joint)]),{bird:s,joints:u,tails:d,fly(f){const p=f*8.45+.48;for(const{shoulder:M,wrist:x}of u)M.rotation.z=.09+.51*Math.sin(p),M.rotation.x=.15*Math.cos(p),x.rotation.z=-.06+.34*Math.sin(p-.97),x.rotation.y=.19+.23*Math.cos(p-.62);l.rotation.y=.24*Math.sin(f*3.5),l.rotation.x=.13*Math.cos(p);for(const{joint:M,n:x}of d)M.rotation.x=.19*Math.sin(p*.76+x*1.8),M.rotation.y=.14*Math.cos(p*.45+x*1.7)}}}function l1(s,t,e,n){const{bird:i,joints:r,tails:o,fly:a}=c1(),c=new bt;c.add(i),c.position.copy(t),c.rotation.y=e;const l=new bt;c.add(l);const h=Gr(l,16747303,3.4,"fire"),u=new cn,d=[...r.map(({wrist:f})=>({joint:f,local:new cn(2.95,.75,.27),update:Ia(c,16737297,.16)})),...[-1,0,1].map(f=>({joint:o[3+f*3].joint,local:new cn(1.62*f,.48+.33*Math.abs(f),-4.55+Math.abs(f)*1.62),update:Ia(c,f===0?16757787:16725253,.14)}))];s(c,2.45,(f,p,M)=>{const x=p/M,g=3.5+18.5*x,v=2.2*Math.sin(ys*x)*Math.sin(Math.PI*x);u.set(v,0,g).applyQuaternion(c.quaternion).add(t);const m=(n==null?void 0:n(u.x,u.z))??t.y;i.position.set(v,m-t.y+2.5+1.03*Math.sin(x*ys)+.15*Math.cos(p*8.45),g),i.rotation.set(-.23*Math.cos(x*ys),.33*Math.cos(ys*x),-.27*Math.sin(x*ys),"YXZ"),i.scale.setScalar(1.16*Math.min(1,x*5,(1-x)*7)),a(p),c.updateMatrixWorld();for(const{joint:_,local:T,update:w}of d)u.copy(T).applyMatrix4(_.matrixWorld),w(c.worldToLocal(u),f,i.scale.x);l.position.copy(i.position),l.position.z-=2.8,h(x)})}let ws=null;function bh(){if(ws)return ws;const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createLinearGradient(14,64,114,64);e.addColorStop(0,"#14532d"),e.addColorStop(.5,"#4ade80"),e.addColorStop(1,"#ecfccb"),t.fillStyle=e,t.beginPath(),t.moveTo(12,64),t.quadraticCurveTo(64,12,116,64),t.quadraticCurveTo(64,116,12,64),t.closePath(),t.fill(),t.strokeStyle="rgba(236,253,245,0.75)",t.lineWidth=3,t.beginPath(),t.moveTo(22,64),t.lineTo(104,64),t.stroke();const n=new ae(s);n.colorSpace=$t;const i=document.createElement("canvas");i.width=i.height=128;const r=i.getContext("2d"),o=r.createRadialGradient(54,48,4,64,64,54);o.addColorStop(0,"rgba(255,255,255,0.98)"),o.addColorStop(.38,"rgba(125,211,252,0.88)"),o.addColorStop(.75,"rgba(14,165,233,0.35)"),o.addColorStop(1,"rgba(14,116,204,0)"),r.fillStyle=o,r.beginPath(),r.arc(64,64,54,0,Math.PI*2),r.fill();const a=new ae(i);a.colorSpace=$t;const c=d=>{const{canvas:f,ctx:p}=Re(512,512),M=p.createRadialGradient(256,256,40,256,256,250);M.addColorStop(0,d+"44"),M.addColorStop(.65,d+"22"),M.addColorStop(1,d+"00"),p.fillStyle=M,p.fillRect(0,0,512,512),p.strokeStyle=d,p.shadowColor=d,p.shadowBlur=14,[232,212,148,88].forEach((g,v)=>{p.lineWidth=v===0?5:3,p.beginPath(),p.arc(256,256,g,0,Math.PI*2),p.stroke()}),p.lineWidth=3.5;for(let g=0;g<2;g++){p.beginPath();for(let v=0;v<=4;v++){const m=v/4*Math.PI*2+g*(Math.PI/4),_=256+Math.cos(m)*212,T=256+Math.sin(m)*212;v===0?p.moveTo(_,T):p.lineTo(_,T)}p.stroke()}for(let g=0;g<24;g++){const v=g/24*Math.PI*2;p.beginPath(),p.moveTo(256+Math.cos(v)*214,256+Math.sin(v)*214),p.lineTo(256+Math.cos(v)*230,256+Math.sin(v)*230),p.stroke()}const x=new ae(f);return x.colorSpace=$t,x},l=(d,f)=>{const p=document.createElement("canvas");p.width=256,p.height=512;const M=p.getContext("2d"),x=M.createRadialGradient(128,256,12,128,256,160);x.addColorStop(0,f),x.addColorStop(1,"rgba(0,0,0,0)"),M.fillStyle=x,M.fillRect(0,0,256,512),M.strokeStyle=d,M.shadowColor=d,M.shadowBlur=20,M.lineWidth=14,M.lineCap="round",M.beginPath(),M.moveTo(128,20),[110,148,118,145,112,138,124].forEach((m,_)=>M.lineTo(m,65+_*62)),M.lineTo(128,495),M.stroke(),M.lineWidth=5;for(let m=0;m<6;m++){const _=85+m*66,T=m%2===0?-1:1;M.beginPath(),M.moveTo(128,_),M.lineTo(128+T*46,_+22),M.lineTo(128+T*82,_+10),M.stroke()}const v=new ae(p);return v.colorSpace=$t,v},h=(d,f)=>{const p=document.createElement("canvas");p.width=p.height=192;const M=p.getContext("2d");for(let g=0;g<12;g++){const v=g/12*Math.PI*2,m=96+Math.cos(v)*16,_=96+Math.sin(v)*16,T=M.createRadialGradient(m,_,3,m,_,58);T.addColorStop(0,d),T.addColorStop(1,f),M.fillStyle=T,M.beginPath(),M.arc(m,_,58,0,Math.PI*2),M.fill()}const x=new ae(p);return x.colorSpace=$t,x},u=(d,f)=>{const p=document.createElement("canvas");p.width=p.height=256;const M=p.getContext("2d"),x=M.createRadialGradient(128,128,4,128,128,122);x.addColorStop(0,"#ffffff"),x.addColorStop(.25,d),x.addColorStop(.65,f),x.addColorStop(1,"rgba(0,0,0,0)"),M.fillStyle=x,M.fillRect(0,0,256,256),M.save(),M.translate(128,128);for(let v=0;v<8;v++){M.rotate(Math.PI/4);const m=v%2===0?120:72,_=v%2===0?11:6,T=M.createLinearGradient(0,0,0,-m);T.addColorStop(0,"#ffffff"),T.addColorStop(.4,d),T.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=T,M.beginPath(),M.moveTo(-_,0),M.quadraticCurveTo(0,-m*.5,0,-m),M.quadraticCurveTo(0,-m*.5,_,0),M.closePath(),M.fill()}M.restore();const g=new ae(p);return g.colorSpace=$t,g};ws={leafTex:n,leafClusterTex:Xg("green"),dropletTex:a,firePuffTex:h("rgba(255,148,38,0.88)","rgba(195,28,8,0)"),sandPuffTex:h("rgba(220,158,88,0.80)","rgba(120,72,28,0)"),healPuffTex:h("rgba(167,243,208,0.82)","rgba(16,185,129,0)"),glowTex:$a("#ffffff","#ffe49c","rgba(0,0,0,0)"),starFlares:{kim:u("#fff3b0","rgba(245,197,66,0.55)"),moc:u("#d9f99d","rgba(34,197,94,0.55)"),thuy:u("#e0f2fe","rgba(56,189,248,0.55)"),hoa:u("#fef08a","rgba(255,69,0,0.55)"),tho:u("#fde68a","rgba(217,119,6,0.55)")},goldFissureTex:l("#fff6c2","rgba(245,197,66,0.55)"),earthFissureTex:l("#ffd269","rgba(217,119,6,0.55)"),runes:{kim:c("#f5c542"),moc:c("#34d399"),thuy:c("#38bdf8"),hoa:c("#ff5722"),tho:c("#e09f42")}};for(const d of Object.values(ws))for(const f of d.isTexture?[d]:Object.values(d))f.userData.shared=!0;return ws}const Wr=`
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.08; a *= 0.5; }
    return v;
  }
`;function Uo(s=1){return new sn({uniforms:{uTime:{value:0},uOpacity:{value:1},uIntensity:{value:s}},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        float sway = sin(uv.y * 8.0 - uTime * 11.0 + p.x * 2.0) * 0.12 * uv.y;
        float fold = sin(uv.x * 31.4159 - uTime*6.5 + uv.y * 7.) * 0.21;
        p.xz *= 1.0 + fold - 0.51*uv.y*uv.y;
        p.x += sway;
        p.z += cos(uv.y * 7.0 - uTime * 9.0) * 0.1 * uv.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      uniform float uIntensity;
      varying vec2 vUv;
      ${Wr}
      void main() {
        float n = fbm(vec2(vUv.x * 7.0, vUv.y * 4.5 - uTime * 5.2));
        float n2 = fbm(vec2(vUv.x * 13.0 + 1.4, vUv.y * 8.0 - uTime * 8.4));
        float flame = n * 0.65 + n2 * 0.35 + 0.12*sin(vUv.x*43.98 + 4.*n2 - uTime*3.1);
        // Soft wispy flame taper at top & bottom!
        float vMask = smoothstep(0.0, 0.16, vUv.y) * (1.0 - smoothstep(0.25, 1.0, vUv.y + (flame - 0.5) * 0.45));
        float shape = smoothstep(0.24, 0.72, flame * vMask * 1.45);
        vec3 col = mix(vec3(0.86,0.015,0.002),vec3(1.0,0.21,0.012),smoothstep(0.36,0.72,flame));
        col = mix(col, vec3(1.0,0.82,0.25), smoothstep(0.64,0.9,flame*(1.2-vUv.y*0.52)));
        gl_FragColor = vec4(col*uIntensity, shape*uOpacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,blending:ni,depthWrite:!1,side:ce})}function Fo(){return new sn({uniforms:{uTime:{value:0},uOpacity:{value:.9}},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        p.x += sin(uv.y * 10.0 - uTime * 6.0) * 0.08;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      ${Wr}
      void main() {
        float w = fbm(vec2(vUv.x * 8.0 + uTime * 1.2, vUv.y * 6.0 - uTime * 4.2));
        float w2 = fbm(vec2(vUv.x * 16.0 - uTime * 2.0, vUv.y * 10.0 - uTime * 6.5));
        float foam = smoothstep(0.58, 0.84, w * 0.6 + w2 * 0.4) + smoothstep(0.76, 0.98, vUv.y) * 0.65;
        vec3 deep=vec3(0.002,0.045,0.32);
        vec3 aqua=vec3(0.015,0.65,0.94);
        float vein=1.0-smoothstep(0.01,0.08,abs(w-w2+0.12));
        vec3 col=mix(deep,aqua,smoothstep(0.24,0.78,w)) + vein*vec3(0.1,0.37,0.43);
        col = mix(col, vec3(0.96, 0.99, 1.0), clamp(foam, 0.0, 0.95));
        float edgeFade = smoothstep(0.0, 0.14, vUv.y) * (1.0 - smoothstep(0.86, 1.0, vUv.y));
        float alpha = (0.68 + w * 0.21 + foam * 0.25) * edgeFade * uOpacity;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.94));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1,side:ce})}function Pr(s,t=16777215){return new sn({uniforms:{uTime:{value:0},uEdge:{value:new Ct(s)},uCore:{value:new Ct(t)},uOpacity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uEdge;
      uniform vec3 uCore;
      uniform float uOpacity;
      varying vec2 vUv;
      ${Wr}
      void main() {
        float streak = fbm(vec2(vUv.x * 12.0 - uTime * 9.0, vUv.y * 6.0));
        float archFade = max(0.,sin(vUv.x * 3.14159));
        float widthFade = max(0.,sin(vUv.y * 3.14159));
        float hotCore = pow(widthFade, 2.4) * archFade;
        float spine = smoothstep(.35,.01 + .35,hotCore) * pow(widthFade,20.);
        vec3 col = mix(uEdge * .68, uCore * 1.65, clamp(spine + streak * 0.23, 0.0, 1.0));
        float alpha = pow(archFade, 0.8) * pow(widthFade, 1.1) * (0.55 + 0.65 * streak) * uOpacity;
        gl_FragColor = vec4(col, clamp(alpha+spine*uOpacity*.65, 0.0, 1.0));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,blending:ni,depthWrite:!1,side:ce})}function h1(){return new sn({uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uTime; uniform float uOpacity; varying vec2 vUv;
      ${Wr}
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float a = atan(p.y, p.x);
        float swirl = fbm(vec2(a * 3.0 + r * 7.5 - uTime * 3.8, r * 5.0 - uTime * 1.6));
        vec3 darkPit = vec3(0.24, 0.13, 0.04);
        vec3 warmSand = vec3(0.84, 0.56, 0.24);
        vec3 goldGlow = vec3(1.0, 0.82, 0.38);
        vec3 col = mix(darkPit, warmSand, smoothstep(0.12, 0.82, r) * (0.55 + swirl * 0.6));
        col = mix(col, goldGlow, smoothstep(0.68, 0.88, swirl) * 0.7);
        float fade = smoothstep(1.0, 0.62, r) * uOpacity;
        gl_FragColor = vec4(col, fade * 0.92);
      }
    `,transparent:!0,depthWrite:!1,side:ce})}const u2={kim:[{peakTime:.16,cam:[4.2,3,12.2],target:[0,1.5,3.8]},{peakTime:.4,cam:[9.2,4.6,12.2],target:[0,1.4,5]},{peakTime:.62,cam:[5.8,3.2,8.6],target:[0,1.6,3.2]},{peakTime:.56,cam:[9,5.4,11.4],target:[0,2.1,5.2]},{peakTime:.92,cam:[15.2,8.5,17.6],target:[0,5,5.2]}],moc:[{peakTime:.62,cam:[5.6,3.2,9.8],target:[0,1.3,5.2]},{peakTime:.75,cam:[6.8,3.6,9.5],target:[0,1.8,4.2]},{peakTime:1.05,cam:[6.8,3.8,7.8],target:[0,2.2,.2]},{peakTime:.92,cam:[9.5,6.2,11.2],target:[0,1.6,3.8]},{peakTime:1.15,cam:[17.5,10.8,26.2],target:[0,7.1,5.2]}],thuy:[{peakTime:.34,cam:[9.8,4,14.2],target:[0,1.5,5.4]},{peakTime:.45,cam:[6.5,3.4,9.6],target:[0,1.6,4.8]},{peakTime:.62,cam:[8,5.2,18.8],target:[0,2,7.1]},{peakTime:.68,cam:[8.8,5.8,10.4],target:[0,3.8,.2]},{peakTime:.85,cam:[17.2,9.4,20.5],target:[0,4.2,7.6]}],hoa:[{peakTime:.26,cam:[9.6,3.9,12.2],target:[0,1.5,5.4]},{peakTime:.68,cam:[7.6,4.2,10.6],target:[0,1.8,3.2]},{peakTime:.58,cam:[11.2,4.4,15.8],target:[0,1.5,6.8]},{peakTime:.88,cam:[6.6,7.8,21.8],target:[1.3,3.25,9.65]},{peakTime:1.02,cam:[19,13,27],target:[0,5.2,8.2]}],tho:[{peakTime:.56,cam:[7.2,4,11.4],target:[0,1.4,5.8]},{peakTime:1,cam:[9.8,6.4,14.4],target:[0,2.6,5.4]},{peakTime:.78,cam:[7.6,4,10.2],target:[0,2,4.2]},{peakTime:.92,cam:[9.4,5.6,12.6],target:[0,2.2,6.6]},{peakTime:.98,cam:[12.8,7.4,15.2],target:[0,3.8,6.4]}]};function Al(s=2,t=Math.PI*.85,e=.85,n=36){const i=[],r=[],o=[];for(let c=0;c<=n;c++){const l=c/n,h=(l-.5)*t,u=Math.pow(Math.sin(l*Math.PI),.72),d=e*u,f=s+d*.32,p=Math.max(.15,s-d*.75),M=Math.sin(l*Math.PI)*.14;if(i.push(Math.sin(h)*p,-M,Math.cos(h)*p),i.push(Math.sin(h)*f,M,Math.cos(h)*f),r.push(l,0,l,1),c<n){const x=c*2;o.push(x,x+1,x+2,x+1,x+3,x+2)}}const a=new be;return a.setAttribute("position",new qt(i,3)),a.setAttribute("uv",new qt(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function Oo(s=.65,t=3.2,e=1){const n=new Rt(s*.04,s,t,7,5);n.translate(0,t*.5,0);const i=n.attributes.position;for(let r=0;r<i.count;r++){const o=i.getX(r),a=i.getY(r),c=i.getZ(r),l=a/t,h=Math.atan2(c,o),u=.78+.36*Math.abs(Math.sin(h*3+e*1.7+l*2.2)),d=Math.sin(l*Math.PI*.9+e)*s*.38*l,f=Math.cos(l*Math.PI*.7+e*2.1)*s*.32*l;i.setXYZ(r,o*u+d,a,c*u+f)}return n.computeVertexNormals(),n}function Rl(s=6,t=3.4,e=3.2,n=24,i=18){const r=[],o=[],a=[];for(let h=0;h<=i;h++){const u=h/i,d=Math.sin(u*Math.PI*.66)*t,f=-Math.cos(u*Math.PI*.92)*e*.55+Math.pow(u,2.3)*e*.82;for(let p=0;p<=n;p++){const M=p/n,x=(M-.5)*s,g=.72+.34*Math.sin(M*Math.PI)+Math.sin(M*Math.PI*5)*.08;r.push(x,d*g,f*g),o.push(M,u)}}const c=n+1;for(let h=0;h<i;h++)for(let u=0;u<n;u++){const d=h*c+u,f=d+1,p=d+c,M=p+1;a.push(d,f,p,f,M,p)}const l=new be;return l.setAttribute("position",new qt(r,3)),l.setAttribute("uv",new qt(o,2)),l.setIndex(a),l.computeVertexNormals(),l}function u1(s,t,e,n=1){const i=new Rt(s,t,e,14,6,!1);i.translate(0,e*.5,0);const r=i.attributes.position;for(let o=0;o<r.count;o++){const a=r.getX(o),c=r.getY(o),l=r.getZ(o),h=c/e,u=Math.atan2(l,a),d=1+Math.sin(u*5+n)*.16*(1-h*.4)+Math.cos(u*8-h*4)*.08;r.setXYZ(o,a*d,c,l*d)}return i.computeVertexNormals(),i}function ke(s,t,e,n=28,i=10){const r=new en(s),o=new qe(r,n,1,i,!1),a=o.attributes.position,c=r.computeFrenetFrames(n,!1),l=new R,h=new R;for(let u=0;u<=n;u++){const d=u/n;r.getPointAt(d,l);const f=t*(1-d)+e*d,p=c.normals[u],M=c.binormals[u];for(let x=0;x<=i;x++){const g=u*(i+1)+x,v=x/i*Math.PI*2;h.copy(l).addScaledVector(p,Math.cos(v)*f).addScaledVector(M,Math.sin(v)*f),a.setXYZ(g,h.x,h.y,h.z)}}return o.computeVertexNormals(),o}function wr(s=1){const t=new bt,e=new Lt({color:16106818,emissive:14261030,emissiveIntensity:.95,metalness:.92,roughness:.18}),n=new Lt({color:3353893,emissive:8214288,emissiveIntensity:.45,metalness:.78,roughness:.25}),i=new In({color:16773273,emissive:16762916,emissiveIntensity:1.5,roughness:.08,clearcoat:1}),r=new P(new Rt(.045*s,.052*s,.48*s,14),n);r.position.y=-.24*s;const o=new P(new oe(.085*s,1),e);o.position.y=-.52*s;const a=new Ye;a.moveTo(0,-.08),a.bezierCurveTo(.22,-.05,.42,.04,.56,.24),a.bezierCurveTo(.36,.16,.2,.14,0,.2),a.bezierCurveTo(-.2,.14,-.36,.16,-.56,.24),a.bezierCurveTo(-.42,.04,-.22,-.05,0,-.08);const c=new nn(a,{depth:.07,bevelEnabled:!0,bevelThickness:.025,bevelSize:.02,bevelSegments:3});c.scale(s,s,s),c.translate(0,0,-.035*s),t.add(new P(c,e));const l=new Ye;l.moveTo(0,.06),l.bezierCurveTo(.18,.16,.16,.85,.14,1.62),l.quadraticCurveTo(.09,1.92,0,2.22),l.quadraticCurveTo(-.09,1.92,-.14,1.62),l.bezierCurveTo(-.16,.85,-.18,.16,0,.06);const h=new nn(l,{depth:.04,bevelEnabled:!0,bevelThickness:.03,bevelSize:.025,bevelSegments:3});h.scale(s,s,s),h.translate(0,0,-.02*s),t.add(new P(h,n));const u=new P(new Rt(.024*s,.035*s,1.65*s,10),i);u.scale.set(1.2,1,2.1),u.position.y=1.05*s;const d=new P(new oe(.12*s,1),i);d.scale.set(.85,1.35,.6),d.position.y=.08*s,t.add(r,o,u,d);for(const f of[-1,1]){const p=new P(ke([new R(f*.13*s,.2*s,0),new R(f*.16*s,1.43*s,0),new R(0,2.22*s,0)],.026*s,.009*s,14,6),e);t.add(p)}return Je(t)}function bs(s=1){const t=new bt,e=new Lt({color:3462041,emissive:1483594,emissiveIntensity:.65,roughness:.28,side:ce}),n=new Lt({color:15531211,emissive:8843180,emissiveIntensity:1.05,side:ce}),i=new Ye;i.moveTo(0,0),i.bezierCurveTo(.22,.18,.24,.56,0,.82),i.bezierCurveTo(-.24,.56,-.22,.18,0,0);const r=new nn(i,{depth:.02,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:2}),o=r.attributes.position;for(let c=0;c<o.count;c++){const l=o.getY(c),h=o.getX(c);o.setZ(c,o.getZ(c)+1.8*h*h-.33*l*l)}r.computeVertexNormals(),r.scale(s,s,s);const a=new P(new le(.22*s,16,14),n);a.position.y=.22*s,t.add(a);for(let c=0;c<2;c++){const l=c===0?6:9;for(let h=0;h<l;h++){const u=h/l*Math.PI*2+c*.35,d=new P(r,c===0?n:e);d.position.set(Math.cos(u)*(.16+c*.14)*s,.08*s,Math.sin(u)*(.16+c*.14)*s),d.rotation.order="YXZ",d.rotation.y=-u+Math.PI/2,d.rotation.x=.45+c*.46,t.add(d)}}return Je(t)}function Pl(s=8843180){const t=new bt,e=new ie({color:s,side:ce,transparent:!0,opacity:.92,blending:pe}),n=new Ye;n.moveTo(0,0),n.bezierCurveTo(.14,.22,.34,.18,.24,.02),n.bezierCurveTo(.3,-.14,.12,-.2,0,0);const i=new Hr(n),r=new P(i,e),o=new P(i,e);return o.rotation.y=Math.PI,t.add(r,o),t.userData.leftW=r,t.userData.rightW=o,t}function f1(s=1){const t=new bt,e=new In({color:3718648,emissive:165063,emissiveIntensity:1.15,roughness:.08,clearcoat:1,transparent:!0,opacity:.9}),n=new Lt({color:15780201,emissive:11830821,emissiveIntensity:.4,metalness:.9,roughness:.2}),i=new P(new Rt(.045*s,.055*s,2.2*s,14),e),r=new P(new jt(.42*s,.06*s,12,24,Math.PI),n);r.rotation.z=Math.PI,r.position.y=1.35*s;const o=new P(new oe(.14*s,1),e);return o.scale.set(.8,4.2,.5),o.position.y=1.82*s,[-1,1].forEach(a=>{const c=[new R(0,1.32*s,0),new R(a*.38*s,1.48*s,0),new R(a*.44*s,1.98*s,0)];t.add(new P(ke(c,.075*s,.01*s,14,8),e))}),t.add(i,r,o),t}function Bo(s){const t=new bt,e=new bt,n=new bt;t.scale.setScalar(s);const i=new Lt({color:410776,emissive:269633,metalness:.38,roughness:.26}),r=new Lt({color:903880,emissive:160899,roughness:.31}),o=new Lt({color:16765804,metalness:.36,roughness:.24}),a=new ie({color:12578047}),c=new Lt({color:332338}),l=new le(1,14,10),h=(v,m,_)=>new R(v,m,_);function u(v,m,_,T,w,b,E,S){const y=new P(l,m);return y.scale.set(b,E,S),y.position.set(_,T,w),v.add(y),y}function d(v,m,_,T){v.add(new P(ke(_,T,.006,14,7),m))}u(e,i,0,0,0,.46,.43,.55),u(e,r,0,-.05,.46,.34,.21,.57),u(e,i,0,-.04,.86,.35,.19,.22),u(n,r,0,0,.42,.31,.1,.49),u(n,c,0,.07,.42,.266,.074,.44),n.position.set(0,-.29,.1);for(const v of[-1,1]){u(e,c,v*.32,.13,.32,.142,.117,.145),u(e,a,v*.369,.147,.366,.113,.088,.117),u(e,c,v*.416,.15,.424,.043,.082,.047),u(e,c,v*.18,.082,.92,.066,.055,.078),u(e,o,v*.373,.24,.28,.088,.054,.328).rotation.x=.33;for(let m=0;m<4;m++){const _=new P(new He(.046,.25-m*.032,7),a);_.position.set(v*.224,-.218,.884-m*.136),_.rotation.x=Math.PI,e.add(_),d(e,m%2?r:i,[h(v*.3,.1-m*.1,.14),h(v*.61,.28-m*.16,-.22),h(v*(.76-m*.062),.5-m*.2,-.92)],.125)}d(e,o,[h(v*.21,.26,-.04),h(v*.39,.58,-.4),h(v*.31,.87,-1.02)],.11),d(e,o,[h(v*.36,.53,-.34),h(v*.55,.79,-.51),h(v*.59,.95,-.76)],.064),d(e,a,[h(v*.24,-.051,.84),h(v*.82,-.26,.77),h(v*1.06,.13,.03),h(v*1.32,.1,-.63)],.032)}Je(e),e.add(n),t.add(e);const f=26,p=new si(l,i,f),M=new si(l,r,f),x=new si(new He(1,1,6),a,f/2);for(const v of[p,M,x])v.frustumCulled=!1,t.add(v);const g=new Te;return t.userData.swim=v=>{e.rotation.y=.24*Math.sin(v),n.rotation.x=.21+.19*Math.cos(v*1.5);for(let m=0;m<f;m++){const _=m/f,T=v-_*8,w=.394*(1-.91*_),b=Math.sin(T)*Math.sin(_*2.8)*.74,E=Math.sin(T*.65)*_*.62;g.position.set(b,E,-5.68*_-.18),g.rotation.set(.26*_*Math.cos(T),.68*Math.cos(T)*Math.sin(_*2.8),0),g.scale.set(w,w,.26+w*.28),g.updateMatrix(),p.setMatrixAt(m,g.matrix),g.position.y=E-w*.52,g.scale.set(w*.97,w*.61,.19+w*.35),g.updateMatrix(),M.setMatrixAt(m,g.matrix),m%2===0&&(g.position.y=E+w*1.24,g.scale.set(.33*w,1.69*w,.74*w),g.rotation.x=-.79,g.updateMatrix(),x.setMatrixAt(m/2,g.matrix))}p.instanceMatrix.needsUpdate=M.instanceMatrix.needsUpdate=x.instanceMatrix.needsUpdate=!0},t.userData.swim(0),t}function Il(s,t,e,n){const i=Nn?44:100,r=new si(new le(1,7,5),new ie({color:14088959,transparent:!0,opacity:.8,depthWrite:!1}),i);r.frustumCulled=!1,s.add(r);const o=t.attributes.position,a=new Te;return c=>{for(let l=0;l<i;l++){const h=(c*1.52+l*.38197)%1,u=(e+1)*(n-2-l%3)+Math.floor(l*e/i);a.position.fromBufferAttribute(o,u),a.position.y+=3.1*h*(1-h),a.position.z+=.8*h;const d=(.033+l%5*.024)*Math.sin(h*Math.PI);a.scale.set(d,d*(2-h),d),a.updateMatrix(),r.setMatrixAt(l,a.matrix)}r.instanceMatrix.needsUpdate=!0}}function d1(s=1){const t=new bt,e=new Lt({color:16738842,emissive:16726784,emissiveIntensity:1.5,roughness:.2}),n=new ie({color:16774064}),i=new P(new Rt(.026*s,.026*s,1.55*s,10),e),r=new P(new oe(.11*s,1),n);return r.scale.set(.85,2.3,.5),r.position.y=.92*s,t.add(i,r),t}function Ja(){const s=new Lt({color:9917228,roughness:.82,flatShading:!0});return s.onBeforeCompile=t=>{t.vertexShader=`varying vec3 vRock;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRock=position;`),t.fragmentShader=`varying vec3 vRock;
`+t.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float h=vRock.y*14.0+sin(vRock.x*4.0+vRock.z)*1.7+cos(vRock.z*6.)*0.65;
      float layer=sin(h)+0.37*sin(3.1*h);
      diffuseColor.rgb*=0.69+0.38*smoothstep(-0.42,0.38,layer);
      diffuseColor.rgb+=vec3(0.54,0.25,0.08)*(1.0-smoothstep(0.015,0.09,abs(sin(h*0.32))));
    `)},s}function p1(s=1){const t=new bt,e=Ja(),n=new Lt({color:15117374,emissive:10052885,emissiveIntensity:.62,metalness:.88,roughness:.25}),i=new P(new Rt(.42*s,.56*s,1.35*s,14),e);i.position.y=.68*s;const r=new P(new jt(.49*s,.095*s,10,20),n);r.rotation.x=Math.PI/2,r.position.y=1.18*s;const o=new P(new le(.62*s,16,14),e);o.scale.set(1.05,.92,.55),o.position.y=1.72*s;const a=new P(new oe(.26*s,1),n);a.scale.set(1,1.25,.38),a.position.set(0,1.72*s,.34*s),t.add(i,r,o,a);for(let l=0;l<4;l++){const h=(-.42+l*.28)*s,u=[new R(h,2.08*s,.02*s),new R(h,2.55*s,.16*s),new R(h,2.86*s,.48*s)];t.add(new P(ke(u,.135*s,.085*s,12,8),l%2===0?e:n))}const c=[new R(.54*s,1.68*s,.14*s),new R(.76*s,2.04*s,.32*s),new R(.64*s,2.28*s,.56*s)];return t.add(new P(ke(c,.145*s,.09*s,10,8),e)),t}function m1(s=1){const t=new bt,e=Ja(),n=new Lt({color:15117630,emissive:11893274,emissiveIntensity:.72,metalness:.9,roughness:.22}),i=new In({color:16765286,emissive:16096779,emissiveIntensity:1.6,roughness:.1,clearcoat:1}),r=new P(new Rt(.18*s,.24*s,6.2*s,16),n);r.position.y=3.1*s;const o=new P(new jt(.32*s,.09*s,10,20),n);o.position.y=-.1*s;const a=[new $(.02,-1.9*s),new $(.95*s,-1.9*s),new $(1.22*s,-1.55*s),new $(1.22*s,1.55*s),new $(.95*s,1.9*s),new $(.02,1.9*s)],c=new P(new ln(a,8),e);c.rotation.z=Math.PI/2,c.position.y=6.2*s;const l=new P(new Rt(1.3*s,1.3*s,1.15*s,8),n);return l.rotation.z=Math.PI/2,l.position.y=6.2*s,[-1,1].forEach(h=>{const u=new P(new oe(.62*s,1),i);u.scale.set(1,1.25,.42),u.position.set(0,6.2*s,h*1.32*s),t.add(u);const d=new P(new jt(.84*s,.09*s,8,8),n);d.rotation.y=Math.PI/2,d.position.set(h*1.92*s,6.2*s,0),t.add(d);const f=new P(new oe(.59*s),i);f.position.copy(d.position),f.scale.x=.33,t.add(f)}),t.add(r,o,c,l),t}function g1(s,t,e,n,i){const{id:r,colorHex:o}=t,a=(Nn?16:36)+e*6,c=new Lt({color:o,emissive:o,emissiveIntensity:r==="tho"?.16:1.15,roughness:.32,metalness:r==="kim"?.66:.1}),l=r==="tho"?new Vn(1):r==="thuy"?new le(1,7,5):new oe(1);if(r==="moc"){const g=l.attributes.position;for(let v=0;v<g.count;v++)g.setZ(v,g.getZ(v)+g.getY(v)**2);l.computeVertexNormals()}const h=new si(l,c,a);h.position.copy(n),h.frustumCulled=!1;const u=new Te,d=[],f={kim:14,moc:5,thuy:17,hoa:3,tho:23}[r];for(let g=0;g<a;g++){const v=g*2.39996,m=1.3+g%7*.48+e*.35,_=e===0?6:e===1?3:1.5;d.push(new R(Math.sin(v)*m,1.8+g*13%8*.75,Math.cos(v)*m).addScaledVector(i,_)),h.setColorAt(g,new Ct(g%3===0?16770987:16777215))}const p={kim:5.2,moc:1.8,thuy:1.7,hoa:3.1,tho:1.2}[r],M=new R,x=new R(0,1,0);s(h,1.05+e*.1,(g,v,m)=>{for(let _=0;_<a;_++){const T=Math.max(0,v-_%6*.028),w=d[_];u.position.copy(w).multiplyScalar(T),u.position.y-=f*T*T*.5,r==="moc"&&(u.position.x+=Math.sin(7*T+_)*T*.7);const b=u.position.y<-1.2?0:(r==="tho"?.155:.055)*Math.min(1,T*18)*Math.max(0,1-v/m);u.scale.set(b,b*p,b*(r==="moc"?.24:.8)),r==="tho"||r==="moc"?u.rotation.set(_+v*4,_*1.7,v*6.5):(M.copy(w),M.y-=f*T,u.quaternion.setFromUnitVectors(x,M.normalize())),u.updateMatrix(),h.setMatrixAt(_,u.matrix)}h.instanceMatrix.needsUpdate=!0})}function f2({scene:s,vfxEffects:t,element:e,skillIdx:n,playerPos:i,playerFacing:r,travelDistance:o,groundAt:a,focus:c}){const l=bh(),h=new R(Math.sin(r),0,Math.cos(r)),u=new R(h.z,0,-h.x),d=i.clone().add(new R(0,1.46,0)),f=(v,m,_)=>{s.add(v),t.push({mesh:v,age:0,maxAge:m,update:_})};g1(f,e,n,d,h);const p=(v,m,_,T,w=0)=>{const b=new bt;b.position.copy(i).addScaledVector(h,v).addScaledVector(u,w),a&&(b.position.y=a(b.position.x,b.position.z)),b.position.y+=.18;const E=Gr(b,e.colorHex,_,T);b.visible=!1,f(b,m+.88,(S,y,C)=>{b.visible=y>m,b.visible&&E((y-m)/(C-m))})},M=(v,m,_,T)=>{const w=new bt;w.add(v);const b=Ia(w,e.colorHex,T);f(w,m,(E,S,y)=>{_(E,S,y),b(v.position,E,v.visible?Math.min(1,(y-S)*6):0)})},x=(v,m,_,T,w=.08)=>{const b=new P(new Me(_*2,_*2),new ie({map:l.runes[m]||l.runes.kim,transparent:!0,opacity:.92,blending:pe,depthWrite:!1}));b.rotation.x=-Math.PI/2,b.position.set(v.x,((a==null?void 0:a(v.x,v.z))??v.y)+w,v.z),f(b,T,(E,S,y)=>{const C=S/y,z=C<.15?.35+C/.15*.65:1+C*.2;b.scale.setScalar(z),b.rotation.z+=E*.9,b.material.opacity=Math.max(0,.92*(1-Math.max(0,(C-.55)/.45)))})},g=e.id;if(g==="kim"){if(n===0){const v=new bt,m=Pr(16106818,16777215),_=Al(1.95,Math.PI*.92,.95,36);[-.72,.72].forEach(w=>{const b=new P(_,m);b.rotation.z=w,v.add(b)});const T=new ze(new Oe({map:l.starFlares.kim,transparent:!0,blending:pe,depthWrite:!1}));T.scale.set(1.12,1.12,1),T.material.opacity=.54,T.position.set(0,0,1.85),v.add(T);for(let w=0;w<8;w++){const b=new ze(new Oe({map:l.glowTex,transparent:!0,blending:pe,depthWrite:!1}));b.scale.set(.14,.14,1),b.position.set((w%4-1.5)*.75,(w%2-.5)*.95,.6-w*.25),v.add(b)}v.position.copy(d).addScaledVector(h,.8),v.rotation.y=r,f(v,.62,(w,b,E)=>{m.uniforms.uTime.value=b,m.uniforms.uOpacity.value=Math.max(0,1-Math.max(0,(b/E-.52)/.48)),v.position.addScaledVector(h,18*w),v.scale.setScalar(1+b/E*.6)})}else if(n===1){const v=new bt;v.position.copy(i),v.rotation.y=r;const m=Pr(16106818,16775372),_=[new R(0,1.2,.2),new R(-.35,1.32,3.6),new R(.35,1.25,7.2),new R(0,1.35,10.6)];v.add(new P(ke(_,.08,.34,28,8),m));const T=Al(1.75,Math.PI*.82,.72,28);for(let w=0;w<3;w++){const b=2.2+w*3.1,E=new bt;E.position.set(w%2===0?-.45:.45,1.35,b);const S=wr(.95);S.position.set(.35,-.1,.2),S.rotation.set(1.12,0,w%2===0?-.85:.85);const y=new P(T,m);y.rotation.set(.2,0,w%2===0?.58:-.58);const C=new ze(new Oe({map:l.starFlares.kim,transparent:!0,blending:pe,depthWrite:!1}));C.scale.set(1.2,1.2,1),E.add(S,y,C),v.add(E)}f(v,1.15,(w,b,E)=>{m.uniforms.uTime.value=b,m.uniforms.uOpacity.value=Math.max(0,1-b/E),v.scale.set(1,1,Math.min(1,b/.19)*(o??10)/10)})}else if(n===2){const v=d.clone().addScaledVector(h,-.55);for(let m=0;m<6;m++){const _=(m-2.5)*.34,T=(m-2.5)*.62,w=1.25-Math.abs(m-2.5)*.24,b=wr(.82);b.rotation.order="YXZ";const E=new ze(new Oe({map:l.glowTex,transparent:!0,blending:pe,opacity:.7,depthWrite:!1}));E.scale.set(.85,.85,1),b.add(E);const S=v.clone().addScaledVector(u,T);S.y=i.y+w+.8,b.position.copy(S),b.lookAt(S.clone().addScaledVector(h,12)),b.rotateX(Math.PI/2);const y=.42+m*.11;M(b,1.55,(C,z,F)=>{if(z<y)b.position.y=S.y+Math.sin(z*8+m)*.1,b.rotation.z=_*.35;else{const H=h.clone().addScaledVector(u,-_*.12).normalize();b.position.addScaledVector(H,26*C),b.rotateY(C*10),z>F-.28&&b.scale.setScalar(Math.max(.01,(F-z)/.28))}},.094)}}else if(n===3){p(6.6,.3,3.8,"sparks");const v=new bt;v.position.copy(i).addScaledVector(h,1.4),v.rotation.y=r;const m=wr(3.3);m.position.set(0,2.2,0),m.rotation.x=-.95,v.add(m);const _=new bt,T=new P(new Me(3.8,12.6),new ie({map:l.goldFissureTex,transparent:!0,blending:pe,depthWrite:!1}));T.rotation.x=-Math.PI/2,T.position.set(0,.08,6.2),_.add(T);const w=new In({color:16106818,emissive:14261030,emissiveIntensity:1.05,metalness:.82,roughness:.18,clearcoat:1});for(let E=0;E<8;E++){const S=new P(Oo(.46,2.2+E%3*.75,E+1),w);S.position.set(E%2===0?-.95:.95,0,1.8+E*1.25),S.rotation.z=E%2===0?.28:-.28,_.add(S)}const b=new ze(new Oe({map:l.starFlares.kim,transparent:!0,blending:pe,depthWrite:!1}));b.scale.set(2.34,2.34,1),b.position.set(0,1.4,5.2),_.add(b),_.scale.set(1,.01,.01),v.add(_),f(v,1.85,(E,S,y)=>{const C=Math.min(1,S/.36),z=1-Math.pow(1-C,3);if(m.rotation.x=-.95+z*2.48,S>=.3){const F=Math.min(1,(S-.3)/.26);_.scale.set(1,F,F)}S>y-.4&&v.scale.setScalar(Math.max(.01,(y-S)/.4))})}else{p(5.5,.6,6.4,"sparks");const v=i.clone().addScaledVector(h,5.5);a&&(v.y=a(v.x,v.z)),x(v,"kim",8.5,2.4);const m=new P(new Me(11.5,11.5),new ie({map:l.runes.kim,transparent:!0,opacity:.92,blending:pe,side:ce,depthWrite:!1}));m.rotation.x=Math.PI/2,m.position.set(v.x,v.y+11.4,v.z),f(m,2.4,(E,S,y)=>{m.rotation.z+=E*1.8,m.material.opacity=Math.max(0,.92*(1-S/y))});const _=wr(4.2);_.rotation.x=Math.PI,_.position.set(v.x,v.y+18.5,v.z),f(_,2.6,(E,S,y)=>{const C=Math.min(1,S/.45);_.position.y=v.y+18.5-C*C*9.8,S>y-.45&&_.scale.setScalar(Math.max(.01,(y-S)/.45))});const T=new In({color:3879718,emissive:15381256,emissiveIntensity:.72,metalness:.85,roughness:.2,clearcoat:1}),w=new bt;w.position.copy(v);for(let E=0;E<12;E++){const S=E/12*Math.PI*2,y=E%2===0?4.8:7,C=new P(Oo(.75,4.2+E%3*1.4,E+11),T);C.position.set(Math.cos(S)*y,0,Math.sin(S)*y),C.rotation.z=-Math.cos(S)*.34,C.rotation.x=Math.sin(S)*.34,w.add(C)}const b=new ze(new Oe({map:l.starFlares.kim,transparent:!0,blending:pe,depthWrite:!1}));b.scale.set(4.42,4.42,1),b.position.y=2.6,w.add(b),w.scale.setScalar(.01),f(w,2.5,(E,S,y)=>{if(S<.42)return;const C=Math.min(1,(S-.42)/.25),z=S>y-.45?Math.max(.01,(y-S)/.45):1;w.scale.setScalar(C*z)})}return}if(g==="moc"){const v=new Lt({color:1474620,emissive:1409085,emissiveIntensity:.58,roughness:.52});if(n===0){p(7.2,.41,2.65,"pollen");const m=i.clone().addScaledVector(h,7.2);a&&(m.y=a(m.x,m.z));const _=new P(new le(.32,16,14),new Lt({color:8843180,emissive:2278750,emissiveIntensity:1.5}));_.position.copy(d),M(_,.42,(w,b,E)=>{const S=Math.min(1,b/E);_.position.lerpVectors(d,m,S),_.position.y+=4*S*(1-S)*3.1},.13),x(m,"moc",2.8,1.35);const T=new bt;T.position.copy(m),T.add(bs(1.85));for(let w=0;w<4;w++){const b=w/4*Math.PI*2+.4,E=bs(1.05);E.position.set(Math.cos(b)*1.45,.02,Math.sin(b)*1.45),T.add(E)}for(let w=0;w<12;w++){const b=new ze(new Oe({map:l.leafTex,transparent:!0,depthWrite:!1})),E=w/12*Math.PI*2;b.scale.set(.75,.75,1),b.position.set(Math.cos(E)*1.65,.8+w%3*.55,Math.sin(E)*1.65),T.add(b)}T.scale.setScalar(.01),f(T,1.35,(w,b,E)=>{if(b<.36)return;const S=Math.min(1,(b-.36)/.22),y=b>E-.3?Math.max(.01,(E-b)/.3):1;T.scale.setScalar(S*y),T.rotation.y+=w*.7})}else if(n===1){p(4.4,.21,3.2,"pollen");const m=new bt;m.position.copy(i).addScaledVector(h,4.4),m.rotation.y=r;for(let _=0;_<7;_++){const T=(_-3)/3,w=T*3.8,b=-T*T*1.35,E=3.2-Math.abs(T)*.72,S=[new R(w-.55,0,b),new R(w-.2,E*.68,b+.22),new R(w+.18,E,b-.08),new R(w+.58,E*.45,b+.18),new R(w+.72,0,b)];m.add(new P(ke(S,.18,.11,24,9),v));const y=new ze(new Oe({map:l.leafClusterTex,transparent:!0,depthWrite:!1}));y.scale.set(2.2,2.2,1),y.position.set(w+.1,E*.78,b+.15),m.add(y);const C=bs(.68);C.position.set(w,E*.52,b+.32),C.rotation.x=Math.PI/2.2,m.add(C)}m.scale.set(1,.02,1),f(m,2.6,(_,T,w)=>{const b=T/w,E=b<.18?b/.18:b>.8?Math.max(.01,(1-b)/.2):1;m.scale.set(1,E,1)})}else if(n===2){x(i,"moc",3.9,3.6),p(0,.43,3.9,"pollen");const m=new bt;m.position.copy(i);for(let E=0;E<6;E++){const S=E/6*Math.PI,y=[];for(let C=0;C<=16;C++){const z=C/16*Math.PI;y.push(new R(Math.cos(S)*Math.cos(z)*3.4,Math.sin(z)*4.2,Math.sin(S)*Math.cos(z)*3.4))}m.add(new P(new qe(new en(y),32,.095,10,!1),v))}const _=Pr(2278750,14285213),T=new P(new le(3.38,32,20,0,Math.PI*2,0,Math.PI*.5),_);m.add(T);const w=bs(1.45);w.position.y=4.15,m.add(w);const b=[];for(let E=0;E<10;E++){const S=Pl(E%2===0?8843180:16707722),y=E/10*Math.PI*2;m.add(S),b.push({bf:S,a:y,r:1.4+E%3*.65,yOff:E%4*.85})}f(m,3.6,(E,S,y)=>{_.uniforms.uTime.value=S,_.uniforms.uOpacity.value=.35;const C=S/y,z=C<.16?C/.16:C>.82?Math.max(.01,(1-C)/.18):1;m.scale.setScalar(z),w.rotation.y+=E*1.4;for(const F of b){const H=F.a+S*1.6;F.bf.position.set(Math.cos(H)*F.r,.4+(S*1.3+F.yOff)%3.2,Math.sin(H)*F.r),F.bf.rotation.y=-H;const j=Math.sin(S*16+F.a)*.78;F.bf.userData.leftW.rotation.y=j,F.bf.userData.rightW.rotation.y=Math.PI-j}})}else if(n===3){p(9,.63,4.7,"pollen");const m=new bt;m.position.copy(i),m.rotation.y=r;for(let _=0;_<6;_++){const T=(_-2.5)/2.5*1.18,w=[];for(let y=0;y<=14;y++){const C=.8+y*.92,z=Math.sin(y*.75+_*1.3)*.65;w.push(new R(Math.sin(T)*C+Math.cos(T)*z,.12+Math.abs(Math.sin(y*.65+_))*.68,Math.cos(T)*C-Math.sin(T)*z))}m.add(new P(ke(w,.24,.08,32,9),v));const b=w[w.length-1],E=[];for(let y=0;y<=14;y++){const C=y/14,z=C*Math.PI*3.5,F=.68*(1-C*.68);E.push(new R(b.x+Math.cos(z)*F,C*3.5,b.z+Math.sin(z)*F))}m.add(new P(ke(E,.14,.02,24,8),v));const S=bs(1);S.position.set(b.x,.08,b.z),m.add(S)}m.scale.setScalar(.05),f(m,2.3,(_,T,w)=>{const b=T/w,E=b<.26?b/.26:b>.78?Math.max(.01,(1-b)/.22):1;m.scale.setScalar(E)})}else{x(i,"moc",9,3.2),p(5.6,.52,7.4,"pollen");const m=new bt;m.position.copy(i).addScaledVector(h,5.6),a&&(m.position.y=a(m.position.x,m.position.z));const _=new Lt({color:7268279,emissive:1483594,emissiveIntensity:.88,roughness:.34,transparent:!0,opacity:.94}),T=[new R(0,0,0),new R(.45,4.2,.25),new R(-.3,8.6,-.15),new R(0,12.6,0)];m.add(new P(ke(T,1.15,.42,26,14),_));for(let y=0;y<8;y++){const C=y/8*Math.PI*2,z=[new R(Math.cos(C)*.7,2.2,Math.sin(C)*.7),new R(Math.cos(C)*2.8,.75,Math.sin(C)*2.8),new R(Math.cos(C+.18)*5.4,.28,Math.sin(C+.18)*5.4),new R(Math.cos(C+.25)*7.2,.08,Math.sin(C+.25)*7.2)];m.add(new P(ke(z,.38,.04,18,9),_))}for(let y=0;y<11;y++){const C=y*2.39996,z=3.8+y%3*.87,F=5.5+y*.43,H=[new R(0,F,0),new R(Math.cos(C)*1.8,F+1.2,Math.sin(C)*1.8),new R(Math.cos(C)*z,10.2+y%3,Math.sin(C)*z),new R(Math.cos(C+.25)*(z+.82),12+y%3,Math.sin(C+.25)*(z+.82))];m.add(new P(ke(H,.42,.045,16,8),_))}const w=new ie({map:l.leafClusterTex,alphaTest:.25,side:ce,transparent:!0,opacity:.96}),b=new Me(7.2,7.2);for(let y=0;y<22;y++){const C=y/22*Math.PI*2,z=1.4+y%4*1.6,F=new P(b,w);F.position.set(Math.cos(C)*z,11.4+y%3*1.3,Math.sin(C)*z),F.rotation.set((y%3-1)*.42,C,0),m.add(F)}const E=[];for(let y=0;y<18;y++){const C=Pl(y%2===0?8843180:16638023);m.add(C),E.push({mesh:C,a:y/18*Math.PI*2,r:2.6+y%4*1.5,y:1.5+y%5*2})}const S=[];for(let y=0;y<18;y++){const C=new ze(new Oe({map:l.leafTex,transparent:!0,depthWrite:!1}));C.scale.set(.68,.68,1),m.add(C),S.push({lf:C,a:y/18*Math.PI*2,r:1.8+y%4*1.7,phase:y*.6})}m.scale.setScalar(.05),f(m,3.2,(y,C,z)=>{const F=C/z,H=F<.22?F/.22:F>.78?Math.max(.01,(1-F)/.22):1;m.scale.setScalar(H),m.rotation.y+=y*.22;for(const j of E){const J=j.a+C*1.8;j.mesh.position.set(Math.cos(J)*(j.r+C*.8),j.y+Math.sin(C*4+j.a)*.55,Math.sin(J)*(j.r+C*.8));const it=Math.sin(C*18+j.a)*.82;j.mesh.userData.leftW.rotation.y=it,j.mesh.userData.rightW.rotation.y=Math.PI-it}for(const j of S){const J=11.2-(C*3.8+j.phase*2.4)%10.6;j.lf.position.set(Math.cos(j.a+C)*j.r,Math.max(.2,J),Math.sin(j.a+C)*j.r)}})}return}if(g==="thuy"){if(n===0)[-.65,.65,0].forEach((v,m)=>{const _=f1(m===2?1.15:.85),T=[];for(let E=0;E<=16;E++){const S=E/16,y=S*Math.PI*4;T.push(new R(Math.cos(y)*.28,-.8+S*2.7,Math.sin(y)*.28))}_.add(new P(ke(T,.015,.055,24,6),new ie({color:14742270,transparent:!0,opacity:.88,blending:pe})));const w=d.clone().addScaledVector(u,v);_.position.copy(w),_.lookAt(w.clone().add(h)),_.rotateX(Math.PI/2);const b=m*.09;M(_,.78,(E,S,y)=>{if(S<b){_.visible=!1;return}_.visible=!0,_.position.addScaledVector(h,23*E),_.rotateY(E*11),S>y-.18&&_.scale.setScalar(Math.max(.01,(y-S)/.18))},.12)});else if(n===1){p(o??11,.62,3.1,"water");const v=Fo(),m=new bt,_=new P(Rl(4.8,2.8,2.6,22,16),v);_.position.set(0,.05,.6),m.add(_);const T=Il(_,_.geometry,22,16);m.position.copy(i),m.rotation.y=r,f(m,.95,(w,b,E)=>{T(b),v.uniforms.uTime.value=b,v.uniforms.uOpacity.value=Math.max(0,1-b/E*.6),m.position.copy(i).addScaledVector(h,(o??11)*Math.min(1,b/.81));const S=1+b*.45;m.scale.set(S,Math.max(.18,1-b/E*.38),S)})}else if(n===2){const v=new bt;v.position.copy(i).add(new R(0,1.85,0)),v.rotation.y=r;const m=Bo(1.08),_=Bo(1.08);v.add(m,_);const T=[];for(let b=0;b<=24;b++){const E=b/24;T.push(new R(Math.cos(E*Math.PI*4)*1.25,Math.sin(E*Math.PI*4)*.9,E*5))}const w=new P(ke(T,.02,.1,32,7),new ie({color:12248829,transparent:!0,opacity:.72,blending:pe}));v.add(w),f(v,1.35,(b,E,S)=>{m.userData.swim(E*9),_.userData.swim(E*9+Math.PI);const y=E*12.5,C=E*6.5;m.position.set(Math.cos(C)*1.25,Math.sin(C)*.75,y+2.2),_.position.set(Math.cos(C+Math.PI)*1.25,Math.sin(C+Math.PI)*.75,y+2.2),w.position.z=Math.max(0,y-2.6),w.rotation.z=C*.6;const z=Math.min(1,E*5,(S-E)/.3);m.scale.setScalar(1.08*z),_.scale.setScalar(1.08*z),w.material.opacity=.44*z})}else if(n===3){x(i,"thuy",5.2,1.85);const v=Fo();p(0,.1,6.3,"water");const m=new bt;m.position.copy(i);const _=new P(new Rt(1.15,2.2,8.8,28,10,!0),v);_.position.y=4.4,m.add(_);for(let w=0;w<2;w++){const b=[];for(let E=0;E<=24;E++){const S=E/24,y=S*Math.PI*5+w*Math.PI,C=2.15-S*.85;b.push(new R(Math.cos(y)*C,S*8.8,Math.sin(y)*C))}m.add(new P(ke(b,.2,.04,36,8),new ie({color:14742270,transparent:!0,opacity:.85,blending:pe})))}const T=new P(new Rt(4.8,2,2.8,28,4,!0),v);T.position.y=1.4,m.add(T),f(m,1.85,(w,b,E)=>{v.uniforms.uTime.value=b,m.rotation.y+=w*4.2;const S=b/E,y=S<.18?S/.18:S>.76?Math.max(.01,(1-S)/.24):1;m.scale.set(1+S*.28,y,1+S*.28)})}else{for(const b of[-6,0,6])p(10,.95,6.2,"water",b);const v=Fo(),m=new bt;m.position.copy(i).addScaledVector(h,2.5),m.rotation.y=r;const _=new P(Rl(20.5,9.2,7.6,32,22),v);_.position.set(0,.1,.5),m.add(_);const T=Bo(2.25);T.position.set(0,6.8,3.6),T.rotation.x=.32,m.add(T);const w=Il(_,_.geometry,32,22);m.scale.setScalar(.2),f(m,2.4,(b,E,S)=>{w(E),T.userData.swim(E*6),v.uniforms.uTime.value=E;const y=E/S,C=y<.2?y/.2:y>.8?Math.max(.01,(1-y)/.2):1;m.scale.setScalar(C),m.position.addScaledVector(h,7.2*b),T.position.y=6.8+Math.sin(E*5)*.65})}return}if(g==="hoa"){if(n===0){const v=d1(1.35);v.position.copy(d),v.lookAt(d.clone().add(h)),v.rotateX(Math.PI/2),M(v,.62,m=>{v.position.addScaledVector(h,30*m),v.rotateY(m*18)},.17);for(let m=0;m<6;m++){const _=new P(new Me(1.4+m*.25,1.4+m*.25),new ie({map:l.runes.hoa,transparent:!0,opacity:.92,blending:pe,side:ce,depthWrite:!1}));_.position.copy(d).addScaledVector(h,1.5+m*1.45),_.lookAt(_.position.clone().add(h));const T=m*.04;_.visible=!1,f(_,.62,(w,b,E)=>{if(b<T)return;_.visible=!0;const S=(b-T)/(E-T);_.scale.setScalar(1+S*1.15),_.material.opacity=Math.max(0,.92*(1-S))})}}else if(n===1){const v=new Lt({color:3871244,emissive:16729344,emissiveIntensity:1.5,roughness:.4});[{side:-1.8,dist:3.4,det:.24},{side:0,dist:4.8,det:.36},{side:1.8,dist:3.4,det:.48}].forEach(_=>{p(_.dist,_.det,3.3,"fire",_.side);const T=i.clone().addScaledVector(h,_.dist).addScaledVector(u,_.side),w=new P(new Vn(.42,1),v);w.position.set(T.x,i.y+1.8,T.z);const b=Uo(1.2),E=new bt;E.position.set(T.x,i.y+.05,T.z);const S=new P(new Rt(.65,1.65,5.4,20,8,!0),b);S.position.y=2.7;const y=new ze(new Oe({map:l.firePuffTex,transparent:!0,blending:pe,depthWrite:!1}));y.scale.set(4.2,4.2,1),y.position.y=1.6,E.add(S,y),E.visible=!1,M(w,_.det+.06,(C,z)=>{const F=Math.min(1,z/_.det);w.position.lerpVectors(d,T,F),w.position.y+=.45+4*F*(1-F)*.62,w.rotation.x+=C*8},.21),f(E,1.35,(C,z,F)=>{if(z<_.det)return;E.visible=!0;const H=(z-_.det)/(F-_.det);b.uniforms.uTime.value=z,b.uniforms.uOpacity.value=Math.max(0,1-H);const j=H<.2?H/.2:1+H*.3;E.scale.setScalar(j),y.material.opacity=Math.max(0,.9*(1-H))})})}else if(n===2){const v=Uo(1.3),m=new bt;m.position.copy(d).addScaledVector(h,.8),m.rotation.y=r,c&&(m.position.copy(i).addScaledVector(u,.28).addScaledVector(h,.61),m.position.y+=1.61,m.lookAt(c));const _=c?Math.max(.2,m.position.distanceTo(c)):32,T=new P(new Rt(.26,.26,_,16),new ie({color:16775388}));T.rotation.x=Math.PI/2,T.position.z=_/2;const w=new P(new Rt(.95,1.15,_,22,12,!0),v);w.rotation.x=Math.PI/2,w.position.z=_/2,m.add(T,w);const b=c?2:5;for(let E=0;E<2;E++){const S=[];for(let y=0;y<=32;y++){const C=y/32,z=C*Math.PI*2*b+E*Math.PI;S.push(new R(Math.cos(z)*1.05,Math.sin(z)*1.05,C*_))}m.add(new P(ke(S,.14,.04,48,7),new ie({color:16758531,transparent:!0,opacity:.88,blending:pe})))}m.scale.set(.1,.1,.05),f(m,1.45,(E,S,y)=>{v.uniforms.uTime.value=S;const C=S/y,F=(C<.15?C/.15:C>.78?Math.max(.01,(1-C)/.22):1)*(c?.26:.61);m.scale.set(F,F,Math.min(1,C*(c?3.2:6.5))),m.rotation.z+=E*4.5})}else if(n===3)l1(f,i,r,a);else{p(8.5,.42,9,"fire");const v=i.clone().addScaledVector(h,8.5);a&&(v.y=a(v.x,v.z)),x(v,"hoa",9.2,2.7);const m=Uo(1.25),_=new bt;_.position.copy(v);const T=new Lt({color:2692884,emissive:8002058,emissiveIntensity:.55,roughness:.85}),w=[{x:0,z:0,r:2.35,h:4,jetH:11.2}];for(let S=0;S<5;S++){const y=S/5*Math.PI*2;w.push({x:Math.cos(y)*6,z:Math.sin(y)*6,r:1.65,h:2.8,jetH:7.5})}w.forEach((S,y)=>{const C=new P(u1(S.r*.36,S.r,S.h,y+3),T);C.position.set(S.x,0,S.z);const z=new P(new Rt(S.r*.55,S.r*.34,S.jetH,16,8,!0),m);z.position.set(S.x,S.h*.8+S.jetH*.48,S.z),_.add(C,z)});const b=new Lt({color:16756224,emissive:16727296,emissiveIntensity:1.6}),E=[];for(let S=0;S<18;S++){const y=w[S%w.length],C=S/18*Math.PI*2,z=new P(new Vn(.42,1),b);_.add(z),E.push({mesh:z,sx:y.x,sy:y.h,sz:y.z,tx:Math.cos(C)*(6.5+S%3*2.4),tz:Math.sin(C)*(6.5+S%3*2.4),peak:6.2+S%4*1.8,delay:S%6*.08})}_.scale.set(1,.05,1),f(_,2.7,(S,y,C)=>{m.uniforms.uTime.value=y;const z=y/C,F=z<.18?z/.18:z>.8?Math.max(.01,(1-z)/.2):1;_.scale.set(1,F,1);for(const H of E){const j=Math.max(0,Math.min(1,(y-H.delay)/1.25));H.mesh.position.set(H.sx+(H.tx-H.sx)*j,H.sy*(1-j)+4*j*(1-j)*H.peak+.35,H.sz+(H.tz-H.sz)*j),H.mesh.rotation.x+=S*6}})}return}if(g==="tho"){const v=Ja(),m=new Lt({color:15117630,emissive:10710038,emissiveIntensity:.62,metalness:.88,roughness:.26});if(n===0){for(let E=0;E<3;E++)p(3+E*4,.1+E*.15,2.8,"rock");const _=new bt;_.position.copy(i),_.rotation.y=r;const T=new P(new Me(4.2,13),new ie({map:l.earthFissureTex,transparent:!0,blending:pe,depthWrite:!1}));T.rotation.x=-Math.PI/2,T.position.set(0,.08,6.8),_.add(T);const w=[];for(let E=0;E<10;E++){const S=E%2===0?-1:1,y=1.8+E*1.15,C=1.85+E%3*.72,z=new P(Oo(.62,C,E+7),E%3===0?m:v);z.position.set(S*(1+E%2*.28),-1.8,y),z.rotation.z=-S*.3,z.rotation.y=E*.8,_.add(z),w.push({mesh:z,targetY:0,delay:E*.045})}const b=new ze(new Oe({map:l.starFlares.tho,transparent:!0,blending:pe,depthWrite:!1}));b.scale.set(2.08,2.08,1),b.position.set(0,1.2,4.2),_.add(b),f(_,1.35,(E,S,y)=>{const C=S/y;T.scale.y=Math.min(1,C*3.8);const z=C>.72?Math.max(.01,(1-C)/.28):1;for(const F of w){if(S<F.delay)continue;const H=Math.min(1,(S-F.delay)/.18);F.mesh.position.y=-1.4+H*(F.targetY+1.4)}_.scale.y=z})}else if(n===1){p(o??5.2,.68,4.1,"rock");const _=i.clone().addScaledVector(h,o??5.2);a&&(_.y=a(_.x,_.z)),x(_,"tho",5.2,1.75);const T=new bt;T.position.copy(_);for(let b=0;b<10;b++){const E=b/10*Math.PI*2,S=new P(new Vn(.68,1),v);S.scale.set(1.25,.72,.92),S.position.set(Math.cos(E)*3.2,.35,Math.sin(E)*3.2),T.add(S)}const w=[];for(let b=0;b<10;b++){const E=b/10*Math.PI*2+.3,S=new P(new Vn(.45+b%3*.15,1),b%2===0?v:m);T.add(S),w.push({mesh:S,vx:Math.cos(E)*(4.5+b%3*1.4),vz:Math.sin(E)*(4.5+b%3*1.4),peak:4+b%3*1.5})}for(let b=0;b<8;b++){const E=b/8*Math.PI*2,S=new ze(new Oe({map:l.sandPuffTex,transparent:!0,opacity:.78,depthWrite:!1}));S.scale.set(3.5,3.5,1),S.position.set(Math.cos(E)*2.5,1.3,Math.sin(E)*2.5),T.add(S)}f(T,2.18,(b,E,S)=>{T.visible=E>=.68;const y=Xl.clamp((E-.68)/1.15,0,1);for(const C of w)C.mesh.position.set(C.vx*y,.4+4*y*(1-y)*C.peak,C.vz*y),C.mesh.rotation.x+=b*5;E>S-.38&&T.scale.setScalar(Math.max(.01,(S-E)/.38))})}else if(n===2){p(4.4,.19,4.8,"rock");const _=new bt;_.position.copy(i).addScaledVector(h,4.4),_.rotation.y=r;for(let T=0;T<5;T++){const w=(T-2)/2,b=w*3.6,E=-w*w*1.25,S=3.55-Math.abs(w)*.55,y=new bt;y.position.set(b,0,E),y.rotation.y=-w*.34;const C=new P(new Rt(.95,1.18,S,6),v);C.scale.set(1,1,.52),C.position.y=S/2;const z=new P(new Rt(1.06,.98,.36,6),m);z.scale.set(1,1,.55),z.position.y=S+.1;const F=new P(new Me(1.25,1.25),new ie({map:l.runes.tho,transparent:!0,blending:pe,depthWrite:!1}));F.position.set(0,S*.55,.62);const H=F.clone();H.position.z=-.62,H.rotation.y=Math.PI;for(const j of[-1,1]){const J=new P(new te(.085,S,.94),m);J.position.set(j*.77,S/2,0),y.add(J);const it=new P(new te(.42,.48,.72),v);it.position.set(j*.51,S+.43,0),y.add(it)}y.add(C,z,F,H),_.add(y)}Je(_),_.scale.set(1,.02,1),f(_,3.2,(T,w,b)=>{const E=w/b,S=E<.16?E/.16:E>.84?Math.max(.01,(1-E)/.16):1;_.scale.set(1,S,1)})}else if(n===3){p(7,.74,3.9,"rock");const _=i.clone().addScaledVector(h,7);a&&(_.y=a(_.x,_.z));const T=h1(),w=new bt;w.position.copy(_);const b=new P(new Me(11.6,11.6),T);b.rotation.x=-Math.PI/2,b.position.y=.09,w.add(b);const E=[];for(let S=0;S<4;S++){const y=S/4*Math.PI*2+Math.PI/4,C=p1(1.45);C.position.set(Math.cos(y)*4.2,-2.5,Math.sin(y)*4.2),C.lookAt(0,2.2,0),w.add(C),E.push({mesh:C,a:y})}f(w,2.2,(S,y,C)=>{T.uniforms.uTime.value=y;const z=y/C;T.uniforms.uOpacity.value=z>.78?Math.max(0,(1-z)/.22):1;const F=z<.25?z/.25:z>.78?Math.max(0,(1-z)/.22):1,H=z>.28?Math.min(1,(z-.28)/.35):0;for(const j of E){const J=4.2-H*1.65;j.mesh.position.set(Math.cos(j.a)*J,-2.2+F*2.35,Math.sin(j.a)*J)}})}else{p(6.2,.56,7.8,"rock");const _=i.clone().addScaledVector(h,6.2);a&&(_.y=a(_.x,_.z)),x(_,"tho",10.5,2.8);const T=new bt;T.position.copy(_),T.rotation.y=r;const w=m1(1.85);w.position.set(0,1.5,-5.8),w.rotation.x=-.35,T.add(w);const b=new bt;for(let E=0;E<6;E++){const S=E/6*Math.PI*2,y=new P(new Me(2.6,10.5),new ie({map:l.earthFissureTex,transparent:!0,blending:pe,depthWrite:!1}));y.rotation.x=-Math.PI/2,y.rotation.z=-S,y.position.set(Math.sin(S)*5,.11,Math.cos(S)*5),b.add(y);const C=new P(new Vn(.95,1),E%2===0?v:m);C.scale.set(1,2.5,.9),C.position.set(Math.sin(S)*7.2,1.6,Math.cos(S)*7.2),C.rotation.z=-Math.sin(S)*.35,C.rotation.x=Math.cos(S)*.35,b.add(C)}b.scale.setScalar(.01),T.add(b),f(T,2.8,(E,S,y)=>{const C=Math.min(1,S/.56),z=C*C*C;if(w.rotation.x=-.35+z*1.85,S>=.5){const F=Math.min(1,(S-.5)/.25);b.scale.setScalar(F)}S>y-.45&&T.scale.setScalar(Math.max(.01,(y-S)/.45))})}}}function d2({scene:s,vfxEffects:t,fromPos:e,toPos:n,colorHex:i=16106818,elemId:r="kim",duration:o=2,onImpact:a=null}){const c=bh(),l=new R().subVectors(n,e),h=Math.max(1.5,l.length()),u=new bt;u.position.copy(e),u.lookAt(n);const d=Pr(i,16777215),f=new P(new Rt(.28,.4,h,14),new ie({color:16777215}));f.rotation.x=Math.PI/2,f.position.z=h/2;const p=new P(new Rt(.62,.88,h,16,1,!0),new ie({color:i,transparent:!0,opacity:.78,side:ce,depthWrite:!1}));p.rotation.x=Math.PI/2,p.position.z=h/2;const M=new P(new Rt(1.05,1.38,h,18,8,!0),d);M.rotation.x=Math.PI/2,M.position.z=h/2,u.add(f,p,M);for(let y=0;y<2;y++){const C=[];for(let F=0;F<=24;F++){const H=F/24,j=H*Math.PI*7+y*Math.PI,J=1.05*Math.sin(H*Math.PI)+.34;C.push(new R(Math.cos(j)*J,Math.sin(j)*J,H*h))}const z=new P(ke(C,.08,.22,26,6),new ie({color:i,transparent:!0,opacity:.94}));u.add(z)}const x=[];for(let y=0;y<6;y++){const C=new P(new Me(3+y*.48,3+y*.48),new ie({map:c.runes[r]||c.runes.kim,transparent:!0,opacity:.95,blending:pe,side:ce,depthWrite:!1}));C.position.z=y/5*h,u.add(C),x.push({mesh:C,baseZ:C.position.z})}const g=new ze(new Oe({map:c.starFlares[r]||c.starFlares.kim,transparent:!0,blending:pe,depthWrite:!1}));g.scale.set(4.2,4.2,1);const v=new ze(new Oe({map:c.starFlares[r]||c.starFlares.kim,transparent:!0,blending:pe,depthWrite:!1}));v.scale.set(.01,.01,1),v.position.z=h,u.add(g,v);const m=new bt;m.position.copy(n);const _=new P(new Os(1.2,2.3,36),new ie({color:i,transparent:!0,opacity:.9,side:ce,depthWrite:!1}));_.rotation.x=-Math.PI/2;const T=new P(new le(2.5,18,14),new ie({color:i,transparent:!0,opacity:.45,blending:pe,depthWrite:!1})),w=new P(new Rt(1.4,2.2,46,16,1,!0),new ie({color:i,transparent:!0,opacity:.58,blending:pe,side:ce,depthWrite:!1}));w.position.y=22,m.add(_,T,w),m.visible=!1;const b=new bt;b.add(u,m);const E=[];for(let y=0;y<18;y++){const C=new ze(new Oe({map:c.glowTex,color:i,transparent:!0,blending:pe,depthWrite:!1}));C.scale.set(.75,.75,1);const z=y/18*Math.PI*2,F=.8+y%4*.4;C.position.set(Math.cos(z)*F,Math.sin(z)*F,y/18*h),u.add(C),E.push({sp:C,a:z,rad:F,phase:y/18})}let S=!1;s.add(b),t.push({mesh:b,age:0,maxAge:o,update(y,C,z){const F=C/z;d.uniforms.uTime.value=C*2.5;const H=Math.min(1,F/.2),j=F<.12?.35+F/.12*.65:F>.84?Math.max(.01,(1-F)/.16):1+Math.sin(C*28)*.14;u.scale.set(j,j,H),M.rotation.y+=y*7.5,p.rotation.y-=y*4.5,x.forEach((it,Z)=>{it.mesh.rotation.z+=y*(Z%2===0?4.5:-4.5),it.mesh.scale.setScalar(1+Math.sin(C*11+Z)*.24)}),E.forEach(it=>{const Z=(it.phase+C*1.9)%1,xt=it.a+C*5.2;it.sp.position.set(Math.cos(xt)*it.rad,Math.sin(xt)*it.rad,Z*h)});const J=H>=.98;if(v.scale.setScalar(J?9.2+Math.sin(C*24)*2.2:.01),m.visible=J,J){const it=Math.min(1,(F-.2)/.8),Z=F>.82?Math.max(0,(1-F)/.18):1;_.scale.setScalar(1+it*4.2),_.material.opacity=.85*(1-it*.75)*Z,T.scale.setScalar(1+Math.sin(it*Math.PI)*1.15),T.material.opacity=.48*Z,w.scale.set(1+Math.sin(C*16)*.18,Math.min(1,it*3.5),1+Math.sin(C*16)*.18),w.material.opacity=.56*Z}!S&&F>=.86&&(S=!0,a==null||a())}})}export{Vn as $,pe as A,be as B,S1 as C,y1 as D,xf as E,qt as F,bt as G,Bs as H,D1 as I,nh as J,$t as K,tu as L,P as M,ei as N,ph as O,gn as P,jt as Q,_1 as R,sn as S,v1 as T,sf as U,$ as V,Ti as W,I1 as X,P1 as Y,oe as Z,Lt as _,Ct as a,k1 as a$,Rt as a0,He as a1,qe as a2,en as a3,ce as a4,Or as a5,Os as a6,n2 as a7,x1 as a8,vf as a9,z1 as aA,Te as aB,si as aC,Fs as aD,Xl as aE,K1 as aF,Z1 as aG,A1 as aH,R1 as aI,W1 as aJ,X1 as aK,q1 as aL,ch as aM,Kg as aN,H1 as aO,El as aP,o2 as aQ,a2 as aR,F1 as aS,l2 as aT,c2 as aU,_f as aV,w1 as aW,e2 as aX,th as aY,Nh as aZ,B1 as a_,C1 as aa,L1 as ab,Ke as ac,ae as ad,N1 as ae,ln as af,Je as ag,_u as ah,Ne as ai,te as aj,ve as ak,wh as al,Rf as am,Cl as an,r2 as ao,yh as ap,s2 as aq,t1 as ar,bl as as,n1 as at,e1 as au,V1 as av,G1 as aw,In as ax,dh as ay,t2 as az,R as b,j1 as b0,J1 as b1,$1 as b2,Q1 as b3,U1 as b4,i2 as b5,h2 as b6,Ye as b7,Hr as b8,f2 as b9,d2 as ba,Ci as bb,u2 as bc,b1 as bd,ie as c,me as d,ye as e,eu as f,nu as g,iu as h,ru as i,ou as j,su as k,Y1 as l,hf as m,T1 as n,Nn as o,E1 as p,tl as q,O1 as r,M1 as s,le as t,$a as u,Xg as v,Me as w,ze as x,Oe as y,Qe as z};
