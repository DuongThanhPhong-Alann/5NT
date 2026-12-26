import * as THREE from 'three';

// Render the soft spill around luminous windows and the festival lanterns
// in a single depth-tested pass. Emitters stay attached to their buildings.
export function lanterns(root, centres, market, gem, animated) {
  const position = [],
    tint = [],
    size = [],
    drift = [];
  const c = new THREE.Color();
  const put = (x, y, z, color, r, seed) => {
    position.push(x, y, z);
    tint.push(...c.setHex(color).toArray());
    size.push(r);
    drift.push(seed);
  };
  for (const [x, y, z, color, r] of centres) put(x, y, z, color, r, 0);
  const [x, z, y] = market;
  for (let i = 1; i <= 78; i++)
    put(x + Math.sin(i * 2.4) * 17, y + 3, z + 12 + Math.cos(i * 4.9) * 9, i % 3 ? gem : 0xffbf52, 2.86, i);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geo.setAttribute('tint', new THREE.Float32BufferAttribute(tint, 3));
  geo.setAttribute('diameter', new THREE.Float32BufferAttribute(size, 1));
  geo.setAttribute('drift', new THREE.Float32BufferAttribute(drift, 1));
  const clock = { value: 0 },
    festival = { value: 0 };
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { clock, festival },
    vertexShader: `
     attribute float diameter,drift;
     attribute vec3 tint;
     uniform float clock,festival;
     varying vec3 lightColor;
     varying float glow,core;
     void main(){
       vec3 p=position;
       float u=fract(clock*.053+drift*.618);
       float flicker=.83+.17*sin(p.x+clock*2.3+p.z);
       core=step(.5,drift);
       if(drift>.5){
         p.y+=u*23.;
         p.x+=sin(clock*.9+drift)*1.7;
         flicker*=festival*sin(3.14159*u);
       }
       vec4 view=modelViewMatrix*vec4(p,1.);
       lightColor=tint;
       glow=flicker*(1.-smoothstep(108.,404.,-view.z));
       gl_Position=projectionMatrix*view;
       gl_PointSize=clamp(790.*diameter/max(1.,-view.z),1.,174.);
     }`,
    fragmentShader: `
     varying vec3 lightColor;
     varying float glow,core;
     void main(){
       float d=length(gl_PointCoord-.5)*2.;
       float a=.46*pow(max(0.,1.-d),3.)+core*(1.-smoothstep(.06,.13,d));
       gl_FragColor=vec4(lightColor,glow*a);
       #include <colorspace_fragment>
     }`
  });
  const sparks = new THREE.Points(geo, mat);
  sparks.frustumCulled = false;
  root.add(sparks);
  const flame = new THREE.PointLight(0xffb35f, 60, 36, 1.8);
  flame.position.set(x, y + 6, z + 6);
  root.add(flame);
  animated.push({ type: 'lanterns', clock, festival, flame });
}
