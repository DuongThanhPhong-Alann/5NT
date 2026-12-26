import {anatomy,mixBones,lerp} from './anatomy.js';
import {vec,tau} from '../celestialArt.js';
import {palette} from '../altar.js';
import {realms} from './energy.js';

const sides=[-1,1], Z=vec(0,0,1), Y=vec(0,1,0), X=vec(1,0,0);
const ivory=0xffe3a3, dark=0x160f1c;
const clamp=(v,lo=0,hi=1)=>Math.min(hi,Math.max(lo,v));
const row=(p,r,w)=>[p.x,p.y,p.z,r,w];

// Cornea, iris, vertical pupil, catchlight and a separate upper lid.
function eyes(a,head,eye,x,y,z,r,color){
  for(const s of sides){
    const bead=(c,u,v,d,w,h,depth)=>{
      const arc=[[-1,.02],[-.75,.65],[0,1],[.75,.65],[1,.02]];
      a.sweep(eye,c,arc.map(([k,q])=>[s*(x+r*u),y+r*v,z+r*(d+k*depth),r*w*q,r*h*q]),'eye',12,12);
    };
    bead(dark,0,0,0,1,.77,.81);
    bead(color,.23,0,.39,.72,.61,.54);
    bead(0x140d14,.34,0,.74,.24,.56,.27);
    bead(0xffffff,.09,.32,.93,.123,.123,.10);
    a.sweep(head,0x39231d,[[s*(x-r),y,z,.024],[s*x,y+.78*r,z+.46*r,.17*r],
      [s*(x+r),y+.15*r,z+.04,.05*r]],'skin',12,7,Z);
  }
}

function dragons(a,sea,base,phone){
  const hide=sea?0x1962aa:0xcc7621, trim=sea?0x51cddd:0xf3bc47, tip=sea?0xa2f4fc:ivory;
  const path=sea?[
    [-21,4,3,.025],[-18,3,-3,.42],[-13,5,-7,.76],[-9,9,-8,.99],
    [-3,8,-9,1.33],[3,5,-9,1.61],[5,4.5,-6,1.5],[4,6,-3,1.26],[1,6.6,-2,1.03],[0,5.4,.2,1.19]
  ]:[
    [-18,2,5,.02],[-17,1.2,-2,.45],[-12,1.6,-7,.88],[-7,2,-8,1.21],
    [-2,2.3,-8,1.43],[3,2,-7,1.59],[5,2.1,-4,1.72],[4,3.8,-2,1.24],[1.6,4,-1,1.07],[0,3,.3,1.26]
  ];
  const y=sea?5.4:3;
  const chain=path.map((p,i)=>a.bone('vertebra-'+i,p.slice(0,3),base));
  function weight(t){
    const f=clamp(t)*9,j=Math.min(8,Math.floor(f));
    return mixBones(chain[j],chain[j+1],f-j);
  }
  const head=a.bone('skull',[0,y,0],chain[9]);
  const eye=a.bone('eyelids',[0,y+.39,1.44],head);
  const whiskers=a.bone('barbels',[0,y-.22,2.5],head);
  const fin=a.bone('flukes',path[1].slice(0,3),chain[1]);
  const frames=a.sweep(weight,hide,path,'skin',108,28,X,(t,u)=>.55+.39*Math.sin(u)+.18*Math.cos(10*u));
  // Stagger plates around the entire changing cross section. Each scale
  // overlaps its neighbour along the spine and has its own raised keel.
  const stride=phone?3:2, n=phone?10:15;
  for(let j=3;j<106;j+=stride){
    const f=frames[j];
    for(let i=0;i<n;i++){
      const angle=tau*(i+(j% (stride*2) ? .5:0))/n;
      const tone=Math.sin(angle)<-.63?tip:(j+i)%4?trim:hide;
      a.sheet('scales',weight(f.t),tone,4,4,(_,t,s)=>{
        const w=(s-.5)*2, span=(1.15-t*.61)*Math.sin(Math.PI*t)**.43;
        const p=f.at(angle+w*span*3.95/n,1.006+.108*(1-w*w)*Math.sin(t*2.36));
        p.addScaledVector(f.dir,(.36-t)*stride*.51);
        return [p,(.55+.53*t+.19*(1-Math.abs(w)))*(.79+.21*Math.sin(angle))];
      });
    }
    if(j% (stride*2)<stride){
      const h=f.u.length(),p=f.at(Math.PI/2);
      const end=p.clone().addScaledVector(f.dir,-1.12).addScaledVector(Y,h*(sea?1.7:.84));
      a.vane(weight(f.t),sea?0x40c5ef:0xff9829,[row(p,.32,.09),row(p.clone().lerp(end,.48),.52,.1),row(end,.002,0)],f.dir,'plume',9,.08);
    }
  }
  const limb=[];
  for(const s of sides){
    if(sea){
      for(let j=0;j<16;j++){
        const f=j/15;
        a.vane(fin,j%3?trim:tip,[[-18,3,-3,.14],[-19+s*f*2,3+f,1,.49],
          [-21+s*(1+f*5),4.6+f,3.6+3*Math.sin(f*2.6),.02]],X,'plume',14,.1);
      }
      for(const j of [41,72]){
        const f=frames[j],p=f.at(s<0?Math.PI:0);
        const joint=a.bone('pectoral-'+s+'-'+j,p.toArray(),chain[Math.round(9*f.t)]);
        limb.push(joint);
        for(let k=0;k<13;k++){
          const v=k/12;
          a.vane(joint,k%4?0x2e9abc:tip,[row(p,.12),row(p.clone().add(vec(2*s,-.61,v*2)),.48),
            row(p.clone().add(vec(s*(3+v*2),-1.4+v*3,-4+v*6)),.02)],Z,'plume',11,.08);
        }
      }
    }else{
      for(const [k,x,z] of [[3,-7,-8],[6,5,-4]]){
        const front=k===6;
        const joint=a.bone('leg-'+s+'-'+k,[x,2,z],chain[k]);
        const dx=front?s*2.7:1.8,dz=front?1.7:s*2.84;
        const foot=[x+dx,.34,z+dz];
        a.sweep(joint,hide,[[x,2,z,.81],[x+dx*.68,1.57,z+dz*.43,.87],[x+dx*.84,.95,z+dz*.53,.58],
          [foot[0]-.2,.48,foot[2]-.46,.44],[...foot,.66,.33],[foot[0],.23,foot[2]+.57,.07]],'skin',22,16);
        for(let j=-1;j<=1;j++){
          const px=foot[0]+j*.37,pz=foot[2]+.19;
          a.sweep(joint,trim,[[px,.34,pz-.42,.24],[px,.31,pz+.22,.22],[px+j*.13,.2,pz+.63,.12]],'scales',9,9);
          a.sweep(joint,ivory,[[px,.29,pz+.42,.17],[px+j*.12,.31,pz+.8,.11],[px+j*.24,.04,pz+1.06,.005]],'horn',9,9);
        }
      }
    }
    // Swept horns, mane or gill fans, and long soft tendrils.
    a.sweep(head,tip,[[s*.75,y+.75,0,.35],[s*1.18,y+1.65,-.73,.29],
      [s*1.42,y+(sea?1.81:2.41),-1.43,.18],[s*1.53,y+(sea?2:3.2),-2.2,.003]],'horn');
    if(!sea)a.sweep(head,tip,[[s*1.16,y+1.61,-.7,.2],[s*1.65,y+2,-.84,.12],[s*1.99,y+2.34,-.63,.005]],'horn');
    if(sea){
      for(let j=0;j<5;j++){
        const z=.75-j*.31;
        a.sweep(head,0x103764,[[1.08*s,y+.7,z,.02],[1.45*s,y+.18,z,.112],[1.35*s,y-.48,z+.25,.067],
          [1.08*s,y-.71,z+.38,.01]],'skin',15,7,Z);
        a.sweep(head,0x5febe4,[[1.1*s,y+.8,z,.008],[1.5*s,y+.18,z+.096,.044],[1.38*s,y-.39,z+.28,.008]],'mark',12,6,Z);
      }
      for(let j=0;j<13;j++){
        const f=j/12;
        a.vane(head,j%3?trim:tip,[[s*1.05,y-.54+f*1.13,-.24,.14],[s*1.78,y-1+f*2.36,-.85,.36],
          [s*(2.17+Math.sin(f*3)),y-2+f*5,-2.18-1.41*f,.005]],Y,'plume',16,.17);
      }
    }else{
      for(let j=0;j<34;j++){
        const f=j/33,fall=Math.sin(j*5.53)*.34;
        a.vane(head,[0xf6a331,0xe37822,0xeec45c][j%3],
          [[s*.9,y-.69+f*1.65,.71,.14],[s*1.48,y-.95+f*2.02,.21,.23],
          [s*1.94,y-1.32+f*2.61,-.4,.14],[s*(2.22+fall),y-1.5+f*3.26+fall,-1.62,.004]],Y,'plume',13,.22);
      }
      for(let j=0;j<13;j++){
        const x=s*(j+.5)*.047,reach=.84+.68*Math.cos(j*.09);
        a.vane(head,j%4?0xffbb56:tip,[[x,y-.69,2.48,.082],[x*1.18,y-1,2.41,.085],
          [x*1.42,y-.94-reach,1.5+.12*Math.sin(j),.005]],X,'plume',12,.14);
      }
    }
    for(let j=0;j<(sea?4:2);j++){
      const h=y-.18-j*.16;
      a.sweep(whiskers,tip,[[s*.69,h,2.57,.057],[s*1.88,h-.48,3.2,.046],
        [s*3.6,h-(sea?.14:.73),3.45-j*.42,.032],[s*(4.5-j*.34),h+.5,2.1-j,.024],
        [s*(5.2-j*.5),h+1.56-j*.52,.5-j,.003]],'horn',30,7,Z);
    }
    a.sweep(head,trim,[[s*.19,y+.68,1.2,.22],[s*.89,y+.89,1.44,.28],[s*1.53,y+1.24,.33,.08],
      [s*1.77,y+1.25,-.32,.003]],'scales',15,10,Y);
    a.sweep(head,dark,[[s*.44,y+.19,2.41,.076],[s*.52,y+.16,2.62,.1],[s*.55,y+.11,2.73,.015]],'eye',8,9);
    a.sweep(head,trim,[[s*.31,y+.12,2.58,.05],[s*.51,y+.26,2.63,.083],[s*.76,y+.06,2.56,.035]],'horn',12,7,Y);
    a.sweep(head,0x311824,[[s*.04,y-.44,2.96,.014],[s*.68,y-.47,2.68,.056],
      [s*.88,y-.36,1.96,.052],[s*1.16,y-.36,1.08,.006]],'skin',17,7,Y);
    for(let j=0;j<8;j++){
      const f=j/8;
      a.vane(head,trim,[[s*(.48+f*.24),y+.04,1.65+f*.76,.04],
        [s*(.73+f*.09),y+.29-f*.27,1.87+f*.61,.16],
        [s*1.03,y+.32-f*.55,1.59+f*.58,.005]],Y,'scales',8);
    }
    for(let k=0;k<5;k++)a.sweep(head,ivory,[[s*(.83-k*.04),y-.35,1.52+k*.24,.081],
      [s*(.8-k*.04),y-.72-(k===4?.22:0),1.62+k*.24,.004]],'horn',5,7);
  }
  const skull=sea?
    [[0,y,-1.32,.61],[0,y,0,1.37,1.31],[0,y+.12,1,1.37,.88],[0,y+.04,1.92,.83,.57],
      [0,y-.07,2.43,.87,.45],[0,y-.22,2.81,.73,.24],[0,y-.32,3.18,.006]]:
    [[0,y,-.9,.5],[0,y,0,1.48,1.27],[0,y+.03,1,1.3,.97],
      [0,y-.07,1.84,.83,.5],[0,y-.1,2.48,.91,.41],[0,y-.14,2.89,.59,.27],[0,y-.2,3,.014]];
  a.sweep(head,hide,skull,'skin',32,28);
  if(sea){
    for(let n=-2;n<=2;n++)a.vane(head,n?trim:tip,[[n*.13,y+.71,1.41,.056],
      [n*.27,y+1.29,.51,.25],[n*.41,y+2.31-n*n*.15,-.26,.32],[n*.51,y+2.6-n*n*.22,-2.1,.005]],X,'plume',17,.16);
  }
  a.sweep(head,tip,[[0,y-.39,.09,1.1,.77],[0,y-.65,1.63,.88,.35],[0,y-.63,2.63,.65,.22],[0,y-.55,2.95,.012]],'skin');
  eyes(a,head,eye,.97,y+.39,1.44,.265,sea?0x56edff:0xffad17);
  a.sweep(head,trim,[[0,y+1.1,.42,.032],[0,y+1.04,.96,.19],[0,y+.69,1.53,.01]],'mark');
  return {head,eye,link:vec(0,1,1),animate(t,v){
    const w=v.reaction;
    chain.forEach((b,j)=>{
      const wave=Math.sin(t*1.12+j*.85);
      b.position.y=b.rest.y+(sea?.61:.08)*wave+w*Math.max(0,j-5)*.85;
      b.position.x=b.rest.x+(sea?.71:.17)*Math.cos(.72*t+j*.91);
      b.rotation.y=.073*wave;
    });
    whiskers.rotation.x=.16*Math.sin(1.4*t)+.09*w;
    fin.rotation.z=.26*Math.sin(t*1.36);
    limb.forEach((b,j)=>b.rotation.z=(.3+.21*w)*Math.sin(t*1.71+j*.5));
  }};
}

function deer(a,base,phone){
  const fur=0x9e6339, neck=a.bone('neck',[0,3.6,2.2],base);
  const head=a.bone('skull',[0,6,3.1],neck);
  const eye=a.bone('eyelids',[0,6.17,3.72],head);
  const ears=a.bone('ears',[0,6.31,3.02],head);
  const tail=a.bone('brush',[0,3.8,-2.6],base);
  const spine=t=>mixBones(base,neck,(t-.52)*3);
  a.sweep(spine,fur,[[0,3.28,-3,.04],[0,3.37,-2.3,1.04,1.31],[0,3.18,-1.34,1,1.24],
    [0,3.19,.42,1.13,1.43],[0,3.14,1.56,1,1.45],[0,3.64,2.26,.79,1.1],
    [0,4.54,2.55,.65,.84],[0,5.36,2.84,.52,.66],[0,6,3.18,.52,.54]],'skin',56,24,X,(_,u)=>.94-.18*Math.sin(u)+.08*Math.cos(5*u));
  a.sweep(head,fur,[[0,6.13,2.62,.02],[0,6.15,3.15,.66,.78],[0,6.01,3.69,.62,.65],
    [0,5.76,4.22,.42,.4],[0,5.62,4.75,.38,.32],[0,5.6,4.85,.1]],'skin',26,24);
  a.sweep(head,0x302422,[[0,5.66,4.56,.27,.22],[0,5.66,4.8,.39,.25],[0,5.63,4.96,.22,.17],[0,5.6,5,.01]],'skin');
  a.sweep(head,ivory,[[0,5.48,3.55,.35,.13],[0,5.38,4.33,.33,.135],[0,5.36,4.77,.02]],'skin');
  eyes(a,head,eye,.525,6.17,3.72,.192,0x8af9b1);
  a.sweep(head,0x85fbbb,[[0,6.82,3.32,.02],[0,6.54,3.74,.14],[0,6.12,4.08,.01]],'mark');
  a.sweep(tail,ivory,[[0,3.89,-2.51,.21],[0,3.64,-3.04,.33],[0,3.08,-3.42,.04]],'pelt');
  function sprig(b,x,y,z,s){
    for(let j=0;j<6;j++){
      const angle=j*2.4;
      a.vane(b,j%3?0x6abf52:0xffc48c,[[x,y,z,.007],[x+Math.sin(angle)*s*.44,y+s*.28,z+Math.cos(angle)*s*.45,.135*s],
        [x+Math.sin(angle)*s,y+s*(.39+.07*j),z+Math.cos(angle)*s,.005]],Y,'plume',7);
    }
  }
  for(const s of sides){
    a.vane(ears,fur,[[s*.25,6.36,3,.1],[s*.93,6.54,2.98,.32,.12],[s*1.64,6.93,2.66,.005]],Y);
    a.vane(ears,0xe8b68a,[[s*.5,6.4,3.12,.04],[s,6.6,3.14,.19,.04],[s*1.48,6.88,2.83,.01]],Y);
    const branch=[[s*.3,6.61,3.08,.2],[s*.66,7.39,2.84,.21],[s*1.3,7.84,2.23,.19],
      [s*2.12,8.16,1.87,.145],[s*2.71,8.96,1.76,.087],[s*2.78,9.81,2.12,.002]];
    a.sweep(head,0xddae60,branch,'horn',36,12);
    for(let j=0;j<5;j++){
      const [x,y,z]=branch[j];
      const h=j%2?2.3:1.46,dx=s*(j%2?-.43:1);
      a.sweep(head,0xedc778,[[x,y,z,.12],[x+dx*.52,y+h*.3,z+.42,.099],[x+dx*.86,y+h*.77,z+.68,.063],
        [x+dx,y+h,z+.3,.003]],'horn',18,10);
      sprig(head,x+dx*.52,y+h*.3,z+.42,.48);
    }
    for(const rear of [false,true]){
      const x=s*.66,z=rear?-1.95:1.61;
      const leg=a.bone((rear?'haunch':'shoulder')+s,[x,3.15,z],base);
      a.sweep(leg,fur,[[x,4.3,z,.06],[x,3.37,z,.55,rear?.94:.68],[x,2.35,z+.21,.42,rear?.63:.4],
        [x,1.49,z-(rear?.37:.09),.21,.26],[x,1.24,z-(rear?.45:.07),.23],
        [x,.49,z,.148],[x,.31,z+.11,.19]],'skin',22,12);
      for(const k of sides)a.sweep(leg,0x493327,[[x+k*.085,.46,z,.086],[x+k*.115,.24,z+.13,.12,.24],
        [x+k*.13,.04,z+.22,.125,.27],[x+k*.13,.01,z+.22,.02]],'horn',10,10);
    }
    const strands=phone?8:16;
    for(let j=0;j<strands;j++)for(let k=0;k<12;k++){
      const f=j/strands,u=k/12,x=s*(.12+.89*f),z=-2.49+u*4.47;
      const y=3.46+1.05*Math.sqrt(1-f*f)+.16*Math.cos(z*2.5);
      a.vane(base,k%4?0x437837:0x7fa143,[[x,y,z,.08],[x*1.13,y+.06,z-.28,.17,.06],[x*1.17,y-.28,z-.53,.004]],X,'pelt',6,.18);
      if(j%5===0&&k%4===1)sprig(base,x,y+.1,z,.37);
    }
    for(let j=0;j<80;j++){
      const u=j/80,z=2.93-u*.52,y=5.65-u*2.23;
      const x=s*(.068+.46*(.5+.5*Math.sin(j*26)));
      a.vane(neck,j%3?0xdaba86:0xe9d4b1,[[x,y,z+.35,.067],[x*1.08,y-.35,z+.69-x*x,.115],
        [x*1.22,y-.7-.28*Math.sin(6*j),z+.78-x*x,.005]],X,'pelt',7,.21);
    }
    a.sweep(base,0x2c7f4e,[[s*.46,4.38,-2.44,.055],[s*1.1,3.67,-1.4,.05],[s*1.1,3.21,.2,.04],[s*.8,4.32,1.42,.03]],'pelt',22,6,Y);
  }
  return {head,eye,link:vec(0,.55,.54),animate(t,v){
    neck.rotation.x=.54*(1-v.reaction)+.028*Math.sin(t*1.1);
    ears.rotation.z=.16*Math.sin(2.2*t)*(.3+v.wake);
    tail.rotation.y=.3*Math.cos(t*1.7);
  }};
}

function phoenix(a,base){
  const red=0xcf2917,amber=0xff9515;
  const neck=a.bone('neck',[0,3,1],base), head=a.bone('skull',[0,5.4,2.1],neck);
  const eye=a.bone('eyelids',[0,5.56,2.67],head);
  const wings=[],plumes=[];
  a.sweep(t=>mixBones(base,neck,(t-.48)*2.6),red,[[0,3,-3,.02],[0,3,-1.8,.86,1],
    [0,2.92,0,1.24,1.48],[0,3.03,1.18,1.14,1.46],[0,3.64,1.74,.83,.98],
    [0,4.56,1.61,.54,.65],[0,5.31,2.05,.55]],'skin',42,22);
  a.sweep(head,0xef5518,[[0,5.36,1.21,.02],[0,5.56,2,.81,.83],[0,5.41,2.67,.68,.58],[0,5.34,3,.16]],'skin',22,20);
  a.sweep(head,amber,[[0,5.32,2.68,.52,.38],[0,5.3,3.28,.44,.34],[0,5.08,3.77,.22,.22],[0,4.56,3.83,.005]],'horn',15,16);
  a.sweep(head,0x812918,[[0,5.01,2.74,.38,.18],[0,4.97,3.28,.32,.12],[0,4.91,3.65,.019]],'horn');
  eyes(a,head,eye,.566,5.56,2.67,.204,0xffdb44);
  for(let j=-6;j<=6;j++){
    const x=j*.12;
    a.vane(head,j%3?amber:0xf73710,[[0,5.81,2.3,.04],[x,6.53,1.76,.16],
      [2*x,6.9-x*x,.41,.23],[2.46*x,7.44-1.9*x*x,-.74,.005]],X,j===0?'mark':'plume',16,.16);
  }
  for(const s of sides){
    const shoulder=a.bone('humerus'+s,[s*.78,3.59,.52],base);
    const wrist=a.bone('wrist'+s,[s*4.31,4.96,-.67],shoulder);
    wings.push({s,shoulder,wrist});
    a.sweep(t=>mixBones(shoulder,wrist,(t-.39)*2.4),red,[[s*.67,3.52,.35,.63],
      [s*2.57,4.25,-.09,.57],[s*4.31,4.96,-.67,.45],[s*6.61,5.3,-2,.11]],'skin',22,12,Y);
    for(let layer=0;layer<4;layer++){
      const n=19+3*layer;
      for(let j=0;j<n;j++){
        const u=j/n,x=.94+u*5.62,h=3.62+1.79*Math.sin(u*1.61);
        const length=(5.43-layer*1.28)*(1-.19*u);
        const angle=u*1.47;
        const dx=Math.sin(angle)*length,dy=-Math.cos(angle)*length*.76;
        const z=.43-2.26*u+.28*layer;
        const bone=t=>mixBones(shoulder,wrist,(u-.43)*4+t*.27);
        const w=.58-layer*.065;
        const feather=[[s*x,h,z,.14],[s*(x+.31*dx),h+dy*.17,z-.74,w,.13],
          [s*(x+.77*dx),h+dy*.64+u*.36,z-length*.64,w*.83,.08],
          [s*(x+dx),h+dy+u*u,z-length*.85,.007]];
        const color=[0xa91228,0xeb3411,0xf9650f,0xffb825][layer];
        a.vane(bone,j%7===0?amber:color,feather,vec(s*Math.cos(angle),Math.sin(angle),0),'plume',19,.18);
        a.sweep(bone,layer===0?0xffc44d:0xff7522,feather.map(([x,y,z],k)=>[x,y,z+.076,.038-k*.011]),'horn',10,5,Y);
      }
    }
    a.sweep(base,0x992d15,[[s*.61,2.24,.54,.42],[s*.74,1.28,0,.25],[s*.75,.33,.49,.14]],'skin');
    for(let j=-1;j<=1;j++){
      const x=s*.74;
      a.sweep(base,0xd99843,[[x,.41,.38,.16],[x+.21*j,.23,.93,.18],[x+.42*j,.25,1.44,.1],[x+.49*j,.035,1.71,.005]],'horn',12,9);
    }
    for(let k=0;k<81;k++){
      const tier=Math.floor(k/9),u=(k%9+(tier%2)*.44)/9,h=4.41-tier*.245+.38*u;
      const b=t=>mixBones(base,neck,(h-.48*t-3.49)*.8);
      const z=2.51-.81*u*u-.4*(h-3.44)**2;
      a.vane(b,[0xf64c12,0xff7512,0xffb01a,0xea3a0e][(k+tier)%4],
        [[s*u,h,z-.28,.057],[s*u*1.12,h-.19,z+.21,.16],[s*u*1.24,h-.71-.07*Math.cos(k),z+.13,.002]],X,'plume',9,.2);
    }
    const tail=a.bone('train'+s,[0,3,-1.8],base);
    plumes.push(tail);
    for(let k=0;k<22;k++){
      const f=k/21,x=s*(1+f*6.4),z=-11+f*10;
      a.vane(tail,[0xeb3114,0xff7a0c,0xa90b1f,0xffc144][k%4],
        [[0,3,-1.45,.08],[s*(1+f*2),2.23,-4,.42],[x,.68,z,.51],
        [x*1.22,1.1+Math.sin(k)*.68,z+2.5,.37],[x*1.33,1+f*1.82,z+4,.01]],Y,k%6?'plume':'mark',32,.22);
    }
  }
  return {head,eye,link:vec(0,.76,.32),animate(t,v){
    neck.rotation.x=.45*(1-v.reaction);
    for(const {s,shoulder,wrist} of wings){
      shoulder.rotation.y=s*.87*(1-v.reaction);
      shoulder.rotation.z=s*(-.19+v.wake*.54+.044*Math.cos(t*2.03));
      wrist.rotation.z=s*(-.35+.53*v.reaction+.13*Math.sin(2*t-.73));
    }
    plumes.forEach((b,i)=>b.rotation.y=.08*Math.sin(1.42*t+i));
  }};
}

function turtle(a,base){
  const hide=0x756453;
  const neck=a.bone('neck',[0,1.9,2.71],base),head=a.bone('skull',[0,2.32,4.39],neck);
  const eye=a.bone('eyelids',[0,2.69,5.18],head);
  const tail=a.bone('tail',[0,1.56,-3.6],base);
  a.sweep(base,hide,[[0,2,-4.36,.03],[0,2.32,-2.55,3.11,1.68],[0,2.29,.54,3.47,1.72],[0,2,3,2.2,1.34],[0,2,3.89,.03]],'skin',38,32);
  a.sweep(tail,hide,[[0,1.56,-3.21,.6],[.28,.9,-4.65,.41],[1.18,.43,-5.94,.014]],'skin');
  a.sweep(neck,hide,[[0,1.84,2,.99],[0,1.95,3.75,.87],[0,2.36,4.73,.79]],'skin',18,20);
  a.sweep(head,0x938066,[[0,2.36,3.78,.48],[0,2.54,4.5,1.22,1.01],[0,2.48,5.33,1.11,.84],
    [0,2.39,5.96,.79,.58],[0,2.33,6.29,.27,.18],[0,2.31,6.34,.007]],'skin',22,24);
  eyes(a,head,eye,.96,2.69,5.23,.263,0xffae3a);
  for(const s of sides){
    a.sweep(head,0x433524,[[0,2.2,6.29,.036],[s*.71,2.12,5.98,.052],[s*1.03,2.17,5.37,.016]],'skin',13,6,Y);
    for(let j=0;j<7;j++){
      const f=j/7;
      a.sweep(head,j%2?0x957353:0x58493b,[[s*.11,3.52-.53*f,4.57+f*1.07,.014],
        [s*.47,3.39-.46*f,4.54+f*1.08,.044],[s*.91,3.11-.34*f,4.37+f*1.1,.038],
        [s*1.13,2.71-.19*f,4.28+f*.81,.004]],'skin',14,6,Z);
    }
    a.sweep(head,dark,[[s*.24,2.66,6,.057],[s*.25,2.62,6.19,.09],[s*.27,2.55,6.23,.01]],'eye');
    for(const z of [-2.35,2.36]){
      const x=s*2.58;
      const leg=a.bone('leg'+x+z,[x,1.83,z],base);
      a.sweep(leg,hide,[[x*.69,2.3,z,.95],[x,1.76,z,1.08],[x*1.17,1.04,z+.12,.89],[x*1.21,.42,z+.45,.91,1.16],
        [x*1.21,.04,z+.58,.76,1],[x*1.21,.015,z+.61,.015]],'skin',24,19,Z,(t,u)=>.87+.1*Math.sin(t*61+u*2));
      for(let j=-2;j<=2;j++){
        const px=x*1.21+j*.32;
        a.sweep(leg,ivory,[[px,.46,z+.93,.19],[px,.36,z+1.51,.16],[px+j*.11,.09,z+1.89-.075*j*j,.018]],'horn',9,8);
        for(let k=0;k<4;k++){
          const h=.43+k*.3,depth=z+1.38-.13*k-.055*j*j;
          a.vane(leg,k%2?0x8c7855:0x6b5b48,[[px,h+.39,depth-.19,.075],[px,h+.29,depth,.205,.09],
            [px+.04*j,h+.14,depth+.03,.18,.06],[px+.07*j,h,depth,.008]],X,'scales',8);
        }
      }
    }
  }
  function shell(u,r,h=0){
    return vec(4.22*r*Math.cos(u),2.24+3.09*Math.sqrt(Math.max(0,1-r*r))+h,5*r*Math.sin(u)-.34);
  }
  a.sheet('skin',base,0x403227,36,60,(_,t,s)=>[shell(tau*s,t)],true);
  for(let k=0;k<5;k++){
    const n=[1,7,13,19,26][k];
    for(let j=0;j<n;j++){
      const mid=(j+.5+k*.33)*tau/n;
      a.sheet('scales',base,[0x986338,0xb5844d,0x9b6b40,0x74614a][j%4],12,14,(_,v,u)=>{
        const r=(k+.02+.96*v)/5,angle=mid+(u-.5)*tau/n*.985;
        const arch=Math.sin(v*Math.PI)*Math.sin(u*Math.PI);
        return [shell(angle,r,.076+.24*arch),.75+.2*arch+.15*Math.cos(arch*27+u)];
      });
      if(k===2 || k===3&&j%3===0){
        const p=shell(mid,(k+.5)/5,.13),h=k===2?1.13:.65;
        a.sweep(base,j%3?0xe19832:0x72984f,[row(p,.29),row(p.clone().add(vec(0,h*.6,-.12)),.23),row(p.clone().add(vec(.11,h,-.43)),.004)],j%3?'gem':'mark',7,6);
      }
    }
  }
  for(let k=0;k<3;k++)a.sweep(base,0xeab255,Array.from({length:41},(_,j)=>row(shell(tau*j/40,1,k*.13),.105)),'horn',80,8,Y);
  return {head,eye,link:vec(0,1.05,.14),animate(t,v){
    neck.rotation.x=.25-.63*v.reaction;
    neck.position.z=neck.rest.z-.91*(1-v.reaction);
    tail.rotation.y=.17*Math.sin(.83*t);
  }};
}

export function guardian(i,phone=false){
  const a=anatomy(),base=a.bone('thorax',[0,1,0]);
  const pose=i===1?deer(a,base,phone):i===3?phoenix(a,base):i===4?turtle(a,base):dragons(a,i===2,base,phone);
  const body=a.build([.73,.03,.4,.24,.23][i],palette[i]);
  const {root,materials}=body;
  root.name=realms[i][2];
  const scale=[2.34,2.88,2.21,2.34,3.06][i];
  root.scale.setScalar(scale);
  root.position.set(i===3?15:14,i===3?2.2:0,i===1?-21:-17);
  root.rotation.y=-.49;
  const link=vec(),face=vec();
  return {...body,link,face,update(t,dt,v,player){
    const distance=root.position.distanceTo(player);
    for(const mesh of body.details)mesh.visible=distance<(phone?58:98);
    const breath=Math.sin(t*[1.05,1.84,.91,1.71,.72][i]);
    base.scale.y=1+.017*breath;
    base.scale.x=1+.013*breath;
    pose.animate(t,v);
    const angle=Math.atan2(player.x-root.position.x,player.z-root.position.z);
    const look=clamp(angle-root.rotation.y,-.68,.68);
    pose.head.rotation.y=lerp(pose.head.rotation.y,look*v.wake+.054*Math.sin(t*.61),1-Math.exp(-dt*2));
    pose.head.rotation.x=.37-.55*v.wake+breath*.035;
    if(i===4)pose.head.rotation.x+=.31*v.wake;
    pose.eye.scale.y=.025+clamp(v.wake*2.27)*(1-.96*Math.pow(Math.max(0,Math.cos(t*1.11)),124));
    materials.mark.emissiveIntensity=.23+v.wake*1.8+v.output*.53;
    materials.eye.emissive.setHex(palette[i]).multiplyScalar(.16*v.wake);
    pose.head.localToWorld(link.copy(pose.link));
    pose.head.getWorldPosition(face);
  }};
}
