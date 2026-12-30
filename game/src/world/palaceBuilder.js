import { royalCourt } from './royalCourt.js';
import { palaceArcades } from './sanctumDetails.js';
import * as THREE from 'three';
import {
  createStonePillarPBR,
  createRoyalCarpetTexture,
  createStainedGlassTexture,
  createGlowSpriteTexture
} from '../graphics/textures.js';
import {
  createInteriorTileTexture,
  createWoodFloorTexture,
  createRoomSignTexture
} from '../graphics/animeShaders.js';
import { createLocalPhysicsCollector } from './physics3D.js';

/**
 * Builds the MONUMENTAL WALKABLE 20-ROOM GRAND ROYAL PALACE OF LUMINARIA
 * (Hoàng Cung Quang Minh — Thánh Đô Nguyên Tố):
 *
 * - Monumental Triumphal Palace Gate (Cổng Hoàng Cung) with twin towers, gilded arch & guardian statues
 * - 128m-wide × 52m-deep Elevated Royal Marble Acropolis with Grand Staircase & Twin Waterfalls
 * - Central Imperial Throne Cathedral (Chánh Điện Ngai Vàng) topped by a 72m Sapphire-and-Gold Dome
 * - Twin Grand Marble Interior Staircases ascending to the 2nd Floor Mezzanine Overlook & Royal Galleries
 * - ALL 20 NAMED, DISTINCTLY FURNISHED, 100% WALKABLE ROYAL ROOMS with solid 3D walls, doorways,
 *   ceilings, glowing gilded room plaques, chandeliers & interactive highlights!
 */
export function buildLightThroneSanctuary() {
  const palace = new THREE.Group();
  const sunRings = [];
  const braziers = [];
  const interactablesLocal = [];
  const phys = createLocalPhysicsCollector();

  const pillarPBR = createStonePillarPBR();
  const carpetTex = createRoyalCarpetTexture();
  const glassTex = createStainedGlassTexture();
  const marbleTileTex = createInteriorTileTexture('#efe8da', '#c9bca2', '#e0b341');
  marbleTileTex.repeat.set(16, 8);
  const parquetTex = createWoodFloorTexture('#8a5a32', '#523218');
  parquetTex.repeat.set(12, 8);
  const glowTex = createGlowSpriteTexture('#ffffff', '#ffe082', 'rgba(245,197,66,0)');

  const marbleMat = new THREE.MeshStandardMaterial({ color: 0xeae3d5, roughness: 0.42, metalness: 0.06 });
  const interiorWallMat = new THREE.MeshStandardMaterial({ color: 0xf4eee2, roughness: 0.62, metalness: 0.04 });
  const creamStoneMat = new THREE.MeshStandardMaterial({ color: 0xd8ccb6, roughness: 0.52, metalness: 0.05 });
  const floorTileMat = new THREE.MeshStandardMaterial({ map: marbleTileTex, roughness: 0.36, metalness: 0.08 });
  const parquetMat = new THREE.MeshStandardMaterial({ map: parquetTex, roughness: 0.56, metalness: 0.05 });
  const flutedMat = new THREE.MeshStandardMaterial({
    map: pillarPBR.map, bumpMap: pillarPBR.bumpMap, bumpScale: 0.16,
    color: 0xeee6d6, roughness: 0.42, metalness: 0.08
  });
  const wingWallMat = new THREE.MeshStandardMaterial({ color: 0xd7c6af, roughness: 0.52, metalness: 0.08 });
  const royalRoofMat = new THREE.MeshStandardMaterial({ color: 0x1d4b7a, roughness: 0.34, metalness: 0.42 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe5b53d, roughness: 0.22, metalness: 0.92 });
  const goldGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffe8a3, emissive: 0xd99b26, emissiveIntensity: 0.85, roughness: 0.2, metalness: 0.5
  });
  const velvetMat = new THREE.MeshStandardMaterial({ color: 0x8e1626, roughness: 0.82, metalness: 0.05 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x5c361d, roughness: 0.68 });
  const lightWoodMat = new THREE.MeshStandardMaterial({ color: 0x99693d, roughness: 0.65 });
  const silkBlueMat = new THREE.MeshStandardMaterial({ color: 0x26598f, roughness: 0.6 });
  const silkRoseMat = new THREE.MeshStandardMaterial({ color: 0xc25478, roughness: 0.6 });
  const silkEmeraldMat = new THREE.MeshStandardMaterial({ color: 0x1f7a55, roughness: 0.6 });
  const crystalCyanMat = new THREE.MeshPhysicalMaterial({
    color: 0x7dd3fc, emissive: 0x0ea5e9, emissiveIntensity: 0.6, roughness: 0.1, clearcoat: 1.0, transparent: true, opacity: 0.82
  });
  const glassDisplayMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe, roughness: 0.06, metalness: 0.05, transparent: true, opacity: 0.34, clearcoat: 1.0
  });

  // Helper: add a solid 3D wall mesh AND register its exact physics AABB!
  const addSolidWall = (x0, x1, y0, y1, z0, z1, mat = interiorWallMat, blockCam = true) => {
    const w = Math.abs(x1 - x0);
    const h = Math.abs(y1 - y0);
    const d = Math.abs(z1 - z0);
    if (w < 0.02 || h < 0.02 || d < 0.02) return;
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    const cz = (z0 + z1) / 2;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(cx, cy, cz);
    mesh.receiveShadow = true;
    palace.add(mesh);
    phys.addBox(x0, x1, y0, y1, z0, z1, { blockCam });
  };

  // Helper: add a wall along X with a centered arched doorway opening!
  const addWallWithDoorX = (x0, x1, zCenter, y0, y1, doorWidth = 4.6, doorHeight = 4.6, mat = interiorWallMat, thickness = 0.65) => {
    const mid = (x0 + x1) / 2;
    const d0 = mid - doorWidth / 2;
    const d1 = mid + doorWidth / 2;
    const z0 = zCenter - thickness / 2;
    const z1 = zCenter + thickness / 2;
    if (d0 > x0 + 0.1) addSolidWall(x0, d0, y0, y1, z0, z1, mat);
    if (x1 > d1 + 0.1) addSolidWall(d1, x1, y0, y1, z0, z1, mat);
    // Transom lintel above doorway
    if (y1 > y0 + doorHeight + 0.1) {
      addSolidWall(d0, d1, y0 + doorHeight, y1, z0, z1, mat);
    }
    // Gilded door frame trim!
    const topTrim = new THREE.Mesh(new THREE.BoxGeometry(doorWidth + 0.5, 0.28, thickness + 0.22), goldMat);
    topTrim.position.set(mid, y0 + doorHeight, zCenter);
    [-1, 1].forEach((s) => {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.24, doorHeight, thickness + 0.18), goldMat);
      jamb.position.set(mid + s * (doorWidth / 2 + 0.12), y0 + doorHeight / 2, zCenter);
      palace.add(jamb);
    });
    palace.add(topTrim);
  };

  // Helper: floating golden chandelier inside a room
  const addChandelier = (cx, ceilY, cz, accent = 0xffe49c) => {
    const ch = new THREE.Group();
    ch.position.set(cx, ceilY - 1.05, cz);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.1, 8), goldMat);
    rod.position.y = 0.55;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.07, 8, 22), goldMat);
    ring.rotation.x = Math.PI / 2;
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 1),
      new THREE.MeshBasicMaterial({ color: accent })
    );
    core.position.y = -0.1;
    ch.add(rod, ring, core);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), new THREE.MeshBasicMaterial({ color: accent }));
      bulb.position.set(Math.cos(a) * 1.15, 0.16, Math.sin(a) * 1.15);
      ch.add(bulb);
    }
    palace.add(ch);
  };

  // Helper: Gilded Room Nameplate Plaque mounted above every doorway!
  const addRoomPlaque = (x, y, z, facingSouth, title, subtitle) => {
    const tex = createRoomSignTexture(title, subtitle, '#f5c542');
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 1.05),
      new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
    );
    sign.position.set(x, y, z + (facingSouth ? 0.48 : -0.48));
    if (!facingSouth) sign.rotation.y = Math.PI;
    palace.add(sign);
  };

  // Helper: ornate furniture builder with optional solid collider
  const addPropBox = (cx, baseY, cz, w, h, d, mat, solid = true) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(cx, baseY + h / 2, cz);
    m.receiveShadow = true;
    palace.add(m);
    if (solid) phys.addBoxCenter(cx, baseY + h / 2, cz, w, h, d, { blockCam: false });
    return m;
  };

  // =========================================================================
  // 1. MONUMENTAL TRIUMPHAL PALACE GATE (CỔNG HOÀNG CUNG QUANG MINH, z = +54)
  // =========================================================================
  const gateZ = 54;
  // Twin Monumental Marble & Gold Gate Towers flanking the 11m-wide open Triumphal Arch!
  [-11.5, 11.5].forEach((tx) => {
    const tower = new THREE.Mesh(new THREE.BoxGeometry(7.2, 16.5, 7.2), marbleMat);
    tower.position.set(tx, 8.25, gateZ);
    tower.castShadow = true;
    tower.receiveShadow = true;
    const trim = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.65, 7.8), goldMat);
    trim.position.set(tx, 16.6, gateZ);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(5.2, 7.5, 4), royalRoofMat);
    roof.rotation.y = Math.PI / 4;
    roof.position.set(tx, 20.6, gateZ);
    const finial = new THREE.Mesh(new THREE.ConeGeometry(0.45, 3.2, 8), goldMat);
    finial.position.set(tx, 25.8, gateZ);
    palace.add(tower, trim, roof, finial);
    phys.addBoxCenter(tx, 8.25, gateZ, 7.2, 16.5, 7.2);

    // Sculpted Golden Winged Sun Guardian Lion Statue on Pedestal before each Gate Tower
    const ped = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.0, 3.2), creamStoneMat);
    ped.position.set(tx * 0.72, 1.0, gateZ + 5.2);
    const lionBody = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 2.2), goldMat);
    lionBody.position.set(tx * 0.72, 2.7, gateZ + 5.2);
    const lionHead = new THREE.Mesh(new THREE.SphereGeometry(0.75, 14, 12), goldMat);
    lionHead.position.set(tx * 0.72, 3.65, gateZ + 6.0);
    palace.add(ped, lionBody, lionHead);
    phys.addBoxCenter(tx * 0.72, 2.0, gateZ + 5.2, 2.6, 4.2, 3.2);

    // Swung-Open Ornate Wrought-Gold Royal Gate Leaf!
    const gateLeaf = new THREE.Mesh(new THREE.BoxGeometry(4.4, 7.6, 0.35), goldMat);
    gateLeaf.position.set(tx - Math.sign(tx) * 4.4, 3.8, gateZ - 2.2);
    gateLeaf.rotation.y = Math.sign(tx) * 1.15;
    palace.add(gateLeaf);
  });

  // Towering Triumphal Gate Archway & Glowing Sun Crown spanning over open x ∈ [-7.5, +7.5]
  const gateBridge = new THREE.Mesh(new THREE.BoxGeometry(16.5, 3.8, 6.2), marbleMat);
  gateBridge.position.set(0, 12.8, gateZ);
  gateBridge.castShadow = true;
  const gateArch = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.55, 10, 32, Math.PI), goldMat);
  gateArch.position.set(0, 5.2, gateZ + 2.8);
  const gateCrest = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.28, 10, 32), goldGlowMat);
  gateCrest.position.set(0, 16.5, gateZ + 2.5);
  const gateBannerSign = new THREE.Mesh(
    new THREE.PlaneGeometry(11.0, 2.4),
    new THREE.MeshBasicMaterial({
      map: createRoomSignTexture('HOÀNG CUNG QUANG MINH', 'Cổng Chính Điện • 20 Phòng Hoàng Gia', '#f5c542'),
      side: THREE.DoubleSide
    })
  );
  gateBannerSign.position.set(0, 12.8, gateZ + 3.22);
  palace.add(gateBridge, gateArch, gateCrest, gateBannerSign);

  // Courtyard Perimeter Wall connecting Gate Towers to Palace Terrace flanks (solid!)
  [-1, 1].forEach((side) => {
    addSolidWall(side * 15, side * 56, 0, 5.5, gateZ - 0.8, gateZ + 0.8, marbleMat);
    addSolidWall(side * 55.2, side * 56.8, 0, 5.5, 24, gateZ, marbleMat);
  });

  // Crimson Ceremonial Carpet from Gate through Forecourt right up the Grand Stairs!
  const gateCarpet = new THREE.Mesh(
    new THREE.PlaneGeometry(6.4, 24),
    new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.85 })
  );
  gateCarpet.rotation.x = -Math.PI / 2;
  gateCarpet.position.set(0, 0.04, 46);
  gateCarpet.receiveShadow = true;
  palace.add(gateCarpet);

  // =========================================================================
  // 2. ELEVATED 128m × 52m ROYAL ACROPOLIS TERRACE & GRAND STAIRCASE (F1 = 3.6m)
  // =========================================================================
  const F1 = 3.6;
  const F2 = 11.4;
  const ROOF_Y = 18.8;
  palaceArcades(palace, [F1, F2, ROOF_Y], glassTex, marbleMat, royalRoofMat, goldMat);

  const terraceBase = new THREE.Mesh(new THREE.BoxGeometry(128, F1, 50), marbleMat);
  terraceBase.position.set(0, F1 / 2, 0);
  terraceBase.receiveShadow = true;
  palace.add(terraceBase);

  const terraceFloor = new THREE.Mesh(new THREE.PlaneGeometry(127.4, 49.4), floorTileMat);
  terraceFloor.rotation.x = -Math.PI / 2;
  terraceFloor.position.set(0, F1 + 0.02, 0);
  terraceFloor.receiveShadow = true;
  palace.add(terraceFloor);

  const terraceTrim = new THREE.Mesh(new THREE.BoxGeometry(129.2, 0.45, 51.2), goldMat);
  terraceTrim.position.set(0, F1 - 0.24, 0);
  palace.add(terraceTrim);

  // Solid base terrace collision (prevents walking under the terrace from outside!) + Walkable F1 Floor!
  phys.addBox(-64, 64, 0, F1 - 0.25, -25, 25, { blockCam: false });
  phys.addFloor(-64, 64, -25, 25, F1, 0.45);

  // Grand 16m-Wide Ceremonial South Staircase: z = 36 (Y=0) ascending North to z = 25 (Y=3.6)!
  const stepCount = 12;
  for (let s = 0; s < stepCount; s++) {
    const w = 16.0 + (stepCount - 1 - s) * 0.36;
    const step = new THREE.Mesh(new THREE.BoxGeometry(w, 0.32, 1.05), marbleMat);
    step.position.set(0, 0.16 + s * (F1 / stepCount), 35.6 - s * (10.6 / stepCount));
    step.receiveShadow = true;
    palace.add(step);
  }
  // Smooth walkable ramp matching the Grand Staircase!
  phys.addRamp(-8.2, 8.2, 24.8, 36.2, 'z', 36.0, 25.0, 0, F1);

  const carpetStairs = new THREE.Mesh(
    new THREE.PlaneGeometry(6.0, 12.2),
    new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.85 })
  );
  carpetStairs.rotation.x = -Math.PI / 2 + 0.31;
  carpetStairs.position.set(0, F1 * 0.52, 30.5);
  palace.add(carpetStairs);

  // Twin Cascading Royal Waterfalls & Eternal Flame Braziers flanking the Grand Staircase!
  [-1, 1].forEach((side) => {
    addSolidWall(side * 8.4, side * 9.5, 0, F1 + 1.1, 25.0, 36.0, marbleMat, false);
    const fallWall = new THREE.Mesh(new THREE.BoxGeometry(9.0, 3.4, 1.4), creamStoneMat);
    fallWall.position.set(side * 14.2, 1.7, 25.6);
    const waterSheet = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 3.3), crystalCyanMat);
    waterSheet.position.set(side * 14.2, 1.7, 26.4);
    const pool = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.6, 5.2), marbleMat);
    pool.position.set(side * 14.2, 0.3, 28.8);
    const poolWater = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 4.4), crystalCyanMat);
    poolWater.rotation.x = -Math.PI / 2;
    poolWater.position.set(side * 14.2, 0.62, 28.8);
    palace.add(fallWall, waterSheet, pool, poolWater);

    [36.2, 25.2].forEach((bz, bi) => {
      const by = bi === 0 ? 1.2 : F1 + 1.0;
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.78, 2.2, 10), creamStoneMat);
      stand.position.set(side * 9.1, by, bz);
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.48, 0.55, 12), goldMat);
      bowl.position.set(side * 9.1, by + 1.35, bz);
      const flame = new THREE.Mesh(new THREE.OctahedronGeometry(0.5, 1), goldGlowMat);
      flame.scale.set(0.85, 1.55, 0.85);
      flame.position.set(side * 9.1, by + 2.0, bz);
      palace.add(stand, bowl, flame);
      braziers.push(flame);
    });
  });

  // =========================================================================
  // 3. CENTRAL GRAND THRONE HALL (CHÁNH ĐIỆN NGAI VÀNG, x ∈ [-16, 16], z ∈ [-24, 24])
  // =========================================================================
  phys.addRoomZone({
    minX: -16, maxX: 16, minY: F1, maxY: ROOF_Y, minZ: -24, maxZ: 24,
    building: 'Hoàng Cung Quang Minh', floor: 'Chánh Điện', room: 'Chánh Điện Ngai Vàng (Điện Quang Minh)'
  });

  // Crimson Carpet down the entire Chánh Điện to the Golden Throne!
  const hallCarpet = new THREE.Mesh(
    new THREE.PlaneGeometry(6.2, 38.0),
    new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.84 })
  );
  hallCarpet.rotation.x = -Math.PI / 2;
  hallCarpet.position.set(0, F1 + 0.05, 5.0);
  palace.add(hallCarpet);

  // Classical Entrance Portico Columns & Triangular Sun Pediment at z = +24
  [-12.5, -8.5, 8.5, 12.5].forEach((cx) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.9, 15.6, 16), flutedMat);
    col.position.set(cx, F1 + 7.8, 24.4);
    col.castShadow = true;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 0.8, 1.0, 12), goldMat);
    cap.position.set(cx, F1 + 15.8, 24.4);
    palace.add(col, cap);
    phys.addCylinder(cx, 24.4, 0.95, F1, F1 + 16);
  });

  const pedShape = new THREE.Shape();
  pedShape.moveTo(-16.5, 0);
  pedShape.lineTo(16.5, 0);
  pedShape.lineTo(0, 6.8);
  pedShape.closePath();
  const pediment = new THREE.Mesh(
    new THREE.ExtrudeGeometry(pedShape, { depth: 3.6, bevelEnabled: true, bevelThickness: 0.25, bevelSize: 0.25 }),
    marbleMat
  );
  pediment.position.set(0, ROOF_Y + 0.8, 22.8);
  const pedSun = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.24, 10, 32), goldGlowMat);
  pedSun.position.set(0, ROOF_Y + 3.6, 26.8);
  palace.add(pediment, pedSun);

  // Interior Fluted Colonnade lining Chánh Điện + Backlit Stained Glass North Apse Wall (solid!)
  addSolidWall(-16.5, 16.5, F1, ROOF_Y, -25.0, -23.8, marbleMat);
  [-11, -5.5, 0, 5.5, 11].forEach((gx) => {
    const pane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 12.2),
      new THREE.MeshStandardMaterial({
        map: glassTex, emissiveMap: glassTex, emissive: new THREE.Color(0xffe4a0),
        emissiveIntensity: 0.55, roughness: 0.2, side: THREE.DoubleSide
      })
    );
    pane.position.set(gx, F1 + 7.6, -23.6);
    palace.add(pane);
  });
  [-12.2, 12.2].forEach((cx) => {
    [-16, -8, 8, 16].forEach((cz) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.74, 15.0, 14), flutedMat);
      col.position.set(cx, F1 + 7.5, cz);
      palace.add(col);
      phys.addCylinder(cx, cz, 0.82, F1, ROOF_Y);
    });
  });

  // South outer front wall flanking open 14m Throne Hall Entrance!
  addSolidWall(-24, -7.2, F1, ROOF_Y, 23.6, 24.8, marbleMat);
  addSolidWall(7.2, 24, F1, ROOF_Y, 23.6, 24.8, marbleMat);
  addSolidWall(-7.2, 7.2, F1 + 8.5, ROOF_Y, 23.6, 24.8, marbleMat);

  // SCULPTED 6-WINGED GOLDEN THRONE OF LIGHT at (0, F1, -15.5)
  const throne = new THREE.Group();
  throne.position.set(0, F1, -15.5);
  for (let t = 0; t < 3; t++) {
    const dStep = new THREE.Mesh(new THREE.CylinderGeometry(5.5 - t * 0.85, 5.9 - t * 0.85, 0.36, 8), t === 2 ? goldMat : marbleMat);
    dStep.position.y = 0.18 + t * 0.36;
    throne.add(dStep);
  }
  const seatFrame = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.15, 2.3), goldMat);
  seatFrame.position.set(0, 1.65, 0);
  const seatCushion = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.45, 1.85), velvetMat);
  seatCushion.position.set(0, 2.3, 0.08);
  const backFrame = new THREE.Mesh(new THREE.BoxGeometry(2.9, 5.6, 0.5), goldMat);
  backFrame.position.set(0, 4.75, -0.92);
  const backVelvet = new THREE.Mesh(new THREE.BoxGeometry(2.15, 4.6, 0.54), velvetMat);
  backVelvet.position.set(0, 4.75, -0.9);
  const throneCrown = new THREE.Mesh(new THREE.ConeGeometry(1.15, 2.2, 4), goldMat);
  throneCrown.rotation.y = Math.PI / 4;
  throneCrown.position.set(0, 8.4, -0.92);
  throne.add(seatFrame, seatCushion, backFrame, backVelvet, throneCrown);
  [-1, 1].forEach((side) => {
    for (let w = 0; w < 3; w++) {
      const wing = new THREE.Mesh(new THREE.ConeGeometry(0.5 - w * 0.06, 4.8 - w * 0.72, 4), goldMat);
      wing.scale.set(0.35, 1, 1.25);
      wing.position.set(side * (1.9 + w * 0.7), 6.5 - w * 0.85, -1.22);
      wing.rotation.z = -side * (0.72 + w * 0.28);
      throne.add(wing);
    }
  });
  const throneHalo = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.15, 12, 48), goldGlowMat);
  throneHalo.position.set(0, 6.0, -1.5);
  throne.add(throneHalo);
  sunRings.push(throneHalo);
  const throneHaloGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glowTex, transparent: true, blending: THREE.AdditiveBlending, opacity: 0.24, depthWrite: false })
  );
  throneHaloGlow.scale.set(6.8, 6.8, 1);
  throneHaloGlow.position.set(0, 6.0, -1.55);
  throne.add(throneHaloGlow);
  palace.add(throne);
  phys.addBoxCenter(0, F1 + 2.5, -15.5, 4.2, 5.0, 3.6, { blockCam: false });

  // =========================================================================
  // 4. TWIN GRAND INTERIOR STAIRCASES (Floor 1 -> Floor 2) & MEZZANINE BRIDGE!
  // =========================================================================
  // West Stairs: x ∈ [-23.5, -17.5], z = +10 (Y=F1) climbing North to z = -6 (Y=F2)!
  // East Stairs: x ∈ [17.5, 23.5],  z = +10 (Y=F1) climbing North to z = -6 (Y=F2)!
  [-1, 1].forEach((side) => {
    const sxCenter = side * 20.5;
    const stairSteps = 22;
    for (let i = 0; i < stairSteps; i++) {
      const u = i / stairSteps;
      const step = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.36, 0.88), marbleMat);
      step.position.set(sxCenter, F1 + 0.18 + u * (F2 - F1), 9.6 - u * 15.4);
      step.receiveShadow = true;
      palace.add(step);
    }
    const stairCarpet = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 17.6),
      new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.85 })
    );
    stairCarpet.rotation.x = -Math.PI / 2 + Math.atan2(F2 - F1, 16.0);
    stairCarpet.position.set(sxCenter, (F1 + F2) / 2 + 0.22, 2.0);
    palace.add(stairCarpet);

    // Walkable Stair Ramp + Top Landing Platform (z ∈ [-23.8, -5.8]) connecting to Floor 2 Wings!
    phys.addRamp(sxCenter - 3.0, sxCenter + 3.0, -6.2, 10.2, 'z', 10.0, -6.0, F1, F2);

    // North Upper Stair Landing Floor (connects stair top cleanly into F2 Wing Corridor AND South Balcony!)
    const landMesh = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.45, 18.0), floorTileMat);
    landMesh.position.set(side * 20.0, F2 - 0.22, -14.8);
    palace.add(landMesh);
    phys.addFloor(Math.min(side * 16, side * 24.2), Math.max(side * 16, side * 24.2), -23.8, -5.8, F2, 0.45);

    // Narrow Interior Gallery Walkway connecting North Landing Southward to the South Mezzanine Bridge!
    const galWalk = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.45, 31.0), floorTileMat);
    galWalk.position.set(side * 15.8, F2 - 0.22, 7.5);
    palace.add(galWalk);
    phys.addFloor(Math.min(side * 14.0, side * 17.6), Math.max(side * 14.0, side * 17.6), -8.0, 23.2, F2, 0.45);

    // Gilded Safety Railing along Atrium Gallery Balcony (blocks falling off accidentally!)
    addSolidWall(side * 14.0, side * 14.35, F2, F2 + 1.15, -8.0, 16.5, goldMat, false);

    // North Stairwell Outer Back Wall (solid!)
    addSolidWall(Math.min(side * 16, side * 24), Math.max(side * 16, side * 24), F1, ROOF_Y, -24.8, -23.8, marbleMat);
  });

  // Grand South Mezzanine Bridge overlooking the Throne Hall (x ∈ [-16, 16], z ∈ [16.5, 23.4], Y = F2)
  const mezzBridge = new THREE.Mesh(new THREE.BoxGeometry(33.0, 0.48, 7.2), floorTileMat);
  mezzBridge.position.set(0, F2 - 0.24, 19.8);
  palace.add(mezzBridge);
  phys.addFloor(-16.5, 16.5, 16.2, 23.6, F2, 0.48);
  // Gilded balustrade overlooking Throne Hall North side
  addSolidWall(-14.2, 14.2, F2, F2 + 1.15, 16.2, 16.55, goldMat, false);

  // =========================================================================
  // 5. STRUCTURAL OUTER SHELLS & FLOORS OF EAST & WEST 2-STORY PALACE WINGS!
  // =========================================================================
  [-1, 1].forEach((side) => {
    const xOuter = side * 64;
    const xInner = side * 24;
    const xMin = Math.min(xOuter, xInner);
    const xMax = Math.max(xOuter, xInner);
    const wingW = xMax - xMin;
    const wingCX = (xMin + xMax) / 2;

    // Floor 2 Structural Slab (Y = F2) across the entire 40m × 48m Wing!
    const f2Slab = new THREE.Mesh(new THREE.BoxGeometry(wingW, 0.45, 48.8), parquetMat);
    f2Slab.position.set(wingCX, F2 - 0.22, 0);
    f2Slab.receiveShadow = true;
    palace.add(f2Slab);
    phys.addFloor(xMin, xMax, -24.4, 24.4, F2, 0.45);

    // Roof Ceiling Slab (Y = ROOF_Y) covering the Wing cleanly!
    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(wingW + 1.0, 0.6, 49.6), marbleMat);
    roofSlab.position.set(wingCX, ROOF_Y + 0.3, 0);
    palace.add(roofSlab);
    phys.addBox(xMin, xMax, ROOF_Y, ROOF_Y + 0.8, -24.8, 24.8, { blockCam: true });

    // Outer Wing Exterior Walls (North, South, Far East/West End) — 100% Solid!
    addSolidWall(xMin, xMax, F1, ROOF_Y, -24.8, -23.8, wingWallMat);
    addSolidWall(xMin, xMax, F1, ROOF_Y, 23.8, 24.8, wingWallMat);
    addSolidWall(xOuter - side * 0.9, xOuter + side * 0.2, F1, ROOF_Y, -24.8, 24.8, wingWallMat);

    // Inner Wing Wall at x = ±24 (separating Wing from Stair/Atrium, WITH wide open corridor arches!)
    // Floor 1 Archway open across z ∈ [-5, +5]; Floor 2 Archway open across z ∈ [-11, +4.5] so stair top walks right in!
    addSolidWall(xInner - 0.35, xInner + 0.35, F1, F2, -24.0, -4.6, interiorWallMat);
    addSolidWall(xInner - 0.35, xInner + 0.35, F1, F2, 4.6, 24.0, interiorWallMat);
    addSolidWall(xInner - 0.35, xInner + 0.35, F2, ROOF_Y, -24.0, -10.8, interiorWallMat);
    addSolidWall(xInner - 0.35, xInner + 0.35, F2, ROOF_Y, 4.6, 24.0, interiorWallMat);

    // Crimson Corridor Carpets on BOTH Floor 1 & Floor 2 running the full 40m Wing length!
    [F1, F2].forEach((fy) => {
      const corrCarpet = new THREE.Mesh(
        new THREE.PlaneGeometry(38.5, 4.0),
        new THREE.MeshStandardMaterial({ map: carpetTex, roughness: 0.85 })
      );
      corrCarpet.rotation.x = -Math.PI / 2;
      corrCarpet.position.set(wingCX, fy + 0.04, 0);
      palace.add(corrCarpet);

      for (let cx = xMin + 7; cx < xMax - 3; cx += 13) {
        addChandelier(cx, fy + 7.2, 0, 0xffe8a3);
      }
    });

    // Grand Sapphire Mansard Wing Roof + Golden Cupola + Corner Bell-Spires (Monumental Exterior Silhouette!)
    const wingRoof = new THREE.Mesh(new THREE.CylinderGeometry(12.5, 22.0, 9.5, 4), royalRoofMat);
    wingRoof.rotation.y = Math.PI / 4;
    wingRoof.scale.set(1.28, 1.0, 1.56);
    wingRoof.position.set(wingCX, ROOF_Y + 5.2, 0);
    wingRoof.castShadow = true;
    const wingDome = new THREE.Mesh(new THREE.SphereGeometry(7.2, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), goldMat);
    wingDome.position.set(wingCX, ROOF_Y + 9.8, 0);
    const wingFinial = new THREE.Mesh(new THREE.ConeGeometry(0.85, 6.8, 8), goldMat);
    wingFinial.position.set(wingCX, ROOF_Y + 19.6, 0);
    palace.add(wingRoof, wingDome, wingFinial);

    // 4 Towering Corner Imperial Bell-Spires (Height 52m!)
    [-23.5, 23.5].forEach((tz) => {
      const tx = side * 63.5;
      const tBody = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.6, 32, 14), marbleMat);
      tBody.position.set(tx, 16.0, tz);
      tBody.castShadow = true;
      const tGold = new THREE.Mesh(new THREE.TorusGeometry(4.1, 0.28, 8, 24), goldMat);
      tGold.rotation.x = Math.PI / 2;
      tGold.position.set(tx, 32.0, tz);
      const tCone = new THREE.Mesh(new THREE.ConeGeometry(4.3, 14.5, 14), royalRoofMat);
      tCone.position.set(tx, 39.2, tz);
      const tTip = new THREE.Mesh(new THREE.ConeGeometry(0.55, 5.2, 8), goldMat);
      tTip.position.set(tx, 49.0, tz);
      palace.add(tBody, tGold, tCone, tTip);
      phys.addCylinder(tx, tz, 4.35, 0, 32);
    });
  });

  // =========================================================================
  // 6. ALL 20 NAMED, FURNISHED, WALKABLE ROYAL ROOMS (12 on F1 + 8 on F2)!
  // =========================================================================
  const buildRoyalRoomShell = ({ num, name, floorName, x0, x1, z0, z1, y0, y1, doorOnSouth, furnishFn, interactSpec }) => {
    const minX = Math.min(x0, x1);
    const maxX = Math.max(x0, x1);
    const minZ = Math.min(z0, z1);
    const maxZ = Math.max(z0, z1);
    const cx = (minX + maxX) / 2;
    const cz = (minZ + maxZ) / 2;

    // Register room zone for live HUD indicator!
    phys.addRoomZone({
      minX: minX + 0.3, maxX: maxX - 0.3, minY: y0, maxY: y1, minZ: minZ + 0.3, maxZ: maxZ - 0.3,
      building: 'Hoàng Cung Quang Minh', floor: floorName, room: `Phòng ${num}/20: ${name}`, roomNumber: num
    });

    // Corridor-facing Wall with wide 4.8m Gilded Arched Doorway + Nameplate Plaque!
    const doorZ = doorOnSouth ? maxZ : minZ;
    addWallWithDoorX(minX, maxX, doorZ, y0, y1, 4.8, 4.8, interiorWallMat, 0.55);
    addRoomPlaque(cx, y0 + 5.55, doorZ, doorOnSouth, `PHÒNG ${num} / 20`, name);

    // Chandelier illuminating room interior warmly
    addChandelier(cx, y1 - 0.25, cz);

    // Furnish unique room interior!
    furnishFn({ cx, cz, minX, maxX, minZ, maxZ, y0, w: maxX - minX, d: maxZ - minZ });

    if (interactSpec) {
      interactablesLocal.push({
        id: `palace_room_${num}`,
        label: interactSpec.label,
        pos: new THREE.Vector3(cx, y0, cz),
        radius: 4.5,
        type: 'lore_spot',
        speaker: `Hoàng Cung Quang Minh — Phòng ${num}/20: ${name}`,
        role: `${floorName} • Kiến Trúc Tộc Ánh Sáng`,
        lines: interactSpec.lines
      });
    }
  };

  // --- Shared Furniture Mini-Helpers for our 20 Royal Rooms ---
  const buildRoyalCanopyBed = (cx, y0, cz, fabricMat, width = 3.6, length = 4.4) => {
    addPropBox(cx, y0, cz, width, 0.72, length, darkWoodMat);
    addPropBox(cx, y0 + 0.72, cz, width - 0.25, 0.38, length - 0.25, fabricMat, false);
    // Pillows
    [-width * 0.24, width * 0.24].forEach((px) => {
      addPropBox(cx + px, y0 + 1.1, cz - length * 0.34, 1.0, 0.28, 0.65, marbleMat, false);
    });
    // 4 Gilded Canopy Posts + Draped Silk Crown!
    [-width / 2 + 0.14, width / 2 - 0.14].forEach((px) => {
      [-length / 2 + 0.14, length / 2 - 0.14].forEach((pz) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 3.6, 10), goldMat);
        post.position.set(cx + px, y0 + 1.8, cz + pz);
        palace.add(post);
      });
    });
    addPropBox(cx, y0 + 3.5, cz, width + 0.2, 0.22, length + 0.2, fabricMat, false);
  };

  const buildBookshelf = (cx, y0, cz, rotY = 0) => {
    const g = new THREE.Group();
    g.position.set(cx, y0, cz);
    g.rotation.y = rotY;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(3.2, 4.2, 0.75), darkWoodMat);
    frame.position.y = 2.1;
    g.add(frame);
    const bookCols = [0x991b1b, 0x1d4ed8, 0x15803d, 0xb45309, 0x6d28d9];
    for (let s = 0; s < 4; s++) {
      for (let b = 0; b < 6; b++) {
        const bk = new THREE.Mesh(
          new THREE.BoxGeometry(0.38, 0.65, 0.48),
          new THREE.MeshStandardMaterial({ color: bookCols[(s + b) % 5], roughness: 0.7 })
        );
        bk.position.set(-1.15 + b * 0.46, 0.65 + s * 0.92, 0.18);
        g.add(bk);
      }
    }
    palace.add(g);
    const bw = Math.abs(Math.sin(rotY)) > 0.5 ? 0.85 : 3.2;
    const bd = Math.abs(Math.sin(rotY)) > 0.5 ? 3.2 : 0.85;
    phys.addBoxCenter(cx, y0 + 2.1, cz, bw, 4.2, bd, { blockCam: false });
  };

  // --- FLOOR 1 PARTITION WALLS between the 3 Rooms in each Wing Row ---
  [-1, 1].forEach((side) => {
    [37.3, 50.6].forEach((px) => {
      const wx = side * px;
      addSolidWall(wx - 0.28, wx + 0.28, F1, F2, -24.0, -4.5, interiorWallMat);
      addSolidWall(wx - 0.28, wx + 0.28, F1, F2, 4.5, 24.0, interiorWallMat);
    });
    // Floor 2 Partition Wall dividing the 2 Palatial Rooms per Wing Row at x = ±44
    const wx2 = side * 44;
    addSolidWall(wx2 - 0.3, wx2 + 0.3, F2, ROOF_Y, -24.0, -4.5, interiorWallMat);
    addSolidWall(wx2 - 0.3, wx2 + 0.3, F2, ROOF_Y, 4.5, 24.0, interiorWallMat);
  });

  // ============== TẦNG 1 — CÁNH TÂY (PHÒNG 1 ĐẾN 6) ==============
  buildRoyalRoomShell({
    num: 1, name: 'Phòng Tiệc Hoàng Gia', floorName: 'Tầng 1 • Cánh Tây',
    x0: -37.3, x1: -24, z0: -24, z1: -4.5, y0: F1, y1: F2, doorOnSouth: true,
    interactSpec: {
      label: 'Xem Đại Yến Tiệc Ngũ Hành',
      lines: ['Phòng Tiệc Hoàng Gia có sức chứa hơn 80 sứ giả từ cả 5 Vương Quốc, nơi tổ chức quốc yến mừng chiến thắng trước Thế Lực Hắc Ám.']
    },
    furnishFn: ({ cx, cz, y0 }) => {
      // Grand 12m Royal Banquet Table + Golden Goblets + Roast Platters + 12 Chairs!
      addPropBox(cx, y0, cz - 1.0, 3.2, 1.05, 11.5, darkWoodMat);
      addPropBox(cx, y0 + 1.06, cz - 1.0, 2.7, 0.06, 11.0, velvetMat, false);
      for (let i = -4; i <= 4; i += 2) {
        const platter = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.35, 0.14, 12), goldMat);
        platter.position.set(cx, y0 + 1.16, cz - 1.0 + i);
        palace.add(platter);
        [-2.2, 2.2].forEach((ox) => {
          addPropBox(cx + ox, y0, cz - 1.0 + i, 0.8, 1.3, 0.8, velvetMat);
        });
      }
    }
  });

  buildRoyalRoomShell({
    num: 2, name: 'Phòng Bếp Hoàng Cung', floorName: 'Tầng 1 • Cánh Tây',
    x0: -50.6, x1: -37.3, z0: -24, z1: -4.5, y0: F1, y1: F2, doorOnSouth: true,
    furnishFn: ({ cx, cz, minZ, y0 }) => {
      // Twin Stone Roasting Ovens with glowing embers + Prep Island + Hanging Pots!
      [-2.8, 2.8].forEach((ox) => {
        addPropBox(cx + ox, y0, minZ + 2.0, 3.2, 2.8, 2.2, creamStoneMat);
        const fire = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.9, 0.4), new THREE.MeshBasicMaterial({ color: 0xff6b1a }));
        fire.position.set(cx + ox, y0 + 1.1, minZ + 3.15);
        palace.add(fire);
      });
      addPropBox(cx, y0, cz + 0.5, 5.2, 1.1, 2.4, lightWoodMat);
      interactablesLocal.push({
        id: 'palace_kitchen_cook',
        label: '🍳 Nấu Yến Tiệc tại Phòng Bếp Hoàng Cung',
        pos: new THREE.Vector3(cx, y0, cz - 1.5),
        radius: 4.5,
        type: 'cook_stove'
      });
      for (let p = -1.6; p <= 1.6; p += 1.6) {
        const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.42, 0.55, 14), goldMat);
        pot.position.set(cx + p, y0 + 1.38, cz + 0.5);
        palace.add(pot);
      }
    }
  });

  buildRoyalRoomShell({
    num: 3, name: 'Hầm Rượu & Kho Lương Thực', floorName: 'Tầng 1 • Cánh Tây',
    x0: -64, x1: -50.6, z0: -24, z1: -4.5, y0: F1, y1: F2, doorOnSouth: true,
    furnishFn: ({ cx, cz, minX, maxX, y0 }) => {
      // Stacked Giant Oak Wine Barrels & Provision Crates
      for (let row = 0; row < 4; row++) {
        [-3.4, 3.4].forEach((ox) => {
          const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 1.8, 14), darkWoodMat);
          barrel.rotation.z = Math.PI / 2;
          barrel.position.set(cx + ox, y0 + 0.9, cz - 5.0 + row * 2.8);
          palace.add(barrel);
          phys.addBoxCenter(cx + ox, y0 + 0.9, cz - 5.0 + row * 2.8, 1.8, 1.8, 1.7, { blockCam: false });
        });
      }
      addPropBox(cx, y0, cz - 6.2, 2.6, 1.4, 2.2, lightWoodMat);
    }
  });

  buildRoyalRoomShell({
    num: 4, name: 'Phòng Họp Hội Đồng Ngũ Hành', floorName: 'Tầng 1 • Cánh Tây',
    x0: -37.3, x1: -24, z0: 4.5, z1: 24, y0: F1, y1: F2, doorOnSouth: false,
    interactSpec: {
      label: 'Kiểm tra Bản Đồ Chiến Lược Ngũ Hành',
      lines: ['Tại chiếc bàn tròn Ngũ Hành này, Vua Tộc Ánh Sáng cùng 5 vị Nguyên Tố Sứ lên kế hoạch đẩy lùi 6 Đại Phản Diện Hắc Ám!']
    },
    furnishFn: ({ cx, cz, y0 }) => {
      // Colossal Round 5-Element War Table + Holographic Glowing Orb + 6 Council Thrones!
      const tbl = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.2, 1.05, 24), darkWoodMat);
      tbl.position.set(cx, y0 + 0.52, cz + 1.0);
      const mapRim = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.12, 8, 32), goldMat);
      mapRim.rotation.x = Math.PI / 2;
      mapRim.position.set(cx, y0 + 1.08, cz + 1.0);
      const holo = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 1), goldGlowMat);
      holo.position.set(cx, y0 + 2.1, cz + 1.0);
      palace.add(tbl, mapRim, holo);
      phys.addCylinder(cx, cz + 1.0, 3.4, y0, y0 + 2.0);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        addPropBox(cx + Math.cos(a) * 4.5, y0, cz + 1.0 + Math.sin(a) * 4.5, 1.05, 1.9, 1.05, velvetMat);
      }
    }
  });

  buildRoyalRoomShell({
    num: 5, name: 'Phòng Tiếp Sứ Giả Ngoại Giao', floorName: 'Tầng 1 • Cánh Tây',
    x0: -50.6, x1: -37.3, z0: 4.5, z1: 24, y0: F1, y1: F2, doorOnSouth: false,
    furnishFn: ({ cx, cz, y0 }) => {
      // Plush Diplomatic Velvet Lounge Sets + Carved Marble Tea Table
      addPropBox(cx, y0, cz + 1.2, 3.2, 0.72, 2.0, marbleMat);
      addPropBox(cx - 3.6, y0, cz + 1.2, 1.4, 1.3, 4.6, velvetMat);
      addPropBox(cx + 3.6, y0, cz + 1.2, 1.4, 1.3, 4.6, silkBlueMat);
      addPropBox(cx, y0, cz + 5.6, 5.0, 1.3, 1.4, goldMat);
    }
  });

  buildRoyalRoomShell({
    num: 6, name: 'Văn Khố & Lưu Trữ Triều Đình', floorName: 'Tầng 1 • Cánh Tây',
    x0: -64, x1: -50.6, z0: 4.5, z1: 24, y0: F1, y1: F2, doorOnSouth: false,
    furnishFn: ({ cx, cz, minX, maxX, y0 }) => {
      buildBookshelf(minX + 1.1, y0, cz - 2.0, Math.PI / 2);
      buildBookshelf(minX + 1.1, y0, cz + 3.2, Math.PI / 2);
      buildBookshelf(maxX - 1.1, y0, cz + 1.0, -Math.PI / 2);
      addPropBox(cx, y0, cz + 1.8, 3.6, 1.05, 1.8, darkWoodMat);
    }
  });

  // ============== TẦNG 1 — CÁNH ĐÔNG (PHÒNG 7 ĐẾN 12) ==============
  buildRoyalRoomShell({
    num: 7, name: 'Kho Đạo Cụ Phép Thuật Hoàng Gia', floorName: 'Tầng 1 • Cánh Đông',
    x0: 24, x1: 37.3, z0: -24, z1: -4.5, y0: F1, y1: F2, doorOnSouth: true,
    interactSpec: {
      label: 'Chiêm ngưỡng Bảo Vật & Đạo Cụ Phép Thuật',
      lines: [
        'Kho Đạo Cụ Phép Thuật Hoàng Gia lưu giữ hàng chục thánh vật cổ đại: Quyền Trượng Tinh Tú, Gương Thấu Thị Bóng Đêm, Cầu Pha Lê Ngũ Hành và Dây Chuyền Hộ Mệnh.',
        'Mọi đạo cụ đều được phong ấn trong lồng kính quang năng để ngăn Thế Lực Hắc Ám đánh cắp!'
      ]
    },
    furnishFn: ({ cx, cz, y0 }) => {
      // 6 Illuminated Crystal Artifact Display Pedestals with Levitating Relics!
      const relicCols = [0xf5c542, 0x2ecc71, 0x2998ff, 0xff4733, 0xc68346, 0xa855f7];
      for (let i = 0; i < 6; i++) {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const px = cx + (col === 0 ? -3.0 : 3.0);
        const pz = cz - 4.6 + row * 4.4;
        addPropBox(px, y0, pz, 1.5, 1.35, 1.5, marbleMat);
        const relic = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.45, 1),
          new THREE.MeshStandardMaterial({ color: relicCols[i], emissive: relicCols[i], emissiveIntensity: 1.5 })
        );
        relic.position.set(px, y0 + 2.15, pz);
        const caseGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 1.6, 12), glassDisplayMat);
        caseGlass.position.set(px, y0 + 2.15, pz);
        palace.add(relic, caseGlass);
      }
    }
  });

  buildRoyalRoomShell({
    num: 8, name: 'Phòng Thí Nghiệm Giả Kim Hoàng Gia', floorName: 'Tầng 1 • Cánh Đông',
    x0: 37.3, x1: 50.6, z0: -24, z1: -4.5, y0: F1, y1: F2, doorOnSouth: true,
    furnishFn: ({ cx, cz, y0 }) => {
      // Glowing Arcane Alchemy Tables + Bubbling Crystal Flasks + Rune Circle!
      const rune = new THREE.Mesh(
        new THREE.RingGeometry(2.0, 2.4, 32),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
      );
      interactablesLocal.push({
        id: 'palace_alchemy_research',
        label: '🔮 Nghiên Cứu Phép Thuật tại Phòng Giả Kim Hoàng Gia',
        pos: new THREE.Vector3(cx, y0, cz),
        radius: 4.5,
        type: 'magic_research'
      });
      rune.rotation.x = -Math.PI / 2;
      rune.position.set(cx, y0 + 0.06, cz + 1.2);
      palace.add(rune);
      [-3.4, 3.4].forEach((ox) => {
        addPropBox(cx + ox, y0, cz - 2.0, 1.8, 1.1, 7.6, darkWoodMat);
        for (let k = -2.4; k <= 2.4; k += 1.6) {
          const flask = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), crystalCyanMat);
          flask.position.set(cx + ox, y0 + 1.4, cz - 2.0 + k);
          palace.add(flask);
        }
      });
    }
  });

  buildRoyalRoomShell({
    num: 9, name: 'Thư Viện Cổ Thư Hoàng Cung', floorName: 'Tầng 1 • Cánh Đông',
    x0: 50.6, x1: 64, z0: -24, z1: -4.5, y0: F1, y1: F2, doorOnSouth: true,
    furnishFn: ({ cx, cz, minX, maxX, minZ, y0 }) => {
      buildBookshelf(minX + 1.1, y0, cz - 4.0, Math.PI / 2);
      buildBookshelf(minX + 1.1, y0, cz + 1.2, Math.PI / 2);
      buildBookshelf(maxX - 1.1, y0, cz - 4.0, -Math.PI / 2);
      buildBookshelf(maxX - 1.1, y0, cz + 1.2, -Math.PI / 2);
      buildBookshelf(cx, y0, minZ + 1.1, 0);
      addPropBox(cx, y0, cz - 0.5, 3.2, 1.0, 2.2, lightWoodMat);
    }
  });

  buildRoyalRoomShell({
    num: 10, name: 'Phòng Vũ Khí & Giáp Trụ Hoàng Gia', floorName: 'Tầng 1 • Cánh Đông',
    x0: 24, x1: 37.3, z0: 4.5, z1: 24, y0: F1, y1: F2, doorOnSouth: false,
    furnishFn: ({ cx, cz, y0 }) => {
      // Rows of Gilded Ceremonial Armor Stands & Weapon Racks!
      [-3.4, 3.4].forEach((ox) => {
        for (let r = 0; r < 3; r++) {
          const pz = cz - 3.2 + r * 4.2;
          addPropBox(cx + ox, y0, pz, 1.3, 0.55, 1.3, marbleMat);
          const armor = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.34, 1.65, 10), goldMat);
          armor.position.set(cx + ox, y0 + 1.4, pz);
          const helm = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), goldMat);
          helm.position.set(cx + ox, y0 + 2.48, pz);
          palace.add(armor, helm);
        }
      });
    }
  });

  buildRoyalRoomShell({
    num: 11, name: 'Phòng Nhạc & Khiêu Vũ Cung Đình', floorName: 'Tầng 1 • Cánh Đông',
    x0: 37.3, x1: 50.6, z0: 4.5, z1: 24, y0: F1, y1: F2, doorOnSouth: false,
    furnishFn: ({ cx, cz, maxZ, y0 }) => {
      // Polished Golden Medallion Dance Floor + Royal Musical Stage + Giant Golden Harp!
      const med = new THREE.Mesh(new THREE.RingGeometry(3.2, 3.8, 36), goldMat);
      med.rotation.x = -Math.PI / 2;
      med.position.set(cx, y0 + 0.05, cz - 0.8);
      palace.add(med);
      addPropBox(cx, y0, maxZ - 3.2, 7.6, 0.65, 3.8, velvetMat);
      const harp = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.14, 8, 22, Math.PI * 1.4), goldMat);
      harp.position.set(cx, y0 + 1.9, maxZ - 3.2);
      palace.add(harp);
    }
  });

  buildRoyalRoomShell({
    num: 12, name: 'Phòng Y Tế & Thảo Dược Cung Đình', floorName: 'Tầng 1 • Cánh Đông',
    x0: 50.6, x1: 64, z0: 4.5, z1: 24, y0: F1, y1: F2, doorOnSouth: false,
    furnishFn: ({ cx, cz, y0 }) => {
      // Luminous Wood-Element Healing Basin + 3 Infirmary Recovery Beds
      const basin = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, 0.9, 18), marbleMat);
      basin.position.set(cx, y0 + 0.45, cz - 2.2);
      const healWater = new THREE.Mesh(
        new THREE.CircleGeometry(1.2, 18),
        new THREE.MeshBasicMaterial({ color: 0x4ade80 })
      );
      healWater.rotation.x = -Math.PI / 2;
      healWater.position.set(cx, y0 + 0.92, cz - 2.2);
      palace.add(basin, healWater);
      phys.addCylinder(cx, cz - 2.2, 1.6, y0, y0 + 1.2);
      [-3.5, 3.5].forEach((ox) => {
        addPropBox(cx + ox, y0, cz + 3.8, 2.2, 0.85, 3.4, silkEmeraldMat);
      });
    }
  });

  // ============== TẦNG 2 — 8 PHÒNG HOÀNG GIA CAO CẤP (PHÒNG 13 ĐẾN 20) ==============
  buildRoyalRoomShell({
    num: 13, name: 'Long Tẩm Nhà Vua', floorName: 'Tầng 2 • Cánh Tây',
    x0: -44, x1: -24, z0: -24, z1: -4.5, y0: F2, y1: ROOF_Y, doorOnSouth: true,
    interactSpec: {
      label: 'Tham quan Long Tẩm Quốc Vương Tộc Ánh Sáng',
      lines: ['Long Tẩm Nhà Vua được thiết kế bằng đá cẩm thạch hoàng kim và lụa đỏ cung đình, nhìn thẳng ra bầu trời quang đãng của Thánh Đô.']
    },
    furnishFn: ({ cx, cz, minZ, y0 }) => {
      buildRoyalCanopyBed(cx, y0, minZ + 4.4, velvetMat, 4.6, 5.2);
      // Royal Gold Fireplace + Plush Reading Area
      addPropBox(cx - 6.8, y0, cz + 1.5, 2.2, 3.8, 3.4, creamStoneMat);
      addPropBox(cx + 5.8, y0, cz + 2.0, 2.6, 1.0, 2.2, darkWoodMat);
    }
  });

  buildRoyalRoomShell({
    num: 14, name: 'Phòng Ngủ Hoàng Hậu', floorName: 'Tầng 2 • Cánh Tây',
    x0: -64, x1: -44, z0: -24, z1: -4.5, y0: F2, y1: ROOF_Y, doorOnSouth: true,
    furnishFn: ({ cx, cz, minZ, y0 }) => {
      buildRoyalCanopyBed(cx, y0, minZ + 4.4, silkRoseMat, 4.2, 4.8);
      addPropBox(cx - 5.8, y0, cz + 2.0, 3.0, 1.1, 1.4, marbleMat); // Pearl Vanity Dressing Table
      const mirror = new THREE.Mesh(new THREE.CircleGeometry(0.95, 20), crystalCyanMat);
      mirror.position.set(cx - 5.8, y0 + 2.35, cz + 1.4);
      palace.add(mirror);
    }
  });

  buildRoyalRoomShell({
    num: 15, name: 'Phòng Ngủ Hoàng Tử', floorName: 'Tầng 2 • Cánh Tây',
    x0: -44, x1: -24, z0: 4.5, z1: 24, y0: F2, y1: ROOF_Y, doorOnSouth: false,
    furnishFn: ({ cx, cz, maxZ, y0 }) => {
      buildRoyalCanopyBed(cx, y0, maxZ - 4.4, silkBlueMat, 3.8, 4.6);
      addPropBox(cx + 5.6, y0, cz - 1.5, 3.2, 1.05, 1.6, darkWoodMat);
      buildBookshelf(cx - 6.4, y0, cz, Math.PI / 2);
    }
  });

  buildRoyalRoomShell({
    num: 16, name: 'Phòng Ngủ Công Chúa', floorName: 'Tầng 2 • Cánh Tây',
    x0: -64, x1: -44, z0: 4.5, z1: 24, y0: F2, y1: ROOF_Y, doorOnSouth: false,
    furnishFn: ({ cx, cz, maxZ, y0 }) => {
      buildRoyalCanopyBed(cx, y0, maxZ - 4.4, silkRoseMat, 3.8, 4.6);
      addPropBox(cx - 5.4, y0, cz - 1.2, 2.8, 0.9, 2.8, marbleMat);
      addPropBox(cx + 5.6, y0, cz - 1.2, 2.6, 1.1, 1.4, lightWoodMat);
    }
  });

  buildRoyalRoomShell({
    num: 17, name: 'Ngự Thư Phòng Của Nhà Vua', floorName: 'Tầng 2 • Cánh Đông',
    x0: 24, x1: 44, z0: -24, z1: -4.5, y0: F2, y1: ROOF_Y, doorOnSouth: true,
    interactSpec: {
      label: 'Đọc Thánh Chỉ Tại Ngự Thư Phòng',
      lines: ['Bàn làm việc Hoàng Gia lưu giữ các hiệp ước giao thương giữa Thánh Đô với Vương Quốc Đá, Thiên Nhiên, Đại Dương, Hỏa và Thổ.']
    },
    furnishFn: ({ cx, cz, minZ, y0 }) => {
      addPropBox(cx, y0, cz - 1.5, 5.2, 1.15, 2.4, darkWoodMat);
      addPropBox(cx, y0, cz - 4.2, 1.4, 2.2, 1.4, velvetMat); // King's study throne
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.68, 16, 14), goldGlowMat);
      globe.position.set(cx + 3.6, y0 + 1.85, cz - 1.5);
      palace.add(globe);
      buildBookshelf(cx - 6.8, y0, cz, Math.PI / 2);
      buildBookshelf(cx + 6.8, y0, cz, -Math.PI / 2);
    }
  });

  buildRoyalRoomShell({
    num: 18, name: 'Phòng Tắm Suối Nóng Hoàng Gia', floorName: 'Tầng 2 • Cánh Đông',
    x0: 44, x1: 64, z0: -24, z1: -4.5, y0: F2, y1: ROOF_Y, doorOnSouth: true,
    furnishFn: ({ cx, cz, y0 }) => {
      // Steaming Turquoise Marble Thermal Pool ringed by 4 Golden Columns!
      const rim = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.72, 9.2), marbleMat);
      rim.position.set(cx, y0 + 0.36, cz - 1.0);
      const water = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 8.1), crystalCyanMat);
      water.rotation.x = -Math.PI / 2;
      water.position.set(cx, y0 + 0.75, cz - 1.0);
      palace.add(rim, water);
      [[-4.8, -5.0], [4.8, -5.0], [-4.8, 3.0], [4.8, 3.0]].forEach(([ox, oz]) => {
        const c = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 6.8, 12), flutedMat);
        c.position.set(cx + ox, y0 + 3.4, cz + oz);
        palace.add(c);
        phys.addCylinder(cx + ox, cz + oz, 0.5, y0, y0 + 7);
      });
    }
  });

  buildRoyalRoomShell({
    num: 19, name: 'Phòng Kho Báu & Vương Miện', floorName: 'Tầng 2 • Cánh Đông',
    x0: 24, x1: 44, z0: 4.5, z1: 24, y0: F2, y1: ROOF_Y, doorOnSouth: false,
    furnishFn: ({ cx, cz, y0 }) => {
      // Central Velvet Crown Plinth + Glowing Golden Scepter + Stacks of Gold Chests & Bullion!
      addPropBox(cx, y0, cz + 1.0, 2.6, 1.4, 2.6, velvetMat);
      const crown = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.16, 10, 24), goldGlowMat);
      crown.rotation.x = Math.PI / 2;
      crown.position.set(cx, y0 + 1.85, cz + 1.0);
      palace.add(crown);
      [-5.6, 5.6].forEach((ox) => {
        for (let i = -1; i <= 1; i++) {
          addPropBox(cx + ox, y0, cz + 1.0 + i * 3.4, 2.0, 1.25, 1.4, goldMat);
        }
      });
    }
  });

  buildRoyalRoomShell({
    num: 20, name: 'Đài Chiêm Tinh & Nguyện Đường Ánh Sáng', floorName: 'Tầng 2 • Cánh Đông',
    x0: 44, x1: 64, z0: 4.5, z1: 24, y0: F2, y1: ROOF_Y, doorOnSouth: false,
    interactSpec: {
      label: 'Quan sát Tinh Cầu Chiêm Tinh Ngũ Hành',
      lines: ['Đài Chiêm Tinh theo dõi quỹ đạo 5 Ngôi Sao Nguyên Tố và cảnh báo sớm mỗi khi khe nứt Hắc Ám mở ra trên đại lục.']
    },
    furnishFn: ({ cx, cz, y0 }) => {
      // Giant Spinning Golden Celestial Armillary Sphere on Marble Altar!
      const base = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.0, 1.1, 20), marbleMat);
      base.position.set(cx, y0 + 0.55, cz + 1.0);
      palace.add(base);
      phys.addCylinder(cx, cz + 1.0, 2.9, y0, y0 + 4.5);
      [2.2, 1.7, 1.2].forEach((r, idx) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.09, 10, 36), goldGlowMat);
        ring.position.set(cx, y0 + 3.6, cz + 1.0);
        ring.rotation.set(idx * 0.65, idx * 0.85, 0);
        palace.add(ring);
        sunRings.push(ring);
      });
      const starCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.52, 1), goldGlowMat);
      starCore.position.set(cx, y0 + 3.6, cz + 1.0);
      palace.add(starCore);
    }
  });

  // =========================================================================
  // 7. MONUMENTAL 72m CENTRAL CATHEDRAL DOME & FLOATING CELESTIAL HALO RINGS!
  // =========================================================================
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(20.5, 20.0, 6.2, 36), marbleMat);
  drum.position.set(0, ROOF_Y + 3.1, 0);
  const drumGold = new THREE.Mesh(new THREE.TorusGeometry(20.6, 0.42, 12, 64), goldMat);
  drumGold.rotation.x = Math.PI / 2;
  drumGold.position.set(0, ROOF_Y + 6.2, 0);
  palace.add(drum, drumGold);

  const grandDome = new THREE.Mesh(
    new THREE.SphereGeometry(19.5, 42, 24, 0, Math.PI * 2, 0, Math.PI * 0.5),
    royalRoofMat
  );
  grandDome.position.set(0, ROOF_Y + 6.0, 0);
  grandDome.castShadow = true;
  palace.add(grandDome);

  for (let r = 0; r < 16; r++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(19.65, 0.24, 8, 28, Math.PI * 0.5), goldMat);
    rib.position.set(0, ROOF_Y + 6.0, 0);
    rib.rotation.y = (r / 16) * Math.PI * 2;
    palace.add(rib);
  }

  const cupola = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 4.5, 6.0, 16), marbleMat);
  cupola.position.set(0, ROOF_Y + 26.8, 0);
  const cupolaCap = new THREE.Mesh(new THREE.SphereGeometry(3.6, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), goldMat);
  cupolaCap.position.set(0, ROOF_Y + 29.8, 0);
  const mainSpire = new THREE.Mesh(new THREE.ConeGeometry(1.6, 13.0, 10), goldMat);
  mainSpire.position.set(0, ROOF_Y + 39.2, 0);
  palace.add(cupola, cupolaCap, mainSpire);

  [
    { r: 8.8, tube: 0.28, rotX: 0.35 },
    { r: 6.6, tube: 0.22, rotX: -0.5 },
    { r: 4.5, tube: 0.18, rotX: 0.8 }
  ].forEach((cfg) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(cfg.r, cfg.tube, 12, 56), goldGlowMat);
    ring.position.set(0, ROOF_Y + 42.5, 0);
    ring.rotation.x = cfg.rotX;
    palace.add(ring);
    sunRings.push(ring);
  });

  // Warm interior royal chandelier ambient lights illuminating Chánh Điện & East/West 20-Room Wings!
  [
    { x: 0, y: F1 + 11, z: -4, dist: 60 },
    { x: -44, y: F1 + 5.8, z: 0, dist: 45 },
    { x: 44, y: F1 + 5.8, z: 0, dist: 45 },
    { x: -44, y: F2 + 5.8, z: 0, dist: 45 },
    { x: 44, y: F2 + 5.8, z: 0, dist: 45 }
  ].forEach((lt) => {
    const pl = new THREE.PointLight(0xffe9b5, 1.4, lt.dist, 1.1);
    pl.position.set(lt.x, lt.y, lt.z);
    palace.add(pl);
  });

  const court = royalCourt(palace, 'capital', [0,F1,-15.21], interactablesLocal);
  return { palace, court, sunRings, braziers, physics: phys.data, interactablesLocal };
}
