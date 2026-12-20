import { compactDevice, pixelRatio, releaseObject } from '../graphics/sceneTools.js';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

import { ELEMENTS, ELEMENT_ORDER, INTRO_ACTS, DARK_VILLAINS } from '../data/loreData.js';
import { soundEngine } from '../audio/soundEngine.js';
import {
  createGlowSpriteTexture,
  createLeafClusterTexture,
  loadExtractedElementalStoneTextures
} from '../graphics/textures.js';
import { buildLightThroneSanctuary } from '../world/palaceBuilder.js';

const REALM_3D_TARGETS = [
  { id: 'kim', pos: new THREE.Vector3(0, 1.8, -11.5), label: 'Vương Quốc Đá', en: 'Stonework Kingdom', sub: 'Đỉnh Đá Mẹ • Đá Kim Vàng' },
  { id: 'moc', pos: new THREE.Vector3(12.2, 1.5, -2.5), label: 'Vương Quốc Thiên Nhiên', en: 'Naturalia Kingdom', sub: 'Cây Thế Giới • Đá Mộc Xanh Lá' },
  { id: 'thuy', pos: new THREE.Vector3(-12.8, 1.1, -3.2), label: 'Vương Quốc Đại Dương', en: 'Oceana Kingdom', sub: 'Đảo Cánh Cổng & Biển Sâu • Đá Thủy Xanh Dương' },
  { id: 'hoa', pos: new THREE.Vector3(7.6, 1.6, 10.2), label: 'Vương Quốc Hỏa', en: 'Ignis Caldera', sub: 'Ngũ Hỏa Sơn • Đá Hỏa Đỏ' },
  { id: 'tho', pos: new THREE.Vector3(-8.2, 1.4, 9.6), label: 'Vương Quốc Thổ', en: 'Terrasand Oasis', sub: 'Sa Mạc Ốc Đảo • Đá Thổ Nâu' }
];

// Procedural single leaf texture for swirling Wood-element leaves
function createSingleLeafTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  const g = ctx.createLinearGradient(16, 64, 112, 64);
  g.addColorStop(0, '#1e7a3c');
  g.addColorStop(0.55, '#4ade80');
  g.addColorStop(1, '#bbf7d0');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(14, 64);
  ctx.quadraticCurveTo(64, 14, 114, 64);
  ctx.quadraticCurveTo(64, 114, 14, 64);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,230,0.65)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(18, 64);
  ctx.lineTo(106, 64);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Procedural translucent water droplet & sea-foam texture for Water-element stream
function createWaterDropletTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  const g = ctx.createRadialGradient(54, 48, 4, 64, 64, 52);
  g.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
  g.addColorStop(0.35, 'rgba(125, 211, 252, 0.85)');
  g.addColorStop(0.72, 'rgba(14, 116, 204, 0.55)');
  g.addColorStop(1, 'rgba(14, 116, 204, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(64, 64, 52, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Procedural billowing dark smoke / fire cloud puff texture
function createSmokePuffTexture(innerCol = 'rgba(255,140,40,0.85)', outerCol = 'rgba(180,25,10,0)') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const ox = 128 + Math.cos(a) * (18 + (i % 3) * 16);
    const oy = 128 + Math.sin(a) * (18 + (i % 4) * 14);
    const r = 55 + (i % 3) * 20;
    const g = ctx.createRadialGradient(ox, oy, 6, ox, oy, r);
    g.addColorStop(0, innerCol);
    g.addColorStop(1, outerCol);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(ox, oy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Bespoke Elemental Stream Shader: mode 0=Kim(sharp golden blades), 1=Moc(emerald life flow), 2=Thuy(ocean wave foam), 3=Hoa(roaring fire), 4=Tho(sandstorm earth)
function createElementalStreamMaterial(elementIdx, colorHex) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: 1.0 },
      uMode: { value: elementIdx }
    },
    vertexShader: `
      uniform float uTime;
      uniform int uMode;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        // Organic wave / flame / wind undulation along beam length (z in 0..1)!
        float taper = sin(uv.y * 3.14159);
        if (uMode == 2) {
          // Surging ocean wave ripple
          pos.x += sin(uv.y * 18.0 - uTime * 11.0) * 0.22 * taper;
          pos.y += cos(uv.y * 14.0 - uTime * 9.0) * 0.16 * taper;
        } else if (uMode == 3) {
          // Flickering roaring fire tongue
          pos.x += sin(uv.y * 24.0 - uTime * 16.0) * 0.18 * taper;
          pos.y += sin(uv.y * 19.0 - uTime * 13.0 + 1.4) * 0.18 * taper;
        } else if (uMode == 1) {
          // Flowing vine/nature ribbon sway
          pos.x += sin(uv.y * 10.0 - uTime * 6.5) * 0.14 * taper;
        }
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform int uMode;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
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
          p *= 2.1;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        float radial = 1.0 - abs(vUv.x - 0.5) * 2.0;
        float endFade = smoothstep(0.0, 0.07, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
        vec3 col = uColor;
        float alpha = 0.0;

        if (uMode == 0) {
          // KIM: Razor-sharp metallic light slashes & crystalline streaks
          float streak = pow(noise(vec2(vUv.x * 26.0, vUv.y * 14.0 - uTime * 18.0)), 1.7);
          float edge = pow(max(0.0, radial), 1.3);
          col = mix(vec3(0.85, 0.62, 0.12), vec3(1.0, 0.98, 0.85), streak * 0.85 + pow(edge, 2.0) * 0.6);
          alpha = edge * (0.45 + 0.8 * streak);
        } else if (uMode == 1) {
          // MOC: Flowing emerald wind ribbons + glowing botanical veins
          float vein = smoothstep(0.42, 0.78, fbm(vec2(vUv.x * 7.0 + sin(vUv.y * 8.0 - uTime * 5.0), vUv.y * 9.0 - uTime * 7.0)));
          col = mix(vec3(0.08, 0.58, 0.28), vec3(0.75, 1.0, 0.78), vein);
          alpha = pow(max(0.0, radial), 1.4) * (0.35 + 0.85 * vein);
        } else if (uMode == 2) {
          // THUY: Surging ocean-wave caustic torrent with white sea-foam crests!
          float wave = fbm(vec2(vUv.x * 9.0, vUv.y * 15.0 - uTime * 11.0));
          float foam = smoothstep(0.62, 0.82, wave);
          col = mix(vec3(0.05, 0.42, 0.88), vec3(0.45, 0.88, 1.0), wave);
          col = mix(col, vec3(0.96, 0.99, 1.0), foam * 0.9);
          alpha = pow(max(0.0, radial), 1.15) * (0.45 + 0.75 * wave + foam * 0.35);
        } else if (uMode == 3) {
          // HOA: Roaring turbulent solar fire & molten magma flames!
          float fire = fbm(vec2(vUv.x * 10.0, vUv.y * 16.0 - uTime * 14.0));
          float core = pow(max(0.0, radial), 1.5) * fire;
          col = mix(vec3(0.78, 0.12, 0.04), vec3(1.0, 0.52, 0.08), smoothstep(0.25, 0.65, fire));
          col = mix(col, vec3(1.0, 0.96, 0.72), smoothstep(0.62, 0.88, core * 1.6));
          alpha = smoothstep(0.18, 0.75, pow(max(0.0, radial), 1.1) * (0.55 + fire));
        } else {
          // THO: Swirling amber-brown desert sandstorm & glowing tectonic veins!
          float sand = fbm(vec2(vUv.x * 12.0 + uTime * 2.0, vUv.y * 14.0 - uTime * 10.0));
          float crack = smoothstep(0.68, 0.86, sand);
          col = mix(vec3(0.45, 0.26, 0.12), vec3(0.84, 0.56, 0.28), sand);
          col = mix(col, vec3(1.0, 0.84, 0.48), crack * 0.75);
          alpha = pow(max(0.0, radial), 1.2) * (0.48 + 0.65 * sand);
        }

        gl_FragColor = vec4(col * (1.25 * uIntensity), clamp(alpha * endFade * uIntensity, 0.0, 0.95));
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

// Volumetric GLSL Abyssal Dark Vortex Shader (Replaces fake plastic black sphere & torus rings!)
function createAbyssalVortexMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPower: { value: 1.0 },
      uShatter: { value: 0.0 }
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
      uniform float uPower;
      uniform float uShatter;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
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
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p *= 2.05;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float ang = atan(p.y, p.x);

        // Twisted swirling dark abyssal smoke clouds
        vec2 swirlUv = vec2(ang * 2.2 + r * 4.5 - uTime * 1.4, r * 3.5 - uTime * 0.9);
        float smoke = fbm(swirlUv);
        float smoke2 = fbm(swirlUv * 1.9 + vec2(uTime * 0.7, -uTime * 0.5));

        // Pitch-black abyssal maw at center with ragged smoky crimson-violet edges
        float coreMask = smoothstep(0.24, 0.42, r + smoke * 0.14);
        float rimGlow = smoothstep(0.18, 0.46, r) * smoothstep(0.95, 0.34, r);
        float lightning = pow(smoothstep(0.62, 0.85, smoke2), 3.0);

        vec3 voidBlack = vec3(0.02, 0.008, 0.035);
        vec3 darkPurple = vec3(0.28, 0.05, 0.46);
        vec3 bloodCrimson = vec3(0.68, 0.07, 0.18);
        vec3 crackGold = vec3(1.0, 0.92, 0.72);

        vec3 col = mix(voidBlack, mix(darkPurple, bloodCrimson, smoke2), rimGlow * smoke * 1.45);
        col += vec3(0.85, 0.25, 1.0) * lightning * rimGlow * 1.3;
        // Golden purifying fractures splitting Darkness during Act 3 clash!
        float fractures = smoothstep(0.56, 0.72, smoke2) * uShatter;
        col = mix(col, crackGold * 1.6, fractures * smoothstep(0.85, 0.1, r));

        float outerFade = smoothstep(1.0, 0.32, r + (smoke - 0.5) * 0.32);
        float alpha = outerFade * (0.94 - coreMask * 0.12) * uPower;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.98));
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

// Volumetric GLSL FBM Cosmic Nebula & Abyssal Storm Backdrop Shader
function createAbyssalSkyMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDarkness: { value: 1.0 },
      uGolden: { value: 0.0 }
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uDarkness;
      uniform float uGolden;
      varying vec3 vDir;

      float hash(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }
      float noise(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
              mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
              mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z
        );
      }
      float fbm(vec3 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = p * 2.06 + vec3(0.3, -0.2, 0.15);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 p = vDir * 3.6 + vec3(uTime * 0.055, -uTime * 0.035, uTime * 0.045);
        float n = fbm(p);
        float n2 = fbm(p * 2.2 - vec3(uTime * 0.1));

        vec3 voidCol = vec3(0.012, 0.008, 0.028);
        vec3 abyssCol = mix(vec3(0.28, 0.03, 0.14), vec3(0.18, 0.04, 0.34), n2);
        vec3 cosmosCol = mix(vec3(0.03, 0.06, 0.16), vec3(0.10, 0.15, 0.30), n);
        vec3 dawnCol = mix(vec3(0.16, 0.34, 0.62), vec3(0.86, 0.72, 0.46), clamp(vDir.y * -0.5 + 0.62, 0.0, 1.0));

        vec3 darkNebula = mix(voidCol, abyssCol, smoothstep(0.36, 0.80, n) * uDarkness);
        vec3 base = mix(cosmosCol, darkNebula, uDarkness);
        base = mix(base, dawnCol, uGolden);

        float star = pow(hash(floor(vDir * 240.0)), 22.0) * (1.0 - uGolden * 0.72);
        base += vec3(1.0, 0.95, 0.86) * star * 1.4;

        gl_FragColor = vec4(base, 1.0);
      }
    `,
    side: THREE.BackSide,
    depthWrite: false
  });
}

export class IntroCinematic {
  constructor(onComplete) {
    this.onComplete = onComplete;
    this.canvas = document.getElementById('intro-canvas');
    this.badgeEl = document.getElementById('intro-chapter-badge');
    this.titleEl = document.getElementById('intro-act-title');
    this.subEl = document.getElementById('intro-subtitle');
    this.fillEl = document.getElementById('intro-timeline-fill');
    this.dotsEl = document.getElementById('intro-act-dots');
    this.trackEl = document.getElementById('intro-timeline-track');
    this.stonesOverlay = document.getElementById('intro-stones-overlay');
    this.villainsOverlay = document.getElementById('intro-villains-overlay');
    this.realmCardsEl = document.getElementById('intro-realm-cards');
    this.btnPause = document.getElementById('btn-intro-pause');
    this.btnMute = document.getElementById('btn-intro-mute');
    this.btnSkip = document.getElementById('btn-intro-skip');

    this.totalDuration = INTRO_ACTS.reduce((s, a) => s + a.duration, 0);
    this.actStarts = [];
    let acc = 0;
    for (const act of INTRO_ACTS) {
      this.actStarts.push(acc);
      acc += act.duration;
    }

    this.elapsed = 0;
    this.currentActIdx = -1;
    this.running = false;
    this.paused = false;
    this.rafId = null;
    this.lastTime = 0;

    this.stoneGroups = [];
    this.elementalStreams = [];
    this.darkSmokeLayers = [];
    this.darkLightningBolts = [];
    this.worldComets = [];
    this.palaceRings = [];
    this.starParticles = null;
    this.shockwaveSphere = null;

    this._initWebGL();
    this._build3DCinemaStages();
    this._buildTimeline();
    this.listeners = new AbortController();
    this._bindEvents();

    // Load our REAL 5 Elemental Stone sprites from bo_5_vien_da_ngu_hanh.jpg!
    loadExtractedElementalStoneTextures().then((textures) => {
      if (!textures.length) return;
      this.stoneGroups.forEach((sg, i) => {
        if (sg.userData.sprite && textures[i]) {
          sg.userData.sprite.material.map = textures[i];
          sg.userData.sprite.material.needsUpdate = true;
        }
      });
    });
  }

  _initWebGL() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 400);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !compactDevice,
      powerPreference: compactDevice ? 'default' : 'high-performance'
    });
    this.renderer.setPixelRatio(pixelRatio(compactDevice ? 'low' : 'medium'));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.88;

    if (!compactDevice) {
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      const room = new RoomEnvironment();
      this.environment = pmrem.fromScene(room, 0.04, 0.1, 100, { size: 128 });
      this.scene.environment = this.environment.texture;
      room.dispose();
      this.scene.environmentIntensity = 0.34;
      pmrem.dispose();

      this.composer = new EffectComposer(this.renderer);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloomPass = new UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        0.34,
        0.38,
        0.96
      );
      this.composer.addPass(this.bloomPass);
      this.composer.addPass(new OutputPass());

    }
    this.scene.add(new THREE.HemisphereLight(0xb8d8ff, 0x261a33, 0.58));
    this.keyLight = new THREE.DirectionalLight(0xfff0cc, 1.45);
    this.keyLight.position.set(22, 36, 20);
    this.scene.add(this.keyLight);

    this.skyMat = createAbyssalSkyMaterial();
    this.scene.add(new THREE.Mesh(new THREE.SphereGeometry(190, 32, 24), this.skyMat));
  }

  _build3DCinemaStages() {
    const glowWhite = createGlowSpriteTexture('#ffffff', '#ffe8a3', 'rgba(0,0,0,0)');
    const leafTex = createSingleLeafTexture();
    const leafClusterTex = createLeafClusterTexture('green');
    const dropletTex = createWaterDropletTexture();
    const firePuffTex = createSmokePuffTexture('rgba(255,135,35,0.85)', 'rgba(180,25,10,0)');
    const sandPuffTex = createSmokePuffTexture('rgba(198,131,70,0.75)', 'rgba(92,55,22,0)');
    const darkSmokeTex = createSmokePuffTexture('rgba(46,12,68,0.72)', 'rgba(5,2,10,0)');

    // ====== GROUP 1: REAL VOLUMETRIC ABYSSAL DARKNESS VORTEX + CRACKLING LIGHTNING + SMOKE ======
    this.darkGroup = new THREE.Group();

    // Volumetric GLSL Abyssal Vortex Plane (billboarded toward camera!)
    this.abyssVortexMat = createAbyssalVortexMaterial();
    this.abyssVortexMesh = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), this.abyssVortexMat);
    this.darkGroup.add(this.abyssVortexMesh);

    // Layered Billowing Dark Smoke Clouds swirling around the abyssal maw
    for (let s = 0; s < 10; s++) {
      const puff = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: darkSmokeTex,
          transparent: true,
          opacity: 0.65,
          depthWrite: false
        })
      );
      const ang = (s / 10) * Math.PI * 2;
      const dist = 2.8 + (s % 3) * 1.4;
      puff.position.set(Math.cos(ang) * dist, Math.sin(ang) * dist * 0.8, (s % 2 - 0.5) * 2.0);
      const sc = 5.5 + (s % 3) * 2.2;
      puff.scale.set(sc, sc, 1);
      this.darkGroup.add(puff);
      this.darkSmokeLayers.push({ sprite: puff, ang, dist, speed: 0.35 + (s % 3) * 0.14 });
    }

    // 6 Jagged 3D Abyssal Lightning Bolts crackling out of the Darkness!
    for (let b = 0; b < 6; b++) {
      const geo = new THREE.BufferGeometry();
      const pts = new Float32Array(9 * 3);
      geo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
      const line = new THREE.Line(
        geo,
        new THREE.LineBasicMaterial({
          color: b % 2 === 0 ? 0xe879f9 : 0xf43f5e,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending
        })
      );
      this.darkGroup.add(line);
      this.darkLightningBolts.push({ line, phase: b * 1.3 });
    }

    // Ghostly Towering Apparition of the Supreme Overlord inside the Abyssal Maw during Clash!
    const bossTexLoader = new THREE.TextureLoader();
    const bossTex = bossTexLoader.load('./assets/villains/06_dai_phan_dien.jpg');
    bossTex.colorSpace = THREE.SRGBColorSpace;
    this.bossApparition = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 9.2),
      new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: bossTex },
          uOpacity: { value: 0.0 },
          uDissolve: { value: 0.0 }
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform sampler2D uMap;
          uniform float uOpacity;
          uniform float uDissolve;
          varying vec2 vUv;
          float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          void main() {
            vec4 tex = texture2D(uMap, vUv);
            // Soft elliptical dark-mist feather mask so image melts organically into the dark vortex!
            vec2 d = (vUv - 0.5) * vec2(2.0, 2.0);
            float mask = smoothstep(1.0, 0.38, length(d));
            float n = hash(floor(vUv * 42.0));
            if (n < uDissolve) discard;
            float burnEdge = smoothstep(uDissolve, uDissolve + 0.14, n);
            vec3 col = mix(vec3(1.0, 0.85, 0.45) * 1.5, tex.rgb * vec3(1.05, 0.9, 1.15), burnEdge);
            gl_FragColor = vec4(col, mask * uOpacity);
          }
        `,
        transparent: true,
        depthWrite: false
      })
    );
    this.bossApparition.position.set(0, 0.8, 0.5);
    this.darkGroup.add(this.bossApparition);

    this.scene.add(this.darkGroup);

    // ====== GROUP 2: THE 5 REAL ELEMENTAL STONES + 5 BESPOKE ELEMENTAL STREAMS! ======
    this.stonesStageGroup = new THREE.Group();

    const runeMat = new THREE.MeshBasicMaterial({ color: 0xf5c542, transparent: true, opacity: 0.42 });
    this.sacredRing = new THREE.Group();
    this.sacredRing.add(
      new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.05, 8, 72), runeMat),
      new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.035, 8, 72), runeMat)
    );
    this.stonesStageGroup.add(this.sacredRing);

    ELEMENT_ORDER.forEach((id, i) => {
      const el = ELEMENTS[id];
      const sg = new THREE.Group();

      // REAL Extracted Elemental Stone Sprite
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: createGlowSpriteTexture('#ffffff', el.color, 'rgba(0,0,0,0)'),
          transparent: true,
          depthWrite: false
        })
      );
      sprite.scale.set(3.2, 3.2, 1);
      sg.add(sprite);
      sg.userData.sprite = sprite;

      // Subtle halo behind stone so facets stay crystal clear
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: createGlowSpriteTexture('#ffffff', el.color, 'rgba(0,0,0,0)'),
          transparent: true,
          blending: THREE.AdditiveBlending,
          opacity: 0.25,
          depthWrite: false
        })
      );
      halo.scale.set(4.1, 4.1, 1);
      sg.add(halo);

      // Orbiting element-specific mini particles around EACH stone even in Act 2!
      const orbitGroup = new THREE.Group();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        let obj;
        if (id === 'kim') {
          obj = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), new THREE.MeshStandardMaterial({ color: 0xf5c542, metalness: 0.9, roughness: 0.2 }));
          obj.scale.set(0.5, 1.8, 0.5);
        } else if (id === 'moc') {
          obj = new THREE.Sprite(new THREE.SpriteMaterial({ map: leafTex, transparent: true, depthWrite: false }));
          obj.scale.set(0.52, 0.52, 1);
        } else if (id === 'thuy') {
          obj = new THREE.Sprite(new THREE.SpriteMaterial({ map: dropletTex, transparent: true, depthWrite: false }));
          obj.scale.set(0.38, 0.38, 1);
        } else if (id === 'hoa') {
          obj = new THREE.Sprite(new THREE.SpriteMaterial({ map: firePuffTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
          obj.scale.set(0.65, 0.65, 1);
        } else {
          obj = new THREE.Mesh(new THREE.DodecahedronGeometry(0.16, 0), new THREE.MeshStandardMaterial({ color: 0xa66a38, roughness: 0.82 }));
        }
        obj.position.set(Math.cos(a) * 1.45, Math.sin(a) * 1.2, (k % 2 - 0.5) * 0.6);
        orbitGroup.add(obj);
      }
      sg.add(orbitGroup);
      sg.userData.orbitGroup = orbitGroup;

      this.stonesStageGroup.add(sg);
      this.stoneGroups.push(sg);

      // ====== BUILD BESPOKE ELEMENTAL ATTACK STREAM FOR THIS ELEMENT ======
      const streamRoot = new THREE.Group();
      streamRoot.visible = false;

      // 1) Custom GLSL Elemental Shader Conduit (length 1 along +Z, scaled to exact distance!)
      const streamMat = createElementalStreamMaterial(i, el.colorHex);
      const conduitGeo = new THREE.CylinderGeometry(0.24, 0.48, 1, 20, 28, true);
      conduitGeo.translate(0, 0.5, 0);
      conduitGeo.rotateX(Math.PI / 2);
      const conduitMesh = new THREE.Mesh(conduitGeo, streamMat);
      streamRoot.add(conduitMesh);

      // 2) Element-Specific 3D Geometry & Flowing Particles traveling along +Z (0..1)!
      const riders = [];

      if (id === 'kim') {
        // KIM: Razor-sharp golden obsidian stone blades & spinning metal shards!
        const bladeMat = new THREE.MeshStandardMaterial({ color: 0xf5c542, emissive: 0xd99b26, emissiveIntensity: 0.85, metalness: 0.92, roughness: 0.18 });
        const darkRockMat = new THREE.MeshStandardMaterial({ color: 0x2e2a25, roughness: 0.5, metalness: 0.4 });
        for (let m = 0; m < 18; m++) {
          const isBlade = m % 2 === 0;
          const mesh = isBlade
            ? new THREE.Mesh(new THREE.ConeGeometry(0.14, 1.1, 4), bladeMat)
            : new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), darkRockMat);
          if (isBlade) mesh.rotation.x = Math.PI / 2;
          streamRoot.add(mesh);
          riders.push({ mesh, phase: m / 18, rad: 0.35 + (m % 3) * 0.25, spin: 5.5, speed: 1.65 });
        }
      } else if (id === 'moc') {
        // MOC: Two living helical 3D vines twisting forward + 24 swirling lush emerald leaves!
        const vineMat = new THREE.MeshStandardMaterial({ color: 0x228b3b, emissive: 0x166534, emissiveIntensity: 0.55, roughness: 0.65 });
        for (let v = 0; v < 2; v++) {
          const pts = [];
          for (let s = 0; s <= 24; s++) {
            const u = s / 24;
            const ang = u * Math.PI * 6 + v * Math.PI;
            const r = 0.35 + Math.sin(u * Math.PI) * 0.35;
            pts.push(new THREE.Vector3(Math.cos(ang) * r, Math.sin(ang) * r, u));
          }
          const vine = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.055, 6, false), vineMat);
          streamRoot.add(vine);
        }
        // 24 real alpha-textured green leaves & blossom clusters swirling along the vine stream!
        for (let l = 0; l < 24; l++) {
          const sp = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: l % 4 === 0 ? leafClusterTex : leafTex, transparent: true, depthWrite: false })
          );
          const sc = l % 4 === 0 ? 0.95 : 0.58;
          sp.scale.set(sc, sc, 1);
          streamRoot.add(sp);
          riders.push({ mesh: sp, phase: l / 24, rad: 0.45 + (l % 4) * 0.22, spin: 3.8, speed: 1.25, isSprite: true });
        }
      } else if (id === 'thuy') {
        // THUY: Spiraling translucent sapphire water-wave ribbons + 26 glistening water droplets & foam spray!
        const waveRibbonMat = new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 0.7,
          roughness: 0.12,
          metalness: 0.2,
          transparent: true,
          opacity: 0.78
        });
        for (let w = 0; w < 2; w++) {
          const pts = [];
          for (let s = 0; s <= 28; s++) {
            const u = s / 28;
            const ang = u * Math.PI * 5 + w * Math.PI;
            const r = 0.42 + Math.sin(u * Math.PI) * 0.38;
            pts.push(new THREE.Vector3(Math.cos(ang) * r, Math.sin(ang) * r, u));
          }
          const ribbon = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 44, 0.09, 8, false), waveRibbonMat);
          streamRoot.add(ribbon);
        }
        for (let d = 0; d < 26; d++) {
          const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dropletTex, transparent: true, depthWrite: false }));
          const sc = 0.35 + (d % 4) * 0.14;
          sp.scale.set(sc, sc, 1);
          streamRoot.add(sp);
          riders.push({ mesh: sp, phase: d / 26, rad: 0.42 + (d % 4) * 0.24, spin: 4.5, speed: 1.5, isSprite: true });
        }
      } else if (id === 'hoa') {
        // HOA: Roaring spiral flame ribbon + 26 billowing fire clouds & blazing volcanic embers!
        for (let f = 0; f < 26; f++) {
          const isCloud = f % 2 === 0;
          const sp = new THREE.Sprite(
            new THREE.SpriteMaterial({
              map: isCloud ? firePuffTex : glowWhite,
              color: isCloud ? 0xffffff : 0xff7b29,
              transparent: true,
              blending: THREE.AdditiveBlending,
              opacity: isCloud ? 0.85 : 0.95,
              depthWrite: false
            })
          );
          const sc = isCloud ? 1.15 + (f % 3) * 0.35 : 0.36;
          sp.scale.set(sc, sc, 1);
          streamRoot.add(sp);
          riders.push({ mesh: sp, phase: f / 26, rad: 0.32 + (f % 4) * 0.22, spin: 6.2, speed: 1.85, isSprite: true });
        }
      } else {
        // THO: Tumbling brown canyon boulders + glowing tectonic rune rings + desert sandstorm clouds!
        const rockMat = new THREE.MeshStandardMaterial({ color: 0x8f5d34, roughness: 0.85, metalness: 0.1 });
        const runeRingMat = new THREE.MeshBasicMaterial({ color: 0xf5b864, transparent: true, opacity: 0.72 });
        for (let r = 0; r < 4; r++) {
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.04, 6, 8), runeRingMat);
          ring.position.z = (r + 1) * 0.2;
          streamRoot.add(ring);
        }
        for (let k = 0; k < 20; k++) {
          const isSand = k % 2 === 0;
          const obj = isSand
            ? new THREE.Sprite(new THREE.SpriteMaterial({ map: sandPuffTex, transparent: true, opacity: 0.68, depthWrite: false }))
            : new THREE.Mesh(new THREE.DodecahedronGeometry(0.24 + (k % 3) * 0.08, 0), rockMat);
          if (isSand) obj.scale.set(1.3, 1.3, 1);
          streamRoot.add(obj);
          riders.push({ mesh: obj, phase: k / 20, rad: 0.45 + (k % 3) * 0.26, spin: 3.4, speed: 1.3, isSprite: isSand });
        }
      }

      this.stonesStageGroup.add(streamRoot);
      this.elementalStreams.push({ root: streamRoot, mat: streamMat, riders, id });
    });

    // Controlled Shockwave Sphere + Impact Glow
    this.shockwaveSphere = new THREE.Mesh(
      new THREE.SphereGeometry(1, 32, 24),
      new THREE.MeshBasicMaterial({
        color: 0xfff5d6,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    this.stonesStageGroup.add(this.shockwaveSphere);

    this.clashFlashSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowWhite,
        transparent: true,
        blending: THREE.AdditiveBlending,
        opacity: 0,
        depthWrite: false
      })
    );
    this.clashFlashSprite.scale.set(14, 14, 1);
    this.stonesStageGroup.add(this.clashFlashSprite);

    this.scene.add(this.stonesStageGroup);

    // ====== GROUP 3: REALISTIC 3D WORLD CONTINENT WITH ANIMATED GLSL OCEAN & DRIFTING CLOUDS (ACT 4) ======
    this.worldGroup = new THREE.Group();
    this.worldGroup.visible = false;

    this.continentOceanMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vec2 p = (vUv - 0.5) * 28.0;
          float r = length(p);
          float w = sin(p.x * 1.4 + uTime * 1.8) * cos(p.y * 1.3 - uTime * 1.4) * 0.5 + 0.5;
          float w2 = sin((p.x + p.y) * 2.3 - uTime * 2.4) * 0.5 + 0.5;
          float caust = pow(w * 0.55 + w2 * 0.45, 2.2);
          vec3 col = mix(vec3(0.04, 0.24, 0.48), vec3(0.16, 0.56, 0.78), caust * 0.6 + 0.2);
          col += vec3(0.75, 0.94, 1.0) * smoothstep(0.82, 0.98, caust) * 0.45;
          float edgeFade = smoothstep(14.0, 9.5, r);
          gl_FragColor = vec4(col, edgeFade);
        }
      `,
      transparent: true
    });
    const ocean = new THREE.Mesh(new THREE.CircleGeometry(42, 72), this.continentOceanMat);
    ocean.rotation.x = -Math.PI / 2;
    this.worldGroup.add(ocean);

    const landGeo = new THREE.PlaneGeometry(34, 32, 84, 84);
    landGeo.rotateX(-Math.PI / 2);
    const lPos = landGeo.attributes.position;
    const lCol = new Float32Array(lPos.count * 3);
    const tmpC = new THREE.Color();

    for (let i = 0; i < lPos.count; i++) {
      const x = lPos.getX(i);
      const z = lPos.getZ(i);
      const dist = Math.hypot(x * 0.92, z);
      const coast = 13.5 + Math.sin(Math.atan2(z, x) * 5) * 2.4 + Math.cos(Math.atan2(z, x) * 11) * 0.65;
      let y = -0.8;
      if (dist < coast) {
        const edge = Math.min(1, (coast - dist) / 3.8);
        y = edge * (0.68 + Math.sin(x * 0.35) * 0.32 + Math.cos(z * 0.35) * 0.32 + Math.sin(x * 0.9 + z * 0.7) * 0.14);
        if (z < -6) y += edge * 1.65 * Math.abs(Math.sin(x * 0.55));
      }
      if (x < -9.5 && z < 3 && z > -8) {
        const dIsle = Math.hypot(x + 12.8, z + 3.2);
        y = dIsle < 2.2 ? (1 - dIsle / 2.2) * 1.05 : -0.9;
      }
      lPos.setY(i, y);

      if (y < 0.05) tmpC.setHex(0x165e94);
      else if (z < -6.5) tmpC.setHex(0x787266);
      else if (x > 5.5 && z < 4) tmpC.setHex(0x2d8a47);
      else if (x > 2 && z >= 4) tmpC.setHex(0x422520);
      else if (x <= 2 && z >= 4) tmpC.setHex(0xcfa05e);
      else tmpC.setHex(0x8bb86e);
      lCol[i * 3] = tmpC.r;
      lCol[i * 3 + 1] = tmpC.g;
      lCol[i * 3 + 2] = tmpC.b;
    }
    landGeo.setAttribute('color', new THREE.BufferAttribute(lCol, 3));
    landGeo.computeVertexNormals();
    this.worldGroup.add(new THREE.Mesh(landGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78 })));

    // 5 Rich Sculpted Miniature Landmarks (No plain low-poly balls!)
    const stonePeakMat = new THREE.MeshStandardMaterial({ color: 0x625c52, roughness: 0.58, metalness: 0.22 });
    const goldCrystalMat = new THREE.MeshStandardMaterial({ color: 0xf5c542, emissive: 0xd99b26, emissiveIntensity: 1.0, metalness: 0.9, roughness: 0.18 });
    const motherPeak = new THREE.Group();
    motherPeak.position.set(0, 0.8, -11.5);
    motherPeak.add(new THREE.Mesh(new THREE.ConeGeometry(2.2, 4.6, 8), stonePeakMat));
    [-1.4, 1.3].forEach((ox, idx) => {
      const sub = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.8 + idx * 0.4, 7), stonePeakMat);
      sub.position.set(ox, -0.8, 0.5);
      motherPeak.add(sub);
    });
    const peakCrown = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 1), goldCrystalMat);
    peakCrown.scale.set(0.8, 1.8, 0.8);
    peakCrown.position.y = 2.7;
    motherPeak.add(peakCrown);
    this.worldGroup.add(motherPeak);

    // Painterly World Tree with Layered Leaf Cluster Canopy!
    const wtGroup = new THREE.Group();
    wtGroup.position.set(12.2, 0.8, -2.5);
    const wtTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.82, 3.0, 12), new THREE.MeshStandardMaterial({ color: 0x6b4b32, roughness: 0.82 }));
    wtTrunk.position.y = 1.4;
    wtGroup.add(wtTrunk);
    const wtLeafMat = new THREE.MeshBasicMaterial({ map: leafClusterTex, alphaTest: 0.28, side: THREE.DoubleSide, transparent: true });
    for (let c = 0; c < 10; c++) {
      const a = (c / 10) * Math.PI * 2;
      const card = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), wtLeafMat);
      card.position.set(Math.cos(a) * 1.1, 3.2 + (c % 3) * 0.45, Math.sin(a) * 1.1);
      card.rotation.set(0.3, a, 0);
      wtGroup.add(card);
    }
    this.worldGroup.add(wtGroup);

    const volcMat = new THREE.MeshStandardMaterial({ color: 0x2b1916, roughness: 0.85 });
    const lavaMat = new THREE.MeshBasicMaterial({ color: 0xff5a1f });
    const centerVolc = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 1.75, 3.2, 12), volcMat);
    centerVolc.position.set(7.6, 1.6, 10.2);
    const centerLava = new THREE.Mesh(new THREE.CircleGeometry(0.62, 14), lavaMat);
    centerLava.rotation.x = -Math.PI / 2;
    centerLava.position.set(7.6, 3.22, 10.2);
    this.worldGroup.add(centerVolc, centerLava);
    for (let v = 0; v < 5; v++) {
      const va = (v / 5) * Math.PI * 2;
      const sv = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 1.0, 1.9, 10), volcMat);
      sv.position.set(7.6 + Math.cos(va) * 2.5, 0.95, 10.2 + Math.sin(va) * 2.5);
      this.worldGroup.add(sv);
    }

    const oasisPool = new THREE.Mesh(new THREE.CircleGeometry(1.8, 24), new THREE.MeshBasicMaterial({ color: 0x2dd4bf }));
    oasisPool.rotation.x = -Math.PI / 2;
    oasisPool.position.set(-8.2, 0.88, 9.6);
    const sandPyr = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.4, 4), new THREE.MeshStandardMaterial({ color: 0xc28a46, roughness: 0.72 }));
    sandPyr.rotation.y = Math.PI / 4;
    sandPyr.position.set(-6.4, 1.8, 8.2);
    this.worldGroup.add(oasisPool, sandPyr);

    const gateRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.6, 0.14, 12, 36),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x2998ff, emissiveIntensity: 1.2 })
    );
    gateRing.position.set(-12.8, 1.7, -3.2);
    this.worldGroup.add(gateRing);

    // Soft Drifting Aerial Clouds above the 3D Continent for true cinematic depth!
    const cloudTex = createSmokePuffTexture('rgba(255,252,244,0.45)', 'rgba(255,252,244,0)');
    this.continentClouds = [];
    for (let cl = 0; cl < 12; cl++) {
      const cSp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0.42, depthWrite: false }));
      const a = (cl / 12) * Math.PI * 2;
      const r = 6 + (cl % 3) * 5.2;
      cSp.position.set(Math.cos(a) * r, 5.6 + (cl % 3) * 1.1, Math.sin(a) * r);
      cSp.scale.set(7.5, 4.2, 1);
      this.worldGroup.add(cSp);
      this.continentClouds.push({ sp: cSp, a, r });
    }

    REALM_3D_TARGETS.forEach((target) => {
      const el = ELEMENTS[target.id];
      const mid = target.pos.clone().multiplyScalar(0.5);
      mid.y = 9.5;
      const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 2.2, 0), mid, target.pos]);
      const trail = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 36, 0.1, 8, false),
        new THREE.MeshBasicMaterial({ color: el.colorHex, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending })
      );
      trail.visible = false;
      this.worldGroup.add(trail);

      const impactRing = new THREE.Mesh(
        new THREE.RingGeometry(0.8, 1.25, 32),
        new THREE.MeshBasicMaterial({ color: el.colorHex, transparent: true, opacity: 0.85, side: THREE.DoubleSide })
      );
      impactRing.rotation.x = -Math.PI / 2;
      impactRing.position.set(target.pos.x, target.pos.y + 0.1, target.pos.z);
      impactRing.visible = false;
      this.worldGroup.add(impactRing);

      this.worldComets.push({ target, curve, trail, impactRing });
    });

    this.scene.add(this.worldGroup);

    // ====== GROUP 4: MONUMENTAL 106m GRAND ROYAL PALACE OF LUMINARIA FOR ACT 5 ======
    this.capitalGroup = new THREE.Group();
    const { palace, sunRings } = buildLightThroneSanctuary();
    this.palaceRings = sunRings;
    this.capitalGroup.add(palace);
    const capitalBase = new THREE.Mesh(
      new THREE.CylinderGeometry(96, 102, 0.8, 64),
      new THREE.MeshStandardMaterial({ color: 0xd9cfbd, roughness: 0.48 })
    );
    capitalBase.position.y = -0.4;
    this.capitalGroup.add(capitalBase);
    // Sunlit cloud sea softly hugging the floating Acropolis horizon!
    const dawnCloudTex = createSmokePuffTexture('rgba(255,244,218,0.45)', 'rgba(255,244,218,0)');
    for (let c = 0; c < 14; c++) {
      const a = (c / 14) * Math.PI * 2;
      const cl = new THREE.Sprite(new THREE.SpriteMaterial({ map: dawnCloudTex, transparent: true, opacity: 0.55, depthWrite: false }));
      cl.position.set(Math.cos(a) * 86, 4 + (c % 3) * 5, Math.sin(a) * 86);
      cl.scale.set(42, 22, 1);
      this.capitalGroup.add(cl);
    }
    this.capitalGroup.visible = false;
    this.scene.add(this.capitalGroup);

    // Stardust
    const pCount = 260;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 70;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 45;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 70;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    this.starParticles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ map: glowWhite, color: 0xffe8a3, size: 0.16, transparent: true, depthWrite: false, opacity: 0.65, blending: THREE.AdditiveBlending })
    );
    this.scene.add(this.starParticles);
  }

  _updateLightningBolts(t) {
    for (let b = 0; b < this.darkLightningBolts.length; b++) {
      const bolt = this.darkLightningBolts[b];
      const flicker = Math.sin(t * 22 + bolt.phase * 7) > 0.35;
      bolt.line.visible = flicker;
      if (!flicker) continue;

      const posAttr = bolt.line.geometry.attributes.position;
      const baseAng = (b / this.darkLightningBolts.length) * Math.PI * 2 + Math.floor(t * 9 + b) * 0.6;
      for (let s = 0; s < 9; s++) {
        const u = s / 8;
        const dist = 1.8 + u * 8.2;
        const jitter = (s === 0 ? 0 : (Math.sin(t * 40 + s * 13 + b) * 0.95));
        const perp = baseAng + Math.PI / 2;
        posAttr.setXYZ(
          s,
          Math.cos(baseAng) * dist + Math.cos(perp) * jitter,
          Math.sin(baseAng) * dist * 0.85 + Math.sin(perp) * jitter,
          Math.cos(s * 3 + t * 15) * 0.8
        );
      }
      posAttr.needsUpdate = true;
    }
  }

  _buildTimeline() {
    this.dotsEl.innerHTML = '';
    INTRO_ACTS.forEach((act, idx) => {
      const btn = document.createElement('button');
      btn.className = 'act-dot';
      btn.innerHTML = `<span class="dot-pip"></span><span class="dot-name">${idx + 1}. ${act.title.split(' ').slice(0, 2).join(' ')}</span>`;
      btn.addEventListener('click', () => {
        soundEngine.playUIClick();
        this.elapsed = this.actStarts[idx] + 0.05;
        this._syncAct(true);
      });
      this.dotsEl.appendChild(btn);
    });
  }

  _bindEvents() {
    const { signal } = this.listeners;
    window.addEventListener('resize', () => this.resize(), { signal });
    this.canvas.addEventListener('webglcontextlost', () => {
      if (!this.running) return;
      this.stop();
      this.onComplete();
    }, { signal });

    this.btnPause.addEventListener('click', () => {
      soundEngine.playUIClick();
      this.paused = !this.paused;
      this.btnPause.textContent = this.paused ? 'Tiếp tục ▶' : 'Tạm dừng';
      if (!this.paused) this.lastTime = performance.now();
    }, { signal });

    this.btnMute.addEventListener('click', () => {
      const muted = soundEngine.toggleMute();
      this.btnMute.textContent = muted ? 'Âm thanh: Tắt' : 'Âm thanh: Bật';
    }, { signal });

    this.btnSkip.addEventListener('click', () => {
      soundEngine.playUIClick();
      this.stop();
      this.onComplete();
    }, { signal });

    this.trackEl.addEventListener('click', (e) => {
      const rect = this.trackEl.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(0.995, (e.clientX - rect.left) / rect.width));
      this.elapsed = ratio * this.totalDuration;
      this._syncAct(true);
    }, { signal });
  }

  dispose() {
    this.listeners.abort();
    this.dotsEl.replaceChildren();
    this.villainsOverlay.replaceChildren();
    this.realmCardsEl.replaceChildren();
    releaseObject(this.scene);
    this.environment?.dispose();
    for (const pass of this.composer?.passes || []) pass.dispose();
    this.composer?.dispose();
    this.renderer.dispose();
    if (!this.renderer.getContext().isContextLost()) this.renderer.forceContextLoss();
    // A replay gets a fresh WebGL context.
    this.canvas.replaceWith(this.canvas.cloneNode(false));
  }

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setDrawingBufferSize(w, h, pixelRatio(compactDevice ? 'low' : 'medium'));
    Object.assign(this.canvas.style, { width: w + 'px', height: h + 'px' });
    this.composer?.setSize(w, h);
  }

  start() {
    this.resize();
    this.elapsed = 0;
    this.currentActIdx = -1;
    this.paused = false;
    this.btnPause.textContent = 'Tạm dừng';
    this.btnMute.textContent = soundEngine.muted ? 'Âm thanh: Tắt' : 'Âm thanh: Bật';
    this.running = true;
    this.lastTime = performance.now();
    soundEngine.startAmbience('intro');
    this._syncAct(true);
    this._loop(this.lastTime);
  }

  stop() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.stonesOverlay.classList.add('hidden');
    this.villainsOverlay.classList.add('hidden');
    this.realmCardsEl.classList.add('hidden');
  }

  _getActState() {
    let idx = INTRO_ACTS.length - 1;
    for (let i = 0; i < INTRO_ACTS.length; i++) {
      if (this.elapsed < this.actStarts[i] + INTRO_ACTS[i].duration) {
        idx = i;
        break;
      }
    }
    const act = INTRO_ACTS[idx];
    const localT = Math.max(0, this.elapsed - this.actStarts[idx]);
    const progress = Math.min(1, localT / act.duration);
    return { idx, act, localT, progress };
  }

  _syncAct(forceSound = false) {
    const { idx, act } = this._getActState();
    if (idx !== this.currentActIdx) {
      this.currentActIdx = idx;
      this.badgeEl.textContent = act.chapter;
      this.titleEl.textContent = act.title;
      this.subEl.textContent = act.subtitle;

      this.titleEl.classList.remove('fade-in');
      this.subEl.classList.remove('fade-in');
      void this.titleEl.offsetWidth;
      this.titleEl.classList.add('fade-in');
      this.subEl.classList.add('fade-in');

      const dots = this.dotsEl.querySelectorAll('.act-dot');
      dots.forEach((d, i) => {
        d.classList.toggle('active', i === idx);
        d.classList.toggle('done', i < idx);
      });

      this.stonesOverlay.classList.add('hidden');

      if (act.id === 'chaos') {
        this._populateVillainsShowcase('all');
        this.villainsOverlay.classList.remove('hidden');
      } else if (act.id === 'awakening') {
        this._populateVillainsShowcase('boss');
        this.villainsOverlay.classList.remove('hidden');
      } else {
        this.villainsOverlay.classList.add('hidden');
      }

      this.realmCardsEl.classList.toggle('hidden', act.id !== 'scatter');
      if (act.id === 'scatter') {
        this._populateRealmCards();
      }

      if (forceSound || this.running) {
        soundEngine.playIntroCue(act.id);
      }
    }
  }

  _populateVillainsShowcase(mode = 'all') {
    if (mode === 'boss') {
      const boss = DARK_VILLAINS[5];
      this.villainsOverlay.innerHTML = `
        <div class="villain-mist-boss" style="--c:${boss.color}">
          <img src="${boss.art}" alt="${boss.name}" />
          <div class="villain-mist-title">
            <span>${boss.icon} ${boss.name.toUpperCase()}</span>
            <small>${boss.power}</small>
          </div>
        </div>
      `;
      return;
    }

    // Feathered cinematic dark-mist anime trailer mural (ZERO boxy UI cards!)
    const displayOrder = [DARK_VILLAINS[0], DARK_VILLAINS[1], DARK_VILLAINS[5], DARK_VILLAINS[2], DARK_VILLAINS[3], DARK_VILLAINS[4]];
    this.villainsOverlay.innerHTML = `
      <div class="villain-mural-stage">
        ${displayOrder.map((v, idx) => `
          <div class="villain-mist-panel ${v.id === 'supreme_overlord' ? 'overlord' : ''}" style="--c:${v.color}; animation-delay:${idx * 0.16}s">
            <img src="${v.art}" alt="${v.name}" />
            <div class="v-mist-label">
              <strong>${v.icon} ${v.name}</strong>
              <span>${v.colorName}</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  _populateRealmCards() {
    this.realmCardsEl.innerHTML = REALM_3D_TARGETS.map((n, i) => {
      const elem = ELEMENTS[n.id];
      return `
        <div class="realm-pin" data-idx="${i}" style="--c:${elem.color}">
          <div class="realm-pin-dot"></div>
          <div class="realm-pin-card">
            <strong>${n.label}</strong>
            <em class="realm-en-name">${n.en}</em>
            <span>${n.sub}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  _loop(now) {
    if (!this.running) return;
    this.rafId = requestAnimationFrame((t) => this._loop(t));

    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    if (!this.paused) {
      this.elapsed += dt;
      if (this.elapsed >= this.totalDuration) {
        this.stop();
        this.onComplete();
        return;
      }
      this._syncAct(false);
    }

    this.fillEl.style.width = `${(this.elapsed / this.totalDuration) * 100}%`;
    this._update3DScene(now / 1000, dt);
    if (this.composer) this.composer.render();
    else this.renderer.render(this.scene, this.camera);
  }

  _update3DScene(t, dt) {
    const { act, progress } = this._getActState();
    this.skyMat.uniforms.uTime.value = t;
    this.abyssVortexMat.uniforms.uTime.value = t;
    this.starParticles.rotation.y = t * 0.03;

    this.darkGroup.visible = act.id === 'chaos' || act.id === 'clash' || act.id === 'awakening';
    this.stonesStageGroup.visible = act.id === 'stones' || act.id === 'clash' || act.id === 'scatter' || act.id === 'awakening';
    this.worldGroup.visible = act.id === 'scatter';
    this.capitalGroup.visible = act.id === 'capital';
    this.sacredRing.visible = act.id === 'stones';
    this.shockwaveSphere.material.opacity = 0;
    this.clashFlashSprite.material.opacity = 0;
    this.bossApparition.material.uniforms.uOpacity.value = 0;
    this.bossApparition.material.uniforms.uDissolve.value = 0;

    this.elementalStreams.forEach((s) => {
      s.root.visible = false;
      s.mat.uniforms.uTime.value = t;
    });

    // Spin each stone's bespoke orbiting elemental particles (shards, leaves, droplets, flames, rocks!)
    this.stoneGroups.forEach((sg, i) => {
      if (sg.userData.orbitGroup) {
        sg.userData.orbitGroup.rotation.y = t * 1.45 + i;
        sg.userData.orbitGroup.rotation.z = Math.sin(t * 0.9 + i) * 0.35;
      }
    });

    if (this.darkGroup.visible) {
      this.abyssVortexMesh.lookAt(this.camera.position);
      this.bossApparition.lookAt(this.camera.position);
      this._updateLightningBolts(t);
      for (const sm of this.darkSmokeLayers) {
        const a = sm.ang + t * sm.speed;
        sm.sprite.position.x = Math.cos(a) * sm.dist;
        sm.sprite.position.y = Math.sin(a) * sm.dist * 0.8;
      }
    }

    if (act.id === 'chaos') {
      // ACT 1: Abyssal Volumetric Vortex Storm + Crackling Dark Lightning behind the Mist-Blended 6 Villains!
      this.skyMat.uniforms.uDarkness.value = 1.0;
      this.skyMat.uniforms.uGolden.value = 0.0;
      if (this.bloomPass) this.bloomPass.strength = 0.36;
      this.abyssVortexMat.uniforms.uPower.value = 0.95;
      this.abyssVortexMat.uniforms.uShatter.value = 0.0;

      this.darkGroup.position.set(0, 0.5, -5);
      this.darkGroup.scale.setScalar(1.0 + progress * 0.25);

      this.camera.position.set(Math.sin(t * 0.35) * 3.5, 1.5, 18 - progress * 3.5);
      this.camera.lookAt(0, 0.5, -4);
    } else if (act.id === 'stones') {
      // ACT 2: 5 REAL Elemental Stones descend surrounded by their OWN element particles (shards/leaves/droplets/flames/rocks)!
      this.skyMat.uniforms.uDarkness.value = 0.25;
      this.skyMat.uniforms.uGolden.value = 0.0;
      if (this.bloomPass) this.bloomPass.strength = 0.30;

      this.sacredRing.rotation.z = t * 0.28;
      this.sacredRing.position.set(0, 0.6, -2);

      this.stoneGroups.forEach((sg, i) => {
        const entry = Math.min(1, Math.max(0, (progress - i * 0.09) / 0.35));
        const ease = 1 - Math.pow(1 - entry, 3);
        const targetX = (i - 2) * 3.85;
        const targetY = 0.8 + Math.sin(t * 2.1 + i * 1.1) * 0.35 + (1 - ease) * 11;
        const targetZ = Math.abs(i - 2) * -1.1;
        sg.position.set(targetX, targetY, targetZ);
        sg.scale.setScalar(0.3 + ease * 0.95);
      });

      this.camera.position.set(Math.sin(t * 0.35) * 3.0, 1.8, 16.5 - progress * 1.8);
      this.camera.lookAt(0, 0.7, 0);
    } else if (act.id === 'clash') {
      // ACT 3: 5 BESPOKE ELEMENTAL STREAMS (Metal Blades, Wood Vines & Leaves, Water Waves & Droplets, Fire Roar, Earth Boulders & Sand)
      // slamming straight into the Dark Vortex & dissolving the Supreme Overlord apparition!
      this.skyMat.uniforms.uDarkness.value = Math.max(0.12, 1.0 - Math.max(0, progress - 0.58) * 2.1);
      this.skyMat.uniforms.uGolden.value = Math.max(0, (progress - 0.62) * 0.82);
      if (this.bloomPass) this.bloomPass.strength = 0.44;

      const darkTarget = new THREE.Vector3(0, 0.8, -5.5);
      const shrink = Math.max(0.12, 1.0 - Math.max(0, progress - 0.50) * 1.65);
      this.darkGroup.position.copy(darkTarget);
      this.darkGroup.scale.setScalar(shrink);
      this.abyssVortexMat.uniforms.uPower.value = Math.max(0.08, 1.0 - Math.max(0, progress - 0.62) * 2.4);
      this.abyssVortexMat.uniforms.uShatter.value = Math.min(1, Math.max(0, (progress - 0.25) * 1.8));

      // Show the Supreme Overlord emerging from the vortex and cracking/dissolving under the 5 elemental streams!
      this.bossApparition.material.uniforms.uOpacity.value = Math.max(0, 0.88 * (1 - Math.max(0, progress - 0.65) * 2.8));
      this.bossApparition.material.uniforms.uDissolve.value = Math.min(0.98, Math.max(0, (progress - 0.42) * 1.85));

      const beamStrength = Math.min(1, progress * 3.0) * (progress > 0.82 ? Math.max(0, 1 - (progress - 0.82) * 5.2) : 1);
      const reach = Math.min(1, progress * 3.4);

      this.stoneGroups.forEach((sg, i) => {
        const ang = (i / 5) * Math.PI * 2 - Math.PI / 2 + t * 0.32;
        const rad = 7.6 - Math.min(1, progress) * 1.1;
        const pos = new THREE.Vector3(Math.cos(ang) * rad, Math.sin(ang) * rad * 0.68 + 0.9, 5.2);
        sg.position.copy(pos);
        sg.scale.setScalar(1.02);

        const st = this.elementalStreams[i];
        st.root.visible = beamStrength > 0.02;
        st.root.position.copy(pos);
        st.root.lookAt(darkTarget);
        const dist = pos.distanceTo(darkTarget) * reach;
        st.root.scale.set(1, 1, Math.max(0.1, dist));
        st.mat.uniforms.uIntensity.value = beamStrength;

        // Animate bespoke 3D elemental riders flowing rapidly along each stream (z in 0..1)!
        for (const r of st.riders) {
          const u = (t * r.speed + r.phase) % 1.0;
          const swirlA = u * Math.PI * 6 + t * r.spin + r.phase * 12;
          const spread = r.rad * (0.35 + Math.sin(u * Math.PI) * 0.95);
          r.mesh.position.set(Math.cos(swirlA) * spread, Math.sin(swirlA) * spread, u);
          if (!r.isSprite) {
            r.mesh.rotation.z = swirlA;
            r.mesh.rotation.y += dt * 5;
          }
          // Counter-scale Z so riders keep crisp aspect ratio even when parent beam stretches in Z!
          const invZ = 1 / Math.max(1, dist);
          if (r.isSprite) {
            // Sprites are screen-aligned, just modulate subtle pulse
          } else {
            r.mesh.scale.z = invZ * 1.25;
          }
        }
      });

      if (progress > 0.48) {
        const wp = (progress - 0.48) / 0.52;
        this.shockwaveSphere.position.copy(darkTarget);
        this.shockwaveSphere.scale.setScalar(1 + wp * 24);
        this.shockwaveSphere.material.opacity = Math.max(0, 0.28 * (1 - wp));

        this.clashFlashSprite.position.copy(darkTarget);
        this.clashFlashSprite.scale.setScalar(7 + Math.sin(wp * Math.PI) * 14);
        this.clashFlashSprite.material.opacity = Math.max(0, Math.sin(wp * Math.PI) * 0.36);
      }

      const shake = progress > 0.36 && progress < 0.72 ? 0.24 : 0;
      this.camera.position.set(
        Math.sin(progress * 1.25 - 0.55) * 14.5 + (Math.random() - 0.5) * shake,
        3.2 + (Math.random() - 0.5) * shake,
        16.2 - progress * 2.0
      );
      this.camera.lookAt(0, 0.8, -1.8);
    } else if (act.id === 'scatter') {
      // ACT 4: 5 REAL Elemental Stones streak across the 3D Continent to birth the 5 Bilingual Kingdoms!
      this.skyMat.uniforms.uDarkness.value = 0.0;
      this.skyMat.uniforms.uGolden.value = 0.38;
      if (this.bloomPass) this.bloomPass.strength = 0.24;

      if (this.continentOceanMat) this.continentOceanMat.uniforms.uTime.value = t;
      if (this.continentClouds) {
        for (const cl of this.continentClouds) {
          const ang = cl.a + t * 0.04;
          cl.sp.position.x = Math.cos(ang) * cl.r;
          cl.sp.position.z = Math.sin(ang) * cl.r;
        }
      }
      const camAng = -0.35 + progress * 0.65;
      this.camera.position.set(Math.sin(camAng) * 26, 21.5 - progress * 3.0, Math.cos(camAng) * 26);
      this.camera.lookAt(0, 0.5, 0.5);

      const pins = this.realmCardsEl.querySelectorAll('.realm-pin');

      this.worldComets.forEach((wc, i) => {
        const sg = this.stoneGroups[i];
        const startP = i * 0.14;
        const flight = Math.max(0, Math.min(1, (progress - startP) / 0.26));

        if (flight <= 0) {
          sg.position.set(0, 2.2, 0);
          sg.scale.setScalar(0.5);
          wc.trail.visible = false;
          wc.impactRing.visible = false;
          pins[i]?.classList.remove('revealed');
          return;
        }

        const curPos = wc.curve.getPoint(flight);
        sg.position.copy(curPos);
        sg.position.y += flight >= 0.98 ? 1.8 + Math.sin(t * 2.5 + i) * 0.35 : 0;
        sg.scale.setScalar(0.88);
        wc.trail.visible = true;

        if (flight >= 0.96) {
          wc.impactRing.visible = true;
          const pulse = 1.0 + 0.35 * Math.sin(t * 4.0 + i);
          wc.impactRing.scale.set(pulse, pulse, 1);

          const proj = wc.target.pos.clone();
          proj.y += 3.0;
          proj.project(this.camera);
          const sx = (proj.x * 0.5 + 0.5) * window.innerWidth;
          const sy = (-proj.y * 0.5 + 0.5) * window.innerHeight;
          const pin = pins[i];
          if (pin) {
            pin.style.left = `${Math.max(120, Math.min(window.innerWidth - 120, sx))}px`;
            pin.style.top = `${Math.max(105, Math.min(window.innerHeight - 210, sy))}px`;
            pin.classList.add('revealed');
          }
        } else {
          wc.impactRing.visible = false;
          pins[i]?.classList.remove('revealed');
        }
      });
    } else if (act.id === 'capital') {
      // ACT 5: REAL 3D Fly-In through Luminaria Sanctum & the Sculpted 6-Winged Golden Throne!
      this.skyMat.uniforms.uDarkness.value = 0.0;
      this.skyMat.uniforms.uGolden.value = 0.85;
      if (this.bloomPass) this.bloomPass.strength = 0.22;

      if (this.palaceRings.length >= 4) {
        this.palaceRings[0].rotation.z = t * 0.45;
        this.palaceRings[1].rotation.y = t * 0.35;
        this.palaceRings[1].rotation.x = Math.sin(t * 0.5) * 0.25;
        this.palaceRings[2].rotation.y = -t * 0.52;
        this.palaceRings[3].rotation.y = t * 1.1;
      }

      // ACT 5: Sweeping Cinematic Aerial Fly-In across our Monumental 106m Grand Royal Palace -> Golden Throne!
      const ease = 1 - Math.pow(1 - progress, 2.2);
      const camX = Math.sin(progress * Math.PI * 0.6) * 32 * (1 - ease * 0.92);
      const camY = 42 * (1 - ease) + 9.2 * ease;
      const camZ = 92 * (1 - ease) + 14.5 * ease;
      this.camera.position.set(camX, camY, camZ);
      this.camera.lookAt(0, 20 * (1 - ease) + 7.8 * ease, -8.5);
    } else if (act.id === 'awakening') {
      // ACT 6: Distant dark vortex reopens while the 5 real stones ignite!
      this.skyMat.uniforms.uDarkness.value = 0.72;
      this.skyMat.uniforms.uGolden.value = 0.06;
      if (this.bloomPass) this.bloomPass.strength = 0.34;
      this.abyssVortexMat.uniforms.uPower.value = 0.85;
      this.abyssVortexMat.uniforms.uShatter.value = 0.0;

      this.darkGroup.position.set(0, 1.8, -14);
      this.darkGroup.scale.setScalar(0.85 + Math.sin(t * 2.5) * 0.06);

      this.stoneGroups.forEach((sg, i) => {
        const a = (i / 5) * Math.PI * 2 + t * 0.8;
        const r = 6.2 * (1 - progress * 0.32);
        sg.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.58 + 0.5, 4);
        sg.scale.setScalar(0.95 + progress * 0.35);
      });

      this.camera.position.set(0, 1.0, 16 - progress * 5.8);
      this.camera.lookAt(0, 0.8, 0);
    }
  }
}
