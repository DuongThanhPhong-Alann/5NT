import * as T from 'three';
import {anatomy,mixBones} from '../depths/anatomy.js';
import {group,mesh,vec} from '../celestialArt.js';
import {shackles} from './shackles.js';

const {sin,cos,PI}=Math;
const obsidian=0x241930, steel=0x584364, edge=0x9679bb, violet=0xc99eff;
const Z=vec(0,0,1);

// Three overlapping fans on the left, three tensioned membranes on the right.
// The second joint flexes progressively along the span of each wing.
function wing(a,back,side,row){
  const feathered=side<0, angle=[.64,.04,-.63][row];
  const p=(x,y,z,...r)=>[side*(1.9+1.09*x*cos(angle)-y*sin(angle)),
    32-row*2.55+x*sin(angle)+y*cos(angle),z-1.8-row*.32-.12*x,...r];
  const arm=a.bone((feathered?'angel-':'demon-')+row,p(0,0,0),back);
  const wrist=a.bone('carpus',p(13,3,0),arm);
  const joints=t=>mixBones(arm,wrist,t);
  const ridge=feathered?0xdacde4:0x412642;
  a.sweep(joints,ridge,[p(0,0,0,1.22),p(6,.75,0,.85),p(12,3,.4,.76),
    p(17,3.8,.1,.44),p(24,3,-.1,.04)],'horn',36,12,Z);
  if(feathered){
    for(let layer=0;layer<4;layer++){
      const count=[22,27,32,35][layer];
      for(let j=0;j<count;j++){
        const u=j/(count-1),x=.23+u*(19.4-1.13*layer);
        const y=.15+3.56*Math.sin(u*PI*.6)**2+.15*layer;
        const z=.37+layer*.27+u*.34;
        const far=1-layer*.21,dx=(2.9+9.1*u+.62*sin(4.1*j))*far;
        const dy=(-4.3-4.4*sin(u*PI)+3.03*u**5-.97*sin(3.7*j)-.48*cos(j))*far;
        const width=(1.22-layer*.15)*(.61+.5*u);
        const off=.62*sin(j*17.87+layer*2.9);
        const vane=(t,r)=>p(x+dx*t+.5*t*sin(t*3.4),y+(dy+off)*t+sin(PI*t)*(.53+1.8*u),
          z-.86*t*t+.49*sin(t*PI),r*width,.23*r);
        const guide=vec(dy*cos(angle)+dx*sin(angle),dx*cos(angle)-dy*sin(angle),0).normalize();
        a.vane(t=>mixBones(arm,wrist,(x+dx*t-7)/11),[0xe9e1ed,0xb9acc9,0xe8dff2,0xfff8f2][layer],
          [vane(0,.08),vane(.32,.88),vane(.65,1),vane(.86,.6),vane(1,.006)],guide,'plume',18,.14);
      }
    }
  }else{
    const tips=[[1.8,-3.3],[6.8,-6.9],[13,-7.84],[19.4,-7],[25.3,-4.8],[30,1.64]];
    const digits=tips.map(([x,y],i)=>{
      const start=p(12.9,3.27,.47,.47),end=p(x,y,.1,.012);
      const bend=i===5?1.14:1.95;
      const mid=p(6.7+x*.53,(y+3.1)*.52+bend,.23,.25);
      const line=[start,mid,end];
      a.sweep(wrist,steel,line,'horn',26,10,Z);
      a.sweep(wrist,0x997b97,line.map(([x,y,z,r])=>[x,y,z+r,r*.19]),'horn',25,6,Z);
      return new T.CatmullRomCurve3(line.map(pt=>vec(...pt)));
    });
    digits.slice(1).forEach((finger,i)=>{
      a.sheet('leather',wrist,0x882747,26,24,(_,t,s)=>{
        const pt=digits[i].getPoint(t).lerp(finger.getPoint(t),s);
        const arch=sin(PI*s)*t;
        pt.y+=arch*t*(2.58+.22*i)+.42*arch*t*t*sin(15*s+i)*sin(7*s);
        pt.z-=arch*(1.16+.77*sin(PI*t));
        const vein=.09*sin(58*s+8*sin(t*3.)+4*t);
        return [pt,.32+.69*t+.22*arch+vein-.18*cos(PI*2*s)];
      });
    });
    for(let i=0;i<4;i++){
      const x=6+i*2.4,y=.8+i*.81;
      a.sweep(wrist,steel,[p(x,y,.14,.4),p(x+.43,y+1.4,.45,.24),p(x+1.41,y+2.23,.31,.01)],'horn');
    }
    a.sheet('leather',joints,24,16,(_,t,s)=>{
      const v=vec(...p(13*t,3*t*t,0)).lerp(digits[0].getPoint(1-t),s);
      v.z-=.73*sin(s*PI);
      return [v,.53+.33*t];
    });
  }
  return {arm,wrist,side,row};
}

function body(a,back){
  const head=a.bone('mask',[0,35,0],back);
  const sweep=(color,rows,type='scales',bone=back,guide)=>a.sweep(bone,color,rows,type,22,12,guide);
  sweep(obsidian,[[0,18,0,.22],[0,21,0,3.93,2],[0,24,0,2.41,1.68],
    [0,28,0,3.85,2.17],[0,31,0,5.52,2.72],[0,33,0,5.12,2],
    [0,34.6,0,1.5,1.5],[0,36,0,1.51]],'hide');
  sweep(0x130f21,[[0,35.1,.93,.22],[0,36.8,.61,1.55,1.42],[0,38.4,.22,1.91,1.52],
    [0,39.57,0,1.36],[0,40,0,.15]],'horn',head);
  for(const s of [-1,1]){
    const f=(...pts)=>pts.map(([x,...args])=>[s*x,...args]);
    for(let j=0;j<3;j++){
      const u=j*.98;
      sweep(j===1?steel:obsidian,f([.79,38.6-.53*u,.21,.77],[2.22,39.1-.65*u,-.12,.71],
        [2.6+1.09*u,40.6-.87*u,-.44,.56],[2.17+1.82*u,42-1.1*u,-.57,.28],
        [1.12+2.13*u,43.7-1.3*u,-.22,.012]),'horn',head);
      sweep(steel,f([.23,35.71,2,.025],[.62,37.9,1.74,.34],
        [1.53,38.5,.98,.44],[2.54,40,.11,.02]),'scales',head);
    }
    sweep(violet,f([.21,37.19,2,.02],[.69,37.48,1.98,.115],[1.37,37.77,1.71,.01]),'mark',head);
    for(let j=0;j<6;j++){
      const w=5.38-j*.48,y=33.4-j*1.31;
      sweep(j%2?steel:0x44304d,f([.36,y-.71,2.41,.05],[2,y,2.66-.1*j,.49,.26],
        [w*.85,y-.43,1.98-.07*j,.52],[w,y-1.34,.71,.35],[w+.22,y-2.84,.5,.015]));
      sweep(j%2?0x694986:edge,f([.32,y-.66,2.34,.015],[1.78,y-.16,2.6-.11*j,.09],
        [w*.86,y-.7,2.14-.09*j,.04],[w,y-1.67,1,.014]),j%2?'horn':'mark');
    }
    const arm=f([4.15,32,0,1.08],[6.14,31.37,0,1.97],[8.57,28.74,.45,1.42],
      [11.43,26.36,.96,.95],[13.54,25.65,1.35,1.33],[16.6,24.72,1.9,.85],[18.45,24.87,2.12,1.08],[19.2,25.27,2.1,.47]);
    const leg=f([1.57,21.3,.05,1.64],[3.66,19.78,.21,1.93],[5.34,16.1,.91,1.52],
      [5.79,14,.89,1.16],[6.31,11.7,.04,1.37],[7.51,7.96,.19,.87],[7.88,6.64,.55,1.04],[7.85,5.77,.88,.47]);
    for(const limb of [arm,leg]){
      sweep(obsidian,limb,'hide',back,Z);
      for(let j=-1;j<=1;j++){
        const bands=limb.map(([x,y,z,r],i)=>[x+j*.57*r,y+.27*sin(i*3+j*2),z+r*.77,i===0||i===limb.length-1?.01:r*.23]);
        sweep(j?0x4b3b62:steel,bands);
      }
    }
    for(let j=0;j<5;j++){
      const z=1.16+j*.47,d=.46*cos(j*1.23);
      sweep(steel,f([18.29,24.98,z,.41],[19.63+d,25.34,z,.24],[20.27+d,26.12,z,.22],[20.11+d,27.02-.12*j,z,.11],[19.84+d,27.41-.11*j,z,.01]),'horn');
      const x=6.96+j*.46;
      sweep(steel,f([x,6.6,.87,.32],[x+.29,5.44,1.27,.24],[x+.34,4.79,1.57,.14],[x+.21,4.11+.13*j,1.77,.01]),'horn');
      const y=22.66-.34*j;
      sweep(j%2?steel:obsidian,f([1.26,y,1.4,.28],[2.29+j*.33,y-.79,1.82,.64],[3.27+j*.38,y-2.19,1.35,.47],[3.11+j*.62,y-5.18,.82,.022]));
      sweep(steel,f([4.2,31.73,.14,.38],[5.8+j*.35,32.45-.57*j,1,.69],[7.45+j*.29,33.27-.59*j,.42,.27],[9.03+j*.51,34.69-1.22*j,-.47,.008]));
    }
    for(let j=0;j<7;j++){
      const x=.21+j*.34, length=15-j*1.35;
      sweep(j%2?steel:obsidian,f([x,23,1.35,.31],[x*1.31,20,1.65,.81,.52],[x*.71,18-.22*length,1.22,.39],
        [x+.47*sin(j),19-.72*length,.1,.32],[x*.97,18.8-length,-.2,.01]));
    }
  }
  sweep(edge,[[0,36.12,2.1,.02],[0,38.04,2.12,.27],[0,41.12,.37,.02]],'scales',head);
  return head;
}

function singularity(parent){
  const heart=group(parent,0,30.37,2.72);
  mesh(heart,new T.SphereGeometry(1.38,48,32),new T.MeshBasicMaterial({color:0x050111}));
  const u={time:{value:0},force:{value:0}};
  const aura=mesh(heart,new T.PlaneGeometry(10,10),new T.ShaderMaterial({
    uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
    vertexShader:`varying vec2 v;
      void main(){ v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`varying vec2 v;uniform float time,force;
      void main(){
        float r=length(v)*10.,a=atan(v.y,v.x);
        float filaments=sin(a*15.+time*.75+sin(a*6.-time)+r);
        float ray=pow(.5+.5*filaments,7.);
        float light=exp(-abs(r-1.41)*8.)*2.+exp(-abs(r-1.4)*1.6)*(.84+ray*1.2);
        light+=.72*ray*exp(-abs(r-1.38)*.87);
        gl_FragColor=vec4(mix(vec3(.54,.26,1.),vec3(1.,.83,.58),force),light*(1.-smoothstep(3.,5.,r)));
      }`
  }),0,0,.36);
  aura.renderOrder=4;
  return (t,k)=>{
    u.time.value=t;
    u.force.value=k;
    heart.scale.setScalar(1+.039*sin(t*3)-k*.17);
  };
}

export function prisoner(parent){
  const a=anatomy(),back=a.bone('spine',[0,23,0]);
  const head=body(a,back),wings=[];
  for(const s of [-1,1])for(let row=0;row<3;row++)wings.push(wing(a,back,s,row));
  const {root,materials}=a.build(.42,0xa363fa);
  root.name='Quái vật Hư Không';
  parent.add(root);
  materials.horn.metalness=.37;
  materials.horn.roughness=.28;
  materials.leather.roughness=.48;
  root.traverse(m=>{m.castShadow=false;});
  const heart=singularity(root);
  const chains=shackles(parent,root);
  return {root,wings,chains,update(t,force,locked){
    root.position.y=.24*sin(1.23*t)-.52*force;
    head.rotation.x=.16+.047*sin(t)+.29*force;
    head.rotation.y=.14*sin(.68*t);
    for(const {arm,wrist,side,row} of wings){
      const wave=sin(t*1.44-.62*row);
      arm.rotation.z=side*(.037*wave-.079*force);
      arm.rotation.y=side*(.058*cos(t*1.32-row*.4)+.14*force);
      wrist.rotation.z=side*(.072*sin(t*1.44-.62*row-.7)-.08*force);
    }
    materials.mark.emissiveIntensity=1.23+.43*sin(t*3)-.66*force;
    heart(t,force);
    for(const chain of chains)chain.update(t,force,locked);
  }};
}
