import { Raycaster, Vector3 } from 'three';
import { buildMerfolk, waterForm } from '../src/world/merfolk.js';
import { releaseObject } from '../src/graphics/sceneTools.js';
import { ELEMENTS } from '../src/data/loreData.js';
import { buildDetailedAnimeCharacter, buildDetailedWeapon3D } from '../src/world/heroBuilder.js';
import { HERO_EXCLUSIVE_OUTFITS } from '../src/data/fashionCatalog.js';
import { heroWings } from '../src/world/regaliaWings.js';

function expect(condition, description) {
  if (!condition) throw new Error(description);
}

// Compare alpha only. Different pigments on identical outlines must fail.
function mask(mesh) {
  const c = document.createElement('canvas');
  c.width = 56;
  c.height = 42;
  const ctx = c.getContext('2d');
  ctx.drawImage(mesh.material.map.image, 0, 0, c.width, c.height);
  const px = ctx.getImageData(0, 0, c.width, c.height).data;
  const silhouette = [];
  for (let i = 3; i < px.length; i += 4) silhouette.push(px[i] > 110);
  return silhouette;
}

export function verifyCharacters() {
  const shapes = [],
    fins = new Set();
  for (const [id, of] of Object.entries(HERO_EXCLUSIVE_OUTFITS)) {
    const el = ELEMENTS[id];
    const female = el.primaryGender === 'Nữ';
    const rig = buildDetailedAnimeCharacter({
      primaryColor: of.primary,
      accentColor: of.accent,
      capeColor: of.cape,
      trimColor: of.trim,
      headgear: of.headgear,
      silhouette: of.silhouette,
      shoulder: of.shoulder,
      hairColor: el.hairColor,
      skinTone: el.skinTone,
      eyeColor: el.eyeColor,
      isFemale: female,
      separateClothes: true
    });
    const wings = heroWings(rig.group, id);
    const { upper, lower, tip } = wings.pairs[0];
    const outline = mask(upper).concat(mask(lower));
    for (const s of shapes) {
      expect(outline.filter((v, i) => v !== s[i]).length > outline.length * 0.07, 'Repeated outline ' + id);
    }
    shapes.push(outline);
    const p = upper.localToWorld(tip.clone());
    wings.beat(0.123, true);
    expect(p.distanceTo(upper.localToWorld(tip.clone())) > 0.1, 'Dust tip stationary ' + id);
    const weapon = buildDetailedWeapon3D(el);
    rig.rightArm.add(weapon);
    weapon.position.fromArray(rig.rightArm.userData.grip);
    const form = buildMerfolk(id, female);
    rig.group.add(form.group);
    fins.add(form.group.userData.finStyle);
    for (const depth of [0, 0.35, 0.8, 1, 1, 0, 0, 0]) {
      const blend = waterForm(rig, form, depth, 0.23, true);
      expect(form.tail.geometry.attributes.position.array.every(Number.isFinite), 'Tail geometry ' + id);
      expect(form.group.visible === blend > 0, 'Tail visibility ' + id);
      expect(
        rig.leftLeg.visible === rig.landOutfit.visible && rig.landOutfit.visible === blend < 1,
        'Land outfit ' + id
      );
      expect(weapon.parent === rig.rightArm, 'Lost grip ' + id);
    }
    releaseObject(rig.group);
  }
  expect(fins.size === 5, 'Repeated fin style');
  return { outlines: shapes.length, fins: [...fins] };
}

// Cast from the back to each hand. The meshes include transparent margins,
// so check the actual painted alpha at every ray/triangle intersection.
export function verifyLocals(actors) {
  let count = 0;
  for (const { rig, wings } of actors) {
    if (!wings || !rig.group.visible) continue;
    expect(rig.group.getObjectByName('portrait')?.material.map, 'Missing portrait');
    expect(!wings.pairs[0].tip, 'Hero pattern on a local');
    const ray = new Raycaster();
    for (let step = 0; step < 12; step++) {
      wings.beat(0.055, true);
      rig.group.updateWorldMatrix(true, true);
      for (const arm of [rig.leftArm, rig.rightArm]) {
        const hand = arm.localToWorld(new Vector3().fromArray(arm.userData.grip));
        const forward = new Vector3(0, 0, 1).transformDirection(rig.group.matrixWorld);
        ray.set(hand.clone().addScaledVector(forward, -3), forward);
        ray.far = 3.05;
        expect(ray.intersectObject(arm, false).length > 0, 'Hand outside sleeve');
        for (const hit of ray.intersectObject(wings.group, true)) {
          const map = hit.object.material.map;
          const { x, y } = map.transformUv(hit.uv);
          const c = map.image;
          const alpha = c.getContext('2d').getImageData(x * c.width, y * c.height, 1, 1).data[3];
          expect(alpha < 80, 'Civilian hand covered at beat ' + step);
        }
        count++;
      }
    }
  }
  expect(count > 0, 'Missing flying residents');
  return count;
}
