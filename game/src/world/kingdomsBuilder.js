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

/**
 * Builds ANY of the 5 MASSIVE (~100x area: 2,200m x 2,200m, playable radius 950m!)
 * Elemental Kingdoms in full 3D using InstancedMesh for silky 60 FPS:
 * - Stonework Kingdom (Kim) + Monolith Boulder Hero Villa
 * - Naturalia Kingdom (Moc) + Giant Ancient Tree Hero Villa
 * - Oceana Kingdom (Thuy — Gate Isle + Interactive Miracle Fruit Tree + Underwater Coral City + Pearl-Shell Hero Villa!)
 * - Ignis Caldera (Hoa — 5 Volcanoes surrounding 1 Central Volcano + Obsidian-Spire Hero Villa!)
 * - Terrasand Oasis (Tho — Desert Dunes + 3 Lush Oases + 3D Livestock Herds + Sandstone Oasis Hero Villa!)
 */
export function buildElementalKingdom(kingdomId, { waterShaderMat, createPortalVortexShader, ownerName = 'Người Được Chọn' }) {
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

  const el = ELEMENTS[kingdomId];
  const dummy = new THREE.Object3D();
  const tmpColor = new THREE.Color();

  let seed = kingdomId.charCodeAt(0) * 1337 + kingdomId.charCodeAt(1) * 97;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Flat scenic estate location for this Kingdom's Bespoke Elemental Hero Villa!
  const houseSpot = kingdomId === 'tho'
    ? { x: 58, z: 24 }
    : kingdomId === 'thuy'
      ? { x: 40, z: 8 }
      : { x: 44, z: -10 };

  // --- 1. PROCEDURAL HEIGHT FUNCTION PER KINGDOM (Smooth walkable villages + flat Hero Villa pad + epic 2.2km terrain!) ---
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
      // Stonework: Stepped rocky plateaus & tall mountain ridges around Motherstone Peak!
      const raw = (Math.sin(x * 0.008) * Math.cos(z * 0.008) * 24 + Math.sin(x * 0.022 + z * 0.018) * 10) * outerFactor;
      return Math.max(0, Math.round(raw / 3.5) * 3.5 * 0.65 + raw * 0.35);
    }
    if (kingdomId === 'moc') {
      // Naturalia: Lush rolling grasslands & gentle river plains
      return (Math.sin(x * 0.006) * 12 + Math.cos(z * 0.007) * 11) * outerFactor;
    }
    if (kingdomId === 'hoa') {
      // Ignis Caldera: Volcanic basin ringed by rising obsidian crags
      return (Math.abs(Math.sin(x * 0.009) * Math.cos(z * 0.009)) * 28) * outerFactor;
    }
    // Terrasand Oasis: Rolling golden desert sand dunes, flat around the 3 oases!
    const dO1 = Math.hypot(x, z + 30);
    const dO2 = Math.hypot(x + 170, z - 100);
    const dO3 = Math.hypot(x - 160, z + 150);
    const nearOasis = Math.min(1, Math.min(dO1, dO2, dO3) / 115);
    return (Math.sin(x * 0.012 + Math.cos(z * 0.008)) * 16 + Math.cos(z * 0.015) * 9) * nearOasis * outerFactor;
  };

  // --- 2. BUILD MASSIVE 2,200m x 2,200m VERTEX-COLORED TERRAIN MESH ---
  const terrainSize = 2200;
  const segs = compactDevice ? 128 : 200;
  const tGeo = new THREE.PlaneGeometry(terrainSize, terrainSize, segs, segs);
  tGeo.rotateX(-Math.PI / 2);
  const pos = tGeo.attributes.position;
  const cols = new Float32Array(pos.count * 3);

  const biomeColors = {
    kim: { low: 0x6e695f, mid: 0x878175, high: 0xd4be8a },
    moc: { low: 0x488c42, mid: 0x5ca64c, high: 0x3a6e39 },
    thuy: { low: 0x3b9bb8, mid: 0xd9cb9e, high: 0x52ad60 },
    hoa: { low: 0x2e211e, mid: 0x422a24, high: 0x6b2f1c },
    tho: { low: 0xd9a866, mid: 0xc9924d, high: 0xa66f35 }
  }[kingdomId];

  const cLow = new THREE.Color(biomeColors.low);
  const cMid = new THREE.Color(biomeColors.mid);
  const cHigh = new THREE.Color(biomeColors.high);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = elevation(x, z);
    pos.setY(i, y);

    if (kingdomId === 'thuy') {
      if (y < -6) tmpColor.copy(cLow);
      else if (y < 1.2) tmpColor.copy(cMid);
      else tmpColor.copy(cHigh);
    } else if (kingdomId === 'tho') {
      // Green grass rim around the 3 lush desert oases!
      const dO = Math.min(Math.hypot(x, z + 30), Math.hypot(x + 170, z - 100), Math.hypot(x - 160, z + 150));
      if (dO < 72) tmpColor.setHex(0x4c9445);
      else tmpColor.copy(cLow).lerp(cHigh, Math.min(1, Math.abs(y) / 22));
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
    new THREE.MeshStandardMaterial({ vertexColors: true, map: grain, bumpMap: compactDevice ? null : grain, bumpScale: 0.08, roughness: 0.91 })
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
  const fields = { kim:[-185,145], moc:[-185,130], hoa:[-180,135], tho:[-180,145] }[kingdomId];
  const inDistrict = (x,z,r) =>
    (Math.abs(x-market[0]) < r+30 && Math.abs(z-market[1]) < r+18) ||
    (kingdomId === 'thuy' && Math.abs(x+280) < r+37 && Math.abs(z+375) < r+26) ||
    (fields && Math.abs(x-fields[0]) < r+97 && z > fields[1]-72-r && z < fields[1]+(kingdomId==='moc'?108:72)+r);

  const buildTribalSettlements = ({ wallHex, accentHex, winHex, roofHex, roofDark, useDomeRoof = false, clusters = [] }) => {
    const fMat = new THREE.MeshStandardMaterial({ map: createBuildingFacadeTexture(wallHex, accentHex, winHex), roughness: 0.72 });
    const rMat = new THREE.MeshStandardMaterial({ map: createRoofTileTexture(roofHex, roofDark), roughness: 0.65 });

    const houses = [];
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

  if (kingdomId === 'kim') {
    // ⛰️ VƯƠNG QUỐC ĐÁ — STONEWORK KINGDOM
    skyConfig = { zenith: 0x24568a, mid: 0x6e9cc4, horizon: 0xe8d9b8, fog: 0xd9d6c8, fogDensity: 0.0009 };

    // WONDER: Colossal MOTHERSTONE PEAK (Đỉnh Đá Mẹ) at (0, -290)!
    const peakGroup = new THREE.Group();
    peakGroup.position.set(0, 0, -290);
    const basaltMat = new THREE.MeshStandardMaterial({ color: 0x45413b, roughness: 0.65, metalness: 0.25 });
    const peakMat = basaltMat.clone();
    peakMat.vertexColors = true;
    const mainPeak = new THREE.Mesh(cragGeometry(88,250),peakMat);
    mainPeak.position.y = 120;
    peakGroup.add(mainPeak);

    // Golden crystal veins & floating stone monoliths orbiting Motherstone Peak!
    for (let m = 0; m < 8; m++) {
      const a = (m / 8) * Math.PI * 2;
      const mono = new THREE.Mesh(new THREE.OctahedronGeometry(12, 0), m % 2 === 0 ? goldMat : basaltMat);
      mono.scale.set(0.7, 2.5, 0.7);
      mono.position.set(Math.cos(a) * 76, 95 + (m % 3) * 32, Math.sin(a) * 76);
      peakGroup.add(mono);
      animatedObjects.push({ type: 'float', mesh: mono, baseY: mono.position.y, phase: m });
    }
    root.add(peakGroup);
    colliders.push({x:0,z:-290,r:72,top:110});
    poiMarkers.push({ x: 0, z: -290, color: '#f5c542', label: 'Đỉnh Đá Mẹ' });

    // Villages: Stonework Commercial Citadel (East), Mining Village (NW), Terraced Farmland Village (SW), Outer Settlements
    buildTribalSettlements({
      wallHex: '#d4cec2', accentHex: '#3d372e', winHex: '#ffe082', roofHex: '#635c4e', roofDark: '#3d3830',
      clusters: [
        { name: 'Khu Thương Nghiệp Đá', cx: 130, cz: 40, minR: 22, maxR: 115, count: 42 },
        { name: 'Làng Khai Khoáng Quặng Vàng', cx: -155, cz: -140, minR: 20, maxR: 105, count: 34 },
        { name: 'Làng Nông Nghiệp Ruộng Bậc Thang', cx: -175, cz: 135, minR: 25, maxR: 115, count: 32 },
        { name: 'Làng Đá Ngoại Ô', cx: 210, cz: -175, minR: 25, maxR: 130, count: 34 }
      ]
    });
    buildBazaarDistrict(...market, 18, [0xf5c542, 0x857863, 0xd4a026, 0x4b463d]);
    buildFarmZone(...fields, 16, 0xd9a83c, 0x8f9e46, 3);

    // Golden Ore Crystal Formations at the Mining District!
    const oreGeo = new THREE.OctahedronGeometry(3.2, 0);
    const oreMat = new THREE.MeshStandardMaterial({ color: 0xf5c542, emissive: 0xd99b26, emissiveIntensity: 0.75, metalness: 0.85, roughness: 0.2 });
    const oreIM = new THREE.InstancedMesh(oreGeo, oreMat, 55);
    oreIM.count = 0;
    for (let i = 0; i < 55; i++) {
      const ox = -155 + (rand() - 0.5) * 190;
      const oz = -145 + (rand() - 0.5) * 190;
      if (occupied(ox,oz,4)) continue;
      dummy.position.set(ox, getHeight(ox, oz) + 2.2, oz);
      dummy.rotation.set(rand(), rand(), rand());
      dummy.scale.set(0.7, 1.8 + rand(), 0.7);
      dummy.updateMatrix();
      oreIM.setMatrixAt(oreIM.count++, dummy.matrix);
    }
    root.add(oreIM);
    buildInstancedForest(180, 'golden', 140, 750);
  } else if (kingdomId === 'moc') {
    // 🌳 VƯƠNG QUỐC THIÊN NHIÊN — NATURALIA KINGDOM
    skyConfig = { zenith: 0x1d68b0, mid: 0x68b8e0, horizon: 0xdff2d2, fog: 0xd4ebd8, fogDensity: 0.00085 };

    // WONDER: COLOSSAL WORLD TREE (Cây Siêu Đại Thụ) at (0, -280)!
    const wtGroup = new THREE.Group();
    wtGroup.position.set(0, 0, -280);
    const wtTrunk = new THREE.Mesh(
      new THREE.CylinderGeometry(16, 34, 175, 16),
      new THREE.MeshStandardMaterial({ color: 0x5c3e26, roughness: 0.88 })
    );
    wtTrunk.position.y = 85;
    wtGroup.add(wtTrunk);

    // Radiant Emerald World Tree Canopy spanning 200m across!
    const canopyMat = new THREE.MeshStandardMaterial({
      map: createLeafClusterTexture('green'),
      alphaTest: 0.3,
      side: THREE.DoubleSide,
      roughness: 0.65
    });
    const giantLeafGeo = new THREE.PlaneGeometry(92, 92);
    for (let c = 0; c < 36; c++) {
      const a = (c / 36) * Math.PI * 2;
      const r = 22 + (c % 4) * 24;
      const card = new THREE.Mesh(giantLeafGeo, canopyMat);
      card.position.set(Math.cos(a) * r, 155 + (c % 4) * 18, Math.sin(a) * r);
      card.rotation.set((c % 3 - 1) * 0.45, a, 0);
      wtGroup.add(card);
    }
    const crownMat = new THREE.MeshStandardMaterial({color:0x438c51, roughness:0.96});
    for (let i=0;i<12;i++) {
      const a = i * Math.PI/6, r = 46+(i%3)*16;
      const tip = new THREE.Vector3(Math.cos(a)*r,152+(i%4)*8,Math.sin(a)*r);
      const branch = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0,68,0),new THREE.Vector3(tip.x*0.52,110,tip.z*0.52),tip
      ]);
      wtGroup.add(new THREE.Mesh(new THREE.TubeGeometry(branch,10,6,7,false),wtTrunk.material));
      const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(32,1),crownMat);
      crown.position.copy(tip);
      crown.scale.set(1.45,0.92,1.35);
      wtGroup.add(crown);
    }
    root.add(batchRigid(wtGroup));
    colliders.push({x:0,z:-280,r:33,top:175});
    poiMarkers.push({ x: 0, z: -280, color: '#2ecc71', label: 'Cây Thế Giới' });

    // Winding Emerald River for Naturalia Fishery Village!
    const river = new THREE.Mesh(new THREE.PlaneGeometry(52, 1600), waterShaderMat);
    river.rotation.x = -Math.PI / 2;
    river.rotation.z = 0.28;
    river.position.set(205, 0.35, -80);
    root.add(river);

    buildTribalSettlements({
      wallHex: '#e6eadb', accentHex: '#4f3a24', winHex: '#bbf7d0', roofHex: '#2f7a44', roofDark: '#1c4f2a',
      clusters: [
        { name: 'Làng Dưới Tán Cây Thế Giới', cx: 0, cz: -140, minR: 35, maxR: 110, count: 38 },
        { name: 'Chợ Thương Nghiệp Thảo Mộc', cx: 140, cz: 45, minR: 22, maxR: 105, count: 34 },
        { name: 'Vùng Nông Nghiệp Thảo Nguyên', cx: -175, cz: 120, minR: 25, maxR: 120, count: 32 },
        { name: 'Làng Ngư Nghiệp Ven Sông Ngọc', cx: 185, cz: -150, minR: 22, maxR: 95, count: 28 }
      ]
    });
    buildBazaarDistrict(...market, 18, [0x2ecc71, 0x86efac, 0xe6b84c, 0x10b981]);
    buildFarmZone(...fields, 20, 0x62b846, 0xd4b23f, 4);
    buildInstancedForest(420, 'green', 90, 820);
    buildInstancedForest(140, 'blossom', 110, 680);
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
          // Crystal clear! Even clearer (0.16..0.24) once Miracle Fruit vision is active so the entire seabed road shines!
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
      label: 'Ăn Trái Thần Kì · Hóa người cá khi bơi',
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
        label: 'Ăn Trái Thần Kì · Hóa người cá khi bơi',
        pos: new THREE.Vector3(fx, fy, fz),
        radius: 6.8,
        type: 'miracle_fruit'
      });
      poiMarkers.push({ x: fx, z: fz, color: '#38bdf8', label: `Cây Trái Thần Kì Ven Biển ${i + 1}` });
    });

    // ILLUMINATED PEARL-CORAL SEABED HIGHWAY: Guides player clearly from Gate Isle straight into Hải Đô Biển Sâu!
    const pearlGlowMat = new THREE.MeshStandardMaterial({ color: 0xe0f9ff, emissive: 0x38bdf8, emissiveIntensity: 1.5, roughness: 0.15 });
    const coralArchMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x0369a1, emissiveIntensity: 0.45, roughness: 0.3 });
    const sandRoadMat = new THREE.MeshStandardMaterial({ color: 0xe8f4f8, emissive: 0x1e6b8a, emissiveIntensity: 0.25, roughness: 0.72 });

    for (let s = 0; s < 24; s++) {
      const rz = -55 - s * 17.5;
      const ry = getHeight(0, rz);
      // Glowing pearl-sand paving tiles along seabed path
      const tile = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.6, 0.35, 16), sandRoadMat);
      tile.position.set(0, ry + 0.12, rz);
      root.add(tile);

      // Every 2nd segment: Grand Sculpted Coral & Pearl Archway + Twin Floating Sea-Lanterns!
      if (s % 2 === 1 && rz < -85) {
        const arch = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.48, 12, 28, Math.PI), coralArchMat);
        arch.position.set(0, ry + 0.2, rz);
        root.add(arch);
      }
      [-6.2, 6.2].forEach((lx) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.32, 3.2, 10), coralArchMat);
        post.position.set(lx, ry + 1.6, rz);
        const orb = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 12), pearlGlowMat);
        orb.position.set(lx, ry + 3.45, rz);
        root.add(post, orb);
      });
    }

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
    const coralCount = compactDevice ? 250 : 620;
    const coralIM = new THREE.InstancedMesh(coralGeo, coralMat, coralCount);
    const coralPalette = [0xf472b6, 0x38bdf8, 0x2dd4bf, 0xa78bfa, 0xfb7185];
    coralIM.count = 0;
    for (let c = 0; c < coralCount; c++) {
      let cx = (rand() - 0.5) * 780;
      const cz = -155 - rand() * 520;
      if (Math.abs(cx) < 16) cx += cx >= 0 ? 18 : -18; // keep pearl highway clear!
      if (occupied(cx,cz,6) || inDistrict(cx,cz,6)) continue;
      const cy = getHeight(cx, cz);
      dummy.position.set(cx, cy + 5.5, cz);
      dummy.rotation.set((rand() - 0.5) * 0.28, rand() * 6, (rand() - 0.5) * 0.28);
      dummy.scale.set(0.6 + rand() * 1.2, 0.5 + rand() * 1.5, 0.6 + rand() * 1.2);
      dummy.updateMatrix();
      coralIM.setMatrixAt(coralIM.count, dummy.matrix);
      coralIM.setColorAt(coralIM.count++, tmpColor.setHex(coralPalette[c % coralPalette.length]));
    }
    root.add(coralIM);

    const tableCount = compactDevice ? 100 : 260;
    const tableTrunks = new THREE.InstancedMesh(
      new THREE.CylinderGeometry(0.7, 1.15, 1, 9), coralMat, tableCount
    );
    const tableCaps = new THREE.InstancedMesh(
      new THREE.SphereGeometry(1, 12, 8), coralMat, tableCount
    );
    tableTrunks.count = tableCaps.count = 0;
    for (let c = 0; c < tableCount; c++) {
      const cx = (rand() - 0.5) * 820;
      const cz = -175 - rand() * 570;
      if (Math.abs(cx) < 19 || occupied(cx, cz, 8) || inDistrict(cx, cz, 8)) continue;
      const cy = getHeight(cx, cz);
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

    const fanCount = compactDevice ? 90 : 230;
    const fanMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x164e63, emissiveIntensity: 0.2, roughness: 0.56, side: THREE.DoubleSide });
    const fanIM = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1, 3, 4), fanMat, fanCount);
    fanIM.count = 0;
    for (let c = 0; c < fanCount; c++) {
      const cx = (rand() - 0.5) * 850;
      const cz = -180 - rand() * 560;
      if (Math.abs(cx) < 18 || occupied(cx, cz, 7) || inDistrict(cx, cz, 7)) continue;
      const cy = getHeight(cx, cz);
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
    const fishCount = compactDevice ? 30 : 90;
    for (let f = 0; f < fishCount; f++) {
      const fg = new THREE.Group();
      const fMat = new THREE.MeshStandardMaterial({ color: fishColors[f % 4], emissive: fishColors[f % 4], emissiveIntensity: 0.65, roughness: 0.25 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), fMat);
      body.scale.set(0.55, 0.72, 1.85);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.75, 4), fMat);
      tail.rotation.x = Math.PI / 2;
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
    // 🌋 VƯƠNG QUỐC HỎA — IGNIS CALDERA (5 Volcanoes surrounding 1 Central Volcano!)
    skyConfig = { zenith: 0x3b1824, mid: 0x8f3422, horizon: 0xf2964b, fog: 0x7a3826, fogDensity: 0.00095 };

    // The two southern foothills used to cover the caravan stop. Keep the whole
    // ring north of the village and fit stepped collision volumes to the crags.
    const stoneSite = FIRE_QUESTS.find(q => q.prop==='stone').at;
    hearths = buildHearths(...stoneSite,getHeight,colliders);
    root.add(hearths.altar);
    poiMarkers.push({x:stoneSite[0],z:stoneSite[1],color:'#ffbd3d',label:'Tế đàn Năm Bếp Lửa'});
    const volcCenterZ = -550;
    const basaltMat = new THREE.MeshStandardMaterial({ color: 0x241715, vertexColors: true, roughness: 0.88 });
    const lavaMat = new THREE.MeshBasicMaterial({ color: 0xff5a1f });
    function volcano(x,z,r,h,vent) {
      const geometry = cragGeometry(r,h,vent);
      const mountain = new THREE.Mesh(geometry,basaltMat);
      const base = -9;
      mountain.position.set(x,base+h/2,z);
      const crater = new THREE.Mesh(new THREE.CircleGeometry(vent,36),lavaMat);
      crater.rotation.x = -Math.PI/2;
      crater.position.set(x,base+h,z);
      root.add(mountain,crater);
      const p = geometry.attributes.position;
      for (let band=0; band<10; band++) {
        let radius = vent;
        for (let i=0;i<p.count;i++) {
          if (p.getY(i)+h/2 >= (band-1)*h/10)
            radius = Math.max(radius,Math.hypot(p.getX(i),p.getZ(i)));
        }
        colliders.push({x,z,r:radius,top:base+h*(band+1)/10});
      }
    }
    volcano(0,volcCenterZ,125,240,32);
    for (let v = 0; v < 5; v++) {
      const a = v*Math.PI*2/5 - Math.PI/2;
      volcano(Math.cos(a)*260,volcCenterZ + Math.sin(a)*260,82,165,18);
    }
    poiMarkers.push({ x: 0, z: volcCenterZ, color: '#ff4733', label: 'Ngũ Hỏa Sơn' });

    // Follow the ground west of the caravan and the fields.
    const channel = new THREE.PlaneGeometry(1,1,4,150);
    const vertices = channel.attributes.position;
    for (let i=0;i<vertices.count;i++) {
      const u = vertices.getY(i)+0.5;
      const z = -480+u*570;
      const x = -326+40*Math.cos(u*5)+vertices.getX(i)*(14+6*Math.sin(u*14));
      vertices.setXYZ(i,x,getHeight(x,z)+0.18,z);
    }
    lavaMat.side = THREE.DoubleSide;
    root.add(new THREE.Mesh(channel,lavaMat));

    buildTribalSettlements({
      wallHex: '#4a3531', accentHex: '#1f1210', winHex: '#ff944d', roofHex: '#9c2419', roofDark: '#5e130d',
      clusters: [
        { name: 'Thị Trấn Chân Núi Lửa', cx: 0, cz: -70, minR: 32, maxR: 115, count: 40 },
        { name: 'Khu Thương Nghiệp & Xưởng Rèn Lửa', cx: 145, cz: 50, minR: 22, maxR: 110, count: 38 },
        { name: 'Vùng Nông Nghiệp Đất Đỏ Bazan', cx: -175, cz: 125, minR: 24, maxR: 115, count: 32 },
        { name: 'Trạm Thương Đoàn Dung Nham', cx: -135, cz: -135, minR: 20, maxR: 95, count: 28 }
      ]
    });
    buildBazaarDistrict(...market, 18, [0xff4733, 0xf97316, 0xf59e0b, 0x991b1b]);
    buildFarmZone(...fields, 16, 0x9c4a2d, 0x5c8a38, 2);
  } else if (kingdomId === 'tho') {
    // 🏜️ VƯƠNG QUỐC THỔ — TERRASAND OASIS (Golden Desert Dunes + 3 Lush Oases + 3D Livestock Herds!)
    skyConfig = { zenith: 0x2468a8, mid: 0x73b0dc, horizon: 0xf2cfa0, fog: 0xe6cfa8, fogDensity: 0.00085 };

    // 3 Sparkling Turquoise Desert Oasis Lakes!
    const oases = [
      { x: 0, z: -30, r: 44, label: 'Đại Ốc Đảo Hoàng Kim' },
      { x: -170, z: 100, r: 34, label: 'Ốc Đảo Chăn Nuôi' },
      { x: 160, z: -150, r: 36, label: 'Hồ Ngư Nghiệp Sa Mạc' }
    ];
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
      clusters: [
        { name: 'Làng Du Mục Ốc Đảo Hoàng Kim', cx: 0, cz: -105, minR: 35, maxR: 105, count: 38 },
        { name: 'Đại Chợ Thương Đoàn Sa Mạc', cx: 155, cz: 55, minR: 22, maxR: 110, count: 36 },
        { name: 'Khu Chăn Nuôi & Nông Trại Ốc Đảo', cx: -175, cz: 100, minR: 38, maxR: 120, count: 32 },
        { name: 'Làng Đánh Cá Hồ Ốc Đảo', cx: 160, cz: -150, minR: 40, maxR: 105, count: 26 }
      ]
    });
    buildBazaarDistrict(...market, 18, [0x14b8a6, 0xd99b52, 0xe6b84c, 0x9e4534]);
    buildFarmZone(...fields, 16, 0x6ea342, 0xd9b355, 2);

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
  }

  // --- 6. SPAWN TRIBAL NPCS SPECIFIC TO THIS KINGDOM ---
  const npcs = KINGDOM_NPCS[kingdomId] || [];
  npcs.forEach((npc) => {
    const ny = dockHeights.get(npc.id) ?? getHeight(npc.pos.x, npc.pos.z);
    const rig = buildStoryCharacter({
      primaryColor: npc.color,
      accentColor: npc.accent,
      capeColor: npc.color,
      hairColor: npc.hairColor,
      eyeColor: npc.eyeColor,
      isFemale: npc.id.includes('priestess') || npc.id.includes('farmer') || npc.id.includes('keeper') || npc.id.includes('merchant') || npc.id.includes('bazaar')
    });
    rig.group.position.set(npc.pos.x, ny, npc.pos.z);
    rig.group.lookAt(0, ny, 10);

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
      pos: new THREE.Vector3(npc.pos.x, ny, npc.pos.z),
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

  // --- 7. SPAWN 30 ROAMING TRIBAL VILLAGERS WEARING ALL 10 UNIQUE OUTFITS OF THIS ELEMENT'S STYLE! ---
  for (let v = 0; v < 30; v++) {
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
      isHero: false
    });
    const baseA = (v / 30) * Math.PI * 2;
    const baseR = kingdomId === 'thuy' ? (v < 15 ? 25 + (v % 4) * 14 : 45 + (v % 5) * 20) : 45 + (v % 6) * 32;
    const centerZ = kingdomId === 'thuy' && v >= 15 ? -240 : 0;
    root.add(rig.group);
    villagers.push({ rig, centerZ, r: baseR, phase: baseA, speed: (v % 2 === 0 ? 1 : -1) * (0.04 + (v % 3) * 0.02), walkT: v });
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
    boundaryRadius: 960,
    spawnPos: new THREE.Vector3(0, getHeight(0, kingdomId==='tho' ? 18 : 12), kingdomId==='tho' ? 18 : 12),
    info: {
      viName: el.kingdom.shortName.toUpperCase(),
      enName: el.kingdom.enName.toUpperCase(),
      subtitle: `${el.kingdom.landmark} • Lãnh Địa ${el.name}`
    }
  };
}
