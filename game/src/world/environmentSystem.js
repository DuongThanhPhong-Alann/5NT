import * as THREE from 'three';

export const SEASONS = [
  { id: 'spring', name: 'Mùa Xuân', icon: '🌸', fogTint: 0xe2f0ff, sunWarmth: 0xfff3de, particleColor: 0xffb7d5, grassTint: 0xffffff },
  { id: 'summer', name: 'Mùa Hạ', icon: '☀️', fogTint: 0xd4ecff, sunWarmth: 0xfff6d6, particleColor: 0xffe478, grassTint: 0xf4ffea },
  { id: 'autumn', name: 'Mùa Thu', icon: '🍁', fogTint: 0xf2dfc8, sunWarmth: 0xffd2a1, particleColor: 0xf97316, grassTint: 0xffdfad },
  { id: 'winter', name: 'Mùa Đông', icon: '❄️', fogTint: 0xdbeafe, sunWarmth: 0xe6f2ff, particleColor: 0xffffff, grassTint: 0xdceeff }
];

export const WEATHERS = [
  { id: 'sunny', name: 'Nắng Đẹp', icon: '☀️' },
  { id: 'rain', name: 'Mưa Rào', icon: '🌧' },
  { id: 'fog', name: 'Sương Mù', icon: '🌫' },
  { id: 'wind', name: 'Gió Lớn', icon: '💨' }
];

/**
 * Upgraded Sky Dome GLSL Shader supporting FULL 24h Day/Night Cycle:
 * - Animated drifting volumetric clouds (darkening during rain/storm!)
 * - Crisp glowing Sun disc by day & radiant Moon disc + twinkling starfield at night!
 */
export function createDynamicSkyShader() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0.32, 0.55, -0.78).normalize() },
      uMoonDir: { value: new THREE.Vector3(-0.32, -0.55, 0.78).normalize() },
      uZenith: { value: new THREE.Color(0x1f5cb8) },
      uMid: { value: new THREE.Color(0x5c9ed9) },
      uHorizon: { value: new THREE.Color(0xdbc9ad) },
      uStarStrength: { value: 0.0 },
      uCloudCover: { value: 0.56 },
      uCloudDarkness: { value: 0.0 },
      uWindSpeed: { value: 1.0 }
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
      uniform vec3 uMoonDir;
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform float uStarStrength;
      uniform float uCloudCover;
      uniform float uCloudDarkness;
      uniform float uWindSpeed;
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

        vec3 sky = mix(uHorizon, uMid, smoothstep(0.0, 0.28, h));
        sky = mix(sky, uZenith, smoothstep(0.22, 0.85, h));

        // Sun glow & golden disc
        float sunAmt = max(dot(d, normalize(uSunDir)), 0.0);
        float sunVis = smoothstep(-0.08, 0.12, uSunDir.y) * (1.0 - uCloudDarkness * 0.72);
        sky += vec3(1.0, 0.80, 0.52) * pow(sunAmt, 9.0) * 0.28 * sunVis;
        sky += vec3(1.0, 0.96, 0.86) * pow(sunAmt, 240.0) * 0.85 * sunVis;

        // Moon glow & silver disc at night
        float moonAmt = max(dot(d, normalize(uMoonDir)), 0.0);
        float moonVis = smoothstep(-0.05, 0.14, uMoonDir.y) * (1.0 - uCloudDarkness * 0.65);
        sky += vec3(0.58, 0.76, 1.0) * pow(moonAmt, 14.0) * 0.20 * moonVis;
        sky += vec3(0.95, 0.97, 1.0) * smoothstep(0.9982, 0.9994, moonAmt) * 1.15 * moonVis;

        // Crisp twinkling night stars!
        if (uStarStrength > 0.02 && d.y > 0.05) {
          vec2 grid = d.xz / (d.y + 0.35) * 115.0;
          vec2 starUV = floor(grid);
          float st = hash(starUV);
          if (st > 0.986) {
            float twinkle = 0.55 + 0.45 * sin(uTime * 3.2 + st * 90.0);
            float halo = 1.0 - smoothstep(.02, .33, length(fract(grid) - .5));
            sky += vec3(0.88, 0.94, 1.0) * halo * twinkle * uStarStrength * smoothstep(0.05, 0.25, d.y);
          }
        }

        // Animated drifting clouds (responsive to Wind speed & Rain storm cover!)
        if (d.y > 0.025) {
          vec2 uv = d.xz / (d.y + 0.24) * 1.65 + vec2(uTime * 0.012 * uWindSpeed, uTime * 0.005 * uWindSpeed);
          float cl = fbm(uv);
          float thresh = mix(0.50, 0.32, uCloudDarkness);
          float mask = smoothstep(thresh, thresh + 0.14, cl) * smoothstep(0.025, 0.22, d.y);
          vec3 dayCloud = mix(vec3(0.92, 0.94, 0.98), uHorizon * 1.08, pow(sunAmt, 2.2) * sunVis);
          vec3 stormCloud = mix(vec3(0.32, 0.38, 0.48), vec3(0.14, 0.18, 0.26), uStarStrength);
          vec3 cloudCol = mix(dayCloud, stormCloud, uCloudDarkness);
          cloudCol *= mix(1.0, 0.32, uStarStrength);
          sky = mix(sky, cloudCol, mask * uCloudCover);
        }

        gl_FragColor = vec4(sky, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    side: THREE.BackSide,
    depthWrite: false
  });
}

/**
 * Upgraded Reflective Water Shader (Item 17: Real Fresnel Sky Reflection + Sun/Moon Specular Glitter + Rippling Caustics!)
 * Zero extra render passes so it stays blazing fast on both PC & Mobile!
 */
export function createReflectiveWaterShader(deepHex = 0x0b5d8f, brightHex = 0x67e8f9) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(deepHex) },
      uBright: { value: new THREE.Color(brightHex) },
      uSunDir: { value: new THREE.Vector3(0.32, 0.55, -0.78).normalize() },
      uSkyColor: { value: new THREE.Color(0x88c4f4) },
      uSunColor: { value: new THREE.Color(0xfff4d4) },
      uRainRipple: { value: 0.0 }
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
      uniform vec3 uDeep;
      uniform vec3 uBright;
      uniform vec3 uSunDir;
      uniform vec3 uSkyColor;
      uniform vec3 uSunColor;
      uniform float uRainRipple;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vec2 wp = vWorldPos.xz * 0.22;
        float w1 = sin(wp.x * 2.1 + uTime * 2.4) * cos(wp.y * 1.9 - uTime * 1.8);
        float w2 = sin((wp.x - wp.y) * 3.4 - uTime * 3.1) * 0.5;
        float rainRing = sin(length(fract(wp * 1.4) - 0.5) * 28.0 - uTime * 9.0) * 0.5 + 0.5;
        float caustic = pow(clamp(0.5 + (w1 + w2) * 0.35 + rainRing * uRainRipple * 0.28, 0.0, 1.0), 2.1);

        // Perturbed animated water normal for real Fresnel sky & sun reflections!
        vec3 N = normalize(vec3(
          cos(wp.x * 2.1 + uTime * 2.4) * 0.09 + sin(wp.y * 4.2 - uTime * 3.5) * 0.04,
          1.0,
          sin(wp.y * 1.9 - uTime * 1.8) * 0.09 + cos(wp.x * 3.8 + uTime * 2.9) * 0.04
        ));
        vec3 V = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);

        vec3 L = normalize(vec3(uSunDir.x, max(abs(uSunDir.y), 0.16), uSunDir.z));
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), 96.0);

        vec3 baseWater = mix(uDeep, uBright, 0.30 + caustic * 0.48);
        vec3 col = mix(baseWater, uSkyColor * 1.05, clamp(fresnel * 0.72 + 0.08, 0.0, 0.78));
        col += uSunColor * spec * 1.45;
        float foam = smoothstep(0.84, 0.99, caustic);
        col += vec3(0.92, 0.98, 1.0) * foam * 0.35;

        gl_FragColor = vec4(col, 0.90);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent: true
  });
}

/**
 * Volumetric God-Ray Shader (Item 17: Sunbeams streaming softly through Palace/House windows & Tree canopies!)
 */
export function createGodRayMaterial(colorHex = 0xffe8a3, opacity = 0.22) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uOpacity: { value: opacity },
      uTime: { value: 0 }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        float edge = pow(abs(dot(vNormal, vViewDir)), 1.35);
        float vFade = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
        float shimmer = 0.85 + 0.15 * sin(vUv.x * 18.0 + uTime * 1.2);
        float a = edge * vFade * shimmer * uOpacity;
        gl_FragColor = vec4(uColor, a);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

/**
 * Complete Environment Manager:
 * - 24h Day/Night Cycle (auto-advancing + manual time jump!)
 * - 4 Seasons (Spring/Summer/Autumn/Winter)
 * - 4 Weathers (Sunny/Rain/Fog/Wind)
 * - GPU Weather Particles (Rain streaks, Wind gusts, Seasonal Petals/Leaves/Snowflakes)
 * - Volumetric Sunbeam Cones & Window Shafts controller
 */
export class EnvironmentSystem {
  constructor({ scene, skyMat, sunLight, hemiLight, waterShaders }) {
    this.scene = scene;
    this.skyMat = skyMat;
    this.sunLight = sunLight;
    this.hemiLight = hemiLight;
    this.waterShaders = waterShaders;

    this.worldHour = 9.5; // Starts at crisp sunny morning 09:30!
    this.timePaused = false;
    this.timeSpeed = 0.22; // ~1 full 24h day every ~110 seconds (natural, observable NPC schedules!)
    this.seasonIdx = 0; // 0: Spring, 1: Summer, 2: Autumn, 3: Winter
    this.weatherIdx = 0; // 0: Sunny, 1: Rain, 2: Fog, 3: Wind
    this.windStrength = 1.0;
    this.godRayMats = [];
    this.sunDir = new THREE.Vector3(0.32, 0.55, -0.78).normalize();
    this.particleDensity = 1.0;

    this._buildWeatherParticles();
    this._buildCanopyGodRays();
  }

  get season() {
    return SEASONS[this.seasonIdx];
  }

  get weather() {
    return WEATHERS[this.weatherIdx];
  }

  get formattedClock() {
    const h = Math.floor(this.worldHour) % 24;
    const m = Math.floor((this.worldHour - Math.floor(this.worldHour)) * 60);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  get timeOfDayLabel() {
    const h = this.worldHour;
    if (h >= 5 && h < 8) return '🌅 Bình Minh';
    if (h >= 8 && h < 11.5) return '🌤 Buổi Sáng';
    if (h >= 11.5 && h < 14.5) return '☀️ Buổi Trưa';
    if (h >= 14.5 && h < 17.5) return '🌤 Buổi Chiều';
    if (h >= 17.5 && h < 19.5) return '🌇 Hoàng Hôn';
    return '🌙 Đêm Trăng Sao';
  }

  setHour(h) {
    this.worldHour = ((h % 24) + 24) % 24;
  }

  advanceHours(deltaH) {
    this.setHour(this.worldHour + deltaH);
  }

  cycleSeason() {
    this.seasonIdx = (this.seasonIdx + 1) % SEASONS.length;
    this._refreshSeasonParticles();
    return this.season;
  }

  setSeasonById(id) {
    const i = SEASONS.findIndex((s) => s.id === id);
    if (i >= 0) {
      this.seasonIdx = i;
      this._refreshSeasonParticles();
    }
  }

  cycleWeather() {
    this.weatherIdx = (this.weatherIdx + 1) % WEATHERS.length;
    return this.weather;
  }

  setWeatherById(id) {
    const i = WEATHERS.findIndex((w) => w.id === id);
    if (i >= 0) this.weatherIdx = i;
  }

  setQuality(level) {
    this.particleDensity = level === 'low' ? 0.35 : level === 'medium' ? 0.7 : 1.0;
    if (this.rainPoints) this.rainPoints.geometry.setDrawRange(0, Math.floor(this.rainCount * this.particleDensity));
    if (this.seasonPoints) this.seasonPoints.geometry.setDrawRange(0, Math.floor(this.seasonCount * this.particleDensity));
    if (this.windLines) this.windLines.visible = level !== 'low';
  }

  registerGodRayMaterial(mat) {
    this.godRayMats.push(mat);
  }

  _buildWeatherParticles() {
    // 1. Slanted Raindrops around player (LineSegments for authentic anime rain streaks!)
    this.rainCount = 650;
    const rainPos = new Float32Array(this.rainCount * 2 * 3);
    this.rainSeeds = new Float32Array(this.rainCount * 3);
    for (let i = 0; i < this.rainCount; i++) {
      this.rainSeeds[i * 3] = (Math.random() - 0.5) * 62;
      this.rainSeeds[i * 3 + 1] = Math.random() * 28;
      this.rainSeeds[i * 3 + 2] = (Math.random() - 0.5) * 62;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
    this.rainPoints = new THREE.LineSegments(
      rainGeo,
      new THREE.LineBasicMaterial({ color: 0xc8e4ff, transparent: true, opacity: 0.55 })
    );
    this.rainPoints.frustumCulled = false;
    this.rainPoints.visible = false;
    this.scene.add(this.rainPoints);

    // 2. Seasonal Floating Particles (Spring Sakura Petals / Summer Golden Motes / Autumn Maple Leaves / Winter Snow!)
    this.seasonCount = 320;
    const sPos = new Float32Array(this.seasonCount * 3);
    this.seasonSeeds = new Float32Array(this.seasonCount * 4);
    for (let i = 0; i < this.seasonCount; i++) {
      this.seasonSeeds[i * 4] = (Math.random() - 0.5) * 68;
      this.seasonSeeds[i * 4 + 1] = Math.random() * 22;
      this.seasonSeeds[i * 4 + 2] = (Math.random() - 0.5) * 68;
      this.seasonSeeds[i * 4 + 3] = Math.random() * Math.PI * 2;
      sPos[i * 3] = this.seasonSeeds[i * 4];
      sPos[i * 3 + 1] = this.seasonSeeds[i * 4 + 1];
      sPos[i * 3 + 2] = this.seasonSeeds[i * 4 + 2];
    }
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    const petal = document.createElement('canvas');
    petal.width = petal.height = 32;
    const brush = petal.getContext('2d');
    brush.fillStyle = '#ffffff';
    brush.fill(new Path2D('M 4 26 Q -2 7 23 2 L 22 8 L 29 5 Q 29 25 4 26'));
    this.seasonMat = new THREE.PointsMaterial({
      map: new THREE.CanvasTexture(petal),
      color: SEASONS[0].particleColor,
      size: 0.36,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });
    this.seasonPoints = new THREE.Points(sGeo, this.seasonMat);
    this.seasonPoints.frustumCulled = false;
    this.scene.add(this.seasonPoints);

    // 3. Streaming Anime Wind Gust Ribbons (Visible during Wind weather!)
    this.windCount = 48;
    const wPos = new Float32Array(this.windCount * 2 * 3);
    this.windSeeds = new Float32Array(this.windCount * 3);
    for (let i = 0; i < this.windCount; i++) {
      this.windSeeds[i * 3] = (Math.random() - 0.5) * 64;
      this.windSeeds[i * 3 + 1] = 1.0 + Math.random() * 14;
      this.windSeeds[i * 3 + 2] = (Math.random() - 0.5) * 64;
    }
    const wGeo = new THREE.BufferGeometry();
    wGeo.setAttribute('position', new THREE.BufferAttribute(wPos, 3));
    this.windLines = new THREE.LineSegments(
      wGeo,
      new THREE.LineBasicMaterial({ color: 0xe8f6ff, transparent: true, opacity: 0.42 })
    );
    this.windLines.frustumCulled = false;
    this.windLines.visible = false;
    this.scene.add(this.windLines);
  }

  _buildCanopyGodRays() {
    // Volumetric sunlit god-rays piercing diagonally through Plaza trees, Palace windows & Hero Villa!
    this.godRayGroup = new THREE.Group();
    const rayMat = createGodRayMaterial(0xffe7a8, 0.16);
    this.registerGodRayMaterial(rayMat);

    const spots = [
      // Plaza golden tree canopy shafts
      { x: -14, y: 8.5, z: -26, rTop: 0.7, rBot: 3.4, h: 16 },
      { x: 14, y: 8.5, z: -26, rTop: 0.7, rBot: 3.4, h: 16 },
      { x: -19, y: 8.2, z: 26, rTop: 0.6, rBot: 3.0, h: 15 },
      { x: 19, y: 8.2, z: 26, rTop: 0.6, rBot: 3.0, h: 15 },
      // Grand Royal Palace Throne Hall Window Sunbeams (slanted golden cathedral shafts!)
      { x: -11, y: 11.5, z: -124, rTop: 1.1, rBot: 4.5, h: 18 },
      { x: 11, y: 11.5, z: -124, rTop: 1.1, rBot: 4.5, h: 18 },
      { x: -11, y: 11.5, z: -135, rTop: 1.1, rBot: 4.5, h: 18 },
      { x: 11, y: 11.5, z: -135, rTop: 1.1, rBot: 4.5, h: 18 },
      // Hero Capital Villa Living Room Window Shaft
      { x: 74, y: 3.2, z: -32, rTop: 0.45, rBot: 2.1, h: 7.5 },
      // Sakura Festival Park canopy rays
      { x: 265, y: 8.5, z: 270, rTop: 0.8, rBot: 3.8, h: 16 },
      { x: 300, y: 8.5, z: 295, rTop: 0.8, rBot: 3.8, h: 16 }
    ];
    spots.forEach((s) => {
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(s.rTop, s.rBot, s.h, 12, 1, true), rayMat);
      mesh.position.set(s.x, s.y, s.z);
      mesh.rotation.z = -0.34;
      mesh.rotation.x = 0.22;
      this.godRayGroup.add(mesh);
    });
    this.scene.add(this.godRayGroup);
  }

  _refreshSeasonParticles() {
    const s = this.season;
    this.seasonMat.color.setHex(s.particleColor);
    this.seasonMat.size = s.id === 'winter' ? 0.18 : s.id === 'autumn' ? 0.34 : 0.26;
  }

  update({ dt, t, playerPos, currentRegion, activeKingdom, ateMiracleFruit }) {
    if (!this.timePaused) {
      this.worldHour = (this.worldHour + dt * this.timeSpeed) % 24;
    }

    const h = this.worldHour;
    const isRain = this.weather.id === 'rain';
    const isFog = this.weather.id === 'fog';
    const isWind = this.weather.id === 'wind';
    const isWinter = this.season.id === 'winter';
    this.windStrength = isWind ? 3.2 : isRain ? 1.8 : 1.0;

    // 1. Sun & Moon Orbital Arc across the 24h Sky
    const sunAngle = ((h - 6) / 24) * Math.PI * 2; // 0 at 6am, PI/2 at noon, PI at 6pm
    const sunY = Math.sin(sunAngle);
    const sunX = Math.cos(sunAngle) * 0.82;
    const sunZ = -0.56;
    this.sunDir.set(sunX, sunY, sunZ).normalize();
    const moonDir = this.sunDir.clone().negate();

    // Daylight factor (0 at deep night, 1 at midday) & Golden Hour factor
    const dayFactor = THREE.MathUtils.smoothstep(sunY, -0.14, 0.28);
    const goldenFactor = Math.exp(-Math.pow((sunY - 0.06) / 0.17, 2));
    const starStrength = THREE.MathUtils.smoothstep(-sunY, -0.02, 0.26) * (isRain ? 0.15 : 1.0);

    // 2. Sky Colors, Fog & Directional Sun/Moon Lighting (respecting Kingdom overrides when outside Capital!)
    const zenithDay = new THREE.Color(isWinter ? 0x2b5e9e : this.season.id === 'autumn' ? 0x2a5496 : 0x1d58b5);
    const midDay = new THREE.Color(isWinter ? 0x7cb0db : this.season.id === 'autumn' ? 0x7ca2c9 : 0x5c9ed9);
    const horizonDay = new THREE.Color(this.season.fogTint);

    const zenithNight = new THREE.Color(0x060b1c);
    const midNight = new THREE.Color(0x0e1a36);
    const horizonNight = new THREE.Color(0x182647);

    const sunsetGold = new THREE.Color(0xf9844a);
    const stormGrey = new THREE.Color(0x526175);

    const zCol = zenithNight.clone().lerp(zenithDay, dayFactor);
    const mCol = midNight.clone().lerp(midDay, dayFactor).lerp(sunsetGold, goldenFactor * 0.42);
    const hCol = horizonNight.clone().lerp(horizonDay, dayFactor).lerp(sunsetGold, goldenFactor * 0.68);
    if (isRain) {
      zCol.lerp(stormGrey, 0.55);
      mCol.lerp(stormGrey, 0.60);
      hCol.lerp(stormGrey, 0.52);
    } else if (isFog) {
      hCol.lerp(new THREE.Color(0xcbd5e1), 0.55);
    }

    if (currentRegion === 'capital') {
      this.skyMat.uniforms.uZenith.value.copy(zCol);
      this.skyMat.uniforms.uMid.value.copy(mCol);
      this.skyMat.uniforms.uHorizon.value.copy(hCol);
      this.scene.fog.color.copy(hCol);
      this.scene.fog.density = isFog ? 0.011 : isRain ? 0.006 : 0.00365;
    } else if (activeKingdom && !(currentRegion === 'thuy' && playerPos.y < -0.8)) {
      const sc = activeKingdom.skyConfig;
      this.skyMat.uniforms.uZenith.value.setHex(sc.zenith).multiplyScalar(0.28 + 0.72 * dayFactor);
      this.skyMat.uniforms.uMid.value.setHex(sc.mid).multiplyScalar(0.28 + 0.72 * dayFactor);
      this.skyMat.uniforms.uHorizon.value.setHex(sc.horizon).multiplyScalar(0.32 + 0.68 * dayFactor);
      this.scene.fog.color.copy(this.skyMat.uniforms.uHorizon.value);
      this.scene.fog.density = isFog ? Math.max(0.002, sc.fogDensity * 2.4) : isRain ? .0015 : Math.max(.00038, sc.fogDensity);
    }

    this.skyMat.uniforms.uSunDir.value.copy(this.sunDir);
    this.skyMat.uniforms.uMoonDir.value.copy(moonDir);
    this.skyMat.uniforms.uStarStrength.value = starStrength;
    this.skyMat.uniforms.uCloudDarkness.value = isRain ? 0.85 : isFog ? 0.45 : 0.0;
    this.skyMat.uniforms.uCloudCover.value = isRain ? 0.88 : isFog ? 0.75 : 0.84;
    this.skyMat.uniforms.uWindSpeed.value = this.windStrength;

    // Position Directional Light on Sun by day or Moon by night so shadows move realistically!
    const activeDir = sunY >= -0.05 ? this.sunDir : moonDir;
    const shadowElev = Math.max(0.25, activeDir.y);
    this.sunLight.position.set(
      playerPos.x + activeDir.x * 85,
      playerPos.y + shadowElev * 92,
      playerPos.z + activeDir.z * 85
    );
    this.sunLight.target.position.copy(playerPos);
    this.sunLight.target.updateMatrixWorld();

    const sunColorDay = new THREE.Color(this.season.sunWarmth).lerp(new THREE.Color(0xff9f59), goldenFactor * 0.65);
    const moonColor = new THREE.Color(0x8cb8ff);
    this.sunLight.color.copy(sunY >= -0.05 ? sunColorDay : moonColor);
    const weatherDim = isRain ? 0.62 : isFog ? 0.78 : 1.0;
    this.sunLight.intensity = (sunY >= -0.05 ? (0.45 + 1.58 * dayFactor) : 0.55) * weatherDim;

    if (this.hemiLight) {
      this.hemiLight.color.copy(dayFactor > 0.25 ? new THREE.Color(0xb8dcff) : new THREE.Color(0x2d4470));
      this.hemiLight.groundColor.copy(dayFactor > 0.25 ? new THREE.Color(0x6b5c47) : new THREE.Color(0x161c2e));
      this.hemiLight.intensity = (0.4 + 0.56 * dayFactor) * (isRain ? 0.82 : 1.0);
    }

    // 3. Sync Reflective Water Shaders with Live Sun/Sky/Rain!
    for (const wMat of this.waterShaders) {
      if (wMat.uniforms.uSunDir) wMat.uniforms.uSunDir.value.copy(activeDir);
      if (wMat.uniforms.uSkyColor) wMat.uniforms.uSkyColor.value.copy(mCol);
      if (wMat.uniforms.uSunColor) wMat.uniforms.uSunColor.value.copy(this.sunLight.color);
      if (wMat.uniforms.uRainRipple) wMat.uniforms.uRainRipple.value = isRain ? 1.0 : 0.0;
    }

    // 4. Volumetric God-Rays visibility (shimmering gold during sunny day, hidden during heavy rain/night!)
    const showRays = currentRegion === 'capital' && dayFactor > 0.2 && !isRain && !isFog;
    this.godRayGroup.visible = showRays;
    if (showRays) {
      const rayOp = 0.16 * dayFactor * (1 + goldenFactor * 0.45);
      for (const gm of this.godRayMats) {
        gm.uniforms.uTime.value = t;
        gm.uniforms.uOpacity.value = rayOp;
        gm.uniforms.uColor.value.copy(sunColorDay);
      }
    }

    // 5. Update 3D Rain Streaks around Player
    this.rainPoints.visible = isRain && !(currentRegion === 'thuy' && playerPos.y < -0.5);
    if (this.rainPoints.visible) {
      const attr = this.rainPoints.geometry.attributes.position;
      const arr = attr.array;
      const drawCount = Math.floor(this.rainCount * this.particleDensity);
      for (let i = 0; i < drawCount; i++) {
        this.rainSeeds[i * 3 + 1] -= dt * 36.0;
        this.rainSeeds[i * 3] += dt * 4.5;
        if (this.rainSeeds[i * 3 + 1] < -1.5) {
          this.rainSeeds[i * 3 + 1] = 24 + Math.random() * 6;
          this.rainSeeds[i * 3] = (Math.random() - 0.5) * 62;
          this.rainSeeds[i * 3 + 2] = (Math.random() - 0.5) * 62;
        }
        const rx = playerPos.x + this.rainSeeds[i * 3];
        const ry = playerPos.y + this.rainSeeds[i * 3 + 1];
        const rz = playerPos.z + this.rainSeeds[i * 3 + 2];
        const j = i * 6;
        arr[j] = rx;
        arr[j + 1] = ry;
        arr[j + 2] = rz;
        arr[j + 3] = rx - 0.18;
        arr[j + 4] = ry + 1.35;
        arr[j + 5] = rz;
      }
      attr.needsUpdate = true;
    }

    // 6. Update Seasonal Petals / Autumn Leaves / Winter Snowflakes / Summer Fireflies
    const fallColor={hoa:0xff9a57,tho:0xe1af72,kim:0xd9f0ff};
    this.seasonMat.color.setHex(fallColor[currentRegion]??this.season.particleColor);
    this.seasonMat.size=fallColor[currentRegion] ? .115 : .235;
    this.seasonPoints.visible=currentRegion!=='thuy'||playerPos.y>0;
    const sAttr = this.seasonPoints.geometry.attributes.position;
    const sArr = sAttr.array;
    const sCount = Math.floor(this.seasonCount * this.particleDensity);
    const fallSpd = isWinter ? 2.4 : this.season.id === 'autumn' ? 3.1 : this.season.id === 'summer' ? 0.5 : 1.7;
    for (let i = 0; i < sCount; i++) {
      const ph = this.seasonSeeds[i * 4 + 3];
      this.seasonSeeds[i * 4 + 1] -= dt * fallSpd;
      this.seasonSeeds[i * 4] += dt * (Math.sin(t * 1.4 + ph) * 1.1 + this.windStrength * 1.4);
      this.seasonSeeds[i * 4 + 2] += dt * Math.cos(t * 1.2 + ph) * 0.9;
      if (this.seasonSeeds[i * 4 + 1] < 0.2 || Math.abs(this.seasonSeeds[i * 4]) > 36) {
        this.seasonSeeds[i * 4 + 1] = 16 + Math.random() * 8;
        this.seasonSeeds[i * 4] = (Math.random() - 0.5) * 66;
        this.seasonSeeds[i * 4 + 2] = (Math.random() - 0.5) * 66;
      }
      sArr[i * 3] = playerPos.x + this.seasonSeeds[i * 4];
      sArr[i * 3 + 1] = Math.max(0.3, playerPos.y + this.seasonSeeds[i * 4 + 1]);
      sArr[i * 3 + 2] = playerPos.z + this.seasonSeeds[i * 4 + 2];
    }
    sAttr.needsUpdate = true;

    // 7. Update Wind Gust Streaks during Wind weather
    const vault=activeKingdom?.vaultLevel?.(playerPos.x,playerPos.z,playerPos.y)!=null && playerPos.y<1;
    const deep=currentRegion==='thuy'&&playerPos.y<-.5;
    if(vault){
      this.scene.fog.color.setHex(0x241d32);
      this.scene.fog.density=.00245;
      this.sunLight.color.setHex(0xffaf76);
      this.sunLight.intensity=.9;
      this.rainPoints.visible=this.seasonPoints.visible=false;
    }
    if(this.hemiLight && (vault||deep)){
      this.hemiLight.color.setHex(vault?0xffdbb3:0x8aeaff);
      this.hemiLight.groundColor.setHex(vault?0x7768a4:0x356bb8);
      this.hemiLight.intensity=vault?1.65:1.52-.86*THREE.MathUtils.smoothstep(-playerPos.y,170,239);
    }
    this.windLines.visible = isWind&&!vault&&!deep;
    if (isWind) {
      const wAttr = this.windLines.geometry.attributes.position;
      const wArr = wAttr.array;
      for (let i = 0; i < this.windCount; i++) {
        this.windSeeds[i * 3] += dt * 32.0;
        if (this.windSeeds[i * 3] > 32) {
          this.windSeeds[i * 3] = -32;
          this.windSeeds[i * 3 + 1] = 1.0 + Math.random() * 14;
          this.windSeeds[i * 3 + 2] = (Math.random() - 0.5) * 60;
        }
        const wx = playerPos.x + this.windSeeds[i * 3];
        const wy = playerPos.y + this.windSeeds[i * 3 + 1] + Math.sin(t * 5 + i) * 0.35;
        const wz = playerPos.z + this.windSeeds[i * 3 + 2];
        const j = i * 6;
        wArr[j] = wx;
        wArr[j + 1] = wy;
        wArr[j + 2] = wz;
        wArr[j + 3] = wx - 4.8;
        wArr[j + 4] = wy - 0.15;
        wArr[j + 5] = wz + 0.4;
      }
      wAttr.needsUpdate = true;
    }
  }
}
