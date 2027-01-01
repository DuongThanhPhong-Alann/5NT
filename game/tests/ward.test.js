import test from 'node:test';
import assert from 'node:assert/strict';
import {Group,Vector3} from 'three';
import {HeartNetwork,realms} from '../src/world/depths/energy.js';
import {territoryWard,wardTime} from '../src/world/depths/ward.js';
import {FLIGHT_LIMIT,realmRadius} from '../src/world/realmLayout.js';

test('A stored reserve or a guardian cannot awaken a depleted stone',()=>{
  const network=new HeartNetwork();
  assert.equal(network.active(0),false);
  network.awakened=3;
  network.load(0,100);
  assert.equal(network.active(0),false);
  network.levels[0]=20;
  assert.equal(network.active(0),false);
  assert.equal(network.active(1),true);
});

for(const [i,id] of [...realms.map(([id])=>id),'umbra'].entries()){
  test(id+' · a single source feeds both rings before the barrier closes',()=>{
    const k={root:new Group(),boundaryRadius:realmRadius(id),colliders:[],getHeight:(x,z)=>Math.cos(x+.2*z)*90};
    const origin=new Vector3(71,36,-52);
    const ward=territoryWard(k,i,origin);
    const {posts,shield}=ward;
    const pillars=k.root.getObjectByName('ward-pillars');
    const inscriptions=k.root.getObjectByName('ward-inscriptions');
    const supply=k.root.getObjectByName('ward-supply'),links=k.root.getObjectByName('ward-links');
    const all=[...posts.inner,...posts.outer];
    assert.equal(all.length,18);
    assert.equal(pillars.count,all.length);
    assert.equal(inscriptions.count,all.length);
    assert.equal(k.colliders.length,all.length);
    for(const mesh of [pillars,inscriptions,supply,links,shield])
      assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite));
    // Average the vertices of the first and last tube cross sections.
    function endpoint(mesh,n,end){
      const p=mesh.geometry.attributes.position,v=new Vector3(),start=(n*49+(end?48:0))*9;
      for(let j=0;j<8;j++)v.add(new Vector3().fromBufferAttribute(p,start+j));
      return v.multiplyScalar(1/8);
    }
    all.forEach(({pos,crown},j)=>{
      assert.ok(Math.hypot(pos.x,pos.z)<k.boundaryRadius);
      assert.ok(endpoint(supply,j,false).distanceTo(origin)<.002);
      assert.ok(endpoint(supply,j,true).distanceTo(crown)<.002);
    });
    for(const [j,{crown}] of posts.outer.entries()){
      const offset=posts.inner.length+j*3;
      assert.ok(endpoint(links,offset,false).distanceTo(crown)<.002);
      assert.ok(endpoint(links,offset,true).distanceTo(posts.outer[(j+1)%posts.outer.length].crown)<.002);
      const edge=endpoint(links,offset+1,true);
      assert.ok(Math.abs(Math.hypot(edge.x,edge.z)-k.boundaryRadius-24)<.002);
    }
    const p=shield.geometry.attributes.position;
    for(let j=0;j<p.count;j++){
      const y=p.getY(j),r=Math.hypot(p.getX(j),p.getZ(j));
      if(y<=FLIGHT_LIMIT)assert.ok(r>=k.boundaryRadius);
    }
    shield.geometry.computeBoundingBox();
    assert.ok(shield.geometry.boundingBox.min.y< -340&&shield.geometry.boundingBox.max.y>FLIGHT_LIMIT);
    const {send,arrival,link,seal,closed,end}=wardTime;
    const phase=(t,expected)=>{
      ward.update(t-ward.age,1);
      assert.deepEqual([supply,inscriptions,links,shield].map(obj=>obj.visible),expected);
    };
    ward.update(1,0);
    ward.begin();
    phase(send-.01,[false,false,false,false]);
    phase(arrival-.01,[true,false,false,false]);
    phase(link-.01,[true,true,false,false]);
    phase(seal-.01,[true,true,true,false]);
    phase(closed-.01,[true,true,true,true]);
    assert.ok(shield.material.uniforms.front.value<1);
    phase(end+.1,[true,true,true,true]);
    assert.equal(shield.material.uniforms.front.value,1);
    assert.equal(ward.running,false);
    ward.update(1,0);
    assert.ok([supply,inscriptions,links,shield].every(obj=>!obj.visible));
    ward.update(0,.48);
    assert.equal(shield.material.uniforms.strength.value,.48);
    assert.equal(ward.running,false);
  });
}
