import * as T from 'three';
import {group,mesh,runes,glow,sculpt} from '../celestialArt.js';
import {palette} from '../altar.js';
import {realms} from './energy.js';
import {territoryWard} from './ward.js';

// Add a second entrance beside the legacy shrine, leaving its bond and
// waypoint intact. In the ocean the threshold follows the swimming depth.
export function connectRealm(k,altar){
  const bond=k.interactables.find(item=>item.type==='bond');
  const i=bond.index, [,title]=realms[i], accent=palette[i];
  const p=bond.pos.clone();
  p.x-=i===3?6:9;
  p.z-=2;
  if(i===2)p.y=k.getHeight(p.x,p.z)+3.15;
  const door=group(k.root,p.x,p.y,p.z);
  door.name='Địa Tâm · '+title;
  k.zones.push({group:door,x:p.x,z:p.z,radius:12,maxDistance:380});
  const glyphs=runes(door,3.62,3.7,accent,24,true);
  const veil=mesh(door,new T.CircleGeometry(3.48,48),glow(accent,.19),0,3.7,0);
  const a=sculpt(door,.61);
  a.ring(0xe5c18d,0,3.7,0,4.05,.14,0);
  for(const s of [-1,1])a.gem(accent,s*4.08,3,0,.51,3.07,.51);
  a.disc(0x514e56,0,-.17,0,4.2,.32);
  a.finish();
  const entry={type:'depths',index:i,label:'Xuống '+title,pos:p,radius:5.4};
  // The volcanic platform ends thirteen metres from the shrine. Its central
  // bridge is narrower than the portal offset, so land on the platform.
  const z=p.z+(i===3?1.4:2.8);
  const waypoint={label:door.name,x:p.x,y:i===2?k.getHeight(p.x,z)+3.15:p.y,z,yaw:0};
  k.waypoints.push(waypoint);
  k.interactables.push(entry);
  k.poiMarkers.push({label:door.name,x:p.x,z:p.z,color:'#'+accent.toString(16)});
  const portal=k.animatedObjects.find(o=>o.type==='portal')?.mat.uniforms.uColor.value;
  const portalColor=portal?.clone();
  const lamps=new Map();
  const excluded=new Set(k.animatedObjects.filter(o=>o.type==='lava').map(o=>o.mat));
  // Only local architecture, crops and natural features respond. Characters,
  // shared water and materials animated by the environment keep their owners.
  const actors=new Set(k.villagers.map(person=>person.rig.group));
  function collect(obj){
    if(actors.has(obj))return;
    for(const m of [].concat(obj.material||[])){
      if(m.isMeshStandardMaterial && m.emissive.getHex() && !excluded.has(m)&& !m.userData.shared)
        lamps.set(m,m.emissiveIntensity);
    }
    for(const child of obj.children)collect(child);
  }
  collect(k.root);
  let output=altar.hearts.levels[i]/100,phase=0;
  const ward=k.ward=territoryWard(k,i,p.clone().add(new T.Vector3(0,3.7,0)));
  ward.update(0,altar.hearts.active(i)?output:0);
  return {i,entry,waypoint,shield:ward.shield,update(dt){
    const target=altar.hearts.levels[i]/100;
    output+=(target-output)*(1-Math.exp(-dt*.89));
    phase+=dt*(.17+.83*output);
    const flicker=output<.3?.63+.31*Math.sin(phase*13):1;
    const strength=(.15+.85*output)*flicker;
    glyphs.rotation.z+=dt*(.09+strength*.31);
    glyphs.material.opacity=.28+.72*strength;
    veil.material.opacity=.06+.21*strength;
    ward.update(dt,altar.hearts.active(i)?strength:0);
    if(portal)portal.copy(portalColor).multiplyScalar(.22+.78*strength);
    for(const [m,base] of lamps)m.emissiveIntensity=base*strength;
    return strength;
  }};
}
