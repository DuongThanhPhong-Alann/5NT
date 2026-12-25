import { compactDevice, pixelRatio, releaseObject, batchRigid } from './graphics/sceneTools.js';
import { HERO_EXCLUSIVE_OUTFITS } from './data/fashionCatalog.js';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ELEMENTS, ELEMENT_ORDER } from './data/loreData.js';
import { buildDetailedAnimeCharacter, buildDetailedWeapon3D } from './world/heroBuilder.js';
import { buildLightThroneSanctuary } from './world/palaceBuilder.js';
import { spawnBespokeSkillVFX, SKILL_SHOWCASE_META } from './world/skillVFX.js';

const params = new URLSearchParams(window.location.search);
let mode = params.get('mode') || 'skill_sheet'; // 'character' | 'weapon' | 'skill_sheet' | 'skill'
let elemId = params.get('el') || 'kim';
let skillIdx = Math.max(0, Math.min(4, Number(params.get('idx') || 0)));
const isCapture = params.get('capture') === '1';

const canvas = document.getElementById('studio-canvas');
const overlayRoot = document.getElementById('overlay-root');
const interactiveBar = document.getElementById('interactive-bar');
if (isCapture) interactiveBar.classList.add('hidden');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: !compactDevice,
  preserveDrawingBuffer: isCapture,
  powerPreference: compactDevice ? 'default' : 'high-performance'
});
renderer.setPixelRatio(pixelRatio(compactDevice ? 'low' : 'high'));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = !compactDevice;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setScissorTest(true);

// Studio PBR IBL Environment so gold, obsidian blades & crystal weapons gleam realistically!
const pmrem = new THREE.PMREMGenerator(renderer);
const room = new RoomEnvironment();
const studioEnvTex = pmrem.fromScene(room, 0.04, 0.1, 100, { size: compactDevice ? 64 : 128 }).texture;
room.dispose();
pmrem.dispose();

const ELEMENT_PALETTE_BG = {
  kim: { bg: 0x171410, floor: 0x262119, grid: 0x8f6b24, rim: 0xffda6b },
  moc: { bg: 0x0d1a14, floor: 0x15281e, grid: 0x229954, rim: 0x86efac },
  thuy: { bg: 0x0a1626, floor: 0x10243d, grid: 0x1d78c2, rim: 0x7dd3fc },
  hoa: { bg: 0x1c0f0e, floor: 0x2b1614, grid: 0xc23b1d, rim: 0xff9f43 },
  tho: { bg: 0x1c150e, floor: 0x2c2015, grid: 0xa66b2e, rim: 0xf5c06b }
};

function createStudioScene(el, { showArena = true, floorY = 0, radius = 26 } = {}) {
  const pal = ELEMENT_PALETTE_BG[el.id] || ELEMENT_PALETTE_BG.kim;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(pal.bg);
  scene.environment = studioEnvTex;
  scene.environmentIntensity = 0.72;
  scene.fog = new THREE.FogExp2(pal.bg, showArena ? 0.014 : 0.02);

  // Clean 3-point studio lighting + elemental rim light
  const hemi = new THREE.HemisphereLight(0xf6f8ff, pal.floor, 1.15);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.2);
  keyLight.position.set(10, 16, 12);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 48;
  keyLight.shadow.camera.left = -16;
  keyLight.shadow.camera.right = 16;
  keyLight.shadow.camera.top = 16;
  keyLight.shadow.camera.bottom = -16;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(pal.rim, 1.65);
  rimLight.position.set(-10, 8, -12);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(el.colorHex, 1.4, 28);
  fillLight.position.set(0, 4.5, 4);
  scene.add(fillLight);

  if (showArena) {
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(radius, 64),
      new THREE.MeshStandardMaterial({ color: pal.floor, roughness: 0.78, metalness: 0.12 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = floorY;
    floor.receiveShadow = true;
    scene.add(floor);

    const grid = new THREE.GridHelper(radius * 1.5, 24, pal.grid, pal.floor + 0x111111);
    grid.position.y = floorY + 0.015;
    grid.material.transparent = true;
    grid.material.opacity = 0.28;
    scene.add(grid);

    // Subtle glowing pedestal ring
    const ped = new THREE.Mesh(
      new THREE.RingGeometry(1.45, 1.62, 48),
      new THREE.MeshBasicMaterial({ color: el.colorHex, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
    );
    ped.rotation.x = -Math.PI / 2;
    ped.position.y = floorY + 0.025;
    scene.add(ped);
  }
  return scene;
}

function buildHeroWithWeapon(el, pose = 'idle') {
  const isFemale = el.primaryGender === 'Nữ';
  const outfit = HERO_EXCLUSIVE_OUTFITS[el.id];
  const rig = buildDetailedAnimeCharacter({
    primaryColor: outfit.primary,
    accentColor: outfit.accent,
    capeColor: outfit.cape,
    trimColor: outfit.trim,
    hairColor: outfit.hair ?? el.hairColor,
    eyeColor: outfit.eye ?? el.eyeColor,
    silhouette: outfit.silhouette,
    motif: outfit.motif,
    shoulder: outfit.shoulder,
    headgear: outfit.headgear,
    showStone: true,
    separateClothes: true,
    skinTone: el.skinTone,
    isFemale,
    elementHexStr: el.color
  });
  const weapon = buildDetailedWeapon3D(el);
  weapon.position.fromArray(rig.rightArm.userData.grip);
  weapon.rotation.set(el.id === 'kim' ? 1.88 : 0.46, 0.18, -0.32);
  rig.rightArm.add(weapon);

  // Expressive action poses for renders!
  if (pose === 'heroic') {
    rig.rightArm.rotation.x = -0.68;
    rig.rightArm.rotation.z = -0.22;
    rig.leftArm.rotation.x = 0.28;
    rig.leftArm.rotation.z = 0.18;
    rig.leftLeg.rotation.x = -0.15;
    rig.rightLeg.rotation.x = 0.18;
  } else if (pose === 'slash') {
    rig.rightArm.rotation.x = -1.65;
    rig.rightArm.rotation.z = -0.55;
    rig.leftArm.rotation.x = 0.5;
    rig.group.rotation.x = 0.16;
  } else if (pose === 'slam') {
    rig.rightArm.rotation.x = -2.25;
    rig.leftArm.rotation.x = -1.95;
    rig.group.rotation.x = 0.12;
  } else if (pose === 'channel') {
    rig.rightArm.rotation.x = -2.0;
    rig.leftArm.rotation.x = -1.85;
    rig.rightArm.rotation.z = -0.45;
    rig.leftArm.rotation.z = 0.45;
  } else if (pose === 'snipe') {
    rig.leftArm.rotation.x = -1.55;
    rig.rightArm.rotation.x = -1.48;
    rig.rightArm.rotation.z = -0.58;
  } else if (pose === 'dash') {
    rig.group.rotation.x = 0.26;
    rig.rightArm.rotation.x = 0.85;
    rig.leftArm.rotation.x = -0.75;
  }
  return rig;
}

// Active viewport descriptors rebuilt whenever mode/element changes
let viewports = [];


function computeLayoutRects(W, H, countMode) {
  const isPhone = W < 780;
  const topH = isPhone ? 56 : 68;
  const botPad = isCapture ? 14 : isPhone ? 58 : 76;
  const pad = isPhone ? 8 : 14;
  const usableH = H - topH - pad - botPad;
  const usableW = W - pad * 2;

  if (countMode === 'quad') {
    const gap = isPhone ? 8 : 12;
    if (isPhone) {
      // Clean 2x2 grid on portrait mobile phones!
      const cw = (usableW - gap) / 2;
      const ch = (usableH - gap) / 2;
      return [
        { x: pad, y: topH + pad, w: cw, h: ch },
        { x: pad + cw + gap, y: topH + pad, w: cw, h: ch },
        { x: pad, y: topH + pad + ch + gap, w: cw, h: ch },
        { x: pad + cw + gap, y: topH + pad + ch + gap, w: cw, h: ch }
      ];
    }
    // 4 vertical columns side-by-side on desktop/landscape
    const colW = (usableW - gap * 3) / 4;
    return [0, 1, 2, 3].map((i) => ({
      x: pad + i * (colW + gap),
      y: topH + pad,
      w: colW,
      h: usableH
    }));
  }
  if (countMode === 'five_skills') {
    const gap = isPhone ? 7 : 12;
    if (isPhone) {
      // Mobile portrait: 2 + 2 + 1 full-width Ultimate row!
      const rowH = Math.floor((usableH - gap * 2) / 3);
      const halfW = (usableW - gap) / 2;
      return [
        { x: pad, y: topH + pad, w: halfW, h: rowH },
        { x: pad + halfW + gap, y: topH + pad, w: halfW, h: rowH },
        { x: pad, y: topH + pad + rowH + gap, w: halfW, h: rowH },
        { x: pad + halfW + gap, y: topH + pad + rowH + gap, w: halfW, h: rowH },
        { x: pad, y: topH + pad + (rowH + gap) * 2, w: usableW, h: usableH - (rowH + gap) * 2 }
      ];
    }
    const topRowH = Math.floor(usableH * 0.47);
    const botRowH = usableH - topRowH - gap;
    const topW = (usableW - gap * 2) / 3;
    const botW = (usableW - gap) / 2;
    return [
      { x: pad, y: topH + pad, w: topW, h: topRowH },
      { x: pad + topW + gap, y: topH + pad, w: topW, h: topRowH },
      { x: pad + (topW + gap) * 2, y: topH + pad, w: topW, h: topRowH },
      { x: pad, y: topH + pad + topRowH + gap, w: botW, h: botRowH },
      { x: pad + botW + gap, y: topH + pad + topRowH + gap, w: botW, h: botRowH }
    ];
  }
  return [{ x: pad, y: topH + pad, w: usableW, h: usableH }];
}

function stepVFXTo(vfxList, targetSeconds) {
  const dt = 1 / 60;
  let elapsed = 0;
  while (elapsed < targetSeconds) {
    const step = Math.min(dt, targetSeconds - elapsed);
    for (const fx of vfxList) {
      fx.age += step;
      if (fx.age <= fx.maxAge) fx.update(step, fx.age, fx.maxAge);
    }
    elapsed += step;
  }
}

function getPoseForSkill(skType) {
  const map = {
    crossSlash: 'slash', blinkDash: 'dash', flyingSwords: 'channel', colossalCleave: 'slam', motherstoneJudgment: 'slam',
    bloomSeed: 'channel', thornWall: 'channel', healingSanctuary: 'channel', ancientRoots: 'slam', worldTreeGenesis: 'channel',
    tripleHydroLance: 'slash', tidalSurf: 'dash', twinWaterDragons: 'slash', geyserPlunge: 'channel', leviathanTsunami: 'channel',
    solarSpiralShot: 'snipe', phoenixBackflip: 'dash', solarRailbeam: 'snipe', phoenixSwoop: 'snipe', fiveVolcanoes: 'channel',
    fissureSmash: 'slam', meteorLeapSlam: 'slam', sandstoneBastion: 'slam', quicksandFists: 'channel', titanHammerDrop: 'slam'
  };
  return map[skType] || 'heroic';
}

// Reuse the arena, character and camera on replay. Only transient spell geometry expires.
function addSkillViewport(el, i, rect, sheet) {
  const skill = el.skills[i], meta = SKILL_SHOWCASE_META[el.id][i];
  const scene = createStudioScene(el,{showArena:true,radius:sheet ? 26 : 28});
  const rig = buildHeroWithWeapon(el,getPoseForSkill(skill.type));
  scene.add(rig.group);
  const cam = new THREE.PerspectiveCamera(sheet ? 44 : 42,rect.w/rect.h,0.1,160);
  cam.position.set(...meta.cam);
  cam.lookAt(...meta.target);
  const vfxList = [];
  let elapsed, duration;
  function pose() {
    const u = s => Math.min(1,elapsed/s);
    if (skill.type === 'blinkDash') rig.group.position.z = 10*u(0.19);
    if (skill.type === 'tidalSurf') rig.group.position.set(0,1.2*Math.sin(Math.PI*u(0.95)),11*u(0.81));
    if (skill.type === 'geyserPlunge') rig.group.position.y = Math.max(0,15.6*elapsed-13*elapsed*elapsed);
    if (skill.type === 'phoenixBackflip') {
      const t = u(0.54);
      rig.group.position.set(0,1.9*Math.sin(t*Math.PI),-7*t);
      rig.group.rotation.x = -Math.PI*2*t;
    }
    if (skill.type === 'meteorLeapSlam') rig.group.position.set(0,1.72*Math.sin(u(0.69)*Math.PI),5.2*u(0.69));
    if (!isCapture && skill.type === 'phoenixSwoop') {
      const t = u(2.45);
      const offset = 3.5+18.5*t;
      const zoom = Math.max(1,1.16/cam.aspect);
      cam.position.set((7.9+3*t)*zoom,3.1+4.7*zoom,offset+10.8*zoom);
      cam.lookAt(1.1*Math.sin(t*Math.PI*2),2.8,offset-0.4);
    }
  }
  function replay() {
    for (const fx of vfxList) releaseObject(fx.mesh);
    vfxList.length=0;
    spawnBespokeSkillVFX({scene,vfxEffects:vfxList,element:el,skillIdx:i,playerPos:new THREE.Vector3(),playerFacing:0});
    duration = Math.max(...vfxList.map(fx=>fx.maxAge));
    elapsed = isCapture ? meta.peakTime : 0.02;
    stepVFXTo(vfxList,elapsed);
    for (const fx of vfxList) if (fx.age>=fx.maxAge) fx.mesh.visible=false;
    pose();
  }
  function advance(dt) {
    elapsed += dt;
    if (elapsed > duration+0.38) return replay();
    for (const fx of vfxList) {
      fx.age+=dt;
      if (fx.age>=fx.maxAge) fx.mesh.visible=false;
      else fx.update(dt,fx.age,fx.maxAge);
    }
    pose();
  }
  replay();
  viewports.push({rect,scene,camera:cam,advance,replay});
  const panel=appendPanelOverlay(rect,el.color,skill.key,skill.name,skill.desc);
  if (!isCapture) {
    panel.style.pointerEvents='auto';
    panel.style.cursor='pointer';
    panel.tabIndex=0;
    panel.setAttribute('role','button');
    panel.title = (sheet ? 'Xem riêng ' : 'Diễn lại ') + skill.name;
    panel.setAttribute('aria-label',panel.title);
    panel.onclick=()=>{
      if (!sheet) return replay();
      skillIdx=i;
      mode='skill';
      rebuildStudio();
    };
    panel.onkeydown=e=>{
      if (e.key==='Enter'||e.key===' ') {
        e.preventDefault();
        panel.click();
      }
    };
  }
}

function rebuildStudio() {
  const W = window.innerWidth;
  const H = window.innerHeight;
  renderer.setDrawingBufferSize(W, H, pixelRatio(compactDevice ? 'low' : 'high'));

  const el = ELEMENTS[elemId] || ELEMENTS.kim;
  for (const vp of viewports) {
    vp.scene.traverse(obj => obj.shadow?.dispose());
    releaseObject(vp.scene);
  }
  viewports = [];
  overlayRoot.innerHTML = '';

  const headerTitleMap = {
    character: `Render 3D Đa Góc Độ Nhân Vật — ${el.name} (${el.title})`,
    weapon: `Render 3D Đa Góc Độ Vũ Khí — ${el.weapons[4].name}`,
    skill_sheet: `Trọn Bộ 5 Chiêu Thức Độc Bản — ${el.name} (${el.kingdom.shortName})`,
    palace: `Cung Điện Hoàng Gia Quang Minh — Thánh Đô Nguyên Tố (Luminaria Sanctum)`,
    skill: `Render Chiêu [${el.skills[skillIdx].key}] ${el.skills[skillIdx].name} — ${el.name}`
  };

  const header = document.createElement('div');
  header.className = 'sheet-header';
  header.innerHTML = `
    <div class="sheet-title-wrap">
      <span class="elem-pill" style="--c:${el.color}">${el.name}</span>
      <div>
        <div class="sheet-title">${headerTitleMap[mode]}</div>
        <div class="sheet-sub">${el.kingdom.name} • Vũ khí: ${el.weaponType} • Đá ${el.stoneColorName}</div>
      </div>
    </div>
    <div class="sheet-sub">Ngũ Hành Khởi Nguyên • 3D Render Studio</div>
  `;
  overlayRoot.appendChild(header);

  if (mode === 'character') {
    const rects = computeLayoutRects(W, H, 'quad');
    const angles = [
      { key: '0°', name: 'Chính Diện (Front)', desc: 'Quan sát trực diện trang phục, giáp ngực, khuôn mặt & tỷ lệ thân', cam: [0, 1.25, 4.75], pose: 'idle' },
      { key: '90°', name: 'Góc Nghiêng (Side Profile)', desc: 'Độ dày cầu vai, tóc, áo choàng & đường nét vũ khí bên hông', cam: [4.75, 1.25, 0], pose: 'idle' },
      { key: '180°', name: 'Mặt Sau (Back View)', desc: 'Chi tiết áo choàng, đuôi tóc, thắt lưng & giáp lưng', cam: [0, 1.25, -4.75], pose: 'idle' },
      { key: '3/4', name: 'Tư Thế Chiến Đấu 3/4', desc: 'Phối cảnh anh hùng cầm Thần Khí sẵn sàng tung chiêu', cam: [3.2, 1.45, 3.65], pose: 'heroic' }
    ];
    angles.forEach((a, i) => {
      const scene = createStudioScene(el, { showArena: true, radius: 7 });
      const rig = buildHeroWithWeapon(el, a.pose);
      scene.add(rig.group);
      const cam = new THREE.PerspectiveCamera(34, rects[i].w / rects[i].h, 0.1, 100);
      cam.position.set(...a.cam);
      cam.lookAt(0, 1.1, 0);
      viewports.push({ rect: rects[i], scene, camera: cam, spinObj: null });
      appendPanelOverlay(rects[i], el.color, a.key, a.name, a.desc);
    });
  } else if (mode === 'weapon') {
    const rects = computeLayoutRects(W, H, 'quad');
    const angles = [
      { key: 'FRONT', name: 'Mặt Chính Diện', desc: 'Hình dáng tổng thể lưỡi, thân cán và ổ khảm Đá Nguyên Tố', rotY: 0, rotZ: 0, cam: [0, 1.0, 4.0] },
      { key: 'SIDE', name: 'Cạnh Bên 90°', desc: 'Độ dày sống vũ khí, mặt cắt ngang & độ nổi chạm khắc', rotY: Math.PI / 2, rotZ: 0, cam: [0, 1.0, 4.0] },
      { key: 'BACK', name: 'Mặt Sau', desc: 'Họa tiết mặt lưng đối xứng & khóa giữ bảo thạch', rotY: Math.PI, rotZ: 0, cam: [0, 1.0, 4.0] },
      { key: '3/4', name: 'Phối Cảnh Cận Cảnh 3/4', desc: 'Ánh kim PBR, hiệu ứng phát sáng Đá ' + el.stoneColorName, rotY: 0.62, rotZ: -0.22, cam: [0.25, 1.08, 3.55] }
    ];
    angles.forEach((a, i) => {
      const scene = createStudioScene(el, { showArena: true, floorY: -0.55, radius: 6 });
      const holder = new THREE.Group();
      const wMesh = buildDetailedWeapon3D(el);
      // Center bounding box neatly inside viewport
      const box = new THREE.Box3().setFromObject(wMesh);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z, 0.5);
      const normScale = 2.15 / maxDim;
      wMesh.position.sub(center);
      holder.add(wMesh);
      holder.scale.setScalar(normScale);
      holder.position.y = 0.95;
      holder.rotation.set(0, a.rotY, a.rotZ);
      scene.add(holder);

      const cam = new THREE.PerspectiveCamera(36, rects[i].w / rects[i].h, 0.1, 80);
      cam.position.set(...a.cam);
      cam.lookAt(0, 0.95, 0);
      viewports.push({ rect: rects[i], scene, camera: cam, spinObj: !isCapture && i === 3 ? holder : null });
      appendPanelOverlay(rects[i], el.color, a.key, a.name, a.desc);
    });
  } else if (mode === 'skill_sheet') {
    const rects = computeLayoutRects(W, H, 'five_skills');
    el.skills.forEach((_,i)=>addSkillViewport(el,i,rects[i],true));
  } else if (mode === 'palace') {
    const rects = computeLayoutRects(W, H, 'single');
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x5da0de);
    scene.environment = studioEnvTex;
    scene.environmentIntensity = 0.32;
    scene.fog = new THREE.FogExp2(0xbad8f2, 0.0028);
    scene.add(new THREE.HemisphereLight(0xd9ecff, 0x7b6d54, 1.15));
    const sun = new THREE.DirectionalLight(0xfff1d4, 2.2);
    sun.position.set(55, 78, 62);
    sun.castShadow = true;
    scene.add(sun);
    const ground = new THREE.Mesh(
      new THREE.CylinderGeometry(130, 130, 1, 64),
      new THREE.MeshStandardMaterial({ color: 0xd6cbb8, roughness: 0.62 })
    );
    ground.position.y = -0.5;
    scene.add(ground);
    const { palace } = buildLightThroneSanctuary();
    scene.add(batchRigid(palace));
    const cam = new THREE.PerspectiveCamera(44, rects[0].w / rects[0].h, 0.5, 420);
    const distance = Math.max(147, 206 / cam.aspect);
    cam.far = distance + 250;
    cam.updateProjectionMatrix();
    cam.position.set(distance * 0.28, 25 + distance * 0.21, distance);
    cam.lookAt(0, 21, 8);
    viewports.push({ rect: rects[0], scene, camera: cam });
    appendPanelOverlay(rects[0], '#f5c542', 'PALACE', 'Cung Điện Hoàng Gia Quang Minh', 'Đại Điện Ngai Vàng 6 Cánh, 2 Cánh Hoàng Cung, 4 Tháp Chuông & Thác Nước Hai Bên Cầu Thang');
  } else {
    addSkillViewport(el,skillIdx,computeLayoutRects(W,H,'single')[0],false);
  }

  renderAllViewports();
  renderInteractiveBar();
}

function appendPanelOverlay(rect, color, badgeKey, title, desc) {
  const el = document.createElement('div');
  el.className = 'panel-frame';
  el.style.cssText = `left:${rect.x}px; top:${rect.y}px; width:${rect.w}px; height:${rect.h}px; --c:${color};`;
  el.innerHTML = `
    <div class="panel-badge"><span class="panel-key">${badgeKey}</span><span>${title}</span></div>
    <div class="panel-footer">
      <div class="panel-name">${title}</div>
      <div class="panel-desc">${desc}</div>
    </div>
  `;
  overlayRoot.appendChild(el);
  return el;
}

function renderAllViewports() {
  const W = window.innerWidth;
  const H = window.innerHeight;
  renderer.setScissorTest(false);
  renderer.setClearColor(0x0b0f18, 1);
  renderer.clear();
  renderer.setScissorTest(true);

  for (const vp of viewports) {
    const { x, y, w, h } = vp.rect;
    // WebGL viewport Y is measured from bottom-left!
    const glY = H - y - h;
    renderer.setViewport(x, glY, w, h);
    renderer.setScissor(x, glY, w, h);
    renderer.render(vp.scene, vp.camera);
  }
}

function renderInteractiveBar() {
  if (isCapture) return;
  const el = ELEMENTS[elemId];
  const modeButtons = [
    { id: 'skill_sheet', label: '⚡ 5 Chiêu Thức' },
    { id: 'character', label: '🧍 4 Góc Nhân Vật 3D' },
    { id: 'weapon', label: '⚔ 4 Góc Vũ Khí 3D' },
    { id: 'palace', label: '🏰 Cung Điện Thánh Đô' }
  ];
  interactiveBar.innerHTML = `
    ${ELEMENT_ORDER.map((id) => `<button class="ib-btn ${id === elemId ? 'active' : ''}" style="--c:${ELEMENTS[id].color}" data-el="${id}">${ELEMENTS[id].name}</button>`).join('')}
    <span class="ib-sep"></span>
    ${modeButtons.map((m) => `<button class="ib-btn ${m.id === mode ? 'active' : ''}" style="--c:${el.color}" data-mode="${m.id}">${m.label}</button>`).join('')}
    <span class="ib-sep"></span>
    <button class="ib-btn" id="btn-replay-vfx">↻ Diễn lại chiêu</button>
    <a class="ib-btn" href="/" style="text-decoration:none;">← Về Game 3D</a>
  `;
  interactiveBar.querySelectorAll('[data-el]').forEach((b) => {
    b.addEventListener('click', () => { elemId = b.dataset.el; rebuildStudio(); });
  });
  interactiveBar.querySelectorAll('[data-mode]').forEach((b) => {
    b.addEventListener('click', () => { mode = b.dataset.mode; rebuildStudio(); });
  });
  const replay = document.getElementById('btn-replay-vfx');
  replay.hidden = !viewports.some(vp=>vp.replay);
  replay.onclick = () => viewports.forEach(vp=>vp.replay?.());
}

window.addEventListener('resize', () => rebuildStudio());
rebuildStudio();

// Smooth live animation loop when browsing interactively (frozen at peak frame in capture mode!)
if (!isCapture) {
  let lastT = performance.now();
  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    for (const vp of viewports) {
      vp.advance?.(dt);
      if (vp.spinObj) vp.spinObj.rotation.y += dt * 0.7;
    }
    renderAllViewports();
  }
  requestAnimationFrame(loop);
} else {
  // Signal readiness cleanly for headless capture
  window.__STUDIO_READY__ = true;
}
