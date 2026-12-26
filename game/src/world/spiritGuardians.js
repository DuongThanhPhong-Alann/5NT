import { petal } from './relics.js';
import { burst, trail } from './magicEffects.js';
import { contactShadow } from './sanctumDetails.js';
import * as THREE from 'three';
import { batchRigid } from '../graphics/sceneTools.js';

const v = (...p) => new THREE.Vector3(...p);
function joint(parent, x = 0, y = 0, z = 0) {
  const obj = new THREE.Group();
  obj.position.set(x, y, z);
  parent.add(obj);
  return obj;
}
function put(parent, geo, mat, x = 0, y = 0, z = 0) {
  const obj = new THREE.Mesh(geo, mat);
  obj.position.set(x, y, z);
  parent.add(obj);
  return obj;
}
function enamel(color, metalness = 0, glow = 0) {
  return new THREE.MeshStandardMaterial({
    color,
    metalness,
    roughness: metalness ? 0.26 : 0.65,
    emissive: color,
    emissiveIntensity: glow
  });
}
function oval(parent, mat, pos, size) {
  const obj = put(parent, new THREE.SphereGeometry(1, 20, 14), mat, ...pos);
  obj.scale.set(...size);
  return obj;
}
function taper(parent, mat, start, end, r, s = 0.002) {
  const dir = v(...end).sub(v(...start));
  const obj = put(parent, new THREE.CylinderGeometry(s, r, dir.length(), 10), mat, ...start);
  obj.position.addScaledVector(dir, 0.5);
  obj.quaternion.setFromUnitVectors(v(0, 1, 0), dir.normalize());
  return obj;
}
function line(parent, mat, points, r) {
  return put(
    parent,
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => v(...p))), 20, r, 7, false),
    mat
  );
}
function stone(parent, mat, pos, r) {
  const jewel = put(parent, new THREE.OctahedronGeometry(r), mat, ...pos);
  jewel.scale.y = 1.55;
  return jewel;
}

// The pattern is evaluated on the curved surface, independently of mesh tessellation.
// Keep local coordinates when batching limbs so stripes follow the joints.
function pelt(parent, tiger, pos, size, offset = 0) {
  const geo = new THREE.SphereGeometry(1, 40, 26);
  geo.setAttribute('coatPoint', geo.attributes.position.clone());
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.87 });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.tiger = { value: tiger };
    shader.uniforms.part = { value: offset };
    shader.vertexShader =
      'attribute vec3 coatPoint; varying vec3 coat;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n coat=coatPoint;');
    shader.fragmentShader =
      'varying vec3 coat; uniform bool tiger; uniform float part;\n' +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
      #include <color_fragment>
      float x = coat.x, y = coat.y, z = coat.z;
      vec3 cream = vec3(1., .952, .836);
      vec3 fur;
      float fleck = sin(419.*z+52.*x+8.*sin(51.*y))*cos(139.*x+33.*z);
      if(tiger){
        float ripple = sin(z*6.+part+y*3.);
        float band = part==0. ? z*28.+y*2.+1.29*ripple+1.6*x : (part==2.?z:y)*10.+.95*ripple+x;
        float stripe = sin(band+.06*fleck)+.25*y-.12*cos(y*7.+z*12.);
        float softness = .06+fwidth(stripe)*.43;
        fur=mix(vec3(.869,.914,1.),vec3(.009,.019,.04),smoothstep(.51-softness,.51+softness,stripe));
      }else{
        fur=mix(vec3(.42,.095,.025),vec3(.062,.016,.014),max(0.,y)*.62);
        float spot=cos(z*30.+y*6.)*cos(y*20.+z*4.);
        fur=mix(fur,cream,smoothstep(.76,.88,spot)*smoothstep(.03,.24,y));
      }
      diffuseColor.rgb=mix(fur,cream,smoothstep(.48,.85,-y))*(.97+.039*fleck);
      `
      );
  };
  put(parent, geo, mat, ...pos).scale.set(...size);
}
function forestSpirit(tiger, trim, jade, ink, ivory, rank) {
  const body = new THREE.Group(),
    coat = enamel(tiger ? 0xeaf5ff : 0xc3763d);
  const h = tiger ? 0.94 : 1.21;
  pelt(body, tiger, [0, h, 0], tiger ? [0.361, 0.397, 1.14] : [0.324, 0.39, 0.88]);
  const neck = joint(body, 0, h + 0.04, 0.59),
    head = joint(neck, 0, tiger ? 0.145 : 0.73, tiger ? 0.55 : 0.46);
  taper(
    neck,
    coat,
    [0, -0.06, -0.05],
    [0, head.position.y, head.position.z],
    tiger ? 0.36 : 0.33,
    tiger ? 0.29 : 0.16
  );
  oval(
    neck,
    ivory,
    [0, head.position.y * 0.4 - 0.12, head.position.z * 0.57 + 0.085],
    [0.177, tiger ? 0.36 : 0.479, 0.141]
  ).rotation.x = tiger ? 1.26 : 0.55;
  if (!tiger) {
    for (const s of [-1, 1]) {
      line(
        neck,
        trim,
        [
          [s * 0.22, 0.39, 0.14],
          [s * 0.16, 0.295, 0.42],
          [0, 0.21, 0.56]
        ],
        0.022
      );
      for (let i = 0; i < 7; i++)
        taper(
          neck,
          coat,
          [0, 0.12 + i * 0.08, -0.03 + i * 0.048],
          [s * 0.072, 0.12 + i * 0.08, -0.29 + i * 0.063],
          0.084
        );
    }
    stone(neck, jade, [0, 0.17, 0.57], 0.09);
  }
  const w = tiger ? 0.357 : 0.202;
  if (tiger) pelt(head, true, [0, 0.035, 0.015], [w, 0.34, 0.35], 2);
  else oval(head, coat, [0, 0.02, 0], [w, 0.25, 0.31]);
  const snout = tiger ? 0.415 : 0.495;
  oval(head, tiger ? ivory : coat, [0, -0.075, 0.26], [w * 0.62, 0.153, tiger ? 0.195 : 0.296]).rotation.x =
    0.19;
  oval(head, ivory, [0, -0.184, 0.265], [w * 0.65, 0.08, 0.21]);
  for (const side of [-1, 1]) {
    const x = w * side;
    const ear = joint(head, x * 0.78, tiger ? 0.303 : 0.217, -0.075);
    ear.rotation.z = -side * (tiger ? 0.31 : 0.94);
    oval(ear, tiger ? ink : coat, [0, 0.028, 0], tiger ? [0.103, 0.115, 0.067] : [0.086, 0.218, 0.054]);
    oval(ear, tiger ? ivory : ink, [0, 0.055, 0.042], [0.06, tiger ? 0.065 : 0.154, 0.031]);
    const eye = joint(head, x * 0.64, 0.071, tiger ? 0.301 : 0.235);
    eye.rotation.y = side * 0.52;
    eye.rotation.z = side * (tiger ? 0.32 : 0.08);
    oval(eye, ink, [0, 0, 0], [0.081, 0.06, 0.038]);
    oval(eye, jade, [0, 0, 0.029], [0.055, 0.038, 0.024]);
    oval(eye, ink, [0, 0, 0.052], [0.014, 0.029, 0.009]);
    oval(eye, ivory, [-0.016, 0.015, 0.057], [0.009, 0.009, 0.009]);
    if (tiger) {
      for (let i = 0; i < 6; i++) {
        const z = 0.21 - i * 0.054;
        const y = -0.013 - i * 0.024;
        taper(head, ivory, [side * 0.312, y, z], [side * (0.455 - 0.008 * i), y - 0.19, z - 0.124], 0.082);
      }
      line(
        head,
        ink,
        [
          [side * 0.075, 0.021, 0.374],
          [side * 0.164, -0.045, 0.342],
          [side * 0.246, -0.057, 0.275]
        ],
        0.016
      );
      line(
        head,
        ink,
        [
          [0, -0.076, 0.45],
          [side * 0.082, -0.183, 0.449],
          [side * 0.195, -0.175, 0.436]
        ],
        0.013
      );
      for (let i = 0; i < 3; i++) {
        oval(
          head,
          ink,
          [side * (0.093 + 0.041 * i), -0.107 + 0.02 * i, 0.503 - i * 0.006],
          [0.009, 0.009, 0.009]
        );
      }
      line(
        neck,
        trim,
        [
          [side * 0.31, 0.155, 0.17],
          [side * 0.32, -0.107, 0.266],
          [side * 0.181, -0.299, 0.386],
          [0, -0.345, 0.398]
        ],
        0.025
      );
      oval(head, ivory, [side * 0.108, -0.096, 0.369], [0.155, 0.109, 0.142]);
      oval(head, ivory, [x * 0.78, -0.092, 0.11], [0.134, 0.189, 0.18]);
      taper(head, ivory, [side * 0.16, -0.129, 0.398], [side * 0.136, -0.298, 0.39], 0.043);
      for (let k = 0; k < 4; k++) {
        taper(head, ink, [x * 1.035, 0.18 - k * 0.092, 0.064], [x * 0.67, 0.13 - k * 0.113, 0.258], 0.037);
        line(
          head,
          ivory,
          [
            [side * 0.133, -0.107, 0.482],
            [side * 0.32, -0.065 - k * 0.031, 0.47],
            [side * 0.56, -0.029 - k * 0.08, 0.434]
          ],
          0.005
        );
      }
      for (let k = 0; k < 3; k++)
        taper(
          head,
          ink,
          [0, 0.335 - k * 0.062, 0.185 + k * 0.06],
          [x * 0.52, 0.278 - k * 0.066, 0.186 + k * 0.048],
          0.034
        );
    } else {
      // Paired palmated antlers with brow tines, blossoms and hanging gems.
      let from = [side * 0.092, 0.191, -0.04];
      const points = [
        [0.22, 0.44, -0.13],
        [0.45, 0.61, -0.24],
        [0.57, 0.87, -0.29],
        [0.5, 1.14, -0.14],
        [0.35, 1.32, 0.08]
      ];
      points.forEach(([px, py, pz], i) => {
        const to = [side * px, py, pz];
        taper(head, trim, from, to, 0.06 - i * 0.011, 0.05 - i * 0.012);
        if (i !== 4) {
          const tip = [side * (px + (i % 2 ? 0.21 : -0.073)), py + 0.27, pz + 0.205];
          taper(head, trim, to, tip, 0.036);
          stone(head, jade, tip, 0.04);
          oval(head, jade, [side * (px + 0.072), py + 0.067, pz], [0.039, 0.12, 0.027]).rotation.z =
            -side * 1.08;
        }
        from = to;
      });
      line(
        head,
        trim,
        [
          [side * 0.55, 0.81, -0.26],
          [side * 0.57, 0.57, -0.26],
          [side * 0.6, 0.38, -0.26]
        ],
        0.008
      );
      stone(head, jade, [side * 0.6, 0.33, -0.26], 0.065);
    }
  }
  oval(head, ink, [0, -0.036, snout + 0.055], [tiger ? 0.092 : 0.073, 0.052, 0.044]);
  stone(head, jade, [0, 0.204, 0.282], 0.053);
  if (tiger) stone(neck, jade, [0, -0.354, 0.41], 0.099);
  const tail = joint(body, 0, h + 0.04, -0.79);
  if (tiger) {
    const path = new THREE.CatmullRomCurve3([
      v(0, 0, 0),
      v(-0.11, -0.12, -0.5),
      v(0.13, -0.09, -0.96),
      v(0.22, 0.27, -1.26),
      v(0.16, 0.48, -1.22)
    ]);
    put(tail, new THREE.TubeGeometry(path, 36, 0.061, 10, false), ivory);
    for (let i = 0; i < 9; i++)
      taper(
        tail,
        ink,
        path.getPoint(i / 9 + 0.052).toArray(),
        path.getPoint((i + 1) / 9).toArray(),
        0.066,
        0.064
      );
  } else oval(tail, ivory, [0, 0.09, -0.09], [0.115, 0.21, 0.108]).rotation.x = -0.68;
  if (tiger) {
    // Overlapping gilt pauldrons sweep back into a fan of sabre blades.
    for (const side of [-1, 1]) {
      for (let k = 0; k < 3 + rank; k++) {
        const start = [side * (0.26 + k * 0.012), h + 0.22, 0.7 - k * 0.19],
          l = 0.17 + rank * 0.095;
        const end = [side * (0.48 + l), h + 0.35 + l * (1 - k * 0.11), 0.43 - k * 0.27];
        const splint = stone(body, k % 2 ? trim : ivory, start, 0.169);
        splint.rotation.set(-0.8, 0, -side * 0.57);
        taper(body, trim, start, end, 0.099);
        taper(body, jade, [start[0], start[1] + 0.06, start[2]], end, 0.037);
      }
      for (let j = 0; j < rank; j++)
        taper(
          head,
          trim,
          [side * 0.23, 0.21, 0.04],
          [side * (0.34 + j * 0.14), 0.62 - j * 0.15, -0.23],
          0.082
        );
    }
  } else {
    const bark = enamel(0x573921),
      leaf = enamel(0x338741, 0.09, 0.33),
      bud = enamel(0xffd9c5, 0, 0.53);
    // A living diadem echoes the seed enclosed by the Wood staff.
    leaf.side = THREE.DoubleSide;
    bud.side = THREE.DoubleSide;
    for (let i = -rank; i <= rank; i++) {
      petal(
        head,
        i % 2 ? bud : leaf,
        trim,
        [i * 0.032, 0.179, 0.241],
        -0.46 * i,
        0.33 - 0.041 * Math.abs(i),
        0.071,
        0.012 * i,
        -0.32
      );
    }
    if (rank === 3) {
      oval(head, jade, [0, 0.873, -0.02], [0.172, 0.172, 0.172]);
      put(head, new THREE.TorusGeometry(0.216, 0.016, 6, 32), trim, 0, 0.873, -0.02);
      for (let i = 0; i < 6; i++)
        petal(head, bud, null, [0, 0.872, 0.14], (i * Math.PI) / 3, 0.102, 0.039, 0, 0.39);
    }
    for (const s of [-1, 1]) {
      line(
        head,
        leaf,
        [
          [s * 0.09, 0.18, -0.04],
          [s * 0.24, 0.42, -0.08],
          [s * 0.5, 0.66, -0.24],
          [s * 0.53, 0.97, -0.15],
          [s * 0.37, 1.31, 0.08]
        ],
        0.023
      );
      for (let i = 0; i < 3 + rank; i++) {
        const a = i * 0.48;
        const x = s * (0.26 + 0.28 * Math.sin(a)),
          y = 0.42 + i * 0.147;
        petal(
          head,
          i % 3 ? leaf : bud,
          jade,
          [x, y, -0.133],
          -s * (0.87 + 0.46 * Math.sin(a)),
          0.24,
          0.063,
          0.032 * s,
          0.32
        );
        petal(
          neck,
          i % 2 ? leaf : bud,
          trim,
          [s * (0.27 - i * 0.021), 0.23 + i * 0.061, 0.11 + i * 0.047],
          -s * 2.32,
          0.37,
          0.091,
          0.073 * s,
          -0.53
        );
      }
      line(
        head,
        trim,
        [
          [s * 0.172, 0.09, 0.189],
          [s * 0.108, 0.169, 0.274],
          [0, 0.192, 0.305]
        ],
        0.015
      );
      for (let i = 0; i < 5; i++)
        stone(neck, jade, [s * (0.248 - 0.053 * i), 0.358 - 0.042 * i, 0.252 + i * 0.077], 0.027 + i * 0.003);
      // Climbing root with opposed foliage and flowering nodes on the haunch.
      const branch = [];
      for (let i = 0; i <= 10; i++) {
        const a = i * 0.49,
          x = s * (0.29 + 0.066 * Math.cos(a)),
          y = h + 0.11 + 0.23 * Math.sin(a),
          z = 0.67 - 0.13 * i;
        branch.push([x, y, z]);
        const blade = oval(body, i % 2 ? jade : leaf, [x + s * 0.087, y + 0.064, z], [0.047, 0.167, 0.028]);
        blade.rotation.set(-0.42, 0, -s * (0.48 + 0.29 * Math.sin(i)));
        if (i % (6 - rank) === 0)
          for (let k = 0; k < 5; k++) {
            const a = k * 1.257;
            oval(
              body,
              bud,
              [x + s * 0.115, y + 0.074 * Math.sin(a), z + 0.074 * Math.cos(a)],
              [0.037, 0.065, 0.036]
            ).rotation.x = 1.57 - a;
          }
      }
      line(body, bark, branch, 0.033);
      if (rank > 1)
        for (let i = 0; i < rank; i++) {
          const a = 0.29 + i * 0.19;
          line(
            body,
            trim,
            [
              [0.08 * s, h + 0.33, -0.46],
              [a * s, h + 0.67, -0.71],
              [s * (a + 0.09), h + 0.91 - i * 0.1, -1.13]
            ],
            0.024
          );
          stone(body, jade, [s * (a + 0.09), h + 0.91 - i * 0.1, -1.13], 0.063);
        }
    }
  }
  const legs = [];
  for (const side of [-1, 1])
    for (const fore of [-1, 1]) {
      const leg = joint(body, side * (tiger ? 0.258 : 0.193), h, fore * (tiger ? 0.678 : 0.59));
      const r = tiger ? 0.146 : 0.102;
      pelt(leg, tiger, [0, -0.09, 0], [r * 1.1, h * 0.374, r * 1.48], fore * side);
      const dz = fore === 1 ? -0.032 : 0.121;
      const knee = joint(leg, 0, -h * 0.475, dz);
      taper(leg, coat, [0, -0.12, 0], knee.position.toArray(), r, r * 0.64);
      const heel = [0, -h * 0.27, fore === 1 ? 0.024 : -0.205];
      oval(knee, coat, [0, 0, 0], [r * 0.68, r * 0.84, r * 0.68]);
      oval(knee, coat, heel, [r * 0.51, r * 0.58, r * 0.51]);
      taper(knee, coat, [0, 0, 0], heel, r * 0.67, r * 0.48);
      taper(knee, ivory, heel, [0, -h * 0.482, -dz], r * 0.52, r * 0.43);
      taper(knee, trim, [0, -h * 0.405, -dz], [0, -h * 0.36, -dz], r * 0.64, r * 0.64);
      oval(knee, tiger ? ivory : ink, [0, -h * 0.475, 0.061 - dz], [r, 0.078, r * 1.17]);
      if (tiger)
        for (const toe of [-1, 0, 1])
          oval(knee, ivory, [toe * 0.081, -h * 0.487, 0.17 - dz], [0.061, 0.061, 0.093]);
      batchRigid(knee);
      batchRigid(leg, [knee]);
      legs.push({ leg, knee, fore, side });
    }
  batchRigid(head);
  batchRigid(neck, [head]);
  batchRigid(body, [tail, neck, ...legs.map((l) => l.leg)]);
  return {
    body,
    pose(t, p) {
      const stride = t * (tiger ? 10 : 7);
      for (const { leg, knee, fore, side } of legs) {
        const cycle = stride + side * 0.83 + (fore < 0 ? Math.PI : 0);
        leg.rotation.x = Math.sin(cycle) * 0.39 - fore * (tiger ? 0.68 : 0.49) * Math.sin(Math.PI * p);
        knee.rotation.x = fore * 0.78 * Math.max(0, Math.cos(cycle));
      }
      tail.rotation.y = 0.34 * Math.sin(t * 4);
      neck.rotation.x = 0.086 * Math.sin(stride) + 0.14 * Math.cos(6 * p);
      head.rotation.y = -(tiger ? 0.89 : 0.69) * Math.sin(Math.PI * p);
      head.rotation.x = 0.085 + 0.067 * Math.sin(8 * t);
    }
  };
}

function turtle(trim, jade, ink, ivory, rank) {
  const body = new THREE.Group(),
    bronze = enamel(0xb56731, 0.36),
    moss = enamel(0x176c64, 0.12),
    shell = enamel(0x174443, 0.31);
  oval(body, bronze, [0, 0.41, 0], [0.94, 0.235, 1.13]);
  oval(body, shell, [0, 0.48, 0], [1, 0.58, 1.22]);
  // Fit each raised plate to the shell ellipsoid.
  const surface = (x, z, lift) => [
    x,
    0.48 + 0.58 * Math.sqrt(Math.max(0.005, 1 - x * x - z * z)) + lift,
    z * 1.22
  ];
  for (let row = -3; row <= 3; row++)
    for (let col = -3; col <= 3; col++) {
      const x = (col + 0.5 * (row % 2)) * 0.34,
        z = row * 0.294;
      if (Math.hypot(x, z) > 0.91) continue;
      const pts = [],
        edges = [];
      for (let j = 0; j < 6; j++) {
        const a = (j * Math.PI) / 3;
        const point = surface(x + 0.181 * Math.sin(a), z + 0.181 * Math.cos(a), 0.037);
        edges.push(point);
      }
      for (let j = 0; j < 6; j++) pts.push(...surface(x, z, 0.096), ...edges[j], ...edges[(j + 1) % 6]);
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      g.computeVertexNormals();
      put(body, g, (col + row) % 2 ? bronze : moss);
      for (let j = 0; j < 6; j++) taper(body, trim, edges[j], edges[(j + 1) % 6], 0.013, 0.013);
    }
  for (const y of [0.41, 0.5]) {
    const lip = put(body, new THREE.TorusGeometry(1, 0.034, 8, 48), trim, 0, y, 0);
    lip.rotation.x = Math.PI * 0.5;
    lip.scale.y = 1.22;
  }
  // A miniature mountain range grows out of the hexagonal shell.
  const granite = enamel(0x59413e, 0.15),
    ore = enamel(0xff9134, 0.28, 1.12);
  for (let i = -rank; i <= rank; i++) {
    const x = i * 0.21,
      z = -0.19 - 0.23 * Math.cos(i * 3);
    const base = surface(x, z, 0.076),
      height = 0.45 + 0.49 * Math.cos(i * 0.71) ** 2;
    for (let j = 0; j < 3; j++) {
      const layer = put(
        body,
        new THREE.DodecahedronGeometry(0.19 - j * 0.031),
        j === 1 ? bronze : granite,
        x,
        base[1] + j * height * 0.22,
        z
      );
      layer.scale.y = height * 1.54;
      layer.rotation.y = i + j;
    }
    const tip = [x * 1.34, base[1] + height, z - 0.17];
    taper(body, ore, [x, base[1] + height * 0.42, z], tip, 0.108);
    line(body, jade, [tip, [x + 0.064, base[1] + height * 0.31, z + 0.132], [x, base[1], z + 0.19]], 0.017);
  }
  stone(body, jade, [0, 1.19, 0.375], 0.149);
  const neck = joint(body, 0, 0.44, 0.83);
  oval(neck, moss, [0, 0.052, 0.33], [0.224, 0.215, 0.44]);
  oval(neck, moss, [0, 0.15, 0.698], [0.329, 0.274, 0.386]);
  oval(neck, ivory, [0, 0.038, 0.765], [0.265, 0.106, 0.29]);
  taper(neck, bronze, [0, 0.122, 0.946], [0, 0.055, 1.139], 0.131);
  stone(neck, jade, [0, 0.404, 0.746], 0.057);
  const fins = [];
  for (const s of [-1, 1]) {
    oval(neck, ink, [s * 0.234, 0.199, 0.902], [0.092, 0.081, 0.088]);
    oval(neck, jade, [s * 0.265, 0.207, 0.941], [0.061, 0.048, 0.06]);
    for (let i = 0; i < 4; i++) oval(neck, trim, [s * 0.304, 0.17, 0.76 - i * 0.08], [0.016, 0.033, 0.041]);
    for (const f of [1, -1]) {
      const fin = joint(body, 0.66 * s, 0.34, f * 0.59);
      const l = f > 0 ? 0.66 : 0.48;
      oval(fin, moss, [s * l * 0.64, 0, 0], [l, 0.129, 0.28]);
      for (let i = 0; i < 5; i++)
        oval(fin, bronze, [s * l * (0.27 + i * 0.231), 0.092, 0], [0.066, 0.047, 0.196 - i * 0.018]);
      for (const z of [-0.11, 0, 0.11])
        taper(fin, ivory, [s * l * 1.45, 0, z], [s * (l * 1.69 + 0.1), -0.018, z + 0.047], 0.045);
      batchRigid(fin);
      fins.push({ fin, f, s });
    }
  }
  batchRigid(neck);
  batchRigid(body, [neck, ...fins.map((a) => a.fin)]);
  return {
    body,
    pose(t) {
      neck.rotation.x = -0.12 - 0.115 * Math.sin(t * 4);
      neck.rotation.y = -0.43 + 0.24 * Math.cos(t * 3);
      for (const { fin, f, s } of fins) {
        fin.rotation.z = s * (0.46 * Math.cos(t * 5 + f) - 0.15);
        fin.rotation.y = s * (0.37 * Math.sin(t * 5 + f) + 0.28);
      }
    }
  };
}

export function summonGuardian(addEffect, id, origin, facing, groundAt, rank = 2) {
  const tiger = id === 'kim',
    deer = id === 'moc';
  const color = tiger ? 0x75eaff : deer ? 0x56ffb2 : 0xffb733;
  const gold = enamel(0xffc358, 0.64, 0.28),
    jade = enamel(color, 0.13, 0.93),
    ink = enamel(0x091421),
    ivory = enamel(0xfff7e5);
  const rig =
    tiger || deer ? forestSpirit(tiger, gold, jade, ink, ivory, rank) : turtle(gold, jade, ink, ivory, rank);
  const root = new THREE.Group();
  root.name = tiger ? 'Bạch Hổ' : deer ? 'Thần Hươu' : 'Thần Quy';
  root.position.copy(origin);
  root.rotation.y = facing;
  root.add(rig.body);
  const shade = contactShadow(tiger || deer ? 3.8 : 5.7, 6.6, 0.47);
  root.add(shade);
  const halo = put(root, new THREE.TorusGeometry(1, 0.022, 8, 64), jade);
  halo.rotation.x = Math.PI / 2;
  const motes = [];
  for (let i = 0; i < 38; i++) {
    const dot = stone(root, i % 3 ? jade : gold, [0, 0, 0], 0.025 + 0.027 * (i % 4));
    motes.push(dot);
  }
  const target = new THREE.Vector3();
  root.userData.rank = rank;
  const scale = (tiger ? 2.31 : deer ? 1.53 : 2.18) * [0, 0.66, 1, 1.31][rank];
  const shock = joint(root),
    flash = burst(shock, color, 1.9 + rank, tiger ? 'sparks' : deer ? 'pollen' : 'rock');
  const trailTip = v(0, 0, 0);
  const tailPath = trail(root, color, 0.052 * rank, 21);
  const radial = joint(root);
  for (let j = 0; j < rank * 5; j++) {
    const a = (j * Math.PI * 2) / (rank * 5),
      s = Math.sin(a),
      c = Math.cos(a);
    if (tiger) taper(radial, gold, [s * 1.38, 0, c * 1.38], [s * 2.49, 0.25, c * 2.49], 0.12);
    else if (deer)
      oval(radial, jade, [s * 1.57, 0.17, c * 1.57], [0.15, 0.071, 0.65]).rotation.set(-0.45, a, 0, 'YXZ');
    else stone(radial, jade, [s * 1.78, 0.18, c * 1.78], 0.26).scale.set(1, 1.35 + (j % 3), 1);
  }
  batchRigid(radial);
  const impactTime = tiger ? 0.58 : deer ? 0.69 : 0.52;
  root.visible = false;
  addEffect(root, [0, 1.72, 2.8, 3.15][rank], (dt, t, life) => {
    const p = t / life,
      phase = THREE.MathUtils.smoothstep(p, 0.07, 0.95);
    root.visible = true;
    const appear = THREE.MathUtils.smoothstep(p, 0, 0.14) * (1 - THREE.MathUtils.smoothstep(p, 0.83, 1));
    const body = rig.body;
    body.scale.setScalar(scale * appear);
    const arc = Math.sin(Math.PI * phase);
    if (tiger) body.position.set(4.7 - 8.6 * phase, 0, 3.65 + 5.6 * phase - arc * 1.35);
    else if (deer) body.position.set(4.1 * Math.cos(phase * 3.1), 0, 4.6 + phase * 4.1 - arc);
    else body.position.set(3.2 - 6.4 * phase, 0, 5.5 + 3 * phase);
    target.copy(body.position).applyAxisAngle(THREE.Object3D.DEFAULT_UP, facing).add(origin);
    const y = (groundAt?.(target.x, target.z) ?? origin.y) - origin.y;
    const leap = Math.sin(Math.PI * Math.min(1, p / impactTime));
    body.position.y =
      y +
      (tiger ? 0.19 + 1.86 * leap : deer ? 0.2 + 1.27 * leap + 0.13 * Math.sin(t * 8) : 0.24 + 2.93 * leap);
    if (p <= impactTime) shock.position.set(body.position.x, y + 0.11, body.position.z);
    flash((p - impactTime) * 3.35);
    radial.position.set(body.position.x, y + 0.1, body.position.z);
    radial.rotation.y = t * (tiger ? 2.25 : deer ? -0.94 : 0.4);
    radial.scale.setScalar(appear * (1 + rank * 0.13 + 0.61 * Math.exp(-((p - impactTime) ** 2) * 177)));
    body.rotation.y = -2.46 + phase * 2.03;
    body.rotation.x = (tiger || deer ? 0.15 : 0.08) * -Math.cos(phase * Math.PI);
    body.rotation.z = tiger || deer ? 0 : -0.24 * arc;
    rig.pose(t, p);
    body.updateMatrix();
    tailPath(trailTip.set(0, tiger ? 1.26 : deer ? 1.68 : 1.43, -0.35).applyMatrix4(body.matrix), dt, appear);
    shade.position.set(body.position.x, y + 0.052, body.position.z);
    shade.rotation.order = 'YXZ';
    shade.rotation.y = body.rotation.y;
    shade.scale.setScalar(appear);
    shade.material.opacity = 0.52 - arc * 0.18;
    halo.position.copy(body.position);
    halo.position.y = y + 0.22;
    halo.scale.setScalar(appear * 2.55);
    motes.forEach((m, i) => {
      const a = i * 2.399 + 3 * p,
        r = 2.36 + 0.38 * Math.sin(i * 74 + t * 2);
      m.position.set(
        body.position.x + Math.cos(a) * r,
        y + 0.15 + ((i * 0.79 + t * 1.84) % 3.28),
        body.position.z + Math.sin(a) * r
      );
      m.scale.setScalar(appear * (0.79 + 0.31 * Math.sin(i + t * 8)));
    });
  });
}
