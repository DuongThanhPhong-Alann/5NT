import * as T from 'three';
import {group,sculpt,vec} from '../celestialArt.js';

export const metals=[
  ['Đỏ',0xff1732],['Cam',0xff9221],['Vàng',0xffdf2f],['Xanh lá sáng',0xa4ff25],['Xanh dương',0x236bff],
  ['Đỏ đô',0x96062d],['Xám',0x9ca8b8],['Xanh lá đậm',0x047138],['Tím',0xb742ff],['Cam đậm',0xc74909]
];

// One anchor on either side of the collar, then shoulder, wrist, thigh, ankle.
const slots=[
  [1.61,34.98,1.02,1.91,0,47,1],
  [6.5,31.02,1.84,2.02,.79,36.5,5.6],
  [16.27,24.84,2.47,1.12,1.24,24.5,10.2],
  [4.47,18.97,1.97,2.04,.48,15.2,14.8],
  [7.39,8.17,1.05,1.13,.34,4.8,19.4]
];

export function shackles(parent,body){
  const link=new T.TorusGeometry(.33,.116,9,28);
  const p=link.attributes.position;
  for(let j=0;j<p.count;j++)p.setX(j,p.getX(j)*1.68);
  link.computeVertexNormals();
  const clasps=sculpt(body,.64),pins=sculpt(parent,.51);
  const chains=metals.map(([name,color],i)=>{
    const s=i<5?-1:1,row=i%5;
    const [x,y,z,r,tilt,h,depth]=slots[row];
    const from=vec(s*x,y,z),to=vec(s*(35+row*1.36),h,depth);
    if(i!==5){
      const pivot=group(body,row===0?0:x*s,y,row===0?0:z-r*.82);
      pivot.rotation.z=tilt*s;
      const cuff=sculpt(pivot,.62);
      cuff.disc(0x5d4c51,0,0,0,r,1.21,r,40);
      for(const k of [-1,1]){
        cuff.ring(0xdac3a7,0,.53*k,0,r,.116);
        cuff.ring(0x958075,0,.31*k,0,r,.046);
      }
      for(let j=0;j<16;j++){
        const a=Math.PI*j/8;
        cuff.gem(0xf7d899,r*Math.sin(a),0,r*Math.cos(a),.16,.27,.13,0,a);
      }
      cuff.finish().material.roughness=.27;
    }
    clasps.ring(0xffdaac,from.x,from.y,from.z,.46,.15,0);
    pins.ring(color,to.x,to.y,to.z,.94,.24,0);
    pins.ring(0xd4b186,to.x,to.y,to.z,1.36,.14,0);
    const count=Math.round(from.distanceTo(to)/.85);
    const mat=new T.MeshStandardMaterial({color,emissive:color,roughness:.22,metalness:.49});
    // A pulse runs from each shackle out to its matching anchor when
    // the hand beams connect. The ordinal follows the actual curved links.
    const charge={value:0},front={value:0};
    mat.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,{charge,front,spacing:{value:1/count}});
      shader.vertexShader='uniform float spacing; varying float along;\n'+
        shader.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\nalong=(float(gl_InstanceID)+.5)*spacing;');
      shader.fragmentShader='uniform float charge,front; varying float along;\n'+
        shader.fragmentShader.replace('#include <opaque_fragment>',`
          float wave=exp(-abs(front-along)*24.);
          float rim=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);
          outgoingLight+=(diffuseColor.rgb+.46)*charge*(wave*3.7+rim*.41);
          #include <opaque_fragment>`);
    };
    const links=new T.InstancedMesh(link,mat,count);
    links.name='Xích · '+name;
    links.instanceMatrix.setUsage(T.DynamicDrawUsage);
    links.frustumCulled=false;
    parent.add(links);
    const obj=new T.Object3D(),origin=vec(),dir=vec(),axis=vec(1,0,0);
    return {from,to,links,update(t,force,locked){
      front.value=force;
      charge.value=Math.sin(force*Math.PI);
      origin.copy(from).add(body.position);
      const sag=(row===0?2.45:1.05)*(.93-.62*force)+.06*Math.sin(1.4*t+row);
      const depth=.24*Math.sin(1.3*t+.73*i);
      for(let j=0;j<count;j++){
        const u=(j+.5)/count,bow=4*u*(1-u);
        obj.position.lerpVectors(origin,to,u);
        obj.position.y-=sag*bow;
        obj.position.z+=depth*bow;
        dir.subVectors(to,origin);
        dir.y-=4*sag*(1-2*u);
        dir.z+=4*depth*(1-2*u);
        obj.scale.x=dir.length()/(count*.85);
        obj.quaternion.setFromUnitVectors(axis,dir.normalize());
        obj.rotateX(Math.PI*((j%2)*.5+.12)+.12*Math.sin(u*5+t));
        obj.updateMatrix();
        links.setMatrixAt(j,obj.matrix);
      }
      links.instanceMatrix.needsUpdate=true;
      mat.emissiveIntensity=.33+.07*Math.sin(t*1.73+i)+force*.75+(locked?.14:0);
    }};
  });
  clasps.finish();
  pins.finish();
  return chains;
}
