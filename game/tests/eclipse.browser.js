// Run on a fresh, disposable world save with the normal RAF loop paused.
import {Vector3} from 'three';
import {eclipseTime as time} from '../src/world/umbra/eclipse.js';
import {fieldTime} from '../src/world/umbra/eclipseField.js';
import {FLIGHT_LIMIT} from '../src/world/realmLayout.js';
import {validSave} from '../src/progress/schema.js';

const check=(ok,why)=>{if(!ok)throw Error(why);};
const same=(a,b)=>a.distanceTo(b)<1e-5;

export async function checkEclipse(g){
  const {altar}=g.defense.sim;
  const before=[...altar.hearts.snapshot(),...altar.snapshot()].join();
  g._openWorldMap();
  g.worldMapBody.querySelector('[data-quick-region="umbra"][data-quick-spot="shadow"]').click();
  for(let n=0;n<500&&g.travelling;n++)await new Promise(r=>setTimeout(r,40));
  check(g.currentRegion==='umbra'&&!g.travelling,'Eclipse travel');
  const k=g.activeKingdom,{root,shadow:rite}=k;
  const {sites,beams,shield,shell}=rite;
  g._updatePlayer(.05,0);
  g._updateInteractables();
  check(g.nearestInteractable===rite.item&&!root.getObjectByName('ward-pillars'),'Eclipse landing');
  check(sites.map(s=>s.d.i).join()==='5,0,1,2,3,4'&&beams.length===5,'Six castles');
  const focus=site=>root.worldToLocal(site.gem.getWorldPosition(new Vector3()));
  const lit=site=>site.gem.material.uniforms.charge.value>0;
  const dormant=()=>!sites.some(lit)&&!beams.some(b=>b.ray.visible)&&!shield.visible&&!shell.visible;
  check(dormant()&&!rite.running&&!g.umbraWard,'New game must be dark');
  const actors=()=>sites.filter(s=>s.model.rig?.group.visible);
  const start=()=>g._triggerInteract(rite.item);
  let t=0;
  const advance=target=>{
    while(rite.age<target){
      check(rite.running,'Unexpected interruption at '+t);
      const dt=Math.min(.05,target-rite.age);
      t+=dt;
      rite.update(g,t,dt);
    }
  };
  start();
  check(!actors().length&&dormant(),'No early caster');
  advance(time.arrival+.12);
  g.wardView.stop();
  check(dormant()&&!rite.running&&!actors().length&&!g.umbraWard,'Cancelled rite');
  // An absent hand stream must prevent progress even after its scheduled hit.
  start();
  const first=sites[0].beam,update=first.update;
  first.update=()=>{};
  try{
    advance(time.arrival+.1);
    check(dormant()&&rite.activated===0,'Clock alone lit a crystal');
    rite.update(g,t+=1,1);
    check(!rite.running&&dormant(),'Missed shot was accepted');
  }finally{first.update=update;}

  start();
  for(const [i,site] of sites.entries()){
    const offset=i*time.length;
    advance(offset+time.launch-.1);
    k.community.update(g.playerPos,.05,t,12);
    const {beam,model}=site;
    check(actors().length===1&&actors()[0]===site,'Caster order '+i);
    check(!beam.obj.visible&&!lit(site)&&same(model.rig.group.position,site.feet),'Casting position '+i);
    advance(offset+time.arrival-.1);
    const hand=model.rig.rig.rightArm;
    const palm=root.worldToLocal(hand.localToWorld(new Vector3(...hand.userData.grip)));
    check(same(palm,beam.u.source.value)&&same(focus(site),beam.u.sink.value),'Hand and crystal '+i);
    check(beam.obj.visible&&beam.u.front.value<1&&!lit(site),'Premature contact '+i);
    advance(offset+time.arrival+.1);
    check(beam.obj.visible&&beam.u.front.value===1&&lit(site),'No contact '+i);
    check(sites.every((s,j)=>lit(s)===(j<=i))&&!beams.some(b=>b.ray.visible),'Activation order '+i);
    check(!shield.visible&&!shell.visible&&!g.umbraWard,'Premature ward '+i);
    g.wardView.render();
    check(g.wardView.caption.textContent.includes(site.d.palace),'Camera caption '+i);
  }
  const field=age=>advance(time.finale+age);
  field(fieldTime.send-.1);
  check(!actors().length&&!beams.some(b=>b.ray.visible),'Transfer too early');
  field(fieldTime.arrival-.1);
  for(const [j,{ray}] of beams.entries()){
    check(ray.visible&&ray.material.uniforms.front.value<1,'Missing incoming wave '+j);
    const end=sign=>root.worldToLocal(ray.localToWorld(new Vector3(0,sign*ray.geometry.parameters.height/2,0)));
    check(same(end(-1),focus(sites[j+1]))&&same(end(1),focus(sites[0])),'Missed crystal '+j);
  }
  field(fieldTime.arrival+.3);
  g.wardView.render();
  check(beams.every(b=>b.ray.material.uniforms.front.value===1),'Incomplete convergence');
  field(fieldTime.resonance+1);
  g.wardView.render();
  check(rite.close&&!shield.visible&&!shell.visible,'Amplification');
  field(fieldTime.release+.4);
  check(root.getObjectByName('Nhật Thực · Phóng thích').visible&&!shield.visible,'Central release');
  field(fieldTime.seal+1);
  g.wardView.render();
  check(!g.umbraWard&&!g.progress.current.umbraWard,'Unfinished barrier saved');
  for(const layer of [shield,shell]){
    const p=layer.geometry.attributes.position;
    check(layer.visible&&layer.material.uniforms.front.value<1,'Layer not expanding');
    layer.geometry.computeBoundingBox();
    const {min,max}=layer.geometry.boundingBox;
    check(min.y< -340&&max.y>FLIGHT_LIMIT,'Vertical coverage');
    for(let j=0;j<p.count;j++){
      if(p.getY(j)<=FLIGHT_LIMIT)check(Math.hypot(p.getX(j),p.getZ(j))>=k.boundaryRadius,'Coverage gap');
    }
  }
  field(fieldTime.closed+.1);
  check(g.progress.current.umbraWard&&validSave(g.progress.current),'No valid save on closure');
  field(fieldTime.end);
  g.wardView.render();
  check(!rite.running&&shield.visible&&shell.visible&&g.wardView.panel.hidden,'Eclipse cleanup');
  check(!actors().length&&!beams.some(b=>b.ray.visible),'Transient effect leak');
  start();
  check(dormant(),'Replay carried over active crystals');
  g.wardView.stop();
  check(sites.every(lit)&&shield.visible&&shell.visible&&g.umbraWard,'Lost saved ward on replay');
  check([...altar.hearts.snapshot(),...altar.snapshot()].join()===before,'Elemental energy changed');
  check(g.renderer.info.programs.every(p=>p.diagnostics?.runnable!==false),'Eclipse shader');
  return sites.map(s=>s.d.name);
}
