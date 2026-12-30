import * as T from 'three';
import {group,mesh,runes,glow,sculpt} from '../celestialArt.js';
import {palette} from '../altar.js';
import {realms} from './energy.js';
import {FLIGHT_LIMIT} from '../realmLayout.js';
import {lotusGeometry} from '../lotus.js';

// One continuous skin around the playable disc, anchored in realm coordinates.
// Keep the edge outside the flight cylinder and extend it below the seabed.
function realmShield(root,boundary,accent,power){
  const radius=boundary+24, rise=Math.max(650,radius*.32);
  const geometry=lotusGeometry(radius,FLIGHT_LIMIT,rise,-450);
  const shield=mesh(root,geometry,new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    uniforms:{
      tint:{value:new T.Color(accent).lerp(new T.Color(0xfff4dc),.48)},
      strength:{value:power}
    },
    vertexShader:`
      attribute float layer;
      varying vec3 petal;
      void main(){
        petal=vec3(uv,layer);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        // The land realms extend past the camera far plane. Keep the actual
        // sight line and clamp only distant depth, behind visible scenery.
        gl_Position.z=min(gl_Position.z,gl_Position.w*.999999);
      }`,
    fragmentShader:`
      uniform vec3 tint;
      uniform float strength;
      varying vec3 petal;
      void main(){
        float x=abs(fract(petal.x)*2.-1.);
        float edge=1.-smoothstep(.003,.008+fwidth(x),1.-x);
        float center=exp(-85.*x);
        float veins=pow(.5+.5*cos(22.*x-2.7*sin(petal.y*3.14)),18.);
        float lip=exp(-11.*(1.-x));
        float opacity=.029+.24*edge+.092*center+.062*lip+.026*veins;
        if(petal.z<.5)opacity*=.53;
        vec3 col=mix(tint,vec3(1.,.81,.46),.8*edge+.2*lip);
        gl_FragColor=vec4(col,opacity*strength);
        #include <colorspace_fragment>
      }`
  }));
  shield.name='realm-shield';
  return shield;
}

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
  const shield=realmShield(k.root,k.boundaryRadius,accent,output);
  return {i,entry,waypoint,shield,update(dt){
    const target=altar.hearts.levels[i]/100;
    output+=(target-output)*(1-Math.exp(-dt*.89));
    phase+=dt*(.17+.83*output);
    const flicker=output<.3?.63+.31*Math.sin(phase*13):1;
    const strength=(.15+.85*output)*flicker;
    glyphs.rotation.z+=dt*(.09+strength*.31);
    glyphs.material.opacity=.28+.72*strength;
    veil.material.opacity=.06+.21*strength;
    shield.material.uniforms.strength.value=strength;
    if(portal)portal.copy(portalColor).multiplyScalar(.22+.78*strength);
    for(const [m,base] of lamps)m.emissiveIntensity=base*strength;
    return strength;
  }};
}
