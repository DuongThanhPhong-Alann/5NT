import * as T from 'three';
import {releaseObject} from '../../graphics/sceneTools.js';
import {depthRadius,depthShot,ease,ritualColors,ritualTime as times,vertices} from '../altar.js';
import {group,mesh,mist,runes,sculpt,tau,vec} from '../celestialArt.js';
import {stream} from '../aether.js';
import {heartPedestal,heartStone} from './heart.js';
import {circuit} from './flow.js';

// The stone floor falls into shadow as the wells open. Keep the engraved
// seals, faceted gems and incoming rays bright, even at noon.
function altarShadow(root){
  const opacity={value:0};
  const disk=mesh(root,new T.CircleGeometry(310,96),new T.ShaderMaterial({
    uniforms:{opacity},transparent:true,depthWrite:false,
    vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform float opacity;
      varying vec2 p;
      void main(){
        float r=length(p);
        float a=(.52+.26*smoothstep(24.,108.,r))*(1.-smoothstep(194.,305.,r));
        gl_FragColor=vec4(.004,.009,.034,opacity*a);
        #include <colorspace_fragment>
      }`
  }),0,2.06,0);
  disk.rotation.x=-Math.PI/2;
  disk.renderOrder=-5;
  return age=>{
    opacity.value=ease(times.finale-.48,times.finale+.38,age)*(1-ease(times.collect,times.burst,age));
    disk.visible=opacity.value>0;
  };
}

// Draw a circular opening after the opaque paving, before the sunken
// pedestal. Only this disk resets depth, so its rim clips the room below.
function aperture(root,color){
  const u={tint:{value:new T.Color(color)},clock:{value:0},strength:{value:0}};
  const disk=mesh(root,new T.CircleGeometry(16.5,96),new T.ShaderMaterial({
    uniforms:u,transparent:true,depthWrite:true,depthFunc:T.AlwaysDepth,
    vertexShader:`
      varying vec2 point;
      void main(){
        point=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position.z=gl_Position.w;
      }`,
    fragmentShader:`
      uniform vec3 tint;
      uniform float clock,strength;
      varying vec2 point;
      void main(){
        float r=length(point),a=atan(point.y,point.x);
        float depth=log(.07+r);
        float strand=sin(13.*a+depth*8.-clock+1.8*sin(a*6.+clock*.37));
        float wave=pow(.5+.5*cos(depth*26.-clock*3.+strand),5.);
        float edge=exp(-abs(.968-r)*140.)+exp(-abs(.776-r)*192.);
        float lip=smoothstep(.52,1.,r);
        vec3 c=vec3(.007,.011,.031)+tint*(.035+lip*(.15+.14*strand+.24*wave)*strength);
        c+=edge*(tint+vec3(.74,.54,.27));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`
  }));
  disk.rotation.x=-Math.PI/2;
  disk.renderOrder=-4;
  return u;
}

function link(parent,light,selected,i){
  const {x,z}=vertices[i],color=ritualColors[i],cue=depthShot(selected,i);
  const gate=group(parent,x*depthRadius/53,2.4,z*depthRadius/53);
  const well=aperture(gate,color);
  const room=group(gate,0,-16,0);
  const base=sculpt(room,.35);
  heartPedestal(base,base,i);
  const seat=base.finish();
  seat.material.transparent=true;
  seat.material.color.setScalar(.52);
  seat.castShadow=false;
  seat.renderOrder=-3;
  const {gem,u}=heartStone(room,i,light);
  gem.name='depth-heart-'+i;
  const rim=runes(gate,14.35,.06,color,42);
  const glyphs=runes(room,8.2,4.55,color,26);
  const motes=mist(room,10,19,color,110);
  // The local trickle continues underneath the outgoing spell.
  const veins=circuit(room,color);
  for(let k=0;k<6;k++){
    const a=tau*k/6;
    const point=(r,y,turn)=>[r*Math.sin(a+turn),y,r*Math.cos(a+turn)];
    veins.line([[0,12,0],point(4,8,.1),point(6,4,.29),point(11,3,.65)],.095,k*1.4,16);
  }
  const circulate=veins.finish(8);
  const beam=stream(parent,i,color,1.35,false,cue);
  beam.obj.name='depth-stream-'+i;
  const source=vec();
  return (age,dt,power,stone)=>{
    const open=ease(times.finale,times.finale+.9,age)*(1-ease(cue.hold+.28,times.depthEnd,age));
    gate.visible=open>0;
    gate.scale.setScalar(open);
    const pulse=ease(cue.launch-.56,cue.launch,age)*(1-ease(cue.hold,cue.hold+.27,age));
    const clock=age-times.finale;
    well.clock.value=clock;
    well.strength.value=.52+.58*power+.45*pulse;
    rim.rotation.z=-clock*.29;
    glyphs.rotation.z=clock*.54;
    motes.rotation.y=clock*.48;
    motes.material.size=.19+.21*pulse;
    circulate(dt,power,.33*pulse);
    gem.rotation.y=clock*(.14+.14*power);
    u.spin.value=gem.rotation.y;
    u.clock.value=clock*(.48+power)+ease(cue.launch-.56,cue.hold,age)*2;
    u.charge.value=power;
    u.shine.value=(.42+.63*power)*pulse;
    // Endpoints share the altar's local frame, even as the gateway opens
    // and the receiving stone bobs and recoils on impact.
    const target=stone.gem.position;
    if(open>0)parent.worldToLocal(gem.getWorldPosition(source));
    if(age>=cue.arrival)stone.u.contact.value.subVectors(source,target).normalize();
    beam.u.widthScale.value=1.35+.73*ease(times.wide-1.3,times.wide-.8,age);
    beam.update(source,target,.48+.78*power,age,dt);
  };
}

export function altarLinks(root,light){
  let active=null;
  const shadow=altarShadow(root);
  return (ritual,hearts,stones,dt)=>{
    const age=ritual?.age??-1;
    shadow(age);
    if(active&&(active.ritual!==ritual||age>=times.depthEnd)){
      releaseObject(active.parent);
      active=null;
    }
    if(age<times.finale||age>=times.depthEnd)return;
    if(!active){
      const parent=group(root);
      parent.name='altar-depths';
      active={parent,ritual,links:vertices.map((_,i)=>link(parent,light,ritual.index,i))};
    }
    active.links.forEach((update,i)=>update(age,dt,hearts.flow(i),stones[i]));
  };
}
