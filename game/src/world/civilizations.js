import * as THREE from 'three';
import { scenery } from './scenery.js';
import { gradePass, mouth, squares } from './realmPaths.js';
import { compactDevice } from '../graphics/sceneTools.js';
import { lanterns } from './lanterns.js';
import { buildWard } from './townLife.js';
import { buildDistricts } from './districts.js';
import { transportNetwork } from './transit.js';

const TAU = Math.PI * 2;
const stone = 0x445261,
  brass = 0xefbb64,
  ivory = 0xf0e2bc,
  copper = 0xb87145,
  aqua = 0x72ebf5,
  wood = 0x75462b,
  jade = 0x36b58a,
  clay = 0xa36545,
  basalt = 0x433844;
const themes = {
  kim: [stone, brass, aqua],
  moc: [wood, 0xe4b972, 0x9affba],
  hoa: [0x432f39, copper, 0xff783d],
  thuy: [0xa5d3e2, 0xf2d293, 0x4dfde7],
  tho: [0x825042, 0xe2a34c, 0x3af8db]
};
export function buildCivilization(ctx) {
  const { root, zones, physics: p, id, height, waypoint, poiMarkers, corridors, routes } = ctx;
  const batch = scenery(root, zones),
    { add, beam } = batch.frame();
  const [base, trim, gem] = themes[id];
  const jobs = [],
    lights = [];
  let doors = 0;
  function stop(label, x, z, y, yaw = 0) {
    waypoint(label, x, z, y, yaw);
    poiMarkers.push({ label, x, z, color: '#' + trim.toString(16) });
  }
  function solid(x, y, z, w, h, d, color, mat = 'stone') {
    add('block', mat, color, x, y + h / 2, z, w, h, d);
    p.addBoxCenter(x, y + h / 2, z, w, h, d);
  }
  function plaza(x, y, z, w, d, thickness = 2.5) {
    p.addFloor(x - w / 2, x + w / 2, z - d / 2, z + d / 2, y, thickness);
    add('block', 'stone', base, x, y - thickness / 2, z, w, thickness, d);
    add('block', 'metal', trim, x, y - 0.29, z, w + 0.2, 0.31, d + 0.2);
    for (const s of [-1, 1]) {
      add('block', 'metal', trim, x + s * (w / 2 - 1.4), y + 0.014, z, 0.17, 0.04, d - 2);
      add('block', 'metal', trim, x, y + 0.014, z + s * (d / 2 - 1.4), w - 2, 0.04, 0.17);
    }
    const size = Math.min(w, d);
    for (let n = 1; n <= 3; n++)
      add(
        'ring',
        'metal',
        n === 2 ? trim : gem,
        x,
        y + 0.04,
        z,
        n * size * 0.083,
        n * size * 0.083,
        0.37,
        0,
        Math.PI / 2
      );
    if (size < 30) return;
    // Broad engraved bands are visible from above, finer paving at street level.
    for (let j = 0; j < 32; j++) {
      const a = (j * TAU) / 32,
        f = batch.frame(x, y, z, a);
      f.add('gem', 'metal', j % 2 ? trim : ivory, 0, 0.064, size * 0.213, 0.009 * size, 0.033, 0.023 * size);
    }
    const boards = id === 'moc';
    for (let j = 1; j < d / 2; j += boards ? 1 : 3) {
      for (const s of [-1, 1])
        add(
          'block',
          'inlay',
          boards ? 0x341d19 : 0x41383b,
          x,
          y + 0.01,
          z + s * j,
          w - 0.46,
          0.017,
          0.041,
          0,
          0,
          0,
          true
        );
    }
    if (!boards)
      for (let j = -Math.floor(w / 8); j <= w / 8; j++)
        add('block', 'inlay', 0x41383b, x + j * 4, y + 0.009, z, 0.04, 0.014, d - 0.46, 0, 0, 0, true);
  }
  // A single line defines beams, handrails and player support, including the sag
  // between rope anchors. Use individually level stone treads for steep links.
  function link(a, b, width = 9, sag = 0, stairs = false, continuation = null) {
    const dx = b[0] - a[0],
      dz = b[2] - a[2],
      dy = b[1] - a[1],
      span = Math.hypot(dx, dz);
    const yaw = Math.atan2(dx, dz),
      nx = dz / span,
      nz = -dx / span;
    const n = Math.ceil(Math.max(span / (sag ? 2.6 : 6), stairs ? Math.abs(dy) / 0.28 : 1));
    const points = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n,
        x = a[0] + dx * u,
        y = a[1] + dy * u - sag * Math.sin(u * Math.PI),
        z = a[2] + dz * u;
      const here = [x, y, z],
        prev = points[i - 1];
      points.push(here);
      if (!prev) continue;
      const living=id==='moc' && sag>0;
      if (!living) p.addDeck(prev, here, width);
      const slope = y - prev[1],
        t = stairs ? 1.25 : sag ? 0.44 : 1.6;
      const pitch = stairs ? 0 : -Math.atan2(slope, span / n);
      const mid = [(x + prev[0]) / 2, (y + prev[1]) / 2, (z + prev[2]) / 2];
      if (!living) add(
        'block',
        'stone',
        i % 7 ? base : trim,
        mid[0],
        mid[1] - t / (2 * Math.cos(pitch)),
        mid[2],
        width,
        t,
        span / n / Math.cos(pitch) + 0.14,
        0,
        pitch,
        yaw
      );
      if (!sag && !stairs && i % 6 === 3) {
        const bottom = id === 'tho' ? -274 : height(x, z);
        if (bottom < y - 3)
          add(
            'column',
            'stone',
            base,
            x,
            (y + bottom) / 2 - 1,
            z,
            width * 0.31,
            y - bottom + 1,
            width * 0.31
          );
      }
      for (const s of [-1, 1]) {
        const offset = (pt) => [pt[0] + nx * width * 0.48 * s, pt[1] + 1.3, pt[2] + nz * width * 0.48 * s];
        const post = offset(here);
        beam(offset(prev), post, 0.102, trim, 'metal');
        if (i % n !== 0 && i % (stairs ? 9 : 2) === 1) {
          add('column', 'metal', trim, post[0], y + 0.6, post[2], 0.16, 1.65, 0.16);
          add('gem', 'glow', gem, post[0], y + 1.64, post[2], 0.21, 0.38, 0.21);
        }
      }
    }
    if (continuation) continuation.push(...points.slice(1));
    else routes.push({ points, width, sag });
    return points;
  }
  function gate(x, y, z, r, tall, angle = 0) {
    const f = batch.frame(x, y, z, angle);
    for (const s of [-1, 1]) {
      const u = s * r;
      f.add('column', 'stone', base, u, tall / 2, 0, r * 0.145, tall, r * 0.145);
      p.addCylinder(x + Math.cos(angle) * u, z - Math.sin(angle) * u, r * 0.14, y, y + tall);
      for (const h of [0.1, 0.82, 0.97])
        f.add('plate', 'metal', trim, u, tall * h, 0, r * 0.185, 0.47, r * 0.185);
      f.add('shard', 'glow', gem, u, tall, 0, 0.71, r * 0.49, 0.71);
    }
    f.add('arch', 'metal', trim, 0, tall, 0, r, r * 0.86, r);
    f.add('arch', 'glow', gem, 0, tall, 0, r * 0.88, r * 0.755, 1.9);
    f.add('gem', 'jewel', gem, 0, tall + r * 0.86, 0, r * 0.23, r * 0.32, r * 0.22);
    lights.push([x, y + tall + r * 0.86, z, gem, 1.6 * r]);
    for (let k = 0; k < 17; k++) {
      const a = ((k + 0.5) * Math.PI) / 17;
      const u = r * Math.cos(a),
        h = tall + r * 0.86 * Math.sin(a);
      f.add('block', 'metal', k % 2 ? trim : ivory, u, h, 0, r * 0.101, r * 0.29, r * 0.27, a - Math.PI / 2);
      if (k % 2)
        for (const s of [-1, 1])
          f.add('gem', 'jewel', gem, u, h, r * 0.15 * s, r * 0.067, r * 0.12, 0.32, a - Math.PI / 2);
    }
  }
  function tower(x, y, z, r, h, tier = 3) {
    const reef = id === 'thuy',
      earth = id === 'tho';
    const facade = reef ? 0xbce6e9 : earth ? clay : 0x61798c;
    p.addCylinder(x, z, r, y - 1, y + h);
    for (let j = 0; j < tier; j++) {
      const u = y + (j * h) / tier,
        dh = h / tier,
        w = r * (1 - 0.14 * j);
      add('column', 'stone', facade, x, u + dh / 2, z, w, dh, w);
      add('plate', 'metal', trim, x, u + 0.35, z, w * 1.16, 0.9, w * 1.16);
      add('plate', 'metal', trim, x, u + dh - 1, z, w * 1.05, 0.76, w * 1.05);
      for (let k = 0; k < 10; k++) {
        const a = (k * TAU) / 10,
          f = batch.frame(x, u, z, a);
        f.add('block', 'metal', trim, 0, dh * 0.5, w * 0.923, 0.38, dh, 0.52);
        f.add(
          'orb',
          'glow',
          k % 3 ? gem : 0xffd684,
          w * 0.29,
          dh * 0.53,
          w * 0.87,
          w * 0.09,
          dh * 0.24,
          w * 0.086
        );
      }
    }
    add(
      reef ? 'dome' : 'cone',
      reef ? 'jewel' : 'metal',
      reef ? 0x298dc3 : trim,
      x,
      y + h + (reef ? 0 : r * 0.73),
      z,
      r * 0.85,
      r * 1.48,
      r * 0.85
    );
    add(reef ? 'orb' : 'gem', 'glow', gem, x, y + h + r * 1.52, z, r * 0.27, r * 0.52, r * 0.27);
    lights.push([x, y + h + r * 1.52, z, gem, r * 2.81]);
    for (let i = 0; i < 10; i++) {
      const a = (i * TAU) / 10,
        ux = Math.cos(a) * r,
        uz = Math.sin(a) * r;
      beam(
        [x + ux * 0.89, y + h, z + uz * 0.89],
        [x + ux * 0.6, y + h + 0.84 * r, z + uz * 0.6],
        r * 0.041,
        trim,
        'metal'
      );
      beam(
        [x + ux * 0.6, y + h + 0.84 * r, z + uz * 0.6],
        [x, y + h + r * 1.49, z],
        r * 0.037,
        trim,
        'metal'
      );
    }
  }
  function street(x, y, z, count, yaw = 0, scale = 1) {
    for (let i = 0; i < count; i++) {
      const off = (i - (count - 1) * 0.5) * 16 * scale,
        u = x + off * Math.cos(yaw),
        v = z - off * Math.sin(yaw);
      const h = (8 + ((i * 7) % 9)) * scale,
        f = batch.frame(u, y, v, yaw),
        r = 5.4 * scale;
      const sea = id === 'thuy';
      f.add('column', 'stone', base, 0, h / 2, 0, r, h, r);
      f.add('plate', 'metal', trim, 0, h - 0.31, 0, r * 1.2, 0.74, r * 1.2);
      const roof = sea ? 0x3c91a4 : id === 'moc' ? 0x437e47 : id === 'tho' ? 0xb85b39 : id === 'hoa' ? 0x271b2c : 0x405476;
      f.add(
        sea ? 'dome' : 'cone',
        id === 'moc' ? 'green' : 'stone',
        roof,
        0,
        h + (sea ? 0 : r * 0.47),
        0,
        r * 1.19,
        r,
        r * 1.19
      );
      for (let j = 0; j < 12; j++) {
        const a = (j * TAU) / 12,
          ux = Math.cos(a),
          uz = Math.sin(a);
        const q = sea ? 0.87 : 0.54;
        f.beam(
          [ux * r * 1.19, h, uz * r * 1.19],
          [ux * r * q, h + r * 0.55, uz * r * q],
          0.129,
          trim,
          'metal'
        );
        f.beam([ux * r * q, h + r * 0.55, uz * r * q], [0, h + r, 0], 0.088, trim, 'metal');
        f.add('gem', 'metal', trim, ux * r * 1.13, h - 0.47, uz * r * 1.13, 0.28, 0.72, 0.28);
        if (id === 'moc') {
          f.add(
            'leaf',
            'green',
            j % 3 ? jade : 0x99bd51,
            ux * r * 0.77,
            h + r * 0.56,
            uz * r * 0.77,
            1.31,
            r * 0.71,
            0.56,
            0,
            0.96,
            Math.PI / 2 - a
          );
          f.beam([ux * r, h, uz * r], [ux * r * 1.16, h - 3 - (j % 4), uz * r * 1.16], 0.09, 0x3c7338);
        } else if (sea && j%2===0) {
          const q = batch.frame(u,y,v,yaw+Math.PI/2-a);
          q.add('leaf','jewel',j%4?0xe98a9d:0xffbe9a,0,h+.4,r*.93,r*.53,2.48,1.08,0,.55);
          q.add('orb','light',ivory,0,h+2.56,r*1.09,.34,.41,.34);
        } else if (id==='hoa') {
          f.add('shard','jewel',0x281c25,ux*r,h-2,uz*r,.71,4+j%3,.74,0,.22,Math.PI/2-a);
          f.add('gem','glow',gem,ux*r*1.09,h+.32,uz*r*1.09,.28,1.34,.28);
        } else if (id === 'tho' || id === 'kim') {
          f.add(
            'block',
            'metal',
            j % 3 ? trim : copper,
            ux * r * 0.95,
            h * 0.52,
            uz * r * 0.95,
            0.27,
            h * 0.94,
            0.34,
            0,
            0,
            -a
          );
        }
      }
      lights.push([u, y + h + r, v, gem, 5.9]);
      if (id === 'tho')
        for (let j = 0; j < 4; j++)
          f.add(
            'plate',
            'stone',
            j % 2 ? clay : brass,
            0,
            h + 0.38 + j * 0.71,
            0,
            r * (1.15 - 0.16 * j),
            0.66,
            r * (1.15 - 0.16 * j)
          );
      f.add('plate', 'stone', trim, 0, 0.17, 0, r * 1.04, 0.32, r * 1.04);
      f.add('gem', 'glow', gem, 0, h + r, 0, 0.54, 1.18, 0.54);
      f.add('block', 'stone', 0x23202b, 0, 1.7, r, 2.35, 3.4, 0.44);
      f.add('arch', 'metal', trim, 0, 3.3, r + 0.22, 1.17, 1.04, 2.4);
      for (const s of [-1, 1]) {
        f.add('column', 'metal', trim, s * 1.2, 1.69, r + 0.2, 0.14, 3.42, 0.14);
        f.add('orb', 'glow', 0xffcc78, s * r * 0.54, 4.6, r * 0.78, 0.47, 1.21, 0.42);
        f.add('ring', 'metal', trim, s * r * 0.54, 4.6, r * 0.81, 0.68, 1.43, 2.1);
      }
      p.addCylinder(u, v, r, y - 0.1, y + h + r);
      const title =
        { kim: 'Nhà thợ bạc', moc: 'Nhà trên cây', tho: 'Nhà hang', thuy: 'Nhà vỏ trai', hoa: 'Nhà hắc diện thạch' }[id] + ' ' + ++doors;
      const pos = new THREE.Vector3(u + Math.sin(yaw) * (r + 1.12), y + 1.25, v + Math.cos(yaw) * (r + 1.12));
      ctx.interactables.push({
        type: 'home',
        variant: doors,
        title,
        label: 'Vào ' + title,
        pos,
        radius: 3.1
      });
    }
  }
  const kit = {
    ...ctx,
    batch,
    add,
    beam,
    base,
    trim,
    gem,
    stop,
    solid,
    plaza,
    link,
    gate,
    tower,
    street,
    jobs,
    lights,
    transit: transportNetwork()
  };
  if (id === 'tho') buildVault(kit);
  if (id === 'kim') buildRidge(kit);
  if (id === 'moc') buildCanopy(kit);
  if (id === 'thuy') buildPelagicCity(kit);
  const [x, z, y] = squares[id];
  buildWard(kit, x, y, z);
  buildDistricts(kit);
  lanterns(root, lights, squares[id], gem, ctx.animatedObjects);
  batch.finish();
  return {jobs, transit:kit.transit};
}

function buildVault({
  add,
  beam,
  solid,
  plaza,
  stop,
  link,
  gate,
  tower,
  street,
  physics: p,
  root,
  jobs,
  lights,
  waterShaderMat
}) {
  const x = mouth.x,
    z = -1370;
  const amber = 0xffb552;
  stop('Bậc đá xuống Địa Đô', x, mouth.z + 7, 16);
  link([x, 16, mouth.z], [x, -83.45, mouth.z - 195], 18, 0, true);
  gate(x, 16, mouth.z, 10, 8);
  for (const s of [-1, 1]) {
    solid(x + s * 10, -85, mouth.z - 97, 2, 102, 196, basalt);
    for (let i = 0; i < 11; i++) {
      const d = 9 + 18 * i,
        h = 16 - 0.51 * d;
      add('column', 'stone', clay, x + s * 8.4, h + 4, mouth.z - d, 0.65, 9, 0.65);
      add('shard', 'glow', i % 2 ? aqua : amber, x + s * 7.8, h + 4, mouth.z - d, 0.48, 2, 0.48);
      if (s === 1) add('arch', 'metal', brass, x, h + 8, mouth.z - d, 8.4, 5.1, 4);
    }
  }
  // Interior ceiling follows the stairs far enough below the visible ground.
  for (let i = 0; i < 15; i++) {
    const d = 54 + i * 9.4;
    solid(x, 16 - 0.51 * d + 10, mouth.z - d - 4.7, 18, 5.16, 9.6, basalt);
  }
  solid(x, -277, z, 910, 3, 750, 0x4a3b49);
  solid(x, -37, z, 908, 4, 744, 0x312535);
  solid(x, -275, z - 370, 910, 238, 9, basalt);
  for (const s of [-1, 1]) {
    solid(x + s * 450, -275, z, 10, 238, 744, basalt);
    solid(x + s * 230, -275, z + 356, 442, 238, 4, basalt);
  }
  // Natural columns, suspended mineral teeth and luminous veins grow from
  // different strata. Leave the central axes unobstructed at every elevation.
  for (let i = 0; i < 255; i++) {
    const a = i * 2.39996,
      r = Math.sqrt((i + 1) / 255);
    const u = x + 427 * r * Math.cos(a),
      v = z + 342 * r * Math.sin(a);
    const h = 14 + Math.pow(Math.sin(i * 14.82), 4) * 53;
    add('rock', 'stone', i % 2 ? 0x4f3845 : 0x503947, u, -38, v, 35, h * 0.42, 35);
    add(
      'cone',
      i % 7 ? 'stone' : 'jewel',
      i % 7 ? 0x614652 : aqua,
      u,
      -39 - h / 2,
      v,
      h * 0.15,
      h,
      h * 0.15,
      Math.PI
    );
    if (i % 5 === 0) lights.push([u, -39 - h * 0.86, v, i % 3 ? aqua : amber, 28]);
    if (i % 5 === 0) add('gem', 'glow', i % 3 ? aqua : amber, u, -39 - h * 0.8, v, 1.5, 6, 1.5);
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 23; i++) {
      const u = x + s * (427 + 8 * Math.sin(i)),
        v = z - 342 + i * 31;
      for (let j = 0; j < 6; j++)
        add(
          'rock',
          'stone',
          [clay, basalt, 0x654030][j % 3],
          u,
          -260 + 42 * j,
          v,
          40,
          40,
          38,
          0.19 * Math.sin(i)
        );
      for (let j = 0; j < 5; j++)
        add(
          'shard',
          j === 2 ? 'glow' : 'jewel',
          i % 3 ? aqua : amber,
          u - s * (37 + j),
          -226 + (i % 5) * 16,
          v + j * 4,
          3,
          25 + j * 5,
          4,
          s * 0.43
        );
    }
  plaza(x, -83.45, z + 320, 156, 71, 4);
  link([x, -83.45, z + 285], [x, -142, z + 66], 15);
  plaza(x, -142, z, 154, 132, 7);
  for (const s of [-1, 1]) {
    street(x + s * 54, -83.45, z + 325, 3, Math.PI);
    // Paired shrines frame the city square and illuminate the rim of the abyss.
    for (const sign of [-1, 1]) {
      const X = x + s * 53,
        Z = z + sign * 25;
      tower(X, -142, Z, 7, 24, 2);
      for (let j = -1; j <= 1; j++)
        add('shard', 'jewel', j ? amber : aqua, X + 6 * s, -142, Z + 4 * j, 1.38, 7 + j * 2, 1.46, 0.16 * j);
    }
    const y = s === 1 ? -194 : -110,
      u = x + s * 273;
    plaza(u, y, z, 148, 202, 7);
    link([x + s * 77, -142, z], [u - s * 74, y, z], 13, 0, true);
    for (let k = -2; k <= 2; k++) {
      street(u + s * 52, y, z + k * 36, 2, (-s * Math.PI) / 2);
      if (k !== 0) tower(u - s * 55, y, z + k * 39, 9, 22 + (k + 2) * 5, 2);
    }
    for (const n of [-1, 1])
      for (const j of [-1, 1]) {
        const X = u + 61 * n,
          Z = z + j * 86;
        add('column', 'stone', basalt, X, (y - 274) / 2, Z, 11, y + 274, 11);
        p.addCylinder(X, Z, 11, -274, y);
      }
    gate(u - s * 65, y, z, 9, 12, (-s * Math.PI) / 2);
    stop(s > 0 ? 'Xưởng quặng Hạ Tầng' : 'Phố nhà đá Thượng Tầng', u - s * 32, z, y, (-s * Math.PI) / 2);
    for (let i = 0; i < 8; i++) {
      const v = z - 80 + i * 23;
      jobs.push({ x: u + s * 39, y, z: v, role: 'resident', yaw: (-s * Math.PI) / 2, range: 6 });
      if (s > 0) {
        for (let k = 0; k < 4; k++)
          add(
            'shard',
            k ? 'jewel' : 'glow',
            i % 2 ? aqua : amber,
            u + 7 + k,
            y,
            v,
            1.15,
            3 + k * 1.65,
            1.36,
            -0.13 * k
          );
        jobs.push({ x: u + 5, y, z: v, role: i % 2 ? 'miner' : 'smith', yaw: Math.PI / 2 });
      }
    }
  }
  // Walkable escape stair from the lowest stratum beside the subterranean lake.
  link([x + 273, -194, z + 101], [x + 273, -274, z + 310], 10, 0, true);
  stop('Hồ gương địa mạch', x + 246, z + 297, -274, 1.25);
  const lake = new THREE.Mesh(new THREE.CircleGeometry(1, 80), waterShaderMat);
  lake.scale.set(184, 100, 1);
  lake.rotation.x = -Math.PI / 2;
  lake.position.set(x, -273.66, z + 199);
  root.add(lake);
  for (let i = 0; i < 58; i++) {
    const a = (i * TAU) / 58,
      u = x + 185 * Math.sin(a),
      v = z + 199 + 100 * Math.cos(a);
    add('rock', 'stone', clay, u, -273, v, 12, 3 + (i % 9), 10);
    add(
      'shard',
      i % 3 ? 'jewel' : 'glow',
      i % 2 ? aqua : amber,
      u,
      -273,
      v,
      2,
      9 + (i % 15),
      2,
      0.3 * Math.sin(i)
    );
  }
  link([x, -142, z - 66], [x, -123, z - 197], 14, 0, true);
  plaza(x, -123, z - 264, 316, 134, 9);
  gate(x, -123, z - 214, 14, 23);
  stop('Điện khắc vách Huyền Nham', x, z - 204, -123);
  for (let i = -6; i <= 6; i++) {
    const u = x + i * 23;
    add('rock', 'stone', basalt, u, -163, z - 338, 34, 154, 48, Math.sin(i) * 0.07);
    tower(u, -123, z - 297, 10, 48 + 16 * Math.cos(i), 3);
    if (i === 0) continue;
    add('column', 'stone', clay, u, -193, z - 247, 9, 160, 9);
    add('column', 'stone', clay, u, -95, z - 247, 5, 56, 5);
    p.addCylinder(u, z - 247, 9, -273, -113);
    p.addCylinder(u, z - 247, 5, -123, -67);
    add('plate', 'metal', brass, u, -69, z - 247, 8, 4, 8);
  }
  add('block', 'stone', clay, x, -65, z - 247, 296, 8, 19);
  for (let j = 0; j < 7; j++) add('block', 'metal', brass, x, -60 + j * 2, z - 247, 103 - 12 * j, 2.2, 15);
  for (let i = -1; i <= 1; i += 2) {
    const u = x + i * 53;
    for (let j = 0; j < 5; j++)
      add('shard', j === 2 ? 'glow' : 'jewel', aqua, u + 4 * j, -142, z - 48, 3, 21 + 6 * j, 4, -i * 0.19);
    p.addBox(u - 3, u + 19, -142, -112, z - 53, z - 44);
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(3, 19, 96, 32, 1, true),
      new THREE.ShaderMaterial({
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        vertexShader: `varying float fade;
          void main(){
            vec4 v=modelViewMatrix*vec4(position,1.);
            fade=max(dot(normalize(normalMatrix*normal),normalize(-v.xyz)),0.)*sin(uv.y*3.14159);
            gl_Position=projectionMatrix*v;
          }`,
        fragmentShader: `varying float fade;
          void main(){gl_FragColor=vec4(.32,.91,.87,fade*.155);}`
      })
    );
    shaft.position.set(u, -89, z - 42);
    root.add(shaft);
    lights.push([u, -118, z - 40, aqua, 53], [u, -124, z - 43, aqua, 64]);
  }
  for (let i = -1; i <= 1; i += 2)
    for (const v of [-1, 1]) {
      add('column', 'stone', basalt, x + i * 58, -210, z + v * 52, 11, 132, 11);
      p.addCylinder(x + i * 58, z + v * 52, 11, -274, -142);
    }
  p.addRoomZone({
    minX: x - 448,
    maxX: x + 448,
    minY: -280,
    maxY: -37,
    minZ: z - 368,
    maxZ: z + 356,
    building: 'Địa Đô',
    floor: 'Đế chế lòng đất',
    room: 'Đại động Huyền Nham'
  });
}

function buildRidge({
  add,
  beam,
  gate,
  link,
  plaza,
  tower,
  street,
  jobs,
  stop,
  physics: p,
  height,
  routes,
  corridors
}) {
  const spiral = routes[0].points;
  stop('Đường xoắn lên Thất Tháp', 0, -147, routes[1].points.at(-2)[1]);
  const labels = ['Thành Bạch Ngân', 'Cổng Luyện Kim', 'Phố Kim Hoàn', 'Cầu treo Thiên Sơn'];
  for (const [i, k] of [125, 375, 625, 875].entries()) {
    const [x, y, z] = spiral[k],
      s = Math.sign(x),
      u = x + s * 92;
    link([x + s * 9, y, z], [u - s * 50, y, z], 13, 1.7);
    plaza(u, y, z, 100, 148, 6);
    corridors.reserve(u, z, 100);
    stop(labels[i], u, z + 21, y);
    street(u, y, z - 38, 5, 0, 0.93);
    gate(u, y, z - 21, 8, 11);
    for (const side of [-1, 1]) {
      tower(u + side * 36, y, z + 47, 11, 38 + i * 9);
      const v = z + side * 53;
      for (const dx of [-36, 36]) {
        const bottom = height(u + dx, v);
        add('column', 'stone', stone, u + dx, (y + bottom) / 2 - 4, v, 10, Math.max(1, y - bottom + 3), 10);
      }
      // Forged sentinels with visored helms, pauldrons, shields and long spears.
      const sx = u + side * 15,
        sz = z - 18;
      add('plate', 'metal', brass, sx, y + 1, sz, 3, 2, 3);
      p.addCylinder(sx, sz, 3, y, y + 14);
      add('column', 'metal', copper, sx, y + 7, sz, 1.83, 6.6, 1.06);
      add('orb', 'metal', ivory, sx, y + 11.2, sz, 1.27, 1.4, 1.2);
      add('dome', 'metal', brass, sx, y + 11.4, sz, 1.49, 1.3, 1.36);
      add('gem', 'glow', aqua, sx, y + 11.3, sz + 1.17, 1.01, 0.15, 0.16);
      for (const a of [-1, 1]) {
        beam([sx + a, y + 2, sz], [sx + a * 0.72, y + 6, sz], 0.65, ivory, 'metal');
        beam([sx + a * 1.6, y + 9, sz], [sx + a * 2, y + 6, sz + 1.5], 0.57, ivory, 'metal');
        add('orb', 'metal', brass, sx + a * 1.58, y + 9, sz, 1.1, 0.83, 1.2);
      }
      add('orb', 'metal', brass, sx - side * 1.84, y + 6, sz + 2, 1.78, 2.46, 0.48);
      add('shard', 'glow', aqua, sx + side * 2, y + 14, sz + 1.5, 0.48, 2.6, 0.48);
      add('column', 'metal', brass, sx + side * 2, y + 7, sz + 1.5, 0.15, 14, 0.15);
    }
    for (let j = -1; j <= 1; j++)
      jobs.push({
        x: u + 11 * j,
        y,
        z: z - 29,
        role: i === 1 ? 'smith' : i === 2 ? 'jeweler' : 'resident',
        yaw: 0,
        range: 4
      });
  }
  // The western suspension span crosses the valley to a hollow buttress of
  // the second mountain. Both ends share their terrace's exact elevation.
  const [x, y, z] = spiral[875],
    u = x - 142;
  const end = -1670,
    destY = height(end, z) + 86;
  const curve = Array.from({ length: 81 }, (_, i) => {
    const t = i / 80;
    return [
      THREE.MathUtils.lerp(u, end + 54, t),
      THREE.MathUtils.lerp(y, destY, t) - 27 * Math.sin(Math.PI * t),
      z
    ];
  });
  const pass = gradePass(curve, height, 12, 0.53, 6);
  for (const [px, py, pz] of [pass[0], pass.at(-1)]) {
    for (const s of [-1, 1]) {
      add('column', 'metal', brass, px, py + 15, pz + 6.4 * s, 1.16, 38, 1.16);
      for (let k = 0; k < 4; k++)
        add('plate', 'metal', ivory, px, py + 8 * k + 7, pz + 6.4 * s, 1.38, 0.63, 1.38);
      add('gem', 'glow', aqua, px, py + 35, pz + 6.4 * s, 0.98, 2, 0.98);
      p.addCylinder(px, pz + 6.4 * s, 1.14, py, py + 34);
    }
    add('arch', 'metal', brass, px, py + 24, pz, 6.45, 7, 4, 0, 0, Math.PI / 2);
  }
  const span = [pass[0]];
  routes.push({ points: span, width: 12 });
  for (let i = 1; i < pass.length; i++) {
    const a = pass[i - 1],
      b = pass[i];
    link(a, b, 12, 0, false, span);
    for (const s of [-1, 1]) {
      const cable = (point, t) => [point[0], point[1] + 4 + 29 * Math.cos(Math.PI * t) ** 2, z + s * 5.8];
      const pt = cable(b, i / 80);
      beam(cable(a, (i - 1) / 80), pt, 0.42, brass, 'metal');
      beam([b[0], b[1], pt[2]], pt, 0.12, ivory, 'metal');
    }
    corridors.reserve(b[0], z, 14);
  }
  plaza(end, destY, z, 108, 136, 7);
  gate(end + 44, destY, z, 9, 21, Math.PI / 2);
  corridors.reserve(end, z, 115);
  stop('Pháo đài trong núi', end + 31, z, destY, Math.PI / 2);
  for (const s of [-1, 1]) {
    const h = height(end, z + s * 43);
    add('rock', 'stone', stone, end, (destY + h) / 2, z + s * 51, 76, Math.max(125, destY - h + 12), 39);
    tower(end - 32, destY, z + s * 23, 10, 64);
  }
  {
    for (let j = -3; j <= 3; j++) {
      const X = end + 12 * j;
      add('arch', 'metal', brass, X, destY + 9, z, 14, 9, 5, 0, 0, Math.PI / 2);
      for (const s of [-1, 1]) {
        add('column', 'metal', copper, X, destY + 4.5, z + s * 14, 1.45, 9, 1.45);
        add('gem', 'glow', aqua, X, destY + 6, z + s * 12, 1, 2, 1);
        p.addCylinder(X, z + s * 14, 1.45, destY, destY + 9);
      }
    }
  }
  add('rock', 'stone', stone, end, destY + 71, z, 73, 48, 68);
  p.addBoxCenter(end, destY + 55, z, 95, 66, 39);
  // Cliff foundries. Step the shops out from each slope on deep stone corbels.
  for (const [i, [a, b]] of [
    [-1780, -900],
    [1970, -1170],
    [-1600, 970],
    [1570, 1550],
    [260, -2730]
  ].entries()) {
    let previous;
    for (let j = 0; j < 3; j++) {
      const X = a + (j - 1) * 115,
        Z = b + 264 + j * 93;
      const Y =
        Math.max(...[-55, 0, 55].flatMap((dx) => [-40, 0, 40].map((dz) => height(X + dx, Z + dz)))) + 4;
      corridors.reserve(X, Z, 83);
      plaza(X, Y, Z, 116, 76, 4);
      add('rock', 'stone', stone, X, Y - 72, Z, 72, 81, 49);
      if (previous) {
        // Wrap around the shop fronts. Keep the landing level and lift the
        // northern bend above the projecting ridge.
        const turnX = X - 99,
          turnZ = Z + 14;
        const landing = THREE.MathUtils.lerp(previous, Y, 0.64) + (i === 4 ? 22 : 0);
        plaza(turnX, landing, turnZ, 14, 14, 3);
        link([turnX, previous, Z - 55], [turnX, landing, turnZ - 7], 9, 0, true);
        link([turnX + 7, landing, turnZ], [X - 58, Y, turnZ], 9, 0, true);
        corridors.reserve(turnX, turnZ, 54);
      }
      previous = Y;
      street(X, Y, Z - 18, 6);
      tower(X + 38, Y, Z + 17, 9, 31 + j * 7);
      if (j === 1) {
        stop(
          ['Trấn Tây Sơn', 'Trấn Đông Sơn', 'Thành đồng Nam Lĩnh', 'Khu mỏ và lò đúc', 'Tháp Bắc Sơn'][i],
          X,
          Z + 15,
          Y
        );
        jobs.push({ x: X, y: Y, z: Z - 6, role: 'smith', yaw: 0 });
      }
    }
  }
}

function buildCanopy({
  add,
  beam,
  gate,
  plaza,
  link,
  street,
  stop,
  physics: p,
  height,
  jobs,
  corridors,
  batch
}) {
  // Timber landings sit in front of the trunks. Supporting roots fork down
  // to the sampled earth, even on opposite banks of the ravine.
  const nodes = [
    [-248, 43, -106],
    [-381, 68, -137],
    [-524, 92, -112],
    [-667, 72, -137],
    [-810, 65, -106]
  ];
  const bark = 0x533829,
    foliage = [0x275e42, 0x428351, 0x76ae53, 0x9ea946, 0x427c55];
  link([-206, height(-206, 7) + 0.08, 7], [-248, 43, -77], 8, 0, true);
  stop('Bậc rễ lên làng Mây', -206, 8, height(-206, 8), 0.45);
  nodes.forEach(([x, y, z], i) => {
    const cz = z - 35,
      h = height(x, cz),
      palace = i === 2;
    corridors.reserve(x, z, 74);
    plaza(x, y, z, 78, 58, 2);
    if (i) {
      const [ax, ay, az] = nodes[i - 1];
      link([ax - 39, ay, az], [x + 39, y, z], 6.5, 4.4);
    }
    p.addCylinder(x, cz, 15, h - 3, y + 108);
    beam([x, h - 5, cz], [x, y + 108, cz], 18, bark, 'stone', 'trunk');
    for (let j = 0; j < 13; j++) {
      const a = j * 2.4,
        dx = Math.sin(a),
        dz = Math.cos(a);
      const rad = 54 + (j % 6) * 4,
        top = y + 44 + (j % 4) * 11;
      const u = x + rad * dx,
        v = cz + rad * dz;
      beam([x + dx * 7, h + 22, cz + dz * 7], [u, height(u, v) - 1, v], 5.1, wood, 'stone', 'trunk');
      beam([x, top - 23, cz], [u, top, v], 4.1, wood, 'stone', 'trunk');
      add('rock', 'green', foliage[j % 5], u, top, v, 41, 18, 33, 0.23 * Math.sin(a));
      for (let k = 0; k < 4; k++) {
        const r = 17 * Math.sin(k * 3 + j),
          d = 14 * Math.cos(k + j);
        add('rock', 'green', foliage[(j + k) % 5], u + r, top + 5 * k, v + d, 22, 14, 21);
        const end = top - 14 - j * 1.65;
        beam([u + r, top, v + d], [u + r + 2, end, v + d], 0.23, 0x4e8035);
        add('orb', 'glow', k % 2 ? 0xffd58c : 0xb2fd88, u + r + 2, end, v + d, 0.57, 1.07, 0.57);
      }
    }
    for (const s of [-1, 1]) {
      beam([x, h + 12, cz], [x + s * 33, y - 1, z + 21], 3.55, wood);
      for (let j = 0; j < 10; j++) {
        const X = x + s * (6 + j * 3.44),
          Z = z + 26;
        add('column', 'stone', bark, X, y + 0.7, Z, 0.23, 1.44, 0.23);
        add('orb', 'glow', j % 3 ? 0xffce7f : 0xbefe83, X, y + 1.51, Z, 0.27, 0.37, 0.27);
        if (j < 9) beam([X, y + 1.17, Z], [X + 3.44 * s, y + 1.17, Z], 0.16, wood);
        p.addCylinder(X, Z, 0.23, y, y + 1.47);
      }
      for (let j = 0; j < 5; j++) {
        const X = x + s * (8 + j * 5),
          Z = z + 13 + Math.sin(j * 0.72) * 4;
        add('plate', 'stone', wood, X, y + 0.38, Z, 1.94, 0.78, 1.94);
        add('plate', 'metal', brass, X, y + 0.71, Z, 2.01, 0.12, 2.01);
        add('plate', 'green', 0x375a2a, X, y + 0.87, Z, 1.93, 0.34, 1.93);
        p.addCylinder(X, Z, 1.91, y, y + 1.15);
        for (let k = 0; k < 16; k++) {
          const a = k * 2.4,
            u = X + 1.2 * Math.cos(a),
            v = Z + 1.2 * Math.sin(a);
          add('leaf', 'green', foliage[k % 5], u, y + 1.42, v, 0.36, 0.94, 0.21, k * 0.34, 0.26, a);
          add(
            'orb',
            'light',
            k % 3 ? 0xff9e96 : 0xf8f7ad,
            u,
            y + 1.82 + 0.46 * Math.sin(k * 3.7),
            v,
            0.19,
            0.23,
            0.19
          );
        }
        for (let k = 0; k < 6; k++)
          add(
            'leaf',
            'green',
            j % 2 ? ivory : 0xeea6c7,
            X,
            y + 1.84,
            Z,
            0.45,
            1.57,
            0.22,
            0,
            0.62,
            (k * TAU) / 6
          );
        add('orb', 'glow', 0xfaff78, X, y + 2.38, Z, 0.56, 0.56, 0.56);
      }
      if (palace) continue;
      street(x + s * 19, y, z - 15, 2);
    }
    if (palace) {
      gate(x, y, z - 4, 9, 9);
      add('plate', 'stone', wood, x, y + 0.45, z - 14, 6.8, 0.92, 6.8);
      p.addCylinder(x, z - 14, 6.6, y, y + 1);
      add('orb', 'glow', 0xa6ff64, x, y + 6, z - 14, 2.31, 2.31, 2.31);
      for (let j = 0; j < 14; j++) {
        const a = (j * TAU) / 14;
        add(
          'leaf',
          'green',
          j % 2 ? 0xffead2 : 0xe19b99,
          x + 2.92 * Math.sin(a),
          y + 3.21,
          z - 14 + 2.92 * Math.cos(a),
          1.46,
          3.68,
          0.8,
          0,
          0.68,
          a
        );
      }
      for (let i = 0; i < 5; i++) {
        add('arch', 'green', i % 2 ? 0x408556 : 0x83b536, x, y + 7 + i, z - 18, 11 + i, 7 + i, 6);
        for (let k = 0; k < 11; k++) {
          const a = (k * Math.PI) / 10;
          add(
            'orb',
            'light',
            ivory,
            x + (11 + i) * Math.cos(a),
            y + 7 + i + (7 + i) * Math.sin(a),
            z - 17,
            0.42,
            0.55,
            0.38
          );
        }
      }
      for (let j = -4; j <= 4; j++) {
        const u = x + 7 * j;
        add('column', 'stone', wood, u, y + 9, z - 21, 0.94, 18, 0.94);
        p.addCylinder(u, z - 21, 1, y, y + 18);
        add('leaf', 'green', j % 2 ? jade : 0x82ba43, u, y + 20, z - 15, 8, 3.2, 19, 0, 0.24);
        add('orb', 'glow', 0xf6ffb4, u, y + 15, z - 1, 0.75, 1.65, 0.75);
      }
      for (let j = 0; j < 18; j++) {
        const a = (TAU * j) / 18;
        add(
          'leaf',
          'green',
          j % 2 ? 0xf7d3da : ivory,
          x + 11 * Math.sin(a),
          y + 28,
          z - 15 + 11 * Math.cos(a),
          4,
          14,
          3,
          0,
          0.69,
          a
        );
        add(
          'gem',
          'jewel',
          jade,
          x + 8 * Math.sin(a),
          y + 33,
          z - 15 + 8 * Math.cos(a),
          2,
          10,
          2,
          0,
          0.41,
          a
        );
      }
      add('orb', 'glow', 0xf4ffab, x, y + 38, z - 15, 6, 6, 6);
      stop('Điện Liên Hoa trên tán cây', x, z + 21, y);
    } else if (i === 0 || i === 4) stop(i ? 'Làng ẩn trong rừng' : 'Làng Mây', x, z + 19, y);
    for (let j = -1; j <= 1; j++)
      jobs.push({ x: x + j * 12, y, z: z + 7, role: 'resident', yaw: 0, range: 3 });
  });
  // A walk-through mushroom grove with ribbed luminous undersides.
  stop('Rừng nấm Dạ Quang', -892, 84, height(-892, 84));
  for (let i = 0; i < (compactDevice ? 69 : 137); i++) {
    const a = i * 2.39996,
      r = 14 + Math.sqrt(i) * 11;
    const x = -892 + Math.cos(a) * r,
      z = 55 + Math.sin(a) * r;
    if (Math.abs(x + 892) < 8) continue;
    const y = height(x, z),
      h = 3 + 19 * (0.5 + 0.5 * Math.cos(i * 12.1)) ** 3,
      w = h * 0.43,
      f = batch.frame(x, y, z);
    const col = [0x68ddd0, 0xe3a3fa, 0x9eccff, 0xfca2b5][i % 4];
    f.add('trunk', 'stone', ivory, 0, h * 0.49, 0, h * 0.089, h, h * 0.089);
    f.add('dome', 'jewel', col, 0, h, 0, w, w * 0.67, w);
    f.add('orb', 'glow', col, 0, h - 0.05, 0, w, 0.26, w);
    for (let j = 0; j < 8; j++) {
      const b = (j * Math.PI) / 4;
      f.beam([0, h * 0.76, 0], [w * Math.cos(b), h, w * Math.sin(b)], 0.115, ivory);
      f.add(
        'orb',
        'glow',
        ivory,
        w * 0.59 * Math.cos(b),
        h + w * 0.53,
        w * 0.59 * Math.sin(b),
        w * 0.081,
        0.19,
        w * 0.091
      );
    }
    p.addCylinder(x, z, h * 0.082, y, y + h);
    corridors.reserve(x, z, w);
  }
}

function buildPelagicCity({ root, add, beam, plaza, tower, gate, link, street, stop, jobs, physics: p }) {
  const z = -295,
    y = -159;
  // Concentric limestone arcades framing the original throne and pearl dome.
  for (let i = 0; i < 16; i++) {
    const a = ((i + 0.5) * TAU) / 16;
    p.addCylinder(38 * Math.cos(a), z + 38 * Math.sin(a), 1.85, y, y + 35);
  }
  for (let j = 0; j < 3; j++) {
    const r = 38 - j * 7,
      h = y + 32 + 15 * j;
    add('ring', 'metal', brass, 0, h, z, r, r, 6, 0, Math.PI / 2);
    for (let i = 0; i < 24; i++) {
      const a = (i * TAU) / 24;
      const u = Math.cos(a),
        v = Math.sin(a);
      beam([r * u, h, z + r * v], [(r - 7) * u, h + 15, z + (r - 7) * v], 0.46, ivory, 'metal');
      add('orb', 'glow', aqua, r * u, h, z + r * v, 0.49, 0.81, 0.49);
    }
  }
  tower(0, y + 65, z, 14, 39);
  gate(0, y, z + 66, 12, 14);
  stop('Toàn cảnh Hải Vương', 0, z - 128, y + 53, Math.PI);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      const X = s * (54 + 8 * j),
        Z = z + 42 - 28 * j;
      tower(X, y, Z, 9, 46 + j * 17);
      for (let k = 0; k < 4; k++) {
        const end = [X + 8 * s, y + 19 + k * 8, Z + 7 * Math.sin(k)];
        beam([X + s * 3, y + 6, Z], end, 1.12, 0xeb7077);
        beam(end, [end[0] + 4 * s, end[1] + 6, end[2] + 3], 0.78, 0xff918c);
        add('orb', 'glow', ivory, end[0] + 4 * s, end[1] + 6, end[2] + 3, 1, 1, 1);
      }
    }
    // A glass barrel vault along each branch. Keep the central swimming lane
    // clear, including the ascent/descent route from Gate Isle.
    const glass = new THREE.Mesh(
      new THREE.CylinderGeometry(7, 7, 123, 24, 1, true, 0, Math.PI),
      new THREE.MeshPhysicalMaterial({
        color: 0x60cdeb,
        metalness: 0.18,
        roughness: 0.13,
        transparent: true,
        opacity: 0.17,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    );
    glass.rotation.z = Math.PI / 2;
    glass.position.set(118.5 * s, y + 1, z);
    root.add(glass);
    // Approximate the glass shell with short horizontal chords. The swimmer
    // can pass through the openings or over the roof, but not through the glass.
    for (let j = -7; j < 7; j++) {
      const arch = (k) => y + 1 + Math.sqrt(49 - k * k);
      const top = Math.max(arch(j), arch(j + 1)) + 0.12;
      const bottom = Math.abs(j + 0.5) > 6 ? y : Math.min(arch(j), arch(j + 1)) - 0.12;
      p.addBox(s * 57, s * 180, bottom, top, z + j, z + j + 1, { blockCam: false });
      p.addFloor(Math.min(s * 57, s * 180), Math.max(s * 57, s * 180), z + j, z + j + 1, top, top - bottom);
    }
    link([s * 57, y + 0.28, z], [s * 180, y + 0.28, z], 14);
    for (let i = 0; i <= 15; i++) {
      const x = s * (57 + i * 8.2);
      add('arch', 'metal', i % 3 ? ivory : brass, x, y + 1, z, 7, 7, 3, 0, 0, Math.PI / 2);
      for (const q of [-1, 1]) {
        add('orb', 'glow', aqua, x, y + 1.4, z + q * 6.6, 0.53, 0.53, 0.53);
        for (let k = 0; k < 3; k++) {
          const tip = [x + s * (k - 1) * 1.4, y + 2.4 + 2 * k, z + q * (8 + 1.5 * k)];
          beam([x, y - 1, z + q * 8], tip, 0.42, k % 2 ? 0xef7179 : 0xf699a1);
          add('orb', 'glow', ivory, ...tip, 0.41, 0.41, 0.41);
        }
      }
    }
    stop(s === 1 ? 'Đường hầm pha lê' : 'Hành lang san hô', s * 144, z, y + 2, (s * Math.PI) / 2);
    for (const side of [-1, 1]) {
      street(221 * s, y, z + side * 39, 5, side > 0 ? Math.PI : 0);
      tower(221 * s + side * 48, y, z + side * 26, 6, 25);
    }
  }
  plaza(221, y + 0.1, z, 75, 62, 2);
  tower(221, y, z - 19, 9, 32);
  gate(221, y, z - 6, 10, 9);
  stop('Đền Triều Tịch', 221, z + 17, y + 3);
  for (let j = -2; j <= 2; j++)
    jobs.push({ x: 221 + j * 6, y, z: z + 10, role: 'resident', yaw: 0, range: 3 });
}
