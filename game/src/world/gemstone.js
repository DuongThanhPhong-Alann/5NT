import * as T from 'three';
import { ConvexGeometry } from 'three/examples/jsm/geometries/ConvexGeometry.js';
import { mesh, vec, tau } from './celestialArt.js';
import { ritualColors, whiteIndex, centerZ } from './altar.js';

// Each row specifies a lapidary cut. Ring entries are elevation, radius and
// index-wheel offset in teeth. The narrow pair at the equator is the girdle.
const cuts=[
  [10,3.46,4.94,1,  [[-1,.04,0],[-.52,.72,.5],[-.09,.99,0],[0,1,0],[.55,.79,.5],[.9,.49,0],[1,.31,0]]],
  [8,3.48,5.25,.84, [[-1,.18,0],[-.56,.73,.25],[-.24,.96,0],[-.08,1,0],[.42,.97,.36],[.76,.78,0],[1,.49,0]]],
  [10,3.64,4.66,.95,[[-1,.08,0],[-.61,.64,0],[-.13,.98,.5],[0,1,.5],[.57,.88,0],[.88,.6,.5],[1,.34,0]]],
  [8,3.85,4.75,.96, [[-1,.02,0],[-.45,.8,.5],[-.04,1,0],[.06,1,0],[.57,.77,.5],[.91,.44,0],[1,.24,.5]]],
  [9,3.64,5.02,.9,  [[-1,.12,.5],[-.7,.63,0],[-.21,.96,.5],[0,1,.5],[.42,.93,0],[.83,.65,0],[1,.37,.5]]],
  [12,3.23,4.48,1, [[-1,.08,0],[-.54,.81,.5],[-.15,.98,0],[0,1,0],[.54,.76,.5],[.85,.52,0],[1,.41,.5]]],
  [7,3.11,4.75,.9, [[-1,.05,.5],[-.45,.72,0],[-.11,.99,.5],[0,1,.5],[.45,.93,0],[.78,.76,.5],[1,.34,0]]],
  [8,3.06,5.04,.95,[[-1,.09,0],[-.43,.85,.5],[-.08,.98,0],[0,1,0],[.56,.88,.5],[.84,.51,0],[1,.11,.5]]],
  [10,7.18,10.85,1, [[-1,.04,0],[-.55,.71,.5],[-.1,.99,0],[0,1,0],[.49,.87,.5],[.86,.55,0],[1,.23,.5]]]
];
const bodyTints=[0xffef0d,0x06bf64,0x094bec,0xe0082e,0xff8205,0xffefc5,0xff499e,0xb36aff,0xdcefff];

export function cutGem(i,cut=cuts[i]){
  const [sides,w,h,depth,profile]=cut, points=[];
  for(const [j,[y,r,offset]] of profile.entries()){
    for(let k=0;k<sides;k++){
      const a=tau*(k+offset)/sides;
      const scale=r*(1+.012*Math.sin(4*a+i*.57+j*.37));
      points.push(vec(w*Math.sin(a)*scale,h*(y+.005*Math.cos(i+3*a)),w*depth*Math.cos(a)*scale));
    }
  }
  const geometry=new ConvexGeometry(points);
  const {position,normal}=geometry.attributes;
  // Planes of the very same hull that is rasterised. In local coordinates
  // the first outward-facing intersection is the exit point of an inside ray.
  const planes=[];
  for(let j=0;j<position.count;j+=3){
    const n=vec().fromBufferAttribute(normal,j).normalize();
    const d=n.dot(vec().fromBufferAttribute(position,j));
    if(!planes.some(p=>Math.abs(p.w-d)<.0001 && n.x*p.x+n.y*p.y+n.z*p.z>.999999))
      planes.push(new T.Vector4(n.x,n.y,n.z,d));
  }
  return {geometry, planes, w,h};
}

// Octahedral map of supporting planes, built once per cut. A ray from the
// centre exits at the plane with maximum dot(direction, normal) / offset.
// This avoids looping over ~130 faces per pixel and per internal reflection.
export function facetMap(planes,res=128){
  const pixels=new Float32Array(res*res*4);
  const ratios=planes.map(p=>new T.Vector3(p.x,p.y,p.z).divideScalar(p.w));
  for(let v=0;v<res;v++)for(let u=0;u<res;u++){
    let x=(2*u+1)/res-1, y=(2*v+1)/res-1, z=1-Math.abs(x)-Math.abs(y);
    if(z<0){
      const old=x;
      x=(1-Math.abs(y))*Math.sign(x);
      y=(1-Math.abs(old))*Math.sign(y);
    }
    let best=-1, chosen=0;
    for(let k=0;k<ratios.length;k++){
      const n=ratios[k], f=n.x*x+n.y*y+n.z*z;
      if(f>best){best=f;chosen=k;}
    }
    planes[chosen].toArray(pixels,(v*res+u)*4);
  }
  const map=new T.DataTexture(pixels,res,res,T.RGBAFormat,T.FloatType);
  map.needsUpdate=true;
  return map;
}

// One local reflection probe for the static architecture. The moving sun,
// sky colour, facets and interior radiance are evaluated every frame.
export function sanctuaryLight(game,origin=vec(0,16,centerZ)) {
  const light=reflectionProbe(origin,game.isPhone?96:192,5400);
  return {...light,update(root){
    light.update(game,root,game.currentRegion==='capital'&&Math.hypot(game.playerPos.x-origin.x,game.playerPos.z-origin.z)<=185);
  }};
}

export function reflectionProbe(origin,resolution,far){
  const target = new T.WebGLCubeRenderTarget(resolution,{
    generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter
  });
  const probe=new T.CubeCamera(.35,far,target);
  probe.position.copy(origin);
  const u={
    palace:{value:target.texture},
    sun:{value:vec()}, lightTint:{value:new T.Color()},
    zenith:{value:new T.Color()}, horizon:{value:new T.Color()},
    tones:{value:ritualColors.map(c=>new T.Color(c))}
  };
  let captured=false;
  return {u, dispose:()=>target.dispose(), update(game,root,near=true){
    const s=game.sunLight;
    u.sun.value.subVectors(s.position,s.target.position).normalize();
    u.lightTint.value.copy(s.color).multiplyScalar(s.intensity);
    u.zenith.value.copy(game.skyMat.uniforms.uZenith.value);
    u.horizon.value.copy(game.skyMat.uniforms.uHorizon.value);
    if(captured||!near)return;
    const shadows=game.renderer.shadowMap, auto=shadows.autoUpdate;
    // Exclude all reflective meshes, including their own source texture.
    const visible=root.visible;
    try{
      shadows.autoUpdate=false;
      root.visible=false;
      probe.update(game.renderer,game.scene);
      captured=true;
    }finally{
      root.visible=visible;
      shadows.autoUpdate=auto;
    }
  }};
}

const vertexShader=`
varying vec3 entry,face,eye;
#ifdef MOUNTED_GEM
  varying mat3 stoneFrame;
#endif
void main(){
  entry=position;
  face=normal;
  mat4 frame=modelMatrix;
  #ifdef MOUNTED_GEM
    frame*=instanceMatrix;
    stoneFrame=mat3(frame);
  #endif
  eye=(inverse(frame)*vec4(cameraPosition,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*frame*vec4(position,1.);
}`;

const fragmentShader=`
varying vec3 entry,face,eye;
uniform sampler2D facets;
uniform vec2 size;
uniform samplerCube palace;
uniform vec3 tint,activeColor,sun,lightTint,zenith,horizon,tones[8],contact;
uniform float spin,clock,charge,shine,shock,absorb,flare,ior;
uniform int mineral;
uniform bool whiteStone;

#ifdef MOUNTED_GEM
  varying mat3 stoneFrame;
#endif
vec3 world(vec3 d){
  #ifdef MOUNTED_GEM
    return normalize(stoneFrame*d);
  #else
    float c=cos(spin),s=sin(spin);
    return vec3(c*d.x+s*d.z,d.y,c*d.z-s*d.x);
  #endif
}
vec3 radiance(vec3 d){
  vec3 v=world(d);
  vec3 sky=mix(horizon,zenith,smoothstep(.0,.7,v.y));
  vec3 env=textureCube(palace,v).rgb;
  float s=max(0.,dot(v,sun));
  float streak=pow(max(0.,1.-abs(v.y+.12+.24*sin(4.*atan(v.x,v.z)))),13.);
  return .018+env*.88+sky*(.09+.29*smoothstep(-.1,.7,v.y))+
    lightTint*(.12*streak+1.5*pow(s,65.)+9.*pow(s,610.));
}

float exitFacet(vec3 ro,vec3 rd,out vec3 n){
  vec3 axis=vec3(size.x,size.y,size.x);
  vec3 p=ro/axis,d=rd/axis;
  float a=dot(d,d),b=dot(p,d);
  float travel=(sqrt(max(0.,b*b+a*(1.03-dot(p,p))))-b)/a;
  // Start on the bounding ellipsoid, then correct using planes on the
  // physical cut. Sampling the plane again resolves adjacent facets.
  n=normalize(ro+travel*rd);
  for(int k=0;k<3;k++){
    vec3 v=ro+rd*travel;
    v/=max(.001,dot(abs(v),vec3(1.)));
    vec2 oct=v.z<0.?(1.-abs(v.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),v.xy)):v.xy;
    vec4 plane=texture2D(facets,oct*.5+.5);
    float den=dot(plane.xyz,rd);
    if(den>.001){
      n=plane.xyz;
      travel=(plane.w-dot(plane.xyz,ro))/den;
    }
  }
  return clamp(travel,.0001,size.y*2.25);
}

// Segment-to-core distance, touched by narrow internal veils and inclusions.
// Depth is measured along the refracted path, not across screen coordinates.
vec3 volume(vec3 ro,vec3 rd,float len){
  #ifdef UMBRA_GEM
    if(charge<=0.)return vec3(0.);
  #endif
  vec3 p=ro+rd*clamp(-dot(ro,rd),0.,len);
  p/=size.x;
  float r=length(p*vec3(1.,.77,1.));
  float a=atan(p.z,p.x);
  vec3 c=whiteStone?vec3(1.,.81,.42):activeColor;
  float vein=sin(3.*a+5.*p.y+1.2*sin(p.y*8.+clock)-clock);
  float f=exp(-r*7.)*(.06+charge*.63+shine*1.5+flare*4.);
  vec3 v=c*f*(.85+.15*cos(clock*2.3));
  #ifdef UMBRA_GEM
    // Light scatters along a few thin mineral layers inside the crystal.
    float band=dot(p,vec3(.37,.81,-.48))+.046*sin(p.z*11.+p.x*6.);
    float silk=pow(abs(sin(band*16.+sin(p.x*13.))),36.);
    float heart=exp(-3.6*r)*(.87+.13*cos(2.9*clock+6.*p.y));
    v+=charge*(c+.09)*(heart*(1.54+2.2*shine)+.19*silk*exp(-2.*r));
  #endif
  float seam=sin(a*8.+p.y*2.+clock*.5);
  if(mineral==1) seam=abs(sin(a*3.+sin(p.y*5.+clock*.6)))-.51*abs(sin(10.*p.y+clock));
  if(mineral==2) seam=sin(p.y*19.+sin(a*3.+clock)*2.-clock*2.);
  if(mineral==3) seam=sin(4.*a+2.*sin(p.y*6.-3.*clock)+p.y*6.);
  if(mineral==4) seam=sin(p.y*30.+sin(a*2.)+.3*sin(a*7.)-clock*.35);
  v+=c*(.012+.09*shine)*pow(abs(vein),24.)*exp(-r*2.);
  v+=mix(c,vec3(1.),.16)*(.09+.3*shine)*exp(-abs(seam)*22.-r*2.)*(1.+sin(13.*r-clock*3.))*charge;
  if(whiteStone){
    for(int j=0;j<3;j++){
      float t=2.0943951*float(j)+3.14159265;
      vec3 dir=vec3(sin(t),0.,-cos(t));
      vec3 offset=world(p);
      float along=dot(dir,offset);
      float line=length(offset-dir*max(0.,along));
      v+=tones[j+5]*(.21+absorb*1.2)*exp(-line*8.)*(.6+.4*sin(clock*4.+along*12.));
    }
  }
  vec3 cut=normalize(vec3(.7,.51,-.6));
  float t=(.16*size.x-dot(ro,cut))/dot(rd,cut);
  if(t>0. && t<len){
    vec3 q=(ro+t*rd)/size.x;
    float line=abs(q.z-.43*sin(4.*q.y+sin(q.y*25.)*.11)-.06*sin(32.*q.x));
    float dust=fract(sin(dot(floor(q.xz*182.),vec2(27.72,81.139)))*1492.);
    v+=vec3(.93,.95,1.)*(.075*exp(-line*63.)+.42*step(.994,dust))*smoothstep(.12,.58,length(q));
  }
  return v;
}

void main(){
  vec3 n=normalize(face), I=normalize(entry-eye);
  float f0=pow((ior-1.)/(ior+1.),2.);
  float fresnel=f0+(1.-f0)*pow(1.-clamp(dot(-I,n),0.,1.),5.);
  vec3 D=refract(I,n,1./ior);
  vec3 P=entry+D*.0006;
  vec3 path=vec3(1.), inside=vec3(0.);
  vec3 extinction=whiteStone?vec3(.22,.14,.085):-log(max(vec3(.019),tint))*.99+.06;
  // Two internal intersections at close range. Total internal reflection
  // retains the ray, the escaping wave is split into RGB by its angle.
  for(int j=0;j<2;j++){
    vec3 outward;
    float len=exitFacet(P,D,outward);
    inside+=path*volume(P,D,len);
    #ifdef UMBRA_GEM
      // Uneven growth bands in the path of the refracted light. They
      // change absorption and scatter a little of the courtyard reflection.
      vec3 q=(P+D*(.37*len))/size.x;
      float layer=dot(q,vec3(.68,.74,-.27))+.07*sin(7.*q.z+2.*q.x)+.014*sin(21.*q.x+12.*q.y);
      float silk=exp(-abs(layer-.13)*49.)+.47*exp(-abs(layer+.51)*38.);
      float mist=smoothstep(.04,.65,.5+.24*sin(9.*layer)+.19*cos(16.*layer+q.z*4.));
      vec3 glint=radiance(reflect(D,normalize(vec3(.68,.74,-.27))));
      inside+=path*(tint+.12)*min(glint,vec3(.55))*(.28*mist+.88*silk);
      path*=1.-.21*mist;
    #endif
    path*=exp(-extinction*len/size.x);
    P+=D*len;
    vec3 outside=refract(D,-outward,ior);
    if(dot(outside,outside)>.01){
      vec3 split=(outward-D)*.023;
      inside+=path*vec3(radiance(normalize(outside-split)).r,radiance(outside).g,radiance(normalize(outside+split)).b);
      path*=.08;
      break;
    }
    D=reflect(D,outward);
    P+=D*.0006;
    if(length(eye)>75.)break;
  }
  inside+=path*radiance(D)*.67;
  vec3 reflection=radiance(reflect(I,n));
  vec3 color=mix(inside,reflection,fresnel);
  #ifdef UMBRA_GEM
    // Keep the pavilion dark around the lit core. The polished table can
    // still catch the surrounding towers when the magic is completely off.
    float key=abs(dot(n,normalize(vec3(.34,.6,.87))));
    color+=tint*(.11+.10*charge)*(.22+key);
    color+=mix(vec3(.72,.83,1.),tint,.36)*fresnel*(.09+.38*key);
  #endif
  // Preserve the yellow/orange distinction under warm skies and dark water.
  if(mineral==0||mineral==4){
    float value=max(color.r,max(color.g,color.b));
    color=mix(color,tint*(value+.09),.66);
  }
  color+=tint*(whiteStone?.018:.026)*(.18+.82*charge);
  vec3 R=world(reflect(I,n));
  float panel=pow(abs(sin(7.*R.x+4.*R.y+3.*R.z)),21.);
  float strip=pow(abs(sin(3.*R.z-2.*R.y+R.x)),95.);
  color+=vec3(.94,.98,1.)*(.008+.39*panel+.81*strip)*smoothstep(-.36,.86,R.y)*(.8+shine);
  color*=.68+.62*pow(abs(dot(n,normalize(vec3(.68,.3,.66)))),3.);
  color*=.66+.34*charge+.56*shine;
  if(whiteStone){
    vec3 p=world(entry)/size.x;
    float a=atan(p.x,-p.z);
    float v=sin(5.*a+1.3*sin(p.y*4.+clock)-clock);
    vec3 stripe=tones[int(mod(floor(8.5+a*1.27324),8.))];
    color+=stripe*(.068+.83*absorb)*pow(abs(v),10.);
    color+=vec3(1.,.76,.38)*flare*(.13+.7*exp(-length(p.xz)*4.));
  }else if(shock>0.){
    float ring=length(normalize(world(entry))-contact)-shock*2.3;
    color+=(activeColor+vec3(.46))*exp(-abs(ring)*29.)*2.7*(1.-shock);
  }
  #ifdef UMBRA_GEM
    // Roll off coloured specular peaks on the unlit facets.
    float peak=max(color.r,max(color.g,color.b));
    color/=1.+(1.-charge)*1.6*max(0.,peak-.26);
  #endif
  gl_FragColor=vec4(color,whiteStone?.94:.977);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function gemstone(root,i,lighting,shadow=null){
  const whiteStone=!shadow&&i===whiteIndex;
  const {geometry,planes,w,h}=cutGem(i,shadow?.cut);
  const u={...lighting.u,mineral:{value:shadow?-1:i},facets:{value:facetMap(planes)},size:{value:new T.Vector2(w,h)},
    tint:{value:new T.Color(shadow?.tint??bodyTints[i])},activeColor:{value:new T.Color(shadow?.light??ritualColors[i]??0xffdf9b)},
    ior:{value:shadow?.ior??[1.68,1.58,1.76,1.77,1.54,1.61,1.57,1.73,1.81][i]},whiteStone:{value:whiteStone},
    contact:{value:vec()},spin:{value:0},clock:{value:0},charge:{value:shadow?0:1},
    shine:{value:0},shock:{value:0},absorb:{value:0},flare:{value:0}};
  const gem=mesh(root,geometry,new T.ShaderMaterial({uniforms:u,vertexShader,fragmentShader,
    defines:shadow?{UMBRA_GEM:1}:{},transparent:true}));
  gem.name=shadow?.name??(whiteStone?'Bạch Nguyên Thạch':'Ngũ Hành Thạch '+(i+1));
  geometry.addEventListener('dispose',()=>u.facets.value.dispose());
  gem.renderOrder=1;
  return {gem,u};
}
