import * as THREE from 'three';
import { costumeMesh, tint } from './costumeMesh.js';
import { fitPortrait } from './portrait.js';
import { mantleTexture, makeJewel } from './characterDetails.js';

const leather = 0x352831;
function suit(o) {
  const {
    primaryColor: base,
    accentColor: contrast,
    trimColor: trim,
    skinTone: skin,
    shoulder,
    silhouette,
    isFemale: f,
    isHero: detail
  } = o;
  const outfit = tint(base, 0.84),
    accent = tint(contrast, 0.74),
    gold = tint(trim, 0.91);
  const ink = tint(0x241f2d).lerp(accent, 0.18);
  const trouser = tint(0x352e38).lerp(accent, 0.24);
  const gem = o.elementHexStr || base;
  const fabric = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.59,
    metalness: 0.081,
    side: THREE.DoubleSide
  });
  const armoured = shoulder === 'pauldron' || silhouette === 'armor_plate';
  const shoulderX = f ? 0.234 : 0.269;
  const waist = f ? 0.131 : 0.16;
  const chest = f ? 0.193 : 0.224;
  const hip = f ? 0.197 : 0.199;
  const long = silhouette === 'flowing_robe',
    petals = silhouette === 'petal_dress';
  const kim = silhouette === 'royal_regalia' && armoured;

  function leg(s) {
    const thigh = costumeMesh(detail),
      boot = detail ? costumeMesh(detail) : thigh;
    const shift = detail ? 0 : -0.488;
    const x = s * 0.021;
    thigh.loft(
      trouser,
      [
        [-0.552, 0.061, 0.065, x],
        [-0.49, 0.08, 0.091, x, 0, 0.68],
        [-0.445, 0.087, 0.092, x, 0, 0.94],
        [-0.417, 0.079, 0.086, x, 0, 0.67],
        [-0.388, 0.09, 0.099, x, 0, 1.1],
        [-0.28, 0.094, 0.1, x, 0, 0.92],
        [-0.152, 0.103, 0.119, x * 0.7],
        [0, 0.099, 0.115],
        [0.06, 0.078, 0.093]
      ],
      detail ? 15 : 9,
      0.031
    );
    thigh.band(ink, -0.231, 0.1, 0.107, 0.036, x, 0, 0.022 * s);
    thigh.band(gold, -0.219, 0.101, 0.108, 0.006, x, 0, 0.022 * s);
    boot.loft(
      ink,
      [
        [shift - 0.49, 0.07, 0.079, x],
        [shift - 0.449, 0.067, 0.077, x],
        [shift - 0.401, 0.064, 0.084, x, 0, 0.77],
        [shift - 0.242, 0.084, 0.098, x, -0.012],
        [shift - 0.14, 0.092, 0.101, x, -0.012],
        [shift - 0.08, 0.087, 0.089, x],
        [shift, 0.078, 0.083, x],
        [shift + 0.045, 0.069, 0.062, x]
      ],
      detail ? 14 : 8
    );
    boot.loft(
      leather,
      [
        [shift - 0.546, 0.084, 0.152, x, 0.048, 0.52],
        [shift - 0.528, 0.086, 0.15, x, 0.055],
        [shift - 0.484, 0.083, 0.143, x, 0.052],
        [shift - 0.461, 0.076, 0.118, x, 0.037],
        [shift - 0.428, 0.069, 0.078, x]
      ],
      detail ? 15 : 10
    );
    boot.band(gold, shift - 0.524, 0.086, 0.152, 0.009, x, 0.051);
    boot.band(ink, shift - 0.097, 0.098, 0.11, 0.077, x, -0.008, -0.012);
    boot.band(gold, shift - 0.126, 0.099, 0.111, 0.014, x, -0.008, -0.012);
    boot.band(gold, shift - 0.396, 0.072, 0.092, 0.017, x, 0, -0.01);
    boot.stone(gold, x, shift - 0.049, 0.096, 0.075, 0.119, 0.022);
    boot.stone(accent, x, shift - 0.048, 0.112, 0.064, 0.1, 0.025);
    boot.stone(gold, x, shift - 0.04, 0.136, 0.034, 0.06, 0.012);
    boot.plate(
      gold,
      [
        [x - 0.012, shift - 0.37, 0.082],
        [x - 0.034, shift - 0.124, 0.107],
        [x, shift - 0.177, 0.114],
        [x + 0.034, shift - 0.124, 0.107],
        [x + 0.012, shift - 0.37, 0.082]
      ],
      0.009
    );
    const root = thigh.mesh(s < 0 ? 'left-thigh' : 'right-thigh', fabric);
    root.position.set(s * 0.099, 1.034, 0);
    if (detail) {
      const shin = boot.mesh('greave', fabric);
      shin.position.y = -0.488;
      root.add(shin);
      root.userData.shin = shin;
    }
    return root;
  }

  function arm(s) {
    const b = costumeMesh(detail),
      hand = detail ? accent : skin;
    const sleeve = kim ? 0xeee3cb : outfit;
    const elbow = 0.024 * s;
    b.loft(
      sleeve,
      [
        [-0.395, 0.059, 0.067, elbow, 0.012, 0.73],
        [-0.351, 0.074, 0.08, elbow, 0.002, 0.88],
        [-0.323, 0.068, 0.072, elbow, 0, 0.69],
        [-0.284, 0.084, 0.089, elbow, -0.01, 1.03],
        [-0.215, 0.076, 0.079, elbow, -0.012, 0.93],
        [-0.146, 0.087, 0.087, elbow * 0.65, 0, 0.7],
        [-0.045, 0.091, 0.103, 0, 0, 0.92],
        [0.028, 0.089, 0.091],
        [0.069, 0.061, 0.052],
        [0.078, 0.012, 0.016]
      ],
      detail ? 16 : 9,
      0.055
    );
    b.band(accent, -0.181, 0.09, 0.092, 0.059, elbow, -0.01, 0.005);
    b.band(gold, -0.17, 0.091, 0.094, 0.008, elbow, -0.009, 0.006);
    const plates = armoured ? 3 : shoulder === 'royal_cape' ? 2 : 1;
    for (let i = 0; i < plates; i++) {
      const size = 1 + i * 0.14,
        y = (armoured ? -0.12 : -0.067) + i * 0.049,
        r = 0.106 * size,
        offset = s * (0.014 + 0.005 * i);
      const c = armoured ? tint(accent, 1.55 - i * 0.25) : outfit;
      b.loft(
        c,
        [
          [y, r, 0.11 * size, offset, 0, 0.75, -0.013],
          [y + 0.02, r, 0.116 * size, offset],
          [y + 0.068, r * 0.83, 0.091 * size, offset, 0, 0.97],
          [y + 0.102, 0.046, 0.051, 0, 0, 1.17],
          [y + 0.113, 0.002, 0.002]
        ],
        detail ? 10 : 8
      );
      b.band(gold, y + 0.006, r * 1.02, 0.115 * size, 0.017, offset, 0, -0.014, detail ? 10 : 8);
    }
    if (!armoured) {
      const flame = shoulder === 'flame_collar',
        vine = shoulder === 'vine_mantle';
      for (let j = 0; j < 4; j++) {
        const z = 0.069 - 0.05 * j;
        b.lock(
          j % 2 ? outfit : gold,
          [
            [0, 0.018, z],
            [0.088 * s, 0.047, z],
            [
              s * (0.123 + j * 0.016),
              flame ? 0.15 + j * 0.023 : vine ? -0.104 + j * 0.019 : 0.073 + j * 0.01,
              z - 0.049
            ]
          ],
          0.043,
          0.49
        );
      }
    }
    for (const side of [-1, 1]) {
      const z = side * (armoured ? 0.147 : 0.114);
      b.stone(gold, s * 0.02, -0.028, z, 0.074, 0.079, 0.017 * side);
      b.stone(accent, s * 0.02, -0.028, z + 0.015 * side, 0.057, 0.063, 0.018 * side);
      b.stone(gem, s * 0.02, -0.023, z + 0.028 * side, 0.023, 0.031, 0.012 * side);
    }
    // Vambrace tapers down to the wrist. The palm follows the inclined forearm.
    b.loft(
      ink,
      [
        [-0.599, 0.048, 0.048, elbow, 0.082],
        [-0.557, 0.05, 0.059, elbow, 0.069],
        [-0.46, 0.071, 0.08, elbow, 0.036],
        [-0.383, 0.084, 0.088, elbow, 0.015],
        [-0.346, 0.075, 0.078, elbow, 0.01]
      ],
      10
    );
    b.band(gold, -0.371, 0.084, 0.091, 0.021, elbow, 0.014, 0.017);
    b.band(gold, -0.557, 0.056, 0.063, 0.021, elbow, 0.068);
    b.band(leather, -0.513, 0.066, 0.074, 0.038, elbow, 0.056, -0.015);
    b.stone(gold, elbow, -0.454, 0.123, 0.054, 0.088);
    b.stone(accent, elbow, -0.451, 0.133, 0.043, 0.069);
    b.stone(gem, elbow, -0.454, 0.149, 0.021, 0.031);
    b.loft(
      hand,
      [
        [-0.688, 0.024, 0.046, elbow, 0.097],
        [-0.647, 0.036, 0.06, elbow, 0.094],
        [-0.603, 0.037, 0.051, elbow, 0.085],
        [-0.575, 0.035, 0.042, elbow, 0.078]
      ],
      10
    );
    const grasp = s === 1 && o.separateClothes;
    for (let j = 0; j < 4; j++) {
      const z = 0.14 - 0.029 * j;
      const len = grasp ? 0.033 : [0.074, 0.082, 0.074, 0.058][j];
      b.lock(
        hand,
        [
          [elbow, -0.645, z],
          [elbow, -0.679, z],
          [elbow - s * (grasp ? 0.049 : 0.012), -0.677 - len, z + 0.002],
          [elbow - s * (grasp ? 0.076 : 0.026), grasp ? -0.645 : -0.681 - len, z + 0.005]
        ],
        0.0147,
        0.87,
        0.67,
        detail ? 6 : 4,
        detail ? 7 : 5
      );
    }
    b.lock(
      hand,
      [
        [0, -0.612, 0.117],
        [-s * 0.021, -0.627, 0.143],
        [-s * 0.043, -0.655, 0.144],
        [-s * 0.045, -0.672, 0.13]
      ],
      0.021,
      0.82,
      0.63
    );
    const arm = b.mesh(s < 0 ? 'left-arm' : 'right-arm', fabric);
    arm.position.set(s * shoulderX, 1.61, 0);
    // The grip centre lies between the curled fingers and the base of the thumb.
    arm.userData.grip = [0, -0.653, 0.104];
    arm.userData.fingertip = [elbow, -0.748, 0.104];
    return arm;
  }

  function tailoredCoat() {
    const b = costumeMesh(detail);
    b.loft(trouser, [
      [0.949, hip, 0.126],
      [1.043, hip, 0.138],
      [1.15, waist + 0.012, 0.13]
    ]);
    b.loft(
      outfit,
      [
        [1.11, hip, 0.14, 0, 0, 0.64],
        [1.142, waist, 0.123, 0, 0, 0.65],
        [1.241, waist, 0.129, 0, 0, 0.98],
        [1.262, waist * 0.98, 0.124, 0, 0, 0.69],
        [1.43, chest * 0.96, 0.157],
        [1.53, chest, 0.166, 0, 0.005, 1.15],
        [1.62, chest * 1.07, 0.133],
        [1.695, 0.103, 0.105]
      ],
      detail ? 24 : 13,
      0.018
    );
    b.loft(accent, [
      [1.5, 0.121, 0.159],
      [1.655, 0.178, 0.139],
      [1.707, 0.106, 0.097],
      [1.772, 0.094, 0.091]
    ]);
    b.band(gold, 1.766, 0.097, 0.092, 0.013, 0, 0, -0.01);
    for (const s of [-1, 1]) {
      // Contrasting crossover lapels and a thin piped edge on the collar.
      const outer = [
        [s * 0.103, 1.718, 0.054],
        [s * chest * 0.92, 1.637, 0.092],
        [s * 0.121, 1.48, 0.149],
        [s * 0.032, 1.273, 0.136],
        [s * 0.047, 1.485, 0.184]
      ];
      b.plate(accent, outer, 0.023);
      b.lock(gold, [outer[0], [s * 0.059, 1.643, 0.154], [s * 0.046, 1.489, 0.191], outer[3]], 0.008, 0.73, 0.57);
      b.lock(
        gold,
        [
          [s * 0.193, 1.632, 0.098],
          [s * 0.166, 1.572, 0.153],
          [s * 0.137, 1.525, 0.171]
        ],
        0.006,
        0.7,
        0.75
      );
      b.plate(
        ink,
        [
          [s * 0.203, 1.49, 0.086],
          [s * 0.19, 1.404, 0.08],
          [s * 0.118, 1.223, 0.093],
          [s * 0.075, 1.217, 0.113]
        ],
        0.019
      );
      if (detail) {
        for (let i = 0; i < 3; i++) {
          const y = 1.421 - 0.066 * i;
          b.stone(gold, s * (0.119 - i * 0.02), y, 0.148 - 0.007 * i, 0.012, 0.019, 0.006);
        }
      }
    }
    b.lock(
      leather,
      [
        [-0.185, 1.642, 0.105],
        [-0.091, 1.529, 0.183],
        [0.04, 1.408, 0.178],
        [0.151, 1.264, 0.087]
      ],
      0.031,
      0.32,
      0.89
    );
    b.lock(
      gold,
      [
        [-0.178, 1.655, 0.116],
        [-0.086, 1.545, 0.193],
        [0.055, 1.419, 0.183],
        [0.144, 1.281, 0.105]
      ],
      0.004,
      0.81,
      0.8
    );
    b.stone(gold, 0.035, 1.556, 0.19, 0.068, 0.093, 0.023);
    b.stone(ink, 0.035, 1.556, 0.206, 0.052, 0.074, 0.023);
    b.stone(gem, 0.035, 1.556, 0.225, 0.036, 0.051, 0.028);
    if (silhouette === 'nomad_poncho' || shoulder === 'desert_scarf') {
      for (let i = 0; i < 3; i++) {
        b.band(
          i === 1 ? gold : accent,
          1.61 + i * 0.042,
          0.268 - i * 0.047,
          0.216 - 0.023 * i,
          0.062,
          0,
          0,
          -0.154 + i * 0.05
        );
      }
    }
    // Open front panels clear the knees when walking. Each panel flares
    // independently from a fitted waist into a contrasting woven hem.
    const n = o.seated ? 0 : petals ? 10 : long ? 6 : 4;
    for (let k = 0; k < n; k++) {
      const centre = (k + 0.5) / n;
      const len =
        (long ? 0.92 : petals ? 0.55 : silhouette === 'haori' ? 0.47 : 0.58) *
        (0.54 + 0.55 * Math.sin(centre * Math.PI));
      const border = petals ? 0.22 : long ? 0.46 : 0.61;
      const shades = [
        ink,
        gold,
        accent,
        gold,
        kim || k % 2 ? accent : outfit,
        kim || k % 2 ? accent : outfit,
        ink
      ];
      const rows = [1, 0.974, 0.935, 0.908, 0.89, 0.57, 0];
      b.surface(6, detail ? 8 : 4, (u, v, i) => {
        const h = rows[i];
        const a = border + ((k + v) / n) * (Math.PI * 2 - 2 * border) + 0.19 * h;
        const flare = h ** 1.6;
        const fold = Math.sin(v * Math.PI);
        const d = 0.163 + flare * (0.13 + fold * 0.05);
        const w = hip + flare * (0.19 + fold * 0.04);
        return [
          w * Math.sin(a),
          1.13 - h * (len + (0.058 + Number(petals) * 0.073) * fold),
          d * Math.cos(a) - flare * 0.085,
          shades[i],
          0.69 + fold * 0.33
        ];
      });
    }
    // Two overlapping tassets protect the hips, allowing the trouser line
    // to continue between the split front panels instead of a solid skirt.
    if (!o.seated) for (const s of [-1, 1]) {
      const hem = petals ? 0.66 : long ? 0.56 : 0.79;
      const shape = [
        [s * 0.016, 1.109, 0.161],
        [s * 0.143, 1.124, 0.126],
        [s * 0.245, hem + 0.024, 0.082],
        [s * 0.162, hem, 0.17],
        [s * 0.106, 0.939, 0.169]
      ];
      b.plate(kim ? accent : outfit, shape, 0.016);
      b.lock(gold, [shape[0], [s * 0.142, 0.863, 0.19], shape[3], shape[2]], 0.008, 0.73, 0.63);
      b.stone(gold, s * 0.153, 0.935, 0.181, 0.025, 0.048, 0.007);
      b.stone(accent, s * 0.153, 0.935, 0.187, 0.013, 0.029, 0.005);
    }
    // Two belts meet off centre with a cut-stone clasp and hanging chain.
    b.band(ink, 1.168, waist + 0.028, 0.145, 0.115);
    b.band(gold, 1.21, waist + 0.029, 0.147, 0.011);
    b.band(leather, 1.116, hip + 0.007, 0.161, 0.067, 0, 0, 0.025);
    b.band(gold, 1.091, hip + 0.009, 0.163, 0.011, 0, 0, 0.025);
    b.stone(gold, -0.019, 1.155, 0.158, 0.085, 0.075);
    b.stone(ink, -0.019, 1.155, 0.173, 0.061, 0.053);
    b.stone(gold, -0.019, 1.155, 0.185, 0.041, 0.032);
    for (let i = 0; i < (detail ? 2 : 1); i++) {
      b.lock(
        gold,
        [
          [-0.024, 1.139, 0.166],
          [-0.115, 1.024 - 0.038 * i, 0.163],
          [-0.205, 1.049 - 0.021 * i, 0.077],
          [-0.205, 1.146, -0.027]
        ],
        0.006,
        0.84,
        0.67
      );
    }
    b.stone(gold, -0.171, 0.951, 0.148, 0.021, 0.067);
    return b.mesh('tailored-coat', fabric);
  }
  const group = new THREE.Group();
  const landOutfit = new THREE.Group();
  landOutfit.name = 'land-outfit';
  landOutfit.add(tailoredCoat());
  const leftArm = arm(-1),
    rightArm = arm(1),
    leftLeg = leg(-1),
    rightLeg = leg(1);
  group.add(landOutfit, leftArm, rightArm, leftLeg, rightLeg);
  const ponytailPivot = fitPortrait(group, o, fabric);
  const cape = detail ? makeCape(o) : null;
  if (cape) landOutfit.add(cape);
  if (detail && o.isLightTribe) {
    const halo = new THREE.Group();
    halo.position.set(0, 2.04, -0.36);
    for (const r of [0.43, 0.49])
      halo.add(
        new THREE.Mesh(
          new THREE.TorusGeometry(r, 0.011, 8, 44),
          new THREE.MeshStandardMaterial({
            color: 0xfff0b3,
            emissive: 0xf5c542,
            emissiveIntensity: 1.45,
            metalness: 0.52
          })
        )
      );
    group.add(halo);
    group.userData.halo = halo;
  }
  const stoneOrb = detail && (o.showStone || o.elementStoneTex) ? makeJewel(gem, 0.107) : null;
  if (stoneOrb) {
    stoneOrb.position.set(-0.59, 1.92, -0.05);
    group.add(stoneOrb);
  }
  return {
    group,
    seaPalette: [contrast, base, trim],
    landOutfit,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    ponytailPivot,
    cape,
    stoneOrb
  };
}

function makeCape(o) {
  const geo = new THREE.PlaneGeometry(1, 1, 24, 21);
  const { uv, position } = geo.attributes;
  for (let i = 0; i < position.count; i++) {
    const x = uv.getX(i) * 2 - 1,
      y = 1 - uv.getY(i);
    const fold = 0.043 * Math.cos(5 * Math.PI * x + 0.7 * y);
    const width = 0.23 + 0.21 * y;
    const edge = y ** 2 * (Math.abs(x) * 0.24 - 0.063 * Math.cos(2 * Math.PI * x));
    position.setXYZ(
      i,
      width * x + 0.067 * y * y,
      -y * 1.22 + edge,
      -0.122 * y + fold * (0.4 + y) - 0.052 * (1 - x * x)
    );
  }
  geo.computeVertexNormals();
  const cape = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({
      map: mantleTexture(o.capeColor, o.accentColor, o.trimColor, o.motif),
      side: THREE.DoubleSide,
      roughness: 0.69
    })
  );
  cape.position.set(0, 1.652, -0.129);
  cape.name = 'mantle';
  cape.castShadow = true;
  cape.userData.basePos = position.array.slice();
  return cape;
}

export function buildDetailedAnimeCharacter(options = {}) {
  return suit({
    primaryColor: 0xeedcbb,
    accentColor: 0x302831,
    capeColor: 0x24201c,
    trimColor: 0xe8b948,
    hairColor: '#e4e8f0',
    eyeColor: '#f5b82e',
    skinTone: '#fce1cc',
    isHero: true,
    motif: 'geometric',
    silhouette: 'coat',
    shoulder: 'pauldron',
    headgear: 'circlet',
    ...Object.fromEntries(Object.entries(options).filter(([, v]) => v !== undefined))
  });
}

// A kingdom repeats its wardrobe along many routes. Share meshes and portraits
// within one kingdom's lifetime while keeping every actor's own joint transforms.
export function copyResident(source) {
  const group = source.group.clone();
  return {
    group,
    seaPalette: source.seaPalette,
    landOutfit: group.getObjectByName('land-outfit'),
    leftArm: group.getObjectByName('left-arm'),
    rightArm: group.getObjectByName('right-arm'),
    leftLeg: group.getObjectByName('left-thigh'),
    rightLeg: group.getObjectByName('right-thigh')
  };
}
