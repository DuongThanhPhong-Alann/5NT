import * as THREE from 'three';
import { compactDevice } from '../graphics/sceneTools.js';

const TAU = Math.PI * 2;
const clamp = THREE.MathUtils.clamp;
const up = new THREE.Vector3(0,1,0);

function luminous(color, opacity = 1) {
  return new THREE.MeshBasicMaterial({
    color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, toneMapped: false
  });
}

// A travelling front with a soft rim. Use real geometry so it also reads edge-on.
function wave(color) {
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(1,0.024,6,64), luminous(color));
  mesh.rotation.x = Math.PI/2;
  return mesh;
}

// Bursts are shared by impact, spellcasting and transformation. One instanced draw per burst.
export function burst(root, color, size, kind, count = compactDevice ? 20 : 42) {
  const bubble = kind === 'water';
  const chips = kind === 'rock';
  const material = chips
    ? new THREE.MeshStandardMaterial({color:0x533238,roughness:0.85})
    : luminous(color);
  const mesh = new THREE.InstancedMesh(bubble ? new THREE.SphereGeometry(1,8,6) :
    chips ? new THREE.DodecahedronGeometry(1) : new THREE.OctahedronGeometry(1), material, count);
  mesh.frustumCulled = false;
  root.add(mesh);
  const part = new THREE.Object3D();
  const velocity = new THREE.Vector3();
  const tint = new THREE.Color();
  for (let i=0;i<count;i++) mesh.setColorAt(i,tint.setHex(i%4===0 ? 0xffbb70 : 0xffffff));
  return p => {
    mesh.visible = p>0 && p<1;
    if (!mesh.visible) return;
    if (!chips) material.opacity = (bubble ? 0.48 : 0.96)*(1-p*p);
    for (let i=0;i<count;i++) {
      const u = Math.max(0, (p-(i%5)*0.034)*1.14);
      const a = i*2.39996, speed = size*(0.35+0.65*(i%7)/6);
      const run = speed*u*(bubble ? 0.46 : 1.24-0.5*u);
      const h = size*(0.26+(i*13%17)*0.071);
      const fall = bubble ? 0 : chips ? 1.3*size : 0.55*size;
      part.position.set(Math.cos(a)*run,u*(h-fall*u),Math.sin(a)*run);
      if (bubble) part.position.x += Math.sin(a+u*6)*0.09;
      velocity.set(Math.cos(a)*speed,h-2*fall*u,Math.sin(a)*speed).normalize();
      part.quaternion.setFromUnitVectors(up,velocity);
      const s = size*(chips ? 0.066 : bubble ? 0.026 : 0.012)*(1-u)*(0.65+i%4*0.16);
      part.scale.set(s, bubble||chips ? s : s*6, s);
      part.updateMatrix();
      mesh.setMatrixAt(i,part.matrix);
    }
    mesh.instanceMatrix.needsUpdate=true;
  };
}

export function changeForm(world, entering) {
  const root = new THREE.Group();
  world.scene.add(root);
  const foam = burst(root,0x88faff,2,'water');
  const rim = wave(0xb5fbff);
  root.add(rim);
  world.vfxEffects.push({mesh:root, age:0, maxAge:0.94, update(dt,age,life){
    const p=age/life;
    root.position.copy(world.playerPos);
    root.position.y+=0.24;
    rim.position.y = (entering ? p : 1-p)*1.9;
    rim.scale.setScalar(0.3+Math.sin(p*Math.PI)*0.46);
    rim.material.opacity = 1-p*p;
    foam(p);
  }});
}

// Sample the actual tip of a moving joint in its parent effect's coordinates.
// The strip narrows with age and survives changes of direction without billboarding.
export function trail(parent, color, width, samples=15) {
  const geo = new THREE.BufferGeometry(), indices=[], colors=[];
  const points = new THREE.BufferAttribute(new Float32Array(samples*6),3).setUsage(THREE.DynamicDrawUsage);
  const tint = new THREE.Color(color), hot = new THREE.Color(0xfffbe3);
  for (let i=0;i<samples;i++) {
    const u=i/(samples-1), a=i*2;
    const shade=tint.clone().lerp(hot,0.38*(1-u)).multiplyScalar((1-u)**1.8);
    colors.push(...shade.toArray(),...shade.toArray());
    if(i) indices.push(a-2,a-1,a,a-1,a+1,a);
  }
  geo.setIndex(indices);
  geo.setAttribute('position',points);
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  const mat=luminous(0xffffff,0.82);
  mat.vertexColors=true;
  const strip=new THREE.Mesh(geo,mat);
  strip.frustumCulled=false;
  parent.add(strip);
  const path=Array.from({length:samples},()=>new THREE.Vector3());
  let initialized=false;
  return (tip, dt, gain=1) => {
    if(!initialized) {
      for(const p of path) p.copy(tip);
      initialized=true;
    }
    for(let i=samples-1;i>=1;i--) path[i].lerp(path[i-1],Math.min(1,dt*47));
    path[0].copy(tip);
    for(let i=0;i<samples;i++) {
      const p=path[i], r=width*(1-i/samples)*gain;
      points.setXYZ(i*2,p.x-r*0.48,p.y-r,p.z);
      points.setXYZ(i*2+1,p.x+r*0.48,p.y+r,p.z);
    }
    points.needsUpdate=true;
  };
}

// The ray grows from the casting hand, then retracts into the receiver.
// Target response and progression share the same clock, even when the frame rate drops.
export function ritualEffect(from, to, color, kind, receive, useSkillBeam = false) {
  const root = new THREE.Group(), beam = new THREE.Group(), hit = new THREE.Group();
  root.add(beam,hit);
  beam.position.copy(from);
  beam.lookAt(to);
  hit.position.copy(to);
  const length = Math.max(0.01,from.distanceTo(to));
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.036,0.016,length,10),luminous(0xfff8d4));
  core.rotation.x = Math.PI/2;
  core.position.z = length/2;
  beam.add(core);
  const halo = new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.066,length,12,1,true),luminous(color,0.25));
  halo.rotation.x = Math.PI/2;
  halo.position.z = length/2;
  beam.add(halo);
  for (const side of [-1,1]) {
    const points = [];
    for (let i=0;i<=40;i++) {
      const u=i/40, r=side*0.18*Math.sin(u*Math.PI);
      points.push(new THREE.Vector3(Math.cos(u*TAU*2)*r,Math.sin(u*TAU*2)*r,length*u));
    }
    beam.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),52,0.014,5,false),luminous(color)));
  }
  const light = new THREE.Mesh(new THREE.IcosahedronGeometry(0.135,2),luminous(0xfff6d6));
  root.add(light);
  const ring = wave(color), echo = wave(color);
  echo.rotation.x = 0;
  echo.lookAt(from.clone().sub(to));
  hit.add(ring,echo);
  const sparks = burst(hit,color,kind==='rock' ? 2.8 : 1.8,kind);
  const treasure = new THREE.Mesh(new THREE.OctahedronGeometry(0.17),
    new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:1.4,metalness:0.45}));
  root.add(treasure);
  return {
    root, from,
    update(p) {
      const start = clamp((p-0.4)/0.24,0,1), end = clamp(p/0.36,0,1);
      const u = clamp((p-0.36)/0.64,0,1);
      beam.position.lerpVectors(from,to,start);
      beam.lookAt(to);
      beam.rotateZ(p*12);
      beam.scale.z = (end-start)*from.distanceTo(to)/length;
      beam.visible = !useSkillBeam && end>start;
      light.visible = !useSkillBeam;
      light.position.lerpVectors(from,to,end);
      light.scale.setScalar(Math.max(0,1-u*2.4));
      const radius = (kind==='bell' ? 3.4 : 1.9)*Math.sqrt(u);
      ring.scale.setScalar(radius);
      echo.scale.setScalar(radius*0.88);
      ring.material.opacity = echo.material.opacity = 1-u;
      hit.visible = u>0;
      sparks(u);
      treasure.visible = receive && u>0;
      if (receive) {
        treasure.position.lerpVectors(to,from,u);
        treasure.position.y += Math.sin(Math.PI*u)*1.05;
        treasure.scale.setScalar(Math.sin(Math.PI*u));
        treasure.rotation.y = 9*u;
      }
      return u;
    }
  };
}
