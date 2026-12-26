import * as T from 'three';
import {group,mesh,vec,runes,glow,sculpt} from '../celestialArt.js';
import {palette} from '../altar.js';
import {realms} from './energy.js';
import {circuit} from './flow.js';

// Add a second entrance beside the legacy shrine, leaving its bond and
// waypoint intact. In the ocean the threshold follows the swimming depth.
export function connectRealm(k,altar){
  const bond=k.interactables.find(item=>item.type==='bond');
  const i=bond.index, [id,title]=realms[i], accent=palette[i];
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
  const grid=group(k.root), veins=circuit(grid,accent), sites=[], nodes=sculpt(grid,.52);
  const ward=glow(accent,.055);
  const light=new T.Color(accent);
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
  const leaves=[],tint=light.clone().lerp(new T.Color(0xfff4d9),.48);
  let output=altar.hearts.levels[i]/100,phase=0;
  // Build a tree over real POIs. Long links dive below the surface, returning
  // periodically through mineral seams, roads and seafloor waystations.
  const seed={x:p.x,y:p.y,z:p.z,length:0};
  sites.push(seed);
  function connect(point,large=false){
    const {x,y,z}=point;
    if(!Number.isFinite(x+y+z))return;
    let best=Infinity,from;
    for(const site of sites){
      const d=Math.hypot(site.x-x,site.z-z,site.y-y);
      if(d<best){best=d;from=site;}
    }
    if(best<11)return;
    const n=Math.max(4,Math.ceil(best/18)),path=[];
    for(let j=0;j<=n;j++){
      const f=j/n,px=T.MathUtils.lerp(from.x,x,f),pz=T.MathUtils.lerp(from.z,z,f);
      const h=k.getHeight(px,pz);
      const at=T.MathUtils.lerp(from.y,y,f);
      const height=i===4&&at< -80?at:h;
      const d=Math.min(j,n-j);
      const depth=d<2?.22:.13+Math.min(0,Math.sin(f*best*.027))*2.4;
      path.push([px,T.MathUtils.lerp(at,height,Math.min(1,d*.5))+depth,pz]);
    }
    const length=veins.line(path,large?.41:.23,from.length,n*2);
    const source=vec(x,y,z);
    sites.push({x,y,z,length});
    const span=large?6:2.8;
    for(const s of [-1,1]){
      nodes.gem(accent,x+s*span,y+1.43,z,.44,1.69,.44);
      nodes.disc(0xbb9561,x+s*span,y+.25,z,.62,.58,.45,8);
    }
    nodes.ring(accent,x,y+.16,z,span,.092);
    if(large){
      const dome=mesh(grid,new T.SphereGeometry(27,30,12,0,Math.PI*2,0,Math.PI/2),ward);
      dome.position.copy(source);
      dome.scale.y=.68;
      leaves.push(dome);
    }
  }
  const gate=k.interactables.find(it=>it.type==='return_capital');
  connect(gate.pos,true);
  connect(k.heroHouseOffset,true);
  for(const item of k.interactables)if(item.type==='crystalGate')connect(item.pos,true);
  for(const point of k.waypoints){
    if(point.fly||point===waypoint)continue;
    connect(point,/Cung điện|Quảng trường|Làng|Thành |Đại Cổ Thụ|Tháp|Chợ/i.test(point.label));
  }
  const districts=new Set();
  for(const h of k.homes){
    if(districts.has(h.district))continue;
    districts.add(h.district);
    connect(h,true);
  }
  const nodeMesh=nodes.finish();
  nodeMesh.castShadow=false;
  const flow=veins.finish(145);
  return {i,entry,waypoint,sites,update(dt,player){
    const target=altar.hearts.levels[i]/100;
    output+=(target-output)*(1-Math.exp(-dt*.89));
    phase+=dt*(.17+.83*output);
    const flicker=output<.3?.63+.31*Math.sin(phase*13):1;
    const strength=(.15+.85*output)*flicker;
    glyphs.rotation.z+=dt*(.09+strength*.31);
    glyphs.material.opacity=.28+.72*strength;
    veil.material.opacity=.06+.21*strength;
    flow(dt,output,Math.max(0,target-output));
    nodeMesh.material.emissive.copy(tint).multiplyScalar(.56*strength*(1+.22*Math.sin(phase*3)));
    ward.opacity=.088*strength;
    for(const m of leaves)m.visible=m.position.distanceToSquared(player)<450**2;
    if(portal)portal.copy(portalColor).multiplyScalar(.22+.78*strength);
    for(const [m,base] of lamps)m.emissiveIntensity=base*strength;
    return strength;
  }};
}
