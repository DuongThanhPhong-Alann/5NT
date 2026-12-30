import { copyResident } from './costume.js';
import { sanctuary, origins } from './sacredBeasts.js';
import { vaultLevel, landforms, squares, mouth, groveStream, corridorGrid } from './realmPaths.js';
import { buildCivilization } from './civilizations.js';
import { staffWard } from './townLife.js';
import { weatherSurfaces } from './surfaces.js';
import { buildReef, tidalCourt, islandSprings } from './oceanLife.js';
import { decorateSummit, geodes, cascade, riverChannel } from './landmarks.js';
import { scenery } from './scenery.js';
import { populateBiomes } from './biomes.js';
import { buildCauseways } from './causeways.js';
import { realmRadius, districts, districtAt, seabed } from './realmLayout.js';
import { buildSettlements } from './settlements.js';
import { buildHearths } from './fireQuestModels.js';
import { FIRE_QUESTS } from '../data/fireQuests.js';
import { cutVillaStairwell, terrainSampler, terrainGrain, cragGeometry, buildApproach } from './landscape.js';
import { buildDesertPalmTree, buildRealisticTree } from './natureBuilder.js';
import { createLocalPhysicsCollector } from './physics3D.js';
import { realmAltar } from './realmAltar.js';
import { royalCourt } from './royalCourt.js';
import { box } from './sanctumDetails.js';
import { batchRigid, compactDevice, registerDetails, splitInstances } from '../graphics/sceneTools.js';
import * as THREE from 'three';
import { ELEMENTS, KINGDOM_NPCS } from '../data/loreData.js';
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
export function buildElementalKingdom(kingdomId, { game, waterShaderMat, createPortalVortexShader, ownerName = 'Người Được Chọn' }) {
  const compactScene = compactDevice;
  const boundaryRadius=realmRadius(kingdomId);
  const locate = kingdomId==='thuy' ? null : districtAt(kingdomId);
  const root = new THREE.Group();
  const waterways=[];
  const routes=[], corridors=corridorGrid(), shapeTerrain=landforms(kingdomId);
  const [sqX,sqZ]=squares[kingdomId];
  const [,,,sx,sz]=origins.find(([id])=>id===kingdomId);
  corridors.reserve(sx,sz,70);
  if(kingdomId!=='tho') corridors.reserve(sqX,sqZ,47);
  if(kingdomId==='tho')for(let i=0;i<7;i++)corridors.reserve(mouth.x,mouth.z-i*29,37);
  if(kingdomId==='moc')for(let i=0;i<12;i++)corridors.reserve(-225-i*54,-100,96);
  if(kingdomId==='thuy'){
    for(const s of [-1,1]){
      corridors.reserve(s*150,-480,99);
      for(let j=0;j<8;j++)corridors.reserve(s*181.5,-302-j*17,15);
      for(let j=0;j<12;j++)corridors.reserve(s*(100+j*7),-240-j*22,26);
    }
    for(let j=0;j<16;j++)corridors.reserve(-150+20*j,-480,21);
    corridors.reserve(10,-610,50);
    corridors.reserve(-64,-138,29);
    for(let i=-8;i<=8;i++)corridors.reserve(i*29,-295,23);
    for(const side of [-1,1]){
      corridors.reserve(side*221,-295,56);
      corridors.reserve(side*65,-295,56);
    }
  }
  let thronePosition;
  const waypoints=[];
  const waypoint=(label,x,z,y=getHeight(x,z),yaw=0)=>waypoints.push({label,x,z,y,yaw});
  const zones = [];
  const features=scenery(root,zones);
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
  const mocDistrictCenters = districts.moc.map(([,x,z])=>[x,z]);
  const kimPeaks = [
    { x: 0, z: -1580, height: 730, radius: 1450 },
    { x: -1780, z: -900, height: 430, radius: 1040 },
    { x: 1730, z: -1160, height: 460, radius: 1020 },
    { x: -1600, z: 970, height: 510, radius: 1060 },
    { x: 1570, z: 1550, height: 390, radius: 960 },
    { x: 260, z: -2730, height: 360, radius: 850 }
  ];
  const hoaVolcanoes = [
    { name: 'Hỏa Sơn Đệ Nhất', x: 0, z: -1550, radius: 820, height: 900, vent: 225, lava: 0xff4b1f, rock: 0x23191b },
    { name: 'Xích Diệm Sơn', x: 1620, z: -820, radius: 680, height: 620, vent: 165, lava: 0xff321c, rock: 0x321b19 },
    { name: 'Hắc Nham Sơn', x: -1580, z: -820, radius: 690, height: 570, vent: 175, lava: 0xff7626, rock: 0x17191c },
    { name: 'Tử Viêm Sơn', x: -1510, z: 1280, radius: 660, height: 540, vent: 158, lava: 0xa33cff, rock: 0x211723 },
    { name: 'Bạch Diệm Sơn', x: 1530, z: 1290, radius: 650, height: 500, vent: 150, lava: 0xffa34b, rock: 0x282527 }
  ];
  const thoDistricts = [
    { low: 0x8a5b39, mid: 0xc38c4f, high: 0xe3bd78 },
    { low: 0x624237, mid: 0xa76443, high: 0xd28a59 },
    { low: 0x4d573e, mid: 0x7f8750, high: 0xb1a36b },
    { low: 0x514039, mid: 0x966049, high: 0xd19a68 },
    { low: 0x514035, mid: 0x936044, high: 0xc99560 }
  ].map((colors,i)=>({ ...colors, cx: districts.tho[i][1], cz: districts.tho[i][2] }));
  const thoOasisSites = [
    { x: 0, z: -30, r: 44, label: 'Đại Ốc Đảo Hoàng Kim' },
    { x: -170, z: 100, r: 34, label: 'Ốc Đảo Chăn Nuôi' },
    { x: 160, z: -150, r: 36, label: 'Hồ Ngư Nghiệp Sa Mạc' },
    { x: -2080, z: 1480, r: 62, label: 'Ốc Đảo Cồn Đỏ' },
    { x: -1610, z: 1970, r: 48, label: 'Ốc Đảo Thềm Trăng' },
    { x: -2300, z: 950, r: 54, label: 'Hồ Sa Mạc Cổ' }
  ];
  const thoRiverPoints = [
    [1250,-1580],[1220,-1150],[1490,-700],[1420,-150],[1430,760],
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
      return seabed(x,z);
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
      const crown=Math.hypot(x,z+1580);
      if(crown<316) return 730;
      const terrace = Math.sin(x * 0.0015 + z * 0.0011) * Math.sin(z * 0.0018) * 12;
      const slope=Math.max(-18,base+mountain+terrace);
      const folds=(Math.sin(x*.032+Math.cos(z*.023)*2)*Math.sin(z*.046)*21+Math.sin(x*.014-z*.032)*18);
      return THREE.MathUtils.lerp(730,slope + folds*Math.min(1,mountain/260),THREE.MathUtils.smoothstep(crown,316,850));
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
        if (d < volcano.vent) h = volcano.height * (0.76 + 0.24 * THREE.MathUtils.smoothstep(d/volcano.vent,.83,1));
        else if (d < volcano.radius) {
          const u=(volcano.radius-d)/(volcano.radius-volcano.vent);
          const a=Math.atan2(z-volcano.z,x-volcano.x);
          const flutes=.073*Math.sin(19*a+u*2)+.054*Math.cos(33*a-u*6)+.038*Math.sin(9*a+u);
          h=volcano.height*(u+flutes*Math.sin(u*Math.PI));
        }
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
  const sea=kingdomId==='thuy';
  const terrainSize=sea?2200:boundaryRadius*2.25;
  const segs=sea?(compactScene?208:320):(compactScene?352:512);
  // Keep the most triangles around the original villages and quest corridors.
  const axis=v=>sea?v:v*(.36+.64*(2*v/terrainSize)**2);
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

  const meadow = new THREE.Color(0x668354);
  const cLow = new THREE.Color(biomeColors.low);
  const cMid = new THREE.Color(biomeColors.mid);
  const cHigh = new THREE.Color(biomeColors.high);
  const mocZoneColors = [
    { low: new THREE.Color(0x234c37), mid: new THREE.Color(0x38714a), high: new THREE.Color(0x74a45e) },
    { low: new THREE.Color(0x37633c), mid: new THREE.Color(0x4f8248), high: new THREE.Color(0x8cb56a) },
    { low: new THREE.Color(0x638c42), mid: new THREE.Color(0x9ebd5d), high: new THREE.Color(0xe0ce78) },
    { low: new THREE.Color(0x466532), mid: new THREE.Color(0x789148), high: new THREE.Color(0xb1955f) }
  ];
  const kimZoneColors = [
    { low: new THREE.Color(0x4b5662), mid: new THREE.Color(0x71808a), high: new THREE.Color(0xd1d8db) },
    { low: new THREE.Color(0x42536b), mid: new THREE.Color(0x5c7591), high: new THREE.Color(0xa6c1d0) },
    { low: new THREE.Color(0x45484b), mid: new THREE.Color(0x686d70), high: new THREE.Color(0xa29d93) },
    { low: new THREE.Color(0x57564c), mid: new THREE.Color(0x827965), high: new THREE.Color(0xb5a487) },
    { low: new THREE.Color(0x493f4d), mid: new THREE.Color(0x6d596d), high: new THREE.Color(0xb37a99) }
  ];
  const hoaZoneColors = [
    { low: new THREE.Color(0x2c2020), mid: new THREE.Color(0x49302c), high: new THREE.Color(0x8e4733) },
    { low: new THREE.Color(0x30211e), mid: new THREE.Color(0x623323), high: new THREE.Color(0x9e4b28) },
    { low: new THREE.Color(0x30272a), mid: new THREE.Color(0x52363a), high: new THREE.Color(0x895047) },
    { low: new THREE.Color(0x272c27), mid: new THREE.Color(0x3f4b35), high: new THREE.Color(0x7b7940) },
    { low: new THREE.Color(0x333034), mid: new THREE.Color(0x504447), high: new THREE.Color(0x87736a) }
  ];
  const thoZoneColors = thoDistricts.map(zone => ({
    low: new THREE.Color(zone.low), mid: new THREE.Color(zone.mid), high: new THREE.Color(zone.high)
  }));

  const relief={kim:[335,160,74,140,184],hoa:[103,56,39,75,97],tho:[72,173,34,132,48],moc:[112,61,23,12]};
  for (let i = 0; i < pos.count; i++) {
    const x=axis(pos.getX(i)), z=axis(pos.getZ(i));
    const district=locate?.(x,z);
    const radius=Math.hypot(x,z);
    const ridge=Math.sin(.0021*x+Math.sin(z*.003)*1.3)*Math.cos(z*.0023+x*.0003);
    const folds=Math.sin(x*.013+Math.sin(z*.017)*1.35)*Math.cos(z*.012);
    const roughness=sea?0:relief[kingdomId][district];
    let y=elevation(x,z)+THREE.MathUtils.smoothstep(radius,2350,3650)*roughness*(ridge+.23*folds+.72);
    if(kingdomId==='kim'){
      for(const [cx,cz,r,h] of [[1370,-1030,209,154],[1640,-780,116,214],[1110,-1330,118,68]]){
        const d=Math.hypot(x-cx,z-cz);
        y=THREE.MathUtils.lerp(h,y,THREE.MathUtils.smoothstep(d,r,r+95));
      }
    }
    if(kingdomId==='tho') {
      // Keep the canyon sidewall below the palace terrace and blend back to the mesa.
      const rim=THREE.MathUtils.smoothstep(Math.hypot(x-1650,z+1450),328,705);
      y=THREE.MathUtils.lerp(527,Math.min(y,488),rim);
      const lake=THREE.MathUtils.smoothstep(Math.hypot(x-2000,z+1110),88,135);
      y=THREE.MathUtils.lerp(435,y,lake);
    }
    if(kingdomId==='kim') y*=THREE.MathUtils.smoothstep(Math.hypot(x,z-250),170,245);
    if(kingdomId==='hoa') y*=THREE.MathUtils.smoothstep(Math.hypot(x,z-220),195,245);
    y=shapeTerrain(x,z,y);
    pos.setXYZ(i,x,y,z);
    tGeo.attributes.uv.setXY(i,x/terrainSize+.5,.5-z/terrainSize);

    if (kingdomId === 'thuy') {
      if (y < -6) tmpColor.copy(cLow);
      else if (y < 1.2) tmpColor.copy(cMid);
      else tmpColor.copy(cHigh);
    } else if (kingdomId === 'kim') {
      const nearest=kimZoneColors[district];
      const tH = THREE.MathUtils.clamp(y / 520, 0, 1);
      tmpColor.copy(nearest.low).lerp(nearest.mid, Math.min(1, tH * 1.55));
      if (tH > 0.58) tmpColor.lerp(nearest.high, (tH - 0.58) * 1.9);
    } else if (kingdomId === 'hoa') {
      const nearest=hoaZoneColors[district];
      const tH = THREE.MathUtils.clamp(y / 700,0,1);
      tmpColor.copy(nearest.low).lerp(nearest.mid,Math.min(1,tH*1.55));
      if (tH > 0.58) tmpColor.lerp(nearest.high,(tH-0.58)*1.9);
    } else if (kingdomId === 'moc') {
      const nearest=mocZoneColors[district];
      const tH = THREE.MathUtils.clamp((y + 42) / 76, 0, 1);
      tmpColor.copy(nearest.low).lerp(nearest.mid, Math.min(1, tH * 1.5));
      if (tH > 0.66) tmpColor.lerp(nearest.high, (tH - 0.66) * 2.8);
    } else if (kingdomId === 'tho') {
      const nearest=thoZoneColors[district];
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
    if(kingdomId==='kim' && y<114) tmpColor.lerp(meadow,THREE.MathUtils.smoothstep(folds+ridge*.45,-.33,.77)*.66);
    tmpColor.multiplyScalar(.99+.115*folds+.062*Math.sin(z*.134+x*.06));
    cols[i * 3] = tmpColor.r;
    cols[i * 3 + 1] = tmpColor.g;
    cols[i * 3 + 2] = tmpColor.b;
  }
  tGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  tGeo.computeVertexNormals();

  const getHeight = terrainSampler(tGeo, terrainSize, segs, !sea);
  const grain = terrainGrain(kingdomId);
  grain.repeat.setScalar(terrainSize/8);
  const terrainMesh = new THREE.Mesh(
    tGeo,
    new THREE.MeshStandardMaterial({ vertexColors: true, map: grain, bumpMap: compactScene ? null : grain, bumpScale: 0.08, roughness: 0.91 })
  );
  cutVillaStairwell(terrainMesh.material, houseSpot.x, houseSpot.z,kingdomId==='tho'?mouth:null);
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
  const occupied = (x,z,r) => corridors.contains(x,z,r) || nearSite(x,z,r+6) ||
    (kingdomId==='tho' && (Math.hypot(x-1650,z+1450)<r+310 || Math.hypot(x-2000,z+1110)<r+93)) ||
    (sea && waterways.some(([wx,wz,w])=>Math.hypot(x-wx,z-wz)<w+r)) ||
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

  // ===========================================================================
  // 5. BESPOKE WONDERS, VILLAGES & ECONOMY FOR EACH OF THE 5 KINGDOMS!
  // ===========================================================================
  let skyConfig = { zenith: 0x2060b8, mid: 0x62a4e2, horizon: 0xe6d4b8, fog: 0xd8e8f8, fogDensity: 0.00095 };

  if (kingdomId === 'kim') {
    skyConfig = { zenith: 0x1d4772, mid: 0x7298b1, horizon: 0xd7d9d2, fog: 0xc1ccd2, fogDensity: 0.00016 };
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
    const ring = new THREE.Mesh(new THREE.TorusGeometry(282, .23, 8, 72), goldTrim);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 31.1;
    palace.add(ring);
    const palacePhysics=createLocalPhysicsCollector();
    decorateSummit(palace,palacePhysics);
    const hallRoof = new THREE.Mesh(new THREE.ConeGeometry(132, 82, 10), basalt);
    hallRoof.position.y = 163;
    palace.add(hallRoof);
    const hallGem = new THREE.Mesh(new THREE.OctahedronGeometry(27, 1), crystalGlass);
    hallGem.position.y = 220;
    hallGem.scale.set(0.8, 2.2, 0.8);
    palace.add(hallGem);

    for (let i = 0; i < 7; i++) {
      const a = i * Math.PI * 2 / 7 - Math.PI/2, radius = 205 + (i % 2) * 14;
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
      // A stepped ascent from the throne court to each elevated tower gallery.
      const gallery = features.frame(summitX, summitY, summitZ, Math.PI/2-a);
      const point = (r, y) => [r*Math.cos(a), y, r*Math.sin(a)];
      palacePhysics.addDeck(point(32,31), point(82,55), 18);
      palacePhysics.addDeck(point(82,55), point(radius,55), 24);
      for (let j=0; j<48; j++) {
        gallery.add('block','stone',j%5 ? 0x8999a4 : 0xd1d6cf,
          0,31+j*.25,32+(j+.5)*50/48,18,.5+j*.5,1.06);
      }
      const span = radius-82;
      gallery.add('block','stone',0xc8cdd1,0,51,82+span*.5,24,8,span);
      for (const sign of [-1,1]) {
        gallery.beam([sign*9,32.4,32],[sign*9,56.4,82],.38,0xb98e4d,'metal');
        gallery.add('block','metal',0xb98e4d,sign*11.6,55.86,82+span*.5,.87,1.72,span);
        for(const r of [82,138]){
          gallery.add('column','stone',0x78828a,sign*8,39,r,2,16,2);
          gallery.add('plate','metal',0xb98e4d,sign*8,46,r,3.6,2,3.6);
          palacePhysics.addCylinder(sign*8*Math.sin(a)+r*Math.cos(a), r*Math.sin(a)-sign*8*Math.cos(a),2,31,47);
        }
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
    throne.scale.setScalar(.135);
    throne.position.set(0,31.1,0);
    thronePosition=[summitX,summitY+31,summitZ+1.78];
    palace.add(throne);
    root.add(batchRigid(palace));

    poiMarkers.push({ x: summitX, z: summitZ, color: '#e2bd62', label: 'Cung Điện Hoàng Kim — Thất Tháp' });

    for(let x=-300;x<300;x+=10){
      const span=Math.sqrt(300**2-(x+5)**2);
      palacePhysics.addFloor(x,x+10,-span,span,31,30);
    }
    villagePhysicsList.push({physics:palacePhysics.data,offset:palace.position});
    waypoint('Cung điện Hoàng Kim',0,-1320,summitY+31);
    waypoint('Ngai tinh thể',0,-1556,summitY+31.1);
    waypoints.push({label:'Toàn cảnh Thất Tháp',x:175,y:1000,z:-980,yaw:.28,fly:true});
    waypoint('Thung lũng Tinh Thạch',1370,-855);
    waypoint('Dãy Thiên Sơn',-1200,-1820);
    waypoint('Cao nguyên Đá Cổ',-1550,1140);
    waypoint('Vùng Mạch Quặng',1500,1770);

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
    riverChannel(root,kimRiver,getHeight,waterways,animatedObjects,compactScene?850:1470,
      u=>12+Math.sin(u*Math.PI*7)**2*5,23);

    for(const u of [.16,.34,.56,.79]){
      const {x,z}=kimRiver.getPoint(u);
      cascade(root,features,animatedObjects,x,getHeight(x,z),z,30,44+u*29);
    }
    for (const [x,z,r] of [[760,-1290,45],[-250,560,38],[-520,1320,32]]) {
      const pool = new THREE.Mesh(new THREE.CircleGeometry(r,36),new THREE.MeshStandardMaterial({ color: 0x4b9db2, emissive: 0x146378, emissiveIntensity: 0.48, roughness: 0.16, metalness: 0.24, transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(x,getHeight(x,z)+1.1,z);
      root.add(pool);
    }

    // Crystal valley: three geode mouths, jewel clusters and a luminous mountain lake.
    const jewelPalette = [0xd94b63,0x4b91e2,0x42b77a,0x9a72d5,0xe5b65c,0x55c9cb,0xe3e4ed];
    const cavePhysics=createLocalPhysicsCollector();
    geodes(root,cavePhysics,getHeight,rand);
    villagePhysicsList.push({physics:cavePhysics.data,offset:new THREE.Vector3()});
    waypoint('Hang ngọc tầng ba',1370,-1170,getHeight(1370,-1144)+41,Math.PI);
    const crystalCount = compactScene ? 420 : 980;
    const crystalIM = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1,0),new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x9ac7e0, emissiveIntensity: 0.34, roughness: 0.18, metalness: 0.26 }),crystalCount);
    for (let i = 0; i < crystalCount; i++) {
      const oreDistrict = i % 3 === 0, cx = oreDistrict ? 1500 : 1320, cz = oreDistrict ? 1550 : -1030;
      const x = cx+(rand()-0.5)*(oreDistrict?1200:1200), z = cz+(rand()-0.5)*(oreDistrict?1150:950), y = getHeight(x,z);
      dummy.position.set(x,y+3+rand()*8,z);
      if(Math.abs(x-1370)<42 && Math.abs(z+1030)<198) dummy.position.x+=135;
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
    const shore = features.frame(1370,getHeight(1370,-1030),-1030);
    for(let i=0;i<144;i++){
      const a=i*Math.PI/72,r=114+2*Math.sin(23*a);
      if(Math.abs(Math.sin(a))<.12) continue;
      shore.add('rock','stone',i%2?0x8498a2:0x566977,r*Math.sin(a),.48,r*Math.cos(a),
        3.9,1.6+Math.cos(33*a),4.6,.22*Math.cos(a*27));
    }

    // Follow each exposed slope, breaking the vein at the basin and paths.
    const veins = features.frame();
    for (let i=0; i<11; i++) {
      let previous=null;
      const color=jewelPalette[i%jewelPalette.length];
      for(let step=0;step<=105;step++) {
        const z=-1430+step*8, x=950+i*66+Math.sin(i+step*.046)*58+Math.cos(step*1.2+i)*2.4;
        if (Math.hypot(x-1370,z+1030)<190 || Math.abs(x-1370)<45) {
          previous=null;
          continue;
        }
        const y=getHeight(x,z), p=[x,y-.22,z];
        if(previous) veins.beam(previous,p,.72+.23*Math.sin(step*.81),color,'jewel');
        if(step%9===0) veins.add('shard','jewel',color,x,y-1.4,z,1.28,6.5,1.32,.44*Math.sin(i+step));
        previous=p;
      }
    }

    // A twelve monolith plaza and a scattered old plateau garden distinguish the west uplands.
    const plaza = new THREE.Group(), plazaX = 0, plazaZ = 250, plazaY = getHeight(0,250);
    plaza.position.set(plazaX,plazaY,plazaZ);
    const plazaFloor = new THREE.Mesh(new THREE.CylinderGeometry(155,168,5,12),new THREE.MeshStandardMaterial({ color: 0x85847d, roughness: 0.86, metalness: 0.12 }));
    plazaFloor.position.y = -2.33;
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
    root.add(batchRigid(plaza));
    waypoint('Quảng trường Kim Thạch',0,341);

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

    waypoint('Đại Cổ Thụ',0,-83);
    waypoints.push({label:'Bay trên rừng cổ',x:350,y:710,z:1180,yaw:.23,fly:true});
    waypoint('Rừng Cổ',-1550,-1430);
    waypoint('Đồng bằng hoa',1320,-1342);
    waypoint('Vườn cây và nông trại',1450,1510);
    // The sacred grove anchors the expanded kingdom at its center.
    const wtGroup = new THREE.Group();
    const treeZ = -350;
    wtGroup.position.set(0, getHeight(0, treeZ), treeZ);
    // Upper flower court served by the basket lift in districts.treeCity.
    thronePosition=[0,wtGroup.position.y+455/4+88,-114.6];
    const trunkGeo=new THREE.CylinderGeometry(78,158,455,112,32);
    const trunkPos=trunkGeo.attributes.position;
    for(let i=0;i<trunkPos.count;i++){
      const x=trunkPos.getX(i),z=trunkPos.getZ(i),y=trunkPos.getY(i);
      const a=Math.atan2(z,x)+Math.sin(y*.014)*.09;
      const swell=1+.093*Math.cos(a*11)+.067*Math.sin(a*23+y*.005);
      trunkPos.setXYZ(i,x*swell,y,z*swell);
    }
    trunkGeo.computeVertexNormals();
    // Open the eighth ring of bark on both faces of the trunk. The timber
    // passage in districts.js uses the same ring height for its floor.
    const barkIndex=trunkGeo.index.array, kept=[];
    for(let i=0;i<barkIndex.length;i+=3){
      const tri=[barkIndex[i],barkIndex[i+1],barkIndex[i+2]];
      const midY=tri.reduce((n,j)=>n+trunkPos.getY(j),0)/3+227.5;
      if(midY>455/4 && midY<455*9/32 && tri.some(j=>Math.abs(trunkPos.getX(j))<8.8))continue;
      kept.push(...tri);
    }
    trunkGeo.setIndex(kept);
    const wtTrunk = new THREE.Mesh(
      trunkGeo,
      new THREE.MeshStandardMaterial({ color: 0x5c3e26, roughness: 0.88 })
    );
    wtTrunk.position.y = 227.5;
    wtGroup.add(wtTrunk);

    // Broad exposed roots and high limbs create a layered crown over the central homes.
    for (let i = 0; i < 22; i++) {
      const a = i * Math.PI * 2 / 22;
      const reach = Math.sin(a)>.69?216:390+(i%4)*55;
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
    const {add,beam}=features.frame(0,wtGroup.position.y,treeZ);
    for(let i=0;i<48;i++){
      const a=i*2.4,r=169-i*.94,y=24+i*5.6;
      const angle=Math.abs(Math.sin(a))<.27 && y>88 && y<176?a+.58:a;
      const x=Math.sin(angle)*r,z=Math.cos(angle)*r;
      const leaf=canopyColors[i%canopyColors.length];
      beam([x*.63,y-16,z*.63],[x,y,z],3.2,0x71402a);
      add('plate','stone',0x8b5a40,x,y,z,18,2.6,18);
      for(let k=0;k<8;k++){
        const b=k*Math.PI/4;
        add('column','stone',0x935738,x+Math.cos(b)*10,y+6,z+Math.sin(b)*10,.78,12,.78);
        add('orb','light',0xffbb60,x+Math.cos(b)*13,y+8,z+Math.sin(b)*13,1.24,2,1.24);
      }
      add('dome','green',leaf,x,y+11,z,16,9,16);
      for(let k=0;k<7;k++){
        const xx=x+Math.sin(k*2.4)*16,zz=z+Math.cos(k*2.4)*16;
        const endY=y-12-rand()*40;
        beam([xx,y,zz],[xx+4,endY,zz],.33,0x48632d);
        for(let j=0;j<6;j++) add('leaf','green',leaf,xx+j*.72,y+(endY-y)*j/6,zz,2.2,3.6,1.3,j%2?.54:-.54);
      }
    }
    wtGroup.add(canopyIM);
    root.add(batchRigid(wtGroup));
    // Keep the hollow trunk reserved while its segmented walls allow entry.
    corridors.reserve(0,treeZ,185);
    corridors.reserve(0,-98,80);
    corridors.reserve(0,-589,80);
    poiMarkers.push({ x: 0, z: treeZ, color: '#75c969', label: 'Đại Thụ Thần Mộc' });

    // A single winding stream links the forest spring, sacred tree, flower plain and farms.
    const mocRiverPoints = groveStream;
    const riverCurve = new THREE.CatmullRomCurve3(mocRiverPoints.map(([x, z]) => new THREE.Vector3(x, getHeight(x, z) + 0.52, z)), false, 'centripetal');
    riverChannel(root,riverCurve,getHeight,waterways,animatedObjects,compactScene?890:1540,
      u=>31+10*Math.sin(u*Math.PI*5)**2,44);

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
    for(const u of [.2,.42,.64,.84]){
      const {x,z}=riverCurve.getPoint(u);
      cascade(root,features,animatedObjects,x,getHeight(x,z),z,31,13);
    }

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
    for(const mesh of [forestTrunks,forestCrowns])splitInstances(mesh,580,compactScene?820:1430,zones);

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
    animatedObjects.push({type:'grove',canopy:forestCrowns.material,bamboo:bambooLeaves.material});

    const flowerNames = [
      'sunflower','lavender','rose','tulip','daisy','bluebell','poppy','peony','iris','orchid',
      'marigold','camellia','chrysanthemum','lotus','hibiscus','primrose','lily','cosmos','dahlia','hydrangea',
      'foxglove','delphinium','anemone','pansy','buttercup','cornflower','azalea','wisteria','snapdragon','forget_me_not'
    ];
    const fieldWind = { value: 0 };
    animatedObjects.push({ type: 'wind', windTime: fieldWind });
    function patch(x,z,w,d,tint) {
      const geo=new THREE.PlaneGeometry(w,d,Math.ceil(w/6),Math.ceil(d/6));
      geo.rotateX(-Math.PI/2);
      const p=geo.attributes.position;
      for(let i=0;i<p.count;i++) p.setY(i,getHeight(x+p.getX(i),z+p.getZ(i))+.023);
      geo.computeVertexNormals();
      const field=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:tint,roughness:.97}));
      field.position.set(x,0,z);field.receiveShadow=true;root.add(field);
    }
    const flowerCenter = { x: 1320, z: -1250 };
    flowerNames.forEach((id, i) => {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const x = flowerCenter.x + (col - 2) * 286 + (row % 2) * 30;
      const z = flowerCenter.z + (row - 2.5) * 258;
      patch(x,z,254,228,0x668640);
      const bloom = plantRows({ id }, fieldWind, compactScene, rand, { height:(u,v)=>getHeight(x+u,z+v), width: 248, depth: 222, rows: compactScene ? 12 : 22, cols: compactScene ? 34 : 58 });
      bloom.position.set(x, 0, z);
      animatedObjects.push({type:'petals',mesh:bloom});
      root.add(bloom);
      zones.push({group:bloom,x,z,radius:170,maxDistance:compactScene?250:620});
    });
    poiMarkers.push({ x: flowerCenter.x, z: flowerCenter.z, color: '#f9c8ef', label: 'Đồng Bằng 30 Loài Hoa' });

    const cropIds = ['rice','cabbage','spinach','lettuce','kale','water_spinach','carrot','radish','potato','sweet_potato',
      'onion','tomato','cucumber','pumpkin','eggplant','chili','apple','orange','banana','grape'];
    cropIds.forEach((id, i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const x = fields[0] + (col - 1.5) * 262;
      const z = fields[1] + (row - 2) * 236;
      patch(x,z,224,202,0x745038);
      if(id==='grape'||id==='cucumber') {
        const {add,beam}=features.frame();
        for(let row=-5;row<=5;row++){
          const pz=z+row*16;
          for(let j=-8;j<=8;j++){
            const px=x+j*12, y=getHeight(px,pz);
            add('column','stone',0x795434,px,y+1.26,pz,.135,2.8,.135);
            if(j===8) continue;
            beam([px,y+2.6,pz],[px+12,getHeight(px+12,pz)+2.6,pz],.14,0x9c744d);
            for(let k=0;k<6;k++){
              add('leaf','green',0x476a35,px+k*2,y+2.53,pz,1.34,.33,.75);
              add('orb','stone',id==='grape'?0x654694:0x34794a,px+k*2,y+1.93,pz,.18,.48,.19);
            }
          }
        }
      }
      const plants = plantRows({ id }, fieldWind, compactScene, rand, { height:(u,v)=>getHeight(x+u,z+v), width: 218, depth: 196, rows: compactScene ? 9 : 15, cols: compactScene ? 32 : 48 });
      plants.position.set(x, 0, z);
      root.add(plants);
      zones.push({group:plants,x,z,radius:155,maxDistance:compactScene?240:500});
    });
    for (let i = -2; i <= 2; i++) {
      patch(fields[0]+i*262+131,fields[1],18,920,0x9b815e);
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
    const beachFruitSites = [[9, -82], [-78, -8], [-72, 50], [-6, 84], [65, -48]];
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

    waypoint('Cung điện Thủy Tộc',0,-219);
    waypoint('Rạn san hô',-175,-318);
    waypoint('Ngai ngọc trai',0,-286);
    waypoint('Rừng tảo',260,-465);
    waypoint('Hang ngọc trai',-414,-316);
    waypoint('Đảo nhiệt đới',325,548);
    waypoint('Thung lũng biển sâu',0,-598);
    // SCULPTED UNDERWATER PEARL & CORAL CATHEDRAL PALACE (Cung Điện Hải Vương at z = -295)!
    const seaPalace = new THREE.Group();
    const spY = getHeight(0, -295);
    seaPalace.position.set(0, spY, -295);
    const pearlMarble = new THREE.MeshStandardMaterial({ color: 0xe6f6ff, roughness: 0.28, metalness: 0.18 });
    const seaGold = new THREE.MeshStandardMaterial({ color: 0xecc45c, roughness: 0.22, metalness: 0.88 });

    const spBase = new THREE.Mesh(new THREE.CylinderGeometry(48, 53, 1.6, 48), pearlMarble);
    spBase.position.y = .1;
    seaPalace.add(spBase);
    for (const [radius, tube, y] of [[35, 0.18, .93], [49, 0.26, .77], [59, 0.38, 15.8]]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 10, 72), seaGold);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = y;
      seaPalace.add(ring);
    }
    for (let p = 0; p < 16; p++) {
      const a = (p+.5) / 16 * Math.PI * 2;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.8, 35, 14), pearlMarble);
      col.position.set(Math.cos(a) * 38, 17.5, Math.sin(a) * 38);
      const plinth=new THREE.Mesh(new THREE.CylinderGeometry(1.94,2.68,1.95,14),seaGold);
      plinth.position.set(col.position.x,1.49,col.position.z);
      seaPalace.add(plinth);
      const capital = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 1.65, 1.8, 12), seaGold);
      capital.position.set(Math.cos(a) * 38, 35.2, Math.sin(a) * 38);
      seaPalace.add(col, capital);
    }
    for (let p = 0; p < 20; p++) {
      const a = (p+.5) / 20 * Math.PI * 2;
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
    spPearl.position.y = 25.5;
    seaPalace.add(spCrown, spPearl);
    tidalCourt(seaPalace);
    thronePosition=[0,spY,-301.27];
    // Branching coral buttresses grow into the palace towers, tying its silhouette to the reef.
    const palaceCoralMats = [
      new THREE.MeshStandardMaterial({ color: 0xe77e9b, roughness: 0.52 }),
      new THREE.MeshStandardMaterial({ color: 0x56c5c0, roughness: 0.5 }),
      new THREE.MeshStandardMaterial({ color: 0x9a87d8, roughness: 0.52 })
    ];
    for (let p = 0; p < 12; p++) {
      const a = (p+.5) / 12 * Math.PI * 2;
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
    root.add(batchRigid(seaPalace));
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

    islandSprings(root,waterShaderMat,waterways);
    buildReef(root,getHeight,animatedObjects,swimmingFish,rand,compactScene,corridors,zones);
  } else if (kingdomId === 'hoa') {
    skyConfig = { zenith: 0x391823, mid: 0x9a3927, horizon: 0xf19a55, fog: 0x73372d, fogDensity: 0.00017 };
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
      rock.material.vertexColors=true;
      if(index===0){
        // Match the additional rocky shell to the same pass as the height field.
        const pos=geometry.attributes.position;
        for(let i=0;i<pos.count;i++){
          const x=pos.getX(i),z=pos.getZ(i)+profile.z;
          if(z>-1400&&Math.abs(x)<155)pos.setY(i,Math.min(pos.getY(i),getHeight(x,z)-rock.position.y-5));
        }
        geometry.computeVertexNormals();
      }
      root.add(rock);
      const lavaMat = new THREE.MeshStandardMaterial({ color:profile.lava,emissive:profile.lava,emissiveIntensity:index===0?2.2:1.65,roughness:0.2,metalness:0.08,side:THREE.DoubleSide });
      const craterFloorY = baseY+profile.height*0.78+3;
      const crater = new THREE.Mesh(new THREE.CircleGeometry(profile.vent*0.78,44),lavaMat);
      crater.rotation.x=-Math.PI/2;
      crater.position.set(profile.x,craterFloorY,profile.z);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(profile.vent*0.98,10,9,44,index===0?Math.PI*2-.49:Math.PI*2),new THREE.MeshStandardMaterial({ color:profile.rock,roughness:0.82,metalness:0.2 }));
      rim.rotation.x=Math.PI/2;
      if(index===0)rim.rotation.z=Math.PI/2+.245;
      rim.position.set(profile.x,baseY+profile.height,profile.z);
      root.add(crater,rim);
      animatedObjects.push({ type:'lava',mat:lavaMat,base:index===0?2.2:1.65,phase:index*1.4,amplitude:0.42 });
      const glow = new THREE.PointLight(profile.lava,index===0?18000:8500,profile.radius*.85,1.8);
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
        const bend=angle+.06*Math.sin(i*2.3+branch);
        let x=profile.x+Math.cos(bend)*distance,z=profile.z+Math.sin(bend)*distance;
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
          if(factor===1 && s%3===0) waterways.push([p.x,p.z,width+8]);
          for(let side=0;side<2;side++){
            const sign=side?1:-1,x=p.x+nx*width*sign,z=p.z+nz*width*sign,at=(s*2+side)*3;
            positions[at]=x;positions[at+1]=getHeight(x,z)+.82;positions[at+2]=z;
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
      const branches=index===0?9:index===1?6:3;
      for(let branch=0;branch<branches;branch++) addMagmaFlow(profile,index*1.1+branch*Math.PI*2/branches+.056,branch+index*3);
    });
    for(const [x,z] of [[-410,-520],[820,-390],[-820,700],[620,1190]])
      cascade(root,features,animatedObjects,x,getHeight(x,z),z,45,61,true);
    const magmaLakeMat=new THREE.MeshStandardMaterial({color:0xff4c27,emissive:0xff351a,emissiveIntensity:2.1,roughness:0.16,metalness:0.12,transparent:true,opacity:0.94,side:THREE.DoubleSide});
    for(const [x,z,r] of [[850,420,175],[-700,830,115],[1970,1880,92]]){
      waterways.push([x,z,r]);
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
      rim.rotation.x=Math.PI/2;
      rim.position.set(x,y+3,z);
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
    const keep=new THREE.Mesh(new THREE.CylinderGeometry(70,92,106,8,1,true,.44,Math.PI*2-.88),magmaStone);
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
      innerBridge.position.set(Math.cos(a)*r*0.5,28,Math.sin(a)*r*0.5);innerBridge.rotation.y=Math.PI/2-a;palace.add(innerBridge);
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
    throne.scale.setScalar(.16);
    throne.position.set(0,22,-8);palace.add(throne);
    thronePosition=[0,palace.position.y+22,palace.position.z-5.27];
    root.add(batchRigid(palace));
    magmaStone.side=THREE.DoubleSide;
    const palacePhysics=createLocalPhysicsCollector();
    palacePhysics.addFloor(-185,185,-185,185,22,5);
    for(let j=0;j<5;j++){
      const a=j*Math.PI*2/5-Math.PI/2;
      palacePhysics.addCylinder(Math.cos(a)*132,Math.sin(a)*132,39,22,188);
    }
    for(let j=0;j<19;j++){
      const a=.5+j*(Math.PI*2-1)/18;
      palacePhysics.addCylinder(Math.sin(a)*88,Math.cos(a)*88,12,22,122);
    }
    villagePhysicsList.push({physics:palacePhysics.data,offset:new THREE.Vector3(0,palace.position.y,-1550)});
    poiMarkers.push({x:0,z:-1550,color:'#d94c34',label:'Cung Điện Hỏa Hoàng — Ngai Tinh Thể Lửa'});

    waypoint('Cung điện Hỏa Hoàng',0,-1390,palace.position.y+22);
    waypoint('Quảng trường Hỏa Diệm',0,316);
    waypoints.push({label:'Bay trên miệng núi',x:120,y:1120,z:-1160,yaw:.29,fly:true});
    for(const v of hoaVolcanoes) waypoint(v.name,v.x+v.vent*.63,v.z+v.vent*.79);
    waypoint('Đại Địa Dung Nham',850,648);
    waypoint('Rừng Hỏa Sinh',-1900,540);
    waypoint('Cao nguyên Tro Đen',1980,2000);

    // The lava-lit city square sits among obsidian pylons and glowing stone seams.
    const cityX=0,cityZ=220,cityY=getHeight(cityX,cityZ);
    const plaza=new THREE.Mesh(new THREE.CircleGeometry(195,12),new THREE.MeshStandardMaterial({color:0x33292c,roughness:0.76,metalness:0.24}));
    plaza.rotation.x=-Math.PI/2;plaza.position.set(cityX,cityY+.08,cityZ);root.add(plaza);
    const plazaRing=new THREE.Mesh(new THREE.TorusGeometry(174,.3,8,48),magmaStone);
    plazaRing.rotation.x=Math.PI/2;plazaRing.position.set(cityX,cityY+.12,cityZ);root.add(plazaRing);
    for(let i=0;i<10;i++){
      const a=i*Math.PI*2/10;
      const pillar=new THREE.Mesh(new THREE.CylinderGeometry(7,11,36+(i%3)*8,6),obsidian);
      pillar.position.set(cityX+Math.cos(a)*155,cityY+20,cityZ+Math.sin(a)*155);root.add(pillar);
      const cap=new THREE.Mesh(new THREE.OctahedronGeometry(8,1),new THREE.MeshStandardMaterial({color:0xff6d38,emissive:0xc23020,emissiveIntensity:0.72}));
      cap.position.set(cityX+Math.cos(a)*155,cityY+43+(i%3)*4,cityZ+Math.sin(a)*155);root.add(cap);
    }


    // Firewood forest, heat-loving flowers and black ash fields give the other districts life.
    const treeCount=compactScene?300:660;
    const trunks=new THREE.InstancedMesh(new THREE.CylinderGeometry(1.2,2.2,1,8),new THREE.MeshStandardMaterial({color:0x211d20,roughness:0.93}),treeCount);
    const crowns=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.79,emissive:0x2e1009,emissiveIntensity:0.22}),treeCount*2);
    trunks.count=0;crowns.count=0;
    const leafColors=[0x982f27,0xc74827,0xe56c28,0x7d292e,0xe0a33d];
    let treeIndex=0;
    for(let attempt=0;attempt<treeCount*6&&treeIndex<treeCount;attempt++){
      const x=-1900+(rand()-0.5)*1450,z=480+(rand()-0.5)*1200;
      if(Math.hypot(x+1900,z-480)<88)continue;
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
    for(const {x,z,r} of oases) waterways.push([x,z,r+5]);
    oases.forEach((o) => {
      const lake = new THREE.Mesh(new THREE.CircleGeometry(o.r, 32), waterShaderMat);
      lake.rotation.x = -Math.PI / 2;
      lake.position.set(o.x, getHeight(o.x, o.z) + 0.15, o.z);
      root.add(lake);
      poiMarkers.push({ x: o.x, z: o.z, color: '#14b8a6', label: o.label });
    });

    // WONDER: Giant Terra Monolith Temple & Golden Sandstone Pyramid Arch at (0, -245)!
    const temple=features.frame(0,getHeight(0,-245),-245);
    for(let i=0;i<12;i++) {
      const w=133-i*9;
      temple.add('block','stone',i%2?0xb8713e:0xc58848,0,3+i*6,0,w,6,w);
      temple.add('block','stone',0xe1b575,0,6+i*6,0,w+2,.98,w+2);
      for(const s of [-1,1]) temple.add('column','stone',0x9b5331,s*(w/2-2),3+i*6,w/2,3.2,6,3.2);
    }
    for(let i=0;i<120;i++) temple.add('block','stone',0xdbac6d,0,i*.61,78-i*.5,16,1,1);
    for(let j=-2;j<=2;j++) temple.add('column','stone',0xffd28a,j*6,78,13,1.4,12,1.4);
    temple.add('block','stone',0x874e35,0,85,5,36,3,24);
    colliders.push({x:0,z:-245,r:50,top:77});
    poiMarkers.push({ x: 0, z: -245, color: '#c68346', label: 'Đền Đất Mẹ' });

    buildBazaarDistrict(...market, 18, [0x14b8a6, 0xd99b52, 0xe6b84c, 0x9e4534]);
    buildFarmZone(...fields, 16, 0x6ea342, 0xd9b355, 2);

    // A single river descends from the high mesa, winds through the canyon and city, and reaches the desert oases.
    const terraRiver = new THREE.CatmullRomCurve3(thoRiverPoints.map(([x,z]) => new THREE.Vector3(x,getHeight(x,z)+0.9,z)),false,'centripetal');
    riverChannel(root,terraRiver,getHeight,waterways,animatedObjects,compactScene?1120:1980,
      u=>21+7*Math.sin(u*Math.PI*6)**2,44);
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
    for(const z of [-890,-520,20,560,1080]){
      const centerX=1430+z*0.1;
      for(const side of [-1,1]){
        const x=centerX+side*430,y=getHeight(x,z);
        const cliff=features.frame(x,y,z,-side*Math.PI/2);
        cliff.add('rock','stone',0x975a44,0,10,-36,78,63,39);
        for(const sign of [-1,1]) cliff.add('rock','stone',0xb6794c,sign*49,19,-22,26,47,43);
        const mouth=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),caveMat);
        mouth.position.set(x-side*5,y+25,z);mouth.rotation.y=side<0?Math.PI/2:-Math.PI/2;mouth.scale.set(36,27,8);root.add(mouth);
        const arch=new THREE.Mesh(new THREE.TorusGeometry(1,0.13,8,22,Math.PI),caveRimMat);
        arch.position.set(x-side*10,y+27,z);arch.rotation.set(0,side<0?Math.PI/2:-Math.PI/2,0);arch.scale.set(37,30,1);root.add(arch);
        for(const offset of [-1,1]){
          const support=new THREE.Mesh(new THREE.CylinderGeometry(3.7,5.2,39,6),caveRimMat);
          support.position.set(x-side*10,y+19,z+offset*29);root.add(support);
        }
      }
    }

    const mesaLakeMat=new THREE.MeshStandardMaterial({color:0x5aafbb,emissive:0x1a6672,emissiveIntensity:0.38,roughness:0.2,metalness:0.18,transparent:true,opacity:0.91,side:THREE.DoubleSide});
    const mesaLake=new THREE.Mesh(new THREE.CircleGeometry(82,40),mesaLakeMat);mesaLake.rotation.x=-Math.PI/2;mesaLake.position.set(2000,getHeight(2000,-1110)+0.9,-1110);root.add(mesaLake);
    const mesaLakeRim=new THREE.Mesh(new THREE.TorusGeometry(88,6,8,40),new THREE.MeshStandardMaterial({color:0x9a7654,roughness:0.88}));mesaLakeRim.rotation.x=Math.PI/2;mesaLakeRim.position.set(2000,getHeight(2000,-1110)+1.4,-1110);root.add(mesaLakeRim);
    poiMarkers.push({x:2000,z:-1110,color:'#62b2bf',label:'Hồ Cao Nguyên Địa Tầng'});
    cascade(root,features,animatedObjects,1460,getHeight(1460,-720),-720,55,100);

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
    const courtyardRing=new THREE.Mesh(new THREE.TorusGeometry(248,.4,8,64),bronzeTrim);courtyardRing.rotation.x=Math.PI/2;courtyardRing.position.y=30.12;terraPalace.add(courtyardRing);
    const terrace=features.frame(palaceX,palaceY,palaceZ);
    terrace.add('block','stone',0xb87d53,0,147,0,179,12,158);
    terrace.add('block','stone',0xa57041,0,86,-72,161,118,10);
    for(const side of [-1,1]) for(let k=0;k<8;k++){
      terrace.add('column','stone',0xc88b58,side*76,87,-62+k*18,6,116,6);
      terrace.add('plate','metal',0xa68054,side*76,137,-62+k*18,8,9,8);
      const x=side*(25+7*k);
      terrace.add('column','stone',0xd8b68e,x,87,72,3.1,116,3.1);
      terrace.add('plate','metal',0x9e683d,x,133,72,4.1,6,4.1);
    }
    const hallRoof=new THREE.Mesh(new THREE.ConeGeometry(128,62,8),paleLimestone);hallRoof.position.set(0,183,0);terraPalace.add(hallRoof);
    const hallCrown=new THREE.Mesh(new THREE.SphereGeometry(1,12,8,0,Math.PI*2,0,Math.PI/2),bronzeTrim);hallCrown.position.set(0,208,0);hallCrown.scale.set(54,31,54);terraPalace.add(hallCrown);
    for(let i=0;i<5;i++){
      const a=i*Math.PI*2/5-Math.PI/2,r=181,h=148+(i%3)*24;
      const tower=new THREE.Mesh(new THREE.CylinderGeometry(28,38,h,8),i%2?paleLimestone:sandstone);
      tower.position.set(Math.cos(a)*r,30+h*0.5,Math.sin(a)*r);terraPalace.add(tower);
      const roof=new THREE.Mesh(new THREE.ConeGeometry(47,68,8),bronzeTrim);roof.position.set(Math.cos(a)*r,30+h+34,Math.sin(a)*r);terraPalace.add(roof);
      const cap=new THREE.Mesh(new THREE.SphereGeometry(1,8,6),paleLimestone);cap.position.set(Math.cos(a)*r,30+h+71,Math.sin(a)*r);cap.scale.set(12,8,12);terraPalace.add(cap);
      const tx=Math.cos(a)*r,tz=Math.sin(a)*r;
      for(let tier=0;tier<=3;tier++){
        const level=30+tier*h/3, width=42-tier*3;
        terrace.add('plate','stone',tier%2 ? 0x975631 : 0xe2bd89, tx,level,tz,width,8,width);
        terrace.add('plate','metal',0xad7837,tx,level+4.6,tz,width+1.5,1.5,width+1.5);
      }
      for(let n=0;n<16;n++){
        const b=n*Math.PI/8;
        const bay=features.frame(palaceX+tx,palaceY,palaceZ+tz,b);
        if(n%2===0) bay.beam([0,30,38],[0,30+h,28],2.6,0xca955a);
        else for(let j=0;j<3;j++){
          const y=30+(j+.52)*h/3,d=35-j*3.2;
          bay.add('orb','stone',0x452f28,0,y,d,4.3,15,2.8);
          bay.add('arch','stone',0xedcd99,0,y+6,d+1.3,5.4,12,6.1);
          bay.add('plate','stone',0xd49b72,0,y-13,d,7,3,6);
        }
      }
      const colonnade=new THREE.Mesh(new THREE.BoxGeometry(20,8,r-92),paleLimestone);colonnade.position.set(Math.cos(a)*r*0.48,40,Math.sin(a)*r*0.48);colonnade.rotation.y=Math.PI/2-a;terraPalace.add(colonnade);
    }
    for(let i=0;i<16;i++){
      const a=(i+.5)*Math.PI*2/16,post=new THREE.Mesh(new THREE.CylinderGeometry(5.5,7.2,48,8),paleLimestone);
      post.position.set(Math.cos(a)*229,55,Math.sin(a)*229);terraPalace.add(post);
      const capital=new THREE.Mesh(new THREE.BoxGeometry(16,7,16),bronzeTrim);capital.position.set(Math.cos(a)*229,82,Math.sin(a)*229);terraPalace.add(capital);
    }
    const throne=new THREE.Group();
    const throneSeat=new THREE.Mesh(new THREE.BoxGeometry(44,16,38),darkEarthStone);throneSeat.position.y=12;
    const throneBack=new THREE.Mesh(new THREE.DodecahedronGeometry(27,1),bronzeTrim);throneBack.position.set(0,48,-5);throneBack.scale.set(1,1.8,0.62);
    throne.add(throneSeat,throneBack);throne.scale.setScalar(.18);throne.position.set(0,29.7,-8);terraPalace.add(throne);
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
    const palacePool=new THREE.Mesh(new THREE.CircleGeometry(50,32),waterShaderMat);palacePool.rotation.x=-Math.PI/2;palacePool.position.set(0,30.15,152);terraPalace.add(palacePool);
    root.add(batchRigid(terraPalace));

    const palacePhysics=createLocalPhysicsCollector();
    for(let x=-265;x<265;x+=5){
      const half=Math.sqrt(265**2-(x+2.5)**2);
      palacePhysics.addFloor(x,x+5,-half,half,30,29);
    }
    for(let i=0;i<5;i++){
      const a=i*Math.PI*2/5-Math.PI/2;
      palacePhysics.addCylinder(Math.cos(a)*181,Math.sin(a)*181,38,30,224);
    }
    for(const side of [-1,1]) palacePhysics.addBoxCenter(side*50,87,72,60,114,7);
    palacePhysics.addBoxCenter(0,86,-72,161,118,10);
    villagePhysicsList.push({physics:palacePhysics.data,offset:new THREE.Vector3(palaceX,palaceY,palaceZ)});
    poiMarkers.push({x:palaceX,z:palaceZ,color:'#d6b27b',label:'Cung Điện Thổ Hoàng — Ngũ Tháp'});

    waypoint('Cung điện Thổ Hoàng',1650,-1220,palaceY+30);
    waypoints.push({label:'Bay trên cao nguyên',x:1850,y:894,z:-780,yaw:.29,fly:true});
    waypoint('Đại Sa Mạc',-2080,1560);
    waypoint('Đại Hẻm Núi',1480,780);
    waypoint('Đồng bằng Đất Mẹ',-1400,-485);
    waypoint('Cao nguyên Địa Tầng',1850,-1060);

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
      if(occupied(x,z,20))continue;
      const y=getHeight(x,z),h=25+rand()*24,r=12+rand()*9;
      dummy.position.set(x,y+h*0.48,z);dummy.rotation.set(0,rand()*Math.PI,0);dummy.scale.set(1,h,1);dummy.updateMatrix();baobabTrunks.setMatrixAt(baobabIndex,dummy.matrix);
      dummy.position.set(x,y+h*0.92,z);dummy.scale.set(r,8+rand()*5,r);dummy.updateMatrix();baobabCrowns.setMatrixAt(baobabIndex,dummy.matrix);baobabCrowns.setColorAt(baobabIndex++,tmpColor.setHex(treeColors[attempt%treeColors.length]));
    }
    for(let attempt=0;attempt<acaciaCount*10&&acaciaIndex<acaciaCount;attempt++){
      const zone=rand()<0.72?thoDistricts[2]:thoDistricts[3];
      const x=zone.cx+(rand()-0.5)*(zone===thoDistricts[2]?1650:1450);
      const z=zone.cz+(rand()-0.5)*(zone===thoDistricts[2]?1450:1350);
      if(occupied(x,z,9))continue;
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

  const paths=createLocalPhysicsCollector();
  if(!sea) buildCauseways(root,paths,getHeight,kingdomId,corridors,routes);
  const {jobs,transit}=buildCivilization({id:kingdomId,root,zones,physics:paths,height:getHeight,waypoint,poiMarkers,waypoints,
    corridors,routes,waterShaderMat,animatedObjects,interactables});
  villagePhysicsList.push({physics:paths.data,offset:new THREE.Vector3()});
  waypoint('Cổng về Thánh Đô',0,kingdomId==='tho'?18:12);
  const court=thronePosition?royalCourt(root,kingdomId,thronePosition,interactables):null;
  if(court){
    const [x,y,z]=thronePosition;
    zones.push({group:court.root,x,z,radius:16,maxDistance:136});
    paths.addBoxCenter(x,y+2.93,z-1,kingdomId==='moc'?3.6:6.2,6,5,{blockCam:false});
  }
  const animateSanctuary=sanctuary(kingdomId,root,zones,getHeight,paths,interactables,waypoint);
  const terrace=realmAltar(root,paths,interactables,zones,waypoints,getHeight,game);
  for(const point of waypoints) sites.push([point.x,point.z]);
  const homes=buildSettlements({id:kingdomId,root,zones,height:getHeight,locate,occupied:
    (x,z,r)=>occupied(x,z,r)||inDistrict(x,z,r),colliders,poiMarkers,rand,volcanoes:hoaVolcanoes,waterways});
  features.finish();
  const trackCover=populateBiomes({id:kingdomId,root,zones,height:getHeight,locate,rand,occupied,waypoints,vSpots,homes,animatedObjects,corridors,waterways});
  weatherSurfaces(root,kingdomId);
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
      ? buildDetailedAnimeCharacter({ ...characterOptions, isHero: false })
      : buildStoryCharacter(characterOptions);
    const npcY = ny + (underwater ? 1.15 : 0);
    if (underwater) {
      const merfolk = buildMerfolk('thuy', isFemale, npc.id.includes('merchant') ? 2 : 4, true, rig.seaPalette);
      merfolk.group.visible=true;
      rig.group.add(merfolk.group);
      rig.landOutfit.visible = rig.leftLeg.visible = rig.rightLeg.visible = false;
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
  const thuyRoutes = [
    [39,19,34,24], [0,-92,52,24], [0,-250,68,28], [-115,-210,39,24],
    [135,-230,44,24],[185,-350,36,20],[-185,-410,40,20],[280,-405,42,12],
    [-465,260,64,8],[325,570,66,8],[-230,717,52,4],[612,-88,58,4]
  ].map(([x,z,r,count])=>({x,z,r,count}));
  const residentCount = sea?200:kingdomId==='moc'?(compactScene?36:200):
    compactScene?24:kingdomId==='kim'?100:40;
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
    const rig = v >= 10 ? copyResident(villagers[v % 10].rig) : buildDetailedAnimeCharacter({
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
    const routes={kim:kimResidentRoutes,moc:mocResidentRoutes,tho:thoResidentRoutes,hoa:hoaResidentRoutes,thuy:thuyRoutes}[kingdomId];
    let index=v;
    const route=routes.find(route=>{
      if(index<route.count) return true;
      index-=route.count;
      return false;
    });
    const centerX=route.x, centerZ=route.z;
    const baseR=route.r*(.57+rand()*.39), baseA=index/route.count*Math.PI*2+rand()*.19;
    if(sea) rig.group.scale.setScalar(.88+.19*rand());
    root.add(rig.group);
    villagers.push({
      rig,
      seaStyle:sea?v+1:0,female:of.isFemale,
      centerX,
      centerZ,
      r: baseR,
      phase: baseA,
      speed: (v%2===0 ? 1:-1)*(1.24+rand()*.84)/baseR,
      walkT: v
    });
  }

  // --- 8. SIGNATURE LIVING ECOSYSTEM (Wildlife, Magical Creatures & Flora for this Kingdom!) ---
  const community=staffWard(kingdomId,jobs,villagers,root,interactables);
  const eco = buildKingdomEcosystem(kingdomId, getHeight, rand, homes);
  root.add(eco.group);

  return {
    root,
    trackCover,community,routes,transit,animateSanctuary,court,terrace,
    sanctuaryPos:interactables.find(it=>it.type==='bond').pos,
    vaultLevel:kingdomId==='tho'?vaultLevel:null,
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
    boundaryRadius,homes,waypoints,
    districtName:locate?(x,z)=>districts[kingdomId][locate(x,z)][0]:null,
    spawnPos: new THREE.Vector3(0, getHeight(0, kingdomId==='tho' ? 18 : 12), kingdomId==='tho' ? 18 : 12),
    info: {
      viName: el.kingdom.shortName.toUpperCase(),
      enName: el.kingdom.enName.toUpperCase(),
      subtitle: `${el.kingdom.landmark} • Lãnh Địa ${el.name}`
    }
  };
}
