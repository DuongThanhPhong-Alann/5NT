import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {mesh,vec,tau} from '../celestialArt.js';
import {ease,palette,progress} from '../altar.js';
import {FLIGHT_LIMIT} from '../realmLayout.js';
import {pylons} from './pylons.js';

export const shadowTint=0xae42ff;
export const wardTime=Object.freeze({send:1.05,arrival:3.45,link:4.35,seal:6.08,closed:8.72,end:10.24});

// All paths in a phase are parameterised by arc length from 0 to 1. A distant
// pylon receives its wave on the very same frame as one near the sanctuary.
export function trails(root,name,paths,width,tint){
  const parts=paths.map(points=>new T.TubeGeometry(new T.CatmullRomCurve3(points),48,width,8,false));
  const u={tint:{value:new T.Color(tint)},width:{value:width},clock:{value:0},front:{value:0},power:{value:0}};
  const tubes=mesh(root,mergeGeometries(parts),new T.ShaderMaterial({
    uniforms:u,transparent:true,depthWrite:false,
    vertexShader:`
      uniform float width;
      varying vec2 st;
      varying float rim;
      void main(){
        st=uv;
        float taper=smoothstep(0.,.1,min(st.x,1.-st.x));
        vec4 pos=modelViewMatrix*vec4(position-normal*(1.-taper)*width*.84,1.);
        rim=abs(dot(normalize(normalMatrix*normal),normalize(-pos.xyz)));
        gl_Position=projectionMatrix*pos;
      }`,
    fragmentShader:`
      varying vec2 st;
      varying float rim;
      uniform float front,power,clock;
      uniform vec3 tint;
      void main(){
        if(st.x>front)discard;
        float head=exp(-48.*(front-st.x))*(1.-step(1.,front));
        float pulse=pow(.5+.5*cos(37.699*st.x-6.*clock),10.);
        float thread=pow(.5+.5*sin(18.85*st.y+59.*st.x-5.*clock),6.);
        float light=head+thread*.31+pulse*.52;
        vec3 color=tint*(.53+1.5*light)+vec3(.35*light+.76*head);
        gl_FragColor=vec4(color,power*(.26+rim*.6+light));
        #include <colorspace_fragment>
      }`
  }));
  tubes.name=name;
  tubes.visible=false;
  tubes.renderOrder=6;
  return (clock,front,power)=>{
    tubes.visible=front>0&&power>0;
    u.clock.value=clock;
    u.front.value=front;
    u.power.value=power;
  };
}

const tracery=[
  'line(sin(a*12.+h*22.))*0.7+line(sin(a*12.-h*22.))*0.7',
  'line(abs(sin(9.*a+.56*sin(h*12.)))-.66*abs(sin(h*8.)))',
  'pow(.5+.5*cos(h*48.+2.3*sin(a*8.+clock)+sin(a*21.-clock)-clock*1.6),6.)',
  'line(sin(h*21.-clock*1.9+2.3*sin(a*29.+h*8.+clock)+sin(a*17.-clock)))',
  'line(sin(46.*h+1.7*abs(sin(a*6.))+.27*cos(a*30.)))',
  'line(sin(a*18.+h*7.+1.2*sin(h*17.+clock)+.45*sin(43.*h+clock*2.+a*3.)+.16*sin(h*104.+clock*4.)))'
];

// A sealed meridian from below the ocean, up a straight wall outside the
// flight cylinder, then over the pole. The wave expands both ways from the
// seam where the outer pillars inject their power.
export function wardSurface(radius,belt){
  const points=[new T.Vector2(radius,-450),new T.Vector2(radius,belt)];
  const rise=Math.max(650,radius*.32);
  for(let j=0;j<=40;j++){
    const angle=j*Math.PI/80;
    points.push(new T.Vector2(j===40?0:radius*Math.cos(angle),FLIGHT_LIMIT+rise*Math.sin(angle)));
  }
  const geo=new T.LatheGeometry(points,192);
  const uv=geo.attributes.uv;
  for(let j=0;j<uv.count;j++){
    const row=j%points.length;
    uv.setY(j,row===0?-.27:row===1?0:.42+.58*(row-2)/40);
  }
  return geo;
}

export function canopy(k,i,tint,radius,belt){
  const dark=i===5;
  const u={tint:{value:new T.Color(tint)},clock:{value:0},front:{value:0},strength:{value:0},flare:{value:0}};
  const shield=mesh(k.root,wardSurface(radius,belt),new T.ShaderMaterial({
    uniforms:u,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`
      varying vec2 st;
      varying float rim,altitude;
      void main(){
        st=uv;
        altitude=position.y;
        vec4 pos=modelViewMatrix*vec4(position,1.);
        rim=1.-abs(dot(normalize(normalMatrix*normal),normalize(-pos.xyz)));
        gl_Position=projectionMatrix*pos;
        gl_Position.z=min(gl_Position.z,gl_Position.w*.999999);
      }`,
    fragmentShader:`
      uniform vec3 tint;
      uniform float strength,front,clock,flare;
      varying vec2 st;
      varying float rim,altitude;
      float line(float v){return 1.-smoothstep(.026,.066+fwidth(v),abs(v));}
      void main(){
        float h=st.y,a=6.2831853*st.x;
        float range=abs(h);
        if(range>front)discard;
        float wave=exp(-65.*(front-range))*(1.-smoothstep(.96,1.,front));
        float belt=exp(-170.*range);
        float pattern=(${tracery[i]})*(1.-smoothstep(.82,1.,h));
        float pulse=exp(-33.*abs(h-fract(clock*.21)));
        float arc=line(sin(6.*a))*(1.-smoothstep(.72,.94,h));
        float edge=pow(clamp(rim,0.,1.),3.);
        float light=belt*.64+wave+pattern*(.26+.14*flare)+pulse*.1+arc*.19+edge*.26;
        ${dark?`
          float mist=.5+.5*sin(a*11.+sin(h*14.+clock)+sin(a*7.-clock*.8)+h*19.);
          vec3 color=mix(vec3(.012,.003,.034),tint*(.62+mist*.8),clamp(light*2.,0.,1.));
          color+=vec3(.61,.28,.78)*wave;
          float opacity=.105+.084*mist+light*.88;
        `:`
          vec3 color=mix(tint,vec3(1.),.18+.4*light);
          float opacity=.045+.78*light;
        `}
        float base=mix(1.,smoothstep(-140.,35.,altitude),flare);
        gl_FragColor=vec4(color,base*opacity*strength*(.72+.55*flare));
        #include <colorspace_fragment>
      }`
  }));
  shield.name='realm-shield';
  shield.renderOrder=5;
  shield.visible=false;
  shield.frustumCulled=false;
  return shield;
}

// A veil of night mist obscures the edge of the terrain tiles only in the
// aerial shot. Reconstruct the ground ray so the horizon follows the camera.
export function skyVeil(root,radius,tint){
  const plane=mesh(root,new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:{radius:{value:radius},tint:{value:new T.Color(tint)}},
    transparent:true,depthWrite:false,depthTest:false,
    vertexShader:`
      varying vec3 ray;
      void main(){
        ray=transpose(mat3(viewMatrix))*vec3(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.);
        gl_Position=vec4(position.xy,0.,1.);
      }`,
    fragmentShader:`
      varying vec3 ray;
      uniform vec3 tint;
      uniform float radius;
      void main(){
        vec3 v=normalize(ray);
        vec2 hit=(cameraPosition.xz+ray.xz*cameraPosition.y/max(.001,-ray.y))/radius;
        float r=min(length(hit),6.);
        float haze=smoothstep(.76,1.025,r);
        float mist=sin(v.x*23.+sin(v.z*21.)+v.y*8.)+.5*sin(v.z*63.+sin(v.x*71.)+v.y*24.);
        float light=exp(-max(0.,r-1.)*2.6)*(.081+.019*mist);
        vec3 sky=vec3(.004,.008,.029)+vec3(.025,.054,.09)*exp(-abs(v.y)*4.)+light*(.38+tint*.74);
        vec2 star=vec2(atan(v.x,v.z),asin(v.y))*320.;
        float rnd=fract(sin(dot(floor(star),vec2(21.73,51.24)))*4381.);
        sky+=vec3(.55,.72,1.)*smoothstep(.985,1.,rnd)*exp(-6.*length(fract(star)-.5));
        gl_FragColor=vec4(sky,.28+.72*haze);
        #include <colorspace_fragment>
      }`
  }));
  plane.frustumCulled=false;
  plane.renderOrder=4;
  plane.visible=false;
  return plane;
}

function flares(root,origin,crowns,tint){
  const geo=new T.BufferGeometry().setFromPoints([origin,...crowns]);
  const u={tint:{value:new T.Color(tint)},power:{value:0},source:{value:0}};
  const stars=new T.Points(geo,new T.ShaderMaterial({
    uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      varying float light;
      uniform float source,power;
      void main(){
        light=gl_VertexID==0?source:power;
        gl_PointSize=gl_VertexID==0?78.:42.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying float light;
      uniform vec3 tint;
      void main(){
        vec2 q=abs(gl_PointCoord*2.-1.);
        float star=exp(-40.*min(q.x,q.y))*max(0.,1.-length(q));
        float glow=exp(-6.*length(q));
        gl_FragColor=vec4(tint+vec3(.36*star),light*(.64*star+glow));
        #include <colorspace_fragment>
      }`
  }));
  stars.renderOrder=7;
  root.add(stars);
  return (source,power)=>{
    stars.visible=source+power>0;
    u.source.value=source;
    u.power.value=power;
  };
}

export function territoryWard(k,i,origin){
  const tint=i===5?shadowTint:palette[i];
  const posts=pylons(k,i,tint),{inner,outer,scale}=posts;
  const radius=k.boundaryRadius+24;
  const belt=Math.min(1250,Math.max(...outer.map(p=>p.crown.y))+scale*12);
  const shield=canopy(k,i,tint,radius,belt),u=shield.material.uniforms;
  const horizon=skyVeil(k.root,radius,tint);
  const stars=flares(k.root,origin,[...inner,...outer].map(p=>p.crown),tint);
  const paths=[],edges=[];
  for(const ring of [inner,outer]){
    for(const [j,{crown,angle}] of ring.entries()){
      const next=ring[(j+1)%ring.length].crown;
      const crest=Math.max(crown.y,origin.y,ring===inner?scale*53:scale*72);
      const point=(f,y)=>origin.clone().lerp(crown,f).setY(y);
      paths.push([origin,point(.04,crest*.6+origin.y*.4),point(.46,crest+scale*24),point(.89,crest),crown]);
      edges.push([crown,crown.clone().lerp(next,.5).multiplyScalar(1.03).setY(Math.max(crown.y,next.y)+scale*14),next]);
      if(ring===outer){
        const anchor=vec(radius*Math.sin(angle),belt,radius*Math.cos(angle));
        edges.push([crown,crown.clone().lerp(anchor,.5).add(vec(0,scale*8,0)),anchor]);
        const from=inner[Math.floor(j/2)].crown;
        edges.push([from,from.clone().lerp(crown,.5).setY(Math.max(from.y,crown.y)+scale*21),crown]);
      }
    }
  }
  const width=Math.max(1.65,radius*.0029);
  const supply=trails(k.root,'ward-supply',paths,width,tint);
  const links=trails(k.root,'ward-links',edges,width,tint);
  const {send,arrival,link,seal,closed,end}=wardTime;
  let age=-1,clock=0;
  return {origin,posts,shield,horizon,i,
    get age(){return age;},
    get running(){return age>=0&&age<end;},
    begin(){age=0;},
    update(dt,power){
      clock+=dt;
      if(!power)age=-1;
      else age=age<0?end:Math.min(end,age+dt);
      const lit=ease(arrival,arrival+.32,age)*power;
      const flare=1-ease(closed,end,age);
      const pulse=.83+.17*Math.cos(6*(age<end?age-arrival:clock));
      posts.update(lit*pulse*(1+flare));
      stars(power*flare*ease(send-.1,send+.14,age),lit*flare*pulse*1.44);
      supply(clock,progress(send,arrival,age),power*(.16+.84*flare));
      links(clock,progress(link,seal,age),lit*(.32+.68*flare));
      u.front.value=progress(seal,closed,age);
      u.strength.value=u.front.value>0?power:0;
      u.flare.value=flare;
      u.clock.value=clock;
      shield.visible=u.strength.value>0;
    }
  };
}
