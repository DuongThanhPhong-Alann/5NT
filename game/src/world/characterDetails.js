import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { paintedCanvas } from '../graphics/sceneTools.js';
import { createGlowSpriteTexture } from '../graphics/textures.js';

export function makeJewel(color, size) {
  const group = new THREE.Group();
  const geo = new THREE.LatheGeometry([[0, -1], [0.68, -0.12], [0.6, 0.48], [0.31, 0.85], [0, 1]]
    .map(([x, y]) => new THREE.Vector2(x, y)), 6);
  const crystal = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
    color, emissive: color, emissiveIntensity: 0.38, roughness: 0.12, metalness: 0.34, flatShading: true
  }));
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.91, 0.056, 5, 6),
    new THREE.MeshStandardMaterial({ color: 0xffd680, metalness: 0.68, roughness: 0.24 }));
  band.rotation.x = 1.16;
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: createGlowSpriteTexture('#ffffff', '#' + new THREE.Color(color).getHexString(), 'rgba(0,0,0,0)'),
    color, opacity: 0.48, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  }));
  glow.scale.setScalar(3.8);
  group.add(crystal, band, glow);
  group.scale.setScalar(size);
  return group;
}

// Embroidered mantles use the outfit's own colors. UV origin is at the lower hem.
export function mantleTexture(base, accent, trim, motif) {
  const { canvas, ctx } = paintedCanvas(384, 640, 384);
  const hex = c => '#' + new THREE.Color(c).getHexString();
  const bg = ctx.createLinearGradient(0, 0, 0, 640);
  bg.addColorStop(0, hex(accent));
  bg.addColorStop(0.3, hex(base));
  bg.addColorStop(0.92, hex(new THREE.Color(base).multiplyScalar(0.43)));
  bg.addColorStop(1, hex(accent));
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 384, 640);
  ctx.strokeStyle = hex(trim);
  ctx.lineWidth = 7;
  ctx.strokeRect(10, 10, 364, 620);
  ctx.lineWidth = 2;
  ctx.strokeRect(23, 23, 338, 594);
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(192, 0);
    ctx.scale(side, 1);
    ctx.fillStyle = hex(trim);
    ctx.fill(new Path2D('M 172 350 L 162 542 L 0 607 L 94 528 L 40 582 L 152 518 Z'));
    ctx.fill(new Path2D('M 10 120 Q 112 128 177 24 L 156 114 L 98 148 L 140 101 Z'));
    for (let i = 0; i < 10; i++) {
      ctx.beginPath();
      ctx.arc(149, 172 + i * 33, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  const patterns = {
    geometric: 'M 0 -99 L 35 -18 L 0 82 L -35 -18 Z M 0 -61 V 42 M -48 -19 H 48',
    botanical: 'M -8 72 Q -90 -34 52 -88 Q 76 32 -8 72 M -19 97 Q -8 18 33 -53 M 6 19 L 42 -2',
    flame: 'M 0 78 Q -94 43 -44 -28 L -27 4 Q 0 -20 -7 -95 Q 85 -12 48 41 L 37 6 Z',
    wave: 'M 0 -89 Q -110 59 0 76 Q 112 55 0 -89 M -43 19 Q 0 -20 43 19 Q 2 66 -18 25',
    tribal: 'M -63 -45 L 0 -90 L 63 -45 L 0 -3 Z M -58 4 L 0 48 L 58 4 M -45 52 L 0 86 L 45 52'
  };
  ctx.translate(192, 322);
  ctx.lineWidth = 9;
  ctx.stroke(new Path2D(patterns[motif] || patterns.geometric));
  ctx.lineWidth = 3;
  ctx.stroke(new Path2D('M 0 -148 L 102 0 L 0 145 L -102 0 Z M 0 144 V 227'));
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = hex(trim);
    ctx.fill(new Path2D('M 0 105 L 7 119 L 0 139 L -7 119 Z'));
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Five independently articulated pieces per passer-by. Color is baked into the vertices,
// so a whole crowd needs no full-size facial, hair or brocade texture per outfit.
export function buildCitizen({ primaryColor, accentColor, trimColor, hairColor, isFemale, skinTone, headgear, silhouette, merfolk = false }) {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.76 });
  function part(pieces) {
    const geo = mergeGeometries(pieces.map(([shape, tint, x, y, z]) => {
      const colors = new Float32Array(shape.attributes.position.count * 3);
      const color = new THREE.Color(tint);
      for (let i = 0; i < colors.length; i += 3) color.toArray(colors, i);
      shape.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      return shape.translate(x, y, z);
    }));
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    group.add(mesh);
    return mesh;
  }
  const ball = (x,y,z) => new THREE.SphereGeometry(1, 10, 8).scale(x,y,z);
  const tube = (a,b,h) => new THREE.CylinderGeometry(a,b,h,10);
  const robe = !merfolk && (isFemale || silhouette === 'flowing_robe');
  const body = [
    [tube(0.25,0.16,0.52), primaryColor,0,1.36,0],
    [tube(0.18,0.31,merfolk ? 0.22 : robe ? 0.72 : 0.39), primaryColor,0,merfolk ? 1.06 : robe ? 0.79 : 0.955,0],
    [tube(0.20,0.2,0.09),trimColor,0,1.14,0],
    [ball(0.28,0.095,0.24),accentColor,0,1.59,0],
    [tube(0.08,0.09,0.2),skinTone,0,1.7,0],
    [ball(0.19,0.22,0.19),skinTone,0,1.89,0],
    [ball(0.216,0.154,0.213),hairColor,0,2.02,-0.03],
    [ball(0.195,robe?0.34:0.19,0.126),hairColor,0,1.84,-0.124]
  ];
  for (const sign of [-1,1]) {
    body.push([ball(0.021,0.035,0.012),0x38263b,0.07*sign,1.88,0.177]);
    body.push([ball(0.056,0.14,0.071),hairColor,0.17*sign,1.92,0.07]);
  }
  if (['wide_hat','scholar_cap','turban'].includes(headgear)) body.push([tube(0.18,0.38,0.16),accentColor,0,2.15,0]);
  else body.push([tube(0.21,0.22,0.042),trimColor,0,2.024,-0.028]);
  part(body);
  function limb(sign, arm) {
    const mesh = part(arm ? [
      [tube(0.084,0.062,0.53),primaryColor,0,-0.23,0],
      [tube(0.078,0.076,0.065),trimColor,0,-0.49,0],
      [ball(0.06,0.09,0.06),skinTone,0,-0.56,0]
    ] : [
      [tube(0.09,0.063,0.86),accentColor,0,-0.44,0],
      [ball(0.087,0.083,0.14),0x362638,0,-0.85,0.035]
    ]);
    mesh.position.set(sign * (arm ? 0.274 : 0.115), arm ? 1.56 : 0.93, 0);
    return mesh;
  }
  return { group, leftArm: limb(-1,true), rightArm: limb(1,true), leftLeg: limb(-1,false), rightLeg: limb(1,false) };
}
