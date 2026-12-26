import * as THREE from 'three';
import { splitInstances } from '../graphics/sceneTools.js';

// A six-sided prism with a fractured termination. The base sits on local y=0.
function quartz() {
  const vertices = [];
  const point = (i, h, r) => [Math.sin((i * Math.PI) / 3) * r, h, Math.cos((i * Math.PI) / 3) * r];
  for (let i = 0; i < 6; i++) {
    const a = point(i, 0, 0.92),
      b = point(i + 1, 0, 0.92),
      c = point(i, 0.74, 1),
      d = point(i + 1, 0.74, 1);
    vertices.push(...a, ...b, ...c, ...b, ...d, ...c, ...c, ...d, 0.16, 1, 0.08);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  g.computeVertexNormals();
  return g;
}

function boulder() {
  const g = new THREE.DodecahedronGeometry(1, 1),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const f = 1 + 0.12 * Math.sin(x * 4 + y * 6) + 0.075 * Math.cos(z * 7 - y * 9);
    p.setXYZ(i, x * f + y * 0.12, Math.min(0.82, y * f), z * f);
  }
  g.computeVertexNormals();
  return g;
}
const shapes = {
  block: () => new THREE.BoxGeometry(),
  rock: boulder,
  shard: quartz,
  orb: () => new THREE.SphereGeometry(1, 12, 8),
  dome: () => new THREE.SphereGeometry(1, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2),
  column: () => new THREE.CylinderGeometry(0.83, 1, 1, 10),
  trunk: () => new THREE.CylinderGeometry(0.5, 1, 1, 7),
  arch: () => new THREE.TorusGeometry(1, 0.105, 6, 16, Math.PI),
  ring: () => new THREE.TorusGeometry(1, 0.075, 6, 20),
  gem: () => new THREE.OctahedronGeometry(1),
  cone: () => new THREE.ConeGeometry(1, 1, 9),
  leaf: () => new THREE.IcosahedronGeometry(1, 0),
  plate: () => new THREE.CylinderGeometry(1, 0.92, 1, 12),
  rib: () => new THREE.CylinderGeometry(0.88, 1, 1, 6)
};
const finishes = {
  stone: { roughness: 0.92 },
  inlay: { roughness: 0.85, polygonOffset:true, polygonOffsetFactor:-1, polygonOffsetUnits:-2 },
  glow: { basic: true },
  metal: { roughness: 0.31, metalness: 0.64 },
  jewel: { roughness: 0.14, metalness: 0.27, emissive: 0x29334b, flatShading: true },
  light: { roughness: 0.23, emissive: 0xffbb74, emissiveIntensity: 0.55 },
  green: { roughness: 0.78, side: THREE.DoubleSide }
};

// Local coordinates allow all decorations to follow the same facade rotation.
// Keep one instanced draw per surface/shape and cull the smaller details in cells.
export function scenery(root, zones) {
  const buckets = new Map(),
    geo = new Map(),
    materials = new Map();
  const dummy = new THREE.Object3D(),
    up = new THREE.Vector3(0, 1, 0);
  function place(shape, finish, color, detail) {
    const key = shape + '/' + finish + '/' + detail;
    if (!buckets.has(key)) buckets.set(key, { shape, finish, detail, items: [] });
    dummy.updateMatrix();
    buckets.get(key).items.push([dummy.matrix.clone(), color]);
  }
  function frame(x = 0, y = 0, z = 0, yaw = 0) {
    const c = Math.cos(yaw),
      s = Math.sin(yaw);
    const origin = new THREE.Vector3(x, y, z);
    const rot = new THREE.Quaternion().setFromAxisAngle(up, yaw);
    function add(shape, finish, color, x, y, z, w, h, d, rz = 0, rx = 0, ry = 0, detail = false) {
      dummy.position.set(c * x + s * z, y, c * z - s * x).add(origin);
      dummy.scale.set(w, h, d);
      dummy.rotation.set(rx, ry, rz, 'YXZ');
      dummy.quaternion.premultiply(rot);
      place(shape, finish, color, detail);
    }
    function beam(from, to, r, color, finish = 'stone', shape = 'rib', detail = false) {
      const a = new THREE.Vector3(...from),
        b = new THREE.Vector3(...to),
        v = b.clone().sub(a);
      dummy.position.lerpVectors(a, b, 0.5).applyQuaternion(rot).add(origin);
      dummy.scale.set(r, v.length(), r);
      dummy.quaternion.setFromUnitVectors(up, v.normalize()).premultiply(rot);
      place(shape, finish, color, detail);
    }
    return { add, beam };
  }
  function finish() {
    const tint = new THREE.Color();
    for (const { shape, finish, detail, items } of buckets.values()) {
      if (!geo.has(shape)) geo.set(shape, shapes[shape]());
      if (!materials.has(finish)) materials.set(finish, finishes[finish].basic
        ? new THREE.MeshBasicMaterial() : new THREE.MeshStandardMaterial(finishes[finish]));
      const mesh = new THREE.InstancedMesh(geo.get(shape), materials.get(finish), items.length);
      items.forEach(([m, col], i) => {
        mesh.setMatrixAt(i, m);
        mesh.setColorAt(i, tint.setHex(col));
      });
      mesh.castShadow = mesh.receiveShadow = true;
      root.add(mesh);
      if (detail && zones) splitInstances(mesh, 500, 420, zones);
      else if(zones && items.length>750){
        const leaf=finish==='green', small=shape==='orb'||finish==='glow';
        splitInstances(mesh,small?405:leaf?655:1200,small?680:leaf?1360:1760,zones);
      }
    }
    buckets.clear();
  }
  return { frame, finish };
}
