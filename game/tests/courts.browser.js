// Run on a disposable world save. The caller can pause the render loop while
// these deterministic frame samples advance the animation and gameplay clocks.
import { Vector3 } from 'three';
import { courts } from '../src/world/sovereigns.js';
import { ritualTime as time, ritualScene, stoneAge } from '../src/world/altar.js';

function check(ok,message){
  if(!ok)throw Error(message);
}

async function visit(game,id,destination){
  game.travelToRegion(id,destination);
  for(let j=0;game.travelling&&j<400;j++)await new Promise(resolve=>setTimeout(resolve,50));
  check(game.currentRegion===id&&!game.travelling,'Cannot reach '+id+' '+destination);
  game._updateZoneStreaming(true);
  for(let j=0;j<36;j++){
    game._updateWorldAnimations(.03,j*.03);
    game._updatePlayer(.03,j*.03);
  }
  game._snapCameraImmediate();
  game._updateInteractables();
}

export function verifyCasting(parent,age){
  const party=parent.getObjectByName('ritual-companions');
  const core=parent.getObjectByName('Bạch Nguyên Thạch');
  const scene=ritualScene(age);
  const expected=['kim','moc','thuy','hoa','tho','light','wind','thunder'];
  const actors=[];
  party.traverse(n=>{
    if(n.userData.caster)actors.push(n);
    check(!n.userData.sovereign,'Royal character on altar');
  });
  check(party.children.length===(scene?1:0),'Cast leaked at '+age);
  check(core.material.uniforms.absorb.value===0||age>time.collect,'White gem charged early');
  if(scene){
    const {index,elapsed}=scene;
    const station=party.children[0];
    check(station.name==='casting-'+index,'Order '+age);
    check(actors.length===1&&actors[0].userData.caster===expected[index],'Cast '+index);
    const center=core.getWorldPosition(new Vector3()).setY(0);
    const stone=parent.getObjectByName('Ngũ Hành Thạch '+(index+1)).getWorldPosition(new Vector3()).setY(0);
    const feet=station.getWorldPosition(new Vector3()).setY(0);
    const axis=stone.clone().sub(center);
    check(feet.distanceTo(center)>axis.length()&&feet.sub(center).normalize().dot(axis.normalize())>.99999,'Not outside stone '+index);
    const guardian=station.children.find(n=>n.name.startsWith('summon-'));
    check(guardian.position.z<0&&guardian.visible===(elapsed>time.summon&&elapsed<time.vanish),'Guardian '+age);
    check(party.visible===(elapsed>0&&elapsed<time.vanish),'Scene fade '+age);
  }else check(!party.visible&&!actors.length&&!party.getObjectByName('spell-tip'),'Idle summons');
  for(let j=0;j<8;j++){
    const stone=parent.getObjectByName('Ngũ Hành Thạch '+(j+1));
    const target=stone.getWorldPosition(new Vector3());
    const beam=parent.getObjectByName('weapon-stream-'+j);
    const conduit=parent.getObjectByName('stone-conduit-'+j);
    check(!!beam===(j===scene?.index),'Extra weapon stream '+j);
    check(conduit.visible===(age>(j<5?time.flow:time.relay)&&age<time.burst+.7),'Conduit timing '+age);
    if(stoneAge(age,j)<0)check(stone.material.uniforms.shine.value===0,'Early stone '+j);
    if(conduit.visible){
      const {source,sink}=conduit.material.uniforms;
      check(conduit.parent.localToWorld(source.value.clone()).distanceTo(target)<.0001,'Source '+j);
      if(j<5){
        check(Math.abs(Math.hypot(sink.value.x,sink.value.z)-33)<.0001,'Current '+j);
      }else check(conduit.parent.localToWorld(sink.value.clone()).distanceTo(core.getWorldPosition(new Vector3()))<.0001,'Core '+j);
    }
    if(!beam)continue;
    const tip=actors[0].getObjectByName('spell-tip');
    check(tip?.parent.parent===actors[0].getObjectByName('right-arm'),'Grip '+j);
    check(beam.visible===(scene.elapsed>time.launch&&scene.elapsed<time.hold+.27),'Beam timing '+age);
    if(!beam.visible)continue;
    const {source,sink,front}=beam.material.uniforms;
    const start=tip.getWorldPosition(new Vector3());
    const grip=tip.parent.getWorldPosition(new Vector3());
    check(beam.parent.localToWorld(source.value.clone()).distanceTo(start)<.0001,'Origin '+j);
    check(beam.parent.localToWorld(sink.value.clone()).distanceTo(target)<.0001,'Target '+j);
    if(j<5)check(start.clone().sub(grip).normalize().dot(target.clone().sub(start).normalize())>.99999,'Aim '+j);
    else{
      check(tip.parent.name===['Gương Ánh Sáng','Quạt Gió','Gậy Lôi'][j-5],'Wrong relic '+j);
      check(start.distanceTo(grip)>1.5,'Spell emitted from the hand '+j);
    }
    if(scene.elapsed>=time.arrival)check(front.value===1,'Interrupted ray '+j);
  }
}

export async function checkCourts(g){
  const found=new Set(),log=[];
  for(const [id,c] of Object.entries(courts)){
    await visit(g,id,'court');
    const court=g.currentCourt;
    const rulers=court.root.children.filter(n=>n.userData.sovereign);
    check(court.root.visible&&rulers.length===(id==='moc'?1:2),'Population '+id);
    check(g.nearestInteractable?.sovereign,'Arrival interaction '+id);
    for(const [j,person] of rulers.entries()){
      const r=c.rulers[j];
      found.add(r.id);
      check(person.name===r.title&&person.getObjectByName('royal-head'),'Missing head '+r.id);
      if(id==='thuy')check(person.getObjectByName('fish-tail')&&!person.getObjectByName('right-thigh'),'Tail '+r.id);
      else check(person.getObjectByName('right-thigh').userData.shin.rotation.x>1.4,'Knees '+r.id);
      const target=g.interactables.find(it=>it.id===r.id);
      g.playerPos.x=target.pos.x;
      g._updateInteractables();
      check(g.nearestInteractable===target,'Cannot select '+r.id);
      const head=person.getObjectByName('royal-head'),yaw=head.rotation.y;
      court.update(5,.12,g.playerPos);
      check(head.rotation.y!==yaw,'Static '+r.id);
      g._triggerInteract(target);
      g._updateCamera(.1);
      check(g.dialogueQueue?.sovereign===person&&g.dialogueQueue.speaker.includes(r.title),'Audience '+r.id);
      g._closeDialogue();
    }
    log.push(id+' · '+rulers.length);
  }
  check(found.size===9,'Wrong roster');
  for(const [i,id] of ['kim','moc','thuy','hoa','tho','capital'].entries()){
    await visit(g,id,id==='capital'?'stone-0':'altar');
    const {sim,altarView}=g.defense;
    if(id!=='capital'){
      const {root,interactables}=g.activeKingdom;
      check(g.nearestInteractable?.type==='depths','Legacy destination '+id);
      check(!interactables.some(item=>item.type==='sanctum'),'Outdoor altar '+id);
      check(!root.getObjectByName('Bạch Nguyên Thạch')&&!root.getObjectByName('ritual-companions'),'Copied capital '+id);
      altarView.start(i);
      check(!sim.altar.ritual,'Capital ritual in '+id);
      continue;
    }
    const parent=g.capitalRoot;
    const index=i%5;
    check(g.nearestInteractable?.type==='sanctum'&&g.nearestInteractable.index===index,'Missing ritual '+id);
    check(!g.physics.collidesHorizontal(g.playerPos.x,g.playerPos.z,g.playerPos.y),'Blocked landing '+id);
    altarView.camera();
    check(!g.playerRig.group.visible,'Avatar in preview '+id);
    const center=parent.getObjectByName('Bạch Nguyên Thạch').getWorldPosition(new Vector3()).setY(0);
    parent.traverseVisible(n=>{
      if(n.name==='portrait'){
        const dist=n.getWorldPosition(new Vector3()).setY(0).distanceTo(center);
        check(dist>82,'Resident in formation '+id);
      }
    });
    verifyCasting(parent,-1);
    sim.altar.levels[index]=14;
    altarView.refresh();
    check(!altarView.cast.hidden,'Hidden cast button '+id);
    if(i%2)g._triggerInteract(g.nearestInteractable);
    else altarView.cast.click();
    check(sim.altar.ritual?.index===index,'Cannot activate '+id);
    const initial=g.playerPos.clone();
    const samples=Array.from({length:8},(_,j)=>[.35,1.72,2.75,time.ready,4.61,5.31,6.46]
      .map(t=>j*time.sceneLength+t)).flat();
    for(const age of [...samples,time.finale+.1,time.flow+.6,time.circleClosed,time.relay+.6,time.collect+.4,time.burst+.2,time.sky+.4,time.dome+1,time.end+.1]){
      const step=age-sim.altar.ritual.age;
      sim.tick(step,g.envSystem.worldHour,g.playerPos);
      g.defense.city.update(.03,age,sim,null);
      g.defense.camera();
      verifyCasting(parent,age);
      if(age===time.sky+.4){
        const sky=parent.getObjectByName('Bát Thần Thú');
        check(sky.visible&&['kim','moc','thuy','hoa','tho','light','wind','thunder']
          .every(id=>sky.getObjectByName(id)?.visible),'Sky guardians');
      }
      check(sim.altar.levels[index]===(age<time.burst?14:100),'Unexpected repair '+id);
      const scene=ritualScene(age);
      if(scene?.elapsed>5&&scene.elapsed<5.6){
        g.camera.updateMatrixWorld();
        for(const name of ['spell-tip','Ngũ Hành Thạch '+(scene.index+1),'portrait']){
          const obj=name.startsWith('Ngũ')?parent.getObjectByName(name):parent.getObjectByName('ritual-companions').getObjectByName(name);
          const p=obj.getWorldPosition(new Vector3()).project(g.camera);
          check(Math.abs(p.x)<1&&Math.abs(p.y)<1&&p.z<1,'Outside frame '+name+' at '+id+' '+age);
        }
        g.renderer.render(g.scene,g.camera);
        check(g.renderer.info.programs.every(p=>p.diagnostics?.runnable!==false),'Shader '+id);
      }
    }
    check(!sim.altar.ritual&&initial.equals(g.playerPos)&&!altarView.panel.classList.contains('cinematic'),'Cleanup '+id);
    check(g.playerRig.group.visible===(g.cameraMode!=='first'),'Camera restore '+id);
    log.push(id+' · ritual');
  }
  return log;
}
