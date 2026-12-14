import * as THREE from 'three';
import {
  createCobbleStreetPBR,
  createBuildingFacadeTexture,
  createRoofTileTexture,
  createLeafClusterTexture,
  createAnimeGrassTuftTexture
} from '../graphics/textures.js';
import { createRoomSignTexture } from '../graphics/animeShaders.js';
import { buildDetailedAnimeCharacter } from './heroBuilder.js';
import {
  ELEMENT_OUTFITS,
  ROYAL_OUTFITS,
  ACADEMY_OUTFITS
} from '../data/fashionCatalog.js';

/**
 * Planned District Teleport Gate Registry for the 100x Grand Luminaria Sanctum (Radius ~1,650m!)
 * Each major district has a glowing 3D District Waypoint Archway for instant intra-city travel!
 */
export const CAPITAL_DISTRICT_GATES = [
  { id: 'plaza', name: 'Quảng Trường Quả Cầu Trung Tâm', icon: '🔮', color: '#f5c542', pos: { x: 0, z: 32 }, spawn: { x: 0, z: 22 } },
  { id: 'royal', name: 'Khu Hoàng Gia (Hoàng Cung 20 Phòng)', icon: '👑', color: '#ffd166', pos: { x: 18, z: -64 }, spawn: { x: 0, z: -56 } },
  { id: 'house', name: 'Khu Tư Dinh Nhân Vật Chính', icon: '🏡', color: '#34d399', pos: { x: 64, z: -22 }, spawn: { x: 76.4, z: -20.5 } },
  { id: 'market', name: 'Khu Chợ Đại Thương Mại (Cá • Nông Sản • Thịt)', icon: '🛒', color: '#fb923c', pos: { x: 132, z: -12 }, spawn: { x: 145, z: 0 } },
  { id: 'academy', name: 'Khu Trường Học — Học Viện Nguyên Tố', icon: '🎓', color: '#38bdf8', pos: { x: -224, z: 42 }, spawn: { x: -245, z: 44 } },
  { id: 'entertainment', name: 'Khu Giải Trí & Lễ Hội Hoa Anh Đào', icon: '🎡', color: '#f472b6', pos: { x: 220, z: 220 }, spawn: { x: 235, z: 235 } },
  { id: 'livestock', name: 'Khu Chăn Nuôi & Thảo Nguyên Gia Súc', icon: '🐄', color: '#a3e635', pos: { x: -210, z: 210 }, spawn: { x: -225, z: 225 } },
  { id: 'farms_south', name: 'Khu Nông Nghiệp Xen Canh Ngoại Thành (Nam)', icon: '🌾', color: '#eab308', pos: { x: 24, z: 965 }, spawn: { x: 0, z: 985 } },
  { id: 'farms_east', name: 'Khu Nông Nghiệp Xen Canh Ngoại Thành (Đông)', icon: '🥕', color: '#f97316', pos: { x: 965, z: 24 }, spawn: { x: 985, z: 0 } }
];

/**
 * 100× EXPANDED GRAND LUMINARIA SANCTUM (Playable Radius 1,650m — 3.3km × 3.3km!)
 * - 7 Planned Urban & Agricultural Zones + Dedicated District Teleport Gates
 * - Outer Agricultural Belt (R = 935..1,620m, > 1/3 total Capital area!) with 7 vivid intercropped 3D crops:
 *   Lúa chín vàng, Cà rốt, Củ cải trắng, Khoai tây, Cà chua, Dưa leo, Bí đỏ!
 * - Stocked Grand Market District selling real 3D Fish/Seafood, Fresh Produce/Veggies & Butcher Meat!
 * - Grand Elemental Academy Campus, Entertainment & Sakura Festival Amphitheater, Livestock Pastures with 3D Sheep/Cows/Horses/Chickens!
 * - 50+ Visually Distinct Tribal Citizens using ALL 50 Elemental Outfits + Royal Guards + Academy Scholars!
 * - Painterly Ghibli/Genshin 3D Swaying Grass Tufts & Wildflowers across meadows!
 */
export function buildSprawlingCapitalCity({ waterShaderMat }) {
  const cityGroup = new THREE.Group();
  const colliders = [];
  const barges = [];
  const citizens = [];
  const windmills = [];
  const districtInteractables = [];
  const streamingZones = [];
  const harvestableCrops = [];

  const cobblePBR = createCobbleStreetPBR();
  cobblePBR.map.repeat.set(110, 110);
  cobblePBR.bumpMap.repeat.set(110, 110);
  const cobbleMat = new THREE.MeshStandardMaterial({
    map: cobblePBR.map, bumpMap: cobblePBR.bumpMap, bumpScale: 0.14, roughness: 0.68, metalness: 0.05
  });
  const marbleMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd0, roughness: 0.42, metalness: 0.06 });
  const wallStoneMat = new THREE.MeshStandardMaterial({ color: 0xd0c6b0, roughness: 0.62, metalness: 0.05 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe2b13b, roughness: 0.25, metalness: 0.9 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b4528, roughness: 0.78 });
  const redBarnMat = new THREE.MeshStandardMaterial({ color: 0xa83226, roughness: 0.72 });
  const lampGlowMat = new THREE.MeshStandardMaterial({ color: 0xffe9a8, emissive: 0xe6a82e, emissiveIntensity: 1.05 });

  const facadeMats = [
    new THREE.MeshStandardMaterial({ map: createBuildingFacadeTexture('#efe6d5', '#5e4028', '#ffd478'), roughness: 0.68 }),
    new THREE.MeshStandardMaterial({ map: createBuildingFacadeTexture('#e6dfd2', '#493c31', '#ffe29c'), roughness: 0.68 }),
    new THREE.MeshStandardMaterial({ map: createBuildingFacadeTexture('#f2e6cf', '#6b4728', '#ffcf6e'), roughness: 0.68 }),
    new THREE.MeshStandardMaterial({ map: createBuildingFacadeTexture('#dfeaf2', '#3b4a5e', '#b5ecff'), roughness: 0.66 })
  ];
  const roofMats = [
    new THREE.MeshStandardMaterial({ map: createRoofTileTexture('#a84836', '#732e22'), roughness: 0.62 }),
    new THREE.MeshStandardMaterial({ map: createRoofTileTexture('#2e5c85', '#1d3c59'), roughness: 0.6 }),
    new THREE.MeshStandardMaterial({ map: createRoofTileTexture('#3f7350', '#274d33'), roughness: 0.64 }),
    new THREE.MeshStandardMaterial({ map: createRoofTileTexture('#966c35', '#63441e'), roughness: 0.64 })
  ];

  let seed = 31;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const dummy = new THREE.Object3D();
  const tmpColor = new THREE.Color();

  // =========================================================================
  // 1. PAVED URBAN CORE (R = 54.5..915m) + 4 GRAND IMPERIAL HIGHWAYS OUT TO R = 1,620m!
  // =========================================================================
  const urbanGround = new THREE.Mesh(new THREE.RingGeometry(54.5, 918, 120), cobbleMat);
  urbanGround.rotation.x = -Math.PI / 2;
  urbanGround.position.y = -0.02;
  urbanGround.receiveShadow = true;
  cityGroup.add(urbanGround);

  // Lush Green Park / Pasture Ground Overlays inside Livestock (SW) & Entertainment (SE) Districts!
  const pastureGround = new THREE.Mesh(
    new THREE.CircleGeometry(145, 40),
    new THREE.MeshStandardMaterial({ color: 0x5ea849, roughness: 0.92 })
  );
  pastureGround.rotation.x = -Math.PI / 2;
  pastureGround.position.set(-285, 0.03, 285);
  pastureGround.receiveShadow = true;
  cityGroup.add(pastureGround);

  const festParkGround = new THREE.Mesh(
    new THREE.CircleGeometry(128, 40),
    new THREE.MeshStandardMaterial({ color: 0x62ab52, roughness: 0.9 })
  );
  festParkGround.rotation.x = -Math.PI / 2;
  festParkGround.position.set(285, 0.03, 285);
  festParkGround.receiveShadow = true;
  cityGroup.add(festParkGround);

  // 4 Grand Cardinal Highways extending all the way out through the Outer Intercropped Farmlands (3.2km long!)
  [0, Math.PI / 2].forEach((rot) => {
    const highway = new THREE.Mesh(new THREE.PlaneGeometry(22, 3220), cobbleMat);
    highway.rotation.x = -Math.PI / 2;
    highway.rotation.z = rot;
    highway.position.y = 0.02;
    highway.receiveShadow = true;
    cityGroup.add(highway);
  });

  // Grand Marble Driveway leading straight to Hero's Capital Villa at (78, -34)
  const villaDrive = new THREE.Mesh(new THREE.PlaneGeometry(14, 24), marbleMat);
  villaDrive.rotation.x = -Math.PI / 2;
  villaDrive.position.set(78, 0.03, -20);
  villaDrive.receiveShadow = true;
  cityGroup.add(villaDrive);

  // =========================================================================
  // 2. INNER IMPERIAL CANAL (R = 45..55m) & MID-RING SCENIC CANAL (R = 445..465m) + BRIDGES
  // =========================================================================
  const canalBed = new THREE.Mesh(
    new THREE.RingGeometry(44.5, 55.5, 72),
    new THREE.MeshStandardMaterial({ color: 0x0f496e, roughness: 0.8 })
  );
  canalBed.rotation.x = -Math.PI / 2;
  canalBed.position.y = -0.68;
  cityGroup.add(canalBed);

  const canalWater = new THREE.Mesh(new THREE.RingGeometry(44.8, 55.2, 72), waterShaderMat);
  canalWater.rotation.x = -Math.PI / 2;
  canalWater.position.y = -0.30;
  cityGroup.add(canalWater);

  const outerCanal = new THREE.Mesh(new THREE.RingGeometry(445, 465, 96), waterShaderMat);
  outerCanal.rotation.x = -Math.PI / 2;
  outerCanal.position.y = -0.25;
  cityGroup.add(outerCanal);

  [44.9, 55.1].forEach((rad) => {
    const curb = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.45, 8, 72), marbleMat);
    curb.rotation.x = Math.PI / 2;
    curb.position.y = 0.08;
    cityGroup.add(curb);
  });

  [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach((ang) => {
    const bGroup = new THREE.Group();
    bGroup.rotation.y = ang;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.55, 13.8), marbleMat);
    deck.position.set(0, 0.05, 50);
    deck.receiveShadow = true;
    bGroup.add(deck);
    [-5.4, 5.4].forEach((bx) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.15, 13.6), marbleMat);
      rail.position.set(bx, 0.65, 50);
      bGroup.add(rail);
      [44.2, 50, 55.8].forEach((bz) => {
        const lantern = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), lampGlowMat);
        lantern.position.set(bx, 2.5, bz);
        bGroup.add(lantern);
      });
    });

    const outerDeck = new THREE.Mesh(new THREE.BoxGeometry(22, 0.7, 26), marbleMat);
    outerDeck.position.set(0, 0.15, 455);
    outerDeck.receiveShadow = true;
    bGroup.add(outerDeck);
    [-10.4, 10.4].forEach((bx) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.5, 25.5), marbleMat);
      rail.position.set(bx, 1.0, 455);
      bGroup.add(rail);
    });
    cityGroup.add(bGroup);
  });

  // Floating Merchant Barges on both Canals
  const awningColors = [0xdba834, 0x2ecc71, 0x2998ff, 0xd64536, 0xc68346, 0x8f1d2c];
  for (let b = 0; b < 10; b++) {
    const isOuter = b >= 6;
    const r = isOuter ? 455 : 50;
    const bAng = (b / (isOuter ? 4 : 6)) * Math.PI * 2 + 0.35;
    const barge = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(isOuter ? 3.2 : 2.1, 0.7, isOuter ? 8.0 : 5.2), woodMat);
    hull.position.y = 0.08;
    const crate = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 1.0, 1.8),
      new THREE.MeshStandardMaterial({ color: awningColors[b % awningColors.length], roughness: 0.7 })
    );
    crate.position.set(0, 0.85, -0.5);
    barge.add(hull, crate);
    barge.position.set(Math.sin(bAng) * r, -0.22, Math.cos(bAng) * r);
    barge.rotation.y = bAng + Math.PI / 2;
    cityGroup.add(barge);
    barges.push({ mesh: barge, angle: bAng, radius: r, speed: isOuter ? 0.012 : 0.045 });
  }

  // =========================================================================
  // 3. KHU CHỢ ĐẠI THƯƠNG MẠI (EAST MARKET DISTRICT — STOCKED 3D FISH, PRODUCE & MEAT!)
  // =========================================================================
  const marketSign = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 3.2),
    new THREE.MeshBasicMaterial({
      map: createRoomSignTexture('KHU CHỢ ĐẠI THƯƠNG MẠI', '🐟 Hải Sản Tươi • 🥬 Nông Sản • 🥩 Thịt Sạch', '#fb923c'),
      side: THREE.DoubleSide
    })
  );
  marketSign.position.set(150, 7.2, 0);
  marketSign.rotation.y = -Math.PI / 2;
  const mArchL = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 8.2, 10), woodMat);
  mArchL.position.set(150, 4.1, -7.2);
  const mArchR = mArchL.clone();
  mArchR.position.set(150, 4.1, 7.2);
  cityGroup.add(marketSign, mArchL, mArchR);

  // 36 Richly Stocked Market Stalls (12 Fish/Seafood + 12 Fresh Produce/Veggies + 12 Butcher Meat!)
  const fishStalls = [];
  const produceStalls = [];
  const meatStalls = [];
  for (let col = 0; col < 6; col++) {
    const sx = 160 + col * 17;
    // Row 1 & 2 (North Market: Fish & Seafood, z = -34, -20)
    fishStalls.push({ x: sx, z: -34, rot: 0 }, { x: sx, z: -20, rot: Math.PI });
    // Row 3 & 4 (Center Market: Fresh Produce & Fruits, z = -10, +10)
    produceStalls.push({ x: sx, z: -10, rot: 0 }, { x: sx, z: 10, rot: Math.PI });
    // Row 5 & 6 (South Market: Butcher & Roasted Meats, z = +20, +34)
    meatStalls.push({ x: sx, z: 20, rot: 0 }, { x: sx, z: 34, rot: Math.PI });
  }

  const allStalls = [
    ...fishStalls.map((s) => ({ ...s, kind: 'fish', awningCol: 0x0284c7 })),
    ...produceStalls.map((s) => ({ ...s, kind: 'produce', awningCol: 0x16a34a })),
    ...meatStalls.map((s) => ({ ...s, kind: 'meat', awningCol: 0xb91c1c }))
  ];

  const counterGeo = new THREE.BoxGeometry(6.4, 1.05, 2.2);
  const canopyGeo = new THREE.ConeGeometry(4.6, 1.45, 4);
  canopyGeo.rotateY(Math.PI / 4);
  const postGeo = new THREE.CylinderGeometry(0.10, 0.12, 3.2, 6);

  const stCounterIM = new THREE.InstancedMesh(counterGeo, woodMat, allStalls.length);
  const stCanopyIM = new THREE.InstancedMesh(canopyGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 }), allStalls.length);
  const stPostsIM = new THREE.InstancedMesh(postGeo, woodMat, allStalls.length * 4);

  allStalls.forEach((st, i) => {
    dummy.position.set(st.x, 0.52, st.z);
    dummy.rotation.set(0, st.rot, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    stCounterIM.setMatrixAt(i, dummy.matrix);

    dummy.position.set(st.x, 3.85, st.z);
    dummy.scale.set(1.1, 1, 0.85);
    dummy.updateMatrix();
    stCanopyIM.setMatrixAt(i, dummy.matrix);
    stCanopyIM.setColorAt(i, tmpColor.setHex(st.awningCol));

    [[-2.9, -0.9], [2.9, -0.9], [-2.9, 0.9], [2.9, 0.9]].forEach(([px, pz], pi) => {
      dummy.position.set(st.x + px, 1.6, st.z + pz);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      stPostsIM.setMatrixAt(i * 4 + pi, dummy.matrix);
    });
    colliders.push({ x: st.x, z: st.z, r: 2.3 });
  });
  cityGroup.add(stCounterIM, stCanopyIM, stPostsIM);

  // --- REAL 3D STOCKED GOODS ON EVERY MARKET STALL! ---
  // 1) FISH & SEAFOOD DISPLAY (96 3D silver/salmon/golden fish on ice trays!)
  const iceTrayGeo = new THREE.BoxGeometry(5.6, 0.16, 1.6);
  const iceMat = new THREE.MeshStandardMaterial({ color: 0xdff6ff, roughness: 0.2, metalness: 0.1 });
  const iceIM = new THREE.InstancedMesh(iceTrayGeo, iceMat, fishStalls.length);
  const fishBodyGeo = new THREE.SphereGeometry(0.28, 10, 8);
  fishBodyGeo.scale(2.1, 0.48, 0.72);
  const fishIM = new THREE.InstancedMesh(fishBodyGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.22, metalness: 0.65 }), fishStalls.length * 8);
  const fishPalette = [0x93c5fd, 0xfb923c, 0xe2e8f0, 0xfde047, 0x38bdf8];
  fishStalls.forEach((st, si) => {
    dummy.position.set(st.x, 1.13, st.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    iceIM.setMatrixAt(si, dummy.matrix);
    for (let f = 0; f < 8; f++) {
      dummy.position.set(st.x - 2.1 + (f % 4) * 1.4, 1.28, st.z + (f < 4 ? -0.35 : 0.35));
      dummy.rotation.set(0, (f % 3 - 1) * 0.25, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      fishIM.setMatrixAt(si * 8 + f, dummy.matrix);
      fishIM.setColorAt(si * 8 + f, tmpColor.setHex(fishPalette[(si + f) % fishPalette.length]));
    }
  });
  cityGroup.add(iceIM, fishIM);

  // 2) FRESH PRODUCE & VEGETABLE CRATES (96 3D carrots, radishes, tomatoes, cucumbers, pumpkins & rice sacks!)
  const veggieGeo = new THREE.DodecahedronGeometry(0.32, 1);
  const veggieIM = new THREE.InstancedMesh(veggieGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55 }), produceStalls.length * 10);
  const produceColors = [
    0xf97316, // Cà rốt / Bí đỏ
    0xf8fafc, // Củ cải trắng
    0xc28b46, // Khoai tây
    0xef4444, // Cà chua đỏ
    0x22c55e, // Dưa leo xanh
    0xfacc15  // Lúa / Ngô vàng
  ];
  produceStalls.forEach((st, si) => {
    for (let v = 0; v < 10; v++) {
      const col = v % 5;
      const row = Math.floor(v / 5);
      dummy.position.set(st.x - 2.2 + col * 1.1, 1.28, st.z + (row === 0 ? -0.4 : 0.4));
      dummy.rotation.set(v, si, 0);
      const isLong = (col + si) % 3 === 0;
      dummy.scale.set(isLong ? 1.45 : 1.0, 0.85, 0.95);
      dummy.updateMatrix();
      veggieIM.setMatrixAt(si * 10 + v, dummy.matrix);
      veggieIM.setColorAt(si * 10 + v, tmpColor.setHex(produceColors[(col + si) % produceColors.length]));
    }
  });
  cityGroup.add(veggieIM);

  // 3) BUTCHER & MEAT STALLS (72 3D marbled meat cuts, roasted poultry & hanging smoked sausages!)
  const meatCutGeo = new THREE.BoxGeometry(0.85, 0.34, 0.58);
  const meatIM = new THREE.InstancedMesh(meatCutGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42 }), meatStalls.length * 6);
  const sausageGeo = new THREE.CapsuleGeometry(0.11, 0.42, 4, 8);
  const sausageIM = new THREE.InstancedMesh(sausageGeo, new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.48 }), meatStalls.length * 5);
  const meatColors = [0xdc2626, 0xb91c1c, 0xd97706, 0xfca5a5];
  meatStalls.forEach((st, si) => {
    for (let m = 0; m < 6; m++) {
      dummy.position.set(st.x - 2.0 + (m % 3) * 2.0, 1.24, st.z + (m < 3 ? -0.35 : 0.35));
      dummy.rotation.set(0, (m % 2) * 0.2, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      meatIM.setMatrixAt(si * 6 + m, dummy.matrix);
      meatIM.setColorAt(si * 6 + m, tmpColor.setHex(meatColors[(m + si) % meatColors.length]));
    }
    for (let s = 0; s < 5; s++) {
      dummy.position.set(st.x - 2.0 + s * 1.0, 2.75, st.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      sausageIM.setMatrixAt(si * 5 + s, dummy.matrix);
    }
  });
  cityGroup.add(meatIM, sausageIM);

  // Interactive Trade Counters right in the Market District (Item 14: Mua bán Cá • Nông Sản • Thịt!)
  districtInteractables.push(
    { id: 'trade_fish', label: '🐟 Mua / Bán Hải Sản & Cá Tươi (Chợ Thánh Đô)', pos: new THREE.Vector3(160, 0, -20), radius: 7.5, type: 'market_trade', shopCategory: 'fish' },
    { id: 'trade_produce', label: '🥬 Mua / Bán Nông Sản & Rau Củ (Chợ Thánh Đô)', pos: new THREE.Vector3(160, 0, -10), radius: 7.5, type: 'market_trade', shopCategory: 'produce' },
    { id: 'trade_meat', label: '🥩 Mua / Bán Thịt Sạch & Xiên Nướng (Chợ Thánh Đô)', pos: new THREE.Vector3(160, 0, 20), radius: 7.5, type: 'market_trade', shopCategory: 'meat' }
  );

  // =========================================================================
  // 4. KHU TRƯỜNG HỌC — HỌC VIỆN NGUYÊN TỐ (WEST ACADEMY DISTRICT, x = -245, z = 0)
  //    Grand Open South Courtyard facing North straight toward the 36m Clocktower!
  // =========================================================================
  const acadGroup = new THREE.Group();
  acadGroup.position.set(-245, 0, 0);
  // Main Clocktower Lecture Hall (Anime Magic Academy!)
  const mainHall = new THREE.Mesh(new THREE.BoxGeometry(36, 20, 22), facadeMats[3]);
  mainHall.position.set(0, 10, -28);
  const mainRoof = new THREE.Mesh(new THREE.ConeGeometry(25, 11, 4), roofMats[1]);
  mainRoof.rotation.y = Math.PI / 4;
  mainRoof.scale.set(1.2, 1, 0.85);
  mainRoof.position.set(0, 25.5, -28);
  const clockTower = new THREE.Mesh(new THREE.BoxGeometry(8, 36, 8), marbleMat);
  clockTower.position.set(0, 18, -28);
  const clockFace = new THREE.Mesh(new THREE.CircleGeometry(2.6, 20), lampGlowMat);
  clockFace.position.set(0, 29, -23.8);
  const clockSpire = new THREE.Mesh(new THREE.ConeGeometry(5.6, 12, 4), roofMats[1]);
  clockSpire.rotation.y = Math.PI / 4;
  clockSpire.position.set(0, 42, -28);
  acadGroup.add(mainHall, mainRoof, clockTower, clockFace, clockSpire);
  colliders.push({ x: -245, z: -28, r: 19 });

  // Twin Dormitory & Magic Library Wings flanking the Training Courtyard!
  [-32, 32].forEach((ox) => {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(16, 15, 42), facadeMats[0]);
    wing.position.set(ox, 7.5, 4);
    const wRoof = new THREE.Mesh(new THREE.ConeGeometry(16, 7, 4), roofMats[1]);
    wRoof.rotation.y = Math.PI / 4;
    wRoof.scale.set(0.85, 1, 1.85);
    wRoof.position.set(ox, 18.5, 4);
    acadGroup.add(wing, wRoof);
    colliders.push({ x: -245 + ox, z: 4, r: 14 });
  });
  // 5 Glowing Elemental Magic Training Circles in the Academy Courtyard!
  const acadCols = [0xf5c542, 0x2ecc71, 0x2998ff, 0xff4733, 0xc68346];
  acadCols.forEach((col, i) => {
    const a = (i / 5) * Math.PI * 2;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(3.2, 3.8, 28),
      new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(Math.cos(a) * 14, 0.06, 6 + Math.sin(a) * 14);
    acadGroup.add(ring);
  });

  // Grand Open South Archway framing the Academy Clocktower + Magic Research Podium!
  const acadSignTex = createRoomSignTexture('HỌC VIỆN NGUYÊN TỐ LUMINARIA', 'Khu Trường Học • Thư Viện & Luyện Phép 5 Hệ', '#38bdf8');
  const acadSignFront = new THREE.Mesh(new THREE.PlaneGeometry(15, 3.3), new THREE.MeshBasicMaterial({ map: acadSignTex }));
  acadSignFront.position.set(0, 7.8, 34.06);
  const acadSignBack = new THREE.Mesh(new THREE.PlaneGeometry(15, 3.3), new THREE.MeshBasicMaterial({ map: acadSignTex }));
  acadSignBack.position.set(0, 7.8, 33.94);
  acadSignBack.rotation.y = Math.PI;
  [-8.0, 8.0].forEach((px) => {
    const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.68, 9.2, 10), marbleMat);
    pil.position.set(px, 4.6, 34);
    acadGroup.add(pil);
  });
  const desk = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 1.25, 10), marbleMat);
  desk.position.set(0, 0.62, 6);
  const deskOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 1), new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x38bdf8, emissiveIntensity: 1.5 }));
  deskOrb.position.set(0, 1.85, 6);
  acadGroup.add(acadSignFront, acadSignBack, desk, deskOrb);
  cityGroup.add(acadGroup);
  streamingZones.push({ name: 'academy', group: acadGroup, x: -245, z: 0, radius: 560 });

  districtInteractables.push({
    id: 'academy_research',
    label: '🔮 Nghiên Cứu Phép Thuật tại Học Viện Nguyên Tố',
    pos: new THREE.Vector3(-245, 0, 6),
    radius: 5.5,
    type: 'magic_research'
  });

  // =========================================================================
  // 5. KHU GIẢI TRÍ & LỄ HỘI HOA ANH ĐÀO (SOUTH-EAST, x = +285, z = +285)
  // =========================================================================
  const entGroup = new THREE.Group();
  entGroup.position.set(285, 0, 285);
  // Grand Circular Anime Amphitheater / Festival Arena!
  for (let tier = 0; tier < 4; tier++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(26 + tier * 3.8, 1.6, 8, 42, Math.PI * 1.55),
      marbleMat
    );
    ring.rotation.x = Math.PI / 2;
    ring.rotation.z = 0.7;
    ring.position.y = 1.4 + tier * 2.2;
    entGroup.add(ring);
  }
  const stage = new THREE.Mesh(new THREE.CylinderGeometry(14, 15, 1.4, 32), marbleMat);
  stage.position.y = 0.7;
  const stageGold = new THREE.Mesh(new THREE.TorusGeometry(14.2, 0.22, 8, 40), goldMat);
  stageGold.rotation.x = Math.PI / 2;
  stageGold.position.y = 1.42;
  entGroup.add(stage, stageGold);

  // Festive Carousel / Lantern Ferris Pavilion beside the Amphitheater!
  const pavRoof = new THREE.Mesh(new THREE.ConeGeometry(13, 7.5, 12), new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.45 }));
  pavRoof.position.set(48, 12.5, -24);
  const pavBase = new THREE.Mesh(new THREE.CylinderGeometry(11, 11.5, 1.2, 16), marbleMat);
  pavBase.position.set(48, 0.6, -24);
  entGroup.add(pavRoof, pavBase);
  for (let p = 0; p < 8; p++) {
    const a = (p / 8) * Math.PI * 2;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 8.8, 8), goldMat);
    col.position.set(48 + Math.cos(a) * 9.6, 5.0, -24 + Math.sin(a) * 9.6);
    entGroup.add(col);
  }
  // Glowing Festival Lantern Ring overhead!
  for (let l = 0; l < 16; l++) {
    const a = (l / 16) * Math.PI * 2;
    const lant = new THREE.Mesh(
      new THREE.SphereGeometry(0.75, 10, 8),
      new THREE.MeshBasicMaterial({ color: l % 2 === 0 ? 0xf472b6 : 0xfde047 })
    );
    lant.position.set(Math.cos(a) * 22, 8.5, Math.sin(a) * 22);
    entGroup.add(lant);
  }
  const entSign = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 3.2),
    new THREE.MeshBasicMaterial({
      map: createRoomSignTexture('KHU GIẢI TRÍ & LỄ HỘI', 'Đấu Trường Nhạc Hội • Công Viên Anh Đào', '#f472b6'),
      side: THREE.DoubleSide
    })
  );
  entSign.position.set(-42, 7.2, -42);
  entSign.rotation.y = -Math.PI * 0.75;
  entGroup.add(entSign);
  cityGroup.add(entGroup);
  streamingZones.push({ name: 'entertainment', group: entGroup, x: 285, z: 285, radius: 560 });

  // =========================================================================
  // 6. KHU CHĂN NUÔI & THẢO NGUYÊN GIA SÚC (SOUTH-WEST, x = -285, z = +285)
  // =========================================================================
  const liveGroup = new THREE.Group();
  liveGroup.position.set(-285, 0, 285);

  // 4 Red-Roofed Timber Livestock Barns & Grain Silos!
  [[-42, -32], [38, -36], [-48, 36], [42, 40]].forEach(([bx, bz]) => {
    const barn = new THREE.Mesh(new THREE.BoxGeometry(18, 10, 14), redBarnMat);
    barn.position.set(bx, 5, bz);
    const bRoof = new THREE.Mesh(new THREE.ConeGeometry(13.5, 6.2, 4), roofMats[3]);
    bRoof.rotation.y = Math.PI / 4;
    bRoof.scale.set(1.15, 1, 0.92);
    bRoof.position.set(bx, 13, bz);
    const silo = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.6, 15, 12), marbleMat);
    silo.position.set(bx + 11.5, 7.5, bz);
    const siloCap = new THREE.Mesh(new THREE.SphereGeometry(3.5, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), roofMats[0]);
    siloCap.position.set(bx + 11.5, 15, bz);
    liveGroup.add(barn, bRoof, silo, siloCap);
    colliders.push({ x: -285 + bx, z: 285 + bz, r: 10.5 });
  });

  // Wooden Pasture Fences enclosing the green grazing fields
  for (let f = 0; f < 36; f++) {
    const a = (f / 36) * Math.PI * 2;
    if (a > 0.6 && a < 1.1) continue; // Entrance gate opening toward Plaza!
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.8, 0.4), woodMat);
    post.position.set(Math.cos(a) * 86, 0.9, Math.sin(a) * 86);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.25, 0.22), woodMat);
    rail.position.set(Math.cos(a + 0.087) * 86, 1.35, Math.sin(a + 0.087) * 86);
    rail.rotation.y = -(a + 0.087) + Math.PI / 2;
    liveGroup.add(post, rail);
  }

  // 72 Realistic Stylized 3D Livestock Animals (Fluffy Sheep, Dairy Cows, Horses & Chickens!)
  const animalCount = 72;
  const aBodyIM = new THREE.InstancedMesh(new THREE.SphereGeometry(0.85, 10, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 }), animalCount);
  const aHeadIM = new THREE.InstancedMesh(new THREE.SphereGeometry(0.42, 8, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82 }), animalCount);
  for (let a = 0; a < animalCount; a++) {
    const ang = rand() * Math.PI * 2;
    const dist = 12 + rand() * 64;
    const ax = Math.cos(ang) * dist;
    const az = Math.sin(ang) * dist;
    const rot = rand() * Math.PI * 2;
    const species = a % 4; // 0: Sheep (white fluffy), 1: Cow (brown/spotted), 2: Horse (chestnut), 3: Chicken (small golden)
    const sc = species === 3 ? 0.42 : species === 0 ? 0.88 : species === 2 ? 1.32 : 1.18;
    const colHex = species === 0 ? 0xfaf7ef : species === 1 ? 0x6b4423 : species === 2 ? 0x8f4e22 : 0xfbbf24;

    dummy.position.set(ax, sc * 0.88, az);
    dummy.rotation.set(0, rot, 0);
    dummy.scale.set(sc * 0.9, sc * 0.85, sc * 1.45);
    dummy.updateMatrix();
    aBodyIM.setMatrixAt(a, dummy.matrix);
    aBodyIM.setColorAt(a, tmpColor.setHex(colHex));

    dummy.position.set(ax + Math.sin(rot) * sc * 1.15, sc * 1.28, az + Math.cos(rot) * sc * 1.15);
    dummy.scale.set(sc, sc, sc * 1.15);
    dummy.updateMatrix();
    aHeadIM.setMatrixAt(a, dummy.matrix);
    aHeadIM.setColorAt(a, tmpColor.setHex(species === 0 ? 0x2b2520 : colHex));
  }
  liveGroup.add(aBodyIM, aHeadIM);

  const liveSign = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 3.2),
    new THREE.MeshBasicMaterial({
      map: createRoomSignTexture('KHU CHĂN NUÔI & THẢO NGUYÊN', 'Đàn Cừu • Bò Sữa • Ngựa • Trang Trại Gia Súc', '#a3e635'),
      side: THREE.DoubleSide
    })
  );
  liveSign.position.set(45, 7.2, -45);
  liveSign.rotation.y = Math.PI * 0.75;
  liveGroup.add(liveSign);
  cityGroup.add(liveGroup);
  streamingZones.push({ name: 'livestock', group: liveGroup, x: -285, z: 285, radius: 560 });

  // =========================================================================
  // 7. 540+ INSTANCED ANIME METROPOLIS TOWNHOUSES & RESIDENTIAL WARDS (60 FPS!)
  // =========================================================================
  const housePositions = [];
  const rings = [
    { r: 86, count: 18, scaleMin: 1.0, scaleMax: 1.3 },
    { r: 128, count: 28, scaleMin: 1.0, scaleMax: 1.4 },
    { r: 178, count: 38, scaleMin: 1.05, scaleMax: 1.45 },
    { r: 245, count: 50, scaleMin: 1.0, scaleMax: 1.45 },
    { r: 340, count: 64, scaleMin: 0.95, scaleMax: 1.4 },
    { r: 510, count: 78, scaleMin: 1.0, scaleMax: 1.4 },
    { r: 635, count: 88, scaleMin: 0.95, scaleMax: 1.35 },
    { r: 760, count: 96, scaleMin: 0.95, scaleMax: 1.35 },
    { r: 855, count: 92, scaleMin: 0.9, scaleMax: 1.3 }
  ];

  rings.forEach((ring, ri) => {
    for (let i = 0; i < ring.count; i++) {
      const a = (i / ring.count) * Math.PI * 2 + (ri % 2) * 0.08;
      const r = ring.r + (rand() - 0.5) * 18;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;

      // Keep Highways, Royal Palace, Hero Villa, Market, Academy, Entertainment & Livestock Zones 100% CLEAR!
      if (Math.abs(x) < 22 || Math.abs(z) < 22) continue;
      if (z < -52 && z > -182 && Math.abs(x) < 88) continue;
      if (Math.hypot(x - 78, z + 34) < 32) continue;
      if (x > 130 && x < 280 && Math.abs(z) < 58) continue; // Grand Market District
      if (x < -170 && x > -315 && Math.abs(z) < 72) continue; // Academy District
      if (Math.hypot(x - 285, z - 285) < 138) continue; // Entertainment District
      if (Math.hypot(x + 285, z - 285) < 145) continue; // Livestock District

      const s = ring.scaleMin + rand() * (ring.scaleMax - ring.scaleMin);
      const w = (10 + rand() * 5.5) * s;
      const h = (11 + rand() * 8.5) * s;
      const d = (9 + rand() * 4.8) * s;
      const rotY = Math.atan2(-x, -z) + (rand() - 0.5) * 0.25;
      housePositions.push({ x, z, w, h, d, rotY, style: i % 4, roof: (i + ri) % 4 });
      colliders.push({ x, z, r: Math.max(w, d) * 0.52 });
    }
  });

  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const unitRoof = new THREE.ConeGeometry(0.78, 1, 4);
  unitRoof.rotateY(Math.PI / 4);
  for (let st = 0; st < 4; st++) {
    const batch = housePositions.filter((hp) => hp.style === st);
    const bodyIM = new THREE.InstancedMesh(unitBox, facadeMats[st], batch.length);
    const roofIM = new THREE.InstancedMesh(unitRoof, roofMats[st], batch.length);
    bodyIM.receiveShadow = true;
    batch.forEach((hp, idx) => {
      dummy.position.set(hp.x, hp.h / 2, hp.z);
      dummy.rotation.set(0, hp.rotY, 0);
      dummy.scale.set(hp.w, hp.h, hp.d);
      dummy.updateMatrix();
      bodyIM.setMatrixAt(idx, dummy.matrix);
      const rh = 4.5 + (idx % 3) * 1.2;
      dummy.position.set(hp.x, hp.h + rh / 2, hp.z);
      dummy.scale.set(Math.max(hp.w, hp.d), rh, Math.max(hp.w, hp.d));
      dummy.updateMatrix();
      roofIM.setMatrixAt(idx, dummy.matrix);
    });
    cityGroup.add(bodyIM, roofIM);
  }

  // =========================================================================
  // 8. MONUMENTAL OUTER IMPERIAL CITY WALL (R = 920m) WITH 4 WIDE OPEN CITY GATES!
  // =========================================================================
  const wallR = 920;
  const towerCount = 32;
  const segLen = 2 * wallR * Math.sin(Math.PI / towerCount) + 5;
  const towerIM = new THREE.InstancedMesh(new THREE.CylinderGeometry(9, 11, 44, 12), wallStoneMat, towerCount);
  const towerRoofIM = new THREE.InstancedMesh(new THREE.ConeGeometry(12, 19, 12), roofMats[1], towerCount);
  const wallSegs = [];
  for (let i = 0; i < towerCount; i++) {
    const a1 = (i / towerCount) * Math.PI * 2;
    const a2 = ((i + 1) / towerCount) * Math.PI * 2;
    const midA = (a1 + a2) / 2;
    dummy.position.set(Math.sin(a1) * wallR, 22, Math.cos(a1) * wallR);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    towerIM.setMatrixAt(i, dummy.matrix);
    dummy.position.set(Math.sin(a1) * wallR, 53, Math.cos(a1) * wallR);
    dummy.updateMatrix();
    towerRoofIM.setMatrixAt(i, dummy.matrix);

    // Keep 4 Cardinal Highway City Gate openings wide open so player walks straight out to the Farmlands!
    const mx = Math.sin(midA) * wallR;
    const mz = Math.cos(midA) * wallR;
    if (Math.abs(mx) < 88 || Math.abs(mz) < 88) continue;
    wallSegs.push({ mx, mz, midA });
  }
  const wallIM = new THREE.InstancedMesh(new THREE.BoxGeometry(segLen, 26, 8), wallStoneMat, wallSegs.length);
  wallSegs.forEach((ws, idx) => {
    dummy.position.set(ws.mx, 13, ws.mz);
    dummy.rotation.set(0, ws.midA, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    wallIM.setMatrixAt(idx, dummy.matrix);
  });
  cityGroup.add(towerIM, towerRoofIM, wallIM);

  // =========================================================================
  // 9. KHU NÔNG NGHIỆP XEN CANH NGOẠI THÀNH (> 1/3 DIỆN TÍCH THÁNH ĐÔ! R = 945..1,600m)
  //    7 COLORFUL INTERCROPPED 3D CROPS: Lúa, Cà rốt, Củ cải, Khoai tây, Cà chua, Dưa leo, Bí đỏ!
  // =========================================================================
  const cropTypes = [
    { name: 'Lúa chín vàng', soilCol: 0x8f7438, cropCol: 0xf4c430, scale: [1.3, 2.2, 1.3], shape: 'rice' },
    { name: 'Cà rốt', soilCol: 0x5c3c24, cropCol: 0xf97316, scale: [0.65, 1.25, 0.65], shape: 'carrot' },
    { name: 'Củ cải trắng', soilCol: 0x523722, cropCol: 0xf8fafc, scale: [0.75, 1.15, 0.75], shape: 'radish' },
    { name: 'Khoai tây', soilCol: 0x63452a, cropCol: 0xc28b46, scale: [1.1, 0.75, 0.9], shape: 'potato' },
    { name: 'Cà chua', soilCol: 0x4d3420, cropCol: 0xef4444, scale: [0.95, 1.8, 0.95], shape: 'tomato' },
    { name: 'Dưa leo', soilCol: 0x455429, cropCol: 0x22c55e, scale: [0.75, 1.65, 1.3], shape: 'cucumber' },
    { name: 'Bí đỏ', soilCol: 0x573b22, cropCol: 0xea580c, scale: [1.55, 1.05, 1.55], shape: 'pumpkin' }
  ];

  // Build 112 Vivid Intercropped Patchwork Agricultural Plots surrounding the entire outside of the City Walls!
  const farmPlots = [];
  const farmRadii = [1010, 1140, 1280, 1430];
  farmRadii.forEach((fr, ri) => {
    const count = 24 + ri * 6;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + ri * 0.11;
      const fx = Math.cos(a) * fr;
      const fz = Math.sin(a) * fr;
      if (Math.abs(fx) < 38 || Math.abs(fz) < 38) continue;
      farmPlots.push({ x: fx, z: fz, rot: -a, cropIdx: (i + ri * 2) % cropTypes.length });
    }
  });

  const plotPlaneGeo = new THREE.PlaneGeometry(76, 52);
  plotPlaneGeo.rotateX(-Math.PI / 2);
  const plotIM = new THREE.InstancedMesh(plotPlaneGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92 }), farmPlots.length);
  const cropPropGeo = new THREE.DodecahedronGeometry(0.68, 0);
  const cropLeafGeo = new THREE.ConeGeometry(0.65, 1.35, 5);
  const propsPerPlot = 16;
  const cropFruitIM = new THREE.InstancedMesh(cropPropGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.58 }), farmPlots.length * propsPerPlot);
  const cropFoliageIM = new THREE.InstancedMesh(cropLeafGeo, new THREE.MeshStandardMaterial({ color: 0x3da342, roughness: 0.78 }), farmPlots.length * propsPerPlot);

  farmPlots.forEach((fp, pi) => {
    const ct = cropTypes[fp.cropIdx];
    dummy.position.set(fp.x, 0.08, fp.z);
    dummy.rotation.set(0, fp.rot, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    plotIM.setMatrixAt(pi, dummy.matrix);
    // Rich patchwork color variation (golden paddy vs fertile brown loam vs lush green bed!)
    plotIM.setColorAt(pi, tmpColor.setHex(fp.cropIdx === 0 ? 0xd9b343 : fp.cropIdx === 5 ? 0x4b8038 : ct.soilCol));

    const cosR = Math.cos(fp.rot);
    const sinR = Math.sin(fp.rot);
    for (let k = 0; k < propsPerPlot; k++) {
      const lx = ((k % 4) - 1.5) * 16.5;
      const lz = (Math.floor(k / 4) - 1.5) * 11.5;
      const wx = fp.x + lx * cosR - lz * sinR;
      const wz = fp.z + lx * sinR + lz * cosR;

      const idx = pi * propsPerPlot + k;
      dummy.position.set(wx, ct.scale[1] * 0.45, wz);
      dummy.rotation.set(0, k * 0.8, 0);
      dummy.scale.set(ct.scale[0] * 1.45, ct.scale[1] * 1.25, ct.scale[2] * 1.45);
      dummy.updateMatrix();
      cropFruitIM.setMatrixAt(idx, dummy.matrix);
      cropFruitIM.setColorAt(idx, tmpColor.setHex(ct.cropCol));

      // Leafy green crown sprouting cleanly above carrots/radishes/tomatoes/potatoes!
      dummy.position.set(wx, ct.scale[1] * 1.15, wz);
      dummy.scale.set(ct.shape === 'rice' ? 0.01 : 1.15, ct.shape === 'rice' ? 0.01 : 1.15, ct.shape === 'rice' ? 0.01 : 1.15);
      dummy.updateMatrix();
      cropFoliageIM.setMatrixAt(idx, dummy.matrix);
    }
  });
  cityGroup.add(plotIM, cropFruitIM, cropFoliageIM);

  // 7 CLOSE-UP FRONT-ROW INTERACTIVE HARVESTABLE INTERCROPPED FARM BEDS RIGHT ALONGSIDE SOUTH HIGHWAY!
  // Showcases all 7 vivid crops up close (Lúa, Cà rốt, Củ cải, Khoai tây, Cà chua, Dưa leo, Bí đỏ) — Press E to Harvest!
  const frontCropBeds = [
    { id: 'rice', name: 'Lúa Chín Vàng', icon: '🌾', price: 25, soilCol: 0x8f7438, cropCol: 0xf4c430, x: -28, z: 974, shape: 'rice' },
    { id: 'carrot', name: 'Cà Rốt Ngọt', icon: '🥕', price: 30, soilCol: 0x5c3c24, cropCol: 0xf97316, x: -28, z: 992, shape: 'carrot' },
    { id: 'radish', name: 'Củ Cải Trắng', icon: '🌱', price: 28, soilCol: 0x523722, cropCol: 0xf8fafc, x: -28, z: 1010, shape: 'radish' },
    { id: 'potato', name: 'Khoai Tây Bùi', icon: '🥔', price: 32, soilCol: 0x63452a, cropCol: 0xc28b46, x: -28, z: 1028, shape: 'potato' },
    { id: 'tomato', name: 'Cà Chua Đỏ Mọng', icon: '🍅', price: 38, soilCol: 0x4d3420, cropCol: 0xef4444, x: 28, z: 984, shape: 'tomato' },
    { id: 'cucumber', name: 'Dưa Leo Xanh Mát', icon: '🥒', price: 34, soilCol: 0x3b5226, cropCol: 0x22c55e, x: 28, z: 1004, shape: 'cucumber' },
    { id: 'pumpkin', name: 'Bí Đỏ Phép Thuật', icon: '🎃', price: 50, soilCol: 0x573b22, cropCol: 0xea580c, x: 28, z: 1024, shape: 'pumpkin' }
  ];
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x2fa83e, roughness: 0.72 });
  frontCropBeds.forEach((bed) => {
    const bedGroup = new THREE.Group();
    bedGroup.position.set(bed.x, 0, bed.z);

    const soil = new THREE.Mesh(
      new THREE.BoxGeometry(18, 0.24, 13.5),
      new THREE.MeshStandardMaterial({ color: bed.soilCol, roughness: 0.92 })
    );
    soil.position.y = 0.12;
    soil.receiveShadow = true;
    bedGroup.add(soil);

    // Wooden farm border rails + crop label sign
    const borderMat = woodMat;
    [-6.9, 6.9].forEach((bz) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(18.4, 0.42, 0.24), borderMat);
      rail.position.set(0, 0.22, bz);
      bedGroup.add(rail);
    });

    const cropCluster = new THREE.Group();
    const fruitMat = new THREE.MeshStandardMaterial({ color: bed.cropCol, roughness: 0.5 });
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 5; c++) {
        const px = -6.8 + c * 3.4;
        const pz = -4.2 + r * 4.2;
        if (bed.shape === 'rice') {
          const sheaf = new THREE.Mesh(new THREE.ConeGeometry(0.68, 2.2, 6), fruitMat);
          sheaf.position.set(px, 1.15, pz);
          cropCluster.add(sheaf);
        } else if (bed.shape === 'pumpkin') {
          const pump = new THREE.Mesh(new THREE.SphereGeometry(0.88, 10, 8), fruitMat);
          pump.scale.set(1.15, 0.78, 1.15);
          pump.position.set(px, 0.72, pz);
          const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.45, 5), leafMat);
          stem.position.set(px, 1.38, pz);
          cropCluster.add(pump, stem);
        } else if (bed.shape === 'tomato' || bed.shape === 'cucumber') {
          const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 0), leafMat);
          bush.position.set(px, 1.05, pz);
          const fr = new THREE.Mesh(
            bed.shape === 'cucumber' ? new THREE.CapsuleGeometry(0.18, 0.55, 4, 6) : new THREE.SphereGeometry(0.28, 8, 6),
            fruitMat
          );
          fr.position.set(px + 0.45, 1.15, pz + 0.35);
          const fr2 = fr.clone();
          fr2.position.set(px - 0.38, 0.95, pz - 0.35);
          cropCluster.add(bush, fr, fr2);
        } else {
          // Carrots, White Radishes, Potatoes peeking vibrantly out of rich soil with leafy crowns!
          const root = new THREE.Mesh(
            bed.shape === 'potato' ? new THREE.SphereGeometry(0.45, 8, 6) : new THREE.ConeGeometry(0.32, 0.95, 7),
            fruitMat
          );
          if (bed.shape !== 'potato') root.rotation.x = Math.PI;
          root.position.set(px, 0.52, pz);
          const leaves = new THREE.Mesh(new THREE.ConeGeometry(0.58, 1.05, 5), leafMat);
          leaves.position.set(px, 1.18, pz);
          cropCluster.add(root, leaves);
        }
      }
    }
    bedGroup.add(cropCluster);

    const signTex = createRoomSignTexture(`${bed.icon} RUỘNG ${bed.name.toUpperCase()}`, 'Nhấn E để Thu Hoạch!', '#fde047');
    const sgF = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.1), new THREE.MeshBasicMaterial({ map: signTex }));
    sgF.position.set(bed.x > 0 ? -9.0 : 9.0, 1.9, 0);
    sgF.rotation.y = bed.x > 0 ? -Math.PI / 2 : Math.PI / 2;
    const sgPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.0, 6), woodMat);
    sgPost.position.set(bed.x > 0 ? -9.0 : 9.0, 1.0, 0);
    bedGroup.add(sgF, sgPost);

    cityGroup.add(bedGroup);
    const cropRef = { ...bed, mesh: cropCluster, regrowTimer: 0 };
    harvestableCrops.push(cropRef);
    districtInteractables.push({
      id: `harvest_${bed.id}`,
      label: `${bed.icon} Thu hoạch ${bed.name} (+${bed.price} Vàng khi bán tại Chợ)`,
      pos: new THREE.Vector3(bed.x, 0, bed.z),
      radius: 10.5,
      type: 'harvest_crop',
      cropRef
    });
  });

  // 16 Giant Spinning Anime Windmills overlooking the Outer Intercropped Farmland Belt!
  const sailMat = new THREE.MeshStandardMaterial({ color: 0xfaf0d7, roughness: 0.82, side: THREE.DoubleSide });
  for (let w = 0; w < 16; w++) {
    const a = (w / 16) * Math.PI * 2 + 0.19;
    const rad = 1060 + (w % 2) * 240;
    const wx = Math.cos(a) * rad;
    const wz = Math.sin(a) * rad;
    const mill = new THREE.Group();
    mill.position.set(wx, 0, wz);
    mill.rotation.y = -a + Math.PI / 2;
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 5.2, 22, 10), wallStoneMat);
    tower.position.y = 11;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(4.0, 5.8, 10), roofMats[0]);
    cap.position.y = 24.5;
    const rotor = new THREE.Group();
    rotor.position.set(0, 19.5, 3.6);
    for (let b = 0; b < 4; b++) {
      const blade = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 12.5), sailMat);
      blade.position.set(Math.cos((b * Math.PI) / 2) * 6.2, Math.sin((b * Math.PI) / 2) * 6.2, 0);
      blade.rotation.z = (b * Math.PI) / 2 + Math.PI / 2;
      rotor.add(blade);
    }
    mill.add(tower, cap, rotor);
    cityGroup.add(mill);
    windmills.push(rotor);
    colliders.push({ x: wx, z: wz, r: 5.5 });
  }

  // =========================================================================
  // 10. LUSH ANIME 3D TREES & 1,200 SWAYING PAINTERLY GRASS TUFTS / WILDFLOWERS!
  // =========================================================================
  const leafGreen = createLeafClusterTexture('green');
  const leafPink = createLeafClusterTexture('blossom');
  const grassTuftTex = createAnimeGrassTuftTexture();
  const grassTuftMat = new THREE.MeshStandardMaterial({
    map: grassTuftTex, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.85
  });

  // 1,200 Crossed 3D Anime Grass & Wildflower Tufts in Parks, Pastures & Outer Farmland Borders!
  const tuftGeo = new THREE.PlaneGeometry(1.65, 1.25);
  const tuftIM = new THREE.InstancedMesh(tuftGeo, grassTuftMat, 1200);
  for (let g = 0; g < 1200; g++) {
    let gx, gz;
    if (g < 350) {
      // Entertainment Sakura Park
      const a = rand() * Math.PI * 2;
      const r = 24 + rand() * 98;
      gx = 285 + Math.cos(a) * r;
      gz = 285 + Math.sin(a) * r;
    } else if (g < 700) {
      // Livestock Meadow Pastures
      const a = rand() * Math.PI * 2;
      const r = 16 + rand() * 115;
      gx = -285 + Math.cos(a) * r;
      gz = 285 + Math.sin(a) * r;
    } else {
      // Outer Agricultural Belt Borders
      const a = rand() * Math.PI * 2;
      const r = 935 + rand() * 640;
      gx = Math.cos(a) * r;
      gz = Math.sin(a) * r;
    }
    dummy.position.set(gx, 0.56, gz);
    dummy.rotation.set(0, rand() * Math.PI, 0);
    const sc = 0.8 + rand() * 0.7;
    dummy.scale.set(sc, sc, sc);
    dummy.updateMatrix();
    tuftIM.setMatrixAt(g, dummy.matrix);
  }
  cityGroup.add(tuftIM);

  // 260 Lush Anime Street, Sakura Festival & Farmland Trees
  const trunkIM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.45, 0.72, 6.2, 7), woodMat, 260);
  const greenCrownIM = new THREE.InstancedMesh(new THREE.PlaneGeometry(7.6, 7.6), new THREE.MeshStandardMaterial({ map: leafGreen, alphaTest: 0.32, side: THREE.DoubleSide }), 200);
  const pinkCrownIM = new THREE.InstancedMesh(new THREE.PlaneGeometry(7.8, 7.8), new THREE.MeshStandardMaterial({ map: leafPink, alphaTest: 0.32, side: THREE.DoubleSide }), 60);
  let gi = 0;
  let pi = 0;
  for (let t = 0; t < 260; t++) {
    let tx, tz;
    const isSakura = t < 60;
    if (isSakura) {
      const a = (t / 60) * Math.PI * 2;
      const r = 36 + (t % 5) * 18;
      tx = 285 + Math.cos(a) * r;
      tz = 285 + Math.sin(a) * r;
    } else {
      const a = ((t - 60) / 200) * Math.PI * 2 + (t % 3) * 0.1;
      const r = t < 150 ? 480 + (t % 4) * 105 : 950 + (t % 6) * 105;
      tx = Math.cos(a) * r;
      tz = Math.sin(a) * r;
    }
    dummy.position.set(tx, 3.1, tz);
    dummy.rotation.set(0, rand() * Math.PI, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    trunkIM.setMatrixAt(t, dummy.matrix);

    dummy.position.set(tx, 7.4, tz);
    if (isSakura && pi < 60) pinkCrownIM.setMatrixAt(pi++, dummy.matrix);
    else if (gi < 200) greenCrownIM.setMatrixAt(gi++, dummy.matrix);
  }
  cityGroup.add(trunkIM, greenCrownIM, pinkCrownIM);

  // =========================================================================
  // 11. GLOWING INTRA-CITY DISTRICT TELEPORT GATES (1 GATE IN EVERY DISTRICT!)
  // =========================================================================
  CAPITAL_DISTRICT_GATES.forEach((dg) => {
    const g = new THREE.Group();
    g.position.set(dg.pos.x, 0, dg.pos.z);
    const colHex = parseInt(dg.color.replace('#', '0x'));
    const portalMat = new THREE.MeshStandardMaterial({ color: colHex, emissive: colHex, emissiveIntensity: 1.4, transparent: true, opacity: 0.72, side: THREE.DoubleSide });

    const base = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.0, 0.36, 16), marbleMat);
    base.position.y = 0.18;
    [-1.8, 1.8].forEach((px) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 4.8, 10), marbleMat);
      p.position.set(px, 2.5, 0);
      g.add(p);
    });
    const arch = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.22, 8, 24, Math.PI), goldMat);
    arch.position.set(0, 4.8, 0);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1.65, 24), portalMat);
    disc.position.set(0, 3.0, 0);
    const signTex = createRoomSignTexture(`${dg.icon} CỔNG DỊCH CHUYỂN`, dg.name, dg.color);
    const signFront = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 1.25), new THREE.MeshBasicMaterial({ map: signTex }));
    signFront.position.set(0, 7.25, 0.04);
    const signBack = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 1.25), new THREE.MeshBasicMaterial({ map: signTex }));
    signBack.position.set(0, 7.25, -0.04);
    signBack.rotation.y = Math.PI;
    g.add(base, arch, disc, signFront, signBack);
    cityGroup.add(g);

    districtInteractables.push({
      id: `dist_gate_${dg.id}`,
      label: `⚡ Dịch chuyển nhanh giữa các Khu Thánh Đô (Tại: ${dg.name})`,
      pos: new THREE.Vector3(dg.pos.x, 0, dg.pos.z),
      radius: 5.2,
      type: 'district_gate',
      districtId: dg.id
    });
  });

  // =========================================================================
  // 11B. INTERACTIVE PUBLIC BENCHES IN PLAZA, SAKURA PARK & ACADEMY (Item 14: Ngồi ghế!)
  // =========================================================================
  const publicBenches = [
    { x: -12.5, z: 12.5, rotY: Math.PI * 0.25, name: 'Ghế Đá Quảng Trường Ngũ Hành' },
    { x: 12.5, z: 12.5, rotY: -Math.PI * 0.25, name: 'Ghế Đá Đài Phun Nước' },
    { x: 262, z: 265, rotY: Math.PI * 0.25, name: 'Ghế Gỗ Công Viên Hoa Anh Đào' },
    { x: -232, z: 14, rotY: -Math.PI / 2, name: 'Ghế Nghỉ Sân Học Viện' }
  ];
  publicBenches.forEach((bn, bi) => {
    const bg = new THREE.Group();
    bg.position.set(bn.x, 0, bn.z);
    bg.rotation.y = bn.rotY;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 0.72), woodMat);
    seat.position.y = 0.56;
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.65, 0.14), woodMat);
    back.position.set(0, 0.92, -0.32);
    [-1.1, 1.1].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.56, 0.68), marbleMat);
      leg.position.set(lx, 0.28, 0);
      bg.add(leg);
    });
    bg.add(seat, back);
    cityGroup.add(bg);
    districtInteractables.push({
      id: `bench_${bi}`,
      label: `🪑 Ngồi nghỉ trên ${bn.name}`,
      pos: new THREE.Vector3(bn.x, 0, bn.z),
      seatPos: new THREE.Vector3(bn.x, 0.56, bn.z),
      seatFacing: bn.rotY,
      radius: 3.8,
      type: 'sit_seat'
    });
  });

  // =========================================================================
  // 12. 56 DIVERSE CITIZENS WITH ROLES & DAILY HOUR-BASED ROUTINES (Item 12!)
  // =========================================================================
  const elemKeys = ['kim', 'moc', 'thuy', 'hoa', 'tho'];
  const roles = ['merchant', 'student', 'farmer', 'artisan', 'noble'];
  const routes = [
    { type: 'circle', cx: 0, cz: 0, r: 17, speed: 0.12 },
    { type: 'circle', cx: 0, cz: 0, r: 31, speed: -0.08 },
    { type: 'line', x1: 155, z1: -14, x2: 245, z2: -14, speed: 2.3 },
    { type: 'line', x1: 245, z1: 14, x2: 155, z2: 14, speed: 2.2 },
    { type: 'circle', cx: -245, cz: 8, r: 16, speed: 0.14 },
    { type: 'circle', cx: 285, cz: 285, r: 32, speed: 0.08 },
    { type: 'circle', cx: -285, cz: 285, r: 44, speed: 0.06 },
    { type: 'line', x1: -12, z1: -62, x2: 12, z2: -62, speed: 1.6 }
  ];

  const makeSchedule = (role, idx) => {
    const ang = (idx / 56) * Math.PI * 2;
    const homePos = new THREE.Vector3(Math.cos(ang) * 105, 0, Math.sin(ang) * 105);
    const marketPos = new THREE.Vector3(165 + (idx % 5) * 16, 0, -14 + (idx % 3) * 14);
    const acadPos = new THREE.Vector3(-245 + Math.cos(ang) * 15, 0, 8 + Math.sin(ang) * 15);
    const festPos = new THREE.Vector3(285 + Math.cos(ang) * 28, 0, 285 + Math.sin(ang) * 28);
    const plazaPos = new THREE.Vector3(Math.cos(ang) * 22, 0, Math.sin(ang) * 22);
    const farmPos = new THREE.Vector3((idx % 2 === 0 ? -18 : 18), 0, 965 + (idx % 4) * 14);
    if (role === 'merchant') return { work: marketPos, eat: marketPos.clone().add(new THREE.Vector3(0, 0, 10)), leisure: festPos, home: homePos };
    if (role === 'student') return { work: acadPos, eat: plazaPos, leisure: festPos, home: homePos };
    if (role === 'farmer') return { work: farmPos, eat: marketPos, leisure: plazaPos, home: homePos };
    if (role === 'guard') return { work: new THREE.Vector3(-10 + (idx % 4) * 6, 0, -62), eat: plazaPos, leisure: new THREE.Vector3(-8 + (idx % 4) * 5, 0, -60), home: new THREE.Vector3(-12 + (idx % 4) * 7, 0, -64) };
    return { work: plazaPos, eat: marketPos, leisure: festPos, home: homePos };
  };

  // 50 Citizens wearing ALL 50 unique Elemental Outfits (10 Kim + 10 Mộc + 10 Thủy + 10 Hỏa + 10 Thổ!)
  for (let idx = 0; idx < 50; idx++) {
    const elKey = elemKeys[idx % 5];
    const outfitIdx = Math.floor(idx / 5); // 0..9!
    const of = ELEMENT_OUTFITS[elKey][outfitIdx];
    const role = roles[idx % roles.length];
    const rig = buildDetailedAnimeCharacter({
      primaryColor: of.primary,
      accentColor: of.accent,
      capeColor: of.cape,
      trimColor: of.trim,
      hairColor: of.hair,
      eyeColor: of.eye,
      motif: of.motif,
      silhouette: of.silhouette,
      shoulder: of.shoulder,
      headgear: of.headgear,
      isFemale: of.isFemale,
      isHero: false
    });
    const route = routes[idx % 7];
    const phase = (idx / 50) * Math.PI * 2 + idx * 0.4;
    cityGroup.add(rig.group);
    citizens.push({
      rig,
      route,
      phase,
      walkT: phase * 3,
      role,
      outfitName: of.name,
      schedule: makeSchedule(role, idx),
      curPos: new THREE.Vector3(Math.cos(phase) * 24, 0, Math.sin(phase) * 24)
    });
  }

  // 4 Royal Palace Guards wearing Exclusive Royal Guard Armor + 2 Academy Scholars!
  [ROYAL_OUTFITS.guard, ROYAL_OUTFITS.guard, ROYAL_OUTFITS.herald, ROYAL_OUTFITS.guard, ACADEMY_OUTFITS[0], ACADEMY_OUTFITS[1]].forEach((of, k) => {
    const role = k < 4 ? 'guard' : 'student';
    const rig = buildDetailedAnimeCharacter({
      primaryColor: of.primary,
      accentColor: of.accent,
      capeColor: of.cape,
      trimColor: of.trim,
      hairColor: of.hair,
      eyeColor: of.eye,
      motif: of.motif,
      silhouette: of.silhouette,
      shoulder: of.shoulder,
      headgear: of.headgear,
      isLightTribe: !!of.isLightTribe,
      isFemale: of.isFemale,
      isHero: false
    });
    const route = k < 4 ? routes[7] : routes[4];
    cityGroup.add(rig.group);
    citizens.push({
      rig,
      route,
      phase: k * 1.4,
      walkT: k,
      role,
      outfitName: of.name,
      schedule: makeSchedule(role, 50 + k),
      curPos: new THREE.Vector3(0, 0, -62)
    });
  });

  return { cityGroup, colliders, barges, citizens, windmills, districtInteractables, streamingZones, harvestableCrops };
}

export function getCapitalDistrictName(x, z) {
  const r = Math.hypot(x, z);
  if (Math.hypot(x - 78, z + 34) < 22) return 'Tư Dinh Thánh Đô • Khu Biệt Phủ Nhân Vật Chính';
  if (z < -56 && z > -182 && Math.abs(x) < 88) return 'Khu Hoàng Gia • Hoàng Cung Quang Minh (20 Phòng)';
  if (r < 45) return 'Quảng Trường Quả Cầu Trung Tâm • Luminaria Plaza';
  if (r >= 45 && r <= 56) return 'Kênh Đào Nội Thành • Inner Canal';
  if (r > 925) return 'Khu Nông Nghiệp Xen Canh Ngoại Thành (1/3 Thánh Đô) • Farmlands';
  if (x > 125 && x < 290 && Math.abs(z) < 62) return 'Khu Chợ Đại Thương Mại (Cá • Nông Sản • Thịt)';
  if (x < -165 && x > -320 && Math.abs(z) < 76) return 'Khu Trường Học • Học Viện Nguyên Tố';
  if (Math.hypot(x - 285, z - 285) < 142) return 'Khu Giải Trí & Lễ Hội Hoa Anh Đào';
  if (Math.hypot(x + 285, z - 285) < 148) return 'Khu Chăn Nuôi & Thảo Nguyên Gia Súc';
  if (r >= 440 && r <= 468) return 'Đại Kênh Vành Đai • Outer Canal';
  return 'Khu Đô Thị Đa Bộ Tộc • Grand Luminaria Wards';
}
