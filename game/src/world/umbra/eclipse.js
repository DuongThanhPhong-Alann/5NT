import * as T from 'three';
import {soundEngine} from '../../audio/soundEngine.js';
import {stream} from '../aether.js';
import {ease} from '../altar.js';
import {vec} from '../celestialArt.js';
import {wards} from './terrain.js';
import {eclipsePillar} from './eclipsePillars.js';
import {eclipseField,fieldTime} from './eclipseField.js';

const order=[wards[5],...wards.slice(0,5)];
const length=3.65,finale=length*order.length;
export const eclipseTime=Object.freeze({
  appear:.16,launch:1.12,arrival:1.96,hold:2.77,vanish:3.52,length,finale,end:finale+fieldTime.end
});

export function eclipse(k){
  const sites=order.map(d=>{
    const site=eclipsePillar(k,d);
    site.model=k.models.find(model=>model.d===d&&model.rank===2);
    site.beam=stream(k.root,d.i,d.light,.4,false,eclipseTime);
    return site;
  });
  const [center]=sites,field=eclipseField(k,sites);
  const {appear,launch,arrival,hold,vanish,end}=eclipseTime;
  const item=k.use(center.base.clone(),'Khai trận · Pháp trận Nhật Thực',center.d,'eclipse',{},11.6);
  k.stop(center.d.point(0,9),'Pháp trận Nhật Thực',center.d);
  const waypoint=k.waypoints.at(-1);
  const palm=vec(),direction=vec(),grip=vec(),aim=new T.Quaternion();
  const lamp=new T.PointLight(0xffffff,0,12);
  k.root.add(lamp);
  let age,activated,active=null,clock=0;
  const running=()=>age>=0&&age<end;
  const fieldAge=()=>age-finale;
  const close=()=>fieldAge()>=fieldTime.resonance+.78&&fieldAge()<fieldTime.release-.27;

  function dismiss(){
    if(!active)return;
    const {model,beam}=active;
    const g=model.rig.group;
    g.visible=beam.obj.visible=lamp.visible=false;
    g.position.copy(model.pos);
    g.rotation.y=model.d.yaw;
    g.scale.copy(active.restScale);
    active=null;
  }

  function rest(){
    dismiss();
    age=k.progress.ward?end:-1;
    activated=k.progress.ward?sites.length:0;
    lamp.visible=false;
    item.label=(k.progress.ward?'Tái hiện':'Khai trận')+' · Pháp trận Nhật Thực';
    illuminate();
  }

  function illuminate(){
    const a=fieldAge();
    const resonance=ease(fieldTime.resonance,fieldTime.release,a)*(1-ease(fieldTime.release,fieldTime.seal,a));
    const pulse=resonance*(.7+.62*Math.cos(7.6*(a-fieldTime.resonance)));
    sites.forEach((site,n)=>{
      const elapsed=age-length*n;
      const summon=site===active?ease(.02,.41,elapsed)*(1-ease(hold+.14,vanish,elapsed)):0;
      const hit=elapsed-arrival;
      const power=n<activated ? .81+.86*(1-ease(0,.59,hit))+pulse+(n===0?resonance:0) : 0;
      site.update(clock,power,summon);
    });
    // A previously saved ward is the only way to enter the sealed state
    // without playing the six complete, visible hand casts in this visit.
    field.update(clock,activated===sites.length?a:-1,close());
  }

  function cast(site,elapsed,dt){
    if(active!==site){
      dismiss();
      const actor=k.materialize(site.model);
      site.restScale=actor.group.scale.clone();
      active=site;
      lamp.color.setHex(site.d.light);
    }
    const {d,beam,model,feet,focus,scale}=site;
    const actor=model.rig,{group:g,rig}=actor,arm=rig.rightArm;
    const presence=ease(appear,.62,elapsed)*(1-ease(hold+.32,vanish,elapsed));
    const reach=ease(.52,launch,elapsed)*(1-ease(hold,hold+.31,elapsed));
    g.visible=presence>0;
    if(!g.visible){
      lamp.visible=beam.obj.visible=false;
      return false;
    }
    actor.animate(clock,reach*.56);
    rig.group.position.y=.022+.024*Math.sin(clock*2.45);
    g.position.copy(feet);
    g.rotation.y=d.yaw+.89-rig.group.rotation.y;
    g.scale.setScalar(scale*2.1*presence);
    // Aim in the shoulder's frame, then sample the actual animated palm in
    // the same coordinate system as every crystal and the five conduits.
    arm.parent.worldToLocal(k.root.localToWorld(direction.copy(focus)));
    direction.sub(arm.position).normalize();
    grip.fromArray(arm.userData.grip);
    aim.setFromUnitVectors(grip.normalize(),direction);
    arm.quaternion.slerp(aim,reach);
    arm.localToWorld(palm.fromArray(arm.userData.grip));
    k.root.worldToLocal(palm);
    lamp.visible=true;
    lamp.position.copy(palm);
    lamp.position.y+=.57;
    lamp.intensity=presence*(8+reach*54);
    if(elapsed>=launch&&elapsed-dt<launch)soundEngine.playMagicBeamSFX('umbra');
    beam.update(palm,focus,1,elapsed,dt);
    return beam.obj.visible&&beam.u.front.value===1;
  }

  rest();
  const {shield,shell,horizon,beams}=field;
  return {i:5,origin:center.focus,sites,waypoint,item,shield,shell,horizon,beams,
    get age(){return age;},
    get running(){return running();},
    get casting(){return running()&&age<finale;},
    get active(){return active;},
    get activated(){return activated;},
    get close(){return close();},
    start(w){
      if(running()||w.playerPos.distanceTo(center.base)>12)return;
      for(const site of sites)if(site.model.rig)site.model.rig.group.visible=false;
      age=activated=0;
      w.skillMove=w.castView=null;
      w.wardView.start();
      illuminate();
    },
    cancel(){if(running())rest();},
    update(w,t,dt){
      clock=t;
      // Record a courtyard only on approach or when its close-up is due.
      const shot=age>=0&&age<finale?Math.floor((age+dt)/length): -1;
      for(const [j,site] of sites.entries()){
        if(j===shot||site.focus.distanceToSquared(w.playerPos)<120**2)site.reflect(w);
      }
      if(!running()){
        if(activated)illuminate();
        return;
      }
      const before=age;
      age=Math.min(end,age+dt);
      const n=Math.min(sites.length,Math.floor(age/length+1e-10));
      const elapsed=age-n*length;
      // Time selects the shot, never the activation. A missed hand strike
      // cannot advance the order, trigger a transfer or write the save.
      if(n>activated||(n===activated&&n<sites.length&&elapsed>hold)){
        rest();
        w.wardView.stop();
        w._showToast('Nghi thức bị ngắt trước khi tia phép chạm pha lê.');
        return;
      }
      if(n<sites.length){
        const contact=cast(sites[n],elapsed,dt);
        if(n===activated&&contact)activated++;
      }else{
        dismiss();
        if(before<finale+fieldTime.release&&fieldAge()>=fieldTime.release)
          soundEngine.playTeleportChargeSFX('umbra');
        if(fieldAge()>=fieldTime.closed&&!k.progress.ward){
          k.progress.ward=w.umbraWard=true;
          w._saveProgress();
        }
      }
      if(age===end)rest();
      else illuminate();
    }
  };
}
