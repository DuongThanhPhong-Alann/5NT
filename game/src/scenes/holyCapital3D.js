import { CapitalDefense } from './capitalDefense.js';
import { stops } from '../world/imperialCity.js';
import { townDialogue, updateWalkers } from '../world/townLife.js';
import { passage } from '../world/transit.js';
import { crafts,cultures,counters } from '../data/localGoods.js';
import { heroWings } from '../world/regaliaWings.js';
import { expandedHome, nearestHome, residenceStop } from '../world/expandedHome.js';
import { neighbourhood, moveNeighbours } from '../world/promenade.js';
import { butterfly, fairyDust } from '../world/butterfly.js';
import { FLIGHT_LIMIT } from '../world/realmLayout.js';
import { buildMerfolk, waterForm } from '../world/merfolk.js';
import { FireCampaign } from './fireCampaign.js';
import { astralGlass, buildFountainDetails, contactShadow, decorateStall, plazaMosaic } from '../world/sanctumDetails.js';
import { makeJewel } from '../world/characterDetails.js';
import { compactDevice, pixelRatio, batchRigid, releaseObject, registerDetails } from '../graphics/sceneTools.js';
import { connectRealm } from '../world/depths/network.js';
import { realms } from '../world/depths/energy.js';
import { openDepths } from './depths.js';
import { WardView } from './wardView.js';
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
} from '../graphics/textures.js';
import { buildDetailedAnimeCharacter, buildDetailedWeapon3D, buildStoryCharacter } from '../world/heroBuilder.js';
import { ritualTime, stationDistance } from '../world/altar.js';
import { courts } from '../world/sovereigns.js';
import { buildLightThroneSanctuary } from '../world/palaceBuilder.js';
import { buildHeroHouse } from '../world/houseBuilder.js';
import { WorldPhysics3D } from '../world/physics3D.js';
import {
  buildRealisticTree,
  buildRealisticMountainHorizon
} from '../world/natureBuilder.js';
import {
  buildSprawlingCapitalCity,
  getCapitalDistrictName,
  CAPITAL_DISTRICT_GATES
} from '../world/cityBuilder.js';
import { buildElementalKingdom } from '../world/kingdomsBuilder.js';
import { buildDominion } from '../world/umbra/dominion.js';
import { chamber as buildUmbraChamber } from '../world/umbra/rooms.js';
import { CAPITAL_LOCK } from '../data/umbra.js';
import { spawnBespokeSkillVFX, spawnAnimeMagicBeam } from '../world/skillVFX.js';
import {
  ELEMENT_OUTFITS,
  HERO_EXCLUSIVE_OUTFITS,
  ROYAL_OUTFITS,
  ACADEMY_OUTFITS
} from '../data/fashionCatalog.js';
import {
  EnvironmentSystem,
  createDynamicSkyShader,
  createReflectiveWaterShader,
  SEASONS,
  WEATHERS
} from '../world/environmentSystem.js';
import {
  buildCapitalEcosystem,
  updateEcosystemCreatures
} from '../world/ecosystemBuilder.js';
import {
  buildPlazaHolographicMap,
  spawn3SecondTeleportCircle
} from '../world/hologramMap.js';

const UMBRA_REALM_ID = 'umbra';
const UMBRA_TELEPORT_DESTINATION = {
  id: UMBRA_REALM_ID,
  name: 'Vương quốc Hắc Ám',
  color: '#c09aff',
  colorHex: 0xc09aff,
  kingdom: { name: 'Vương quốc Hắc Ám', shortName: 'Hắc Ám' }
};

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

const outfitById = new Map([
  ...Object.values(HERO_EXCLUSIVE_OUTFITS), ...Object.values(ROYAL_OUTFITS),
  ...ACADEMY_OUTFITS, ...ELEMENT_ORDER.flatMap(id => ELEMENT_OUTFITS[id])
].map(outfit => [outfit.id, outfit]));

export class HolyCapital3DScene {
  constructor({ onChangeHero, onReplayIntro, progress }) {
    this.progress = progress;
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
    this.wardrobeModal = document.getElementById('wardrobe-modal');
    this.wardrobeTitle = document.getElementById('wardrobe-title');
    this.wardrobeBody = document.getElementById('wardrobe-body');
    this.worldMapModal = document.getElementById('worldmap-modal');
    this.worldMapBody = document.getElementById('worldmap-body');
    this.selectedOutfit = null;
    this.astralOrbMesh = null;
    this.astralOrbRings = [];
    this.orbBeamInProgress = false;
    this.orbSpinBoost = 1.0;
    this.holoMap = null;
    this.holoBannerEl = document.getElementById('holomap-banner');
    this.holoBannerTxt = document.getElementById('holomap-banner-txt');
    this.raycaster = new THREE.Raycaster();
    this.holoPointer = new THREE.Vector2();
    this.teleportLock = false;
    this.teleportLevitation = 0;
    this.btnSpeedStride = document.getElementById('btn-speed-stride');
    this.btnFlyToggle = document.getElementById('btn-fly-toggle');
    this.btnCamToggle = document.getElementById('btn-cam-toggle');
    this.btnEnvPanel = document.getElementById('btn-env-panel');
    this.hudClockTxt = document.getElementById('hud-clock-txt');
    this.hudSeasonTxt = document.getElementById('hud-season-txt');
    this.hudWeatherTxt = document.getElementById('hud-weather-txt');
    this.hudGoldTxt = document.getElementById('hud-gold-txt');
    this.btnMobileFly = document.getElementById('btn-mobile-fly');
    this.btnMobileDash = document.getElementById('btn-mobile-dash');
    this.btnExitHome = document.getElementById('btn-exit-home');
    this.btnExitHome.addEventListener('click', () => this._exitHome());
    this.altitudeTouches = new Map();
    this.btnMobileDown = document.getElementById('btn-mobile-down');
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
    this.camPitch = -0.012;
    this.camDist = 6.0;
    this.isDragging = false;
    this.dragMoved = false;
    this.lastPointer = { x: 0, y: 0 };
    this.introPanTimer = 0;

    // Player physics & Living World Modes (Items 11-19: Swim, Fly, Sit, 1st/3rd Cam, Trade, Farm, Research, Performance!)
    this.playerPos = new THREE.Vector3(0, 0, 21);
    this.playerVelY = 0;
    this.playerFacing = Math.PI;
    this.isGrounded = true;
    this.isFlying = false;
    this.isSwimming = false;
    this.isSitting = false;
    this.seatInfo = null;
    this.wingGroup = null;
    this.cameraMode = 'third'; // 'third' | 'first'
    // iOS Safari has a much tighter WebGL memory budget than desktop browsers.
    // Start phones in the lightweight renderer before allocating the capital.
    this.isPhone = compactDevice;
    this.qualityLevel = this.isPhone ? 'low' : 'high';
    this.resolutionScale = 1;
    this.playerGold = 250;
    this.magicResearchLv = 1;
    this.inventory = { rice: 2, carrot: 2, radish: 1, potato: 1, tomato: 2, cucumber: 1, pumpkin: 1, watermelon: 1, strawberry: 1, grape: 1, apple: 2, orange: 1, peach: 1, sunflower: 2, lavender: 1, rose: 1, tulip: 1, fish: 2, meat: 2 };
    this.storageVault = { rice: 6, carrot: 4, apple: 5, fish: 3, meat: 3, sunflower: 4, pumpkin: 2 };
    this.capitalWalkablePhysics = [];
    this.streamingZones = [];
    this.harvestableCrops = [];
    this.activeDoors = [];
    this.capitalDoors = [];
    this.capitalEcosystem = null;
    this.envSystem = null;
    this.hemiLight = null;
    this.footstepTimer = 0;
    this.hudClockTimer = 0;
    this.streamCheckTimer = 0;
    this.fpsAccum = 0;
    this.fpsFrames = 0;
    this.currentFps = 60;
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
    this.campaign = new FireCampaign(this);
    this._updateZoneStreaming(true);
    this._bindEvents();

  }

  _buildReflections() {
    this.envTarget?.dispose();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const room = new RoomEnvironment();
    this.envTarget = pmrem.fromScene(room, 0.04, 0.1, 100, { size: this.isPhone ? 64 : 128 });
    this.scene.environment = this.envTarget.texture;
    this.scene.environmentIntensity = 0.13;
    room.dispose();
    pmrem.dispose();
  }

  _initThree() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0xd8ecfa, 0.00046);

    this.camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 0.1, 5600);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isPhone,
      powerPreference: this.isPhone ? 'default' : 'high-performance'
    });
    this.renderer.setPixelRatio(pixelRatio(this.qualityLevel));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.94;
    this.mountEl.appendChild(this.renderer.domElement);

    this._buildReflections();

    // Massive Sky Dome (Radius 4400m) to fit 10x Farmlands (R = 2,250m) & 100x Kingdoms cleanly!
    this.skyMat = createDynamicSkyShader();
    this.skyDome = new THREE.Mesh(new THREE.SphereGeometry(4400, 36, 24), this.skyMat);
    this.scene.add(this.skyDome);

    const hemiLight = new THREE.HemisphereLight(0xb8dcff, 0x6b5c47, 0.56);
    this.scene.add(hemiLight);
    this.hemiLight = hemiLight;

    const sunLight = new THREE.DirectionalLight(0xfff0d4, 1.42);
    sunLight.position.set(45, 72, -62);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 260;
    const d = 36;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.camera.updateProjectionMatrix();
    sunLight.shadow.bias = -0.00025;
    sunLight.shadow.normalBias = 0.026;
    this.scene.add(sunLight);
    this.scene.add(sunLight.target);
    this.sunLight = sunLight;

    this.envSystem = new EnvironmentSystem({
      scene: this.scene,
      skyMat: this.skyMat,
      sunLight: this.sunLight,
      hemiLight: this.hemiLight,
      waterShaders: this.waterShaders
    });
    this._applyQualityPreset(this.qualityLevel, false);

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

    // Vast Painterly Ghibli Meadow Lawn (R = 2900m) + Snow-Capped Mountain Horizon surrounding 10x Farmlands!
    grassTex.repeat.set(420, 420);
    grassTex.anisotropy = 4;
    const lawn = new THREE.Mesh(
      new THREE.RingGeometry(916, 2900, 144),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.9 })
    );
    lawn.rotation.x = -Math.PI / 2;
    lawn.position.y = -0.035;
    lawn.receiveShadow = true;
    cap.add(lawn);

    const horizon = buildRealisticMountainHorizon();
    horizon.scale.set(2.95, 1.85, 2.95);
    cap.add(horizon);

    // Compact Grand Inlaid Travertine-Marble Inner Plaza (KEPT AT EXACT R = 45m!)
    const plaza = new THREE.Mesh(
      new THREE.CylinderGeometry(45, 45.8, 0.4, 72),
      new THREE.MeshStandardMaterial({
        map: marblePBR.map,
        bumpMap: marblePBR.bumpMap,
        bumpScale: 0.12,
        color: 0x97939a,
        roughness: 0.48,
        metalness: 0.08
      })
    );
    plaza.position.y = -0.2;
    plaza.receiveShadow = true;
    cap.add(plaza, plazaMosaic());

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

    // --- 0. 100x EXPANDED MULTI-DISTRICT IMPERIAL METROPOLIS (R = 55..1,650m!) ---
    const canalWaterMat = createReflectiveWaterShader(0x0c598a, 0x67e8f9);
    this.sharedWaterMat = canalWaterMat;
    this.waterShaders.push(canalWaterMat);
    const city = buildSprawlingCapitalCity({ waterShaderMat: canalWaterMat, lowDetail: this.isPhone });
    cap.add(city.cityGroup);
    this.colliders.push(...city.colliders);
    this.capitalHomes = city.homes;
    this.barges = city.barges;
    this.citizens = city.citizens;
    this.capitalWindmills = city.windmills || [];
    this.streamingZones = city.streamingZones;
    this.createFarms = city.createFarms;
    this.harvestableCrops = city.harvestableCrops || [];
    this.capitalWalkablePhysics = city.walkablePhysicsList || [];
    if (city.doors) this.capitalDoors.push(...city.doors);
    if (city.districtInteractables) {
      this.interactables.push(...city.districtInteractables);
    }

    // Living Capital Ecosystem: Soaring White/Gold Doves, Magical Butterflies & Canal Koi Fish!
    this.capitalEcosystem = buildCapitalEcosystem({ lowDetail: this.isPhone });
    cap.add(this.capitalEcosystem.group);

    // --- 1. CENTRAL FOUNTAIN, 5 REAL ELEMENTAL STONES & MONUMENTAL ASTRAL TELEPORT ORB (x=0, z=0) ---
    // Travel to the 5 Elemental Kingdoms by shooting an Anime Magic Beam into the Central Crystal Orb!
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

    const fountainWaterMat = createReflectiveWaterShader(0x0b6399, 0x7dd3fc);
    this.waterShaders.push(fountainWaterMat);
    const waterDisc = new THREE.Mesh(new THREE.CircleGeometry(6.38, 64), fountainWaterMat);
    waterDisc.rotation.x = -Math.PI / 2;
    waterDisc.position.y = 1.085;
    altarGroup.add(waterDisc);

    // Sculpted Tiered Marble Fountain Spire cradling the Monumental Crystal Astral Orb
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 1.75, 4.6, 18), marbleMat);
    spire.position.y = 2.5;
    spire.castShadow = true;
    altarGroup.add(spire);

    const fountainBowl = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 0.85, 0.72, 24), goldMat);
    fountainBowl.position.y = 4.45;
    altarGroup.add(fountainBowl);

    const centralOrb = new THREE.Mesh(
      new THREE.SphereGeometry(2.25, 36, 24),
      astralGlass(fountainWaterMat.uniforms.uTime)
    );
    centralOrb.position.y = 7.4;
    altarGroup.add(centralOrb);
    this.astralOrbMesh = centralOrb;
    this.floatingCrystals.push({ mesh: centralOrb, baseY: 7.4, phase: 0, speed: 1.4 });


    // 3 Interlocking Golden Celestial Astrolabe Rings orbiting the Astral Orb
    this.astralOrbRings = [];
    [2.95, 3.55, 4.15].forEach((rad, ri) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(rad, ri === 1 ? 0.11 : 0.08, 12, 64),
        new THREE.MeshStandardMaterial({
          color: ri === 1 ? 0xffe484 : 0xe2b13b,
          emissive: ri === 1 ? 0xf59e0b : 0x785312,
          emissiveIntensity: ri === 1 ? 0.85 : 0.35,
          metalness: 0.92,
          roughness: 0.18
        })
      );
      ring.position.y = 7.4;
      ring.rotation.set(ri * 0.72 + 0.3, ri * 0.55, ri * 0.4);
      altarGroup.add(ring);
      this.astralOrbRings.push(ring);
    });

    const centralGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowWhite, transparent: true, blending: THREE.AdditiveBlending, opacity: 0.19, depthWrite: false })
    );
    centralGlow.scale.set(7.6, 7.6, 1);
    centralGlow.position.y = 7.4;
    altarGroup.add(centralGlow);

    // 5 Carved Pedestals Displaying the 5 REAL Extracted Elemental Stones around the Astral Orb!
    ELEMENT_ORDER.forEach((id, idx) => {
      const el = ELEMENTS[id];
      const ang = (idx / 5) * Math.PI * 2 - Math.PI / 2;
      const r = 4.95;
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.68, 2.0, 10), stoneTrimMat);
      ped.position.set(Math.cos(ang) * r, 1.2, Math.sin(ang) * r);
      ped.castShadow = true;
      altarGroup.add(ped);

      const pedRing = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.06, 8, 20), goldMat);
      pedRing.rotation.x = Math.PI / 2;
      pedRing.position.set(Math.cos(ang) * r, 2.2, Math.sin(ang) * r);
      altarGroup.add(pedRing);

      const stone = makeJewel(el.colorHex, 0.7);
      stone.position.set(ped.position.x, 3.15, ped.position.z);
      altarGroup.add(stone);
      this.floatingCrystals.push({ mesh: stone, baseY: 3.15, phase: idx * 1.15, speed: 2.2 });
    });

    this.animateFountain = buildFountainDetails(altarGroup, marbleMat, goldMat);
    batchRigid(altarGroup, [...this.astralOrbRings, ...this.floatingCrystals.map(c => c.mesh)]);
    cap.add(altarGroup);

    // Floating 3D Interactive Holographic World Map projected right above the Central Plaza Pillar!
    this.holoMap = buildPlazaHolographicMap();
    cap.add(this.holoMap.root);

    this.colliders.push({ x: 0, z: 0, r: 7.25, top: 4.9 });
    this.interactables.push({
      id: 'central_astral_orb',
      label: '🔮 Tung Chiêu Kích Hoạt Bản Đồ Ảo 3D Trên Trụ Quảng Trường (Đến 5 Vương Quốc)',
      pos: new THREE.Vector3(0, 0, 0),
      // Both the plaza shortcut and returning travellers arrive 19 m from the orb.
      radius: 22,
      type: 'astral_orb'
    });

    // --- 2. MONUMENTAL 20-ROOM WALKABLE GRAND ROYAL PALACE & TRIUMPHAL GATE (z = -122) ---
    const palaceRes = buildLightThroneSanctuary();
    palaceRes.palace.position.copy(this.palaceOrigin);
    this.sunRings = palaceRes.sunRings;
    this.braziers = palaceRes.braziers;
    this.capitalPalacePhysics = palaceRes.physics;
    this.lightCourt=palaceRes.court;
    // Keep the articulated court out of both static geometry and per-mesh streaming.
    palaceRes.palace.remove(this.lightCourt.root);
    batchRigid(palaceRes.palace, [...this.sunRings, ...this.braziers]);
    cap.add(palaceRes.palace);
    registerDetails(palaceRes.palace, this.streamingZones);
    palaceRes.palace.add(this.lightCourt.root);
    this.streamingZones.push({group:this.lightCourt.root,x:0,z:-137,radius:16,maxDistance:110});
    this.streamingZones.push({ group: palaceRes.palace, x: 0, z: -122, radius: 95 });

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
    this.capitalDoors.push(...(capHouseRes.doors || []));
    this.activeDoors = this.capitalDoors.slice();
    this.capitalHouseEntrance = capHouseRes.entranceOffset.clone().add(this.capitalHouseOrigin);
    cap.add(capHouseRes.house);
    registerDetails(capHouseRes.house, this.streamingZones);
    this.streamingZones.push({ group: capHouseRes.house, x: 78, z: -34, radius: 18 });

    capHouseRes.interactablesLocal.forEach((it) => {
      const worldIt = {
        ...it,
        pos: it.pos.clone().add(this.capitalHouseOrigin)
      };
      if (it.seatPos) worldIt.seatPos = it.seatPos.clone().add(this.capitalHouseOrigin);
      this.interactables.push(worldIt);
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

      decorateStall(g, woodMat, goldMat, st.color);
      const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), goldMat);
      finial.position.y = 4.65;
      g.add(finial);

      cap.add(g);
      this.colliders.push({ x: st.x, z: st.z, r: 2.5, top: 4.9 });
    });

    // --- 5. REALISTIC LUSH GENSHIN-STYLE TREES ACROSS INNER PLAZA & PALACE ACROPOLIS ---
    const treePlacements = [
      { x: -11.2, z: 6, scale: 1.36, tint: 'blossom' },
      { x: 11.2, z: 6, scale: 1.36, tint: 'blossom' },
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
      tree.add(contactShadow(6, 5, 0.66));
      cap.add(tree);
      this.animatedTrees.push({ mesh: tree, phase: idx * 0.9 });
      this.colliders.push({ x: tp.x, z: tp.z, r: 1.75 });
    });

    // --- 6. DETAILED ANIME NPCS IN THÁNH ĐÔ NGUYÊN TỐ (WITH DISTINCT TRIBAL & ROYAL OUTFITS!) ---
    CAPITAL_NPCS.forEach((npc) => {
      const npcOutfit =
        npc.id === 'light_herald' ? ROYAL_OUTFITS.herald
          : npc.id === 'ocean_envoy' ? ELEMENT_OUTFITS.thuy[1]
            : npc.id === 'stone_smith' ? ELEMENT_OUTFITS.kim[2]
              : ELEMENT_OUTFITS.tho[0];
      const rig = buildStoryCharacter({
        primaryColor: npcOutfit.primary ?? npc.color,
        accentColor: npcOutfit.accent ?? npc.accent,
        capeColor: npcOutfit.cape ?? npc.color,
        trimColor: npcOutfit.trim ?? 0xe8bc45,
        hairColor: npc.hairColor,
        eyeColor: npc.eyeColor,
        motif: npcOutfit.motif,
        silhouette: npcOutfit.silhouette,
        shoulder: npcOutfit.shoulder,
        headgear: npcOutfit.headgear,
        isLightTribe: npc.id === 'light_herald',
        isFemale: npc.id === 'ocean_envoy',
        isHero: true
      });
      if (npcOutfit.isLightTribe) rig.wings = butterfly(rig.group, 'light', .79);
      rig.group.position.set(npc.pos.x, 0, npc.pos.z);
      rig.group.lookAt(0, 0, 5);

      const marker = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 0),
        new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xf5c542, emissiveIntensity: 1.8 })
      );
      marker.position.y = 2.95;
      rig.group.add(marker);
      this.floatingCrystals.push({ mesh: marker, baseY: 2.95, phase: npc.pos.x, speed: 3.0 });

      rig.group.add(contactShadow(1.65, 1.15));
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
    this.gateLeaves=city.gateLeaves;
    this.defense=new CapitalDefense(this);
    this.wardView=new WardView(this);
    this.capitalNeighbours = neighbourhood(cap, 'capital', null, this.isPhone);
    this.capitalInteractables = this.interactables.slice();
    this.capitalColliders = this.colliders.slice();
    this._rebuildPhysicsForCurrentRegion();

    // --- 7. DRIFTING SUNLIT GOLDEN BLOSSOM PETALS & LIGHT MOTES ---
    const pCount = this.isPhone ? 90 : 300;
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

  get canDive() { return this.currentRegion === 'thuy' || this.hero?.elementId === 'thuy' || this.ateMiracleFruit; }

  _updateMerfolk(dt, moving) {
    const rig = this.playerRig;
    const active = this.canDive && this.isSwimming;
    if (active && !rig.merfolk) {
      rig.merfolk = buildMerfolk(this.hero.elementId, this.hero.gender === 'Nữ', 0, false, this.selectedOutfit ? rig.seaPalette : null);
      rig.group.add(rig.merfolk.group);
    }
    if(rig.merfolk) {
      rig.merfolk.blend ??= 0;
      const depth=active?THREE.MathUtils.smoothstep(-this.playerPos.y,.02,.82):0;
      waterForm(rig,rig.merfolk,depth,dt,moving);
    }
  }

  _spawnHero(heroData) {
    if (this.playerRig) {
      releaseObject(this.playerRig.group);
    }
    const el = heroData.element;
    const isFemale = heroData.gender === 'Nữ';
    const of = this.selectedOutfit || HERO_EXCLUSIVE_OUTFITS[el.id] || HERO_EXCLUSIVE_OUTFITS.kim;

    this.playerRig = buildDetailedAnimeCharacter({
      primaryColor: of.primary ?? el.colorHex,
      accentColor: of.accent ?? (el.id === 'kim' ? 0x26231e : el.id === 'hoa' ? 0x241312 : el.id === 'thuy' ? 0x102840 : el.id === 'tho' ? 0x452d1a : 0x163824),
      capeColor: of.cape ?? (el.id === 'kim' ? 0x23201c : el.colorHex),
      trimColor: of.trim ?? 0xe8bc45,
      hairColor: of.hair || el.hairColor,
      eyeColor: of.eye || el.eyeColor,
      skinTone: el.skinTone,
      motif: of.motif || 'royal',
      silhouette: of.silhouette || 'coat',
      shoulder: of.shoulder || 'pauldron',
      headgear: of.headgear || 'circlet',
      isLightTribe: !!of.isLightTribe,
      isFemale,
      isHero: true,
      separateClothes: true,
      showStone: el.id !== 'hoa',
      elementHexStr: el.color
    });

    // Attach Sculpted 3D PBR Signature Weapon to right hand
    const weaponMesh = buildDetailedWeapon3D(el, { fireStone: this.campaign.forged,tier:heroData.weaponTier });
    weaponMesh.position.fromArray(this.playerRig.rightArm.userData.grip);
    weaponMesh.rotation.set(el.id === 'kim' ? 1.82 : 0.39, 0.09, el.id === 'kim' ? -.78 : -.51);
    weaponMesh.scale.setScalar({ kim: .82, moc: .71, thuy: .72, hoa: .73, tho: .74 }[el.id] ?? 1);
    this.playerRig.weapon = weaponMesh;
    this.playerRig.fireStone = weaponMesh.getObjectByName('thai-duong-viem-tinh');
    this.playerRig.rightArm.add(weaponMesh);

    // Contact shadow and thin elemental inlay
    const aura = new THREE.Mesh(
      new THREE.RingGeometry(0.54, 0.558, 40),
      new THREE.MeshBasicMaterial({ color: el.colorHex, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide })
    );
    aura.rotation.x = -Math.PI / 2;
    aura.position.y = 0.04;
    this.playerRig.group.add(aura);
    this.playerRig.aura = aura;
    this.footShadow ??= contactShadow(1.96, 1.42, 0.72);
    this.scene.add(this.footShadow);

    this.wings = heroWings(this.playerRig.group, (of.isLightTribe || of.id?.startsWith('royal_')) ? 'light' : el.id);
    this.wingGroup = this.wings.group;
    this.wingGroup.visible = this.isFlying;
    this.dust ??= fairyDust(this.scene, this.isPhone ? 180 : 360);
    this.dust.update(0, null);

    this.playerRig.group.position.copy(this.playerPos);
    if (this.teleportLock && this.teleportLevitation > 0) {
      this.playerRig.group.position.y += this.teleportLevitation;
    }
    this.playerRig.group.rotation.y = this.playerFacing;
    this.playerRig.group.visible = this.cameraMode !== 'first';
    this.playerRig.group.rotation.order = 'YXZ';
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
      for (const wp of this.capitalWalkablePhysics || []) {
        this.physics.mergeLocal(wp.physics, wp.offset.x, wp.offset.y, wp.offset.z);
      }
      for (const c of this.capitalColliders) {
        this.physics.addCylinder(c.x, c.z, c.r, -2, c.top ?? 60);
      }
    } else if (this.activeKingdom) {
      if (this.activeKingdom.heroHousePhysics && this.activeKingdom.heroHouseOffset) {
        const off = this.activeKingdom.heroHouseOffset;
        this.physics.mergeLocal(this.activeKingdom.heroHousePhysics, off.x, off.y, off.z);
      }
      for (const vp of this.activeKingdom.villagePhysicsList || []) {
        this.physics.mergeLocal(vp.physics, vp.offset.x, vp.offset.y, vp.offset.z);
      }
      for (const c of this.activeKingdom.colliders) {
        const bottom=this.activeKingdom.getHeight(c.x,c.z)-4;
        this.physics.addCylinder(c.x, c.z, c.r, bottom, c.top ?? Math.max(bottom+25,120));
      }
    }
  }

  _getGroundHeight(x, z) {
    if (this.interior) return 0;
    if (this.currentRegion !== 'capital' && this.activeKingdom) {
      return this.activeKingdom.vaultLevel?.(x,z,this.playerPos.y) ?? this.activeKingdom.getHeight(x, z);
    }
    const r = Math.hypot(x, z);
    // Inner Canal Bridges (R = 44..56) and Outer Canal Bridges (R = 444..466)
    if (r >= 43.5 && r <= 56.5 && (Math.abs(x) <= 5.5 || Math.abs(z) <= 5.5)) {
      return 0.34;
    }
    if (r >= 442 && r <= 468 && (Math.abs(x) <= 10.2 || Math.abs(z) <= 10.2)) {
      return 0.45;
    }
    // Real Swimmable Water Depths inside Inner Canal & Outer Canal! (Item 13: Bơi tự nhiên!)
    if ((r > 44.8 && r < 55.2) || (r > 445.5 && r < 464.5)) {
      return -1.45;
    }
    return this.defense.ground(x,z);
  }

  _bindEvents() {
    const canvas = this.renderer.domElement;
    canvas.addEventListener('webglcontextlost', e => {
      e.preventDefault();
      this._saveProgress();
      this.contextLost = true;
      this._resetInput();
      cancelAnimationFrame(this.rafId);
      this._showToast('Đang khôi phục đồ họa…');
    });
    canvas.addEventListener('webglcontextrestored', () => {
      this.contextLost = false;
      this._buildReflections();
      this._applyQualityPreset('low', false);
      this._showToast('Đã khôi phục đồ họa ở cấu hình nhẹ.');
      this.clock.getDelta();
      if (this.running && !document.hidden) this._loop();
    });
    window.addEventListener('blur', () => this._resetInput());
    window.addEventListener('pagehide', () => this._saveProgress());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this._saveProgress();
      if (!this.running) return;
      cancelAnimationFrame(this.rafId);
      this._resetInput();
      if (!document.hidden && !this.contextLost) {
        this.clock.getDelta();
        this._loop();
      }
    });
    window.addEventListener('resize', () => {
      if (!this.renderer) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this._resizeRenderTargets();
    });

    window.addEventListener('keydown', (e) => {
      if (!this.running) return;
      const key = e.key.toLowerCase();
      this.keys[key] = true;

      if (key === 'escape') {
        if (this.interior && !this.dialogueQueue && [this.worldMapModal,this.codexModal,this.wardrobeModal].every(el=>el.classList.contains('hidden'))) this._exitHome();
        this._closeCodex();
        this._closeWorldMap();
        this._closeWardrobe();
        this._closeDialogue();
        this._closePlazaHoloMap();
        return;
      }

      if (key === 'b' && !e.repeat) {
        if (this.defense.showing) this._closeWardrobe();
        else this.defense.open();
        return;
      }
      if (key === 'm') {
        if (!this.worldMapModal.classList.contains('hidden')) this._closeWorldMap();
        else {
          this._closeCodex();
          this._closeWardrobe();
          this._closeDialogue();
          this._openWorldMap();
        }
        return;
      }

      if (
        !this.codexModal.classList.contains('hidden') ||
        !this.worldMapModal.classList.contains('hidden') ||
        !this.wardrobeModal?.classList.contains('hidden')
      ) return;

      if (key === 'c') {
        this._openCodex();
        return;
      }

      if (key === 'f') {
        this._toggleSpeedStride();
        return;
      }

      if (key === 'v') {
        this._toggleFlight();
        return;
      }

      if (key === 'p') {
        this._toggleCameraMode();
        return;
      }

      if (!this.dialogueModal.classList.contains('hidden')) {
        if (key === 'e' || key === ' ' || key === 'enter') {
          e.preventDefault();
          this._advanceDialogue();
        }
        return;
      }

      if (key === 'e') {
        if (e.repeat) return;
        if (this.isSitting) {
          this._standUpFromSeat();
        } else if (this.nearestInteractable) {
          this._triggerInteract(this.nearestInteractable);
        }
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
      } else if (key === ' ') {
        if (this.isFlying || this.isSwimming) e.preventDefault();
        if (this.isSitting) {
          this._standUpFromSeat();
        } else if (this.isGrounded && !this.isFlying && !this.isSwimming) {
          this.playerVelY = 8.4;
          this.isGrounded = false;
        }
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
      if (!this.isDragging || e.pointerId !== this.camPointerId) {
        // Real-time 3D Hover Highlight on the Floating Plaza Holographic Map!
        if (this.holoMap?.active && !this.teleportLock && e.pointerType !== 'touch') {
          const hit = this._pickHoloMapNode(e.clientX, e.clientY);
          this.holoMap.setHovered(hit ? hit.kingdomId : null);
          dom.style.cursor = hit ? 'pointer' : '';
        } else if (dom.style.cursor === 'pointer') {
          dom.style.cursor = '';
        }
        return;
      }
      const dx = e.clientX - this.lastPointer.x;
      const dy = e.clientY - this.lastPointer.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) this.dragMoved = true;
      this.lastPointer = { x: e.clientX, y: e.clientY };
      const sens = e.pointerType === 'touch' ? 0.0082 : 0.006;
      this.camYaw -= dx * sens;
      const minPitch = this.cameraMode === 'first' ? -0.82 : -0.18;
      const maxPitch = this.cameraMode === 'first' ? 1.05 : 0.92;
      this.camPitch = Math.max(minPitch, Math.min(maxPitch, this.camPitch + dy * (sens * 0.78)));
    });

    const endCamPointer = (e) => {
      if (e.pointerType === 'touch') {
        this.activeTouches.delete(e.pointerId);
        if (this.activeTouches.size < 2) this.lastPinchDist = 0;
      }
      if (e.pointerId !== this.camPointerId) return;

      const noModal =
        this.dialogueModal.classList.contains('hidden') &&
        this.codexModal.classList.contains('hidden') &&
        this.worldMapModal.classList.contains('hidden') &&
        this.wardrobeModal?.classList.contains('hidden');

      if (this.isDragging && !this.dragMoved && this.running && noModal) {
        // Direct 3D Click / Mobile Tap on any of the 5 Floating Holographic Regions above the Plaza Pillar!
        if (this.holoMap?.active && !this.teleportLock) {
          const hit = this._pickHoloMapNode(e.clientX, e.clientY);
          if (hit) {
            this._begin3SecondTeleport(hit.kingdomId, hit.worldPos);
            this.isDragging = false;
            this.camPointerId = null;
            return;
          }
        }
        if (e.pointerType !== 'touch' && !this.holoMap?.active && !this.teleportLock) {
          this._castSkill(0);
        }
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

      const startStick = (id, point) => {
        if (!this.running || this.joyPointerId !== null) return;
        this.joyPointerId = id;
        const rect = this.joystickBase.getBoundingClientRect();
        this.joyOrigin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        this.joystickBase.classList.add('active');
        updateStick(point.clientX, point.clientY);
      };
      this.joystickZone.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        startStick(e.pointerId, e);
        if (this.joyPointerId === e.pointerId) this.joystickZone.setPointerCapture?.(e.pointerId);
      });
      this.joystickZone.addEventListener('pointermove', (e) => {
        if (e.pointerId !== this.joyPointerId) return;
        e.stopPropagation();
        updateStick(e.clientX, e.clientY);
      });
      for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
        this.joystickZone.addEventListener(name, e => {
          if (e.pointerId === this.joyPointerId) resetStick();
        });
      }
      // Some mobile views send TouchEvents without PointerEvents. Only claim
      // the stick if a matching pointer has not already claimed it.
      this.joystickZone.addEventListener('touchstart', e => {
        const point = e.changedTouches[0];
        if (point) startStick('t' + point.identifier, point);
      }, {passive:true});
      for (const name of ['touchmove', 'touchend', 'touchcancel']) {
        this.joystickZone.addEventListener(name, e => {
          for (const point of e.changedTouches) {
            if (this.joyPointerId !== 't' + point.identifier) continue;
            if (name === 'touchmove') updateStick(point.clientX, point.clientY);
            else resetStick();
          }
        }, {passive:true});
      }
    }

    // Tappable Interact Prompt (Touch-Friendly E Button!)
    this.interactPromptEl.addEventListener('click', () => {
      if (this.running && this.nearestInteractable) {
        this._triggerInteract(this.nearestInteractable);
      }
    });

    // Mobile Fly, Jump, Dash, Minimap & Quest Drawer Controls
    this.btnMobileFly?.addEventListener('click', () => {
      soundEngine.playUIClick();
      this._toggleFlight();
    });
    for (const [button, sign] of [[this.btnMobileJump, 1], [this.btnMobileDown, -1]]) {
      if (!button) continue;
      button.addEventListener('pointerdown', e => {
        if (!this.running || (!this.isFlying && !this.isSwimming)) return;
        e.preventDefault();
        button.setPointerCapture?.(e.pointerId);
        this.altitudeTouches.set(e.pointerId, sign);
        if (this.isFlying) soundEngine.playWingFlapSFX();
      });
      for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
        button.addEventListener(name, e => this.altitudeTouches.delete(e.pointerId));
      }
      button.addEventListener('touchstart', e => {
        if (!this.running || (!this.isFlying && !(this.isSwimming && this.canDive))) return;
        e.preventDefault();
        if ([...this.altitudeTouches.values()].includes(sign)) return;
        for (const point of e.changedTouches) this.altitudeTouches.set('t' + point.identifier, sign);
        if (this.isFlying) soundEngine.playWingFlapSFX();
      }, {passive:false});
      for (const name of ['touchend', 'touchcancel']) {
        button.addEventListener(name, e => {
          for (const point of e.changedTouches) this.altitudeTouches.delete('t' + point.identifier);
        });
      }
      button.addEventListener('contextmenu', e => e.preventDefault());
    }
    this.btnMobileJump?.addEventListener('click', () => {
      if (!this.running || this.isFlying || this.isSwimming) return;
      if (this.isSitting) this._standUpFromSeat();
      else if (this.isGrounded) {
        this.playerVelY = 8.4;
        this.isGrounded = false;
        soundEngine.playUIClick();
      }
    });
    this.btnMobileDash?.addEventListener('click', () => {
      soundEngine.playUIClick();
      this._toggleSpeedStride();
    });
    this.btnFlyToggle?.addEventListener('click', () => {
      soundEngine.playUIClick();
      this._toggleFlight();
    });
    this.btnCamToggle?.addEventListener('click', () => {
      soundEngine.playUIClick();
      this._toggleCameraMode();
    });
    this.btnEnvPanel?.addEventListener('click', () => {
      soundEngine.playUIClick();
      this._openEnvironmentPanel();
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
    document.getElementById('btn-wardrobe')?.addEventListener('click', () => {
      soundEngine.playUIClick();
      this._openWardrobe();
    });
    document.getElementById('btn-close-wardrobe')?.addEventListener('click', () => {
      soundEngine.playUIClick();
      this._closeWardrobe();
    });
    document.getElementById('btn-close-holomap')?.addEventListener('click', () => {
      soundEngine.playUIClick();
      this._closePlazaHoloMap();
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
    if (txt) txt.textContent = this.speedStride ? ' Lướt (F): Bật' : ' Lướt (F)';
    if (shortTxt) shortTxt.textContent = this.speedStride ? ' Bật' : ' Lướt';
    this.btnSpeedStride.classList.toggle('active-mode', this.speedStride);
    this.btnMobileDash?.classList.toggle('active-mode', this.speedStride);
    this._showToast(this.speedStride ? 'Đã bật lướt nhanh • Chạy 55 m/s, bay 144 m/s' : 'Đã tắt lướt nhanh');
  }

  _syncFlightControls() {
    const mode = this.isFlying ? 'fly' : this.isSwimming && this.canDive ? 'swim' : 'walk';
    if (mode === this.mobileMode) return;
    this.mobileMode = mode;
    this.altitudeTouches.clear();
    this.btnFlyToggle?.classList.toggle('active-mode', this.isFlying);
    this.btnMobileFly?.classList.toggle('active-mode', this.isFlying);
    if (this.btnMobileJump) {
      this.btnMobileJump.querySelector('span').textContent = this.isFlying ? 'Bay lên' : mode === 'swim' ? 'Nổi lên' : 'Nhảy';
      this.btnMobileFly.querySelector('span').textContent = this.isFlying ? 'Đáp' : 'Bay';
      this.btnMobileDown.hidden = mode === 'walk';
      this.btnMobileDown.querySelector('span').textContent = this.isFlying ? 'Hạ thấp' : 'Lặn';
    }
  }

  _toggleFlight() {
    if (this.journey) return this._showToast('Hãy xuống bến trước khi bay.');
    if (this.interior || (this.currentRegion==='capital' && this.playerPos.y< -3)) return this._showToast('Hãy ra ngoài để bay.');
    if (this.campaign.busy && !this.isFlying) return;
    if (this.isSitting) this._standUpFromSeat();
    this.isFlying = !this.isFlying;
    if (this.isFlying) {
      const ceiling = this.physics.getCeilingHeight(this.playerPos.x, this.playerPos.z, this.playerPos.y);
      this.playerPos.y = Math.min(ceiling - 2.24, this.playerPos.y + 1.8);
      this.playerVelY = 0;
      this.isGrounded = false;
      this.isSwimming = false;
      soundEngine.playWingFlapSFX();
      this._showToast(this.btnMobileJump?.offsetWidth ? 'Giữ Bay lên hoặc Hạ thấp để chỉnh độ cao. Chạm Đáp để hạ cánh.' : '🪽 Đã kích hoạt Bay Nguyên Tố! Nhấn Space bay lên, Ctrl/X hạ xuống, V để hạ cánh.');
    } else {
      this._showToast('Đã tắt chế độ Bay — hạ cánh theo trọng lực tự nhiên!');
    }
    if (this.wingGroup) this.wingGroup.visible = this.isFlying;
    this._syncFlightControls();
  }

  _toggleCameraMode(forceMode = null) {
    this.cameraMode = forceMode || (this.cameraMode === 'third' ? 'first' : 'third');
    if (this.playerRig) {
      this.playerRig.group.visible = this.cameraMode !== 'first';
    }
    const txt = this.btnCamToggle?.querySelector('.pill-txt');
    if (txt) txt.textContent = this.cameraMode === 'first' ? ' Góc nhìn 1 (P)' : ' Góc nhìn 3 (P)';
    this.btnCamToggle?.classList.toggle('active-mode', this.cameraMode === 'first');
    if (this.cameraMode === 'first') {
      this.camPitch = Math.max(-0.5, Math.min(0.5, this.camPitch * 0.4));
      this._showToast('🎥 Đã chuyển sang Góc Nhìn Thứ Nhất (First-Person)! Nhấn P để quay về Góc Nhìn Thứ Ba.');
    } else {
      this.camPitch = Math.max(0.14, Math.min(0.75, this.camPitch));
      this._showToast('🎥 Đã chuyển sang Góc Nhìn Thứ Ba (Third-Person)!');
    }
    this._snapCameraImmediate();
  }

  _standUpFromSeat() {
    this.isSitting = false;
    this.seatInfo = null;
    if (this.playerRig) {
      this.playerRig.leftLeg.rotation.x = 0;
      this.playerRig.rightLeg.rotation.x = 0;
    }
  }

  _resizeRenderTargets() {
    const ratio = pixelRatio(this.qualityLevel) * this.resolutionScale;
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setDrawingBufferSize(w, h, ratio);
    Object.assign(this.renderer.domElement.style, { width: w + 'px', height: h + 'px' });
    if (this.composer) {
      this.composer.setPixelRatio(ratio);
      this.composer.setSize(w, h);
    }
  }

  _applyQualityPreset(level = 'high', notify = true) {
    const low = level === 'low';
    this.qualityLevel = level;
    this.resolutionScale = 1;
    this.streamRadius = low ? 175 : level === 'medium' ? 310 : 500;
    this.renderer.shadowMap.enabled = !low;
    this.sunLight.shadow.mapSize.setScalar(this.isPhone ? 768 : level === 'high' ? 2048 : 1024);
    this.sunLight.shadow.map?.dispose();
    this.sunLight.shadow.map = null;
    if (low || this.isPhone) {
      for (const pass of this.composer?.passes || []) pass.dispose();
      this.composer?.dispose();
      this.composer = null;
    } else if (!this.composer) {
      this.composer = new EffectComposer(this.renderer);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.composer.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), 0.17, 0.38, 1.03));
      this.composer.addPass(new OutputPass());
    }
    this._resizeRenderTargets();
    this.envSystem?.setQuality(level);
    this._updateZoneStreaming(true);
    if (notify) {
      const label = level === 'low' ? 'Thấp (Siêu Mượt Điện Thoại)' : level === 'medium' ? 'Trung Bình (Cân Bằng)' : 'Cao (Ultra PC)';
      this._showToast(`⚙ Đã chuyển cấu hình đồ họa sang: ${label}`);
    }
  }

  _updateZoneStreaming() {
    if (this.interior) return;
    const { x, z } = this.playerPos;
    if (this.currentRegion !== 'capital') {
      for (const zone of this.activeKingdom?.zones || []) {
        zone.group.visible = Math.hypot(x - zone.x, z - zone.z) < zone.radius + zone.maxDistance;
      }
      return;
    }
    const radius = Math.hypot(x, z);
    if (this.createFarms && radius > 920 - this.streamRadius) {
      const farms = this.createFarms();
      this.createFarms = null;
      this.farmGroup = farms.farmGroup;
      this.streamingZones.push(...farms.zones);
      this.cropWindTime = farms.windTime;
      this.capitalRoot.add(this.farmGroup);
      this.capitalWindmills.push(...farms.windmills);
      this.harvestableCrops.push(...farms.harvestableCrops);
      this.capitalInteractables.push(...farms.interactables);
      this.interactables.push(...farms.interactables);
      this.capitalColliders.push(...farms.colliders);
      this.colliders.push(...farms.colliders);
      this.capitalDoors.push(...farms.doors);
      this.activeDoors.push(...farms.doors);
      this.capitalWalkablePhysics.push(...farms.walkablePhysicsList);
      this._rebuildPhysicsForCurrentRegion();
    }
    if (this.farmGroup) this.farmGroup.visible = radius > 900 - this.streamRadius;
    const panorama=this.defense?.altarView.panorama>.12;
    for (const zone of this.streamingZones) {
      const distance=Math.hypot(x-zone.x,z-zone.z);
      // Retain the silhouettes of the houses and trees under the whole dome.
      // Detailed trim and interiors still use their normal distance limits.
      const skyline=panorama && zone.group.isInstancedMesh && zone.maxDistance>=330;
      zone.group.visible = skyline || distance < zone.radius + Math.min(this.streamRadius, zone.maxDistance ?? Infinity);
      if (zone.rows && zone.group.visible) {
        const near = distance < (this.qualityLevel==='low'?44:68);
        zone.rows.count = near ? zone.fullCount : Math.ceil(zone.fullCount / (distance>99?8:4));
      }
    }
    for (const { group } of this.npcRigs) {
      group.visible = Math.hypot(x - group.position.x, z - group.position.z) < (this.isPhone ? 44 : 88);
    }
  }

  /**
   * Seamless 3D Teleportation between Thánh Đô Nguyên Tố (50x), Hoàng Cung (20 Phòng),
   * Tư Dinh Nhân Vật Chính & ANY of the 5 Kingdoms (100x)!
   */
  travelToRegion(regionId, spot = null, restore = null) {
    if (this.travelling) return;
    if (regionId !== 'capital' && !ELEMENTS[regionId] && regionId !== UMBRA_REALM_ID) {
      console.warn(`Unknown travel destination: ${regionId}`);
      return;
    }
    this._exitHome();
    if (this.currentRegion === regionId && this.running && !spot) {
      this._closeWorldMap();
      this._closeWardrobe();
      this._closeDialogue();
      return;
    }

    this._closeWorldMap();
    this._closeWardrobe();
    this._closeDialogue();
    this._closePlazaHoloMap();
    this.campaign.cancelEffect();
    this.defense.destination=null;
    this.journey = this.departures = null;
    this.castView = null;
    this.teleportLock = false;
    this.teleportLevitation = 0;
    soundEngine.playElementSelect(regionId === 'capital' ? 'kim' : regionId);
    this.portalCooldown = .65;
    this.skillMove = null;

    // Instant in-region fast travel (e.g. Plaza <-> Palace Gate <-> Market <-> Academy <-> Farms in Thánh Đô!)
    if (this.currentRegion === regionId && this.running && spot) {
      this._placePlayerAtSpot(spot);
      this._saveProgress();
      return;
    }

    this.isSwimming=false;
    this.swimLift=0;
    this.btnFlyToggle?.classList.remove('active-mode');
    this.btnMobileFly?.classList.remove('active-mode');
    this.curtainEl.classList.add('active');
    this.travelling = true;
    this.travelTimer = setTimeout(() => {
      // Dispose previous dynamically built Kingdom if leaving one
      if (this.activeKingdom) {
        releaseObject(this.activeKingdom.root, new Set([this.sharedWaterMat]));
        this.activeKingdom = null;
      }

      this.currentRegion = regionId;
      this.lastDistrict = '';
      this.lastRoomKey = '';
      this.roomBadgeEl.classList.add('hidden');

      if (regionId === 'capital') {
        this.capitalRoot.visible = true;
        this.interactables = this.capitalInteractables.slice();
        this.colliders = this.capitalColliders.slice();
        this.activeDoors = this.capitalDoors.slice();
        this._rebuildPhysicsForCurrentRegion();
        this.playerPos.set(0, 0, 19);
        this.playerVelY = 0;
        this.isGrounded = true;
        this.isFlying = false;
        this.isSitting = false;
        if (this.wingGroup) this.wingGroup.visible = false;
        this.playerFacing = Math.PI;
        this.camYaw = 0;
        soundEngine.startAmbience('capital');
        this._updateZoneStreaming(true);
        if (spot) this._placePlayerAtSpot(spot);
        else this._showLocationBanner('THÁNH ĐÔ NGUYÊN TỐ', 'LUMINARIA SANCTUM • BẢNG PHÒNG THỦ [B]');
      } else {
        this.capitalRoot.visible = false;
        try {
          if (regionId === UMBRA_REALM_ID) this.activeKingdom = buildDominion({ step: CAPITAL_LOCK, ward:this.umbraWard }, this.isPhone);
          else this.activeKingdom = buildElementalKingdom(regionId, {
            waterShaderMat: this.sharedWaterMat,
            createPortalVortexShader,
            ownerName: this.hero?.name || 'Người Được Chọn'
          });
        } catch (error) {
          console.error(`Could not load kingdom "${regionId}"`, error);
          this.activeKingdom = null;
          this.currentRegion = 'capital';
          this.capitalRoot.visible = true;
          this.interactables = this.capitalInteractables.slice();
          this.colliders = this.capitalColliders.slice();
          this.activeDoors = this.capitalDoors.slice();
          this._rebuildPhysicsForCurrentRegion();
          this.playerPos.set(0, 0, 19);
          this.playerVelY = 0;
          this.isGrounded = true;
          this.isFlying = false;
          this.isSitting = false;
          this.isSwimming = false;
          if (this.wingGroup) this.wingGroup.visible = false;
          this.playerFacing = Math.PI;
          this.camYaw = 0;
          soundEngine.startAmbience('capital');
          this.travelling = false;
          this.campaign.refresh();
          this._updateZoneStreaming(true);
          this._snapCameraImmediate();
          this._showToast('Không thể mở vương quốc. Bạn đã trở về Thánh Đô.');
          setTimeout(() => this.curtainEl.classList.remove('active'), 160);
          return;
        }
        if (regionId!==UMBRA_REALM_ID) {
          this.activeKingdom.grid=connectRealm(this.activeKingdom,this.defense.sim.altar);
        }
        this.scene.add(this.activeKingdom.root);
        if (regionId !== UMBRA_REALM_ID) {
          this.activeKingdom.neighbours = neighbourhood(this.activeKingdom.root, regionId, this.activeKingdom.villagers, this.isPhone);
        }
        this.interactables = this.activeKingdom.interactables;
        this.colliders = this.activeKingdom.colliders;
        this.activeDoors = this.activeKingdom.heroHouseDoors || [];
        this._rebuildPhysicsForCurrentRegion();
        this.playerPos.copy(this.activeKingdom.spawnPos);
        this.camPitch = ['kim','hoa','moc'].includes(regionId) ? -.142 : .025;
        this.camDist = 7.8;
        this.playerVelY = 0;
        this.isGrounded = true;
        this.isFlying = false;
        this.isSitting = false;
        if (this.wingGroup) this.wingGroup.visible = false;
        this.playerFacing = Math.PI;
        this.camYaw = 0;
        soundEngine.startAmbience(regionId);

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
        if (regionId === 'thuy' && spot!=='depths') {
          this._showToast('Đi theo lối cát ngọc xuống biển. Khi vào nước, bạn sẽ tự biến thành người cá.');
        } else if (!spot) {
          const destinationName = ELEMENTS[regionId]?.kingdom.name || UMBRA_TELEPORT_DESTINATION.kingdom.name;
          this._showToast(`✨ Đã dịch chuyển đến ${destinationName}!`);
        }
      }

      if (restore) this._restorePosition(restore);
      this.travelling = false;
      this.campaign.refresh();
      this._updateZoneStreaming();
      this._saveProgress();
      this.introPanTimer = restore || spot || this.isPhone || this.dialogueQueue ? 0 : 1.6;
      if (!this.introPanTimer) this._snapCameraImmediate();
      setTimeout(() => this.curtainEl.classList.remove('active'), 160);
    }, 320);
  }

  _snapCameraImmediate() {
    if (this.cameraMode === 'first') {
      const eye = new THREE.Vector3(this.playerPos.x, this.playerPos.y + 1.62, this.playerPos.z);
      const lookDir = new THREE.Vector3(
        -Math.sin(this.camYaw) * Math.cos(this.camPitch),
        Math.sin(this.camPitch),
        -Math.cos(this.camYaw) * Math.cos(this.camPitch)
      );
      this.camera.position.copy(eye);
      this.camera.lookAt(eye.clone().add(lookDir));
      return;
    }
    const {safePos,lookTarget} = this._thirdPersonFrame();
    this.camera.position.copy(safePos);
    this.camera.lookAt(lookTarget);
  }

  _placePlayerAtSpot(spot) {
    this.journey = null;
    this._exitHome();
    this.playerVelY = 0;
    this.skillMove = null;
    this.isSitting = this.isSwimming = false;
    this.isGrounded = true;
    this.introPanTimer = 0;
    // camYaw = 0 places camera SOUTH (+Z) of hero looking NORTH (-Z) straight into buildings & gates!
    if(this.activeKingdom && spot==='sanctuary'){
      spot='site-'+this.activeKingdom.waypoints.findIndex(p=>p.label.startsWith('Thánh Địa '));
    }
    if(this.activeKingdom?.grid && (spot==='depths'||spot==='altar')){
      spot='site-'+this.activeKingdom.waypoints.indexOf(this.activeKingdom.grid.waypoint);
    }
    if(this.activeKingdom?.shadow && spot==='shadow'){
      spot='site-'+this.activeKingdom.waypoints.indexOf(this.activeKingdom.shadow.waypoint);
    }
    const court=this.currentCourt;
    if (spot==='court' && court) {
      court.root.getWorldPosition(this.playerPos);
      this.playerPos.x-=.85;
      this.playerPos.z+=4.82;
      this.camYaw=-.12;
      this.camPitch=this.currentRegion==='thuy'?.03:this.cameraMode==='first'?.44:.42;
      this.camDist=Math.max(5.2,5.1/this.camera.aspect);
      this.playerFacing=Math.PI;
      this.swimLift=0;
      this.isFlying=this.wingGroup.visible=false;
      this._syncFlightControls();
      this.bannerEl.classList.add('hidden');
      this._showToast(court.root.name);
    } else if (this.currentRegion==='capital' && /^stone-[0-4]$/.test(spot)) {
      this.defense.altarView.place(Number(spot.at(-1)));
    } else if (this.currentRegion==='capital' && (Object.hasOwn(stops,spot)||spot==='cellar')) {
      this.defense.place(spot);
    } else if (this.activeKingdom && (spot === 'nearby-home' || spot.startsWith('site-'))) {
      this.bannerEl.classList.add('hidden');
      const point = spot === 'nearby-home'
        ? residenceStop(this.activeKingdom, this.physics, this.playerPos)
        : this.activeKingdom.waypoints[Number(spot.slice(5))];
      if(!point) return;
      this.isFlying=!!point.fly;
      this.isGrounded=!point.fly;
      this.wingGroup.visible=this.isFlying;
      this.btnFlyToggle?.classList.toggle('active-mode',this.isFlying);
      this.btnMobileFly?.classList.toggle('active-mode',this.isFlying);
      this.swimLift=this.currentRegion==='thuy'&&point.y<0
        ? Math.max(0,point.y-this.activeKingdom.getHeight(point.x,point.z)-3.15):0;
      this.playerPos.set(point.x,point.y,point.z);
      this.camYaw=point.yaw;
      this.camPitch = point.fly ? .24 : this.currentRegion === 'thuy' && point.y < 0 ? -.18 : -.085;
      this.camDist=point.fly?14:8;
      if(point===this.activeKingdom.shadow?.waypoint){
        this.camDist=22;
        this.camPitch=.11;
      }
      if(point.label.startsWith('Thánh Địa ')){this.camDist=14;this.camPitch=.16;}
      this.playerFacing=point.yaw+Math.PI;
      this._showToast(point.label);
    } else if (spot === 'plaza' || spot === 'plaza_orb') {
      this.playerPos.set(0, 0, 19);
      this.playerFacing = Math.PI;
      this.camYaw = this.camera.aspect < 0.9 ? 0 : -0.205;
      this.camPitch = this.camera?.aspect < 0.9 ? -0.052 : -0.012;
      this.camDist = this.camera.aspect < 0.9 ? 7.2 : 6.0;
      this._showToast('🔮 Quảng Trường Quả Cầu Trung Tâm! Bắn Tia Phép Thuật vào Quả Cầu (E hoặc chiêu 1–5) để tới 5 Vương Quốc!');
    } else if (spot === 'orb_beam') {
      this.playerPos.set(0, 0, 17.5);
      this.playerFacing = Math.PI;
      this.camYaw = 0.42;
      this.camPitch = 0.18;
      this.camDist = 11.8;
      if (this.hero) {
        this._fireBeamToAstralOrb(this.hero.elementId, false, 8.0, null);
      }
    } else if (spot === 'holo_map') {
      this.playerPos.set(0, 0, 17.5);
      this.playerFacing = Math.PI;
      this.camYaw = 0;
      this.camPitch = 0.06;
      this.camDist = 15.5;
      this._openPlazaHoloMap();
      if (this.holoMap) this.holoMap.openAnim = 1.0;
    } else if (spot === 'holo_teleport') {
      this.playerPos.set(0, 0, 16.5);
      this.playerFacing = Math.PI;
      this.camYaw = 0.22;
      this.camPitch = 0.12;
      this.camDist = 14.5;
      this._openPlazaHoloMap();
      if (this.holoMap) this.holoMap.openAnim = 1.0;
      this._begin3SecondTeleport(this.hero?.elementId || 'kim', new THREE.Vector3(0, 12.2, 0), false);
    } else if (spot === 'palace_gate' || spot === 'royal') {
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
      this._showToast('👑 Chánh Điện Ngai Vàng! Hội kiến Đức Vua & Hoàng Hậu Ánh Sáng và khám phá 20 Phòng!');
    } else if (spot === 'capital_house' || spot === 'house') {
      this.playerPos.set(this.capitalHouseOrigin.x - 1.6, 0, this.capitalHouseOrigin.z + 13.5);
      this.playerFacing = Math.PI;
      this.camYaw = 0;
      this.camPitch = -0.086;
      this.camDist = 10.5;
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
    } else if (spot === 'market') {
      this.playerPos.set(145, 0, 0);
      this.playerFacing = Math.PI / 2;
      this.camYaw = -Math.PI / 2;
      this.camPitch = 0.22;
      this.camDist = 11.2;
      this._showToast('🛒 Khu Chợ Đại Thương Mại! Đầy đủ sạp 🐟 Cá Hải Sản Tươi, 🥬 Nông Sản & 🥩 Thịt Sạch!');
    } else if (spot === 'academy') {
      this.playerPos.set(-245, 0, 44);
      this.playerFacing = Math.PI;
      this.camYaw = 0;
      this.camPitch = 0.16;
      this.camDist = 13.5;
      this._showToast('🎓 Khu Trường Học — Học Viện Nguyên Tố (Tháp Đồng Hồ & Sân Huấn Luyện 5 Hệ)!');
    } else if (spot === 'entertainment') {
      this.playerPos.set(234, 0, 234);
      this.playerFacing = Math.PI * 0.25;
      this.camYaw = -Math.PI * 0.75;
      this.camPitch = 0.20;
      this.camDist = 13.0;
      this._showToast('🎡 Khu Giải Trí & Lễ Hội Hoa Anh Đào (Nhà Hát Lộ Thiên & Rừng Anh Đào)!');
    } else if (spot === 'livestock') {
      this.playerPos.set(-224, 0, 224);
      this.playerFacing = -Math.PI * 0.25;
      this.camYaw = Math.PI * 0.75;
      this.camPitch = 0.20;
      this.camDist = 13.0;
      this._showToast('🐄 Khu Chăn Nuôi & Thảo Nguyên Gia Súc (Chuồng Trại, Cừu, Bò, Ngựa & Gà Thả Vườn)!');
    } else if (spot === 'farms_south') {
      this.playerPos.set(-10, 0, 954);
      this.playerFacing = 0;
      this.camYaw = Math.PI * 0.76;
      this.camPitch = 0.16;
      this.camDist = 7.5;
      this._showToast('🌾 Đại Đồng Ruộng 10× Ngoại Thành (Lúa, Rau Củ, Vườn Cây Ăn Trái & Cánh Đồng Hoa)! Nhấn E để Thu Hoạch!');
    } else if (spot === 'city_gate_south') {
      this.playerPos.set(0, 0, 968);
      this.playerFacing = Math.PI;
      this.camYaw = 0;
      this.camPitch = 0.14;
      this.camDist = 15.0;
      this._showToast('🏛 Cổng Thành Nam — Lối Vào Thánh Đô Luminaria kết nối trực tiếp Đại Đồng Ruộng Ngoại Thành!');
    } else if (spot === 'house_inside') {
      this.playerPos.set(this.capitalHouseOrigin.x + 2.8, 0, this.capitalHouseOrigin.z + 1.8);
      this.playerFacing = Math.PI;
      this.camYaw = -0.35;
      this.camPitch = 0.14;
      this.camDist = 5.4;
      this._showToast('🏡 Nội thất 3D Tư Dinh: Bếp Lò, Bàn Ăn, Kho Chứa Đồ (Rương & Thùng Gỗ) và Cửa Đóng Mở Vật Lý!');
    } else if (spot === 'canal_swim') {
      this.playerPos.set(35, -0.78, 36);
      this.playerFacing = -Math.PI * 0.25;
      this.camYaw = Math.PI * 0.75;
      this.camPitch = 0.28;
      this.camDist = 8.5;
      this.isSwimming = true;
    } else if (spot === 'fly_over') {
      this.playerPos.set(0, 24, 34);
      this.playerFacing = Math.PI;
      this.camYaw = 0;
      this.camPitch = 0.22;
      this.camDist = 11.0;
      this.isFlying = true;
      if (this.wingGroup) this.wingGroup.visible = true;
    } else if (spot === 'farms_east') {
      this.playerPos.set(965, 0, 16);
      this.playerFacing = Math.PI * 0.4;
      this.camYaw = -Math.PI * 0.6;
      this.camPitch = 0.26;
      this.camDist = 14.5;
      this._showToast('🥕 Vành Đai Nông Nghiệp Xen Canh Phía Đông (Lúa • Cà rốt • Củ cải • Khoai tây • Cà chua • Dưa leo • Bí)!');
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
    this._updateZoneStreaming();
    this._snapCameraImmediate();
  }

  _showLocationBanner(title, sub) {
    this.bannerEl.querySelector('.banner-title').textContent = title;
    this.bannerEl.querySelector('.banner-sub').textContent = sub;
    this.bannerEl.classList.remove('hidden');
    this.bannerEl.classList.remove('banner-show');
    void this.bannerEl.offsetWidth;
    this.bannerEl.classList.add('banner-show');
    clearTimeout(this.bannerTimer);
    this.bannerTimer = setTimeout(() => this.bannerEl.classList.add('hidden'), 5200);
  }

  _openWorldMap() {
    this.worldMapModal.classList.remove('hidden');
    const regions = [
      {
        id: 'capital',
        title: '🏛 Thánh Đô Nguyên Tố',
        en: 'Luminaria Sanctum',
        color: '#f5c542',
        desc: 'Từ quảng trường, theo đại lộ vào Hoàng Cung. Hai hành lang bên điện dẫn đến Ngũ Hành Thần Trận. Nhấn B để xem báo động, chọn cổng xuất quân hoặc tìm các Thánh Địa.',
        tags: ['Bốn phòng tuyến', 'Ba Thánh Điện', 'Ngũ Hành Thần Trận', 'Đại Cổng Không Gian']
      },
      ...ELEMENT_ORDER.map((id) => {
        const el = ELEMENTS[id];
        const v = DARK_VILLAINS.find((d) => d.targetElementId === id);
        const ecoMap = {
          kim: ['Thiên Kim Cung', 'Bậc bay Thiên Sơn', 'Bục nâng Quang Kim', 'Chợ Ngân Lĩnh'],
          moc: ['Đại Thụ Thần Mộc', 'Giỏ dây leo', 'Làng Mây', 'Chợ Tán Mây'],
          thuy: ['Hải Long Cung', 'Bong bóng Ngọc Triều', 'Huyền Quy', 'Chợ Hải Châu'],
          hoa: ['Hỏa Thần Điện', 'Tàu nhiệt Ngũ Hỏa', 'Đại lò rèn Hắc Nham', 'Hội Thắp Lửa'],
          tho: ['Thành Địa Tâm', 'Tàu mỏ Huyền Nham', 'Thang đá', 'Phường chạm ngọc']
        };
        return {
          id,
          title: `${el.kingdom.shortName} (${el.name})`,
          en: el.kingdom.enName,
          color: el.color,
          desc: `${el.kingdom.desc} ${v ? `Địch: ${v.icon} ${v.name}.` : ''}`,
          tags: ecoMap[id]
        };
      }),
      {
        id: UMBRA_REALM_ID,
        title: '🌑 Vương quốc Hắc Ám',
        en: 'Umbra Dominion',
        color: UMBRA_TELEPORT_DESTINATION.color,
        desc: 'Lãnh địa của Hắc Đế với Hắc Nguyệt Thành, sáu lãnh địa, pháo đài bóng đêm và những cây cầu vượt vực sâu.',
        tags: ['Hắc Nguyệt Thành', '6 lãnh địa', 'Cổng về Thánh Đô', 'Bản đồ 3D riêng']
      }
    ];

    const homeEl = this.hero?.element || ELEMENTS.kim;
    const localStops = this.activeKingdom?.waypoints || [];
    // The original indices are used for quick travel and the paired crystal gates.
    const localButtons = (stations) => localStops.map((point, i) => {
      if (!!point.station !== stations) return '';
      return `<button class="wm-quick-btn" data-quick-region="${this.currentRegion}" data-quick-spot="site-${i}">${stations ? '◆ ' : ''}${point.label}</button>`;
    }).join('');
    this.worldMapBody.innerHTML = `
      <div class="wm-quick-strip wm-local">
        <strong>Thánh Đô · Hoàng thành và bốn phòng tuyến</strong>
        ${Object.entries(stops).map(([spot,[name]])=>`<button class="wm-quick-btn" data-quick-region="capital" data-quick-spot="${spot}">${name}</button>`).join('')}
      </div>
      <div class="wm-quick-strip wm-local">
        <strong>Hội kiến tại năm vương quốc</strong>
        ${Object.entries(courts).map(([id,c])=>`<button class="wm-quick-btn" data-quick-region="${id}" data-quick-spot="court">${c.name}</button>`).join('')}
      </div>
      <div class="wm-quick-strip wm-local">
        <strong>Địa Tâm Ngũ Hành · Vào chính điện, đến gần đá rồi nhấn E hoặc chạm để truyền phép</strong>
        ${realms.map(([id,title],i)=>`<button class="wm-quick-btn" data-quick-region="${id}" data-quick-spot="depths">${title} · ${this.defense.sim.altar.hearts.active(i)?'✧ Kết giới '+Math.floor(this.defense.sim.altar.hearts.levels[i])+'%':'Địa mạch yếu · Chưa dựng kết giới'}</button>`).join('')}
      </div>
      <div class="wm-quick-strip wm-local">
        <strong>Vương quốc Hắc Ám · Hắc Nguyệt Thành</strong>
        <button class="wm-quick-btn" data-quick-region="umbra" data-quick-spot="shadow">Pháp trận Nhật Thực · ${this.umbraWard?'✧ Đã kích hoạt':'Chưa kích hoạt'}</button>
      </div>
      ${localStops.length ? `<div class="wm-quick-strip wm-local">
        <strong>Đi trong vương quốc</strong>
        <small>◆ Chọn bến, sau đó nhấn E hoặc chạm lời nhắc để chọn chuyến.</small>
        ${localButtons(true)}
      </div>
      <div class="wm-quick-strip wm-local">
        <button class="wm-quick-btn" data-quick-region="${this.currentRegion}" data-quick-spot="nearby-home">Nhà dân gần nhất</button>
        ${localButtons(false)}
      </div>` : ''}
      <div class="wm-quick-strip">
        <button class="wm-quick-btn" data-quick-region="capital" data-quick-spot="plaza">🔮 Quả Cầu Trung Tâm</button>
        <button class="wm-quick-btn" data-quick-region="capital" data-quick-spot="palace_gate">👑 Hoàng Cung Quang Minh</button>
        <button class="wm-quick-btn" data-quick-region="capital" data-quick-spot="capital_house">🏡 Tư Dinh Thánh Đô</button>
        <button class="wm-quick-btn" data-quick-region="capital" data-quick-spot="market">🛒 Khu Chợ (Cá/Rau/Thịt)</button>
        <button class="wm-quick-btn" data-quick-region="capital" data-quick-spot="academy">🎓 Học Viện Nguyên Tố</button>
        <button class="wm-quick-btn" data-quick-region="capital" data-quick-spot="entertainment">🎡 Khu Giải Trí Anh Đào</button>
        <button class="wm-quick-btn" data-quick-region="capital" data-quick-spot="livestock">🐄 Khu Chăn Nuôi</button>
        <button class="wm-quick-btn" data-quick-region="capital" data-quick-spot="city_gate_south">🏛 Cổng Thành Nam ↔ Đồng Ruộng</button>
        <button class="wm-quick-btn" data-quick-region="capital" data-quick-spot="farms_south">🌾 Đồng Ruộng 10× • Vườn Trái & Hoa</button>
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

  _saveProgress(send = true) {
    if (!this.running || this.travelling || !this.progress || !this.hero) return;
    const outside = this.interior?.outside;
    const h = this.hero;
    const flags = Number(this.questState.talkedHerald) + 2 * Number(this.questState.inspectedAltar) +
      4 * Number(this.questState.resonatedPortal);
    this.progress.write({
      version: 2, completed: this.campaign.completed, flags, honors: {...this.defense.sim.honors},
      stones: this.defense.sim.altar.snapshot(),
      hearts: this.defense.sim.altar.hearts.snapshot(),
      awakened: this.defense.sim.altar.hearts.awakened, umbraWard:this.umbraWard,
      stage: this.campaign.stage, replay: this.campaign.replay,
      elementId: h.elementId, name: h.name, alt: !!h.useAltGender, weaponTier: h.weaponTier,
      outfit: this.selectedOutfit?.id || '', region: this.currentRegion,
      position: (outside?.pos ?? this.journey?.line.stops[this.journey.from].pos ?? this.playerPos).toArray().map(v => Math.round(v * 1000) / 1000),
      facing: outside?.facing ?? this.playerFacing, flying: outside?.flying ?? this.isFlying, fruit: this.ateMiracleFruit,
      inventory: { ...this.inventory }, storageVault: { ...this.storageVault },
      playerGold: this.playerGold, magicResearchLv: this.magicResearchLv
    }, send);
  }

  _restorePosition(save) {
    const [x,y,z] = save.position;
    // Load the farm collision data before checking a saved farm position.
    const previous = this.playerPos.clone();
    this.playerPos.set(x,y,z);
    this._updateZoneStreaming();
    const floor = this.physics.getSupportHeight(x,z,y,this._getGroundHeight(x,z));
    this.playerPos.y = Math.max(floor,y);
    if (this.physics.collidesHorizontal(x,z,this.playerPos.y)) {
      this.playerPos.copy(previous);
      this._showToast('Điểm lưu bị chắn. Đã trở về điểm đến an toàn.');
    } else {
      this.playerFacing = save.facing;
      this.camYaw = save.facing - Math.PI;
      this.isFlying = save.flying;
      if (this.currentRegion === 'thuy' && y < 0) {
        this.swimLift = Math.max(0, y - this.activeKingdom.getHeight(x,z) - 3.15);
      }
      this.wingGroup.visible = this.isFlying;
      this.isGrounded = !this.isFlying && this.playerPos.y <= floor + 0.05;
      this.btnFlyToggle?.classList.toggle('active-mode', this.isFlying);
      this.btnMobileFly?.classList.toggle('active-mode', this.isFlying);
    }
    this.introPanTimer = 0;
    this._snapCameraImmediate();
  }

  start(heroData) {
    const save = this.progress?.current;
    const resume = save && !heroData.initialDest;
    this.defense.restore(save?.honors,save?.stones,save?.hearts);
    this.defense.sim.altar.hearts.awakened=save?.awakened??0;
    this.umbraWard=save?.umbraWard??false;
    this.campaign.completed = save?.completed || 0;
    this.campaign.stage = save?.stage ?? 0;
    this.campaign.replay = save?.replay ?? false;
    this.hero = heroData;
    heroData.name = heroData.name.replace(/[<>\x00-\x1f]/g, '').trim().slice(0,24) || heroData.element.defaultName;
    if (heroData.elementId === 'hoa') {
      heroData.weaponTier = this.campaign.forged ? 5 : Math.min(4,heroData.weaponTier);
      heroData.weapon = heroData.element.weapons[heroData.weaponTier-1];
    }
    this.selectedOutfit = save?.elementId === heroData.elementId ? outfitById.get(save.outfit) || null : null;
    if (save) {
      this.inventory = { ...save.inventory };
      this.storageVault = { ...save.storageVault };
      this.magicResearchLv = save.magicResearchLv;
      this.playerGold = save.playerGold;
    }
    const flags = save?.flags || 0;
    this.questState = { talkedHerald: !!(flags & 1), inspectedAltar: !!(flags & 2), resonatedPortal: !!(flags & 4) };
    this.cooldowns = [0, 0, 0, 0, 0];
    this.currentRegion = 'capital';
    this.ateMiracleFruit = !!save?.fruit;
    this.portalCooldown = 1.5;
    if (this.activeKingdom) {
      releaseObject(this.activeKingdom.root, new Set([this.sharedWaterMat]));
      this.activeKingdom = null;
    }
    this.isFlying = this.isSwimming = this.isSitting = false;
    this.activeDoors = this.capitalDoors.slice();
    this.capitalRoot.visible = true;
    this.interactables = this.capitalInteractables.slice();
    this.colliders = this.capitalColliders.slice();
    this._rebuildPhysicsForCurrentRegion();
    this.playerPos.set(0, 0, 19);
    this.playerVelY = 0;
    this.isGrounded = true;
    this.playerFacing = Math.PI;
    this.camYaw = this.camera.aspect < 0.9 ? 0 : -0.205;
    this.camPitch = this.camera?.aspect < 0.9 ? -0.052 : -0.012;
    this.camDist = this.camera.aspect < 0.9 ? 7.2 : 6.0;
    this.introPanTimer = this.isPhone ? 0 : 2.2;
    this._snapCameraImmediate();

    this._spawnHero(heroData);
    this._setupHUD(heroData);
    this._renderQuestUI();

    document.getElementById('btn-world-mute').textContent = soundEngine.muted ? '🔇' : '🔊';
    soundEngine.startAmbience('capital');
    this._showLocationBanner('THÁNH ĐÔ NGUYÊN TỐ', 'LUMINARIA SANCTUM • BẢNG PHÒNG THỦ [B]');

    if (!this.isPhone) this._showToast(`Chào mừng ${heroData.name}! Bắn tia phép vào Quả Cầu Trung Tâm đi 5 Vương Quốc, nhấn 👘 Thời Trang thử 50+ bộ đồ!`);

    this.running = true;
    this.clock.start();
    if (typeof heroData.initialHour === 'number') this.envSystem?.setHour(heroData.initialHour);
    if (heroData.initialWeather) this.envSystem?.setWeatherById(heroData.initialWeather);
    if (heroData.initialSeason) this.envSystem?.setSeasonById(heroData.initialSeason);
    if (heroData.initialQual) this._applyQualityPreset(heroData.initialQual, false);
    if (heroData.initialFly) {
      this.isFlying = true;
      if (this.wingGroup) this.wingGroup.visible = true;
    }
    this._refreshEnvHUD();
    if (heroData.initialDest) {
      const dest = heroData.initialDest;
      if (ELEMENTS[dest] || dest === UMBRA_REALM_ID) {
        this.travelToRegion(dest);
      } else if (dest === 'kingdom_house') {
        this.travelToRegion(heroData.elementId, 'kingdom_house');
      } else {
        this._placePlayerAtSpot(dest);
      }
    }
    if (heroData.initialCam === 'first') {
      this._toggleCameraMode('first');
    }
    if (resume && save.region !== 'capital') {
      this.travelToRegion(save.region, null, save);
    } else {
      if (resume) this._restorePosition(save);
      this.campaign.refresh();
      this._saveProgress();
    }
    this.autosaveTimer = window.setInterval(() => this._saveProgress(), 8000);
    this._updateZoneStreaming(true);
    this._loop();
  }

  _resetInput() {
    this.altitudeTouches.clear();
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
  }

  stop() {
    this.wardView.stop();
    this._exitHome();
    this._saveProgress();
    this.journey = null;
    clearInterval(this.autosaveTimer);
    clearTimeout(this.travelTimer);
    this.travelling = false;
    this.running = false;
    this.skillMove = null;
    this.orbBeamInProgress = false;
    this.campaign.cancelEffect();
    this.castView = null;
    for (const fx of this.vfxEffects) releaseObject(fx.mesh);
    this.vfxEffects.length = 0;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this._resetInput();
    this.questBoxEl?.classList.remove('mobile-open');
    this._closeDialogue();
    this._closeCodex();
    this._closeWardrobe();
    this._closeWorldMap();
    this._closePlazaHoloMap();
    this.teleportLock = false;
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
    this.campaign.render();
  }

  _showToast(msg) {
    this.toastEl.textContent = msg;
    this.toastEl.classList.remove('hidden');
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastEl.classList.add('hidden'), 3800);
  }

  _skillMove(fwd, distance, duration) {
    const dx = fwd.x * distance, dz = fwd.z * distance;
    const fraction = this.physics.sweepFraction(this.playerPos, dx, dz, (x, z, y) => {
      if (this.interior) return this._outsideInterior(x,z);
      const r = Math.hypot(x, z);
      if (this.currentRegion !== 'capital') {
        return r > this.activeKingdom.boundaryRadius;
      }
      const axis = Math.min(Math.abs(x),Math.abs(z));
      return r > 2245 || (r>913 && r<927 && axis>15 && y<26) ||
        (!this.isFlying && ((r>44.8 && r<55.2 && axis>5.5) || (r>445.5 && r<464.5 && axis>10.2)));
    });
    this.skillMove = { dx: dx*fraction, dz: dz*fraction, duration, elapsed: 0 };
    return Math.abs(distance * fraction);
  }

  _castSkill(idx) {
    if (this.journey) return;
    if (this.interior?.v?.recharge) return;
    if (this.defense.sim.altar.ritual?.age < ritualTime.contact) return;
    if (this.campaign.busy || this.dialogueQueue || this.travelling || !this.hero || idx < 0 || idx >= 5 || this.cooldowns[idx] > 0) return;
    const el = this.hero.element;
    const sk = el.skills[idx];
    if (this.isSitting) this._standUpFromSeat();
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

    const questCast = !this.interior && this.campaign.aimSkill(idx); // Align before capturing the spell direction.
    const target = !this.interior && !questCast && this.currentRegion==='capital' &&
      this.defense.sim.cast(this.playerPos,el.id,idx,this.hero.weaponTier);
    if(target)this.playerFacing=Math.atan2(target.x-this.playerPos.x,target.z-this.playerPos.z);
    const castOrigin = this.playerPos.clone();
    const fwd = new THREE.Vector3(Math.sin(this.playerFacing), 0, Math.cos(this.playerFacing));

    let travelDistance;
    // Distinct physical movement mechanics per element!
    if (el.id === 'kim' && idx === 1) {
      // [2] Thuấn Bộ Kiếm Ảnh: high-speed 10m golden blink-dash forward!
      travelDistance = this._skillMove(fwd, 10.0, 0.19);
    } else if (el.id === 'thuy' && idx === 1) {
      // [2] Lướt Sóng Bạch Triều: physically surfs 11m forward!
      travelDistance = this._skillMove(fwd, 11.0, 0.81);
    } else if (el.id === 'thuy' && idx === 3) {
      // [Q] Thủy Trụ Phóng Không: launches hero 7m skyward on ocean geyser!
      this.playerVelY = 15.6;
      this.isGrounded = false;
    } else if (el.id === 'hoa' && idx === 1) {
      // [2] Phượng Vũ Hậu Nhảy: acrobatic backflip 7m backward while dropping magma bombs!
      travelDistance = this._skillMove(fwd, -7.0, 0.54);
      this.playerVelY = 7.4;
      this.isGrounded = false;
    } else if (el.id === 'tho' && idx === 1) {
      // [2] Nhảy Búa Thiên Thạch: leaps forward into heavy crater slam!
      travelDistance = this._skillMove(fwd, 5.2, 0.69);
      this.playerVelY = 9.5;
      this.isGrounded = false;
    }

    this.bannerEl.classList.add('hidden');
    if (idx >= 3) {
      const phoenix = sk.type === 'phoenixSwoop';
      const ultimate = idx === 4;
      const guardian = idx === 3 && ['kim','moc','tho'].includes(el.id);
      this.castView = {age:0, duration:guardian ? 2.8 : phoenix ? 2.52 : ultimate ? 2.65 : 1.6,
        pull:guardian ? (this.camera.aspect < .82 ? 6 : 1.6) : ultimate ? 6.4 : phoenix ? 3.6 : 1.85, lift:guardian ? 1.3 : ultimate ? 2.4 : phoenix ? 1.25 : 0.4,
        bank:phoenix && !this.campaign.inReach ? -0.32 : 0};
    }
    if (idx === 4) this.cameraShake = 0.45;
    else if (idx === 3 || (el.id === 'tho' && idx <= 1)) this.cameraShake = 0.22;

    spawnBespokeSkillVFX({
      scene: this.scene,
      vfxEffects: this.vfxEffects,
      element: el,
      skillIdx: idx,
      focus: questCast ? this.campaign.focus : target ? new THREE.Vector3(target.x,1.35,target.z) : null,
      weaponTier:this.hero.weaponTier,
      travelDistance,
      groundAt: (x,z) => this.physics.getSupportHeight(x,z,castOrigin.y,this._getGroundHeight(x,z)),
      playerPos: castOrigin,
      playerFacing: this.playerFacing
    });

    // Casting a spell near the Central Crystal Astral Orb in the Plaza channels a FULL dramatic Anime Magic Beam FIRST,
    // and upon striking the Orb projects the Floating 3D Holographic World Map directly above the Plaza Pillar!
    if (!this.interior && !questCast && this.currentRegion === 'capital' && Math.hypot(this.playerPos.x, this.playerPos.z) < 28 && !this.orbBeamInProgress && !this.teleportLock) {
      this._fireBeamToAstralOrb(el.id, false, 1.65, () => {
        if (this.running && this.currentRegion === 'capital') {
          this._openPlazaHoloMap();
        }
      });
    }

    const icons = ['⚔', '⚡', '✦', '💥', '👑'];
    this._showToast(`${icons[idx]} ${sk.name}`);
    if (questCast) this.campaign.beginAction();
    else if (this.campaign.inReach && this.campaign.objective.skill !== undefined) {
      this._showToast('Cần dùng chiêu ' + el.skills[this.campaign.objective.skill].key + ' · ' + this.campaign.objective.action);
    }
  }

  _enterHome(entry) {
    if (this.interior || this.teleportLock || this.campaign.busy) return;
    const room = entry.type==='depths' ? openDepths(this,entry.index) : expandedHome(this.currentRegion, entry);
    room.outside = {
      pos: this.playerPos.clone(), facing: this.playerFacing, flying: this.isFlying,
      swimming: this.isSwimming, grounded: this.isGrounded, swimLift: this.swimLift,
      yaw: this.camYaw, pitch: this.camPitch, distance: this.camDist,
      physics: this.physics, interactions: this.interactables, door: entry.door,
      hidden: [], fog: this.scene.fog
    };
    this._resetThreshold();
    this.interior = room;
    this.scene.fog = room.fog ?? null;
    for (const obj of this.scene.children) {
      if (!obj.visible || obj.isLight || obj === this.playerRig.group || obj === this.footShadow) continue;
      obj.visible = false;
      room.outside.hidden.push(obj);
    }
    this.scene.add(room.root);
    this.physics = room.physics;
    this.interactables = room.items;
    this.playerPos.set(0, 0, room.halfD - 6.5);
    this.isFlying = this.isSwimming = false;
    this.isGrounded = true;
    this.playerFacing = Math.PI;
    this.camYaw = 0;
    this.camPitch = .085;
    this.camDist = 5.8;
    room.enter?.();
    this.btnExitHome.classList.remove('hidden');
    this.roomBadgeEl.classList.add('hidden');
    this._syncFlightControls();
    this._snapCameraImmediate();
    soundEngine.playDoorSFX(true);
  }

  _resetThreshold() {
    this._resetInput();
    this.nearestInteractable = null;
    this.interactPromptEl.classList.add('hidden');
    this.introPanTimer = this.playerVelY = 0;
    this.seatInfo = this.skillMove = this.castView = null;
    this.isSitting = false;
    this.dust.update(0, null);
    this.bannerEl.classList.add('hidden');
    for (const fx of this.vfxEffects) releaseObject(fx.mesh);
    this.vfxEffects.length = 0;
  }

  _exitHome(inner = false) {
    if (!this.interior) return;
    const { outside, root } = this.interior;
    this.interior.dispose?.();
    this.interior = null;
    this._resetThreshold();
    releaseObject(root);
    this.scene.fog = outside.fog;
    for (const obj of outside.hidden) obj.visible = true;
    this.physics = outside.physics;
    this.interactables = outside.interactions;
    this.camYaw = outside.yaw;
    this.camPitch = outside.pitch;
    this.camDist = outside.distance;
    this.playerFacing = outside.facing;
    this.isFlying = outside.flying;
    this.isSwimming = outside.swimming;
    this.isGrounded = outside.grounded;
    this.swimLift = outside.swimLift;
    this.playerPos.copy(outside.pos);
    if (inner && outside.door) {
      const p = outside.door.pos;
      const z = p.z - 1.65;
      if (!this.physics.collidesHorizontal(p.x, z, p.y)) {
        this.playerPos.set(p.x, p.y, z);
        this.isFlying = this.isSwimming = false;
        this.isGrounded = true;
        this.camYaw = 0;
        this.camDist = 4.8;
        this.playerFacing = Math.PI;
      }
    }
    this.btnExitHome.classList.add('hidden');
    this._syncFlightControls();
    this._updateZoneStreaming();
    this._snapCameraImmediate();
    soundEngine.playDoorSFX(false);
  }

  _chooseTransit({line, from}) {
    const station = line.stops[from];
    this.wardrobeTitle.textContent = line.name + ' • ' + station.label;
    this.wardrobeBody.innerHTML = '<div class="orb-beam-grid"></div>';
    const list = this.wardrobeBody.firstChild;
    line.stops.forEach((dest,to) => {
      if (from === to) return;
      const button = document.createElement('button');
      button.className = 'orb-beam-btn';
      button.style.setProperty('--c', ELEMENTS[this.currentRegion]?.color || this.activeKingdom?.color || '#c09aff');
      button.innerHTML = '<strong>Đến ' + dest.label + '</strong><span></span>';
      button.dataset.stop = to;
      button.addEventListener('click', () => {
        this._closeWardrobe();
        this.skillMove = null;
        this.isSitting = this.isFlying = false;
        this.wingGroup.visible = false;
        this.journey = passage(line, from, to);
        this.nearestInteractable = null;
        this._syncFlightControls();
        soundEngine.playTransit('bell', 1);
      });
      list.append(button);
    });
    this.wardrobeModal.classList.remove('hidden');
    this.departures = {line,from,list};
    this._refreshDepartures();
  }

  _refreshDepartures() {
    const {line,from,list} = this.departures;
    if (!list.isConnected || this.wardrobeModal.classList.contains('hidden')) {
      this.departures = null;
      return;
    }
    for (const btn of list.children) {
      const seconds = Math.ceil(line.wait(from,Number(btn.dataset.stop)));
      const label = seconds ? 'Chờ tại bến • ' + seconds + ' giây' : 'Đang đón khách';
      if (btn.lastChild.textContent !== label) btn.lastChild.textContent = label;
    }
  }

  _triggerInteract(item) {
    if (this.campaign.busy || this.travelling || this.dialogueQueue) return;
    if (this.journey) return this.journey.leave();
    if (this.defense.interact(item)) return;
    if (item.type==='depths') return this._enterHome(item);
    if (this.interior?.depths && item.type!=='leave_home') return this.interior.use(item);
    if (item.type === 'ride') return;
    if (item.type === 'station') return this._chooseTransit(item);
    if (item.type === 'crystalGate') {
      if(this.activeKingdom.grid)this.defense.sim.altar.hearts.load(this.activeKingdom.grid.i,1);
      soundEngine.playTransit('crystal',1);
      this._placePlayerAtSpot('site-' + item.target);
      this._saveProgress();
      return;
    }
    if (item.type === 'miracle_fruit' && this.ateMiracleFruit) return;
    if (item.type === 'town') return townDialogue(this,item.actor);
    if (item.type === 'home') return this._enterHome(item);
    if (item.type === 'leave_home' || item.type === 'original_home') return this._exitHome(item.type === 'original_home');
    if (item.type === 'fire_story') return this.campaign.interact(item);
    if (item.type === 'umbra') return this._triggerUmbraInteraction(item);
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
    } else if (item.type === 'astral_orb') {
      if (this.orbBeamInProgress || this.teleportLock) return;
      if (!this.questState.inspectedAltar) {
        this.questState.inspectedAltar = true;
        this._renderQuestUI();
      }
      // Step 1: Hero automatically casts their signature magic beam into the Central Crystal Orb!
      // Step 2: Once the beam slams into the Orb, the 3D Holographic World Map unfolds directly on top of the Plaza Pillar!
      this._fireBeamToAstralOrb(this.hero.elementId, false, 1.65, () => {
        if (this.running && this.currentRegion === 'capital') {
          this._openPlazaHoloMap();
        }
      });
    } else if (item.type === 'district_gate') {
      soundEngine.playElementSelect(this.hero.elementId);
      this._openDistrictGateModal(item.districtId);
    } else if (item.type === 'toggle_door' && item.doorRef) {
      item.doorRef.isOpen = !item.doorRef.isOpen;
      item.doorRef.targetAngle = item.doorRef.isOpen ? 1.62 : 0;
      if (item.doorRef.dynamicState) {
        item.doorRef.dynamicState.enabled = !item.doorRef.isOpen;
      }
      soundEngine.playDoorSFX(item.doorRef.isOpen);
      this._showToast(item.doorRef.isOpen ? '🚪 Đã mở cửa — có thể bước vào bên trong!' : '🚪 Đã đóng chặt cửa (chặn vật lý)!');
    } else if (item.type === 'open_storage') {
      soundEngine.playDoorSFX(true);
      this._openStorageVaultModal();
    } else if (item.type === 'sit_seat') {
      this.isFlying = false;
      if (this.wingGroup) this.wingGroup.visible = false;
      this.isSitting = true;
      this.seatInfo = { pos: item.seatPos ? item.seatPos.clone() : item.pos.clone(), facing: item.seatFacing || 0 };
      this.playerPos.copy(this.seatInfo.pos);
      this.playerFacing = this.seatInfo.facing;
      this.playerVelY = 0;
      soundEngine.playUIClick();
      this._showToast('🪑 Bạn đang ngồi nghỉ ngơi hồi phục tinh lực... (Di chuyển hoặc nhấn E/Space để đứng dậy)');
    } else if (item.type === 'sleep_bed') {
      soundEngine.playSleepChime();
      this.curtainEl.classList.add('active');
      this._showToast('🛏 Đang ngủ say trong căn phòng ấm áp...');
      setTimeout(() => {
        this.envSystem?.setHour(7.0); // Wake up to fresh golden morning 07:00!
        this._showToast('🌅 Chào buổi sáng 07:00! Bạn đã nghỉ ngơi đầy giấc và tràn trề năng lượng Ngũ Hành!');
        setTimeout(() => this.curtainEl.classList.remove('active'), 240);
      }, 650);
    } else if (item.type === 'harvest_crop' && item.cropRef) {
      const cr = item.cropRef;
      if (cr.regrowTimer > 0) {
        this._showToast(`🌱 ${cr.name} đang nảy mầm lại (${Math.ceil(cr.regrowTimer)}s nữa sẽ chín)!`);
        return;
      }
      cr.regrowTimer = 24;
      cr.mesh.scale.y = 0.18;
      this.inventory[cr.id] = (this.inventory[cr.id] || 0) + 2;
      this._saveProgress();
      soundEngine.playHarvestSFX();
      this._showToast(`${cr.icon} Thu hoạch thành công +2 ${cr.name}! Mang về Bếp nấu ăn hoặc bán tại Khu Chợ lấy Vàng!`);
    } else if (item.type === 'market_trade') {
      soundEngine.playCoinSFX();
      this._openMarketTradeModal(item.shopCategory || 'produce');
    } else if (item.type === 'cook_stove') {
      soundEngine.playUIClick();
      this._openCookingModal();
    } else if (item.type === 'magic_research') {
      soundEngine.playElementSelect(this.hero?.elementId || 'kim');
      this._openMagicResearchModal();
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
      if(item.sovereign){
        this.dialogueQueue.sovereign=item.sovereign;
        this.dialogueModal.classList.add('audience');
      }
    } else if (item.type === 'miracle_fruit') {
      soundEngine.playElementSelect('thuy');
      this.ateMiracleFruit = true;
      this._saveProgress();
      this._openDialogue(
        'Cây Trái Thần Kì (Miracle Aqua-Fruit)',
        'Bảo Vật Của Đảo Cánh Cổng — Oceana Kingdom',
        [
          'Ở Oceana, mọi người đều tự hóa người cá khi lặn xuống và trở lại hình dáng cũ khi lên bờ. Phép của quả thần kì còn giúp bạn giữ khả năng lặn khi rời vương quốc.',
          'Hãy theo lối cát ngọc về phía Bắc để đến Hải Đô Dưới Đáy Biển (Oceana Abyssal), thăm cung điện và những rạn san hô!'
        ]
      );
      this._showToast('🫧 Phép lặn đã theo bạn ra ngoài Vương Quốc Đại Dương.');
    }
  }

  _triggerUmbraInteraction(item) {
    soundEngine.playUIClick();
    if (item.what === 'eclipse') {
      this.activeKingdom.shadow.start(this);
    } else if (item.what === 'return') {
      this.travelToRegion('capital');
    } else if (item.what === 'door') {
      this._enterUmbraChamber(item);
    } else if (item.what === 'leave') {
      this._exitHome(true);
    } else if (item.what === 'portalGate') {
      const stopIndex = this.activeKingdom?.waypoints.findIndex((point) => point.ward === item.to) ?? -1;
      if (stopIndex >= 0) this._placePlayerAtSpot(`site-${stopIndex}`);
    } else if (item.what === 'barrier') {
      this._showToast('Kết giới Hắc Nguyệt đang phong tỏa lối vào thành.');
    } else {
      this._showToast(item.label);
    }
  }

  _enterUmbraChamber(entry) {
    const room = buildUmbraChamber(entry);
    room.building = entry.title;
    room.outside = {
      pos: this.playerPos.clone(), facing: this.playerFacing, flying: this.isFlying,
      swimming: this.isSwimming, grounded: this.isGrounded, swimLift: this.swimLift,
      yaw: this.camYaw, pitch: this.camPitch, distance: this.camDist,
      physics: this.physics, interactions: this.interactables, door: entry,
      hidden: [], fog: this.scene.fog
    };
    this._resetThreshold();
    this.interior = room;
    this.scene.fog = null;
    for (const obj of this.scene.children) {
      if (!obj.visible || obj.isLight || obj === this.playerRig.group || obj === this.footShadow) continue;
      obj.visible = false;
      room.outside.hidden.push(obj);
    }
    this.scene.add(room.root);
    this.physics = room.physics;
    this.interactables = room.items;
    this.playerPos.set(0, 0, room.halfD - 6.5);
    this.isFlying = this.isSwimming = false;
    this.isGrounded = true;
    this.playerFacing = Math.PI;
    this.camYaw = 0;
    this.camPitch = 0.085;
    this.camDist = 5.8;
    this.btnExitHome.classList.remove('hidden');
    this.roomBadgeEl.classList.add('hidden');
    this._syncFlightControls();
    this._snapCameraImmediate();
    soundEngine.playDoorSFX(true);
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
    const line = lines[idx];
    if (typeof line === 'string') {
      this.dialogueSpeaker.textContent = speaker;
      this.dialogueRole.textContent = role;
      this.dialogueText.textContent = line;
    } else {
      this.dialogueSpeaker.textContent = line.speaker;
      this.dialogueRole.textContent = line.role;
      this.dialogueText.textContent = line.text;
      this.dialoguePortraitWrap.classList.toggle('hidden', !line.portrait);
      if (line.portrait) {
        this.dialoguePortraitImg.src = line.portrait.img;
        this.dialoguePortraitTag.textContent = line.portrait.tag;
        this.dialoguePortraitWrap.style.setProperty('--c',line.portrait.color);
      }
      if (this.campaign.quest?.prop === 'council') {
        for (const member of this.campaign.model?.children || []) {
          member.userData.speakerGem.scale.setScalar(line.id === member.name ? 0.32 : 0.14);
        }
      }
    }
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
    if (!this.dialogueQueue || this.dialogueQueue.choosing) return;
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
    this.dialogueModal.classList.remove('audience');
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

  _closeWardrobe() {
    this.defense.showing=false;
    this.departures = null;
    if (!this.wardrobeModal?.classList.contains('hidden')) this._saveProgress();
    this.wardrobeModal?.classList.add('hidden');
  }

  /**
   * Central Crystal Astral Orb Beam-Cast Modal:
   * Choose ANY of the 5 Elemental Kingdoms -> Hero aims at (0, 7.4, 0) & shoots a vibrant Anime Magic Beam
   * into the Central Orb to shatter space and teleport directly to that Kingdom!
   */
  _openAstralOrbModal() {
    if (!this.wardrobeModal || !this.wardrobeBody) return;
    this.wardrobeTitle.textContent = 'ĐẠI CỔNG KHÔNG GIAN';
    this.wardrobeBody.innerHTML = `
      <p style="font-size:13px;color:#dbe4f8;margin-bottom:14px;line-height:1.5;">
        Chọn một vương quốc để mở cổng. Khung cảnh vùng đất ấy sẽ hiện ra giữa các vòng ma thuật.
      </p>
      <div class="orb-beam-grid">
        ${ELEMENT_ORDER.map((id) => {
          const el = ELEMENTS[id];
          const v = DARK_VILLAINS.find((d) => d.targetElementId === id);
          return `
            <button class="orb-beam-btn" data-orb-kingdom="${id}" style="--c:${el.color}">
              <strong>✦ Mở cổng đến ${el.kingdom.shortName}</strong>
              <span>${el.kingdom.enName} • ${el.kingdom.landmark}</span>
              <span style="opacity:0.82;font-size:11px;">${v ? `Địch: ${v.icon} ${v.name}` : el.stoneName}</span>
            </button>
          `;
        }).join('')}
        <button class="orb-beam-btn" data-orb-kingdom="${UMBRA_REALM_ID}" style="--c:${UMBRA_TELEPORT_DESTINATION.color}">
          <strong>✦ Mở cổng đến Hắc Ám</strong>
          <span>Umbra Dominion • Thung Lũng Xà Ảnh</span>
          <span>Sáu lãnh chúa và sáu Thánh Thú trấn thành</span>
        </button>
      </div>
    `;
    this.wardrobeModal.classList.remove('hidden');
    this.wardrobeBody.querySelectorAll('.orb-beam-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const kid = btn.dataset.orbKingdom;
        this._closeWardrobe();
        this._begin3SecondTeleport(kid);
      });
    });
  }

  /**
   * Fires a bold, unmistakable Anime Magic Beam from the Hero's Weapon straight into the Central Astral Orb (0, 7.4, 0)!
   * Frames the camera so the user sees the full beam travel, strike the Crystal Orb, spin the astrolabe rings & erupt into the sky
   * BEFORE opening any modal or teleporting!
   */
  _fireBeamToAstralOrb(kingdomId, doTravel = true, duration = 2.0, customOnComplete = null) {
    const el = ELEMENTS[kingdomId] || this.hero?.element || ELEMENTS.kim;
    this.orbBeamInProgress = true;
    this.orbSpinBoost = 7.0;

    // Rotate hero smoothly to aim directly at the Central Orb (0, 7.4, 0) & frame camera cleanly!
    if(doTravel)this.defense.destination=kingdomId;
    const angToOrb = Math.atan2(-this.playerPos.x, -this.playerPos.z);
    this.playerFacing = angToOrb;
    if (this.playerRig) this.playerRig.group.rotation.y = angToOrb;
    if (this.cameraMode === 'third' && this.introPanTimer <= 0) {
      // Gently angle camera to a cinematic 3/4 side view framing both Hero AND the Central Crystal Orb!
      this.camYaw = angToOrb + Math.PI + 0.36;
      this.camPitch = 0.18;
      this.camDist = Math.max(this.camDist, 10.8);
    }

    this.attackAnim = Math.min(1.6, duration * 0.72);
    this.attackAnimMax = this.attackAnim;
    this.skillAnimType = 'channel';
    this.cameraShake = 0.34;

    soundEngine.playMagicBeamSFX(el.id);

    const fromPos = new THREE.Vector3(
      this.playerPos.x + Math.sin(angToOrb) * 0.95,
      this.playerPos.y + 1.65,
      this.playerPos.z + Math.cos(angToOrb) * 0.95
    );
    const toPos = new THREE.Vector3(0, 7.4, 0);

    // Flash the Central Crystal Astral Orb intensely in the target Kingdom's elemental hue!
    if (this.astralOrbMesh?.material) {
      this.astralOrbMesh.material.uniforms.tint.value.setHex(el.colorHex);
      this.astralOrbMesh.material.uniforms.charge.value = 0.88;
      setTimeout(() => {
        if (this.astralOrbMesh?.material) {
          this.astralOrbMesh.material.uniforms.tint.value.setHex(0x38bdf8);
          this.astralOrbMesh.material.uniforms.charge.value = 0;
        }
      }, Math.min(duration * 1000, 2200));
    }

    this._showToast(
      doTravel
        ? `⚡ Đang bắn tia phép ${el.name} kích hoạt Quả Cầu → ${el.kingdom.shortName}...`
        : `⚡ Đang bắn tia phép thuật ${el.name} cộng hưởng Quả Cầu Pha Lê Trung Tâm!`
    );

    spawnAnimeMagicBeam({
      scene: this.scene,
      vfxEffects: this.vfxEffects,
      fromPos,
      toPos,
      colorHex: el.colorHex,
      elemId: el.id,
      duration,
      onImpact: () => {
        this.orbBeamInProgress = false;
        this.orbSpinBoost = 1.0;
        if (doTravel) {
          this.travelToRegion(kingdomId);
        } else {
          customOnComplete?.();
        }
      }
    });
  }

  /**
   * 3D Raycast helper against the 5 Floating Kingdom Space Nodes on the Plaza Holographic Map!
   */
  _pickHoloMapNode(clientX, clientY) {
    if (!this.holoMap?.active || !this.renderer) return null;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.holoPointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.holoPointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.holoPointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.holoMap.hitTargets, false);
    if (!hits.length) return null;
    const mesh = hits[0].object;
    const worldPos = new THREE.Vector3();
    mesh.getWorldPosition(worldPos);
    return { kingdomId: mesh.userData.holoKingdomId, worldPos };
  }

  /**
   * Projects the Interactive 3D Holographic World Map directly above the Central Plaza Pillar!
   */
  _openPlazaHoloMap() {
    if (!this.holoMap || this.currentRegion !== 'capital') return;
    this.holoMap.active = true;
    this.introPanTimer = 0;
    this.bannerEl.classList.add('hidden');
    this.holoMap.setHovered(null);
    soundEngine.playElementSelect(this.hero?.elementId || 'kim');

    // Smoothly frame BOTH the Hero and the Glowing 3D Holographic Map above the Plaza Pillar!
    const angToOrb = Math.atan2(-this.playerPos.x, -this.playerPos.z);
    if (this.cameraMode === 'third') {
      this.camYaw = angToOrb + Math.PI;
      this.camPitch = 0.06;
      this.camDist = Math.max(this.camDist, 14.8);
    }

    if (this.holoBannerTxt) {
      this.holoBannerTxt.innerHTML = 'Chọn <b>một vương quốc</b> để dịch chuyển sau 3 giây.';
    }
    this.holoBannerEl?.classList.remove('hidden');
  }

  _closePlazaHoloMap() {
    if (this.holoMap) {
      this.holoMap.active = false;
      this.holoMap.setHovered(null);
    }
    this.holoBannerEl?.classList.add('hidden');
    if (this.renderer?.domElement) this.renderer.domElement.style.cursor = '';
  }

  /**
   * Clicking ANY 3D Holographic Kingdom Region spawns a dramatic 3-SECOND ANIME MAGIC TELEPORT CIRCLE
   * right around & beneath the Player's feet, levitating them & counting down 3 → 2 → 1 → Teleport!
   */
  _begin3SecondTeleport(kingdomId, holoWorldPos = null, doTravel = true) {
    if (this.teleportLock) return;
    const el = ELEMENTS[kingdomId] || (kingdomId === UMBRA_REALM_ID ? UMBRA_TELEPORT_DESTINATION : null);
    if (!el) return;

    this.teleportLock = true;
    this.defense.destination=kingdomId;
    if(this.playerPos.z< -8) {
      this.camYaw=0;
      this.camDist=20;
    }
    this.teleportLevitation = 0;
    this.isSitting = false;
    this.isFlying = false;
    if (this.wingGroup) this.wingGroup.visible = false;

    // Aim hero in dramatic channeling stance
    const angToOrb = Math.atan2(-this.playerPos.x, -this.playerPos.z);
    this.playerFacing = angToOrb;
    this.attackAnim = 3.0;
    this.attackAnimMax = 3.0;
    this.skillAnimType = 'channel';
    this.orbSpinBoost = 9.0;
    this.cameraShake = 0.25;

    if (this.astralOrbMesh?.material) {
      this.astralOrbMesh.material.uniforms.tint.value.setHex(el.colorHex);
      this.astralOrbMesh.material.uniforms.charge.value = 0.88;
    }

    soundEngine.playTeleportChargeSFX(el.id);

    let lastSec = -1;
    spawn3SecondTeleportCircle({
      scene: this.scene,
      vfxEffects: this.vfxEffects,
      playerPosRef: this.playerPos,
      holoNodeWorldPos: holoWorldPos,
      element: el,
      duration: 3.0,
      onTick: (sec, p) => {
        this.teleportLevitation = Math.sin(p * Math.PI) * 0.65;
        if (sec !== lastSec && sec > 0) {
          lastSec = sec;
          const msg = `✦ Vòng Tròn Phép Thuật ${el.kingdom.shortName} đang tụ lực — Dịch chuyển sau ${sec} giây...`;
          if (this.holoBannerTxt) this.holoBannerTxt.innerHTML = `<b>${msg}</b>`;
          this._showToast(msg);
        }
      },
      onComplete: () => {
        this.teleportLock = false;
        this.defense.destination=null;
        this.teleportLevitation = 0;
        this.orbSpinBoost = 1.0;
        if (this.astralOrbMesh?.material) {
          this.astralOrbMesh.material.uniforms.tint.value.setHex(0x38bdf8);
          this.astralOrbMesh.material.uniforms.charge.value = 0;
        }
        if (doTravel) {
          this._closePlazaHoloMap();
          this.travelToRegion(kingdomId);
        }
      }
    });
  }

  /**
   * Intra-City District Teleport Gate Modal:
   * Instant warp between all 9 planned zones across the 100x Grand Capital (3.3km wide)!
   */
  _openDistrictGateModal(currentDistrictId = '') {
    if (!this.wardrobeModal || !this.wardrobeBody) return;
    this.wardrobeTitle.textContent = '⚡ MẠNG LƯỚI CỔNG DỊCH CHUYỂN PHÂN KHU — THÁNH ĐÔ (100×)';
    this.wardrobeBody.innerHTML = `
      <p style="font-size:13px;color:#dbe4f8;margin-bottom:14px;">
        Mỗi phân khu của Thánh Đô Nguyên Tố đều đặt sẵn 1 Cổng Dịch Chuyển riêng. Chọn khu vực bạn muốn đến ngay tức thì:
      </p>
      <div class="orb-beam-grid">
        ${CAPITAL_DISTRICT_GATES.map((dg) => `
          <button class="orb-beam-btn" data-dg-id="${dg.id}" style="--c:${dg.color};${dg.id === currentDistrictId ? 'opacity:0.62;' : ''}">
            <strong>${dg.icon} ${dg.name}</strong>
            <span>${dg.id === currentDistrictId ? '📍 Cổng hiện tại của bạn' : '⚡ Dịch chuyển tức thì trong Thánh Đô'}</span>
          </button>
        `).join('')}
      </div>
    `;
    this.wardrobeModal.classList.remove('hidden');
    this.wardrobeBody.querySelectorAll('.orb-beam-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const spotId = btn.dataset.dgId;
        this._closeWardrobe();
        soundEngine.playElementSelect(this.hero?.elementId || 'kim');
        this._placePlayerAtSpot(spotId);
      });
    });
  }

  /**
   * 50-Outfit Elemental Fashion + Hero Exclusive + Royal Luminaria + Academy Wardrobe Modal!
   */
  _openWardrobe() {
    if (!this.wardrobeModal || !this.wardrobeBody || !this.hero) return;
    this.wardrobeTitle.textContent = '👘 TỦ ĐỒ THỜI TRANG NGŨ HÀNH (50 MẪU 5 HỆ + ĐỘC QUYỀN & HOÀNG GIA)';

    const hexStr = (num) => `#${(num >>> 0).toString(16).padStart(6, '0')}`;
    const currentId = (this.selectedOutfit || HERO_EXCLUSIVE_OUTFITS[this.hero.elementId])?.id;

    const renderCards = (list, borderHex = '#f5c542') => `
      <div class="wardrobe-grid">
        ${list.map((of) => `
          <button class="outfit-card ${of.id === currentId ? 'active' : ''}" data-outfit-id="${of.id}" style="--c:${borderHex}">
            <div class="outfit-swatch-row">
              <span class="outfit-swatch" style="background:${hexStr(of.primary)}"></span>
              <span class="outfit-swatch" style="background:${hexStr(of.accent)}"></span>
              <span class="outfit-swatch" style="background:${hexStr(of.cape)}"></span>
              <span class="outfit-swatch" style="background:${hexStr(of.trim)}"></span>
            </div>
            <strong>${of.name}</strong>
            <small>Dáng: ${of.silhouette} • Mũ/Phụ kiện: ${of.headgear}</small>
          </button>
        `).join('')}
      </div>
    `;

    this.wardrobeBody.innerHTML = `
      <div class="wardrobe-section-title">★ 5 Bộ Độc Quyền Nhân Vật Chính (Protagonist Regalia)</div>
      ${renderCards(Object.values(HERO_EXCLUSIVE_OUTFITS), '#f5c542')}
      <div class="wardrobe-section-title">👑 4 Bộ Độc Quyền Hoàng Gia Ánh Sáng & 2 Bộ Học Viện</div>
      ${renderCards([...Object.values(ROYAL_OUTFITS), ...ACADEMY_OUTFITS], '#ffd166')}
      ${ELEMENT_ORDER.map((eid) => {
        const el = ELEMENTS[eid];
        return `
          <div class="wardrobe-section-title" style="color:${el.color}">✦ 10 Mẫu Thời Trang Hệ ${el.name} (${el.kingdom.shortName})</div>
          ${renderCards(ELEMENT_OUTFITS[eid], el.color)}
        `;
      }).join('')}
    `;

    this.wardrobeModal.classList.remove('hidden');
    this.wardrobeBody.querySelectorAll('.outfit-card').forEach((card) => {
      card.addEventListener('click', () => {
        const chosen = outfitById.get(card.dataset.outfitId);
        if (!chosen) return;
        this.selectedOutfit = chosen;
        this._spawnHero(this.hero);
        this._saveProgress();
        soundEngine.playElementSelect(this.hero.elementId);
        this._showToast(`👘 Đã thay trang phục: ${chosen.name}!`);
        this._openWardrobe(); // Refresh active card border
      });
    });
  }

  // =========================================================================
  // ITEM 14 & ITEM 11 & ITEM 18 INTERACTIVE MODALS (TRADE • COOK • RESEARCH • WORLD CONTROL)
  // =========================================================================
  _syncGoldHUD() {
    if (this.hudGoldTxt) this.hudGoldTxt.textContent = `🪙 ${this.playerGold}`;
  }

  _refreshEnvHUD() {
    if (!this.envSystem) return;
    const icon = this.envSystem.timeOfDayLabel.split(' ')[0];
    if (this.hudClockTxt) this.hudClockTxt.textContent = `${icon} ${this.envSystem.formattedClock}`;
    if (this.hudSeasonTxt) this.hudSeasonTxt.textContent = this.envSystem.season.icon;
    if (this.hudWeatherTxt) this.hudWeatherTxt.textContent = this.envSystem.weather.icon;
    this._syncGoldHUD();
  }

  _openMarketTradeModal(category = 'produce',stall=null) {
    if (!this.wardrobeModal || !this.wardrobeBody) return;
    const catMeta = {
      fish: { title: '🐟 QUẦY HẢI SẢN & CÁ TƯƠI — CHỢ THÁNH ĐÔ', color: '#38bdf8' },
      produce: { title: '🥬 QUẦY NÔNG SẢN 7 LOẠI CÂY — CHỢ THÁNH ĐÔ', color: '#4ade80' },
      meat: { title: '🥩 QUẦY THỊT SẠCH & XIÊN NƯỚNG — CHỢ THÁNH ĐÔ', color: '#f87171' }
    }[category] || { title: '🛒 QUẦY GIAO THƯƠNG CHỢ THÁNH ĐÔ', color: '#fb923c' };

    const items = [
      { id: 'rice', name: 'Lúa Chín Vàng', icon: '🌾', buy: 28, sell: 25, cat: 'produce' },
      { id: 'carrot', name: 'Cà Rốt Ngọt', icon: '🥕', buy: 34, sell: 30, cat: 'produce' },
      { id: 'radish', name: 'Củ Cải Trắng', icon: '🌱', buy: 32, sell: 28, cat: 'produce' },
      { id: 'potato', name: 'Khoai Tây Bùi', icon: '🥔', buy: 36, sell: 32, cat: 'produce' },
      { id: 'tomato', name: 'Cà Chua Đỏ', icon: '🍅', buy: 42, sell: 38, cat: 'produce' },
      { id: 'cucumber', name: 'Dưa Leo Mát', icon: '🥒', buy: 38, sell: 34, cat: 'produce' },
      { id: 'pumpkin', name: 'Bí Đỏ Phép', icon: '🎃', buy: 55, sell: 50, cat: 'produce' },
      { id: 'watermelon', name: 'Dưa Hấu Ngọt', icon: '🍉', buy: 52, sell: 48, cat: 'produce' },
      { id: 'strawberry', name: 'Dâu Tây Mọng', icon: '🍓', buy: 50, sell: 45, cat: 'produce' },
      { id: 'grape', name: 'Nho Tím Giàn', icon: '🍇', buy: 58, sell: 52, cat: 'produce' },
      { id: 'apple', name: 'Táo Đỏ Vườn', icon: '🍎', buy: 46, sell: 42, cat: 'produce' },
      { id: 'orange', name: 'Cam Vàng Ngọt', icon: '🍊', buy: 48, sell: 44, cat: 'produce' },
      { id: 'peach', name: 'Đào Hồng Tiên', icon: '🍑', buy: 55, sell: 50, cat: 'produce' },
      { id: 'sunflower', name: 'Hoa Hướng Dương', icon: '🌻', buy: 44, sell: 40, cat: 'produce' },
      { id: 'lavender', name: 'Hoa Oải Hương', icon: '🪻', buy: 48, sell: 44, cat: 'produce' },
      { id: 'rose', name: 'Hoa Hồng Đỏ', icon: '🌹', buy: 50, sell: 46, cat: 'produce' },
      { id: 'tulip', name: 'Hoa Tulip Đa Sắc', icon: '🌷', buy: 46, sell: 42, cat: 'produce' },
      { id: 'fish', name: 'Cá Hải Đô Tươi', icon: '🐟', buy: 60, sell: 48, cat: 'fish' },
      { id: 'meat', name: 'Thịt Nướng Thảo Nguyên', icon: '🥩', buy: 70, sell: 55, cat: 'meat' }
    ];

    if(stall!==null){
      const selected=items.filter(it=>stall===0 ? ['rice','apple','meat','fish','potato'].includes(it.id)
        : stall===4 && ['lavender','rose','sunflower','tulip'].includes(it.id));
      selected.push(...crafts.filter(it=>(this.currentRegion==='capital'||it.realm===this.currentRegion)&&it.cat===stall));
      items.splice(0,items.length,...selected);
      catMeta.title=(cultures[this.currentRegion]?.[0]||'Chợ Thánh Đô')+' • '+counters[stall];
    }
    this.wardrobeTitle.textContent = catMeta.title;
    this.wardrobeBody.innerHTML = `
      <div class="life-stat-banner">
        <span>💰 Vàng hiện có: <strong style="color:#fde047">${this.playerGold} Vàng</strong></span>
        <span>${stall===null?'Thu hoạch nông sản để bán hoặc mua nguyên liệu nấu ăn.':'Hàng thủ công có thể cất kho hoặc bán lại. Vũ khí chiến đấu của bạn vẫn giữ nguyên.'}</span>
      </div>
      <div class="wardrobe-grid">
        ${items.map((it) => {
          const qty = this.inventory[it.id] || 0;
          return `
            <div class="outfit-card" style="--c:${it.cat === category ? catMeta.color : '#64748b'};cursor:default;">
              <strong>${it.icon} ${it.name}</strong>
              <small>Trong túi: <b>${qty}</b> • Mua: ${it.buy}🪙 • Bán: ${it.sell}🪙</small>
              <div style="display:flex;gap:6px;margin-top:6px;">
                <button class="env-chip-btn" data-buy="${it.id}" data-price="${it.buy}" style="flex:1;padding:5px 8px;font-size:11.5px;">Mua (${it.buy}🪙)</button>
                <button class="env-chip-btn" data-sell="${it.id}" data-price="${it.sell}" style="flex:1;padding:5px 8px;font-size:11.5px;" ${qty <= 0 ? 'disabled style="opacity:0.4;flex:1;padding:5px 8px;"' : ''}>Bán (+${it.sell}🪙)</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
    this.wardrobeModal.classList.remove('hidden');
    this.wardrobeBody.querySelectorAll('[data-buy]').forEach((b) => {
      b.addEventListener('click', () => {
        const price = Number(b.dataset.price);
        const id = b.dataset.buy;
        if (this.playerGold < price) {
          this._showToast('❌ Không đủ Vàng! Hãy ra khu Nông Nghiệp ngoại thành thu hoạch và mang vào Chợ bán!');
          return;
        }
        this.playerGold -= price;
        this.inventory[id] = (this.inventory[id] || 0) + 1;
        this._syncGoldHUD();
        soundEngine.playCoinSFX();
        this._saveProgress();
        this._openMarketTradeModal(category,stall);
      });
    });
    this.wardrobeBody.querySelectorAll('[data-sell]').forEach((b) => {
      b.addEventListener('click', () => {
        const price = Number(b.dataset.price);
        const id = b.dataset.sell;
        if ((this.inventory[id] || 0) <= 0) return;
        this.inventory[id] -= 1;
        this.playerGold += price;
        this._syncGoldHUD();
        soundEngine.playCoinSFX();
        this._showToast(`🪙 Đã bán thành công +${price} Vàng!`);
        this._saveProgress();
        this._openMarketTradeModal(category,stall);
      });
    });
  }

  /**
   * Real Interactive 3D Storage Vault / Kho Chứa Đồ Modal:
   * Deposit & withdraw crops, fruits, flowers, fish & meat between Hero Backpack and Storage Chests!
   */
  _openStorageVaultModal() {
    if (!this.wardrobeModal || !this.wardrobeBody) return;
    const goods = [
      ...crafts.filter(it=>this.inventory[it.id]||this.storageVault[it.id]),
      { id: 'rice', name: 'Lúa Chín Vàng', icon: '🌾' },
      { id: 'carrot', name: 'Cà Rốt', icon: '🥕' },
      { id: 'radish', name: 'Củ Cải', icon: '🌱' },
      { id: 'potato', name: 'Khoai Tây', icon: '🥔' },
      { id: 'tomato', name: 'Cà Chua', icon: '🍅' },
      { id: 'cucumber', name: 'Dưa Leo', icon: '🥒' },
      { id: 'pumpkin', name: 'Bí Đỏ', icon: '🎃' },
      { id: 'watermelon', name: 'Dưa Hấu', icon: '🍉' },
      { id: 'strawberry', name: 'Dâu Tây', icon: '🍓' },
      { id: 'grape', name: 'Nho Tím', icon: '🍇' },
      { id: 'apple', name: 'Táo Đỏ', icon: '🍎' },
      { id: 'orange', name: 'Cam Vàng', icon: '🍊' },
      { id: 'peach', name: 'Đào Hồng', icon: '🍑' },
      { id: 'sunflower', name: 'Hoa Hướng Dương', icon: '🌻' },
      { id: 'lavender', name: 'Hoa Oải Hương', icon: '🪻' },
      { id: 'rose', name: 'Hoa Hồng', icon: '🌹' },
      { id: 'tulip', name: 'Hoa Tulip', icon: '🌷' },
      { id: 'fish', name: 'Cá Hải Đô', icon: '🐟' },
      { id: 'meat', name: 'Thịt Nướng', icon: '🥩' }
    ];
    this.wardrobeTitle.textContent = '📦 KHO CHỨA ĐỒ & RƯƠNG BẢO QUẢN VẬT PHẨM 3D';
    this.wardrobeBody.innerHTML = `
      <div class="life-stat-banner">
        <span>🎒 Chuyển đổi linh hoạt Nông sản, Trái cây, Hoa, Cá & Thịt giữa <b>Túi Đồ</b> và <b>Kho Chứa Đồ</b>!</span>
      </div>
      <div class="wardrobe-grid">
        ${goods.map((g) => {
          const bag = this.inventory[g.id] || 0;
          const box = this.storageVault[g.id] || 0;
          return `
            <div class="outfit-card" style="--c:#f5c542;cursor:default;">
              <strong>${g.icon} ${g.name}</strong>
              <small>Túi đồ: <b>${bag}</b> • Trong Kho: <b style="color:#fde047">${box}</b></small>
              <div style="display:flex;gap:6px;margin-top:6px;">
                <button class="env-chip-btn" data-store-in="${g.id}" style="flex:1;padding:5px 8px;font-size:11.5px;" ${bag <= 0 ? 'disabled style="opacity:0.4;flex:1;padding:5px 8px;"' : ''}>Cất (+1)</button>
                <button class="env-chip-btn" data-store-out="${g.id}" style="flex:1;padding:5px 8px;font-size:11.5px;" ${box <= 0 ? 'disabled style="opacity:0.4;flex:1;padding:5px 8px;"' : ''}>Lấy (+1)</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
    this.wardrobeModal.classList.remove('hidden');
    this.wardrobeBody.querySelectorAll('[data-store-in]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.storeIn;
        if ((this.inventory[id] || 0) <= 0) return;
        this.inventory[id] -= 1;
        this.storageVault[id] = (this.storageVault[id] || 0) + 1;
        soundEngine.playUIClick();
        this._openStorageVaultModal();
      });
    });
    this.wardrobeBody.querySelectorAll('[data-store-out]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.storeOut;
        if ((this.storageVault[id] || 0) <= 0) return;
        this.storageVault[id] -= 1;
        this.inventory[id] = (this.inventory[id] || 0) + 1;
        soundEngine.playUIClick();
        this._openStorageVaultModal();
      });
    });
  }

  _openCookingModal() {
    if (!this.wardrobeModal || !this.wardrobeBody) return;
    const recipes = [
      { id: 'rice_ball', name: '🍙 Cơm Nắm Lúa Vàng', need: { rice: 1 }, desc: 'Hồi đầy thể lực & tăng tốc chạy +15%', color: '#f5c542' },
      { id: 'pumpkin_soup', name: '🍲 Súp Bí Đỏ Cà Rốt Phép Thuật', need: { pumpkin: 1, carrot: 1 }, desc: 'Tăng tinh lực Ngũ Hành & ấm áp mùa Đông', color: '#f97316' },
      { id: 'grilled_fish', name: '🐟 Cá Hải Đô Nướng Thảo Mộc', need: { fish: 1, tomato: 1 }, desc: 'Tăng tốc bơi lội & sức bền đại dương', color: '#38bdf8' },
      { id: 'fire_steak', name: '🥩 Thịt Xiên Hỏa Sơn Đậm Vị', need: { meat: 1, potato: 1 }, desc: 'Tăng uy lực 5 chiêu thức nguyên tố!', color: '#ef4444' },
      { id: 'garden_salad', name: '🥗 Salad Nông Trại 7 Màu', need: { cucumber: 1, radish: 1 }, desc: 'Thanh lọc tâm trí & hồi phục tức thì', color: '#22c55e' }
    ];
    this.wardrobeTitle.textContent = '🍳 BẾP NẤU ĂN NGUYÊN TỐ — CHẾ BIẾN MÓN NGON';
    this.wardrobeBody.innerHTML = `
      <div class="life-stat-banner">
        <span>🎒 Nguyên liệu: 🌾${this.inventory.rice || 0} • 🥕${this.inventory.carrot || 0} • 🌱${this.inventory.radish || 0} • 🥔${this.inventory.potato || 0} • 🍅${this.inventory.tomato || 0} • 🥒${this.inventory.cucumber || 0} • 🎃${this.inventory.pumpkin || 0} • 🐟${this.inventory.fish || 0} • 🥩${this.inventory.meat || 0}</span>
      </div>
      <div class="orb-beam-grid">
        ${recipes.map((r) => {
          const canCook = Object.entries(r.need).every(([k, v]) => (this.inventory[k] || 0) >= v);
          const reqStr = Object.entries(r.need).map(([k, v]) => `${k} ×${v}`).join(' + ');
          return `
            <button class="orb-beam-btn" data-cook="${r.id}" style="--c:${r.color};${canCook ? '' : 'opacity:0.55;'}">
              <strong>${r.name}</strong>
              <span>Cần: ${reqStr}</span>
              <span style="opacity:0.85">${r.desc}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
    this.wardrobeModal.classList.remove('hidden');
    this.wardrobeBody.querySelectorAll('[data-cook]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = recipes.find((x) => x.id === btn.dataset.cook);
        if (!rec) return;
        const ok = Object.entries(rec.need).every(([k, v]) => (this.inventory[k] || 0) >= v);
        if (!ok) {
          this._showToast('❌ Thiếu nguyên liệu! Hãy thu hoạch ở Khu Nông Nghiệp hoặc mua tại Khu Chợ!');
          return;
        }
        Object.entries(rec.need).forEach(([k, v]) => { this.inventory[k] -= v; });
        soundEngine.playCookSFX();
        this._showToast(`🍳 Đã nấu & thưởng thức ${rec.name}! ${rec.desc}`);
        this._openCookingModal();
      });
    });
  }

  _openMagicResearchModal() {
    if (!this.wardrobeModal || !this.wardrobeBody) return;
    const cost = this.magicResearchLv * 80;
    const el = this.hero?.element || ELEMENTS.kim;
    this.wardrobeTitle.textContent = '🔮 BÀN NGHIÊN CỨU PHÉP THUẬT & LUYỆN KIM NGŨ HÀNH';
    this.wardrobeBody.innerHTML = `
      <div class="life-stat-banner">
        <span>✨ Cấp Nghiên Cứu Phép Thuật: <strong style="color:${el.color}">Cấp ${this.magicResearchLv}</strong></span>
        <span>⚡ Cộng hưởng uy lực: <strong>+${(this.magicResearchLv - 1) * 15}%</strong></span>
        <span>🪙 Vàng: <strong>${this.playerGold}</strong></span>
      </div>
      <div class="orb-beam-grid">
        <button class="orb-beam-btn" id="btn-res-upgrade" style="--c:${el.color}">
          <strong>📖 Giải Mã Cổ Thư ${el.name} (Lên Cấp ${this.magicResearchLv + 1})</strong>
          <span>Chi phí: ${cost} Vàng • Tăng +15% cộng hưởng 5 chiêu thức & tốc độ hồi chiêu!</span>
        </button>
        <button class="orb-beam-btn" id="btn-res-essence" style="--c:#38bdf8">
          <strong>⚗️ Tinh Luyện Tinh Thể Năng Lượng Miễn Phí</strong>
          <span>Hòa quyện linh lực từ 5 Viên Đá Nguyên Tố — hồi phục 100% mana & xóa toàn bộ thời gian hồi chiêu!</span>
        </button>
      </div>
    `;
    this.wardrobeModal.classList.remove('hidden');
    document.getElementById('btn-res-upgrade')?.addEventListener('click', () => {
      if (this.playerGold < cost) {
        this._showToast(`❌ Cần ${cost} Vàng để nghiên cứu cấp tiếp theo (hãy thu hoạch & bán tại Chợ)!`);
        return;
      }
      this.playerGold -= cost;
      this.magicResearchLv += 1;
      this._syncGoldHUD();
      soundEngine.playMagicBeamSFX(el.id);
      this._showToast(`🔮 Nghiên cứu thành công! Pháp thuật ${el.name} đã đạt Cấp ${this.magicResearchLv}!`);
      this._openMagicResearchModal();
    });
    document.getElementById('btn-res-essence')?.addEventListener('click', () => {
      this.cooldowns = [0, 0, 0, 0, 0];
      soundEngine.playElementSelect(el.id);
      this._showToast('✨ Đã tinh luyện Tinh Thể Năng Lượng — hồi 100% toàn bộ 5 chiêu thức!');
      this._closeWardrobe();
    });
  }

  _getCurrentNpcActivityText() {
    const h = this.envSystem?.worldHour ?? 9.5;
    if (h >= 6 && h < 9) return '🏃 06:00–09:00: Người dân đang đi làm, nông dân ra đồng, học viên tới Học Viện!';
    if (h >= 9 && h < 12) return '🛒 09:00–12:00: Chợ Đại Thương Mại nhộn nhịp mua bán, Học Viện luyện phép!';
    if (h >= 12 && h < 14.5) return '🍜 12:00–14:30: Khung giờ ăn trưa tại Khu Chợ ẩm thực & Quảng Trường!';
    if (h >= 14.5 && h < 18) return '🎓 14:30–18:00: Mua sắm chiều, chăm sóc gia súc & nghiên cứu phép thuật!';
    if (h >= 18 && h < 21.5) return '🏮 18:00–21:30: Người dân dạo chơi lễ hội tối & ngắm đèn lồng Hoa Anh Đào!';
    return '💤 21:30–06:00: Người dân đã về khu dân cư nghỉ ngơi — Cận Vệ Hoàng Gia tuần tra đêm!';
  }

  _openEnvironmentPanel() {
    if (!this.wardrobeModal || !this.wardrobeBody || !this.envSystem) return;
    const env = this.envSystem;
    this.wardrobeTitle.textContent = '🌦 THẾ GIỚI SỐNG — THỜI GIAN • THỜI TIẾT • MÙA • ĐỜI SỐNG NPC & HIỆU NĂNG';

    this.wardrobeBody.innerHTML = `
      <div class="life-stat-banner">
        <span>🕒 <b>${env.formattedClock}</b> (${env.timeOfDayLabel})</span>
        <span>${env.season.icon} <b>${env.season.name}</b></span>
        <span>${env.weather.icon} <b>${env.weather.name}</b></span>
        <span>📊 <b>${this.currentFps} FPS</b> (${this.qualityLevel.toUpperCase()})</span>
        <span>🪙 <b>${this.playerGold} Vàng</b> • 🔮 Pháp Thuật Lv.${this.magicResearchLv}</span>
      </div>
      <p class="quest-title">${this.campaign.relic}</p>
      <div style="font-size:12.5px;color:#fde68a;margin-bottom:12px;">${this._getCurrentNpcActivityText()}</div>

      <div class="wardrobe-section-title">🕒 Chu Kỳ Ngày & Đêm (Chạm để chuyển khung giờ)</div>
      <div class="env-control-row">
        ${[
          { label: '🌅 Bình Minh (06:00)', h: 6.0 },
          { label: '🌤 Buổi Sáng (09:30)', h: 9.5 },
          { label: '☀️ Buổi Trưa (12:30)', h: 12.5 },
          { label: '🌇 Hoàng Hôn (17:45)', h: 17.75 },
          { label: '🌙 Đêm Trăng Sao (22:30)', h: 22.5 }
        ].map((p) => `<button class="env-chip-btn" data-set-hour="${p.h}">${p.label}</button>`).join('')}
        <button class="env-chip-btn ${env.timePaused ? 'active' : ''}" id="btn-toggle-pause">${env.timePaused ? '▶ Tiếp tục thời gian' : '⏸ Tạm dừng giờ'}</button>
      </div>

      <div class="wardrobe-section-title">🌸 4 Mùa Trong Năm</div>
      <div class="env-control-row">
        ${SEASONS.map((s) => `<button class="env-chip-btn ${env.season.id === s.id ? 'active' : ''}" data-set-season="${s.id}">${s.icon} ${s.name}</button>`).join('')}
      </div>

      <div class="wardrobe-section-title">🌧 Thời Tiết Động</div>
      <div class="env-control-row">
        ${WEATHERS.map((w) => `<button class="env-chip-btn ${env.weather.id === w.id ? 'active' : ''}" data-set-weather="${w.id}">${w.icon} ${w.name}</button>`).join('')}
      </div>

      <div class="wardrobe-section-title">⚙ Tối Ưu Hiệu Năng & Góc Nhìn (PC / Điện Thoại)</div>
      <div class="env-control-row">
        <button class="env-chip-btn ${this.qualityLevel === 'low' ? 'active' : ''}" data-set-qual="low">📱 Thấp (Siêu mượt điện thoại)</button>
        <button class="env-chip-btn ${this.qualityLevel === 'medium' ? 'active' : ''}" data-set-qual="medium">⚖️ Trung Bình (Cân bằng)</button>
        <button class="env-chip-btn ${this.qualityLevel === 'high' ? 'active' : ''}" data-set-qual="high">🖥️ Cao (PC Ultra + Bóng đổ + Bloom)</button>
        <button class="env-chip-btn ${this.cameraMode === 'first' ? 'active' : ''}" id="btn-env-cam">🎥 Chuyển Góc nhìn (${this.cameraMode === 'first' ? 'Đang ở Thứ 1' : 'Đang ở Thứ 3'})</button>
        <button class="env-chip-btn ${this.isFlying ? 'active' : ''}" id="btn-env-fly">🪽 ${this.isFlying ? 'Hạ cánh' : 'Bay Nguyên Tố'}</button>
      </div>
    `;

    this.wardrobeModal.classList.remove('hidden');
    this.wardrobeBody.querySelectorAll('[data-set-hour]').forEach((b) => {
      b.addEventListener('click', () => {
        env.setHour(Number(b.dataset.setHour));
        soundEngine.playUIClick();
        this._openEnvironmentPanel();
      });
    });
    document.getElementById('btn-toggle-pause')?.addEventListener('click', () => {
      env.timePaused = !env.timePaused;
      this._openEnvironmentPanel();
    });
    this.wardrobeBody.querySelectorAll('[data-set-season]').forEach((b) => {
      b.addEventListener('click', () => {
        env.setSeasonById(b.dataset.setSeason);
        soundEngine.playUIClick();
        this._openEnvironmentPanel();
      });
    });
    this.wardrobeBody.querySelectorAll('[data-set-weather]').forEach((b) => {
      b.addEventListener('click', () => {
        env.setWeatherById(b.dataset.setWeather);
        soundEngine.playUIClick();
        this._openEnvironmentPanel();
      });
    });
    this.wardrobeBody.querySelectorAll('[data-set-qual]').forEach((b) => {
      b.addEventListener('click', () => {
        this._applyQualityPreset(b.dataset.setQual, true);
        this._openEnvironmentPanel();
      });
    });
    document.getElementById('btn-env-cam')?.addEventListener('click', () => {
      this._toggleCameraMode();
      this._closeWardrobe();
    });
    document.getElementById('btn-env-fly')?.addEventListener('click', () => {
      this._toggleFlight();
      this._closeWardrobe();
    });
  }

  _loop() {
    if (!this.running || this.contextLost || document.hidden) return;
    this.rafId = requestAnimationFrame(() => this._loop());
    const elapsed = this.clock.getDelta();
    const dt = Math.min(0.05, elapsed);
    const t = this.clock.elapsedTime;

    // Live FPS tracking & Periodic Zone Streaming (Item 18!)
    this.fpsAccum += elapsed;
    this.fpsFrames += 1;
    if (this.fpsAccum >= 1.5) {
      this.currentFps = Math.min(120, Math.round(this.fpsFrames / this.fpsAccum));
      if (this.isPhone && this.fpsFrames > 5) {
        const before = this.resolutionScale;
        if (this.currentFps < 24) this.resolutionScale = Math.max(0.7, before - 0.1);
        if (this.currentFps > 46) this.resolutionScale = Math.min(1, before + 0.05);
        if (before !== this.resolutionScale) this._resizeRenderTargets();
      }
      this.fpsAccum = 0;
      this.fpsFrames = 0;
    }
    this.streamCheckTimer += dt;
    if (this.streamCheckTimer >= 0.35) {
      this.streamCheckTimer = 0;
      this._updateZoneStreaming(false);
    }

    const stone = this.playerRig?.fireStone;
    if (stone) {
      stone.rotation.y = t*1.4;
      stone.scale.setScalar(0.238 + 0.016*Math.sin(t*4.6) + Math.max(0,this.attackAnim || 0)*0.08);
    }
    if (!this.interior) this._updateWorldAnimations(dt, t);
    this._updatePlayer(dt, t);
    if (this.interior?.depths) this.interior.update(t,dt);
    if (!this.interior) this.activeKingdom?.shadow?.update(this,t,dt);
    this._updateCamera(dt);
    this.defense.camera(dt);
    this.interior?.camera?.();
    this._updateVFX(dt);
    if (!this.interior) this.campaign.tick(t, dt);
    this._updateInteractables();
    this._updateCooldownUI(dt);
    this._drawMinimap();

    // Keep the city readable through the dome even in heavy weather.
    const fog=this.scene.fog, density=fog?.density;
    const panorama=this.defense.altarView.panorama;
    if (fog && panorama) fog.density=Math.min(density,.36/Math.max(1,this.camera.position.length()*panorama));
    try {
      this.wardView.render();
    } finally {
      if (fog) fog.density=density;
    }
  }

  _updateWorldAnimations(dt, t) {
    this.skyMat.uniforms.uTime.value = t;
    this.currentCourt?.update(t,dt,this.playerPos);
    if (this.currentRegion === 'capital') {
      for (const rig of this.npcRigs) if (rig.group.visible) rig.wings?.beat(dt, false, true);
    }

    // 1. Live 24h Day/Night Cycle, Seasons, Weather Particles & Volumetric Sunbeams (Items 11 & 17!)
    if (this.envSystem) {
      this.skyDome.position.copy(this.camera.position);
      this.envSystem.update({
        dt,
        t,
        playerPos: this.playerPos,
        currentRegion: this.currentRegion,
        activeKingdom: this.activeKingdom,
        ateMiracleFruit: this.canDive
      });
      if (this.currentRegion === UMBRA_REALM_ID) this.activeKingdom?.dusk?.(this, dt);
      this.defense.update(dt,t);
      this.hudClockTimer += dt;
      if (this.hudClockTimer >= 0.4) {
        this.hudClockTimer = 0;
        const icon = this.envSystem.timeOfDayLabel.split(' ')[0];
        if (this.hudClockTxt) this.hudClockTxt.textContent = `${icon} ${this.envSystem.formattedClock}`;
        if (this.hudSeasonTxt) this.hudSeasonTxt.textContent = this.envSystem.season.icon;
        if (this.hudWeatherTxt) this.hudWeatherTxt.textContent = this.envSystem.weather.icon;
      }
    }

    // 2. Smooth Hinged Door Swings (Item 14: Mở/Đóng cửa!)
    for (const dr of this.activeDoors) {
      dr.curAngle += (dr.targetAngle - dr.curAngle) * Math.min(1, dt * 8.0);
      if (dr.pivotL) dr.pivotL.rotation.y = -dr.curAngle;
      if (dr.pivotR) dr.pivotR.rotation.y = dr.curAngle;
    }

    // 3. Regrowing Harvested 7-Crop Farm Beds (Item 14!)
    if (this.cropWindTime) this.cropWindTime.value += dt * 2.1 * (this.envSystem?.windStrength ?? 1);
    for (const cr of this.harvestableCrops) {
      if (cr.regrowTimer > 0) {
        cr.regrowTimer = Math.max(0, cr.regrowTimer - dt);
        const prog = 1 - cr.regrowTimer / 24;
        const sc = 0.18 + prog * 0.82;
        cr.mesh.scale.y = sc;
      }
    }

    // 4. Living Ecosystem Animation (Birds, Butterflies, Koi Fish & Kingdom Wildlife — Item 16!)
    if (this.currentRegion === 'capital' && this.capitalEcosystem) {
      updateEcosystemCreatures(this.capitalEcosystem.creatures, t, dt, null);
    } else if (this.activeKingdom?.ecosystemCreatures) {
      updateEcosystemCreatures(this.activeKingdom.ecosystemCreatures, t, dt, this.activeKingdom.getHeight,this.playerPos);
    }

    if (this.currentRegion === 'capital' && this.playerPos.lengthSq() < 16000) this.animateFountain(t);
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

    // Monumental Central Crystal Astral Orb & 3 Interlocking Astrolabe Rings (Hyper-spin on Magic Beam strike!)
    if (this.astralOrbRings && this.astralOrbRings.length >= 3) {
      const sp = this.orbSpinBoost || 1.0;
      this.astralOrbRings[0].rotation.x += dt * 0.55 * sp;
      this.astralOrbRings[0].rotation.y += dt * 0.35 * sp;
      this.astralOrbRings[1].rotation.y -= dt * 0.65 * sp;
      this.astralOrbRings[1].rotation.z += dt * 0.42 * sp;
      this.astralOrbRings[2].rotation.x -= dt * 0.38 * sp;
      this.astralOrbRings[2].rotation.z -= dt * 0.52 * sp;
    }
    if (this.astralOrbMesh) {
      const pulse = 1 + Math.sin(t * 2.4) * 0.045;
      this.astralOrbMesh.scale.setScalar(pulse);
    }

    // Floating 3D Holographic World Map projected directly above the Plaza Pillar!
    if (this.holoMap) {
      if (this.holoMap.active && !this.teleportLock && Math.hypot(this.playerPos.x, this.playerPos.z) > 36) {
        this._closePlazaHoloMap();
      }
      this.holoMap.update(dt, t, this.camYaw);
    }

    // Swaying realistic lush trees & palms (amplified dynamically by Weather Wind Strength!)
    const windMul = this.envSystem?.windStrength || 1.0;
    for (const tr of this.animatedTrees) {
      if (tr.mesh.userData.foliage) {
        tr.mesh.userData.foliage.rotation.z = Math.sin(t * (1.25 * windMul) + tr.phase) * (0.028 * windMul);
        tr.mesh.userData.foliage.rotation.x = Math.cos(t * (0.95 * windMul) + tr.phase) * (0.018 * windMul);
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
      this.ambientPetals.visible=this.currentRegion==='capital'||this.currentRegion==='moc';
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

    moveNeighbours(this.activeKingdom?.neighbours || this.capitalNeighbours, this, dt, t);

    // 56 Multi-Tribe Citizens following REAL HOUR-BASED DAILY LIFE SCHEDULES (Item 12: Work, Shop, Study, Eat, Festival, Rest!)
    const hr = this.envSystem ? this.envSystem.worldHour : 10.0;
    const isNightRest = hr >= 21.5 || hr < 6.0;
    const isLunch = hr >= 11.5 && hr < 14.5;
    const isEveningFest = hr >= 18.0 && hr < 21.5;
    const parade = this.defense.sim.festival>0;

    if (this.currentRegion === 'capital') for (const c of this.citizens) {
      let cx = 0;
      let cz = 0;
      let facing = 0;
      let resting = false;

      if (parade && c.role!=='guard') {
        const a=c.phase+t*.17;
        cx=Math.sin(a)*(25+c.phase%8);
        cz=Math.cos(a)*(25+c.phase%8);
        facing=a+Math.PI;
      } else if (c.schedule && (isNightRest || isLunch || isEveningFest)) {
        const tgt = isNightRest ? c.schedule.home : isLunch ? c.schedule.eat : c.schedule.leisure;
        if (c.role === 'guard' && isNightRest) {
          // Royal Guards keep patrolling the Palace Gate at night!
          const len = Math.hypot(c.route.x2 - c.route.x1, c.route.z2 - c.route.z1);
          const cycle = ((t * c.route.speed + c.phase * 9) % (len * 2)) / len;
          const u = cycle <= 1 ? cycle : 2 - cycle;
          cx = c.route.x1 + (c.route.x2 - c.route.x1) * u;
          cz = c.route.z1 + (c.route.z2 - c.route.z1) * u;
          facing = Math.atan2((c.route.x2 - c.route.x1) * (cycle <= 1 ? 1 : -1), (c.route.z2 - c.route.z1) * (cycle <= 1 ? 1 : -1));
        } else {
          // Orbit gently around dining / festival / home neighborhood!
          const rad = isNightRest ? 1.8 : isLunch ? 5.5 : 10.0;
          const spd = isNightRest ? 0.0 : isLunch ? 0.14 : 0.24;
          const a = c.phase + t * spd;
          cx = tgt.x + Math.cos(a) * rad;
          cz = tgt.z + Math.sin(a) * rad;
          facing = isNightRest ? c.phase : Math.atan2(-Math.sin(a), Math.cos(a));
          resting = isNightRest;
        }
      } else if (c.route.type === 'circle') {
        const a = c.phase + t * c.route.speed;
        cx = (c.route.cx || 0) + Math.cos(a) * c.route.r;
        cz = (c.route.cz || 0) + Math.sin(a) * c.route.r;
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

      if (c.curPos) {
        c.curPos.x += (cx - c.curPos.x) * Math.min(1, dt * 1.8);
        c.curPos.z += (cz - c.curPos.z) * Math.min(1, dt * 1.8);
        c.rig.group.position.set(c.curPos.x, 0, c.curPos.z);
      } else {
        c.rig.group.position.set(cx, 0, cz);
      }
      c.rig.group.visible = this.playerPos.distanceToSquared(c.rig.group.position) < (this.isPhone ? 2500 : 10000);
      c.rig.group.rotation.y = facing;
      if (!c.rig.group.visible) continue;
      if (resting) {
        c.rig.leftLeg.rotation.x = 0;
        c.rig.rightLeg.rotation.x = 0;
        c.rig.leftArm.rotation.x = 0;
        c.rig.rightArm.rotation.x = 0;
      } else {
        c.walkT += dt * 7.0;
        const sw = Math.sin(c.walkT) * 0.44;
        c.rig.leftLeg.rotation.x = sw;
        c.rig.rightLeg.rotation.x = -sw;
        c.rig.leftArm.rotation.x = -sw * 0.65;
        c.rig.rightArm.rotation.x = sw * 0.65;
      }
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
      const supply = kd.grid?.update(dt) ?? 1;
      kd.trackCover(this.playerPos);
      kd.transit.update(dt,this.playerPos,soundEngine,this.envSystem.worldHour);
      if (this.departures) this._refreshDepartures();
      kd.community.update(this.playerPos,dt,t,this.envSystem.worldHour);
      for (const ao of kd.animatedObjects) {
        if (ao.type === 'portal') ao.mat.uniforms.uTime.value = t;
        else if (ao.type === 'lanterns') {
          const hour = this.envSystem.worldHour;
          ao.clock.value = t;
          ao.flame.intensity = supply * (hour >= 18 || hour < 6 ? 155 : 46) * (1 + 0.08 * Math.sin(t * 4.2));
          ao.festival.value = THREE.MathUtils.smoothstep(hour, 18, 18.25) *
            (1 - THREE.MathUtils.smoothstep(hour, 20.75, 21));
        }
        else if (ao.type === 'merfolk') ao.merfolk.swim(dt, false);
        else if(ao.type==='grove'){
          ao.canopy.color.setRGB(.66+.34*supply,.37+.63*supply,.46+.54*supply);
          ao.bamboo.color.setHex(0x6ba95a).multiplyScalar(.4+.6*supply);
        }
        else if(ao.type==='petals'){
          ao.mesh.material?.color?.setRGB(.68+.32*supply,.41+.59*supply,.43+.57*supply);
        }
        else if (ao.type === 'wind') ao.windTime.value += dt * 1.35*supply;
        else if (ao.type === 'lava') ao.mat.emissiveIntensity = supply*(ao.base + Math.sin(t * 2.1 + ao.phase) * ao.amplitude);
        else if (ao.type === 'float') {
          ao.mesh.position.y = ao.baseY + Math.sin(t * 2.2 + ao.phase) * 0.45;
          ao.mesh.rotation.y += dt * 0.8;
        }
      }
      for (const rot of kd.windmills) rot.rotation.z -= dt * 0.85*supply;
      if (kd.crystalOceanMat) {
        kd.crystalOceanMat.uniforms.uTime.value += dt*supply;
        const targetVis = this.canDive ? 1.0 : 0.0;
        kd.crystalOceanMat.uniforms.uCrystalVision.value += (targetVis - kd.crystalOceanMat.uniforms.uCrystalVision.value) * Math.min(1, dt * 3.0);
      }
      for (const f of kd.swimmingFish) {
        const a = f.phase + t * f.speed;
        const fx = f.cx + Math.cos(a) * f.r;
        const fz = f.cz + Math.sin(a) * f.r;
        const wave=Math.sin(t*3.2+f.phase);
        const floor=kd.getHeight(fx,fz);
        f.mesh.position.set(fx,Math.min(-3,Math.max(floor+1.8,f.y)+wave*.35),fz);
        f.mesh.visible=floor< -4 && this.playerPos.distanceToSquared(f.mesh.position)<150000;
        f.mesh.rotation.y = -a + .09*wave;
        f.mesh.rotation.z=.067*Math.sin(t*1.34+f.phase);
        f.fins?.forEach((fin,i)=>fin.rotation.z=(i?1:-1)*(.42*Math.sin(t*2.12+f.phase)-.19));
        f.tail.rotation[f.vertical?'x':'y']=.47*Math.sin(t*3.2+f.phase-.5);
      }
      updateWalkers(this, kd, dt, t);
    }
  }

  _updatePlayer(dt, t) {
    if (!this.playerRig) return;
    if (this.portalCooldown > 0) this.portalCooldown = Math.max(0, this.portalCooldown - dt);

    const modalOpen =
      !this.dialogueModal.classList.contains('hidden') ||
      !this.codexModal.classList.contains('hidden') ||
      !this.worldMapModal.classList.contains('hidden') ||
      !this.wardrobeModal?.classList.contains('hidden');
    let moveX = 0;
    let moveZ = 0;

    if (!this.journey && !modalOpen && !this.campaign.busy && !this.teleportLock && !this.holoMap?.active && this.introPanTimer <= 0.6) {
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
    if (moving && this.isSitting) {
      this._standUpFromSeat();
    }

    this._syncFlightControls();
    let liftAxis = Number(!!this.keys[' ']) - Number(!!(this.keys.x || this.keys.control));
    for (const sign of this.altitudeTouches.values()) liftAxis += sign;
    liftAxis = modalOpen || this.teleportLock || this.campaign.busy ? 0 : Math.sign(liftAxis);
    const sprinting = this.keys['shift'] || this.speedStride || this.joySprint;
    const baseSpeed = this.isFlying
      ? (sprinting ? 144 : 84)
      : this.isSwimming
        ? (sprinting ? 11.5 : 7.2)
        : this.speedStride
          ? 55.0
          : (this.keys['shift'] || this.joySprint)
            ? 20.0
            : 10.5;
    const speed = baseSpeed * Math.max(0.35, inputMag);

    let dx = 0;
    let dz = 0;
    if (moving && !this.isSitting) {
      const inputAngle = Math.atan2(moveX, moveZ);
      const worldAngle = this.camYaw + inputAngle;
      dx = Math.sin(worldAngle) * speed * dt;
      dz = Math.cos(worldAngle) * speed * dt;

      let diff = worldAngle - this.playerFacing;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.playerFacing += diff * Math.min(1, dt * 12);
      this.walkCycle += dt * (sprinting ? 14 : 9);
    } else if (this.cameraMode === 'first' && !this.isSitting) {
      this.playerFacing = this.camYaw + Math.PI;
      this.walkCycle *= 0.86;
    } else {
      this.walkCycle *= 0.86;
    }

    if (this.skillMove && !this.teleportLock) {
      const move = this.skillMove;
      const step = Math.min(dt, move.duration - move.elapsed);
      dx = move.dx * step / move.duration;
      dz = move.dz * step / move.duration;
      move.elapsed += step;
      if (move.elapsed >= move.duration) this.skillMove = null;
    }
    const extraBlockCheck = (nx, nz, footY) => {
      if (this.interior) return this._outsideInterior(nx,nz);
      const distFromCenter = Math.hypot(nx, nz);
      if (this.currentRegion === 'capital') {
        // City Wall solid up to y=26m (can walk cleanly through all 4 Monumental City Gates at |x|<15 or |z|<15, or fly over!)
        const inCityWall = footY < 26 && footY > -0.5 && distFromCenter > 913 && distFromCenter < 927 && Math.abs(nx) > 15 && Math.abs(nz) > 15;
        return distFromCenter > 2245 || inCityWall;
      }
      if (this.activeKingdom) {
        if (distFromCenter > this.activeKingdom.boundaryRadius) return true;
      }
      return false;
    };

    const oceanRegion = !this.interior && this.currentRegion === 'thuy' && this.canDive && !this.isFlying;
    const currentSeaBed = oceanRegion ? this._getGroundHeight(this.playerPos.x, this.playerPos.z) : 0;
    const nextSeaBed = oceanRegion ? this._getGroundHeight(this.playerPos.x + dx, this.playerPos.z + dz) : 0;
    const oceanTransition = oceanRegion && !this.isSitting &&
      (currentSeaBed < -0.25 || nextSeaBed < -0.25 || (this.isSwimming && this.playerPos.y < -0.2));

    if (this.journey) {
      const trip = this.journey;
      trip.advance(dt);
      this.camera.position.sub(this.playerPos).add(trip.pos);
      this.playerPos.copy(trip.pos);
      this.playerVelY = 0;
      this.isGrounded = false;
      if (trip.state === 'done') {
        this.journey = null;
        this.isGrounded = !oceanRegion;
        if (oceanRegion) this.swimLift = Math.max(0,trip.pos.y - this._getGroundHeight(trip.pos.x,trip.pos.z) - 3.15);
        this._showToast(trip.line.stops[trip.to].label);
      }
    } else if (this.isSitting && this.seatInfo) {
      this.playerPos.copy(this.seatInfo.pos);
      this.playerFacing = this.seatInfo.facing;
      this.playerVelY = 0;
      this.isGrounded = true;
      this.isSwimming = false;
    } else if (this.isFlying) {
      // Carry the camera through the actual swept displacement, even when flying backwards.
      const before = this.playerPos.clone();
      // ITEM 13: ELEMENTAL FLIGHT WITH 3D ALTITUDE & SOLID BUILDING COLLISION!
      const vy = liftAxis * 54;
      const landed = this.physics.flyAndCollide(this.playerPos, dx, vy * dt, dz,
        (x, z) => this._getGroundHeight(x, z), extraBlockCheck, this.activeKingdom ? FLIGHT_LIMIT : 190);
      if (!this.introPanTimer) this.camera.position.sub(before).add(this.playerPos);
      if (landed) this._toggleFlight();
      this.isGrounded = landed;
      this.isSwimming = false;
    } else if (oceanTransition) {
      if (!modalOpen) {
        const drift = this.activeKingdom?.transit.current?.(this.playerPos);
        if (drift) {
          dx += drift.x * dt;
          dz += drift.z * dt;
        }
      }
      this.physics.flyAndCollide(this.playerPos, dx, 0, dz,
        (x, z) => this._getGroundHeight(x, z), extraBlockCheck);
      const seabed = this._getGroundHeight(this.playerPos.x, this.playerPos.z);
      const lift=liftAxis;
      this.swimLift=THREE.MathUtils.clamp((this.swimLift||0)+lift*dt*7,0,Math.max(0,-seabed-4));
      const targetY=seabed+(3.15+this.swimLift)*THREE.MathUtils.smoothstep(-seabed,1.15,5);
      const dy = THREE.MathUtils.clamp(targetY - this.playerPos.y, -4.6 * dt, 4.6 * dt);
      this.physics.flyAndCollide(this.playerPos, 0, dy, 0, () => seabed);
      this.playerVelY = 0;
      this.isGrounded = seabed >= -0.25 && Math.abs(targetY - this.playerPos.y) < 0.04;
    } else {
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
    }

    // Use actual terrain under the character so dry cellars and canal bridges stay dry.
    const waterBed = this._getGroundHeight(this.playerPos.x, this.playerPos.z);
    const inCanal = this.currentRegion === 'capital' && waterBed > -3 && waterBed < 0 && this.playerPos.y < -0.25;
    const inSea = this.currentRegion === 'thuy' && !this.isFlying && this.playerPos.y < 0.15 &&
      (waterBed < -0.25 || (oceanTransition && this.playerPos.y < -0.2));
    this.isSwimming = !this.isSitting && (inCanal || inSea);
    if (this.isSwimming) this.wingGroup.visible = false;
    if (inCanal && !this.isFlying && this.playerPos.y < -0.95) {
      this.playerPos.y += (-0.76 - this.playerPos.y) * Math.min(1, dt * 8.0);
      this.playerVelY = 0;
      this.isGrounded = true;
    }
    this._updateMerfolk(dt, moving);
    const support = this.physics.getSupportHeight(this.playerPos.x, this.playerPos.z, this.playerPos.y, waterBed);
    const gap = Math.max(0, this.playerPos.y - support);
    this.footShadow.position.copy(this.playerPos);
    this.footShadow.position.y = support + 0.048;
    this.footShadow.visible = !this.isSwimming && !this.isSitting && gap < 8;
    this.footShadow.material.opacity = 0.7 / (1 + gap * 0.75);
    this.playerRig.aura.visible = !this.isSwimming && !this.isSitting && this.isGrounded;

    // Live Interior Room & Floor HUD Badge (Palace 20 Rooms & Hero Multi-Floor Villas!)
    const room = this.physics.getRoomAt(this.playerPos.x, this.playerPos.y, this.playerPos.z);
    const roomKey = room ? `${room.building}|${room.floor}|${room.room}` : '';
    if (roomKey !== this.lastRoomKey) {
      this.lastRoomKey = roomKey;
      if (this.roomBadgeEl) {
        if (room) {
          this.roomBadgeEl.innerHTML = `<strong>${room.building}</strong> • ${room.floor} — ${room.room}`;
          this.roomBadgeEl.classList.toggle('hidden', !!this.interior);
        } else {
          this.roomBadgeEl.classList.add('hidden');
        }
      }
    }

    if (!this.interior && this.currentRegion === 'thuy') {
      const underwater = inSea && this.playerPos.y < -0.8;
      if (underwater && this.canDive) {
        const deep=THREE.MathUtils.smoothstep(-this.playerPos.y,48,165);
        const abyss=THREE.MathUtils.smoothstep(-this.playerPos.y,171,239);
        this.scene.fog.color.setHex(0x2fb3d9).lerp(new THREE.Color(0x106585),deep).lerp(new THREE.Color(0x081732),abyss);
        this.scene.fog.density = .008-deep*.0025+abyss*.006;
        this.skyMat.uniforms.uHorizon.value.setHex(0x2fb3d9);
        this.skyMat.uniforms.uMid.value.setHex(0x056694);
        this.skyMat.uniforms.uCloudCover.value = 0;
      } else if (underwater) {
        this.scene.fog.color.setHex(0x167fa6);
        this.scene.fog.density = 0.019;
      } else {
        this.scene.fog.color.setHex(0xc2ecff);
        this.scene.fog.density = 0.00065;
      }
    }

    this.playerRig.group.position.copy(this.playerPos);
    if (this.teleportLock && this.teleportLevitation > 0) {
      this.playerRig.group.position.y += this.teleportLevitation;
    }
    this.playerRig.group.rotation.y = this.playerFacing;
    this.playerRig.group.rotation.x = 0;

    // Articulated Animation for Sitting, Flying, Swimming & Walking/Sprinting (Item 13!)
    const swing = moving ? Math.sin(this.walkCycle) * 0.56 : 0;
    if (this.isSitting) {
      this.playerRig.group.position.y = this.playerPos.y - 0.34;
      this.playerRig.leftLeg.rotation.x = -1.35;
      this.playerRig.rightLeg.rotation.x = -1.35;
      this.playerRig.leftArm.rotation.x = -0.35;
      this.playerRig.rightArm.rotation.x = -0.35;
      this.playerRig.leftArm.rotation.z = 0;
      this.playerRig.rightArm.rotation.z = 0;
    } else if (this.isFlying && !this.isSwimming) {
      this.playerRig.group.position.y += 0.07 * Math.sin(t * 2.5);
      this.playerRig.group.rotation.x = moving ? 0.42 : 0.14;
      this.playerRig.leftLeg.rotation.x = 0.25 + Math.sin(t * 3.5) * 0.1;
      this.playerRig.rightLeg.rotation.x = 0.40 - Math.sin(t * 3.5) * 0.1;
      this.playerRig.leftArm.rotation.x = -0.35;
      this.playerRig.leftArm.rotation.z = -.43;
      this.playerRig.rightArm.rotation.x = -.25;
      this.playerRig.rightArm.rotation.z = .43;
      this.wings.beat(dt, moving);
    } else if (this.isSwimming) {
      // Natural Breaststroke / Freestyle Swimming Animation!
      const stroke = t * (moving ? 6.5 : 2.8);
      this.playerRig.group.rotation.x = this.canDive ? (moving ? 0.39 : 0.12) : (moving ? 0.88 : 0.45);
      if (this.canDive) this.playerRig.group.position.y += 0.075*Math.sin(stroke);
      this.playerRig.leftLeg.rotation.x = Math.sin(stroke * 1.4) * 0.48;
      this.playerRig.rightLeg.rotation.x = -Math.sin(stroke * 1.4) * 0.48;
      this.playerRig.leftArm.rotation.x = -1.3 + Math.sin(stroke) * 0.65;
      this.playerRig.rightArm.rotation.x = -1.3 - Math.sin(stroke) * 0.65;
      this.playerRig.leftArm.rotation.z = -0.52 - Math.cos(stroke) * 0.31;
      this.playerRig.rightArm.rotation.z = 0.52 + Math.cos(stroke) * 0.31;
    } else {
      this.playerRig.leftLeg.rotation.x = swing;
      this.playerRig.rightLeg.rotation.x = -swing;
      this.playerRig.leftArm.rotation.x = -swing * 0.72;
      this.playerRig.leftArm.rotation.z = -.112;
      this.playerRig.rightArm.rotation.z = 0;
    }

    // ITEM 15: Surface-Aware Footsteps & Live Environmental Soundscape!
    if (moving && !this.isFlying && !this.isSitting) {
      this.footstepTimer -= dt;
      if (this.footstepTimer <= 0) {
        this.footstepTimer = this.isSwimming ? 0.45 : sprinting ? 0.27 : 0.39;
        const distR = Math.hypot(this.playerPos.x, this.playerPos.z);
        const surf = this.isSwimming
          ? 'water'
          : room
            ? 'wood'
            : (distR > 925 || Math.hypot(this.playerPos.x + 285, this.playerPos.z - 285) < 145 || Math.hypot(this.playerPos.x - 285, this.playerPos.z - 285) < 132 || this.currentRegion === 'moc')
              ? 'grass'
              : 'stone';
        soundEngine.playFootstep(surf);
      }
    }
    const rPos = Math.hypot(this.playerPos.x, this.playerPos.z);
    soundEngine.updateEnvironmentSound({
      dt,
      weatherId: this.envSystem?.weather.id || 'sunny',
      hour: this.envSystem?.worldHour ?? 10,
      nearWater: this.isSwimming || (this.currentRegion === 'capital' && (rPos < 16 || (rPos > 38 && rPos < 62) || (rPos > 435 && rPos < 475))),
      inMarket: this.currentRegion === 'capital' && this.playerPos.x > 135 && this.playerPos.x < 285 && Math.abs(this.playerPos.z) < 55,
      inNature: this.currentRegion === 'capital' && (rPos > 920 || Math.hypot(this.playerPos.x - 285, this.playerPos.z - 285) < 140 || Math.hypot(this.playerPos.x + 285, this.playerPos.z - 285) < 140),
      flying: this.isFlying,
      regionId: this.currentRegion
    });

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
        this.playerRig.rightArm.rotation.z = s * 0.45;
        this.playerRig.leftArm.rotation.z = -s * 0.45;
      } else if (style === 'snipe') {
        // Bow draw sniper stance: left arm forward aiming, right arm pulling string back!
        this.playerRig.leftArm.rotation.x = -s * 1.6;
        this.playerRig.rightArm.rotation.x = -s * 1.55;
        this.playerRig.rightArm.rotation.z = s * 0.65;
      } else if (style === 'backflip') {
        // Full 360° acrobatic backward somersault!
        this.playerRig.group.rotation.x = -p * Math.PI * 2;
        // Rotate around the hips, not the soles of the boots.
        this.playerRig.group.position.y += 1 - Math.cos(p * Math.PI * 2);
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
      if (!this.isSwimming && !this.isSitting && !this.isFlying) {
        this.playerRig.rightArm.rotation.x = swing * 0.4 - 0.14;
        this.playerRig.rightArm.rotation.z = 0.14;
      }
    }

    // Keep a hand extended while the magic is flowing, including the moment of contact.
    const ritual = this.campaign.effect;
    if (ritual && !this.campaign.quest.timing && this.skillAnimType !== 'launch') {
      const t = ritual.age / ritual.duration;
      const reach = Math.min(1, t*6, (1-t)*4);
      const arm = this.playerRig.rightArm;
      arm.rotation.x = THREE.MathUtils.lerp(arm.rotation.x,-Math.PI/2,reach);
      arm.rotation.z *= 1-reach;
    }
    // Counter-rotate the wrist so the long shaft clears the torso during
    // casting and the bow tips stay above the ground during a running stride.
    const {weapon,rightArm}=this.playerRig;
    if(weapon){
      const id=this.hero.elementId;
      const swing=Math.sin(Math.PI*(this.attackAnim||0)/(this.attackAnimMax||1));
      const angle=id==='kim'?1.39:id==='hoa'?.14:.33;
      const pitch=id==='hoa'?angle:angle+(id==='kim'?-.82:.91)*swing;
      const roll=id==='hoa'?-.13:id==='kim'?-.72:id==='moc'?-.19:-.36;
      if (id==='moc') rightArm.rotation.z = Math.max(.25,rightArm.rotation.z);
      const wrist=weapon.userData.wrist??=new THREE.Quaternion();
      const pose=weapon.userData.pose??=new THREE.Euler();
      pose.set(pitch,id==='hoa'? -1.03: .09,roll,'ZXY');
      weapon.quaternion.copy(rightArm.quaternion).invert().multiply(wrist.setFromEuler(pose));
      weapon.userData.pulse?.(t,swing);
    }
    const bend = this.isSitting ? 1.35 : !this.isGrounded ? 0.38 : 0;
    const stepBend = moving && !this.isSitting && !this.isFlying ? 0.72 : 0;
    this.playerRig.leftLeg.userData.shin.rotation.x = bend + stepBend * Math.max(0, Math.cos(this.walkCycle));
    this.playerRig.rightLeg.userData.shin.rotation.x = bend + stepBend * Math.max(0, -Math.cos(this.walkCycle));
    if (this.playerRig.ponytailPivot) {
      this.playerRig.ponytailPivot.rotation.x = moving ? 0.25 + Math.abs(Math.sin(this.walkCycle)) * 0.22 : Math.sin(t * 2.0) * 0.05;
    }

    this.wingGroup.visible = this.isFlying && !this.isSwimming;
    this.dust.update(dt, this.wingGroup.visible && this.cameraMode === 'third' ? this.wings : null);

    // Real vertex-waving cloth cape animation!
    const cape = this.playerRig.cape;
    if (cape && this.playerRig.landOutfit.visible && cape.userData.basePos) {
      const posAttr = cape.geometry.attributes.position;
      const base = cape.userData.basePos;
      const flutter = moving ? (sprinting ? 1.0 : 0.62) : 0.18;
      for (let i = 0; i < posAttr.count; i++) {
        const bx = base[i * 3];
        const by = base[i * 3 + 1]; // 0 at shoulders down to -1.32 at hem
        const fall = Math.min(1, Math.abs(by) / 1.32);
        const wave = Math.sin(t * (moving ? 9.5 : 3.2) - fall * 4.2 + bx * 3.0) * 0.12 * fall * flutter;
        const lift = -(fall * fall) * (0.14 + flutter * 0.45);
        posAttr.setZ(i, base[i * 3 + 2] + lift + wave);
        posAttr.setY(i, by + 0.32 * lift * lift);
        posAttr.setX(i, bx + Math.sin(3.2 * t - fall * 3) * 0.05 * fall * fall);
      }
      posAttr.needsUpdate = true;
      cape.geometry.computeVertexNormals();
    }

    // Orbiting REAL Elemental Stone beside left shoulder
    if (this.playerRig.stoneOrb) {
      this.playerRig.stoneOrb.rotation.y = t * 1.25;
      this.playerRig.stoneOrb.position.y = 1.98 + Math.sin(t * 3.0) * 0.14;
    }

    // Update live District / Kingdom Zone Name HUD!
    let distName = '';
    if (this.interior) distName = this.interior.title || room?.building || 'Đại sảnh';
    else if (this.currentRegion === 'capital') {
      distName = getCapitalDistrictName(this.playerPos.x, this.playerPos.z);
    } else {
      const el = ELEMENTS[this.currentRegion];
      if (this.currentRegion === UMBRA_REALM_ID) {
        distName = this.activeKingdom.districtName(this.playerPos.x, this.playerPos.z) + ' • Vương quốc Hắc Ám';
      } else if (this.currentRegion === 'thuy') {
        const palaceDistance = Math.hypot(this.playerPos.x, this.playerPos.z + 295);
        const ruinsDistance = Math.hypot(this.playerPos.x + 315, this.playerPos.z + 465);
        const {x,z}=this.playerPos;
        if (palaceDistance < 105) distName = 'Hải Long Cung • Hải Đô';
        else if(Math.hypot(x+414,z+355)<75) distName='Hang ngọc trai';
        else if(Math.hypot(x-260,z+505)<130) distName='Rừng tảo biển';
        else if(Math.hypot(x+175,z+320)<95) distName='Rạn san hô';
        else if(this.playerPos.y < -180) distName='Thung lũng biển sâu';
        else if(this.playerPos.y > -2 && Math.hypot(x,z)>140) distName='Quần đảo nhiệt đới';
        else if (ruinsDistance < 95) distName = 'Tàn Tích Đền Triều Cổ • Vực Thẳm';
        else if (this.playerPos.y < -140) distName = 'Đồng Bằng Vực Thẳm • Oceana Abyssal';
        else if (this.playerPos.y < -2.0) distName = 'Hải Đô Dưới Đáy Biển • Oceana Abyssal';
        else distName = 'Đảo Cánh Cổng & Làng Ngư Nghiệp • Gate Isle';
      } else {
        distName = this.activeKingdom.districtName(this.playerPos.x,this.playerPos.z) + ' • ' + el.kingdom.shortName;
      }
    }
    if(!this.interior && this.activeKingdom){
      const near=this.activeKingdom.waypoints.find(pt=>Math.abs(pt.y-this.playerPos.y)<8&&
        Math.hypot(pt.x-this.playerPos.x,pt.z-this.playerPos.z)<25);
      if(room?.building==='Địa Đô')distName='Thành Địa Tâm • Vương Quốc Thổ';
      if(near)distName=near.label;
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

  _outsideInterior(x,z) {
    const room=this.interior;
    return Math.abs(x)>room.halfW || Math.abs(z)>room.halfD || (room.canWalk!=null && !room.canWalk(x,z,this.playerPos.y));
  }

  get currentCourt(){
    return this.currentRegion==='capital'?this.lightCourt:this.activeKingdom?.court;
  }

  _thirdPersonFrame() {
    const target = this.playerPos.clone();
    target.y += 1.65;
    const lookTarget = target.clone();
    if(this.interior?.depths){
      const height=this.interior.v.i===1?.343:.284;
      lookTarget.y+=Math.min(8.4,this.camDist*height);
    }
    if(!this.interior && this.currentRegion==='capital') {
      const {x,z}=this.playerPos;
      const radius=Math.hypot(x,z+264);
      if(radius<79)lookTarget.y+=Math.min(3.8,radius*.1)*
        (.18+.82*THREE.MathUtils.smoothstep(Math.abs(radius-stationDistance),2,11));
      if(['light','wind','thunder'].some(id=>Math.hypot(x-stops[id][1],z-stops[id][3])<27))lookTarget.y+=2.5;
    }
    if(this.activeKingdom && !this.isSwimming) lookTarget.y+=THREE.MathUtils.smoothstep(-this.camPitch,0,.14)*1.16;
    if (this.activeKingdom?.sanctuaryPos?.distanceToSquared(this.playerPos)<950) lookTarget.y+=3.2;
    if(this.activeKingdom?.shadow&&!this.interior&&!this.isFlying){
      const dist=this.activeKingdom.shadow.item.pos.distanceTo(this.playerPos);
      lookTarget.y+=Math.min(2.32,this.camDist*.19)*(1-THREE.MathUtils.smoothstep(dist,10,23));
    }
    const court=this.currentCourt;
    if(court&&!this.interior&&!this.isFlying&&court.near(this.playerPos)){
      const seat=court.root.getWorldPosition(new THREE.Vector3());
      const fade=1-THREE.MathUtils.smoothstep(seat.distanceTo(this.playerPos),7,17);
      const height=this.currentRegion==='capital'?3.44:this.currentRegion==='thuy'?5.23:3.81;
      lookTarget.y=THREE.MathUtils.lerp(lookTarget.y,seat.y+height,fade);
    }
    const cast = this.castView;
    const strength = cast ? Math.min(1, cast.age*5, (cast.duration-cast.age)*3) : 0;
    let yaw = this.camYaw, pitch = this.camPitch;
    let distance = this.camDist;
    if (this.isFlying) distance = Math.max(distance, 1.7 + 4.85 / this.camera.aspect);
    if (this.holoMap?.active && this.currentRegion === 'capital') {
      lookTarget.lerp(new THREE.Vector3(0,9.2,0),0.56);
    } else if (this.isSwimming && this.canDive) {
      const blend=this.playerRig.merfolk?.blend ?? 0;
      lookTarget.y -= .46*blend;
      distance = Math.max(distance,6.8);
      pitch += .13*blend;
      yaw += .055*blend;
    } else if (!this.interior && this.campaign.inReach && !this.isFlying) {
      // Frame both actors without changing the player's movement axes.
      const pos = this.campaign.target.pos;
      const angle = Math.atan2(this.playerPos.x-pos.x,this.playerPos.z-pos.z);
      const blend = THREE.MathUtils.smoothstep(Math.cos(angle-yaw),0.68,0.96) *
        (1-THREE.MathUtils.smoothstep(this.playerPos.distanceTo(pos),4.5,5.2));
      yaw += 0.88*blend;
      pitch += 0.1*blend;
      lookTarget.lerp(pos.clone().add(new THREE.Vector3(0,1.4,0)),0.43*blend);
    }
    if (cast) {
      distance += cast.pull*strength;
      lookTarget.y += cast.lift*strength;
      yaw += cast.bank*strength;
    }
    const desired = new THREE.Vector3(
      target.x+Math.sin(yaw)*Math.cos(pitch)*distance,
      Math.max(this.playerPos.y+0.6,target.y+Math.sin(pitch)*distance+0.45),
      target.z+Math.cos(yaw)*Math.cos(pitch)*distance
    );
    const safePos = this.physics.clampCameraPosition(target,desired);
    const ground=this._getGroundHeight(safePos.x,safePos.z);
    const deck=this.physics.getSupportHeight(safePos.x,safePos.z,this.playerPos.y,ground,distance*.64);
    if(this.activeKingdom && !this.interior && !this.lastRoomKey && !this.isSwimming && !this.isFlying && deck< this.playerPos.y+distance*.64)
      safePos.y=Math.max(safePos.y,deck+.65);
    else safePos.y=Math.max(safePos.y,ground+.55);
    return {safePos,lookTarget};
  }

  _updateCamera(dt) {
    const speaker=this.dialogueQueue?.sovereign;
    if(speaker){
      const face=speaker.localToWorld(new THREE.Vector3(0,1.86,0));
      const distance=speaker.scale.y*Math.max(1.59,1.04/this.camera.aspect);
      const eye=face.clone().add(new THREE.Vector3(-.12*speaker.position.x,.13,distance));
      this.camera.position.lerp(eye,Math.min(1,dt*10));
      this.camera.lookAt(face);
      return;
    }
    if(this.defense.destination && this.currentRegion==='capital' && this.teleportLock) {
      const distance=Math.max(29,29/this.camera.aspect);
      this.camera.position.lerp(new THREE.Vector3(3,11,-18-distance),Math.min(1,dt*7));
      this.camera.lookAt(0,13,-18);
      return;
    }
    // The normal camera sees the floating disc almost edge-on. Frame it from
    // above in either camera mode so the near nodes cannot mask the far ones.
    if (this.holoMap?.active && !this.teleportLock && this.currentRegion === 'capital') {
      const distance = Math.max(21, 17 / this.camera.aspect);
      const center = this.holoMap.root.position.clone();
      center.y += 1.5;
      const eye = new THREE.Vector3(Math.sin(this.camYaw) * .8, .6, Math.cos(this.camYaw) * .8)
        .multiplyScalar(distance).add(center);
      this.camera.position.lerp(eye, Math.min(1, dt * 12));
      this.camera.lookAt(center);
      return;
    }
    if (this.castView) {
      this.castView.age += dt;
      if (this.castView.age >= this.castView.duration) this.castView = null;
    }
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

    if (this.cameraMode === 'first') {
      // ITEM 19: FIRST-PERSON CAMERA (Eye-Level 360° Free Look + Wall-Safe Offset!)
      const eyeTarget = new THREE.Vector3(this.playerPos.x, this.playerPos.y + (this.isSitting ? 1.25 : 1.62), this.playerPos.z);
      const safeEye = this.physics.clampCameraPosition(
        new THREE.Vector3(this.playerPos.x, this.playerPos.y + 1.0, this.playerPos.z),
        eyeTarget
      );
      this.camera.position.lerp(safeEye, Math.min(1, dt * 18));
      const lookDir = new THREE.Vector3(
        -Math.sin(this.camYaw) * Math.cos(this.camPitch),
        Math.sin(this.camPitch),
        -Math.cos(this.camYaw) * Math.cos(this.camPitch)
      );
      this.camera.lookAt(this.camera.position.clone().add(lookDir));
      return;
    }

    const { safePos, lookTarget } = this._thirdPersonFrame();
    this.camera.position.lerp(safePos, Math.min(1, dt * 12));
    if (this.cameraShake > 0) {
      this.cameraShake = Math.max(0, this.cameraShake - dt * 1.4);
      const amp = this.cameraShake * 0.45;
      this.camera.position.x += (Math.random() - 0.5) * amp;
      this.camera.position.y += (Math.random() - 0.5) * amp;
    }
    this.camera.lookAt(lookTarget);
  }

  _updateVFX(dt) {
    for (let i = this.vfxEffects.length - 1; i >= 0; i--) {
      const fx = this.vfxEffects[i];
      fx.age += dt;
      if (fx.age >= fx.maxAge) {
        releaseObject(fx.mesh);
        this.vfxEffects.splice(i, 1);
      } else {
        fx.update(dt, fx.age, fx.maxAge);
      }
    }
  }

  _updateInteractables() {
    if (
      this.campaign.busy ||
      !this.dialogueModal.classList.contains('hidden') ||
      !this.codexModal.classList.contains('hidden') ||
      !this.worldMapModal.classList.contains('hidden') ||
      !this.wardrobeModal?.classList.contains('hidden') ||
      this.holoMap?.active ||
      this.orbBeamInProgress ||
      this.teleportLock
    ) {
      this.interactPromptEl.classList.add('hidden');
      return;
    }

    let best = null;
    let bestDist = Infinity;
    if (this.journey) {
      const {line,from,to,state} = this.journey;
      const seconds = Math.ceil(line.wait(from,to));
      const action = state === 'waiting' ? 'Chờ ' + seconds + ' giây • Hủy' :
        state === 'landing' ? 'Đang xuống bến' : 'Xuống bến kế tiếp';
      this.nearestInteractable = {type:'ride', label:action};
      this.interactLabelEl.textContent = line.name + ' → ' + line.stops[to].label + ' • ' + action;
      this.interactPromptEl.classList.remove('hidden');
      return;
    }
    for (const item of this.interactables) {
      if (item.type==='town'&&!item.actor.rig.group.visible)continue;
      if (item.type === 'miracle_fruit' && this.ateMiracleFruit) continue;
      const d = Math.hypot(this.playerPos.x - item.pos.x, this.playerPos.z - item.pos.z);
      const dy = Math.abs(this.playerPos.y - (item.pos.y || 0));
      if (dy > 3.2) continue;
      if (item.type === 'station' && d <= 2.4) {
        best = item;
        break;
      }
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
    if (!this.interior) {
      if (best?.homeTitle && this.playerPos.z >= best.pos.z - .1) {
        best = {type:'home', label:'Vào ' + best.homeTitle, title:best.homeTitle,
          variant: Math.abs(Math.floor(best.pos.x)), villa:best.villa, door:best};
      }
      if (!best && this.activeKingdom?.vaultLevel?.(this.playerPos.x, this.playerPos.z, this.playerPos.y) == null) {
        best = nearestHome(this.activeKingdom?.homes || this.capitalHomes, this.currentRegion,
          this.playerPos, (x,z) => this._getGroundHeight(x,z));
      }
    }
    const questTarget = !this.interior && this.campaign.target;
    if (questTarget && !this.travelling && this.playerPos.distanceTo(questTarget.pos) <= questTarget.radius) {
      best = questTarget;
    }
    this.nearestInteractable = best;
    if (best?.type==='sanctum' && this.defense.sim.altar.ritual ||
        best?.type==='heart'&&(this.interior?.v?.casting||this.activeKingdom.ward.running) ||
        best?.what==='eclipse'&&this.activeKingdom.shadow.running) {
      this.interactPromptEl.classList.add('hidden');
      return;
    }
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

    if (this.interior) {
      const {halfW, halfD, items} = this.interior;
      const scale = 59 / Math.max(halfW,halfD);
      ctx.strokeStyle = '#e2be72';
      if(this.interior.depths){
        ctx.save();
        ctx.lineJoin=ctx.lineCap='round';
        for(const [n,path] of this.interior.paths.entries()){
          ctx.lineWidth=n===0?6:4;
          ctx.strokeStyle=['#f2deb185','#6de6e9aa','#ffc46daa'][n];
          ctx.beginPath();
          for(const [x,,z] of path)ctx.lineTo(mid+x*scale,mid+z*scale);
          ctx.stroke();
        }
        ctx.restore();
      }else ctx.strokeRect(mid-halfW*scale, mid-halfD*scale,halfW*2*scale,halfD*2*scale);
      for (const {type, pos} of items) {
        ctx.fillStyle = type==='leave_home' ? '#5dfbd8' : type==='relay' ? '#6de6e9' : '#ffdb98';
        ctx.fillRect(mid+pos.x*scale-3,mid+pos.z*scale-3,6,6);
      }
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(mid+this.playerPos.x*scale,mid+this.playerPos.z*scale,4,0,Math.PI*2);
      ctx.fill();
      return;
    }
    if (this.currentRegion === 'capital') {
      // Dynamic Zoom Minimap for 100x Grand Capital (R = 1,650m!): zoom in near Plaza/Districts, zoom out for Outer Farms!
      const playerR = Math.hypot(this.playerPos.x, this.playerPos.z);
      const scale = playerR > 420 ? 0.047 : playerR > 120 ? 0.14 : 0.42;

      // Outer 1/3 Agricultural Belt Ring (R = 925..1,600m) tinted soft golden-green!
      ctx.strokeStyle = 'rgba(134, 214, 92, 0.35)';
      ctx.lineWidth = Math.max(4, 640 * scale);
      ctx.beginPath();
      ctx.arc(mid, mid, 1260 * scale, 0, Math.PI * 2);
      ctx.stroke();

      // Grand City Wall Ring (R = 920m) & Canals (R = 455m & 50m)
      ctx.strokeStyle = 'rgba(220, 200, 150, 0.58)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(mid, mid, 920 * scale, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(mid, mid, 455 * scale, 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineWidth = Math.max(2, 5 * scale);
      ctx.beginPath();
      ctx.arc(mid, mid, 50 * scale, 0, Math.PI * 2);
      ctx.stroke();

      // 4 Radial Highways out to R = 1,600m
      ctx.strokeStyle = 'rgba(245, 224, 175, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(mid, mid - 1600 * scale);
      ctx.lineTo(mid, mid + 1600 * scale);
      ctx.moveTo(mid - 1600 * scale, mid);
      ctx.lineTo(mid + 1600 * scale, mid);
      ctx.stroke();

      // Central Crystal Astral Orb (0, 0)
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(mid, mid, 4.6, 0, Math.PI * 2);
      ctx.fill();

      // Palace of Light Throne (z = -122) & Hero Capital Villa (x = 78, z = -34)!
      ctx.fillStyle = '#fff1b8';
      ctx.beginPath();
      ctx.arc(mid, mid + this.palaceOrigin.z * scale, 5.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.arc(mid + this.capitalHouseOrigin.x * scale, mid + this.capitalHouseOrigin.z * scale, 4.2, 0, Math.PI * 2);
      ctx.fill();

      // All 9 District Teleport Gates
      CAPITAL_DISTRICT_GATES.forEach((dg) => {
        const dx = dg.pos.x * scale;
        const dz = dg.pos.z * scale;
        if (Math.hypot(dx, dz) > mid - 6) return;
        ctx.fillStyle = dg.color;
        ctx.beginPath();
        ctx.arc(mid + dx, mid + dz, 3.6, 0, Math.PI * 2);
        ctx.fill();
      });

      for(const lane of this.defense.sim.lanes){
        if(!lane.active) continue;
        const {x,z}=lane.world(0,950);
        ctx.fillStyle='#ff6a55';
        ctx.beginPath();
        ctx.arc(mid+x*.047,mid+z*.047,4.5,0,Math.PI*2);
        ctx.fill();
      }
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
      this.campaign.drawMap(ctx, scale, 0, 0);
    } else if (this.activeKingdom) {
      // 100x Kingdom Radar Minimap centered around Player (shows Wonders, Villages, Farms, Markets, NPCs & Return Portal!)
      const kScale = 0.22;
      const color = ELEMENTS[this.currentRegion]?.color || this.activeKingdom?.color || '#c09aff';

      ctx.strokeStyle = `${color}55`;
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

      this.campaign.drawMap(ctx, kScale, this.playerPos.x, this.playerPos.z);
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
