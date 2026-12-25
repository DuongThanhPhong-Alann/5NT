import { ornamentWeapon } from './weaponOrnaments.js';
import { batchRigid, compactDevice } from '../graphics/sceneTools.js';
import { buildCitizen, makeJewel, mantleTexture } from './characterDetails.js';
import * as THREE from 'three';
import { createAnimeFaceTexture } from '../graphics/textures.js';
import {
  createAnimeMaterial,
  addAnimeOutline,
  createAnimeHairTexture,
  createElementalGarmentTexture,
  createWeaponDamascusTexture
} from '../graphics/animeShaders.js';

/**
 * Helper: Creates a silky flattened ribbon hair lock along a CatmullRomCurve3 with organic taper.
 */
function createTaperedCurvedStrand(points, rStart, rMid, rEnd, tubularSegs = 18, radialSegs = 8, flatness = 0.56) {
  if (compactDevice) {
    tubularSegs = Math.min(tubularSegs, 9);
    radialSegs = Math.min(radialSegs, 5);
  }
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, tubularSegs, 1.0, radialSegs, false);
  const pos = geo.attributes.position;
  const frames = curve.computeFrenetFrames(tubularSegs, false);
  const center = new THREE.Vector3();
  const v = new THREE.Vector3();

  for (let i = 0; i <= tubularSegs; i++) {
    const u = i / tubularSegs;
    curve.getPointAt(u, center);
    const rad = u < 0.32
      ? rStart + (rMid - rStart) * (u / 0.32)
      : rMid * Math.pow(1 - (u - 0.32) / 0.68, 0.85) + rEnd * ((u - 0.32) / 0.68);
    const n = frames.normals[i];
    const b = frames.binormals[i];
    for (let j = 0; j <= radialSegs; j++) {
      const idx = i * (radialSegs + 1) + j;
      const ang = (j / radialSegs) * Math.PI * 2;
      // TubeGeometry winds its indices from the negative normal toward the binormal.
      // Keeping that winding makes the painted side face outwards under the ink hull.
      const nx = -Math.cos(ang) * rad * 1.24;
      const ny = Math.sin(ang) * rad * flatness;
      v.copy(center).addScaledVector(n, nx).addScaledVector(b, ny);
      pos.setXYZ(idx, v.x, v.y, v.z);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds an anatomically sculpted anime head mesh with gentle cheek curves,
 * tapered pointed anime jawline, subtle 3D nose bridge contour, and smooth skull profile.
 */
function createSculptedAnimeHeadGeo() {
  const geo = new THREE.SphereGeometry(0.208, 36, 32);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Note: headMesh will be rotated -PI/2 around Y so +X becomes local +Z (front of face!)
    // Slightly narrow temple & elongate cranium for graceful 7.2-head anime ratio
    z *= 0.94;
    y *= 1.04;

    // Sculpt tapered anime chin & soft jawline below eye level
    if (y < -0.015) {
      const chinF = Math.min(1, (-y - 0.015) / 0.195);
      const jawTaper = Math.pow(chinF, 1.35);
      z *= 1 - jawTaper * 0.34;
      x *= 1 - jawTaper * 0.16;
      // Subtle forward anime chin point along front (+X before rotation)
      if (x > 0) {
        x += Math.sin(chinF * Math.PI) * 0.012;
      }
      y -= jawTaper * 0.018;
    }

    // Subtle sculpted cheek softness on front lower sides
    if (x > 0.06 && y < 0.01 && y > -0.11) {
      const cheekDist = Math.abs(Math.abs(z) - 0.095);
      if (cheekDist < 0.06) {
        const puff = Math.cos((cheekDist / 0.06) * Math.PI * 0.5) * 0.008;
        x += puff;
        z += Math.sign(z) * puff * 0.6;
      }
    }

    // Delicate 3D sculpted anime nose bridge along front centerline (x > 0, z ~ 0)
    if (x > 0.14 && Math.abs(z) < 0.026 && y < 0.015 && y > -0.068) {
      const nz = 1 - Math.abs(z) / 0.026;
      const ny = Math.sin(((y + 0.068) / 0.083) * Math.PI);
      x += nz * ny * 0.019;
    }

    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a sleek sculpted anime hand with palm, articulated thumb, and gracefully curved fingers
 * (eliminates sphere/box hands completely!).
 */
function createSculptedAnimeHand(skinMat, gloveMat, withOutline = false) {
  const hand = new THREE.Group();
  const palmShape = new THREE.Shape();
  palmShape.moveTo(-0.026, 0);
  palmShape.quadraticCurveTo(-0.036, -0.03, -0.032, -0.065);
  palmShape.quadraticCurveTo(0, -0.078, 0.032, -0.065);
  palmShape.quadraticCurveTo(0.036, -0.03, 0.026, 0);
  palmShape.closePath();
  const palmGeo = new THREE.ExtrudeGeometry(palmShape, {
    depth: 0.024, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.007, bevelSegments: 2
  });
  palmGeo.translate(0, 0, -0.012);
  const palm = new THREE.Mesh(palmGeo, gloveMat);
  if (withOutline) addAnimeOutline(palm, 0.004);
  hand.add(palm);

  // Curved delicate anime fingers (4 tapered curved digits + opposable thumb!)
  [-0.022, -0.007, 0.008, 0.022].forEach((fx, idx) => {
    const len = idx === 1 || idx === 2 ? 0.056 : 0.048;
    const fGeo = createTaperedCurvedStrand(
      [
        new THREE.Vector3(fx, -0.064, 0),
        new THREE.Vector3(fx, -0.064 - len * 0.55, 0.012),
        new THREE.Vector3(fx * 0.9, -0.064 - len, 0.026)
      ],
      0.0078, 0.0068, 0.0042, 6, 5, 0.9
    );
    hand.add(new THREE.Mesh(fGeo, skinMat));
  });
  const thumbGeo = createTaperedCurvedStrand(
    [
      new THREE.Vector3(0.028, -0.024, 0.01),
      new THREE.Vector3(0.045, -0.045, 0.024),
      new THREE.Vector3(0.038, -0.068, 0.034)
    ],
    0.0085, 0.0072, 0.0045, 6, 5, 0.9
  );
  hand.add(new THREE.Mesh(thumbGeo, skinMat));
  return hand;
}

/**
 * Builds a TRUE GENSHIN-INSPIRED ANIME CEL-SHADED 3D HERO / NPC CHARACTER:
 * - Custom Anime Toon-Ramp + Fresnel Edge Rim Light + Hair Angel-Ring Specular + Dark-Ink Outlines
 * - Sculpted Anatomical Anime Head (pointed chin, cheeks, nose bridge, ears) + 1024px Luminous Anime Eyes
 * - 22+ Layered Silky Flowing Anime Hair Ribbons (asymmetrical bangs, cheek locks, lush animated back cascade)
 * - Painted Elemental Brocade Garments, Layered Pleated Coat-Tails/Skirt, Draped Collar Mantle, Sculpted Hands & Boots
 */
export function buildStoryCharacter(options) {
  const group = new THREE.LOD();
  const distant = buildDetailedAnimeCharacter({ ...options, isHero: false });
  const close = buildDetailedAnimeCharacter({ ...options, isHero: true });
  group.addLevel(close.group, 0);
  group.addLevel(distant.group, compactDevice ? 14 : 25, 0.12);
  group.userData.halo = close.group.userData.halo;
  return { group };
}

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
  isHero = true,
  motif = 'geometric',
  silhouette = 'coat',
  shoulder = 'pauldron',
  headgear = 'circlet',
  elementStoneTex = null,
  showStone = false,
  separateClothes = false,
  merfolk = false,
  elementHexStr = '#f5c542'
}) {
  const group = new THREE.Group();
  if (!isHero) {
    return buildCitizen({ primaryColor, accentColor, trimColor, hairColor, skinTone, isFemale, headgear, silhouette, merfolk });
  }
  const useOutline = isHero;

  const brocadeTex = createElementalGarmentTexture(primaryColor, trimColor, accentColor, motif);
  const darkBrocadeTex = createElementalGarmentTexture(accentColor, trimColor, 0x12101a, motif);
  const hairTex = createAnimeHairTexture(hairColor);

  const outfitMat = createAnimeMaterial({
    color: 0xffffff,
    map: brocadeTex,
    rimColor: primaryColor,
    rimStrength: 0.45
  });
  const darkFabricMat = createAnimeMaterial({
    color: 0xffffff,
    map: darkBrocadeTex,
    rimColor: trimColor,
    rimStrength: 0.34
  });
  const goldMat = createAnimeMaterial({
    color: trimColor,
    isMetal: true
  });
  const hairMat = createAnimeMaterial({
    color: 0xffffff,
    map: hairTex,
    isHair: true,
    rimColor: 0xfff8e6,
    rimStrength: 0.52
  });
  const skinMat = createAnimeMaterial({
    color: new THREE.Color(skinTone),
    isSkin: true,
    rimColor: 0xffe4d6,
    rimStrength: 0.32
  });
  const glowMat = new THREE.MeshPhysicalMaterial({
    color: primaryColor,
    emissive: primaryColor,
    emissiveIntensity: 1.05,
    roughness: 0.08,
    metalness: 0.12,
    clearcoat: 1.0
  });

  const maybeOutline = (mesh, thick = 0.0072, ink = 0x221a24) => {
    if (useOutline && (!compactDevice || thick >= 0.006)) addAnimeOutline(mesh, thick, ink);
    return mesh;
  };

  // --- 1. ANATOMICAL ANIME LEGS, THIGH-HIGH BOOTS & SLEEK HEELED FOOTWEAR ---
  const thighProfile = isFemale
    ? [
        new THREE.Vector2(0.056, -0.50),
        new THREE.Vector2(0.072, -0.34),
        new THREE.Vector2(0.094, -0.14),
        new THREE.Vector2(0.092, 0.0)
      ]
    : [
        new THREE.Vector2(0.066, -0.50),
        new THREE.Vector2(0.086, -0.34),
        new THREE.Vector2(0.104, -0.14),
        new THREE.Vector2(0.102, 0.0)
      ];
  const thighGeo = new THREE.LatheGeometry(thighProfile, 22);

  const bootProfile = [
    new THREE.Vector2(0.048, -0.92),
    new THREE.Vector2(0.054, -0.82),
    new THREE.Vector2(0.080, -0.66),
    new THREE.Vector2(0.084, -0.54),
    new THREE.Vector2(0.092, -0.47),
    new THREE.Vector2(0.076, -0.45)
  ];
  const bootGeo = new THREE.LatheGeometry(bootProfile, 22);

  // Sleek sculpted curved riding boot shoe via ExtrudeGeometry (ZERO blocky/ball shoes!)
  const shoeShape = new THREE.Shape();
  shoeShape.moveTo(-0.048, -0.05);
  shoeShape.quadraticCurveTo(-0.056, 0.04, -0.042, 0.14);
  shoeShape.quadraticCurveTo(0, 0.21, 0.042, 0.14);
  shoeShape.quadraticCurveTo(0.056, 0.04, 0.048, -0.05);
  shoeShape.quadraticCurveTo(0, -0.08, -0.048, -0.05);
  const shoeGeo = new THREE.ExtrudeGeometry(shoeShape, {
    depth: 0.058, bevelEnabled: true, bevelThickness: 0.016, bevelSize: 0.012, bevelSegments: 2, curveSegments: 5
  });
  shoeGeo.rotateX(Math.PI / 2);

  const buildLeg = (side) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(side * (isFemale ? 0.118 : 0.142), 1.0, 0);

    const thigh = maybeOutline(new THREE.Mesh(thighGeo, isFemale ? skinMat : darkFabricMat), 0.006);
    thigh.castShadow = true;
    legPivot.add(thigh);

    // Ornate Gold Thigh Strap / Armor Band
    const garter = new THREE.Mesh(new THREE.TorusGeometry(isFemale ? 0.086 : 0.096, 0.011, 8, 22), goldMat);
    garter.rotation.x = Math.PI / 2 + side * 0.12;
    garter.position.y = -0.22;
    legPivot.add(garter);

    // Sculpted V-shaped Kneecap Guard
    const knee = new THREE.Mesh(new THREE.OctahedronGeometry(0.062, 1), goldMat);
    knee.scale.set(0.85, 1.35, 0.52);
    knee.position.set(0, -0.49, 0.048);
    legPivot.add(knee);

    const boot = maybeOutline(new THREE.Mesh(bootGeo, darkFabricMat), 0.0065);
    boot.castShadow = true;
    const shin = new THREE.Group();
    shin.position.y = -0.48;
    legPivot.userData.shin = shin;
    legPivot.add(shin);
    boot.position.y = 0.48;
    shin.add(boot);

    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.015, 10, 24), goldMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.49;
    legPivot.add(cuff);

    const shoe = maybeOutline(new THREE.Mesh(shoeGeo, darkFabricMat), 0.005);
    shoe.position.set(0, -0.445, 0.01);
    shoe.castShadow = true;
    shin.add(shoe);

    // Subtle sculpted heel
    const heel = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.028, 0.05, 10), goldMat);
    heel.position.set(0, -0.495, -0.025);
    shin.add(heel);

    return legPivot;
  };
  const leftLeg = buildLeg(-1);
  const rightLeg = buildLeg(1);
  group.add(leftLeg, rightLeg);

  // --- 2. ANATOMICAL ANIME TORSO, TAILORED JACKET LAPELS, DRAPED MANTLE & TASSEL SASH ---
  const landOutfit = separateClothes ? new THREE.Group() : null;
  const torsoPts = isFemale
    ? [
        new THREE.Vector2(0.165, 0.98),
        new THREE.Vector2(0.195, 1.07),
        new THREE.Vector2(0.128, 1.26),
        new THREE.Vector2(0.188, 1.48),
        new THREE.Vector2(0.196, 1.59),
        new THREE.Vector2(0.128, 1.71)
      ]
    : [
        new THREE.Vector2(0.175, 0.98),
        new THREE.Vector2(0.205, 1.09),
        new THREE.Vector2(0.164, 1.27),
        new THREE.Vector2(0.228, 1.50),
        new THREE.Vector2(0.246, 1.63),
        new THREE.Vector2(0.145, 1.72)
      ];
  const torso = maybeOutline(new THREE.Mesh(new THREE.LatheGeometry(torsoPts, 30), outfitMat), 0.0075);
  torso.scale.set(1.06, 1, 0.78);
  torso.castShadow = true;
  group.add(torso);

  // Sculpted Crossover Anime Jacket Lapels & Gold Trim Piping!
  [-1, 1].forEach((side) => {
    const lapelCurve = [
      new THREE.Vector3(side * 0.11, 1.70, 0.07),
      new THREE.Vector3(side * (isFemale ? 0.13 : 0.16), 1.54, 0.16),
      new THREE.Vector3(side * 0.04, 1.32, 0.17),
      new THREE.Vector3(side * 0.09, 1.12, 0.17)
    ];
    const lapel = new THREE.Mesh(createTaperedCurvedStrand(lapelCurve, 0.032, 0.036, 0.024, 16, 8, 0.45), darkFabricMat);
    const piping = new THREE.Mesh(createTaperedCurvedStrand(lapelCurve, 0.011, 0.012, 0.009, 14, 6, 0.7), goldMat);
    piping.position.z = 0.012;
    group.add(lapel, piping);
  });

  // Sculpted Draped Royal Shoulder Mantle / Scarf framing neckline!
  const mantle = maybeOutline(
    new THREE.Mesh(
      new THREE.TorusGeometry(isFemale ? 0.185 : 0.215, 0.048, 12, 28),
      darkFabricMat
    ),
    0.006
  );
  mantle.rotation.x = Math.PI / 2 + 0.18;
  mantle.scale.set(1.12, 0.88, 0.85);
  mantle.position.set(0, 1.68, -0.01);
  group.add(mantle);

  // Glowing Elemental Chest Vision Brooch
  const broochFrame = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.012, 8, 22), goldMat);
  broochFrame.position.set(0, 1.55, isFemale ? 0.175 : 0.205);
  const chestGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.048, 1), glowMat);
  chestGem.scale.set(0.88, 1.25, 0.5);
  chestGem.position.set(0, 1.55, isFemale ? 0.18 : 0.21);
  group.add(broochFrame, chestGem);

  // Tailored Corset Belt + Hanging Ornamental Silk Sash & Gold Tassels
  const belt = new THREE.Mesh(new THREE.TorusGeometry(isFemale ? 0.155 : 0.182, 0.034, 12, 28), goldMat);
  belt.rotation.x = Math.PI / 2;
  belt.scale.set(1.06, 0.80, 1);
  belt.position.y = 1.15;
  group.add(belt);

  const buckle = new THREE.Mesh(new THREE.OctahedronGeometry(0.058, 1), glowMat);
  buckle.scale.set(0.85, 1.22, 0.45);
  buckle.position.set(0, 1.15, isFemale ? 0.165 : 0.195);
  group.add(buckle);

  // Twin flowing asymmetric hip ribbons/tassels (classic Genshin RPG elegance!)
  [-1, 1].forEach((side) => {
    const sashPts = [
      new THREE.Vector3(side * 0.16, 1.13, 0.06),
      new THREE.Vector3(side * 0.24, 0.86, 0.10),
      new THREE.Vector3(side * 0.26, 0.54, 0.04)
    ];
    const sash = new THREE.Mesh(createTaperedCurvedStrand(sashPts, 0.034, 0.044, 0.012, 14, 6, 0.25), outfitMat);
    const tasselBead = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), goldMat);
    tasselBead.position.set(side * 0.26, 0.53, 0.04);
    group.add(sash, tasselBead);
  });

  // --- 3. ELEMENT-SPECIFIC GARMENT SILHOUETTE (Petal Dress / Flowing Robe / Nomad Poncho / Haori / Armor / Royal!) ---
  const skirtMat = outfitMat.clone();
  skirtMat.side = THREE.DoubleSide;
  const fullWrap = isFemale || silhouette === 'petal_dress' || silhouette === 'flowing_robe' || silhouette === 'royal_regalia';
  const panelAngles = fullWrap
    ? [0, 1.05, 2.1, 3.14, 4.19, 5.24]
    : [0.85, 1.65, 3.14, 4.63, 5.43];

  const pLenBase = silhouette === 'flowing_robe' || silhouette === 'royal_regalia'
    ? 0.86
    : silhouette === 'petal_dress'
      ? 0.56
      : silhouette === 'haori'
        ? 0.62
        : 0.66;

  panelAngles.forEach((ang, pi) => {
    const pW = silhouette === 'petal_dress' ? 0.27 : fullWrap ? 0.25 : 0.27;
    const pLen = pLenBase;
    const pGeo = new THREE.PlaneGeometry(pW, pLen, 5, 8);
    pGeo.translate(0, -pLen / 2, 0);
    const pPos = pGeo.attributes.position;
    for (let k = 0; k < pPos.count; k++) {
      const px = pPos.getX(k);
      const py = pPos.getY(k);
      const u = Math.abs(py) / pLen;
      const flare = silhouette === 'petal_dress' ? 0.78 : silhouette === 'flowing_robe' ? 0.52 : 0.64;
      pPos.setX(k, px * (0.68 + u * flare));
      pPos.setZ(k, u * (fullWrap ? 0.21 : 0.14) + Math.sin((px / pW) * Math.PI * 3) * 0.028 * u);
      if (u > 0.80) {
        pPos.setY(k, py - (1 - Math.abs(px / (pW * 0.6))) * (silhouette === 'petal_dress' ? 0.10 : 0.06));
      }
    }
    pGeo.computeVertexNormals();
    const panel = new THREE.Mesh(pGeo, pi % 2 === 0 ? skirtMat : darkFabricMat);
    panel.material.side = THREE.DoubleSide;
    const rad = isFemale ? 0.16 : 0.185;
    panel.position.set(Math.sin(ang) * rad, 1.13, Math.cos(ang) * rad * 0.85);
    panel.rotation.y = ang;
    panel.castShadow = true;
    group.add(panel);
  });

  // Nomad Poncho Draped Shoulder Shawl for Thổ / Desert Travelers!
  if (silhouette === 'nomad_poncho' || shoulder === 'desert_scarf') {
    const poncho = new THREE.Mesh(
      new THREE.ConeGeometry(0.42, 0.36, 12, 1, true),
      outfitMat.clone()
    );
    poncho.material.side = THREE.DoubleSide;
    poncho.position.set(0, 1.54, 0);
    poncho.scale.set(1.06, 1, 0.86);
    group.add(poncho);
  }

  // Element-Specific 3D Shoulder Architecture (NOT uniform pauldrons for everyone!)
  if (shoulder === 'vine_mantle') {
    // Mộc: Layered Botanical Leaf Shoulder Mantle!
    [-1, 1].forEach((side) => {
      for (let l = 0; l < 3; l++) {
        const leafM = new THREE.Mesh(new THREE.SphereGeometry(0.10, 10, 8), l % 2 === 0 ? outfitMat : goldMat);
        leafM.scale.set(1.4, 0.32, 0.85);
        leafM.position.set(side * (0.24 + l * 0.03), 1.66 - l * 0.04, (l - 1) * 0.06);
        leafM.rotation.z = -side * (0.35 + l * 0.15);
        group.add(leafM);
      }
    });
  } else if (shoulder === 'coral_shawl') {
    // Thủy: Sheer Translucent Ocean-Wave Floating Silk Ribbon Shawl around Shoulders!
    const ribbon = new THREE.Mesh(
      new THREE.TorusGeometry(0.34, 0.045, 8, 28),
      createAnimeMaterial({ color: trimColor, rimColor: 0xe0f2fe, rimStrength: 0.7, transparent: true, opacity: 0.82 })
    );
    ribbon.rotation.x = Math.PI / 2 - 0.15;
    ribbon.position.set(0, 1.58, -0.02);
    group.add(ribbon);
  } else if (shoulder === 'flame_collar') {
    // Hỏa: Dramatic Sweeping Upturned Phoenix-Flame High Collar & Plume Shoulders!
    [-1, 1].forEach((side) => {
      const flare = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.32, 5), goldMat);
      flare.position.set(side * 0.25, 1.78, -0.06);
      flare.rotation.z = -side * 0.55;
      flare.rotation.x = -0.25;
      group.add(flare);
    });
  } else if (shoulder === 'royal_cape') {
    // Hoàng Gia: Twin Plush Imperial Gold-Epaulette Mantles!
    [-1, 1].forEach((side) => {
      const ep = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 0.16), goldMat);
      ep.position.set(side * 0.27, 1.71, 0);
      ep.rotation.z = -side * 0.22;
      group.add(ep);
    });
  } else {
    // Kim / Armored Pauldrons
    [-1, 1].forEach((side) => {
      const pGroup = new THREE.Group();
      pGroup.position.set(side * (isFemale ? 0.24 : 0.295), 1.64, 0);
      for (let layer = 0; layer < 2; layer++) {
        const plate = maybeOutline(
          new THREE.Mesh(
            new THREE.SphereGeometry(0.125 - layer * 0.012, useOutline ? 18 : 10, useOutline ? 12 : 8, 0, Math.PI * 2, 0, Math.PI * 0.48),
            layer === 0 ? goldMat : darkFabricMat
          ),
          0.0055
        );
        plate.scale.set(1.16, 0.72, 1.0);
        plate.position.set(side * layer * 0.024, -layer * 0.048, 0);
        plate.rotation.z = -side * (0.36 + layer * 0.14);
        plate.castShadow = true;
        pGroup.add(plate);
      }
      group.add(pGroup);
    });
  }

  // --- 4. VERTEX-ANIMATED FLOWING SWALLOWTAIL BROCADE CAPE ---
  const capeGeo = new THREE.PlaneGeometry(0.8, 1.36, 20, 18);
  capeGeo.translate(0, -0.68, 0);
  const cPos = capeGeo.attributes.position;
  for (let i = 0; i < cPos.count; i++) {
    const u = Math.abs(cPos.getY(i)) / 1.36;
    const cx = cPos.getX(i);
    cPos.setX(i, cx * (0.62 + u * 0.64));
    cPos.setZ(i, Math.sin(cx * 31) * (0.016 + 0.025 * u) - 0.1 * u + cx * cx * 0.42);
    // Elegant notched swallowtail hem at bottom
    if (u > 0.82) {
      const midNotch = Math.max(0, 1 - Math.abs(cx) / 0.17) * (u - 0.82) * 1.48;
      cPos.setY(i, cPos.getY(i) + midNotch);
    }
  }
  capeGeo.computeVertexNormals();
  const capeTex = mantleTexture(capeColor, accentColor, trimColor, motif);
  const capeMat = createAnimeMaterial({
    color: 0xffffff,
    map: capeTex,
    rimColor: primaryColor,
    rimStrength: 0.35,
    side: THREE.DoubleSide
  });
  // Cape positioned cleanly behind back coat-tail panels with graceful heroic drape!
  const cape = new THREE.Mesh(capeGeo, capeMat);
  cape.position.set(0, 1.67, -0.24);
  cape.rotation.x = 0.08;
  cape.castShadow = true;
  cape.userData.basePos = capeGeo.attributes.position.array.slice();
  group.add(cape);
  if (landOutfit) {
    for (const part of group.children.slice()) {
      if (part !== leftLeg && part !== rightLeg) landOutfit.add(part);
    }
    batchRigid(landOutfit,[cape]);
    group.add(landOutfit);
  }

  // --- 5. SCULPTED ANIME ARMS, EMBROIDERED SLEEVE CUFFS & ARTICULATED HANDS ---
  const armProfile = [
    new THREE.Vector2(0.038, -0.57),
    new THREE.Vector2(0.056, -0.44),
    new THREE.Vector2(0.046, -0.30),
    new THREE.Vector2(0.060, -0.12),
    new THREE.Vector2(0.058, 0.0)
  ];
  const armGeo = new THREE.LatheGeometry(armProfile, 20);

  const buildArm = (side) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(side * (isFemale ? 0.25 : 0.305), 1.61, 0);

    const sleeve = maybeOutline(new THREE.Mesh(armGeo, outfitMat), 0.0055);
    sleeve.castShadow = true;
    armPivot.add(sleeve);

    // Flared embroidered sleeve cuff bell
    const flareCuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.082, 0.14, 18, 1, true),
      darkFabricMat.clone()
    );
    flareCuff.material.side = THREE.DoubleSide;
    flareCuff.position.y = -0.38;
    armPivot.add(flareCuff);

    const bracerRing = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.012, 8, 20), goldMat);
    bracerRing.rotation.x = Math.PI / 2;
    bracerRing.position.y = -0.32;
    armPivot.add(bracerRing);

    const gauntlet = maybeOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.038, 0.16, 16), darkFabricMat), 0.0045);
    gauntlet.position.y = -0.50;
    armPivot.add(gauntlet);

    const hand = useOutline
      ? createSculptedAnimeHand(skinMat, darkFabricMat, true)
      : new THREE.Mesh(new THREE.SphereGeometry(0.044, 8, 8), skinMat);
    hand.position.y = useOutline ? -0.57 : -0.60;
    if (useOutline && side < 0) hand.scale.x = -1;
    armPivot.add(hand);

    return armPivot;
  };
  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);
  group.add(leftArm, rightArm);

  // --- 6. SCULPTED ANIME HEAD, EARS & 22+ LAYERED SILKY FLOWING HAIR RIBBONS ---
  const neck = maybeOutline(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 0.15, 16), skinMat), 0.004);
  neck.position.y = 1.75;
  group.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.98, 0);

  const faceTex = createAnimeFaceTexture({ skinTone, eyeColor, hairColor });
  const headMat = createAnimeMaterial({
    color: 0xffffff,
    map: faceTex,
    isSkin: true,
    rimColor: 0xffd9c8,
    rimStrength: 0.16
  });
  const headGeo = useOutline ? createSculptedAnimeHeadGeo() : new THREE.SphereGeometry(0.205, 16, 14);
  const headMesh = maybeOutline(new THREE.Mesh(headGeo, headMat), 0.0068, 0x3b2626);
  headMesh.rotation.y = -Math.PI / 2;
  headMesh.castShadow = true;
  headGroup.add(headMesh);

  // Delicate Sculpted Anime Ears flanking the cheeks (hero & story NPCs)!
  if (useOutline) {
    [-1, 1].forEach((side) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), skinMat);
      ear.scale.set(0.42, 1.25, 0.72);
      ear.position.set(side * 0.194, -0.015, -0.015);
      ear.rotation.z = side * 0.18;
      headGroup.add(ear);
    });
  }

  // Silky Volumetric Sculpted Hair Crown Dome
  const hairCrown = maybeOutline(
    new THREE.Mesh(
      new THREE.SphereGeometry(0.226, useOutline ? 28 : 14, useOutline ? 22 : 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
      hairMat
    ),
    0.007,
    0x241d2c
  );
  hairCrown.position.set(0, 0.058, -0.022);
  hairCrown.rotation.x = -0.34;
  hairCrown.castShadow = true;
  headGroup.add(hairCrown);

  // Back skull hair volume cap so no bald gaps ever appear from side/rear angles!
  const backCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.225, useOutline ? 22 : 12, useOutline ? 18 : 10, Math.PI, Math.PI, Math.PI * 0.25, Math.PI * 0.54),
    hairMat
  );
  backCap.position.set(0, 0.012, -0.014);
  backCap.scale.z = 1.08;
  headGroup.add(backCap);

  // 9 Layered Asymmetrical Sweeping Anime Front Bangs for Heroes (streamlined 3 bangs for distant crowd LOD!)
  const allBangs = [
    { x0: -0.09, x1: -0.17, x2: -0.21, y2: -0.01, z2: 0.14, r: 0.038 },
    { x0: -0.06, x1: -0.12, x2: -0.155, y2: 0.045, z2: 0.18, r: 0.034 },
    { x0: -0.03, x1: -0.065, x2: -0.085, y2: 0.082, z2: 0.20, r: 0.032 },
    { x0: -0.005, x1: -0.015, x2: -0.022, y2: 0.088, z2: 0.208, r: 0.024 },
    { x0: 0.012, x1: 0.028, x2: 0.045, y2: 0.085, z2: 0.205, r: 0.030 },
    { x0: 0.04, x1: 0.082, x2: 0.115, y2: 0.068, z2: 0.195, r: 0.034 },
    { x0: 0.07, x1: 0.135, x2: 0.175, y2: 0.032, z2: 0.175, r: 0.035 },
    { x0: 0.095, x1: 0.175, x2: 0.21, y2: -0.015, z2: 0.135, r: 0.038 },
    { x0: 0.0, x1: 0.04, x2: 0.095, y2: 0.305, z2: 0.01, r: 0.018, isAhoge: true }
  ];
  const bangConfigs = useOutline ? allBangs : [allBangs[1], allBangs[4], allBangs[6]];
  bangConfigs.forEach((b) => {
    const pts = b.isAhoge
      ? [
          new THREE.Vector3(0.0, 0.24, 0.02),
          new THREE.Vector3(0.02, 0.31, 0.02),
          new THREE.Vector3(b.x2, b.y2, b.z2)
        ]
      : [
          new THREE.Vector3(b.x0, 0.215, 0.055),
          new THREE.Vector3(b.x1 - 0.024, 0.16, 0.18),
          new THREE.Vector3(b.x2, b.y2-0.035, b.z2+0.009)
        ];
    const geo = createTaperedCurvedStrand(pts, b.r, b.r * 1.19, 0.001, useOutline ? 14 : 7, useOutline ? 7 : 5, 0.48);
    headGroup.add(maybeOutline(new THREE.Mesh(geo, hairMat), 0.0042, 0x241d2c));
  });

  // Overlapping side and nape locks cover the seam between crown and ponytail.
  for (let i=0; i<11; i++) {
    const a = Math.PI*i/10;
    const x = Math.cos(a), z = -Math.sin(a);
    const length = 0.13 + Math.sin(a)*0.08 + (i%3)*0.026;
    const points = [
      new THREE.Vector3(0.09*x,0.24,0.12*z),
      new THREE.Vector3(0.194*x,0.13,0.214*z),
      new THREE.Vector3(0.218*x,-0.01,0.24*z),
      new THREE.Vector3(0.19*x+0.015,-length,0.21*z-0.04)
    ];
    headGroup.add(new THREE.Mesh(createTaperedCurvedStrand(points,0.053,0.055,0.002,9,6,0.6),hairMat));
  }

  // Sweeping Cheek & Shoulder-Framing Anime Side Locks!
  const sideLayers = useOutline ? [0, 1] : [0];
  [-1, 1].forEach((side) => {
    const sideLen = isFemale ? -0.44 : -0.22;
    sideLayers.forEach((layer) => {
      const geo = createTaperedCurvedStrand(
        [
          new THREE.Vector3(side * (0.125 + layer * 0.02), 0.165, 0.02 - layer * 0.04),
          new THREE.Vector3(side * (0.218 + layer * 0.015), 0.01, 0.085 - layer * 0.04),
          new THREE.Vector3(side * (0.205 + layer * 0.01), sideLen * (0.55 + layer * 0.1), 0.11 - layer * 0.04),
          new THREE.Vector3(side * (0.155 + layer * 0.02), sideLen * (1.0 + layer * 0.18), 0.075 - layer * 0.05)
        ],
        0.044 - layer * 0.006, 0.040 - layer * 0.005, 0.004, useOutline ? 16 : 8, useOutline ? 7 : 5, 0.50
      );
      headGroup.add(maybeOutline(new THREE.Mesh(geo, hairMat), 0.0045, 0x241d2c));
    });
  });

  // Lush Cascading Multi-Tier Flowing Back Hair / Animated Ponytail!
  const ponytailPivot = new THREE.Group();
  ponytailPivot.position.set(0, 0.03, -0.205);

  const hairRibbon = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.016, 8, 16), goldMat);
  const hairGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.036, 1), glowMat);
  hairGem.position.set(0, 0, -0.02);
  ponytailPivot.add(hairRibbon, hairGem);

  const strandCount = useOutline ? (isFemale ? 7 : 5) : 2;
  for (let s = 0; s < strandCount; s++) {
    const u = (s - (strandCount - 1) / 2) / ((strandCount - 1) / 2 || 1);
    const spread = u * (isFemale ? 0.18 : 0.14);
    const len = (isFemale ? 0.76 : 0.43) - Math.abs(u) * 0.16;
    const waveZ = -0.08 - (1 - Math.abs(u)) * 0.06;
    const geo = createTaperedCurvedStrand(
      [
        new THREE.Vector3(spread * 0.25, 0.03, 0.0),
        new THREE.Vector3(spread * 0.92, -len * 0.34, waveZ),
        new THREE.Vector3(spread * 1.18, -len * 0.68, waveZ - 0.05),
        new THREE.Vector3(spread * 0.88, -len, waveZ + 0.04)
      ],
      0.054, 0.050, 0.005, useOutline ? 18 : 8, useOutline ? 7 : 5, 0.48
    );
    const strand = maybeOutline(new THREE.Mesh(geo, hairMat), 0.0048, 0x241d2c);
    strand.castShadow = true;
    ponytailPivot.add(strand);
  }
  headGroup.add(ponytailPivot);

  // --- ELEMENT & ROLE-SPECIFIC 3D HEADGEAR (12 Distinct Tribal / Royal / Academy Silhouettes!) ---
  if (headgear === 'stone_crown') {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.018, 8, 24), goldMat);
    band.rotation.x = Math.PI / 2 - 0.12;
    band.position.set(0, 0.16, 0);
    const spire = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), glowMat);
    spire.scale.set(0.65, 1.8, 0.5);
    spire.position.set(0, 0.23, 0.20);
    headGroup.add(band, spire);
  } else if (headgear === 'leaf_wreath') {
    const wreathMat = createAnimeMaterial({ color: 0x34d399, rimColor: 0xd9f99d, rimStrength: 0.55 });
    const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.022, 8, 24), wreathMat);
    wreath.rotation.x = Math.PI / 2 - 0.16;
    wreath.position.set(0, 0.15, 0);
    headGroup.add(wreath);
    for (let f = 0; f < 5; f++) {
      const a = -0.8 + f * 0.4;
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), f % 2 === 0 ? glowMat : goldMat);
      fl.position.set(Math.sin(a) * 0.23, 0.17, Math.cos(a) * 0.23);
      headGroup.add(fl);
    }
  } else if (headgear === 'wide_hat') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.03, 20), outfitMat);
    brim.position.set(0, 0.18, -0.02);
    const crown = new THREE.Mesh(new THREE.ConeGeometry(0.23, 0.26, 16), darkFabricMat);
    crown.position.set(0, 0.31, -0.02);
    headGroup.add(brim, crown);
  } else if (headgear === 'pearl_tiara') {
    const tiara = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.015, 8, 24, Math.PI), goldMat);
    tiara.rotation.x = Math.PI / 2 - 0.35;
    tiara.position.set(0, 0.16, 0.02);
    headGroup.add(tiara);
    [-0.1, 0, 0.1].forEach((px, pi) => {
      const pearl = new THREE.Mesh(new THREE.SphereGeometry(pi === 1 ? 0.038 : 0.026, 10, 10), new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.08 }));
      pearl.position.set(px, 0.22 + (pi === 1 ? 0.02 : 0), 0.18);
      headGroup.add(pearl);
    });
  } else if (headgear === 'sailor_beret') {
    const beret = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.21, 0.12, 18), outfitMat);
    beret.position.set(0.03, 0.22, -0.01);
    beret.rotation.z = -0.18;
    const badge = new THREE.Mesh(new THREE.OctahedronGeometry(0.036, 0), goldMat);
    badge.position.set(0.08, 0.21, 0.20);
    headGroup.add(beret, badge);
  } else if (headgear === 'phoenix_plume') {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.218, 0.016, 8, 22), goldMat);
    band.rotation.x = Math.PI / 2 - 0.15;
    band.position.set(0, 0.15, 0);
    [-1, 1].forEach((side) => {
      const plume = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.32, 6), glowMat);
      plume.position.set(side * 0.20, 0.24, 0.04);
      plume.rotation.z = -side * 0.55;
      plume.rotation.x = -0.35;
      headGroup.add(plume);
    });
    headGroup.add(band);
  } else if (headgear === 'oni_band') {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.216, 0.024, 8, 22), darkFabricMat);
    band.rotation.x = Math.PI / 2 - 0.1;
    band.position.set(0, 0.14, 0);
    const emblem = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.055, 0.03), goldMat);
    emblem.position.set(0, 0.14, 0.21);
    headGroup.add(band, emblem);
  } else if (headgear === 'turban' || headgear === 'desert_hood') {
    const wrap = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.068, 10, 22), outfitMat);
    wrap.rotation.x = Math.PI / 2 - 0.12;
    wrap.position.set(0, 0.17, -0.01);
    const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(0.044, 1), glowMat);
    jewel.position.set(0, 0.19, 0.24);
    headGroup.add(wrap, jewel);
  } else if (headgear === 'sun_crown') {
    // Exclusive Royal Crown of the Light Tribe!
    const crownBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.20, 0.09, 16), goldMat);
    crownBase.position.set(0, 0.21, 0);
    headGroup.add(crownBase);
    for (let s = 0; s < 6; s++) {
      const a = (s / 6) * Math.PI * 2;
      const ray = new THREE.Mesh(new THREE.ConeGeometry(0.034, s === 0 ? 0.22 : 0.14, 4), goldMat);
      ray.position.set(Math.sin(a) * 0.20, 0.30, Math.cos(a) * 0.20);
      headGroup.add(ray);
    }
  } else if (headgear === 'scholar_cap') {
    const capBase = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.20, 0.09, 14), darkFabricMat);
    capBase.position.set(0, 0.21, -0.01);
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.025, 0.42), darkFabricMat);
    board.position.set(0, 0.26, -0.01);
    board.rotation.y = Math.PI / 4;
    const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.18, 6), goldMat);
    tassel.position.set(0.20, 0.17, 0.08);
    headGroup.add(capBase, board, tassel);
  } else if (headgear === 'circlet') {
    const hairpin = new THREE.Mesh(new THREE.TorusGeometry(0.216, 0.013, 8, 28, Math.PI * 0.88), goldMat);
    hairpin.rotation.x = Math.PI / 2 - 0.26;
    hairpin.rotation.z = Math.PI * 0.06;
    hairpin.position.set(0, 0.152, 0.008);
    const crownGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.034, 1), glowMat);
    crownGem.scale.set(0.85, 1.35, 0.5);
    crownGem.position.set(0.14, 0.14, 0.14);
    headGroup.add(hairpin, crownGem);
  }

  group.add(headGroup);

  // Light Tribe Radiant Floating Halo
  if (isLightTribe) {
    const haloGroup = new THREE.Group();
    haloGroup.position.set(0, 2.04, -0.36);
    const outerH = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.026, 12, 48),
      new THREE.MeshStandardMaterial({ color: 0xfff0b3, emissive: 0xf5c542, emissiveIntensity: 1.9, metalness: 0.85 })
    );
    const innerH = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.016, 10, 36),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffe485, emissiveIntensity: 2.1 })
    );
    haloGroup.add(outerH, innerH);
    group.add(haloGroup);
    group.userData.halo = haloGroup;
  }

  const stoneOrb = showStone || elementStoneTex ? makeJewel(elementHexStr, 0.2) : null;
  if (stoneOrb) {
    stoneOrb.position.set(-0.72, 1.92, -0.05);
    group.add(stoneOrb);
  }
  for (const leg of [leftLeg, rightLeg]) {
    batchRigid(leg.userData.shin);
    batchRigid(leg, [leg.userData.shin]);
  }
  for (const pivot of [leftArm, rightArm, ponytailPivot]) batchRigid(pivot);
  batchRigid(group, [landOutfit, leftLeg, rightLeg, leftArm, rightArm, ponytailPivot, stoneOrb, cape, group.userData.halo]);

  return { group, landOutfit, leftLeg, rightLeg, leftArm, rightArm, cape, ponytailPivot, stoneOrb };
}

/**
 * Builds ARTISAN GENSHIN-STYLE SCULPTED 3D WEAPONS (Damascus Etched Metal, Curved Bezier Silhouettes,
 * Layered Filigree, Glowing Fresnel Energy Sheaths & Subtle Dark Anime Ink Outlines — ZERO blocky look!)
 */
export function buildDetailedWeapon3D(element, { fireStone = true } = {}) {
  const g = new THREE.Group();
  const damascusTex = createWeaponDamascusTexture(
    element.weaponClass === 'staff' ? 0x5c3e26 : element.weaponClass === 'hammer' ? 0x6b4728 : 0x26242c,
    element.colorHex
  );
  const gemMat = new THREE.MeshPhysicalMaterial({
    color: element.colorHex,
    emissive: element.colorHex,
    emissiveIntensity: 1.25,
    roughness: 0.06,
    metalness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04
  });
  const auraMat = new THREE.MeshBasicMaterial({
    color: element.colorHex,
    transparent: true,
    opacity: 0.28,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf2c95e, roughness: 0.18, metalness: 0.94 });
  const darkMetal = new THREE.MeshStandardMaterial({
    map: damascusTex,
    roughness: 0.28,
    metalness: 0.82
  });

  ornamentWeapon(g, element.weaponClass, goldMat, gemMat, fireStone);
  if (element.weaponClass === 'sword') {
    // 1. KIM THẠCH VƯƠNG THẦN KIẾM — Forged Damascus Rune Greatsword + Sweeping Winged Crossguard + Orbiting Runestones!
    const gripProfile = [
      new THREE.Vector2(0.01, -0.30),
      new THREE.Vector2(0.056, -0.23),
      new THREE.Vector2(0.032, -0.16),
      new THREE.Vector2(0.038, -0.02),
      new THREE.Vector2(0.032, 0.16),
      new THREE.Vector2(0.062, 0.22)
    ];
    const grip = new THREE.Mesh(new THREE.LatheGeometry(gripProfile, 22), darkMetal);
    addAnimeOutline(grip, 0.005);
    g.add(grip);

    // Spiraling braided golden wire wrap along leather grip
    const wirePts = [];
    for (let i = 0; i <= 24; i++) {
      const u = i / 24;
      const a = u * Math.PI * 8;
      wirePts.push(new THREE.Vector3(Math.cos(a) * 0.038, -0.15 + u * 0.30, Math.sin(a) * 0.038));
    }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wirePts), 32, 0.006, 6, false), goldMat));

    const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.078, 1), goldMat);
    pommel.scale.set(0.9, 1.45, 0.72);
    pommel.position.y = -0.30;
    addAnimeOutline(pommel, 0.005);
    g.add(pommel);

    // Sculpted Double-Tier Winged Stone-Feather Crossguard (Bezier Extrude!)
    const guardShape = new THREE.Shape();
    guardShape.moveTo(0, -0.07);
    guardShape.bezierCurveTo(0.16, -0.06, 0.30, 0.02, 0.42, 0.22);
    guardShape.bezierCurveTo(0.28, 0.14, 0.18, 0.13, 0.08, 0.14);
    guardShape.lineTo(0, 0.20);
    guardShape.lineTo(-0.08, 0.14);
    guardShape.bezierCurveTo(-0.18, 0.13, -0.28, 0.14, -0.42, 0.22);
    guardShape.bezierCurveTo(-0.30, 0.02, -0.16, -0.06, 0, -0.07);
    const guardGeo = new THREE.ExtrudeGeometry(guardShape, {
      depth: 0.048, bevelEnabled: true, bevelThickness: 0.022, bevelSize: 0.018, bevelSegments: 4
    });
    guardGeo.translate(0, 0.20, -0.024);
    const guard = new THREE.Mesh(guardGeo, goldMat);
    addAnimeOutline(guard, 0.0055);
    g.add(guard);

    const guardGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.095, 1), gemMat);
    guardGem.scale.set(0.82, 1.32, 0.62);
    guardGem.position.y = 0.27;
    g.add(guardGem);

    // Ornate Stepped Anime Relic Broadsword Blade with Damascus Texture & Luminous Golden Edge Sheath!
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.bezierCurveTo(0.135, 0.08, 0.125, 0.42, 0.095, 0.78);
    bladeShape.lineTo(0.118, 0.84);
    bladeShape.bezierCurveTo(0.105, 1.15, 0.072, 1.42, 0, 1.66);
    bladeShape.bezierCurveTo(-0.072, 1.42, -0.105, 1.15, -0.118, 0.84);
    bladeShape.lineTo(-0.095, 0.78);
    bladeShape.bezierCurveTo(-0.125, 0.42, -0.135, 0.08, 0, 0);
    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.024, bevelEnabled: true, bevelThickness: 0.024, bevelSize: 0.02, bevelSegments: 4
    });
    bladeGeo.translate(0, 0.26, -0.012);
    const blade = new THREE.Mesh(bladeGeo, darkMetal);
    blade.castShadow = true;
    addAnimeOutline(blade, 0.006, 0x1c1610);
    g.add(blade);

    // Translucent Golden Anime Energy Blade Halo
    const auraBlade = new THREE.Mesh(bladeGeo, auraMat);
    auraBlade.scale.set(1.18, 1.04, 1.5);
    auraBlade.position.y = -0.02;
    g.add(auraBlade);

    // Glowing Central Golden Fuller Core + Floating Carved Gold Runestones
    const fuller = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.028, 1.24, 12), gemMat);
    fuller.scale.set(1.15, 1, 2.4);
    fuller.position.y = 1.02;
    g.add(fuller);

    for (let i = 0; i < 4; i++) {
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.044, 1), i % 2 === 0 ? goldMat : gemMat);
      shard.scale.set(0.65, 1.65, 0.65);
      const a = i * 1.65;
      shard.position.set(Math.cos(a) * 0.19, 0.92 + i * 0.20, Math.sin(a) * 0.07);
      shard.rotation.z = Math.cos(a) * 0.22;
      g.add(shard);
    }
  } else if (element.weaponClass === 'staff') {
    // 2. THẾ GIỚI THỤ THÁNH TRƯỢNG — Sculpted Twisted Ancient World-Tree Wood + Blooming Lotus Crown + Emerald Spirit Heart!
    const woodMat = createAnimeMaterial({ color: 0x7c5334, map: damascusTex, rimColor: 0x4ade80, rimStrength: 0.4 });
    const leafMat = createAnimeMaterial({
      color: 0x34d399,
      emissive: 0x15803d,
      emissiveIntensity: 0.65,
      rimColor: 0xecfccb,
      rimStrength: 0.65,
      side: THREE.DoubleSide
    });

    for (let h = 0; h < 2; h++) {
      const pts = [];
      for (let s = 0; s <= 22; s++) {
        const u = s / 22;
        const a = u * Math.PI * 4.0 + h * Math.PI;
        const r = 0.028 * Math.sin(u * Math.PI) + 0.006;
        pts.push(new THREE.Vector3(Math.cos(a) * r, -0.32 + u * 2.02, Math.sin(a) * r));
      }
      const vine = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 36, h === 0 ? 0.032 : 0.019, 10, false),
        h === 0 ? woodMat : goldMat
      );
      addAnimeOutline(vine, 0.0045);
      g.add(vine);
    }

    // Sweeping Curved Golden-Branch Crescent Crown framing the Floating Emerald Heart!
    [-1, 1].forEach((side) => {
      const arcCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 1.64, 0),
        new THREE.Vector3(side * 0.26, 1.76, 0.05),
        new THREE.Vector3(side * 0.34, 2.04, -0.02),
        new THREE.Vector3(side * 0.14, 2.28, 0.03),
        new THREE.Vector3(0, 2.40, 0)
      ]);
      const branch = new THREE.Mesh(new THREE.TubeGeometry(arcCurve, 30, 0.028, 10, false), goldMat);
      addAnimeOutline(branch, 0.0045);
      g.add(branch);

      for (let l = 0; l < 4; l++) {
        const leafShape = new THREE.Shape();
        leafShape.moveTo(0, 0);
        leafShape.bezierCurveTo(0.07, 0.05, 0.08, 0.14, 0, 0.20);
        leafShape.bezierCurveTo(-0.08, 0.14, -0.07, 0.05, 0, 0);
        const leafGeo = new THREE.ExtrudeGeometry(leafShape, { depth: 0.009, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004 });
        const leaf = new THREE.Mesh(leafGeo, l % 2 === 0 ? leafMat : goldMat);
        leaf.position.set(side * (0.20 + l * 0.055), 1.78 + l * 0.15, (l % 2 - 0.5) * 0.03);
        leaf.rotation.z = -side * (0.55 + l * 0.24);
        g.add(leaf);
      }

      // Hanging glowing silk spirit ribbon
      const rib = createTaperedCurvedStrand(
        [
          new THREE.Vector3(side * 0.12, 1.66, 0),
          new THREE.Vector3(side * 0.20, 1.42, 0.06),
          new THREE.Vector3(side * 0.15, 1.18, -0.02)
        ],
        0.022, 0.018, 0.003, 12, 6, 0.35
      );
      g.add(new THREE.Mesh(rib, leafMat));
    });

    // Blooming glowing halo ring + faceted emerald crystal core!
    const haloRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.012, 8, 32), gemMat);
    haloRing.position.y = 2.02;
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 1), gemMat);
    crystal.scale.set(0.75, 1.55, 0.75);
    crystal.position.y = 2.02;
    const aura = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 14), auraMat);
    aura.position.y = 2.02;
    g.add(haloRing, crystal, aura);
  } else if (element.weaponClass === 'trident') {
    // 3. HẢI VƯƠNG LEVIATHAN THẦN ĐINH BA — Sculpted Spiral Coral-Gold Polearm + Surging Triple Wave-Crest Tines!
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.040, 2.05, 18), goldMat);
    shaft.position.y = 0.70;
    addAnimeOutline(shaft, 0.0045);

    // Spiraling sapphire water-ribbon wrapping around polearm shaft!
    const spiralPts = [];
    for (let i = 0; i <= 26; i++) {
      const u = i / 26;
      const a = u * Math.PI * 5.0;
      spiralPts.push(new THREE.Vector3(Math.cos(a) * 0.052, -0.15 + u * 1.75, Math.sin(a) * 0.052));
    }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spiralPts), 36, 0.012, 8, false), gemMat));

    const tailGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 1), gemMat);
    tailGem.scale.set(0.7, 1.9, 0.7);
    tailGem.position.y = -0.38;
    g.add(shaft, tailGem);

    // Sculpted Ornate Central Leviathan Spear Blade
    const centerProngShape = new THREE.Shape();
    centerProngShape.moveTo(0, 0);
    centerProngShape.bezierCurveTo(0.11, 0.16, 0.10, 0.44, 0.05, 0.68);
    centerProngShape.lineTo(0, 0.98);
    centerProngShape.lineTo(-0.05, 0.68);
    centerProngShape.bezierCurveTo(-0.10, 0.44, -0.11, 0.16, 0, 0);
    const cpGeo = new THREE.ExtrudeGeometry(centerProngShape, {
      depth: 0.026, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 4
    });
    cpGeo.translate(0, 1.72, -0.013);
    const cpMesh = new THREE.Mesh(cpGeo, gemMat);
    addAnimeOutline(cpMesh, 0.005, 0x0c345e);
    g.add(cpMesh);

    const cpAura = new THREE.Mesh(cpGeo, auraMat);
    cpAura.scale.set(1.25, 1.06, 1.5);
    cpAura.position.y = -0.05;
    g.add(cpAura);

    // Twin Sweeping S-Curved Wave Crest Outer Tines + Iridescent Pearls
    [-1, 1].forEach((side) => {
      const waveTine = new THREE.Shape();
      waveTine.moveTo(0, 0);
      waveTine.bezierCurveTo(side * 0.28, 0.04, side * 0.42, 0.28, side * 0.28, 0.76);
      waveTine.bezierCurveTo(side * 0.22, 0.48, side * 0.16, 0.26, 0, 0.15);
      const wtGeo = new THREE.ExtrudeGeometry(waveTine, {
        depth: 0.022, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.011, bevelSegments: 3
      });
      wtGeo.translate(0, 1.66, -0.011);
      const wtMesh = new THREE.Mesh(wtGeo, gemMat);
      addAnimeOutline(wtMesh, 0.005, 0x0c345e);
      g.add(wtMesh);

      const pearl = new THREE.Mesh(
        new THREE.SphereGeometry(0.054, 18, 16),
        new THREE.MeshPhysicalMaterial({ color: 0xf8fbff, roughness: 0.06, clearcoat: 1.0 })
      );
      pearl.position.set(side * 0.15, 1.72, 0.032);
      g.add(pearl);
    });

    const crestCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.125, 1), gemMat);
    crestCore.scale.set(0.85, 1.38, 0.62);
    crestCore.position.y = 1.68;
    g.add(crestCore);
  } else if (element.weaponClass === 'bow') {
    g.name = fireStone ? 'thai-duong-than-cung' : 'xich-phuong-cung';
    // The unbound bow has lacquered limbs and an empty brass setting.
    if (!fireStone) {
      const lacquer = new THREE.MeshStandardMaterial({ color: 0xa12b29, metalness: 0.26, roughness: 0.42 });
      for (const side of [-1, 1]) {
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.17, side*0.42, 0),
          new THREE.Vector3(0.11, side*0.72, 0), new THREE.Vector3(-0.12, side*1.02, 0)
        ]);
        g.add(new THREE.Mesh(new THREE.TubeGeometry(curve,18,0.048,8),lacquer));
        for (let i=0;i<3;i++) {
          const feather = new THREE.Mesh(new THREE.OctahedronGeometry(0.14), i === 0 ? goldMat : lacquer);
          feather.position.set(0.21-i*0.04,side*(0.53+i*0.15),0);
          feather.scale.set(0.42,1.6,0.32);
          feather.rotation.z = -side*0.52;
          g.add(feather);
        }
      }
      const string = new THREE.Mesh(new THREE.CylinderGeometry(0.009,0.009,2.04,5),goldMat);
      string.position.x = -0.12;
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.065,0.065,0.36,10),darkMetal);
      const setting = new THREE.Mesh(new THREE.TorusGeometry(0.11,0.022,6,20),goldMat);
      setting.position.x = 0.12;
      g.add(grip, string, setting);
      return batchRigid(g);
    }
    // 4. NGŨ HỎA SƠN THÁI DƯƠNG THẦN CUNG — Sculpted Recurve Phoenix-Wing Warbow + Flaming Solar Arrow!
    const lavaGlow = new THREE.MeshStandardMaterial({ color: 0xff8c00, emissive: 0xff3b00, emissiveIntensity: 1.6, roughness: 0.16 });

    [-1, 1].forEach((dir) => {
      const limbCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.02, dir * 0.06, 0),
        new THREE.Vector3(0.32, dir * 0.38, 0),
        new THREE.Vector3(0.24, dir * 0.80, 0),
        new THREE.Vector3(-0.08, dir * 1.12, 0)
      ]);
      const limb = new THREE.Mesh(new THREE.TubeGeometry(limbCurve, 32, 0.048, 12, false), darkMetal);
      addAnimeOutline(limb, 0.005);
      const goldSpine = new THREE.Mesh(new THREE.TubeGeometry(limbCurve, 32, 0.026, 10, false), goldMat);
      goldSpine.position.x = 0.018;
      g.add(limb, goldSpine);

      // 4 Sculpted Layered Phoenix-Wing Flame Feathers Sweeping Along Each Bow Limb!
      for (let f = 0; f < 4; f++) {
        const feather = new THREE.Shape();
        feather.moveTo(0, 0);
        feather.bezierCurveTo(0.14, dir * 0.10, 0.12, dir * 0.26, 0.03, dir * 0.38);
        feather.bezierCurveTo(-0.04, dir * 0.22, -0.03, dir * 0.10, 0, 0);
        const fGeo = new THREE.ExtrudeGeometry(feather, { depth: 0.014, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008 });
        const fm = new THREE.Mesh(fGeo, f >= 2 ? lavaGlow : goldMat);
        fm.position.set(0.28 - f * 0.075, dir * (0.24 + f * 0.22), -0.007);
        fm.rotation.z = dir * (-0.38 + f * 0.16);
        addAnimeOutline(fm, 0.004, 0x3b0f06);
        g.add(fm);
      }
    });

    const coreRuby = makeJewel(0xff280c,0.24);
    coreRuby.name = 'thai-duong-viem-tinh';
    coreRuby.position.set(0.22, 0.08, 0);
    const coreRing = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.015, 8, 28), goldMat);
    coreRing.position.set(0.22, 0.08, 0);

    const flameString = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 2.22, 8), lavaGlow);
    flameString.position.set(-0.08, 0, 0);

    const solarArrow = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.04, 10), lavaGlow);
    solarArrow.rotation.z = Math.PI / 2;
    solarArrow.position.set(0.38, 0, 0);
    const arrowTip = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 1), gemMat);
    arrowTip.scale.set(2.2, 0.9, 0.55);
    arrowTip.position.set(0.94, 0, 0);
    const arrowAura = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 12), auraMat);
    arrowAura.scale.set(2.2, 0.8, 0.8);
    arrowAura.position.set(0.86, 0, 0);
    g.add(coreRuby, coreRing, flameString, solarArrow, arrowTip, arrowAura);
    return batchRigid(g, [coreRuby]);
  } else if (element.weaponClass === 'hammer') {
    // 5. ĐẤT MẸ THÁI CỔ THẦN CHÙY — Sculpted Carved Sandstone & Bronze Relic Warhammer + Glowing Earth Cracks & Oasis Sashes!
    const shaftPts = [
      new THREE.Vector2(0.01, -0.38),
      new THREE.Vector2(0.080, -0.29),
      new THREE.Vector2(0.044, -0.18),
      new THREE.Vector2(0.050, 0.56),
      new THREE.Vector2(0.045, 1.12),
      new THREE.Vector2(0.084, 1.25),
      new THREE.Vector2(0.058, 1.34)
    ];
    const shaft = new THREE.Mesh(new THREE.LatheGeometry(shaftPts, 22), darkMetal);
    addAnimeOutline(shaft, 0.005);
    g.add(shaft);

    const pommelRing = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.022, 10, 22), goldMat);
    pommelRing.position.y = -0.38;
    g.add(pommelRing);

    const headPts = [
      new THREE.Vector2(0.01, -0.52),
      new THREE.Vector2(0.26, -0.52),
      new THREE.Vector2(0.34, -0.42),
      new THREE.Vector2(0.33, -0.18),
      new THREE.Vector2(0.36, -0.14),
      new THREE.Vector2(0.36, 0.14),
      new THREE.Vector2(0.33, 0.18),
      new THREE.Vector2(0.34, 0.42),
      new THREE.Vector2(0.26, 0.52),
      new THREE.Vector2(0.01, 0.52)
    ];
    const headMesh = new THREE.Mesh(
      new THREE.LatheGeometry(headPts, 8),
      new THREE.MeshStandardMaterial({ map: damascusTex, color: 0xc9925c, roughness: 0.48, metalness: 0.34 })
    );
    headMesh.rotation.z = Math.PI / 2;
    headMesh.position.y = 1.50;
    headMesh.castShadow = true;
    addAnimeOutline(headMesh, 0.007, 0x2b190c);
    g.add(headMesh);

    [-0.31, 0, 0.31].forEach((ox, idx) => {
      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(idx === 1 ? 0.375 : 0.352, idx === 1 ? 0.375 : 0.352, idx === 1 ? 0.26 : 0.11, 8),
        goldMat
      );
      band.rotation.z = Math.PI / 2;
      band.position.set(ox, 1.50, 0);
      addAnimeOutline(band, 0.005, 0x2b190c);
      g.add(band);
    });
    [-1, 1].forEach((side) => {
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.165, 1), gemMat);
      core.scale.set(1.0, 1.18, 0.48);
      core.position.set(0, 1.50, side * 0.365);
      g.add(core);
    });

    // Twin Flowing Turquoise Oasis Cloth Ribbons tied around Hammer Neck!
    const ribbonMat = createAnimeMaterial({ color: 0x1fb3b5, rimColor: 0xa7f3d0, rimStrength: 0.5 });
    [-1, 1].forEach((side) => {
      const ribGeo = createTaperedCurvedStrand(
        [
          new THREE.Vector3(side * 0.04, 1.16, 0),
          new THREE.Vector3(side * 0.18, 1.00, side * 0.08),
          new THREE.Vector3(side * 0.25, 0.78, 0.02),
          new THREE.Vector3(side * 0.20, 0.62, -0.06)
        ],
        0.032, 0.028, 0.005, 16, 7, 0.32
      );
      g.add(new THREE.Mesh(ribGeo, ribbonMat));
    });
  }

  return batchRigid(g);
}
