import * as T from 'three';
import {centerZ,ease,passage,vertices} from '../world/altar.js';
import {vec} from '../world/celestialArt.js';
import {chamber} from '../world/depths/chamber.js';
import {portalBeam,portalFrame} from '../world/depths/altarLinks.js';
import {releaseObject} from '../graphics/sceneTools.js';

// Render one hall at a time. Neither travel nor entry into an interactive
// room is involved, so the player, AI, save, and altar clock stay in place.
export function undergroundShot(w,index,hearts){
  const scene=new T.Scene();
  const sunLight=new T.DirectionalLight(),hemiLight=new T.HemisphereLight();
  scene.environment=w.scene.environment;
  scene.add(sunLight,sunLight.target,hemiLight);
  const view={scene,sunLight,hemiLight,skyMat:w.skyMat,renderer:w.renderer,isPhone:w.isPhone,playerPos:vec()};
  const hall=chamber(view,index,hearts);
  scene.add(hall.root);
  scene.fog=hall.fog;
  hall.illuminate();
  const beam=portalBeam(hall.fx,index,true);
  let last=0;
  return {scene,index,
    update(t){
      const dt=Math.min(.08,Math.max(0,t-last));
      last=t;
      const power=hearts.flow(index);
      const pulse=ease(passage.open,passage.launch,t)*(.51+.49*power);
      hall.v.output=power;
      hall.v.wake=hall.v.reaction=.62+.38*ease(0,passage.entry,t);
      hall.gem.position.y=12+.5*pulse;
      hall.animate(t,dt,hall.gem.position,pulse,true);
      beam(t,dt,power,hall);
    },
    dispose(){
      hall.dispose();
      releaseObject(hall.root);
    }
  };
}

export function passageCamera({index,elapsed:t,underground},aspect){
  const {position:gate,normal,radial,side}=portalFrame(index,underground);
  const through=gate.clone().addScaledVector(normal,.64);
  if(underground){
    // Start on the heart and its guardian. Pan to include the whole beam
    // before the launch, then follow it into the opening after contact.
    const reveal=ease(.19,passage.launch+.31,t);
    const follow=ease(passage.launch,passage.entry,t);
    const enter=ease(passage.entry+.08,passage.cross,t);
    const shot=vec(11.7,13.2,21).lerp(vec(6.8+follow*2,16.4,29.5),reveal);
    const look=vec(1.5,10.6,0).lerp(vec(8+follow*2.5,12.4,1.7),reveal);
    return {shot:shot.lerp(through,enter),look:look.lerp(gate,enter),
      fit:(1.06+.37*reveal)/aspect,fade:1-ease(0,.28,t)};
  }
  // Open on the same swirling centre. Pull back to frame the exit at
  // screen left and the exact receiving stone at screen right.
  const reveal=ease(passage.cross,passage.exit+.46,t);
  const follow=ease(passage.exit,passage.arrival+.23,t);
  const v=vertices[index];
  const target=vec(v.x,10,v.z);
  const look=gate.clone().lerp(target,.44+.17*follow);
  const shot=look.clone().addScaledVector(side,19.5-follow*1.7).addScaledVector(radial,-5+follow*2);
  shot.y=27.6+follow*1.4;
  const offset=vec(0,0,centerZ);
  return {shot:through.lerp(shot,reveal).add(offset),look:gate.lerp(look,reveal).add(offset),
    fit:1.52/aspect,fade:ease(passage.hold+.22,passage.length,t)};
}
