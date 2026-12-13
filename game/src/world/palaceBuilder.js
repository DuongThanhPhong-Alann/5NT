import * as THREE from 'three';
import {
  createStonePillarPBR,
  createRoyalCarpetTexture,
  createStainedGlassTexture,
  createGlowSpriteTexture
} from '../graphics/textures.js';

/**
 * Builds the iconic Luminaria Sanctum (Điện Ngai Vàng Thánh Đô Nguyên Tố):
 * - Grand marble staircase with royal crimson-and-gold velvet carpet
 * - Fluted ivory-and-gold classical columns & celestial gothic golden arches
 * - Backlit 5-Element stained glass sanctuary windows
 * - Sculpted 6-Winged Golden Throne of Light on an elevated golden dais
 * - Volumetric sunlit god-rays + 3 colossal rotating HDR Golden Sun-Halo Rings
 */
export function buildLightThroneSanctuary() {
  const palace = new THREE.Group();
  const sunRings = [];
  const braziers = [];

  const pillarPBR = createStonePillarPBR();
  const carpetTex = createRoyalCarpetTexture();
  const glassTex = createStainedGlassTexture();
  const glowTex = createGlowSpriteTexture('#ffffff', '#ffe082', 'rgba(245,197,66,0)');

  const marbleMat = new THREE.MeshStandardMaterial({ color: 0xded4c2, roughness: 0.44, metalness: 0.06 });
  const warmStoneMat = new THREE.MeshStandardMaterial({ color: 0xc9bca4, roughness: 0.56, metalness: 0.05 });
  const flutedMat = new THREE.MeshStandardMaterial({
    map: pillarPBR.map,
    bumpMap: pillarPBR.bumpMap,
    bumpScale: 0.18,
    color: 0xe2d9c8,
    roughness: 0.46,
    metalness: 0.08
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xdba834,
    roughness: 0.28,
    metalness: 0.9
  });
  const goldGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffe49c,
    emissive: 0xd99b26,
    emissiveIntensity: 0.65,
    roughness: 0.24,
    metalness: 0.55
  });
  const velvetMat = new THREE.MeshStandardMaterial({ color: 0x821420, roughness: 0.86, metalness: 0.04 });

  // --- 1. ELEVATED SANCTUARY FOUNDATION & GRAND STAIRCASE ---
  const mainPlatform = new THREE.Mesh(new THREE.CylinderGeometry(14.2, 15.6, 2.8, 24), marbleMat);
  mainPlatform.position.y = 1.4;
  mainPlatform.receiveShadow = true;
  mainPlatform.castShadow = true;
  palace.add(mainPlatform);

  const platformGoldTrim = new THREE.Mesh(new THREE.TorusGeometry(14.28, 0.22, 12, 64), goldMat);
  platformGoldTrim.rotation.x = Math.PI / 2;
  platformGoldTrim.position.y = 2.82;
  palace.add(platformGoldTrim);

  // 9 Ceremonial Marble Steps descending toward South (+Z)
  for (let s = 0; s < 9; s++) {
    const stepW = 10.6 + (8 - s) * 0.45;
    const step = new THREE.Mesh(new THREE.BoxGeometry(stepW, 0.32, 1.05), marbleMat);
    step.position.set(0, 0.16 + s * 0.31, 18.2 - s * 0.82);
    step.receiveShadow = true;
    step.castShadow = true;
    palace.add(step);
  }

  // Royal Crimson & Gold Carpet draped from stairs straight to the Golden Throne!
  const carpetStairs = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 8.6),
    new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.85 })
  );
  carpetStairs.rotation.x = -Math.PI / 2 + 0.36;
  carpetStairs.position.set(0, 1.56, 14.8);
  carpetStairs.receiveShadow = true;
  palace.add(carpetStairs);

  const carpetFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 15.5),
    new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.85 })
  );
  carpetFloor.rotation.x = -Math.PI / 2;
  carpetFloor.position.set(0, 2.84, 3.3);
  carpetFloor.receiveShadow = true;
  palace.add(carpetFloor);

  // Twin Stairway Balustrades & Golden Eternal Flame Braziers
  [-5.6, 5.6].forEach((sideX) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.4, 8.2), marbleMat);
    rail.position.set(sideX, 1.8, 14.6);
    rail.rotation.x = 0.36;
    rail.castShadow = true;
    palace.add(rail);

    // Pedestal brazier at foot of stairs & top of stairs
    [18.8, 10.6].forEach((bz, bi) => {
      const py = bi === 0 ? 1.2 : 3.8;
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 2.1, 8), warmStoneMat);
      stand.position.set(sideX, py, bz);
      stand.castShadow = true;
      palace.add(stand);

      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.45, 0.55, 10), goldMat);
      bowl.position.set(sideX, py + 1.25, bz);
      palace.add(bowl);

      const flame = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 1), goldGlowMat);
      flame.scale.set(0.8, 1.5, 0.8);
      flame.position.set(sideX, py + 1.85, bz);
      palace.add(flame);
      braziers.push(flame);
    });
  });

  // --- 2. FLUTED CLASSICAL COLONNADE, CELESTIAL ARCHES & STAINED GLASS ---
  const pillarCount = 10;
  const colR = 11.4;
  for (let i = 0; i < pillarCount; i++) {
    const ang = (i / pillarCount) * Math.PI * 2 + Math.PI / 10;
    // Leave grand entrance open facing +Z
    const px = Math.sin(ang) * colR;
    const pz = Math.cos(ang) * colR;

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.0, 1.7), warmStoneMat);
    plinth.position.set(px, 3.3, pz);
    plinth.rotation.y = ang;
    plinth.castShadow = true;
    palace.add(plinth);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.70, 11.2, 16), flutedMat);
    shaft.position.set(px, 9.4, pz);
    shaft.castShadow = true;
    palace.add(shaft);

    const capital = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 0.62, 0.95, 12), goldMat);
    capital.position.set(px, 15.3, pz);
    palace.add(capital);

    // Connect adjacent pillars with sweeping golden celestial arches (except front opening)
    const nextAng = ((i + 1) / pillarCount) * Math.PI * 2 + Math.PI / 10;
    const midAng = (ang + nextAng) / 2;
    const midZ = Math.cos(midAng) * colR;
    const midX = Math.sin(midAng) * colR;

    const arch = new THREE.Mesh(new THREE.TorusGeometry(3.45, 0.24, 10, 24, Math.PI), goldMat);
    arch.position.set(midX, 15.2, midZ);
    arch.rotation.y = midAng;
    palace.add(arch);

    // Install luminous backlit 5-Element Stained-Glass Cathedral Windows along the northern apse!
    if (midZ < -2.5) {
      const winFrame = new THREE.Mesh(new THREE.BoxGeometry(5.2, 9.4, 0.45), marbleMat);
      winFrame.position.set(midX * 1.04, 8.6, midZ * 1.04);
      winFrame.rotation.y = midAng;
      palace.add(winFrame);

      const glassPane = new THREE.Mesh(
        new THREE.PlaneGeometry(4.3, 8.3),
        new THREE.MeshStandardMaterial({
          map: glassTex,
          emissiveMap: glassTex,
          emissive: new THREE.Color(0xffe4a0),
          emissiveIntensity: 0.36,
          roughness: 0.22,
          side: THREE.DoubleSide
        })
      );
      glassPane.position.set(midX * 1.01, 8.6, midZ * 1.01);
      glassPane.rotation.y = midAng;
      palace.add(glassPane);
    }
  }

  // --- 3. CATHEDRAL CORNICE, RIBBED WHITE-GOLD DOME & SPIRE ---
  const cornice = new THREE.Mesh(new THREE.CylinderGeometry(12.6, 12.2, 1.5, 32), marbleMat);
  cornice.position.y = 16.4;
  cornice.castShadow = true;
  palace.add(cornice);

  const corniceGold = new THREE.Mesh(new THREE.TorusGeometry(12.65, 0.24, 10, 64), goldMat);
  corniceGold.rotation.x = Math.PI / 2;
  corniceGold.position.y = 17.15;
  palace.add(corniceGold);

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(11.6, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.48),
    new THREE.MeshStandardMaterial({ color: 0xdcd3c2, roughness: 0.42, metalness: 0.08 })
  );
  dome.position.y = 17.0;
  dome.castShadow = true;
  palace.add(dome);

  // 12 Gilded Ribs sweeping across the cathedral dome
  for (let r = 0; r < 12; r++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(11.68, 0.14, 8, 24, Math.PI * 0.48), goldMat);
    rib.position.y = 17.0;
    rib.rotation.y = (r / 12) * Math.PI * 2;
    palace.add(rib);
  }

  const spireBase = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.6, 2.2, 12), goldMat);
  spireBase.position.y = 28.8;
  palace.add(spireBase);

  const spireTip = new THREE.Mesh(new THREE.ConeGeometry(1.05, 6.2, 8), goldMat);
  spireTip.position.y = 32.8;
  palace.add(spireTip);

  // --- 4. SCULPTED 6-WINGED GOLDEN THRONE OF LIGHT (NGAI VÀNG THẬT SỰ HOÀNH TRÁNG!) ---
  const throne = new THREE.Group();
  throne.position.set(0, 2.82, -4.6);

  // 3-Tier Octagonal Golden-Marble Throne Dais
  for (let t = 0; t < 3; t++) {
    const dStep = new THREE.Mesh(new THREE.CylinderGeometry(4.2 - t * 0.72, 4.5 - t * 0.72, 0.34, 8), t === 2 ? goldMat : marbleMat);
    dStep.position.y = 0.17 + t * 0.34;
    dStep.receiveShadow = true;
    dStep.castShadow = true;
    throne.add(dStep);
  }

  // Ornate Throne Pedestal & Plush Royal Velvet Cushion
  const seatFrame = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.95, 2.0), goldMat);
  seatFrame.position.set(0, 1.5, 0);
  seatFrame.castShadow = true;
  throne.add(seatFrame);

  const seatCushion = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.38, 1.65), velvetMat);
  seatCushion.position.set(0, 2.05, 0.08);
  throne.add(seatCushion);

  // Curved Sculpted Armrests with Golden Lion/Sun Finials
  [-1.25, 1.25].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.38, 1.15, 1.95), goldMat);
    arm.position.set(ax, 2.22, 0.02);
    arm.castShadow = true;
    throne.add(arm);

    const orbFinial = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 14), goldGlowMat);
    orbFinial.position.set(ax, 2.86, 0.85);
    throne.add(orbFinial);
  });

  // Towering Velvet-Inlaid Cathedral Backrest
  const backFrame = new THREE.Mesh(new THREE.BoxGeometry(2.4, 4.6, 0.42), goldMat);
  backFrame.position.set(0, 4.1, -0.82);
  backFrame.castShadow = true;
  throne.add(backFrame);

  const backVelvet = new THREE.Mesh(new THREE.BoxGeometry(1.75, 3.85, 0.46), velvetMat);
  backVelvet.position.set(0, 4.1, -0.80);
  throne.add(backVelvet);

  // Crown Pinnacle atop the Throne Backrest
  const throneCrown = new THREE.Mesh(new THREE.ConeGeometry(0.92, 1.8, 4), goldMat);
  throneCrown.rotation.y = Math.PI / 4;
  throneCrown.position.set(0, 7.15, -0.82);
  throne.add(throneCrown);

  // 6 SCULPTED GOLDEN ANGELIC SUN-WINGS radiating behind the Throne!
  [-1, 1].forEach((side) => {
    for (let w = 0; w < 3; w++) {
      const wingLen = 3.8 - w * 0.62;
      const wing = new THREE.Mesh(new THREE.ConeGeometry(0.42 - w * 0.05, wingLen, 4), goldMat);
      wing.scale.set(0.35, 1, 1.25);
      wing.position.set(side * (1.55 + w * 0.55), 5.6 - w * 0.72, -1.08);
      wing.rotation.z = -side * (0.72 + w * 0.28);
      wing.castShadow = true;
      throne.add(wing);
    }
  });

  // Glowing Celestial Sun Halo Disc Floating Right Behind the Throne!
  const throneHalo = new THREE.Mesh(new THREE.TorusGeometry(2.85, 0.11, 12, 48), goldGlowMat);
  throneHalo.position.set(0, 5.2, -1.25);
  throne.add(throneHalo);
  sunRings.push(throneHalo);

  const throneHaloGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      opacity: 0.2,
      depthWrite: false
    })
  );
  throneHaloGlow.scale.set(5.4, 5.4, 1);
  throneHaloGlow.position.set(0, 5.2, -1.3);
  throne.add(throneHaloGlow);

  palace.add(throne);

  // --- 5. COLOSSAL FLOATING GOLDEN SUN-HALO RINGS ABOVE CATHEDRAL ---
  const topY = 34.5;
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(9.8, 0.34, 14, 72), goldMat);
  ring1.position.y = topY;
  palace.add(ring1);

  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.24, 12, 56), goldGlowMat);
  ring2.position.y = topY;
  palace.add(ring2);

  const sunCore = new THREE.Mesh(new THREE.OctahedronGeometry(2.1, 2), goldGlowMat);
  sunCore.position.y = topY;
  palace.add(sunCore);

  const topSunSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      opacity: 0.24,
      depthWrite: false
    })
  );
  topSunSprite.scale.set(10.5, 10.5, 1);
  topSunSprite.position.y = topY;
  palace.add(topSunSprite);

  sunRings.push(ring1, ring2, sunCore);

  // --- 6. VOLUMETRIC GOLDEN SUN-SHAFT GOD-RAYS POURING ONTO THE THRONE ---
  const rayMat = new THREE.MeshBasicMaterial({
    color: 0xffe4a0,
    transparent: true,
    opacity: 0.032,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const mainRay = new THREE.Mesh(new THREE.ConeGeometry(7.2, 24, 24, 1, true), rayMat);
  mainRay.position.set(0, 14.5, -2.5);
  mainRay.rotation.x = 0.16;
  palace.add(mainRay);

  return { palace, sunRings, braziers };
}
