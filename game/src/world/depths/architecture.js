import * as T from 'three';
import {mesh,vec,tau} from '../celestialArt.js';
const {sin,cos}=Math, sides=[-1,1];
const ray=(t,r,y)=>[r*sin(t),y,r*cos(t)];

// The floors below the bridges are part of the cavern. Broad currents and
// fine ripples use world metres so the pattern continues around the islands.
function basin({root,animate},lava){
  const mat=new T.ShaderMaterial({
    uniforms:{clock:{value:0},power:{value:1}},
    defines:lava?{MAGMA:1}:{},
    vertexShader:`
      varying vec2 v;
      varying float depth;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        v=position.xy;
        depth=-eye.z;
        gl_Position=projectionMatrix*eye;
      }`,
    fragmentShader:`
      varying vec2 v;
      varying float depth;
      uniform float clock,power;
      void main(){
        vec2 p=v*.22;
        float t=clock*.29;
        p+=.62*sin(p.yx*1.4+vec2(t,-t))+.2*sin(3.*p.yx-t);
        float f=sin(p.x+t)+sin(p.y-t)+.57*sin(2.2*p.x+1.3*p.y+t);
        float rim=exp(-abs(f)*6.);
        #ifdef MAGMA
          float heat=smoothstep(-.58,.91,f);
          vec3 col=mix(vec3(.11,.009,.013),vec3(1.42,.118,.003),heat);
          col+=vec3(1.,.43,.015)*(rim+.36*pow(heat,5.));
          vec3 fog=vec3(.056,.012,.019);
        #else
          vec3 col=mix(vec3(.013,.19,.31),vec3(.07,.49,.56),.5+.22*f);
          col+=vec3(.34,.75,.8)*rim;
          vec3 fog=vec3(.01,.07,.14);
        #endif
        gl_FragColor=vec4(mix(col*(.46+.54*power),fog,smoothstep(35.,134.,depth)),1.);
        #include <colorspace_fragment>
      }`
  });
  const floor=mesh(root,new T.CircleGeometry(114,88),mat,0,lava?-6:-2.4,0);
  floor.rotation.x=-Math.PI/2;
  animate.push((t,p)=>{mat.uniforms.clock.value=t;mat.uniforms.power.value=p;});
}

export function treasury({a,trim,metal,rune,lines}){
  // A vaulted nave ending at an orrery set into the mountain.
  rune(0,26,-51,18,56,true);
  for(const r of [16.4,19.6,22.2])trim.ring(metal,0,26,-51,r,.36,0);
  for(let j=0;j<48;j++){
    const t=tau*j/48;
    trim.gem(j%3?metal:0xffecbc,22*cos(t),26+22*sin(t),-51,.69,j%3?2:5.4,1,0,0,t-Math.PI/2);
  }
  for(let j=0;j<5;j++){
    const z=28+12*j,x=j?14:19,h=27+j%2*3;
    for(const s of sides){
      for(let k=0;k<10;k++){
        const u=x*s+1.49*sin(k*tau/10),v=z+1.49*cos(k*tau/10);
        trim.bar(k%2?0xd5d6ce:0xc79657,[u,0,v],[u,h,v],.48,.34,9);
      }
      trim.bar(0xf8dc99,[x*s,h,z],[0,h+18,z],.45);
      trim.bar(metal,[x*s,h+3,z],[0,h+21,z],.25);
    }
    trim.gem(0xffeca4,0,h+15,z,1.4,5,1.4);
  }
  for(let j=0;j<16;j++){
    const t=j*tau/16;
    const rim=[ray(t,4,3.6),ray(t,7.6,.17),ray(t,23,.14),ray(t,60,.16),ray(t,85,8),ray(t,88,49)];
    if(j!==0)lines.line(rim,.115,6,66);
    a.box(0x202539,15*sin(t),.015,15*cos(t),2,.048,12,0,t);
    trim.gem(metal,15*sin(t),.056,15*cos(t),1.1,.044,6,0,t);
  }
}

// A buttressed, living nave. Roots fork off-centre, with new leaves and
// trailing vines facing the openings between the large limbs.
export function grove({a,trim,lines,physics,c}){
  a.disc(0x405837,0,-1.5,0,110,3,110,64);
  a.disc(0x68543b,0,-.61,0,21,1.25,21,34);
  for(let j=0;j<20;j++){
    const t=tau*j/20;
    a.oval(j%2?0x476434:0x637943,22*sin(t),-.91,22*cos(t),5.6,1,9.5,0,t);
    trim.curve(0x9bba5f,[ray(t-.15,9,.14),ray(t-.16,14,.18),ray(t,20,.15),ray(t+.16,14,.18),ray(t+.15,9,.14)],.092);
    if(j%2===0)lines.line([[0,3,0],ray(t,7,.21),ray(t+.32,14,.34),ray(t,25,.21),ray(t-.25,48,.19),ray(t,80,1)],.14);
  }
  for(const [x,z,side,h] of [[-23,52,-1,33],[24,42,1,28],[-32,-12,-1,39],[53,5,1,38],[-46,-45,-1,43],[33,62,1,39]]){
    physics.addCylinder(x,z,4.9,0,h);
    a.disc(0x503423,x,h/2,z,5.6,h,2.8,11);
    for(let j=0;j<7;j++){
      const angle=tau*j/7,u=sin(angle),v=cos(angle);
      const branch=[[x+u*7,0,z+6*v],[x+u*3,8,z+v*3],[x+u*2+side*4,h*.64,z+v*2],
        [x+u*14-side*7,h,z+v*11],[x+u*20-side*14,h+6,z+v*18]];
      a.curve(j%2?0x674128:0x83532c,branch,1.9);
      const [bx,by,bz]=branch.at(-1);
      a.oval(j%2?0x42763c:0x649143,bx,by,bz,10,4,9,.23,angle);
      trim.curve(j%2?0x5a9038:0x90b449,[[bx,by,bz],[bx+1,by-6,bz+2],[bx-1,by-11-j,bz+2]],.115);
      for(let k=0;k<4;k++)trim.oval(k%2?0x93c052:0x40843e,bx+cos(k*3),by-4-2*k,bz+2,.85,.16,1.84,.61,k*3);
      if(j%3===0)lines.line(branch,.29);
    }
    for(let j=0;j<8;j++){
      const u=x+7*sin(j),v=z+7*cos(j),r=.53+.55*sin(j)**2;
      a.disc(0xdbbc89,u,r,v,.32,2*r,.2,8);
      trim.oval(j%2?0xf59376:0x80edd3,u,2*r,v,r*1.5,.6,r*1.5);
    }
  }
  for(let k=0;k<14;k++){
    const x=-4+7*sin(k*1.7),z=-45+6*cos(k);
    trim.oval(c,x,9+k*1.7,z,.58,1.5,.58);
  }
  for(let j=0;j<13;j++){
    const t=j*tau/13;
    a.oval(j%2?0x466d31:0x365c2b,69*sin(t),-2,67*cos(t),19,4,13,0,t);
  }
}

export function ocean(ctx){
  const {a,trim,lines,physics,rune}=ctx;
  basin(ctx,false);
  // Fluted nacre: joined shell panels flare from a hinge below the throne.
  function rib(t,f){
    const r=(48+4*cos(18*t))*f;
    return [r*sin(t),1+r*cos(t),-56+15*f*f-4*cos(18*t)*f];
  }
  const shell=new T.PlaneGeometry(1,1,144,18),pos=shell.attributes.position;
  for(let j=0;j<pos.count;j++){
    const t=pos.getX(j)*2.75,f=pos.getY(j)+.5;
    pos.setXYZ(j,...rib(t,f));
  }
  shell.computeVertexNormals();
  a.add(shell,0xb7dacf,0,0,0);
  a.oval(0x497f89,0,-2,-54,11,5,8);
  for(let j=-4;j<=4;j++){
    const t=j*tau/18,points=[];
    for(let k=0;k<=12;k++)points.push(rib(t,k/12));
    trim.curve(0xffdbab,points,.56);
    trim.oval(0xfff3dc,...points.at(-1),1.29,1.29,1.29);
    lines.line(points.map(([x,y,z])=>[x,y,z+.62]),.14,17);
  }
  for(const s of sides)for(let j=0;j<4;j++){
    const x=s*(11+3*j),z=69-12*j,h=16+3*j;
    physics.addCylinder(x,z,2.4,-4,13);
    a.disc(0x6199ae,x,2,z,3.5,11,1.95,12);
    for(let k=0;k<6;k++){
      const f=k*tau/6,u=x+3*cos(f),v=z+sin(f)*4;
      const path=[[x,-4,z],[u,7,v],[u+s*3,h*.75,v],[u+s*2,h,v+2]];
      a.curve(k%2?0xe6736c:0xffb58e,path,.91);
      a.curve(0xf39174,[path[2],[u+3,h*.88,v-1],[u+5,h+2,v-1]],.55);
      a.oval(0xf7b89a,u+5,h+2,v-1,.56,.57,.56);
      trim.oval(0xffeaca,...path.at(-1),.6,.76,.6);
    }
    trim.curve(0x9de9e4,[[x,4,z],[x*.9,h+6,z],[0,h+14,z-8]],.43);
  }
  for(let j=0;j<10;j++){
    const t=j*tau/10;
    lines.line([ray(t,4,3.6),ray(t+.17,8,.24),ray(t+.52,14,.16),ray(t+1,22,.14),ray(t+1.4,30,.14),ray(t+1.7,33,-2.7)],.16);
    trim.curve(0xebd7ad,[ray(t+.36,8,.12),ray(t+.76,14,.12),ray(t+1.31,23,.11),ray(t+1.46,29,.1)],.17);
  }
  for(let j=0;j<3;j++){
    const r=10+j*5;
    trim.ring(0xe3d1ac,0,35+j*4,0,r,.36);
    rune(0,35+j*4,0,r-.6,40);
    for(let k=0;k<16;k++){
      const t=k*tau/16;
      trim.oval(0xfffae6,...ray(t,r,34+j*4),.58,1.24,.58);
    }
  }
}

export function caldera(ctx){
  const {a,trim,lines,metal,physics}=ctx;
  basin(ctx,true);
  // Tension chains are built out of interlocked iron links, not beams.
  function chain(start,mid,end){
    const path=new T.CatmullRomCurve3([start,mid,end].map(p=>vec(...p)));
    const n=Math.ceil(path.getLength()/2.05);
    for(let k=0;k<=n;k++){
      const t=k/n,p=path.getPointAt(t),v=path.getTangentAt(t);
      const link=new T.TorusGeometry(.76,.19,5,12).scale(1,1.7,1);
      if(k%2)link.rotateY(Math.PI/2);
      link.applyQuaternion(new T.Quaternion().setFromUnitVectors(vec(0,1,0),v));
      a.add(link,0x514047,...p.toArray());
    }
  }
  for(const s of sides){
    for(const [x,z,h] of [[16,64,28],[20,28,26],[34,-28,43],[48,-39,52]]){
      a.disc(0x221c29,s*x,h/2-5,z,4.4,h+10,2.9,6);
      physics.addCylinder(s*x,z,3.55,-7,h);
      for(const y of [h-5,h-3,h])trim.disc(0x975437,s*x,y,z,3.5,.86,3.5,6);
      trim.gem(0xff7e25,s*x,h+3,z,2.05,6.8,2.05);
    }
    chain([s*16,27,64],[s*15,11,45],[s*20,25,28]);
    chain([s*20,24,28],[s*31,19,2],[s*34,43,-28]);
    chain([s*34,42,-28],[s*25,46,-11],[s*18,60,0]);
    for(let j=0;j<8;j++){
      const x=s*(9+4.3*j),z=-50+3*cos(j*3),h=33+18*cos(j*1.15);
      a.disc(0x251828,x,h*.5-4,z,5,h+8,4,6);
      const fall=[[x,h,z],[x,h-2,z+5],[x,-3,z+7],[x*.75,-6,z+13]];
      a.curve(0xe64a13,fall,1.77,29);
      lines.line(fall,1.88,j*4,60);
    }
  }
  for(let j=0;j<12;j++){
    const t=tau*j/12;
    lines.line([ray(t,3,3.7),ray(t,7,.18),ray(t+.08,13,.22),ray(t-.06,19,.2),ray(t,29,.2),ray(t,31,-6)],.19);
    for(const s of sides)trim.bar(metal,ray(t+s*.16,11,.12),ray(t,20,.12),.15);
  }
  for(let j=0;j<39;j++){
    const t=j*tau/39,r=54+15*sin(j*4.22),h=5+14*sin(j*1.73)**2;
    const [x,,z]=ray(t,r,0);
    if(Math.abs(x)<18||z>0&&Math.abs(x)>23||x<0&&z> -32)continue;
    a.disc(0x231927,x,h/2-6,z,5,h,3.8,6);
    trim.disc(0xff6321,x,h-6,z,3.83,.36,3.83,6);
  }
}

export function citadel({a,trim,lines,physics,metal,c}){
  a.box(0x654233,0,-1.7,0,178,3,186);
  for(let x=-8;x<=8;x++)for(let z=-7;z<8;z++)
    a.box((x+z)%2?0xa67a52:0x916348,x*9.2,-.43,z*11.8,9.14,.86,11.73);
  // Stepped cliff houses and their recessed, copper-lined doors.
  for(let floor=0;floor<5;floor++){
    const y=11*floor,z=-38-floor*5;
    a.box(0x80543c,0,y+4.6,z-13,145,10.6,23);
    a.box(0x543731,0,y+10,z-12,150,1.3,27);
    for(let j=-6;j<=6;j++){
      const x=j*11.2;
      a.box(0x34252a,x,y+4,z-1.25,5.9,8,.67);
      a.box(0x624236,x+4.5,y+5,z-1,2.55,10,3.5);
      trim.box(0xe39742,x,y+7,z-.7,2.9,.49,.25);
      for(const s of sides)trim.box(metal,x+s*2.7,y+3.6,z-.71,.25,7.2,.25);
    }
    lines.line([[-71,y+10,z+1.64],[0,y+10,z+1.64],[71,y+10,z+1.64]],.23,floor*6);
  }
  physics.addBox(-72,72,0,54,-82,-39.3);
  // Cyclopean portrait behind the altar, framed by a corbelled headdress.
  for(let j=0;j<3;j++)a.box(0x70402b,0,1.5+3*j,-35,25-3*j,3,12);
  for(let j=0;j<7;j++){
    a.box(j%2?0xa06945:0x8b5a3c,0,11+j*5,-34-j*.48,17+j*1.95,5.4,10+j*1.1);
    trim.box(metal,0,39+j*1.72,-30,27+j*3,1.03,5.8);
  }
  physics.addBox(-12,12,0,54,-41,-28);
  a.box(0xa76a46,0,23,-27,4.3,11,6);
  a.box(0x492a25,0,15.3,-28,10,.88,3);
  trim.gem(c,0,36,-26,2.91,5.15,2.96);
  for(const s of sides){
    a.box(0x42292b,6*s,26,-28,8,4,3.4);
    trim.gem(0xffcb68,s*6,26,-26,3.4,1.2,1.1);
    a.box(0xb88151,s*6,29,-26,11,2,3,0,0,s*.16);
    for(let j=0;j<4;j++)a.box(0x693d2c,s*(15+2.1*j),22,-32,1.76,22+j*3,7);
    for(const z of [48,69]){
      for(let j=0;j<7;j++){
        a.box(j%2?0x704331:0x865a38,s*13,1.9+j*3.8,z,8-j*.38,3.73,8);
        trim.box(metal,s*13,3.8+j*3.8,z,8.18-j*.38,.27,8.23);
      }
      physics.addBoxCenter(s*13,13,z,8,26,8);
      for(let k=0;k<4;k++)a.box(0x835535,s*13,28+k*2,z,9+k*4,2,9);
    }
    for(let j=0;j<3;j++){
      const x=s*(16+5*j),z=-(15+3*j);
      lines.line([[s*3,3,0],[s*7,.15,0],[x,.15,0],[x,.15,z],[x,.18,-38],[x,9,-38]],.12);
    }
  }
  for(const z of [48,69])a.box(0x644033,0,36,z,53,6,10);
  for(const r of [9,12,15]){
    for(const s of sides){
      trim.box(metal,s*r,.065,0,.24,.1,2*r);
      trim.box(metal,0,.065,s*r,2*r,.1,.24);
    }
  }
}
