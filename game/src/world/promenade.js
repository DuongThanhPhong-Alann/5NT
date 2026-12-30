import { contactShadow } from './sanctumDetails.js';
import { butterfly, fairyDust } from './butterfly.js';
import { buildDetailedAnimeCharacter } from './heroBuilder.js';
import { ROYAL_OUTFITS } from '../data/fashionCatalog.js';

// Reserve some of the local population for short routes in the current neighbourhood.
// The remaining characters keep their long district routes and daily schedules.
export function neighbourhood(root, realm, villagers, compact) {
  const actors = [];
  const count = compact ? 7 : 10;
  const flying = compact ? 3 : 4;
  for (let i = 0; i < count; i++) {
    let rig;
    if (villagers) {
      // Each block of ten villagers cycles through the realm's ten outfits.
      const blocks = Math.floor(villagers.length / 10);
      const first = villagers[Math.floor((i * blocks) / count) * 10 + i];
      const resident=first.local?villagers.find((v,j)=>!v.local&&j%10===i):first;
      resident.local = true;
      rig = resident.rig;
    } else {
      const of = Object.values(ROYAL_OUTFITS)[i % 4];
      rig = buildDetailedAnimeCharacter({
        primaryColor: of.primary,
        accentColor: of.accent,
        trimColor: of.trim,
        hairColor: of.hair,
        eyeColor: of.eye,
        shoulder: of.shoulder,
        motif: of.motif,
        isFemale: i % 2 === 1,
        isHero: false,
        skinTone: '#fce1cc',
        headgear: of.headgear,
        silhouette: of.silhouette
      });
      root.add(rig.group);
    }
    const palette =
      realm === 'capital'
        ? 'light'
        : i === 2
          ? { thuy: 'mint', hoa: 'rose', kim: 'violet', moc: 'mint', tho: 'rose' }[realm]
          : realm;
    const wings = i < flying ? butterfly(rig.group, palette, 0.66 + 0.026 * i) : null;
    if (!wings) rig.group.add(contactShadow(1.45, 1.1));
    rig.group.visible = false;
    rig.group.rotation.order = 'YXZ';
    actors.push({ rig, wings, dust: wings ? fairyDust(root, compact ? 42 : 84) : null, phase: i * 2.4, index: i });
  }
  return actors;
}

function findRoute(actor, world) {
  const { playerPos, camYaw, physics } = world;
  const fly = !!actor.wings;
  for (let n = 0; n < 15; n++) {
    const theta = camYaw + ((actor.index % 2) * 2 - 1) * (0.27 + 0.12 * (actor.index % 3)) + n * 2.39;
    const range = 9 + ((actor.index * 7 + n * 5) % 20);
    const x = playerPos.x - Math.sin(theta) * range,
      z = playerPos.z - Math.cos(theta) * range;
    const r = fly ? 6 + (actor.index % 3) * 2 : 1.9 + (actor.index % 4) * 0.81;
    const y = world._getGroundHeight(x, z);
    if (world.activeKingdom && Math.hypot(x, z) + r > world.activeKingdom.boundaryRadius) continue;
    let high = y,
      valid = true;
    for (let k = 0; k < 12; k++) {
      const u = x + r * Math.cos((k * Math.PI) / 6),
        v = z + r * Math.sin((k * Math.PI) / 6),
        h = world._getGroundHeight(u, v);
      high = Math.max(high, h);
      if (!fly && (h < -0.12 || Math.abs(y - h) > 1.5 || physics.collidesHorizontal(u, v, h))) {
        valid = false;
        break;
      }
    }
    if (!valid) continue;
    const level = Math.max(0, high, playerPos.y) + 3.1 + actor.index * 1.62;
    if (fly && physics.collidesHorizontal(x, z, level)) continue;
    return { x, z, r, level };
  }
}

export function moveNeighbours(actors, world, dt, t) {
  const {x,z}=world.playerPos;
  const restricted=world.currentRegion==='capital' ?
    (Math.hypot(x,z)>895 && Math.hypot(x,z)<1100 && Math.min(Math.abs(x),Math.abs(z))<72) ||
    (z < -170 && z > -440 && Math.abs(x)<230) || world.playerPos.y< -3 :
    world.activeKingdom?.sanctuaryPos?.distanceToSquared(world.playerPos)<2400 ||
    world.activeKingdom?.terrace?.origin.distanceToSquared(world.playerPos)<38**2;
  for (const actor of actors) {
    const { rig, wings, index } = actor;
    const { group } = rig;
    if (actor.dust) actor.dust.cloud.visible = false;
    if (world.journey || restricted || world.currentCourt?.near(world.playerPos)) {
      group.visible = false;
      actor.route = null;
      continue;
    }
    if (
      !actor.route ||
      Math.hypot(world.playerPos.x - actor.route.x, world.playerPos.z - actor.route.z) > 42 + index * 3
    ) {
      if (!actor.route && t < actor.retry) continue;
      actor.route = findRoute(actor, world);
      if (!actor.route) {
        group.visible = false;
        actor.retry = t + 1;
        continue;
      }
    }
    const { x, z, r, level } = actor.route;
    const direction = index % 2 ? 1 : -1;
    const a = (actor.phase += (dt * direction * (wings ? 4.3 : 1.24)) / r);
    const px = x + Math.cos(a) * r,
      pz = z + Math.sin(a) * r;
    const floor = world._getGroundHeight(px, pz);
    const py = wings ? Math.max(floor + 2, level + 0.75 * Math.sin(a * 2) + 0.08 * Math.cos(t * 9)) : floor;
    group.position.set(px, py, pz);
    group.visible = world.playerPos.distanceToSquared(group.position) < 10000;
    if (!group.visible) continue;
    if (world.physics.collidesHorizontal(px, pz, py) || (!wings && floor < -0.15)) {
      group.visible = false;
      actor.route = null;
      actor.retry = t + 0.5;
      continue;
    }
    group.rotation.set(wings ? 0.32 : 0, -a + (direction < 0 ? Math.PI : 0), wings ? 0.105 * direction : 0, 'YXZ');
    const stride = Math.sin(t * 6.4 + index) * 0.42;
    rig.leftLeg.rotation.x = wings ? 0.22 : stride;
    rig.rightLeg.rotation.x = wings ? 0.37 : -stride;
    rig.leftArm.rotation.x = wings ? 0.20 : -stride * 0.62;
    rig.rightArm.rotation.x = wings ? 0.20 : stride * 0.62;
    if (wings) {
      const sweep = Math.sin(a * 2 + t * 2.6) * 0.084;
      rig.leftArm.rotation.z = -0.61 - sweep;
      rig.rightArm.rotation.z = 0.61 + sweep;
      rig.leftArm.rotation.x += sweep;
      rig.rightArm.rotation.x -= sweep;
      wings.beat(dt * (0.9 + index * 0.065), true);
      actor.dust.update(dt, wings);
    }
  }
}
