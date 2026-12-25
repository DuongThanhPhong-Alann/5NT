import { ornamentWeapon } from './weaponOrnaments.js';
import { batchRigid, compactDevice } from '../graphics/sceneTools.js';
import { makeJewel } from './characterDetails.js';
import * as THREE from 'three';
import { buildDetailedAnimeCharacter } from './costume.js';
export { buildDetailedAnimeCharacter };
import {
  createAnimeMaterial,
  addAnimeOutline,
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

export function buildStoryCharacter(options) {
  const group = new THREE.LOD();
  const distant = buildDetailedAnimeCharacter({ ...options, isHero: false });
  const close = buildDetailedAnimeCharacter({ ...options, isHero: true });
  group.addLevel(close.group, 0);
  group.addLevel(distant.group, compactDevice ? 14 : 25, 0.12);
  group.userData.halo = close.group.userData.halo;
  return { group };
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
