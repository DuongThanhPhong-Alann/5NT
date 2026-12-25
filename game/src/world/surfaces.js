import * as THREE from 'three';

// Tileable octave noise. Reuse one scalar field at different world scales so that
// strata line up across adjacent cliffs, pillars and the surrounding terrain.
function strata() {
  const size = 256,
    data = new Uint8Array(size * size);
  const noise = new Float32Array(size * size);
  let seed = 21;
  for (let n = 4; n <= 256; n *= 2) {
    const field = Float32Array.from(
      { length: n * n },
      () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5
    );
    const at = (x, z) => field[(x % n) + n * (z % n)];
    const mix = THREE.MathUtils.lerp;
    for (let j = 0; j < size; j++)
      for (let i = 0; i < size; i++) {
        const x = (i * n) / size,
          z = (j * n) / size,
          u = Math.floor(x),
          v = Math.floor(z);
        const sx = THREE.MathUtils.smoothstep(x - u, 0, 1),
          sz = THREE.MathUtils.smoothstep(z - v, 0, 1);
        noise[j * size + i] +=
          mix(mix(at(u, v), at(u + 1, v), sx), mix(at(u, v + 1), at(u + 1, v + 1), sx), sz) /
          Math.pow(n / 4, 0.39);
      }
  }
  for (let i = 0; i < data.length; i++) data[i] = THREE.MathUtils.clamp(128 + noise[i] * 113, 0, 255);
  const map = new THREE.DataTexture(data, size, size, THREE.RedFormat);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

export function weatherSurfaces(root, id) {
  const map = strata();
  const seen = new Set();
  root.traverse((obj) => {
    const mat = obj.material;
    if (
      !obj.isMesh ||
      !mat?.isMeshStandardMaterial ||
      mat.transparent ||
      mat.roughness < 0.59 ||
      seen.has(mat) ||
      (mat.map && !mat.vertexColors) ||
      (Object.hasOwn(mat, 'onBeforeCompile') && !mat.map)
    )
      return;
    seen.add(mat);
    const bark = id === 'moc' && mat.color.getHex() === 0x5c3e26;
    const compile = mat.onBeforeCompile;
    const key = mat.customProgramCacheKey();
    mat.customProgramCacheKey = () => key + '-strata-' + bark;
    mat.strataTexture = map;
    mat.onBeforeCompile = function (shader, renderer) {
      compile.call(this, shader, renderer);
      shader.uniforms.strata = { value: map };
      shader.vertexShader =
        'varying vec3 surfacePos;\n' +
        shader.vertexShader.replace(
          '#include <project_vertex>',
          `
        #include <project_vertex>
        vec4 pointOnSurface=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          pointOnSurface=instanceMatrix*pointOnSurface;
        #endif
        surfacePos=(modelMatrix*pointOnSurface).xyz;
      `
        );
      shader.fragmentShader =
        'varying vec3 surfacePos;uniform sampler2D strata;\n' +
        shader.fragmentShader.replace(
          '#include <color_fragment>',
          `
        #include <color_fragment>
        vec3 sp=surfacePos;
        vec2 uvStone=sp.xz+vec2(.36,.82)*sp.y;
        float rough=texture2D(strata,uvStone*.17).r;
        float blotch=texture2D(strata,uvStone*.016).r;
        float vein=texture2D(strata,uvStone*.052+blotch*.18).r;
        float cracks=1.-smoothstep(.006,.047,abs(vein-.41));
        float layer=sin(sp.y*2.2+sp.x*.21+blotch*15.+rough*.88);
        ${
          bark
            ? `vec2 trunkUV=vec2(atan(sp.x,sp.z+350.)*3.183,sp.y*.007);
        vein=texture2D(strata,trunkUV+blotch*.072).r;
        layer=sin(vein*24.+rough*.7);
        cracks=smoothstep(.5,.95,vein);`
            : ''
        }
        diffuseColor.rgb *= max(.36,.47+rough*.52+blotch*.32+vein*.27+.09*layer-.16*cracks);
        diffuseColor.rgb += vec3(.035,.024,.009)*rough*blotch;
      `
        );
    };
  });
}
