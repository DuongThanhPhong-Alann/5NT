import { summonGuardian } from './spiritGuardians.js';
import { sendPhoenix } from './firePhoenix.js';
import { burst, trail } from './magicEffects.js';
import { batchRigid, compactDevice, paintedCanvas } from '../graphics/sceneTools.js';
import * as THREE from 'three';
import { createLeafClusterTexture, createGlowSpriteTexture } from '../graphics/textures.js';

let cachedAssets = null;
function getVFXAssets() {
  if (cachedAssets) return cachedAssets;

  // Painterly emerald leaf sprite
  const lc = document.createElement('canvas');
  lc.width = lc.height = 128;
  const ltx = lc.getContext('2d');
  const lg = ltx.createLinearGradient(14, 64, 114, 64);
  lg.addColorStop(0, '#14532d');
  lg.addColorStop(0.5, '#4ade80');
  lg.addColorStop(1, '#ecfccb');
  ltx.fillStyle = lg;
  ltx.beginPath();
  ltx.moveTo(12, 64);
  ltx.quadraticCurveTo(64, 12, 116, 64);
  ltx.quadraticCurveTo(64, 116, 12, 64);
  ltx.closePath();
  ltx.fill();
  ltx.strokeStyle = 'rgba(236,253,245,0.75)';
  ltx.lineWidth = 3;
  ltx.beginPath();
  ltx.moveTo(22, 64);
  ltx.lineTo(104, 64);
  ltx.stroke();
  const leafTex = new THREE.CanvasTexture(lc);
  leafTex.colorSpace = THREE.SRGBColorSpace;

  // Crisp water droplet / sea-mist sprite
  const wc = document.createElement('canvas');
  wc.width = wc.height = 128;
  const wtx = wc.getContext('2d');
  const wg = wtx.createRadialGradient(54, 48, 4, 64, 64, 54);
  wg.addColorStop(0, 'rgba(255,255,255,0.98)');
  wg.addColorStop(0.38, 'rgba(125,211,252,0.88)');
  wg.addColorStop(0.75, 'rgba(14,165,233,0.35)');
  wg.addColorStop(1, 'rgba(14,116,204,0)');
  wtx.fillStyle = wg;
  wtx.beginPath();
  wtx.arc(64, 64, 54, 0, Math.PI * 2);
  wtx.fill();
  const dropletTex = new THREE.CanvasTexture(wc);
  dropletTex.colorSpace = THREE.SRGBColorSpace;

  // Ornate Arcane Magic Rune Circle Decal Texture (Replaces plain flat rings!)
  const makeRuneCircle = (hexStr) => {
    const { canvas: c, ctx } = paintedCanvas(512, 512);
    const rg = ctx.createRadialGradient(256, 256, 40, 256, 256, 250);
    rg.addColorStop(0, hexStr + '44');
    rg.addColorStop(0.65, hexStr + '22');
    rg.addColorStop(1, hexStr + '00');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = hexStr;
    ctx.shadowColor = hexStr;
    ctx.shadowBlur = 14;
    [232, 212, 148, 88].forEach((r, idx) => {
      ctx.lineWidth = idx === 0 ? 5 : 3;
      ctx.beginPath();
      ctx.arc(256, 256, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    // 8-point sacred arcane star
    ctx.lineWidth = 3.5;
    for (let s = 0; s < 2; s++) {
      ctx.beginPath();
      for (let i = 0; i <= 4; i++) {
        const a = (i / 4) * Math.PI * 2 + s * (Math.PI / 4);
        const x = 256 + Math.cos(a) * 212;
        const y = 256 + Math.sin(a) * 212;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    // Rune ticks along outer halo
    for (let t = 0; t < 24; t++) {
      const a = (t / 24) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(256 + Math.cos(a) * 214, 256 + Math.sin(a) * 214);
      ctx.lineTo(256 + Math.cos(a) * 230, 256 + Math.sin(a) * 230);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  // Glowing Jagged Ground Energy Fissure Decal Texture (Replaces plain rectangular ground boxes!)
  const makeFissureTex = (coreCol, edgeCol) => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 512;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(128, 256, 12, 128, 256, 160);
    g.addColorStop(0, edgeCol);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 512);

    ctx.strokeStyle = coreCol;
    ctx.shadowColor = coreCol;
    ctx.shadowBlur = 20;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(128, 20);
    const jag = [110, 148, 118, 145, 112, 138, 124];
    jag.forEach((jx, idx) => ctx.lineTo(jx, 65 + idx * 62));
    ctx.lineTo(128, 495);
    ctx.stroke();

    // Branching hairline cracks
    ctx.lineWidth = 5;
    for (let b = 0; b < 6; b++) {
      const by = 85 + b * 66;
      const side = b % 2 === 0 ? -1 : 1;
      ctx.beginPath();
      ctx.moveTo(128, by);
      ctx.lineTo(128 + side * 46, by + 22);
      ctx.lineTo(128 + side * 82, by + 10);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  const makePuff = (c1, c2) => {
    const c = document.createElement('canvas');
    c.width = c.height = 192;
    const ctx = c.getContext('2d');
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const ox = 96 + Math.cos(a) * 16;
      const oy = 96 + Math.sin(a) * 16;
      const g = ctx.createRadialGradient(ox, oy, 3, ox, oy, 58);
      g.addColorStop(0, c1);
      g.addColorStop(1, c2);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(ox, oy, 58, 0, Math.PI * 2);
      ctx.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };

  // Crisp 8-Point Anime Starburst Impact Flare Sprite (Genshin/Honkai impact flash!)
  const makeStarFlare = (coreHex, rimHex) => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const ctx = c.getContext('2d');
    const rg = ctx.createRadialGradient(128, 128, 4, 128, 128, 122);
    rg.addColorStop(0, '#ffffff');
    rg.addColorStop(0.25, coreHex);
    rg.addColorStop(0.65, rimHex);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, 256, 256);

    ctx.save();
    ctx.translate(128, 128);
    for (let r = 0; r < 8; r++) {
      ctx.rotate(Math.PI / 4);
      const len = r % 2 === 0 ? 120 : 72;
      const wid = r % 2 === 0 ? 11 : 6;
      const g = ctx.createLinearGradient(0, 0, 0, -len);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.4, coreHex);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-wid, 0);
      ctx.quadraticCurveTo(0, -len * 0.5, 0, -len);
      ctx.quadraticCurveTo(0, -len * 0.5, wid, 0);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  cachedAssets = {
    leafTex,
    leafClusterTex: createLeafClusterTexture('green'),
    dropletTex,
    firePuffTex: makePuff('rgba(255,148,38,0.88)', 'rgba(195,28,8,0)'),
    sandPuffTex: makePuff('rgba(220,158,88,0.80)', 'rgba(120,72,28,0)'),
    healPuffTex: makePuff('rgba(167,243,208,0.82)', 'rgba(16,185,129,0)'),
    glowTex: createGlowSpriteTexture('#ffffff', '#ffe49c', 'rgba(0,0,0,0)'),
    starFlares: {
      kim: makeStarFlare('#fff3b0', 'rgba(245,197,66,0.55)'),
      moc: makeStarFlare('#d9f99d', 'rgba(34,197,94,0.55)'),
      thuy: makeStarFlare('#e0f2fe', 'rgba(56,189,248,0.55)'),
      hoa: makeStarFlare('#fef08a', 'rgba(255,69,0,0.55)'),
      tho: makeStarFlare('#fde68a', 'rgba(217,119,6,0.55)')
    },
    goldFissureTex: makeFissureTex('#fff6c2', 'rgba(245,197,66,0.55)'),
    earthFissureTex: makeFissureTex('#ffd269', 'rgba(217,119,6,0.55)'),
    runes: {
      kim: makeRuneCircle('#f5c542'),
      moc: makeRuneCircle('#34d399'),
      thuy: makeRuneCircle('#38bdf8'),
      hoa: makeRuneCircle('#ff5722'),
      tho: makeRuneCircle('#e09f42')
    }
  };
  for (const value of Object.values(cachedAssets)) {
    for (const tex of value.isTexture ? [value] : Object.values(value)) tex.userData.shared = true;
  }
  return cachedAssets;
}

// ===========================================================================
// CUSTOM AAA GLSL VOLUMETRIC SHADERS (Silky Flame, Fluid Water, Slash Energy, Vortex!)
// ===========================================================================
const GLSL_NOISE = `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.08; a *= 0.5; }
    return v;
  }
`;

// 1. Silky Volumetric Turbulent Fire Shader (Replaces solid orange cylinders/cones!)
function createVolumetricFireShader(intensity = 1.0) {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uOpacity: { value: 1.0 }, uIntensity: { value: intensity } },
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        float sway = sin(uv.y * 8.0 - uTime * 11.0 + p.x * 2.0) * 0.12 * uv.y;
        float fold = sin(uv.x * 31.4159 - uTime*6.5 + uv.y * 7.) * 0.21;
        p.xz *= 1.0 + fold - 0.51*uv.y*uv.y;
        p.x += sway;
        p.z += cos(uv.y * 7.0 - uTime * 9.0) * 0.1 * uv.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uOpacity;
      uniform float uIntensity;
      varying vec2 vUv;
      ${GLSL_NOISE}
      void main() {
        float n = fbm(vec2(vUv.x * 7.0, vUv.y * 4.5 - uTime * 5.2));
        float n2 = fbm(vec2(vUv.x * 13.0 + 1.4, vUv.y * 8.0 - uTime * 8.4));
        float flame = n * 0.65 + n2 * 0.35 + 0.12*sin(vUv.x*43.98 + 4.*n2 - uTime*3.1);
        // Soft wispy flame taper at top & bottom!
        float vMask = smoothstep(0.0, 0.16, vUv.y) * (1.0 - smoothstep(0.25, 1.0, vUv.y + (flame - 0.5) * 0.45));
        float shape = smoothstep(0.24, 0.72, flame * vMask * 1.45);
        vec3 col = mix(vec3(0.86,0.015,0.002),vec3(1.0,0.21,0.012),smoothstep(0.36,0.72,flame));
        col = mix(col, vec3(1.0,0.82,0.25), smoothstep(0.64,0.9,flame*(1.2-vUv.y*0.52)));
        gl_FragColor = vec4(col*uIntensity, shape*uOpacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    blending: THREE.NormalBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

// 2. Silky Translucent Caustic Fluid Ocean Wave Shader (Replaces solid blue cylinders!)
function createFluidWaterShader() {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uOpacity: { value: 0.9 } },
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        p.x += sin(uv.y * 10.0 - uTime * 6.0) * 0.08;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      ${GLSL_NOISE}
      void main() {
        float w = fbm(vec2(vUv.x * 8.0 + uTime * 1.2, vUv.y * 6.0 - uTime * 4.2));
        float w2 = fbm(vec2(vUv.x * 16.0 - uTime * 2.0, vUv.y * 10.0 - uTime * 6.5));
        float foam = smoothstep(0.58, 0.84, w * 0.6 + w2 * 0.4) + smoothstep(0.76, 0.98, vUv.y) * 0.65;
        vec3 deep=vec3(0.002,0.045,0.32);
        vec3 aqua=vec3(0.015,0.65,0.94);
        float vein=1.0-smoothstep(0.01,0.08,abs(w-w2+0.12));
        vec3 col=mix(deep,aqua,smoothstep(0.24,0.78,w)) + vein*vec3(0.1,0.37,0.43);
        col = mix(col, vec3(0.96, 0.99, 1.0), clamp(foam, 0.0, 0.95));
        float edgeFade = smoothstep(0.0, 0.14, vUv.y) * (1.0 - smoothstep(0.86, 1.0, vUv.y));
        float alpha = (0.68 + w * 0.21 + foam * 0.25) * edgeFade * uOpacity;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.94));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

// 3. Silky Scrolling Sword-Slash & Energy Ribbon Shader (Feathered razor-sharp energy!)
function createEnergyRibbonShader(edgeHex, coreHex = 0xffffff) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uEdge: { value: new THREE.Color(edgeHex) },
      uCore: { value: new THREE.Color(coreHex) },
      uOpacity: { value: 1.0 }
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
      uniform vec3 uEdge;
      uniform vec3 uCore;
      uniform float uOpacity;
      varying vec2 vUv;
      ${GLSL_NOISE}
      void main() {
        float streak = fbm(vec2(vUv.x * 12.0 - uTime * 9.0, vUv.y * 6.0));
        float archFade = max(0.,sin(vUv.x * 3.14159));
        float widthFade = max(0.,sin(vUv.y * 3.14159));
        float hotCore = pow(widthFade, 2.4) * archFade;
        float spine = smoothstep(.35,.01 + .35,hotCore) * pow(widthFade,20.);
        vec3 col = mix(uEdge * .68, uCore * 1.65, clamp(spine + streak * 0.23, 0.0, 1.0));
        float alpha = pow(archFade, 0.8) * pow(widthFade, 1.1) * (0.55 + 0.65 * streak) * uOpacity;
        gl_FragColor = vec4(col, clamp(alpha+spine*uOpacity*.65, 0.0, 1.0));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    blending: THREE.NormalBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

// 4. Swirling Amber Quicksand & Healing Sanctuary Dome Shaders
function createQuicksandShader() {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uOpacity: { value: 1.0 } },
    vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      uniform float uTime; uniform float uOpacity; varying vec2 vUv;
      ${GLSL_NOISE}
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float a = atan(p.y, p.x);
        float swirl = fbm(vec2(a * 3.0 + r * 7.5 - uTime * 3.8, r * 5.0 - uTime * 1.6));
        vec3 darkPit = vec3(0.24, 0.13, 0.04);
        vec3 warmSand = vec3(0.84, 0.56, 0.24);
        vec3 goldGlow = vec3(1.0, 0.82, 0.38);
        vec3 col = mix(darkPit, warmSand, smoothstep(0.12, 0.82, r) * (0.55 + swirl * 0.6));
        col = mix(col, goldGlow, smoothstep(0.68, 0.88, swirl) * 0.7);
        float fade = smoothstep(1.0, 0.62, r) * uOpacity;
        gl_FragColor = vec4(col, fade * 0.92);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

// Peak showcase timestamps & studio framing metadata for the 3D Render Studio!
export const SKILL_SHOWCASE_META = {
  kim: [
    { peakTime: 0.16, cam: [4.2, 3.0, 12.2], target: [0, 1.5, 3.8] },
    { peakTime: 0.40, cam: [9.2, 4.6, 12.2], target: [0, 1.4, 5.0] },
    { peakTime: 0.62, cam: [5.8, 3.2, 8.6], target: [0, 1.6, 3.2] },
    { peakTime: 0.56, cam: [9.0, 5.4, 11.4], target: [0, 2.1, 5.2] },
    { peakTime: 0.92, cam: [15.2, 8.5, 17.6], target: [0, 5.0, 5.2] }
  ],
  moc: [
    { peakTime: 0.62, cam: [5.6, 3.2, 9.8], target: [0, 1.3, 5.2] },
    { peakTime: 0.75, cam: [6.8, 3.6, 9.5], target: [0, 1.8, 4.2] },
    { peakTime: 1.05, cam: [6.8, 3.8, 7.8], target: [0, 2.2, 0.2] },
    { peakTime: 0.92, cam: [9.5, 6.2, 11.2], target: [0, 1.6, 3.8] },
    { peakTime: 1.15, cam: [17.5, 10.8, 26.2], target: [0, 7.1, 5.2] }
  ],
  thuy: [
    { peakTime: 0.34, cam: [9.8, 4.0, 14.2], target: [0, 1.5, 5.4] },
    { peakTime: 0.45, cam: [6.5, 3.4, 9.6], target: [0, 1.6, 4.8] },
    { peakTime: 0.62, cam: [8, 5.2, 18.8], target: [0, 2.0, 7.1] },
    { peakTime: 0.68, cam: [8.8, 5.8, 10.4], target: [0, 3.8, 0.2] },
    { peakTime: 0.85, cam: [17.2, 9.4, 20.5], target: [0, 4.2, 7.6] }
  ],
  hoa: [
    { peakTime: 0.26, cam: [9.6, 3.9, 12.2], target: [0, 1.5, 5.4] },
    { peakTime: 0.68, cam: [7.6, 4.2, 10.6], target: [0, 1.8, 3.2] },
    { peakTime: 0.58, cam: [11.2, 4.4, 15.8], target: [0, 1.5, 6.8] },
    { peakTime: 0.88, cam: [6.6, 7.8, 21.8], target: [1.3, 3.25, 9.65] },
    { peakTime: 1.02, cam: [19, 13, 27], target: [0, 5.2, 8.2] }
  ],
  tho: [
    { peakTime: 0.56, cam: [7.2, 4.0, 11.4], target: [0, 1.4, 5.8] },
    { peakTime: 1.0, cam: [9.8, 6.4, 14.4], target: [0, 2.6, 5.4] },
    { peakTime: 0.78, cam: [7.6, 4.0, 10.2], target: [0, 2.0, 4.2] },
    { peakTime: 0.92, cam: [9.4, 5.6, 12.6], target: [0, 2.2, 6.6] },
    { peakTime: 0.98, cam: [12.8, 7.4, 15.2], target: [0, 3.8, 6.4] }
  ]
};

// ===========================================================================
// SMOOTH ORGANIC SCULPTED ANIME VFX MESH HELPERS (Zero Geometric Primitive Look!)
// ===========================================================================

/**
 * Custom Vertex-Tapered Anime Crescent Slash Blade Geometry (Genshin/Demon Slayer style!):
 * Sweeps a razor-tapered curved crescent arc with dynamic leading/trailing blade thickness.
 */
function createAnimeSlashBladeGeo(radius = 2.0, arcSpan = Math.PI * 0.85, maxWidth = 0.85, segs = 36) {
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const ang = (u - 0.5) * arcSpan;
    // Razor-sharp taper at both crescent tips, sweeping bold blade belly at center!
    const bell = Math.pow(Math.sin(u * Math.PI), 0.72);
    const w = maxWidth * bell;
    const rOuter = radius + w * 0.32;
    const rInner = Math.max(0.15, radius - w * 0.75);
    const tiltY = Math.sin(u * Math.PI) * 0.14;

    positions.push(Math.sin(ang) * rInner, -tiltY, Math.cos(ang) * rInner);
    positions.push(Math.sin(ang) * rOuter, tiltY, Math.cos(ang) * rOuter);
    uvs.push(u, 0, u, 1);

    if (i < segs) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Custom Organically Displaced Jagged Crystal / Obsidian Rock Spire (Replaces plain Octahedrons/Cones!)
 */
function createOrganicCrystalSpireGeo(radius = 0.65, height = 3.2, seed = 1) {
  const geo = new THREE.CylinderGeometry(radius * 0.04, radius, height, 7, 5);
  geo.translate(0, height * 0.5, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const u = y / height;
    const ang = Math.atan2(z, x);
    // Natural jagged crystal facets & slight organic curve along spire axis
    const facet = 0.78 + 0.36 * Math.abs(Math.sin(ang * 3 + seed * 1.7 + u * 2.2));
    const bendX = Math.sin(u * Math.PI * 0.9 + seed) * radius * 0.38 * u;
    const bendZ = Math.cos(u * Math.PI * 0.7 + seed * 2.1) * radius * 0.32 * u;
    pos.setXYZ(i, x * facet + bendX, y, z * facet + bendZ);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Custom Hokusai-Style Curling S-Curve Ocean Tsunami Wave Mesh (Replaces open CylinderGeometry!)
 */
function createCurlingWaveGeo(width = 6.0, height = 3.4, depth = 3.2, segsW = 24, segsH = 18) {
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iy = 0; iy <= segsH; iy++) {
    const v = iy / segsH; // 0 at base -> 1 at curling lip
    // Parametric curling wave crest curve in YZ
    const y = Math.sin(v * Math.PI * 0.66) * height;
    const zCurl = -Math.cos(v * Math.PI * 0.92) * depth * 0.55 + Math.pow(v, 2.3) * depth * 0.82;
    for (let ix = 0; ix <= segsW; ix++) {
      const u = ix / segsW;
      const x = (u - 0.5) * width;
      // Gentle natural swell along wave width (higher & curlier at center!)
      const crestBoost = 0.72 + 0.34 * Math.sin(u * Math.PI) + Math.sin(u * Math.PI * 5) * 0.08;
      positions.push(x, y * crestBoost, zCurl * crestBoost);
      uvs.push(u, v);
    }
  }

  const stride = segsW + 1;
  for (let iy = 0; iy < segsH; iy++) {
    for (let ix = 0; ix < segsW; ix++) {
      const a = iy * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Custom Displaced Jagged Volcanic Caldera Cone Mesh (Replaces smooth CylinderGeometry!)
 */
function createOrganicVolcanoGeo(rTop, rBot, height, seed = 1) {
  const geo = new THREE.CylinderGeometry(rTop, rBot, height, 14, 6, false);
  geo.translate(0, height * 0.5, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const u = y / height;
    const ang = Math.atan2(z, x);
    const ridge = 1 + Math.sin(ang * 5 + seed) * 0.16 * (1 - u * 0.4) + Math.cos(ang * 8 - u * 4) * 0.08;
    pos.setXYZ(i, x * ridge, y, z * ridge);
  }
  geo.computeVertexNormals();
  return geo;
}

function createTaperedOrganicTube(points, rStart, rEnd, tubularSegs = 28, radialSegs = 10) {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, tubularSegs, 1.0, radialSegs, false);
  const pos = geo.attributes.position;
  const frames = curve.computeFrenetFrames(tubularSegs, false);
  const c = new THREE.Vector3();
  const v = new THREE.Vector3();
  for (let i = 0; i <= tubularSegs; i++) {
    const u = i / tubularSegs;
    curve.getPointAt(u, c);
    const rad = rStart * (1 - u) + rEnd * u;
    const n = frames.normals[i];
    const b = frames.binormals[i];
    for (let j = 0; j <= radialSegs; j++) {
      const idx = i * (radialSegs + 1) + j;
      const a = (j / radialSegs) * Math.PI * 2;
      v.copy(c).addScaledVector(n, Math.cos(a) * rad).addScaledVector(b, Math.sin(a) * rad);
      pos.setXYZ(idx, v.x, v.y, v.z);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

// Smooth Beveled Bezier Greatsword for Kim skills!
function createSculptedSword(scale = 1.0) {
  const g = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf5c542, emissive: 0xd99b26, emissiveIntensity: 0.95, metalness: 0.92, roughness: 0.18 });
  const darkBladeMat = new THREE.MeshStandardMaterial({ color: 0x332d25, emissive: 0x7d5710, emissiveIntensity: 0.45, metalness: 0.78, roughness: 0.25 });
  const gemMat = new THREE.MeshPhysicalMaterial({ color: 0xfff099, emissive: 0xffc824, emissiveIntensity: 1.5, roughness: 0.08, clearcoat: 1.0 });

  const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.045 * scale, 0.052 * scale, 0.48 * scale, 14), darkBladeMat);
  hilt.position.y = -0.24 * scale;
  const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.085 * scale, 1), goldMat);
  pommel.position.y = -0.52 * scale;

  // Curved winged crossguard via Bezier ExtrudeGeometry
  const gs = new THREE.Shape();
  gs.moveTo(0, -0.08);
  gs.bezierCurveTo(0.22, -0.05, 0.42, 0.04, 0.56, 0.24);
  gs.bezierCurveTo(0.36, 0.16, 0.2, 0.14, 0, 0.2);
  gs.bezierCurveTo(-0.2, 0.14, -0.36, 0.16, -0.56, 0.24);
  gs.bezierCurveTo(-0.42, 0.04, -0.22, -0.05, 0, -0.08);
  const guardGeo = new THREE.ExtrudeGeometry(gs, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 3 });
  guardGeo.scale(scale, scale, scale);
  guardGeo.translate(0, 0, -0.035 * scale);
  g.add(new THREE.Mesh(guardGeo, goldMat));

  // Curved beveled broadsword blade
  const bs = new THREE.Shape();
  bs.moveTo(0, 0.06);
  bs.bezierCurveTo(0.18, 0.16, 0.16, 0.85, 0.14, 1.62);
  bs.quadraticCurveTo(0.09, 1.92, 0, 2.22);
  bs.quadraticCurveTo(-0.09, 1.92, -0.14, 1.62);
  bs.bezierCurveTo(-0.16, 0.85, -0.18, 0.16, 0, 0.06);
  const bladeGeo = new THREE.ExtrudeGeometry(bs, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 3 });
  bladeGeo.scale(scale, scale, scale);
  bladeGeo.translate(0, 0, -0.02 * scale);
  g.add(new THREE.Mesh(bladeGeo, darkBladeMat));

  const coreFuller = new THREE.Mesh(new THREE.CylinderGeometry(0.024 * scale, 0.035 * scale, 1.65 * scale, 10), gemMat);
  coreFuller.scale.set(1.2, 1, 2.1);
  coreFuller.position.y = 1.05 * scale;
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.12 * scale, 1), gemMat);
  gem.scale.set(0.85, 1.35, 0.6);
  gem.position.y = 0.08 * scale;

  g.add(hilt, pommel, coreFuller, gem);
  for (const side of [-1,1]) {
    const edge = new THREE.Mesh(createTaperedOrganicTube([
      new THREE.Vector3(side*0.13*scale,0.2*scale,0),
      new THREE.Vector3(side*0.16*scale,1.43*scale,0),
      new THREE.Vector3(0,2.22*scale,0)
    ],0.026*scale,0.009*scale,14,6),goldMat);
    g.add(edge);
  }
  return batchRigid(g);
}

// Smooth Curved Petal Lotus for Mộc skills!
function createBloomingLotus(scale = 1.0) {
  const g = new THREE.Group();
  const petalMat = new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x16a34a, emissiveIntensity: 0.65, roughness: 0.28, side: THREE.DoubleSide });
  const innerMat = new THREE.MeshStandardMaterial({ color: 0xecfccb, emissive: 0x86efac, emissiveIntensity: 1.05, side: THREE.DoubleSide });

  const pShape = new THREE.Shape();
  pShape.moveTo(0, 0);
  pShape.bezierCurveTo(0.22, 0.18, 0.24, 0.56, 0, 0.82);
  pShape.bezierCurveTo(-0.24, 0.56, -0.22, 0.18, 0, 0);
  const pGeo = new THREE.ExtrudeGeometry(pShape, { depth: 0.02, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2 });
  const petals = pGeo.attributes.position;
  for (let i=0;i<petals.count;i++) {
    const y=petals.getY(i), x=petals.getX(i);
    petals.setZ(i,petals.getZ(i)+1.8*x*x-0.33*y*y);
  }
  pGeo.computeVertexNormals();
  pGeo.scale(scale, scale, scale);

  const core = new THREE.Mesh(new THREE.SphereGeometry(0.22 * scale, 16, 14), innerMat);
  core.position.y = 0.22 * scale;
  g.add(core);

  for (let ring = 0; ring < 2; ring++) {
    const count = ring === 0 ? 6 : 9;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + ring * 0.35;
      const petal = new THREE.Mesh(pGeo, ring === 0 ? innerMat : petalMat);
      petal.position.set(Math.cos(a) * (0.16 + ring * 0.14) * scale, 0.08 * scale, Math.sin(a) * (0.16 + ring * 0.14) * scale);
      petal.rotation.order = 'YXZ';
      petal.rotation.y = -a + Math.PI / 2;
      petal.rotation.x = 0.45 + ring * 0.46;
      g.add(petal);
    }
  }
  return batchRigid(g);
}

function createButterflyMesh(colorHex = 0x86efac) {
  const g = new THREE.Group();
  const wingMat = new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending });
  const ws = new THREE.Shape();
  ws.moveTo(0, 0);
  ws.bezierCurveTo(0.14, 0.22, 0.34, 0.18, 0.24, 0.02);
  ws.bezierCurveTo(0.30, -0.14, 0.12, -0.20, 0, 0);
  const wGeo = new THREE.ShapeGeometry(ws);
  const leftW = new THREE.Mesh(wGeo, wingMat);
  const rightW = new THREE.Mesh(wGeo, wingMat);
  rightW.rotation.y = Math.PI;
  g.add(leftW, rightW);
  g.userData.leftW = leftW;
  g.userData.rightW = rightW;
  return g;
}

function createHydroTrident(scale = 1.0) {
  const g = new THREE.Group();
  const hydroMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 1.15, roughness: 0.08, clearcoat: 1.0, transparent: true, opacity: 0.9 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf0c969, emissive: 0xb48625, emissiveIntensity: 0.4, metalness: 0.9, roughness: 0.2 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045 * scale, 0.055 * scale, 2.2 * scale, 14), hydroMat);
  const cross = new THREE.Mesh(new THREE.TorusGeometry(0.42 * scale, 0.06 * scale, 12, 24, Math.PI), goldMat);
  cross.rotation.z = Math.PI;
  cross.position.y = 1.35 * scale;
  const mid = new THREE.Mesh(new THREE.OctahedronGeometry(0.14 * scale, 1), hydroMat);
  mid.scale.set(0.8, 4.2, 0.5);
  mid.position.y = 1.82 * scale;
  [-1, 1].forEach((side) => {
    const pts = [
      new THREE.Vector3(0, 1.32 * scale, 0),
      new THREE.Vector3(side * 0.38 * scale, 1.48 * scale, 0),
      new THREE.Vector3(side * 0.44 * scale, 1.98 * scale, 0)
    ];
    g.add(new THREE.Mesh(createTaperedOrganicTube(pts, 0.075 * scale, 0.01 * scale, 14, 8), hydroMat));
  });
  g.add(shaft, cross, mid);
  return g;
}

// The same articulated sea serpent swims with the twin currents and rides the tidal wave.
function createSculptedWaterDragon(scale,rank=1) {
  const g = new THREE.Group(), head = new THREE.Group(), lower = new THREE.Group();
  g.scale.setScalar(scale);
  const sapphire = new THREE.MeshStandardMaterial({color:0x064498,emissive:0x041d41,metalness:0.38,roughness:0.26});
  const teal = new THREE.MeshStandardMaterial({color:0x0dcac8,emissive:0x027483,roughness:0.31});
  const horn = new THREE.MeshStandardMaterial({color:0xffd36c,metalness:0.36,roughness:0.24});
  const pearl = new THREE.MeshBasicMaterial({color:0xbfecff});
  const ink = new THREE.MeshStandardMaterial({color:0x051232});
  const oval = new THREE.SphereGeometry(1,14,10);
  const v=(x,y,z)=>new THREE.Vector3(x,y,z);
  function part(parent,material,x,y,z,w,h,d) {
    const mesh=new THREE.Mesh(oval,material);
    mesh.scale.set(w,h,d);
    mesh.position.set(x,y,z);
    parent.add(mesh);
    return mesh;
  }
  function whisker(parent,material,points,r) {
    parent.add(new THREE.Mesh(createTaperedOrganicTube(points,r,0.006,14,7),material));
  }
  part(head,sapphire,0,0,0,0.46,0.43,0.55);
  part(head,teal,0,-0.05,0.46,0.34,0.21,0.57);
  part(head,sapphire,0,-0.04,0.86,0.35,0.19,0.22);
  part(lower,teal,0,0,0.42,0.31,0.1,0.49);
  part(lower,ink,0,0.07,0.42,0.266,0.074,0.44);
  lower.position.set(0,-0.29,0.1);
  for (const s of [-1,1]) {
    part(head,ink,s*0.32,0.13,0.32,0.142,0.117,0.145);
    part(head,pearl,s*0.369,0.147,0.366,0.113,0.088,0.117);
    part(head,ink,s*0.416,0.15,0.424,0.043,0.082,0.047);
    part(head,ink,s*0.18,0.082,0.92,0.066,0.055,0.078);
    part(head,horn,s*0.373,0.24,0.28,0.088,0.054,0.328).rotation.x=0.33;
    for (let i=0;i<4;i++) {
      const fang=new THREE.Mesh(new THREE.ConeGeometry(0.046,0.25-i*0.032,7),pearl);
      fang.position.set(s*0.224,-0.218,0.884-i*0.136);
      fang.rotation.x=Math.PI;
      head.add(fang);
      whisker(head,i%2?teal:sapphire,[v(s*0.3,0.1-i*0.1,0.14),v(s*0.61,0.28-i*0.16,-0.22),v(s*(0.76-i*0.062),0.5-i*0.2,-0.92)],0.125);
    }
    whisker(head,horn,[v(s*0.21,0.26,-0.04),v(s*0.39,0.58,-0.4),v(s*0.31,0.87,-1.02)],0.11);
    whisker(head,horn,[v(s*0.36,0.53,-0.34),v(s*0.55,0.79,-0.51),v(s*0.59,0.95,-0.76)],0.064);
    whisker(head,pearl,[v(s*0.24,-0.051,0.84),v(s*0.82,-0.26,0.77),v(s*1.06,0.13,0.03),v(s*1.32,0.1,-0.63)],0.032);
  }
  // The tide king carries a branching ice diadem and paired swept gill fans.
  g.userData.rank=rank;
  g.name=['','Ấu Long','Thủy Long','Hải Vương Leviathan'][rank];
  for(const s of [-1,1]){
    for(let j=0;j<rank;j++){
      const base=v(.23*s,.26,-.12-j*.12),tip=v(s*(.54+j*.28),.91-.12*j,-.52-j*.25);
      whisker(head,j%2?horn:pearl,[base,v(s*.36,.55,-.34),tip],.083);
      const jewel=new THREE.Mesh(new THREE.OctahedronGeometry(.091),teal);
      jewel.position.copy(tip);jewel.scale.y=1.67;head.add(jewel);
    }
    for(let j=0;j<rank*3;j++){
      const a=j*.33;
      const fin=part(head,j%2?teal:pearl,s*(.45+.08*j),.31-.083*j,-.49,.084,.18,.46+.057*j);
      fin.rotation.set(.6*Math.cos(a),-s*(.4+a*.32),s*.57);
    }
  }
  batchRigid(head);
  head.add(lower);
  g.add(head);
  // Overlapping armored rings bend about the tangent of the spine. Batch all scales on the GPU.
  const n=26, joints=new THREE.InstancedMesh(oval,sapphire,n);
  const plates=new THREE.InstancedMesh(oval,teal,n);
  const fins=new THREE.InstancedMesh(new THREE.ConeGeometry(1,1,6),pearl,n/2);
  for (const piece of [joints,plates,fins]) {
    piece.frustumCulled=false;
    g.add(piece);
  }
  const web=new THREE.InstancedMesh(new THREE.OctahedronGeometry(1),teal,n);
  web.frustumCulled=false;g.add(web);
  const joint=new THREE.Object3D();
  g.userData.swim = t => {
    head.rotation.y=0.24*Math.sin(t);
    lower.rotation.x=0.21+0.19*Math.cos(t*1.5);
    for(let i=0;i<n;i++){
      const u=i/n, a=t-u*8;
      const r=0.394*(1-0.91*u);
      const x=Math.sin(a)*Math.sin(u*2.8)*0.74, y=Math.sin(a*0.65)*u*0.62;
      joint.position.set(x,y,-5.68*u-0.18);
      joint.rotation.set(0.26*u*Math.cos(a),0.68*Math.cos(a)*Math.sin(u*2.8),0);
      joint.scale.set(r,r,0.26+r*0.28);
      joint.updateMatrix();
      joints.setMatrixAt(i,joint.matrix);
      joint.position.y=y-r*0.52;
      joint.scale.set(r*0.97,r*0.61,0.19+r*0.35);
      joint.updateMatrix();
      plates.setMatrixAt(i,joint.matrix);
      if (i%2===0) {
        joint.position.y=y+r*1.24;
        joint.scale.set(0.33*r,1.69*r,0.74*r);
        joint.rotation.x=-0.79;
        joint.updateMatrix();
        fins.setMatrixAt(i/2,joint.matrix);
        for(const s of [-1,1]){
          const spread=(.94+.47*rank)*r+.035+.31*u**9;
          joint.position.set(x+s*spread*.76,y+.078,-5.68*u-.26);
          joint.scale.set(.088,spread,.157);
          joint.rotation.set(-.63,s*.18,-s*(1.23+.27*Math.sin(a)));
          joint.updateMatrix();web.setMatrixAt(i+(s>0?1:0),joint.matrix);
        }
      }
    }
    web.instanceMatrix.needsUpdate=joints.instanceMatrix.needsUpdate=plates.instanceMatrix.needsUpdate=fins.instanceMatrix.needsUpdate=true;
  };
  g.userData.swim(0);
  return g;
}

// Use the wave's actual crest rather than placing a row of billboards across its bounding box.
function seaSpray(group, geometry, cols, rows) {
  const count=compactDevice?44:100;
  const spray=new THREE.InstancedMesh(new THREE.SphereGeometry(1,7,5),
    new THREE.MeshBasicMaterial({color:0xd6faff,transparent:true,opacity:0.8,depthWrite:false}),count);
  spray.frustumCulled=false;
  group.add(spray);
  const pos=geometry.attributes.position, drop=new THREE.Object3D();
  return t=>{
    for (let i=0;i<count;i++) {
      const u=(t*1.52+i*0.38197)%1;
      const k=(cols+1)*(rows-2-i%3)+Math.floor(i*cols/count);
      drop.position.fromBufferAttribute(pos,k);
      drop.position.y+=3.1*u*(1-u);
      drop.position.z+=0.8*u;
      const r=(0.033+i%5*0.024)*Math.sin(u*Math.PI);
      drop.scale.set(r,r*(2-u),r);
      drop.updateMatrix();
      spray.setMatrixAt(i,drop.matrix);
    }
    spray.instanceMatrix.needsUpdate=true;
  };
}

function createSculptedFireArrow(scale = 1.0) {
  const g = new THREE.Group();
  const fireMat = new THREE.MeshStandardMaterial({ color: 0xff6a1a, emissive: 0xff3b00, emissiveIntensity: 1.5, roughness: 0.2 });
  const coreMat = new THREE.MeshBasicMaterial({ color: 0xfff3b0 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.026 * scale, 0.026 * scale, 1.55 * scale, 10), fireMat);
  const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.11 * scale, 1), coreMat);
  head.scale.set(0.85, 2.3, 0.5);
  head.position.y = 0.92 * scale;
  g.add(shaft, head);
  return g;
}

// Veins use object coordinates, so bands remain continuous around beveled faces.
function sandstone() {
  const material=new THREE.MeshStandardMaterial({color:0x97532c,roughness:0.82,flatShading:true});
  material.onBeforeCompile = shader => {
    shader.vertexShader='varying vec3 vRock;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n vRock=position;');
    shader.fragmentShader='varying vec3 vRock;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float h=vRock.y*14.0+sin(vRock.x*4.0+vRock.z)*1.7+cos(vRock.z*6.)*0.65;
      float layer=sin(h)+0.37*sin(3.1*h);
      diffuseColor.rgb*=0.69+0.38*smoothstep(-0.42,0.38,layer);
      diffuseColor.rgb+=vec3(0.54,0.25,0.08)*(1.0-smoothstep(0.015,0.09,abs(sin(h*0.32))));
    `);
  };
  return material;
}

// Smooth Articulated Carved-Stone & Bronze Titan Hand/Fist for Thổ [Q]!
function createSculptedStoneFist(scale = 1.0) {
  const g = new THREE.Group();
  const stoneMat = sandstone();
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xe6ac3e, emissive: 0x996515, emissiveIntensity: 0.62, metalness: 0.88, roughness: 0.25 });

  const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.42 * scale, 0.56 * scale, 1.35 * scale, 14), stoneMat);
  wrist.position.y = 0.68 * scale;
  const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.49 * scale, 0.095 * scale, 10, 20), bronzeMat);
  cuff.rotation.x = Math.PI / 2;
  cuff.position.y = 1.18 * scale;
  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.62 * scale, 16, 14), stoneMat);
  palm.scale.set(1.05, 0.92, 0.55);
  palm.position.y = 1.72 * scale;
  const runePlate = new THREE.Mesh(new THREE.OctahedronGeometry(0.26 * scale, 1), bronzeMat);
  runePlate.scale.set(1, 1.25, 0.38);
  runePlate.position.set(0, 1.72 * scale, 0.34 * scale);
  g.add(wrist, cuff, palm, runePlate);

  // 4 Smooth Curved Stone Fingers + Thumb using tapered organic tubes!
  for (let i = 0; i < 4; i++) {
    const fx = (-0.42 + i * 0.28) * scale;
    const fPts = [
      new THREE.Vector3(fx, 2.08 * scale, 0.02 * scale),
      new THREE.Vector3(fx, 2.55 * scale, 0.16 * scale),
      new THREE.Vector3(fx, 2.86 * scale, 0.48 * scale)
    ];
    g.add(new THREE.Mesh(createTaperedOrganicTube(fPts, 0.135 * scale, 0.085 * scale, 12, 8), i % 2 === 0 ? stoneMat : bronzeMat));
  }
  const tPts = [
    new THREE.Vector3(0.54 * scale, 1.68 * scale, 0.14 * scale),
    new THREE.Vector3(0.76 * scale, 2.04 * scale, 0.32 * scale),
    new THREE.Vector3(0.64 * scale, 2.28 * scale, 0.56 * scale)
  ];
  g.add(new THREE.Mesh(createTaperedOrganicTube(tPts, 0.145 * scale, 0.09 * scale, 10, 8), stoneMat));
  return g;
}

// Smooth Chamfered Lathe Colossal Mother-Earth Warhammer for Thổ [R]!
function createSculptedTitanWarhammer(scale = 1.0) {
  const g = new THREE.Group();
  const stoneMat = sandstone();
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xe6ad3e, emissive: 0xb57a1a, emissiveIntensity: 0.72, metalness: 0.9, roughness: 0.22 });
  const amberCore = new THREE.MeshPhysicalMaterial({ color: 0xffd166, emissive: 0xf59e0b, emissiveIntensity: 1.6, roughness: 0.1, clearcoat: 1.0 });

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.24 * scale, 6.2 * scale, 16), bronzeMat);
  shaft.position.y = 3.1 * scale;
  const pommel = new THREE.Mesh(new THREE.TorusGeometry(0.32 * scale, 0.09 * scale, 10, 20), bronzeMat);
  pommel.position.y = -0.1 * scale;

  const headPts = [
    new THREE.Vector2(0.02, -1.9 * scale),
    new THREE.Vector2(0.95 * scale, -1.9 * scale),
    new THREE.Vector2(1.22 * scale, -1.55 * scale),
    new THREE.Vector2(1.22 * scale, 1.55 * scale),
    new THREE.Vector2(0.95 * scale, 1.9 * scale),
    new THREE.Vector2(0.02, 1.9 * scale)
  ];
  const head = new THREE.Mesh(new THREE.LatheGeometry(headPts, 8), stoneMat);
  head.rotation.z = Math.PI / 2;
  head.position.y = 6.2 * scale;

  const centerBand = new THREE.Mesh(new THREE.CylinderGeometry(1.3 * scale, 1.3 * scale, 1.15 * scale, 8), bronzeMat);
  centerBand.rotation.z = Math.PI / 2;
  centerBand.position.y = 6.2 * scale;

  [-1, 1].forEach((side) => {
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.62 * scale, 1), amberCore);
    gem.scale.set(1.0, 1.25, 0.42);
    gem.position.set(0, 6.2 * scale, side * 1.32 * scale);
    g.add(gem);
    const rim=new THREE.Mesh(new THREE.TorusGeometry(0.84*scale,0.09*scale,8,8),bronzeMat);
    rim.rotation.y=Math.PI/2;
    rim.position.set(side*1.92*scale,6.2*scale,0);
    g.add(rim);
    const inset=new THREE.Mesh(new THREE.OctahedronGeometry(0.59*scale),amberCore);
    inset.position.copy(rim.position);
    inset.scale.x=0.33;
    g.add(inset);
  });
  g.add(shaft, pommel, head, centerBand);
  return g;
}

/**
 * Spawns 25 RADICALLY DISTINCT, FLUID GLSL-SHADER-DRIVEN SCULPTED 3D VFX (5 Elements x 5 Unique Archetypes)!
 */
// One draw call for airborne fragments. Initial direction and gravity vary between
// hot sparks, fluttering petals, spray, metal shards and stones.
function castFragments(addEffect, element, idx, origin, forward) {
  const { id, colorHex } = element;
  const count = (compactDevice ? 16 : 36) + idx * 6;
  const mat = new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex,
    emissiveIntensity: id === 'tho' ? 0.16 : 1.15, roughness: 0.32, metalness: id === 'kim' ? 0.66 : 0.1 });
  const geo = id === 'tho' ? new THREE.DodecahedronGeometry(1) :
    id === 'thuy' ? new THREE.SphereGeometry(1,7,5) : new THREE.OctahedronGeometry(1);
  if (id === 'moc') {
    const p=geo.attributes.position;
    for (let i=0;i<p.count;i++) p.setZ(i,p.getZ(i)+p.getY(i)**2);
    geo.computeVertexNormals();
  }
  const fragments = new THREE.InstancedMesh(geo, mat, count);
  fragments.position.copy(origin);
  fragments.frustumCulled = false;
  const piece = new THREE.Object3D();
  const velocity = [];
  const gravity = { kim: 14, moc: 5, thuy: 17, hoa: 3, tho: 23 }[id];
  for (let i=0;i<count;i++) {
    const a = i*2.39996;
    const v = 1.3 + (i%7)*0.48 + idx*0.35;
    const speed = idx === 0 ? 6 : idx === 1 ? 3 : 1.5;
    velocity.push(new THREE.Vector3(Math.sin(a)*v,1.8+(i*13%8)*0.75,Math.cos(a)*v).addScaledVector(forward,speed));
    fragments.setColorAt(i,new THREE.Color(i%3===0 ? 0xffe7ab : 0xffffff));
  }
  const length = {kim:5.2,moc:1.8,thuy:1.7,hoa:3.1,tho:1.2}[id];
  const tangent = new THREE.Vector3(), axis = new THREE.Vector3(0,1,0);
  addEffect(fragments,1.05+idx*0.1,(dt,age,life)=>{
    for (let i=0;i<count;i++) {
      const t = Math.max(0,age-(i%6)*0.028);
      const v = velocity[i];
      piece.position.copy(v).multiplyScalar(t);
      piece.position.y -= gravity*t*t*0.5;
      if (id==='moc') piece.position.x += Math.sin(7*t+i)*t*0.7;
      const scale = piece.position.y < -1.2 ? 0 : (id==='tho'?0.155:0.055) *
        Math.min(1,t*18) * Math.max(0,1-age/life);
      piece.scale.set(scale,scale*length,scale*(id==='moc'?0.24:0.8));
      if (id==='tho' || id==='moc') piece.rotation.set(i+age*4,i*1.7,age*6.5);
      else {
        tangent.copy(v);
        tangent.y -= gravity*t;
        piece.quaternion.setFromUnitVectors(axis,tangent.normalize());
      }
      piece.updateMatrix();
      fragments.setMatrixAt(i,piece.matrix);
    }
    fragments.instanceMatrix.needsUpdate=true;
  });
}

export function spawnBespokeSkillVFX({ scene, vfxEffects, element, skillIdx, playerPos, playerFacing, travelDistance, groundAt, focus,weaponTier=5 }) {
  const assets = getVFXAssets();
  const fwd = new THREE.Vector3(Math.sin(playerFacing), 0, Math.cos(playerFacing));
  const right = new THREE.Vector3(fwd.z, 0, -fwd.x);
  const origin = playerPos.clone().add(new THREE.Vector3(0, 1.46, 0));

  const addEffect = (mesh, maxAge, update) => {
    scene.add(mesh);
    vfxEffects.push({ mesh, age: 0, maxAge, update });
  };

  const rank=skillIdx===4?3:skillIdx===3?(weaponTier>=4?2:1):1;
  if (skillIdx>=3 && ['kim', 'moc', 'tho'].includes(element.id)) {
    summonGuardian(addEffect, element.id, playerPos, playerFacing, groundAt,rank);
  }
  castFragments(addEffect, element, skillIdx, origin, fwd);

  // Layer contact debris at the strike point, timed to the actual swing, dash or eruption.
  const impact = (distance,delay,size,kind,offset=0) => {
    const group=new THREE.Group();
    group.position.copy(playerPos).addScaledVector(fwd,distance).addScaledVector(right,offset);
    if (groundAt) group.position.y=groundAt(group.position.x,group.position.z);
    group.position.y+=0.18;
    const scatter=burst(group,element.colorHex,size,kind);
    group.visible=false;
    addEffect(group,delay+0.88,(dt,age,life)=>{
      group.visible=age>delay;
      if(group.visible) scatter((age-delay)/(life-delay));
    });
  };
  const projectile = (mesh,life,update,width) => {
    const root=new THREE.Group();
    root.add(mesh);
    const wake=trail(root,element.colorHex,width);
    addEffect(root,life,(dt,age,ma)=>{
      update(dt,age,ma);
      wake(mesh.position,dt,mesh.visible?Math.min(1,(ma-age)*6):0);
    });
  };

  // Intricate glowing Arcane Magic Circle Ground Decal (Replaces flat plain RingGeometry!)
  const addRuneGround = (center, elemId, radius, maxAge, yOff = 0.08) => {
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(radius * 2, radius * 2),
      new THREE.MeshBasicMaterial({
        map: assets.runes[elemId] || assets.runes.kim,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    plane.rotation.x = -Math.PI / 2;
    plane.position.set(center.x, (groundAt?.(center.x,center.z) ?? center.y) + yOff, center.z);
    addEffect(plane, maxAge, (dt, age, ma) => {
      const p = age / ma;
      const sc = p < 0.15 ? 0.35 + (p / 0.15) * 0.65 : 1 + p * 0.2;
      plane.scale.setScalar(sc);
      plane.rotation.z += dt * 0.9;
      plane.material.opacity = Math.max(0, 0.92 * (1 - Math.max(0, (p - 0.55) / 0.45)));
    });
  };

  const id = element.id;

  // =========================================================================
  // 1. HỆ KIM — KIẾM SĨ BẬC THẦY (Anime Painterly Crescent Slashes & Relic Swords!)
  // =========================================================================
  if (id === 'kim') {
    if (skillIdx === 0) {
      // [1] Hoàng Kim Thập Tự Trảm: Twin Razor-Tapered Anime Crescent Slash Blades crossed in a radiant X + Starburst!
      const xSlash = new THREE.Group();
      const slashMat = createEnergyRibbonShader(0xf5c542, 0xffffff);
      const bladeGeo = createAnimeSlashBladeGeo(1.95, Math.PI * 0.92, 0.95, 36);

      [-0.72, 0.72].forEach((tilt) => {
        const arc = new THREE.Mesh(bladeGeo, slashMat);
        arc.rotation.z = tilt;
        xSlash.add(arc);
      });
      const flare = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.starFlares.kim, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      flare.scale.set(1.12,1.12,1);
      flare.material.opacity=0.54;
      flare.position.set(0, 0, 1.85);
      xSlash.add(flare);

      for (let i = 0; i < 8; i++) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.glowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
        sp.scale.set(0.14,0.14,1);
        sp.position.set(((i % 4) - 1.5) * 0.75, ((i % 2) - 0.5) * 0.95, 0.6 - i * 0.25);
        xSlash.add(sp);
      }
      xSlash.position.copy(origin).addScaledVector(fwd, 0.8);
      xSlash.rotation.y = playerFacing;
      addEffect(xSlash, 0.62, (dt, age, ma) => {
        slashMat.uniforms.uTime.value = age;
        slashMat.uniforms.uOpacity.value = Math.max(0, 1 - Math.max(0, (age / ma - 0.52) / 0.48));
        xSlash.position.addScaledVector(fwd, 18.0 * dt);
        xSlash.scale.setScalar(1 + (age / ma) * 0.6);
      });
    } else if (skillIdx === 1) {
      // [2] Thuấn Bộ Kiếm Ảnh: Sweeping Anime Golden Dash Ribbon + 3 Razor Crescent Sword-Flash Afterimages (ZERO stickmen!)
      const dashGroup = new THREE.Group();
      dashGroup.position.copy(playerPos);
      dashGroup.rotation.y = playerFacing;

      const trailMat = createEnergyRibbonShader(0xf5c542, 0xfff8cc);
      const ribbonPts = [
        new THREE.Vector3(0, 1.2, 0.2),
        new THREE.Vector3(-0.35, 1.32, 3.6),
        new THREE.Vector3(0.35, 1.25, 7.2),
        new THREE.Vector3(0, 1.35, 10.6)
      ];
      dashGroup.add(new THREE.Mesh(createTaperedOrganicTube(ribbonPts, 0.08, 0.34, 28, 8), trailMat));

      const flashArcGeo = createAnimeSlashBladeGeo(1.75, Math.PI * 0.82, 0.72, 28);
      for (let i = 0; i < 3; i++) {
        const zOff = 2.2 + i * 3.1;
        const slashEcho = new THREE.Group();
        slashEcho.position.set(i % 2 === 0 ? -0.45 : 0.45, 1.35, zOff);

        const sw = createSculptedSword(0.95);
        sw.position.set(0.35, -0.1, 0.2);
        sw.rotation.set(1.12, 0, i % 2 === 0 ? -0.85 : 0.85);

        const crescent = new THREE.Mesh(flashArcGeo, trailMat);
        crescent.rotation.set(0.2, 0, i % 2 === 0 ? 0.58 : -0.58);

        const star = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.starFlares.kim, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
        star.scale.set(1.2,1.2,1);
        slashEcho.add(sw, crescent, star);
        dashGroup.add(slashEcho);
      }

      addEffect(dashGroup, 1.15, (dt, age, ma) => {
        trailMat.uniforms.uTime.value = age;
        trailMat.uniforms.uOpacity.value = Math.max(0, 1 - age / ma);
        dashGroup.scale.set(1, 1, Math.min(1, age / 0.19) * (travelDistance ?? 10) / 10);
      });
    } else if (skillIdx === 2) {
      // [3] Thạch Kiếm Luân Hồi: 6 Smooth Beveled Stone-Gold Flying Swords launching with glowing golden trails!
      const wingCenter = origin.clone().addScaledVector(fwd, -0.55);
      for (let i = 0; i < 6; i++) {
        const spread = (i - 2.5) * 0.34;
        const sideOffset = (i - 2.5) * 0.62;
        const heightOffset = 1.25 - Math.abs(i - 2.5) * 0.24;
        const sw = createSculptedSword(0.82);
        sw.rotation.order='YXZ';
        const tailGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.glowTex, transparent: true, blending: THREE.AdditiveBlending, opacity: 0.7, depthWrite: false }));
        tailGlow.scale.set(0.85, 0.85, 1);
        sw.add(tailGlow);

        const startPos = wingCenter.clone().addScaledVector(right, sideOffset);
        startPos.y = playerPos.y + heightOffset + 0.8;
        sw.position.copy(startPos);
        sw.lookAt(startPos.clone().addScaledVector(fwd, 12));
        sw.rotateX(Math.PI / 2);

        const launchTime = 0.42 + i * 0.11;
        projectile(sw, 1.55, (dt, age, ma) => {
          if (age < launchTime) {
            sw.position.y = startPos.y + Math.sin(age * 8 + i) * 0.1;
            sw.rotation.z = spread * 0.35;
          } else {
            const dir = fwd.clone().addScaledVector(right, -spread * 0.12).normalize();
            sw.position.addScaledVector(dir, 26 * dt);
            sw.rotateY(dt * 10);
            if (age > ma - 0.28) sw.scale.setScalar(Math.max(0.01, (ma - age) / 0.28));
          }
        },0.094);
      }
    } else if (skillIdx === 3) {
      // [Q] Cự Thạch Trảm Thiên: 8m Beveled Greatsword Cleave -> Glowing Jagged Golden Energy Fissure Decal!
      impact(6.6,0.3,3.8,'sparks');
      const cleaveGroup = new THREE.Group();
      cleaveGroup.position.copy(playerPos).addScaledVector(fwd, 1.4);
      cleaveGroup.rotation.y = playerFacing;

      const giantSw = createSculptedSword(3.3);
      giantSw.position.set(0, 2.2, 0);
      giantSw.rotation.x = -0.95;
      cleaveGroup.add(giantSw);

      const riftGroup = new THREE.Group();
      const fissureDecal = new THREE.Mesh(
        new THREE.PlaneGeometry(3.8, 12.6),
        new THREE.MeshBasicMaterial({ map: assets.goldFissureTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      fissureDecal.rotation.x = -Math.PI / 2;
      fissureDecal.position.set(0, 0.08, 6.2);
      riftGroup.add(fissureDecal);

      const shardMat = new THREE.MeshPhysicalMaterial({ color: 0xf5c542, emissive: 0xd99b26, emissiveIntensity: 1.05, metalness: 0.82, roughness: 0.18, clearcoat: 1.0 });
      for (let s = 0; s < 8; s++) {
        const bladeTooth = new THREE.Mesh(createOrganicCrystalSpireGeo(0.46, 2.2 + (s % 3) * 0.75, s + 1), shardMat);
        bladeTooth.position.set(s % 2 === 0 ? -0.95 : 0.95, 0, 1.8 + s * 1.25);
        bladeTooth.rotation.z = s % 2 === 0 ? 0.28 : -0.28;
        riftGroup.add(bladeTooth);
      }
      const cleaveFlare = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.starFlares.kim, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      cleaveFlare.scale.set(2.34,2.34,1);
      cleaveFlare.position.set(0, 1.4, 5.2);
      riftGroup.add(cleaveFlare);
      riftGroup.scale.set(1, 0.01, 0.01);
      cleaveGroup.add(riftGroup);

      addEffect(cleaveGroup, 1.85, (dt, age, ma) => {
        const swingP = Math.min(1, age / 0.36);
        const eased = 1 - Math.pow(1 - swingP, 3);
        giantSw.rotation.x = -0.95 + eased * 2.48;
        if (age >= 0.3) {
          const rP = Math.min(1, (age - 0.3) / 0.26);
          riftGroup.scale.set(1, rP, rP);
        }
        if (age > ma - 0.4) cleaveGroup.scale.setScalar(Math.max(0.01, (ma - age) / 0.4));
      });
    } else {
      // [R] Đỉnh Đá Mẹ Phán Quyết: Glowing Sky Rune Seal -> Colossal Beveled Motherstone Excalibur + 12 Crystal Pillars!
      impact(5.5,0.6,6.4,'sparks');
      const impactPos = playerPos.clone().addScaledVector(fwd, 5.5);
      if (groundAt) impactPos.y = groundAt(impactPos.x,impactPos.z);
      addRuneGround(impactPos, 'kim', 8.5, 2.4);

      const skySeal = new THREE.Mesh(
        new THREE.PlaneGeometry(11.5, 11.5),
        new THREE.MeshBasicMaterial({ map: assets.runes.kim, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false })
      );
      skySeal.rotation.x = Math.PI / 2;
      skySeal.position.set(impactPos.x, impactPos.y + 11.4, impactPos.z);
      addEffect(skySeal, 2.4, (dt, age, ma) => {
        skySeal.rotation.z += dt * 1.8;
        skySeal.material.opacity = Math.max(0, 0.92 * (1 - age / ma));
      });

      const colossalBlade = createSculptedSword(4.2);
      colossalBlade.rotation.x = Math.PI;
      colossalBlade.position.set(impactPos.x, impactPos.y + 18.5, impactPos.z);
      addEffect(colossalBlade, 2.6, (dt, age, ma) => {
        const dropP = Math.min(1, age / 0.45);
        colossalBlade.position.y = impactPos.y + 18.5 - dropP * dropP * 9.8;
        if (age > ma - 0.45) colossalBlade.scale.setScalar(Math.max(0.01, (ma - age) / 0.45));
      });

      const monoMat = new THREE.MeshPhysicalMaterial({ color: 0x3b3326, emissive: 0xeab308, emissiveIntensity: 0.72, metalness: 0.85, roughness: 0.2, clearcoat: 1.0 });
      const burstGroup = new THREE.Group();
      burstGroup.position.copy(impactPos);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const r = i % 2 === 0 ? 4.8 : 7.0;
        const pillar = new THREE.Mesh(createOrganicCrystalSpireGeo(0.75, 4.2 + (i % 3) * 1.4, i + 11), monoMat);
        pillar.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
        pillar.rotation.z = -Math.cos(a) * 0.34;
        pillar.rotation.x = Math.sin(a) * 0.34;
        burstGroup.add(pillar);
      }
      const ultFlare = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.starFlares.kim, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      ultFlare.scale.set(4.42,4.42,1);
      ultFlare.position.y = 2.6;
      burstGroup.add(ultFlare);
      burstGroup.scale.setScalar(0.01);
      addEffect(burstGroup, 2.5, (dt, age, ma) => {
        if (age < 0.42) return;
        const p = Math.min(1, (age - 0.42) / 0.25);
        const fade = age > ma - 0.45 ? Math.max(0.01, (ma - age) / 0.45) : 1;
        burstGroup.scale.setScalar(p * fade);
      });
    }
    return;
  }

  // =========================================================================
  // 2. HỆ MỘC — PHÁP SƯ THIÊN NHIÊN
  // =========================================================================
  if (id === 'moc') {
    const vineMat = new THREE.MeshStandardMaterial({ color: 0x16803c, emissive: 0x15803d, emissiveIntensity: 0.58, roughness: 0.52 });

    if (skillIdx === 0) {
      // [1] Hạt Giống Nở Rộ
      impact(7.2,0.41,2.65,'pollen');
      const landPos = playerPos.clone().addScaledVector(fwd, 7.2);
      if (groundAt) landPos.y = groundAt(landPos.x, landPos.z);
      const seedOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 16, 14),
        new THREE.MeshStandardMaterial({ color: 0x86efac, emissive: 0x22c55e, emissiveIntensity: 1.5 })
      );
      seedOrb.position.copy(origin);
      projectile(seedOrb, 0.42, (dt, age, ma) => {
        const u = Math.min(1, age / ma);
        seedOrb.position.lerpVectors(origin, landPos, u);
        seedOrb.position.y += 4 * u * (1 - u) * 3.1;
      },0.13);

      addRuneGround(landPos, 'moc', 2.8, 1.35);
      const bloomCluster = new THREE.Group();
      bloomCluster.position.copy(landPos);
      bloomCluster.add(createBloomingLotus(1.85));
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.4;
        const sub = createBloomingLotus(1.05);
        sub.position.set(Math.cos(a) * 1.45, 0.02, Math.sin(a) * 1.45);
        bloomCluster.add(sub);
      }
      for (let l = 0; l < 12; l++) {
        const lf = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.leafTex, transparent: true, depthWrite: false }));
        const a = (l / 12) * Math.PI * 2;
        lf.scale.set(0.75, 0.75, 1);
        lf.position.set(Math.cos(a) * 1.65, 0.8 + (l % 3) * 0.55, Math.sin(a) * 1.65);
        bloomCluster.add(lf);
      }
      bloomCluster.scale.setScalar(0.01);
      addEffect(bloomCluster, 1.35, (dt, age, ma) => {
        if (age < 0.36) return;
        const p = Math.min(1, (age - 0.36) / 0.22);
        const fade = age > ma - 0.3 ? Math.max(0.01, (ma - age) / 0.3) : 1;
        bloomCluster.scale.setScalar(p * fade);
        bloomCluster.rotation.y += dt * 0.7;
      });
    } else if (skillIdx === 1) {
      // [2] Tường Gai Trường Sinh: Lush Curved Intertwined Botanical Vine & Blossom Wall (Tapered vines + dense foliage!)
      impact(4.4,0.21,3.2,'pollen');
      const wallGroup = new THREE.Group();
      wallGroup.position.copy(playerPos).addScaledVector(fwd, 4.4);
      wallGroup.rotation.y = playerFacing;

      for (let arch = 0; arch < 7; arch++) {
        const u = (arch - 3) / 3;
        const xBase = u * 3.8;
        const zCurve = -u * u * 1.35;
        const h = 3.2 - Math.abs(u) * 0.72;
        const pts = [
          new THREE.Vector3(xBase - 0.55, 0, zCurve),
          new THREE.Vector3(xBase - 0.2, h * 0.68, zCurve + 0.22),
          new THREE.Vector3(xBase + 0.18, h, zCurve - 0.08),
          new THREE.Vector3(xBase + 0.58, h * 0.45, zCurve + 0.18),
          new THREE.Vector3(xBase + 0.72, 0, zCurve)
        ];
        wallGroup.add(new THREE.Mesh(createTaperedOrganicTube(pts, 0.18, 0.11, 24, 9), vineMat));

        const leafSpr = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.leafClusterTex, transparent: true, depthWrite: false }));
        leafSpr.scale.set(2.2, 2.2, 1);
        leafSpr.position.set(xBase + 0.1, h * 0.78, zCurve + 0.15);
        wallGroup.add(leafSpr);

        const fl = createBloomingLotus(0.68);
        fl.position.set(xBase, h * 0.52, zCurve + 0.32);
        fl.rotation.x = Math.PI / 2.2;
        wallGroup.add(fl);
      }

      wallGroup.scale.set(1, 0.02, 1);
      addEffect(wallGroup, 2.6, (dt, age, ma) => {
        const p = age / ma;
        const grow = p < 0.18 ? p / 0.18 : p > 0.8 ? Math.max(0.01, (1 - p) / 0.2) : 1;
        wallGroup.scale.set(1, grow, 1);
      });
    } else if (skillIdx === 2) {
      // [3] Suối Nguồn Thanh Tẩy: Radiant Botanical Cathedral Sanctuary Dome + Healing Mist + Arcane Ground Circle!
      addRuneGround(playerPos, 'moc', 3.9, 3.6);
      impact(0,0.43,3.9,'pollen');
      const dome = new THREE.Group();
      dome.position.copy(playerPos);

      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI;
        const pts = [];
        for (let s = 0; s <= 16; s++) {
          const ang = (s / 16) * Math.PI;
          pts.push(new THREE.Vector3(Math.cos(a) * Math.cos(ang) * 3.4, Math.sin(ang) * 4.2, Math.sin(a) * Math.cos(ang) * 3.4));
        }
        dome.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.095, 10, false), vineMat));
      }

      const domeMat = createEnergyRibbonShader(0x22c55e, 0xd9f99d);
      const shell = new THREE.Mesh(new THREE.SphereGeometry(3.38, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.5), domeMat);
      dome.add(shell);

      const crownLotus = createBloomingLotus(1.45);
      crownLotus.position.y = 4.15;
      dome.add(crownLotus);

      const motes = [];
      for (let m = 0; m < 10; m++) {
        const bf = createButterflyMesh(m % 2 === 0 ? 0x86efac : 0xfef08a);
        const a = (m / 10) * Math.PI * 2;
        dome.add(bf);
        motes.push({ bf, a, r: 1.4 + (m % 3) * 0.65, yOff: (m % 4) * 0.85 });
      }

      addEffect(dome, 3.6, (dt, age, ma) => {
        domeMat.uniforms.uTime.value = age;
        domeMat.uniforms.uOpacity.value = 0.35;
        const p = age / ma;
        const sc = p < 0.16 ? p / 0.16 : p > 0.82 ? Math.max(0.01, (1 - p) / 0.18) : 1;
        dome.scale.setScalar(sc);
        crownLotus.rotation.y += dt * 1.4;
        for (const m of motes) {
          const ang = m.a + age * 1.6;
          m.bf.position.set(Math.cos(ang) * m.r, 0.4 + ((age * 1.3 + m.yOff) % 3.2), Math.sin(ang) * m.r);
          m.bf.rotation.y = -ang;
          const flap = Math.sin(age * 16 + m.a) * 0.78;
          m.bf.userData.leftW.rotation.y = flap;
          m.bf.userData.rightW.rotation.y = Math.PI - flap;
        }
      });
    } else if (skillIdx === 3) {
      // [Q] Cánh Đồng Rễ Cổ Thụ: 6 Tapered Organic Crawling Tree Roots + Curling Coiled Snare Vines + Glowing Spores!
      impact(9,0.63,4.7,'pollen');
      const rootField = new THREE.Group();
      rootField.position.copy(playerPos);
      rootField.rotation.y = playerFacing;
      const newLeaf = new THREE.MeshStandardMaterial({color:0x96df49,emissive:0x295316,roughness:.46});
      const blade = new THREE.SphereGeometry(1,9,6).scale(.117,.34,.045).translate(0,.27,0);

      for (let r = 0; r < 6; r++) {
        const spread = ((r - 2.5) / 2.5) * 1.18;
        const pts = [];
        for (let s = 0; s <= 14; s++) {
          const d = 0.8 + s * 0.92;
          const wiggle = Math.sin(s * 0.75 + r * 1.3) * 0.65;
          pts.push(new THREE.Vector3(Math.sin(spread) * d + Math.cos(spread) * wiggle, 0.12 + Math.abs(Math.sin(s * 0.65 + r)) * 0.68, Math.cos(spread) * d - Math.sin(spread) * wiggle));
        }
        rootField.add(new THREE.Mesh(createTaperedOrganicTube(pts, 0.182, 0.048, 32, 9), vineMat));
        for(let j=1;j<pts.length;j+=2) {
          const node=pts[j];
          for (const side of [-1,1]) {
            const leaf=new THREE.Mesh(blade,side>0?newLeaf:vineMat);
            leaf.position.copy(node);
            leaf.rotation.order='YXZ';
            leaf.rotation.y=spread+j*.45;
            leaf.rotation.z=side*(.66+.38*Math.cos(j+r));
            rootField.add(leaf);
          }
        }

        const endPt = pts[pts.length - 1];
        const snarePts = [];
        for (let k = 0; k <= 14; k++) {
          const u = k / 14;
          const a = u * Math.PI * 3.5;
          const rad = 0.68 * (1 - u * 0.68);
          snarePts.push(new THREE.Vector3(endPt.x + Math.cos(a) * rad, u * 3.5, endPt.z + Math.sin(a) * rad));
        }
        rootField.add(new THREE.Mesh(createTaperedOrganicTube(snarePts, 0.14, 0.02, 24, 8), vineMat));
        const tipFlower = createBloomingLotus(1.0);
        tipFlower.position.set(endPt.x, 0.08, endPt.z);
        rootField.add(tipFlower);
      }
      batchRigid(rootField);
      rootField.scale.setScalar(0.05);
      addEffect(rootField, 2.3, (dt, age, ma) => {
        const p = age / ma;
        const grow = p < 0.26 ? p / 0.26 : p > 0.78 ? Math.max(0.01, (1 - p) / 0.22) : 1;
        rootField.scale.setScalar(grow);
      });
    } else {
      // [R] Cây Thế Giới Khởi Nguyên: 15m Tapered Luminous World Tree + 8 Tapered Glowing Roots + Leaf Rain + 18 Butterflies!
      addRuneGround(playerPos, 'moc', 9.0, 3.2);
      impact(5.6,0.52,7.4,'pollen');
      const treeGroup = new THREE.Group();
      treeGroup.position.copy(playerPos).addScaledVector(fwd, 5.6);
      if (groundAt) treeGroup.position.y = groundAt(treeGroup.position.x,treeGroup.position.z);

      const barkGlow = new THREE.MeshStandardMaterial({ color: 0x6ee7b7, emissive: 0x16a34a, emissiveIntensity: 0.88, roughness: 0.34, transparent: true, opacity: 0.94 });
      const trunkPts = [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0.45, 4.2, 0.25),
        new THREE.Vector3(-0.3, 8.6, -0.15),
        new THREE.Vector3(0, 12.6, 0)
      ];
      treeGroup.add(new THREE.Mesh(createTaperedOrganicTube(trunkPts, 1.15, 0.42, 26, 14), barkGlow));

      for (let r = 0; r < 8; r++) {
        const a = (r / 8) * Math.PI * 2;
        const rPts = [
          new THREE.Vector3(Math.cos(a) * 0.7, 2.2, Math.sin(a) * 0.7),
          new THREE.Vector3(Math.cos(a) * 2.8, 0.75, Math.sin(a) * 2.8),
          new THREE.Vector3(Math.cos(a + 0.18) * 5.4, 0.28, Math.sin(a + 0.18) * 5.4),
          new THREE.Vector3(Math.cos(a + 0.25) * 7.2, 0.08, Math.sin(a + 0.25) * 7.2)
        ];
        treeGroup.add(new THREE.Mesh(createTaperedOrganicTube(rPts, 0.38, 0.04, 18, 9), barkGlow));
      }

      for (let i=0;i<11;i++) {
        const a=i*2.39996;
        const reach=3.8+(i%3)*0.87;
        const h=5.5+i*0.43;
        const pts=[
          new THREE.Vector3(0,h,0),
          new THREE.Vector3(Math.cos(a)*1.8,h+1.2,Math.sin(a)*1.8),
          new THREE.Vector3(Math.cos(a)*reach,10.2+i%3,Math.sin(a)*reach),
          new THREE.Vector3(Math.cos(a+0.25)*(reach+0.82),12+i%3,Math.sin(a+0.25)*(reach+0.82))
        ];
        treeGroup.add(new THREE.Mesh(createTaperedOrganicTube(pts,0.42,0.045,16,8),barkGlow));
      }
      const canopyMat = new THREE.MeshBasicMaterial({ map: assets.leafClusterTex, alphaTest: 0.25, side: THREE.DoubleSide, transparent: true, opacity: 0.96 });
      const cardGeo = new THREE.PlaneGeometry(7.2, 7.2);
      for (let c = 0; c < 22; c++) {
        const a = (c / 22) * Math.PI * 2;
        const rad = 1.4 + (c % 4) * 1.6;
        const card = new THREE.Mesh(cardGeo, canopyMat);
        card.position.set(Math.cos(a) * rad, 11.4 + (c % 3) * 1.3, Math.sin(a) * rad);
        card.rotation.set(((c % 3) - 1) * 0.42, a, 0);
        treeGroup.add(card);
      }

      const bfs = [];
      for (let b = 0; b < 18; b++) {
        const bf = createButterflyMesh(b % 2 === 0 ? 0x86efac : 0xfde047);
        treeGroup.add(bf);
        bfs.push({ mesh: bf, a: (b / 18) * Math.PI * 2, r: 2.6 + (b % 4) * 1.5, y: 1.5 + (b % 5) * 2.0 });
      }
      const rainLeaves = [];
      for (let l = 0; l < 18; l++) {
        const lf = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.leafTex, transparent: true, depthWrite: false }));
        lf.scale.set(0.68, 0.68, 1);
        treeGroup.add(lf);
        rainLeaves.push({ lf, a: (l / 18) * Math.PI * 2, r: 1.8 + (l % 4) * 1.7, phase: l * 0.6 });
      }

      treeGroup.scale.setScalar(0.05);
      addEffect(treeGroup, 3.2, (dt, age, ma) => {
        const p = age / ma;
        const grow = p < 0.22 ? p / 0.22 : p > 0.78 ? Math.max(0.01, (1 - p) / 0.22) : 1;
        treeGroup.scale.setScalar(grow);
        treeGroup.rotation.y += dt * 0.22;
        for (const b of bfs) {
          const ang = b.a + age * 1.8;
          b.mesh.position.set(Math.cos(ang) * (b.r + age * 0.8), b.y + Math.sin(age * 4 + b.a) * 0.55, Math.sin(ang) * (b.r + age * 0.8));
          const flap = Math.sin(age * 18 + b.a) * 0.82;
          b.mesh.userData.leftW.rotation.y = flap;
          b.mesh.userData.rightW.rotation.y = Math.PI - flap;
        }
        for (const rl of rainLeaves) {
          const dropY = 11.2 - ((age * 3.8 + rl.phase * 2.4) % 10.6);
          rl.lf.position.set(Math.cos(rl.a + age) * rl.r, Math.max(0.2, dropY), Math.sin(rl.a + age) * rl.r);
        }
      });
    }
    return;
  }

  // =========================================================================
  // 3. HỆ THỦY — HẢI CHIẾN LƯỚT SÓNG (Fluid Ocean GLSL Shaders!)
  // =========================================================================
  if (id === 'thuy') {
    if (skillIdx === 0) {
      // [1] Đinh Ba Liên Hoàn Thích: 3 Staggered Sculpted Helical Hydro Tridents!
      [-0.65, 0.65, 0].forEach((sideOff, idx) => {
        const tri = createHydroTrident(idx === 2 ? 1.15 : 0.85);
        const hPts = [];
        for (let s = 0; s <= 16; s++) {
          const u = s / 16;
          const a = u * Math.PI * 4;
          hPts.push(new THREE.Vector3(Math.cos(a) * 0.28, -0.8 + u * 2.7, Math.sin(a) * 0.28));
        }
        tri.add(new THREE.Mesh(
          createTaperedOrganicTube(hPts, 0.015, 0.055, 24, 6),
          new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.88, blending: THREE.AdditiveBlending })
        ));
        const start = origin.clone().addScaledVector(right, sideOff);
        tri.position.copy(start);
        tri.lookAt(start.clone().add(fwd));
        tri.rotateX(Math.PI / 2);
        const delay = idx * 0.09;
        projectile(tri, 0.78, (dt, age, ma) => {
          if (age < delay) { tri.visible = false; return; }
          tri.visible = true;
          tri.position.addScaledVector(fwd, 23 * dt);
          tri.rotateY(dt * 11);
          if (age > ma - 0.18) tri.scale.setScalar(Math.max(0.01, (ma - age) / 0.18));
        },0.12);
      });
    } else if (skillIdx === 1) {
      // [2] Lướt Sóng Bạch Triều: Hokusai-Style Curling S-Curve GLSL Ocean Wave Crest + Sparkling Sea-Spray Mist!
      impact(travelDistance ?? 11,0.62,3.1,'water');
      const waveMat = createFluidWaterShader();
      const waveGroup = new THREE.Group();
      const waveArc = new THREE.Mesh(createCurlingWaveGeo(4.8, 2.8, 2.6, 22, 16), waveMat);
      waveArc.position.set(0, 0.05, 0.6);
      waveGroup.add(waveArc);
      const spray = seaSpray(waveArc,waveArc.geometry,22,16);
      waveGroup.position.copy(playerPos);
      waveGroup.rotation.y = playerFacing;

      addEffect(waveGroup, 0.95, (dt, age, ma) => {
        spray(age);
        waveMat.uniforms.uTime.value = age;
        waveMat.uniforms.uOpacity.value = Math.max(0, 1 - (age / ma) * 0.6);
        waveGroup.position.copy(playerPos).addScaledVector(fwd, (travelDistance ?? 11) * Math.min(1, age / 0.81));
        const s = 1 + age * 0.45;
        waveGroup.scale.set(s, Math.max(0.18, 1 - (age / ma) * 0.38), s);
      });
    } else if (skillIdx === 2) {
      // [3] Thủy Long Song Quyển: TWO Smooth Tapered GLSL Water Dragons spiraling forward!
      const dragonsGroup = new THREE.Group();
      dragonsGroup.position.copy(playerPos).add(new THREE.Vector3(0, 1.85, 0));
      dragonsGroup.rotation.y = playerFacing;

      const d1 = createSculptedWaterDragon(1.08);
      const d2 = createSculptedWaterDragon(1.08);
      dragonsGroup.add(d1, d2);

      const helixPts = [];
      for (let s = 0; s <= 24; s++) {
        const u = s / 24;
        helixPts.push(new THREE.Vector3(Math.cos(u * Math.PI * 4) * 1.25, Math.sin(u * Math.PI * 4) * 0.9, u * 5.0));
      }
      const wakeRibbon = new THREE.Mesh(
        createTaperedOrganicTube(helixPts, 0.02, 0.1, 32, 7),
        new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending })
      );
      dragonsGroup.add(wakeRibbon);

      addEffect(dragonsGroup, 1.35, (dt, age, ma) => {
        d1.userData.swim(age*9);
        d2.userData.swim(age*9+Math.PI);
        const dist = age * 12.5;
        const spin = age * 6.5;
        d1.position.set(Math.cos(spin) * 1.25, Math.sin(spin) * 0.75, dist + 2.2);
        d2.position.set(Math.cos(spin + Math.PI) * 1.25, Math.sin(spin + Math.PI) * 0.75, dist + 2.2);
        wakeRibbon.position.z = Math.max(0, dist - 2.6);
        wakeRibbon.rotation.z = spin * 0.6;
        const growth = Math.min(1, age*5, (ma-age)/0.3);
        d1.scale.setScalar(1.08*growth);
        d2.scale.setScalar(1.08*growth);
        wakeRibbon.material.opacity = 0.44*growth;
      });
    } else if (skillIdx === 3) {
      // [Q] Thủy Trụ Phóng Không: Translucent Fluid GLSL Ocean Geyser Column + Splash Mist Crown!
      addRuneGround(playerPos, 'thuy', 5.2, 1.85);
      const geyserMat = createFluidWaterShader();
      impact(0,0.1,6.3,'water');
      const current=createSculptedWaterDragon(1.42,rank);
      addEffect(current,2.15,(dt,t,life)=>{
        const u=t/life,a=playerFacing+u*6.28;
        current.userData.swim(t*7);
        current.position.copy(playerPos).addScaledVector(fwd,4);
        current.position.x+=3.2*Math.sin(a);
        current.position.z+=3.2*Math.cos(a);
        current.position.y+=1.34+4.6*Math.sin(Math.PI*u);
        current.rotation.set(-.45*Math.cos(Math.PI*u),a+1.57,.24,'YXZ');
        current.scale.setScalar((1+.3*rank)*Math.min(1,u*6,(1-u)*5));
      });
      const geyser = new THREE.Group();
      geyser.position.copy(playerPos);

      const column = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 2.2, 8.8, 28, 10, true), geyserMat);
      column.position.y = 4.4;
      geyser.add(column);

      for (let r = 0; r < 2; r++) {
        const pts = [];
        for (let s = 0; s <= 24; s++) {
          const u = s / 24;
          const a = u * Math.PI * 5 + r * Math.PI;
          const rad = 2.15 - u * 0.85;
          pts.push(new THREE.Vector3(Math.cos(a) * rad, u * 8.8, Math.sin(a) * rad));
        }
        geyser.add(new THREE.Mesh(
          createTaperedOrganicTube(pts, 0.2, 0.04, 36, 8),
          new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending })
        ));
      }
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 2.0, 2.8, 28, 4, true), geyserMat);
      crown.position.y = 1.4;
      geyser.add(crown);

      addEffect(geyser, 1.85, (dt, age, ma) => {
        geyserMat.uniforms.uTime.value = age;
        geyser.rotation.y += dt * 4.2;
        const p = age / ma;
        const rise = p < 0.18 ? p / 0.18 : p > 0.76 ? Math.max(0.01, (1 - p) / 0.24) : 1;
        geyser.scale.set(1 + p * 0.28, rise, 1 + p * 0.28);
      });
    } else {
      // [R] Sóng Thần Leviathan: COLOSSAL Hokusai-Curling GLSL Tsunami Crest + Giant Tapered Sapphire Leviathan!
      for(const x of [-6,0,6]) impact(10,0.95,6.2,'water',x);
      const tsunamiMat = createFluidWaterShader();
      const tsunami = new THREE.Group();
      tsunami.position.copy(playerPos).addScaledVector(fwd, 2.5);
      tsunami.rotation.y = playerFacing;

      const wallBody = new THREE.Mesh(createCurlingWaveGeo(20.5, 9.2, 7.6, 32, 22), tsunamiMat);
      wallBody.position.set(0, 0.1, 0.5);
      tsunami.add(wallBody);

      const leviathan = createSculptedWaterDragon(2.25,3);
      leviathan.position.set(0, 6.8, 3.6);
      leviathan.rotation.x = 0.32;
      tsunami.add(leviathan);

      const spray=seaSpray(wallBody,wallBody.geometry,32,22);
      tsunami.scale.setScalar(0.2);
      addEffect(tsunami, 2.4, (dt, age, ma) => {
        spray(age);
        leviathan.userData.swim(age*6);
        tsunamiMat.uniforms.uTime.value = age;
        const p = age / ma;
        const grow = p < 0.2 ? p / 0.2 : p > 0.8 ? Math.max(0.01, (1 - p) / 0.2) : 1;
        tsunami.scale.setScalar(grow);
        tsunami.position.addScaledVector(fwd, 7.2 * dt);
        // Curl the dragon across the leading face of the wave before it dives.
        const turn = THREE.MathUtils.smoothstep(p, .48, .92);
        leviathan.rotation.order = 'YXZ';
        leviathan.rotation.y = -2.34 + turn*2.18;
        leviathan.rotation.x = .21 + turn*.4;
        leviathan.position.set(-4.65+turn*6.2, 6.9+Math.sin(age*4.4)*.6, -1.65+turn*6);

      });
    }
    return;
  }

  // =========================================================================
  // 4. HỆ HỎA — CUNG THỦ PHƯỢNG HOÀNG (Volumetric FBM Fire Shaders!)
  // =========================================================================
  if (id === 'hoa') {
    if (skillIdx === 0) {
      // [1] Thái Dương Xuyên Tâm Tiễn: Supersonic Solar Arrow + 6 Silky Glowing Shock-Rings!
      const arr = createSculptedFireArrow(1.35);
      arr.position.copy(origin);
      arr.lookAt(origin.clone().add(fwd));
      arr.rotateX(Math.PI / 2);
      projectile(arr, 0.62, (dt) => {
        arr.position.addScaledVector(fwd, 30 * dt);
        arr.rotateY(dt * 18);
      },0.17);

      for (let r = 0; r < 6; r++) {
        const ring = new THREE.Mesh(
          new THREE.PlaneGeometry(1.4 + r * 0.25, 1.4 + r * 0.25),
          new THREE.MeshBasicMaterial({ map: assets.runes.hoa, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false })
        );
        ring.position.copy(origin).addScaledVector(fwd, 1.5 + r * 1.45);
        ring.lookAt(ring.position.clone().add(fwd));
        const delay = r * 0.04;
        ring.visible = false;
        addEffect(ring, 0.62, (dt, age, ma) => {
          if (age < delay) return;
          ring.visible = true;
          const u = (age - delay) / (ma - delay);
          ring.scale.setScalar(1 + u * 1.15);
          ring.material.opacity = Math.max(0, 0.92 * (1 - u));
        });
      }
    } else if (skillIdx === 1) {
      // [2] Phượng Vũ Hậu Nhảy: Acrobatic Backflip + 3 Turbulent GLSL Volumetric Fire Eruption Blasts!
      const magmaMat = new THREE.MeshStandardMaterial({ color: 0x3b120c, emissive: 0xff4500, emissiveIntensity: 1.5, roughness: 0.4 });
      const bombSpots = [
        { side: -1.8, dist: 3.4, det: 0.24 },
        { side: 0.0, dist: 4.8, det: 0.36 },
        { side: 1.8, dist: 3.4, det: 0.48 }
      ];
      bombSpots.forEach((b) => {
        impact(b.dist,b.det,3.3,'fire',b.side);
        const bPos = playerPos.clone().addScaledVector(fwd, b.dist).addScaledVector(right, b.side);
        const bomb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 1), magmaMat);
        bomb.position.set(bPos.x, playerPos.y + 1.8, bPos.z);

        const fireMat = createVolumetricFireShader(1.2);
        const blast = new THREE.Group();
        blast.position.set(bPos.x, playerPos.y + 0.05, bPos.z);
        const flameCol = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 1.65, 5.4, 20, 8, true), fireMat);
        flameCol.position.y = 2.7;
        const firePuff = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.firePuffTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
        firePuff.scale.set(4.2, 4.2, 1);
        firePuff.position.y = 1.6;
        blast.add(flameCol, firePuff);
        blast.visible = false;

        projectile(bomb, b.det + 0.06, (dt, age) => {
          const u = Math.min(1, age / b.det);
          bomb.position.lerpVectors(origin, bPos, u);
          bomb.position.y += 0.45 + 4 * u * (1-u) * 0.62;
          bomb.rotation.x += dt * 8;
        },0.21);

        addEffect(blast, 1.35, (dt, age, ma) => {
          if (age < b.det) return;
          blast.visible = true;
          const u = (age - b.det) / (ma - b.det);
          fireMat.uniforms.uTime.value = age;
          fireMat.uniforms.uOpacity.value = Math.max(0, 1 - u);
          const sc = u < 0.2 ? u / 0.2 : 1 + u * 0.3;
          blast.scale.setScalar(sc);
          firePuff.material.opacity = Math.max(0, 0.9 * (1 - u));
        });
      });
    } else if (skillIdx === 2) {
      // A mission receiver absorbs the beam at contact. Outdoors it travels the full 32 m.
      const beamMat = createVolumetricFireShader(1.3);
      const beamGroup = new THREE.Group();
      beamGroup.position.copy(origin).addScaledVector(fwd, 0.8);
      beamGroup.rotation.y = playerFacing;
      if (focus) {
        beamGroup.position.copy(playerPos).addScaledVector(right,0.28).addScaledVector(fwd,0.61);
        beamGroup.position.y += 1.61;
        beamGroup.lookAt(focus);
      }
      const beamLen = focus ? Math.max(0.2,beamGroup.position.distanceTo(focus)) : 32;
      const coreBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, beamLen, 16), new THREE.MeshBasicMaterial({ color: 0xfff8dc }));
      coreBeam.rotation.x = Math.PI / 2;
      coreBeam.position.z = beamLen / 2;

      const outerBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, beamLen, 22, 12, true), beamMat);
      outerBeam.rotation.x = Math.PI / 2;
      outerBeam.position.z = beamLen / 2;
      beamGroup.add(coreBeam, outerBeam);

      const turns=focus ? 2 : 5;
      for (let h = 0; h < 2; h++) {
        const pts = [];
        for (let s = 0; s <= 32; s++) {
          const u = s / 32;
          const a = u * Math.PI * 2 * turns + h * Math.PI;
          pts.push(new THREE.Vector3(Math.cos(a) * 1.05, Math.sin(a) * 1.05, u * beamLen));
        }
        beamGroup.add(new THREE.Mesh(
          createTaperedOrganicTube(pts, 0.14, 0.04, 48, 7),
          new THREE.MeshBasicMaterial({ color: 0xffb703, transparent: true, opacity: 0.88, blending: THREE.AdditiveBlending })
        ));
      }

      beamGroup.scale.set(0.1, 0.1, 0.05);
      addEffect(beamGroup, 1.45, (dt, age, ma) => {
        beamMat.uniforms.uTime.value = age;
        const p = age / ma;
        const grow = p < 0.15 ? p / 0.15 : p > 0.78 ? Math.max(0.01, (1 - p) / 0.22) : 1;
        const width = grow*(focus ? 0.26 : 0.61);
        beamGroup.scale.set(width, width, Math.min(1,p*(focus ? 3.2 : 6.5)));
        beamGroup.rotation.z += dt * 4.5;
      });
    } else if (skillIdx === 3) {
      sendPhoenix(addEffect, playerPos, playerFacing, groundAt,rank);
    } else {
      // [R] Ngũ Hỏa Sơn Phun Trào: five sculpted volcanoes erupt with fire columns and 18 magma bombs.
      sendPhoenix(addEffect,playerPos,playerFacing,groundAt,rank);
      impact(8.5,0.42,9,'fire');
      const epicenter = playerPos.clone().addScaledVector(fwd, 8.5);
      if (groundAt) epicenter.y=groundAt(epicenter.x,epicenter.z);
      addRuneGround(epicenter, 'hoa', 9.2, 2.7);
      const fireMat = createVolumetricFireShader(1.25);
      const volcGroup = new THREE.Group();
      volcGroup.position.copy(epicenter);

      const basaltMat = new THREE.MeshStandardMaterial({ color: 0x291714, emissive: 0x7a1a0a, emissiveIntensity: 0.55, roughness: 0.85 });
      const cones = [{ x: 0, z: 0, r: 2.35, h: 4.0, jetH: 11.2 }];
      for (let v = 0; v < 4; v++) {
        const a = (v / 4) * Math.PI * 2;
        cones.push({ x: Math.cos(a) * 6.0, z: Math.sin(a) * 6.0, r: 1.65, h: 2.8, jetH: 7.5 });
      }
      cones.forEach((c, ci) => {
        const cone = new THREE.Mesh(createOrganicVolcanoGeo(c.r * 0.36, c.r, c.h, ci + 3), basaltMat);
        cone.position.set(c.x, 0, c.z);
        const jet = new THREE.Mesh(new THREE.CylinderGeometry(c.r * 0.55, c.r * 0.34, c.jetH, 16, 8, true), fireMat);
        jet.position.set(c.x, c.h * 0.8 + c.jetH * 0.48, c.z);
        volcGroup.add(cone, jet);
      });

      const bombMat = new THREE.MeshStandardMaterial({ color: 0xffae00, emissive: 0xff3d00, emissiveIntensity: 1.6 });
      const bombs = [];
      for (let b = 0; b < 18; b++) {
        const src = cones[b % cones.length];
        const a = (b / 18) * Math.PI * 2;
        const bomb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 1), bombMat);
        volcGroup.add(bomb);
        bombs.push({
          mesh: bomb, sx: src.x, sy: src.h, sz: src.z,
          tx: Math.cos(a) * (6.5 + (b % 3) * 2.4), tz: Math.sin(a) * (6.5 + (b % 3) * 2.4),
          peak: 6.2 + (b % 4) * 1.8, delay: (b % 6) * 0.08
        });
      }

      volcGroup.scale.set(1, 0.05, 1);
      addEffect(volcGroup, 2.7, (dt, age, ma) => {
        fireMat.uniforms.uTime.value = age;
        const p = age / ma;
        const rise = p < 0.18 ? p / 0.18 : p > 0.8 ? Math.max(0.01, (1 - p) / 0.2) : 1;
        volcGroup.scale.set(1, rise, 1);
        for (const bm of bombs) {
          const u = Math.max(0, Math.min(1, (age - bm.delay) / 1.25));
          bm.mesh.position.set(
            bm.sx + (bm.tx - bm.sx) * u,
            bm.sy * (1 - u) + 4 * u * (1 - u) * bm.peak + 0.35,
            bm.sz + (bm.tz - bm.sz) * u
          );
          bm.mesh.rotation.x += dt * 6;
        }
      });
    }
    return;
  }

  // =========================================================================
  // 5. HỆ THỔ — ĐẤU SĨ ĐỊA CHẤN & PHÁO ĐÀI
  // =========================================================================
  if (id === 'tho') {
    const canyonMat = sandstone();
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xe6ad3e, emissive: 0xa36c16, emissiveIntensity: 0.62, metalness: 0.88, roughness: 0.26 });

    if (skillIdx === 0) {
      // [1] Trọng Chùy Liệt Địa: Glowing Jagged Earth Fissure Decal + Sculpted Natural Sandstone Crags!
      for (let j=0;j<3;j++) impact(3+j*4,0.1+j*0.15,2.8,'rock');
      const fissureGroup = new THREE.Group();
      fissureGroup.position.copy(playerPos);
      fissureGroup.rotation.y = playerFacing;

      const fissureDecal = new THREE.Mesh(
        new THREE.PlaneGeometry(4.2, 13.0),
        new THREE.MeshBasicMaterial({ map: assets.earthFissureTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      fissureDecal.rotation.x = -Math.PI / 2;
      fissureDecal.position.set(0, 0.08, 6.8);
      fissureGroup.add(fissureDecal);

      const teeth = [];
      for (let i = 0; i < 10; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const dist = 1.8 + i * 1.15;
        const h = 1.85 + (i % 3) * 0.72;
        const tooth = new THREE.Mesh(createOrganicCrystalSpireGeo(0.62, h, i + 7), i % 3 === 0 ? bronzeMat : canyonMat);
        tooth.position.set(side * (1.0 + (i % 2) * 0.28), -1.8, dist);
        tooth.rotation.z = -side * 0.3;
        tooth.rotation.y = i * 0.8;
        fissureGroup.add(tooth);
        teeth.push({ mesh: tooth, targetY: 0, delay: i * 0.045 });
      }
      const earthFlare = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.starFlares.tho, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      earthFlare.scale.set(2.08,2.08,1);
      earthFlare.position.set(0, 1.2, 4.2);
      fissureGroup.add(earthFlare);
      addEffect(fissureGroup, 1.35, (dt, age, ma) => {
        const p = age / ma;
        fissureDecal.scale.y = Math.min(1, p * 3.8);
        const fade = p > 0.72 ? Math.max(0.01, (1 - p) / 0.28) : 1;
        for (const t of teeth) {
          if (age < t.delay) continue;
          const u = Math.min(1, (age - t.delay) / 0.18);
          t.mesh.position.y = -1.4 + u * (t.targetY + 1.4);
        }
        fissureGroup.scale.y = fade;
      });
    } else if (skillIdx === 1) {
      // [2] Nhảy Búa Thiên Thạch: Rune Impact Crater + Sand Dust + 10 Spinning Boulders!
      impact(travelDistance ?? 5.2,0.68,4.1,'rock');
      const landCenter = playerPos.clone().addScaledVector(fwd, travelDistance ?? 5.2);
      if (groundAt) landCenter.y = groundAt(landCenter.x, landCenter.z);
      addRuneGround(landCenter, 'tho', 5.2, 1.75);

      const craterGroup = new THREE.Group();
      craterGroup.position.copy(landCenter);
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const rim = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 1), canyonMat);
        rim.scale.set(1.25, 0.72, 0.92);
        rim.position.set(Math.cos(a) * 3.2, 0.35, Math.sin(a) * 3.2);
        craterGroup.add(rim);
      }
      const boulders = [];
      for (let b = 0; b < 10; b++) {
        const a = (b / 10) * Math.PI * 2 + 0.3;
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45 + (b % 3) * 0.15, 1), b % 2 === 0 ? canyonMat : bronzeMat);
        craterGroup.add(rock);
        boulders.push({ mesh: rock, vx: Math.cos(a) * (4.5 + (b % 3) * 1.4), vz: Math.sin(a) * (4.5 + (b % 3) * 1.4), peak: 4.0 + (b % 3) * 1.5 });
      }
      for (let s = 0; s < 8; s++) {
        const a = (s / 8) * Math.PI * 2;
        const puff = new THREE.Sprite(new THREE.SpriteMaterial({ map: assets.sandPuffTex, transparent: true, opacity: 0.78, depthWrite: false }));
        puff.scale.set(3.5, 3.5, 1);
        puff.position.set(Math.cos(a) * 2.5, 1.3, Math.sin(a) * 2.5);
        craterGroup.add(puff);
      }
      addEffect(craterGroup, 2.18, (dt, age, ma) => {
        craterGroup.visible = age >= 0.68;
        const u = THREE.MathUtils.clamp((age-0.68) / 1.15,0,1);
        for (const b of boulders) {
          b.mesh.position.set(b.vx * u, 0.4 + 4 * u * (1 - u) * b.peak, b.vz * u);
          b.mesh.rotation.x += dt * 5;
        }
        if (age > ma - 0.38) craterGroup.scale.setScalar(Math.max(0.01, (ma - age) / 0.38));
      });
    } else if (skillIdx === 2) {
      // [3] Thành Lũy Sa Thạch: Curved Beveled Sandstone & Bronze Bastion Fortress Wall with Glowing Arcane Geo-Seals!
      impact(4.4,0.19,4.8,'rock');
      const wall = new THREE.Group();
      wall.position.copy(playerPos).addScaledVector(fwd, 4.4);
      wall.rotation.y = playerFacing;

      for (let i = 0; i < 5; i++) {
        const u = (i - 2) / 2;
        const bx = u * 3.6;
        const bz = -u * u * 1.25;
        const h = 3.55 - Math.abs(u) * 0.55;
        const slab = new THREE.Group();
        slab.position.set(bx, 0, bz);
        slab.rotation.y = -u * 0.34;

        // Chamfered tapered sandstone fortress bastion block!
        const block = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.18, h, 6), canyonMat);
        block.scale.set(1.0, 1, 0.52);
        block.position.y = h / 2;
        const topCrown = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 0.98, 0.36, 6), bronzeMat);
        topCrown.scale.set(1.0, 1, 0.55);
        topCrown.position.y = h + 0.1;
        const seal = new THREE.Mesh(
          new THREE.PlaneGeometry(1.25, 1.25),
          new THREE.MeshBasicMaterial({ map: assets.runes.tho, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        seal.position.set(0, h * 0.55, 0.62);
        const rear = seal.clone();
        rear.position.z=-0.62;
        rear.rotation.y=Math.PI;
        for(const side of [-1,1]) {
          const guard = new THREE.Mesh(new THREE.BoxGeometry(0.085,h,0.94),bronzeMat);
          guard.position.set(side*0.77,h/2,0);
          slab.add(guard);
          const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.42,0.48,0.72),canyonMat);
          merlon.position.set(side*0.51,h+0.43,0);
          slab.add(merlon);
        }
        slab.add(block, topCrown, seal, rear);
        wall.add(slab);
      }

      batchRigid(wall);
      wall.scale.set(1, 0.02, 1);
      addEffect(wall, 3.2, (dt, age, ma) => {
        const p = age / ma;
        const rise = p < 0.16 ? p / 0.16 : p > 0.84 ? Math.max(0.01, (1 - p) / 0.16) : 1;
        wall.scale.set(1, rise, 1);
      });
    } else if (skillIdx === 3) {
      // [Q] Vực Cát Lún Ốc Đảo: Swirling GLSL Amber Quicksand Vortex + 4 Smooth Sculpted Stone Titan Hands!
      impact(7,0.74,3.9,'rock');
      const pitPos = playerPos.clone().addScaledVector(fwd, 7.0);
      if (groundAt) pitPos.y = groundAt(pitPos.x,pitPos.z);
      const sandMat = createQuicksandShader();
      const pit = new THREE.Group();
      pit.position.copy(pitPos);

      const vortexPlane = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 11.6), sandMat);
      vortexPlane.rotation.x = -Math.PI / 2;
      vortexPlane.position.y = 0.09;
      pit.add(vortexPlane);

      const fists = [];
      for (let f = 0; f < 4; f++) {
        const a = (f / 4) * Math.PI * 2 + Math.PI / 4;
        const fist = createSculptedStoneFist(1.45);
        fist.position.set(Math.cos(a) * 4.2, -2.5, Math.sin(a) * 4.2);
        fist.lookAt(0, 2.2, 0);
        pit.add(fist);
        fists.push({ mesh: fist, a });
      }
      addEffect(pit, 2.2, (dt, age, ma) => {
        sandMat.uniforms.uTime.value = age;
        const p = age / ma;
        sandMat.uniforms.uOpacity.value = p > 0.78 ? Math.max(0, (1 - p) / 0.22) : 1;
        const rise = p < 0.25 ? p / 0.25 : p > 0.78 ? Math.max(0, (1 - p) / 0.22) : 1;
        const crush = p > 0.28 ? Math.min(1, (p - 0.28) / 0.35) : 0;
        for (const f of fists) {
          const rad = 4.2 - crush * 1.65;
          f.mesh.position.set(Math.cos(f.a) * rad, -2.2 + rise * 2.35, Math.sin(f.a) * rad);
        }
      });
    } else {
      // [R] Đất Mẹ Thái Cổ Cự Chùy: Smooth Chamfered 14m Titan Warhammer Smash -> Glowing Arcane Earth Mandala & Jagged Fissures!
      impact(6.2,0.56,7.8,'rock');
      const smashPos = playerPos.clone().addScaledVector(fwd, 6.2);
      if (groundAt) smashPos.y = groundAt(smashPos.x,smashPos.z);
      addRuneGround(smashPos, 'tho', 10.5, 2.8);

      const ultGroup = new THREE.Group();
      ultGroup.position.copy(smashPos);
      ultGroup.rotation.y = playerFacing;

      const titanHammer = createSculptedTitanWarhammer(1.85);
      titanHammer.position.set(0, 1.5, -5.8);
      titanHammer.rotation.x = -0.35;
      ultGroup.add(titanHammer);

      const faultStar = new THREE.Group();
      for (let ray = 0; ray < 6; ray++) {
        const a = (ray / 6) * Math.PI * 2;
        const crack = new THREE.Mesh(
          new THREE.PlaneGeometry(2.6, 10.5),
          new THREE.MeshBasicMaterial({ map: assets.earthFissureTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        crack.rotation.x = -Math.PI / 2;
        crack.rotation.z = -a;
        crack.position.set(Math.sin(a) * 5.0, 0.11, Math.cos(a) * 5.0);
        faultStar.add(crack);

        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), ray % 2 === 0 ? canyonMat : bronzeMat);
        rock.scale.set(1.0, 2.5, 0.9);
        rock.position.set(Math.sin(a) * 7.2, 1.6, Math.cos(a) * 7.2);
        rock.rotation.z = -Math.sin(a) * 0.35;
        rock.rotation.x = Math.cos(a) * 0.35;
        faultStar.add(rock);
      }
      faultStar.scale.setScalar(0.01);
      ultGroup.add(faultStar);

      addEffect(ultGroup, 2.8, (dt, age, ma) => {
        const swingP = Math.min(1, age / 0.56);
        const eased = swingP * swingP * swingP;
        titanHammer.rotation.x = -0.35 + eased * 1.85;
        if (age >= 0.5) {
          const fP = Math.min(1, (age - 0.5) / 0.25);
          faultStar.scale.setScalar(fP);
        }
        if (age > ma - 0.45) ultGroup.scale.setScalar(Math.max(0.01, (ma - age) / 0.45));
      });
    }
  }
}

/**
 * ULTRA-ANIME STUDIO-GRADE ELEMENTAL MAGIC BEAM (for firing rays into the Central Astral Sphere
 * to teleport across the 5 Kingdoms AND for radiant elemental magic effects!):
 * - High-speed scrolling GLSL plasma beam shader + incandescent white core
 * - Twin coiling elemental mana energy ribbons spiraling from Caster to Target
 * - 6 Expanding anime calligraphic shock-rings + 22 sparkling star-diamond motes
 * - Dramatic 8-Point Anime Starburst Impact Flare & Rune Halo at target Orb!
 */
export function spawnAnimeMagicBeam({
  scene,
  vfxEffects,
  fromPos,
  toPos,
  colorHex = 0xf5c542,
  elemId = 'kim',
  duration = 2.0,
  onImpact = null
}) {
  const assets = getVFXAssets();
  const delta = new THREE.Vector3().subVectors(toPos, fromPos);
  const len = Math.max(1.5, delta.length());

  const beamGroup = new THREE.Group();
  beamGroup.position.copy(fromPos);
  beamGroup.lookAt(toPos);

  const ribbonMat = createEnergyRibbonShader(colorHex, 0xffffff);

  // 1. Bold White-Hot Plasma Core + Saturated Daylight-Visible Elemental Aura Sleeve + GLSL Scrolling Sheath!
  const core = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.40, len, 14),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  core.rotation.x = Math.PI / 2;
  core.position.z = len / 2;

  const vividSleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.88, len, 16, 1, true),
    new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  vividSleeve.rotation.x = Math.PI / 2;
  vividSleeve.position.z = len / 2;

  const sheath = new THREE.Mesh(
    new THREE.CylinderGeometry(1.05, 1.38, len, 18, 8, true),
    ribbonMat
  );
  sheath.rotation.x = Math.PI / 2;
  sheath.position.z = len / 2;
  beamGroup.add(core, vividSleeve, sheath);

  // 2. Twin Thick Coiling Anime Mana Helical Energy Ribbons spiraling smoothly to the Orb!
  for (let h = 0; h < 2; h++) {
    const pts = [];
    for (let s = 0; s <= 24; s++) {
      const u = s / 24;
      const a = u * Math.PI * 7 + h * Math.PI;
      const rad = 1.05 * Math.sin(u * Math.PI) + 0.34;
      pts.push(new THREE.Vector3(Math.cos(a) * rad, Math.sin(a) * rad, u * len));
    }
    const coil = new THREE.Mesh(
      createTaperedOrganicTube(pts, 0.08, 0.22, 26, 6),
      new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.94 })
    );
    beamGroup.add(coil);
  }

  // 3. 6 Expanding Anime Calligraphic Shockwave Rune Rings along the beam axis!
  const rings = [];
  for (let r = 0; r < 6; r++) {
    const ring = new THREE.Mesh(
      new THREE.PlaneGeometry(3.0 + r * 0.48, 3.0 + r * 0.48),
      new THREE.MeshBasicMaterial({
        map: assets.runes[elemId] || assets.runes.kim,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    ring.position.z = (r / 5) * len;
    beamGroup.add(ring);
    rings.push({ mesh: ring, baseZ: ring.position.z });
  }

  // 4. Dual 8-Point Starburst Flares (Weapon Origin + Massive Orb Impact!)
  const startFlare = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: assets.starFlares[elemId] || assets.starFlares.kim, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  startFlare.scale.set(4.2, 4.2, 1);
  const impactFlare = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: assets.starFlares[elemId] || assets.starFlares.kim, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  impactFlare.scale.set(0.01, 0.01, 1);
  impactFlare.position.z = len;
  beamGroup.add(startFlare, impactFlare);

  // 5. Dramatic World-Space Orb Impact Shockwave Ring + Celestial Sky Pillar (erupts when beam hits Orb!)
  const impactWorldGroup = new THREE.Group();
  impactWorldGroup.position.copy(toPos);
  const shockRing = new THREE.Mesh(
    new THREE.RingGeometry(1.2, 2.3, 36),
    new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false })
  );
  shockRing.rotation.x = -Math.PI / 2;
  const shockSphere = new THREE.Mesh(
    new THREE.SphereGeometry(2.5, 18, 14),
    new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  const skyPillar = new THREE.Mesh(
    new THREE.CylinderGeometry(1.4, 2.2, 46, 16, 1, true),
    new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.58, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false })
  );
  skyPillar.position.y = 22;
  impactWorldGroup.add(shockRing, shockSphere, skyPillar);
  impactWorldGroup.visible = false;

  const wrapper = new THREE.Group();
  wrapper.add(beamGroup, impactWorldGroup);

  const motes = [];
  for (let m = 0; m < 18; m++) {
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: assets.glowTex, color: colorHex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    sp.scale.set(0.75, 0.75, 1);
    const a = (m / 18) * Math.PI * 2;
    const rad = 0.8 + (m % 4) * 0.4;
    sp.position.set(Math.cos(a) * rad, Math.sin(a) * rad, (m / 18) * len);
    beamGroup.add(sp);
    motes.push({ sp, a, rad, phase: m / 18 });
  }

  let impactFired = false;
  scene.add(wrapper);
  vfxEffects.push({
    mesh: wrapper,
    age: 0,
    maxAge: duration,
    update(dt, age, ma) {
      const p = age / ma;
      ribbonMat.uniforms.uTime.value = age * 2.5;
      // Smoothly shoot forward from weapon to Orb over first 20% of duration, then blaze powerfully!
      const growZ = Math.min(1, p / 0.20);
      const thick = p < 0.12 ? 0.35 + (p / 0.12) * 0.65 : p > 0.84 ? Math.max(0.01, (1 - p) / 0.16) : 1.0 + Math.sin(age * 28) * 0.14;
      beamGroup.scale.set(thick, thick, growZ);
      sheath.rotation.y += dt * 7.5;
      vividSleeve.rotation.y -= dt * 4.5;
      rings.forEach((rg, idx) => {
        rg.mesh.rotation.z += dt * (idx % 2 === 0 ? 4.5 : -4.5);
        rg.mesh.scale.setScalar(1 + Math.sin(age * 11 + idx) * 0.24);
      });
      motes.forEach((mt) => {
        const u = (mt.phase + age * 1.9) % 1;
        const a = mt.a + age * 5.2;
        mt.sp.position.set(Math.cos(a) * mt.rad, Math.sin(a) * mt.rad, u * len);
      });

      const hit = growZ >= 0.98;
      impactFlare.scale.setScalar(hit ? 9.2 + Math.sin(age * 24) * 2.2 : 0.01);
      impactWorldGroup.visible = hit;
      if (hit) {
        const hitP = Math.min(1, (p - 0.20) / 0.80);
        const fade = p > 0.82 ? Math.max(0, (1 - p) / 0.18) : 1.0;
        shockRing.scale.setScalar(1.0 + hitP * 4.2);
        shockRing.material.opacity = 0.85 * (1 - hitP * 0.75) * fade;
        shockSphere.scale.setScalar(1.0 + Math.sin(hitP * Math.PI) * 1.15);
        shockSphere.material.opacity = 0.48 * fade;
        skyPillar.scale.set(1.0 + Math.sin(age * 16) * 0.18, Math.min(1, hitP * 3.5), 1.0 + Math.sin(age * 16) * 0.18);
        skyPillar.material.opacity = 0.56 * fade;
      }

      // Only invoke onImpact AFTER the user has watched the FULL beam hit & light up the Orb (p >= 0.86)!
      if (!impactFired && p >= 0.86) {
        impactFired = true;
        onImpact?.();
      }
    }
  });
}
