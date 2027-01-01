import * as T from 'three';
import { createLocalPhysicsCollector } from './physics3D.js';
import {
  arch,
  column,
  white,
  gold,
  lapis,
  aqua,
  sculpt,
  mesh,
  group,
  glow,
  mist,
  runes,
  tau,
  vec
} from './celestialArt.js';
import { ritualParty } from './ritualParty.js';
import { mandala, palette, shield } from './mandala.js';
import { beast, shrines, origins } from './sacredBeasts.js';
import { fronts, SHIELD } from './defense.js';

export const stops = {
  mandala: ['Ngũ Hành Thần Trận', 0, 1.5, -204],
  board: ['Bảng phòng thủ', 9, 0, 20],
  gallery: ['Phòng Bản Đồ 3D', 99, 0, -110],
  hall: ['Điện Thần Thú', -101, 0, -101],
  garden: ['Vườn Thượng Uyển', -102, 0, -165, Math.PI],
  garrison: ['Doanh Trại Hoàng Gia', 99, 0, 131],
  shops: ['Phố kim hoàn', 194, 0, 76],
  ...Object.fromEntries(shrines.map(([id, name, , x, z, y]) => [id, [name, x, y, z + 19]])),
  ...Object.fromEntries(
    fronts.map((l) => {
      const { x, z } = l.world(0, SHIELD + 10);
      return ['front' + l.i, ['Cổng ' + l.name, x, 0, z, l.yaw + Math.PI]];
    })
  )
};
export const cellar = ['Hầm Bí Mật Hoàng Gia', 99, -9, -110];

function portal(root, items) {
  const gate = group(root, 0, 0, -18),
    a = sculpt(gate);
  gate.name = 'Đại Cổng Không Gian';
  for (const s of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      const x = s * (13 + 2.8 * j),
        h = 24 - 4 * j;
      column(a, x, 0, -j * 1.75, h, 1.4);
      a.gem(j % 2 ? aqua : gold, x, h + 3, -j * 1.75, 1.28, 3.2, 1.28);
    }
    a.disc(lapis, s * 10, 1, 4, 2.3, 2);
    const b = beast('light', gold, gate, 1.4, true);
    b.root.position.set(s * 10, 2, 4);
    b.root.rotation.y = -s * 0.5;
  }
  for (const r of [9.5, 10.4, 12])
    a.ring(r === 10.4 ? white : gold, 0, 13, 0, r, r === 10.4 ? 0.64 : 0.24, 0);
  for (let i = 0; i < 12; i++)
    a.gem(
      i % 3 ? gold : aqua,
      Math.cos((i * tau) / 12) * 12,
      13 + Math.sin((i * tau) / 12) * 12,
      0,
      0.68,
      1.52,
      0.74,
      0,
      0,
      (i * tau) / 12 - Math.PI / 2
    );
  a.finish();
  const bands = [runes(gate, 11.27, 13, 0xffe8a2, 44, true), runes(gate, 8.94, 13, aqua, 39, true)];
  const textures = new Map();
  const u = { sceneMap: { value: null }, time: { value: 0 }, strength: { value: 0 } };
  const material = new T.ShaderMaterial({
    uniforms: u,
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false,
    vertexShader: `varying vec2 st;void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 st;uniform sampler2D sceneMap;uniform float time,strength;
      void main(){float d=length(st)*2.;
        float w=sin(d*35.-time*3.+sin(atan(st.y,st.x)*7.+time));
        vec2 p=st*vec2(.56,1.)*(.88+w*.03*d+.05*sin(time));
        vec3 c=texture2D(sceneMap,.5+p).rgb;
        gl_FragColor=vec4(c+vec3(.11,.51,.8)*pow(d,4.)*(1.+.65*w),.08+.22*d+strength*.68);
        #include <colorspace_fragment>
      }`
  });
  mesh(gate, new T.CircleGeometry(9.55, 64), material, 0, 13);
  items.push({
    pos: vec(0, 0, -17),
    radius: 7,
    type: 'greatGate',
    label: 'Đại Cổng Không Gian · Chọn vương quốc'
  });
  return (t, dest) => {
    const id = dest || origins[Math.floor(t / 7) % 5][0];
    if (!textures.has(id)) {
      const map = new T.TextureLoader().load('./assets/portals/' + id + '.jpg');
      map.colorSpace = T.SRGBColorSpace;
      textures.set(id, map);
    }
    u.sceneMap.value = textures.get(id);
    u.time.value = t;
    u.strength.value = dest ? 1 : 0.14;
    bands.forEach((m, i) => (m.rotation.z = t * (i ? 1 : -1) * (dest ? 0.82 : 0.145)));
  };
}

function temple(city, physics, items, zones, [id, name, , x, z, y, color, rite], i) {
  const g = group(city, x, y, z),
    a = sculpt(g);
  g.name = name;
  zones.push({ group: g, x, z, radius: 49 });
  a.disc(white, 0, -1, 0, 30, 2, 30, 48);
  a.ring(gold, 0, 0.14, 0, 27, 0.2);
  a.disc(lapis, 0, 0.34, 0, 12, 0.68);
  a.disc(gold, 0, 0.77, 0, 11, 0.22);
  physics.addCylinder(x, z, 9, y, y + 5);
  if (y) {
    for (let j = -28; j < 29; j += 2) {
      const w = Math.sqrt(30 * 30 - j * j);
      physics.addFloor(x - w, x + w, z + j - 1, z + j + 1, y, 2);
    }
    const base = z + 34;
    items.push({ type: 'lift', to: id, label: 'Lên ' + name, pos: vec(x, 0, base), radius: 6 });
    a.ring(color, 0, -y + 0.23, 34, 4, 0.22);
    for (const s of [-1, 1]) a.gem(color, 4 * s, -y + 3, 34, 1, 3, 1);
  }
  if (!i) {
    for (let k = 0; k < 12; k++) {
      const t = (k * tau) / 12;
      if (k === 0) continue;
      column(a, 23 * Math.sin(t), 0, 23 * Math.cos(t), 21, 1.42);
    }
    a.ring(gold, 0, 22, 0, 23, 1.6);
    a.add(new T.SphereGeometry(24, 32, 14, 0, tau, 0, Math.PI / 2), white, 0, 22, 0);
    a.gem(gold, 0, 49, 0, 3, 7, 3);
    a.ring(gold, 0, 10, -14, 10, 1, 0);
    for (let j = 0; j < 18; j++)
      a.gem(
        gold,
        11 * Math.cos((j * tau) / 18),
        10 + 11 * Math.sin((j * tau) / 18),
        -14,
        0.57,
        2,
        0.7,
        0,
        0,
        (j * tau) / 18 - Math.PI / 2
      );
  } else if (i === 1) {
    a.disc(lapis, 0, -21, 0, 25, 40, 15, 8);
    physics.addCylinder(x, z, 20, 0, y - 2);
    for (let k = 0; k < 8; k++) {
      const t = (k * tau) / 8,
        u = Math.sin(t) * 23,
        v = Math.cos(t) * 23;
      if (k === 0) continue;
      column(a, u, -41, v, 49, 2);
      a.gem(color, u, 15, v, 2, 9, 2);
      a.bar(gold, [u, 15, v], [u * 0.8, 24, v * 0.8], 0.36);
    }
    for (let k = 0; k < 4; k++) a.ring(gold, 0, -k * 10 - 3, 0, 25, 1);
    a.disc(gold, -4, 3, 14, 1.56, 3, 0.7);
    a.ring(lapis, -4, 1.6, 14, 1.57, 0.14);
    for (const s of [-1, 1]) column(a, -4 + s * 2.2, 0, 14, 5, 0.4);
    a.box(gold, -4, 5, 14, 6, 0.31, 0.54);
  } else {
    a.disc(0x716294, 0, -15, 0, 2, 27, 30, 11);
    for (const s of [-1, 1]) {
      a.disc(0x4b5e85, s * 39, -5, 0, 2, 19, 11, 9);
      a.oval(0x68af89, s * 39, 5, 0, 11, 1, 11);
      arch(a, s * 39, 5, 0, 5, 7);
    }
    for (let j = 0; j < 6; j++)
      a.ring(j % 2 ? gold : white, 0, 6 + j * 3, -12, 16 + j, 0.38, Math.PI / 2 + j * 0.084);
  }
  a.box(white, 0, 0.52, 14, 5, 1, 1.8);
  for (let j = -2; j <= 2; j++) a.gem(color, j, 1.45, 14, 0.39, 0.57, 0.39);
  a.finish();
  const b = beast(id, color, g, 3.8);
  b.root.position.y = 0.95;
  const motes = mist(g, 24, 17, color);
  items.push({ type: 'rite', index: i, pos: vec(x, y, z + 15), radius: 6, label: rite + ' · ' + name });
  return (t, d) => {
    if (!g.visible) return;
    b.animate(t, d.vision > 0 ? 1 : 0);
    motes.rotation.y = t * (d.festival ? 0.47 : 0.07);
    motes.material.size = d.festival ? 0.4 : 0.17;
  };
}

function palaceWings(a, p, items, host) {
  // The northern face of the throne room overlooks the array. Repeat its five
  // stones on the relief, above the existing terrace, clear of both galleries.
  a.box(lapis, 0, 11.2, -147.1, 16, 14.9, 0.18);
  for (const r of [4.8, 6.7]) a.ring(gold, 0, 11.2, -147.35, r, 0.19, 0);
  a.gem(white, 0, 11.2, -147.6, 1.45, 2.25, 0.88);
  const points = palette.map((color, i) => {
    const angle = (i * tau) / 5;
    const x = 5.5 * Math.sin(angle),
      y = 11.2 + 5.5 * Math.cos(angle);
    a.gem(color, x, y, -147.56, 0.86, 1.03, 0.62);
    return [x, y, -147.46];
  });
  points.forEach((point, i) => a.bar(gold, point, points[(i + 2) % 5], 0.13));
  for (const s of [-1, 1]) {
    for (const dx of [9.2, 16.1, 23]) column(a, s * dx, 3.6, -147.25, 15.3, 0.94);
    for (const dx of [12.6, 19.6]) {
      a.box(0x742f50, s * dx, 12, -147.1, 4.4, 12.3, 0.19);
      a.gem(gold, s * dx, 11.6, -147.4, 1.82, 4.42, 0.21);
      a.gem(aqua, s * dx, 11.6, -147.63, 0.85, 2.1, 0.16);
    }
    const cx = s * 100;
    for (let i = -2; i <= 2; i++) {
      const x = cx + i * 6.4;
      a.box(gold, x, 6.8, -137.57, 4.8, 8.4, 0.18);
      a.box(lapis, x, 6.8, -137.7, 4.25, 8.1, 0.13);
      a.ring(gold, x, 10.9, -137.78, 2.3, 0.19, 0, 0, 0, Math.PI);
      a.box(gold, x, 7.3, -137.86, 0.22, 9.28, 0.16);
      a.gem(aqua, x, 7.8, -137.96, 1.23, 2.3, 0.15);
    }
    for (const [x, z, w, h, d] of [
      [cx, -137, 34, 14, 1],
      [cx - 17, -119, 1, 14, 36],
      [cx + 17, -119, 1, 14, 36]
    ]) {
      a.box(white, x, h / 2, z, w, h, d);
      p.addBoxCenter(x, h / 2, z, w, h, d);
    }
    a.box(lapis, cx, 14, -119, 38, 1, 40);
    a.disc(gold, cx, 16, -119, 18, 3, 13);
    a.oval(white, cx, 17, -119, 13, 12, 13);
    a.gem(aqua, cx, 30, -119, 1.8, 5, 1.8);
    arch(a, cx, 0, -101, 9, 9);
    a.box(white, s * 75, 10, -119, 23, 1, 8);
    for (const q of [-1, 1]) {
      column(a, cx + q * 14, 0, -102, 14, 1.2);
      column(a, s * 75, 0, -119 + q * 4, 10, 0.9);
      a.box(gold, s * 75, 11, -119 + q * 4, 23, 0.44, 0.33);
    }
    p.addRoomZone({
      minX: cx - 16,
      maxX: cx + 16,
      minZ: -136,
      maxZ: -102,
      minY: -1,
      maxY: 13,
      building: 'Hoàng Cung Quang Minh',
      floor: 'Biệt điện',
      room: s > 0 ? 'Phòng Bản Đồ 3D' : 'Điện Thần Thú'
    });
  }
  for (let i = 0; i < 3; i++) {
    const x = -101 + (i - 1) * 9;
    a.disc(lapis, x, 1, -123, 3.8, 2);
    const icon = beast(shrines[i][0], gold, host, 1.27, true);
    icon.root.position.set(x, 2, -123);
    p.addCylinder(x, -123, 3.6, 0, 4);
  }
  items.push({ type: 'board', pos: vec(-101, 0, -116), radius: 6, label: 'Điện Thần Thú · Sổ nghi lễ' });
  a.disc(lapis, 99, 1, -119, 6, 2);
  p.addCylinder(99, -119, 6, 0, 2);
  a.ring(gold, 99, 2, -119, 5.95, 0.19);
  for (const [i, c] of palette.entries()) {
    const x = 99 + Math.sin((i * tau) / 5) * 4,
      z = -119 + Math.cos((i * tau) / 5) * 4;
    a.gem(c, x, 3, z, 1.63, 2.65, 1.77);
    a.bar(aqua, [99, 2, -119], [x, 3, z], 0.09);
  }
  items.push({ type: 'mapRoom', pos: vec(99, 0, -111), radius: 5, label: 'Mở bản đồ các vương quốc' });
  items.push({
    type: 'lift',
    to: 'cellar',
    pos: vec(111, 0, -130),
    radius: 4,
    label: 'Mở lối xuống Hầm Bí Mật'
  });
  a.disc(gold, 111, 0.13, -130, 2, 0.25);
  a.box(lapis, 99, -9.5, -119, 32, 1, 38);
  a.box(0x374366, 99, -0.53, -119, 32, 1, 36);
  a.box(0x71243e, 99, -8.93, -118, 6, 0.11, 21);
  for (const s of [-1, 1]) {
    a.box(gold, 99 + s * 3, -8.85, -118, 0.14, 0.09, 21);
    for (let n = 0; n < 4; n++) column(a, 99 + s * 7, -9, -131 + n * 8, 8, 0.55);
    p.addBoxCenter(99 + s * 10, -8, -121, 3, 2, 23);
  }
  for (const s of [-1, 1]) {
    a.box(0x374366, 99 + s * 15, -5, -119, 1, 8, 36);
    a.box(0x374366, 99, -5, -119 + s * 17, 31, 8, 1);
    p.addBoxCenter(99 + s * 15, -5, -119, 1, 8, 36);
    p.addBoxCenter(99, -5, -119 + s * 17, 31, 8, 1);
    for (let j = 0; j < 6; j++) {
      a.box(0x804833, 99 + s * 10, -8, -131 + j * 4, 3, 2, 2.6);
      a.box(gold, 99 + s * 10, -7, -131 + j * 4, 3.1, 0.35, 2.7);
      a.gem(aqua, 99 + s * 10, -6, -131 + j * 4, 0.5, 1, 0.5);
    }
  }
  a.disc(gold, 99, -8.9, -107, 2, 0.2);
  a.gem(aqua, 99, -5, -127, 2, 4, 2);
  p.addRoomZone({
    minX: 84,
    maxX: 114,
    minZ: -136,
    maxZ: -102,
    minY: -10,
    maxY: -2,
    building: 'Hoàng Cung Quang Minh',
    floor: 'Tầng ngầm',
    room: cellar[0]
  });
  items.push({
    type: 'lift',
    to: 'gallery',
    pos: vec(99, -9, -107),
    radius: 4,
    label: 'Trở lên Phòng Bản Đồ'
  });
  items.push({ type: 'open_storage', pos: vec(99, -9, -124), radius: 5, label: 'Kho bảo vật bí mật' });
}


export function imperialCity(game) {
  const { capitalRoot: root, streamingZones: zones, interactables: items } = game;
  const physics = createLocalPhysicsCollector();
  game.capitalWalkablePhysics.push({ physics: physics.data, offset: vec() });
  physics.addFloor(84, 114, -136, -102, 0, 0.54);
  physics.addBoxCenter(99, -0.54, -119, 30, 1, 34);
  for (const l of fronts) {
    const { x, z } = l.world(0, 920);
    physics.addBoxCenter(x, 22, z, l.i % 2 ? 12 : 30, 14, l.i % 2 ? 30 : 12);
    const node = l.world(9, SHIELD + 5);
    physics.addCylinder(node.x, node.z, 1.4, 0, 2);
  }
  const matrix = mandala(root, physics, items, zones,game,ritualParty),
    shell = shield(root);
  const temples = shrines.map((s, i) => temple(root, physics, items, zones, s, i));
  const core = group(root),
    a = sculpt(core);
  zones.push({ group: core, x: 0, z: -72, radius: 255 });
  const portalTick = portal(core, items);
  palaceWings(a, physics, items, core);
  // Two arcades bypass the palace terrace, rejoining at the sanctuary stair.
  for (const s of [-1, 1]) {
    a.box(white, s * 74, 0.09, -122, 12, 0.12, 106);
    a.box(white, s * 73, 0.08, -177, 146, 0.12, 11);
    a.box(white, s * 39, 0.07, -64, 78, 0.1, 6);
    a.box(gold, s * 79, 0.17, -122, 0.36, 0.05, 105);
    for (let j = 0; j < 6; j++) column(a, s * 80, 0, -78 - j * 17, 9, 0.8);
    a.box(gold, s * 80, 9, -121, 1, 0.6, 89);
    a.box(white, s * 165, 0.095, -177, 48, 0.16, 10);
    a.box(white, s * 173, 0.08, -186, 10, 0.12, 23);
    const statue = beast('light', gold, core, 1.82, true);
    statue.root.position.set(s * 14, 2, -189);
    a.disc(lapis, s * 14, 1, -189, 4, 2);
  }
  // Royal garden, shops and training court.
  a.oval(0x34aec9, -106, 0.19, -154, 22, 0.26, 13);
  for (let j = 0; j < 18; j++) {
    const t = (tau * j) / 18,
      x = -106 + Math.cos(t) * 22,
      z = -154 + Math.sin(t) * 13;
    a.gem(j % 2 ? aqua : white, x, 1, z, 0.87, 1.7, 0.87);
    a.oval(j % 3 ? 0x337657 : 0xe68fa8, x, 1, z, 2, 1, 2);
  }
  a.disc(0x674534, -126, 7, -152, 2.4, 14, 1.67);
  a.oval(0x447b6b, -126, 16, -152, 11, 7, 11);
  a.oval(0x836ba5, -120, 5, -149, 6, 7, 5);
  a.box(aqua, -115, 5, -149, 2, 10, 6);
  for (const [i, title] of [
    'Quán ăn',
    'Tiệm trang sức',
    'Xưởng vũ khí',
    'Tiệm giáp',
    'Tiệm thảo dược',
    'Cửa hàng vật phẩm'
  ].entries()) {
    const x = 154 + i * 20;
    a.box(white, x, 5, 55, 15, 10, 13);
    physics.addBoxCenter(x, 5, 55, 15, 10, 13);
    a.disc(lapis, x, 12, 55, 12, 5, 2, 4);
    a.box(i % 2 ? 0x8b3144 : 0x246372, x, 4.5, 64, 15, 0.32, 7, 0.14);
    a.box(0x835132, x, 0.76, 64, 12, 1.52, 2);
    for (let n = -2; n <= 2; n++) a.gem(palette[n + 2], x + n * 1.8, 2, 64, 0.48, 0.7, 0.48);
    items.push({ type: 'shop', index: i, label: title, pos: vec(x, 0, 66), radius: 5 });
  }
  for (const s of [-1, 1]) {
    const x = 99 + s * 31;
    a.box(white, x, 6, 124, 17, 12, 51);
    physics.addBoxCenter(x, 6, 124, 17, 12, 51);
    a.box(lapis, x, 13, 124, 19, 2, 53);
    column(a, x, 0, 96, 22, 2.4);
    a.disc(lapis, x, 26, 96, 4, 8, 0.1);
  }
  a.ring(gold, 99, 0.13, 116, 17, 0.25);
  for (let j = 0; j < 5; j++) {
    const x = 85 + j * 7;
    a.disc(0x835132, x, 1.1, 105, 0.22, 2.2);
    a.box(0x835132, x, 1.6, 105, 2, 0.25, 0.32);
    a.oval(gold, x, 2.3, 105, 0.4, 0.45, 0.4);
    a.bar(gold, [x, 0, 144], [x, 2.8, 143], 0.085);
    a.gem(white, x, 3, 143, 0.22, 0.58, 0.22);
  }
  items.push({ type: 'board', pos: vec(99, 0, 116), label: 'Nhận lệnh xuất quân', radius: 12 });
  a.finish();
  // A continuous colonnade interrupted at canal crossings, plazas and gatehouses.
  for (let j = 0; j < 10; j++) {
    const z = 84 + j * 83;
    if (Math.abs(z - 455) < 38) continue;
    const g = group(root, 0, 0, z),
      b = sculpt(g);
    zones.push({ group: g, x: 0, z, radius: 49 });
    for (const s of [-1, 1]) {
      b.box(white, s * 10, 0.08, 0, 5, 0.09, 82);
      b.box(gold, s * 8, 0.15, 0, 0.37, 0.07, 82);
      b.box(0x398467, s * 16, 0.16, 0, 5, 0.32, 46);
      for (let k = -6; k <= 6; k++)
        b.oval(k % 2 ? 0xffa3a8 : 0xffedce, s * 16, 0.69, k * 3.48, 1.7, 0.83, 1.5);
      for (const k of [-1, 1]) column(b, s * 15, 0, k * 27, 12, 1.05);
      if (j % 2 === 0) {
        const icon = beast(j % 4 ? 'thunder' : 'light', gold, g, 1.76, true);
        icon.root.position.set(s * 17, 2, 0);
        icon.root.rotation.y = (-s * Math.PI) / 2;
        b.disc(white, s * 17, 1, 0, 4, 2);
      } else {
        b.disc(gold, s * 17, 0.6, 0, 5, 1);
        b.disc(aqua, s * 17, 1.15, 0, 4.8, 0.13);
        b.disc(white, s * 17, 2.4, 0, 0.8, 4, 0.39);
        b.oval(aqua, s * 17, 4, 0, 2, 0.34, 2);
      }
      const x = s * 33;
      b.box(white, x, 16, 0, 17, 32, 39);
      physics.addBoxCenter(x, 16, z, 17, 32, 39);
      b.box(lapis, x, 33, 0, 19, 2, 41);
      for (let n = -2; n <= 2; n++) {
        column(b, x - s * 9, 0, n * 8, 31, 1);
        for (let k = 0; k < 4; k++) b.box(lapis, x - s * 8.6, 5 + k * 7, n * 8 + 3.6, 0.35, 4, 2.7);
      }
      b.disc(gold, x, 38, 0, 9, 11, 0.5, 8);
    }
    b.finish();
  }
  return {
    shell,matrix,
    update(dt, t, d, dest) {
      shell.update(dt, d);
      matrix.update(t, d,dt);
      if (core.visible) portalTick(t, dest);
      for (const animate of temples) animate(t, d);
    }
  };
}
