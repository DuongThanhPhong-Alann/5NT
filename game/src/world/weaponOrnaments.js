import * as THREE from 'three';

// Each relief is built in the weapon's local grip frame and batched with its blade.
export function ornamentWeapon(g, kind, gold, lit, forged) {
  const metal = (color, emissiveIntensity = 0, metalness = 0.52) =>
    new THREE.MeshStandardMaterial({
      color,
      metalness,
      roughness: 0.23,
      emissive: color,
      emissiveIntensity
    });
  const pearl = metal(0xe1f6ff, 0.27, 0.32),
    ink = metal(0x132237),
    azure = metal(0x31d8f2, 0.65, 0.2);
  const crimson = metal(0xc61739, 0.26),
    amber = metal(0xff8421, 0.86),
    leaf = metal(0x0ba976, 0.18);
  const v = (a) => new THREE.Vector3(...a);
  function put(geometry, mat, x = 0, y = 0, z = 0) {
    const part = new THREE.Mesh(geometry, mat);
    part.position.set(x, y, z);
    g.add(part);
    return part;
  }
  function stroke(mat, r, ...pts) {
    return put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(v)), 18, r, 7, false), mat);
  }
  function jewel(mat, x, y, z, r, stretch = 1.6) {
    const stone = put(new THREE.OctahedronGeometry(r), mat, x, y, z);
    stone.scale.y = stretch;
    return stone;
  }
  function ring(mat, x, y, z, r, w, sides = 40) {
    return put(new THREE.TorusGeometry(r, w, 7, sides), mat, x, y, z);
  }
  function point(mat, a, b, r) {
    const dir = v(b).sub(v(a));
    const part = put(new THREE.ConeGeometry(r, dir.length(), 9), mat, ...a);
    part.position.addScaledVector(dir, 0.5);
    part.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  }
  function plume(mat, x, y, z, angle, length, width, bend) {
    const profile = new THREE.Shape();
    profile.moveTo(0, 0);
    profile.bezierCurveTo(width, 0.21 * length, width + bend, 0.68 * length, bend, length);
    profile.bezierCurveTo(0.33 * bend, 0.75 * length, -width, 0.42 * length, 0, 0);
    const relief = new THREE.ExtrudeGeometry(profile, {
      depth: 0.012,
      bevelSegments: 2,
      bevelSize: 0.006,
      bevelThickness: 0.006,
      curveSegments: 10
    });
    relief.translate(0, 0, -0.006);
    put(relief, mat, x, y, z).rotation.z = angle;
    const a = Math.cos(angle),
      b = Math.sin(angle);
    const pt = (s, r) => [x + s * a - r * b, y + s * b + r * a, z + 0.016];
    stroke(gold, 0.006, pt(0, 0), pt(0.28 * bend, length * 0.51), pt(0.85 * bend, length * 0.934));
  }
  if (kind === 'sword') {
    // Double silver edge, tiger mask and a guard shaped like sabre teeth.
    for (const s of [-1, 1]) {
      stroke(
        pearl,
        0.014,
        [s * 0.045, 0.35, 0],
        [s * 0.123, 0.58, 0],
        [s * 0.111, 0.995, 0],
        [s * 0.134, 1.102, 0],
        [s * 0.08, 1.6, 0],
        [0, 1.94, 0]
      );
      plume(pearl, s * 0.094, 0.32, 0, -s * 1.05, 0.48, 0.085, s * 0.025);
      plume(ink, s * 0.108, 0.287, 0, -s * 1.43, 0.376, 0.062, s * 0.027);
      for (const z of [-1, 1]) {
        plume(gold, s * 0.063, 0.32, 0.066 * z, -s * 0.68, 0.29, 0.062, s * 0.023);
        point(pearl, [s * 0.095, 0.273, z * 0.093], [s * 0.08, 0.105, z * 0.121], 0.029);
        jewel(azure, s * 0.058, 0.36, z * 0.123, 0.032, 1.8).rotation.z = -s * 0.97;
        stroke(ink, 0.015, [s * 0.099, 0.425, z * 0.084], [s * 0.058, 0.406, z * 0.127], [0, 0.35, z * 0.127]);
        stroke(gold, 0.009, [0, 0.46, z * 0.063], [s * 0.053, 0.79, z * 0.059], [0, 1.11, z * 0.053]);
        stroke(pearl, 0.009, [0, 1.1, z * 0.051], [s * 0.057, 1.17, z * 0.045], [0, 1.55, z * 0.044]);
      }
    }
    jewel(ink, 0, 0.348, 0, 0.131, 1.14);
    for (const z of [-1, 1]) jewel(pearl, 0, 0.267, z * 0.124, 0.049, 1.18);
  } else if (kind === 'staff') {
    // Stag antlers encircle a budding tree.
    for (const s of [-1, 1]) {
      stroke(
        gold,
        0.023,
        [s * 0.022, 1.33, 0],
        [s * 0.2, 1.65, 0.017],
        [s * 0.401, 2.03, 0],
        [s * 0.372, 2.245, 0]
      );
      point(gold, [s * 0.372, 2.235, 0], [s * 0.2, 2.52, 0], 0.024);
      for (let i = 0; i < 3; i++) {
        const x = s * (0.203 + i * 0.088),
          y = 1.69 + i * 0.204;
        point(gold, [x, y, 0], [x + s * (0.17 - i * 0.034), y + 0.23, 0], 0.022);
        plume(leaf, x, y, 0, -s * (1.09 - i * 0.24), 0.249, 0.059, -s * 0.018);
      }
      stroke(gold, 0.006, [s * 0.398, 2, 0], [s * 0.435, 1.83, 0], [s * 0.421, 1.63, 0]);
      jewel(lit, s * 0.421, 1.57, 0, 0.039);
    }
    for (let j = 0; j < 8; j++) {
      const a = (j * Math.PI) / 4;
      jewel(j % 2 ? lit : pearl, Math.sin(a) * 0.254, 2.02 + Math.cos(a) * 0.254, 0, 0.03).rotation.z = -a;
    }
    jewel(lit, 0, 2.38, 0, 0.072, 1.9);
  } else if (kind === 'trident') {
    // Sea dragon whiskers, swept fins and an opalescent pearl setting.
    for (const s of [-1, 1]) {
      stroke(pearl, 0.024, [0, 1.53, 0], [s * 0.23, 1.735, 0.048], [s * 0.34, 2.012, 0], [s * 0.285, 2.427, 0]);
      stroke(
        gold,
        0.014,
        [s * 0.04, 1.55, 0.053],
        [s * 0.465, 1.81, 0.043],
        [s * 0.517, 2.037, 0.018],
        [s * 0.443, 1.965, 0.012],
        [s * 0.492, 1.921, 0.026]
      );
      for (let i = 0; i < 3; i++)
        plume(
          i === 1 ? pearl : azure,
          s * (0.062 + 0.106 * i),
          1.51 + i * 0.122,
          -0.051,
          -s * (1.18 - 0.217 * i),
          0.31,
          0.055,
          -s * 0.06
        );
      for (const z of [-1, 1]) {
        jewel(ink, s * 0.163, 1.799, z * 0.058, 0.056).rotation.z = -s * 0.47;
        jewel(azure, s * 0.162, 1.809, z * 0.106, 0.024);
        stroke(gold, 0.012, [0, 1.64, z * 0.091], [s * 0.224, 1.86, z * 0.059], [s * 0.24, 2.05, z * 0.043]);
      }
    }
    ring(gold, 0, 1.582, 0, 0.136, 0.021);
    put(new THREE.SphereGeometry(0.099, 20, 14), pearl, 0, 1.58, 0);
    for (let i = 0; i < 10; i++) jewel(i % 2 ? azure : pearl, 0, 0.54 + i * 0.086, 0.041, 0.034);
  } else if (kind === 'bow') {
    // Fan of lacquered flight feathers survives the Fire campaign's forging ritual.
    for (const s of [-1, 1]) {
      const hot = forged ? amber : crimson;
      for (let i = 0; i < 5; i++) {
        const sign = s === 1 ? 0 : Math.PI;
        plume(
          i % 2 ? gold : hot,
          0.143 - i * 0.026,
          s * (0.326 + i * 0.11),
          -0.048,
          sign - s * (0.99 - i * 0.145),
          0.584 - i * 0.029,
          0.074,
          -s * 0.109
        );
      }
      stroke(
        gold,
        0.012,
        [0.06, s * 0.15, 0.047],
        [0.21, s * 0.58, 0.037],
        [0.086, s * 0.87, 0.014],
        [-0.1, s * 1.09, 0]
      );
      jewel(hot, -0.105, s * 1.086, 0, 0.048);
      for (let i = 0; i < 4; i++)
        jewel(i % 2 ? crimson : gold, 0.219 + i * 0.057, s * (0.503 + i * 0.065), 0.012, 0.033, 1.6).rotation.z =
          -s * 0.62;
    }
    if (forged) ring(gold, 0.224, 0.08, 0.008, 0.183, 0.011, 12);
  } else if (kind === 'hammer') {
    // Raised shell plates on the cheeks and the two striking faces.
    for (const s of [-1, 1]) {
      for (const r of [0.294, 0.236]) {
        const t = ring(r > 0.26 ? gold : azure, s * 0.511, 1.5, 0, r, 0.018, 8);
        t.rotation.y = Math.PI / 2;
      }
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const x = 0.205 * Math.cos(a),
          y = 1.5 + 0.205 * Math.sin(a);
        const plate = put(new THREE.CylinderGeometry(0.105, 0.113, 0.047, 6), i % 2 ? ink : leaf, x, y, s * 0.338);
        plate.rotation.x = Math.PI / 2;
        ring(gold, x, y, s * 0.368, 0.105, 0.011, 6);
        jewel(i % 2 ? azure : lit, x, y, s * 0.374, 0.04, 1.39);
      }
      ring(gold, 0, 1.5, s * 0.402, 0.15, 0.021, 6);
      jewel(amber, 0, 1.5, s * 0.424, 0.113, 1.15);
      plume(gold, s * 0.047, 0.947, 0, -s * 0.45, 0.396, 0.088, s * 0.058);
    }
  }
}
