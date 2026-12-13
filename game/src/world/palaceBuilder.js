import * as THREE from 'three';
import {
  createStonePillarPBR,
  createRoyalCarpetTexture,
  createStainedGlassTexture,
  createBuildingFacadeTexture,
  createGlowSpriteTexture
} from '../graphics/textures.js';

/**
 * Builds the MONUMENTAL GRAND ROYAL PALACE OF LUMINARIA (Cung Điện Hoàng Gia Quang Minh — Thánh Đô Nguyên Tố):
 * - 106m-wide elevated Royal Marble Acropolis Terrace with twin cascading waterfalls & grand 18m ceremonial staircase
 * - Triumphant Classical Sun-Pediment Entrance Portico & Vaulted Arch
 * - Central Imperial Cathedral Keep (height 68m!) with ribbed sapphire-and-gold dome, backlit stained-glass windows,
 *   fluted colonnade, sunlit god-rays, and the 6-Winged Golden Throne of the Light Tribe
 * - Symmetrical East & West 3-Story Royal Palace Wings connected by arched flying colonnade galleries
 * - 4 Towering Corner Imperial Bell-Spires (46m tall) & Twin Courtyard Fountains
 */
export function buildLightThroneSanctuary() {
  const palace = new THREE.Group();
  const sunRings = [];
  const braziers = [];

  const pillarPBR = createStonePBRSafe();
  const carpetTex = createRoyalCarpetTexture();
  const glassTex = createStainedGlassTexture();
  const wingFacadeTex = createBuildingFacadeTexture('#efe7d6', '#bfa065', '#ffdf88');
  wingFacadeTex.wrapS = wingFacadeTex.wrapT = THREE.RepeatWrapping;
  wingFacadeTex.repeat.set(2, 1);
  const glowTex = createGlowSpriteTexture('#ffffff', '#ffe082', 'rgba(245,197,66,0)');

  const marbleMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd0, roughness: 0.42, metalness: 0.06 });
  const creamStoneMat = new THREE.MeshStandardMaterial({ color: 0xd5c9b3, roughness: 0.54, metalness: 0.05 });
  const flutedMat = new THREE.MeshStandardMaterial({
    map: pillarPBR.map,
    bumpMap: pillarPBR.bumpMap,
    bumpScale: 0.16,
    color: 0xeae2d2,
    roughness: 0.42,
    metalness: 0.08
  });
  const wingWallMat = new THREE.MeshStandardMaterial({ map: wingFacadeTex, roughness: 0.52, metalness: 0.08 });
  const royalRoofMat = new THREE.MeshStandardMaterial({ color: 0x1e4d7b, roughness: 0.34, metalness: 0.42 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe3b23c, roughness: 0.24, metalness: 0.92 });
  const goldGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffe49c,
    emissive: 0xd99b26,
    emissiveIntensity: 0.72,
    roughness: 0.22,
    metalness: 0.55
  });
  const velvetMat = new THREE.MeshStandardMaterial({ color: 0x8a1424, roughness: 0.84, metalness: 0.05 });
  const waterfallMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.35,
    roughness: 0.12,
    transparent: true,
    opacity: 0.72
  });

  function createStonePBRSafe() {
    return createStonePillarPBR();
  }

  // =========================================================================
  // 1. ELEVATED IMPERIAL MARBLE ACROPOLIS TERRACE (106m x 68m, Top Y = 3.6m)
  // =========================================================================
  const terraceMain = new THREE.Mesh(new THREE.BoxGeometry(106, 3.6, 62), marbleMat);
  terraceMain.position.set(0, 1.8, -4);
  terraceMain.receiveShadow = true;
  terraceMain.castShadow = true;
  palace.add(terraceMain);

  // Decorative gilded cornice trim framing the perimeter below top marble deck
  const terraceTrim = new THREE.Mesh(new THREE.BoxGeometry(107.2, 0.42, 63.2), goldMat);
  terraceTrim.position.set(0, 3.34, -4);
  palace.add(terraceTrim);

  // Curved Southern Royal Forecourt Balcony projecting toward the North Bridge (+Z)
  const forecourt = new THREE.Mesh(new THREE.CylinderGeometry(24, 25.5, 3.6, 36), marbleMat);
  forecourt.position.set(0, 1.8, 22);
  forecourt.receiveShadow = true;
  palace.add(forecourt);

  // Grand 16-Meter-Wide Ceremonial Staircase descending cleanly from z=+27..+41 (Local)
  const stepCount = 12;
  for (let s = 0; s < stepCount; s++) {
    const w = 15.6 + (stepCount - 1 - s) * 0.42;
    const step = new THREE.Mesh(new THREE.BoxGeometry(w, 0.32, 1.35), marbleMat);
    step.position.set(0, 0.16 + s * 0.30, 41.2 - s * 1.18);
    step.receiveShadow = true;
    step.castShadow = true;
    palace.add(step);
  }

  // Royal Crimson & Gold Carpet leading from the bottom of the Grand Stairs straight to the Golden Throne!
  const carpetStairs = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 15.2),
    new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.85 })
  );
  carpetStairs.rotation.x = -Math.PI / 2 + 0.252;
  carpetStairs.position.set(0, 1.92, 34.4);
  carpetStairs.receiveShadow = true;
  palace.add(carpetStairs);

  const carpetHall = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 34.0),
    new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.85 })
  );
  carpetHall.rotation.x = -Math.PI / 2;
  carpetHall.position.set(0, 3.64, 10.2);
  carpetHall.receiveShadow = true;
  palace.add(carpetHall);

  // Twin Stairway Balustrades, Cascading Royal Waterfalls & Eternal Flame Braziers
  [-9.8, 9.8].forEach((sideX) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.9, 15.0), marbleMat);
    rail.position.set(sideX, 2.2, 34.5);
    rail.rotation.x = 0.25;
    rail.castShadow = true;
    palace.add(rail);

    // Cascading Shimmering Royal Waterfall wall flanking both sides of the Grand Staircase!
    const fallWall = new THREE.Mesh(new THREE.BoxGeometry(6.8, 3.3, 1.4), creamStoneMat);
    fallWall.position.set(sideX + Math.sign(sideX) * 4.4, 1.65, 29.5);
    palace.add(fallWall);

    const waterSheet = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 3.2), waterfallMat);
    waterSheet.position.set(sideX + Math.sign(sideX) * 4.4, 1.7, 30.32);
    palace.add(waterSheet);

    const splashPool = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.55, 4.6), marbleMat);
    splashPool.position.set(sideX + Math.sign(sideX) * 4.4, 0.28, 32.4);
    const poolWater = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 3.8), waterfallMat);
    poolWater.rotation.x = -Math.PI / 2;
    poolWater.position.set(sideX + Math.sign(sideX) * 4.4, 0.58, 32.4);
    palace.add(splashPool, poolWater);

    // Eternal Golden Flame Braziers at foot & top of stairs
    [41.5, 27.2].forEach((bz, bi) => {
      const baseY = bi === 0 ? 1.4 : 4.6;
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.88, 2.4, 10), creamStoneMat);
      stand.position.set(sideX, baseY, bz);
      stand.castShadow = true;
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.55, 0.6, 12), goldMat);
      bowl.position.set(sideX, baseY + 1.42, bz);
      const flame = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 1), goldGlowMat);
      flame.scale.set(0.85, 1.55, 0.85);
      flame.position.set(sideX, baseY + 2.1, bz);
      palace.add(stand, bowl, flame);
      braziers.push(flame);
    });
  });

  // =========================================================================
  // 2. TRIUMPHANT CLASSICAL GRAND ENTRANCE PORTICO (Front Facade z = +18)
  // =========================================================================
  const portico = new THREE.Group();
  portico.position.set(0, 3.6, 17.5);
  [-11.5, -7.2, -3.8, 3.8, 7.2, 11.5].forEach((cx) => {
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.2, 1.9), creamStoneMat);
    plinth.position.set(cx, 0.6, 0);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.82, 15.2, 16), flutedMat);
    col.position.set(cx, 8.8, 0);
    col.castShadow = true;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 0.72, 1.0, 12), goldMat);
    cap.position.set(cx, 16.8, 0);
    portico.add(plinth, col, cap);
  });

  // Entablature Beam & Classical Sun-Emblem Triangular Pediment
  const entablature = new THREE.Mesh(new THREE.BoxGeometry(27.0, 2.4, 4.2), marbleMat);
  entablature.position.set(0, 18.4, 0);
  entablature.castShadow = true;
  portico.add(entablature);

  const pedShape = new THREE.Shape();
  pedShape.moveTo(-14.2, 0);
  pedShape.lineTo(14.2, 0);
  pedShape.lineTo(0, 6.2);
  pedShape.closePath();
  const pediment = new THREE.Mesh(
    new THREE.ExtrudeGeometry(pedShape, { depth: 3.4, bevelEnabled: true, bevelThickness: 0.25, bevelSize: 0.25 }),
    marbleMat
  );
  pediment.position.set(0, 19.6, -1.7);
  pediment.castShadow = true;
  portico.add(pediment);

  // Glowing Golden Sun Crest embossed right in the center of the Palace Pediment!
  const pedSun = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.22, 10, 32), goldGlowMat);
  pedSun.position.set(0, 22.1, 2.05);
  const pedCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 1), goldGlowMat);
  pedCore.position.set(0, 22.1, 2.05);
  portico.add(pedSun, pedCore);
  palace.add(portico);

  // =========================================================================
  // 3. CENTRAL IMPERIAL THRONE CATHEDRAL KEEP (Height 68m — Visible Across Entire Capital!)
  // =========================================================================
  const keepCenterZ = -4.0;
  const colR = 17.5;
  const pillarCount = 12;

  for (let i = 0; i < pillarCount; i++) {
    const ang = (i / pillarCount) * Math.PI * 2 + Math.PI / 12;
    const px = Math.sin(ang) * colR;
    const pz = keepCenterZ + Math.cos(ang) * colR;

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.3, 2.1), creamStoneMat);
    plinth.position.set(px, 4.25, pz);
    plinth.rotation.y = ang;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.92, 17.5, 16), flutedMat);
    shaft.position.set(px, 13.6, pz);
    shaft.castShadow = true;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 0.82, 1.1, 12), goldMat);
    cap.position.set(px, 22.8, pz);
    palace.add(plinth, shaft, cap);

    const nextAng = ((i + 1) / pillarCount) * Math.PI * 2 + Math.PI / 12;
    const midAng = (ang + nextAng) / 2;
    const midX = Math.sin(midAng) * colR;
    const midZ = keepCenterZ + Math.cos(midAng) * colR;

    const arch = new THREE.Mesh(new THREE.TorusGeometry(4.5, 0.34, 10, 24, Math.PI), goldMat);
    arch.position.set(midX, 22.5, midZ);
    arch.rotation.y = midAng;
    palace.add(arch);

    // Grand Backlit 5-Element Stained-Glass Cathedral Walls along back & sides (keep South entrance wide open!)
    if (Math.cos(midAng) < 0.45) {
      const winWall = new THREE.Mesh(new THREE.BoxGeometry(7.8, 15.8, 0.85), marbleMat);
      winWall.position.set(midX * 1.03, 12.2, keepCenterZ + Math.cos(midAng) * colR * 1.03);
      winWall.rotation.y = midAng;
      winWall.castShadow = true;
      palace.add(winWall);

      const glassPane = new THREE.Mesh(
        new THREE.PlaneGeometry(5.6, 12.6),
        new THREE.MeshStandardMaterial({
          map: glassTex,
          emissiveMap: glassTex,
          emissive: new THREE.Color(0xffe4a0),
          emissiveIntensity: 0.44,
          roughness: 0.2,
          side: THREE.DoubleSide
        })
      );
      glassPane.position.set(midX * 0.99, 12.2, keepCenterZ + Math.cos(midAng) * colR * 0.99);
      glassPane.rotation.y = midAng;
      palace.add(glassPane);
    }
  }

  // Cathedral Upper Drum, Sapphire-and-Gold Ribbed Imperial Dome & Towering 68m Sun Spire!
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(19.2, 18.8, 5.2, 36), marbleMat);
  drum.position.set(0, 26.2, keepCenterZ);
  drum.castShadow = true;
  palace.add(drum);

  const drumGold = new THREE.Mesh(new THREE.TorusGeometry(19.3, 0.38, 12, 64), goldMat);
  drumGold.rotation.x = Math.PI / 2;
  drumGold.position.set(0, 28.8, keepCenterZ);
  palace.add(drumGold);

  // Upper Clerestory Glowing Windows ring around Dome Drum
  for (let w = 0; w < 16; w++) {
    const a = (w / 16) * Math.PI * 2;
    const pane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 3.2),
      new THREE.MeshBasicMaterial({ color: 0xffebb3, side: THREE.DoubleSide })
    );
    pane.position.set(Math.sin(a) * 19.25, 26.2, keepCenterZ + Math.cos(a) * 19.25);
    pane.rotation.y = a;
    palace.add(pane);
  }

  const grandDome = new THREE.Mesh(
    new THREE.SphereGeometry(18.0, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.5),
    royalRoofMat
  );
  grandDome.position.set(0, 28.6, keepCenterZ);
  grandDome.castShadow = true;
  palace.add(grandDome);

  // 16 Gilded Cathedral Dome Ribs
  for (let r = 0; r < 16; r++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(18.12, 0.22, 8, 28, Math.PI * 0.5), goldMat);
    rib.position.set(0, 28.6, keepCenterZ);
    rib.rotation.y = (r / 16) * Math.PI * 2;
    palace.add(rib);
  }

  // Lantern Cupola + Tall Golden Spire reaching Y = 64m!
  const cupola = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 4.2, 5.5, 16), marbleMat);
  cupola.position.set(0, 48.2, keepCenterZ);
  const cupolaCap = new THREE.Mesh(new THREE.SphereGeometry(3.3, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), goldMat);
  cupolaCap.position.set(0, 50.9, keepCenterZ);
  const mainSpire = new THREE.Mesh(new THREE.ConeGeometry(1.5, 11.5, 10), goldMat);
  mainSpire.position.set(0, 59.0, keepCenterZ);
  palace.add(cupola, cupolaCap, mainSpire);

  // =========================================================================
  // 4. EAST & WEST 3-STORY ROYAL PALACE WINGS + 4 CORNER BELL-SPIRES (46m Tall!)
  // =========================================================================
  [-1, 1].forEach((side) => {
    // Connecting Arched Royal Colonnade Gallery between Central Keep and Wing
    const gallery = new THREE.Mesh(new THREE.BoxGeometry(16, 12.5, 12), wingWallMat);
    gallery.position.set(side * 24.5, 9.8, -5);
    gallery.castShadow = true;
    const galRoof = new THREE.Mesh(new THREE.BoxGeometry(16.8, 2.2, 13.0), royalRoofMat);
    galRoof.position.set(side * 24.5, 17.1, -5);
    const galGold = new THREE.Mesh(new THREE.BoxGeometry(17.2, 0.35, 13.4), goldMat);
    galGold.position.set(side * 24.5, 16.0, -5);
    palace.add(gallery, galRoof, galGold);

    // Grand 3-Story Royal Palace Wing Pavilion (x = ±40m)
    const wingBody = new THREE.Mesh(new THREE.BoxGeometry(20, 17.5, 34), wingWallMat);
    wingBody.position.set(side * 41, 12.35, -3);
    wingBody.castShadow = true;
    wingBody.receiveShadow = true;
    palace.add(wingBody);

    // Ornate Mansard Royal Sapphire Roof snugly crowning the 20m x 34m wing pavilion
    const wingRoof = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 13.8, 7.2, 4), royalRoofMat);
    wingRoof.rotation.y = Math.PI / 4;
    wingRoof.scale.set(1.0, 1.0, 1.38);
    wingRoof.position.set(side * 41, 24.6, -3);
    wingRoof.castShadow = true;
    palace.add(wingRoof);

    const wingDome = new THREE.Mesh(new THREE.SphereGeometry(5.6, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), goldMat);
    wingDome.position.set(side * 41, 28.4, -3);
    const wingFinial = new THREE.Mesh(new THREE.ConeGeometry(0.75, 5.8, 8), goldMat);
    wingFinial.position.set(side * 41, 36.2, -3);
    palace.add(wingDome, wingFinial);

    // 2 Tall Corner Royal Bell-Spires per Wing (4 Total Towers framing the Palace!)
    [13.5, -19.5].forEach((tz) => {
      const tx = side * 49.5;
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 4.1, 28, 12), marbleMat);
      tower.position.set(tx, 17.6, tz);
      tower.castShadow = true;
      const towerTrim = new THREE.Mesh(new THREE.TorusGeometry(3.7, 0.25, 8, 24), goldMat);
      towerTrim.rotation.x = Math.PI / 2;
      towerTrim.position.set(tx, 31.4, tz);
      const towerCone = new THREE.Mesh(new THREE.ConeGeometry(3.8, 12.5, 12), royalRoofMat);
      towerCone.position.set(tx, 37.8, tz);
      const towerTip = new THREE.Mesh(new THREE.ConeGeometry(0.48, 4.5, 8), goldMat);
      towerTip.position.set(tx, 46.0, tz);
      palace.add(tower, towerTrim, towerCone, towerTip);
    });

    // Twin Royal Courtyard Fountains flanking the South Forecourt
    const ftn = new THREE.Group();
    ftn.position.set(side * 34, 3.6, 19.5);
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 5.0, 0.9, 24), marbleMat);
    basin.position.y = 0.45;
    const fWater = new THREE.Mesh(new THREE.CircleGeometry(4.0, 24), waterfallMat);
    fWater.rotation.x = -Math.PI / 2;
    fWater.position.y = 0.85;
    const tier = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.2, 3.8, 12), goldMat);
    tier.position.y = 2.0;
    ftn.add(basin, fWater, tier);
    palace.add(ftn);
  });

  // =========================================================================
  // 5. SCULPTED 6-WINGED GOLDEN THRONE OF LIGHT INSIDE THE GRAND THRONE HALL!
  // =========================================================================
  const throne = new THREE.Group();
  throne.position.set(0, 3.62, -9.2);

  for (let t = 0; t < 3; t++) {
    const dStep = new THREE.Mesh(new THREE.CylinderGeometry(5.2 - t * 0.85, 5.6 - t * 0.85, 0.38, 8), t === 2 ? goldMat : marbleMat);
    dStep.position.y = 0.19 + t * 0.38;
    dStep.receiveShadow = true;
    dStep.castShadow = true;
    throne.add(dStep);
  }

  const seatFrame = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.1, 2.2), goldMat);
  seatFrame.position.set(0, 1.65, 0);
  seatFrame.castShadow = true;
  const seatCushion = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.42, 1.8), velvetMat);
  seatCushion.position.set(0, 2.28, 0.08);
  throne.add(seatFrame, seatCushion);

  [-1.45, 1.45].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.3, 2.15), goldMat);
    arm.position.set(ax, 2.48, 0.02);
    const orbFinial = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 14), goldGlowMat);
    orbFinial.position.set(ax, 3.22, 0.92);
    throne.add(arm, orbFinial);
  });

  const backFrame = new THREE.Mesh(new THREE.BoxGeometry(2.8, 5.4, 0.48), goldMat);
  backFrame.position.set(0, 4.65, -0.9);
  backFrame.castShadow = true;
  const backVelvet = new THREE.Mesh(new THREE.BoxGeometry(2.05, 4.5, 0.52), velvetMat);
  backVelvet.position.set(0, 4.65, -0.88);
  const throneCrown = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.1, 4), goldMat);
  throneCrown.rotation.y = Math.PI / 4;
  throneCrown.position.set(0, 8.2, -0.9);
  throne.add(backFrame, backVelvet, throneCrown);

  // 6 Sculpted Golden Angelic Sun-Wings radiating behind the Throne!
  [-1, 1].forEach((side) => {
    for (let w = 0; w < 3; w++) {
      const wingLen = 4.6 - w * 0.72;
      const wing = new THREE.Mesh(new THREE.ConeGeometry(0.48 - w * 0.06, wingLen, 4), goldMat);
      wing.scale.set(0.35, 1, 1.25);
      wing.position.set(side * (1.85 + w * 0.68), 6.4 - w * 0.85, -1.2);
      wing.rotation.z = -side * (0.72 + w * 0.28);
      wing.castShadow = true;
      throne.add(wing);
    }
  });

  const throneHalo = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.14, 12, 48), goldGlowMat);
  throneHalo.position.set(0, 5.8, -1.45);
  throne.add(throneHalo);
  sunRings.push(throneHalo);

  const throneHaloGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glowTex, transparent: true, blending: THREE.AdditiveBlending, opacity: 0.22, depthWrite: false })
  );
  throneHaloGlow.scale.set(6.5, 6.5, 1);
  throneHaloGlow.position.set(0, 5.8, -1.5);
  throne.add(throneHaloGlow);

  palace.add(throne);

  // =========================================================================
  // 6. COLOSSAL FLOATING CELESTIAL SUN-HALO RINGS CROWNED ABOVE THE 68m SPIRE!
  // =========================================================================
  const topY = 63.0;
  [
    { r: 8.2, tube: 0.28, rotX: 0.35 },
    { r: 6.2, tube: 0.22, rotX: -0.5 },
    { r: 4.2, tube: 0.18, rotX: 0.8 }
  ].forEach((cfg) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(cfg.r, cfg.tube, 12, 56), goldGlowMat);
    ring.position.set(0, topY, keepCenterZ);
    ring.rotation.x = cfg.rotX;
    palace.add(ring);
    sunRings.push(ring);
  });

  // Soft sunlit volumetric god-ray cone illuminating the Throne inside the Cathedral
  const godRay = new THREE.Mesh(
    new THREE.ConeGeometry(8.5, 24, 24, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xffe9a8,
      transparent: true,
      opacity: 0.06,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  godRay.position.set(0, 15.5, -8.0);
  palace.add(godRay);

  return { palace, sunRings, braziers };
}
