import * as T from 'three';
import {
  arch,
  column,
  white,
  gold,
  lapis,
  aqua,
  sculpt,
  group,
  mist,
  runes,
  tau,
  vec
} from './celestialArt.js';
import { crownHeight } from './lotus.js';
export { shield } from './lotus.js';
import {centerZ, vertices, formation, whiteIndex, ease, progress, waveAge, stoneAge, depthArrival, ritualScene, ritualNames, ritualReach, ritualColors, ritualTime as times} from './altar.js';
import {gemstone, sanctuaryLight} from './gemstone.js';
import { crystalCluster, jewelSettings } from './ritualStones.js';
import {altarCurrent} from './altarCurrent.js';
import {pillar,shockwave} from './aether.js';
import {altarLinks} from './depths/altarLinks.js';
export {centerZ, vertices, elements, palette} from './altar.js';

export function sanctumFloor(x, z) {
  const d = Math.hypot(x, z - centerZ);
  return Math.min(6, Math.max(0, Math.ceil((82 - d) / 1.25))) * 0.25;
}

// Keep four breaks in the garden for the palace, shrines and northern lift.
function sacredGarden(a) {
  for (const r of [82.6, 84.3, 92.6, 98.7]) a.ring(gold, 0, 0.12, 0, r, 0.14, Math.PI / 2, 0, 0, tau, 160);
  a.add(new T.RingGeometry(92.5, 98.7, 160), 0x687f97, 0, 0.1, 0, -Math.PI / 2);
  for (let i = 0; i < 24; i++) {
    const az = ((i + 0.5) * tau) / 24,
      x = Math.sin(az),
      z = Math.cos(az);
    a.gem(white, x * 95.6, 0.11, z * 95.6, 1, 0.085, 2.6, 0, az);
    if (z > 0.88) continue;
    a.oval(0x347459, x * 88.4, 0.23, z * 88.4, 9.1, 0.66, 3.7, 0, az);
    for (let k = -4; k <= 4; k++) {
      const ang = az + k * 0.019;
      const px = Math.sin(ang),
        pz = Math.cos(ang);
      const y = 1.2 - 0.16 * Math.abs(k);
      for (const s of [-1, 1]) {
        const r = 88.4 + s * (1.55 - 0.08 * k * k);
        a.gem(k % 2 ? 0xff8ea5 : 0xffdcf4, px * r, y, pz * r, 1.12, 0.86, 1.12, 0, ang);
      }
    }
    a.gem(white, x * 88.4, 2.1, z * 88.4, 1.6, 2.7, 1.6);
    for (const k of [-1, 1])
      a.gem(aqua, x * 88.4 + z * k * 1.6, 1.8, z * 88.4 - x * k * 1.6, 0.92, 2.1, 0.92, 0, az, -k * 0.48);
  }
  a.box(white, 0, 0.07, -90, 10, 0.12, 16);
  for (const s of [-1, 1]) {
    a.box(white, s * 115, 0.07, 0, 66, 0.12, 10);
    a.box(white, s * 145, 0.07, 23, 10, 0.12, 51);
    a.box(white, s * 155, 0.07, 48, 28, 0.12, 10);
    a.box(gold, s * 115, 0.16, 4.8, 66, 0.06, 0.22);
    a.box(gold, s * 115, 0.16, -4.8, 66, 0.06, 0.22);
  }
}

export function mandala(city, physics, items, zones, game, buildParty) {
  const root = group(city, 0, 0, centerZ),
    a = sculpt(root);
  root.name = 'Thánh Địa Phép Thuật – Ngũ Hành Thần Trận';
  zones.push({ group: root, x: 0, z: centerZ, radius: 165 });
  sacredGarden(a);
  const jewels=jewelSettings(root,a);
  for (let i = 0; i < 6; i++) a.disc(white, 0, i * 0.25 + 0.125, 0, 82 - i * 1.25, 0.25, 82 - i * 1.25, 128);
  a.disc(lapis, 0, 1.52, 0, 72, 0.04, 72, 128);
  a.disc(0x50678b, 0, 1.56, 0, 64, 0.04, 64, 128);
  for (const r of [12, 16, 19, 26, 39, 52, 61, 64, 71.8, 74])
    a.ring(gold, 0, 1.62, 0, r, r === 64 ? 0.42 : 0.16, Math.PI / 2, 0, 0, tau, 128);
  for (let i = 0; i < 40; i++) {
    const t = (tau * i) / 40,
      x = Math.sin(t),
      z = Math.cos(t);
    a.bar(0x866948, [x * 12, 1.63, z * 12], [x * 61, 1.63, z * 61], 0.044);
    a.gem(i % 2 ? gold : white, x * 35, 1.61, z * 35, 0.64, 0.23, 1.8, 0, t);
    for (const s of [-1, 1]) {
      a.curve(
        i % 2 ? gold : 0xffdf94,
        [
          [x * 26, 1.64, z * 26],
          [Math.sin(t + s * 0.056) * 32, 1.64, Math.cos(t + s * 0.056) * 32],
          [x * 39, 1.64, z * 39]
        ],
        0.065,
        8
      );
    }
  }
  for (let i = 0; i < 80; i++) {
    const angle = (tau * i) / 80,
      x = Math.sin(angle),
      z = Math.cos(angle);
    a.box(gold, x * 62.3, 1.63, z * 62.3, 0.22, 0.14, i % 4 === 0 ? 2.9 : 1.45, 0, angle);
    if (i % 4 === 0) a.gem(white, x * 58, 1.58, z * 58, 1, 0.18, 2, 0, angle);
    if (i % 4 === 2) {
      const region=Math.round((Math.PI-angle)*5/tau+5)%5;
      column(jewels.trim(region), x * 73, 1.5, z * 73, 12, 1.3);
      jewels.pillar(region,x*73,z*73);
      physics.addCylinder(x * 73, z * 73 + centerZ, 1.6, 0, 19.2);
    }
  }
  arch(jewels.trim(5), 0, 1.5, 72, 8, 12);
  const symbols = [runes(root, 68, 1.76, 0xffdf86, 96), runes(root, 23, 1.72, 0xfff4be, 50)];
  const light = sanctuaryLight(game);
  const linkDepths=altarLinks(root);
  const current=altarCurrent(root);
  const stones = [], rays=[], seals=[];
  const clusters=vertices.map(()=>[]);
  const party=buildParty(root);
  const wave=shockwave(root);
  for (const [i, v] of vertices.entries()) {
    const next = vertices[(i + 2) % 5];
    a.bar(gold, [v.x, 1.65, v.z], [next.x, 1.65, next.z], 0.64);
    a.bar(white, [v.x, 1.91, v.z], [next.x, 1.91, next.z], 0.43);
    // Five engraved channels are dormant until the last offering is complete.
    a.bar(gold,[v.x,1.615,v.z],[0,1.615,0],.066);
    for (const s of [-1, 1]) {
      const angle = Math.atan2(v.x, v.z) + s * 0.337,
        x = 48 * Math.sin(angle),
        z = 48 * Math.cos(angle);
      a.disc(gold, x, 1.69, z, 6.8, 0.3);
      a.disc(0x219cbf, x, 1.86, z, 6.47, 0.12);
      for (let j = 1; j <= 3; j++) a.ring(0x74edea, x, 1.94, z, j * 1.45, 0.06);
      clusters[i].push(crystalCluster(root,i,x,1.93,z,angle+Math.PI));
      physics.addCylinder(x,z+centerZ,2.19,1.5,8.8);
      for (let j = 0; j < 18; j++)
        jewels.set(j%2?i:5,x+6*Math.cos(j*tau/18),2.21,z+6*Math.sin(j*tau/18),.55,.73,.55,j*tau/18);
    }
  }
  for (const [i, { x, z }] of [...formation, { x: 0, z: 0, color: 0xffffff }].entries()) {
    const big = i === whiteIndex,
      r = big ? 11 : 5;
    for (let j = 0; j < 5; j++)
      a.disc(j % 2 ? gold : white, x, 1.78 + j * 0.52, z, r - j * r * 0.094, 0.53, r - j * r * 0.095, 10);
    physics.addCylinder(x, z + centerZ, r * 0.86, 1, 4.2);
    const base = group(root, x, 0, z);
    const stone=gemstone(root,i,light);
    stone.gem.position.set(x,big?16.4:10,z);
    stones.push(stone);
    rays.push(pillar(root,big?0xffdfa1:ritualColors[i],big?crownHeight:37));
    seals.push(runes(base,r*1.26,4.5,big?0xffe7a3:ritualColors[i],32));
    if (big)
      for (const sign of [-1, 1]) {
        const g = group(base, 0, 15);
        g.rotation.z = sign * 0.58;
        const disc = sculpt(g);
        disc.ring(gold, 0, 0, 0, 11, 0.16);
        disc.finish();
        symbols.push(runes(g, 10, 0, 0xffe09a, 36));
      }
    items.push({
      type: 'sanctum',
      index: i,
      label: big ? 'Bạch Nguyên Thạch · Nghe truyền thuyết' : i>=5 ? 'Lắng nghe đá '+ritualNames[i] : 'Bắn Tia Phép Thuật · ' + ritualNames[i],
      pos: vec(x, 1.5, z + centerZ),
      radius: big ? 12 : i>=5 ? 9 : ritualReach
    });
  }
  jewels.mount(stones);
  a.finish();
  const pulse = mist(root, 47, 25, 0xffde83, 240);
  const powerLight=new T.PointLight(0xffedb4,0,44);
  powerLight.visible=false;
  root.add(powerLight);
  const shine=seals.map((s,i)=>{
    const front={value:0};
    s.material.onBeforeCompile=shader=>{
      shader.uniforms.ignite=front;
      shader.fragmentShader='uniform float ignite;\n'+shader.fragmentShader.replace(
        '#include <map_fragment>',`#include <map_fragment>
        float intensity=1.-smoothstep(ignite-.06,ignite,fract(vMapUv.x*.5));
        diffuseColor.rgb+=vec3(1.,.85,.45)*intensity;
        diffuseColor.a*=.61+.39*intensity;`);
    };
    return front;
  });
  const baseInk=symbols.map(m=>m.material.color.clone());
  return {
    root, stones,
    update(t,d,dt,remote=false) {
      if(!root.visible)return;
      light.update(root);
      const {levels,core}=d.altar;
      const ritual=remote?null:d.altar.ritual;
      const age=ritual?.age??-1;
      const amp=d.state==='critical'?1.8:d.event?1.21:d.state==='recovery'?1.11:1;
      const {flow,collect,burst,dome,end}=times;
      const scene=ritualScene(age);
      const absorb=ease(collect,collect+.56,age)*(1-ease(burst+.3,burst+1,age));
      const flare=ease(collect,burst,age)*(1-ease(burst+.4,dome+.35,age));
      const ignite=ease(flow,collect,age)*(1-ease(burst,dome,age));
      const sweep=ease(burst,burst+.45,age)*(1-ease(dome,dome+1.2,age));
      const packet=ease(burst,dome,age);
      wave(age);
      pulse.rotation.y=t*.09;
      pulse.position.y=2+Math.sin(t);
      pulse.material.size=.24+sweep*.29;
      symbols.forEach((m,i)=>{
        m.rotation.z+=dt*(i%2?1:-1)*(.036+i*.008)*(amp+ignite*2.7+sweep*6);
        m.material.color.copy(baseInk[i]).multiplyScalar(.64+.43*core/100+3*sweep+.4*ignite);
      });
      stones.forEach(({gem,u},i)=>{
        const big=i===whiteIndex, outer=i<5, impact=big?-1:stoneAge(age,i);
        const received=outer&&ritual?age-depthArrival(i):-1;
        const echo=received>=0?(.54+.46*d.altar.hearts.flow(i))*
          (1-ease(0,.83,received)+.28*(1-ease(flow,collect,age))):0;
        const waveTime=!big&&ritual?waveAge(ritual,i):-1;
        const feed=outer?d.feeds[i]:d.supply/5;
        const charged=ease(0,.34,impact)*(1-ease(dome,end-1,age));
        const surge=ease(0,.36,waveTime)*(1-ease(dome,dome+1.2,age));
        const power=big?absorb+flare:charged*.62+echo+surge;
        const shock=progress(0,.86,received>=0?received:impact);
        if(!big){
          if(outer)for(const illuminate of clusters[i])illuminate(surge);
          if(received<0)u.contact.value.set(-formation[i].x,0,-formation[i].z).normalize();
        }
        const tremor=shock>0?(1-shock)*.125:0;
        const p=gem.position;
        p.set((big?0:formation[i].x)+tremor*Math.sin(81*age),
          (big?16.4:10)+Math.sin(t*1.38+.73*i)*.34+tremor*Math.cos(95*age)+power*.35,
          (big?0:formation[i].z)+tremor*Math.sin(64*age));
        gem.rotation.y+=dt*(.10+i*.008)*(1+power*2);
        u.spin.value=gem.rotation.y;
        u.clock.value+=dt*(.48+feed*.61+power*3.12);
        u.charge.value=big?core/100+(1-core/100)*flare:outer?levels[i]/100:1;
        u.shine.value=remote?.88:power;
        u.shock.value=shock;
        u.absorb.value=big?absorb:0;
        u.flare.value=big?flare:0;
        seals[i].rotation.z+=dt*(i%2?-1:1)*.195*(feed+power*4+sweep*3);
        seals[i].material.opacity=Math.min(1,.19+feed*.77+power+sweep);
        shine[i].value=(big?Math.max(power,sweep):power)*1.12;
        const column=big?packet*(1-ease(dome+1,dome+2.2,age)):surge;
        rays[i](p,t,big?column*2.55:column*.63,big?packet:1);
      });
      const center=stones[whiteIndex].gem.position;
      const tip=party(t,age,dt,stones);
      linkDepths(ritual,d.altar.hearts,stones,dt);
      current(age,dt,stones,center,d,amp);
      const glow=scene?ease(times.weapon,times.ready,scene.elapsed)*(1-ease(times.hold,times.vanish,scene.elapsed)):0;
      powerLight.visible=glow>0||absorb+flare>0;
      if(powerLight.visible){
        if(scene){
          const {index,elapsed}=scene;
          powerLight.color.setHex(ritualColors[index]);
          powerLight.position.lerpVectors(tip,stones[index].gem.position,ease(times.launch,times.arrival,elapsed));
        }else{
          powerLight.color.setHex(0xffdeb0);
          powerLight.position.copy(center);
        }
        powerLight.intensity=(26*glow+130*absorb+320*flare)*(1-ease(burst,dome,age));
      }
    }
  };
}
