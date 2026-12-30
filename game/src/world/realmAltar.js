import * as T from 'three';
import { group, sculpt, runes, gold, lapis, mesh, tau, vec } from './celestialArt.js';
import { crystalCluster } from './ritualStones.js';
import { ritualParty } from './ritualParty.js';
import { stream } from './aether.js';
import { gemstone, sanctuaryLight } from './gemstone.js';
import { lotusGeometry } from './lotus.js';
import { ease, ritualNames, ritualColors, ritualTime, vertices, waveAge, stoneAge, progress } from './altar.js';

// A smaller terrace on the approach to each sanctuary. Maintain the original
// spirit, covenant, entry to the underground temple and their paths.
export function realmAltar(parent,physics,items,zones,waypoints,heights,game){
  const bond=items.find(it=>it.type==='bond');
  const i=bond.index,origin=bond.pos.clone();
  // Leave space for the outer coral buttresses on the ocean approach.
  origin.z+=i===2?56:31;
  if(i!==4){
    for(let j=-16;j<=16;j+=4)for(let k=-16;k<=16;k+=4){
      if(Math.hypot(j,k)<=17)origin.y=Math.max(origin.y,heights(origin.x+j,origin.z+k)+.24);
    }
  }
  // Clear the old water, bridge and paving without exceeding the walking step.
  origin.y+=.52;
  const {x,y,z}=origin,radius=15.26,scale=.64,floor=.16,stoneRadius=7.4;
  const root=group(parent,x,y,z);
  root.name='Tế đàn '+ritualNames[i];
  zones.push({group:root,x,z,radius:23,maxDistance:112});
  const item={type:'sanctum',index:i,label:'Bắn Tia Phép Thuật · '+ritualNames[i],pos:origin.clone(),radius:19};
  if(i===2)item.pos.y=Math.max(y,heights(x,z+14)+3.15);
  items.push(item);
  const stop={label:root.name,x,y:item.pos.y,z:z+15,yaw:0};
  waypoints.push(stop);
  for(let j=-17;j<17;j++){
    const h=Math.sqrt(17**2-(j+.5)**2);
    physics.addFloor(x+j,x+j+1,z-h,z+h,y,1);
  }
  physics.addCylinder(x,z,2.5,y-1,y+9);
  // Rotate the local element to the front, leaving the entrance between two
  // outcrops. All transforms stay in the terrace's own coordinate space.
  const yaw=.29-Math.atan2(vertices[i].x,vertices[i].z);
  const stage=group(root);
  stage.rotation.y=yaw;
  const a=sculpt(root,.32);
  a.disc(lapis,0,-.51,0,17.5,1.02,17,80);
  a.disc(gold,0,-.46,0,17.59,.16,17.5,80);
  for(const r of [3,5.12,7,12.4,15.3,16.9])a.ring(gold,0,0,0,r,.057);
  a.disc(gold,0,.21,0,2.43,.42,1.96,10);
  a.disc(lapis,0,.56,0,1.92,.32,1.66,10);
  const approach=y-bond.pos.y;
  if(i!==2){
    a.box(lapis,0,-.16-approach/2,-24,5,.28,14.6+approach*.12,-Math.atan2(approach,14));
    physics.addDeck([x,bond.pos.y,z-31],[x,y,z-17],5);
  }
  const posts=vertices.map((v,j)=>{
    const radial=Math.atan2(v.x,v.z)+yaw;
    const sx=stoneRadius*Math.sin(radial),sz=stoneRadius*Math.cos(radial);
    a.disc(gold,sx,.17,sz,1.64,.34,1.44,10);
    a.disc(lapis,sx,.54,sz,1.46,.42,1.18,10);
    a.ring(ritualColors[j],sx,.76,sz,1.15,.058);
    a.bar(gold,[0,.03,0],[sx,.03,sz],.061);
    physics.addCylinder(x+sx,z+sz,1.55,y,y+5);
    const az=Math.atan2(v.x,v.z)+Math.PI/5;
    const dx=14*Math.sin(az),dz=14*Math.cos(az);
    const px=14*Math.sin(az+yaw),pz=14*Math.cos(az+yaw);
    a.bar(gold,[0,.03,0],[px,.03,pz],.056);
    physics.addCylinder(x+px,z+pz,1.26,y,y+5);
    return crystalCluster(stage,j,dx,.06,dz,az+Math.PI,.65);
  });
  a.finish();
  const letters=runes(root,4,.08,ritualColors[i],24);
  const veil=mesh(root,lotusGeometry(19.5,0,15),new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    uniforms:{tint:{value:new T.Color(ritualColors[i])},power:{value:0}},
    vertexShader:`attribute float layer;
      varying vec3 petal;
      void main(){
        petal=vec3(uv,layer);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`uniform vec3 tint;uniform float power;varying vec3 petal;
      void main(){
        float x=abs(fract(petal.x)*2.-1.);
        float vein=pow(.5+.5*cos(x*26.+sin(petal.y*6.)*3.),8.);
        float rim=smoothstep(.96,1.,x);
        gl_FragColor=vec4(mix(tint,vec3(1.,.89,.52),rim),(.048+.14*vein+.52*rim)*power);
        #include <colorspace_fragment>
      }`
  }));
  veil.visible=false;
  // Load the stones with the terrace. Heroes are summoned one scene
  // at a time by the active ritual, independently from this world streaming.
  let pose,stones,light,conduits;
  function update(t,dt,d){
    if(!root.visible)return;
    if(!pose){
      if(game.playerPos.distanceToSquared(origin)>110**2)return;
      light=sanctuaryLight(game,origin.clone().add(vec(0,5,0)));
      stones=Array.from({length:6},(_,j)=>{
        const stone=gemstone(stage,j,light);
        const {gem}=stone;
        gem.scale.setScalar(j===5?.314:.383);
        if(j<5){
          const v=vertices[j];
          gem.position.set(v.x*stoneRadius/53,3.6,v.z*stoneRadius/53);
          stone.u.contact.value.set(v.x,0,v.z).normalize();
        }else gem.geometry.addEventListener('dispose',light.dispose);
        return stone;
      });
      pose=ritualParty(stage,radius,floor,scale);
      conduits=ritualColors.map((color,j)=>stream(stage,j,color,.29,true));
    }
    light.update(root);
    const r=d.altar.ritual,age=r?.site===item?r.age:-1;
    const {burst,dome,collect,end}=ritualTime;
    const closing=1-ease(end-2,end-.26,age);
    const charge=ease(collect,burst,age)*closing;
    const center=stones[5].gem.position;
    stones.forEach(({u,gem},j)=>{
      const big=j===5,impact=big?-1:stoneAge(age,j);
      const level=big?charge:ease(0,.31,impact)*closing;
      gem.position.y=(big?5.14:3.6)+.15*Math.sin(t+j)+.32*level;
      gem.rotation.y+=dt*(.18+.035*j+level*.7);
      u.spin.value=gem.rotation.y;
      u.clock.value+=dt*(1+level*3);
      u.charge.value=(big?d.altar.core:d.altar.levels[j])/100;
      u.shine.value=level;
      u.shock.value=progress(0,.84,impact);
      if(big){
        u.absorb.value=charge;
        u.flare.value=charge*(1-ease(burst,dome,age));
      }
    });
    pose(t,age,dt,stones);
    conduits.forEach((beam,j)=>{
      beam.update(stones[j].gem.position,center,.87,age,dt);
      posts[j](age<0?0:ease(0,.35,waveAge(r,j))*closing);
    });
    letters.rotation.z+=dt*(.23+charge*.89);
    letters.material.opacity=.4+.6*charge;
    const power=ease(burst+.67,dome+.44,age);
    veil.visible=power*closing>0;
    veil.material.uniforms.power.value=power*closing;
    veil.scale.y=.1+.9*power;
  }
  return {root,item,stop,origin,radius,scale,floor,yaw,update};
}
