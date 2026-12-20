import * as THREE from 'three';

// Low-poly stems, folded leaves, seed heads, fruit and petals, all in one indexed mesh per crop.
function plantGeometry(id) {
  const pos=[], col=[], index=[];
  const temp = new THREE.Color();
  function vertex(x,y,z,color) {
    pos.push(x,y,z);
    temp.setHex(color);
    col.push(temp.r,temp.g,temp.b);
    return pos.length/3-1;
  }
  function spear(x,y,z,angle,length,height,w,color,tipColor) {
    const dx=Math.sin(angle), dz=Math.cos(angle);
    const a=vertex(x,y,z,color);
    const b=vertex(x+dx*length*0.54-dz*w,y+height*0.68,z+dz*length*0.54+dx*w,color);
    const c=vertex(x+dx*length*0.47,y+height*0.72+w*0.6,z+dz*length*0.47,tipColor);
    const d=vertex(x+dx*length*0.54+dz*w,y+height*0.68,z+dz*length*0.54-dx*w,color);
    const e=vertex(x+dx*length,y+height,z+dz*length,tipColor);
    index.push(a,b,c,c,b,e,a,c,d,d,c,e);
  }
  function bud(x,y,z,r,h,color,light) {
    const a=vertex(x,y-h,z,color), b=vertex(x,y+h,z,light);
    for (let i=0;i<6;i++) vertex(x+Math.cos(i*Math.PI/3)*r,y,z+Math.sin(i*Math.PI/3)*r,color);
    for (let i=0;i<6;i++) {
      const j=b+1+i, k=b+1+(i+1)%6;
      index.push(a,j,k,b,k,j);
    }
  }
  const blooms = {
    sunflower: [0xe78912,0xffdb39], lavender: [0x7843ac,0xd398ff],
    rose: [0xb31247,0xff5271], tulip: [0xff555a,0xffcb74]
  };
  const fruit = {
    carrot: [0xd7591a,0xff9225], radish: [0xc4ae96,0xfff6df], potato: [0x996135,0xdb9844],
    tomato: [0xcf2424,0xff6335], cucumber: [0x1c7732,0x8fcd42], pumpkin: [0xd94b10,0xffb626],
    watermelon: [0x18723d,0x96c73c], strawberry: [0xd5103d,0xff614e], grape: [0x582b78,0xb257cb]
  };
  if (id==='rice') {
    for (let i=0;i<6;i++) {
      const a = i*2.4, x=0.24*Math.cos(a), z=0.24*Math.sin(a), h=0.8+i*0.085;
      spear(x,0,z,a,0.28,h,0.047,0x819234,0xe4bf39);
      spear(x,0,z,a-1.3,0.44,h*0.67,0.075,0x537930,0xbec942);
      spear(x+0.28*Math.sin(a),h,z+0.28*Math.cos(a),a,0.27,-0.12,0.09,0xf6c438,0xffec94);
    }
  } else {
    const tall = ['tomato','grape','cucumber'].includes(id);
    const melon = ['pumpkin','watermelon'].includes(id);
    const h = blooms[id] ? (id==='sunflower'?1.82:1.03) : tall ? 1.46 : 0.52;
    for (let i=0;i<7;i++) spear(0,i*h*0.068,0,i*2.4,0.53,0.21+(i%3)*0.11,0.158,0x23653b,i%2?0x8dbf36:0x48a448);
    if (blooms[id] || tall) {
      bud(0,h/2,0,0.045,h/2,0x337834,0x8bb835);
    }
    if (blooms[id]) {
      for (let p=0;p<9;p++) {
        const a=p*Math.PI*2/9;
        spear(0,h,0,a,0.32,0.08+Math.cos(a)*0.18,0.112,...blooms[id]);
      }
      bud(0,h+0.05,0,0.13,0.11,0x612e1b,0xffcd34);
    } else if (melon) {
      for (let i=0;i<6;i++) bud(0.15*Math.cos(i*1.047),0.28,0.15*Math.sin(i*1.047),0.205,0.29,...fruit[id]);
    } else {
      for (let i=0;i<(tall?5:2);i++) {
        const x=0.16*Math.cos(i*2.4), z=0.16*Math.sin(i*2.4);
        bud(x,tall ? 0.68+i*0.14:0.12,z,0.161,id==='cucumber'?0.32:0.16,...fruit[id]);
      }
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  geo.setIndex(index);
  geo.computeVertexNormals();
  return geo;
}

export function plantRows(crop, windTime, lowDetail, random) {
  const mat = new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:0.83});
  mat.onBeforeCompile = shader => {
    shader.uniforms.windTime = windTime;
    shader.vertexShader = 'uniform float windTime;\n' + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      float bend = sin(windTime + instanceMatrix[3].x * .42 + instanceMatrix[3].z * .68);
      transformed.x += bend * position.y * position.y * .065;
    `);
  };
  const rows=lowDetail ? 8 : 13;
  const cols=lowDetail ? 48 : 68;
  const plants=new THREE.InstancedMesh(plantGeometry(crop.id),mat,rows*cols);
  const dummy=new THREE.Object3D();
  for (let row=0;row<rows;row++) {
    for (let c=0;c<cols;c++) {
      const x=((c+0.5)/cols-0.5)*82;
      const z=((row+0.5)/rows-0.5)*20;
      const size=0.9+random()*0.26;
      dummy.position.set(x+random()*0.25,0,z+random()*0.14);
      dummy.rotation.y=random()*6.28;
      dummy.scale.set(size*1.3,size,size*1.3);
      dummy.updateMatrix();
      plants.setMatrixAt(row*cols+c,dummy.matrix);
    }
  }
  plants.castShadow=plants.receiveShadow=true;
  return plants;
}