import { batchRigid } from '../graphics/sceneTools.js';
import * as THREE from 'three';
import { createBarkPBR, createLeafClusterTexture } from '../graphics/textures.js';

let cachedBarkPBR = null;
let cachedLeafMats = null;

function getSharedNatureAssets() {
  if (!cachedBarkPBR) {
    cachedBarkPBR = createBarkPBR();
  }
  if (!cachedLeafMats) {
    cachedLeafMats = {
      green: new THREE.MeshStandardMaterial({
        map: createLeafClusterTexture('green'),
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.72,
        metalness: 0.02
      }),
      golden: new THREE.MeshStandardMaterial({
        map: createLeafClusterTexture('golden'),
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.68,
        metalness: 0.04
      }),
      blossom: new THREE.MeshStandardMaterial({
        map: createLeafClusterTexture('blossom'),
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.65,
        metalness: 0.02
      })
    };
  }
  return { bark: cachedBarkPBR, leafMats: cachedLeafMats };
}

/**
 * Builds a realistic stylized Genshin-style tree using curved organic TubeGeometry
 * trunks/branches and dozens of intersecting painterly alpha-cutout botanical leaf clusters!
 */
export function buildRealisticTree({ scale = 1.0, tint = 'green', withPlanter = true, seed = 0 }) {
  const { bark, leafMats } = getSharedNatureAssets();
  const group = new THREE.Group();

  if (withPlanter) {
    const planter = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 1.95, 0.56, 16),
      new THREE.MeshStandardMaterial({ color: 0xeee5d4, roughness: 0.42 })
    );
    planter.position.y = 0.28;
    planter.receiveShadow = true;
    planter.castShadow = true;
    group.add(planter);

    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(1.78, 0.09, 8, 24),
      new THREE.MeshStandardMaterial({ color: 0xe6b84c, roughness: 0.24, metalness: 0.85 })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.56;
    group.add(rim);

    const soil = new THREE.Mesh(
      new THREE.CylinderGeometry(1.62, 1.62, 0.08, 16),
      new THREE.MeshStandardMaterial({ color: 0x3f5e2c, roughness: 0.95 })
    );
    soil.position.y = 0.54;
    group.add(soil);
  }

  const barkMat = new THREE.MeshStandardMaterial({
    map: bark.map,
    bumpMap: bark.bumpMap,
    bumpScale: 0.16,
    roughness: 0.9
  });

  // Curved organic main trunk
  const bendX = Math.sin(seed * 2.3) * 0.42 * scale;
  const bendZ = Math.cos(seed * 1.7) * 0.38 * scale;
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, withPlanter ? 0.4 : -0.12, 0),
    new THREE.Vector3(bendX * 0.4, 1.8 * scale, bendZ * 0.3),
    new THREE.Vector3(bendX, 3.4 * scale, bendZ),
    new THREE.Vector3(bendX * 0.7, 4.7 * scale, bendZ * 0.8)
  ]);
  const trunk = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 12, 0.34 * scale, 9, false), barkMat);
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);

  // Flared roots gripping the earth
  for (let r = 0; r < 4; r++) {
    const a = (r / 4) * Math.PI * 2 + seed;
    const root = new THREE.Mesh(new THREE.ConeGeometry(0.22 * scale, 1.0 * scale, 6), barkMat);
    root.position.set(Math.cos(a) * 0.36 * scale, 0.65, Math.sin(a) * 0.36 * scale);
    root.rotation.z = -Math.cos(a) * 0.65;
    root.rotation.x = Math.sin(a) * 0.65;
    group.add(root);
  }

  // 4 Graceful Spreading Primary Branches + Foliage Crown!
  const foliageGroup = new THREE.Group();
  const leafMat = tint === 'aqua' ? leafMats.green.clone() : leafMats[tint] || leafMats.green;
  if (tint === 'aqua') {
    leafMat.color.setHex(0x6ab3fe);
    leafMat.emissive.setHex(0x005270);
    leafMat.emissiveMap = leafMat.map;
  }
  const branchTips = [new THREE.Vector3(bendX * 0.7, 4.8 * scale, bendZ * 0.8)];

  for (let b = 0; b < 4; b++) {
    const ang = (b / 4) * Math.PI * 2 + seed * 0.9;
    const startY = (2.6 + (b % 2) * 0.7) * scale;
    const tip = new THREE.Vector3(
      bendX + Math.cos(ang) * (1.85 + (b % 2) * 0.45) * scale,
      (4.2 + (b % 2) * 0.65) * scale,
      bendZ + Math.sin(ang) * (1.85 + (b % 2) * 0.45) * scale
    );
    branchTips.push(tip);

    const bCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(bendX * 0.6, startY, bendZ * 0.6),
      new THREE.Vector3((bendX + tip.x) * 0.55, startY + 0.9 * scale, (bendZ + tip.z) * 0.55),
      tip
    ]);
    const branch = new THREE.Mesh(new THREE.TubeGeometry(bCurve, 8, 0.14 * scale, 7, false), barkMat);
    branch.castShadow = true;
    group.add(branch);
  }

  // Layered Painterly Alpha-Cutout Leaf Cluster Cards around every branch tip
  const planeGeo = new THREE.PlaneGeometry(2.55 * scale, 2.55 * scale);
  branchTips.forEach((tip, ti) => {
    const cardCount = ti === 0 ? 12 : 9;
    for (let c = 0; c < cardCount; c++) {
      const card = new THREE.Mesh(planeGeo, leafMat);
      const a1 = (c / cardCount) * Math.PI * 2 + seed + ti;
      const rad = (0.35 + ((c * 37) % 10) * 0.085) * scale;
      card.position.set(
        tip.x + Math.cos(a1) * rad,
        tip.y + (((c * 19) % 10) / 10 - 0.35) * 1.15 * scale,
        tip.z + Math.sin(a1) * rad
      );
      card.rotation.set(
        (((c * 29) % 10) / 10 - 0.5) * 1.2,
        a1 + ((c % 3) * 0.9),
        (((c * 13) % 10) / 10 - 0.5) * 0.8
      );
      card.castShadow = true;
      foliageGroup.add(card);
    }
  });

  batchRigid(foliageGroup);
  batchRigid(group);
  group.add(foliageGroup);
  group.userData.foliage = foliageGroup;
  return group;
}

/**
 * Builds a curved desert oasis palm tree (for Terrasand Oasis portal set-dressing).
 */
export function buildDesertPalmTree(scale = 1.0, seed = 0) {
  const { bark } = getSharedNatureAssets();
  const group = new THREE.Group();
  const barkMat = new THREE.MeshStandardMaterial({ map: bark.map, bumpMap: bark.bumpMap, bumpScale: 0.12, roughness: 0.92 });

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(Math.sin(seed) * 0.6 * scale, 2.2 * scale, Math.cos(seed) * 0.5 * scale),
    new THREE.Vector3(Math.sin(seed) * 1.3 * scale, 4.6 * scale, Math.cos(seed) * 0.9 * scale)
  ]);
  const trunk = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.22 * scale, 8, false), barkMat);
  trunk.castShadow = true;
  group.add(trunk);

  const crown = new THREE.Group();
  const top = curve.getPoint(1);
  crown.position.copy(top);
  // Each frond arches over the trunk, with the tip bending under its own weight.
  const frondGeo = new THREE.PlaneGeometry(1, 1, 5, 2);
  const p = frondGeo.attributes.position;
  for (let i = 0; i < p.count; ++i) {
    const u = p.getX(i) + 0.5;
    const v = p.getY(i) * Math.sin(u * Math.PI);
    p.setXYZ(i, 3.25 * scale * u, (2.8*u - 3.6*u*u - 0.42*Math.abs(v)) * scale, v * scale);
  }
  frondGeo.computeVertexNormals();
  const green = new THREE.MeshStandardMaterial({ color: 0x478c4c, side: THREE.DoubleSide, roughness: 0.83 });
  for (let i = 0; i < 10; i++) {
    const frond = new THREE.Mesh(frondGeo, green);
    frond.rotation.order = 'YXZ';
    frond.rotation.y = i * Math.PI / 5;
    frond.rotation.z = i % 2 ? 0.32 : -0.14;
    frond.scale.x = i % 2 ? 0.82 : 1;
    crown.add(frond);
  }
  batchRigid(crown);
  group.add(crown);
  group.userData.foliage = crown;
  return group;
}

/**
 * Builds a continuous procedural heightfield mountain horizon ring surrounding the Holy Capital
 * valley with snow-kissed alpine peaks fading smoothly into atmospheric perspective (ZERO ugly cones!).
 */
export function buildRealisticMountainHorizon() {
  const ringSegments = 144;
  const radialSegments = 18;
  const innerR = 805;
  const outerR = 1320;

  const geo = new THREE.RingGeometry(innerR, outerR, ringSegments, radialSegments);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const cLow = new THREE.Color(0x527d58);
  const cMid = new THREE.Color(0x647d96);
  const cPeak = new THREE.Color(0xeef5fc);
  const tmpC = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    const ang = Math.atan2(z, x);
    const tR = Math.max(0, Math.min(1, (r - innerR) / (outerR - innerR)));

    const envelope = Math.sin(tR * Math.PI);
    const ridge1 = Math.sin(ang * 6 + 0.4) * 0.5 + 0.5;
    const ridge2 = Math.cos(ang * 13 - tR * 4.2) * 0.5 + 0.5;
    const ridge3 = Math.sin(ang * 25 + r * 0.02) * 0.5 + 0.5;
    const h = envelope * (65 + ridge1 * 120 + ridge2 * 65 + ridge3 * 28);

    pos.setY(i, h - 2.0);

    if (h < 65) {
      tmpC.copy(cLow).lerp(cMid, Math.max(0, h / 65));
    } else if (h < 155) {
      tmpC.copy(cMid);
    } else {
      tmpC.copy(cMid).lerp(cPeak, Math.min(1, (h - 155) / 70));
    }
    colors[i * 3] = tmpC.r;
    colors[i * 3 + 1] = tmpC.g;
    colors[i * 3 + 2] = tmpC.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.92,
    metalness: 0.02
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}
