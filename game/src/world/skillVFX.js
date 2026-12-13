import * as THREE from 'three';
import { createLeafClusterTexture, createGlowSpriteTexture } from '../graphics/textures.js';

let cachedAssets = null;
function getVFXAssets() {
  if (cachedAssets) return cachedAssets;

  // Single crisp emerald leaf sprite
  const lc = document.createElement('canvas');
  lc.width = lc.height = 128;
  const ltx = lc.getContext('2d');
  const lg = ltx.createLinearGradient(16, 64, 112, 64);
  lg.addColorStop(0, '#166534');
  lg.addColorStop(0.55, '#4ade80');
  lg.addColorStop(1, '#dcfce7');
  ltx.fillStyle = lg;
  ltx.beginPath();
  ltx.moveTo(14, 64);
  ltx.quadraticCurveTo(64, 14, 114, 64);
  ltx.quadraticCurveTo(64, 114, 14, 64);
  ltx.closePath();
  ltx.fill();
  const leafTex = new THREE.CanvasTexture(lc);
  leafTex.colorSpace = THREE.SRGBColorSpace;

  // Water droplet sprite
  const wc = document.createElement('canvas');
  wc.width = wc.height = 128;
  const wtx = wc.getContext('2d');
  const wg = wtx.createRadialGradient(54, 48, 4, 64, 64, 50);
  wg.addColorStop(0, 'rgba(255,255,255,0.96)');
  wg.addColorStop(0.4, 'rgba(125,211,252,0.85)');
  wg.addColorStop(1, 'rgba(14,116,204,0)');
  wtx.fillStyle = wg;
  wtx.beginPath();
  wtx.arc(64, 64, 50, 0, Math.PI * 2);
  wtx.fill();
  const dropletTex = new THREE.CanvasTexture(wc);
  dropletTex.colorSpace = THREE.SRGBColorSpace;

  // Puff texture helper (fire / sand / foam)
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
    firePuffTex: makePuff('rgba(255,145,40,0.85)', 'rgba(190,25,8,0)'),
    sandPuffTex: makePuff('rgba(210,148,82,0.78)', 'rgba(110,68,28,0)'),
    glowTex: createGlowSpriteTexture('#ffffff', '#ffe49c', 'rgba(0,0,0,0)')
  };
  return cachedAssets;
}

// Helper: Sculpted 3D Sword mesh (blade + crossguard + hilt) for Kim skills!
function createSculptedSword(scale = 1.0) {
  const g = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf5c542, emissive: 0xd99b26, emissiveIntensity: 0.9, metalness: 0.9, roughness: 0.18 });
  const darkBladeMat = new THREE.MeshStandardMaterial({ color: 0x2c2720, emissive: 0x8f6614, emissiveIntensity: 0.45, metalness: 0.7, roughness: 0.28 });

  const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.04 * scale, 0.045 * scale, 0.4 * scale, 6), darkBladeMat);
  hilt.position.y = -0.22 * scale;
  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.55 * scale, 0.1 * scale, 0.12 * scale), goldMat);
  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.18 * scale, 1.5 * scale, 0.05 * scale), darkBladeMat);
  blade.position.y = 0.78 * scale;
  const edge = new THREE.Mesh(new THREE.BoxGeometry(0.06 * scale, 1.48 * scale, 0.07 * scale), goldMat);
  edge.position.y = 0.78 * scale;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.11 * scale, 0.38 * scale, 4), goldMat);
  tip.position.y = 1.72 * scale;
  g.add(hilt, guard, blade, edge, tip);
  return g;
}

// Helper: Sculpted 3D Feathered Flaming Arrow for Hỏa skills!
function createSculptedFireArrow(scale = 1.0) {
  const g = new THREE.Group();
  const fireMat = new THREE.MeshStandardMaterial({ color: 0xff6a1a, emissive: 0xff3b00, emissiveIntensity: 1.5, roughness: 0.2 });
  const coreMat = new THREE.MeshBasicMaterial({ color: 0xfff3b0 });

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.024 * scale, 0.024 * scale, 1.45 * scale, 6), fireMat);
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.1 * scale, 0.36 * scale, 4), coreMat);
  head.position.y = 0.85 * scale;
  // Phoenix tail fletching fins
  for (let f = 0; f < 3; f++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.02 * scale, 0.34 * scale, 0.18 * scale), fireMat);
    const a = (f / 3) * Math.PI * 2;
    fin.position.set(Math.cos(a) * 0.06 * scale, -0.58 * scale, Math.sin(a) * 0.06 * scale);
    fin.rotation.y = a;
    g.add(fin);
  }
  g.add(shaft, head);
  return g;
}

// Helper: Sculpted 3D Blooming Lotus Flower for Mộc skills!
function createBloomingLotus(scale = 1.0) {
  const g = new THREE.Group();
  const petalMat = new THREE.MeshStandardMaterial({
    color: 0x4ade80,
    emissive: 0x22c55e,
    emissiveIntensity: 0.75,
    roughness: 0.3,
    side: THREE.DoubleSide
  });
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0xd9f99d,
    emissive: 0x86efac,
    emissiveIntensity: 1.1
  });
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.22 * scale, 10, 10), innerMat);
  core.position.y = 0.18 * scale;
  g.add(core);

  for (let ring = 0; ring < 2; ring++) {
    const count = ring === 0 ? 6 : 8;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + ring * 0.4;
      const petal = new THREE.Mesh(new THREE.ConeGeometry(0.18 * scale, 0.68 * scale, 4), ring === 0 ? innerMat : petalMat);
      petal.scale.set(1, 1, 0.3);
      petal.position.set(Math.cos(a) * (0.28 + ring * 0.22) * scale, 0.24 * scale, Math.sin(a) * (0.28 + ring * 0.22) * scale);
      petal.rotation.y = -a + Math.PI / 2;
      petal.rotation.x = 0.55 + ring * 0.42;
      g.add(petal);
    }
  }
  return g;
}

// Helper: Flapping 2-Wing Glowing Butterfly for Mộc skills!
function createButterflyMesh(colorHex = 0x86efac) {
  const g = new THREE.Group();
  const wingMat = new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending });
  const wGeo = new THREE.CircleGeometry(0.18, 5);
  wGeo.translate(0.16, 0, 0);
  const leftW = new THREE.Mesh(wGeo, wingMat);
  const rightW = new THREE.Mesh(wGeo, wingMat);
  rightW.rotation.y = Math.PI;
  g.add(leftW, rightW);
  g.userData.leftW = leftW;
  g.userData.rightW = rightW;
  return g;
}

// Helper: Sculpted 3D Hydro Trident Projection for Thủy skills!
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
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * scale, 0.06 * scale, 2.2 * scale, 8), hydroMat);
  const cross = new THREE.Mesh(new THREE.TorusGeometry(0.4 * scale, 0.06 * scale, 8, 16, Math.PI), hydroMat);
  cross.rotation.z = Math.PI;
  cross.position.y = 1.35 * scale;
  const mid = new THREE.Mesh(new THREE.ConeGeometry(0.11 * scale, 1.05 * scale, 4), hydroMat);
  mid.position.y = 1.75 * scale;
  [-1, 1].forEach((side) => {
    const sideP = new THREE.Mesh(new THREE.ConeGeometry(0.08 * scale, 0.78 * scale, 4), hydroMat);
    sideP.position.set(side * 0.4 * scale, 1.62 * scale, 0);
    g.add(sideP);
  });
  g.add(shaft, cross, mid);
  return g;
}

/**
 * Spawns bespoke sculpted 3D VFX for ALL 25 skills (5 Elements x 5 Skills)!
 */
export function spawnBespokeSkillVFX({ scene, vfxEffects, element, skillIdx, playerPos, playerFacing }) {
  const assets = getVFXAssets();
  const fwd = new THREE.Vector3(Math.sin(playerFacing), 0, Math.cos(playerFacing));
  const right = new THREE.Vector3(fwd.z, 0, -fwd.x);
  const origin = playerPos.clone().add(new THREE.Vector3(0, 1.3, 0));

  const addEffect = (mesh, maxAge, update) => {
    scene.add(mesh);
    vfxEffects.push({ mesh, age: 0, maxAge, update });
  };

  const addGroundRing = (colorHex, maxScale, maxAge, yOff = 0.14) => {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.95, 40),
      new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(playerPos.x, playerPos.y + yOff, playerPos.z);
    addEffect(ring, maxAge, (dt, age, ma) => {
      const s = 1 + (age / ma) * maxScale;
      ring.scale.set(s, s, 1);
      ring.material.opacity = Math.max(0, 0.85 * (1 - age / ma));
    });
  };

  const id = element.id;

  // =========================================================================
  // 1. HỆ KIM — KIẾM ĐÁ SẮC BÉN (Swords, Crescent Slash, Stone Shields, Sword Rain)
  // =========================================================================
  if (id === 'kim') {
    if (skillIdx === 0) {
      // [1] Thạch Kiếm Trảm: Giant Curved Golden-Obsidian Crescent Slash Arc flying forward!
      const slash = new THREE.Group();
      const outerArc = new THREE.Mesh(
        new THREE.TorusGeometry(1.5, 0.11, 8, 28, Math.PI * 0.82),
        new THREE.MeshStandardMaterial({ color: 0xffe484, emissive: 0xf5c542, emissiveIntensity: 1.4, metalness: 0.9 })
      );
      const innerArc = new THREE.Mesh(
        new THREE.TorusGeometry(1.36, 0.05, 6, 24, Math.PI * 0.78),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      slash.add(outerArc, innerArc);
      slash.rotation.set(Math.PI / 2 - 0.18, playerFacing - Math.PI * 0.41, 0.25);
      slash.position.copy(origin).addScaledVector(fwd, 0.8);
      addEffect(slash, 0.55, (dt, age, ma) => {
        slash.position.addScaledVector(fwd, 20 * dt);
        slash.scale.setScalar(1 + (age / ma) * 0.9);
      });
    } else if (skillIdx === 1) {
      // [2] Hoàng Kim Phi Đao: 5 Sculpted Mini Swords fanning out & piercing forward!
      for (let i = 0; i < 5; i++) {
        const fan = (i - 2) * 0.22;
        const dir = new THREE.Vector3(Math.sin(playerFacing + fan), 0, Math.cos(playerFacing + fan)).normalize();
        const dagger = createSculptedSword(0.72);
        dagger.position.copy(origin).addScaledVector(right, (i - 2) * 0.3);
        dagger.lookAt(dagger.position.clone().add(dir));
        dagger.rotateX(Math.PI / 2);
        addEffect(dagger, 0.85, (dt, age, ma) => {
          dagger.position.addScaledVector(dir, 22 * dt);
          dagger.rotateY(dt * 12);
          if (age > ma * 0.7) dagger.scale.setScalar(Math.max(0.01, (ma - age) / (ma * 0.3)));
        });
      }
    } else if (skillIdx === 2) {
      // [3] Thạch Giáp Đỉnh Đá Mẹ: 6 Carved Kite-Shaped Golden Stone Tower Shields orbiting Hero!
      const shieldRing = new THREE.Group();
      const shShape = new THREE.Shape();
      shShape.moveTo(0, 0.48);
      shShape.lineTo(0.32, 0.32);
      shShape.lineTo(0.24, -0.25);
      shShape.lineTo(0, -0.52);
      shShape.lineTo(-0.24, -0.25);
      shShape.lineTo(-0.32, 0.32);
      shShape.closePath();
      const shGeo = new THREE.ExtrudeGeometry(shShape, { depth: 0.08, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 });
      const shMat = new THREE.MeshStandardMaterial({ color: 0x3b352c, emissive: 0x997015, emissiveIntensity: 0.55, metalness: 0.75, roughness: 0.3 });
      const rimMat = new THREE.MeshStandardMaterial({ color: 0xf5c542, emissive: 0xf5c542, emissiveIntensity: 1.0, metalness: 0.92 });

      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const sh = new THREE.Mesh(shGeo, i % 2 === 0 ? shMat : rimMat);
        sh.position.set(Math.cos(a) * 1.65, 1.38, Math.sin(a) * 1.65);
        sh.lookAt(0, 1.38, 0);
        shieldRing.add(sh);
      }
      addEffect(shieldRing, 4.0, (dt, age, ma) => {
        shieldRing.position.copy(playerPos);
        shieldRing.rotation.y += dt * 2.8;
        if (age > ma - 0.5) shieldRing.scale.setScalar(Math.max(0.01, (ma - age) / 0.5));
      });
    } else if (skillIdx === 3) {
      // [Q] Đỉnh Đá Mẹ Phán Quyết: 8 Giant Sculpted Stone-Gold Greatswords bursting UP out of the ground!
      addGroundRing(0xf5c542, 9.5, 1.1);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const sw = createSculptedSword(1.55);
        sw.position.set(playerPos.x + Math.cos(a) * 4.2, playerPos.y - 2.6, playerPos.z + Math.sin(a) * 4.2);
        sw.rotation.y = -a;
        sw.rotation.z = 0.16; // tilted slightly outward dramatically
        addEffect(sw, 1.65, (dt, age, ma) => {
          const p = age / ma;
          if (p < 0.2) sw.position.y = playerPos.y - 2.6 + (p / 0.2) * 3.5;
          else if (p > 0.75) sw.position.y = playerPos.y + 0.9 - ((p - 0.75) / 0.25) * 3.5;
        });
      }
    } else {
      // [R] Kim Thạch Vạn Kiếm Quy Tông: Sky Golden Sword Formation Ring raining 18 Sculpted Greatswords!
      addGroundRing(0xf5c542, 13, 1.8);
      const skyCircle = new THREE.Mesh(
        new THREE.TorusGeometry(6.5, 0.16, 10, 48),
        new THREE.MeshBasicMaterial({ color: 0xffe484, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })
      );
      skyCircle.rotation.x = Math.PI / 2;
      skyCircle.position.set(playerPos.x, playerPos.y + 13.5, playerPos.z);
      addEffect(skyCircle, 2.2, (dt, age, ma) => {
        skyCircle.rotation.z += dt * 2.5;
        skyCircle.material.opacity = Math.max(0, 0.9 * (1 - age / ma));
      });

      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        const r = 2.0 + (i % 3) * 2.2;
        const sw = createSculptedSword(1.35);
        sw.rotation.x = Math.PI; // blade pointing straight DOWN!
        sw.position.set(playerPos.x + Math.cos(a) * r, playerPos.y + 13.5 + (i % 4) * 2.4, playerPos.z + Math.sin(a) * r);
        const startDelay = (i % 6) * 0.08;
        addEffect(sw, 2.1, (dt, age, ma) => {
          if (age < startDelay) return;
          sw.position.y = Math.max(playerPos.y + 1.85, sw.position.y - 28 * dt);
          if (age > ma - 0.4) sw.scale.setScalar(Math.max(0.01, (ma - age) / 0.4));
        });
      }
    }
    return;
  }

  // =========================================================================
  // 2. HỆ MỘC — THIÊN NHIÊN & CHỮA LÀNH (Leaves, Growing 3D Vines, Blooming Lotuses, Butterflies, World Tree!)
  // =========================================================================
  if (id === 'moc') {
    if (skillIdx === 0) {
      // [1] Diệp Quang Tiễn: Corkscrew stream of 12 Real Painterly Emerald Leaves flying forward!
      for (let i = 0; i < 12; i++) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.leafTex, transparent: true, depthWrite: false }));
        sp.scale.set(0.55, 0.55, 1);
        sp.position.copy(origin);
        const phase = i * 0.55;
        addEffect(sp, 0.72, (dt, age, ma) => {
          const dist = age * 19;
          const cork = age * 14 + phase;
          sp.position.copy(origin)
            .addScaledVector(fwd, dist)
            .addScaledVector(right, Math.cos(cork) * 0.55);
          sp.position.y += Math.sin(cork) * 0.45;
          sp.material.opacity = Math.max(0, 1 - age / ma);
        });
      }
    } else if (skillIdx === 1) {
      // [2] Dây Leo Trói Buộc: 3 Thick Twisted Living 3D Green Vines snaking forward + Sprouting Leaves!
      const vineMat = new THREE.MeshStandardMaterial({ color: 0x1e8a3c, emissive: 0x15803d, emissiveIntensity: 0.65, roughness: 0.65 });
      const vineGroup = new THREE.Group();
      vineGroup.position.set(playerPos.x, playerPos.y + 0.12, playerPos.z);
      vineGroup.rotation.y = playerFacing;

      for (let v = 0; v < 3; v++) {
        const side = (v - 1) * 0.85;
        const pts = [];
        for (let s = 0; s <= 14; s++) {
          const z = s * 0.75;
          pts.push(new THREE.Vector3(side + Math.sin(s * 0.85 + v) * 0.55, 0.2 + Math.abs(Math.sin(s * 0.5)) * 0.85, z));
        }
        const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.11, 7, false), vineMat);
        vineGroup.add(tube);
        // Sprout real green leaves along each vine
        for (let l = 2; l <= 12; l += 2) {
          const leaf = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.leafTex, transparent: true, depthWrite: false }));
          leaf.scale.set(0.75, 0.75, 1);
          leaf.position.copy(pts[l]).add(new THREE.Vector3(0, 0.25, 0));
          vineGroup.add(leaf);
        }
      }
      vineGroup.scale.set(1, 1, 0.05);
      addEffect(vineGroup, 1.5, (dt, age, ma) => {
        const p = age / ma;
        const grow = p < 0.28 ? p / 0.28 : p > 0.75 ? Math.max(0.01, (1 - p) / 0.25) : 1;
        vineGroup.scale.set(1, grow, Math.max(0.05, grow));
      });
    } else if (skillIdx === 2) {
      // [3] Hương Rừng Thanh Tẩy: Blooming 3D Emerald Lotus beneath Hero + 8 Flapping Glowing Butterflies!
      const auraGroup = new THREE.Group();
      const lotus = createBloomingLotus(1.65);
      auraGroup.add(lotus);
      const butterflies = [];
      for (let b = 0; b < 8; b++) {
        const bf = createButterflyMesh(b % 2 === 0 ? 0x86efac : 0xfef08a);
        const a = (b / 8) * Math.PI * 2;
        bf.position.set(Math.cos(a) * 1.55, 0.8 + (b % 3) * 0.55, Math.sin(a) * 1.55);
        auraGroup.add(bf);
        butterflies.push({ mesh: bf, a, baseY: bf.position.y, phase: b });
      }
      addEffect(auraGroup, 3.8, (dt, age, ma) => {
        auraGroup.position.copy(playerPos);
        lotus.rotation.y += dt * 1.2;
        for (const b of butterflies) {
          const ang = b.a + age * 2.2;
          b.mesh.position.set(Math.cos(ang) * 1.6, b.baseY + Math.sin(age * 4 + b.phase) * 0.28, Math.sin(ang) * 1.6);
          b.mesh.rotation.y = -ang;
          const flap = Math.sin(age * 18 + b.phase) * 0.75;
          b.mesh.userData.leftW.rotation.y = flap;
          b.mesh.userData.rightW.rotation.y = Math.PI - flap;
        }
        if (age > ma - 0.5) auraGroup.scale.setScalar(Math.max(0.01, (ma - age) / 0.5));
      });
    } else if (skillIdx === 3) {
      // [Q] Vườn Hoa Sinh Mệnh: Circle of 8 Blooming 3D Lotuses + Swirling Emerald Leaf Canopy!
      addGroundRing(0x2ecc71, 10, 1.8);
      const garden = new THREE.Group();
      garden.position.copy(playerPos);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const lot = createBloomingLotus(1.25);
        lot.position.set(Math.cos(a) * 4.0, 0.05, Math.sin(a) * 4.0);
        garden.add(lot);
      }
      const leaves = [];
      for (let l = 0; l < 18; l++) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.leafTex, transparent: true, depthWrite: false }));
        sp.scale.set(0.65, 0.65, 1);
        garden.add(sp);
        leaves.push({ sp, a: (l / 18) * Math.PI * 2, r: 2.2 + (l % 3) * 1.1 });
      }
      addEffect(garden, 2.4, (dt, age, ma) => {
        const p = age / ma;
        const sc = p < 0.2 ? p / 0.2 : p > 0.8 ? Math.max(0.01, (1 - p) / 0.2) : 1;
        garden.scale.setScalar(sc);
        for (const lf of leaves) {
          const ang = lf.a + age * 2.6;
          lf.sp.position.set(Math.cos(ang) * lf.r, 0.4 + ((age * 2.2 + lf.a) % 3.2), Math.sin(ang) * lf.r);
        }
      });
    } else {
      // [R] Cây Thế Giới Giáng Lâm: GIANT GLOWING 3D WORLD TREE rising behind Hero + 14 Butterflies!
      addGroundRing(0x4ade80, 13, 2.2);
      const treeGroup = new THREE.Group();
      treeGroup.position.copy(playerPos).addScaledVector(fwd, -1.6);

      const barkGlow = new THREE.MeshStandardMaterial({ color: 0x86efac, emissive: 0x22c55e, emissiveIntensity: 0.9, roughness: 0.3, transparent: true, opacity: 0.92 });
      const trunkCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0.4, 3.2, 0.2),
        new THREE.Vector3(-0.2, 6.8, -0.1),
        new THREE.Vector3(0, 10.2, 0)
      ]);
      treeGroup.add(new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 18, 0.68, 10, false), barkGlow));

      // Glowing canopy made of large painterly alpha leaf clusters!
      const canopyMat = new THREE.MeshBasicMaterial({ map: assets.leafClusterTex, alphaTest: 0.25, side: THREE.DoubleSide, transparent: true, opacity: 0.95 });
      const cardGeo = new THREE.PlaneGeometry(5.8, 5.8);
      for (let c = 0; c < 18; c++) {
        const a = (c / 18) * Math.PI * 2;
        const r = 1.2 + (c % 3) * 1.65;
        const card = new THREE.Mesh(cardGeo, canopyMat);
        card.position.set(Math.cos(a) * r, 9.2 + (c % 3) * 1.1, Math.sin(a) * r);
        card.rotation.set((c % 3 - 1) * 0.4, a, 0);
        treeGroup.add(card);
      }

      const bfs = [];
      for (let b = 0; b < 14; b++) {
        const bf = createButterflyMesh(b % 2 === 0 ? 0x86efac : 0xfde047);
        treeGroup.add(bf);
        bfs.push({ mesh: bf, a: (b / 14) * Math.PI * 2, r: 2.5 + (b % 4) * 1.3, y: 1.5 + (b % 5) * 1.6 });
      }

      treeGroup.scale.set(0.1, 0.05, 0.1);
      addEffect(treeGroup, 3.0, (dt, age, ma) => {
        const p = age / ma;
        const grow = p < 0.22 ? p / 0.22 : p > 0.78 ? Math.max(0.01, (1 - p) / 0.22) : 1;
        treeGroup.scale.set(grow, grow, grow);
        treeGroup.rotation.y += dt * 0.25;
        for (const b of bfs) {
          const ang = b.a + age * 1.8;
          b.mesh.position.set(Math.cos(ang) * (b.r + age * 1.1), b.y + Math.sin(age * 4 + b.a) * 0.5, Math.sin(ang) * (b.r + age * 1.1));
          const flap = Math.sin(age * 18 + b.a) * 0.8;
          b.mesh.userData.leftW.rotation.y = flap;
          b.mesh.userData.rightW.rotation.y = Math.PI - flap;
        }
      });
    }
    return;
  }

  // =========================================================================
  // 3. HỆ THỦY — ĐẠI DƯƠNG & ĐINH BA (Hydro Trident, Surfing 3D Wave, Water Bubble, Whirlpool, Tsunami!)
  // =========================================================================
  if (id === 'thuy') {
    if (skillIdx === 0) {
      // [1] Thương Hải Xung Kích: Sculpted 3-Prong Glowing Hydro Trident thrusting forward!
      const tri = createHydroTrident(0.95);
      tri.position.copy(origin);
      tri.lookAt(origin.clone().add(fwd));
      tri.rotateX(Math.PI / 2);
      addEffect(tri, 0.65, (dt, age, ma) => {
        tri.position.addScaledVector(fwd, 21 * dt);
        tri.rotateY(dt * 8);
        if (age > ma * 0.7) tri.scale.setScalar(Math.max(0.01, (ma - age) / (ma * 0.3)));
      });
    } else if (skillIdx === 1) {
      // [2] Lướt Sóng Bạch Triều: Sculpted Curling 3D Ocean Wave Crest + Spraying Droplets!
      const waveGroup = new THREE.Group();
      const waveArc = new THREE.Mesh(
        new THREE.CylinderGeometry(1.4, 1.8, 3.2, 16, 1, true, 0, Math.PI * 0.9),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.8, transparent: true, opacity: 0.82, side: THREE.DoubleSide })
      );
      waveArc.rotation.z = Math.PI / 2;
      waveArc.position.set(0, 0.9, 0);
      const foamCrest = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.28, 3.3, 10),
        new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.9 })
      );
      foamCrest.rotation.z = Math.PI / 2;
      foamCrest.position.set(0, 1.95, 0.9);
      waveGroup.add(waveArc, foamCrest);
      waveGroup.position.copy(playerPos);
      waveGroup.rotation.y = playerFacing;

      addEffect(waveGroup, 0.85, (dt, age, ma) => {
        waveGroup.position.addScaledVector(fwd, 14 * dt);
        waveGroup.scale.set(1 + age * 0.6, Math.max(0.1, 1 - (age / ma) * 0.5), 1 + age * 0.5);
      });

      for (let d = 0; d < 16; d++) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.dropletTex, transparent: true, depthWrite: false }));
        sp.scale.set(0.45, 0.45, 1);
        sp.position.copy(playerPos).add(new THREE.Vector3((Math.random() - 0.5) * 2.5, 0.6, (Math.random() - 0.5) * 2.5));
        const vel = fwd.clone().multiplyScalar(8 + Math.random() * 6).add(new THREE.Vector3((Math.random() - 0.5) * 4, 3 + Math.random() * 3, (Math.random() - 0.5) * 4));
        addEffect(sp, 0.75, (dt, age, ma) => {
          vel.y -= 12 * dt;
          sp.position.addScaledVector(vel, dt);
          sp.material.opacity = Math.max(0, 1 - age / ma);
        });
      }
    } else if (skillIdx === 2) {
      // [3] Bọt Biển Hộ Thể: Iridescent Translucent Ocean Water Bubble + Orbiting Sparkling Foam Spheres!
      const bubbleGroup = new THREE.Group();
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(1.55, 28, 22),
        new THREE.MeshPhysicalMaterial({
          color: 0x7dd3fc,
          emissive: 0x0284c7,
          emissiveIntensity: 0.45,
          roughness: 0.05,
          metalness: 0.1,
          transparent: true,
          opacity: 0.34,
          side: THREE.DoubleSide
        })
      );
      sphere.position.y = 1.38;
      bubbleGroup.add(sphere);

      const waterRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.68, 0.07, 10, 40),
        new THREE.MeshStandardMaterial({ color: 0xbae6fd, emissive: 0x38bdf8, emissiveIntensity: 1.0 })
      );
      waterRing.position.y = 1.38;
      waterRing.rotation.x = Math.PI / 2.4;
      bubbleGroup.add(waterRing);

      for (let b = 0; b < 12; b++) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.dropletTex, transparent: true, depthWrite: false }));
        sp.scale.set(0.32, 0.32, 1);
        const a = (b / 12) * Math.PI * 2;
        sp.position.set(Math.cos(a) * 1.65, 0.8 + (b % 3) * 0.55, Math.sin(a) * 1.65);
        bubbleGroup.add(sp);
      }

      addEffect(bubbleGroup, 3.8, (dt, age, ma) => {
        bubbleGroup.position.copy(playerPos);
        bubbleGroup.rotation.y += dt * 2.2;
        waterRing.rotation.z += dt * 3.5;
        if (age > ma - 0.5) bubbleGroup.scale.setScalar(Math.max(0.01, (ma - age) / 0.5));
      });
    } else if (skillIdx === 3) {
      // [Q] Thủy Triều Luân Chuyển: Swirling 3D Ocean Whirlpool Funnel + Twin Helical Wave Ribbons!
      addGroundRing(0x38bdf8, 10, 1.5);
      const vortex = new THREE.Group();
      vortex.position.copy(playerPos);

      const funnel = new THREE.Mesh(
        new THREE.CylinderGeometry(4.5, 1.3, 4.2, 28, 1, true),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0369a1, emissiveIntensity: 0.9, transparent: true, opacity: 0.52, side: THREE.DoubleSide })
      );
      funnel.position.y = 2.1;
      vortex.add(funnel);

      for (let r = 0; r < 2; r++) {
        const pts = [];
        for (let s = 0; s <= 24; s++) {
          const u = s / 24;
          const a = u * Math.PI * 4 + r * Math.PI;
          const rad = 1.4 + u * 3.2;
          pts.push(new THREE.Vector3(Math.cos(a) * rad, u * 4.4, Math.sin(a) * rad));
        }
        vortex.add(new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.16, 8, false),
          new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.85 })
        ));
      }

      addEffect(vortex, 1.9, (dt, age, ma) => {
        vortex.rotation.y += dt * 5.2;
        const p = age / ma;
        const s = p < 0.2 ? p / 0.2 : p > 0.75 ? Math.max(0.01, (1 - p) / 0.25) : 1;
        vortex.scale.set(s, s, s);
      });
    } else {
      // [R] Đại Dương Nộ Triều: Giant Towering Leviathan Hydro Trident + 3 Tsunami Wave Rings + 28 Droplets!
      for (let r = 0; r < 3; r++) addGroundRing(0x38bdf8, 10 + r * 4, 1.5 + r * 0.25, 0.2 + r * 0.6);

      const giantTrident = createHydroTrident(4.2);
      giantTrident.position.set(playerPos.x, playerPos.y - 4, playerPos.z);
      addEffect(giantTrident, 2.3, (dt, age, ma) => {
        const p = age / ma;
        giantTrident.position.y = p < 0.25 ? playerPos.y - 4 + (p / 0.25) * 9.5 : playerPos.y + 5.5;
        giantTrident.rotation.y += dt * 2.2;
        if (p > 0.78) giantTrident.scale.setScalar(Math.max(0.01, (1 - p) / 0.22));
      });

      for (let d = 0; d < 28; d++) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.dropletTex, transparent: true, depthWrite: false }));
        sp.scale.set(0.65, 0.65, 1);
        const a = (d / 28) * Math.PI * 2;
        sp.position.set(playerPos.x + Math.cos(a) * 2.2, playerPos.y + 0.5, playerPos.z + Math.sin(a) * 2.2);
        const dir = new THREE.Vector3(Math.cos(a) * 5.5, 9 + (d % 4) * 2.5, Math.sin(a) * 5.5);
        addEffect(sp, 1.6, (dt, age, ma) => {
          dir.y -= 11 * dt;
          sp.position.addScaledVector(dir, dt);
          sp.material.opacity = Math.max(0, 1 - age / ma);
        });
      }
    }
    return;
  }

  // =========================================================================
  // 4. HỆ HỎA — CUNG THẦN & NGŨ HỎA SƠN (Fire Arrows, Phoenix Corona, Arrow Rain, 5 Erupting Volcanoes!)
  // =========================================================================
  if (id === 'hoa') {
    if (skillIdx === 0) {
      // [1] Liệt Diễm Tiễn: Sculpted Blazing Feathered Fire Arrow streaking forward!
      const arr = createSculptedFireArrow(1.2);
      arr.position.copy(origin);
      arr.lookAt(origin.clone().add(fwd));
      arr.rotateX(Math.PI / 2);
      addEffect(arr, 0.65, (dt) => {
        arr.position.addScaledVector(fwd, 28 * dt);
        arr.rotateY(dt * 14);
      });
    } else if (skillIdx === 1) {
      // [2] Tam Hỏa Liên Xạ: 3 Sculpted Molten Flame Arrows fanning out with fire cloud wakes!
      for (let i = -1; i <= 1; i++) {
        const dir = new THREE.Vector3(Math.sin(playerFacing + i * 0.26), 0.02, Math.cos(playerFacing + i * 0.26)).normalize();
        const arr = createSculptedFireArrow(1.3);
        const puff = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.firePuffTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
        puff.scale.set(1.2, 1.2, 1);
        arr.add(puff);
        arr.position.copy(origin);
        arr.lookAt(origin.clone().add(dir));
        arr.rotateX(Math.PI / 2);
        addEffect(arr, 0.85, (dt, age, ma) => {
          arr.position.addScaledVector(dir, 24 * dt);
          if (age > ma * 0.75) arr.scale.setScalar(Math.max(0.01, (ma - age) / (ma * 0.25)));
        });
      }
    } else if (skillIdx === 2) {
      // [3] Vòng Lửa Tro Tàn: Crossed Solar Flame Corona Rings + 10 Swirling Fire Cloud Puffs!
      const fireAura = new THREE.Group();
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xff6a1a, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending });
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.09, 8, 40), ringMat);
      r1.rotation.x = Math.PI / 2;
      r1.position.y = 1.2;
      fireAura.add(r1);

      for (let f = 0; f < 10; f++) {
        const a = (f / 10) * Math.PI * 2;
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.firePuffTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
        sp.scale.set(1.1, 1.1, 1);
        sp.position.set(Math.cos(a) * 1.75, 1.15 + (f % 2) * 0.35, Math.sin(a) * 1.75);
        fireAura.add(sp);
      }

      addEffect(fireAura, 3.8, (dt, age, ma) => {
        fireAura.position.copy(playerPos);
        fireAura.rotation.y += dt * 4.2;
        if (age > ma - 0.5) fireAura.scale.setScalar(Math.max(0.01, (ma - age) / 0.5));
      });
    } else if (skillIdx === 3) {
      // [Q] Mưa Tên Phượng Hoàng: Blazing Sky Ring raining 16 Sculpted Flaming Arrows diagonally down!
      const targetCenter = playerPos.clone().addScaledVector(fwd, 5.5);
      const groundTarget = new THREE.Mesh(
        new THREE.RingGeometry(3.4, 4.0, 36),
        new THREE.MeshBasicMaterial({ color: 0xff4733, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
      );
      groundTarget.rotation.x = -Math.PI / 2;
      groundTarget.position.set(targetCenter.x, playerPos.y + 0.14, targetCenter.z);
      addEffect(groundTarget, 1.8, (dt, age, ma) => {
        groundTarget.rotation.z += dt * 2.5;
        groundTarget.material.opacity = Math.max(0, 0.85 * (1 - age / ma));
      });

      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const r = 0.6 + (i % 4) * 0.95;
        const arr = createSculptedFireArrow(1.25);
        arr.rotation.x = Math.PI;
        arr.position.set(targetCenter.x + Math.cos(a) * r, playerPos.y + 12 + (i % 5) * 1.8, targetCenter.z + Math.sin(a) * r);
        const delay = (i % 5) * 0.08;
        addEffect(arr, 1.8, (dt, age, ma) => {
          if (age < delay) return;
          arr.position.y = Math.max(playerPos.y + 0.75, arr.position.y - 26 * dt);
          if (age > ma - 0.35) arr.scale.setScalar(Math.max(0.01, (ma - age) / 0.35));
        });
      }
    } else {
      // [R] Ngũ Sơn Bùng Nổ: 5 ERUPTING MINI VOLCANOES (Ngũ Hỏa Sơn!) + Central Solar Fire Pillar!
      addGroundRing(0xff4733, 13, 2.0);
      const volcGroup = new THREE.Group();
      volcGroup.position.copy(playerPos);

      const basaltMat = new THREE.MeshStandardMaterial({ color: 0x261513, emissive: 0x6b1407, emissiveIntensity: 0.6, roughness: 0.85 });
      const lavaMat = new THREE.MeshBasicMaterial({ color: 0xff6a1a });
      const lavaJets = [];

      for (let v = 0; v < 5; v++) {
        const a = (v / 5) * Math.PI * 2;
        const vx = Math.cos(a) * 5.2;
        const vz = Math.sin(a) * 5.2;
        const cone = new THREE.Mesh(new THREE.ConeGeometry(1.6, 2.6, 8), basaltMat);
        cone.position.set(vx, 1.2, vz);
        volcGroup.add(cone);

        const crater = new THREE.Mesh(new THREE.CircleGeometry(0.58, 12), lavaMat);
        crater.rotation.x = -Math.PI / 2;
        crater.position.set(vx, 2.52, vz);
        volcGroup.add(crater);

        const jet = new THREE.Mesh(
          new THREE.CylinderGeometry(0.28, 0.65, 7.5, 10, 1, true),
          new THREE.MeshBasicMaterial({ color: 0xff5722, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
        );
        jet.position.set(vx, 6.0, vz);
        volcGroup.add(jet);
        lavaJets.push(jet);
      }

      // Blazing Central Solar Pillar
      const centralPillar = new THREE.Mesh(
        new THREE.CylinderGeometry(1.4, 2.4, 16, 18, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xff9f1c, transparent: true, opacity: 0.58, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
      );
      centralPillar.position.y = 8;
      volcGroup.add(centralPillar);

      volcGroup.scale.set(1, 0.05, 1);
      addEffect(volcGroup, 2.5, (dt, age, ma) => {
        const p = age / ma;
        const rise = p < 0.2 ? p / 0.2 : p > 0.78 ? Math.max(0.01, (1 - p) / 0.22) : 1;
        volcGroup.scale.set(1, rise, 1);
        centralPillar.rotation.y += dt * 4.5;
        lavaJets.forEach((j, idx) => { j.rotation.y -= dt * (3 + idx); });
      });
    }
    return;
  }

  // =========================================================================
  // 5. HỆ THỔ — BÚA CHIẾN & ĐẤT MẸ (Ground Rock Spikes, Sandstorm Tornado, Stone Slabs, Canyon Pillars, Falling Meteors!)
  // =========================================================================
  if (id === 'tho') {
    const canyonMat = new THREE.MeshStandardMaterial({ color: 0x8d5b32, emissive: 0x6b3e18, emissiveIntensity: 0.45, roughness: 0.82 });
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xd99b38, emissive: 0x996515, emissiveIntensity: 0.6, metalness: 0.85, roughness: 0.3 });

    if (skillIdx === 0) {
      // [1] Trọng Chùy Phá Thạch: 5 Jagged Brown Sandstone Spikes erupting sequentially forward along the ground!
      for (let i = 0; i < 5; i++) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.45 + i * 0.08, 1.5 + i * 0.25, 6), canyonMat);
        const pos = playerPos.clone().addScaledVector(fwd, 2.2 + i * 1.75);
        spike.position.set(pos.x, playerPos.y - 1.5, pos.z);
        spike.rotation.y = i * 1.1;
        const delay = i * 0.07;
        addEffect(spike, 1.0, (dt, age, ma) => {
          if (age < delay) return;
          const p = (age - delay) / (ma - delay);
          const h = p < 0.25 ? p / 0.25 : p > 0.7 ? Math.max(0, (1 - p) / 0.3) : 1;
          spike.position.y = playerPos.y - 1.2 + h * (1.85 + i * 0.14);
        });
      }
    } else if (skillIdx === 1) {
      // [2] Bão Cát Ốc Đảo: Towering Swirling 3D Desert Sandstorm Tornado Funnel + Flying Boulders!
      const tornado = new THREE.Group();
      tornado.position.copy(playerPos);

      for (let layer = 0; layer < 8; layer++) {
        const r = 1.1 + layer * 0.42;
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(r, 0.16, 6, 20),
          new THREE.MeshBasicMaterial({ color: 0xd99b52, transparent: true, opacity: 0.45 })
        );
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 0.4 + layer * 0.52;
        tornado.add(ring);

        const puff = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.sandPuffTex, transparent: true, opacity: 0.72, depthWrite: false }));
        const a = (layer / 8) * Math.PI * 2;
        puff.scale.set(2.2, 2.2, 1);
        puff.position.set(Math.cos(a) * r, 0.6 + layer * 0.5, Math.sin(a) * r);
        tornado.add(puff);
      }

      addEffect(tornado, 1.8, (dt, age, ma) => {
        tornado.position.addScaledVector(fwd, 5.5 * dt);
        tornado.rotation.y += dt * 7.5;
        const p = age / ma;
        const s = p < 0.18 ? p / 0.18 : p > 0.75 ? Math.max(0.01, (1 - p) / 0.25) : 1;
        tornado.scale.set(s, s, s);
      });
    } else if (skillIdx === 2) {
      // [3] Khiên Đất Mẹ Bất Hoại: 5 Heavy Monolithic Carved Stone Slabs banded in Bronze orbiting Hero!
      const fortress = new THREE.Group();
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const slab = new THREE.Group();
        const rock = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.35, 0.24), canyonMat);
        const band = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.22, 0.28), bronzeMat);
        slab.add(rock, band);
        slab.position.set(Math.cos(a) * 1.85, 1.35, Math.sin(a) * 1.85);
        slab.lookAt(0, 1.35, 0);
        fortress.add(slab);
      }
      addEffect(fortress, 4.2, (dt, age, ma) => {
        fortress.position.copy(playerPos);
        fortress.rotation.y += dt * 2.0;
        if (age > ma - 0.5) fortress.scale.setScalar(Math.max(0.01, (ma - age) / 0.5));
      });
    } else if (skillIdx === 3) {
      // [Q] Địa Chấn Hẻm Núi: 10 Towering Jagged Canyon Rock Pillars thrusting up around Hero!
      addGroundRing(0xc68346, 10.5, 1.4);
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.72, 3.8, 6), canyonMat);
        pillar.position.set(playerPos.x + Math.cos(a) * 4.6, playerPos.y - 2.2, playerPos.z + Math.sin(a) * 4.6);
        pillar.rotation.z = -Math.cos(a) * 0.22;
        pillar.rotation.x = Math.sin(a) * 0.22;
        addEffect(pillar, 1.85, (dt, age, ma) => {
          const p = age / ma;
          const rise = p < 0.2 ? p / 0.2 : p > 0.75 ? Math.max(0, (1 - p) / 0.25) : 1;
          pillar.position.y = playerPos.y - 2.0 + rise * 3.6;
        });
      }
    } else {
      // [R] Đất Mẹ Chấn Thiên: Glowing Earth Tectonic Mandala + 12 HUGE Falling Amber Earth Meteor Boulders!
      addGroundRing(0xf5b864, 14, 2.2);
      const mandala = new THREE.Mesh(
        new THREE.RingGeometry(4.8, 5.8, 8),
        new THREE.MeshBasicMaterial({ color: 0xf5b864, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
      );
      mandala.rotation.x = -Math.PI / 2;
      mandala.position.set(playerPos.x, playerPos.y + 0.16, playerPos.z);
      addEffect(mandala, 2.4, (dt, age, ma) => {
        mandala.rotation.z += dt * 1.4;
        mandala.material.opacity = Math.max(0, 0.9 * (1 - age / ma));
      });

      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const r = 2.2 + (i % 3) * 2.1;
        const meteor = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75 + (i % 3) * 0.22, 0), i % 2 === 0 ? canyonMat : bronzeMat);
        meteor.position.set(playerPos.x + Math.cos(a) * r, playerPos.y + 14 + (i % 4) * 2.5, playerPos.z + Math.sin(a) * r);
        const delay = (i % 4) * 0.12;
        addEffect(meteor, 2.3, (dt, age, ma) => {
          if (age < delay) return;
          meteor.position.y = Math.max(playerPos.y + 0.65, meteor.position.y - 24 * dt);
          meteor.rotation.x += dt * 4;
          meteor.rotation.y += dt * 5;
          if (age > ma - 0.45) meteor.scale.setScalar(Math.max(0.01, (ma - age) / 0.45));
        });
      }
    }
  }
}
