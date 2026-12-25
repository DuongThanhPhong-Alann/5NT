import { verifyLocals } from './characters.browser.js';
import { ELEMENTS } from '../src/data/loreData.js';
// Run from a fresh capital session with the Vite dev server (see kingdoms.browser.js).
import { nearestHome } from '../src/world/expandedHome.js';
import { HolyCapital3DScene } from '../src/scenes/holyCapital3D.js';
import { ROYAL_OUTFITS } from '../src/data/fashionCatalog.js';

function check(pass, description) {
  if (!pass) throw Error(description);
}
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function verifyFlight(w) {
  const pos = w.playerPos.clone();
  w.introPanTimer = 0;
  w.camYaw = 0;
  w.playerPos.y = 127;
  w.isFlying = true;
  for (const [keys, expected] of [
    [{ w: true }, 84],
    [{ w: true, shift: true }, 144],
    [{ ' ': true }, 54],
    [{ x: true }, 54]
  ]) {
    const start = w.playerPos.clone();
    w.keys = keys;
    w._updatePlayer(0.05, 1);
    const speed = start.distanceTo(w.playerPos) / 0.05;
    check(Math.abs(speed - expected) < 0.001, 'Flight speed ' + speed + ' expected ' + expected);
  }
  check(w.dust.cloud.visible && w.wingGroup.visible, 'Missing dust / wings');
  check(w.dust.cloud.material.uniforms.tint.value.equals(w.wings.color), 'Dust colour');
  w.keys = {};
  // Dispatch touch-only gestures to exercise browsers without PointerEvents.
  const emit = (el, type, identifier, x = 0, y = 0) => {
    const point = new Touch({ identifier, target: el, clientX: x, clientY: y });
    el.dispatchEvent(new TouchEvent(type, { changedTouches: [point], cancelable: true }));
  };
  const stick = w.joystickBase.getBoundingClientRect();
  const height = w.playerPos.y,
    z = w.playerPos.z;
  emit(w.joystickZone, 'touchstart', 31, stick.x + stick.width / 2, stick.y + stick.height / 2 - 20);
  emit(w.btnMobileJump, 'touchstart', 32);
  w._updatePlayer(0.05, 1);
  check(w.playerPos.y > height && w.playerPos.z < z, 'Touch-only climb and move');
  emit(w.btnMobileJump, 'touchend', 32);
  emit(w.joystickZone, 'touchcancel', 31);
  emit(w.btnMobileDown, 'touchstart', 33);
  w._updatePlayer(0.05, 1);
  emit(w.btnMobileDown, 'touchcancel', 33);
  check(
    w.altitudeTouches.size === 0 && w.joyPointerId === null && Math.abs(w.playerPos.y - height) < 0.01,
    'Touch-only descent and release'
  );
  w.selectedOutfit = ROYAL_OUTFITS.queen;
  w._spawnHero(w.hero);
  w._updatePlayer(0.016, 1);
  check(w.wings.color.getHex() === 0xffffff, 'Royal wings');
  w.selectedOutfit = null;
  w._spawnHero(w.hero);
  w.playerPos.copy(pos);
  w.isFlying = false;
  w._updatePlayer(0.01, 1);
  check(!w.dust.cloud.visible && !w.wingGroup.visible, 'Wings visible on foot');
}

function verifyGuardians(w) {
  const hero = w.hero;
  try {
    w.playerPos.set(0, 0, 114);
    for (const [id, idx, title] of [
      ['kim', 3, 'Bạch Hổ'],
      ['moc', 3, 'Thần Hươu'],
      ['tho', 3, 'Thần Quy'],
      ['thuy', 4],
      ['hoa', 3]
    ]) {
      const element = ELEMENTS[id];
      w.hero = { ...hero, element, elementId: id };
      w._spawnHero(w.hero);
      w.cooldowns.fill(0);
      w._castSkill(idx);
      w._updateVFX(0.9);
      const beast = title ? w.vfxEffects.find((f) => f.mesh.name === title) : w.vfxEffects.at(-1);
      check(beast && beast.mesh.visible && beast.mesh.children.length, id + ' summon');
      const { weapon, rightArm } = w.playerRig;
      check(weapon.children.length > 0 && weapon.parent === rightArm, id + ' weapon');
      check(weapon.position.equals(weapon.position.clone().fromArray(rightArm.userData.grip)), id + ' grip');
      check(w.wingGroup.name === 'butterfly-' + id, id + ' wings');
      beast.mesh.updateMatrixWorld(true);
      const prev = beast.mesh.children[0].matrixWorld.clone();
      w._updateVFX(0.1);
      beast.mesh.updateMatrixWorld(true);
      check(beast.mesh.children[0].matrixWorld.elements.every(Number.isFinite), id + ' animation');
      if (title) check(!prev.equals(beast.mesh.children[0].matrixWorld), id + ' motion');
      w._updateVFX(8);
      check(!beast.mesh.parent, id + ' summon not released');
    }
  } finally {
    w.hero = hero;
    w._spawnHero(hero);
    w.castView = w.skillMove = null;
    w.attackAnim = 0;
    w.cooldowns.fill(0);
  }
}

function enter(w) {
  w._updateInteractables();
  check(
    w.nearestInteractable?.type === 'home',
    'Wrong home prompt ' + w.nearestInteractable?.label + ' at ' + w.playerPos.toArray()
  );
  const pos = w.playerPos.clone();
  const villa = w.nearestInteractable.villa;
  const physical = w.nearestInteractable.door;
  w.interactPromptEl.click();
  check(w.interior && w.interior.halfW === (villa ? 22 : 18), 'Hall size');
  const types = w.interactables.map((x) => x.type);
  for (const t of ['sit_seat', 'sleep_bed', 'cook_stove', 'open_storage', 'leave_home'])
    check(types.includes(t), t);
  w._saveProgress(false);
  check(
    w.progress.current.position.every((a, i) => Math.abs(a - pos.getComponent(i)) < 0.001),
    'Interior leaked to save'
  );
  w.keys = { w: true };
  const start = w.playerPos.z;
  for (let i = 0; i < 42; i++) w._updatePlayer(0.05, i * 0.05);
  w.keys = {};
  check(start - w.playerPos.z > 21.9, 'Hall obstructed');
  if (physical) {
    w.playerPos.z = 1 - w.interior.halfD;
    w._updateInteractables();
    check(w.nearestInteractable?.type === 'original_home', 'Old room prompt');
    w.interactPromptEl.click();
    check(!w.interior && w.playerPos.z < physical.pos.z, 'Original room inaccessible ' + physical.homeTitle);
    check(!w.physics.collidesHorizontal(w.playerPos.x, w.playerPos.z, w.playerPos.y), 'Unsafe room');
  } else {
    w.btnExitHome.click();
    check(!w.interior && w.playerPos.equals(pos), 'Wrong exit');
  }
}

function checkDoors(w) {
  const doors = w.interactables.filter((i) => i.homeTitle);
  for (const d of doors) {
    w.playerPos.copy(d.pos);
    w.playerPos.z += 2;
    enter(w);
  }
  return doors.length;
}

export async function testHomesFlight(w) {
  if (!w) {
    const original = HolyCapital3DScene.prototype._updatePlayer;
    try {
      await new Promise((resolve) => {
        HolyCapital3DScene.prototype._updatePlayer = function (...args) {
          w = this;
          resolve();
          return original.apply(this, args);
        };
      });
    } finally {
      HolyCapital3DScene.prototype._updatePlayer = original;
    }
  }
  check(w.currentRegion === 'capital', 'Start in capital');
  verifyFlight(w);
  verifyGuardians(w);
  const report = [{ id: 'capital', doors: checkDoors(w) }];
  for (const id of ['kim', 'moc', 'thuy', 'hoa', 'tho']) {
    w.travelToRegion(id);
    const timeout = performance.now() + 25000;
    while (w.travelling || w.curtainEl.classList.contains('active')) {
      check(performance.now() < timeout, 'Timed out ' + id);
      await wait(80);
    }
    check(w.currentRegion === id, id);
    w.introPanTimer = 0;
    w._updateWorldAnimations(0.016, 1);
    const k = w.activeKingdom;
    const visible = k.neighbours.filter((a) => a.rig.group.visible);
    verifyLocals(visible);
    const flyers = visible.filter((a) => a.wings).length;
    check(flyers > 0 && visible.length > flyers, 'Missing flying/walking locals ' + id);
    document.getElementById('btn-world-map').click();
    document.querySelector('[data-quick-spot="nearby-home"]').click();
    enter(w);
    const doors = checkDoors(w);
    check(doors === 4, 'Missing doors ' + id);
    let sampled = new Set(),
      accessible = 0;
    for (const h of k.homes) {
      let found = false;
      for (let n = 0; n < 24; n++) {
        const angle = h.rot + (n * Math.PI) / 12;
        const x = h.x + Math.sin(angle) * (h.r + 1.75),
          z = h.z + Math.cos(angle) * (h.r + 1.75);
        const y = k.getHeight(x, z);
        if (w.physics.collidesHorizontal(x, z, y)) continue;
        w.playerPos.set(x, y + (y < -0.25 ? 3.15 : 0), z);
        const home = nearestHome(k.homes, id, w.playerPos, k.getHeight);
        if (home?.variant !== h.style) continue;
        found = true;
        if (!sampled.has(h.district)) {
          w.isSwimming = y < -0.25;
          enter(w);
          sampled.add(h.district);
        }
        break;
      }
      if (found) accessible++;
    }
    check(accessible === k.homes.length, 'Accessible in ' + id + ': ' + accessible + ' of ' + k.homes.length);
    report.push({ id, flyers, walking: visible.length - flyers, doors, accessible, entered: sampled.size });
  }
  w._placePlayerAtSpot('nearby-home');
  w._updateInteractables();
  w.interactPromptEl.click();
  check(w.interior, 'Last door');
  w.travelToRegion('capital', 'plaza');
  for (let i = 0; i < 300 && w.travelling; i++) await wait(80);
  check(!w.interior && w.currentRegion === 'capital' && w.capitalRoot.visible, 'Map from home');
  return report;
}
