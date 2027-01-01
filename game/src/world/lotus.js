import * as T from 'three';
import { mesh, tau } from './celestialArt.js';
import { SHIELD } from './defense.js';
import { centerZ, palette, ritualTime } from './altar.js';

const apex=595, petals=10;
const rib=(a)=>.5+.5*Math.cos(petals*a);
function roof(t,a){
  const fold=Math.sin(Math.PI*t)**2;
  return [SHIELD*Math.sin(t*Math.PI/2)+93*fold*rib(a),
    apex*Math.cos(t*Math.PI/2)+fold*(116*rib(a)-82)];
}

// Include the exact point above the off-centre white stone in the canopy.
let lo=0,hi=.5;
for(let i=0;i<30;i++){
  const mid=(lo+hi)/2;
  if(roof(mid,0)[0]<-centerZ)lo=mid;else hi=mid;
}
export const crownHeight=roof(hi,0)[1];

// A continuous pleated roof seals every sector down to the combat boundary.
// Two staggered whorls grow out of this rim and curl to separate pointed tips.
export function lotusGeometry(radius=SHIELD,rimY=0,rise=apex,bottom=0){
  const pos=[],uv=[],rank=[],indices=[];
  function patch(layer,steps,cols,point){
    const start=pos.length/3;
    for(let j=0;j<=steps;j++)for(let k=0;k<=cols;k++){
      const t=j/steps,s=k/cols;
      const [r,y,a]=point(t,s);
      pos.push(r*Math.sin(a),y,-r*Math.cos(a));
      uv.push(layer?s:s*petals+.5,t);
      rank.push(layer);
      if(j&&k){
        const v=start+j*(cols+1)+k;
        indices.push(v-cols-2,v-1,v,v-cols-2,v,v-cols-1);
      }
    }
  }
  const rows=[0,hi,...Array.from({length:36},(_,i)=>(i+1)/36)].sort((a,b)=>a-b);
  patch(0,rows.length-1,petals*24,(t,s)=>{
    const a=tau*s;
    const [r,y]=roof(rows[Math.round(t*(rows.length-1))],a);
    return [r*radius/SHIELD,rimY+y*rise/apex,a];
  });
  if(bottom<rimY)patch(0,1,petals*24,(t,s)=>[radius,rimY+(bottom-rimY)*t,s*tau]);
  for(const layer of [1,2])for(let i=0;i<petals;i++){
    const tall=layer===1;
    patch(layer,34,20,(t,s)=>{
      const x=2*s-1, arch=t===1?0:Math.sin(Math.PI*t);
      const width=(.50*(1-t)+.64*arch**.73)*(tall?1:1.08);
      const a=tau*(i+(tall?.5:0)+x*width)/petals;
      const y=(tall?718:397)*t+(tall?55:105)*arch-88*x*x*arch;
      const r=SHIELD+(tall?120:366)*t**2+arch*((tall?89:100)-108*x*x);
      return [r*radius/SHIELD,bottom+y*(rimY+rise-bottom)/apex,a];
    });
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setAttribute('layer',new T.Float32BufferAttribute(rank,1));
  geometry.setIndex(indices);
  return geometry;
}

const vertexShader=`
  attribute float layer;
  uniform float ritual;
  varying vec3 p;
  varying vec2 st;
  varying float tier;
  void main(){
    tier=layer;st=uv;p=position;
    if(layer>0.){
      float unfold=smoothstep(.54+layer*.29,2.3+layer*.42,ritual);
      float lift=ritual<0.?1.:unfold;
      vec2 radial=normalize(p.xz);
      float fold=uv.y*(1.-lift);
      p.xz-=radial*fold*(layer<1.5?368.:536.);
      p.y+=fold*165.;
    }
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`;

const fragmentShader=`
  varying vec3 p;
  varying vec2 st;
  varying float tier;
  uniform vec4 hits[6];
  uniform vec3 colors[5];
  uniform float time,speed,power,ritual,levels[5],extra[5];
  uniform vec3 source;
  float thread(float f,float w){
    float pixel=max(.0002,fwidth(f));
    return 1.-smoothstep(w,w+pixel*.7,abs(f));
  }
  void main(){
    float a=atan(p.x,-p.z);
    float sector=mod(a*.795774715+5.,5.);
    int i=min(int(floor(sector)),4), j=(i+1)%5;
    float local=mix(levels[i],levels[j],fract(sector));
    float strength=mix(extra[i],extra[j],fract(sector));
    vec3 tint=mix(colors[i],colors[j],fract(sector));
    bool cap=tier<.5;
    float x=abs(2.*fract(st.x)-1.), t=st.y;
    float flow=cap?t:1.+t*.65;
    float wave=pow(.5+.5*cos(17.*flow-2.*speed),6.);
    float margin=cap?abs(x-.98):1.-x;
    float edge=thread(margin,.011);
    float seam=thread(x,.006)+.52*thread(margin-.048,.004);
    float veins=abs(sin(16.*x+3.8*sin(3.14*t)+5.*t));
    float lace=thread(veins,.029)*smoothstep(.04,.24,x)*(1.-x*.62);
    float pearl=exp(-14.*margin);
    float rim=cap?0.:pow(t,4.);
    float tip=cap?exp(-t*9.):smoothstep(.78,1.,t);
    vec3 base=mix(vec3(.07,.39,.64),vec3(.36,.79,.95),cap?1.-t:t);
    vec3 pink=mix(vec3(.32,.067,.49),vec3(1.,.06,.33),t);
    vec3 col=mix(base,pink,cap?.24+x*.36:.18+.72*t+.10*x);
    col=mix(col,tint,.10+.19*strength);
    col=mix(col,vec3(1.,.65,.19),edge*.88+seam*.45);
    col+=vec3(1.,.56,.21)*(edge+.55*seam+.64*tip+.33*pearl);
    float alpha=cap?.044+.062*pearl+.042*wave:.081+.185*rim+.086*pearl+.042*wave;
    alpha+=.25*edge+.115*seam+.04*lace+.078*tip;
    alpha*=power*(.31+.69*local)+strength*.24;
    if(local<.3){
      float gap=sin(5.*a+p.y*.042-time*3.);
      alpha*=.3+.7*smoothstep(-.5,.03,gap);
      float crack=thread(sin(36.*a+sin(.07*p.y)*1.6+sin(.37*p.y)*.23),.035);
      alpha+=(.04+.26*crack)*(.56+.44*sin(time*6.+p.y*.11));
      col=mix(col,vec3(1.,.22,.11),.7);
    }
    // Clear the old petals between the white stone receiving the beams
    // and the sky reveal. The next pulse still starts at the crown.
    if(ritual<0.)alpha*=mix(1.,cap?.18:0.,smoothstep(
      ${(ritualTime.collect-ritualTime.dome).toFixed(3)},
      ${(ritualTime.sky-ritualTime.dome).toFixed(3)},ritual));
    if(ritual>=0.){
      float delay=cap?distance(p,source)*.00105:1.23+.27*tier+.96*t;
      float front=ritual-delay;
      float pulse=exp(-abs(front)*13.);
      float lit=smoothstep(-.08,.13,front)*(1.-smoothstep(3.48,4.65,ritual));
      col+=vec3(1.,.78,.37)*pulse+lit*(.16*tint+vec3(.29,.16,.21)*(pearl+tip));
      alpha*=mix(cap?.18:.0,1.,smoothstep(-.05,.2,front));
      alpha+=.46*pulse+lit*(.057+.19*edge+.13*seam+.095*lace+.16*pearl+.16*tip);
    }
    if(cap && p.y<70.)for(int k=0;k<6;k++){
      vec4 hit=hits[k];float age=time-hit.z;
      if(age>=0.&&age<1.65){
        vec2 q=vec2(dot(p.xz-hit.xy,normalize(vec2(hit.y,-hit.x))),p.y-2.);
        float r=length(q);
        float crack=thread(sin(6.*atan(q.y,q.x)+sin(r*2.)*.42+sin(r*4.)*.23),.08);
        float flare=(thread(r-age*22.,1.)+crack*(1.-smoothstep(3.,18.,r))+.6*exp(-r*.19))
          *(1.-age/1.65)*hit.w*(1.-smoothstep(42.,64.,length(p.xz-hit.xy)));
        col+=vec3(.75,.35,.14)*flare;alpha+=flare;
      }
    }
    gl_FragColor=vec4(col,min(.93,alpha));
    #include <colorspace_fragment>
  }`;

export function shield(root){
  const hits=Array.from({length:6},()=>new T.Vector4(0,0,-10,0));
  const u={hits:{value:hits},time:{value:0},speed:{value:0},power:{value:0},
    levels:{value:new Float32Array(5)},extra:{value:new Float32Array(5)},
    ritual:{value:-10},source:{value:new T.Vector3(0,crownHeight,centerZ)},
    colors:{value:palette.map(c=>new T.Color(c))}};
  const dome=mesh(root,lotusGeometry(),new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    uniforms:u,vertexShader,fragmentShader
  }));
  dome.name='Kết giới Liên Hoa';
  let next=0;
  return {dome,
    impact({x,z,power}){
      hits[next++%hits.length].set(x,z,u.time.value,.55+power/32);
    },
    update(dt,d){
      const {levels,boost,ritual,fortified}=d.altar;
      for(let i=0;i<5;i++){
        u.levels.value[i]=levels[i]/100*d.altar.hearts.supply(i);
        u.extra.value[i]=Math.min(1,boost[i]/3);
      }
      u.ritual.value=ritual?ritual.age-ritualTime.dome:-10;
      u.time.value+=dt;
      u.speed.value+=dt*{stable:.42,alert:2.8,siege:2,critical:4.2,recovery:1.3}[d.state];
      u.power.value=(fortified?1.15:1)*(.55+.45*d.energy/1000)*
        (d.state==='critical'?1.65:d.event?1.16:.72)+d.impact;
    }
  };
}
