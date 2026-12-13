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
 * Builds an articulated, heroic anime-proportioned 3D character with painted anime eyes/face,
 * layered curved hair strands + ponytail, armored boots, waist coat-tails, sculpted shoulder
 * pauldrons, animated flowing cloth cape, and optional glowing elemental crest.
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

  const outfitMat = new THREE.MeshStandardMaterial({ color: primaryColor, roughness: 0.45, metalness: 0.18 });
  const darkFabricMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.72, metalness: 0.08 });
  const goldMat = new THREE.MeshStandardMaterial({ color: trimColor, roughness: 0.22, metalness: 0.9 });
  const hairMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(hairColor), roughness: 0.38, metalness: 0.06 });
  const skinMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(skinTone), roughness: 0.52 });
  const glowMat = new THREE.MeshStandardMaterial({
    color: primaryColor,
    emissive: primaryColor,
    emissiveIntensity: 0.85,
    roughness: 0.2
  });

  // --- LEGS & ARMORED KNEE-HIGH BOOTS ---
  const buildLeg = (side) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(side * 0.155, 0.98, 0);

    // Thigh
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.092, 0.48, 12), darkFabricMat);
    thigh.position.y = -0.24;
    thigh.castShadow = true;
    legPivot.add(thigh);

    // Sculpted Knee Guard
    const knee = new THREE.Mesh(new THREE.OctahedronGeometry(0.095, 1), goldMat);
    knee.scale.set(0.95, 1.15, 0.8);
    knee.position.set(0, -0.48, 0.05);
    legPivot.add(knee);

    // Armored Boot Calf
    const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.096, 0.072, 0.44, 12), darkFabricMat);
    boot.position.y = -0.71;
    boot.castShadow = true;
    legPivot.add(boot);

    // Gold Boot Cuff Trim
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.096, 0.018, 8, 16), goldMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.52;
    legPivot.add(cuff);

    // Tapered Foot with Armored Toe Cap
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.09, 0.26), darkFabricMat);
    foot.position.set(0, -0.92, 0.055);
    foot.castShadow = true;
    legPivot.add(foot);

    const toeCap = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 8), goldMat);
    toeCap.scale.set(0.9, 0.6, 1.1);
    toeCap.position.set(0, -0.92, 0.16);
    legPivot.add(toeCap);

    return legPivot;
  };

  const leftLeg = buildLeg(-1);
  const rightLeg = buildLeg(1);
  group.add(leftLeg, rightLeg);

  // --- WAIST, BELT & LAYERED COAT-TAILS / SKIRT ---
  const hip = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.24, 0.22, 14), darkFabricMat);
  hip.position.y = 1.02;
  hip.castShadow = true;
  group.add(hip);

  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.23, 0.09, 16), goldMat);
  belt.position.y = 1.11;
  group.add(belt);

  // Belt Elemental Crest Buckle
  const buckle = new THREE.Mesh(new THREE.OctahedronGeometry(0.068, 0), glowMat);
  buckle.scale.set(0.85, 1.2, 0.5);
  buckle.position.set(0, 1.11, 0.23);
  group.add(buckle);

  // Layered Flowing Coat-Tails / Split Tunic Skirt (5 curved panels around waist)
  const skirtPanels = isFemale ? 6 : 4;
  for (let i = 0; i < skirtPanels; i++) {
    const ang = (i / skirtPanels) * Math.PI * 2 + (isFemale ? 0 : Math.PI / 4);
    // Keep front-center slightly open on male tunic
    if (!isFemale && Math.abs(Math.sin(ang)) < 0.2 && Math.cos(ang) > 0) continue;
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(isFemale ? 0.26 : 0.28, 0.56, 0.03),
      i % 2 === 0 ? outfitMat : darkFabricMat
    );
    panel.position.set(Math.sin(ang) * 0.25, 0.82, Math.cos(ang) * 0.22);
    panel.rotation.y = ang;
    panel.rotation.x = -0.18;
    panel.castShadow = true;
    group.add(panel);

    const hem = new THREE.Mesh(new THREE.BoxGeometry(isFemale ? 0.27 : 0.29, 0.045, 0.038), goldMat);
    hem.position.set(Math.sin(ang) * 0.29, 0.56, Math.cos(ang) * 0.26);
    hem.rotation.y = ang;
    hem.rotation.x = -0.18;
    group.add(hem);
  }

  // --- SCULPTED TORSO, CHESTPLATE & HIGH COLLAR ---
  const chestTop = isFemale ? 0.22 : 0.26;
  const chestBot = isFemale ? 0.16 : 0.19;
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(chestTop, chestBot, 0.56, 14), outfitMat);
  torso.position.y = 1.42;
  torso.scale.set(1.12, 1, 0.82);
  torso.castShadow = true;
  group.add(torso);

  // Sculpted Front Breastplate / Corset V-Trim
  const breastplate = new THREE.Mesh(new THREE.CylinderGeometry(chestTop * 1.04, chestBot * 0.98, 0.34, 8), darkFabricMat);
  breastplate.position.set(0, 1.49, 0.02);
  breastplate.scale.set(1.06, 1, 0.82);
  group.add(breastplate);

  // Glowing Elemental Chest Gem
  const chestGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), glowMat);
  chestGem.scale.set(0.9, 1.3, 0.55);
  chestGem.position.set(0, 1.56, 0.22);
  group.add(chestGem);

  // Ornate High Royal Collar
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.165, 0.14, 0.14, 14, 1, true, Math.PI * 0.25, Math.PI * 1.5),
    goldMat
  );
  collar.material = goldMat.clone();
  collar.material.side = THREE.DoubleSide;
  collar.position.set(0, 1.74, -0.01);
  group.add(collar);

  // Layered Lamellar Shoulder Pauldrons
  [-1, 1].forEach((side) => {
    const pGroup = new THREE.Group();
    pGroup.position.set(side * (isFemale ? 0.29 : 0.34), 1.66, 0);
    for (let layer = 0; layer < 2; layer++) {
      const plate = new THREE.Mesh(new THREE.SphereGeometry(0.145 - layer * 0.015, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), layer === 0 ? goldMat : darkFabricMat);
      plate.scale.set(1.15, 0.8, 1.05);
      plate.position.set(side * layer * 0.03, -layer * 0.055, 0);
      plate.rotation.z = -side * (0.32 + layer * 0.14);
      plate.castShadow = true;
      pGroup.add(plate);
    }
    group.add(pGroup);
  });

  // --- VERTEX-ANIMATED FLOWING CLOTH CAPE ---
  const capeGeo = new THREE.PlaneGeometry(0.76, 1.32, 6, 12);
  // Shift geometry so top edge is at pivot y=0
  capeGeo.translate(0, -0.66, 0);
  const capeMat = new THREE.MeshStandardMaterial({
    color: capeColor,
    roughness: 0.52,
    metalness: 0.15,
    side: THREE.DoubleSide
  });
  const cape = new THREE.Mesh(capeGeo, capeMat);
  cape.position.set(0, 1.68, -0.19);
  cape.castShadow = true;
  cape.userData.basePos = capeGeo.attributes.position.array.slice();
  group.add(cape);

  // --- ARMS & GAUNTLETS ---
  const buildArm = (side) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(side * (isFemale ? 0.30 : 0.35), 1.64, 0);

    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.062, 0.32, 10), outfitMat);
    upper.position.y = -0.16;
    upper.castShadow = true;
    armPivot.add(upper);

    const gauntlet = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.056, 0.30, 10), darkFabricMat);
    gauntlet.position.y = -0.45;
    gauntlet.castShadow = true;
    armPivot.add(gauntlet);

    const bracerRing = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.015, 6, 14), goldMat);
    bracerRing.rotation.x = Math.PI / 2;
    bracerRing.position.y = -0.34;
    armPivot.add(bracerRing);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 10), skinMat);
    hand.position.y = -0.63;
    armPivot.add(hand);

    return armPivot;
  };
  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);
  group.add(leftArm, rightArm);

  // --- NECK, SCULPTED ANIME HEAD WITH PAINTED EYES & MULTI-STRAND HAIR ---
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.082, 0.14, 10), skinMat);
  neck.position.y = 1.75;
  group.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.98, 0);

  const faceTex = createAnimeFaceTexture({ skinTone, eyeColor, hairColor });
  const headMat = new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.45 });
  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.215, 24, 24), headMat);
  // Rotate sphere so equirectangular u=0.5 faces +Z (front of character)
  headMesh.rotation.y = -Math.PI / 2;
  headMesh.scale.set(0.95, 1.04, 0.96);
  headMesh.castShadow = true;
  headGroup.add(headMesh);

  // Volumetric Hair Crown Base (pulled cleanly back so sculpted anime eyes & brows shine clearly!)
  const hairCrown = new THREE.Mesh(
    new THREE.SphereGeometry(0.23, 18, 16, 0, Math.PI * 2, 0, Math.PI * 0.46),
    hairMat
  );
  hairCrown.position.set(0, 0.055, -0.025);
  hairCrown.rotation.x = -0.34;
  hairCrown.castShadow = true;
  headGroup.add(hairCrown);

  // Sculpted Anime Front Bangs framing forehead above the eyes
  const bangAngles = [-0.58, -0.3, 0, 0.3, 0.58];
  bangAngles.forEach((a, i) => {
    const lock = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.145 + (i % 2) * 0.025, 6), hairMat);
    lock.position.set(Math.sin(a) * 0.165, 0.135, Math.cos(a) * 0.175);
    lock.rotation.x = Math.PI + 0.18;
    lock.rotation.z = -a * 0.42;
    headGroup.add(lock);
  });

  // Side Framing Hair Locks
  [-1, 1].forEach((side) => {
    const sideLock = new THREE.Mesh(new THREE.ConeGeometry(0.062, isFemale ? 0.44 : 0.30, 7), hairMat);
    sideLock.position.set(side * 0.19, isFemale ? -0.10 : -0.04, 0.05);
    sideLock.rotation.x = Math.PI;
    sideLock.rotation.z = side * 0.12;
    headGroup.add(sideLock);
  });

  // Flowing Back Hair / Ponytail (animated while running!)
  const ponytailPivot = new THREE.Group();
  ponytailPivot.position.set(0, 0.02, -0.21);
  const hairRibbon = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.016, 8, 14), goldMat);
  ponytailPivot.add(hairRibbon);

  const tailCount = isFemale ? 4 : 2;
  for (let t = 0; t < tailCount; t++) {
    const spread = (t - (tailCount - 1) / 2) * 0.085;
    const tail = new THREE.Mesh(
      new THREE.ConeGeometry(isFemale ? 0.09 : 0.075, isFemale ? 0.72 : 0.48, 7),
      hairMat
    );
    tail.position.set(spread, isFemale ? -0.34 : -0.22, -0.05);
    tail.rotation.x = Math.PI - 0.18;
    tail.rotation.z = spread * 0.8;
    tail.castShadow = true;
    ponytailPivot.add(tail);
  }
  headGroup.add(ponytailPivot);

  // Decorative Golden Hairpin / Circlet
  const hairpin = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.014, 6, 24, Math.PI * 0.85), goldMat);
  hairpin.rotation.x = Math.PI / 2 - 0.25;
  hairpin.rotation.z = Math.PI * 0.08;
  hairpin.position.set(0, 0.12, 0.01);
  headGroup.add(hairpin);

  group.add(headGroup);

  // Light Tribe Radiant Floating Halo (for Seraphiel / Light Sovereign NPC)
  if (isLightTribe) {
    const haloGroup = new THREE.Group();
    haloGroup.position.set(0, 2.02, -0.36);
    const outerH = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.028, 10, 40),
      new THREE.MeshStandardMaterial({ color: 0xfff0b3, emissive: 0xf5c542, emissiveIntensity: 2.2, metalness: 0.8 })
    );
    const innerH = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.018, 8, 32),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffe485, emissiveIntensity: 2.4 })
    );
    haloGroup.add(outerH, innerH);
    group.add(haloGroup);
    group.userData.halo = haloGroup;
  }

  // Orbiting REAL Elemental Stone Sprite + Crystal Core beside Hero's Left Shoulder!
  let stoneOrb = null;
  if (elementStoneTex) {
    stoneOrb = new THREE.Group();
    stoneOrb.position.set(-0.78, 1.95, -0.05);

    const spriteMat = new THREE.SpriteMaterial({
      map: elementStoneTex,
      transparent: true,
      depthWrite: false
    });
    const stoneSprite = new THREE.Sprite(spriteMat);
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
    glowSprite.scale.set(0.82, 0.82, 1);
    stoneOrb.add(glowSprite);

    group.add(stoneOrb);
  }

  return { group, leftLeg, rightLeg, leftArm, rightArm, cape, ponytailPivot, stoneOrb };
}

/**
 * Builds ultra-detailed sculpted 3D PBR elemental weapons matching our 5 mythic weapon sheets!
 */
export function buildDetailedWeapon3D(element) {
  const g = new THREE.Group();
  const glowMat = new THREE.MeshStandardMaterial({
    color: element.colorHex,
    emissive: element.colorHex,
    emissiveIntensity: 0.95,
    roughness: 0.18,
    metalness: 0.3
  });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xebc052, roughness: 0.2, metalness: 0.92 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x262422, roughness: 0.42, metalness: 0.65 });

  if (element.weaponClass === 'sword') {
    // Sovereign Stone-King Godblade (Hệ Kim)
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.38, 10), darkMetal);
    const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), goldMat);
    pommel.position.y = -0.22;

    // Winged crossguard
    const guardCenter = new THREE.Mesh(new THREE.OctahedronGeometry(0.095, 0), glowMat);
    guardCenter.scale.set(0.9, 1.2, 0.6);
    guardCenter.position.y = 0.22;

    [-1, 1].forEach((side) => {
      const wing = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.36, 4), goldMat);
      wing.position.set(side * 0.18, 0.26, 0);
      wing.rotation.z = -side * 1.15;
      g.add(wing);
    });

    // Beveled Double-Edged Stone & Gold Blade
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.lineTo(0.11, 0.08);
    bladeShape.lineTo(0.085, 1.18);
    bladeShape.lineTo(0, 1.48);
    bladeShape.lineTo(-0.085, 1.18);
    bladeShape.lineTo(-0.11, 0.08);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.015,
      bevelSegments: 2
    });
    bladeGeo.translate(0, 0.24, -0.015);
    const blade = new THREE.Mesh(bladeGeo, darkMetal);
    blade.castShadow = true;

    const runeCore = new THREE.Mesh(new THREE.BoxGeometry(0.038, 1.12, 0.072), glowMat);
    runeCore.position.y = 0.92;

    // Floating golden stone shards orbiting blade tip
    for (let i = 0; i < 3; i++) {
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.04, 0), goldMat);
      shard.position.set(Math.cos(i * 2.1) * 0.16, 1.1 + i * 0.16, Math.sin(i * 2.1) * 0.08);
      g.add(shard);
    }

    g.add(grip, pommel, guardCenter, blade, runeCore);
  } else if (element.weaponClass === 'staff') {
    // World-Tree Sovereign Archstaff (Hệ Mộc)
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.25, 0),
      new THREE.Vector3(0.03, 0.45, 0.02),
      new THREE.Vector3(-0.025, 1.1, -0.02),
      new THREE.Vector3(0, 1.68, 0)
    ]);
    const shaft = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 24, 0.038, 10, false),
      new THREE.MeshStandardMaterial({ color: 0x705136, roughness: 0.72 })
    );
    shaft.castShadow = true;

    // Ornate golden branch crown cradling suspended emerald stone
    const haloRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.032, 10, 32), goldMat);
    haloRing.position.y = 1.94;
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.018, 8, 24), goldMat);
    innerRing.position.y = 1.94;
    innerRing.rotation.y = Math.PI / 3;

    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.15, 0), glowMat);
    crystal.scale.set(0.75, 1.45, 0.75);
    crystal.position.y = 1.94;

    // Botanical gold leaf flourishes
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.16, 4), goldMat);
      leaf.position.set(Math.cos(a) * 0.30, 1.94 + Math.sin(a) * 0.30, 0);
      leaf.rotation.z = a - Math.PI / 2;
      g.add(leaf);
    }
    g.add(shaft, haloRing, innerRing, crystal);
  } else if (element.weaponClass === 'trident') {
    // Ocean-Sovereign Leviathan Trident (Hệ Thủy)
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 2.05, 12), goldMat);
    shaft.position.y = 0.72;
    shaft.castShadow = true;

    const tailGem = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.24, 4), glowMat);
    tailGem.rotation.x = Math.PI;
    tailGem.position.y = -0.4;

    const crestCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), glowMat);
    crestCore.scale.set(0.8, 1.35, 0.65);
    crestCore.position.y = 1.72;

    const crossArc = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.035, 8, 20, Math.PI), goldMat);
    crossArc.rotation.z = Math.PI;
    crossArc.position.y = 1.92;

    // 3 razor-sharp crystal hydro prongs
    const midProng = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.72, 4), glowMat);
    midProng.position.y = 2.18;
    [-1, 1].forEach((side) => {
      const prong = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.52, 4), glowMat);
      prong.position.set(side * 0.26, 2.08, 0);
      prong.rotation.z = -side * 0.14;
      g.add(prong);
    });

    g.add(shaft, tailGem, crestCore, crossArc, midProng);
  } else if (element.weaponClass === 'bow') {
    // Five-Volcanoes Solar Godbow (Hệ Hỏa)
    const upperCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.05, 0),
      new THREE.Vector3(0.24, 0.38, 0),
      new THREE.Vector3(0.18, 0.76, 0),
      new THREE.Vector3(-0.08, 1.02, 0)
    ]);
    const lowerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.05, 0),
      new THREE.Vector3(0.24, -0.38, 0),
      new THREE.Vector3(0.18, -0.76, 0),
      new THREE.Vector3(-0.08, -1.02, 0)
    ]);
    const upperLimb = new THREE.Mesh(new THREE.TubeGeometry(upperCurve, 20, 0.044, 8, false), darkMetal);
    const lowerLimb = new THREE.Mesh(new THREE.TubeGeometry(lowerCurve, 20, 0.044, 8, false), darkMetal);
    const goldSpineU = new THREE.Mesh(new THREE.TubeGeometry(upperCurve, 20, 0.022, 6, false), goldMat);
    goldSpineU.position.x = 0.03;
    const goldSpineL = new THREE.Mesh(new THREE.TubeGeometry(lowerCurve, 20, 0.022, 6, false), goldMat);
    goldSpineL.position.x = 0.03;

    const coreRuby = new THREE.Mesh(new THREE.OctahedronGeometry(0.1, 0), glowMat);
    coreRuby.position.set(0.06, 0, 0);

    const flameString = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 2.02, 6), glowMat);
    flameString.position.set(-0.08, 0, 0);

    const solarArrow = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.92, 6), glowMat);
    solarArrow.rotation.z = Math.PI / 2;
    solarArrow.position.set(0.32, 0, 0);
    const arrowTip = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.22, 4), glowMat);
    arrowTip.rotation.z = -Math.PI / 2;
    arrowTip.position.set(0.84, 0, 0);

    g.add(upperLimb, lowerLimb, goldSpineU, goldSpineL, coreRuby, flameString, solarArrow, arrowTip);
    g.position.y = 0.55;
  } else if (element.weaponClass === 'hammer') {
    // Mother-Earth Sovereign Titanhammer (Hệ Thổ)
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.052, 1.78, 10), darkMetal);
    shaft.position.y = 0.56;
    shaft.castShadow = true;

    const pommelRing = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.022, 8, 16), goldMat);
    pommelRing.position.y = -0.36;

    // Octagonal Monolithic Sandstone-Bronze Hammerhead
    const head = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.88, 8),
      new THREE.MeshStandardMaterial({ color: 0x8c6239, roughness: 0.62, metalness: 0.25 })
    );
    head.rotation.z = Math.PI / 2;
    head.position.y = 1.48;
    head.castShadow = true;

    const centerBand = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.34, 8), goldMat);
    centerBand.rotation.z = Math.PI / 2;
    centerBand.position.y = 1.48;

    [-1, 1].forEach((side) => {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.31, 0.09, 8), goldMat);
      cap.rotation.z = Math.PI / 2;
      cap.position.set(side * 0.44, 1.48, 0);
      g.add(cap);
    });

    // Dual-sided glowing Earth Elemental Core
    [-1, 1].forEach((side) => {
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), glowMat);
      core.scale.set(1, 1, 0.45);
      core.position.set(0, 1.48, side * 0.30);
      g.add(core);
    });

    g.add(shaft, pommelRing, head, centerBand);
  }

  return g;
}
