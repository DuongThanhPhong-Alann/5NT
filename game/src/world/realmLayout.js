// The playable footprint is a disc. Keep the central quest sites in world metres.
export const LAND_RADIUS = 3036 * Math.sqrt(10);
export const SEA_RADIUS = 960;
export const FLIGHT_LIMIT = 1450;
export const SHADOW_REALM_RADIUS = 1030;
export const VOID_RADIUS=52;
export const realmRadius = (id) => id==='void' ? VOID_RADIUS : id === 'thuy' ? SEA_RADIUS : id === 'umbra' ? SHADOW_REALM_RADIUS : LAND_RADIUS;

// [district, central landmark x/z, area fraction, residential buildings]
export const districts = {
  kim: [
    ['Dãy Thiên Sơn', -1200, -1900, 0.25, 25],
    ['Thung lũng Tinh Thạch', 1370, -1030, 0.2, 20],
    ['Thành phố Kim Thạch', 0, 250, 0.2, 20],
    ['Cao nguyên Đá Cổ', -1550, 950, 0.2, 20],
    ['Vùng Mạch Quặng', 1500, 1500, 0.15, 15]
  ],
  moc: [
    ['Rừng Cổ', -1550, -1500, 0.25, 15],
    ['Đại Cổ Thụ', -80, -250, 0.25, 42],
    ['Đồng bằng hoa', 1320, -1250, 0.25, 43],
    ['Đồng ruộng và vườn quả', 1450, 1450, 0.25, 0]
  ],
  hoa: [
    ['Ngũ Hỏa Sơn', 0, -1550, 0.3, 30],
    ['Đại Địa Dung Nham', 1230, 50, 0.2, 20],
    ['Thành phố Hỏa Diệm', 0, 180, 0.2, 20],
    ['Rừng Hỏa Sinh', -1900, 480, 0.15, 15],
    ['Cao nguyên Tro Đen', 1980, 1830, 0.15, 15]
  ],
  tho: [
    ['Đại Sa Mạc', -1750, 1450, 0.25, 8],
    ['Đại Hẻm Núi', 1480, 850, 0.2, 15],
    ['Đồng bằng Đất Mẹ', -1400, -600, 0.2, 25],
    ['Cao nguyên Địa Tầng', 1650, -1450, 0.2, 12],
    ['Thành phố Thổ Hoàng', 0, 0, 0.15, 40]
  ]
};

export const islands = [
  [-465, 145, 174, 67],
  [325, 418, 215, 87],
  [-230, 615, 148, 48],
  [612, -195, 151, 55]
];
const smooth = (u) => {
  const t = Math.max(0, Math.min(1, u));
  return t * t * (3 - 2 * t);
};

// A spring-fed pool and meandering outflow. Share the cross-section between the
// terrain, the water mesh and the settlement exclusions on each island.
export function spring(size, rise, t) {
  const u = Math.max(0, t - 0.14);
  const width = 4.3 + size * 0.125 * (1 - smooth((Math.abs(t) - 0.045) / 0.115));
  return {
    offset: size * (0.14 + 0.06 * Math.sin(12 * u)),
    level: rise * 0.65 * (1 - smooth(u / 0.66)) + 0.38 * (1 - smooth((t - 0.7) / 0.18)),
    width
  };
}
export function seabed(x, z) {
  const r = Math.hypot(x, z - 5);
  if (r < 95) return Math.max(0.2, (1 - r / 95) * 3.8);
  if (r < 140) return 0.2 - (16.7 * (r - 95)) / 45;
  const abyss = smooth((r - 140) / 170);
  let h =
    -16.5 -
    abyss * 148.5 +
    abyss * (Math.sin(x * 0.015) * Math.cos(z * 0.015) * 2.2 + Math.sin((x + z) * 0.009) * 1.1);
  h -= 92 * smooth((-z - 440) / 140) * Math.exp(-(((x - 75 * Math.sin(z * 0.015)) / 105) ** 2));
  for (const [cx, cz, size, rise] of islands) {
    const d = Math.hypot(x - cx, z - cz) / size + 0.044 * Math.sin(x * 0.045) * Math.sin(z * 0.061);
    if (d > 1.53) continue;
    const inland =
      rise * smooth((0.84 - d) * 1.65) * (0.83 + 0.14 * Math.sin(x * 0.07) + 0.12 * Math.sin(z * 0.085));
    let ground = inland + 3.4 - 4 * d - 176 * smooth((d - 0.95) / 0.58);
    const t = (z - cz) / size;
    if (t > -0.25 && t < 0.94) {
      const { offset, level, width } = spring(size, rise, t);
      const distance = Math.abs(x - cx - offset) - width;
      const blend =
        (1 - smooth((distance - 7) / 19)) * smooth((t + 0.25) / 0.09) * (1 - smooth((t - 0.79) / 0.15));
      const bed = level - 1.05 + 2.4 * smooth((distance + 2) / 11);
      ground += blend * (bed - ground);
    }
    h = Math.max(h, ground);
  }
  return h + (-159 - h) * (1 - smooth((Math.hypot(x, z + 295) - 81) / 56));
}

// Smoothly warp the power diagram outside the towns. Fit its cell areas over
// equal-area samples of the playable disc, leaving the centre of each town fixed.
const layouts = new Map();
export function districtAt(id) {
  if (layouts.has(id)) return layouts.get(id);
  const sites = districts[id],
    bias = sites.map(() => 0);
  const weights = sites.map(([, x, z]) => [2 * x, 2 * z, x * x + z * z]);
  function score(x, z, w) {
    let best = Infinity,
      index = 0;
    for (let i = 0; i < weights.length; i++) {
      const [a, b, c] = weights[i],
        d = c - a * x - b * z - w * bias[i];
      if (d < best) {
        best = d;
        index = i;
      }
    }
    return index;
  }
  function project(x, z) {
    const r = Math.hypot(x, z),
      u = Math.max(0, Math.min(1, (r - 2400) / 2400));
    const s = 1 / (1 + 1.9 * u);
    return [(x + 130 * Math.sin(z * 0.002)) * s, (z + 140 * Math.sin(x * 0.0025)) * s, u];
  }
  const samples = Array.from({ length: 8192 }, (_, i) => {
    const a = i * 2.39996323,
      r = Math.sqrt((i + 0.5) / 8192) * LAND_RADIUS;
    return project(Math.cos(a) * r, Math.sin(a) * r);
  });
  for (let n = 0; n < 52; n++) {
    const counts = sites.map(() => 0);
    for (const [x, z, w] of samples) counts[score(x, z, w)]++;
    for (let i = 0; i < sites.length; i++) bias[i] += (sites[i][3] - counts[i] / samples.length) * 8e6;
  }
  const locate = (x, z) => score(...project(x, z));
  layouts.set(id, locate);
  return locate;
}
