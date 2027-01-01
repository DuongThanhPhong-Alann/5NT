// Run with a disposable save from the world stage, passing the live game.
import {validSave} from '../src/progress/schema.js';
import {realms} from '../src/world/depths/energy.js';
import {FLIGHT_LIMIT} from '../src/world/realmLayout.js';
import {ritualTime,ritualScene,depthShot} from '../src/world/altar.js';
import {wardTime} from '../src/world/depths/ward.js';
import {checkEclipse} from './eclipse.browser.js';
const check=(ok,message)=>{if(!ok)throw Error(message);};
async function arrive(g,id,spot){
  g.travelToRegion(id,spot);
  for(let n=0;n<500&&g.travelling;n++)await new Promise(r=>setTimeout(r,40));
  check(!g.travelling&&!g.contextLost&&g.currentRegion===id,'Travel '+id);
  g._updateInteractables();
}
function use(g,type){
  g._updateInteractables();
  check(g.nearestInteractable?.type===type,'Expected '+type+' near '+g.playerPos.toArray()+' got '+g.nearestInteractable?.type);
  g._triggerInteract(g.nearestInteractable);
}
function walk(g,dx,dz){
  const n=Math.ceil(Math.hypot(dx,dz)/.24);
  const end=g.playerPos.clone();
  end.x+=dx;end.z+=dz;
  for(let j=0;j<n;j++){
    const r=g.physics.moveAndCollide({pos:g.playerPos,velY:g.playerVelY,isGrounded:g.isGrounded,dx:dx/n,dz:dz/n,dt:.03,
      getBaseTerrainY:(x,z)=>g._getGroundHeight(x,z),extraBlockCheck:(x,z)=>g._outsideInterior(x,z)});
    g.playerVelY=r.velY;g.isGrounded=r.isGrounded;
  }
  check(Math.hypot(end.x-g.playerPos.x,end.z-g.playerPos.z)<.4,'Blocked path to '+end.toArray()+' at '+g.playerPos.toArray());
}
function follow(g,path){
  for(const [x,y,z] of path){
    walk(g,x-g.playerPos.x,z-g.playerPos.z);
    check(Math.abs(g.playerPos.y-y)<.4,'Missed landing '+[x,y,z]+' at '+g.playerPos.toArray());
  }
}
function approach(path){
  const [x,y,z]=path.at(-1),[u,,v]=path.at(-2);
  const f=5/Math.hypot(x-u,z-v);
  return [...path.slice(0,-1),[x+(u-x)*f,y,z+(v-z)*f]];
}
function checkAltarLinks(root,age,index,hearts,camera){
  const gate=root.getObjectByName('altar-depths');
  const core=root.getObjectByName('Bạch Nguyên Thạch');
  if(age<ritualTime.finale||age>=ritualTime.depthEnd){
    check(!gate,'Underground shot leaked at '+age);
    return;
  }
  check(gate&&core.material.uniforms.absorb.value===0&&core.material.uniforms.flare.value===0,'White stone charged early');
  camera.updateMatrixWorld();
  for(let i=0;i<5;i++){
    const {launch,arrival,hold}=depthShot(index,i);
    const stone=root.getObjectByName('Ngũ Hành Thạch '+(i+1));
    const heart=gate.getObjectByName('depth-heart-'+i);
    const ray=gate.getObjectByName('depth-stream-'+i);
    check(!root.getObjectByName('stone-conduit-'+i).visible,'Mixed stages '+i);
    check(heart.material.uniforms.charge.value===hearts.flow(i),'Wrong heart current '+i);
    check(ray.visible===(age>launch&&age<hold+.27),'Underground beam timing '+age+' '+i);
    if(!ray.visible)continue;
    const u=ray.material.uniforms;
    check(u.element.value===i&&u.strength.value>0,'Wrong or missing element '+i);
    check(u.front.value>0&&(u.front.value===1)===(age>=arrival),'Underground contact '+age);
    const origin=ray.parent.localToWorld(u.source.value.clone());
    const target=ray.parent.localToWorld(u.sink.value.clone());
    check(origin.y<0&&origin.distanceTo(heart.getWorldPosition(origin.clone()))<.0001,'Heart origin '+i);
    check(target.distanceTo(stone.getWorldPosition(target.clone()))<.0001,'Wrong receiving stone '+i);
    if(age>=arrival){
      for(const point of [origin,target]){
        const p=point.project(camera);
        check(Math.abs(p.x)<1&&Math.abs(p.y)<1&&p.z<1,'Pair outside frame '+age+' '+i);
      }
    }
  }
}

export async function checkDepths(g){
  const d=g.defense.sim, results=[];
  for(const [i,[id]] of realms.entries()){
    await arrive(g,id,'depths');
    for(let j=0;j<36;j++)g._updatePlayer(.05,g.clock.elapsedTime+j*.05);
    const k=g.activeKingdom,p=g.playerPos.clone(),physics=g.physics;
    const {shield}=k.grid;
    check(k.grid.i===i&&shield.parent===k.root&&k.root.getObjectsByProperty('name','realm-shield').length===1,'Single shield '+id);
    check(!k.root.getObjectByName('temple-circuit'),'Outdoor circuit '+id);
    shield.geometry.computeBoundingBox();
    const {min,max}=shield.geometry.boundingBox;
    check(min.y< -270&&max.y>FLIGHT_LIMIT&&Math.min(-min.x,max.x,-min.z,max.z)>=k.boundaryRadius,'Coverage '+id);
    g.renderer.render(g.scene,g.camera);
    check(g.renderer.info.programs.every(p=>p.diagnostics?.runnable!==false),'Shield shader '+id);
    check(!g.physics.collidesHorizontal(p.x,p.z,p.y),'Blocked threshold '+id);
    use(g,'depths');
    const room=g.interior;
    check(room?.depths&&room.v.i===i,'Interior '+id);
    check(room.root.getObjectsByProperty('name','Ngũ Hành Thạch '+(i+1)).length===1,'Single heart '+id);
    check(!room.root.getObjectByName('Bạch Nguyên Thạch'),'White stone outside capital '+id);
    const circuits=room.root.getObjectsByProperty('name','temple-circuit');
    const stone=room.gem.material.uniforms;
    const flowing=()=>stone.charge.value>0&&circuits.every(m=>m.visible&&m.material.uniforms.energy.value===stone.charge.value);
    check(!k.root.visible&&circuits.length===2,'Temple circuit '+id);
    let elapsed=0;
    const advance=seconds=>{
      for(let k=0;k<seconds*20;k++)room.update(elapsed+=.05,.05);
    };
    advance(.15);
    const low=stone.charge.value;
    check(flowing()&&low<.5&&!shield.visible,'Passive current '+id);
    const initial=circuits.map(m=>m.material.uniforms.phase.value);
    check(room.v.state===0,'Sleep '+id);
    const [entry,left,right]=room.paths,west=approach(left),east=approach(right);
    check(g._outsideInterior(60,-60)===(id==='thuy'||id==='hoa'),'Bridge boundary '+id);
    follow(g,entry.slice(2,-1));
    follow(g,west);
    d.altar.hearts.levels[i]=100;
    for(let j=0;j<4;j++)use(g,'relay');
    advance(.1);
    check(room.v.power===0&&flowing(),'Empty reserve interrupted current '+id);
    advance(3);
    check(flowing()&&stone.charge.value<low&&circuits.every((m,j)=>m.material.uniforms.phase.value>initial[j]),'Depleted current '+id);
    check(room.v.state===4,'Protect '+id);
    g.renderer.render(g.scene,g.camera);
    check(g.renderer.info.programs.every(p=>p.diagnostics?.runnable!==false),'Shader '+id);
    check(d.altar.hearts.levels[i]<20,'Depletion '+id);
    k.grid.update(6);
    check(shield.material.uniforms.strength.value<.3,'Weakened shield '+id);
    check(g.progress.current.hearts[i]===0,'Save drain '+id);
    follow(g,west.reverse());
    follow(g,[entry.at(-1)]);
    g._updatePlayer(.05,elapsed);
    const beforeCast=d.altar.snapshot();
    use(g,'heart');
    advance(.95);
    const beam=room.root.getObjectByName('weapon-stream-'+i),u=beam.material.uniforms;
    const arm=g.playerRig.leftArm,hand=arm.localToWorld(g.playerPos.clone().fromArray(arm.userData.grip));
    check(beam.visible&&u.front.value>0&&u.front.value<1,'Travelling beam '+id);
    check(u.source.value.distanceTo(hand)<.0001&&u.sink.value.equals(room.gem.position),'From hand to stone '+id);
    check(!k.ward.running&&!shield.visible&&flowing()&&stone.charge.value<low&&stone.shine.value===0,'Premature activation '+id);
    advance(.8);
    check(u.front.value===1&&beam.visible&&room.gem.material.uniforms.shine.value>0,'Contact '+id);
    check(g.progress.current.awakened&(1<<i),'Saved activation '+id);
    check(beforeCast.join()===d.altar.snapshot().join(),'Local ritual charged capital '+id);
    const start=g.camera.position.clone();
    advance(2);
    g.wardView.render();
    check(!k.root.visible&&room.root.visible&&g.camera.position.equals(start),'Camera or room leak '+id);
    check(k.root.getObjectByName('ward-supply').visible&&!k.root.getObjectByName('ward-links').visible,'Delivery '+id);
    advance(3);
    check(k.root.getObjectByName('ward-links').visible&&!shield.visible,'Resonance '+id);
    advance(2);
    check(shield.visible&&shield.material.uniforms.front.value<1,'Expanding membrane '+id);
    g.wardView.render();
    advance(4);
    g.wardView.render();
    check(g.wardView.panel.hidden&&shield.material.uniforms.front.value===1,'Ward closed '+id);
    check(room.v.power===1&&room.v.output>.95&&flowing(),'Restore '+id);
    check(g.progress.current.hearts[i]===100&&validSave(g.progress.current),'Save '+id);
    check(Math.abs(g.progress.current.position[0]-p.x)<.01,'Interior saved as outside '+id);
    document.querySelector('.depth-status .altar-cast').click();
    advance(1);
    const leader=room.root.children.find(n=>n.userData.sovereign);
    const sleeve=leader.getObjectByName('left-arm');
    check(flowing()&&stone.charge.value>.95,'Second cast interrupted current '+id);
    check(leader.visible&&beam.visible&&sleeve.localToWorld(hand.fromArray(sleeve.userData.grip)).distanceTo(u.source.value)<.0001,'Royal hand '+id);
    advance(1);
    check(beam.visible&&u.front.value===1&&k.ward.running,'Royal contact '+id);
    advance(wardTime.end);
    check(!leader.visible&&!beam.visible,'Royal cleanup '+id);
    follow(g,east);
    use(g,'summon');
    advance(.4);
    check(room.v.state===3,'Awake '+id);
    const button=document.querySelector('.depth-status button');
    const before=g.camera.position.clone();
    button.click();
    room.camera();
    check(before.distanceTo(g.camera.position)>1,'Observer '+id);
    button.click();
    follow(g,east.reverse());
    follow(g,entry.slice(0,-1).reverse());
    use(g,'leave_home');
    check(g.physics===physics&&p.distanceTo(g.playerPos)<.1&&k.root.visible,'Exit '+id);
    check(!document.querySelector('.depth-status'),'Leaked HUD '+id);
    k.grid.update(6);
    check(shield.material.uniforms.strength.value>.95&&shield.visible,'Restored shield '+id);
    check(!g.scene.getObjectByName('temple-circuit'),'Circuit after exit '+id);
    results.push([id,room.beast.count,Math.round(max.x)]);
  }
  await checkEclipse(g);
  await arrive(g,'capital','mandala');
  for(let i=0;i<5;i++){
    await arrive(g,'capital','stone-'+i);
    d.altar.levels[i]=5;
    use(g,'sanctum');
    const party=g.capitalRoot.getObjectByName('ritual-companions');
    for(let j=0;j<=Math.ceil(ritualTime.end/.05);j++){
      d.tick(.05,g.envSystem.worldHour,g.playerPos);
      if(j%20===0){
        g.defense.city.update(.05,d.time,d,null);
        g.defense.camera(.05);
        const age=d.altar.ritual?.age??-1;
        const scene=ritualScene(age);
        checkAltarLinks(party.parent,age,i,d.altar.hearts,g.camera);
        check(party.children.length===(scene?1:0),'Caster count '+age);
        if(scene){
          check(party.children[0].name==='casting-'+scene.index,'Element order '+age);
          const beam=party.parent.getObjectByName('weapon-stream-'+scene.index);
          check(beam.visible===(scene.elapsed>ritualTime.launch&&scene.elapsed<ritualTime.hold+.27),'Beam timing '+age);
        }
        const conduit=party.parent.getObjectByName('stone-conduit-'+i);
        check(conduit.visible===(age>ritualTime.flow&&age<ritualTime.burst+.7),'Convergence '+age);
        if(age>=0&&age<ritualTime.burst)check(d.altar.levels[i]===5,'Early activation '+i);
      }
    }
    g.defense.camera(.05);
    check(!party.visible&&!party.children.length&&!g.defense.altarView.panel.classList.contains('cinematic'),'Ritual cleanup '+i);
    check(!d.altar.ritual&&d.altar.levels[i]===100&&d.altar.boost[i]>0,'Capital reinforcement '+i);
  }
  return results;
}
