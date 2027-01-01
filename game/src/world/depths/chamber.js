import * as T from 'three';
import {WorldPhysics3D} from '../physics3D.js';
import {group,vec,runes,mist} from '../celestialArt.js';
import {sanctuaryLight} from '../gemstone.js';
import {pillar} from '../aether.js';
import {palette} from '../altar.js';
import {Vigil,realms} from './energy.js';
import {guardian} from './guardians.js';
import {hall} from './hall.js';
import {heartStone} from './heart.js';
import {circuit} from './flow.js';

// Both the playable interior and the altar film use the same space. Only
// the playable room advances Vigil, changes reserves or attaches controls.
export function chamber(w,i,hearts){
  const title=realms[i][1];
  const c=palette[i], v=new Vigil(i,hearts);
  const physics=new WorldPhysics3D(),root=new T.Group(), fx=group(root);
  root.name=title;
  const temple=hall(root,physics,i,w.isPhone);
  const beast=guardian(i,w.isPhone);
  root.add(beast.root);
  physics.addCylinder(beast.root.position.x,beast.root.position.z,[6.4,5.1,5.26,7.78,11.3][i],0,13);
  const light=sanctuaryLight(w,vec(0,12,0));
  const {gem,u}=heartStone(fx,i,light);
  u.charge.value=v.output;
  const bolts=circuit(fx,c);
  for(let k=0;k<8;k++){
    const a=k*Math.PI/4;
    bolts.line([[0,12,0],[2*Math.sin(a),7,2*Math.cos(a)],[1.2*Math.sin(a+.91),5,1.2*Math.cos(a+.91)],
      [0,3.8,0],[4*Math.sin(a),3.7,4*Math.cos(a)]],.17);
  }
  // Feed each of the visible supports from inside the stone. These filaments
  // continue independently of the temporary ray from a caster's hand.
  for(const [j,{x,y,z}] of temple.lights.entries()){
    bolts.line([[0,12,0],[x*.22,9.2,z*.22],[x*.58-z*.065,7.6,z*.58+x*.065],
      [x*.88,6.5,z*.88],[x*.98,5.25,z*.98],[x,y,z]],.14,j*1.6,64);
  }
  const discharge=bolts.finish(9);
  const rays=temple.lights.map(()=>pillar(fx,c,[49,41,58,63,52][i]));
  const seal=runes(fx,7.6,4.51,c,32);
  const aura=mist(fx,9,13,c,145);
  const torch=new T.PointLight(c,500,66);
  torch.position.set(0,10,4);
  root.add(torch);
  const bounce=new T.PointLight([0xffc983,0x95ffae,0x55ccff,0xff572a,0xffc45a][i],490,72);
  bounce.position.set(12,18,-29);
  root.add(bounce);
  const fog=new T.FogExp2([0x352837,0x113c32,0x0b4661,0x461f28,0x392634][i],.0086);

  return {root,fx,physics,temple,beast,gem,u,v,fog,
    illuminate(){
      const {scene,sunLight:sun,hemiLight:hemi}=w;
      scene.background=fog.color;
      scene.environmentIntensity=.36;
      sun.position.set(-41,53,17);
      sun.target.position.set(0,0,-6);
      sun.target.updateMatrixWorld();
      sun.color.setHex([0xffe4bc,0xfff0cf,0xcfecff,0xffdfbf,0xffe3bb][i]);
      sun.intensity=2.3;
      hemi.color.setHex(0xcedfff);
      hemi.intensity=.72;
    },
    animate(t,dt,pos,pulse,reacting){
      const p=v.output;
      temple.update(t,dt,p,pulse);
      beast.update(t,dt,v,pos);
      light.update(fx);
      gem.rotation.y+=dt*(.052+.12*p+.54*pulse);
      u.spin.value=gem.rotation.y;
      u.charge.value=p;
      u.shine.value=pulse;
      u.clock.value+=dt*(.28+p*1.21+pulse*2.3);
      torch.intensity=440*p+740*pulse;
      bounce.intensity=240+380*p+300*v.wake;
      discharge(dt,p,pulse);
      seal.rotation.z+=dt*(.1+p*.25+pulse);
      seal.material.opacity=.24+.73*p;
      aura.position.copy(beast.face);
      aura.position.y-=4;
      aura.rotation.y=t*(.26+i*.042);
      aura.material.size=reacting?.39:.16;
      rays.forEach((beam,k)=>beam(temple.lights[k],t,.12*p+.12*p*Math.sin(t+k)**2+.45*pulse));
    },
    dispose:light.dispose
  };
}
