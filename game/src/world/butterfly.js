import * as THREE from 'three';

// Contour, outer scales, inner silk, vein highlight, dust.
const palettes = {
  kim: ['#412020', '#be7026', '#ffe070', '#fff5c0', '#ffd25a'],
  moc: ['#052f43', '#008880', '#76f45e', '#caffcf', '#46f79b'],
  thuy: ['#101844', '#245ace', '#51dbff', '#dffbff', '#48dfff'],
  hoa: ['#320d31', '#b00949', '#ff4d21', '#ffdb6d', '#ff4731'],
  tho: ['#552144', '#cb5625', '#ffa759', '#ffebae', '#ff9c46'],
  light: ['#646784', '#bac6e4', '#ffffff', '#fffcef', '#ffffff'],
  violet: ['#260a38', '#7021ac', '#dc78ff', '#ffe6ff', '#ca71ff'],
  rose: ['#822939', '#f06b87', '#ffc6cf', '#fff9fa', '#ff86aa'],
  mint: ['#374044', '#76aeab', '#a1ffef', '#fff1bd', '#92fff2']
};
const shared = new Map();
function keep(item) {
  item.userData.shared = true;
  return item;
}

function silk(id, lower) {
  const [ink, rim, silk, shine] = palettes[id];
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 640;
  const p = c.getContext('2d');
  p.scale(1.5, 1.5);
  const tail = ['kim', 'moc', 'hoa'].includes(id);
  const outline = lower
    ? 'M9 31 Q100 4 287 40 Q418 64 447 142 Q457 164 442 176 Q451 200 423 218 Q421 246 397 249 Q390 276 365 277 Q357 304 330 302 ' +
      (tail ? 'C289 309 317 410 289 411 C273 414 289 332 250 336 ' : 'Q309 335 282 330 Q261 351 234 334 ') +
      'Q199 351 181 329 Q156 332 146 311 Q121 309 114 287 C69 267 49 135 9 31 Z'
    : 'M9 386 C86 217 302 25 456 11 Q514 4 493 79 Q503 103 484 127 Q496 153 475 176 Q488 196 467 224 Q478 245 456 268 Q464 292 439 314 Q435 344 403 350 Q392 373 361 373 C314 392 133 404 9 386 Z';
  const path = new Path2D(outline);
  const origin = lower ? [11, 31] : [11, 386];
  const ends = lower
    ? [
        [444, 150],
        [438, 193],
        [411, 232],
        [376, 261],
        [340, 295],
        [tail ? 290 : 293, tail ? 409 : 322],
        [248, 334],
        [193, 333],
        [150, 312],
        [114, 286]
      ]
    : [
        [481, 17],
        [496, 78],
        [487, 123],
        [478, 172],
        [467, 218],
        [455, 265],
        [437, 308],
        [404, 350],
        [358, 374],
        [268, 391]
      ];
  const radial = p.createRadialGradient(...origin, 1, ...origin, lower ? 440 : 590);
  for (const [t, color] of [
    [0, ink],
    [0.2, rim],
    [0.49, silk],
    [0.69, id === 'moc' && lower ? '#18ffff' : shine],
    [0.87, rim],
    [1, ink]
  ])
    radial.addColorStop(t, color);
  p.save();
  p.clip(path);
  p.fillStyle = radial;
  p.fillRect(0, 0, 512, 426);
  p.lineCap = 'round';
  const line = (d, color, w, opacity = 1) => {
    p.globalAlpha = opacity;
    p.lineWidth = w;
    p.strokeStyle = color;
    p.stroke(d);
  };
  line(path, ink, 52, 0.63);
  line(path, rim, 39, 0.6);
  line(path, shine, 33, 0.22);
  line(path, ink, 28, 0.48);
  let seed = 1711;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function dot(x, y, r, col, a) {
    p.globalAlpha = a;
    p.beginPath();
    p.arc(x, y, r, 0, Math.PI * 2);
    p.fillStyle = col;
    p.fill();
  }
  for (let i = 0; i < 650; i++) {
    const a = (lower ? 1 : -1) * rand() * 1.28;
    const v = new Path2D();
    v.moveTo(...origin);
    v.lineTo(origin[0] + 680 * Math.cos(a), origin[1] + 680 * Math.sin(a));
    line(v, i % 3 ? shine : ink, 0.2 + rand() * 1.7, rand() * 0.115);
  }
  const fork = lower ? [231, 152] : [280, 227];
  ends.forEach(([x, y], i) => {
    const main = i === 2 || i === 6;
    const v = new Path2D();
    const branch = i > 2 && i < 6;
    v.moveTo(...(branch ? fork : origin));
    if (!branch) {
      const through = main ? fork : [x * 0.52, (y + origin[1]) * 0.5 + (lower ? -18 : 24)];
      v.quadraticCurveTo(through[0] * 0.58, origin[1] + (through[1] - origin[1]) * 0.3, ...through);
    }
    v.quadraticCurveTo(x - 42, y + (lower ? -24 : 17), x, y);
    line(v, ink, 16, 0.085);
    line(v, ink, 6, 0.18);
    line(v, ink, main ? 3 : 1.55, 0.96);
    p.translate(0.35, -1.25);
    line(v, shine, main ? 1.6 : 0.85, 0.9);
    p.translate(-0.35, 1.25);
    const [ex, ey] = ends[(i + 1) % ends.length];
    if (i < ends.length - 1) {
      const f = lower ? 0.81 : 0.86;
      const a = (x + ex) * 0.5 * f,
        b = (y + ey) * 0.5 * f + origin[1] * (1 - f);
      const r = lower && i === 2 ? 15 : 3.1 + 3 * rand();
      dot(a, b, r * 1.21, shine, 0.73);
      dot(a, b, r, ink, 0.9);
      dot(a - 1, b + 1, r * 0.63, rim, 1);
      dot(a - 2, b - 1, r * 0.3, shine, 1);
      dot(x * 0.944, y * 0.944 + origin[1] * 0.056, rand() * 3 + 2, shine, 0.84);
    }
  });
  // Fine speckling towards the scalloped margins.
  for (let i = 0; i < 15400; i++) {
    const x = rand() * 512,
      y = rand() * 427,
      d = Math.hypot(x - origin[0], y - origin[1]) / (lower ? 440 : 590);
    dot(x, y, rand() * (d > 0.76 ? 1.45 : 0.85), rand() > 0.34 ? shine : ink, rand() * (d > 0.76 ? 0.87 : 0.46));
  }
  line(path, ink, 7);
  line(path, shine, 3.4);
  p.restore();
  const tex = keep(new THREE.CanvasTexture(c));
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function lobe(id, lower) {
  const key = id + lower;
  if (!shared.has(key)) {
    const geo = keep(new THREE.PlaneGeometry(1, 1, 14, 9));
    const a = geo.attributes.position;
    for (let i = 0; i < a.count; i++) {
      const u = geo.attributes.uv.getX(i),
        v = geo.attributes.uv.getY(i);
      const x = (u - 0.018) * (lower ? 1.8 : 2.02);
      const y = (v - (lower ? 0.927 : 0.095)) * (lower ? 1.43 : 1.56);
      // The swallowtails have a longer trailing filament. The white and blue
      // morphs spread wider, with rounded lower lobes.
      const tip = lower ? Math.max(0, 0.38 - v) : u * u * v;
      const stretch = { moc: .26, hoa: .33, kim: .16 }[id] || 0;
      const sweep = { hoa: 0.36, moc: 0.14, thuy: -0.08, light: -0.21, violet: 0.21 }[id] || 0;
      a.setXYZ(
        i,
        x + (lower ? stretch * tip * 0.52 : -sweep * tip * 0.48),
        y + (lower ? -stretch * tip : sweep * tip),
        -0.18 * x * x + 0.16 * Math.sin(u * Math.PI) + 0.105 * x * (v - 0.5)
      );
    }
    geo.computeVertexNormals();
    const mat = keep(
      new THREE.MeshBasicMaterial({
        map: silk(id, lower),
        side: THREE.DoubleSide,
        transparent: true,
        opacity: id === 'light' ? 0.96 : 0.93,
        alphaTest: 0.1,
        depthWrite: false,
        toneMapped: false
      })
    );
    mat.forceSinglePass = true;
    shared.set(key, [geo, mat]);
  }
  return new THREE.Mesh(...shared.get(key));
}

export function butterfly(parent, id, scale = 1) {
  if (!palettes[id]) id = 'light';
  const group = new THREE.Group();
  group.name = 'butterfly-' + id;
  group.position.set(0, 1.60, -0.205);
  group.scale.setScalar(scale);
  const pairs = [-1, 1].map((sign) => {
    const pivot = new THREE.Group();
    pivot.position.x = 0.078 * sign;
    pivot.scale.x = sign;
    const upper = lobe(id, false),
      lower = lobe(id, true);
    lower.position.z = 0.028;
    // Leave a clear channel below the shoulder for forearms in rear view.
    if (scale < 1) {
      lower.scale.set(1.11, .535, .90);
      lower.position.y = .031;
      upper.scale.set(.96, .88, .94);
    }
    pivot.add(lower, upper);
    group.add(pivot);
    return { pivot, lower, upper, sign };
  });
  parent.add(group);
  let phase = 0;
  function beat(dt, moving = false, rest = false) {
    phase += dt * (rest ? 1.5 : moving ? 10 : 6.6);
    for (const { pivot, lower, upper, sign } of pairs) {
      pivot.rotation.y = sign * ((rest ? 0.63 : 0.21) + Math.sin(phase) * (rest ? 0.09 : 0.42));
      upper.rotation.z = 0.045 + 0.075 * Math.cos(phase);
      lower.rotation.y = 0.16 * Math.sin(phase - 0.94);
      lower.rotation.z = (scale < 1 ? .215 : .045) + 0.067 * Math.cos(phase - 0.68);
    }
  }
  beat(0);
  return { group, pairs, beat, color: new THREE.Color(palettes[id][4]) };
}

// World-space particles stay behind the moving tips. One draw for both trails.
export function fairyDust(scene, capacity = 300) {
  const geo = new THREE.BufferGeometry(),
    xyz = new THREE.BufferAttribute(new Float32Array(capacity * 3), 3);
  const life = new THREE.BufferAttribute(new Float32Array(capacity), 1);
  geo.setAttribute('position', xyz);
  geo.setAttribute('life', life);
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    uniforms: { tint: { value: new THREE.Color() } },
    vertexShader: `attribute float life; varying float a;
      void main(){vec4 p=modelViewMatrix*vec4(position,1.);a=life;
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp( (70.+86.*fract(position.x*0.1+position.z*.07))*sqrt(max(a,0.))/max(1.,-p.z),1.,42.);}`,
    fragmentShader: `varying float a;uniform vec3 tint;
      void main(){vec2 p=abs(gl_PointCoord*2.-1.);float d=length(p);
        float star=pow(max(0.,1.-min(p.x,p.y)*12.),2.)*max(0.,1.-d);
        float b=exp(-6.*d)+.8*star;
        gl_FragColor=vec4(mix(tint,vec3(1.),.27*b),a*b);
        #include <colorspace_fragment>
      }`
  });
  const cloud = new THREE.Points(geo, mat);
  cloud.frustumCulled = false;
  cloud.visible = false;
  cloud.renderOrder = 3;
  scene.add(cloud);
  const last = [new THREE.Vector3(), new THREE.Vector3()],
    now = new THREE.Vector3();
  let cursor = 0,
    ready = false,
    carry = 0;
  return {
    cloud,
    update(dt, wings) {
      cloud.visible = !!wings;
      if (!wings) {
        ready = false;
        return;
      }
      mat.uniforms.tint.value.copy(wings.color);
      carry += dt * capacity * 0.82;
      const count = Math.min(32, Math.floor(carry));
      carry -= Math.floor(carry);
      for (let i = 0; i < capacity; i++)
        if (life.array[i] > 0) {
          life.array[i] = Math.max(0, life.array[i] - dt * (1.6 + 0.5 * (i % 5)));
          xyz.array[i * 3 + 1] -= dt * (0.45 + 0.18 * (i % 8));
          xyz.array[i * 3] += Math.sin(i * 13) * dt * 0.55;
        }
      for (let j = 0; j < 2; j++) {
        const tip = wings.pairs[j].upper;
        // Sample the deformed upper surface so the stream starts on the scales.
        if (wings.pairs[j].tip) now.copy(wings.pairs[j].tip);
        else now.fromBufferAttribute(tip.geometry.attributes.position, 28);
        tip.localToWorld(now);
        if (!ready || now.distanceToSquared(last[j]) > 225) {
          life.array.fill(0);
          last[j].copy(now);
        }
        for (let k = 1; k <= count; k++) {
          const s = k / count,
            spread = Math.random() ** 2 * 0.47;
          const prev = last[j];
          xyz.setXYZ(
            cursor,
            prev.x + (now.x - prev.x) * s + (Math.random() - 0.5) * spread,
            prev.y + (now.y - prev.y) * s - spread,
            prev.z + (now.z - prev.z) * s + (Math.random() - 0.5) * spread
          );
          life.setX(cursor, 1);
          cursor = (cursor + 1) % capacity;
        }
        last[j].copy(now);
      }
      ready = true;
      xyz.needsUpdate = life.needsUpdate = true;
    }
  };
}
