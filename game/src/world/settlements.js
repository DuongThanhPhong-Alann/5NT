import { districts, islands } from './realmLayout.js';
import { scenery } from './scenery.js';

const gems = [0xcb254d, 0x286dda, 0x15986f, 0xb385eb, 0xe7f7ff, 0xf69731, 0x41bfc6];
const ash = [0x28232b, 0x493334, 0x31292f, 0x533932, 0x332433];
const stone = [0x536273, 0x75849a, 0x56606a, 0x80746a, 0x685e70];
const wood = [0x63432d, 0x96603c, 0x845a43, 0x523827];
const shell = [0xe9d2bf, 0xf8deda, 0xacd9da, 0xc5b7eb, 0xebac99];
const clay = [0xb4542e, 0xde985d, 0xd9b489, 0x99582f, 0xb97950];
const pick = (list, i) => list[i % list.length];

function facade({ add, beam }, w, h, d, base, trim, accent, style, raised) {
  const y = raised,
    z = d + 0.22;
  const fine = (type, mat, color, x, y, z, w, h, d, roll = 0) =>
    add(type, mat, color, x, y, z, w, h, d, roll, 0, 0, true);
  const gate = 1.28 + 0.12 * (style % 4);
  fine('block', 'stone', 0x251e20, 0, y + 1.52, z, 2 * gate, 3.04, 0.42);
  fine('orb', 'stone', 0x241d20, 0, y + 3, z, gate, gate * 1.15, 0.23);
  fine('arch', 'metal', trim, 0, y + 3, z + 0.28, gate * 1.1, gate * 1.28, 2.8);
  for (let i = -3; i <= 3; i++) {
    const x = i * gate * 0.27;
    fine('block', 'stone', i % 2 ? 0x664637 : 0x50362a, x, y + 1.5, z + 0.23, gate * 0.25, 2.95, 0.08);
  }
  for (const side of [-1, 1]) {
    fine('column', 'stone', trim, side * gate * 1.09, y + 1.5, z + 0.28, 0.23, 3, 0.23);
    for (const dy of [0.65, 2.4])
      fine('block', 'metal', trim, side * gate * 0.52, y + dy, z + 0.31, gate * 0.93, 0.1, 0.09);
    fine('ring', 'metal', 0xf2b354, side * 0.27, y + 1.43, z + 0.33, 0.12, 0.15, 0.22);
    for (let j = 0; j < 1 + Number(h > 8); j++) {
      const x = side * w * 0.62,
        cy = y + 2.65 + j * 3.65,
        r = 0.64 + 0.09 * (style % 3);
      fine('orb', 'light', 0xffdb97, x, cy, z, r, r * 1.47, 0.21);
      fine('ring', 'metal', trim, x, cy, z + 0.11, r, r * 1.52, 1.9);
      fine('block', 'stone', base, x, cy, z + 0.24, 0.12, r * 3, 0.1);
      fine('block', 'stone', base, x, cy, z + 0.24, 2 * r, 0.12, 0.1);
      fine('block', 'stone', trim, x, cy - r * 1.55, z, 2 * r + 0.65, 0.23, 1.07);
    }
    beam([side * w * 0.96, y + 4.6, z], [0, y + 5.9 + (style % 3), z], 0.22, trim, 'metal', 'rib', true);
  }
  fine('gem', 'jewel', accent, 0, y + 5.7, z + 0.3, 0.65, 1.04, 0.59);
  for (let i = 0; i < 4; i++)
    fine('block', 'stone', base, 0, y - 0.14 - i * 0.24, z + 1 + i * 0.72, 4.7 + i * 0.5, 0.35, 2);
}

function dwelling(builder, id, home) {
  const { x, y, z, rot, w, h, d, style: i, district } = home;
  const f = builder.frame(x, y, z, rot),
    { add, beam } = f;
  const gem = pick(gems, i),
    base = pick({ kim: stone, moc: wood, thuy: shell, hoa: ash, tho: clay }[id], i);
  const trim = { kim: 0xb7b3a2, moc: 0xb58a54, thuy: 0xfde5c9, hoa: 0x955332, tho: 0xf0cd97 }[id];
  const fire = id === 'hoa',
    tree = id === 'moc',
    sea = id === 'thuy';
  const accent = fire ? pick([0xff6230, 0xfe341b, 0xff952a, 0xc73bfe], i) : gem;
  const rise = tree && (district === 0 || i % 3 === 1) ? 4 + (i % 7) : sea ? 1.35 : 0.68;
  const buried = id === 'kim' || (fire && i % 3 === 1) || (id === 'tho' && (district === 1 || i % 6 === 0));
  if (buried) {
    // Offset the rock shoulders to leave a sheltered doorway beneath the brow.
    for (let k = -2; k <= 2; k++) {
      const size = 1 + ((i + 3 + k) % 4) * 0.13;
      add(
        'rock',
        'stone',
        pick(fire ? ash : stone, i + k + 3),
        k * w * 0.68,
        h * 0.37,
        -d * 0.69,
        w * 0.97,
        h * size,
        d * 1.2,
        0.18 * Math.sin(i + k)
      );
    }
    add('rock', 'stone', base, 0, h + 1, -0.8, w * 1.42, h * 0.43, d * 1.69, 0.08 * Math.cos(i));
  }
  if (tree) {
    add('column', 'stone', base, 0, h * 0.59, -d * 0.4, w * 0.78, h * 1.55 + rise, d * 0.82);
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4 + 0.16;
      beam(
        [Math.cos(a) * w * 1.77, -0.65, Math.sin(a) * d * 1.61],
        [0, h * 0.66 + rise, -d * 0.5],
        1.22,
        base,
        'stone',
        'trunk'
      );
    }
    if (rise > 2) {
      for (const s of [-1, 1]) beam([s * 1.6, 0, d + rise * 1.4], [s * 1.6, rise, d + 1], 0.13, trim);
      for (let n = 0; n < rise * 3; n++)
        add('block', 'stone', wood[n % 4], 0, rise - n / 3 - 0.13, d + 1 + n * 0.47, 3.3, 0.35, 0.69);
    }
  }
  add('plate', 'stone', base, 0, rise * 0.5 - 0.4, 0, w * 1.25, rise + 0.8, d * 1.37);
  add('plate', 'stone', trim, 0, rise - 0.18, 0, w * 1.29, 0.39, d * 1.43);
  if (sea || (tree && i % 4 === 1)) {
    add('orb', 'stone', base, 0, rise + h * 0.43, 0, w, h * 0.59, d * 1.1);
    add(
      'dome',
      sea ? 'jewel' : 'stone',
      sea ? pick(shell, i + 1) : 0xbf5536,
      0,
      rise + h * 0.79,
      0,
      w * 1.27,
      h * 0.58,
      d * 1.29
    );
    for (let k = -4; k <= 4; k++) {
      const a = k * 0.33;
      beam(
        [w * 1.23 * Math.sin(a), rise + h * 0.78, d * 1.24 * Math.cos(a)],
        [0, rise + h * 1.41, 0],
        0.16,
        trim,
        'metal'
      );
      add('orb', 'light', 0xe6fff8, w * 1.2 * Math.sin(a), rise + h * 0.79, d * 1.21 * Math.cos(a), 0.3, 0.3, 0.3);
    }
    if (sea)
      for (let k = 0; k < 5; k++) {
        const xx = w * (k % 2 ? 1 : -1),
          yy = rise + h * 0.49 + k * 0.7;
        beam([xx * 0.7, rise, 0], [xx, yy, 0], 0.48, 0xc66572);
        beam([xx, yy - 1.3, 0], [xx + Math.sin(i + k) * 1.7, yy + 1, 0.8], 0.23, 0xf59787);
      }
  } else {
    add('column', 'stone', base, 0, rise + h * 0.5, 0, w, h, d);
    add('block', 'stone', base, 0, rise + h * 0.45, d * 0.65, w * 1.61, h * 0.91, d * 0.73);
    for (let j = 0; j < 3; j++)
      add(
        'plate',
        'stone',
        trim,
        0,
        rise + h - 0.32 + j * 0.31,
        0,
        w * (1.02 + j * 0.047),
        0.35,
        d * (1.19 + j * 0.04)
      );
    if (tree) {
      for (let k = 0; k < 9; k++) {
        const a = k * 2.4,
          foliage = pick([0x497430, 0x4f823d, 0x678e40, 0x924153, 0x925a91], i + Math.floor(k / 4));
        add(
          'rock',
          'green',
          foliage,
          Math.cos(a) * w * 0.72,
          h + rise + 1 + k * 0.4,
          Math.sin(a) * d * 0.69,
          w * 0.83,
          h * 0.32,
          d * 0.84
        );
        beam([0, rise + h - 1, 0], [Math.cos(a) * w * 1.45, h + rise, Math.sin(a) * d * 1.45], 0.43, base);
      }
    } else if (id === 'tho') {
      add('dome', 'stone', pick(clay, i + 2), 0, h + rise + 0.5, 0, w * 0.96, h * (0.27 + 0.08 * (i % 4)), d);
      const side = i % 2 ? 1 : -1;
      add('column', 'stone', base, side * w, h * 0.62, -d * 0.24, 2.15, h * 1.42, 2.15);
      add('plate', 'stone', trim, side * w, h * 1.34, -d * 0.24, 2.45, 0.65, 2.45);
      for (let j = 0; j < 8; j++)
        add(
          'block',
          'stone',
          base,
          side * w + Math.cos(j * 0.785) * 1.85,
          h * 1.34 + 0.65,
          -d * 0.24 + Math.sin(j * 0.785) * 1.85,
          0.72,
          1.1,
          0.7
        );
    } else {
      const n = 3 + 2 * (i % 3);
      for (let j = 0; j < n; j++) {
        const t = (j / (n - 1)) * 2 - 1;
        add(
          'shard',
          fire ? 'stone' : 'jewel',
          fire ? base : pick(gems, i + j),
          t * w,
          h + rise,
          -d * 0.25,
          1.3,
          h * (1.16 - 0.73 * Math.abs(t)),
          1.8,
          -t * 0.19 + (fire ? 0.2 : 0)
        );
      }
      if (fire) add('cone', 'stone', 0x301f27, 0, rise + h * 1.33, 0, w * 1.12, h * 0.83, d * 1.25);
      for (const s of [-1, 1]) {
        add('column', 'stone', base, s * w * 0.87, rise + h * 0.46, d * 0.84, 1, h, 1);
        add('shard', 'jewel', accent, s * w * 0.87, rise + h * 0.86, d * 0.84, 0.81, 2.9 + (i % 4), 0.81);
        for (let k = 0; k < 3; k++)
          beam(
            [s * w * 0.88, rise + 1 + k * 2.3, d + 1],
            [s * w * (k % 2 ? 0.75 : 1), rise + 3.35 + k * 2.3, d + 1],
            0.095,
            accent,
            fire ? 'light' : 'metal'
          );
      }
    }
  }
  facade(f, w, h, d, base, trim, accent, i, rise);
}

// Group houses into hamlets around landmarks, with a few outlying settlements.
// Rejection sampling keeps the requested counts even when a site is occupied.
export function buildSettlements(ctx) {
  const { id, root, zones, height, locate, occupied, colliders, poiMarkers, rand, volcanoes, waterways } = ctx;
  const groups =
    id === 'thuy'
      ? [
          ['Làng Ngư Nghiệp', 0, 5, 0, 14],
          ['Hải Đô San Hô', 0, -312, 0, 38],
          ['Chợ Ngọc Trai', -180, -240, 0, 16],
          ['Vườn Tảo', 210, -325, 0, 15],
          ...islands.map(([x, z], i) => ['Làng Vỏ Ốc ' + (i + 1), x, z, 0, 8])
        ]
      : districts[id];
  const homes = [],
    builder = scenery(root, zones);
  const city = { kim: 2, moc: 1, hoa: 2, tho: 4 }[id];
  groups.forEach(([name, cx, cz, , count], district) => {
    poiMarkers.push({
      x: cx,
      z: cz,
      label: name,
      color: { kim: '#96d8ef', moc: '#96d784', hoa: '#ff8353', tho: '#f5bd75', thuy: '#88eeff' }[id]
    });
    for (let k = 0; k < count; k++) {
      let home;
      for (let attempt = 0; attempt < 350 && !home; attempt++) {
        let a = k * 2.39996 + attempt * 1.61 + rand() * 0.35,
          radius = 74 + rand() * 440;
        let ax = cx,
          az = cz;
        if (id === 'thuy')
          // Extend the underwater neighbourhoods around the new coral bridges.
          radius = district === 0 ? 47 + rand() * 35 : district === 1 ? 87 + rand() * 175 :
            district < 4 ? 40 + rand() * 138 : 40 + rand() * 76;
        else if (district === city && k < 5 && attempt < 12) {
          ax = az = 0;
          radius = 58 + rand() * 64;
          a = -0.55 - (k % 3) * 0.25 - (k % 2) * 1.7 + rand() * 0.23;
        } else if (id === 'hoa' && district === 0 && attempt < 280) {
          const v = volcanoes[attempt < 12 ? k % 5 : 0];
          ax = v.x;
          az = v.z;
          radius = v.radius * (1.04 + rand() * 0.65);
        } else if (k % 6 === 5 && attempt < 72) radius = 2500 + rand() * 5300;
        else if (id === 'moc' && district !== 0) radius = 405 + rand() * 700;
        else if (id === 'tho' && district === 3) radius = 370 + rand() * 345;
        const x = ax + Math.cos(a) * radius,
          z = az + Math.sin(a) * radius,
          y = height(x, z);
        const size = id === 'thuy' ? 0.65 : 1;
        const w = (6.2 + rand() * 3.9) * size,
          d = (5.6 + rand() * 2.8) * size,
          h = (7.2 + rand() * 5.6) * size;
        const r = Math.max(w, d) * 1.31;
        if (occupied(x, z, r) || Math.hypot(x, z) > 9000 || (Math.abs(x) < 26 && z > -1350 && z < 80)) continue;
        if (id === 'thuy') {
          if (district === 0 || district >= 4 ? y < 0.65 : y > -48) continue;
        } else {
          if (
            locate(x, z) !== district ||
            waterways.some(([wx, wz, width]) => Math.hypot(wx - x, wz - z) < width + r)
          )
            continue;
          if (id === 'tho' && Math.hypot(x - 1650, z + 1450) < 330) continue;
          if (
            id === 'kim' &&
            (Math.hypot(x, z - 250) < 170 || Math.hypot(x, z + 1580) < 405 || Math.hypot(x - 1370, z + 1030) < 200)
          )
            continue;
          if (
            id === 'moc' &&
            (Math.hypot(x, z + 350) < 300 || (Math.abs(x - 1320) < 730 && Math.abs(z + 1250) < 790))
          )
            continue;
          if (id === 'hoa' && volcanoes.some((v) => Math.hypot(x - v.x, z - v.z) < v.radius * 0.78)) continue;
        }
        const dx = height(x - 5, z) - height(x + 5, z),
          dz = height(x, z - 5) - height(x, z + 5);
        if (Math.hypot(dx, dz) > 4.8) continue;
        const rot = Math.hypot(dx, dz) > 1.2 ? Math.atan2(dx, dz) : Math.atan2(ax - x, az - z);
        home = { x, y, z, w, h, d, r, rot, district, style: homes.length };
        homes.push(home);
        colliders.push({ x, z, r, top: y + 2 * h + 8 });
        dwelling(builder, id, home);
      }
      if (!home) throw new Error('Không đủ đất xây nhà tại ' + name);
    }
  });
  builder.finish();
  return homes;
}
