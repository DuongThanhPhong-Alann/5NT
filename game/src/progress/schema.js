import { realmRadius, FLIGHT_LIMIT } from '../world/realmLayout.js';
import { crafts } from '../data/localGoods.js';
// The whole party shares the campaign. Weapon ownership follows the completed
// story step, so inventory copies cannot grant extra stones or weapons.
import { FIRE_QUESTS } from '../data/fireQuests.js';
import { EMBER_QUESTS } from '../data/emberQuests.js';

export const FINAL_STEP = FIRE_QUESTS.length;
export const STONE_STEP = FIRE_QUESTS.findIndex(q => q.prop === 'stone') + 1;
export const EMBER_START = STONE_STEP - 1 - EMBER_QUESTS.length;

export function upgradeSave(save) {
  if (save.version !== 1) return save;
  // Preserve an already claimed stone or forged bow. The new chapter is replayable.
  const completed = save.completed > EMBER_START ? save.completed + EMBER_QUESTS.length : save.completed;
  return { ...save, version: 2, completed, stage: 0, replay: false };
}
const elements = ['kim','moc','thuy','hoa','tho'];
const regions = ['capital', ...elements, 'umbra', 'void'];
const resources = ['rice','carrot','radish','potato','tomato','cucumber','pumpkin',
  'watermelon','strawberry','grape','apple','orange','peach','sunflower','lavender',
  'rose','tulip','fish','meat',...crafts.map(it=>it.id)];
const count = (n, max = 1e9) => Number.isSafeInteger(n) && n >= 0 && n <= max;
function validBag(value) {
  return value && typeof value === 'object' && !Array.isArray(value) &&
    Object.entries(value).every(([id,n]) => resources.includes(id) && count(n));
}
function validHonors(h) {
  if (h === undefined) return true;
  return h && ['xp','fame','trust','victories'].every(key=>count(h[key])) &&
    count(h.rites,7) && count(h.bonds,31) && count(h.seals,15);
}
export function validSave(data) {
  if (!data || !validHonors(data.honors) || ![1,2].includes(data.version) || !elements.includes(data.elementId) ||
      typeof data.name !== 'string' || !data.name.trim() || data.name.length > 24 ||
      /[<>\x00-\x1f]/.test(data.name) || typeof data.alt !== 'boolean' ||
      !count(data.weaponTier,5) || data.weaponTier < 1 || !count(data.completed, data.version === 1 ? 20 : FINAL_STEP) ||
      !validBag(data.inventory) || !validBag(data.storageVault) || !count(data.playerGold) ||
      !count(data.magicResearchLv) || !regions.includes(data.region) ||
      typeof data.fruit !== 'boolean' || typeof data.flying !== 'boolean' ||
      !count(data.flags,7) || !Number.isFinite(data.facing) ||
      !Array.isArray(data.position) || data.position.length !== 3 || !data.position.every(Number.isFinite) ||
      typeof data.outfit !== 'string' || !/^[\w-]{0,80}$/.test(data.outfit)) return false;
  if(data.awakened!==undefined && !count(data.awakened,31))return false;
  if(data.voidSeal!==undefined && typeof data.voidSeal!=='boolean')return false;
  if(data.umbraWard!==undefined && typeof data.umbraWard!=='boolean')return false;
  for (const levels of [data.stones,data.hearts]) {
    if (levels !== undefined && (!Array.isArray(levels) || levels.length !== 5 ||
        !Array.from(levels).every(n => Number.isFinite(n) && n >= 0 && n <= 100))) return false;
  }
  if (data.version === 2 && (!count(data.stage, (FIRE_QUESTS[data.completed]?.steps?.length ?? 1) - 1) ||
      typeof data.replay !== 'boolean' ||
      (data.replay && (data.completed < EMBER_START || data.completed >= STONE_STEP - 1)))) return false;
  const [x,y,z] = data.position;
  if(data.region==='capital') return Math.hypot(x,z)<=2246 && y>=-100 && y<=240;
  return Math.hypot(x,z)<=realmRadius(data.region)+.01 && y>=-340 && y<=FLIGHT_LIMIT+1;
}
