import * as T from 'three';
import { ease, ritualColors, ritualTime as times, vertices } from './altar.js';
import { mesh, tau, vec } from './celestialArt.js';
import { stream } from './aether.js';

// The five fronts travel one fifth of a revolution each. Once connected,
// the rippling bands keep moving past the three inner stones.
export function altarCurrent(root){
  const radius=33, height=11;
  const feeds=vertices.map(({x,z},i)=>({
    end:vec(x*radius/53,height,z*radius/53),
    ray:stream(root,i,ritualColors[i],.88,true,{...times,collect:times.orbit})
  }));
  const links=ritualColors.slice(5).map((color,i)=>
    stream(root,i+5,color,1.12,true,{...times,flow:times.relay}));
  const u={time:{value:0},front:{value:0},power:{value:0},
    colors:{value:ritualColors.slice(0,5).map(c=>new T.Color(c))}};
  const river=mesh(root,new T.RingGeometry(28,38,240,16,Math.PI/2,tau),
    new T.ShaderMaterial({uniforms:u,transparent:true,side:T.DoubleSide,depthWrite:false,
      vertexShader:`
        varying vec2 p;
        uniform float time;
        void main(){
          p=position.xy;
          float a=atan(p.x,p.y);
          vec3 v=position;
          v.z=.85*sin(5.*a+length(p)*.84-time*3.)+.36*cos(8.*a-time*5.);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
        }`,
      fragmentShader:`
        varying vec2 p;
        uniform float time,front,power;
        uniform vec3 colors[5];
        void main(){
          float a=atan(p.x,p.y)*.7957747+5.;
          float r=(length(p)-33.)*.2;
          float k=a+.06*sin(6.283*a-time*2.+r*4.)-.08*r*r;
          int i=int(mod(floor(k),5.));
          vec3 tint=mix(colors[i],colors[(i+1)%5],smoothstep(.72,1.,fract(k)));
          float wave=r+.14*sin(a*6.283185-time*2.+r*3.);
          float streak=sin(52.*wave+2.*sin(12.56637*a-time*7.)-time*4.);
          float foam=pow(.5+.5*streak,7.)*(.42+.36*sin(18.84956*a-time*11.+r*36.));
          float head=exp(-abs(fract(a)-front)*35.)*(1.-smoothstep(.87,1.,front));
          float core=exp(-abs(wave)*5.);
          float alpha=(1.-smoothstep(.54,.99,abs(r)))*(.47+core+foam+head);
          alpha*=1.-smoothstep(front-.075,front+.001,fract(a))*(1.-smoothstep(.94,1.,front));
          gl_FragColor=vec4(tint*(.7+core+foam)+vec3(.34*core+foam+head),min(1.,alpha)*power);
          #include <colorspace_fragment>
        }`
    }),0,height,0);
  river.name='Hải lưu Ngũ Hành';
  river.rotation.x=-Math.PI/2;
  river.renderOrder=2;
  return (age,dt,stones,core,defense,amp)=>{
    u.time.value=age;
    u.front.value=ease(times.orbit,times.circleClosed,age);
    u.power.value=ease(times.orbit,times.orbit+.16,age)*(1-ease(times.burst,times.sky,age));
    river.visible=u.power.value>0;
    feeds.forEach(({ray,end},i)=>ray.update(stones[i].gem.position,end,
      Math.max(.85,defense.feeds[i]*amp),age,dt));
    links.forEach((ray,i)=>ray.update(stones[i+5].gem.position,core,1,age,dt));
  };
}
