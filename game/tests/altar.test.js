import test from 'node:test';
import assert from 'node:assert/strict';
import { Altar, centerZ, vertices, ritualTime, sector, waveAge, ritualScene, stoneAge, ritualColors, ritualNames, formation, depthArrival, depthScene, passage } from '../src/world/altar.js';
import { Defense, SHIELD } from '../src/world/defense.js';
import { lotusGeometry, crownHeight } from '../src/world/lotus.js';
import { cutGem, facetMap } from '../src/world/gemstone.js';
import { shadowCuts } from '../src/world/umbra/eclipsePillars.js';

test('Eight sequential castings always follow the same order and precede convergence',()=>{
  const {circle,weapon,summon,ready,launch,arrival,hold,vanish,sceneLength,finale,flow,collect,burst,dome,end}=ritualTime;
  assert.ok(0<circle && circle<weapon && weapon<summon && summon<ready && ready<launch);
  assert.ok(launch<arrival&&arrival<hold&&hold<vanish&&vanish<sceneLength);
  assert.ok(finale<flow&&flow<collect&&collect<burst&&burst<dome&&dome<end);
  assert.equal(ritualScene(-1),null);
  assert.equal(ritualScene(finale),null);
  assert.deepEqual(ritualNames,['Kim','Mộc','Thủy','Hỏa','Thổ','Ánh Sáng','Gió','Sét']);
  assert.equal(new Set(ritualColors).size,8);
  assert.deepEqual(ritualColors.slice(5),[0xfff3ce,0xff83bd,0xce95ff]);
  assert.deepEqual(formation.map(v=>Math.round(Math.hypot(v.x,v.z))),[53,53,53,53,53,22,22,22]);
  assert.equal(ritualColors[0],0xffec21);
  assert.equal(ritualColors[4],0xff850d);
  for(let index=0;index<5;index++){
    const a=new Altar([8,8,8,8,8]),v=vertices[index];
    a.begin(index);
    const r=a.ritual,p={x:v.x,y:1.5,z:centerZ+v.z};
    for(let scene=0;scene<8;scene++){
      for(const time of [0,circle,weapon,summon,ready,launch,arrival,hold,vanish]){
        const age=scene*sceneLength+time;
        assert.equal(a.tick(age-r.age,p),undefined);
        assert.equal(ritualScene(r.age).index,scene);
        assert.equal(formation.filter((_,i)=>stoneAge(r.age,i)>=0).length,scene+(time>=arrival?1:0));
        assert.equal(a.core,8);
        assert.ok(vertices.every((_,i)=>waveAge(r,i)<0));
      }
    }
    for(const age of [finale,flow,collect]){
      assert.equal(a.tick(age-r.age,p),undefined);
      assert.ok(formation.every((_,i)=>stoneAge(r.age,i)>0));
      assert.equal(ritualScene(r.age),null);
    }
    for(let j=0;j<8;j++){
      assert.equal(a.tick(burst+j*.25+.001-r.age,p),j===0?'reinforce':undefined);
      assert.equal(formation.filter((_,i)=>waveAge(r,i)>=0).length,j+1);
      assert.ok(waveAge(r,j)>=0);
    }
    assert.equal(a.tick(end-r.age,p),undefined);
    assert.equal(a.ritual,null);
    assert.equal(a.levels[index],100);
    assert.equal(a.levels.filter(n=>n===8).length,4);
  }
});

test('All five hearts reach their own stone between the last cast and white convergence',()=>{
  const {finale,orbit,circleClosed,relay,depthEnd,flow,collect,burst}=ritualTime;
  for(const [index,v] of vertices.entries()){
    const a=new Altar([2,3,4,5,6],[0,15,40,75,100]);
    const cues=vertices.flatMap((_,i)=>{
      const launch=finale+i*passage.length+passage.launch,arrival=depthArrival(i);
      assert.ok(launch<arrival&&arrival<depthEnd);
      assert.equal(depthScene(launch).index,i);
      assert.equal(depthScene(launch).underground,true);
      assert.equal(depthScene(arrival).index,i);
      assert.equal(depthScene(arrival).underground,false);
      return [launch,arrival];
    });
    assert.equal(depthScene(depthEnd),null);
    assert.ok(depthEnd<flow&&flow<orbit&&orbit<circleClosed&&circleClosed<relay&&relay<collect&&collect<burst);
    const p={x:v.x,y:1.5,z:centerZ+v.z};
    a.begin(index);
    for(const age of [...cues,depthEnd,flow,orbit,circleClosed,relay,collect]){
      assert.equal(a.tick(age-a.ritual.age,p),undefined);
      assert.ok(formation.every((_,i)=>stoneAge(age,i)>0));
      assert.deepEqual(a.snapshot(),[2,3,4,5,6]);
      assert.deepEqual(a.hearts.snapshot(),[0,15,40,75,100]);
      assert.equal(a.hearts.awakened,0);
    }
  }
});

test('A local site cannot invoke the capital formation or repair a capital stone',()=>{
  const a=new Altar([0,0,0,0,0]);
  const site={index:3,pos:{x:1620,y:52,z:-776},radius:19};
  assert.equal(a.begin(4,site),false);
  assert.equal(a.begin(3,site),false);
  assert.equal(a.tick(ritualTime.burst,site.pos),undefined);
  assert.equal(a.ritual,null);
  assert.deepEqual(a.snapshot(),[0,0,0,0,0]);
});

test('The white beam meets the canopy and both rows of petals surround the wall',()=>{
  const geo=lotusGeometry();
  const {layer,position}=geo.attributes;
  const tips=[new Set(),new Set(),new Set()];
  let contact=false,perimeter=0;
  for(let i=0;i<position.count;i++){
    const x=position.getX(i),z=position.getZ(i),y=position.getY(i),k=layer.getX(i);
    if(!k&&Math.abs(y)<.001){
      assert.ok(Math.abs(Math.hypot(x,z)-SHIELD)<.001);
      perimeter++;
    }
    if(!k&&Math.hypot(x,y-crownHeight,z-centerZ)<.001)contact=true;
    if(k&&geo.attributes.uv.getY(i)===1)tips[k].add(Math.round(Math.atan2(x,z)*100));
  }
  assert.ok(contact && perimeter>100);
  assert.equal(tips[1].size,10);
  assert.equal(tips[2].size,10);
  geo.dispose();
});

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
    for(let k=0;k<Math.ceil((ritualTime.end-5)/.05)+1;k++)d.tick(.05,8,null);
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

for(const [name,cuts] of [['capital',[]],['umbra',shadowCuts]])test(name+' · distinct faceted hulls supply finite interior ray intersections',()=>{
  const shapes=new Set();
  for(let i=0;i<(cuts.length||9);i++){
    const {geometry,planes,w,h}=cutGem(i,cuts[i]);
    assert.ok(planes.length>45);
    assert.ok(planes.every(p=>p.w>0));
    const tex=facetMap(planes,32);
    assert.ok(tex.image.data.every(Number.isFinite));
    shapes.add([w,h,planes.length].join('/'));
    geometry.dispose();
    tex.dispose();
  }
  assert.equal(shapes.size,cuts.length||9);
});
