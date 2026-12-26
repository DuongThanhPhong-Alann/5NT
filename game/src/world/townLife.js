import * as THREE from 'three';
import { copyResident } from './costume.js';
import { buildMerfolk, waterForm } from './merfolk.js';
import { counters, cultures } from '../data/localGoods.js';
import { contactShadow } from './sanctumDetails.js';
import { compactDevice, batchRigid } from '../graphics/sceneTools.js';

const names = [
  'An',
  'Chi',
  'Khôi',
  'Hạ',
  'Sa',
  'Thư',
  'Bình',
  'Vũ',
  'Thi',
  'Hạc',
  'Vi',
  'Khánh',
  'Sơn',
  'Tùng',
  'Lam',
  'Linh',
  'Yến',
  'Đào',
  'Nhi',
  'Thảo',
  'Kha',
  'Nhật',
  'Mẫn',
  'Đan',
  'Thái',
  'Hân',
  'Diệp',
  'Lạc',
  'Hiên'
];
const titles = {
  vendor: 'Chủ quầy',
  buyer: 'Khách đi chợ',
  cook: 'Đầu bếp',
  server: 'Phục vụ',
  diner: 'Thực khách',
  child: 'Trẻ trong làng',
  artist: 'Vũ công',
  bard: 'Nhạc công',
  elder: 'Người kể chuyện',
  resident: 'Cư dân',
  miner: 'Thợ mỏ',
  smith: 'Thợ rèn',
  jeweler: 'Thợ kim hoàn',
  grower: 'Người làm vườn',
  fisher: 'Ngư dân',
  keeper: 'Người chăm thú',
  porter: 'Người vận chuyển',
  guard: 'Vệ binh tuần tra',
  operator: 'Điều vận viên',
  carver: 'Nghệ nhân điêu khắc',
  priest: 'Chủ lễ'
};
const gold = 0xebbc68,
  red = 0xcd483e,
  pale = 0xffedc6,
  oak = 0x6a4333;
const occupations = {
  kim: ['smith', 'jeweler', 'miner'],
  moc: ['grower', 'keeper', 'grower'],
  hoa: ['smith', 'miner', 'jeweler'],
  tho: ['jeweler', 'miner', 'smith'],
  thuy: ['fisher', 'keeper', 'jeweler']
};

export function buildWard(ctx, x, y, z) {
  const { id, jobs, stop, physics: p, batch, solid, base, trim, gem } = ctx;
  const [market] = cultures[id];
  const { add, beam } = batch.frame(x, y, z);
  const role = (job, a, b, yaw = 0, extra = {}) =>
    jobs.push({ role: job, x: x + a, y, z: z + b, yaw, ...extra });
  const box = (a, b, w, d, h = 0.95, c = base) => solid(x + a, y, z + b, w, h, d, c);
  if (id !== 'tho') {
    add('block', 'stone', base, 0, -0.35, 0, 58, 0.76, 45);
    p.addFloor(x - 29, x + 29, z - 22.5, z + 22.5, y + 0.03, 0.73);
  }
  for (let j = -6; j <= 6; j++) add('block', 'metal', trim, j * 4.45, 0.049, 0, 0.042, 0.018, 43);
  for (let j = -5; j <= 5; j++) add('block', 'metal', trim, 0, 0.049, j * 4, 56, 0.019, 0.042);
  stop(market, x, z + 4, y + 0.06);
  stop('Quán ' + cultures[id][1], x - 8, z + 14, y + 0.06, 1.03);
  for (let i = 0; i < 6; i++) {
    const a = (i - 2.5) * 7,
      b = -10;
    const c = [red, gem, 0x435278, base, 0x47855b, trim][i];
    box(a, b, 5.2, 1.36, 1.05, oak);
    add('block', 'metal', trim, a, 0.97, b, 5.44, 0.18, 1.49);
    for (const s of [-1, 1]) {
      add('column', 'metal', trim, a + s * 2.38, 1.78, b, 0.13, 3.65, 0.13);
      add('orb', 'glow', 0xffbd4c, a + s * 2.38, 2.65, b + 0.34, 0.19, 0.41, 0.19);
    }
    for (let k = -4; k <= 4; k++) {
      const cloth = k % 2 ? c : pale;
      add('block', 'stone', cloth, a + k * 0.62, 3.66, b - 0.74, 0.625, 0.17, 4.55, 0, 0.21);
      add('orb', 'stone', cloth, a + k * 0.62, 3.02, b + 1.46, 0.309, 0.41, 0.11);
      const u = a + k * 0.48;
      if (Math.abs(k) > 3) continue;
      if (i === 0)
        for (let q = 0; q < 3; q++)
          add(
            'orb',
            'stone',
            [red, 0x97b64d, 0xffad47][q],
            u,
            1.23 + 0.22 * (q === 2),
            b + 0.31 - q * 0.25,
            0.235,
            0.205,
            0.23
          );
      if (i === 1) add('ring', 'metal', gold, u, 1.32, b, 0.2, 0.22, 0.42);
      if (i === 2) {
        add('gem', 'metal', pale, u, 1.45, b, 0.123, 0.54, 0.07);
        add('block', 'metal', gold, u, 1.27, b, 0.4, 0.081, 0.13);
      }
      if (i === 3) add('dome', 'metal', k % 2 ? trim : 0x84a2ae, u, 1.1, b, 0.24, 0.43, 0.33);
      if (i === 4)
        for (let q = -1; q <= 1; q++)
          add('leaf', 'green', 0x63b668, u + q * 0.1, 1.31, b, 0.106, 0.36, 0.098, -q * 0.54);
      if (i === 5) add('shard', 'jewel', gem, u, 1.07, b, 0.17, 0.44 + 0.16 * Math.cos(k), 0.18, 0.1 * k);
    }
    // Each guild crowns its canopy with its trade sign.
    if (id === 'moc') {
      for (let j = -3; j <= 3; j++)
        add(
          'leaf',
          'green',
          j % 2 ? 0x548935 : 0x80bb41,
          a + 0.41 * j,
          4,
          b,
          0.47,
          1.55,
          0.31,
          -0.34 * j,
          0.47
        );
      for (let j = 0; j < 5; j++)
        add(
          'orb',
          'stone',
          pale,
          a + 0.29 * Math.cos(1.257 * j),
          4.42 + 0.29 * Math.sin(1.257 * j),
          b + 0.7,
          0.2,
          0.23,
          0.12
        );
    } else if (id === 'thuy') {
      for (let j = -4; j <= 4; j++)
        add('orb', 'jewel', j % 2 ? 0xeba5a8 : 0xf7d8be, a + 0.25 * j, 4.32, b, 0.34, 1.49, 0.2, -j * 0.27);
      add('orb', 'glow', pale, a, 4.09, b + 0.3, 0.52, 0.52, 0.52);
    } else if (id === 'tho') {
      for (let j = -3; j <= 3; j++)
        add(
          'shard',
          'jewel',
          j % 2 ? 0x8961bb : gem,
          a + 0.54 * j,
          3.76,
          b,
          0.35,
          2.42 - 0.48 * Math.abs(j),
          0.37,
          -j * 0.18
        );
    } else if (id === 'kim') {
      add('ring', 'metal', gold, a, 4.52, b, 1.08, 1.08, 1.4);
      for (const s of [-1, 1]) {
        add('gem', 'metal', pale, a, 4.57, b + 0.1, 0.22, 1.6, 0.15, s * 0.76);
        add('block', 'metal', gold, a + s * 0.6, 3.93, b + 0.12, 0.91, 0.13, 0.19, s * 0.76);
      }
    } else {
      for (let j = -3; j <= 3; j++)
        add(
          'leaf',
          j % 2 ? 'glow' : 'metal',
          j % 2 ? 0xff9629 : 0xb52315,
          a + 0.38 * j,
          4.08,
          b,
          0.34,
          1.86 - 0.34 * Math.abs(j),
          0.26,
          0.22 * Math.sin(j)
        );
    }
    role('vendor', a, b - 1.16, 0, { stall: i });
    role('buyer', a + 0.53, b + 1.44, Math.PI, { stall: i });
  }
  // Kitchen and tea house. Clear serving aisle down the centre.
  box(-21, 9, 2, 9, 1.06);
  add('dome', 'stone', base, -17, 5.5, 9, 10, 3.8, 9);
  for (const a of [-24, -10])
    for (const b of [4, 14]) {
      add('column', 'stone', oak, a, 2.91, b, 0.28, 6, 0.28);
      p.addCylinder(x + a, z + b, 0.27, y, y + 6);
      add('orb', 'glow', 0xffb966, a, 4.9, b, 0.52, 0.83, 0.52);
    }
  for (let k = -2; k <= 2; k++) {
    add('orb', 'metal', 0x373747, -21, 1.26, 9 + k * 1.52, 0.69, 0.38, 0.67);
    add('plate', 'glow', k % 2 ? 0xff793b : gem, -21, 1.52, 9 + k * 1.52, 0.55, 0.13, 0.55);
  }
  role('cook', -19.35, 9, -Math.PI / 2);
  role('server', -17.4, 9, Math.PI / 2);
  for (const b of [6.1, 12.3]) {
    box(-13.3, b, 3.4, 1.36, 0.91, oak);
    for (const s of [-1, 1]) {
      box(-13.3, b + s * 1.42, 2.25, 0.76, 0.51, base);
      add('plate', 'stone', pale, -13.3, 1, b + s * 0.32, 0.33, 0.16, 0.31);
      add('orb', 'stone', 0xf69d4c, -13.3, 1.086, b + s * 0.32, 0.26, 0.07, 0.25);
      role('diner', -13.3, b + s * 1.39, s === 1 ? Math.PI : 0);
    }
  }
  for (const [j, job] of occupations[id].entries()) {
    const a = 22,
      b = 3 + 6 * j;
    role(job, a - 1.84, b, Math.PI / 2, { workbench: true });
    if (job === 'grower') {
      box(a, b, 1.64, 5, 0.45, oak);
      for (let i = -3; i <= 3; i++) {
        if (i === 0) continue;
        add('leaf', 'green', 0x429244, a, 0.85, b + i * 0.64, 0.44, 0.62, 0.33, i * 0.36);
        add('orb', 'jewel', i % 2 ? 0xf389cb : 0xeda62a, a, 1.38, b + i * 0.64, 0.19, 0.19, 0.19);
      }
    } else if (job === 'keeper' || job === 'fisher') {
      add('plate', 'stone', base, a + 1, 0.44, b, 2.35, 0.83, 2.35);
      add('plate', 'jewel', 0x3bc6d4, a + 1, 0.85, b, 2.25, 0.13, 2.25);
      p.addCylinder(x + a + 1, z + b, 2.29, y, y + 1);
      for (const i of [-1, 1]) {
        add('orb', 'jewel', 0xf2993d, a + 1, 0.96, b + i, 0.55, 0.27, 0.25);
        add('leaf', 'green', pale, a + 1.55, 0.96, b + i, 0.3, 0.25, 0.1);
      }
    } else if (job === 'miner') {
      add('rock', 'stone', base, a + 1, 1, b, 2, 2.5, 2.6);
      for (let k = -2; k <= 2; k++) add('shard', 'jewel', gem, a, 0.7, b + k * 0.63, 0.24, 1.54, 0.28, 0.4);
      p.addCylinder(x + a + 1, z + b, 1.94, y, y + 3);
    } else {
      box(a, b, 1.51, 3.52, 0.9, oak);
      add('block', 'metal', 0x4e5161, a, 1.12, b, 1.28, 0.45, 1.4);
      add('gem', 'glow', job === 'smith' ? 0xff8629 : gem, a, 1.46, b, 0.29, 0.16, 0.43);
      add('column', 'stone', base, a + 2.5, 2, b, 1.66, 4, 1.65);
      add('orb', 'glow', 0xff7446, a + 1.14, 1.65, b, 0.37, 1.11, 0.87);
      add('column', 'metal', trim, a + 2.5, 5, b, 0.82, 3, 0.82);
      p.addCylinder(x + a + 2.5, z + b, 1.5, y, y + 6.5);
    }
  }
  role('porter', 15, 4, 0);
  role('elder', -3, 15, Math.PI);
  role('artist', 0, 15, Math.PI);
  role('bard', 3, 15, Math.PI);
  for (let i = 0; i < 3; i++) role('child', 10.5, 5, 0, { turn: i * 2.0944 });
  for (const a of [-7, 7]) {
    add('column', 'metal', trim, a, 3.7, 17, 0.19, 7.5, 0.19);
    p.addCylinder(x + a, z + 17, 0.2, y, y + 7.6);
    add('shard', 'glow', gem, a, 7.4, 17, 0.66, 2.25, 0.66);
  }
  for (let j = -6; j <= 6; j++) {
    const h = 5 + 0.046 * j * j;
    add('orb', 'glow', j % 2 ? gem : 0xffac4e, j, h, 17, 0.34, 0.52, 0.34);
    beam([j, h + 0.35, 17], [j + 1, 5.35 + 0.046 * (j + 1) ** 2, 17], 0.059, trim);
  }
}

function handProp(rig, role, gem) {
  const g = new THREE.Group();
  const part = (geo, c, x, y, z) => {
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: c, roughness: 0.42 }));
    m.position.set(x, y, z);
    g.add(m);
    return m;
  };
  if (role === 'guard' || role === 'priest') {
    part(new THREE.CylinderGeometry(.035,.045,2.5,8),gold,0,.61,0);
    part(new THREE.OctahedronGeometry(.17),gem,0,1.93,0).scale.y=2;
  } else if (['smith', 'miner', 'jeweler', 'grower', 'fisher', 'keeper', 'cook','carver','operator'].includes(role)) {
    const length = role === 'fisher' ? 1.8 : 0.69;
    part(new THREE.CylinderGeometry(0.036, 0.046, length, 7), oak, 0, 0.1, 0.07).rotation.x = 1.17;
    if (role !== 'fisher')
      part(
        new THREE.BoxGeometry(role === 'miner' ? 0.52 : 0.26, 0.16, 0.15),
        role === 'cook' ? oak : 0x677889,
        0,
        0.24,
        0.39
      );
  } else if (role === 'bard') {
    part(new THREE.SphereGeometry(0.24, 12, 8), gold, 0, 0.19, 0).scale.z = 0.41;
    part(new THREE.BoxGeometry(0.09, 0.86, 0.07), oak, 0, 0.6, 0);
    for (let i = -1; i <= 1; i++)
      part(new THREE.BoxGeometry(0.009, 0.91, 0.012), pale, 0.024 * i, 0.52, 0.091);
  } else if (['server', 'diner'].includes(role)) {
    part(new THREE.CylinderGeometry(0.107, 0.078, 0.17, 12), pale, 0, 0.06, 0.08).rotation.x = 1.42;
  } else if (['buyer', 'vendor', 'porter'].includes(role)) {
    const size = role === 'porter' ? 0.52 : 0.23;
    part(new THREE.BoxGeometry(size, size, size), gem, 0, 0, 0.03);
    part(new THREE.BoxGeometry(size * 1.05, size * 0.27, size * 1.05), gold, 0, 0, 0.03);
  } else return;
  rig.rightArm.add(batchRigid(g));
  g.position.fromArray(rig.rightArm.userData.grip);
  return g;
}

// Only three active work benches per ward. Keep the moving pieces separate
// from the instanced counters and synchronise the work with the character.
function workbench(job, root, gem) {
  const { x, y, z, role } = job;
  const tending = role === 'keeper' || role === 'fisher',
    crop = role === 'grower';
  const group = new THREE.Group();
  root.add(group);
  const piece = (color, w, h, d) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(1, 8, 6),
      new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.22 })
    );
    m.scale.set(w, h, d);
    group.add(m);
    return m;
  };
  if (tending) {
    piece(gem, 0.41, 0.17, 0.16);
    piece(pale, 0.24, 0.18, 0.08).position.x = -0.38;
    for (const s of [-1, 1]) piece(0x132143, 0.04, 0.04, 0.04).position.set(0.24, 0.04, s * 0.122);
  } else if (crop) {
    piece(0x62a34b, 0.27, 0.42, 0.28).position.y = 0.39;
    piece(0xf4af44, 0.22, 0.23, 0.22).position.y = 0.83;
  } else {
    for (let i = 0; i < 9; i++) piece(i % 2 ? gem : 0xffb83a, 0.026, 0.077, 0.029);
  }
  return (t, phase, working) => {
    group.visible = working || tending || crop;
    const a = t * 3.7 + phase;
    if (tending) {
      const u = 0.72 * t + phase;
      group.position.set(
        x + 2.63 + Math.sin(u) * 1.18,
        y + 1.08 + 0.11 * Math.sin(a),
        z + 0.58 * Math.cos(u)
      );
      group.rotation.y = Math.atan2(0.58 * Math.sin(u), 1.18 * Math.cos(u));
      group.rotation.z = 0.17 * Math.cos(a);
    } else if (crop) {
      const u = (t * 0.095 + phase) % 1;
      const pick = THREE.MathUtils.smoothstep(u, 0.82, 0.96);
      group.position.set(x + 1.59 - 0.91 * pick, y + 0.45 + 0.62 * pick, z);
      group.scale.setScalar(0.18 + 0.82 * THREE.MathUtils.smoothstep(u, 0, 0.68) - 0.72 * pick);
    } else {
      const u = ((a + Math.PI * 1.52) % (Math.PI * 2)) / 2.65;
      group.visible = working && u < 1;
      group.position.set(x + 1.35, y + 1.45, z);
      if (group.visible)
        group.children.forEach((m, i) => {
          m.position.set(
            u * 0.63 * Math.cos(i * 2.4),
            u * (1 - u) * (2 + (i % 4)),
            u * 0.75 * Math.sin(i * 2.4)
          );
          m.rotation.z = i + 0.71 * u;
        });
    }
  };
}

export function townShift(hour) {
  return hour < 5 || hour >= 22
    ? 'rest'
    : hour < 7
      ? 'setup'
      : hour < 18
        ? 'market'
        : hour < 21
          ? 'festival'
          : 'closing';
}
export function staffWard(id, jobs, villagers, root, interactables) {
  const sea = id === 'thuy',
    actors = [];
  const stage = jobs.find((job) => job.role === 'artist');
  const gem = { kim: gold, tho: 0xffbf76, moc: 0x76f49a, thuy: 0x78eafa, hoa: 0xfc7960 }[id];
  for (const [i, job] of jobs.entries()) {
    // Draw the sea ward from the existing 200 residents, retaining the plaza flyers.
    const resident = sea ? villagers[45 + i] : villagers[i % 10];
    if (sea) resident.local = true;
    const rig = sea ? resident.rig : copyResident(resident.rig);
    const { group } = rig;
    group.visible = false;
    group.scale.setScalar((job.role === 'child' ? 0.65 : 0.94) + 0.06 * Math.sin(i * 7.3));
    if (!sea) {
      root.add(group);
      group.add(contactShadow(1.21, 0.92, 0.36));
    }
    group.position.set(job.x, job.y, job.z);
    const prop = handProp(rig, job.role, gem);
    const actor = { ...job, rig, prop, phase: Math.random() * 6.28, female: resident.female, number: i };
    if (job.workbench) actor.work = workbench(job, root, gem);
    actors.push(actor);
    if (job.role !== 'buyer') {
      actor.item = {
        type: 'town',
        label: 'Trò chuyện • ' + (job.role === 'vendor' ? counters[job.stall] : titles[job.role]),
        actor,
        pos: group.position,
        radius: job.role === 'vendor' ? 4.3 : 3.3
      };
      interactables.push(actor.item);
    }
  }
  return {
    actors,
    update(player, dt, t, hour) {
      const shift = townShift(hour);
      for (const a of actors) {
        const { rig, role, stall, phase, prop, walker } = a;
        const { x, y, z } = walker ? walker.pos : a;
        const g = rig.group,
          d = (x - player.x) ** 2 + (z - player.z) ** 2 + (y - player.y) ** 2;
        const rest =
          !walker && shift === 'rest' && !['elder', 'resident', 'miner', 'cook', 'diner', 'bard','operator'].includes(role);
        g.visible = !rest && d < (compactDevice ? 2304 : 7056);
        a.work?.(t, a.phase, g.visible && shift === 'market');
        if (!g.visible) continue;
        let px = x,
          pz = z,
          yaw = a.yaw,
          sw = 0,
          left = 0,
          right = 0,
          lift = 0.08,
          lean = 0;
        const beat = Math.sin(t * 3.7 + phase),
          chat = Math.sin(t * 1.83 + phase);
        if (walker) {
          yaw = walker.yaw;
          sw = walker.moving ? .57*Math.sin(t*8.7+phase) : 0;
          left = -.21 + chat*.14;
          right = role==='porter' ? -1.34 : role==='guard' ? -.22 : -.41 + .21*chat;
          if (role==='porter') prop.visible = walker.deliveries%2===0;
        } else if (role === 'priest') {
          right = -.54 - Math.max(0,beat)*.96;
          left = -1.8 + .52*chat;
          lean = .21*(1+beat);
        } else if (role === 'vendor' || role === 'buyer') {
          // Shared cycle for both ends of a sale. The parcel changes hands at
          // the midpoint, then the customer takes it back to the promenade.
          const u = (t * 0.068 + stall * 0.38) % 1;
          const travel =
            THREE.MathUtils.smoothstep(u, 0.43, 0.87) + 1 - THREE.MathUtils.smoothstep(u, 0, 0.26);
          if (role === 'buyer') {
            if (shift === 'festival') {
              const arrival =
                THREE.MathUtils.smoothstep(hour, 18, 18.28) *
                (1 - THREE.MathUtils.smoothstep(hour, 20.72, 21));
              const seat = stage.x + (stall - 2.5) * 2.36;
              // Approach along the market aisle before turning towards the stage.
              px = THREE.MathUtils.lerp(px, seat, THREE.MathUtils.smoothstep(arrival, 0.02, 0.56));
              pz = THREE.MathUtils.lerp(
                pz + travel * 6 * (1 - arrival),
                stage.z - 4.5 - (stall % 2) * 1.65,
                arrival
              );
              yaw = arrival > 0.92 ? Math.atan2(stage.x - px, stage.z - pz) : hour < 20 ? 0 : Math.PI;
              sw = arrival < 0.96 ? 0.42 * Math.sin(t * 7.1) : 0;
              right = -1 + 0.48 * beat;
              prop.visible = false;
            } else {
              pz += travel * 6;
              yaw = u > 0.43 && u < 0.95 ? 0 : Math.PI;
              sw = travel > 0.02 && travel < 0.98 ? 0.46 * Math.sin(t * 7.6) : 0;
              right = u > 0.2 && u < 0.42 ? -1.56 : -0.43;
              prop.visible = u > 0.325 && u < 0.92;
            }
          } else {
            right =
              shift === 'festival'
                ? -0.45
                : -0.28 - 1.36 * Math.sin(Math.PI * THREE.MathUtils.smoothstep(u, 0.18, 0.47));
            left = -0.4 + 0.34 * chat;
            prop.visible = shift !== 'festival' && u > 0.12 && u < 0.325;
          }
        } else if (role === 'diner') {
          if (!sea) {
            lift = -0.39;
            rig.leftLeg.rotation.x = rig.rightLeg.rotation.x = -1.12;
          }
          right = -1.35 - 0.76 * Math.max(0, chat);
          left = -0.76;
          lean = 0.12 * beat;
        } else if (role === 'porter' || role === 'server' || role === 'resident') {
          const range = a.range ?? (role === 'porter' ? 10 : role === 'server' ? 5 : 3);
          const u = ((t * (role === 'server' ? 1.33 : 1.78)) / range + phase) % 3;
          const v = Math.min(1, u) - THREE.MathUtils.clamp(u - 1.5, 0, 1);
          const step = role === 'resident' ? range * (v - 0.5) : range * v;
          if (role === 'resident') {
            px += Math.cos(yaw) * step;
            pz -= Math.sin(yaw) * step;
          } else if (role === 'server') {
            // Collect the order at the stove, then serve alternate tables.
            const cycle = t * 0.11 + phase,
              pass = cycle % 1;
            const serving =
              THREE.MathUtils.smoothstep(pass, 0.05, 0.4) *
              (1 - THREE.MathUtils.smoothstep(pass, 0.59, 0.94));
            px = x - 0.55 + serving * 2.31;
            pz = z + (Math.floor(cycle) % 2 ? 1 : -1) * 2.96 * serving;
            yaw = pass < 0.59 ? Math.PI / 2 : -Math.PI / 2;
            prop.visible = pass > 0.06 && pass < 0.55;
            sw = serving > 0.03 && serving < 0.97 ? 0.4 * Math.sin(t * 7.7) : 0;
          } else {
            pz += step;
            prop.visible = u < 1.3;
          }
          if (role !== 'server' && (u < 1 || (u >= 1.5 && u < 2.5))) {
            yaw = (role === 'resident' ? yaw + Math.PI / 2 : 0) + (u > 1 ? Math.PI : 0);
            sw = Math.sin(t * 7 + phase) * 0.44;
          }
          right = role === 'resident' ? 0.53 * sw : -1.29;
        } else if (role === 'child') {
          const angle = t * 1.3 + a.turn;
          px += 3 * Math.cos(angle);
          pz += 3 * Math.sin(angle);
          yaw = -angle;
          sw = 0.76 * Math.sin(t * 12 + phase);
          lift += Math.abs(sw) * 0.17;
        } else if (role === 'artist' || role === 'bard' || role === 'elder') {
          const festive = shift === 'festival';
          if (role === 'artist') {
            yaw += t * (festive ? 3 : 0.95);
            left = -1.3 + beat;
            right = -1.3 - beat;
            lift += 0.31 * Math.abs(beat);
          } else {
            left = -0.58 + 0.36 * chat;
            right = role === 'bard' ? -1.26 + 0.09 * beat : -0.7 + 0.43 * beat;
          }
        } else {
          const work = shift === 'market' || role === 'cook' || role === 'miner';
          lean = work ? 0.18 + 0.15 * beat : 0;
          right = work ? -1.28 + beat * (role === 'fisher' ? 0.16 : 0.81) : -0.32;
          left = work ? -0.78 : -0.12;
          if (prop) prop.visible = work;
        }
        const near = (player.x - px) ** 2 + (player.z - pz) ** 2 < 10 && Math.abs(player.y - y) < 4;
        if (near && role !== 'child' && role !== 'diner' && role !== 'buyer') {
          yaw = Math.atan2(player.x - px, player.z - pz);
          left = -1.14 + 0.49 * chat;
        }
        if (sea) {
          if (!a.form) {
            a.form = buildMerfolk(id, a.female, a.number + 1, true, rig.seaPalette);
            g.add(a.form.group);
          }
          waterForm(rig, a.form, 1, dt, !!sw);
          lift = (role==='diner' ? .35 : walker?.ride ? .08 : 1.25) + 0.12 * chat;
        }
        g.position.set(px, y + lift, pz);
        g.rotation.set(lean + (sea ? 0.24 : 0), yaw, 0, 'YXZ');
        if (role !== 'diner') {
          rig.leftLeg.rotation.x = sw;
          rig.rightLeg.rotation.x = -sw;
        }
        rig.leftArm.rotation.x = left - 0.54 * sw;
        rig.rightArm.rotation.x = right + 0.48 * sw;
      }
    }
  };
}

export function townDialogue(game, a) {
  const id = game.currentRegion,
    [market, dish, festival, stone, hint] = cultures[id];
  const role = a.role,
    shift = townShift(game.envSystem.worldHour);
  let line = hint,
    action;
  function option(label, fn) {
    action = {
      label,
      onClick: () => {
        game._closeDialogue();
        fn();
      }
    };
  }
  if (role === 'vendor') {
    const title = counters[a.stall];
    line =
      'Mời bạn ghé quầy ' +
      title.toLowerCase() +
      '. ' +
      (a.stall === 5 ? 'Món đặc sản ở đây là ' + stone + '.' : 'Tôi thu mua cả hàng bạn mang theo.');
    option('Xem hàng', () => game._openMarketTradeModal('local', a.stall));
  } else if (role === 'cook' || role === 'server') {
    line = 'Món hôm nay là ' + dish + '. Một phần giá 18 vàng, giúp giảm 5 giây hồi các chiêu đang chờ.';
    option('Dùng món • 18 vàng', () => {
      if (game.playerGold < 18) return game._showToast('Bạn cần 18 vàng để dùng món.');
      game.playerGold -= 18;
      game.cooldowns = game.cooldowns.map((t) => Math.max(0, t - 5));
      game._syncGoldHUD();
      game._saveProgress();
      game._showToast('Đã thưởng thức ' + dish + '.');
    });
  } else if (['smith', 'jeweler', 'keeper', 'grower', 'fisher', 'miner','carver'].includes(role)) {
    const [key, name] =
      (role === 'keeper' || role === 'fisher') && id!=='moc'
        ? ['fish', 'cá']
        : role === 'grower' || role === 'keeper'
          ? ['lavender', 'oải hương']
          : [id + 'Gem', stone];
    const reward = key === 'fish' ? 74 : key === 'lavender' ? 57 : 85;
    line =
      'Tôi cần một phần ' +
      name +
      ' cho ca làm này. Bạn mang đến giúp tôi nhé? Tôi sẽ trả ' +
      reward +
      ' vàng. Quầy hàng ở ' +
      market +
      ' có bán đấy.';
    if (a.supplied) line = 'Cảm ơn bạn đã giao hàng. ' + hint;
    else
      option('Giao ' + name, () => {
        if (a.supplied || !game.inventory[key]) return game._showToast('Bạn chưa có ' + name + '.');
        game.inventory[key]--;
        a.supplied = true;
        game.playerGold += reward;
        game._syncGoldHUD();
        game._saveProgress();
        game._showToast('Giao hàng thành công • +' + reward + ' vàng');
      });
  } else if (role === 'operator') {
    const train=game.activeKingdom.transit.lines.find(l=>l.kind==='thermal'||l.kind==='rail');
    if(train)line=train.name+' dừng ở '+train.stops.map(s=>s.label).join(' → ')+'. Đứng trong vòng sáng dưới bảng ga rồi chọn bến. Bạn có thể xuống sớm ở ga kế tiếp.';
  } else if (role==='porter' && a.walker) {
    line='Tôi chuyển hàng theo tuyến '+a.walker.visits.join(' → ')+'. Chuyến tới tôi sẽ quay về lấy hàng.';
  } else if (role==='priest') {
    line='Mời bạn ở lại dự '+festival+'. Từ 18 giờ đến 21 giờ, chúng tôi thắp đèn và làm lễ ở quảng trường.';
  } else if (['artist', 'bard', 'child', 'diner'].includes(role)) {
    line =
      shift === 'festival'
        ? 'Cùng dự ' + festival + ' với chúng tôi đi!'
        : 'Từ 18 giờ đến 21 giờ có ' + festival + ' ở sân đèn phía nam chợ. Bạn nhớ ghé xem nhé!';
  } else if (role === 'elder') line = hint + ' Khi chợ mở, các xưởng thường cần người giao hàng.';
  game._openDialogue(
    names[a.number % names.length],
    titles[role] + ' • ' + market,
    [line],
    null,
    null,
    action
  );
}

// Wanderers use the existing district routes. Near the player they pause for
// conversation and turn back at walls instead of disappearing inside houses.
export function updateWalkers(game, kd, dt, t) {
  const player = game.playerPos,
    hour = game.envSystem.worldHour;
  const night = hour < 5 || hour >= 22;
  for (const [index, v] of kd.villagers.entries()) {
    if (v.local) continue;
    const { group } = v.rig;
    if (!v.item) {
      v.role = 'resident';
      v.number = index;
      v.item = {
        type: 'town',
        label: 'Hỏi đường • ' + names[index % names.length],
        actor: v,
        pos: group.position,
        radius: 2.53
      };
      kd.interactables.push(v.item);
    }
    const near = group.visible && v.started && player.distanceToSquared(group.position) < 6.4;
    const waiting = near || Math.sin(t * 0.49 + v.phase * 8) > (night ? 0.42 : 0.91);
    const pace = night ? 0.68 : 1;
    v.angle ??= v.phase;
    if (!waiting) v.angle += dt * v.speed * pace;
    const a = v.angle,
      x = v.centerX + Math.cos(a) * v.r,
      z = v.centerZ + Math.sin(a) * v.r;
    const d = (x - player.x) ** 2 + (z - player.z) ** 2;
    if (d > (game.isPhone ? 6400 : 22500)) {
      group.visible = false;
      v.started = false;
      continue;
    }
    const floor = kd.getHeight(x, z);
    const depth = v.seaStyle ? THREE.MathUtils.smoothstep(-floor, 0.12, 2.45) : 0;
    const y = floor + depth * (1.18 + 0.12 * Math.sin(t * 2 + v.phase));
    if (Math.abs(y - player.y) > 40) {
      group.visible = false;
      v.started = false;
      continue;
    }
    if (
      game.physics.collidesHorizontal(x, z, y) ||
      kd.vaultLevel?.(x, z, y) != null ||
      (v.started && Math.abs(y - group.position.y) > 0.58)
    ) {
      if (v.started) {
        v.speed = -v.speed;
        v.angle = v.lastAngle;
      } else {
        group.visible = false;
        v.angle += 2.5 / v.r;
      }
      continue;
    }
    v.started = group.visible = true;
    v.lastAngle = a;
    group.position.set(x, y, z);
    if (depth > 0 && !v.merfolk) {
      v.merfolk = buildMerfolk('thuy', v.female, v.seaStyle, true, v.rig.seaPalette);
      group.add(v.merfolk.group);
    }
    if (!waiting) v.walkT += dt * 6.5 * pace;
    const blend = v.merfolk ? waterForm(v.rig, v.merfolk, depth, dt, !waiting) : 0;
    const dir = Math.sign(v.speed);
    group.rotation.set(
      blend * (0.53 + 0.07 * Math.sin(v.walkT * 0.75)),
      near ? Math.atan2(player.x - x, player.z - z) : Math.atan2(-Math.sin(a) * dir, Math.cos(a) * dir),
      0,
      'YXZ'
    );
    const sw = waiting ? 0 : Math.sin(v.walkT) * 0.42,
      stroke = 0.12 * Math.sin(v.walkT * 0.65);
    v.rig.leftLeg.rotation.x = sw * (1 - blend);
    v.rig.rightLeg.rotation.x = -sw * (1 - blend);
    v.rig.leftArm.rotation.x = THREE.MathUtils.lerp(-sw * 0.6, -0.16 + stroke, blend);
    v.rig.rightArm.rotation.x = near
      ? -1.2 + 0.31 * Math.sin(t * 5)
      : THREE.MathUtils.lerp(sw * 0.6, -0.16 - stroke, blend);
  }
}
