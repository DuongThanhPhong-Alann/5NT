import { buildDetailedAnimeCharacter, copyResident } from './costume.js';
import * as T from 'three';
import { createRoomSignTexture } from '../graphics/animeShaders.js';
import { sculpt, group, mesh, runes, mist, glow, vec, white, gold, lapis, aqua, tau } from './celestialArt.js';
import { fronts, NEST, SHIELD, units } from './defense.js';
import { centerZ, ease, ritualColors, ritualTime } from './altar.js';
import { beast, companions, shrines } from './sacredBeasts.js';

const silver = 0xb9d3e6,
  ash = 0x392538;
const wardrobes = new Map();
function soldier(parent, role) {
  const root = group(parent),
    mounted = role === 2,
    mage = role === 3,
    archer = role === 5;
  const accent = [0xb32c43, 0x3da59a, 0x356bbb, 0x8055b3, lapis, 0x37826a, 0xaa7855][role];
  root.name = units[role] || 'Khách hành hương';
  if (!wardrobes.has(role))
    wardrobes.set(
      role,
      buildDetailedAnimeCharacter({
        isHero: false,
        isFemale: mage || role === 6 || archer,
        primaryColor: role === 4 ? silver : white,
        accentColor: accent,
        trimColor: gold,
        hairColor: mage ? '#f8e6b9' : role === 6 ? '#8b512c' : '#c9d3ed',
        motif: 'royal',
        silhouette: mage || role === 6 ? 'flowing_robe' : 'armor_plate',
        headgear: role === 0 ? 'stone_crown' : 'circlet'
      })
    );
  const { group: body, leftArm: arm, rightArm: off, leftLeg, rightLeg } = copyResident(wardrobes.get(role));
  root.add(body);
  if (mounted) {
    body.position.y = 0.73;
    leftLeg.rotation.z = -0.53;
    rightLeg.rotation.z = 0.53;
  }
  const a = sculpt(body, 0.36);
  const limbs = [];
  if (mounted) {
    const b = sculpt(root);
    b.oval(0x734330, 0, 1.18, 0, 0.54, 0.56, 1.1);
    b.bar(0x894938, [0, 1.1, 0.56], [0, 2, 1.05], 0.42, 0.27);
    b.oval(0x874932, 0, 1.96, 1.29, 0.3, 0.31, 0.58, 0.45);
    b.oval(gold, 0, 1.97, 1.18, 0.31, 0.335, 0.15, 0.4);
    b.curve(
      ash,
      [
        [0, 1.3, -1],
        [0, 1.2, -1.42],
        [0, 0.45, -1.49]
      ],
      0.13
    );
    for (const s of [-1, 1]) b.gem(ash, s * 0.19, 2.24, 1, 0.115, 0.24, 0.12);
    for (const s of [-1, 1])
      for (const k of [-1, 1]) {
        const leg = group(root, s * 0.28, 1, k * 0.69),
          hoof = sculpt(leg);
        hoof.bar(0x824936, [0, 0.08, 0], [0, -0.93, 0], 0.137, 0.09);
        hoof.oval(lapis, 0, -0.93, 0.066, 0.119, 0.093, 0.168);
        hoof.finish();
        limbs.push({ leg, s: s * k });
      }
    b.finish();
  }
  if (role < 6) {
    a.oval(accent, 0, 1.29, -0.214, 0.34, 0.52, 0.065);
    a.gem(gold, 0, 1.42, -0.28, 0.157, 0.235, 0.032);
    a.gem(accent, 0, 1.42, -0.302, 0.096, 0.159, 0.023);
    for (let i = 0; i < role + 2; i++) {
      const t = (i * tau) / (role + 2);
      a.gem(white, Math.cos(t) * 0.17, 1.42 + Math.sin(t) * 0.24, -0.287, 0.035);
    }
    if (mage) a.disc(accent, 0, 2.46, 0, 0.46, 0.74, 0.06);
    else if (!archer) a.oval(accent, 0, 2.32, -0.1, 0.076, 0.23, 0.29, -0.42);
  }
  a.finish();
  const weapon = sculpt(arm);
  if (mage || mounted || role === 1) {
    weapon.bar(gold, [0, -1, 0.28], [0, 1.42, 0.45], 0.055);
    weapon.gem(mage ? aqua : white, 0, 1.46, 0.46, mage ? 0.22 : 0.103, 0.41, 0.12);
    if (mage) weapon.ring(gold, 0, 1.48, 0.46, 0.31, 0.054, 0);
  } else if (archer) {
    weapon.curve(
      gold,
      [
        [0, -1.21, 0.35],
        [0, -0.43, 0.78],
        [0, 0.45, 0.35]
      ],
      0.048
    );
    weapon.bar(white, [0, -1.21, 0.35], [0, 0.45, 0.35], 0.014);
  } else if (role !== 6) {
    weapon.bar(gold, [0, -0.4, 0.22], [0, -0.28, 0.71], 0.046);
    weapon.gem(white, 0, 0.13, 1, 0.102, 0.16, 0.69, -0.77);
  }
  weapon.finish();
  const shield = sculpt(off);
  if (role === 0 || role === 4 || role === 1) {
    shield.oval(gold, 0, -0.31, 0.39, 0.36, 0.53, 0.12);
    shield.oval(accent, 0, -0.31, 0.44, 0.31, 0.46, 0.12);
    shield.gem(white, 0, -0.31, 0.56, 0.13, 0.24, 0.063);
  }
  if (role === 6) shield.box(gold, -0.34, -0.46, 0.45, 0.75, 0.2, 0.52);
  shield.finish();
  return {
    root,
    animate(t, walk, strike, block) {
      for (const { leg, s } of limbs) leg.rotation.x = s * walk;
      if (!mounted) {
        leftLeg.rotation.x = walk;
        rightLeg.rotation.x = -walk;
      }
      arm.rotation.x = -0.49 + walk * 0.24 + strike * 1.07;
      off.rotation.x = block ? -0.94 : -0.41 - walk * 0.24;
      body.rotation.x = 0.05 * walk + strike * 0.18;
    }
  };
}

function enemy(parent, type) {
  const root = group(parent),
    body = group(root),
    a = sculpt(body);
  const c = [0x533345, 0x41264f, 0x43207a, 0x50384b, 0x711847, 0x321b47][type];
  const hot = [0xff6251, 0xa3ee5d, 0xdd93ff, 0xff6938, 0xe8882b, 0xf24694][type];
  const size = [0.86, 1, 1.27, 1.63, 1.42, 1.83][type],
    h = [0.63, 0.72, 1.65, 1.58, 0.88, 1.51][type];
  root.scale.setScalar(size);
  if (type === 3) {
    a.gem(c, 0, h, 0, 1.37, 1.6, 0.89);
    for (const s of [-1, 1]) {
      a.gem(ash, s * 1.1, 2, 0, 0.68, 0.8, 0.86);
      a.bar(c, [s * 1.14, 2, 0], [s * 1.53, 0.95, 0.68], 0.44, 0.52);
      a.gem(hot, s * 1.53, 0.91, 0.71, 0.46, 0.49, 0.57);
      a.bar(ash, [s * 0.53, 0, 0], [s * 0.46, 1.41, 0], 0.32, 0.47);
    }
  } else if (type === 4) {
    for (let i = 0; i < 8; i++) {
      const x = Math.sin(i * 0.85) * 0.42;
      a.oval(i % 2 ? c : ash, x, h, -i * 0.59, 0.87, 0.76, 0.89);
      for (const s of [-1, 1])
        a.bar(hot, [x, h, -i * 0.59], [x + s * 1.64, 0.13, -i * 0.59 - 0.43], 0.21, 0.01);
      a.gem(gold, x, 1.7, -i * 0.59, 0.19, 0.58, 0.15);
    }
  } else {
    a.oval(c, 0, h, 0, 0.65, 0.58, 1.1);
    if (type === 1) a.oval(ash, 0, 1, -0.86, 0.95, 0.89, 1.15);
    if (type === 5)
      a.curve(
        c,
        [
          [0, 1, 0],
          [0, 1, -2],
          [1, 1, -3],
          [2, 2, -4]
        ],
        0.35
      );
    for (const s of [-1, 1]) {
      if (type === 2 || type === 5) {
        for (let i = 0; i < 6; i++)
          a.gem(
            i % 2 ? c : 0x9c356c,
            s * (1 + i * 0.32),
            h + 0.68 - i * 0.18,
            -0.29,
            0.39,
            1.16,
            0.27,
            0,
            0,
            -s * 0.7
          );
      }
      if (type !== 2)
        for (let i = 0; i < (type === 1 ? 4 : 2); i++) {
          const z = 0.62 - i * (type === 1 ? 0.4 : 1.17);
          const knee = [s * (type === 1 ? 1.26 : 0.62), type === 1 ? 1.1 : h * 0.71, z];
          a.bar(c, [0, h, z], knee, 0.2, 0.15);
          a.bar(c, knee, [s * (type === 1 ? 1.84 : 0.64), 0.04, z + 0.21], 0.18, 0.046);
        }
    }
  }
  a.oval(ash, 0, h + 0.32, 0.92, 0.58, 0.53, 0.61);
  for (const s of [-1, 1]) {
    a.bar(hot, [s * 0.33, h + 0.6, 0.8], [s * 0.78, h + 1.23, 0.36], 0.18, 0.004);
    a.gem(hot, s * 0.26, h + 0.39, 1.44, 0.19, 0.09, 0.067, 0, 0, s * 0.23);
    a.bar(white, [s * 0.26, h + 0.2, 1.39], [s * 0.25, h - 0.2, 1.48], 0.09, 0.01);
  }
  a.finish();
  const bar = mesh(
    root,
    new T.PlaneGeometry(1.64, 0.112),
    new T.MeshBasicMaterial({ color: hot }),
    0,
    h + 1.69,
    0
  );
  return {
    root,
    animate(t, walk, strike, block, m, camera) {
      body.position.y = Math.abs(walk) * 0.28 + (type === 2 ? 0.37 * Math.sin(t * 5) : 0);
      body.rotation.x = (m.flash > 0 ? -0.23 : 0) + 0.44 * strike;
      body.rotation.z = 0.075 * walk;
      body.position.z = strike * 0.6;
      bar.scale.x = Math.max(0, m.hp / m.max);
      bar.lookAt(camera.position);
    }
  };
}

function terrain(g, i) {
  const a = sculpt(g);
  const active = group(g, 0, 6, NEST),
    b = sculpt(active);
  a.ring(ash, 0, 6, NEST, 6.5, 0.93, 0);
  // Outworks are confined to the reserved margins, leaving the harvest road open.
  for (const s of [-1, 1]) {
    a.box(lapis, s * (i ? 29 : 53), 2, 936, 12, 4, 7);
    for (let n = 0; n < 4; n++) a.box(gold, s * ((i ? 24 : 48) + n * 3), 4.5, 936, 1.3, 1.2, 7);
    for (let j = 0; j < 5; j++) {
      const x = s * (i ? 39 + j * 4 : 14),
        z = 1013 + j * 12;
      a.bar(0x543949, [x, 0, z], [x + s * 0.61, 3 + (j % 3), z], 0.29);
      a.box(0x74243b, x + s * 0.6, 2 + (j % 3), z, 1.9, 1.92, 0.1);
      if (i) {
        a.oval(i === 2 ? 0x1d3729 : 0x534957, x, 0, z, 9, 4 + j, 9);
        a.box(0x726275, s * 17, 2.3, z, 3, 4.6, 3, 0, 0, 0.29 * s);
        a.gem(0xb66b9d, s * 17, 5, z, 0.8, 2, 0.85);
      }
    }
  }
  a.ring(0xbf4866, 0, 6, NEST, 6, 0.28, 0);
  for (let j = 0; j < 10; j++) {
    const t = (j * tau) / 10;
    b.gem(0xd97cff, 6.7 * Math.cos(t), 6.7 * Math.sin(t), 0, 0.6, 1.34, 0.6, 0, 0, t - Math.PI / 2);
  }
  b.finish();
  mesh(active, new T.CircleGeometry(6, 30), new T.MeshBasicMaterial({ color: 0x330e40, side: T.DoubleSide }));
  for (const s of [-1, 1]) {
    a.disc(lapis, s * 12, 4, 934, 2, 8, 1.6);
    a.disc(gold, s * 12, 8.3, 934, 2, 0.6);
    a.disc(lapis, s * 12, 10.7, 934, 2.4, 4, 0.05);
    for (let j = 0; j < 14; j++) {
      const z = 985 + j * 7,
        x = s * (i === 0 ? 18 : 27 + 7 * Math.cos(j * 3.1));
      if (i === 2) {
        a.disc(ash, x, 9, z, 1.7, 19, 0.7);
        for (let k = 0; k < 3; k++) a.disc(k % 2 ? 0x27383d : 0x274950, x, 15 + k * 6, z, 8 - k, 14, 0.03, 9);
      } else if (i === 1 || i === 3) {
        a.gem(i === 1 ? 0x6c5d61 : ash, x, 0, z, 9, 15 + 13 * Math.cos(j * 3.2), 8);
        a.gem(i === 1 ? 0x98867e : 0xc250bc, x, 5, z, 2, 11, 2, 0, 0, s * 0.42);
      } else if (j % 3 === 1) a.gem(ash, x, 1, z, 1.6, 7, 1.6);
    }
    for (let j = 0; j < 6; j++) {
      const z = NEST - 3 + j * 4;
      a.oval(ash, s * 9, 4, z, 3, 6 + (j % 3), 4);
      a.gem(0xa04d98, s * 8, 10, z, 1, 4, 1);
      a.oval(0x682953, s * 5.4, 1, z, 1.1, 1.5, 1.1);
    }
  }
  a.disc(lapis, 9, 0.8, SHIELD + 5, 1.4, 1.6);
  a.finish();
  const node = mesh(
    g,
    new T.OctahedronGeometry(1),
    new T.MeshBasicMaterial({ color: aqua }),
    9,
    3.3,
    SHIELD + 5
  );
  node.scale.y = 1.76;
  return (t, l) => {
    node.visible = l.node > 0;
    node.rotation.y = t;
    node.material.color.setHex(l.node > 40 ? aqua : 0xff4422);
    active.visible = !!l.active;
    active.rotation.z = t * 0.91;
  };
}

export function battleground(game) {
  const root = game.capitalRoot,
    items = game.interactables;
  const board = group(root, 9, 0, 16),
    a = sculpt(board);
  for (const s of [-1, 1]) a.disc(gold, s * 2.35, 1.72, 0, 0.13, 3.45);
  a.box(lapis, 0, 2, 0, 5, 2.65, 0.28);
  a.box(gold, 0, 3.42, 0, 5.44, 0.18, 0.45);
  a.gem(aqua, 0, 3.99, 0, 0.39, 0.65, 0.39);
  a.finish();
  mesh(
    board,
    new T.PlaneGeometry(4.72, 2.35),
    new T.MeshBasicMaterial({
      map: createRoomSignTexture('PHÒNG THỦ', 'Thánh Đô • Bảng nhiệm vụ')
    }),
    0,
    2,
    0.152
  );
  items.push({ type: 'board', label: 'Bảng phòng thủ Thánh Đô', pos: vec(9, 0, 16), radius: 6 });
  const lanes = fronts.map((l) => {
    const g = group(root);
    g.rotation.y = l.yaw;
    for (const [type, u, r, label] of [
      ['node', 9, SHIELD + 5, 'Gia cố trụ năng lượng'],
      ['nest', 0, NEST - 3, 'Phong ấn tổ quái']
    ]) {
      const { x, z } = l.world(u, r);
      items.push({ type, index: l.i, pos: vec(x, 0, z), radius: 5, label: label + ' · ' + l.land });
    }
    return { g, update: terrain(g, l.i), actors: new Map(), pool: new Map() };
  });
  // Reuse a fallen actor's rig at the next spawn. No model allocations for distant waves.
  function drawLane(l, t, pos, camera) {
    const { g, update, actors, pool } = lanes[l.i];
    const at = l.local(pos);
    g.visible = Math.abs(at.u) < 180 && at.r > 720 && at.r < 1260;
    if (!g.visible) return;
    update(t, l);
    const live = new Set([...l.guards, ...l.enemies]);
    for (const [unit, rig] of actors)
      if (!live.has(unit)) {
        rig.root.visible = rig.beam.visible = false;
        pool.get(rig.key).push(rig);
        actors.delete(unit);
      }
    for (const m of live) {
      const ally = m.role !== undefined;
      if (!actors.has(m)) {
        const key = ally ? 'g' + m.role : 'm' + m.type;
        if (!pool.has(key)) pool.set(key, []);
        const rig = pool.get(key).pop() || (ally ? soldier(g, m.role) : enemy(g, m.type));
        rig.key = key;
        actors.set(m, rig);
        if (!ally && m.type >= 3) {
          if (rig.label && rig.level !== m.level) {
            rig.label.material.map.dispose();
            rig.label.material.map = createRoomSignTexture(m.name, 'Cấp ' + m.level, '#ff846b');
          }
          rig.level = m.level;
          if (!rig.label)
            rig.label = mesh(
              rig.root,
              new T.PlaneGeometry(3.5, 0.88),
              new T.MeshBasicMaterial({
                map: createRoomSignTexture(m.name, 'Cấp ' + m.level, '#ff846b')
              }),
              0,
              3.96,
              0
            );
        }
        if (!rig.beam)
          rig.beam = mesh(g, new T.BoxGeometry(0.075, 0.075, 1), glow(ally ? 0xffda75 : 0xff495f, 0.94));
      }
      const rig = actors.get(m);
      rig.beam.visible = false;
      rig.root.visible = m.hp > 0 && Math.hypot(m.u - at.u, m.r - at.r) < (game.isPhone ? 80 : 142);
      if (!rig.root.visible) continue;
      const y = m.role === 5 ? 29 : 0;
      const walk = m.target || m.role === 5 ? 0 : Math.sin(t * 8 + m.u) * 0.54;
      rig.root.position.set(m.u, y, m.r);
      if (!l.active && ally) rig.root.rotation.y = m.turn;
      const strike = Math.max(0, (m.cooldown - m.period + 0.47) / 0.47);
      if (!ally || l.active)
        rig.root.rotation.y = m.target ? Math.atan2(m.target.u - m.u, m.target.r - m.r) : ally ? 0 : Math.PI;
      rig.label?.lookAt(camera.position);
      rig.animate(t, walk, strike, !!m.target || m.flash > 0, m, camera);
      if (m.target && strike > 0 && m.reach >= 5) {
        const start = vec(m.u, y + 1.47, m.r),
          end = vec(m.target.u, 1.55, m.target.r);
        rig.beam.visible = true;
        rig.beam.position.lerpVectors(start, end, 0.5);
        rig.beam.scale.z = start.distanceTo(end);
        rig.beam.quaternion.setFromUnitVectors(vec(0, 0, 1), end.sub(start).normalize());
      }
    }
  }

  const patrols = [];
  function post(role, x, y, z, dx, dz, task) {
    const rig = soldier(root, role);
    const crate = mesh(
      rig.root,
      new T.BoxGeometry(0.8, 0.65, 0.64),
      new T.MeshStandardMaterial({ color: 0x955423 }),
      0,
      1,
      0.62
    );
    crate.visible = task === 'supply';
    patrols.push({ rig, x, y, z, dx, dz, task, role });
  }
  for (const s of [-1, 1]) {
    post(0, 6 * s, 0, -78, 0, 8, 'watch');
    // Keep the guards and mages on the garden approaches, off the altar.
    post(1, 4 * s, 0, -176, .7, 0, 'watch');
    post(3, 117 * s, 0, -264, 13, 0, 'mage');
    post(4, 98 + s * 6, 0, 107, 1, 0, 'train');
    post(4, 98 + s * 9, 0, 126, 0, 12, 'supply');
    post(2, s * 6, 0, 260, 0, 168, 'road');
    for (const [, , , x, z, y] of shrines) {
      post(1, x + 9 * s, y, z + 17, 0, 5, 'watch');
      for (let i = 0; i < 3; i++) post(6, x + (3 + i * 2) * s, y, z + 18 + i, 0, 4, 'pray');
    }
  }
  const parade = mist(root, 38, 20, 0xffb142, 290);
  return (t, d) => {
    for (const l of d.lanes) drawLane(l, t, game.playerPos, game.camera);
    for (const { door, sign } of game.gateLeaves) door.rotation.y = sign * (d.event ? 1.55 : 1.19);
    for (const { rig, x, y, z, dx, dz, task, role } of patrols) {
      rig.root.visible =
        Math.hypot(x - game.playerPos.x, z - game.playerPos.z) < (task === 'road' ? 234 : 111);
      if (!rig.root.visible) continue;
      const shift = Math.floor(game.envSystem.worldHour / 6);
      const phase = t * (task === 'road' ? 0.051 : 0.53) + x + shift * Math.PI;
      const march = d.event && role !== 6 && task !== 'road';
      const delta = march ? (task === 'mage' ? -1 : 0) : Math.sin(phase);
      rig.root.position.set(x + dx * delta, y, z + dz * delta);
      rig.root.rotation.y =
        task === 'pray' || task === 'mage' || task === 'train' ? Math.PI : Math.cos(phase) > 0 ? 0 : Math.PI;
      const bow = task === 'pray' ? (1 + Math.sin(t * 2 + x)) * 0.25 : 0;
      rig.animate(
        t,
        march ? 0 : Math.sin(t * 6 + x) * 0.42,
        task === 'train' || (task === 'mage' && d.event) ? Math.abs(Math.sin(3 * t)) : 0,
        march
      );
      rig.root.rotation.x = bow;
      if (d.festival && task === 'pray') rig.root.position.y += Math.abs(Math.sin(t * 4 + x)) * 0.45;
    }
    parade.visible = d.festival > 0;
    if (parade.visible) {
      parade.rotation.y = t * 0.34;
      parade.position.y = (t * 3) % 12;
    }
  };
}

export function awakening(city) {
  const g=group(city), b=[];
  g.name='Bát Thần Thú';
  function addSpirit(i){
    const actor=beast(companions[i][0],ritualColors[i],g,[5,4,3.83,4.3,5,4,3.3,4.2][i]);
    const halo=mesh(g,new T.TorusGeometry(10,.12,6,80),glow(ritualColors[i],.91));
    const script=runes(g,9,0,ritualColors[i],30);
    halo.rotation.x=Math.PI/2;
    const pedestal=mesh(g,new T.CircleGeometry(10,64),glow(ritualColors[i],.35));
    pedestal.rotation.x=-Math.PI/2;
    pedestal.material.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec2 plane;\n'+shader.vertexShader.replace(
        '#include <begin_vertex>','#include <begin_vertex>\nplane=position.xy*.1;');
      shader.fragmentShader='varying vec2 plane;\n'+shader.fragmentShader.replace(
        '#include <opaque_fragment>',`
          float r=length(plane);
          diffuseColor.a*=.29+exp(-abs(r-.95)*31.)+exp(-abs(r-.66)*48.);
          #include <opaque_fragment>`);
    };
    actor.root.traverse(m=>m.castShadow=false);
    b.push({...actor,halo,script,pedestal});
  }
  g.visible = false;
  const light = mesh(g, new T.SphereGeometry(16, 20, 16), glow(gold, 0.065), 0, 7);
  const spiral = group(g);
  for (let i = 0; i < 5; i++)
    mesh(spiral, new T.TorusGeometry(19 + i * 3, 0.09, 4, 64), glow(aqua, 0.71), 0, 4 + i * 4).rotation.x =
      1.24 + i * 0.13;
  const bolt = group(g),
    a = sculpt(bolt);
  for (let j = 0; j < 8; j++) {
    const x = (j - 4) * 4;
    a.curve(
      0xcdeaff,
      [
        [0, 0, 0],
        [x * 0.43, -7, 1],
        [x * 0.18, -8, 2],
        [x, -23, 0]
      ],
      0.13
    );
  }
  a.finish();
  return (game, d) => {
    const age=d.altar.ritual?.age??-1;
    const {burst,dome}=ritualTime;
    const ritual=age>=burst&&age<dome+1;
    g.visible=(ritual||d.vision>0)&&!game.interior&&game.currentRegion==='capital';
    if (!g.visible) return;
    while(b.length<companions.length)addSpirit(b.length);
    const t=ritual?age-burst:7-d.vision;
    const p=game.playerPos;
    if(ritual)g.position.set(0,88,centerZ);
    else g.position.set(p.x,Math.max(56,p.y+34),p.z);
    g.scale.setScalar(ease(0,.88,t)*(1-ease(ritual?dome-burst:6,ritual?dome-burst+1:7,t)));
    b.forEach(({root,animate,halo,script,pedestal},i)=>{
      const x=(i%4-1.5)*32;
      root.position.set(x,(i<4?-10:20)+Math.sin(t*1.6+i)*1.5,6-.004*x*x+(i<4?4:-4));
      root.rotation.y=-x*.009+.09*Math.sin(t+i);
      halo.position.copy(root.position);
      halo.position.y-=i===4?2:.12;
      script.parent.position.copy(halo.position);
      pedestal.position.copy(halo.position);
      script.rotation.z=.34*t*(i%2?1:-1);
      animate(t+i*.38,1);
    });
    light.scale.setScalar(0.6 + 0.54 * t);
    spiral.rotation.y = t * 2;
    bolt.visible = Math.abs(t - 3.5) < 0.69;
    bolt.position.copy(b[7].root.position);
    if(ritual)return;
    if (
      game.dialogueQueue ||
      game.teleportLock ||
      game.campaign.busy ||
      game.holoMap?.active ||
      game.orbBeamInProgress
    )
      return;
    const cam = game.camera;
    const v = g.position,
      range = Math.max(94, 154 / cam.aspect);
    cam.position.set(
      v.x + Math.sin(0.17 * t - 0.61) * range,
      v.y + 12 + t * 1.2,
      v.z + Math.cos(0.17 * t - 0.61) * range
    );
    cam.lookAt(v.x, v.y + 10, v.z);
  };
}
