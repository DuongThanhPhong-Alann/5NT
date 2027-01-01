import * as T from 'three';
import {releaseObject} from '../../graphics/sceneTools.js';
import {centerZ,ease,ritualColors} from '../altar.js';
import {stream} from '../aether.js';
import {group,glow,mesh,runes,vec} from '../celestialArt.js';
import {buildDominion} from '../umbra/dominion.js';

export function gate(parent,pos,color,radius){
  const ring=group(parent,...pos.toArray());
  const letters=runes(ring,radius,0,color,27);
  const edge=mesh(ring,new T.TorusGeometry(radius*.82,radius*.023,6,72),glow(color,.94));
  edge.rotation.x=-Math.PI/2;
  const iris=mesh(ring,new T.CircleGeometry(radius*.81,64),new T.ShaderMaterial({
    uniforms:{ink:{value:new T.Color(color)},time:{value:0}},
    vertexShader:`varying vec2 v;
      void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform vec3 ink;uniform float time;
      void main(){
        float r=length(v),a=atan(v.y,v.x);
        float d=10.*log(r+.01)+4.*a-time*3.;
        float trace=pow(.5+.5*sin(d+.7*sin(3.*a-9.*r+time)),5.);
        float waves=pow(.5+.5*cos(5.*d+sin(a*5.+time)),13.);
        gl_FragColor=vec4(vec3(.012,.004,.038)+ink*(.15+.55*trace+.22*waves)*r+ink*pow(r,16.),1.);
        #include <colorspace_fragment>
      }`, side:T.DoubleSide
  }));
  iris.rotation.x=Math.PI/2;
  return (t,opening)=>{
    ring.visible=opening>0;
    ring.scale.setScalar(Math.max(.001,opening));
    letters.rotation.z=t*.68;
    iris.material.uniforms.time.value=t;
  };
}

// Cut away to the actual altar and the six palace courtyards, in their
// original coordinate systems. These shots never travel or alter a save.
export function passage(w,dark){
  const scene=new T.Scene(),color=dark?0x271631:0x92b1ea;
  scene.background=new T.Color(color);
  scene.fog=new T.FogExp2(color,dark?.00038:.0023);
  scene.environment=w.scene.environment;
  scene.environmentIntensity=.26;
  const sun=new T.DirectionalLight(dark?0xe5beff:0xffedbf,2.23);
  sun.position.set(6,11,7);
  scene.add(sun,new T.HemisphereLight(0xe9ebff,0xa58bce,1.61));
  const city=dark?buildDominion({panorama:true},true):null;
  const matrix=w.defense.city.matrix;
  if(dark)scene.add(city.root);
  const sites=dark?city.pillars:matrix.stones;
  const rays=sites.map((site,i)=>{
    const tint=dark?site.d.light:ritualColors[i]??0xfffaf3;
    const pos=dark?site.focus.clone():site.gem.position.clone();
    if(!dark)pos.z+=centerZ;
    const end=pos.clone();
    end.y=dark?814:132;
    const open=gate(scene,end,tint,dark?105:9);
    const ray=stream(scene,i,tint,dark?15:1.9,false,{launch:.47,arrival:2.62,hold:4.1});
    ray.obj.name='Tia xuyên không · '+site.gem.name;
    return {pos,end,open,ray};
  });
  return {dark,rays,
    update(t,age,dt){
      const camera=w.camera;
      const pull=ease(.61,2.47,age);
      if(dark){
        sites.forEach(s=>s.update(t,1.42,0));
        const dist=34+1390*pull;
        camera.position.set(dist*.25,81+.81*dist,dist);
        camera.lookAt(0,81+205*pull,0);
      }else{
        const dist=115+88*pull;
        camera.position.set(dist*(.35-age*.073),dist*.83,centerZ+dist*.79);
        camera.lookAt(0,11+45*pull,centerZ);
        const visible=matrix.root.visible;
        matrix.root.visible=true;
        try{
          matrix.update(t,w.defense.sim,dt,true);
          sites.forEach((site,i)=>{
            const {pos,end}=rays[i];
            pos.copy(site.gem.position);
            pos.z+=centerZ;
            end.x=pos.x;
            end.z=pos.z;
          });
        }finally{matrix.root.visible=visible;}
      }
      for(const {open,ray,pos,end} of rays){
        open(t,ease(1.4,2.56,age));
        ray.update(pos,end,1.14,age,dt);
      }
    },
    render(){
      if(dark)return w.wardView.draw(scene);
      // Borrow the capital for this draw only, including its optical
      // materials. Restore its streaming flag even if the renderer fails.
      const root=w.capitalRoot,{parent,visible}=root;
      const streamed=matrix.root.visible;
      const shell=w.defense.city.shell.dome,shielded=shell.visible;
      try{
        scene.add(root);
        root.visible=matrix.root.visible=true;
        shell.visible=false;
        w.wardView.draw(scene);
      }finally{
        parent.add(root);
        root.visible=visible;
        matrix.root.visible=streamed;
        shell.visible=shielded;
      }
    },
    dispose(){releaseObject(scene);}
  };
}
