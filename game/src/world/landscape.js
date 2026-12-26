import * as THREE from 'three';

// Cut the terrain at the villa stairwell. The floor and the steps are separate
// meshes, so they continue to render while the player descends below ground.
export function cutVillaStairwell(material, x, z, mouth=null) {
  const center = new THREE.Vector2(x - 8.1, z - 3.6);
  material.onBeforeCompile = shader => {
    shader.uniforms.stairCenter = { value: center };
    shader.uniforms.vaultDoor = { value: mouth?new THREE.Vector2(mouth.x,mouth.z-27):new THREE.Vector2(1e5,1e5) };
    shader.vertexShader = 'varying vec2 groundXZ;\n' + shader.vertexShader.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\n groundXZ = (modelMatrix * vec4(transformed, 1.0)).xz;'
    );
    shader.fragmentShader = 'varying vec2 groundXZ; uniform vec2 stairCenter, vaultDoor;\n' + shader.fragmentShader.replace(
      '#include <clipping_planes_fragment>',
      '#include <clipping_planes_fragment>\n if (all(lessThan(abs(groundXZ-stairCenter), vec2(1.9,4.2))) || all(lessThan(abs(groundXZ-vaultDoor),vec2(9.,27.)))) discard;'
    );
  };
}

// PlaneGeometry uses a diagonal from the bottom-left to the top-right of each cell.
// Sample the same two triangles the GPU sees so boots and foundations stay on the mesh.
export function terrainSampler(geometry, size, segments, nonUniform=false) {
  const pos = geometry.attributes.position;
  function coord(v) {
    if(!nonUniform) return THREE.MathUtils.clamp((v/size+.5)*segments,0,segments);
    let lo=0, hi=segments;
    while(hi-lo>1){
      const mid=(lo+hi)>>1;
      if(pos.getX(mid)>v) hi=mid; else lo=mid;
    }
    return lo+THREE.MathUtils.clamp((v-pos.getX(lo))/(pos.getX(hi)-pos.getX(lo)),0,1);
  }
  return (x,z) => {
    const u = coord(x), v = coord(z);
    const i = Math.min(segments-1, Math.floor(u)), j = Math.min(segments-1, Math.floor(v));
    const a = i + j*(segments+1), b = a + segments + 1;
    const dx = u-i, dz = v-j;
    const left = pos.getY(b), right = pos.getY(a+1);
    if (dx+dz <= 1) return pos.getY(a)*(1-dx-dz) + right*dx + left*dz;
    return pos.getY(b+1)*(dx+dz-1) + right*(1-dz) + left*(1-dx);
  };
}

// Seamless terrain grain with wind-carved sand, grass strokes and stone chips.
export function terrainGrain(biome) {
  const canvas = document.createElement('canvas');
  canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#e3e2de';
  ctx.fillRect(0,0,256,256);
  let seed = 79;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const grass=biome==='moc', sand=biome==='tho'||biome==='thuy';
  if (sand) {
    for (let i=0;i<32;i++) {
      ctx.strokeStyle=i%2?'#fff6e9':'#cbbdab';
      ctx.lineWidth=i%2?1.8:0.8;
      ctx.beginPath();
      for (let x=0;x<=256;x+=4) ctx.lineTo(x,i*8+Math.cos(x*Math.PI/64)*2.6);
      ctx.stroke();
    }
  }
  for (let i=0;i<3500;i++) {
    const x=rand()*256,y=rand()*256, length=rand()*6+1;
    ctx.fillStyle=rand()>0.45?'rgba(255,255,246,0.65)':'rgba(85,81,87,0.32)';
    ctx.beginPath();
    ctx.ellipse(x,y,grass?0.8:rand()*1.4,grass?length:length*0.44,grass?rand()-0.5:rand()*3,0,Math.PI*2);
    ctx.fill();
  }
  const tex=new THREE.CanvasTexture(canvas);
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  tex.repeat.set(188,188);
  tex.colorSpace=THREE.SRGBColorSpace;
  tex.anisotropy=2;
  return tex;
}

export function cragGeometry(radius, height, crater = 0) {
  const geo = new THREE.CylinderGeometry(crater,radius,height,36,16,true);
  const p=geo.attributes.position;
  const colors=[];
  const tint = new THREE.Color();
  for (let i=0; i<p.count; i++) {
    const f=p.getY(i)/height+0.5;
    const angle=Math.atan2(p.getZ(i),p.getX(i));
    const ledge=Math.cos(angle*8+f*2.1)*0.12+Math.sin(angle*17-f*4)*0.13+Math.cos(angle*6+f*12)*0.11;
    const fade= Math.sin(Math.PI*f);
    const r=crater*f + radius*(1-f)*(1+ledge*(1-f) - 0.22*fade);
    p.setXYZ(i,Math.cos(angle)*r,p.getY(i)+height*0.066*fade*Math.sin(angle*3+f*6),Math.sin(angle)*r);
    tint.setScalar(Math.max(0.27,0.84+ledge*1.75+f*0.36));
    if (!crater && f>0.73+ledge*0.17) tint.lerp(new THREE.Color(0xc0cded),0.72).multiplyScalar(3.7);
    if (crater && f>0.68) tint.lerp(new THREE.Color(9,0.68,0.09), Math.pow((f-0.68)/0.32,3));
    colors.push(tint.r,tint.g,tint.b);
  }
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  return geo;
}
// Walkable approach from the portal to the central village, following the sampled terrain.
export function buildApproach(root, biome, height) {
  const palette = {
    kim: [0x817b72,0xada59a,0xe3bd71,0x5e636b],
    moc: [0xc9b087,0xbda274,0xbfe886,0x356c42],
    thuy: [0xd8c299,0xebd8bb,0x6eced5,0x248c85],
    hoa: [0x593730,0x433138,0xf16a23,0x241e2c],
    tho: [0xd3ae75,0xd59053,0x72b487,0x72543c]
  }[biome];
  let seed = 329;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  const color=new THREE.Color();
  const points=[], colors=[];
  const oasis = biome==='tho';
  const center = z => oasis ? 0 : 1.8*Math.sin((z-12)*0.052);
  const count = oasis ? 9 : biome==='thuy' ? 64 : 118;
  for (let row=0;row<count;row++) {
    const z=29-row*1.55;
    const width=oasis ? 2.4 : 3.15+Math.cos(row*0.31)*0.22;
    for (let tile=0;tile<4;tile++) {
      const p = tile/2-1, q=p+0.49;
      color.setHex(palette[(row+tile)%2]).multiplyScalar(0.82+random()*0.25);
      for (const [a,b] of [[p,0],[q,0],[p,1],[p,1],[q,0],[q,1]]) {
        const wz=z-b*1.535, wx=center(wz)+a*width;
        points.push(wx,height(wx,wz)+0.035,wz);
        colors.push(color.r,color.g,color.b);
      }
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  const path=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.9}));
  path.receiveShadow=true;
  root.add(path);

  // Low borders made of clumps of blades, flower heads or mineral shards.
  const leafy=biome==='moc'||biome==='thuy'||oasis;
  const material=new THREE.MeshStandardMaterial({roughness:0.87,flatShading:true});
  const dummy=new THREE.Object3D();
  const countPlants=oasis ? 74 : leafy ? 398 : 165;
  const stems=new THREE.InstancedMesh(new THREE.OctahedronGeometry(1),material,countPlants*5);
  const heads=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1),material,countPlants);
  for(let i=0;i<countPlants;i++) {
    const z=24-random()*(oasis?10:biome==='thuy'?92:148);
    const x=center(z)+(i%2===0?-1:1)*(3.54+Math.pow(random(),2)*17);
    const y=height(x,z);
    const size=0.09+random()**2*(leafy ? 0.48 : 0.75);
    for (let j=0;j<5;j++) {
      const a=2.4*j;
      dummy.position.set(x+Math.cos(a)*0.19,y+size*0.47,z+Math.sin(a)*0.19);
      dummy.rotation.set(Math.sin(a)*0.78,0,-Math.cos(a)*0.78);
      dummy.scale.set(size*(leafy?0.22:0.51),size*(0.64+random()*0.48),size*0.29);
      dummy.updateMatrix();
      stems.setMatrixAt(i*5+j,dummy.matrix);
      color.setHex(palette[3]).multiplyScalar(0.85+random()*0.9);
      stems.setColorAt(i*5+j,color);
    }
    dummy.position.set(x,y+size*0.91,z);
    dummy.rotation.set(0,i,0.38);
    dummy.scale.set(size*0.36,size*(leafy?0.3:1.38),size*0.35);
    dummy.updateMatrix();
    heads.setMatrixAt(i,dummy.matrix);
    heads.setColorAt(i,color.setHex(i%3 ? palette[2] : 0xffdc9d));
  }
  root.add(stems,heads);
}
