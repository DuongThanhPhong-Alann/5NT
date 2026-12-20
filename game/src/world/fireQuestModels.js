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

export function buildQuestModel(type) {
  const root = new THREE.Group();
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
  if (type === 'cart') {
    box(root, wood, 2.6, 0.2, 1.35, 0, 0.7, 0);
    box(root, wood, 1.55, 0.75, 1, 0, 1.15, 0);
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
  } else if (type === 'ore') {
    for (let i=0; i<9; i++) {
      const vein = add(new THREE.DodecahedronGeometry(0.57),metal, Math.cos(i*2.4)*0.6,0.58,Math.sin(i*2.4)*0.6);
      vein.rotation.z = Math.sin(i)*0.45;
      vein.scale.set(0.65,1.2+Math.cos(i)*0.6,0.55);
    }
    crystal(0,1.4,0xff5736,0.43);
  } else if (type === 'bat') {
    for (const s of [-1,1]) {
      const wing = new THREE.Shape();
      wing.moveTo(0,0);
      wing.quadraticCurveTo(1.8,2.1,3.2,0.75);
      wing.quadraticCurveTo(2,0.88,2.3,-0.64);
      wing.quadraticCurveTo(1.55,0.16,1.1,-1.1);
      wing.quadraticCurveTo(0.7,-0.55,0,-0.88);
      const mesh = add(new THREE.ExtrudeGeometry(wing,{depth:0.11, bevelEnabled:false}),metal,0,2.33,0);
      mesh.scale.x = s;
      mesh.name = 'wing';
    }
    add(new THREE.OctahedronGeometry(0.72), metal, 0,2.15,0.09).scale.set(0.86,1.6,0.66);
    crystal(0,2.16,0xff163e,0.52);
    root.children.at(-1).position.z = 0.55;
    return root;
  } else {
    add(new THREE.CylinderGeometry(0.7,0.88,0.34,8),metal,0,0.17,0);
    add(new THREE.CylinderGeometry(0.36,0.55,0.68,8),brass,0,0.61,0);
    add(new THREE.CylinderGeometry(0.85,0.73,0.2,8),metal,0,1,0);
    ring(0.77,1.09,brass).rotation.x = Math.PI/2;
    if (type === 'twins') {
      crystal(-0.43,1.63,0xf61918,0.48);
      crystal(0.43,1.63,0xffcf37,0.48);
    } else if (type === 'forge') {
      box(root,metal,1.85,0.36,0.78,0,1.28,0);
      box(root,glow,1.75,0.065,0.68,0,1.49,0);
      crystal(0,1.93,0xff3719,0.38);
    } else if (type === 'bell') {
      ring(0.88,1.95,brass);
      add(new THREE.CylinderGeometry(0.24,0.55,0.93,16),brass,0,2.1,0);
      add(new THREE.SphereGeometry(0.16,12,8),glow,0,1.6,0);
    } else if (type === 'map') {
      ring(0.59,1.62,brass).rotation.x = 0.62;
      ELEMENT_ORDER.forEach((id,i) => {
        const a = i * Math.PI * 2 / 5;
        crystal(Math.cos(a)*0.51, 1.62+Math.sin(a)*0.42, ELEMENTS[id].colorHex, 0.15);
      });
    } else {
      ring(0.8,1.95, type === 'valve' ? metal : brass);
      crystal(0,1.94,type === 'stone' ? 0xff3618 : type === 'valve' ? 0x479dee : 0xffb832,0.64);
    }
  }
  return batchRigid(root);
}
