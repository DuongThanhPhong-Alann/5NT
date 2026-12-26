import * as T from 'three';
import {
  arch,
  column,
  white,
  gold,
  lapis,
  aqua,
  sculpt,
  mesh,
  group,
  glyphAtlas,
  mist,
  runes,
  tau,
  vec
} from './celestialArt.js';
import { SHIELD } from './defense.js';
import {centerZ, vertices, elements, palette, ease, progress, ritualTime as times} from './altar.js';
import {gemstone, sanctuaryLight} from './gemstone.js';
import {stream,pillar,shockwave} from './aether.js';
export {centerZ, vertices, elements, palette} from './altar.js';

const height = .51;
const zenith = height * Math.sqrt(SHIELD**2-centerZ**2);

export function sanctumFloor(x, z) {
  const d = Math.hypot(x, z - centerZ);
  return Math.min(6, Math.max(0, Math.ceil((82 - d) / 1.25))) * 0.25;
}

const vertexShader = `varying vec3 p;void main(){p=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
export function shield(root) {
  const hits = Array.from({ length: 6 }, () => new T.Vector4(0, 0, -10, 0));
  const u = {
    hits: { value: hits },
    time: { value: 0 },
    speed: { value: 0 },
    power: { value: 0 },
    levels:{value:new Float32Array(5)},extra:{value:new Float32Array(5)},
    script:{value:glyphAtlas()},ritual:{value:-1},element:{value:0},
    pole:{value:vec(0,zenith/height,centerZ).normalize()},
    colors: { value: palette.map((c) => new T.Color(c)) }
  };
  let next = 0;
  const dome = mesh(
    root,
    new T.SphereGeometry(SHIELD, 128, 48, 0, tau, 0, Math.PI / 2),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      uniforms: u,
      vertexShader,
      fragmentShader: `
      varying vec3 p;
      uniform vec4 hits[6]; uniform vec3 colors[5];
      uniform float time,speed,power,ritual,levels[5],extra[5];
      uniform vec3 pole;
      uniform int element;
      uniform sampler2D script;
      float strand(float f,float w) {return 1.-smoothstep(w,w+max(.001,fwidth(f)),abs(f));}
      void main(){
        float a=atan(p.x,-p.z),h=p.y,band=h*.036;
        float sector=mod(a*.795774715+5.,5.);
        int i0=int(floor(sector));
        int i1=(i0+1)%5;
        vec3 tint=mix(colors[i0],colors[i1],fract(sector));
        vec3 col=mix(vec3(1.,.90,.69),tint,.39);
        float local=mix(levels[i0],levels[i1],fract(sector));
        float strength=mix(extra[i0],extra[i1],fract(sector));
        float flow=sin(band*1.4-speed+sin(10.*a)*1.8);
        float wave=pow(.5+.5*flow,8.);
        float m=sin(a*15.+band),n=sin(a*15.-band);
        float grid=max(strand(m,.014),strand(n,.014));
        float node=exp(-5.*length(vec2(m,n)));
        float v=fract(h/138.+.38);
        float rune=texture2D(script,vec2(a*1.27324+speed*.007,(v-.5)*2.9+.5)).a;
        float alpha=(.022+.049*wave+.21*grid+.14*rune+.11*node)*power*(.22+.78*local);
        alpha+=strength*(.042+.13*grid);
        col=mix(col,vec3(1.,.9,.62),.25*strength);
        // A broken sector flickers and develops discontinuous seams even
        // without a new impact. Its angular weight also scales combat damage.
        if(local<.3){
          float gap=sin(5.*a+band*.7-time*3.);
          alpha*=.35+.65*smoothstep(-.5,.03,gap);
          float cracks=strand(sin(36.*a+sin(.07*h)*1.6+sin(.37*h)*.23),.035);
          alpha+=(.07+.23*cracks)*(.56+.44*sin(time*6.+h*.11));
          col=mix(col,vec3(1.,.22,.11),.7);
        }
        if(ritual>=0. && ritual<4.2){
          // Geodesic wave on the sphere before scaling. Its pole is directly
          // above the altar, not the geometric centre of the city.
          float arc=acos(clamp(dot(normalize(p),pole),-1.,1.));
          float front=ritual*.92;
          float pulse=exp(-abs(front-arc)*23.);
          float echo=exp(-abs(front-arc-.14)*41.);
          float passed=smoothstep(-.035,.06,front-arc)*(1.-smoothstep(2.5,4.15,ritual));
          float pattern=0.;
          if(element==0){
            float lattice=max(strand(sin(30.*a+band*1.36),.065),strand(sin(30.*a-band*1.36),.065));
            pattern=lattice+.4*strand(sin(band*1.36),.042)+.32*pow(.5+.5*sin(band*3.+speed),8.);
          }else if(element==1){
            float stem=sin(a*19.+.72*sin(.61*band)+.19*sin(band*3.));
            float root=abs(stem)-.72*abs(sin(.82*band+.6*sin(a*5.)));
            pattern=strand(stem,.065)+.73*strand(root,.049)+.45*strand(root-.26*abs(sin(band*3.)),.046);
          }else if(element==2){
            float tide=sin(band*.87+1.1*sin(a*7.+time)+.43*sin(13.*a-speed)-time*1.45);
            pattern=pow(.5+.5*tide,6.)+.54*strand(tide+.36,.061);
          }else if(element==3){
            float flame=(1.-smoothstep(.7,2.55,ritual))*(1.7*sin(a*12.+speed)+.6*sin(a*29.-speed*2.));
            pattern=pow(.5+.5*cos(2.5*band+flame-6.*min(ritual,2.1)),8.)+pulse;
          }else{
            float strata=band*1.05+.49*sin(4.*a)+.22*sin(11.*a)+.07*sin(29.*a);
            pattern=strand(sin(strata*2.),.13)+.52*strand(sin(strata*2.+.49),.075)+.26*step(.12,cos(strata*2.));
          }
          float rainbow=.5+.5*cos(5.*a+.44*band-speed);
          vec3 lanes=colors[int(mod(floor(5.+sector+.14*band-ritual*.45),5.))];
          vec3 blend=mix(colors[element],lanes,.12+.65*smoothstep(1.3,3.,ritual));
          col=mix(col,blend,passed*(.49+.39*rainbow));
          float ink=texture2D(script,vec2(a*.63662+ritual*.034,(fract(h/265.+.18)-.5)*2.5+.5)).a;
          float ring=exp(-abs(h-940.*(1.-smoothstep(1.7,3.77,ritual)))*.042)*(1.-smoothstep(3.7,4.2,ritual));
          col+=vec3(1.,.8,.42)*(pulse+echo+ring+.65*node*passed);
          alpha+=passed*(.065+.27*pattern+.37*ink+.46*node+.12*grid)+.4*pulse+.28*echo+.55*ring;
        }
        alpha=min(.54,alpha);
        for(int i=0;i<6;i++){
          vec4 hit=hits[i];float age=time-hit.z;
          if(age>=0.&&age<1.65) {
            vec2 q=vec2(dot(p.xz-hit.xy,vec2(hit.y,-hit.x))/945.,h-2.);
            float d=length(p.xz-hit.xy)+abs(q.y);
            float r=length(q), pulse=age*22.;
            float cracks=strand(sin(6.*atan(q.y,q.x)+sin(r*2.)*.42+sin(r*4.)*.23),.08);
            float flare=(strand(r-pulse,1.)+cracks*(1.-smoothstep(3.,18.,r))+.6*exp(-r*.19))
              *(1.-age/1.65)*hit.w*(1.-smoothstep(42.,64.,d));
            col+=vec3(.75,.35,.14)*flare; alpha+=flare;
          }
        }
        gl_FragColor=vec4(col,min(.94,alpha));
        #include <colorspace_fragment>
      }`
    })
  );
  dome.scale.y = height;
  dome.name='Kết giới Ngũ Hành';
  dome.material.forceSinglePass = true;
  return {
    dome,
    impact({ x, z, power }) {
      hits[next++ % hits.length].set(x, z, u.time.value, 0.55 + power / 32);
    },
    update(dt, d) {
      const {levels,boost,ritual,fortified}=d.altar;
      for(let i=0;i<5;i++){
        u.levels.value[i]=levels[i]/100*d.altar.hearts.supply(i);
        u.extra.value[i]=Math.min(1,boost[i]/3);
      }
      u.ritual.value=ritual?ritual.age-times.dome:-1;
      u.element.value=ritual?.index??0;
      u.time.value += dt;
      u.speed.value += dt * { stable: 0.42, alert: 2.8, siege: 2, critical: 4.2, recovery: 1.3 }[d.state];
      u.power.value =
        (fortified?1.15:1)*(0.55 + (0.45 * d.energy) / 1000) * (d.state === 'critical' ? 1.65 : d.event ? 1.16 : 0.72) +
        d.impact;
    }
  };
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

export function mandala(city, physics, items, zones, game) {
  const root = group(city, 0, 0, centerZ),
    a = sculpt(root);
  root.name = 'Thánh Địa Phép Thuật – Ngũ Hành Thần Trận';
  zones.push({ group: root, x: 0, z: centerZ, radius: 165 });
  sacredGarden(a);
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
      column(a, x * 73, 1.5, z * 73, 12, 1.3);
      a.gem(aqua, x * 73, 16, z * 73, 1.2, 3, 1.2);
      physics.addCylinder(x * 73, z * 73 + centerZ, 1.6, 0, 17);
    }
  }
  arch(a, 0, 1.5, 72, 8, 12);
  const symbols = [runes(root, 68, 1.76, 0xffdf86, 96), runes(root, 23, 1.72, 0xfff4be, 50)];
  const light = sanctuaryLight(game);
  const stones = [], streams = [], rays=[], seals=[];
  const hand=stream(root,0,palette[0],true);
  const wave=shockwave(root);
  for (const [i, v] of vertices.entries()) {
    const next = vertices[(i + 2) % 5];
    a.bar(gold, [v.x, 1.65, v.z], [next.x, 1.65, next.z], 0.64);
    a.bar(white, [v.x, 1.91, v.z], [next.x, 1.91, next.z], 0.43);
    streams.push(stream(root,i,v.color));
    for (const s of [-1, 1]) {
      const angle = Math.atan2(v.x, v.z) + s * 0.337,
        x = 48 * Math.sin(angle),
        z = 48 * Math.cos(angle);
      a.disc(gold, x, 1.69, z, 6.8, 0.3);
      a.disc(0x219cbf, x, 1.86, z, 6.47, 0.12);
      for (let j = 1; j <= 3; j++) a.ring(0x74edea, x, 1.94, z, j * 1.45, 0.06);
      a.gem(aqua, x, 2.4, z, 0.4, 1.45, 0.4);
      for (let j = 0; j < 18; j++)
        a.gem(
          j % 2 ? 0xffbabb : white,
          x + 6 * Math.cos((j * tau) / 18),
          2.1,
          z + 6 * Math.sin((j * tau) / 18),
          0.55,
          0.73,
          0.55
        );
    }
  }
  for (const [i, { x, z, color }] of [...vertices, { x: 0, z: 0, color: 0xffffff }].entries()) {
    const big = i === 5,
      r = big ? 11 : 5;
    for (let j = 0; j < 5; j++)
      a.disc(j % 2 ? gold : white, x, 1.78 + j * 0.52, z, r - j * r * 0.094, 0.53, r - j * r * 0.095, 10);
    physics.addCylinder(x, z + centerZ, r * 0.86, 1, 4.2);
    const base = group(root, x, 0, z);
    const stone=gemstone(root,i,light);
    stone.gem.position.set(x,big?16.4:10,z);
    stones.push(stone);
    rays.push(pillar(root,big?0xffdfa1:color,big?zenith:116));
    seals.push(runes(base,r*1.26,4.5,big?0xffe7a3:color,32));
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
      label: big ? 'Bạch Nguyên Thạch · Nghe truyền thuyết' : 'Truyền phép vào ' + elements[i] + ' Thạch',
      pos: vec(x, 1.5, z + centerZ),
      radius: r + 4
    });
  }
  a.finish();
  const pulse = mist(root, 47, 25, 0xffde83, 240);
  const powerLight=new T.PointLight(0xffedb4,0,44);
  powerLight.visible=false;
  root.add(powerLight);
  const handPos=vec();
  const start=vec();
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
    update(t,d,dt) {
      if(!root.visible)return;
      light.update(root);
      const {levels,core,ritual}=d.altar;
      const age=ritual?.age??-1;
      const amp=d.state==='critical'?1.8:d.event?1.21:d.state==='recovery'?1.11:1;
      const absorb=ease(times.arrival-.34,times.arrival+.12,age)*(1-ease(5.45,6.12,age));
      const flare=ease(4.86,times.burst,age)*(1-ease(5.44,6.62,age));
      const ignite=ease(times.contact,times.launch,age)*(1-ease(4.62,5.61,age));
      const sweep=ease(4.48,5.25,age)*(1-ease(6,7.81,age));
      const packet=ease(times.burst,times.dome,age);
      wave(age);
      pulse.rotation.y=t*.09;
      pulse.position.y=2+Math.sin(t);
      pulse.material.size=.24+sweep*.29;
      symbols.forEach((m,i)=>{
        m.rotation.z+=dt*(i%2?1:-1)*(.036+i*.008)*(amp+ignite*2.7+sweep*6);
        m.material.color.copy(baseInk[i]).multiplyScalar(.64+.43*core/100+3*sweep+.4*ignite);
      });
      stones.forEach(({gem,u},i)=>{
        const big=i===5,active=i===ritual?.index;
        const feed=big?d.supply/5:d.feeds[i];
        const power=big?absorb+flare:active?ignite:0;
        const shock=active?progress(times.contact,times.contact+.86,age):0;
        const tremor=shock>0?(1-shock)*.125:0;
        const p=gem.position;
        p.set((big?0:vertices[i].x)+tremor*Math.sin(81*age),
          (big?16.4:10)+Math.sin(t*1.38+.73*i)*.34+tremor*Math.cos(95*age)+power*.35,
          (big?0:vertices[i].z)+tremor*Math.sin(64*age));
        gem.rotation.y+=dt*(.10+i*.008)*(1+power*2);
        u.spin.value=gem.rotation.y;
        u.clock.value+=dt*(.48+feed*.61+power*3.12);
        u.charge.value=big?core/100:levels[i]/100;
        u.shine.value=power;
        u.shock.value=shock;
        u.absorb.value=absorb;
        u.flare.value=flare;
        seals[i].rotation.z+=dt*(i%2?-1:1)*.195*(feed+power*4+sweep*3);
        seals[i].material.opacity=Math.min(1,.19+feed*.77+power+sweep);
        shine[i].value=Math.max(active?ignite:0,sweep)*1.12;
        const column=big?packet*(1-ease(7,8.02,age)):power;
        rays[i](p,t,.065*feed*amp+column*(big?1.98:1.15),big && age>=times.burst ? packet : 1);
      });
      const center=stones[5].gem.position;
      streams.forEach((s,i)=>s.update(stones[i].gem.position,center,d.feeds[i]*amp,
        i===ritual?.index,age,dt));
      hand.obj.visible=age>=.28&&age<=2.04;
      powerLight.visible=age>=.35 && age<6.9;
      if(powerLight.visible){
        const i=ritual.index;
        powerLight.color.setHex(age<times.arrival?palette[i]:0xffdeb0);
        powerLight.position.lerpVectors(stones[i].gem.position,center,progress(times.launch,times.arrival,age));
        powerLight.intensity=130*ignite+440*flare+30;
      }
    },
    alignHand(d){
      if(!root.visible||!hand.obj.visible||!d.altar.ritual)return;
      const {index,age}=d.altar.ritual;
      const arm=game.playerRig.leftArm;
      handPos.fromArray(arm.userData.grip);
      arm.localToWorld(handPos);
      root.worldToLocal(handPos);
      const target=stones[index];
      hand.u.tint.value.setHex(palette[index]);
      hand.update(handPos,target.gem.position,1.2,true,age,0);
      hand.u.clock.value=age*1.73;
      target.u.contact.value.copy(start.subVectors(handPos,target.gem.position).normalize());
    }
  };
}
