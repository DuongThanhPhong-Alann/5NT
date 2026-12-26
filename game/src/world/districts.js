import * as THREE from 'three';
import { buildCarriers } from './carriers.js';
import { cascade } from './landmarks.js';
import { gradePass, squares } from './realmPaths.js';

const tau = Math.PI * 2,
  gold = 0xe8b961,
  pearl = 0xffedcb,
  turquoise = 0x59edeb,
  bark = 0x72462f;
const { lerp, smoothstep } = THREE.MathUtils;

export function buildDistricts(ctx) {
  const { id, transit: n } = ctx;
  const [x, z, y] = squares[id];
  n.source(id === 'moc' ? 'wood' : id === 'thuy' ? 'water' : 'forge', x + 21, y + 1, z + 5, 18);
  if (id === 'tho') underground(ctx);
  if (id === 'hoa') caldera(ctx);
  if (id === 'kim') highCity(ctx);
  if (id === 'moc') treeCity(ctx);
  if (id === 'thuy') reefCity(ctx);
  buildCarriers(ctx);
}

// Landings face south. The cabin travels in the open shaft, outside each slab.
function elevator(ctx, kind, title, x, z, levels, speed = 23) {
  const stops = levels.map(([name, y]) => [name, [x, y, z + 6]]);
  const legs = levels.slice(1).map(([, y], i) => [
    [x, levels[i][1], z],
    [x, y, z]
  ]);
  return ctx.transit.service(kind, title, stops, legs, speed);
}

// Leave room for the whole train on each level platform.
function railway(ctx, kind, name, stations, speed) {
  const hot = kind === 'thermal';
  const stops = stations.map(([label, x, y, z]) => [label, [x - (hot ? 6 : 0), y, z + (hot ? 0 : 6)]]);
  const sections = stations.slice(1).map(([, x, y, z], i) => {
    const [, a, b, c] = stations[i],
      length = Math.hypot(x - a, z - c);
    const count = Math.ceil(length / 4);
    const points = Array.from({ length: count + 1 }, (_, j) => {
      const u = j / count,
        t = THREE.MathUtils.clamp((length * u - 21) / (length - 42), 0, 1);
      return [lerp(a, x, u), lerp(b, y, t), lerp(c, z, u)];
    });
    if (!hot) return points;
    return gradePass(points, (x, z) => ctx.height(x, z) + 6, 7, 1.26, 6);
  });
  return ctx.transit.service(kind, name, stops, sections, speed);
}

function works(ctx, x, y, z, role, resource) {
  const { add, solid, trim, base, gem, jobs, lights, transit: n } = ctx;
  const mine = role === 'miner',
    forge = role === 'smith';
  const f = ctx.batch.frame(x, y, z);
  jobs.push({ role, x: x - 1.84, y, z, yaw: Math.PI / 2, workbench: true });
  if (role === 'grower') {
    solid(x, y, z, 1.58, 0.48, 4.88, bark);
    for (const s of [-1, 1])
      for (let j = 0; j < 7; j++) {
        const fz = s * (0.48 + 0.26 * j);
        f.add(
          'leaf',
          'green',
          ctx.id === 'thuy' ? 0x32c6ad : 0x7fbd4e,
          0.2,
          0.96,
          fz,
          0.34,
          0.93,
          0.29,
          Math.sin(j) * 0.42
        );
        f.add('orb', 'light', ctx.id === 'thuy' ? 0x98eeff : 0xf9b477, 0, 1.37, fz, 0.2, 0.21, 0.21);
      }
  } else if (mine) {
    f.add('rock', 'stone', base, 3.6, 1.2, 0, 4.8, 5.7, 5.6);
    ctx.physics.addCylinder(x + 3.6, z, 4.45, y, y + 5.6);
    for (let i = -5; i <= 5; i++) {
      f.add(
        'shard',
        i % 3 ? 'jewel' : 'glow',
        resource,
        0,
        0.4,
        i * 0.67,
        0.37,
        2.7 + Math.cos(i),
        0.48,
        -0.19,
        0.19 * i
      );
      f.add('gem', 'metal', trim, -0.38, 0.4, i * 0.65, 0.51, 0.53, 0.49);
    }
  } else {
    solid(x, y, z, 1.65, 1.09, 3.62, bark);
    f.add('block', 'metal', 0x44424c, 0, 1.25, 0, 1.35, 0.33, 1.42);
    f.add('shard', 'glow', resource, 0, 1.4, 0, 0.32, 0.44, 0.29);
    if (forge) {
      for (let j = 0; j < 6; j++) {
        f.add('plate', 'stone', base, 6, 1.8 + j * 3.5, 0, 5.2 - j * 0.46, 3.5, 5.2 - j * 0.46);
        f.add('plate', 'metal', trim, 6, 3.51 + j * 3.5, 0, 5.41 - j * 0.46, 0.37, 5.41 - j * 0.46);
      }
      ctx.physics.addCylinder(x + 6, z, 5, y, y + 21);
      f.add('arch', 'metal', trim, 1.31, 1, 0, 2.42, 3.16, 5, 0, 0, Math.PI / 2);
      f.add('orb', 'glow', 0xff803e, 1.2, 1.42, 0, 0.61, 1.94, 2.06);
      for (let j = 0; j < 10; j++)
        f.add(
          'shard',
          'glow',
          j % 2 ? 0xff7030 : gold,
          6 + Math.sin(j) * 2,
          18,
          Math.cos(j) * 2,
          0.46,
          6 + (j % 4),
          0.51
        );
      fountain(ctx, x + 6, y + 21, z, 2.1, 8);
      n.source('forge', x, y, z);
    } else {
      f.add('gem', 'jewel', resource, 2.2, 2, 0, 1.21, 2.28, 1.16);
      ctx.physics.addCylinder(x + 2.2, z, 1.24, y, y + 4);
    }
  }
  lights.push([x, y + 1.5, z, forge ? 0xff883a : gem, 6]);
}

function fountain(ctx, x, y, z, r, h) {
  const { add, gem, trim } = ctx;
  add('plate', 'metal', trim, x, y + 0.29, z, r, 0.63, r);
  add('plate', 'glow', gem, x, y + 0.64, z, r * 0.87, 0.09, r * 0.87);
  ctx.physics.addCylinder(x, z, r, y, y + 0.7);
  const sparks = new THREE.InstancedMesh(new THREE.OctahedronGeometry(), new THREE.MeshBasicMaterial(), 68);
  const dummy = new THREE.Object3D();
  sparks.position.set(x, y, z);
  for (let i = 0; i < sparks.count; i++) sparks.setColorAt(i, new THREE.Color(i % 3 ? gem : pearl));
  ctx.root.add(sparks);
  ctx.transit.effects.push((t, dt, player, hour) => {
    sparks.visible = player.distanceToSquared(sparks.position) < 450 ** 2;
    if (!sparks.visible) return;
    for (let i = 0; i < sparks.count; i++) {
      const a = i * 2.4 + t * 0.42,
        u = (i * 0.278 + t * 0.52) % 1,
        q = r * u * 0.86;
      dummy.position.set(
        q * Math.cos(a),
        0.64 + 4 * u * (1 - u) * h * (0.54 + 0.5 * Math.cos(i) ** 2) * (hour >= 18 && hour < 21 ? 1.51 : 1),
        q * Math.sin(a)
      );
      dummy.scale.set(0.13, 0.94, 0.13).multiplyScalar((1.2 - u) * r * 0.44);
      dummy.updateMatrix();
      sparks.setMatrixAt(i, dummy.matrix);
    }
    sparks.instanceMatrix.needsUpdate = true;
  });
}

function underground(ctx) {
  const { plaza, jobs, street, add, beam, stop, transit: n } = ctx;
  const west = 'Ga Phố Đá',
    east = 'Ga Mỏ Kim Cương',
    centre = 'Ga Địa Tâm';
  const low = 'Sân chuyển quặng',
    high = 'Thành Địa Tâm',
    bottom = 'Phường chạm ngọc';
  railway(
    ctx,
    'rail',
    'Tàu mỏ Huyền Nham',
    [
      [west, -1013, -110, -1500],
      [centre, -704, -180, -1500],
      [east, -467, -194, -1500]
    ],
    33
  );
  for (const [x, y] of [
    [-1013, -110],
    [-704, -180],
    [-467, -194]
  ]) {
    if (x === -704) {
      plaza(x, y, -1487.5, 56, 19, 3);
      plaza(x, y, -1465.5, 56, 9, 3);
      for (const s of [-1, 1]) plaza(x + s * 16, y, -1474, 24, 8, 3);
    } else plaza(x, y, -1479, 56, 36, 3);
    for (const s of [-1, 1]) {
      add('column', 'stone', 0x665060, x + 23 * s, (y - 275) / 2, -1487, 3.4, y + 272, 3.4);
      for (let j = 0; j < 3; j++) {
        add('block', 'metal', j % 2 ? 0x645164 : 0xa36646, x + s * (10 + 3 * j), y + 1, -1493, 2.74, 2, 2);
        add(
          'shard',
          'jewel',
          j % 2 ? turquoise : gold,
          x + s * (10 + 3 * j),
          y + 1.84,
          -1493,
          0.49,
          1.3,
          0.54
        );
      }
    }
    jobs.push({ x: x + 6, y, z: -1492, role: 'operator', yaw: Math.PI });
  }
  // Upper station overlooks the rail depot, with its shaft on the open north edge.
  plaza(-704, -142, -1452, 27, 38);
  elevator(
    ctx,
    'stone',
    'Thang đá Địa Tâm',
    -704,
    -1474,
    [
      [bottom, -274],
      [low, -180],
      [high, -142]
    ],
    17
  );
  street(-704, -274, -1510, 5);
  works(ctx, -679, -274, -1454, 'jeweler', turquoise);
  works(ctx, -719, -274, -1454, 'carver', 0xc7adff);
  ctx.gate(-704, -274, -1440, 11, 13);
  fountain(ctx, -704, -274, -1425, 4.7, 12);
  n.node('Bàn mài', [-684, -274, -1454]);
  n.walk(bottom, 'Bàn mài', [[-704, -274, -1454]]);
  n.commute(jobs, 'jeweler', ['Bàn mài', high], 0.3);
  n.source('crystal', -704, -272, -1430);
  n.walk(centre, low, [
    [-710, -180, -1484],
    [-710, -180, -1463],
    [-704, -180, -1463]
  ]);
  n.node('Chợ ngầm', [-704, -142, -1370]);
  n.walk(high, 'Chợ ngầm');
  n.node('Nhà vách tây', [-1013, -110, -1380]);
  n.walk(west, 'Nhà vách tây');
  // Houses face the cavern. Balconies are recessed into a continuous rock shelf.
  for (let j = -2; j <= 2; j++) {
    const z = -1370 + j * 36;
    add('rock', 'stone', 0x705048, -1107, -155, z, 38, 97, 32, 0.1 * j);
    for (let k = 0; k < 3; k++) {
      add('block', 'stone', 0xa96441, -1089, -86 + k * 11, z, 14, 8, 28);
      for (let i = -2; i <= 2; i++)
        add('orb', 'glow', j % 2 ? gold : turquoise, -1082, -85 + k * 11, z + i * 5, 0.55, 1.56, 1.09);
    }
  }
  for (let j = 0; j < 4; j++)
    works(ctx, -475, -194, -1444 + j * 19, 'miner', [gold, 0xcee2ff, 0x89fbff, 0xc086fa][j]);
  works(ctx, -484, -194, -1338, 'smith', gold);
  works(ctx, -484, -194, -1314, 'carver', turquoise);
  n.node('Kho quặng', [-482, -194, -1444]);
  n.walk(east, 'Kho quặng', [
    [-467, -194, -1460],
    [-482, -194, -1460]
  ]);
  n.commute(jobs, 'porter', ['Kho quặng', 'Chợ ngầm']);
  n.commute(jobs, 'resident', [west, east], 0.3);
  n.commute(jobs, 'jeweler', [centre, 'Nhà vách tây'], 2);
  n.commute(jobs, 'porter', [high, low], 0.5);
  n.commute(jobs, 'resident', ['Chợ ngầm', 'Nhà vách tây'], 1.6);
  const stair = ctx.routes.find((r) => r.points[0][0] === -663 && r.points[0][1] === -142);
  n.node('Cầu chợ', [-704, -142, -1368]);
  n.node('Bến thợ', [-489, -194, -1370]);
  n.walk('Cầu chợ', 'Bến thợ', [[-678, -142, -1370], ...stair.points]);
  n.commute(jobs, 'porter', ['Bến thợ', 'Cầu chợ']);
  cascade(ctx.root, ctx.batch, ctx.animatedObjects, -872, -273, -1182, 26, 136);
  n.source('water', -872, -268, -1175, 60);
  n.source('crystal', -694, -140, -1416, 38);
  stop('Thành Địa Tâm • Điện Tinh Thạch', -740, -1594, -123);
  for (const s of [-1, 1]) {
    const x = -740 + 93 * s;
    for (let j = -2; j <= 2; j++) {
      const top = -74 - 5 * Math.abs(j);
      add(
        'shard',
        'jewel',
        j % 2 ? 0x918fec : turquoise,
        x + 5 * j,
        -123,
        -1592,
        3.45,
        top + 123,
        3.45,
        j * 0.12
      );
      beam([x, -81, -1590], [x + 5 * j, top, -1592], 0.43, gold, 'metal');
    }
  }
}

function caldera(ctx) {
  const { plaza, link, gate, jobs, street, add, beam, stop, transit: n, height, root } = ctx;
  const home = 'Ga Thành Hắc Diệu',
    mine = 'Ga Lò Nham',
    top = 'Ga Miệng Lửa';
  const lower = 'Bệ nhiệt',
    upper = 'Hỏa Thần Điện';
  const crown = height(0, -1550) + 61;
  for (let z = -340; z >= -747; z -= 36) ctx.corridors.reserve(-109, z, 67);
  railway(
    ctx,
    'thermal',
    'Tàu nhiệt Ngũ Hỏa',
    [
      [home, -33, 14, -208],
      [mine, -33, 38, -626],
      [top, -33, 636, -1270]
    ],
    65
  );
  for (const [y, z] of [
    [14, -208],
    [38, -626],
    [636, -1270]
  ]) {
    plaza(-45, y, z, 18, 42);
    jobs.push({ x: -42, y, z: z + 7, role: 'operator', yaw: Math.PI / 2 });
    for (const s of [-1, 1])
      for (let j = 0; j < 3; j++) {
        add('block', 'metal', 0x655359, -39, y + 0.81, z + s * (11 + j * 2.6), 2, 1.62, 2.32);
        add('gem', 'glow', 0xff8c3d, -39, y + 1.81, z + s * (11 + j * 2.6), 0.71, 0.56, 0.76);
      }
  }
  const approach = link([-46, height(-46, -138) + 0.12, -138], [-46, 14, -187], 9, 0, true);
  stop('Bậc lên ga nhiệt', -46, -138, approach[0][1]);
  plaza(-109, 14, -208, 110, 94, 6);
  street(-109, 14, -236, 6);
  for (const s of [-1, 1]) {
    add('column', 'stone', 0x251d2c, -139, 5, -208 + s * 36, 9, 16, 9);
    for (let i = 0; i < 9; i++) {
      const x = -158 + i * 12;
      add('shard', 'jewel', 0xff9943, x, 14, -208 + s * 43, 1.1, 8, 1.25);
      beam([x, 20, -208 + s * 43], [x + 12, 20, -208 + s * 43], 0.16, 0xffb13d, 'glow');
    }
  }
  const shield = new THREE.Mesh(
    new THREE.SphereGeometry(1, 40, 20, 0, tau, 0, Math.PI / 2),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: { time: { value: 0 } },
      vertexShader: `varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 v; uniform float time;void main(){
        vec2 p=vec2(v.x*96.,v.y*23.); float a=abs(sin((p.x+p.y)*3.14159)*sin((p.x-p.y)*3.14159));
        float wave=pow(max(0.,cos(12.*v.y-time)),8.);
        gl_FragColor=vec4(1.,.5,.14,(.024+.13*wave+.088*(1.-smoothstep(.02,.09,a)))*(1.-v.y));}`
    })
  );
  shield.position.set(-109, 13, -208);
  shield.scale.set(71, 52, 67);
  root.add(shield);
  n.effects.push((t) => (shield.material.uniforms.time.value = t * 1.7));
  fountain(ctx, -104, 14, -185, 4.5, 12);
  jobs.push({ role: 'priest', x: -104, y: 14, z: -178, yaw: Math.PI });
  for (const s of [-1, 1]) jobs.push({ role: 'artist', x: -104 + s * 6, y: 14, z: -180, yaw: -s * 0.82 });
  // Obsidian viaduct above a carved lava trench, from the platform to the furnaces.
  plaza(-212, 38, -626, 112, 114, 9);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const x = -260 + i * 23;
      add('column', 'stone', 0x322634, x, 14, -626 + s * 46, 8.6, 38, 8.6);
      add('plate', 'metal', 0x975335, x, 28, -626 + s * 46, 9, 1.8, 9);
    }
    add('block', 'stone', 0x30202b, -205, 43, -626 + s * 48, 72, 10, 6);
    for (let j = 0; j < 9; j++) {
      add('shard', 'glow', 0xff7435, -237 + 8 * j, 41, -626 + s * 44, 0.51, 8, 0.58);
      add('block', 'metal', 0x89413a, -237 + 8 * j, 47, -626 + s * 46, 3, 11, 5);
    }
    for (let i = 0; i < 6; i++) {
      const x = -208 + i * 3,
        z = -626 + 28 * s;
      add('gem', 'metal', 0xb5ac9f, x, 41, z, 0.59, 2.65, 0.22);
      add('block', 'metal', gold, x, 39.43, z, 1.9, 0.24, 0.53);
      add('column', 'stone', bark, x, 38.96, z, 0.17, 1.2, 0.17);
    }
    ctx.solid(-200.5, 38, -626 + 28 * s, 19, 0.63, 2.2, 0x3c2631);
    ctx.physics.addBoxCenter(-200.5, 40.4, -626 + 28 * s, 18, 4.8, 0.61);
  }
  const bridge = link([-54, 38, -626], [-156, 38, -626], 16);
  for (let i = 0; i < 5; i++) {
    const x = -64 - 20 * i;
    for (const s of [-1, 1]) {
      add('arch', 'stone', 0x281f2b, x, 19, -626 + 7 * s, 11, 16, 21);
      add('arch', 'glow', 0xff7139, x, 19, -626 + 8 * s, 10, 14, 3);
      add('column', 'stone', 0x392530, x - 10, 5, -626 + 7 * s, 2.4, 64, 2.4);
      if (!i) add('column', 'stone', 0x392530, x + 10, 5, -626 + 7 * s, 2.4, 64, 2.4);
    }
  }
  const lavaMat = new THREE.MeshStandardMaterial({
    color: 0xff7835,
    emissive: 0xff4b18,
    emissiveIntensity: 1.7
  });
  const lava = new THREE.Mesh(new THREE.PlaneGeometry(70, 351), lavaMat);
  lava.rotation.x = -Math.PI / 2;
  lava.position.set(-109, -14, -502);
  root.add(lava);
  ctx.animatedObjects.push({ type: 'lava', mat: lavaMat, phase: 2, amplitude: 0.48, base: 1.73 });
  cascade(root, ctx.batch, ctx.animatedObjects, -110, -14, -661, 23, 42, true);
  n.source('lava', -108, 35, -626, 67);
  for (let j = 0; j < 50; j++) {
    const x = -110 + Math.sin(j * 4.21) * 30,
      z = -337 - 6.55 * j;
    add('rock', 'stone', 0x37272a, x, -15, z, 2 + (j % 5), 5 + (j % 3), 3 + (j % 4), 0.26 * Math.sin(j));
    add('shard', 'glow', 0xff793a, x, -12, z, 0.46, 4 + (j % 7), 0.6, 0.54 * Math.cos(j));
  }
  works(ctx, -176, 38, -639, 'smith', 0xff7922);
  works(ctx, -176, 38, -604, 'smith', 0xffc243);
  for (let i = 0; i < 4; i++) works(ctx, -242, 38, -663 + i * 21, 'miner', i % 2 ? 0xffb733 : 0xff4230);
  gate(-161, 38, -626, 9, 14, Math.PI / 2);
  stop('Đại lò rèn Hắc Nham', -186, -626, 38, Math.PI / 2);
  elevator(
    ctx,
    'heat',
    'Thang nhiệt Hỏa Tâm',
    -44,
    -1296,
    [
      [lower, 636],
      [upper, crown]
    ],
    22
  );
  plaza(-44, 636, -1291, 14, 7);
  plaza(-37, crown, -1272, 33, 42);
  link([-29, crown, -1293], [-22, crown, -1370], 12);
  gate(0, crown, -1382, 21, 35);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      const x = s * (73 + j * 8);
      beam([x, crown, -1412], [x - s * 16, crown + 122 - j * 8, -1412], 1.84, 0xff5820, 'glow');
      add('shard', 'jewel', 0xff7718, x - s * 16, crown + 112 - j * 8, -1412, 5, 39 - j * 6, 5, 0.17 * s);
    }
  }
  n.node('Nhà thợ lửa', [-104, 14, -225]);
  n.node('Xưởng giáp', [-183, 38, -638]);
  n.walk('Nhà thợ lửa', home, [[-104, 14, -208]]);
  n.walk(mine, 'Xưởng giáp', [...bridge, [-183, 38, -626]]);
  n.walk(top, lower, [[-44, 636, -1276]]);
  n.commute(jobs, 'porter', ['Xưởng giáp', 'Nhà thợ lửa']);
  n.commute(jobs, 'resident', [home, mine], 0.7);
  n.commute(jobs, 'operator', [mine, upper], 1.5);
  n.commute(jobs, 'guard', [upper, lower]);
  n.commute(jobs, 'guard', [mine, 'Xưởng giáp'], 0, 4);
  n.node('Cổng hỏa', [-27, crown, -1393]);
  n.node('Điện lửa', [27, crown, -1393]);
  n.walk('Cổng hỏa', 'Điện lửa');
  n.commute(jobs, 'guard', ['Cổng hỏa', 'Điện lửa']);
  for (const [x, z, r] of [
    [-109, -208, 91],
    [-212, -626, 100],
    [-44, -1275, 56],
    [-46, -169, 36]
  ])
    ctx.corridors.reserve(x, z, r);
}

// Each tread and its physics deck share a vertical displacement. The small
// crest travels up the stair while the outer facets orbit into formation.
function flyingStair(ctx, a, b) {
  const { physics: p, root, routes, corridors, transit: n } = ctx;
  const count = Math.ceil(Math.abs(a[2] - b[2]) / 1.72);
  const path = gradePass(
    Array.from({ length: count + 1 }, (_, j) => a.map((v, k) => lerp(v, b[k], j / count))),
    ctx.height,
    11,
    1.16,
    6
  );
  const shape = new THREE.BoxGeometry();
  const steps = new THREE.InstancedMesh(
    shape,
    new THREE.MeshStandardMaterial({ metalness: 0.34, roughness: 0.53 }),
    count
  );
  const seals = new THREE.InstancedMesh(
    new THREE.TorusGeometry(1, 0.093, 5, 4),
    new THREE.MeshBasicMaterial({ color: 0xffe1a4 }),
    count
  );
  const plates = new THREE.InstancedMesh(
    new THREE.OctahedronGeometry(1),
    new THREE.MeshBasicMaterial(),
    count * 2
  );
  const dummy = new THREE.Object3D(),
    motions = [];
  const dims = [];
  for (let j = 0; j < count; j++) {
    const [x, y, z] = path[j],
      [, h, v] = path[j + 1],
      dy = h - y;
    const slope = Math.atan2(dy, z - v);
    const motion = { offset: 0 };
    motions.push(motion);
    p.addDeck(path[j], path[j + 1], 11, motion);
    if (j % 5 === 0) corridors.reserve(x, z, 14);
    dims.push([x, (y + h) / 2, (z + v) / 2, slope, Math.hypot(dy, z - v)]);
    steps.setColorAt(j, new THREE.Color(j % 7 === 0 ? gold : j % 2 ? 0x8297ac : 0xc1cfdd));
    for (let k = 0; k < 2; k++) plates.setColorAt(j * 2 + k, new THREE.Color(j % 7 ? turquoise : gold));
    if (j % 32 === 0) n.source('crystal', x, y, z, 36);
  }
  steps.receiveShadow = steps.castShadow = true;
  root.add(steps, plates, seals);
  // Each halo is normal to the local slope, with enough clearance to
  // enclose the full width of the path and a standing traveller.
  const hoops = [];
  for (let j = 40; j < count - 20; j += 72) {
    const [x, y, z] = path[j];
    const slope = dims[j][3];
    const hoop = new THREE.Mesh(
      new THREE.TorusGeometry(10, 0.21, 6, 8),
      new THREE.MeshStandardMaterial({ color: gold, emissive: 0x834110, roughness: 0.31, metalness: 0.62 })
    );
    hoop.position.set(x, y + 2, z);
    hoop.rotation.order = 'YXZ';
    hoop.rotation.x = slope;
    root.add(hoop);
    hoops.push(hoop);
    ctx.lights.push([x, y + 11, z, turquoise, 11]);
    for (const s of [-1, 1]) {
      ctx.add('shard', 'jewel', s > 0 ? turquoise : gold, x + 11 * s, y - 5, z, 1.2, 13, 1.16, -s * 0.24);
      ctx.add('gem', 'glow', pearl, x + 12.7 * s, y + 8, z, 0.74, 1.76, 0.74);
    }
  }
  function animate(t, dt, player) {
    for (const hoop of hoops) hoop.rotation.z = t * 0.16;
    for (let j = 0; j < count; j++) {
      const [x, y, z, slope, length] = dims[j];
      const d = Math.hypot(player.x - x, player.z - z, player.y - y);
      const wave = Math.sin(t * 1.8 - j * 0.18);
      const fade = Math.min(1, j * 0.15, (count - 1 - j) * 0.15);
      const lift = fade * (0.108 * wave - 0.31 * smoothstep(d, 18, 59));
      motions[j].offset = lift;
      const thick = 0.57,
        tilt = slope * 0.76;
      dummy.position.set(x, y + lift - thick / (2 * Math.cos(tilt)), z);
      dummy.scale.set(11, thick, (length * Math.cos(slope) - 0.24) / Math.cos(tilt));
      dummy.rotation.set(tilt, 0, 0);
      dummy.updateMatrix();
      steps.setMatrixAt(j, dummy.matrix);
      dummy.position.set(x, y + lift + 0.028, z);
      dummy.scale.set(j % 7 ? 1.28 : 2.24, 0.54, 0.17);
      dummy.rotation.set(tilt + Math.PI / 2, 0, 0);
      dummy.updateMatrix();
      seals.setMatrixAt(j, dummy.matrix);
      for (const s of [-1, 1]) {
        const unfold = smoothstep(d, 18, 66);
        dummy.position.set(x + s * (5.45 + unfold * 0.62), y + lift + 0.39 + wave * 0.21 - unfold * 1.88, z);
        dummy.scale.set(0.43, 0.83, 0.51);
        dummy.rotation.set(0, t + j, s * (0.27 + unfold));
        dummy.updateMatrix();
        plates.setMatrixAt(j * 2 + (s > 0 ? 1 : 0), dummy.matrix);
      }
    }
    steps.instanceMatrix.needsUpdate =
      plates.instanceMatrix.needsUpdate =
      seals.instanceMatrix.needsUpdate =
        true;
  }
  animate(0, 0, new THREE.Vector3());
  n.effects.push(animate);
  routes.push({ points: path, width: 11 });
  return { points: path, motion: (u) => motions[Math.min(count - 1, Math.floor(u * count))].offset };
}

function highCity(ctx) {
  const { height, add, beam, gate, plaza, tower, street, transit: n, jobs, stop, physics: p } = ctx;
  const ground = height(60, -160) + 0.16,
    mid = 380,
    top = height(0, -1580) + 31;
  const a = flyingStair(ctx, [60, ground, -160], [60, mid, -550]);
  const b = flyingStair(ctx, [60, mid, -614], [60, top, -1236]);
  stop('Bậc bay Thiên Sơn', 60, -160, ground);
  plaza(86, mid, -582, 112, 64, 3);
  gate(60, mid, -606, 7, 13);
  tower(131, mid, -601, 7, 39);
  street(101, mid, -603, 3);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 28; j++) {
      const x = 32 + j * 4,
        z = -582 + s * 31;
      if (Math.abs(x - 60) < 9 || (s === 1 && Math.abs(x - 108) < 9)) continue;
      add('column', 'metal', gold, x, mid + 0.83, z, 0.21, 1.65, 0.21);
      if (j < 27 && Math.abs(x + 2 - 60) > 10) {
        beam([x, mid + 1.4, z], [x + 4, mid + 1.4, z], 0.112, gold, 'metal');
        p.addBoxCenter(x + 2, mid + 0.77, z, 4, 1.55, 0.27);
      }
    }
    for (let j = 0; j < 8; j++) {
      const z = -609 + j * 7.6,
        x = 86 + s * 55;
      if (s === 1 && Math.abs(z + 582) < 9) continue;
      add('block', 'metal', gold, x, mid + 1.26, z, 0.24, 0.23, 7.6);
      add('column', 'metal', gold, x, mid + 0.71, z, 0.19, 1.61, 0.19);
      p.addBoxCenter(x, mid + 0.76, z, 0.22, 1.52, 7.6);
    }
    for (let j = 0; j < 7; j++) {
      const x = 42 + j * 14,
        z = -582 + 24 * s;
      add('gem', 'jewel', 0x7cecf9, x, mid - 16, z, 5, 14 + 2 * Math.cos(j), 5);
      add('ring', 'glow', gold, x, mid - 16, z, 5, 5, 1.6, 0, Math.PI / 2);
    }
  }
  // The summit crossing runs above the spiral promenade. The centre of
  // the original viaduct retains enough headroom below the landing.
  ctx.link([60, top, -1236], [60, top, -1306], 11, 0);
  stop('Thiên Kim Cung', 60, -1324, top);
  const x = 116,
    z = -542;
  const y = height(x, z) + 17;
  plaza(x, y, -528, 48, 29, 3);
  ctx.link([x, y, -513.5], [x, height(x, -431) + 0.36, -431], 10, 0, true);
  plaza(112, mid, -534, 22, 10);
  ctx.link([106, mid, -539], [106, mid, -550], 10);
  elevator(
    ctx,
    'halo',
    'Bục nâng Quang Kim',
    x,
    z,
    [
      ['Bến sườn núi', y],
      ['Quảng trường Vân Kim', mid]
    ],
    33
  );
  works(ctx, 121, mid, -569, 'smith', gold);
  works(ctx, 88, mid, -569, 'jeweler', turquoise);
  works(ctx, 128, y, -527, 'miner', gold);
  // Suspended bridge to the eastern spine of the mountain pass.
  const [rx, ry, rz] = ctx.routes[0].points[625];
  const via = gradePass(
    Array.from({ length: 96 }, (_, j) => {
      const u = j / 95;
      return [lerp(142, rx + 92, u), lerp(mid, ry, u) + 123 * Math.sin(u * Math.PI), lerp(-582, rz + 74, u)];
    }),
    height,
    12,
    0.74,
    9
  );
  const road = [via[0]];
  for (let j = 1; j < via.length; j++) {
    ctx.link(via[j - 1], via[j], 12, 0, false, road);
    const [x, y, z] = via[j];
    ctx.corridors.reserve(x, z, 12);
    for (const s of [-1, 1]) {
      const u = x + s * 5.12,
        v = z + s * 3.26;
      add('gem', 'jewel', j % 2 ? turquoise : gold, u, y - 1, v, 1.6, 3.72, 1.6);
      beam([u, y + 1, v], [u, y - 1, v], 0.28, gold, 'metal');
    }
  }
  ctx.routes.push({ points: road, width: 12 });
  n.node('Đầu cầu', road[0]);
  n.node('Bờ Kim Hoàn', road.at(-1));
  n.walk('Đầu cầu', 'Bờ Kim Hoàn', road.slice(1, -1));
  n.commute(jobs, 'guard', ['Bờ Kim Hoàn', 'Đầu cầu'], 0, 5);
  for (const [X, Z, r] of [
    [86, -582, 81],
    [116, -513, 85],
    [60, -1260, 54]
  ])
    ctx.corridors.reserve(X, Z, r);
  const lower = 'Bến sườn núi',
    upper = 'Quảng trường Vân Kim';
  n.node('Lò bạc', [117, mid, -569]);
  n.walk(upper, 'Lò bạc', [
    [116, mid, -532],
    [106, mid, -532],
    [106, mid, -556],
    [117, mid, -556]
  ]);
  n.node('Chợ bạc', [90, mid, -583]);
  n.walk('Lò bạc', 'Chợ bạc', [[110, mid, -583]]);
  n.commute(jobs, 'porter', [lower, 'Lò bạc', 'Chợ bạc']);
  n.commute(jobs, 'resident', [upper, lower], 2);
  n.node('Chân thang', a.points[0]);
  n.node('Đón khách', a.points.at(-1));
  n.walk('Chân thang', 'Đón khách', a.points.slice(1, -1), a.motion);
  n.walk('Đón khách', 'Chợ bạc', [[60, mid, -583]]);
  n.node('Đỉnh thang', b.points[0]);
  n.node('Vọng đài', b.points.at(-1));
  n.walk('Đỉnh thang', 'Vọng đài', b.points.slice(1, -1), b.motion);
  n.walk('Đón khách', 'Đỉnh thang');
  n.commute(jobs, 'guard', ['Đỉnh thang', 'Vọng đài'], 0, 5.5);
  n.commute(jobs, 'porter', ['Chân thang', 'Chợ bạc'], 0, 4.7);
  n.commute(jobs, 'guard', ['Vọng đài', 'Chân thang'], 0, 5.3);
  for (let i = -2; i <= 2; i++)
    jobs.push({ x: 60 + 3.6 * i, y: top, z: -1337, role: 'priest', yaw: Math.PI });
  // A pair of linked crystal gates also connects the floating market to the western fortress.
  const fort = ctx.waypoints.find((w) => w.label === 'Pháo đài trong núi');
  const gates = [
    [134, mid, -582],
    [fort.x - 9, fort.y, fort.z]
  ];
  const first = ctx.waypoints.length;
  gates.forEach(([x, y, z], i) => {
    const dest = i ? 'Vân Kim' : 'pháo đài';
    stop(i ? 'Cổng Tây Sơn' : 'Cổng Vân Kim', x, z + 3, y);
    for (const s of [-1, 1]) {
      add('shard', 'jewel', 0x99dfff, x + 3.26 * s, y, z, 0.84, 8, 0.92, 0.15 * s);
      p.addCylinder(x + 3.26 * s, z, 0.78, y, y + 7);
    }
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.93, 0.19, 8, 6),
      new THREE.MeshBasicMaterial({ color: turquoise })
    );
    ring.position.set(x, y + 3, z);
    ctx.root.add(ring);
    n.effects.push((t) => (ring.rotation.z = t * 0.75));
    n.source('crystal', x, y, z, 18);
    ctx.interactables.push({
      type: 'crystalGate',
      pos: new THREE.Vector3(x, y, z),
      radius: 4.6,
      label: 'Dịch chuyển đến ' + dest,
      target: first + 1 - i
    });
  });
}

function timberSpiral(ctx, y0, y1) {
  const { add, beam, physics: p, routes, transit: n } = ctx;
  const count = 640,
    points = [];
  for (let j = 0; j <= count; j++) {
    const u = j / count,
      a = u * tau;
    const x = Math.sin(a) * 203,
      z = -350 + Math.cos(a) * 203;
    const y = lerp(y0, y1, smoothstep(u, 0, 1));
    const point = [x, y, z];
    if (j) {
      const prev = points[j - 1];
      p.addDeck(prev, point, 10);
      const f = ctx.batch.frame((x + prev[0]) / 2, (y + prev[1]) / 2, (z + prev[2]) / 2, a - Math.PI / count);
      f.add('block', 'stone', j % 5 ? 0x8a5233 : 0xb67843, 0, -0.36, 0, 2.12, 0.72, 10.2);
      for (const s of [-1, 1]) {
        if (j <= 5 || j >= count - 4) continue;
        f.add('block', 'green', 0x436537, 0, 1.24, s * 4.8, 2.19, 0.19, 0.21, Math.atan2(y - prev[1], 2));
        if (j % 3 === 0) f.add('column', 'stone', bark, 0, 0.57, s * 4.8, 0.16, 1.62, 0.16);
      }
      if (j % 12 === 0) {
        f.add('orb', 'light', 0xffd785, 0, 1.69, 4.8, 0.48, 0.58, 0.48);
        f.beam([0, -1, 0], [0, -13, -101], 2.64, bark, 'stone', 'trunk');
        n.source('wood', x, y, z, 18);
      }
    }
    points.push(point);
  }
  routes.push({ points, width: 10 });
  return points;
}

function livingSpan(ctx, route, roots) {
  const { points, width } = route;
  const count = points.length - 1;
  const skin = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(1, 1, 1, 7),
    new THREE.MeshStandardMaterial({ roughness: 0.78 }),
    count * 4
  );
  const leaves = new THREE.InstancedMesh(
    new THREE.OctahedronGeometry(),
    new THREE.MeshStandardMaterial({ color: 0x93cf52 }),
    count * 2
  );
  const planks = new THREE.InstancedMesh(
    new THREE.BoxGeometry(),
    new THREE.MeshStandardMaterial({ roughness: 0.78 }),
    count
  );
  const motions = [];
  for (let j = 0; j < count; j++) {
    const motion = { width, offset: 0 };
    motions.push(motion);
    ctx.physics.addDeck(points[j], points[j + 1], width, motion);
    planks.setColorAt(j, new THREE.Color(j % 5 ? bark : 0xb6854c));
  }
  planks.castShadow = planks.receiveShadow = true;
  route.motion = (u) => motions[Math.min(count - 1, Math.floor(u * count))].offset;
  ctx.root.add(planks);
  const dummy = new THREE.Object3D(),
    up = new THREE.Vector3(0, 1, 0);
  const first = new THREE.Vector3(...points[0]),
    last = new THREE.Vector3(...points.at(-1));
  const right = new THREE.Vector3(last.z - first.z, 0, first.x - last.x).normalize();
  for (let i = 0; i < count * 4; i++) skin.setColorAt(i, new THREE.Color(i % 2 ? 0x457638 : 0x815632));
  const anchors = points.map((p) => new THREE.Vector3(...p));
  const a = new THREE.Vector3(),
    b = new THREE.Vector3(),
    dir = new THREE.Vector3();
  skin.castShadow = true;
  ctx.root.add(skin, leaves);
  const mid = anchors[Math.floor(count / 2)];
  ctx.transit.source('wood', mid.x, mid.y, mid.z, 48);
  function animate(t, dt, player) {
    if (t > 0 && player.distanceToSquared(mid) > 600 ** 2) return;
    // The load-bearing core always remains passable. Living roots open into
    // a two-way span from both banks and stay grown while a traveller is near.
    const nearby = Math.min(player.distanceTo(first), player.distanceTo(last), player.distanceTo(mid));
    const grow = roots
      ? Math.max(1 - smoothstep(nearby, 50, 98), smoothstep(t % 27, 0, 6) * (1 - smoothstep(t % 27, 24, 27)))
      : 1;
    for (let j = 0; j < count; j++)
      for (let k = 0; k < 4; k++) {
        const s = k < 2 ? -1 : 1;
        const anchor = (v, i) => {
          const u = i / count;
          const sway = Math.sin(Math.PI * u) * Math.cos(t * 1.8 + u * 5.9) * 0.34;
          v.copy(anchors[i]).addScaledVector(right, width * 0.48 * s + sway + 0.17 * Math.sin(i * 0.92 + k));
          v.y += k % 2 ? 1.36 + 0.68 * Math.sin(u * Math.PI) + 0.26 * Math.cos(i * 0.87) : -0.68;
        };
        anchor(a, j);
        anchor(b, j + 1);
        const size = roots
          ? smoothstep(
              grow + 0.09,
              (Math.min(j, count - 1 - j) * 2) / count,
              (Math.min(j, count - 1 - j) * 2) / count + 0.09
            )
          : 1;
        if (!k) {
          const motion = motions[j];
          motion.width = lerp(3.5, width, size);
          motion.offset = 0.088 * Math.sin(t * 2.1 + j * 0.24) * Math.sin((Math.PI * j) / count);
          dir.subVectors(anchors[j + 1], anchors[j]);
          const pitch = -Math.atan2(dir.y, Math.hypot(dir.x, dir.z));
          dummy.position.lerpVectors(anchors[j], anchors[j + 1], 0.5);
          dummy.position.y += motion.offset - 0.23 / Math.cos(pitch);
          dummy.scale.set(motion.width, 0.46, dir.length() - 0.029);
          dummy.rotation.set(pitch, Math.atan2(dir.x, dir.z), 0, 'YXZ');
          dummy.updateMatrix();
          planks.setMatrixAt(j, dummy.matrix);
        }
        dir.subVectors(b, a);
        dummy.position.lerpVectors(a, b, 0.5);
        const r = (k % 2 ? 0.13 : roots ? 0.69 : 0.19) * (0.06 + 0.94 * size);
        dummy.scale.set(r, dir.length() * 1.03, r);
        dummy.quaternion.setFromUnitVectors(up, dir.normalize());
        dummy.updateMatrix();
        skin.setMatrixAt(j * 4 + k, dummy.matrix);
        if (k % 2) {
          dummy.position.copy(b);
          dummy.rotation.set(0.5 * Math.cos(t + j), j, s * 0.81);
          dummy.scale.set(0.42, 0.91, 0.21).multiplyScalar(size);
          dummy.updateMatrix();
          leaves.setMatrixAt(2 * j + (s > 0 ? 1 : 0), dummy.matrix);
        }
      }
    planks.instanceMatrix.needsUpdate =
      skin.instanceMatrix.needsUpdate =
      leaves.instanceMatrix.needsUpdate =
        true;
  }
  animate(0, 0, mid);
  ctx.transit.effects.push(animate);
}

function treeCity(ctx) {
  const { transit: n, physics: p, add, beam, link, plaza, street, gate, height, stop, jobs, root } = ctx;
  const y = height(0, -350) + 455 / 4,
    top = y + 88,
    start = y - 88;
  const stem = 'Gốc Thần Mộc',
    deck = 'Chợ Tán Mây',
    palace = 'Đại Thụ Thần Mộc';
  p.addCylinder(0, -350, 153, -5, y);
  p.addCylinder(0, -350, 137, y + 14.21, 462);
  for (let j = -14; j <= 14; j++) {
    const w = Math.sqrt(145 ** 2 - 100 * j * j);
    for (const s of [-1, 1]) p.addBox(s * 8, s * w, y, y + 14.21, -355 + j * 10, -345 + j * 10);
  }
  const approach = link([0, height(0, -91) + 0.14, -91], [0, start, -142], 10, 0, true);
  const lower = timberSpiral(ctx, start, y),
    upper = timberSpiral(ctx, y, top);
  stop('Thang xoắn Đại Thụ', 0, -91, approach[0][1]);
  // Tunnel with continuous floor and ceiling, recessed doors and lantern balconies.
  plaza(0, y, -350, 16, 406, 2);
  p.addFloor(-8, 8, -496, -204, y + 15.15, 1);
  add('block', 'stone', bark, 0, y + 14.7, -350, 17, 1, 292);
  for (const s of [-1, 1]) {
    add('block', 'stone', bark, 8.38 * s, y + 7, -350, 1, 14.1, 292);
    for (let j = -6; j <= 6; j++) {
      const z = -350 + 22 * j;
      add('column', 'stone', 0x9d653c, 7.72 * s, y + 6.9, z, 0.43, 14, 0.43);
      add('block', 'stone', 0x361f27, 7.71 * s, y + 1.92, z + 7, 0.51, 3.84, 2.74);
      add('arch', 'metal', gold, 7.38 * s, y + 3.72, z + 7, 1.46, 1.33, 1.74, 0, 0, Math.PI / 2);
      add('orb', 'light', pearl, 7.48 * s, y + 4, z - 5, 0.66, 1.68, 1.36);
      ctx.lights.push([7 * s, y + 4, z - 5, 0xffd179, 6]);
      const title = 'Nhà trong thân cây ' + (j + 7) + (s > 0 ? ' Đông' : ' Tây');
      ctx.interactables.push({
        type: 'home',
        title,
        variant: 57 + 2 * j + (s > 0 ? 1 : 0),
        label: 'Vào ' + title,
        pos: new THREE.Vector3(s * 6.45, y + 1.24, z + 7),
        radius: 3.3
      });
    }
  }
  for (const z of [-496, -204]) {
    gate(0, y, z, 7.5, 7);
    for (const s of [-1, 1]) {
      add('block', 'stone', bark, 14 * s, y + 7, z, 12, 16, 34);
      for (let i = 0; i < 3; i++)
        add(
          'trunk',
          'stone',
          i % 2 ? bark : 0x9b6747,
          (10 + 3 * i) * s,
          y + 7,
          z + (z > -350 ? 17 : -17),
          2.6,
          17,
          1.66
        );
      add('leaf', 'green', 0x619b47, 11 * s, y + 15, z + (z > -350 ? 18 : -18), 5.7, 9, 2.82, -s * 0.74);
    }
    add('block', 'stone', bark, 0, y + 15, z, 32, 2, 34);
  }
  plaza(0, y, -583, 109, 60);
  street(0, y, -601, 6);
  stop('Phố trong lõi cây', 0, -231, y);
  for (const [k, h] of [y, top].entries()) {
    plaza(0, h, -105, 130, 84);
    plaza(46, h, -50, 22, 13);
    plaza(38, h, -59.7, 6, 7.5);
    for (const s of [-1, 1]) {
      beam([s * 54, h - 8, -78], [s * 32, h - 59, -249], 6.8, bark, 'stone', 'trunk');
      for (let j = 0; j < 6; j++) {
        const x = s * (16 + j * 8);
        beam([x, h - 2, -82], [s * 49, h - 16, -108], 1.73, bark);
        add('leaf', 'green', j % 2 ? 0x6a9937 : 0x438050, x, h - 5, -77, 7, 3.6, 17, 0, 0.16);
      }
      street(35 * s, h, -128, 3);
      for (let j = 0; j < 8; j++) {
        if (s === 1 && j === 4) continue;
        const x = s * (13 + j * 6.1);
        const f = ctx.batch.frame(x, h, -68);
        f.add('plate', 'stone', bark, 0, 0.56, 0, 2, 1.13, 2);
        f.add('column', 'stone', bark, 0, 2.48, 0, 0.43, 4, 0.43);
        f.add('rock', 'green', j % 2 ? 0x4c953c : 0x79b940, 0, 4.36, 0, 2.48, 2.03, 2.55);
        p.addCylinder(x, -68, 1.96, h, h + 3);
        for (let i = 0; i < 10; i++) {
          f.add(
            'orb',
            'light',
            i % 2 ? 0xffac3e : 0xf57559,
            2 * Math.cos(i * 2.4),
            3.74 + 0.71 * Math.sin(i),
            2 * Math.sin(i * 2.4),
            0.27,
            0.32,
            0.29
          );
          f.add(
            'leaf',
            'green',
            i % 2 ? 0x7ea841 : 0x2c8756,
            0.8 * Math.cos(i),
            -i * 1.55,
            5.52,
            0.72,
            1.86,
            0.35,
            0.47 * Math.cos(i)
          );
        }
        f.beam([0, 0, 5.45], [0, -15, 5.45], 0.16, 0x43744a);
      }
    }
    if (!k) {
      works(ctx, -29, h, -87, 'grower', 0xd0ee72);
      works(ctx, 24, h, -111, 'carver', 0x9ee69e);
      // Open tea gallery, with a separate serving aisle overlooking the garden.
      add('dome', 'green', 0x639441, -43, h + 6, -87, 12, 5, 10);
      for (const s of [-1, 1])
        for (const i of [-1, 1]) add('trunk', 'stone', bark, -43 + s * 8, h + 3, -87 + i * 6, 0.41, 6, 0.41);
      ctx.solid(-43, h, -87, 5, 0.86, 1.6, bark);
      for (const s of [-1, 1]) {
        ctx.solid(-43, h, -87 + 1.5 * s, 3, 0.48, 0.73, bark);
        jobs.push({ x: -43, y: h, z: -87 + 1.5 * s, role: 'diner', yaw: s > 0 ? Math.PI : 0 });
        add('plate', 'light', pearl, -43, h + 1, -87 + s * 0.41, 0.26, 0.19, 0.27);
      }
      jobs.push({ x: -47, y: h, z: -87, role: 'server', yaw: Math.PI / 2 });
      for (let j = 0; j < 3; j++) jobs.push({ x: 15, y: h, z: -91, role: 'child', turn: (tau * j) / 3 });
      for (let j = 0; j < 2; j++) {
        const x = 26 + j * 9;
        ctx.solid(x, h, -90, 6, 1.03, 1.5, bark);
        add('leaf', 'green', 0x59a447, x, h + 4, -90, 5, 1.02, 3.8);
        jobs.push({ x, y: h, z: -91.55, role: 'vendor', stall: j ? 5 : 4, yaw: 0 });
        for (let i = -5; i <= 5; i++)
          add(
            'leaf',
            'light',
            j ? 0xffac5e : 0xffb4d1,
            x + i * 0.45,
            h + 1.49,
            -90,
            0.31,
            0.51,
            0.25,
            i * 0.45
          );
      }
    } else {
      gate(0, h, -118, 10, 15);
      for (let j = 0; j < 16; j++) {
        const a = (j * tau) / 16;
        const f = ctx.batch.frame(0, h, -133, a);
        f.add('column', 'stone', bark, 0, 12, 12, 1.21, 24, 1.21);
        f.add('leaf', 'green', j % 2 ? 0x36a276 : 0x74be44, 0, 27, 12, 6, 7, 24, 0, 0.35);
        f.add('leaf', 'light', j % 2 ? pearl : 0xffb9c6, 0, 42, 9, 6, 18, 3, 0, 0.72);
        f.add('orb', 'light', pearl, 0, 21, 27, 1.13, 2, 1.13);
      }
      add('gem', 'glow', 0xafffb8, 0, h + 48, -133, 10, 22, 10);
      for (let j = -2; j <= 2; j++) jobs.push({ role: 'priest', x: 4 * j, y: h, z: -107, yaw: Math.PI });
    }
  }
  const floor = height(48, -53) + 1.4;
  plaza(44, floor, -50, 26, 14);
  link([31, floor, -50], [15, height(15, -50) + 0.14, -50], 7, 0, true);
  elevator(ctx, 'basket', 'Giỏ dây leo', 48, -59, [
    [stem, floor],
    [deck, y],
    [palace, top]
  ]);
  const bridge = link([-65, y, -106], [-209, 43, -106], 8, 5.37);
  for (const r of ctx.routes) if (r.sag) livingSpan(ctx, r, r.points === bridge);
  const water = height(-54, -55) + 1.95;
  cascade(root, ctx.batch, ctx.animatedObjects, -54, water, -62, 9, y - water + 0.26);
  const pond = new THREE.Mesh(new THREE.CircleGeometry(17, 44), ctx.waterShaderMat);
  pond.rotation.x = -Math.PI / 2;
  pond.position.set(-54, water, -53);
  root.add(pond);
  add('block', 'jewel', 0x65cbd5, -54, y + 0.12, -81, 7, 0.19, 37);
  n.source('water', -54, water, -53, 43);
  n.source('water', -54, y, -67, 41);
  n.node('Sân tán', [0, y, -106]);
  n.node('Làng Mây', [-248, 43, -106]);
  n.node('Bờ tây', bridge[0]);
  n.node('Bờ làng', bridge.at(-1));
  n.walk('Sân tán', 'Bờ tây');
  n.walk('Bờ tây', 'Bờ làng', bridge.slice(1, -1), ctx.routes.find((r) => r.points === bridge).motion);
  n.walk('Bờ làng', 'Làng Mây');
  const oldSpan = ctx.routes.find((r) => r.sag && r.points[0][0] === -287);
  n.node('Cầu dây đông', oldSpan.points[0]);
  n.node('Cầu dây tây', oldSpan.points.at(-1));
  n.node('Hiên nhà gỗ', [-381, 68, -137]);
  n.walk('Làng Mây', 'Cầu dây đông');
  n.walk('Cầu dây đông', 'Cầu dây tây', oldSpan.points.slice(1, -1), oldSpan.motion);
  n.walk('Cầu dây tây', 'Hiên nhà gỗ');
  n.commute(jobs, 'porter', ['Hiên nhà gỗ', 'Làng Mây']);
  n.node('Vườn quả', [39, y, -76]);
  n.walk(deck, 'Vườn quả', [
    [48, y, -48],
    [38, y, -48],
    [38, y, -76]
  ]);
  n.walk('Vườn quả', 'Sân tán', [[0, y, -76]]);
  n.node('Sân hoa', [0, top, -97]);
  n.walk(palace, 'Sân hoa', [
    [48, top, -48],
    [38, top, -48],
    [38, top, -97]
  ]);
  n.node('Lõi cây', [0, y, -350]);
  n.node('Nhà phía bắc', [0, y, -590]);
  n.walk('Sân tán', 'Lõi cây');
  n.walk('Lõi cây', 'Nhà phía bắc');
  n.node('Thang rễ', approach[0]);
  n.node('Tầng một', lower.at(-1));
  n.walk('Thang rễ', 'Tầng một', [...approach.slice(1), ...lower.slice(0, -1)]);
  n.walk('Tầng một', 'Sân tán');
  n.walk('Tầng một', 'Sân hoa', [...upper.slice(1), [4, top, -113], [4, top, -97]]);
  n.commute(jobs, 'porter', ['Vườn quả', stem]);
  n.commute(jobs, 'resident', [stem, 'Sân hoa'], 0.4);
  n.commute(jobs, 'resident', ['Làng Mây', 'Lõi cây'], 1);
  n.commute(jobs, 'porter', ['Sân tán', 'Làng Mây'], 0);
  n.commute(jobs, 'resident', ['Thang rễ', 'Tầng một'], 0.4, 4.8);
  n.commute(jobs, 'resident', ['Tầng một', 'Sân hoa'], 0, 4.3);
  n.commute(jobs, 'resident', ['Nhà phía bắc', 'Sân tán'], 0);
  orchard(ctx, 18, y, -68);
  orchard(ctx, -27, top, -68);
}

function orchard(ctx, x, y, z) {
  const { jobs, transit: n, add } = ctx;
  const fruit = new THREE.Mesh(
    new THREE.SphereGeometry(0.31, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xf68532, emissive: 0x602806 })
  );
  ctx.root.add(fruit);
  jobs.push({ x, y, z: z - 2.8, role: 'grower', yaw: 0 });
  add('plate', 'stone', bark, x - 1.3, y + 0.42, z - 2.5, 0.77, 0.85, 0.77);
  for (let j = 0; j < 6; j++)
    add(
      'orb',
      'light',
      0xf39b39,
      x - 1.3 + 0.39 * Math.sin(j),
      y + 0.85,
      z - 2.5 + 0.39 * Math.cos(j),
      0.22,
      0.24,
      0.23
    );
  n.effects.push((t) => {
    const u = t % 6,
      reach = smoothstep(u, 1, 2.2),
      pack = smoothstep(u, 2.2, 3.15);
    fruit.position.set(x - 1.3 * pack, y + 3.44 - 1.87 * reach - 0.71 * pack, z - 1 - reach - 0.5 * pack);
    fruit.scale.setScalar(1 - smoothstep(u, 3.16, 3.55) + smoothstep(u, 4.5, 5.9));
  });
  // A fox comes to its handler for a meal. The ears, tail and paws move
  // independently of the body so the animal can trot, sit and look up.
  const fox = new THREE.Group(),
    legs = [];
  ctx.root.add(fox);
  const geo = new THREE.SphereGeometry(1, 10, 7);
  const coat = new THREE.MeshStandardMaterial({ color: 0x51c49a, roughness: 0.68 });
  const white = new THREE.MeshStandardMaterial({ color: pearl, emissive: 0x38432b });
  const black = new THREE.MeshStandardMaterial({ color: 0x1e2034 });
  function part(parent, mat, x, y, z, w, h, d, shape = geo) {
    const mesh = new THREE.Mesh(shape, mat);
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  }
  part(fox, coat, 0, 0.62, 0, 0.38, 0.41, 0.72);
  const head = part(fox, coat, 0, 1, 0.52, 0.44, 0.42, 0.43);
  part(head, white, 0, -0.38, 0.71, 0.69, 0.48, 0.73);
  part(head, black, 0, -0.26, 1.37, 0.2, 0.17, 0.18);
  for (const s of [-1, 1]) {
    part(head, coat, 0.62 * s, 1, 0, 0.51, 1.4, 0.51, new THREE.ConeGeometry(1, 1, 6)).rotation.z = -s * 0.28;
    part(head, black, 0.55 * s, 0.06, 0.79, 0.13, 0.22, 0.15);
    for (const j of [-1, 1]) legs.push(part(fox, white, 0.21 * s, 0.31, j * 0.36, 0.11, 0.34, 0.126));
  }
  const tail = part(fox, white, 0, 0.94, -0.85, 0.32, 0.37, 0.79);
  tail.rotation.x = 0.68;
  jobs.push({ x: x + 6, y, z: z - 4.54, role: 'keeper', yaw: Math.PI });
  n.effects.push((t, dt, player) => {
    const phase = t % 12,
      travel = smoothstep(phase, 0.3, 4) - smoothstep(phase, 7.7, 11.4);
    const moving = travel > 0.02 && travel < 0.98;
    fox.position.set(x + 6, y + 0.07, z - 13 + 6.8 * travel);
    fox.visible = player.distanceToSquared(fox.position) < 125 ** 2;
    fox.rotation.y = Math.PI * (smoothstep(phase, 7.2, 7.9) - smoothstep(phase, 11.4, 12));
    tail.rotation.y = 0.62 * Math.sin(t * 5.6);
    head.rotation.x = travel > 0.98 ? -0.38 + 0.19 * Math.sin(t * 3) : 0;
    legs.forEach(
      (leg, i) => (leg.rotation.x = moving ? 0.63 * Math.sin(t * 10 + (i === 1 || i === 2 ? Math.PI : 0)) : 0)
    );
  });
}

function current(ctx, z, y, x0, x1) {
  const { add, root, transit: n } = ctx;
  const sign = Math.sign(x1 - x0);
  const streams = new THREE.InstancedMesh(
    new THREE.OctahedronGeometry(),
    new THREE.MeshBasicMaterial({ color: 0x8fffff, transparent: true, opacity: 0.62, depthWrite: false }),
    89
  );
  for (let j = 0; j <= 6; j++) {
    const x = lerp(x0, x1, j / 6);
    add('ring', 'jewel', turquoise, x, y, z, 3.6, 3.6, 1.43, 0, 0, Math.PI / 2);
    for (const s of [-1, 1])
      add('gem', 'glow', pearl, x, y, z + s * 3.35, 0.32, 0.21, 1.14, 0, 0, Math.PI / 2);
  }
  root.add(streams);
  const dummy = new THREE.Object3D();
  n.effects.push((t) => {
    for (let j = 0; j < streams.count; j++) {
      const u = (j * 0.721 + t * 0.13) % 1,
        a = j * 2.4 + t * 0.93;
      dummy.position.set(lerp(x0, x1, u), y + 2.91 * Math.sin(a), z + 2.91 * Math.cos(a));
      dummy.scale.set(1.53, 0.069, 0.069);
      dummy.updateMatrix();
      streams.setMatrixAt(j, dummy.matrix);
    }
    streams.instanceMatrix.needsUpdate = true;
  });
  const previous = n.current;
  const drift = { x: sign * 6, z: 0 };
  n.current = (pos) =>
    (pos.x - x0) * sign >= 0 && (x1 - pos.x) * sign > 0 && Math.hypot(pos.z - z, pos.y - y) < 3.58
      ? drift
      : previous?.(pos);
}

function reefCity(ctx) {
  const { plaza, link, street, gate, add, beam, stop, jobs, transit: n, height } = ctx;
  const bay = 'Bến Nông',
    gateStop = 'Bến Hải Long',
    reef = 'Bến Hải Quỳ',
    deep = 'Trạm Vực Xanh',
    east = 'Bến Huyền Quy';
  const y = -122,
    z = -480;
  const curve = (points) =>
    new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)))
      .getSpacedPoints(48)
      .map((v) => v.toArray());
  plaza(-64, -10, -138, 19, 16, 1.6);
  plaza(-108, -136, -352, 30, 21);
  plaza(10, -220, -610, 49, 42, 4);
  for (const [x, h, v] of [
    [-64, -10, -138],
    [-108, -136, -352],
    [10, -220, -610]
  ]) {
    const low = height(x, v);
    add('column', 'jewel', 0x627fab, x, (h + low) / 2 - 3, v, 6, h - low + 3, 6);
    for (let j = 0; j < 10; j++) {
      const a = (j * tau) / 10;
      const tip = [x + 12 * Math.sin(a), h - 2, v + 9 * Math.cos(a)];
      beam([x, low - 4, v], tip, 1.34, j % 2 ? 0xf4889f : 0x5ad5ed);
      add('orb', 'glow', pearl, ...tip, 0.84, 0.84, 0.84);
    }
  }
  for (const s of [-1, 1]) {
    const x = s * 150;
    plaza(x, y, z, 112, 108, 5);
    for (const side of [-1, 1]) {
      if (s === 1 && side === -1) {
        street(x - 32, y, z - 38, 2);
        street(x + 32, y, z - 38, 2);
      } else street(x, y, z + 38 * side, 6, side < 0 ? 0 : Math.PI);
      for (let j = 0; j < 3; j++) {
        const u = x + (j - 1) * 39,
          v = z + side * 34,
          low = height(u, v);
        add('column', 'stone', 0x6575a7, u, (low + y) / 2 - 4, v, 8, y - low + 4, 8);
        for (let k = 0; k < 9; k++) {
          const a = (k * tau) / 9,
            dx = Math.sin(a),
            dz = Math.cos(a);
          const mid = [u + dx * 13, y - 16, v + dz * 12],
            end = [u + dx * 15, y - 4, v + dz * 18];
          beam([u, low - 3, v], mid, 2.33, k % 2 ? 0xed8aa2 : 0xf9bc8c);
          beam(mid, end, 1.42, 0xe9a6a5);
          add('orb', 'glow', pearl, ...end, 1.13, 1.15, 1.13);
        }
      }
    }
    for (let j = -1; j <= 1; j++) ctx.tower(x + 47 * s, y, z + j * 21, 7, 51 - 19 * Math.abs(j));
    gate(x - 47 * s, y, z, 9, 9, (-s * Math.PI) / 2);
    const branch = link([s * 181.5, -158.72, -302.5], [s * 181.5, y, -426], 10);
    n.node('Chân rạn' + s, branch[0]);
    n.node('Đỉnh rạn' + s, branch.at(-1));
    n.walk('Chân rạn' + s, 'Đỉnh rạn' + s, branch.slice(1, -1));
    n.commute(jobs, 'resident', ['Chân rạn' + s, 'Đỉnh rạn' + s], 1, 4);
    works(ctx, x - 14, y, z - 17, s < 0 ? 'jeweler' : 'grower', s < 0 ? pearl : 0x39edad);
    for (let j = 0; j < 24; j++) {
      const X = x + 18 + Math.sin(2.41 * j) * 7,
        Z = z - 16 + 6 * Math.cos(j);
      add(
        'leaf',
        'green',
        j % 2 ? 0x43a29c : 0x48dcb4,
        X,
        y + 1,
        Z,
        0.56,
        2.72 + (j % 4),
        0.45,
        0.42 * Math.sin(j)
      );
      add('orb', 'glow', 0xbaffde, X, y + 3, Z, 0.19, 0.21, 0.19);
    }
    jobs.push({ role: 'keeper', x: x + 10, y, z: z - 16, yaw: Math.PI / 2 });
    // The glass tunnels carry two counterflowing tidal lanes.
    current(ctx, -295, -155.6, s * 66, s * 169);
    const tunnel = ctx.routes.find((r) => r.points[0][0] === s * 57);
    n.node('Cửa cung' + s, tunnel.points[0]);
    n.node('Cửa phố' + s, tunnel.points.at(-1));
    n.walk('Cửa cung' + s, 'Cửa phố' + s, tunnel.points.slice(1, -1));
    n.walk('Cửa phố' + s, 'Chân rạn' + s, [
      [182 * s, -158.72, -295],
      [182 * s, -158.72, -302]
    ]);
    for (let j = 0; j < 3; j++) n.commute(jobs, 'resident', ['Cửa cung' + s, 'Đỉnh rạn' + s], j * 1.54, 4.3);
  }
  link([-94, y, z], [94, y, z], 13);
  const processional = link([0, -158.8, -352], [0, y, z + 6.5], 13);
  for (let j = 0; j < 19; j++) {
    const x = -90 + j * 10;
    for (const s of [-1, 1]) {
      if (!x && s === 1) continue;
      add(
        'shard',
        'jewel',
        j % 2 ? 0xf2839f : 0xffaa90,
        x,
        y - 7,
        z + s * 6.3,
        0.81,
        11,
        0.93,
        0.33 * Math.sin(j)
      );
      add('orb', 'glow', pearl, x, y + 4, z + s * 6.3, 0.79, 0.79, 0.79);
    }
  }
  // Scalloped pearl canopy enclosing the original court and crown.
  for (let j = 0; j < 36; j++) {
    const a = ((j + 0.5) * tau) / 36;
    const f = ctx.batch.frame(0, -159, -295, a);
    f.beam([0, 18, 48], [0, 56, 36], 0.71, j % 2 ? pearl : 0xec919d);
    f.beam([0, 56, 36], [0, 72, 12], 0.87, 0xdfaf79, 'metal');
    f.add('orb', 'light', pearl, 0, 56, 36, 1.36, 1.5, 1.36);
    f.add('leaf', 'jewel', j % 2 ? 0x65c4d9 : 0x438aaa, 0, 61, 26, 3.7, 2.54, 18, 0, 0.61, a * 0.02);
  }
  gate(0, -159, -350, 11, 11);
  stop('Hải Long Cung', 0, -354, -155.8, Math.PI);
  stop('Cầu vườn san hô', 0, -480, -119);
  const a = [-64, -7, -144],
    b = [-108, -133, -358],
    c = [-150, -119, -465];
  n.service(
    'bubble',
    'Bong bóng Ngọc Triều',
    [
      [bay, [-64, -7, -138]],
      [gateStop, [-108, -133, -352]],
      [reef, [-150, -119, -459]]
    ],
    [
      curve([a, [-91, -24, -205], [-112, -86, -305], b]),
      curve([b, [-123, -123, -397], [-150, -109, -437], c])
    ],
    24
  );
  n.service(
    'turtle',
    'Huyền Quy vượt vực',
    [
      [east, [150, -119, -499]],
      [deep, [10, -217, -610]]
    ],
    [
      curve([
        [150, -116, -511],
        [150, -108, -529],
        [146, -86, -540],
        [76, -132, -571],
        [24, -190, -603],
        [10, -214, -621]
      ])
    ],
    19
  );
  n.node('Ngã ba san hô', [0, y, z]);
  n.node('Cổng ngọc', processional[0]);
  n.walk('Cổng ngọc', 'Ngã ba san hô', processional.slice(1));
  n.walk('Ngã ba san hô', reef, [[-150, y, z]]);
  n.walk('Ngã ba san hô', east, [[150, y, z]]);
  n.commute(jobs, 'porter', [bay, 'Ngã ba san hô'], 0.5, 4);
  n.commute(jobs, 'resident', [gateStop, bay], 1);
  n.commute(jobs, 'keeper', [east, deep], 0.8);
  n.commute(jobs, 'resident', [deep, east], 0.3);
  n.commute(jobs, 'resident', ['Cổng ngọc', east], 0, 4);
  n.commute(jobs, 'resident', [reef, 'Cổng ngọc'], 0.5, 4);
  n.source('water', 0, y, z, 58);
  n.source('crystal', 10, -217, -610, 54);
}
