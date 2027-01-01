import * as T from 'three';
import {releaseObject} from '../../graphics/sceneTools.js';
import {depthRadius,depthScene,ease,gateHeight,passage,ritualColors,ritualTime as times,vertices} from '../altar.js';
import {group,mesh,mist,runes,vec} from '../celestialArt.js';
import {stream} from '../aether.js';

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

// The two sides of the same portal share their colour, rotation and clock.
// Positions are local to the underground hall or the capital altar respectively.
export function portalFrame(i,underground){
  if(underground)return {position:vec(18,14.5,3.5),normal:vec(-.78,.06,.63).normalize()};
  const {x,z}=vertices[i];
  const radial=vec(x,0,z).normalize(),side=vec(radial.z,0,-radial.x);
  const position=radial.clone().multiplyScalar(depthRadius).setY(gateHeight);
  const normal=side.clone().multiplyScalar(.67).addScaledVector(radial,-.7).setY(.38).normalize();
  return {position,normal,radial,side};
}

const entrance={launch:passage.launch,arrival:passage.entry,hold:passage.cross};
const exit={launch:passage.exit,arrival:passage.arrival,hold:passage.hold};

export function portalBeam(parent,i,underground){
  const color=ritualColors[i],frame=portalFrame(i,underground);
  const portal=group(parent);
  portal.name=(underground?'portal-entry-':'portal-exit-')+i;
  portal.position.copy(frame.position);
  portal.quaternion.setFromUnitVectors(vec(0,0,1),frame.normal);
  const uniforms={tint:{value:new T.Color(color)},clock:{value:0},hit:{value:0},flash:{value:0}};
  // A moving funnel behind two rings of script. The central flash covers
  // the lens at the crossing, bridging two different world coordinates.
  mesh(portal,new T.CircleGeometry(6.5,96),new T.ShaderMaterial({
    uniforms,side:T.DoubleSide,
    vertexShader:`
      varying vec2 point;
      void main(){
        point=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform vec3 tint;
      uniform float clock,hit,flash;
      varying vec2 point;
      void main(){
        float r=max(.0001,length(point)),a=atan(point.y,point.x);
        float d=-log(r);
        float curl=5.*a+7.*d-clock*3.;
        float wave=cos(curl+1.7*sin(3.*a-5.*d+clock*2.));
        float lens=pow(.5+.5*sin(16.*d+clock*6.+wave),5.);
        float dust=pow(.5+.5*sin(67.*a+3.*sin(curl)),18.);
        float rim=exp(-abs(r-.975)*170.)+exp(-abs(r-.735)*118.);
        float trace=pow(.5+.5*cos(curl+wave),5.);
        float energy=.12+.13*wave+.3*trace+.27*lens+.43*dust*lens;
        vec3 c=vec3(.006,.009,.038)+tint*energy*(.78+hit)*smoothstep(.03,.65,r);
        c*=1.-.74*smoothstep(.69,.78,r);
        c+=(tint+.55)*rim+(tint+.74)*hit*exp(-r*6.);
        c+=flash*(tint+.86)*2.4;
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`
  }));
  const letters=runes(portal,5.58,0,color,32,true);
  letters.position.z=.06;
  const orbit=runes(portal,6.97,0,color,44,true);
  const sparks=mist(portal,7.75,1.2,color,132);
  sparks.rotation.x=Math.PI/2;
  const beam=stream(parent,i,color,.91,false,underground?entrance:exit);
  beam.obj.name=(underground?'depth-stream-':'altar-stream-')+i;
  return (t,dt,power,stone)=>{
    const open=ease(passage.open,passage.launch-.08,t)*(1-ease(passage.hold+.24,passage.length,t));
    portal.visible=open>0;
    portal.scale.setScalar(open);
    const hit=ease(passage.entry,passage.entry+.15,t)*(1-ease(passage.hold,passage.hold+.26,t));
    uniforms.clock.value=t;
    uniforms.hit.value=hit;
    uniforms.flash.value=ease(passage.cross-.22,passage.cross,t)*(1-ease(passage.cross,passage.exit,t));
    letters.rotation.z=.94*t;
    orbit.rotation.z=-.58*t;
    orbit.material.opacity=.62+.36*hit;
    sparks.rotation.y=-1.24*t;
    sparks.material.size=.11+.14*hit;
    const target=stone.gem.position;
    if(!underground&&t>=passage.arrival)stone.u.contact.value.subVectors(portal.position,target).normalize();
    beam.update(underground?target:portal.position,underground?portal.position:target,.58+.68*power,t,dt);
  };
}

// Only the currently receiving element has an exit on the altar. The
// underground half is rendered separately, with the real chamber lights.
export function altarLinks(root){
  let active=null;
  const shadow=altarShadow(root);
  return (ritual,hearts,stones,dt)=>{
    const age=ritual?.age??-1;
    shadow(age);
    const shot=depthScene(age);
    if(active&&(!shot||shot.underground||shot.index!==active.index)){
      releaseObject(active.parent);
      active=null;
    }
    if(!shot||shot.underground)return;
    const {index,elapsed}=shot;
    if(!active){
      const parent=group(root);
      parent.name='altar-portal';
      active={parent,index,update:portalBeam(parent,index,false)};
    }
    active.update(elapsed,dt,hearts.flow(index),stones[index]);
  };
}
