import * as THREE from 'three';

/**
 * Generates high-craft procedural PBR textures (Albedo, Bump/Normal, Roughness, Foliage Alpha,
 * Anime Face, Stained Glass) and extracts individual crystal sprites from the real 5-Stones artwork.
 */

export function createGlowSpriteTexture(innerColor = '#ffffff', midColor = '#ffe082', outerColor = 'rgba(255,190,60,0)') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 2, 128, 128, 126);
  g.addColorStop(0, innerColor);
  g.addColorStop(0.28, midColor);
  g.addColorStop(0.65, outerColor);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createMarblePBR() {
  const size = 1024;
  const cColor = document.createElement('canvas');
  const cBump = document.createElement('canvas');
  cColor.width = cBump.width = size;
  cColor.height = cBump.height = size;
  const ctx = cColor.getContext('2d');
  const btx = cBump.getContext('2d');

  // Rich warm Carrara marble base
  const g = ctx.createRadialGradient(512, 512, 40, 512, 512, 520);
  g.addColorStop(0, '#fbf6eb');
  g.addColorStop(0.55, '#eee5d4');
  g.addColorStop(1, '#ddd0b7');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  btx.fillStyle = '#c8c8c8';
  btx.fillRect(0, 0, size, size);

  // Subtle organic marble veining
  for (let i = 0; i < 80; i++) {
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(170, 152, 122, 0.22)' : 'rgba(255, 252, 244, 0.35)';
    ctx.lineWidth = 1 + Math.random() * 2.5;
    btx.strokeStyle = 'rgba(145, 145, 145, 0.28)';
    btx.lineWidth = 1.5;

    ctx.beginPath();
    btx.beginPath();
    let x = Math.random() * size;
    let y = Math.random() * size;
    ctx.moveTo(x, y);
    btx.moveTo(x, y);
    for (let s = 0; s < 6; s++) {
      x += (Math.random() - 0.5) * 140;
      y += (Math.random() - 0.5) * 140;
      ctx.lineTo(x, y);
      btx.lineTo(x, y);
    }
    ctx.stroke();
    btx.stroke();
  }

  // Carved concentric stone tile grout + gleaming gold inlays
  [115, 210, 315, 420, 488].forEach((r, idx) => {
    ctx.strokeStyle = idx % 2 === 0 ? '#d8a63c' : 'rgba(155, 138, 108, 0.55)';
    ctx.lineWidth = idx % 2 === 0 ? 6 : 2.5;
    ctx.beginPath();
    ctx.arc(512, 512, r, 0, Math.PI * 2);
    ctx.stroke();

    btx.strokeStyle = '#555555';
    btx.lineWidth = 4;
    btx.beginPath();
    btx.arc(512, 512, r, 0, Math.PI * 2);
    btx.stroke();
  });

  // 20 radiating stone joints
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(216, 166, 60, 0.52)' : 'rgba(150, 135, 110, 0.36)';
    ctx.lineWidth = i % 2 === 0 ? 3.5 : 2;
    ctx.beginPath();
    ctx.moveTo(512 + Math.cos(a) * 115, 512 + Math.sin(a) * 115);
    ctx.lineTo(512 + Math.cos(a) * 500, 512 + Math.sin(a) * 500);
    ctx.stroke();

    btx.strokeStyle = '#686868';
    btx.lineWidth = 3;
    btx.beginPath();
    btx.moveTo(512 + Math.cos(a) * 115, 512 + Math.sin(a) * 115);
    btx.lineTo(512 + Math.cos(a) * 500, 512 + Math.sin(a) * 500);
    btx.stroke();
  }

  // Ornate Sacred 5-Point Golden Sun Compass at center
  ctx.strokeStyle = '#e3b03b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  for (let i = 0; i <= 5; i++) {
    const a = ((i * 2) % 5) / 5 * Math.PI * 2 - Math.PI / 2;
    const x = 512 + Math.cos(a) * 108;
    const y = 512 + Math.sin(a) * 108;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  const map = new THREE.CanvasTexture(cColor);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const bumpMap = new THREE.CanvasTexture(cBump);
  bumpMap.anisotropy = 8;
  return { map, bumpMap };
}

export function createStonePillarPBR() {
  const c = document.createElement('canvas');
  const b = document.createElement('canvas');
  c.width = b.width = 512;
  c.height = b.height = 512;
  const ctx = c.getContext('2d');
  const btx = b.getContext('2d');

  ctx.fillStyle = '#f2ebdc';
  ctx.fillRect(0, 0, 512, 512);
  btx.fillStyle = '#a0a0a0';
  btx.fillRect(0, 0, 512, 512);

  // Classical vertical fluting channels
  const flutes = 16;
  const w = 512 / flutes;
  for (let i = 0; i < flutes; i++) {
    const x = i * w;
    const g = ctx.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, '#d8ccb4');
    g.addColorStop(0.5, '#fbf7ee');
    g.addColorStop(1, '#d8ccb4');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, w, 512);

    const gb = btx.createLinearGradient(x, 0, x + w, 0);
    gb.addColorStop(0, '#555');
    gb.addColorStop(0.5, '#efefef');
    gb.addColorStop(1, '#555');
    btx.fillStyle = gb;
    btx.fillRect(x, 0, w, 512);
  }

  // Gold horizontal relief bands
  ctx.fillStyle = '#d9a438';
  ctx.fillRect(0, 24, 512, 16);
  ctx.fillRect(0, 470, 512, 16);

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(b);
  return { map, bumpMap };
}

export function createRoyalCarpetTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 1024;
  const ctx = c.getContext('2d');

  // Deep royal crimson velvet base
  const g = ctx.createLinearGradient(0, 0, 512, 0);
  g.addColorStop(0, '#590d16');
  g.addColorStop(0.12, '#8b1623');
  g.addColorStop(0.5, '#a61c2c');
  g.addColorStop(0.88, '#8b1623');
  g.addColorStop(1, '#590d16');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 1024);

  // Woven fabric sheen grain
  for (let i = 0; i < 6000; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,215,170,0.035)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(Math.random() * 512, Math.random() * 1024, 3, 2);
  }

  // Embroidered gold borders
  ctx.fillStyle = '#e8b948';
  ctx.fillRect(28, 0, 18, 1024);
  ctx.fillRect(466, 0, 18, 1024);
  ctx.fillStyle = '#fff0b3';
  ctx.fillRect(54, 0, 5, 1024);
  ctx.fillRect(453, 0, 5, 1024);

  // Repeating golden sun medallions down the center
  ctx.strokeStyle = '#f3c654';
  ctx.lineWidth = 5;
  for (let y = 128; y < 1024; y += 256) {
    ctx.beginPath();
    ctx.arc(256, y, 64, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(256, y, 42, 0, Math.PI * 2);
    ctx.stroke();
    for (let r = 0; r < 8; r++) {
      const a = (r / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(256 + Math.cos(a) * 44, y + Math.sin(a) * 44);
      ctx.lineTo(256 + Math.cos(a) * 76, y + Math.sin(a) * 76);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3.5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createStainedGlassTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 768;
  const ctx = c.getContext('2d');

  // Luminous golden-azure celestial stained glass depicting Light + 5 Elements
  const bg = ctx.createLinearGradient(0, 0, 0, 768);
  bg.addColorStop(0, '#fff7cc');
  bg.addColorStop(0.28, '#f5c542');
  bg.addColorStop(0.55, '#3b82f6');
  bg.addColorStop(0.82, '#1e3a8a');
  bg.addColorStop(1, '#1e1b4b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 768);

  // Radiant sun rose at top
  const sunG = ctx.createRadialGradient(256, 210, 12, 256, 210, 160);
  sunG.addColorStop(0, '#ffffff');
  sunG.addColorStop(0.45, '#fde047');
  sunG.addColorStop(1, 'rgba(245, 197, 66, 0)');
  ctx.fillStyle = sunG;
  ctx.beginPath();
  ctx.arc(256, 210, 160, 0, Math.PI * 2);
  ctx.fill();

  // 5 Elemental colored glass medallions
  const colors = ['#f5c542', '#2ecc71', '#2998ff', '#ff4733', '#c68346'];
  colors.forEach((col, i) => {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    const x = 256 + Math.cos(a) * 115;
    const y = 480 + Math.sin(a) * 115;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(x, y, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1f1912';
    ctx.lineWidth = 8;
    ctx.stroke();
  });

  // Dark lead cathedral mullions
  ctx.strokeStyle = '#231b12';
  ctx.lineWidth = 10;
  for (let x = 64; x < 512; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 768);
    ctx.stroke();
  }
  for (let y = 128; y < 768; y += 128) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }
  ctx.strokeRect(10, 10, 492, 748);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBarkPBR() {
  const c = document.createElement('canvas');
  const b = document.createElement('canvas');
  c.width = b.width = 512;
  c.height = b.height = 512;
  const ctx = c.getContext('2d');
  const btx = b.getContext('2d');

  ctx.fillStyle = '#4f3523';
  ctx.fillRect(0, 0, 512, 512);
  btx.fillStyle = '#777';
  btx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 420; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const h = 35 + Math.random() * 110;
    const w = 3 + Math.random() * 8;
    ctx.fillStyle = Math.random() > 0.5 ? '#3b2517' : '#6b4931';
    ctx.fillRect(x, y, w, h);
    btx.fillStyle = Math.random() > 0.5 ? '#2a2a2a' : '#d6d6d6';
    btx.fillRect(x, y, w, h);
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 4);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 4);
  return { map, bumpMap };
}

/**
 * Painterly Genshin-style layered botanical leaf cluster with alpha transparency!
 * Replaces ugly low-poly spheres with rich sunlit foliage branches.
 */
export function createLeafClusterTexture(tintMode = 'green') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 512);

  const palettes = {
    green: ['#24592c', '#337a3a', '#489e47', '#6cc255', '#9ee06e'],
    golden: ['#b56e1c', '#d98f24', '#f2b838', '#ffd966', '#fff0a8'],
    blossom: ['#c95b84', '#e37ba2', '#f7a6c4', '#ffd0e2', '#fff0f6']
  };
  const pal = palettes[tintMode] || palettes.green;

  // Draw 85 overlapping hand-painted leaves radiating in an airy cluster
  for (let i = 0; i < 88; i++) {
    const ang = Math.random() * Math.PI * 2;
    const dist = Math.pow(Math.random(), 0.72) * 165;
    const lx = 256 + Math.cos(ang) * dist;
    const ly = 256 + Math.sin(ang) * dist;
    const rot = ang + (Math.random() - 0.5) * 1.1;
    const len = 34 + Math.random() * 34;
    const wid = 16 + Math.random() * 14;
    // Upper-left sunlit bias for painterly 3D shading!
    const lightScore = Math.max(0, Math.min(4, Math.floor(((256 - ly) * 0.009 + 2.1) + Math.random() * 1.3)));

    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);
    ctx.fillStyle = pal[lightScore];
    ctx.beginPath();
    ctx.moveTo(-len * 0.5, 0);
    ctx.quadraticCurveTo(0, -wid, len * 0.5, 0);
    ctx.quadraticCurveTo(0, wid, -len * 0.5, 0);
    ctx.closePath();
    ctx.fill();

    // Subtle sunlit leaf vein highlight
    ctx.strokeStyle = 'rgba(255,255,220,0.22)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-len * 0.4, 0);
    ctx.lineTo(len * 0.35, 0);
    ctx.stroke();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Studio Ghibli / Genshin-inspired Painterly Anime Meadow Ground Texture
 * with sunlit clover patches, brushstrokes & scattered meadow wildflowers!
 */
export function createGrassGroundTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0, '#58a146');
  g.addColorStop(0.5, '#6cb852');
  g.addColorStop(1, '#4b9040');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Soft sunlit dappled Ghibli clover & grass color variation patches
  for (let p = 0; p < 28; p++) {
    const px = Math.random() * 512;
    const py = Math.random() * 512;
    const pr = 28 + Math.random() * 64;
    const pg = ctx.createRadialGradient(px, py, 2, px, py, pr);
    pg.addColorStop(0, p % 2 === 0 ? 'rgba(155, 224, 96, 0.28)' : 'rgba(48, 108, 46, 0.24)');
    pg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Hand-painted grass blade brushstrokes
  for (let i = 0; i < 7200; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(152, 224, 98, 0.52)' : i % 3 === 1 ? 'rgba(46, 98, 42, 0.42)' : 'rgba(235, 248, 148, 0.22)';
    ctx.fillRect(x, y, 2.2, 7 + Math.random() * 5);
  }

  // Tiny cheerful Ghibli meadow wildflowers (daisies, buttercups, pink blossoms!)
  const flowerCols = ['#fffdf2', '#fde047', '#fbcfe8', '#bae6fd'];
  for (let f = 0; f < 65; f++) {
    const fx = Math.random() * 512;
    const fy = Math.random() * 512;
    ctx.fillStyle = flowerCols[f % flowerCols.length];
    ctx.beginPath();
    ctx.arc(fx, fy, 2.2 + (f % 2), 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(22, 22);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Alpha-cutout Painterly Anime 3D Grass Blade Tuft + Tiny Wildflower Texture (for InstancedMesh 3D Grass!)
 */
export function createAnimeGrassTuftTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);

  for (let b = 0; b < 15; b++) {
    const bx = 28 + (b / 14) * 200;
    const lean = ((b - 7) / 7) * 42 + (Math.random() - 0.5) * 20;
    const h = 115 + Math.random() * 110;
    const g = ctx.createLinearGradient(bx, 256, bx + lean, 256 - h);
    g.addColorStop(0, '#2a6b2e');
    g.addColorStop(0.55, '#59b848');
    g.addColorStop(1, '#bdf278');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(bx - 10, 256);
    ctx.quadraticCurveTo(bx + lean * 0.4 - 4, 256 - h * 0.55, bx + lean, 256 - h);
    ctx.quadraticCurveTo(bx + lean * 0.4 + 6, 256 - h * 0.55, bx + 10, 256);
    ctx.closePath();
    ctx.fill();
  }
  // Tiny sunlit blossom dots crowning grass tips
  ['#fff8d6', '#fde047', '#fda4af'].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(72 + i * 56, 92 + (i % 2) * 26, 9, 0, Math.PI * 2);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Painterly Anime Granite Cliff & Golden Mineral Seam Texture (for Stonework Monolith Boulder Villa!)
 */
export function createSculptedRockWallTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0, '#787266');
  g.addColorStop(0.5, '#625c52');
  g.addColorStop(1, '#4c4740');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Chiseled cel-shaded anime stone facets & crack lines
  for (let i = 0; i < 48; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const w = 36 + Math.random() * 72;
    const h = 24 + Math.random() * 48;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(218, 208, 190, 0.14)' : 'rgba(28, 25, 22, 0.22)';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(24, 20, 18, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
  }
  // Glowing golden ore veins snaking through Motherstone rock!
  ctx.strokeStyle = '#f5c542';
  ctx.shadowColor = '#f5c542';
  ctx.shadowBlur = 10;
  ctx.lineWidth = 4;
  for (let v = 0; v < 5; v++) {
    ctx.beginPath();
    let vx = v * 105 + 24;
    let vy = 0;
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 8; s++) {
      vx += (Math.random() - 0.5) * 65;
      vy += 68;
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Painterly Ghibli Ancient Living Tree Bark & Emerald Moss Texture (for Naturalia Giant Treehouse Villa!)
 */
export function createAncientBarkWallTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5e3d24';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 240; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const w = 5 + Math.random() * 14;
    const h = 40 + Math.random() * 120;
    ctx.fillStyle = i % 3 === 0 ? '#785031' : i % 3 === 1 ? '#422917' : '#8c5e3a';
    ctx.fillRect(x, y, w, h);
  }
  // Lush anime moss & glowing emerald vine streaks growing along bark grooves!
  for (let m = 0; m < 45; m++) {
    const mx = Math.random() * 512;
    const my = Math.random() * 512;
    const mg = ctx.createRadialGradient(mx, my, 3, mx, my, 32);
    mg.addColorStop(0, 'rgba(74, 184, 86, 0.55)');
    mg.addColorStop(1, 'rgba(34, 120, 52, 0)');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(mx, my, 32, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Procedural Warm European-Fantasy Cobblestone Avenue Texture (for sprawling city streets & markets)
 */
export function createCobbleStreetPBR() {
  const size = 512;
  const c = document.createElement('canvas');
  const b = document.createElement('canvas');
  c.width = b.width = size;
  c.height = b.height = size;
  const ctx = c.getContext('2d');
  const btx = b.getContext('2d');

  ctx.fillStyle = '#9a8e7a';
  ctx.fillRect(0, 0, size, size);
  btx.fillStyle = '#404040';
  btx.fillRect(0, 0, size, size);

  const rows = 16;
  const cols = 12;
  const rh = size / rows;
  const cw = size / cols;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const x = col * cw + offset + 2;
      const y = r * rh + 2;
      const shade = 192 + ((r * 37 + col * 53) % 36) - 18;
      ctx.fillStyle = `rgb(${shade + 12}, ${shade + 4}, ${shade - 12})`;
      ctx.fillRect(x, y, cw - 4, rh - 4);

      btx.fillStyle = `rgb(${180 + ((r * 19 + col * 29) % 45)}, ${180 + ((r * 19 + col * 29) % 45)}, ${180 + ((r * 19 + col * 29) % 45)})`;
      btx.fillRect(x + 1, y + 1, cw - 6, rh - 6);
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(18, 18);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(18, 18);
  return { map, bumpMap };
}

/**
 * Fantasy Timber-Frame & Stucco Building Facade Texture (Mondstadt / Liyue / Fontaine blend!)
 */
export function createBuildingFacadeTexture(wallHex = '#e6dcc8', accentHex = '#593e28', warmWindow = '#ffd984') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Plastered warm stucco upper stories + carved stone foundation lower story
  ctx.fillStyle = wallHex;
  ctx.fillRect(0, 0, 512, 340);
  ctx.fillStyle = '#bfb4a0';
  ctx.fillRect(0, 340, 512, 172);

  // Stone block lines on lower shop floor
  ctx.strokeStyle = 'rgba(90, 82, 70, 0.45)';
  ctx.lineWidth = 3;
  for (let y = 368; y < 512; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Timber beams framing stories
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, 512, 18);
  ctx.fillRect(0, 168, 512, 16);
  ctx.fillRect(0, 332, 512, 18);
  [0, 165, 335, 494].forEach((tx) => ctx.fillRect(tx, 0, 18, 340));

  // Diagonal decorative timber cross-braces
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(18, 18); ctx.lineTo(165, 168);
  ctx.moveTo(494, 18); ctx.lineTo(353, 168);
  ctx.stroke();

  // Warm Arched Windows across 2 upper floors
  const winCols = [86, 256, 424];
  const winRows = [68, 224];
  winRows.forEach((wy) => {
    winCols.forEach((wx) => {
      // Wooden window frame
      ctx.fillStyle = accentHex;
      ctx.fillRect(wx - 34, wy - 6, 68, 86);
      // Warm sunlit/lantern interior glass glow
      const wg = ctx.createLinearGradient(wx, wy, wx, wy + 74);
      wg.addColorStop(0, '#6a87a8');
      wg.addColorStop(0.55, warmWindow);
      wg.addColorStop(1, '#f0a848');
      ctx.fillStyle = wg;
      ctx.fillRect(wx - 26, wy + 2, 52, 70);
      // Window mullions
      ctx.fillStyle = accentHex;
      ctx.fillRect(wx - 2, wy + 2, 4, 70);
      ctx.fillRect(wx - 26, wy + 35, 52, 4);
      // Sill + Ghibli Blooming Window Flower Box with lush greenery & bright blossoms!
      ctx.fillStyle = '#d4c8b2';
      ctx.fillRect(wx - 38, wy + 76, 76, 8);
      ctx.fillStyle = '#5c381f';
      ctx.fillRect(wx - 34, wy + 80, 68, 12);
      ctx.fillStyle = '#3c8c42';
      for (let fl = -26; fl <= 26; fl += 13) {
        ctx.beginPath();
        ctx.arc(wx + fl, wy + 78, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      ['#f43f5e', '#fbbf24', '#f472b6'].forEach((fc, fi) => {
        ctx.fillStyle = fc;
        ctx.beginPath();
        ctx.arc(wx - 20 + fi * 20, wy + 76, 4.5, 0, Math.PI * 2);
        ctx.fill();
      });
    });
  });

  // Ground-floor Shop Arched Doorway + Display Windows
  ctx.fillStyle = accentHex;
  ctx.fillRect(216, 392, 80, 120);
  ctx.fillStyle = '#422c1b';
  ctx.fillRect(224, 400, 64, 112);
  ctx.fillStyle = '#e6b84c';
  ctx.beginPath();
  ctx.arc(274, 460, 5, 0, Math.PI * 2);
  ctx.fill();

  [92, 420].forEach((sx) => {
    ctx.fillStyle = accentHex;
    ctx.fillRect(sx - 44, 396, 88, 72);
    ctx.fillStyle = warmWindow;
    ctx.fillRect(sx - 36, 404, 72, 56);
    ctx.fillStyle = accentHex;
    ctx.fillRect(sx - 2, 404, 4, 56);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createRoofTileTexture(baseHex = '#9e4738', darkHex = '#733024') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 22) {
    ctx.fillStyle = darkHex;
    ctx.fillRect(0, y, 256, 4);
    for (let x = (y % 44 === 0 ? 0 : 12); x < 256; x += 24) {
      ctx.strokeStyle = 'rgba(0,0,0,0.22)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + 12, y + 10, 11, 0, Math.PI);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Crisp 1024x1024 illustrated Genshin-inspired anime face texture mapped cleanly onto sculpted hero/NPC head!
 * Features multi-layered luminous anime iris, winged eyelashes, lower lashes, rosy anime blush hatch strokes,
 * refined nose bridge highlight, and soft glossy lips!
 */
export function createAnimeFaceTexture({ skinTone = '#fde4cf', eyeColor = '#f5b82e', hairColor = '#e4e8f0' }) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d');

  // Smooth warm luminous anime skin base with subtle forehead/chin depth shading
  const skinGrad = ctx.createLinearGradient(0, 260, 0, 780);
  skinGrad.addColorStop(0, skinTone);
  skinGrad.addColorStop(0.7, skinTone);
  skinGrad.addColorStop(1, '#ecc0a8');
  ctx.fillStyle = skinGrad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Soft warm cheekbone blush + subtle anime diagonal blush highlights
  [412, 612].forEach((bx) => {
    const bg = ctx.createRadialGradient(bx, 608, 6, bx, 608, 56);
    bg.addColorStop(0, 'rgba(255, 118, 128, 0.34)');
    bg.addColorStop(1, 'rgba(255, 118, 128, 0)');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.ellipse(bx, 608, 36, 52, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 110, 125, 0.24)';
    ctx.lineWidth = 3;
    for (let h = -1; h <= 1; h++) {
      ctx.beginPath();
      ctx.moveTo(bx + h * 11 - 5, 616);
      ctx.lineTo(bx + h * 11 + 5, 598);
      ctx.stroke();
    }
  });

  // Large, crystal-luminous Genshin-style Anime Eyes (aspect-corrected for equirectangular 2:1 sphere mapping)
  [444, 580].forEach((ex, idx) => {
    const dir = idx === 0 ? -1 : 1;

    // Soft lavender-peach upper eyelid ambient shadow
    ctx.fillStyle = 'rgba(130, 74, 78, 0.20)';
    ctx.beginPath();
    ctx.ellipse(ex, 496, 36, 52, 0, Math.PI, Math.PI * 2);
    ctx.fill();

    // Luminous sclera with soft top shadow gradient (key to real anime eyes!)
    const scG = ctx.createLinearGradient(ex, 476, ex, 594);
    scG.addColorStop(0, '#cfd4e6');
    scG.addColorStop(0.28, '#f8f9ff');
    scG.addColorStop(1, '#ffffff');
    ctx.fillStyle = scG;
    ctx.beginPath();
    ctx.ellipse(ex, 534, 33, 60, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rich 5-stop jewel-like Anime Iris
    const ig = ctx.createLinearGradient(ex, 480, ex, 590);
    ig.addColorStop(0, '#0e1022');
    ig.addColorStop(0.22, '#241c38');
    ig.addColorStop(0.48, eyeColor);
    ig.addColorStop(0.76, eyeColor);
    ig.addColorStop(0.92, '#fff5c8');
    ig.addColorStop(1, '#ffffff');
    ctx.fillStyle = ig;
    ctx.beginPath();
    ctx.ellipse(ex, 536, 24.5, 49, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle iris inner ring detail
    ctx.strokeStyle = 'rgba(15, 12, 28, 0.55)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(ex, 536, 24.5, 49, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Expressive deep anime pupil + subtle radial star ring
    ctx.fillStyle = '#0c0c1a';
    ctx.beginPath();
    ctx.ellipse(ex, 533, 10.5, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // Glowing luminous lower-iris crescent reflection
    ctx.strokeStyle = 'rgba(255, 255, 248, 0.88)';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.arc(ex, 544, 17, 0.22, Math.PI - 0.22);
    ctx.stroke();

    // Triple crisp anime specular catchlights (big upper-left star + tiny right pearl + brow glint)
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex - 9.5, 506, 8.2, 13.5, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(ex + 9.5, 554, 4.4, 7.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(ex + 7, 496, 3.2, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Bold sweeping tapered upper anime eyelash arch + outer wing flick
    ctx.strokeStyle = '#181118';
    ctx.lineWidth = 13.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ex - 33, 514 + dir * 4);
    ctx.quadraticCurveTo(ex, 456, ex + 33, 514 - dir * 4);
    ctx.stroke();

    // Outer wing lash flick
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.moveTo(ex + dir * 30, 508);
    ctx.lineTo(ex + dir * 41, 494);
    ctx.stroke();

    // Delicate lower lash rim
    ctx.strokeStyle = 'rgba(42, 26, 34, 0.52)';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(ex - 22, 586);
    ctx.quadraticCurveTo(ex, 598, ex + 22, 586);
    ctx.stroke();

    // Fine double-eyelid crease line above lashes
    ctx.strokeStyle = 'rgba(104, 62, 54, 0.58)';
    ctx.lineWidth = 4.0;
    ctx.beginPath();
    ctx.moveTo(ex - 26, 466);
    ctx.quadraticCurveTo(ex, 444, ex + 26, 466);
    ctx.stroke();

    // Expressive slender anime eyebrow matched cleanly to hair tone
    ctx.strokeStyle = hairColor === '#e4e8f0' ? '#707486' : hairColor;
    ctx.lineWidth = 7.2;
    ctx.beginPath();
    ctx.moveTo(ex - 27, 428 - dir * 6);
    ctx.quadraticCurveTo(ex, 412, ex + 27, 428 + dir * 6);
    ctx.stroke();
  });

  // Refined anime nose highlight + delicate side shadow
  ctx.fillStyle = 'rgba(175, 112, 88, 0.36)';
  ctx.beginPath();
  ctx.ellipse(515, 598, 3.6, 8.5, 0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 250, 245, 0.55)';
  ctx.beginPath();
  ctx.ellipse(509, 593, 2.5, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Soft anime lip smile with rosy lower lip shadow & tiny specular shine
  ctx.fillStyle = 'rgba(218, 118, 118, 0.34)';
  ctx.beginPath();
  ctx.ellipse(512, 656, 17, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#9c4a46';
  ctx.lineWidth = 5.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(492, 648);
  ctx.quadraticCurveTo(512, 664, 532, 648);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255, 245, 245, 0.65)';
  ctx.beginPath();
  ctx.ellipse(512, 659, 6, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Loads our REAL high-resolution `bo_5_vien_da_ngu_hanh.jpg` concept art and extracts
 * 5 individual alpha-keyed glowing crystal textures (removing the dark obsidian background
 * cleanly so the REAL stones can fly, orbit, and cast beams in 3D space!).
 */
export function loadExtractedElementalStoneTextures() {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const textures = [];
      const colW = img.width / 5;
      // Crop upper 76% of each column (just the glowing stone itself, excluding the dark stone pedestal)
      const cropH = Math.floor(img.height * 0.74);
      const cropY = Math.floor(img.height * 0.08);

      for (let i = 0; i < 5; i++) {
        const c = document.createElement('canvas');
        const outSize = 384;
        c.width = outSize;
        c.height = outSize;
        const ctx = c.getContext('2d');

        // Draw centered square crop of stone i
        const sx = Math.floor(i * colW + colW * 0.06);
        const sw = Math.floor(colW * 0.88);
        ctx.drawImage(img, sx, cropY, sw, cropH, 32, 16, outSize - 64, outSize - 32);

        // Smooth luminance/chroma alpha-keying to remove the dark slate backdrop cleanly
        const imgData = ctx.getImageData(0, 0, outSize, outSize);
        const d = imgData.data;
        for (let p = 0; p < d.length; p += 4) {
          const r = d[p];
          const g = d[p + 1];
          const b = d[p + 2];
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const sat = maxC - minC;
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          // Background dark slate has low lum (~24..48) and near-zero saturation
          const signal = Math.max(lum - 40, sat * 1.45 - 16);
          const alpha = Math.max(0, Math.min(1, signal / 38));

          // Soft circular edge vignette to eliminate any side bleed
          const px = (p / 4) % outSize;
          const py = Math.floor((p / 4) / outSize);
          const dx = (px - outSize / 2) / (outSize * 0.48);
          const dy = (py - outSize / 2) / (outSize * 0.48);
          const edgeFade = Math.max(0, Math.min(1, (1.0 - Math.hypot(dx, dy)) * 3.8));

          d[p + 3] = Math.round(alpha * edgeFade * 255);
        }
        ctx.putImageData(imgData, 0, 0);

        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        textures.push(tex);
      }
      resolve(textures);
    };
    img.onerror = () => resolve([]);
    img.src = './assets/stones/bo_5_vien_da_ngu_hanh.jpg';
  });
}

/**
 * REALISTIC PLOWED FARM SOIL FURROW TEXTURE + BUMP MAP (No flat brown rectangles!)
 * Draws deep sun-lit parallel plowed ridges, soil clods, organic pebbles & damp irrigation troughs.
 */
export function createFurrowedSoilTexture(baseHex = '#5d3e24', ridgeHex = '#7c5534', furrowHex = '#3a2414') {
  const size = 512;
  const c = document.createElement('canvas');
  const b = document.createElement('canvas');
  c.width = b.width = size;
  c.height = b.height = size;
  const ctx = c.getContext('2d');
  const btx = b.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);
  btx.fillStyle = '#808080';
  btx.fillRect(0, 0, size, size);

  const furrows = 12;
  const step = size / furrows;
  for (let i = 0; i < furrows; i++) {
    const y0 = i * step;
    const g = ctx.createLinearGradient(0, y0, 0, y0 + step);
    g.addColorStop(0.0, furrowHex);
    g.addColorStop(0.28, ridgeHex);
    g.addColorStop(0.55, baseHex);
    g.addColorStop(0.88, furrowHex);
    ctx.fillStyle = g;
    ctx.fillRect(0, y0, size, step);

    const bg = btx.createLinearGradient(0, y0, 0, y0 + step);
    bg.addColorStop(0.0, '#181818');
    bg.addColorStop(0.32, '#f0f0f0');
    bg.addColorStop(0.62, '#a8a8a8');
    bg.addColorStop(1.0, '#181818');
    btx.fillStyle = bg;
    btx.fillRect(0, y0, size, step);
  }

  // Organic soil clods & mineral speckles
  for (let k = 0; k < 2200; k++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 1 + Math.random() * 2.8;
    ctx.fillStyle = k % 3 === 0 ? 'rgba(42,24,12,0.35)' : k % 3 === 1 ? 'rgba(155,112,72,0.28)' : 'rgba(92,118,58,0.16)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  return { map, bumpMap };
}

/**
 * HAND-PAINTED ANIME/GHIBLI BOTANICAL PLANT CARD TEXTURE (Zero fake geometric cones/spheres!)
 * Renders authentic drooping rice sheaves, leafy carrot/radish tops, trellised tomato/cucumber vines,
 * giant sunflowers, purple lavender spikes, red roses, tulips, strawberries & orchard fruit clusters!
 */
export function createBotanicalPlantCardTexture(kind = 'rice') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);

  const drawBlade = (x0, y0, cx, cy, x1, y1, w, col) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(cx, cy, x1, y1);
    ctx.stroke();
  };

  const drawLeaf = (x, y, rx, ry, rot, col) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  if (kind === 'rice' || kind === 'wheat') {
    // Lush drooping golden rice stalks heavy with sunlit grain panicles!
    for (let i = 0; i < 24; i++) {
      const bx = 50 + (i / 23) * 156;
      const lean = (bx - 128) * 0.72 + (i % 3 - 1) * 18;
      const topY = 26 + (i % 4) * 14;
      drawBlade(bx, 252, bx + lean * 0.4, 145, bx + lean, topY + 22, 4.5, i % 3 === 0 ? '#659632' : '#c8a832');
      // Heavy drooping golden grain head
      ctx.fillStyle = i % 2 === 0 ? '#f6c83b' : '#eab308';
      for (let g = 0; g < 6; g++) {
        const t = g / 5;
        const gx = bx + lean * (0.72 + t * 0.34);
        const gy = topY + 12 + t * 28;
        ctx.beginPath();
        ctx.ellipse(gx, gy, 5.5, 9.5, lean > 0 ? 0.55 : -0.55, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (kind === 'sunflower') {
    // Tall leafy stalks crowned by radiant golden-brown Sunflowers!
    const stems = [[78, 72, 34], [134, 52, 40], [186, 84, 32]];
    stems.forEach(([sx, sy, rad]) => {
      drawBlade(sx, 252, sx + 8, 175, sx, sy + 10, 9, '#2e7d32');
      drawLeaf(sx - 24, 168, 28, 13, -0.45, '#3da342');
      drawLeaf(sx + 24, 195, 26, 12, 0.5, '#2e7d32');
      // 16 bright yellow petals
      for (let p = 0; p < 16; p++) {
        const a = (p / 16) * Math.PI * 2;
        drawLeaf(sx + Math.cos(a) * rad, sy + Math.sin(a) * rad, 13, 6, a, p % 2 === 0 ? '#facc15' : '#eab308');
      }
      ctx.fillStyle = '#4a2511';
      ctx.beginPath();
      ctx.arc(sx, sy, rad * 0.56, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (kind === 'lavender') {
    // Fragrant purple-violet French Lavender spikes!
    for (let i = 0; i < 20; i++) {
      const bx = 42 + (i / 19) * 172;
      const lean = (bx - 128) * 0.35;
      const topY = 34 + (i % 4) * 18;
      drawBlade(bx, 252, bx + lean * 0.4, 165, bx + lean, topY + 35, 4, '#3e7c4c');
      for (let b = 0; b < 7; b++) {
        ctx.fillStyle = b % 2 === 0 ? '#9333ea' : '#c084fc';
        ctx.beginPath();
        ctx.ellipse(bx + lean * (0.75 + b * 0.04) + ((b % 2) * 6 - 3), topY + b * 10, 6.5, 5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (kind === 'rose' || kind === 'tulip' || kind === 'daisy') {
    const colA = kind === 'rose' ? '#e11d48' : kind === 'tulip' ? '#f43f5e' : '#ffffff';
    const colB = kind === 'rose' ? '#fb7185' : kind === 'tulip' ? '#facc15' : '#fef08a';
    for (let i = 0; i < 16; i++) {
      const bx = 38 + (i / 15) * 180;
      const topY = 58 + (i % 3) * 32;
      drawBlade(bx, 252, bx + (i % 2 ? 10 : -10), 180, bx, topY + 12, 4.5, '#2d7a36');
      drawLeaf(bx - 14, topY + 62, 16, 8, -0.5, '#399e44');
      drawLeaf(bx + 14, topY + 80, 16, 8, 0.5, '#2d7a36');
      ctx.fillStyle = i % 2 === 0 ? colA : colB;
      ctx.beginPath();
      ctx.arc(bx, topY, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = kind === 'daisy' ? '#f59e0b' : '#ffe4e6';
      ctx.beginPath();
      ctx.arc(bx, topY, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 'tomato' || kind === 'cucumber' || kind === 'grape') {
    // Bamboo Trellis Stakes + Lush Climbing Vines + Clusters of Red Tomatoes / Green Cucumbers / Purple Grapes!
    ctx.strokeStyle = '#9e7540';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(64, 254); ctx.lineTo(118, 22);
    ctx.moveTo(192, 254); ctx.lineTo(138, 22);
    ctx.moveTo(46, 118); ctx.lineTo(210, 118);
    ctx.stroke();

    for (let l = 0; l < 36; l++) {
      const lx = 48 + Math.random() * 160;
      const ly = 45 + Math.random() * 185;
      drawLeaf(lx, ly, 18 + Math.random() * 10, 11 + Math.random() * 6, Math.random() * Math.PI, l % 2 === 0 ? '#277a32' : '#43a847');
    }
    for (let f = 0; f < 14; f++) {
      const fx = 58 + (f % 5) * 34 + (f % 2) * 8;
      const fy = 62 + Math.floor(f / 5) * 56 + (f % 3) * 8;
      if (kind === 'tomato') {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.arc(fx, fy, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fca5a5';
        ctx.beginPath(); ctx.arc(fx - 4, fy - 4, 4, 0, Math.PI * 2); ctx.fill();
      } else if (kind === 'cucumber') {
        drawLeaf(fx, fy, 8, 22, 0.25, '#16a34a');
        drawLeaf(fx - 2, fy - 4, 3, 14, 0.25, '#86efac');
      } else {
        // Hanging purple grape cluster!
        for (let b = 0; b < 6; b++) {
          ctx.fillStyle = b % 2 === 0 ? '#7e22ce' : '#a855f7';
          ctx.beginPath();
          ctx.arc(fx + (b % 3 - 1) * 7, fy + Math.floor(b / 3) * 9, 6.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  } else {
    // Lush Root & Ground Crops (Carrots, White Radishes, Potatoes, Strawberries, Pumpkin/Watermelon Vines!)
    const isCarrot = kind === 'carrot';
    const isRadish = kind === 'radish';
    const isStrawberry = kind === 'strawberry';
    const isPumpkin = kind === 'pumpkin';
    const isMelon = kind === 'watermelon';

    // Dense feathery green foliage!
    for (let i = 0; i < 28; i++) {
      const bx = 40 + (i / 27) * 176;
      const topY = isPumpkin || isMelon ? 115 + (i % 3) * 20 : 62 + (i % 4) * 20;
      drawBlade(bx, 238, bx + (bx - 128) * 0.35, 160, bx + (bx - 128) * 0.55, topY, 6, i % 2 === 0 ? '#2e8a38' : '#4cc452');
      drawLeaf(bx + (bx - 128) * 0.42, topY + 12, 18, 10, (bx - 128) * 0.01, '#3da846');
    }

    if (isCarrot || isRadish) {
      // Bright orange carrots / white radishes peeking crisply out of the base!
      [74, 128, 182].forEach((rx) => {
        ctx.fillStyle = isCarrot ? '#f97316' : '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(rx - 14, 212);
        ctx.lineTo(rx + 14, 212);
        ctx.lineTo(rx, 254);
        ctx.closePath();
        ctx.fill();
      });
    } else if (isStrawberry) {
      for (let s = 0; s < 12; s++) {
        const sx = 54 + (s % 4) * 48 + (s % 2) * 10;
        const sy = 152 + Math.floor(s / 4) * 32;
        ctx.fillStyle = '#e11d48';
        ctx.beginPath(); ctx.ellipse(sx, sy, 9, 12, 0, 0, Math.PI * 2); ctx.fill();
      }
    } else if (isPumpkin || isMelon) {
      [82, 174].forEach((px) => {
        ctx.fillStyle = isPumpkin ? '#ea580c' : '#15803d';
        ctx.beginPath(); ctx.ellipse(px, 216, 36, 26, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = isPumpkin ? '#9a3412' : '#052e16';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(px, 216, 18, 25, 0, 0, Math.PI * 2); ctx.stroke();
      });
    } else {
      // Potatoes peeking out of plowed loam
      [76, 128, 180].forEach((px) => {
        ctx.fillStyle = '#c49250';
        ctx.beginPath(); ctx.ellipse(px, 228, 22, 15, 0.2, 0, Math.PI * 2); ctx.fill();
      });
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
