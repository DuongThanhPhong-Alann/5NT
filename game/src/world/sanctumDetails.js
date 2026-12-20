import * as THREE from 'three';
import { batchRigid } from '../graphics/sceneTools.js';

const tau = Math.PI * 2;
const finish = (color, metalness = 0.08, roughness = 0.62) =>
  new THREE.MeshStandardMaterial({ color, metalness, roughness });

function place(root, geometry, mat, x, y, z) {
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  root.add(mesh);
  return mesh;
}

export function box(root, mat, w, h, d, x, y, z) {
  return place(root, new THREE.BoxGeometry(w, h, d), mat, x, y, z);
}

function molding(group, mat, y, ...profile) {
  return place(group, new THREE.LatheGeometry(profile.map(([r, h]) => new THREE.Vector2(r, h)), 64), mat, 0, y, 0);
}

// Elliptical ambient contact shadows remain visible without shadow maps.
let shadowTexture;
export function contactShadow(w, d, opacity = 0.45) {
  if (!shadowTexture) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 96;
    const ctx = canvas.getContext('2d');
    const g = ctx.createRadialGradient(48,48,0,48,48,48);
    g.addColorStop(0,'#ffffff');
    g.addColorStop(0.42,'#ffffffba');
    g.addColorStop(1,'#ffffff00');
    ctx.fillStyle = g;
    ctx.fillRect(0,0,96,96);
    shadowTexture = new THREE.CanvasTexture(canvas);
    shadowTexture.userData.shared = true;
  }
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w,d), new THREE.MeshBasicMaterial({
    map: shadowTexture, color: 0x2b2441, transparent: true, depthWrite: false, opacity,
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2
  }));
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.04;
  return mesh;
}

// Each paver follows the existing circular plaza. Joints and decorative insets share a single mesh.
export function plazaMosaic() {
  const points = [], colors = [];
  const ink = new THREE.Color();
  function quad(a,b,c,d,hex,y,brightness=1) {
    ink.setHex(hex).multiplyScalar(brightness);
    for (const [angle, radius] of [a,b,c,a,c,d]) {
      points.push(Math.sin(angle)*radius, y, Math.cos(angle)*radius);
      colors.push(ink.r, ink.g, ink.b);
    }
  }
  const bands = [7.4,10.5,17,24,33,42];
  for (let row=0; row<29; row++) {
    const r = 6.9 + row * 1.31;
    const n = Math.ceil(r / 5) * 16;
    for (let i=0;i<n;i++) {
      const a = tau * (i + (row % 2)*0.5)/n;
      const b = a + tau/n - 0.016/r;
      const c = row%3===0 ? 0xa9bbca : row%3===1 ? 0xd6cbbd : 0xe8dcca;
      quad([a,r],[a,r+1.301],[b,r+1.301],[b,r],c,0.007,0.91+0.085*Math.sin(row*17+i*4.71));
    }
  }
  for (const r of bands) {
    for (let i=0;i<144;i++) {
      const a=i*tau/144, b=(i+1)*tau/144;
      for (const [o,width,c] of [[-0.33,0.66,0x315373],[-0.36,0.083,0xffcf73],[0.28,0.083,0xffcf73]]) {
        quad([a,r+o],[a,r+o+width],[b,r+o+width],[b,r+o],c,0.014);
      }
      if (i%3===0) quad([a-0.024,r],[a,r+0.24],[a+0.024,r],[a,r-0.24],0xf9d282,0.019);
    }
    if (r < 10) continue;
    for (let i=0;i<32;i++) {
      const a = i*tau/32;
      const len = i%4===0 ? 3.5 : i%2===0 ? 2.1 : 1.3;
      quad([a-0.041,r+0.32],[a,r+len],[a+0.041,r+0.32],[a,r+0.62],0xc08c47,0.018);
      quad([a-0.027,r+0.5],[a,r+len*0.86],[a+0.027,r+0.5],[a,r+0.75],0xffdf9e,0.021);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.64,side:THREE.DoubleSide}));
  mesh.receiveShadow = true;
  return mesh;
}

export function buildFountainDetails(altar, marble, gold) {
  const stone = finish(0x284a6a);
  const enamel = finish(0x118692,0.28,0.32);
  const water = new THREE.MeshStandardMaterial({
    color: 0x83eeff, emissive: 0x369ad6, emissiveIntensity: 0.44, roughness: 0.13
  });
  molding(altar, stone, 0, [7.34,0],[7.28,0.19],[6.94,0.26],[6.8,0.88],[6.96,1.03],[6.36,1.1]);
  molding(altar, marble, 0, [7.4,0],[7.4,0.12],[7.3,0.19],[7.05,0.26],[7.05,0.35],[6.84,0.39]);
  molding(altar, gold, 0, [7.09,0.31],[7.1,0.38],[6.82,0.44]);
  molding(altar, marble, 0, [6.86,0.86],[7.1,0.97],[7.1,1.08],[6.53,1.14]);
  molding(altar, gold, 0, [7.14,0.93],[7.13,1.01],[7.08,1.03]);
  molding(altar, stone, 0, [2.22,1],[2.2,1.42],[1.25,1.85],[0.87,3.7],[2.1,4.35]);
  molding(altar, gold, 0, [2.33,1.33],[2.35,1.5],[1.1,2.04],[1.04,2.28]);
  molding(altar, enamel, 0, [1.35,3.56],[2.48,4.2],[2.69,4.47],[2.72,4.71]);
  molding(altar, gold, 0, [2.65,4.58],[2.89,4.72],[2.89,4.84],[2.33,4.84]);
  const shade = contactShadow(19,19,0.7);
  altar.add(shade);
  for (let i=0;i<48;i++) {
    const a=i*tau/48;
    const gem=place(altar,new THREE.OctahedronGeometry(0.28),i%2 ? gold : enamel,
      Math.sin(a)*6.94,0.65,Math.cos(a)*6.94);
    gem.rotation.y=a;
    gem.scale.set(1.34,0.93,0.46);
  }
  const jets = [];
  // Initial vertical speed and drop determine time of flight. All jets land inside the basin.
  const g = 9.81, vy = 1.52, drop = 4.81 - 1.09;
  const flight = (vy + Math.sqrt(vy*vy + 2*g*drop)) / g;
  for (let i=0;i<10;i++) {
    const a=(i+0.35)*tau/10;
    const point = (u, out = new THREE.Vector3()) => {
      const t=u*flight;
      const r=2.67 + 2.86*u;
      return out.set(Math.cos(a)*r,4.81+vy*t-0.5*g*t*t,Math.sin(a)*r);
    };
    jets.push(point);
    const curve = new THREE.CatmullRomCurve3(Array.from({length:12},(_,j)=>point(j/11)));
    place(altar,new THREE.TubeGeometry(curve,14,0.062,5,false),water,0,0,0);
    const hit=point(1);
    const foam=place(altar,new THREE.TorusGeometry(0.35,0.034,5,16),water,hit.x,1.11,hit.z);
    foam.rotation.x=Math.PI/2;
    const rib=place(altar,new THREE.CylinderGeometry(0.08,0.14,2.18,6),gold,1.2*Math.cos(a),2.84,1.2*Math.sin(a));
    rib.rotation.z=Math.cos(a)*0.21;
    rib.rotation.x=-Math.sin(a)*0.21;
  }
  const spray = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.055),new THREE.MeshBasicMaterial({color:0xd5fcff}),100);
  spray.frustumCulled = false;
  altar.add(spray);
  const matrix = new THREE.Matrix4();
  const dropPos = new THREE.Vector3();
  return t => {
    jets.forEach((point,j)=>{
      for (let i=0;i<10;i++) {
        const phase=(i*0.1+t/flight+j*0.397)%1;
        const pos=point(phase,dropPos);
        pos.x+=Math.sin(i*7+j)*0.13;
        pos.z+=Math.cos(i*4+j)*0.14;
        matrix.makeScale(0.67,0.9+phase*1.5,0.67).setPosition(pos);
        spray.setMatrixAt(j*10+i,matrix);
      }
    });
    spray.instanceMatrix.needsUpdate=true;
  };
}

export function astralGlass(time) {
  return new THREE.ShaderMaterial({
    uniforms: { time, tint: { value: new THREE.Color() }, charge: { value: 0 } },
    vertexShader: `
      varying vec3 vN, vP;
      void main(){
        vN=normalize(normalMatrix*normal);
        vP=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 vN, vP;
      uniform float time, charge;
      uniform vec3 tint;
      void main(){
        vec3 n=normalize(vN);
        vec3 p=normalize(vP);
        float edge=pow(1.-abs(n.z),1.6);
        float wave=sin(p.y*9.+time*1.4+sin(p.z*5.+time)+p.x*3.);
        float cloud=smoothstep(-.55,1.,wave+cos(p.y*12.+p.z*3.-time));
        vec3 col=mix(vec3(.012,.052,.29),vec3(.01,.59,.91),.32+.42*cloud+n.y*.2);
        col+=vec3(.29,.98,1.)*(edge*1.7+.7*pow(max(0.,wave),14.));
        col+=vec3(1.,.96,.76)*1.7*pow(max(dot(n,normalize(vec3(-.36,.54,1.))),0.),52.);
        col+=vec3(.6,1.,1.)*pow(max(n.z,0.),24.);
        col=mix(col,col*tint+tint*1.45,charge);
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}

// Pitched tile roofs with a central ridge and swept hip corners.
export function hipRoof(width, height, depth) {
  const geo = new THREE.CylinderGeometry(0.01, 1, 1, 4, 3, true, Math.PI / 4);
  const { position, uv }=geo.attributes;
  for (let i=0;i<position.count;i++) {
    const t = position.getY(i)+0.5;
    const s = Math.sign(position.getX(i)), f = Math.sign(position.getZ(i));
    position.setXYZ(i, s*width*(0.56-0.35*t), height*(t-0.5-0.1*Math.sin(t*Math.PI)), f*depth*0.56*(1-t));
    uv.setX(i,uv.getX(i)*4);
  }
  geo.computeVertexNormals();
  return geo;
}

export function decorateStall(group, wood, gold, color) {
  const fabric=finish(color), ivory=finish(0xffefbf), fruit=finish(0xe65e33);
  const roof=place(group,hipRoof(4.8,1.42,3.15),fabric,0,3.86,0);
  roof.material.side=THREE.DoubleSide;
  box(group,gold,2.2,0.13,0.15,0,4.56,0);
  box(group,wood,5.32,0.16,3.42,0,3.13,0);
  for (let i=-6;i<=6;i++) {
    const flap=place(group,new THREE.CylinderGeometry(0.19,0.19,0.09,10),i%2?ivory:fabric,i*0.4,3,1.7);
    flap.rotation.x=Math.PI/2;
  }
  for (const side of [-1,1]) {
    box(group,gold,4.78,0.1,0.1,0,1.1,side*0.87);
    for (const z of [-0.7,0.7]) {
      const light=place(group,new THREE.SphereGeometry(0.21,8,6),ivory,side*2.3,2.74,z);
      light.scale.y=1.38;
      box(group,gold,0.18,0.12,0.18,side*2.3,2.43,z);
    }
    for (let i=0;i<6;i++) {
      place(group,new THREE.SphereGeometry(0.175,6,5),i%2?fruit:gold,side*(0.3+i%3*0.37),1.31,Math.floor(i/3)*0.35);
    }
  }
  group.add(contactShadow(7,5));
  batchRigid(group);
}

// Trim, windows, fitted shutters and suspended flower boxes. The central door and stairwell stay clear.
export function decorateVilla(group, trim, timber, roof, stone) {
  const glass = finish(0x215573,0.42,0.15);
  glass.emissive.setHex(0x153b50);
  const green = finish(0x46784b), rose = finish(0xe66980);
  for (const y of [4.6,9.2]) {
    for (const side of [-1,1]) {
      box(group,timber,20.7,0.38,0.46,0,y-0.14,side*8.1);
      box(group,trim,20.85,0.11,0.49,0,y+0.08,side*8.12);
      box(group,timber,0.48,0.38,16.15,side*10.05,y-0.14,0);
      box(group,trim,0.49,0.11,16.24,side*10.08,y+0.08,0);
      for (const x of [-7.5,6.65]) {
        const cy=y-2.48;
        const z=8.07*side;
        box(group,timber,2.45,2.64,0.21,x,cy,z);
        box(group,glass,2.17,2.33,0.11,x,cy,z+side*0.11);
        box(group,stone,2.96,0.19,0.48,x,cy-1.27,z);
        box(group,roof,3.22,0.22,0.8,x,cy+1.4,z).rotation.x=side*0.19;
        for (const q of [-1,1]) {
          box(group,roof,0.58,2.37,0.17,x+q*1.56,cy,z);
          box(group,trim,0.065,2.3,0.08,x+q*0.36,cy,z+side*0.19);
        }
        box(group,trim,2.21,0.065,0.08,x,cy+0.43,z+side*0.19);
        box(group,timber,2.2,0.35,0.61,x,cy-1.17,z+side*0.32);
        for (let i=-3;i<=3;i++) {
          place(group,new THREE.IcosahedronGeometry(0.234),green,x+i*0.28,cy-0.92,z+side*0.35);
          place(group,new THREE.IcosahedronGeometry(0.124),rose,x+i*0.29,cy-0.77+Math.sin(i)*0.07,z+side*0.51);
        }
      }
    }
  }
  for (const x of [-3.6,0.4]) {
    for (const y of [0.22,3.97]) {
      place(group,new THREE.CylinderGeometry(0.48,0.52,0.32,12),stone,x,y,9.5);
      place(group,new THREE.CylinderGeometry(0.44,0.44,0.11,12),trim,x,y+0.21,9.5);
    }
  }
  for (const x of [-9.2,9.2]) for (const z of [-7.2,7.2]) {
    place(group,new THREE.CylinderGeometry(1.22,1.06,1.05,8),stone,x,9.57,z);
    place(group,new THREE.CylinderGeometry(1.52,1.55,0.15,8),trim,x,10.02,z);
  }
  box(group,trim,6.61,0.16,3.8,-1.6,4.31,9.04);
  box(group,roof,6.68,0.1,3.85,-1.6,4.23,9.04);
}
// Tall arched glazing, pilasters and cornices tied to the two walkable storeys.
// All the bays share their glass and metal so each surface can be batched.
export function palaceArcades(palace, floors, glassTex, stone, enamel, gold) {
  const arch = new THREE.Shape();
  arch.moveTo(-1.45, 0);
  arch.lineTo(1.45, 0);
  arch.lineTo(1.45, 3.4);
  arch.absarc(0, 3.4, 1.45, 0, Math.PI, false);
  arch.closePath();
  const pane = new THREE.ShapeGeometry(arch, 8);
  const uv = pane.attributes.uv;
  for (let i = 0; i < uv.count; ++i) uv.setXY(i, uv.getX(i) / 2.9 + 0.5, uv.getY(i) / 4.85);
  const glass = new THREE.MeshStandardMaterial({
    color: 0x7795d3, map: glassTex, roughness: 0.26,
    emissive: 0xffca78, emissiveMap: glassTex, emissiveIntensity: 0.28
  });

  function arcade(x, z, yaw, width, count) {
    const row = new THREE.Group();
    row.position.set(x, 0, z);
    row.rotation.y = yaw;
    palace.add(row);
    const pitch = width / count;
    for (const y of floors) {
      box(row, enamel, width, 0.65, 0.54, 0, y + 0.06, 0.19);
      box(row, gold, width, 0.14, 0.68, 0, y + 0.37, 0.24);
    }
    for (let i = 0; i <= count; ++i) {
      const edge = i * pitch - width / 2;
      box(row, stone, 0.74, floors[2] - floors[0], 0.68, edge, (floors[2] + floors[0]) / 2, 0.21);
      box(row, gold, 1.02, 0.42, 0.96, edge, floors[2] - 0.48, 0.25);
      if (i === count) break;
      const cx = edge + pitch / 2;
      for (const floor of floors.slice(0, 2)) {
        const base = floor + 1.24;
        place(row, pane, enamel, cx, base - 0.1, 0.07).scale.set(1.22, 1.10, 1);
        place(row, pane, glass, cx, base, 0.13);
        box(row, gold, 0.1, 4.78, 0.12, cx, base + 2.39, 0.20);
        box(row, gold, 2.94, 0.1, 0.12, cx, base + 3.24, 0.20);
        box(row, stone, 3.9, 0.34, 0.82, cx, base - 0.17, 0.24);
      }
    }
  }
  for (const side of [-1, 1]) {
    arcade(side * 41.5, 24.8, 0, 37, 6);
    arcade(side * 41.5, -24.8, Math.PI, 37, 6);
    arcade(side * 64.2, 0, side * Math.PI / 2, 40, 6);
    const banner = box(palace, enamel, 3.2, 11.5, 0.22, side * 18.5, 12.3, 25.0);
    box(palace, gold, 3.38, 0.28, 0.32, banner.position.x, 6.6, 25.0);
    place(palace, new THREE.OctahedronGeometry(1.35), gold, banner.position.x, 13, 25.15).scale.set(0.86, 2, 0.25);
  }
  box(palace, enamel, 14, 5.8, 0.32, 0, 15.5, 24.95);
  box(palace, gold, 14.3, 0.24, 0.52, 0, 12.57, 25.05);
  for (let i = -2; i <= 2; i++) {
    place(palace, new THREE.OctahedronGeometry(1.12), gold, i * 2.45, 15.5, 25.15)
      .scale.set(0.88, 2.15 - Math.abs(i) * 0.57, 0.36);
  }
}
