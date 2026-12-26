import * as THREE from 'three';

// Shoals share one striped fusiform mesh. The shader bends just the caudal
// peduncle and follows a closed current tangent, with no per-fish scene nodes.
export function shoals(root, animated, compact, zones) {
  const pos = [],
    colors = [],
    indices = [];
  for (let j = 0; j <= 10; j++) {
    const u = j / 10,
      z = 1.18 - 2.1 * u,
      r = 0.43 * Math.pow(Math.sin(Math.PI * u), 0.67) * (1.39 - u);
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4,
        q = j * 8 + k,
        l = j * 8 + ((k + 1) % 8);
      pos.push(0.54 * r * Math.sin(a), r * Math.cos(a), z);
      const bright = 0.96 + 0.32 * Math.cos(a);
      colors.push(...(j === 3 || j === 6 ? [0.23, 0.36, 0.44] : [bright, bright, bright]));
      if (j < 10) indices.push(q, l, q + 8, l, l + 8, q + 8);
    }
  }
  function fin(...pts) {
    const i = pos.length / 3;
    pos.push(...pts);
    colors.push(0.46, 0.61, 0.72, 1.28, 1.07, 0.93, 0.61, 0.84, 1.17);
    indices.push(i, i + 1, i + 2);
  }
  for (const s of [-1, 1]) {
    fin(0, 0, -0.63, 0, 0.49 * s, -1.47, 0, 0, -1.25);
    fin(0, 0.19, 0.28, 0, s * 0.64, -0.27, 0, 0, -0.49);
    fin(0.1 * s, 0, 0.3, 0.54 * s, -0.12, -0.32, 0.13 * s, -0.16, -0.23);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const t = { value: 0 };
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.32,
    metalness: 0.2,
    side: THREE.DoubleSide,
    emissive: 0x143657
  });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.tide = t;
    shader.vertexShader =
      'uniform float tide;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
     #include <begin_vertex>
     float seed=instanceMatrix[3].x*0.06+instanceMatrix[3].z*0.013;
     float bend=tide*5.8+seed+position.z*2.3;
     transformed.x+=.38*sin(bend)*smoothstep(.09,1.45,-position.z);
     float a=tide*.177+seed;
     float c=cos(a),s=sin(a);
     transformed.xz=mat2(c,s,-s,c)*transformed.xz;
     transformed.xz+=vec2(c,s)*17.;
     transformed.y+=2.3*sin(2.*a+seed)+.37*sin(bend);
   `
      );
  };
  const count = compact ? 90 : 240;
  const obj = new THREE.Object3D(),
    tint = new THREE.Color();
  const inns = [
    [-108, -127, -259],
    [125, -133, -291],
    [-220, -141, -344],
    [225, -137, -331],
    [0, -118, -407],
    [80, -202, -571],
    [-88, -68, -218],
    [54, -114, -244],
    [-257, -112, -460],
    [0, -181, -677],
    [260, -116, -518],
    [38, -44, -179]
  ];
  const palette = [0xffca60, 0x44dafa, 0xff735a, 0x57ffc1, 0xba83ff, 0xffabc4];
  for (const [k, [x, y, z]] of inns.entries()) {
    const school = new THREE.InstancedMesh(geo, mat, count);
    for (let j = 0; j < count; j++) {
      const i = j * inns.length + k;
      obj.position.set(x + 18 * Math.sin(i * 1.41), y + Math.cos(i * 0.187) * 5, z + 14 * Math.cos(i * 3.71));
      obj.scale.setScalar(0.28 + 0.31 * Math.pow(Math.sin(i * 73), 4));
      obj.updateMatrix();
      school.setMatrixAt(j, obj.matrix);
      school.setColorAt(j, tint.setHex(palette[(k + (i % 5)) % 6]));
    }
    school.name = 'Đàn cá theo hải lưu';
    school.computeBoundingSphere();
    school.boundingSphere.radius += 15;
    root.add(school);
    zones.push({ group: school, x, z, radius: 43, maxDistance: compact ? 136 : 239 });
  }
  animated.push({ type: 'wind', windTime: t });
}

// Swept hydrofoils with an arched leading edge and scalloped, flexible tips.
export function flippers(mesh, kind, skin) {
  const sides = [];
  for (const s of [-1, 1]) {
    const wing = new THREE.Group(),
      positions = [],
      indices = [],
      colors = [];
    const ray = kind === 5,
      turtle = kind === 13;
    const span = ray ? 1.81 : turtle ? 0.92 : kind === 9 ? 1.06 : 0.72;
    for (let j = 0; j <= 14; j++) {
      const u = j / 14;
      const chord = (ray ? 0.81 : turtle ? 0.42 : 0.37) * Math.pow(1 - u, 0.72);
      for (let i = 0; i <= 6; i++) {
        const v = i / 6,
          k = j * 7 + i;
        positions.push(
          s * span * u,
          0.105 * Math.sin(Math.PI * v) + u * u * 0.21,
          0.51 - chord * v * 2 - u * (ray ? 0.57 : 0.95) - 0.28 * u * u
        );
        const c = v === 0 || v === 1 ? 0.92 : 0.43 + 0.23 * Math.sin(u * 31);
        colors.push(c, c + 0.12, 1);
        if (i < 6 && j < 14) indices.push(k, k + 1, k + 7, k + 7, k + 1, k + 8);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    wing.position.set(s * (turtle ? 0.39 : 0.12), 0, turtle ? 0.26 : 0);
    wing.add(
      new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({
          side: THREE.DoubleSide,
          vertexColors: true,
          color: skin.color,
          roughness: 0.38
        })
      )
    );
    sides.push(wing);
    mesh.add(wing);
  }
  return sides;
}
