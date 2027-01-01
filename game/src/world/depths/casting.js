import {stream} from '../aether.js';
import {ease} from '../altar.js';
import {vec} from '../celestialArt.js';
import {castingTime} from './energy.js';

// Grip positions are sampled after the character pose, in the same frame as
// the moving stone. Only a visible, complete stream can report contact.
export function handRay(root,i,color,width=.48){
  const ray=stream(root,i,color,width,false,castingTime),start=vec();
  return (arm,target,age,dt)=>{
    if(!arm){
      ray.obj.visible=false;
      return false;
    }
    const reach=ease(0,castingTime.launch,age)*(1-ease(castingTime.hold,castingTime.hold+.3,age));
    arm.rotation.x=-.22-1.98*reach;
    arm.rotation.z=-.16*(1-reach);
    arm.localToWorld(start.fromArray(arm.userData.grip));
    root.worldToLocal(start);
    ray.update(start,target,1,age,dt);
    return ray.obj.visible&&ray.u.front.value===1;
  };
}
