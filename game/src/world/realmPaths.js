import * as THREE from 'three';

// One terrain profile for the mesh and physics. Sample the shoulders as well
// as the centre, then propagate steep rises backwards and forwards.
export function gradePass(points, height, width, grade = 0.46, clearance = 3) {
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]);
  const path = points.map(([x, y, z], i) => {
    const a = points[Math.max(0, i - 1)],
      b = points[Math.min(points.length - 1, i + 1)];
    const nx = (b[2] - a[2]) / dist(a, b),
      nz = (a[0] - b[0]) / dist(a, b);
    const margin = Math.min(clearance, 0.18 + 0.6 * Math.min(i, points.length - i - 1));
    for (let s = -0.5; s <= 0.5; s += 0.125)
      y = Math.max(y, height(x + nx * width * s, z + nz * width * s) + margin);
    return [x, y, z];
  });
  // In a coarse terrain mesh a triangle edge may peak between two road
  // sections. Keep the approach lip low and lift the inner section first.
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1],
      b = path[i],
      len = dist(a, b);
    if (!len) continue;
    const nx = (b[2] - a[2]) / len,
      nz = (a[0] - b[0]) / len;
    const count = Math.max(4, Math.ceil(len / 1.25));
    for (let j = 1; j < count; j++) {
      const u = j / count;
      for (const s of [-0.5, -0.25, 0, 0.25, 0.5]) {
        const x = THREE.MathUtils.lerp(a[0], b[0], u) + nx * width * s;
        const z = THREE.MathUtils.lerp(a[2], b[2], u) + nz * width * s;
        const raise = height(x, z) + 0.13 - THREE.MathUtils.lerp(a[1], b[1], u);
        if (raise <= 0) continue;
        if (i === 1 && u > 0.12) b[1] += raise / u;
        else if (i === path.length - 1 && u < 0.88) a[1] += raise / (1 - u);
        else {
          a[1] += raise;
          b[1] += raise;
        }
      }
    }
  }
  function limit(a, b) {
    b[1] = Math.max(b[1], a[1] - grade * dist(a, b));
  }
  for (let i = 1; i < path.length; i++) limit(path[i - 1], path[i]);
  for (let i = path.length - 1; i > 0; i--) limit(path[i], path[i - 1]);
  return path;
}
export function mountainPass(height) {
  const path = [];
  for (let i = 0; i <= 1000; i++) {
    const t = i / 1000,
      a = t * Math.PI * 4,
      r = 300 + t * 620;
    const x = Math.sin(a) * r,
      z = -1580 + Math.cos(a) * r;
    path.push([x, Math.max(height(x, z) + 26, height(0, -1580) + 31 - 2400 * t), z]);
  }
  // The final tangent stays on a viaduct over the steep toe of the mountain.
  // The lower end lands on the approach tiles north of the village.
  for (let i = 1; i <= 104; i++) {
    const t = i / 104,
      z = -660 + 520 * t;
    path.push([0, height(0, z) + 0.12 + 26 * (1 - THREE.MathUtils.smoothstep(t, 0.64, 1)), z]);
  }
  const pass = gradePass(path, height, 19, 0.52, 4);
  // Flat aprons keep a crossing deck from acting like a step in the
  // uphill direction. Regrade the approaches on either side of every stop.
  for (const i of [0, 125, 375, 625, 875, 1000]) {
    const apron = pass.slice(Math.max(0, i - 3), i + 4);
    const y = Math.max(...apron.map((p) => p[1]));
    for (const pt of apron) pt[1] = y;
  }
  return gradePass(pass, height, 19, 0.52, 4);
}

// A grid makes exclusions inexpensive even for a kilometre-long curved road.
export function corridorGrid() {
  const bins = new Map();
  const key = (i, j) => i * 4096 + j;
  function reserve(x, z, r) {
    for (let i = Math.floor((x - r) / 64); i <= Math.floor((x + r) / 64); i++)
      for (let j = Math.floor((z - r) / 64); j <= Math.floor((z + r) / 64); j++) {
        const k = key(i, j);
        if (!bins.has(k)) bins.set(k, []);
        bins.get(k).push({ x, z, r });
      }
  }
  function contains(x, z, r = 0) {
    for (let i = Math.floor((x - r) / 64); i <= Math.floor((x + r) / 64); i++)
      for (let j = Math.floor((z - r) / 64); j <= Math.floor((z + r) / 64); j++) {
        const list = bins.get(key(i, j));
        if (list) for (const p of list) if ((x - p.x) ** 2 + (z - p.z) ** 2 < (p.r + r) ** 2) return true;
      }
    return false;
  }
  return { reserve, contains };
}

export const mouth = { x: -740, z: -820, y: 16 };
export const squares = {
  kim: [-105, -64, 5],
  moc: [-137, -54, 6],
  hoa: [-104, -58, 3],
  tho: [-740, -1370, -142],
  thuy: [-221, -295, -159]
};
export const groveStream = [
  [-2100, -2100],
  [-1850, -1550],
  [-1300, -900],
  [-600, -500],
  [-300, -330],
  [450, -500],
  [1120, -950],
  [1500, -1250],
  [2050, -700],
  [2180, 250],
  [1850, 1050],
  [1550, 1750],
  [900, 2250]
];
export function landforms(id) {
  const smooth = THREE.MathUtils.smoothstep;
  const [cx, cz, level] = squares[id];
  const river =
    id === 'moc'
      ? new THREE.CatmullRomCurve3(groveStream.map(([x, z]) => new THREE.Vector3(x, 0, z))).getPoints(125)
      : [];
  return (x, z, y) => {
    if (id === 'tho') {
      const d = Math.max(Math.abs(x - mouth.x) - 35, Math.abs(z - mouth.z + 45) - 110);
      return THREE.MathUtils.lerp(mouth.y, y, smooth(d, 0, 88));
    }
    if (id === 'hoa' && z > -710 && z < -280) {
      const trench = Math.max(Math.abs(x+109)-24, Math.abs(z+502)-161);
      y = THREE.MathUtils.lerp(-36, y, smooth(trench, 0, 34));
    }
    if (id === 'hoa' && z < -710 && z > -1440 && Math.abs(x) < 120) {
      // The citadel road passes through a notch in the southern crater rim.
      const t = THREE.MathUtils.clamp((z + 1360) / 640, 0, 1);
      const pass = 681 * (1 - t) + 8;
      const weight = smooth(z, -1440, -1380) * (1 - smooth(Math.abs(x), 45, 115));
      y = THREE.MathUtils.lerp(y, pass, weight);
    }
    if (id === 'moc') {
      // Protect the central roots, irrigated terraces and banks before adding
      // ridged hills with smaller gullies between the watersheds.
      let relief = smooth(Math.hypot(x, z + 250), 405, 1120);
      relief *=
        smooth(Math.hypot(x - 1450, z - 1450), 735, 1110) * smooth(Math.hypot(x - 1320, z + 1250), 640, 975);
      if (relief > 0 && Math.abs(x) < 2580 && Math.abs(z) < 2700) {
        let d = Infinity;
        for (const p of river) d = Math.min(d, (x - p.x) ** 2 + (z - p.z) ** 2);
        relief *= smooth(Math.sqrt(d), 155, 490);
      }
      const ridge = Math.sin(0.0036 * x + Math.cos(0.004 * z)) * Math.cos(0.0045 * z + x * 0.0012);
      y +=
        relief *
        (185 * (0.57 + 0.53 * ridge) ** 2 +
          21 * Math.sin(x * 0.012 + 0.7 * Math.sin(z * 0.021)) * Math.cos(z * 0.018) +
          38 * Math.sin(0.002 * z - x * 0.0029) +
          116 * smooth(Math.hypot(x, z), 2450, 4020));
    }
    if (id === 'thuy') {
      const channel = Math.max(Math.abs(x) - 254, Math.abs(z + 295) - 18);
      y = THREE.MathUtils.lerp(-159, y, smooth(channel, 0, 24));
      const east = Math.hypot(x - 221, z + 295);
      y = THREE.MathUtils.lerp(-159, y, smooth(east, 50, 87));
    }
    const d = Math.max(Math.abs(x - cx) - 42, Math.abs(z - cz) - 37);
    return THREE.MathUtils.lerp(level, y, smooth(d, 0, id === 'thuy' ? 21 : 32));
  };
}

// The surface remains playable directly above the nave. Only the open stair
// interrupts it. The rest of the vault switches layers below the rock shelf.
export function vaultLevel(x, z, y) {
  const dx = Math.abs(x - mouth.x),
    d = mouth.z - z;
  if (dx <= 9 && d >= 0 && d <= 195 && (d <= 54 || y < 0)) return mouth.y - d * 0.51;
  if (dx < 455 && d >= 194 && d < 930 && y < -36) return -274;
  return null;
}
