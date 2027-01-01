// Run with the world loop paused on a fresh, disposable profile.
import {sealTime} from '../src/world/void/conclave.js';
import {ritualTime as time,passage} from '../src/world/altar.js';
import {validSave} from '../src/progress/schema.js';
import {verifyCasting} from './courts.browser.js';

function check(ok,message){if(!ok)throw Error(message);}
async function landed(w,id){
  for(let i=0;w.travelling&&i<500;i++)await new Promise(resolve=>setTimeout(resolve,40));
  check(!w.travelling&&w.currentRegion===id,'Cannot reach '+id);
  w._updateWorldAnimations(.03,1);
  w._updatePlayer(.03,1);
  w._updateInteractables();
  w.defense.refresh();
}

export async function checkVoid(w){
  const d=w.defense,{altar}=d.sim;
  const before=[...altar.snapshot(),...altar.hearts.snapshot(),w.umbraWard].join();
  w._openWorldMap();
  const map=w.worldMapBody;
  const areas=[...map.querySelectorAll('details')];
  check(areas.length===8&&areas.every(a=>!a.open),'Map starts compact');
  for(const id of ['capital','kim','moc','thuy','hoa','tho','umbra','void']){
    const area=map.querySelector('[data-area="'+id+'"]');
    area.querySelector('summary').click();
    check(area.open&&area.querySelector('button').getClientRects().length>0,'Open area '+id);
  }
  await new Promise(resolve=>requestAnimationFrame(resolve));
  check(areas.filter(a=>a.open).length===1,'Only one open area');
  map.querySelector('[data-quick-region="void"]').click();
  await landed(w,'void');
  const s=w.activeKingdom.seal;
  const advance=age=>{
    s.update(age,age-s.age);
    check(s.age===age||age>=sealTime.end,'Interrupted at '+age);
  };
  const {chains,wings}=s.monster;
  check(w.nearestInteractable===s.item&&!w.capitalRoot.visible,'Arrival at altar');
  check(chains.length===10&&new Set(chains.map(c=>c.links.material.color.getHex())).size===10,'Ten chains');
  for(const side of [-1,1])check(wings.filter(a=>a.side===side).length===3,'Wing count');
  check(s.actors.length===14&&new Set(s.actors.map(r=>r.name)).size===14,'Both delegations');
  check(!w.voidSeal&&validSave(w.progress.current),'Initial save');
  s.panel.querySelector('button').click();
  advance(3);
  check(s.actors.every(a=>a.circle.visible&&!a.spell.obj.visible),'Summoning circles');
  advance(sealTime.capital+2.8);
  s.source.render();
  check(s.source.rays.length===9&&w.capitalRoot.parent===w.scene&&!w.capitalRoot.visible,'Capital scene');
  s.cancel();
  check(!s.source&&!w.voidSeal,'Cancellation before reinforcement');
  w._triggerInteract(s.item);
  for(const [start,count] of [[sealTime.capital,9],[sealTime.umbra,6]]){
    advance(start+2.8);
    check(s.source.rays.length===count,'Missing stones');
    s.source.render();
    for(const {ray,pos,end} of s.source.rays){
      check(ray.obj.visible&&ray.u.front.value===1&&end.x===pos.x&&end.z===pos.z&&end.y>pos.y,'Vertical beam');
    }
  }
  advance(sealTime.arrival+.08);
  check(!s.source&&s.column.obj.visible&&s.actors.every(a=>a.gift.obj.visible),'Crossing');
  advance(sealTime.contact+.02);
  check(!w.voidSeal&&s.actors.every(a=>a.spell.u.front.value===1),'Chain contact');
  for(const [i,actor] of s.actors.entries()){
    const socket=chains[i%10].from.clone().add(s.monster.root.position);
    check(socket.distanceTo(actor.spell.u.sink.value)<.001,'Misaligned binding '+i);
    if(i>=5&&i<=7){
      const tip=actor.figure.getObjectByName('spell-tip');
      check(tip.parent.name===['Gương Ánh Sáng','Quạt Gió','Gậy Lôi'][i-5],'Wrong relic at seal '+i);
      tip.getWorldPosition(socket);
      check(actor.spell.u.source.value.distanceTo(w.activeKingdom.root.worldToLocal(socket))<.001,'Relic origin '+i);
    }
  }
  advance(sealTime.lock+.01);
  const save=w.progress.current;
  check(w.voidSeal&&save.voidSeal&&validSave(save)&&save.region==='void','Saved binding');
  check(!validSave({...save,voidSeal:1})&&!validSave({...save,position:[91,0,0]}),'Rejected bad saves');
  check([...altar.snapshot(),...altar.hearts.snapshot(),w.umbraWard].join()===before,'No kingdom resources consumed');
  advance(sealTime.end+.01);
  check(s.age<0&&s.actors.every(a=>!a.gift.obj.visible&&!a.spell.obj.visible&&!a.circle.visible),'Effects cleared');
  w.travelToRegion('capital','stone-0');
  await landed(w,'capital');
  check(!s.panel.isConnected&&w.capitalRoot.visible&&w.skyDome.visible,'Return');
  for(const i of [5,6,7,0]){
    w.travelToRegion('capital','stone-'+i);
    w._updateInteractables();
    check(w.nearestInteractable?.index===i,'Landing '+i);
  }
  const {root,stones}=d.city.matrix;
  check(stones.length===9,'Accessory gems must not add ritual targets');
  const transform=w.camera.matrix.clone();
  for(const [i,name] of ['Kim','Mộc','Thủy','Hỏa','Thổ'].entries()){
    const batch=root.getObjectByName('Ngọc khảm · '+name);
    check(batch.isInstancedMesh&&batch.geometry===stones[i].gem.geometry,'Shared cut '+name);
    check(batch.material.uniforms.charge===stones[i].u.charge,'Linked power '+name);
    let crowns=0;
    for(let j=0;j<batch.count;j++){
      batch.getMatrixAt(j,transform);
      if(transform.elements[13]>15)crowns++;
    }
    check(crowns===4,'Four pillar crystals per element '+name);
  }
  d.altarView.start(0);
  check(altar.ritual?.index===0,'Cast from capital');
  const samples=Array.from({length:8},(_,i)=>[.75,3.15,4.62,5.34].map(t=>i*time.sceneLength+t)).flat();
  const portalSamples=[passage.launch+.12,passage.exit+.19,passage.arrival+.1].map(elapsed=>time.finale+elapsed);
  for(const age of [...samples,...portalSamples,time.flow+.3,time.circleClosed,time.relay+.31,
    time.collect+.15,time.sky+.34,time.dome+2,time.end+.01]){
    d.sim.tick(age-altar.ritual.age,12,w.playerPos);
    d.city.update(.04,age,d.sim,null);
    d.camera();
    d.altarView.refresh();
    verifyCasting(w.capitalRoot,age);
    const river=d.city.matrix.root.getObjectByName('Hải lưu Ngũ Hành');
    if(age===time.circleClosed)check(river.visible&&river.material.uniforms.front.value===1,'Closed current');
    if(age===time.sky+.34){
      const sky=w.capitalRoot.getObjectByName('Bát Thần Thú');
      check(sky.visible&&['kim','moc','thuy','hoa','tho','light','wind','thunder'].every(id=>sky.getObjectByName(id)?.visible),'Sky guardians');
    }
  }
  check(!altar.ritual&&!d.altarView.chamber&&altar.boost[0]>0,'Capital ritual completion');
  w.travelToRegion('void',null,save);
  await landed(w,'void');
  check(w.voidSeal&&w.playerPos.distanceTo(w.activeKingdom.spawnPos)<.1,'Saved return');
  return '10 chains, 6 wings, 14 casters, 15 portals, 8 guardians, both rites and return travel';
}
