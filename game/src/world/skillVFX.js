import * as THREE from 'three';
import { createLeafClusterTexture, createGlowSpriteTexture } from '../graphics/textures.js';

let cachedAssets = null;
function getVFXAssets() {
  if (cachedAssets) return cachedAssets;

  // Painterly emerald leaf sprite
  const lc = document.createElement('canvas');
  lc.width = lc.height = 128;
  const ltx = lc.getContext('2d');
  const lg = ltx.createLinearGradient(14, 64, 114, 64);
  lg.addColorStop(0, '#14532d');
  lg.addColorStop(0.5, '#4ade80');
  lg.addColorStop(1, '#ecfccb');
  ltx.fillStyle = lg;
  ltx.beginPath();
  ltx.moveTo(12, 64);
  ltx.quadraticCurveTo(64, 12, 116, 64);
  ltx.quadraticCurveTo(64, 116, 12, 64);
  ltx.closePath();
  ltx.fill();
  ltx.strokeStyle = 'rgba(236,253,245,0.7)';
  ltx.lineWidth = 3;
  ltx.beginPath();
  ltx.moveTo(22, 64);
  ltx.lineTo(104, 64);
  ltx.stroke();
  const leafTex = new THREE.CanvasTexture(lc);
  leafTex.colorSpace = THREE.SRGBColorSpace;

  // Crisp water droplet / sea foam sprite
  const wc = document.createElement('canvas');
  wc.width = wc.height = 128;
  const wtx = wc.getContext('2d');
  const wg = wtx.createRadialGradient(54, 48, 4, 64, 64, 52);
  wg.addColorStop(0, 'rgba(255,255,255,0.98)');
  wg.addColorStop(0.4, 'rgba(125,211,252,0.88)');
  wg.addColorStop(1, 'rgba(14,116,204,0)');
  wtx.fillStyle = wg;
  wtx.beginPath();
  wtx.arc(64, 64, 52, 0, Math.PI * 2);
  wtx.fill();
  const dropletTex = new THREE.CanvasTexture(wc);
  dropletTex.colorSpace = THREE.SRGBColorSpace;

  const makePuff = (c1, c2) => {
    const c = document.createElement('canvas');
    c.width = c.height = 192;
    const ctx = c.getContext('2d');
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const ox = 96 + Math.cos(a) * 18;
      const oy = 96 + Math.sin(a) * 18;
      const g = ctx.createRadialGradient(ox, oy, 4, ox, oy, 56);
      g.addColorStop(0, c1);
      g.addColorStop(1, c2);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(ox, oy, 56, 0, Math.PI * 2);
      ctx.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };

  cachedAssets = {
    leafTex,
    leafClusterTex: createLeafClusterTexture('green'),
    dropletTex,
    firePuffTex: makePuff('rgba(255,148,38,0.88)', 'rgba(195,28,8,0)'),
    sandPuffTex: makePuff('rgba(220,158,88,0.82)', 'rgba(120,72,28,0)'),
    healPuffTex: makePuff('rgba(167,243,208,0.85)', 'rgba(16,185,129,0)'),
    glowTex: createGlowSpriteTexture('#ffffff', '#ffe49c', 'rgba(0,0,0,0)')
  };
  return cachedAssets;
}

// Peak showcase timestamps (seconds) & studio framing metadata for the 3D Render Studio!
export const SKILL_SHOWCASE_META = {
  kim: [
    { peakTime: 0.14, cam: [5.4, 3.0, 8.2], target: [0, 1.5, 2.8] },
    { peakTime: 0.40, cam: [9.2, 4.6, 12.2], target: [0, 1.4, 5.0] },
    { peakTime: 0.62, cam: [5.8, 3.2, 8.6], target: [0, 1.6, 3.2] },
    { peakTime: 0.56, cam: [9.0, 5.4, 11.4], target: [0, 2.1, 5.2] },
    { peakTime: 0.92, cam: [15.5, 8.8, 18.0], target: [0, 5.2, 5.2] }
  ],
  moc: [
    { peakTime: 0.62, cam: [5.6, 3.2, 9.8], target: [0, 1.3, 5.2] },
    { peakTime: 0.75, cam: [6.8, 3.6, 9.5], target: [0, 1.8, 4.2] },
    { peakTime: 1.05, cam: [6.8, 3.8, 7.8], target: [0, 2.2, 0.2] },
    { peakTime: 0.92, cam: [9.5, 6.2, 11.2], target: [0, 1.6, 3.8] },
    { peakTime: 1.15, cam: [12.5, 7.8, 14.2], target: [0, 5.4, 0.0] }
  ],
  thuy: [
    { peakTime: 0.34, cam: [5.6, 3.0, 9.2], target: [0, 1.5, 4.2] },
    { peakTime: 0.45, cam: [6.5, 3.4, 9.6], target: [0, 1.6, 4.8] },
    { peakTime: 0.62, cam: [7.8, 4.2, 11.8], target: [0, 2.0, 6.2] },
    { peakTime: 0.68, cam: [8.8, 5.8, 10.4], target: [0, 3.8, 0.2] },
    { peakTime: 0.85, cam: [17.2, 9.4, 20.5], target: [0, 4.2, 7.6] }
  ],
  hoa: [
    { peakTime: 0.26, cam: [5.6, 2.9, 9.2], target: [0, 1.5, 4.8] },
    { peakTime: 0.68, cam: [7.6, 4.2, 10.6], target: [0, 1.8, 3.2] },
    { peakTime: 0.58, cam: [11.2, 4.4, 15.8], target: [0, 1.5, 6.8] },
    { peakTime: 0.68, cam: [9.6, 5.2, 12.8], target: [0, 2.4, 6.6] },
    { peakTime: 1.02, cam: [12.8, 7.8, 14.4], target: [0, 3.6, 1.2] }
  ],
  tho: [
    { peakTime: 0.56, cam: [7.2, 4.0, 11.4], target: [0, 1.4, 5.8] },
    { peakTime: 0.64, cam: [7.8, 4.4, 10.4], target: [0, 1.8, 5.4] },
    { peakTime: 0.78, cam: [7.6, 4.0, 10.2], target: [0, 2.0, 4.2] },
    { peakTime: 0.92, cam: [9.4, 5.6, 12.6], target: [0, 2.2, 6.6] },
    { peakTime: 0.98, cam: [12.8, 7.4, 15.2], target: [0, 3.8, 6.4] }
  ]
};

// ===========================================================================
// SCULPTED 3D ASSET BUILDERS (Bespoke per element — zero shared templates!)
// ===========================================================================

function createSculptedSword(scale = 1.0) {
  const g = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf5c542, emissive: 0xd99b26, emissiveIntensity: 0.95, metalness: 0.9, roughness: 0.18 });
  const darkBladeMat = new THREE.MeshStandardMaterial({ color: 0x2a2520, emissive: 0x7d5710, emissiveIntensity: 0.42, metalness: 0.75, roughness: 0.26 });
  const gemMat = new THREE.MeshStandardMaterial({ color: 0xfff099, emissive: 0xffc824, emissiveIntensity: 1.6, roughness: 0.1 });

  const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.045 * scale, 0.05 * scale, 0.45 * scale, 8), darkBladeMat);
  hilt.position.y = -0.24 * scale;
  const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.08 * scale, 0), goldMat);
  pommel.position.y = -0.5 * scale;

  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.62 * scale, 0.12 * scale, 0.14 * scale), goldMat);
  [-1, 1].forEach((side) => {
    const wing = new THREE.Mesh(new THREE.ConeGeometry(0.09 * scale, 0.42 * scale, 4), goldMat);
    wing.position.set(side * 0.34 * scale, 0.08 * scale, 0);
    wing.rotation.z = -side * 1.1;
    g.add(wing);
  });

  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11 * scale, 0), gemMat);
  gem.scale.set(0.85, 1.35, 0.55);
  gem.position.y = 0.02 * scale;

  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.22 * scale, 1.65 * scale, 0.06 * scale), darkBladeMat);
  blade.position.y = 0.88 * scale;
  const coreEdge = new THREE.Mesh(new THREE.BoxGeometry(0.065 * scale, 1.58 * scale, 0.085 * scale), goldMat);
  coreEdge.position.y = 0.88 * scale;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.145 * scale, 0.48 * scale, 4), goldMat);
  tip.position.y = 1.94 * scale;
  tip.rotation.y = Math.PI / 4;

  g.add(hilt, pommel, guard, gem, blade, coreEdge, tip);
  return g;
}

function createBloomingLotus(scale = 1.0) {
  const g = new THREE.Group();
  const petalMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x16a34a,
    emissiveIntensity: 0.72,
    roughness: 0.28,
    side: THREE.DoubleSide
  });
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0xecfccb,
    emissive: 0x86efac,
    emissiveIntensity: 1.15
  });
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.22 * scale, 10, 10), innerMat);
  core.position.y = 0.2 * scale;
  g.add(core);

  for (let ring = 0; ring < 2; ring++) {
    const count = ring === 0 ? 6 : 8;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + ring * 0.4;
      const petal = new THREE.Mesh(new THREE.ConeGeometry(0.19 * scale, 0.72 * scale, 4), ring === 0 ? innerMat : petalMat);
      petal.scale.set(1, 1, 0.28);
      petal.position.set(Math.cos(a) * (0.28 + ring * 0.24) * scale, 0.26 * scale, Math.sin(a) * (0.28 + ring * 0.24) * scale);
      petal.rotation.y = -a + Math.PI / 2;
      petal.rotation.x = 0.52 + ring * 0.44;
      g.add(petal);
    }
  }
  return g;
}

function createButterflyMesh(colorHex = 0x86efac) {
  const g = new THREE.Group();
  const wingMat = new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending });
  const wGeo = new THREE.CircleGeometry(0.2, 5);
  wGeo.translate(0.18, 0, 0);
  const leftW = new THREE.Mesh(wGeo, wingMat);
  const rightW = new THREE.Mesh(wGeo, wingMat);
  rightW.rotation.y = Math.PI;
  g.add(leftW, rightW);
  g.userData.leftW = leftW;
  g.userData.rightW = rightW;
  return g;
}

function createHydroTrident(scale = 1.0) {
  const g = new THREE.Group();
  const hydroMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 1.25,
    roughness: 0.12,
    metalness: 0.25,
    transparent: true,
    opacity: 0.92
  });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf0c969, emissive: 0xb48625, emissiveIntensity: 0.4, metalness: 0.88, roughness: 0.22 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * scale, 0.06 * scale, 2.2 * scale, 8), hydroMat);
  const cross = new THREE.Mesh(new THREE.TorusGeometry(0.42 * scale, 0.065 * scale, 8, 16, Math.PI), goldMat);
  cross.rotation.z = Math.PI;
  cross.position.y = 1.35 * scale;
  const mid = new THREE.Mesh(new THREE.ConeGeometry(0.12 * scale, 1.1 * scale, 4), hydroMat);
  mid.position.y = 1.78 * scale;
  [-1, 1].forEach((side) => {
    const sideP = new THREE.Mesh(new THREE.ConeGeometry(0.085 * scale, 0.82 * scale, 4), hydroMat);
    sideP.position.set(side * 0.42 * scale, 1.64 * scale, 0);
    g.add(sideP);
  });
  g.add(shaft, cross, mid);
  return g;
}

// Sculpted 3D Eastern Sapphire Water Dragon for Thủy [3] and [R]!
function createSculptedWaterDragon(scale = 1.0, segments = 14) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 1.15,
    roughness: 0.14,
    metalness: 0.2,
    transparent: true,
    opacity: 0.88
  });
  const foamMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.92 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

  // Sinuous body spine curve along -Z (head at z=0, tail extending backward to -Z)
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    pts.push(new THREE.Vector3(
      Math.sin(u * Math.PI * 3.0) * 0.48 * scale,
      Math.cos(u * Math.PI * 2.2) * 0.34 * scale,
      -u * 4.8 * scale
    ));
  }
  const bodyCurve = new THREE.CatmullRomCurve3(pts);
  const bodyTube = new THREE.Mesh(new THREE.TubeGeometry(bodyCurve, 32, 0.26 * scale, 10, false), bodyMat);
  g.add(bodyTube);

  // Dorsal crystalline water fins along spine
  for (let i = 1; i < segments - 1; i += 2) {
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.11 * scale, 0.52 * scale, 4), foamMat);
    fin.position.copy(pts[i]).add(new THREE.Vector3(0, 0.28 * scale, 0));
    fin.rotation.x = -0.55;
    g.add(fin);
  }

  // Sculpted Dragon Head (snout + jaws + sweeping horns + glowing eyes + whiskers)
  const head = new THREE.Group();
  head.position.copy(pts[0]);
  const skull = new THREE.Mesh(new THREE.ConeGeometry(0.36 * scale, 1.05 * scale, 6), bodyMat);
  skull.rotation.x = Math.PI / 2;
  skull.position.z = 0.38 * scale;
  const lowerJaw = new THREE.Mesh(new THREE.ConeGeometry(0.24 * scale, 0.76 * scale, 5), foamMat);
  lowerJaw.rotation.x = Math.PI / 2 + 0.26;
  lowerJaw.position.set(0, -0.18 * scale, 0.34 * scale);
  head.add(skull, lowerJaw);

  [-1, 1].forEach((side) => {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.07 * scale, 0.85 * scale, 5), foamMat);
    horn.position.set(side * 0.24 * scale, 0.32 * scale, -0.18 * scale);
    horn.rotation.set(-0.85, 0, -side * 0.35);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.08 * scale, 8, 8), eyeMat);
    eye.position.set(side * 0.22 * scale, 0.1 * scale, 0.22 * scale);
    const whisker = new THREE.Mesh(new THREE.CylinderGeometry(0.018 * scale, 0.008 * scale, 0.9 * scale, 5), foamMat);
    whisker.position.set(side * 0.38 * scale, -0.05 * scale, 0.42 * scale);
    whisker.rotation.set(0.35, 0, side * 1.15);
    head.add(horn, eye, whisker);
  });

  g.add(head);
  return g;
}

function createSculptedFireArrow(scale = 1.0) {
  const g = new THREE.Group();
  const fireMat = new THREE.MeshStandardMaterial({ color: 0xff6a1a, emissive: 0xff3b00, emissiveIntensity: 1.5, roughness: 0.2 });
  const coreMat = new THREE.MeshBasicMaterial({ color: 0xfff3b0 });

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028 * scale, 0.028 * scale, 1.55 * scale, 6), fireMat);
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.12 * scale, 0.42 * scale, 4), coreMat);
  head.position.y = 0.92 * scale;
  for (let f = 0; f < 3; f++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.024 * scale, 0.38 * scale, 0.22 * scale), fireMat);
    const a = (f / 3) * Math.PI * 2;
    fin.position.set(Math.cos(a) * 0.07 * scale, -0.62 * scale, Math.sin(a) * 0.07 * scale);
    fin.rotation.y = a;
    g.add(fin);
  }
  g.add(shaft, head);
  return g;
}

// Sculpted 3D Flapping Fire Phoenix for Hỏa [Q]!
function createSculptedFirePhoenix(scale = 1.0) {
  const g = new THREE.Group();
  const flameGold = new THREE.MeshStandardMaterial({ color: 0xffb703, emissive: 0xff6a00, emissiveIntensity: 1.45, roughness: 0.2 });
  const crimsonMat = new THREE.MeshStandardMaterial({ color: 0xff3b1f, emissive: 0xd91f00, emissiveIntensity: 1.35, roughness: 0.25, side: THREE.DoubleSide });
  const coreMat = new THREE.MeshBasicMaterial({ color: 0xfff3b0 });

  // Streamlined phoenix torso & neck facing +Z
  const torso = new THREE.Mesh(new THREE.ConeGeometry(0.42 * scale, 2.0 * scale, 8), flameGold);
  torso.rotation.x = Math.PI / 2;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28 * scale, 10, 10), coreMat);
  head.position.set(0, 0.24 * scale, 1.05 * scale);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.11 * scale, 0.48 * scale, 4), flameGold);
  beak.rotation.x = Math.PI / 2 + 0.15;
  beak.position.set(0, 0.18 * scale, 1.38 * scale);
  const crest = new THREE.Mesh(new THREE.ConeGeometry(0.12 * scale, 0.65 * scale, 4), crimsonMat);
  crest.rotation.x = -0.75;
  crest.position.set(0, 0.48 * scale, 0.88 * scale);
  g.add(torso, head, beak, crest);

  // Articulated Left & Right Layered Flame Wings
  const buildWing = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.28 * scale, 0.12 * scale, 0.2 * scale);
    for (let f = 0; f < 6; f++) {
      const len = (1.35 + f * 0.34) * scale;
      const feather = new THREE.Mesh(new THREE.ConeGeometry(0.19 * scale, len, 4), f % 2 === 0 ? flameGold : crimsonMat);
      feather.scale.set(1.0, 1.0, 0.22);
      feather.rotation.z = -side * (Math.PI / 2 - 0.18 + f * 0.04);
      feather.rotation.y = -side * (f * 0.11);
      feather.position.set(side * (0.65 + f * 0.32) * scale, 0.12 * scale, (0.35 - f * 0.26) * scale);
      pivot.add(feather);
    }
    return pivot;
  };
  const leftWing = buildWing(-1);
  const rightWing = buildWing(1);
  g.add(leftWing, rightWing);
  g.userData.leftWing = leftWing;
  g.userData.rightWing = rightWing;

  // 3 Flowing Golden-Crimson Tail Plume Ribbons
  for (let t = -1; t <= 1; t++) {
    const pts = [
      new THREE.Vector3(t * 0.15 * scale, 0, -0.8 * scale),
      new THREE.Vector3(t * 0.45 * scale, 0.25 * scale, -1.9 * scale),
      new THREE.Vector3(t * 0.22 * scale, -0.18 * scale, -3.1 * scale),
      new THREE.Vector3(t * 0.55 * scale, 0.15 * scale, -4.2 * scale)
    ];
    const plume = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 18, (t === 0 ? 0.12 : 0.085) * scale, 6, false),
      t === 0 ? coreMat : crimsonMat
    );
    g.add(plume);
  }
  return g;
}

// Sculpted 3D Colossal Carved Stone & Bronze Titan Fist for Thổ [Q]!
function createSculptedStoneFist(scale = 1.0) {
  const g = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x8f5d34, emissive: 0x5c3412, emissiveIntensity: 0.42, roughness: 0.82 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xdca03a, emissive: 0x996515, emissiveIntensity: 0.65, metalness: 0.85, roughness: 0.28 });

  const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.42 * scale, 0.55 * scale, 1.35 * scale, 7), stoneMat);
  wrist.position.y = 0.68 * scale;
  const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.48 * scale, 0.09 * scale, 6, 8), bronzeMat);
  cuff.rotation.x = Math.PI / 2;
  cuff.position.y = 1.18 * scale;
  const palm = new THREE.Mesh(new THREE.BoxGeometry(1.1 * scale, 0.92 * scale, 0.48 * scale), stoneMat);
  palm.position.y = 1.72 * scale;
  const runePlate = new THREE.Mesh(new THREE.OctahedronGeometry(0.24 * scale, 0), bronzeMat);
  runePlate.scale.set(1, 1.2, 0.4);
  runePlate.position.set(0, 1.72 * scale, 0.26 * scale);
  g.add(wrist, cuff, palm, runePlate);

  // 4 Articulated Curling Stone Fingers + Opposable Thumb
  for (let i = 0; i < 4; i++) {
    const fx = (-0.42 + i * 0.28) * scale;
    const fBase = new THREE.Mesh(new THREE.BoxGeometry(0.22 * scale, 0.62 * scale, 0.24 * scale), stoneMat);
    fBase.position.set(fx, 2.38 * scale, 0.08 * scale);
    fBase.rotation.x = 0.34;
    const fTip = new THREE.Mesh(new THREE.BoxGeometry(0.2 * scale, 0.46 * scale, 0.22 * scale), bronzeMat);
    fTip.position.set(fx, 2.74 * scale, 0.34 * scale);
    fTip.rotation.x = 0.92;
    g.add(fBase, fTip);
  }
  const thumb = new THREE.Mesh(new THREE.BoxGeometry(0.25 * scale, 0.62 * scale, 0.26 * scale), stoneMat);
  thumb.position.set(0.68 * scale, 1.95 * scale, 0.28 * scale);
  thumb.rotation.set(0.55, 0, -0.58);
  g.add(thumb);
  return g;
}

// Sculpted 3D Colossal Mother-Earth Warhammer for Thổ [R]!
function createSculptedTitanWarhammer(scale = 1.0) {
  const g = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x8d5c34, emissive: 0x6b3f16, emissiveIntensity: 0.48, roughness: 0.72 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xe2a83c, emissive: 0xb57a1a, emissiveIntensity: 0.75, metalness: 0.88, roughness: 0.24 });
  const amberCore = new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: 0xf59e0b, emissiveIntensity: 1.65, roughness: 0.15 });

  // Pivot at bottom of handle (y=0) so swinging down from sky rotates naturally!
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.22 * scale, 6.2 * scale, 8), bronzeMat);
  shaft.position.y = 3.1 * scale;
  const pommel = new THREE.Mesh(new THREE.TorusGeometry(0.32 * scale, 0.09 * scale, 8, 14), bronzeMat);
  pommel.position.y = -0.1 * scale;

  const head = new THREE.Mesh(new THREE.CylinderGeometry(1.15 * scale, 1.15 * scale, 3.6 * scale, 8), stoneMat);
  head.rotation.z = Math.PI / 2;
  head.position.y = 6.2 * scale;

  const centerBand = new THREE.Mesh(new THREE.CylinderGeometry(1.24 * scale, 1.24 * scale, 1.15 * scale, 8), bronzeMat);
  centerBand.rotation.z = Math.PI / 2;
  centerBand.position.y = 6.2 * scale;

  [-1, 1].forEach((side) => {
    const faceCap = new THREE.Mesh(new THREE.CylinderGeometry(1.18 * scale, 1.24 * scale, 0.36 * scale, 8), bronzeMat);
    faceCap.rotation.z = Math.PI / 2;
    faceCap.position.set(side * 1.82 * scale, 6.2 * scale, 0);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.56 * scale, 0), amberCore);
    gem.scale.set(1.0, 1.25, 0.42);
    gem.position.set(0, 6.2 * scale, side * 1.25 * scale);
    g.add(faceCap, gem);
  });

  g.add(shaft, pommel, head, centerBand);
  return g;
}

/**
 * Spawns 25 RADICALLY DISTINCT sculpted 3D VFX (5 Elements x 5 Unique Archetypes)!
 * Zero shared templates across elements.
 */
export function spawnBespokeSkillVFX({ scene, vfxEffects, element, skillIdx, playerPos, playerFacing }) {
  const assets = getVFXAssets();
  const fwd = new THREE.Vector3(Math.sin(playerFacing), 0, Math.cos(playerFacing));
  const right = new THREE.Vector3(fwd.z, 0, -fwd.x);
  const origin = playerPos.clone().add(new THREE.Vector3(0, 1.35, 0));

  const addEffect = (mesh, maxAge, update) => {
    scene.add(mesh);
    vfxEffects.push({ mesh, age: 0, maxAge, update });
  };

  const addShockRing = (center, colorHex, maxScale, maxAge, yOff = 0.14) => {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.95, 42),
      new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(center.x, center.y + yOff, center.z);
    addEffect(ring, maxAge, (dt, age, ma) => {
      const s = 1 + (age / ma) * maxScale;
      ring.scale.set(s, s, 1);
      ring.material.opacity = Math.max(0, 0.85 * (1 - age / ma));
    });
  };

  const id = element.id;

  // =========================================================================
  // 1. HỆ KIM — KIẾM SĨ BẬC THẦY (X-Slash, Blink Afterimages, Back-Wing Flying Swords, 8m Vertical Cleave, 16m Sky Excalibur)
  // =========================================================================
  if (id === 'kim') {
    if (skillIdx === 0) {
      // [1] Hoàng Kim Thập Tự Trảm: Twin Crossed Golden-Obsidian X-Slash Crescent Blades streaking forward!
      const xSlash = new THREE.Group();
      const goldBlade = new THREE.MeshStandardMaterial({ color: 0xffe484, emissive: 0xf5c542, emissiveIntensity: 1.5, metalness: 0.92, roughness: 0.15 });
      const darkEdge = new THREE.MeshStandardMaterial({ color: 0x2a241d, emissive: 0x996d14, emissiveIntensity: 0.6, metalness: 0.8 });
      const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      [-0.74, 0.74].forEach((tilt) => {
        const bladeArc = new THREE.Group();
        // Curved crescent sweeping cleanly forward in local YZ plane, then tilted into a crisp 3D "X"!
        const outer = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.12, 8, 28, Math.PI * 0.82), goldBlade);
        const inner = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.055, 6, 24, Math.PI * 0.78), coreMat);
        const backing = new THREE.Mesh(new THREE.TorusGeometry(1.30, 0.08, 6, 20, Math.PI * 0.74), darkEdge);
        outer.rotation.set(0, Math.PI / 2, -Math.PI * 0.41);
        inner.rotation.set(0, Math.PI / 2, -Math.PI * 0.39);
        backing.rotation.set(0, Math.PI / 2, -Math.PI * 0.37);
        bladeArc.add(outer, inner, backing);
        bladeArc.rotation.z = tilt;
        xSlash.add(bladeArc);
      });
      // Trailing golden diamond sparks
      for (let i = 0; i < 8; i++) {
        const sp = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), goldBlade);
        sp.position.set(((i % 4) - 1.5) * 0.72, ((i % 2) - 0.5) * 0.95, -0.5 - i * 0.22);
        xSlash.add(sp);
      }
      xSlash.position.copy(origin).addScaledVector(fwd, 1.3);
      xSlash.rotation.y = playerFacing;
      addEffect(xSlash, 0.62, (dt, age, ma) => {
        xSlash.position.addScaledVector(fwd, 18 * dt);
        xSlash.scale.setScalar(1 + (age / ma) * 0.55);
        if (age > ma * 0.7) xSlash.scale.multiplyScalar(Math.max(0.05, (ma - age) / (ma * 0.3)));
      });
    } else if (skillIdx === 1) {
      // [2] Thuấn Bộ Kiếm Ảnh: 10m Golden Blink-Dash Line + 3 Luminous Sword-Stance Afterimages!
      const dashGroup = new THREE.Group();
      dashGroup.position.copy(playerPos);
      dashGroup.rotation.y = playerFacing;

      const trailMat = new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
      const ribbon = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 10.2), trailMat);
      ribbon.rotation.x = -Math.PI / 2;
      ribbon.position.set(0, 1.25, 5.1);
      dashGroup.add(ribbon);

      // 3 Glowing Golden Swordsman Phantom Afterimages + Cross-Slash Streaks along the 10m dash
      for (let i = 0; i < 3; i++) {
        const zOff = 2.0 + i * 3.1;
        const phantom = new THREE.Group();
        phantom.position.set((i % 2 === 0 ? -0.45 : 0.45), 0, zOff);
        const bodyGlow = new THREE.MeshBasicMaterial({ color: 0xf5c542, transparent: true, opacity: 0.68, blending: THREE.AdditiveBlending });
        const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.18, 1.25, 8), bodyGlow);
        torso.position.y = 1.15;
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), bodyGlow);
        head.position.y = 1.98;
        const sw = createSculptedSword(1.05);
        sw.position.set(0.35, 1.25, 0.35);
        sw.rotation.set(1.05, 0, i % 2 === 0 ? -0.8 : 0.8);
        const slashLine = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.08, 0.08), trailMat);
        slashLine.position.set(0, 1.35, 0.2);
        slashLine.rotation.z = i % 2 === 0 ? 0.52 : -0.52;
        phantom.add(torso, head, sw, slashLine);
        dashGroup.add(phantom);
      }

      addEffect(dashGroup, 1.15, (dt, age, ma) => {
        const fade = Math.max(0.01, 1 - age / ma);
        trailMat.opacity = 0.85 * fade;
        dashGroup.scale.set(1, 1, Math.min(1, age * 5.2 + 0.15));
      });
    } else if (skillIdx === 2) {
      // [3] Thạch Kiếm Luân Hồi: 6 Sculpted Stone-Gold Flying Swords hovering in a Wing-Fan Halo behind back -> firing sequentially forward!
      const wingCenter = origin.clone().addScaledVector(fwd, -0.55);
      for (let i = 0; i < 6; i++) {
        const spread = (i - 2.5) * 0.34;
        const sideOffset = (i - 2.5) * 0.62;
        const heightOffset = 1.25 - Math.abs(i - 2.5) * 0.24;
        const sw = createSculptedSword(0.92);
        const startPos = wingCenter.clone().addScaledVector(right, sideOffset);
        startPos.y = playerPos.y + heightOffset + 0.8;
        sw.position.copy(startPos);
        sw.lookAt(startPos.clone().addScaledVector(fwd, 12));
        sw.rotateX(Math.PI / 2);

        const launchTime = 0.42 + i * 0.11;
        addEffect(sw, 1.55, (dt, age, ma) => {
          if (age < launchTime) {
            // Hovering dramatically behind shoulders in wing-arc formation
            const hoverY = Math.sin(age * 8 + i) * 0.1;
            sw.position.y = startPos.y + hoverY;
            sw.rotation.z = spread * 0.35;
          } else {
            // Launch forward like guided golden sword missiles!
            const dir = fwd.clone().addScaledVector(right, -spread * 0.12).normalize();
            sw.position.addScaledVector(dir, 26 * dt);
            sw.rotateY(dt * 10);
            if (age > ma - 0.28) sw.scale.setScalar(Math.max(0.01, (ma - age) / 0.28));
          }
        });
      }
    } else if (skillIdx === 3) {
      // [Q] Cự Thạch Trảm Thiên: Colossal 8m Stone-Gold Greatsword swings straight down -> tears open a 12m Glowing Golden Fissure!
      const cleaveGroup = new THREE.Group();
      cleaveGroup.position.copy(playerPos).addScaledVector(fwd, 1.4);
      cleaveGroup.rotation.y = playerFacing;

      const giantSw = createSculptedSword(3.8);
      giantSw.position.set(0, 2.2, 0);
      giantSw.rotation.x = -0.95; // raised overhead initially!
      cleaveGroup.add(giantSw);

      // Glowing 12m Golden Ground Rift + Erupting Golden Crystal Blades along the cleave line
      const riftGroup = new THREE.Group();
      const riftBeam = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.14, 12.2),
        new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending })
      );
      riftBeam.position.set(0, 0.12, 6.2);
      riftGroup.add(riftBeam);

      const shardMat = new THREE.MeshStandardMaterial({ color: 0xf5c542, emissive: 0xd99b26, emissiveIntensity: 1.2, metalness: 0.9, roughness: 0.2 });
      for (let s = 0; s < 10; s++) {
        const bladeTooth = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.9 + (s % 3) * 0.75, 4), shardMat);
        bladeTooth.position.set((s % 2 === 0 ? -0.68 : 0.68), 0.85, 1.8 + s * 1.05);
        bladeTooth.rotation.z = s % 2 === 0 ? 0.24 : -0.24;
        riftGroup.add(bladeTooth);
      }
      riftGroup.scale.set(1, 0.01, 0.01);
      cleaveGroup.add(riftGroup);

      addEffect(cleaveGroup, 1.85, (dt, age, ma) => {
        const swingP = Math.min(1, age / 0.36);
        const eased = 1 - Math.pow(1 - swingP, 3);
        giantSw.rotation.x = -0.95 + eased * 2.48; // chops dramatically down onto ground!
        if (age >= 0.3) {
          const rP = Math.min(1, (age - 0.3) / 0.26);
          riftGroup.scale.set(1, rP, rP);
        }
        if (age > ma - 0.4) {
          const fade = Math.max(0.01, (ma - age) / 0.4);
          cleaveGroup.scale.setScalar(fade);
        }
      });
    } else {
      // [R] Đỉnh Đá Mẹ Phán Quyết: Golden Sky Seal -> 16-Meter Mythic Motherstone Excalibur drops from clouds + 12 Starburst Crystal Pillars!
      const impactPos = playerPos.clone().addScaledVector(fwd, 5.5);
      addShockRing(impactPos, 0xf5c542, 15, 2.2);

      const skySeal = new THREE.Mesh(
        new THREE.RingGeometry(4.2, 5.1, 8),
        new THREE.MeshBasicMaterial({ color: 0xffe484, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
      );
      skySeal.rotation.x = Math.PI / 2;
      skySeal.position.set(impactPos.x, impactPos.y + 11.4, impactPos.z);
      addEffect(skySeal, 2.4, (dt, age, ma) => {
        skySeal.rotation.z += dt * 2.4;
        skySeal.material.opacity = Math.max(0, 0.92 * (1 - age / ma));
      });

      const colossalBlade = createSculptedSword(4.5);
      colossalBlade.rotation.x = Math.PI; // point straight down
      colossalBlade.position.set(impactPos.x, impactPos.y + 18.5, impactPos.z);
      addEffect(colossalBlade, 2.6, (dt, age, ma) => {
        const dropP = Math.min(1, age / 0.45);
        colossalBlade.position.y = impactPos.y + 18.5 - dropP * dropP * 9.8; // ornate winged crossguard & Yellow Stone clearly visible at y=8.7!
        if (age > ma - 0.45) colossalBlade.scale.setScalar(Math.max(0.01, (ma - age) / 0.45));
      });

      // 12 Radial Golden-Obsidian Crystal Monoliths bursting outward around impact
      const monoMat = new THREE.MeshStandardMaterial({ color: 0x383126, emissive: 0xeab308, emissiveIntensity: 0.72, metalness: 0.82, roughness: 0.25 });
      const burstGroup = new THREE.Group();
      burstGroup.position.copy(impactPos);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const r = i % 2 === 0 ? 4.8 : 7.2;
        const pillar = new THREE.Mesh(new THREE.ConeGeometry(0.62, 4.2 + (i % 3) * 1.4, 5), monoMat);
        pillar.position.set(Math.cos(a) * r, 1.8, Math.sin(a) * r);
        pillar.rotation.z = -Math.cos(a) * 0.34;
        pillar.rotation.x = Math.sin(a) * 0.34;
        burstGroup.add(pillar);
      }
      burstGroup.scale.set(0.01, 0.01, 0.01);
      addEffect(burstGroup, 2.5, (dt, age, ma) => {
        if (age < 0.42) return;
        const p = Math.min(1, (age - 0.42) / 0.25);
        const fade = age > ma - 0.45 ? Math.max(0.01, (ma - age) / 0.45) : 1;
        burstGroup.scale.setScalar(p * fade);
      });
    }
    return;
  }

  // =========================================================================
  // 2. HỆ MỘC — PHÁP SƯ THIÊN NHIÊN (Parabolic Bloom Seed, 8m Living Thorn Wall, Healing Sanctuary Dome, Crawling Ancient Roots, 15m World Tree!)
  // =========================================================================
  if (id === 'moc') {
    const vineMat = new THREE.MeshStandardMaterial({ color: 0x16803c, emissive: 0x15803d, emissiveIntensity: 0.65, roughness: 0.6 });
    const blossomMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xa3e635, emissiveIntensity: 1.0, roughness: 0.3 });

    if (skillIdx === 0) {
      // [1] Hạt Giống Nở Rộ: Glowing Seed Orb flies in parabolic arc -> bursts into a Lush Blooming Thorn-Lotus Cluster!
      const landPos = playerPos.clone().addScaledVector(fwd, 7.2);
      const seedOrb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.32, 1),
        new THREE.MeshStandardMaterial({ color: 0x86efac, emissive: 0x22c55e, emissiveIntensity: 1.5 })
      );
      seedOrb.position.copy(origin);
      addEffect(seedOrb, 0.42, (dt, age, ma) => {
        const u = Math.min(1, age / ma);
        seedOrb.position.lerpVectors(origin, landPos, u);
        seedOrb.position.y += Math.sin(u * Math.PI) * 3.1;
        seedOrb.rotation.y += dt * 10;
      });

      const bloomCluster = new THREE.Group();
      bloomCluster.position.copy(landPos);
      bloomCluster.add(createBloomingLotus(1.85));
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.4;
        const sub = createBloomingLotus(1.05);
        sub.position.set(Math.cos(a) * 1.45, 0.02, Math.sin(a) * 1.45);
        bloomCluster.add(sub);
      }
      for (let l = 0; l < 10; l++) {
        const lf = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.leafTex, transparent: true, depthWrite: false }));
        const a = (l / 10) * Math.PI * 2;
        lf.scale.set(0.7, 0.7, 1);
        lf.position.set(Math.cos(a) * 1.6, 0.8 + (l % 3) * 0.55, Math.sin(a) * 1.6);
        bloomCluster.add(lf);
      }
      bloomCluster.scale.setScalar(0.01);
      addEffect(bloomCluster, 1.35, (dt, age, ma) => {
        if (age < 0.36) return;
        const p = Math.min(1, (age - 0.36) / 0.22);
        const fade = age > ma - 0.3 ? Math.max(0.01, (ma - age) / 0.3) : 1;
        bloomCluster.scale.setScalar(p * fade);
        bloomCluster.rotation.y += dt * 0.8;
      });
    } else if (skillIdx === 1) {
      // [2] Tường Gai Trường Sinh: Wide 8.5m Curved Living Botanical Thorn & Blossom Barrier Wall right ahead!
      const wallGroup = new THREE.Group();
      wallGroup.position.copy(playerPos).addScaledVector(fwd, 4.4);
      wallGroup.rotation.y = playerFacing;

      for (let arch = 0; arch < 7; arch++) {
        const u = (arch - 3) / 3; // -1 .. +1
        const xBase = u * 3.8;
        const zCurve = -u * u * 1.35;
        const h = 3.1 - Math.abs(u) * 0.75;
        const pts = [
          new THREE.Vector3(xBase - 0.55, 0, zCurve),
          new THREE.Vector3(xBase - 0.25, h * 0.65, zCurve + 0.2),
          new THREE.Vector3(xBase + 0.15, h, zCurve - 0.1),
          new THREE.Vector3(xBase + 0.6, h * 0.45, zCurve + 0.15),
          new THREE.Vector3(xBase + 0.75, 0, zCurve)
        ];
        wallGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 22, 0.17, 7, false), vineMat));

        // Giant glowing thorns & white-green forest blossoms on each vine arch
        const thorn = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.72, 4), blossomMat);
        thorn.position.set(xBase + 0.1, h + 0.22, zCurve + 0.1);
        thorn.rotation.x = 0.25;
        wallGroup.add(thorn);

        const leafCard = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.leafTex, transparent: true, depthWrite: false }));
        leafCard.scale.set(1.1, 1.1, 1);
        leafCard.position.set(xBase, h * 0.78, zCurve + 0.25);
        wallGroup.add(leafCard);

        if (arch % 2 === 0) {
          const fl = createBloomingLotus(0.65);
          fl.position.set(xBase, h * 0.45, zCurve + 0.35);
          fl.rotation.x = Math.PI / 2.2;
          wallGroup.add(fl);
        }
      }

      wallGroup.scale.set(1, 0.02, 1);
      addEffect(wallGroup, 2.6, (dt, age, ma) => {
        const p = age / ma;
        const grow = p < 0.18 ? p / 0.18 : p > 0.8 ? Math.max(0.01, (1 - p) / 0.2) : 1;
        wallGroup.scale.set(1, grow, 1);
      });
    } else if (skillIdx === 2) {
      // [3] Suối Nguồn Thanh Tẩy: Radiant 3D Botanical Cathedral Sanctuary Dome + Rising Healing Mist & Butterflies!
      const dome = new THREE.Group();
      dome.position.copy(playerPos);

      // 6 Intersecting Gothic Living-Vine Arches forming a luminous sanctuary gazebo!
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI;
        const pts = [];
        for (let s = 0; s <= 14; s++) {
          const u = s / 14;
          const ang = u * Math.PI;
          pts.push(new THREE.Vector3(Math.cos(a) * Math.cos(ang) * 3.4, Math.sin(ang) * 4.2, Math.sin(a) * Math.cos(ang) * 3.4));
        }
        dome.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 28, 0.11, 6, false), vineMat));
      }

      // Translucent emerald sanctuary glass hemisphere + floating lotus crown at apex
      const shell = new THREE.Mesh(
        new THREE.SphereGeometry(3.38, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5),
        new THREE.MeshStandardMaterial({ color: 0x4ade80, emissive: 0x22c55e, emissiveIntensity: 0.45, transparent: true, opacity: 0.18, side: THREE.DoubleSide })
      );
      dome.add(shell);

      const crownLotus = createBloomingLotus(1.45);
      crownLotus.position.y = 4.15;
      dome.add(crownLotus);

      // Rising healing mist puffs & 10 fluttering butterflies inside the Sanctuary
      const motes = [];
      for (let m = 0; m < 10; m++) {
        const bf = createButterflyMesh(m % 2 === 0 ? 0x86efac : 0xfef08a);
        const a = (m / 10) * Math.PI * 2;
        dome.add(bf);
        motes.push({ bf, a, r: 1.4 + (m % 3) * 0.65, yOff: (m % 4) * 0.85 });
      }

      addEffect(dome, 3.6, (dt, age, ma) => {
        const p = age / ma;
        const sc = p < 0.16 ? p / 0.16 : p > 0.82 ? Math.max(0.01, (1 - p) / 0.18) : 1;
        dome.scale.setScalar(sc);
        crownLotus.rotation.y += dt * 1.4;
        for (const m of motes) {
          const ang = m.a + age * 1.6;
          m.bf.position.set(Math.cos(ang) * m.r, 0.4 + ((age * 1.3 + m.yOff) % 3.2), Math.sin(ang) * m.r);
          m.bf.rotation.y = -ang;
          const flap = Math.sin(age * 16 + m.a) * 0.78;
          m.bf.userData.leftW.rotation.y = flap;
          m.bf.userData.rightW.rotation.y = Math.PI - flap;
        }
      });
    } else if (skillIdx === 3) {
      // [Q] Cánh Đồng Rễ Cổ Thụ: 6 Long Branching 3D Ancient Tree Roots crawling 13m across ground + Coiling Vine-Whip Tendrils!
      const rootField = new THREE.Group();
      rootField.position.copy(playerPos);
      rootField.rotation.y = playerFacing;

      for (let r = 0; r < 6; r++) {
        const spread = ((r - 2.5) / 2.5) * 1.18;
        const pts = [];
        for (let s = 0; s <= 14; s++) {
          const d = 0.8 + s * 0.92;
          const wiggle = Math.sin(s * 0.75 + r * 1.3) * 0.65;
          const px = Math.sin(spread) * d + Math.cos(spread) * wiggle;
          const pz = Math.cos(spread) * d - Math.sin(spread) * wiggle;
          const py = 0.12 + Math.abs(Math.sin(s * 0.65 + r)) * 0.68;
          pts.push(new THREE.Vector3(px, py, pz));
        }
        rootField.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, 0.18, 7, false), vineMat));

        // Spiraling upright snare-tendril rising at the tip of every root!
        const endPt = pts[pts.length - 1];
        const snarePts = [];
        for (let k = 0; k <= 12; k++) {
          const u = k / 12;
          const a = u * Math.PI * 3.5;
          const rad = 0.65 * (1 - u * 0.65);
          snarePts.push(new THREE.Vector3(endPt.x + Math.cos(a) * rad, u * 3.4, endPt.z + Math.sin(a) * rad));
        }
        rootField.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(snarePts), 22, 0.12, 6, false), vineMat));
        const tipFlower = createBloomingLotus(0.95);
        tipFlower.position.set(endPt.x, 0.08, endPt.z);
        rootField.add(tipFlower);
      }

      rootField.scale.set(0.05, 0.05, 0.05);
      addEffect(rootField, 2.3, (dt, age, ma) => {
        const p = age / ma;
        const grow = p < 0.26 ? p / 0.26 : p > 0.78 ? Math.max(0.01, (1 - p) / 0.22) : 1;
        rootField.scale.set(grow, grow, grow);
      });
    } else {
      // [R] Cây Thế Giới Khởi Nguyên: Colossal 15m Luminous World Tree + 8 Sprawling Glowing Roots + Leaf Rain + 18 Spirit Butterflies!
      addShockRing(playerPos, 0x4ade80, 14, 2.4);
      const treeGroup = new THREE.Group();
      treeGroup.position.copy(playerPos).addScaledVector(fwd, -1.8);

      const barkGlow = new THREE.MeshStandardMaterial({ color: 0x6ee7b7, emissive: 0x16a34a, emissiveIntensity: 0.92, roughness: 0.3, transparent: true, opacity: 0.94 });
      const trunkCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0.45, 4.2, 0.25),
        new THREE.Vector3(-0.3, 8.6, -0.15),
        new THREE.Vector3(0, 12.6, 0)
      ]);
      treeGroup.add(new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 22, 0.85, 10, false), barkGlow));

      // 8 Massive Sprawling Glowing Surface Roots radiating 7m outward
      for (let r = 0; r < 8; r++) {
        const a = (r / 8) * Math.PI * 2;
        const rPts = [
          new THREE.Vector3(Math.cos(a) * 0.7, 2.2, Math.sin(a) * 0.7),
          new THREE.Vector3(Math.cos(a) * 2.8, 0.75, Math.sin(a) * 2.8),
          new THREE.Vector3(Math.cos(a + 0.18) * 5.4, 0.28, Math.sin(a + 0.18) * 5.4),
          new THREE.Vector3(Math.cos(a + 0.25) * 7.2, 0.08, Math.sin(a + 0.25) * 7.2)
        ];
        treeGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rPts), 16, 0.24, 7, false), barkGlow));
      }

      // Layered Painterly Emerald World-Tree Canopy
      const canopyMat = new THREE.MeshBasicMaterial({ map: assets.leafClusterTex, alphaTest: 0.25, side: THREE.DoubleSide, transparent: true, opacity: 0.96 });
      const cardGeo = new THREE.PlaneGeometry(7.0, 7.0);
      for (let c = 0; c < 22; c++) {
        const a = (c / 22) * Math.PI * 2;
        const rad = 1.4 + (c % 4) * 1.6;
        const card = new THREE.Mesh(cardGeo, canopyMat);
        card.position.set(Math.cos(a) * rad, 11.4 + (c % 3) * 1.3, Math.sin(a) * rad);
        card.rotation.set(((c % 3) - 1) * 0.42, a, 0);
        treeGroup.add(card);
      }

      // 18 Flapping Spirit Butterflies + Falling Luminous Leaf Rain
      const bfs = [];
      for (let b = 0; b < 18; b++) {
        const bf = createButterflyMesh(b % 2 === 0 ? 0x86efac : 0xfde047);
        treeGroup.add(bf);
        bfs.push({ mesh: bf, a: (b / 18) * Math.PI * 2, r: 2.6 + (b % 4) * 1.5, y: 1.5 + (b % 5) * 2.0 });
      }
      const rainLeaves = [];
      for (let l = 0; l < 18; l++) {
        const lf = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.leafTex, transparent: true, depthWrite: false }));
        lf.scale.set(0.65, 0.65, 1);
        treeGroup.add(lf);
        rainLeaves.push({ lf, a: (l / 18) * Math.PI * 2, r: 1.8 + (l % 4) * 1.7, phase: l * 0.6 });
      }

      treeGroup.scale.setScalar(0.05);
      addEffect(treeGroup, 3.2, (dt, age, ma) => {
        const p = age / ma;
        const grow = p < 0.22 ? p / 0.22 : p > 0.78 ? Math.max(0.01, (1 - p) / 0.22) : 1;
        treeGroup.scale.setScalar(grow);
        treeGroup.rotation.y += dt * 0.22;
        for (const b of bfs) {
          const ang = b.a + age * 1.8;
          b.mesh.position.set(Math.cos(ang) * (b.r + age * 0.8), b.y + Math.sin(age * 4 + b.a) * 0.55, Math.sin(ang) * (b.r + age * 0.8));
          const flap = Math.sin(age * 18 + b.a) * 0.82;
          b.mesh.userData.leftW.rotation.y = flap;
          b.mesh.userData.rightW.rotation.y = Math.PI - flap;
        }
        for (const rl of rainLeaves) {
          const dropY = 11.2 - ((age * 3.8 + rl.phase * 2.4) % 10.6);
          rl.lf.position.set(Math.cos(rl.a + age) * rl.r, Math.max(0.2, dropY), Math.sin(rl.a + age) * rl.r);
        }
      });
    }
    return;
  }

  // =========================================================================
  // 3. HỆ THỦY — HẢI CHIẾN LƯỚT SÓNG (Triple Hydro Lances, Wave-Surf Dash, Twin Water Dragons, Geyser Launch-Plunge, 20m Tsunami Leviathan Wall!)
  // =========================================================================
  if (id === 'thuy') {
    if (skillIdx === 0) {
      // [1] Đinh Ba Liên Hoàn Thích: Rapid 3-Burst Staggered Helical Water Lances!
      const offsets = [-0.65, 0.65, 0];
      offsets.forEach((sideOff, idx) => {
        const tri = createHydroTrident(idx === 2 ? 1.15 : 0.85);
        // Wrap spiral water helix around each trident
        const hPts = [];
        for (let s = 0; s <= 14; s++) {
          const u = s / 14;
          const a = u * Math.PI * 4;
          hPts.push(new THREE.Vector3(Math.cos(a) * 0.26, -0.8 + u * 2.6, Math.sin(a) * 0.26));
        }
        tri.add(new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hPts), 22, 0.045, 5, false),
          new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.85 })
        ));

        const start = origin.clone().addScaledVector(right, sideOff);
        tri.position.copy(start);
        tri.lookAt(start.clone().add(fwd));
        tri.rotateX(Math.PI / 2);
        const delay = idx * 0.09;
        addEffect(tri, 0.78, (dt, age, ma) => {
          if (age < delay) {
            tri.visible = false;
            return;
          }
          tri.visible = true;
          tri.position.addScaledVector(fwd, 23 * dt);
          tri.rotateY(dt * 11);
          if (age > ma - 0.18) tri.scale.setScalar(Math.max(0.01, (ma - age) / 0.18));
        });
      });
    } else if (skillIdx === 1) {
      // [2] Lướt Sóng Bạch Triều: Wide Sculpted Curling 3D Ocean Wave Crest surging forward + Spraying Droplets!
      const waveGroup = new THREE.Group();
      const waveArc = new THREE.Mesh(
        new THREE.CylinderGeometry(1.75, 2.2, 4.2, 18, 1, true, 0, Math.PI * 0.92),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.85, transparent: true, opacity: 0.84, side: THREE.DoubleSide })
      );
      waveArc.rotation.z = Math.PI / 2;
      waveArc.position.set(0, 1.15, 0);
      const foamCrest = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.36, 4.35, 12),
        new THREE.MeshBasicMaterial({ color: 0xf0f9ff, transparent: true, opacity: 0.94 })
      );
      foamCrest.rotation.z = Math.PI / 2;
      foamCrest.position.set(0, 2.45, 1.1);
      waveGroup.add(waveArc, foamCrest);
      waveGroup.position.copy(playerPos);
      waveGroup.rotation.y = playerFacing;

      addEffect(waveGroup, 0.95, (dt, age, ma) => {
        waveGroup.position.addScaledVector(fwd, 13.5 * dt);
        const s = 1 + age * 0.45;
        waveGroup.scale.set(s, Math.max(0.15, 1 - (age / ma) * 0.42), s);
      });

      for (let d = 0; d < 18; d++) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.dropletTex, transparent: true, depthWrite: false }));
        sp.scale.set(0.55, 0.55, 1);
        const side = ((d % 9) - 4) * 0.45;
        sp.position.copy(playerPos).addScaledVector(right, side).add(new THREE.Vector3(0, 0.8 + (d % 3) * 0.5, 0));
        const vel = fwd.clone().multiplyScalar(10 + (d % 4) * 2.2).add(new THREE.Vector3(0, 3.6 + (d % 3) * 1.4, 0)).addScaledVector(right, side * 0.8);
        addEffect(sp, 0.82, (dt, age, ma) => {
          vel.y -= 11 * dt;
          sp.position.addScaledVector(vel, dt);
          sp.material.opacity = Math.max(0, 1 - age / ma);
        });
      }
    } else if (skillIdx === 2) {
      // [3] Thủy Long Song Quyển: TWO Sculpted 3D Sapphire Water Dragons spiraling in a Double-Helix 16m forward!
      const dragonsGroup = new THREE.Group();
      dragonsGroup.position.copy(playerPos).add(new THREE.Vector3(0, 1.85, 0));
      dragonsGroup.rotation.y = playerFacing;

      const d1 = createSculptedWaterDragon(1.05, 16);
      const d2 = createSculptedWaterDragon(1.05, 16);
      dragonsGroup.add(d1, d2);

      // Luminous water wake trail between the twin dragons
      const helixPts = [];
      for (let s = 0; s <= 24; s++) {
        const u = s / 24;
        helixPts.push(new THREE.Vector3(Math.cos(u * Math.PI * 4) * 1.25, Math.sin(u * Math.PI * 4) * 0.9, u * 5.0));
      }
      const wakeRibbon = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helixPts), 32, 0.08, 6, false),
        new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.72 })
      );
      dragonsGroup.add(wakeRibbon);

      addEffect(dragonsGroup, 1.35, (dt, age, ma) => {
        const dist = age * 12.5;
        const spin = age * 6.5;
        d1.position.set(Math.cos(spin) * 1.25, Math.sin(spin) * 0.75, dist + 2.2);
        d2.position.set(Math.cos(spin + Math.PI) * 1.25, Math.sin(spin + Math.PI) * 0.75, dist + 2.2);
        d1.rotation.z = spin * 0.4;
        d2.rotation.z = -spin * 0.4;
        wakeRibbon.position.z = Math.max(0, dist - 2.6);
        wakeRibbon.rotation.z = spin * 0.6;
        if (age > ma - 0.3) dragonsGroup.scale.setScalar(Math.max(0.01, (ma - age) / 0.3));
      });
    } else if (skillIdx === 3) {
      // [Q] Thủy Trụ Phóng Không: High-Pressure Ocean Geyser Column launching hero 7m UP + Plunge Tidal Splash Crown!
      addShockRing(playerPos, 0x38bdf8, 12, 1.6);
      const geyser = new THREE.Group();
      geyser.position.copy(playerPos);

      const column = new THREE.Mesh(
        new THREE.CylinderGeometry(1.15, 2.2, 8.6, 22, 1, true),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.95, transparent: true, opacity: 0.65, side: THREE.DoubleSide })
      );
      column.position.y = 4.3;
      geyser.add(column);

      // Twin high-pressure helical water streams shooting vertically skyward
      for (let r = 0; r < 2; r++) {
        const pts = [];
        for (let s = 0; s <= 22; s++) {
          const u = s / 22;
          const a = u * Math.PI * 5 + r * Math.PI;
          const rad = 2.1 - u * 0.85;
          pts.push(new THREE.Vector3(Math.cos(a) * rad, u * 8.8, Math.sin(a) * rad));
        }
        geyser.add(new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 36, 0.16, 7, false),
          new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.9 })
        ));
      }

      // Splash Crown Ring exploding outward at mid-height
      const crown = new THREE.Mesh(
        new THREE.CylinderGeometry(4.6, 2.0, 2.6, 20, 1, true),
        new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.62, side: THREE.DoubleSide })
      );
      crown.position.y = 1.4;
      geyser.add(crown);

      addEffect(geyser, 1.85, (dt, age, ma) => {
        geyser.rotation.y += dt * 5.8;
        const p = age / ma;
        const rise = p < 0.18 ? p / 0.18 : p > 0.76 ? Math.max(0.01, (1 - p) / 0.24) : 1;
        geyser.scale.set(1 + p * 0.3, rise, 1 + p * 0.3);
      });
    } else {
      // [R] Sóng Thần Leviathan: COLOSSAL 9m-tall x 20m-wide Curling 3D Tsunami Wall + Giant Sapphire Leviathan cresting through it!
      const tsunami = new THREE.Group();
      tsunami.position.copy(playerPos).addScaledVector(fwd, 2.5);
      tsunami.rotation.y = playerFacing;

      // Sculpted curling giant tsunami cylinder wall
      const wallBody = new THREE.Mesh(
        new THREE.CylinderGeometry(4.6, 5.4, 20.0, 24, 1, true, -0.3, Math.PI * 0.85),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0369a1, emissiveIntensity: 0.88, transparent: true, opacity: 0.84, side: THREE.DoubleSide })
      );
      wallBody.rotation.z = Math.PI / 2;
      wallBody.position.set(0, 4.3, 0);
      tsunami.add(wallBody);

      // Foaming curling wave lip across the entire 20m width
      const foamLip = new THREE.Mesh(
        new THREE.CylinderGeometry(0.92, 0.92, 20.4, 14),
        new THREE.MeshBasicMaterial({ color: 0xf0f9ff, transparent: true, opacity: 0.94 })
      );
      foamLip.rotation.z = Math.PI / 2;
      foamLip.position.set(0, 8.6, 2.5);
      tsunami.add(foamLip);

      // Giant Leviathan Sea-Serpent leaping heroically out of the top center of the Tsunami!
      const leviathan = createSculptedWaterDragon(2.25, 18);
      leviathan.position.set(0, 6.8, 3.6);
      leviathan.rotation.x = 0.32;
      tsunami.add(leviathan);

      // 28 Dynamic sea-foam spray droplets around base & crest
      for (let d = 0; d < 28; d++) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.dropletTex, transparent: true, depthWrite: false }));
        sp.scale.set(1.15, 1.15, 1);
        const wx = ((d % 14) - 6.5) * 1.45;
        sp.position.set(wx, d < 14 ? 0.7 : 8.2, d < 14 ? 3.5 : 3.2);
        tsunami.add(sp);
      }

      tsunami.scale.set(0.2, 0.1, 0.2);
      addEffect(tsunami, 2.4, (dt, age, ma) => {
        const p = age / ma;
        const grow = p < 0.2 ? p / 0.2 : p > 0.8 ? Math.max(0.01, (1 - p) / 0.2) : 1;
        tsunami.scale.set(grow, grow, grow);
        tsunami.position.addScaledVector(fwd, 7.2 * dt);
        leviathan.position.y = 6.8 + Math.sin(age * 5.0) * 0.65;
      });
    }
    return;
  }

  // =========================================================================
  // 4. HỆ HỎA — CUNG THỦ PHƯỢNG HOÀNG (Supersonic Spiral Arrow, Backflip Magma Bombs, 32m Solar Railbeam, 3D Fire Phoenix Swoop, Ngũ Hỏa Sơn Parabolic Bombs!)
  // =========================================================================
  if (id === 'hoa') {
    if (skillIdx === 0) {
      // [1] Thái Dương Xuyên Tâm Tiễn: Supersonic Blazing Arrow + 6 Concentric Flame Shock-Rings in Midair!
      const arr = createSculptedFireArrow(1.35);
      arr.position.copy(origin);
      arr.lookAt(origin.clone().add(fwd));
      arr.rotateX(Math.PI / 2);
      addEffect(arr, 0.62, (dt) => {
        arr.position.addScaledVector(fwd, 30 * dt);
        arr.rotateY(dt * 18);
      });

      for (let r = 0; r < 6; r++) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.45 + r * 0.12, 0.055, 8, 24),
          new THREE.MeshBasicMaterial({ color: r % 2 === 0 ? 0xff9f1c : 0xff4733, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })
        );
        ring.position.copy(origin).addScaledVector(fwd, 1.5 + r * 1.45);
        ring.lookAt(ring.position.clone().add(fwd));
        const delay = r * 0.04;
        ring.visible = false;
        addEffect(ring, 0.62, (dt, age, ma) => {
          if (age < delay) return;
          ring.visible = true;
          const u = (age - delay) / (ma - delay);
          ring.scale.setScalar(1 + u * 1.35);
          ring.material.opacity = Math.max(0, 0.9 * (1 - u));
        });
      }
    } else if (skillIdx === 1) {
      // [2] Phượng Vũ Hậu Nhảy: Acrobatic Backflip Vault + 3 Volcanic Magma Cluster Bombs detonating sequentially ahead!
      const magmaMat = new THREE.MeshStandardMaterial({ color: 0x3b120c, emissive: 0xff4500, emissiveIntensity: 1.5, roughness: 0.4 });
      const blastMat = new THREE.MeshBasicMaterial({ color: 0xff6a1a, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });

      const bombSpots = [
        { side: -1.8, dist: 3.4, det: 0.25 },
        { side: 0.0, dist: 4.8, det: 0.38 },
        { side: 1.8, dist: 3.4, det: 0.50 }
      ];
      bombSpots.forEach((b) => {
        const bPos = playerPos.clone().addScaledVector(fwd, b.dist).addScaledVector(right, b.side);
        const bomb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.44, 0), magmaMat);
        bomb.position.set(bPos.x, playerPos.y + 1.8, bPos.z);

        const blast = new THREE.Group();
        blast.position.set(bPos.x, playerPos.y + 0.1, bPos.z);
        const dome = new THREE.Mesh(new THREE.SphereGeometry(1.85, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), blastMat.clone());
        const flameCol = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 1.15, 4.6, 12, 1, true), blastMat.clone());
        flameCol.position.y = 2.3;
        const firePuff = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.firePuffTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
        firePuff.scale.set(3.4, 3.4, 1);
        firePuff.position.y = 1.6;
        blast.add(dome, flameCol, firePuff);
        blast.visible = false;

        addEffect(bomb, b.det + 0.06, (dt, age) => {
          const u = Math.min(1, age / b.det);
          bomb.position.y = playerPos.y + 0.45 + (1 - u * u) * 1.4;
          bomb.rotation.x += dt * 8;
        });

        addEffect(blast, 1.35, (dt, age, ma) => {
          if (age < b.det) return;
          blast.visible = true;
          const u = (age - b.det) / (ma - b.det);
          const sc = u < 0.2 ? u / 0.2 : 1 + u * 0.35;
          blast.scale.set(sc, sc, sc);
          dome.material.opacity = Math.max(0, 0.78 * (1 - u));
          flameCol.material.opacity = Math.max(0, 0.72 * (1 - u));
          firePuff.material.opacity = Math.max(0, 0.9 * (1 - u));
        });
      });
    } else if (skillIdx === 2) {
      // [3] Tia Nắng Xuyên Không: 32-Meter Continuous Solar Phoenix Railbeam + Double-Helix Flame Ribbons + Blast Rings!
      const beamGroup = new THREE.Group();
      beamGroup.position.copy(origin).addScaledVector(fwd, 0.8);
      beamGroup.rotation.y = playerFacing;

      const beamLen = 30;
      const coreBeam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.28, beamLen, 14),
        new THREE.MeshBasicMaterial({ color: 0xfff8d6 })
      );
      coreBeam.rotation.x = Math.PI / 2;
      coreBeam.position.z = beamLen / 2;

      const outerBeam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.75, 0.92, beamLen, 16, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xff5722, transparent: true, opacity: 0.64, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
      );
      outerBeam.rotation.x = Math.PI / 2;
      outerBeam.position.z = beamLen / 2;
      beamGroup.add(coreBeam, outerBeam);

      // Double-helix fire ribbons coiling around the entire 30m solar beam
      for (let h = 0; h < 2; h++) {
        const pts = [];
        for (let s = 0; s <= 32; s++) {
          const u = s / 32;
          const a = u * Math.PI * 8 + h * Math.PI;
          pts.push(new THREE.Vector3(Math.cos(a) * 1.05, Math.sin(a) * 1.05, u * beamLen));
        }
        beamGroup.add(new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.12, 6, false),
          new THREE.MeshBasicMaterial({ color: 0xffb703, transparent: true, opacity: 0.88, blending: THREE.AdditiveBlending })
        ));
      }

      // 5 Pulse acceleration rings near the muzzle
      for (let r = 0; r < 5; r++) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(1.1 + r * 0.22, 0.08, 8, 26),
          new THREE.MeshBasicMaterial({ color: 0xffcc4d, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })
        );
        ring.position.z = 1.2 + r * 2.4;
        beamGroup.add(ring);
      }

      beamGroup.scale.set(0.1, 0.1, 0.05);
      addEffect(beamGroup, 1.45, (dt, age, ma) => {
        const p = age / ma;
        const grow = p < 0.15 ? p / 0.15 : p > 0.78 ? Math.max(0.01, (1 - p) / 0.22) : 1;
        beamGroup.scale.set(grow, grow, Math.min(1, p * 6.5));
        beamGroup.rotation.z += dt * 4.5;
      });
    } else if (skillIdx === 3) {
      // [Q] Hỏa Phượng Hoàng Giáng Thế: Giant Sculpted 3D Flapping Fire Phoenix swooping 22m forward + Burning Trail!
      const phoenix = createSculptedFirePhoenix(1.85);
      phoenix.position.copy(origin).add(new THREE.Vector3(0, 1.1, 0));
      phoenix.rotation.y = playerFacing;

      addEffect(phoenix, 1.65, (dt, age, ma) => {
        phoenix.position.addScaledVector(fwd, 13.5 * dt);
        phoenix.position.y = playerPos.y + 2.4 + Math.sin(age * 5.2) * 0.65;
        const flap = Math.sin(age * 13.5) * 0.62;
        phoenix.userData.leftWing.rotation.z = flap;
        phoenix.userData.rightWing.rotation.z = -flap;
        if (age > ma - 0.32) phoenix.scale.setScalar(Math.max(0.01, (ma - age) / 0.32));
      });

      // 7 Blazing ground fire plumes igniting along the Phoenix's swoop path!
      for (let t = 0; t < 7; t++) {
        const plumePos = playerPos.clone().addScaledVector(fwd, 2.2 + t * 2.5);
        const plume = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.firePuffTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
        plume.scale.set(2.8, 2.8, 1);
        plume.position.set(plumePos.x, playerPos.y + 1.15, plumePos.z);
        const delay = t * 0.13;
        plume.visible = false;
        addEffect(plume, 1.75, (dt, age, ma) => {
          if (age < delay) return;
          plume.visible = true;
          const u = (age - delay) / (ma - delay);
          plume.scale.setScalar(2.4 + u * 1.4);
          plume.material.opacity = Math.max(0, 0.92 * (1 - u));
        });
      }
    } else {
      // [R] Ngũ Hỏa Sơn Phun Trào: 5 Erupting Basalt Volcanoes around 1 Central Ignis Caldera firing 18 Parabolic Magma Bombs!
      addShockRing(playerPos, 0xff4733, 14, 2.2);
      const volcGroup = new THREE.Group();
      volcGroup.position.copy(playerPos);

      const basaltMat = new THREE.MeshStandardMaterial({ color: 0x261513, emissive: 0x7a1a0a, emissiveIntensity: 0.65, roughness: 0.85 });
      const lavaMat = new THREE.MeshBasicMaterial({ color: 0xff6a1a });
      const lavaJets = [];

      // 5 Outer Volcanoes + 1 Giant Central Caldera (True Ignis Caldera formation!)
      const cones = [
        { x: 0, z: 0, r: 2.35, h: 4.1, jetH: 10.5 }
      ];
      for (let v = 0; v < 5; v++) {
        const a = (v / 5) * Math.PI * 2;
        cones.push({ x: Math.cos(a) * 6.0, z: Math.sin(a) * 6.0, r: 1.65, h: 2.8, jetH: 6.8 });
      }
      cones.forEach((c) => {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(c.r, c.h, 8), basaltMat);
        cone.position.set(c.x, c.h * 0.48, c.z);
        const crater = new THREE.Mesh(new THREE.CircleGeometry(c.r * 0.36, 12), lavaMat);
        crater.rotation.x = -Math.PI / 2;
        crater.position.set(c.x, c.h * 0.97, c.z);
        const jet = new THREE.Mesh(
          new THREE.CylinderGeometry(c.r * 0.22, c.r * 0.44, c.jetH, 10, 1, true),
          new THREE.MeshBasicMaterial({ color: 0xff6a1a, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
        );
        jet.position.set(c.x, c.h * 0.9 + c.jetH * 0.48, c.z);
        volcGroup.add(cone, crater, jet);
        lavaJets.push(jet);
      });

      // 18 Glowing Parabolic Magma Bombs arcing high outward from the volcanoes!
      const bombMat = new THREE.MeshStandardMaterial({ color: 0xffae00, emissive: 0xff3d00, emissiveIntensity: 1.6 });
      const bombs = [];
      for (let b = 0; b < 18; b++) {
        const src = cones[b % cones.length];
        const a = (b / 18) * Math.PI * 2;
        const bomb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 0), bombMat);
        volcGroup.add(bomb);
        bombs.push({
          mesh: bomb,
          sx: src.x,
          sy: src.h,
          sz: src.z,
          tx: Math.cos(a) * (6.5 + (b % 3) * 2.4),
          tz: Math.sin(a) * (6.5 + (b % 3) * 2.4),
          peak: 6.2 + (b % 4) * 1.8,
          delay: (b % 6) * 0.08
        });
      }

      volcGroup.scale.set(1, 0.05, 1);
      addEffect(volcGroup, 2.7, (dt, age, ma) => {
        const p = age / ma;
        const rise = p < 0.18 ? p / 0.18 : p > 0.8 ? Math.max(0.01, (1 - p) / 0.2) : 1;
        volcGroup.scale.set(1, rise, 1);
        lavaJets.forEach((j, idx) => { j.rotation.y += dt * (3.5 + idx); });
        for (const bm of bombs) {
          const u = Math.max(0, Math.min(1, (age - bm.delay) / 1.25));
          bm.mesh.position.set(
            bm.sx + (bm.tx - bm.sx) * u,
            bm.sy * (1 - u) + Math.sin(u * Math.PI) * bm.peak + 0.35,
            bm.sz + (bm.tz - bm.sz) * u
          );
          bm.mesh.rotation.x += dt * 6;
          bm.mesh.rotation.y += dt * 5;
        }
      });
    }
    return;
  }

  // =========================================================================
  // 5. HỆ THỔ — ĐẤU SĨ ĐỊA CHẤN & PHÁO ĐÀI (Fissure Trench, Meteor Leap Crater, Curved Sandstone Fortress Wall, Quicksand + 4 Titan Stone Fists, 14m Titan Warhammer Smash!)
  // =========================================================================
  if (id === 'tho') {
    const canyonMat = new THREE.MeshStandardMaterial({ color: 0x8f5d34, emissive: 0x5c3412, emissiveIntensity: 0.42, roughness: 0.82 });
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xe0a43b, emissive: 0xa36c16, emissiveIntensity: 0.65, metalness: 0.86, roughness: 0.28 });
    const amberGlow = new THREE.MeshBasicMaterial({ color: 0xffc857, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending });

    if (skillIdx === 0) {
      // [1] Trọng Chùy Liệt Địa: Glowing 13m Jagged Earth Fissure Trench + 10 Asymmetric Tilted Sandstone Rock Teeth!
      const fissureGroup = new THREE.Group();
      fissureGroup.position.copy(playerPos);
      fissureGroup.rotation.y = playerFacing;

      const trench = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.14, 12.6), amberGlow);
      trench.position.set(0, 0.1, 6.8);
      fissureGroup.add(trench);

      const teeth = [];
      for (let i = 0; i < 10; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const dist = 1.8 + i * 1.15;
        const h = 1.65 + (i % 3) * 0.65;
        const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.55, h, 5), i % 3 === 0 ? bronzeMat : canyonMat);
        tooth.position.set(side * (0.95 + (i % 2) * 0.25), -1.4, dist);
        tooth.rotation.z = -side * 0.28;
        tooth.rotation.y = i * 0.7;
        fissureGroup.add(tooth);
        teeth.push({ mesh: tooth, targetY: h * 0.46, delay: i * 0.045 });
      }

      addEffect(fissureGroup, 1.35, (dt, age, ma) => {
        const p = age / ma;
        trench.scale.z = Math.min(1, p * 3.8);
        const fade = p > 0.72 ? Math.max(0.01, (1 - p) / 0.28) : 1;
        for (const t of teeth) {
          if (age < t.delay) continue;
          const u = Math.min(1, (age - t.delay) / 0.18);
          t.mesh.position.y = -1.4 + u * (t.targetY + 1.4);
        }
        fissureGroup.scale.y = fade;
      });
    } else if (skillIdx === 1) {
      // [2] Nhảy Búa Thiên Thạch: Heroic 9m Leap-Slam Crater + 10 Flying Desert Boulders + Amber Shock Dome!
      const landCenter = playerPos.clone().addScaledVector(fwd, 5.2);
      addShockRing(landCenter, 0xf5b864, 11, 1.45);

      const craterGroup = new THREE.Group();
      craterGroup.position.copy(landCenter);

      // Ring of jagged raised crater rim rocks
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const rim = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 0), canyonMat);
        rim.scale.set(1.2, 0.75, 0.9);
        rim.position.set(Math.cos(a) * 3.2, 0.35, Math.sin(a) * 3.2);
        rim.rotation.set(a, a * 0.5, 0.4);
        craterGroup.add(rim);
      }
      // 10 Tumbling desert boulders blasted skyward on impact
      const boulders = [];
      for (let b = 0; b < 10; b++) {
        const a = (b / 10) * Math.PI * 2 + 0.3;
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45 + (b % 3) * 0.15, 0), b % 2 === 0 ? canyonMat : bronzeMat);
        craterGroup.add(rock);
        boulders.push({ mesh: rock, vx: Math.cos(a) * (4.5 + (b % 3) * 1.4), vz: Math.sin(a) * (4.5 + (b % 3) * 1.4), peak: 4.0 + (b % 3) * 1.5 });
      }
      // Rising desert sand dust clouds
      for (let s = 0; s < 6; s++) {
        const a = (s / 6) * Math.PI * 2;
        const puff = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.sandPuffTex, transparent: true, opacity: 0.78, depthWrite: false }));
        puff.scale.set(3.2, 3.2, 1);
        puff.position.set(Math.cos(a) * 2.5, 1.2, Math.sin(a) * 2.5);
        craterGroup.add(puff);
      }

      addEffect(craterGroup, 1.75, (dt, age, ma) => {
        const u = Math.min(1, age / 1.15);
        for (const b of boulders) {
          b.mesh.position.set(b.vx * u, 0.4 + Math.sin(u * Math.PI) * b.peak, b.vz * u);
          b.mesh.rotation.x += dt * 5;
          b.mesh.rotation.z += dt * 4;
        }
        if (age > ma - 0.38) craterGroup.scale.setScalar(Math.max(0.01, (ma - age) / 0.38));
      });
    } else if (skillIdx === 2) {
      // [3] Thành Lũy Sa Thạch: Curved 9m-Wide Ancient Sandstone & Bronze Bastion Fortress Wall in front of Hero!
      const wall = new THREE.Group();
      wall.position.copy(playerPos).addScaledVector(fwd, 4.4);
      wall.rotation.y = playerFacing;

      for (let i = 0; i < 5; i++) {
        const u = (i - 2) / 2; // -1 .. +1
        const bx = u * 3.6;
        const bz = -u * u * 1.25;
        const h = 3.55 - Math.abs(u) * 0.55;
        const slab = new THREE.Group();
        slab.position.set(bx, 0, bz);
        slab.rotation.y = -u * 0.34;

        const block = new THREE.Mesh(new THREE.BoxGeometry(1.75, h, 0.78), canyonMat);
        block.position.y = h / 2;
        const topCrown = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.32, 0.9), bronzeMat);
        topCrown.position.y = h + 0.08;
        const geoSeal = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), amberGlow);
        geoSeal.scale.set(1, 1.25, 0.28);
        geoSeal.position.set(0, h * 0.55, 0.44);
        slab.add(block, topCrown, geoSeal);
        wall.add(slab);
      }

      wall.scale.set(1, 0.02, 1);
      addEffect(wall, 3.2, (dt, age, ma) => {
        const p = age / ma;
        const rise = p < 0.16 ? p / 0.16 : p > 0.84 ? Math.max(0.01, (1 - p) / 0.16) : 1;
        wall.scale.set(1, rise, 1);
      });
    } else if (skillIdx === 3) {
      // [Q] Vực Cát Lún Ốc Đảo: 10m Swirling Amber Quicksand Pit ahead + 4 COLOSSAL Carved-Stone Titan Fists bursting up & crushing inward!
      const pitPos = playerPos.clone().addScaledVector(fwd, 7.0);
      const pit = new THREE.Group();
      pit.position.copy(pitPos);

      // Swirling golden-sand vortex rings on ground
      const vortexDisk = new THREE.Group();
      for (let r = 0; r < 4; r++) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(1.4 + r * 1.15, 0.18, 6, 26),
          new THREE.MeshStandardMaterial({ color: r % 2 === 0 ? 0xd99b52 : 0xa66a2e, emissive: 0x854d0e, emissiveIntensity: 0.45 })
        );
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 0.14 + r * 0.08;
        vortexDisk.add(ring);
      }
      pit.add(vortexDisk);

      // 4 Giant Sculpted Stone Titan Fists erupting around the vortex and leaning inward to crush!
      const fists = [];
      for (let f = 0; f < 4; f++) {
        const a = (f / 4) * Math.PI * 2 + Math.PI / 4;
        const fist = createSculptedStoneFist(1.45);
        fist.position.set(Math.cos(a) * 4.2, -2.5, Math.sin(a) * 4.2);
        fist.lookAt(0, 2.2, 0);
        pit.add(fist);
        fists.push({ mesh: fist, a });
      }

      addEffect(pit, 2.2, (dt, age, ma) => {
        vortexDisk.rotation.y += dt * 4.2;
        const p = age / ma;
        const rise = p < 0.25 ? p / 0.25 : p > 0.78 ? Math.max(0, (1 - p) / 0.22) : 1;
        const crush = p > 0.28 ? Math.min(1, (p - 0.28) / 0.35) : 0;
        for (const f of fists) {
          const rad = 4.2 - crush * 1.65;
          f.mesh.position.set(Math.cos(f.a) * rad, -2.2 + rise * 2.35, Math.sin(f.a) * rad);
        }
      });
    } else {
      // [R] Đất Mẹ Thái Cổ Cự Chùy: COLOSSAL 14-Meter Spectral Mother-Earth Warhammer swings straight down -> 6-Ray Star Fault Network & Boulders!
      const smashPos = playerPos.clone().addScaledVector(fwd, 6.2);
      const ultGroup = new THREE.Group();
      ultGroup.position.copy(smashPos);
      ultGroup.rotation.y = playerFacing;

      // Giant 14m Warhammer pivoted behind & swinging down in a thunderous 95° arc!
      const titanHammer = createSculptedTitanWarhammer(1.95);
      titanHammer.position.set(0, 1.5, -5.8);
      titanHammer.rotation.x = -0.35; // starts raised high behind
      ultGroup.add(titanHammer);

      // 6-Ray Glowing Golden Tectonic Fault-Line Star shattering outward upon hammer impact!
      const faultStar = new THREE.Group();
      for (let ray = 0; ray < 6; ray++) {
        const a = (ray / 6) * Math.PI * 2;
        const crack = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 11.0), amberGlow);
        crack.position.set(Math.sin(a) * 5.2, 0.12, Math.cos(a) * 5.2);
        crack.rotation.y = a;
        faultStar.add(crack);

        const slab = new THREE.Mesh(new THREE.ConeGeometry(0.85, 3.6, 5), ray % 2 === 0 ? canyonMat : bronzeMat);
        slab.position.set(Math.sin(a) * 7.4, 1.6, Math.cos(a) * 7.4);
        slab.rotation.z = -Math.sin(a) * 0.35;
        slab.rotation.x = Math.cos(a) * 0.35;
        faultStar.add(slab);
      }
      faultStar.scale.setScalar(0.01);
      ultGroup.add(faultStar);

      addShockRing(smashPos, 0xf5b864, 16, 2.5);
      addEffect(ultGroup, 2.8, (dt, age, ma) => {
        const swingP = Math.min(1, age / 0.56);
        const eased = swingP * swingP * swingP; // accelerates into heavy impact!
        titanHammer.rotation.x = -0.35 + eased * 1.85; // slams down flat onto smashPos!
        if (age >= 0.5) {
          const fP = Math.min(1, (age - 0.5) / 0.25);
          faultStar.scale.setScalar(fP);
        }
        if (age > ma - 0.45) ultGroup.scale.setScalar(Math.max(0.01, (ma - age) / 0.45));
      });
    }
  }
}
