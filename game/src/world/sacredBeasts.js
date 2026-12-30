import * as T from 'three';
import { sculpt, group, mesh, glow, white, gold, lapis, aqua, tau, mist } from './celestialArt.js';
import { surfaceGuardian } from './depths/guardians.js';
import { butterfly } from './butterfly.js';

export const shrines = [
  ['light', 'Thánh Điện Quang Minh', 'Kỳ Lân Ánh Sáng', -173, -215, 0, 0xffd16a, 'Dâng một đóa hồng', 'rose'],
  ['thunder', 'Lôi Thần Tháp', 'Đại Bàng Sấm Sét', 173, -215, 41, 0x9a85ff, 'Gióng chuông dẫn lôi'],
  ['wind', 'Phong Thần Điện', 'Bướm Thần Gió', 0, -396, 58, 0x5bffdb, 'Thả một nhành oải hương', 'lavender']
];
export const origins = [
  [
    'kim',
    'Kim Nguyên',
    'Tê Giác Thiên Kim',
    -1780,
    -900,
    0xffd14c,
    'Khi núi nứt, Thiên Kim gác sừng đỡ lấy trời. Một mảnh giáp hóa Kim Thạch, giữ cho màng sáng bền như thép.'
  ],
  [
    'moc',
    'Cổ Thụ',
    'Linh Hươu Vạn Diệp',
    -1550,
    -1500,
    0x66fb88,
    'Vạn Diệp cho một chồi sừng cắm rễ trong đá. Từ đó Mộc Thạch vá mọi vết rách như thân cây liền sẹo.'
  ],
  [
    'thuy',
    'Hải Thần',
    'Hải Long Ngọc Triều',
    -55,
    -718,
    0x5eeaff,
    'Hải Long để lại giọt triều đầu tiên. Thủy Thạch dẫn sức của bốn bạn mình tới cả những nơi xa nhất.'
  ],
  [
    'hoa',
    'Hỏa Tâm',
    'Hỏa Điểu Xích Dương',
    1620,
    -820,
    0xff7532,
    'Xích Dương ủ một tàn lửa trong lông đuôi. Hỏa Thạch bừng cháy mỗi khi có kẻ chạm vào kết giới.'
  ],
  [
    'tho',
    'Địa Tâm',
    'Huyền Quy Sơn Hà',
    -704,
    -1595,
    0xffba53,
    'Sơn Hà nhường một phiến mai mang ký ức lòng đất. Thổ Thạch neo kết giới vào bốn chân thành.'
  ]
];
export const shadowNames = [
  'Mãng Xà Mộng Yểm',
  'Dực Quỷ Huyết Nguyệt',
  'Độc Hạt Vương',
  'Miêu Chúa Cửu Vĩ',
  'Song Lang Nuốt Nhật',
  'Bạch Tuộc Thiết Hàm'
];

function feathers(a, s, c, edge, fire) {
  a.bar(c, [0, 0, 0], [s * 1.68, 0.86, -0.18], 0.34, 0.21);
  a.bar(edge, [s * 1.68, 0.86, -0.18], [s * 3.2, 1.25, -0.31], 0.23, 0.02);
  for (let j = 0; j < 12; j++) {
    const k = j / 11,
      x = 0.24 + k * 2.7;
    a.oval(
      j % 3 === 0 ? edge : c,
      s * x,
      k * 0.94,
      -0.62,
      0.27,
      0.15,
      0.9 + 0.75 * k,
      -0.25,
      -s * (0.15 + k * 0.72)
    );
    a.gem(
      fire ? 0xffce38 : edge,
      s * x,
      k * 0.94 + 0.14,
      -0.45,
      0.14,
      0.085,
      0.88,
      -0.25,
      -s * (0.15 + k * 0.72)
    );
  }
}
function antenna(a, s, c) {
  a.curve(
    c,
    [
      [s * 0.12, 0.4, 0.48],
      [s * 0.3, 1.1, 0.76],
      [s * 0.89, 1.38, 0.89],
      [s * 0.94, 1.23, 0.94]
    ],
    0.036
  );
  a.gem(c, s * 0.94, 1.23, 0.94, 0.09);
}
function head(a, c, edge, x, y, z, style) {
  const beak = style === 'bird',
    wolf = style === 'wolf',
    long = style === 'horn';
  a.oval(c, x, y, z, 0.49, 0.5, 0.59);
  if (beak) {
    a.bar(gold, [x, y, z + 0.36], [x, y - 0.08, z + 0.97], 0.28, 0.12);
    a.bar(gold, [x, y - 0.08, z + 0.97], [x, y - 0.35, z + 0.86], 0.12, 0.008);
  } else {
    a.oval(c, x, y - 0.15, z + 0.43, 0.37, 0.29, long ? 0.58 : 0.38);
    a.oval(0x302e45, x, y - 0.14, z + (long ? 0.97 : 0.78), 0.21, 0.13, 0.11);
  }
  for (const s of [-1, 1]) {
    if (!beak) {
      a.gem(c, x + s * 0.37, y + 0.39, z - 0.09, 0.19, wolf ? 0.5 : 0.36, 0.22, 0, 0, -s * 0.37);
      a.gem(edge, x + s * 0.37, y + 0.4, z + 0.025, 0.1, 0.23, 0.13, 0, 0, -s * 0.37);
    }
    a.oval(0x20192a, x + s * 0.317, y + 0.055, z + 0.425, 0.127, 0.055, 0.06, 0, s * 0.52, s * 0.2);
    a.bar(edge, [x + s * 0.15, y + 0.095, z + 0.55], [x + s * 0.53, y + 0.24, z + 0.23], 0.051, 0.008);
    for (let j = 0; j < 3; j++)
      a.gem(j === 0 ? edge : c, x + s * 0.43, y - 0.1 * j, z - 0.23, 0.16, 0.17, 0.53, 0.16 * j, -s * 0.44);
  }
  a.gem(edge, x, y + 0.32, z + 0.47, 0.095, 0.18, 0.075);
}

function windSpirit(host,scale){
  const root=group(host),body=group(root),a=sculpt(body,.04);
  root.name='wind';
  root.scale.setScalar(scale);
  const wings=butterfly(body,'moc',1.72);
  wings.group.position.set(0,0,0);
  wings.group.rotation.x=Math.PI/2;
  a.oval(0x18333b,0,0,0,.22,.22,.54);
  a.oval(0x153038,0,.04,.56,.21,.21,.23);
  for(let j=0;j<9;j++){
    const r=.163-j*.009;
    a.oval(j%2?0x163136:0x407e74,0,-.016*j,-.4-.129*j,r,r,.176);
  }
  for(const s of [-1,1]){
    a.oval(0x091725,.154*s,.089,.655,.114,.137,.112);
    a.oval(0xeafcfa,.195*s,.14,.746,.031,.031,.031);
    antenna(a,s,0x223431);
    for(let j=-1;j<=1;j++)a.curve(0x25352e,[[s*.11,0,j*.26],[s*.34,-.18,j*.48],
      [s*.43,-.54,j*.41],[s*.53,-.61,j*.5]],.021);
  }
  a.finish();
  function animate(t,awake=0){
    body.position.y=2.38+.22*Math.sin(t*2.7);
    body.rotation.x=-.58+.11*Math.sin(t*2.1);
    for(const {pivot,lower,sign} of wings.pairs){
      pivot.rotation.y=sign*(.51+(.41+.32*awake)*Math.sin(t*5.1));
      lower.rotation.y=.18*Math.sin(t*5.1-.62);
    }
  }
  animate(0);
  return {root,animate};
}

export function beast(id, accent, host, scale = 1, statue = false) {
  if(!statue && typeof id==='string')
    return id==='wind'?windSpirit(host,scale):surfaceGuardian(id,accent,host,scale);
  const root = group(host),
    body = group(root),
    a = sculpt(body, 0.31);
  root.name = id;
  root.scale.setScalar(scale);
  const dark = typeof id === 'number',
    c = statue
      ? white
      : dark
        ? 0x35273f
        : {
            light: 0xfff8d4,
            thunder: 0x343168,
            wind: 0x217881,
            kim: 0x957343,
            moc: 0x327a59,
            thuy: 0x287da7,
            hoa: 0xe63d2a,
            tho: 0x926043
          }[id];
  const edge = statue ? gold : accent,
    wings = [],
    fins = [];
  let h = 1.2,
    heartZ = 0.2;
  if (id === 'wind') {
    h = 1.05;
    a.oval(lapis, 0, h, 0, 0.28, 0.32, 1.28, -0.42);
    a.oval(white, 0, 1.51, 0.86, 0.31, 0.31, 0.29);
    for (const s of [-1, 1]) {
      antenna(a, s, gold);
      const wing = group(body, 0, h, 0),
        b = sculpt(wing);
      for (const [x, z, w, l, rot] of [
        [1.65, 0.64, 1.17, 2.1, 0.82],
        [1.34, -1.04, 1.04, 1.43, -0.81]
      ]) {
        for (const [k, tint, y] of [
          [1, lapis, 0],
          [0.94, edge, 0.04],
          [0.76, c, 0.1],
          [0.63, 0x81f5fd, 0.13]
        ])
          b.oval(tint, s * x, y, z, k * w, 0.12, k * l, 0, s * rot);
        b.oval(gold, s * x, 0.26, z, 0.42, 0.06, 0.49);
        b.oval(lapis, s * x, 0.3, z, 0.32, 0.05, 0.34);
        for (let j = 0; j < 7; j++) {
          const angle = j * 0.82;
          b.gem(white, s * (x + 0.64 * Math.sin(angle)), 0.22, z + 0.78 * Math.cos(angle), 0.085);
        }
      }
      b.curve(
        gold,
        [
          [s * 0.2, 0, 0],
          [s * 2, 0, -1.3],
          [s * 2.5, 0, -2.9],
          [s * 1.9, 0.1, -3.6]
        ],
        0.048
      );
      b.finish();
      wings.push({ wing, s });
    }
  } else if (id === 'thunder' || id === 'hoa' || id === 1) {
    const fire = id === 'hoa';
    a.oval(c, 0, 1, 0, 0.8, 0.82, 1.35);
    head(a, dark ? c : white, edge, 0, 1.56, 0.94, dark ? 'wolf' : 'bird');
    for (let i = -3; i <= 3; i++) {
      a.gem(i % 2 ? edge : c, i * 0.24, 0.89, -1.39, 0.29, 0.15, fire ? 2.98 : 1.16, 0.09, i * 0.24);
      if (fire) a.oval(gold, i * 0.73, 1.22, -3.33 + Math.abs(i) * 0.23, 0.2, 0.13, 0.47, 0, i * 0.22);
    }
    for (const s of [-1, 1]) {
      const wing = group(body, s * 0.48, 1.28, 0.2),
        b = sculpt(wing);
      if (id === 1) {
        for (let i = 0; i < 5; i++) {
          b.bar(edge, [0, 0, 0], [s * (1 + i * 0.45), 2.42 - i * 0.35, -0.52], 0.112, 0.025);
          b.gem(0x842549, s * (1 + i * 0.41), 0.68 - 0.18 * i, -0.35, 0.49, 1.5, 0.15, 0, 0, -s * 0.58);
        }
      } else feathers(b, s, c, fire ? 0xffba35 : edge, fire);
      b.finish();
      wings.push({ wing, s });
      for (let j = 0; j < 3; j++)
        a.bar(gold, [s * 0.46, 0.51, 0.3], [s * (0.25 + 0.21 * j), 0.08, 1], 0.13, 0.022);
    }
  } else if (id === 'thuy' || id === 0) {
    const water = id === 'thuy';
    h = water ? 1.36 : 2.05;
    const pts = [];
    for (let i = 0; i <= 34; i++) {
      const t = i / 34,
        ang = t * 8.7;
      const x = (1 - t) * 2.35 * Math.cos(ang),
        z = (1 - t) * 1.9 * Math.sin(ang);
      const y = 0.44 + t ** 5 * h;
      pts.push([x, y, z]);
      a.gem(i % 2 ? c : edge, x, y + 0.43, z, 0.2, 0.24 + t * 0.21, 0.2);
    }
    a.curve(c, pts, 0.47, 60);
    head(a, c, edge, 0, h + 0.51, 0.28, 'horn');
    for (const s of [-1, 1]) {
      if (!water) a.oval(accent, s * 0.54, 2, -0.42, 0.78, 1.27, 0.21, 0, 0, -s * 0.38);
      else
        a.curve(
          gold,
          [
            [s * 0.18, h + 0.33, 1],
            [s * 1.5, h + 0.61, 2],
            [s * 2.15, 0.63, 1.07]
          ],
          0.042
        );
      a.bar(gold, [s * 0.33, h + 0.75, 0.12], [s * 0.68, h + 1.41, -0.87], 0.13, 0.014);
    }
    heartZ = 0.81;
  } else if (id === 2 || id === 5) {
    const squid = id === 5;
    a.oval(c, 0, 1, 0, 1.1, squid ? 1.32 : 0.64, 1.31);
    head(a, c, edge, 0, 1, 1, 'wolf');
    if (!squid) {
      a.curve(
        c,
        [
          [0, 0.84, -0.5],
          [0, 1.1, -2],
          [0, 2.7, -2],
          [0, 3.2, -0.3]
        ],
        0.24
      );
      a.gem(edge, 0, 3, 0.1, 0.25, 0.57, 0.27, -0.38);
    }
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const limb = group(body, s * 0.48, 0.65, 0.9 - i * 0.68),
          b = sculpt(limb);
        if (squid) {
          b.curve(
            i % 2 ? edge : c,
            [
              [0, 0, 0],
              [s * 1.1, 0.32, 0.1],
              [s * 2.42, -0.39, 1.32 - i * 0.85],
              [s * 2.98, 0.55, 1.63 - i * 0.88]
            ],
            0.189
          );
        } else {
          b.bar(c, [0, 0, 0], [s * 1.15, 0.51, 0], 0.19, 0.15);
          b.bar(edge, [s * 1.15, 0.51, 0], [s * 1.67, -0.65, 0.36], 0.18, 0.014);
        }
        b.finish();
        fins.push({ limb, i, s });
      }
      if (!squid) {
        a.bar(c, [s * 0.5, 0.94, 0.52], [s * 1.62, 1.3, 1.72], 0.32);
        for (const k of [-1, 1]) a.gem(edge, s * 1.65 + k * 0.26, 1.35, 2.1, 0.33, 0.32, 0.89, 0, k * -0.23);
      }
    }
  } else {
    const turtle = id === 'tho',
      stag = id === 'moc',
      rhino = id === 'kim',
      cat = id === 3,
      wolf = id === 4;
    a.oval(c, 0, 0.88, 0, 0.87, 0.75, 1.6);
    for (const s of [-1, 1])
      for (const k of [-1, 1]) {
        a.oval(c, s * 0.65, 0.48, k * 0.89, 0.38, 0.46, 0.67);
        a.oval(turtle ? c : gold, s * 0.66, 0.22, k * 0.89 + 0.44, 0.27, 0.19, 0.48);
        if (turtle) a.oval(c, s * 1.27, 0.25, k * 0.91, 0.93, 0.24, 0.48, 0, s * k * 0.51);
      }
    a.bar(c, [0, 1, 0.65], [0, turtle ? 1 : 1.72, 1.24], 0.65, 0.45);
    for (const x of wolf ? [-0.59, 0.59] : [0])
      head(a, c, edge, x, turtle ? 1 : 1.75, 1.49, wolf ? 'wolf' : cat ? 'cat' : 'horn');
    if (stag || id === 'light') {
      for (const s of [-1, 1]) {
        a.curve(
          gold,
          [
            [s * 0.26, 2.06, 1.4],
            [s * 0.68, 2.77, 1.1],
            [s * 0.91, 3.15, 0.52],
            [s * 1.45, 3.65, 0.34]
          ],
          0.086
        );
        for (let j = 0; j < 4; j++) {
          a.bar(
            gold,
            [s * (0.65 + j * 0.15), 2.69 + j * 0.22, 1.18 - j * 0.22],
            [s * (0.86 + j * 0.19), 3.25 + j * 0.22, 1.7 - j * 0.22],
            0.074,
            0.01
          );
          a.gem(edge, s * (0.86 + j * 0.19), 3.25 + j * 0.22, 1.7 - j * 0.22, 0.15, 0.23, 0.12);
        }
        for (let i = 0; i < 6; i++)
          a.oval(edge, s * 0.79, 1.08, 1 - i * 0.38, 0.17, 0.3, 0.23, 0, 0, -s * 0.55);
      }
      if (!stag) a.bar(gold, [0, 2, 1.95], [0, 3.24, 2.8], 0.17, 0.01);
    } else if (rhino || turtle) {
      if (rhino) a.bar(gold, [0, 1.72, 2.2], [0, 3.06, 2.99], 0.26, 0.005);
      else a.oval(0x354950, 0, 1, 0, 1.55, 1.02, 1.7);
      for (let j = -1; j <= 1; j++)
        for (let k = -2; k <= 2; k++) {
          const y = (rhino ? 1.47 : 1.93) - j * j * 0.22 - k * k * 0.087;
          a.disc(j === 0 ? gold : c, j * 0.57, y, k * 0.57, 0.54, 0.31, 0.37, 6);
          a.gem(edge, j * 0.57, y + 0.25, k * 0.57, 0.22, rhino ? 0.41 : 0.25, 0.23);
        }
    } else {
      for (let j = 0; j < (cat ? 9 : 2); j++) {
        const x = cat ? (j - 4) * 0.57 : j ? 1 : -1;
        a.curve(
          j % 2 ? c : edge,
          [
            [0, 0.9, -1],
            [x * 0.89, 0.64, -1.9],
            [x * 1.3, 1.95, -2.1],
            [x, 3.59 - Math.abs(x) * 0.6, -1.8]
          ],
          0.16
        );
      }
    }
  }
  a.finish();
  const seal = mesh(
    body,
    new T.OctahedronGeometry(0.25),
    new T.MeshBasicMaterial({ color: edge }),
    0,
    h + 0.55,
    heartZ
  );
  seal.scale.y = 1.5;
  if (!statue) {
    const crest = sculpt(body);
    for (const sign of [-1, 1])
      for (let i = 0; i < 3; i++) {
        const offset = sign * (0.3 + i * 0.08);
        crest.curve(
          edge,
          [
            [offset, h - 0.36, 0.98],
            [sign * (0.71 + 0.06 * i), h - 0.03, 0.62],
            [sign * (0.79 + 0.05 * i), h + 0.11, -0.1]
          ],
          0.024
        );
      }
    crest.finish();
  }
  const aura = mesh(root, new T.TorusGeometry(2.43, 0.029, 5, 60), glow(edge), 0, 0.16);
  aura.rotation.x = Math.PI / 2;
  function animate(t, awake = 0) {
    const phase = t * (dark ? 1.95 : 1.08) + scale;
    const breath = Math.sin(phase);
    body.scale.y = 0.96 + 0.047 * breath + awake * 0.12;
    body.rotation.x =
      0.035 * breath - awake * 0.1 + (statue || dark ? 0 : (1 - awake) * (id === 'thunder' ? 0.36 : 0.14));
    if (!statue) seal.material.color.setHex(edge).multiplyScalar(1.15 + 0.45 * breath + awake);
    seal.scale.y = 1.54 + 0.32 * breath;
    aura.material.opacity = 0.5 + 0.26 * breath;
    aura.scale.setScalar(1 + 0.09 * breath + awake * 0.4);
    for (const { wing, s } of wings)
      wing.rotation.z =
        s * (id === 'wind' ? 0.88 : id === 'thunder' ? -0.44 : 0.23) +
        s * (0.1 * breath + awake * 0.59 * Math.sin(t * 5));
    for (const { limb, i, s } of fins) limb.rotation.y = s * Math.sin(phase + i) * (0.09 + awake * 0.2);
  }
  animate(0);
  return { root, animate };
}

export function castleSentries(k, wards) {
  const actors = wards.map((d) => {
    const sentinel = beast(d.i, d.light, k.root, 4.4);
    const p = d.point(17, -69);
    sentinel.root.position.copy(p);
    k.colliders.push({ x: p.x, z: p.z, r: 4.4, top: p.y + 10 });
    const post = d.point(11, -57);
    k.stop(post, shadowNames[d.i], d);
    k.interactables.push({
      type: 'lore_spot',
      label: 'Quan sát ' + shadowNames[d.i],
      pos: post,
      radius: 6,
      speaker: shadowNames[d.i],
      role: 'Thủ hộ ' + d.palace,
      lines: ['Dấu ấn của ' + d.name + ' lóe sáng. Thánh Thú xoay mình chắn lối vào ' + d.palace + '.']
    });
    return { d, p, sentinel };
  });
  k.sentries = (pos, t, alarm) => {
    for (const { d, p, sentinel } of actors) {
      const dist = p.distanceTo(pos);
      sentinel.root.visible = dist < 230;
      if (dist > 150) continue;
      const alert = dist < 33 || alarm;
      sentinel.root.rotation.y =
        dist < 33 ? Math.atan2(pos.x - p.x, pos.z - p.z) : d.yaw + 0.42 * Math.sin(0.73 * t);
      sentinel.animate(t, alert ? 1 : 0);
    }
  };
}

export function sanctuary(id, root, zones, height, physics, items, waypoint) {
  const i = origins.findIndex((row) => row[0] === id);
  const [, name, title, x, z, accent] = origins[i];
  const y =
    id === 'tho'
      ? -274
      : id === 'hoa'
        ? height(x, z) + 22
        : id === 'thuy'
          ? height(x, z) + 3
          : Math.max(...[-25, 0, 25].flatMap((dx) => [-25, 0, 25].map((dz) => height(x + dx, z + dz)))) + 0.5;
  const land = group(root, x, y, z),
    a = sculpt(land),
    spirit = beast(id, accent, land, 5.2);
  land.name = 'Thánh Địa ' + name;
  zones.push({ group: land, x, z, radius: 80, maxDistance: 340 });
  if (id === 'kim') {
    a.box(0x584650, 0, -20, 0, 64, 40, 65);
    for (const s of [-1, 1])
      for (let j = 0; j < 6; j++) {
        const d = -26 + 10 * j;
        a.disc(0x544259, s * 21, 12, d, 2.1, 24, 1.7, 8);
        a.disc(gold, s * 21, 23, d, 2.74, 3, 3, 8);
        a.bar(gold, [s * 21, 23, d], [0, 32, d], 1.4);
        a.gem(gold, s * 33, 6, d, 7, 20 + 7 * Math.cos(j), 7, 0, 0, -s * 0.16);
        a.gem(accent, s * 16, 1, d, 1, 5, 1, 0, 0, s * 0.42);
      }
    a.box(0x4c4151, 0, 14, -24, 46, 28, 2);
    a.ring(gold, 0, 13, -22, 11, 1.6, 0);
  } else if (id === 'moc') {
    a.disc(0x397352, 0, -15, 0, 58, 30, 43);
    a.disc(0x62452e, 0, 47, -27, 19, 108, 11, 15);
    for (let j = 0; j < 15; j++) {
      const angle = (tau * j) / 15,
        dx = Math.cos(angle),
        dz = Math.sin(angle);
      a.curve(
        0x705030,
        [
          [0, 51, -27],
          [dx * 21, 78, dz * 20 - 27],
          [dx * 51, 95, dz * 51 - 27]
        ],
        4.2
      );
      a.oval(j % 2 ? 0x549946 : 0x258265, dx * 46, 96 + (j % 4) * 5, dz * 42 - 27, 32, 18, 31);
      if (dz > 0.6) continue;
      a.curve(
        0x634731,
        [
          [0, 31, -25],
          [dx * 22, 8, dz * 22 - 5],
          [dx * 39, 3, dz * 38],
          [dx * 91, -19, dz * 83]
        ],
        5
      );
      a.gem(accent, dx * 22, 11, dz * 22 - 5, 1, 6, 1);
    }
  } else if (id === 'thuy') {
    a.disc(0x248193, 0, -6, 0, 25, 12, 21);
    for (let j = 0; j < 14; j++) {
      const t = (j * tau) / 14,
        u = Math.cos(t) * 35,
        v = Math.sin(t) * 35;
      for (const s of [-1, 1])
        a.curve(
          j % 2 ? 0xff889c : 0xe8606c,
          [
            [u, -19, v],
            [u, 7, v],
            [u + s * 4, 10, v],
            [u + s * 5, 16 + (j % 4), v + 2]
          ],
          1.46
        );
      if (v < 8) {
        a.disc(0x429498, u, 19, v, 5, 38, 4);
        a.oval(aqua, u, 39, v, 5, 4, 5);
        a.ring(gold, u, 38, v, 5, 0.46);
      }
    }
    a.ring(white, 0, 29, 0, 32, 0.85);
  } else if (id === 'hoa') {
    a.disc(0x251f30, 0, -5, 0, 19, 10, 16, 9);
    a.box(0x251f30, 0, -1.3, 36, 10, 2.6, 49);
    physics.addFloor(x - 5, x + 5, z + 11, z + 60, y);
    for (let j = 0; j < 10; j++) {
      const t = (j * tau) / 10,
        u = Math.cos(t) * 26,
        v = Math.sin(t) * 26;
      a.disc(0x301a25, u, 5, v, 3, 23, 1.89, 7);
      a.gem(accent, u, 21, v, 1.6, 8, 1.6);
      a.gem(0xffcd3e, u, 18, v, 1.7, 4, 1.7);
    }
  } else {
    a.disc(0x34acb1, 0, 0.12, 0, 48, 0.2, 48, 56);
    a.disc(0x906649, 0, 0.2, 0, 19, 0.35);
    a.box(0xb18b68, 0, 0.17, 32, 8, 0.37, 33);
    for (const s of [-1, 1])
      for (let j = 0; j < 8; j++) {
        const d = j * 13 - 48;
        a.disc(0x815447, s * 33, 78, d, 6, 166, 4, 7);
        for (let n = 0; n < 4; n++) {
          a.disc(0xbc8753, s * 33, 6 + n * 17, d, 8, 2, 9, 8);
          a.gem(n % 2 ? aqua : accent, s * 28, 9 + n * 17, d, 1, 4, 1);
        }
      }
  }
  if (id !== 'thuy' && id !== 'tho') {
    const r = id === 'hoa' ? 13 : 28;
    physics.addFloor(x - r, x + r, z - r, z + r, y);
  }
  physics.addCylinder(x, z, 5, y - 1, y + 9);
  for (let j = 0; j < 28; j++) {
    const t = (tau * j) / 28;
    a.gem(accent, Math.cos(t) * 14, 0.44, Math.sin(t) * 14, 0.38, 0.95, 0.38);
  }
  a.finish();
  const motes = mist(land, 18, 17, accent, 160);
  const approach = 18;
  waypoint(land.name, x, z + approach, y);
  items.push({
    type: 'bond',
    index: i,
    pos: new T.Vector3(x, y, z + 13),
    radius: 8,
    label: 'Lắng nghe ' + title
  });
  return (t,player,watchingAltar=false) => {
    if (!land.visible) return;
    // The sanctuary is visible behind the smaller terrace. Its resident
    // should not double the guardian in a summoning shot.
    spirit.root.visible=!watchingAltar;
    if(spirit.root.visible)spirit.animate(t,0,player);
    motes.position.y = 1.5 + Math.sin(1.08 * t + 5.2);
    motes.rotation.y = t * 0.11;
    motes.material.size = 0.18 + 0.09 * Math.sin(1.08 * t + 5.2);
  };
}
