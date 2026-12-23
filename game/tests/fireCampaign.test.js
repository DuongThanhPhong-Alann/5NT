import test from 'node:test';
import assert from 'node:assert/strict';
import { FIRE_QUESTS } from '../src/data/fireQuests.js';
import { EMBER_QUESTS } from '../src/data/emberQuests.js';
import { ELEMENTS, KINGDOM_NPCS } from '../src/data/loreData.js';
import { EMBER_START, FINAL_STEP, STONE_STEP, upgradeSave, validSave } from '../src/progress/schema.js';

const legacy = {
  version:1, elementId:'hoa', name:'Viêm Phong', alt:false, weaponTier:4, completed:0,
  flags:1, inventory:{rice:1}, storageVault:{}, playerGold:170, magicResearchLv:2,
  region:'hoa', position:[0,0,-172], facing:1, outfit:'hero_hoa', fruit:true, flying:false
};

test('the five hearths precede the stone, inspection and final forging', () => {
  assert.equal(FINAL_STEP,40);
  assert.equal(STONE_STEP,38);
  assert.equal(EMBER_QUESTS.length,20);
  assert.deepEqual(FIRE_QUESTS.slice(EMBER_START, STONE_STEP-1),EMBER_QUESTS);
  assert.equal(new Set(EMBER_QUESTS.map(q=>q.ember).filter(Boolean)).size,5);
  assert.ok(EMBER_QUESTS.every(q => q.region==='hoa'));
  assert.equal(FIRE_QUESTS.at(-1).requires,'hoa');
  assert.equal(FIRE_QUESTS.at(-1).prop,'forge');
});

test('every objective has dialogue, a real destination and a valid key or puzzle', () => {
  assert.equal(new Set(FIRE_QUESTS.map(q=>q.title)).size,FINAL_STEP);
  for (const quest of FIRE_QUESTS) {
    assert.ok(quest.lines.length && quest.hint, quest.title);
    if (quest.choices) {
      assert.ok(quest.question && quest.retry && quest.choices[quest.answer],quest.title);
    }
    for (const stop of quest.steps ?? [quest]) {
      assert.ok(stop.action,quest.title);
      if (stop.skill !== undefined) {
        for (const el of Object.values(ELEMENTS)) assert.ok(el.skills[stop.skill],quest.title);
      }
      if (stop.npc && quest.region==='hoa') {
        assert.ok(KINGDOM_NPCS.hoa.find(n=>n.id===stop.npc),stop.npc);
      }
      if (!stop.npc && !stop.arrival) {
        assert.ok(stop.at.length===2 && stop.at.every(Number.isFinite) && stop.prop,quest.title);
      }
    }
  }
});

test('old saves keep their stone and bow, while players before the stone enter the new chapter',()=>{
  for (const [old,expected] of [[0,0],[16,16],[17,17],[18,38],[19,39],[20,40]]) {
    const save = { ...legacy, completed:old, weaponTier:old===20?5:4 };
    assert.ok(validSave(save));
    const current = upgradeSave(save);
    assert.equal(current.completed,expected);
    assert.equal(current.weaponTier,save.weaponTier);
    assert.equal(current.fruit,true);
    assert.ok(validSave(current));
    assert.deepEqual(upgradeSave(current),current);
  }
  assert.equal(validSave({...legacy,completed:21}),false);
});

test('checkpoints and replay are restricted to the matching objectives',()=>{
  const base = upgradeSave(legacy);
  for(let completed=0;completed<=FINAL_STEP;completed++) {
    const stages = FIRE_QUESTS[completed]?.steps?.length ?? 1;
    for (let stage=0;stage<stages;stage++) assert.ok(validSave({...base,completed,stage}));
    assert.equal(validSave({...base,completed,stage:stages}),false);
    assert.equal(validSave({...base,completed,replay:true}),completed>=EMBER_START && completed<STONE_STEP-1);
  }
  assert.equal(validSave({...base,completed:FINAL_STEP+1}),false);
});
