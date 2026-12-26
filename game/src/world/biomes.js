import * as THREE from 'three';
import { compactDevice } from '../graphics/sceneTools.js';
import { scenery } from './scenery.js';
import { LAND_RADIUS, islands } from './realmLayout.js';

const jewels = [0xdb4961, 0x4289e1, 0x26bc8d, 0xae8ede, 0xf2b03e, 0x5bcadb, 0xe1f6ff];

function coloredGeometry(points, colors) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

// Overlapping sprays of needles, with upswept tips and darker undersides.
function pine(rand) {
  const points = [],
    colors = [];
  for (let j = 0; j < 86; j++) {
    const a = j * 2.399,
      h = 0.17 + j * 0.009,
      radius = (1 - h) * (0.23 + 0.14 * rand());
    const x = Math.sin(a),
      z = Math.cos(a);
    const v = (r, y, w) => [x * r + z * w, h + y, z * r - x * w];
    const a0 = v(0, 0.07, 0),
      b = v(radius * 0.73, -0.017, radius * 0.37),
      c = v(radius * 0.73, -0.021, -radius * 0.37);
    const tip = v(radius, 0.026, 0),
      fold = v(radius * 0.55, 0.025, 0);
    for (const tri of [
      [a0, b, fold],
      [a0, fold, c],
      [b, tip, fold],
      [c, fold, tip]
    ]) {
      for (const pt of tri) {
        const l = (pt === tip ? 1.28 : pt === a0 ? 0.35 : 0.69) + h * 0.25 + rand() * 0.19;
        points.push(...pt);
        colors.push(l, l, l);
      }
    }
  }
  return coloredGeometry(points, colors);
}

function groundCover({ id, root, height, homes, animatedObjects,corridors }) {
  const points = [],
    colors = [];
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4,
      x = Math.cos(a),
      z = Math.sin(a),
      h = 0.18 + (0.19 * (i % 4)) / 3;
    const p = (s, v, d) => [x * s + z * d, v, z * s - x * d];
    const w = 0.019 + (i % 3) * 0.007;
    const base = p(0.025, 0, 0),
      l = p(0.103, h * 0.69, w),
      r = p(0.103, h * 0.69, -w),
      tip = p(0.26, h, 0);
    points.push(...base, ...l, ...r, ...r, ...l, ...tip);
    colors.push(
      0.18,
      0.22,
      0.14,
      0.71,
      0.73,
      0.46,
      0.56,
      0.68,
      0.38,
      0.56,
      0.68,
      0.38,
      0.71,
      0.73,
      0.46,
      1.6,
      1.52,
      1
    );
  }
  const windTime = { value: 0 };
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.breeze = windTime;
    shader.vertexShader =
      'uniform float breeze;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      transformed.x += .45*position.y*position.y*sin(breeze+instanceMatrix[3].z*.37+instanceMatrix[3].x*.82);
    `
      );
  };
  animatedObjects.push({ type: 'wind', windTime });
  const n = compactDevice ? 2400 : 6500,
    dummy = new THREE.Object3D(),
    color = new THREE.Color();
  const grass = new THREE.InstancedMesh(coloredGeometry(points, colors), material, n);
  const flowers = new THREE.InstancedMesh(
    new THREE.IcosahedronGeometry(0.056, 0),
    new THREE.MeshStandardMaterial({ roughness: 0.8 }),
    n
  );
  const palette = {
    kim: [0x557a42, 0x607c48, 0x96a850, 0xb3a972],
    thuy: [0x1c936f, 0x609b51, 0x6baf69],
    moc: [0x459044, 0x85ad41, 0x40834f],
    tho: [0x74853b, 0xd8ac53, 0xaea251],
    hoa: [0xa43829, 0xcd5931, 0x634135]
  }[id];
  root.add(grass, flowers);
  grass.receiveShadow = true;
  let prevX, prevZ;
  function track(player) {
    const tx = Math.floor(player.x / 12),
      tz = Math.floor(player.z / 12);
    if (tx === prevX && tz === prevZ) return;
    prevX = tx;
    prevZ = tz;
    const close = homes.filter((o) => Math.abs(o.x - player.x) < 69 && Math.abs(o.z - player.z) < 69);
    let k = 0,
      m = 0;
    for (let a = tx - 3; a <= tx + 3; a++)
      for (let b = tz - 3; b <= tz + 3; b++) {
        let seed = (Math.imul(a, 739877) ^ Math.imul(b, 175937) ^ 6418) >>> 0;
        const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
        for (let j = 0; j < Math.floor(n / 49); j++) {
          const x = 12 * (a + rand()),
            z = 12 * (b + rand());
          const patch = Math.sin(0.82 * x + Math.sin(0.6 * z)) + Math.sin(z * 0.73 + x * 0.34);
          if (
            patch < -0.4 || corridors.contains(x,z) ||
            (z < 30 && z > -159 && Math.abs(x - 1.8 * Math.sin((z - 12) * 0.052)) < 3.35) ||
            close.some((o) => (o.x - x) ** 2 + (o.z - z) ** 2 < 190) ||
            (Math.abs(x - 44) < 17 && Math.abs(z + 8) < 16)
          )
            continue;
          const y = height(x, z);
          if (id === 'thuy' && y < 0 && (Math.abs(x) < 14 || Math.hypot(x, z + 295) < 69)) continue;
          if ((id === 'kim' && y > 715) || (id === 'tho' && Math.hypot(x, z + 30) < 44)) continue;
          const size = (0.5 + rand() * 1.17) * (id === 'thuy' && y < -2 ? 1.65 : 1);
          dummy.position.set(x, y - 0.018, z);
          dummy.rotation.set(0, rand() * 6.28, 0);
          dummy.scale.setScalar(size);
          dummy.updateMatrix();
          grass.setMatrixAt(k, dummy.matrix);
          grass.setColorAt(k++, color.setHex(palette[Math.floor(rand() * palette.length)]));
          if (patch > 0.4 && rand() > 0.62) {
            dummy.position.y += size * 0.32;
            dummy.updateMatrix();
            flowers.setMatrixAt(m, dummy.matrix);
            flowers.setColorAt(
              m++,
              color.setHex(
                id === 'hoa' ? 0xffac32 : [0xf5eee2, 0xffc548, 0xd695e0, 0xaabbee][Math.abs(a + 2 * b) % 4]
              )
            );
          }
        }
      }
    for (const [mesh, count] of [
      [grass, k],
      [flowers, m]
    ]) {
      mesh.count = count;
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.computeBoundingSphere();
    }
  }
  track({ x: 0, z: 12 });
  return track;
}

export function populateBiomes(ctx) {
  const { id, root, zones, rand, height, locate, waypoints, occupied, vSpots } = ctx;
  const batch = scenery(root, zones),
    { add, beam } = batch.frame();
  const sea = id === 'thuy',
    fire = id === 'hoa',
    alpine = id === 'kim',
    grove = id === 'moc';
  const cliff = alpine ? 0x626d78 : fire ? 0x39292c : grove ? 0x6e6f55 : sea ? 0x8b8e85 : 0xb66d4a;
  const green = grove
    ? [0x4a733c, 0x4a8143, 0x90a641, 0xac3f49, 0x6f5390]
    : fire
      ? [0xa83429, 0xd84c21, 0xff9829]
      : [0x557443, 0x6c8339, 0x61753a];
  const conifers = [];
  function tree(x, z, h, tropical = false) {
    const y = height(x, z);
    if (alpine) {
      conifers.push([x, y, z, h]);
      add('trunk', 'stone', 0x584638, x, y + h * 0.4, z, h * 0.021, h * 0.86, h * 0.021);
      return;
    }
    const dx = rand() * h * 0.17;
    beam(
      [x, y - 0.35, z],
      [x + dx, y + h * 0.82, z],
      h * (tropical ? 0.029 : 0.057),
      fire ? 0x251e23 : 0x604438,
      'stone',
      'trunk'
    );
    for (let i = 0; i < (tropical ? 10 : 5); i++) {
      const angle = i * 2.4,
        r = (0.18 + rand() * 0.14) * h;
      const u = x + dx + Math.cos(angle) * r,
        v = z + Math.sin(angle) * r;
      const top = y + h * (0.79 + rand() * 0.2);
      if (tropical) {
        add(
          'leaf',
          'green',
          green[i % green.length],
          (u + x + dx) * 0.5,
          top,
          (v + z) * 0.5,
          h * 0.074,
          h * 0.028,
          h * 0.26,
          0,
          0.48 - rand() * 0.82,
          Math.PI / 2 - angle
        );
      } else {
        beam(
          [x + dx * 0.7, y + h * 0.53, z],
          [u, top, v],
          h * 0.022,
          fire ? 0x331e22 : 0x655243,
          'stone',
          'trunk'
        );
        add(
          'rock',
          'green',
          green[(i + Math.floor(x * x)) % green.length],
          u,
          top,
          v,
          h * 0.31,
          h * (grove ? 0.23 : 0.14),
          h * 0.33,
          0.16 * (rand() - 0.5)
        );
      }
    }
  }
  if (!sea) {
    // The hinterland remains populated beyond the original 3 km radius.
    for (let i = 0; i < (compactDevice ? 1650 : 3450); i++) {
      const a = i * 2.39996,
        r = 350 + Math.sqrt(rand()) * LAND_RADIUS;
      const x = Math.cos(a) * r,
        z = Math.sin(a) * r,
        y = height(x, z);
      const district = locate(x, z),
        h = 18 + rand() ** 2 * 125;
      if(ctx.corridors.contains(x,z,h))continue;
      if ((alpine && Math.hypot(x, z + 1580) < 1000) || (r < 2300 && (fire || occupied(x, z, 45)))) continue;
      if (grove || (fire && district === 3) || (id === 'tho' && district === 2)) {
        if (grove && district === 2) {
          add('leaf', 'green', [0xeac674, 0xde99ab, 0x9756bf][i % 3], x, y, z, 34, 3, 40);
        } else if (grove && district === 3) {
          for (let row = 0; row < 5; row++) add('rock', 'green', green[row % 3], x + row * 13, y + 1, z, 7, 4, 51);
        } else tree(x, z, 12 + h * 0.38);
      } else {
        const peak = alpine && district === 0;
        const rise = h * (peak ? 2.9 : fire ? 0.4 : 1);
        add('rock', 'stone', cliff, x, y - rise * 0.08, z, h * 0.72, rise, h * 0.92, rand() * 0.27);
        if (alpine && (district === 1 || district === 4))
          add('shard', 'jewel', jewels[i % 7], x, y, z, h * 0.2, h * 1.34, h * 0.2, rand() - 0.5);
        if (alpine && !peak && i % 3 === 0) tree(x + h, z, 12 + rand() * 21);
      }
    }
    if (alpine) {
      for (let i = 0; i < 160; i++) {
        const x = (i % 2 ? 1 : -1) * (125 + rand() * 870),
          z = -205 - rand() * 963,
          h = 32 + rand() ** 2 * 208;
        if(ctx.corridors.contains(x,z,h*.77))continue;
        add(
          'rock',
          'stone',
          i % 2 ? 0x65707b : 0x596374,
          x,
          height(x, z) - h * 0.05,
          z,
          h * 0.48,
          h,
          h * 0.51,
          rand() * 0.32 - 0.16
        );
      }
    }
  } else {
    for (const [cx, cz, size] of islands)
      for (let i = 0; i < 65; i++) {
        const a = rand() * 6.283,
          r = size * (0.14 + rand() * 0.72),
          x = cx + Math.sin(a) * r,
          z = cz + Math.cos(a) * r;
        if (height(x, z) > 0.4 && !occupied(x, z, 3)) tree(x, z, 6 + rand() * 13, true);
      }
  }
  // Short and long silhouettes on either side of the arrival route.
  for (const point of [{ x: 0, z: 12 }, ...waypoints.slice(1, -1)]) {
    for (let i = 0; i < (sea ? 34 : 96); i++) {
      const x = point.x + (i % 2 ? 1 : -1) * (6 + rand() * 137),
        z = point.z + 15 - rand() * 180;
      const y = height(x, z);
      if (
        (Math.abs(x) < 6 && z < 40 && z > -225) ||
        occupied(x, z, 4) ||
        (sea && y < 0.4) ||
        (id === 'tho' && Math.hypot(x, z + 30) < 45)
      )
        continue;
      if (i % 4 !== 0 && !(alpine && y > 375)) tree(x, z, 5 + rand() * 19, sea);
      else {
        const r = 1.2 + rand() ** 2 * 7;
        add('rock', 'stone', cliff, x, y, z, r, r * (0.42 + rand()), r * 0.87, rand() * 0.45);
        if (alpine || fire)
          for (let q = -1; q <= 1; q++)
            add(
              'shard',
              'jewel',
              fire ? 0xff612a : jewels[(i + q + 1) % 7],
              x + q * r * 0.52,
              y,
              z + r * 0.36,
              r * 0.19,
              r * (0.7 + rand() * 1.36),
              r * 0.18,
              -q * 0.38
            );
      }
    }
  }
  if(grove){
    // Cluster the middle canopy, leaving gaps along streams and trails.
    for(let i=0;i<(compactDevice?1050:2370);i++){
      const a=2.4*i,r=176+1850*rand(),x=r*Math.cos(a),z=r*Math.sin(a);
      if(Math.hypot(x,z+350)<245 || Math.hypot(x-1450,z-1450)<737 || Math.hypot(x-1320,z+1250)<743 || occupied(x,z,10))continue;
      if(ctx.waterways.some(([u,v,w])=>(x-u)**2+(z-v)**2<(w+4)**2))continue;
      tree(x,z,9+rand()**2*55);
    }
  }
  if (conifers.length) {
    const mesh = new THREE.InstancedMesh(
      pine(rand),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide }),
      conifers.length
    );
    const o = new THREE.Object3D(),
      tint = new THREE.Color();
    conifers.forEach(([x, y, z, h], i) => {
      o.position.set(x, y, z);
      o.scale.setScalar(h);
      o.rotation.y = i;
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      mesh.setColorAt(i, tint.setHex([0x356152, 0x354a41, 0x456349, 0x61784c][i % 4]));
    });
    mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
  }
  for (const { x, z } of vSpots) {
    const y = height(x, z);
    for (const s of [-1, 1]) {
      if (alpine || fire) {
        add('rock', 'stone', cliff, x + s * 9, y + 2.2, z - 2, 4.3, 6.8, 7, s * 0.26);
        for (let j = 0; j < 3; j++)
          add(
            'shard',
            'jewel',
            fire ? 0xf55826 : jewels[j + 1],
            x + s * (6.5 + j),
            y + 3,
            z + 4,
            0.58,
            3 + j * 0.85,
            0.68,
            -s * 0.18
          );
      } else if (grove) tree(x + s * 8, z - 4, 14);
      else if (sea) add('orb', 'jewel', 0xe7f1f8, x + s * 6, y + 5, z + 5, 1.25, 1.3, 1.3);
      else add('column', 'stone', 0xca8a56, x + s * 6, y + 3, z + 6, 0.73, 6.1, 0.73);
    }
    if (alpine || fire) add('rock', 'stone', cliff, x, y + 6.6, z - 1, 11, 3.9, 9);
  }
  batch.finish();
  return groundCover(ctx);
}
