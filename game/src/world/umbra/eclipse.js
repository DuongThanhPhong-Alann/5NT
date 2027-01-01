import * as T from 'three';
import {group,mesh,sculpt,runes,mist,tau,vec} from '../celestialArt.js';
import {ease,progress} from '../altar.js';
import {handRay} from '../depths/casting.js';
import {castingTime} from '../depths/energy.js';
import {territoryWard,shadowTint,trails,wardTime} from '../depths/ward.js';
import {soundEngine} from '../../audio/soundEngine.js';

// Leave the facets almost black. Light travels in the fractures and at the
// silhouette so the shape of the stone survives the surge of power.
function obsidian(){
  return new T.ShaderMaterial({
    uniforms:{power:{value:0},clock:{value:0}},
    vertexShader:`
      varying vec3 p,n,eye;
      void main(){
        p=position;
        n=normalMatrix*normal;
        vec4 v=modelViewMatrix*vec4(position,1.);
        eye=-v.xyz;
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader:`
      uniform float power,clock;
      varying vec3 p,n,eye;
      void main(){
        vec3 normal=normalize(n);
        float rim=pow(1.-max(0.,dot(normal,normalize(eye))),2.);
        float glint=max(0.,dot(normal,normalize(vec3(-.6,.4,1.))));
        float seam=abs(sin(8.*p.x+5.*p.z+2.*p.y+.59*sin(16.*p.y)+.22*sin(41.*p.y)));
        float flow=pow(.5+.5*cos(p.y*8.+clock*5.),5.);
        float vein=exp(-8.*seam)*(.39+.85*flow);
        vec3 color=vec3(.023,.005,.047)+vec3(.18,.054,.29)*(pow(glint,5.)+.39*rim);
        color+=power*(vec3(.29,.018,.69)*(.31+rim+vein)+vec3(.51,.2,.55)*(vein+rim*rim));
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`
  });
}

// A crescent of three obsidian stones feeds the eclipse above the avenue.
// The city's quest lock remains an independent gate inside this territory.
export function eclipse(k,d){
  const base=d.point(0,0,.18),root=group(k.root,...base.toArray());
  root.name='Pháp trận Nhật Thực';
  const ink=0x171122,metal=0x654c80,edge=0xad8bce;
  const focus=vec(0,6,0),center=base.clone().add(focus);
  const ward=k.ward=territoryWard(k,5,center);
  const s=sculpt(root,.47);
  s.disc(ink,0,-.22,0,10,.46,9.9,48);
  for(const r of [3.4,4,7.7,9.76])s.ring(metal,0,.05,0,r,.09);
  for(let j=0;j<32;j++){
    const a=tau*j/32,x=Math.sin(a),z=Math.cos(a);
    s.box(j%4?metal:edge,7.2*x,.04,7.2*z,.13,.08,j%4?.81:2.3,0,a);
  }
  for(const sign of [-1,1]){
    const x=sign*8.2;
    s.disc(ink,x,1,-4,1.62,2,1.16,6);
    s.bar(ink,[x,1,-4],[x*.84,10,-4],1.23,.57,6);
    s.bar(metal,[x*.84,10,-4],[x*.47,14,-4],.78,.03,5);
    s.bar(edge,[x*.9,8,-4],[x*.53,11,-4],.35,.03,5);
    for(let j=0;j<5;j++)s.disc(metal,x*(1-.025*j),1.4+j*1.54,-4,1.35-.1*j,.23,1.27-.1*j,6);
    k.physics.addCylinder(x,-4,1.6,d.y,d.y+12);
  }
  s.ring(edge,0,6,-.1,3.2,.16,0,0,.63,4.94);
  s.ring(metal,0,6,-.1,3.6,.23,0,0,3.43,5.05);
  const voidDisk=mesh(root,new T.CircleGeometry(2.5,64),new T.MeshBasicMaterial({
    color:0x070210,side:T.DoubleSide
  }),0,6,0);
  const corona=runes(root,2.81,6,0xe390ff,24,true);
  const outer=runes(root,8.7,.12,shadowTint,48);
  const inner=runes(root,4.8,.13,0xca71ff,24);
  const ash=mist(root,6,13,0xb573ff,190);
  const paths=[];
  const stones=[[-5.7,4,1.7],[0,6.12,1.12],[5.7,4,1.7]].map(([x,y,z],j)=>{
    s.disc(ink,x,.66,z,1.63,1.32,1,6);
    s.disc(metal,x,1.38,z,1.04,.27,1.4,6);
    k.physics.addCylinder(x,z,1.38,d.y,d.y+7);
    const stone=mesh(root,new T.OctahedronGeometry(1),obsidian(),x,y,z);
    stone.scale.set(1.05,j===1?2.27:2,1.05);
    stone.name='Hắc Thạch '+(j+1);
    const path=[stone.position,vec(x,.34,z),vec(x*.68,.19,z*.61-1),vec(x*.27,.19,z*.33),vec(0,.46,0),focus];
    paths.push(path);
    s.curve(0x390653,path.map(p=>p.toArray()),.21,48);
    return {stone,ray:handRay(root,5,shadowTint,.27)};
  });
  s.finish();
  const veins=trails(root,'eclipse-channels',paths,.232,shadowTint);
  const item=k.use(base.clone(),'Truyền phép · Pháp trận Nhật Thực',d,'eclipse',{},11.6);
  k.stop(d.point(0,9),root.name,d);
  const waypoint=k.waypoints.at(-1);
  let age=-1,lit=!!k.progress.ward,pending=false;
  ward.update(0,lit?1:0);
  return {waypoint,item,
    get casting(){return age>=0;},
    start(w){
      if(age>=0||ward.running||w.playerPos.distanceTo(base)>12)return;
      age=0;
      pending=true;
      w.skillMove=w.castView=null;
      w.playerFacing=Math.atan2(-w.playerPos.x,-w.playerPos.z);
      w.attackAnim=w.attackAnimMax=2.44;
      w.skillAnimType='channel';
      w.wardView.start(w.playerRig.group,center);
      soundEngine.playMagicBeamSFX('umbra');
    },
    update(w,t,dt){
      if(age>=0){
        age+=dt;
        if(pending&&(age>castingTime.hold||w.playerPos.distanceTo(base)>13)){
          pending=false;
          w.wardView.stop();
          w._showToast('Truyền phép bị ngắt trước khi ba tia chạm đá');
          age=-1;
        }else if(age>=castingTime.end)age=-1;
      }
      let contacts=0;
      for(const {stone,ray} of stones){
        const arm=age>=0&&age<castingTime.hold+.3?w.playerRig.leftArm:null;
        if(ray(arm,stone.position,age,dt))contacts++;
      }
      if(pending&&contacts===stones.length){
        pending=false;
        lit=k.progress.ward=w.umbraWard=true;
        ward.begin();
        w._saveProgress();
        soundEngine.playTeleportChargeSFX('umbra');
      }
      ward.update(dt,lit?1:0);
      const power=lit&&!pending?ease(0,.27,ward.age):0;
      const burst=1-ease(1,3,ward.age);
      for(const {stone} of stones){
        stone.material.uniforms.power.value=power*(.69+.21*Math.sin(t*3)+burst);
        stone.material.uniforms.clock.value=t;
        stone.rotation.y+=dt*(.14+power);
      }
      veins(t,progress(0,wardTime.send,ward.age),power);
      outer.rotation.z-=dt*(.04+.37*power);
      inner.rotation.z+=dt*(.12+.81*power);
      outer.material.opacity=inner.material.opacity=.23+.73*power;
      corona.rotation.z+=dt*(.27+power*.83);
      corona.material.opacity=.21+.79*power;
      voidDisk.scale.setScalar(.7+.3*power);
      ash.rotation.y-=dt*(.12+power);
      ash.material.opacity=power;
      ash.material.size=.048+power*.045;
    }
  };
}
