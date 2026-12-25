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
    rose: [0xb31247,0xff5271], tulip: [0xff555a,0xffcb74], daisy: [0xf6f0d7,0xffdf54],
    bluebell: [0x4d73d4,0x8eb5ff], poppy: [0xd12c35,0xff6a4e], peony: [0xe33b73,0xffa1c2],
    iris: [0x5143a6,0xaaa1ff], orchid: [0xc44eaa,0xffb9df], marigold: [0xe36a14,0xffc13d],
    camellia: [0xc42d4d,0xff9baf], chrysanthemum: [0xd578b0,0xffd0e8], lotus: [0xe979a7,0xffd0e0],
    hibiscus: [0xd73554,0xffa448], primrose: [0xe8d64b,0xfff6a2], lily: [0xf3ecde,0xffb4cf],
    cosmos: [0xd94d9c,0xffc8e5], dahlia: [0xb82b68,0xff8a78], hydrangea: [0x5574d1,0xb6b5ff],
    foxglove: [0x9b4fb4,0xe4a8f0], delphinium: [0x3d6ab7,0x90c2ff], anemone: [0x473b85,0xc0a0ea],
    pansy: [0x624594,0xe9c24d], buttercup: [0xe7bd22,0xffef8a], cornflower: [0x276ab2,0x72c9ee],
    azalea: [0xe35591,0xffb0d3], wisteria: [0x8864b8,0xcbb4f1], snapdragon: [0xe15e68,0xffbf78],
    forget_me_not: [0x5a98de,0xb8e3ff]
  };
  const fruit = {
    carrot: [0xd7591a,0xff9225], radish: [0xc4ae96,0xfff6df], potato: [0x996135,0xdb9844],
    tomato: [0xcf2424,0xff6335], cucumber: [0x1c7732,0x8fcd42], pumpkin: [0xd94b10,0xffb626],
    watermelon: [0x18723d,0x96c73c], strawberry: [0xd5103d,0xff614e], grape: [0x582b78,0xb257cb],
    sweet_potato: [0x944735,0xe58a5f], onion: [0x8b5e96,0xd5a7c2], eggplant: [0x512b73,0xa768bc],
    chili: [0xb92325,0xff643f], apple: [0xa52a32,0xf16c45], orange: [0xd86a16,0xffb22e], banana: [0xc69b24,0xffdf62]
  };
  const leafy = {
    cabbage: [0x4e8337,0x9bcf62], spinach: [0x205b38,0x68a849], lettuce: [0x4b9a50,0xb2d767],
    kale: [0x2c663e,0x72b458], water_spinach: [0x367b46,0x90ca5b]
  };
  if (id==='rice') {
    for (let i=0;i<6;i++) {
      const a = i*2.4, x=0.24*Math.cos(a), z=0.24*Math.sin(a), h=0.8+i*0.085;
      spear(x,0,z,a,0.28,h,0.047,0x819234,0xe4bf39);
      spear(x,0,z,a-1.3,0.44,h*0.67,0.075,0x537930,0xbec942);
      spear(x+0.28*Math.sin(a),h,z+0.28*Math.cos(a),a,0.27,-0.12,0.09,0xf6c438,0xffec94);
    }
  } else {
    if (leafy[id]) {
      for (let i=0;i<9;i++) {
        const a=i*2.4, len=0.28+(i%3)*0.12;
        spear(0,0,0,a,len,0.42+(i%3)*0.12,0.18,...leafy[id]);
      }
    } else {
    const tall = ['tomato','grape','cucumber','eggplant','chili'].includes(id);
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
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  geo.setIndex(index);
  geo.computeVertexNormals();
  return geo;
}

export function plantRows(crop, windTime, lowDetail, random, options = {}) {
  const mat = new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:0.83});
  mat.onBeforeCompile = shader => {
    shader.uniforms.windTime = windTime;
    shader.vertexShader = 'uniform float windTime;\n' + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      float bend = sin(windTime + instanceMatrix[3].x * .42 + instanceMatrix[3].z * .68);
      transformed.x += bend * position.y * position.y * .065;
    `);
  };
  const rows=options.rows ?? (lowDetail ? 8 : 13);
  const cols=options.cols ?? (lowDetail ? 48 : 68);
  const width=options.width ?? 82;
  const depth=options.depth ?? 20;
  const plants=new THREE.InstancedMesh(plantGeometry(crop.id),mat,rows*cols);
  const dummy=new THREE.Object3D();
  for (let row=0;row<rows;row++) {
    for (let c=0;c<cols;c++) {
      const x=((c+0.5)/cols-0.5)*width;
      const z=((row+0.5)/rows-0.5)*depth;
      const size=0.9+random()*0.26;
      const px=x+random()*.25,pz=z+random()*.14;
      dummy.position.set(px,options.height?options.height(px,pz)+.04:0,pz);
      dummy.rotation.y=random()*6.28;
      dummy.scale.set(size*1.3,size,size*1.3);
      dummy.updateMatrix();
      plants.setMatrixAt(row*cols+c,dummy.matrix);
    }
  }
  plants.castShadow=plants.receiveShadow=true;
  return plants;
}
