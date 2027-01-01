import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { glyphAtlas, mesh, vec, tau } from './celestialArt.js';
import { ease, progress, ritualTime as times } from './altar.js';

// One draw for a filament, three braids, rotating seals, traveling script and
// their sparks. All parts sample exactly the same deforming centreline.
function surface(w,h,kind,offset=0) {
  const geo=new T.PlaneGeometry(1,1,w,h);
  const p=geo.attributes.position;
  for(let i=0;i<p.count;i++)p.setXYZ(i,kind,offset,0);
  return geo;
}
let full;
function streamGeometry() {
  if(full)return full;
  const parts=[];
  for(let i=0;i<5;i++)parts.push(surface(76, i===0?8:5, i));
  for(let i=0;i<4;i++)parts.push(surface(72,1,5,i));
  for(let i=0;i<13;i++){
    parts.push(surface(1,1,6,i));
    for(let k=1;k<=5;k++)parts.push(surface(1,1,7,i+k/8));
  }
  for(let i=0;i<102;i++)parts.push(surface(1,1,8,i));
  const geo=mergeGeometries(parts);
  geo.userData.shared=true;
  full=geo;
  return geo;
}
const pathShader=`
uniform vec3 source,sink;
uniform float clock,front,packet,element,strength,boost,widthScale;
varying vec2 st;
varying float kind,light,through,opacity;
const float TAU=6.2831853;
vec3 path(float t) {
  return mix(source,sink,t);
}
void main(){
  kind=position.x;
  float seed=position.y, t=uv.x;
  opacity=1.;
  st=uv;
  vec2 sprite=vec2(0.);
  bool seal=kind==5.;
  if(seal)t=.192+seed*.196+.014*sin(clock*.52+seed*1.9);
  if(kind>=6.){
    float j=floor(seed);
    t=fract(j*.381966+clock*(kind==8.?.185+.037*sin(j):.093));
  }
  if(kind<5.)t*=front;
  else opacity*=1.-smoothstep(front-.06,front,t);
  float wave=pow(.5+.5*cos(TAU*(t*3.-clock*.98)),5.);
  float local=exp(-abs(t-packet)*15.)*2.5;
  through=t;
  float volume=clamp(.22+.83*strength,.23,1.35)+boost*.28+local*.21;
  light=strength*(.64+.62*wave)+local+.6*boost;
  vec3 pos=path(t);
  vec3 d=normalize(path(t+.002)-path(t-.002));
  vec3 up=normalize(cross(d,abs(d.y)>.999?vec3(1.,0.,0.):vec3(0.,1.,0.)));
  vec3 across=cross(up,d);
  float angle=uv.y*TAU;
  float scale=widthScale*(.31+.65*sin(t*3.141593));
  float bell=sin(t*3.141593);
  if(kind<5.){
    float r=kind==0.?.255:(kind==4.?.64:.072);
    if(kind>0. && kind<4.){
      float a=(2.5*t-clock*.68)*TAU+kind*2.0944;
      vec3 braid=cos(a)*up+sin(a)*across;
      // Three silver facets, twining shoots, swells, flame tongues, a life pulse.
      if(element==0.)braid*=.48+.58*abs(sin(8.*a));
      else if(element==1.)braid*=1.+.37*cos(2.*a+kind);
      else if(element==2.)braid+=across*.68*sin(28.*t-5.*clock);
      else if(element==3.)braid+=across*.75*abs(sin(a*4.7+kind+clock));
      else braid*=.72+wave;
      pos+=braid*(.25+.61*bell)*scale*volume*bell;
    }
    pos+=(cos(angle)*up+sin(angle)*across)*r*scale*volume;
  }else if(seal){
    float signDir=mod(seed,2.)<.5?1.:-1.;
    float a=uv.x*TAU+signDir*(clock*.62+seed);
    float radius=(2.35+.53*sin(seed*2.)+.17*volume+.18*local)+(uv.y-.5)*1.27;
    pos+=(up*cos(a)+across*sin(a))*radius*widthScale;
    st.x=uv.x+element/16.;
    light+=.68*pow(.5+.5*sin(a*4.-clock*3.),4.);
  }else {
    float j=floor(seed);
    float a=j*2.4+clock*.8+t*11.;
    float dist=kind==8.?.32+1.18*fract(sin(seed*341.)*42.7):1.73;
    pos+=(cos(a)*up+sin(a)*across)*dist*volume*scale*bell;
    float dissolve=smoothstep(.63,.76,t);
    float width;
    opacity*=smoothstep(.05,.17,t)*(1.-smoothstep(.78,.9,t));
    if(kind==6.){
      st.x=(uv.x+mod(j+element,16.))/16.;
      width=.92;
      opacity*=1.-dissolve;
      light+=dissolve*4.;
    }else if(kind==7.){
      float theta=fract(seed)*TAU;
      pos+=vec3(cos(theta),sin(theta),cos(theta+j))*dissolve*1.35;
      width=.43;
      opacity*=dissolve;
    }else {
      width=(.15+.51*pow(abs(sin(j*.819)),2.))*scale;
    }
    sprite=(uv-.5)*width*widthScale;
  }
  vec4 mv=modelViewMatrix*vec4(pos,1.);
  mv.xy+=sprite;
  gl_Position=projectionMatrix*mv;
}`;
const streamShader=`
uniform sampler2D script;
uniform vec3 tint;
uniform float strength,fade,element;
varying vec2 st;
varying float kind,light,through,opacity;
void main(){
  vec3 c=tint*(.62+light*.59);
  float alpha=opacity*fade;
  if(kind>4.5 && kind<5.5){
    float y=abs(st.y-.5);
    float trim=smoothstep(.44,.465,y)*(1.-smoothstep(.48,.5,y));
    float rune=texture2D(script,vec2(st.x,(st.y-.5)*1.19+.5)).a;
    float etch=smoothstep(.37,.41,y)*(1.-smoothstep(.41,.43,y));
    float ink=max(rune,max(trim,etch*.65));
    c=mix(tint*.065,tint*(1.1+light*.7)+vec3(.34*light),ink);
    alpha*=max(ink,.34);
  }else if(kind>5.5 && kind<6.5){
    alpha*=texture2D(script,st).a;
    c+=.34*light;
  }else if(kind>6.){
    vec2 v=abs(st*2.-1.);
    float star=exp(-6.*min(v.x,v.y))*(1.-smoothstep(.0,.95,length(v)));
    if(element==0.)c=mix(c,vec3(1.,1.,1.15),.55);
    if(element==3.)star=max(star,exp(-4.*v.x-2.*v.y));
    c+=vec3(.88)*star;
    alpha*=star;
  }else if(kind>3.5){
    alpha*=.15;
  }else if(kind==0.){
    c+=vec3(.32+.34*light);
  }else{
    c+=.09*light;
  }
  alpha*=clamp(.065+strength*1.03,0.,1.);
  if(alpha<.012)discard;
  gl_FragColor=vec4(c,alpha);
  #include <colorspace_fragment>
}`;

export function stream(root,i,color,widthScale=1,conduit=false,timing=times) {
  const {launch,arrival,hold,flow,collect,burst}=timing;
  const start=conduit?flow:launch, hit=conduit?collect:arrival, stop=conduit?burst:hold;
  const u={widthScale:{value:widthScale},source:{value:vec()},sink:{value:vec()},tint:{value:new T.Color(color)},
    script:{value:glyphAtlas()},element:{value:i},
    clock:{value:0},front:{value:1},packet:{value:-2},boost:{value:0},strength:{value:1},fade:{value:1}};
  const obj=mesh(root,streamGeometry(),new T.ShaderMaterial({uniforms:u,transparent:true,
    depthWrite:false,side:T.DoubleSide,forceSinglePass:true,vertexShader:pathShader,fragmentShader:streamShader}));
  obj.frustumCulled=false;
  obj.renderOrder=2;
  obj.visible=false;
  obj.name=(conduit?'stone-conduit-':'weapon-stream-')+i;
  return {obj,u,update(from,to,power,age,dt){
    u.source.value.copy(from);
    u.sink.value.copy(to);
    u.packet.value=progress(start,hit,age);
    u.boost.value=ease(start,start+.2,age)*(1-ease(hit,stop,age));
    u.clock.value+=dt*(.24+.76*power+u.boost.value*1.36);
    u.strength.value=power;
    u.front.value=ease(start,hit,age);
    u.fade.value=ease(start,start+.12,age)*(1-ease(stop,stop+(conduit?.7:.27),age));
    obj.visible=u.fade.value>0;
  }};
}

// Narrow, soft-edged pillars have a moving head. The central one meets the
// lotus exactly above the white gem, off the axis of the city.
export function pillar(root,c,altitude){
  const u={tint:{value:new T.Color(c)},clock:{value:0},power:{value:0},reach:{value:1}};
  const beam=mesh(root,new T.CylinderGeometry(.67,1,1,32,1,true),
    new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
      blending:T.AdditiveBlending,vertexShader:`
        varying vec2 st;
        varying float rim;
        void main(){
          st=uv;
          vec4 p=modelViewMatrix*vec4(position,1.);
          rim=abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz)));
          gl_Position=projectionMatrix*p;
        }`,
      fragmentShader:`
        uniform vec3 tint;
        uniform float clock,power,reach;
        varying vec2 st;
        varying float rim;
        void main(){
          float stripe=pow(.5+.5*cos(st.x*69.115+st.y*24.-clock*3.),9.);
          float a=pow(rim,2.)*(.18+.18*stripe+.32*pow(rim,10.));
          a*=smoothstep(.0,.064,st.y)*(1.-smoothstep(reach-.05,reach+.03,st.y));
          gl_FragColor=vec4(tint,a*power*.65);
          #include <colorspace_fragment>
        }`}));
  return (pos,t,amp,reach=1)=>{
    u.clock.value=t; u.power.value=amp;u.reach.value=reach;
    beam.visible=amp>.018;
    const h=altitude-pos.y;
    beam.position.copy(pos);
    beam.position.y+=h*.5;
    const w=Math.min(9.,1.35+amp*3.8);
    beam.scale.set(w,h,w);
  };
}

export function shockwave(root){
  const u={clock:{value:0},radius:{value:0},alpha:{value:0},script:{value:glyphAtlas()}};
  const geo=new T.RingGeometry(.78,1,144);
  const uv=geo.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setXY(i,(i%145)/144,Math.floor(i/145));
  const pulse=mesh(root,geo,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,
    side:T.DoubleSide,forceSinglePass:true,vertexShader:`
      varying vec2 st;
      void main(){ st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`
      uniform sampler2D script;
      uniform float clock,alpha;
      varying vec2 st;
      void main(){
        float rune=texture2D(script,vec2(st.x*3.+clock*.06,st.y)).a;
        float f=exp(-abs(st.y-.93)*52.)+.6*exp(-abs(st.y-.15)*42.);
        gl_FragColor=vec4(vec3(1.,.75,.32)+vec3(rune+f),alpha*(rune+f+.2*st.y));
        #include <colorspace_fragment>
      }`}),0,2.52);
  pulse.rotation.x=-Math.PI/2;
  const parts=[];
  for(let i=0;i<135;i++)parts.push(surface(1,1,0,i));
  const letters=mesh(root,mergeGeometries(parts),new T.ShaderMaterial({uniforms:u,
    transparent:true,depthWrite:false,vertexShader:`
    uniform float clock;
    varying vec2 st;
    varying float fade;
    void main(){
      float i=position.y, a=i*2.39996, r=13.+52.*fract(.381*i);
      float p=clamp((clock-.015*r)*.44,0.,1.);
      vec3 pos=vec3(cos(a)*r,2.+p*(15.+15.*abs(sin(i))),sin(a)*r);
      vec4 mv=modelViewMatrix*vec4(pos,1.);
      mv.xy+=(uv-.5)*(1.8+p);
      st=vec2((uv.x+mod(i,16.))/16.,uv.y);
      fade=smoothstep(0.,.08,p)*(1.-smoothstep(.55,1.,p));
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    uniform sampler2D script;
    varying vec2 st;
    varying float fade;
    void main(){
      gl_FragColor=vec4(1.6,1.,.48,fade*texture2D(script,st).a);
      #include <colorspace_fragment>
    }`}));
  letters.frustumCulled=false;
  return age=>{
    const t=age-times.burst;
    letters.visible=t>=0&&t<3.4;
    pulse.visible=t>=0&&t<=1.65;
    u.clock.value=t;
    pulse.scale.setScalar(10+Math.max(t,0)*65);
    u.alpha.value=1-ease(1,1.65,t);
  };
}
