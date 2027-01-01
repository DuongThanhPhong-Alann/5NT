import assert from 'node:assert/strict';
import test from 'node:test';
import {Vector3,Box3,Group} from 'three';
import {guardian} from '../src/world/depths/guardians.js';
import {beast,origins,shrines} from '../src/world/sacredBeasts.js';
import {HeartNetwork,Vigil,realms} from '../src/world/depths/energy.js';
import {Defense} from '../src/world/defense.js';
import {validSave} from '../src/progress/schema.js';

test('A continuous underground current scales with reserves and only surges on contact',()=>{
  const network=new HeartNetwork();
  const vigil=new Vigil(0,network);
  const low=vigil.output;
  assert.ok(low>0&&low<.5);
  network.load(0,100);
  const empty=new Vigil(0,network);
  assert.ok(empty.output>0&&empty.output<low);
  assert.equal(network.active(0),false);
  assert.ok(empty.start());
  empty.tick(1,9,9);
  assert.ok(empty.output>0&&empty.output<low);
  assert.equal(empty.tick(.1,20,20),'cancel');
  assert.equal(network.levels[0],0);
  assert.ok(empty.output>0);
  empty.start();
  assert.equal(empty.tick(1.45,9,9,0,true),'restore');
  assert.ok(empty.output>low);
  empty.tick(4,9,9);
  assert.ok(empty.output>.98);
  network.load(0,50);
  const half=new Vigil(0,network);
  assert.ok(half.output>low&&half.output<empty.output);
  half.start();
  half.tick(1,9,9);
  assert.equal(half.output,half.flow);
});

test('Living shrine creatures turn their heads with the player, independently of the statues',()=>{
  const host=new Group();
  for(const [id] of [...origins,...shrines]){
    if(id==='wind')continue; // Canvas wing patterns are exercised in the browser.
    const actor=beast(id,0xffd16a,host,3.8);
    const skull=actor.root.getObjectByName('skull');
    assert.ok(skull?.isBone,id);
    actor.animate(1,0,new Vector3(8,2,12));
    assert.ok(skull.rotation.y>0,id);
    actor.animate(3,1,new Vector3(-8,2,12));
    assert.ok(skull.rotation.y<0,id);
    actor.root.updateMatrixWorld(true);
    const skin=actor.root.children.filter(m=>m.isSkinnedMesh);
    for(const m of skin)assert.ok(m.geometry.attributes.position.array.every(Number.isFinite),id);
    skin[0].skeleton.update();
    assert.ok(skin[0].skeleton.boneMatrices.every(Number.isFinite),id);
    skin[0].skeleton.dispose();
  }
});

for(const [i,[id]] of realms.entries()){
  test(id+' · skin weights, articulated motion and finite geometry',()=>{
    const b=guardian(i);
    assert.ok(b.count>45000);
    const near=new Vector3(0,0,7);
    const update=w=>{
      b.update(3,.05,{wake:w,reaction:w,output:1},near);
      b.root.updateMatrixWorld(true);
      b.skeleton.update();
      assert.ok(b.skeleton.boneMatrices.every(Number.isFinite));
    };
    update(0);
    const rest=b.link.clone();
    update(1);
    assert.ok(b.link.distanceTo(rest)>.3);
    const box=new Box3();
    for(const m of b.root.children.filter(n=>n.isSkinnedMesh)){
      const g=m.geometry;
      for(const p of Object.values(g.attributes))assert.ok(p.array.every(Number.isFinite),m.name);
      const w=g.attributes.skinWeight;
      for(let j=0;j<w.count;j++)assert.ok(Math.abs(w.getX(j)+w.getY(j)-1)<.0001);
      m.computeBoundingBox();
      box.union(m.boundingBox);
    }
    assert.ok(box.max.y>3);
    b.skeleton.dispose();
  });

  test(id+' · local depletion, protection, interruption, restoration and return to sleep',()=>{
    const d=new Defense(),a=d.altar,h=a.hearts;
    const vigil=new Vigil(i,h);
    const step=(secs,range=64,contact=false)=>{
      const events=[];
      for(let j=0;j<secs*20;j++){
        const result=vigil.tick(.05,range,range,0,contact);
        if(result)events.push(result);
      }
      return events;
    };
    for(const [n,range] of [61,29,12].entries()){
      step(.25,range);
      assert.equal(vigil.state,n);
    }
    a.levels[i]=5;
    for(let j=0;j<4;j++)assert.ok(h.channel(i,a));
    assert.equal(h.channel(i,a),false);
    assert.equal(h.levels[i],0);
    assert.equal(a.levels[i],100);
    assert.equal(h.snapshot().filter(n=>n===100).length,4);
    step(1);
    assert.equal(vigil.state,3);
    step(2);
    assert.equal(vigil.state,4);
    assert.ok(vigil.output<.2 && h.levels[i]>0);
    assert.ok(a.feed(i)<.5);
    assert.ok(vigil.start());
    assert.equal(vigil.start(),false);
    assert.deepEqual(step(1,21),['cancel']);
    assert.ok(h.levels[i]<21);
    vigil.start();
    assert.deepEqual(step(5,9),['cancel']);
    assert.equal(h.active(i),false);
    vigil.start();
    assert.deepEqual(step(1.3,9,true),[]);
    assert.equal(h.active(i),false);
    assert.deepEqual(step(3.7,9,true),['restore']);
    assert.equal(h.active(i),true);
    assert.equal(h.levels[i],100);
    assert.ok(vigil.output>.94 && a.feed(i)>1);
    step(6);
    assert.equal(vigil.state,0);
    assert.ok(vigil.reaction<.01);
    const copy=new HeartNetwork(h.snapshot());
    copy.load(i,12);
    assert.equal(h.levels[i],100);
  });
}

test('optional energy fields survive a save and reject malformed arrays',()=>{
  const old={version:2,completed:0,stage:0,replay:false,flags:0,elementId:'kim',name:'Lam',alt:false,
    weaponTier:1,outfit:'',region:'capital',position:[0,0,0],facing:0,flying:false,fruit:false,
    inventory:{},storageVault:{},playerGold:0,magicResearchLv:0};
  assert.ok(validSave(old));
  assert.ok(validSave({...old,awakened:31,umbraWard:true}));
  assert.equal(validSave({...old,awakened:32}),false);
  assert.equal(validSave({...old,umbraWard:1}),false);
  for(const key of ['stones','hearts']){
    assert.ok(validSave({...old,[key]:[100,80,4.3,0,10]}));
    for(const levels of [[0,1],[0,0,0,0,-.1],[1,2,3,4,101],[1,2,3,4,NaN],Array(5)])
      assert.equal(validSave({...old,[key]:levels}),false);
  }
});
