import * as THREE from 'three';
import { createAnimeFaceTexture, createGlowSpriteTexture } from '../graphics/textures.js';

const glowTexCache = new Map();
function getGlowTex(hexStr) {
  if (!glowTexCache.has(hexStr)) {
    glowTexCache.set(hexStr, createGlowSpriteTexture('#ffffff', hexStr, 'rgba(0,0,0,0)'));
  }
  return glowTexCache.get(hexStr);
}

/**
 * Helper: Creates a smooth, organically tapered curved 3D hair lock / ribbon along a CatmullRomCurve3!
 * Eliminates harsh spiky ConeGeometry primitives for silky Genshin-style flowing anime hair.
 */
function createTaperedCurvedStrand(points, rStart, rMid, rEnd, tubularSegs = 16, radialSegs = 8) {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, tubularSegs, 1.0, radialSegs, false);
  const pos = geo.attributes.position;
  const frames = curve.computeFrenetFrames(tubularSegs, false);
  const center = new THREE.Vector3();
  const v = new THREE.Vector3();

  for (let i = 0; i <= tubularSegs; i++) {
    const u = i / tubularSegs;
    curve.getPointAt(u, center);
    // Smooth quadratic taper from root -> lush mid-volume -> silky fine tip!
    const rad = u < 0.35
      ? rStart + (rMid - rStart) * (u / 0.35)
      : rMid * (1 - ((u - 0.35) / 0.65)) + rEnd * ((u - 0.35) / 0.65);
    const n = frames.normals[i];
    const b = frames.binormals[i];
    for (let j = 0; j <= radialSegs; j++) {
      const idx = i * (radialSegs + 1) + j;
      const ang = (j / radialSegs) * Math.PI * 2;
      // Slightly flattened ribbon cross-section for silky hair locks!
      const nx = Math.cos(ang) * rad * 1.18;
      const ny = Math.sin(ang) * rad * 0.62;
      v.copy(center).addScaledVector(n, nx).addScaledVector(b, ny);
      pos.setXYZ(idx, v.x, v.y, v.z);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a SMOOTH, ORGANICALLY SCULPTED anime-proportioned 3D hero/NPC character:
 * - LatheGeometry contoured anatomy (tapered waist/chest, smooth curved thighs/calves/boots, sculpted shoulders)
 * - Sculpted anime head with subtle jawline taper + aspect-corrected luminous Genshin eyes
 * - Silky curved tapered TubeGeometry hair locks & flowing multi-strand back hair (ZERO spiky cones!)
 * - Curved pleated coat-tails / flared tunic skirt & smoothly waving vertex-animated cape
 */
export function buildDetailedAnimeCharacter({
  primaryColor = 0xf5c542,
  accentColor = 0x26231f,
  capeColor = 0x24201c,
  trimColor = 0xe8b948,
  hairColor = '#e4e8f0',
  eyeColor = '#f5b82e',
  skinTone = '#fce1cc',
  isLightTribe = false,
  isFemale = false,
  elementStoneTex = null,
  elementHexStr = '#f5c542'
}) {
  const group = new THREE.Group();

  const outfitMat = new THREE.MeshStandardMaterial({ color: primaryColor, roughness: 0.44, metalness: 0.16 });
  const darkFabricMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.66, metalness: 0.1 });
  const goldMat = new THREE.MeshStandardMaterial({ color: trimColor, roughness: 0.22, metalness: 0.92 });
  const hairMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(hairColor), roughness: 0.34, metalness: 0.08 });
  const skinMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(skinTone), roughness: 0.48 });
  const glowMat = new THREE.MeshPhysicalMaterial({
    color: primaryColor,
    emissive: primaryColor,
    emissiveIntensity: 0.85,
    roughness: 0.12,
    metalness: 0.15,
    clearcoat: 1.0
  });

  // --- 1. SMOOTH LATHE-SCULPTED ANATOMICAL LEGS & SLEEK RIDING BOOTS ---
  const thighProfile = [
    new THREE.Vector2(0.068, -0.48),
    new THREE.Vector2(0.088, -0.34),
    new THREE.Vector2(0.106, -0.14),
    new THREE.Vector2(0.102, 0.0)
  ];
  const thighGeo = new THREE.LatheGeometry(thighProfile, 20);

  const bootProfile = [
    new THREE.Vector2(0.064, -0.92),
    new THREE.Vector2(0.068, -0.82),
    new THREE.Vector2(0.092, -0.66),
    new THREE.Vector2(0.096, -0.52),
    new THREE.Vector2(0.082, -0.47)
  ];
  const bootGeo = new THREE.LatheGeometry(bootProfile, 20);

  const buildLeg = (side) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(side * (isFemale ? 0.135 : 0.15), 0.98, 0);

    const thigh = new THREE.Mesh(thighGeo, darkFabricMat);
    thigh.castShadow = true;
    legPivot.add(thigh);

    // Smooth curved knee guard
    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.078, 16, 12), goldMat);
    knee.scale.set(0.95, 1.15, 0.72);
    knee.position.set(0, -0.48, 0.048);
    legPivot.add(knee);

    const boot = new THREE.Mesh(bootGeo, darkFabricMat);
    boot.castShadow = true;
    legPivot.add(boot);

    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.092, 0.016, 10, 22), goldMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.53;
    legPivot.add(cuff);

    // Sleek smooth contoured boot foot (capsule-like rounded toe, ZERO blocky boxes!)
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.072, 16, 12), darkFabricMat);
    foot.scale.set(0.92, 0.65, 1.85);
    foot.position.set(0, -0.93, 0.068);
    foot.castShadow = true;
    legPivot.add(foot);

    const toeCap = new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 10), goldMat);
    toeCap.scale.set(0.95, 0.62, 1.15);
    toeCap.position.set(0, -0.935, 0.165);
    legPivot.add(toeCap);

    return legPivot;
  };

  const leftLeg = buildLeg(-1);
  const rightLeg = buildLeg(1);
  group.add(leftLeg, rightLeg);

  // --- 2. SMOOTH LATHE-SCULPTED ANATOMICAL TORSO (Contoured Chest -> Slim Waist -> Hips!) ---
  const torsoPts = isFemale
    ? [
        new THREE.Vector2(0.175, 0.96),
        new THREE.Vector2(0.215, 1.06),
        new THREE.Vector2(0.145, 1.24),
        new THREE.Vector2(0.195, 1.48),
        new THREE.Vector2(0.215, 1.62),
        new THREE.Vector2(0.14, 1.72)
      ]
    : [
        new THREE.Vector2(0.185, 0.96),
        new THREE.Vector2(0.215, 1.08),
        new THREE.Vector2(0.178, 1.26),
        new THREE.Vector2(0.238, 1.50),
        new THREE.Vector2(0.258, 1.64),
        new THREE.Vector2(0.155, 1.73)
      ];
  const torso = new THREE.Mesh(new THREE.LatheGeometry(torsoPts, 28), outfitMat);
  torso.scale.set(1.06, 1, 0.80);
  torso.castShadow = true;
  group.add(torso);

  // Sculpted Front Vest / Corset Overlay
  const vestPts = torsoPts.slice(1, 5).map((p) => new THREE.Vector2(p.x * 1.03, p.y));
  const vest = new THREE.Mesh(new THREE.LatheGeometry(vestPts, 24), darkFabricMat);
  vest.scale.set(1.05, 1, 0.81);
  vest.position.z = 0.012;
  group.add(vest);

  // Smooth Contoured Royal Belt & Faceted Elemental Buckle
  const belt = new THREE.Mesh(new THREE.TorusGeometry(isFemale ? 0.172 : 0.195, 0.036, 12, 28), goldMat);
  belt.rotation.x = Math.PI / 2;
  belt.scale.set(1.06, 0.82, 1);
  belt.position.y = 1.14;
  group.add(belt);

  const buckle = new THREE.Mesh(new THREE.OctahedronGeometry(0.068, 1), glowMat);
  buckle.scale.set(0.85, 1.25, 0.45);
  buckle.position.set(0, 1.14, isFemale ? 0.19 : 0.21);
  group.add(buckle);

  const chestGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.062, 1), glowMat);
  chestGem.scale.set(0.88, 1.28, 0.46);
  chestGem.position.set(0, 1.54, isFemale ? 0.20 : 0.22);
  group.add(chestGem);

  // Smooth Curved Flared Coat-Tail / Pleated Split Skirt (ZERO flat rectangles!)
  const skirtMat = outfitMat.clone();
  skirtMat.side = THREE.DoubleSide;
  const skirtGeo = new THREE.CylinderGeometry(
    isFemale ? 0.19 : 0.21,
    isFemale ? 0.42 : 0.36,
    0.58,
    28,
    4,
    true,
    Math.PI * 0.18,
    Math.PI * 1.64
  );
  // Add gentle organic fabric pleat ripples along skirt bottom
  const skPos = skirtGeo.attributes.position;
  for (let i = 0; i < skPos.count; i++) {
    const sy = skPos.getY(i);
    if (sy < 0) {
      const sx = skPos.getX(i);
      const sz = skPos.getZ(i);
      const ang = Math.atan2(sz, sx);
      const ripple = 1 + Math.sin(ang * 8) * 0.065 * Math.abs(sy / 0.29);
      skPos.setX(i, sx * ripple);
      skPos.setZ(i, sz * ripple);
    }
  }
  skirtGeo.computeVertexNormals();
  const skirt = new THREE.Mesh(skirtGeo, skirtMat);
  skirt.position.y = 0.84;
  // Open coat-tail split cleanly in FRONT (+Z) for male warriors so trousers & armored boots stay visible!
  skirt.rotation.y = isFemale ? Math.PI : 0;
  skirt.castShadow = true;
  group.add(skirt);

  const skirtHem = new THREE.Mesh(
    new THREE.TorusGeometry(isFemale ? 0.42 : 0.36, 0.018, 8, 32, Math.PI * 1.64),
    goldMat
  );
  skirtHem.rotation.x = Math.PI / 2;
  skirtHem.rotation.z = isFemale ? -Math.PI * 0.82 : Math.PI * 0.18;
  skirtHem.position.y = 0.56;
  group.add(skirtHem);

  // Ornate High Curved Royal Collar
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.155, 0.135, 0.14, 24, 1, true, Math.PI * 0.22, Math.PI * 1.56),
    goldMat.clone()
  );
  collar.material.side = THREE.DoubleSide;
  collar.position.set(0, 1.74, -0.01);
  group.add(collar);

  // Smooth Curved Layered Shoulder Pauldrons
  [-1, 1].forEach((side) => {
    const pGroup = new THREE.Group();
    pGroup.position.set(side * (isFemale ? 0.265 : 0.315), 1.65, 0);
    for (let layer = 0; layer < 2; layer++) {
      const plate = new THREE.Mesh(
        new THREE.SphereGeometry(0.138 - layer * 0.014, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
        layer === 0 ? goldMat : darkFabricMat
      );
      plate.scale.set(1.14, 0.78, 1.02);
      plate.position.set(side * layer * 0.025, -layer * 0.052, 0);
      plate.rotation.z = -side * (0.34 + layer * 0.14);
      plate.castShadow = true;
      pGroup.add(plate);
    }
    group.add(pGroup);
  });

  // --- 3. VERTEX-ANIMATED FLOWING TAILORED CLOTH CAPE (Tapered Swallowtail Silhouette) ---
  const capeGeo = new THREE.PlaneGeometry(0.74, 1.32, 10, 16);
  capeGeo.translate(0, -0.66, 0);
  // Sculpt cape narrower at shoulders and gracefully flared toward hem!
  const cPos = capeGeo.attributes.position;
  for (let i = 0; i < cPos.count; i++) {
    const u = Math.abs(cPos.getY(i)) / 1.32;
    const taper = 0.62 + u * 0.56;
    cPos.setX(i, cPos.getX(i) * taper);
  }
  capeGeo.computeVertexNormals();
  const capeMat = new THREE.MeshStandardMaterial({
    color: capeColor,
    roughness: 0.48,
    metalness: 0.14,
    side: THREE.DoubleSide
  });
  const cape = new THREE.Mesh(capeGeo, capeMat);
  cape.position.set(0, 1.66, -0.18);
  cape.castShadow = true;
  cape.userData.basePos = capeGeo.attributes.position.array.slice();
  group.add(cape);

  // --- 4. SMOOTH LATHE-SCULPTED ARMS, GAUNTLETS & HANDS ---
  const armProfile = [
    new THREE.Vector2(0.044, -0.58),
    new THREE.Vector2(0.058, -0.44),
    new THREE.Vector2(0.052, -0.30),
    new THREE.Vector2(0.068, -0.12),
    new THREE.Vector2(0.064, 0.0)
  ];
  const armGeo = new THREE.LatheGeometry(armProfile, 18);

  const buildArm = (side) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(side * (isFemale ? 0.275 : 0.325), 1.62, 0);

    const sleeve = new THREE.Mesh(armGeo, outfitMat);
    sleeve.castShadow = true;
    armPivot.add(sleeve);

    const gauntlet = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.048, 0.26, 16), darkFabricMat);
    gauntlet.position.y = -0.45;
    armPivot.add(gauntlet);

    const bracerRing = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.014, 8, 18), goldMat);
    bracerRing.rotation.x = Math.PI / 2;
    bracerRing.position.y = -0.33;
    armPivot.add(bracerRing);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 12), skinMat);
    hand.scale.set(0.9, 1.1, 0.85);
    hand.position.y = -0.62;
    armPivot.add(hand);

    return armPivot;
  };
  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);
  group.add(leftArm, rightArm);

  // --- 5. SCULPTED ANIME HEAD WITH TAPERED JAWLINE & SILKY CURVED TUBE HAIR LOCKS ---
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.076, 0.14, 16), skinMat);
  neck.position.y = 1.75;
  group.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.98, 0);

  const faceTex = createAnimeFaceTexture({ skinTone, eyeColor, hairColor });
  const headGeo = new THREE.SphereGeometry(0.212, 32, 28);
  // Gently sculpt subtle anime chin taper along lower hemisphere!
  const hPos = headGeo.attributes.position;
  for (let i = 0; i < hPos.count; i++) {
    const hx = hPos.getX(i);
    const hy = hPos.getY(i);
    const hz = hPos.getZ(i);
    if (hy < -0.02) {
      const chinFactor = Math.min(1, (-hy - 0.02) / 0.19);
      hPos.setX(i, hx * (1 - chinFactor * 0.24));
      hPos.setZ(i, hz * (1 - chinFactor * 0.16));
      hPos.setY(i, hy * (1 + chinFactor * 0.06));
    }
  }
  headGeo.computeVertexNormals();
  const headMesh = new THREE.Mesh(headGeo, new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.42 }));
  headMesh.rotation.y = -Math.PI / 2;
  headMesh.castShadow = true;
  headGroup.add(headMesh);

  // Smooth Volumetric Hair Crown Dome (high enough that eyes & eyebrows shine cleanly!)
  const hairCrown = new THREE.Mesh(
    new THREE.SphereGeometry(0.228, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.48),
    hairMat
  );
  hairCrown.position.set(0, 0.052, -0.022);
  hairCrown.rotation.x = -0.34;
  hairCrown.castShadow = true;
  headGroup.add(hairCrown);

  // Sweeping Curved Silky Anime Front Bangs (TubeGeometry strands — ZERO spiky cones!)
  const bangConfigs = [
    { x0: -0.06, x1: -0.14, x2: -0.18, y2: 0.02, z2: 0.16 },
    { x0: -0.02, x1: -0.06, x2: -0.09, y2: 0.075, z2: 0.195 },
    { x0: 0.01, x1: 0.02, x2: 0.01, y2: 0.085, z2: 0.20 },
    { x0: 0.04, x1: 0.09, x2: 0.12, y2: 0.07, z2: 0.19 },
    { x0: 0.07, x1: 0.15, x2: 0.19, y2: 0.01, z2: 0.155 }
  ];
  bangConfigs.forEach((b) => {
    const geo = createTaperedCurvedStrand(
      [
        new THREE.Vector3(b.x0, 0.21, 0.06),
        new THREE.Vector3(b.x1, 0.16, 0.175),
        new THREE.Vector3(b.x2, b.y2, b.z2)
      ],
      0.036, 0.032, 0.004, 12, 7
    );
    headGroup.add(new THREE.Mesh(geo, hairMat));
  });

  // Silky Curved Side Face-Framing Hair Locks sweeping gracefully past cheeks!
  [-1, 1].forEach((side) => {
    const sideLen = isFemale ? -0.34 : -0.16;
    const geo = createTaperedCurvedStrand(
      [
        new THREE.Vector3(side * 0.13, 0.16, 0.02),
        new THREE.Vector3(side * 0.215, 0.02, 0.09),
        new THREE.Vector3(side * 0.20, sideLen * 0.55, 0.115),
        new THREE.Vector3(side * 0.16, sideLen, 0.08)
      ],
      0.045, 0.042, 0.005, 16, 8
    );
    headGroup.add(new THREE.Mesh(geo, hairMat));
  });

  // Silky Flowing Multi-Strand Back Hair / Ponytail (animated while running!)
  const ponytailPivot = new THREE.Group();
  ponytailPivot.position.set(0, 0.04, -0.205);
  const hairRibbon = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.015, 10, 20), goldMat);
  ponytailPivot.add(hairRibbon);

  const strandCount = isFemale ? 5 : 3;
  for (let s = 0; s < strandCount; s++) {
    const spread = (s - (strandCount - 1) / 2) * 0.075;
    const len = isFemale ? 0.72 - Math.abs(spread) * 0.5 : 0.46 - Math.abs(spread) * 0.4;
    const geo = createTaperedCurvedStrand(
      [
        new THREE.Vector3(spread * 0.35, 0.02, 0.0),
        new THREE.Vector3(spread * 1.15, -len * 0.35, -0.09),
        new THREE.Vector3(spread * 1.35, -len * 0.72, -0.12),
        new THREE.Vector3(spread * 1.05, -len, -0.05)
      ],
      0.055, 0.052, 0.006, 18, 8
    );
    const strand = new THREE.Mesh(geo, hairMat);
    strand.castShadow = true;
    ponytailPivot.add(strand);
  }
  headGroup.add(ponytailPivot);

  // Delicate Gilded Circlet / Hairpin Ornament
  const hairpin = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.013, 8, 28, Math.PI * 0.82), goldMat);
  hairpin.rotation.x = Math.PI / 2 - 0.28;
  hairpin.rotation.z = Math.PI * 0.09;
  hairpin.position.set(0, 0.145, 0.005);
  headGroup.add(hairpin);

  group.add(headGroup);

  // Light Tribe Radiant Floating Halo
  if (isLightTribe) {
    const haloGroup = new THREE.Group();
    haloGroup.position.set(0, 2.04, -0.36);
    const outerH = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.026, 12, 48),
      new THREE.MeshStandardMaterial({ color: 0xfff0b3, emissive: 0xf5c542, emissiveIntensity: 2.0, metalness: 0.85 })
    );
    const innerH = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.016, 10, 36),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffe485, emissiveIntensity: 2.2 })
    );
    haloGroup.add(outerH, innerH);
    group.add(haloGroup);
    group.userData.halo = haloGroup;
  }

  // Orbiting REAL Elemental Stone Sprite beside Left Shoulder
  let stoneOrb = null;
  if (elementStoneTex) {
    stoneOrb = new THREE.Group();
    stoneOrb.position.set(-0.76, 1.96, -0.05);
    const stoneSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: elementStoneTex, transparent: true, depthWrite: false })
    );
    stoneSprite.scale.set(0.62, 0.62, 1);
    stoneOrb.add(stoneSprite);
    const glowSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: getGlowTex(elementHexStr),
        transparent: true,
        blending: THREE.AdditiveBlending,
        opacity: 0.24,
        depthWrite: false
      })
    );
    glowSprite.scale.set(0.84, 0.84, 1);
    stoneOrb.add(glowSprite);
    group.add(stoneOrb);
  }

  return { group, leftLeg, rightLeg, leftArm, rightArm, cape, ponytailPivot, stoneOrb };
}

/**
 * Builds ULTRA-SMOOTH BEVELED CURVED 3D PBR WEAPONS matching our 5 mythic weapon blueprints!
 * Uses smooth Bezier ExtrudeGeometry, LatheGeometry, organic TubeGeometry & MeshPhysicalMaterial gemstones!
 */
export function buildDetailedWeapon3D(element) {
  const g = new THREE.Group();
  const gemMat = new THREE.MeshPhysicalMaterial({
    color: element.colorHex,
    emissive: element.colorHex,
    emissiveIntensity: 1.05,
    roughness: 0.08,
    metalness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06
  });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xefc55a, roughness: 0.2, metalness: 0.94 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x35312c, roughness: 0.36, metalness: 0.72 });

  if (element.weaponClass === 'sword') {
    // 1. KIM THẠCH VƯƠNG THẦN KIẾM — Smooth Curved Beveled Broadsword + Winged Crossguard!
    const gripProfile = [
      new THREE.Vector2(0.01, -0.26),
      new THREE.Vector2(0.052, -0.20),
      new THREE.Vector2(0.032, -0.14),
      new THREE.Vector2(0.038, 0.02),
      new THREE.Vector2(0.034, 0.18),
      new THREE.Vector2(0.055, 0.22)
    ];
    g.add(new THREE.Mesh(new THREE.LatheGeometry(gripProfile, 20), darkMetal));

    const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.072, 1), goldMat);
    pommel.scale.set(0.9, 1.35, 0.7);
    pommel.position.y = -0.26;
    g.add(pommel);

    // Sculpted Curved Winged Crossguard (Bezier ExtrudeGeometry!)
    const guardShape = new THREE.Shape();
    guardShape.moveTo(0, -0.06);
    guardShape.bezierCurveTo(0.14, -0.04, 0.28, 0.02, 0.36, 0.16);
    guardShape.bezierCurveTo(0.24, 0.11, 0.14, 0.10, 0.06, 0.12);
    guardShape.lineTo(0, 0.16);
    guardShape.lineTo(-0.06, 0.12);
    guardShape.bezierCurveTo(-0.14, 0.10, -0.24, 0.11, -0.36, 0.16);
    guardShape.bezierCurveTo(-0.28, 0.02, -0.14, -0.04, 0, -0.06);
    const guardGeo = new THREE.ExtrudeGeometry(guardShape, {
      depth: 0.045, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.016, bevelSegments: 3
    });
    guardGeo.translate(0, 0.21, -0.022);
    g.add(new THREE.Mesh(guardGeo, goldMat));

    const guardGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.088, 1), gemMat);
    guardGem.scale.set(0.85, 1.25, 0.65);
    guardGem.position.y = 0.26;
    g.add(guardGem);

    // Sweeping Curved Beveled Stone-and-Gold Blade!
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.bezierCurveTo(0.12, 0.06, 0.11, 0.45, 0.095, 1.15);
    bladeShape.quadraticCurveTo(0.06, 1.36, 0, 1.54);
    bladeShape.quadraticCurveTo(-0.06, 1.36, -0.095, 1.15);
    bladeShape.bezierCurveTo(-0.11, 0.45, -0.12, 0.06, 0, 0);
    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.026, bevelEnabled: true, bevelThickness: 0.022, bevelSize: 0.018, bevelSegments: 4
    });
    bladeGeo.translate(0, 0.26, -0.013);
    const blade = new THREE.Mesh(bladeGeo, darkMetal);
    blade.castShadow = true;
    g.add(blade);

    // Glowing Golden Energy Fuller Core + Gilded Edge Trim
    const fuller = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.026, 1.18, 12), gemMat);
    fuller.scale.set(1.2, 1, 2.2);
    fuller.position.y = 0.96;
    g.add(fuller);

    for (let i = 0; i < 3; i++) {
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.042, 1), goldMat);
      shard.scale.set(0.7, 1.4, 0.7);
      shard.position.set(Math.cos(i * 2.2) * 0.17, 1.05 + i * 0.18, Math.sin(i * 2.2) * 0.06);
      g.add(shard);
    }
  } else if (element.weaponClass === 'staff') {
    // 2. THẾ GIỚI THỤ THÁNH TRƯỢNG — Double-Helix Intertwined Living Wood + Sculpted Leaf Crown!
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x7a5738, roughness: 0.62 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x15803d, emissiveIntensity: 0.55, roughness: 0.3 });

    for (let h = 0; h < 2; h++) {
      const pts = [];
      for (let s = 0; s <= 18; s++) {
        const u = s / 18;
        const a = u * Math.PI * 3.5 + h * Math.PI;
        const r = 0.024 * Math.sin(u * Math.PI);
        pts.push(new THREE.Vector3(Math.cos(a) * r, -0.28 + u * 1.98, Math.sin(a) * r));
      }
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.028, 10, false), h === 0 ? woodMat : goldMat));
    }

    // Sweeping Curved Golden-Branch Heart/Crown Cradle framing the Floating Emerald Stone!
    [-1, 1].forEach((side) => {
      const arcCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 1.65, 0),
        new THREE.Vector3(side * 0.24, 1.76, 0.04),
        new THREE.Vector3(side * 0.30, 2.02, -0.02),
        new THREE.Vector3(side * 0.12, 2.24, 0.02),
        new THREE.Vector3(0, 2.34, 0)
      ]);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(arcCurve, 28, 0.026, 10, false), goldMat));

      // Sculpted Curved Botanical Leaves along crown branches
      for (let l = 0; l < 3; l++) {
        const leafShape = new THREE.Shape();
        leafShape.moveTo(0, 0);
        leafShape.quadraticCurveTo(0.06, 0.07, 0, 0.16);
        leafShape.quadraticCurveTo(-0.06, 0.07, 0, 0);
        const leafGeo = new THREE.ExtrudeGeometry(leafShape, { depth: 0.01, bevelEnabled: true, bevelThickness: 0.005, bevelSize: 0.005 });
        const leaf = new THREE.Mesh(leafGeo, l % 2 === 0 ? leafMat : goldMat);
        leaf.position.set(side * (0.22 + l * 0.05), 1.82 + l * 0.16, 0);
        leaf.rotation.z = -side * (0.65 + l * 0.22);
        g.add(leaf);
      }
    });

    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.15, 1), gemMat);
    crystal.scale.set(0.75, 1.48, 0.75);
    crystal.position.y = 2.0;
    g.add(crystal);
  } else if (element.weaponClass === 'trident') {
    // 3. HẢI VƯƠNG LEVIATHAN THẦN ĐINH BA — Sweeping Curved Wave Prongs + Pearl Crest!
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 2.0, 16), goldMat);
    shaft.position.y = 0.70;
    const blueGroove = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.35, 12), gemMat);
    blueGroove.position.y = 0.65;
    const tailGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.072, 1), gemMat);
    tailGem.scale.set(0.7, 1.8, 0.7);
    tailGem.position.y = -0.36;
    g.add(shaft, blueGroove, tailGem);

    // Sculpted Central Diamond Crystal Spear
    const centerProngShape = new THREE.Shape();
    centerProngShape.moveTo(0, 0);
    centerProngShape.quadraticCurveTo(0.09, 0.22, 0.05, 0.56);
    centerProngShape.lineTo(0, 0.88);
    centerProngShape.lineTo(-0.05, 0.56);
    centerProngShape.quadraticCurveTo(-0.09, 0.22, 0, 0);
    const cpGeo = new THREE.ExtrudeGeometry(centerProngShape, { depth: 0.026, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.014, bevelSegments: 3 });
    cpGeo.translate(0, 1.72, -0.013);
    g.add(new THREE.Mesh(cpGeo, gemMat));

    // Twin Sweeping S-Curved Wave Outer Tines (Bezier ExtrudeGeometry!)
    [-1, 1].forEach((side) => {
      const waveTine = new THREE.Shape();
      waveTine.moveTo(0, 0);
      waveTine.bezierCurveTo(side * 0.26, 0.06, side * 0.36, 0.28, side * 0.26, 0.68);
      waveTine.bezierCurveTo(side * 0.20, 0.44, side * 0.14, 0.24, 0, 0.14);
      const wtGeo = new THREE.ExtrudeGeometry(waveTine, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.01, bevelSegments: 3 });
      wtGeo.translate(0, 1.66, -0.011);
      g.add(new THREE.Mesh(wtGeo, gemMat));

      // Pearl ornament on wave collar
      const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.048, 16, 14), new THREE.MeshPhysicalMaterial({ color: 0xf8fbff, roughness: 0.1, clearcoat: 1.0 }));
      pearl.position.set(side * 0.14, 1.72, 0.03);
      g.add(pearl);
    });

    const crestCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 1), gemMat);
    crestCore.scale.set(0.85, 1.32, 0.6);
    crestCore.position.y = 1.68;
    g.add(crestCore);
  } else if (element.weaponClass === 'bow') {
    // 4. NGŨ HỎA SƠN THÁI DƯƠNG THẦN CUNG — Sculpted Recurve Phoenix-Wing Limbs + Solar Arrow!
    const lavaGlow = new THREE.MeshStandardMaterial({ color: 0xff7b00, emissive: 0xff3b00, emissiveIntensity: 1.5, roughness: 0.2 });

    [-1, 1].forEach((dir) => {
      const limbCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.02, dir * 0.06, 0),
        new THREE.Vector3(0.28, dir * 0.38, 0),
        new THREE.Vector3(0.22, dir * 0.78, 0),
        new THREE.Vector3(-0.06, dir * 1.08, 0)
      ]);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(limbCurve, 28, 0.046, 12, false), darkMetal));
      g.add(new THREE.Mesh(new THREE.TubeGeometry(limbCurve, 28, 0.024, 10, false), goldMat));

      // Sweeping Sculpted Flame-Phoenix Feather Flanges curving along bow limbs!
      for (let f = 0; f < 3; f++) {
        const feather = new THREE.Shape();
        feather.moveTo(0, 0);
        feather.quadraticCurveTo(0.12, dir * 0.14, 0.04, dir * 0.34);
        feather.quadraticCurveTo(-0.04, dir * 0.16, 0, 0);
        const fGeo = new THREE.ExtrudeGeometry(feather, { depth: 0.015, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008 });
        const fm = new THREE.Mesh(fGeo, f === 2 ? lavaGlow : goldMat);
        fm.position.set(0.24 - f * 0.08, dir * (0.28 + f * 0.26), -0.008);
        fm.rotation.z = dir * (-0.35 + f * 0.18);
        g.add(fm);
      }
    });

    const coreRuby = new THREE.Mesh(new THREE.OctahedronGeometry(0.115, 1), gemMat);
    coreRuby.scale.set(0.9, 1.3, 0.7);
    coreRuby.position.set(0.08, 0, 0);

    const flameString = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 2.14, 8), lavaGlow);
    flameString.position.set(-0.06, 0, 0);

    const solarArrow = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.96, 10), lavaGlow);
    solarArrow.rotation.z = Math.PI / 2;
    solarArrow.position.set(0.36, 0, 0);
    const arrowTip = new THREE.Mesh(new THREE.OctahedronGeometry(0.068, 1), gemMat);
    arrowTip.scale.set(2.1, 0.85, 0.55);
    arrowTip.position.set(0.88, 0, 0);
    g.add(coreRuby, flameString, solarArrow, arrowTip);
    g.position.y = 0.55;
  } else if (element.weaponClass === 'hammer') {
    // 5. ĐẤT MẸ THÁI CỔ THẦN CHÙY — Chamfered Lathe Sandstone & Bronze Titan Hammer + Oasis Cloth Ribbons!
    const shaftPts = [
      new THREE.Vector2(0.01, -0.36),
      new THREE.Vector2(0.075, -0.28),
      new THREE.Vector2(0.044, -0.18),
      new THREE.Vector2(0.048, 0.55),
      new THREE.Vector2(0.044, 1.12),
      new THREE.Vector2(0.078, 1.24),
      new THREE.Vector2(0.055, 1.32)
    ];
    g.add(new THREE.Mesh(new THREE.LatheGeometry(shaftPts, 20), darkMetal));

    const pommelRing = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.022, 10, 20), goldMat);
    pommelRing.position.y = -0.36;
    g.add(pommelRing);

    // Smooth Chamfered Octagonal Carved Sandstone Hammerhead (LatheGeometry rotated horizontally!)
    const headPts = [
      new THREE.Vector2(0.01, -0.48),
      new THREE.Vector2(0.24, -0.48),
      new THREE.Vector2(0.31, -0.40),
      new THREE.Vector2(0.31, -0.20),
      new THREE.Vector2(0.33, -0.16),
      new THREE.Vector2(0.33, 0.16),
      new THREE.Vector2(0.31, 0.20),
      new THREE.Vector2(0.31, 0.40),
      new THREE.Vector2(0.24, 0.48),
      new THREE.Vector2(0.01, 0.48)
    ];
    const headMesh = new THREE.Mesh(
      new THREE.LatheGeometry(headPts, 8),
      new THREE.MeshStandardMaterial({ color: 0x996b40, roughness: 0.56, metalness: 0.24 })
    );
    headMesh.rotation.z = Math.PI / 2;
    headMesh.position.y = 1.48;
    headMesh.castShadow = true;
    g.add(headMesh);

    // Ornate Bronze Collar Bands & Faceted Dual Earth Elemental Core
    [-0.28, 0, 0.28].forEach((ox, idx) => {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(idx === 1 ? 0.345 : 0.325, idx === 1 ? 0.345 : 0.325, idx === 1 ? 0.26 : 0.10, 8), goldMat);
      band.rotation.z = Math.PI / 2;
      band.position.set(ox, 1.48, 0);
      g.add(band);
    });
    [-1, 1].forEach((side) => {
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.155, 1), gemMat);
      core.scale.set(1.0, 1.15, 0.46);
      core.position.set(0, 1.48, side * 0.335);
      g.add(core);
    });

    // Flowing Turquoise Oasis Cloth Ribbon tied gracefully around Hammer Neck!
    const ribbonMat = new THREE.MeshStandardMaterial({ color: 0x269b9c, roughness: 0.72 });
    const ribCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.04, 1.16, 0),
      new THREE.Vector3(0.16, 1.04, 0.08),
      new THREE.Vector3(0.22, 0.86, 0.02),
      new THREE.Vector3(0.18, 0.72, -0.05)
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(ribCurve, 16, 0.026, 8, false), ribbonMat));
  }

  return g;
}
