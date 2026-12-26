import * as THREE from 'three';
import { scenery } from './scenery.js';
import { swimmer } from './oceanLife.js';

const tau = Math.PI * 2;
const iron = 0x303343,
  gold = 0xf1ba59,
  ivory = 0xffedae;
function body(root) {
  const group = new THREE.Group();
  root.add(group);
  const batch = scenery(group);
  return { group, ...batch.frame(), finish: batch.finish };
}

function station(ctx, line, stop, from) {
  const { root, add, gem, trim, lights, interactables, transit, id } = ctx;
  const { x, y, z } = stop.pos,
    h = id === 'thuy' ? y - 2.95 : y;
  const yaw = line.kind === 'thermal' ? -Math.PI / 2 : 0;
  const rise = id === 'thuy' ? 2.8 : 0;
  const f = ctx.batch.frame(x, h, z, yaw);
  ctx.stop(stop.label, x, z, y, yaw + 0.18);
  ctx.waypoints.at(-1).station = true;
  ctx.corridors.reserve(x, z, 12);
  interactables.push({
    type: 'station',
    label: line.name + ' • Chọn bến',
    pos: stop.pos,
    radius: 4.5,
    line,
    from
  });
  for (const s of [-1, 1]) {
    f.add('column', 'metal', trim, s * 3.35, 2.65 + rise / 2, 0, 0.18, 5.3 + rise, 0.18);
    f.add('gem', 'glow', gem, s * 3.35, 5.44 + rise, 0, 0.42, 0.9, 0.42);
    f.add('plate', 'stone', ctx.base, s * 3.35, 0.48, 0, 0.56, 0.96, 0.56);
    ctx.physics.addCylinder(
      x + s * 3.35 * Math.cos(yaw),
      z - s * 3.35 * Math.sin(yaw),
      0.49,
      h,
      h + 5.4 + rise
    );
  }
  f.add('arch', 'metal', trim, 0, 4.75 + rise, 0, 3.35, 1.59, 2);
  add('ring', 'glow', gem, x, h + 0.09, z, 2.1, 2.1, 0.82, 0, Math.PI / 2);
  lights.push([x, h + 4.8, z, gem, 7]);
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 160;
  const g = canvas.getContext('2d');
  g.fillStyle = '#12212e';
  g.fillRect(0, 0, 768, 160);
  g.strokeStyle = '#ecc488';
  g.lineWidth = 6;
  g.strokeRect(5, 5, 758, 150);
  g.textAlign = 'center';
  g.font = 'bold 54px sans-serif';
  g.fillStyle = '#ffecbe';
  g.fillText(stop.label, 384, 72, 716);
  g.font = '36px sans-serif';
  g.fillStyle = '#bdf8ff';
  g.fillText(line.name, 384, 126, 700);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const sign = new THREE.Sprite(new THREE.SpriteMaterial({ map, toneMapped: false }));
  sign.position.set(x, h + 5 + rise, z);
  sign.scale.set(6.3, 1.31, 1);
  root.add(sign);
  transit.effects.push((t, dt, player) => {
    sign.visible =
      player.distanceToSquared(stop.pos) < 140 ** 2 && player.distanceToSquared(sign.position) > 9;
  });
}

function train(ctx, line) {
  const { root, base, trim, gem, add, beam, corridors } = ctx;
  const { path } = line,
    hot = line.kind === 'thermal';
  const yaw = hot ? Math.PI : Math.PI / 2;
  line.yaw = yaw;
  // The longitudinal origin is the middle of the passenger car, at foot height.
  // Rails extend a car and a buffer beyond both terminal stops.
  const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
  const offset = (p, s, y) =>
    p
      .clone()
      .addScaledVector(right, s)
      .add(new THREE.Vector3(0, y, 0))
      .toArray();
  const samples = [-13, ...path.lengths, path.length + 13];
  for (let j = 1; j < samples.length; j++) {
    const a = path.sample(samples[j - 1]),
      b = path.sample(samples[j]);
    const n = Math.ceil(a.distanceTo(b) / 1.46);
    for (const s of [-1, 1]) {
      beam(offset(a, s * 1.36, -1.26), offset(b, s * 1.36, -1.26), 0.155, 0xa4a4ae, 'metal');
      beam(offset(a, s * 2, -1.82), offset(b, s * 2, -1.82), 0.32, iron, 'metal');
      beam(offset(a, s * 2, -1.63), offset(b, s * 2, -1.63), 0.086, gem, 'glow');
    }
    for (let k = 0; k < n; k++) {
      const p = a.clone().lerp(b, k / n);
      const f = ctx.batch.frame(p.x, p.y, p.z, yaw);
      f.add('block', 'stone', base, 0, -1.59, 0, 4.8, 0.3, 0.51);
      if (k % 5 === 0) corridors.reserve(p.x, p.z, 8);
    }
  }
  for (let d = 12; d < path.length; d += 24) {
    const { x, y, z } = path.sample(d);
    const floor = hot ? ctx.height(x, z) : -274;
    if (y > floor + 4) {
      add('column', 'stone', base, x, (floor + y) / 2 - 2, z, 1.62, y - floor + 1, 1.62);
      add('block', 'metal', trim, x, y - 2.56, z, 5.3, 0.95, 2.1, 0, 0, yaw);
    }
  }
  // Hollow cut-and-cover galleries anchored into the volcanic flank / vault.
  for (const fraction of hot ? [0.19, 0.57, 0.77] : [0.23, 0.76]) {
    const centre = path.length * fraction;
    for (let i = -5; i <= 5; i++) {
      const a = path.sample(centre + i * 5);
      const f = ctx.batch.frame(a.x, a.y, a.z, yaw);
      for (const s of [-1, 1]) {
        f.add('rock', 'stone', base, s * 10, 1, 0, 5.1, 14, 6, 0.06 * i);
        f.add('block', 'stone', iron, 5.3 * s, 1, 0, 1, 12, 5.4);
        f.add('column', 'metal', trim, 4.6 * s, 2.2, 0, 0.29, 8, 0.29);
        f.add('shard', 'glow', gem, 4.22 * s, 1, 0, 0.26, 2.76, 0.27, 0.18 * s);
        if (i < 5)
          beam(
            offset(a, s * 4.66, -0.32),
            offset(path.sample(centre + (i + 1) * 5), s * 4.66, -0.32),
            0.17,
            gem,
            'glow'
          );
      }
      f.add('rock', 'stone', base, 0, 12, 0, 13, 5, 7);
      f.add('arch', 'metal', trim, 0, 5.65, 0, 4.67, 2.8, 3);
    }
  }
  const cars = [];
  for (const i of [-1, 0, 1]) {
    const c = body(root);
    c.add('block', 'metal', iron, 0, -0.25, 0, 4.26, 0.54, 6.2);
    c.add('block', 'metal', trim, 0, -0.27, 0, 4.35, 0.16, 6.29);
    c.add('block', 'metal', iron, 0, -0.62, 0, 0.52, 0.4, 7.34);
    const wheels = [];
    for (const s of [-1, 1]) {
      for (const j of [-1, 1]) {
        const wheel = body(c.group);
        wheel.group.position.set(s * 1.36, -0.76, j * 1.98);
        wheel.add('plate', 'metal', iron, 0, 0, 0, 0.53, 0.27, 0.53, Math.PI / 2);
        wheel.add('ring', 'metal', trim, s * 0.16, 0, 0, 0.44, 0.44, 1.5, 0, 0, Math.PI / 2);
        for (let k = 0; k < 3; k++)
          wheel.add('block', 'metal', trim, s * 0.17, 0, 0, 0.04, 0.89, 0.063, 0, (k * Math.PI) / 3);
        wheel.finish();
        wheels.push(wheel.group);
        c.add('column', 'metal', trim, s * 1.92, 1.41, j * 2.74, 0.12, 2.86, 0.12);
        c.add('orb', 'glow', gem, s * 1.92, 2.98, j * 2.74, 0.19, 0.27, 0.19);
      }
      c.add('block', 'metal', base, 0, 0.52, s * 2.88, 4.19, 1.04, 0.27);
      if (i) c.add('block', 'metal', hot ? 0x572231 : 0x725448, s * 1.98, 0.6, 0, 0.23, 1.19, 5.75);
      if (i > 0) c.add('orb', 'glow', ivory, 1.38 * s, 0.83, 3.08, 0.37, 0.37, 0.31);
    }
    if (i >= 0) {
      for (let j = -2; j <= 2; j++)
        c.add(
          'block',
          'metal',
          j === 0 ? trim : base,
          j * 0.95,
          3.68 - 0.09 * j * j,
          0,
          1.06,
          0.22,
          6.63,
          -j * 0.16
        );
    }
    if (i === 1) {
      c.add('column', 'metal', iron, 0, 1.14, 0, 1.18, 4.36, 1.18, 0, Math.PI / 2);
      c.add('column', 'metal', base, 0, 3.55, 1.5, 0.62, 2.97, 0.62);
      c.add('plate', 'glow', gem, 0, 5.04, 1.5, 0.67, 0.23, 0.67);
      for (let k = -2; k <= 2; k++) c.add('ring', 'glow', gem, 0, 1.14, k * 0.81, 1.17, 1.17, 1.4);
    }
    c.finish();
    cars.push({ i, group: c.group, wheels });
  }
  const cargo = body(cars[0].group);
  for (let k = 0; k < 28; k++)
    cargo.add(
      'shard',
      k % 4 ? 'jewel' : 'glow',
      hot ? gem : [0xffc65e, 0x63fff4, 0xeef4ff, 0xbca6ff][k % 4],
      (k % 4) - 0.5 * 3,
      0,
      Math.floor(k / 4) * 0.74 - 2.25,
      0.46,
      1.28 + 0.98 * Math.abs(Math.sin(k)),
      0.46,
      Math.sin(k) * 0.26
    );
  cargo.finish();
  const lamp = new THREE.SpotLight(ivory, 245, 44, 0.52, 0.44, 1.5);
  lamp.position.set(0, 1.4, 3.4);
  lamp.target.position.set(0, -0.4, 17);
  cars[2].group.add(lamp, lamp.target);
  // The ore wagon is seven metres behind the passenger carriage. Run the
  // hoist across the wagon only while the train is locked at the platform.
  const depot = hot ? 1 : 2,
    hoists = [];
  for (const [i, stop] of line.stops.entries()) {
    const at = path.sample(line.distances[i] - 7);
    const side = hot ? 1 : -1;
    const frame = ctx.batch.frame(at.x, at.y, at.z, yaw);
    frame.add('column', 'metal', iron, side * 10, 3.61, 0, 0.42, 7.22, 0.42);
    frame.add('block', 'metal', trim, side * 5, 7.1, 0, 12, 0.49, 0.66);
    frame.beam([side * 10, 4, 0], [side * 6, 7, 0], 0.26, trim, 'metal');
    frame.add('block', 'stone', base, side * 7.5, 0.31, 0, 3.4, 0.62, 3.5);
    const rope = body(root),
      bucket = body(root);
    rope.add('column', 'metal', iron, 0, 0.5, 0, 0.072, 1, 0.072);
    rope.finish();
    bucket.add('plate', 'metal', trim, 0, -0.72, 0, 1.1, 0.91, 1.1);
    for (let j = 0; j < 8; j++)
      bucket.add(
        'gem',
        'jewel',
        hot ? gem : j % 2 ? gold : 0x86e7ef,
        Math.sin(j) * 0.66,
        -0.33,
        Math.cos(j) * 0.66,
        0.45,
        0.58,
        0.45
      );
    bucket.finish();
    hoists.push((t) => {
      const u = line.dock === i ? 1 - line.remaining / line.dwell : 0;
      const carry = THREE.MathUtils.smoothstep(u, 0.2, 0.45) - THREE.MathUtils.smoothstep(u, 0.65, 0.9);
      const drop = Math.max(0, 1 - Math.abs(0.55 - u) * 10);
      const y =
        1.94 +
        3.8 * (THREE.MathUtils.smoothstep(u, 0.01, 0.2) - THREE.MathUtils.smoothstep(u, 0.89, 1)) -
        2.96 * drop;
      bucket.group.position.copy(at).addScaledVector(right, side * 7.5 * (1 - carry));
      bucket.group.position.y += y;
      bucket.group.rotation.z = 0.055 * Math.sin(t * 3) + drop * (depot === i ? 1.47 : 0.13);
      rope.group.position.copy(bucket.group.position);
      rope.group.scale.y = 7.14 - y;
    });
  }
  let load = 0.25;
  line.animate = (t, dt, player) => {
    for (const { i, group, wheels } of cars) {
      const d = line.distance + i * 7;
      path.sample(d, group.position);
      const delta = path.sample(d + 2).sub(path.sample(d - 2));
      group.rotation.set(-Math.atan2(delta.y, Math.hypot(delta.x, delta.z)), yaw, 0, 'YXZ');
      for (const wheel of wheels) wheel.rotation.x = d / 0.53;
    }
    for (const move of hoists) move(t);
    if (line.dock !== -1 && line.remaining < line.dwell * 0.49)
      load = THREE.MathUtils.damp(load, line.dock === depot ? 1 : 0.16, 3.4, dt);
    cargo.group.scale.y = load;
    lamp.intensity = player.distanceToSquared(line.position) < 160 ** 2 ? 245 : 0;
  };
}

function lift(ctx, line) {
  const { root, base, trim, gem, add } = ctx;
  const c = body(root),
    vine = line.kind === 'basket',
    magic = line.kind === 'halo',
    heat = line.kind === 'heat';
  const low = line.stops[0].pos.y,
    high = line.stops.at(-1).pos.y;
  const { x, z } = line.position;
  const r = 2.89;
  if (!magic)
    for (const s of [-1, 1]) {
      add(
        'column',
        vine ? 'green' : 'metal',
        vine ? 0x487745 : base,
        x + s * 3.41,
        (high + low) / 2 + 3,
        z,
        vine ? 0.22 : 0.66,
        high - low + 10,
        vine ? 0.22 : 0.66
      );
      add('block', 'glow', gem, x + s * 3.29, (high + low) / 2 + 3, z + 0.47, 0.12, high - low + 7, 0.12);
      add('gem', 'jewel', gem, x + s * 3.41, high + 9, z, 1.2, 3.6, 1.2);
    }
  if (!magic) add('block', 'metal', trim, x, high + 6.9, z, 8.6, 0.8, 1.14);
  c.add('plate', 'stone', base, 0, -0.43, 0, r, 0.84, r);
  c.add('plate', 'metal', trim, 0, -0.36, 0, r + 0.08, 0.16, r + 0.08);
  const halo = body(c.group);
  for (let j = 0; j < 24; j++) {
    const a = (j * tau) / 24,
      u = Math.sin(a),
      v = Math.cos(a);
    if (v < 0.76) {
      c.add(
        'column',
        vine ? 'stone' : 'metal',
        trim,
        u * r,
        0.66,
        v * r,
        vine ? 0.23 : 0.093,
        1.37,
        vine ? 0.23 : 0.093
      );
      for (let k = 0; k < (vine ? 4 : 1); k++)
        c.add(
          'block',
          vine ? 'stone' : 'metal',
          k % 2 ? base : trim,
          u * r,
          1.27 - k * 0.29,
          v * r,
          0.84,
          0.14,
          0.14,
          0,
          0,
          a
        );
    }
    if (j % 2 === 0)
      halo.add(
        vine ? 'leaf' : 'gem',
        j % 4 ? 'glow' : 'jewel',
        gem,
        u * 2.61,
        -1,
        v * 2.61,
        0.26,
        0.79,
        0.32,
        0,
        0.5,
        a
      );
  }
  for (let j = 0; j < 3; j++)
    halo.add(
      'ring',
      'glow',
      gem,
      0,
      -0.74 - 0.49 * j,
      0,
      2.51 - j * 0.52,
      2.51 - j * 0.52,
      0.81,
      0,
      Math.PI / 2
    );
  halo.finish();
  if (vine)
    for (let j = -2; j <= 2; j++)
      c.add('orb', 'light', j % 2 ? 0xf79b33 : 0xb6ce4c, 0.43 * j, 0.36, -1.84, 0.37, 0.36, 0.37);
  c.finish();
  const cable = body(root);
  if (!magic)
    for (const s of [-1, 1])
      cable.add(
        'column',
        vine ? 'green' : heat ? 'glow' : 'metal',
        vine ? 0x456a39 : heat ? gem : trim,
        s * 2.81,
        0.5,
        0,
        0.13,
        1,
        0.13
      );
  cable.finish();
  line.animate = (t) => {
    c.group.position.copy(line.position);
    halo.group.rotation.y = t * (magic ? 1.25 : 0.43);
    cable.group.position.copy(line.position);
    cable.group.scale.y = high + 6.92 - line.position.y;
    if (heat) halo.group.position.y = 0.34 * Math.sin(t * 6);
  };
}

function seaMount(ctx, line) {
  const c = body(ctx.root);
  let animal;
  if (line.kind === 'turtle') {
    animal = swimmer(['Huyền Quy', 0x168979, 7.4, 0.265], 13);
    animal.mesh.position.y = -2.67;
    c.group.add(animal.mesh);
    c.add('plate', 'metal', gold, 0, -0.48, 0, 2.7, 0.34, 2.7);
    for (const s of [-1, 1]) c.add('ring', 'metal', gold, s * 2, -0.2, 0, 0.61, 1.05, 1.2, 0, 0, Math.PI / 2);
  } else {
    const skin = new THREE.Mesh(
      new THREE.SphereGeometry(3.12, 36, 24),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        vertexShader: `varying float rim; void main(){vec4 p=modelViewMatrix*vec4(position,1.);
       rim=1.-abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz)));gl_Position=projectionMatrix*p;}`,
        fragmentShader: `varying float rim; void main(){gl_FragColor=vec4(mix(vec3(.21,.8,1.),vec3(.99,.73,1.),rim),.044+.72*pow(rim,2.));}`
      })
    );
    skin.position.y = 0.7;
    c.group.add(skin);
    for (let j = 0; j < 20; j++) {
      const a = (j * tau) / 20;
      c.add('orb', 'light', ivory, 2.58 * Math.cos(a), -0.88, 2.58 * Math.sin(a), 0.13, 0.16, 0.13);
    }
  }
  c.add('ring', 'glow', ctx.gem, 0, -0.25, 0, 2.43, 2.43, 0.73, 0, Math.PI / 2);
  c.finish();
  line.animate = (t, dt) => {
    c.group.position.copy(line.position);
    const delta = line.path
      .sample(line.distance + 1)
      .sub(line.path.sample(line.distance - 1))
      .multiplyScalar(line.dir);
    const turn = Math.atan2(delta.x, delta.z) - c.group.rotation.y;
    c.group.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(1, dt * 3);
    line.yaw = c.group.rotation.y;
    if (animal) {
      animal.fins.forEach((fin, i) => (fin.rotation.z = (i ? 1 : -1) * (0.52 * Math.sin(t * 2) - 0.22)));
      animal.mesh.rotation.z = Math.sin(t * 2) * 0.035;
    } else c.group.scale.y = 1 + Math.sin(t * 3) * 0.044;
  };
}

export function buildCarriers(ctx) {
  for (const line of ctx.transit.lines) {
    line.stops.forEach((s, i) => station(ctx, line, s, i));
    if (['rail', 'thermal'].includes(line.kind)) train(ctx, line);
    else if (ctx.id === 'thuy') seaMount(ctx, line);
    else lift(ctx, line);
    line.animate(0, 0, new THREE.Vector3());
  }
}
