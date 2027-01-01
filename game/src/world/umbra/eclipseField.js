import * as T from 'three';
import {glyphAtlas,group,mesh,runes,tau,vec} from '../celestialArt.js';
import {ease,progress} from '../altar.js';
import {canopy,shadowTint,skyVeil,trails,wardSurface} from '../depths/ward.js';

// Times relative to the end of the last hand cast.
export const fieldTime=Object.freeze({
  send:.55,arrival:3.25,resonance:4.36,release:7.25,seal:9.6,closed:13.2,end:15.4
});

// Straight cylinders in kingdom space. Fade the outer halo and animate the
// packet along the axis without displacing either end, even at different Y.
function conduit(root,site,origin){
  const u={tint:{value:new T.Color(site.d.light)},clock:{value:0},power:{value:0},
    front:{value:0},width:{value:1}};
  const delta=origin.clone().sub(site.focus);
  const geo=new T.CylinderGeometry(1,1,delta.length(),20,64,true);
  // Keep all five filaments readable through the distant roofs and the
  // black disc behind the crystal. Blend the last metre into its facets.
  const ray=mesh(root,geo,new T.ShaderMaterial({
    uniforms:u,transparent:true,depthWrite:false,depthTest:false,
    vertexShader:`
      uniform float width;
      varying vec2 st;
      varying float rim;
      void main(){
        st=uv;
        vec4 pos=modelViewMatrix*vec4(position*vec3(width,1.,width),1.);
        rim=abs(dot(normalize(normalMatrix*normal),normalize(-pos.xyz)));
        gl_Position=projectionMatrix*pos;
      }`,
    fragmentShader:`
      uniform float clock,front,power;
      uniform vec3 tint;
      varying vec2 st;
      varying float rim;
      void main(){
        if(st.y>front)discard;
        float head=exp(-48.*(front-st.y))*(1.-step(1.,front));
        float pulse=pow(.5+.5*cos(st.y*31.416-clock*9.),7.);
        float line=pow(clamp(rim,0.,1.),16.);
        float braid=st.y*88.+9.*exp(-70.*(1.-st.y));
        float ribbon=pow(.5+.5*sin(braid+st.x*18.85-clock*8.),6.);
        vec3 light=tint*(.75+pulse+.66*ribbon)+vec3(.53*line+.94*head);
        float contact=.34+.66*smoothstep(0.,.002,1.-st.y);
        gl_FragColor=vec4(light,power*contact*(.16+.37*rim+.57*line+.33*ribbon+.6*head));
        #include <colorspace_fragment>
      }`
  }));
  ray.position.copy(site.focus).lerp(origin,.5);
  ray.quaternion.setFromUnitVectors(vec(0,1,0),delta.normalize());
  ray.name='Hội tụ · '+site.d.palace;
  ray.renderOrder=7;
  ray.frustumCulled=false;
  const {send,arrival,release}=fieldTime;
  return {ray,update(t,age,close){
    u.clock.value=t;
    u.front.value=progress(send,arrival,age);
    u.power.value=1-ease(release,release+.84,age);
    u.width.value=close ? .29 : 6.3;
    ray.visible=u.front.value>0&&u.power.value>0;
  }};
}

// A second shell outside the dark mist carries a slower, counter-rotating
// lattice and three belts of illuminated script.
function outerSeal(root,radius,belt){
  const uniforms={clock:{value:0},front:{value:0},script:{value:glyphAtlas()}};
  const shell=mesh(root,wardSurface(radius,belt),new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position.z=min(gl_Position.z,gl_Position.w*.999999);
      }`,
    fragmentShader:`
      varying vec2 st;
      uniform sampler2D script;
      uniform float clock,front;
      void main(){
        float h=st.y;
        if(abs(h)>front)discard;
        float a=st.x*6.2831853-clock*.048;
        float band=min(abs(h-.43),min(abs(h-.16),abs(h-.71)));
        float scriptY=mod(h-.16+.1375,.275)-.1375;
        float letter=texture2D(script,vec2(4.*st.x+clock*.035,scriptY*31.+.5)).a;
        float glyph=letter*(1.-smoothstep(.014,.017,abs(scriptY)));
        float trim=exp(-530.*abs(band-.019));
        float waves=sin(a*10.+h*14.)*sin(a*10.-h*14.);
        float lace=1.-smoothstep(.012,.029+fwidth(waves),abs(waves));
        float wave=exp(-52.*(front-abs(h)))*(1.-smoothstep(.95,1.,front));
        float fade=smoothstep(-.18,.02,h)*(1.-smoothstep(.8,1.,h));
        vec3 color=mix(vec3(.29,.08,.68),vec3(.96,.51,1.),glyph+wave);
        gl_FragColor=vec4(color,fade*(.48*trim+.73*glyph+.17*lace+.81*wave));
        #include <colorspace_fragment>
      }`
  }));
  shell.name='Kết giới · Cổ tự';
  shell.renderOrder=6;
  shell.frustumCulled=false;
  return shell;
}

function circle(root,focus,color,count){
  const g=group(root,...focus.toArray());
  const script=runes(g,1,0,color,count);
  const mat=new T.MeshBasicMaterial({color,transparent:true,depthWrite:false,side:T.DoubleSide});
  for(const r of [1-4/count,1+4/count]){
    const ring=mesh(g,new T.RingGeometry(r-.01,r+.01,128),mat);
    ring.rotation.x=-Math.PI/2;
    ring.renderOrder=8;
  }
  script.renderOrder=8;
  return (radius,y,angle,power)=>{
    g.visible=power>0;
    if(!g.visible)return;
    g.position.y=focus.y+y;
    g.scale.setScalar(radius);
    g.rotation.y=angle;
    script.material.opacity=mat.opacity=power;
  };
}

// Make the six crystals legible at kingdom scale. These tiny starbursts are
// projected from the same six centres as the beams, even in the aerial shot.
function resonanceLights(root,sites){
  const geo=new T.BufferGeometry().setFromPoints(sites.map(s=>s.focus));
  geo.setAttribute('color',new T.Float32BufferAttribute(sites.flatMap(s=>new T.Color(s.d.light).toArray()),3));
  const uniforms={power:{value:0},amplify:{value:0}};
  const lights=new T.Points(geo,new T.ShaderMaterial({
    uniforms,transparent:true,depthTest:false,depthWrite:false,vertexColors:true,blending:T.AdditiveBlending,
    vertexShader:`
      uniform float amplify;
      varying vec3 tint;
      void main(){
        tint=color;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_PointSize=gl_VertexID==0?72.+amplify*94.:68.;
      }`,
    fragmentShader:`
      uniform float power;
      varying vec3 tint;
      void main(){
        vec2 p=abs(gl_PointCoord*2.-1.);
        float star=exp(-65.*min(p.x,p.y))*max(0.,1.-length(p));
        float glow=exp(-5.*length(p));
        gl_FragColor=vec4(tint+.5*star,power*(.52*star+glow));
        #include <colorspace_fragment>
      }`
  }));
  lights.renderOrder=9;
  root.add(lights);
  return (power,amplify)=>{
    lights.visible=power>0;
    uniforms.power.value=power;
    uniforms.amplify.value=amplify;
  };
}

export function eclipseField(k,sites){
  const [center,...outer]=sites,origin=center.focus;
  const radius=k.boundaryRadius+26,belt=320;
  const shield=canopy(k,5,shadowTint,radius,belt);
  const shell=outerSeal(k.root,radius+46,belt);
  const horizon=skyVeil(k.root,radius,shadowTint);
  const beams=outer.map(site=>conduit(k.root,site,origin));
  const lights=resonanceLights(k.root,sites);
  const seals=sites.map(site=>circle(k.root,site.focus,site.d.light,site===center?32:16));
  const wave=circle(k.root,origin,0xe5adff,64);
  const paths=Array.from({length:15},(_,i)=>{
    const a=tau*i/15;
    const p=(r,h,angle=a)=>vec(r*Math.sin(angle),h,-r*Math.cos(angle));
    return [origin,p(44,184),p(radius*.36,410+62*Math.cos(5*a),a+.14),
      p(radius*.73,386,a+.07),p(radius,belt)];
  });
  const surge=trails(k.root,'Nhật Thực · Phóng thích',paths,5.2,shadowTint);
  const {arrival,resonance,release,seal,closed,end}=fieldTime;
  return {shield,shell,horizon,beams,
    update(t,age,close){
      const flare=1-ease(closed,end,age);
      const response=ease(arrival,arrival+.47,age);
      const amplify=ease(resonance,release,age);
      const pulse=Math.cos((age-resonance)*7.6);
      const expand=progress(release,seal,age);
      const sync=ease(resonance,resonance+.25,age);
      lights(ease(0,.38,age)*(1-ease(release,seal,age))*(.7+sync*(.37+.33*pulse)),amplify);
      for(const beam of beams)beam.update(t,age,close);
      seals.forEach((draw,j)=>{
        const power=(j?ease(0,.55,age):response)*(1-ease(release,seal,age));
        const r=j?80:134+116*amplify;
        draw((close?5:r)*(1+.076*pulse*sync),close?-1.9:35,t*(j ? .32 : -.21),power);
      });
      wave(68+expand*radius,165+expand*163,-t*.31,expand>0?1-ease(seal,seal+.42,age):0);
      surge(t,expand,1-ease(seal,seal+1.35,age));
      const u=shield.material.uniforms,v=shell.material.uniforms;
      u.clock.value=v.clock.value=t;
      u.front.value=progress(seal,closed-.68,age);
      v.front.value=progress(seal+.52,closed,age);
      u.strength.value=u.front.value>0?1:0;
      u.flare.value=flare;
      shield.visible=u.front.value>0;
      shell.visible=v.front.value>0;
    }
  };
}
