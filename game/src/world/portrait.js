import * as THREE from 'three';
import { costumeMesh, tint } from './costumeMesh.js';
import { createAnimeFaceTexture } from '../graphics/textures.js';

export function fitPortrait(group, options, fabric) {
  const {
    isHero: detail,
    isFemale: f,
    hairColor: hair,
    headgear: gear,
    trimColor: gold,
    primaryColor: main,
    accentColor: dark,
    skinTone: skin
  } = options;
  const b = costumeMesh(detail);
  const complexion = createAnimeFaceTexture({ ...options, crowd: !detail });
  const face = new THREE.Mesh(
    createSculptedAnimeHeadGeo(detail),
    new THREE.MeshStandardMaterial({
      map: complexion,
      color: 0xc9c5c7,
      emissiveMap: complexion,
      emissive: 0xfff0e7,
      emissiveIntensity: 0.48,
      roughness: 0.84
    })
  );
  face.name = 'portrait';
  face.rotation.y = -Math.PI / 2;
  face.scale.set(0.739, 0.716, 0.703);
  face.position.set(0, 1.966, 0.018);
  face.castShadow = true;
  group.add(face);
  // Colour at the roots, glints along the combed ridges, shadow at the nape.
  const ash = tint(hair, 0.64);
  b.loft(skin, [
    [1.648, 0.092, 0.09, 0, 0, 0.52],
    [1.76, 0.064, 0.063, 0, 0, 0.8],
    [1.877, 0.069, 0.07, 0, 0.005, 0.63]
  ]);
  for (const s of [-1, 1]) {
    b.loft(
      skin,
      [
        [1.886, 0.004, 0.008, s * 0.122, 0.015],
        [1.929, 0.021, 0.027, s * 0.138, 0.012],
        [1.966, 0.014, 0.019, s * 0.149, 0.014],
        [1.974, 0.003, 0.007, s * 0.143, 0.014]
      ],
      7
    );
    b.stone(gold, 0.144 * s, 1.872, 0.029, 0.014, 0.033);
  }
  b.surface(
    detail ? 14 : 8,
    detail ? 28 : 16,
    (u, v) => {
      const a = v * 2 * Math.PI,
        front = Math.cos(a),
        arch = Math.max(0, front);
      const t = 0.005 + u * (2.29 - 0.97 * arch - 0.047 * Math.sin(7 * a));
      const r = Math.sin(t) * (1 + 0.035 * Math.cos(12 * a + t));
      return [
        0.163 * r * Math.sin(a),
        1.98 + 0.187 * Math.cos(t),
        0.171 * r * front - 0.007,
        hair,
        0.74 + 0.21 * Math.cos(14 * a + 0.7 * t) + 0.22 * Math.sin(3 * t)
      ];
    },
    true
  );
  const flowing = f || ['pearl_tiara', 'phoenix_plume', 'leaf_wreath'].includes(gear);
  const part = f ? -0.033 : 0.036;
  for (const s of [-1, 1]) {
    // Nape, sideburns and locks in front of the ears.
    for (let i = 0; i < (detail ? 8 : 5); i++) {
      const t = i / (detail ? 7 : 4),
        a = 0.85 + t * 2.28;
      const x = s * Math.sin(a),
        z = Math.cos(a);
      b.lock(
        i % 3 ? hair : ash,
        [
          [0.043 * x, 2.104, 0.044 * z],
          [0.134 * x, 2.07, 0.147 * z],
          [0.15 * x, 1.957, 0.169 * z],
          [0.13 * x, 1.888, 0.166 * z],
          [(0.19 + 0.023 * Math.sin(i * 4)) * x, 1.832 - 0.054 * t + 0.032 * Math.cos(i * 2), 0.217 * z - 0.025]
        ],
        0.053,
        0.51
      );
    }
    for (let i = 0; i < 3; i++) {
      const x = s * (0.116 + 0.015 * i);
      b.lock(
        i === 2 ? ash : hair,
        [
          [part, 2.13, 0],
          [x * 0.87, 2.096, 0.089],
          [x, 2.013, 0.121 - i * 0.016],
          [x * 1.09, 1.926, 0.111 - i * 0.022],
          [x * (i === 2 ? 1.25 : 0.83), 1.862 - i * 0.023 - (flowing ? 0.084 : 0), 0.142 - i * 0.033]
        ],
        0.03,
        0.6
      );
    }
    // The upper layers sweep behind the temples in alternating lengths.
    for (let i = 0; i < (detail ? 5 : 3); i++) {
      const t = i * 0.026;
      b.lock(
        i === 2 ? tint(hair, 1.12) : hair,
        [
          [part, 2.148 - t * 0.15, 0.012],
          [s * 0.107, 2.133 - t, 0.069 - t],
          [s * 0.165, 2.088 - t, 0.017 - t],
          [s * (0.182 + 0.026 * Math.sin(i * 4)), 2.076 - 1.39 * t, -0.094 - t]
        ],
        0.039,
        0.68
      );
    }
  }
  // A staggered fringe leaves the eyes clear on both sides of the part.
  const tips = [
    [-0.166, 1.972],
    [-0.127, 1.954],
    [-0.091, 1.982],
    [-0.061, 2.008],
    [-0.033, 1.974],
    [0.002, 1.941],
    [0.047, 1.994],
    [0.081, 1.975],
    [0.118, 1.969],
    [0.16, 1.94]
  ];
  tips.forEach(([x, y], i) => {
    const edge = Math.abs(x / 0.168);
    const z = 0.198 - 0.098 * edge ** 2;
    const offset = (i < 6 ? -1 : 1) * 0.018;
    b.lock(
      tint(hair, 1.06 - 0.085 * (i % 3)),
      [
        [part, 2.148, 0.054],
        [part * 0.7 + x * 0.32 + offset, 2.132, 0.112 - 0.027 * edge],
        [x * 0.84 + offset, 2.067, z - 0.012],
        [x + offset, 2.023, z],
        [x, y, z - 0.004]
      ],
      0.028,
      0.63
    );
  });
  b.lock(
    hair,
    [
      [part, 2.134, 0.039],
      [-0.005, 2.19, 0.02],
      [-0.089, 2.21, -0.025],
      [-0.124, 2.199, -0.088]
    ],
    0.017,
    0.55
  );
  b.lock(
    hair,
    [
      [part, 2.113, 0.067],
      [0.038, 2.173, 0.061],
      [0.095, 2.179, 0.012]
    ],
    0.019,
    0.7
  );

  if (['turban', 'sailor_beret', 'scholar_cap', 'wide_hat', 'desert_hood'].includes(gear)) {
    const brim = gear === 'wide_hat',
      cap = gear === 'scholar_cap';
    const h = brim ? 2.37 : cap ? 2.288 : 2.217;
    b.loft(
      main,
      [
        [2.032, 0.177, 0.184],
        [2.072, 0.193, 0.2, 0, 0, 0.78, 0.009],
        [2.094, brim ? 0.33 : 0.209, brim ? 0.33 : 0.208, 0, 0, 0.92, -0.014],
        [h - 0.024, 0.139, 0.122, 0.035, 0, 0.84],
        [h, 0.001, 0.001, 0.03]
      ],
      cap ? 8 : 16,
      0.025
    );
    if (gear === 'turban') {
      for (let i = 0; i < 3; i++) {
        b.band(
          i === 1 ? gold : dark,
          2.088 + i * 0.028,
          0.213 - 0.009 * i,
          0.217 - 0.011 * i,
          0.024,
          0,
          0,
          0.022 * (i - 1)
        );
      }
    }
    b.band(gold, 2.075, brim ? 0.33 : 0.197, brim ? 0.33 : 0.204, 0.015, 0, 0, -0.009);
    b.stone(gold, -0.089, 2.092, 0.198, 0.032, 0.047);
  } else if (gear === 'sun_crown' || gear === 'pearl_tiara') {
    b.band(gold, 2.097, 0.174, 0.183, 0.019, 0, 0, -0.037);
    for (let i = -3; i <= 3; i++) {
      const x = 0.192 * Math.sin(i * 0.41),
        z = 0.194 * Math.cos(i * 0.41);
      b.stone(
        gear === 'sun_crown' ? gold : 0xe8fdff,
        x,
        2.101,
        z,
        0.026,
        (gear === 'sun_crown' ? 0.125 : 0.065) - 0.01 * Math.abs(i)
      );
    }
  } else if (gear !== 'none') {
    const wreath = gear === 'leaf_wreath',
      plume = gear === 'phoenix_plume';
    for (const s of wreath || plume ? [-1, 1] : [-1]) {
      for (let j = 0; j < 4; j++) {
        const x = s * (0.105 + j * 0.013),
          y = 2.031 + j * 0.018,
          z = 0.168 - j * 0.014;
        b.lock(
          gold,
          [
            [x, y, z],
            [x + s * 0.02, y + 0.018, z - 0.008],
            [x + s * 0.044, y + 0.042, z - 0.044]
          ],
          0.011,
          0.66
        );
        b.lock(
          wreath ? main : plume ? 0xff6736 : gold,
          [
            [x, y, z],
            [x + s * 0.016, y + 0.032, z],
            [x + s * (plume ? 0.074 : 0.019), y + (plume ? 0.119 : 0.058), z - 0.04]
          ],
          0.012,
          0.57
        );
      }
      b.stone(gold, s * 0.127, 2.041, 0.169, 0.023, 0.034);
      b.stone(dark, s * 0.127, 2.041, 0.18, 0.012, 0.022);
    }
  }
  group.add(b.mesh('hair-and-regalia', fabric));
  if (!detail && !flowing) return null;
  const tail = costumeMesh(detail);
  const ponytailPivot = new THREE.Group();
  ponytailPivot.position.set(0, 1.949, -0.14);
  for (let i = -2; i <= 2; i++) {
    const t = i * 0.031,
      h = flowing ? 0.61 : 0.26;
    tail.lock(
      i % 2 ? hair : ash,
      [
        [t, 0.034, 0.03],
        [t * 1.33, -0.055, -0.047],
        [t * 1.32 + 0.05, -h * 0.49, -0.108],
        [t + 0.119, -h * 0.82, -0.18],
        [t * 1.33 + 0.17, -h * (1 - 0.06 * i), -0.257 + t]
      ],
      flowing ? 0.043 : 0.015,
      0.51
    );
  }
  tail.band(gold, -0.056, 0.085, 0.046, 0.025, 0, -0.05);
  ponytailPivot.add(tail.mesh('tied-locks', fabric));
  group.add(ponytailPivot);
  return ponytailPivot;
}

function createSculptedAnimeHeadGeo(detail) {
  const geo = new THREE.SphereGeometry(0.208, detail ? 40 : 20, detail ? 34 : 16);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Note: headMesh will be rotated -PI/2 around Y so +X becomes local +Z (front of face!)
    // Slightly narrow temple & elongate cranium for graceful 7.2-head anime ratio
    z *= 0.94;
    y *= 1.04;

    // Sculpt tapered anime chin & soft jawline below eye level
    if (y < -0.015) {
      const chinF = Math.min(1, (-y - 0.015) / 0.195);
      const jawTaper = Math.pow(chinF, 1.35);
      z *= 1 - jawTaper * 0.34;
      x *= 1 - jawTaper * 0.16;
      // Subtle forward anime chin point along front (+X before rotation)
      if (x > 0) {
        x += Math.sin(chinF * Math.PI) * 0.012;
      }
      y -= jawTaper * 0.018;
    }

    // Subtle sculpted cheek softness on front lower sides
    if (x > 0.06 && y < 0.01 && y > -0.11) {
      const cheekDist = Math.abs(Math.abs(z) - 0.095);
      if (cheekDist < 0.06) {
        const puff = Math.cos((cheekDist / 0.06) * Math.PI * 0.5) * 0.008;
        x += puff;
        z += Math.sign(z) * puff * 0.6;
      }
    }

    // Delicate 3D sculpted anime nose bridge along front centerline (x > 0, z ~ 0)
    if (x > 0.14 && Math.abs(z) < 0.026 && y < 0.015 && y > -0.068) {
      const nz = 1 - Math.abs(z) / 0.026;
      const ny = Math.sin(((y + 0.068) / 0.083) * Math.PI);
      x += nz * ny * 0.019;
    }

    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}
