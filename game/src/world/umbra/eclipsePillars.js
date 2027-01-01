import {group,mist,runes,sculpt,tau,vec} from '../celestialArt.js';
import {ease} from '../altar.js';
import {gemstone,reflectionProbe} from '../gemstone.js';

const ink=0x171125;
const {sin,cos}=Math;

// Pavilion, girdle and crown profiles for the six settings. The optical
// path is calculated against these same facets, including the narrow tips.
export const shadowCuts=[
  [8,1.12,2.16,.88,[[-1,.04,0],[-.45,.79,.5],[-.12,1,0],[.06,1,0],[.57,.76,.5],[.86,.41,0],[1,.09,.5]]],
  [7,1.16,2.14,.94,[[-1,.03,0],[-.36,.71,.5],[.07,.98,0],[.21,1,0],[.63,.79,.5],[.89,.43,0],[1,.18,0]]],
  [6,1.07,2.22,.95,[[-1,.09,0],[-.68,.71,.5],[-.38,.96,0],[.28,1,0],[.58,.83,.5],[.81,.48,0],[1,.05,0]]],
  [10,1.17,2.08,.92,[[-1,.07,0],[-.6,.68,.5],[-.15,.98,0],[.03,1,0],[.51,.89,.5],[.84,.6,0],[1,.22,.5]]],
  [8,1.22,2.1,.86,[[-1,.12,0],[-.58,.7,.5],[-.16,1,0],[.02,1,0],[.58,.81,.5],[.9,.43,0],[1,.27,0]]],
  [10,1.24,2.2,.98,[[-1,.04,0],[-.53,.72,.5],[-.14,.98,0],[.02,1,0],[.48,.85,.5],[.8,.52,0],[1,.1,.5]]]
];

// Build each heraldic frame in the plane behind the gem, leaving the front
// open so the caster, the incoming beam and its point of impact stay visible.
function crest(s,d){
  const {i,metal:m,stone:c}=d;
  for(const sign of [-1,1]){
    const p=(x,y,z=-.85)=>[sign*x,y,z];
    if(i===0){ // Twin coiled serpents
      const path=[];
      for(let j=0;j<=40;j++){
        const a=j*tau/28;
        path.push(p(1.37*cos(a),1.3+.14*j,1.37*sin(a)));
      }
      path.push(p(2.3,7.4),p(2.45,9.5),p(1.83,10.6));
      s.curve(m,path,.24,64);
      s.gem(c,...p(1.81,10.54),.51,.67,.43,0,0,sign*.64);
      s.bar(m,p(1.6,10.4,-.52),p(1.43,9.95,-.48),.12,.01);
    }else if(i===1){ // Scalloped bat wings
      const wrist=p(2.7,10.4);
      s.bar(m,p(1,6.2),wrist,.26,.14);
      s.bar(m,wrist,p(3.6,11.68),.21,.01);
      for(let j=0;j<4;j++){
        const tip=p(2.3+.82*j,5.47+j*.92);
        s.bar(c,wrist,tip,.48,.04,4);
        s.bar(m,p(2.7,10.4,-.47),tip,.11,.015);
      }
    }else if(i===2){ // Segmented scorpion stingers
      let prev=p(.68,4);
      for(let j=0;j<10;j++){
        const a=.38*j,pt=p(2.3+sin(a)*1.14,7.89-2.92*cos(a));
        s.bar(j%2?ink:c,prev,pt,.49-j*.025,.39-j*.022);
        s.oval(m,...pt,.4-j*.024,.4-j*.024,.4-j*.024);
        prev=pt;
      }
      s.bar(m,prev,p(1.38,9.68),.26,.01);
    }else if(i===3){ // Silver soul lantern and pointed ears
      if(sign===1)s.ring(m,0,9.4,-.86,2.58,.085,0,0,0,Math.PI);
      s.bar(m,p(1.03,11.5),p(2.57,12.8),.17,.03);
      s.bar(m,p(2.57,12.8),p(2.58,9.4),.03,.22);
      for(let j=0;j<3;j++){
        const x=2.55-.37*j;
        s.bar(m,p(x,9.4+j),p(x,7.2-.48*j),.04);
        s.gem(m,...p(x,6.87-.48*j),.15,.48,.15);
      }
    }else if(i===4){ // Fan of ivory fangs
      for(let j=0;j<4;j++){
        const a=p(1,4.1+j*.28),b=p(1.8+.87*j,6.8-j*.17);
        s.bar(c,a,b,.56,.37);
        s.bar(0xffdaa0,b,p(1.4+j*1.22,10.96-j*.9),.39,.012);
        s.oval(m,...b,.48,.28,.44);
      }
    }else{ // Imperial crown around a black sun
      for(let j=0;j<3;j++){
        const base=p(1.23+j*.76,6.6+j*.33);
        const tip=p(2.26+j*.85,13.3-j*1.18);
        s.bar(ink,base,tip,.58,.025,5);
        s.bar(m,p(1.23+j*.76,6.6+j*.33,-.32),tip,.14,.01);
      }
    }
  }
  if(i===5){
    s.oval(0x050211,0,9.4,-1.14,2.66,2.66,.16);
    s.ring(d.metal,0,9.4,-.88,2.7,.13,0);
    s.gem(d.metal,0,12.14,-.86,.45,1.24,.16);
  }
}

export function eclipsePillar(k,d){
  const scale=d.i===5?1.16:1,base=d.point(0,0,.18);
  const root=group(k.root,...base.toArray());
  root.name='Trụ đá · '+d.palace;
  root.rotation.y=d.yaw;
  root.scale.setScalar(scale);
  const s=sculpt(root,.34),m=d.metal,c=d.stone;
  s.disc(ink,0,-.18,0,8.4,.38,8.32,48);
  for(const r of [3.2,4.8,7.78,8.28])s.ring(m,0,.04,0,r,.047);
  for(let j=0;j<40;j++){
    const a=j*tau/40;
    s.box(j%5?c:m,6.3*sin(a),.03,6.3*cos(a),.12,.06,j%5?1.34:2.8,0,a);
  }
  s.disc(c,0,.38,0,2.83,.76,2.4,8);
  s.disc(ink,0,3.62,0,1.68,5.87,.86,8);
  for(const [y,r,h] of [[.84,2.39,.19],[1.22,1.96,.48],[1.55,1.9,.13],[5.6,1.3,.18],[6.15,1.69,.42],[6.52,1.97,.12]]){
    s.disc(m,0,y,0,r,h,r*.94,8);
  }
  for(let j=0;j<8;j++){
    const a=j*tau/8,pt=(r,h)=>[r*sin(a),h,r*cos(a)];
    s.bar(c,pt(2.14,.77),pt(1,6.3),.43,.13,5);
    s.bar(m,pt(2.4,.86),pt(1.17,5.83),.09,.037);
    s.bar(ink,pt(1.42,6.54),pt(1.16,8.34),.47,.02,5);
    s.bar(m,pt(1.93,6.54),pt(1.16,8.34),.11,.01);
  }
  crest(s,d);
  s.finish();
  k.physics.addCylinder(base.x,base.z,2.52*scale,d.y,d.y+11.6*scale);
  const seat=vec(0,9.4,0);
  const focus=root.localToWorld(seat.clone());
  k.root.worldToLocal(focus);
  const probe=reflectionProbe(focus,k.low?48:96,185);
  const {gem,u}=gemstone(root,d.i,probe,{
    name:'Pha lê · '+d.palace,cut:shadowCuts[d.i],light:d.light,
    tint:[0xac49ed,0xd00636,0x71cd1c,0xb0c1ee,0xf26812,0x802ad9][d.i],
    ior:[1.55,1.77,1.69,1.62,1.59,1.71][d.i]
  });
  gem.position.copy(seat);
  gem.geometry.addEventListener('dispose',probe.dispose);
  const seal=group(root,0,9.4,-.36);
  const corona=runes(seal,2.22,0,d.light,20,true);
  const floor=runes(root,4,.09,d.light,28);
  const sparks=mist(root,2.18,11,d.light,88);
  const portal=group(root,-6.95,.12,2.3);
  const call=runes(portal,2.42,0,d.light,20);
  const smoke=mist(portal,2,5.8,d.light,128);
  const feet=root.localToWorld(portal.position.clone());
  k.root.worldToLocal(feet);
  let firstLight=0;
  return {d,base,scale,gem,focus,feet,
    reflect(game){probe.update(game,gem);},
    update(t,power,summon){
      if(!power||!u.charge.value)firstLight=t;
      u.clock.value=t-firstLight;
      u.charge.value=Math.min(1,power);
      u.shine.value=Math.max(0,power-.81)*.56;
      gem.rotation.y=u.clock.value*.29;
      u.spin.value=d.yaw+gem.rotation.y;
      seal.visible=floor.visible=sparks.visible=power>0;
      portal.visible=summon>0;
      if(portal.visible){
        call.rotation.z=t*1.84;
        call.material.opacity=summon;
        smoke.rotation.y=t*2.41;
        smoke.material.size=.08;
        smoke.material.opacity=summon*(1-ease(.3,1,summon)*.61);
      }
      if(power<=0)return;
      corona.rotation.z=t*.71;
      floor.rotation.z=-t*.41;
      sparks.rotation.y=t*.83;
      sparks.material.size=.072*power;
      corona.material.opacity=floor.material.opacity=sparks.material.opacity=Math.min(1,power);
    }
  };
}
