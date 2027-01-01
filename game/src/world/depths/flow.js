import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {mesh,vec} from '../celestialArt.js';

// Patterns are anchored in the curved surface of the ward. Each guardian
// traces a different family of paths as its power reaches the heart.
export function protectiveVeil(root,i,color){
  const patterns=[
    'max(trace(sin(12.*a+2.*y)),trace(sin(12.*a-2.*y)))',
    'trace(abs(sin(a*9.+.41*sin(y)))-.61*abs(sin(y*.89)))',
    'pow(.5+.5*cos(y*2.+1.04*sin(6.*a+t)+.46*sin(a*12.-t)-2.*t),6.)',
    'trace(sin(y-1.51*t+1.96*sin(13.*a+t)*exp(-.12*y)))',
    'trace(sin(3.*y+.54*sin(4.*a)+.32*cos(12.*a)))'
  ];
  const uniforms={t:{value:0},tint:{value:new T.Color(color)},amplitude:{value:0}};
  const guard=mesh(root,new T.SphereGeometry(11.4,72,36,0,Math.PI*2,0,Math.PI/2),
    new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
      vertexShader:`varying vec3 v;
        void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`
        varying vec3 v;
        uniform vec3 tint;
        uniform float t,amplitude;
        float trace(float d){return exp(-abs(d)*9.);}
        void main(){
          float y=v.y;
          float a=atan(v.x,v.z);
          float mark=${patterns[i]};
          float crest=exp(-abs(y-13.*fract(t*.48))*2.2);
          float alpha=(.025+.24*mark+.16*crest)*amplitude;
          gl_FragColor=vec4(tint+vec3(.24*crest+.13*mark),alpha);
          #include <colorspace_fragment>
        }`
    }));
  guard.scale.y=1.8;
  return (dt,protecting)=>{
    uniforms.t.value+=dt;
    const a=uniforms.amplitude;
    a.value+=((protecting?1:0)-a.value)*(1-Math.exp(-2.6*dt));
    guard.visible=a.value>.01;
  };
}

// One draw for the whole branching circuit. Distance along every segment is
// baked into the UV so a wave reaches the end of a branch after its junction.
export function circuit(root,color){
  const parts=[];
  function line(points,r=.14,offset=0,segments=32){
    const path=new T.CatmullRomCurve3(points.map(p=>vec(...p)));
    const g=new T.TubeGeometry(path,segments,r,6,false);
    // Wide channels wrap solid lava and water meshes. Keep their skin above
    // the rock even when the thin branches narrow to a trickle.
    const radii=new Float32Array(g.attributes.position.count).fill(Math.min(.14,r));
    g.setAttribute('taper',new T.BufferAttribute(radii,1));
    const length=path.getLength();
    const uv=g.attributes.uv;
    for(let j=0;j<uv.count;j++)uv.setX(j,offset+uv.getX(j)*length);
    parts.push(g);
    return offset+length;
  }
  function finish(period=43){
    const u={tint:{value:new T.Color(color)},phase:{value:0},energy:{value:1},period:{value:period},pulse:{value:0}};
    const m=mesh(root,mergeGeometries(parts),new T.ShaderMaterial({
      uniforms:u,transparent:true,depthWrite:false,vertexShader:`
      attribute float taper;
      uniform float energy,pulse;
      varying float dist,core;
      void main(){
        dist=uv.x;
        float width=.72+.45*energy+.27*pulse;
        vec4 pos=modelViewMatrix*vec4(position+normal*taper*(width-1.),1.);
        core=abs(dot(normalize(normalMatrix*normal),normalize(-pos.xyz)));
        gl_Position=projectionMatrix*pos;
      }`, fragmentShader:`
      uniform vec3 tint;uniform float phase,energy,period,pulse;
      varying float dist,core;
      void main(){
        float f=fract(dist/period-phase);
        float flow=exp(-8.*(1.-f))+exp(-155.*f);
        float spark=pow(.5+.5*sin(48.*f),12.);
        float front=flow*(1.+.35*spark)+pulse*.4;
        float filament=pow(core,5.);
        vec3 light=tint*(.55+.36*energy+front*2.3)+vec3(.68)*pow(front,3.);
        light+=vec3(.12+.24*energy)*filament*(.42+front);
        float opacity=(.46+.54*energy)*(.27+.63*core+front);
        gl_FragColor=vec4(light,opacity);
        #include <colorspace_fragment>
      }`
    }));
    m.name='temple-circuit';
    parts.length=0;
    let time=0;
    return (dt,power,pulse=0)=>{
      time+=dt*(.063+.54*power+pulse*.55);
      u.phase.value=time;
      u.energy.value=power;
      u.pulse.value=pulse;
    };
  }
  return {line,finish};
}
