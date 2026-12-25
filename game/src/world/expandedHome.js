import * as THREE from 'three';
import { WorldPhysics3D } from './physics3D.js';
import { batchRigid } from '../graphics/sceneTools.js';
import { createMarblePBR } from '../graphics/textures.js';
import { createRoomSignTexture } from '../graphics/animeShaders.js';
import {
  buildRealisticBed3D,
  buildRealisticStorageVault3D,
  buildRealisticSofa3D,
  buildRealisticTableAndChairs3D,
  buildRealisticKitchenHearth3D
} from './interiorProps3D.js';

const style = {
  kim: ['Điện Bạch Kim', 0x414963, 0xe7bc64, 0x96dbff, 0x304877, 6],
  thuy: ['Nhà Ngọc Trai', 0x296486, 0xf2ce82, 0x92fff4, 0x116793, 10],
  moc: ['Nhà Tán Lá', 0x355c44, 0xe5b163, 0xc2ff9f, 0x137055, 5],
  tho: ['Nhà Sa Thạch', 0xb66045, 0xffca76, 0x74ffe4, 0x914325, 8],
  hoa: ['Nhà Hỏa Tinh', 0x572336, 0xee9c54, 0xff9950, 0xa62537, 7],
  capital: ['Nhà Ánh Sáng', 0x756384, 0xedd099, 0xfffce3, 0x673e75, 12]
};

// A settlement's rock, coral or tree trunk can extend beyond its door.
// Resolve on the accessible edge of the footprint, including sloping ground.
export function nearestHome(homes, realm, pos, ground) {
  let best = Infinity,
    home;
  for (const h of homes) {
    const dx = pos.x - h.x,
      dz = pos.z - h.z;
    if (Math.abs(dx) > h.r + 4.8 || Math.abs(dz) > h.r + 4.8) continue;
    const d = Math.hypot(dx, dz) - h.r;
    if (d > 4.8 || d >= best || Math.abs(pos.y - ground(pos.x, pos.z)) > 5.2) continue;
    home = h;
    best = d;
  }
  if (!home) return null;
  const title = style[realm][0] + ' ' + (home.style + 1);
  return { type: 'home', title, label: 'Vào ' + title, variant: home.style };
}

// A safe point just outside the facade for the local map shortcut.
export function residenceStop(kingdom, physics, pos) {
  const distance = (h) => Math.hypot(pos.x - h.x, pos.z - h.z);
  for (const h of [...kingdom.homes].sort((a, b) => distance(a) - distance(b))) {
    for (let k = 0; k < 24; k++) {
      const yaw = h.rot + ((k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI) / 12;
      const x = h.x + Math.sin(yaw) * (h.r + 2.5),
        z = h.z + Math.cos(yaw) * (h.r + 2.5);
      const floor = kingdom.getHeight(x, z);
      const y = floor + (floor < -0.25 ? 3.15 : 0);
      if (!physics.collidesHorizontal(x, z, y))
        return { x, y, z, yaw, label: 'Chạm vào tên nhà hoặc nhấn E để vào' };
    }
  }
}

export function expandedHome(realm, entry) {
  const [name, wall, trim, light, cloth, n] = style[realm];
  const root = new THREE.Group(),
    physics = new WorldPhysics3D(),
    items = [];
  const villa = entry.villa;
  const halfW = villa ? 22 : 18,
    halfD = villa ? 18 : 15,
    height = villa ? 12 : 10;
  const variant = entry.variant || 0;
  const material = (color, metalness = 0, roughness = 0.64) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness });
  const woodMat = material(realm === 'moc' ? 0x76412b : 0x523339),
    darkWoodMat = material(0x301d29);
  const stoneMat = material(wall),
    trimMat = material(trim, 0.72, 0.23),
    fabricMat = material(cloth);
  const ivory = material(0xffe4bd),
    crystal = material(light, 0.18, 0.19);
  crystal.emissive.set(light);
  crystal.emissiveIntensity = 0.68;

  const floorMat = new THREE.MeshStandardMaterial({
    ...createMarblePBR(),
    color: realm === 'moc' ? 0xcd9966 : 0xded4c9,
    roughness: 0.44,
    bumpScale: 0.064
  });
  for (const map of [floorMat.map, floorMat.bumpMap]) {
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(5, 4);
  }
  function mesh(geo, mat, x, y, z) {
    const obj = new THREE.Mesh(geo, mat);
    obj.position.set(x, y, z);
    root.add(obj);
    return obj;
  }
  function block(mat, x, y, z, w, h, d, solid = false) {
    if (solid) physics.addBoxCenter(x, y, z, w, h, d);
    return mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
  }
  function use(type, label, x, z, radius = 3.5, extra = {}) {
    items.push({ type, label, pos: new THREE.Vector3(x, 0, z), radius, ...extra });
  }
  function ring(x, y, z, r, mat, wire = 0.055, sides = 56) {
    return mesh(new THREE.TorusGeometry(r, wire, 6, sides), mat, x, y, z);
  }
  function crystalDrop(x, y, z, r) {
    const obj = mesh(new THREE.OctahedronGeometry(r), crystal, x, y, z);
    obj.scale.y = 2.34;
    return obj;
  }
  block(floorMat, 0, -0.2, 0, halfW * 2, 0.4, halfD * 2);
  block(darkWoodMat, 0, height + 0.2, 0, halfW * 2, 0.4, halfD * 2, true);
  for (const s of [-1, 1]) {
    block(stoneMat, 0, height / 2, s * (halfD + 0.22), 2 * halfW + 1, height, 0.45, true);
    block(stoneMat, s * (halfW + 0.22), height / 2, 0, 0.45, height, 2 * halfD, true);
    for (const y of [0.24, 1, height - 1, height - 0.28]) {
      block(trimMat, s * (halfW - 0.05), y, 0, 0.16, 0.13, halfD * 2);
      block(trimMat, 0, y, s * (halfD - 0.05), 2 * halfW, 0.13, 0.16);
    }
    for (let i = -2; i <= 2; i++) {
      const z = i * halfD * 0.39,
        x = s * (halfW - 0.17);
      block(darkWoodMat, x, 4.6, z, 0.24, 5.65, 3.55);
      block(crystal, x - s * 0.14, 4.6, z, 0.12, 5.25, 3.15);
      for (const k of [-1, 0, 1]) block(trimMat, x - s * 0.25, 4.6, z + k * 1.45, 0.15, 5.34, 0.09);
      for (const y of [2.1, 3.7, 5.35, 7.05]) block(trimMat, x - s * 0.26, y, z, 0.17, 0.085, 3.1);
      const arch = ring(x - s * 0.27, 5.5, z, 1.42, trimMat, 0.09, n);
      arch.rotation.y = Math.PI / 2;
      if (i !== 0) {
        const bx = s * (halfW - 7.2);
        mesh(new THREE.CylinderGeometry(0.34, 0.49, height, n), woodMat, bx, height / 2, z);
        physics.addCylinder(bx, z, 0.47, 0, height);
        for (const y of [0.27, 0.63, height - 1.2, height - 0.7]) {
          mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.22, n), trimMat, bx, y, z);
        }
        for (const b of [-1, 1])
          block(woodMat, bx + b * 1.12, height - 1.05, z, 3.3, 0.32, 0.45).rotation.z = b * 0.63;
        block(woodMat, 0, height - 0.21, z, halfW * 2, 0.42, 0.5);
      }
    }
  }
  // Recessed panels, embroidered banners and faceted wall lights.
  for (const dir of [-1, 1]) {
    const z = dir * (halfD - 0.06);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const x = s * (4.7 + ((halfW - 6.5) * i) / 2.5);
        block(darkWoodMat, x, height / 2, z, 0.31, height, 0.2);
        block(trimMat, x, height / 2, z - dir * 0.12, 0.083, height - 0.36, 0.1);
      }
      const x = s * 7.16;
      block(fabricMat, x, height - 3.35, z - dir * 0.12, 3.08, 4.95, 0.13);
      for (const a of [-1, 1]) block(trimMat, x + a * 1.37, height - 3.36, z - dir * 0.21, 0.048, 4.95, 0.04);
      for (const r of [0.96, 0.69]) ring(x, height - 3.1, z - dir * 0.236, r, trimMat, 0.04, n);
      for (let i = 0; i < n; i++) {
        const a = (i * Math.PI * 2) / n;
        block(
          ivory,
          x + 0.62 * Math.sin(a),
          height - 3.1 + 0.62 * Math.cos(a),
          z - dir * 0.253,
          0.064,
          0.84,
          0.055
        ).rotation.z = -a;
      }
      crystalDrop(x, height - 3.1, z - dir * 0.31, 0.245);
      const cx = s * (halfW - 4.4);
      for (let i = -2; i <= 2; i++) {
        const y = height * 0.56;
        const len = 2.61 - Math.abs(i) * 0.57;
        const u = cx + i * 0.68;
        block(trimMat, u, y, z - dir * 0.116, 0.64, len * 2 + 0.21, 0.12);
        block(crystal, u, y, z - dir * 0.19, 0.49, len * 2, 0.12);
        for (const a of [-1, 1]) block(trimMat, u, y + a * len * 0.52, z - dir * 0.27, 0.6, 0.065, 0.08);
      }
      ring(cx, height * 0.56, z - dir * 0.29, 1.46, trimMat, 0.079, n);
      ring(cx, height * 0.56, z - dir * 0.3, 1.16, trimMat, 0.04, n);
    }
    for (const y of [1.3, height - 1.33]) block(woodMat, 0, y, z, halfW * 2, 0.22, 0.24);
  }
  const blueprints = {
    woodMat,
    darkWoodMat,
    trimMat,
    metalMat: trimMat,
    stoneMat,
    fabricMat,
    cushionMat: fabricMat,
    y: 0
  };
  const textiles = (x, z, w, d) => {
    block(fabricMat, x, 0.025, z, w, 0.04, d);
    for (const s of [-1, 1]) {
      block(trimMat, x + s * (w / 2 - 0.26), 0.051, z, 0.07, 0.015, d - 0.41);
      block(trimMat, x, 0.051, z + s * (d / 2 - 0.26), w - 0.41, 0.015, 0.07);
    }
  };
  // A clear central aisle across the hall, with four alcoves for the original interactions.
  const side = (variant % 2 ? -1 : 1) * (halfW - 3.65),
    back = -halfD + 3.7;
  for (const s of [-1, 1]) {
    const x = s * side;
    textiles(x, back + 0.7, 5.9, 6.4);
    textiles(x, -back, 5.9, 6.3);
    block(woodMat, x, 1.05, 0, 5.6, 2.1, 0.26, true);
    for (let i = -2; i <= 2; i++) crystalDrop(x + i * 0.87, 2.12 + 0.12 * Math.cos(i), 0, 0.31);
    root.add(buildRealisticSofa3D({ ...blueprints, x: s * 7.3, z: 3.2, rotY: Math.PI }));
    physics.addBoxCenter(s * 7.3, 0.53, 3.2, 3.6, 1.1, 1.2, { blockCam: false });
    use('sit_seat', 'Ngồi nghỉ', s * 7.3, 2.2, 2.8, {
      seatPos: new THREE.Vector3(s * 7.3, 0.6, 3),
      seatFacing: Math.PI
    });
    root.add(buildRealisticTableAndChairs3D({ ...blueprints, x: s * 7.3, z: -1 }));
    physics.addBoxCenter(s * 7.3, 0.56, -1, 2.45, 1.1, 3.2, { blockCam: false });
    textiles(s * 7.3, 1, 5.4, 7.8);
  }
  root.add(buildRealisticBed3D({ ...blueprints, x: side, z: back, quiltHex: cloth }));
  root.add(buildRealisticStorageVault3D({ ...blueprints, x: -side, z: back }));
  root.add(buildRealisticKitchenHearth3D({ ...blueprints, x: -side, z: -back, rotY: Math.PI }));
  root.add(buildRealisticTableAndChairs3D({ ...blueprints, x: side, z: -back }));
  for (const [x, z, w, d, h] of [
    [side, back, 2.55, 3.45, 1.2],
    [-side, back, 3.4, 1.44, 2.1],
    [-side, -back, 3.6, 1.54, 2.6],
    [side, -back, 2.4, 3.2, 1.1]
  ]) {
    physics.addBoxCenter(x, h * 0.5, z, w, h, d, { blockCam: false });
  }
  use('sleep_bed', 'Nghỉ trên giường', side, back + 1.8);
  use('open_storage', 'Mở kho chứa đồ', -side, back + 1);
  use('cook_stove', 'Nấu ăn', -side, -back - 1);
  if (villa) use('magic_research', 'Nghiên cứu phép thuật', side, -back - 1);
  textiles(0, 0, 6.8, halfD * 2 - 0.65);
  for (let i = -2; i <= 2; i++) {
    const z = i * halfD * 0.37;
    for (const r of [1.4, 1.95, 2.11]) ring(0, 0.089, z, r, trimMat, 0.034, n).rotation.x = Math.PI / 2;
    for (let j = 0; j < n; j++) {
      const a = (j * Math.PI * 2) / n;
      block(ivory, Math.sin(a) * 0.85, 0.085, z + Math.cos(a) * 0.85, 0.1, 0.04, 1.34).rotation.y = a;
    }
  }
  for (const z of [-halfD * 0.55, 0, halfD * 0.55]) {
    const y = height - 2.5;
    block(trimMat, 0, y + 1.32, z, 0.12, 2.5, 0.12);
    for (const r of [1.26, 1.99]) ring(0, y, z, r, trimMat, 0.09).rotation.x = Math.PI / 2;
    crystalDrop(0, y - 0.46, z, 0.63);
    for (let i = 0; i < n; i++) {
      const a = (i * Math.PI * 2) / n;
      const x = 2 * Math.sin(a),
        pz = z + 2 * Math.cos(a);
      crystalDrop(x, y - 0.32, pz, 0.24);
      block(trimMat, x * 0.5, y + 0.22, z + (pz - z) * 0.5, 0.08, 0.08, 2.02).rotation.y = a;
    }
  }
  function doorway(s, label) {
    const z = s * (halfD - 0.16);
    block(woodMat, 0, 2.24, z, 4.6, 4.48, 0.35);
    for (let i = -3; i <= 3; i++) block(darkWoodMat, i * 0.57, 2.22, z - s * 0.2, 0.06, 4.3, 0.1);
    for (const k of [-1, 1]) {
      block(trimMat, 2.2 * k, 2.37, z - s * 0.25, 0.2, 4.7, 0.18);
      mesh(new THREE.SphereGeometry(0.16, 12, 8), trimMat, k * 0.44, 1.82, z - s * 0.34);
    }
    block(trimMat, 0, 4.52, z - s * 0.2, 4.74, 0.2, 0.28);
    ring(0, 2.52, z - s * 0.27, 1.21, trimMat, 0.078, n);
    const mat = new THREE.MeshBasicMaterial({ map: createRoomSignTexture(label, '', '#ffe5bb') });
    mesh(new THREE.PlaneGeometry(4.5, 1.15), mat, 0, 5.28, z - s * 0.17).rotation.y = s === 1 ? Math.PI : 0;
  }
  doorway(1, 'Ra ngoài');
  use('leave_home', 'Ra ngoài', 0, halfD - 1, 3.9);
  if (entry.door) {
    doorway(-1, villa ? 'Cầu thang và hầm phép' : 'Gian nhà trong');
    use('original_home', villa ? 'Đến cầu thang và các tầng riêng' : 'Vào gian nhà trong', 0, -halfD + 1, 4);
  } else {
    for (const r of [2.15, 3.3, 3.65]) ring(0, 5, -halfD + 0.24, r, trimMat, 0.12, n);
    crystalDrop(0, 5, -halfD + 1.22, 1.57);
  }
  for (const s of [-1, 1]) {
    const x = s * 6.5;
    for (let k = -2; k <= 2; k++) {
      const h = 1.15 + 2 * (1 + Math.cos(k * 1.62 + variant));
      crystalDrop(x + k * 0.88, 1.33 + h * 0.36, -halfD + 1.66, h * 0.252);
    }
    block(woodMat, x, 0.55, -halfD + 1.6, 5.2, 1.1, 2.25, true);
    block(trimMat, x, 1.14, -halfD + 1.6, 5.38, 0.15, 2.36);
    const l = new THREE.PointLight(light, 42, 18);
    l.position.set(x, 4.5, -halfD + 4);
    root.add(l);
  }
  root.add(new THREE.HemisphereLight(0xfff1da, 0xffdfec, 1.55));
  physics.addRoomZone({
    minX: -halfW,
    maxX: halfW,
    minZ: -halfD,
    maxZ: halfD,
    minY: -1,
    maxY: height,
    building: entry.title || name,
    floor: 'Đại sảnh',
    room: 2 * halfW + ' × ' + 2 * halfD + ' m'
  });
  batchRigid(root);
  return { root, physics, items, halfW, halfD, height };
}
