import * as THREE from 'three';
import { compactDevice } from '../graphics/sceneTools.js';

/**
 * ITEM 16: LIVING ECOSYSTEM BUILDER (Animated Wildlife, Magical Creatures & Signature Flora!)
 * Lightweight, high-FPS procedural 3D fauna & magical wisps for Thánh Đô and ALL 5 Elemental Kingdoms.
 */

function createWingedBird(color = 0xffffff, wingColor = 0xe2e8f0, scale = 1.0) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.55 });
  const wingMat = new THREE.MeshStandardMaterial({ color: wingColor, roughness: 0.5, side: THREE.DoubleSide });
  const beakMat = new THREE.MeshStandardMaterial({ color: 0xe5a43a, roughness: 0.62 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), bodyMat);
  body.scale.set(0.19 * scale, 0.17 * scale, 0.42 * scale);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.145 * scale, 12, 10), bodyMat);
  head.position.z = 0.34 * scale;
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.065 * scale, 0.22 * scale, 6), beakMat);
  beak.rotation.x = Math.PI / 2;
  beak.position.z = 0.53 * scale;
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x18212a });
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.025 * scale, 6, 5), eyeMat);
    eye.position.set(side * 0.11 * scale, 0.025 * scale, 0.39 * scale);
    g.add(eye);
  }
  const wingL = new THREE.Mesh(new THREE.PlaneGeometry(0.85 * scale, 0.32 * scale), wingMat);
  wingL.position.set(-0.42 * scale, 0.04 * scale, 0);
  wingL.rotation.x = -Math.PI / 2;
  const wingR = new THREE.Mesh(new THREE.PlaneGeometry(0.85 * scale, 0.32 * scale), wingMat);
  wingR.position.set(0.42 * scale, 0.04 * scale, 0);
  wingR.rotation.x = -Math.PI / 2;
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.12 * scale, 0.35 * scale, 5), wingMat);
  tail.rotation.x = -Math.PI / 2;
  tail.position.z = -0.42 * scale;
  g.add(body, head, beak, tail, wingL, wingR);
  return { mesh: g, wingL, wingR };
}

function createMagicalSpirit(coreHex, haloHex, scale = 1.0) {
  const g = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.32 * scale, 1),
    new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: coreHex, emissiveIntensity: 1.65, roughness: 0.12 })
  );
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.55 * scale, 0.045 * scale, 6, 20),
    new THREE.MeshBasicMaterial({ color: haloHex, transparent: true, opacity: 0.85 })
  );
  const wL = new THREE.Mesh(
    new THREE.PlaneGeometry(0.55 * scale, 0.32 * scale),
    new THREE.MeshBasicMaterial({ color: haloHex, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
  );
  wL.position.set(-0.44 * scale, 0.08 * scale, 0);
  const wR = wL.clone();
  wR.position.x = 0.44 * scale;
  g.add(core, halo, wL, wR);
  return { mesh: g, halo, wingL: wL, wingR: wR };
}

function createQuadrupedAnimal(bodyCol, legCol, scale = 1.0, hasAntlers = false, hasHump = false) {
  const g = new THREE.Group();
  const bMat = new THREE.MeshStandardMaterial({ color: bodyCol, roughness: 0.78 });
  const lMat = new THREE.MeshStandardMaterial({ color: legCol, roughness: 0.82 });
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.75 * scale, 0.65 * scale, 1.45 * scale), bMat);
  torso.position.y = 0.92 * scale;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.24 * scale, 0.65 * scale, 7), bMat);
  neck.position.set(0, 1.32 * scale, 0.65 * scale);
  neck.rotation.x = 0.35;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.36 * scale, 0.32 * scale, 0.56 * scale), bMat);
  head.position.set(0, 1.62 * scale, 0.88 * scale);
  g.add(torso, neck, head);

  if (hasHump) {
    const hump = new THREE.Mesh(new THREE.SphereGeometry(0.42 * scale, 8, 8), bMat);
    hump.scale.set(0.85, 0.9, 1.15);
    hump.position.set(0, 1.38 * scale, 0);
    g.add(hump);
  }
  if (hasAntlers) {
    const antMat = new THREE.MeshStandardMaterial({ color: 0xe6d3a7, roughness: 0.6 });
    [-0.14, 0.14].forEach((ax) => {
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.03 * scale, 0.05 * scale, 0.55 * scale, 5), antMat);
      ant.position.set(ax * scale, 1.98 * scale, 0.82 * scale);
      ant.rotation.z = ax > 0 ? -0.42 : 0.42;
      g.add(ant);
    });
  }

  const legs = [];
  [[-0.24, 0.45], [0.24, 0.45], [-0.24, -0.45], [0.24, -0.45]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * scale, 0.07 * scale, 0.72 * scale, 6), lMat);
    leg.position.set(lx * scale, 0.36 * scale, lz * scale);
    g.add(leg);
    legs.push(leg);
  });
  return { mesh: g, legs };
}

function createKimAnimal(species, bodyColor, legColor, scale = 1, horned = false) {
  const animal = createQuadrupedAnimal(bodyColor, legColor, scale, horned, species === 'yak');
  const g = animal.mesh;
  const detail = hex => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.82 });
  const append = (geometry, material, x, y, z, sx = 1, sy = 1, sz = 1) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x * scale, y * scale, z * scale);
    mesh.scale.set(sx * scale, sy * scale, sz * scale);
    g.add(mesh);
    return mesh;
  };
  const tailMat = detail(bodyColor);
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.9 * scale, -0.58 * scale),
    new THREE.Vector3(0, 1.05 * scale, -0.94 * scale),
    new THREE.Vector3(0.08 * scale, 0.72 * scale, -1.27 * scale)
  ]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 8, 0.11 * scale, 6, false), tailMat));

  if (['yak','musk_ox','bear'].includes(species)) {
    const wool = detail(species === 'bear' ? bodyColor : 0x554638);
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI * 2 / 8;
      append(new THREE.SphereGeometry(1, 7, 6), wool, Math.cos(a) * 0.32, 0.87 + (i % 2) * 0.16, Math.sin(a) * 0.56, 0.27, 0.3, 0.31);
    }
  }
  if (['snow_hare','lynx','red_fox'].includes(species)) {
    for (const side of [-1,1]) {
      const ear = append(new THREE.SphereGeometry(1, 7, 6), tailMat, side * 0.13, 1.95, 0.96, 0.085, species === 'snow_hare' ? 0.32 : 0.22, 0.07);
      ear.rotation.z = side * -0.12;
    }
  }
  if (['wild_horse','mountain_lion'].includes(species)) {
    const mane = detail(species === 'wild_horse' ? 0x342b28 : 0xd6ad67);
    for (let i = 0; i < 5; i++) append(new THREE.SphereGeometry(1, 7, 6), mane, 0, 1.48 - i * 0.11, 0.54 + i * 0.13, 0.13, 0.16, 0.16);
  }
  if (['snow_leopard','red_fox','lynx'].includes(species)) {
    const spotMat = detail(species === 'red_fox' ? 0xd9a36a : 0x534b48);
    for (let i = 0; i < 8; i++) append(new THREE.SphereGeometry(1, 6, 5), spotMat,
      Math.sin(i * 1.7) * 0.34, 0.77 + (i % 3) * 0.19, -0.48 + i * 0.14, 0.08, 0.07, 0.08);
  }
  return animal;
}

function createStoneFigure(scale = 1, crystal = false, stoneHex = null, glowHex = 0x154b62) {
  const g = new THREE.Group();
  const stone = new THREE.MeshStandardMaterial({ color: stoneHex ?? (crystal ? 0x6baeb7 : 0x686b6c), roughness: 0.88, metalness: 0.16, emissive: crystal || stoneHex ? glowHex : 0x000000, emissiveIntensity: crystal || stoneHex ? 0.48 : 0 });
  const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.72 * scale, 1), stone);
  head.position.y = 3.1 * scale;
  const chest = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05 * scale, 1), stone);
  chest.scale.set(1.08, 1.18, 0.72);
  chest.position.y = 1.9 * scale;
  g.add(head, chest);
  const legs = [];
  for (const side of [-1,1]) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.35 * scale, 0.52 * scale, 1.9 * scale, 7), stone);
    arm.position.set(side * 1.2 * scale, 1.95 * scale, 0);
    arm.rotation.z = side * -0.16;
    g.add(arm);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.4 * scale, 0.52 * scale, 1.4 * scale, 7), stone);
    leg.position.set(side * 0.48 * scale, 0.72 * scale, 0);
    g.add(leg);
    legs.push(leg);
  }
  if (crystal) {
    for (let i = 0; i < 5; i++) {
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.34 * scale, 1), stone);
      shard.position.set(Math.sin(i * 2) * 0.8 * scale, (2 + (i % 3) * 0.45) * scale, Math.cos(i * 2) * 0.6 * scale);
      shard.scale.y = 1.7;
      g.add(shard);
    }
  }
  return { mesh: g, legs };
}

function createMountainDragon(scale = 1, hideHex = 0x485f69, bellyHex = 0x9b8869, wingHex = 0x69828a) {
  const g = new THREE.Group();
  const hide = new THREE.MeshStandardMaterial({ color: hideHex, roughness: 0.67, metalness: 0.22, emissive: hideHex, emissiveIntensity: 0.1 });
  const belly = new THREE.MeshStandardMaterial({ color: bellyHex, roughness: 0.77 });
  const membrane = new THREE.MeshStandardMaterial({ color: wingHex, roughness: 0.62, side: THREE.DoubleSide, transparent: true, opacity: 0.92, emissive: wingHex, emissiveIntensity: 0.1 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 9), hide);
  body.scale.set(0.82 * scale, 0.58 * scale, 1.62 * scale);
  body.position.y = 0.76 * scale;
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.68 * scale, 10, 8), belly);
  chest.scale.set(0.8, 0.45, 1.15);
  chest.position.set(0, 0.58 * scale, 0.6 * scale);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.25 * scale, 0.42 * scale, 1.15 * scale, 7), hide);
  neck.position.set(0, 1.1 * scale, 1.44 * scale);
  neck.rotation.x = -0.62;
  const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.48 * scale, 1), hide);
  head.position.set(0, 1.56 * scale, 1.95 * scale);
  const snout = new THREE.Mesh(new THREE.ConeGeometry(0.25 * scale, 0.7 * scale, 6), belly);
  snout.rotation.x = Math.PI / 2;
  snout.position.set(0, 1.42 * scale, 2.3 * scale);
  g.add(body, chest, neck, head, snout);
  const horns = [];
  for (const side of [-1,1]) {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.12 * scale, 0.66 * scale, 5), belly);
    horn.position.set(side * 0.3 * scale, 2.0 * scale, 1.82 * scale);
    horn.rotation.z = side * -0.36;
    g.add(horn);
    const wing = new THREE.Group();
    wing.position.set(side * 0.62 * scale, 1.0 * scale, 0.2 * scale);
    const sail = new THREE.Mesh(new THREE.PlaneGeometry(3.2 * scale, 2.25 * scale), membrane);
    sail.position.set(side * 1.42 * scale, 0.2 * scale, -0.25 * scale);
    sail.rotation.z = side * -0.27;
    wing.add(sail);
    for (let rib = 0; rib < 3; rib++) {
      const start = new THREE.Vector3(side * 0.18 * scale, 0.1 * scale, 0);
      const end = new THREE.Vector3(side * (0.65 + rib * 0.67) * scale, (0.48 - rib * 0.18) * scale, -0.14 * scale);
      const curve = new THREE.CatmullRomCurve3([start, end]);
      wing.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 5, 0.045 * scale, 4, false), belly));
    }
    g.add(wing);
    horns.push(wing);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * scale, 0.19 * scale, 0.72 * scale, 6), hide);
    leg.position.set(side * 0.52 * scale, 0.22 * scale, 0.75 * scale);
    g.add(leg);
  }
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.7 * scale, -1.25 * scale), new THREE.Vector3(0, 0.55 * scale, -2.1 * scale),
    new THREE.Vector3(0.2 * scale, 0.85 * scale, -2.8 * scale)
  ]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 12, 0.18 * scale, 7, false), hide));
  return { mesh: g, wings: horns };
}

function createFireFauna(species, bodyHex, legHex, scale = 1) {
  const animal = createQuadrupedAnimal(bodyHex,legHex,scale,['cinder_goat','ember_deer'].includes(species),species==='magma_yak');
  const g=animal.mesh;
  const spineHex=species==='purple_newt'?0xca55e9:species==='ash_fox'?0xff963e:0xff5a2d;
  const spineMat=new THREE.MeshStandardMaterial({color:spineHex,emissive:spineHex,emissiveIntensity:0.54,roughness:0.28});
  if(species==='basalt_tortoise'){
    const shell=new THREE.Mesh(new THREE.DodecahedronGeometry(0.72*scale,1),new THREE.MeshStandardMaterial({color:0x29272b,roughness:0.9,metalness:0.2}));
    shell.scale.set(1.1,0.76,1.2);shell.position.set(0,1.32*scale,-0.05*scale);g.add(shell);
  }else{
    for(let i=0;i<5;i++){
      const spike=new THREE.Mesh(new THREE.ConeGeometry(0.18*scale,0.58*scale,5),spineMat);
      spike.position.set(0,1.35*scale,(0.46-i*0.28)*scale);
      spike.rotation.x=-0.18;
      g.add(spike);
    }
  }
  const eyes=new THREE.MeshStandardMaterial({color:0xffb53d,emissive:0xff4a1f,emissiveIntensity:1.1});
  for(const side of [-1,1]){
    const eye=new THREE.Mesh(new THREE.SphereGeometry(0.07*scale,7,6),eyes);
    eye.position.set(side*0.15*scale,1.64*scale,1.13*scale);g.add(eye);
  }
  return animal;
}

function createFirePhoenix(color, wingColor, scale = 1) {
  const bird=createWingedBird(color,wingColor,scale);
  const tailMat=new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:0.3,roughness:0.45});
  for(let i=0;i<3;i++){
    const feather=new THREE.Mesh(new THREE.ConeGeometry(0.16*scale,0.95*scale,5),tailMat);
    feather.position.set((i-1)*0.2*scale,-0.05*scale,-0.78*scale);
    feather.rotation.x=-Math.PI/2;
    feather.rotation.z=(i-1)*-0.18;
    bird.mesh.add(feather);
  }
  return bird;
}

function createFireElemental(scale = 1, color = 0xff6536) {
  const g=new THREE.Group();
  const stone=new THREE.MeshStandardMaterial({color:0x342528,roughness:0.73,metalness:0.24});
  const magma=new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:1.15,roughness:0.18});
  const core=new THREE.Mesh(new THREE.IcosahedronGeometry(0.72*scale,1),stone);
  core.position.y=1.1*scale;core.scale.set(0.9,1.3,0.72);g.add(core);
  const head=new THREE.Mesh(new THREE.TetrahedronGeometry(0.47*scale,1),stone);
  head.position.y=2.15*scale;g.add(head);
  for(let i=0;i<7;i++){
    const crack=new THREE.Mesh(new THREE.OctahedronGeometry(0.18*scale,0),magma);
    const a=i*2.4;
    crack.position.set(Math.cos(a)*0.58*scale,(0.65+(i%3)*0.45)*scale,Math.sin(a)*0.48*scale);
    crack.scale.y=1.8;g.add(crack);
  }
  for(const side of [-1,1]){
    const arm=new THREE.Mesh(new THREE.CylinderGeometry(0.13*scale,0.2*scale,0.85*scale,6),stone);
    arm.position.set(side*0.78*scale,1.2*scale,0);arm.rotation.z=side*0.3;g.add(arm);
  }
  return {mesh:g};
}

function createAshCloud(scale = 1, color = 0x555158) {
  const group=new THREE.Group();
  const mat=new THREE.MeshStandardMaterial({color,transparent:true,opacity:0.48,roughness:1,depthWrite:false});
  for(let i=0;i<7;i++){
    const puff=new THREE.Mesh(new THREE.SphereGeometry(1,8,6),mat);
    puff.position.set(Math.sin(i*1.7)*0.72*scale,i*0.58*scale,Math.cos(i*1.2)*0.55*scale);
    puff.scale.set((0.7+(i%3)*0.2)*scale,(0.55+(i%2)*0.24)*scale,(0.72+(i%4)*0.12)*scale);
    group.add(puff);
  }
  return group;
}

function createMocHerbivore(species, bodyColor, legColor, scale = 1) {
  const antlered = species === 'deer' || species === 'antelope';
  const animal = createQuadrupedAnimal(bodyColor, legColor, scale, antlered, species === 'camel' || species === 'hyena');
  const g = animal.mesh;
  const detailMat = color => new THREE.MeshStandardMaterial({ color, roughness: 0.78 });
  const addSphere = (x, y, z, sx, sy, sz, material) => {
    const part = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 7), material);
    part.position.set(x * scale, y * scale, z * scale);
    part.scale.set(sx * scale, sy * scale, sz * scale);
    g.add(part);
    return part;
  };

  if (species === 'deer') {
    addSphere(0, 0.7, -0.72, 0.22, 0.2, 0.2, detailMat(0xe7d6b8));
  } else if (species === 'antelope') {
    const hornMat = detailMat(0x493827);
    for (const side of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.14 * scale, 1.83 * scale, 1.02 * scale),
        new THREE.Vector3(side * 0.23 * scale, 2.15 * scale, 1.0 * scale),
        new THREE.Vector3(side * 0.16 * scale, 2.5 * scale, 0.96 * scale)
      ]);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 7, 0.045 * scale, 5, false), hornMat));
    }
  } else if (species === 'rabbit') {
    const earMat = detailMat(bodyColor);
    for (const side of [-1, 1]) {
      const ear = addSphere(side * 0.12, 2.02, 0.96, 0.1, 0.34, 0.085, earMat);
      ear.rotation.z = side * -0.14;
    }
    addSphere(0, 0.88, -0.79, 0.18, 0.18, 0.18, detailMat(0xf3eee4));
  } else if (species === 'sheep') {
    const wool = detailMat(0xf1ead8);
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI * 2 / 10;
      addSphere(Math.cos(a) * 0.31, 1.0 + (i % 2) * 0.2, Math.sin(a) * 0.57, 0.28, 0.28, 0.29, wool);
    }
  } else if (species === 'mountain_goat') {
    const hornMat = detailMat(0xd8c49e);
    for (const side of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.14 * scale, 1.78 * scale, 0.98 * scale),
        new THREE.Vector3(side * 0.23 * scale, 2.08 * scale, 0.95 * scale),
        new THREE.Vector3(side * 0.38 * scale, 2.12 * scale, 0.91 * scale),
        new THREE.Vector3(side * 0.39 * scale, 1.91 * scale, 0.91 * scale)
      ]);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 8, 0.055 * scale, 5, false), hornMat));
    }
  } else if (species === 'horse') {
    const mane = detailMat(0x39291f);
    for (let i = 0; i < 5; i++) addSphere(0, 1.52 - i * 0.11, 0.55 + i * 0.14, 0.13, 0.17, 0.17, mane);
    addSphere(0, 1.18, -0.81, 0.13, 0.25, 0.13, mane);
  } else if (species === 'giraffe') {
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * scale, 0.27 * scale, 1.45 * scale, 7), detailMat(bodyColor));
    neck.position.set(0, 1.94 * scale, 0.65 * scale);
    neck.rotation.x = -0.12;
    g.add(neck);
    addSphere(0, 2.75, 1.15, 0.2, 0.2, 0.27, detailMat(bodyColor));
    const spotMat = detailMat(0x80552d);
    for (let i = 0; i < 9; i++) addSphere(Math.sin(i * 2.1) * 0.31, 0.78 + (i % 3) * 0.2, (i - 4) * 0.14, 0.1, 0.11, 0.09, spotMat);
  } else if (species === 'elephant') {
    const earMat = detailMat(bodyColor);
    addSphere(-0.46, 1.48, 0.82, 0.34, 0.48, 0.13, earMat);
    addSphere(0.46, 1.48, 0.82, 0.34, 0.48, 0.13, earMat);
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.55 * scale, 1.02 * scale),
      new THREE.Vector3(0, 1.25 * scale, 1.3 * scale),
      new THREE.Vector3(0, 0.8 * scale, 1.39 * scale),
      new THREE.Vector3(0.06 * scale, 0.68 * scale, 1.22 * scale)
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 10, 0.13 * scale, 7, false), detailMat(bodyColor)));
    const tuskMat = detailMat(0xe9ddc2);
    for (const side of [-1, 1]) {
      const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.075 * scale, 0.5 * scale, 6), tuskMat);
      tusk.position.set(side * 0.19 * scale, 1.25 * scale, 1.1 * scale);
      tusk.rotation.x = Math.PI * 0.42;
      g.add(tusk);
    }
  } else if (species === 'zebra') {
    const stripeMat = detailMat(0x272621);
    for (let i = 0; i < 6; i++) {
      const z = -0.48 + i * 0.19;
      for (const side of [-1, 1]) {
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.07 * scale, 0.62 * scale, 0.1 * scale), stripeMat);
        stripe.position.set(side * 0.39 * scale, 0.94 * scale, z * scale);
        stripe.rotation.y = (i % 2 ? 1 : -1) * 0.24;
        g.add(stripe);
      }
    }
    for (let i = 0; i < 4; i++) addSphere(0, 1.55 - i * 0.13, 0.5 + i * 0.12, 0.12, 0.13, 0.15, stripeMat);
  } else if (species === 'llama') {
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * scale, 0.24 * scale, 1.15 * scale, 7), detailMat(bodyColor));
    neck.position.set(0, 1.72 * scale, 0.66 * scale);
    neck.rotation.x = -0.18;
    g.add(neck);
    addSphere(0, 2.33, 1.04, 0.2, 0.2, 0.27, detailMat(bodyColor));
    for (const side of [-1, 1]) addSphere(side * 0.11, 2.6, 1.08, 0.055, 0.2, 0.06, detailMat(bodyColor));
    const fleece = detailMat(0xd9c7a4);
    for (let i = 0; i < 6; i++) addSphere(Math.cos(i) * 0.29, 1.07, Math.sin(i) * 0.5, 0.22, 0.22, 0.22, fleece);
  } else if (species === 'camel') {
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.17*scale,0.29*scale,0.92*scale,7),detailMat(bodyColor));
    neck.position.set(0,1.72*scale,0.7*scale);neck.rotation.x=-0.2;g.add(neck);
    addSphere(0,2.17,1.05,0.21,0.22,0.28,detailMat(bodyColor));
    addSphere(0,1.62,-0.05,0.32,0.42,0.34,detailMat(bodyColor));
    for(const side of [-1,1])addSphere(side*0.13,2.37,1.08,0.05,0.17,0.05,detailMat(bodyColor));
  } else if (species === 'rhinoceros') {
    const hornMat=detailMat(0xd4c5aa);
    for(const [z,y,h] of [[1.12,1.66,0.52],[0.88,1.76,0.28]]){
      const horn=new THREE.Mesh(new THREE.ConeGeometry(0.13*scale,h*scale,7),hornMat);
      horn.position.set(0,y*scale,z*scale);horn.rotation.x=Math.PI*0.42;g.add(horn);
    }
    addSphere(0,1.17,-0.12,0.49,0.58,0.55,detailMat(bodyColor));
  } else if (species === 'lion') {
    const mane=detailMat(0x98612f);
    for(let i=0;i<14;i++){
      const a=i*Math.PI*2/14;
      addSphere(Math.cos(a)*0.27,1.55+Math.sin(a)*0.22,0.82,0.2,0.24,0.2,mane);
    }
    const tailCurve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,0.95*scale,-0.62*scale),new THREE.Vector3(0,1.22*scale,-1.02*scale),new THREE.Vector3(0.12*scale,1.02*scale,-1.28*scale)]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(tailCurve,10,0.075*scale,6,false),detailMat(0x9b6c37)));
    addSphere(0.12,1.02,-1.28,0.14,0.2,0.16,detailMat(0x4c3425));
  } else if (species === 'leopard' || species === 'hyena') {
    const spotMat=detailMat(species==='leopard'?0x29251f:0x49372a);
    for(let i=0;i<16;i++)addSphere(Math.sin(i*1.71)*0.34,0.77+(i%4)*0.17,-0.56+(i%8)*0.15,0.075,0.065,0.075,spotMat);
    const tailCurve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,0.9*scale,-0.58*scale),new THREE.Vector3(0.08*scale,0.65*scale,-0.98*scale),new THREE.Vector3(0.16*scale,0.82*scale,-1.25*scale)]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(tailCurve,9,0.075*scale,6,false),detailMat(bodyColor)));
  } else if (species === 'desert_fox') {
    const earMat=detailMat(0xb05f37);
    for(const side of [-1,1]){
      const ear=addSphere(side*0.13,2.08,0.94,0.12,0.38,0.1,earMat);ear.rotation.z=side*-0.13;
    }
    addSphere(0,0.95,-0.92,0.25,0.28,0.45,detailMat(0xe2c48f));
    addSphere(0,0.88,-1.22,0.22,0.2,0.22,detailMat(0xf1e1bf));
  } else if (species === 'meerkat') {
    const upright=detailMat(bodyColor);
    addSphere(0,1.65,0.74,0.26,0.52,0.25,upright);
    addSphere(0,2.24,0.88,0.2,0.2,0.2,upright);
    for(const side of [-1,1]){
      const arm=new THREE.Mesh(new THREE.CylinderGeometry(0.055*scale,0.075*scale,0.58*scale,6),detailMat(legColor));
      arm.position.set(side*0.24*scale,1.74*scale,0.84*scale);arm.rotation.z=side*0.22;g.add(arm);
    }
  } else if (species === 'desert_tortoise') {
    const shell=addSphere(0,1.3,0,0.62,0.47,0.76,detailMat(0x72603e));
    shell.rotation.x=0.03;
    const plates=detailMat(0x9b8353);
    for(let i=0;i<7;i++)addSphere(Math.sin(i*2.2)*0.31,1.5+(i%2)*0.04,Math.cos(i*1.8)*0.45,0.16,0.12,0.18,plates);
    addSphere(0,1.18,0.78,0.25,0.2,0.3,detailMat(bodyColor));
  }
  return animal;
}

function createPollinator(color, scale = 1) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.52 });
  const wingMat = new THREE.MeshStandardMaterial({ color: 0xd8f3ff, transparent: true, opacity: 0.72, side: THREE.DoubleSide, roughness: 0.2 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.12 * scale, 8, 6), bodyMat);
  body.scale.z = 1.8;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.075 * scale, 7, 6), bodyMat);
  head.position.z = 0.19 * scale;
  const wingL = new THREE.Group();
  const wingR = new THREE.Group();
  const shape = new THREE.Mesh(new THREE.SphereGeometry(0.2 * scale, 8, 6), wingMat);
  shape.scale.set(1.25, 0.48, 0.13);
  wingL.position.set(-0.12 * scale, 0.1 * scale, 0);
  wingR.position.set(0.12 * scale, 0.1 * scale, 0);
  wingL.add(shape);
  wingR.add(shape.clone());
  g.add(body, head, wingL, wingR);
  return { mesh: g, wingL, wingR };
}

function createReefFish(color) {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.32, metalness: 0.08 });
  const finMat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.12, roughness: 0.42, side: THREE.DoubleSide });
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), mat);
  body.scale.set(0.39, 0.5, 0.82);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.66, 4), finMat);
  tail.rotation.x = -Math.PI / 2;
  tail.position.z = -0.95;
  const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.55, 4), finMat);
  dorsal.position.set(0, 0.46, -0.03);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x101827 });
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), eyeMat);
    eye.position.set(side * 0.32, 0.12, 0.48);
    group.add(eye);
  }
  group.add(body, tail, dorsal);
  return group;
}

function createCrab(color) {
  const group = new THREE.Group();
  const shellMat = new THREE.MeshStandardMaterial({ color, roughness: 0.54 });
  const jointMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.73), roughness: 0.68 });
  const shell = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), shellMat);
  shell.scale.set(0.72, 0.31, 0.53);
  shell.position.y = 0.52;
  group.add(shell);
  const legs = [];
  const legGeo = new THREE.CylinderGeometry(0.055, 0.04, 0.56, 6);
  for (const side of [-1, 1]) {
    const eyeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.22, 6), jointMat);
    eyeStem.position.set(side * 0.31, 0.84, 0.29);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), shellMat);
    eye.position.set(side * 0.31, 0.98, 0.3);
    group.add(eyeStem, eye);
    for (let i = 0; i < 4; i++) {
      const leg = new THREE.Mesh(legGeo, jointMat);
      leg.position.set(side * (0.42 + (i % 2) * 0.08), 0.34, (i - 1.5) * 0.2);
      leg.rotation.z = side * (0.6 + (i % 2) * 0.17);
      leg.rotation.x = (i - 1.5) * 0.16;
      legs.push(leg);
      group.add(leg);
    }
    const claw = new THREE.Mesh(new THREE.SphereGeometry(0.17, 9, 7), shellMat);
    claw.position.set(side * 0.8, 0.5, 0.38);
    group.add(claw);
  }
  return { mesh: group, legs };
}

function createOctopus(color) {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.46, metalness: 0.04 });
  const mantle = new THREE.Mesh(new THREE.SphereGeometry(0.76, 18, 14), mat);
  mantle.scale.set(0.78, 1.06, 0.82);
  mantle.position.y = 1.0;
  group.add(mantle);
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x111827 });
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), eyeMat);
    eye.position.set(side * 0.36, 0.94, 0.63);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), pupilMat);
    pupil.position.set(side * 0.36, 0.94, 0.75);
    group.add(eye, pupil);
  }
  const tentacles = [];
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const reach = 1.15 + (i % 3) * 0.2;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(angle) * 0.24, 0.54, Math.sin(angle) * 0.24),
      new THREE.Vector3(Math.cos(angle) * 0.66, 0.24, Math.sin(angle) * 0.66),
      new THREE.Vector3(Math.cos(angle) * reach, 0.11 + (i % 2) * 0.08, Math.sin(angle) * reach)
    ]);
    const tentacle = new THREE.Mesh(new THREE.TubeGeometry(curve, 9, 0.105 - (i % 2) * 0.015, 6, false), mat);
    tentacle.rotation.y = angle * 0.06;
    tentacles.push(tentacle);
    group.add(tentacle);
  }
  return { mesh: group, tentacles };
}

function createShrimp(color) {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.48 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), mat);
  body.scale.set(0.24, 0.27, 0.88);
  body.position.y = 0.42;
  group.add(body);
  for (let i = 0; i < 5; i++) {
    const segment = new THREE.Mesh(new THREE.SphereGeometry(0.21, 9, 7), mat);
    segment.scale.set(0.9, 0.84, 0.72);
    segment.position.set(0, 0.43 - i * 0.035, -0.24 - i * 0.23);
    group.add(segment);
  }
  const antennaMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.55 });
  for (const side of [-1, 1]) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.09, 0.55, 0.64),
      new THREE.Vector3(side * 0.21, 0.83, 0.98),
      new THREE.Vector3(side * 0.36, 0.98, 1.18)
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 7, 0.022, 5, false), antennaMat));
  }
  return group;
}

function createJellyfish(color) {
  const group = new THREE.Group();
  const bellMat = new THREE.MeshPhysicalMaterial({ color, emissive: color, emissiveIntensity: 0.22, roughness: 0.2, transparent: true, opacity: 0.82, side: THREE.DoubleSide });
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.72, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), bellMat);
  bell.scale.set(1.1, 0.78, 1.1);
  bell.position.y = 0.38;
  group.add(bell);
  const tendrils = [];
  const tendrilMat = new THREE.MeshStandardMaterial({ color: 0xdafaff, emissive: color, emissiveIntensity: 0.24, roughness: 0.32 });
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 0.19;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x, 0.08, 0),
      new THREE.Vector3(x * 0.88, -0.45, 0.07 * (i % 2 ? 1 : -1)),
      new THREE.Vector3(x * 1.2, -1.05 - (i % 3) * 0.18, 0)
    ]);
    const tentacle = new THREE.Mesh(new THREE.TubeGeometry(curve, 9, 0.035, 5, false), tendrilMat);
    tendrils.push(tentacle);
    group.add(tentacle);
  }
  return { mesh: group, tendrils };
}

/**
 * Builds the living Capital Ecosystem:
 * - Soaring Golden-White Doves circling the Plaza & Palace Spires
 * - Glowing Sakura Butterflies / Spirit Fireflies across Plaza, Hero Villa & Sakura Park
 * - Swimming Colorful Koi Fish inside the Inner Canal & Central Fountain
 */
export function buildCapitalEcosystem({ lowDetail = false } = {}) {
  const group = new THREE.Group();
  const creatures = [];

  // 1. 18 Soaring White & Gold Doves circling overhead
  for (let i = 0; i < (lowDetail ? 6 : 18); i++) {
    const b = createWingedBird(0xfdfbf7, i % 3 === 0 ? 0xf5d78e : 0xe2e8f0, 0.95 + (i % 3) * 0.18);
    const center = i < 10 ? { x: 0, z: -30 } : i < 14 ? { x: 285, z: 285 } : { x: -250, z: 0 };
    group.add(b.mesh);
    creatures.push({
      kind: 'bird',
      ...b,
      cx: center.x,
      cz: center.z,
      radius: 22 + (i % 6) * 14,
      baseY: 16 + (i % 5) * 5.5,
      speed: (i % 2 === 0 ? 1 : -1) * (0.28 + (i % 4) * 0.06),
      phase: i * 0.9
    });
  }

  // 2. 20 Magical Butterflies & Luminescent Light Sprites in Plaza, Sakura Park & Villa Garden
  const spriteColors = [0xffa8d8, 0xffe078, 0x7dd3fc, 0x86efac];
  for (let i = 0; i < (lowDetail ? 8 : 20); i++) {
    const col = spriteColors[i % spriteColors.length];
    const sp = createMagicalSpirit(col, col, 0.52);
    const zone = i < 8 ? { x: 0, z: 10, r: 24 } : i < 14 ? { x: 285, z: 285, r: 42 } : { x: 78, z: -26, r: 16 };
    group.add(sp.mesh);
    creatures.push({
      kind: 'spirit',
      ...sp,
      cx: zone.x,
      cz: zone.z,
      radius: 5 + (i % 5) * (zone.r * 0.2),
      baseY: 2.2 + (i % 4) * 0.85,
      speed: (i % 2 === 0 ? 1 : -1) * (0.45 + (i % 3) * 0.14),
      phase: i * 1.3
    });
  }

  // 3. 16 Colorful Koi Fish swimming gently in the Inner Imperial Canal (R = 50m)!
  const koiColors = [0xff6b35, 0xfef08a, 0xffffff, 0xef4444];
  for (let i = 0; i < 16; i++) {
    const koi = new THREE.Mesh(
      new THREE.ConeGeometry(0.16, 0.72, 6),
      new THREE.MeshStandardMaterial({ color: koiColors[i % koiColors.length], roughness: 0.35 })
    );
    koi.rotation.x = Math.PI / 2;
    group.add(koi);
    creatures.push({
      kind: 'koi',
      mesh: koi,
      cx: 0,
      cz: 0,
      radius: 47.5 + (i % 4) * 1.5,
      baseY: -0.42,
      speed: (i % 2 === 0 ? 1 : -1) * (0.06 + (i % 3) * 0.02),
      phase: (i / 16) * Math.PI * 2
    });
  }

  return { group, creatures };
}

/**
 * Builds Signature Wildlife, Magical Creatures & Elemental Flora for EACH of the 5 Kingdoms!
 */
export function buildKingdomEcosystem(kingdomId, getHeight) {
  const group = new THREE.Group();
  const creatures = [];

  if (kingdomId === 'kim') {
    const herbivores = [
      { species: 'mountain_goat', body: 0xd2c9b3, legs: 0x51483c, scale: 0.95, horned: true, x: -1450, z: 880 },
      { species: 'yak', body: 0x5b4635, legs: 0x382d25, scale: 1.24, x: -1200, z: -1900 },
      { species: 'ibex', body: 0x957653, legs: 0x504032, scale: 0.9, horned: true, x: -1770, z: -820 },
      { species: 'red_deer', body: 0x98623f, legs: 0x573a29, scale: 0.98, horned: true, x: -1000, z: 150 },
      { species: 'wild_horse', body: 0x966348, legs: 0x4a362d, scale: 1.12, x: -200, z: 500 },
      { species: 'bighorn_sheep', body: 0xd0c8b6, legs: 0x52483d, scale: 0.97, horned: true, x: -1580, z: 1100 },
      { species: 'snow_hare', body: 0xe3e2d9, legs: 0x928b81, scale: 0.62, x: 1280, z: -1120 },
      { species: 'marmot', body: 0x9b7656, legs: 0x5b4432, scale: 0.62, x: -1750, z: 1220 },
      { species: 'musk_ox', body: 0x50463c, legs: 0x362d27, scale: 1.18, x: 1530, z: 1610 },
      { species: 'alpine_llama', body: 0xc8b28d, legs: 0x604b38, scale: 0.94, x: 1480, z: 1320 }
    ];
    const predators = [
      { species: 'snow_leopard', body: 0xd1c6ad, legs: 0x534a40, scale: 0.96, x: 1420, z: -810 },
      { species: 'gray_wolf', body: 0x777d7e, legs: 0x41474a, scale: 1.04, x: -700, z: -1200 },
      { species: 'red_fox', body: 0xb86836, legs: 0x51372b, scale: 0.74, x: 1740, z: -900 },
      { species: 'lynx', body: 0xb69c7d, legs: 0x5c4d3d, scale: 0.82, x: -1680, z: 760 },
      { species: 'mountain_lion', body: 0xc49254, legs: 0x61492e, scale: 1.07, x: -500, z: 1350 },
      { species: 'himalayan_bear', body: 0x302b29, legs: 0x211f1e, scale: 1.28, x: 1760, z: 1700 }
    ];
    const animalsPerSpecies = compactDevice ? 1 : 2;
    for (const [set, isPredator] of [[herbivores,false],[predators,true]]) {
      set.forEach((profile, speciesIndex) => {
        for (let i = 0; i < animalsPerSpecies; i++) {
          const animal = createKimAnimal(profile.species,profile.body,profile.legs,profile.scale*(i?0.92:1),!!profile.horned);
          group.add(animal.mesh);
          creatures.push({ kind:'walker', ...animal, cx:profile.x+(i?90:-70), cz:profile.z+(i?55:-45),
            radius:(isPredator?65:45)+(speciesIndex%4)*16, speed:isPredator?0.19:0.13+(speciesIndex%3)*0.025,
            phase:speciesIndex*1.47+i*2.1 });
        }
      });
    }

    const birdCount = compactDevice ? 12 : 26;
    const birdLooks = [
      [0x4b5260,0xe6edf2],[0xb96d42,0xefc86e],[0x447f88,0x9eddd9],[0x795784,0xe9c8ea],
      [0xe5e3d9,0x7194a1],[0x596f48,0xc9d394],[0x315276,0x77bce1]
    ];
    const flightZones = [[-300,-1700],[1300,-1000],[0,350],[-1550,1000],[1500,1500]];
    for (let i = 0; i < birdCount; i++) {
      const look = birdLooks[i%birdLooks.length], zone = flightZones[i%flightZones.length];
      const bird = createWingedBird(look[0],look[1],i%5===0?1.5:0.88+(i%4)*0.12);
      group.add(bird.mesh);
      creatures.push({ kind:'bird', ...bird, cx:zone[0], cz:zone[1], radius:150+(i%5)*52,
        baseY:95+(i%5)*30, groundOffset:true, speed:(i%2?-1:1)*(0.19+(i%4)*0.03), phase:i*1.19 });
    }

    // Mountain dragons circle the palace while stone folk and crystal sentinels roam below.
    const dragonCount = compactDevice ? 1 : 3;
    for (let i = 0; i < dragonCount; i++) {
      const dragon = createMountainDragon(3.3+(i%2)*0.55);
      group.add(dragon.mesh);
      creatures.push({ kind:'dragon', ...dragon, cx:-40+i*130, cz:-1580, radius:580+i*82,
        baseY:210+i*36, groundOffset:true, speed:(i%2?-1:1)*(0.12+i*0.018), phase:i*2.3 });
    }
    const stonePeople = compactDevice ? 2 : 4;
    for (let i = 0; i < stonePeople; i++) {
      const person = createStoneFigure(2.1+(i%2)*0.35,false);
      group.add(person.mesh);
      creatures.push({ kind:'walker', ...person, cx:-1480+(i%2)*190, cz:820+Math.floor(i/2)*230,
        radius:26+i*8, speed:0.075, phase:i*1.3 });
    }
    const giants = compactDevice ? 1 : 2;
    for (let i = 0; i < giants; i++) {
      const giant = createStoneFigure(6.8,false);
      group.add(giant.mesh);
      creatures.push({ kind:'walker', ...giant, cx:1450+i*230, cz:1480+i*170,
        radius:45, speed:0.055, phase:i*2.4 });
    }
    const crystalGuardians = compactDevice ? 5 : 12;
    for (let i = 0; i < crystalGuardians; i++) {
      const spirit = createMagicalSpirit([0x4b91e2,0x42b77a,0x9a72d5,0x55c9cb][i%4],[0xa9e8f1,0x9ce7c2,0xd9b7ff,0xb6f5f0][i%4],0.8+(i%3)*0.16);
      group.add(spirit.mesh);
      const x = 1220+(i%4)*112, z = -1130+Math.floor(i/4)*105;
      creatures.push({ kind:'spirit', ...spirit, cx:x, cz:z, radius:18+(i%4)*5, baseY:8+(i%3)*3,
        speed:0.36+(i%3)*0.1, phase:i*1.2, groundOffset:true });
    }
  } else if (kingdomId === 'moc') {
    // Ten distinct grazing species roam the forest clearings, flower meadow and orchard edges.
    const herbivores = [
      { species: 'deer', body: 0xa36b3e, legs: 0x5c3a21, scale: 1.02, x: -1420, z: -1420 },
      { species: 'antelope', body: 0xb88b58, legs: 0x67462d, scale: 0.95, x: 1120, z: -1370 },
      { species: 'rabbit', body: 0xcdbba5, legs: 0x8e7865, scale: 0.58, x: 1280, z: -1030 },
      { species: 'sheep', body: 0x5b4937, legs: 0x47362b, scale: 0.9, x: -350, z: -500 },
      { species: 'mountain_goat', body: 0xe3ddd0, legs: 0x55473a, scale: 0.91, x: -850, z: -1150 },
      { species: 'horse', body: 0x8f5034, legs: 0x493025, scale: 1.12, x: 1480, z: -850 },
      { species: 'giraffe', body: 0xe0b76b, legs: 0x78502d, scale: 1.05, x: 1650, z: -1460 },
      { species: 'elephant', body: 0x858b83, legs: 0x5c625d, scale: 1.18, x: 1450, z: 1150 },
      { species: 'zebra', body: 0xe8e2d4, legs: 0x34322f, scale: 1.03, x: 1780, z: -1190 },
      { species: 'llama', body: 0xc9a878, legs: 0x6a5037, scale: 0.96, x: -1180, z: -1740 }
    ];
    const animalsPerSpecies = compactDevice ? 1 : 2;
    herbivores.forEach((profile, speciesIndex) => {
      for (let i = 0; i < animalsPerSpecies; i++) {
        const animal = createMocHerbivore(profile.species, profile.body, profile.legs, profile.scale * (i ? 0.92 : 1));
        group.add(animal.mesh);
        creatures.push({
          kind: 'walker', ...animal,
          cx: profile.x + (i ? 115 : -95), cz: profile.z + (i ? 70 : -55),
          radius: 44 + (speciesIndex % 4) * 18,
          speed: 0.12 + (speciesIndex % 3) * 0.025,
          phase: speciesIndex * 1.37 + i * 2.2
        });
      }
    });

    // Native birds pass over every district; pollinators gather around the 30 flower beds.
    const birdCount = compactDevice ? 10 : 22;
    const birdColors = [[0xf7f2df, 0x89b9c9], [0xb86e43, 0xf0cb7b], [0x527b54, 0xdce6be], [0x7d6b9c, 0xe4c6dc]];
    for (let i = 0; i < birdCount; i++) {
      const colors = birdColors[i % birdColors.length];
      const bird = createWingedBird(colors[0], colors[1], 0.85 + (i % 4) * 0.11);
      const centers = [[-1450, -1450], [-80, -280], [1320, -1250], [1450, 1450]];
      const center = centers[i % centers.length];
      group.add(bird.mesh);
      creatures.push({ kind: 'bird', ...bird, cx: center[0], cz: center[1], radius: 140 + (i % 5) * 48,
        baseY: 42 + (i % 5) * 13, speed: (i % 2 ? -1 : 1) * (0.2 + (i % 4) * 0.035), phase: i * 1.13 });
    }
    const pollinatorCount = compactDevice ? 14 : 32;
    const pollinatorColors = [0xf3c43a, 0xe89b37, 0xff82b0, 0x8c72d8, 0x55a9d1, 0x73b85a];
    for (let i = 0; i < pollinatorCount; i++) {
      const pollinator = createPollinator(pollinatorColors[i % pollinatorColors.length], 0.8 + (i % 3) * 0.16);
      group.add(pollinator.mesh);
      creatures.push({ kind: 'flutter', ...pollinator, cx: 1320 + Math.sin(i * 1.8) * 360,
        cz: -1250 + Math.cos(i * 1.4) * 430, radius: 18 + (i % 5) * 10,
        baseY: 1.8 + (i % 4) * 0.7, speed: 0.42 + (i % 4) * 0.08, phase: i * 1.67 });
    }

    // Small tree squirrels add life along the old forest paths.
    const squirrelCount = compactDevice ? 4 : 8;
    for (let i = 0; i < squirrelCount; i++) {
      const squirrelScale = 0.47;
      const squirrel = createQuadrupedAnimal(i % 2 ? 0xb96e3d : 0x8d4c2f, 0x4d3023, squirrelScale, false, false);
      const tailMat = new THREE.MeshStandardMaterial({ color: i % 2 ? 0xc17b49 : 0x9b5839, roughness: 0.8 });
      const tailCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.9 * squirrelScale, -0.5 * squirrelScale), new THREE.Vector3(0, 1.5 * squirrelScale, -0.9 * squirrelScale),
        new THREE.Vector3(0, 1.7 * squirrelScale, -1.25 * squirrelScale), new THREE.Vector3(0, 1.25 * squirrelScale, -1.45 * squirrelScale)
      ]);
      squirrel.mesh.add(new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 9, 0.16 * squirrelScale, 7, false), tailMat));
      group.add(squirrel.mesh);
      creatures.push({ kind: 'walker', ...squirrel, cx: -1500 + (i % 4) * 110,
        cz: -1500 + Math.floor(i / 4) * 145, radius: 32 + (i % 3) * 12, speed: 0.24, phase: i * 1.1 });
    }

    // Emerald leaf sprites accompany the animals, without replacing the real wildlife.
    for (let i = 0; i < 18; i++) {
      const sp = createMagicalSpirit(0x2ecc71, 0xa7f3d0, 0.72);
      group.add(sp.mesh);
      creatures.push({ kind: 'spirit', ...sp, cx: -1550 + Math.cos(i * 0.8) * 210, cz: -1500 + Math.sin(i * 0.8) * 220, radius: 26, baseY: 3.4, speed: 0.62, phase: i * 1.2, groundOffset: true });
    }
    // Signature Bioluminescent Giant Forest Mushrooms
    const capMat = new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.55, roughness: 0.45 });
    const stemMat = new THREE.MeshStandardMaterial({ color: 0xf4ecd8, roughness: 0.78 });
    for (let m = 0; m < 36; m++) {
      const a = (m / 36) * Math.PI * 2;
      const r = 110 + (m % 6) * 76;
      const mx = -1550 + Math.cos(a) * r;
      const mz = -1500 + Math.sin(a) * r;
      const my = getHeight(mx, mz);
      const mg = new THREE.Group();
      mg.position.set(mx, my, mz);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 2.2, 7), stemMat);
      stem.position.y = 1.1;
      const cap = new THREE.Mesh(new THREE.SphereGeometry(1.35, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), capMat);
      cap.position.y = 2.0;
      mg.add(stem, cap);
      group.add(mg);
    }
  } else if (kingdomId === 'thuy') {
    // Seabirds circle the island while real reef life fills the shallow and deep water.
    for (let i = 0; i < (compactDevice ? 9 : 18); i++) {
      const gull = createWingedBird(0xffffff, 0xbae6fd, 1.05);
      group.add(gull.mesh);
      creatures.push({ kind: 'bird', ...gull, cx: 0, cz: 40, radius: 32 + (i % 7) * 12, baseY: 21 + (i % 5) * 5, speed: (i % 2 ? -1 : 1) * (0.26 + (i % 4) * 0.035), phase: i * 1.1 });
    }
    const reefFish = [0xf59e0b, 0xf472b6, 0x38bdf8, 0x5eead4, 0xfef08a, 0x818cf8];
    const fishCount = compactDevice ? 18 : 34;
    for (let i = 0; i < fishCount; i++) {
      const cx = Math.sin(i * 1.73) * 260;
      const cz = -145 - (i * 47 % 440);
      const fish = createReefFish(reefFish[i % reefFish.length]);
      group.add(fish);
      creatures.push({ kind: 'marine', animal: 'fish', mesh: fish, cx, cz, radius: 8 + (i % 5) * 3, baseY: getHeight(cx, cz) + 9 + (i % 5) * 5, speed: (i % 2 ? -1 : 1) * (0.32 + (i % 4) * 0.06), phase: i * 1.73 });
    }

    const crabCount = compactDevice ? 8 : 16;
    for (let i = 0; i < crabCount; i++) {
      const cx = Math.sin(i * 2.2 + 0.5) * 325;
      const cz = -155 - (i * 53 % 480);
      const crab = createCrab(i % 2 ? 0xe97558 : 0xc64d68);
      group.add(crab.mesh);
      creatures.push({ kind: 'marine', animal: 'crab', mesh: crab.mesh, legs: crab.legs, cx, cz, radius: 3 + (i % 4) * 1.2, baseY: getHeight(cx, cz), speed: (i % 2 ? -1 : 1) * 0.12, phase: i * 1.4 });
    }

    const octopusCount = compactDevice ? 4 : 9;
    for (let i = 0; i < octopusCount; i++) {
      const cx = Math.cos(i * 2.4) * 285;
      const cz = -205 - (i * 71 % 420);
      const octopus = createOctopus(i % 2 ? 0xb875ac : 0x9b698f);
      group.add(octopus.mesh);
      creatures.push({ kind: 'marine', animal: 'octopus', mesh: octopus.mesh, tentacles: octopus.tentacles, cx, cz, radius: 6 + (i % 3) * 2, baseY: getHeight(cx, cz) + 0.1, speed: (i % 2 ? -1 : 1) * 0.09, phase: i * 1.2 });
    }

    const shrimpCount = compactDevice ? 9 : 18;
    for (let i = 0; i < shrimpCount; i++) {
      const cx = Math.cos(i * 1.89) * 230;
      const cz = -185 - (i * 59 % 405);
      const shrimp = createShrimp(i % 2 ? 0xf28b63 : 0xe79872);
      group.add(shrimp);
      creatures.push({ kind: 'marine', animal: 'shrimp', mesh: shrimp, cx, cz, radius: 5 + (i % 4) * 2, baseY: getHeight(cx, cz) + 0.4, speed: (i % 2 ? -1 : 1) * 0.17, phase: i * 1.6 });
    }

    const jellyCount = compactDevice ? 7 : 13;
    for (let i = 0; i < jellyCount; i++) {
      const cx = Math.sin(i * 2.8) * 275;
      const cz = -170 - (i * 43 % 455);
      const jelly = createJellyfish(i % 2 ? 0x7dd3fc : 0x67e8f9);
      group.add(jelly.mesh);
      creatures.push({ kind: 'marine', animal: 'jellyfish', mesh: jelly.mesh, tendrils: jelly.tendrils, cx, cz, radius: 12 + (i % 4) * 3, baseY: getHeight(cx, cz) + 18 + (i % 4) * 6, speed: (i % 2 ? -1 : 1) * 0.2, phase: i * 1.1 });
    }

    for (let i = 0; i < (compactDevice ? 8 : 14); i++) {
      const sp = createMagicalSpirit(0x38bdf8, 0xa5f3fc, 0.58);
      group.add(sp.mesh);
      creatures.push({ kind: 'spirit', ...sp, cx: (i - 7) * 34, cz: -140 - (i % 4) * 55, radius: 16, baseY: 7, speed: 0.3, phase: i * 1.1, groundOffset: true });
    }
  } else if (kingdomId === 'hoa') {
    const volcanoSites = [
      { x:0,z:-1550,height:900 },{ x:1620,z:-820,height:620 },{ x:-1580,z:-820,height:570 },
      { x:-1510,z:1280,height:540 },{ x:1530,z:1290,height:500 }
    ];
    const dragonSpecies = [
      { name:'Rồng Xích Diệm',hide:0x9b3324,belly:0xf08b47,wing:0xe74325 },
      { name:'Rồng Hắc Nham',hide:0x29252b,belly:0x6d4844,wing:0x4c3438 },
      { name:'Rồng Tử Viêm',hide:0x7136a0,belly:0xc17adc,wing:0x9d4ad2 },
      { name:'Rồng Bạch Diệm',hide:0xd4c4ad,belly:0xf3b977,wing:0xf1e0c7 },
      { name:'Phượng Long Hỏa Hoàng',hide:0xcf4a20,belly:0xffc14d,wing:0xff7836 }
    ];
    dragonSpecies.forEach((profile,i)=>{
      const dragon=createMountainDragon(2.8+(i%3)*0.3,profile.hide,profile.belly,profile.wing);
      const site=volcanoSites[i];
      group.add(dragon.mesh);
      creatures.push({kind:'dragon',species:profile.name,...dragon,cx:site.x,cz:site.z,radius:site.x===0?470:255,
        baseY:site.height*0.25+85,groundOffset:true,speed:(i%2?-1:1)*(0.13+i*0.015),phase:i*1.8});
    });

    const birds = [
      {name:'Phượng Hoàng Tro Đỏ',body:0xe94927,wing:0xffc146,phoenix:true},
      {name:'Ưng Than',body:0x382c2c,wing:0xe37034},
      {name:'Quạ Obsidian',body:0x252931,wing:0x76557a},
      {name:'Cú Khói Trắng',body:0xe3d7c7,wing:0x9d8580},
      {name:'Chim Hồng Tước Dung Nham',body:0xe78932,wing:0xffdc74}
    ];
    const birdsPerType=compactDevice?1:3;
    birds.forEach((profile,speciesIndex)=>{
      for(let i=0;i<birdsPerType;i++){
        const bird=profile.phoenix?createFirePhoenix(profile.body,profile.wing,1.12+i*0.09):createWingedBird(profile.body,profile.wing,0.9+i*0.12);
        const site=volcanoSites[(speciesIndex+i)%volcanoSites.length];
        group.add(bird.mesh);
        creatures.push({kind:'bird',species:profile.name,...bird,cx:site.x,cz:site.z,radius:185+i*42,
          baseY:72+speciesIndex*12,groundOffset:true,speed:(i%2?-1:1)*(0.24+speciesIndex*0.018),phase:speciesIndex*1.2+i*2.1});
      }
    });

    const beasts = [
      {name:'Cáo Tro',kind:'ash_fox',body:0xa65637,legs:0x3d2728,scale:0.78,x:-1880,z:530},
      {name:'Dê Sừng Than',kind:'cinder_goat',body:0x57453c,legs:0x261f20,scale:0.92,x:-1100,z:-1960},
      {name:'Thằn Lằn Hỏa Tinh',kind:'fire_lizard',body:0x6b3d49,legs:0x32252b,scale:0.72,x:1000,z:-780},
      {name:'Yak Magma',kind:'magma_yak',body:0x432f2c,legs:0x261e20,scale:1.2,x:1650,z:-700},
      {name:'Linh Miêu Lửa',kind:'fire_lynx',body:0xc26435,legs:0x452b28,scale:0.84,x:-1650,z:-760},
      {name:'Hươu Sừng Đỏ',kind:'ember_deer',body:0x91523e,legs:0x3f2928,scale:1.0,x:-900,z:400},
      {name:'Lợn Rừng Bazan',kind:'basalt_boar',body:0x3b3232,legs:0x252124,scale:1.06,x:900,z:500},
      {name:'Rùa Đá Núi Lửa',kind:'basalt_tortoise',body:0x514345,legs:0x31282a,scale:1.02,x:1950,z:1810},
      {name:'Kỳ Nhông Tử Viêm',kind:'purple_newt',body:0x874b98,legs:0x35253c,scale:0.66,x:-1510,z:1300},
      {name:'Ngựa Đồng Tro',kind:'ash_horse',body:0x8a6d5e,legs:0x352c2d,scale:1.12,x:1400,z:1780}
    ];
    const beastsPerType=compactDevice?1:2;
    beasts.forEach((profile,speciesIndex)=>{
      for(let i=0;i<beastsPerType;i++){
        const animal=createFireFauna(profile.kind,profile.body,profile.legs,profile.scale*(i?0.93:1));
        group.add(animal.mesh);
        creatures.push({kind:'walker',species:profile.name,...animal,cx:profile.x+(i?76:-56),cz:profile.z+(i?44:-36),
          radius:42+(speciesIndex%4)*14,speed:0.12+(speciesIndex%3)*0.025,phase:speciesIndex*1.47+i*2.1});
      }
    });

    // Eight hot-stone, ash and magma beings patrol the vents, caves and ash plateau.
    const mythicalNames=['Obsidian Sentinel','Magma Giant','Ash Wraith','Cinder Elemental','Lava Serpent','Basalt Colossus','Fire Salamander','Amethyst Flame Spirit'];
    for(let i=0;i<8;i++){
      const site=volcanoSites[i%volcanoSites.length];
      let entity,kind='walker';
      if(i===0||i===1||i===5){
        const size=i===1?5.2:i===5?6.1:2.5;
        entity=createStoneFigure(size,false,i===1?0x41302c:0x27282c,i===1?0xe94b2d:0xff6434);
      }else if(i===3){entity=createFireElemental(1.25,0xff7134);}
      else if(i===4){entity=createMountainDragon(1.55,0x472d34,0xc65838,0xb13e44);kind='dragon';}
      else if(i===6){entity=createFireFauna('purple_newt',0x643c70,0x302439,0.9);}
      else{
        entity=createMagicalSpirit(i===2?0x777377:0xb44be0,i===2?0xd5d0d5:0xe4b3ff,0.95+(i%2)*0.22);kind='spirit';
      }
      group.add(entity.mesh);
      creatures.push({kind,species:mythicalNames[i],...entity,cx:site.x+(i%2?135:-110),cz:site.z+(i%3)*80,
        radius:42+(i%4)*18,baseY:kind==='spirit'?18:site.height*0.08,speed:0.08+(i%3)*0.035,phase:i*1.9,groundOffset:true});
    }

    // Five rising ash pillars and drifting cinders mark the volcanic skyline.
    volcanoSites.forEach((site,i)=>{
      const plume=createAshCloud(1.4+(i%3)*0.24);
      group.add(plume);
      creatures.push({kind:'ash',mesh:plume,cx:site.x,cz:site.z,radius:24+i*7,
        baseY:getHeight(site.x,site.z)+site.height*0.24+45,speed:0.12+i*0.012,phase:i*1.5});
    });
    [[1420,2230],[1670,2340],[2340,1240]].forEach(([x,z],i)=>{
      const steam=createAshCloud(1.05,0xd8e3dc);
      group.add(steam);
      creatures.push({kind:'ash',mesh:steam,cx:x,cz:z,radius:5,baseY:getHeight(x,z)+22,speed:0.045,phase:i*1.8+0.6});
    });
    const cinderCount=compactDevice?14:32;
    for(let i=0;i<cinderCount;i++){
      const ember=new THREE.Mesh(new THREE.IcosahedronGeometry(0.55+(i%3)*0.16,0),new THREE.MeshBasicMaterial({color:i%4===0?0xffd05a:0xff6831,transparent:true,opacity:0.78}));
      group.add(ember);
      const site=volcanoSites[i%volcanoSites.length];
      creatures.push({kind:'ember',mesh:ember,cx:site.x,cz:site.z,radius:80+(i%6)*26,baseY:26+(i%5)*19,
        speed:0.26+(i%4)*0.06,phase:i*1.31,groundOffset:true});
    }
  } else if (kingdomId === 'tho') {
    // Terrasand's wildlife follows the river corridor, oases, canyon ledges and dry uplands.
    const earthFauna = [
      {name:'Voi Đồng Bằng',kind:'elephant',body:0x8b8473,legs:0x615e56,scale:1.42,x:-1430,z:-620},
      {name:'Tê Giác Đất Đỏ',kind:'rhinoceros',body:0x777064,legs:0x504d47,scale:1.22,x:-1120,z:-910},
      {name:'Lạc Đà Cồn Cát',kind:'camel',body:0xc69a61,legs:0x795331,scale:1.08,x:-1910,z:1450},
      {name:'Hươu Cao Cổ Đồng Vàng',kind:'giraffe',body:0xd9b75d,legs:0x755132,scale:1.12,x:-920,z:-470},
      {name:'Ngựa Vằn Đồng Bằng',kind:'zebra',body:0xe8dfc8,legs:0x312c29,scale:0.98,x:-1590,z:-360},
      {name:'Sư Tử Bờ Sông',kind:'lion',body:0xc08a49,legs:0x765132,scale:1.04,x:-780,z:-220},
      {name:'Báo Hoa Mai Đá Đỏ',kind:'leopard',body:0xd2a16c,legs:0x5a4030,scale:0.9,x:1120,z:980},
      {name:'Linh Cẩu Hẻm Núi',kind:'hyena',body:0x887451,legs:0x4e4435,scale:0.9,x:1750,z:700},
      {name:'Cáo Sa Mạc Tai Lớn',kind:'desert_fox',body:0xc8804b,legs:0x69462e,scale:0.72,x:-2190,z:1120},
      {name:'Meerkat Cồn Đỏ',kind:'meerkat',body:0xb88958,legs:0x5f4733,scale:0.7,x:-1740,z:1820},
      {name:'Dê Núi Vách Đá',kind:'mountain_goat',body:0xd7cbb0,legs:0x5b5041,scale:0.9,x:1320,z:1080},
      {name:'Cừu Núi Cao Nguyên',kind:'sheep',body:0xc7bca5,legs:0x55483a,scale:0.92,x:1850,z:-1120},
      {name:'Rùa Sa Mạc',kind:'desert_tortoise',body:0x8b8054,legs:0x665a3d,scale:0.82,x:-2280,z:900}
    ];
    const animalsPerSpecies=compactDevice?1:2;
    earthFauna.forEach((profile,speciesIndex)=>{
      for(let i=0;i<animalsPerSpecies;i++){
        const animal=createMocHerbivore(profile.kind,profile.body,profile.legs,profile.scale*(i?0.92:1));
        group.add(animal.mesh);
        creatures.push({kind:'walker',species:profile.name,...animal,cx:profile.x+(i?38:-34),cz:profile.z+(i?26:-22),
          radius:28+(speciesIndex%4)*11,speed:0.1+(speciesIndex%3)*0.022,phase:speciesIndex*1.47+i*1.9});
      }
    });
    const earthBirds=[
      {name:'Đại Bàng Sa Thạch',body:0x8a6745,wing:0x513d2e,x:1420,z:980},
      {name:'Kền Kền Cao Nguyên',body:0x6f5c4a,wing:0x332c27,x:-1770,z:1420}
    ];
    earthBirds.forEach((profile,speciesIndex)=>{
      for(let i=0;i<(compactDevice?2:4);i++){
        const bird=createWingedBird(profile.body,profile.wing,1.45+(i%2)*0.18);
        group.add(bird.mesh);
        creatures.push({kind:'bird',species:profile.name,...bird,cx:profile.x,cz:profile.z,radius:120+i*38,
          baseY:88+speciesIndex*32,groundOffset:true,speed:(i%2?-1:1)*(0.18+speciesIndex*0.035),phase:speciesIndex*1.6+i*1.2});
      }
    });
    for (let i=0;i<(compactDevice?8:14);i++) {
      const spirit=createMagicalSpirit(0xc89250,0x65a782,0.72);
      const cx=-1780+(i%4)*95,cz=1380+Math.floor(i/4)*110;
      group.add(spirit.mesh);
      creatures.push({kind:'spirit',...spirit,cx,cz,radius:22,baseY:5,speed:0.23,phase:i*1.1,groundOffset:true});
    }
    const sandstormSites=[[-2080,1480],[-1610,1970],[-2300,950],[-1850,1120],[-1300,1710]];
    sandstormSites.slice(0,compactDevice?3:5).forEach(([cx,cz],i)=>{
      const dust=createAshCloud(3.0+(i%2)*0.5,0xb88955);
      group.add(dust);
      creatures.push({kind:'ash',species:'Cột Bão Cát',mesh:dust,cx,cz,radius:26+i*7,
        baseY:getHeight(cx,cz)+36,speed:0.075+i*0.012,phase:i*1.57});
    });
    const cactusMat=new THREE.MeshStandardMaterial({color:0x548b4c,roughness:0.85});
    for(let c=0;c<(compactDevice?70:150);c++){
      const inDesert=c%5!==0,centerX=inDesert?-1750:-1450,centerZ=inDesert?1450:-600;
      const a=rand()*Math.PI*2,r=100+rand()*(inDesert?900:650),cx=centerX+Math.cos(a)*r,cz=centerZ+Math.sin(a)*r,cy=getHeight(cx,cz);
      const cg=new THREE.Group();cg.position.set(cx,cy,cz);cg.rotation.y=rand()*Math.PI;
      const s=0.7+rand()*1.5;
      const trunk=new THREE.Mesh(new THREE.CylinderGeometry(0.32*s,0.42*s,3.2*s,7),cactusMat);trunk.position.y=1.6*s;
      const armL=new THREE.Mesh(new THREE.CylinderGeometry(0.2*s,0.24*s,1.25*s,6),cactusMat);armL.position.set(-0.58*s,2*s,0);armL.rotation.z=0.65;
      const armR=new THREE.Mesh(new THREE.CylinderGeometry(0.19*s,0.23*s,1.1*s,6),cactusMat);armR.position.set(0.55*s,1.7*s,0);armR.rotation.z=-0.65;
      cg.add(trunk,armL,armR);
      if(c%3===0){const flower=new THREE.Mesh(new THREE.SphereGeometry(0.22*s,8,6),new THREE.MeshStandardMaterial({color:0xe9bd70,emissive:0x7c4720,emissiveIntensity:0.24}));flower.position.set(0,3.35*s,0);cg.add(flower);}
      group.add(cg);
    }
  }

  return { group, creatures };
}

/**
 * Shared fast animation loop for all ecosystem birds, magical spirits, koi fish & grazing wildlife!
 */
export function updateEcosystemCreatures(creatures, t, dt, getHeight = null) {
  if (!creatures) return;
  for (let i = 0; i < creatures.length; i++) {
    const c = creatures[i];
    const a = c.phase + t * c.speed;
    const x = c.cx + Math.cos(a) * c.radius;
    const z = c.cz + Math.sin(a) * c.radius;
    const dir = c.speed >= 0 ? 1 : -1;
    const yaw = Math.atan2(-Math.sin(a) * dir, Math.cos(a) * dir);

    if (c.kind === 'bird') {
      const ground = c.groundOffset && getHeight ? getHeight(x,z) : 0;
      const y = ground + c.baseY + Math.sin(t * 1.4 + c.phase) * 1.8;
      c.mesh.position.set(x, y, z);
      c.mesh.rotation.y = yaw;
      const flap = Math.sin(t * 9.5 + c.phase) * 0.58;
      c.wingL.rotation.z = flap;
      c.wingR.rotation.z = -flap;
    } else if (c.kind === 'dragon') {
      const ground = c.groundOffset && getHeight ? getHeight(x,z) : 0;
      c.mesh.position.set(x, ground + c.baseY + Math.sin(t * 1.1 + c.phase) * 8, z);
      c.mesh.rotation.y = yaw;
      const flap = Math.sin(t * 2.7 + c.phase) * 0.34;
      c.wings?.forEach((wing,i) => { wing.rotation.z = (i === 0 ? 1 : -1) * flap; });
    } else if (c.kind === 'ash') {
      c.mesh.position.set(x,c.baseY+Math.sin(t*0.32+c.phase)*18,z);
      c.mesh.rotation.y=t*0.06+c.phase;
      const swell=1+Math.sin(t*0.7+c.phase)*0.08;
      c.mesh.scale.set(swell,1+Math.sin(t*0.5+c.phase)*0.15,swell);
    } else if (c.kind === 'ember') {
      const ground=c.groundOffset&&getHeight?getHeight(x,z):0;
      c.mesh.position.set(x,ground+c.baseY+Math.sin(t*1.8+c.phase)*7,z);
      c.mesh.rotation.set(t*0.4+c.phase,t*0.7+c.phase,t*0.3);
    } else if (c.kind === 'flutter') {
      const gy = getHeight ? getHeight(x, z) : 0;
      c.mesh.position.set(x, gy + c.baseY + Math.sin(t * 3 + c.phase) * 0.42, z);
      c.mesh.rotation.y = yaw;
      const flap = Math.sin(t * 18 + c.phase) * 0.58;
      c.wingL.rotation.z = flap;
      c.wingR.rotation.z = -flap;
    } else if (c.kind === 'marine') {
      const bob = c.animal === 'fish' ? 0.42 : c.animal === 'jellyfish' ? 1.0 : 0.06;
      c.mesh.position.set(x, c.baseY + Math.sin(t * 2 + c.phase) * bob, z);
      c.mesh.rotation.y = yaw;
      if (c.animal === 'crab') {
        const step = Math.sin(t * 7 + c.phase) * 0.22;
        c.legs?.forEach((leg, i) => { leg.rotation.z = (i < 4 ? -1 : 1) * (0.5 + step * (i % 2 ? 1 : -1)); });
      } else if (c.animal === 'octopus') {
        c.tentacles?.forEach((tentacle, i) => { tentacle.rotation.z = Math.sin(t * 1.7 + c.phase + i * 0.75) * 0.12; });
      } else if (c.animal === 'jellyfish') {
        const pulse = 1 + Math.sin(t * 2.7 + c.phase) * 0.07;
        c.mesh.scale.set(pulse, 0.96 + (1 - pulse) * 0.7, pulse);
        c.tendrils?.forEach((tentacle, i) => { tentacle.rotation.z = Math.sin(t * 1.6 + c.phase + i) * 0.08; });
      } else if (c.animal === 'shrimp') {
        c.mesh.rotation.x = Math.sin(t * 2.2 + c.phase) * 0.08;
      }
    } else if (c.kind === 'spirit') {
      const gy = c.groundOffset && getHeight ? getHeight(x, z) : 0;
      const y = gy + c.baseY + Math.sin(t * 2.6 + c.phase) * 0.75;
      c.mesh.position.set(x, y, z);
      c.mesh.rotation.y = yaw;
      c.halo.rotation.x = t * 2.2 + c.phase;
      c.halo.rotation.y = t * 1.6;
      const flutter = Math.sin(t * 14 + c.phase) * 0.65;
      c.wingL.rotation.y = flutter;
      c.wingR.rotation.y = -flutter;
    } else if (c.kind === 'koi') {
      c.mesh.position.set(x, c.baseY + Math.sin(t * 2.5 + c.phase) * 0.04, z);
      c.mesh.rotation.y = yaw;
    } else if (c.kind === 'walker') {
      const gy = getHeight ? getHeight(x, z) : 0;
      c.mesh.position.set(x, gy, z);
      c.mesh.rotation.y = yaw;
      const sw = Math.sin(t * 5.2 + c.phase) * 0.35;
      if (c.legs?.length === 4) {
        c.legs[0].rotation.x = sw;
        c.legs[3].rotation.x = sw;
        c.legs[1].rotation.x = -sw;
        c.legs[2].rotation.x = -sw;
      } else if (c.legs?.length === 2) {
        c.legs[0].rotation.x = sw;
        c.legs[1].rotation.x = -sw;
      }
    }
  }
}
