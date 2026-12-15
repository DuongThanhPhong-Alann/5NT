import * as THREE from 'three';

/**
 * ITEM 16: LIVING ECOSYSTEM BUILDER (Animated Wildlife, Magical Creatures & Signature Flora!)
 * Lightweight, high-FPS procedural 3D fauna & magical wisps for Thánh Đô and ALL 5 Elemental Kingdoms.
 */

function createWingedBird(color = 0xffffff, wingColor = 0xe2e8f0, scale = 1.0) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.55 });
  const wingMat = new THREE.MeshStandardMaterial({ color: wingColor, roughness: 0.5, side: THREE.DoubleSide });
  const body = new THREE.Mesh(new THREE.ConeGeometry(0.18 * scale, 0.72 * scale, 6), bodyMat);
  body.rotation.x = Math.PI / 2;
  const wingL = new THREE.Mesh(new THREE.PlaneGeometry(0.85 * scale, 0.32 * scale), wingMat);
  wingL.position.set(-0.42 * scale, 0.04 * scale, 0);
  wingL.rotation.x = -Math.PI / 2;
  const wingR = new THREE.Mesh(new THREE.PlaneGeometry(0.85 * scale, 0.32 * scale), wingMat);
  wingR.position.set(0.42 * scale, 0.04 * scale, 0);
  wingR.rotation.x = -Math.PI / 2;
  g.add(body, wingL, wingR);
  return { mesh: g, wingL, wingR };
}

function createMagicalSpirit(coreHex, haloHex, scale = 1.0) {
  const g = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.32 * scale, 1),
    new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: coreHex, emissiveIntensity: 1.65, roughness: 0.12 })
  );
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.55 * scale, 0.045 * scale, 6, 20),
    new THREE.MeshBasicMaterial({ color: haloHex, transparent: true, opacity: 0.85 })
  );
  const wL = new THREE.Mesh(
    new THREE.PlaneGeometry(0.55 * scale, 0.32 * scale),
    new THREE.MeshBasicMaterial({ color: haloHex, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
  );
  wL.position.set(-0.44 * scale, 0.08 * scale, 0);
  const wR = wL.clone();
  wR.position.x = 0.44 * scale;
  g.add(core, halo, wL, wR);
  return { mesh: g, halo, wingL: wL, wingR: wR };
}

function createQuadrupedAnimal(bodyCol, legCol, scale = 1.0, hasAntlers = false, hasHump = false) {
  const g = new THREE.Group();
  const bMat = new THREE.MeshStandardMaterial({ color: bodyCol, roughness: 0.78 });
  const lMat = new THREE.MeshStandardMaterial({ color: legCol, roughness: 0.82 });
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.75 * scale, 0.65 * scale, 1.45 * scale), bMat);
  torso.position.y = 0.92 * scale;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.24 * scale, 0.65 * scale, 7), bMat);
  neck.position.set(0, 1.32 * scale, 0.65 * scale);
  neck.rotation.x = 0.35;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.36 * scale, 0.32 * scale, 0.56 * scale), bMat);
  head.position.set(0, 1.62 * scale, 0.88 * scale);
  g.add(torso, neck, head);

  if (hasHump) {
    const hump = new THREE.Mesh(new THREE.SphereGeometry(0.42 * scale, 8, 8), bMat);
    hump.scale.set(0.85, 0.9, 1.15);
    hump.position.set(0, 1.38 * scale, 0);
    g.add(hump);
  }
  if (hasAntlers) {
    const antMat = new THREE.MeshStandardMaterial({ color: 0xe6d3a7, roughness: 0.6 });
    [-0.14, 0.14].forEach((ax) => {
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.03 * scale, 0.05 * scale, 0.55 * scale, 5), antMat);
      ant.position.set(ax * scale, 1.98 * scale, 0.82 * scale);
      ant.rotation.z = ax > 0 ? -0.42 : 0.42;
      g.add(ant);
    });
  }

  const legs = [];
  [[-0.24, 0.45], [0.24, 0.45], [-0.24, -0.45], [0.24, -0.45]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * scale, 0.07 * scale, 0.72 * scale, 6), lMat);
    leg.position.set(lx * scale, 0.36 * scale, lz * scale);
    g.add(leg);
    legs.push(leg);
  });
  return { mesh: g, legs };
}

/**
 * Builds the living Capital Ecosystem:
 * - Soaring Golden-White Doves circling the Plaza & Palace Spires
 * - Glowing Sakura Butterflies / Spirit Fireflies across Plaza, Hero Villa & Sakura Park
 * - Swimming Colorful Koi Fish inside the Inner Canal & Central Fountain
 */
export function buildCapitalEcosystem({ lowDetail = false } = {}) {
  const group = new THREE.Group();
  const creatures = [];

  // 1. 18 Soaring White & Gold Doves circling overhead
  for (let i = 0; i < (lowDetail ? 6 : 18); i++) {
    const b = createWingedBird(0xfdfbf7, i % 3 === 0 ? 0xf5d78e : 0xe2e8f0, 0.95 + (i % 3) * 0.18);
    const center = i < 10 ? { x: 0, z: -30 } : i < 14 ? { x: 285, z: 285 } : { x: -250, z: 0 };
    group.add(b.mesh);
    creatures.push({
      kind: 'bird',
      ...b,
      cx: center.x,
      cz: center.z,
      radius: 22 + (i % 6) * 14,
      baseY: 16 + (i % 5) * 5.5,
      speed: (i % 2 === 0 ? 1 : -1) * (0.28 + (i % 4) * 0.06),
      phase: i * 0.9
    });
  }

  // 2. 20 Magical Butterflies & Luminescent Light Sprites in Plaza, Sakura Park & Villa Garden
  const spriteColors = [0xffa8d8, 0xffe078, 0x7dd3fc, 0x86efac];
  for (let i = 0; i < (lowDetail ? 8 : 20); i++) {
    const col = spriteColors[i % spriteColors.length];
    const sp = createMagicalSpirit(col, col, 0.52);
    const zone = i < 8 ? { x: 0, z: 10, r: 24 } : i < 14 ? { x: 285, z: 285, r: 42 } : { x: 78, z: -26, r: 16 };
    group.add(sp.mesh);
    creatures.push({
      kind: 'spirit',
      ...sp,
      cx: zone.x,
      cz: zone.z,
      radius: 5 + (i % 5) * (zone.r * 0.2),
      baseY: 2.2 + (i % 4) * 0.85,
      speed: (i % 2 === 0 ? 1 : -1) * (0.45 + (i % 3) * 0.14),
      phase: i * 1.3
    });
  }

  // 3. 16 Colorful Koi Fish swimming gently in the Inner Imperial Canal (R = 50m)!
  const koiColors = [0xff6b35, 0xfef08a, 0xffffff, 0xef4444];
  for (let i = 0; i < 16; i++) {
    const koi = new THREE.Mesh(
      new THREE.ConeGeometry(0.16, 0.72, 6),
      new THREE.MeshStandardMaterial({ color: koiColors[i % koiColors.length], roughness: 0.35 })
    );
    koi.rotation.x = Math.PI / 2;
    group.add(koi);
    creatures.push({
      kind: 'koi',
      mesh: koi,
      cx: 0,
      cz: 0,
      radius: 47.5 + (i % 4) * 1.5,
      baseY: -0.42,
      speed: (i % 2 === 0 ? 1 : -1) * (0.06 + (i % 3) * 0.02),
      phase: (i / 16) * Math.PI * 2
    });
  }

  return { group, creatures };
}

/**
 * Builds Signature Wildlife, Magical Creatures & Elemental Flora for EACH of the 5 Kingdoms!
 */
export function buildKingdomEcosystem(kingdomId, getHeight) {
  const group = new THREE.Group();
  const creatures = [];

  if (kingdomId === 'kim') {
    // Stonework Kingdom: Mountain Eagles + Floating Golden Ore Wisps + Crystal Ferns!
    for (let i = 0; i < 12; i++) {
      const b = createWingedBird(0x453b2f, 0xd4a438, 1.35);
      group.add(b.mesh);
      creatures.push({ kind: 'bird', ...b, cx: 0, cz: -80, radius: 55 + i * 12, baseY: 36 + (i % 4) * 10, speed: 0.24, phase: i * 1.1 });
    }
    for (let i = 0; i < 14; i++) {
      const sp = createMagicalSpirit(0xf5c542, 0xffe484, 0.85);
      group.add(sp.mesh);
      creatures.push({ kind: 'spirit', ...sp, cx: (i - 7) * 28, cz: -40 - (i % 4) * 45, radius: 14, baseY: 4.5, speed: 0.55, phase: i * 0.9, groundOffset: true });
    }
  } else if (kingdomId === 'moc') {
    // Naturalia Kingdom: Forest Stags/Deer + Emerald Leaf Sprites + Bioluminescent Giant Mushrooms!
    for (let i = 0; i < 14; i++) {
      const deer = createQuadrupedAnimal(0xa36b3e, 0x5c3a21, 0.95, i % 2 === 0, false);
      group.add(deer.mesh);
      creatures.push({ kind: 'walker', ...deer, cx: (i - 7) * 32, cz: -25 - (i % 5) * 42, radius: 18 + (i % 3) * 8, speed: 0.16 + (i % 3) * 0.04, phase: i * 1.4 });
    }
    for (let i = 0; i < 18; i++) {
      const sp = createMagicalSpirit(0x2ecc71, 0xa7f3d0, 0.72);
      group.add(sp.mesh);
      creatures.push({ kind: 'spirit', ...sp, cx: (i - 9) * 24, cz: -35 - (i % 4) * 38, radius: 16, baseY: 3.4, speed: 0.62, phase: i * 1.2, groundOffset: true });
    }
    // Signature Bioluminescent Giant Forest Mushrooms
    const capMat = new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.55, roughness: 0.45 });
    const stemMat = new THREE.MeshStandardMaterial({ color: 0xf4ecd8, roughness: 0.78 });
    for (let m = 0; m < 36; m++) {
      const a = (m / 36) * Math.PI * 2;
      const r = 45 + (m % 6) * 45;
      const mx = Math.cos(a) * r;
      const mz = Math.sin(a) * r;
      const my = getHeight(mx, mz);
      const mg = new THREE.Group();
      mg.position.set(mx, my, mz);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 2.2, 7), stemMat);
      stem.position.y = 1.1;
      const cap = new THREE.Mesh(new THREE.SphereGeometry(1.35, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), capMat);
      cap.position.y = 2.0;
      mg.add(stem, cap);
      group.add(mg);
    }
  } else if (kingdomId === 'thuy') {
    // Oceana Kingdom: Seabirds above Gate Isle + Glowing Aqua Jellyfish & Manta Spirits underwater!
    for (let i = 0; i < 10; i++) {
      const gull = createWingedBird(0xffffff, 0xbae6fd, 1.05);
      group.add(gull.mesh);
      creatures.push({ kind: 'bird', ...gull, cx: 0, cz: 40, radius: 34 + i * 8, baseY: 18 + (i % 4) * 4, speed: 0.34, phase: i * 1.1 });
    }
    for (let i = 0; i < 18; i++) {
      const jelly = createMagicalSpirit(0x38bdf8, 0xa5f3fc, 0.95);
      group.add(jelly.mesh);
      creatures.push({ kind: 'spirit', ...jelly, cx: (i - 9) * 34, cz: -140 - (i % 4) * 55, radius: 22, baseY: -10 - (i % 4) * 3, speed: 0.35, phase: i * 1.1 });
    }
  } else if (kingdomId === 'hoa') {
    // Ignis Caldera: Mini Flame Phoenixes + Ember Salamander Spirits + Glowing Obsidian Fire-Lotuses!
    for (let i = 0; i < 14; i++) {
      const phx = createWingedBird(0xff5a1f, 0xfbbf24, 1.35);
      group.add(phx.mesh);
      creatures.push({ kind: 'bird', ...phx, cx: 0, cz: -70, radius: 48 + i * 11, baseY: 26 + (i % 5) * 6, speed: 0.36, phase: i * 0.9 });
    }
    for (let i = 0; i < 14; i++) {
      const sp = createMagicalSpirit(0xff4733, 0xfde047, 0.8);
      group.add(sp.mesh);
      creatures.push({ kind: 'spirit', ...sp, cx: (i - 7) * 26, cz: -30 - (i % 4) * 40, radius: 15, baseY: 4.0, speed: 0.65, phase: i * 1.3, groundOffset: true });
    }
  } else if (kingdomId === 'tho') {
    // Terrasand Oasis: Striding Desert Camels & Oasis Gazelles + Golden Scarab Spirits + Blooming Oasis Cacti!
    for (let i = 0; i < 14; i++) {
      const camel = createQuadrupedAnimal(0xc99352, 0x8c5e2a, i % 2 === 0 ? 1.18 : 0.85, false, i % 2 === 0);
      group.add(camel.mesh);
      creatures.push({ kind: 'walker', ...camel, cx: (i - 7) * 35, cz: -20 - (i % 5) * 45, radius: 20 + (i % 3) * 8, speed: 0.14, phase: i * 1.5 });
    }
    for (let i = 0; i < 14; i++) {
      const sp = createMagicalSpirit(0xf59e0b, 0x2dd4bf, 0.78);
      group.add(sp.mesh);
      creatures.push({ kind: 'spirit', ...sp, cx: (i - 7) * 26, cz: -35 - (i % 4) * 40, radius: 16, baseY: 3.6, speed: 0.52, phase: i * 1.1, groundOffset: true });
    }
    const cactusMat = new THREE.MeshStandardMaterial({ color: 0x3f8f45, roughness: 0.8 });
    for (let c = 0; c < 32; c++) {
      const a = (c / 32) * Math.PI * 2 + 0.3;
      const r = 48 + (c % 5) * 46;
      const cx = Math.cos(a) * r;
      const cz = Math.sin(a) * r;
      const cy = getHeight(cx, cz);
      const cg = new THREE.Group();
      cg.position.set(cx, cy, cz);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 3.2, 7), cactusMat);
      trunk.position.y = 1.6;
      const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 1.3, 6), cactusMat);
      armL.position.set(-0.6, 2.0, 0);
      armL.rotation.z = 0.65;
      const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 1.1, 6), cactusMat);
      armR.position.set(0.55, 1.7, 0);
      armR.rotation.z = -0.65;
      cg.add(trunk, armL, armR);
      group.add(cg);
    }
  }

  return { group, creatures };
}

/**
 * Shared fast animation loop for all ecosystem birds, magical spirits, koi fish & grazing wildlife!
 */
export function updateEcosystemCreatures(creatures, t, dt, getHeight = null) {
  if (!creatures) return;
  for (let i = 0; i < creatures.length; i++) {
    const c = creatures[i];
    const a = c.phase + t * c.speed;
    const x = c.cx + Math.cos(a) * c.radius;
    const z = c.cz + Math.sin(a) * c.radius;
    const dir = c.speed >= 0 ? 1 : -1;
    const yaw = Math.atan2(-Math.sin(a) * dir, Math.cos(a) * dir);

    if (c.kind === 'bird') {
      const y = c.baseY + Math.sin(t * 1.4 + c.phase) * 1.8;
      c.mesh.position.set(x, y, z);
      c.mesh.rotation.y = yaw;
      const flap = Math.sin(t * 9.5 + c.phase) * 0.58;
      c.wingL.rotation.z = flap;
      c.wingR.rotation.z = -flap;
    } else if (c.kind === 'spirit') {
      const gy = c.groundOffset && getHeight ? getHeight(x, z) : 0;
      const y = gy + c.baseY + Math.sin(t * 2.6 + c.phase) * 0.75;
      c.mesh.position.set(x, y, z);
      c.mesh.rotation.y = yaw;
      c.halo.rotation.x = t * 2.2 + c.phase;
      c.halo.rotation.y = t * 1.6;
      const flutter = Math.sin(t * 14 + c.phase) * 0.65;
      c.wingL.rotation.y = flutter;
      c.wingR.rotation.y = -flutter;
    } else if (c.kind === 'koi') {
      c.mesh.position.set(x, c.baseY + Math.sin(t * 2.5 + c.phase) * 0.04, z);
      c.mesh.rotation.y = yaw;
    } else if (c.kind === 'walker') {
      const gy = getHeight ? getHeight(x, z) : 0;
      c.mesh.position.set(x, gy, z);
      c.mesh.rotation.y = yaw;
      const sw = Math.sin(t * 5.2 + c.phase) * 0.35;
      if (c.legs?.length === 4) {
        c.legs[0].rotation.x = sw;
        c.legs[3].rotation.x = sw;
        c.legs[1].rotation.x = -sw;
        c.legs[2].rotation.x = -sw;
      }
    }
  }
}
