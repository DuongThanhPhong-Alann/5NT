import { buildHearths } from './fireQuestModels.js';
import { FIRE_QUESTS } from '../data/fireQuests.js';
import { cutVillaStairwell, terrainSampler, terrainGrain, cragGeometry, buildApproach } from './landscape.js';
import { buildDesertPalmTree, buildRealisticTree } from './natureBuilder.js';
import { createLocalPhysicsCollector } from './physics3D.js';
import { hipRoof, box } from './sanctumDetails.js';
import { batchRigid, compactDevice, registerDetails } from '../graphics/sceneTools.js';
import * as THREE from 'three';
import { ELEMENTS, KINGDOM_NPCS } from '../data/loreData.js';
import {
  createBuildingFacadeTexture,
  createRoofTileTexture,
  createLeafClusterTexture,
  createGlowSpriteTexture
} from '../graphics/textures.js';
import { buildDetailedAnimeCharacter, buildStoryCharacter } from './heroBuilder.js';
import { buildHeroHouse } from './houseBuilder.js';
import { buildWalkableVillageHouse3D } from './interiorProps3D.js';
import { getElementOutfit } from '../data/fashionCatalog.js';
import { buildKingdomEcosystem } from './ecosystemBuilder.js';
import { buildMerfolk } from './merfolk.js';
import { plantRows } from './fieldCrops.js';

/**
 * Builds one of the five elemental kingdoms in full 3D with realm-specific
 * terrain scale, InstancedMesh settlements, landmarks, and ecology:
 * - Stonework Kingdom (Kim) + Monolith Boulder Hero Villa
 * - Naturalia Kingdom (Moc) + Giant Ancient Tree Hero Villa
 * - Oceana Kingdom (Thuy — Gate Isle + Interactive Miracle Fruit Tree + Underwater Coral City + Pearl-Shell Hero Villa!)
 * - Ignis Caldera (Hoa — five distinct volcanoes + Obsidian-Spire Hero Villa!)
 * - Terrasand Oasis (Tho — five ancient districts, a river, desert oases and the Earth Crown Palace)
 */
export function buildElementalKingdom(kingdomId, { waterShaderMat, createPortalVortexShader, ownerName = 'Người Được Chọn' }) {
  const compactScene = compactDevice || kingdomId === 'hoa' || kingdomId === 'tho';
  const root = new THREE.Group();
  const zones = [];
  const colliders = [];
  const interactables = [];
  const animatedObjects = [];
  const villagers = [];
  const swimmingFish = [];
  const windmills = [];
  const poiMarkers = []; // For the minimap!
  let crystalOceanMat = null;
  let hearths = null;
  const villagePhysicsList = [];
  const dockHeights = new Map();
  let mocRiverPoints = [];

  const el = ELEMENTS[kingdomId];
  const dummy = new THREE.Object3D();
  const tmpColor = new THREE.Color();

  let seed = kingdomId.charCodeAt(0) * 1337 + kingdomId.charCodeAt(1) * 97;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const mocDistrictCenters = [[-1550, -1500], [-80, -250], [1320, -1250], [1450, 1450]];
  const kimPeaks = [
    { x: 0, z: -1580, height: 730, radius: 1450 },
    { x: -1780, z: -900, height: 430, radius: 1040 },
    { x: 1730, z: -1160, height: 460, radius: 1020 },
    { x: -1600, z: 970, height: 510, radius: 1060 },
    { x: 1570, z: 1550, height: 390, radius: 960 },
    { x: 260, z: -2730, height: 360, radius: 850 }
  ];
  const hoaVolcanoes = [
    { name: 'Hỏa Sơn Đệ Nhất', x: 0, z: -1550, radius: 820, height: 900, vent: 225, share: 0.30, lava: 0xff4b1f, rock: 0x23191b },
    { name: 'Xích Diệm Sơn', x: 1620, z: -820, radius: 680, height: 620, vent: 165, share: 0.20, lava: 0xff321c, rock: 0x321b19 },
    { name: 'Hắc Nham Sơn', x: -1580, z: -820, radius: 690, height: 570, vent: 175, share: 0.20, lava: 0xff7626, rock: 0x17191c },
    { name: 'Tử Viêm Sơn', x: -1510, z: 1280, radius: 660, height: 540, vent: 158, share: 0.15, lava: 0xa33cff, rock: 0x211723 },
    { name: 'Bạch Diệm Sơn', x: 1530, z: 1290, radius: 650, height: 500, vent: 150, share: 0.15, lava: 0xffa34b, rock: 0x282527 }
  ];
  const thoDistricts = [
    { name: 'Đại Sa Mạc', cx: -1750, cz: 1450, share: 0.25, count: 8, minR: 260, maxR: 620, color: '#d8a25a', low: 0x8a5b39, mid: 0xc38c4f, high: 0xe3bd78 },
    { name: 'Đại Hẻm Núi', cx: 1480, cz: 850, share: 0.20, count: 15, minR: 280, maxR: 690, color: '#d17c4d', low: 0x624237, mid: 0xa76443, high: 0xd28a59 },
    { name: 'Đồng Bằng Đất Mẹ', cx: -1400, cz: -600, share: 0.20, count: 25, minR: 300, maxR: 790, color: '#8e995e', low: 0x4d573e, mid: 0x7f8750, high: 0xb1a36b },
    { name: 'Cao Nguyên Địa Tầng', cx: 1650, cz: -1450, share: 0.20, count: 12, minR: 330, maxR: 650, color: '#b77150', low: 0x514039, mid: 0x966049, high: 0xd19a68 },
    { name: 'Thành Phố Thổ Hoàng', cx: 0, cz: 0, share: 0.15, count: 40, minR: 350, maxR: 780, color: '#c68346', low: 0x514035, mid: 0x936044, high: 0xc99560 }
  ];
  const thoOasisSites = [
    { x: 0, z: -30, r: 44, label: 'Đại Ốc Đảo Hoàng Kim' },
    { x: -170, z: 100, r: 34, label: 'Ốc Đảo Chăn Nuôi' },
    { x: 160, z: -150, r: 36, label: 'Hồ Ngư Nghiệp Sa Mạc' },
    { x: -2080, z: 1480, r: 62, label: 'Ốc Đảo Cồn Đỏ' },
    { x: -1610, z: 1970, r: 48, label: 'Ốc Đảo Thềm Trăng' },
    { x: -2300, z: 950, r: 54, label: 'Hồ Sa Mạc Cổ' }
  ];
  const thoRiverPoints = [
    [1650,-1560],[1800,-1120],[1490,-700],[1420,-150],[1430,760],
    [980,880],[520,630],[250,290],[-100,120],[-620,-90],[-1200,-420],
    [-1550,30],[-1770,800],[-1810,1520]
  ];

  // Flat scenic estate location for this Kingdom's Bespoke Elemental Hero Villa!
  const houseSpot = kingdomId === 'tho'
    ? { x: 58, z: 24 }
    : kingdomId === 'thuy'
      ? { x: 40, z: 8 }
      : { x: 44, z: -10 };

  // --- 1. PROCEDURAL HEIGHT FUNCTION PER KINGDOM ---
  const elevation = (x, z) => {
    const r = Math.hypot(x, z);
    if (kingdomId === 'thuy') {
      // Flat scenic beachfront pad on Gate Isle for Oceana Pearl-Shell Hero Villa at (40, 8)!
      const dVilla = Math.hypot(x - houseSpot.x, z - houseSpot.z);
      if (dVilla < 18) return 2.4;
      // Gate Isle falls through a broad continental slope into the 165m abyssal basin.
      const distIsle = Math.hypot(x, z - 5);
      if (distIsle < 95) return Math.max(0.2, (1 - distIsle / 95) * 3.8);
      if (distIsle < 140) {
        const t = (distIsle - 95) / 45;
        return 0.2 * (1 - t) - 16.5 * t;
      }
      if (distIsle < 310) {
        const t = (distIsle - 140) / 170;
        const easedSlope = t * t * (3 - 2 * t);
        return -16.5 - easedSlope * 148.5;
      }
      // Layered abyssal plains at ten times the former seabed depth.
      return -165 + Math.sin(x * 0.015) * Math.cos(z * 0.015) * 2.2 + Math.sin((x + z) * 0.009) * 1.1;
    }

    // Keep central arrival & village zone smooth while outer terrain rises dramatically!
    const outerFactor = Math.max(0, Math.min(1, (r - 190) / 380));
    if (kingdomId === 'kim') {
      const base = (Math.sin(x * 0.0028) * Math.cos(z * 0.0022) * 18 +
        Math.sin((x + z) * 0.0055) * 8 + Math.cos((x - z) * 0.0013) * 10) * Math.min(1, r / 520);
      let mountain = 0;
      for (const peak of kimPeaks) {
        const d = Math.hypot(x - peak.x, z - peak.z);
        if (d < peak.radius) mountain = Math.max(mountain, peak.height * Math.pow(1 - d / peak.radius, 1.38));
      }
      const terrace = Math.sin(x * 0.0015 + z * 0.0011) * Math.sin(z * 0.0018) * 12;
      return Math.max(-18, base + mountain + terrace * (mountain > 24 ? 0.55 : 1));
    }
    if (kingdomId === 'kim') {
      const caveHomes = [];
      clusters.forEach((cl, ci) => {
        poiMarkers.push({ x: cl.cx, z: cl.cz, color: ['#b9d4e5','#63c5da','#a5a7a4','#a7906e','#c47ba5'][ci], label: cl.name });
        for (let i = 0; i < cl.count; i++) {
          const a = i * 2.39996 + ci * 0.91 + rand() * 0.16;
          const radius = cl.minR + Math.sqrt(rand()) * (cl.maxR - cl.minR);
          const hx = cl.cx + Math.cos(a) * radius;
          const hz = cl.cz + Math.sin(a) * radius;
          const hy = getHeight(hx, hz);
          const w = 15 + rand() * 8;
          const h = 12 + rand() * 8;
          const d = 11 + rand() * 8;
          const rot = Math.atan2(cl.cx - hx, cl.cz - hz) + (rand() - 0.5) * 0.18;
          caveHomes.push({ x: hx, y: hy, z: hz, w, h, d, rot, style: i % 10, district: ci });
          colliders.push({ x: hx, z: hz, r: Math.max(w, d) * 0.66, top: hy + h + 3 });
        }
      });

      const total = caveHomes.length;
      const rockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0.08 });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x171b22, roughness: 0.97 });
      const archMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, metalness: 0.18 });
      const ledgeMat = new THREE.MeshStandardMaterial({ color: 0x6b7074, roughness: 0.9 });
      const gemMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.48, roughness: 0.22, metalness: 0.22 });
      const rockGeo = new THREE.IcosahedronGeometry(1, 1);
      const mouthGeo = new THREE.SphereGeometry(1, 12, 8);
      const archGeo = new THREE.TorusGeometry(1, 0.12, 7, 20, Math.PI);
      const ledgeGeo = new THREE.BoxGeometry(1, 1, 1);
      const pillarGeo = new THREE.CylinderGeometry(0.72, 1.05, 1, 6);
      const gemGeo = new THREE.OctahedronGeometry(1, 1);
      const rockFronts = new THREE.InstancedMesh(rockGeo, rockMat, total * 2);
      const mouths = new THREE.InstancedMesh(mouthGeo, darkMat, total);
      const arches = new THREE.InstancedMesh(archGeo, archMat, total);
      const ledges = new THREE.InstancedMesh(ledgeGeo, ledgeMat, total);
      const pillars = new THREE.InstancedMesh(pillarGeo, archMat, total * 2);
      const gems = new THREE.InstancedMesh(gemGeo, gemMat, total * 4);
      const gemColors = [0xe44b67, 0x4ca8ff, 0x49c889, 0xa988ff, 0xe5b353, 0x65d5d4, 0xc5e5f3];
      let pillarIndex = 0, gemIndex = 0;
      caveHomes.forEach((hp, i) => {
        const front = hp.d * 0.37;
        dummy.position.set(hp.x, hp.y + hp.h * 0.36, hp.z + front);
        dummy.rotation.set(0, hp.rot, 0);
        dummy.scale.set(hp.w * (0.36 + (hp.style % 3) * 0.025), hp.h * 0.35, 0.48);
        dummy.updateMatrix();
        mouths.setMatrixAt(i, dummy.matrix);

        dummy.position.set(hp.x, hp.y + hp.h * 0.18, hp.z + front * 0.72);
        dummy.scale.set(hp.w * (0.47 + (hp.style % 2) * 0.035), hp.h * (0.5 + (hp.style % 3) * 0.035), 1);
        dummy.updateMatrix();
        arches.setMatrixAt(i, dummy.matrix);
        arches.setColorAt(i, tmpColor.setHex([0x74818a,0x5d6e7b,0x8c8374,0x706678,0x7e806e][hp.district]));

        dummy.position.set(hp.x, hp.y + 0.75, hp.z + front + 2);
        dummy.scale.set(hp.w * 0.62, 1.5 + (hp.style % 3) * 0.25, 5.5 + (hp.style % 2));
        dummy.updateMatrix();
        ledges.setMatrixAt(i, dummy.matrix);
        ledges.setColorAt(i, tmpColor.setHex([0x6c7279,0x64737a,0x79766f,0x706d79,0x746b76][hp.district]));

        for (let side = -1; side <= 1; side += 2) {
          dummy.position.set(hp.x + Math.sin(hp.rot + Math.PI / 2) * side * hp.w * 0.45,
            hp.y + hp.h * (0.19 + (hp.style % 3) * 0.025), hp.z + Math.cos(hp.rot + Math.PI / 2) * side * hp.w * 0.45);
          dummy.rotation.set(0, hp.rot, 0);
          dummy.scale.set(1, hp.h * (0.36 + (hp.style % 2) * 0.08), 1);
          dummy.updateMatrix();
          pillars.setMatrixAt(pillarIndex, dummy.matrix);
          pillars.setColorAt(pillarIndex++, tmpColor.setHex([0x87929b,0x7394a0,0x9b9485,0x81768e,0x8a7780][hp.district]));
        }
        for (let g = 0; g < 4; g++) {
          const side = g % 2 === 0 ? -1 : 1;
          const high = g > 1;
          const lateral = side * hp.w * (high ? 0.35 : 0.52);
          const forward = front + (high ? 1.2 : 2.8);
          dummy.position.set(hp.x + Math.sin(hp.rot + Math.PI / 2) * lateral + Math.sin(hp.rot) * forward,
            hp.y + hp.h * (high ? 0.66 : 0.16), hp.z + Math.cos(hp.rot + Math.PI / 2) * lateral + Math.cos(hp.rot) * forward);
          dummy.rotation.set((rand() - 0.5) * 0.25, hp.rot + rand() * 0.4, (rand() - 0.5) * 0.24);
          dummy.scale.set(1.2 + rand() * 1.6, 2.6 + rand() * 3.5, 1.3 + rand() * 1.8);
          dummy.updateMatrix();
          gems.setMatrixAt(gemIndex, dummy.matrix);
          gems.setColorAt(gemIndex++, tmpColor.setHex(gemColors[(i + g * 2 + hp.district) % gemColors.length]));
        }
        for (let r = 0; r < 2; r++) {
          dummy.position.set(hp.x + (r ? 1 : -1) * hp.w * 0.68, hp.y + hp.h * (0.26 + r * 0.18), hp.z - hp.d * 0.18);
          dummy.rotation.set(rand() * 0.5, rand() * Math.PI, rand() * 0.5);
          dummy.scale.set(3 + rand() * 2, 2.5 + rand() * 3, 4 + rand() * 3);
          dummy.updateMatrix();
          rockFronts.setMatrixAt(i * 2 + r, dummy.matrix);
          rockFronts.setColorAt(i * 2 + r, tmpColor.setHex([0x555e66,0x4a5969,0x625f58,0x5f5964,0x554d59][hp.district]));
        }
      });
      pillars.count = pillarIndex;
      gems.count = gemIndex;
      root.add(rockFronts, mouths, arches, ledges, pillars, gems);
      return;
    }

    if (kingdomId === 'moc') {
      // A broad, gentle relief scaled to the tenfold forest realm.
      const wave = Math.sin(x * 0.00145) * 18 + Math.cos(z * 0.0017) * 15 + Math.sin((x - z) * 0.0011) * 9;
      let distance = Infinity;
      for (const [cx, cz] of mocDistrictCenters) distance = Math.min(distance, Math.hypot(x - cx, z - cz));
      return wave * (0.32 + 0.68 * Math.min(1, distance / 900));
    }
    if (kingdomId === 'hoa') {
      const base = (Math.sin(x * 0.0027) * Math.cos(z * 0.002) * 15 +
        Math.sin((x + z) * 0.0046) * 7 + Math.cos((x - z) * 0.0017) * 9) * Math.min(1, r / 520);
      let volcanicRelief = 0;
      for (const volcano of hoaVolcanoes) {
        const d = Math.hypot(x - volcano.x, z - volcano.z);
        let h = 0;
        if (d < volcano.vent) h = volcano.height * (0.76 + 0.24 * d / volcano.vent);
        else if (d < volcano.radius) h = volcano.height * (volcano.radius - d) / (volcano.radius - volcano.vent);
        volcanicRelief = Math.max(volcanicRelief, h);
      }
      const ashRidge = Math.sin(x * 0.0013 + z * 0.0018) * Math.sin(z * 0.0021) * 12;
      return Math.max(-22, base + volcanicRelief + ashRidge * (volcanicRelief > 40 ? 0.35 : 1));
    }
    if (kingdomId === 'tho') {
      const citySmooth = Math.min(1, r / 480);
      const base = (Math.sin(x * 0.0025) * 12 + Math.cos(z * 0.0022) * 10 + Math.sin((x-z) * 0.0016) * 7) * citySmooth;
      const desertD = Math.hypot(x + 1750, z - 1450);
      const desertWeight = THREE.MathUtils.clamp(1 - desertD / 1650, 0, 1);
      const dunes = (Math.sin((x + z * 0.22) * 0.0065) * 29 + Math.sin((x - z * 0.12) * 0.0028) * 17 + Math.cos(z * 0.0022) * 10) * desertWeight;

      const plateauD = Math.hypot(x - 1650, z + 1450);
      let mesa = 0;
      if (plateauD < 560) mesa = 335 + Math.sin(x * 0.003) * 5 + Math.cos(z * 0.003) * 4;
      else if (plateauD < 1510) {
        const t = (plateauD - 560) / 950;
        mesa = 335 * (1 - t * t * (3 - 2 * t));
      }
      const terrace = plateauD > 560 && plateauD < 1510 ? Math.sin(plateauD * 0.025) * 8 : 0;

      const canyonRange = THREE.MathUtils.clamp((z + 1550) / 360, 0, 1) * THREE.MathUtils.clamp((1580 - z) / 360, 0, 1);
      const canyonX = 1430 + z * 0.1;
      const canyonD = Math.abs(x - canyonX);
      const canyonFloor = -118 * Math.exp(-((canyonD / 250) ** 2)) * canyonRange;
      const canyonWalls = 155 * (Math.exp(-(((canyonD - 430) / 190) ** 2)) + Math.exp(-(((canyonD + 430) / 190) ** 2))) * canyonRange;

      const plainsD = Math.hypot(x + 1400, z + 600);
      const plainsWeight = THREE.MathUtils.clamp(1 - plainsD / 1450, 0, 1);
      const fertileHills = (Math.sin(x * 0.004) * 10 + Math.cos(z * 0.0045) * 8) * plainsWeight;
      let oasisFlatten = 0;
      for (const oasis of thoOasisSites) {
        const d = Math.hypot(x - oasis.x, z - oasis.z);
        const flatten = d < oasis.r ? 1 : d < oasis.r + 64 ? 1 - (d - oasis.r) / 64 : 0;
        oasisFlatten = Math.max(oasisFlatten, flatten);
      }
      return (base + dunes + mesa + terrace + canyonFloor + canyonWalls + fertileHills) * (1 - oasisFlatten);
    }
    return (Math.sin(x * 0.012 + Math.cos(z * 0.008)) * 16 + Math.cos(z * 0.015) * 9) * outerFactor;
  };

  // --- 2. BUILD THE VERTEX-COLORED TERRAIN MESH ---
  const terrainSize = kingdomId === 'moc' || kingdomId === 'kim' || kingdomId === 'hoa' || kingdomId === 'tho' ? 7000 : 2200;
  const segs = kingdomId === 'moc' || kingdomId === 'kim' || kingdomId === 'hoa' || kingdomId === 'tho' ? (compactScene ? 240 : 360) : (compactScene ? 128 : 200);
  const tGeo = new THREE.PlaneGeometry(terrainSize, terrainSize, segs, segs);
  tGeo.rotateX(-Math.PI / 2);
  const pos = tGeo.attributes.position;
  const cols = new Float32Array(pos.count * 3);

  const biomeColors = {
    kim: { low: 0x59616a, mid: 0x78818a, high: 0xc2c9cc },
    moc: { low: 0x488c42, mid: 0x5ca64c, high: 0x3a6e39 },
    thuy: { low: 0x3b9bb8, mid: 0xd9cb9e, high: 0x52ad60 },
    hoa: { low: 0x29262a, mid: 0x493438, high: 0x8b5140 },
    tho: { low: 0xd9a866, mid: 0xc9924d, high: 0xa66f35 }
  }[kingdomId];

  const cLow = new THREE.Color(biomeColors.low);
  const cMid = new THREE.Color(biomeColors.mid);
  const cHigh = new THREE.Color(biomeColors.high);
  const mocZoneColors = [
    { x: -1550, z: -1500, low: new THREE.Color(0x234c37), mid: new THREE.Color(0x38714a), high: new THREE.Color(0x74a45e) },
    { x: -80, z: -250, low: new THREE.Color(0x37633c), mid: new THREE.Color(0x4f8248), high: new THREE.Color(0x8cb56a) },
    { x: 1320, z: -1250, low: new THREE.Color(0x638c42), mid: new THREE.Color(0x9ebd5d), high: new THREE.Color(0xe0ce78) },
    { x: 1450, z: 1450, low: new THREE.Color(0x466532), mid: new THREE.Color(0x789148), high: new THREE.Color(0xb1955f) }
  ];
  const kimZoneColors = [
    { x: -480, z: -1780, share: 0.25, low: new THREE.Color(0x4b5662), mid: new THREE.Color(0x71808a), high: new THREE.Color(0xd1d8db) },
    { x: 1320, z: -1030, share: 0.20, low: new THREE.Color(0x42536b), mid: new THREE.Color(0x5c7591), high: new THREE.Color(0xa6c1d0) },
    { x: 0, z: 420, share: 0.20, low: new THREE.Color(0x45484b), mid: new THREE.Color(0x686d70), high: new THREE.Color(0xa29d93) },
    { x: -1580, z: 1050, share: 0.20, low: new THREE.Color(0x57564c), mid: new THREE.Color(0x827965), high: new THREE.Color(0xb5a487) },
    { x: 1510, z: 1580, share: 0.15, low: new THREE.Color(0x493f4d), mid: new THREE.Color(0x6d596d), high: new THREE.Color(0xb37a99) }
  ];
  const hoaZoneColors = [
    { x: 0, z: -1550, share: 0.30, low: new THREE.Color(0x2c2020), mid: new THREE.Color(0x49302c), high: new THREE.Color(0x8e4733) },
    { x: 780, z: 100, share: 0.20, low: new THREE.Color(0x30211e), mid: new THREE.Color(0x623323), high: new THREE.Color(0x9e4b28) },
    { x: 0, z: 240, share: 0.20, low: new THREE.Color(0x30272a), mid: new THREE.Color(0x52363a), high: new THREE.Color(0x895047) },
    { x: -2060, z: 480, share: 0.15, low: new THREE.Color(0x272c27), mid: new THREE.Color(0x3f4b35), high: new THREE.Color(0x7b7940) },
    { x: 2020, z: 1880, share: 0.15, low: new THREE.Color(0x333034), mid: new THREE.Color(0x504447), high: new THREE.Color(0x87736a) }
  ];
  const thoZoneColors = thoDistricts.map(zone => ({
    x: zone.cx, z: zone.cz, share: zone.share,
    low: new THREE.Color(zone.low), mid: new THREE.Color(zone.mid), high: new THREE.Color(zone.high)
  }));

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = elevation(x, z);
    pos.setY(i, y);

    if (kingdomId === 'thuy') {
      if (y < -6) tmpColor.copy(cLow);
      else if (y < 1.2) tmpColor.copy(cMid);
      else tmpColor.copy(cHigh);
    } else if (kingdomId === 'kim') {
      let nearest = kimZoneColors[0];
      let nearestD = Infinity;
      for (const zone of kimZoneColors) {
        const d = Math.hypot(x - zone.x, z - zone.z) / Math.sqrt(zone.share);
        if (d < nearestD) { nearest = zone; nearestD = d; }
      }
      const tH = THREE.MathUtils.clamp(y / 520, 0, 1);
      tmpColor.copy(nearest.low).lerp(nearest.mid, Math.min(1, tH * 1.55));
      if (tH > 0.58) tmpColor.lerp(nearest.high, (tH - 0.58) * 1.9);
    } else if (kingdomId === 'hoa') {
      let nearest = hoaZoneColors[0];
      let nearestD = Infinity;
      for (const zone of hoaZoneColors) {
        const d = Math.hypot(x-zone.x,z-zone.z) / Math.sqrt(zone.share);
        if (d < nearestD) { nearest = zone; nearestD = d; }
      }
      const tH = THREE.MathUtils.clamp(y / 700,0,1);
      tmpColor.copy(nearest.low).lerp(nearest.mid,Math.min(1,tH*1.55));
      if (tH > 0.58) tmpColor.lerp(nearest.high,(tH-0.58)*1.9);
    } else if (kingdomId === 'moc') {
      let nearest = mocZoneColors[0];
      let nearestD = Infinity;
      for (const zone of mocZoneColors) {
        const d = Math.hypot(x - zone.x, z - zone.z);
        if (d < nearestD) { nearest = zone; nearestD = d; }
      }
      const tH = THREE.MathUtils.clamp((y + 42) / 76, 0, 1);
      tmpColor.copy(nearest.low).lerp(nearest.mid, Math.min(1, tH * 1.5));
      if (tH > 0.66) tmpColor.lerp(nearest.high, (tH - 0.66) * 2.8);
    } else if (kingdomId === 'tho') {
      let nearest = thoZoneColors[0], nearestD = Infinity;
      for (const zone of thoZoneColors) {
        const d = Math.hypot(x - zone.x, z - zone.z) / Math.sqrt(zone.share);
        if (d < nearestD) { nearest = zone; nearestD = d; }
      }
      const tH = THREE.MathUtils.clamp((y + 80) / 420, 0, 1);
      tmpColor.copy(nearest.low).lerp(nearest.mid, Math.min(1, tH * 1.55));
      if (tH > 0.58) tmpColor.lerp(nearest.high, (tH - 0.58) * 1.9);
      let oasisD = Infinity;
      for (const oasis of thoOasisSites) oasisD = Math.min(oasisD, Math.hypot(x - oasis.x, z - oasis.z));
      if (oasisD < 95) tmpColor.lerp(new THREE.Color(0x628752), 0.76);
    } else {
      const tH = Math.max(0, Math.min(1, y / 28));
      tmpColor.copy(cLow).lerp(cMid, Math.min(1, tH * 2)).lerp(cHigh, Math.max(0, tH * 2 - 1));
    }
    cols[i * 3] = tmpColor.r;
    cols[i * 3 + 1] = tmpColor.g;
    cols[i * 3 + 2] = tmpColor.b;
  }
  tGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  tGeo.computeVertexNormals();

  const getHeight = terrainSampler(tGeo, terrainSize, segs);
  const grain = terrainGrain(kingdomId);
  const terrainMesh = new THREE.Mesh(
    tGeo,
    new THREE.MeshStandardMaterial({ vertexColors: true, map: grain, bumpMap: compactScene ? null : grain, bumpScale: 0.08, roughness: 0.91 })
  );
  cutVillaStairwell(terrainMesh.material, houseSpot.x, houseSpot.z);
  terrainMesh.receiveShadow = true;
  root.add(terrainMesh);
  buildApproach(root,kingdomId,getHeight);

  // --- 3. RETURN PORTAL ARCHWAY BACK TO THÁNH ĐÔ NGUYÊN TỐ (At x=0, z=28) ---
  const spawnY = getHeight(0, 28);
  const retGroup = new THREE.Group();
  retGroup.position.set(0, spawnY, 28);
  const marbleMat = new THREE.MeshStandardMaterial({ color: 0xe3dac8, roughness: 0.4 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe2b33c, roughness: 0.25, metalness: 0.9 });

  [-3.2, 3.2].forEach((px) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 7.2, 10), marbleMat);
    col.position.set(px, 3.6, 0);
    retGroup.add(col);
  });
  const retArch = new THREE.Mesh(new THREE.TorusGeometry(3.25, 0.48, 10, 28, Math.PI), goldMat);
  retArch.position.set(0, 7.0, 0);
  retGroup.add(retArch);

  const retVortexMat = createPortalVortexShader(0xffe082);
  const retVortex = new THREE.Mesh(new THREE.CircleGeometry(2.8, 32), retVortexMat);
  retVortex.position.set(0, 4.0, 0);
  retGroup.add(retVortex);
  animatedObjects.push({ type: 'portal', mat: retVortexMat });

  root.add(retGroup);
  interactables.push({
    id: 'return_capital',
    label: 'Quay về Thánh Đô Nguyên Tố (Luminaria Sanctum)',
    pos: new THREE.Vector3(0, spawnY, 28),
    radius: 7.5,
    type: 'return_capital'
  });
  poiMarkers.push({ x: 0, z: 28, color: '#ffe484', label: 'Cổng về Thánh Đô' });

  // --- 4. SHARED HELPER: INSTANCED TRIBAL HOUSES, FARMS, BAZAARS, WINDMILLS, TREES & BOATS ---
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b4528, roughness: 0.82 });
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const unitCone = hipRoof(1,1,1);
  const unitDome = new THREE.SphereGeometry(0.62, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);

  const vSpots = kingdomId === 'thuy'
    ? [{ x: 32, z: 22 }, { x: -34, z: 20 }, { x: 28, z: -225 }]
    : [{ x: -34, z: 28 }, { x: 34, z: 32 }, { x: kingdomId === 'tho' ? -57 : -42, z: -38 }];

  // Keep destinations and their approach clear before scattering buildings or scenery.
  const sites = KINGDOM_NPCS[kingdomId].map(npc => [npc.pos.x, npc.pos.z]);
  if (kingdomId === 'hoa') {
    for (const quest of FIRE_QUESTS) {
      if (quest.region !== 'hoa') continue;
      for (const stop of quest.steps ?? [quest]) if (stop.at) sites.push(stop.at);
    }
  }
  if (kingdomId === 'thuy') sites.push([12,-14]);
  const nearSite = (x,z,r) => sites.some(([sx,sz]) => Math.hypot(sx-x,sz-z) < r);
  const occupied = (x,z,r) => nearSite(x,z,r+6) ||
    Math.hypot(x-houseSpot.x,z-houseSpot.z) < r+17 ||
    vSpots.some(v => Math.hypot(x-v.x,z-v.z) < r+12) ||
    colliders.some(c => Math.hypot(x-c.x,z-c.z) < c.r+r+1) ||
    (kingdomId === 'thuy' && Math.hypot(x,z+295) < r+72);
  const market = { kim:[120,40], moc:[140,45], thuy:[-85,-205], hoa:[140,50], tho:[150,55] }[kingdomId];
  const fields = { kim:[-185,145], moc:[1450,1450], hoa:[-180,135], tho:[-1400,-600] }[kingdomId];
  const inDistrict = (x,z,r) =>
    (Math.abs(x-market[0]) < r+30 && Math.abs(z-market[1]) < r+18) ||
    (kingdomId === 'thuy' && Math.abs(x+280) < r+37 && Math.abs(z+375) < r+26) ||
    (fields && Math.abs(x-fields[0]) < r+(kingdomId==='moc'?470:97) && z > fields[1]-(kingdomId==='moc'?570:72)-r && z < fields[1]+(kingdomId==='moc'?570:72)+r);

  const buildTribalSettlements = ({ wallHex, accentHex, winHex, roofHex, roofDark, useDomeRoof = false, clusters = [] }) => {
    const fMat = new THREE.MeshStandardMaterial({ map: createBuildingFacadeTexture(wallHex, accentHex, winHex), roughness: 0.72 });
    const rMat = new THREE.MeshStandardMaterial({ map: createRoofTileTexture(roofHex, roofDark), roughness: 0.65 });

    const houses = [];
    if (kingdomId !== 'kim' && kingdomId !== 'moc' && kingdomId !== 'hoa') {
      clusters.forEach((cl) => {
        poiMarkers.push({ x: cl.cx, z: cl.cz, color: cl.color || el.color, label: cl.name });
        for (let i = 0; i < cl.count; i++) {
          const a = (i / cl.count) * Math.PI * 2 + rand() * 0.35;
          const rad = cl.minR + rand() * (cl.maxR - cl.minR);
          const hx = cl.cx + Math.cos(a) * rad;
          const hz = cl.cz + Math.sin(a) * rad;
          if (Math.hypot(hx,hz-12)<22 || (Math.abs(hx)<14 && hz>-235 && hz<40)) continue;
          if (kingdomId==='tho' && (Math.hypot(hx,hz+30)<54 || Math.hypot(hx+170,hz-100)<44 ||
              Math.hypot(hx-160,hz+150)<46)) continue;
          if (occupied(hx,hz,10) || inDistrict(hx,hz,10)) continue;
          const hy = getHeight(hx, hz);
          const w = 8 + rand() * 5.5;
          const h = 7.5 + rand() * 7;
          const d = 8 + rand() * 5;
          if (houses.some(o => Math.hypot(o.x-hx,o.z-hz) <
            0.56 * (Math.hypot(w,d) + Math.hypot(o.w,o.d)))) continue;
          houses.push({ x: hx, y: hy, z: hz, w, h, d, rot: Math.atan2(cl.cx - hx, cl.cz - hz) + (rand() - 0.5) * 0.4 });
          colliders.push({ x: hx, z: hz, r: Math.max(w, d) * 0.52, top:hy+h+4.5 });
        }
      });
    }

    if (kingdomId === 'moc') {
      const homes = [];
      const riverDistance = (x, z) => {
        let best = Infinity;
        for (let i = 0; i < mocRiverPoints.length - 1; i++) {
          const [ax, az] = mocRiverPoints[i];
          const [bx, bz] = mocRiverPoints[i + 1];
          const dx = bx - ax, dz = bz - az;
          const t = THREE.MathUtils.clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1), 0, 1);
          best = Math.min(best, Math.hypot(x - (ax + dx * t), z - (az + dz * t)));
        }
        return best;
      };
      clusters.forEach((cl, ci) => {
        poiMarkers.push({ x: cl.cx, z: cl.cz, color: '#8bcb71', label: cl.name });
        for (let i = 0; i < cl.count; i++) {
          const a = i * 2.39996 + ci * 0.83 + rand() * 0.22;
          let radius = cl.minR + Math.sqrt(rand()) * (cl.maxR - cl.minR);
          let hx = cl.cx + Math.cos(a) * radius;
          let hz = cl.cz + Math.sin(a) * radius;
          for (let attempt = 0; attempt < 5 && riverDistance(hx, hz) < 90; attempt++) {
            radius += 65;
            hx = cl.cx + Math.cos(a + attempt * 0.27) * radius;
            hz = cl.cz + Math.sin(a + attempt * 0.27) * radius;
          }
          const hy = getHeight(hx, hz);
          const w = 12 + rand() * 8;
          const h = 10 + rand() * 9;
          const d = 12 + rand() * 8;
          const style = homes.length % 5;
          homes.push({ x: hx, y: hy, z: hz, w, h, d, rot: a + Math.PI * 0.5, style });
          colliders.push({ x: hx, z: hz, r: Math.max(w, d) * 0.43, top: hy + h + 5 });
        }
      });

      const total = homes.length;
      const treeGeo = new THREE.CylinderGeometry(1.1, 1.35, 1, 12);
      const mushroomGeo = new THREE.SphereGeometry(1, 14, 12);
      const leafGeo = new THREE.IcosahedronGeometry(1, 1);
      const capGeo = new THREE.SphereGeometry(1, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52);
      const rootGeo = new THREE.CylinderGeometry(0.18, 0.46, 1, 7);
      const platformGeo = new THREE.CylinderGeometry(1.2, 1.65, 1, 10);
      const barkMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.89 });
      const mushroomMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78 });
      const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.83 });
      const rootMat = new THREE.MeshStandardMaterial({ color: 0x68452e, roughness: 0.9 });
      const windowMat = new THREE.MeshStandardMaterial({ color: 0xe8f4b4, emissive: 0xb5d96d, emissiveIntensity: 0.35, roughness: 0.22 });
      const doorMat = new THREE.MeshStandardMaterial({ color: 0x4a3929, roughness: 0.82 });
      const trunkHomes = new THREE.InstancedMesh(treeGeo, barkMat, total);
      const mushroomHomes = new THREE.InstancedMesh(mushroomGeo, mushroomMat, total);
      const caps = new THREE.InstancedMesh(capGeo, mushroomMat, total);
      const foliage = new THREE.InstancedMesh(leafGeo, leafMat, total * 2);
      const roots = new THREE.InstancedMesh(rootGeo, rootMat, total * 3);
      const platforms = new THREE.InstancedMesh(platformGeo, barkMat, total);
      const windows = new THREE.InstancedMesh(new THREE.SphereGeometry(0.42, 10, 8), windowMat, total * 2);
      const doors = new THREE.InstancedMesh(new THREE.TorusGeometry(1.15, 0.16, 7, 18, Math.PI), doorMat, total);
      trunkHomes.count = mushroomHomes.count = caps.count = platforms.count = doors.count = 0;
      foliage.count = roots.count = windows.count = 0;
      const barkColors = [0x765239, 0x61442f, 0x8c6545, 0x5c4633, 0x936e4d];
      const leafColors = [0x4d9956, 0x74ad55, 0xb55268, 0x8460a7, 0xc49a42, 0x399d82];
      const up = new THREE.Vector3(0, 1, 0);
      const start = new THREE.Vector3();
      const end = new THREE.Vector3();
      const axis = new THREE.Vector3();
      homes.forEach((hp, i) => {
        const mushroom = hp.style === 1;
        const raised = hp.style === 3;
        const centerY = hp.y + hp.h * (mushroom ? 0.43 : 0.48) + (raised ? 5 : 0);
        dummy.position.set(hp.x, centerY, hp.z);
        dummy.rotation.set(0, hp.rot, 0);
        dummy.scale.set(hp.w * (mushroom ? 0.46 : 0.4), hp.h * (mushroom ? 0.42 : 0.51), hp.d * (mushroom ? 0.46 : 0.4));
        dummy.updateMatrix();
        if (mushroom) {
          mushroomHomes.setMatrixAt(mushroomHomes.count, dummy.matrix);
          mushroomHomes.setColorAt(mushroomHomes.count++, tmpColor.setHex([0xd6956d, 0xa47ac5, 0xdebf6b][i % 3]));
          dummy.position.y = hp.y + hp.h * 0.82;
          dummy.scale.set(hp.w * 0.63, hp.h * 0.36, hp.d * 0.63);
          dummy.updateMatrix();
          caps.setMatrixAt(caps.count, dummy.matrix);
          caps.setColorAt(caps.count++, tmpColor.setHex([0xd87967, 0x9a71bd, 0xe2c773][i % 3]));
        } else {
          trunkHomes.setMatrixAt(trunkHomes.count, dummy.matrix);
          trunkHomes.setColorAt(trunkHomes.count++, tmpColor.setHex(barkColors[i % barkColors.length]));
        }

        if (raised) {
          dummy.position.set(hp.x, hp.y + hp.h * 0.42, hp.z);
          dummy.rotation.set(0, hp.rot, 0);
          dummy.scale.set(hp.w * 0.62, 1.1, hp.d * 0.62);
          dummy.updateMatrix();
          platforms.setMatrixAt(platforms.count, dummy.matrix);
          platforms.setColorAt(platforms.count++, tmpColor.setHex(0x986f48));
        }
        for (let c = 0; c < 2; c++) {
          const angle = hp.rot + c * Math.PI;
          dummy.position.set(hp.x + Math.cos(angle) * hp.w * 0.45, hp.y + hp.h * 0.98, hp.z + Math.sin(angle) * hp.d * 0.45);
          dummy.rotation.set((rand() - 0.5) * 0.24, angle, (rand() - 0.5) * 0.2);
          dummy.scale.set(hp.w * (0.42 + rand() * 0.16), hp.h * 0.36, hp.d * 0.43);
          dummy.updateMatrix();
          foliage.setMatrixAt(foliage.count, dummy.matrix);
          foliage.setColorAt(foliage.count++, tmpColor.setHex(leafColors[(i + c * 2) % leafColors.length]));
        }
        for (let r = 0; r < 3; r++) {
          const angle = hp.rot + r * Math.PI * 2 / 3;
          start.set(hp.x, hp.y + 0.6, hp.z);
          end.set(hp.x + Math.cos(angle) * hp.w * 0.72, hp.y + 0.18, hp.z + Math.sin(angle) * hp.d * 0.72);
          axis.subVectors(end, start);
          dummy.position.copy(start).add(end).multiplyScalar(0.5);
          dummy.quaternion.setFromUnitVectors(up, axis.clone().normalize());
          dummy.scale.set(1, axis.length(), 1);
          dummy.updateMatrix();
          roots.setMatrixAt(roots.count++, dummy.matrix);
        }
        for (let w = 0; w < 2; w++) {
          const side = w ? 1 : -1;
          dummy.position.set(hp.x + side * Math.cos(hp.rot + Math.PI / 2) * hp.w * 0.23 + Math.sin(hp.rot) * hp.d * 0.39,
            hp.y + hp.h * 0.57, hp.z - side * Math.sin(hp.rot + Math.PI / 2) * hp.w * 0.23 + Math.cos(hp.rot) * hp.d * 0.39);
          dummy.rotation.set(0, hp.rot, 0);
          dummy.scale.set(1.4, 0.9, 0.35);
          dummy.updateMatrix();
          windows.setMatrixAt(windows.count, dummy.matrix);
          windows.setColorAt(windows.count++, tmpColor.setHex(0xe8f4b4));
        }
        dummy.position.set(hp.x + Math.sin(hp.rot) * hp.d * 0.4, hp.y + hp.h * 0.25, hp.z + Math.cos(hp.rot) * hp.d * 0.4);
        dummy.rotation.set(0, hp.rot, 0);
        dummy.scale.setScalar(0.84 + (i % 3) * 0.08);
        dummy.updateMatrix();
        doors.setMatrixAt(doors.count++, dummy.matrix);
      });
      root.add(trunkHomes, mushroomHomes, caps, foliage, roots, platforms, windows, doors);
      return;
    }

    if (kingdomId === 'thuy') {
      const shellBodyGeo = new THREE.SphereGeometry(1, 18, 14);
      const shellRoofGeo = new THREE.SphereGeometry(1, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.52);
      const postGeo = new THREE.CylinderGeometry(0.56, 0.82, 1, 9);
      const ribGeo = new THREE.CylinderGeometry(0.045, 0.075, 1, 6);
      const windowGeo = new THREE.SphereGeometry(0.42, 12, 10);
      const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.46, metalness: 0.04 });
      const shellMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.27, metalness: 0.1 });
      const coralMat = new THREE.MeshStandardMaterial({ color: 0xb96b82, roughness: 0.72 });
      const pearlMat = new THREE.MeshStandardMaterial({ color: 0xe8fcff, emissive: 0x5bc9e8, emissiveIntensity: 0.32, roughness: 0.18 });
      const doorMat = new THREE.MeshStandardMaterial({ color: 0x4d7182, roughness: 0.48 });
      const bodies = new THREE.InstancedMesh(shellBodyGeo, bodyMat, houses.length);
      const roofs = new THREE.InstancedMesh(shellRoofGeo, shellMat, houses.length);
      const posts = new THREE.InstancedMesh(postGeo, coralMat, houses.length * 4);
      const ribs = new THREE.InstancedMesh(ribGeo, pearlMat, houses.length * 8);
      const windows = new THREE.InstancedMesh(windowGeo, pearlMat, houses.length * 2);
      const doors = new THREE.InstancedMesh(new THREE.TorusGeometry(0.92, 0.14, 7, 18, Math.PI), doorMat, houses.length);
      const shellColors = [0xe7f7f5, 0xf4e9ef, 0xd9f2f3, 0xf5e8d3, 0xdde8fa];
      const ribAxis = new THREE.Vector3(0, 1, 0);
      const a = new THREE.Vector3();
      const b = new THREE.Vector3();
      const direction = new THREE.Vector3();

      houses.forEach((hp, i) => {
        dummy.position.set(hp.x, hp.y + hp.h * 0.5, hp.z);
        dummy.rotation.set(0, hp.rot, 0);
        dummy.scale.set(hp.w * 0.51, hp.h * 0.39, hp.d * 0.48);
        dummy.updateMatrix();
        bodies.setMatrixAt(i, dummy.matrix);
        bodies.setColorAt(i, tmpColor.setHex(shellColors[i % shellColors.length]));

        dummy.position.set(hp.x, hp.y + hp.h * 0.77, hp.z);
        dummy.rotation.set(0, hp.rot, 0);
        dummy.scale.set(hp.w * 0.58, hp.h * 0.49, hp.d * 0.58);
        dummy.updateMatrix();
        roofs.setMatrixAt(i, dummy.matrix);
        roofs.setColorAt(i, tmpColor.setHex(shellColors[(i + 2) % shellColors.length]));

        for (let p = 0; p < 4; p++) {
          const lx = p % 2 ? 1 : -1;
          const lz = p < 2 ? 1 : -1;
          const rx = (lx * hp.w * 0.31) * Math.cos(hp.rot) + (lz * hp.d * 0.31) * Math.sin(hp.rot);
          const rz = -(lx * hp.w * 0.31) * Math.sin(hp.rot) + (lz * hp.d * 0.31) * Math.cos(hp.rot);
          dummy.position.set(hp.x + rx, hp.y + hp.h * 0.2, hp.z + rz);
          dummy.rotation.set(0, hp.rot, 0);
          dummy.scale.set(0.9, hp.h * 0.38, 0.9);
          dummy.updateMatrix();
          posts.setMatrixAt(i * 4 + p, dummy.matrix);
        }

        for (let r = 0; r < 8; r++) {
          const angle = hp.rot + r * Math.PI / 4;
          a.set(hp.x, hp.y + hp.h * 1.24, hp.z);
          b.set(hp.x + Math.cos(angle) * hp.w * 0.5, hp.y + hp.h * 0.63, hp.z + Math.sin(angle) * hp.d * 0.5);
          direction.subVectors(b, a);
          dummy.position.copy(a).add(b).multiplyScalar(0.5);
          dummy.quaternion.setFromUnitVectors(ribAxis, direction.clone().normalize());
          dummy.scale.set(1, direction.length(), 1);
          dummy.updateMatrix();
          ribs.setMatrixAt(i * 8 + r, dummy.matrix);
        }

        for (let w = 0; w < 2; w++) {
          const side = w ? 1 : -1;
          const wx = hp.x + side * Math.cos(hp.rot + Math.PI / 2) * hp.w * 0.25 + Math.sin(hp.rot) * hp.d * 0.44;
          const wz = hp.z - side * Math.sin(hp.rot + Math.PI / 2) * hp.w * 0.25 + Math.cos(hp.rot) * hp.d * 0.44;
          dummy.position.set(wx, hp.y + hp.h * 0.58, wz);
          dummy.rotation.set(0, hp.rot, 0);
          dummy.scale.set(1.2, 0.8, 0.45);
          dummy.updateMatrix();
          windows.setMatrixAt(i * 2 + w, dummy.matrix);
        }

        dummy.position.set(hp.x + Math.sin(hp.rot) * hp.d * 0.49, hp.y + hp.h * 0.31, hp.z + Math.cos(hp.rot) * hp.d * 0.49);
        dummy.rotation.set(0, hp.rot, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        doors.setMatrixAt(i, dummy.matrix);
      });

      root.add(bodies, roofs, posts, ribs, windows, doors);
      return;
    }

    const bodyIM = new THREE.InstancedMesh(unitBox, fMat, houses.length);
    const roofIM = new THREE.InstancedMesh(useDomeRoof ? unitDome : unitCone, rMat, houses.length);
    bodyIM.receiveShadow = bodyIM.castShadow = roofIM.castShadow = true;
    const fascias=new THREE.InstancedMesh(unitBox,woodMat,houses.length*2);

    houses.forEach((hp, i) => {
      dummy.position.set(hp.x, hp.y + hp.h / 2, hp.z);
      dummy.rotation.set(0, hp.rot, 0);
      dummy.scale.set(hp.w, hp.h, hp.d);
      dummy.updateMatrix();
      bodyIM.setMatrixAt(i, dummy.matrix);

      const rh = useDomeRoof ? Math.max(hp.w, hp.d) * 0.6 : 4.2 + (i % 3) * 1.1;
      dummy.position.set(hp.x, hp.y + hp.h + (useDomeRoof ? 0 : rh / 2), hp.z);
      dummy.scale.set(hp.w, rh, hp.d);
      dummy.updateMatrix();
      roofIM.setMatrixAt(i, dummy.matrix);
      for (let j=0;j<2;j++) {
        dummy.position.y=hp.y+hp.h*(j===0?0.34:1)-0.12;
        const overhang=j===0 ? 1.035 : useDomeRoof?1.11:1.12;
        dummy.scale.set(hp.w*overhang,0.34,hp.d*overhang);
        dummy.updateMatrix();
        fascias.setMatrixAt(i*2+j,dummy.matrix);
      }
    });
    root.add(bodyIM, roofIM, fascias);
  };

  const buildBazaarDistrict = (cx, cz, count, stallColors) => {
    const counterGeo = new THREE.BoxGeometry(4.4, 1.1, 1.6);
    const canopyGeo = new THREE.ConeGeometry(3.3, 1.2, 4);
    canopyGeo.rotateY(Math.PI / 4);
    const cIM = new THREE.InstancedMesh(counterGeo, woodMat, count);
    const capIM = new THREE.InstancedMesh(canopyGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62 }), count);
    const posts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.08,0.12,2.92,8),woodMat,count*4);
    let stalls = 0;
    for (let i = 0; i < count; i++) {
      const row = Math.floor(i / 6);
      const col = i % 6;
      const sx = cx + (col - 2.5) * 10.5;
      const sz = cz + (row - 1) * 14;
      if (nearSite(sx,sz,7.5)) continue;
      const sy = getHeight(sx, sz);
      dummy.position.set(sx, sy + 0.55, sz);
      dummy.rotation.set(0, row % 2 === 0 ? 0 : Math.PI, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      cIM.setMatrixAt(stalls, dummy.matrix);

      for (let p=0;p<4;p++) {
        dummy.position.set(sx+(p%2?1.87:-1.87), sy+1.46, sz+(p<2?0.7:-0.7));
        dummy.updateMatrix();
        posts.setMatrixAt(stalls*4+p,dummy.matrix);
      }
      dummy.position.set(sx, sy + 3.4, sz);
      dummy.updateMatrix();
      capIM.setMatrixAt(stalls, dummy.matrix);
      capIM.setColorAt(stalls++, tmpColor.setHex(stallColors[i % stallColors.length]));
    }
    cIM.count = capIM.count = stalls;
    posts.count = stalls*4;
    root.add(cIM, capIM, posts);
  };

  const buildFarmZone = (cx, cz, count, cropColor1, cropColor2, addMills = 3) => {
    const fGeo = new THREE.PlaneGeometry(38, 24, 1, 32);
    const fp = fGeo.attributes.position;
    for (let i=0;i<fp.count;i++) fp.setZ(i,Math.floor(i/2)%2 * 0.24);
    fGeo.computeVertexNormals();
    fGeo.rotateX(-Math.PI / 2);
    const im1 = new THREE.InstancedMesh(fGeo, new THREE.MeshStandardMaterial({ color: cropColor1, roughness: 0.9 }), Math.ceil(count / 2));
    const im2 = new THREE.InstancedMesh(fGeo, new THREE.MeshStandardMaterial({ color: cropColor2, roughness: 0.9 }), Math.floor(count / 2));
    let i1 = 0, i2 = 0;
    for (let i = 0; i < count; i++) {
      const gx = cx + ((i % 4) - 1.5) * 48 + (rand() - 0.5) * 4;
      const gz = cz + (Math.floor(i / 4) - 1.5) * 36 + (rand() - 0.5) * 4;
      if (sites.some(([x,z]) => Math.abs(x-gx)<23 && Math.abs(z-gz)<17)) continue;
      const gy = getHeight(gx, gz) + 0.15;
      dummy.position.set(gx, gy, gz);
      dummy.rotation.set(0, (rand() - 0.5) * 0.2, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      if (i % 2 === 0) im1.setMatrixAt(i1++, dummy.matrix);
      else im2.setMatrixAt(i2++, dummy.matrix);
    }
    im1.count = i1;
    im2.count = i2;
    root.add(im1, im2);

    // Spinning Windmills overlooking the farmlands
    const sailMat = new THREE.MeshStandardMaterial({ color: 0xf4ead2, roughness: 0.85, side: THREE.DoubleSide });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xc2b8a3, roughness: 0.7 });
    for (let m = 0; m < addMills; m++) {
      const mx = cx - 75 + m * 75;
      const mz = cz - 77;
      if (occupied(mx,mz,5)) continue;
      const my = getHeight(mx, mz);
      colliders.push({x:mx,z:mz,r:4,top:my+17});
      const mill = new THREE.Group();
      mill.position.set(mx, my, mz);
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 4.0, 17, 10), stoneMat);
      tower.position.y = 8.5;
      const rotor = new THREE.Group();
      rotor.position.set(0, 15.2, 2.7);
      for (let b = 0; b < 4; b++) {
        const blade = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 9.0), sailMat);
        blade.position.set(Math.cos(b * Math.PI / 2) * 4.5, Math.sin(b * Math.PI / 2) * 4.5, 0);
        blade.rotation.z = b * Math.PI / 2 + Math.PI / 2;
        rotor.add(blade);
      }
      mill.add(tower, rotor);
      root.add(mill);
      windmills.push(rotor);
    }
  };

  const buildInstancedForest = (count, tint, minR, maxR, filterFn = null) => {
    const leafMat = new THREE.MeshStandardMaterial({
      map: createLeafClusterTexture(tint),
      alphaTest: 0.35,
      side: THREE.DoubleSide,
      roughness: 0.72
    });
    const coords = [];
    for (let i = 0; i < count * 2 && coords.length < count; i++) {
      const a = rand() * Math.PI * 2;
      const r = minR + rand() * (maxR - minR);
      const tx = Math.cos(a) * r;
      const tz = Math.sin(a) * r;
      if (occupied(tx,tz,5) || inDistrict(tx,tz,5) || (filterFn && !filterFn(tx,tz))) continue;
      coords.push({ x: tx, y: getHeight(tx, tz), z: tz, s: 1.0 + rand() * 1.4 });
    }
    const trunkIM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.35, 0.6, 6.2, 6), woodMat, coords.length);
    const cGeo = new THREE.PlaneGeometry(7.6, 7.6);
    const cIM1 = new THREE.InstancedMesh(cGeo, leafMat, coords.length);
    const cIM2 = new THREE.InstancedMesh(cGeo, leafMat, coords.length);
    coords.forEach((tc, i) => {
      dummy.position.set(tc.x, tc.y + 3.1 * tc.s, tc.z);
      dummy.rotation.set(0, i, 0);
      dummy.scale.set(tc.s, tc.s, tc.s);
      dummy.updateMatrix();
      trunkIM.setMatrixAt(i, dummy.matrix);

      dummy.position.set(tc.x, tc.y + 7.2 * tc.s, tc.z);
      dummy.rotation.set(0, i * 0.7, 0);
      dummy.updateMatrix();
      cIM1.setMatrixAt(i, dummy.matrix);

      dummy.rotation.set(0, i * 0.7 + Math.PI / 2, 0);
      dummy.updateMatrix();
      cIM2.setMatrixAt(i, dummy.matrix);
    });
    root.add(trunkIM, cIM1, cIM2);
  };

  // ===========================================================================
  // 5. BESPOKE WONDERS, VILLAGES & ECONOMY FOR EACH OF THE 5 KINGDOMS!
  // ===========================================================================
  let skyConfig = { zenith: 0x2060b8, mid: 0x62a4e2, horizon: 0xe6d4b8, fog: 0xd8e8f8, fogDensity: 0.00095 };

    if (kingdomId === 'tho') {
      const homes = [];
      clusters.forEach((cl, district) => {
        poiMarkers.push({ x: cl.cx, z: cl.cz, color: cl.color, label: cl.name });
        for (let i = 0; i < cl.count; i++) {
          const a = i * 2.39996 + district * 0.61 + rand() * 0.16;
          const radius = cl.minR + Math.sqrt(rand()) * (cl.maxR - cl.minR);
          const x = cl.cx + Math.cos(a) * radius;
          const z = cl.cz + Math.sin(a) * radius;
          const w = 15 + rand() * 12, h = 12 + rand() * 13, d = 14 + rand() * 11;
          const rot = Math.atan2(cl.cx - x, cl.cz - z) + (rand() - 0.5) * 0.3;
          homes.push({ x, y: getHeight(x,z), z, w, h, d, rot, style: (i + district * 3) % 9, district });
          colliders.push({ x, z, r: Math.max(w,d) * 0.62, top: getHeight(x,z) + h + 5 });
        }
      });

      const total = homes.length;
      const bodyGeos = [
        new THREE.BoxGeometry(1,1,1), new THREE.CylinderGeometry(0.78,1,1,8),
        new THREE.DodecahedronGeometry(0.78,1), new THREE.SphereGeometry(0.78,10,8),
        new THREE.ConeGeometry(0.86,1,8), new THREE.CylinderGeometry(0.78,0.9,1,6)
      ];
      const bodyMat = new THREE.MeshStandardMaterial({ color:0xffffff, roughness:0.89, metalness:0.05 });
      const bodies = bodyGeos.map(geo => new THREE.InstancedMesh(geo,bodyMat,total));
      const bodyCounts = Array(bodyGeos.length).fill(0);
      bodies.forEach(mesh => { mesh.count=0; });
      const domeGeo = new THREE.SphereGeometry(1,12,8,0,Math.PI*2,0,Math.PI/2);
      const domes = new THREE.InstancedMesh(domeGeo,new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.73}),total);
      const pointedRoofs = new THREE.InstancedMesh(new THREE.ConeGeometry(1,1,7),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.68}),total);
      const terraceRoofs = new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.82}),total);
      domes.count=pointedRoofs.count=terraceRoofs.count=0;
      const doors = new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshStandardMaterial({color:0x241b18,roughness:0.97}),total);
      const arches = new THREE.InstancedMesh(new THREE.TorusGeometry(1,0.12,7,18,Math.PI),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.7}),total);
      const windows = new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshStandardMaterial({color:0xffd995,emissive:0xd58b42,emissiveIntensity:0.28,roughness:0.55}),total*2);
      const towers = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.7,1,1,7),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.81}),total*2);
      const towerCaps = new THREE.InstancedMesh(new THREE.ConeGeometry(1,1,7),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.72}),total*2);
      doors.count=arches.count=windows.count=towers.count=towerCaps.count=0;
      let domeCount=0, pointedCount=0, terraceCount=0, windowCount=0, towerCount=0;
      const earthColors=[0xb9764b,0xc78955,0xd2a76c,0x98704e,0xe0c18a,0x8c5740,0xb08a62,0x6f5747,0xd99b65];
      const roofColors=[0xb56b43,0xd19a61,0x9c6346,0xd9bd88,0xa66d4c];
      const towerColors=[0x8c5b3e,0xb07a50,0x9c714f,0xc49a69];
      homes.forEach((hp,i)=>{
        const bodyIndex=hp.style%bodyGeos.length;
        dummy.position.set(hp.x,hp.y+hp.h*0.49,hp.z);
        dummy.rotation.set(0,hp.rot,0);
        dummy.scale.set(hp.w,hp.h,hp.d*(hp.district===1&&hp.style%3===0?1.22:1));
        dummy.updateMatrix();
        bodies[bodyIndex].setMatrixAt(bodyCounts[bodyIndex],dummy.matrix);
        bodies[bodyIndex].setColorAt(bodyCounts[bodyIndex]++,tmpColor.setHex(earthColors[(hp.style+hp.district*2+i)%earthColors.length]));

        const roofStyle=hp.style%3;
        dummy.position.set(hp.x,hp.y+hp.h*0.88,hp.z);dummy.rotation.set(0,hp.rot,0);
        if(roofStyle===0){
          dummy.scale.set(hp.w*0.54,hp.h*0.52,hp.d*0.54);dummy.updateMatrix();
          domes.setMatrixAt(domeCount,dummy.matrix);domes.setColorAt(domeCount++,tmpColor.setHex(roofColors[(i+1)%roofColors.length]));
        }else if(roofStyle===1){
          dummy.position.y=hp.y+hp.h*1.05;dummy.scale.set(hp.w*0.58,hp.h*0.55,hp.d*0.58);dummy.updateMatrix();
          pointedRoofs.setMatrixAt(pointedCount,dummy.matrix);pointedRoofs.setColorAt(pointedCount++,tmpColor.setHex(roofColors[(i+2)%roofColors.length]));
        }else{
          dummy.position.y=hp.y+hp.h*0.88;dummy.scale.set(hp.w*0.62,hp.h*0.16,hp.d*0.62);dummy.updateMatrix();
          terraceRoofs.setMatrixAt(terraceCount,dummy.matrix);terraceRoofs.setColorAt(terraceCount++,tmpColor.setHex(roofColors[i%roofColors.length]));
        }

        const frontX=Math.sin(hp.rot)*hp.d*0.5, frontZ=Math.cos(hp.rot)*hp.d*0.5;
        dummy.position.set(hp.x+frontX,hp.y+hp.h*0.31,hp.z+frontZ);dummy.rotation.set(0,hp.rot,0);
        dummy.scale.set(hp.w*0.18,hp.h*0.29,0.45);dummy.updateMatrix();doors.setMatrixAt(i,dummy.matrix);
        dummy.position.y=hp.y+hp.h*0.59;dummy.scale.set(hp.w*0.27,hp.h*0.3,1.1);dummy.updateMatrix();
        arches.setMatrixAt(i,dummy.matrix);arches.setColorAt(i,tmpColor.setHex(roofColors[(hp.district+i)%roofColors.length]));
        for(let side=0;side<2;side++){
          const lateral=(side?1:-1)*hp.w*0.24;
          dummy.position.set(hp.x+frontX+Math.cos(hp.rot)*lateral,hp.y+hp.h*0.59,hp.z+frontZ-Math.sin(hp.rot)*lateral);
          dummy.rotation.set(0,hp.rot,0);dummy.scale.set(2.2,1.8,0.35);dummy.updateMatrix();
          windows.setMatrixAt(windowCount,dummy.matrix);windows.setColorAt(windowCount++,tmpColor.setHex(side?0xffd88a:0xe6ae63));
        }
        if(hp.style%3===2 || (hp.district===4&&hp.style%2===0)){
          for(const side of [-1,1]){
            const lateral=side*hp.w*0.43;
            dummy.position.set(hp.x+Math.cos(hp.rot)*lateral,hp.y+hp.h*0.92,hp.z-Math.sin(hp.rot)*lateral);
            dummy.rotation.set(0,hp.rot,0);dummy.scale.set(3.4,5+rand()*4,3.4);dummy.updateMatrix();
            towers.setMatrixAt(towerCount,dummy.matrix);towers.setColorAt(towerCount,tmpColor.setHex(towerColors[(i+side+4)%towerColors.length]));
            dummy.position.y+=7;dummy.scale.set(4.2,4.5,4.2);dummy.updateMatrix();
            towerCaps.setMatrixAt(towerCount,dummy.matrix);towerCaps.setColorAt(towerCount++,tmpColor.setHex(roofColors[(i+1)%roofColors.length]));
          }
        }
      });
      bodies.forEach((mesh,i)=>{mesh.count=bodyCounts[i];});
      domes.count=domeCount;pointedRoofs.count=pointedCount;terraceRoofs.count=terraceCount;
      windows.count=windowCount;towers.count=towerCount;towerCaps.count=towerCount;
      root.add(...bodies,domes,pointedRoofs,terraceRoofs,doors,arches,windows,towers,towerCaps);
      return;
    }

    if (kingdomId === 'hoa') {
      const homes = [];
      clusters.forEach((cl,ci) => {
        poiMarkers.push({ x: cl.cx, z: cl.cz, color: ['#ff6b3a','#e45d35','#f5a048','#e96d58','#aa78a8'][ci], label: cl.name });
        for (let i = 0; i < cl.count; i++) {
          let x, z;
          let facingX = cl.cx, facingZ = cl.cz;
          if (cl.anchors?.length) {
            const anchorIndex = i % cl.anchors.length;
            const anchor = cl.anchors[anchorIndex];
            facingX = anchor.x;
            facingZ = anchor.z;
            const ringIndex = Math.floor(i / cl.anchors.length);
            const ringCount = Math.ceil(cl.count / cl.anchors.length);
            const a = ringIndex * Math.PI * 2 / ringCount + anchorIndex * 0.37 + rand() * 0.12;
            const radius = anchor.radius + 95 + rand() * 125;
            x = anchor.x + Math.cos(a) * radius;
            z = anchor.z + Math.sin(a) * radius;
          } else {
            const a = i * 2.39996 + ci * 0.72 + rand() * 0.2;
            const radius = cl.minR + Math.sqrt(rand()) * (cl.maxR - cl.minR);
            x = cl.cx + Math.cos(a) * radius;
            z = cl.cz + Math.sin(a) * radius;
          }
          const y = getHeight(x,z), style = (i + ci * 2) % 6;
          const w = 12 + rand() * 9, h = 9 + rand() * 9, d = 11 + rand() * 8;
          const rot = Math.atan2(facingX-x,facingZ-z) + (rand()-0.5)*0.28;
          homes.push({ x,y,z,w,h,d,rot,style,district:ci });
          colliders.push({ x,z,r:Math.max(w,d)*0.58,top:y+h+5 });
        }
      });
      const total = homes.length;
      const bodyGeos = [new THREE.DodecahedronGeometry(1,1),new THREE.CylinderGeometry(0.75,1,1,7),new THREE.BoxGeometry(1,1,1),new THREE.ConeGeometry(1,1,7)];
      const bodyMats = [0x302323,0x3b2423,0x242327,0x3a2929].map(color=>new THREE.MeshStandardMaterial({ color, roughness:0.9, metalness:0.18 }));
      const bodies = bodyGeos.map((geo,i)=>new THREE.InstancedMesh(geo,bodyMats[i],total));
      const bodyCounts = [0,0,0,0];
      bodies.forEach(mesh=>{ mesh.count=0; });
      const opening = new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshStandardMaterial({ color:0x100f12, roughness:0.97 }),total);
      const roofs = new THREE.InstancedMesh(new THREE.ConeGeometry(1,1,7),new THREE.MeshStandardMaterial({ color:0xffffff, roughness:0.65, metalness:0.3 }),total);
      const cracks = new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({ color:0xffffff, emissive:0xffffff, emissiveIntensity:1.35, roughness:0.2 }),total*3);
      const crystalTips = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1,1),new THREE.MeshStandardMaterial({ color:0xffffff, emissive:0xff5128, emissiveIntensity:0.9, roughness:0.16 }),total);
      const lavaColors = [0xff4729,0xff8b2c,0xcf3c36,0xb44be0,0xffc34d,0x9e3340];
      let crackIndex = 0;
      homes.forEach((hp,i)=>{
        const bodyIndex = hp.style%bodyGeos.length;
        dummy.position.set(hp.x,hp.y+hp.h*(hp.style===3?0.34:0.48),hp.z);
        dummy.rotation.set(0,hp.rot,0);
        dummy.scale.set(hp.w*(hp.style===2?0.72:0.62),hp.h*(hp.style===3?0.72:0.63),hp.d*0.58);
        dummy.updateMatrix();
        bodies[bodyIndex].setMatrixAt(bodyCounts[bodyIndex],dummy.matrix);
        bodies[bodyIndex].setColorAt(bodyCounts[bodyIndex]++,tmpColor.setHex([0x39292a,0x47302b,0x292a30,0x40302f][hp.style%4]));
        dummy.position.set(hp.x,hp.y+hp.h*0.34,hp.z+Math.cos(hp.rot)*hp.d*0.43);
        dummy.rotation.set(0,hp.rot,0);
        dummy.scale.set(hp.w*0.32,hp.h*0.35,0.5);
        dummy.updateMatrix();
        opening.setMatrixAt(i,dummy.matrix);
        dummy.position.set(hp.x,hp.y+hp.h*0.88,hp.z);
        dummy.rotation.set(0,hp.rot,0);
        dummy.scale.set(hp.w*(0.62+(hp.style%2)*0.08),hp.h*0.55,hp.d*0.58);
        dummy.updateMatrix();
        roofs.setMatrixAt(i,dummy.matrix);
        roofs.setColorAt(i,tmpColor.setHex([0x4a2a28,0x5a2924,0x342b32,0x773327,0x4a304c,0x64352b][hp.style]));
        dummy.position.set(hp.x,hp.y+hp.h*1.34,hp.z);
        dummy.scale.set(1.8+rand()*1.8,3.5+rand()*4.5,1.8+rand()*1.8);
        dummy.updateMatrix();
        crystalTips.setMatrixAt(i,dummy.matrix);
        crystalTips.setColorAt(i,tmpColor.setHex(lavaColors[hp.style]));
        for(let line=0;line<3;line++){
          const side=line===0?-1:line===1?1:0;
          dummy.position.set(hp.x+Math.sin(hp.rot+Math.PI/2)*side*hp.w*0.26,
            hp.y+hp.h*(0.42+line*0.13),hp.z+Math.cos(hp.rot)*hp.d*0.49);
          dummy.rotation.set(0,hp.rot,(line-1)*0.12);
          dummy.scale.set(line===2?hp.w*0.3:0.42,0.55+line*0.15,0.45);
          dummy.updateMatrix();
          cracks.setMatrixAt(crackIndex,dummy.matrix);
          cracks.setColorAt(crackIndex++,tmpColor.setHex(lavaColors[(hp.style+line)%lavaColors.length]));
        }
      });
      bodies.forEach((mesh,i)=>{ mesh.count=bodyCounts[i]; });
      cracks.count=crackIndex;
      root.add(...bodies,opening,roofs,cracks,crystalTips);
      return;
    }

    if (kingdomId === 'kim') {
    skyConfig = { zenith: 0x1d4772, mid: 0x7298b1, horizon: 0xd7d9d2, fog: 0xc1ccd2, fogDensity: 0.00016 };
    const kimDistricts = [
      { name: 'Dãy Thiên Sơn', cx: -1200, cz: -1900, minR: 250, maxR: 620, count: 25, color: '#b9d4e5' },
      { name: 'Thung Lũng Tinh Thạch', cx: 1370, cz: -1030, minR: 260, maxR: 620, count: 20, color: '#63c5da' },
      { name: 'Thành Phố Kim Thạch', cx: 0, cz: 250, minR: 250, maxR: 520, count: 20, color: '#a5a7a4' },
      { name: 'Cao Nguyên Đá Cổ', cx: -1550, cz: 950, minR: 260, maxR: 620, count: 20, color: '#a7906e' },
      { name: 'Vùng Mạch Quặng', cx: 1500, cz: 1500, minR: 280, maxR: 620, count: 15, color: '#c47ba5' }
    ];
    kimDistricts.forEach(d => poiMarkers.push({ x: d.cx, z: d.cz, color: d.color, label: d.name }));

    // Summit palace: a central hall, seven towers, jewel spires and raised stone links.
    const summitX = 0, summitZ = -1580, summitY = getHeight(0, -1580);
    const palace = new THREE.Group();
    palace.position.set(summitX, summitY, summitZ);
    const basalt = new THREE.MeshStandardMaterial({ color: 0x59616a, roughness: 0.85, metalness: 0.18 });
    const paleStone = new THREE.MeshStandardMaterial({ color: 0xc5c8c5, roughness: 0.55, metalness: 0.14 });
    const goldTrim = new THREE.MeshStandardMaterial({ color: 0xd5ad5b, roughness: 0.3, metalness: 0.78, emissive: 0x503b15, emissiveIntensity: 0.16 });
    const crystalGlass = new THREE.MeshStandardMaterial({ color: 0x6fb3c4, emissive: 0x22526a, emissiveIntensity: 0.42, roughness: 0.18, metalness: 0.3 });
    const gems = [0xd94b63,0x4b91e2,0x42b77a,0x9a72d5,0xe5b65c,0x55c9cb,0xe3e4ed];
    const foundation = new THREE.Mesh(new THREE.CylinderGeometry(310, 342, 30, 12), basalt);
    foundation.position.y = 16;
    palace.add(foundation);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(282, 5, 8, 72), goldTrim);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 32;
    palace.add(ring);
    const hall = new THREE.Mesh(new THREE.CylinderGeometry(92, 120, 90, 10), paleStone);
    hall.position.y = 77;
    palace.add(hall);
    const hallRoof = new THREE.Mesh(new THREE.ConeGeometry(132, 82, 10), basalt);
    hallRoof.position.y = 163;
    palace.add(hallRoof);
    const hallGem = new THREE.Mesh(new THREE.OctahedronGeometry(27, 1), crystalGlass);
    hallGem.position.y = 220;
    hallGem.scale.set(0.8, 2.2, 0.8);
    palace.add(hallGem);

    for (let i = 0; i < 7; i++) {
      const a = i * Math.PI * 2 / 7, radius = 205 + (i % 2) * 14;
      const x = Math.cos(a) * radius, z = Math.sin(a) * radius, h = 116 + (i % 3) * 25 + (i === 0 ? 22 : 0);
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(31, 44, h, 8), i % 2 ? paleStone : basalt);
      tower.position.set(x, 30 + h * 0.5, z);
      palace.add(tower);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(46, 39, 9, 8), goldTrim);
      collar.position.set(x, 30 + h * 0.67, z);
      palace.add(collar);
      const spire = new THREE.Mesh(new THREE.ConeGeometry(42, 76, 8), crystalGlass);
      spire.position.set(x, 30 + h + 38, z);
      palace.add(spire);
      const crown = new THREE.Mesh(new THREE.OctahedronGeometry(12, 1), new THREE.MeshStandardMaterial({ color: gems[i], emissive: gems[i], emissiveIntensity: 0.68, roughness: 0.2 }));
      crown.position.set(x, 30 + h + 80, z);
      crown.scale.y = 1.55;
      palace.add(crown);
      const link = new THREE.Mesh(new THREE.BoxGeometry(24, 8, radius - 72), paleStone);
      link.position.set(x * 0.5, 38, z * 0.5);
      link.rotation.y = a;
      palace.add(link);
      for (const side of [-1,1]) {
        const balustrade = new THREE.Mesh(new THREE.BoxGeometry(2.8, 6, radius - 72), goldTrim);
        balustrade.position.set(side * 13.4, 44, 0);
        const railPivot = new THREE.Group();
        railPivot.rotation.y = a;
        railPivot.add(balustrade);
        palace.add(railPivot);
      }
    }
    for (const side of [-1,1]) {
      const gatePost = new THREE.Mesh(new THREE.CylinderGeometry(8, 12, 62, 8), goldTrim);
      gatePost.position.set(side * 48, 54, 276);
      palace.add(gatePost);
    }
    const gateArch = new THREE.Mesh(new THREE.TorusGeometry(48, 7, 10, 24, Math.PI), goldTrim);
    gateArch.position.set(0, 86, 276);
    palace.add(gateArch);
    const throne = new THREE.Group();
    const throneSeat = new THREE.Mesh(new THREE.BoxGeometry(38, 13, 32), goldTrim);
    throneSeat.position.y = 10;
    const throneCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(24, 1), crystalGlass);
    throneCrystal.position.set(0, 48, -4);
    throneCrystal.scale.set(1.15, 2.1, 0.55);
    throne.add(throneSeat, throneCrystal);
    for (const side of [-1,1]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(8, 27, 30), paleStone);
      arm.position.set(side * 22, 22, 0);
      throne.add(arm);
    }
    throne.position.set(0, 34, 174);
    palace.add(throne);
    root.add(palace);
    colliders.push({ x: summitX, z: summitZ, r: 105, top: summitY + 300 });
    poiMarkers.push({ x: summitX, z: summitZ, color: '#e2bd62', label: 'Cung Điện Hoàng Kim — Thất Tháp' });

    const stairMat = new THREE.MeshStandardMaterial({ color: 0x8b8d89, roughness: 0.92, metalness: 0.08 });
    const stairCount = compactScene ? 48 : 86;
    for (let i = 0; i < stairCount; i++) {
      const t = i / (stairCount - 1), a = -Math.PI * 0.7 + t * Math.PI * 5.2, radius = 550 - t * 365;
      const x = Math.cos(a) * radius, z = summitZ + Math.sin(a) * radius;
      const step = new THREE.Mesh(new THREE.BoxGeometry(24, 3, 40), stairMat);
      step.position.set(x, getHeight(x,z) + 2, z);
      step.rotation.y = a + Math.PI * 0.5;
      root.add(step);
    }

    // Distinct secondary summits give the large map a broken mountain skyline.
    kimPeaks.slice(1).forEach((peak, i) => {
      const cragHeight = 180 + (i % 3) * 28;
      const crag = new THREE.Mesh(cragGeometry(205 + (i % 2) * 45, cragHeight), basalt.clone());
      crag.position.set(peak.x, getHeight(peak.x,peak.z) - cragHeight * 0.72, peak.z);
      crag.rotation.y = i * 0.7;
      root.add(crag);
    });

    const kimRiverPoints = [[260,-2420],[650,-1900],[880,-1300],[960,-760],[620,-310],[180,170],[-360,600],[-680,1130],[-410,1740],[250,2280]];
    const kimRiver = new THREE.CatmullRomCurve3(kimRiverPoints.map(([x,z]) => new THREE.Vector3(x,getHeight(x,z)+0.85,z)),false,'centripetal');
    const waterSections = compactScene ? 300 : 540;
    const waterVertices = new Float32Array((waterSections + 1) * 2 * 3), waterIndices = [];
    for (let i = 0; i <= waterSections; i++) {
      const u = i / waterSections, p = kimRiver.getPoint(u), tangent = kimRiver.getTangent(u).normalize();
      const nx = tangent.z, nz = -tangent.x, width = 12 + Math.sin(u * Math.PI * 7) ** 2 * 5;
      for (let side = 0; side < 2; side++) {
        const sign = side ? 1 : -1, x = p.x + nx * width * sign, z = p.z + nz * width * sign, at = (i * 2 + side) * 3;
        waterVertices[at] = x; waterVertices[at + 1] = getHeight(x,z) + 0.95; waterVertices[at + 2] = z;
      }
      if (i < waterSections) { const at = i * 2; waterIndices.push(at,at+2,at+1,at+1,at+2,at+3); }
    }
    const streamGeo = new THREE.BufferGeometry();
    streamGeo.setAttribute('position',new THREE.BufferAttribute(waterVertices,3));
    streamGeo.setIndex(waterIndices);
    streamGeo.computeVertexNormals();
    root.add(new THREE.Mesh(streamGeo,new THREE.MeshStandardMaterial({ color: 0x62b9ce, emissive: 0x124d63, emissiveIntensity: 0.18, roughness: 0.18, metalness: 0.25, transparent: true, opacity: 0.88, side: THREE.DoubleSide })));

    const buildStoneBridge = (x,z,yaw,length,width) => {
      const bridge = new THREE.Group();
      bridge.position.set(x,getHeight(x,z)+14,z);
      bridge.rotation.y = yaw;
      const bridgeStone = new THREE.MeshStandardMaterial({ color: 0xa9a69d, roughness: 0.88, metalness: 0.12 });
      const deck = new THREE.Mesh(new THREE.BoxGeometry(width,7,length),bridgeStone);
      bridge.add(deck);
      for (const side of [-1,1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(4,12,length),basalt);
        rail.position.set(side * (width * 0.5 - 2),8,0);
        bridge.add(rail);
        for (let p = 0; p < 6; p++) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(5,11,5),bridgeStone);
          post.position.set(side * (width * 0.5 - 2),8,-length * 0.4 + p * length * 0.16);
          bridge.add(post);
        }
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(side * width * 0.3,-2,-length * 0.48),
          new THREE.Vector3(side * width * 0.3,-20,-length * 0.2),
          new THREE.Vector3(side * width * 0.3,-28,0),
          new THREE.Vector3(side * width * 0.3,-20,length * 0.2),
          new THREE.Vector3(side * width * 0.3,-2,length * 0.48)
        ]);
        bridge.add(new THREE.Mesh(new THREE.TubeGeometry(curve,22,5.5,8,false),basalt));
      }
      root.add(bridge);
    };
    buildStoneBridge(780,-520,0.93,250,74);
    buildStoneBridge(180,130,0.72,220,66);
    buildStoneBridge(-610,1080,1.0,250,76);
    buildStoneBridge(1150,1480,0.48,185,58);

    const waterfallMat = new THREE.MeshStandardMaterial({ color: 0xa9ecf4, emissive: 0x2686a0, emissiveIntensity: 0.32, transparent: true, opacity: 0.75, roughness: 0.14, side: THREE.DoubleSide, depthWrite: false });
    for (const [i,u] of [0.16,0.34,0.56,0.79].entries()) {
      const p = kimRiver.getPoint(u), tangent = kimRiver.getTangent(u);
      const falls = new THREE.Mesh(new THREE.PlaneGeometry(42 + (i % 2) * 18,22 + (i % 3) * 12),waterfallMat);
      falls.rotation.y = Math.atan2(tangent.x,tangent.z);
      falls.position.set(p.x,getHeight(p.x,p.z)+12,p.z);
      root.add(falls);
    }
    for (const [x,z,r] of [[760,-1290,45],[-250,560,38],[-520,1320,32]]) {
      const pool = new THREE.Mesh(new THREE.CircleGeometry(r,36),new THREE.MeshStandardMaterial({ color: 0x4b9db2, emissive: 0x146378, emissiveIntensity: 0.48, roughness: 0.16, metalness: 0.24, transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(x,getHeight(x,z)+1.1,z);
      root.add(pool);
    }

    // Crystal valley: three geode mouths, jewel clusters and a luminous mountain lake.
    const jewelPalette = [0xd94b63,0x4b91e2,0x42b77a,0x9a72d5,0xe5b65c,0x55c9cb,0xe3e4ed];
    const cavernSites = [[1370,-1030,0x4dbbd1],[1640,-780,0x6678dd],[1110,-1330,0xb067c5]];
    cavernSites.forEach(([x,z,glow],i) => {
      const y = getHeight(x,z);
      const mouth = new THREE.Mesh(new THREE.TorusGeometry(94 + i * 12,17,10,28,Math.PI),basalt);
      mouth.position.set(x,y+78,z);
      mouth.rotation.y = i * 0.62;
      root.add(mouth);
      const shadow = new THREE.Mesh(new THREE.SphereGeometry(1,18,12),new THREE.MeshStandardMaterial({ color: 0x101a24, roughness: 1 }));
      shadow.position.set(x,y+70,z+1);
      shadow.scale.set(76+i*9,70+i*10,4);
      root.add(shadow);
      for (let c = 0; c < 18; c++) {
        const a = c * Math.PI * 2 / 18;
        const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(10+(c%5)*3,1),new THREE.MeshStandardMaterial({ color: jewelPalette[(c+i)%7], emissive: glow, emissiveIntensity: 0.55, roughness: 0.18, metalness: 0.22 }));
        crystal.position.set(x+Math.cos(a)*(30+(c%3)*17),y+12+(c%5)*14,z+Math.sin(a)*45);
        crystal.scale.y = 1.8+(c%3)*0.4;
        root.add(crystal);
      }
      for (let tier = 0; tier < 3; tier++) {
        const tierColor = [0x55c9cb,0x9a72d5,0xe5b65c][(tier+i)%3];
        const ledge = new THREE.Mesh(new THREE.TorusGeometry(24+tier*20,2.6,7,30),new THREE.MeshStandardMaterial({ color: tierColor, emissive: tierColor, emissiveIntensity: 0.34, roughness: 0.24, metalness: 0.26 }));
        ledge.rotation.x = Math.PI/2;
        ledge.position.set(x,y+14+tier*19,z+16);
        root.add(ledge);
      }
    });
    const crystalCount = compactScene ? 420 : 980;
    const crystalIM = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1,1),new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x9ac7e0, emissiveIntensity: 0.34, roughness: 0.18, metalness: 0.26 }),crystalCount);
    for (let i = 0; i < crystalCount; i++) {
      const oreDistrict = i % 3 === 0, cx = oreDistrict ? 1500 : 1320, cz = oreDistrict ? 1550 : -1030;
      const x = cx+(rand()-0.5)*(oreDistrict?1200:1200), z = cz+(rand()-0.5)*(oreDistrict?1150:950), y = getHeight(x,z);
      dummy.position.set(x,y+3+rand()*8,z);
      dummy.rotation.set(rand()*0.3,rand()*Math.PI*2,rand()*0.3);
      const size = 2.8+rand()*9.5;
      dummy.scale.set(size*(0.72+rand()*0.36),size*(1.2+rand()*2.2),size*(0.72+rand()*0.36));
      dummy.updateMatrix();
      crystalIM.setMatrixAt(i,dummy.matrix);
      crystalIM.setColorAt(i,tmpColor.setHex(jewelPalette[i%jewelPalette.length]));
    }
    root.add(crystalIM);
    const lake = new THREE.Mesh(new THREE.CircleGeometry(112,48),new THREE.MeshStandardMaterial({ color: 0x4ea9c1, emissive: 0x17647c, emissiveIntensity: 0.72, roughness: 0.12, metalness: 0.32, transparent: true, opacity: 0.91, side: THREE.DoubleSide }));
    lake.rotation.x = -Math.PI/2;
    lake.position.set(1370,getHeight(1370,-1030)+1.35,-1030);
    root.add(lake);
    const lakeRim = new THREE.Mesh(new THREE.TorusGeometry(119,5,7,44),new THREE.MeshStandardMaterial({ color: 0x8eabc1, roughness: 0.76, metalness: 0.22 }));
    lakeRim.rotation.x = Math.PI/2;
    lakeRim.position.set(1370,getHeight(1370,-1030)+1.2,-1030);
    root.add(lakeRim);

    const veinMat = new THREE.MeshStandardMaterial({ color: 0x77d4df, emissive: 0x3e9ec1, emissiveIntensity: 0.48, roughness: 0.2, metalness: 0.34 });
    for (let i = 0; i < 11; i++) {
      const x = 950+i*66, points = [];
      for (let p = 0; p < 5; p++) { const z = -1430+p*210; points.push(new THREE.Vector3(x+Math.sin(i+p*1.2)*58,getHeight(x,z)+5,z)); }
      root.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),28,3.2+(i%3),6,false),veinMat));
    }

    // A twelve monolith plaza and a scattered old plateau garden distinguish the west uplands.
    const plaza = new THREE.Group(), plazaX = 0, plazaZ = 250, plazaY = getHeight(0,250);
    plaza.position.set(plazaX,plazaY,plazaZ);
    const plazaFloor = new THREE.Mesh(new THREE.CylinderGeometry(155,168,5,12),new THREE.MeshStandardMaterial({ color: 0x85847d, roughness: 0.86, metalness: 0.12 }));
    plazaFloor.position.y = 2.5;
    plaza.add(plazaFloor);
    for (let i = 0; i < 12; i++) {
      const a = i*Math.PI*2/12;
      const monolith = new THREE.Mesh(new THREE.BoxGeometry(13,28+(i%4)*5,13),i%3===0?goldTrim:basalt);
      monolith.position.set(Math.cos(a)*128,18+(i%4)*2.5,Math.sin(a)*128);
      monolith.rotation.y = a+Math.PI*0.25;
      plaza.add(monolith);
    }
    const plazaGem = new THREE.Mesh(new THREE.OctahedronGeometry(28,1),new THREE.MeshStandardMaterial({ color: 0x9ccad6, emissive: 0x397b96, emissiveIntensity: 0.42, roughness: 0.18 }));
    plazaGem.scale.y = 1.7;
    plazaGem.position.y = 40;
    plaza.add(plazaGem);
    root.add(plaza);

    const shrubCount = compactScene ? 300 : 720;
    const shrubs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88 }),shrubCount);
    const shrubColors = [0x657d5b,0x87976a,0x9c8c62,0x785f67,0x55746e];
    for (let i = 0; i < shrubCount; i++) {
      const x = -1550+(rand()-0.5)*1750, z = 950+(rand()-0.5)*1550;
      dummy.position.set(x,getHeight(x,z)+2,z);
      dummy.rotation.set(rand()*0.3,rand()*Math.PI,rand()*0.3);
      dummy.scale.set(3+rand()*8,2.4+rand()*5,3+rand()*7);
      dummy.updateMatrix();
      shrubs.setMatrixAt(i,dummy.matrix);
      shrubs.setColorAt(i,tmpColor.setHex(shrubColors[i%shrubColors.length]));
    }
    root.add(shrubs);
    const alpineFlowerCount = compactScene ? 180 : 440;
    const alpineFlowers = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x211426, emissiveIntensity: 0.08, roughness: 0.48 }),alpineFlowerCount);
    const alpineColors = [0xb77fd2,0xe2c46d,0x8ec6d5,0xd28a8e,0xf0eee2];
    for (let i = 0; i < alpineFlowerCount; i++) {
      const x = -1550+(rand()-0.5)*1700, z = 950+(rand()-0.5)*1450;
      dummy.position.set(x,getHeight(x,z)+1.5,z);
      dummy.rotation.set(0,rand()*Math.PI,0);
      const size = 0.7+rand()*1.4;
      dummy.scale.set(size,size*(1.2+rand()*0.8),size);
      dummy.updateMatrix();
      alpineFlowers.setMatrixAt(i,dummy.matrix);
      alpineFlowers.setColorAt(i,tmpColor.setHex(alpineColors[i%alpineColors.length]));
    }
    root.add(alpineFlowers);

    buildTribalSettlements({
      wallHex: '#70777d', accentHex: '#29333d', winHex: '#65cbd2', roofHex: '#56616a', roofDark: '#303943',
      clusters: kimDistricts
    });
    for (let i = 0; i < 5; i++) {
      const x = 1280+i*155, z = 1750+(i%2)*120, y = getHeight(x,z);
      const mineGate = new THREE.Mesh(new THREE.TorusGeometry(31+(i%2)*7,5.4,7,18,Math.PI),basalt);
      mineGate.position.set(x,y+32,z);
      mineGate.rotation.y = Math.PI+(i%3)*0.3;
      root.add(mineGate);
    }
  } else if (kingdomId === 'moc') {
    // 🌳 VƯƠNG QUỐC THIÊN NHIÊN — NATURALIA KINGDOM
    skyConfig = { zenith: 0x1d68b0, mid: 0x68b8e0, horizon: 0xdff2d2, fog: 0xd4ebd8, fogDensity: 0.0002 };

    // The sacred grove anchors the expanded kingdom at its center.
    const wtGroup = new THREE.Group();
    const treeZ = -350;
    wtGroup.position.set(0, getHeight(0, treeZ), treeZ);
    const wtTrunk = new THREE.Mesh(
      new THREE.CylinderGeometry(78, 158, 455, 32),
      new THREE.MeshStandardMaterial({ color: 0x5c3e26, roughness: 0.88 })
    );
    wtTrunk.position.y = 227.5;
    wtGroup.add(wtTrunk);

    // Broad exposed roots and high limbs create a layered crown over the central homes.
    for (let i = 0; i < 22; i++) {
      const a = i * Math.PI * 2 / 22;
      const reach = 390 + (i % 4) * 55;
      const ex = Math.cos(a) * reach;
      const ez = Math.sin(a) * reach;
      const rootCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(a) * 82, 3, Math.sin(a) * 82),
        new THREE.Vector3(Math.cos(a) * 155, -1, Math.sin(a) * 155),
        new THREE.Vector3(ex * 0.68, getHeight(ex * 0.68, treeZ + ez * 0.68) - wtGroup.position.y + 1, ez * 0.68),
        new THREE.Vector3(ex, getHeight(ex, treeZ + ez) - wtGroup.position.y + 1, ez)
      ]);
      wtGroup.add(new THREE.Mesh(new THREE.TubeGeometry(rootCurve, 22, 17, 9, false), wtTrunk.material));

      const crownX = Math.cos(a) * (530 + (i % 5) * 55);
      const crownZ = Math.sin(a) * (530 + (i % 5) * 55);
      const crownY = 500 + (i % 4) * 48;
      const branch = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(a) * 60, 185, Math.sin(a) * 60),
        new THREE.Vector3(Math.cos(a) * 220, 360, Math.sin(a) * 220),
        new THREE.Vector3(crownX * 0.65, crownY - 65, crownZ * 0.65),
        new THREE.Vector3(crownX, crownY, crownZ)
      ]);
      wtGroup.add(new THREE.Mesh(new THREE.TubeGeometry(branch, 24, 18, 9, false), wtTrunk.material));
    }
    const canopyGeo = new THREE.IcosahedronGeometry(1, 2);
    const canopyIM = new THREE.InstancedMesh(canopyGeo,
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.83 }), compactScene ? 180 : 420);
    const canopyColors = [0x377c42, 0x4c9850, 0x73aa54, 0x59894a, 0xa85368, 0x8064a9, 0xc1a44e];
    for (let i = 0; i < canopyIM.instanceMatrix.count; i++) {
      const a = i * 2.39996;
      const r = 170 + (i % 9) * 74;
      dummy.position.set(Math.cos(a) * r, 470 + (i % 7) * 38, Math.sin(a) * r);
      dummy.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI * 2, (rand() - 0.5) * 0.32);
      dummy.scale.set(95 + rand() * 90, 62 + rand() * 80, 88 + rand() * 105);
      dummy.updateMatrix();
      canopyIM.setMatrixAt(i, dummy.matrix);
      canopyIM.setColorAt(i, tmpColor.setHex(canopyColors[i % canopyColors.length]));
    }
    wtGroup.add(canopyIM);
    root.add(batchRigid(wtGroup));
    colliders.push({ x: 0, z: treeZ, r: 150, top: 470 });
    poiMarkers.push({ x: 0, z: treeZ, color: '#75c969', label: 'Đại Cổ Thụ — Tâm Vương Quốc Mộc' });

    // A single winding stream links the forest spring, sacred tree, flower plain and farms.
    mocRiverPoints = [
      [-2100, -2100], [-1850, -1550], [-1300, -900], [-600, -500],
      [-300, -330], [450, -500], [1120, -950], [1500, -1250],
      [2050, -700], [2180, 250], [1850, 1050], [1550, 1750], [900, 2250]
    ];
    const riverCurve = new THREE.CatmullRomCurve3(mocRiverPoints.map(([x, z]) => new THREE.Vector3(x, getHeight(x, z) + 0.52, z)), false, 'centripetal');
    const riverSections = compactScene ? 340 : 620;
    const riverVertices = new Float32Array((riverSections + 1) * 2 * 3);
    const riverIndices = [];
    for (let i = 0; i <= riverSections; i++) {
      const u = i / riverSections;
      const p = riverCurve.getPoint(u);
      const tangent = riverCurve.getTangent(u).normalize();
      const nx = tangent.z, nz = -tangent.x;
      const width = 31 + 10 * Math.sin(u * Math.PI * 5) ** 2;
      for (let side = 0; side < 2; side++) {
        const sign = side ? 1 : -1;
        const x = p.x + nx * width * sign;
        const z = p.z + nz * width * sign;
        const y = getHeight(x, z) + 0.54;
        const at = (i * 2 + side) * 3;
        riverVertices[at] = x;
        riverVertices[at + 1] = y;
        riverVertices[at + 2] = z;
      }
      if (i < riverSections) {
        const at = i * 2;
        riverIndices.push(at, at + 2, at + 1, at + 1, at + 2, at + 3);
      }
    }
    const riverGeo = new THREE.BufferGeometry();
    riverGeo.setAttribute('position', new THREE.BufferAttribute(riverVertices, 3));
    riverGeo.setIndex(riverIndices);
    riverGeo.computeVertexNormals();
    root.add(new THREE.Mesh(riverGeo, waterShaderMat));

    const riverBankRocks = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0),
      new THREE.MeshStandardMaterial({ color: 0x8b9071, roughness: 0.94 }), compactScene ? 230 : 520);
    for (let i = 0; i < riverBankRocks.instanceMatrix.count; i++) {
      const u = rand();
      const p = riverCurve.getPoint(u);
      const tangent = riverCurve.getTangent(u);
      const side = i % 2 ? -1 : 1;
      const offset = 39 + rand() * 34;
      const x = p.x + tangent.z * offset * side;
      const z = p.z - tangent.x * offset * side;
      dummy.position.set(x, getHeight(x, z) + 0.7, z);
      dummy.rotation.set(rand(), rand() * Math.PI, rand());
      dummy.scale.set(1.8 + rand() * 4.8, 0.8 + rand() * 2.2, 1.6 + rand() * 4.1);
      dummy.updateMatrix();
      riverBankRocks.setMatrixAt(i, dummy.matrix);
      riverBankRocks.setColorAt(i, tmpColor.setHex([0x7d866c, 0xa69c78, 0x65755b][i % 3]));
    }
    root.add(riverBankRocks);
    for (const u of [0.2, 0.46, 0.75]) {
      const p = riverCurve.getPoint(u);
      const pond = new THREE.Mesh(new THREE.CircleGeometry(75 + u * 18, 42), waterShaderMat);
      pond.rotation.x = -Math.PI / 2;
      pond.scale.set(1.65, 1, 0.78);
      pond.position.set(p.x, getHeight(p.x, p.z) + 0.58, p.z);
      root.add(pond);
    }
    const fallMat = new THREE.MeshStandardMaterial({ color: 0xb5e9ef, emissive: 0x2c8ea0, emissiveIntensity: 0.14, transparent: true, opacity: 0.72, roughness: 0.18, side: THREE.DoubleSide, depthWrite: false });
    for (const [i, u] of [0.2, 0.42, 0.64, 0.84].entries()) {
      const p = riverCurve.getPoint(u);
      const tangent = riverCurve.getTangent(u);
      const fall = new THREE.Mesh(new THREE.PlaneGeometry(60, 10 + (i % 2) * 4), fallMat);
      fall.rotation.y = Math.atan2(tangent.x, tangent.z);
      fall.position.set(p.x, getHeight(p.x, p.z) + 5, p.z);
      root.add(fall);
    }

    buildTribalSettlements({
      wallHex: '#e6eadb', accentHex: '#4f3a24', winHex: '#bbf7d0', roofHex: '#2f7a44', roofDark: '#1c4f2a',
      clusters: [
        { name: 'Nhà Trên Cây — Rừng Cổ', cx: -1550, cz: -1500, minR: 270, maxR: 650, count: 15 },
        { name: 'Xóm Rễ Đại Cổ Thụ', cx: -80, cz: -250, minR: 650, maxR: 1120, count: 42 },
        { name: 'Nhà Hoa Lá — Đồng Bằng Hoa', cx: 1320, cz: -1250, minR: 940, maxR: 1080, count: 43 }
      ]
    });
    buildBazaarDistrict(...market, 18, [0x2ecc71, 0x86efac, 0xe6b84c, 0x10b981]);

    const forestCount = compactScene ? 600 : 2200;
    const forestTrunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.7, 1.15, 1, 8),
      new THREE.MeshStandardMaterial({ color: 0x60452f, roughness: 0.92 }), forestCount);
    const forestCrowns = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88 }), forestCount * 3);
    const forestLeaves = [0x356b3c, 0x497f43, 0x6a9b4e, 0x9c4e60, 0x705a91, 0xb89a42, 0x347a69];
    for (let i = 0; i < forestCount; i++) {
      let x = -1550, z = -1500, attempts = 0;
      do {
        x = -1550 + (rand() - 0.5) * 2600;
        z = -1500 + (rand() - 0.5) * 2600;
        attempts++;
      } while (attempts < 12 && (Math.hypot(x, z) > 2900 ||
        Math.hypot(x + 80, z + 250) < 1180 || Math.hypot(x - 1320, z + 1250) < 1090 ||
        Math.hypot(x + 1550, z + 1500) < 700));
      const ground = getHeight(x, z);
      const h = 18 + rand() * 43;
      dummy.position.set(x, ground + h * 0.5, z);
      dummy.rotation.set(0, rand() * Math.PI, 0);
      dummy.scale.set(2.2 + rand() * 2.3, h, 2.2 + rand() * 2.3);
      dummy.updateMatrix();
      forestTrunks.setMatrixAt(i, dummy.matrix);
      for (let c = 0; c < 3; c++) {
        const a = i * 0.71 + c * Math.PI * 2 / 3;
        dummy.position.set(x + Math.cos(a) * (3 + c), ground + h * (0.74 + c * 0.075), z + Math.sin(a) * (3 + c));
        dummy.rotation.set(rand() * 0.22, rand() * Math.PI * 2, rand() * 0.2);
        dummy.scale.set(8 + rand() * 8, 11 + rand() * 15, 8 + rand() * 9);
        dummy.updateMatrix();
        forestCrowns.setMatrixAt(i * 3 + c, dummy.matrix);
        forestCrowns.setColorAt(i * 3 + c, tmpColor.setHex(forestLeaves[(i + c * 2) % forestLeaves.length]));
      }
    }
    root.add(forestTrunks, forestCrowns);

    const bambooCount = compactScene ? 120 : 360;
    const bamboo = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.23, 0.36, 1, 8),
      new THREE.MeshStandardMaterial({ color: 0x5b9c54, roughness: 0.74 }), bambooCount);
    const bambooLeaves = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0),
      new THREE.MeshStandardMaterial({ color: 0x6ba95a, roughness: 0.8 }), bambooCount);
    for (let i = 0; i < bambooCount; i++) {
      const x = -2100 + rand() * 1040;
      const z = -2050 + rand() * 970;
      const h = 14 + rand() * 21;
      const y = getHeight(x, z);
      dummy.position.set(x, y + h * 0.5, z);
      dummy.scale.set(1, h, 1);
      dummy.updateMatrix();
      bamboo.setMatrixAt(i, dummy.matrix);
      dummy.position.set(x, y + h * 0.91, z);
      dummy.scale.set(2.4, 1.1, 2.4);
      dummy.updateMatrix();
      bambooLeaves.setMatrixAt(i, dummy.matrix);
    }
    root.add(bamboo, bambooLeaves);

    const flowerNames = [
      'sunflower','lavender','rose','tulip','daisy','bluebell','poppy','peony','iris','orchid',
      'marigold','camellia','chrysanthemum','lotus','hibiscus','primrose','lily','cosmos','dahlia','hydrangea',
      'foxglove','delphinium','anemone','pansy','buttercup','cornflower','azalea','wisteria','snapdragon','forget_me_not'
    ];
    const fieldWind = { value: 0 };
    animatedObjects.push({ type: 'wind', windTime: fieldWind });
    const flowerCenter = { x: 1320, z: -1250 };
    flowerNames.forEach((id, i) => {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const x = flowerCenter.x + (col - 2) * 286 + (row % 2) * 30;
      const z = flowerCenter.z + (row - 2.5) * 258;
      const bed = new THREE.Mesh(new THREE.PlaneGeometry(254, 228), new THREE.MeshStandardMaterial({ color: 0x5f7d3f, roughness: 0.95 }));
      bed.rotation.x = -Math.PI / 2;
      bed.position.set(x, getHeight(x, z) + 0.04, z);
      root.add(bed);
      const bloom = plantRows({ id }, fieldWind, compactScene, rand, { width: 248, depth: 222, rows: compactScene ? 12 : 22, cols: compactScene ? 34 : 58 });
      bloom.position.set(x, getHeight(x, z) + 0.09, z);
      root.add(bloom);
    });
    poiMarkers.push({ x: flowerCenter.x, z: flowerCenter.z, color: '#f9c8ef', label: 'Đồng Bằng 30 Loài Hoa' });

    const cropIds = ['rice','cabbage','spinach','lettuce','kale','water_spinach','carrot','radish','potato','sweet_potato',
      'onion','tomato','cucumber','pumpkin','eggplant','chili','apple','orange','banana','grape'];
    cropIds.forEach((id, i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const x = fields[0] + (col - 1.5) * 262;
      const z = fields[1] + (row - 2) * 236;
      const soil = new THREE.Mesh(new THREE.PlaneGeometry(224, 202), new THREE.MeshStandardMaterial({ color: 0x6c5135, roughness: 0.96 }));
      soil.rotation.x = -Math.PI / 2;
      soil.position.set(x, getHeight(x, z) + 0.04, z);
      root.add(soil);
      const plants = plantRows({ id }, fieldWind, compactScene, rand, { width: 218, depth: 196, rows: compactScene ? 9 : 15, cols: compactScene ? 32 : 48 });
      plants.position.set(x, getHeight(x, z) + 0.08, z);
      root.add(plants);
    });
    for (let i = -2; i <= 2; i++) {
      const lane = new THREE.Mesh(new THREE.PlaneGeometry(18, 920), new THREE.MeshStandardMaterial({ color: 0x9b815e, roughness: 1 }));
      lane.rotation.x = -Math.PI / 2;
      const x = fields[0] + i * 262 + 131;
      lane.position.set(x, getHeight(x, fields[1]) + 0.1, fields[1]);
      root.add(lane);
    }

    // Soft earth trails connect the forest, sacred tree, flower plain and fields.
    const addForestTrail = (points, width) => {
      const curve = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
      const sections = compactScene ? 48 : 84;
      const vertices = new Float32Array((sections + 1) * 2 * 3);
      const indices = [];
      for (let i = 0; i <= sections; i++) {
        const p = curve.getPoint(i / sections);
        const tangent = curve.getTangent(i / sections).normalize();
        const nx = tangent.z, nz = -tangent.x;
        for (let side = 0; side < 2; side++) {
          const sign = side ? 1 : -1;
          const x = p.x + nx * width * sign;
          const z = p.z + nz * width * sign;
          const at = (i * 2 + side) * 3;
          vertices[at] = x;
          vertices[at + 1] = getHeight(x, z) + 0.22;
          vertices[at + 2] = z;
        }
        if (i < sections) {
          const at = i * 2;
          indices.push(at, at + 2, at + 1, at + 1, at + 2, at + 3);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      root.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x9a8057, roughness: 1, side: THREE.DoubleSide })));
    };
    addForestTrail([[-1660, -1400], [-1260, -980], [-850, -590], [-420, -360], [-260, -90]], 5.5);
    addForestTrail([[-160, -450], [260, -600], [690, -780], [1050, -1000], [1320, -1070]], 5.2);
    addForestTrail([[20, 80], [350, 430], [730, 760], [1120, 1040], [1450, 1220]], 5.2);

    // A small orchard borders the vegetable terraces, with clustered apples, oranges and pears.
    const orchardCount = compactScene ? 36 : 64;
    const orchardRows = compactScene ? 6 : 8;
    const orchardCols = Math.ceil(orchardCount / orchardRows);
    const orchardTrunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.58, 0.88, 1, 9),
      new THREE.MeshStandardMaterial({ color: 0x68452d, roughness: 0.9 }), orchardCount);
    const orchardCanopies = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.86 }), orchardCount);
    const orchardFruit = new THREE.InstancedMesh(new THREE.SphereGeometry(0.62, 8, 7),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.48 }), orchardCount * 5);
    let fruitIndex = 0;
    for (let i = 0; i < orchardCount; i++) {
      const col = i % orchardCols, row = Math.floor(i / orchardCols);
      const x = 2020 + col * 56 + (row % 2) * 17;
      const z = 1060 + row * 75;
      const y = getHeight(x, z);
      const treeHeight = 8 + rand() * 4;
      dummy.position.set(x, y + treeHeight * 0.5, z);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      dummy.scale.set(1, treeHeight, 1);
      dummy.updateMatrix();
      orchardTrunks.setMatrixAt(i, dummy.matrix);
      dummy.position.set(x, y + treeHeight + 4.5, z);
      dummy.scale.set(5.3 + rand() * 1.6, 5.2 + rand() * 1.8, 5.1 + rand() * 1.5);
      dummy.updateMatrix();
      orchardCanopies.setMatrixAt(i, dummy.matrix);
      orchardCanopies.setColorAt(i, tmpColor.setHex([0x4f8b45, 0x649c4b, 0x799d4e][i % 3]));
      for (let f = 0; f < 5; f++) {
        const a = f * (Math.PI * 2 / 5) + i * 0.73;
        dummy.position.set(x + Math.cos(a) * 4.1, y + treeHeight + 2.2 + (f % 2) * 1.6, z + Math.sin(a) * 4.1);
        dummy.scale.setScalar(0.7 + rand() * 0.2);
        dummy.updateMatrix();
        orchardFruit.setMatrixAt(fruitIndex, dummy.matrix);
        orchardFruit.setColorAt(fruitIndex++, tmpColor.setHex([0xd94b39, 0xf29b38, 0xd7bd45, 0x8db94a][(i + f) % 4]));
      }
    }
    root.add(orchardTrunks, orchardCanopies, orchardFruit);
    poiMarkers.push({ x: 2180, z: 1340, color: '#dc8246', label: 'Vườn Cây Ăn Quả' });

    // Timber produce barn and woven reed fence make the farm read as a working village.
    const barn = new THREE.Group();
    const barnX = 900, barnZ = 1470, barnY = getHeight(barnX, barnZ);
    const timber = new THREE.MeshStandardMaterial({ color: 0x765237, roughness: 0.88 });
    const roofWood = new THREE.MeshStandardMaterial({ color: 0x493b2e, roughness: 0.9 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(20, 11, 15), timber);
    body.position.y = 5.5;
    barn.add(body);
    const roofA = new THREE.Mesh(new THREE.BoxGeometry(12, 0.9, 17), roofWood);
    roofA.position.set(-5.1, 12.2, 0);
    roofA.rotation.z = -0.55;
    const roofB = roofA.clone();
    roofB.position.x = 5.1;
    roofB.rotation.z = 0.55;
    barn.add(roofA, roofB);
    const barnDoor = new THREE.Mesh(new THREE.BoxGeometry(3.4, 5.6, 0.4), new THREE.MeshStandardMaterial({ color: 0x422d21, roughness: 0.9 }));
    barnDoor.position.set(0, 2.8, 7.7);
    barn.add(barnDoor);
    barn.position.set(barnX, barnY, barnZ);
    root.add(barn);
    colliders.push({ x: barnX, z: barnZ, r: 13, top: barnY + 15 });
    poiMarkers.push({ x: barnX, z: barnZ, color: '#a77b4e', label: 'Kho Nông Sản Gỗ' });
    poiMarkers.push({ x: fields[0], z: fields[1], color: '#94bc57', label: 'Vườn Nông Nghiệp 20 Loại Cây Trồng' });
  } else if (kingdomId === 'thuy') {
    // 🌊 VƯƠNG QUỐC ĐẠI DƯƠNG — OCEANA KINGDOM (Gate Isle + Miracle Fruit + CRYSTAL-CLEAR Underwater Coral Metropolis!)
    skyConfig = { zenith: 0x1062b5, mid: 0x4db3ed, horizon: 0xcbf0ff, fog: 0xc2ecff, fogDensity: 0.00065 };

    // Crystal-Clear Refractive Ocean Surface GLSL Shader (Transparent & DoubleSide so you ALWAYS see through the water!)
    crystalOceanMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uCrystalVision: { value: 0.0 }
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uCrystalVision;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vec2 p = vWorldPos.xz * 0.045;
          float w1 = sin(p.x * 2.4 + uTime * 1.6) * cos(p.y * 2.1 - uTime * 1.3) * 0.5 + 0.5;
          float w2 = sin((p.x - p.y) * 3.8 - uTime * 2.2) * 0.5 + 0.5;
          float caustic = pow(w1 * 0.55 + w2 * 0.45, 2.4);
          vec3 col = mix(vec3(0.08, 0.58, 0.84), vec3(0.55, 0.94, 1.0), caustic * 0.65 + 0.2);
          float sparkle = smoothstep(0.84, 0.98, caustic);
          col += vec3(0.95, 0.99, 1.0) * sparkle * 0.55;
          // Reveal the reef and descent trail clearly through the moving surface shimmer.
          float baseAlpha = mix(0.36, 0.16, uCrystalVision);
          float alpha = baseAlpha + sparkle * 0.14;
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide
    });

    const oceanSurface = new THREE.Mesh(new THREE.PlaneGeometry(2200, 2200), crystalOceanMat);
    oceanSurface.rotation.x = -Math.PI / 2;
    oceanSurface.position.y = 0.0;
    oceanSurface.renderOrder = 2;
    root.add(oceanSurface);

    // SPECIAL INTERACTABLE: MIRACLE AQUA-FRUIT TREE (Cây Trái Thần Kì) on Gate Isle at (12, -14)!
    const ftY = getHeight(12, -14);
    const fruitTree = buildRealisticTree({ scale: 1.46, tint: 'aqua', withPlanter: false, seed: 4 });
    fruitTree.position.set(12, ftY, -14);
    colliders.push({ x: 12, z: -14, r: 0.7, top: ftY + 5.2 });
    const fruitMat = new THREE.MeshStandardMaterial({ color: 0x93f5ff, emissive: 0x38bdf8, emissiveIntensity: 1.7, roughness: 0.15 });
    for (let f = 0; f < 6; f++) {
      const a = (f / 6) * Math.PI * 2;
      const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 14), fruitMat);
      fruit.position.set(Math.cos(a) * 2.55, 4.55 + (f % 2) * 0.45, Math.sin(a) * 2.55);
      fruitTree.add(fruit);
      animatedObjects.push({ type: 'float', mesh: fruit, baseY: fruit.position.y, phase: f });
    }
    root.add(fruitTree);
    interactables.push({
      id: 'miracle_fruit_tree',
      label: 'Quả Thần Kì · Mang phép lặn ra ngoài Oceana',
      pos: new THREE.Vector3(12, ftY, -14),
      radius: 6.8,
      type: 'miracle_fruit'
    });
    poiMarkers.push({ x: 12, z: -14, color: '#38bdf8', label: 'Cây Trái Thần Kì' });

    // Five extra edible aqua-fruit trees sit just inside Gate Isle's shoreline.
    const beachFruitSites = [[0, -82], [-78, -8], [-72, 50], [-6, 84], [65, -48]];
    beachFruitSites.forEach(([fx, fz], i) => {
      const fy = getHeight(fx, fz);
      const tree = buildRealisticTree({ scale: 1.34, tint: 'aqua', withPlanter: false, seed: 14 + i });
      tree.position.set(fx, fy, fz);
      colliders.push({ x: fx, z: fz, r: 0.7, top: fy + 5.2 });
      for (let f = 0; f < 6; f++) {
        const a = (f / 6) * Math.PI * 2;
        const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 14), fruitMat);
        fruit.position.set(Math.cos(a) * 2.4, 4.35 + (f % 2) * 0.45, Math.sin(a) * 2.4);
        tree.add(fruit);
        animatedObjects.push({ type: 'float', mesh: fruit, baseY: fruit.position.y, phase: f + i });
      }
      root.add(tree);
      interactables.push({
        id: `miracle_fruit_tree_beach_${i + 1}`,
        label: 'Quả Thần Kì · Mang phép lặn ra ngoài Oceana',
        pos: new THREE.Vector3(fx, fy, fz),
        radius: 6.8,
        type: 'miracle_fruit'
      });
      poiMarkers.push({ x: fx, z: fz, color: '#38bdf8', label: `Cây Trái Thần Kì Ven Biển ${i + 1}` });
    });

    // Native coastal trees and low beach growth make Gate Isle feel like a living shore.
    const islandTreeCount = compactScene ? 8 : 16;
    let islandTrees = 0;
    for (let attempt = 0; attempt < islandTreeCount * 5 && islandTrees < islandTreeCount; attempt++) {
      const angle = rand() * Math.PI * 2;
      const radius = 36 + rand() * 50;
      const tx = Math.cos(angle) * radius;
      const tz = Math.sin(angle) * radius + 5;
      const ty = getHeight(tx, tz);
      if (ty < 0.15 || Math.abs(tx) < 16 || occupied(tx, tz, 5)) continue;
      const tree = buildRealisticTree({ scale: 0.82 + rand() * 0.42, tint: 'aqua', withPlanter: false, seed: 40 + islandTrees });
      tree.position.set(tx, ty, tz);
      root.add(tree);
      colliders.push({ x: tx, z: tz, r: 0.58, top: ty + 4.4 });
      islandTrees++;
    }

    const beachGrass = new THREE.InstancedMesh(
      new THREE.ConeGeometry(0.22, 1.35, 5),
      new THREE.MeshStandardMaterial({ color: 0x82b876, roughness: 0.88 }),
      compactScene ? 85 : 180
    );
    beachGrass.count = 0;
    for (let attempt = 0; attempt < beachGrass.instanceMatrix.count * 2 && beachGrass.count < beachGrass.instanceMatrix.count; attempt++) {
      const angle = rand() * Math.PI * 2;
      const radius = 22 + rand() * 68;
      const gx = Math.cos(angle) * radius;
      const gz = Math.sin(angle) * radius + 5;
      const gy = getHeight(gx, gz);
      if (gy < 0.15 || Math.abs(gx) < 13 || occupied(gx, gz, 2.2)) continue;
      dummy.position.set(gx, gy + 0.58, gz);
      dummy.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI * 2, (rand() - 0.5) * 0.2);
      dummy.scale.set(0.72 + rand() * 0.7, 0.55 + rand() * 1.1, 0.72 + rand() * 0.7);
      dummy.updateMatrix();
      beachGrass.setMatrixAt(beachGrass.count, dummy.matrix);
      beachGrass.setColorAt(beachGrass.count++, tmpColor.setHex([0x6d9d68, 0x92b977, 0x6eaa91][attempt % 3]));
    }
    root.add(beachGrass);

    // A continuous pearl-sand ribbon follows the seabed, so the descent has no raised tile steps.
    const pearlGlowMat = new THREE.MeshStandardMaterial({ color: 0xe0f9ff, emissive: 0x38bdf8, emissiveIntensity: 1.5, roughness: 0.15 });
    const coralArchMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x0369a1, emissiveIntensity: 0.32, roughness: 0.3 });
    const sandRoadMat = new THREE.MeshStandardMaterial({ color: 0xe8f4f8, emissive: 0x1e6b8a, emissiveIntensity: 0.17, roughness: 0.72, side: THREE.DoubleSide });
    const pathGeo = new THREE.BufferGeometry();
    const pathSegments = compactScene ? 140 : 240;
    const pathStart = -55;
    const pathEnd = -505;
    const pathWidth = 8.4;
    const pathPositions = new Float32Array((pathSegments + 1) * 2 * 3);
    const pathIndices = [];
    for (let row = 0; row <= pathSegments; row++) {
      const u = row / pathSegments;
      const z = pathStart + (pathEnd - pathStart) * u;
      const centerX = Math.sin(u * Math.PI * 1.3) * 7.5;
      for (let side = 0; side < 2; side++) {
        const x = centerX + (side ? 1 : -1) * pathWidth * 0.5;
        const y = getHeight(x, z) + 0.17;
        const at = (row * 2 + side) * 3;
        pathPositions[at] = x;
        pathPositions[at + 1] = y;
        pathPositions[at + 2] = z;
      }
      if (row < pathSegments) {
        const at = row * 2;
        pathIndices.push(at, at + 2, at + 1, at + 1, at + 2, at + 3);
      }
    }
    pathGeo.setAttribute('position', new THREE.BufferAttribute(pathPositions, 3));
    pathGeo.setIndex(pathIndices);
    pathGeo.computeVertexNormals();
    root.add(new THREE.Mesh(pathGeo, sandRoadMat));

    const guideCount = 16;
    const guidePosts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.24, 2.1, 8), coralArchMat, guideCount * 2);
    const guidePearls = new THREE.InstancedMesh(new THREE.SphereGeometry(0.38, 12, 10), pearlGlowMat, guideCount * 2);
    const arches = new THREE.InstancedMesh(new THREE.TorusGeometry(5.8, 0.36, 10, 28, Math.PI), coralArchMat, 7);
    for (let s = 0; s < guideCount; s++) {
      const u = 0.06 + (s / (guideCount - 1)) * 0.9;
      const z = pathStart + (pathEnd - pathStart) * u;
      const centerX = Math.sin(u * Math.PI * 1.3) * 7.5;
      const y = getHeight(centerX, z);
      for (let side = 0; side < 2; side++) {
        const x = centerX + (side ? 1 : -1) * 5.6;
        dummy.position.set(x, y + 1.05, z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        guidePosts.setMatrixAt(s * 2 + side, dummy.matrix);
        dummy.position.y = y + 2.2;
        dummy.scale.setScalar(0.82);
        dummy.updateMatrix();
        guidePearls.setMatrixAt(s * 2 + side, dummy.matrix);
      }
    }
    for (let s = 0; s < 7; s++) {
      const u = 0.16 + s * 0.12;
      const z = pathStart + (pathEnd - pathStart) * u;
      const x = Math.sin(u * Math.PI * 1.3) * 7.5;
      dummy.position.set(x, getHeight(x, z) + 0.3, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      arches.setMatrixAt(s, dummy.matrix);
    }
    root.add(guidePosts, guidePearls, arches);

    // Long shafts of sunlight reach from the surface into the deep basin.
    const godRayMat = new THREE.MeshBasicMaterial({
      color: 0xa5f3fc,
      transparent: true,
      opacity: 0.052,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    for (let g = 0; g < 34; g++) {
      const gx = (rand() - 0.5) * 520;
      const gz = -110 - rand() * 520;
      const ray = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 7.5, 128, 10, 1, true), godRayMat);
      ray.position.set(gx, -69, gz);
      ray.rotation.z = 0.16;
      ray.rotation.x = 0.08;
      root.add(ray);
    }

    // Gate Isle Fishing Harbor Village + Underwater Coral Metropolis!
    buildTribalSettlements({
      wallHex: '#e4eff5', accentHex: '#255273', winHex: '#7dd3fc', roofHex: '#1f6ba6', roofDark: '#124269', useDomeRoof: true,
      clusters: [
        { name: 'Làng Ngư Nghiệp Đảo Cánh Cổng', cx: 52, cz: 26, minR: 12, maxR: 48, count: 22 },
        { name: 'Hải Đô Dưới Đáy Biển', cx: 0, cz: -255, minR: 32, maxR: 130, count: 76 },
        { name: 'Chợ Ngọc Trai & Hải Sản Biển Sâu', cx: -115, cz: -210, minR: 18, maxR: 75, count: 38 },
        { name: 'Trang Trại Tảo & Ngọc Trai Biển', cx: 135, cz: -230, minR: 20, maxR: 85, count: 36 },
        { name: 'Khu Vòm Sứa Lam', cx: 185, cz: -350, minR: 24, maxR: 68, count: 42 },
        { name: 'Cảng Tàu Đắm', cx: -185, cz: -410, minR: 22, maxR: 70, count: 38 },
        { name: 'Tháp Đèn Vực Thẳm', cx: 280, cz: -405, minR: 24, maxR: 72, count: 32 }
      ]
    });
    buildBazaarDistrict(...market, 18, [0x2998ff, 0x38bdf8, 0xf472b6, 0x7dd3fc]);
    buildBazaarDistrict(-280, -375, 24, [0x38bdf8, 0xa78bfa, 0x2dd4bf, 0xf472b6]);
    poiMarkers.push({ x: -280, z: -375, color: '#7dd3fc', label: 'Chợ Rạn Vực Thẳm' });

    // 24 Floating Fishing Sailboats around Gate Isle!
    const boatHullGeo = new THREE.BoxGeometry(3.2, 1.1, 7.6);
    const sailGeo = new THREE.ConeGeometry(2.6, 5.5, 3);
    const boatIM = new THREE.InstancedMesh(boatHullGeo, woodMat, 24);
    const sailIM = new THREE.InstancedMesh(sailGeo, new THREE.MeshStandardMaterial({ color: 0xf4f8fc, roughness: 0.8 }), 24);
    for (let b = 0; b < 24; b++) {
      const a = (b / 24) * Math.PI * 2;
      const r = 112 + (b % 4) * 28;
      const bx = Math.cos(a) * r;
      const bz = Math.sin(a) * r + 5;
      dummy.position.set(bx, 0.3, bz);
      dummy.rotation.set(0, a + 1.2, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      boatIM.setMatrixAt(b, dummy.matrix);
      dummy.position.set(bx, 3.6, bz);
      dummy.updateMatrix();
      sailIM.setMatrixAt(b, dummy.matrix);
    }
    root.add(boatIM, sailIM);

    // SCULPTED UNDERWATER PEARL & CORAL CATHEDRAL PALACE (Cung Điện Hải Vương at z = -295)!
    const seaPalace = new THREE.Group();
    const spY = getHeight(0, -295);
    seaPalace.position.set(0, spY, -295);
    const pearlMarble = new THREE.MeshStandardMaterial({ color: 0xe6f6ff, roughness: 0.28, metalness: 0.18 });
    const seaGold = new THREE.MeshStandardMaterial({ color: 0xecc45c, roughness: 0.22, metalness: 0.88 });

    const spBase = new THREE.Mesh(new THREE.CylinderGeometry(48, 53, 4.2, 48), pearlMarble);
    spBase.position.y = 1.6;
    seaPalace.add(spBase);
    for (const [radius, tube, y] of [[35, 0.42, 4.05], [49, 0.62, 4.2], [59, 0.38, 15.8]]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 10, 72), seaGold);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = y;
      seaPalace.add(ring);
    }
    for (let p = 0; p < 16; p++) {
      const a = (p / 16) * Math.PI * 2;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.8, 31, 14), pearlMarble);
      col.position.set(Math.cos(a) * 38, 19.5, Math.sin(a) * 38);
      const capital = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 1.65, 1.8, 12), seaGold);
      capital.position.set(Math.cos(a) * 38, 35.2, Math.sin(a) * 38);
      seaPalace.add(col, capital);
    }
    for (let p = 0; p < 20; p++) {
      const a = (p / 20) * Math.PI * 2;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 1.15, 16, 12), pearlMarble);
      col.position.set(Math.cos(a) * 56, 8, Math.sin(a) * 56);
      const finial = new THREE.Mesh(new THREE.ConeGeometry(2.15, 5.5, 8), seaGold);
      finial.position.set(Math.cos(a) * 56, 19, Math.sin(a) * 56);
      seaPalace.add(col, finial);
    }
    const spDome = new THREE.Mesh(
      new THREE.SphereGeometry(36, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.5),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.45, roughness: 0.16, metalness: 0.25, transparent: true, opacity: 0.78 })
    );
    spDome.position.y = 31;
    seaPalace.add(spDome);
    const spCrown = new THREE.Mesh(new THREE.TorusGeometry(36.2, 0.85, 12, 64), seaGold);
    spCrown.rotation.x = Math.PI / 2;
    spCrown.position.y = 31;
    const spPearl = new THREE.Mesh(new THREE.SphereGeometry(8, 28, 24), pearlGlowMat);
    spPearl.position.y = 18.5;
    seaPalace.add(spCrown, spPearl);
    for (let p = 0; p < 12; p++) {
      const a = (p / 12) * Math.PI * 2;
      const turret = new THREE.Mesh(new THREE.ConeGeometry(3.1, 15, 10), seaGold);
      turret.position.set(Math.cos(a) * 45, 25, Math.sin(a) * 45);
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(1.45, 12, 10), pearlGlowMat);
      lantern.position.set(Math.cos(a) * 45, 33, Math.sin(a) * 45);
      seaPalace.add(turret, lantern);
    }

    // Branching coral buttresses grow into the palace towers, tying its silhouette to the reef.
    const palaceCoralMats = [
      new THREE.MeshStandardMaterial({ color: 0xe77e9b, roughness: 0.52 }),
      new THREE.MeshStandardMaterial({ color: 0x56c5c0, roughness: 0.5 }),
      new THREE.MeshStandardMaterial({ color: 0x9a87d8, roughness: 0.52 })
    ];
    for (let p = 0; p < 12; p++) {
      const a = (p / 12) * Math.PI * 2;
      const sprig = new THREE.Group();
      sprig.position.set(Math.cos(a) * 48, 2.6, Math.sin(a) * 48);
      sprig.rotation.y = -a;
      const material = palaceCoralMats[p % palaceCoralMats.length];
      const trunk = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.35, 4.8, 0),
        new THREE.Vector3(0.2, 10.2, 0.15), new THREE.Vector3(0.9, 15.5, 0.1)
      ]);
      sprig.add(new THREE.Mesh(new THREE.TubeGeometry(trunk, 18, 0.8, 8, false), material));
      for (const side of [-1, 1]) {
        const branch = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0.2, 5.4, 0.08), new THREE.Vector3(side * 2.7, 7.6, 0.12),
          new THREE.Vector3(side * 4.2, 11.2, 0.22), new THREE.Vector3(side * 3.7, 13.7, 0.24)
        ]);
        sprig.add(new THREE.Mesh(new THREE.TubeGeometry(branch, 12, 0.45, 7, false), material));
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.72, 10, 8), pearlGlowMat);
        tip.position.set(side * 3.7, 13.7, 0.24);
        sprig.add(tip);
      }
      seaPalace.add(sprig);
    }
    root.add(seaPalace);
    poiMarkers.push({ x: 0, z: -295, color: '#2998ff', label: 'Cung Điện Hải Vương (Hải Đô)' });

    // Sunken sea-temple ruins on the abyssal plain, with a broken colonnade and fallen lintels.
    const ruinX = -315;
    const ruinZ = -465;
    const ruinY = getHeight(ruinX, ruinZ);
    const ruinStone = new THREE.MeshStandardMaterial({ color: 0x66838b, roughness: 0.84, metalness: 0.12 });
    const ruinGold = new THREE.MeshStandardMaterial({ color: 0xb89b62, roughness: 0.58, metalness: 0.5 });
    const ruinBase = new THREE.Mesh(new THREE.CylinderGeometry(34, 37, 0.45, 40), ruinStone);
    ruinBase.position.set(ruinX, ruinY + 0.2, ruinZ);
    root.add(ruinBase);
    for (let p = 0; p < 18; p++) {
      const a = (p / 18) * Math.PI * 2;
      const h = 7 + ((p * 7) % 11);
      const px = ruinX + Math.cos(a) * 27;
      const pz = ruinZ + Math.sin(a) * 27;
      const column = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.45, h, 10), ruinStone);
      const columnBaseY = ruinY + 0.45;
      column.position.set(px, columnBaseY + h / 2, pz);
      column.rotation.z = Math.cos(a) * (p % 4 === 0 ? 0.18 : 0.045);
      column.rotation.x = Math.sin(a) * (p % 5 === 0 ? 0.14 : 0.045);
      const capital = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.1, 3.6), ruinGold);
      capital.position.set(px, columnBaseY + h, pz);
      root.add(column);
      if (p % 3 !== 0) root.add(capital);
      colliders.push({ x: px, z: pz, r: 1.7, top: columnBaseY + h + 1 });
    }
    for (let side = 0; side < 4; side++) {
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(15, 1.4, 2.2), ruinStone);
      const a = side * Math.PI / 2;
      lintel.position.set(ruinX + Math.cos(a) * 27, ruinY + 13, ruinZ + Math.sin(a) * 27);
      lintel.rotation.y = -a;
      lintel.rotation.z = side % 2 ? 0.08 : -0.05;
      root.add(lintel);
    }
    const relicBase = new THREE.Mesh(new THREE.CylinderGeometry(7, 9, 3, 12), ruinGold);
    relicBase.position.set(ruinX, ruinY + 1.95, ruinZ);
    const relic = new THREE.Mesh(new THREE.ConeGeometry(4.8, 13, 8), pearlGlowMat);
    relic.position.set(ruinX, ruinY + 9.5, ruinZ);
    root.add(relicBase, relic);
    poiMarkers.push({ x: ruinX, z: ruinZ, color: '#6ee7e0', label: 'Tàn Tích Đền Triều Cổ' });

    // Dense gardens of branching, table and fan coral make the seabed read as a living reef city.
    const coralGeo = new THREE.ConeGeometry(2.6, 14, 10);
    const coralMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x164e63, emissiveIntensity: 0.28, roughness: 0.5 });
    const coralCount = compactScene ? 250 : 620;
    const coralIM = new THREE.InstancedMesh(coralGeo, coralMat, coralCount);
    const coralPalette = [0xf472b6, 0x38bdf8, 0x2dd4bf, 0xa78bfa, 0xfb7185];
    coralIM.count = 0;
    for (let c = 0; c < coralCount; c++) {
      let cx = (rand() - 0.5) * 780;
      const cz = -75 - rand() * 600;
      if (Math.abs(cx) < 16) cx += cx >= 0 ? 18 : -18; // keep pearl highway clear!
      if (occupied(cx,cz,6) || inDistrict(cx,cz,6)) continue;
      const cy = getHeight(cx, cz);
      if (cy > -0.55) continue;
      dummy.position.set(cx, cy + 5.5, cz);
      dummy.rotation.set((rand() - 0.5) * 0.28, rand() * 6, (rand() - 0.5) * 0.28);
      dummy.scale.set(0.6 + rand() * 1.2, 0.5 + rand() * 1.5, 0.6 + rand() * 1.2);
      dummy.updateMatrix();
      coralIM.setMatrixAt(coralIM.count, dummy.matrix);
      coralIM.setColorAt(coralIM.count++, tmpColor.setHex(coralPalette[c % coralPalette.length]));
    }
    root.add(coralIM);

    // Shallow reefs wrap around the island edge and lead into the deeper coral gardens.
    const shoreReefCount = compactScene ? 54 : 112;
    const shoreReef = new THREE.InstancedMesh(coralGeo, coralMat, shoreReefCount);
    shoreReef.count = 0;
    for (let c = 0; c < shoreReefCount * 2 && shoreReef.count < shoreReefCount; c++) {
      const angle = rand() * Math.PI * 2;
      const radius = 102 + rand() * 62;
      const cx = Math.cos(angle) * radius;
      const cz = Math.sin(angle) * radius + 5;
      const cy = getHeight(cx, cz);
      if (cy > -0.55 || occupied(cx, cz, 5) || (Math.abs(cx) < 15 && cz > -190 && cz < -45)) continue;
      dummy.position.set(cx, cy + 3.2, cz);
      dummy.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
      dummy.scale.set(0.45 + rand() * 0.8, 0.38 + rand() * 1.1, 0.45 + rand() * 0.8);
      dummy.updateMatrix();
      shoreReef.setMatrixAt(shoreReef.count, dummy.matrix);
      shoreReef.setColorAt(shoreReef.count++, tmpColor.setHex(coralPalette[c % coralPalette.length]));
    }
    root.add(shoreReef);

    const tableCount = compactScene ? 100 : 260;
    const tableTrunks = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(0.7, 1.15, 1, 9), coralMat, tableCount
    );
    const tableCaps = new THREE.InstancedMesh(
      new THREE.SphereGeometry(1, 12, 8), coralMat, tableCount
    );
    tableTrunks.count = tableCaps.count = 0;
    for (let c = 0; c < tableCount; c++) {
      const cx = (rand() - 0.5) * 820;
      const cz = -90 - rand() * 620;
      if (Math.abs(cx) < 19 || occupied(cx, cz, 8) || inDistrict(cx, cz, 8)) continue;
      const cy = getHeight(cx, cz);
      if (cy > -0.55) continue;
      const stemH = 3.5 + rand() * 6;
      const capW = 3.2 + rand() * 4.5;
      dummy.position.set(cx, cy + stemH / 2, cz);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      dummy.scale.set(1, stemH, 1);
      dummy.updateMatrix();
      tableTrunks.setMatrixAt(tableTrunks.count, dummy.matrix);
      tableTrunks.setColorAt(tableTrunks.count++, tmpColor.setHex(coralPalette[c % coralPalette.length]));
      dummy.position.set(cx, cy + stemH + 0.25, cz);
      dummy.scale.set(capW, 1.1 + rand() * 1.2, capW);
      dummy.updateMatrix();
      tableCaps.setMatrixAt(tableCaps.count, dummy.matrix);
      tableCaps.setColorAt(tableCaps.count++, tmpColor.setHex(coralPalette[(c + 2) % coralPalette.length]));
    }
    root.add(tableTrunks, tableCaps);

    const fanCount = compactScene ? 90 : 230;
    const fanMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x164e63, emissiveIntensity: 0.2, roughness: 0.56, side: THREE.DoubleSide });
    const fanIM = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1, 3, 4), fanMat, fanCount);
    fanIM.count = 0;
    for (let c = 0; c < fanCount; c++) {
      const cx = (rand() - 0.5) * 850;
      const cz = -95 - rand() * 620;
      if (Math.abs(cx) < 18 || occupied(cx, cz, 7) || inDistrict(cx, cz, 7)) continue;
      const cy = getHeight(cx, cz);
      if (cy > -0.55) continue;
      dummy.position.set(cx, cy + 5.5, cz);
      dummy.rotation.set((rand() - 0.5) * 0.24, rand() * Math.PI, (rand() - 0.5) * 0.16);
      dummy.scale.set(5 + rand() * 7, 7 + rand() * 11, 1);
      dummy.updateMatrix();
      fanIM.setMatrixAt(fanIM.count, dummy.matrix);
      fanIM.setColorAt(fanIM.count++, tmpColor.setHex(coralPalette[(c + 1) % coralPalette.length]));
    }
    root.add(fanIM);

    // More fish schools occupy the full depth range between the city and abyssal gardens.
    const fishColors = [0x7dd3fc, 0xf472b6, 0xfde047, 0x5eead4];
    const fishCount = compactScene ? 30 : 90;
    for (let f = 0; f < fishCount; f++) {
      const fg = new THREE.Group();
      const fMat = new THREE.MeshStandardMaterial({ color: fishColors[f % 4], emissive: fishColors[f % 4], emissiveIntensity: 0.65, roughness: 0.25 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), fMat);
      body.scale.set(0.55, 0.72, 1.85);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.75, 4), fMat);
      tail.rotation.x = -Math.PI / 2;
      tail.scale.set(0.25, 1, 1);
      tail.position.z = -0.95;
      fg.add(body, tail);
      root.add(fg);
      const fishX = (rand() - 0.5) * 260;
      const fishZ = -230 - rand() * 400;
      swimmingFish.push({
        mesh: fg,
        cx: fishX,
        cz: fishZ,
        r: 10 + rand() * 16,
        y: getHeight(fishX, fishZ) + 30 + rand() * 35,
        phase: rand() * Math.PI * 2,
        speed: 0.38 + rand() * 0.45
      });
    }
  } else if (kingdomId === 'hoa') {
    skyConfig = { zenith: 0x391823, mid: 0x9a3927, horizon: 0xf19a55, fog: 0x73372d, fogDensity: 0.00017 };
    const hoaDistricts = [
      { name: 'Khu Ngũ Hỏa Sơn', cx: -850, cz: -1950, minR: 260, maxR: 650, count: 30, color: '#f35b36', anchors: hoaVolcanoes },
      { name: 'Đại Địa Dung Nham', cx: 1230, cz: 50, minR: 260, maxR: 600, count: 20, color: '#ff7938' },
      { name: 'Thành Phố Hỏa Diệm', cx: 0, cz: 180, minR: 250, maxR: 500, count: 20, color: '#e68b49' },
      { name: 'Rừng Hỏa Sinh', cx: -1900, cz: 480, minR: 250, maxR: 570, count: 15, color: '#d95043' },
      { name: 'Cao Nguyên Tro Đen', cx: 1980, cz: 1830, minR: 250, maxR: 520, count: 15, color: '#9b728a' }
    ];
    hoaDistricts.forEach(d=>poiMarkers.push({ x:d.cx,z:d.cz,color:d.color,label:d.name }));
    const stoneSite = FIRE_QUESTS.find(q=>q.prop==='stone').at;
    hearths = buildHearths(...stoneSite,getHeight,colliders);
    root.add(hearths.altar);
    poiMarkers.push({ x:stoneSite[0],z:stoneSite[1],color:'#ffbd3d',label:'Tế đàn Năm Bếp Lửa' });

    // Exactly five volcanic cones, each with its own obsidian, crater color and ridge shape.
    const volcanicMeshes = [];
    hoaVolcanoes.forEach((profile,index)=>{
      const centerGround = getHeight(profile.x,profile.z);
      const baseY = centerGround-profile.height*0.76;
      const geometry = cragGeometry(profile.radius,profile.height,profile.vent);
      const rock = new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({ color:profile.rock, roughness:index===2?0.96:0.82, metalness:index===2?0.08:0.2 }));
      rock.position.set(profile.x,baseY+profile.height*0.5,profile.z);
      root.add(rock);
      const lavaMat = new THREE.MeshStandardMaterial({ color:profile.lava,emissive:profile.lava,emissiveIntensity:index===0?2.2:1.65,roughness:0.2,metalness:0.08,side:THREE.DoubleSide });
      const craterFloorY = baseY+profile.height*0.78+3;
      const crater = new THREE.Mesh(new THREE.CircleGeometry(profile.vent*0.78,44),lavaMat);
      crater.rotation.x=-Math.PI/2;
      crater.position.set(profile.x,craterFloorY,profile.z);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(profile.vent*0.98,10,9,44),new THREE.MeshStandardMaterial({ color:profile.rock,roughness:0.82,metalness:0.2 }));
      rim.rotation.x=Math.PI/2;
      rim.position.set(profile.x,baseY+profile.height,profile.z);
      root.add(crater,rim);
      animatedObjects.push({ type:'lava',mat:lavaMat,base:index===0?2.2:1.65,phase:index*1.4,amplitude:0.42 });
      const glow = new THREE.PointLight(profile.lava,index===0?5:3.5,profile.radius*1.7,1.8);
      glow.position.set(profile.x,craterFloorY+25,profile.z);
      root.add(glow);
      poiMarkers.push({ x:profile.x,z:profile.z,color:`#${profile.lava.toString(16).padStart(6,'0')}`,label:profile.name });
      volcanicMeshes.push({ ...profile,baseY,topY:baseY+profile.height,craterFloorY });
    });

    // Hắc Nham Sơn opens into deep basalt galleries with natural columns and ember crystals.
    const blackCaves=[[-1810,-1050],[-1360,-1270],[-1910,-590]];
    blackCaves.forEach(([x,z],i)=>{
      const y=getHeight(x,z);
      const mouth=new THREE.Mesh(new THREE.TorusGeometry(82+i*9,16,10,28,Math.PI),new THREE.MeshStandardMaterial({color:0x18191d,roughness:0.96,metalness:0.14}));
      mouth.position.set(x,y+67,z);mouth.rotation.y=i*0.73;root.add(mouth);
      const dark=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),new THREE.MeshStandardMaterial({color:0x0c0e12,roughness:1}));
      dark.position.set(x,y+60,z+2);dark.scale.set(70+i*8,58+i*7,4);root.add(dark);
      for(let p=0;p<7;p++){
        const a=p*Math.PI*2/7;
        const pillar=new THREE.Mesh(new THREE.CylinderGeometry(7+(p%2)*3,10+(p%3)*2,45+(p%4)*9,6),new THREE.MeshStandardMaterial({color:0x29272b,roughness:0.95}));
        pillar.position.set(x+Math.cos(a)*(65+(p%2)*30),y+22,z+Math.sin(a)*52);root.add(pillar);
      }
      const innerGem=new THREE.Mesh(new THREE.OctahedronGeometry(20,1),new THREE.MeshStandardMaterial({color:0xe56d3a,emissive:0xc23122,emissiveIntensity:0.85,roughness:0.2}));
      innerGem.position.set(x,y+32,z-8);innerGem.scale.y=2.2;root.add(innerGem);
    });

    // Glowing magma rivers leave the craters, follow lower ravines, and fork toward the plains.
    const addMagmaFlow=(profile,angle,branch)=>{
      const d=[profile.vent*0.78,profile.radius*0.44,profile.radius*0.78,profile.radius*1.16,profile.radius*1.55];
      const points=d.map((distance,i)=>{
        let x=profile.x+Math.cos(angle)*distance,z=profile.z+Math.sin(angle)*distance;
        const radial=Math.hypot(x,z);
        if(radial>2820){x*=2820/radial;z*=2820/radial;}
        const y=i===0?profile.craterFloorY+8:getHeight(x,z)+[0,38,22,10,4][i];
        return new THREE.Vector3(x,y,z);
      });
      const curve=new THREE.CatmullRomCurve3(points,false,'centripetal');
      const sections=compactScene?72:132;
      const createRibbon=(factor)=>{
        const positions=new Float32Array((sections+1)*2*3),indices=[];
        for(let s=0;s<=sections;s++){
          const u=s/sections,p=curve.getPoint(u),tangent=curve.getTangent(u).normalize(),nx=tangent.z,nz=-tangent.x;
          const width=(13*(1-u)+4)*factor;
          for(let side=0;side<2;side++){
            const sign=side?1:-1,x=p.x+nx*width*sign,z=p.z+nz*width*sign,at=(s*2+side)*3;
            positions[at]=x;positions[at+1]=p.y+0.3;positions[at+2]=z;
          }
          if(s<sections){const at=s*2;indices.push(at,at+2,at+1,at+1,at+2,at+3);}
        }
        const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3));geo.setIndex(indices);geo.computeVertexNormals();return geo;
      };
      const glowMat=new THREE.MeshBasicMaterial({color:profile.lava,transparent:true,opacity:0.25,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending});
      const flowMat=new THREE.MeshStandardMaterial({color:profile.lava,emissive:profile.lava,emissiveIntensity:2.0,roughness:0.18,metalness:0.1,side:THREE.DoubleSide});
      root.add(new THREE.Mesh(createRibbon(2.2),glowMat),new THREE.Mesh(createRibbon(1),flowMat));
      animatedObjects.push({type:'lava',mat:flowMat,base:2,phase:branch*0.7+angle,amplitude:0.5});
    };
    volcanicMeshes.forEach((profile,index)=>{
      const branches=index===0?3:2;
      for(let branch=0;branch<branches;branch++) addMagmaFlow(profile,index*1.1+branch*Math.PI*2/branches,branch+index*3);
    });
    const lavaFallMat=new THREE.MeshStandardMaterial({color:0xff5a25,emissive:0xff4018,emissiveIntensity:2.25,transparent:true,opacity:0.86,roughness:0.18,side:THREE.DoubleSide,depthWrite:false});
    for(const [i,site] of [[-410,-520],[820,-390],[-820,700],[620,1190]].entries()){
      const [x,z]=site,y=getHeight(x,z);
      const fall=new THREE.Mesh(new THREE.PlaneGeometry(42+(i%2)*18,42+(i%3)*24),lavaFallMat);
      fall.position.set(x,y+24,z);fall.rotation.y=i*0.72;
      root.add(fall);
      if(i===0)animatedObjects.push({type:'lava',mat:lavaFallMat,base:2.25,phase:1.8,amplitude:0.4});
    }
    const magmaLakeMat=new THREE.MeshStandardMaterial({color:0xff4c27,emissive:0xff351a,emissiveIntensity:2.1,roughness:0.16,metalness:0.12,transparent:true,opacity:0.94,side:THREE.DoubleSide});
    for(const [x,z,r] of [[850,420,175],[-700,830,115],[1970,1880,92]]){
      const lake=new THREE.Mesh(new THREE.CircleGeometry(r,48),magmaLakeMat);
      lake.rotation.x=-Math.PI/2;lake.position.set(x,getHeight(x,z)+1.7,z);root.add(lake);
    }
    animatedObjects.push({type:'lava',mat:magmaLakeMat,base:2.1,phase:2.6,amplitude:0.5});

    // Geothermal pools add cool mineral color and steam to the ash plateau.
    const hotWaterMat = new THREE.MeshStandardMaterial({ color:0x477f72,emissive:0x17634e,emissiveIntensity:0.58,roughness:0.26,metalness:0.08,transparent:true,opacity:0.91,side:THREE.DoubleSide });
    const springRimMat = new THREE.MeshStandardMaterial({ color:0x29272a,roughness:0.91,metalness:0.12 });
    for (const [x,z,r] of [[1420,2230,54],[1670,2340,62],[2340,1240,48]]) {
      const y=getHeight(x,z);
      const water=new THREE.Mesh(new THREE.CircleGeometry(r,40),hotWaterMat);
      water.rotation.x=-Math.PI/2;water.position.set(x,y+2.5,z);
      const rim=new THREE.Mesh(new THREE.TorusGeometry(r*0.96,6,8,40),springRimMat);
      rim.rotation.x=Math.PI/2;rim.position.set(x,y+3,z);
      root.add(water,rim);
    }

    // The imperial citadel stands in the first volcano's crater, with five symbolic towers.
    const firstVolcano=volcanicMeshes[0];
    const palace=new THREE.Group();
    palace.position.set(0,firstVolcano.craterFloorY+18,-1550);
    const obsidian=new THREE.MeshStandardMaterial({color:0x211a20,roughness:0.67,metalness:0.37});
    const magmaStone=new THREE.MeshStandardMaterial({color:0x702c2b,roughness:0.58,metalness:0.24});
    const throneCrystalMat=new THREE.MeshStandardMaterial({color:0xff5144,emissive:0xb31422,emissiveIntensity:1.1,roughness:0.18,metalness:0.3});
    const citadelBase=new THREE.Mesh(new THREE.CylinderGeometry(198,224,22,10),obsidian);
    citadelBase.position.y=11;palace.add(citadelBase);
    const keep=new THREE.Mesh(new THREE.CylinderGeometry(70,92,106,8),magmaStone);
    keep.position.y=74;palace.add(keep);
    const keepCrown=new THREE.Mesh(new THREE.ConeGeometry(98,76,8),obsidian);
    keepCrown.position.y=165;palace.add(keepCrown);
    for(let i=0;i<5;i++){
      const a=i*Math.PI*2/5-Math.PI/2,r=132,h=126+(i%3)*25;
      const tower=new THREE.Mesh(new THREE.CylinderGeometry(26,39,h,7),i%2?magmaStone:obsidian);
      tower.position.set(Math.cos(a)*r,22+h/2,Math.sin(a)*r);palace.add(tower);
      const cap=new THREE.Mesh(new THREE.ConeGeometry(43,75,7),obsidian);
      cap.position.set(Math.cos(a)*r,22+h+36,Math.sin(a)*r);palace.add(cap);
      const flameGem=new THREE.Mesh(new THREE.OctahedronGeometry(13,1),new THREE.MeshStandardMaterial({color:[0xff4729,0xff9a2e,0xc43fe0,0xffd060,0xff5b39][i],emissive:[0xff4729,0xff9a2e,0xc43fe0,0xffd060,0xff5b39][i],emissiveIntensity:1.05,roughness:0.18}));
      flameGem.position.set(Math.cos(a)*r,22+h+79,Math.sin(a)*r);flameGem.scale.y=1.8;palace.add(flameGem);
      const innerBridge=new THREE.Mesh(new THREE.BoxGeometry(16,7,r-56),magmaStone);
      innerBridge.position.set(Math.cos(a)*r*0.5,28,Math.sin(a)*r*0.5);innerBridge.rotation.y=a+Math.PI/2;palace.add(innerBridge);
    }
    // A dragon pair forms the obsidian gate around the red crystal throne.
    const gateMat=new THREE.MeshStandardMaterial({color:0x29232a,roughness:0.55,metalness:0.4});
    for(const side of [-1,1]){
      const curve=new THREE.CatmullRomCurve3([
        new THREE.Vector3(side*132,14,160),new THREE.Vector3(side*112,74,184),
        new THREE.Vector3(side*82,127,182),new THREE.Vector3(side*60,166,155)
      ]);
      palace.add(new THREE.Mesh(new THREE.TubeGeometry(curve,20,12,9,false),gateMat));
      const dragonHead=new THREE.Mesh(new THREE.IcosahedronGeometry(17,1),gateMat);
      dragonHead.position.set(side*60,166,155);palace.add(dragonHead);
      const horn=new THREE.Mesh(new THREE.ConeGeometry(7,32,5),magmaStone);
      horn.position.set(side*70,188,153);horn.rotation.z=side*-0.42;palace.add(horn);
    }
    const throne=new THREE.Group();
    const throneSeat=new THREE.Mesh(new THREE.BoxGeometry(48,15,36),magmaStone);throneSeat.position.y=10;
    const throneBack=new THREE.Mesh(new THREE.OctahedronGeometry(30,1),throneCrystalMat);throneBack.position.set(0,50,-4);throneBack.scale.set(1.1,2.2,0.62);
    throne.add(throneSeat,throneBack);
    for(const side of [-1,1]){
      const arm=new THREE.Mesh(new THREE.BoxGeometry(9,29,33),obsidian);arm.position.set(side*26,22,0);throne.add(arm);
    }
    throne.position.set(0,25,100);palace.add(throne);
    root.add(palace);
    colliders.push({x:0,z:-1550,r:90,top:firstVolcano.craterFloorY+315});
    const palacePhysics=createLocalPhysicsCollector();
    palacePhysics.addFloor(-198,198,-198,198,22,5);
    villagePhysicsList.push({physics:palacePhysics.data,offset:new THREE.Vector3(0,palace.position.y,-1550)});
    poiMarkers.push({x:0,z:-1550,color:'#d94c34',label:'Cung Điện Hỏa Hoàng — Ngai Tinh Thể Lửa'});

    // Dark stone causeways connect the citadel, city, fire forest and ash plateau.
    const causewayPhysics=createLocalPhysicsCollector();
    const buildCauseway=(start,end,width)=>{
      const dx=end[0]-start[0],dz=end[1]-start[1],length=Math.hypot(dx,dz),segments=Math.ceil(length/68),yaw=Math.atan2(dx,dz);
      const deckIM=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({color:0x332a2d,roughness:0.84,metalness:0.25}),segments);
      const railIM=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),obsidian,segments*2);
      for(let s=0;s<segments;s++){
        const u=(s+0.5)/segments,x=start[0]+dx*u,z=start[1]+dz*u,y=getHeight(x,z)+13,segmentLength=length/segments+2;
        dummy.position.set(x,y,z);dummy.rotation.set(0,yaw,0);dummy.scale.set(width,5,segmentLength);dummy.updateMatrix();deckIM.setMatrixAt(s,dummy.matrix);
        const hx=(Math.abs(Math.cos(yaw))*width+Math.abs(Math.sin(yaw))*segmentLength)*0.5;
        const hz=(Math.abs(Math.sin(yaw))*width+Math.abs(Math.cos(yaw))*segmentLength)*0.5;
        causewayPhysics.addFloor(x-hx,x+hx,z-hz,z+hz,y+2.5,5);
        for(let side=0;side<2;side++){
          dummy.position.set(x+Math.cos(yaw)*(side?1:-1)*(width*0.5-2),y+6,z-Math.sin(yaw)*(side?1:-1)*(width*0.5-2));
          dummy.rotation.set(0,yaw,0);dummy.scale.set(4,10,segmentLength);dummy.updateMatrix();railIM.setMatrixAt(s*2+side,dummy.matrix);
        }
      }
      root.add(deckIM,railIM);
    };
    buildCauseway([0,-1360],[0,100],38);
    buildCauseway([0,250],[-1860,480],34);
    buildCauseway([0,250],[1950,1780],36);
    villagePhysicsList.push({physics:causewayPhysics.data,offset:new THREE.Vector3()});

    // The lava-lit city square sits among obsidian pylons and glowing stone seams.
    const cityX=0,cityZ=220,cityY=getHeight(cityX,cityZ);
    const plaza=new THREE.Mesh(new THREE.CircleGeometry(195,12),new THREE.MeshStandardMaterial({color:0x33292c,roughness:0.76,metalness:0.24}));
    plaza.rotation.x=-Math.PI/2;plaza.position.set(cityX,cityY+1,cityZ);root.add(plaza);
    const plazaRing=new THREE.Mesh(new THREE.TorusGeometry(174,5,8,48),magmaStone);
    plazaRing.rotation.x=Math.PI/2;plazaRing.position.set(cityX,cityY+2.4,cityZ);root.add(plazaRing);
    for(let i=0;i<10;i++){
      const a=i*Math.PI*2/10;
      const pillar=new THREE.Mesh(new THREE.CylinderGeometry(7,11,36+(i%3)*8,6),obsidian);
      pillar.position.set(cityX+Math.cos(a)*155,cityY+20,cityZ+Math.sin(a)*155);root.add(pillar);
      const cap=new THREE.Mesh(new THREE.OctahedronGeometry(8,1),new THREE.MeshStandardMaterial({color:0xff6d38,emissive:0xc23020,emissiveIntensity:0.72}));
      cap.position.set(cityX+Math.cos(a)*155,cityY+43+(i%3)*4,cityZ+Math.sin(a)*155);root.add(cap);
    }

    buildTribalSettlements({
      wallHex:'#482d2d',accentHex:'#211a20',winHex:'#ff8a43',roofHex:'#8b342a',roofDark:'#4a2024',clusters:hoaDistricts
    });

    // Firewood forest, heat-loving flowers and black ash fields give the other districts life.
    const treeCount=compactScene?300:660;
    const trunks=new THREE.InstancedMesh(new THREE.CylinderGeometry(1.2,2.2,1,8),new THREE.MeshStandardMaterial({color:0x211d20,roughness:0.93}),treeCount);
    const crowns=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.79,emissive:0x2e1009,emissiveIntensity:0.22}),treeCount*2);
    trunks.count=0;crowns.count=0;
    const leafColors=[0x982f27,0xc74827,0xe56c28,0x7d292e,0xe0a33d];
    let treeIndex=0;
    for(let attempt=0;attempt<treeCount*6&&treeIndex<treeCount;attempt++){
      const x=-1900+(rand()-0.5)*1450,z=480+(rand()-0.5)*1200;
      if(Math.hypot(x+1900,z-480)<640)continue;
      const y=getHeight(x,z),h=17+rand()*30;
      dummy.position.set(x,y+h*0.5,z);dummy.rotation.set(0,rand()*Math.PI,0);dummy.scale.set(2+rand()*2,h,2+rand()*2);dummy.updateMatrix();trunks.setMatrixAt(treeIndex,dummy.matrix);
      for(let c=0;c<2;c++){
        const a=treeIndex*0.8+c*Math.PI;
        dummy.position.set(x+Math.cos(a)*4,y+h*0.84+c*5,z+Math.sin(a)*4);dummy.rotation.set(0,rand()*Math.PI,0);dummy.scale.set(9+rand()*8,12+rand()*16,9+rand()*8);dummy.updateMatrix();
        crowns.setMatrixAt(treeIndex*2+c,dummy.matrix);crowns.setColorAt(treeIndex*2+c,tmpColor.setHex(leafColors[(treeIndex+c*2)%leafColors.length]));
      }
      treeIndex++;
    }
    trunks.count=treeIndex;crowns.count=treeIndex*2;
    root.add(trunks,crowns);
    const fireFlowerCount=compactScene?200:470;
    const fireFlowers=new THREE.InstancedMesh(new THREE.OctahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xff3a16,emissiveIntensity:0.42,roughness:0.36}),fireFlowerCount);
    const flowerColors=[0xffb33f,0xff5537,0xd85ae0,0xffe36f,0xf18352];
    for(let i=0;i<fireFlowerCount;i++){
      const x=-1900+(rand()-0.5)*1500,z=480+(rand()-0.5)*1250,y=getHeight(x,z),s=0.7+rand()*1.6;
      dummy.position.set(x,y+1.5,z);dummy.rotation.set(0,rand()*Math.PI,0);dummy.scale.set(s,s*(1.1+rand()),s);dummy.updateMatrix();
      fireFlowers.setMatrixAt(i,dummy.matrix);fireFlowers.setColorAt(i,tmpColor.setHex(flowerColors[i%flowerColors.length]));
    }
    root.add(fireFlowers);
    const mushroomCount=compactScene?38:92;
    const mushroomStems=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.8,1.25,1,7),new THREE.MeshStandardMaterial({color:0x4b3330,roughness:0.82}),mushroomCount);
    const mushroomCaps=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8,0,Math.PI*2,0,Math.PI*0.58),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0x7a291c,emissiveIntensity:0.64,roughness:0.34}),mushroomCount);
    const mushroomColors=[0xf35b39,0xb768d2,0xf3aa45];
    for(let i=0;i<mushroomCount;i++){
      const x=-1860+(rand()-0.5)*1380,z=460+(rand()-0.5)*1120,y=getHeight(x,z),height=2.2+rand()*3.5;
      dummy.position.set(x,y+height*0.5,z);dummy.rotation.set(0,rand()*Math.PI,0);dummy.scale.set(1,height,1);dummy.updateMatrix();mushroomStems.setMatrixAt(i,dummy.matrix);
      dummy.position.set(x,y+height+0.8,z);dummy.scale.set(2.5+rand()*1.7,2.2+rand()*1.6,2.5+rand()*1.7);dummy.updateMatrix();mushroomCaps.setMatrixAt(i,dummy.matrix);
      mushroomCaps.setColorAt(i,tmpColor.setHex(mushroomColors[i%mushroomColors.length]));
    }
    root.add(mushroomStems,mushroomCaps);
    const ashRocks=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.94}),compactScene?260:580);
    const ashColors=[0x29272b,0x403638,0x5b4743,0x4e4b50];
    for(let i=0;i<ashRocks.instanceMatrix.count;i++){
      const x=1980+(rand()-0.5)*1500,z=1830+(rand()-0.5)*1200,y=getHeight(x,z),s=4+rand()*14;
      dummy.position.set(x,y+s*0.28,z);dummy.rotation.set(rand()*0.3,rand()*Math.PI,rand()*0.3);dummy.scale.set(s*1.4,s*0.55,s);dummy.updateMatrix();
      ashRocks.setMatrixAt(i,dummy.matrix);ashRocks.setColorAt(i,tmpColor.setHex(ashColors[i%ashColors.length]));
    }
    root.add(ashRocks);
    for(const [x,z,r] of [[-2060,480,72],[2010,1850,62]]){
      const spring=new THREE.Mesh(new THREE.CircleGeometry(r,32),new THREE.MeshStandardMaterial({color:0x7b5d57,emissive:0xa84828,emissiveIntensity:0.48,roughness:0.22,transparent:true,opacity:0.82,side:THREE.DoubleSide}));
      spring.rotation.x=-Math.PI/2;spring.position.set(x,getHeight(x,z)+0.6,z);root.add(spring);
    }
  } else if (kingdomId === 'tho') {
    // 🏜️ VƯƠNG QUỐC THỔ — TERRASAND OASIS (Five Ancient Districts, River, Oases and the Earth Crown Palace)
    skyConfig = { zenith: 0x2468a8, mid: 0x73b0dc, horizon: 0xf2cfa0, fog: 0xe6cfa8, fogDensity: 0.00085 };

    // Six oasis lakes preserve the original royal oasis and open a green chain through the desert.
    const oases = thoOasisSites;
    oases.forEach((o) => {
      const lake = new THREE.Mesh(new THREE.CircleGeometry(o.r, 32), waterShaderMat);
      lake.rotation.x = -Math.PI / 2;
      lake.position.set(o.x, getHeight(o.x, o.z) + 0.15, o.z);
      root.add(lake);
      poiMarkers.push({ x: o.x, z: o.z, color: '#14b8a6', label: o.label });
    });

    // WONDER: Giant Terra Monolith Temple & Golden Sandstone Pyramid Arch at (0, -245)!
    const monument = new THREE.Mesh(
      new THREE.ConeGeometry(68, 120, 4),
      new THREE.MeshStandardMaterial({ color: 0xb88044, roughness: 0.72 })
    );
    monument.rotation.y = Math.PI / 4;
    monument.position.set(0, 58, -245);
    root.add(monument);
    colliders.push({x:0,z:-245,r:50,top:77});
    poiMarkers.push({ x: 0, z: -245, color: '#c68346', label: 'Đền Đất Mẹ' });

    buildTribalSettlements({
      wallHex: '#e3c79b', accentHex: '#784c24', winHex: '#ffe0a3', roofHex: '#c48a47', roofDark: '#8c5c28', useDomeRoof: true,
      clusters: thoDistricts
    });
    buildBazaarDistrict(...market, 18, [0x14b8a6, 0xd99b52, 0xe6b84c, 0x9e4534]);
    buildFarmZone(...fields, 16, 0x6ea342, 0xd9b355, 2);

    // A single river descends from the high mesa, winds through the canyon and city, and reaches the desert oases.
    const terraRiver = new THREE.CatmullRomCurve3(thoRiverPoints.map(([x,z]) => new THREE.Vector3(x,getHeight(x,z)+0.9,z)),false,'centripetal');
    const riverSections=compactScene?280:520;
    const riverPositions=new Float32Array((riverSections+1)*2*3),riverIndices=[];
    for(let i=0;i<=riverSections;i++){
      const u=i/riverSections,p=terraRiver.getPoint(u),tangent=terraRiver.getTangent(u).normalize();
      const nx=tangent.z,nz=-tangent.x,width=21+7*Math.sin(u*Math.PI*6)**2;
      for(let side=0;side<2;side++){
        const sign=side?1:-1,x=p.x+nx*width*sign,z=p.z+nz*width*sign,at=(i*2+side)*3;
        riverPositions[at]=x;riverPositions[at+1]=getHeight(x,z)+0.98;riverPositions[at+2]=z;
      }
      if(i<riverSections){const at=i*2;riverIndices.push(at,at+2,at+1,at+1,at+2,at+3);}
    }
    const terraRiverGeo=new THREE.BufferGeometry();
    terraRiverGeo.setAttribute('position',new THREE.BufferAttribute(riverPositions,3));
    terraRiverGeo.setIndex(riverIndices);terraRiverGeo.computeVertexNormals();
    root.add(new THREE.Mesh(terraRiverGeo,waterShaderMat));
    const riverBankRocks=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:0x9b7954,roughness:0.96}),compactScene?190:410);
    for(let i=0;i<riverBankRocks.instanceMatrix.count;i++){
      const u=rand(),p=terraRiver.getPoint(u),tangent=terraRiver.getTangent(u).normalize(),side=i%2?1:-1;
      const distance=28+rand()*38,x=p.x+tangent.z*distance*side,z=p.z-tangent.x*distance*side,y=getHeight(x,z),s=3+rand()*11;
      dummy.position.set(x,y+s*0.32,z);dummy.rotation.set(rand()*0.3,rand()*Math.PI,rand()*0.3);dummy.scale.set(s*1.4,s*0.62,s);dummy.updateMatrix();
      riverBankRocks.setMatrixAt(i,dummy.matrix);riverBankRocks.setColorAt(i,tmpColor.setHex([0x816746,0xa1855d,0x675746,0xb0966d][i%4]));
    }
    root.add(riverBankRocks);

    // Broad sandstone bridges cross the canyon at three natural narrows.
    const canyonBridgeMat=new THREE.MeshStandardMaterial({color:0xb47a4d,roughness:0.86,metalness:0.04});
    const canyonBridgeTrim=new THREE.MeshStandardMaterial({color:0x6d4b38,roughness:0.9});
    const canyonBridgePhysics=createLocalPhysicsCollector();
    for(const z of [-560,110,760]){
      const centerX=1430+z*0.1,length=850;
      const deckY=Math.max(getHeight(centerX-length*0.5,z),getHeight(centerX+length*0.5,z))+18;
      const bridge=new THREE.Group();bridge.position.set(centerX,deckY,z);
      const deck=new THREE.Mesh(new THREE.BoxGeometry(length,11,48),canyonBridgeMat);deck.position.y=0;bridge.add(deck);
      for(const side of [-1,1]){
        const rail=new THREE.Mesh(new THREE.BoxGeometry(length,12,5),canyonBridgeTrim);rail.position.set(0,10,side*22);bridge.add(rail);
        for(let post=0;post<=8;post++){
          const pillar=new THREE.Mesh(new THREE.CylinderGeometry(3,4,17,6),canyonBridgeMat);
          pillar.position.set(-length*0.48+post*length*0.12,12,side*20);bridge.add(pillar);
        }
        const archCurve=new THREE.CatmullRomCurve3([
          new THREE.Vector3(-length*0.48,-5,side*14),new THREE.Vector3(-length*0.22,-72,side*14),
          new THREE.Vector3(0,-102,side*14),new THREE.Vector3(length*0.22,-72,side*14),new THREE.Vector3(length*0.48,-5,side*14)
        ]);
        bridge.add(new THREE.Mesh(new THREE.TubeGeometry(archCurve,38,7,8,false),canyonBridgeTrim));
      }
      root.add(bridge);
      canyonBridgePhysics.addFloor(centerX-length*0.5,centerX+length*0.5,z-24,z+24,deckY+5.5,6);
      poiMarkers.push({x:centerX,z,color:'#c58b5d',label:'Cầu Đá Đại Hẻm Núi'});
    }
    villagePhysicsList.push({physics:canyonBridgePhysics.data,offset:new THREE.Vector3()});

    const caveMat=new THREE.MeshStandardMaterial({color:0x231d1a,roughness:1});
    const caveRimMat=new THREE.MeshStandardMaterial({color:0xb1744b,roughness:0.91});
    for(const z of [-1050,-520,20,560,1080]){
      const centerX=1430+z*0.1;
      for(const side of [-1,1]){
        const x=centerX+side*430,y=getHeight(x,z);
        const mouth=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),caveMat);
        mouth.position.set(x,y+25,z);mouth.rotation.y=side<0?Math.PI/2:-Math.PI/2;mouth.scale.set(36,27,8);root.add(mouth);
        const arch=new THREE.Mesh(new THREE.TorusGeometry(1,0.13,8,22,Math.PI),caveRimMat);
        arch.position.set(x,y+27,z);arch.rotation.set(Math.PI/2,side<0?Math.PI/2:-Math.PI/2,0);arch.scale.set(37,30,1);root.add(arch);
        for(const offset of [-1,1]){
          const support=new THREE.Mesh(new THREE.CylinderGeometry(3.7,5.2,39,6),caveRimMat);
          support.position.set(x,y+19,z+offset*29);root.add(support);
        }
      }
    }

    const mesaLakeMat=new THREE.MeshStandardMaterial({color:0x5aafbb,emissive:0x1a6672,emissiveIntensity:0.38,roughness:0.2,metalness:0.18,transparent:true,opacity:0.91,side:THREE.DoubleSide});
    const mesaLake=new THREE.Mesh(new THREE.CircleGeometry(82,40),mesaLakeMat);mesaLake.rotation.x=-Math.PI/2;mesaLake.position.set(2000,getHeight(2000,-1110)+0.9,-1110);root.add(mesaLake);
    const mesaLakeRim=new THREE.Mesh(new THREE.TorusGeometry(88,6,8,40),new THREE.MeshStandardMaterial({color:0x9a7654,roughness:0.88}));mesaLakeRim.rotation.x=Math.PI/2;mesaLakeRim.position.set(2000,getHeight(2000,-1110)+1.4,-1110);root.add(mesaLakeRim);
    poiMarkers.push({x:2000,z:-1110,color:'#62b2bf',label:'Hồ Cao Nguyên Địa Tầng'});
    const waterfallMat=new THREE.MeshStandardMaterial({color:0x8bced1,emissive:0x225f70,emissiveIntensity:0.28,transparent:true,opacity:0.73,roughness:0.22,side:THREE.DoubleSide,depthWrite:false});
    const waterfall=new THREE.Mesh(new THREE.PlaneGeometry(62,142),waterfallMat);waterfall.position.set(1460,getHeight(1460,-720)+70,-720);waterfall.rotation.y=Math.PI/2;root.add(waterfall);

    const pillarCount=compactScene?16:30;
    const naturalPillars=new THREE.InstancedMesh(new THREE.CylinderGeometry(16,28,1,7),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.93}),pillarCount);
    const pillarPalette=[0x956549,0xb47a50,0x71503d,0xc09162,0x7c5943];
    for(let i=0;i<pillarCount;i++){
      const z=-1250+(i/(pillarCount-1))*2450,side=i%2?1:-1,cx=1430+z*0.1;
      const x=cx+side*(480+(i%4)*28),y=getHeight(x,z),h=85+(i%6)*24+rand()*30;
      dummy.position.set(x,y+h*0.5,z);dummy.rotation.set((rand()-0.5)*0.08,rand()*Math.PI,(rand()-0.5)*0.08);dummy.scale.set(1,h,1);dummy.updateMatrix();
      naturalPillars.setMatrixAt(i,dummy.matrix);naturalPillars.setColorAt(i,tmpColor.setHex(pillarPalette[i%pillarPalette.length]));
    }
    root.add(naturalPillars);

    // The Earth Crown Palace sits on the highest mesa, above a five-tower court and a long public stair.
    const palaceX=1650,palaceZ=-1450,palaceY=getHeight(palaceX,palaceZ),terraPalace=new THREE.Group();
    terraPalace.position.set(palaceX,palaceY,palaceZ);
    const sandstone=new THREE.MeshStandardMaterial({color:0xc28b58,roughness:0.82});
    const paleLimestone=new THREE.MeshStandardMaterial({color:0xe2c99e,roughness:0.76});
    const darkEarthStone=new THREE.MeshStandardMaterial({color:0x6c4b36,roughness:0.9});
    const bronzeTrim=new THREE.MeshStandardMaterial({color:0x8e633d,roughness:0.48,metalness:0.38});
    const palaceBase=new THREE.Mesh(new THREE.CylinderGeometry(268,294,30,12),darkEarthStone);palaceBase.position.y=15;terraPalace.add(palaceBase);
    const courtyardRing=new THREE.Mesh(new THREE.TorusGeometry(248,5,8,64),bronzeTrim);courtyardRing.rotation.x=Math.PI/2;courtyardRing.position.y=32;terraPalace.add(courtyardRing);
    const centralHall=new THREE.Mesh(new THREE.BoxGeometry(172,122,156),sandstone);centralHall.position.set(0,91,0);terraPalace.add(centralHall);
    const hallRoof=new THREE.Mesh(new THREE.ConeGeometry(128,62,8),paleLimestone);hallRoof.position.set(0,183,0);terraPalace.add(hallRoof);
    const hallCrown=new THREE.Mesh(new THREE.SphereGeometry(1,12,8,0,Math.PI*2,0,Math.PI/2),bronzeTrim);hallCrown.position.set(0,208,0);hallCrown.scale.set(54,31,54);terraPalace.add(hallCrown);
    for(let i=0;i<5;i++){
      const a=i*Math.PI*2/5-Math.PI/2,r=181,h=148+(i%3)*24;
      const tower=new THREE.Mesh(new THREE.CylinderGeometry(28,38,h,8),i%2?paleLimestone:sandstone);
      tower.position.set(Math.cos(a)*r,30+h*0.5,Math.sin(a)*r);terraPalace.add(tower);
      const roof=new THREE.Mesh(new THREE.ConeGeometry(47,68,8),bronzeTrim);roof.position.set(Math.cos(a)*r,30+h+34,Math.sin(a)*r);terraPalace.add(roof);
      const cap=new THREE.Mesh(new THREE.SphereGeometry(1,8,6),paleLimestone);cap.position.set(Math.cos(a)*r,30+h+71,Math.sin(a)*r);cap.scale.set(12,8,12);terraPalace.add(cap);
      const colonnade=new THREE.Mesh(new THREE.BoxGeometry(20,8,r-92),paleLimestone);colonnade.position.set(Math.cos(a)*r*0.48,40,Math.sin(a)*r*0.48);colonnade.rotation.y=a;terraPalace.add(colonnade);
    }
    for(let i=0;i<16;i++){
      const a=i*Math.PI*2/16,post=new THREE.Mesh(new THREE.CylinderGeometry(5.5,7.2,48,8),paleLimestone);
      post.position.set(Math.cos(a)*229,55,Math.sin(a)*229);terraPalace.add(post);
      const capital=new THREE.Mesh(new THREE.BoxGeometry(16,7,16),bronzeTrim);capital.position.set(Math.cos(a)*229,82,Math.sin(a)*229);terraPalace.add(capital);
    }
    const throne=new THREE.Group();
    const throneSeat=new THREE.Mesh(new THREE.BoxGeometry(44,16,38),darkEarthStone);throneSeat.position.y=12;
    const throneBack=new THREE.Mesh(new THREE.DodecahedronGeometry(27,1),bronzeTrim);throneBack.position.set(0,48,-5);throneBack.scale.set(1,1.8,0.62);
    throne.add(throneSeat,throneBack);throne.position.set(0,36,92);terraPalace.add(throne);
    for(const side of [-1,1]){
      const gateColumn=new THREE.Mesh(new THREE.CylinderGeometry(9,13,82,8),paleLimestone);gateColumn.position.set(side*54,71,252);terraPalace.add(gateColumn);
    }
    const palaceGate=new THREE.Mesh(new THREE.TorusGeometry(54,9,10,28,Math.PI),bronzeTrim);palaceGate.position.set(0,112,252);terraPalace.add(palaceGate);
    const gateLintel=new THREE.Mesh(new THREE.BoxGeometry(132,18,28),darkEarthStone);gateLintel.position.set(0,147,252);terraPalace.add(gateLintel);
    for(let i=0;i<5;i++){
      const a=i*Math.PI*2/5,relief=new THREE.Group();relief.position.set(Math.cos(a)*236,66,Math.sin(a)*236);relief.rotation.y=Math.PI/2-a;
      const slab=new THREE.Mesh(new THREE.BoxGeometry(42,30,3),paleLimestone);relief.add(slab);
      for(let peak=0;peak<3;peak++){
        const motif=new THREE.Mesh(new THREE.ConeGeometry(5.5,10+(peak===1?4:0),3),bronzeTrim);
        motif.position.set((peak-1)*11,-2,2.2);relief.add(motif);
      }
      const earthMark=new THREE.Mesh(new THREE.TorusGeometry(6,1.6,6,16),bronzeTrim);earthMark.position.set(0,9,2.5);relief.add(earthMark);
      terraPalace.add(relief);
    }
    const palacePool=new THREE.Mesh(new THREE.CircleGeometry(50,32),waterShaderMat);palacePool.rotation.x=-Math.PI/2;palacePool.position.set(0,32,-178);terraPalace.add(palacePool);
    root.add(terraPalace);
    colliders.push({x:palaceX,z:palaceZ,r:105,top:palaceY+255});
    const palacePhysics=createLocalPhysicsCollector();palacePhysics.addFloor(-270,270,-270,270,30,5);
    villagePhysicsList.push({physics:palacePhysics.data,offset:new THREE.Vector3(palaceX,palaceY,palaceZ)});
    poiMarkers.push({x:palaceX,z:palaceZ,color:'#d6b27b',label:'Cung Điện Thổ Hoàng — Ngũ Tháp'});

    const stairCurve=new THREE.CatmullRomCurve3([[1650,-1450],[1800,-1050],[1490,-600],[1180,-190],[760,210],[260,260]].map(([x,z])=>new THREE.Vector3(x,getHeight(x,z)+3,z)),false,'centripetal');
    const stairCount=compactScene?54:92,terraStairs=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),paleLimestone,stairCount);
    const stairPhysics=createLocalPhysicsCollector();
    for(let i=0;i<stairCount;i++){
      const t=(i+0.5)/stairCount,p=stairCurve.getPoint(t),tan=stairCurve.getTangent(t),yaw=Math.atan2(tan.x,tan.z);
      dummy.position.set(p.x,p.y,p.z);dummy.rotation.set(0,yaw,0);dummy.scale.set(43,3.4,Math.max(14,stairCurve.getLength()/stairCount+3));dummy.updateMatrix();terraStairs.setMatrixAt(i,dummy.matrix);
      stairPhysics.addFloor(p.x-21.5,p.x+21.5,p.z-12,p.z+12,p.y+1.7,4);
    }
    root.add(terraStairs);villagePhysicsList.push({physics:stairPhysics.data,offset:new THREE.Vector3()});

    // A half-buried sandstone archive and broken columns mark the ancient desert city.
    const ruinMat=new THREE.MeshStandardMaterial({color:0xb98255,roughness:0.94});
    const ruinX=-1250,ruinZ=1900,ruinY=getHeight(ruinX,ruinZ);
    const buriedHall=new THREE.Mesh(new THREE.BoxGeometry(172,70,112),ruinMat);buriedHall.position.set(ruinX,ruinY+22,ruinZ);buriedHall.rotation.y=0.18;root.add(buriedHall);
    const buriedRoof=new THREE.Mesh(new THREE.ConeGeometry(116,92,4),darkEarthStone);buriedRoof.position.set(ruinX,ruinY+53,ruinZ);buriedRoof.rotation.y=Math.PI/4;root.add(buriedRoof);
    for(let i=0;i<11;i++){
      const a=i*2.39996,r=115+rand()*95,h=15+rand()*40;
      const column=new THREE.Mesh(new THREE.CylinderGeometry(5,7,h,7),i%3?ruinMat:paleLimestone);
      column.position.set(ruinX+Math.cos(a)*r,ruinY+h*0.5-3,ruinZ+Math.sin(a)*r);column.rotation.z=(rand()-0.5)*0.12;root.add(column);
    }
    poiMarkers.push({x:ruinX,z:ruinZ,color:'#c88957',label:'Tàn Tích Thành Phố Bị Cát Vùi'});

    // 45 3D Desert Livestock Animals (Camels / Sheep / Cattle Herds grazing around Oasis #2!)
    const animalBodyGeo = new THREE.SphereGeometry(1, 10, 7).scale(0.66, 0.55, 1.09);
    const animalHeadGeo = new THREE.SphereGeometry(1, 8, 6).scale(0.32, 0.37, 0.49);
    const legs = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.13, 0.085, 0.9, 6), woodMat, 45*4);
    const animalMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });
    const aBodyIM = new THREE.InstancedMesh(animalBodyGeo, animalMat, 45);
    const aHeadIM = new THREE.InstancedMesh(animalHeadGeo, animalMat, 45);
    const animalCols = [0xf5ebd6, 0xc99c68, 0x8f6339, 0xe6d5b8];
    for (let a = 0; a < 45; a++) {
      const ang = rand() * Math.PI * 2;
      const dist = 38 + rand() * 78;
      const ax = -170 + Math.cos(ang) * dist;
      const az = 100 + Math.sin(ang) * dist;
      const ay = getHeight(ax, az);
      const rot = rand() * Math.PI * 2;
      const col = tmpColor.setHex(animalCols[a % animalCols.length]);
      dummy.position.set(ax, ay + 0.9, az);
      dummy.rotation.set(0, rot, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      aBodyIM.setMatrixAt(a, dummy.matrix);
      aBodyIM.setColorAt(a, col);

      dummy.position.set(ax + Math.sin(rot) * 1.25, ay + 1.45, az + Math.cos(rot) * 1.25);
      dummy.updateMatrix();
      aHeadIM.setMatrixAt(a, dummy.matrix);
      aHeadIM.setColorAt(a, col);
      for (let k = 0; k < 4; k++) {
        const dx = k%2 ? 0.34 : -0.34, dz = k<2 ? 0.6 : -0.6;
        dummy.position.set(ax + dx*Math.cos(rot) + dz*Math.sin(rot), ay + 0.45, az + dz*Math.cos(rot) - dx*Math.sin(rot));
        dummy.updateMatrix();
        legs.setMatrixAt(4*a+k, dummy.matrix);
      }
    }
    root.add(aBodyIM, aHeadIM, legs);

    // Keep the original three NPC locations on raised timber docks above the water.
    const docks = new THREE.Group();
    const dockPhysics = createLocalPhysicsCollector();
    const planks = new THREE.MeshStandardMaterial({ color: 0xae7647, roughness: 0.85 });
    for (const [id, x, start, end] of [
      ['tho_chieftain', 0, -51, 16],
      ['tho_herder', -165, 92, 137],
      ['tho_fisher', 140, -148, -116]
    ]) {
      dockHeights.set(id, 0.46);
      dockPhysics.addFloor(x-2.4, x+2.4, start, end, 0.46, 0.22);
      for (let z = start; z < end; z++) {
        box(docks, z % 4 ? planks : woodMat, 4.8, 0.22, 0.98, x, 0.35, z + 0.5);
        if (z % 5) continue;
        for (const side of [-1, 1]) {
          const px = x + side * 2.26;
          box(docks, woodMat, 0.28, 1.36, 0.28, px, 0.64, z);
          box(docks, planks, 0.36, 0.16, 0.36, px, 1.36, z);
          dockPhysics.addBoxCenter(px, 0.72, z, 0.32, 1.44, 0.32);
        }
      }
    }
    root.add(batchRigid(docks));
    villagePhysicsList.push({ physics: dockPhysics.data, offset: new THREE.Vector3() });

    // Share the curved trunk and the crown across the groves, keeping trunks on dry land.
    const palm = buildDesertPalmTree(1, 1.1);
    palm.updateMatrixWorld();
    const locations = [];
    for (const o of oases) {
      for (let i = 0; i < 65; i++) {
        const angle = rand() * Math.PI * 2;
        const r = o.r + 2 + rand() * 42;
        const x = o.x + r * Math.cos(angle), z = o.z + r * Math.sin(angle);
        if (Math.abs(x) < 6 || Math.hypot(x-houseSpot.x, z-houseSpot.z) < 17 ||
            colliders.some(c => Math.hypot(c.x-x, c.z-z) < c.r+3)) continue;
        const y = getHeight(x,z), size = 1.25 + rand()*1.5;
        dummy.position.set(x, y, z);
        dummy.rotation.set(0, -angle, 0);
        dummy.scale.setScalar(size);
        dummy.updateMatrix();
        locations.push(dummy.matrix.clone());
        colliders.push({ x, z, r: 0.28*size, top: y + 3.9*size });
      }
    }
    palm.traverse(part => {
      if (!part.isMesh) return;
      const trees = new THREE.InstancedMesh(part.geometry, part.material, locations.length);
      locations.forEach((m,i) => trees.setMatrixAt(i, dummy.matrix.multiplyMatrices(m, part.matrixWorld)));
      root.add(trees);
    });

    // Baobabs, acacias, hardy shrubs and meadow flowers soften the stone-and-sand regions.
    const baobabCount=compactScene?14:28;
    const baobabTrunks=new THREE.InstancedMesh(new THREE.CylinderGeometry(3.2,5.4,1,9),new THREE.MeshStandardMaterial({color:0x68452d,roughness:0.92}),baobabCount);
    const baobabCrowns=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.86}),baobabCount);
    const acaciaCount=compactScene?110:250;
    const acaciaTrunks=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.9,1.6,1,7),new THREE.MeshStandardMaterial({color:0x68472d,roughness:0.9}),acaciaCount);
    const acaciaCrowns=new THREE.InstancedMesh(new THREE.SphereGeometry(1,9,7),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.86}),acaciaCount*2);
    baobabTrunks.count=baobabCrowns.count=acaciaTrunks.count=acaciaCrowns.count=0;
    let baobabIndex=0,acaciaIndex=0;
    const treeColors=[0x647746,0x78884a,0x8d8b55,0x9b7748,0x586c43];
    for(let attempt=0;attempt<baobabCount*10&&baobabIndex<baobabCount;attempt++){
      const zone=rand()<0.58?thoDistricts[2]:thoDistricts[3];
      const x=zone.cx+(rand()-0.5)*(zone===thoDistricts[2]?1500:1400);
      const z=zone.cz+(rand()-0.5)*(zone===thoDistricts[2]?1350:1250);
      if(colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+20))continue;
      const y=getHeight(x,z),h=25+rand()*24,r=12+rand()*9;
      dummy.position.set(x,y+h*0.48,z);dummy.rotation.set(0,rand()*Math.PI,0);dummy.scale.set(1,h,1);dummy.updateMatrix();baobabTrunks.setMatrixAt(baobabIndex,dummy.matrix);
      dummy.position.set(x,y+h*0.92,z);dummy.scale.set(r,8+rand()*5,r);dummy.updateMatrix();baobabCrowns.setMatrixAt(baobabIndex,dummy.matrix);baobabCrowns.setColorAt(baobabIndex++,tmpColor.setHex(treeColors[attempt%treeColors.length]));
    }
    for(let attempt=0;attempt<acaciaCount*10&&acaciaIndex<acaciaCount;attempt++){
      const zone=rand()<0.72?thoDistricts[2]:thoDistricts[3];
      const x=zone.cx+(rand()-0.5)*(zone===thoDistricts[2]?1650:1450);
      const z=zone.cz+(rand()-0.5)*(zone===thoDistricts[2]?1450:1350);
      if(colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+9))continue;
      const y=getHeight(x,z),h=8+rand()*12;
      dummy.position.set(x,y+h*0.5,z);dummy.rotation.set(0,rand()*Math.PI,0);dummy.scale.set(1,h,1);dummy.updateMatrix();acaciaTrunks.setMatrixAt(acaciaIndex,dummy.matrix);
      for(let crown=0;crown<2;crown++){
        const a=acaciaIndex*0.71+crown*Math.PI;
        dummy.position.set(x+Math.cos(a)*3.5,y+h*0.9+crown*2,z+Math.sin(a)*3.5);dummy.scale.set(7+rand()*5,2.6+rand()*2.5,6+rand()*5);dummy.updateMatrix();
        acaciaCrowns.setMatrixAt(acaciaIndex*2+crown,dummy.matrix);acaciaCrowns.setColorAt(acaciaIndex*2+crown,tmpColor.setHex(treeColors[(acaciaIndex+crown)%treeColors.length]));
      }
      acaciaIndex++;
    }
    baobabTrunks.count=baobabIndex;baobabCrowns.count=baobabIndex;
    acaciaTrunks.count=acaciaIndex;acaciaCrowns.count=acaciaIndex*2;
    root.add(baobabTrunks,baobabCrowns,acaciaTrunks,acaciaCrowns);
    const flowerCount=compactScene?240:560;
    const desertFlowers=new THREE.InstancedMesh(new THREE.OctahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0x25140b,emissiveIntensity:0.09,roughness:0.48}),flowerCount);
    const flowerTints=[0xf0c260,0xe78656,0xd9b9df,0xf0e3c0,0x8fb46a];
    let flowerIndex=0;
    for(let attempt=0;attempt<flowerCount*5&&flowerIndex<flowerCount;attempt++){
      const zone=rand()<0.7?thoDistricts[2]:thoDistricts[4];
      const x=zone.cx+(rand()-0.5)*(zone===thoDistricts[2]?1450:1000),z=zone.cz+(rand()-0.5)*(zone===thoDistricts[2]?1250:1000);
      if(colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+4))continue;
      const y=getHeight(x,z),s=0.8+rand()*1.8;dummy.position.set(x,y+s,z);dummy.rotation.set(0,rand()*Math.PI,0);dummy.scale.set(s,s*(1.2+rand()),s);dummy.updateMatrix();
      desertFlowers.setMatrixAt(flowerIndex,dummy.matrix);desertFlowers.setColorAt(flowerIndex++,tmpColor.setHex(flowerTints[attempt%flowerTints.length]));
    }
    desertFlowers.count=flowerIndex;root.add(desertFlowers);
  }

  // --- 6. SPAWN TRIBAL NPCS SPECIFIC TO THIS KINGDOM ---
  const npcs = KINGDOM_NPCS[kingdomId] || [];
  npcs.forEach((npc) => {
    const ny = dockHeights.get(npc.id) ?? getHeight(npc.pos.x, npc.pos.z);
    const underwater = kingdomId === 'thuy' && ny < -0.55;
    const isFemale = npc.id.includes('priestess') || npc.id.includes('farmer') || npc.id.includes('keeper') || npc.id.includes('merchant') || npc.id.includes('bazaar');
    const characterOptions = {
      primaryColor: npc.color,
      accentColor: npc.accent,
      capeColor: npc.color,
      hairColor: npc.hairColor,
      eyeColor: npc.eyeColor,
      skinTone: el.skinTone,
      isFemale
    };
    const rig = underwater
      ? buildDetailedAnimeCharacter({ ...characterOptions, isHero: false, merfolk: true })
      : buildStoryCharacter(characterOptions);
    const npcY = ny + (underwater ? 1.15 : 0);
    if (underwater) {
      const merfolk = buildMerfolk('thuy', isFemale, npc.id.includes('merchant') ? 2 : 4, true);
      rig.group.add(merfolk.group);
      rig.leftLeg.visible = rig.rightLeg.visible = false;
      animatedObjects.push({ type: 'merfolk', merfolk });
    }
    rig.group.position.set(npc.pos.x, npcY, npc.pos.z);
    rig.group.lookAt(0, npcY, 10);

    const marker = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: el.colorHex, emissiveIntensity: 1.4 })
    );
    marker.position.y = 3.1;
    rig.group.add(marker);
    animatedObjects.push({ type: 'float', mesh: marker, baseY: 3.1, phase: npc.pos.x });

    root.add(rig.group);
    interactables.push({
      id: npc.id,
      label: `Trò chuyện với ${npc.name}`,
      pos: new THREE.Vector3(npc.pos.x, npcY, npc.pos.z),
      radius: 5.5,
      type: 'npc',
      rig, marker, npc
    });
    poiMarkers.push({ x: npc.pos.x, z: npc.pos.z, color: '#ffffff', isNPC: true });
  });

  // --- 6B. BESPOKE 4-LEVEL WALKABLE ELEMENTAL HERO VILLA IN THIS KINGDOM! ---
  const villaY = getHeight(houseSpot.x, houseSpot.z);
  const heroVilla = buildHeroHouse({ theme: kingdomId, ownerName });
  heroVilla.house.position.set(houseSpot.x, villaY, houseSpot.z);
  root.add(heroVilla.house);
  registerDetails(heroVilla.house,zones);
  const heroOff = new THREE.Vector3(houseSpot.x, villaY, houseSpot.z);
  heroVilla.interactablesLocal.forEach((it) => {
    const wi = { ...it, pos: it.pos.clone().add(heroOff) };
    if (it.seatPos) wi.seatPos = it.seatPos.clone().add(heroOff);
    interactables.push(wi);
  });
  heroVilla.animatedRefs.forEach((ar) => {
    animatedObjects.push({ type: ar.type, mesh: ar.mesh, baseY: ar.baseY, phase: 0.5 });
  });
  poiMarkers.push({ x: houseSpot.x, z: houseSpot.z, color: '#ffffff', label: heroVilla.themeConfig.buildingName });

  // --- 6C. 3 SPACIOUS WALKABLE 3D VILLAGE HOMES IN EVERY ELEMENTAL KINGDOM! ---
  // Open the real 3D hinged door (E) and step straight inside spacious furnished rooms with Beds, Hearths & Kho Chứa Đồ!
  const allDoors = [...(heroVilla.doors || [])];
  const villageNamesByKingdom = {
    kim: ['Nhà Thợ Rèn Đá Mẹ', 'Quán Trọ & Kho Đá Quý', 'Nhà Trưởng Làng Stonework'],
    moc: ['Nhà Dược Sư Thảo Mộc', 'Kho Nông Sản & Lữ Quán Rừng Xanh', 'Nhà Trưởng Làng Naturalia'],
    thuy: ['Nhà Ngư Dân Đảo Cánh Cổng', 'Kho Ngọc Trai & Hải Sản', 'Nhà Trưởng Làng Oceana'],
    hoa: ['Nhà Nghệ Nhân Lò Rèn Hỏa Sơn', 'Kho Khoáng Thạch & Quán Trọ', 'Nhà Trưởng Làng Ignis'],
    tho: ['Nhà Thương Đoàn Ốc Đảo', 'Kho Lương Thực & Lữ Quán Sa Mạc', 'Nhà Trưởng Làng Terrasand']
  };
  const vTitles = villageNamesByKingdom[kingdomId] || villageNamesByKingdom.kim;

  vSpots.forEach((vs, vi) => {
    const vy = getHeight(vs.x, vs.z);
    const vh = buildWalkableVillageHouse3D({ theme: kingdomId, title: vTitles[vi] });
    vh.house.position.set(vs.x, vy, vs.z);
    root.add(vh.house);
    registerDetails(vh.house,zones);
    const vOff = new THREE.Vector3(vs.x, vy, vs.z);
    villagePhysicsList.push({ physics: vh.physics, offset: vOff });
    allDoors.push(...vh.doors);
    vh.interactablesLocal.forEach((it) => {
      const wi = { ...it, pos: it.pos.clone().add(vOff) };
      if (it.seatPos) wi.seatPos = it.seatPos.clone().add(vOff);
      interactables.push(wi);
    });
    poiMarkers.push({ x: vs.x, z: vs.z, color: el.color, label: vTitles[vi] });
  });

  // --- 7. ROAMING KINGDOM RESIDENTS ---
  const thuyRoutes = kingdomId === 'thuy' ? [
    { x: 46, z: 20, r: 31, count: compactScene ? 12 : 40 },
    { x: 0, z: -92, r: 52, count: compactScene ? 4 : 16 },
    { x: 0, z: -250, r: 68, count: compactScene ? 5 : 28 },
    { x: -115, z: -210, r: 39, count: compactScene ? 4 : 28 },
    { x: 135, z: -230, r: 44, count: compactScene ? 4 : 28 },
    { x: 185, z: -350, r: 36, count: compactScene ? 3 : 24 },
    { x: -185, z: -410, r: 40, count: compactScene ? 2 : 24 },
    { x: 280, z: -405, r: 42, count: compactScene ? 2 : 12 }
  ] : [];
  // Residents are individual 3D characters. Building the full population during a
  // teleport can stall the transition, especially on phones with tighter WebGL memory.
  const densePopulationKingdom = kingdomId === 'thuy' || kingdomId === 'moc';
  const desktopResidentCount = densePopulationKingdom
    ? 200
    : kingdomId === 'hoa' || kingdomId === 'tho' ? 40 : kingdomId === 'kim' ? 100 : 30;
  const residentCount = compactScene ? (densePopulationKingdom ? 36 : 24) : desktopResidentCount;
  const kimResidentRoutes = [
    { x: -1200, z: -1900, r: 150, count: compactScene ? 5 : 25 },
    { x: 1370, z: -1030, r: 145, count: compactScene ? 5 : 20 },
    { x: 0, z: 250, r: 170, count: compactScene ? 5 : 20 },
    { x: -1550, z: 950, r: 155, count: compactScene ? 5 : 20 },
    { x: 1500, z: 1500, r: 145, count: compactScene ? 4 : 15 }
  ];
  const hoaResidentRoutes = [
    { x: 0, z: -1550, r: 1200, count: compactScene ? 3 : 4 },
    { x: 1620, z: -820, r: 1000, count: compactScene ? 3 : 4 },
    { x: -1580, z: -820, r: 1000, count: compactScene ? 3 : 4 },
    { x: -1510, z: 1280, r: 980, count: compactScene ? 3 : 4 },
    { x: 1530, z: 1290, r: 960, count: compactScene ? 3 : 4 },
    { x: 1230, z: 50, r: 145, count: compactScene ? 3 : 5 },
    { x: 0, z: 180, r: 160, count: compactScene ? 3 : 5 },
    { x: -1900, z: 480, r: 145, count: compactScene ? 2 : 5 },
    { x: 1980, z: 1830, r: 140, count: compactScene ? 1 : 5 }
  ];
  const thoResidentRoutes = [
    { x: -1750, z: 1450, r: 550, count: compactScene ? 4 : 8 },
    { x: 1480, z: 850, r: 550, count: compactScene ? 4 : 8 },
    { x: -1400, z: -600, r: 600, count: compactScene ? 6 : 8 },
    { x: 1650, z: -1450, r: 500, count: compactScene ? 4 : 8 },
    { x: 0, z: 0, r: 720, count: compactScene ? 6 : 8 }
  ];
  const mocResidentRoutes = [
    { x: -1550, z: -1500, r: 250, count: compactScene ? 8 : 30 },
    { x: -80, z: -250, r: 430, count: compactScene ? 16 : 84 },
    { x: 1320, z: -1250, r: 410, count: compactScene ? 12 : 86 }
  ];
  for (let v = 0; v < residentCount; v++) {
    const of = getElementOutfit(kingdomId, v % 10);
    const rig = buildDetailedAnimeCharacter({
      primaryColor: of.primary,
      accentColor: of.accent,
      capeColor: of.cape,
      trimColor: of.trim,
      hairColor: of.hair,
      eyeColor: of.eye,
      skinTone: el.skinTone,
      motif: of.motif,
      silhouette: of.silhouette,
      shoulder: of.shoulder,
      headgear: of.headgear,
      isFemale: of.isFemale,
      isHero: false,
      merfolk: kingdomId === 'thuy'
    });
    let centerX = 0;
    let centerZ = 0;
    let baseR = 45 + (v % 6) * 32;
    let baseA = (v / residentCount) * Math.PI * 2;
    if (kingdomId === 'thuy') {
      let routeStart = 0;
      let route = thuyRoutes[0];
      for (const candidate of thuyRoutes) {
        if (v < routeStart + candidate.count) {
          route = candidate;
          break;
        }
        routeStart += candidate.count;
      }
      const routeIndex = v - routeStart;
      centerX = route.x;
      centerZ = route.z;
      baseR = route.r * (0.6 + rand() * 0.36);
      baseA = (routeIndex / route.count) * Math.PI * 2 + rand() * 0.2;
    } else if (kingdomId === 'moc') {
      let routeStart = 0;
      let route = mocResidentRoutes[0];
      for (const candidate of mocResidentRoutes) {
        if (v < routeStart + candidate.count) {
          route = candidate;
          break;
        }
        routeStart += candidate.count;
      }
      const routeIndex = v - routeStart;
      centerX = route.x;
      centerZ = route.z;
      baseR = route.r * (0.58 + rand() * 0.38);
      baseA = (routeIndex / route.count) * Math.PI * 2 + rand() * 0.2;
    } else if (kingdomId === 'kim') {
      let routeStart = 0;
      let route = kimResidentRoutes[0];
      for (const candidate of kimResidentRoutes) {
        if (v < routeStart + candidate.count) {
          route = candidate;
          break;
        }
        routeStart += candidate.count;
      }
      const routeIndex = v - routeStart;
      centerX = route.x;
      centerZ = route.z;
      baseR = route.r * (0.52 + rand() * 0.42);
      baseA = (routeIndex / route.count) * Math.PI * 2 + rand() * 0.18;
    } else if (kingdomId === 'hoa') {
      let routeStart = 0;
      let route = hoaResidentRoutes[0];
      for (const candidate of hoaResidentRoutes) {
        if (v < routeStart + candidate.count) { route = candidate; break; }
        routeStart += candidate.count;
      }
      const routeIndex = v-routeStart;
      centerX = route.x;
      centerZ = route.z;
      baseR = route.r*(0.52+rand()*0.42);
      baseA = (routeIndex/route.count)*Math.PI*2+rand()*0.18;
    } else if (kingdomId === 'tho') {
      let routeStart=0,route=thoResidentRoutes[0];
      for(const candidate of thoResidentRoutes){
        if(v<routeStart+candidate.count){route=candidate;break;}
        routeStart+=candidate.count;
      }
      const routeIndex=v-routeStart;
      centerX=route.x;centerZ=route.z;
      baseR=route.r*(0.52+rand()*0.42);
      baseA=(routeIndex/route.count)*Math.PI*2+rand()*0.18;
    }
    const merfolk = kingdomId === 'thuy' ? buildMerfolk('thuy', of.isFemale, 1 + (v % 6), true) : null;
    if (merfolk) {
      merfolk.group.visible = false;
      rig.group.add(merfolk.group);
    }
    root.add(rig.group);
    villagers.push({
      rig,
      merfolk,
      centerX,
      centerZ,
      r: baseR,
      phase: baseA,
      speed: (v % 2 === 0 ? 1 : -1) * (kingdomId === 'thuy' ? 0.075 + (v % 4) * 0.018 : 0.04 + (v % 3) * 0.02),
      walkT: v
    });
  }

  // --- 8. SIGNATURE LIVING ECOSYSTEM (Wildlife, Magical Creatures & Flora for this Kingdom!) ---
  const eco = buildKingdomEcosystem(kingdomId, getHeight);
  root.add(eco.group);

  return {
    root,
    zones,
    getHeight,
    colliders,
    interactables,
    animatedObjects,
    villagers,
    population: residentCount,
    swimmingFish,
    windmills,
    poiMarkers,
    skyConfig,
    crystalOceanMat,
    hearths,
    ecosystemCreatures: eco.creatures,
    heroHouseOffset: new THREE.Vector3(houseSpot.x, villaY, houseSpot.z),
    heroHouseEntrance: heroVilla.entranceOffset.clone().add(new THREE.Vector3(houseSpot.x, villaY, houseSpot.z)),
    heroHousePhysics: heroVilla.physics,
    heroHouseName: heroVilla.themeConfig.buildingName,
    heroHouseDoors: allDoors,
    villagePhysicsList,
    boundaryRadius: kingdomId === 'moc' || kingdomId === 'kim' || kingdomId === 'hoa' || kingdomId === 'tho' ? 3036 : 960,
    spawnPos: new THREE.Vector3(0, getHeight(0, kingdomId==='tho' ? 18 : 12), kingdomId==='tho' ? 18 : 12),
    info: {
      viName: el.kingdom.shortName.toUpperCase(),
      enName: el.kingdom.enName.toUpperCase(),
      subtitle: `${el.kingdom.landmark} • Lãnh Địa ${el.name}`
    }
  };
}
