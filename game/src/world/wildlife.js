import * as THREE from 'three';
import { batchRigid } from '../graphics/sceneTools.js';

// Build each animal in body lengths, then scale its entire skeleton once.
export function mammal(species, coat, feet, scale = 1) {
  const mesh = new THREE.Group(),
    neck = new THREE.Group(),
    tail = new THREE.Group(),
    legs = [];
  const heavy = /elephant|rhinoceros|yak|musk_ox|bear|boar/.test(species);
  const feline = /leopard|lynx|lion/.test(species);
  const hunter = feline || /fox|wolf|hyena|bear/.test(species);
  const rabbit = /rabbit|hare|marmot|squirrel|meerkat/.test(species);
  const reptile = /lizard|newt|tortoise/.test(species);
  const tall = species === 'giraffe',
    horse = /horse|zebra/.test(species);
  const height = reptile ? 0.31 : rabbit ? 0.48 : heavy ? 0.98 : hunter ? 0.75 : tall ? 1.53 : 0.98;
  const girth = heavy ? 0.51 : reptile ? 0.21 : hunter ? 0.275 : 0.328;
  const length = rabbit ? 0.48 : heavy ? 0.96 : 0.82;
  const neckH = tall ? 1.86 : reptile ? 0.02 : hunter ? 0.21 : rabbit ? 0.3 : heavy ? 0.43 : horse ? 0.84 : 0.68;
  const bone = 0xdccaa5,
    ink = 0x241e1b,
    fur = new THREE.Color(coat);
  const pale = fur.clone().lerp(new THREE.Color(0xffe6ba), 0.36).getHex();
  const dark = fur.clone().multiplyScalar(0.37).getHex();
  const mat = new Map();
  function part(parent, g, color, x, y, z) {
    if (!mat.has(color)) mat.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.85 }));
    const m = new THREE.Mesh(g, mat.get(color));
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  function oval(parent, col, x, y, z, w, h, l, pitch = 0, roll = 0) {
    const piece = part(parent, new THREE.SphereGeometry(1, 12, 8), col, x, y, z);
    piece.scale.set(w, h, l);
    piece.rotation.set(pitch, 0, roll);
    return piece;
  }
  function limb(parent, col, a, b, r1, r2) {
    const start = new THREE.Vector3(...a),
      end = new THREE.Vector3(...b),
      dir = end.clone().sub(start);
    const m = part(
      parent,
      new THREE.CylinderGeometry(r2, r1, dir.length(), 9),
      col,
      ...start.lerp(end, 0.5).toArray()
    );
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  }
  function arc(parent, col, r, ...points) {
    const path = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    return part(parent, new THREE.TubeGeometry(path, 14, r, 7, false), col, 0, 0, 0);
  }

  const body = oval(mesh, coat, 0, height, 0, girth, girth * 1.15, length);
  // Paint pelage on the curved skin, including irregular rosettes and zebra stripes.
  const colors = [],
    tint = new THREE.Color(),
    belly = new THREE.Color(pale);
  const patterned = tall || /leopard|hyena|lynx|zebra/.test(species);
  if (patterned) {
    const detailed = new THREE.SphereGeometry(1, 56, 32);
    body.geometry = detailed;
  }
  const pts = body.geometry.attributes.position;
  for (let i = 0; i < pts.count; i++) {
    const y = pts.getY(i),
      z = pts.getZ(i);
    const d = Math.sin(z * 20 + y * 3) * Math.cos(y * 10 + z * 4);
    tint
      .copy(fur)
      .multiplyScalar(0.9 + 0.2 * y)
      .lerp(belly, Math.max(0, -y - 0.24));
    if (
      patterned &&
      (species === 'zebra' ? Math.sin(27 * z + y * 2 + Math.sin(y * 5 + z * 7)) > 0 : Math.abs(d) > 0.45)
    )
      tint.setHex(tall ? 0x88532d : ink);
    colors.push(...tint.toArray());
  }
  body.geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  body.material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.91 });
  if (/camel|yak|bear|hyena/.test(species))
    oval(mesh, coat, 0, height + girth * 0.77, -0.05, girth * 0.76, 0.33, 0.43);
  if (/tortoise/.test(species)) oval(mesh, dark, 0, height + 0.18, 0, 0.56, 0.32, 0.74);
  if (/sheep|musk_ox|yak/.test(species))
    for (let i = 0; i < 14; i++)
      oval(mesh, coat, (i % 2 ? 1 : -1) * girth * 0.68, height - 0.04, ((i % 7) - 3) * 0.16, 0.17, 0.34, 0.23);
  neck.position.set(0, height + 0.08, length * 0.54);
  mesh.add(neck);
  const reach = hunter || reptile ? 0.49 : 0.36;
  limb(neck, coat, [0, 0, 0], [0, neckH, reach], girth * 0.81, heavy ? 0.25 : 0.13);
  if (horse) limb(neck, dark, [0, 0.22, -0.08], [0, neckH + 0.1, reach - 0.12], 0.14, 0.075);
  const size = heavy ? 1.32 : 1;
  oval(neck, coat, 0, neckH, reach + 0.05, 0.193 * size, 0.21 * size, 0.272 * size);
  oval(
    neck,
    pale,
    0,
    neckH - 0.082,
    reach + 0.224,
    0.133 * size,
    0.121 * size,
    horse ? 0.285 : 0.175,
    horse ? 0.36 : 0.08
  );
  oval(neck, ink, 0, neckH - 0.081, reach + (horse ? 0.45 : 0.378), 0.09, 0.055, 0.057);
  for (const side of [-1, 1]) {
    oval(neck, ink, side * 0.154 * size, neckH + 0.041, reach + 0.184, 0.035, 0.044, 0.045);
    oval(neck, 0xf8ebd8, side * 0.18 * size, neckH + 0.055, reach + 0.203, 0.01, 0.012, 0.012);
    if (!reptile) {
      const ear =
        species === 'desert_fox' ? 0.24 : rabbit ? 0.32 : species === 'elephant' ? 0.42 : hunter ? 0.12 : 0.155;
      oval(
        neck,
        coat,
        side * (species === 'elephant' ? 0.33 : 0.161),
        neckH + (species === 'elephant' ? 0 : 0.155),
        reach - 0.054,
        species === 'elephant' ? 0.31 : 0.078,
        ear,
        0.065,
        -0.22,
        -side * 0.54
      );
      oval(neck, dark, side * 0.18, neckH + 0.205, reach - 0.012, 0.04, ear * 0.71, 0.031, -0.22, -side * 0.54);
    }
    if (/deer|antelope/.test(species)) {
      arc(
        neck,
        bone,
        0.034,
        [side * 0.1, neckH + 0.12, reach],
        [side * 0.27, neckH + 0.43, reach - 0.18],
        [side * 0.42, neckH + 0.73, reach - 0.04]
      );
      for (let j = 0; j < 3; j++)
        limb(
          neck,
          bone,
          [side * (0.17 + 0.08 * j), neckH + 0.27 + j * 0.14, reach - 0.13],
          [side * (0.21 + j * 0.12), neckH + 0.49 + j * 0.13, reach + 0.04],
          0.03,
          0.004
        );
    } else if (/goat|ibex|sheep|yak|musk_ox|giraffe/.test(species)) {
      const curl = /sheep|ibex/.test(species);
      arc(
        neck,
        bone,
        tall ? 0.036 : 0.06,
        [side * 0.104, neckH + 0.125, reach],
        [side * 0.22, neckH + 0.31, reach - 0.06],
        [side * 0.32, neckH + (curl ? 0.23 : 0.45), reach - 0.23],
        [side * 0.35, neckH + (curl ? 0.065 : 0.51), reach - (curl ? 0.05 : 0.29)]
      );
    }
    if (species === 'elephant')
      limb(neck, bone, [side * 0.18, neckH - 0.08, 0.48], [side * 0.24, neckH - 0.38, 0.97], 0.081, 0.005);
  }
  if (species === 'elephant')
    arc(neck, coat, 0.11, [0, neckH, 0.58], [0, neckH - 0.42, 0.84], [0, -0.67, 0.88], [0, -0.54, 1.05]);
  if (species === 'rhinoceros') limb(neck, bone, [0, neckH, 0.63], [0, neckH + 0.46, 0.75], 0.11, 0.002);
  if (species === 'lion') oval(neck, dark, 0, neckH - 0.04, reach - 0.1, 0.35, 0.4, 0.21);
  for (const side of [-1, 1])
    for (const front of [1, -1]) {
      const leg = new THREE.Group(),
        knee = new THREE.Group();
      leg.position.set(side * girth * 0.66, height, front * length * 0.58);
      const r = heavy ? 0.151 : reptile ? 0.047 : 0.088,
        bend = heavy ? 0 : front === 1 ? 0.029 : -0.105;
      oval(leg, coat, 0, -height * 0.11, 0, r * 1.4, height * 0.32, r * 1.84);
      limb(leg, coat, [0, -0.04, 0], [0, -height * 0.52, bend], r * 1.1, r * 0.72);
      knee.position.set(0, -height * 0.52, bend);
      limb(knee, feet, [0, 0, 0], [0, -height * 0.43, -bend], r * 0.71, r * 0.59);
      oval(knee, hunter ? feet : ink, 0, -height * 0.43, -bend + 0.036, r * 0.94, 0.069, r * 1.48);
      leg.add(knee);
      batchRigid(knee);
      batchRigid(leg, [knee]);
      legs.push(leg);
      leg.userData.knee = knee;
      mesh.add(leg);
    }
  mesh.add(tail);
  tail.position.set(0, height + 0.04, -length * 0.86);
  if (/fox|squirrel/.test(species)) {
    const bend = species === 'squirrel' ? 1 : -1;
    oval(tail, coat, 0, 0.12 * bend, -0.39, 0.135, 0.155, 0.51, 0.32 * bend);
    oval(tail, pale, 0, 0.25 * bend, -0.77, 0.105, 0.115, 0.195, 0.32 * bend);
  } else if (rabbit) oval(tail, pale, 0, 0.04, -0.06, 0.115, 0.12, 0.12);
  else
    arc(
      tail,
      horse ? dark : coat,
      horse ? 0.103 : 0.045,
      [0, 0, 0],
      [0, 0.07, -0.14],
      [0, -0.18, -0.3],
      [0.06, reptile ? -0.14 : -height * 0.59, reptile ? -1.1 : feline ? -0.77 : -0.4]
    );
  batchRigid(neck);
  batchRigid(mesh, [neck, tail, ...legs]);
  mesh.scale.setScalar(scale * (rabbit ? 0.65 : heavy ? 1.22 : tall ? 1.43 : 1));
  mesh.name = species;
  return { mesh, neck, tail, legs, grazes: !hunter && !reptile && !heavy };
}

export function birdWing(side, scale, mat) {
  const pivot = new THREE.Group();
  pivot.position.set(side * 0.125 * scale, 0.048 * scale, 0.045 * scale);
  const points = [];
  for (let j = 0; j < 13; j++) {
    const u = j / 13,
      x = 0.83 * u,
      y = 0.14 * Math.sin(u * 3.1);
    const front = 0.135 - 0.21 * u * u,
      back = -0.23 - 0.14 * u;
    const tip = x + 0.16 + u ** 3 * 0.19;
    points.push(
      x,
      y,
      front,
      x + 0.075,
      y,
      front - 0.018,
      tip,
      y - 0.07,
      back,
      x,
      y,
      front,
      tip,
      y - 0.07,
      back,
      x + 0.05,
      y - 0.045,
      back + 0.03
    );
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geo.computeVertexNormals();
  const feathers = new THREE.Mesh(geo, mat);
  feathers.scale.set(side * scale, scale, scale);
  pivot.add(feathers);
  return pivot;
}
