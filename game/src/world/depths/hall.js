import * as T from 'three';
import {group,mesh,sculpt,vec,tau,runes,mist,glow} from '../celestialArt.js';
import {palette} from '../altar.js';
import {circuit} from './flow.js';


const stone=[0x394256,0x405344,0x226680,0x302430,0x825639];
const edge=[0xe4aa40,0x92ac53,0x83dbde,0xd76b37,0xe1b372];
const rock=[0x272335,0x20392d,0x0c3855,0x241622,0x493239];
const lithic=[0xbfa36c,0x78503a,0x499da6,0x412939,0xa37953];
const sides=[-1,1];
const sin=Math.sin,cos=Math.cos;
const radial=(a,r,y)=>[sin(a)*r,y,cos(a)*r];

// Local coordinates give consistent grain size on the merged walls, vaults
// and stone blocks, including vertical faces and the sides of the stairs.
function weather(obj,strength){
  const m=obj.material;
  m.roughness=.67;
  m.onBeforeCompile=shader=>{
    shader.uniforms.wear={value:strength};
    shader.vertexShader='varying vec3 surfacePos;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nsurfacePos=position;');
    shader.fragmentShader=`
      varying vec3 surfacePos;
      uniform float wear;
      float grain(vec3 p){
        vec3 a=floor(p),u=fract(p);u=u*u*(3.-2.*u);
        vec4 f=dot(a,vec3(1.,57.,113.))+vec4(0.,1.,57.,58.);
        vec4 q=mix(fract(sin(f)*4375.81),fract(sin(f+113.)*4375.81),u.z);
        return mix(mix(q.x,q.y,u.x),mix(q.z,q.w,u.x),u.y);
      }
      `+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 stone=surfacePos*.63;
      float b=grain(stone)+.44*grain(stone*3.7)+.19*grain(stone*19.);
      float seam=exp(-155.*abs(grain(stone*.3+b*.11)-.5));
      diffuseColor.rgb*=1.+wear*(.73*b-.63-.49*seam);
      if(surfacePos.y<.08){
        vec2 offset=(surfacePos.xz-vec2(14.,-17.))/vec2(12.,15.);
        diffuseColor.rgb*=1.-.68*exp(-dot(offset,offset)*1.64);
        diffuseColor.rgb*=.55+.45*smoothstep(6.,12.,length(surfacePos.xz));
      }
      `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      normal=normalize(normal+.105*wear*vec3(dFdx(b),dFdy(b),0.));
      `);
  };
  return obj;
}

function crystal(a,x,y,z,h,c,tilt=0){
  const w=h*.14;
  const g=new T.CylinderGeometry(w*.76,w,h*.8,6);
  const p=g.attributes.position;
  for(let j=0;j<p.count;j++)if(p.getY(j)>0)p.setY(j,p.getY(j)+p.getX(j)*.97);
  g.computeVertexNormals();
  a.add(g,c,x,y+.38*h,z,0,0,tilt);
}

// The two galleries have actual collision decks and continuous stairs.
// Landings remain clear regardless of the architecture surrounding them.
export function hall(root,physics,i,phone){
  const a=sculpt(root,.11),trim=sculpt(root,i===0?.78:.36),c=palette[i],metal=edge[i];
  const lines=circuit(root,c);
  const rings=[],lights=[],blooms=[],life=[];
  const ground=stone[i],trimColor=lithic[i];
  const freestanding=(x,z,r,h)=>physics.addCylinder(x,z,r,-.2,h);
  const rune=(x,y,z,r,count=48,upright=false)=>{
    const m=runes(group(root,x,0,z),r,y,c,count,upright);
    rings.push(m);
    return m;
  };
  a.box(rock[i],0,-1.2,0,166,2.32,196);
  for(let j=-8;j<=8;j++)for(let k=-9;k<=9;k++){
    const x=j*9,z=k*9;
    a.box((j+k)%2?ground:new T.Color(ground).multiplyScalar(.83),x,-.23,z,8.96,.46,8.96);
    if(j===0&&k>=3)trim.gem(metal,0,.015,z,.68,.05,1.82);
  }
  for(let j=0;j<56;j++){
    const t=tau*j/56, h=68+17*sin(j*24.32);
    const [x,,z]=radial(t,111+6*cos(13*j),0);
    const r=i===4?18:21;
    a.disc(j%3===0?ground:rock[i],x,h*.44,z,r,h,r*(1.05+.37*sin(5*j)),i===3?6:9);
    if(i===4)for(let k=0;k<9;k++)
      a.disc(k%3?trimColor:ground,x,4+k*7+sin(j*5),z,21,3.4+sin(k*2),23,10);
    if(i===0||i===4)for(let n=0;n<4;n++)
      crystal(trim,x*.82+n*1.1,0,z*.82,10+5*cos(j*n)+n*5,n%2?metal:0xa5c0c9,sin(j+n)*.28);
  }
  const vault=mesh(root,new T.SphereGeometry(154,64,32),new T.MeshBasicMaterial({side:T.BackSide,color:rock[i]}));
  vault.scale.y=.68;
  const roofY=[54,58,63,66,55][i];
  for(const s of sides){
    const x=s*37;
    const inner=s>0?32:28;
    a.box(ground,(inner+64)*s*.5,9.43,-18,64-inner,1.14,44);
    physics.addFloor(inner*s,64*s,-40,4,10,1.14);
    physics.addRamp(x-5,x+5,4,36,'z',36,4,0,10);
    for(let k=0;k<32;k++){
      const y=(k+.5)*10/32,z=35.5-k;
      a.box(ground,x,y-.26,z,10,.52,1.01);
      trim.box(metal,x,y,z+.43,10,.032,.13);
    }
    for(const d of sides){
      const px=x+d*5.35;
      trim.bar(metal,[px,.81,36],[px,10.81,4],.13);
      for(let k=0;k<=8;k++)a.disc(trimColor,px,.47+1.25*k,36-4*k,.29,1.03);
      lines.line([[px,.92,36],[px,10.92,4],[px,11,-11]],.11,42);
    }
    for(const z of [-38,-17,2])for(const size of [30,62]){
      if(s>0 && size===30)continue;
      a.disc(trimColor,s*size,17.5,z,2.06,35,1.34,14);
      trim.disc(metal,s*size,31,z,2.78,1.8,2.33);
      freestanding(s*size,z,2.06,35);
    }
    a.box(ground,s*46,32,-18,37,2,44);
    a.box(ground,s*48,21,-39,28,22,1.6);
    physics.addBoxCenter(s*48,21,-39,28,22,1.6);
    trim.ring(metal,s*46,21,-37,8,.28,0);
    rune(s*46,21,-36.9,7,32,true);
    a.disc(trimColor,s*46,10.68,-17,4,1.36,3.11,10);
    freestanding(s*46,-17,3.7,12);
    rune(s*46,11.6,-17,4.6,24);
    crystal(trim,s*46,11.3,-17,6,c);
    lines.line([[0,.16,0],[s*14,.14,4],[s*25,.16,11],[x,.18,36],[x,10.11,4],[46*s,10.1,-17],[46*s,15,-17]],.18);
    for(let j=0;j<5;j++){
      const z=28+12*j,x=s*(j===0?19:14);
      const h=27+j%2*3;
      a.disc(trimColor,x,h*.5,z,1.73,h,1.19,i===3?6:18);
      freestanding(x,z,1.69,h);
      for(const y of [1,3,h-2,h])trim.disc(metal,x,y,z,2.1,.61,2.08,16);
      trim.bar(metal,[x,1,z+1.64],[x,h,z+1.2],.1);
      if(s===1)for(const r of [x,x+1.1])trim.ring(metal,0,h,z,r,.35,0,0,0,Math.PI);
      lines.line([[0,.1,z],[x,.1,z],[x-s*1.78,.3,z+1],[x-s*1.42,h,z+1]],.107,z);
    }
    for(const x of [5,7.3])trim.box(metal,s*x,.033,48,.2,.06,73);
    for(const z of [-58,54])for(const x of [35,54,69]){
      const px=s*x;
      const r=3+1.7*cos(x);
      a.disc(trimColor,px,roofY*.5,z,r,roofY,r*1.16,i===3?6:16);
      freestanding(px,z,r,roofY);
      for(let y=2;y<roofY;y+=8)trim.disc(metal,px,y,z,r*1.23,1.2,r*1.14);
    }
  }
  // Base, concentric intarsia, and five different altar silhouettes.
  const facets=[10,24,32,12,8][i];
  for(let j=0;j<6;j++){
    a.disc(j%2?trimColor:ground,0,.29+j*.58,0,7-j*.6,.58,6.9-j*.6,facets);
    trim.disc(metal,0,.56+j*.58,0,7.04-j*.6,.092,7.03-j*.6,facets);
  }
  freestanding(0,0,6.8,4.2);
  for(const r of [8,10.6,13.1,19,22]){
    trim.ring(metal,0,.018,0,r,.095,Math.PI/2,0,0,tau,112);
  }
  for(const r of [9,15,21])rune(0,.18,0,r,r*4);
  for(let j=0;j<16;j++){
    const angle=tau*j/16;
    const [x,,z]=radial(angle,6,0);
    if(i===0){
      trim.bar(metal,[x,1,z],[x*.71,5.43,z*.71],.32,.08);
      trim.gem(0xd8ecff,x*.71,5.6,z*.71,.31,.85,.31);
    }else if(i===1){
      a.curve(0x614134,[radial(angle,12,.06),radial(angle+.19,7,.32),radial(angle,4,3.84),radial(angle-.23,4.2,5.19)],.49);
      trim.oval(metal,x*.82,3.5,z*.82,.96,.31,1.95,-.65,angle);
    }else if(i===2)trim.curve(0x70d4dc,[radial(angle,8,.15),radial(angle+.49,6,2),radial(angle+1,4,4.3)],.21);
    else if(i===3)trim.gem(0xff8024,x*1.8,.12,z*1.8,.47,.16,j%2?2:3.1,0,angle);
    else a.box(trimColor,x,1.4,z,1.77,2.8,1.05,0,angle);
    const start=radial(angle,4,3.6);
    const path=[start,radial(angle,7.6,.21),radial(angle,.1+14,.13),radial(angle+sin(2*j)*.05,23,.13),
      radial(angle,50,.12),radial(angle+.03,81,.22),radial(angle,89,14),radial(angle+.2,90,47)];
    lines.line(path,.14,6,86);
    if(j%2===1){
      const [u,,v]=radial(angle,21,0);
      crystal(trim,u,0,v,4.13,c);
      freestanding(u,v,.54,4);
      lights.push(vec(u,3.78,v));
    }
  }
  rune(0,26,-51,18,56,true);
  for(const r of [16.4,19.6,22.2])trim.ring(metal,0,26,-51,r,.36,0);
  for(let j=0;j<16;j++){
    const t=j*tau/16;
    trim.gem(metal,22*cos(t),26+22*sin(t),-51,.69,2.93,1,0,0,t-Math.PI/2);
  }
  if(i===0){
    // Ribbed gilded apse with fluted platinum supports and hanging pendants.
    for(let j=-5;j<=5;j++){
      const x=j*8.3;
      a.box(0x292238,x,25,-65,8.23,50,2);
      for(const s of sides){
        trim.bar(0xd8dce6,[x+3*s,0,-63],[x+3*s,51,-63],.49,.31,12);
        for(let k=0;k<5;k++)trim.bar(metal,[x,6+10*k,-63],[x+3*s,10*k+10,-63],.18);
      }
      trim.curve(metal,[[x,48,-63],[x*.85,57,-38],[x*.5,62,-12],[0,64,0]],.42);
    }
    for(let j=0;j<20;j++){
      const t=tau*j/20,[x,,z]=radial(t,46,0);
      if(z>16||Math.abs(x)>28&&z<6)continue;
      freestanding(x,z,3.12,54);
      for(let k=0;k<10;k++)trim.bar(k%2?metal:0xd6dce5,[x+2*sin(.628*k),0,z+2*cos(.628*k)],
        [x+1.64*sin(.628*k),53,z+1.64*cos(.628*k)],.66,.48,9);
      for(const y of [2,6,42,47,52])trim.disc(metal,x,y,z,3.49,1.3,3.1,16);
      trim.curve(metal,[[x,52,z],[x*.83,59,z*.83],[0,66,0]],.75);
      for(let k=0;k<5;k++)trim.gem(0xffe7a4,x+k-2,39-3*cos(k*2),z,.46,4+cos(k),.46);
    }
  }else if(i===1){
    for(let j=0;j<21;j++){
      const t=tau*j/21,x=sin(t),z=cos(t);
      const rootPath=[[17*x,84,-62+17*z],[12*x,40,-62+12*z],[24*x,13,-62+25*z],
        [50*x,3,-62+27*z],[70*x,.3,-62+32*z]];
      a.curve(j%3?0x5c3926:0x775237,rootPath,4.22);
      const crown=[[0,73,-62],[x*29,58,-35+z*26],[x*56,49,z*49],[x*74,29,z*71],[x*81,-3,z*75]];
      a.curve(0x67432b,crown,3.1);
      lines.line(crown.map(([x,y,z])=>[x,y-3,z]),.22,55,52);
      if(z>.38){
        const baseX=49*x,baseZ=-62+30*z;
        freestanding(baseX,baseZ,3.8,8);
      }
      for(let k=0;k<6;k++){
        const u=x*54+k*2,v=z*51;
        a.oval(k%2?0x245a37:0x4f8340,u,48+k,v,12,6,10);
        trim.curve(0x59853d,[[u,51,v],[u-3,35,v+3],[u+1,14+k*3,v]],.17);
      }
    }
    for(let j=0;j<26;j++){
      const t=tau*j/26;
      const b=group(root,cos(t)*25,.03,sin(t)*25),petals=sculpt(b);
      for(let k=0;k<8;k++){
        const f=k*tau/8;
        petals.oval(k%2?0xffc5af:0xf187ac,.76*sin(f),.85,.76*cos(f),.42,.22,.82,-.6,f);
        petals.oval(0x578234,1.08*sin(f),.36,1.08*cos(f),.61,.24,1.19,-.14,f);
      }
      petals.oval(0xffdb7a,0,.84,0,.6,.4,.6);
      petals.finish();
      blooms.push(b);
      const x=cos(t)*29,z=sin(t)*29;
      a.disc(0xd6c99a,x,.53,z,.17,1,.12);
      trim.oval(0x5bdeca,x,1.12,z,.84,.39,.84);
    }
    freestanding(0,-61,20,90);
  }else if(i===2){
    const glass=mesh(root,new T.SphereGeometry(81,72,32,0,tau,0,1.56),glow(0x54dcee,.064));
    glass.scale.y=.81;
    for(let j=0;j<18;j++){
      const t=tau*j/18;
      trim.curve(0x4c9eab,[radial(t,81,0),radial(t,74,28),radial(t,49,52),radial(t,0,66)],.61,36);
      const x=sin(t)*76,z=cos(t)*76;
      for(let k=0;k<8;k++){
        const q=x+(k-4)*2;
        a.curve(k%2?0xf07182:0xd78e68,[[x,0,z],[x+k*.42,10,z+k],[q,15+k,z+3],[q+sin(k)*2,23+k*2,z]],1.12);
        a.curve(0xedaba3,[[q,15+k,z+3],[q+5,18+k,z+2],[q+6,25+k,z+1]],.52);
      }
    }
    for(let j=0;j<4;j++){
      const pool=rune(0,4+j*1.6,0,6.8+.58*j,32);
      pool.parent.rotation.z=.23*j;
    }
  }else if(i===3){
    a.disc(0x211823,15,1.08,-17,8,2.16,7,9);
    for(let j=0;j<54;j++){
      const t=tau*j/54,h=19+19*(1+cos(j*5.3));
      const [x,,z]=radial(t,82,0);
      a.disc(0x291f30,x,h*.5,z,5.77,h,5.25,6);
      trim.disc(0xff6628,x,h,z,5.27,.54,5.21,6);
      if(j%2)continue;
      const trail=[[x,h,z],[x*.97,h*.6,z*.95],[x*.91,.6,z*.91],
        [x*.81,.17,z*.71],[x*.54,.16,z*.56],[x*.5,.15,z*.43]];
      a.curve(0xc33813,trail,1.42);
      lines.line(trail,1.51,24+j,64);
    }
    for(let k=0;k<6;k++){
      const r=19+k*5;
      trim.ring(metal,0,60-k*2,0,r,.83,Math.PI/2);
      rune(0,59-k*2,0,r-2,80);
    }
  }else{
    // Suspended strata and multi-storey mining galleries cut across the cliff.
    for(let k=0;k<5;k++){
      const y=7+11*k;
      a.box(k%2?trimColor:ground,0,y,-66,143,2.6,17);
      for(let j=-8;j<=8;j++){
        a.disc(ground,8*j,y+5,-61,1.61,11,1.03,8);
        crystal(trim,8*j,y+1,-58,6,j%2?0x75dbde:metal);
      }
      lines.line([[-71,y,-57],[0,y,-57],[71,y,-57]],.39,4*k);
    }
    for(let j=0;j<50;j++){
      const t=tau*j/50,[x,,z]=radial(t,74,0);
      const r=2+2*sin(j*.78)**2;
      a.disc(trimColor,x,36,z,r,72,r*.7,8);
      a.disc(rock[i],x,67,z,r,14,r*3,8);
      freestanding(x,z,r,73);
      for(let k=0;k<5;k++)trim.disc(metal,x,7+9*k,z,r*1.21,1.03,r*1.29,9);
    }
  }

  if(i===1||i===2){
    const fish=i===2;
    for(let j=0;j<(phone?10:20);j++){
      const b=group(root),w=sculpt(b);
      if(fish){
        w.oval(j%2?0xffad52:0x7dcfeb,0,0,0,.27,.58,1.17);
        w.gem(0x76cdf5,0,0,-1.19,.1,.72,.44);
        w.gem(0x2878be,0,.56,0,.13,.31,.62);
      }else for(const s of sides)w.oval(0xffdd76,s*.18,0,0,.23,.043,.28,0,0,.49*s);
      w.finish();
      life.push(b);
    }
  }
  const pools=[];
  for(const s of sides){
    const water=mesh(root,new T.CircleGeometry(12,64),new T.MeshStandardMaterial({
      color:i===3?0xa53312:0x247a8a,roughness:.15,metalness:.38,emissive:i===3?0xff3908:c
    }),s*51,.066,21);
    water.rotation.x=-Math.PI/2;
    water.visible=i!==0;
    pools.push(water);
    if(i!==0){
      trim.ring(metal,s*51,.08,21,12,.31);
      freestanding(s*51,21,11.8,1);
      for(let k=0;k<6;k++){
        const u=tau*k/6;
        const x=s*51+sin(u)*9,z=21+cos(u)*9;
        lines.line([[x,.21,z],[s*51,.21,21],[s*51,.24,21+s*10]],.11,54);
        if(i===4)crystal(trim,x,0,z,9,0x9cd3d3,u*.05);
      }
    }
  }
  const architecture=weather(a.finish(),.95);
  architecture.castShadow=false;
  const inlay=trim.finish();
  inlay.castShadow=false;
  const dust=mist(root,72,36,c,phone?360:880);
  const send=lines.finish();
  return {lights,update(t,dt,v,pulse){
    const p=v.output;
    send(dt,p,pulse);
    rings.forEach((r,j)=>{
      r.rotation.z+=(j%2?-1:1)*dt*(.031+.021*(j%7))*(.35+1.3*p+3*pulse);
      r.material.opacity=.12+.74*p+.12*sin(2*t+j);
    });
    for(const m of pools)m.material.emissiveIntensity=(i===3?1.6:.24)*(.09+p)*(.9+.15*sin(t*3));
    inlay.material.emissive.setHex(c).multiplyScalar((.014+.048*p+.053*pulse)*(1+.26*sin(t*1.61)));
    blooms.forEach((b,j)=>{
      const growth=.3+.7*p+.17*pulse+.12*sin(t*.83+j);
      b.scale.set(growth,growth*growth,growth);
    });
    life.forEach((b,j)=>{
      const angle=t*(.04+.01*(j%5))+j*.53,r=27+j*.89;
      b.position.set(r*cos(angle),(i===2?17:3)+j*.53+sin(2*angle+j),r*sin(angle));
      b.rotation.y=-angle+.24*sin(t*4+j);
      b.rotation.z=.42*sin(2*t+j);
    });
    dust.rotation.y=t*.052;
    dust.position.y=1.2*sin(t*.61);
    dust.material.size=.09+.17*p+.23*pulse;
    dust.material.opacity=.19+.7*p;
  }};
}
