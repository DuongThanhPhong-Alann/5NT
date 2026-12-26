import * as THREE from 'three';
import { scenery } from './scenery.js';
import { gradePass, mountainPass } from './realmPaths.js';

// The same cross sections define the deck, parapets and walkable surface.
// Interpolate only within the rotated ribbon so crossing underneath remains possible.
export function buildCauseways(root, physics, height, id, corridors, routes) {
  const pieces = scenery(root),
    { add, beam } = pieces.frame();
  const [stone, trim, light] = {
    kim: [0x828891, 0xb8a380, 0x8ad5e8],
    hoa: [0x352931, 0x622f30, 0xff7235],
    tho: [0xbe855a, 0xe1be8b, 0xffcf84],
    moc: [0x654328, 0xb59763, 0xc4e591]
  }[id];
  const positions = [],
    colors = [],
    tint = new THREE.Color();
  function face(a, b, c, d, col) {
    tint.setHex(col);
    for (const p of [a, b, c, b, d, c]) {
      positions.push(...p);
      colors.push(tint.r, tint.g, tint.b);
    }
  }
  function connect(points, width, suspended = false, openings = []) {
    routes.push({ points, width });
    for (const [x, , z] of points) corridors.reserve(x, z, width * 0.6 + 4);
    let prev;
    for (let i = 0; i < points.length; i++) {
      const [x, y, z] = points[i],
        [ax, , az] = points[Math.max(0, i - 1)],
        [bx, , bz] = points[Math.min(points.length - 1, i + 1)];
      const length = Math.hypot(bx - ax, bz - az),
        nx = (bz - az) / length,
        nz = (ax - bx) / length;
      const side = (k, h = 0) => [x + k * nx * width * 0.5, y + h, z + k * nz * width * 0.5];
      const thickness = suspended ? 0.55 : 2.6,
        parapet = suspended ? 1.4 : 2.1;
      const row = [side(-1), side(1), side(-1, -thickness), side(1, -thickness)];
      if (prev) {
        face(prev[0], prev[1], row[0], row[1], i % 5 ? stone : trim);
        face(prev[2], prev[3], row[2], row[3], stone);
        for (let j = 0; j < 2; j++) {
          face(prev[j], prev[j + 2], row[j], row[j + 2], stone);
          const from = prev[j].slice(),
            to = row[j].slice();
          from[1] += parapet;
          to[1] += parapet;
          if (openings.some((stop) => Math.abs(stop - i) <= 2)) continue;
          beam(from, to, suspended ? 0.13 : 0.43, trim, id === 'kim' ? 'metal' : 'stone');
          if (i % 3 === 0) {
            beam(row[j], to, suspended ? 0.18 : 0.61, stone);
            add('gem', 'jewel', light, to[0], to[1] + 0.48, to[2], 0.54, 1, 0.54);
          }
        }
        physics.addDeck(points[i - 1], points[i], width);
      }
      if (!suspended && i % 9 === 3) {
        const depth = y - height(x, z);
        if (depth > 2) {
          add('column', 'stone', stone, x, y - depth * 0.5 - 2, z, width * 0.32, depth + 3, width * 0.32);
          add('plate', 'stone', trim, x, y - 3, z, width * 0.46, 2, width * 0.46);
        }
      }
      prev = row;
    }
  }
  function road(path, width, startHeight = null, suspended = false) {
    const line = new THREE.CatmullRomCurve3(path.map(([x, z]) => new THREE.Vector3(x, 0, z)));
    const sections = Math.ceil(line.getLength() / 10);
    const points = line.getSpacedPoints(sections).map(({ x, z }, i) => {
      const t = i / sections;
      let y = height(x, z) + 0.15 + Math.sin(Math.PI * t) * (suspended ? 3 : 10);
      if (startHeight !== null)
        y = THREE.MathUtils.lerp(startHeight, y, THREE.MathUtils.smoothstep(t, 0, 0.15));
      return [x, y, z];
    });
    const grade = id === 'hoa' ? 1.23 : 0.52;
    connect(gradePass(points, height, width, grade, id === 'hoa' ? 4 : 2.5), width, suspended);
  }
  if (id === 'kim') {
    const pass = mountainPass(height);
    connect(pass.slice(0, 1001), 19, false, [0, 125, 375, 625, 875, 1000]);
    connect(pass.slice(1000), 19, false, [0, 104]);
    road(
      [
        [-1560, -1040],
        [-1120, -1140],
        [-690, -1240]
      ],
      22
    );
    road(
      [
        [750, -730],
        [920, -750],
        [1120, -780]
      ],
      12,
      null,
      true
    );
    road(
      [
        [35, 58],
        [195, 175],
        [375, 245]
      ],
      16
    );
    road(
      [
        [-890, 1050],
        [-680, 1130],
        [-480, 1210]
      ],
      24
    );
  } else if (id === 'hoa') {
    road(
      [
        [0, -1370],
        [0, -1160],
        [0, -660],
        [0, -345],
        [27, -232],
        [0, -160]
      ],
      28,
      height(0, -1550) + 61
    );
    road(
      [
        [0, 250],
        [-620, 420],
        [-1860, 480]
      ],
      26
    );
    road(
      [
        [0, 250],
        [650, 810],
        [1950, 1780]
      ],
      26
    );
  } else if (id === 'tho') {
    road(
      [
        [1650, -1200],
        [1800, -1050],
        [1490, -600],
        [1180, -190],
        [760, 210],
        [260, 260]
      ],
      36,
      height(1650, -1450) + 30
    );
  } else {
    road(
      [
        [-525, -560],
        [-610, -465],
        [-720, -320]
      ],
      8,
      null,
      true
    );
    road(
      [
        [1470, -1390],
        [1500, -1250],
        [1540, -1080]
      ],
      7,
      null,
      true
    );
  }
  pieces.finish();
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  const deck = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.84 })
  );
  deck.receiveShadow = deck.castShadow = true;
  root.add(deck);
}
