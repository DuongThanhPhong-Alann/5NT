import * as THREE from 'three';

// One indexed mesh per articulated piece. Lighting on cloth is continuous across
// the folds, with local pigment shading baked into seams, ridges and edges.
const tau = Math.PI * 2;
export function tint(base, gain = 1) {
  return new THREE.Color(base).multiplyScalar(gain);
}
export function costumeMesh(detail) {
  const xyz = [],
    rgb = [],
    ix = [];
  function surface(rows, cols, fn, loop = false) {
    const base = xyz.length / 3,
      n = cols + (loop ? 0 : 1);
    for (let i = 0; i <= rows; i++)
      for (let j = 0; j < n; j++) {
        const [x, y, z, c, gain = 1] = fn(i / rows, j / cols, i, j);
        xyz.push(x, y, z);
        const v = tint(c, gain);
        rgb.push(v.r, v.g, v.b);
        if (i < rows && j < cols) {
          const a = base + i * n + j,
            b = base + i * n + ((j + 1) % n);
          ix.push(a, b, a + n, b, b + n, a + n);
        }
      }
  }
  // Cross sections: height, half-width, half-depth, centre x/z, shade, front drop.
  function loft(color, rings, n = detail ? 18 : 10, pleat = 0) {
    surface(
      rings.length - 1,
      n,
      (_, v, i) => {
        const [y, w, d, x = 0, z = 0, shade = 1, drop = 0] = rings[i];
        const a = tau * v,
          fold = Math.cos(5 * a + 0.13 * i),
          f = 1 + pleat * fold;
        return [
          x + w * Math.sin(a) * f,
          y + drop * Math.cos(a),
          z + d * Math.cos(a) * f,
          color,
          shade * (1 + pleat * fold * 2.3)
        ];
      },
      true
    );
  }
  function band(color, y, w, d, h, x = 0, z = 0, drop = 0, n = detail ? 18 : 10) {
    loft(
      color,
      [
        [y - h / 2, w, d, x, z, 0.63, drop],
        [y + h * 0.15, w * 1.015, d * 1.02, x, z, 1.38, drop],
        [y + h / 2, w, d, x, z, 0.92, drop]
      ],
      n
    );
  }
  // Bevelled appliqué with a central ridge. All corners are in joint space.
  function plate(color, points, rise = 0.012) {
    const mid = new THREE.Vector3();
    for (const p of points) mid.add(new THREE.Vector3(...p));
    mid.divideScalar(points.length);
    surface(
      2,
      points.length,
      (u, v, i, j) => {
        const p = new THREE.Vector3(...points[j]).lerp(mid, [0, 0.12, 1][i]);
        p.z += u * rise;
        return [p.x, p.y, p.z, color, [0.52, 1.24, 0.94][i] * (j % 2 ? 0.85 : 1.09)];
      },
      true
    );
  }
  function stone(c, x, y, z, w, h, d = 0.014) {
    plate(
      c,
      [
        [x, y - h, z],
        [x + w, y, z],
        [x, y + h, z],
        [x - w, y, z]
      ],
      d
    );
  }
  // A tapered lock, finger, cord or raised piping. Carry a section frame along
  // the centre line to prevent a twist where it turns past vertical.
  function lock(c, points, width, depth = 1, end = 0.05, steps = detail ? 10 : 5, facets = detail ? 8 : 5) {
    const path = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    let normal = new THREE.Vector3(0, 0, 1),
      center,
      axis,
      r;
    surface(
      steps,
      facets,
      (u, v, i, j) => {
        if (j === 0) {
          center = path.getPoint(u);
          const t = path.getTangent(u);
          if (Math.abs(normal.dot(t)) > 0.99) normal.set(1, 0, 0);
          axis = new THREE.Vector3().crossVectors(normal, t).normalize();
          normal = new THREE.Vector3().crossVectors(t, axis);
          r = width * (end + (1 - end) * Math.pow(1 - u, 0.63)) * (1 + 0.37 * Math.sin(Math.PI * u));
        }
        const a = tau * v;
        const p = center
          .clone()
          .addScaledVector(axis, r * Math.sin(a))
          .addScaledVector(normal, r * depth * Math.cos(a));
        return [
          p.x,
          p.y,
          p.z,
          c,
          (0.68 + 0.37 * Math.cos(a) + 0.21 * Math.sin(a * 3)) * (0.73 + 0.5 * Math.sin(3 * u))
        ];
      },
      true
    );
  }
  function mesh(name, material) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(xyz, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(rgb, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    const part = new THREE.Mesh(g, material);
    part.name = name;
    part.castShadow = true;
    return part;
  }
  return { surface, loft, band, lock, stone, plate, mesh };
}
