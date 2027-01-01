import * as T from 'three';
import {sculpt,tau,vec} from '../celestialArt.js';

const styles=[
  [0x374964,0xffd166,0xeaf9ff], // silver blades
  [0x204238,0x97703f,0x9ad964], // climbing branches
  [0x193d65,0x8bdadf,0xe4fbff], // breaking surf
  [0x301d30,0xc34b29,0xffaf37], // split volcanic rock
  [0x903e29,0xe3ae66,0xffdb94], // sandstone terraces
  [0x171024,0x51306d,0xb18acc]  // hooked horns
];
const polar=(a,r,y)=>[Math.sin(a)*r,y,Math.cos(a)*r];

function carve(i,tint){
  const [stone,trim,edge]=styles[i], template=new T.Group();
  const a=sculpt(template,i===0?.64:.22),light=sculpt(template);
  a.disc(stone,0,-88,0,8,178,6,8);
  for(const [h,r] of [[1,6.4],[2,5.9],[3,5],[21,3.7],[23,4.1],[24,4.7]]){
    a.disc(h===2||h===23?stone:trim,0,h,0,r,1,r-.34,8);
    light.ring(tint,0,h+.5,0,r-.3,.13);
  }
  a.disc(stone,0,12,0,4.6,19,2.9,8);
  a.disc(stone,0,22,0,3.3,2.2,3.85,8);
  for(let j=0;j<8;j++){
    const b=j*tau/8;
    a.bar(trim,polar(b,4.55,3),polar(b,2.92,21),.37,.17);
    light.bar(tint,polar(b+.39,4.19,3),polar(b+.39,2.76,21),.16,.09);
    if(j%2===0){
      a.bar(stone,polar(b,5.6,2),polar(b,3.55,14),1.09,.23);
      light.bar(tint,polar(b,6.23,2),polar(b,3.75,14),.21,.09);
    }
  }
  a.disc(stone,0,27,0,3.44,6,1.3,8);
  light.disc(tint,0,30,0,1.17,10,.08,8);
  for(let j=0;j<4;j++){
    const b=j*tau/4, p=(r,y,turn=0)=>polar(b+turn,r,y);
    if(i===0){
      a.bar(edge,p(2,24),p(4.2,38),1.54,.05,4);
      a.bar(trim,p(4,24),p(6.1,33),.98,.04,4);
      light.bar(tint,p(3.8,24),p(4.2,38),.34,.05);
      a.ring(trim,0,32,0,6,.22,0,b+.41,.24,Math.PI*.85);
    }else if(i===1){
      const limb=[p(3,13,-.74),p(4,22),p(6,27,.52),p(5,32,.96),p(1,36,1.47)];
      a.curve(trim,limb,.65);
      light.curve(tint,limb.map(([x,y,z])=>[x*1.11,y,z*1.11]),.24);
      for(let k=0;k<3;k++){
        const angle=b+.29*k;
        a.oval(edge,...p(7-k,26+k*3,.29*k),1,3.5,1.62,.93-.21*k,angle);
        light.bar(tint,p(4-k,24+k*3,.29*k),p(10-k,28+k*3,.29*k),.26,.07);
      }
    }else if(i===2){
      const swell=[p(2.9,23),p(6,27,.34),p(7,33,.78),p(4,35,1.16),p(2,32,1.38)];
      a.curve(trim,swell,.81,24);
      light.curve(tint,swell.map(([x,y,z])=>[x*1.13,y+.18,z*1.13]),.34,24);
      a.oval(edge,...p(5,37,1.35),.5,1.56,.5);
    }else if(i===3){
      for(let k=0;k<2;k++){
        const flame=[p(2+k,22,k*.64),p(4+k,27,k*.64+.36),p(3+k,31-k,k*.64-.13),p(5+k,39-5*k,k*.64+.41)];
        for(let n=0;n<3;n++){
          a.bar(k?trim:stone,flame[n],flame[n+1],1.56-n*.46,n===2?.045:1.1-n*.46,5);
          light.bar(k?tint:edge,flame[n].map((v,m)=>m===1?v:v*1.19),flame[n+1].map((v,m)=>m===1?v:v*1.19),.52-n*.14,.12);
        }
      }
    }else if(i===4){
      for(let k=0;k<3;k++){
        const w=5.6-k*1.45,y=25+3*k;
        a.box(stone,...p(w*.65,y),w,3.4,w,0,b);
        a.box(trim,...p(w*.65,y+1),w+.42,.46,w+.42,0,b);
        light.box(tint,...p(w*.65,y+1.34),w+.34,.21,w+.34,0,b);
      }
      a.bar(edge,p(5.4,23),p(7.2,31),.91,.16,4);
    }else{
      const horn=[p(2,22),p(6,26,.12),p(7,33,.37),p(4,39,.58),p(1,40,.91)];
      for(let n=0;n<4;n++)a.bar(n===3?edge:stone,horn[n],horn[n+1],2-n*.45,1.55-n*.51,6);
      light.curve(tint,horn.map(([x,y,z])=>[x*.8,y,z*.8]),.36);
      a.bar(trim,p(4,21),p(8,17,.47),.92,.03,4);
    }
  }
  return [a.finish(),light.finish()];
}

// Two instanced draws per territory. All crowns share one pulse, including
// pillars in distant zones beyond the normal scenery streaming radius.
export function pylons(k,i,tint){
  const scale=Math.max(1.7,k.boundaryRadius/1280),inner=[],outer=[];
  for(const ring of [inner,outer]){
    const count=ring===inner?6:12;
    for(let j=0;j<count;j++){
      const axis=(j+.5)*tau/count+.06;
      const r=k.boundaryRadius*(ring===inner?.354:.927);
      // Slide along the ring to keep the approach to a house, road or
      // transit platform clear. Keep the same positions on every visit.
      const angle=[0,1,-1,2,-2,3,-3,4,-4].map(n=>axis+n*.048).find(a=>{
        const [x,,z]=polar(a,r,0);
        return !k.occupied?.(x,z,scale*7)&&
          !k.waypoints?.some(p=>Math.hypot(x-p.x,z-p.z)<scale*7+10);
      })??axis;
      const pos=vec(...polar(angle,r,0));
      const foot=scale*4;
      pos.y=Math.max(4-24*scale,k.getHeight(pos.x,pos.z),
        ...[0,1,2,3].map(n=>k.getHeight(pos.x+Math.sin(n*tau/4)*foot,pos.z+Math.cos(n*tau/4)*foot)));
      const crown=pos.clone().add(vec(0,32*scale,0));
      ring.push({pos,crown,angle});
      k.colliders.push({x:pos.x,z:pos.z,r:5*scale,top:crown.y+8*scale});
    }
  }
  const all=inner.concat(outer),m=new T.Matrix4();
  const [monolith,filigree]=carve(i,tint).map(({geometry,material})=>{
    const batch=new T.InstancedMesh(geometry,material,all.length);
    all.forEach(({pos,angle},j)=>{
      m.makeRotationY(angle).scale(vec(scale,scale,scale)).setPosition(pos);
      batch.setMatrixAt(j,m);
    });
    k.root.add(batch);
    return batch;
  });
  monolith.name='ward-pillars';
  filigree.name='ward-inscriptions';
  filigree.material.emissive.setHex(tint);
  filigree.material.fog=false;
  filigree.visible=false;
  return {inner,outer,scale,update(energy){
    filigree.visible=energy>0;
    filigree.material.emissiveIntensity=energy*3.1;
  }};
}
