// Run on a fresh local profile at ?stage=world&el=kim&dest=plaza.
// await (await import('/tests/elementalWorld.browser.js')).checkElementalWorld()
import { HolyCapital3DScene } from '../src/scenes/holyCapital3D.js';
import { ELEMENTS } from '../src/data/loreData.js';
import { validSave } from '../src/progress/schema.js';
import { buildDetailedWeapon3D } from '../src/world/heroBuilder.js';
import { releaseObject } from '../src/graphics/sceneTools.js';
import { spawnBespokeSkillVFX } from '../src/world/skillVFX.js';
import { Vector3, Scene, PerspectiveCamera } from 'three';

function check(ok, message) {
  if (!ok) throw Error(message);
}
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function effects(renderer) {
  const origin = new Vector3(),
    scene = new Scene(),
    camera = new PerspectiveCamera(55, 1.6, 0.1, 100);
  camera.position.set(0, 4, -12);
  camera.lookAt(0, 2, 5);
  let casts = 0;
  for (const element of Object.values(ELEMENTS)) {
    const counts = new Set();
    for (let i = 0; i < 5; i++) {
      const weapon = buildDetailedWeapon3D(element, { tier: i + 1, fireStone: i === 4 });
      let vertices = 0;
      weapon.userData.pulse(0.15, 0.72);
      weapon.traverse((node) => {
        vertices += node.geometry?.attributes.position.count ?? 0;
      });
      counts.add(vertices);
      if (element.id === 'hoa')
        check(!!weapon.getObjectByName('thai-duong-viem-tinh') === (i === 4), 'Bow forge gate');
      releaseObject(weapon);
      const vfxEffects = [];
      spawnBespokeSkillVFX({
        scene,
        vfxEffects,
        element,
        skillIdx: i,
        weaponTier: 5,
        playerPos: origin.clone(),
        playerFacing: 0,
        groundAt: () => 0
      });
      check(vfxEffects.length, element.id + ' empty skill ' + i);
      if (i >= 3)
        check(
          vfxEffects.some((f) => {
            let rank;
            f.mesh.traverse((o) => {
              if (o.userData.rank) rank = o.userData.rank;
            });
            return rank === i - 1;
          }),
          element.id + ' summon rank ' + i
        );
      for (let j = 1; j < 20; j++) {
        for (const fx of vfxEffects) {
          const dt = fx.maxAge / 20;
          fx.update(dt, j * dt, fx.maxAge);
        }
        scene.updateMatrixWorld(true);
        scene.traverse((o) =>
          check(o.matrixWorld.elements.every(Number.isFinite), element.id + ' transform ' + i)
        );
        if (j === 9 && renderer) renderer.render(scene, camera);
      }
      for (const fx of vfxEffects) releaseObject(fx.mesh);
      check(!scene.children.length, 'leaked object');
      casts++;
    }
    check(counts.size === 5, 'Missing weapon tier ' + element.id);
  }
  return casts;
}

export function walkRoute(game, route, reverse = false) {
  const k = game.activeKingdom,
    p = game.physics;
  const pts = reverse ? [...route.points].reverse() : route.points;
  const pos = new Vector3(...pts[0]);
  let grounded = true,
    velY = 0,
    largest = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay, az] = pts[i - 1],
      [bx, by, bz] = pts[i];
    const len = Math.hypot(ax - bx, az - bz),
      n = Math.ceil(len / 0.23);
    for (let j = 1; j <= n; j++) {
      const x = ax + ((bx - ax) * j) / n,
        z = az + ((bz - az) * j) / n,
        y = ay + ((by - ay) * j) / n;
      const status = p.moveAndCollide({
        pos,
        velY,
        isGrounded: grounded,
        dt: 0.04,
        dx: (bx - ax) / n,
        dz: (bz - az) / n,
        getBaseTerrainY: (x, z) => k.vaultLevel?.(x, z, pos.y) ?? k.getHeight(x, z)
      });
      velY = status.velY;
      grounded = status.isGrounded;
      largest = Math.max(largest, Math.abs(pos.y - y));
      check(
        Math.hypot(pos.x - x, pos.z - z) < 0.15 && Math.abs(pos.y - y) < 0.78,
        game.currentRegion + ' passage ' + [i, x, y, z] + ' got ' + pos.toArray()
      );
      if (game.currentRegion === 'kim') {
        for (const s of [-0.5, 0.5])
          check(
            k.getHeight(x + (s * (bz - az) * route.width) / len, z - (s * (bx - ax) * route.width) / len) <=
              y + 0.02,
            'Buried pass ' + i
          );
      }
    }
  }
  return largest;
}

function commerce(game) {
  const k = game.activeKingdom,
    c = k.community;
  const vendor = c.actors.find((a) => a.role === 'vendor' && a.stall === 5);
  const visit = (a) => {
    game.playerPos.set(a.x, a.y + (game.currentRegion === 'thuy' ? 3 : 0.1), a.z + 2.27);
    c.update(game.playerPos, 0.04, 5, 10);
    game._updateInteractables();
    check(game.nearestInteractable === a.item, a.role + ' unreachable');
    game._triggerInteract(a.item);
    document.getElementById('btn-dlg-extra').click();
  };
  const funds = game.playerGold,
    key = game.currentRegion + 'Gem',
    owned = game.inventory[key] ?? 0;
  visit(vendor);
  game.wardrobeBody.querySelector('[data-buy]').click();
  check(game.inventory[key] === owned + 1 && game.playerGold === funds - 67, 'Buy');
  game.wardrobeBody.querySelector('[data-sell]').click();
  check(game.inventory[key] === owned && game.playerGold === funds - 17, 'Sell');
  game._closeWardrobe();
  const cook = c.actors.find((a) => a.role === 'cook');
  game.playerPos.set(cook.x + 1.2, cook.y + 1, cook.z);
  c.update(game.playerPos, 0.04, 12, 12);
  game.cooldowns.fill(9);
  game._triggerInteract(cook.item);
  document.getElementById('btn-dlg-extra').click();
  check(game.cooldowns[1] === 4 && game.playerGold === funds - 35, 'Meal');
  const stage = c.actors.find((a) => a.role === 'artist');
  const checks = [5.5, 8, 12.5, 18.1, 18.2, 19, 20.82, 21.5];
  for (const hour of checks) {
    c.update(game.playerPos, 0.04, hour * 45, hour);
    for (const a of c.actors) {
      if (!a.rig.group.visible || a.role === 'diner') continue;
      const pos = a.rig.group.position;
      check(
        !game.physics.collidesHorizontal(pos.x, pos.z, pos.y),
        game.currentRegion + ' ' + a.role + ' stalled at ' + hour + ' ' + pos.toArray()
      );
      if (a.role === 'buyer' && hour === 19)
        check(Math.hypot(pos.x - stage.x, pos.z - stage.z) < 10, 'Festival seat');
    }
  }
  const smith = c.actors.find((a) => ['miner', 'grower', 'fisher'].includes(a.role));
  const material = { miner: key, grower: 'lavender', fisher: 'fish' }[smith.role];
  const ownedMaterial = game.inventory[material] ?? 0;
  game.inventory[material] = ownedMaterial + 1;
  game._triggerInteract(smith.item);
  document.getElementById('btn-dlg-extra').click();
  check(smith.supplied && game.inventory[material] === ownedMaterial && game.playerGold > funds, 'Delivery');
  c.update(game.playerPos, 0.04, 13, 23);
  check(!vendor.rig.group.visible && cook.rig.group.visible, 'Night shift');
  game._saveProgress(false);
  check(validSave(game.progress.current), 'Trade save');
  game.cooldowns.fill(0);
  game.playerGold = funds;
  game._syncGoldHUD();
}

export async function checkElementalWorld(game) {
  if (!game) {
    const orig = HolyCapital3DScene.prototype._updatePlayer;
    try {
      HolyCapital3DScene.prototype._updatePlayer = function (...args) {
        game = this;
        return orig.apply(this, args);
      };
      for (let i = 0; i < 100 && !game; i++) await wait(90);
    } finally {
      HolyCapital3DScene.prototype._updatePlayer = orig;
    }
  }
  check(game?.currentRegion === 'capital', 'Start in capital');
  const report = { casts: effects(game.renderer) };
  for (const id of ['kim', 'moc', 'thuy', 'hoa', 'tho', 'capital']) {
    game.travelToRegion(id);
    for (let i = 0; i < 250 && (game.travelling || game.curtainEl.classList.contains('active')); i++)
      await wait(100);
    check(!game.travelling && game.currentRegion === id && !game.contextLost, 'Travel ' + id);
    if (id === 'capital') break;
    const k = game.activeKingdom,
      p = game.physics;
    for (const { x, y, z, label } of k.waypoints) {
      check(!p.collidesHorizontal(x, z, y), 'Blocked ' + label);
      check(y >= k.getHeight(x, z) - 0.1 || k.vaultLevel?.(x, z, y) != null, 'Underground ' + label);
    }
    for (const a of k.community.actors)
      if (a.role !== 'diner') {
        check(!p.collidesHorizontal(a.x, a.z, a.y + 0.09), id + ' ' + a.number + ' ' + a.role + ' in solid');
      }
    const entrances = k.interactables.filter((it) => it.type === 'home' && it.variant);
    for (const door of entrances) {
      const { x, y, z } = door.pos;
      check(!p.collidesHorizontal(x, z, y - 1.1), 'Blocked entrance ' + door.title);
      check(y >= k.getHeight(x, z) || k.vaultLevel?.(x, z, y) != null, 'Buried entrance ' + door.title);
    }
    const routes = k.routes;
    for (const r of routes) for (const reverse of [false, true]) walkRoute(game, r, reverse);
    commerce(game);
    report[id] = {
      routes: routes.length,
      doors: entrances.length,
      actors: k.community.actors.length,
      stops: k.waypoints.length
    };
  }
  return report;
}
