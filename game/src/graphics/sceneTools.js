import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const compactDevice = typeof window !== 'undefined' &&
  ((window.navigator.maxTouchPoints || 0) > 0 || window.innerWidth <= 860);

export function pixelRatio(level, mobile = compactDevice) {
  const { innerWidth: w, innerHeight: h, devicePixelRatio: dpr } = window;
  const budget = mobile ? 650000 : level === 'high' ? 2600000 : 1500000;
  const limit = level === 'low' ? 1 : level === 'medium' ? 1.35 : 1.75;
  return Math.min(dpr || 1, limit, Math.sqrt(budget / Math.max(1, w * h)));
}

// Keep logical drawing coordinates for the painted textures, allocate fewer texels on phones.
export function paintedCanvas(w, h, maxSize = 256) {
  const canvas = document.createElement('canvas');
  const scale = compactDevice ? Math.min(1, maxSize / Math.max(w, h)) : 1;
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext('2d');
  ctx.scale(canvas.width / w, canvas.height / h);
  return { canvas, ctx };
}

// Batch only rigid meshes sharing the same material. Leave animation pivots, transparent
// surfaces, mirrored meshes and instanced geometry intact. Each result stays in root space.
export function batchRigid(root, moving = []) {
  const skip = new Set(moving);
  const buckets = new Map();
  root.updateWorldMatrix(true, true);
  const inverse = root.matrixWorld.clone().invert();
  function collect(obj) {
    if (skip.has(obj) || !obj.visible || obj.isInstancedMesh) return;
    const mat = obj.material;
    if (obj.isMesh && !Array.isArray(mat) && !mat.transparent && !mat.isShaderMaterial &&
        obj.matrixWorld.determinant() > 0 && obj.geometry.attributes.normal) {
      const simple = !mat.map && !mat.bumpMap && !mat.vertexColors && !mat.alphaTest &&
        ((mat.isMeshBasicMaterial && !Object.hasOwn(mat,'onBeforeCompile') && obj.name !== 'anime_outline') ||
          (mat.isMeshStandardMaterial && !mat.isMeshPhysicalMaterial));
      const materialKey = simple ? [mat.type,mat.color.getHex(),mat.metalness,mat.roughness,mat.side,
        mat.emissive?.getHex(),mat.emissiveIntensity,mat.flatShading].join(':') : mat.id;
      const key = materialKey + '/' + Object.keys(obj.geometry.attributes).sort().join();
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(obj);
    }
    for (const child of obj.children) collect(child);
  }
  collect(root);
  for (const meshes of buckets.values()) {
    if (meshes.length < 2) continue;
    const parts = meshes.map(obj => {
      const geo = obj.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse, obj.matrixWorld));
      if (!geo.index) geo.setIndex(Array.from({ length: geo.attributes.position.count }, (_, i) => i));
      return geo;
    });
    const joined = mergeGeometries(parts);
    if (!joined) continue;
    const combined = new THREE.Mesh(joined, meshes[0].material);
    combined.castShadow = meshes.some(m => m.castShadow);
    combined.receiveShadow = meshes.some(m => m.receiveShadow);
    root.add(combined);
    // Reparent any children which were not included (e.g. a particle emitter).
    for (const obj of meshes) {
      while (obj.children.length) root.attach(obj.children[0]);
      obj.removeFromParent();
    }
  }
  return root;
}

export function releaseObject(root, keep = new Set()) {
  const resources = new Set();
  root.traverse(obj => {
    if (obj.isInstancedMesh) resources.add(obj);
    if (obj.isSkinnedMesh) resources.add(obj.skeleton);
    if (obj.geometry && !obj.isSprite) resources.add(obj.geometry);
    for (const mat of [].concat(obj.material || [])) {
      if (keep.has(mat)) continue;
      resources.add(mat);
      for (const value of Object.values(mat)) {
        if (value?.isTexture) resources.add(value);
      }
    }
  });
  root.removeFromParent();
  for (const res of resources) if (!keep.has(res) && !res.userData?.shared) res.dispose();
}

// Large instance lists otherwise render in full even when only one tree or roof is visible.
// Keep the same material and geometry and subdivide the matrices into local batches.
export function splitInstances(mesh, cellSize, maxDistance, zones) {
  const cells = new Map();
  const matrix = new THREE.Matrix4(), color = new THREE.Color();
  for (let i = 0; i < mesh.count; i++) {
    mesh.getMatrixAt(i, matrix);
    const x = Math.floor(matrix.elements[12] / cellSize);
    const z = Math.floor(matrix.elements[14] / cellSize);
    const key = x + ',' + z;
    if (!cells.has(key)) cells.set(key, { x, z, ids: [] });
    cells.get(key).ids.push(i);
  }
  for (const { x, z, ids } of cells.values()) {
    const group = new THREE.InstancedMesh(mesh.geometry, mesh.material, ids.length);
    group.castShadow = mesh.castShadow;
    group.receiveShadow = mesh.receiveShadow;
    ids.forEach((id, i) => {
      mesh.getMatrixAt(id, matrix);
      group.setMatrixAt(i, matrix);
      if (mesh.instanceColor) {
        mesh.getColorAt(id, color);
        group.setColorAt(i, color);
      }
    });
    mesh.parent.add(group);
    zones.push({ group, x: (x+0.5)*cellSize, z: (z+0.5)*cellSize, radius: cellSize*0.71, maxDistance });
  }
  mesh.removeFromParent();
}

// Projected detail threshold for static furnishings and signs. Never hide moving door pivots.
export function registerDetails(root, zones) {
  root.updateWorldMatrix(true, true);
  const sphere = new THREE.Sphere();
  root.traverse(obj => {
    if (!obj.isMesh || obj.isInstancedMesh || obj.children.length || !obj.visible) return;
    if (!obj.geometry.boundingSphere) obj.geometry.computeBoundingSphere();
    sphere.copy(obj.geometry.boundingSphere).applyMatrix4(obj.matrixWorld);
    if (sphere.radius > 12) return;
    zones.push({ group: obj, x: sphere.center.x, z: sphere.center.z, radius: sphere.radius,
      maxDistance: Math.max(30, sphere.radius * (compactDevice ? 13 : 23)) });
  });
}
