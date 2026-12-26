import test from 'node:test';
import assert from 'node:assert/strict';
import { Altar, centerZ, vertices, ritualTime, sector } from '../src/world/altar.js';
import { Defense } from '../src/world/defense.js';
import { cutGem, facetMap } from '../src/world/gemstone.js';

test('Each source reinforces only its own sector and repairs the live defense once', () => {
  for(const [i,v] of vertices.entries()){
    const events=[];
    const d=new Defense(undefined,(kind)=>events.push(kind),Math.random,[9,9,9,9,9]);
    const a=d.altar;
    d.energy=400;
    const p={x:v.x,y:1.5,z:centerZ+v.z};
    assert.equal(a.begin(i),true);
    assert.equal(a.begin((i+1)%5),false);
    const [left,right,t]=sector(v.x,v.z);
    assert.equal(t<.5?left:right,i);
    for(let k=0;k<100;k++)d.tick(.05,8,p);
    assert.equal(a.core,9);
    assert.equal(d.energy,400);
    for(let k=0;k<112;k++)d.tick(.05,8,null);
    assert.equal(a.ritual,null);
    assert.equal(events.filter(e=>e==='reinforce').length,1);
    assert.equal(a.levels[i],100);
    assert.equal(a.core,27.2);
    assert.ok(a.boost[i]>0 && d.energy>515);
    assert.ok(a.drain(v.x,v.z,1)<1);
    assert.equal(a.fortified,false);
  }
});

test('Breaking contact cancels casting, leaving after contact preserves the ritual',()=>{
  const a=new Altar();
  a.drain(0,-945,87);
  const pos={x:0,y:1.5,z:centerZ-53};
  a.begin(0);
  assert.equal(a.tick(.4,null),'cancel');
  assert.equal(a.snapshot()[0],13);
  a.begin(0);
  a.tick(ritualTime.contact,pos);
  assert.equal(a.tick(ritualTime.burst,null),'reinforce');
  assert.equal(a.ritual.reconnected,true);
  assert.equal(a.fortified,true);
  const save=a.snapshot();
  a.drain(0,945,50);
  assert.deepEqual(a.snapshot(),[100,100,75,75,100]);
  assert.equal(new Altar(save).fortified,true);
});

test('Six different faceted hulls supply finite interior ray intersections',()=>{
  const shapes=new Set();
  for(let i=0;i<6;i++){
    const {geometry,planes,w,h}=cutGem(i);
    assert.ok(planes.length>45);
    assert.ok(planes.every(p=>p.w>0));
    const tex=facetMap(planes,32);
    assert.ok(tex.image.data.every(Number.isFinite));
    shapes.add([w,h,planes.length].join('/'));
    geometry.dispose();
    tex.dispose();
  }
  assert.equal(shapes.size,6);
});
