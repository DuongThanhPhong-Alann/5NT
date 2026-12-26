import * as THREE from 'three';
import { batchRigid } from '../graphics/sceneTools.js';

const TAU = Math.PI * 2;
function enamel(color, metalness, glow) {
  return new THREE.MeshStandardMaterial({
    color,
    metalness,
    roughness: 0.28,
    emissive: color,
    emissiveIntensity: glow,
    side: THREE.DoubleSide
  });
}
function part(parent, geo, mat, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}
function thread(parent, mat, r, path) {
  const curve = new THREE.CatmullRomCurve3(path.map((p) => new THREE.Vector3(...p)));
  return part(parent, new THREE.TubeGeometry(curve, Math.max(path.length * 2, 12), r, 6, false), mat);
}
// A folded, tapered lamina. The spine is raised and each edge turns up at the tip.
export function petal(group, mat, edge, xyz, angle, length, width, bend = 0, tilt = 0) {
  const pivot = new THREE.Group();
  pivot.position.set(...xyz);
  pivot.rotation.set(tilt, 0, angle, 'ZXY');
  group.add(pivot);
  const pos = [],
    indices = [],
    rib = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12,
      w = width * Math.sin(Math.PI * t) ** 0.77;
    const x = bend * (Math.sin(Math.PI * t) - t * 0.27),
      y = length * t,
      z = width * (0.62 * Math.sin(Math.PI * t) + 0.4 * t * t);
    pos.push(x - w, y, z - w * 0.44, x, y, z, x + w, y, z - w * 0.44);
    rib.push([x, y, z + 0.002]);
    for (let j = 0; j < 2 && i < 12; j++) {
      const k = 3 * i + j;
      indices.push(k, k + 1, k + 3, k + 1, k + 4, k + 3);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  part(pivot, geo, mat);
  if (edge) thread(pivot, edge, 0.0037, rib);
}
export function treeRelic(group, tier, gold) {
  const bark = enamel(0x784b26, 0.18, 0.21),
    sap = enamel(0xd7ff6b, 0.24, 0.68),
    moss = enamel(0x47b421, 0.14, 0.37),
    pearl = enamel(0xfff6cd, 0.27, 0.51),
    forest = enamel(0x187554, 0.24, 0.25);
  const sphere = new THREE.SphereGeometry(1, 16, 12);
  function flower(x, y, z, r) {
    for (let i = 0; i < 5; i++)
      petal(group, pearl, null, [x, y, z], (i * TAU) / 5, r, 0.35 * r, 0.008, i % 2 ? 0.37 : 0.18);
    part(group, sphere, gold, x, y, z + 0.017).scale.setScalar(r * 0.28);
  }
  // The intertwined roots enclose a straight palm-width grip.
  for (let k = 0; k < 4; k++) {
    const pts = [];
    for (let i = 0; i <= 52; i++) {
      const u = i / 52,
        y = -0.68 + 2.19 * u,
        a = 4.4 * TAU * u + k * Math.PI * 0.5;
      const r = (0.017 + 0.018 * u) * THREE.MathUtils.smoothstep(Math.abs(y), 0.08, 0.36);
      pts.push([r * Math.cos(a) + 0.015 * Math.sin(y * 8), y, r * Math.sin(a)]);
    }
    thread(group, [bark, gold, bark, moss][k], [0.035, 0.012, 0.023, 0.007][k], pts);
  }
  const coreY = 1.82;
  const size = 0.124 + tier * 0.013;
  const heart = part(
    group,
    new THREE.SphereGeometry(size, 32, 24),
    new THREE.MeshPhysicalMaterial({
      color: 0x60e80e,
      emissive: 0x49cf08,
      emissiveIntensity: 0.53,
      clearcoat: 1,
      roughness: 0.13,
      metalness: 0.12
    }),
    0,
    coreY,
    0
  );
  heart.name = 'ngoc-sinh-khi';
  // Coil a gold filament around the core. Each side has a small white glint
  // so the seed remains readable from a rear or a front camera.
  const halo = [];
  for (let j = 0; j <= 46; j++) {
    const a = (TAU * j) / 46;
    halo.push([
      Math.sin(a) * size * 1.24,
      coreY + size * 0.56 * Math.cos(a + 0.65),
      size * 1.34 * Math.cos(a)
    ]);
  }
  thread(group, sap, 0.006, halo);
  for (const side of [-1, 1]) {
    const glint = part(group, sphere, pearl, side * size * 0.38, coreY + size * 0.66, side * size * 0.64);
    glint.scale.set(0.029, 0.014, 0.026);
    glint.rotation.z = -side * 0.57;
    if (tier >= 4) {
      const crown = [
        [0, 1.37, 0.065],
        [side * 0.224, 1.54, 0.104],
        [side * 0.35, 1.87, -0.011],
        [side * 0.21, 2.169, -0.04],
        [side * 0.113, 2.343, 0.013]
      ];
      thread(group, gold, 0.016, crown);
      thread(
        group,
        moss,
        0.011,
        crown.map(([x, y, z]) => [x * 0.937, y + 0.023, z])
      );
      petal(group, moss, sap, crown.at(-1), side * 0.56, 0.21, 0.044, side * 0.035);
    }
  }
  for (const side of [-1, 1]) {
    const c = side === 1 && tier === 4 ? 1.13 : 1;
    const bow = [
      [0, 1.13, 0.02],
      [side * 0.074, 1.41, 0.05],
      [side * 0.246, 1.63 * c, 0.015],
      [side * 0.304, 1.88 * c, -0.012],
      [side * 0.198, 2.107, 0.008],
      [side * 0.305, 2.28, 0.027]
    ];
    thread(group, bark, 0.043, bow);
    thread(
      group,
      gold,
      0.012,
      bow.map(([x, y, z]) => [x + side * 0.029, y, z + 0.029])
    );
    thread(
      group,
      gold,
      0.009,
      bow.map(([x, y, z]) => [x - side * 0.032, y, z - 0.027])
    );
    thread(group, bark, 0.023, [
      [0, 1.42, -0.03],
      [side * 0.094, 1.58, 0.09],
      [side * 0.283, 1.73, 0.05],
      [side * 0.442, 1.81, 0.01]
    ]);
    for (let j = 0; j < tier + 1; j++) {
      const [x, y, z] = bow[j];
      petal(
        group,
        j % 2 ? forest : moss,
        sap,
        [x, y, z + 0.028],
        -side * (0.5 + (j % 3) * 0.34),
        0.135 + 0.031 * j,
        0.046 + 0.005 * j,
        0.033 * side
      );
    }
    petal(group, moss, sap, [side * 0.275, 2.225, 0.021], -side * 0.51, 0.237, 0.065, -0.043 * side);
    petal(group, forest, sap, [side * 0.303, 1.747, 0.023], -side * 1.08, 0.271, 0.062, 0.057 * side);
    const prong = [
      [side * 0.02, -0.51, 0],
      [side * 0.081, -0.699, 0],
      [0, -0.878, 0]
    ];
    thread(group, gold, 0.014, prong);
    if (tier >= 3) {
      const x = 0.392 * side,
        y = side === 1 ? 1.48 : 1.38;
      thread(group, gold, 0.005, [
        [x, 1.79, 0],
        [x, y + 0.1, 0],
        [x, y, 0]
      ]);
      part(group, sphere, pearl, x, y + 0.066, 0).scale.setScalar(0.028);
      part(group, new THREE.OctahedronGeometry(0.043), moss, x, y - 0.042, 0).scale.y = 1.67;
      flower(side * 0.198, 1.597, 0.103, 0.078);
    }
    for (let j = 0; j < 3; j++)
      petal(
        group,
        sap,
        null,
        [0, 1.7, side * (size - 0.012)],
        (j - 1) * 0.81,
        0.13 + 0.047 * (j === 1),
        0.03,
        0.008,
        side * 0.21
      );
  }
  for (let i = 0; i < 3 + tier; i++) {
    const s = i % 2 ? 1 : -1,
      y = 0.19 + i * 0.167;
    petal(group, moss, sap, [s * 0.03, y, 0.023], -s * 0.91, 0.121, 0.034, 0.017 * s);
    if (i % 2 === 1 && tier > 1) flower(s * 0.06, y, 0.041, 0.048);
  }
  flower(-0.249, 1.8, 0.092, 0.095);
  if (tier === 5) flower(0.226, 2.112, 0.067, 0.126);
  part(group, new THREE.OctahedronGeometry(0.074), moss, 0, -0.716, 0).scale.y = 2.19;
  const ribbon = enamel(0x91ff43, 0.06, 0.66);
  ribbon.transparent = true;
  ribbon.opacity = 0.62;
  ribbon.depthWrite = false;
  const pos = [],
    ind = [],
    edge = [];
  for (let i = 0; i <= 88; i++) {
    const u = i / 88,
      a = TAU * 1.47 * u,
      r = 0.083 + 0.211 * Math.sin(u * Math.PI);
    const x = Math.sin(a) * r,
      y = -0.38 + 1.99 * u,
      z = r * 0.69 * Math.cos(a);
    const w = (tier < 4 ? 0.021 : 0.058) * Math.sin(Math.PI * u) ** 0.84;
    pos.push(x - w, y - w, z, x + w, y + w, z);
    edge.push([x + w, y + w, z]);
    if (i < 88) {
      const k = i * 2;
      ind.push(k, k + 1, k + 2, k + 2, k + 1, k + 3);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(ind);
  g.computeVertexNormals();
  if (tier >= 2) {
    part(group, g, ribbon);
    thread(group, sap, 0.004, edge);
  }
  batchRigid(group);
  return awaken(group, 'moc', tier);
}

// Distinct metalwork and high-tier silhouettes. All dimensions are in the grip frame.
export function inlay(group, id, tier, gold, lit) {
  const silver = enamel(0xe9faff, 0.48, 0.34),
    hot = enamel(0xff5325, 0.21, 0.65),
    ice = enamel(0x33caff, 0.21, 0.51),
    onyx = enamel(0x313446, 0.51, 0.12);
  if (id === 'tho') {
    // Bronze ferrules and a double counter-wound grip beneath the basalt head.
    for (const y of [-0.22, 0.2, 0.68, 1.09]) {
      const collar = part(group, new THREE.CylinderGeometry(0.072, 0.075, 0.047, 10), gold, 0, y);
      part(collar, new THREE.CylinderGeometry(0.078, 0.078, 0.012, 10), lit);
    }
    for (const s of [-1, 1]) {
      const wire = Array.from({ length: 53 }, (_, i) => {
        const a = (TAU * i) / 11,
          r = 0.057 + 0.004 * Math.cos(2 * a);
        return [r * Math.sin(a), 0.18 + i * 0.018, r * Math.cos(a) * s];
      });
      thread(group, gold, 0.007, wire);
      thread(
        group,
        onyx,
        0.011,
        wire.map(([x, y, z]) => [x, y + 0.031, z])
      );
    }
    for (let i = 0; i < tier; i++) {
      const a = (i * TAU) / tier;
      part(
        group,
        new THREE.OctahedronGeometry(0.032),
        lit,
        0.07 * Math.sin(a),
        0.73,
        0.07 * Math.cos(a)
      ).scale.y = 2.43;
    }
  }
  for (const s of [-1, 1])
    for (let i = 0; i < tier; i++) {
      if (id === 'kim') {
        const x = s * (0.107 + i * 0.026),
          y = 0.371 - i * 0.017;
        petal(
          group,
          i % 2 ? silver : gold,
          lit,
          [x, y, 0.047],
          -s * (0.3 + 0.173 * i),
          0.318 + 0.021 * i,
          0.037,
          s * 0.057
        );
        part(group, new THREE.OctahedronGeometry(0.04), lit, s * 0.139, 0.6 + 0.239 * i, 0.01).scale.y = 2.29;
      } else if (id === 'thuy') {
        const a = 1.53 - i * 0.05;
        const w = 0.32 + i * 0.055;
        thread(group, i % 2 ? ice : silver, 0.022, [
          [s * 0.025, a - 0.22, -0.008 * i],
          [s * 0.21, a - 0.014, -0.036],
          [s * w, a + 0.27, 0.01],
          [s * (w - 0.03), a + 0.43, 0.027],
          [s * (w - 0.125), a + 0.43, 0.042],
          [s * (w - 0.138), a + 0.33, 0.049]
        ]);
        if (i === tier - 1) {
          part(group, new THREE.SphereGeometry(0.049, 15, 12), silver, s * (w - 0.138), a + 0.33, 0.049);
          thread(group, gold, 0.012, [
            [s * 0.14, 1.54, 0.02],
            [s * w, 1.8, 0.01],
            [s * 0.385, 2.07, 0.02],
            [s * 0.325, 2.29, 0.012]
          ]);
        }
        petal(
          group,
          i % 2 ? ice : silver,
          gold,
          [0.22 * s, 1.75, -0.01 * i],
          -s * (0.18 + 0.149 * i),
          0.61 - 0.056 * i,
          0.052,
          -s * 0.113
        );
        for (let j = 0; j < 3; j++)
          part(
            group,
            new THREE.SphereGeometry(0.026, 10, 7),
            silver,
            s * (0.057 + 0.023 * j),
            0.45 + i * 0.19 + j * 0.041,
            0.034
          ).scale.y = 1.38;
      } else if (id === 'hoa') {
        const angle = s === 1 ? 0 : Math.PI;
        petal(
          group,
          i % 2 ? hot : gold,
          silver,
          [0.176, s * (0.42 + 0.123 * i), 0.043],
          angle - s * (0.64 - 0.11 * i),
          0.57,
          0.057,
          s * 0.135
        );
        thread(group, hot, 0.007, [
          [0.15, s * 0.18, 0],
          [0.33 + i * 0.05, s * 0.53, 0],
          [0.1, s * (0.81 + i * 0.08), 0]
        ]);
      } else if (id === 'tho') {
        const u = i * 0.14 - 0.28;
        const spike = part(
          group,
          new THREE.OctahedronGeometry(0.136),
          i % 2 ? onyx : gold,
          u,
          1.75,
          s * 0.14
        );
        spike.scale.set(0.63, 1.8 - 0.15 * Math.abs(i - 2), 0.68);
        spike.rotation.z = -u;
        thread(group, lit, 0.014, [
          [u, 1.43, s * 0.368],
          [u + 0.04, 1.58, s * 0.378],
          [u, 1.71, s * 0.32],
          [u + 0.05, 1.89, s * 0.14]
        ]);
      }
    }
}

export function awaken(group, id, tier) {
  const [x, y, color] = {
    kim: [0, 0.42, 0xffcf41],
    moc: [0, 1.82, 0x9dff36],
    thuy: [0, 1.6, 0x5eeaff],
    hoa: [0.22, 0.08, 0xff5c1a],
    tho: [0, 1.5, 0xffb02a]
  }[id];
  const pivot = new THREE.Group();
  pivot.position.set(x, y, 0);
  group.add(pivot);
  const pearl = group.getObjectByName('ngoc-sinh-khi');
  const mat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const motes = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.013), mat, 4 * tier);
  const temp = new THREE.Object3D();
  for (let j = 0; j < motes.count; j++) {
    const a = (TAU * j) / motes.count,
      r = 0.201 + 0.11 * Math.sin(j * 2.315) ** 2;
    temp.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.17 * Math.sin(3 * a));
    temp.rotation.z = a;
    temp.scale.set(0.71, 1.31 + 0.7 * Math.sin(j), 0.62);
    temp.updateMatrix();
    motes.setMatrixAt(j, temp.matrix);
  }
  pivot.add(motes);
  group.userData.tier = tier;
  group.userData.pulse = (time, attack) => {
    if (pearl) pearl.material.emissiveIntensity = 0.48 + 0.17 * Math.cos(time * 2.6) + attack * 0.49;
    pivot.rotation.z = time * 0.89 + attack * 0.74;
    pivot.scale.setScalar(1 + attack * 0.88 + 0.08 * Math.cos(time * 3.7));
    mat.opacity = 0.42 + attack * 0.56 + 0.13 * Math.sin(time * 4);
  };
  return group;
}
