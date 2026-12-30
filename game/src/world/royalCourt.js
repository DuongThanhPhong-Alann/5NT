import { courts, sovereign } from './sovereigns.js';
import { buildDetailedAnimeCharacter } from './costume.js';
import { buildMerfolk } from './merfolk.js';
import { swimmer } from './oceanLife.js';
import { surfaceGuardian } from './depths/guardians.js';
import { butterfly } from './butterfly.js';
import { group, sculpt, mist, vec, tau } from './celestialArt.js';

const pearl=0xfff5e6,gold=0xffc763;

function seat(a,lit,c,id,x){
  const w=c.size*.44,y=c.height;
  // Fit the seat to the front edge of the existing plinth. Keep its original
  // crest, wings, crystal or nacre fan visible above and behind the occupants.
  a.oval(c.velvet,x,y-.12,.14,w,.14,w*.91);
  a.box(c.stone,x,y-.28,.05,w*1.93,.22,w*1.62);
  a.box(c.trim,x,y-.36,.06,w*2,.086,w*1.66);
  a.oval(c.velvet,x,y+1.12,-.55,w,1.86,.18);
  if(id!=='thuy'){
    const bottom=y-c.size*.45;
    a.box(c.stone,x,bottom*.5,.74,1.63*w,bottom,1.78);
    for(let j=-2;j<=2;j++){
      a.gem(c.trim,x+j*w*.29,bottom*.52,1.644,w*.12,bottom*.4,.06);
      lit.gem(c.gem,x+j*w*.29,bottom*.52,1.695,w*.061,bottom*.27,.03);
    }
    a.box(c.trim,x,bottom,1.04,1.83*w,.09,1.43);
  }
  for(const s of [-1,1]){
    const u=x+s*w*.91;
    a.bar(c.stone,[u,y-.42,.61],[u,y+.49,.61],.13,.089);
    a.bar(c.trim,[u,y+.47,-.56],[u,y+.47,.85],.096);
    lit.gem(c.gem,u,y+.52,.85,.137,.223,.137);
    a.curve(c.trim,[[u,y,-.47],[u,y+1.7,-.47],[x+s*w*.7,y+2.86,-.53],[x,y+3.41,-.49]],.064);
    for(let j=0;j<10;j++){
      const v=j*.29;
      lit.oval(j%2?pearl:c.gem,u-s*.17*v*v*.17,y+v,-.398,.047,.06,.045);
    }
  }
  if(id==='thuy'){
    for(let j=-7;j<=7;j++){
      const t=j*.174;
      a.oval(j%2?0xffb9ba:pearl,x+Math.sin(t)*1.12,y+1.48+Math.cos(t),-.71,.29,1.55,.27,0,0,-t);
      lit.oval(pearl,x+Math.sin(t)*2.37,y+1.48+Math.cos(t)*2.45,-.67,.124,.124,.124);
    }
  }else if(id!=='moc'){
    for(let j=-3;j<=3;j++){
      const h=(3-Math.abs(j))*.32;
      a.gem(c.stone,x+j*.31,y+2.04,-.81,.33,1.32+h,.28,0,0,-j*.084);
      lit.gem(c.gem,x+j*.37,y+3.14+h,-.76,.105,.27,.09);
    }
  }
}

function treeThrone(a,lit){
  for(const s of [-1,1]){
    for(let j=0;j<5;j++){
      const dx=s*(1.2+.23*j);
      const path=[[s*(2.4+j*.75),0,1.7-j*.76],[dx,.72,-.43],[dx*.61,2.6,-1.03],
        [dx*(1+.21*j),4.7,-1.33],[dx*1.17,6+j*.66,-1.98],[dx*.47,8.4,-2]];
      a.curve(j%2?0x855232:0x573528,path,.31-j*.032,26);
      a.curve(0x7ebc3b,path.map(([x,y,z],k)=>[x+Math.sin(k)*.24,y,z+.25]),.052,26);
      for(let k=1;k<6;k++){
        const [x,y,z]=path[k];
        a.oval(j%2?0x9cd347:0x15885e,x,y,z+.26,.22,.69,.14,0,0,s*(.34+k*.24));
        for(let l=0;l<5;l++){
          const r=l*tau/5;
          lit.oval(j%2?0xffcb7b:0xffadcd,x+.143*Math.sin(r),y+.143*Math.cos(r),z+.45,.076,.15,.076,0,0,-r);
        }
        lit.oval(pearl,x,y,z+.51,.085,.085,.085);
      }
    }
  }
  lit.gem(0x6fffb1,0,7.41,-1.45,.43,1.33,.44);
}

function backdrop(root,id,c,update){
  const a=sculpt(root,id==='moc'?.05:.41),lit=sculpt(root,.21);
  for(const x of c.span?[-c.span,c.span]:[0])seat(a,lit,c,id,x);
  if(id==='moc')treeThrone(a,lit);
  if(id==='capital'||id==='hoa'){
    const fire=id==='hoa',y=fire?10.1:6,z=fire?-1.49:-1.98;
    if(fire)lit.oval(0xd61523,0,y,z,3.85,3.85,.37);
    for(const r of [3.81,4.09,4.23])lit.ring(c.gem,0,y,z,r,.052,0);
    for(let j=0;j<48;j++){
      const t=j*tau/48,x=Math.sin(t),v=Math.cos(t),d=4.1+(j%2?1.03:2.09);
      lit.bar(j%2?c.gem:gold,[4*x,y+4*v,z],[x*d,y+v*d,z],.115,.003);
    }
  }
  for(const s of [-1,1]){
    if(id==='kim'||id==='capital'){
      for(let j=0;j<3;j++){
        const x=s*(4.7+2*j),z=-3-1.8*j,h=10+j*3.5;
        a.disc(c.stone,x,h*.44,z,.82,h*.88,.64,10);
        for(const y of [1,2,h*.71,h*.82])a.disc(c.trim,x,y,z,.91,.21,.85,10);
        lit.gem(id==='kim'?0xe0f7ff:0x94e8ff,x,h,z,.87,h*.32,.87);
        for(let k=0;k<5;k++){
          const d=k*.35;
          a.gem(k%2?c.stone:0xe3ebfa,x+s*d,1.83,z+1.22,.44,2.2+d,.59,0,0,-s*d*.31);
          lit.curve(c.gem,[[x+d-.56,0,z+.64],[x-.27,d+2,z+.84],[x+d-.63,4,z+.66]],.031);
        }
      }
    }
    if(id==='hoa'){
      for(let j=0;j<6;j++){
        const x=s*(5.4+1.3*j),z=-1.6-j*1.5,h=8+5*Math.sin(j);
        a.gem(0x251b29,x,1.42,z,1.26,h,1.8,0,0,-s*.2);
        lit.gem(j%2?0xff7722:0xfc3315,x,1.66,z+1,1,h*.56,.85,0,0,-s*.2);
        lit.curve(0xff6017,[[x,17,z-4],[x+.46,11,z-3],[x,3,z-2],[x+s*2,.15,z],[x+s*2,.15,6]],.47);
      }
    }
    if(id==='thuy'){
      for(let j=0;j<9;j++){
        const x=s*(3.3+.82*j),z=-2.4-j*.42,h=4+3*Math.cos(j*2.6);
        const col=[0xf76583,0xea9755,0x9f76d6][j%3];
        a.bar(col,[x,0,z],[x,h,z],.49,.13);
        for(let k=0;k<5;k++){
          const bx=x+(k%2?1:-1)*(.65+.13*k),y=h*(.4+k*.14);
          a.curve(col,[[x,y-1,z],[bx,y,z],[bx,y+1,z+.5]],.127);
          lit.oval(c.gem,bx,y+1,z+.5,.19,.27,.19);
        }
      }
    }
  }
  a.finish();
  const aura=lit.finish();
  aura.material.emissive.setHex(c.gem);
  const motes=mist(root,6,9,c.gem,128);
  motes.material.size=.076;
  update.push(t=>{
    aura.material.emissiveIntensity=.26+.13*Math.sin(t*2);
    motes.rotation.y=t*.153;
    motes.position.y=.7+.57*Math.sin(t);
  });
}

function sentinel(root,id,s,inner,update){
  const c=courts[id],sea=id==='thuy',angel=id==='capital'&&!inner;
  const rig=buildDetailedAnimeCharacter({
    isHero:false,isFemale:angel||sea&&!inner,primaryColor:id==='hoa'?0x512031:sea?0x239790:pearl,
    accentColor:c.velvet,trimColor:c.trim,hairColor:angel?'#ffe9ae':'#39435a',eyeColor:'#3378bc',
    shoulder:'pauldron',headgear:'stone_crown',separateClothes:true
  });
  const body=rig.group;
  root.add(body);
  body.scale.setScalar(inner?1.31:1.54);
  body.name=angel?'Thiên thần hộ vệ':sea?(inner?'Cận vệ người cá':'Thủy thần'):'Cận vệ hoàng gia';
  body.position.set(s*(inner?4.8:7.3),angel?3.13:sea?1.35:0,inner?2.7:5.2);
  body.rotation.y=-s*.36;
  const a=sculpt(rig.rightArm,.53);
  rig.rightArm.rotation.set(-.48,0,.13);
  rig.leftArm.rotation.z=-.16;
  const [x,y,z]=rig.rightArm.userData.grip;
  a.bar(c.stone,[x,y-.88,z],[x,y+1.43,z],.034);
  a.gem(c.trim,x,y+1.47,z,.136,.39,.067);
  a.gem(c.gem,x,y+1.45,z+.047,.068,.204,.05);
  if(sea)for(const sign of [-1,1])a.curve(gold,[[0,y+1.18,z],[sign*.21,y+1.39,z],[sign*.18,y+1.72,z]],.025);
  a.finish();
  let form;
  if(sea){
    form=buildMerfolk('thuy',!inner,inner?0:4,true);
    body.remove(rig.landOutfit,rig.leftLeg,rig.rightLeg);
    body.add(form.group);
    form.group.visible=true;
  }
  const wings=[];
  if(angel)for(const sign of [-1,1]){
    const wing=group(body,sign*.15,1.58,-.15),art=sculpt(wing);
    for(let j=0;j<11;j++){
      const h=j*.118;
      art.oval(j%3?pearl:gold,sign*(.31+h*.44),.38-h*.61,-h*.21,.139,.78,.06,0,0,-sign*(.73+h*.77));
    }
    art.finish();
    wings.push(wing);
  }
  update.push((t,dt)=>{
    const breath=Math.sin(t*1.38+s);
    if(angel||sea)body.position.y=(angel?3.13:1.35)+.23*breath;
    for(const w of wings)w.rotation.y=Math.sign(w.position.x)*(.42+.26*breath);
    form?.swim(dt,false);
    rig.leftArm.rotation.x=.053*breath;
    rig.rightArm.rotation.x=-.48+.031*breath;
    const spear=rig.rightArm.children[0];
    spear.rotation.x=-rig.rightArm.rotation.x;
    spear.position.set(x,y,z).sub(vec(x,y,z).applyQuaternion(spear.quaternion));
  });
}

function attendants(root,id,update){
  for(const s of [-1,1]){
    if(id!=='moc')for(const inner of [false,true])sentinel(root,id,s,inner,update);
    if(id==='moc'||id==='hoa'){
      const spirit=surfaceGuardian(id,courts[id].gem,root,id==='moc'?1.06:1.38);
      spirit.root.position.set(s*(id==='moc'?4.15:8.6),id==='moc'?.06:3.3,.1);
      spirit.root.rotation.y=-s*.57;
      update.push(t=>spirit.animate(t,.49));
    }
    if(id==='moc'){
      for(let j=0;j<3;j++){
        const f=butterfly(root,'moc',.23);
        update.push((t,dt)=>{
          f.group.position.set(s*(2.1+j+.49*Math.sin(t+j)),4.6+Math.cos(t+j*2),1.1+Math.cos(t*.52+j));
          f.beat(dt,true);
        });
      }
    }
  }
  if(id==='thuy')for(let j=0;j<14;j++){
    const ray=j<2;
    const fish=swimmer([ray?'Cá đuối hộ vệ':'Cá rạn san hô',[0xff8851,0x6cecff,0xffce42,0x697bfd][j%4],
      ray?1.64:.36+.1*(j%3),ray?.13:.37],ray?5:j%4);
    root.add(fish.mesh);
    update.push(t=>{
      const u=t*(ray?.29:.42)+j*(ray?Math.PI:.24);
      fish.mesh.position.set(9*Math.sin(u),7.9+1.34*Math.cos(j+t)+j%3,-5.1+3.8*Math.cos(u));
      fish.mesh.rotation.y=u+Math.PI/2;
      fish.tail.rotation.y=.5*Math.sin(t*5+j);
    });
  }
}

export function royalCourt(parent,id,position,items){
  const root=group(parent,...position),c=courts[id],updates=[];
  root.name=c.name;
  backdrop(root,id,c,updates);
  attendants(root,id,updates);
  c.rulers.forEach((r,i)=>{
    const {body,update}=sovereign(root,id,r,i);
    updates.push(update);
    const name=r.title+(r.name?' · '+r.name:'');
    const pos=root.position.clone().add(vec(body.position.x,0,2.88));
    items.push({type:'lore_spot',sovereign:body,id:r.id,label:'Hội kiến '+r.title,speaker:name,role:c.name,
      pos,radius:5.65,lines:r.lines});
  });
  const point=vec();
  const near=visitor=>root.getWorldPosition(point).distanceToSquared(visitor)<22**2;
  function update(t,dt,visitor){
    if(!root.visible)return;
    for(const animate of updates)animate(t,dt,visitor);
  }
  update(0,0,root.getWorldPosition(point).add(vec(0,1,8)));
  return {root,update,near};
}
