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
  glow,
  mist,
  runes,
  tau,
  vec
} from './celestialArt.js';
import { SHIELD } from './defense.js';

export const elements = ['Kim', 'Mộc', 'Thủy', 'Hỏa', 'Thổ'];
export const palette = [0xffc025, 0x34eb85, 0x268fff, 0xff5325, 0xb87a38];
export const centerZ = -264;
export const vertices = palette.map((color, i) => ({
  x: Math.sin((i * tau) / 5) * 53,
  z: -Math.cos((i * tau) / 5) * 53,
  color
}));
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
      uniform float time,speed,power;
      float strand(float f,float w) {return 1.-smoothstep(w,w+max(.001,fwidth(f)),abs(f));}
      void main(){
        float a=atan(p.z,p.x), h=p.y, band=h*.036;
        vec3 col=mix(vec3(1.,.86,.59),colors[int(mod(floor(a*.796+5.5),5.))],.48);
        float flow=sin(band*1.4-speed+sin(10.*a)*1.8);
        float wave=pow(.5+.5*flow,8.);
        float grid=max(strand(sin(a*15.+band),.012),strand(sin(a*15.-band),.012));
        vec2 mark=fract(vec2(a*31.831+speed*.1,h/96.))-.5;
        float rune=strand(abs(mark.x)+abs(mark.y)-.225,.018) + strand(mark.x,.017)*step(abs(mark.y),.36);
        float alpha=(.038+.055*wave+.22*grid+.16*rune)*power;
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
  dome.scale.y = 0.51;
  dome.material.forceSinglePass = true;
  return {
    dome,
    impact({ x, z, power }) {
      hits[next++ % hits.length].set(x, z, u.time.value, 0.55 + power / 32);
    },
    update(dt, d) {
      u.time.value += dt;
      u.speed.value += dt * { stable: 0.42, alert: 2.8, siege: 2, critical: 4.2, recovery: 1.3 }[d.state];
      u.power.value =
        (0.55 + (0.45 * d.energy) / 1000) * (d.state === 'critical' ? 1.65 : d.event ? 1.16 : 0.72) +
        d.impact;
    }
  };
}

function stone(root, color, index) {
  const u = {
    time: { value: 0 },
    tone: { value: new T.Color(color) },
    strength: { value: 1 },
    kind: { value: index }
  };
  const crystal = mesh(
    root,
    new T.OctahedronGeometry(1, 1),
    new T.ShaderMaterial({
      uniforms: u,
      vertexShader,
      transparent: true,
      fragmentShader: `varying vec3 p; uniform float time,strength,kind;uniform vec3 tone;
      void main(){
        vec3 n=normalize(cross(dFdx(p),dFdy(p)));
        float x=atan(p.z,p.x),y=p.y;
        float s=sin(x*3.+y*6.-time);
        if(kind==0.) s=sin(5.*x+time);
        if(kind==1.) s=sin(x*5.+sin(y*7.+x*2.)+y*3.+sin(time)*.3);
        if(kind==2.) s=sin(y*14.+sin(3.*x+time)*2.-time*1.5);
        if(kind==3.) s=sin(6.*x+sin(y*7.-time*2.)+sin(3.*x-y*10.+time));
        if(kind==4.) s=sin(y*22.+sin(2.*x)+time*.3);
        float trail=pow(abs(s),17.);
        float facet=.48+.6*abs(dot(n,normalize(vec3(.2,1.,.6))));
        vec3 light=(kind<0.?vec3(.66,.86,1.):tone)*facet+vec3(.72,.93,1.)*trail*.54*strength;
        gl_FragColor=vec4(light,.94);
        #include <colorspace_fragment>
      }`
    })
  );
  const scale = index < 0 ? 6 : 2.65;
  crystal.scale.set(scale, scale * 1.85, scale);
  const edges = new T.LineSegments(
    new T.EdgesGeometry(crystal.geometry, 5),
    new T.LineBasicMaterial({ color: 0xfff6cf, transparent: true, opacity: 0.54 })
  );
  crystal.add(edges);
  return (t, power) => {
    crystal.position.y = (index < 0 ? 16 : 8) + Math.sin(t * 1.7) * 0.52;
    crystal.rotation.y = t * 0.27;
    u.time.value = t * 1.4;
    u.strength.value = power;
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

export function mandala(city, physics, items, zones) {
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
  const stones = [],
    streams = [];
  for (const [i, v] of vertices.entries()) {
    const next = vertices[(i + 2) % 5];
    a.bar(gold, [v.x, 1.65, v.z], [next.x, 1.65, next.z], 0.64);
    a.bar(white, [v.x, 1.91, v.z], [next.x, 1.91, next.z], 0.43);
    const path = group(root);
    path.rotation.y = Math.atan2(v.x, v.z);
    const conduit = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { t: { value: 0 }, tint: { value: new T.Color(v.color) }, power: { value: 1 } },
      vertexShader,
      fragmentShader: `varying vec3 p;uniform vec3 tint;uniform float t,power;
        void main(){float wave=pow(.5+.5*cos(1.12*p.z+5.*t),5.);
        gl_FragColor=vec4(tint*power+vec3(wave*.75),1.-smoothstep(.3,1.2,abs(p.x))*.78);
        #include <colorspace_fragment>
      }`
    });
    mesh(path, new T.BoxGeometry(2.4, 0.08, 51), conduit, 0, 2.35, 26);
    streams.push(conduit.uniforms);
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
    stones.push(stone(base, color, big ? -1 : i));
    symbols.push(runes(base, r * 1.26, 4.5, big ? 0xffe7a3 : color, 28));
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
      label: big ? 'Bạch Nguyên Thạch · Nghe truyền thuyết' : elements[i] + ' Thạch · Cội nguồn',
      pos: vec(x, 1.5, z + centerZ),
      radius: r + 4
    });
  }
  a.finish();
  const pulse = mist(root, 47, 25, 0xffde83, 240);
  const rays = palette.concat(0xffffff).map((c, i) => {
    const v = vertices[i] || { x: 0, z: 0 };
    return mesh(
      root,
      new T.CylinderGeometry(i === 5 ? 1 : 0.3, i === 5 ? 5 : 1.8, 450, 18, 1, true),
      glow(c),
      v.x,
      232,
      v.z
    );
  });
  return (t, d) => {
    if (!root.visible) return;
    const amp = d.state === 'critical' ? 2.6 : d.event ? 1.6 : d.state === 'recovery' ? 1.35 : 1;
    pulse.rotation.y = t * 0.09;
    pulse.position.y = 2 + Math.sin(t);
    symbols.forEach((m, i) => (m.rotation.z = t * (i % 2 ? 1 : -1) * (0.036 + i * 0.008)));
    stones.forEach((fn, i) => {
      const feed = i === 5 ? d.supply / 5 : d.feeds[i];
      fn(t, amp * feed);
      rays[i].material.opacity = 0.06 * amp * feed * (1 + 0.2 * Math.cos(t * 3));
      rays[i].scale.set(amp, i === 5 ? 1 : 0.22, amp);
      rays[i].position.y = i === 5 ? 240 : 58;
      if (i < 5) {
        streams[i].power.value = amp * feed;
        streams[i].t.value = t;
      }
    });
  };
}
