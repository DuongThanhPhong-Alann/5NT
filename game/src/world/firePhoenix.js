import * as THREE from 'three';
import { burst, trail } from './magicEffects.js';
import { batchRigid, compactDevice } from '../graphics/sceneTools.js';

const V = THREE.Vector3;
const TAU = 2*Math.PI;

// Loft each feather along a curved shaft. The vanes fold around the shaft, taper,
// then catch a thin gold edge. Batch a whole tract into one draw per wing joint.
function plumage(parent) {
  const positions=[], colors=[], triangles=[];
  const rows = compactDevice ? 10 : 17;
  const color=new THREE.Color();
  const scarlet=new THREE.Color(0xb41025), orange=new THREE.Color(0xff5010);
  const sun=new THREE.Color(0xffbe22), light=new THREE.Color(0xfff4a6);
  const geometry=new THREE.BufferGeometry();
  const mesh=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({
    vertexColors:true, side:THREE.DoubleSide, emissive:0x570805,
    roughness:0.42, metalness:0.14
  }));
  parent.add(mesh);
  return {
    add(start, control, end, width, heat=0, tilt=0) {
      const curve=new THREE.QuadraticBezierCurve3(new V(...start),new V(...control),new V(...end));
      const lanes = [-1,-0.91,-0.28,-0.06,0,0.06,0.46,0.95,1];
      const base=positions.length/3;
      for (let i=0;i<=rows;i++) {
        const t=i/rows;
        const center=curve.getPoint(t);
        const tangent=curve.getTangent(t);
        const across=new V(tangent.z,tilt,-tangent.x).normalize();
        const breadth=width*(0.02+Math.sin(Math.PI*Math.pow(t,1.12))**0.7);
        for (let j=0;j<lanes.length;j++) {
          const v=lanes[j], edge=Math.abs(v);
          const point=center.clone().addScaledVector(across,breadth*v);
          point.y += breadth*(0.32-0.51*edge);
          if (edge===1 && i%3===0 && t<0.85) point.addScaledVector(tangent,-0.048);
          positions.push(...point.toArray());
          color.copy(scarlet).lerp(orange,Math.max(0,0.48-0.36*edge+heat*0.39));
          color.lerp(sun,Math.min(1,heat*0.57+Math.pow(t,4))).multiplyScalar(0.56+0.44*Math.sin(t*2.1));
          if (edge===1 || v===0) color.lerp(light,0.3+0.54*t);
          if (i===rows) color.copy(light);
          colors.push(...color.toArray());
          if (i<rows && j<lanes.length-1) {
            const a=base+i*lanes.length+j, b=a+lanes.length;
            triangles.push(a,b,a+1,b,b+1,a+1);
          }
        }
      }
    },
    finish() {
      geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
      geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
      geometry.setIndex(triangles);
      geometry.computeVertexNormals();
    }
  };
}

export function buildPhoenix(rank=2) {
  const bird=new THREE.Group();
  bird.name='fire-phoenix';
  const gold=new THREE.MeshStandardMaterial({color:0xffb320,emissive:0xc94704,metalness:0.45,roughness:0.27});
  const red=new THREE.MeshStandardMaterial({color:0xd62013,emissive:0x801301,roughness:0.44});
  const ivory=new THREE.MeshBasicMaterial({color:0xfff7bd});
  const black=new THREE.MeshStandardMaterial({color:0x210817,roughness:0.2});
  const oval=new THREE.SphereGeometry(1,18,12);
  function ellipsoid(parent,mat,x,y,z,w,h,l) {
    const part = new THREE.Mesh(oval,mat);
    part.position.set(x,y,z);
    part.scale.set(w,h,l);
    parent.add(part);
    return part;
  }
  // Flight muscles, rising neck, overlapping breast coverts.
  ellipsoid(bird,red,0,0,0,0.45,0.43,1.15);
  ellipsoid(bird,gold,0,-0.11,0.43,0.36,0.37,0.74).rotation.x=-0.25;
  const neck=new THREE.CatmullRomCurve3([
    new V(0,0.03,0.55),new V(0,0.26,0.87),new V(0,0.6,1.01),new V(0,0.71,1.34)
  ]);
  bird.add(new THREE.Mesh(new THREE.TubeGeometry(neck,18,0.231,14),gold));
  const mantle = plumage(bird);
  // Scalloped magma breastplate and a solar crown of split flame plumes.
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      const a=i*.282;
      const medal=ellipsoid(bird,i%2?gold:red,s*(.14+.18*Math.sin(a)),-.28+.061*i,.65-.24*i,.151,.18,.364);
      medal.rotation.set(.47,-s*.32,s*.24);
      ellipsoid(bird,ivory,s*.34,-.198+.052*i,.52-.224*i,.047,.038,.19).rotation.x=-.52;
    }
    for(let i=0;i<rank*2;i++){
      const d=i*.138;
      mantle.add([.21*s,.17,.3-d],[s*(.38+d),.73,.02-d],[s*(.58+d),.96+.16*i,-.87-d],.139,.9-.055*i);
    }
  }
  const head=new THREE.Group();
  head.position.set(0,0.72,1.36);
  bird.add(head);
  ellipsoid(head,red,0,0,0,0.288,0.306,0.418);
  ellipsoid(head,gold,0,0.095,0.116,0.252,0.21,0.31);
  const crest=plumage(head);
  for(let i=-2;i<=2;i++) {
    const n=i/2;
    crest.add([n*0.15,0.18,0.12],[n*0.27,0.24,-0.82],[n*0.41,0.85-0.38*Math.abs(n),-1.52+0.34*Math.abs(n)],0.086,1-Math.abs(n)*0.44);
  }
  crest.finish();
  // Hooked upper mandible curves down over the lower bill.
  for (const [path,r] of [
    [[[0,0.014,0.27],[0,0.05,0.52],[0,0.015,0.69],[0,-0.18,0.745]],0.145],
    [[[0,-0.12,0.24],[0,-0.15,0.46],[0,-0.09,0.67]],0.099]
  ]) {
    const curve=new THREE.CatmullRomCurve3(path.map(p=>new V(...p)));
    const geo=new THREE.TubeGeometry(curve,12,r,10);
    const p=geo.attributes.position;
    for(let i=0;i<=12;i++) {
      const c=curve.getPointAt(i/12);
      for(let j=0;j<=10;j++) {
        const k=i*11+j;
        const point=new V().fromBufferAttribute(p,k).lerp(c,(i/12)**1.65);
        p.setXYZ(k,point.x,point.y,point.z);
      }
    }
    geo.computeVertexNormals();
    head.add(new THREE.Mesh(geo,gold));
  }
  const joints=[];
  for (const side of [-1,1]) {
    ellipsoid(head,black,0.22*side,0.042,0.217,0.071,0.078,0.135).rotation.x=0.29;
    ellipsoid(head,ivory,0.268*side,0.042,0.231,0.036,0.056,0.085);
    ellipsoid(head,black,0.29*side,0.044,0.258,0.021,0.044,0.025);
    ellipsoid(head,ivory,0.3*side,0.069,0.275,0.012,0.016,0.015);
    ellipsoid(head,gold,0.255*side,0.138,0.064,0.043,0.042,0.29).rotation.x=0.32;
    for(let i=0;i<7;i++){
      const u=i/6;
      mantle.add([side*0.18,0.56-u*0.42,1.1-u*0.61],[side*0.37,0.76-u*0.5,0.76-u*0.75],
        [side*(0.41+0.29*u),0.35-u*0.37,-0.18-u*1.05],0.12,1-u,side*0.6);
    }
    // The local x axis always points outwards. The wrist folds after the shoulder on each upstroke.
    const shoulder=new THREE.Group(), wrist=new THREE.Group();
    shoulder.position.set(side*0.26,0.14,0.38);
    shoulder.scale.x=side;
    wrist.position.set(1.54,0.24,0.18);
    shoulder.add(wrist);
    bird.add(shoulder);
    joints.push({shoulder,wrist});
    ellipsoid(shoulder,red,0.78,0.12,-0.05,0.96,0.202,0.43).rotation.z=0.16;
    const inner=plumage(shoulder), outer=plumage(wrist);
    for(let i=0;i<11;i++) {
      const u=i/10;
      inner.add([0.01+u*1.3,0.08+u*0.19,0.19],[0.24+u*1.56,0.19+0.18*u,-0.75],
        [0.26+u*2.16,-0.15+0.17*u,-1.48-0.42*u],0.229,0.11+u*0.24);
      inner.add([0.05+1.3*u,0.18+0.18*u,0.27],[0.39+1.48*u,0.25+0.15*u,-0.2],
        [0.55+1.6*u,0.06+0.14*u,-0.8-0.29*u],0.179,0.98-u*0.48);
    }
    for(let i=0;i<12;i++) {
      const u=i/11;
      const span=0.93+u*2.02;
      const sweep=-2.08+u*2.35;
      outer.add([-0.23,0,-0.27+0.45*u],[0.56+1.01*u,0.23+u*0.16,sweep*0.25+0.18],
        [span,0.01+u*u*0.74,sweep],0.25-0.035*u,0.11+u*0.31);
      outer.add([-0.38,0.089,0.11],[0.63,0.35,sweep*0.14+0.22],
        [span*0.62,0.21+0.32*u*u,sweep*0.56+0.12],0.174,0.45+0.43*u);
    }
    inner.finish();
    outer.finish();
  }
  mantle.finish();
  // Flexible streamers fan out behind the shorter tail feathers.
  const tails = [];
  for(let i=-2-rank;i<=2+rank;i++) {
    const n=i/(rank+2), len=4.55-Math.abs(n)*1.62;
    const joint=new THREE.Group();
    joint.position.set(n*0.23,0,-0.77);
    const plumes=plumage(joint);
    plumes.add([0,0,0],[n*1.18,-0.48,-len*0.48],[1.62*n,0.48+0.33*Math.abs(n),-len],0.214,1-0.72*Math.abs(n));
    plumes.add([0,0.09,0],[0.75*n,0.07,-1.23],[n*1.29,0.26,-2.26],0.18,0.5);
    plumes.finish();
    bird.add(joint);
    tails.push({joint,n});
  }
  batchRigid(head);
  batchRigid(bird,[head,...joints.map(j=>j.shoulder),...tails.map(t=>t.joint)]);
  return {bird,joints,tails,fly(time) {
    const stroke=time*8.45+0.48;
    for(const {shoulder,wrist} of joints) {
      shoulder.rotation.z=0.09+0.51*Math.sin(stroke);
      shoulder.rotation.x=0.15*Math.cos(stroke);
      wrist.rotation.z=-0.06+0.34*Math.sin(stroke-0.97);
      wrist.rotation.y=0.19+0.23*Math.cos(stroke-0.62);
    }
    head.rotation.y=0.24*Math.sin(time*3.5);
    head.rotation.x=0.13*Math.cos(stroke);
    for(const {joint,n} of tails) {
      joint.rotation.x=0.19*Math.sin(stroke*0.76+n*1.8);
      joint.rotation.y=0.14*Math.cos(stroke*0.45+n*1.7);
    }
  }};
}

export function sendPhoenix(addEffect, player, facing, groundAt,rank=2) {
  const {bird,joints,tails,fly}=buildPhoenix(rank);
  const corona=new THREE.Mesh(new THREE.TorusGeometry(1.28,.041,7,40),new THREE.MeshBasicMaterial({color:0xffc537,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
  corona.position.set(0,.79,-.42);bird.add(corona);
  const flight=new THREE.Group();
  flight.add(bird);flight.userData.rank=rank;flight.name='Chu Tước';
  flight.position.copy(player);
  flight.rotation.y=facing;
  const embers=new THREE.Group();
  flight.add(embers);
  const sparks=burst(embers,0xff8b27,3.4,'fire');
  const point=new V();
  const streamers=[
    ...joints.map(({wrist})=>({joint:wrist,local:new V(2.95,0.75,0.27),update:trail(flight,0xff6411,0.16)})),
    ...[-1,0,1].map(n=>({joint:tails[(rank+2)*(1+n)].joint,local:new V(1.62*n,0.48+0.33*Math.abs(n),-4.55+Math.abs(n)*1.62),
      update:trail(flight,n===0?0xffb41b:0xff3505,0.14)}))
  ];
  // The bird banks across the sight line before diving. Leave space between the tail and the camera.
  addEffect(flight,2.45,(dt,age,life)=>{
    const t=age/life;
    const z=3.5+18.5*t, x=2.2*Math.sin(TAU*t)*Math.sin(Math.PI*t);
    point.set(x,0,z).applyQuaternion(flight.quaternion).add(player);
    const floor=groundAt?.(point.x,point.z) ?? player.y;
    bird.position.set(x,floor-player.y+2.5+1.03*Math.sin(t*TAU)+0.15*Math.cos(age*8.45),z);
    bird.rotation.set(-0.23*Math.cos(t*TAU),0.33*Math.cos(TAU*t),-0.27*Math.sin(t*TAU),'YXZ');
    bird.scale.setScalar((.61+.25*rank)*Math.min(1,t*5,(1-t)*7));
    corona.scale.setScalar(1+1.7*Math.sin(t*Math.PI)**9);
    corona.material.opacity=.28+.66*Math.sin(t*Math.PI)**7;
    fly(age);
    flight.updateMatrixWorld();
    for(const {joint,local,update} of streamers) {
      point.copy(local).applyMatrix4(joint.matrixWorld);
      update(flight.worldToLocal(point),dt,bird.scale.x);
    }
    embers.position.copy(bird.position);
    embers.position.z-=2.8;
    sparks(t);
  });
}
