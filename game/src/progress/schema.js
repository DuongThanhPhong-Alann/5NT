// The whole party shares the campaign. Weapon ownership follows the completed
// story step, so inventory copies cannot grant extra stones or weapons.
export const FINAL_STEP = 20;
export const STONE_STEP = 18;
const elements = ['kim','moc','thuy','hoa','tho'];
const resources = ['rice','carrot','radish','potato','tomato','cucumber','pumpkin',
  'watermelon','strawberry','grape','apple','orange','peach','sunflower','lavender',
  'rose','tulip','fish','meat'];
const count = (n, max = 1e9) => Number.isSafeInteger(n) && n >= 0 && n <= max;
function validBag(value) {
  return value && typeof value === 'object' && !Array.isArray(value) &&
    Object.entries(value).every(([id,n]) => resources.includes(id) && count(n));
}
export function validSave(data) {
  if (!data || data.version !== 1 || !elements.includes(data.elementId) ||
      typeof data.name !== 'string' || !data.name.trim() || data.name.length > 24 ||
      /[<>\x00-\x1f]/.test(data.name) || typeof data.alt !== 'boolean' ||
      !count(data.weaponTier,5) || data.weaponTier < 1 || !count(data.completed, FINAL_STEP) ||
      !validBag(data.inventory) || !validBag(data.storageVault) || !count(data.playerGold) ||
      !count(data.magicResearchLv) || !['capital',...elements].includes(data.region) ||
      typeof data.fruit !== 'boolean' || typeof data.flying !== 'boolean' ||
      !count(data.flags,7) || !Number.isFinite(data.facing) ||
      !Array.isArray(data.position) || data.position.length !== 3 || !data.position.every(Number.isFinite) ||
      typeof data.outfit !== 'string' || !/^[\w-]{0,80}$/.test(data.outfit)) return false;
  const [x,y,z] = data.position;
  return Math.hypot(x,z) <= (data.region === 'capital' ? 2246 : 1100) && y >= -100 && y <= 240;
}
