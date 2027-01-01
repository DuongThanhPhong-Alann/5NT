import test from 'node:test';
import assert from 'node:assert/strict';
import {Group,Matrix4,Vector3} from 'three';
import {prisoner} from '../src/world/void/prisoner.js';

test('Six wings and ten distinct chains stay attached while the captive moves',()=>{
  const monster=prisoner(new Group());
  assert.deepEqual(monster.wings.map(w=>w.arm.name),
    ['angel-0','angel-1','angel-2','demon-0','demon-1','demon-2']);
  assert.deepEqual(monster.chains.map(c=>c.links.material.color.getHex()),[
    0xff1732,0xff9221,0xffdf2f,0xa4ff25,0x236bff,
    0x96062d,0x9ca8b8,0x047138,0xb742ff,0xc74909
  ]);

  const matrix=new Matrix4(),point=new Vector3();
  for(const [t,force,locked] of [[1,0,false],[2,.5,false],[4,1,true],[5,0,true]]){
    monster.update(t,force,locked);
    for(const {from,to,links} of monster.chains){
      const prev=from.clone().add(monster.root.position);
      for(let i=0;i<links.count;i++){
        links.getMatrixAt(i,matrix);
        point.setFromMatrixPosition(matrix);
        const step=point.distanceTo(prev);
        assert.ok(i===0?step<.6:step>.7&&step<1.05,links.name+' at link '+i);
        prev.copy(point);
      }
      assert.ok(prev.distanceTo(to)<.6,links.name+' at anchor');
    }
  }
});
