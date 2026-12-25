import { decorateVilla } from './sanctumDetails.js';
import { batchRigid } from '../graphics/sceneTools.js';
import * as THREE from 'three';
import {
  createLeafClusterTexture,
  createGlowSpriteTexture,
  createSculptedRockWallTexture,
  createAncientBarkWallTexture
} from '../graphics/textures.js';
import {
  createWoodFloorTexture,
  createInteriorTileTexture,
  createRoomSignTexture
} from '../graphics/animeShaders.js';
import { createLocalPhysicsCollector } from './physics3D.js';
import {
  buildRealisticDoor3D,
  buildRealisticBed3D,
  buildRealisticStorageVault3D,
  buildRealisticSofa3D,
  buildRealisticTableAndChairs3D,
  buildRealisticKitchenHearth3D
} from './interiorProps3D.js';

const HOUSE_THEMES = {
  capital: {
    buildingName: 'Tư Dinh Thánh Đô',
    subtitle: 'Kiến Trúc Hoàng Kim Luminaria',
    accentHex: '#f5c542',
    accentColor: 0xf5c542,
    wallColor: 0xf0e9dc,
    innerWallColor: 0xf7f2e8,
    trimColor: 0xdba834,
    woodHex: '#8d5d34',
    woodDarkHex: '#59371b',
    tileBase: '#efe8da',
    roofColor: 0x1e4d7b,
    bedFabric: 0x8c1c2c,
    bed2Fabric: 0x26598f,
    sofaColor: 0x3b4d78
  },
  kim: {
    buildingName: 'Tư Dinh Tảng Đá Mẹ (Hệ Kim)',
    subtitle: 'Stonework Monolith Villa',
    accentHex: '#f5c542',
    accentColor: 0xf5c542,
    wallColor: 0x6c675e,
    innerWallColor: 0xdcd4c4,
    trimColor: 0xe8b93a,
    woodHex: '#6e5a44',
    woodDarkHex: '#423528',
    tileBase: '#d8d0c0',
    roofColor: 0x4f4b44,
    bedFabric: 0xb8861e,
    bed2Fabric: 0x4a453c,
    sofaColor: 0x52493b
  },
  moc: {
    buildingName: 'Cổ Thụ Biệt Phủ (Hệ Mộc)',
    subtitle: 'Naturalia Giant Treehouse',
    accentHex: '#34d399',
    accentColor: 0x2ecc71,
    wallColor: 0x6b4a2e,
    innerWallColor: 0xeae5d3,
    trimColor: 0x34d399,
    woodHex: '#875c36',
    woodDarkHex: '#52341c',
    tileBase: '#dfebd9',
    roofColor: 0x2d7a42,
    bedFabric: 0x1f7a52,
    bed2Fabric: 0x5b8c3e,
    sofaColor: 0x2e6e49
  },
  thuy: {
    buildingName: 'Trân Châu Hải Dinh (Hệ Thủy)',
    subtitle: 'Oceana Pearl-Shell Villa',
    accentHex: '#38bdf8',
    accentColor: 0x2998ff,
    wallColor: 0xd9eef7,
    innerWallColor: 0xeef8fc,
    trimColor: 0x38bdf8,
    woodHex: '#5f849c',
    woodDarkHex: '#385569',
    tileBase: '#dff3fa',
    roofColor: 0x0e7490,
    bedFabric: 0x1d6ea8,
    bed2Fabric: 0x14919b,
    sofaColor: 0x1d5b85
  },
  hoa: {
    buildingName: 'Hỏa Diệm Dinh Thự (Hệ Hỏa)',
    subtitle: 'Ignis Obsidian-Spire Villa',
    accentHex: '#ff5722',
    accentColor: 0xff4733,
    wallColor: 0x362421,
    innerWallColor: 0xe8d5c8,
    trimColor: 0xff6a1a,
    woodHex: '#633528',
    woodDarkHex: '#381b14',
    tileBase: '#dcc6ba',
    roofColor: 0x991b1b,
    bedFabric: 0xa61c1c,
    bed2Fabric: 0xc2410c,
    sofaColor: 0x7c2d12
  },
  tho: {
    buildingName: 'Sa Thạch Ốc Đảo Dinh (Hệ Thổ)',
    subtitle: 'Terrasand Oasis Villa',
    accentHex: '#e09f42',
    accentColor: 0xc68346,
    wallColor: 0xd9b382,
    innerWallColor: 0xf4e8d4,
    trimColor: 0x14b8a6,
    woodHex: '#9c6b3b',
    woodDarkHex: '#63401e',
    tileBase: '#f0e0c4',
    roofColor: 0xb87d3e,
    bedFabric: 0x148285,
    bed2Fabric: 0xb5692b,
    sofaColor: 0x1b6e70
  }
};

/**
 * Builds a REALISTIC, SPACIOUS 4-LEVEL WALKABLE HERO VILLA (`20m × 16m`, `Y = -4.6m` to `+9.2m`):
 * - Hầm Ngầm Nghiên Cứu Phép Thuật (`Y = -4.6m`): Vaulted stone alchemy lab, 5-element magic circle, grimoire, crystal shelves
 * - Tầng 1 (`Y = 0.0m`): Phòng Khách (sofa, fireplace, tea table, bookshelves), Phòng Bếp & Ăn (hearth stove, counter, dining set), Phòng Tắm (steaming marble tub, vanity mirror)
 * - Tầng 2 (`Y = +4.6m`): 2 Phòng Ngủ đầy đủ nội thất (Phòng Chủ Nhân + Phòng Khách/Đồng Đội)
 * - Sân Thượng (`Y = +9.2m`): Open-air garden rooftop with pergola, telescope, lounge chairs & scenic balustrade
 * - Bespoke Iconic Exterior Shell matched to `theme` ('capital' | 'kim' | 'moc' | 'thuy' | 'hoa' | 'tho')!
 */
export function buildHeroHouse({ theme = 'capital', ownerName = 'Người Được Chọn' } = {}) {
  const cfg = HOUSE_THEMES[theme] || HOUSE_THEMES.capital;
  const house = new THREE.Group();
  const phys = createLocalPhysicsCollector();
  const animatedRefs = [];
  const interactablesLocal = [];

  const woodTex = createWoodFloorTexture(cfg.woodHex, cfg.woodDarkHex);
  woodTex.repeat.set(6, 5);
  const tileTex = createInteriorTileTexture(cfg.tileBase, '#b8ab94', cfg.accentHex);
  tileTex.repeat.set(6, 5);

  const extTex = ({
    kim: createSculptedRockWallTexture,
    moc: createAncientBarkWallTexture,
    thuy: () => createInteriorTileTexture('#d7f0fa', '#7dd3fc', '#38bdf8'),
    hoa: createSculptedRockWallTexture,
    tho: () => createInteriorTileTexture('#e0be8d', '#a67540', '#14b8a6')
  })[theme]?.() ?? null;
  if (extTex) {
    extTex.wrapS = extTex.wrapT = THREE.RepeatWrapping;
    extTex.repeat.set(2, 1);
  }

  const wallExtMat = new THREE.MeshStandardMaterial({
    color: theme === 'hoa' ? 0x6b2f26 : theme === 'capital' ? cfg.wallColor : 0xffffff,
    map: extTex,
    roughness: 0.62,
    metalness: theme === 'kim' ? 0.16 : 0.06
  });
  const wallIntMat = new THREE.MeshStandardMaterial({ color: cfg.innerWallColor, roughness: 0.68, metalness: 0.04 });
  const stoneLabMat = new THREE.MeshStandardMaterial({ color: 0x3b3d4a, roughness: 0.78, metalness: 0.08 });
  const woodFloorMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.58 });
  const tileFloorMat = new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.36, metalness: 0.08 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x52321a, roughness: 0.68 });
  const lightWoodMat = new THREE.MeshStandardMaterial({ color: 0x996b3f, roughness: 0.62 });
  const trimMat = new THREE.MeshStandardMaterial({ color: cfg.trimColor, roughness: 0.28, metalness: 0.78 });
  const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf2ece1, roughness: 0.38 });
  const sofaMat = new THREE.MeshStandardMaterial({ color: cfg.sofaColor, roughness: 0.78 });
  const bed1Mat = new THREE.MeshStandardMaterial({ color: cfg.bedFabric, roughness: 0.75 });
  const bed2Mat = new THREE.MeshStandardMaterial({ color: cfg.bed2Fabric, roughness: 0.75 });
  const roofMat = new THREE.MeshStandardMaterial({ color: cfg.roofColor, roughness: 0.45, metalness: 0.18 });
  const accentGlowMat = new THREE.MeshStandardMaterial({
    color: cfg.accentColor, emissive: cfg.accentColor, emissiveIntensity: 1.25, roughness: 0.18
  });
  const waterTubMat = new THREE.MeshPhysicalMaterial({
    color: 0x67e8f9, emissive: 0x0ea5e9, emissiveIntensity: 0.48, roughness: 0.1, clearcoat: 1.0, transparent: true, opacity: 0.85
  });
  const glassWinMat = new THREE.MeshPhysicalMaterial({
    color: 0xdff4ff, roughness: 0.08, transparent: true, opacity: 0.35, clearcoat: 1.0
  });

  const BASE_Y = -5.4;
  const F1 = 0.0;
  const F2 = 4.6;
  const ROOF_Y = 9.2;

  // Helpers for walls, doors, lamps & furniture (matching exact physics AABBs!)
  const addWall = (x0, x1, y0, y1, z0, z1, mat = wallIntMat, blockCam = true) => {
    const w = Math.abs(x1 - x0);
    const h = Math.abs(y1 - y0);
    const d = Math.abs(z1 - z0);
    if (w < 0.02 || h < 0.02 || d < 0.02) return;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    m.receiveShadow = true;
    m.castShadow = mat === wallExtMat;
    house.add(m);
    phys.addBox(x0, x1, y0, y1, z0, z1, { blockCam });
  };

  const addWindowWallX = (x0, x1, zC, y0, y1, mat = wallExtMat, thick = 0.45) => {
    const span = x1 - x0;
    const mid = (x0 + x1) / 2;
    const winW = Math.min(3.4, span * 0.45);
    const w0 = mid - winW / 2;
    const w1 = mid + winW / 2;
    addWall(x0, w0, y0, y1, zC - thick / 2, zC + thick / 2, mat);
    addWall(w1, x1, y0, y1, zC - thick / 2, zC + thick / 2, mat);
    addWall(w0, w1, y0, y0 + 1.25, zC - thick / 2, zC + thick / 2, mat);
    addWall(w0, w1, y0 + 3.45, y1, zC - thick / 2, zC + thick / 2, mat);
    // Solid transparent glass pane blocking walk-through while letting sunlit views in!
    const pane = new THREE.Mesh(new THREE.BoxGeometry(winW, 2.2, 0.08), glassWinMat);
    pane.position.set(mid, y0 + 2.35, zC);
    house.add(pane);
    phys.addBox(w0, w1, y0 + 1.25, y0 + 3.45, zC - 0.15, zC + 0.15, { blockCam: false });
  };

  const addDoorWallX = (x0, x1, zC, y0, y1, doorX, doorW = 2.6, doorH = 3.1, mat = wallIntMat, thick = 0.36) => {
    const d0 = doorX - doorW / 2;
    const d1 = doorX + doorW / 2;
    if (d0 > x0 + 0.08) addWall(x0, d0, y0, y1, zC - thick / 2, zC + thick / 2, mat);
    if (x1 > d1 + 0.08) addWall(d1, x1, y0, y1, zC - thick / 2, zC + thick / 2, mat);
    if (y1 > y0 + doorH + 0.08) addWall(d0, d1, y0 + doorH, y1, zC - thick / 2, zC + thick / 2, mat);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.3, 0.18, thick + 0.12), trimMat);
    frame.position.set(doorX, y0 + doorH, zC);
    house.add(frame);
  };

  const addDoorWallZ = (z0, z1, xC, y0, y1, doorZ, doorW = 2.6, doorH = 3.1, mat = wallIntMat, thick = 0.36) => {
    const d0 = doorZ - doorW / 2;
    const d1 = doorZ + doorW / 2;
    if (d0 > z0 + 0.08) addWall(xC - thick / 2, xC + thick / 2, y0, y1, z0, d0, mat);
    if (z1 > d1 + 0.08) addWall(xC - thick / 2, xC + thick / 2, y0, y1, d1, z1, mat);
    if (y1 > y0 + doorH + 0.08) addWall(xC - thick / 2, xC + thick / 2, y0 + doorH, y1, d0, d1, mat);
  };

  const addProp = (cx, baseY, cz, w, h, d, mat, solid = true) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(cx, baseY + h / 2, cz);
    m.receiveShadow = true;
    house.add(m);
    if (solid) phys.addBoxCenter(cx, baseY + h / 2, cz, w, h, d, { blockCam: false });
    return m;
  };

  const addCeilingLamp = (x, ceilY, z, hex = 0xffe8a3) => {
    const lamp = new THREE.Group();
    lamp.position.set(x, ceilY - 0.55, z);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.55, 8), trimMat);
    rod.position.y = 0.28;
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), new THREE.MeshBasicMaterial({ color: hex }));
    lamp.add(rod, orb);
    house.add(lamp);
  };

  const addFloorSlab = (x0, x1, z0, z1, topY, mat, thick = 0.36) => {
    const w = x1 - x0;
    const d = z1 - z0;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, thick, d), mat);
    m.position.set((x0 + x1) / 2, topY - thick / 2, (z0 + z1) / 2);
    m.receiveShadow = true;
    house.add(m);
    phys.addFloor(x0, x1, z0, z1, topY, thick);
  };

  // =========================================================================
  // 1. UNDERGROUND MAGIC RESEARCH BASEMENT (HẦM NGẦM NGHIÊN CỨU PHÉP THUẬT, Y = -4.6m)
  // =========================================================================
  // Carve terrain below entire house footprint so descending stairs into Y = -4.6 works seamlessly!
  phys.addBasementCut(-10.2, 10.2, -8.2, 8.2, BASE_Y);

  addFloorSlab(-10.0, 10.0, -8.0, 8.0, BASE_Y, stoneLabMat, 0.45);
  // Solid underground stone vault outer walls!
  addWall(-10.2, -9.8, BASE_Y, F1, -8.2, 8.2, stoneLabMat);
  addWall(9.8, 10.2, BASE_Y, F1, -8.2, 8.2, stoneLabMat);
  addWall(-10.2, 10.2, BASE_Y, F1, -8.2, -7.8, stoneLabMat);
  addWall(-10.2, 10.2, BASE_Y, F1, 7.8, 8.2, stoneLabMat);

  phys.addRoomZone({
    minX: -9.8, maxX: 9.8, minY: BASE_Y, maxY: F1 - 0.1, minZ: -7.8, maxZ: 7.8,
    building: cfg.buildingName, floor: 'Hầm Ngầm', room: 'Hầm Ngầm Nghiên Cứu Phép Thuật'
  });

  // Glowing 5-Element Alchemy Transmutation Magic Circle in center of Basement!
  const labCircle = new THREE.Mesh(
    new THREE.RingGeometry(2.4, 2.85, 40),
    new THREE.MeshBasicMaterial({ color: cfg.accentColor, side: THREE.DoubleSide })
  );
  labCircle.rotation.x = -Math.PI / 2;
  labCircle.position.set(1.2, BASE_Y + 0.04, 0.2);
  const labInnerRing = new THREE.Mesh(
    new THREE.RingGeometry(1.1, 1.35, 32),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
  );
  labInnerRing.rotation.x = -Math.PI / 2;
  labInnerRing.position.set(1.2, BASE_Y + 0.05, 0.2);
  house.add(labCircle, labInnerRing);

  // Floating Arcane Grimoire Lectern & Levitating Crystal Core at center of Magic Circle!
  addProp(1.2, BASE_Y, 0.2, 1.0, 1.25, 0.85, darkWoodMat);
  const floatCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 1), accentGlowMat);
  floatCrystal.position.set(1.2, BASE_Y + 2.15, 0.2);
  house.add(floatCrystal);
  animatedRefs.push({ mesh: floatCrystal, baseY: BASE_Y + 2.15, type: 'float' });

  // Alchemy Brewing Workbench & Glowing Potion Bottles along East Basement Wall!
  addProp(8.2, BASE_Y, 0.0, 2.2, 1.05, 11.2, darkWoodMat);
  const potionCols = [0x2ecc71, 0x38bdf8, 0xf5c542, 0xff4733, 0xa855f7];
  for (let p = 0; p < 8; p++) {
    const flask = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.24, 0.52, 10),
      new THREE.MeshStandardMaterial({ color: potionCols[p % 5], emissive: potionCols[p % 5], emissiveIntensity: 1.2 })
    );
    flask.position.set(8.2, BASE_Y + 1.32, -4.4 + p * 1.25);
    house.add(flask);
  }

  // Arcane Crystal Specimen Shelves along South Basement Wall (offset left/right so center camera view stays 100% clear!)
  [-4.6, 5.2].forEach((sx, idx) => {
    addProp(sx, BASE_Y, 6.9, 3.2, 3.2, 0.85, darkWoodMat);
    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 1),
      new THREE.MeshStandardMaterial({ color: potionCols[idx], emissive: potionCols[idx], emissiveIntensity: 1.4 })
    );
    orb.position.set(sx, BASE_Y + 2.5, 6.35);
    house.add(orb);
  });

  // Add warm indoor point light inside Underground Arcane Research Lab so crystals & potions shine vividly!
  const labLight = new THREE.PointLight(cfg.accentColor, 2.2, 24, 1.2);
  labLight.position.set(1.2, F1 - 1.1, 0.5);
  house.add(labLight);

  // Glowing Basement Crystal Wall Lamps
  addCeilingLamp(1.2, F1 - 0.65, 0.2, cfg.accentColor);
  addCeilingLamp(5.8, F1 - 0.65, -4.0, 0x7dd3fc);
  addCeilingLamp(-3.2, F1 - 0.65, 4.0, 0xffe49c);

  // Solid Vaulted Stone Basement Ceiling Underside at Y = -0.85m (cleanly below exterior grass lawn at -0.74m!)
  const baseCeil = new THREE.Mesh(new THREE.BoxGeometry(16.2, 0.22, 16.0), stoneLabMat);
  baseCeil.position.set(1.9, -0.85, 0);
  house.add(baseCeil);
  phys.addBox(-6.2, 10.0, -0.96, -0.72, -8.0, 8.0, { blockCam: true });

  interactablesLocal.push({
    id: `house_lab_${theme}`,
    label: '🔮 Nghiên Cứu Phép Thuật & Luyện Kim tại Hầm Ngầm',
    pos: new THREE.Vector3(1.2, BASE_Y, 0.2),
    radius: 4.0,
    type: 'magic_research'
  });

  // =========================================================================
  // 2. TẦNG 1 (F1 = 0.0m): PHÒNG KHÁCH + PHÒNG BẾP & ĂN + PHÒNG TẮM + CẦU THANG!
  // =========================================================================
  // Floor 1 Slabs leaving clean stairwell opening at x ∈ [-9.8, -6.2], z ∈ [-7.6, +0.6] for Basement Stairs!
  addFloorSlab(-6.2, 10.0, -8.0, 8.0, F1, woodFloorMat, 0.36);
  addFloorSlab(-10.0, -6.2, 0.6, 8.0, F1, woodFloorMat, 0.36);

  // Basement staircase follows the same endpoints and rise as the physics ramp.
  for (let s = 0; s < 14; s++) {
    const u = (s + 0.5) / 14;
    const step = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.32, 0.66), stoneLabMat);
    step.position.set(-8.0, F1 - 0.16 - u * (F1 - BASE_Y), 0.6 - u * 7.8);
    house.add(step);
  }
  phys.addRamp(-9.6, -6.4, -7.4, 0.8, 'z', 0.6, -7.2, F1, BASE_Y);
  // Protective waist-high railing along East edge of Basement Stairwell opening!
  addWall(-6.35, -6.1, F1, F1 + 1.05, -7.6, 0.4, darkWoodMat, false);

  // Outer Walls of Floor 1 (Y = 0 -> 4.6)
  addDoorWallX(-10.0, 10.0, 7.8, F1, F2, -1.6, 3.2, 3.4, wallExtMat, 0.48); // Front Entrance Doorway!
  addWindowWallX(-10.0, 10.0, -7.8, F1, F2, wallExtMat, 0.48);
  addWall(-10.0, -9.55, F1, F2, -7.8, 7.8, wallExtMat);
  addWall(9.55, 10.0, F1, F2, -7.8, 7.8, wallExtMat);

  // Gilded House Entrance Nameplate Plaque above Front Door + Real Interactive Hinged Double Doors!
  const housePlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(4.8, 1.2),
    new THREE.MeshBasicMaterial({
      map: createRoomSignTexture(cfg.buildingName, `Chủ nhân: ${ownerName}`, cfg.accentHex),
      side: THREE.DoubleSide
    })
  );
  housePlaque.position.set(-1.6, F1 + 3.95, 8.15);
  house.add(housePlaque);

  // REAL HINGED 3D DOUBLE FRONT DOOR WITH LIVE SOLID PHYSICS COLLIDER (Blocks walking when CLOSED!)
  const doors = [];
  const frontDoor = buildRealisticDoor3D({
    x: -1.6, y: F1, z: 7.8,
    width: 3.12, height: 3.35,
    axis: 'x', isDouble: true, startOpen: false,
    woodMat: darkWoodMat, frameMat: lightWoodMat, metalMat: trimMat,
    phys, id: `front_door_${theme}`,
    label: `🚪 Mở / Đóng Cửa Chính (${cfg.buildingName})`
  });
  frontDoor.interactable.homeTitle = cfg.buildingName;
  frontDoor.interactable.villa = true;
  house.add(frontDoor.group);
  doors.push(frontDoor.doorRef);
  interactablesLocal.push(frontDoor.interactable);

  // Interior Partition Walls on Floor 1 + Real Hinged Bathroom Door with Solid Physics!
  addDoorWallX(-6.0, 2.0, -0.8, F1, F2, -2.0, 2.4, 3.1, wallIntMat, 0.3);
  const bathDoor = buildRealisticDoor3D({
    x: -2.0, y: F1, z: -0.8,
    width: 2.32, height: 3.05,
    axis: 'x', isDouble: false, startOpen: false,
    woodMat: lightWoodMat, frameMat: darkWoodMat, metalMat: trimMat,
    phys, id: `bath_door_${theme}`,
    label: '🚪 Mở / Đóng Cửa Phòng Tắm'
  });
  house.add(bathDoor.group);
  doors.push(bathDoor.doorRef);
  interactablesLocal.push(bathDoor.interactable);
  // Separate Phòng Bếp (East: x ∈ [+2.0, +6.4]) with wide open kitchen archway!
  addDoorWallZ(-7.6, 7.6, 2.0, F1, F2, 2.4, 3.6, 3.2, wallIntMat, 0.3);

  // --- ROOM 1A: PHÒNG KHÁCH (Grand Living Room, x ∈ [-6.0, +2.0], z ∈ [-0.8, +7.6]) ---
  phys.addRoomZone({
    minX: -6.0, maxX: 2.0, minY: F1, maxY: F2 - 0.1, minZ: -0.8, maxZ: 7.6,
    building: cfg.buildingName, floor: 'Tầng 1', room: 'Phòng Khách'
  });
  // Woven Living Room Carpet
  const rug1 = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 4.2), bed1Mat);
  rug1.rotation.x = -Math.PI / 2;
  rug1.position.set(-2.0, F1 + 0.03, 3.6);
  house.add(rug1);
  // Sculpted 3D Rolled-Arm Sofa + Coffee Table with Tea Set!
  const livingSofa = buildRealisticSofa3D({ x: -2.0, y: F1, z: 1.4, rotY: 0, fabricMat: sofaMat, woodMat: darkWoodMat });
  house.add(livingSofa);
  phys.addBoxCenter(-2.0, F1 + 0.5, 1.4, 3.7, 1.0, 1.2, { blockCam: false });
  addProp(-2.0, F1, 3.6, 2.2, 0.58, 1.25, lightWoodMat);
  // Teapot & Cups
  const teapot = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), trimMat);
  teapot.position.set(-2.0, F1 + 0.74, 3.6);
  house.add(teapot);
  // Stone Hearth Fireplace on East Partition with Live Flickering Flame!
  addProp(1.3, F1, 5.2, 1.1, 2.8, 2.4, marbleMat);
  const hearthFire = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.42, 1),
    new THREE.MeshBasicMaterial({ color: 0xff771a })
  );
  hearthFire.position.set(0.8, F1 + 0.65, 5.2);
  house.add(hearthFire);
  animatedRefs.push({ mesh: hearthFire, baseY: F1 + 0.65, type: 'flame' });
  addCeilingLamp(-2.0, F2, 3.6);
  interactablesLocal.push({
    id: `house_sofa_${theme}`,
    label: '🪑 Ngồi nghỉ trên Sofa Phòng Khách',
    pos: new THREE.Vector3(-2.0, F1, 1.6),
    seatPos: new THREE.Vector3(-2.0, F1 + 0.65, 1.55),
    seatFacing: 0,
    radius: 3.4,
    type: 'sit_seat'
  });

  // --- ROOM 1B: PHÒNG BẾP, PHÒNG ĂN & KHO CHỨA ĐỒ (Kitchen, Dining & Storage Vault!) ---
  phys.addRoomZone({
    minX: 2.0, maxX: 6.5, minY: F1, maxY: F2 - 0.1, minZ: -7.6, maxZ: 7.6,
    building: cfg.buildingName, floor: 'Tầng 1', room: 'Phòng Bếp • Phòng Ăn • Kho Chứa Đồ'
  });
  // Sculpted 3D Brick Kitchen Hearth, Hanging Iron Cauldron, Butcher Block & Copper Pans!
  const hearth3D = buildRealisticKitchenHearth3D({
    x: 4.3, y: F1, z: -6.8, rotY: 0, stoneMat: marbleMat, woodMat: lightWoodMat, metalMat: trimMat
  });
  house.add(hearth3D);
  phys.addBoxCenter(4.3, F1 + 0.55, -6.8, 3.9, 1.1, 1.3, { blockCam: false });
  interactablesLocal.push({
    id: `house_stove_${theme}`,
    label: '🍳 Nấu Ăn tại Bếp Nguyên Tố (Chế biến Nông sản, Cá & Thịt)',
    pos: new THREE.Vector3(4.3, F1, -5.6),
    radius: 3.8,
    type: 'cook_stove'
  });

  // Real 3D Kho Chứa Đồ (Arched Chests, Lathe Barrels, Braced Crates & Grain Racks along Center-East Pantry!)
  const storageVault = buildRealisticStorageVault3D({
    x: 4.5, y: F1, z: -1.6, rotY: -Math.PI / 2, woodMat: lightWoodMat, darkWoodMat, metalMat: trimMat
  });
  house.add(storageVault);
  phys.addBoxCenter(5.6, F1 + 1.2, -1.6, 1.4, 2.4, 3.2, { blockCam: false });
  interactablesLocal.push({
    id: `house_storage_${theme}`,
    label: '📦 Mở Kho Chứa Đồ & Rương Bảo Quản Vật Phẩm',
    pos: new THREE.Vector3(4.3, F1, -1.6),
    radius: 3.6,
    type: 'open_storage'
  });

  // Real 3D Dining Table + 4 Sculpted Slatted Chairs + Ceramic Tableware!
  const dining3D = buildRealisticTableAndChairs3D({
    x: 4.2, y: F1, z: 4.2, woodMat: darkWoodMat, cushionMat: sofaMat
  });
  house.add(dining3D);
  phys.addBoxCenter(4.2, F1 + 0.5, 4.2, 2.3, 1.0, 3.1, { blockCam: false });
  addCeilingLamp(4.2, F2, -3.5);
  addCeilingLamp(4.2, F2, 4.2);

  // --- ROOM 1C: PHÒNG TẮM (Marble Spa Bathhouse, x ∈ [-6.0, +2.0], z ∈ [-7.6, -0.8]) ---
  phys.addRoomZone({
    minX: -6.0, maxX: 2.0, minY: F1, maxY: F2 - 0.1, minZ: -7.6, maxZ: -0.8,
    building: cfg.buildingName, floor: 'Tầng 1', room: 'Phòng Tắm Suối Ấm'
  });
  // Marble Tile Bath Floor Overlay
  const bathTile = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 6.4), tileFloorMat);
  bathTile.rotation.x = -Math.PI / 2;
  bathTile.position.set(-2.0, F1 + 0.03, -4.2);
  house.add(bathTile);
  // Luxurious Steaming Hot-Spring Marble Soaking Tub!
  addProp(-3.6, F1, -5.4, 3.8, 0.78, 2.8, marbleMat);
  const tubWater = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 2.3), waterTubMat);
  tubWater.rotation.x = -Math.PI / 2;
  tubWater.position.set(-3.6, F1 + 0.80, -5.4);
  house.add(tubWater);
  // Vanity Counter + Glowing Mirror along East Bath Wall
  addProp(1.2, F1, -4.6, 1.0, 1.0, 2.6, marbleMat);
  const mirror = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.4), glassWinMat);
  mirror.rotation.y = -Math.PI / 2;
  mirror.position.set(1.75, F1 + 1.95, -4.6);
  house.add(mirror);
  addCeilingLamp(-2.0, F2, -4.2, 0xbaf2ff);

  // Floor 1 -> Floor 2 Staircase along East Wall: x ∈ [+6.7, +9.4], z = +6.6 (Y=0) ascending North to z = -1.4 (Y=4.6)!
  for (let s = 0; s < 14; s++) {
    const u = (s + 0.5) / 14;
    const step = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.32, 0.66), lightWoodMat);
    step.position.set(8.05, F1 - 0.16 + u * (F2 - F1), 6.6 - u * 8.0);
    house.add(step);
  }
  phys.addRamp(6.6, 9.5, -1.6, 6.8, 'z', 6.6, -1.4, F1, F2);

  // =========================================================================
  // 3. TẦNG 2 (F2 = 4.6m): 2 PHÒNG NGỦ ĐẦY ĐỦ NỘI THẤT + CẦU THANG LÊN SÂN THƯỢNG!
  // =========================================================================
  // Floor 2 Slabs leaving clean stairwell opening at x ∈ [+6.5, +9.6], z ∈ [-1.6, +6.8]!
  addFloorSlab(-10.0, 6.5, -8.0, 8.0, F2, woodFloorMat, 0.36);
  addFloorSlab(6.5, 10.0, -8.0, -1.6, F2, woodFloorMat, 0.36);
  addFloorSlab(6.5, 10.0, 6.8, 8.0, F2, woodFloorMat, 0.36);
  // Safety railing along West side of F1->F2 Stairwell opening!
  addWall(6.4, 6.62, F2, F2 + 1.05, -1.4, 6.8, darkWoodMat, false);

  // Outer Walls of Floor 2 (Y = 4.6 -> 9.2)
  addWindowWallX(-10.0, 10.0, 7.8, F2, ROOF_Y, wallExtMat, 0.48);
  addWindowWallX(-10.0, 10.0, -7.8, F2, ROOF_Y, wallExtMat, 0.48);
  addWall(-10.0, -9.55, F2, ROOF_Y, -7.8, 7.8, wallExtMat);
  addWall(9.55, 10.0, F2, ROOF_Y, -7.8, 7.8, wallExtMat);

  // Hallway Partition Walls + Real Hinged Bedroom 1 & Bedroom 2 Doors with Solid Physics!
  addDoorWallX(-6.0, 6.4, 1.8, F2, ROOF_Y, 0.4, 2.5, 3.1, wallIntMat, 0.3);
  addDoorWallX(-6.0, 6.4, -1.6, F2, ROOF_Y, 0.4, 2.5, 3.1, wallIntMat, 0.3);
  const bed1Door = buildRealisticDoor3D({
    x: 0.4, y: F2, z: 1.8, width: 2.42, height: 3.05, axis: 'x', isDouble: false, startOpen: false,
    woodMat: darkWoodMat, frameMat: lightWoodMat, metalMat: trimMat, phys,
    id: `bed1_door_${theme}`, label: '🚪 Mở / Đóng Cửa Phòng Ngủ 1'
  });
  const bed2Door = buildRealisticDoor3D({
    x: 0.4, y: F2, z: -1.6, width: 2.42, height: 3.05, axis: 'x', isDouble: false, startOpen: false,
    woodMat: lightWoodMat, frameMat: darkWoodMat, metalMat: trimMat, phys,
    id: `bed2_door_${theme}`, label: '🚪 Mở / Đóng Cửa Phòng Ngủ 2'
  });
  house.add(bed1Door.group, bed2Door.group);
  doors.push(bed1Door.doorRef, bed2Door.doorRef);
  interactablesLocal.push(bed1Door.interactable, bed2Door.interactable);

  // --- ROOM 2A: PHÒNG NGỦ 1 — PHÒNG CHỦ NHÂN (Master Bedroom, x ∈ [-6.0, +6.4], z ∈ [1.8, 7.6]) ---
  phys.addRoomZone({
    minX: -6.0, maxX: 6.4, minY: F2, maxY: ROOF_Y - 0.1, minZ: 1.8, maxZ: 7.6,
    building: cfg.buildingName, floor: 'Tầng 2', room: 'Phòng Ngủ 1 (Phòng Chủ Nhân)'
  });
  // Sculpted 3D 4-Poster Bed with Carved Headboard, Plump Pillows, Quilt & Nightstand Lamp!
  const masterBed3D = buildRealisticBed3D({
    x: -2.8, y: F2, z: 5.4, rotY: Math.PI, quiltHex: cfg.bedFabric, woodMat: darkWoodMat, trimMat
  });
  house.add(masterBed3D);
  phys.addBoxCenter(-2.8, F2 + 0.7, 5.4, 2.8, 1.4, 3.6, { blockCam: false });
  // Wardrobe Closet & Writing Desk
  addProp(4.6, F2, 6.4, 2.4, 3.1, 1.1, darkWoodMat);
  addProp(4.4, F2, 3.2, 2.2, 0.95, 1.2, lightWoodMat);
  addCeilingLamp(0.2, ROOF_Y, 4.8);

  interactablesLocal.push({
    id: `house_bed_${theme}`,
    label: '🛏 Ngủ nghỉ trên Giường Chủ Nhân (Hồi sức & Tua sang Sáng hôm sau)',
    pos: new THREE.Vector3(-2.8, F2, 4.8),
    radius: 3.8,
    type: 'sleep_bed'
  });

  // --- ROOM 2B: PHÒNG NGỦ 2 — PHÒNG ĐỒNG ĐỘI / KHÁCH (Guest Bedroom, x ∈ [-6.0, +6.4], z ∈ [-7.6, -1.6]) ---
  phys.addRoomZone({
    minX: -6.0, maxX: 6.4, minY: F2, maxY: ROOF_Y - 0.1, minZ: -7.6, maxZ: -1.6,
    building: cfg.buildingName, floor: 'Tầng 2', room: 'Phòng Ngủ 2 (Phòng Khách / Đồng Đội)'
  });
  const guestBed3D = buildRealisticBed3D({
    x: -2.6, y: F2, z: -5.4, rotY: 0, quiltHex: cfg.bed2Fabric, woodMat: lightWoodMat, trimMat
  });
  house.add(guestBed3D);
  phys.addBoxCenter(-2.6, F2 + 0.7, -5.4, 2.8, 1.4, 3.6, { blockCam: false });
  addProp(4.5, F2, -6.2, 2.8, 3.0, 0.9, darkWoodMat); // Bookshelf
  addProp(4.2, F2, -3.2, 2.2, 0.92, 1.2, lightWoodMat); // Study Desk
  addCeilingLamp(0.2, ROOF_Y, -4.6);
  interactablesLocal.push({
    id: `house_bed2_${theme}`,
    label: '🛏 Ngủ nghỉ tại Phòng Ngủ 2',
    pos: new THREE.Vector3(-2.6, F2, -4.6),
    radius: 3.8,
    type: 'sleep_bed'
  });

  // Floor 2 -> Rooftop Staircase in West Stair Atrium: x ∈ [-9.5, -6.5], z = +0.8 (Y=F2) ascending North to z = -7.2 (Y=ROOF_Y)!
  for (let s = 0; s < 14; s++) {
    const u = (s + 0.5) / 14;
    const step = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.32, 0.66), lightWoodMat);
    step.position.set(-8.0, F2 - 0.16 + u * (ROOF_Y - F2), 0.8 - u * 8.0);
    house.add(step);
  }
  phys.addRamp(-9.6, -6.4, -7.4, 1.0, 'z', 0.8, -7.2, F2, ROOF_Y);

  // =========================================================================
  // 4. SÂN THƯỢNG (PANORAMIC ROOFTOP TERRACE, Y = +9.2m)!
  // =========================================================================
  // Rooftop Slabs leaving clean stairwell opening at x ∈ [-9.6, -6.2], z ∈ [-7.4, +1.0]!
  addFloorSlab(-6.2, 10.0, -8.0, 8.0, ROOF_Y, tileFloorMat, 0.38);
  addFloorSlab(-10.0, -6.2, 1.0, 8.0, ROOF_Y, tileFloorMat, 0.38);
  // Protective Rooftop Stairwell Balustrade
  addWall(-6.35, -6.1, ROOF_Y, ROOF_Y + 1.15, -7.6, 1.0, trimMat, false);
  // Perimeter Rooftop Safety Balustrades (1.15m tall solid parapet around all 4 edges!)
  addWall(-10.0, 10.0, ROOF_Y, ROOF_Y + 1.15, 7.6, 8.0, wallExtMat, false);
  addWall(-10.0, 10.0, ROOF_Y, ROOF_Y + 1.15, -8.0, -7.6, wallExtMat, false);
  addWall(-10.0, -9.6, ROOF_Y, ROOF_Y + 1.15, -8.0, 8.0, wallExtMat, false);
  addWall(9.6, 10.0, ROOF_Y, ROOF_Y + 1.15, -8.0, 8.0, wallExtMat, false);

  phys.addRoomZone({
    minX: -9.8, maxX: 9.8, minY: ROOF_Y, maxY: ROOF_Y + 6.0, minZ: -7.8, maxZ: 7.8,
    building: cfg.buildingName, floor: 'Sân Thượng', room: 'Sân Thượng Ngắm Cảnh & Vườn Hoa'
  });

  // Rooftop Wooden Pergola Gazebo + Brass Stargazing Telescope + Garden Planters + Lounge Chairs!
  [[-3.2, -3.5], [4.8, -3.5], [-3.2, 3.8], [4.8, 3.8]].forEach(([px, pz]) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 3.6, 10), darkWoodMat);
    col.position.set(px, ROOF_Y + 1.8, pz);
    house.add(col);
    phys.addCylinder(px, pz, 0.28, ROOF_Y, ROOF_Y + 3.6);
  });
  for (let b = -3.2; b <= 4.8; b += 1.6) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 7.8), lightWoodMat);
    beam.position.set(b, ROOF_Y + 3.6, 0.15);
    house.add(beam);
  }
  // Rooftop Tea Table & Lounge Chairs
  addProp(0.8, ROOF_Y, 0.2, 2.2, 0.78, 2.2, lightWoodMat);
  addProp(-1.2, ROOF_Y, 0.2, 0.9, 1.0, 1.8, sofaMat);
  addProp(2.8, ROOF_Y, 0.2, 0.9, 1.0, 1.8, sofaMat);
  interactablesLocal.push({
    id: `house_rooftop_seat_${theme}`,
    label: '🪑 Ngồi thưởng trà & ngắm cảnh trên Sân Thượng',
    pos: new THREE.Vector3(-1.2, ROOF_Y, 0.2),
    seatPos: new THREE.Vector3(-1.2, ROOF_Y + 0.65, 0.2),
    seatFacing: Math.PI / 2,
    radius: 3.4,
    type: 'sit_seat'
  });
  // Brass Stargazing Telescope overlooking the vista!
  const teleStand = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.42, 1.45, 8), trimMat);
  teleStand.position.set(6.8, ROOF_Y + 0.72, 5.2);
  const teleTube = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.85, 12), trimMat);
  teleTube.position.set(6.8, ROOF_Y + 1.65, 5.3);
  teleTube.rotation.x = -0.58;
  house.add(teleStand, teleTube);
  // Rooftop Flower Planter Boxes along corners
  [[-7.8, 6.2], [7.8, -6.2], [7.8, 6.2]].forEach(([fx, fz]) => {
    addProp(fx, ROOF_Y, fz, 2.2, 0.65, 1.4, darkWoodMat);
    const bush = new THREE.Mesh(new THREE.SphereGeometry(0.72, 10, 8), new THREE.MeshStandardMaterial({ color: 0x34a853, roughness: 0.8 }));
    bush.scale.set(1.3, 0.75, 0.85);
    bush.position.set(fx, ROOF_Y + 0.9, fz);
    house.add(bush);
  });

  // =========================================================================
  // 5. BESPOKE ICONIC ARCHITECTURAL EXTERIOR SHELL PER ELEMENT / CAPITAL!
  // =========================================================================
  if (theme === 'capital') {
    // 🏛️ LUMINARIA CAPITAL ARCHITECTURE: Classical Golden Pilasters, Cornice Bands, Timber Trim, Lanterns & Blue-Gold Turrets!
    decorateVilla(house, trimMat, darkWoodMat, roofMat, marbleMat);
    // Timber-and-gold architectural framing beams + shuttered window frames on Front Facade!
    [-10.1, -5.2, 3.8, 10.1].forEach((cx) => {
      [-7.9, 7.9].forEach((cz) => {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.65, ROOF_Y + 1.2, 0.65), darkWoodMat);
        pil.position.set(cx, (ROOF_Y + 1.2) / 2, cz);
        house.add(pil);
      });
    });
    // Decorative Gilded Window Trim & Warm Wall Lanterns flanking Front Portico!
    const winTrim = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.25, 0.25), trimMat);
    winTrim.position.set(0, F2 + 1.15, 8.15);
    const winCrown = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.28, 0.35), roofMat);
    winCrown.position.set(0, F2 + 3.55, 8.18);
    house.add(winTrim, winCrown);
    [-4.2, 1.0].forEach((lx) => {
      const lOrb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), accentGlowMat);
      lOrb.position.set(lx, 2.8, 8.35);
      house.add(lOrb);
    });
    // Twin Decorative Sapphire-and-Gold Roof Turrets crowning all 4 corners!
    [-9.2, 9.2].forEach((tx) => {
      [-7.2, 7.2].forEach((tz) => {
        const cap = new THREE.Mesh(new THREE.ConeGeometry(2.2, 4.4, 8), roofMat);
        cap.position.set(tx, ROOF_Y + 3.0, tz);
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.4, 8), trimMat);
        tip.position.set(tx, ROOF_Y + 5.8, tz);
        house.add(cap, tip);
      });
    });
    // Front Marble Entrance Portico Columns & Peaked Gable Roof!
    [-3.6, 0.4].forEach((px) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 4.4, 12), marbleMat);
      col.position.set(px, 2.2, 9.5);
      house.add(col);
      phys.addCylinder(px, 9.5, 0.45, 0, 4.5);
    });
    const porchRoof = new THREE.Mesh(new THREE.ConeGeometry(3.6, 1.8, 4), roofMat);
    porchRoof.rotation.y = Math.PI / 4;
    porchRoof.scale.set(1.35, 1, 0.85);
    porchRoof.position.set(-1.6, 5.2, 9.0);
    house.add(porchRoof);
  } else if (theme === 'kim') {
    // 🪨 HỆ KIM — HÌNH DẠNG TẢNG ĐÁ MẸ NGUYÊN KHỐI KHỔNG LỒ CÓ GÂN VÀNG PHÁT SÁNG!
    const rockMat = new THREE.MeshStandardMaterial({ map: createSculptedRockWallTexture(), roughness: 0.78, metalness: 0.16 });
    const boulderClusters = [
      { x: -11.4, y: 4.5, z: -2.0, sx: 3.4, sy: 6.2, sz: 8.6 },
      { x: 11.4, y: 4.5, z: -1.0, sx: 3.6, sy: 6.4, sz: 9.2 },
      { x: 0.0, y: 4.8, z: -9.8, sx: 11.6, sy: 6.6, sz: 3.4 },
      { x: -7.8, y: 4.4, z: 8.8, sx: 4.2, sy: 5.8, sz: 2.6 },
      { x: 5.8, y: 4.4, z: 8.8, sx: 5.6, sy: 5.8, sz: 2.8 }
    ];
    boulderClusters.forEach((b, idx) => {
      const geo = new THREE.DodecahedronGeometry(1.0, 1);
      const mesh = new THREE.Mesh(geo, rockMat);
      mesh.scale.set(b.sx, b.sy, b.sz);
      mesh.position.set(b.x, b.y, b.z);
      mesh.rotation.set(idx * 0.25, idx * 0.6, 0);
      mesh.castShadow = true;
      house.add(mesh);

      // Glowing golden mineral crystal seam protruding from the giant boulder!
      const vein = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), accentGlowMat);
      vein.scale.set(0.55, 2.2, 0.55);
      vein.position.set(b.x * 1.06, b.y + 2.2, b.z * 1.04);
      vein.rotation.z = idx % 2 === 0 ? 0.35 : -0.35;
      house.add(vein);
    });
    // Giant Stone Archway Capstone Framing Front Entrance!
    const archTop = new THREE.Mesh(new THREE.DodecahedronGeometry(2.6, 1), rockMat);
    archTop.scale.set(2.4, 0.72, 0.85);
    archTop.position.set(-1.6, 5.2, 8.8);
    house.add(archTop);
  } else if (theme === 'moc') {
    // 🌳 HỆ MỘC — HÌNH DẠNG CÂY CỔ THỤ KHỔNG LỒ (GỐC RỄ BỌC QUANH + TÁN LÁ XANH MÁT PHỦ TRÊN SÂN THƯỢNG!)
    const barkMat = new THREE.MeshStandardMaterial({ map: createAncientBarkWallTexture(), roughness: 0.88 });
    const leafTex = createLeafClusterTexture('green');
    const leafMat = new THREE.MeshStandardMaterial({ map: leafTex, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.82 });

    // Thick Sculpted Living Tree Trunk Buttresses & Sprawling Gnarled Roots wrapping the house!
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      // Keep front entrance doorway (a near PI/2 -> z = +8, x = -1.6) completely open!
      const bx = Math.cos(a) * 10.6;
      const bz = Math.sin(a) * 8.6;
      if (bz > 6.2 && Math.abs(bx + 1.6) < 3.6) continue;

      const buttress = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 2.1, 10.8, 8), barkMat);
      buttress.position.set(bx, 5.2, bz);
      buttress.rotation.z = Math.cos(a) * 0.14;
      buttress.rotation.x = -Math.sin(a) * 0.14;
      house.add(buttress);

      // Sprawling Surface Root radiating onto the meadow!
      const rootCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(bx, 2.2, bz),
        new THREE.Vector3(bx * 1.25, 0.8, bz * 1.25),
        new THREE.Vector3(bx * 1.52, -0.2, bz * 1.52)
      ]);
      house.add(new THREE.Mesh(new THREE.TubeGeometry(rootCurve, 12, 0.78, 7, false), barkMat));
    }
    // Majestic Giant Tree Canopy Crown overhanging the eaves & arching high ABOVE the rooftop (Y = 10..22m)!
    const trunkCrown = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 2.2, 6.8, 10), barkMat);
    trunkCrown.position.set(0, ROOF_Y + 5.8, -6.5);
    house.add(trunkCrown);
    // Lush foliage clusters draping around upper treehouse eaves so it immediately reads as a Giant Living Tree!
    for (let c = 0; c < 26; c++) {
      const ca = (c / 26) * Math.PI * 2;
      const isEave = c < 10;
      const rad = isEave ? 11.2 : 5.5 + (c % 3) * 5.0;
      const yPos = isEave ? ROOF_Y + 1.8 + (c % 2) * 1.4 : ROOF_Y + 6.2 + (c % 3) * 2.2;
      const card = new THREE.Mesh(new THREE.PlaneGeometry(isEave ? 8.5 : 12.5, isEave ? 8.5 : 12.5), leafMat);
      card.position.set(Math.cos(ca) * rad, yPos, Math.sin(ca) * rad * 0.85);
      card.rotation.set(((c % 3) - 1) * 0.45, ca, 0);
      house.add(card);
    }
    // Curved living branch arch framing the Hobbit/Elven treehouse entrance!
    const doorBranch = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.45, 8, 18, Math.PI), barkMat);
    doorBranch.position.set(-1.6, 2.2, 8.2);
    house.add(doorBranch);
  } else if (theme === 'thuy') {
    // 🐚 HỆ THỦY — HÌNH DẠNG VỎ SÒ NGỌC TRAI KHỔNG LỒ & SAN HÔ PHÁT SÁNG!
    const shellMat = new THREE.MeshPhysicalMaterial({ color: 0xe6f7ff, roughness: 0.16, metalness: 0.12, clearcoat: 1.0 });
    const coralMat = new THREE.MeshStandardMaterial({ color: 0xff6b8b, emissive: 0xbe123c, emissiveIntensity: 0.35, roughness: 0.55 });
    // Giant Sculpted Fluted Nautilus Shell Rib Arches framing the house!
    for (let r = 0; r < 7; r++) {
      const a = -Math.PI * 0.42 + (r / 6) * Math.PI * 0.84;
      const rib = new THREE.Mesh(new THREE.TorusGeometry(10.8, 0.95, 12, 28, Math.PI), shellMat);
      rib.position.set(0, 0.5, -0.5);
      rib.rotation.y = a;
      house.add(rib);
    }
    // Giant Luminous Pearl crowning the rear roofline!
    const giantPearl = new THREE.Mesh(
      new THREE.SphereGeometry(2.8, 24, 18),
      new THREE.MeshPhysicalMaterial({ color: 0xf8fbff, emissive: 0x38bdf8, emissiveIntensity: 0.45, roughness: 0.06, clearcoat: 1.0 })
    );
    giantPearl.position.set(0, ROOF_Y + 2.8, -6.4);
    house.add(giantPearl);
    // Glowing Coral Clusters around the foundation
    [-11.2, 11.2].forEach((cx) => {
      const coral = new THREE.Mesh(new THREE.DodecahedronGeometry(2.2, 1), coralMat);
      coral.position.set(cx, 1.8, 5.2);
      house.add(coral);
    });
  } else if (theme === 'hoa') {
    // 🔥 HỆ HỎA — HÌNH DẠNG HẮC DIỆN THẠCH NÚI LỬA & CÁNH PHƯỢNG HOÀNG RỰC CHÁY!
    const obsMat = new THREE.MeshStandardMaterial({ color: 0x1e1414, roughness: 0.42, metalness: 0.35 });
    [-10.8, 10.8].forEach((sx) => {
      [-6.5, 0.0, 6.5].forEach((sz) => {
        const spire = new THREE.Mesh(new THREE.ConeGeometry(2.0, 14.5, 6), obsMat);
        spire.position.set(sx, 7.0, sz);
        spire.rotation.z = -Math.sign(sx) * 0.14;
        house.add(spire);
      });
      // Sweeping upturned crimson-gold Phoenix Wing roof eaves!
      const wing = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.55, 16.8), roofMat);
      wing.position.set(sx * 0.96, ROOF_Y + 1.8, 0);
      wing.rotation.z = Math.sign(sx) * 0.38;
      house.add(wing);
    });
    const magmaCrest = new THREE.Mesh(new THREE.OctahedronGeometry(1.8, 1), accentGlowMat);
    magmaCrest.position.set(0, ROOF_Y + 3.2, -7.2);
    house.add(magmaCrest);
  } else if (theme === 'tho') {
    // 🏜️ HỆ THỔ — HÌNH DẠNG PHÁO ĐÀI SA THẠCH & MÁI VÒM ỐC ĐẢO XANH!
    const sandMat = new THREE.MeshStandardMaterial({ color: 0xd6a972, roughness: 0.78 });
    [-9.8, 9.8].forEach((cx) => {
      [-7.6, 7.6].forEach((cz) => {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.1, ROOF_Y + 1.4, 10), sandMat);
        col.position.set(cx, (ROOF_Y + 1.4) / 2, cz);
        const dome = new THREE.Mesh(new THREE.SphereGeometry(1.85, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), trimMat);
        dome.position.set(cx, ROOF_Y + 1.4, cz);
        house.add(col, dome);
      });
    });
  }

  // Subtle Floating Beacon Icon High Above House so Player Always Spots Their Home Easily!
  const glowSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createGlowSpriteTexture('#ffffff', cfg.accentHex, 'rgba(0,0,0,0)'),
      transparent: true, blending: THREE.AdditiveBlending, opacity: 0.45, depthWrite: false
    })
  );
  glowSprite.scale.set(5.5, 5.5, 1);
  glowSprite.position.set(0, ROOF_Y + 7.5, 0);
  house.add(glowSprite);

  batchRigid(house, [...doors.flatMap(d => [d.pivotL, d.pivotR]), ...animatedRefs.map(a => a.mesh)]);
  return {
    house,
    physics: phys.data,
    animatedRefs,
    interactablesLocal,
    doors,
    entranceOffset: new THREE.Vector3(-1.6, 0, 11.2),
    themeConfig: cfg
  };
}
