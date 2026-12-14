import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

import { ELEMENTS, ELEMENT_ORDER, CAPITAL_NPCS, SUB_ELEMENTS, DARK_VILLAINS } from '../data/loreData.js';
import { soundEngine } from '../audio/soundEngine.js';
import {
  createMarblePBR,
  createGrassGroundTexture,
  createGlowSpriteTexture,
  loadExtractedElementalStoneTextures
} from '../graphics/textures.js';
import { buildDetailedAnimeCharacter, buildDetailedWeapon3D } from '../world/heroBuilder.js';
import { buildLightThroneSanctuary } from '../world/palaceBuilder.js';
import { buildHeroHouse } from '../world/houseBuilder.js';
import { WorldPhysics3D } from '../world/physics3D.js';
import {
  buildRealisticTree,
  buildDesertPalmTree,
  buildRealisticMountainHorizon
} from '../world/natureBuilder.js';
import {
  buildSprawlingCapitalCity,
  getCapitalDistrictName
} from '../world/cityBuilder.js';
import { buildElementalKingdom } from '../world/kingdomsBuilder.js';
import { spawnBespokeSkillVFX } from '../world/skillVFX.js';

// Animated Realistic Daylight Sky & Volumetric Clouds GLSL Shader (Dynamically tintable per Kingdom!)
function createDaylightSkyShader() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0.32, 0.42, -0.84).normalize() },
      uZenith: { value: new THREE.Color(0x1f5cb8) },
      uMid: { value: new THREE.Color(0x5c9ed9) },
      uHorizon: { value: new THREE.Color(0xdbc9ad) }
    },
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vWorldDir);
        float h = clamp(d.y, 0.0, 1.0);

        vec3 sky = mix(uHorizon, uMid, smoothstep(0.0, 0.30, h));
        sky = mix(sky, uZenith, smoothstep(0.24, 0.85, h));

        float sunAmt = max(dot(d, uSunDir), 0.0);
        sky += vec3(0.95, 0.84, 0.64) * pow(sunAmt, 10.0) * 0.22;
        sky += vec3(1.0, 0.96, 0.86) * pow(sunAmt, 220.0) * 0.55;

        if (d.y > 0.03) {
          vec2 uv = d.xz / (d.y + 0.24) * 1.6 + vec2(uTime * 0.012, uTime * 0.006);
          float cl = fbm(uv);
          float mask = smoothstep(0.50, 0.80, cl) * smoothstep(0.03, 0.24, d.y);
          vec3 cloudCol = mix(vec3(0.84, 0.88, 0.94), uHorizon * 1.05, pow(sunAmt, 2.5));
          sky = mix(sky, cloudCol, mask * 0.58);
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `,
    side: THREE.BackSide,
    depthWrite: false
  });
}

// Animated Shimmering Caustic Water Shader for Central Fountain & Ocean Shrine Pool
function createAnimatedWaterShader(deepHex = 0x0b6399, brightHex = 0x67e8f9) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(deepHex) },
      uBright: { value: new THREE.Color(brightHex) }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uDeep;
      uniform vec3 uBright;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float dist = length(p);
        float ripple1 = sin(dist * 18.0 - uTime * 3.4) * 0.5 + 0.5;
        float ripple2 = sin(p.x * 16.0 + uTime * 2.2) * cos(p.y * 16.0 - uTime * 1.9) * 0.5 + 0.5;
        float caustic = pow(ripple1 * 0.55 + ripple2 * 0.45, 2.2);

        vec3 col = mix(uDeep, uBright, 0.35 + caustic * 0.55);
        // Sparkling sunlit water foam glints
        float foam = smoothstep(0.84, 0.98, caustic) + smoothstep(0.88, 1.0, dist) * 0.55;
        col += vec3(0.92, 0.98, 1.0) * foam * 0.65;
        gl_FragColor = vec4(col, 0.92);
      }
    `,
    transparent: true
  });
}

// Swirling GLSL Elemental Portal Vortex Shader
function createPortalVortexShader(colorHex) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(colorHex) }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float ang = atan(p.y, p.x);
        float swirl = sin(ang * 5.0 + r * 11.0 - uTime * 4.5) * 0.5 + 0.5;
        float swirl2 = cos(ang * 3.0 - r * 7.0 + uTime * 3.1) * 0.5 + 0.5;
        float energy = smoothstep(1.0, 0.15, r) * (0.45 + 0.55 * (swirl * 0.65 + swirl2 * 0.35));
        vec3 col = mix(uColor * 0.85, vec3(1.0, 0.98, 0.94), pow(1.0 - r, 2.4) * 0.85 + swirl * 0.25);
        float rim = smoothstep(0.75, 0.98, r) * smoothstep(1.0, 0.94, r);
        col += uColor * rim * 2.2;
        gl_FragColor = vec4(col * 1.4, clamp(energy + rim, 0.0, 0.95));
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  });
}

export class HolyCapital3DScene {
  constructor({ onChangeHero, onReplayIntro }) {
    this.onChangeHero = onChangeHero;
    this.onReplayIntro = onReplayIntro;

    this.mountEl = document.getElementById('world-3d-mount');
    this.bannerEl = document.getElementById('location-banner');
    this.minimapCanvas = document.getElementById('minimap-canvas');
    this.minimapCtx = this.minimapCanvas.getContext('2d');
    this.minimapLabelEl = document.querySelector('.minimap-label');
    this.questTitleEl = document.getElementById('quest-title');
    this.questStepsEl = document.getElementById('quest-steps');
    this.interactPromptEl = document.getElementById('interact-prompt');
    this.interactLabelEl = document.getElementById('interact-label');
    this.toastEl = document.getElementById('world-toast');
    this.roomBadgeEl = document.getElementById('room-indicator-badge');

    this.hudAvatarImg = document.getElementById('hud-avatar-img');
    this.hudAvatarRing = document.getElementById('hud-avatar-ring');
    this.hudHeroName = document.getElementById('hud-hero-name');
    this.hudHeroElem = document.getElementById('hud-hero-elem');
    this.hudWeaponName = document.getElementById('hud-weapon-name');
    this.hudEnergyFill = document.getElementById('hud-energy-fill');
    this.skillDockEl = document.getElementById('skill-dock');

    this.dialogueModal = document.getElementById('dialogue-modal');
    this.dialoguePortraitWrap = document.getElementById('dialogue-portrait-wrap');
    this.dialoguePortraitImg = document.getElementById('dialogue-portrait-img');
    this.dialoguePortraitTag = document.getElementById('dialogue-portrait-tag');
    this.dialogueSpeaker = document.getElementById('dialogue-speaker');
    this.dialogueRole = document.getElementById('dialogue-role');
    this.dialogueText = document.getElementById('dialogue-text');
    this.dialogueActions = document.getElementById('dialogue-actions');

    this.codexModal = document.getElementById('codex-modal');
    this.codexBody = document.getElementById('codex-body');
    this.worldMapModal = document.getElementById('worldmap-modal');
    this.worldMapBody = document.getElementById('worldmap-body');
    this.btnSpeedStride = document.getElementById('btn-speed-stride');
    this.btnMobileDash = document.getElementById('btn-mobile-dash');
    this.btnMobileJump = document.getElementById('btn-mobile-jump');
    this.btnToggleQuest = document.getElementById('btn-toggle-quest');
    this.questBoxEl = document.getElementById('quest-box');
    this.minimapShellEl = document.getElementById('minimap-shell');
    this.joystickZone = document.getElementById('mobile-joystick-zone');
    this.joystickBase = document.getElementById('joystick-base');
    this.joystickKnob = document.getElementById('joystick-knob');
    this.curtainEl = document.getElementById('transition-curtain');

    this.hero = null;
    this.running = false;
    this.rafId = null;
    this.clock = new THREE.Clock();
    this.extractedStoneTextures = [];

    // Multi-Region Open-World State ('capital' | 'kim' | 'moc' | 'thuy' | 'hoa' | 'tho')
    this.currentRegion = 'capital';
    this.capitalRoot = new THREE.Group();
    this.activeKingdom = null;
    this.speedStride = false;
    this.ateMiracleFruit = false;
    this.portalCooldown = 0;
    this.capitalWindmills = [];
    this.sharedWaterMat = null;

    // True 3D Gravity, Solid Wall/Floor/Stair/Basement Physics & Named Room Engine!
    this.physics = new WorldPhysics3D();
    this.palaceOrigin = new THREE.Vector3(0, 0, -122);
    this.capitalHouseOrigin = new THREE.Vector3(78, 0, -34);
    this.capitalPalacePhysics = null;
    this.capitalHousePhysics = null;
    this.capitalHouseGroup = null;
    this.capitalHouseAnimRefs = [];
    this.capitalHouseEntrance = new THREE.Vector3(76.4, 0, -22.5);
    this.lastRoomKey = '';

    // Camera & controls state (Multi-touch aware!)
    this.keys = {};
    this.joyVec = { x: 0, z: 0 };
    this.joySprint = false;
    this.joyPointerId = null;
    this.joyOrigin = { x: 0, y: 0 };
    this.camPointerId = null;
    this.activeTouches = new Map();
    this.lastPinchDist = 0;
    this.camYaw = 0;
    this.camPitch = 0.24;
    this.camDist = 8.4;
    this.isDragging = false;
    this.dragMoved = false;
    this.lastPointer = { x: 0, y: 0 };
    this.introPanTimer = 0;

    // Player physics
    this.playerPos = new THREE.Vector3(0, 0, 21);
    this.playerVelY = 0;
    this.playerFacing = Math.PI;
    this.isGrounded = true;
    this.walkCycle = 0;
    this.attackAnim = 0;
    this.cooldowns = [0, 0, 0, 0, 0];

    // World object refs
    this.interactables = [];
    this.nearestInteractable = null;
    this.animatedTrees = [];
    this.animatedPortals = [];
    this.waterShaders = [];
    this.floatingCrystals = [];
    this.altarStoneSprites = [];
    this.sunRings = [];
    this.braziers = [];
    this.vfxEffects = [];
    this.ambientPetals = null;
    this.npcRigs = [];
    this.colliders = [];
    this.barges = [];
    this.citizens = [];
    this.sunLight = null;
    this.lastDistrict = '';

    this.questState = {
      talkedHerald: false,
      inspectedAltar: false,
      resonatedPortal: false
    };
    this.dialogueQueue = null;
    this.toastTimer = null;

    this._initThree();
    this._buildHolyCapitalWorld();
    this._bindEvents();

    // Load REAL 5 Elemental Stone sprites for the Central Altar AND Hero's Orbiting Stone!
    loadExtractedElementalStoneTextures().then((textures) => {
      this.extractedStoneTextures = textures;
      this.altarStoneSprites.forEach((sp, i) => {
        if (textures[i]) {
          sp.material.map = textures[i];
          sp.material.needsUpdate = true;
        }
      });
      if (this.hero && this.playerRig) {
        this._spawnHero(this.hero);
      }
    });
  }

  _initThree() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0xd8e8f8, 0.00085);

    this.camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 0.1, 2400);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.84;
    this.mountEl.appendChild(this.renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.34;
    pmrem.dispose();

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.16,
      0.32,
      1.18
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    // Massive Sky Dome (Radius 1750m) to fit 50x Capital & 100x Kingdoms cleanly!
    this.skyMat = createDaylightSkyShader();
    this.scene.add(new THREE.Mesh(new THREE.SphereGeometry(1750, 36, 24), this.skyMat));

    const hemiLight = new THREE.HemisphereLight(0xb8dcff, 0x6b5c47, 0.56);
    this.scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff0d4, 1.42);
    sunLight.position.set(45, 72, -62);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 260;
    const d = 75;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0004;
    this.scene.add(sunLight);
    this.scene.add(sunLight.target);
    this.sunLight = sunLight;

    this.scene.add(this.capitalRoot);
  }

  _buildHolyCapitalWorld() {
    const cap = this.capitalRoot;
    const marblePBR = createMarblePBR();
    const grassTex = createGrassGroundTexture();
    grassTex.repeat.set(60, 60);
    const glowWhite = createGlowSpriteTexture('#ffffff', '#ffe082', 'rgba(245,197,66,0)');

    const marbleMat = new THREE.MeshStandardMaterial({ color: 0xddd3c0, roughness: 0.45, metalness: 0.05 });
    const stoneTrimMat = new THREE.MeshStandardMaterial({ color: 0xc9bca4, roughness: 0.58, metalness: 0.05 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd9a838, roughness: 0.28, metalness: 0.88 });

    // Vast Surrounding Valley Lawn (R=1150m) + Continuous Mountain Horizon (R=805..1320m)
    const lawn = new THREE.Mesh(
      new THREE.CircleGeometry(1180, 72),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.9 })
    );
    lawn.rotation.x = -Math.PI / 2;
    lawn.position.y = -0.74;
    lawn.receiveShadow = true;
    cap.add(lawn);

    cap.add(buildRealisticMountainHorizon());

    // Compact Grand Inlaid Travertine-Marble Inner Plaza (KEPT AT EXACT R = 45m!)
    const plaza = new THREE.Mesh(
      new THREE.CylinderGeometry(45, 45.8, 0.4, 72),
      new THREE.MeshStandardMaterial({
        map: marblePBR.map,
        bumpMap: marblePBR.bumpMap,
        bumpScale: 0.12,
        color: 0xdcd4c4,
        roughness: 0.48,
        metalness: 0.08
      })
    );
    plaza.position.y = -0.2;
    plaza.receiveShadow = true;
    cap.add(plaza);

    for (let i = 0; i < 40; i++) {
      const ang = (i / 40) * Math.PI * 2;
      const px = Math.cos(ang) * 43.8;
      const pz = Math.sin(ang) * 43.8;
      if (Math.abs(px) < 6.4 || Math.abs(pz) < 6.4) continue;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 1.85, 10), marbleMat);
      post.position.set(px, 0.92, pz);
      cap.add(post);

      if (i % 4 === 0) {
        const capMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.26, 0.32, 8), goldMat);
        capMesh.position.set(px, 1.98, pz);
        cap.add(capMesh);

        const lamp = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.32, 0),
          new THREE.MeshStandardMaterial({ color: 0xffe9a8, emissive: 0xe6a82e, emissiveIntensity: 1.0 })
        );
        lamp.position.set(px, 2.42, pz);
        cap.add(lamp);
      }
    }

    // --- 0. 50x EXPANDED IMPERIAL METROPOLIS (R = 55..760m!) ---
    const canalWaterMat = createAnimatedWaterShader(0x0c598a, 0x67e8f9);
    this.sharedWaterMat = canalWaterMat;
    this.waterShaders.push(canalWaterMat);
    const city = buildSprawlingCapitalCity({ waterShaderMat: canalWaterMat });
    cap.add(city.cityGroup);
    this.colliders.push(...city.colliders);
    this.barges = city.barges;
    this.citizens = city.citizens;
    this.capitalWindmills = city.windmills || [];

    // --- 1. CENTRAL FOUNTAIN & 5 REAL ELEMENTAL STONES ALTAR (x=0, z=0) ---
    const altarGroup = new THREE.Group();
    const basinOuter = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 7.1, 1.05, 40), marbleMat);
    basinOuter.position.y = 0.52;
    basinOuter.castShadow = true;
    basinOuter.receiveShadow = true;
    altarGroup.add(basinOuter);

    const basinGold = new THREE.Mesh(new THREE.TorusGeometry(6.48, 0.16, 12, 56), goldMat);
    basinGold.rotation.x = Math.PI / 2;
    basinGold.position.y = 1.06;
    altarGroup.add(basinGold);

    const fountainWaterMat = createAnimatedWaterShader(0x0b6399, 0x7dd3fc);
    this.waterShaders.push(fountainWaterMat);
    const waterDisc = new THREE.Mesh(new THREE.CircleGeometry(5.95, 40), fountainWaterMat);
    waterDisc.rotation.x = -Math.PI / 2;
    waterDisc.position.y = 0.98;
    altarGroup.add(waterDisc);

    // Sculpted Tiered Marble Fountain Spire + Celestial Golden Beacon
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 1.55, 5.2, 16), marbleMat);
    spire.position.y = 2.8;
    spire.castShadow = true;
    altarGroup.add(spire);

    const fountainBowl = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 0.7, 0.6, 20), goldMat);
    fountainBowl.position.y = 4.2;
    altarGroup.add(fountainBowl);

    const centralOrb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.95, 2),
      new THREE.MeshStandardMaterial({ color: 0xffe49e, emissive: 0xe6a82e, emissiveIntensity: 0.9, roughness: 0.18 })
    );
    centralOrb.position.y = 6.5;
    altarGroup.add(centralOrb);
    this.floatingCrystals.push({ mesh: centralOrb, baseY: 6.5, phase: 0, speed: 1.6 });

    const centralGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowWhite, transparent: true, blending: THREE.AdditiveBlending, opacity: 0.24, depthWrite: false })
    );
    centralGlow.scale.set(3.2, 3.2, 1);
    centralGlow.position.y = 6.5;
    altarGroup.add(centralGlow);

    // 5 Carved Pedestals Displaying the 5 REAL Extracted Elemental Stones!
    ELEMENT_ORDER.forEach((id, idx) => {
      const el = ELEMENTS[id];
      const ang = (idx / 5) * Math.PI * 2 - Math.PI / 2;
      const r = 4.85;
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.68, 2.0, 10), stoneTrimMat);
      ped.position.set(Math.cos(ang) * r, 1.2, Math.sin(ang) * r);
      ped.castShadow = true;
      altarGroup.add(ped);

      const pedRing = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.06, 8, 20), goldMat);
      pedRing.rotation.x = Math.PI / 2;
      pedRing.position.set(Math.cos(ang) * r, 2.2, Math.sin(ang) * r);
      altarGroup.add(pedRing);

      // REAL Stone Sprite floating cleanly above each pedestal!
      const stoneSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: createGlowSpriteTexture('#ffffff', el.color, 'rgba(0,0,0,0)'),
          transparent: true,
          depthWrite: false
        })
      );
      stoneSprite.scale.set(1.45, 1.45, 1);
      stoneSprite.position.set(Math.cos(ang) * r, 3.15, Math.sin(ang) * r);
      altarGroup.add(stoneSprite);
      this.altarStoneSprites.push(stoneSprite);
      this.floatingCrystals.push({ mesh: stoneSprite, baseY: 3.15, phase: idx * 1.15, speed: 2.2, isSprite: true });
    });

    cap.add(altarGroup);
    this.colliders.push({ x: 0, z: 0, r: 6.9 });
    this.interactables.push({
      id: 'central_altar',
      label: 'Cộng hưởng Đài 5 Viên Đá Nguyên Tố',
      pos: new THREE.Vector3(0, 0, 0),
      radius: 9.4,
      type: 'altar'
    });

    // --- 2. MONUMENTAL 20-ROOM WALKABLE GRAND ROYAL PALACE & TRIUMPHAL GATE (z = -122) ---
    const palaceRes = buildLightThroneSanctuary();
    palaceRes.palace.position.copy(this.palaceOrigin);
    this.sunRings = palaceRes.sunRings;
    this.braziers = palaceRes.braziers;
    this.capitalPalacePhysics = palaceRes.physics;
    cap.add(palaceRes.palace);

    palaceRes.interactablesLocal.forEach((it) => {
      this.interactables.push({
        ...it,
        pos: it.pos.clone().add(this.palaceOrigin)
      });
    });

    this.interactables.push({
      id: 'golden_throne',
      label: 'Chiêm ngưỡng Ngai Vàng Hoàng Gia — Chánh Điện Hoàng Cung (20 Phòng)',
      pos: new THREE.Vector3(0, 3.6, this.palaceOrigin.z - 15.5),
      radius: 8.5,
      type: 'throne'
    });

    // --- 2B. HERO'S 4-LEVEL REALISTIC CAPITAL VILLA (Tư Dinh Thánh Đô: 78, 0, -34) ---
    const capHouseRes = buildHeroHouse({ theme: 'capital', ownerName: 'Người Được Chọn' });
    capHouseRes.house.position.copy(this.capitalHouseOrigin);
    this.capitalHouseGroup = capHouseRes.house;
    this.capitalHousePhysics = capHouseRes.physics;
    this.capitalHouseAnimRefs = capHouseRes.animatedRefs;
    this.capitalHouseEntrance = capHouseRes.entranceOffset.clone().add(this.capitalHouseOrigin);
    cap.add(capHouseRes.house);

    capHouseRes.interactablesLocal.forEach((it) => {
      this.interactables.push({
        ...it,
        pos: it.pos.clone().add(this.capitalHouseOrigin)
      });
    });

    // --- 3. ALL 5 ELEMENTAL KINGDOM TELEPORT PORTALS RIGHT ON THE CENTRAL PLAZA (R = 30m)! ---
    // Walk straight into any portal OR press E to teleport directly into its 100x 3D Kingdom!
    const portalConfigs = [
      { id: 'kim', x: -25, z: -18, rotY: 0.92 },   // NW Plaza -> Stonework Kingdom
      { id: 'moc', x: 25, z: -18, rotY: -0.92 },   // NE Plaza -> Naturalia Kingdom
      { id: 'thuy', x: 30, z: 12, rotY: -1.92 },   // E-SE Plaza -> Oceana Kingdom
      { id: 'hoa', x: -30, z: 12, rotY: 1.92 },    // W-SW Plaza -> Ignis Caldera
      { id: 'tho', x: 0, z: 33, rotY: Math.PI }    // South Plaza -> Terrasand Oasis
    ];

    portalConfigs.forEach((cfg) => {
      const el = ELEMENTS[cfg.id];
      const pGroup = new THREE.Group();
      pGroup.position.set(cfg.x, 0, cfg.z);
      pGroup.rotation.y = cfg.rotY;

      // Carved stepped shrine dais
      const dais = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 5.0, 0.5, 12), stoneTrimMat);
      dais.position.y = 0.25;
      dais.receiveShadow = true;
      pGroup.add(dais);

      const archMat = new THREE.MeshStandardMaterial({
        color: cfg.id === 'kim' ? 0x3b3730 : cfg.id === 'hoa' ? 0x2a1816 : cfg.id === 'tho' ? 0x996d44 : cfg.id === 'moc' ? 0x5c422c : 0xeaf2f8,
        roughness: 0.48,
        metalness: 0.25
      });

      // Twin sculpted portal columns + curved celestial stone arch
      [-2.7, 2.7].forEach((px) => {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.68, 6.2, 10), archMat);
        col.position.set(px, 3.4, 0);
        col.castShadow = true;
        pGroup.add(col);

        const collar = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.1, 8, 16), goldMat);
        collar.rotation.x = Math.PI / 2;
        collar.position.set(px, 6.45, 0);
        pGroup.add(collar);
      });

      const archTop = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.46, 12, 28, Math.PI), archMat);
      archTop.position.set(0, 6.3, 0);
      archTop.castShadow = true;
      pGroup.add(archTop);

      const archGold = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.14, 10, 28, Math.PI), goldMat);
      archGold.position.set(0, 6.3, 0.35);
      pGroup.add(archGold);

      // Bespoke biome props per Kingdom Shrine!
      if (cfg.id === 'kim') {
        // Floating golden-veined basalt monolith shards around Stonework Kingdom gate
        for (let k = 0; k < 4; k++) {
          const rock = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), archMat);
          rock.scale.set(0.7, 1.8, 0.7);
          rock.position.set((k < 2 ? -3.9 : 3.9), 2.5 + (k % 2) * 2.2, (k % 2 - 0.5) * 1.4);
          pGroup.add(rock);
          this.floatingCrystals.push({ mesh: rock, baseY: rock.position.y, phase: k * 1.4, speed: 1.7 });
        }
      } else if (cfg.id === 'thuy') {
        // Shimmering aqua pool at base of Oceana Kingdom gate
        const poolMat = createAnimatedWaterShader(0x0c4a6e, 0x38bdf8);
        this.waterShaders.push(poolMat);
        const pool = new THREE.Mesh(new THREE.CircleGeometry(4.1, 24), poolMat);
        pool.rotation.x = -Math.PI / 2;
        pool.position.y = 0.52;
        pGroup.add(pool);
      } else if (cfg.id === 'hoa') {
        // Twin volcanic fire braziers flanking Ignis Caldera gate
        [-3.9, 3.9].forEach((bx) => {
          const f = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.52, 1),
            new THREE.MeshStandardMaterial({ color: 0xff6b35, emissive: 0xff3d00, emissiveIntensity: 2.2 })
          );
          f.scale.set(0.8, 1.5, 0.8);
          f.position.set(bx, 2.2, 0.6);
          pGroup.add(f);
          this.braziers.push(f);
        });
      } else if (cfg.id === 'tho') {
        // Twin curved Desert Oasis Palm Trees flanking Terrasand Oasis gate!
        [-5.2, 5.2].forEach((px, pi) => {
          const palm = buildDesertPalmTree(0.95, pi * 2.5 + 1);
          palm.position.set(px, 0, -0.5);
          pGroup.add(palm);
          this.animatedTrees.push({ mesh: palm, phase: pi * 1.7 });
        });
      }

      // Swirling GLSL Elemental Vortex Portal inside the Archway!
      const vortexMat = createPortalVortexShader(el.colorHex);
      const vortex = new THREE.Mesh(new THREE.CircleGeometry(2.35, 36), vortexMat);
      vortex.position.set(0, 3.7, 0);
      pGroup.add(vortex);

      const rimRing = new THREE.Mesh(
        new THREE.TorusGeometry(2.42, 0.1, 10, 44),
        new THREE.MeshStandardMaterial({ color: el.colorHex, emissive: el.colorHex, emissiveIntensity: 2.0 })
      );
      rimRing.position.set(0, 3.7, 0);
      pGroup.add(rimRing);

      this.animatedPortals.push({ mat: vortexMat, ring: rimRing });
      cap.add(pGroup);

      this.interactables.push({
        id: `portal_${cfg.id}`,
        label: `⚡ Dịch chuyển sang ${el.kingdom.name} (hoặc đi thẳng vào Cổng)`,
        pos: new THREE.Vector3(cfg.x, 0, cfg.z),
        radius: 6.5,
        type: 'portal',
        elementId: cfg.id
      });
    });

    // --- 4. ORNATE MULTI-TRIBE PAVILION STALLS (Khu Giao Thương 5 Tộc) ---
    const stallConfigs = [
      { x: -19.5, z: -5.5, rotY: Math.PI / 2, color: 0xe6b84c },
      { x: 19.5, z: -5.5, rotY: -Math.PI / 2, color: 0x2998ff },
      { x: -19, z: 12, rotY: Math.PI / 2.4, color: 0xc68346 },
      { x: 19, z: 12, rotY: -Math.PI / 2.4, color: 0x2ecc71 }
    ];
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b4528, roughness: 0.78 });
    stallConfigs.forEach((st) => {
      const g = new THREE.Group();
      g.position.set(st.x, 0, st.z);
      g.rotation.y = st.rotY;

      const counter = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.15, 1.65), woodMat);
      counter.position.y = 0.58;
      counter.castShadow = true;
      counter.receiveShadow = true;
      g.add(counter);

      [[-2.1, -0.65], [2.1, -0.65], [-2.1, 0.65], [2.1, 0.65]].forEach(([px, pz]) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.3, 8), woodMat);
        post.position.set(px, 1.65, pz);
        g.add(post);
      });

      // Curved silk pagoda roof + golden pinnacle
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(3.6, 1.35, 4),
        new THREE.MeshStandardMaterial({ color: st.color, roughness: 0.58 })
      );
      roof.rotation.y = Math.PI / 4;
      roof.position.y = 3.85;
      roof.castShadow = true;
      g.add(roof);

      const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), goldMat);
      finial.position.y = 4.65;
      g.add(finial);

      cap.add(g);
      this.colliders.push({ x: st.x, z: st.z, r: 2.5 });
    });

    // --- 5. REALISTIC LUSH GENSHIN-STYLE TREES ACROSS INNER PLAZA & PALACE ACROPOLIS ---
    const treePlacements = [
      { x: -14, z: -29, scale: 1.15, tint: 'golden' },
      { x: 14, z: -29, scale: 1.15, tint: 'golden' },
      { x: -19, z: 25, scale: 1.1, tint: 'blossom' },
      { x: 19, z: 25, scale: 1.1, tint: 'blossom' },
      { x: -18, z: -60, scale: 1.25, tint: 'golden' },
      { x: 18, z: -60, scale: 1.25, tint: 'golden' },
      { x: -58, z: -78, scale: 1.35, tint: 'green', planter: false },
      { x: 58, z: -78, scale: 1.35, tint: 'green', planter: false }
    ];
    treePlacements.forEach((tp, idx) => {
      const tree = buildRealisticTree({
        scale: tp.scale,
        tint: tp.tint,
        withPlanter: tp.planter !== false,
        seed: idx + 1
      });
      tree.position.set(tp.x, 0, tp.z);
      cap.add(tree);
      this.animatedTrees.push({ mesh: tree, phase: idx * 0.9 });
      this.colliders.push({ x: tp.x, z: tp.z, r: 1.75 });
    });

    // --- 6. DETAILED ANIME NPCS IN THÁNH ĐÔ NGUYÊN TỐ ---
    CAPITAL_NPCS.forEach((npc) => {
      const rig = buildDetailedAnimeCharacter({
        primaryColor: npc.color,
        accentColor: npc.accent,
        capeColor: npc.color,
        hairColor: npc.hairColor,
        eyeColor: npc.eyeColor,
        isLightTribe: npc.id === 'light_herald',
        isFemale: npc.id === 'ocean_envoy'
      });
      rig.group.position.set(npc.pos.x, 0, npc.pos.z);
      rig.group.lookAt(0, 0, 5);

      const marker = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 0),
        new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xf5c542, emissiveIntensity: 1.8 })
      );
      marker.position.y = 2.95;
      rig.group.add(marker);
      this.floatingCrystals.push({ mesh: marker, baseY: 2.95, phase: npc.pos.x, speed: 3.0 });

      cap.add(rig.group);
      this.npcRigs.push(rig);
      this.interactables.push({
        id: npc.id,
        label: `Trò chuyện với ${npc.name}`,
        pos: new THREE.Vector3(npc.pos.x, 0, npc.pos.z),
        radius: 4.8,
        type: 'npc',
        npc
      });
    });

    // Save baseline capital lists & populate initial 3D physics world!
    this.capitalInteractables = this.interactables.slice();
    this.capitalColliders = this.colliders.slice();
    this._rebuildPhysicsForCurrentRegion();

    // --- 7. DRIFTING SUNLIT GOLDEN BLOSSOM PETALS & LIGHT MOTES ---
    const pCount = 300;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 95;
      pPos[i * 3 + 1] = 0.8 + Math.random() * 24;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 95;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    this.ambientPetals = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        color: 0xffe49c,
        size: 0.18,
        map: glowWhite,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: 0.36
      })
    );
    this.scene.add(this.ambientPetals);
  }

  _spawnHero(heroData) {
    if (this.playerRig) {
      this.scene.remove(this.playerRig.group);
    }
    const el = heroData.element;
    const stoneTex = this.extractedStoneTextures[el.stoneIndex] || null;
    const isFemale = heroData.gender === 'Nữ';

    this.playerRig = buildDetailedAnimeCharacter({
      primaryColor: el.colorHex,
      accentColor: el.id === 'kim' ? 0x26231e : el.id === 'hoa' ? 0x241312 : el.id === 'thuy' ? 0x102840 : el.id === 'tho' ? 0x452d1a : 0x163824,
      capeColor: el.id === 'kim' ? 0x23201c : el.colorHex,
      hairColor: el.hairColor,
      eyeColor: el.eyeColor,
      skinTone: el.skinTone,
      isFemale,
      elementStoneTex: stoneTex,
      elementHexStr: el.color
    });

    // Attach Sculpted 3D PBR Signature Weapon to right hand
    const weaponMesh = buildDetailedWeapon3D(el);
    weaponMesh.position.set(0, -0.60, 0.14);
    weaponMesh.rotation.x = Math.PI / 2.25;
    this.playerRig.rightArm.add(weaponMesh);

    // Subtle glowing elemental magic ring beneath hero feet
    const aura = new THREE.Mesh(
      new THREE.RingGeometry(0.58, 0.72, 32),
      new THREE.MeshBasicMaterial({ color: el.colorHex, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
    );
    aura.rotation.x = -Math.PI / 2;
    aura.position.y = 0.04;
    this.playerRig.group.add(aura);

    this.playerRig.group.position.copy(this.playerPos);
    this.playerRig.group.rotation.y = this.playerFacing;
    this.scene.add(this.playerRig.group);
  }

  _rebuildPhysicsForCurrentRegion() {
    this.physics.reset();
    if (this.currentRegion === 'capital') {
      if (this.capitalPalacePhysics) {
        this.physics.mergeLocal(this.capitalPalacePhysics, this.palaceOrigin.x, this.palaceOrigin.y, this.palaceOrigin.z);
      }
      if (this.capitalHousePhysics) {
        this.physics.mergeLocal(this.capitalHousePhysics, this.capitalHouseOrigin.x, this.capitalHouseOrigin.y, this.capitalHouseOrigin.z);
      }
      for (const c of this.capitalColliders) {
        this.physics.addCylinder(c.x, c.z, c.r, -2, 60);
      }
    } else if (this.activeKingdom) {
      if (this.activeKingdom.heroHousePhysics && this.activeKingdom.heroHouseOffset) {
        const off = this.activeKingdom.heroHouseOffset;
        this.physics.mergeLocal(this.activeKingdom.heroHousePhysics, off.x, off.y, off.z);
      }
      for (const c of this.activeKingdom.colliders) {
        this.physics.addCylinder(c.x, c.z, c.r, -30, 120);
      }
    }
  }

  _getGroundHeight(x, z) {
    if (this.currentRegion !== 'capital' && this.activeKingdom) {
      return this.activeKingdom.getHeight(x, z);
    }
    const r = Math.hypot(x, z);
    // Inner Canal Bridges (R = 44..56) and Outer Canal Bridges (R = 444..466)
    if (r >= 43.5 && r <= 56.5 && (Math.abs(x) <= 5.5 || Math.abs(z) <= 5.5)) {
      return 0.34;
    }
    if (r >= 442 && r <= 468 && (Math.abs(x) <= 10.2 || Math.abs(z) <= 10.2)) {
      return 0.45;
    }
    return 0;
  }

  _bindEvents() {
    window.addEventListener('resize', () => {
      if (!this.renderer) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      this.composer.setSize(w, h);
    });

    window.addEventListener('keydown', (e) => {
      if (!this.running) return;
      const key = e.key.toLowerCase();
      this.keys[key] = true;

      if (key === 'escape') {
        this._closeCodex();
        this._closeWorldMap();
        this._closeDialogue();
        return;
      }

      if (key === 'm') {
        if (!this.worldMapModal.classList.contains('hidden')) this._closeWorldMap();
        else {
          this._closeCodex();
          this._closeDialogue();
          this._openWorldMap();
        }
        return;
      }

      if (!this.codexModal.classList.contains('hidden') || !this.worldMapModal.classList.contains('hidden')) return;

      if (key === 'c') {
        this._openCodex();
        return;
      }

      if (key === 'f') {
        this._toggleSpeedStride();
        return;
      }

      if (!this.dialogueModal.classList.contains('hidden')) {
        if (key === 'e' || key === ' ' || key === 'enter') {
          e.preventDefault();
          this._advanceDialogue();
        }
        return;
      }

      if (key === 'e' && this.nearestInteractable) {
        this._triggerInteract(this.nearestInteractable);
      } else if (key === '1') {
        this._castSkill(0);
      } else if (key === '2') {
        this._castSkill(1);
      } else if (key === '3') {
        this._castSkill(2);
      } else if (key === 'q' || key === '4') {
        this._castSkill(3);
      } else if (key === 'r' || key === '5') {
        this._castSkill(4);
      } else if (key === ' ' && this.isGrounded) {
        this.playerVelY = 8.4;
        this.isGrounded = false;
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.key.toLowerCase()] = false;
    });

    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', (e) => {
      if (!this.running) return;
      if (e.pointerId === this.joyPointerId) return;
      if (e.pointerType === 'touch') {
        this.activeTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (this.activeTouches.size === 2) {
          const pts = [...this.activeTouches.values()];
          this.lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          this.isDragging = false;
          this.camPointerId = null;
          return;
        }
      }
      if (this.camPointerId === null) {
        this.camPointerId = e.pointerId;
        this.isDragging = true;
        this.dragMoved = false;
        this.lastPointer = { x: e.clientX, y: e.clientY };
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (!this.running) return;
      if (e.pointerType === 'touch' && this.activeTouches.has(e.pointerId)) {
        this.activeTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (this.activeTouches.size === 2) {
          const pts = [...this.activeTouches.values()];
          const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          if (this.lastPinchDist > 0) {
            this.camDist = Math.max(4.8, Math.min(26, this.camDist - (dist - this.lastPinchDist) * 0.04));
          }
          this.lastPinchDist = dist;
          return;
        }
      }
      if (!this.isDragging || e.pointerId !== this.camPointerId) return;
      const dx = e.clientX - this.lastPointer.x;
      const dy = e.clientY - this.lastPointer.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) this.dragMoved = true;
      this.lastPointer = { x: e.clientX, y: e.clientY };
      const sens = e.pointerType === 'touch' ? 0.0082 : 0.006;
      this.camYaw -= dx * sens;
      this.camPitch = Math.max(0.08, Math.min(0.85, this.camPitch + dy * (sens * 0.78)));
    });

    const endCamPointer = (e) => {
      if (e.pointerType === 'touch') {
        this.activeTouches.delete(e.pointerId);
        if (this.activeTouches.size < 2) this.lastPinchDist = 0;
      }
      if (e.pointerId !== this.camPointerId) return;
      if (
        e.pointerType !== 'touch' &&
        this.isDragging && !this.dragMoved && this.running &&
        this.dialogueModal.classList.contains('hidden') &&
        this.codexModal.classList.contains('hidden') &&
        this.worldMapModal.classList.contains('hidden')
      ) {
        this._castSkill(0);
      }
      this.isDragging = false;
      this.camPointerId = null;
    };
    window.addEventListener('pointerup', endCamPointer);
    window.addEventListener('pointercancel', endCamPointer);

    // Virtual Analog Touch Joystick (Independent Multi-Touch Left Thumb Control!)
    if (this.joystickZone && this.joystickBase && this.joystickKnob) {
      const maxR = 40;
      const updateStick = (clientX, clientY) => {
        const dx = clientX - this.joyOrigin.x;
        const dy = clientY - this.joyOrigin.y;
        const dist = Math.hypot(dx, dy);
        const clamped = Math.min(maxR, dist);
        const ang = Math.atan2(dy, dx);
        const nx = dist > 2 ? Math.cos(ang) * clamped : 0;
        const ny = dist > 2 ? Math.sin(ang) * clamped : 0;
        this.joystickKnob.style.transform = `translate3d(${nx}px, ${ny}px, 0)`;
        this.joyVec.x = nx / maxR;
        this.joyVec.z = ny / maxR;
        this.joySprint = clamped >= maxR * 0.82;
      };
      const resetStick = () => {
        this.joyPointerId = null;
        this.joyVec.x = 0;
        this.joyVec.z = 0;
        this.joySprint = false;
        this.joystickKnob.style.transform = 'translate3d(0, 0, 0)';
        this.joystickBase.classList.remove('active');
      };

      this.joystickZone.addEventListener('pointerdown', (e) => {
        if (!this.running || this.joyPointerId !== null) return;
        e.stopPropagation();
        this.joyPointerId = e.pointerId;
        this.joystickZone.setPointerCapture?.(e.pointerId);
        const rect = this.joystickBase.getBoundingClientRect();
        this.joyOrigin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        this.joystickBase.classList.add('active');
        updateStick(e.clientX, e.clientY);
      });
      this.joystickZone.addEventListener('pointermove', (e) => {
        if (e.pointerId !== this.joyPointerId) return;
        e.stopPropagation();
        updateStick(e.clientX, e.clientY);
      });
      this.joystickZone.addEventListener('pointerup', (e) => {
        if (e.pointerId !== this.joyPointerId) return;
        resetStick();
      });
      this.joystickZone.addEventListener('pointercancel', (e) => {
        if (e.pointerId !== this.joyPointerId) return;
        resetStick();
      });
    }

    // Tappable Interact Prompt (Touch-Friendly E Button!)
    this.interactPromptEl.addEventListener('click', () => {
      if (this.running && this.nearestInteractable) {
        this._triggerInteract(this.nearestInteractable);
      }
    });

    // Mobile Jump, Dash, Minimap & Quest Drawer Controls
    this.btnMobileJump?.addEventListener('click', () => {
      if (this.running && this.isGrounded) {
        this.playerVelY = 8.4;
        this.isGrounded = false;
        soundEngine.playUIClick();
      }
    });
    this.btnMobileDash?.addEventListener('click', () => {
      soundEngine.playUIClick();
      this._toggleSpeedStride();
    });
    this.minimapShellEl?.addEventListener('click', () => {
      if (!this.running) return;
      soundEngine.playUIClick();
      this._openWorldMap();
    });
    this.btnToggleQuest?.addEventListener('click', () => {
      soundEngine.playUIClick();
      this.questBoxEl?.classList.toggle('mobile-open');
    });

    dom.addEventListener('wheel', (e) => {
      if (!this.running) return;
      this.camDist = Math.max(4.8, Math.min(26, this.camDist + e.deltaY * 0.01));
    }, { passive: true });

    document.getElementById('btn-world-map').addEventListener('click', () => {
      soundEngine.playUIClick();
      this._openWorldMap();
    });
    document.getElementById('btn-close-worldmap').addEventListener('click', () => {
      soundEngine.playUIClick();
      this._closeWorldMap();
    });
    this.btnSpeedStride.addEventListener('click', () => {
      soundEngine.playUIClick();
      this._toggleSpeedStride();
    });
    document.getElementById('btn-open-codex').addEventListener('click', () => {
      soundEngine.playUIClick();
      this._openCodex();
    });
    document.getElementById('btn-close-codex').addEventListener('click', () => {
      soundEngine.playUIClick();
      this._closeCodex();
    });
    document.getElementById('btn-change-hero').addEventListener('click', () => {
      soundEngine.playUIClick();
      this.stop();
      this.onChangeHero();
    });
    document.getElementById('btn-world-intro').addEventListener('click', () => {
      soundEngine.playUIClick();
      this.stop();
      this.onReplayIntro();
    });
    document.getElementById('btn-world-mute').addEventListener('click', (e) => {
      const muted = soundEngine.toggleMute();
      e.currentTarget.textContent = muted ? '🔇' : '🔊';
    });
  }

  _toggleSpeedStride() {
    this.speedStride = !this.speedStride;
    const txt = this.btnSpeedStride.querySelector('.pill-txt');
    const shortTxt = this.btnSpeedStride.querySelector('.pill-short');
    if (txt) txt.textContent = this.speedStride ? ' Lướt Nhanh (F): Bật' : ' Lướt Nhanh (F): Tắt';
    if (shortTxt) shortTxt.textContent = this.speedStride ? ' 55m/s' : ' Lướt';
    this.btnSpeedStride.classList.toggle('active-mode', this.speedStride);
    this.btnMobileDash?.classList.toggle('active-mode', this.speedStride);
    this._showToast(this.speedStride ? '⚡ Đã bật Lướt Nhanh Nguyên Tố (55 m/s) để khám phá đại bản đồ!' : 'Đã về tốc độ chạy thường.');
  }

  /**
   * Seamless 3D Teleportation between Thánh Đô Nguyên Tố (50x), Hoàng Cung (20 Phòng),
   * Tư Dinh Nhân Vật Chính & ANY of the 5 Kingdoms (100x)!
   */
  travelToRegion(regionId, spot = null) {
    if (this.currentRegion === regionId && this.running && !spot) {
      this._closeWorldMap();
      this._closeDialogue();
      return;
    }

    this._closeWorldMap();
    this._closeDialogue();
    soundEngine.playElementSelect(regionId === 'capital' ? 'kim' : regionId);
    this.portalCooldown = 3.5;

    // Instant in-region fast travel (e.g. Plaza <-> Palace Gate <-> Hero Villa in Thánh Đô!)
    if (this.currentRegion === regionId && this.running && spot) {
      this._placePlayerAtSpot(spot);
      return;
    }

    this.curtainEl.classList.add('active');
    setTimeout(() => {
      // Dispose previous dynamically built Kingdom if leaving one
      if (this.activeKingdom) {
        this.scene.remove(this.activeKingdom.root);
        this.activeKingdom.root.traverse((obj) => {
          obj.geometry?.dispose?.();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m !== this.sharedWaterMat && m.dispose?.());
          else if (obj.material && obj.material !== this.sharedWaterMat) obj.material.dispose?.();
        });
        this.activeKingdom = null;
      }

      this.currentRegion = regionId;
      this.lastDistrict = '';
      this.lastRoomKey = '';

      if (regionId === 'capital') {
        this.capitalRoot.visible = true;
        this.interactables = this.capitalInteractables.slice();
        this.colliders = this.capitalColliders.slice();
        this._rebuildPhysicsForCurrentRegion();
        this.playerPos.set(0, 0, 19);
        this.playerVelY = 0;
        this.isGrounded = true;
        this.playerFacing = Math.PI;
        this.camYaw = 0;
        this.skyMat.uniforms.uZenith.value.setHex(0x1f5cb8);
        this.skyMat.uniforms.uMid.value.setHex(0x5c9ed9);
        this.skyMat.uniforms.uHorizon.value.setHex(0xdbc9ad);
        this.scene.fog.color.setHex(0xd8e8f8);
        this.scene.fog.density = 0.00085;
        if (spot) this._placePlayerAtSpot(spot);
        else this._showLocationBanner('THÁNH ĐÔ NGUYÊN TỐ', 'LUMINARIA SANCTUM • Hoàng Cung 20 Phòng & Tư Dinh');
      } else {
        this.capitalRoot.visible = false;
        this.activeKingdom = buildElementalKingdom(regionId, {
          waterShaderMat: this.sharedWaterMat,
          createPortalVortexShader,
          ownerName: this.hero?.name || 'Người Được Chọn'
        });
        this.scene.add(this.activeKingdom.root);
        this.interactables = this.activeKingdom.interactables;
        this.colliders = this.activeKingdom.colliders;
        this._rebuildPhysicsForCurrentRegion();
        this.playerPos.copy(this.activeKingdom.spawnPos);
        this.playerVelY = 0;
        this.isGrounded = true;
        this.playerFacing = Math.PI;
        this.camYaw = 0;

        const sc = this.activeKingdom.skyConfig;
        this.skyMat.uniforms.uZenith.value.setHex(sc.zenith);
        this.skyMat.uniforms.uMid.value.setHex(sc.mid);
        this.skyMat.uniforms.uHorizon.value.setHex(sc.horizon);
        this.scene.fog.color.setHex(sc.fog);
        this.scene.fog.density = sc.fogDensity;

        if (spot) {
          this._placePlayerAtSpot(spot);
        } else {
          this._showLocationBanner(
            this.activeKingdom.info.viName,
            `${this.activeKingdom.info.enName} • ${this.activeKingdom.info.subtitle}`
          );
        }

        if (regionId === this.hero.elementId && !this.questState.resonatedPortal) {
          this.questState.resonatedPortal = true;
          this._renderQuestUI();
        }
        if (regionId === 'thuy') {
          this._showToast('🏝 Bạn đang ở Đảo Cánh Cổng! Hãy ăn Trái Thần Kì (E) để lặn biển, hoặc ghé Trân Châu Hải Dinh gần đó!');
        } else if (!spot) {
          this._showToast(`✨ Đã dịch chuyển đến ${ELEMENTS[regionId].kingdom.name} (Gồm Tư Dinh Nguyên Tố 4 tầng của bạn)!`);
        }
      }

      this.introPanTimer = spot ? 0 : 1.6;
      setTimeout(() => this.curtainEl.classList.remove('active'), 160);
    }, 320);
  }

  _snapCameraImmediate() {
    const target = new THREE.Vector3(this.playerPos.x, this.playerPos.y + 1.65, this.playerPos.z);
    const camX = target.x + Math.sin(this.camYaw) * Math.cos(this.camPitch) * this.camDist;
    const camY = Math.max(this.playerPos.y + 0.6, target.y + Math.sin(this.camPitch) * this.camDist + 0.45);
    const camZ = target.z + Math.cos(this.camYaw) * Math.cos(this.camPitch) * this.camDist;
    const safePos = this.physics.clampCameraPosition(target, new THREE.Vector3(camX, camY, camZ));
    this.camera.position.copy(safePos);
    this.camera.lookAt(target);
  }

  _placePlayerAtSpot(spot) {
    this.playerVelY = 0;
    this.isGrounded = true;
    this.introPanTimer = 0;
    // camYaw = 0 places camera SOUTH (+Z) of hero looking NORTH (-Z) straight into buildings & gates!
    if (spot === 'plaza') {
      this.playerPos.set(0, 0, 19);
      this.playerFacing = Math.PI;
      this.camYaw = 0;
      this.camPitch = 0.22;
      this.camDist = 9.0;
      this._showToast('🏛 Đã dịch chuyển về Quảng Trường Ngũ Hành!');
    } else if (spot === 'palace_gate') {
      this.playerPos.set(0, 0, this.palaceOrigin.z + 67);
      this.playerFacing = Math.PI;
      this.camYaw = 0;
      this.camPitch = 0.14;
      this.camDist = 11.5;
      this._showToast('👑 Cổng Hoàng Cung Quang Minh! Tiến thẳng vào Chánh Điện & khám phá 20 Phòng Hoàng Gia!');
    } else if (spot === 'palace_throne') {
      this.playerPos.set(0, 3.6, this.palaceOrigin.z + 9);
      this.playerFacing = Math.PI;
      this.camYaw = 0;
      this.camPitch = 0.16;
      this.camDist = 11.0;
      this._showToast('👑 Chánh Điện Ngai Vàng! Rẽ trái/phải qua hành lang hoặc lên cầu thang khám phá 20 Phòng!');
    } else if (spot === 'capital_house') {
      this.playerPos.set(this.capitalHouseOrigin.x - 1.6, 0, this.capitalHouseOrigin.z + 13.5);
      this.playerFacing = Math.PI;
      this.camYaw = 0;
      this.camPitch = 0.16;
      this.camDist = 12.5;
      this._showToast('🏡 Tư Dinh Thánh Đô của bạn! Đủ 4 tầng: Hầm Phép Thuật, Phòng Khách, Bếp, Tắm, 2 Phòng Ngủ & Sân Thượng!');
    } else if (spot === 'capital_lab') {
      this.playerPos.set(this.capitalHouseOrigin.x + 1.2, -5.4, this.capitalHouseOrigin.z + 3.4);
      this.playerFacing = Math.PI;
      this.camYaw = 0;
      this.camPitch = 0.14;
      this.camDist = 5.0;
      this._showToast('🔮 Hầm Ngầm Nghiên Cứu Phép Thuật (Tư Dinh Thánh Đô)!');
    } else if (spot === 'capital_rooftop') {
      this.playerPos.set(this.capitalHouseOrigin.x + 0.5, 9.2, this.capitalHouseOrigin.z + 3.0);
      this.playerFacing = Math.PI;
      this.camYaw = 0;
      this.camPitch = 0.2;
      this.camDist = 9.0;
      this._showToast('🌤 Sân Thượng Tư Dinh Thánh Đô!');
    } else if (spot === 'kingdom_house' && this.activeKingdom?.heroHouseEntrance) {
      const off = this.activeKingdom.heroHouseOffset;
      this.playerPos.set(off.x - 1.6, off.y, off.z + 15.5);
      this.playerFacing = Math.PI;
      this.camYaw = 0;
      this.camPitch = 0.16;
      this.camDist = 14.5;
      this._showToast(`🏠 ${this.activeKingdom.heroHouseName} — Đủ Hầm Phép Thuật, Phòng Khách, Bếp, Tắm, 2 Phòng Ngủ & Sân Thượng!`);
    }
    if (this.playerRig) {
      this.playerRig.group.position.copy(this.playerPos);
      this.playerRig.group.rotation.y = this.playerFacing;
    }
    this._snapCameraImmediate();
  }

  _showLocationBanner(title, sub) {
    this.bannerEl.querySelector('.banner-title').textContent = title;
    this.bannerEl.querySelector('.banner-sub').textContent = sub;
    this.bannerEl.classList.remove('hidden');
    this.bannerEl.classList.remove('banner-show');
    void this.bannerEl.offsetWidth;
    this.bannerEl.classList.add('banner-show');
    setTimeout(() => this.bannerEl.classList.add('hidden'), 5200);
  }

  _openWorldMap() {
    this.worldMapModal.classList.remove('hidden');
    const regions = [
      {
        id: 'capital',
        title: '🏛 Thánh Đô Nguyên Tố',
        en: 'Luminaria Sanctum (50× Đô Thị)',
        color: '#f5c542',
        desc: 'Trung tâm kinh tế & giao thương của muôn bộ tộc do Tộc Ánh Sáng trị vì. Gồm Quảng Trường 5 Cổng, 2 vòng kênh đào, 420+ công trình đô thị và vành đai nông trại cối xay gió.',
        tags: ['Thương nghiệp', 'Đô thị lớn', 'Nông nghiệp vành đai', 'Ngai Vàng Ánh Sáng']
      },
      ...ELEMENT_ORDER.map((id) => {
        const el = ELEMENTS[id];
        const v = DARK_VILLAINS.find((d) => d.targetElementId === id);
        const ecoMap = {
          kim: ['Làng Đá', 'Khai khoáng vàng', 'Ruộng bậc thang', 'Thương nghiệp đá'],
          moc: ['Làng Tán Cây', 'Nông nghiệp thảo nguyên', 'Thương nghiệp thảo mộc', 'Ngư nghiệp sông'],
          thuy: ['Đảo Cánh Cổng', 'Trái Thần Kì', 'Làng Ngư Nghiệp', 'Hải Đô Dưới Đáy Biển'],
          hoa: ['5 Núi Lửa + 1 Trung Tâm', 'Lò Rèn Thương Nghiệp', 'Nông nghiệp đất bazan', 'Thị trấn Hỏa Sơn'],
          tho: ['3 Ốc Đảo Xanh', 'Chăn nuôi gia súc', 'Đại Chợ Thương Đoàn', 'Ngư nghiệp hồ ốc đảo']
        };
        return {
          id,
          title: `${el.kingdom.shortName} (${el.name})`,
          en: `${el.kingdom.enName} (100× Bản Đồ)`,
          color: el.color,
          desc: `${el.kingdom.desc} ${v ? `Địch: ${v.icon} ${v.name}.` : ''}`,
          tags: ecoMap[id]
        };
      })
    ];

    const homeEl = this.hero?.element || ELEMENTS.kim;
    this.worldMapBody.innerHTML = `
      <div class="wm-quick-strip">
        <button class="wm-quick-btn" data-quick-region="capital" data-quick-spot="plaza">🏛 Quảng Trường Ngũ Hành</button>
        <button class="wm-quick-btn" data-quick-region="capital" data-quick-spot="palace_gate">👑 Cổng Hoàng Cung (20 Phòng)</button>
        <button class="wm-quick-btn" data-quick-region="capital" data-quick-spot="capital_house">🏡 Tư Dinh Thánh Đô (Nhà Bạn)</button>
        <button class="wm-quick-btn" data-quick-region="${homeEl.id}" data-quick-spot="kingdom_house">🏠 Nhà Nguyên Tố (${homeEl.kingdom.shortName})</button>
      </div>
      <div class="worldmap-grid">
        ${regions.map((r) => `
          <div class="wm-card ${this.currentRegion === r.id ? 'current' : ''}" style="--c:${r.color}">
            <div>
              <h4>${r.title}</h4>
              <div class="wm-en">${r.en}</div>
              <p class="wm-desc">${r.desc}</p>
            </div>
            <div>
              <div class="wm-tags">${r.tags.map((t) => `<span>${t}</span>`).join('')}</div>
              <button class="wm-go-btn" data-region="${r.id}" ${this.currentRegion === r.id ? 'disabled' : ''}>
                ${this.currentRegion === r.id ? '📍 Đang ở đây' : '⚡ Dịch Chuyển Ngay'}
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    this.worldMapBody.querySelectorAll('.wm-quick-btn').forEach((btn) => {
      btn.addEventListener('click', () => this.travelToRegion(btn.dataset.quickRegion, btn.dataset.quickSpot));
    });
    this.worldMapBody.querySelectorAll('.wm-go-btn:not(:disabled)').forEach((btn) => {
      btn.addEventListener('click', () => this.travelToRegion(btn.dataset.region));
    });
  }

  _closeWorldMap() {
    this.worldMapModal.classList.add('hidden');
  }

  start(heroData) {
    this.hero = heroData;
    this.questState = { talkedHerald: false, inspectedAltar: false, resonatedPortal: false };
    this.cooldowns = [0, 0, 0, 0, 0];
    this.currentRegion = 'capital';
    this.ateMiracleFruit = false;
    this.portalCooldown = 1.5;
    if (this.activeKingdom) {
      this.scene.remove(this.activeKingdom.root);
      this.activeKingdom = null;
    }
    this.capitalRoot.visible = true;
    this.interactables = this.capitalInteractables.slice();
    this.colliders = this.capitalColliders.slice();
    this._rebuildPhysicsForCurrentRegion();
    this.playerPos.set(0, 0, 19);
    this.playerVelY = 0;
    this.isGrounded = true;
    this.playerFacing = Math.PI;
    this.camYaw = 0;
    this.camPitch = 0.24;
    this.camDist = 8.4;
    this.introPanTimer = 3.2;

    this._spawnHero(heroData);
    this._setupHUD(heroData);
    this._renderQuestUI();

    document.getElementById('btn-world-mute').textContent = soundEngine.muted ? '🔇' : '🔊';
    soundEngine.startAmbience('capital');
    this._showLocationBanner('THÁNH ĐÔ NGUYÊN TỐ', 'LUMINARIA SANCTUM • Hoàng Cung 20 Phòng & Tư Dinh');

    this._showToast(`Chào mừng ${heroData.name}! Nhấn M mở Bản Đồ để thăm Hoàng Cung 20 Phòng & Tư Dinh 4 Tầng của bạn!`);

    this.running = true;
    this.clock.start();
    this._loop();

    if (heroData.initialDest) {
      const dest = heroData.initialDest;
      if (dest === 'kingdom_house') {
        this.travelToRegion(heroData.elementId, 'kingdom_house');
      } else {
        this._placePlayerAtSpot(dest);
      }
    }
  }

  stop() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.keys = {};
    this.joyVec = { x: 0, z: 0 };
    this.joySprint = false;
    this.joyPointerId = null;
    this.camPointerId = null;
    this.isDragging = false;
    this.activeTouches.clear();
    this.lastPinchDist = 0;
    if (this.joystickKnob) this.joystickKnob.style.transform = 'translate3d(0, 0, 0)';
    this.joystickBase?.classList.remove('active');
    this.questBoxEl?.classList.remove('mobile-open');
    this._closeDialogue();
    this._closeCodex();
    this._closeWorldMap();
  }

  _setupHUD(heroData) {
    const el = heroData.element;
    this.hudAvatarImg.src = el.primaryArt;
    this.hudAvatarRing.style.borderColor = el.color;
    this.hudHeroName.textContent = heroData.name;
    this.hudHeroElem.textContent = el.name;
    this.hudHeroElem.style.background = `${el.color}30`;
    this.hudHeroElem.style.color = el.color;
    this.hudWeaponName.textContent = heroData.weapon.name;
    this.hudEnergyFill.style.background = `linear-gradient(90deg, ${el.color}, #fff)`;

    this.skillDockEl.innerHTML = el.skills.map((sk, idx) => `
      <button class="skill-btn" data-idx="${idx}" style="--c:${el.color}" title="${sk.desc}">
        <span class="sk-key">${sk.key}</span>
        <span class="sk-name">${sk.name}</span>
        <span class="sk-cd" id="sk-cd-${idx}"></span>
      </button>
    `).join('');

    this.skillDockEl.querySelectorAll('.skill-btn').forEach((btn) => {
      btn.addEventListener('click', () => this._castSkill(Number(btn.dataset.idx)));
    });
  }

  _renderQuestUI() {
    const el = this.hero.element;
    this.questTitleEl.textContent = 'Ánh Sáng Thức Tỉnh Tại Luminaria Sanctum';
    const steps = [
      { done: this.questState.talkedHerald, text: 'Gặp Đại Sứ Tộc Ánh Sáng trước bậc thang Điện Ngai Vàng' },
      { done: this.questState.inspectedAltar, text: 'Cộng hưởng Đài 5 Viên Đá Nguyên Tố ở trung tâm' },
      { done: this.questState.resonatedPortal, text: `Kiểm tra Cổng ${el.kingdom.name}` }
    ];
    this.questStepsEl.innerHTML = steps.map((s) => `
      <li class="${s.done ? 'done' : ''}">
        <span>${s.done ? '✓' : '○'}</span>
        <span>${s.text}</span>
      </li>
    `).join('');
  }

  _showToast(msg) {
    this.toastEl.textContent = msg;
    this.toastEl.classList.remove('hidden');
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastEl.classList.add('hidden'), 3800);
  }

  _tryDisplacePlayer(dx, dz) {
    // Step smoothly with true 3D wall collision so dash skills NEVER clip through walls!
    const steps = 8;
    for (let s = 1; s <= steps; s++) {
      const nextX = this.playerPos.x + dx / steps;
      const nextZ = this.playerPos.z + dz / steps;
      const r = Math.hypot(nextX, nextZ);
      let blocked = false;
      if (this.currentRegion === 'capital') {
        const inInnerCanal = r > 44.6 && r < 55.4 && Math.abs(nextX) > 5.0 && Math.abs(nextZ) > 5.0;
        const inOuterCanal = r > 445 && r < 465 && Math.abs(nextX) > 9.5 && Math.abs(nextZ) > 9.5;
        blocked = r > 745 || inInnerCanal || inOuterCanal;
      } else if (this.activeKingdom) {
        blocked = r > this.activeKingdom.boundaryRadius - 2;
        if (!blocked && this.currentRegion === 'thuy' && !this.ateMiracleFruit) {
          if (this.activeKingdom.getHeight(nextX, nextZ) < -2.4) blocked = true;
        }
      }
      if (!blocked && this.physics.collidesHorizontal(nextX, nextZ, this.playerPos.y)) {
        blocked = true;
      }
      if (blocked) break;
      this.playerPos.x = nextX;
      this.playerPos.z = nextZ;
    }
  }

  _castSkill(idx) {
    if (!this.hero || idx < 0 || idx >= 5 || this.cooldowns[idx] > 0) return;
    const el = this.hero.element;
    const sk = el.skills[idx];
    this.cooldowns[idx] = sk.cooldown;
    this.attackAnim = idx === 4 ? 0.85 : idx >= 2 ? 0.65 : 0.48;
    this.attackAnimMax = this.attackAnim;

    // Distinct per-skill animation style (no more identical arm swing!)
    const animByType = {
      crossSlash: 'slash', blinkDash: 'dash', flyingSwords: 'channel', colossalCleave: 'slam', motherstoneJudgment: 'slam',
      bloomSeed: 'channel', thornWall: 'channel', healingSanctuary: 'channel', ancientRoots: 'slam', worldTreeGenesis: 'channel',
      tripleHydroLance: 'thrust', tidalSurf: 'dash', twinWaterDragons: 'thrust', geyserPlunge: 'launch', leviathanTsunami: 'channel',
      solarSpiralShot: 'snipe', phoenixBackflip: 'backflip', solarRailbeam: 'snipe', phoenixSwoop: 'snipe', fiveVolcanoes: 'channel',
      fissureSmash: 'slam', meteorLeapSlam: 'slam', sandstoneBastion: 'slam', quicksandFists: 'channel', titanHammerDrop: 'slam'
    };
    this.skillAnimType = animByType[sk.type] || 'slash';
    soundEngine.playSkillSFX(el.id, idx === 4 ? 3 : idx >= 2 ? 2 : 1);

    const castOrigin = this.playerPos.clone();
    const fwd = new THREE.Vector3(Math.sin(this.playerFacing), 0, Math.cos(this.playerFacing));

    // Distinct physical movement mechanics per element!
    if (el.id === 'kim' && idx === 1) {
      // [2] Thuấn Bộ Kiếm Ảnh: high-speed 10m golden blink-dash forward!
      this._tryDisplacePlayer(fwd.x * 10.0, fwd.z * 10.0);
    } else if (el.id === 'thuy' && idx === 1) {
      // [2] Lướt Sóng Bạch Triều: physically surfs 11m forward!
      this._tryDisplacePlayer(fwd.x * 11.0, fwd.z * 11.0);
    } else if (el.id === 'thuy' && idx === 3) {
      // [Q] Thủy Trụ Phóng Không: launches hero 7m skyward on ocean geyser!
      this.playerVelY = 15.6;
      this.isGrounded = false;
    } else if (el.id === 'hoa' && idx === 1) {
      // [2] Phượng Vũ Hậu Nhảy: acrobatic backflip 7m backward while dropping magma bombs!
      this._tryDisplacePlayer(-fwd.x * 7.0, -fwd.z * 7.0);
      this.playerVelY = 7.4;
      this.isGrounded = false;
    } else if (el.id === 'tho' && idx === 1) {
      // [2] Nhảy Búa Thiên Thạch: leaps forward into heavy crater slam!
      this._tryDisplacePlayer(fwd.x * 5.2, fwd.z * 5.2);
      this.playerVelY = 9.5;
      this.isGrounded = false;
    }

    if (idx === 4) this.cameraShake = 0.45;
    else if (idx === 3 || (el.id === 'tho' && idx <= 1)) this.cameraShake = 0.22;

    spawnBespokeSkillVFX({
      scene: this.scene,
      vfxEffects: this.vfxEffects,
      element: el,
      skillIdx: idx,
      playerPos: castOrigin,
      playerFacing: this.playerFacing
    });

    const icons = ['⚔', '⚡', '✦', '💥', '👑'];
    this._showToast(`${icons[idx]} ${sk.name}`);
  }

  _triggerInteract(item) {
    soundEngine.playUIClick();
    if (item.type === 'npc') {
      const lines = item.npc.getDialogue(this.hero);
      this._openDialogue(item.npc.name, item.npc.role, lines, () => {
        if (item.npc.id === 'light_herald' && !this.questState.talkedHerald) {
          this.questState.talkedHerald = true;
          this._renderQuestUI();
          this._showToast('✓ Hoàn thành: Hội kiến Đại Sứ Tộc Ánh Sáng!');
        }
      });
    } else if (item.type === 'throne') {
      soundEngine.playElementSelect('kim');
      const boss = DARK_VILLAINS[5];
      this._openDialogue(
        'Ngai Vàng Hoàng Kim — Throne of Luminance',
        'Biểu Tượng Trị Vì Của Tộc Ánh Sáng',
        [
          'Ngai Vàng 6 Cánh tỏa ánh thái dương — nơi Tộc Ánh Sáng điều phối hòa bình, thương mại và liên minh giữa 5 Đại Vương Quốc: Stonework, Naturalia, Oceana, Ignis Caldera và Terrasand Oasis.',
          `Cảnh báo tối mật từ Điện Quang Minh: ${boss.icon} ${boss.name} (${boss.power}) cùng 5 Tướng Hắc Ám đang nhắm thẳng vào Thánh Đô Nguyên Tố và 5 Viên Đá Thần!`
        ],
        null,
        { img: boss.art, tag: `${boss.icon} Mối Đe Dọa Tối Thượng: ${boss.name}`, color: boss.color }
      );
    } else if (item.type === 'altar') {
      soundEngine.playElementSelect(this.hero.elementId);
      this._openDialogue(
        'Đài Cộng Hưởng Ngũ Hành Bảo Thạch',
        'Thánh Tích Trung Tâm Thánh Đô Nguyên Tố (Luminaria Sanctum)',
        [
          'Năm Viên Đá Nguyên Tố — Kim vàng, Mộc xanh lá, Thủy xanh dương, Hỏa đỏ và Thổ nâu — đang phát sáng đồng điệu với sức mạnh trong cơ thể bạn.',
          `Viên ${this.hero.element.stoneName} trên vai bạn cộng hưởng mạnh mẽ! Nhấn phím C bất kỳ lúc nào để mở Cẩm Nang xem toàn bộ tạo hình nhân vật, 25 vũ khí, 5 Viên Đá và Hồ sơ 6 Đại Phản Diện.`
        ],
        () => {
          if (!this.questState.inspectedAltar) {
            this.questState.inspectedAltar = true;
            this._renderQuestUI();
            this._showToast('✓ Hoàn thành: Cộng hưởng Đài Ngũ Hành Bảo Thạch!');
          }
        }
      );
    } else if (item.type === 'portal') {
      const el = ELEMENTS[item.elementId];
      const villain = DARK_VILLAINS.find((v) => v.targetElementId === item.elementId);
      soundEngine.playElementSelect(item.elementId);
      this._openDialogue(
        `Cổng Dịch Chuyển — ${el.kingdom.name}`,
        `${el.name} • ${el.kingdom.landmark}`,
        [
          el.kingdom.desc,
          villain
            ? `⚠ Tình báo chiến sự: ${villain.icon} ${villain.name} (Màu ${villain.colorName} — ${villain.power}) đang đe dọa ${el.kingdom.shortName}!`
            : `Bảo thạch trấn giữ: ${el.stoneName}.`,
          `Bạn có muốn bước qua cánh cổng để dịch chuyển trực tiếp sang bản đồ 3D rộng lớn của ${el.kingdom.name} ngay bây giờ không?`
        ],
        () => this.travelToRegion(item.elementId),
        villain ? { img: villain.art, tag: `${villain.icon} Tướng Địch: ${villain.name}`, color: villain.color } : null,
        { label: `⚡ Dịch chuyển sang ${el.kingdom.shortName}`, onClick: () => this.travelToRegion(item.elementId) }
      );
    } else if (item.type === 'return_capital') {
      this.travelToRegion('capital');
    } else if (item.type === 'lore_spot') {
      soundEngine.playElementSelect(this.hero?.elementId || 'kim');
      this._openDialogue(item.speaker, item.role, item.lines);
    } else if (item.type === 'miracle_fruit') {
      soundEngine.playElementSelect('thuy');
      this.ateMiracleFruit = true;
      this._openDialogue(
        'Cây Trái Thần Kì (Miracle Aqua-Fruit)',
        'Bảo Vật Của Đảo Cánh Cổng — Oceana Kingdom',
        [
          'Bạn đã thưởng thức Trái Thần Kì tỏa ánh xanh ngọc mát lạnh! Một lớp hào quang bọt khí bao bọc cơ thể giúp bạn hô hấp và di chuyển tự do dưới lòng đại dương.',
          'Hãy đi về phía Bắc rời khỏi bãi cát Đảo Cánh Cổng để tiến thẳng xuống Hải Đô Dưới Đáy Biển (Oceana Abyssal) thăm chợ ngọc trai và rạn san hô!'
        ]
      );
      this._showToast('🫧 Đã ăn Trái Thần Kì! Bạn có thể đi thẳng xuống đáy đại dương!');
    }
  }

  _openDialogue(speaker, role, lines, onDone, portrait = null, extraAction = null) {
    this.dialogueQueue = { speaker, role, lines, idx: 0, onDone, extraAction };
    if (portrait && this.dialoguePortraitWrap) {
      this.dialoguePortraitImg.src = portrait.img;
      this.dialoguePortraitTag.textContent = portrait.tag;
      this.dialoguePortraitWrap.style.setProperty('--c', portrait.color || '#a855f7');
      this.dialoguePortraitWrap.classList.remove('hidden');
    } else if (this.dialoguePortraitWrap) {
      this.dialoguePortraitWrap.classList.add('hidden');
    }
    this.dialogueModal.classList.remove('hidden');
    this._renderDialogueStep();
  }

  _renderDialogueStep() {
    if (!this.dialogueQueue) return;
    const { speaker, role, lines, idx, extraAction } = this.dialogueQueue;
    this.dialogueSpeaker.textContent = speaker;
    this.dialogueRole.textContent = role;
    this.dialogueText.textContent = lines[idx];
    const isLast = idx >= lines.length - 1;
    this.dialogueActions.innerHTML = `
      ${extraAction ? `<button class="dialogue-teleport-btn" id="btn-dlg-extra">${extraAction.label}</button>` : ''}
      <button class="dialogue-next-btn" id="btn-dlg-next">
        ${isLast ? (extraAction ? 'Đóng' : 'Kết thúc hội thoại (E)') : `Tiếp theo (${idx + 1}/${lines.length}) →`}
      </button>
    `;
    if (extraAction) {
      document.getElementById('btn-dlg-extra').addEventListener('click', () => extraAction.onClick());
    }
    document.getElementById('btn-dlg-next').addEventListener('click', () => {
      if (isLast && extraAction) this._closeDialogue();
      else this._advanceDialogue();
    });
  }

  _advanceDialogue() {
    if (!this.dialogueQueue) return;
    soundEngine.playUIClick();
    this.dialogueQueue.idx++;
    if (this.dialogueQueue.idx >= this.dialogueQueue.lines.length) {
      const cb = this.dialogueQueue.onDone;
      this._closeDialogue();
      cb?.();
    } else {
      this._renderDialogueStep();
    }
  }

  _closeDialogue() {
    this.dialogueQueue = null;
    this.dialogueModal.classList.add('hidden');
  }

  _openCodex() {
    this.codexModal.classList.remove('hidden');
    const el = this.hero.element;
    this.codexBody.innerHTML = `
      <div class="codex-grid">
        <div class="codex-card wide">
          <h4>Bộ 5 Viên Đá Nguyên Tố & Ngũ Đại Vương Quốc</h4>
          <img src="./assets/stones/bo_5_vien_da_ngu_hanh.jpg" alt="5 Viên Đá" />
          <div class="codex-kingdom-tags">
            ${ELEMENT_ORDER.map((id) => `<span style="--c:${ELEMENTS[id].color}"><b>${ELEMENTS[id].kingdom.shortName}</b> (${ELEMENTS[id].kingdom.enName})</span>`).join('')}
          </div>
        </div>
        <div class="codex-card">
          <h4>Nhân vật đang nhập vai: ${this.hero.name} (${el.name})</h4>
          <img src="${el.primaryArt}" alt="${el.name}" />
        </div>
        <div class="codex-card">
          <h4>Kho 5 Cấp ${el.weaponType}</h4>
          <img src="${el.weaponSheet}" alt="${el.weaponType}" />
        </div>
        <div class="codex-card wide">
          <h4>Render 3D Trọn Bộ 5 Chiêu Thức Độc Bản — ${el.name} <a href="./render-studio.html?mode=skill_sheet&el=${el.id}" target="_blank" style="color:${el.color};margin-left:10px;font-size:12px;">[Mở 3D Render Studio ↗]</a></h4>
          <img src="${el.skillsSheetArt}" alt="5 Chiêu Thức ${el.name}" />
        </div>
        <div class="codex-card wide">
          <h4>Bản Vẽ Đa Góc Độ Nhân Vật — ${el.name} (2D Anime Turnaround • Trước • Nghiêng 90° • Sau • 3/4)</h4>
          <img src="${el.turnaroundArt}" alt="Turnaround ${el.name}" />
        </div>
        <div class="codex-card wide">
          <h4>Render 3D Đa Góc Độ Nhân Vật & Vũ Khí Trong Game — ${el.name}</h4>
          <img src="${el.render3dCharArt}" alt="Render 3D Nhân vật ${el.name}" style="margin-bottom:10px;" />
          <img src="${el.render3dWeaponArt}" alt="Render 3D Vũ khí ${el.name}" />
        </div>
        <div class="codex-card wide">
          <h4>Bản Vẽ Kỹ Thuật Đa Góc Độ Vũ Khí Trấn Phái — ${el.weapons[4].name}</h4>
          <img src="${el.weaponMultiAngleArt}" alt="Weapon Blueprint ${el.name}" />
        </div>
        <div class="codex-card wide">
          <h4>Dàn 5 Nhân Vật Phiên Bản Giới Tính Thứ 2 & Thời Trang Các Tộc</h4>
          <img src="./assets/characters/06_ngu_hanh_ban_gioi_tinh_thu_2.jpg" alt="Bản giới tính 2" />
        </div>
        <div class="codex-card wide">
          <h4>Hồ Sơ 6 Đại Phản Diện — Thế Lực Hắc Ám</h4>
          <div class="codex-villains-grid">
            ${DARK_VILLAINS.map((v) => `
              <div class="codex-villain-item" style="--c:${v.color}">
                <img src="${v.art}" alt="${v.name}" />
                <div class="cv-meta">
                  <strong>${v.icon} ${v.order}. ${v.name}</strong>
                  <span class="cv-color">${v.colorName}</span>
                  <p>${v.power}</p>
                  <small>Mục tiêu: ${v.targetKingdom}</small>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
      <div class="codex-factions">
        <div>
          <h5>Phe Thiện — Hệ Phụ Đồng Minh</h5>
          ${SUB_ELEMENTS.light.map((s) => `<p><strong style="color:${s.color}">✦ ${s.name}:</strong> ${s.desc}</p>`).join('')}
        </div>
        <div>
          <h5>Phe Ác — Thế Lực Hắc Ám</h5>
          ${SUB_ELEMENTS.dark.map((s) => `<p><strong style="color:${s.color}">☠ ${s.name}:</strong> ${s.desc}</p>`).join('')}
        </div>
      </div>
    `;
  }

  _closeCodex() {
    this.codexModal.classList.add('hidden');
  }

  _loop() {
    if (!this.running) return;
    this.rafId = requestAnimationFrame(() => this._loop());
    const dt = Math.min(0.05, this.clock.getDelta());
    const t = this.clock.elapsedTime;

    this._updateWorldAnimations(dt, t);
    this._updatePlayer(dt, t);
    this._updateCamera(dt);
    this._updateVFX(dt);
    this._updateInteractables();
    this._updateCooldownUI(dt);
    this._drawMinimap();

    this.composer.render();
  }

  _updateWorldAnimations(dt, t) {
    this.skyMat.uniforms.uTime.value = t;

    // Animated Water Shaders
    for (const wMat of this.waterShaders) {
      wMat.uniforms.uTime.value = t;
    }

    // Rotating Golden Sun-Halo Rings (Throne Halo + 3 Cathedral Top Rings)
    if (this.sunRings.length >= 4) {
      this.sunRings[0].rotation.z = t * 0.45;
      this.sunRings[1].rotation.y = t * 0.3;
      this.sunRings[1].rotation.x = Math.sin(t * 0.5) * 0.24;
      this.sunRings[2].rotation.y = -t * 0.48;
      this.sunRings[2].rotation.z = Math.cos(t * 0.4) * 0.3;
      this.sunRings[3].rotation.y = t * 0.9;
    }

    // Flickering Golden & Fire Braziers
    for (let i = 0; i < this.braziers.length; i++) {
      const b = this.braziers[i];
      b.scale.y = 1.35 + Math.sin(t * 8.5 + i * 1.7) * 0.22;
      b.rotation.y = t * 1.8 + i;
    }

    // Floating crystals, real 5 stones & markers
    for (const c of this.floatingCrystals) {
      c.mesh.position.y = c.baseY + Math.sin(t * c.speed + c.phase) * 0.22;
      if (!c.isSprite) c.mesh.rotation.y += dt * 1.1;
    }

    // Swaying realistic lush trees & palms
    for (const tr of this.animatedTrees) {
      if (tr.mesh.userData.foliage) {
        tr.mesh.userData.foliage.rotation.z = Math.sin(t * 1.25 + tr.phase) * 0.028;
        tr.mesh.userData.foliage.rotation.x = Math.cos(t * 0.95 + tr.phase) * 0.018;
      }
    }

    // Swirling GLSL kingdom portal vortices
    for (const p of this.animatedPortals) {
      p.mat.uniforms.uTime.value = t;
      p.ring.rotation.z += dt * 0.75;
    }

    // NPC Light Halo gentle rotation
    for (const rig of this.npcRigs) {
      if (rig.group.userData.halo) {
        rig.group.userData.halo.rotation.z = t * 0.45;
      }
    }

    // Drifting sunlit blossom petals & golden motes
    if (this.ambientPetals) {
      this.ambientPetals.rotation.y = t * 0.022;
    }

    // Gliding Wooden Merchant Cargo Barges around the Imperial Canal!
    for (const b of this.barges) {
      b.angle += b.speed * dt;
      b.mesh.position.set(
        Math.sin(b.angle) * b.radius,
        -0.24 + Math.sin(t * 2.2 + b.angle) * 0.04,
        Math.cos(b.angle) * b.radius
      );
      b.mesh.rotation.y = b.angle + Math.PI / 2;
    }

    // 26 Multi-Tribe Citizens & Merchants strolling organically across plazas & commercial streets!
    for (const c of this.citizens) {
      c.walkT += dt * 7.0;
      let cx = 0;
      let cz = 0;
      let facing = 0;

      if (c.route.type === 'circle') {
        const a = c.phase + t * c.route.speed;
        cx = Math.cos(a) * c.route.r;
        cz = Math.sin(a) * c.route.r;
        const dir = c.route.speed >= 0 ? 1 : -1;
        facing = Math.atan2(-Math.sin(a) * dir, Math.cos(a) * dir);
      } else {
        const len = Math.hypot(c.route.x2 - c.route.x1, c.route.z2 - c.route.z1);
        const cycle = ((t * c.route.speed + c.phase * 9) % (len * 2)) / len;
        const u = cycle <= 1 ? cycle : 2 - cycle;
        cx = c.route.x1 + (c.route.x2 - c.route.x1) * u;
        cz = c.route.z1 + (c.route.z2 - c.route.z1) * u;
        const sign = cycle <= 1 ? 1 : -1;
        facing = Math.atan2((c.route.x2 - c.route.x1) * sign, (c.route.z2 - c.route.z1) * sign);
      }

      c.rig.group.position.set(cx, 0, cz);
      c.rig.group.rotation.y = facing;
      const sw = Math.sin(c.walkT) * 0.44;
      c.rig.leftLeg.rotation.x = sw;
      c.rig.rightLeg.rotation.x = -sw;
      c.rig.leftArm.rotation.x = -sw * 0.65;
      c.rig.rightArm.rotation.x = sw * 0.65;
    }

    // Spin Capital Agricultural Windmills & Animate Hero Villa Crystals / Fireplace!
    for (const rot of this.capitalWindmills) {
      rot.rotation.z -= dt * 0.75;
    }
    for (const hr of this.capitalHouseAnimRefs) {
      if (hr.type === 'float') {
        hr.mesh.position.y = hr.baseY + Math.sin(t * 2.4) * 0.18;
        hr.mesh.rotation.y += dt * 1.1;
      } else if (hr.type === 'flame') {
        hr.mesh.scale.setScalar(0.85 + Math.sin(t * 14) * 0.18);
      }
    }

    // Active 100x Kingdom Animations (villagers, floating crystals, return portal, windmills, swimming fish!)
    if (this.currentRegion !== 'capital' && this.activeKingdom) {
      const kd = this.activeKingdom;
      for (const ao of kd.animatedObjects) {
        if (ao.type === 'portal') ao.mat.uniforms.uTime.value = t;
        else if (ao.type === 'float') {
          ao.mesh.position.y = ao.baseY + Math.sin(t * 2.2 + ao.phase) * 0.45;
          ao.mesh.rotation.y += dt * 0.8;
        }
      }
      for (const rot of kd.windmills) rot.rotation.z -= dt * 0.85;
      if (kd.crystalOceanMat) {
        kd.crystalOceanMat.uniforms.uTime.value = t;
        const targetVis = this.ateMiracleFruit ? 1.0 : 0.0;
        kd.crystalOceanMat.uniforms.uCrystalVision.value += (targetVis - kd.crystalOceanMat.uniforms.uCrystalVision.value) * Math.min(1, dt * 3.0);
      }
      for (const f of kd.swimmingFish) {
        const a = f.phase + t * f.speed;
        const fx = f.cx + Math.cos(a) * f.r;
        const fz = f.cz + Math.sin(a) * f.r;
        f.mesh.position.set(fx, f.y + Math.sin(t * 2 + f.phase) * 0.8, fz);
        f.mesh.rotation.y = -a;
      }
      for (const v of kd.villagers) {
        v.walkT += dt * 6.5;
        const a = v.phase + t * v.speed;
        const vx = Math.cos(a) * v.r;
        const vz = v.centerZ + Math.sin(a) * v.r;
        const vy = kd.getHeight(vx, vz);
        v.rig.group.position.set(vx, vy, vz);
        const dir = v.speed >= 0 ? 1 : -1;
        v.rig.group.rotation.y = Math.atan2(-Math.sin(a) * dir, Math.cos(a) * dir);
        const sw = Math.sin(v.walkT) * 0.42;
        v.rig.leftLeg.rotation.x = sw;
        v.rig.rightLeg.rotation.x = -sw;
        v.rig.leftArm.rotation.x = -sw * 0.6;
        v.rig.rightArm.rotation.x = sw * 0.6;
      }
    }
  }

  _updatePlayer(dt, t) {
    if (!this.playerRig) return;
    if (this.portalCooldown > 0) this.portalCooldown = Math.max(0, this.portalCooldown - dt);

    const modalOpen =
      !this.dialogueModal.classList.contains('hidden') ||
      !this.codexModal.classList.contains('hidden') ||
      !this.worldMapModal.classList.contains('hidden');
    let moveX = 0;
    let moveZ = 0;

    if (!modalOpen && this.introPanTimer <= 0.6) {
      if (this.keys['w'] || this.keys['arrowup']) moveZ -= 1;
      if (this.keys['s'] || this.keys['arrowdown']) moveZ += 1;
      if (this.keys['a'] || this.keys['arrowleft']) moveX -= 1;
      if (this.keys['d'] || this.keys['arrowright']) moveX += 1;
      if (Math.abs(this.joyVec.x) > 0.1 || Math.abs(this.joyVec.z) > 0.1) {
        moveX += this.joyVec.x;
        moveZ += this.joyVec.z;
      }
    }

    const inputMag = Math.min(1, Math.hypot(moveX, moveZ));
    const moving = inputMag > 0.08;
    const sprinting = this.keys['shift'] || this.speedStride || this.joySprint;
    const baseSpeed = this.speedStride ? 55.0 : (this.keys['shift'] || this.joySprint) ? 20.0 : 10.5;
    const speed = baseSpeed * Math.max(0.35, inputMag);

    let dx = 0;
    let dz = 0;
    if (moving) {
      const inputAngle = Math.atan2(moveX, moveZ);
      const worldAngle = this.camYaw + inputAngle;
      dx = Math.sin(worldAngle) * speed * dt;
      dz = Math.cos(worldAngle) * speed * dt;

      let diff = worldAngle - this.playerFacing;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.playerFacing += diff * Math.min(1, dt * 12);
      this.walkCycle += dt * (sprinting ? 14 : 9);
    } else {
      this.walkCycle *= 0.86;
    }

    const extraBlockCheck = (nx, nz, footY) => {
      const distFromCenter = Math.hypot(nx, nz);
      if (this.currentRegion === 'capital') {
        const inInnerCanal = footY > -0.5 && distFromCenter > 44.6 && distFromCenter < 55.4 && Math.abs(nx) > 5.0 && Math.abs(nz) > 5.0;
        const inOuterCanal = footY > -0.5 && distFromCenter > 445 && distFromCenter < 465 && Math.abs(nx) > 9.5 && Math.abs(nz) > 9.5;
        return distFromCenter > 748 || inInnerCanal || inOuterCanal;
      }
      if (this.activeKingdom) {
        if (distFromCenter > this.activeKingdom.boundaryRadius) return true;
        if (this.currentRegion === 'thuy' && !this.ateMiracleFruit) {
          const nextY = this.activeKingdom.getHeight(nx, nz);
          if (nextY < -2.4 && footY > -2.5) {
            this._showToast('🌊 Hãy ăn Trái Thần Kì (phím E ở cây xanh phát sáng trên Đảo Cánh Cổng) để thở dưới đáy đại dương!');
            return true;
          }
        }
      }
      return false;
    };

    // TRUE 3D MULTI-FLOOR GRAVITY, STAIR CLIMBING, SOLID WALL SLIDING & CEILING COLLISION!
    const physRes = this.physics.moveAndCollide({
      pos: this.playerPos,
      velY: this.playerVelY,
      isGrounded: this.isGrounded,
      dx,
      dz,
      dt,
      getBaseTerrainY: (x, z) => this._getGroundHeight(x, z),
      extraBlockCheck
    });
    this.playerVelY = physRes.velY;
    this.isGrounded = physRes.isGrounded;

    // Live Interior Room & Floor HUD Badge (Palace 20 Rooms & Hero Multi-Floor Villas!)
    const room = this.physics.getRoomAt(this.playerPos.x, this.playerPos.y, this.playerPos.z);
    const roomKey = room ? `${room.building}|${room.floor}|${room.room}` : '';
    if (roomKey !== this.lastRoomKey) {
      this.lastRoomKey = roomKey;
      if (this.roomBadgeEl) {
        if (room) {
          this.roomBadgeEl.innerHTML = `<strong>${room.building}</strong> • ${room.floor} — ${room.room}`;
          this.roomBadgeEl.classList.remove('hidden');
        } else {
          this.roomBadgeEl.classList.add('hidden');
        }
      }
    }

    // Dynamic CRYSTAL-CLEAR Underwater Atmosphere once Miracle Fruit is eaten in Oceana Kingdom!
    if (this.currentRegion === 'thuy') {
      const underwater = this.playerPos.y < -0.8;
      if (underwater && this.ateMiracleFruit) {
        // Crystal-clear sunlit turquoise underwater vision (>600m visibility along the Pearl Seabed Highway!)
        this.scene.fog.color.setHex(0x2fb3d9);
        this.scene.fog.density = 0.00082;
      } else if (underwater) {
        this.scene.fog.color.setHex(0x167fa6);
        this.scene.fog.density = 0.0018;
      } else {
        this.scene.fog.color.setHex(0xc2ecff);
        this.scene.fog.density = 0.00065;
      }
    }

    this.playerRig.group.position.copy(this.playerPos);
    this.playerRig.group.rotation.y = this.playerFacing;
    this.playerRig.group.rotation.x = 0;

    // Articulated leg, arm & ponytail bounce animation
    const swing = moving ? Math.sin(this.walkCycle) * 0.56 : 0;
    this.playerRig.leftLeg.rotation.x = swing;
    this.playerRig.rightLeg.rotation.x = -swing;
    this.playerRig.leftArm.rotation.x = -swing * 0.72;
    this.playerRig.leftArm.rotation.z = 0;
    this.playerRig.rightArm.rotation.z = 0;

    if (this.attackAnim > 0) {
      this.attackAnim = Math.max(0, this.attackAnim - dt);
      const maxA = this.attackAnimMax || 0.48;
      const p = 1 - this.attackAnim / maxA;
      const s = Math.sin(p * Math.PI);
      const style = this.skillAnimType || 'slash';
      if (style === 'slam') {
        // Two-handed heavy overhead cleave / warhammer smash!
        const slamAng = p < 0.35 ? -(p / 0.35) * 2.8 : -2.8 + ((p - 0.35) / 0.65) * 3.4;
        this.playerRig.rightArm.rotation.x = slamAng;
        this.playerRig.leftArm.rotation.x = slamAng * 0.85;
        this.playerRig.group.rotation.x = p > 0.35 ? Math.sin((p - 0.35) * Math.PI) * 0.25 : -0.15;
      } else if (style === 'channel') {
        // Mystic casting pose: both arms spread & raised skyward!
        this.playerRig.rightArm.rotation.x = -s * 2.3;
        this.playerRig.leftArm.rotation.x = -s * 2.1;
        this.playerRig.rightArm.rotation.z = -s * 0.45;
        this.playerRig.leftArm.rotation.z = s * 0.45;
      } else if (style === 'snipe') {
        // Bow draw sniper stance: left arm forward aiming, right arm pulling string back!
        this.playerRig.leftArm.rotation.x = -s * 1.6;
        this.playerRig.rightArm.rotation.x = -s * 1.55;
        this.playerRig.rightArm.rotation.z = -s * 0.65;
      } else if (style === 'backflip') {
        // Full 360° acrobatic backward somersault!
        this.playerRig.group.rotation.x = -p * Math.PI * 2;
        this.playerRig.leftArm.rotation.x = -1.6;
        this.playerRig.rightArm.rotation.x = -1.6;
      } else if (style === 'thrust') {
        // Rapid forward trident lunging thrust!
        this.playerRig.rightArm.rotation.x = -s * 1.95;
        this.playerRig.leftArm.rotation.x = s * 0.6;
        this.playerRig.group.rotation.x = s * 0.22;
      } else if (style === 'dash') {
        // Low aerodynamic dash / wave-surf lean!
        this.playerRig.group.rotation.x = s * 0.32;
        this.playerRig.rightArm.rotation.x = s * 1.1;
        this.playerRig.leftArm.rotation.x = -s * 0.85;
      } else {
        // Crisp X-cross diagonal sword slash!
        this.playerRig.rightArm.rotation.x = -s * 2.25;
        this.playerRig.rightArm.rotation.z = Math.cos(p * Math.PI) * 0.75;
      }
    } else {
      this.playerRig.rightArm.rotation.x = swing * 0.6 - 0.14;
    }

    if (this.playerRig.ponytailPivot) {
      this.playerRig.ponytailPivot.rotation.x = moving ? 0.25 + Math.abs(Math.sin(this.walkCycle)) * 0.22 : Math.sin(t * 2.0) * 0.05;
    }

    // Real vertex-waving cloth cape animation!
    const cape = this.playerRig.cape;
    if (cape && cape.userData.basePos) {
      const posAttr = cape.geometry.attributes.position;
      const base = cape.userData.basePos;
      const flutter = moving ? (sprinting ? 1.0 : 0.62) : 0.18;
      for (let i = 0; i < posAttr.count; i++) {
        const bx = base[i * 3];
        const by = base[i * 3 + 1]; // 0 at shoulders down to -1.32 at hem
        const fall = Math.min(1, Math.abs(by) / 1.32);
        const wave = Math.sin(t * (moving ? 9.5 : 3.2) - fall * 4.2 + bx * 3.0) * 0.12 * fall * flutter;
        const lift = -(fall * fall) * (0.14 + flutter * 0.45);
        posAttr.setZ(i, lift + wave);
      }
      posAttr.needsUpdate = true;
    }

    // Orbiting REAL Elemental Stone beside left shoulder
    if (this.playerRig.stoneOrb) {
      this.playerRig.stoneOrb.position.y = 1.98 + Math.sin(t * 3.0) * 0.14;
    }

    // Keep Directional Sun Shadows centered crisply around the hero across the entire 230m metropolis!
    if (this.sunLight) {
      this.sunLight.position.set(this.playerPos.x + 42, 72, this.playerPos.z - 55);
      this.sunLight.target.position.copy(this.playerPos);
      this.sunLight.target.updateMatrixWorld();
    }

    // Update live District / Kingdom Zone Name HUD!
    let distName = '';
    if (this.currentRegion === 'capital') {
      distName = getCapitalDistrictName(this.playerPos.x, this.playerPos.z);
    } else {
      const el = ELEMENTS[this.currentRegion];
      if (this.currentRegion === 'thuy') {
        distName = this.playerPos.y < -2.0
          ? 'Hải Đô Dưới Đáy Biển • Oceana Abyssal'
          : 'Đảo Cánh Cổng & Làng Ngư Nghiệp • Gate Isle';
      } else {
        distName = `${el.kingdom.shortName} • ${el.kingdom.enName}`;
      }
    }
    if (distName !== this.lastDistrict) {
      this.lastDistrict = distName;
      if (this.minimapLabelEl) {
        this.minimapLabelEl.textContent = distName.split(' • ')[0];
      }
      if (this.introPanTimer <= 0) {
        this._showToast(`📍 ${distName}`);
      }
    }
  }

  _updateCamera(dt) {
    if (this.introPanTimer > 0) {
      this.introPanTimer = Math.max(0, this.introPanTimer - dt);
      const p = 1 - this.introPanTimer / 3.4;
      const ease = 1 - Math.pow(1 - p, 3);
      // Panoramic metropolis fly-in showcasing our Monumental 106m Grand Royal Palace, Canal Ring & 5 Portals!
      const startPos = new THREE.Vector3(64, 52, 24);
      const endPos = new THREE.Vector3(
        this.playerPos.x + Math.sin(this.camYaw) * this.camDist,
        this.playerPos.y + 3.6,
        this.playerPos.z + Math.cos(this.camYaw) * this.camDist
      );
      this.camera.position.lerpVectors(startPos, endPos, ease);
      const look = new THREE.Vector3(0, 22 * (1 - ease) + 1.65 * ease, -98 * (1 - ease) + this.playerPos.z * ease);
      this.camera.lookAt(look);
      return;
    }

    const target = new THREE.Vector3(this.playerPos.x, this.playerPos.y + 1.65, this.playerPos.z);
    const camX = target.x + Math.sin(this.camYaw) * Math.cos(this.camPitch) * this.camDist;
    const camY = Math.max(this.playerPos.y + 0.6, target.y + Math.sin(this.camPitch) * this.camDist + 0.45);
    const camZ = target.z + Math.cos(this.camYaw) * Math.cos(this.camPitch) * this.camDist;

    // Smart 3D Indoor Camera Pull-In so Walls & Ceilings Never Obstruct View inside Houses or the 20 Palace Rooms!
    const safePos = this.physics.clampCameraPosition(target, new THREE.Vector3(camX, camY, camZ));
    this.camera.position.lerp(safePos, Math.min(1, dt * 12));
    if (this.cameraShake > 0) {
      this.cameraShake = Math.max(0, this.cameraShake - dt * 1.4);
      const amp = this.cameraShake * 0.45;
      this.camera.position.x += (Math.random() - 0.5) * amp;
      this.camera.position.y += (Math.random() - 0.5) * amp;
    }
    this.camera.lookAt(target);
  }

  _updateVFX(dt) {
    for (let i = this.vfxEffects.length - 1; i >= 0; i--) {
      const fx = this.vfxEffects[i];
      fx.age += dt;
      if (fx.age >= fx.maxAge) {
        this.scene.remove(fx.mesh);
        fx.mesh.traverse?.((obj) => {
          obj.geometry?.dispose?.();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose?.());
          else obj.material?.dispose?.();
        });
        this.vfxEffects.splice(i, 1);
      } else {
        fx.update(dt, fx.age, fx.maxAge);
      }
    }
  }

  _updateInteractables() {
    if (
      !this.dialogueModal.classList.contains('hidden') ||
      !this.codexModal.classList.contains('hidden') ||
      !this.worldMapModal.classList.contains('hidden')
    ) {
      this.interactPromptEl.classList.add('hidden');
      return;
    }

    let best = null;
    let bestDist = Infinity;
    for (const item of this.interactables) {
      const d = Math.hypot(this.playerPos.x - item.pos.x, this.playerPos.z - item.pos.z);
      const dy = Math.abs(this.playerPos.y - (item.pos.y || 0));
      if (dy > 3.2) continue;
      // WALK DIRECTLY INTO PORTAL CENTER (< 2.6m) TO TELEPORT IMMEDIATELY!
      if (this.portalCooldown <= 0 && d < 2.6) {
        if (item.type === 'portal') {
          this.travelToRegion(item.elementId);
          return;
        }
        if (item.type === 'return_capital') {
          this.travelToRegion('capital');
          return;
        }
      }
      if (d <= item.radius && d < bestDist) {
        best = item;
        bestDist = d;
      }
    }
    this.nearestInteractable = best;
    if (best) {
      this.interactLabelEl.textContent = best.label;
      this.interactPromptEl.classList.remove('hidden');
    } else {
      this.interactPromptEl.classList.add('hidden');
    }
  }

  _updateCooldownUI(dt) {
    for (let i = 0; i < 5; i++) {
      if (this.cooldowns[i] > 0) {
        this.cooldowns[i] = Math.max(0, this.cooldowns[i] - dt);
      }
      const el = document.getElementById(`sk-cd-${i}`);
      if (el) {
        el.textContent = this.cooldowns[i] > 0.05 ? `${this.cooldowns[i].toFixed(1)}s` : '';
        el.parentElement?.classList.toggle('cooling', this.cooldowns[i] > 0.05);
      }
    }
  }

  _drawMinimap() {
    const ctx = this.minimapCtx;
    const S = 168;
    const mid = S / 2;

    ctx.clearRect(0, 0, S, S);
    ctx.fillStyle = 'rgba(12, 16, 28, 0.90)';
    ctx.beginPath();
    ctx.arc(mid, mid, mid - 2, 0, Math.PI * 2);
    ctx.fill();

    if (this.currentRegion === 'capital') {
      // Dynamic Zoom Minimap: zoom in when near Plaza/Inner City, zoom out when exploring 50x Outer Suburbs/Farmlands!
      const playerR = Math.hypot(this.playerPos.x, this.playerPos.z);
      const scale = playerR > 160 ? 0.105 : 0.42;

      // Outer 50x Wall Ring (R=760) & Outer Canal (R=455) & Inner Canal (R=50)
      ctx.strokeStyle = 'rgba(220, 200, 150, 0.48)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(mid, mid, 760 * scale, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(mid, mid, 455 * scale, 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineWidth = Math.max(2, 5 * scale);
      ctx.beginPath();
      ctx.arc(mid, mid, 50 * scale, 0, Math.PI * 2);
      ctx.stroke();

      // 4 Radial Highways
      ctx.strokeStyle = 'rgba(245, 224, 175, 0.45)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(mid, mid - 750 * scale);
      ctx.lineTo(mid, mid + 750 * scale);
      ctx.moveTo(mid - 750 * scale, mid);
      ctx.lineTo(mid + 750 * scale, mid);
      ctx.stroke();

      // Palace of Light Throne (z = -122) & Hero Capital Villa (x = 78, z = -34)!
      ctx.fillStyle = '#fff1b8';
      ctx.beginPath();
      ctx.arc(mid, mid + this.palaceOrigin.z * scale, 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.arc(mid + this.capitalHouseOrigin.x * scale, mid + this.capitalHouseOrigin.z * scale, 4.4, 0, Math.PI * 2);
      ctx.fill();

      // 5 Kingdom Portals at Plaza
      this.interactables.filter((i) => i.type === 'portal').forEach((p) => {
        const el = ELEMENTS[p.elementId];
        ctx.fillStyle = el.color;
        ctx.beginPath();
        ctx.arc(mid + p.pos.x * scale, mid + p.pos.z * scale, 4.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Player Arrow
      const px = Math.max(14, Math.min(S - 14, mid + this.playerPos.x * scale));
      const pz = Math.max(14, Math.min(S - 14, mid + this.playerPos.z * scale));
      ctx.save();
      ctx.translate(px, pz);
      ctx.rotate(-this.playerFacing + Math.PI);
      ctx.fillStyle = this.hero ? this.hero.element.color : '#f5c542';
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.lineTo(4.5, 5);
      ctx.lineTo(0, 2.5);
      ctx.lineTo(-4.5, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (this.activeKingdom) {
      // 100x Kingdom Radar Minimap centered around Player (shows Wonders, Villages, Farms, Markets, NPCs & Return Portal!)
      const kScale = 0.22;
      const el = ELEMENTS[this.currentRegion];

      ctx.strokeStyle = `${el.color}55`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(mid, mid, 54, 0, Math.PI * 2);
      ctx.stroke();

      for (const poi of this.activeKingdom.poiMarkers) {
        const dx = (poi.x - this.playerPos.x) * kScale;
        const dz = (poi.z - this.playerPos.z) * kScale;
        if (Math.hypot(dx, dz) > 74) continue;
        ctx.fillStyle = poi.color;
        ctx.beginPath();
        ctx.arc(mid + dx, mid + dz, poi.isNPC ? 2.6 : 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Player Arrow locked at radar center
      ctx.save();
      ctx.translate(mid, mid);
      ctx.rotate(-this.playerFacing + Math.PI);
      ctx.fillStyle = this.hero ? this.hero.element.color : '#f5c542';
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.lineTo(4.5, 5);
      ctx.lineTo(0, 2.5);
      ctx.lineTo(-4.5, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
}
