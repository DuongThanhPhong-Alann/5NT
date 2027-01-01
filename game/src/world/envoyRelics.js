import * as T from 'three';
import { group, mesh, sculpt, vec, tau, glow } from './celestialArt.js';

const gold=0xf2ba54, ivory=0xffefc1, ink=0x311e4a;

function mirror(root,probe){
  root.name='Gương Ánh Sáng';
  const frame=sculpt(root,.56);
  frame.disc(0xfbf5da,0,.09,0,.056,.63,.064);
  for(const y of [-.22,-.14,.22,.32,.41])frame.disc(gold,0,y,0,.083,.048);
  frame.gem(0x9fedff,0,-.3,0,.085,.15,.082);
  const y=.99;
  // The rim, scallops and glass follow the same oval.
  const point=(a,r,z)=>[r*Math.sin(a),y+1.21*r*Math.cos(a),z];
  for(const [r,width,z,c] of [[.495,.053,0,gold],[.46,.021,.049,ivory],[.565,.014,0,ivory]]){
    frame.add(new T.TorusGeometry(r,width,8,72).scale(1,1.21,1),c,0,y,z);
  }
  for(let j=0;j<16;j++){
    const a=j*tau/16;
    const base=point(a,.51,0),tip=point(a,j%4===0?.717:.61,0);
    frame.bar(gold,base,tip,.071,.008,6);
    frame.gem(j%2?ivory:0x58dbf2,...point(a,.542,.049),.043,.051,.029);
    for(const s of [-1,1])frame.curve(gold,[base,point(a+s*.15,.564,0),tip],.014,9);
  }
  for(const s of [-1,1]){
    frame.curve(gold,[[0,.17,0],[s*.15,.28,0],[s*.38,.32,0],[s*.43,.49,0],[s*.32,.48,0]],.034);
    frame.gem(ivory,s*.38,.31,0,.071,.152,.036,0,0,-s*.65);
  }
  frame.finish().material.roughness=.22;
  const glass=mesh(root,new T.SphereGeometry(1,48,24),new T.MeshPhysicalMaterial({
    color:0x9de5ff,roughness:.055,metalness:.72,clearcoat:1,
    emissive:0x79c6e9,iridescence:.66,iridescenceIOR:1.42
  }),0,y,0);
  glass.scale.set(.471,.566,.088);
  // Borrow the altar's cubemap for this close-up. The gem owns the texture.
  if(probe)glass.material.onBeforeCompile=shader=>{
    shader.uniforms.courtView=probe;
    shader.fragmentShader='uniform samplerCube courtView;\n'+shader.fragmentShader.replace(
      '#include <opaque_fragment>',`
        vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
        outgoingLight=mix(outgoingLight,textureCube(courtView,ray).rgb*vec3(.69,.89,1.)+.075,.49);
        #include <opaque_fragment>`);
  };
  const gleam=sculpt(root);
  for(const s of [-1,1]){
    gleam.gem(0xfff9e5,0,y+s*.161,.094,.026,.213,.01);
    gleam.gem(0xfff9e5,s*.113,y,.094,.156,.024,.01);
    gleam.curve(0xd6fcff,[[-.35,.82+s*.04,.057],[-.23,1.11+s*.04,.084],[.05,1.43+s*.04,.05]],.012);
  }
  const star=gleam.finish();
  star.material.emissive.setHex(0xffefac);
  return {tip:vec(0,y,.097),pulse(t,power){
    glass.material.emissiveIntensity=.29+.2*power;
    star.material.emissiveIntensity=.61+power*(1+.31*Math.sin(5*t));
  }};
}

function fan(root){
  root.name='Quạt Gió';
  const count=14, ribs=[],cloth=[],tints=[];
  const joint=group(root,0,.15,0);
  const handle=sculpt(root,.46);
  handle.disc(0x235a64,0,-.03,0,.067,.39,.074);
  for(const y of [-.21,.11])handle.disc(gold,0,y,0,.093,.046);
  handle.oval(gold,0,.15,0,.138,.138,.105);
  handle.gem(0x4bd7c6,0,.15,.102,.078,.078,.04);
  handle.curve(gold,[[0,-.21,0],[.06,-.39,0],[.12,-.43,0]],.016);
  handle.gem(0xf8458c,.12,-.46,0,.067,.108,.06);
  for(let i=-2;i<=2;i++)handle.bar(0xf76f95,[.12,-.51,0],[.14+i*.035,-.81+.015*Math.abs(i),0],.016,.01);
  handle.finish();
  // Each pair of facets between two bamboo ribs folds into a valley.
  const bands=[.47,.51,.61,.94,1,1.128,1.16];
  const colors=[gold,0xa02c60,0xff88ad,0xffc9bd,0xffedae,0xe14679,ivory];
  const idx=[];
  for(let j=0;j<=count*2;j++){
    for(let k=0;k<bands.length;k++){
      const v=cloth.length/3;
      cloth.push(0,0,0);
      new T.Color(colors[k]).multiplyScalar(j%2?.56:1.1).toArray(tints,v*3);
      if(j&&k){
        const prev=v-bands.length;
        idx.push(prev-1,prev,v,v, v-1,prev-1);
      }
    }
    if(j%2)continue;
    const rib=group(joint),edge=j===0||j===count,a=sculpt(rib,.34);
    a.bar(edge?ink:gold,[0,0,0],[0,1.17,.012],edge?.033:.014,edge?.044:.009);
    a.bar(ivory,[0,.45,.021],[0,1.17,.026],.007,.005);
    a.gem(edge?0x41dece:ivory,0,1.12,.025,.026,.081,.019);
    if(!edge){
      a.gem(0xfdf3dc,0,.86,.023,.021,.127,.009);
      for(const s of [-1,1])a.gem(0xffdcaf,s*.033,.805,.021,.015,.081,.012,0,0,-s*.53);
    }
    a.finish();
    ribs.push(rib);
  }
  const geo=new T.BufferGeometry();
  const pos=new T.Float32BufferAttribute(cloth,3).setUsage(T.DynamicDrawUsage);
  geo.setAttribute('position',pos);
  geo.setAttribute('color',new T.Float32BufferAttribute(tints,3));
  geo.setIndex(idx);
  const silk=mesh(joint,geo,new T.MeshStandardMaterial({
    vertexColors:true,side:T.DoubleSide,flatShading:true,roughness:.48,emissive:0x7b163e
  }));
  geo.boundingSphere=new T.Sphere(vec(),1.21);
  let last=-1;
  return {tip:vec(0,1.34,.02),pulse(t,power){
    silk.material.emissiveIntensity=.07+.19*power;
    if(power===last)return;
    last=power;
    const spread=.24+1.04*power;
    ribs.forEach((rib,j)=>{rib.rotation.z=(1-2*j/count)*spread;});
    for(let j=0;j<=count*2;j++){
      const angle=(j/count-1)*spread;
      const fold=j%2?Math.sqrt(1.32**2-spread**2)/count:0;
      bands.forEach((r,k)=>pos.setXYZ(j*bands.length+k,r*Math.sin(angle),r*Math.cos(angle),-fold*r));
    }
    pos.needsUpdate=true;
  }};
}

function lightningStaff(root){
  root.name='Gậy Lôi';
  const shaft=sculpt(root,.45);
  shaft.disc(ink,0,.34,0,.044,2.88,.063,12);
  for(let i=0;i<21;i++){
    shaft.disc(i%5?0xa37fd7:gold,0,-1.05+i*.14,0,i%5?.061:.083,i%5?.018:.057);
  }
  shaft.gem(gold,0,-1.15,0,.096,.264,.09);
  for(const s of [-1,1]){
    shaft.curve(gold,[[0,1.28,0],[s*.12,1.57,0],[s*.357,1.83,0],[s*.34,2.14,0],[s*.206,2.26,0]],.034);
    shaft.curve(0xaf81ff,[[0,.35,s*.064],[s*.068,.64,0],[0,.93,-s*.07],[-s*.073,1.22,0],[0,1.49,s*.071]],.022);
    shaft.bar(ivory,[s*.15,1.59,0],[s*.5,1.95,0],.072,.004);
    shaft.gem(0xe3a5ff,s*.207,2.25,0,.056,.116,.058,0,0,s*.43);
  }
  shaft.ring(gold,0,1.98,0,.286,.022,0);
  shaft.finish().material.roughness=.26;
  const spark=sculpt(root);
  // A single jagged lightning bolt sits above the suspended amethyst.
  const bolt=new T.Shape();
  bolt.moveTo(.115,2.88);
  for(const [x,y] of [[-.203,2.44],[-.04,2.44],[-.119,2.134],[.205,2.564],[.038,2.564]])bolt.lineTo(x,y);
  bolt.closePath();
  spark.add(new T.ExtrudeGeometry(bolt,{depth:.072,bevelSize:.012,bevelThickness:.019,bevelSegments:2}),0xfff4b8,0,0,-.036);
  const flash=spark.finish();
  flash.material.emissive.setHex(0xffe1a6);
  const stone=mesh(root,new T.OctahedronGeometry(.184),new T.MeshStandardMaterial({
    color:0x7b28fa,roughness:.1,emissive:0x8833ff
  }),0,1.984,0);
  stone.scale.y=1.38;
  const arcs=group(root),arc=sculpt(arcs);
  for(const s of [-1,1]){
    const points=[[0,1.55,0],[s*.134,1.87,.15],[s*.25,1.84,.13],[s*.197,2.06,.14],[s*.32,2.19,0],[0,2.43,0]];
    for(let j=1;j<points.length;j++)arc.bar(0xe1bbff,points[j-1],points[j],.015);
  }
  const glowArc=arc.finish();
  glowArc.material.dispose();
  glowArc.material=glow(0xeaccff);
  return {tip:vec(.115,2.88,0),pulse(t,power){
    stone.rotation.y=t*1.49;
    const blink=power*(.62+.38*Math.sin(t*25));
    stone.material.emissiveIntensity=.52+blink;
    flash.material.emissiveIntensity=.22+blink*.75;
    glowArc.material.opacity=power*.42+blink;
    arcs.rotation.y=t*4.5;
  }};
}

const makers={light:mirror,wind:fan,thunder:lightningStaff};

// These relics keep their own silhouette as they cast. The beam originates
// at the face of the mirror, the middle rib of the fan or the bolt's tip.
export function equipEnvoy(rig,id,probe){
  const arm=rig.rightArm,root=group(arm,...arm.userData.grip);
  root.scale.setScalar(id==='light'?.88:.84);
  const model=makers[id](root,probe);
  const tip=group(root,...model.tip.toArray());
  tip.name='spell-tip';
  const pose=new T.Euler(0,0,0,'YXZ'),local=new T.Quaternion();
  return {tip,update(t,power,aim){
    const sway=Math.sin(t*2.6);
    if(id==='light')pose.set(-.13-.09*aim,.18+.44*aim,-.31+.23*aim);
    if(id==='wind')pose.set(.08+aim*.23,.06+aim*.84,-.57+.17*power*sway+.45*aim);
    if(id==='thunder')pose.set(.08+.62*aim,.1,-.33+.18*power);
    root.quaternion.copy(arm.quaternion).invert().multiply(local.setFromEuler(pose));
    model.pulse(t,power);
    return tip;
  }};
}
