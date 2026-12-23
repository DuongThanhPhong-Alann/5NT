import * as THREE from 'three';
import { ELEMENT_ORDER, ELEMENTS } from '../data/loreData.js';
import { HERO_EXCLUSIVE_OUTFITS } from '../data/fashionCatalog.js';
import { batchRigid } from '../graphics/sceneTools.js';
import { buildDetailedAnimeCharacter } from './heroBuilder.js';
import { makeJewel } from './characterDetails.js';
import { box, contactShadow } from './sanctumDetails.js';

export function buildCouncil(playerId) {
  const circle = new THREE.Group();
  const members = ELEMENT_ORDER.filter(id => id !== playerId);
  members.forEach((id, i) => {
    const el = ELEMENTS[id], outfit = HERO_EXCLUSIVE_OUTFITS[id];
    const { group } = buildDetailedAnimeCharacter({
      primaryColor: outfit.primary, accentColor: outfit.accent, capeColor: outfit.cape,
      trimColor: outfit.trim, hairColor: el.hairColor, eyeColor: el.eyeColor,
      skinTone: el.skinTone, silhouette: outfit.silhouette, motif: outfit.motif,
      shoulder: outfit.shoulder, headgear: outfit.headgear, isFemale: el.primaryGender === 'Nữ',
      isHero: true, showStone: false
    });
    group.name = id;
    const x = (i - 1.5) * 1.62;
    group.position.set(x, 0, Math.abs(x) * 0.43 - 1.1);
    group.lookAt(0, 0, 3.6);
    group.add(contactShadow(1.65, 1.15));
    const gem = makeJewel(el.colorHex, 0.18);
    gem.position.y = 2.85;
    group.add(gem);
    group.userData.speakerGem = gem;
    circle.add(group);
  });
  return circle;
}

// The altar remains in the world between quests. Only restored village flames are lit.
export function buildHearths(x,z,height,colliders) {
  const altar = new THREE.Group(), flames = [];
  altar.position.set(x,height(x,z),z);
  const basalt = new THREE.MeshStandardMaterial({ color:0x362333, roughness:0.81 });
  const bronze = new THREE.MeshStandardMaterial({ color:0xfab154, metalness:0.58, roughness:0.33 });
  const gold = new THREE.MeshBasicMaterial({color:0xffbd3d});
  const fire = new THREE.MeshBasicMaterial({color:0xff450b});
  function column(r1,r2,h,mat,px,y,pz) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,8),mat);
    mesh.position.set(px,y,pz);
    altar.add(mesh);
  }
  for (let i=0;i<5;i++) {
    const a=(i-2)*0.68, dx=7.5*Math.sin(a), dz=-7.5*Math.cos(a);
    const y=height(x+dx,z+dz)-altar.position.y;
    const h=3.1+(2-Math.abs(i-2))*0.91;
    column(1.07,1.48,0.84,basalt,dx,y+0.19,dz);
    column(0.66,1.05,h,basalt,dx,y+h/2+0.24,dz);
    column(1.18,0.62,0.69,bronze,dx,y+h+0.53,dz);
    for(const dy of [0.68,1.03,h]) column(1.02,1.03,0.09,bronze,dx,y+dy,dz);
    colliders.push({x:x+dx,z:z+dz,r:1.44,top:y+altar.position.y+h+0.9});
    const flame=new THREE.Group();
    flame.position.set(dx,y+h+0.85,dz);
    for(let j=0;j<8;j++) {
      const tongue=new THREE.Mesh(new THREE.SphereGeometry(0.23,9,8),j%2?fire:gold);
      const angle=j*2.4;
      tongue.scale.set(1,2.8+(j%3)*1.6,1);
      tongue.position.set(0.48*Math.sin(angle),0.45+0.1*(j%3),0.48*Math.cos(angle));
      tongue.rotation.z=0.24*Math.cos(angle);
      flame.add(tongue);
    }
    flame.visible=false;
    flames.push(batchRigid(flame));
    altar.add(flame);
  }
  const sun = new THREE.Group();
  sun.position.set(0,5.9,-4.9);
  for (const radius of [1.46,1.63]) sun.add(new THREE.Mesh(new THREE.TorusGeometry(radius,0.055,8,48),bronze));
  for (let i=0;i<16;i++) {
    const a=i*Math.PI/8, ray=new THREE.Mesh(new THREE.OctahedronGeometry(0.2),i%2?gold:bronze);
    ray.position.set(2.03*Math.sin(a),2.03*Math.cos(a),0);
    ray.scale.y=i%2?1.55:3.12;
    ray.rotation.z=-a;
    sun.add(ray);
  }
  sun.add(makeJewel(0xff4214,0.94));
  altar.add(batchRigid(sun));
  batchRigid(altar,[...flames,sun]);
  return {altar,flames,sun};
}

export function buildQuestModel(type) {
  const root = new THREE.Group();
  const moving = new THREE.Group();
  root.add(moving);
  root.userData.moving = moving;
  const metal = new THREE.MeshStandardMaterial({ color: 0x383043, metalness: 0.55, roughness: 0.5 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xe7a745, metalness: 0.6, roughness: 0.32 });
  const glow = new THREE.MeshBasicMaterial({ color: 0xffb842 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a4425 });
  function add(geo, mat, x, y, z) {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x,y,z);
    root.add(mesh);
    return mesh;
  }
  function ring(r, y, mat, z = 0) {
    return add(new THREE.TorusGeometry(r, 0.055, 6, 32), mat, 0, y, z);
  }
  function crystal(x, y, color, size) {
    const gem = makeJewel(color, size);
    gem.position.set(x, y, 0);
    root.add(gem);
  }
  if (type === 'well') {
    for (let i=0;i<12;i++) {
      const a = i*Math.PI/6;
      const b = add(new THREE.BoxGeometry(0.52,1.05,0.3),i%3 ? metal : brass,Math.sin(a),0.53,Math.cos(a));
      b.rotation.y = a;
    }
    add(new THREE.CylinderGeometry(0.9,0.9,0.1,32),new THREE.MeshBasicMaterial({color:0x36bbed}),0,0.76,0);
    for (const s of [-1,1]) box(root,wood,0.14,2.56,0.14,s*1.04,1.28,0);
    box(root,wood,2.68,0.16,0.24,0,2.55,0);
    moving.position.y = 2.5;
    moving.add(new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,1,6),brass));
    moving.children[0].position.y = -0.5;
    const bob = makeJewel(0x73ebff,0.19);
    bob.position.y = -1;
    moving.add(bob);
  } else if (type === 'cart') {
    box(root, wood, 2.6, 0.2, 1.35, 0, 0.7, 0);
    box(root, wood, 1.55, 0.75, 1, 0, 1.15, 0);
    moving.position.set(0,1.56,-0.53);
    box(moving,wood,1.68,0.17,1.12,0,0,0.56);
    box(root,glow,1.46,0.04,0.92,0,1.54,0);
    for (const s of [-1,1]) {
      box(root, brass, 0.13, 0.81, 1.05, s*0.53, 1.15, 0);
      for (const z of [-0.75, 0.75]) {
        const wheel = add(new THREE.TorusGeometry(0.48,0.08,6,16), metal, s*0.9,0.55,z);
        for (let i = 0; i < 3; i++) box(wheel,wood,0.94,0.06,0.06,0,0,0).rotation.z = i*Math.PI/3;
      }
    }
  } else if (type === 'flower') {
    const leaf = new THREE.MeshStandardMaterial({ color: 0x389759 });
    add(new THREE.CylinderGeometry(0.04,0.095,1.3,7), leaf, 0,0.65,0);
    for (let i=0; i<9; i++) {
      const a = i*2.4;
      const petal = add(new THREE.OctahedronGeometry(0.4), i<4 ? leaf : glow, Math.sin(a)*0.26, i<4 ? 0.64 : 1.32, Math.cos(a)*0.26);
      petal.rotation.set(0,a,0);
      petal.rotateX(0.85);
      petal.scale.set(0.26,1,0.45);
    }
    crystal(0,1.58,0xff5419,0.26);
    for (const petal of root.children.slice(2)) moving.add(petal);
    moving.scale.setScalar(0.62);
  } else if (type === 'ore') {
    for (let i=0; i<9; i++) {
      const vein = add(new THREE.DodecahedronGeometry(0.57),metal, Math.cos(i*2.4)*0.6,0.58,Math.sin(i*2.4)*0.6);
      vein.rotation.z = Math.sin(i)*0.45;
      vein.scale.set(0.65,1.2+Math.cos(i)*0.6,0.55);
    }
    crystal(0,1.4,0xff5736,0.43);
  } else if (type === 'bat') {
    const hide = new THREE.MeshStandardMaterial({color:0x6f122a,side:THREE.DoubleSide,roughness:0.58});
    for (const s of [-1,1]) {
      const wing = new THREE.Group();
      wing.position.y = 2.33;
      wing.scale.x = s;
      wing.name = 'wing';
      const wrist = new THREE.Vector3(1.36,1.07,0.31);
      const fingers = [[3.2,0.56,-0.46],[2.49,-0.62,-0.66],[1.4,-1,-0.54],[0.32,-0.78,-0.26],[0,0,0]];
      const points = [], indices = [];
      for (let i=0;i<fingers.length;i++) {
        const end = new THREE.Vector3(...fingers[i]);
        wing.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(wrist,end),4,0.052,6),metal));
        if (!i) continue;
        const a = new THREE.Vector3(...fingers[i-1]);
        const base = points.length/3;
        points.push(...wrist.toArray());
        for (let j=0;j<=10;j++) {
          const v = j/10;
          const edge = a.clone().lerp(end,v).lerp(wrist,0.21*Math.sin(v*Math.PI));
          edge.z -= Math.sin(v*Math.PI)*0.16;
          points.push(...edge.toArray());
          if (j) indices.push(base,base+j,base+j+1);
        }
      }
      const skin = new THREE.BufferGeometry();
      skin.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
      skin.setIndex(indices);
      skin.computeVertexNormals();
      wing.add(new THREE.Mesh(skin,hide));
      root.add(wing);
      add(new THREE.ConeGeometry(0.15,0.6,8),metal,s*0.24,3.17,0.15).rotation.z=-s*0.34;
      add(new THREE.SphereGeometry(0.084,8,6),glow,s*0.16,2.79,0.43).scale.set(1,0.52,0.8);
      add(new THREE.ConeGeometry(0.06,0.23,6),brass,s*0.12,2.54,0.45).rotation.x=Math.PI;
    }
    add(new THREE.SphereGeometry(0.58,18,12),metal,0,2.12,0).scale.set(0.8,1.32,0.76);
    add(new THREE.SphereGeometry(0.4,18,12),metal,0,2.76,0.1);
    crystal(0,2.06,0xff163e,0.37);
    root.children.at(-1).position.z = 0.43;
    return root;
  } else {
    add(new THREE.CylinderGeometry(0.7,0.88,0.34,8),metal,0,0.17,0);
    add(new THREE.CylinderGeometry(0.36,0.55,0.68,8),brass,0,0.61,0);
    add(new THREE.CylinderGeometry(0.85,0.73,0.2,8),metal,0,1,0);
    ring(0.77,1.09,brass).rotation.x = Math.PI/2;
    if (type === 'lantern' || type === 'brazier') {
      add(new THREE.CylinderGeometry(0.68,0.38,0.33,12),brass,0,1.29,0);
      if (type === 'lantern') {
        for (let i=0;i<6;i++) {
          const a = i*Math.PI/3;
          box(root,metal,0.08,1.12,0.08,0.56*Math.cos(a),1.98,0.56*Math.sin(a));
        }
        add(new THREE.ConeGeometry(0.86,0.46,6),brass,0,2.65,0);
      }
      moving.position.y=1.43;
      for (let i=0;i<7;i++) {
        const flame = new THREE.Mesh(new THREE.SphereGeometry(0.15,10,8), i%2 ? glow :
          new THREE.MeshBasicMaterial({color:type==='lantern' ? 0x4eeaff : 0xff5020}));
        flame.position.set(0.24*Math.cos(i*2.4),0.28,0.24*Math.sin(i*2.4));
        flame.scale.y=2+i*0.16;
        moving.add(flame);
      }
      moving.scale.setScalar(0.26);
    } else if (type === 'twins') {
      crystal(-0.43,1.63,0xf61918,0.48);
      crystal(0.43,1.63,0xffcf37,0.48);
    } else if (type === 'forge') {
      box(root,metal,1.85,0.36,0.78,0,1.28,0);
      box(root,glow,1.75,0.065,0.68,0,1.49,0);
      crystal(0,1.93,0xff3719,0.38);
    } else if (type === 'bell') {
      ring(0.88,1.95,brass);
      moving.position.y=2.62;
      const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.55,0.93,16),brass);
      bell.position.y=-0.52;
      const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.16,12,8),glow);
      clapper.position.y=-1.02;
      moving.add(bell,clapper);
    } else if (type === 'map') {
      ring(0.59,1.62,brass).rotation.x = 0.62;
      ELEMENT_ORDER.forEach((id,i) => {
        const a = i * Math.PI * 2 / 5;
        crystal(Math.cos(a)*0.51, 1.62+Math.sin(a)*0.42, ELEMENTS[id].colorHex, 0.15);
      });
    } else {
      moving.position.y=1.95;
      moving.add(new THREE.Mesh(new THREE.TorusGeometry(0.8,0.055,8,36),type==='valve'?metal:brass));
      if (type==='valve') for(let i=0;i<3;i++) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(1.55,0.09,0.09),brass);
        bar.rotation.z = i*Math.PI/3;
        moving.add(bar);
      }
      crystal(0,1.94,type === 'stone' ? 0xff3618 : type === 'valve' ? 0x479dee : 0xffb832,0.64);
    }
  }
  batchRigid(moving);
  return batchRigid(root, [moving]);
}
