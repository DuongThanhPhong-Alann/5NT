import * as THREE from 'three';
import { scenery } from './scenery.js';

const gems = [0xd53b55, 0x428ef1, 0x43b687, 0x9f6ad1, 0xeaae41, 0x50bcce, 0xf8f5ff];
const ivory = 0xd1d6cf,
  nickel = 0x778490,
  bronze = 0xc49d55;

export function decorateSummit(palace, physics) {
  const batch = scenery(palace),
    { add, beam } = batch.frame();
  for (let i = 0; i < 28; i++) {
    const a = ((i + 0.5) * Math.PI) / 14,
      x = Math.sin(a) * 98,
      z = Math.cos(a) * 98;
    if (Math.abs(x) < 16 && z > 0) continue;
    add('column', 'stone', ivory, x, 76, z, 5.6, 90, 5.6);
    physics.addCylinder(x, z, 5.6, 31, 121);
    for (const y of [33, 42, 108, 117]) add('plate', 'metal', bronze, x, y, z, 7.6, 2.4, 7.6);
    add('gem', 'jewel', gems[i % 7], x * 1.07, 82, z * 1.07, 3.2, 13, 3.2);
    for (const sign of [-1, 1])
      beam([x, 96, z], [Math.sin(a + sign * 0.12) * 98, 119, Math.cos(a + sign * 0.12) * 98], 2.4, ivory);
  }
  // Recessed facets, lantern galleries and flying buttresses around the seven towers.
  for (let i = 0; i < 7; i++) {
    const a = (i * 2 * Math.PI) / 7 - Math.PI / 2,
      r = 205 + (i % 2) * 14;
    const x = r * Math.cos(a),
      z = r * Math.sin(a),
      h = 116 + (i % 3) * 25 + (i === 0 ? 22 : 0);
    physics.addCylinder(x, z, 42, 30, h + 110);
    for (let j = 0; j < 8; j++) {
      const b = (j * Math.PI) / 4;
      const { add, beam } = batch.frame(x, 30, z, b);
      beam([0, 0, 48], [0, h + 4, 33], 3.2, ivory);
      beam([0, 6, 53], [0, h * 0.45, 41], 3, bronze, 'metal');
      for (const sign of [-1, 1]) {
        add('gem', 'jewel', gems[i], sign * 8, h * 0.44, 38, 4, h * 0.21, 3);
        add('orb', 'light', 0xffdb89, sign * 8, h * 0.85, 32, 2.2, h * 0.063, 1.8);
      }
      add('shard', 'jewel', gems[(i + 3) % 7], 0, h * 0.67, 37, 4.5, h * 0.49, 4.5, -0.03, 0.11);
    }
    for (const y of [10, h * 0.72, h * 0.98]) add('plate', 'metal', bronze, x, 30 + y, z, 45, 2, 45);
  }
  for (let i = 0; i < 4; i++) {
    const y = 118 + 5 * i;
    add('plate', 'stone', i % 2 ? nickel : ivory, 0, y, 0, 128 - i * 7, 4.8, 128 - i * 7);
    add('plate', 'metal', bronze, 0, y + 2, 0, 129 - i * 7, 1, 129 - i * 7);
  }
  for (let i = 0; i < 30; i++) {
    const a = (i * Math.PI) / 15;
    beam([Math.sin(a) * 125, 122, Math.cos(a) * 125], [0, 207, 0], 1.55, bronze, 'metal');
    add('shard', 'jewel', gems[i % 7], Math.sin(a) * 110, 127, Math.cos(a) * 110, 4.2, 34 + (i % 3) * 8, 4.2);
  }
  for (let j = -6; j <= 6; j++) {
    const a = j * 0.24;
    add('gem', 'jewel', gems[(j + 7) % 7], 54 * Math.sin(a), 86 + 54 * Math.cos(a), 276, 3, 8, 3, -a);
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j < 17; j++) {
      const z = 225 - j * 14;
      add('column', 'stone', nickel, s * 9, 33.6, z, 0.98, 5.2, 0.98);
      add('plate', 'metal', bronze, s * 9, 36, z, 1.4, 0.45, 1.4);
      add('shard', 'jewel', gems[j % 7], s * 9, 36, z, 0.82, 3, 0.82);
    }
    for (let j = 0; j < 6; j++) {
      add('shard', 'jewel', gems[j], s * (5 + j * 2.4), 31, -5, 1.4, 21 - j * 2, 1.4, -s * 0.125);
    }
  }
  for (let j = 0; j < 28; j++) {
    add('block', 'stone', j % 2 ? 0x3b5668 : 0x344e63, 0, 31, 9 + j * 9, 13, 0.17, 8.94);
    for (const s of [-1, 1]) add('block', 'metal', bronze, 6.5 * s, 31.1, 9 + j * 9, 0.28, 0.11, 9);
  }
  add('plate', 'stone', nickel, 0, 31.27, 0, 9, 0.54, 9);
  physics.addFloor(-7, 7, -7, 7, 31.54);
  batch.finish();
}

// Build a hollow vault from overlapping fractured rock, with three accessible shelves.
export function geodes(root, physics, height, rand) {
  const batch = scenery(root);
  for (const [cx, cz] of [
    [1370, -1144],
    [1640, -780],
    [1110, -1330]
  ]) {
    const y = height(cx, cz);
    const { add } = batch.frame(cx, y, cz);
    for (let i = 0; i < 18; i++) {
      const a = (i * Math.PI) / 17;
      for (let k = -1; k <= 1; k++) {
        add(
          'rock',
          'stone',
          i % 2 ? 0x4c5967 : 0x5c6573,
          99 * Math.cos(a),
          95 * Math.sin(a),
          k * 40,
          32,
          35,
          46,
          a
        );
        add(
          'shard',
          'jewel',
          gems[(i + 7 + k) % 7],
          98 * Math.cos(a),
          92 * Math.sin(a),
          k * 34,
          5 + rand() * 5,
          32 + rand() * 26,
          9,
          a + Math.PI / 2
        );
      }
    }
    add('rock', 'stone', 0x303848, 0, 22, -81, 120, 106, 32);
    for (let j = 0; j < 3; j++) {
      const py = 9 + j * 16,
        pz = -13 * j;
      add('block', 'stone', nickel, 0, py - 1, pz, 134, 2, 16);
      physics.addFloor(cx - 67, cx + 67, cz + pz - 8, cz + pz + 8, y + py, 2);
      for (let k = 0; k < 28; k++) {
        const s = k % 2 ? 1 : -1,
          x = s * (19 + rand() * 47);
        add(
          'shard',
          'jewel',
          gems[(k + j) % 7],
          x,
          py,
          pz + rand() * 11 - 6,
          1 + rand() * 2,
          5 + rand() * 14,
          2,
          rand() - 0.5
        );
      }
    }
    for (const s of [-1, 1]) {
      add('column', 'stone', nickel, s * 61, 18, 0, 4, 53, 4);
      add('shard', 'jewel', gems[s + 2], s * 61, 43, 0, 5, 23, 5);
    }
  }
  batch.finish();
}

export function cascade(root, batch, animatedObjects, x, y, z, width, h, fire = false) {
  const { add } = batch.frame(x, y, z);
  for (let j = -3; j <= 3; j++) {
    const top = h * (1 + 0.05 * Math.sin(j * 3.2));
    add(
      'rock',
      'stone',
      fire ? 0x382327 : 0x546169,
      j * width * 0.24,
      0,
      -width * 0.42,
      width * 0.36,
      top * 1.18,
      width * 0.51,
      0.05 * j
    );
  }
  const geo = new THREE.PlaneGeometry(width, h, 28, 22),
    p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = geo.attributes.uv.getY(i);
    p.setXYZ(
      i,
      p.getX(i) * (0.84 + 0.19 * (1 - u)),
      u * h,
      Math.sqrt(1 - u) * width * 0.32 + Math.sin(p.getX(i) * 1.84) * 0.37 - width * 0.08
    );
  }
  const time = { value: 0 };
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      time,
      core: { value: new THREE.Color(fire ? 0xff5316 : 0x72d8ec) },
      froth: { value: new THREE.Color(fire ? 0xffec51 : 0xf2fffe) }
    },
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 v; uniform float time; uniform vec3 core,froth;
      void main(){ float streak=sin(v.x*175.+sin(v.x*70.)*2.+v.y*4.);
      float f=sin(v.y*52.+time*5.+streak*3.)*.09+.28*streak+.26;
      gl_FragColor=vec4(mix(core,froth,clamp(f+pow(1.-v.y,6.),0.,1.)),.81+.14*streak);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  root.add(mesh);
  animatedObjects.push({ type: 'wind', windTime: time });
  for (let j = 0; j < 20; j++)
    add(
      'orb',
      fire ? 'light' : 'jewel',
      fire ? 0xfd6c16 : 0xbadddd,
      width * (j / 20 - 0.5),
      0.4,
      width * 0.26 + Math.cos(j),
      width * 0.09,
      h * 0.045,
      width * 0.13
    );
}
// Drape the channel across the terrain with intermediate samples along and
// across the bend. Use distance downriver for the moving ripple coordinates.
export function riverChannel(root, curve, height, waterways, animatedObjects, sections, widthAt, reserve) {
  const positions = [],
    uv = [],
    indices = [];
  const across = 10;
  let distance = 0,
    previous;
  for (let i = 0; i <= sections; i++) {
    const u = i / sections,
      p = curve.getPoint(u),
      tangent = curve.getTangent(u);
    if (previous) distance += previous.distanceTo(p);
    previous = p;
    const width = widthAt(u),
      scale = width / Math.hypot(tangent.z, tangent.x);
    if (i % 2 === 0) waterways.push([p.x, p.z, reserve]);
    for (let j = 0; j <= across; j++) {
      const v = (j / across) * 2 - 1,
        x = p.x + tangent.z * v * scale,
        z = p.z - tangent.x * v * scale;
      positions.push(x, height(x, z) + 0.54 - 0.23 * v * v, z);
      uv.push(v, distance);
      const index = i * (across + 1) + j;
      if (j < across && i < sections)
        indices.push(index, index + across + 1, index + 1, index + 1, index + across + 1, index + across + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices);
  const time = { value: 0 };
  const material = new THREE.ShaderMaterial({
    uniforms: { time },
    vertexShader: `
      varying vec2 v;
      void main(){
        v=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 v;
      uniform float time;
      void main() {
        float d=v.y-time*1.8;
        float ripple=sin(d*2.3+sin(v.x*38.+d*.6)*2.+v.x*18.);
        float swell=sin(d*.65+cos(v.x*24.+time*.44)*1.8);
        float edge=smoothstep(.68,1.,abs(v.x));
        float light=.17+.56*edge+.11*ripple+.12*swell;
        float glint=smoothstep(1.76,2.,ripple+swell);
        vec3 c=mix(vec3(.045,.26,.32),vec3(.37,.79,.73),light)+.38*glint;
        gl_FragColor=vec4(c,.91-.39*edge);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent: true,
    side: THREE.DoubleSide
  });
  root.add(new THREE.Mesh(geo, material));
  animatedObjects.push({ type: 'wind', windTime: time });
}
