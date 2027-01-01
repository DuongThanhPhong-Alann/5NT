import * as T from 'three';
import {group,mesh,mist,runes,sculpt,tau,vec,glow} from '../celestialArt.js';
import {prisoner} from './prisoner.js';
import {conclave} from './conclave.js';
import {VOID_RADIUS} from '../realmLayout.js';

const {sin,cos}=Math;
const stone=0x393647,brass=0xb2957c,slate=0x252033;
const steps=10;
function floor(x,z){
  return .28*T.MathUtils.clamp(Math.ceil((19-Math.hypot(x,z))/.82),0,steps);
}

// A continuous direction field keeps the dust lanes seamless when flying
// above or under the temple. The sky follows only the camera translation.
function heavens(parent){
  const time={value:0};
  const dome=mesh(parent,new T.SphereGeometry(2700,48,32),new T.ShaderMaterial({
    uniforms:{time},side:T.BackSide,depthWrite:true,
    vertexShader:`varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
      }`,
    fragmentShader:`
      uniform float time;
      varying vec3 dir;
      float hash(vec3 p){
        p=fract(p*.1031);
        p+=dot(p,p.zyx+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float noise(vec3 p){
        vec3 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
        vec3 x=vec3(1,0,0),y=x.zxy,z=x.yzx;
        return mix(mix(mix(hash(i),hash(i+x),u.x),mix(hash(i+y),hash(i+x+y),u.x),u.y),
          mix(mix(hash(i+z),hash(i+x+z),u.x),mix(hash(i+y+z),hash(i+x+y+z),u.x),u.y),u.z);
      }
      float clouds(vec3 p){
        float f=0.,a=.51;
        for(int j=0;j<6;j++){f+=a*noise(p);p=p.yzx*2.13+3.17;a*=.49;}
        return f;
      }
      float stars(vec3 p){
        float h=hash(floor(p));
        float d=length(fract(p)-.5);
        return step(.94,h)*exp(-d*(17.-6.*sin(h*275.+time)))*6.;
      }
      void main(){
        vec3 v=normalize(dir);
        vec3 pos=v*4.3+vec3(.016*time,1.76,-.38);
        float fil=clouds(pos);
        float k=clouds(1.4*pos+fil*2.);
        float haze=pow(max(0.,.96-abs(v.y+.22*v.x+.2*k-.18)),4.);
        float dust=pow(max(0.,1.-abs(fil-.51)*3.3),3.)*k;
        vec3 col=vec3(.009,.005,.028)+vec3(.136,.059,.28)*pow(k,2.);
        col+=vec3(.29,.13,.46)*dust*haze+vec3(.64,.44,.83)*pow(k,6.);
        col+=vec3(.43,.29,.57)*exp(-abs(v.y+.12)*6.)*(.27+k);
        col+=vec3(.86,.78,1.)*(stars(v*140.)+stars(v*331.)*.58);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`
  }));
  dome.frustumCulled=false;
  dome.renderOrder=-8;
  return t=>time.value=t;
}

function stonework(obj){
  const m=obj.material;
  m.roughness=.56;
  m.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 slab;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\nslab=position;');
    shader.fragmentShader='varying vec3 slab;\n'+shader.fragmentShader.replace(
      '#include <color_fragment>',`#include <color_fragment>
        vec2 q=slab.xz+slab.y*vec2(.7,.9);
        float grain=fract(sin(dot(floor(q*72.),vec2(43.2,12.5)))*251.38);
        float a=q.x*.77+sin(q.y*.81)+.12*sin(q.x*4.+q.y*6.+.31*sin(q.x*12.));
        float vein=pow(1.-abs(sin(a+.08*grain)),15.);
        diffuseColor.rgb*=.79+.26*grain+.19*sin(2.*a)+.64*vein;
        if(abs(slab.y)<.015){
          float seam=abs(sin(atan(q.y,q.x)*42.));
          float joint=abs(sin(length(q)*.94));
          diffuseColor.rgb*=.52+.48*smoothstep(.0,.04,min(joint,seam));
        }`);
  };
}

// Fragments of ground fog drift independently of the far sky. The open
// centre keeps the feet of the casters and the engraved circles readable.
function vapor(root){
  const time={value:0};
  const fog=mesh(root,new T.RingGeometry(28,95,88,12),new T.ShaderMaterial({
    uniforms:{time},transparent:true,depthWrite:false,side:T.DoubleSide,
    vertexShader:`varying vec2 q; uniform float time;
      void main(){
        q=position.xy;
        float lift=.68*sin(.19*q.x+time*.44)+.56*cos(.33*q.y+time*.37);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.3+lift,1.);
      }`,
    fragmentShader:`varying vec2 q; uniform float time;
      void main(){
        vec2 p=q*.13+time*vec2(.07,-.04);
        float fog=0.,weight=.52;
        for(int i=0;i<5;i++){
          p=mat2(1.34,1.7,-1.7,1.34)*p+sin(p.yx+time*.2);
          fog+=weight*(.5+.5*sin(p.x)*cos(p.y));weight*=.56;
        }
        float r=length(q);
        float opacity=smoothstep(29.,51.,r)*(1.-smoothstep(57.,94.,r));
        gl_FragColor=vec4(.75,.67,.93,opacity*pow(fog,2.)*.84);
      }`
  }));
  fog.rotation.x=-Math.PI/2;
  return t=>time.value=t;
}

function ruins(k,chains){
  const vapors=vapor(k.root);
  const a=sculpt(k.root,.18);
  a.disc(stone,0,-6,0,55,12,58,144);
  for(let i=0;i<steps;i++){
    const r=19-.82*i;
    a.disc(i%2?0x4a4258:0x443951,0,(i+.5)*.28,0,r,.28,r,128);
    a.ring(brass,0,.28*(1+i),0,r-.09,.041,Math.PI/2,0,0,tau,144);
  }
  for(const r of [4.5,8.9,10.6,20.7,21,30.4,36,45.8,52.1]){
    a.ring(brass,0,floor(r,0)+.02,0,r,.069,Math.PI/2,0,0,tau,144);
  }
  const rings=[runes(k.root,9.78,2.85,0xe6c5ff,42),runes(k.root,22,.06,0xbf9beb,84)];
  for(let j=0;j<40;j++){
    const az=tau*j/40;
    a.gem(brass,20*sin(az),.04,20*cos(az),.22,.09,.6,0,az);
    a.box(brass,37*sin(az),.04,37*cos(az),.17,.08,j%5?1.7:3.1,0,az);
  }
  // A pair of stepped anchor walls supports the ten separate iron rings.
  chains.forEach(({to,links})=>{
    const {x,y,z}=to, c=links.material.color;
    a.disc(slate,x,y*.5,z-2.2,2.41,y,1.98,8);
    a.disc(stone,x,y+1.25,z-2.2,2.11,2.51,1.64,8);
    for(const h of [.45,y-1.6,y+1.5])a.disc(brass,x,h,z-2.2,2.33,.29,2.27,8);
    for(let j=0;j<8;j++){
      const angle=tau*j/8;
      const along=(r,h)=>[x+sin(angle)*r,h,z-2.2+cos(angle)*r];
      a.bar(0x64556e,along(2.37,.47),along(1.98,y-1.5),.18,.103);
      a.bar(brass,along(2.25,y-1.56),along(1.81,y-3.21),.18,.017);
      a.gem(0x796178,...along(1.58,y+2.18),.32,1.67,.29,0,angle,-.17);
    }
    for(let h=3.3;h<y-3.4;h+=4.1){
      const r=2.41-.43*h/y;
      a.disc(0x756581,x,h,z-2.2,r+.04,.089,r+.04,8);
      a.gem(c,x,h,z-2.17+r,.15,.53,.18);
    }
    a.gem(c,x,y+3.2,z-2.2,1.06,2.1,1.06);
    k.colliders.push({x,z:z-2.2,r:2.37,top:y+5});
  });
  for(let i=0;i<38;i++){
    const angle=(i+.5)*tau/38;
    const x=sin(angle)*54,z=cos(angle)*54;
    if(z>16)continue;
    const h=4+11*(.5+.5*cos(4.9*i));
    a.disc(stone,x,h*.48,z,2.03,h,1.55,9);
    for(const y of [1,2.44,h-1.67,h])a.disc(y===1?slate:0x746379,x,y,z,2.31,.46,2.27,9);
    a.gem(slate,x,h+1.65,z,1.9,4.7,1.87,.18,angle);
    a.gem(0x9f71ed,x*.966,h-2.68,z*.966,.36,1.09,.36);
    k.colliders.push({x,z,r:2.27,top:h+5});
  }
  for(let i=0;i<110;i++){
    const a0=i*2.39996,r=83+52*(1+sin(4.52*i)),h=15+29*(1+cos(i*1.28));
    const x=r*cos(a0),z=r*sin(a0);
    const lean=sin(i*1.76)*.22;
    a.add(new T.CylinderGeometry(2.58,8,h,6),0x19142a,x,h*.33-35,z,0,a0,lean);
    a.gem(slate,x-sin(lean)*h*.49*cos(a0),h*.81-35,z+sin(lean)*h*.49*sin(a0),3.8,8.6,3.8,.29,a0,lean);
  }
  stonework(a.finish());
  const debris=group(k.root),rocks=sculpt(debris);
  for(let j=0;j<164;j++){
    const ang=j*2.4,r=112+39*(1+sin(j*6.2)),h=23+49*sin(j*7.21);
    const scale=1.54+1.24*sin(3.94*j);
    rocks.add(new T.DodecahedronGeometry(scale).scale(1,1.93,.8),slate,r*sin(ang),h,r*cos(ang),j,j*13,j*.32);
  }
  rocks.finish().castShadow=false;
  const dust=mist(k.root,55,58,0xffd2f4,940);
  dust.material.size=.084;
  const wheel=group(k.root,0,37,-8);
  const glyph=runes(wheel,9.6,0,0xdeabff,40,true);
  const seal=sculpt(wheel);
  for(const r of [6,8.53,10.68,11.03])seal.ring(0xac77fe,0,0,0,r,.045,0,0,0,tau,112);
  for(let j=0;j<12;j++){
    const p=n=>[8.5*cos(tau*n/12),8.5*sin(tau*n/12),0];
    seal.bar(0x956ada,p(j),p(j+4),.038);
    seal.gem(0xc8b2ff,...p(j),.33);
  }
  const wheelMesh=seal.finish();
  wheelMesh.material.dispose();
  wheelMesh.material=glow(0xba8cff,.46);
  return (t,force,locked)=>{
    vapors(t);
    dust.rotation.y=t*.031;
    dust.position.y=3.3*sin(t*.6);
    debris.rotation.y=.014*t;
    glyph.rotation.z=-.089*t;
    glyph.material.opacity=.59+.37*force;
    wheel.rotation.z=.044*t;
    rings.forEach((m,i)=>{
      m.rotation.z=(i?1:-1)*t*(.045+force*.05);
      m.material.opacity=.38+.54*force+(locked?.18:0);
    });
  };
}

export function buildVoid(game){
  const root=new T.Group();
  root.name='Vực Hư Không';
  const k={root,color:'#dcb1ff',info:{viName:'VỰC HƯ KHÔNG',enName:'TẾ ĐÀN PHONG ẤN',subtitle:'Thập Xích'},
    skyConfig:{zenith:0x0e0921,mid:0x271347,horizon:0x634576,fog:0x624883,fogDensity:.006},
    spawnPos:vec(0,0,46),boundaryRadius:VOID_RADIUS,homes:[],neighbours:[],colliders:[],
    poiMarkers:[],interactables:[],waypoints:[],getHeight:floor, districtName:()=>'Vực Hư Không'};
  const sky=heavens(root),monster=prisoner(root),temple=ruins(k,monster.chains);
  const rim=new T.DirectionalLight(0xb899ff,3.8);
  rim.position.set(4,43,-53);
  root.add(rim);
  const gleam=new T.PointLight(0x9940ff,270,21);
  gleam.position.set(0,30.37,5.3);
  root.add(gleam);
  k.dusk=w=>{
    const env=w.envSystem;
    w.scene.fog.color.setHex(0x594578);
    w.scene.fog.density=.006;
    env.sunLight.color.setHex(0xffecf9);
    env.sunLight.intensity=1.88;
    env.sunLight.position.set(29,62,53);
    env.hemiLight.color.setHex(0xe5dfff);
    env.hemiLight.groundColor.setHex(0x9975df);
    env.hemiLight.intensity=1.12;
    env.seasonPoints.visible=env.rainPoints.visible=env.godRayGroup.visible=false;
  };
  k.seal=conclave(k,game,monster,(t,force,locked)=>{
    sky(t);
    temple(t,force,locked);
    monster.update(t,force,locked);
    gleam.intensity=255+55*sin(t*3.18)+410*force;
  });
  return k;
}
