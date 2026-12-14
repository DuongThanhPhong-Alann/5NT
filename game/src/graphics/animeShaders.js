import * as THREE from 'three';

/**
 * Genshin Impact / Honkai-inspired Anime Cel-Shading, Rim-Light, Hair Angel-Ring,
 * Painted Elemental Brocade Cloth, Forged Damascus Rune Metal & Subtle Ink Outlines!
 */

let cachedToonRamp = null;
let cachedSkinRamp = null;

function createGradientRampTexture(stops) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 1;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 256, 0);
  stops.forEach(([pos, col]) => g.addColorStop(pos, col));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 1);
  const tex = new THREE.CanvasTexture(c);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  return tex;
}

export function getAnimeToonRamp() {
  if (!cachedToonRamp) {
    // Crisp Genshin-style soft-stepped cel shadow ramp (avoids muddy plastic gradients!)
    cachedToonRamp = createGradientRampTexture([
      [0.0, '#6a6d85'],
      [0.36, '#767a96'],
      [0.44, '#c7cad8'],
      [0.74, '#eceef5'],
      [0.82, '#ffffff'],
      [1.0, '#ffffff']
    ]);
  }
  return cachedToonRamp;
}

export function getAnimeSkinRamp() {
  if (!cachedSkinRamp) {
    // Warm rosy peach shadow terminator for luminous anime skin!
    cachedSkinRamp = createGradientRampTexture([
      [0.0, '#d89b8d'],
      [0.34, '#e3ad9e'],
      [0.44, '#f8dfd4'],
      [0.84, '#fff7f2'],
      [1.0, '#ffffff']
    ]);
  }
  return cachedSkinRamp;
}

/**
 * Enhances a MeshToonMaterial or MeshStandardMaterial with anime Fresnel rim light
 * (and optional glossy Genshin "angel-ring" specular band for silky anime hair!).
 */
export function createAnimeMaterial({
  color = 0xffffff,
  map = null,
  bumpMap = null,
  bumpScale = 0.04,
  isSkin = false,
  isHair = false,
  isMetal = false,
  rimColor = 0xfff3d1,
  rimStrength = 0.42,
  emissive = 0x000000,
  emissiveIntensity = 0,
  side = THREE.FrontSide,
  transparent = false,
  opacity = 1.0
}) {
  if (isMetal) {
    const mat = new THREE.MeshStandardMaterial({
      color,
      map,
      bumpMap,
      bumpScale,
      roughness: 0.24,
      metalness: 0.88,
      emissive,
      emissiveIntensity,
      side,
      transparent,
      opacity
    });
    return mat;
  }

  const mat = new THREE.MeshToonMaterial({
    color,
    map,
    bumpMap,
    bumpScale,
    gradientMap: isSkin ? getAnimeSkinRamp() : getAnimeToonRamp(),
    emissive,
    emissiveIntensity,
    side,
    transparent,
    opacity
  });

  const rimColVec = new THREE.Color(rimColor);
  mat.customProgramCacheKey = () => 'anime_toon_rim_v1';
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uAnimeRimColor = { value: rimColVec };
    shader.uniforms.uAnimeRimStrength = { value: rimStrength };
    shader.uniforms.uIsHair = { value: isHair ? 1.0 : 0.0 };

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uAnimeRimColor;
        uniform float uAnimeRimStrength;
        uniform float uIsHair;`
      )
      .replace(
        '#include <dithering_fragment>',
        `
        vec3 nView = normalize(vNormal);
        vec3 vDir = normalize(vViewPosition);
        float ndotv = clamp(dot(nView, vDir), 0.0, 1.0);
        float rim = smoothstep(0.58, 0.94, 1.0 - ndotv) * uAnimeRimStrength;
        // Upward-biased directional Fresnel rim glow (Genshin anime highlight!)
        float upBias = smoothstep(-0.2, 0.7, nView.y);
        gl_FragColor.rgb += uAnimeRimColor * rim * (0.45 + 0.55 * upBias);
        if (uIsHair > 0.5) {
          // Silky horizontal "Angel-Ring" anime hair sheen highlight!
          vec3 halfV = normalize(vDir + normalize(vec3(0.25, 0.75, 0.55)));
          float band = pow(max(0.0, 1.0 - abs(dot(nView, halfV) - 0.86) * 9.5), 3.0);
          float specMask = smoothstep(0.15, 0.85, ndotv) * smoothstep(-0.1, 0.65, nView.y);
          gl_FragColor.rgb += vec3(1.0, 0.98, 0.94) * band * specMask * 0.36;
        }
        #include <dithering_fragment>`
      );
  };
  return mat;
}

const outlineMatCache = new Map();
/**
 * Attaches a crisp, subtle inverted-hull anime dark-ink contour outline to a mesh
 * (thin warm-sepia/charcoal edge that makes characters & weapons pop like illustrated anime!).
 */
export function addAnimeOutline(mesh, thickness = 0.0085, inkHex = 0x261d24) {
  const key = `${inkHex}_${thickness.toFixed(4)}`;
  let mat = outlineMatCache.get(key);
  if (!mat) {
    mat = new THREE.MeshBasicMaterial({
      color: inkHex,
      side: THREE.BackSide
    });
    mat.customProgramCacheKey = () => 'anime_outline_v1';
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uOutlineThick = { value: thickness };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\nuniform float uOutlineThick;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>\ntransformed += normalize(objectNormal) * uOutlineThick;`);
    };
    outlineMatCache.set(key, mat);
  }
  const outline = new THREE.Mesh(mesh.geometry, mat);
  outline.name = 'anime_outline';
  outline.castShadow = false;
  outline.receiveShadow = false;
  mesh.add(outline);
  return outline;
}

/**
 * Painted Silky Strand Anime Hair Texture (vertical fiber striations + soft root-to-tip gradient!)
 */
const hairTexCache = new Map();
export function createAnimeHairTexture(hairHex = '#e4e8f0') {
  if (hairTexCache.has(hairHex)) return hairTexCache.get(hairHex);
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');

  const base = new THREE.Color(hairHex);
  const darker = base.clone().multiplyScalar(0.76);
  const lighter = base.clone().lerp(new THREE.Color(0xffffff), 0.28);

  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#' + darker.getHexString());
  g.addColorStop(0.28, '#' + base.getHexString());
  g.addColorStop(0.52, '#' + lighter.getHexString());
  g.addColorStop(0.78, '#' + base.getHexString());
  g.addColorStop(1, '#' + darker.getHexString());
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 512);

  // Fine silky strand highlights & shadow lines
  for (let x = 0; x < 256; x += 3) {
    const bright = Math.sin(x * 0.42) * 0.5 + 0.5;
    ctx.fillStyle = bright > 0.55 ? 'rgba(255,255,255,0.14)' : 'rgba(20,16,32,0.10)';
    ctx.fillRect(x, 0, 1.8, 512);
  }

  // Glossy soft anime angel-ring band across mid-crown
  const hg = ctx.createLinearGradient(0, 165, 0, 245);
  hg.addColorStop(0, 'rgba(255,255,255,0)');
  hg.addColorStop(0.5, 'rgba(255,255,255,0.34)');
  hg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = hg;
  ctx.fillRect(0, 165, 256, 80);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  hairTexCache.set(hairHex, tex);
  return tex;
}

/**
 * Painted High-Craft Anime RPG Brocade / Embroidered Fabric Texture per Element & Motif!
 * Distinct tribal textile designs for Kim (geometric stone), Mộc (botanical vines/leaves),
 * Thủy (ocean waves/scales), Hỏa (phoenix flames), Thổ (desert tribal zig-zag), & Royal (celestial sunbursts)!
 */
const garmentTexCache = new Map();
export function createElementalGarmentTexture(primaryHex, trimHex = 0xe8b948, darkHex = 0x1e1b26, motif = 'geometric') {
  const key = `${primaryHex}_${trimHex}_${darkHex}_${motif}`;
  if (garmentTexCache.has(key)) return garmentTexCache.get(key);

  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  const pCol = new THREE.Color(primaryHex);
  const pDark = pCol.clone().multiplyScalar(0.68);
  const tCol = new THREE.Color(trimHex);
  const dCol = new THREE.Color(darkHex);

  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#' + pCol.getHexString());
  bg.addColorStop(0.65, '#' + pCol.clone().multiplyScalar(0.88).getHexString());
  bg.addColorStop(1, '#' + pDark.getHexString());
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle woven silk fabric grain
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 512; i += 8) {
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(255, 245, 205, 0.30)';
  ctx.lineWidth = 2.6;

  if (motif === 'botanical') {
    // Mộc: Flowing botanical vine scrolls & painted leaf-blossom sprigs!
    for (let y = 40; y < 420; y += 72) {
      ctx.beginPath();
      for (let x = 0; x <= 512; x += 16) {
        const wy = y + Math.sin(x * 0.04) * 16;
        if (x === 0) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
      }
      ctx.stroke();
      for (let x = 32; x < 512; x += 64) {
        ctx.beginPath();
        ctx.ellipse(x, y - 10, 12, 5, -0.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(x + 18, y + 10, 12, 5, 0.5, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  } else if (motif === 'wave') {
    // Thủy: Traditional Seigaiha overlapping ocean wave crests & pearl dots!
    for (let y = 32; y < 430; y += 44) {
      const off = (Math.floor(y / 44) % 2) * 32;
      for (let x = -32; x < 544; x += 64) {
        [30, 20, 10].forEach((r) => {
          ctx.beginPath();
          ctx.arc(x + off, y, r, Math.PI, Math.PI * 2);
          ctx.stroke();
        });
      }
    }
  } else if (motif === 'flame') {
    // Hỏa: Sweeping upward phoenix-flame tongues & ember diamond sparks!
    for (let y = 80; y < 430; y += 84) {
      for (let x = 32; x < 512; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, y + 24);
        ctx.quadraticCurveTo(x - 22, y, x, y - 30);
        ctx.quadraticCurveTo(x + 22, y, x, y + 24);
        ctx.stroke();
      }
    }
  } else if (motif === 'tribal') {
    // Thổ: Woven desert oasis chevron / zig-zag textile stripes & turquoise diamonds!
    for (let y = 36; y < 420; y += 56) {
      ctx.beginPath();
      for (let x = 0; x <= 512; x += 32) {
        ctx.lineTo(x, y + ((x / 32) % 2 === 0 ? -14 : 14));
      }
      ctx.stroke();
      ctx.fillStyle = '#' + tCol.getHexString();
      for (let x = 32; x < 512; x += 64) {
        ctx.fillRect(x - 5, y - 5, 10, 10);
      }
    }
  } else if (motif === 'royal') {
    // Hoàng Gia Ánh Sáng: Radiant 8-ray golden sun medallions & imperial laurel filigree!
    for (let y = 64; y < 420; y += 96) {
      for (let x = 64; x < 512; x += 96) {
        ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.stroke();
        for (let r = 0; r < 8; r++) {
          const a = (r / 8) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14);
          ctx.lineTo(x + Math.cos(a) * 32, y + Math.sin(a) * 32);
          ctx.stroke();
        }
      }
    }
  } else {
    // Kim (geometric): Sharp stone-rune hexagonal & diamond architectural lattice!
    for (let y = 32; y < 440; y += 64) {
      for (let x = 32; x < 512; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, y - 22); ctx.lineTo(x + 22, y); ctx.lineTo(x, y + 22); ctx.lineTo(x - 22, y);
        ctx.closePath(); ctx.stroke();
        ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.stroke();
      }
    }
  }

  // Tailored dark vertical hem & golden embroidered trim border
  ctx.fillStyle = '#' + dCol.getHexString();
  ctx.fillRect(0, 444, 512, 68);
  ctx.fillStyle = '#' + tCol.getHexString();
  ctx.fillRect(0, 434, 512, 12);
  ctx.fillRect(0, 496, 512, 10);
  ctx.fillRect(0, 12, 512, 8);

  ctx.strokeStyle = '#' + tCol.getHexString();
  ctx.lineWidth = 3;
  for (let x = 16; x < 512; x += 32) {
    ctx.beginPath();
    ctx.arc(x, 470, 12, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  garmentTexCache.set(key, tex);
  return tex;
}

/**
 * Painted Forged Damascus & Etched Elemental Rune Metallic Texture for Hero Weapons!
 */
const weaponTexCache = new Map();
export function createWeaponDamascusTexture(baseHex = 0x2c2824, runeHex = 0xf5c542) {
  const key = `${baseHex}_${runeHex}`;
  if (weaponTexCache.has(key)) return weaponTexCache.get(key);

  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  const b = new THREE.Color(baseHex);
  const r = new THREE.Color(runeHex);

  const g = ctx.createLinearGradient(0, 0, 256, 0);
  g.addColorStop(0, '#' + b.clone().multiplyScalar(0.65).getHexString());
  g.addColorStop(0.5, '#' + b.clone().lerp(new THREE.Color(0xffffff), 0.18).getHexString());
  g.addColorStop(1, '#' + b.clone().multiplyScalar(0.65).getHexString());
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 512);

  // Swirling Damascus folded-steel ripples
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 512; y += 10) {
    ctx.beginPath();
    for (let x = 0; x <= 256; x += 16) {
      const wy = y + Math.sin(x * 0.06 + y * 0.04) * 7;
      if (x === 0) ctx.moveTo(x, wy);
      else ctx.lineTo(x, wy);
    }
    ctx.stroke();
  }

  // Luminous etched centerline runes!
  ctx.strokeStyle = '#' + r.getHexString();
  ctx.shadowColor = '#' + r.getHexString();
  ctx.shadowBlur = 10;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(128, 24);
  ctx.lineTo(128, 488);
  ctx.stroke();
  for (let y = 64; y < 460; y += 56) {
    ctx.beginPath();
    ctx.moveTo(128, y - 16);
    ctx.lineTo(148, y);
    ctx.lineTo(128, y + 16);
    ctx.lineTo(108, y);
    ctx.closePath();
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  weaponTexCache.set(key, tex);
  return tex;
}

/**
 * Shared Procedural Wood Plank, Warm Interior Wall Plaster & Carved Stone Floor PBR Textures
 * for Realistic Multi-Story Hero Houses & the 20-Room Grand Royal Palace!
 */
const interiorTexCache = new Map();
export function createWoodFloorTexture(baseHex = '#8c5e35', darkHex = '#59381d') {
  const key = `wood_${baseHex}_${darkHex}`;
  if (interiorTexCache.has(key)) return interiorTexCache.get(key);
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  const plankH = 64;
  for (let row = 0; row < 8; row++) {
    const y = row * plankH;
    ctx.fillStyle = row % 2 === 0 ? 'rgba(255,240,210,0.06)' : 'rgba(20,10,0,0.07)';
    ctx.fillRect(0, y, 512, plankH);
    // Grain streaks
    for (let s = 0; s < 16; s++) {
      ctx.strokeStyle = s % 2 === 0 ? 'rgba(60,32,12,0.16)' : 'rgba(255,220,175,0.08)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      const gy = y + 4 + (s / 16) * (plankH - 8);
      ctx.moveTo(0, gy);
      ctx.bezierCurveTo(160, gy + Math.sin(s + row) * 3, 350, gy - Math.cos(s) * 3, 512, gy);
      ctx.stroke();
    }
    ctx.fillStyle = darkHex;
    ctx.fillRect(0, y, 512, 3);
    const jointX = ((row * 173) % 420) + 40;
    ctx.fillRect(jointX, y, 3, plankH);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  interiorTexCache.set(key, tex);
  return tex;
}

export function createInteriorTileTexture(baseHex = '#ede5d5', groutHex = '#c5b89e', accentHex = '#d4a644') {
  const key = `tile_${baseHex}_${groutHex}_${accentHex}`;
  if (interiorTexCache.has(key)) return interiorTexCache.get(key);
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 128) {
    for (let x = 0; x < 512; x += 128) {
      ctx.strokeStyle = groutHex;
      ctx.lineWidth = 4;
      ctx.strokeRect(x + 2, y + 2, 124, 124);
      ctx.fillStyle = accentHex;
      ctx.beginPath();
      ctx.moveTo(x + 64, y + 54);
      ctx.lineTo(x + 74, y + 64);
      ctx.lineTo(x + 64, y + 74);
      ctx.lineTo(x + 54, y + 64);
      ctx.closePath();
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  interiorTexCache.set(key, tex);
  return tex;
}

/**
 * Renders a crisp high-contrast gilded architectural nameplate sign texture
 * (mounted above every one of the 20 Royal Palace rooms & Hero House entrances!).
 */
export function createRoomSignTexture(title, subtitle = '', accentHex = '#f5c542') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 144;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#121728';
  ctx.fillRect(0, 0, 512, 144);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 496, 128);
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(16, 16, 480, 112);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff8e2';
  ctx.font = 'bold 28px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(title, 256, subtitle ? 56 : 72, 460);

  if (subtitle) {
    ctx.fillStyle = accentHex;
    ctx.font = 'bold 20px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(subtitle, 256, 102, 460);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
