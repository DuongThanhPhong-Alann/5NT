import { shoals, flippers } from './shoals.js';
import * as THREE from 'three';
import { batchRigid } from '../graphics/sceneTools.js';
import { islands, spring } from './realmLayout.js';
import { scenery } from './scenery.js';

const pearl = 0xfff0df,
  coral = [0xe37686, 0xf09855, 0xe1a4d4, 0x9f78d4, 0x85ccdb, 0xe995ac, 0xedc08b];

export function islandSprings(root, waterMaterial, waterways) {
  for (const [cx, cz, size, rise] of islands) {
    const positions = [],
      indices = [],
      uv = [];
    for (let i = 0; i <= 100; i++) {
      const t = i * 0.0104 - 0.16;
      const { offset, level, width } = spring(size, rise, t);
      const z = cz + t * size,
        x = cx + offset;
      if (i % 4 === 0) waterways.push([x, z, width + 3]);
      for (const side of [-1, 1]) positions.push(x + side * (width + 5), level, z);
      uv.push(0, i / 100, 1, i / 100);
      const p = i * 2;
      if (i > 0) indices.push(p - 2, p, p - 1, p - 1, p, p + 1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(indices);
    g.computeVertexNormals();
    root.add(new THREE.Mesh(g, waterMaterial));
  }
}

export function tidalCourt(palace) {
  const batch = scenery(palace),
    { add, beam } = batch.frame();
  for (let i = 0; i < 7; i++) {
    const a = ((i + 0.5) * 2 * Math.PI) / 7,
      x = 49 * Math.sin(a),
      z = 49 * Math.cos(a);
    const h = 47 + 10 * (i % 3),
      col = coral[i];
    add('trunk', 'stone', col, x, h * 0.5, z, 5, h, 5);
    for (let j = 0; j < 13; j++) {
      const b = j * 2.4,
        bx = x + Math.sin(b) * 6,
        bz = z + Math.cos(b) * 6,
        y = h * (0.19 + 0.06 * j);
      beam([x, y - 8, z], [bx, y, bz], 1.54, col);
      beam([bx, y, bz], [bx, y + 5, bz], 1.06, col);
      add('orb', 'jewel', pearl, bx, y + 5, bz, 1.17, 1.17, 1.17);
    }
    add('orb', 'jewel', pearl, x, h + 1, z, 3.5, 4, 3.5);
  }
  // A scalloped gate and nacre throne, open to the central swimming path.
  for (let i = -7; i <= 7; i++) {
    const a = i * 0.19;
    add('orb', 'stone', coral[(i + 7) % 7], Math.sin(a) * 13, 5 + Math.cos(a) * 12, 53, 1.67, 4, 1.3, -a);
    add('orb', 'jewel', pearl, Math.sin(a) * 17, 5 + Math.cos(a) * 16, 53, 0.73, 0.73, 0.73);
    add('orb', 'jewel', coral[(i + 9) % 7], Math.sin(a) * 3, 3 + Math.cos(a) * 3, -9, 0.82, 3.3, 0.7, -a);
  }
  add('plate', 'stone', pearl, 0, 2, -8, 3, 2.4, 3);
  for (const side of [-1, 1]) add('orb', 'jewel', pearl, side * 2.5, 4, -7, 1, 1, 1);
  batch.finish();
}

const fishTypes = [
  ['Cá hề', 0xf97828, 0.62, 0.36],
  ['Cá đuôi gai', 0x295bd4, 1, 0.42],
  ['Cá thần tiên', 0xf7c960, 0.94, 0.62],
  ['Cá bướm', 0xece280, 0.88, 0.53],
  ['Koi', 0xf39173, 1.1, 0.32],
  ['Cá đuối', 0x446d87, 2.3, 0.13],
  ['Cá ngựa', 0xffbc56, 0.53, 0.27],
  ['Cá nóc', 0xa6b435, 0.57, 0.73],
  ['Cá kiếm', 0x4388a4, 2, 0.23],
  ['Cá voi', 0x47677b, 7.8, 0.34],
  ['Cá heo', 0x6487a7, 2.1, 0.27],
  ['Cá mập', 0x475e79, 2.9, 0.28],
  ['Cá đèn lồng', 0x54cfdf, 0.93, 0.32],
  ['Rùa biển', 0x4c8166, 1.32, 0.41],
  ['Mực', 0xbc7899, 0.84, 0.43]
];
export function swimmer([name, color, size, depth], kind) {
  const mesh = new THREE.Group(),
    tail = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.32,
    metalness: 0.15,
    emissive: kind === 12 ? color : 0,
    emissiveIntensity: 0.62
  });
  const pale = new THREE.MeshStandardMaterial({ color: pearl, roughness: 0.34 });
  const eye = new THREE.MeshStandardMaterial({ color: 0x122737, roughness: 0.21 });
  const geo = new THREE.SphereGeometry(1, 16, 9);
  function oval(parent, mat, x, y, z, w, h, d, angle = 0) {
    const o = new THREE.Mesh(geo, mat);
    o.position.set(x, y, z);
    o.scale.set(w, h, d);
    o.rotation.x = angle;
    parent.add(o);
    return o;
  }
  const wide = kind === 13 ? 0.63 : kind === 7 ? 0.63 : kind === 9 ? 0.36 : 0.24;
  oval(mesh, skin, 0, 0, 0, wide, depth, 1);
  oval(mesh, pale, 0, -depth * 0.42, 0.08, wide * 0.85, depth * 0.62, 0.84);
  if (kind === 6) {
    mesh.children[0].rotation.x = -1.06;
    mesh.children[1].rotation.x = -1.06;
    oval(mesh, skin, 0, 0.7, 0.65, 0.22, 0.19, 0.28);
    oval(mesh, skin, 0, 0.67, 1, 0.09, 0.08, 0.34);
  }
  for (let s of [-1, 1]) {
    if (kind !== 13) oval(mesh, eye, s * wide * 0.67, depth * 0.19, 0.711, 0.047, 0.056, 0.06);
    if ([5, 9, 11, 13].includes(kind)) {
      if (kind === 13) {
        oval(mesh, skin, s * 0.48, -0.04, -0.68, 0.17, 0.08, 0.38).rotation.y = -s * 0.61;
        oval(mesh, skin, 0, 0.04, 1, 0.23, 0.19, 0.32);
        oval(mesh, eye, s * 0.147, 0.098, 1.21, 0.045, 0.053, 0.04);
        oval(mesh, pale, s * .157, .117, 1.241, .011, .013, .011);
      }
      if (kind === 9)
        for (let k = 0; k < 6; k++)
          oval(mesh, pale, s * (0.025 + k * 0.027), -0.26 + 0.002 * k * k, 0.24, 0.009, 0.027, 0.514);
      if (kind === 11)
        for (let k = 0; k < 5; k++)
          oval(mesh, eye, s * 0.232, 0, 0.12 - k * 0.065, 0.012, 0.108, 0.013, 0.27);
      if (kind === 5) oval(mesh, skin, s * 0.17, 0.02, 0.88, 0.067, 0.06, 0.29).rotation.y = s * 0.17;
    } else if (kind === 14) {
      for (let n = 0; n < 4; n++) oval(mesh, skin, s * 0.074 * n, 0, -1.18, 0.056, 0.037, 0.59, n * 0.12);
    } else oval(mesh, skin, s * wide, 0.012, -0.14, 0.37, 0.056, 0.18).rotation.y = s * 0.61;
    if (kind <= 4)
      oval(mesh, kind === 1 ? eye : pale, 0, 0, s * 0.35, wide * 0.96, depth * 0.99, 0.105, s * 0.12);
  }
  if (kind === 8 || kind === 10 || kind === 13)
    oval(mesh, skin, 0, -0.02, 1.04, 0.112, 0.085, kind === 8 ? 0.87 : 0.37);
  if (kind === 11 || kind === 10 || kind === 2) oval(mesh, skin, 0, depth, -0.1, 0.065, 0.37, 0.12, -0.56);
  tail.position.z = -0.69;
  if (kind === 5) oval(tail, skin, 0, 0, -0.61, 0.033, 0.033, 0.83);
  else if (kind !== 13 && kind !== 14 && kind !== 6) {
    const flukes = kind === 9 || kind === 10;
    oval(tail, skin, 0, 0, -0.21, 0.112, 0.128, 0.38);
    for (const s of [-1, 1]) {
      const fin = oval(tail, skin, 0, s * 0.18, -0.53, 0.05, 0.32, 0.124, -s * 0.68);
      if (flukes) {
        fin.position.set(s * 0.18, 0, -0.53);
        fin.rotation.set(0, s * 0.68, Math.PI / 2);
      }
    }
  }
  if (kind === 13) {
    for (let i = 0; i < 13; i++) {
      const a = i * 2.4,
        r = Math.sqrt(i / 14) * 0.82;
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.157, 0.188, 0.065, 6), i % 2 ? skin : pale);
      m.position.set(0.66 * r * Math.cos(a), depth * Math.sqrt(1 - r * r), r * Math.sin(a));
      m.rotation.set(0.53 * m.position.z, a, -0.84 * m.position.x, 'ZXY');
      mesh.add(m);
    }
  }
  if ([5, 9, 12].includes(kind)) {
    const glow = new THREE.MeshBasicMaterial({ color: 0x7cffff });
    for (let i = 0; i < 26; i++) {
      const z = 0.8 - (i % 13) * 0.124,
        r = Math.sqrt(1 - z * z);
      oval(mesh, glow, (i < 13 ? 1 : -1) * wide * 0.83 * r, depth * 0.6 * r, z, 0.019, 0.023, 0.031);
    }
  }
  mesh.name = name;
  batchRigid(mesh);
  mesh.add(batchRigid(tail));
  mesh.scale.setScalar(size);
  const fins = [5, 9, 11, 13].includes(kind) ? flippers(mesh, kind, skin) : [];
  return { mesh, tail, fins, vertical: kind === 9 || kind === 10 };
}

// One draw for sparse bubble trails, with a soft rim and a glint facing the sun.
function bubbles(root, height, time) {
  const origin = [],
    phases = [];
  for (let i = 0; i < 42; i++) {
    const x = Math.sin(i * 4.29) * (i < 9 ? 17 : 218),
      z = -220 - (i % 13) * 13;
    for (let j = 0; j < 8; j++) {
      origin.push(x + 0.5 * Math.cos(j), height(x, z) + 0.4, z + 0.45 * Math.sin(j));
      phases.push((j * 0.618 + i * 0.257) % 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(origin, 3));
  geo.setAttribute('phase', new THREE.Float32BufferAttribute(phases, 1));
  geo.computeBoundingSphere();
  geo.boundingSphere.radius += 24;
  const shader = new THREE.ShaderMaterial({
    uniforms: { tide: time },
    depthWrite: false,
    transparent: true,
    vertexShader: `
      attribute float phase;
      uniform float tide;
      varying float alpha;
      void main() {
        float age=fract(phase+tide*(.043+.018*phase));
        vec3 p=position+vec3(sin(phase*31.+tide)*.4,age*22.,sin(phase+tide*.7)*.21);
        vec4 view=modelViewMatrix*vec4(p,1.);
        alpha=smoothstep(0.,.09,age)*(1.-smoothstep(.68,1.,age))*(1.-smoothstep(37.,105.,-view.z));
        gl_PointSize=clamp((74.+100.*phase)/max(.1,-view.z),1.,29.);
        gl_Position=projectionMatrix*view;
      }`,
    fragmentShader: `
      varying float alpha;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float rim=1.-smoothstep(.01,.15,abs(length(p)-.77));
        float glint=1.-smoothstep(.01,.26,length(p+vec2(.4)));
        gl_FragColor=vec4(.81,.98,1.,alpha*(rim*.44+glint*.81));
      }`
  });
  root.add(new THREE.Points(geo, shader));
}

export function buildReef(root, height, animatedObjects, fish, rand, compact, corridors, zones) {
  shoals(root, animatedObjects, compact, zones);
  for (const [kind, cx, cz, y, r, s] of [
    [9, 13, -650, -194, 44, 23],
    [5, -11, -566, -174, 41, 9],
    [11, 73, -694, -190, 62, 6]
  ]) {
    const animal = swimmer(fishTypes[kind], kind);
    animal.mesh.scale.setScalar(s);
    root.add(animal.mesh);
    fish.push({ ...animal, cx, cz, y, r, phase: kind, speed: 5 / r });
  }
  for (let i = 0; i < (compact ? 35 : 83); i++) {
    const kind = i % fishTypes.length,
      animal = swimmer(fishTypes[kind], kind);
    const big = kind >= 8 && kind <= 11,
      cx = big ? Math.sin(i * 1.7) * 208 : Math.sin(i * 3.7) * 220;
    const cz = big ? -450 - (i % 8) * 21 : -238 - (i % 9) * 18;
    const r = big ? 49 : 7 + (i % 15);
    const y = kind === 12 ? -202 : big ? -54 - (i % 7) * 6 : height(cx, cz) + 4 + (i % 18);
    root.add(animal.mesh);
    fish.push({ ...animal, cx, cz, r, y, phase: i * 2.39, speed: (big ? 4.3 : 1.6) / r });
  }
  const batch = scenery(root),
    { add, beam } = batch.frame();
  const caveY = height(-414, -355);
  for (let i = 0; i < 17; i++) {
    const a = (i * Math.PI) / 16;
    add('rock', 'stone', 0x446678, -414 + 28 * Math.cos(a), caveY + 24 * Math.sin(a), -355, 10, 14, 22, a);
  }
  for (let i = 0; i < 128; i++) {
    const x = -414 + rand() * 48 - 24,
      z = -355 + rand() * 41 - 20,
      y = height(x, z);
    add('orb', 'jewel', coral[i % 7], x, y + 0.23, z, 1.15, 0.32, 0.86);
    add('orb', 'jewel', coral[i % 7], x, y + 0.81, z - 0.42, 1.15, 0.21, 0.83, 0.04, 0.91);
    add('orb', 'light', pearl, x, y + 0.57, z, 0.34, 0.34, 0.34);
  }
  for (let i = 0; i < 340; i++) {
    const x = -176 + rand() * 180 - 90,
      z = -351 + rand() * 144 - 72,
      y = height(x, z);
    const col = coral[i % 7],
      r = rand() * 2.7 + 0.47;
    if (corridors.contains(x, z, 6)) continue;
    if (i % 11 === 0) {
      // Cucumber with a line of tubercles in the reef sand.
      for (let j = -4; j <= 4; j++) {
        const dx = 0.17 * j,
          dz = 0.12 * Math.cos(j * 0.5);
        add('orb', 'stone', 0x6f5350, x + dx, y + 0.17, z + dz, 0.22, 0.16, 0.21);
        add('cone', 'stone', 0xad7142, x + dx, y + 0.33, z + dz, 0.056, 0.14, 0.056);
      }
    } else if (i % 4 === 0) {
      for (let j = 0; j < 5; j++) {
        const a = j * Math.PI * 0.4;
        add(
          'orb',
          'stone',
          0xf16543,
          x + 0.32 * Math.sin(a),
          y + 0.12,
          z + 0.32 * Math.cos(a),
          0.149,
          0.12,
          0.47,
          0,
          0,
          a
        );
      }
    } else
      for (let j = -3; j <= 3; j++) {
        const tip = [
          x + Math.sin(j * 0.45) * r,
          y + (1 + Math.cos(j * 0.45)) * r,
          z + Math.sin(j) * r * 0.26
        ];
        beam([x, y, z], tip, 0.11 * r, col);
        add('orb', 'jewel', col, ...tip, r * 0.19, r * 0.27, r * 0.17);
      }
  }
  batch.finish();
  const kelp = new THREE.PlaneGeometry(1, 1, 2, 12);
  kelp.translate(0, 0.5, 0);
  const time = { value: 0 };
  bubbles(root, height, time);
  const weedMat = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.72 });
  weedMat.onBeforeCompile = (shader) => {
    shader.uniforms.tide = time;
    shader.vertexShader =
      'uniform float tide;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      float f=position.y;
      transformed.x *= .7+.24*sin(f*36.);
      transformed.x += f*(sin(tide+f*5.+instanceMatrix[3].x*.14)+.42*sin(13.*f));
      transformed.z += f*.24*cos(tide*.72+f*9.);
    `
      );
  };
  animatedObjects.push({ type: 'wind', windTime: time });
  const bed = new THREE.InstancedMesh(kelp, weedMat, compact ? 950 : 2300),
    d = new THREE.Object3D(),
    tint = new THREE.Color();
  for (let i = 0; i < bed.count; i++) {
    const x = 260 + (rand() - 0.5) * 190,
      z = -505 + (rand() - 0.5) * 180;
    d.position.set(x, height(x, z), z);
    d.scale.set(0.4 + rand() * 1.7, 4 + rand() * 24, 1);
    d.rotation.y = rand() * 6.28;
    d.updateMatrix();
    bed.setMatrixAt(i, d.matrix);
    bed.setColorAt(i, tint.setHex([0x23a087, 0x4b913b, 0x27835c, 0x8da742][i % 4]));
  }
  root.add(bed);
}
