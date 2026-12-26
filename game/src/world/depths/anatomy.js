import * as T from 'three';
import {vec,tau} from '../celestialArt.js';

const axis=vec(1,0,0);
const point=p=>vec(...p.slice(0,3));
export const lerp=T.MathUtils.lerp;
export const mixBones=(a,b,t)=>[a,b,T.MathUtils.smoothstep(t,0,1)];

// Sections are (x,y,z,half-width,half-depth). Parallel transport keeps the
// skin, attached scales and dorsal ridges in the same moving frame.
export function spine(rows,steps,guide=axis){
  const path=new T.CatmullRomCurve3(rows.map(point),false,'catmullrom',.48);
  const radii=new T.CatmullRomCurve3(rows.map(p=>vec(p[3],p[4]??p[3],0)),false,'catmullrom',.48);
  let side=guide.clone();
  return Array.from({length:steps+1},(_,j)=>{
    const t=j/steps, p=path.getPoint(t), dir=path.getTangent(t);
    if(Math.abs(dir.dot(side))>.999)side=vec(0,0,1);
    const up=dir.clone().cross(side).normalize();
    side=up.clone().cross(dir).normalize();
    const radius=radii.getPoint(t);
    const u=side.clone().multiplyScalar(Math.max(.003,radius.x));
    const v=up.clone().multiplyScalar(Math.max(.003,radius.y));
    return {p,u,v,dir,t,at:(a,r=1)=>p.clone().addScaledVector(u,r*Math.cos(a)).addScaledVector(v,r*Math.sin(a))};
  });
}

function buffer(){
  return {points:[],colors:[],indices:[],weights:[],bones:[],uv:[]};
}
export function anatomy(){
  const root=new T.Group(), bones=[], batches=new Map();
  function bone(name,p,parent=null){
    const b=new T.Bone();
    b.name=name;
    b.position.fromArray(p);
    b.bindPos=b.position.clone();
    if(parent)b.position.sub(parent.bindPos);
    b.rest=b.position.clone();
    (parent||root).add(b);
    b.slot=bones.length;
    bones.push(b);
    return b;
  }
  function sheet(material,weight,color,rows,cols,sample,wrap=false){
    if(!batches.has(material))batches.set(material,buffer());
    const batch=batches.get(material);
    const start=batch.points.length/3, stride=wrap?cols:cols+1;
    const base=new T.Color(color);
    for(let j=0;j<=rows;j++){
      const t=j/rows;
      const w=typeof weight==='function'?weight(t):weight;
      const [a,b,k]=Array.isArray(w)?w:[w,w,0];
      for(let i=0;i<stride;i++){
        const s=i/cols;
        const [p,l=1,tone=base]=sample(j,t,s);
        batch.points.push(p.x,p.y,p.z);
        batch.colors.push(tone.r*l,tone.g*l,tone.b*l);
        batch.uv.push(s,t);
        batch.bones.push(a.slot,b.slot,0,0);
        batch.weights.push(1-k,k,0,0);
        if(j<rows && i<cols){
          const n=start+j*stride+i, m=i+1===stride?n+1-stride:n+1;
          batch.indices.push(n,m,n+stride,m,m+stride,n+stride);
        }
      }
    }
  }
  function sweep(b,c,rows,material='skin',steps=16,cols=12,guide=axis,shade=null){
    const frames=spine(rows,steps,guide);
    sheet(material,b,c,steps,cols,(j,t,s)=>{
      const frame=frames[j], angle=tau*s;
      return [frame.at(angle),shade?shade(t,angle):.78+.22*Math.sin(angle)];
    },true);
    return frames;
  }
  // Sculpt a cambered, tapered vane around a flexible rachis. The fine
  // notches and asymmetry are displaced along the edge of each feather.
  function vane(b,c,rows,guide=axis,mat='plume',steps=14,split=0){
    const frames=spine(rows,steps,guide);
    sheet(mat,b,c,steps,6,(j,t,s)=>{
      let x=2*s-1;
      const f=frames[j], notch=split*Math.pow(Math.max(0,Math.cos(47*t+rows[0][0]*3)),5);
      const p=f.p.clone().addScaledVector(f.u,x*(1-notch))
        .addScaledVector(f.v,1-x*x).addScaledVector(f.dir,Math.abs(x)*f.u.length()*.42);
      return [p,(s===.5?1.53:.72+.32*s)*(.57+.58*t)*(1-.27*notch)];
    });
  }
  function build(metalness,accent){
    root.updateMatrixWorld(true);
    const skeleton=new T.Skeleton(bones);
    const details=[], materials={};
    let count=0;
    for(const [type,batch] of batches){
      const g=new T.BufferGeometry();
      for(const [name,values,n] of [['position',batch.points,3],['color',batch.colors,3],['uv',batch.uv,2],
        ['skinWeight',batch.weights,4],['skinIndex',batch.bones,4]]){
        g.setAttribute(name,name==='skinIndex'?new T.Uint16BufferAttribute(values,n):new T.Float32BufferAttribute(values,n));
      }
      g.setIndex(batch.indices);
      g.computeVertexNormals();
      count+=batch.indices.length/3;
      const hard=['horn','scales','gem','eye'].includes(type);
      const mat=materials[type]=new T.MeshStandardMaterial({
        vertexColors:true,side:T.DoubleSide,
        roughness:type==='eye'?.12:hard?.29:type==='pelt'?.9:.54,
        metalness:type==='scales'?metalness:hard?.23:.04
      });
      if(type==='mark')mat.emissive.setHex(accent);
      if(type==='eye')mat.envMapIntensity=2.8;
      if(type!=='eye'&&type!=='mark'){
        // Surface fibres follow the UVs of each individual vane or hide.
        mat.onBeforeCompile=shader=>{
          shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
          #include <color_fragment>
          float strand=abs(vUv.x-.5);
          float tooth=sin(325.*(vUv.y-.4*strand)+4.*sin(32.*vUv.y));
          float grain=fract(sin(dot(floor(vUv*vec2(680.,520.)),vec2(71.1,25.4)))*9142.);
          diffuseColor.rgb*=.85+.2*grain+.071*tooth;
          #ifdef FEATHER
            diffuseColor.rgb*=1.-.25*strand+.26*exp(-strand*84.);
            diffuseColor.rgb+=vec3(.123,.074,.025)*exp(-strand*58.);
          #endif
          #ifdef PLATE
            float band=smoothstep(.77,1.,vUv.y);
            diffuseColor.rgb*=.58+.52*smoothstep(.0,.52,vUv.y)+.22*band;
            diffuseColor.rgb*=.86+.14*cos(19.*vUv.y);
          #endif
          #ifdef HIDE
            float hair=sin(vUv.x*1240.+5.*sin(8.*vUv.y+vUv.x*17.));
            diffuseColor.rgb*=.88+.12*hair+.12*grain;
          #endif
          `);
        };
        mat.defines={USE_UV:''};
        if(type==='plume')mat.defines.FEATHER=1;
        if(type==='scales')mat.defines.PLATE=1;
        if(type==='skin'||type==='pelt')mat.defines.HIDE=1;
      }
      const m=new T.SkinnedMesh(g,mat);
      m.name=type;
      m.castShadow=!['pelt','mark','eye','scales'].includes(type);
      m.receiveShadow=true;
      m.frustumCulled=false;
      m.bind(skeleton,new T.Matrix4());
      root.add(m);
      if(['pelt','scales'].includes(type))details.push(m);
    }
    batches.clear();
    return {root,materials,count,skeleton,details};
  }
  return {root,bone,sheet,sweep,vane,build};
}
