import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const tau = Math.PI * 2,
  gold = 0xe4ac50,
  white = 0xf7efd9,
  lapis = 0x254066,
  aqua = 0x63faff;
export const vec = (...v) => new T.Vector3(...v);
export function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent?.add(g);
  return g;
}
export function mesh(root, geo, mat, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geo, mat);
  m.position.set(x, y, z);
  root.add(m);
  return m;
}
export function glow(color, opacity = 0.6) {
  return new T.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    depthWrite: false,
    side: T.DoubleSide,
    blending: T.AdditiveBlending
  });
}

// Bake the colours of rigid ornaments into one mesh per moving joint. Primitives
// stay in local space so the same rig can be instanced at different scales.
const up = vec(0, 1, 0);
export function sculpt(parent, metalness = 0.22) {
  const parts = [];
  function add(geo, color, x, y, z, rx = 0, ry = 0, rz = 0) {
    if (!geo.index) geo.setIndex(Array.from({ length: geo.attributes.position.count }, (_, i) => i));
    const c = new T.Color(color),
      a = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < a.length; i += 3) c.toArray(a, i);
    geo.setAttribute('color', new T.BufferAttribute(a, 3));
    geo.rotateX(rx).rotateZ(rz).rotateY(ry).translate(x, y, z);
    parts.push(geo);
    return geo;
  }
  function box(c, x, y, z, w, h, d, ...rot) {
    add(new T.BoxGeometry(w, h, d), c, x, y, z, ...rot);
  }
  function oval(c, x, y, z, w, h, d, ...rot) {
    add(new T.SphereGeometry(1, 10, 7).scale(w, h, d), c, x, y, z, ...rot);
  }
  function gem(c, x, y, z, w, h = w, d = w, ...rot) {
    add(new T.OctahedronGeometry(1).scale(w, h, d), c, x, y, z, ...rot);
  }
  function disc(c, x, y, z, r, h, top = r, n = 24) {
    add(new T.CylinderGeometry(top, r, h, n), c, x, y, z);
  }
  function bar(c, a, b, r, s = r, n = 7) {
    const v = vec(...a),
      d = vec(...b).sub(v),
      m = v.addScaledVector(d, 0.5);
    const geo = new T.CylinderGeometry(s, r, d.length(), n);
    geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(up, d.normalize()));
    add(geo, c, m.x, m.y, m.z);
  }
  function curve(c, points, r, n = 16) {
    add(new T.TubeGeometry(new T.CatmullRomCurve3(points.map((p) => vec(...p))), n, r, 5), c, 0, 0, 0);
  }
  function ring(c, x, y, z, r, w, rx = Math.PI / 2, ry = 0, rz = 0, arc = tau, n = 56) {
    add(new T.TorusGeometry(r, w, 6, n, arc), c, x, y, z, rx, ry, rz);
  }
  function finish() {
    if (!parts.length) return;
    const geo = mergeGeometries(parts);
    parts.length = 0;
    const obj = mesh(
      parent,
      geo,
      new T.MeshStandardMaterial({ vertexColors: true, metalness, roughness: 0.45 })
    );
    obj.castShadow = obj.receiveShadow = true;
    return obj;
  }
  return { add, oval, gem, disc, bar, curve, ring, box, finish };
}

export function column(a, x, y, z, h, r = 1) {
  a.disc(white, x, y + h * 0.5, z, r, h, r * 0.74, 12);
  for (const [t, w, k] of [
    [0, 1.54, 0.44],
    [0.07, 1.17, 0.32],
    [0.85, 0.98, 0.35],
    [0.92, 1.15, 0.29],
    [1, 1.42, 0.46]
  ])
    a.disc(t === 0 ? lapis : gold, x, y + t * h, z, w * r, k * r, w * r, 12);
  for (const s of [-1, 1])
    a.bar(gold, [x + s * r * 0.83, y + h * 0.12, z], [x + s * r * 0.74, y + h * 0.85, z], r * 0.09);
  a.gem(aqua, x, y + h * 0.84, z + r * 0.8, r * 0.32, r * 0.76, r * 0.27);
}
export function arch(a, x, y, z, w, h) {
  for (const s of [-1, 1]) {
    column(a, x + s * w, y, z, h, w * 0.15);
    a.gem(gold, x + s * w, y + h + 1.6, z, w * 0.23, w * 0.61, w * 0.23);
  }
  for (const [k, r, c] of [
    [1, 0.11, white],
    [1.13, 0.04, gold],
    [0.89, 0.027, gold]
  ]) {
    a.ring(c, x, y + h, z, w * k, w * r, 0, 0, 0, Math.PI);
  }
  a.gem(gold, x, y + h + w, z, w * 0.24, w * 0.47, w * 0.25);
  a.gem(aqua, x, y + h + w, z + w * 0.18, w * 0.16, w * 0.32, w * 0.15);
}

// Inscriptions use a sixteen-sign syllabary on an eight-unit grid. The first
// five radicals depict a blade, a shoot, a tide, a flame and strata. The
// remaining signs read as source, flow, gather, ward, sky, return and seals.
const scripture=[
  'M0 -4L2 0L0 3L-2 0Z M-3 1H3 M0 1V4',
  'M0 4V-4 M-3 -2L0 1L3 -2 M-2 3L0 1L2 3',
  'M-3 -2L-1 0L1 -2L3 0 M-3 1L-1 3L1 1L3 3 M0 -4V-2',
  'M0 -4L3 1L0 4L-3 1Z M-1 2L0 0L1 2',
  'M-3 3H3 M-3 1L0 -1L3 1 M-2 -2L0 -4L2 -2',
  'M0 -4V-2L3 0L0 2L-3 0L0 -2 M0 2V4',
  'M-2 -4L2 -1L-2 2L0 4 M2 -4V-1 M-3 -1H2',
  'M-3 -3L0 0L3 -3 M-3 0L0 3L3 0 M0 0V4',
  'M0 -4L3 -2V1L0 4L-3 1V-2Z M0 -1V2',
  'M-3 -1L0 -4L3 -1 M-3 2L0 -1L3 2 M0 -1V4',
  'M0 4V-4L-3 -1L0 1L3 -1L0 -4 M-2 3H2',
  'M0 -4L2 -2L0 0L-2 2L0 4L2 2L0 0L-2 -2Z',
  'M-3 -3L3 3 M-3 3L3 -3 M0 -4V4',
  'M-3 0L0 -3L3 0L0 3Z M-3 0H3',
  'M-3 -2H3L0 1L-3 -2 M-2 2L0 4L2 2 M0 -4V-2',
  'M0 -4L3 0L0 4L-3 0Z M0 -1V1 M-1 0H1'
];
let atlas;
export function glyphAtlas(){
  if(atlas)return atlas;
  const canvas=document.createElement('canvas');
  canvas.width=1536;
  canvas.height=112;
  const ctx=canvas.getContext('2d');
  ctx.lineJoin=ctx.lineCap='round';
  ctx.strokeStyle='white';
  ctx.lineWidth=.49;
  ctx.shadowColor='#fff';
  ctx.shadowBlur=4;
  scripture.forEach((path,i)=>{
    ctx.setTransform(11,0,0,11,(i+.5)*96,56);
    ctx.stroke(new Path2D(path));
  });
  atlas=new T.CanvasTexture(canvas);
  atlas.wrapS=T.RepeatWrapping;
  atlas.anisotropy=4;
  return atlas;
}
export function runes(root, r, y, color, n = 48, upright = false) {
  const map = glyphAtlas().clone();
  map.repeat.set(n / 16, 1);
  const geo = new T.RingGeometry(r - (r * 4) / n, r + (r * 4) / n, 128);
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (i % 129) / 128, Math.floor(i / 129));
  const pivot = group(root, 0, y);
  if (!upright) pivot.rotation.x = -Math.PI / 2;
  const m = mesh(
    pivot,
    geo,
    new T.MeshBasicMaterial({ map, color, transparent: true, side: T.DoubleSide, depthWrite: false })
  );
  return m;
}

export function mist(root, r, h, color, count = 80) {
  const p = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const a = i * 2.39996,
      d = r * Math.sqrt((i + 0.5) / count);
    p.set([Math.cos(a) * d, (i * 1.79) % h, Math.sin(a) * d], i * 3);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(p, 3));
  const m = new T.Points(
    geo,
    new T.PointsMaterial({ size: 0.2, color, transparent: true, depthWrite: false })
  );
  root.add(m);
  return m;
}
