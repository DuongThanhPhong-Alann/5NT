import * as THREE from 'three';
import { butterfly } from './butterfly.js';
import { compactDevice } from '../graphics/sceneTools.js';

// Coordinates in the pattern are centimetres from the shoulder blade, +y up.
// Each wing has its own leading edge, articulated hindwing and emission point.
const cuts = {
  kim: {
    ink: ['#3c2732', '#a3632b', '#ffe28b', '#fffce6', '#ffc442'],
    tip: [209, 129],
    tempo: 0.88,
    upper: [
      'M0 0 L63 73 132 115 117 85 178 112 210 130 180 79 108 45 172 60 146 28 88 10 Z',
      'M4 1 L91 42 135 44 112 22 64 4 Z',
      'M48 54 L64 88 108 126 91 90 Z'
    ],
    lower: [
      'M0 0 L106 17 177 -7 136 -29 100 -26 134 -53 113 -56 159 -107 99 -82 47 -23 Z',
      'M57 -35 L91 -71 104 -104 80 -81 Z'
    ]
  },
  moc: {
    ink: ['#102c39', '#008178', '#86ee64', '#f2ffd5', '#43e497'],
    tip: [136, 155],
    tempo: 0.99,
    upper: [
      'M0 0 C28 114 90 92 137 156 Q144 110 117 81 L146 98 Q130 52 80 32 Q38 20 0 0Z',
      'M0 0 C104 22 119 86 215 88 Q182 68 175 48 L191 55 Q166 20 130 20 L143 27 Q58 -3 0 0Z',
      'M0 0 Q22 61 64 71 Q29 14 0 0Z'
    ],
    lower: [
      'M0 0 Q85 26 160 3 L144 -1 Q172 -5 180 -25 C151 -16 137 -44 94 -29 Q55 -15 0 0Z',
      'M24 -5 C129 -15 85 -115 164 -93 C108 -152 58 -46 24 -5Z',
      'M33 -10 Q68 -24 78 -69 Q45 -47 33 -10Z'
    ]
  },
  thuy: {
    ink: ['#12244c', '#114cbe', '#47dbff', '#f3ffff', '#51dfff'],
    tip: [206, 83],
    tempo: 0.82,
    upper: [
      'M0 0 C70 149 154 168 163 118 C165 93 134 94 137 112 Q149 100 150 115 C148 145 109 104 116 79 Q169 85 208 85 Q172 71 178 48 Q135 44 142 24 Q101 35 94 7 Q38 16 0 0Z',
      'M0 0 C65 0 128 57 202 41 Q173 35 174 18 Q154 20 151 6 Q113 10 96 -4Z'
    ],
    lower: [
      'M0 0 Q125 22 196 -13 Q162 -17 159 -42 Q121 -29 113 -64 Q76 -39 62 -47 Q31 -17 0 0Z',
      'M29 -6 C94 -16 70 -94 138 -95 Q162 -95 156 -74 C182 -121 98 -115 77 -83 Q61 -32 29 -6Z'
    ]
  },
  hoa: {
    ink: ['#451239', '#c01435', '#ff7327', '#fff292', '#ff4825'],
    tip: [166, 157],
    tempo: 1.18,
    upper: [
      'M0 0 C60 54 34 101 112 142 Q90 119 94 101 C130 128 161 127 166 158 Q177 109 143 82 C115 57 74 20 0 0Z',
      'M4 0 C80 30 89 87 175 84 Q210 85 207 112 C236 47 92 24 4 0Z',
      'M0 0 C64 3 155 65 210 45 C179 36 188 4 96 7 Q68 7 0 0Z',
      'M9 8 Q40 52 41 95 Q73 40 9 8Z'
    ],
    lower: [
      'M0 0 C88 29 151 -25 188 6 Q153 -48 73 -19 Q28 -3 0 0Z',
      'M8 0 C103 -3 149 -93 183 -49 Q169 -107 83 -43 Q59 -22 8 0Z',
      'M17 -5 C108 -26 83 -119 144 -120 Q84 -127 60 -56 Q50 -29 17 -5Z',
      'M20 -7 C58 -15 46 -73 77 -93 Q45 -88 20 -7Z'
    ]
  },
  tho: {
    ink: ['#401f32', '#a44821', '#ffb763', '#fff0bd', '#ff9943'],
    tip: [186, 93],
    tempo: 0.74,
    upper: [
      'M0 0 L27 75 79 130 135 126 187 93 196 46 166 11 81 2 Z',
      'M14 54 L10 94 46 140 63 137 27 91 Z',
      'M146 130 L170 130 207 100 209 70 197 99 Z'
    ],
    lower: [
      'M0 0 L84 14 168 2 184 -25 160 -69 110 -84 76 -68 46 -26 Z',
      'M67 -68 L111 -93 155 -81 126 -109 99 -112 Z'
    ]
  }
};

function inscribe(c, id, lower, cut) {
  const [shadow, body, sun, ice] = cut.ink;
  const line = (str, col = ice, w = 0.58) => {
    c.strokeStyle = col;
    c.lineWidth = w;
    c.stroke(new Path2D(str));
  };
  const dot = (x, y, r, col = ice) => {
    c.fillStyle = col;
    c.beginPath();
    c.arc(x, y, r, 0, 2 * Math.PI);
    c.fill();
  };
  const grad = (x, y, u, v, colors) => {
    const g = c.createLinearGradient(x, y, u, v);
    colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col));
    return g;
  };
  const dy = lower ? -1 : 1;
  const wire = grad(0, 0, 159, dy * 83, [ice, body, ice, sun, ice, body, ice]);
  function jewel(x, y, r, a = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    const shape = new Path2D('M0 -1 L.56 0 0 1 -.56 0Z');
    c.scale(r, r);
    c.fillStyle = grad(0, -1, 0, 1, [ice, sun, body, shadow]);
    c.fill(shape);
    c.strokeStyle = wire;
    c.lineWidth = 0.16;
    c.stroke(shape);
    c.restore();
    dot(x, y, r * 0.18);
  }
  let seed = 475;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const outlines = lower ? cut.lower : cut.upper;
  for (const [i, path] of outlines.entries()) {
    const shape = new Path2D(path);
    c.save();
    c.lineJoin = 'round';
    c.lineWidth = 3;
    c.strokeStyle = shadow;
    c.stroke(shape);
    c.fillStyle = grad(4, 0, 153, dy * (lower ? 41 : 73), [shadow, body, sun, ice, sun, body, sun]);
    c.fill(shape);
    c.clip(shape);
    c.lineWidth = 7;
    c.strokeStyle = shadow + '95';
    c.stroke(shape);
    c.lineWidth = 2.4;
    c.strokeStyle = wire;
    c.stroke(shape);
    if (id === 'tho') {
      // Bronze settings around a staggered field of tortoise scutes.
      for (let j = 0; j < 6; j++)
        for (let k = 0; k < 6; k++) {
          const x = 38 * j + 19 * (k % 2),
            y = dy * 33 * k;
          const hex = new Path2D();
          for (let n = 0; n < 6; n++) {
            const a = (Math.PI / 3) * n;
            hex.lineTo(x + 20 * Math.sin(a), y + 20 * Math.cos(a));
          }
          hex.closePath();
          c.fillStyle = grad(
            x - 8,
            y - 20,
            x + 9,
            y + 17,
            (j + 2 * k) % 5 === 2 ? ['#113437', '#107270', '#72e6c7'] : [shadow, body, sun]
          );
          c.fill(hex);
          c.lineWidth = 1.25;
          c.strokeStyle = wire;
          c.stroke(hex);
          jewel(x, y, 7);
        }
    } else if (id === 'kim') {
      for (let j = 0; j < 9; j++) {
        const y = dy * (j * 23 - 13);
        c.fillStyle = j % 2 ? '#ffffff78' : '#50203560';
        c.fill(new Path2D(`M0 0 L207 ${y} L${178 - 12 * (j % 3)} ${y + dy * 25} Z`));
        line(`M5 0 L215 ${y}`, wire, 1);
      }
      line(lower ? 'M54 -10 L130 -11 85 -24 147 -97' : 'M10 4 L178 97 137 62 183 95 150 52', shadow, 3);
    } else {
      const count = id === 'thuy' ? 20 : 12;
      for (let j = 0; j < count; j++) {
        const h = dy * ((j - 2) * 13);
        const curve = `M0 0 Q${id === 'thuy' ? 66 : 110} ${h * (id === 'moc' ? 0.21 : 0.79)} 209 ${h}`;
        line(curve, shadow + '82', 1.1);
        line(curve, wire, 0.52);
      }
      if (id === 'moc') {
        for (let j = 0; j < 13; j++) {
          const x = j * 14;
          line(`M${x} 0 q26 ${dy * 40} 17 ${dy * 130}`, shadow + '5f', 0.8);
        }
      }
      if (id === 'hoa') {
        line(lower ? 'M20 -2 Q68 -21 140 -93' : 'M14 6 C109 51 73 102 198 127', ice, 1.5);
      }
    }
    for (let k = 0; k < 1000 / (i + 1); k++)
      dot(rand() * 209, dy * rand() * 143, rand() ** 5 * 0.85 + 0.08, k % 4 ? ice + '9f' : shadow + '4f');
    c.restore();
  }
  if (id === 'kim') {
    for (const [x, y, r] of lower
      ? [
          [143, -51, 16],
          [169, -30, 7],
          [89, -98, 7]
        ]
      : [
          [158, 62, 9],
          [133, 122, 13],
          [152, 125, 6]
        ])
      jewel(x, y, r, -dy * 0.84);
  }
  if (id === 'moc') {
    const vine = lower
      ? 'M47 -20 C65 -70 106 -121 158 -100 C218 -68 119 -37 148 -74 Q155 -82 157 -71'
      : 'M8 4 C87 30 74 118 168 134 C213 140 178 94 169 115 Q165 122 176 124';
    line(vine, shadow, 2.1);
    line(vine, wire, 1.4);
    for (const [x, y] of lower
      ? [
          [147, -72],
          [126, -105]
        ]
      : [
          [165, 133],
          [185, 115],
          [42, 86]
        ]) {
      for (let i = 0; i < 5; i++) dot(x + 4 * Math.cos(i * 1.257), y + 4 * Math.sin(i * 1.257), 2.6, '#fff9d6');
      dot(x, y, 2, '#f0a839');
    }
  }
  if (id === 'thuy') {
    line(lower ? 'M30 1 Q167 -51 204 -12' : 'M17 6 C75 85 129 159 207 95', wire, 1.6);
    for (let j = 0; j < 10; j++) {
      const x = 82 + j * 12,
        y = dy * (lower ? 23 + 15 * Math.cos(j * 0.4) : 72 + 26 * Math.sin(j * 0.39));
      dot(x, y, 4.2 - j * 0.17, shadow);
      dot(x, y, 3.7 - j * 0.17, ice);
      dot(x + 1, y + 0.2, 2 - j * 0.11, sun);
    }
  }
  if (id === 'hoa') {
    for (let j = 0; j < 11; j++)
      jewel(72 + rand() * 118, dy * (lower ? rand() * 77 + 14 : rand() * 82 + 36), 3 + rand() * 6, -dy * 0.63);
  }
  for (let i = 0; i < 3; i++) jewel(16 + i * 16, dy * (4 + i * 4), 10 - i * 1.6, -dy * 1.27);
}

function membrane(id, lower, cut) {
  const canvas = document.createElement('canvas');
  canvas.width = compactDevice ? 640 : 1024;
  canvas.height = (canvas.width * 3) / 4;
  const c = canvas.getContext('2d'),
    top = lower ? 32 : 164;
  c.scale(canvas.width / 224, -canvas.height / 168);
  c.translate(2, -top);
  inscribe(c, id, lower, cut);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({
    map,
    transparent: true,
    depthWrite: false,
    alphaTest: 0.12,
    opacity: 0.956,
    toneMapped: false,
    side: THREE.DoubleSide
  });
  mat.forceSinglePass = true;
  const geo = new THREE.PlaneGeometry(1, 1, 28, 18);
  const { position, uv } = geo.attributes;
  function surface(x, y) {
    const bend = id === 'tho' || id === 'kim' ? 0.098 : 0.146;
    const ripple = id === 'thuy' ? 0.063 : id === 'hoa' ? 0.044 : 0.015;
    return new THREE.Vector3(x, y, -x * x * bend + 0.074 * x * y + ripple * x * Math.sin(9 * y - 3 * x));
  }
  for (let i = 0; i < uv.count; i++) {
    const p = surface(2.24 * uv.getX(i) - 0.02, top * 0.01 - 1.68 * (1 - uv.getY(i)));
    position.setXYZ(i, p.x, p.y, p.z);
  }
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = id + (lower ? '-hindwing' : '-forewing');
  if (!lower) mesh.userData.dustTip = surface(cut.tip[0] / 100, cut.tip[1] / 100);
  mesh.renderOrder = lower ? 1 : 2;
  return mesh;
}

export function heroWings(parent, id) {
  if (id === 'light') return butterfly(parent, 'light', 1);
  const cut = cuts[id];
  const group = new THREE.Group();
  group.name = 'butterfly-' + id;
  group.position.set(0, 1.56, -0.196);
  const root = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.098),
    new THREE.MeshStandardMaterial({
      color: cut.ink[2],
      emissive: cut.ink[4],
      emissiveIntensity: 0.45,
      metalness: 0.43,
      roughness: 0.23
    })
  );
  root.scale.y = 1.55;
  group.add(root);
  const fore = membrane(id, false, cut),
    hind = membrane(id, true, cut);
  const pairs = [-1, 1].map((sign) => {
    const pivot = new THREE.Group();
    pivot.position.x = 0.047 * sign;
    pivot.scale.x = sign;
    const upper = sign === 1 ? fore : new THREE.Mesh(fore.geometry, fore.material);
    const lower = sign === 1 ? hind : new THREE.Mesh(hind.geometry, hind.material);
    upper.name = fore.name;
    lower.name = hind.name;
    upper.renderOrder = fore.renderOrder;
    lower.renderOrder = hind.renderOrder;
    lower.position.z = -0.019;
    pivot.add(upper, lower);
    group.add(pivot);
    return { pivot, upper, lower, sign, tip: fore.userData.dustTip };
  });
  parent.add(group);
  let phase = 0;
  function beat(dt, moving = false) {
    phase += dt * cut.tempo * (moving ? 9.8 : 6.1);
    for (const { pivot, upper, lower, sign } of pairs) {
      pivot.rotation.y = sign * (0.3 + Math.sin(phase) * (moving ? 0.43 : 0.32));
      upper.rotation.z = 0.02 + 0.07 * Math.cos(phase);
      lower.rotation.y = 0.22 * Math.sin(phase - 0.94);
      lower.rotation.z = 0.045 + 0.095 * Math.cos(phase - 0.84);
    }
  }
  beat(0);
  return { group, pairs, beat, color: new THREE.Color(cut.ink[4]) };
}
