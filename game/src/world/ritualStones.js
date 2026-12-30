import * as T from 'three';
import { ConvexGeometry } from 'three/examples/jsm/geometries/ConvexGeometry.js';
import { sculpt,vec,group,tau } from './celestialArt.js';
import { ritualColors } from './altar.js';

// Closed convex cuts with a buried foot, a wider girdle and an offset point.
// Flat face normals retain sharp highlights on the triangular outcrops.
function shard(sides,r,h,lean){
  const points=[vec(lean,h,0)];
  for(let j=0;j<sides;j++){
    const a=tau*j/sides;
    for(const [y,w] of [[0,.71],[.23,1],[.62+.09*Math.sin(a*2),.83]]){
      points.push(vec(lean*y+r*w*Math.sin(a),y*h,r*w*Math.cos(a)));
    }
  }
  const g=new ConvexGeometry(points);
  g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
  return g;
}

export function crystalCluster(parent,i,x,y,z,yaw,scale=1){
  const root=group(parent,x,y,z);
  root.name='altar-crystals';
  root.rotation.y=yaw;
  root.scale.setScalar(scale);
  const a=sculpt(root,.31),color=ritualColors[i];
  a.add(shard(6,1.24,6.9,.26),color,0,-.14,-.38);
  for(const s of [-1,1]){
    a.add(shard(3,1.29,3.84,s*.89),0x455574,s*1.13,-.14,.07,0,.12*s);
    a.add(shard(5,.68,2.87,s*.42),color,s*.74,-.14,1.07,0,.2*s);
    a.add(shard(4,.55,1.73,s*.67),0x95b3cf,s*1.74,-.14,.92);
  }
  a.add(shard(3,.86,1.75,0),0xb7edff,0,-.08,1.52);
  const stone=a.finish(),mat=stone.material;
  const energy={value:0},ink={value:new T.Color(color)};
  mat.roughness=.21;
  mat.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{energy,ink});
    shader.vertexShader='varying vec3 rock;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\nrock=position;');
    shader.fragmentShader='varying vec3 rock; uniform vec3 ink;uniform float energy;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        float strata=rock.y*2.3+rock.x*3.7+.67*sin(rock.z*3.1+rock.y*2.4)+.34*sin(rock.x*8.+rock.y*6.);
        float grain=sin(strata*9.+.65*sin(rock.z*37.+rock.x*41.));
        float crack=abs(sin(strata+.07*grain));
        float vein=1.-smoothstep(.02,.095+fwidth(crack),crack);
        diffuseColor.rgb*=.63+.2*sin(strata)+.075*grain+.12*rock.y;`)
      .replace('#include <opaque_fragment>',`
        float fres=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
        outgoingLight+=ink*(.04+.34*fres+.22*vein+energy*(.39+1.4*vein+.61*fres));
        outgoingLight+=vec3(.52,.82,1.)*(.13*fres+.31*vein*energy);
        #include <opaque_fragment>`);
  };
  return value=>{energy.value=value;};
}
