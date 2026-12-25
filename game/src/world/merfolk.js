import * as THREE from 'three';
import { batchRigid, compactDevice } from '../graphics/sceneTools.js';

const colors = {
  thuy: [0x113b89,0x13d9ce,0xc0fbff],
  hoa: [0x7b174a,0xf56448,0xffdb81],
  kim: [0x324882,0xe7ac41,0xfff6c4],
  moc: [0x084253,0x30c795,0xd6ff97],
  tho: [0x492277,0xb373dd,0xffd9a1]
};

const tailPalettes = [
  [0x075985, 0x22d3ee, 0xfff7d0],
  [0x831843, 0xfb7185, 0xffedd5],
  [0x4c1d95, 0xa78bfa, 0xe0f2fe],
  [0x065f46, 0x5eead4, 0xf0fdfa],
  [0x854d0e, 0xfacc15, 0xfffbeb],
  [0x164e63, 0x67e8f9, 0xf5d0fe],
  [0x657a93,0xcbdfea,0xfff6ed], [0x1b588e,0x1dd2ab,0xf7a942]
];
let scaleTexture;

// One seamless repeat, two staggered rows. The scallop edges catch light as the tail flexes.
function scales() {
  if (scaleTexture) return scaleTexture;
  const tile = document.createElement('canvas');
  tile.width=64;
  tile.height=96;
  const ctx = tile.getContext('2d');
  ctx.fillStyle='#829bc7';
  ctx.fillRect(0,0,64,96);
  for (let j=2;j>=-1;j--) for (let i=-1;i<=1;i++) {
    const x=64*i+(j%2)*32, y=j*48;
    const fill=ctx.createLinearGradient(0,y,0,y+63);
    fill.addColorStop(0,'#6c779e');
    fill.addColorStop(0.8,'#e5f6ff');
    fill.addColorStop(1,'#ffffff');
    ctx.fillStyle=fill;
    ctx.strokeStyle='#92afbf';
    ctx.lineWidth=2;
    ctx.beginPath();
    ctx.moveTo(x-32,y);
    ctx.quadraticCurveTo(x-32,y+51,x,y+63);
    ctx.quadraticCurveTo(x+32,y+51,x+32,y);
    ctx.fill();
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(tile);
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  tex.colorSpace=THREE.SRGBColorSpace;
  tex.userData.shared = true;
  scaleTexture = tex;
  return tex;
}

export function buildMerfolk(elementId, female, style = 0, lightweight = false) {
  const [deep, reef, pearl] = style === 0 ? colors[elementId] : tailPalettes[(style - 1) % tailPalettes.length];
  const finStyle = style % 4;
  const variation=Math.sin(style*7.23);
  const group = new THREE.Group();
  group.name='merfolk';
  const trim=new THREE.MeshStandardMaterial({color:0xffdb84,metalness:0.62,roughness:0.27});
  const nacre=new THREE.MeshStandardMaterial({color:pearl,emissive:reef,emissiveIntensity:0.28,roughness:0.2});
  const enamel=new THREE.MeshStandardMaterial({color:deep,emissive:reef,emissiveIntensity:0.18,metalness:0.24,roughness:0.24});
  const waist = female?0.15:0.18, chest=female?0.208:0.26;
  function piece(geo,mat,x,y,z) {
    const mesh=new THREE.Mesh(geo,mat);
    mesh.position.set(x,y,z);
    group.add(mesh);
    return mesh;
  }
  const profile = [[0.21,1.06],[waist,1.25],[chest,1.5],[chest,1.61],[0.128,1.73],[0.095,1.79]];
  piece(new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),32),enamel,0,0,0).scale.z=0.79;
  for (const [r,y] of [[0.213,1.09],[waist+0.018,1.21],[0.14,1.72]]) {
    const ring=piece(new THREE.TorusGeometry(r,0.018,8,32),trim,0,y,0);
    ring.rotation.x=Math.PI/2;
    ring.scale.y=0.8;
  }
  const shell = new THREE.SphereGeometry(1,12,8);
  if (lightweight) {
    for (const side of [-1, 1]) {
      const shellScale = piece(shell, nacre, side * 0.18, 1.61, chest * 0.66);
      shellScale.scale.set(0.12, 0.095, 0.055);
      const fin = piece(shell, enamel, side * 0.27, 1.54, -0.11);
      fin.scale.set(0.045, 0.07, 0.18);
      fin.rotation.set(0.42, -side * 0.52, 0);
    }
  } else {
    for (const side of [-1,1]) {
      // Overlapping shell gorget, shoulder fins and a string of pearls across the back.
      for (let i=0;i<6;i++) {
        const a=side*(i+0.5)*0.23;
        const fan=piece(shell,i%2?nacre:trim,Math.sin(a)*chest,1.57+0.06*Math.abs(a),chest*0.69*Math.cos(a));
        fan.scale.set(0.044,0.137,0.036);
        fan.rotation.z=-a*0.65;
        piece(shell,nacre,Math.sin(a)*chest,1.43+0.17*Math.abs(a),-chest*0.79*Math.cos(a)).scale.setScalar(0.029);
      }
      for(let i=0;i<4;i++) {
        const fin=piece(shell,i%2?enamel:nacre,side*(0.235+i*0.041),1.665-i*0.024,-0.085-i*0.046);
        fin.scale.set(0.062,0.053,0.22-i*0.016);
        fin.rotation.set(0.45,-side*0.57,0);
      }
    }
    for(const side of [-1,1]) piece(new THREE.OctahedronGeometry(0.096,1),nacre,0,1.47,side*chest*0.82).scale.set(0.8,1.4,0.42);
  }
  batchRigid(group);

  // Parametric spine continues through the fork. Both fans share its phase and surface normals.
  const rings=lightweight?16:compactDevice?24:36, sides=lightweight?12:compactDevice?16:28;
  const uv=[], tint=[], indices=[], bind=[];
  const gradient=new THREE.Color(), dark=new THREE.Color(deep), bright=new THREE.Color(reef), tip=new THREE.Color(pearl);
  function strip(rows,cols,point) {
    const offset=bind.length;
    for(let j=0;j<=rows;j++) for(let i=0;i<=cols;i++) {
      point(j/rows,i/cols);
      if (i<cols && j<rows) {
        const a=offset+(cols+1)*j+i,b=a+cols+1;
        indices.push(a,b,a+1,a+1,b,b+1);
      }
    }
  }
  strip(rings,sides,(u,v)=>{
    const a=v*Math.PI*2;
    const r=0.202+0.092*Math.sin(u*Math.PI*1.4)-0.083*u;
    bind.push([u*1.72, Math.sin(a)*r, Math.cos(a)*r*0.77]);
    uv.push(v*(12+style%6),(1-u)*(10+variation*2));
    gradient.copy(dark).lerp(bright,0.25+0.65*u).lerp(tip,Math.pow(Math.abs(Math.cos(a)),5)*0.27);
    if(style) gradient.offsetHSL(.053*variation,.03,.024).lerp(tip,.32*Math.pow(Math.sin(a*3+style+u*(18+variation*7)),8));
    tint.push(...gradient.toArray());
  });
  for(const s of [-1,1]) {
    strip(lightweight?8:16,lightweight?10:16,(u,v)=>{
      const span=0.19+v*(1+.15*variation)*[0.55,0.78,0.48,0.68][finStyle];
      const fanCurve=[0.085,0.14,0.045,0.11][finStyle];
      const spread=u*(0.14+[0.48,0.64,0.4,0.57][finStyle]*v)+fanCurve*Math.sin(Math.PI*u);
      bind.push([1.65+u*span, s*(spread+v*0.047),0.057*Math.sin(v*14)*u+0.14*u*u]);
      uv.push(0.45,0.36);
      gradient.copy(dark).lerp(bright,0.46+0.46*u).lerp(tip,Math.pow(v,9)+0.26*Math.sin(v*25)**8);
      tint.push(...gradient.toArray());
    });
  }
  const geometry=new THREE.BufferGeometry();
  const position=new THREE.BufferAttribute(new Float32Array(bind.length*3),3).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position',position);
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(tint,3));
  geometry.setIndex(indices);
  const tail = piece(geometry,new THREE.MeshStandardMaterial({
    vertexColors:true,map:scales(),side:THREE.DoubleSide,roughness:0.31,metalness:0.22,
    emissive:reef,emissiveIntensity:0.11
  }),0,1.12,0);
  tail.name='fish-tail';
  tail.frustumCulled=false;
  let phase=0;
  function swim(dt,moving) {
    phase+=dt*(moving?6.4:2.8);
    const bend=moving?0.135:0.095;
    for(let i=0;i<bind.length;i++) {
      const [d,x,r]=bind[i];
      // The spine starts vertical at the waist and flattens toward the flukes.
      const a=Math.min(1,d/0.96)*Math.PI*0.5;
      const wave=phase-d*3;
      const y=-0.61*Math.sin(a)+d*bend*Math.sin(wave);
      const z=-0.61*(1-Math.cos(a))-Math.max(0,d-0.96);
      position.setXYZ(i,x+d*0.052*Math.cos(wave),y-r*Math.sin(a),z+r*Math.cos(a));
    }
    position.needsUpdate=true;
    geometry.computeVertexNormals();
  }
  swim(0,false);
  group.visible=false;
  return {group,swim,tail};
}

// Both legs retract toward the hip as the flukes unfurl from that same pivot.
// Use a depth band and a finite rate so reversing on the shoreline is continuous.
export function waterForm(rig,form,target,dt,moving) {
  const prev=form.blend ?? target;
  const amount=prev+THREE.MathUtils.clamp(target-prev,-dt*2.4,dt*2.4);
  form.blend=amount;
  const u=amount*amount*(3-2*amount);
  for(const leg of [rig.leftLeg,rig.rightLeg]){
    leg.userData.hipX ??= leg.position.x;
    leg.position.x=leg.userData.hipX*(1-u);
    leg.scale.setScalar(Math.max(.001,1-u));
    leg.visible=u<.9999;
  }
  if(rig.landOutfit) {
    rig.landOutfit.scale.set(1-u*.36,1,1-u*.36);
    rig.landOutfit.visible=u<.9999;
  }
  form.group.visible=u>.0001;
  if(form.group.visible){
    form.group.scale.set(u,1,u);
    form.tail.scale.set(1,u,u);
    form.swim(dt,moving);
  }
  return u;
}
