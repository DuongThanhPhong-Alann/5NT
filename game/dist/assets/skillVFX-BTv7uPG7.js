(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wo="174",vh=0,Ko=1,yh=2,yl=1,Mh=2,Fn=3,zn=0,Ye=1,oe=2,Jn=0,jn=1,fe=2,Zo=3,$o=4,Sh=5,pi=100,wh=101,bh=102,Th=103,Eh=104,Ch=200,Ah=201,Rh=202,Ph=203,Ia=204,La=205,Ih=206,Lh=207,Nh=208,Dh=209,Uh=210,Fh=211,Oh=212,Bh=213,zh=214,Na=0,Da=1,Ua=2,$i=3,Fa=4,Oa=5,Ba=6,za=7,Ml=0,kh=1,Hh=2,Qn=0,Gh=1,Vh=2,Wh=3,Xh=4,qh=5,Yh=6,Kh=7,Sl=300,Ji=301,ji=302,ka=303,Ha=304,Fr=306,Fe=1e3,_i=1001,Ga=1002,on=1003,Zh=1004,Bs=1005,pn=1006,Vr=1007,xi=1008,kn=1009,wl=1010,bl=1011,Ts=1012,bo=1013,vi=1014,En=1015,Ls=1016,To=1017,Eo=1018,Qi=1020,Tl=35902,El=1021,Cl=1022,wn=1023,Al=1024,Rl=1025,Yi=1026,ts=1027,Co=1028,Ao=1029,Pl=1030,Ro=1031,Po=1033,Mr=33776,Sr=33777,wr=33778,br=33779,Va=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,Ka=37492,Za=37496,$a=37808,Ja=37809,ja=37810,Qa=37811,to=37812,eo=37813,no=37814,io=37815,so=37816,ro=37817,ao=37818,oo=37819,co=37820,lo=37821,Tr=36492,ho=36494,uo=36495,Il=36283,fo=36284,po=36285,mo=36286,$h=3200,Jh=3201,Io=0,jh=1,Kn="",$t="srgb",es="srgb-linear",Ar="linear",ye="srgb",Ti=7680,Jo=519,Qh=512,tu=513,eu=514,Ll=515,nu=516,iu=517,su=518,ru=519,go=35044,jo="300 es",On=2e3,Rr=2001;class is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qo=1234567;const Ms=Math.PI/180,Es=180/Math.PI;function Cn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function Lo(s,t){return(s%t+t)%t}function au(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ou(s,t,e){return s!==t?(e-s)/(t-s):0}function Ss(s,t,e){return(1-e)*s+e*t}function cu(s,t,e,n){return Ss(s,t,1-Math.exp(-e*n))}function lu(s,t=1){return t-Math.abs(Lo(s,t*2)-t)}function hu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function uu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function fu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function du(s,t){return s+Math.random()*(t-s)}function pu(s){return s*(.5-Math.random())}function mu(s){s!==void 0&&(Qo=s);let t=Qo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gu(s){return s*Ms}function _u(s){return s*Es}function xu(s){return(s&s-1)===0&&s!==0}function vu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function yu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Mu(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),p=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*h,c*u,c*p,o*l);break;case"YZY":s.set(c*p,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*p,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*d,o*l);break;case"YXY":s.set(c*d,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Sn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _e(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Su={DEG2RAD:Ms,RAD2DEG:Es,generateUUID:Cn,clamp:te,euclideanModulo:Lo,mapLinear:au,inverseLerp:ou,lerp:Ss,damp:cu,pingpong:lu,smoothstep:hu,smootherstep:uu,randInt:fu,randFloat:du,randFloatSpread:pu,seededRandom:mu,degToRad:gu,radToDeg:_u,isPowerOfTwo:xu,ceilPowerOfTwo:vu,floorPowerOfTwo:yu,setQuaternionFromProperEuler:Mu,normalize:_e,denormalize:Sn};class Z{constructor(t=0,e=0){Z.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,i,r,a,o,c,l){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],d=n[5],g=n[8],_=i[0],f=i[3],m=i[6],y=i[1],v=i[4],x=i[7],S=i[2],M=i[5],T=i[8];return r[0]=a*_+o*y+c*S,r[3]=a*f+o*v+c*M,r[6]=a*m+o*x+c*T,r[1]=l*_+h*y+u*S,r[4]=l*f+h*v+u*M,r[7]=l*m+h*x+u*T,r[2]=p*_+d*y+g*S,r[5]=p*f+d*v+g*M,r[8]=p*m+d*x+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,p=o*c-h*r,d=l*r-a*c,g=e*u+n*p+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*l-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=p*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-o*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Wr.makeScale(t,e)),this}rotate(t){return this.premultiply(Wr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wr=new jt;function Nl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Cs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wu(){const s=Cs("canvas");return s.style.display="block",s}const tc={};function ui(s){s in tc||(tc[s]=!0,console.warn(s))}function bu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Tu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Eu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ec=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cu(){const s={enabled:!0,workingColorSpace:es,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?Ar:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[es]:{primaries:t,whitePoint:n,transfer:Ar,toXYZ:ec,fromXYZ:nc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:ec,fromXYZ:nc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),s}const pe=Cu();function Bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ki(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ei;class Au{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ei===void 0&&(Ei=Cs("canvas")),Ei.width=t.width,Ei.height=t.height;const n=Ei.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ei}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Cs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ru=0;class No{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Cn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Xr(i[a].image)):r.push(Xr(i[a]))}else r=Xr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Xr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Au.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pu=0;class Ge extends is{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=_i,i=_i,r=pn,a=xi,o=wn,c=kn,l=Ge.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Cn(),this.name="",this.source=new No(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fe:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fe:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Sl;Ge.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,i=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],p=c[1],d=c[5],g=c[9],_=c[2],f=c[6],m=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(g+f)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,x=(d+1)/2,S=(m+1)/2,M=(h+p)/4,T=(u+_)/4,C=(g+f)/4;return v>x&&v>S?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=M/n,r=T/n):x>S?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=M/i,r=C/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=T/r,i=C/r),this.set(n,i,r,e),this}let y=Math.sqrt((f-g)*(f-g)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(u-_)/y,this.z=(p-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Iu extends is{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ge(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new No(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends Iu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Dl extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lu extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ns{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const p=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==p||l!==d||h!==g){let f=1-o;const m=c*p+l*d+h*g+u*_,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const S=Math.sqrt(v),M=Math.atan2(S,m*y);f=Math.sin(f*M)/S,o=Math.sin(o*M)/S}const x=o*y;if(c=c*f+p*x,l=l*f+d*x,h=h*f+g*x,u=u*f+_*x,f===1-o){const S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],p=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*p,t[e+1]=c*g+h*p+l*u-o*d,t[e+2]=l*g+h*d+o*p-c*u,t[e+3]=h*g-o*u-c*p-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),p=c(n/2),d=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=p*h*u+l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u+p*d*g;break;case"YZX":this._x=p*h*u+l*d*g,this._y=l*d*u+p*h*g,this._z=l*h*g-p*d*u,this._w=l*h*u-p*d*g;break;case"XZY":this._x=p*h*u-l*d*g,this._y=l*d*u-p*h*g,this._z=l*h*g+p*d*u,this._w=l*h*u+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ic.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ic.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qr.copy(this).projectOnVector(t),this.sub(qr)}reflect(t){return this.sub(qr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qr=new R,ic=new Ns;class Si{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zs.copy(n.boundingBox)),zs.applyMatrix4(t.matrixWorld),this.union(zs)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(os),ks.subVectors(this.max,os),Ci.subVectors(t.a,os),Ai.subVectors(t.b,os),Ri.subVectors(t.c,os),Gn.subVectors(Ai,Ci),Vn.subVectors(Ri,Ai),ri.subVectors(Ci,Ri);let e=[0,-Gn.z,Gn.y,0,-Vn.z,Vn.y,0,-ri.z,ri.y,Gn.z,0,-Gn.x,Vn.z,0,-Vn.x,ri.z,0,-ri.x,-Gn.y,Gn.x,0,-Vn.y,Vn.x,0,-ri.y,ri.x,0];return!Yr(e,Ci,Ai,Ri,ks)||(e=[1,0,0,0,1,0,0,0,1],!Yr(e,Ci,Ai,Ri,ks))?!1:(Hs.crossVectors(Gn,Vn),e=[Hs.x,Hs.y,Hs.z],Yr(e,Ci,Ai,Ri,ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Pn=[new R,new R,new R,new R,new R,new R,new R,new R],_n=new R,zs=new Si,Ci=new R,Ai=new R,Ri=new R,Gn=new R,Vn=new R,ri=new R,os=new R,ks=new R,Hs=new R,ai=new R;function Yr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ai.fromArray(s,r);const o=i.x*Math.abs(ai.x)+i.y*Math.abs(ai.y)+i.z*Math.abs(ai.z),c=t.dot(ai),l=e.dot(ai),h=n.dot(ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Nu=new Si,cs=new R,Kr=new R;class ni{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Nu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(cs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(Kr)),this.expandByPoint(cs.copy(t.center).sub(Kr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const In=new R,Zr=new R,Gs=new R,Wn=new R,$r=new R,Vs=new R,Jr=new R;class Or{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Zr.copy(t).add(e).multiplyScalar(.5),Gs.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(Zr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Gs),o=Wn.dot(this.direction),c=-Wn.dot(Gs),l=Wn.lengthSq(),h=Math.abs(1-a*a);let u,p,d,g;if(h>0)if(u=a*c-o,p=a*o-c,g=r*h,u>=0)if(p>=-g)if(p<=g){const _=1/h;u*=_,p*=_,d=u*(u+a*p+2*o)+p*(a*u+p+2*c)+l}else p=r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Zr).addScaledVector(Gs,p),d}intersectSphere(t,e){In.subVectors(t.center,this.origin);const n=In.dot(this.direction),i=In.dot(In)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,i=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,i=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,i,r){$r.subVectors(e,t),Vs.subVectors(n,t),Jr.crossVectors($r,Vs);let a=this.direction.dot(Jr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wn.subVectors(this.origin,t);const c=o*this.direction.dot(Vs.crossVectors(Wn,Vs));if(c<0)return null;const l=o*this.direction.dot($r.cross(Wn));if(l<0||c+l>a)return null;const h=-o*Wn.dot(Jr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,i,r,a,o,c,l,h,u,p,d,g,_,f){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,p,d,g,_,f)}set(t,e,n,i,r,a,o,c,l,h,u,p,d,g,_,f){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=p,m[3]=d,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Pi.setFromMatrixColumn(t,0).length(),r=1/Pi.setFromMatrixColumn(t,1).length(),a=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const p=a*h,d=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=p-_*l,e[9]=-o*c,e[2]=_-p*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const p=c*h,d=c*u,g=l*h,_=l*u;e[0]=p+_*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=_+p*o,e[10]=a*c}else if(t.order==="ZXY"){const p=c*h,d=c*u,g=l*h,_=l*u;e[0]=p-_*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=_-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const p=a*h,d=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=p*l+_,e[1]=c*u,e[5]=_*l+p,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const p=a*c,d=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-p*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=p-_*u}else if(t.order==="XZY"){const p=a*c,d=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=p*u+_,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=_*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Du,t,Uu)}lookAt(t,e,n){const i=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),Xn.crossVectors(n,nn),Xn.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),Xn.crossVectors(n,nn)),Xn.normalize(),Ws.crossVectors(nn,Xn),i[0]=Xn.x,i[4]=Ws.x,i[8]=nn.x,i[1]=Xn.y,i[5]=Ws.y,i[9]=nn.y,i[2]=Xn.z,i[6]=Ws.z,i[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],d=n[13],g=n[2],_=n[6],f=n[10],m=n[14],y=n[3],v=n[7],x=n[11],S=n[15],M=i[0],T=i[4],C=i[8],E=i[12],w=i[1],D=i[5],H=i[9],z=i[13],J=i[2],ot=i[6],et=i[10],tt=i[14],K=i[3],_t=i[7],yt=i[11],Ct=i[15];return r[0]=a*M+o*w+c*J+l*K,r[4]=a*T+o*D+c*ot+l*_t,r[8]=a*C+o*H+c*et+l*yt,r[12]=a*E+o*z+c*tt+l*Ct,r[1]=h*M+u*w+p*J+d*K,r[5]=h*T+u*D+p*ot+d*_t,r[9]=h*C+u*H+p*et+d*yt,r[13]=h*E+u*z+p*tt+d*Ct,r[2]=g*M+_*w+f*J+m*K,r[6]=g*T+_*D+f*ot+m*_t,r[10]=g*C+_*H+f*et+m*yt,r[14]=g*E+_*z+f*tt+m*Ct,r[3]=y*M+v*w+x*J+S*K,r[7]=y*T+v*D+x*ot+S*_t,r[11]=y*C+v*H+x*et+S*yt,r[15]=y*E+v*z+x*tt+S*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],p=t[10],d=t[14],g=t[3],_=t[7],f=t[11],m=t[15];return g*(+r*c*u-i*l*u-r*o*p+n*l*p+i*o*d-n*c*d)+_*(+e*c*d-e*l*p+r*a*p-i*a*d+i*l*h-r*c*h)+f*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+m*(-i*o*h-e*c*u+e*o*p+i*a*u-n*a*p+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],p=t[10],d=t[11],g=t[12],_=t[13],f=t[14],m=t[15],y=u*f*l-_*p*l+_*c*d-o*f*d-u*c*m+o*p*m,v=g*p*l-h*f*l-g*c*d+a*f*d+h*c*m-a*p*m,x=h*_*l-g*u*l+g*o*d-a*_*d-h*o*m+a*u*m,S=g*u*c-h*_*c-g*o*p+a*_*p+h*o*f-a*u*f,M=e*y+n*v+i*x+r*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/M;return t[0]=y*T,t[1]=(_*p*r-u*f*r-_*i*d+n*f*d+u*i*m-n*p*m)*T,t[2]=(o*f*r-_*c*r+_*i*l-n*f*l-o*i*m+n*c*m)*T,t[3]=(u*c*r-o*p*r-u*i*l+n*p*l+o*i*d-n*c*d)*T,t[4]=v*T,t[5]=(h*f*r-g*p*r+g*i*d-e*f*d-h*i*m+e*p*m)*T,t[6]=(g*c*r-a*f*r-g*i*l+e*f*l+a*i*m-e*c*m)*T,t[7]=(a*p*r-h*c*r+h*i*l-e*p*l-a*i*d+e*c*d)*T,t[8]=x*T,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*m-e*u*m)*T,t[10]=(a*_*r-g*o*r+g*n*l-e*_*l-a*n*m+e*o*m)*T,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*T,t[12]=S*T,t[13]=(h*_*i-g*u*i+g*n*p-e*_*p-h*n*f+e*u*f)*T,t[14]=(g*o*i-a*_*i-g*n*c+e*_*c+a*n*f-e*o*f)*T,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*p+e*o*p)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,p=r*l,d=r*h,g=r*u,_=a*h,f=a*u,m=o*u,y=c*l,v=c*h,x=c*u,S=n.x,M=n.y,T=n.z;return i[0]=(1-(_+m))*S,i[1]=(d+x)*S,i[2]=(g-v)*S,i[3]=0,i[4]=(d-x)*M,i[5]=(1-(p+m))*M,i[6]=(f+y)*M,i[7]=0,i[8]=(g+v)*T,i[9]=(f-y)*T,i[10]=(1-(p+_))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Pi.set(i[0],i[1],i[2]).length();const a=Pi.set(i[4],i[5],i[6]).length(),o=Pi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],xn.copy(this);const l=1/r,h=1/a,u=1/o;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=On){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),p=(n+i)/(n-i);let d,g;if(o===On)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Rr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=On){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(a-r),p=(e+t)*l,d=(n+i)*h;let g,_;if(o===On)g=(a+r)*u,_=-2*u;else if(o===Rr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Pi=new R,xn=new he,Du=new R(0,0,0),Uu=new R(1,1,1),Xn=new R,Ws=new R,nn=new R,sc=new he,rc=new Ns;class An{constructor(t=0,e=0,n=0,i=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],p=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rc.setFromEuler(this),this.setFromQuaternion(rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Do{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Fu=0;const ac=new R,Ii=new Ns,Ln=new he,Xs=new R,ls=new R,Ou=new R,Bu=new Ns,oc=new R(1,0,0),cc=new R(0,1,0),lc=new R(0,0,1),hc={type:"added"},zu={type:"removed"},Li={type:"childadded",child:null},jr={type:"childremoved",child:null};class Ae extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new R,e=new An,n=new Ns,i=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new jt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(oc,t)}rotateY(t){return this.rotateOnAxis(cc,t)}rotateZ(t){return this.rotateOnAxis(lc,t)}translateOnAxis(t,e){return ac.copy(t).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oc,t)}translateY(t){return this.translateOnAxis(cc,t)}translateZ(t){return this.translateOnAxis(lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xs.copy(t):Xs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ls,Xs,this.up):Ln.lookAt(Xs,ls,this.up),this.quaternion.setFromRotationMatrix(Ln),i&&(Ln.extractRotation(i.matrixWorld),Ii.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hc),Li.child=t,this.dispatchEvent(Li),Li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zu),jr.child=t,this.dispatchEvent(jr),jr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hc),Li.child=t,this.dispatchEvent(Li),Li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,Ou),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Bu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ae.DEFAULT_UP=new R(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new R,Nn=new R,Qr=new R,Dn=new R,Ni=new R,Di=new R,uc=new R,ta=new R,ea=new R,na=new R,ia=new Me,sa=new Me,ra=new Me;class dn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),vn.subVectors(t,e),i.cross(vn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){vn.subVectors(i,e),Nn.subVectors(n,e),Qr.subVectors(t,e);const a=vn.dot(vn),o=vn.dot(Nn),c=vn.dot(Qr),l=Nn.dot(Nn),h=Nn.dot(Qr),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const p=1/u,d=(l*c-o*h)*p,g=(a*h-o*c)*p;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Dn.x),c.addScaledVector(a,Dn.y),c.addScaledVector(o,Dn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return ia.setScalar(0),sa.setScalar(0),ra.setScalar(0),ia.fromBufferAttribute(t,e),sa.fromBufferAttribute(t,n),ra.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ia,r.x),a.addScaledVector(sa,r.y),a.addScaledVector(ra,r.z),a}static isFrontFacing(t,e,n,i){return vn.subVectors(n,e),Nn.subVectors(t,e),vn.cross(Nn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),vn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Ni.subVectors(i,n),Di.subVectors(r,n),ta.subVectors(t,n);const c=Ni.dot(ta),l=Di.dot(ta);if(c<=0&&l<=0)return e.copy(n);ea.subVectors(t,i);const h=Ni.dot(ea),u=Di.dot(ea);if(h>=0&&u<=h)return e.copy(i);const p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Ni,a);na.subVectors(t,r);const d=Ni.dot(na),g=Di.dot(na);if(g>=0&&d<=g)return e.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Di,o);const f=h*g-d*u;if(f<=0&&u-h>=0&&d-g>=0)return uc.subVectors(r,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(uc,o);const m=1/(f+_+p);return a=_*m,o=p*m,e.copy(n).addScaledVector(Ni,a).addScaledVector(Di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ul={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},qs={h:0,s:0,l:0};function aa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Nt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$t){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=pe.workingColorSpace){if(t=Lo(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=aa(a,r,t+1/3),this.g=aa(a,r,t),this.b=aa(a,r,t-1/3)}return pe.toWorkingColorSpace(this,i),this}setStyle(t,e=$t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$t){const n=Ul[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$t){return pe.fromWorkingColorSpace(We.copy(this),t),Math.round(te(We.r*255,0,255))*65536+Math.round(te(We.g*255,0,255))*256+Math.round(te(We.b*255,0,255))}getHexString(t=$t){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(We.copy(this),e);const n=We.r,i=We.g,r=We.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=$t){pe.fromWorkingColorSpace(We.copy(this),t);const e=We.r,n=We.g,i=We.b;return t!==$t?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(qs);const n=Ss(qn.h,qs.h,e),i=Ss(qn.s,qs.s,e),r=Ss(qn.l,qs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new Nt;Nt.NAMES=Ul;let ku=0;class Hn extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=jn,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=La,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==jn&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class se extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new R,Ys=new Z;let Hu=0;class Qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=go,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ys.fromBufferAttribute(this,e),Ys.applyMatrix3(t),this.setXY(e,Ys.x,Ys.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==go&&(t.usage=this.usage),t}}class Fl extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ol extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qt extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Gu=0;const hn=new he,oa=new Ae,Ui=new R,sn=new Si,hs=new Si,ze=new R;class be extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nl(t)?Ol:Fl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return oa.lookAt(t),oa.updateMatrix(),this.applyMatrix4(oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];hs.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(sn.min,hs.min),sn.expandByPoint(ze),ze.addVectors(sn.max,hs.max),sn.expandByPoint(ze)):(sn.expandByPoint(hs.min),sn.expandByPoint(hs.max))}sn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ze.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ze));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ze.fromBufferAttribute(o,l),c&&(Ui.fromBufferAttribute(t,l),ze.add(Ui)),i=Math.max(i,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new R,c[C]=new R;const l=new R,h=new R,u=new R,p=new Z,d=new Z,g=new Z,_=new R,f=new R;function m(C,E,w){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,w),p.fromBufferAttribute(r,C),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,w),h.sub(l),u.sub(l),d.sub(p),g.sub(p);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(D),f.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),o[C].add(_),o[E].add(_),o[w].add(_),c[C].add(f),c[E].add(f),c[w].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,E=y.length;C<E;++C){const w=y[C],D=w.start,H=w.count;for(let z=D,J=D+H;z<J;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const v=new R,x=new R,S=new R,M=new R;function T(C){S.fromBufferAttribute(i,C),M.copy(S);const E=o[C];v.copy(E),v.sub(S.multiplyScalar(S.dot(E))).normalize(),x.crossVectors(M,E);const D=x.dot(c[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,D)}for(let C=0,E=y.length;C<E;++C){const w=y[C],D=w.start,H=w.count;for(let z=D,J=D+H;z<J;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);const i=new R,r=new R,a=new R,o=new R,c=new R,l=new R,h=new R,u=new R;if(t)for(let p=0,d=t.count;p<d;p+=3){const g=t.getX(p+0),_=t.getX(p+1),f=t.getX(p+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,f),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let p=0,d=e.count;p<d;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,p=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,f=c.length;_<f;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let m=0;m<h;m++)p[g++]=l[d++]}return new Qe(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const p=l[h],d=t(p,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fc=new he,oi=new Or,Ks=new ni,dc=new R,Zs=new R,$s=new R,Js=new R,ca=new R,js=new R,pc=new R,Qs=new R;class P extends Ae{constructor(t=new be,e=new se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){js.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(ca.fromBufferAttribute(u,t),a?js.addScaledVector(ca,h):js.addScaledVector(ca.sub(e),h))}e.add(js)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(Ks.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Ks,dc)===null||oi.origin.distanceToSquared(dc)>(t.far-t.near)**2))&&(fc.copy(r).invert(),oi.copy(t.ray).applyMatrix4(fc),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const f=p[g],m=a[f.materialIndex],y=Math.max(f.start,d.start),v=Math.min(o.count,Math.min(f.start+f.count,d.start+d.count));for(let x=y,S=v;x<S;x+=3){const M=o.getX(x),T=o.getX(x+1),C=o.getX(x+2);i=tr(this,m,t,n,l,h,u,M,T,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let f=g,m=_;f<m;f+=3){const y=o.getX(f),v=o.getX(f+1),x=o.getX(f+2);i=tr(this,a,t,n,l,h,u,y,v,x),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const f=p[g],m=a[f.materialIndex],y=Math.max(f.start,d.start),v=Math.min(c.count,Math.min(f.start+f.count,d.start+d.count));for(let x=y,S=v;x<S;x+=3){const M=x,T=x+1,C=x+2;i=tr(this,m,t,n,l,h,u,M,T,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let f=g,m=_;f<m;f+=3){const y=f,v=f+1,x=f+2;i=tr(this,a,t,n,l,h,u,y,v,x),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}}}function Vu(s,t,e,n,i,r,a,o){let c;if(t.side===Ye?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===zn,o),c===null)return null;Qs.copy(o),Qs.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Qs);return l<e.near||l>e.far?null:{distance:l,point:Qs.clone(),object:s}}function tr(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,Zs),s.getVertexPosition(c,$s),s.getVertexPosition(l,Js);const h=Vu(s,t,e,n,Zs,$s,Js,pc);if(h){const u=new R;dn.getBarycoord(pc,Zs,$s,Js,u),i&&(h.uv=dn.getInterpolatedAttribute(i,o,c,l,u,new Z)),r&&(h.uv1=dn.getInterpolatedAttribute(r,o,c,l,u,new Z)),a&&(h.normal=dn.getInterpolatedAttribute(a,o,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:c,c:l,normal:new R,materialIndex:0};dn.getNormal(Zs,$s,Js,p.normal),h.face=p,h.barycoord=u}return h}class ie extends be{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let p=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function g(_,f,m,y,v,x,S,M,T,C,E){const w=x/T,D=S/C,H=x/2,z=S/2,J=M/2,ot=T+1,et=C+1;let tt=0,K=0;const _t=new R;for(let yt=0;yt<et;yt++){const Ct=yt*D-z;for(let Xt=0;Xt<ot;Xt++){const ee=Xt*w-H;_t[_]=ee*y,_t[f]=Ct*v,_t[m]=J,l.push(_t.x,_t.y,_t.z),_t[_]=0,_t[f]=0,_t[m]=M>0?1:-1,h.push(_t.x,_t.y,_t.z),u.push(Xt/T),u.push(1-yt/C),tt+=1}}for(let yt=0;yt<C;yt++)for(let Ct=0;Ct<T;Ct++){const Xt=p+Ct+ot*yt,ee=p+Ct+ot*(yt+1),W=p+(Ct+1)+ot*(yt+1),it=p+(Ct+1)+ot*yt;c.push(Xt,ee,it),c.push(ee,W,it),K+=6}o.addGroup(d,K,E),d+=K,p+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ie(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ns(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function $e(s){const t={};for(let e=0;e<s.length;e++){const n=ns(s[e]);for(const i in n)t[i]=n[i]}return t}function Wu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Bl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const Xu={clone:ns,merge:$e};var qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qu,this.fragmentShader=Yu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=Wu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class zl extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yn=new R,mc=new Z,gc=new Z;class fn extends zl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Es*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,mc,gc),e.subVectors(gc,mc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fi=-90,Oi=1;class Ku extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new fn(Fi,Oi,t,e);i.layers=this.layers,this.add(i);const r=new fn(Fi,Oi,t,e);r.layers=this.layers,this.add(r);const a=new fn(Fi,Oi,t,e);a.layers=this.layers,this.add(a);const o=new fn(Fi,Oi,t,e);o.layers=this.layers,this.add(o);const c=new fn(Fi,Oi,t,e);c.layers=this.layers,this.add(c);const l=new fn(Fi,Oi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class kl extends Ge{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ji,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zu extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new kl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ie(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Jn});r.uniforms.tEquirect.value=e;const a=new P(i,r),o=e.minFilter;return e.minFilter===xi&&(e.minFilter=pn),new Ku(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class Ot extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $u={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const f=e.getJointPose(_,n),m=this._getHandJoint(l,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&p>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($u)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Hl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new Hl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ju extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ju{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=go,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ze=new R;class Pr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Sn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Pr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Re extends Hn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Bi;const us=new R,zi=new R,ki=new R,Hi=new Z,fs=new Z,Gl=new he,er=new R,ds=new R,nr=new R,_c=new Z,ha=new Z,xc=new Z;class Ne extends Ae{constructor(t=new Re){if(super(),this.isSprite=!0,this.type="Sprite",Bi===void 0){Bi=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ju(e,5);Bi.setIndex([0,1,2,0,2,3]),Bi.setAttribute("position",new Pr(n,3,0,!1)),Bi.setAttribute("uv",new Pr(n,2,3,!1))}this.geometry=Bi,this.material=t,this.center=new Z(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zi.setFromMatrixScale(this.matrixWorld),Gl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ki.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zi.multiplyScalar(-ki.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;ir(er.set(-.5,-.5,0),ki,a,zi,i,r),ir(ds.set(.5,-.5,0),ki,a,zi,i,r),ir(nr.set(.5,.5,0),ki,a,zi,i,r),_c.set(0,0),ha.set(1,0),xc.set(1,1);let o=t.ray.intersectTriangle(er,ds,nr,!1,us);if(o===null&&(ir(ds.set(-.5,.5,0),ki,a,zi,i,r),ha.set(0,1),o=t.ray.intersectTriangle(er,nr,ds,!1,us),o===null))return;const c=t.ray.origin.distanceTo(us);c<t.near||c>t.far||e.push({distance:c,point:us.clone(),uv:dn.getInterpolation(us,er,ds,nr,_c,ha,xc,new Z),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ir(s,t,e,n,i,r){Hi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(fs.x=r*Hi.x-i*Hi.y,fs.y=i*Hi.x+r*Hi.y):fs.copy(Hi),s.copy(t),s.x+=fs.x,s.y+=fs.y,s.applyMatrix4(Gl)}const sr=new R,vc=new R;class Qu extends Ae{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let n=0,i=e.length;n<i;n++){const r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const i=this.levels;let r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){sr.setFromMatrixPosition(this.matrixWorld);const i=t.ray.origin.distanceTo(sr);this.getObjectForDistance(i).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){sr.setFromMatrixPosition(t.matrixWorld),vc.setFromMatrixPosition(this.matrixWorld);const n=sr.distanceTo(vc)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let i=0,r=n.length;i<r;i++){const a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}}class tf extends Ge{constructor(t=null,e=1,n=1,i,r,a,o,c,l=on,h=on,u,p){super(null,a,o,c,l,h,i,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yc extends Qe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Gi=new he,Mc=new he,rr=[],Sc=new Si,ef=new he,ps=new P,ms=new ni;class Uo extends P{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ef)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gi),Sc.copy(t.boundingBox).applyMatrix4(Gi),this.boundingBox.union(Sc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gi),ms.copy(t.boundingSphere).applyMatrix4(Gi),this.boundingSphere.union(ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(n),t.ray.intersectsSphere(ms)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Gi),Mc.multiplyMatrices(n,Gi),ps.matrixWorld=Mc,ps.raycast(t,rr);for(let a=0,o=rr.length;a<o;a++){const c=rr[a];c.instanceId=r,c.object=this,e.push(c)}rr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tf(new Float32Array(i*this.count),i,this.count,Co,En));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ua=new R,nf=new R,sf=new jt;class fi{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ua.subVectors(n,e).cross(nf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ua),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||sf.getNormalMatrix(t),i=this.coplanarPoint(ua).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new ni,ar=new R;class Fo{constructor(t=new fi,e=new fi,n=new fi,i=new fi,r=new fi,a=new fi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],p=i[7],d=i[8],g=i[9],_=i[10],f=i[11],m=i[12],y=i[13],v=i[14],x=i[15];if(n[0].setComponents(c-r,p-l,f-d,x-m).normalize(),n[1].setComponents(c+r,p+l,f+d,x+m).normalize(),n[2].setComponents(c+a,p+h,f+g,x+y).normalize(),n[3].setComponents(c-a,p-h,f-g,x-y).normalize(),n[4].setComponents(c-o,p-u,f-_,x-v).normalize(),e===On)n[5].setComponents(c+o,p+u,f+_,x+v).normalize();else if(e===Rr)n[5].setComponents(o,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ar.x=i.normal.x>0?t.max.x:t.min.x,ar.y=i.normal.y>0?t.max.y:t.min.y,ar.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ar)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vl extends Hn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ir=new R,Lr=new R,wc=new he,gs=new Or,or=new ni,fa=new R,bc=new R;class rf extends Ae{constructor(t=new be,e=new Vl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ir.fromBufferAttribute(e,i-1),Lr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ir.distanceTo(Lr);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(i),or.radius+=r,t.ray.intersectsSphere(or)===!1)return;wc.copy(i).invert(),gs.copy(t.ray).applyMatrix4(wc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=d,f=g-1;_<f;_+=l){const m=h.getX(_),y=h.getX(_+1),v=cr(this,t,gs,c,m,y,_);v&&e.push(v)}if(this.isLineLoop){const _=h.getX(g-1),f=h.getX(d),m=cr(this,t,gs,c,_,f,g-1);m&&e.push(m)}}else{const d=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let _=d,f=g-1;_<f;_+=l){const m=cr(this,t,gs,c,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=cr(this,t,gs,c,g-1,d,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function cr(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(Ir.fromBufferAttribute(o,i),Lr.fromBufferAttribute(o,r),e.distanceSqToSegment(Ir,Lr,fa,bc)>n)return;fa.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(fa);if(!(l<t.near||l>t.far))return{distance:l,point:bc.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Tc=new R,Ec=new R;class af extends rf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Tc.fromBufferAttribute(e,i),Ec.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Tc.distanceTo(Ec);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class of extends Hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Cc=new he,_o=new Or,lr=new ni,hr=new R;class i1 extends Ae{constructor(t=new be,e=new of){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(i),lr.radius+=r,t.ray.intersectsSphere(lr)===!1)return;Cc.copy(i).invert(),_o.copy(t.ray).applyMatrix4(Cc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const p=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=p,_=d;g<_;g++){const f=l.getX(g);hr.fromBufferAttribute(u,f),Ac(hr,f,c,i,t,e,this)}}else{const p=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=p,_=d;g<_;g++)hr.fromBufferAttribute(u,g),Ac(hr,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ac(s,t,e,n,i,r,a){const o=_o.distanceSqToPoint(s);if(o<e){const c=new R;_o.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class re extends Ge{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wl extends Ge{constructor(t,e,n,i,r,a,o,c,l,h=Yi){if(h!==Yi&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Yi&&(n=vi),n===void 0&&h===ts&&(n=Qi),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:on,this.minFilter=c!==void 0?c:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new No(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],p=n[i+1]-h,d=(a-h)/p;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new Z:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new R,i=[],r=[],a=[],o=new R,c=new he;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(te(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(te(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Oo extends Rn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Z){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*u+this.aX,l=p*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class cf extends Oo{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Bo(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let p=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;p*=h,d*=h,i(a,o,p,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const ur=new R,da=new Bo,pa=new Bo,ma=new Bo;class Mn extends Rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(ur.subVectors(i[0],i[1]).add(i[0]),l=ur);const u=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(ur.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ur),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(p),d),f=Math.pow(p.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),f<1e-4&&(f=_),da.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,g,_,f),pa.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,g,_,f),ma.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,g,_,f)}else this.curveType==="catmullrom"&&(da.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),pa.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),ma.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return n.set(da.calc(c),pa.calc(c),ma.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Rc(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function lf(s,t){const e=1-s;return e*e*t}function hf(s,t){return 2*(1-s)*s*t}function uf(s,t){return s*s*t}function ws(s,t,e,n){return lf(s,t)+hf(s,e)+uf(s,n)}function ff(s,t){const e=1-s;return e*e*e*t}function df(s,t){const e=1-s;return 3*e*e*s*t}function pf(s,t){return 3*(1-s)*s*s*t}function mf(s,t){return s*s*s*t}function bs(s,t,e,n,i){return ff(s,t)+df(s,e)+pf(s,n)+mf(s,i)}class Xl extends Rn{constructor(t=new Z,e=new Z,n=new Z,i=new Z){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Z){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bs(t,i.x,r.x,a.x,o.x),bs(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gf extends Rn{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bs(t,i.x,r.x,a.x,o.x),bs(t,i.y,r.y,a.y,o.y),bs(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ql extends Rn{constructor(t=new Z,e=new Z){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _f extends Rn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yl extends Rn{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ws(t,i.x,r.x,a.x),ws(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kl extends Rn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ws(t,i.x,r.x,a.x),ws(t,i.y,r.y,a.y),ws(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zl extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Z){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Rc(o,c.x,l.x,h.x,u.x),Rc(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Z().fromArray(i))}return this}}var Nr=Object.freeze({__proto__:null,ArcCurve:cf,CatmullRomCurve3:Mn,CubicBezierCurve:Xl,CubicBezierCurve3:gf,EllipseCurve:Oo,LineCurve:ql,LineCurve3:_f,QuadraticBezierCurve:Yl,QuadraticBezierCurve3:Kl,SplineCurve:Zl});class xf extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Nr[i.type]().fromJSON(i))}return this}}class xo extends xf{constructor(t){super(),this.type="Path",this.currentPoint=new Z,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ql(this.currentPoint.clone(),new Z(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Yl(this.currentPoint.clone(),new Z(t,e),new Z(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new Xl(this.currentPoint.clone(),new Z(t,e),new Z(n,i),new Z(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Zl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){const l=new Oo(t,e,n,i,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class an extends be{constructor(t=[new Z(0,-.5),new Z(.5,0),new Z(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=te(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new R,p=new Z,d=new R,g=new R,_=new R;let f=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:f=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-f,d.z=m*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:f=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-f,d.z=m*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let y=0;y<=e;y++){const v=n+y*h*i,x=Math.sin(v),S=Math.cos(v);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*x,u.y=t[M].y,u.z=t[M].x*S,a.push(u.x,u.y,u.z),p.x=y/e,p.y=M/(t.length-1),o.push(p.x,p.y);const T=c[3*M+0]*x,C=c[3*M+1],E=c[3*M+0]*S;l.push(T,C,E)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){const x=v+y*t.length,S=x,M=x+t.length,T=x+t.length+1,C=x+1;r.push(S,M,C),r.push(T,C,M)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.points,t.segments,t.phiStart,t.phiLength)}}class $l extends an{constructor(t=1,e=1,n=4,i=8){const r=new xo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new $l(t.radius,t.length,t.capSegments,t.radialSegments)}}class Dr extends be{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new R,h=new Z;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class At extends be{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],p=[],d=[];let g=0;const _=[],f=n/2;let m=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(d,2));function y(){const x=new R,S=new R;let M=0;const T=(e-t)/n;for(let C=0;C<=r;C++){const E=[],w=C/r,D=w*(e-t)+t;for(let H=0;H<=i;H++){const z=H/i,J=z*c+o,ot=Math.sin(J),et=Math.cos(J);S.x=D*ot,S.y=-w*n+f,S.z=D*et,u.push(S.x,S.y,S.z),x.set(ot,T,et).normalize(),p.push(x.x,x.y,x.z),d.push(z,1-w),E.push(g++)}_.push(E)}for(let C=0;C<i;C++)for(let E=0;E<r;E++){const w=_[E][C],D=_[E+1][C],H=_[E+1][C+1],z=_[E][C+1];(t>0||E!==0)&&(h.push(w,D,z),M+=3),(e>0||E!==r-1)&&(h.push(D,H,z),M+=3)}l.addGroup(m,M,0),m+=M}function v(x){const S=g,M=new Z,T=new R;let C=0;const E=x===!0?t:e,w=x===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,f*w,0),p.push(0,w,0),d.push(.5,.5),g++;const D=g;for(let H=0;H<=i;H++){const J=H/i*c+o,ot=Math.cos(J),et=Math.sin(J);T.x=E*et,T.y=f*w,T.z=E*ot,u.push(T.x,T.y,T.z),p.push(0,w,0),M.x=ot*.5+.5,M.y=et*.5*w+.5,d.push(M.x,M.y),g++}for(let H=0;H<i;H++){const z=S+H,J=D+H;x===!0?h.push(J,J+1,z):h.push(J+1,J,z),C+=3}l.addGroup(m,C,x===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new At(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qe extends At{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new qe(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ds extends be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const v=new R,x=new R,S=new R;for(let M=0;M<e.length;M+=3)d(e[M+0],v),d(e[M+1],x),d(e[M+2],S),c(v,x,S,y)}function c(y,v,x,S){const M=S+1,T=[];for(let C=0;C<=M;C++){T[C]=[];const E=y.clone().lerp(x,C/M),w=v.clone().lerp(x,C/M),D=M-C;for(let H=0;H<=D;H++)H===0&&C===M?T[C][H]=E:T[C][H]=E.clone().lerp(w,H/D)}for(let C=0;C<M;C++)for(let E=0;E<2*(M-C)-1;E++){const w=Math.floor(E/2);E%2===0?(p(T[C][w+1]),p(T[C+1][w]),p(T[C][w])):(p(T[C][w+1]),p(T[C+1][w+1]),p(T[C+1][w]))}}function l(y){const v=new R;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(y),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){const y=new R;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];const x=f(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;a.push(x,1-S)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){const v=a[y+0],x=a[y+2],S=a[y+4],M=Math.max(v,x,S),T=Math.min(v,x,S);M>.9&&T<.1&&(v<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function d(y,v){const x=y*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){const y=new R,v=new R,x=new R,S=new R,M=new Z,T=new Z,C=new Z;for(let E=0,w=0;E<r.length;E+=9,w+=6){y.set(r[E+0],r[E+1],r[E+2]),v.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),M.set(a[w+0],a[w+1]),T.set(a[w+2],a[w+3]),C.set(a[w+4],a[w+5]),S.copy(y).add(v).add(x).divideScalar(3);const D=f(S);_(M,w+0,y,D),_(T,w+2,v,D),_(C,w+4,x,D)}}function _(y,v,x,S){S<0&&y.x===1&&(a[v]=y.x-1),x.x===0&&x.z===0&&(a[v]=S/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ds(t.vertices,t.indices,t.radius,t.details)}}class Zn extends Ds{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zn(t.radius,t.detail)}}class He extends xo{constructor(t){super(t),this.uuid=Cn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new xo().fromJSON(i))}return this}}class vf{static triangulate(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let a=Jl(t,0,r,n,!0);const o=[];if(!a||a.next===a.prev)return o;let c,l,h,u,p,d,g;if(i&&(a=bf(t,e,a,n)),t.length>80*n){c=h=t[0],l=u=t[1];for(let _=n;_<r;_+=n)p=t[_],d=t[_+1],p<c&&(c=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d);g=Math.max(h-c,u-l),g=g!==0?32767/g:0}return As(a,o,n,c,l,g,0),o}}function Jl(s,t,e,n,i){let r,a;if(i===Uf(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Pc(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Pc(r,s[r],s[r+1],a);return a&&Br(a,a.next)&&(Ps(a),a=a.next),a}function Mi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Br(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Ps(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function As(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Rf(s,n,i,r);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Mf(s,n,i,r):yf(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Ps(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=Sf(Mi(s),t,e),As(s,t,e,n,i,r,2)):a===2&&wf(s,t,e,n,i,r):As(Mi(s),t,e,n,i,r,1);break}}}function yf(s){const t=s.prev,e=s,n=s.next;if(Ee(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,p=i>r?i>a?i:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=d&&Xi(i,o,r,c,a,l,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Mf(s,t,e,n){const i=s.prev,r=s,a=s.next;if(Ee(i,r,a)>=0)return!1;const o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,p=a.y,d=o<c?o<l?o:l:c<l?c:l,g=h<u?h<p?h:p:u<p?u:p,_=o>c?o>l?o:l:c>l?c:l,f=h>u?h>p?h:p:u>p?u:p,m=vo(d,g,t,e,n),y=vo(_,f,t,e,n);let v=s.prevZ,x=s.nextZ;for(;v&&v.z>=m&&x&&x.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=f&&v!==i&&v!==a&&Xi(o,h,c,u,l,p,v.x,v.y)&&Ee(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=d&&x.x<=_&&x.y>=g&&x.y<=f&&x!==i&&x!==a&&Xi(o,h,c,u,l,p,x.x,x.y)&&Ee(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=f&&v!==i&&v!==a&&Xi(o,h,c,u,l,p,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=f&&x!==i&&x!==a&&Xi(o,h,c,u,l,p,x.x,x.y)&&Ee(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Sf(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Br(i,r)&&jl(i,n,n.next,r)&&Rs(i,r)&&Rs(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ps(n),Ps(n.next),n=s=r),n=n.next}while(n!==s);return Mi(n)}function wf(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Lf(a,o)){let c=Ql(a,o);a=Mi(a,a.next),c=Mi(c,c.next),As(a,t,e,n,i,r,0),As(c,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function bf(s,t,e,n){const i=[];let r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:s.length,l=Jl(s,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(If(l));for(i.sort(Tf),r=0;r<i.length;r++)e=Ef(i[r],e);return e}function Tf(s,t){return s.x-t.x}function Ef(s,t){const e=Cf(s,t);if(!e)return t;const n=Ql(e,s);return Mi(n,n.next),Mi(e,e.next)}function Cf(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,i=e.x<e.next.x?e:e.next,p===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,c=i.x,l=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Xi(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Rs(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Af(i,e)))&&(i=e,h=u)),e=e.next;while(e!==o);return i}function Af(s,t){return Ee(s.prev,s,t.prev)<0&&Ee(t.next,s,s.next)<0}function Rf(s,t,e,n){let i=s;do i.z===0&&(i.z=vo(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Pf(i)}function Pf(s){let t,e,n,i,r,a,o,c,l=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(a>1);return s}function vo(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function If(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Xi(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Lf(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Nf(s,t)&&(Rs(s,t)&&Rs(t,s)&&Df(s,t)&&(Ee(s.prev,s,t.prev)||Ee(s,t.prev,t))||Br(s,t)&&Ee(s.prev,s,s.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Br(s,t){return s.x===t.x&&s.y===t.y}function jl(s,t,e,n){const i=dr(Ee(s,t,e)),r=dr(Ee(s,t,n)),a=dr(Ee(e,n,s)),o=dr(Ee(e,n,t));return!!(i!==r&&a!==o||i===0&&fr(s,e,t)||r===0&&fr(s,n,t)||a===0&&fr(e,s,n)||o===0&&fr(e,t,n))}function fr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function dr(s){return s>0?1:s<0?-1:0}function Nf(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&jl(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Rs(s,t){return Ee(s.prev,s,s.next)<0?Ee(s,t,s.next)>=0&&Ee(s,s.prev,t)>=0:Ee(s,t,s.prev)<0||Ee(s,s.next,t)<0}function Df(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ql(s,t){const e=new yo(s.i,s.x,s.y),n=new yo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pc(s,t,e,n){const i=new yo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ps(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function yo(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Uf(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class ti{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return ti.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Ic(t),Lc(n,t);let a=t.length;e.forEach(Ic);for(let c=0;c<e.length;c++)i.push(a),a+=e[c].length,Lc(n,e[c]);const o=vf.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Ic(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Lc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class je extends be{constructor(t=new He([new Z(.5,.5),new Z(-.5,.5),new Z(-.5,-.5),new Z(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new qt(i,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Ff;let v,x=!1,S,M,T,C;m&&(v=m.getSpacedPoints(h),x=!0,p=!1,S=m.computeFrenetFrames(h,!1),M=new R,T=new R,C=new R),p||(f=0,d=0,g=0,_=0);const E=o.extractPoints(l);let w=E.shape;const D=E.holes;if(!ti.isClockWise(w)){w=w.reverse();for(let ft=0,lt=D.length;ft<lt;ft++){const N=D[ft];ti.isClockWise(N)&&(D[ft]=N.reverse())}}const z=ti.triangulateShape(w,D),J=w;for(let ft=0,lt=D.length;ft<lt;ft++){const N=D[ft];w=w.concat(N)}function ot(ft,lt,N){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(lt,N)}const et=w.length,tt=z.length;function K(ft,lt,N){let Ft,ut,Mt;const gt=ft.x-lt.x,zt=ft.y-lt.y,St=N.x-ft.x,L=N.y-ft.y,A=gt*gt+zt*zt,Y=gt*L-zt*St;if(Math.abs(Y)>Number.EPSILON){const j=Math.sqrt(A),st=Math.sqrt(St*St+L*L),rt=lt.x-zt/j,Tt=lt.y+gt/j,xt=N.x-L/st,wt=N.y+St/st,Kt=((xt-rt)*L-(wt-Tt)*St)/(gt*L-zt*St);Ft=rt+gt*Kt-ft.x,ut=Tt+zt*Kt-ft.y;const dt=Ft*Ft+ut*ut;if(dt<=2)return new Z(Ft,ut);Mt=Math.sqrt(dt/2)}else{let j=!1;gt>Number.EPSILON?St>Number.EPSILON&&(j=!0):gt<-Number.EPSILON?St<-Number.EPSILON&&(j=!0):Math.sign(zt)===Math.sign(L)&&(j=!0),j?(Ft=-zt,ut=gt,Mt=Math.sqrt(A)):(Ft=gt,ut=zt,Mt=Math.sqrt(A/2))}return new Z(Ft/Mt,ut/Mt)}const _t=[];for(let ft=0,lt=J.length,N=lt-1,Ft=ft+1;ft<lt;ft++,N++,Ft++)N===lt&&(N=0),Ft===lt&&(Ft=0),_t[ft]=K(J[ft],J[N],J[Ft]);const yt=[];let Ct,Xt=_t.concat();for(let ft=0,lt=D.length;ft<lt;ft++){const N=D[ft];Ct=[];for(let Ft=0,ut=N.length,Mt=ut-1,gt=Ft+1;Ft<ut;Ft++,Mt++,gt++)Mt===ut&&(Mt=0),gt===ut&&(gt=0),Ct[Ft]=K(N[Ft],N[Mt],N[gt]);yt.push(Ct),Xt=Xt.concat(Ct)}for(let ft=0;ft<f;ft++){const lt=ft/f,N=d*Math.cos(lt*Math.PI/2),Ft=g*Math.sin(lt*Math.PI/2)+_;for(let ut=0,Mt=J.length;ut<Mt;ut++){const gt=ot(J[ut],_t[ut],Ft);mt(gt.x,gt.y,-N)}for(let ut=0,Mt=D.length;ut<Mt;ut++){const gt=D[ut];Ct=yt[ut];for(let zt=0,St=gt.length;zt<St;zt++){const L=ot(gt[zt],Ct[zt],Ft);mt(L.x,L.y,-N)}}}const ee=g+_;for(let ft=0;ft<et;ft++){const lt=p?ot(w[ft],Xt[ft],ee):w[ft];x?(T.copy(S.normals[0]).multiplyScalar(lt.x),M.copy(S.binormals[0]).multiplyScalar(lt.y),C.copy(v[0]).add(T).add(M),mt(C.x,C.y,C.z)):mt(lt.x,lt.y,0)}for(let ft=1;ft<=h;ft++)for(let lt=0;lt<et;lt++){const N=p?ot(w[lt],Xt[lt],ee):w[lt];x?(T.copy(S.normals[ft]).multiplyScalar(N.x),M.copy(S.binormals[ft]).multiplyScalar(N.y),C.copy(v[ft]).add(T).add(M),mt(C.x,C.y,C.z)):mt(N.x,N.y,u/h*ft)}for(let ft=f-1;ft>=0;ft--){const lt=ft/f,N=d*Math.cos(lt*Math.PI/2),Ft=g*Math.sin(lt*Math.PI/2)+_;for(let ut=0,Mt=J.length;ut<Mt;ut++){const gt=ot(J[ut],_t[ut],Ft);mt(gt.x,gt.y,u+N)}for(let ut=0,Mt=D.length;ut<Mt;ut++){const gt=D[ut];Ct=yt[ut];for(let zt=0,St=gt.length;zt<St;zt++){const L=ot(gt[zt],Ct[zt],Ft);x?mt(L.x,L.y+v[h-1].y,v[h-1].x+N):mt(L.x,L.y,u+N)}}}W(),it();function W(){const ft=i.length/3;if(p){let lt=0,N=et*lt;for(let Ft=0;Ft<tt;Ft++){const ut=z[Ft];Ut(ut[2]+N,ut[1]+N,ut[0]+N)}lt=h+f*2,N=et*lt;for(let Ft=0;Ft<tt;Ft++){const ut=z[Ft];Ut(ut[0]+N,ut[1]+N,ut[2]+N)}}else{for(let lt=0;lt<tt;lt++){const N=z[lt];Ut(N[2],N[1],N[0])}for(let lt=0;lt<tt;lt++){const N=z[lt];Ut(N[0]+et*h,N[1]+et*h,N[2]+et*h)}}n.addGroup(ft,i.length/3-ft,0)}function it(){const ft=i.length/3;let lt=0;ht(J,lt),lt+=J.length;for(let N=0,Ft=D.length;N<Ft;N++){const ut=D[N];ht(ut,lt),lt+=ut.length}n.addGroup(ft,i.length/3-ft,1)}function ht(ft,lt){let N=ft.length;for(;--N>=0;){const Ft=N;let ut=N-1;ut<0&&(ut=ft.length-1);for(let Mt=0,gt=h+f*2;Mt<gt;Mt++){const zt=et*Mt,St=et*(Mt+1),L=lt+Ft+zt,A=lt+ut+zt,Y=lt+ut+St,j=lt+Ft+St;ne(L,A,Y,j)}}}function mt(ft,lt,N){c.push(ft),c.push(lt),c.push(N)}function Ut(ft,lt,N){Pt(ft),Pt(lt),Pt(N);const Ft=i.length/3,ut=y.generateTopUV(n,i,Ft-3,Ft-2,Ft-1);ae(ut[0]),ae(ut[1]),ae(ut[2])}function ne(ft,lt,N,Ft){Pt(ft),Pt(lt),Pt(Ft),Pt(lt),Pt(N),Pt(Ft);const ut=i.length/3,Mt=y.generateSideWallUV(n,i,ut-6,ut-3,ut-2,ut-1);ae(Mt[0]),ae(Mt[1]),ae(Mt[3]),ae(Mt[1]),ae(Mt[2]),ae(Mt[3])}function Pt(ft){i.push(c[ft*3+0]),i.push(c[ft*3+1]),i.push(c[ft*3+2])}function ae(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Of(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Nr[i.type]().fromJSON(i)),new je(n,t.options)}}const Ff={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new Z(r,a),new Z(o,c),new Z(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[i*3],d=t[i*3+1],g=t[i*3+2],_=t[r*3],f=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Z(a,1-c),new Z(l,1-u),new Z(p,1-g),new Z(_,1-m)]:[new Z(o,1-c),new Z(h,1-u),new Z(d,1-g),new Z(f,1-m)]}};function Of(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ur extends Ds{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ur(t.radius,t.detail)}}class le extends Ds{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new le(t.radius,t.detail)}}class ve extends be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,p=e/c,d=[],g=[],_=[],f=[];for(let m=0;m<h;m++){const y=m*p-a;for(let v=0;v<l;v++){const x=v*u-r;g.push(x,-y,0),_.push(0,0,1),f.push(v/o),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){const v=y+l*m,x=y+l*(m+1),S=y+1+l*(m+1),M=y+1+l*m;d.push(v,x,M),d.push(x,S,M)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.width,t.height,t.widthSegments,t.heightSegments)}}class Is extends be{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let u=t;const p=(e-t)/i,d=new R,g=new Z;for(let _=0;_<=i;_++){for(let f=0;f<=n;f++){const m=r+f/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=p}for(let _=0;_<i;_++){const f=_*(n+1);for(let m=0;m<n;m++){const y=m+f,v=y,x=y+n+1,S=y+n+2,M=y+1;o.push(v,x,M),o.push(x,S,M)}}this.setIndex(o),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Is(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Us extends be{constructor(t=new He([new Z(0,.5),new Z(-.5,-.5),new Z(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],a=[];let o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new qt(i,3)),this.setAttribute("normal",new qt(r,3)),this.setAttribute("uv",new qt(a,2));function l(h){const u=i.length/3,p=h.extractPoints(e);let d=p.shape;const g=p.holes;ti.isClockWise(d)===!1&&(d=d.reverse());for(let f=0,m=g.length;f<m;f++){const y=g[f];ti.isClockWise(y)===!0&&(g[f]=y.reverse())}const _=ti.triangulateShape(d,g);for(let f=0,m=g.length;f<m;f++){const y=g[f];d=d.concat(y)}for(let f=0,m=d.length;f<m;f++){const y=d[f];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let f=0,m=_.length;f<m;f++){const y=_[f],v=y[0]+u,x=y[1]+u,S=y[2]+u;n.push(v,x,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Bf(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const a=e[t.shapes[i]];n.push(a)}return new Us(n,t.curveSegments)}}function Bf(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class ce extends be{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new R,p=new R,d=[],g=[],_=[],f=[];for(let m=0;m<=n;m++){const y=[],v=m/n;let x=0;m===0&&a===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){const M=S/e;u.x=-t*Math.cos(i+M*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(i+M*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),f.push(M+x,1-v),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const v=h[m][y+1],x=h[m][y],S=h[m+1][y],M=h[m+1][y+1];(m!==0||a>0)&&d.push(v,x,M),(m!==n-1||c<Math.PI)&&d.push(x,S,M)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ce(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Jt extends be{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new R,u=new R,p=new R;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const _=g/i*r,f=d/n*Math.PI*2;u.x=(t+e*Math.cos(f))*Math.cos(_),u.y=(t+e*Math.cos(f))*Math.sin(_),u.z=e*Math.sin(f),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const _=(i+1)*d+g-1,f=(i+1)*(d-1)+g-1,m=(i+1)*(d-1)+g,y=(i+1)*d+g;a.push(_,f,y),a.push(f,m,y)}this.setIndex(a),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jt(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class rn extends be{constructor(t=new Kl(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new R,c=new R,l=new Z;let h=new R;const u=[],p=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(d,2));function _(){for(let v=0;v<e;v++)f(v);f(r===!1?e:0),y(),m()}function f(v){h=t.getPointAt(v/e,h);const x=a.normals[v],S=a.binormals[v];for(let M=0;M<=i;M++){const T=M/i*Math.PI*2,C=Math.sin(T),E=-Math.cos(T);c.x=E*x.x+C*S.x,c.y=E*x.y+C*S.y,c.z=E*x.z+C*S.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=e;v++)for(let x=1;x<=i;x++){const S=(i+1)*(v-1)+(x-1),M=(i+1)*v+(x-1),T=(i+1)*v+x,C=(i+1)*(v-1)+x;g.push(S,M,C),g.push(M,T,C)}}function y(){for(let v=0;v<=e;v++)for(let x=0;x<=i;x++)l.x=v/e,l.y=x/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new rn(new Nr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class s1 extends tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Lt extends Hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bn extends Lt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Z(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class zf extends Hn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Nt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class kf extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hf extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Nc={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Gf{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const Vf=new Gf;class zo{constructor(t){this.manager=t!==void 0?t:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}zo.DEFAULT_MATERIAL_NAME="__DEFAULT";class Wf extends zo{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Nc.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=Cs("img");function c(){h(),Nc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class r1 extends zo{constructor(t){super(t)}load(t,e,n,i){const r=new Ge,a=new Wf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class ko extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class a1 extends ko{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ga=new he,Dc=new R,Uc=new R;class th{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Z(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fo,this._frameExtents=new Z(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Dc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dc),Uc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uc),e.updateMatrixWorld(),ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Fc=new he,_s=new R,_a=new R;class Xf extends th{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Z(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_s.setFromMatrixPosition(t.matrixWorld),n.position.copy(_s),_a.copy(n.position),_a.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(_a),n.updateMatrixWorld(),i.makeTranslation(-_s.x,-_s.y,-_s.z),Fc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fc)}}class eh extends ko{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Xf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class nh extends zl{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class qf extends th{constructor(){super(new nh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class o1 extends ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new qf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Yf extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class c1{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Oc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Oc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Oc(){return performance.now()}const Bc=new he;class l1{constructor(t,e,n=0,i=1/0){this.ray=new Or(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Do,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bc),this}intersectObject(t,e=!0,n=[]){return Mo(t,this,n,e),n.sort(zc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Mo(t[i],this,n,e);return n.sort(zc),n}}function zc(s,t){return s.distance-t.distance}function Mo(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Mo(r[a],t,e,!0)}}class h1 extends af{constructor(t=10,e=10,n=4473924,i=8947848){n=new Nt(n),i=new Nt(i);const r=e/2,a=t/e,o=t/2,c=[],l=[];for(let p=0,d=0,g=-o;p<=e;p++,g+=a){c.push(-o,0,g,o,0,g),c.push(g,0,-o,g,0,o);const _=p===r?n:i;_.toArray(l,d),d+=3,_.toArray(l,d),d+=3,_.toArray(l,d),d+=3,_.toArray(l,d),d+=3}const h=new be;h.setAttribute("position",new qt(c,3)),h.setAttribute("color",new qt(l,3));const u=new Vl({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function kc(s,t,e,n){const i=Kf(n);switch(e){case El:return s*t;case Al:return s*t;case Rl:return s*t*2;case Co:return s*t/i.components*i.byteLength;case Ao:return s*t/i.components*i.byteLength;case Pl:return s*t*2/i.components*i.byteLength;case Ro:return s*t*2/i.components*i.byteLength;case Cl:return s*t*3/i.components*i.byteLength;case wn:return s*t*4/i.components*i.byteLength;case Po:return s*t*4/i.components*i.byteLength;case Mr:case Sr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wr:case br:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wa:case qa:return Math.max(s,16)*Math.max(t,8)/4;case Va:case Xa:return Math.max(s,8)*Math.max(t,8)/2;case Ya:case Ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ja:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case to:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case eo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case no:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case io:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case so:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ro:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ao:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case oo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case co:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case lo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Tr:case ho:case uo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Il:case fo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case po:case mo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kf(s){switch(s){case kn:case wl:return{byteLength:1,components:1};case Ts:case bl:case Ls:return{byteLength:2,components:1};case To:case Eo:return{byteLength:2,components:4};case vi:case bo:case En:return{byteLength:4,components:1};case Tl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ih(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Zf(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<u.length;d++){const g=u[p],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,u[p]=_)}u.length=p+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var $f=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nd=`#ifdef USE_AOMAP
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
#endif`,id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sd=`#ifdef USE_BATCHING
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
#endif`,rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ad=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ld=`#ifdef USE_IRIDESCENCE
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
#endif`,hd=`#ifdef USE_BUMPMAP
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vd=`#define PI 3.141592653589793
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
} // validated`,yd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Md=`vec3 transformedNormal = objectNormal;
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
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pd=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ud=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Od=`#ifdef USE_GRADIENTMAP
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
}`,Bd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hd=`uniform bool receiveShadow;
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
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yd=`PhysicalMaterial material;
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
#endif`,Kd=`struct PhysicalMaterial {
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
}`,Zd=`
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
#endif`,$d=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r0=`#if defined( USE_POINTS_UV )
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
#endif`,a0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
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
#endif`,v0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D0=`float getShadowMask() {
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
}`,U0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ep=`#include <common>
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
}`,np=`#if DEPTH_PACKING == 3200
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
}`,ip=`#define DISTANCE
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
}`,sp=`#define DISTANCE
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
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`uniform float scale;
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
}`,cp=`uniform vec3 diffuse;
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
}`,lp=`#include <common>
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
}`,hp=`uniform vec3 diffuse;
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
}`,up=`#define LAMBERT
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
}`,fp=`#define LAMBERT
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
}`,dp=`#define MATCAP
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
}`,pp=`#define MATCAP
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
}`,mp=`#define NORMAL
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
}`,gp=`#define NORMAL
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
}`,_p=`#define PHONG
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
}`,xp=`#define PHONG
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
}`,vp=`#define STANDARD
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
}`,yp=`#define STANDARD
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
}`,Mp=`#define TOON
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
}`,Sp=`#define TOON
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
}`,wp=`uniform float size;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,Ep=`uniform vec3 color;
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
}`,Cp=`uniform float rotation;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:$f,alphahash_pars_fragment:Jf,alphamap_fragment:jf,alphamap_pars_fragment:Qf,alphatest_fragment:td,alphatest_pars_fragment:ed,aomap_fragment:nd,aomap_pars_fragment:id,batching_pars_vertex:sd,batching_vertex:rd,begin_vertex:ad,beginnormal_vertex:od,bsdfs:cd,iridescence_fragment:ld,bumpmap_pars_fragment:hd,clipping_planes_fragment:ud,clipping_planes_pars_fragment:fd,clipping_planes_pars_vertex:dd,clipping_planes_vertex:pd,color_fragment:md,color_pars_fragment:gd,color_pars_vertex:_d,color_vertex:xd,common:vd,cube_uv_reflection_fragment:yd,defaultnormal_vertex:Md,displacementmap_pars_vertex:Sd,displacementmap_vertex:wd,emissivemap_fragment:bd,emissivemap_pars_fragment:Td,colorspace_fragment:Ed,colorspace_pars_fragment:Cd,envmap_fragment:Ad,envmap_common_pars_fragment:Rd,envmap_pars_fragment:Pd,envmap_pars_vertex:Id,envmap_physical_pars_fragment:Gd,envmap_vertex:Ld,fog_vertex:Nd,fog_pars_vertex:Dd,fog_fragment:Ud,fog_pars_fragment:Fd,gradientmap_pars_fragment:Od,lightmap_pars_fragment:Bd,lights_lambert_fragment:zd,lights_lambert_pars_fragment:kd,lights_pars_begin:Hd,lights_toon_fragment:Vd,lights_toon_pars_fragment:Wd,lights_phong_fragment:Xd,lights_phong_pars_fragment:qd,lights_physical_fragment:Yd,lights_physical_pars_fragment:Kd,lights_fragment_begin:Zd,lights_fragment_maps:$d,lights_fragment_end:Jd,logdepthbuf_fragment:jd,logdepthbuf_pars_fragment:Qd,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:e0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:s0,map_particle_pars_fragment:r0,metalnessmap_fragment:a0,metalnessmap_pars_fragment:o0,morphinstance_vertex:c0,morphcolor_vertex:l0,morphnormal_vertex:h0,morphtarget_pars_vertex:u0,morphtarget_vertex:f0,normal_fragment_begin:d0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:_0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:v0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:S0,opaque_fragment:w0,packing:b0,premultiplied_alpha_fragment:T0,project_vertex:E0,dithering_fragment:C0,dithering_pars_fragment:A0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:I0,shadowmap_pars_vertex:L0,shadowmap_vertex:N0,shadowmask_pars_fragment:D0,skinbase_vertex:U0,skinning_pars_vertex:F0,skinning_vertex:O0,skinnormal_vertex:B0,specularmap_fragment:z0,specularmap_pars_fragment:k0,tonemapping_fragment:H0,tonemapping_pars_fragment:G0,transmission_fragment:V0,transmission_pars_fragment:W0,uv_pars_fragment:X0,uv_pars_vertex:q0,uv_vertex:Y0,worldpos_vertex:K0,background_vert:Z0,background_frag:$0,backgroundCube_vert:J0,backgroundCube_frag:j0,cube_vert:Q0,cube_frag:tp,depth_vert:ep,depth_frag:np,distanceRGBA_vert:ip,distanceRGBA_frag:sp,equirect_vert:rp,equirect_frag:ap,linedashed_vert:op,linedashed_frag:cp,meshbasic_vert:lp,meshbasic_frag:hp,meshlambert_vert:up,meshlambert_frag:fp,meshmatcap_vert:dp,meshmatcap_frag:pp,meshnormal_vert:mp,meshnormal_frag:gp,meshphong_vert:_p,meshphong_frag:xp,meshphysical_vert:vp,meshphysical_frag:yp,meshtoon_vert:Mp,meshtoon_frag:Sp,points_vert:wp,points_frag:bp,shadow_vert:Tp,shadow_frag:Ep,sprite_vert:Cp,sprite_frag:Ap},bt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Tn={basic:{uniforms:$e([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:$e([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:$e([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:$e([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:$e([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:$e([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:$e([bt.points,bt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:$e([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:$e([bt.common,bt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:$e([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:$e([bt.sprite,bt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:$e([bt.common,bt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:$e([bt.lights,bt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Tn.physical={uniforms:$e([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const pr={r:0,b:0,g:0},li=new An,Rp=new he;function Pp(s,t,e,n,i,r,a){const o=new Nt(0);let c=r===!0?0:1,l,h,u=null,p=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const S=g(v);S===null?m(o,c):S&&S.isColor&&(m(S,1),x=!0);const M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function f(v,x){const S=g(x);S&&(S.isCubeTexture||S.mapping===Fr)?(h===void 0&&(h=new P(new ie(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:ns(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),li.copy(x.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rp.makeRotationFromEuler(li)),h.material.toneMapped=pe.getTransfer(S.colorSpace)!==ye,(u!==S||p!==S.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,p=S.version,d=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new P(new ve(2,2),new tn({name:"BackgroundMaterial",uniforms:ns(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=pe.getTransfer(S.colorSpace)!==ye,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||p!==S.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=S,p=S.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,x){v.getRGB(pr,Bl(s)),n.buffers.color.setClear(pr.r,pr.g,pr.b,x,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),c=x,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(o,c)},render:_,addToRenderList:f,dispose:y}}function Ip(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null);let r=i,a=!1;function o(w,D,H,z,J){let ot=!1;const et=u(z,H,D);r!==et&&(r=et,l(r.object)),ot=d(w,z,H,J),ot&&g(w,z,H,J),J!==null&&t.update(J,s.ELEMENT_ARRAY_BUFFER),(ot||a)&&(a=!1,x(w,D,H,z),J!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,D,H){const z=H.wireframe===!0;let J=n[w.id];J===void 0&&(J={},n[w.id]=J);let ot=J[D.id];ot===void 0&&(ot={},J[D.id]=ot);let et=ot[z];return et===void 0&&(et=p(c()),ot[z]=et),et}function p(w){const D=[],H=[],z=[];for(let J=0;J<e;J++)D[J]=0,H[J]=0,z[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:z,object:w,attributes:{},index:null}}function d(w,D,H,z){const J=r.attributes,ot=D.attributes;let et=0;const tt=H.getAttributes();for(const K in tt)if(tt[K].location>=0){const yt=J[K];let Ct=ot[K];if(Ct===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(Ct=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(Ct=w.instanceColor)),yt===void 0||yt.attribute!==Ct||Ct&&yt.data!==Ct.data)return!0;et++}return r.attributesNum!==et||r.index!==z}function g(w,D,H,z){const J={},ot=D.attributes;let et=0;const tt=H.getAttributes();for(const K in tt)if(tt[K].location>=0){let yt=ot[K];yt===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(yt=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(yt=w.instanceColor));const Ct={};Ct.attribute=yt,yt&&yt.data&&(Ct.data=yt.data),J[K]=Ct,et++}r.attributes=J,r.attributesNum=et,r.index=z}function _(){const w=r.newAttributes;for(let D=0,H=w.length;D<H;D++)w[D]=0}function f(w){m(w,0)}function m(w,D){const H=r.newAttributes,z=r.enabledAttributes,J=r.attributeDivisors;H[w]=1,z[w]===0&&(s.enableVertexAttribArray(w),z[w]=1),J[w]!==D&&(s.vertexAttribDivisor(w,D),J[w]=D)}function y(){const w=r.newAttributes,D=r.enabledAttributes;for(let H=0,z=D.length;H<z;H++)D[H]!==w[H]&&(s.disableVertexAttribArray(H),D[H]=0)}function v(w,D,H,z,J,ot,et){et===!0?s.vertexAttribIPointer(w,D,H,J,ot):s.vertexAttribPointer(w,D,H,z,J,ot)}function x(w,D,H,z){_();const J=z.attributes,ot=H.getAttributes(),et=D.defaultAttributeValues;for(const tt in ot){const K=ot[tt];if(K.location>=0){let _t=J[tt];if(_t===void 0&&(tt==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),tt==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor)),_t!==void 0){const yt=_t.normalized,Ct=_t.itemSize,Xt=t.get(_t);if(Xt===void 0)continue;const ee=Xt.buffer,W=Xt.type,it=Xt.bytesPerElement,ht=W===s.INT||W===s.UNSIGNED_INT||_t.gpuType===bo;if(_t.isInterleavedBufferAttribute){const mt=_t.data,Ut=mt.stride,ne=_t.offset;if(mt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<K.locationSize;Pt++)m(K.location+Pt,mt.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Pt=0;Pt<K.locationSize;Pt++)f(K.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let Pt=0;Pt<K.locationSize;Pt++)v(K.location+Pt,Ct/K.locationSize,W,yt,Ut*it,(ne+Ct/K.locationSize*Pt)*it,ht)}else{if(_t.isInstancedBufferAttribute){for(let mt=0;mt<K.locationSize;mt++)m(K.location+mt,_t.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let mt=0;mt<K.locationSize;mt++)f(K.location+mt);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let mt=0;mt<K.locationSize;mt++)v(K.location+mt,Ct/K.locationSize,W,yt,Ct*it,Ct/K.locationSize*mt*it,ht)}}else if(et!==void 0){const yt=et[tt];if(yt!==void 0)switch(yt.length){case 2:s.vertexAttrib2fv(K.location,yt);break;case 3:s.vertexAttrib3fv(K.location,yt);break;case 4:s.vertexAttrib4fv(K.location,yt);break;default:s.vertexAttrib1fv(K.location,yt)}}}}y()}function S(){C();for(const w in n){const D=n[w];for(const H in D){const z=D[H];for(const J in z)h(z[J].object),delete z[J];delete D[H]}delete n[w]}}function M(w){if(n[w.id]===void 0)return;const D=n[w.id];for(const H in D){const z=D[H];for(const J in z)h(z[J].object),delete z[J];delete D[H]}delete n[w.id]}function T(w){for(const D in n){const H=n[D];if(H[w.id]===void 0)continue;const z=H[w.id];for(const J in z)h(z[J].object),delete z[J];delete H[w.id]}}function C(){E(),a=!0,r!==i&&(r=i,l(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:f,disableUnusedAttributes:y}}function Lp(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,p){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*p[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Np(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==wn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===Ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==kn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==En&&!C)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:S,maxSamples:M}}function Dp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new fi,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const d=u.length!==0||p||n!==0||i;return i=p,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){const g=u.clippingPlanes,_=u.clipIntersection,f=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!f)r?h(null):l();else{const y=r?0:n,v=y*4;let x=m.clippingState||null;c.value=x,x=h(g,p,v,d);for(let S=0;S!==v;++S)x[S]=e[S];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,d,g){const _=u!==null?u.length:0;let f=null;if(_!==0){if(f=c.value,g!==!0||f===null){const m=d+_*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let v=0,x=d;v!==_;++v,x+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(f,x),f[x+3]=a.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function Up(s){let t=new WeakMap;function e(a,o){return o===ka?a.mapping=Ji:o===Ha&&(a.mapping=ji),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ka||o===Ha)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Zu(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const qi=4,Hc=[.125,.215,.35,.446,.526,.582],mi=20,xa=new nh,Gc=new Nt;let va=null,ya=0,Ma=0,Sa=!1;const di=(1+Math.sqrt(5))/2,Vi=1/di,Vc=[new R(-di,Vi,0),new R(di,Vi,0),new R(-Vi,0,di),new R(Vi,0,di),new R(0,di,-Vi),new R(0,di,Vi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Fp=new R;class Wc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=Fp}=r;va=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(va,ya,Ma),this._renderer.xr.enabled=Sa,t.scissorTest=!1,mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),va=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Ls,format:wn,colorSpace:es,depthBuffer:!1},i=Xc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Op(r)),this._blurMaterial=Bp(r,t,e)}return i}_compileMaterial(t){const e=new P(this._lodPlanes[0],t);this._renderer.compile(e,xa)}_sceneToCubeUV(t,e,n,i,r){const c=new fn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(Gc),u.toneMapping=Qn,u.autoClear=!1;const g=new se({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),_=new P(new ie,g);let f=!1;const m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,f=!0):(g.color.copy(Gc),f=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));const x=this._cubeSize;mr(i,v*x,y>2?x:0,x,x),u.setRenderTarget(i),f&&u.render(_,c),u.render(t,c)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=p,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ji||t.mapping===ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new P(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;mr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,xa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Vc[(i-r-1)%Vc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new P(this._lodPlanes[i],l),p=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*mi-1),_=r/g,f=isFinite(r)?1+Math.floor(h*_):mi;f>mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${mi}`);const m=[];let y=0;for(let T=0;T<mi;++T){const C=T/_,E=Math.exp(-C*C/2);m.push(E),T===0?y+=E:T<f&&(y+=2*E)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=m,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:v}=this;p.dTheta.value=g,p.mipInt.value=v-n;const x=this._sizeLods[i],S=3*x*(i>v-qi?i-v+qi:0),M=4*(this._cubeSize-x);mr(e,S,M,3*x,2*x),c.setRenderTarget(e),c.render(u,xa)}}function Op(s){const t=[],e=[],n=[];let i=s;const r=s-qi+1+Hc.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-qi?c=Hc[a-s+qi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,f=2,m=1,y=new Float32Array(_*g*d),v=new Float32Array(f*g*d),x=new Float32Array(m*g*d);for(let M=0;M<d;M++){const T=M%3*2/3-1,C=M>2?0:-1,E=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(E,_*g*M),v.set(p,f*g*M);const w=[M,M,M,M,M,M];x.set(w,m*g*M)}const S=new be;S.setAttribute("position",new Qe(y,_)),S.setAttribute("uv",new Qe(v,f)),S.setAttribute("faceIndex",new Qe(x,m)),t.push(S),i>qi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xc(s,t,e){const n=new yi(s,t,e);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Bp(s,t,e){const n=new Float32Array(mi),i=new R(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ho(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function qc(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ho(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Yc(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Ho(){return`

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
	`}function zp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===ka||c===Ha,h=c===Ji||c===ji;if(l||h){let u=t.get(o);const p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Wc(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Wc(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function kp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ui("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Hp(s,t,e,n){const i={},r=new WeakMap;function a(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id];const d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return i[p.id]===!0||(p.addEventListener("dispose",a),i[p.id]=!0,e.memory.geometries++),p}function c(u){const p=u.attributes;for(const d in p)t.update(p[d],s.ARRAY_BUFFER)}function l(u){const p=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const y=d.array;_=d.version;for(let v=0,x=y.length;v<x;v+=3){const S=y[v+0],M=y[v+1],T=y[v+2];p.push(S,M,M,T,T,S)}}else if(g!==void 0){const y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){const S=v+0,M=v+1,T=v+2;p.push(S,M,M,T,T,S)}}else return;const f=new(Nl(p)?Ol:Fl)(p,1);f.version=_;const m=r.get(u);m&&t.remove(m),r.set(u,f)}function h(u){const p=r.get(u);if(p){const d=u.index;d!==null&&p.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Gp(s,t,e){let n;function i(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,d){s.drawElements(n,d,r,p*a),e.update(d,n,1)}function l(p,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,p*a,g),e.update(d,n,g))}function h(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let f=0;for(let m=0;m<g;m++)f+=d[m];e.update(f,n,1)}function u(p,d,g,_){if(g===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<p.length;m++)l(p[m]/a,d[m],_[m]);else{f.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,_,0,g);let m=0;for(let y=0;y<g;y++)m+=d[y]*_[y];e.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Wp(s,t,e){const n=new WeakMap,i=new Me;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let p=n.get(o);if(p===void 0||p.count!==u){let E=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let v=0;d===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=o.attributes.position.count*v,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const M=new Float32Array(x*S*4*u),T=new Dl(M,x,S,u);T.type=En,T.needsUpdate=!0;const C=v*4;for(let w=0;w<u;w++){const D=f[w],H=m[w],z=y[w],J=x*S*4*w;for(let ot=0;ot<D.count;ot++){const et=ot*C;d===!0&&(i.fromBufferAttribute(D,ot),M[J+et+0]=i.x,M[J+et+1]=i.y,M[J+et+2]=i.z,M[J+et+3]=0),g===!0&&(i.fromBufferAttribute(H,ot),M[J+et+4]=i.x,M[J+et+5]=i.y,M[J+et+6]=i.z,M[J+et+7]=0),_===!0&&(i.fromBufferAttribute(z,ot),M[J+et+8]=i.x,M[J+et+9]=i.y,M[J+et+10]=i.z,M[J+et+11]=z.itemSize===4?i.w:1)}}p={count:u,texture:T,size:new Z(x,S)},n.set(o,p),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function Xp(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;i.get(p)!==l&&(p.update(),i.set(p,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const sh=new Ge,Kc=new Wl(1,1),rh=new Dl,ah=new Lu,oh=new kl,Zc=[],$c=[],Jc=new Float32Array(16),jc=new Float32Array(9),Qc=new Float32Array(4);function ss(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Zc[i];if(r===void 0&&(r=new Float32Array(i),Zc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Oe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Be(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function zr(s,t){let e=$c[t];e===void 0&&(e=new Int32Array(t),$c[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function qp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Yp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2fv(this.addr,t),Be(e,t)}}function Kp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;s.uniform3fv(this.addr,t),Be(e,t)}}function Zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4fv(this.addr,t),Be(e,t)}}function $p(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Qc.set(n),s.uniformMatrix2fv(this.addr,!1,Qc),Be(e,n)}}function Jp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;jc.set(n),s.uniformMatrix3fv(this.addr,!1,jc),Be(e,n)}}function jp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Jc.set(n),s.uniformMatrix4fv(this.addr,!1,Jc),Be(e,n)}}function Qp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function tm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2iv(this.addr,t),Be(e,t)}}function em(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3iv(this.addr,t),Be(e,t)}}function nm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4iv(this.addr,t),Be(e,t)}}function im(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2uiv(this.addr,t),Be(e,t)}}function rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3uiv(this.addr,t),Be(e,t)}}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4uiv(this.addr,t),Be(e,t)}}function om(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Kc.compareFunction=Ll,r=Kc):r=sh,e.setTexture2D(t||r,i)}function cm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ah,i)}function lm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||oh,i)}function hm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||rh,i)}function um(s){switch(s){case 5126:return qp;case 35664:return Yp;case 35665:return Kp;case 35666:return Zp;case 35674:return $p;case 35675:return Jp;case 35676:return jp;case 5124:case 35670:return Qp;case 35667:case 35671:return tm;case 35668:case 35672:return em;case 35669:case 35673:return nm;case 5125:return im;case 36294:return sm;case 36295:return rm;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return om;case 35679:case 36299:case 36307:return cm;case 35680:case 36300:case 36308:case 36293:return lm;case 36289:case 36303:case 36311:case 36292:return hm}}function fm(s,t){s.uniform1fv(this.addr,t)}function dm(s,t){const e=ss(t,this.size,2);s.uniform2fv(this.addr,e)}function pm(s,t){const e=ss(t,this.size,3);s.uniform3fv(this.addr,e)}function mm(s,t){const e=ss(t,this.size,4);s.uniform4fv(this.addr,e)}function gm(s,t){const e=ss(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function _m(s,t){const e=ss(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function xm(s,t){const e=ss(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function vm(s,t){s.uniform1iv(this.addr,t)}function ym(s,t){s.uniform2iv(this.addr,t)}function Mm(s,t){s.uniform3iv(this.addr,t)}function Sm(s,t){s.uniform4iv(this.addr,t)}function wm(s,t){s.uniform1uiv(this.addr,t)}function bm(s,t){s.uniform2uiv(this.addr,t)}function Tm(s,t){s.uniform3uiv(this.addr,t)}function Em(s,t){s.uniform4uiv(this.addr,t)}function Cm(s,t,e){const n=this.cache,i=t.length,r=zr(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||sh,r[a])}function Am(s,t,e){const n=this.cache,i=t.length,r=zr(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ah,r[a])}function Rm(s,t,e){const n=this.cache,i=t.length,r=zr(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||oh,r[a])}function Pm(s,t,e){const n=this.cache,i=t.length,r=zr(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||rh,r[a])}function Im(s){switch(s){case 5126:return fm;case 35664:return dm;case 35665:return pm;case 35666:return mm;case 35674:return gm;case 35675:return _m;case 35676:return xm;case 5124:case 35670:return vm;case 35667:case 35671:return ym;case 35668:case 35672:return Mm;case 35669:case 35673:return Sm;case 5125:return wm;case 36294:return bm;case 36295:return Tm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Pm}}class Lm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=um(e.type)}}class Nm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Im(e.type)}}class Dm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const wa=/(\w+)(\])?(\[|\.)?/g;function tl(s,t){s.seq.push(t),s.map[t.id]=t}function Um(s,t,e){const n=s.name,i=n.length;for(wa.lastIndex=0;;){const r=wa.exec(n),a=wa.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){tl(e,l===void 0?new Lm(o,s,t):new Nm(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Dm(o),tl(e,u)),e=u}}}class Er{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Um(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function el(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Fm=37297;let Om=0;function Bm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const nl=new jt;function zm(s){pe._getMatrix(nl,pe.workingColorSpace,s);const t=`mat3( ${nl.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(s)){case Ar:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function il(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Bm(s.getShaderSource(t),a)}else return i}function km(s,t){const e=zm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hm(s,t){let e;switch(t){case Gh:e="Linear";break;case Vh:e="Reinhard";break;case Wh:e="Cineon";break;case Xh:e="ACESFilmic";break;case Yh:e="AgX";break;case Kh:e="Neutral";break;case qh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const gr=new R;function Gm(){pe.getLuminanceCoefficients(gr);const s=gr.x.toFixed(4),t=gr.y.toFixed(4),e=gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Wm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ys(s){return s!==""}function sl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function So(s){return s.replace(qm,Km)}const Ym=new Map;function Km(s,t){let e=Qt[t];if(e===void 0){const n=Ym.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return So(e)}const Zm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function al(s){return s.replace(Zm,$m)}function $m(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ol(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Jm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===yl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Mh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function jm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ji:case ji:t="ENVMAP_TYPE_CUBE";break;case Fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ji:t="ENVMAP_MODE_REFRACTION";break}return t}function tg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ml:t="ENVMAP_BLENDING_MULTIPLY";break;case kh:t="ENVMAP_BLENDING_MIX";break;case Hh:t="ENVMAP_BLENDING_ADD";break}return t}function eg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ng(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Jm(e),l=jm(e),h=Qm(e),u=tg(e),p=eg(e),d=Vm(e),g=Wm(r),_=i.createProgram();let f,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ys).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ys).join(`
`),m.length>0&&(m+=`
`)):(f=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),m=[ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?Hm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,km("linearToOutputTexel",e.outputColorSpace),Gm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),a=So(a),a=sl(a,e),a=rl(a,e),o=So(o),o=sl(o,e),o=rl(o,e),a=al(a),o=al(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=y+f+a,x=y+m+o,S=el(i,i.VERTEX_SHADER,v),M=el(i,i.FRAGMENT_SHADER,x);i.attachShader(_,S),i.attachShader(_,M),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(D){if(s.debug.checkShaderErrors){const H=i.getProgramInfoLog(_).trim(),z=i.getShaderInfoLog(S).trim(),J=i.getShaderInfoLog(M).trim();let ot=!0,et=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(ot=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,S,M);else{const tt=il(i,S,"vertex"),K=il(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+tt+`
`+K)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||J==="")&&(et=!1);et&&(D.diagnostics={runnable:ot,programLog:H,vertexShader:{log:z,prefix:f},fragmentShader:{log:J,prefix:m}})}i.deleteShader(S),i.deleteShader(M),C=new Er(i,_),E=Xm(i,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(_,Fm)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Om++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=M,this}let ig=0;class sg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new rg(t),e.set(t,n)),n}}class rg{constructor(t){this.id=ig++,this.code=t,this.usedTimes=0}}function ag(s,t,e,n,i,r,a){const o=new Do,c=new sg,l=new Set,h=[],u=i.logarithmicDepthBuffer,p=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function f(E,w,D,H,z){const J=H.fog,ot=z.geometry,et=E.isMeshStandardMaterial?H.environment:null,tt=(E.isMeshStandardMaterial?e:t).get(E.envMap||et),K=tt&&tt.mapping===Fr?tt.image.height:null,_t=g[E.type];E.precision!==null&&(d=i.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const yt=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Ct=yt!==void 0?yt.length:0;let Xt=0;ot.morphAttributes.position!==void 0&&(Xt=1),ot.morphAttributes.normal!==void 0&&(Xt=2),ot.morphAttributes.color!==void 0&&(Xt=3);let ee,W,it,ht;if(_t){const Bt=Tn[_t];ee=Bt.vertexShader,W=Bt.fragmentShader}else ee=E.vertexShader,W=E.fragmentShader,c.update(E),it=c.getVertexShaderID(E),ht=c.getFragmentShaderID(E);const mt=s.getRenderTarget(),Ut=s.state.buffers.depth.getReversed(),ne=z.isInstancedMesh===!0,Pt=z.isBatchedMesh===!0,ae=!!E.map,ft=!!E.matcap,lt=!!tt,N=!!E.aoMap,Ft=!!E.lightMap,ut=!!E.bumpMap,Mt=!!E.normalMap,gt=!!E.displacementMap,zt=!!E.emissiveMap,St=!!E.metalnessMap,L=!!E.roughnessMap,A=E.anisotropy>0,Y=E.clearcoat>0,j=E.dispersion>0,st=E.iridescence>0,rt=E.sheen>0,Tt=E.transmission>0,xt=A&&!!E.anisotropyMap,wt=Y&&!!E.clearcoatMap,Kt=Y&&!!E.clearcoatNormalMap,dt=Y&&!!E.clearcoatRoughnessMap,Rt=st&&!!E.iridescenceMap,kt=st&&!!E.iridescenceThicknessMap,F=rt&&!!E.sheenColorMap,B=rt&&!!E.sheenRoughnessMap,V=!!E.specularMap,q=!!E.specularColorMap,$=!!E.specularIntensityMap,b=Tt&&!!E.transmissionMap,O=Tt&&!!E.thicknessMap,U=!!E.gradientMap,k=!!E.alphaMap,at=E.alphaTest>0,ct=!!E.alphaHash,vt=!!E.extensions;let Vt=Qn;E.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Vt=s.toneMapping);const Wt={shaderID:_t,shaderType:E.type,shaderName:E.name,vertexShader:ee,fragmentShader:W,defines:E.defines,customVertexShaderID:it,customFragmentShaderID:ht,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Pt,batchingColor:Pt&&z._colorsTexture!==null,instancing:ne,instancingColor:ne&&z.instanceColor!==null,instancingMorph:ne&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:mt===null?s.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:es,alphaToCoverage:!!E.alphaToCoverage,map:ae,matcap:ft,envMap:lt,envMapMode:lt&&tt.mapping,envMapCubeUVHeight:K,aoMap:N,lightMap:Ft,bumpMap:ut,normalMap:Mt,displacementMap:p&&gt,emissiveMap:zt,normalMapObjectSpace:Mt&&E.normalMapType===jh,normalMapTangentSpace:Mt&&E.normalMapType===Io,metalnessMap:St,roughnessMap:L,anisotropy:A,anisotropyMap:xt,clearcoat:Y,clearcoatMap:wt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:dt,dispersion:j,iridescence:st,iridescenceMap:Rt,iridescenceThicknessMap:kt,sheen:rt,sheenColorMap:F,sheenRoughnessMap:B,specularMap:V,specularColorMap:q,specularIntensityMap:$,transmission:Tt,transmissionMap:b,thicknessMap:O,gradientMap:U,opaque:E.transparent===!1&&E.blending===jn&&E.alphaToCoverage===!1,alphaMap:k,alphaTest:at,alphaHash:ct,combine:E.combine,mapUv:ae&&_(E.map.channel),aoMapUv:N&&_(E.aoMap.channel),lightMapUv:Ft&&_(E.lightMap.channel),bumpMapUv:ut&&_(E.bumpMap.channel),normalMapUv:Mt&&_(E.normalMap.channel),displacementMapUv:gt&&_(E.displacementMap.channel),emissiveMapUv:zt&&_(E.emissiveMap.channel),metalnessMapUv:St&&_(E.metalnessMap.channel),roughnessMapUv:L&&_(E.roughnessMap.channel),anisotropyMapUv:xt&&_(E.anisotropyMap.channel),clearcoatMapUv:wt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:F&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:B&&_(E.sheenRoughnessMap.channel),specularMapUv:V&&_(E.specularMap.channel),specularColorMapUv:q&&_(E.specularColorMap.channel),specularIntensityMapUv:$&&_(E.specularIntensityMap.channel),transmissionMapUv:b&&_(E.transmissionMap.channel),thicknessMapUv:O&&_(E.thicknessMap.channel),alphaMapUv:k&&_(E.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(Mt||A),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!ot.attributes.uv&&(ae||k),fog:!!J,useFog:E.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ut,skinning:z.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Xt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:Vt,decodeVideoTexture:ae&&E.map.isVideoTexture===!0&&pe.getTransfer(E.map.colorSpace)===ye,decodeVideoTextureEmissive:zt&&E.emissiveMap.isVideoTexture===!0&&pe.getTransfer(E.emissiveMap.colorSpace)===ye,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===oe,flipSided:E.side===Ye,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:vt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&E.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function m(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const D in E.defines)w.push(D),w.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(y(w,E),v(w,E),w.push(s.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function y(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function v(E,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),E.push(o.mask)}function x(E){const w=g[E.type];let D;if(w){const H=Tn[w];D=Xu.clone(H.uniforms)}else D=E.uniforms;return D}function S(E,w){let D;for(let H=0,z=h.length;H<z;H++){const J=h[H];if(J.cacheKey===w){D=J,++D.usedTimes;break}}return D===void 0&&(D=new ng(s,w,E,r),h.push(D)),D}function M(E){if(--E.usedTimes===0){const w=h.indexOf(E);h[w]=h[h.length-1],h.pop(),E.destroy()}}function T(E){c.remove(E)}function C(){c.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:C}}function og(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function cg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function cl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ll(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,p,d,g,_,f){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:p,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:f},s[t]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=f),t++,m}function o(u,p,d,g,_,f){const m=a(u,p,d,g,_,f);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function c(u,p,d,g,_,f){const m=a(u,p,d,g,_,f);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,p){e.length>1&&e.sort(u||cg),n.length>1&&n.sort(p||cl),i.length>1&&i.sort(p||cl)}function h(){for(let u=t,p=s.length;u<p;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function lg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new ll,s.set(n,[a])):i>=r.length?(a=new ll,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function hg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Nt};break;case"SpotLight":e={position:new R,direction:new R,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function ug(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let fg=0;function dg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function pg(s){const t=new hg,e=ug(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);const i=new R,r=new he,a=new he;function o(l){let h=0,u=0,p=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,g=0,_=0,f=0,m=0,y=0,v=0,x=0,S=0,M=0,T=0;l.sort(dg);for(let E=0,w=l.length;E<w;E++){const D=l[E],H=D.color,z=D.intensity,J=D.distance,ot=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=H.r*z,u+=H.g*z,p+=H.b*z;else if(D.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(D.sh.coefficients[et],z);T++}else if(D.isDirectionalLight){const et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const tt=D.shadow,K=e.get(D);K.shadowIntensity=tt.intensity,K.shadowBias=tt.bias,K.shadowNormalBias=tt.normalBias,K.shadowRadius=tt.radius,K.shadowMapSize=tt.mapSize,n.directionalShadow[d]=K,n.directionalShadowMap[d]=ot,n.directionalShadowMatrix[d]=D.shadow.matrix,y++}n.directional[d]=et,d++}else if(D.isSpotLight){const et=t.get(D);et.position.setFromMatrixPosition(D.matrixWorld),et.color.copy(H).multiplyScalar(z),et.distance=J,et.coneCos=Math.cos(D.angle),et.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),et.decay=D.decay,n.spot[_]=et;const tt=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,tt.updateMatrices(D),D.castShadow&&M++),n.spotLightMatrix[_]=tt.matrix,D.castShadow){const K=e.get(D);K.shadowIntensity=tt.intensity,K.shadowBias=tt.bias,K.shadowNormalBias=tt.normalBias,K.shadowRadius=tt.radius,K.shadowMapSize=tt.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=ot,x++}_++}else if(D.isRectAreaLight){const et=t.get(D);et.color.copy(H).multiplyScalar(z),et.halfWidth.set(D.width*.5,0,0),et.halfHeight.set(0,D.height*.5,0),n.rectArea[f]=et,f++}else if(D.isPointLight){const et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),et.distance=D.distance,et.decay=D.decay,D.castShadow){const tt=D.shadow,K=e.get(D);K.shadowIntensity=tt.intensity,K.shadowBias=tt.bias,K.shadowNormalBias=tt.normalBias,K.shadowRadius=tt.radius,K.shadowMapSize=tt.mapSize,K.shadowCameraNear=tt.camera.near,K.shadowCameraFar=tt.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=ot,n.pointShadowMatrix[g]=D.shadow.matrix,v++}n.point[g]=et,g++}else if(D.isHemisphereLight){const et=t.get(D);et.skyColor.copy(D.color).multiplyScalar(z),et.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[m]=et,m++}}f>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==f||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==S||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,C.directionalLength=d,C.pointLength=g,C.spotLength=_,C.rectAreaLength=f,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=S,C.numLightProbes=T,n.version=fg++)}function c(l,h){let u=0,p=0,d=0,g=0,_=0;const f=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const v=l[m];if(v.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(f),u++}else if(v.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(f),d++}else if(v.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),a.identity(),r.copy(v.matrixWorld),r.premultiply(f),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const x=n.point[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),p++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(f),_++}}}return{setup:o,setupView:c,state:n}}function hl(s){const t=new pg(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function mg(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new hl(s),t.set(i,[o])):r>=a.length?(o=new hl(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_g=`uniform sampler2D shadow_pass;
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
}`;function xg(s,t,e){let n=new Fo;const i=new Z,r=new Z,a=new Me,o=new kf({depthPacking:Jh}),c=new Hf,l={},h=e.maxTextureSize,u={[zn]:Ye,[Ye]:zn,[oe]:oe},p=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z},radius:{value:4}},vertexShader:gg,fragmentShader:_g}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const g=new be;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new P(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yl;let m=this.type;this.render=function(M,T,C){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;const E=s.getRenderTarget(),w=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Jn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const z=m!==Fn&&this.type===Fn,J=m===Fn&&this.type!==Fn;for(let ot=0,et=M.length;ot<et;ot++){const tt=M[ot],K=tt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;i.copy(K.mapSize);const _t=K.getFrameExtents();if(i.multiply(_t),r.copy(K.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/_t.x),i.x=r.x*_t.x,K.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/_t.y),i.y=r.y*_t.y,K.mapSize.y=r.y)),K.map===null||z===!0||J===!0){const Ct=this.type!==Fn?{minFilter:on,magFilter:on}:{};K.map!==null&&K.map.dispose(),K.map=new yi(i.x,i.y,Ct),K.map.texture.name=tt.name+".shadowMap",K.camera.updateProjectionMatrix()}s.setRenderTarget(K.map),s.clear();const yt=K.getViewportCount();for(let Ct=0;Ct<yt;Ct++){const Xt=K.getViewport(Ct);a.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),H.viewport(a),K.updateMatrices(tt,Ct),n=K.getFrustum(),x(T,C,K.camera,tt,this.type)}K.isPointLightShadow!==!0&&this.type===Fn&&y(K,C),K.needsUpdate=!1}m=this.type,f.needsUpdate=!1,s.setRenderTarget(E,w,D)};function y(M,T){const C=t.update(_);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new yi(i.x,i.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(T,null,C,p,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(T,null,C,d,_,null)}function v(M,T,C,E){let w=null;const D=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)w=D;else if(w=C.isPointLight===!0?c:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const H=w.uuid,z=T.uuid;let J=l[H];J===void 0&&(J={},l[H]=J);let ot=J[z];ot===void 0&&(ot=w.clone(),J[z]=ot,T.addEventListener("dispose",S)),w=ot}if(w.visible=T.visible,w.wireframe=T.wireframe,E===Fn?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const H=s.properties.get(w);H.light=C}return w}function x(M,T,C,E,w){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===Fn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);const z=t.update(M),J=M.material;if(Array.isArray(J)){const ot=z.groups;for(let et=0,tt=ot.length;et<tt;et++){const K=ot[et],_t=J[K.materialIndex];if(_t&&_t.visible){const yt=v(M,_t,E,w);M.onBeforeShadow(s,M,T,C,z,yt,K),s.renderBufferDirect(C,null,z,yt,M,K),M.onAfterShadow(s,M,T,C,z,yt,K)}}}else if(J.visible){const ot=v(M,J,E,w);M.onBeforeShadow(s,M,T,C,z,ot,null),s.renderBufferDirect(C,null,z,ot,M,null),M.onAfterShadow(s,M,T,C,z,ot,null)}}const H=M.children;for(let z=0,J=H.length;z<J;z++)x(H[z],T,C,E,w)}function S(M){M.target.removeEventListener("dispose",S);for(const C in l){const E=l[C],w=M.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}const vg={[Na]:Da,[Ua]:Ba,[Fa]:za,[$i]:Oa,[Da]:Na,[Ba]:Ua,[za]:Fa,[Oa]:$i};function yg(s,t){function e(){let b=!1;const O=new Me;let U=null;const k=new Me(0,0,0,0);return{setMask:function(at){U!==at&&!b&&(s.colorMask(at,at,at,at),U=at)},setLocked:function(at){b=at},setClear:function(at,ct,vt,Vt,Wt){Wt===!0&&(at*=Vt,ct*=Vt,vt*=Vt),O.set(at,ct,vt,Vt),k.equals(O)===!1&&(s.clearColor(at,ct,vt,Vt),k.copy(O))},reset:function(){b=!1,U=null,k.set(-1,0,0,0)}}}function n(){let b=!1,O=!1,U=null,k=null,at=null;return{setReversed:function(ct){if(O!==ct){const vt=t.get("EXT_clip_control");O?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT);const Vt=at;at=null,this.setClear(Vt)}O=ct},getReversed:function(){return O},setTest:function(ct){ct?mt(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(ct){U!==ct&&!b&&(s.depthMask(ct),U=ct)},setFunc:function(ct){if(O&&(ct=vg[ct]),k!==ct){switch(ct){case Na:s.depthFunc(s.NEVER);break;case Da:s.depthFunc(s.ALWAYS);break;case Ua:s.depthFunc(s.LESS);break;case $i:s.depthFunc(s.LEQUAL);break;case Fa:s.depthFunc(s.EQUAL);break;case Oa:s.depthFunc(s.GEQUAL);break;case Ba:s.depthFunc(s.GREATER);break;case za:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}k=ct}},setLocked:function(ct){b=ct},setClear:function(ct){at!==ct&&(O&&(ct=1-ct),s.clearDepth(ct),at=ct)},reset:function(){b=!1,U=null,k=null,at=null,O=!1}}}function i(){let b=!1,O=null,U=null,k=null,at=null,ct=null,vt=null,Vt=null,Wt=null;return{setTest:function(Bt){b||(Bt?mt(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(Bt){O!==Bt&&!b&&(s.stencilMask(Bt),O=Bt)},setFunc:function(Bt,Se,we){(U!==Bt||k!==Se||at!==we)&&(s.stencilFunc(Bt,Se,we),U=Bt,k=Se,at=we)},setOp:function(Bt,Se,we){(ct!==Bt||vt!==Se||Vt!==we)&&(s.stencilOp(Bt,Se,we),ct=Bt,vt=Se,Vt=we)},setLocked:function(Bt){b=Bt},setClear:function(Bt){Wt!==Bt&&(s.clearStencil(Bt),Wt=Bt)},reset:function(){b=!1,O=null,U=null,k=null,at=null,ct=null,vt=null,Vt=null,Wt=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},p=new WeakMap,d=[],g=null,_=!1,f=null,m=null,y=null,v=null,x=null,S=null,M=null,T=new Nt(0,0,0),C=0,E=!1,w=null,D=null,H=null,z=null,J=null;const ot=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let et=!1,tt=0;const K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(K)[1]),et=tt>=1):K.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),et=tt>=2);let _t=null,yt={};const Ct=s.getParameter(s.SCISSOR_BOX),Xt=s.getParameter(s.VIEWPORT),ee=new Me().fromArray(Ct),W=new Me().fromArray(Xt);function it(b,O,U,k){const at=new Uint8Array(4),ct=s.createTexture();s.bindTexture(b,ct),s.texParameteri(b,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(b,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let vt=0;vt<U;vt++)b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY?s.texImage3D(O,0,s.RGBA,1,1,k,0,s.RGBA,s.UNSIGNED_BYTE,at):s.texImage2D(O+vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,at);return ct}const ht={};ht[s.TEXTURE_2D]=it(s.TEXTURE_2D,s.TEXTURE_2D,1),ht[s.TEXTURE_CUBE_MAP]=it(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[s.TEXTURE_2D_ARRAY]=it(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ht[s.TEXTURE_3D]=it(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(s.DEPTH_TEST),a.setFunc($i),ut(!1),Mt(Ko),mt(s.CULL_FACE),N(Jn);function mt(b){h[b]!==!0&&(s.enable(b),h[b]=!0)}function Ut(b){h[b]!==!1&&(s.disable(b),h[b]=!1)}function ne(b,O){return u[b]!==O?(s.bindFramebuffer(b,O),u[b]=O,b===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=O),b===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=O),!0):!1}function Pt(b,O){let U=d,k=!1;if(b){U=p.get(O),U===void 0&&(U=[],p.set(O,U));const at=b.textures;if(U.length!==at.length||U[0]!==s.COLOR_ATTACHMENT0){for(let ct=0,vt=at.length;ct<vt;ct++)U[ct]=s.COLOR_ATTACHMENT0+ct;U.length=at.length,k=!0}}else U[0]!==s.BACK&&(U[0]=s.BACK,k=!0);k&&s.drawBuffers(U)}function ae(b){return g!==b?(s.useProgram(b),g=b,!0):!1}const ft={[pi]:s.FUNC_ADD,[wh]:s.FUNC_SUBTRACT,[bh]:s.FUNC_REVERSE_SUBTRACT};ft[Th]=s.MIN,ft[Eh]=s.MAX;const lt={[Ch]:s.ZERO,[Ah]:s.ONE,[Rh]:s.SRC_COLOR,[Ia]:s.SRC_ALPHA,[Uh]:s.SRC_ALPHA_SATURATE,[Nh]:s.DST_COLOR,[Ih]:s.DST_ALPHA,[Ph]:s.ONE_MINUS_SRC_COLOR,[La]:s.ONE_MINUS_SRC_ALPHA,[Dh]:s.ONE_MINUS_DST_COLOR,[Lh]:s.ONE_MINUS_DST_ALPHA,[Fh]:s.CONSTANT_COLOR,[Oh]:s.ONE_MINUS_CONSTANT_COLOR,[Bh]:s.CONSTANT_ALPHA,[zh]:s.ONE_MINUS_CONSTANT_ALPHA};function N(b,O,U,k,at,ct,vt,Vt,Wt,Bt){if(b===Jn){_===!0&&(Ut(s.BLEND),_=!1);return}if(_===!1&&(mt(s.BLEND),_=!0),b!==Sh){if(b!==f||Bt!==E){if((m!==pi||x!==pi)&&(s.blendEquation(s.FUNC_ADD),m=pi,x=pi),Bt)switch(b){case jn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fe:s.blendFunc(s.ONE,s.ONE);break;case Zo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $o:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case jn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fe:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Zo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $o:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}y=null,v=null,S=null,M=null,T.set(0,0,0),C=0,f=b,E=Bt}return}at=at||O,ct=ct||U,vt=vt||k,(O!==m||at!==x)&&(s.blendEquationSeparate(ft[O],ft[at]),m=O,x=at),(U!==y||k!==v||ct!==S||vt!==M)&&(s.blendFuncSeparate(lt[U],lt[k],lt[ct],lt[vt]),y=U,v=k,S=ct,M=vt),(Vt.equals(T)===!1||Wt!==C)&&(s.blendColor(Vt.r,Vt.g,Vt.b,Wt),T.copy(Vt),C=Wt),f=b,E=!1}function Ft(b,O){b.side===oe?Ut(s.CULL_FACE):mt(s.CULL_FACE);let U=b.side===Ye;O&&(U=!U),ut(U),b.blending===jn&&b.transparent===!1?N(Jn):N(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),a.setFunc(b.depthFunc),a.setTest(b.depthTest),a.setMask(b.depthWrite),r.setMask(b.colorWrite);const k=b.stencilWrite;o.setTest(k),k&&(o.setMask(b.stencilWriteMask),o.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),o.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),zt(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function ut(b){w!==b&&(b?s.frontFace(s.CW):s.frontFace(s.CCW),w=b)}function Mt(b){b!==vh?(mt(s.CULL_FACE),b!==D&&(b===Ko?s.cullFace(s.BACK):b===yh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),D=b}function gt(b){b!==H&&(et&&s.lineWidth(b),H=b)}function zt(b,O,U){b?(mt(s.POLYGON_OFFSET_FILL),(z!==O||J!==U)&&(s.polygonOffset(O,U),z=O,J=U)):Ut(s.POLYGON_OFFSET_FILL)}function St(b){b?mt(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function L(b){b===void 0&&(b=s.TEXTURE0+ot-1),_t!==b&&(s.activeTexture(b),_t=b)}function A(b,O,U){U===void 0&&(_t===null?U=s.TEXTURE0+ot-1:U=_t);let k=yt[U];k===void 0&&(k={type:void 0,texture:void 0},yt[U]=k),(k.type!==b||k.texture!==O)&&(_t!==U&&(s.activeTexture(U),_t=U),s.bindTexture(b,O||ht[b]),k.type=b,k.texture=O)}function Y(){const b=yt[_t];b!==void 0&&b.type!==void 0&&(s.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function j(){try{s.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function st(){try{s.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function rt(){try{s.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Tt(){try{s.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function xt(){try{s.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function wt(){try{s.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Kt(){try{s.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function dt(){try{s.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Rt(){try{s.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function kt(){try{s.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function F(b){ee.equals(b)===!1&&(s.scissor(b.x,b.y,b.z,b.w),ee.copy(b))}function B(b){W.equals(b)===!1&&(s.viewport(b.x,b.y,b.z,b.w),W.copy(b))}function V(b,O){let U=l.get(O);U===void 0&&(U=new WeakMap,l.set(O,U));let k=U.get(b);k===void 0&&(k=s.getUniformBlockIndex(O,b.name),U.set(b,k))}function q(b,O){const k=l.get(O).get(b);c.get(O)!==k&&(s.uniformBlockBinding(O,k,b.__bindingPointIndex),c.set(O,k))}function $(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},_t=null,yt={},u={},p=new WeakMap,d=[],g=null,_=!1,f=null,m=null,y=null,v=null,x=null,S=null,M=null,T=new Nt(0,0,0),C=0,E=!1,w=null,D=null,H=null,z=null,J=null,ee.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ut,bindFramebuffer:ne,drawBuffers:Pt,useProgram:ae,setBlending:N,setMaterial:Ft,setFlipSided:ut,setCullFace:Mt,setLineWidth:gt,setPolygonOffset:zt,setScissorTest:St,activeTexture:L,bindTexture:A,unbindTexture:Y,compressedTexImage2D:j,compressedTexImage3D:st,texImage2D:Rt,texImage3D:kt,updateUBOMapping:V,uniformBlockBinding:q,texStorage2D:Kt,texStorage3D:dt,texSubImage2D:rt,texSubImage3D:Tt,compressedTexSubImage2D:xt,compressedTexSubImage3D:wt,scissor:F,viewport:B,reset:$}}function Mg(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Z,h=new WeakMap;let u;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return d?new OffscreenCanvas(L,A):Cs("canvas")}function _(L,A,Y){let j=1;const st=St(L);if((st.width>Y||st.height>Y)&&(j=Y/Math.max(st.width,st.height)),j<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const rt=Math.floor(j*st.width),Tt=Math.floor(j*st.height);u===void 0&&(u=g(rt,Tt));const xt=A?g(rt,Tt):u;return xt.width=rt,xt.height=Tt,xt.getContext("2d").drawImage(L,0,0,rt,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+rt+"x"+Tt+")."),xt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),L;return L}function f(L){return L.generateMipmaps}function m(L){s.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(L,A,Y,j,st=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let rt=A;if(A===s.RED&&(Y===s.FLOAT&&(rt=s.R32F),Y===s.HALF_FLOAT&&(rt=s.R16F),Y===s.UNSIGNED_BYTE&&(rt=s.R8)),A===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(rt=s.R8UI),Y===s.UNSIGNED_SHORT&&(rt=s.R16UI),Y===s.UNSIGNED_INT&&(rt=s.R32UI),Y===s.BYTE&&(rt=s.R8I),Y===s.SHORT&&(rt=s.R16I),Y===s.INT&&(rt=s.R32I)),A===s.RG&&(Y===s.FLOAT&&(rt=s.RG32F),Y===s.HALF_FLOAT&&(rt=s.RG16F),Y===s.UNSIGNED_BYTE&&(rt=s.RG8)),A===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(rt=s.RG8UI),Y===s.UNSIGNED_SHORT&&(rt=s.RG16UI),Y===s.UNSIGNED_INT&&(rt=s.RG32UI),Y===s.BYTE&&(rt=s.RG8I),Y===s.SHORT&&(rt=s.RG16I),Y===s.INT&&(rt=s.RG32I)),A===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(rt=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(rt=s.RGB16UI),Y===s.UNSIGNED_INT&&(rt=s.RGB32UI),Y===s.BYTE&&(rt=s.RGB8I),Y===s.SHORT&&(rt=s.RGB16I),Y===s.INT&&(rt=s.RGB32I)),A===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(rt=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(rt=s.RGBA16UI),Y===s.UNSIGNED_INT&&(rt=s.RGBA32UI),Y===s.BYTE&&(rt=s.RGBA8I),Y===s.SHORT&&(rt=s.RGBA16I),Y===s.INT&&(rt=s.RGBA32I)),A===s.RGB&&Y===s.UNSIGNED_INT_5_9_9_9_REV&&(rt=s.RGB9_E5),A===s.RGBA){const Tt=st?Ar:pe.getTransfer(j);Y===s.FLOAT&&(rt=s.RGBA32F),Y===s.HALF_FLOAT&&(rt=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(rt=Tt===ye?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(rt=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(rt=s.RGB5_A1)}return(rt===s.R16F||rt===s.R32F||rt===s.RG16F||rt===s.RG32F||rt===s.RGBA16F||rt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function x(L,A){let Y;return L?A===null||A===vi||A===Qi?Y=s.DEPTH24_STENCIL8:A===En?Y=s.DEPTH32F_STENCIL8:A===Ts&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===vi||A===Qi?Y=s.DEPTH_COMPONENT24:A===En?Y=s.DEPTH_COMPONENT32F:A===Ts&&(Y=s.DEPTH_COMPONENT16),Y}function S(L,A){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==on&&L.minFilter!==pn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function M(L){const A=L.target;A.removeEventListener("dispose",M),C(A),A.isVideoTexture&&h.delete(A)}function T(L){const A=L.target;A.removeEventListener("dispose",T),w(A)}function C(L){const A=n.get(L);if(A.__webglInit===void 0)return;const Y=L.source,j=p.get(Y);if(j){const st=j[A.__cacheKey];st.usedTimes--,st.usedTimes===0&&E(L),Object.keys(j).length===0&&p.delete(Y)}n.remove(L)}function E(L){const A=n.get(L);s.deleteTexture(A.__webglTexture);const Y=L.source,j=p.get(Y);delete j[A.__cacheKey],a.memory.textures--}function w(L){const A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let st=0;st<A.__webglFramebuffer[j].length;st++)s.deleteFramebuffer(A.__webglFramebuffer[j][st]);else s.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)s.deleteFramebuffer(A.__webglFramebuffer[j]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Y=L.textures;for(let j=0,st=Y.length;j<st;j++){const rt=n.get(Y[j]);rt.__webglTexture&&(s.deleteTexture(rt.__webglTexture),a.memory.textures--),n.remove(Y[j])}n.remove(L)}let D=0;function H(){D=0}function z(){const L=D;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),D+=1,L}function J(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ot(L,A){const Y=n.get(L);if(L.isVideoTexture&&gt(L),L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){const j=L.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Y,L,A);return}}e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+A)}function et(L,A){const Y=n.get(L);if(L.version>0&&Y.__version!==L.version){W(Y,L,A);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+A)}function tt(L,A){const Y=n.get(L);if(L.version>0&&Y.__version!==L.version){W(Y,L,A);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+A)}function K(L,A){const Y=n.get(L);if(L.version>0&&Y.__version!==L.version){it(Y,L,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+A)}const _t={[Fe]:s.REPEAT,[_i]:s.CLAMP_TO_EDGE,[Ga]:s.MIRRORED_REPEAT},yt={[on]:s.NEAREST,[Zh]:s.NEAREST_MIPMAP_NEAREST,[Bs]:s.NEAREST_MIPMAP_LINEAR,[pn]:s.LINEAR,[Vr]:s.LINEAR_MIPMAP_NEAREST,[xi]:s.LINEAR_MIPMAP_LINEAR},Ct={[Qh]:s.NEVER,[ru]:s.ALWAYS,[tu]:s.LESS,[Ll]:s.LEQUAL,[eu]:s.EQUAL,[su]:s.GEQUAL,[nu]:s.GREATER,[iu]:s.NOTEQUAL};function Xt(L,A){if(A.type===En&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===pn||A.magFilter===Vr||A.magFilter===Bs||A.magFilter===xi||A.minFilter===pn||A.minFilter===Vr||A.minFilter===Bs||A.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,_t[A.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,_t[A.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,_t[A.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,yt[A.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,yt[A.minFilter]),A.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Ct[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===on||A.minFilter!==Bs&&A.minFilter!==xi||A.type===En&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ee(L,A){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",M));const j=A.source;let st=p.get(j);st===void 0&&(st={},p.set(j,st));const rt=J(A);if(rt!==L.__cacheKey){st[rt]===void 0&&(st[rt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),st[rt].usedTimes++;const Tt=st[L.__cacheKey];Tt!==void 0&&(st[L.__cacheKey].usedTimes--,Tt.usedTimes===0&&E(A)),L.__cacheKey=rt,L.__webglTexture=st[rt].texture}return Y}function W(L,A,Y){let j=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(j=s.TEXTURE_3D);const st=ee(L,A),rt=A.source;e.bindTexture(j,L.__webglTexture,s.TEXTURE0+Y);const Tt=n.get(rt);if(rt.version!==Tt.__version||st===!0){e.activeTexture(s.TEXTURE0+Y);const xt=pe.getPrimaries(pe.workingColorSpace),wt=A.colorSpace===Kn?null:pe.getPrimaries(A.colorSpace),Kt=A.colorSpace===Kn||xt===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let dt=_(A.image,!1,i.maxTextureSize);dt=zt(A,dt);const Rt=r.convert(A.format,A.colorSpace),kt=r.convert(A.type);let F=v(A.internalFormat,Rt,kt,A.colorSpace,A.isVideoTexture);Xt(j,A);let B;const V=A.mipmaps,q=A.isVideoTexture!==!0,$=Tt.__version===void 0||st===!0,b=rt.dataReady,O=S(A,dt);if(A.isDepthTexture)F=x(A.format===ts,A.type),$&&(q?e.texStorage2D(s.TEXTURE_2D,1,F,dt.width,dt.height):e.texImage2D(s.TEXTURE_2D,0,F,dt.width,dt.height,0,Rt,kt,null));else if(A.isDataTexture)if(V.length>0){q&&$&&e.texStorage2D(s.TEXTURE_2D,O,F,V[0].width,V[0].height);for(let U=0,k=V.length;U<k;U++)B=V[U],q?b&&e.texSubImage2D(s.TEXTURE_2D,U,0,0,B.width,B.height,Rt,kt,B.data):e.texImage2D(s.TEXTURE_2D,U,F,B.width,B.height,0,Rt,kt,B.data);A.generateMipmaps=!1}else q?($&&e.texStorage2D(s.TEXTURE_2D,O,F,dt.width,dt.height),b&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt.width,dt.height,Rt,kt,dt.data)):e.texImage2D(s.TEXTURE_2D,0,F,dt.width,dt.height,0,Rt,kt,dt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){q&&$&&e.texStorage3D(s.TEXTURE_2D_ARRAY,O,F,V[0].width,V[0].height,dt.depth);for(let U=0,k=V.length;U<k;U++)if(B=V[U],A.format!==wn)if(Rt!==null)if(q){if(b)if(A.layerUpdates.size>0){const at=kc(B.width,B.height,A.format,A.type);for(const ct of A.layerUpdates){const vt=B.data.subarray(ct*at/B.data.BYTES_PER_ELEMENT,(ct+1)*at/B.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,U,0,0,ct,B.width,B.height,1,Rt,vt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,U,0,0,0,B.width,B.height,dt.depth,Rt,B.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,U,F,B.width,B.height,dt.depth,0,B.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?b&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,U,0,0,0,B.width,B.height,dt.depth,Rt,kt,B.data):e.texImage3D(s.TEXTURE_2D_ARRAY,U,F,B.width,B.height,dt.depth,0,Rt,kt,B.data)}else{q&&$&&e.texStorage2D(s.TEXTURE_2D,O,F,V[0].width,V[0].height);for(let U=0,k=V.length;U<k;U++)B=V[U],A.format!==wn?Rt!==null?q?b&&e.compressedTexSubImage2D(s.TEXTURE_2D,U,0,0,B.width,B.height,Rt,B.data):e.compressedTexImage2D(s.TEXTURE_2D,U,F,B.width,B.height,0,B.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?b&&e.texSubImage2D(s.TEXTURE_2D,U,0,0,B.width,B.height,Rt,kt,B.data):e.texImage2D(s.TEXTURE_2D,U,F,B.width,B.height,0,Rt,kt,B.data)}else if(A.isDataArrayTexture)if(q){if($&&e.texStorage3D(s.TEXTURE_2D_ARRAY,O,F,dt.width,dt.height,dt.depth),b)if(A.layerUpdates.size>0){const U=kc(dt.width,dt.height,A.format,A.type);for(const k of A.layerUpdates){const at=dt.data.subarray(k*U/dt.data.BYTES_PER_ELEMENT,(k+1)*U/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,k,dt.width,dt.height,1,Rt,kt,at)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Rt,kt,dt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,F,dt.width,dt.height,dt.depth,0,Rt,kt,dt.data);else if(A.isData3DTexture)q?($&&e.texStorage3D(s.TEXTURE_3D,O,F,dt.width,dt.height,dt.depth),b&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Rt,kt,dt.data)):e.texImage3D(s.TEXTURE_3D,0,F,dt.width,dt.height,dt.depth,0,Rt,kt,dt.data);else if(A.isFramebufferTexture){if($)if(q)e.texStorage2D(s.TEXTURE_2D,O,F,dt.width,dt.height);else{let U=dt.width,k=dt.height;for(let at=0;at<O;at++)e.texImage2D(s.TEXTURE_2D,at,F,U,k,0,Rt,kt,null),U>>=1,k>>=1}}else if(V.length>0){if(q&&$){const U=St(V[0]);e.texStorage2D(s.TEXTURE_2D,O,F,U.width,U.height)}for(let U=0,k=V.length;U<k;U++)B=V[U],q?b&&e.texSubImage2D(s.TEXTURE_2D,U,0,0,Rt,kt,B):e.texImage2D(s.TEXTURE_2D,U,F,Rt,kt,B);A.generateMipmaps=!1}else if(q){if($){const U=St(dt);e.texStorage2D(s.TEXTURE_2D,O,F,U.width,U.height)}b&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Rt,kt,dt)}else e.texImage2D(s.TEXTURE_2D,0,F,Rt,kt,dt);f(A)&&m(j),Tt.__version=rt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function it(L,A,Y){if(A.image.length!==6)return;const j=ee(L,A),st=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+Y);const rt=n.get(st);if(st.version!==rt.__version||j===!0){e.activeTexture(s.TEXTURE0+Y);const Tt=pe.getPrimaries(pe.workingColorSpace),xt=A.colorSpace===Kn?null:pe.getPrimaries(A.colorSpace),wt=A.colorSpace===Kn||Tt===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Kt=A.isCompressedTexture||A.image[0].isCompressedTexture,dt=A.image[0]&&A.image[0].isDataTexture,Rt=[];for(let k=0;k<6;k++)!Kt&&!dt?Rt[k]=_(A.image[k],!0,i.maxCubemapSize):Rt[k]=dt?A.image[k].image:A.image[k],Rt[k]=zt(A,Rt[k]);const kt=Rt[0],F=r.convert(A.format,A.colorSpace),B=r.convert(A.type),V=v(A.internalFormat,F,B,A.colorSpace),q=A.isVideoTexture!==!0,$=rt.__version===void 0||j===!0,b=st.dataReady;let O=S(A,kt);Xt(s.TEXTURE_CUBE_MAP,A);let U;if(Kt){q&&$&&e.texStorage2D(s.TEXTURE_CUBE_MAP,O,V,kt.width,kt.height);for(let k=0;k<6;k++){U=Rt[k].mipmaps;for(let at=0;at<U.length;at++){const ct=U[at];A.format!==wn?F!==null?q?b&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,at,0,0,ct.width,ct.height,F,ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,at,V,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?b&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,at,0,0,ct.width,ct.height,F,B,ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,at,V,ct.width,ct.height,0,F,B,ct.data)}}}else{if(U=A.mipmaps,q&&$){U.length>0&&O++;const k=St(Rt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,O,V,k.width,k.height)}for(let k=0;k<6;k++)if(dt){q?b&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Rt[k].width,Rt[k].height,F,B,Rt[k].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,V,Rt[k].width,Rt[k].height,0,F,B,Rt[k].data);for(let at=0;at<U.length;at++){const vt=U[at].image[k].image;q?b&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,at+1,0,0,vt.width,vt.height,F,B,vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,at+1,V,vt.width,vt.height,0,F,B,vt.data)}}else{q?b&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,F,B,Rt[k]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,V,F,B,Rt[k]);for(let at=0;at<U.length;at++){const ct=U[at];q?b&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,at+1,0,0,F,B,ct.image[k]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,at+1,V,F,B,ct.image[k])}}}f(A)&&m(s.TEXTURE_CUBE_MAP),rt.__version=st.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ht(L,A,Y,j,st,rt){const Tt=r.convert(Y.format,Y.colorSpace),xt=r.convert(Y.type),wt=v(Y.internalFormat,Tt,xt,Y.colorSpace),Kt=n.get(A),dt=n.get(Y);if(dt.__renderTarget=A,!Kt.__hasExternalTextures){const Rt=Math.max(1,A.width>>rt),kt=Math.max(1,A.height>>rt);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,rt,wt,Rt,kt,A.depth,0,Tt,xt,null):e.texImage2D(st,rt,wt,Rt,kt,0,Tt,xt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),Mt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,st,dt.__webglTexture,0,ut(A)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,st,dt.__webglTexture,rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(L,A,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,L),A.depthBuffer){const j=A.depthTexture,st=j&&j.isDepthTexture?j.type:null,rt=x(A.stencilBuffer,st),Tt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=ut(A);Mt(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,rt,A.width,A.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,rt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,rt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,L)}else{const j=A.textures;for(let st=0;st<j.length;st++){const rt=j[st],Tt=r.convert(rt.format,rt.colorSpace),xt=r.convert(rt.type),wt=v(rt.internalFormat,Tt,xt,rt.colorSpace),Kt=ut(A);Y&&Mt(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,wt,A.width,A.height):Mt(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Kt,wt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,wt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(A.depthTexture);j.__renderTarget=A,(!j.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ot(A.depthTexture,0);const st=j.__webglTexture,rt=ut(A);if(A.depthTexture.format===Yi)Mt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0);else if(A.depthTexture.format===ts)Mt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function ne(L){const A=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const j=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),j){const st=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,j.removeEventListener("dispose",st)};j.addEventListener("dispose",st),A.__depthDisposeCallback=st}A.__boundDepthTexture=j}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Ut(A.__webglFramebuffer,L)}else if(Y){A.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[j]),A.__webglDepthbuffer[j]===void 0)A.__webglDepthbuffer[j]=s.createRenderbuffer(),mt(A.__webglDepthbuffer[j],L,!1);else{const st=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=A.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),mt(A.__webglDepthbuffer,L,!1);else{const j=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,st)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(L,A,Y){const j=n.get(L);A!==void 0&&ht(j.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&ne(L)}function ae(L){const A=L.texture,Y=n.get(L),j=n.get(A);L.addEventListener("dispose",T);const st=L.textures,rt=L.isWebGLCubeRenderTarget===!0,Tt=st.length>1;if(Tt||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=A.version,a.memory.textures++),rt){Y.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer[xt]=[];for(let wt=0;wt<A.mipmaps.length;wt++)Y.__webglFramebuffer[xt][wt]=s.createFramebuffer()}else Y.__webglFramebuffer[xt]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let xt=0;xt<A.mipmaps.length;xt++)Y.__webglFramebuffer[xt]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let xt=0,wt=st.length;xt<wt;xt++){const Kt=n.get(st[xt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&Mt(L)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let xt=0;xt<st.length;xt++){const wt=st[xt];Y.__webglColorRenderbuffer[xt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[xt]);const Kt=r.convert(wt.format,wt.colorSpace),dt=r.convert(wt.type),Rt=v(wt.internalFormat,Kt,dt,wt.colorSpace,L.isXRRenderTarget===!0),kt=ut(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,Rt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,Y.__webglColorRenderbuffer[xt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),mt(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Xt(s.TEXTURE_CUBE_MAP,A);for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0)for(let wt=0;wt<A.mipmaps.length;wt++)ht(Y.__webglFramebuffer[xt][wt],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,wt);else ht(Y.__webglFramebuffer[xt],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);f(A)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let xt=0,wt=st.length;xt<wt;xt++){const Kt=st[xt],dt=n.get(Kt);e.bindTexture(s.TEXTURE_2D,dt.__webglTexture),Xt(s.TEXTURE_2D,Kt),ht(Y.__webglFramebuffer,L,Kt,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,0),f(Kt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let xt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(xt,j.__webglTexture),Xt(xt,A),A.mipmaps&&A.mipmaps.length>0)for(let wt=0;wt<A.mipmaps.length;wt++)ht(Y.__webglFramebuffer[wt],L,A,s.COLOR_ATTACHMENT0,xt,wt);else ht(Y.__webglFramebuffer,L,A,s.COLOR_ATTACHMENT0,xt,0);f(A)&&m(xt),e.unbindTexture()}L.depthBuffer&&ne(L)}function ft(L){const A=L.textures;for(let Y=0,j=A.length;Y<j;Y++){const st=A[Y];if(f(st)){const rt=y(L),Tt=n.get(st).__webglTexture;e.bindTexture(rt,Tt),m(rt),e.unbindTexture()}}}const lt=[],N=[];function Ft(L){if(L.samples>0){if(Mt(L)===!1){const A=L.textures,Y=L.width,j=L.height;let st=s.COLOR_BUFFER_BIT;const rt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(L),xt=A.length>1;if(xt)for(let wt=0;wt<A.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let wt=0;wt<A.length;wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),xt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[wt]);const Kt=n.get(A[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Kt,0)}s.blitFramebuffer(0,0,Y,j,0,0,Y,j,st,s.NEAREST),c===!0&&(lt.length=0,N.length=0,lt.push(s.COLOR_ATTACHMENT0+wt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(lt.push(rt),N.push(rt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xt)for(let wt=0;wt<A.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[wt]);const Kt=n.get(A[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,Kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const A=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function ut(L){return Math.min(i.maxSamples,L.samples)}function Mt(L){const A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function gt(L){const A=a.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function zt(L,A){const Y=L.colorSpace,j=L.format,st=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==es&&Y!==Kn&&(pe.getTransfer(Y)===ye?(j!==wn||st!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),A}function St(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=H,this.setTexture2D=ot,this.setTexture2DArray=et,this.setTexture3D=tt,this.setTextureCube=K,this.rebindTextures=Pt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Mt}function Sg(s,t){function e(n,i=Kn){let r;const a=pe.getTransfer(i);if(n===kn)return s.UNSIGNED_BYTE;if(n===To)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Eo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Tl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===wl)return s.BYTE;if(n===bl)return s.SHORT;if(n===Ts)return s.UNSIGNED_SHORT;if(n===bo)return s.INT;if(n===vi)return s.UNSIGNED_INT;if(n===En)return s.FLOAT;if(n===Ls)return s.HALF_FLOAT;if(n===El)return s.ALPHA;if(n===Cl)return s.RGB;if(n===wn)return s.RGBA;if(n===Al)return s.LUMINANCE;if(n===Rl)return s.LUMINANCE_ALPHA;if(n===Yi)return s.DEPTH_COMPONENT;if(n===ts)return s.DEPTH_STENCIL;if(n===Co)return s.RED;if(n===Ao)return s.RED_INTEGER;if(n===Pl)return s.RG;if(n===Ro)return s.RG_INTEGER;if(n===Po)return s.RGBA_INTEGER;if(n===Mr||n===Sr||n===wr||n===br)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Va||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===Ka||n===Za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ya||n===Ka)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Za)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$a||n===Ja||n===ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===co||n===lo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$a)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===to)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===no)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===io)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===so)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ro)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ao)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===co)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tr||n===ho||n===uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tr)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===fo||n===po||n===mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bg=`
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

}`;class Tg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ge,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new tn({vertexShader:wg,fragmentShader:bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new P(new ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Eg extends is{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,p=null,d=null,g=null;const _=new Tg,f=e.getContextAttributes();let m=null,y=null;const v=[],x=[],S=new Z;let M=null;const T=new fn;T.viewport=new Me;const C=new fn;C.viewport=new Me;const E=[T,C],w=new Yf;let D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let it=v[W];return it===void 0&&(it=new la,v[W]=it),it.getTargetRaySpace()},this.getControllerGrip=function(W){let it=v[W];return it===void 0&&(it=new la,v[W]=it),it.getGripSpace()},this.getHand=function(W){let it=v[W];return it===void 0&&(it=new la,v[W]=it),it.getHandSpace()};function z(W){const it=x.indexOf(W.inputSource);if(it===-1)return;const ht=v[it];ht!==void 0&&(ht.update(W.inputSource,W.frame,l||a),ht.dispatchEvent({type:W.type,data:W.inputSource}))}function J(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",ot);for(let W=0;W<v.length;W++){const it=x[W];it!==null&&(x[W]=null,v[W].disconnect(it))}D=null,H=null,_.reset(),t.setRenderTarget(m),d=null,p=null,u=null,i=null,y=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",J),i.addEventListener("inputsourceschange",ot),f.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(S),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,mt=null,Ut=null;f.depth&&(Ut=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=f.stencil?ts:Yi,mt=f.stencil?Qi:vi);const ne={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};u=new XRWebGLBinding(i,e),p=u.createProjectionLayer(ne),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new yi(p.textureWidth,p.textureHeight,{format:wn,type:kn,depthTexture:new Wl(p.textureWidth,p.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ht={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new yi(d.framebufferWidth,d.framebufferHeight,{format:wn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ot(W){for(let it=0;it<W.removed.length;it++){const ht=W.removed[it],mt=x.indexOf(ht);mt>=0&&(x[mt]=null,v[mt].disconnect(ht))}for(let it=0;it<W.added.length;it++){const ht=W.added[it];let mt=x.indexOf(ht);if(mt===-1){for(let ne=0;ne<v.length;ne++)if(ne>=x.length){x.push(ht),mt=ne;break}else if(x[ne]===null){x[ne]=ht,mt=ne;break}if(mt===-1)break}const Ut=v[mt];Ut&&Ut.connect(ht)}}const et=new R,tt=new R;function K(W,it,ht){et.setFromMatrixPosition(it.matrixWorld),tt.setFromMatrixPosition(ht.matrixWorld);const mt=et.distanceTo(tt),Ut=it.projectionMatrix.elements,ne=ht.projectionMatrix.elements,Pt=Ut[14]/(Ut[10]-1),ae=Ut[14]/(Ut[10]+1),ft=(Ut[9]+1)/Ut[5],lt=(Ut[9]-1)/Ut[5],N=(Ut[8]-1)/Ut[0],Ft=(ne[8]+1)/ne[0],ut=Pt*N,Mt=Pt*Ft,gt=mt/(-N+Ft),zt=gt*-N;if(it.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(zt),W.translateZ(gt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Ut[10]===-1)W.projectionMatrix.copy(it.projectionMatrix),W.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const St=Pt+gt,L=ae+gt,A=ut-zt,Y=Mt+(mt-zt),j=ft*ae/L*St,st=lt*ae/L*St;W.projectionMatrix.makePerspective(A,Y,j,st,St,L),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function _t(W,it){it===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(it.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let it=W.near,ht=W.far;_.texture!==null&&(_.depthNear>0&&(it=_.depthNear),_.depthFar>0&&(ht=_.depthFar)),w.near=C.near=T.near=it,w.far=C.far=T.far=ht,(D!==w.near||H!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,H=w.far),T.layers.mask=W.layers.mask|2,C.layers.mask=W.layers.mask|4,w.layers.mask=T.layers.mask|C.layers.mask;const mt=W.parent,Ut=w.cameras;_t(w,mt);for(let ne=0;ne<Ut.length;ne++)_t(Ut[ne],mt);Ut.length===2?K(w,T,C):w.projectionMatrix.copy(T.projectionMatrix),yt(W,w,mt)};function yt(W,it,ht){ht===null?W.matrix.copy(it.matrixWorld):(W.matrix.copy(ht.matrixWorld),W.matrix.invert(),W.matrix.multiply(it.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(it.projectionMatrix),W.projectionMatrixInverse.copy(it.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Es*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(W){c=W,p!==null&&(p.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let Ct=null;function Xt(W,it){if(h=it.getViewerPose(l||a),g=it,h!==null){const ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let mt=!1;ht.length!==w.cameras.length&&(w.cameras.length=0,mt=!0);for(let Pt=0;Pt<ht.length;Pt++){const ae=ht[Pt];let ft=null;if(d!==null)ft=d.getViewport(ae);else{const N=u.getViewSubImage(p,ae);ft=N.viewport,Pt===0&&(t.setRenderTargetTextures(y,N.colorTexture,p.ignoreDepthValues?void 0:N.depthStencilTexture),t.setRenderTarget(y))}let lt=E[Pt];lt===void 0&&(lt=new fn,lt.layers.enable(Pt),lt.viewport=new Me,E[Pt]=lt),lt.matrix.fromArray(ae.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(ae.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(ft.x,ft.y,ft.width,ft.height),Pt===0&&(w.matrix.copy(lt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),mt===!0&&w.cameras.push(lt)}const Ut=i.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Pt=u.getDepthInformation(ht[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,i.renderState)}}for(let ht=0;ht<v.length;ht++){const mt=x[ht],Ut=v[ht];mt!==null&&Ut!==void 0&&Ut.update(mt,it,l||a)}Ct&&Ct(W,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const ee=new ih;ee.setAnimationLoop(Xt),this.setAnimationLoop=function(W){Ct=W},this.dispose=function(){}}}const hi=new An,Cg=new he;function Ag(s,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Bl(s)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,y,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),p(f,m),m.isMeshPhysicalMaterial&&d(f,m,x)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?c(f,m,y,v):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Ye&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Ye&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const y=t.get(m),v=y.envMap,x=y.envMapRotation;v&&(f.envMap.value=v,hi.copy(x),hi.x*=-1,hi.y*=-1,hi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),f.envMapRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(hi)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,y,v){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=v*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function p(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function d(f,m,y){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ye&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){const y=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Rg(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){const x=v.program;n.uniformBlockBinding(y,x)}function l(y,v){let x=i[y.id];x===void 0&&(g(y),x=h(y),i[y.id]=x,y.addEventListener("dispose",f));const S=v.program;n.updateUBOMapping(y,S);const M=t.render.frame;r[y.id]!==M&&(p(y),r[y.id]=M)}function h(y){const v=u();y.__bindingPointIndex=v;const x=s.createBuffer(),S=y.__size,M=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,S,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,x),x}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const v=i[y.id],x=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let M=0,T=x.length;M<T;M++){const C=Array.isArray(x[M])?x[M]:[x[M]];for(let E=0,w=C.length;E<w;E++){const D=C[E];if(d(D,M,E,S)===!0){const H=D.__offset,z=Array.isArray(D.value)?D.value:[D.value];let J=0;for(let ot=0;ot<z.length;ot++){const et=z[ot],tt=_(et);typeof et=="number"||typeof et=="boolean"?(D.__data[0]=et,s.bufferSubData(s.UNIFORM_BUFFER,H+J,D.__data)):et.isMatrix3?(D.__data[0]=et.elements[0],D.__data[1]=et.elements[1],D.__data[2]=et.elements[2],D.__data[3]=0,D.__data[4]=et.elements[3],D.__data[5]=et.elements[4],D.__data[6]=et.elements[5],D.__data[7]=0,D.__data[8]=et.elements[6],D.__data[9]=et.elements[7],D.__data[10]=et.elements[8],D.__data[11]=0):(et.toArray(D.__data,J),J+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,v,x,S){const M=y.value,T=v+"_"+x;if(S[T]===void 0)return typeof M=="number"||typeof M=="boolean"?S[T]=M:S[T]=M.clone(),!0;{const C=S[T];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return S[T]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function g(y){const v=y.uniforms;let x=0;const S=16;for(let T=0,C=v.length;T<C;T++){const E=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,D=E.length;w<D;w++){const H=E[w],z=Array.isArray(H.value)?H.value:[H.value];for(let J=0,ot=z.length;J<ot;J++){const et=z[J],tt=_(et),K=x%S,_t=K%tt.boundary,yt=K+_t;x+=_t,yt!==0&&S-yt<tt.storage&&(x+=S-yt),H.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=tt.storage}}}const M=x%S;return M>0&&(x+=S-M),y.__size=x,y.__cache={},this}function _(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function f(y){const v=y.target;v.removeEventListener("dispose",f);const x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function m(){for(const y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:c,update:l,dispose:m}}class u1{constructor(t={}){const{canvas:e=wu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),_=new Int32Array(4);let f=null,m=null;const y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$t,this.toneMapping=Qn,this.toneMappingExposure=1;const x=this;let S=!1,M=0,T=0,C=null,E=-1,w=null;const D=new Me,H=new Me;let z=null;const J=new Nt(0);let ot=0,et=e.width,tt=e.height,K=1,_t=null,yt=null;const Ct=new Me(0,0,et,tt),Xt=new Me(0,0,et,tt);let ee=!1;const W=new Fo;let it=!1,ht=!1;this.transmissionResolutionScale=1;const mt=new he,Ut=new he,ne=new R,Pt=new Me,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function lt(){return C===null?K:1}let N=n;function Ft(I,G){return e.getContext(I,G)}try{const I={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wo}`),e.addEventListener("webglcontextlost",k,!1),e.addEventListener("webglcontextrestored",at,!1),e.addEventListener("webglcontextcreationerror",ct,!1),N===null){const G="webgl2";if(N=Ft(G,I),N===null)throw Ft(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ut,Mt,gt,zt,St,L,A,Y,j,st,rt,Tt,xt,wt,Kt,dt,Rt,kt,F,B,V,q,$,b;function O(){ut=new kp(N),ut.init(),q=new Sg(N,ut),Mt=new Np(N,ut,t,q),gt=new yg(N,ut),Mt.reverseDepthBuffer&&p&&gt.buffers.depth.setReversed(!0),zt=new Vp(N),St=new og,L=new Mg(N,ut,gt,St,Mt,q,zt),A=new Up(x),Y=new zp(x),j=new Zf(N),$=new Ip(N,j),st=new Hp(N,j,zt,$),rt=new Xp(N,st,j,zt),F=new Wp(N,Mt,L),dt=new Dp(St),Tt=new ag(x,A,Y,ut,Mt,$,dt),xt=new Ag(x,St),wt=new lg,Kt=new mg(ut),kt=new Pp(x,A,Y,gt,rt,d,c),Rt=new xg(x,rt,Mt),b=new Rg(N,zt,Mt,gt),B=new Lp(N,ut,zt),V=new Gp(N,ut,zt),zt.programs=Tt.programs,x.capabilities=Mt,x.extensions=ut,x.properties=St,x.renderLists=wt,x.shadowMap=Rt,x.state=gt,x.info=zt}O();const U=new Eg(x,N);this.xr=U,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const I=ut.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=ut.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(I){I!==void 0&&(K=I,this.setSize(et,tt,!1))},this.getSize=function(I){return I.set(et,tt)},this.setSize=function(I,G,Q=!0){if(U.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}et=I,tt=G,e.width=Math.floor(I*K),e.height=Math.floor(G*K),Q===!0&&(e.style.width=I+"px",e.style.height=G+"px"),this.setViewport(0,0,I,G)},this.getDrawingBufferSize=function(I){return I.set(et*K,tt*K).floor()},this.setDrawingBufferSize=function(I,G,Q){et=I,tt=G,K=Q,e.width=Math.floor(I*Q),e.height=Math.floor(G*Q),this.setViewport(0,0,I,G)},this.getCurrentViewport=function(I){return I.copy(D)},this.getViewport=function(I){return I.copy(Ct)},this.setViewport=function(I,G,Q,nt){I.isVector4?Ct.set(I.x,I.y,I.z,I.w):Ct.set(I,G,Q,nt),gt.viewport(D.copy(Ct).multiplyScalar(K).round())},this.getScissor=function(I){return I.copy(Xt)},this.setScissor=function(I,G,Q,nt){I.isVector4?Xt.set(I.x,I.y,I.z,I.w):Xt.set(I,G,Q,nt),gt.scissor(H.copy(Xt).multiplyScalar(K).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(I){gt.setScissorTest(ee=I)},this.setOpaqueSort=function(I){_t=I},this.setTransparentSort=function(I){yt=I},this.getClearColor=function(I){return I.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(I=!0,G=!0,Q=!0){let nt=0;if(I){let X=!1;if(C!==null){const pt=C.texture.format;X=pt===Po||pt===Ro||pt===Ao}if(X){const pt=C.texture.type,Et=pt===kn||pt===vi||pt===Ts||pt===Qi||pt===To||pt===Eo,It=kt.getClearColor(),Dt=kt.getClearAlpha(),Yt=It.r,Zt=It.g,Ht=It.b;Et?(g[0]=Yt,g[1]=Zt,g[2]=Ht,g[3]=Dt,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=Yt,_[1]=Zt,_[2]=Ht,_[3]=Dt,N.clearBufferiv(N.COLOR,0,_))}else nt|=N.COLOR_BUFFER_BIT}G&&(nt|=N.DEPTH_BUFFER_BIT),Q&&(nt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",k,!1),e.removeEventListener("webglcontextrestored",at,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),kt.dispose(),wt.dispose(),Kt.dispose(),St.dispose(),A.dispose(),Y.dispose(),rt.dispose(),$.dispose(),b.dispose(),Tt.dispose(),U.dispose(),U.removeEventListener("sessionstart",mn),U.removeEventListener("sessionend",rs),ii.stop()};function k(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function at(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const I=zt.autoReset,G=Rt.enabled,Q=Rt.autoUpdate,nt=Rt.needsUpdate,X=Rt.type;O(),zt.autoReset=I,Rt.enabled=G,Rt.autoUpdate=Q,Rt.needsUpdate=nt,Rt.type=X}function ct(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function vt(I){const G=I.target;G.removeEventListener("dispose",vt),Vt(G)}function Vt(I){Wt(I),St.remove(I)}function Wt(I){const G=St.get(I).programs;G!==void 0&&(G.forEach(function(Q){Tt.releaseProgram(Q)}),I.isShaderMaterial&&Tt.releaseShaderCache(I))}this.renderBufferDirect=function(I,G,Q,nt,X,pt){G===null&&(G=ae);const Et=X.isMesh&&X.matrixWorld.determinant()<0,It=dh(I,G,Q,nt,X);gt.setMaterial(nt,Et);let Dt=Q.index,Yt=1;if(nt.wireframe===!0){if(Dt=st.getWireframeAttribute(Q),Dt===void 0)return;Yt=2}const Zt=Q.drawRange,Ht=Q.attributes.position;let ue=Zt.start*Yt,me=(Zt.start+Zt.count)*Yt;pt!==null&&(ue=Math.max(ue,pt.start*Yt),me=Math.min(me,(pt.start+pt.count)*Yt)),Dt!==null?(ue=Math.max(ue,0),me=Math.min(me,Dt.count)):Ht!=null&&(ue=Math.max(ue,0),me=Math.min(me,Ht.count));const Ie=me-ue;if(Ie<0||Ie===1/0)return;$.setup(X,nt,It,Q,Dt);let Ce,de=B;if(Dt!==null&&(Ce=j.get(Dt),de=V,de.setIndex(Ce)),X.isMesh)nt.wireframe===!0?(gt.setLineWidth(nt.wireframeLinewidth*lt()),de.setMode(N.LINES)):de.setMode(N.TRIANGLES);else if(X.isLine){let Gt=nt.linewidth;Gt===void 0&&(Gt=1),gt.setLineWidth(Gt*lt()),X.isLineSegments?de.setMode(N.LINES):X.isLineLoop?de.setMode(N.LINE_LOOP):de.setMode(N.LINE_STRIP)}else X.isPoints?de.setMode(N.POINTS):X.isSprite&&de.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ui("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))de.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Gt=X._multiDrawStarts,ke=X._multiDrawCounts,ge=X._multiDrawCount,gn=Dt?j.get(Dt).bytesPerElement:1,bi=St.get(nt).currentProgram.getUniforms();for(let en=0;en<ge;en++)bi.setValue(N,"_gl_DrawID",en),de.render(Gt[en]/gn,ke[en])}else if(X.isInstancedMesh)de.renderInstances(ue,Ie,X.count);else if(Q.isInstancedBufferGeometry){const Gt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ke=Math.min(Q.instanceCount,Gt);de.renderInstances(ue,Ie,ke)}else de.render(ue,Ie)};function Bt(I,G,Q){I.transparent===!0&&I.side===oe&&I.forceSinglePass===!1?(I.side=Ye,I.needsUpdate=!0,Os(I,G,Q),I.side=zn,I.needsUpdate=!0,Os(I,G,Q),I.side=oe):Os(I,G,Q)}this.compile=function(I,G,Q=null){Q===null&&(Q=I),m=Kt.get(Q),m.init(G),v.push(m),Q.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),I!==Q&&I.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();const nt=new Set;return I.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const pt=X.material;if(pt)if(Array.isArray(pt))for(let Et=0;Et<pt.length;Et++){const It=pt[Et];Bt(It,Q,X),nt.add(It)}else Bt(pt,Q,X),nt.add(pt)}),m=v.pop(),nt},this.compileAsync=function(I,G,Q=null){const nt=this.compile(I,G,Q);return new Promise(X=>{function pt(){if(nt.forEach(function(Et){St.get(Et).currentProgram.isReady()&&nt.delete(Et)}),nt.size===0){X(I);return}setTimeout(pt,10)}ut.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Se=null;function we(I){Se&&Se(I)}function mn(){ii.stop()}function rs(){ii.start()}const ii=new ih;ii.setAnimationLoop(we),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(I){Se=I,U.setAnimationLoop(I),I===null?ii.stop():ii.start()},U.addEventListener("sessionstart",mn),U.addEventListener("sessionend",rs),this.render=function(I,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(U.cameraAutoUpdate===!0&&U.updateCamera(G),G=U.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,G,C),m=Kt.get(I,v.length),m.init(G),v.push(m),Ut.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),W.setFromProjectionMatrix(Ut),ht=this.localClippingEnabled,it=dt.init(this.clippingPlanes,ht),f=wt.get(I,y.length),f.init(),y.push(f),U.enabled===!0&&U.isPresenting===!0){const pt=x.xr.getDepthSensingMesh();pt!==null&&Hr(pt,G,-1/0,x.sortObjects)}Hr(I,G,0,x.sortObjects),f.finish(),x.sortObjects===!0&&f.sort(_t,yt),ft=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1,ft&&kt.addToRenderList(f,I),this.info.render.frame++,it===!0&&dt.beginShadows();const Q=m.state.shadowsArray;Rt.render(Q,I,G),it===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const nt=f.opaque,X=f.transmissive;if(m.setupLights(),G.isArrayCamera){const pt=G.cameras;if(X.length>0)for(let Et=0,It=pt.length;Et<It;Et++){const Dt=pt[Et];Wo(nt,X,I,Dt)}ft&&kt.render(I);for(let Et=0,It=pt.length;Et<It;Et++){const Dt=pt[Et];Vo(f,I,Dt,Dt.viewport)}}else X.length>0&&Wo(nt,X,I,G),ft&&kt.render(I),Vo(f,I,G);C!==null&&T===0&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(x,I,G),$.resetDefaultState(),E=-1,w=null,v.pop(),v.length>0?(m=v[v.length-1],it===!0&&dt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?f=y[y.length-1]:f=null};function Hr(I,G,Q,nt){if(I.visible===!1)return;if(I.layers.test(G.layers)){if(I.isGroup)Q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(G);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||W.intersectsSprite(I)){nt&&Pt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ut);const Et=rt.update(I),It=I.material;It.visible&&f.push(I,Et,It,Q,Pt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||W.intersectsObject(I))){const Et=rt.update(I),It=I.material;if(nt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Pt.copy(I.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Pt.copy(Et.boundingSphere.center)),Pt.applyMatrix4(I.matrixWorld).applyMatrix4(Ut)),Array.isArray(It)){const Dt=Et.groups;for(let Yt=0,Zt=Dt.length;Yt<Zt;Yt++){const Ht=Dt[Yt],ue=It[Ht.materialIndex];ue&&ue.visible&&f.push(I,Et,ue,Q,Pt.z,Ht)}}else It.visible&&f.push(I,Et,It,Q,Pt.z,null)}}const pt=I.children;for(let Et=0,It=pt.length;Et<It;Et++)Hr(pt[Et],G,Q,nt)}function Vo(I,G,Q,nt){const X=I.opaque,pt=I.transmissive,Et=I.transparent;m.setupLightsView(Q),it===!0&&dt.setGlobalState(x.clippingPlanes,Q),nt&&gt.viewport(D.copy(nt)),X.length>0&&Fs(X,G,Q),pt.length>0&&Fs(pt,G,Q),Et.length>0&&Fs(Et,G,Q),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Wo(I,G,Q,nt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[nt.id]===void 0&&(m.state.transmissionRenderTarget[nt.id]=new yi(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Ls:kn,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));const pt=m.state.transmissionRenderTarget[nt.id],Et=nt.viewport||D;pt.setSize(Et.z*x.transmissionResolutionScale,Et.w*x.transmissionResolutionScale);const It=x.getRenderTarget();x.setRenderTarget(pt),x.getClearColor(J),ot=x.getClearAlpha(),ot<1&&x.setClearColor(16777215,.5),x.clear(),ft&&kt.render(Q);const Dt=x.toneMapping;x.toneMapping=Qn;const Yt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),m.setupLightsView(nt),it===!0&&dt.setGlobalState(x.clippingPlanes,nt),Fs(I,Q,nt),L.updateMultisampleRenderTarget(pt),L.updateRenderTargetMipmap(pt),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ht=0,ue=G.length;Ht<ue;Ht++){const me=G[Ht],Ie=me.object,Ce=me.geometry,de=me.material,Gt=me.group;if(de.side===oe&&Ie.layers.test(nt.layers)){const ke=de.side;de.side=Ye,de.needsUpdate=!0,Xo(Ie,Q,nt,Ce,de,Gt),de.side=ke,de.needsUpdate=!0,Zt=!0}}Zt===!0&&(L.updateMultisampleRenderTarget(pt),L.updateRenderTargetMipmap(pt))}x.setRenderTarget(It),x.setClearColor(J,ot),Yt!==void 0&&(nt.viewport=Yt),x.toneMapping=Dt}function Fs(I,G,Q){const nt=G.isScene===!0?G.overrideMaterial:null;for(let X=0,pt=I.length;X<pt;X++){const Et=I[X],It=Et.object,Dt=Et.geometry,Yt=nt===null?Et.material:nt,Zt=Et.group;It.layers.test(Q.layers)&&Xo(It,G,Q,Dt,Yt,Zt)}}function Xo(I,G,Q,nt,X,pt){I.onBeforeRender(x,G,Q,nt,X,pt),I.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),X.onBeforeRender(x,G,Q,nt,I,pt),X.transparent===!0&&X.side===oe&&X.forceSinglePass===!1?(X.side=Ye,X.needsUpdate=!0,x.renderBufferDirect(Q,G,nt,X,I,pt),X.side=zn,X.needsUpdate=!0,x.renderBufferDirect(Q,G,nt,X,I,pt),X.side=oe):x.renderBufferDirect(Q,G,nt,X,I,pt),I.onAfterRender(x,G,Q,nt,X,pt)}function Os(I,G,Q){G.isScene!==!0&&(G=ae);const nt=St.get(I),X=m.state.lights,pt=m.state.shadowsArray,Et=X.state.version,It=Tt.getParameters(I,X.state,pt,G,Q),Dt=Tt.getProgramCacheKey(It);let Yt=nt.programs;nt.environment=I.isMeshStandardMaterial?G.environment:null,nt.fog=G.fog,nt.envMap=(I.isMeshStandardMaterial?Y:A).get(I.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&I.envMap===null?G.environmentRotation:I.envMapRotation,Yt===void 0&&(I.addEventListener("dispose",vt),Yt=new Map,nt.programs=Yt);let Zt=Yt.get(Dt);if(Zt!==void 0){if(nt.currentProgram===Zt&&nt.lightsStateVersion===Et)return Yo(I,It),Zt}else It.uniforms=Tt.getUniforms(I),I.onBeforeCompile(It,x),Zt=Tt.acquireProgram(It,Dt),Yt.set(Dt,Zt),nt.uniforms=It.uniforms;const Ht=nt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ht.clippingPlanes=dt.uniform),Yo(I,It),nt.needsLights=mh(I),nt.lightsStateVersion=Et,nt.needsLights&&(Ht.ambientLightColor.value=X.state.ambient,Ht.lightProbe.value=X.state.probe,Ht.directionalLights.value=X.state.directional,Ht.directionalLightShadows.value=X.state.directionalShadow,Ht.spotLights.value=X.state.spot,Ht.spotLightShadows.value=X.state.spotShadow,Ht.rectAreaLights.value=X.state.rectArea,Ht.ltc_1.value=X.state.rectAreaLTC1,Ht.ltc_2.value=X.state.rectAreaLTC2,Ht.pointLights.value=X.state.point,Ht.pointLightShadows.value=X.state.pointShadow,Ht.hemisphereLights.value=X.state.hemi,Ht.directionalShadowMap.value=X.state.directionalShadowMap,Ht.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ht.spotShadowMap.value=X.state.spotShadowMap,Ht.spotLightMatrix.value=X.state.spotLightMatrix,Ht.spotLightMap.value=X.state.spotLightMap,Ht.pointShadowMap.value=X.state.pointShadowMap,Ht.pointShadowMatrix.value=X.state.pointShadowMatrix),nt.currentProgram=Zt,nt.uniformsList=null,Zt}function qo(I){if(I.uniformsList===null){const G=I.currentProgram.getUniforms();I.uniformsList=Er.seqWithValue(G.seq,I.uniforms)}return I.uniformsList}function Yo(I,G){const Q=St.get(I);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function dh(I,G,Q,nt,X){G.isScene!==!0&&(G=ae),L.resetTextureUnits();const pt=G.fog,Et=nt.isMeshStandardMaterial?G.environment:null,It=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:es,Dt=(nt.isMeshStandardMaterial?Y:A).get(nt.envMap||Et),Yt=nt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Zt=!!Q.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ht=!!Q.morphAttributes.position,ue=!!Q.morphAttributes.normal,me=!!Q.morphAttributes.color;let Ie=Qn;nt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ie=x.toneMapping);const Ce=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,de=Ce!==void 0?Ce.length:0,Gt=St.get(nt),ke=m.state.lights;if(it===!0&&(ht===!0||I!==w)){const Ke=I===w&&nt.id===E;dt.setState(nt,I,Ke)}let ge=!1;nt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==ke.state.version||Gt.outputColorSpace!==It||X.isBatchedMesh&&Gt.batching===!1||!X.isBatchedMesh&&Gt.batching===!0||X.isBatchedMesh&&Gt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Gt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Gt.instancing===!1||!X.isInstancedMesh&&Gt.instancing===!0||X.isSkinnedMesh&&Gt.skinning===!1||!X.isSkinnedMesh&&Gt.skinning===!0||X.isInstancedMesh&&Gt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Gt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Gt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Gt.instancingMorph===!1&&X.morphTexture!==null||Gt.envMap!==Dt||nt.fog===!0&&Gt.fog!==pt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==dt.numPlanes||Gt.numIntersection!==dt.numIntersection)||Gt.vertexAlphas!==Yt||Gt.vertexTangents!==Zt||Gt.morphTargets!==Ht||Gt.morphNormals!==ue||Gt.morphColors!==me||Gt.toneMapping!==Ie||Gt.morphTargetsCount!==de)&&(ge=!0):(ge=!0,Gt.__version=nt.version);let gn=Gt.currentProgram;ge===!0&&(gn=Os(nt,G,X));let bi=!1,en=!1,as=!1;const Te=gn.getUniforms(),cn=Gt.uniforms;if(gt.useProgram(gn.program)&&(bi=!0,en=!0,as=!0),nt.id!==E&&(E=nt.id,en=!0),bi||w!==I){gt.buffers.depth.getReversed()?(mt.copy(I.projectionMatrix),Tu(mt),Eu(mt),Te.setValue(N,"projectionMatrix",mt)):Te.setValue(N,"projectionMatrix",I.projectionMatrix),Te.setValue(N,"viewMatrix",I.matrixWorldInverse);const Je=Te.map.cameraPosition;Je!==void 0&&Je.setValue(N,ne.setFromMatrixPosition(I.matrixWorld)),Mt.logarithmicDepthBuffer&&Te.setValue(N,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Te.setValue(N,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,en=!0,as=!0)}if(X.isSkinnedMesh){Te.setOptional(N,X,"bindMatrix"),Te.setOptional(N,X,"bindMatrixInverse");const Ke=X.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Te.setValue(N,"boneTexture",Ke.boneTexture,L))}X.isBatchedMesh&&(Te.setOptional(N,X,"batchingTexture"),Te.setValue(N,"batchingTexture",X._matricesTexture,L),Te.setOptional(N,X,"batchingIdTexture"),Te.setValue(N,"batchingIdTexture",X._indirectTexture,L),Te.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&Te.setValue(N,"batchingColorTexture",X._colorsTexture,L));const ln=Q.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&F.update(X,Q,gn),(en||Gt.receiveShadow!==X.receiveShadow)&&(Gt.receiveShadow=X.receiveShadow,Te.setValue(N,"receiveShadow",X.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(cn.envMap.value=Dt,cn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&G.environment!==null&&(cn.envMapIntensity.value=G.environmentIntensity),en&&(Te.setValue(N,"toneMappingExposure",x.toneMappingExposure),Gt.needsLights&&ph(cn,as),pt&&nt.fog===!0&&xt.refreshFogUniforms(cn,pt),xt.refreshMaterialUniforms(cn,nt,K,tt,m.state.transmissionRenderTarget[I.id]),Er.upload(N,qo(Gt),cn,L)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Er.upload(N,qo(Gt),cn,L),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Te.setValue(N,"center",X.center),Te.setValue(N,"modelViewMatrix",X.modelViewMatrix),Te.setValue(N,"normalMatrix",X.normalMatrix),Te.setValue(N,"modelMatrix",X.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const Ke=nt.uniformsGroups;for(let Je=0,Gr=Ke.length;Je<Gr;Je++){const si=Ke[Je];b.update(si,gn),b.bind(si,gn)}}return gn}function ph(I,G){I.ambientLightColor.needsUpdate=G,I.lightProbe.needsUpdate=G,I.directionalLights.needsUpdate=G,I.directionalLightShadows.needsUpdate=G,I.pointLights.needsUpdate=G,I.pointLightShadows.needsUpdate=G,I.spotLights.needsUpdate=G,I.spotLightShadows.needsUpdate=G,I.rectAreaLights.needsUpdate=G,I.hemisphereLights.needsUpdate=G}function mh(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,G,Q){St.get(I.texture).__webglTexture=G,St.get(I.depthTexture).__webglTexture=Q;const nt=St.get(I);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=Q===void 0,nt.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,G){const Q=St.get(I);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0};const gh=N.createFramebuffer();this.setRenderTarget=function(I,G=0,Q=0){C=I,M=G,T=Q;let nt=!0,X=null,pt=!1,Et=!1;if(I){const Dt=St.get(I);if(Dt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(N.FRAMEBUFFER,null),nt=!1;else if(Dt.__webglFramebuffer===void 0)L.setupRenderTarget(I);else if(Dt.__hasExternalTextures)L.rebindTextures(I,St.get(I.texture).__webglTexture,St.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Ht=I.depthTexture;if(Dt.__boundDepthTexture!==Ht){if(Ht!==null&&St.has(Ht)&&(I.width!==Ht.image.width||I.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(I)}}const Yt=I.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Et=!0);const Zt=St.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Zt[G])?X=Zt[G][Q]:X=Zt[G],pt=!0):I.samples>0&&L.useMultisampledRTT(I)===!1?X=St.get(I).__webglMultisampledFramebuffer:Array.isArray(Zt)?X=Zt[Q]:X=Zt,D.copy(I.viewport),H.copy(I.scissor),z=I.scissorTest}else D.copy(Ct).multiplyScalar(K).floor(),H.copy(Xt).multiplyScalar(K).floor(),z=ee;if(Q!==0&&(X=gh),gt.bindFramebuffer(N.FRAMEBUFFER,X)&&nt&&gt.drawBuffers(I,X),gt.viewport(D),gt.scissor(H),gt.setScissorTest(z),pt){const Dt=St.get(I.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Dt.__webglTexture,Q)}else if(Et){const Dt=St.get(I.texture),Yt=G;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Dt.__webglTexture,Q,Yt)}else if(I!==null&&Q!==0){const Dt=St.get(I.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Dt.__webglTexture,Q)}E=-1},this.readRenderTargetPixels=function(I,G,Q,nt,X,pt,Et){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=St.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Et!==void 0&&(It=It[Et]),It){gt.bindFramebuffer(N.FRAMEBUFFER,It);try{const Dt=I.texture,Yt=Dt.format,Zt=Dt.type;if(!Mt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=I.width-nt&&Q>=0&&Q<=I.height-X&&N.readPixels(G,Q,nt,X,q.convert(Yt),q.convert(Zt),pt)}finally{const Dt=C!==null?St.get(C).__webglFramebuffer:null;gt.bindFramebuffer(N.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(I,G,Q,nt,X,pt,Et){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=St.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Et!==void 0&&(It=It[Et]),It){const Dt=I.texture,Yt=Dt.format,Zt=Dt.type;if(!Mt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=I.width-nt&&Q>=0&&Q<=I.height-X){gt.bindFramebuffer(N.FRAMEBUFFER,It);const Ht=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ht),N.bufferData(N.PIXEL_PACK_BUFFER,pt.byteLength,N.STREAM_READ),N.readPixels(G,Q,nt,X,q.convert(Yt),q.convert(Zt),0);const ue=C!==null?St.get(C).__webglFramebuffer:null;gt.bindFramebuffer(N.FRAMEBUFFER,ue);const me=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await bu(N,me,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ht),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,pt),N.deleteBuffer(Ht),N.deleteSync(me),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,G=null,Q=0){I.isTexture!==!0&&(ui("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,I=arguments[1]);const nt=Math.pow(2,-Q),X=Math.floor(I.image.width*nt),pt=Math.floor(I.image.height*nt),Et=G!==null?G.x:0,It=G!==null?G.y:0;L.setTexture2D(I,0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,Et,It,X,pt),gt.unbindTexture()};const _h=N.createFramebuffer(),xh=N.createFramebuffer();this.copyTextureToTexture=function(I,G,Q=null,nt=null,X=0,pt=null){I.isTexture!==!0&&(ui("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,I=arguments[1],G=arguments[2],pt=arguments[3]||0,Q=null),pt===null&&(X!==0?(ui("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=X,X=0):pt=0);let Et,It,Dt,Yt,Zt,Ht,ue,me,Ie;const Ce=I.isCompressedTexture?I.mipmaps[pt]:I.image;if(Q!==null)Et=Q.max.x-Q.min.x,It=Q.max.y-Q.min.y,Dt=Q.isBox3?Q.max.z-Q.min.z:1,Yt=Q.min.x,Zt=Q.min.y,Ht=Q.isBox3?Q.min.z:0;else{const ln=Math.pow(2,-X);Et=Math.floor(Ce.width*ln),It=Math.floor(Ce.height*ln),I.isDataArrayTexture?Dt=Ce.depth:I.isData3DTexture?Dt=Math.floor(Ce.depth*ln):Dt=1,Yt=0,Zt=0,Ht=0}nt!==null?(ue=nt.x,me=nt.y,Ie=nt.z):(ue=0,me=0,Ie=0);const de=q.convert(G.format),Gt=q.convert(G.type);let ke;G.isData3DTexture?(L.setTexture3D(G,0),ke=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(L.setTexture2DArray(G,0),ke=N.TEXTURE_2D_ARRAY):(L.setTexture2D(G,0),ke=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);const ge=N.getParameter(N.UNPACK_ROW_LENGTH),gn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),bi=N.getParameter(N.UNPACK_SKIP_PIXELS),en=N.getParameter(N.UNPACK_SKIP_ROWS),as=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ce.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ce.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Yt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Zt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ht);const Te=I.isDataArrayTexture||I.isData3DTexture,cn=G.isDataArrayTexture||G.isData3DTexture;if(I.isDepthTexture){const ln=St.get(I),Ke=St.get(G),Je=St.get(ln.__renderTarget),Gr=St.get(Ke.__renderTarget);gt.bindFramebuffer(N.READ_FRAMEBUFFER,Je.__webglFramebuffer),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Gr.__webglFramebuffer);for(let si=0;si<Dt;si++)Te&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.get(I).__webglTexture,X,Ht+si),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.get(G).__webglTexture,pt,Ie+si)),N.blitFramebuffer(Yt,Zt,Et,It,ue,me,Et,It,N.DEPTH_BUFFER_BIT,N.NEAREST);gt.bindFramebuffer(N.READ_FRAMEBUFFER,null),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||I.isRenderTargetTexture||St.has(I)){const ln=St.get(I),Ke=St.get(G);gt.bindFramebuffer(N.READ_FRAMEBUFFER,_h),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,xh);for(let Je=0;Je<Dt;Je++)Te?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ln.__webglTexture,X,Ht+Je):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ln.__webglTexture,X),cn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ke.__webglTexture,pt,Ie+Je):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ke.__webglTexture,pt),X!==0?N.blitFramebuffer(Yt,Zt,Et,It,ue,me,Et,It,N.COLOR_BUFFER_BIT,N.NEAREST):cn?N.copyTexSubImage3D(ke,pt,ue,me,Ie+Je,Yt,Zt,Et,It):N.copyTexSubImage2D(ke,pt,ue,me,Yt,Zt,Et,It);gt.bindFramebuffer(N.READ_FRAMEBUFFER,null),gt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else cn?I.isDataTexture||I.isData3DTexture?N.texSubImage3D(ke,pt,ue,me,Ie,Et,It,Dt,de,Gt,Ce.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(ke,pt,ue,me,Ie,Et,It,Dt,de,Ce.data):N.texSubImage3D(ke,pt,ue,me,Ie,Et,It,Dt,de,Gt,Ce):I.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pt,ue,me,Et,It,de,Gt,Ce.data):I.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pt,ue,me,Ce.width,Ce.height,de,Ce.data):N.texSubImage2D(N.TEXTURE_2D,pt,ue,me,Et,It,de,Gt,Ce);N.pixelStorei(N.UNPACK_ROW_LENGTH,ge),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,gn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,bi),N.pixelStorei(N.UNPACK_SKIP_ROWS,en),N.pixelStorei(N.UNPACK_SKIP_IMAGES,as),pt===0&&G.generateMipmaps&&N.generateMipmap(ke),gt.unbindTexture()},this.copyTextureToTexture3D=function(I,G,Q=null,nt=null,X=0){return I.isTexture!==!0&&(ui("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,nt=arguments[1]||null,I=arguments[2],G=arguments[3],X=arguments[4]||0),ui('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,G,Q,nt,X)},this.initRenderTarget=function(I){St.get(I).__webglFramebuffer===void 0&&L.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?L.setTextureCube(I,0):I.isData3DTexture?L.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?L.setTexture2DArray(I,0):L.setTexture2D(I,0),gt.unbindTexture()},this.resetState=function(){M=0,T=0,C=null,gt.reset(),$.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}function ch(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new be;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let p=0;p<s.length;++p){const d=s[p].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[p].attributes.position.count}c.setIndex(u)}for(const h in r){const u=ul(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<u;++p){const d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][p]);const g=ul(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function ul(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Qe(a,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let p=0,d=h.count;p<d;p++)for(let g=0;g<e;g++){const _=h.getComponent(p,g);o.setComponent(p+u,g,_)}}else a.set(h.array,c);c+=h.count*e}return i!==void 0&&(o.gpuType=i),o}const wi=(navigator.maxTouchPoints||0)>0||window.innerWidth<=860;function f1(s,t=wi){const{innerWidth:e,innerHeight:n,devicePixelRatio:i}=window;return Math.min(i||1,s==="low"?1:s==="medium"?1.35:1.75,Math.sqrt((t?65e4:s==="high"?26e5:15e5)/Math.max(1,e*n)))}function Pe(s,t,e=256){const n=document.createElement("canvas"),i=wi?Math.min(1,e/Math.max(s,t)):1;n.width=Math.round(s*i),n.height=Math.round(t*i);const r=n.getContext("2d");return r.scale(n.width/s,n.height/t),{canvas:n,ctx:r}}function $n(s,t=[]){const e=new Set(t),n=new Map;s.updateWorldMatrix(!0,!0);const i=s.matrixWorld.clone().invert();function r(a){var c;if(e.has(a)||!a.visible||a.isInstancedMesh)return;const o=a.material;if(a.isMesh&&!Array.isArray(o)&&!o.transparent&&!o.isShaderMaterial&&a.matrixWorld.determinant()>0&&a.geometry.attributes.normal){const u=(!o.map&&!o.bumpMap&&!o.vertexColors&&!o.alphaTest&&(o.isMeshBasicMaterial&&!Object.hasOwn(o,"onBeforeCompile")&&a.name!=="anime_outline"||o.isMeshStandardMaterial&&!o.isMeshPhysicalMaterial)?[o.type,o.color.getHex(),o.metalness,o.roughness,o.side,(c=o.emissive)==null?void 0:c.getHex(),o.emissiveIntensity,o.flatShading].join(":"):o.id)+"/"+Object.keys(a.geometry.attributes).sort().join();n.has(u)||n.set(u,[]),n.get(u).push(a)}for(const l of a.children)r(l)}r(s);for(const a of n.values()){if(a.length<2)continue;const o=a.map(h=>{const u=h.geometry.clone().applyMatrix4(new he().multiplyMatrices(i,h.matrixWorld));return u.index||u.setIndex(Array.from({length:u.attributes.position.count},(p,d)=>d)),u}),c=ch(o);if(!c)continue;const l=new P(c,a[0].material);l.castShadow=a.some(h=>h.castShadow),l.receiveShadow=a.some(h=>h.receiveShadow),s.add(l);for(const h of a){for(;h.children.length;)s.attach(h.children[0]);h.removeFromParent()}}return s}function d1(s,t=new Set){var n;const e=new Set;s.traverse(i=>{i.isInstancedMesh&&e.add(i),i.geometry&&!i.isSprite&&e.add(i.geometry);for(const r of[].concat(i.material||[]))if(!t.has(r)){e.add(r);for(const a of Object.values(r))a!=null&&a.isTexture&&e.add(a)}}),s.removeFromParent();for(const i of e)!t.has(i)&&!((n=i.userData)!=null&&n.shared)&&i.dispose()}function p1(s,t,e,n){const i=new Map,r=new he,a=new Nt;for(let o=0;o<s.count;o++){s.getMatrixAt(o,r);const c=Math.floor(r.elements[12]/t),l=Math.floor(r.elements[14]/t),h=c+","+l;i.has(h)||i.set(h,{x:c,z:l,ids:[]}),i.get(h).ids.push(o)}for(const{x:o,z:c,ids:l}of i.values()){const h=new Uo(s.geometry,s.material,l.length);h.castShadow=s.castShadow,h.receiveShadow=s.receiveShadow,l.forEach((u,p)=>{s.getMatrixAt(u,r),h.setMatrixAt(p,r),s.instanceColor&&(s.getColorAt(u,a),h.setColorAt(p,a))}),s.parent.add(h),n.push({group:h,x:(o+.5)*t,z:(c+.5)*t,radius:t*.71,maxDistance:e})}s.removeFromParent()}function m1(s,t){s.updateWorldMatrix(!0,!0);const e=new ni;s.traverse(n=>{!n.isMesh||n.isInstancedMesh||n.children.length||!n.visible||(n.geometry.boundingSphere||n.geometry.computeBoundingSphere(),e.copy(n.geometry.boundingSphere).applyMatrix4(n.matrixWorld),!(e.radius>12)&&t.push({group:n,x:e.center.x,z:e.center.z,radius:e.radius,maxDistance:Math.max(30,e.radius*(wi?13:23))}))})}const g1={kim:{id:"kim",name:"Hệ Kim",englishName:"Metal",title:"Kiếm Sĩ Vương Quốc Đá",defaultName:"Lâm Thạch",altDefaultName:"Bạch Kim Anh",primaryGender:"Nam",altGender:"Nữ",color:"#f5c542",colorHex:16106818,secondaryColor:"#fff1b8",accentDark:"#23201b",hairColor:"#e4e8f0",eyeColor:"#f0b429",skinTone:"#fce1cc",stoneColorName:"Vàng Kim",stoneName:"Kim Thạch Bảo Ngọc (Aurelia Stone)",stoneIndex:0,altLineupIndex:0,weaponType:"Kiếm Đá Sắc Bén",weaponClass:"sword",weaponSummary:"Thanh kiếm sắc bén mang sức mạnh của đá cổ và kim loại vàng, chém nát giáp Hắc Ám.",weapons:[{tier:1,name:"Bazan Sơn Kiếm",rarity:"Khởi đầu",desc:"Thanh kiếm rèn từ đá bazan vùng núi Vương Quốc Đá."},{tier:2,name:"Hoàng Kim Thạch Đao",rarity:"Tinh luyện",desc:"Lưỡi cong tinh gọn khảm mảnh tinh thể vàng sắc bén."},{tier:3,name:"Cự Thạch Đại Kiếm",rarity:"Sử thi",desc:"Đại kiếm hắc diện thạch viền vàng nặng ký và kiên cố."},{tier:4,name:"Đỉnh Đá Mẹ Phá Không Kiếm",rarity:"Truyền thuyết",desc:"Lưỡi đá phân mảnh liên kết bằng mạch kim quang lơ lửng."},{tier:5,name:"Kim Thạch Vương Thần Kiếm",rarity:"Thần Khí",desc:"Thần kiếm khảm trực tiếp Đá Hệ Kim Vàng, triệu hồi mưa đá kim."}],kingdom:{name:"Vương Quốc Đá — Stonework Kingdom",shortName:"Vương Quốc Đá",enName:"Stonework Kingdom",direction:"Phương Bắc",landmark:"Đỉnh Đá Mẹ (Motherstone Peak)",desc:"Stonework Kingdom tọa lạc giữa dãy núi đá hiểm trở, nơi cư dân mang năng lực điều khiển đá kiến tạo nên những pháo đài kỳ vĩ xung quanh Đỉnh Đá Mẹ bí ẩn."},fashionStyle:"Giáp phiến đá chạm khắc hình học, viền kim loại vàng bóng, áo cổ đứng đen-trắng sắc gọn.",primaryArt:"./assets/characters/01_he_kim_nam_kiem_si.jpg",turnaroundArt:"./assets/turnarounds/01_kim_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_01_kim.png",weaponSheet:"./assets/weapons/01_bo_5_kiem_he_kim.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/01_kiem_kim_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_01_kim.png",skillsSheetArt:"./assets/skills/skills_01_kim.png",stoneLore:"Viên đá Hệ Kim màu vàng kết tinh từ tinh hoa Đỉnh Đá Mẹ (Motherstone Peak), sở hữu các giác cắt sắc như lưỡi kiếm và khả năng ngưng tụ giáp đá vàng tức thì.",stats:{attack:92,defense:80,support:60,agility:84},skills:[{key:"1",type:"crossSlash",name:"Hoàng Kim Thập Tự Trảm",cooldown:.65,desc:"Vung Kiếm Đá chém 2 đường sáng chữ X vàng – hắc diện thạch xé gió lao tới."},{key:"2",type:"blinkDash",name:"Thuấn Bộ Kiếm Ảnh",cooldown:2.8,desc:"Lướt biến ảnh 10m về phía trước, để lại 3 tàn ảnh kiếm quang vàng chém cắt dọc đường."},{key:"3",type:"flyingSwords",name:"Thạch Kiếm Luân Hồi",cooldown:4.6,desc:"Triệu hồi 6 phi kiếm đá-vàng xếp cánh quạt sau lưng rồi phóng liên thanh xuyên phá phía trước."},{key:"Q",type:"colossalCleave",name:"Cự Thạch Trảm Thiên",cooldown:6.8,desc:"Ngưng tụ Cự Kiếm Đá 8m bổ thẳng từ trên cao xuống xé toạc khe kim quang dài 12m."},{key:"R",type:"motherstoneJudgment",name:"Đỉnh Đá Mẹ Phán Quyết",cooldown:11.5,desc:"Mở thiên ấn vàng giáng Thần Kiếm Đỉnh Đá Mẹ khổng lồ 16m kèm 12 trụ tinh thể bùng nổ."}]},moc:{id:"moc",name:"Hệ Mộc",englishName:"Wood / Nature",title:"Pháp Sư Vương Quốc Thiên Nhiên",defaultName:"Diệp Linh",altDefaultName:"Mộc Thanh Phong",primaryGender:"Nữ",altGender:"Nam",color:"#2ecc71",colorHex:3066993,secondaryColor:"#b9ffd6",accentDark:"#10261a",hairColor:"#9c6e44",eyeColor:"#22c55e",skinTone:"#fde5d2",stoneColorName:"Xanh Lá Ngọc",stoneName:"Lục Bảo Sinh Mệnh Thạch (Sylvan Gem)",stoneIndex:1,altLineupIndex:1,weaponType:"Trượng Phép Thiên Nhiên",weaponClass:"staff",weaponSummary:"Trượng phép thuật mang sức mạnh thiên nhiên chữa lành, thanh tẩy Hắc Ám và hỗ trợ đồng đội.",weapons:[{tier:1,name:"Chồi Non Khởi Nguyên Trượng",rarity:"Khởi đầu",desc:"Thân gỗ non quấn dây leo mang mầm sáng đầu tiên."},{tier:2,name:"Bạch Liên Thảo Nguyên Trượng",rarity:"Tinh luyện",desc:"Đỉnh hoa sen pha lê tỏa hào quang hồi phục nhẹ nhàng."},{tier:3,name:"Lồng Đèn Tinh Linh Rừng Sâu",rarity:"Sử thi",desc:"Cành cổ thụ treo đèn đom đóm soi sáng màn đêm."},{tier:4,name:"Cổ Rễ Ngọc Lục Bảo Trượng",rarity:"Truyền thuyết",desc:"Rễ cổ thụ ôm cầu năng lượng xanh cùng cánh lá xoay quanh."},{tier:5,name:"Thế Giới Thụ Thánh Trượng",rarity:"Thần Khí",desc:"Chế tác từ nhánh Cây Thế Giới, khảm Đá Hệ Mộc xanh lá thanh tẩy Hắc Ám."}],kingdom:{name:"Vương Quốc Thiên Nhiên — Naturalia Kingdom",shortName:"Vương Quốc Thiên Nhiên",enName:"Naturalia Kingdom",direction:"Phương Đông",landmark:"Cây Siêu Đại Thụ — The World Tree",desc:"Naturalia Kingdom trải dài qua thảo nguyên, đồng bằng và rừng rậm nguyên sinh dưới tán Cây Thế Giới (World Tree) vĩ đại — nơi con người hòa hợp tuyệt đối với thiên nhiên."},fashionStyle:"Lụa xếp tầng dáng lá và cánh hoa màu lục bảo – trắng kem, dây leo sống thêu chỉ vàng thanh thoát.",primaryArt:"./assets/characters/02_he_moc_nu_phap_su.jpg",turnaroundArt:"./assets/turnarounds/02_moc_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_02_moc.png",weaponSheet:"./assets/weapons/02_bo_5_truong_he_moc.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/02_truong_moc_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_02_moc.png",skillsSheetArt:"./assets/skills/skills_02_moc.png",stoneLore:"Viên đá Hệ Mộc màu xanh lá trong suốt như ngọc lục bảo, nuôi dưỡng dòng chảy sự sống bất tận từ Cây Thế Giới và xua tan ô uế của Ác Mộng.",stats:{attack:72,defense:74,support:98,agility:80},skills:[{key:"1",type:"bloomSeed",name:"Hạt Giống Nở Rộ",cooldown:.75,desc:"Phóng hạt sáng vòng cung chạm đất nở bung khóm hoa gai lục bảo tỏa phấn chữa lành."},{key:"2",type:"thornWall",name:"Tường Gai Trường Sinh",cooldown:3.4,desc:"Dựng hàng rào dây leo sống & hoa gai 3D rộng 8m uốn lượn chặn ngang trước mặt."},{key:"3",type:"healingSanctuary",name:"Suối Nguồn Thanh Tẩy",cooldown:5.5,desc:"Tạo Vòm Thánh Đường Hoa Sen cùng suối phấn hoa vàng-lục hồi phục và thanh tẩy Hắc Ám."},{key:"Q",type:"ancientRoots",name:"Cánh Đồng Rễ Cổ Thụ",cooldown:7,desc:"Phóng 6 nhánh rễ đại thụ 3D bò lan 14m, trồi tua dây leo xoắn trói chặt kẻ địch."},{key:"R",type:"worldTreeGenesis",name:"Cây Thế Giới Khởi Nguyên",cooldown:12,desc:"Dựng Cây Thế Giới cao 15m bộ rễ tỏa sáng rộng 14m rải mưa lá lục bảo và 18 linh điệp."}]},thuy:{id:"thuy",name:"Hệ Thủy",englishName:"Water / Ocean",title:"Chiến Binh Vương Quốc Đại Dương",defaultName:"Hải Lam",altDefaultName:"Thủy Minh Triều",primaryGender:"Nữ",altGender:"Nam",color:"#2998ff",colorHex:2726143,secondaryColor:"#b5e8ff",accentDark:"#0d1e33",hairColor:"#5ec8e8",eyeColor:"#1d8ff2",skinTone:"#fce4d6",stoneColorName:"Xanh Dương Sapphire",stoneName:"Thương Hải Huyền Châu (Abyssal Pearl)",stoneIndex:2,altLineupIndex:2,weaponType:"Đinh Ba Đại Dương",weaponClass:"trident",weaponSummary:"Đinh ba mang sức mạnh của nước thao túng đại dương, sông ngòi và tạo sóng thủy triều.",weapons:[{tier:1,name:"San Hô Ngọc Trai Kích",rarity:"Khởi đầu",desc:"Đinh ba thanh mảnh bọc san hô hồng và hạt ngọc biển."},{tier:2,name:"Lãng Triều Thanh Long Đinh Ba",rarity:"Tinh luyện",desc:"Lưỡi uốn hình ngọn sóng kết hợp cánh vây thép xanh."},{tier:3,name:"Vỏ Ốc Biển Sâu Đinh Ba",rarity:"Sử thi",desc:"Khảm vỏ ốc xà cừ phát sáng ánh biển sâu huyền bí."},{tier:4,name:"Thủy Môn Hoàng Gia Đinh Ba",rarity:"Truyền thuyết",desc:"Quấn quanh bởi dòng nước tinh khiết từ Cánh Cổng Đại Dương."},{tier:5,name:"Hải Vương Leviathan Thần Đinh Ba",rarity:"Thần Khí",desc:"Khảm Đá Hệ Thủy xanh dương, hiệu triệu đại dương và cơn sóng thần."}],kingdom:{name:"Vương Quốc Đại Dương — Oceana Kingdom",shortName:"Vương Quốc Đại Dương",enName:"Oceana Kingdom",direction:"Phương Tây",landmark:"Đảo Cánh Cổng (Gate Isle) & Hải Đô Biển Sâu",desc:"Oceana Kingdom ẩn mình dưới lòng đại dương bao la; du khách đặt chân lên Hòn Đảo Cánh Cổng (Gate Isle), ăn Trái Thần Kì để hô hấp và sinh hoạt tự do dưới đáy biển."},fashionStyle:"Giáp vảy ánh xà cừ xanh sapphire – trắng ngọc trai, dải lụa vây cá mềm mại điểm san hô biển.",primaryArt:"./assets/characters/03_he_thuy_nu_chien_binh.jpg",turnaroundArt:"./assets/turnarounds/03_thuy_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_03_thuy.png",weaponSheet:"./assets/weapons/03_bo_5_dinh_ba_he_thuy.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/03_dinh_ba_thuy_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_03_thuy.png",skillsSheetArt:"./assets/skills/skills_03_thuy.png",stoneLore:"Viên đá Hệ Thủy màu xanh dương giọt lệ chứa xoáy đại dương thu nhỏ bên trong, ban quyền năng điều khiển sông ngòi và đại dương vô tận.",stats:{attack:86,defense:78,support:84,agility:90},skills:[{key:"1",type:"tripleHydroLance",name:"Đinh Ba Liên Hoàn Thích",cooldown:.7,desc:"Phóng liên hoàn 3 mũi thương nước xoắn ốc nối tiếp tốc độ cao xuyên thẳng phía trước."},{key:"2",type:"tidalSurf",name:"Lướt Sóng Bạch Triều",cooldown:2.9,desc:"Cưỡi ngọn sóng đại dương 3D cuộn bọt trắng lướt trượt 11m về phía trước."},{key:"3",type:"twinWaterDragons",name:"Thủy Long Song Quyển",cooldown:5,desc:"Triệu hồi 2 con Rồng Nước 3D sapphire quấn xoắn ốc lao thẳng 16m càn quét địch."},{key:"Q",type:"geyserPlunge",name:"Thủy Trụ Phóng Không",cooldown:6.5,desc:"Bắn vòi rồng nước đẩy nhân vật bay vút lên cao 7m rồi lao xuống kích nổ sóng xoáy."},{key:"R",type:"leviathanTsunami",name:"Sóng Thần Leviathan",cooldown:11.5,desc:"Dựng Bức Tường Sóng Thần cao 9m rộng 20m cuộn trào cùng Thủy Long Leviathan chồm lên."}]},hoa:{id:"hoa",name:"Hệ Hỏa",englishName:"Fire / Flame",title:"Cung Thủ Vương Quốc Hỏa",defaultName:"Viêm Phong",altDefaultName:"Hồng Liệt Diễm",primaryGender:"Nam",altGender:"Nữ",color:"#ff4733",colorHex:16729907,secondaryColor:"#ffd280",accentDark:"#2b0e0b",hairColor:"#8c1d18",eyeColor:"#ff6a1a",skinTone:"#f8d8c0",stoneColorName:"Đỏ Hồng Ngọc",stoneName:"Thái Dương Viêm Tinh (Ignis Core)",stoneIndex:3,altLineupIndex:3,weaponType:"Cung Thần Ngọn Lửa",weaponClass:"bow",weaponSummary:"Cung thần mang sức mạnh của ngọn lửa vĩ đại, bắn ra những mũi tên mặt trời thiêu rụi bóng đêm.",weapons:[{tier:1,name:"Tro Tàn Thợ Săn Cung",rarity:"Khởi đầu",desc:"Cung gỗ cháy tôi lửa khắc hoa văn than hồng nhẹ."},{tier:2,name:"Hắc Diện Thạch Chiến Cung",rarity:"Tinh luyện",desc:"Cánh cung đá núi lửa sắc cạnh kéo dây lửa rực sáng."},{tier:3,name:"Dung Nham Địa Mạch Cung",rarity:"Sử thi",desc:"Thân cung nứt rãnh dung nham chảy cuộn nóng rực."},{tier:4,name:"Xích Phượng Hoàng Vũ Cung",rarity:"Truyền thuyết",desc:"Tạo hình đôi cánh phượng hoàng lửa rực rỡ uy nghi."},{tier:5,name:"Ngũ Hỏa Sơn Thái Dương Thần Cung",rarity:"Thần Khí",desc:"Khảm Đá Hệ Hỏa đỏ rực, giương dây lửa mặt trời thiêu đốt Hắc Ám."}],kingdom:{name:"Vương Quốc Hỏa — Ignis Caldera",shortName:"Vương Quốc Hỏa",enName:"Ignis Caldera",direction:"Phương Nam",landmark:"Ngũ Hỏa Sơn (Five Volcanoes Ring)",desc:"Ignis Caldera nằm dưới chân cụm năm ngọn núi lửa vây quanh một ngọn núi lửa trung tâm hùng vĩ; cư dân mang dòng máu điều khiển ngọn lửa bất khuất."},fashionStyle:"Giáp hắc diện thạch bất đối xứng màu đỏ thẫm – than đen – vàng nóng chảy, áo choàng viền tàn lửa.",primaryArt:"./assets/characters/04_he_hoa_nam_cung_thu.jpg",turnaroundArt:"./assets/turnarounds/04_hoa_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_04_hoa.png",weaponSheet:"./assets/weapons/04_bo_5_cung_he_hoa.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/04_cung_hoa_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_04_hoa.png",skillsSheetArt:"./assets/skills/skills_04_hoa.png",stoneLore:"Viên đá Hệ Hỏa màu đỏ núi lửa rạn mạch dung nham, lưu giữ trái tim ngọn lửa nguyên thủy từ trung tâm Ngũ Hỏa Sơn (Ignis Caldera).",stats:{attack:98,defense:68,support:62,agility:92},skills:[{key:"1",type:"solarSpiralShot",name:"Thái Dương Xuyên Tâm Tiễn",cooldown:.65,desc:"Bắn mũi tên lửa mặt trời xoáy tia nắng siêu thanh kèm các vòng sốc nhiệt giữa không trung."},{key:"2",type:"phoenixBackflip",name:"Phượng Vũ Hậu Nhảy",cooldown:3,desc:"Nhào lộn bật lùi 7m né đòn đồng thời rải 3 quả cầu dung nham nổ cháy rực phía trước."},{key:"3",type:"solarRailbeam",name:"Tia Nắng Xuyên Không",cooldown:5.2,desc:"Giương cung phóng chùm tia Phượng Hoàng mặt trời dài 32m quấn dải lửa kép xuyên phá."},{key:"Q",type:"phoenixSwoop",name:"Hỏa Phượng Hoàng Giáng Thế",cooldown:7,desc:"Triệu hồi Chim Phượng Hoàng Lửa 3D vỗ cánh khổng lồ bay sà 22m thiêu rụi mặt đất."},{key:"R",type:"fiveVolcanoes",name:"Ngũ Hỏa Sơn Phun Trào",cooldown:12,desc:"Dựng 5 ngọn núi lửa vây quanh 1 núi trung tâm bắn 18 quả bom dung nham parabol rực trời."}]},tho:{id:"tho",name:"Hệ Thổ",englishName:"Earth / Terra",title:"Đấu Sĩ Vương Quốc Thổ",defaultName:"Sơn Cương",altDefaultName:"Sa Mạc Lan",primaryGender:"Nam",altGender:"Nữ",color:"#c68346",colorHex:13009734,secondaryColor:"#f5d29d",accentDark:"#261a10",hairColor:"#3b2517",eyeColor:"#c47b2b",skinTone:"#d9a47a",stoneColorName:"Nâu Đất Hổ Phách",stoneName:"Đại Địa Mẫu Thạch (Terra Heart)",stoneIndex:4,altLineupIndex:4,weaponType:"Búa Chiến Đất Mẹ",weaponClass:"hammer",weaponSummary:"Cây búa mang sức mạnh của đất mẹ bền bỉ vững chắc, giáng chấn động nghiền nát thế lực tà ác.",weapons:[{tier:1,name:"Sa Thạch Du Mục Chùy",rarity:"Khởi đầu",desc:"Búa đá sa thạch buộc dây da bền chắc của người du mục."},{tier:2,name:"Ốc Đảo Thanh Đồng Chiến Búa",rarity:"Tinh luyện",desc:"Đầu búa đồng cổ khảm ngọc lam ốc đảo sắc nét."},{tier:3,name:"Hẻm Núi Cổ Văn Đại Búa",rarity:"Sử thi",desc:"Khối đá hẻm núi khắc cổ văn nứt sáng ánh địa chấn."},{tier:4,name:"Địa Chấn Hắc Thiết Búa",rarity:"Truyền thuyết",desc:"Lõi tinh thể nâu hổ phách rực sáng giữa khung sắt rèn."},{tier:5,name:"Đất Mẹ Thái Cổ Thần Chùy",rarity:"Thần Khí",desc:"Khảm Đá Hệ Thổ màu nâu, triệu hồi địa chấn và khiên đất mẹ bất hoại."}],kingdom:{name:"Vương Quốc Thổ — Terrasand Oasis",shortName:"Vương Quốc Thổ",enName:"Terrasand Oasis",direction:"Tây Nam",landmark:"Chuỗi Ốc Đảo Hoàng Kim (Golden Oases)",desc:"Terrasand Oasis trải dài giữa sa mạc mênh mông nhưng quây quần quanh các ốc đảo trù phú, nơi người dân chăn nuôi, giao thương nhộn nhịp và tôn thờ Đất Mẹ."},fashionStyle:"Trang phục du mục sa mạc nâu đất – vàng cát phối giáp đồng cổ và khăn thắt lưng xanh ngọc ốc đảo.",primaryArt:"./assets/characters/05_he_tho_nam_dau_si.jpg",turnaroundArt:"./assets/turnarounds/05_tho_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_05_tho.png",weaponSheet:"./assets/weapons/05_bo_5_bua_he_tho.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/05_bua_tho_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_05_tho.png",skillsSheetArt:"./assets/skills/skills_05_tho.png",stoneLore:"Viên đá Hệ Thổ màu nâu vững chãi khắc phù văn địa mạch, kết nối nhịp đập bền bỉ bất khuất của Đất Mẹ vùng Terrasand Oasis.",stats:{attack:88,defense:98,support:76,agility:68},skills:[{key:"1",type:"fissureSmash",name:"Trọng Chùy Liệt Địa",cooldown:.85,desc:"Nện búa xé toạc vết nứt địa chấn phát sáng dài 13m cùng hai hàng răng đá sa thạch."},{key:"2",type:"meteorLeapSlam",name:"Nhảy Búa Thiên Thạch",cooldown:3.5,desc:"Bật nhảy vọt 9m lên cao rồi giáng búa tạo hố nứt địa chấn hất văng 10 tảng đá lớn."},{key:"3",type:"sandstoneBastion",name:"Thành Lũy Sa Thạch",cooldown:5.5,desc:"Dựng Bức Tường Pháo Đài Cự Thạch Đồng Cổ vòng cung rộng 9m khắc phù văn đất mẹ."},{key:"Q",type:"quicksandFists",name:"Vực Cát Lún Ốc Đảo",cooldown:7.2,desc:"Mở vực xoáy cát hổ phách rộng 10m phía trước triệu hồi 4 Bàn Tay Đá Khổng Lồ nghiền nát."},{key:"R",type:"titanHammerDrop",name:"Đất Mẹ Thái Cổ Cự Chùy",cooldown:12.5,desc:"Triệu hồi Thần Chùy Khổng Lồ 14m từ hư không bổ nát mặt đất tạo khe nứt vàng & mưa đá."}]}},_1=["kim","moc","thuy","hoa","tho"],x1=[{id:"serpent_lord",order:1,icon:"🐍",name:"Người – Rắn",title:"Xà Vương Ác Mộng (Nightmare Naga)",power:"Điều khiển ác mộng, bóng tối và linh lực rắn",colorName:"Tím",color:"#a855f7",targetElementId:"kim",targetKingdom:"Vương Quốc Đá — Stonework Kingdom",art:"./assets/villains/01_nguoi_ran.jpg",lore:"Hóa thân của Ác Mộng và Bóng Tối, quấn thân rắn khổng lồ gieo rắc ảo ảnh lên các pháo đài đá quanh Đỉnh Đá Mẹ (Motherstone Peak)."},{id:"bat_lord",order:2,icon:"🦇",name:"Người – Dơi",title:"Huyết Dực Ma Vương (Crimson Bat Sovereign)",power:"Điều khiển bóng đêm, ma lực và đôi cánh quỷ",colorName:"Đen – Đỏ",color:"#e11d48",targetElementId:"hoa",targetKingdom:"Vương Quốc Hỏa — Ignis Caldera",art:"./assets/villains/02_nguoi_doi.jpg",lore:"Chúa tể Bóng Đêm dang đôi cánh quỷ dưới trăng máu, triệu hồi ma lực nuốt chửng ánh lửa tại cụm Ngũ Hỏa Sơn (Ignis Caldera)."},{id:"scorpion_lord",order:3,icon:"🦂",name:"Người – Bọ Cạp",title:"Độc Hạt Tôn Giả (Venomous Scorpion Lord)",power:"Điều khiển độc tố và năng lượng độc",colorName:"Xanh lá đậm",color:"#22c55e",targetElementId:"moc",targetKingdom:"Vương Quốc Thiên Nhiên — Naturalia Kingdom",art:"./assets/villains/03_nguoi_bo_cap.jpg",lore:"Kẻ gieo rắc kịch độc xanh thẫm hòng đầu độc rễ Cây Thế Giới (The World Tree) và phá hủy sự hòa hợp tại Naturalia Kingdom."},{id:"cat_lady",order:4,icon:"🐈",name:"Nữ Nhân – Mèo",title:"Linh Miêu U Hồn (Phantom Cat Mistress)",power:"Điều khiển linh hồn, triệu hồi linh miêu",colorName:"Xám",color:"#94a3b8",targetElementId:"thuy",targetKingdom:"Vương Quốc Đại Dương — Oceana Kingdom",art:"./assets/villains/04_nu_nhan_meo.jpg",lore:"Nữ chủ nhân cõi linh hồn triệu hồi đàn linh miêu ma quái dưới ánh trăng bạc, phong tỏa sương mù quanh Đảo Cánh Cổng (Gate Isle)."},{id:"beast_empress",order:5,icon:"🐺",name:"Nữ Nhân – Yêu Thú",title:"Nữ Hoàng Yêu Thú (Feral Beast Empress)",power:"Điều khiển các yêu thú và linh thú",colorName:"Cam – Đen",color:"#f97316",targetElementId:"tho",targetKingdom:"Vương Quốc Thổ — Terrasand Oasis",art:"./assets/villains/05_nu_nhan_yeu_thu.jpg",lore:"Nữ vương hiệu triệu bầy sói hỏa ngục, hồ ly và báo đen công kích các tuyến thương đoàn và ốc đảo xanh của Terrasand Oasis."},{id:"supreme_overlord",order:6,icon:"👑",name:"Đại Phản Diện",title:"Chúa Tể Hắc Ám Tối Thượng (Abyssal Chimera Overlord)",power:"Kết hợp Bạch tuộc – Cá sấu – Sư tử",colorName:"Đen",color:"#7c3aed",targetElementId:"capital",targetKingdom:"Thánh Đô Nguyên Tố — Luminaria Sanctum",art:"./assets/villains/06_dai_phan_dien.jpg",lore:"Trùm cuối thống lĩnh toàn bộ Thế Lực Hắc Ám, mang quyền năng hợp nhất của Xúc Tu Bạch Tuộc Vực Thẳm, Quái Thú Cá Sấu Hắc Ám và Sư Tử Vương Bóng Đêm, khao khát cướp đoạt 5 Viên Đá Thần và lật đổ Ngai Vàng Ánh Sáng."}],v1={light:[{name:"Ánh Sáng (Light)",color:"#fff3c4",desc:"Chủ nhân Ngai Vàng tại Thánh Đô Nguyên Tố (Luminaria Sanctum) nhờ tài năng quản lý và giữ cân bằng muôn tộc."},{name:"Băng (Frost)",color:"#9be7ff",desc:"Hệ phụ phe Thiện mang quyền năng hàn băng tinh khiết bảo vệ biên cương."},{name:"Lôi (Volt)",color:"#c084fc",desc:"Hệ phụ phe Thiện tốc độ sấm sét, chuyên truy quét dị biến bóng tối."},{name:"Gió (Zephyr)",color:"#5eead4",desc:"Hệ phụ phe Thiện tự do linh hoạt, đưa tin giữa các vương quốc và Thánh Đô."}],dark:[{name:"Bóng Đêm (Shadow)",color:"#64748b",desc:"Ẩn mình trong màn tối, xâm nhập lặng lẽ gieo rắc nghi kỵ giữa các bộ tộc."},{name:"Hắc Ám (Abyss)",color:"#dc2626",desc:"Sức mạnh hủy diệt từ khe nứt vực sâu, khao khát nuốt chửng 5 Viên Đá Thần."},{name:"Ác Mộng (Nightmare)",color:"#a855f7",desc:"Thao túng tâm trí và ảo ảnh khiến chiến binh lạc lối trong nỗi sợ hãi."}]},y1=[{id:"chaos",duration:10,chapter:"HỒI I • THỜI NGUYÊN THỦY",title:"Đại Phản Diện & Ngũ Tướng Hắc Ám Trỗi Dậy",subtitle:"Từ thuở nguyên thủy, Đại Phản Diện mang sức mạnh Bạch Tuộc – Cá Sấu – Sư Tử cùng 5 Tướng Hắc Ám (Người Rắn, Người Dơi, Người Bọ Cạp, Nữ Nhân Mèo, Nữ Nhân Yêu Thú) đã nhấn chìm thế gian trong ác mộng và bóng đêm."},{id:"stones",duration:9,chapter:"HỒI II • NGŨ HÀNH BẢO THẠCH",title:"Năm Viên Đá Thần Giáng Lâm Hội Tụ",subtitle:"Giữa tuyệt vọng vô tận, 5 Viên Đá Thần Ngũ Hành — Kim vàng, Mộc xanh lá, Thủy xanh dương, Hỏa đỏ và Thổ nâu — bừng sáng giáng xuống, lập nên pháp trận nguyên sơ."},{id:"clash",duration:8.5,chapter:"HỒI III • ĐẠI CHIẾN ĐẨY LÙI HẮC ÁM",title:"Ngũ Hành Hợp Sức Xé Toạc Màn Đêm",subtitle:"Năm luồng năng lượng tối thượng từ 5 Viên Đá Thần hợp nhất thành luồng sáng thiên hà, đánh vỡ lõi Nhật Thực Hắc Ám và đẩy lùi Bóng Đêm xuống khe nứt vực sâu!"},{id:"scatter",duration:13.5,chapter:"HỒI IV • KHAI SINH NGŨ ĐẠI VƯƠNG QUỐC",title:"Năm Viên Đá Bay Về Năm Miền Đất",subtitle:"Hoàn tất sứ mệnh, 5 Viên Đá tỏa bay về 5 phương trời, hóa thành Stonework Kingdom (Đá), Naturalia Kingdom (Thiên Nhiên), Oceana Kingdom (Đại Dương), Ignis Caldera (Hỏa) và Terrasand Oasis (Thổ)."},{id:"capital",duration:9.5,chapter:"HỒI V • THÁNH ĐÔ NGUYÊN TỐ — LUMINARIA SANCTUM",title:"Ngai Vàng Hoàng Kim Của Tộc Ánh Sáng",subtitle:"Tại tâm điểm giao thoa, Thánh Đô Nguyên Tố (Luminaria Sanctum) vươn lên huy hoàng. Tộc Ánh Sáng nắm giữ Ngai Vàng bằng tài năng quản lý anh minh, cùng Băng – Lôi – Gió che chở muôn tộc."},{id:"awakening",duration:7,chapter:"HỒI VI • ĐỊNH MỆNH THỨC TỈNH",title:"Vết Nứt Hắc Ám Trở Lại — Chọn Nguyên Tố Của Bạn",subtitle:"Hàng nghìn năm trôi qua, Hắc Ám lại rục rịch nơi chân trời. Năm Viên Đá Thần cộng hưởng gọi tên vị anh hùng bước vào Thánh Đô Nguyên Tố để bắt đầu cuộc phiêu lưu!"}],M1=[{id:"light_herald",name:"Đại Sứ Quang Minh — Seraphiel",role:"Tộc Ánh Sáng • Điện Ngai Vàng Luminaria Sanctum",color:16773314,accent:15120460,hairColor:"#fff5d6",eyeColor:"#f5b82e",pos:{x:0,z:-24},questTrigger:"talk_herald",getDialogue:s=>[`Chào mừng ${s.name}, Người Được Chọn của ${s.element.name}! Hãy nhìn quanh Thánh Đô Nguyên Tố (Luminaria Sanctum) — qua 4 cây cầu đá bắc ngang Kênh Đào Hoàng Gia là các đại lộ thương mại, hội quán và khu dân cư của hàng vạn cư dân từ khắp 5 Vương Quốc.`,"Tộc Ánh Sáng chúng ta nắm giữ Ngai Vàng trên Hoàng Thành phía Bắc không phải bằng vũ lực, mà bằng tài năng quản lý giao thương, thuế khóa và giữ hòa bình giữa Stonework, Naturalia, Oceana, Ignis Caldera và Terrasand Oasis.",`Gần đây trinh sát hệ Gió và Lôi báo về dị biến Hắc Ám! Hãy kiểm tra Đài 5 Viên Đá ở trung tâm, dạo qua các khu chợ giao thương rồi đánh thức Cổng hướng về ${s.element.kingdom.name}!`]},{id:"east_guild_master",name:"Hội Trưởng Thương Hội — Aurelius",role:"Đại Lộ Thương Mại Đông • Sở Giao Dịch Ngũ Tộc",color:16106818,accent:8002596,hairColor:"#d4c3a3",eyeColor:"#eab308",pos:{x:70,z:0},getDialogue:()=>["Chào mừng đến Đại Lộ Thương Mại Đông! Mọi ngày có hàng trăm thuyền hàng cập Kênh Đào Hoàng Gia mang thảo mộc từ Naturalia Kingdom, ngọc trai từ Oceana Kingdom và gia vị từ Terrasand Oasis đổ về đây.","Đi thẳng hết đại lộ về phía Đông là Cổng Naturalia Kingdom (Vương Quốc Thiên Nhiên). Cứ thoải mái dạo quanh các cửa hiệu và gian hàng nhé!"]},{id:"west_smith_master",name:"Đại Sư Rèn Thạch Hỏa — Borin",role:"Phố Cổ Giao Thương Tây • Xưởng Rèn Stonework & Ignis",color:14248743,accent:3025445,hairColor:"#c9ccd4",eyeColor:"#f97316",pos:{x:-70,z:0},getDialogue:()=>["Phố Tây là nơi thợ đá của Stonework Kingdom hợp tác cùng thợ luyện lửa từ Ignis Caldera rèn ra những thanh Kiếm Đá, Đinh Ba và Búa Chiến tốt nhất thế gian!","Đi tiếp về cuối đại lộ phía Tây là Cổng dẫn thẳng tới Stonework Kingdom và Đỉnh Đá Mẹ (Motherstone Peak)."]},{id:"south_caravan_chief",name:"Thủ Lĩnh Thương Đoàn — Tariq",role:"Khu Dân Cư & Cổng Nam • Terrasand Oasis",color:13009734,accent:889992,hairColor:"#3f2818",eyeColor:"#d97706",pos:{x:0,z:72},getDialogue:()=>["Cổng Nam này là cửa ngõ đón hàng chục đoàn lữ hành mỗi ngày từ Terrasand Oasis (Vương Quốc Thổ) tiến vào Thánh Đô Nguyên Tố!","Quanh các ốc đảo sa mạc quê tôi, người dân chăn nuôi và dệt lụa giao thương tấp nập. Đi thêm vài bước về phía Nam là Cổng Terrasand Oasis với hàng cọ xanh mát."]},{id:"ocean_envoy",name:"Sứ Giả San Hô — Nerina",role:"Khu Bến Nước Đông Bắc • Oceana Kingdom (Hệ Thủy)",color:3718648,accent:1461859,hairColor:"#67e8f9",eyeColor:"#0284c7",pos:{x:24,z:-14},getDialogue:()=>["Muốn đến Oceana Kingdom (Vương Quốc Đại Dương), trước tiên bạn đi qua Cổng Thủy ngay cạnh đây để tới Đảo Cánh Cổng (Gate Isle) nằm giữa đại dương bao la.","Trên đảo có mọc loại Trái Thần Kì — chỉ cần ăn vào là bạn có thể hô hấp, bơi lội và sinh hoạt tự do dưới đáy biển sâu cùng người thủy tộc!"]},{id:"wind_scout",name:"Trinh Sát Phong Vệ — Kael",role:"Hệ Phụ Gió • Băng • Lôi (Phe Thiện)",color:3003583,accent:1265226,hairColor:"#5eead4",eyeColor:"#14b8a6",pos:{x:-24,z:14},getDialogue:()=>["Nhấn giữ Shift để chạy nhanh hoặc nhấn F bật Lướt Nhanh Nguyên Tố để băng qua toàn bộ đô thị rộng lớn và 5 Vương Quốc nhé!","Các chiến binh hệ phụ Băng, Lôi và Gió chúng tôi luôn tuần tra dọc tường thành để bảo vệ Thánh Đô khỏi Bóng Đêm và Ác Mộng."]}],S1={kim:[{id:"kim_elder",name:"Trưởng Lão Đá Cổ — Kaelen",role:"Tộc Đá • Đỉnh Đá Mẹ (Stonework Kingdom)",color:15120460,accent:2893858,hairColor:"#e5e7eb",eyeColor:"#f5b82e",pos:{x:0,z:-48},getDialogue:s=>[`Chào mừng ${s.name} tới Vương Quốc Đá (Stonework Kingdom)! Ngọn núi sừng sững phía trước chính là Đỉnh Đá Mẹ (Motherstone Peak) — nơi Viên Đá Hệ Kim màu vàng hạ xuống từ thời nguyên thủy.`,"Người dân Tộc Đá chúng tôi có thể điều khiển đá tự nhiên để dựng thành lũy, cầu đá và nhà tầng chỉ trong nháy mắt. Nhưng gần đây 🐍 Người – Rắn đang gieo ác mộng quanh các mỏ quặng phía Tây!"]},{id:"kim_architect",name:"Kiến Trúc Sư Thạch Tượng — Orin",role:"Khu Thương Nghiệp & Xây Dựng Stonework",color:13938487,accent:4143668,hairColor:"#cbd5e1",eyeColor:"#eab308",pos:{x:115,z:35},getDialogue:()=>["Đây là Khu Thương Nghiệp Đá & Luyện Kim! Thương nhân từ Thánh Đô Nguyên Tố kéo tới đây mỗi ngày để mua đá cẩm thạch, quặng vàng và Kiếm Đá sắc bén.","Nhờ năng lực khống chế đá của người dân, từng dãy phố đá và tháp chuông ở đây đều bền vững hàng nghìn năm không hề nứt vỡ!"]},{id:"kim_farmer",name:"Nông Dân Cao Nguyên — Balthar",role:"Làng Nông Nghiệp Ruộng Bậc Thang Núi Đá",color:11900235,accent:4865582,hairColor:"#d6d3d1",eyeColor:"#ca8a04",pos:{x:-160,z:120},getDialogue:()=>["Đừng tưởng núi đá hiểm trở thì không trồng trọt được nhé! Tộc Đá chúng tôi đẽo hẳn sườn núi thành hàng trăm thửa ruộng bậc thang lúa mì vàng và dựng cối xay gió bằng đá nguyên khối!","Nhờ vậy lương thực ở Stonework Kingdom luôn dồi dào cho cả thợ mỏ lẫn quân đội canh giữ Đỉnh Đá Mẹ."]},{id:"kim_miner",name:"Đội Trưởng Khai Khoáng — Darek",role:"Khu Khai Thác Quặng Vàng & Tinh Thể Kim",color:16106818,accent:2499101,hairColor:"#9ca3af",eyeColor:"#f59e0b",pos:{x:-135,z:-140},getDialogue:()=>["Khu mỏ này nằm sát mạch năng lượng của Đỉnh Đá Mẹ! Từng khối quặng vàng phát sáng đây sẽ được rèn thành những thanh Hoàng Kim Thạch Đao và Kim Thạch Vương Thần Kiếm."]}],moc:[{id:"moc_priestess",name:"Đại Tư Tế Cây Thế Giới — Sylvara",role:"Tộc Thiên Nhiên • Naturalia Kingdom",color:3066993,accent:1458728,hairColor:"#a67b5b",eyeColor:"#22c55e",pos:{x:0,z:-55},getDialogue:s=>[`Thiên nhiên ban phước lành cho ${s.name}! Ngươi đang đứng ngay dưới tán Cây Siêu Đại Thụ — Cây Thế Giới (The World Tree) của Naturalia Kingdom.`,"Người dân chúng tôi sống hòa hợp tuyệt đối với cỏ cây, thú rừng và dòng sông. Nhưng 🦂 Người – Bọ Cạp đang lén lút rải kịch độc xanh nơi rìa rừng sâu hòng làm héo úa Cây Thế Giới!"]},{id:"moc_farmer",name:"Nông Dân Thảo Nguyên — Liora",role:"Vùng Nông Nghiệp Đồng Bằng & Vườn Dược Liệu",color:4906624,accent:2968102,hairColor:"#8d6e4e",eyeColor:"#16a34a",pos:{x:-165,z:110},getDialogue:()=>["Cánh đồng thảo nguyên rộng mênh mông này là vựa nông nghiệp lớn nhất ngũ quốc! Chúng tôi trồng lúa mạch, hoa chữa lành và thảo dược quý không cần chặt phá rừng.","Mỗi mùa thu hoạch, hàng trăm cối xay gió quay rộn ràng và các đoàn xe chở lương thực đi thẳng qua Cổng về Thánh Đô Nguyên Tố."]},{id:"moc_trader",name:"Thương Nhân Thảo Mộc — Cedric",role:"Chợ Thương Nghiệp Lá Ngọc Naturalia",color:1096065,accent:1980975,hairColor:"#7c5c3e",eyeColor:"#34d399",pos:{x:140,z:45},getDialogue:()=>["Khu thương nghiệp ở đây bán đủ loại mật hoa rừng, trượng gỗ cổ thụ, trà lá ngọc và thuốc giải độc chữa lành. Khách từ Vương Quốc Đá và Sa Mạc cực kỳ mê hàng của Naturalia!"]},{id:"moc_fisher",name:"Ngư Dân Sông Ngọc — Rowan",role:"Làng Chài Ven Suối Rừng Sâu",color:3462041,accent:1394484,hairColor:"#6b4c35",eyeColor:"#10b981",pos:{x:170,z:-135},getDialogue:()=>["Dòng sông chảy từ rễ Cây Thế Giới trong vắt đầy cá ngọc! Làng chài chúng tôi chỉ đánh bắt vừa đủ và thả giống lại để giữ cân bằng tự nhiên."]}],thuy:[{id:"thuy_fruit_keeper",name:"Người Giữ Trái Thần Kì — Coralie",role:"Đảo Cánh Cổng (Gate Isle) • Oceana Kingdom",color:3718648,accent:934246,hairColor:"#67e8f9",eyeColor:"#0ea5e9",pos:{x:0,z:-26},getDialogue:s=>[`Chào mừng ${s.name} đặt chân lên Đảo Cánh Cổng (Gate Isle) giữa đại dương bao la!`,"Ngay cạnh tôi là Cây Trái Thần Kì phát sáng xanh ngọc. Hãy lại gần cây nhấn phím E để ăn Trái Thần Kì — sau đó bạn có thể tự do đi xuống & thở dưới đáy biển để khám phá Hải Đô San Hô khổng lồ của Vương Quốc Đại Dương!"]},{id:"thuy_fisher",name:"Lão Ngư Dân Biển Khơi — Maris",role:"Làng Ngư Nghiệp Bến Thuyền Đảo Cổng",color:959977,accent:1461859,hairColor:"#bae6fd",eyeColor:"#0284c7",pos:{x:75,z:42},getDialogue:()=>["Bến cảng ngư nghiệp này có hàng chục thuyền buồm đánh bắt cá biển sâu và thu hoạch tảo phát sáng! Cá biển Oceana tươi ngọt nức tiếng khắp Thánh Đô Nguyên Tố.","Gần đây sương mù xám lạnh và những bóng 🐈 Linh Miêu của Nữ Nhân – Mèo hay xuất hiện ngoài khơi lúc hoàng hôn, ngư dân chúng tôi lo lắng lắm!"]},{id:"thuy_underwater_lord",name:"Tổng Quản Hải Đô — Thalassa",role:"Thành Phố Dưới Đáy Biển • Oceana Abyssal",color:2726143,accent:730437,hairColor:"#38bdf8",eyeColor:"#7dd3fc",pos:{x:0,z:-230},getDialogue:()=>["Tuyệt vời! Hiệu lực của Trái Thần Kì đã giúp bạn bước xuống tận Hải Đô Dưới Đáy Biển của Vương Quốc Đại Dương!","Xung quanh bạn là các trang trại nuôi ngọc trai khổng lồ, vườn tảo biển, khu chợ thương nghiệp san hô và cung điện thủy tộc — tất cả đều vận hành nhịp nhàng giữa làn nước xanh thẳm!"]},{id:"thuy_pearl_merchant",name:"Thương Nhân Ngọc Trai — Sirena",role:"Chợ Thương Nghiệp Hải Sản & Ngọc Trai",color:8246268,accent:1981023,hairColor:"#a5f3fc",eyeColor:"#38bdf8",pos:{x:-80,z:-200},getDialogue:()=>["Ngọc trai biển sâu và san hô phát sáng ở chợ dưới nước này được chuyển lên Đảo Cánh Cổng rồi đưa thẳng qua Cổng Nguyên Tố vào chợ lớn Thánh Đô!"]}],hoa:[{id:"hoa_commander",name:"Hỏa Soái Ngũ Sơn — Ignatius",role:"Tộc Hỏa • Ngũ Hỏa Sơn (Ignis Caldera)",color:16729907,accent:2821643,hairColor:"#991b1b",eyeColor:"#ff6a1a",pos:{x:0,z:-52},getDialogue:s=>[`Chào mừng chiến binh ${s.name} tới Vương Quốc Hỏa — Ignis Caldera! Trước mắt ngươi là cụm 5 ngọn núi lửa vây quanh 1 ngọn trung tâm phun trào bất diệt.`,"Người dân chúng tôi sinh ra đã có khả năng điều khiển ngọn lửa để rèn đúc, sưởi ấm và bảo vệ vương quốc. Hãy cảnh giác với 🦇 Người – Dơi đang ẩn nấp trên bầu trời đêm vùng núi lửa!"]},{id:"hoa_blacksmith",name:"Đại Thợ Rèn Dung Nham — Vulcan",role:"Khu Thương Nghiệp & Xưởng Rèn Cung Thần",color:16347926,accent:2494990,hairColor:"#b91c1c",eyeColor:"#fb923c",pos:{x:135,z:50},getDialogue:()=>["Chợ thương nghiệp và đại công xưởng lửa này rèn ra những cây Cung Thần, giáp hắc diện thạch và đá nhiệt năng xuất khẩu đi khắp 5 vương quốc!","Chúng tôi dẫn thẳng dòng dung nham vào lò luyện kim để tạo nên hợp kim nhẹ mà cứng gấp mười lần thép thường."]},{id:"hoa_farmer",name:"Nông Dân Đất Đỏ — Pyra",role:"Vùng Nông Nghiệp Đất Bazan Màu Mỡ",color:15357964,accent:3872786,hairColor:"#dc2626",eyeColor:"#f59e0b",pos:{x:-160,z:120},getDialogue:()=>["Tro núi lửa cổ đại biến đất bazan dưới chân Ngũ Hỏa Sơn thành vùng nông nghiệp màu mỡ kỳ diệu! Nho đỏ, ớt lửa và ngũ cốc địa nhiệt ở đây nuôi sống toàn bộ vương quốc."]},{id:"hoa_trader",name:"Thương Gia Than Hồng — Cinder",role:"Bến Xe Thương Đoàn Hỏa Sơn",color:15680580,accent:2034955,hairColor:"#7f1d1d",eyeColor:"#f97316",pos:{x:-120,z:-130},getDialogue:()=>["Mỗi ngày các thương đoàn từ Vương Quốc Thổ và Thánh Đô đều lên đây đổi nước ốc đảo, vải vóc lấy pha lê nhiệt năng và vũ khí rèn lửa!"]}],tho:[{id:"tho_chieftain",name:"Tộc Trưởng Đất Mẹ — Zarif",role:"Tộc Thổ • Đại Ốc Đảo Hoàng Kim (Terrasand Oasis)",color:13009734,accent:889992,hairColor:"#3f2818",eyeColor:"#d97706",pos:{x:0,z:-48},getDialogue:s=>[`Bình an của Đất Mẹ ở cùng ${s.name}! Chào mừng tới Vương Quốc Thổ — Terrasand Oasis.`,"Tuy sống giữa sa mạc bao la nhưng nhờ các ốc đảo trù phú, người dân chúng tôi chăn nuôi đàn gia súc đông đúc, trồng chà là và mở mạng lưới giao thương lớn nhất lục địa. Nhưng 🐺 Nữ Nhân – Yêu Thú đang xua bầy quái thú lửa tập kích các ốc đảo ngoài rìa!"]},{id:"tho_herder",name:"Người Chăn Nuôi Sa Mạc — Farid",role:"Trang Trại Chăn Nuôi & Nông Nghiệp Ốc Đảo",color:14261074,accent:1138265,hairColor:"#452b17",eyeColor:"#b45309",pos:{x:-165,z:95},getDialogue:()=>["Nhìn đàn gia súc béo tốt và những ruộng chà là, lúa mạch xanh rì quanh hồ ốc đảo kìa! Chúng tôi đào kênh dẫn nước ngầm từ hồ ra tưới mát cả vùng nông nghiệp rộng lớn.","Sữa, len và thịt khô của Terrasand Oasis nuôi sống các đoàn thương nhân băng qua sa mạc hàng tháng trời!"]},{id:"tho_bazaar_king",name:"Chủ Chợ Thương Đoàn — Yasmin",role:"Đại Chợ Thương Nghiệp Ốc Đảo Hoàng Kim",color:1357990,accent:6043416,hairColor:"#2e1b0e",eyeColor:"#f59e0b",pos:{x:145,z:55},getDialogue:()=>["Chào mừng đến Đại Chợ Ốc Đảo! Lụa cát vàng, thảm dệt ngọc lam, gốm đất nung, gia vị quý và những cây Búa Chiến Đất Mẹ đều hội tụ tại đây để giao thương thẳng với Thánh Đô Nguyên Tố!"]},{id:"tho_fisher",name:"Người Đánh Cá Hồ Ốc Đảo — Nadir",role:"Bến Hồ Nước Ngọt & Chợ Thủy Sản Sa Mạc",color:3003583,accent:4860946,hairColor:"#3b2414",eyeColor:"#0d9488",pos:{x:140,z:-145},getDialogue:()=>["Hồ ốc đảo sâu tận mạch nước ngầm nên có rất nhiều cá vàng sa mạc quý hiếm! Ngư nghiệp ốc đảo tuy nhỏ nhưng mang lại nguồn thực phẩm tươi quý giá giữa biển cát."]}]};class w1 extends Ju{constructor(){super();const t=new ie;t.deleteAttribute("uv");const e=new Lt({side:Ye}),n=new Lt,i=new eh(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new P(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new P(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new P(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const c=new P(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new P(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new P(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new P(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const p=new P(t,Wi(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);const d=new P(t,Wi(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const g=new P(t,Wi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new P(t,Wi(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const f=new P(t,Wi(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const m=new P(t,Wi(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Wi(s){const t=new se;return t.color.setScalar(s),t}function Go(s="#ffffff",t="#ffe082",e="rgba(255,190,60,0)"){const{canvas:n,ctx:i}=Pe(256,256),r=i.createRadialGradient(128,128,2,128,128,126);r.addColorStop(0,s),r.addColorStop(.28,t),r.addColorStop(.65,e),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,256,256);const a=new re(n);return a.colorSpace=$t,a}function b1(){const t=document.createElement("canvas"),e=document.createElement("canvas");t.width=e.width=1024,t.height=e.height=1024;const n=t.getContext("2d"),i=e.getContext("2d"),r=n.createRadialGradient(512,512,40,512,512,520);r.addColorStop(0,"#fbf6eb"),r.addColorStop(.55,"#eee5d4"),r.addColorStop(1,"#ddd0b7"),n.fillStyle=r,n.fillRect(0,0,1024,1024),i.fillStyle="#c8c8c8",i.fillRect(0,0,1024,1024);for(let c=0;c<80;c++){n.strokeStyle=c%3===0?"rgba(170, 152, 122, 0.22)":"rgba(255, 252, 244, 0.35)",n.lineWidth=1+Math.random()*2.5,i.strokeStyle="rgba(145, 145, 145, 0.28)",i.lineWidth=1.5,n.beginPath(),i.beginPath();let l=Math.random()*1024,h=Math.random()*1024;n.moveTo(l,h),i.moveTo(l,h);for(let u=0;u<6;u++)l+=(Math.random()-.5)*140,h+=(Math.random()-.5)*140,n.lineTo(l,h),i.lineTo(l,h);n.stroke(),i.stroke()}[115,210,315,420,488].forEach((c,l)=>{n.strokeStyle=l%2===0?"#d8a63c":"rgba(155, 138, 108, 0.55)",n.lineWidth=l%2===0?6:2.5,n.beginPath(),n.arc(512,512,c,0,Math.PI*2),n.stroke(),i.strokeStyle="#555555",i.lineWidth=4,i.beginPath(),i.arc(512,512,c,0,Math.PI*2),i.stroke()});for(let c=0;c<20;c++){const l=c/20*Math.PI*2;n.strokeStyle=c%2===0?"rgba(216, 166, 60, 0.52)":"rgba(150, 135, 110, 0.36)",n.lineWidth=c%2===0?3.5:2,n.beginPath(),n.moveTo(512+Math.cos(l)*115,512+Math.sin(l)*115),n.lineTo(512+Math.cos(l)*500,512+Math.sin(l)*500),n.stroke(),i.strokeStyle="#686868",i.lineWidth=3,i.beginPath(),i.moveTo(512+Math.cos(l)*115,512+Math.sin(l)*115),i.lineTo(512+Math.cos(l)*500,512+Math.sin(l)*500),i.stroke()}n.strokeStyle="#e3b03b",n.lineWidth=5,n.beginPath();for(let c=0;c<=5;c++){const l=c*2%5/5*Math.PI*2-Math.PI/2,h=512+Math.cos(l)*108,u=512+Math.sin(l)*108;c===0?n.moveTo(h,u):n.lineTo(h,u)}n.stroke();const a=new re(t);a.colorSpace=$t,a.anisotropy=8;const o=new re(e);return o.anisotropy=8,{map:a,bumpMap:o}}function Pg(){const s=document.createElement("canvas"),t=document.createElement("canvas");s.width=t.width=512,s.height=t.height=512;const e=s.getContext("2d"),n=t.getContext("2d");e.fillStyle="#f2ebdc",e.fillRect(0,0,512,512),n.fillStyle="#a0a0a0",n.fillRect(0,0,512,512);const i=16,r=512/i;for(let c=0;c<i;c++){const l=c*r,h=e.createLinearGradient(l,0,l+r,0);h.addColorStop(0,"#d8ccb4"),h.addColorStop(.5,"#fbf7ee"),h.addColorStop(1,"#d8ccb4"),e.fillStyle=h,e.fillRect(l,0,r,512);const u=n.createLinearGradient(l,0,l+r,0);u.addColorStop(0,"#555"),u.addColorStop(.5,"#efefef"),u.addColorStop(1,"#555"),n.fillStyle=u,n.fillRect(l,0,r,512)}e.fillStyle="#d9a438",e.fillRect(0,24,512,16),e.fillRect(0,470,512,16);const a=new re(s);a.colorSpace=$t;const o=new re(t);return{map:a,bumpMap:o}}function Ig(){const{canvas:s,ctx:t}=Pe(512,1024),e=t.createLinearGradient(0,0,512,0);e.addColorStop(0,"#590d16"),e.addColorStop(.12,"#8b1623"),e.addColorStop(.5,"#a61c2c"),e.addColorStop(.88,"#8b1623"),e.addColorStop(1,"#590d16"),t.fillStyle=e,t.fillRect(0,0,512,1024);for(let i=0;i<6e3;i++)t.fillStyle=Math.random()>.5?"rgba(255,215,170,0.035)":"rgba(0,0,0,0.06)",t.fillRect(Math.random()*512,Math.random()*1024,3,2);t.fillStyle="#e8b948",t.fillRect(28,0,18,1024),t.fillRect(466,0,18,1024),t.fillStyle="#fff0b3",t.fillRect(54,0,5,1024),t.fillRect(453,0,5,1024),t.strokeStyle="#f3c654",t.lineWidth=5;for(let i=128;i<1024;i+=256){t.beginPath(),t.arc(256,i,64,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(256,i,42,0,Math.PI*2),t.stroke();for(let r=0;r<8;r++){const a=r/8*Math.PI*2;t.beginPath(),t.moveTo(256+Math.cos(a)*44,i+Math.sin(a)*44),t.lineTo(256+Math.cos(a)*76,i+Math.sin(a)*76),t.stroke()}}const n=new re(s);return n.wrapS=n.wrapT=Fe,n.repeat.set(1,3.5),n.colorSpace=$t,n}function Lg(){const{canvas:s,ctx:t}=Pe(512,768),e=t.createLinearGradient(0,0,0,768);e.addColorStop(0,"#fff7cc"),e.addColorStop(.28,"#f5c542"),e.addColorStop(.55,"#3b82f6"),e.addColorStop(.82,"#1e3a8a"),e.addColorStop(1,"#1e1b4b"),t.fillStyle=e,t.fillRect(0,0,512,768);const n=t.createRadialGradient(256,210,12,256,210,160);n.addColorStop(0,"#ffffff"),n.addColorStop(.45,"#fde047"),n.addColorStop(1,"rgba(245, 197, 66, 0)"),t.fillStyle=n,t.beginPath(),t.arc(256,210,160,0,Math.PI*2),t.fill(),["#f5c542","#2ecc71","#2998ff","#ff4733","#c68346"].forEach((a,o)=>{const c=o/5*Math.PI*2-Math.PI/2,l=256+Math.cos(c)*115,h=480+Math.sin(c)*115;t.fillStyle=a,t.beginPath(),t.arc(l,h,42,0,Math.PI*2),t.fill(),t.strokeStyle="#1f1912",t.lineWidth=8,t.stroke()}),t.strokeStyle="#231b12",t.lineWidth=10;for(let a=64;a<512;a+=128)t.beginPath(),t.moveTo(a,0),t.lineTo(a,768),t.stroke();for(let a=128;a<768;a+=128)t.beginPath(),t.moveTo(0,a),t.lineTo(512,a),t.stroke();t.strokeRect(10,10,492,748);const r=new re(s);return r.colorSpace=$t,r}function T1(){const s=document.createElement("canvas"),t=document.createElement("canvas");s.width=t.width=512,s.height=t.height=512;const e=s.getContext("2d"),n=t.getContext("2d");e.fillStyle="#4f3523",e.fillRect(0,0,512,512),n.fillStyle="#777",n.fillRect(0,0,512,512);for(let a=0;a<420;a++){const o=Math.random()*512,c=Math.random()*512,l=35+Math.random()*110,h=3+Math.random()*8;e.fillStyle=Math.random()>.5?"#3b2517":"#6b4931",e.fillRect(o,c,h,l),n.fillStyle=Math.random()>.5?"#2a2a2a":"#d6d6d6",n.fillRect(o,c,h,l)}const i=new re(s);i.wrapS=i.wrapT=Fe,i.repeat.set(2,4),i.colorSpace=$t;const r=new re(t);return r.wrapS=r.wrapT=Fe,r.repeat.set(2,4),{map:i,bumpMap:r}}function Ng(s="green"){const{canvas:t,ctx:e}=Pe(512,512);e.clearRect(0,0,512,512);const n={green:["#24592c","#337a3a","#489e47","#6cc255","#9ee06e"],golden:["#b56e1c","#d98f24","#f2b838","#ffd966","#fff0a8"],blossom:["#c95b84","#e37ba2","#f7a6c4","#ffd0e2","#fff0f6"]},i=n[s]||n.green;for(let a=0;a<88;a++){const o=Math.random()*Math.PI*2,c=Math.pow(Math.random(),.72)*165,l=256+Math.cos(o)*c,h=256+Math.sin(o)*c,u=o+(Math.random()-.5)*1.1,p=34+Math.random()*34,d=16+Math.random()*14,g=Math.max(0,Math.min(4,Math.floor((256-h)*.009+2.1+Math.random()*1.3)));e.save(),e.translate(l,h),e.rotate(u),e.fillStyle=i[g],e.beginPath(),e.moveTo(-p*.5,0),e.quadraticCurveTo(0,-d,p*.5,0),e.quadraticCurveTo(0,d,-p*.5,0),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,220,0.22)",e.lineWidth=1.5,e.beginPath(),e.moveTo(-p*.4,0),e.lineTo(p*.35,0),e.stroke(),e.restore()}const r=new re(t);return r.colorSpace=$t,r}function E1(){const{canvas:s,ctx:t}=Pe(512,512),e=t.createLinearGradient(0,0,512,512);e.addColorStop(0,"#58a146"),e.addColorStop(.5,"#6cb852"),e.addColorStop(1,"#4b9040"),t.fillStyle=e,t.fillRect(0,0,512,512);for(let r=0;r<28;r++){const a=Math.random()*512,o=Math.random()*512,c=28+Math.random()*64,l=t.createRadialGradient(a,o,2,a,o,c);l.addColorStop(0,r%2===0?"rgba(155, 224, 96, 0.28)":"rgba(48, 108, 46, 0.24)"),l.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=l,t.beginPath(),t.arc(a,o,c,0,Math.PI*2),t.fill()}for(let r=0;r<7200;r++){const a=Math.random()*512,o=Math.random()*512;t.fillStyle=r%3===0?"rgba(152, 224, 98, 0.52)":r%3===1?"rgba(46, 98, 42, 0.42)":"rgba(235, 248, 148, 0.22)",t.fillRect(a,o,2.2,7+Math.random()*5)}const n=["#fffdf2","#fde047","#fbcfe8","#bae6fd"];for(let r=0;r<65;r++){const a=Math.random()*512,o=Math.random()*512;t.fillStyle=n[r%n.length],t.beginPath(),t.arc(a,o,2.2+r%2,0,Math.PI*2),t.fill()}const i=new re(s);return i.wrapS=i.wrapT=Fe,i.repeat.set(22,22),i.colorSpace=$t,i}function C1(){const{canvas:s,ctx:t}=Pe(256,256);t.clearRect(0,0,256,256);for(let n=0;n<15;n++){const i=28+n/14*200,r=(n-7)/7*42+(Math.random()-.5)*20,a=115+Math.random()*110,o=t.createLinearGradient(i,256,i+r,256-a);o.addColorStop(0,"#2a6b2e"),o.addColorStop(.55,"#59b848"),o.addColorStop(1,"#bdf278"),t.fillStyle=o,t.beginPath(),t.moveTo(i-10,256),t.quadraticCurveTo(i+r*.4-4,256-a*.55,i+r,256-a),t.quadraticCurveTo(i+r*.4+6,256-a*.55,i+10,256),t.closePath(),t.fill()}["#fff8d6","#fde047","#fda4af"].forEach((n,i)=>{t.fillStyle=n,t.beginPath(),t.arc(72+i*56,92+i%2*26,9,0,Math.PI*2),t.fill()});const e=new re(s);return e.colorSpace=$t,e}function A1(){const{canvas:s,ctx:t}=Pe(512,512),e=t.createLinearGradient(0,0,512,512);e.addColorStop(0,"#787266"),e.addColorStop(.5,"#625c52"),e.addColorStop(1,"#4c4740"),t.fillStyle=e,t.fillRect(0,0,512,512);for(let i=0;i<48;i++){const r=Math.random()*512,a=Math.random()*512,o=36+Math.random()*72,c=24+Math.random()*48;t.fillStyle=i%2===0?"rgba(218, 208, 190, 0.14)":"rgba(28, 25, 22, 0.22)",t.fillRect(r,a,o,c),t.strokeStyle="rgba(24, 20, 18, 0.35)",t.lineWidth=2,t.strokeRect(r,a,o,c)}t.strokeStyle="#f5c542",t.shadowColor="#f5c542",t.shadowBlur=10,t.lineWidth=4;for(let i=0;i<5;i++){t.beginPath();let r=i*105+24,a=0;t.moveTo(r,a);for(let o=0;o<8;o++)r+=(Math.random()-.5)*65,a+=68,t.lineTo(r,a);t.stroke()}const n=new re(s);return n.wrapS=n.wrapT=Fe,n.colorSpace=$t,n}function R1(){const{canvas:s,ctx:t}=Pe(512,512);t.fillStyle="#5e3d24",t.fillRect(0,0,512,512);for(let n=0;n<240;n++){const i=Math.random()*512,r=Math.random()*512,a=5+Math.random()*14,o=40+Math.random()*120;t.fillStyle=n%3===0?"#785031":n%3===1?"#422917":"#8c5e3a",t.fillRect(i,r,a,o)}for(let n=0;n<45;n++){const i=Math.random()*512,r=Math.random()*512,a=t.createRadialGradient(i,r,3,i,r,32);a.addColorStop(0,"rgba(74, 184, 86, 0.55)"),a.addColorStop(1,"rgba(34, 120, 52, 0)"),t.fillStyle=a,t.beginPath(),t.arc(i,r,32,0,Math.PI*2),t.fill()}const e=new re(s);return e.wrapS=e.wrapT=Fe,e.colorSpace=$t,e}function P1(){const t=document.createElement("canvas"),e=document.createElement("canvas");t.width=e.width=512,t.height=e.height=512;const n=t.getContext("2d"),i=e.getContext("2d");n.fillStyle="#9a8e7a",n.fillRect(0,0,512,512),i.fillStyle="#404040",i.fillRect(0,0,512,512);const r=16,a=12,o=512/r,c=512/a;for(let u=0;u<r;u++){const p=u%2*(c*.5);for(let d=-1;d<=a;d++){const g=d*c+p+2,_=u*o+2,f=192+(u*37+d*53)%36-18;n.fillStyle=`rgb(${f+12}, ${f+4}, ${f-12})`,n.fillRect(g,_,c-4,o-4),i.fillStyle=`rgb(${180+(u*19+d*29)%45}, ${180+(u*19+d*29)%45}, ${180+(u*19+d*29)%45})`,i.fillRect(g+1,_+1,c-6,o-6)}}const l=new re(t);l.wrapS=l.wrapT=Fe,l.repeat.set(18,18),l.colorSpace=$t,l.anisotropy=8;const h=new re(e);return h.wrapS=h.wrapT=Fe,h.repeat.set(18,18),{map:l,bumpMap:h}}function I1(s="#e6dcc8",t="#593e28",e="#ffd984"){const{canvas:n,ctx:i}=Pe(512,512);i.fillStyle=s,i.fillRect(0,0,512,340),i.fillStyle="#bfb4a0",i.fillRect(0,340,512,172),i.strokeStyle="rgba(90, 82, 70, 0.45)",i.lineWidth=3;for(let c=368;c<512;c+=36)i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.stroke();i.fillStyle=t,i.fillRect(0,0,512,18),i.fillRect(0,168,512,16),i.fillRect(0,332,512,18),[0,165,335,494].forEach(c=>i.fillRect(c,0,18,340)),i.strokeStyle=t,i.lineWidth=10,i.beginPath(),i.moveTo(18,18),i.lineTo(165,168),i.moveTo(494,18),i.lineTo(353,168),i.stroke();const r=[86,256,424];[68,224].forEach(c=>{r.forEach(l=>{i.fillStyle=t,i.fillRect(l-34,c-6,68,86);const h=i.createLinearGradient(l,c,l,c+74);h.addColorStop(0,"#6a87a8"),h.addColorStop(.55,e),h.addColorStop(1,"#f0a848"),i.fillStyle=h,i.fillRect(l-26,c+2,52,70),i.fillStyle=t,i.fillRect(l-2,c+2,4,70),i.fillRect(l-26,c+35,52,4),i.fillStyle="#d4c8b2",i.fillRect(l-38,c+76,76,8),i.fillStyle="#5c381f",i.fillRect(l-34,c+80,68,12),i.fillStyle="#3c8c42";for(let u=-26;u<=26;u+=13)i.beginPath(),i.arc(l+u,c+78,7,0,Math.PI*2),i.fill();["#f43f5e","#fbbf24","#f472b6"].forEach((u,p)=>{i.fillStyle=u,i.beginPath(),i.arc(l-20+p*20,c+76,4.5,0,Math.PI*2),i.fill()})})}),i.fillStyle=t,i.fillRect(216,392,80,120),i.fillStyle="#422c1b",i.fillRect(224,400,64,112),i.fillStyle="#e6b84c",i.beginPath(),i.arc(274,460,5,0,Math.PI*2),i.fill(),[92,420].forEach(c=>{i.fillStyle=t,i.fillRect(c-44,396,88,72),i.fillStyle=e,i.fillRect(c-36,404,72,56),i.fillStyle=t,i.fillRect(c-2,404,4,56)});const o=new re(n);return o.colorSpace=$t,o}function L1(s="#9e4738",t="#733024"){const{canvas:e,ctx:n}=Pe(256,256);n.fillStyle=s,n.fillRect(0,0,256,256);for(let r=0;r<256;r+=22){n.fillStyle=t,n.fillRect(0,r,256,4);for(let a=r%44===0?0:12;a<256;a+=24)n.strokeStyle="rgba(0,0,0,0.22)",n.lineWidth=2,n.beginPath(),n.arc(a+12,r+10,11,0,Math.PI),n.stroke()}const i=new re(e);return i.wrapS=i.wrapT=Fe,i.repeat.set(3,2),i.colorSpace=$t,i}function Dg({skinTone:s="#fde4cf",eyeColor:t="#f5b82e",hairColor:e="#e4e8f0"}){const{canvas:n,ctx:i}=Pe(1024,1024,512),r=i.createLinearGradient(0,260,0,780);r.addColorStop(0,s),r.addColorStop(.7,s),r.addColorStop(1,"#ecc0a8"),i.fillStyle=r,i.fillRect(0,0,1024,1024),[412,612].forEach(o=>{const c=i.createRadialGradient(o,608,6,o,608,56);c.addColorStop(0,"rgba(255, 118, 128, 0.34)"),c.addColorStop(1,"rgba(255, 118, 128, 0)"),i.fillStyle=c,i.beginPath(),i.ellipse(o,608,36,52,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255, 110, 125, 0.24)",i.lineWidth=3;for(let l=-1;l<=1;l++)i.beginPath(),i.moveTo(o+l*11-5,616),i.lineTo(o+l*11+5,598),i.stroke()}),[444,580].forEach((o,c)=>{const l=c===0?-1:1;i.fillStyle="rgba(130, 74, 78, 0.20)",i.beginPath(),i.ellipse(o,496,36,52,0,Math.PI,Math.PI*2),i.fill();const h=i.createLinearGradient(o,476,o,594);h.addColorStop(0,"#cfd4e6"),h.addColorStop(.28,"#f8f9ff"),h.addColorStop(1,"#ffffff"),i.fillStyle=h,i.beginPath(),i.ellipse(o,534,33,60,0,0,Math.PI*2),i.fill();const u=i.createLinearGradient(o,480,o,590);u.addColorStop(0,"#0e1022"),u.addColorStop(.22,"#241c38"),u.addColorStop(.48,t),u.addColorStop(.76,t),u.addColorStop(.92,"#fff5c8"),u.addColorStop(1,"#ffffff"),i.fillStyle=u,i.beginPath(),i.ellipse(o,536,24.5,49,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(15, 12, 28, 0.55)",i.lineWidth=4,i.beginPath(),i.ellipse(o,536,24.5,49,0,0,Math.PI*2),i.stroke(),i.fillStyle="#0c0c1a",i.beginPath(),i.ellipse(o,533,10.5,22,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255, 255, 248, 0.88)",i.lineWidth=6.5,i.beginPath(),i.arc(o,544,17,.22,Math.PI-.22),i.stroke(),i.fillStyle="#ffffff",i.beginPath(),i.ellipse(o-9.5,506,8.2,13.5,-.15,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(o+9.5,554,4.4,7.2,0,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(o+7,496,3.2,4.8,0,0,Math.PI*2),i.fill(),i.strokeStyle="#181118",i.lineWidth=13.5,i.lineCap="round",i.beginPath(),i.moveTo(o-33,514+l*4),i.quadraticCurveTo(o,456,o+33,514-l*4),i.stroke(),i.lineWidth=8.5,i.beginPath(),i.moveTo(o+l*30,508),i.lineTo(o+l*41,494),i.stroke(),i.strokeStyle="rgba(42, 26, 34, 0.52)",i.lineWidth=4.2,i.beginPath(),i.moveTo(o-22,586),i.quadraticCurveTo(o,598,o+22,586),i.stroke(),i.strokeStyle="rgba(104, 62, 54, 0.58)",i.lineWidth=4,i.beginPath(),i.moveTo(o-26,466),i.quadraticCurveTo(o,444,o+26,466),i.stroke(),i.strokeStyle=e==="#e4e8f0"?"#707486":e,i.lineWidth=7.2,i.beginPath(),i.moveTo(o-27,428-l*6),i.quadraticCurveTo(o,412,o+27,428+l*6),i.stroke()}),i.fillStyle="rgba(175, 112, 88, 0.36)",i.beginPath(),i.ellipse(515,598,3.6,8.5,.15,0,Math.PI*2),i.fill(),i.fillStyle="rgba(255, 250, 245, 0.55)",i.beginPath(),i.ellipse(509,593,2.5,6.5,0,0,Math.PI*2),i.fill(),i.fillStyle="rgba(218, 118, 118, 0.34)",i.beginPath(),i.ellipse(512,656,17,10,0,0,Math.PI*2),i.fill(),i.strokeStyle="#9c4a46",i.lineWidth=5.5,i.lineCap="round",i.beginPath(),i.moveTo(492,648),i.quadraticCurveTo(512,664,532,648),i.stroke(),i.fillStyle="rgba(255, 245, 245, 0.65)",i.beginPath(),i.ellipse(512,659,6,3.5,0,0,Math.PI*2),i.fill();const a=new re(n);return a.colorSpace=$t,a.anisotropy=8,a}let Ug;function N1(){return Ug??(Ug=new Promise(s=>{const t=new Image;t.crossOrigin="anonymous",t.onload=()=>{const e=[],n=t.width/5,i=Math.floor(t.height*.74),r=Math.floor(t.height*.08);for(let a=0;a<5;a++){const o=document.createElement("canvas"),c=192;o.width=c,o.height=c;const l=o.getContext("2d"),h=Math.floor(a*n+n*.06),u=Math.floor(n*.88);l.drawImage(t,h,r,u,i,16,8,c-32,c-16);const p=l.getImageData(0,0,c,c),d=p.data;for(let _=0;_<d.length;_+=4){const f=d[_],m=d[_+1],y=d[_+2],v=Math.max(f,m,y),x=Math.min(f,m,y),S=v-x,M=.299*f+.587*m+.114*y,T=Math.max(M-40,S*1.45-16),C=Math.max(0,Math.min(1,T/38)),E=_/4%c,w=Math.floor(_/4/c),D=(E-c/2)/(c*.48),H=(w-c/2)/(c*.48),z=Math.max(0,Math.min(1,(1-Math.hypot(D,H))*3.8));d[_+3]=Math.round(C*z*255)}l.putImageData(p,0,0);const g=new re(o);g.colorSpace=$t,e.push(g)}s(e)},t.onerror=()=>s([]),t.src="./assets/stones/bo_5_vien_da_ngu_hanh.jpg"}))}function D1(s="#5d3e24",t="#7c5534",e="#3a2414"){const i=document.createElement("canvas"),r=document.createElement("canvas");i.width=r.width=512,i.height=r.height=512;const a=i.getContext("2d"),o=r.getContext("2d");a.fillStyle=s,a.fillRect(0,0,512,512),o.fillStyle="#808080",o.fillRect(0,0,512,512);const c=12,l=512/c;for(let p=0;p<c;p++){const d=p*l,g=a.createLinearGradient(0,d,0,d+l);g.addColorStop(0,e),g.addColorStop(.28,t),g.addColorStop(.55,s),g.addColorStop(.88,e),a.fillStyle=g,a.fillRect(0,d,512,l);const _=o.createLinearGradient(0,d,0,d+l);_.addColorStop(0,"#181818"),_.addColorStop(.32,"#f0f0f0"),_.addColorStop(.62,"#a8a8a8"),_.addColorStop(1,"#181818"),o.fillStyle=_,o.fillRect(0,d,512,l)}for(let p=0;p<2200;p++){const d=Math.random()*512,g=Math.random()*512,_=1+Math.random()*2.8;a.fillStyle=p%3===0?"rgba(42,24,12,0.35)":p%3===1?"rgba(155,112,72,0.28)":"rgba(92,118,58,0.16)",a.beginPath(),a.arc(d,g,_,0,Math.PI*2),a.fill()}const h=new re(i);h.wrapS=h.wrapT=Fe,h.colorSpace=$t,h.anisotropy=4;const u=new re(r);return u.wrapS=u.wrapT=Fe,{map:h,bumpMap:u}}function U1(s="rice"){const{canvas:t,ctx:e}=Pe(256,256);e.clearRect(0,0,256,256);const n=(a,o,c,l,h,u,p,d)=>{e.strokeStyle=d,e.lineWidth=p,e.lineCap="round",e.beginPath(),e.moveTo(a,o),e.quadraticCurveTo(c,l,h,u),e.stroke()},i=(a,o,c,l,h,u)=>{e.save(),e.translate(a,o),e.rotate(h),e.fillStyle=u,e.beginPath(),e.ellipse(0,0,c,l,0,0,Math.PI*2),e.fill(),e.restore()};if(s==="rice"||s==="wheat")for(let a=0;a<24;a++){const o=50+a/23*156,c=(o-128)*.72+(a%3-1)*18,l=26+a%4*14;n(o,252,o+c*.4,145,o+c,l+22,4.5,a%3===0?"#659632":"#c8a832"),e.fillStyle=a%2===0?"#f6c83b":"#eab308";for(let h=0;h<6;h++){const u=h/5,p=o+c*(.72+u*.34),d=l+12+u*28;e.beginPath(),e.ellipse(p,d,5.5,9.5,c>0?.55:-.55,0,Math.PI*2),e.fill()}}else if(s==="sunflower")[[78,72,34],[134,52,40],[186,84,32]].forEach(([o,c,l])=>{n(o,252,o+8,175,o,c+10,9,"#2e7d32"),i(o-24,168,28,13,-.45,"#3da342"),i(o+24,195,26,12,.5,"#2e7d32");for(let h=0;h<16;h++){const u=h/16*Math.PI*2;i(o+Math.cos(u)*l,c+Math.sin(u)*l,13,6,u,h%2===0?"#facc15":"#eab308")}e.fillStyle="#4a2511",e.beginPath(),e.arc(o,c,l*.56,0,Math.PI*2),e.fill()});else if(s==="lavender")for(let a=0;a<20;a++){const o=42+a/19*172,c=(o-128)*.35,l=34+a%4*18;n(o,252,o+c*.4,165,o+c,l+35,4,"#3e7c4c");for(let h=0;h<7;h++)e.fillStyle=h%2===0?"#9333ea":"#c084fc",e.beginPath(),e.ellipse(o+c*(.75+h*.04)+(h%2*6-3),l+h*10,6.5,5,0,0,Math.PI*2),e.fill()}else if(s==="rose"||s==="tulip"||s==="daisy"){const a=s==="rose"?"#e11d48":s==="tulip"?"#f43f5e":"#ffffff",o=s==="rose"?"#fb7185":s==="tulip"?"#facc15":"#fef08a";for(let c=0;c<16;c++){const l=38+c/15*180,h=58+c%3*32;n(l,252,l+(c%2?10:-10),180,l,h+12,4.5,"#2d7a36"),i(l-14,h+62,16,8,-.5,"#399e44"),i(l+14,h+80,16,8,.5,"#2d7a36"),e.fillStyle=c%2===0?a:o,e.beginPath(),e.arc(l,h,15,0,Math.PI*2),e.fill(),e.fillStyle=s==="daisy"?"#f59e0b":"#ffe4e6",e.beginPath(),e.arc(l,h,6,0,Math.PI*2),e.fill()}}else if(s==="tomato"||s==="cucumber"||s==="grape"){e.strokeStyle="#9e7540",e.lineWidth=8,e.beginPath(),e.moveTo(64,254),e.lineTo(118,22),e.moveTo(192,254),e.lineTo(138,22),e.moveTo(46,118),e.lineTo(210,118),e.stroke();for(let a=0;a<36;a++){const o=48+Math.random()*160,c=45+Math.random()*185;i(o,c,18+Math.random()*10,11+Math.random()*6,Math.random()*Math.PI,a%2===0?"#277a32":"#43a847")}for(let a=0;a<14;a++){const o=58+a%5*34+a%2*8,c=62+Math.floor(a/5)*56+a%3*8;if(s==="tomato")e.fillStyle="#ef4444",e.beginPath(),e.arc(o,c,13,0,Math.PI*2),e.fill(),e.fillStyle="#fca5a5",e.beginPath(),e.arc(o-4,c-4,4,0,Math.PI*2),e.fill();else if(s==="cucumber")i(o,c,8,22,.25,"#16a34a"),i(o-2,c-4,3,14,.25,"#86efac");else for(let l=0;l<6;l++)e.fillStyle=l%2===0?"#7e22ce":"#a855f7",e.beginPath(),e.arc(o+(l%3-1)*7,c+Math.floor(l/3)*9,6.5,0,Math.PI*2),e.fill()}}else{const a=s==="carrot",o=s==="radish",c=s==="strawberry",l=s==="pumpkin",h=s==="watermelon";for(let u=0;u<28;u++){const p=40+u/27*176,d=l||h?115+u%3*20:62+u%4*20;n(p,238,p+(p-128)*.35,160,p+(p-128)*.55,d,6,u%2===0?"#2e8a38":"#4cc452"),i(p+(p-128)*.42,d+12,18,10,(p-128)*.01,"#3da846")}if(a||o)[74,128,182].forEach(u=>{e.fillStyle=a?"#f97316":"#f8fafc",e.beginPath(),e.moveTo(u-14,212),e.lineTo(u+14,212),e.lineTo(u,254),e.closePath(),e.fill()});else if(c)for(let u=0;u<12;u++){const p=54+u%4*48+u%2*10,d=152+Math.floor(u/4)*32;e.fillStyle="#e11d48",e.beginPath(),e.ellipse(p,d,9,12,0,0,Math.PI*2),e.fill()}else l||h?[82,174].forEach(u=>{e.fillStyle=l?"#ea580c":"#15803d",e.beginPath(),e.ellipse(u,216,36,26,0,0,Math.PI*2),e.fill(),e.strokeStyle=l?"#9a3412":"#052e16",e.lineWidth=4,e.beginPath(),e.ellipse(u,216,18,25,0,0,Math.PI*2),e.stroke()}):[76,128,180].forEach(u=>{e.fillStyle="#c49250",e.beginPath(),e.ellipse(u,228,22,15,.2,0,Math.PI*2),e.fill()})}const r=new re(t);return r.colorSpace=$t,r}const gi=Math.PI*2,ei=(s,t=.08,e=.62)=>new Lt({color:s,metalness:t,roughness:e});function Ue(s,t,e,n,i,r){const a=new P(t,e);return a.position.set(n,i,r),a.castShadow=a.receiveShadow=!0,s.add(a),a}function xe(s,t,e,n,i,r,a,o){return Ue(s,new ie(e,n,i),t,r,a,o)}function Un(s,t,e,...n){return Ue(s,new an(n.map(([i,r])=>new Z(i,r)),64),t,0,e,0)}let _r;function lh(s,t,e=.45){if(!_r){const i=document.createElement("canvas");i.width=i.height=96;const r=i.getContext("2d"),a=r.createRadialGradient(48,48,0,48,48,48);a.addColorStop(0,"#ffffff"),a.addColorStop(.42,"#ffffffba"),a.addColorStop(1,"#ffffff00"),r.fillStyle=a,r.fillRect(0,0,96,96),_r=new re(i),_r.userData.shared=!0}const n=new P(new ve(s,t),new se({map:_r,color:2827329,transparent:!0,depthWrite:!1,opacity:e,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));return n.rotation.x=-Math.PI/2,n.position.y=.04,n}function F1(){const s=[],t=[],e=new Nt;function n(o,c,l,h,u,p,d=1){e.setHex(u).multiplyScalar(d);for(const[g,_]of[o,c,l,o,l,h])s.push(Math.sin(g)*_,p,Math.cos(g)*_),t.push(e.r,e.g,e.b)}const i=[7.4,10.5,17,24,33,42];for(let o=0;o<29;o++){const c=6.9+o*1.31,l=Math.ceil(c/5)*16;for(let h=0;h<l;h++){const u=gi*(h+o%2*.5)/l,p=u+gi/l-.016/c,d=o%3===0?11123658:o%3===1?14076861:15260874;n([u,c],[u,c+1.301],[p,c+1.301],[p,c],d,.007,.91+.085*Math.sin(o*17+h*4.71))}}for(const o of i){for(let c=0;c<144;c++){const l=c*gi/144,h=(c+1)*gi/144;for(const[u,p,d]of[[-.33,.66,3232627],[-.36,.083,16764787],[.28,.083,16764787]])n([l,o+u],[l,o+u+p],[h,o+u+p],[h,o+u],d,.014);c%3===0&&n([l-.024,o],[l,o+.24],[l+.024,o],[l,o-.24],16372354,.019)}if(!(o<10))for(let c=0;c<32;c++){const l=c*gi/32,h=c%4===0?3.5:c%2===0?2.1:1.3;n([l-.041,o+.32],[l,o+h],[l+.041,o+.32],[l,o+.62],12618823,.018),n([l-.027,o+.5],[l,o+h*.86],[l+.027,o+.5],[l,o+.75],16768926,.021)}}const r=new be;r.setAttribute("position",new qt(s,3)),r.setAttribute("color",new qt(t,3)),r.computeVertexNormals();const a=new P(r,new Lt({vertexColors:!0,roughness:.64,side:oe}));return a.receiveShadow=!0,a}function O1(s,t,e){const n=ei(2640490),i=ei(1148562,.28,.32),r=new Lt({color:8646399,emissive:3578582,emissiveIntensity:.44,roughness:.13});Un(s,n,0,[7.34,0],[7.28,.19],[6.94,.26],[6.8,.88],[6.96,1.03],[6.36,1.1]),Un(s,t,0,[7.4,0],[7.4,.12],[7.3,.19],[7.05,.26],[7.05,.35],[6.84,.39]),Un(s,e,0,[7.09,.31],[7.1,.38],[6.82,.44]),Un(s,t,0,[6.86,.86],[7.1,.97],[7.1,1.08],[6.53,1.14]),Un(s,e,0,[7.14,.93],[7.13,1.01],[7.08,1.03]),Un(s,n,0,[2.22,1],[2.2,1.42],[1.25,1.85],[.87,3.7],[2.1,4.35]),Un(s,e,0,[2.33,1.33],[2.35,1.5],[1.1,2.04],[1.04,2.28]),Un(s,i,0,[1.35,3.56],[2.48,4.2],[2.69,4.47],[2.72,4.71]),Un(s,e,0,[2.65,4.58],[2.89,4.72],[2.89,4.84],[2.33,4.84]);const a=lh(19,19,.7);s.add(a);for(let _=0;_<48;_++){const f=_*gi/48,m=Ue(s,new le(.28),_%2?e:i,Math.sin(f)*6.94,.65,Math.cos(f)*6.94);m.rotation.y=f,m.scale.set(1.34,.93,.46)}const o=[],c=9.81,l=1.52,h=4.81-1.09,u=(l+Math.sqrt(l*l+2*c*h))/c;for(let _=0;_<10;_++){const f=(_+.35)*gi/10,m=(M,T=new R)=>{const C=M*u,E=2.67+2.86*M;return T.set(Math.cos(f)*E,4.81+l*C-.5*c*C*C,Math.sin(f)*E)};o.push(m);const y=new Mn(Array.from({length:12},(M,T)=>m(T/11)));Ue(s,new rn(y,14,.062,5,!1),r,0,0,0);const v=m(1),x=Ue(s,new Jt(.35,.034,5,16),r,v.x,1.11,v.z);x.rotation.x=Math.PI/2;const S=Ue(s,new At(.08,.14,2.18,6),e,1.2*Math.cos(f),2.84,1.2*Math.sin(f));S.rotation.z=Math.cos(f)*.21,S.rotation.x=-Math.sin(f)*.21}const p=new Uo(new le(.055),new se({color:14023935}),100);p.frustumCulled=!1,s.add(p);const d=new he,g=new R;return _=>{o.forEach((f,m)=>{for(let y=0;y<10;y++){const v=(y*.1+_/u+m*.397)%1,x=f(v,g);x.x+=Math.sin(y*7+m)*.13,x.z+=Math.cos(y*4+m)*.14,d.makeScale(.67,.9+v*1.5,.67).setPosition(x),p.setMatrixAt(m*10+y,d)}}),p.instanceMatrix.needsUpdate=!0}}function B1(s){return new tn({uniforms:{time:s,tint:{value:new Nt},charge:{value:0}},vertexShader:`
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
      }`})}function Fg(s,t,e){const n=new At(.01,1,1,4,3,!0,Math.PI/4),{position:i,uv:r}=n.attributes;for(let a=0;a<i.count;a++){const o=i.getY(a)+.5,c=Math.sign(i.getX(a)),l=Math.sign(i.getZ(a));i.setXYZ(a,c*s*(.56-.35*o),t*(o-.5-.1*Math.sin(o*Math.PI)),l*e*.56*(1-o)),r.setX(a,r.getX(a)*4)}return n.computeVertexNormals(),n}function z1(s,t,e,n){const i=ei(n),r=ei(16773055),a=ei(15097395),o=Ue(s,Fg(4.8,1.42,3.15),i,0,3.86,0);o.material.side=oe,xe(s,e,2.2,.13,.15,0,4.56,0),xe(s,t,5.32,.16,3.42,0,3.13,0);for(let c=-6;c<=6;c++){const l=Ue(s,new At(.19,.19,.09,10),c%2?r:i,c*.4,3,1.7);l.rotation.x=Math.PI/2}for(const c of[-1,1]){xe(s,e,4.78,.1,.1,0,1.1,c*.87);for(const l of[-.7,.7]){const h=Ue(s,new ce(.21,8,6),r,c*2.3,2.74,l);h.scale.y=1.38,xe(s,e,.18,.12,.18,c*2.3,2.43,l)}for(let l=0;l<6;l++)Ue(s,new ce(.175,6,5),l%2?a:e,c*(.3+l%3*.37),1.31,Math.floor(l/3)*.35)}s.add(lh(7,5)),$n(s)}function k1(s,t,e,n,i){const r=ei(2184563,.42,.15);r.emissive.setHex(1391440);const a=ei(4618315),o=ei(15100288);for(const c of[4.6,9.2])for(const l of[-1,1]){xe(s,e,20.7,.38,.46,0,c-.14,l*8.1),xe(s,t,20.85,.11,.49,0,c+.08,l*8.12),xe(s,e,.48,.38,16.15,l*10.05,c-.14,0),xe(s,t,.49,.11,16.24,l*10.08,c+.08,0);for(const h of[-7.5,6.65]){const u=c-2.48,p=8.07*l;xe(s,e,2.45,2.64,.21,h,u,p),xe(s,r,2.17,2.33,.11,h,u,p+l*.11),xe(s,i,2.96,.19,.48,h,u-1.27,p),xe(s,n,3.22,.22,.8,h,u+1.4,p).rotation.x=l*.19;for(const d of[-1,1])xe(s,n,.58,2.37,.17,h+d*1.56,u,p),xe(s,t,.065,2.3,.08,h+d*.36,u,p+l*.19);xe(s,t,2.21,.065,.08,h,u+.43,p+l*.19),xe(s,e,2.2,.35,.61,h,u-1.17,p+l*.32);for(let d=-3;d<=3;d++)Ue(s,new Ur(.234),a,h+d*.28,u-.92,p+l*.35),Ue(s,new Ur(.124),o,h+d*.29,u-.77+Math.sin(d)*.07,p+l*.51)}}for(const c of[-3.6,.4])for(const l of[.22,3.97])Ue(s,new At(.48,.52,.32,12),i,c,l,9.5),Ue(s,new At(.44,.44,.11,12),t,c,l+.21,9.5);for(const c of[-9.2,9.2])for(const l of[-7.2,7.2])Ue(s,new At(1.22,1.06,1.05,8),i,c,9.57,l),Ue(s,new At(1.52,1.55,.15,8),t,c,10.02,l);xe(s,t,6.61,.16,3.8,-1.6,4.31,9.04),xe(s,n,6.68,.1,3.85,-1.6,4.23,9.04)}function Og(s,t,e,n,i,r){const a=new He;a.moveTo(-1.45,0),a.lineTo(1.45,0),a.lineTo(1.45,3.4),a.absarc(0,3.4,1.45,0,Math.PI,!1),a.closePath();const o=new Us(a,8),c=o.attributes.uv;for(let u=0;u<c.count;++u)c.setXY(u,c.getX(u)/2.9+.5,c.getY(u)/4.85);const l=new Lt({color:7837139,map:e,roughness:.26,emissive:16763512,emissiveMap:e,emissiveIntensity:.28});function h(u,p,d,g,_){const f=new Ot;f.position.set(u,0,p),f.rotation.y=d,s.add(f);const m=g/_;for(const y of t)xe(f,i,g,.65,.54,0,y+.06,.19),xe(f,r,g,.14,.68,0,y+.37,.24);for(let y=0;y<=_;++y){const v=y*m-g/2;if(xe(f,n,.74,t[2]-t[0],.68,v,(t[2]+t[0])/2,.21),xe(f,r,1.02,.42,.96,v,t[2]-.48,.25),y===_)break;const x=v+m/2;for(const S of t.slice(0,2)){const M=S+1.24;Ue(f,o,i,x,M-.1,.07).scale.set(1.22,1.1,1),Ue(f,o,l,x,M,.13),xe(f,r,.1,4.78,.12,x,M+2.39,.2),xe(f,r,2.94,.1,.12,x,M+3.24,.2),xe(f,n,3.9,.34,.82,x,M-.17,.24)}}}for(const u of[-1,1]){h(u*41.5,24.8,0,37,6),h(u*41.5,-24.8,Math.PI,37,6),h(u*64.2,0,u*Math.PI/2,40,6);const p=xe(s,i,3.2,11.5,.22,u*18.5,12.3,25);xe(s,r,3.38,.28,.32,p.position.x,6.6,25),Ue(s,new le(1.35),r,p.position.x,13,25.15).scale.set(.86,2,.25)}xe(s,i,14,5.8,.32,0,15.5,24.95),xe(s,r,14.3,.24,.52,0,12.57,25.05);for(let u=-2;u<=2;u++)Ue(s,new le(1.12),r,u*2.45,15.5,25.15).scale.set(.88,2.15-Math.abs(u)*.57,.36)}let ba=null,Ta=null;function hh(s){const{canvas:t,ctx:e}=Pe(256,1),n=e.createLinearGradient(0,0,256,0);s.forEach(([r,a])=>n.addColorStop(r,a)),e.fillStyle=n,e.fillRect(0,0,256,1);const i=new re(t);return i.minFilter=pn,i.magFilter=pn,i.generateMipmaps=!1,i}function Bg(){return ba||(ba=hh([[0,"#6a6d85"],[.36,"#767a96"],[.44,"#c7cad8"],[.74,"#eceef5"],[.82,"#ffffff"],[1,"#ffffff"]])),ba}function zg(){return Ta||(Ta=hh([[0,"#d89b8d"],[.34,"#e3ad9e"],[.44,"#f8dfd4"],[.84,"#fff7f2"],[1,"#ffffff"]])),Ta}function un({color:s=16777215,map:t=null,bumpMap:e=null,bumpScale:n=.04,isSkin:i=!1,isHair:r=!1,isMetal:a=!1,rimColor:o=16774097,rimStrength:c=.42,emissive:l=0,emissiveIntensity:h=0,side:u=zn,transparent:p=!1,opacity:d=1}){if(a)return new Lt({color:s,map:t,bumpMap:e,bumpScale:n,roughness:.24,metalness:.88,emissive:l,emissiveIntensity:h,side:u,transparent:p,opacity:d});const g=new zf({color:s,map:t,bumpMap:e,bumpScale:n,gradientMap:i?zg():Bg(),emissive:l,emissiveIntensity:h,side:u,transparent:p,opacity:d}),_=new Nt(o);return g.customProgramCacheKey=()=>"anime_toon_rim_v1",g.onBeforeCompile=f=>{f.uniforms.uAnimeRimColor={value:_},f.uniforms.uAnimeRimStrength={value:c},f.uniforms.uIsHair={value:r?1:0},f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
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
        #include <dithering_fragment>`)},g}const fl=new Map;function Xe(s,t=.0085,e=2497828){t=t<.006?.0035:.0055;const n=`${e}_${t.toFixed(4)}`;let i=fl.get(n);i||(i=new se({color:e,side:Ye}),i.customProgramCacheKey=()=>"anime_outline_v2",i.onBeforeCompile=a=>{a.uniforms.uOutlineThick={value:t},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uOutlineThick;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += normal * uOutlineThick;`)},fl.set(n,i));const r=new P(s.geometry,i);return r.name="anime_outline",r.castShadow=!1,r.receiveShadow=!1,s.add(r),r}const Ea=new Map;function kg(s="#e4e8f0"){if(Ea.has(s))return Ea.get(s);const{canvas:t,ctx:e}=Pe(256,512),n=new Nt(s),i=n.clone().multiplyScalar(.76),r=n.clone().lerp(new Nt(16777215),.28),a=e.createLinearGradient(0,0,0,512);a.addColorStop(0,"#"+i.getHexString()),a.addColorStop(.28,"#"+n.getHexString()),a.addColorStop(.52,"#"+r.getHexString()),a.addColorStop(.78,"#"+n.getHexString()),a.addColorStop(1,"#"+i.getHexString()),e.fillStyle=a,e.fillRect(0,0,256,512);for(let l=0;l<256;l+=3){const h=Math.sin(l*.42)*.5+.5;e.fillStyle=h>.55?"rgba(255,255,255,0.14)":"rgba(20,16,32,0.10)",e.fillRect(l,0,1.8,512)}const o=e.createLinearGradient(0,165,0,245);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0.34)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.fillRect(0,165,256,80);const c=new re(t);return c.colorSpace=$t,c.wrapS=c.wrapT=Fe,Ea.set(s,c),c}const Ca=new Map;function dl(s,t=15251784,e=1973030,n="geometric"){const i=`${s}_${t}_${e}_${n}`;if(Ca.has(i))return Ca.get(i);const{canvas:r,ctx:a}=Pe(512,512),o=new Nt(s),c=o.clone().multiplyScalar(.68),l=new Nt(t),h=new Nt(e),u=a.createLinearGradient(0,0,0,512);u.addColorStop(0,"#"+o.getHexString()),u.addColorStop(.65,"#"+o.clone().multiplyScalar(.88).getHexString()),u.addColorStop(1,"#"+c.getHexString()),a.fillStyle=u,a.fillRect(0,0,512,512),a.strokeStyle="rgba(255,255,255,0.06)",a.lineWidth=1;for(let d=0;d<512;d+=8)a.beginPath(),a.moveTo(0,d),a.lineTo(512,d),a.stroke(),a.beginPath(),a.moveTo(d,0),a.lineTo(d,512),a.stroke();if(a.strokeStyle="rgba(255, 245, 205, 0.30)",a.lineWidth=2.6,n==="botanical")for(let d=40;d<420;d+=72){a.beginPath();for(let g=0;g<=512;g+=16){const _=d+Math.sin(g*.04)*16;g===0?a.moveTo(g,_):a.lineTo(g,_)}a.stroke();for(let g=32;g<512;g+=64)a.beginPath(),a.ellipse(g,d-10,12,5,-.5,0,Math.PI*2),a.stroke(),a.beginPath(),a.ellipse(g+18,d+10,12,5,.5,0,Math.PI*2),a.stroke()}else if(n==="wave")for(let d=32;d<430;d+=44){const g=Math.floor(d/44)%2*32;for(let _=-32;_<544;_+=64)[30,20,10].forEach(f=>{a.beginPath(),a.arc(_+g,d,f,Math.PI,Math.PI*2),a.stroke()})}else if(n==="flame")for(let d=80;d<430;d+=84)for(let g=32;g<512;g+=64)a.beginPath(),a.moveTo(g,d+24),a.quadraticCurveTo(g-22,d,g,d-30),a.quadraticCurveTo(g+22,d,g,d+24),a.stroke();else if(n==="tribal")for(let d=36;d<420;d+=56){a.beginPath();for(let g=0;g<=512;g+=32)a.lineTo(g,d+(g/32%2===0?-14:14));a.stroke(),a.fillStyle="#"+l.getHexString();for(let g=32;g<512;g+=64)a.fillRect(g-5,d-5,10,10)}else if(n==="royal")for(let d=64;d<420;d+=96)for(let g=64;g<512;g+=96){a.beginPath(),a.arc(g,d,22,0,Math.PI*2),a.stroke();for(let _=0;_<8;_++){const f=_/8*Math.PI*2;a.beginPath(),a.moveTo(g+Math.cos(f)*14,d+Math.sin(f)*14),a.lineTo(g+Math.cos(f)*32,d+Math.sin(f)*32),a.stroke()}}else for(let d=32;d<440;d+=64)for(let g=32;g<512;g+=64)a.beginPath(),a.moveTo(g,d-22),a.lineTo(g+22,d),a.lineTo(g,d+22),a.lineTo(g-22,d),a.closePath(),a.stroke(),a.beginPath(),a.arc(g,d,5,0,Math.PI*2),a.stroke();a.fillStyle="#"+h.getHexString(),a.fillRect(0,444,512,68),a.fillStyle="#"+l.getHexString(),a.fillRect(0,434,512,12),a.fillRect(0,496,512,10),a.fillRect(0,12,512,8),a.strokeStyle="#"+l.getHexString(),a.lineWidth=3;for(let d=16;d<512;d+=32)a.beginPath(),a.arc(d,470,12,0,Math.PI*2),a.stroke();const p=new re(r);return p.colorSpace=$t,p.wrapS=p.wrapT=Fe,Ca.set(i,p),p}const Aa=new Map;function Hg(s=2893860,t=16106818){const e=`${s}_${t}`;if(Aa.has(e))return Aa.get(e);const{canvas:n,ctx:i}=Pe(256,512),r=new Nt(s),a=new Nt(t),o=i.createLinearGradient(0,0,256,0);o.addColorStop(0,"#"+r.clone().multiplyScalar(.65).getHexString()),o.addColorStop(.5,"#"+r.clone().lerp(new Nt(16777215),.18).getHexString()),o.addColorStop(1,"#"+r.clone().multiplyScalar(.65).getHexString()),i.fillStyle=o,i.fillRect(0,0,256,512),i.strokeStyle="rgba(255,255,255,0.12)",i.lineWidth=2;for(let l=0;l<512;l+=10){i.beginPath();for(let h=0;h<=256;h+=16){const u=l+Math.sin(h*.06+l*.04)*7;h===0?i.moveTo(h,u):i.lineTo(h,u)}i.stroke()}i.strokeStyle="#"+a.getHexString(),i.shadowColor="#"+a.getHexString(),i.shadowBlur=10,i.lineWidth=3.5,i.beginPath(),i.moveTo(128,24),i.lineTo(128,488),i.stroke();for(let l=64;l<460;l+=56)i.beginPath(),i.moveTo(128,l-16),i.lineTo(148,l),i.lineTo(128,l+16),i.lineTo(108,l),i.closePath(),i.stroke();const c=new re(n);return c.colorSpace=$t,c.wrapS=c.wrapT=Fe,Aa.set(e,c),c}const Zi=new Map;function Gg(s="#8c5e35",t="#59381d"){const e=`wood_${s}_${t}`;if(Zi.has(e))return Zi.get(e);const{canvas:n,ctx:i}=Pe(512,512);i.fillStyle=s,i.fillRect(0,0,512,512);const r=64;for(let o=0;o<8;o++){const c=o*r;i.fillStyle=o%2===0?"rgba(255,240,210,0.06)":"rgba(20,10,0,0.07)",i.fillRect(0,c,512,r);for(let h=0;h<16;h++){i.strokeStyle=h%2===0?"rgba(60,32,12,0.16)":"rgba(255,220,175,0.08)",i.lineWidth=1.4,i.beginPath();const u=c+4+h/16*(r-8);i.moveTo(0,u),i.bezierCurveTo(160,u+Math.sin(h+o)*3,350,u-Math.cos(h)*3,512,u),i.stroke()}i.fillStyle=t,i.fillRect(0,c,512,3);const l=o*173%420+40;i.fillRect(l,c,3,r)}const a=new re(n);return a.colorSpace=$t,a.wrapS=a.wrapT=Fe,Zi.set(e,a),a}function Vg(s="#ede5d5",t="#c5b89e",e="#d4a644"){const n=`tile_${s}_${t}_${e}`;if(Zi.has(n))return Zi.get(n);const{canvas:i,ctx:r}=Pe(512,512);r.fillStyle=s,r.fillRect(0,0,512,512);for(let o=0;o<512;o+=128)for(let c=0;c<512;c+=128)r.strokeStyle=t,r.lineWidth=4,r.strokeRect(c+2,o+2,124,124),r.fillStyle=e,r.beginPath(),r.moveTo(c+64,o+54),r.lineTo(c+74,o+64),r.lineTo(c+64,o+74),r.lineTo(c+54,o+64),r.closePath(),r.fill();const a=new re(i);return a.colorSpace=$t,a.wrapS=a.wrapT=Fe,Zi.set(n,a),a}function pl(s,t="",e="#f5c542"){const{canvas:n,ctx:i}=Pe(512,144);i.fillStyle="#121728",i.fillRect(0,0,512,144),i.strokeStyle=e,i.lineWidth=8,i.strokeRect(8,8,496,128),i.strokeStyle="rgba(255,255,255,0.28)",i.lineWidth=2,i.strokeRect(16,16,480,112),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff8e2",i.font='bold 28px "Segoe UI", system-ui, sans-serif',i.fillText(s,256,t?56:72,460),t&&(i.fillStyle=e,i.font='bold 20px "Segoe UI", system-ui, sans-serif',i.fillText(t,256,102,460));const r=new re(n);return r.colorSpace=$t,r}class H1{constructor(){this.reset()}reset(){this.solidBoxes=[],this.solidCylinders=[],this.walkSurfaces=[],this.basementCuts=[],this.roomZones=[]}addBox(t,e,n,i,r,a,o={}){this.solidBoxes.push({minX:Math.min(t,e),maxX:Math.max(t,e),minY:Math.min(n,i),maxY:Math.max(n,i),minZ:Math.min(r,a),maxZ:Math.max(r,a),blockCam:o.blockCam!==!1,tag:o.tag||"",dynamicState:o.dynamicState||null})}addBoxCenter(t,e,n,i,r,a,o={}){this.addBox(t-i/2,t+i/2,e-r/2,e+r/2,n-a/2,n+a/2,o)}addCylinder(t,e,n,i=-20,r=80){this.solidCylinders.push({x:t,z:e,r:n,minY:i,maxY:r})}addFloor(t,e,n,i,r,a=.42){const o=Math.min(t,e),c=Math.max(t,e),l=Math.min(n,i),h=Math.max(n,i);this.walkSurfaces.push({minX:o,maxX:c,minZ:l,maxZ:h,minY:r-a,maxY:r,thickness:a,getY:()=>r})}addRamp(t,e,n,i,r,a,o,c,l){const h=Math.min(t,e),u=Math.max(t,e),p=Math.min(n,i),d=Math.max(n,i),g=o-a||1;this.walkSurfaces.push({minX:h,maxX:u,minZ:p,maxZ:d,minY:Math.min(c,l)-.5,maxY:Math.max(c,l),thickness:.45,isStair:!0,getY:(_,f)=>{const y=Math.max(0,Math.min(1,((r==="x"?_:f)-a)/g));return c+(l-c)*y}})}addBasementCut(t,e,n,i,r=-6.5){this.basementCuts.push({minX:Math.min(t,e),maxX:Math.max(t,e),minZ:Math.min(n,i),maxZ:Math.max(n,i),minY:r})}addRoomZone({minX:t,maxX:e,minY:n,maxY:i,minZ:r,maxZ:a,building:o,floor:c,room:l,roomNumber:h=null}){this.roomZones.push({minX:Math.min(t,e),maxX:Math.max(t,e),minY:Math.min(n,i),maxY:Math.max(n,i),minZ:Math.min(r,a),maxZ:Math.max(r,a),building:o,floor:c,room:l,roomNumber:h})}mergeLocal(t,e=0,n=0,i=0){if(t){if(t.solidBoxes)for(const r of t.solidBoxes)this.addBox(r.minX+e,r.maxX+e,r.minY+n,r.maxY+n,r.minZ+i,r.maxZ+i,r);if(t.solidCylinders)for(const r of t.solidCylinders)this.addCylinder(r.x+e,r.z+i,r.r,r.minY+n,r.maxY+n);if(t.walkSurfaces)for(const r of t.walkSurfaces)if(r.type==="ramp"){const a=r.axis==="x"?r.axisStart+e:r.axisStart+i,o=r.axis==="x"?r.axisEnd+e:r.axisEnd+i;this.addRamp(r.minX+e,r.maxX+e,r.minZ+i,r.maxZ+i,r.axis,a,o,r.yStart+n,r.yEnd+n)}else this.addFloor(r.minX+e,r.maxX+e,r.minZ+i,r.maxZ+i,r.topY+n,r.thickness??.42);if(t.basementCuts)for(const r of t.basementCuts)this.addBasementCut(r.minX+e,r.maxX+e,r.minZ+i,r.maxZ+i,r.minY+n);if(t.roomZones)for(const r of t.roomZones)this.addRoomZone({minX:r.minX+e,maxX:r.maxX+e,minY:r.minY+n,maxY:r.maxY+n,minZ:r.minZ+i,maxZ:r.maxZ+i,building:r.building,floor:r.floor,room:r.room,roomNumber:r.roomNumber})}}getSupportHeight(t,e,n,i,r=.72){let a=!1,o=-999;for(let h=0;h<this.basementCuts.length;h++){const u=this.basementCuts[h];t>=u.minX&&t<=u.maxX&&e>=u.minZ&&e<=u.maxZ&&(a=!0,o=Math.max(o,u.minY))}let c=a&&n<i-.15?o:i;a&&n<=i+.35&&(c=o);const l=n+r;for(let h=0;h<this.walkSurfaces.length;h++){const u=this.walkSurfaces[h];if(t>=u.minX&&t<=u.maxX&&e>=u.minZ&&e<=u.maxZ){const p=u.getY(t,e);p<=l&&p>c&&(c=p)}}return c}getCeilingHeight(t,e,n){let i=1/0;for(let r=0;r<this.walkSurfaces.length;r++){const a=this.walkSurfaces[r];if(!a.isStair&&t>=a.minX&&t<=a.maxX&&e>=a.minZ&&e<=a.maxZ){const o=a.maxY-(a.thickness||.42);o>n+.8&&o<i&&(i=o)}}for(let r=0;r<this.solidBoxes.length;r++){const a=this.solidBoxes[r];a.dynamicState&&!a.dynamicState.enabled||t>=a.minX&&t<=a.maxX&&e>=a.minZ&&e<=a.maxZ&&a.minY>n+.8&&a.minY<i&&(i=a.minY)}return i}collidesHorizontal(t,e,n,i=.42,r=2.24,a=.56){const o=n+a,c=n+r;for(let l=0;l<this.solidBoxes.length;l++){const h=this.solidBoxes[l];if(h.dynamicState&&!h.dynamicState.enabled||c<=h.minY||o>=h.maxY)continue;const u=Math.max(h.minX,Math.min(t,h.maxX)),p=Math.max(h.minZ,Math.min(e,h.maxZ)),d=t-u,g=e-p;if(d*d+g*g<i*i)return!0}for(let l=0;l<this.solidCylinders.length;l++){const h=this.solidCylinders[l];if(c<=h.minY||o>=h.maxY)continue;const u=t-h.x,p=e-h.z,d=h.r+i;if(u*u+p*p<d*d)return!0}return!1}sweepFraction(t,e,n,i=null){const r=Math.max(1,Math.ceil(Math.hypot(e,n)/.25));for(let a=1;a<=r;a++){const o=t.x+e*a/r,c=t.z+n*a/r;if(i!=null&&i(o,c,t.y)||this.collidesHorizontal(o,c,t.y))return(a-1)/r}return 1}flyAndCollide(t,e,n,i,r,a=null){const o=Math.max(1,Math.ceil(Math.hypot(e,n,i)/.25));let c=!1;for(let l=0;l<o;l++){const h=t.x+e/o,u=t.z+i/o;!(a!=null&&a(h,u,t.y))&&!this.collidesHorizontal(h,u,t.y,.42,2.24,0)&&(t.x=h,t.z=u);const p=this.getSupportHeight(t.x,t.z,t.y,r(t.x,t.z),.3),d=this.getCeilingHeight(t.x,t.z,t.y),g=Math.min(190,d-2.24,t.y+n/o);if(n<0&&g<=p+.08){t.y=p,c=!0;break}const _=Math.max(p+.05,g);this.collidesHorizontal(t.x,t.z,_,.42,2.24,0)||(t.y=_)}return c}moveAndCollide({pos:t,velY:e,isGrounded:n,dx:i,dz:r,dt:a,getBaseTerrainY:o,extraBlockCheck:c=null,radius:l=.42,height:h=2.24}){const p=Math.hypot(i,r),d=Math.max(1,Math.ceil(p/.32)),g=i/d,_=r/d;let f=n;for(let S=0;S<d;S++){if(Math.abs(g)>1e-6){const M=t.x+g;c&&c(M,t.z,t.y)||this.collidesHorizontal(M,t.z,t.y,l,h)||(t.x=M)}if(Math.abs(_)>1e-6){const M=t.z+_;c&&c(t.x,M,t.y)||this.collidesHorizontal(t.x,M,t.y,l,h)||(t.z=M)}if(f&&d>1){const M=this.getSupportHeight(t.x,t.z,t.y,o(t.x,t.z)),T=M-t.y;T<-.36?f=!1:T<=.72&&(t.y=M)}}const m=o(t.x,t.z),y=this.getSupportHeight(t.x,t.z,t.y,m,.72),v=this.getCeilingHeight(t.x,t.z,t.y);let x=e;if(f&&t.y>y+.36&&(f=!1,x=Math.min(x,-.5)),!f)x-=26*a,x=Math.max(-42,x),t.y+=x*a,x>0&&t.y+h>v&&(t.y=Math.max(y,v-h),x=-.6),t.y<=y&&(t.y=y,x=0,f=!0);else{const S=y-t.y;Math.abs(S)<.04?t.y=y:t.y+=S*Math.min(1,a*18),x=0}return{velY:x,isGrounded:f,supportY:y}}getRoomAt(t,e,n){const i=e+.9;for(let r=0;r<this.roomZones.length;r++){const a=this.roomZones[r];if(t>=a.minX&&t<=a.maxX&&i>=a.minY&&i<=a.maxY&&n>=a.minZ&&n<=a.maxZ)return a}return null}clampCameraPosition(t,e){const n=e.clone(),i=this.getCeilingHeight(t.x,t.z,t.y-1.5);if(Number.isFinite(i)){const h=i-.52;n.y>h&&(n.y=Math.max(t.y-.35,h))}const r=new R().subVectors(n,t),a=r.length();if(a<.2)return n;const o=Math.max(16,Math.ceil(a/.4)),c=new R;let l=1;for(let h=1;h<=o;h++){const u=h/o;c.copy(t).addScaledVector(r,u);let p=!1;for(let d=0;d<this.solidBoxes.length;d++){const g=this.solidBoxes[d];if(g.blockCam&&!(g.dynamicState&&!g.dynamicState.enabled)&&c.x>=g.minX-.28&&c.x<=g.maxX+.28&&c.y>=g.minY-.22&&c.y<=g.maxY+.22&&c.z>=g.minZ-.28&&c.z<=g.maxZ+.28){p=!0;break}}if(!p){for(const d of this.solidCylinders)if(!(c.y<d.minY||c.y>d.maxY)&&(c.x-d.x)**2+(c.z-d.z)**2<(d.r+.14)**2){p=!0;break}}if(!p&&Number.isFinite(i))for(let d=0;d<this.walkSurfaces.length;d++){const g=this.walkSurfaces[d];if(!g.isStair&&c.x>=g.minX&&c.x<=g.maxX&&c.z>=g.minZ&&c.z<=g.maxZ&&c.y>=g.minY-.15&&c.y<=g.maxY+.15){p=!0;break}}if(p){l=Math.max(0,(h-1.2)/o);break}}return t.clone().addScaledVector(r,l)}}function Wg(){const s={solidBoxes:[],solidCylinders:[],walkSurfaces:[],basementCuts:[],roomZones:[]};return{data:s,addBox(t,e,n,i,r,a,o={}){s.solidBoxes.push({minX:Math.min(t,e),maxX:Math.max(t,e),minY:Math.min(n,i),maxY:Math.max(n,i),minZ:Math.min(r,a),maxZ:Math.max(r,a),blockCam:o.blockCam!==!1,tag:o.tag||"",dynamicState:o.dynamicState||null})},addBoxCenter(t,e,n,i,r,a,o={}){this.addBox(t-i/2,t+i/2,e-r/2,e+r/2,n-a/2,n+a/2,o)},addCylinder(t,e,n,i=-20,r=80){s.solidCylinders.push({x:t,z:e,r:n,minY:i,maxY:r})},addFloor(t,e,n,i,r,a=.42){s.walkSurfaces.push({type:"floor",minX:Math.min(t,e),maxX:Math.max(t,e),minZ:Math.min(n,i),maxZ:Math.max(n,i),topY:r,thickness:a})},addRamp(t,e,n,i,r,a,o,c,l){s.walkSurfaces.push({type:"ramp",minX:Math.min(t,e),maxX:Math.max(t,e),minZ:Math.min(n,i),maxZ:Math.max(n,i),axis:r,axisStart:a,axisEnd:o,yStart:c,yEnd:l})},addBasementCut(t,e,n,i,r=-6.5){s.basementCuts.push({minX:Math.min(t,e),maxX:Math.max(t,e),minZ:Math.min(n,i),maxZ:Math.max(n,i),minY:r})},addRoomZone(t){s.roomZones.push(t)}}}function G1(){const s=new Ot,t=[],e=[],n=[],i=Wg(),r=Pg(),a=Ig(),o=Lg(),c=Vg("#efe8da","#c9bca2","#e0b341");c.repeat.set(16,8);const l=Gg("#8a5a32","#523218");l.repeat.set(12,8);const h=Go("#ffffff","#ffe082","rgba(245,197,66,0)"),u=new Lt({color:15393749,roughness:.42,metalness:.06}),p=new Lt({color:16051938,roughness:.62,metalness:.04}),d=new Lt({color:14208182,roughness:.52,metalness:.05}),g=new Lt({map:c,roughness:.36,metalness:.08}),_=new Lt({map:l,roughness:.56,metalness:.05}),f=new Lt({map:r.map,bumpMap:r.bumpMap,bumpScale:.16,color:15656662,roughness:.42,metalness:.08}),m=new Lt({color:14141103,roughness:.52,metalness:.08}),y=new Lt({color:1919866,roughness:.34,metalness:.42}),v=new Lt({color:15054141,roughness:.22,metalness:.92}),x=new Lt({color:16771235,emissive:14261030,emissiveIntensity:.85,roughness:.2,metalness:.5}),S=new Lt({color:9311782,roughness:.82,metalness:.05}),M=new Lt({color:6043165,roughness:.68}),T=new Lt({color:10053949,roughness:.65}),C=new Lt({color:2513295,roughness:.6}),E=new Lt({color:12735608,roughness:.6}),w=new Lt({color:2062933,roughness:.6}),D=new bn({color:8246268,emissive:959977,emissiveIntensity:.6,roughness:.1,clearcoat:1,transparent:!0,opacity:.82}),H=new bn({color:14742270,roughness:.06,metalness:.05,transparent:!0,opacity:.34,clearcoat:1}),z=(F,B,V,q,$,b,O=p,U=!0)=>{const k=Math.abs(B-F),at=Math.abs(q-V),ct=Math.abs(b-$);if(k<.02||at<.02||ct<.02)return;const vt=(F+B)/2,Vt=(V+q)/2,Wt=($+b)/2,Bt=new P(new ie(k,at,ct),O);Bt.position.set(vt,Vt,Wt),Bt.receiveShadow=!0,s.add(Bt),i.addBox(F,B,V,q,$,b,{blockCam:U})},J=(F,B,V,q,$,b=4.6,O=4.6,U=p,k=.65)=>{const at=(F+B)/2,ct=at-b/2,vt=at+b/2,Vt=V-k/2,Wt=V+k/2;ct>F+.1&&z(F,ct,q,$,Vt,Wt,U),B>vt+.1&&z(vt,B,q,$,Vt,Wt,U),$>q+O+.1&&z(ct,vt,q+O,$,Vt,Wt,U);const Bt=new P(new ie(b+.5,.28,k+.22),v);Bt.position.set(at,q+O,V),[-1,1].forEach(Se=>{const we=new P(new ie(.24,O,k+.18),v);we.position.set(at+Se*(b/2+.12),q+O/2,V),s.add(we)}),s.add(Bt)},ot=(F,B,V,q=16770204)=>{const $=new Ot;$.position.set(F,B-1.05,V);const b=new P(new At(.06,.06,1.1,8),v);b.position.y=.55;const O=new P(new Jt(1.15,.07,8,22),v);O.rotation.x=Math.PI/2;const U=new P(new le(.32,1),new se({color:q}));U.position.y=-.1,$.add(b,O,U);for(let k=0;k<6;k++){const at=k/6*Math.PI*2,ct=new P(new ce(.11,8,8),new se({color:q}));ct.position.set(Math.cos(at)*1.15,.16,Math.sin(at)*1.15),$.add(ct)}s.add($)},et=(F,B,V,q,$,b)=>{const O=pl($,b,"#f5c542"),U=new P(new ve(3.8,1.05),new se({map:O,side:oe}));U.position.set(F,B,V+(q?.48:-.48)),q||(U.rotation.y=Math.PI),s.add(U)},tt=(F,B,V,q,$,b,O,U=!0)=>{const k=new P(new ie(q,$,b),O);return k.position.set(F,B+$/2,V),k.receiveShadow=!0,s.add(k),U&&i.addBoxCenter(F,B+$/2,V,q,$,b,{blockCam:!1}),k},K=54;[-11.5,11.5].forEach(F=>{const B=new P(new ie(7.2,16.5,7.2),u);B.position.set(F,8.25,K),B.castShadow=!0,B.receiveShadow=!0;const V=new P(new ie(7.8,.65,7.8),v);V.position.set(F,16.6,K);const q=new P(new qe(5.2,7.5,4),y);q.rotation.y=Math.PI/4,q.position.set(F,20.6,K);const $=new P(new qe(.45,3.2,8),v);$.position.set(F,25.8,K),s.add(B,V,q,$),i.addBoxCenter(F,8.25,K,7.2,16.5,7.2);const b=new P(new ie(2.6,2,3.2),d);b.position.set(F*.72,1,K+5.2);const O=new P(new ie(1.4,1.4,2.2),v);O.position.set(F*.72,2.7,K+5.2);const U=new P(new ce(.75,14,12),v);U.position.set(F*.72,3.65,K+6),s.add(b,O,U),i.addBoxCenter(F*.72,2,K+5.2,2.6,4.2,3.2);const k=new P(new ie(4.4,7.6,.35),v);k.position.set(F-Math.sign(F)*4.4,3.8,K-2.2),k.rotation.y=Math.sign(F)*1.15,s.add(k)});const _t=new P(new ie(16.5,3.8,6.2),u);_t.position.set(0,12.8,K),_t.castShadow=!0;const yt=new P(new Jt(6.8,.55,10,32,Math.PI),v);yt.position.set(0,5.2,K+2.8);const Ct=new P(new Jt(2.4,.28,10,32),x);Ct.position.set(0,16.5,K+2.5);const Xt=new P(new ve(11,2.4),new se({map:pl("HOÀNG CUNG QUANG MINH","Cổng Chính Điện • 20 Phòng Hoàng Gia","#f5c542"),side:oe}));Xt.position.set(0,12.8,K+3.22),s.add(_t,yt,Ct,Xt),[-1,1].forEach(F=>{z(F*15,F*56,0,5.5,K-.8,K+.8,u),z(F*55.2,F*56.8,0,5.5,24,K,u)});const ee=new P(new ve(6.4,24),new Lt({map:a,roughness:.85}));ee.rotation.x=-Math.PI/2,ee.position.set(0,.04,46),ee.receiveShadow=!0,s.add(ee);const W=3.6,it=11.4,ht=18.8;Og(s,[W,it,ht],o,u,y,v);const mt=new P(new ie(128,W,50),u);mt.position.set(0,W/2,0),mt.receiveShadow=!0,s.add(mt);const Ut=new P(new ve(127.4,49.4),g);Ut.rotation.x=-Math.PI/2,Ut.position.set(0,W+.02,0),Ut.receiveShadow=!0,s.add(Ut);const ne=new P(new ie(129.2,.45,51.2),v);ne.position.set(0,W-.24,0),s.add(ne),i.addBox(-64,64,0,W-.25,-25,25,{blockCam:!1}),i.addFloor(-64,64,-25,25,W,.45);const Pt=12;for(let F=0;F<Pt;F++){const B=16+(Pt-1-F)*.36,V=new P(new ie(B,.32,1.05),u);V.position.set(0,.16+F*(W/Pt),35.6-F*(10.6/Pt)),V.receiveShadow=!0,s.add(V)}i.addRamp(-8.2,8.2,24.8,36.2,"z",36,25,0,W);const ae=new P(new ve(6,12.2),new Lt({map:a,roughness:.85}));ae.rotation.x=-Math.PI/2+.31,ae.position.set(0,W*.52,30.5),s.add(ae),[-1,1].forEach(F=>{z(F*8.4,F*9.5,0,W+1.1,25,36,u,!1);const B=new P(new ie(9,3.4,1.4),d);B.position.set(F*14.2,1.7,25.6);const V=new P(new ve(8.2,3.3),D);V.position.set(F*14.2,1.7,26.4);const q=new P(new ie(9.6,.6,5.2),u);q.position.set(F*14.2,.3,28.8);const $=new P(new ve(8.8,4.4),D);$.rotation.x=-Math.PI/2,$.position.set(F*14.2,.62,28.8),s.add(B,V,q,$),[36.2,25.2].forEach((b,O)=>{const U=O===0?1.2:W+1,k=new P(new At(.55,.78,2.2,10),d);k.position.set(F*9.1,U,b);const at=new P(new At(.95,.48,.55,12),v);at.position.set(F*9.1,U+1.35,b);const ct=new P(new le(.5,1),x);ct.scale.set(.85,1.55,.85),ct.position.set(F*9.1,U+2,b),s.add(k,at,ct),e.push(ct)})}),i.addRoomZone({minX:-16,maxX:16,minY:W,maxY:ht,minZ:-24,maxZ:24,building:"Hoàng Cung Quang Minh",floor:"Chánh Điện",room:"Chánh Điện Ngai Vàng (Điện Quang Minh)"});const ft=new P(new ve(6.2,38),new Lt({map:a,roughness:.84}));ft.rotation.x=-Math.PI/2,ft.position.set(0,W+.05,5),s.add(ft),[-12.5,-8.5,8.5,12.5].forEach(F=>{const B=new P(new At(.75,.9,15.6,16),f);B.position.set(F,W+7.8,24.4),B.castShadow=!0;const V=new P(new At(1.3,.8,1,12),v);V.position.set(F,W+15.8,24.4),s.add(B,V),i.addCylinder(F,24.4,.95,W,W+16)});const lt=new He;lt.moveTo(-16.5,0),lt.lineTo(16.5,0),lt.lineTo(0,6.8),lt.closePath();const N=new P(new je(lt,{depth:3.6,bevelEnabled:!0,bevelThickness:.25,bevelSize:.25}),u);N.position.set(0,ht+.8,22.8);const Ft=new P(new Jt(2.1,.24,10,32),x);Ft.position.set(0,ht+3.6,26.8),s.add(N,Ft),z(-16.5,16.5,W,ht,-25,-23.8,u),[-11,-5.5,0,5.5,11].forEach(F=>{const B=new P(new ve(4.4,12.2),new Lt({map:o,emissiveMap:o,emissive:new Nt(16770208),emissiveIntensity:.55,roughness:.2,side:oe}));B.position.set(F,W+7.6,-23.6),s.add(B)}),[-12.2,12.2].forEach(F=>{[-16,-8,8,16].forEach(B=>{const V=new P(new At(.62,.74,15,14),f);V.position.set(F,W+7.5,B),s.add(V),i.addCylinder(F,B,.82,W,ht)})}),z(-24,-7.2,W,ht,23.6,24.8,u),z(7.2,24,W,ht,23.6,24.8,u),z(-7.2,7.2,W+8.5,ht,23.6,24.8,u);const ut=new Ot;ut.position.set(0,W,-15.5);for(let F=0;F<3;F++){const B=new P(new At(5.5-F*.85,5.9-F*.85,.36,8),F===2?v:u);B.position.y=.18+F*.36,ut.add(B)}const Mt=new P(new ie(3,1.15,2.3),v);Mt.position.set(0,1.65,0);const gt=new P(new ie(2.4,.45,1.85),S);gt.position.set(0,2.3,.08);const zt=new P(new ie(2.9,5.6,.5),v);zt.position.set(0,4.75,-.92);const St=new P(new ie(2.15,4.6,.54),S);St.position.set(0,4.75,-.9);const L=new P(new qe(1.15,2.2,4),v);L.rotation.y=Math.PI/4,L.position.set(0,8.4,-.92),ut.add(Mt,gt,zt,St,L),[-1,1].forEach(F=>{for(let B=0;B<3;B++){const V=new P(new qe(.5-B*.06,4.8-B*.72,4),v);V.scale.set(.35,1,1.25),V.position.set(F*(1.9+B*.7),6.5-B*.85,-1.22),V.rotation.z=-F*(.72+B*.28),ut.add(V)}});const A=new P(new Jt(3.5,.15,12,48),x);A.position.set(0,6,-1.5),ut.add(A),t.push(A);const Y=new Ne(new Re({map:h,transparent:!0,blending:fe,opacity:.24,depthWrite:!1}));Y.scale.set(6.8,6.8,1),Y.position.set(0,6,-1.55),ut.add(Y),s.add(ut),i.addBoxCenter(0,W+2.5,-15.5,4.2,5,3.6,{blockCam:!1}),[-1,1].forEach(F=>{const B=F*20.5,V=22;for(let O=0;O<V;O++){const U=O/V,k=new P(new ie(5.8,.36,.88),u);k.position.set(B,W+.18+U*(it-W),9.6-U*15.4),k.receiveShadow=!0,s.add(k)}const q=new P(new ve(3.4,17.6),new Lt({map:a,roughness:.85}));q.rotation.x=-Math.PI/2+Math.atan2(it-W,16),q.position.set(B,(W+it)/2+.22,2),s.add(q),i.addRamp(B-3,B+3,-6.2,10.2,"z",10,-6,W,it);const $=new P(new ie(8.2,.45,18),g);$.position.set(F*20,it-.22,-14.8),s.add($),i.addFloor(Math.min(F*16,F*24.2),Math.max(F*16,F*24.2),-23.8,-5.8,it,.45);const b=new P(new ie(3.6,.45,31),g);b.position.set(F*15.8,it-.22,7.5),s.add(b),i.addFloor(Math.min(F*14,F*17.6),Math.max(F*14,F*17.6),-8,23.2,it,.45),z(F*14,F*14.35,it,it+1.15,-8,16.5,v,!1),z(Math.min(F*16,F*24),Math.max(F*16,F*24),W,ht,-24.8,-23.8,u)});const j=new P(new ie(33,.48,7.2),g);j.position.set(0,it-.24,19.8),s.add(j),i.addFloor(-16.5,16.5,16.2,23.6,it,.48),z(-14.2,14.2,it,it+1.15,16.2,16.55,v,!1),[-1,1].forEach(F=>{const B=F*64,V=F*24,q=Math.min(B,V),$=Math.max(B,V),b=$-q,O=(q+$)/2,U=new P(new ie(b,.45,48.8),_);U.position.set(O,it-.22,0),U.receiveShadow=!0,s.add(U),i.addFloor(q,$,-24.4,24.4,it,.45);const k=new P(new ie(b+1,.6,49.6),u);k.position.set(O,ht+.3,0),s.add(k),i.addBox(q,$,ht,ht+.8,-24.8,24.8,{blockCam:!0}),z(q,$,W,ht,-24.8,-23.8,m),z(q,$,W,ht,23.8,24.8,m),z(B-F*.9,B+F*.2,W,ht,-24.8,24.8,m),z(V-.35,V+.35,W,it,-24,-4.6,p),z(V-.35,V+.35,W,it,4.6,24,p),z(V-.35,V+.35,it,ht,-24,-10.8,p),z(V-.35,V+.35,it,ht,4.6,24,p),[W,it].forEach(Vt=>{const Wt=new P(new ve(38.5,4),new Lt({map:a,roughness:.85}));Wt.rotation.x=-Math.PI/2,Wt.position.set(O,Vt+.04,0),s.add(Wt);for(let Bt=q+7;Bt<$-3;Bt+=13)ot(Bt,Vt+7.2,0,16771235)});const at=new P(new At(12.5,22,9.5,4),y);at.rotation.y=Math.PI/4,at.scale.set(1.28,1,1.56),at.position.set(O,ht+5.2,0),at.castShadow=!0;const ct=new P(new ce(7.2,24,14,0,Math.PI*2,0,Math.PI*.5),v);ct.position.set(O,ht+9.8,0);const vt=new P(new qe(.85,6.8,8),v);vt.position.set(O,ht+19.6,0),s.add(at,ct,vt),[-23.5,23.5].forEach(Vt=>{const Wt=F*63.5,Bt=new P(new At(3.8,4.6,32,14),u);Bt.position.set(Wt,16,Vt),Bt.castShadow=!0;const Se=new P(new Jt(4.1,.28,8,24),v);Se.rotation.x=Math.PI/2,Se.position.set(Wt,32,Vt);const we=new P(new qe(4.3,14.5,14),y);we.position.set(Wt,39.2,Vt);const mn=new P(new qe(.55,5.2,8),v);mn.position.set(Wt,49,Vt),s.add(Bt,Se,we,mn),i.addCylinder(Wt,Vt,4.35,0,32)})});const st=({num:F,name:B,floorName:V,x0:q,x1:$,z0:b,z1:O,y0:U,y1:k,doorOnSouth:at,furnishFn:ct,interactSpec:vt})=>{const Vt=Math.min(q,$),Wt=Math.max(q,$),Bt=Math.min(b,O),Se=Math.max(b,O),we=(Vt+Wt)/2,mn=(Bt+Se)/2;i.addRoomZone({minX:Vt+.3,maxX:Wt-.3,minY:U,maxY:k,minZ:Bt+.3,maxZ:Se-.3,building:"Hoàng Cung Quang Minh",floor:V,room:`Phòng ${F}/20: ${B}`,roomNumber:F});const rs=at?Se:Bt;J(Vt,Wt,rs,U,k,4.8,4.8,p,.55),et(we,U+5.55,rs,at,`PHÒNG ${F} / 20`,B),ot(we,k-.25,mn),ct({cx:we,cz:mn,minX:Vt,maxX:Wt,minZ:Bt,maxZ:Se,y0:U,w:Wt-Vt,d:Se-Bt}),vt&&n.push({id:`palace_room_${F}`,label:vt.label,pos:new R(we,U,mn),radius:4.5,type:"lore_spot",speaker:`Hoàng Cung Quang Minh — Phòng ${F}/20: ${B}`,role:`${V} • Kiến Trúc Tộc Ánh Sáng`,lines:vt.lines})},rt=(F,B,V,q,$=3.6,b=4.4)=>{tt(F,B,V,$,.72,b,M),tt(F,B+.72,V,$-.25,.38,b-.25,q,!1),[-$*.24,$*.24].forEach(O=>{tt(F+O,B+1.1,V-b*.34,1,.28,.65,u,!1)}),[-$/2+.14,$/2-.14].forEach(O=>{[-b/2+.14,b/2-.14].forEach(U=>{const k=new P(new At(.09,.11,3.6,10),v);k.position.set(F+O,B+1.8,V+U),s.add(k)})}),tt(F,B+3.5,V,$+.2,.22,b+.2,q,!1)},Tt=(F,B,V,q=0)=>{const $=new Ot;$.position.set(F,B,V),$.rotation.y=q;const b=new P(new ie(3.2,4.2,.75),M);b.position.y=2.1,$.add(b);const O=[10033947,1920728,1409085,11817737,7153881];for(let at=0;at<4;at++)for(let ct=0;ct<6;ct++){const vt=new P(new ie(.38,.65,.48),new Lt({color:O[(at+ct)%5],roughness:.7}));vt.position.set(-1.15+ct*.46,.65+at*.92,.18),$.add(vt)}s.add($);const U=Math.abs(Math.sin(q))>.5?.85:3.2,k=Math.abs(Math.sin(q))>.5?3.2:.85;i.addBoxCenter(F,B+2.1,V,U,4.2,k,{blockCam:!1})};[-1,1].forEach(F=>{[37.3,50.6].forEach(V=>{const q=F*V;z(q-.28,q+.28,W,it,-24,-4.5,p),z(q-.28,q+.28,W,it,4.5,24,p)});const B=F*44;z(B-.3,B+.3,it,ht,-24,-4.5,p),z(B-.3,B+.3,it,ht,4.5,24,p)}),st({num:1,name:"Phòng Tiệc Hoàng Gia",floorName:"Tầng 1 • Cánh Tây",x0:-37.3,x1:-24,z0:-24,z1:-4.5,y0:W,y1:it,doorOnSouth:!0,interactSpec:{label:"Xem Đại Yến Tiệc Ngũ Hành",lines:["Phòng Tiệc Hoàng Gia có sức chứa hơn 80 sứ giả từ cả 5 Vương Quốc, nơi tổ chức quốc yến mừng chiến thắng trước Thế Lực Hắc Ám."]},furnishFn:({cx:F,cz:B,y0:V})=>{tt(F,V,B-1,3.2,1.05,11.5,M),tt(F,V+1.06,B-1,2.7,.06,11,S,!1);for(let q=-4;q<=4;q+=2){const $=new P(new At(.45,.35,.14,12),v);$.position.set(F,V+1.16,B-1+q),s.add($),[-2.2,2.2].forEach(b=>{tt(F+b,V,B-1+q,.8,1.3,.8,S)})}}}),st({num:2,name:"Phòng Bếp Hoàng Cung",floorName:"Tầng 1 • Cánh Tây",x0:-50.6,x1:-37.3,z0:-24,z1:-4.5,y0:W,y1:it,doorOnSouth:!0,furnishFn:({cx:F,cz:B,minZ:V,y0:q})=>{[-2.8,2.8].forEach($=>{tt(F+$,q,V+2,3.2,2.8,2.2,d);const b=new P(new ie(1.4,.9,.4),new se({color:16739098}));b.position.set(F+$,q+1.1,V+3.15),s.add(b)}),tt(F,q,B+.5,5.2,1.1,2.4,T),n.push({id:"palace_kitchen_cook",label:"🍳 Nấu Yến Tiệc tại Phòng Bếp Hoàng Cung",pos:new R(F,q,B-1.5),radius:4.5,type:"cook_stove"});for(let $=-1.6;$<=1.6;$+=1.6){const b=new P(new At(.48,.42,.55,14),v);b.position.set(F+$,q+1.38,B+.5),s.add(b)}}}),st({num:3,name:"Hầm Rượu & Kho Lương Thực",floorName:"Tầng 1 • Cánh Tây",x0:-64,x1:-50.6,z0:-24,z1:-4.5,y0:W,y1:it,doorOnSouth:!0,furnishFn:({cx:F,cz:B,minX:V,maxX:q,y0:$})=>{for(let b=0;b<4;b++)[-3.4,3.4].forEach(O=>{const U=new P(new At(.85,.85,1.8,14),M);U.rotation.z=Math.PI/2,U.position.set(F+O,$+.9,B-5+b*2.8),s.add(U),i.addBoxCenter(F+O,$+.9,B-5+b*2.8,1.8,1.8,1.7,{blockCam:!1})});tt(F,$,B-6.2,2.6,1.4,2.2,T)}}),st({num:4,name:"Phòng Họp Hội Đồng Ngũ Hành",floorName:"Tầng 1 • Cánh Tây",x0:-37.3,x1:-24,z0:4.5,z1:24,y0:W,y1:it,doorOnSouth:!1,interactSpec:{label:"Kiểm tra Bản Đồ Chiến Lược Ngũ Hành",lines:["Tại chiếc bàn tròn Ngũ Hành này, Vua Tộc Ánh Sáng cùng 5 vị Nguyên Tố Sứ lên kế hoạch đẩy lùi 6 Đại Phản Diện Hắc Ám!"]},furnishFn:({cx:F,cz:B,y0:V})=>{const q=new P(new At(3.4,3.2,1.05,24),M);q.position.set(F,V+.52,B+1);const $=new P(new Jt(3.1,.12,8,32),v);$.rotation.x=Math.PI/2,$.position.set(F,V+1.08,B+1);const b=new P(new le(.75,1),x);b.position.set(F,V+2.1,B+1),s.add(q,$,b),i.addCylinder(F,B+1,3.4,V,V+2);for(let O=0;O<6;O++){const U=O/6*Math.PI*2;tt(F+Math.cos(U)*4.5,V,B+1+Math.sin(U)*4.5,1.05,1.9,1.05,S)}}}),st({num:5,name:"Phòng Tiếp Sứ Giả Ngoại Giao",floorName:"Tầng 1 • Cánh Tây",x0:-50.6,x1:-37.3,z0:4.5,z1:24,y0:W,y1:it,doorOnSouth:!1,furnishFn:({cx:F,cz:B,y0:V})=>{tt(F,V,B+1.2,3.2,.72,2,u),tt(F-3.6,V,B+1.2,1.4,1.3,4.6,S),tt(F+3.6,V,B+1.2,1.4,1.3,4.6,C),tt(F,V,B+5.6,5,1.3,1.4,v)}}),st({num:6,name:"Văn Khố & Lưu Trữ Triều Đình",floorName:"Tầng 1 • Cánh Tây",x0:-64,x1:-50.6,z0:4.5,z1:24,y0:W,y1:it,doorOnSouth:!1,furnishFn:({cx:F,cz:B,minX:V,maxX:q,y0:$})=>{Tt(V+1.1,$,B-2,Math.PI/2),Tt(V+1.1,$,B+3.2,Math.PI/2),Tt(q-1.1,$,B+1,-Math.PI/2),tt(F,$,B+1.8,3.6,1.05,1.8,M)}}),st({num:7,name:"Kho Đạo Cụ Phép Thuật Hoàng Gia",floorName:"Tầng 1 • Cánh Đông",x0:24,x1:37.3,z0:-24,z1:-4.5,y0:W,y1:it,doorOnSouth:!0,interactSpec:{label:"Chiêm ngưỡng Bảo Vật & Đạo Cụ Phép Thuật",lines:["Kho Đạo Cụ Phép Thuật Hoàng Gia lưu giữ hàng chục thánh vật cổ đại: Quyền Trượng Tinh Tú, Gương Thấu Thị Bóng Đêm, Cầu Pha Lê Ngũ Hành và Dây Chuyền Hộ Mệnh.","Mọi đạo cụ đều được phong ấn trong lồng kính quang năng để ngăn Thế Lực Hắc Ám đánh cắp!"]},furnishFn:({cx:F,cz:B,y0:V})=>{const q=[16106818,3066993,2726143,16729907,13009734,11032055];for(let $=0;$<6;$++){const b=$%2,O=Math.floor($/2),U=F+(b===0?-3:3),k=B-4.6+O*4.4;tt(U,V,k,1.5,1.35,1.5,u);const at=new P(new le(.45,1),new Lt({color:q[$],emissive:q[$],emissiveIntensity:1.5}));at.position.set(U,V+2.15,k);const ct=new P(new At(.68,.68,1.6,12),H);ct.position.set(U,V+2.15,k),s.add(at,ct)}}}),st({num:8,name:"Phòng Thí Nghiệm Giả Kim Hoàng Gia",floorName:"Tầng 1 • Cánh Đông",x0:37.3,x1:50.6,z0:-24,z1:-4.5,y0:W,y1:it,doorOnSouth:!0,furnishFn:({cx:F,cz:B,y0:V})=>{const q=new P(new Is(2,2.4,32),new se({color:3718648,side:oe}));n.push({id:"palace_alchemy_research",label:"🔮 Nghiên Cứu Phép Thuật tại Phòng Giả Kim Hoàng Gia",pos:new R(F,V,B),radius:4.5,type:"magic_research"}),q.rotation.x=-Math.PI/2,q.position.set(F,V+.06,B+1.2),s.add(q),[-3.4,3.4].forEach($=>{tt(F+$,V,B-2,1.8,1.1,7.6,M);for(let b=-2.4;b<=2.4;b+=1.6){const O=new P(new ce(.28,10,10),D);O.position.set(F+$,V+1.4,B-2+b),s.add(O)}})}}),st({num:9,name:"Thư Viện Cổ Thư Hoàng Cung",floorName:"Tầng 1 • Cánh Đông",x0:50.6,x1:64,z0:-24,z1:-4.5,y0:W,y1:it,doorOnSouth:!0,furnishFn:({cx:F,cz:B,minX:V,maxX:q,minZ:$,y0:b})=>{Tt(V+1.1,b,B-4,Math.PI/2),Tt(V+1.1,b,B+1.2,Math.PI/2),Tt(q-1.1,b,B-4,-Math.PI/2),Tt(q-1.1,b,B+1.2,-Math.PI/2),Tt(F,b,$+1.1,0),tt(F,b,B-.5,3.2,1,2.2,T)}}),st({num:10,name:"Phòng Vũ Khí & Giáp Trụ Hoàng Gia",floorName:"Tầng 1 • Cánh Đông",x0:24,x1:37.3,z0:4.5,z1:24,y0:W,y1:it,doorOnSouth:!1,furnishFn:({cx:F,cz:B,y0:V})=>{[-3.4,3.4].forEach(q=>{for(let $=0;$<3;$++){const b=B-3.2+$*4.2;tt(F+q,V,b,1.3,.55,1.3,u);const O=new P(new At(.42,.34,1.65,10),v);O.position.set(F+q,V+1.4,b);const U=new P(new ce(.32,12,10),v);U.position.set(F+q,V+2.48,b),s.add(O,U)}})}}),st({num:11,name:"Phòng Nhạc & Khiêu Vũ Cung Đình",floorName:"Tầng 1 • Cánh Đông",x0:37.3,x1:50.6,z0:4.5,z1:24,y0:W,y1:it,doorOnSouth:!1,furnishFn:({cx:F,cz:B,maxZ:V,y0:q})=>{const $=new P(new Is(3.2,3.8,36),v);$.rotation.x=-Math.PI/2,$.position.set(F,q+.05,B-.8),s.add($),tt(F,q,V-3.2,7.6,.65,3.8,S);const b=new P(new Jt(1.1,.14,8,22,Math.PI*1.4),v);b.position.set(F,q+1.9,V-3.2),s.add(b)}}),st({num:12,name:"Phòng Y Tế & Thảo Dược Cung Đình",floorName:"Tầng 1 • Cánh Đông",x0:50.6,x1:64,z0:4.5,z1:24,y0:W,y1:it,doorOnSouth:!1,furnishFn:({cx:F,cz:B,y0:V})=>{const q=new P(new At(1.4,1.6,.9,18),u);q.position.set(F,V+.45,B-2.2);const $=new P(new Dr(1.2,18),new se({color:4906624}));$.rotation.x=-Math.PI/2,$.position.set(F,V+.92,B-2.2),s.add(q,$),i.addCylinder(F,B-2.2,1.6,V,V+1.2),[-3.5,3.5].forEach(b=>{tt(F+b,V,B+3.8,2.2,.85,3.4,w)})}}),st({num:13,name:"Long Tẩm Nhà Vua",floorName:"Tầng 2 • Cánh Tây",x0:-44,x1:-24,z0:-24,z1:-4.5,y0:it,y1:ht,doorOnSouth:!0,interactSpec:{label:"Tham quan Long Tẩm Quốc Vương Tộc Ánh Sáng",lines:["Long Tẩm Nhà Vua được thiết kế bằng đá cẩm thạch hoàng kim và lụa đỏ cung đình, nhìn thẳng ra bầu trời quang đãng của Thánh Đô."]},furnishFn:({cx:F,cz:B,minZ:V,y0:q})=>{rt(F,q,V+4.4,S,4.6,5.2),tt(F-6.8,q,B+1.5,2.2,3.8,3.4,d),tt(F+5.8,q,B+2,2.6,1,2.2,M)}}),st({num:14,name:"Phòng Ngủ Hoàng Hậu",floorName:"Tầng 2 • Cánh Tây",x0:-64,x1:-44,z0:-24,z1:-4.5,y0:it,y1:ht,doorOnSouth:!0,furnishFn:({cx:F,cz:B,minZ:V,y0:q})=>{rt(F,q,V+4.4,E,4.2,4.8),tt(F-5.8,q,B+2,3,1.1,1.4,u);const $=new P(new Dr(.95,20),D);$.position.set(F-5.8,q+2.35,B+1.4),s.add($)}}),st({num:15,name:"Phòng Ngủ Hoàng Tử",floorName:"Tầng 2 • Cánh Tây",x0:-44,x1:-24,z0:4.5,z1:24,y0:it,y1:ht,doorOnSouth:!1,furnishFn:({cx:F,cz:B,maxZ:V,y0:q})=>{rt(F,q,V-4.4,C,3.8,4.6),tt(F+5.6,q,B-1.5,3.2,1.05,1.6,M),Tt(F-6.4,q,B,Math.PI/2)}}),st({num:16,name:"Phòng Ngủ Công Chúa",floorName:"Tầng 2 • Cánh Tây",x0:-64,x1:-44,z0:4.5,z1:24,y0:it,y1:ht,doorOnSouth:!1,furnishFn:({cx:F,cz:B,maxZ:V,y0:q})=>{rt(F,q,V-4.4,E,3.8,4.6),tt(F-5.4,q,B-1.2,2.8,.9,2.8,u),tt(F+5.6,q,B-1.2,2.6,1.1,1.4,T)}}),st({num:17,name:"Ngự Thư Phòng Của Nhà Vua",floorName:"Tầng 2 • Cánh Đông",x0:24,x1:44,z0:-24,z1:-4.5,y0:it,y1:ht,doorOnSouth:!0,interactSpec:{label:"Đọc Thánh Chỉ Tại Ngự Thư Phòng",lines:["Bàn làm việc Hoàng Gia lưu giữ các hiệp ước giao thương giữa Thánh Đô với Vương Quốc Đá, Thiên Nhiên, Đại Dương, Hỏa và Thổ."]},furnishFn:({cx:F,cz:B,minZ:V,y0:q})=>{tt(F,q,B-1.5,5.2,1.15,2.4,M),tt(F,q,B-4.2,1.4,2.2,1.4,S);const $=new P(new ce(.68,16,14),x);$.position.set(F+3.6,q+1.85,B-1.5),s.add($),Tt(F-6.8,q,B,Math.PI/2),Tt(F+6.8,q,B,-Math.PI/2)}}),st({num:18,name:"Phòng Tắm Suối Nóng Hoàng Gia",floorName:"Tầng 2 • Cánh Đông",x0:44,x1:64,z0:-24,z1:-4.5,y0:it,y1:ht,doorOnSouth:!0,furnishFn:({cx:F,cz:B,y0:V})=>{const q=new P(new ie(10.5,.72,9.2),u);q.position.set(F,V+.36,B-1);const $=new P(new ve(9.4,8.1),D);$.rotation.x=-Math.PI/2,$.position.set(F,V+.75,B-1),s.add(q,$),[[-4.8,-5],[4.8,-5],[-4.8,3],[4.8,3]].forEach(([b,O])=>{const U=new P(new At(.38,.44,6.8,12),f);U.position.set(F+b,V+3.4,B+O),s.add(U),i.addCylinder(F+b,B+O,.5,V,V+7)})}}),st({num:19,name:"Phòng Kho Báu & Vương Miện",floorName:"Tầng 2 • Cánh Đông",x0:24,x1:44,z0:4.5,z1:24,y0:it,y1:ht,doorOnSouth:!1,furnishFn:({cx:F,cz:B,y0:V})=>{tt(F,V,B+1,2.6,1.4,2.6,S);const q=new P(new Jt(.62,.16,10,24),x);q.rotation.x=Math.PI/2,q.position.set(F,V+1.85,B+1),s.add(q),[-5.6,5.6].forEach($=>{for(let b=-1;b<=1;b++)tt(F+$,V,B+1+b*3.4,2,1.25,1.4,v)})}}),st({num:20,name:"Đài Chiêm Tinh & Nguyện Đường Ánh Sáng",floorName:"Tầng 2 • Cánh Đông",x0:44,x1:64,z0:4.5,z1:24,y0:it,y1:ht,doorOnSouth:!1,interactSpec:{label:"Quan sát Tinh Cầu Chiêm Tinh Ngũ Hành",lines:["Đài Chiêm Tinh theo dõi quỹ đạo 5 Ngôi Sao Nguyên Tố và cảnh báo sớm mỗi khi khe nứt Hắc Ám mở ra trên đại lục."]},furnishFn:({cx:F,cz:B,y0:V})=>{const q=new P(new At(2.6,3,1.1,20),u);q.position.set(F,V+.55,B+1),s.add(q),i.addCylinder(F,B+1,2.9,V,V+4.5),[2.2,1.7,1.2].forEach((b,O)=>{const U=new P(new Jt(b,.09,10,36),x);U.position.set(F,V+3.6,B+1),U.rotation.set(O*.65,O*.85,0),s.add(U),t.push(U)});const $=new P(new le(.52,1),x);$.position.set(F,V+3.6,B+1),s.add($)}});const xt=new P(new At(20.5,20,6.2,36),u);xt.position.set(0,ht+3.1,0);const wt=new P(new Jt(20.6,.42,12,64),v);wt.rotation.x=Math.PI/2,wt.position.set(0,ht+6.2,0),s.add(xt,wt);const Kt=new P(new ce(19.5,42,24,0,Math.PI*2,0,Math.PI*.5),y);Kt.position.set(0,ht+6,0),Kt.castShadow=!0,s.add(Kt);for(let F=0;F<16;F++){const B=new P(new Jt(19.65,.24,8,28,Math.PI*.5),v);B.position.set(0,ht+6,0),B.rotation.y=F/16*Math.PI*2,s.add(B)}const dt=new P(new At(3.5,4.5,6,16),u);dt.position.set(0,ht+26.8,0);const Rt=new P(new ce(3.6,20,12,0,Math.PI*2,0,Math.PI*.5),v);Rt.position.set(0,ht+29.8,0);const kt=new P(new qe(1.6,13,10),v);return kt.position.set(0,ht+39.2,0),s.add(dt,Rt,kt),[{r:8.8,tube:.28,rotX:.35},{r:6.6,tube:.22,rotX:-.5},{r:4.5,tube:.18,rotX:.8}].forEach(F=>{const B=new P(new Jt(F.r,F.tube,12,56),x);B.position.set(0,ht+42.5,0),B.rotation.x=F.rotX,s.add(B),t.push(B)}),[{x:0,y:W+11,z:-4,dist:60},{x:-44,y:W+5.8,z:0,dist:45},{x:44,y:W+5.8,z:0,dist:45},{x:-44,y:it+5.8,z:0,dist:45},{x:44,y:it+5.8,z:0,dist:45}].forEach(F=>{const B=new eh(16771509,1.4,F.dist,1.1);B.position.set(F.x,F.y,F.z),s.add(B)}),{palace:s,sunRings:t,braziers:e,physics:i.data,interactablesLocal:n}}const ml={kim:[{id:"kim_01",name:"Giáp Thạch Vệ Hoàng Kim",primary:15120444,accent:2499358,cape:3353892,trim:16109410,hair:"#e5e7eb",eye:"#f5b82e",motif:"geometric",silhouette:"armor_plate",shoulder:"pauldron",headgear:"stone_crown",isFemale:!1},{id:"kim_02",name:"Lễ Phục Quý Tộc Đỉnh Đá Mẹ",primary:15919576,accent:3551529,cape:14264370,trim:15778371,hair:"#d4d4d8",eye:"#eab308",motif:"geometric",silhouette:"coat",shoulder:"pauldron",headgear:"circlet",isFemale:!0},{id:"kim_03",name:"Áo Thợ Rèn Bạch Kim",primary:6051663,accent:2367515,cape:9399076,trim:15120460,hair:"#a1a1aa",eye:"#d97706",motif:"geometric",silhouette:"armor_plate",shoulder:"pauldron",headgear:"none",isFemale:!1},{id:"kim_04",name:"Kiếm Khách Hắc Thạch Viền Vàng",primary:2894116,accent:1512722,cape:13212206,trim:16106818,hair:"#f4f4f5",eye:"#facc15",motif:"geometric",silhouette:"coat",shoulder:"pauldron",headgear:"circlet",isFemale:!1},{id:"kim_05",name:"Nữ Hiệp Phấn Thạch Hoàng Kim",primary:14272419,accent:4668716,cape:2696479,trim:16106818,hair:"#f5e6cc",eye:"#eab308",motif:"geometric",silhouette:"petal_dress",shoulder:"pauldron",headgear:"stone_crown",isFemale:!0},{id:"kim_06",name:"Thương Nhân Khoáng Thạch",primary:9205843,accent:3024928,cape:5391924,trim:15120460,hair:"#78716c",eye:"#ca8a04",motif:"geometric",silhouette:"coat",shoulder:"desert_scarf",headgear:"wide_hat",isFemale:!1},{id:"kim_07",name:"Học Giả Khắc Ấn Đá Cổ",primary:4540756,accent:1974310,cape:13935671,trim:15779678,hair:"#cbd5e1",eye:"#fbbf24",motif:"geometric",silhouette:"flowing_robe",shoulder:"pauldron",headgear:"scholar_cap",isFemale:!0},{id:"kim_08",name:"Vệ Binh Thành Đá Khổng Lồ",primary:10063479,accent:2828066,cape:8018204,trim:16106818,hair:"#e4e4e7",eye:"#d97706",motif:"geometric",silhouette:"armor_plate",shoulder:"pauldron",headgear:"stone_crown",isFemale:!1},{id:"kim_09",name:"Vũ Nữ Kim Sa Hoàng Đạo",primary:15781747,accent:3878685,cape:16446432,trim:14393384,hair:"#fef3c7",eye:"#b45309",motif:"geometric",silhouette:"petal_dress",shoulder:"coral_shawl",headgear:"circlet",isFemale:!0},{id:"kim_10",name:"Kiến Trúc Sư Pháo Đài Đá",primary:7564126,accent:3156772,cape:12225324,trim:16109410,hair:"#9ca3af",eye:"#f59e0b",motif:"geometric",silhouette:"coat",shoulder:"pauldron",headgear:"none",isFemale:!1}],moc:[{id:"moc_01",name:"Váy Lá Thế Giới Thụ",primary:3066993,accent:1458728,cape:5428865,trim:14285213,hair:"#a7f3d0",eye:"#22c55e",motif:"botanical",silhouette:"petal_dress",shoulder:"vine_mantle",headgear:"leaf_wreath",isFemale:!0},{id:"moc_02",name:"Áo Choàng Dược Sư Thảo Mộc",primary:4033618,accent:2694676,cape:7055434,trim:15324034,hair:"#8c5e3c",eye:"#16a34a",motif:"botanical",silhouette:"flowing_robe",shoulder:"vine_mantle",headgear:"wide_hat",isFemale:!0},{id:"moc_03",name:"Thợ Săn Thảo Nguyên Xanh",primary:2778683,accent:3877145,cape:4557900,trim:12116089,hair:"#6b4423",eye:"#4ade80",motif:"botanical",silhouette:"coat",shoulder:"vine_mantle",headgear:"none",isFemale:!1},{id:"moc_04",name:"Tiên Nữ Hoa Sen Ngọc Lục",primary:7268279,accent:1332013,cape:16642808,trim:16109822,hair:"#d1fae5",eye:"#10b981",motif:"botanical",silhouette:"petal_dress",shoulder:"vine_mantle",headgear:"leaf_wreath",isFemale:!0},{id:"moc_05",name:"Nông Dân Đồng Cỏ Hoa Vàng",primary:7252047,accent:5191200,cape:14267221,trim:15531211,hair:"#9e6b43",eye:"#65a30d",motif:"botanical",silhouette:"coat",shoulder:"desert_scarf",headgear:"wide_hat",isFemale:!1},{id:"moc_06",name:"Nghệ Sĩ Đàn Lá Mùa Xuân",primary:4765812,accent:2116916,cape:10741301,trim:16707722,hair:"#bbf7d0",eye:"#22c55e",motif:"botanical",silhouette:"flowing_robe",shoulder:"vine_mantle",headgear:"leaf_wreath",isFemale:!0},{id:"moc_07",name:"Tu Sĩ Cổ Thụ Ngàn Năm",primary:1987123,accent:1125148,cape:3046731,trim:13938487,hair:"#e5e7eb",eye:"#34d399",motif:"botanical",silhouette:"flowing_robe",shoulder:"vine_mantle",headgear:"circlet",isFemale:!1},{id:"moc_08",name:"Thương Nhân Hương Hoa Rừng",primary:9092946,accent:4862749,cape:4028999,trim:16638023,hair:"#7c4d2b",eye:"#84cc16",motif:"botanical",silhouette:"coat",shoulder:"vine_mantle",headgear:"wide_hat",isFemale:!0},{id:"moc_09",name:"Kỵ Sĩ Tán Cây Vệ Rừng",primary:2259014,accent:3023125,cape:1332013,trim:8843180,hair:"#3f6212",eye:"#4ade80",motif:"botanical",silhouette:"armor_plate",shoulder:"vine_mantle",headgear:"leaf_wreath",isFemale:!1},{id:"moc_10",name:"Học Sĩ Thực Vật Hoàng Hoa",primary:12513892,accent:2444587,cape:3704135,trim:16106818,hair:"#854d0e",eye:"#16a34a",motif:"botanical",silhouette:"petal_dress",shoulder:"vine_mantle",headgear:"scholar_cap",isFemale:!0}],thuy:[{id:"thuy_01",name:"Lễ Phục Ngọc Trai Hải Vương",primary:2726143,accent:928327,cape:8246268,trim:14742270,hair:"#93c5fd",eye:"#0ea5e9",motif:"wave",silhouette:"flowing_robe",shoulder:"coral_shawl",headgear:"pearl_tiara",isFemale:!0},{id:"thuy_02",name:"Áo Thủy Thủ Đảo Cánh Cổng",primary:15792639,accent:1981023,cape:165063,trim:16106818,hair:"#60a5fa",eye:"#2563eb",motif:"wave",silhouette:"coat",shoulder:"coral_shawl",headgear:"sailor_beret",isFemale:!1},{id:"thuy_03",name:"Vũ Công San Hô Hồng Ngọc",primary:3718648,accent:1461859,cape:16020150,trim:16317180,hair:"#bae6fd",eye:"#06b6d4",motif:"wave",silhouette:"petal_dress",shoulder:"coral_shawl",headgear:"pearl_tiara",isFemale:!0},{id:"thuy_04",name:"Ngư Dân Sóng Bạc Đại Dương",primary:947344,accent:1976635,cape:6809849,trim:14870768,hair:"#475569",eye:"#0284c7",motif:"wave",silhouette:"coat",shoulder:"desert_scarf",headgear:"sailor_beret",isFemale:!1},{id:"thuy_05",name:"Hải Sĩ Thâm Hải Bích Ngọc",primary:1920728,accent:988970,cape:2282478,trim:13358561,hair:"#38bdf8",eye:"#67e8f9",motif:"wave",silhouette:"armor_plate",shoulder:"coral_shawl",headgear:"circlet",isFemale:!1},{id:"thuy_06",name:"Pháp Sư Bọt Biển Pha Lê",primary:8246268,accent:1981066,cape:14742270,trim:3718648,hair:"#e0f2fe",eye:"#3b82f6",motif:"wave",silhouette:"flowing_robe",shoulder:"coral_shawl",headgear:"pearl_tiara",isFemale:!0},{id:"thuy_07",name:"Thuyền Trưởng Hạm Đội Xanh",primary:1981023,accent:792875,cape:223649,trim:16106818,hair:"#1e293b",eye:"#38bdf8",motif:"wave",silhouette:"coat",shoulder:"pauldron",headgear:"sailor_beret",isFemale:!1},{id:"thuy_08",name:"Quý Tộc Hải Lưu Trân Châu",primary:440020,accent:1265226,cape:15857145,trim:12248829,hair:"#a5f3fc",eye:"#0891b2",motif:"wave",silhouette:"petal_dress",shoulder:"coral_shawl",headgear:"pearl_tiara",isFemale:!0},{id:"thuy_09",name:"Thợ Lặn Trái Thần Kì",primary:2450411,accent:1516884,cape:1357990,trim:10090212,hair:"#67e8f9",eye:"#2dd4bf",motif:"wave",silhouette:"coat",shoulder:"coral_shawl",headgear:"none",isFemale:!0},{id:"thuy_10",name:"Học Giả Hải Đồ Thủy Tinh",primary:3900150,accent:1976635,cape:12573694,trim:16638023,hair:"#94a3b8",eye:"#0284c7",motif:"wave",silhouette:"flowing_robe",shoulder:"coral_shawl",headgear:"scholar_cap",isFemale:!1}],hoa:[{id:"hoa_01",name:"Chiến Y Phượng Hoàng Lửa",primary:15219495,accent:2494478,cape:16743168,trim:16765286,hair:"#ef4444",eye:"#ff9500",motif:"flame",silhouette:"haori",shoulder:"flame_collar",headgear:"phoenix_plume",isFemale:!1},{id:"hoa_02",name:"Áo Thợ Rèn Dung Nham Đỏ",primary:8138002,accent:1839632,cape:14427686,trim:16347926,hair:"#451a03",eye:"#ea580c",motif:"flame",silhouette:"armor_plate",shoulder:"flame_collar",headgear:"oni_band",isFemale:!1},{id:"hoa_03",name:"Cung Thủ Ngũ Hỏa Sơn",primary:14427686,accent:2822417,cape:16096779,trim:16707722,hair:"#b91c1c",eye:"#fbbf24",motif:"flame",silhouette:"haori",shoulder:"flame_collar",headgear:"phoenix_plume",isFemale:!0},{id:"hoa_04",name:"Vũ Giả Tàn Tro Hoàng Hôn",primary:16347926,accent:3871246,cape:16708551,trim:16729344,hair:"#fb923c",eye:"#ef4444",motif:"flame",silhouette:"petal_dress",shoulder:"flame_collar",headgear:"phoenix_plume",isFemale:!0},{id:"hoa_05",name:"Thương Gia Hỏa Sơn Bazan",primary:10033947,accent:2365205,cape:14251782,trim:16106818,hair:"#57534e",eye:"#f97316",motif:"flame",silhouette:"coat",shoulder:"desert_scarf",headgear:"oni_band",isFemale:!1},{id:"hoa_06",name:"Tế Tư Mặt Trời Rực Cháy",primary:16733986,accent:4524554,cape:16638023,trim:16777215,hair:"#fca5a5",eye:"#f59e0b",motif:"flame",silhouette:"flowing_robe",shoulder:"flame_collar",headgear:"sun_crown",isFemale:!0},{id:"hoa_07",name:"Lính Gác Hắc Diện Thạch",primary:2693657,accent:1182218,cape:14753096,trim:16739072,hair:"#1f2937",eye:"#ff3b00",motif:"flame",silhouette:"armor_plate",shoulder:"flame_collar",headgear:"oni_band",isFemale:!1},{id:"hoa_08",name:"Đầu Bếp Bếp Lửa Cung Đình",primary:16708338,accent:10033947,cape:15357964,trim:16498468,hair:"#7f1d1d",eye:"#dc2626",motif:"flame",silhouette:"haori",shoulder:"desert_scarf",headgear:"oni_band",isFemale:!1},{id:"hoa_09",name:"Kỵ Sĩ Nhật Thực Đỏ Thẫm",primary:12131356,accent:1841431,cape:8330525,trim:16096779,hair:"#991b1b",eye:"#fb923c",motif:"flame",silhouette:"coat",shoulder:"pauldron",headgear:"phoenix_plume",isFemale:!1},{id:"hoa_10",name:"Học Trò Hỏa Viêm Quạt Lửa",primary:16478597,accent:4982041,cape:16347926,trim:16638023,hair:"#fda4af",eye:"#f43f5e",motif:"flame",silhouette:"petal_dress",shoulder:"flame_collar",headgear:"phoenix_plume",isFemale:!0}],tho:[{id:"tho_01",name:"Áo Choàng Ốc Đảo Sa Thạch",primary:13009734,accent:3875603,cape:1357990,trim:15778371,hair:"#452815",eye:"#d97706",motif:"tribal",silhouette:"nomad_poncho",shoulder:"desert_scarf",headgear:"turban",isFemale:!1},{id:"tho_02",name:"Du Mục Bão Cát Hoàng Kim",primary:14264422,accent:5189656,cape:10246695,trim:3003583,hair:"#784826",eye:"#b45309",motif:"tribal",silhouette:"nomad_poncho",shoulder:"desert_scarf",headgear:"desert_hood",isFemale:!1},{id:"tho_03",name:"Vũ Công Ốc Đảo Ngọc Lam",primary:1357990,accent:6043416,cape:16109706,trim:16106818,hair:"#3b2010",eye:"#14b8a6",motif:"tribal",silhouette:"petal_dress",shoulder:"desert_scarf",headgear:"circlet",isFemale:!0},{id:"tho_04",name:"Thương Đoàn Lạc Đà Phương Nam",primary:10907445,accent:3021838,cape:15124374,trim:889992,hair:"#29170b",eye:"#ca8a04",motif:"tribal",silhouette:"coat",shoulder:"desert_scarf",headgear:"turban",isFemale:!1},{id:"tho_05",name:"Người Chăn Cừu Thảo Cát",primary:15127475,accent:7029795,cape:12090686,trim:1357990,hair:"#92400e",eye:"#a16207",motif:"tribal",silhouette:"nomad_poncho",shoulder:"desert_scarf",headgear:"wide_hat",isFemale:!0},{id:"tho_06",name:"Thợ Gốm Đất Nung Sa Mạc",primary:11817737,accent:3874571,cape:14251782,trim:16708551,hair:"#523018",eye:"#d97706",motif:"tribal",silhouette:"coat",shoulder:"desert_scarf",headgear:"none",isFemale:!1},{id:"tho_07",name:"Vệ Sĩ Kim Tự Tháp Đồng Cổ",primary:8736014,accent:2364936,cape:1013358,trim:16106818,hair:"#1c1917",eye:"#f59e0b",motif:"tribal",silhouette:"armor_plate",shoulder:"pauldron",headgear:"turban",isFemale:!1},{id:"tho_08",name:"Chiêm Tinh Sao Sa Mạc",primary:1013358,accent:3875858,cape:15778371,trim:16707722,hair:"#713f12",eye:"#2dd4bf",motif:"tribal",silhouette:"flowing_robe",shoulder:"desert_scarf",headgear:"desert_hood",isFemale:!0},{id:"tho_09",name:"Thủ Lĩnh Lữ Hành Cát Vàng",primary:12744756,accent:2036748,cape:8138002,trim:16498468,hair:"#27170e",eye:"#ea580c",motif:"tribal",silhouette:"nomad_poncho",shoulder:"pauldron",headgear:"turban",isFemale:!1},{id:"tho_10",name:"Nữ Chiến Binh Đất Mẹ Ốc Đảo",primary:14261074,accent:4333574,cape:1357990,trim:16106818,hair:"#5c3317",eye:"#f59e0b",motif:"tribal",silhouette:"petal_dress",shoulder:"pauldron",headgear:"circlet",isFemale:!0}]},V1={kim:{id:"hero_kim",name:"★ Chiến Giáp Độc Quyền: Kim Thạch Kiếm Thánh",primary:16106818,accent:2038808,cape:2301979,trim:16769154,motif:"geometric",silhouette:"royal_regalia",shoulder:"pauldron",headgear:"stone_crown"},moc:{id:"hero_moc",name:"★ Thánh Y Độc Quyền: Hiền Giả Thế Giới Thụ",primary:3066993,accent:1127968,cape:2062916,trim:15531211,motif:"botanical",silhouette:"petal_dress",shoulder:"vine_mantle",headgear:"leaf_wreath"},thuy:{id:"hero_thuy",name:"★ Thần Phục Độc Quyền: Hải Vương Leviathan",primary:2726143,accent:795709,cape:165063,trim:14742270,motif:"wave",silhouette:"flowing_robe",shoulder:"coral_shawl",headgear:"pearl_tiara"},hoa:{id:"hero_hoa",name:"★ Chiến Y Độc Quyền: Phượng Hoàng Ngũ Hỏa",primary:16729907,accent:2166027,cape:12131356,trim:16765286,motif:"flame",silhouette:"haori",shoulder:"flame_collar",headgear:"phoenix_plume"},tho:{id:"hero_tho",name:"★ Thần Giáp Độc Quyền: Đất Mẹ Thái Cổ",primary:13009734,accent:3678223,cape:1013358,trim:16106818,motif:"tribal",silhouette:"nomad_poncho",shoulder:"pauldron",headgear:"turban"}},W1={king:{id:"royal_king",name:"👑 Long Bào Hoàng Kim Quốc Vương Ánh Sáng",primary:16775399,accent:9049124,cape:10361644,trim:16106818,hair:"#fef08a",eye:"#f5b82e",motif:"royal",silhouette:"royal_regalia",shoulder:"royal_cape",headgear:"sun_crown",isLightTribe:!0,isFemale:!1},queen:{id:"royal_queen",name:"👑 Phượng Bào Quang Minh Hoàng Hậu",primary:16776693,accent:1985915,cape:2450411,trim:16109410,hair:"#fef9c3",eye:"#38bdf8",motif:"royal",silhouette:"petal_dress",shoulder:"royal_cape",headgear:"sun_crown",isLightTribe:!0,isFemale:!0},herald:{id:"royal_herald",name:"✦ Lễ Phục Đại Sứ Quang Minh",primary:16577756,accent:14264370,cape:16106818,trim:16770180,hair:"#fff7d6",eye:"#f5b82e",motif:"royal",silhouette:"flowing_robe",shoulder:"royal_cape",headgear:"circlet",isLightTribe:!0,isFemale:!1},guard:{id:"royal_guard",name:"🛡 Giáp Cận Vệ Hoàng Cung Luminaria",primary:15789281,accent:1981023,cape:1920728,trim:15251770,hair:"#e2e8f0",eye:"#eab308",motif:"royal",silhouette:"armor_plate",shoulder:"pauldron",headgear:"stone_crown",isLightTribe:!1,isFemale:!1}},X1=[{id:"acad_01",name:"Đồng Phục Học Viện Nguyên Tố (Nam)",primary:1981023,accent:16317180,cape:2450411,trim:16106818,hair:"#334155",eye:"#38bdf8",motif:"royal",silhouette:"coat",shoulder:"desert_scarf",headgear:"scholar_cap",isFemale:!1},{id:"acad_02",name:"Đồng Phục Học Viện Nguyên Tố (Nữ)",primary:2444154,accent:16776171,cape:3900150,trim:16106818,hair:"#92400e",eye:"#f59e0b",motif:"royal",silhouette:"petal_dress",shoulder:"coral_shawl",headgear:"scholar_cap",isFemale:!0}];function q1(s,t=0){const e=ml[s]||ml.kim;return e[Math.abs(t)%e.length]}function uh(s,t){const e=new Ot,n=new an([[0,-1],[.68,-.12],[.6,.48],[.31,.85],[0,1]].map(([o,c])=>new Z(o,c)),6),i=new P(n,new Lt({color:s,emissive:s,emissiveIntensity:.38,roughness:.12,metalness:.34,flatShading:!0})),r=new P(new Jt(.91,.056,5,6),new Lt({color:16766592,metalness:.68,roughness:.24}));r.rotation.x=1.16;const a=new Ne(new Re({map:Go("#ffffff","#"+new Nt(s).getHexString(),"rgba(0,0,0,0)"),color:s,opacity:.48,transparent:!0,depthWrite:!1,blending:fe}));return a.scale.setScalar(3.8),e.add(i,r,a),e.scale.setScalar(t),e}function Xg(s,t,e,n){const{canvas:i,ctx:r}=Pe(384,640,384),a=h=>"#"+new Nt(h).getHexString(),o=r.createLinearGradient(0,0,0,640);o.addColorStop(0,a(t)),o.addColorStop(.3,a(s)),o.addColorStop(.92,a(new Nt(s).multiplyScalar(.43))),o.addColorStop(1,a(t)),r.fillStyle=o,r.fillRect(0,0,384,640),r.strokeStyle=a(e),r.lineWidth=7,r.strokeRect(10,10,364,620),r.lineWidth=2,r.strokeRect(23,23,338,594);for(const h of[-1,1]){r.save(),r.translate(192,0),r.scale(h,1),r.fillStyle=a(e),r.fill(new Path2D("M 172 350 L 162 542 L 0 607 L 94 528 L 40 582 L 152 518 Z")),r.fill(new Path2D("M 10 120 Q 112 128 177 24 L 156 114 L 98 148 L 140 101 Z"));for(let u=0;u<10;u++)r.beginPath(),r.arc(149,172+u*33,3,0,Math.PI*2),r.fill();r.restore()}const c={geometric:"M 0 -99 L 35 -18 L 0 82 L -35 -18 Z M 0 -61 V 42 M -48 -19 H 48",botanical:"M -8 72 Q -90 -34 52 -88 Q 76 32 -8 72 M -19 97 Q -8 18 33 -53 M 6 19 L 42 -2",flame:"M 0 78 Q -94 43 -44 -28 L -27 4 Q 0 -20 -7 -95 Q 85 -12 48 41 L 37 6 Z",wave:"M 0 -89 Q -110 59 0 76 Q 112 55 0 -89 M -43 19 Q 0 -20 43 19 Q 2 66 -18 25",tribal:"M -63 -45 L 0 -90 L 63 -45 L 0 -3 Z M -58 4 L 0 48 L 58 4 M -45 52 L 0 86 L 45 52"};r.translate(192,322),r.lineWidth=9,r.stroke(new Path2D(c[n]||c.geometric)),r.lineWidth=3,r.stroke(new Path2D("M 0 -148 L 102 0 L 0 145 L -102 0 Z M 0 144 V 227"));for(let h=0;h<8;h++)r.rotate(Math.PI/4),r.fillStyle=a(e),r.fill(new Path2D("M 0 105 L 7 119 L 0 139 L -7 119 Z"));const l=new re(i);return l.colorSpace=$t,l}function qg({primaryColor:s,accentColor:t,trimColor:e,hairColor:n,isFemale:i,skinTone:r,headgear:a,silhouette:o}){const c=new Ot,l=new Lt({vertexColors:!0,roughness:.76});function h(f){const m=ch(f.map(([v,x,S,M,T])=>{const C=new Float32Array(v.attributes.position.count*3),E=new Nt(x);for(let w=0;w<C.length;w+=3)E.toArray(C,w);return v.setAttribute("color",new Qe(C,3)),v.translate(S,M,T)})),y=new P(m,l);return y.castShadow=!0,c.add(y),y}const u=(f,m,y)=>new ce(1,10,8).scale(f,m,y),p=(f,m,y)=>new At(f,m,y,10),d=i||o==="flowing_robe",g=[[p(.25,.16,.52),s,0,1.36,0],[p(.18,.31,d?.72:.39),s,0,d?.79:.955,0],[p(.2,.2,.09),e,0,1.14,0],[u(.28,.095,.24),t,0,1.59,0],[p(.08,.09,.2),r,0,1.7,0],[u(.19,.22,.19),r,0,1.89,0],[u(.216,.154,.213),n,0,2.02,-.03],[u(.195,d?.34:.19,.126),n,0,1.84,-.124]];for(const f of[-1,1])g.push([u(.021,.035,.012),3679803,.07*f,1.88,.177]),g.push([u(.056,.14,.071),n,.17*f,1.92,.07]);["wide_hat","scholar_cap","turban"].includes(a)?g.push([p(.18,.38,.16),t,0,2.15,0]):g.push([p(.21,.22,.042),e,0,2.024,-.028]),h(g);function _(f,m){const y=h(m?[[p(.084,.062,.53),s,0,-.23,0],[p(.078,.076,.065),e,0,-.49,0],[u(.06,.09,.06),r,0,-.56,0]]:[[p(.09,.063,.86),t,0,-.44,0],[u(.087,.083,.14),3548728,0,-.85,.035]]);return y.position.set(f*(m?.274:.115),m?1.56:.93,0),y}return{group:c,leftArm:_(-1,!0),rightArm:_(1,!0),leftLeg:_(-1,!1),rightLeg:_(1,!1)}}function yn(s,t,e,n,i=18,r=8,a=.56){wi&&(i=Math.min(i,9),r=Math.min(r,5));const o=new Mn(s),c=new rn(o,i,1,r,!1),l=c.attributes.position,h=o.computeFrenetFrames(i,!1),u=new R,p=new R;for(let d=0;d<=i;d++){const g=d/i;o.getPointAt(g,u);const _=g<.32?t+(e-t)*(g/.32):e*Math.pow(1-(g-.32)/.68,.85)+n*((g-.32)/.68),f=h.normals[d],m=h.binormals[d];for(let y=0;y<=r;y++){const v=d*(r+1)+y,x=y/r*Math.PI*2,S=-Math.cos(x)*_*1.24,M=Math.sin(x)*_*a;p.copy(u).addScaledVector(f,S).addScaledVector(m,M),l.setXYZ(v,p.x,p.y,p.z)}}return c.computeVertexNormals(),c}function Yg(){const s=new ce(.208,36,32),t=s.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),i=t.getY(e),r=t.getZ(e);if(r*=.94,i*=1.04,i<-.015){const a=Math.min(1,(-i-.015)/.195),o=Math.pow(a,1.35);r*=1-o*.34,n*=1-o*.16,n>0&&(n+=Math.sin(a*Math.PI)*.012),i-=o*.018}if(n>.06&&i<.01&&i>-.11){const a=Math.abs(Math.abs(r)-.095);if(a<.06){const o=Math.cos(a/.06*Math.PI*.5)*.008;n+=o,r+=Math.sign(r)*o*.6}}if(n>.14&&Math.abs(r)<.026&&i<.015&&i>-.068){const a=1-Math.abs(r)/.026,o=Math.sin((i+.068)/.083*Math.PI);n+=a*o*.019}t.setXYZ(e,n,i,r)}return s.computeVertexNormals(),s}function Kg(s,t,e=!1){const n=new Ot,i=new He;i.moveTo(-.026,0),i.quadraticCurveTo(-.036,-.03,-.032,-.065),i.quadraticCurveTo(0,-.078,.032,-.065),i.quadraticCurveTo(.036,-.03,.026,0),i.closePath();const r=new je(i,{depth:.024,bevelEnabled:!0,bevelThickness:.008,bevelSize:.007,bevelSegments:2});r.translate(0,0,-.012);const a=new P(r,t);e&&Xe(a,.004),n.add(a),[-.022,-.007,.008,.022].forEach((c,l)=>{const h=l===1||l===2?.056:.048,u=yn([new R(c,-.064,0),new R(c,-.064-h*.55,.012),new R(c*.9,-.064-h,.026)],.0078,.0068,.0042,6,5,.9);n.add(new P(u,s))});const o=yn([new R(.028,-.024,.01),new R(.045,-.045,.024),new R(.038,-.068,.034)],.0085,.0072,.0045,6,5,.9);return n.add(new P(o,s)),n}function Y1(s){const t=new Qu,e=gl({...s,isHero:!1}),n=gl({...s,isHero:!0});return t.addLevel(n.group,0),t.addLevel(e.group,wi?14:25,.12),t.userData.halo=n.group.userData.halo,{group:t}}function gl({primaryColor:s=16106818,accentColor:t=2499359,capeColor:e=2367516,trimColor:n=15251784,hairColor:i="#e4e8f0",eyeColor:r="#f5b82e",skinTone:a="#fce1cc",isLightTribe:o=!1,isFemale:c=!1,isHero:l=!0,motif:h="geometric",silhouette:u="coat",shoulder:p="pauldron",headgear:d="circlet",elementStoneTex:g=null,showStone:_=!1,elementHexStr:f="#f5c542"}){const m=new Ot;if(!l)return qg({primaryColor:s,accentColor:t,trimColor:n,hairColor:i,skinTone:a,isFemale:c,headgear:d,silhouette:u});const y=l,v=dl(s,n,t,h),x=dl(t,n,1183770,h),S=kg(i),M=un({color:16777215,map:v,rimColor:s,rimStrength:.45}),T=un({color:16777215,map:x,rimColor:n,rimStrength:.34}),C=un({color:n,isMetal:!0}),E=un({color:16777215,map:S,isHair:!0,rimColor:16775398,rimStrength:.52}),w=un({color:new Nt(a),isSkin:!0,rimColor:16770262,rimStrength:.32}),D=new bn({color:s,emissive:s,emissiveIntensity:1.05,roughness:.08,metalness:.12,clearcoat:1}),H=(b,O=.0072,U=2234916)=>(y&&(!wi||O>=.006)&&Xe(b,O,U),b),z=c?[new Z(.056,-.5),new Z(.072,-.34),new Z(.094,-.14),new Z(.092,0)]:[new Z(.066,-.5),new Z(.086,-.34),new Z(.104,-.14),new Z(.102,0)],J=new an(z,22),ot=[new Z(.048,-.92),new Z(.054,-.82),new Z(.08,-.66),new Z(.084,-.54),new Z(.092,-.47),new Z(.076,-.45)],et=new an(ot,22),tt=new He;tt.moveTo(-.048,-.05),tt.quadraticCurveTo(-.056,.04,-.042,.14),tt.quadraticCurveTo(0,.21,.042,.14),tt.quadraticCurveTo(.056,.04,.048,-.05),tt.quadraticCurveTo(0,-.08,-.048,-.05);const K=new je(tt,{depth:.058,bevelEnabled:!0,bevelThickness:.016,bevelSize:.012,bevelSegments:2,curveSegments:5});K.rotateX(Math.PI/2);const _t=b=>{const O=new Ot;O.position.set(b*(c?.118:.142),1,0);const U=H(new P(J,c?w:T),.006);U.castShadow=!0,O.add(U);const k=new P(new Jt(c?.086:.096,.011,8,22),C);k.rotation.x=Math.PI/2+b*.12,k.position.y=-.22,O.add(k);const at=new P(new le(.062,1),C);at.scale.set(.85,1.35,.52),at.position.set(0,-.49,.048),O.add(at);const ct=H(new P(et,T),.0065);ct.castShadow=!0;const vt=new Ot;vt.position.y=-.48,O.userData.shin=vt,O.add(vt),ct.position.y=.48,vt.add(ct);const Vt=new P(new Jt(.088,.015,10,24),C);Vt.rotation.x=Math.PI/2,Vt.position.y=-.49,O.add(Vt);const Wt=H(new P(K,T),.005);Wt.position.set(0,-.445,.01),Wt.castShadow=!0,vt.add(Wt);const Bt=new P(new At(.036,.028,.05,10),C);return Bt.position.set(0,-.495,-.025),vt.add(Bt),O},yt=_t(-1),Ct=_t(1);m.add(yt,Ct);const Xt=c?[new Z(.165,.98),new Z(.195,1.07),new Z(.128,1.26),new Z(.188,1.48),new Z(.196,1.59),new Z(.128,1.71)]:[new Z(.175,.98),new Z(.205,1.09),new Z(.164,1.27),new Z(.228,1.5),new Z(.246,1.63),new Z(.145,1.72)],ee=H(new P(new an(Xt,30),M),.0075);ee.scale.set(1.06,1,.78),ee.castShadow=!0,m.add(ee),[-1,1].forEach(b=>{const O=[new R(b*.11,1.7,.07),new R(b*(c?.13:.16),1.54,.16),new R(b*.04,1.32,.17),new R(b*.09,1.12,.17)],U=new P(yn(O,.032,.036,.024,16,8,.45),T),k=new P(yn(O,.011,.012,.009,14,6,.7),C);k.position.z=.012,m.add(U,k)});const W=H(new P(new Jt(c?.185:.215,.048,12,28),T),.006);W.rotation.x=Math.PI/2+.18,W.scale.set(1.12,.88,.85),W.position.set(0,1.68,-.01),m.add(W);const it=new P(new Jt(.056,.012,8,22),C);it.position.set(0,1.55,c?.175:.205);const ht=new P(new le(.048,1),D);ht.scale.set(.88,1.25,.5),ht.position.set(0,1.55,c?.18:.21),m.add(it,ht);const mt=new P(new Jt(c?.155:.182,.034,12,28),C);mt.rotation.x=Math.PI/2,mt.scale.set(1.06,.8,1),mt.position.y=1.15,m.add(mt);const Ut=new P(new le(.058,1),D);Ut.scale.set(.85,1.22,.45),Ut.position.set(0,1.15,c?.165:.195),m.add(Ut),[-1,1].forEach(b=>{const O=[new R(b*.16,1.13,.06),new R(b*.24,.86,.1),new R(b*.26,.54,.04)],U=new P(yn(O,.034,.044,.012,14,6,.25),M),k=new P(new ce(.022,10,10),C);k.position.set(b*.26,.53,.04),m.add(U,k)});const ne=M.clone();ne.side=oe;const Pt=c||u==="petal_dress"||u==="flowing_robe"||u==="royal_regalia",ae=Pt?[0,1.05,2.1,3.14,4.19,5.24]:[.85,1.65,3.14,4.63,5.43],ft=u==="flowing_robe"||u==="royal_regalia"?.86:u==="petal_dress"?.56:u==="haori"?.62:.66;if(ae.forEach((b,O)=>{const U=u==="petal_dress"?.27:Pt?.25:.27,k=ft,at=new ve(U,k,5,8);at.translate(0,-k/2,0);const ct=at.attributes.position;for(let Wt=0;Wt<ct.count;Wt++){const Bt=ct.getX(Wt),Se=ct.getY(Wt),we=Math.abs(Se)/k,mn=u==="petal_dress"?.78:u==="flowing_robe"?.52:.64;ct.setX(Wt,Bt*(.68+we*mn)),ct.setZ(Wt,we*(Pt?.21:.14)+Math.sin(Bt/U*Math.PI*3)*.028*we),we>.8&&ct.setY(Wt,Se-(1-Math.abs(Bt/(U*.6)))*(u==="petal_dress"?.1:.06))}at.computeVertexNormals();const vt=new P(at,O%2===0?ne:T);vt.material.side=oe;const Vt=c?.16:.185;vt.position.set(Math.sin(b)*Vt,1.13,Math.cos(b)*Vt*.85),vt.rotation.y=b,vt.castShadow=!0,m.add(vt)}),u==="nomad_poncho"||p==="desert_scarf"){const b=new P(new qe(.42,.36,12,1,!0),M.clone());b.material.side=oe,b.position.set(0,1.54,0),b.scale.set(1.06,1,.86),m.add(b)}if(p==="vine_mantle")[-1,1].forEach(b=>{for(let O=0;O<3;O++){const U=new P(new ce(.1,10,8),O%2===0?M:C);U.scale.set(1.4,.32,.85),U.position.set(b*(.24+O*.03),1.66-O*.04,(O-1)*.06),U.rotation.z=-b*(.35+O*.15),m.add(U)}});else if(p==="coral_shawl"){const b=new P(new Jt(.34,.045,8,28),un({color:n,rimColor:14742270,rimStrength:.7,transparent:!0,opacity:.82}));b.rotation.x=Math.PI/2-.15,b.position.set(0,1.58,-.02),m.add(b)}else p==="flame_collar"?[-1,1].forEach(b=>{const O=new P(new qe(.1,.32,5),C);O.position.set(b*.25,1.78,-.06),O.rotation.z=-b*.55,O.rotation.x=-.25,m.add(O)}):p==="royal_cape"?[-1,1].forEach(b=>{const O=new P(new ie(.18,.06,.16),C);O.position.set(b*.27,1.71,0),O.rotation.z=-b*.22,m.add(O)}):[-1,1].forEach(b=>{const O=new Ot;O.position.set(b*(c?.24:.295),1.64,0);for(let U=0;U<2;U++){const k=H(new P(new ce(.125-U*.012,y?18:10,y?12:8,0,Math.PI*2,0,Math.PI*.48),U===0?C:T),.0055);k.scale.set(1.16,.72,1),k.position.set(b*U*.024,-U*.048,0),k.rotation.z=-b*(.36+U*.14),k.castShadow=!0,O.add(k)}m.add(O)});const lt=new ve(.8,1.36,20,18);lt.translate(0,-.68,0);const N=lt.attributes.position;for(let b=0;b<N.count;b++){const O=Math.abs(N.getY(b))/1.36,U=N.getX(b);if(N.setX(b,U*(.62+O*.64)),N.setZ(b,Math.sin(U*31)*(.016+.025*O)-.1*O+U*U*.42),O>.82){const k=Math.max(0,1-Math.abs(U)/.17)*(O-.82)*1.48;N.setY(b,N.getY(b)+k)}}lt.computeVertexNormals();const Ft=Xg(e,t,n,h),ut=un({color:16777215,map:Ft,rimColor:s,rimStrength:.35,side:oe}),Mt=new P(lt,ut);Mt.position.set(0,1.67,-.24),Mt.rotation.x=.08,Mt.castShadow=!0,Mt.userData.basePos=lt.attributes.position.array.slice(),m.add(Mt);const gt=[new Z(.038,-.57),new Z(.056,-.44),new Z(.046,-.3),new Z(.06,-.12),new Z(.058,0)],zt=new an(gt,20),St=b=>{const O=new Ot;O.position.set(b*(c?.25:.305),1.61,0);const U=H(new P(zt,M),.0055);U.castShadow=!0,O.add(U);const k=new P(new At(.052,.082,.14,18,1,!0),T.clone());k.material.side=oe,k.position.y=-.38,O.add(k);const at=new P(new Jt(.058,.012,8,20),C);at.rotation.x=Math.PI/2,at.position.y=-.32,O.add(at);const ct=H(new P(new At(.046,.038,.16,16),T),.0045);ct.position.y=-.5,O.add(ct);const vt=y?Kg(w,T,!0):new P(new ce(.044,8,8),w);return vt.position.y=y?-.57:-.6,y&&b<0&&(vt.scale.x=-1),O.add(vt),O},L=St(-1),A=St(1);m.add(L,A);const Y=H(new P(new At(.055,.068,.15,16),w),.004);Y.position.y=1.75,m.add(Y);const j=new Ot;j.position.set(0,1.98,0);const st=Dg({skinTone:a,eyeColor:r,hairColor:i}),rt=un({color:16777215,map:st,isSkin:!0,rimColor:16767432,rimStrength:.16}),Tt=y?Yg():new ce(.205,16,14),xt=H(new P(Tt,rt),.0068,3876390);xt.rotation.y=-Math.PI/2,xt.castShadow=!0,j.add(xt),y&&[-1,1].forEach(b=>{const O=new P(new ce(.032,10,8),w);O.scale.set(.42,1.25,.72),O.position.set(b*.194,-.015,-.015),O.rotation.z=b*.18,j.add(O)});const wt=H(new P(new ce(.226,y?28:14,y?22:12,0,Math.PI*2,0,Math.PI*.52),E),.007,2366764);wt.position.set(0,.058,-.022),wt.rotation.x=-.34,wt.castShadow=!0,j.add(wt);const Kt=new P(new ce(.225,y?22:12,y?18:10,Math.PI,Math.PI,Math.PI*.25,Math.PI*.54),E);Kt.position.set(0,.012,-.014),Kt.scale.z=1.08,j.add(Kt);const dt=[{x0:-.09,x1:-.17,x2:-.21,y2:-.01,z2:.14,r:.038},{x0:-.06,x1:-.12,x2:-.155,y2:.045,z2:.18,r:.034},{x0:-.03,x1:-.065,x2:-.085,y2:.082,z2:.2,r:.032},{x0:-.005,x1:-.015,x2:-.022,y2:.088,z2:.208,r:.024},{x0:.012,x1:.028,x2:.045,y2:.085,z2:.205,r:.03},{x0:.04,x1:.082,x2:.115,y2:.068,z2:.195,r:.034},{x0:.07,x1:.135,x2:.175,y2:.032,z2:.175,r:.035},{x0:.095,x1:.175,x2:.21,y2:-.015,z2:.135,r:.038},{x0:0,x1:.04,x2:.095,y2:.305,z2:.01,r:.018,isAhoge:!0}];(y?dt:[dt[1],dt[4],dt[6]]).forEach(b=>{const O=b.isAhoge?[new R(0,.24,.02),new R(.02,.31,.02),new R(b.x2,b.y2,b.z2)]:[new R(b.x0,.215,.055),new R(b.x1-.024,.16,.18),new R(b.x2,b.y2-.035,b.z2+.009)],U=yn(O,b.r,b.r*1.19,.001,y?14:7,y?7:5,.48);j.add(H(new P(U,E),.0042,2366764))});for(let b=0;b<11;b++){const O=Math.PI*b/10,U=Math.cos(O),k=-Math.sin(O),at=.13+Math.sin(O)*.08+b%3*.026,ct=[new R(.09*U,.24,.12*k),new R(.194*U,.13,.214*k),new R(.218*U,-.01,.24*k),new R(.19*U+.015,-at,.21*k-.04)];j.add(new P(yn(ct,.053,.055,.002,9,6,.6),E))}const kt=y?[0,1]:[0];[-1,1].forEach(b=>{const O=c?-.44:-.22;kt.forEach(U=>{const k=yn([new R(b*(.125+U*.02),.165,.02-U*.04),new R(b*(.218+U*.015),.01,.085-U*.04),new R(b*(.205+U*.01),O*(.55+U*.1),.11-U*.04),new R(b*(.155+U*.02),O*(1+U*.18),.075-U*.05)],.044-U*.006,.04-U*.005,.004,y?16:8,y?7:5,.5);j.add(H(new P(k,E),.0045,2366764))})});const F=new Ot;F.position.set(0,.03,-.205);const B=new P(new Jt(.058,.016,8,16),C),V=new P(new le(.036,1),D);V.position.set(0,0,-.02),F.add(B,V);const q=y?c?7:5:2;for(let b=0;b<q;b++){const O=(b-(q-1)/2)/((q-1)/2||1),U=O*(c?.18:.14),k=(c?.76:.43)-Math.abs(O)*.16,at=-.08-(1-Math.abs(O))*.06,ct=yn([new R(U*.25,.03,0),new R(U*.92,-k*.34,at),new R(U*1.18,-k*.68,at-.05),new R(U*.88,-k,at+.04)],.054,.05,.005,y?18:8,y?7:5,.48),vt=H(new P(ct,E),.0048,2366764);vt.castShadow=!0,F.add(vt)}if(j.add(F),d==="stone_crown"){const b=new P(new Jt(.22,.018,8,24),C);b.rotation.x=Math.PI/2-.12,b.position.set(0,.16,0);const O=new P(new le(.055,0),D);O.scale.set(.65,1.8,.5),O.position.set(0,.23,.2),j.add(b,O)}else if(d==="leaf_wreath"){const b=un({color:3462041,rimColor:14285213,rimStrength:.55}),O=new P(new Jt(.225,.022,8,24),b);O.rotation.x=Math.PI/2-.16,O.position.set(0,.15,0),j.add(O);for(let U=0;U<5;U++){const k=-.8+U*.4,at=new P(new ce(.032,8,8),U%2===0?D:C);at.position.set(Math.sin(k)*.23,.17,Math.cos(k)*.23),j.add(at)}}else if(d==="wide_hat"){const b=new P(new At(.42,.44,.03,20),M);b.position.set(0,.18,-.02);const O=new P(new qe(.23,.26,16),T);O.position.set(0,.31,-.02),j.add(b,O)}else if(d==="pearl_tiara"){const b=new P(new Jt(.215,.015,8,24,Math.PI),C);b.rotation.x=Math.PI/2-.35,b.position.set(0,.16,.02),j.add(b),[-.1,0,.1].forEach((O,U)=>{const k=new P(new ce(U===1?.038:.026,10,10),new Lt({color:16317439,roughness:.08}));k.position.set(O,.22+(U===1?.02:0),.18),j.add(k)})}else if(d==="sailor_beret"){const b=new P(new At(.25,.21,.12,18),M);b.position.set(.03,.22,-.01),b.rotation.z=-.18;const O=new P(new le(.036,0),C);O.position.set(.08,.21,.2),j.add(b,O)}else if(d==="phoenix_plume"){const b=new P(new Jt(.218,.016,8,22),C);b.rotation.x=Math.PI/2-.15,b.position.set(0,.15,0),[-1,1].forEach(O=>{const U=new P(new qe(.045,.32,6),D);U.position.set(O*.2,.24,.04),U.rotation.z=-O*.55,U.rotation.x=-.35,j.add(U)}),j.add(b)}else if(d==="oni_band"){const b=new P(new Jt(.216,.024,8,22),T);b.rotation.x=Math.PI/2-.1,b.position.set(0,.14,0);const O=new P(new ie(.11,.055,.03),C);O.position.set(0,.14,.21),j.add(b,O)}else if(d==="turban"||d==="desert_hood"){const b=new P(new Jt(.21,.068,10,22),M);b.rotation.x=Math.PI/2-.12,b.position.set(0,.17,-.01);const O=new P(new le(.044,1),D);O.position.set(0,.19,.24),j.add(b,O)}else if(d==="sun_crown"){const b=new P(new At(.22,.2,.09,16),C);b.position.set(0,.21,0),j.add(b);for(let O=0;O<6;O++){const U=O/6*Math.PI*2,k=new P(new qe(.034,O===0?.22:.14,4),C);k.position.set(Math.sin(U)*.2,.3,Math.cos(U)*.2),j.add(k)}}else if(d==="scholar_cap"){const b=new P(new At(.19,.2,.09,14),T);b.position.set(0,.21,-.01);const O=new P(new ie(.42,.025,.42),T);O.position.set(0,.26,-.01),O.rotation.y=Math.PI/4;const U=new P(new At(.012,.018,.18,6),C);U.position.set(.2,.17,.08),j.add(b,O,U)}else if(d==="circlet"){const b=new P(new Jt(.216,.013,8,28,Math.PI*.88),C);b.rotation.x=Math.PI/2-.26,b.rotation.z=Math.PI*.06,b.position.set(0,.152,.008);const O=new P(new le(.034,1),D);O.scale.set(.85,1.35,.5),O.position.set(.14,.14,.14),j.add(b,O)}if(m.add(j),o){const b=new Ot;b.position.set(0,2.04,-.36);const O=new P(new Jt(.62,.026,12,48),new Lt({color:16773299,emissive:16106818,emissiveIntensity:1.9,metalness:.85})),U=new P(new Jt(.42,.016,10,36),new Lt({color:16777215,emissive:16770181,emissiveIntensity:2.1}));b.add(O,U),m.add(b),m.userData.halo=b}const $=_||g?uh(f,.2):null;$&&($.position.set(-.72,1.92,-.05),m.add($));for(const b of[yt,Ct])$n(b.userData.shin),$n(b,[b.userData.shin]);for(const b of[L,A,F])$n(b);return $n(m,[yt,Ct,L,A,F,$,Mt,m.userData.halo]),{group:m,leftLeg:yt,rightLeg:Ct,leftArm:L,rightArm:A,cape:Mt,ponytailPivot:F,stoneOrb:$}}function K1(s,{fireStone:t=!0}={}){const e=new Ot,n=Hg(s.weaponClass==="staff"?6045222:s.weaponClass==="hammer"?7030568:2499628,s.colorHex),i=new bn({color:s.colorHex,emissive:s.colorHex,emissiveIntensity:1.25,roughness:.06,metalness:.14,clearcoat:1,clearcoatRoughness:.04}),r=new se({color:s.colorHex,transparent:!0,opacity:.28,blending:fe,depthWrite:!1,side:oe}),a=new Lt({color:15911262,roughness:.18,metalness:.94}),o=new Lt({map:n,roughness:.28,metalness:.82});if(s.weaponClass==="sword"){const c=[new Z(.01,-.3),new Z(.056,-.23),new Z(.032,-.16),new Z(.038,-.02),new Z(.032,.16),new Z(.062,.22)],l=new P(new an(c,22),o);Xe(l,.005),e.add(l);const h=[];for(let S=0;S<=24;S++){const M=S/24,T=M*Math.PI*8;h.push(new R(Math.cos(T)*.038,-.15+M*.3,Math.sin(T)*.038))}e.add(new P(new rn(new Mn(h),32,.006,6,!1),a));const u=new P(new le(.078,1),a);u.scale.set(.9,1.45,.72),u.position.y=-.3,Xe(u,.005),e.add(u);const p=new He;p.moveTo(0,-.07),p.bezierCurveTo(.16,-.06,.3,.02,.42,.22),p.bezierCurveTo(.28,.14,.18,.13,.08,.14),p.lineTo(0,.2),p.lineTo(-.08,.14),p.bezierCurveTo(-.18,.13,-.28,.14,-.42,.22),p.bezierCurveTo(-.3,.02,-.16,-.06,0,-.07);const d=new je(p,{depth:.048,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelSegments:4});d.translate(0,.2,-.024);const g=new P(d,a);Xe(g,.0055),e.add(g);const _=new P(new le(.095,1),i);_.scale.set(.82,1.32,.62),_.position.y=.27,e.add(_);const f=new He;f.moveTo(0,0),f.bezierCurveTo(.135,.08,.125,.42,.095,.78),f.lineTo(.118,.84),f.bezierCurveTo(.105,1.15,.072,1.42,0,1.66),f.bezierCurveTo(-.072,1.42,-.105,1.15,-.118,.84),f.lineTo(-.095,.78),f.bezierCurveTo(-.125,.42,-.135,.08,0,0);const m=new je(f,{depth:.024,bevelEnabled:!0,bevelThickness:.024,bevelSize:.02,bevelSegments:4});m.translate(0,.26,-.012);const y=new P(m,o);y.castShadow=!0,Xe(y,.006,1840656),e.add(y);const v=new P(m,r);v.scale.set(1.18,1.04,1.5),v.position.y=-.02,e.add(v);const x=new P(new At(.016,.028,1.24,12),i);x.scale.set(1.15,1,2.4),x.position.y=1.02,e.add(x);for(let S=0;S<4;S++){const M=new P(new le(.044,1),S%2===0?a:i);M.scale.set(.65,1.65,.65);const T=S*1.65;M.position.set(Math.cos(T)*.19,.92+S*.2,Math.sin(T)*.07),M.rotation.z=Math.cos(T)*.22,e.add(M)}}else if(s.weaponClass==="staff"){const c=un({color:8147764,map:n,rimColor:4906624,rimStrength:.4}),l=un({color:3462041,emissive:1409085,emissiveIntensity:.65,rimColor:15531211,rimStrength:.65,side:oe});for(let d=0;d<2;d++){const g=[];for(let f=0;f<=22;f++){const m=f/22,y=m*Math.PI*4+d*Math.PI,v=.028*Math.sin(m*Math.PI)+.006;g.push(new R(Math.cos(y)*v,-.32+m*2.02,Math.sin(y)*v))}const _=new P(new rn(new Mn(g),36,d===0?.032:.019,10,!1),d===0?c:a);Xe(_,.0045),e.add(_)}[-1,1].forEach(d=>{const g=new Mn([new R(0,1.64,0),new R(d*.26,1.76,.05),new R(d*.34,2.04,-.02),new R(d*.14,2.28,.03),new R(0,2.4,0)]),_=new P(new rn(g,30,.028,10,!1),a);Xe(_,.0045),e.add(_);for(let m=0;m<4;m++){const y=new He;y.moveTo(0,0),y.bezierCurveTo(.07,.05,.08,.14,0,.2),y.bezierCurveTo(-.08,.14,-.07,.05,0,0);const v=new je(y,{depth:.009,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004}),x=new P(v,m%2===0?l:a);x.position.set(d*(.2+m*.055),1.78+m*.15,(m%2-.5)*.03),x.rotation.z=-d*(.55+m*.24),e.add(x)}const f=yn([new R(d*.12,1.66,0),new R(d*.2,1.42,.06),new R(d*.15,1.18,-.02)],.022,.018,.003,12,6,.35);e.add(new P(f,l))});const h=new P(new Jt(.24,.012,8,32),i);h.position.y=2.02;const u=new P(new le(.16,1),i);u.scale.set(.75,1.55,.75),u.position.y=2.02;const p=new P(new ce(.26,16,14),r);p.position.y=2.02,e.add(h,u,p)}else if(s.weaponClass==="trident"){const c=new P(new At(.032,.04,2.05,18),a);c.position.y=.7,Xe(c,.0045);const l=[];for(let f=0;f<=26;f++){const m=f/26,y=m*Math.PI*5;l.push(new R(Math.cos(y)*.052,-.15+m*1.75,Math.sin(y)*.052))}e.add(new P(new rn(new Mn(l),36,.012,8,!1),i));const h=new P(new le(.08,1),i);h.scale.set(.7,1.9,.7),h.position.y=-.38,e.add(c,h);const u=new He;u.moveTo(0,0),u.bezierCurveTo(.11,.16,.1,.44,.05,.68),u.lineTo(0,.98),u.lineTo(-.05,.68),u.bezierCurveTo(-.1,.44,-.11,.16,0,0);const p=new je(u,{depth:.026,bevelEnabled:!0,bevelThickness:.02,bevelSize:.015,bevelSegments:4});p.translate(0,1.72,-.013);const d=new P(p,i);Xe(d,.005,799838),e.add(d);const g=new P(p,r);g.scale.set(1.25,1.06,1.5),g.position.y=-.05,e.add(g),[-1,1].forEach(f=>{const m=new He;m.moveTo(0,0),m.bezierCurveTo(f*.28,.04,f*.42,.28,f*.28,.76),m.bezierCurveTo(f*.22,.48,f*.16,.26,0,.15);const y=new je(m,{depth:.022,bevelEnabled:!0,bevelThickness:.015,bevelSize:.011,bevelSegments:3});y.translate(0,1.66,-.011);const v=new P(y,i);Xe(v,.005,799838),e.add(v);const x=new P(new ce(.054,18,16),new bn({color:16317439,roughness:.06,clearcoat:1}));x.position.set(f*.15,1.72,.032),e.add(x)});const _=new P(new le(.125,1),i);_.scale.set(.85,1.38,.62),_.position.y=1.68,e.add(_)}else if(s.weaponClass==="bow"){if(e.name=t?"thai-duong-than-cung":"xich-phuong-cung",!t){const _=new Lt({color:10562345,metalness:.26,roughness:.42});for(const v of[-1,1]){const x=new Mn([new R(0,0,0),new R(.17,v*.42,0),new R(.11,v*.72,0),new R(-.12,v*1.02,0)]);e.add(new P(new rn(x,18,.048,8),_));for(let S=0;S<3;S++){const M=new P(new le(.14),S===0?a:_);M.position.set(.21-S*.04,v*(.53+S*.15),0),M.scale.set(.42,1.6,.32),M.rotation.z=-v*.52,e.add(M)}}const f=new P(new At(.009,.009,2.04,5),a);f.position.x=-.12;const m=new P(new At(.065,.065,.36,10),o),y=new P(new Jt(.11,.022,6,20),a);return y.position.x=.12,e.add(m,f,y),$n(e)}const c=new Lt({color:16747520,emissive:16726784,emissiveIntensity:1.6,roughness:.16});[-1,1].forEach(_=>{const f=new Mn([new R(.02,_*.06,0),new R(.32,_*.38,0),new R(.24,_*.8,0),new R(-.08,_*1.12,0)]),m=new P(new rn(f,32,.048,12,!1),o);Xe(m,.005);const y=new P(new rn(f,32,.026,10,!1),a);y.position.x=.018,e.add(m,y);for(let v=0;v<4;v++){const x=new He;x.moveTo(0,0),x.bezierCurveTo(.14,_*.1,.12,_*.26,.03,_*.38),x.bezierCurveTo(-.04,_*.22,-.03,_*.1,0,0);const S=new je(x,{depth:.014,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008}),M=new P(S,v>=2?c:a);M.position.set(.28-v*.075,_*(.24+v*.22),-.007),M.rotation.z=_*(-.38+v*.16),Xe(M,.004,3870470),e.add(M)}});const l=uh(16721932,.24);l.name="thai-duong-viem-tinh",l.position.set(.22,.08,0);const h=new P(new Jt(.16,.015,8,28),a);h.position.set(.22,.08,0);const u=new P(new At(.012,.012,2.22,8),c);u.position.set(-.08,0,0);const p=new P(new At(.016,.016,1.04,10),c);p.rotation.z=Math.PI/2,p.position.set(.38,0,0);const d=new P(new le(.075,1),i);d.scale.set(2.2,.9,.55),d.position.set(.94,0,0);const g=new P(new ce(.15,14,12),r);return g.scale.set(2.2,.8,.8),g.position.set(.86,0,0),e.add(l,h,u,p,d,g),$n(e,[l])}else if(s.weaponClass==="hammer"){const c=[new Z(.01,-.38),new Z(.08,-.29),new Z(.044,-.18),new Z(.05,.56),new Z(.045,1.12),new Z(.084,1.25),new Z(.058,1.34)],l=new P(new an(c,22),o);Xe(l,.005),e.add(l);const h=new P(new Jt(.088,.022,10,22),a);h.position.y=-.38,e.add(h);const u=[new Z(.01,-.52),new Z(.26,-.52),new Z(.34,-.42),new Z(.33,-.18),new Z(.36,-.14),new Z(.36,.14),new Z(.33,.18),new Z(.34,.42),new Z(.26,.52),new Z(.01,.52)],p=new P(new an(u,8),new Lt({map:n,color:13210204,roughness:.48,metalness:.34}));p.rotation.z=Math.PI/2,p.position.y=1.5,p.castShadow=!0,Xe(p,.007,2824460),e.add(p),[-.31,0,.31].forEach((g,_)=>{const f=new P(new At(_===1?.375:.352,_===1?.375:.352,_===1?.26:.11,8),a);f.rotation.z=Math.PI/2,f.position.set(g,1.5,0),Xe(f,.005,2824460),e.add(f)}),[-1,1].forEach(g=>{const _=new P(new le(.165,1),i);_.scale.set(1,1.18,.48),_.position.set(0,1.5,g*.365),e.add(_)});const d=un({color:2077621,rimColor:11006928,rimStrength:.5});[-1,1].forEach(g=>{const _=yn([new R(g*.04,1.16,0),new R(g*.18,1,g*.08),new R(g*.25,.78,.02),new R(g*.2,.62,-.06)],.032,.028,.005,16,7,.32);e.add(new P(_,d))})}return $n(e)}let xs=null;function fh(){if(xs)return xs;const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createLinearGradient(14,64,114,64);e.addColorStop(0,"#14532d"),e.addColorStop(.5,"#4ade80"),e.addColorStop(1,"#ecfccb"),t.fillStyle=e,t.beginPath(),t.moveTo(12,64),t.quadraticCurveTo(64,12,116,64),t.quadraticCurveTo(64,116,12,64),t.closePath(),t.fill(),t.strokeStyle="rgba(236,253,245,0.75)",t.lineWidth=3,t.beginPath(),t.moveTo(22,64),t.lineTo(104,64),t.stroke();const n=new re(s);n.colorSpace=$t;const i=document.createElement("canvas");i.width=i.height=128;const r=i.getContext("2d"),a=r.createRadialGradient(54,48,4,64,64,54);a.addColorStop(0,"rgba(255,255,255,0.98)"),a.addColorStop(.38,"rgba(125,211,252,0.88)"),a.addColorStop(.75,"rgba(14,165,233,0.35)"),a.addColorStop(1,"rgba(14,116,204,0)"),r.fillStyle=a,r.beginPath(),r.arc(64,64,54,0,Math.PI*2),r.fill();const o=new re(i);o.colorSpace=$t;const c=p=>{const{canvas:d,ctx:g}=Pe(512,512),_=g.createRadialGradient(256,256,40,256,256,250);_.addColorStop(0,p+"44"),_.addColorStop(.65,p+"22"),_.addColorStop(1,p+"00"),g.fillStyle=_,g.fillRect(0,0,512,512),g.strokeStyle=p,g.shadowColor=p,g.shadowBlur=14,[232,212,148,88].forEach((m,y)=>{g.lineWidth=y===0?5:3,g.beginPath(),g.arc(256,256,m,0,Math.PI*2),g.stroke()}),g.lineWidth=3.5;for(let m=0;m<2;m++){g.beginPath();for(let y=0;y<=4;y++){const v=y/4*Math.PI*2+m*(Math.PI/4),x=256+Math.cos(v)*212,S=256+Math.sin(v)*212;y===0?g.moveTo(x,S):g.lineTo(x,S)}g.stroke()}for(let m=0;m<24;m++){const y=m/24*Math.PI*2;g.beginPath(),g.moveTo(256+Math.cos(y)*214,256+Math.sin(y)*214),g.lineTo(256+Math.cos(y)*230,256+Math.sin(y)*230),g.stroke()}const f=new re(d);return f.colorSpace=$t,f},l=(p,d)=>{const g=document.createElement("canvas");g.width=256,g.height=512;const _=g.getContext("2d"),f=_.createRadialGradient(128,256,12,128,256,160);f.addColorStop(0,d),f.addColorStop(1,"rgba(0,0,0,0)"),_.fillStyle=f,_.fillRect(0,0,256,512),_.strokeStyle=p,_.shadowColor=p,_.shadowBlur=20,_.lineWidth=14,_.lineCap="round",_.beginPath(),_.moveTo(128,20),[110,148,118,145,112,138,124].forEach((v,x)=>_.lineTo(v,65+x*62)),_.lineTo(128,495),_.stroke(),_.lineWidth=5;for(let v=0;v<6;v++){const x=85+v*66,S=v%2===0?-1:1;_.beginPath(),_.moveTo(128,x),_.lineTo(128+S*46,x+22),_.lineTo(128+S*82,x+10),_.stroke()}const y=new re(g);return y.colorSpace=$t,y},h=(p,d)=>{const g=document.createElement("canvas");g.width=g.height=192;const _=g.getContext("2d");for(let m=0;m<12;m++){const y=m/12*Math.PI*2,v=96+Math.cos(y)*16,x=96+Math.sin(y)*16,S=_.createRadialGradient(v,x,3,v,x,58);S.addColorStop(0,p),S.addColorStop(1,d),_.fillStyle=S,_.beginPath(),_.arc(v,x,58,0,Math.PI*2),_.fill()}const f=new re(g);return f.colorSpace=$t,f},u=(p,d)=>{const g=document.createElement("canvas");g.width=g.height=256;const _=g.getContext("2d"),f=_.createRadialGradient(128,128,4,128,128,122);f.addColorStop(0,"#ffffff"),f.addColorStop(.25,p),f.addColorStop(.65,d),f.addColorStop(1,"rgba(0,0,0,0)"),_.fillStyle=f,_.fillRect(0,0,256,256),_.save(),_.translate(128,128);for(let y=0;y<8;y++){_.rotate(Math.PI/4);const v=y%2===0?120:72,x=y%2===0?11:6,S=_.createLinearGradient(0,0,0,-v);S.addColorStop(0,"#ffffff"),S.addColorStop(.4,p),S.addColorStop(1,"rgba(255,255,255,0)"),_.fillStyle=S,_.beginPath(),_.moveTo(-x,0),_.quadraticCurveTo(0,-v*.5,0,-v),_.quadraticCurveTo(0,-v*.5,x,0),_.closePath(),_.fill()}_.restore();const m=new re(g);return m.colorSpace=$t,m};xs={leafTex:n,leafClusterTex:Ng("green"),dropletTex:o,firePuffTex:h("rgba(255,148,38,0.88)","rgba(195,28,8,0)"),sandPuffTex:h("rgba(220,158,88,0.80)","rgba(120,72,28,0)"),healPuffTex:h("rgba(167,243,208,0.82)","rgba(16,185,129,0)"),glowTex:Go("#ffffff","#ffe49c","rgba(0,0,0,0)"),starFlares:{kim:u("#fff3b0","rgba(245,197,66,0.55)"),moc:u("#d9f99d","rgba(34,197,94,0.55)"),thuy:u("#e0f2fe","rgba(56,189,248,0.55)"),hoa:u("#fef08a","rgba(255,69,0,0.55)"),tho:u("#fde68a","rgba(217,119,6,0.55)")},goldFissureTex:l("#fff6c2","rgba(245,197,66,0.55)"),earthFissureTex:l("#ffd269","rgba(217,119,6,0.55)"),runes:{kim:c("#f5c542"),moc:c("#34d399"),thuy:c("#38bdf8"),hoa:c("#ff5722"),tho:c("#e09f42")}};for(const p of Object.values(xs))for(const d of p.isTexture?[p]:Object.values(p))d.userData.shared=!0;return xs}const kr=`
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
`;function xr(s=1){return new tn({uniforms:{uTime:{value:0},uOpacity:{value:1},uIntensity:{value:s}},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        float sway = sin(uv.y * 8.0 - uTime * 11.0 + p.x * 2.0) * 0.12 * uv.y;
        p.x += sway;
        p.z += cos(uv.y * 7.0 - uTime * 9.0) * 0.1 * uv.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      uniform float uIntensity;
      varying vec2 vUv;
      ${kr}
      void main() {
        float n = fbm(vec2(vUv.x * 7.0, vUv.y * 4.5 - uTime * 5.2));
        float n2 = fbm(vec2(vUv.x * 13.0 + 1.4, vUv.y * 8.0 - uTime * 8.4));
        float flame = n * 0.65 + n2 * 0.35;
        // Soft wispy flame taper at top & bottom!
        float vMask = smoothstep(0.0, 0.16, vUv.y) * (1.0 - smoothstep(0.25, 1.0, vUv.y + (flame - 0.5) * 0.45));
        float shape = smoothstep(0.24, 0.72, flame * vMask * 1.45);
        vec3 col = mix(vec3(0.85, 0.14, 0.03), vec3(1.0, 0.52, 0.06), smoothstep(0.2, 0.62, flame));
        col = mix(col, vec3(1.0, 0.96, 0.72), smoothstep(0.62, 0.9, flame * (1.15 - vUv.y * 0.4)));
        gl_FragColor = vec4(col * 1.35 * uIntensity, shape * uOpacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,blending:jn,depthWrite:!1,side:oe})}function vr(){return new tn({uniforms:{uTime:{value:0},uOpacity:{value:.9}},vertexShader:`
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
      ${kr}
      void main() {
        float w = fbm(vec2(vUv.x * 8.0 + uTime * 1.2, vUv.y * 6.0 - uTime * 4.2));
        float w2 = fbm(vec2(vUv.x * 16.0 - uTime * 2.0, vUv.y * 10.0 - uTime * 6.5));
        float foam = smoothstep(0.58, 0.84, w * 0.6 + w2 * 0.4) + smoothstep(0.76, 0.98, vUv.y) * 0.65;
        vec3 deep = vec3(0.04, 0.44, 0.86);
        vec3 aqua = vec3(0.32, 0.86, 1.0);
        vec3 col = mix(deep, aqua, w * 0.75 + 0.2);
        col = mix(col, vec3(0.96, 0.99, 1.0), clamp(foam, 0.0, 0.95));
        float edgeFade = smoothstep(0.0, 0.14, vUv.y) * (1.0 - smoothstep(0.86, 1.0, vUv.y));
        float alpha = (0.48 + w * 0.35 + foam * 0.25) * edgeFade * uOpacity;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.94));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1,side:oe})}function Cr(s,t=16777215){return new tn({uniforms:{uTime:{value:0},uEdge:{value:new Nt(s)},uCore:{value:new Nt(t)},uOpacity:{value:1}},vertexShader:`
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
      ${kr}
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
    `,transparent:!0,blending:jn,depthWrite:!1,side:oe})}function Zg(){return new tn({uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uTime; uniform float uOpacity; varying vec2 vUv;
      ${kr}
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
    `,transparent:!0,depthWrite:!1,side:oe})}const Z1={kim:[{peakTime:.16,cam:[5.4,3,8.2],target:[0,1.5,2.8]},{peakTime:.4,cam:[9.2,4.6,12.2],target:[0,1.4,5]},{peakTime:.62,cam:[5.8,3.2,8.6],target:[0,1.6,3.2]},{peakTime:.56,cam:[9,5.4,11.4],target:[0,2.1,5.2]},{peakTime:.92,cam:[15.2,8.5,17.6],target:[0,5,5.2]}],moc:[{peakTime:.62,cam:[5.6,3.2,9.8],target:[0,1.3,5.2]},{peakTime:.75,cam:[6.8,3.6,9.5],target:[0,1.8,4.2]},{peakTime:1.05,cam:[6.8,3.8,7.8],target:[0,2.2,.2]},{peakTime:.92,cam:[9.5,6.2,11.2],target:[0,1.6,3.8]},{peakTime:1.15,cam:[12.5,7.8,14.2],target:[0,5.4,0]}],thuy:[{peakTime:.34,cam:[5.6,3,9.2],target:[0,1.5,4.2]},{peakTime:.45,cam:[6.5,3.4,9.6],target:[0,1.6,4.8]},{peakTime:.62,cam:[7.8,4.2,11.8],target:[0,2,6.2]},{peakTime:.68,cam:[8.8,5.8,10.4],target:[0,3.8,.2]},{peakTime:.85,cam:[17.2,9.4,20.5],target:[0,4.2,7.6]}],hoa:[{peakTime:.26,cam:[5.6,2.9,9.2],target:[0,1.5,4.8]},{peakTime:.68,cam:[7.6,4.2,10.6],target:[0,1.8,3.2]},{peakTime:.58,cam:[11.2,4.4,15.8],target:[0,1.5,6.8]},{peakTime:.68,cam:[9.6,5.2,12.8],target:[0,2.4,6.6]},{peakTime:1.02,cam:[12.8,7.8,14.4],target:[0,3.6,1.2]}],tho:[{peakTime:.56,cam:[7.2,4,11.4],target:[0,1.4,5.8]},{peakTime:1,cam:[7.8,4.4,10.4],target:[0,1.8,5.4]},{peakTime:.78,cam:[7.6,4,10.2],target:[0,2,4.2]},{peakTime:.92,cam:[9.4,5.6,12.6],target:[0,2.2,6.6]},{peakTime:.98,cam:[12.8,7.4,15.2],target:[0,3.8,6.4]}]};function _l(s=2,t=Math.PI*.85,e=.85,n=36){const i=[],r=[],a=[];for(let c=0;c<=n;c++){const l=c/n,h=(l-.5)*t,u=Math.pow(Math.sin(l*Math.PI),.72),p=e*u,d=s+p*.32,g=Math.max(.15,s-p*.75),_=Math.sin(l*Math.PI)*.14;if(i.push(Math.sin(h)*g,-_,Math.cos(h)*g),i.push(Math.sin(h)*d,_,Math.cos(h)*d),r.push(l,0,l,1),c<n){const f=c*2;a.push(f,f+1,f+2,f+1,f+3,f+2)}}const o=new be;return o.setAttribute("position",new qt(i,3)),o.setAttribute("uv",new qt(r,2)),o.setIndex(a),o.computeVertexNormals(),o}function Ra(s=.65,t=3.2,e=1){const n=new At(s*.04,s,t,7,5);n.translate(0,t*.5,0);const i=n.attributes.position;for(let r=0;r<i.count;r++){const a=i.getX(r),o=i.getY(r),c=i.getZ(r),l=o/t,h=Math.atan2(c,a),u=.78+.36*Math.abs(Math.sin(h*3+e*1.7+l*2.2)),p=Math.sin(l*Math.PI*.9+e)*s*.38*l,d=Math.cos(l*Math.PI*.7+e*2.1)*s*.32*l;i.setXYZ(r,a*u+p,o,c*u+d)}return n.computeVertexNormals(),n}function xl(s=6,t=3.4,e=3.2,n=24,i=18){const r=[],a=[],o=[];for(let h=0;h<=i;h++){const u=h/i,p=Math.sin(u*Math.PI*.66)*t,d=-Math.cos(u*Math.PI*.92)*e*.55+Math.pow(u,2.3)*e*.82;for(let g=0;g<=n;g++){const _=g/n,f=(_-.5)*s,m=.72+.34*Math.sin(_*Math.PI)+Math.sin(_*Math.PI*5)*.08;r.push(f,p*m,d*m),a.push(_,u)}}const c=n+1;for(let h=0;h<i;h++)for(let u=0;u<n;u++){const p=h*c+u,d=p+1,g=p+c,_=g+1;o.push(p,d,g,d,_,g)}const l=new be;return l.setAttribute("position",new qt(r,3)),l.setAttribute("uv",new qt(a,2)),l.setIndex(o),l.computeVertexNormals(),l}function $g(s,t,e,n=1){const i=new At(s,t,e,14,6,!1);i.translate(0,e*.5,0);const r=i.attributes.position;for(let a=0;a<r.count;a++){const o=r.getX(a),c=r.getY(a),l=r.getZ(a),h=c/e,u=Math.atan2(l,o),p=1+Math.sin(u*5+n)*.16*(1-h*.4)+Math.cos(u*8-h*4)*.08;r.setXYZ(a,o*p,c,l*p)}return i.computeVertexNormals(),i}function De(s,t,e,n=28,i=10){const r=new Mn(s),a=new rn(r,n,1,i,!1),o=a.attributes.position,c=r.computeFrenetFrames(n,!1),l=new R,h=new R;for(let u=0;u<=n;u++){const p=u/n;r.getPointAt(p,l);const d=t*(1-p)+e*p,g=c.normals[u],_=c.binormals[u];for(let f=0;f<=i;f++){const m=u*(i+1)+f,y=f/i*Math.PI*2;h.copy(l).addScaledVector(g,Math.cos(y)*d).addScaledVector(_,Math.sin(y)*d),o.setXYZ(m,h.x,h.y,h.z)}}return a.computeVertexNormals(),a}function yr(s=1){const t=new Ot,e=new Lt({color:16106818,emissive:14261030,emissiveIntensity:.95,metalness:.92,roughness:.18}),n=new Lt({color:3353893,emissive:8214288,emissiveIntensity:.45,metalness:.78,roughness:.25}),i=new bn({color:16773273,emissive:16762916,emissiveIntensity:1.5,roughness:.08,clearcoat:1}),r=new P(new At(.045*s,.052*s,.48*s,14),n);r.position.y=-.24*s;const a=new P(new le(.085*s,1),e);a.position.y=-.52*s;const o=new He;o.moveTo(0,-.08),o.bezierCurveTo(.22,-.05,.42,.04,.56,.24),o.bezierCurveTo(.36,.16,.2,.14,0,.2),o.bezierCurveTo(-.2,.14,-.36,.16,-.56,.24),o.bezierCurveTo(-.42,.04,-.22,-.05,0,-.08);const c=new je(o,{depth:.07,bevelEnabled:!0,bevelThickness:.025,bevelSize:.02,bevelSegments:3});c.scale(s,s,s),c.translate(0,0,-.035*s),t.add(new P(c,e));const l=new He;l.moveTo(0,.06),l.bezierCurveTo(.18,.16,.16,.85,.14,1.62),l.quadraticCurveTo(.09,1.92,0,2.22),l.quadraticCurveTo(-.09,1.92,-.14,1.62),l.bezierCurveTo(-.16,.85,-.18,.16,0,.06);const h=new je(l,{depth:.04,bevelEnabled:!0,bevelThickness:.03,bevelSize:.025,bevelSegments:3});h.scale(s,s,s),h.translate(0,0,-.02*s),t.add(new P(h,n));const u=new P(new At(.024*s,.035*s,1.65*s,10),i);u.scale.set(1.2,1,2.1),u.position.y=1.05*s;const p=new P(new le(.12*s,1),i);return p.scale.set(.85,1.35,.6),p.position.y=.08*s,t.add(r,a,u,p),t}function vs(s=1){const t=new Ot,e=new Lt({color:3462041,emissive:1483594,emissiveIntensity:.65,roughness:.28,side:oe}),n=new Lt({color:15531211,emissive:8843180,emissiveIntensity:1.05,side:oe}),i=new He;i.moveTo(0,0),i.bezierCurveTo(.22,.18,.24,.56,0,.82),i.bezierCurveTo(-.24,.56,-.22,.18,0,0);const r=new je(i,{depth:.02,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:2});r.scale(s,s,s);const a=new P(new ce(.22*s,16,14),n);a.position.y=.22*s,t.add(a);for(let o=0;o<2;o++){const c=o===0?6:9;for(let l=0;l<c;l++){const h=l/c*Math.PI*2+o*.35,u=new P(r,o===0?n:e);u.position.set(Math.cos(h)*(.16+o*.14)*s,.08*s,Math.sin(h)*(.16+o*.14)*s),u.rotation.y=-h+Math.PI/2,u.rotation.x=.45+o*.46,t.add(u)}}return t}function vl(s=8843180){const t=new Ot,e=new se({color:s,side:oe,transparent:!0,opacity:.92,blending:fe}),n=new He;n.moveTo(0,0),n.bezierCurveTo(.14,.22,.34,.18,.24,.02),n.bezierCurveTo(.3,-.14,.12,-.2,0,0);const i=new Us(n),r=new P(i,e),a=new P(i,e);return a.rotation.y=Math.PI,t.add(r,a),t.userData.leftW=r,t.userData.rightW=a,t}function Jg(s=1){const t=new Ot,e=new bn({color:3718648,emissive:165063,emissiveIntensity:1.15,roughness:.08,clearcoat:1,transparent:!0,opacity:.9}),n=new Lt({color:15780201,emissive:11830821,emissiveIntensity:.4,metalness:.9,roughness:.2}),i=new P(new At(.045*s,.055*s,2.2*s,14),e),r=new P(new Jt(.42*s,.06*s,12,24,Math.PI),n);r.rotation.z=Math.PI,r.position.y=1.35*s;const a=new P(new le(.14*s,1),e);return a.scale.set(.8,4.2,.5),a.position.y=1.82*s,[-1,1].forEach(o=>{const c=[new R(0,1.32*s,0),new R(o*.38*s,1.48*s,0),new R(o*.44*s,1.98*s,0)];t.add(new P(De(c,.075*s,.01*s,14,8),e))}),t.add(i,r,a),t}function Pa(s=1,t=16,e=null){const n=new Ot,i=e||new bn({color:3718648,emissive:165063,emissiveIntensity:1.1,roughness:.1,clearcoat:1,transparent:!0,opacity:.88}),r=new se({color:14742270,transparent:!0,opacity:.92,blending:fe}),a=[];for(let l=0;l<=t;l++){const h=l/t;a.push(new R(Math.sin(h*Math.PI*3)*.52*s,Math.cos(h*Math.PI*2.2)*.36*s,-h*5.2*s))}n.add(new P(De(a,.32*s,.03*s,36,12),i));for(let l=1;l<t-2;l+=2){const h=[a[l].clone(),a[l].clone().add(new R(0,.45*s,-.25*s)),a[l].clone().add(new R(0,.58*s,-.68*s))];n.add(new P(De(h,.08*s,.01*s,10,6),r))}const o=new Ot;o.position.copy(a[0]);const c=new P(new ce(.36*s,18,14),i);return c.scale.set(.88,.78,1.68),c.position.z=.35*s,o.add(c),[-1,1].forEach(l=>{const h=[new R(l*.18*s,.22*s,.05*s),new R(l*.36*s,.52*s,-.32*s),new R(l*.28*s,.72*s,-.82*s)];o.add(new P(De(h,.065*s,.01*s,12,7),r));const u=[new R(l*.24*s,-.02*s,.62*s),new R(l*.58*s,-.14*s,.32*s),new R(l*.82*s,.12*s,-.25*s)];o.add(new P(De(u,.024*s,.006*s,12,6),r));const p=new P(new ce(.085*s,10,10),new se({color:16777215}));p.position.set(l*.24*s,.1*s,.42*s),o.add(p)}),n.add(o),n}function jg(s=1){const t=new Ot,e=new Lt({color:16738842,emissive:16726784,emissiveIntensity:1.5,roughness:.2}),n=new se({color:16774064}),i=new P(new At(.026*s,.026*s,1.55*s,10),e),r=new P(new le(.11*s,1),n);return r.scale.set(.85,2.3,.5),r.position.y=.92*s,t.add(i,r),t}function Qg(s=1,t=null){const e=new Ot,n=new Lt({color:16758531,emissive:16738816,emissiveIntensity:1.45,roughness:.2}),i=t||new Lt({color:16729370,emissive:14229248,emissiveIntensity:1.35,roughness:.22,side:oe}),r=new se({color:16774592}),a=[new R(0,-.05*s,-.95*s),new R(0,.08*s,.15*s),new R(0,.28*s,1.05*s)];e.add(new P(De(a,.34*s,.18*s,18,12),n));const o=new P(new ce(.24*s,16,14),r);o.position.set(0,.3*s,1.12*s);const c=new P(new qe(.09*s,.42*s,8),n);c.rotation.x=Math.PI/2+.15,c.position.set(0,.24*s,1.44*s),e.add(o,c);const l=new He;l.moveTo(0,0),l.bezierCurveTo(.24,.35,.18,1.15,0,1.65),l.bezierCurveTo(-.18,1.15,-.14,.35,0,0);const h=new Us(l,12);h.scale(s,s,s);const u=g=>{const _=new Ot;_.position.set(g*.24*s,.15*s,.25*s);for(let f=0;f<6;f++){const m=new P(h,f%2===0?n:i);m.scale.set(.8+f*.12,.85+f*.22,1),m.rotation.z=-g*(Math.PI/2-.14+f*.05),m.rotation.y=-g*(.15+f*.11),m.position.set(g*(.28+f*.24)*s,.06*s,(.3-f*.24)*s),_.add(m)}return _},p=u(-1),d=u(1);e.add(p,d),e.userData.leftWing=p,e.userData.rightWing=d;for(let g=-1;g<=1;g++){const _=[new R(g*.14*s,0,-.85*s),new R(g*.52*s,.28*s,-2*s),new R(g*.24*s,-.22*s,-3.3*s),new R(g*.62*s,.18*s,-4.6*s)];e.add(new P(De(_,(g===0?.15:.1)*s,.015*s,22,8),g===0?r:i))}return e}function t1(s=1){const t=new Ot,e=new Lt({color:9724472,emissive:6042642,emissiveIntensity:.4,roughness:.72}),n=new Lt({color:15117374,emissive:10052885,emissiveIntensity:.62,metalness:.88,roughness:.25}),i=new P(new At(.42*s,.56*s,1.35*s,14),e);i.position.y=.68*s;const r=new P(new Jt(.49*s,.095*s,10,20),n);r.rotation.x=Math.PI/2,r.position.y=1.18*s;const a=new P(new ce(.62*s,16,14),e);a.scale.set(1.05,.92,.55),a.position.y=1.72*s;const o=new P(new le(.26*s,1),n);o.scale.set(1,1.25,.38),o.position.set(0,1.72*s,.34*s),t.add(i,r,a,o);for(let l=0;l<4;l++){const h=(-.42+l*.28)*s,u=[new R(h,2.08*s,.02*s),new R(h,2.55*s,.16*s),new R(h,2.86*s,.48*s)];t.add(new P(De(u,.135*s,.085*s,12,8),l%2===0?e:n))}const c=[new R(.54*s,1.68*s,.14*s),new R(.76*s,2.04*s,.32*s),new R(.64*s,2.28*s,.56*s)];return t.add(new P(De(c,.145*s,.09*s,10,8),e)),t}function e1(s=1){const t=new Ot,e=new Lt({color:9724472,emissive:7028502,emissiveIntensity:.45,roughness:.64}),n=new Lt({color:15117630,emissive:11893274,emissiveIntensity:.72,metalness:.9,roughness:.22}),i=new bn({color:16765286,emissive:16096779,emissiveIntensity:1.6,roughness:.1,clearcoat:1}),r=new P(new At(.18*s,.24*s,6.2*s,16),n);r.position.y=3.1*s;const a=new P(new Jt(.32*s,.09*s,10,20),n);a.position.y=-.1*s;const o=[new Z(.02,-1.9*s),new Z(.95*s,-1.9*s),new Z(1.22*s,-1.55*s),new Z(1.22*s,1.55*s),new Z(.95*s,1.9*s),new Z(.02,1.9*s)],c=new P(new an(o,8),e);c.rotation.z=Math.PI/2,c.position.y=6.2*s;const l=new P(new At(1.3*s,1.3*s,1.15*s,8),n);return l.rotation.z=Math.PI/2,l.position.y=6.2*s,[-1,1].forEach(h=>{const u=new P(new le(.62*s,1),i);u.scale.set(1,1.25,.42),u.position.set(0,6.2*s,h*1.32*s),t.add(u)}),t.add(r,a,c,l),t}function n1(s,t,e,n,i){const{id:r,colorHex:a}=t,o=(wi?16:36)+e*6,c=new Lt({color:a,emissive:a,emissiveIntensity:r==="tho"?.16:1.15,roughness:.32,metalness:r==="kim"?.66:.1}),l=r==="tho"?new Zn(1):new le(1),h=new Uo(l,c,o);h.position.copy(n),h.frustumCulled=!1;const u=new Ae,p=[],d={kim:14,moc:5,thuy:17,hoa:3,tho:23}[r];for(let _=0;_<o;_++){const f=_*2.39996,m=1.3+_%7*.48+e*.35,y=e===0?6:e===1?3:1.5;p.push(new R(Math.sin(f)*m,1.8+_*13%8*.75,Math.cos(f)*m).addScaledVector(i,y)),h.setColorAt(_,new Nt(_%3===0?16770987:16777215))}const g={kim:4.2,moc:1.8,thuy:2.5,hoa:3.1,tho:1.2}[r];s(h,1.05+e*.1,(_,f,m)=>{for(let y=0;y<o;y++){const v=Math.max(0,f-y%6*.028),x=p[y];u.position.copy(x).multiplyScalar(v),u.position.y-=d*v*v*.5,r==="moc"&&(u.position.x+=Math.sin(7*v+y)*v*.7);const S=u.position.y<-1.2?0:(r==="tho"?.155:.055)*Math.min(1,v*18)*Math.max(0,1-f/m);u.scale.set(S,S*g,S*(r==="moc"?.24:.8)),u.rotation.set(y+f*4,y*1.7,f*6.5),u.updateMatrix(),h.setMatrixAt(y,u.matrix)}h.instanceMatrix.needsUpdate=!0})}function $1({scene:s,vfxEffects:t,element:e,skillIdx:n,playerPos:i,playerFacing:r,travelDistance:a,groundAt:o}){const c=fh(),l=new R(Math.sin(r),0,Math.cos(r)),h=new R(l.z,0,-l.x),u=i.clone().add(new R(0,1.35,0)),p=(_,f,m)=>{s.add(_),t.push({mesh:_,age:0,maxAge:f,update:m})};n1(p,e,n,u,l);const d=(_,f,m,y,v=.08)=>{const x=new P(new ve(m*2,m*2),new se({map:c.runes[f]||c.runes.kim,transparent:!0,opacity:.92,blending:fe,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.set(_.x,((o==null?void 0:o(_.x,_.z))??_.y)+v,_.z),p(x,y,(S,M,T)=>{const C=M/T,E=C<.15?.35+C/.15*.65:1+C*.2;x.scale.setScalar(E),x.rotation.z+=S*.9,x.material.opacity=Math.max(0,.92*(1-Math.max(0,(C-.55)/.45)))})},g=e.id;if(g==="kim"){if(n===0){const _=new Ot,f=Cr(16106818,16777215),m=_l(1.95,Math.PI*.92,.95,36);[-.72,.72].forEach(v=>{const x=new P(m,f);x.rotation.z=v,_.add(x)});const y=new Ne(new Re({map:c.starFlares.kim,transparent:!0,blending:fe,depthWrite:!1}));y.scale.set(2.8,2.8,1),y.position.set(0,0,1.85),_.add(y);for(let v=0;v<8;v++){const x=new Ne(new Re({map:c.glowTex,transparent:!0,blending:fe,depthWrite:!1}));x.scale.set(.62,.62,1),x.position.set((v%4-1.5)*.75,(v%2-.5)*.95,.6-v*.25),_.add(x)}_.position.copy(u).addScaledVector(l,.8),_.rotation.y=r,p(_,.62,(v,x,S)=>{f.uniforms.uTime.value=x,f.uniforms.uOpacity.value=Math.max(0,1-Math.max(0,(x/S-.52)/.48)),_.position.addScaledVector(l,18*v),_.scale.setScalar(1+x/S*.6)})}else if(n===1){const _=new Ot;_.position.copy(i),_.rotation.y=r;const f=Cr(16106818,16775372),m=[new R(0,1.2,.2),new R(-.35,1.32,3.6),new R(.35,1.25,7.2),new R(0,1.35,10.6)];_.add(new P(De(m,.08,.34,28,8),f));const y=_l(1.75,Math.PI*.82,.72,28);for(let v=0;v<3;v++){const x=2.2+v*3.1,S=new Ot;S.position.set(v%2===0?-.45:.45,1.35,x);const M=yr(.95);M.position.set(.35,-.1,.2),M.rotation.set(1.12,0,v%2===0?-.85:.85);const T=new P(y,f);T.rotation.set(.2,0,v%2===0?.58:-.58);const C=new Ne(new Re({map:c.starFlares.kim,transparent:!0,blending:fe,depthWrite:!1}));C.scale.set(2.3,2.3,1),S.add(M,T,C),_.add(S)}p(_,1.15,(v,x,S)=>{f.uniforms.uTime.value=x,f.uniforms.uOpacity.value=Math.max(0,1-x/S),_.scale.set(1,1,Math.min(1,x/.19)*(a??10)/10)})}else if(n===2){const _=u.clone().addScaledVector(l,-.55);for(let f=0;f<6;f++){const m=(f-2.5)*.34,y=(f-2.5)*.62,v=1.25-Math.abs(f-2.5)*.24,x=yr(.82),S=new Ne(new Re({map:c.glowTex,transparent:!0,blending:fe,opacity:.7,depthWrite:!1}));S.scale.set(.85,.85,1),x.add(S);const M=_.clone().addScaledVector(h,y);M.y=i.y+v+.8,x.position.copy(M),x.lookAt(M.clone().addScaledVector(l,12)),x.rotateX(Math.PI/2);const T=.42+f*.11;p(x,1.55,(C,E,w)=>{if(E<T)x.position.y=M.y+Math.sin(E*8+f)*.1,x.rotation.z=m*.35;else{const D=l.clone().addScaledVector(h,-m*.12).normalize();x.position.addScaledVector(D,26*C),x.rotateY(C*10),E>w-.28&&x.scale.setScalar(Math.max(.01,(w-E)/.28))}})}}else if(n===3){const _=new Ot;_.position.copy(i).addScaledVector(l,1.4),_.rotation.y=r;const f=yr(3.3);f.position.set(0,2.2,0),f.rotation.x=-.95,_.add(f);const m=new Ot,y=new P(new ve(3.8,12.6),new se({map:c.goldFissureTex,transparent:!0,blending:fe,depthWrite:!1}));y.rotation.x=-Math.PI/2,y.position.set(0,.08,6.2),m.add(y);const v=new bn({color:16106818,emissive:14261030,emissiveIntensity:1.05,metalness:.82,roughness:.18,clearcoat:1});for(let S=0;S<8;S++){const M=new P(Ra(.46,2.2+S%3*.75,S+1),v);M.position.set(S%2===0?-.95:.95,0,1.8+S*1.25),M.rotation.z=S%2===0?.28:-.28,m.add(M)}const x=new Ne(new Re({map:c.starFlares.kim,transparent:!0,blending:fe,depthWrite:!1}));x.scale.set(4.5,4.5,1),x.position.set(0,1.4,5.2),m.add(x),m.scale.set(1,.01,.01),_.add(m),p(_,1.85,(S,M,T)=>{const C=Math.min(1,M/.36),E=1-Math.pow(1-C,3);if(f.rotation.x=-.95+E*2.48,M>=.3){const w=Math.min(1,(M-.3)/.26);m.scale.set(1,w,w)}M>T-.4&&_.scale.setScalar(Math.max(.01,(T-M)/.4))})}else{const _=i.clone().addScaledVector(l,5.5);d(_,"kim",8.5,2.4);const f=new P(new ve(11.5,11.5),new se({map:c.runes.kim,transparent:!0,opacity:.92,blending:fe,side:oe,depthWrite:!1}));f.rotation.x=Math.PI/2,f.position.set(_.x,_.y+11.4,_.z),p(f,2.4,(S,M,T)=>{f.rotation.z+=S*1.8,f.material.opacity=Math.max(0,.92*(1-M/T))});const m=yr(4.2);m.rotation.x=Math.PI,m.position.set(_.x,_.y+18.5,_.z),p(m,2.6,(S,M,T)=>{const C=Math.min(1,M/.45);m.position.y=_.y+18.5-C*C*9.8,M>T-.45&&m.scale.setScalar(Math.max(.01,(T-M)/.45))});const y=new bn({color:3879718,emissive:15381256,emissiveIntensity:.72,metalness:.85,roughness:.2,clearcoat:1}),v=new Ot;v.position.copy(_);for(let S=0;S<12;S++){const M=S/12*Math.PI*2,T=S%2===0?4.8:7,C=new P(Ra(.75,4.2+S%3*1.4,S+11),y);C.position.set(Math.cos(M)*T,0,Math.sin(M)*T),C.rotation.z=-Math.cos(M)*.34,C.rotation.x=Math.sin(M)*.34,v.add(C)}const x=new Ne(new Re({map:c.starFlares.kim,transparent:!0,blending:fe,depthWrite:!1}));x.scale.set(8.5,8.5,1),x.position.y=2.6,v.add(x),v.scale.setScalar(.01),p(v,2.5,(S,M,T)=>{if(M<.42)return;const C=Math.min(1,(M-.42)/.25),E=M>T-.45?Math.max(.01,(T-M)/.45):1;v.scale.setScalar(C*E)})}return}if(g==="moc"){const _=new Lt({color:1474620,emissive:1409085,emissiveIntensity:.58,roughness:.52});if(n===0){const f=i.clone().addScaledVector(l,7.2);o&&(f.y=o(f.x,f.z));const m=new P(new ce(.32,16,14),new Lt({color:8843180,emissive:2278750,emissiveIntensity:1.5}));m.position.copy(u),p(m,.42,(v,x,S)=>{const M=Math.min(1,x/S);m.position.lerpVectors(u,f,M),m.position.y+=4*M*(1-M)*3.1}),d(f,"moc",2.8,1.35);const y=new Ot;y.position.copy(f),y.add(vs(1.85));for(let v=0;v<4;v++){const x=v/4*Math.PI*2+.4,S=vs(1.05);S.position.set(Math.cos(x)*1.45,.02,Math.sin(x)*1.45),y.add(S)}for(let v=0;v<12;v++){const x=new Ne(new Re({map:c.leafTex,transparent:!0,depthWrite:!1})),S=v/12*Math.PI*2;x.scale.set(.75,.75,1),x.position.set(Math.cos(S)*1.65,.8+v%3*.55,Math.sin(S)*1.65),y.add(x)}y.scale.setScalar(.01),p(y,1.35,(v,x,S)=>{if(x<.36)return;const M=Math.min(1,(x-.36)/.22),T=x>S-.3?Math.max(.01,(S-x)/.3):1;y.scale.setScalar(M*T),y.rotation.y+=v*.7})}else if(n===1){const f=new Ot;f.position.copy(i).addScaledVector(l,4.4),f.rotation.y=r;for(let m=0;m<7;m++){const y=(m-3)/3,v=y*3.8,x=-y*y*1.35,S=3.2-Math.abs(y)*.72,M=[new R(v-.55,0,x),new R(v-.2,S*.68,x+.22),new R(v+.18,S,x-.08),new R(v+.58,S*.45,x+.18),new R(v+.72,0,x)];f.add(new P(De(M,.18,.11,24,9),_));const T=new Ne(new Re({map:c.leafClusterTex,transparent:!0,depthWrite:!1}));T.scale.set(2.2,2.2,1),T.position.set(v+.1,S*.78,x+.15),f.add(T);const C=vs(.68);C.position.set(v,S*.52,x+.32),C.rotation.x=Math.PI/2.2,f.add(C)}f.scale.set(1,.02,1),p(f,2.6,(m,y,v)=>{const x=y/v,S=x<.18?x/.18:x>.8?Math.max(.01,(1-x)/.2):1;f.scale.set(1,S,1)})}else if(n===2){d(i,"moc",3.9,3.6);const f=new Ot;f.position.copy(i);for(let S=0;S<6;S++){const M=S/6*Math.PI,T=[];for(let C=0;C<=16;C++){const E=C/16*Math.PI;T.push(new R(Math.cos(M)*Math.cos(E)*3.4,Math.sin(E)*4.2,Math.sin(M)*Math.cos(E)*3.4))}f.add(new P(new rn(new Mn(T),32,.095,10,!1),_))}const m=Cr(2278750,14285213),y=new P(new ce(3.38,32,20,0,Math.PI*2,0,Math.PI*.5),m);f.add(y);const v=vs(1.45);v.position.y=4.15,f.add(v);const x=[];for(let S=0;S<10;S++){const M=vl(S%2===0?8843180:16707722),T=S/10*Math.PI*2;f.add(M),x.push({bf:M,a:T,r:1.4+S%3*.65,yOff:S%4*.85})}p(f,3.6,(S,M,T)=>{m.uniforms.uTime.value=M,m.uniforms.uOpacity.value=.35;const C=M/T,E=C<.16?C/.16:C>.82?Math.max(.01,(1-C)/.18):1;f.scale.setScalar(E),v.rotation.y+=S*1.4;for(const w of x){const D=w.a+M*1.6;w.bf.position.set(Math.cos(D)*w.r,.4+(M*1.3+w.yOff)%3.2,Math.sin(D)*w.r),w.bf.rotation.y=-D;const H=Math.sin(M*16+w.a)*.78;w.bf.userData.leftW.rotation.y=H,w.bf.userData.rightW.rotation.y=Math.PI-H}})}else if(n===3){const f=new Ot;f.position.copy(i),f.rotation.y=r;for(let m=0;m<6;m++){const y=(m-2.5)/2.5*1.18,v=[];for(let T=0;T<=14;T++){const C=.8+T*.92,E=Math.sin(T*.75+m*1.3)*.65;v.push(new R(Math.sin(y)*C+Math.cos(y)*E,.12+Math.abs(Math.sin(T*.65+m))*.68,Math.cos(y)*C-Math.sin(y)*E))}f.add(new P(De(v,.24,.08,32,9),_));const x=v[v.length-1],S=[];for(let T=0;T<=14;T++){const C=T/14,E=C*Math.PI*3.5,w=.68*(1-C*.68);S.push(new R(x.x+Math.cos(E)*w,C*3.5,x.z+Math.sin(E)*w))}f.add(new P(De(S,.14,.02,24,8),_));const M=vs(1);M.position.set(x.x,.08,x.z),f.add(M)}f.scale.setScalar(.05),p(f,2.3,(m,y,v)=>{const x=y/v,S=x<.26?x/.26:x>.78?Math.max(.01,(1-x)/.22):1;f.scale.setScalar(S)})}else{d(i,"moc",9,3.2);const f=new Ot;f.position.copy(i).addScaledVector(l,-1.8);const m=new Lt({color:7268279,emissive:1483594,emissiveIntensity:.88,roughness:.34,transparent:!0,opacity:.94}),y=[new R(0,0,0),new R(.45,4.2,.25),new R(-.3,8.6,-.15),new R(0,12.6,0)];f.add(new P(De(y,1.15,.42,26,14),m));for(let T=0;T<8;T++){const C=T/8*Math.PI*2,E=[new R(Math.cos(C)*.7,2.2,Math.sin(C)*.7),new R(Math.cos(C)*2.8,.75,Math.sin(C)*2.8),new R(Math.cos(C+.18)*5.4,.28,Math.sin(C+.18)*5.4),new R(Math.cos(C+.25)*7.2,.08,Math.sin(C+.25)*7.2)];f.add(new P(De(E,.38,.04,18,9),m))}const v=new se({map:c.leafClusterTex,alphaTest:.25,side:oe,transparent:!0,opacity:.96}),x=new ve(7.2,7.2);for(let T=0;T<22;T++){const C=T/22*Math.PI*2,E=1.4+T%4*1.6,w=new P(x,v);w.position.set(Math.cos(C)*E,11.4+T%3*1.3,Math.sin(C)*E),w.rotation.set((T%3-1)*.42,C,0),f.add(w)}const S=[];for(let T=0;T<18;T++){const C=vl(T%2===0?8843180:16638023);f.add(C),S.push({mesh:C,a:T/18*Math.PI*2,r:2.6+T%4*1.5,y:1.5+T%5*2})}const M=[];for(let T=0;T<18;T++){const C=new Ne(new Re({map:c.leafTex,transparent:!0,depthWrite:!1}));C.scale.set(.68,.68,1),f.add(C),M.push({lf:C,a:T/18*Math.PI*2,r:1.8+T%4*1.7,phase:T*.6})}f.scale.setScalar(.05),p(f,3.2,(T,C,E)=>{const w=C/E,D=w<.22?w/.22:w>.78?Math.max(.01,(1-w)/.22):1;f.scale.setScalar(D),f.rotation.y+=T*.22;for(const H of S){const z=H.a+C*1.8;H.mesh.position.set(Math.cos(z)*(H.r+C*.8),H.y+Math.sin(C*4+H.a)*.55,Math.sin(z)*(H.r+C*.8));const J=Math.sin(C*18+H.a)*.82;H.mesh.userData.leftW.rotation.y=J,H.mesh.userData.rightW.rotation.y=Math.PI-J}for(const H of M){const z=11.2-(C*3.8+H.phase*2.4)%10.6;H.lf.position.set(Math.cos(H.a+C)*H.r,Math.max(.2,z),Math.sin(H.a+C)*H.r)}})}return}if(g==="thuy"){if(n===0)[-.65,.65,0].forEach((_,f)=>{const m=Jg(f===2?1.15:.85),y=[];for(let S=0;S<=16;S++){const M=S/16,T=M*Math.PI*4;y.push(new R(Math.cos(T)*.28,-.8+M*2.7,Math.sin(T)*.28))}m.add(new P(De(y,.015,.055,24,6),new se({color:14742270,transparent:!0,opacity:.88,blending:fe})));const v=u.clone().addScaledVector(h,_);m.position.copy(v),m.lookAt(v.clone().add(l)),m.rotateX(Math.PI/2);const x=f*.09;p(m,.78,(S,M,T)=>{if(M<x){m.visible=!1;return}m.visible=!0,m.position.addScaledVector(l,23*S),m.rotateY(S*11),M>T-.18&&m.scale.setScalar(Math.max(.01,(T-M)/.18))})});else if(n===1){const _=vr(),f=new Ot,m=new P(xl(4.8,2.8,2.6,22,16),_);m.position.set(0,.05,.6),f.add(m);for(let y=0;y<10;y++){const v=new Ne(new Re({map:c.dropletTex,transparent:!0,opacity:.85,depthWrite:!1}));v.scale.set(1.15,1.15,1),v.position.set((y/9-.5)*4.4,2.35,1.35),f.add(v)}f.position.copy(i),f.rotation.y=r,p(f,.95,(y,v,x)=>{_.uniforms.uTime.value=v,_.uniforms.uOpacity.value=Math.max(0,1-v/x*.6),f.position.copy(i).addScaledVector(l,(a??11)*Math.min(1,v/.81));const S=1+v*.45;f.scale.set(S,Math.max(.18,1-v/x*.38),S)})}else if(n===2){const _=vr(),f=new Ot;f.position.copy(i).add(new R(0,1.85,0)),f.rotation.y=r;const m=Pa(1.08,18,_),y=Pa(1.08,18,_);f.add(m,y);const v=[];for(let S=0;S<=24;S++){const M=S/24;v.push(new R(Math.cos(M*Math.PI*4)*1.25,Math.sin(M*Math.PI*4)*.9,M*5))}const x=new P(De(v,.02,.1,32,7),new se({color:12248829,transparent:!0,opacity:.72,blending:fe}));f.add(x),p(f,1.35,(S,M,T)=>{_.uniforms.uTime.value=M;const C=M*12.5,E=M*6.5;m.position.set(Math.cos(E)*1.25,Math.sin(E)*.75,C+2.2),y.position.set(Math.cos(E+Math.PI)*1.25,Math.sin(E+Math.PI)*.75,C+2.2),x.position.z=Math.max(0,C-2.6),x.rotation.z=E*.6,M>T-.3&&f.scale.setScalar(Math.max(.01,(T-M)/.3))})}else if(n===3){d(i,"thuy",5.2,1.85);const _=vr(),f=new Ot;f.position.copy(i);const m=new P(new At(1.15,2.2,8.8,28,10,!0),_);m.position.y=4.4,f.add(m);for(let v=0;v<2;v++){const x=[];for(let S=0;S<=24;S++){const M=S/24,T=M*Math.PI*5+v*Math.PI,C=2.15-M*.85;x.push(new R(Math.cos(T)*C,M*8.8,Math.sin(T)*C))}f.add(new P(De(x,.2,.04,36,8),new se({color:14742270,transparent:!0,opacity:.85,blending:fe})))}const y=new P(new At(4.8,2,2.8,28,4,!0),_);y.position.y=1.4,f.add(y),p(f,1.85,(v,x,S)=>{_.uniforms.uTime.value=x,f.rotation.y+=v*4.2;const M=x/S,T=M<.18?M/.18:M>.76?Math.max(.01,(1-M)/.24):1;f.scale.set(1+M*.28,T,1+M*.28)})}else{const _=vr(),f=new Ot;f.position.copy(i).addScaledVector(l,2.5),f.rotation.y=r;const m=new P(xl(20.5,9.2,7.6,32,22),_);m.position.set(0,.1,.5),f.add(m);const y=Pa(2.25,20,_);y.position.set(0,6.8,3.6),y.rotation.x=.32,f.add(y);for(let v=0;v<28;v++){const x=new Ne(new Re({map:c.dropletTex,transparent:!0,opacity:.86,depthWrite:!1}));x.scale.set(v<14?2.4:2.8,v<14?2:2.6,1);const S=(v%14-6.5)*1.45;x.position.set(S,v<14?1.1:8.5,v<14?3.5:2.6),f.add(x)}f.scale.setScalar(.2),p(f,2.4,(v,x,S)=>{_.uniforms.uTime.value=x;const M=x/S,T=M<.2?M/.2:M>.8?Math.max(.01,(1-M)/.2):1;f.scale.setScalar(T),f.position.addScaledVector(l,7.2*v),y.position.y=6.8+Math.sin(x*5)*.65})}return}if(g==="hoa"){if(n===0){const _=jg(1.35);_.position.copy(u),_.lookAt(u.clone().add(l)),_.rotateX(Math.PI/2),p(_,.62,f=>{_.position.addScaledVector(l,30*f),_.rotateY(f*18)});for(let f=0;f<6;f++){const m=new P(new ve(1.4+f*.25,1.4+f*.25),new se({map:c.runes.hoa,transparent:!0,opacity:.92,blending:fe,side:oe,depthWrite:!1}));m.position.copy(u).addScaledVector(l,1.5+f*1.45),m.lookAt(m.position.clone().add(l));const y=f*.04;m.visible=!1,p(m,.62,(v,x,S)=>{if(x<y)return;m.visible=!0;const M=(x-y)/(S-y);m.scale.setScalar(1+M*1.15),m.material.opacity=Math.max(0,.92*(1-M))})}}else if(n===1){const _=new Lt({color:3871244,emissive:16729344,emissiveIntensity:1.5,roughness:.4});[{side:-1.8,dist:3.4,det:.24},{side:0,dist:4.8,det:.36},{side:1.8,dist:3.4,det:.48}].forEach(m=>{const y=i.clone().addScaledVector(l,m.dist).addScaledVector(h,m.side),v=new P(new Zn(.42,1),_);v.position.set(y.x,i.y+1.8,y.z);const x=xr(1.2),S=new Ot;S.position.set(y.x,i.y+.05,y.z);const M=new P(new At(.65,1.65,5.4,20,8,!0),x);M.position.y=2.7;const T=new Ne(new Re({map:c.firePuffTex,transparent:!0,blending:fe,depthWrite:!1}));T.scale.set(4.2,4.2,1),T.position.y=1.6,S.add(M,T),S.visible=!1,p(v,m.det+.06,(C,E)=>{const w=Math.min(1,E/m.det);v.position.lerpVectors(u,y,w),v.position.y+=.45+4*w*(1-w)*.62,v.rotation.x+=C*8}),p(S,1.35,(C,E,w)=>{if(E<m.det)return;S.visible=!0;const D=(E-m.det)/(w-m.det);x.uniforms.uTime.value=E,x.uniforms.uOpacity.value=Math.max(0,1-D);const H=D<.2?D/.2:1+D*.3;S.scale.setScalar(H),T.material.opacity=Math.max(0,.9*(1-D))})})}else if(n===2){const _=xr(1.3),f=new Ot;f.position.copy(u).addScaledVector(l,.8),f.rotation.y=r;const m=30,y=new P(new At(.26,.26,m,16),new se({color:16775388}));y.rotation.x=Math.PI/2,y.position.z=m/2;const v=new P(new At(.95,1.15,m,22,12,!0),_);v.rotation.x=Math.PI/2,v.position.z=m/2,f.add(y,v);for(let x=0;x<2;x++){const S=[];for(let M=0;M<=32;M++){const T=M/32,C=T*Math.PI*8+x*Math.PI;S.push(new R(Math.cos(C)*1.05,Math.sin(C)*1.05,T*m))}f.add(new P(De(S,.14,.04,48,7),new se({color:16758531,transparent:!0,opacity:.88,blending:fe})))}f.scale.set(.1,.1,.05),p(f,1.45,(x,S,M)=>{_.uniforms.uTime.value=S;const T=S/M,C=T<.15?T/.15:T>.78?Math.max(.01,(1-T)/.22):1;f.scale.set(C,C,Math.min(1,T*6.5)),f.rotation.z+=x*4.5})}else if(n===3){const _=xr(1.1),f=Qg(1.85,_);f.position.copy(u).add(new R(0,1.1,0)),f.rotation.y=r,p(f,1.65,(m,y,v)=>{_.uniforms.uTime.value=y,f.position.addScaledVector(l,13.5*m),f.position.y=i.y+2.4+Math.sin(y*5.2)*.65;const x=Math.sin(y*13.5)*.62;f.userData.leftWing.rotation.z=x,f.userData.rightWing.rotation.z=-x,y>v-.32&&f.scale.setScalar(Math.max(.01,(v-y)/.32))});for(let m=0;m<7;m++){const y=i.clone().addScaledVector(l,2.2+m*2.5),v=new Ne(new Re({map:c.firePuffTex,transparent:!0,blending:fe,depthWrite:!1}));v.scale.set(3.2,3.2,1),v.position.set(y.x,i.y+1.15,y.z);const x=m*.13;v.visible=!1,p(v,1.75,(S,M,T)=>{if(M<x)return;v.visible=!0;const C=(M-x)/(T-x);v.scale.setScalar(2.6+C*1.5),v.material.opacity=Math.max(0,.92*(1-C))})}}else{d(i,"hoa",9.2,2.7);const _=xr(1.25),f=new Ot;f.position.copy(i);const m=new Lt({color:2692884,emissive:8002058,emissiveIntensity:.55,roughness:.85}),y=[{x:0,z:0,r:2.35,h:4,jetH:11.2}];for(let S=0;S<5;S++){const M=S/5*Math.PI*2;y.push({x:Math.cos(M)*6,z:Math.sin(M)*6,r:1.65,h:2.8,jetH:7.5})}y.forEach((S,M)=>{const T=new P($g(S.r*.36,S.r,S.h,M+3),m);T.position.set(S.x,0,S.z);const C=new P(new At(S.r*.55,S.r*.34,S.jetH,16,8,!0),_);C.position.set(S.x,S.h*.8+S.jetH*.48,S.z),f.add(T,C)});const v=new Lt({color:16756224,emissive:16727296,emissiveIntensity:1.6}),x=[];for(let S=0;S<18;S++){const M=y[S%y.length],T=S/18*Math.PI*2,C=new P(new Zn(.42,1),v);f.add(C),x.push({mesh:C,sx:M.x,sy:M.h,sz:M.z,tx:Math.cos(T)*(6.5+S%3*2.4),tz:Math.sin(T)*(6.5+S%3*2.4),peak:6.2+S%4*1.8,delay:S%6*.08})}f.scale.set(1,.05,1),p(f,2.7,(S,M,T)=>{_.uniforms.uTime.value=M;const C=M/T,E=C<.18?C/.18:C>.8?Math.max(.01,(1-C)/.2):1;f.scale.set(1,E,1);for(const w of x){const D=Math.max(0,Math.min(1,(M-w.delay)/1.25));w.mesh.position.set(w.sx+(w.tx-w.sx)*D,w.sy*(1-D)+4*D*(1-D)*w.peak+.35,w.sz+(w.tz-w.sz)*D),w.mesh.rotation.x+=S*6}})}return}if(g==="tho"){const _=new Lt({color:9724472,emissive:6042642,emissiveIntensity:.4,roughness:.78}),f=new Lt({color:15117630,emissive:10710038,emissiveIntensity:.62,metalness:.88,roughness:.26});if(n===0){const m=new Ot;m.position.copy(i),m.rotation.y=r;const y=new P(new ve(4.2,13),new se({map:c.earthFissureTex,transparent:!0,blending:fe,depthWrite:!1}));y.rotation.x=-Math.PI/2,y.position.set(0,.08,6.8),m.add(y);const v=[];for(let S=0;S<10;S++){const M=S%2===0?-1:1,T=1.8+S*1.15,C=1.85+S%3*.72,E=new P(Ra(.62,C,S+7),S%3===0?f:_);E.position.set(M*(1+S%2*.28),-1.8,T),E.rotation.z=-M*.3,E.rotation.y=S*.8,m.add(E),v.push({mesh:E,targetY:0,delay:S*.045})}const x=new Ne(new Re({map:c.starFlares.tho,transparent:!0,blending:fe,depthWrite:!1}));x.scale.set(4,4,1),x.position.set(0,1.2,4.2),m.add(x),p(m,1.35,(S,M,T)=>{const C=M/T;y.scale.y=Math.min(1,C*3.8);const E=C>.72?Math.max(.01,(1-C)/.28):1;for(const w of v){if(M<w.delay)continue;const D=Math.min(1,(M-w.delay)/.18);w.mesh.position.y=-1.4+D*(w.targetY+1.4)}m.scale.y=E})}else if(n===1){const m=i.clone().addScaledVector(l,a??5.2);o&&(m.y=o(m.x,m.z)),d(m,"tho",5.2,1.75);const y=new Ot;y.position.copy(m);for(let x=0;x<10;x++){const S=x/10*Math.PI*2,M=new P(new Zn(.68,1),_);M.scale.set(1.25,.72,.92),M.position.set(Math.cos(S)*3.2,.35,Math.sin(S)*3.2),y.add(M)}const v=[];for(let x=0;x<10;x++){const S=x/10*Math.PI*2+.3,M=new P(new Zn(.45+x%3*.15,1),x%2===0?_:f);y.add(M),v.push({mesh:M,vx:Math.cos(S)*(4.5+x%3*1.4),vz:Math.sin(S)*(4.5+x%3*1.4),peak:4+x%3*1.5})}for(let x=0;x<8;x++){const S=x/8*Math.PI*2,M=new Ne(new Re({map:c.sandPuffTex,transparent:!0,opacity:.78,depthWrite:!1}));M.scale.set(3.5,3.5,1),M.position.set(Math.cos(S)*2.5,1.3,Math.sin(S)*2.5),y.add(M)}p(y,2.18,(x,S,M)=>{y.visible=S>=.68;const T=Su.clamp((S-.68)/1.15,0,1);for(const C of v)C.mesh.position.set(C.vx*T,.4+4*T*(1-T)*C.peak,C.vz*T),C.mesh.rotation.x+=x*5;S>M-.38&&y.scale.setScalar(Math.max(.01,(M-S)/.38))})}else if(n===2){const m=new Ot;m.position.copy(i).addScaledVector(l,4.4),m.rotation.y=r;for(let y=0;y<5;y++){const v=(y-2)/2,x=v*3.6,S=-v*v*1.25,M=3.55-Math.abs(v)*.55,T=new Ot;T.position.set(x,0,S),T.rotation.y=-v*.34;const C=new P(new At(.95,1.18,M,6),_);C.scale.set(1,1,.52),C.position.y=M/2;const E=new P(new At(1.06,.98,.36,6),f);E.scale.set(1,1,.55),E.position.y=M+.1;const w=new P(new ve(1.25,1.25),new se({map:c.runes.tho,transparent:!0,blending:fe,depthWrite:!1}));w.position.set(0,M*.55,.62),T.add(C,E,w),m.add(T)}m.scale.set(1,.02,1),p(m,3.2,(y,v,x)=>{const S=v/x,M=S<.16?S/.16:S>.84?Math.max(.01,(1-S)/.16):1;m.scale.set(1,M,1)})}else if(n===3){const m=i.clone().addScaledVector(l,7),y=Zg(),v=new Ot;v.position.copy(m);const x=new P(new ve(11.6,11.6),y);x.rotation.x=-Math.PI/2,x.position.y=.09,v.add(x);const S=[];for(let M=0;M<4;M++){const T=M/4*Math.PI*2+Math.PI/4,C=t1(1.45);C.position.set(Math.cos(T)*4.2,-2.5,Math.sin(T)*4.2),C.lookAt(0,2.2,0),v.add(C),S.push({mesh:C,a:T})}p(v,2.2,(M,T,C)=>{y.uniforms.uTime.value=T;const E=T/C;y.uniforms.uOpacity.value=E>.78?Math.max(0,(1-E)/.22):1;const w=E<.25?E/.25:E>.78?Math.max(0,(1-E)/.22):1,D=E>.28?Math.min(1,(E-.28)/.35):0;for(const H of S){const z=4.2-D*1.65;H.mesh.position.set(Math.cos(H.a)*z,-2.2+w*2.35,Math.sin(H.a)*z)}})}else{const m=i.clone().addScaledVector(l,6.2);d(m,"tho",10.5,2.8);const y=new Ot;y.position.copy(m),y.rotation.y=r;const v=e1(1.85);v.position.set(0,1.5,-5.8),v.rotation.x=-.35,y.add(v);const x=new Ot;for(let S=0;S<6;S++){const M=S/6*Math.PI*2,T=new P(new ve(2.6,10.5),new se({map:c.earthFissureTex,transparent:!0,blending:fe,depthWrite:!1}));T.rotation.x=-Math.PI/2,T.rotation.z=-M,T.position.set(Math.sin(M)*5,.11,Math.cos(M)*5),x.add(T);const C=new P(new Zn(.95,1),S%2===0?_:f);C.scale.set(1,2.5,.9),C.position.set(Math.sin(M)*7.2,1.6,Math.cos(M)*7.2),C.rotation.z=-Math.sin(M)*.35,C.rotation.x=Math.cos(M)*.35,x.add(C)}x.scale.setScalar(.01),y.add(x),p(y,2.8,(S,M,T)=>{const C=Math.min(1,M/.56),E=C*C*C;if(v.rotation.x=-.35+E*1.85,M>=.5){const w=Math.min(1,(M-.5)/.25);x.scale.setScalar(w)}M>T-.45&&y.scale.setScalar(Math.max(.01,(T-M)/.45))})}}}function J1({scene:s,vfxEffects:t,fromPos:e,toPos:n,colorHex:i=16106818,elemId:r="kim",duration:a=2,onImpact:o=null}){const c=fh(),l=new R().subVectors(n,e),h=Math.max(1.5,l.length()),u=new Ot;u.position.copy(e),u.lookAt(n);const p=Cr(i,16777215),d=new P(new At(.28,.4,h,14),new se({color:16777215}));d.rotation.x=Math.PI/2,d.position.z=h/2;const g=new P(new At(.62,.88,h,16,1,!0),new se({color:i,transparent:!0,opacity:.78,side:oe,depthWrite:!1}));g.rotation.x=Math.PI/2,g.position.z=h/2;const _=new P(new At(1.05,1.38,h,18,8,!0),p);_.rotation.x=Math.PI/2,_.position.z=h/2,u.add(d,g,_);for(let w=0;w<2;w++){const D=[];for(let z=0;z<=24;z++){const J=z/24,ot=J*Math.PI*7+w*Math.PI,et=1.05*Math.sin(J*Math.PI)+.34;D.push(new R(Math.cos(ot)*et,Math.sin(ot)*et,J*h))}const H=new P(De(D,.08,.22,26,6),new se({color:i,transparent:!0,opacity:.94}));u.add(H)}const f=[];for(let w=0;w<6;w++){const D=new P(new ve(3+w*.48,3+w*.48),new se({map:c.runes[r]||c.runes.kim,transparent:!0,opacity:.95,blending:fe,side:oe,depthWrite:!1}));D.position.z=w/5*h,u.add(D),f.push({mesh:D,baseZ:D.position.z})}const m=new Ne(new Re({map:c.starFlares[r]||c.starFlares.kim,transparent:!0,blending:fe,depthWrite:!1}));m.scale.set(4.2,4.2,1);const y=new Ne(new Re({map:c.starFlares[r]||c.starFlares.kim,transparent:!0,blending:fe,depthWrite:!1}));y.scale.set(.01,.01,1),y.position.z=h,u.add(m,y);const v=new Ot;v.position.copy(n);const x=new P(new Is(1.2,2.3,36),new se({color:i,transparent:!0,opacity:.9,side:oe,depthWrite:!1}));x.rotation.x=-Math.PI/2;const S=new P(new ce(2.5,18,14),new se({color:i,transparent:!0,opacity:.45,blending:fe,depthWrite:!1})),M=new P(new At(1.4,2.2,46,16,1,!0),new se({color:i,transparent:!0,opacity:.58,blending:fe,side:oe,depthWrite:!1}));M.position.y=22,v.add(x,S,M),v.visible=!1;const T=new Ot;T.add(u,v);const C=[];for(let w=0;w<18;w++){const D=new Ne(new Re({map:c.glowTex,color:i,transparent:!0,blending:fe,depthWrite:!1}));D.scale.set(.75,.75,1);const H=w/18*Math.PI*2,z=.8+w%4*.4;D.position.set(Math.cos(H)*z,Math.sin(H)*z,w/18*h),u.add(D),C.push({sp:D,a:H,rad:z,phase:w/18})}let E=!1;s.add(T),t.push({mesh:T,age:0,maxAge:a,update(w,D,H){const z=D/H;p.uniforms.uTime.value=D*2.5;const J=Math.min(1,z/.2),ot=z<.12?.35+z/.12*.65:z>.84?Math.max(.01,(1-z)/.16):1+Math.sin(D*28)*.14;u.scale.set(ot,ot,J),_.rotation.y+=w*7.5,g.rotation.y-=w*4.5,f.forEach((tt,K)=>{tt.mesh.rotation.z+=w*(K%2===0?4.5:-4.5),tt.mesh.scale.setScalar(1+Math.sin(D*11+K)*.24)}),C.forEach(tt=>{const K=(tt.phase+D*1.9)%1,_t=tt.a+D*5.2;tt.sp.position.set(Math.cos(_t)*tt.rad,Math.sin(_t)*tt.rad,K*h)});const et=J>=.98;if(y.scale.setScalar(et?9.2+Math.sin(D*24)*2.2:.01),v.visible=et,et){const tt=Math.min(1,(z-.2)/.8),K=z>.82?Math.max(0,(1-z)/.18):1;x.scale.setScalar(1+tt*4.2),x.material.opacity=.85*(1-tt*.75)*K,S.scale.setScalar(1+Math.sin(tt*Math.PI)*1.15),S.material.opacity=.48*K,M.scale.set(1+Math.sin(D*16)*.18,Math.min(1,tt*3.5),1+Math.sin(D*16)*.18),M.material.opacity=.56*K}!E&&z>=.86&&(E=!0,o==null||o())}})}export{Zn as $,fe as A,be as B,c1 as C,o1 as D,rf as E,qt as F,Ot as G,Ls as H,y1 as I,Vl as J,$t as K,Gh as L,P as M,Jn as N,nh as O,fn as P,Jt as Q,s1 as R,tn as S,r1 as T,Xu as U,Z as V,yi as W,_1 as X,g1 as Y,le as Z,Lt as _,Nt as a,F1 as a$,At as a0,qe as a1,rn as a2,Mn as a3,oe as a4,Dr as a5,Is as a6,G1 as a7,i1 as a8,of as a9,Ae as aA,Uo as aB,Ur as aC,Su as aD,D1 as aE,U1 as aF,p1 as aG,m1 as aH,P1 as aI,I1 as aJ,L1 as aK,$l as aL,Fg as aM,C1 as aN,ml as aO,W1 as aP,X1 as aQ,S1 as aR,Y1 as aS,q1 as aT,af as aU,l1 as aV,H1 as aW,Hl as aX,Mh as aY,b1 as aZ,E1 as a_,d1 as aa,x1 as ab,Ye as ac,re as ad,v1 as ae,xe as af,He as ag,je as ah,$n as ai,gl as aj,V1 as ak,lh as al,uh as am,Gg as an,ie as ao,pl as ap,Wg as aq,an as ar,Vg as as,A1 as at,R1 as au,Fe as av,bn as aw,eh as ax,k1 as ay,T1 as az,R as b,B1 as b0,O1 as b1,z1 as b2,M1 as b3,K1 as b4,Us as b5,$1 as b6,J1 as b7,Si as b8,Z1 as b9,h1 as ba,se as c,pe as d,ye as e,Vh as f,Wh as g,Xh as h,Yh as i,Kh as j,qh as k,N1 as l,Ju as m,u1 as n,wi as o,f1 as p,Wc as q,w1 as r,a1 as s,ce as t,Go as u,Ng as v,ve as w,Ne as x,Re as y,Qe as z};
