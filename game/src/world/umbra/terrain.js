import * as T from 'three';
import { DOMAINS, WORLD_EDGE } from '../../data/umbra.js';
const {sin,cos,hypot}=Math, {smoothstep,lerp}=T.MathUtils;
export const wards=DOMAINS.map((d,i)=>{
 const yaw=i===5?0:-Math.PI*2*i/5, c=cos(yaw),s=sin(yaw), r=i===5?0:680;
 const point=(x=0,z=0,h=0)=>new T.Vector3(x*c+(z-r)*s,d.y+h,(z-r)*c-x*s);
 return {...d,i,yaw,point,center:point(),dock:point(0,174)};
});
export function closest(x,z){
 let index=5,best=Infinity;
 for(const d of wards){
 const ds=(x-d.center.x)**2+(z-d.center.z)**2;
 if(ds<best){best=ds;index=d.i}
 }
 return wards[index]
}
export const roads=[];
for(let i=0;i<5;i++){
 const a=wards[i],b=wards[(i+1)%5];
 const v=a.center.clone().setY(0).normalize().multiplyScalar(179);
 v.y=wards[5].y;
 for(const start of [v,b.dock]){
 const end=a.dock,dx=end.x-start.x,dz=end.z-start.z;
 roads.push({a:start,b:end,radial:start===v,dx,dz,len:hypot(dx,dz),ward:i});
 }
}
function height(x,z){
 const d=closest(x,z), r=hypot(x-d.center.x,z-d.center.z);
 if(r<=182)return d.y;
 const radius=hypot(x,z), noise=sin(.026*x)*cos(.024*z)+sin(.042*x+.029*z)*.45+cos(.092*z-.04*x)*.15;
 let wilderness=16+noise*18+Math.max(0,noise)**2*34+smoothstep(radius,855,1060)*118;
 const river= Math.abs(radius-307-12*cos(Math.atan2(z,x)*15));
 wilderness=lerp(-36,wilderness,smoothstep(river,17,62));
 let y=lerp(d.y,wilderness,smoothstep(r,182,256));
 for(const road of roads){
 const {a,b,dx,dz,len}=road;
 const t=((x-a.x)*dx+(z-a.z)*dz)/(len*len);
 if(t<0||t>1)continue;
 const lateral=Math.abs((x-a.x)*dz-(z-a.z)*dx)/len;
 if(lateral<40) {
 const grade=lerp(a.y,b.y,t);
 const base=road.radial?lerp(-36,grade,smoothstep(river,17,60)):grade;
 y=lerp(base,y,smoothstep(lateral,14,40));
 }
 }
 return y;
}
export function buildLandscape(k){
 const {root,batch,physics:p}=k;
 // Densely sampled relief, also used under the player's feet. Use triangle
 // barycentrics to avoid gaps where a sloping valley meets a town plateau.
 const cells= k.low?320:480,R=1100, step=2*R/cells;
 const geo=new T.PlaneGeometry(2*R,2*R,cells,cells).rotateX(-Math.PI/2);
 const pos=geo.attributes.position, colors=new Float32Array(pos.count*3),col=new T.Color();
 for(let n=0;n<pos.count;n++){
 const x=pos.getX(n),z=pos.getZ(n),y=height(x,z),d=closest(x,z);
 pos.setY(n,y);
 const f=.74+.12*cos(.07*x+.1*z)+.06*sin(1.7*z)+.08*cos(.9*x);
 col.setHex(d.stone).lerp(new T.Color(0x322942),smoothstep(hypot(x-d.center.x,z-d.center.z),154,335)).multiplyScalar(f).toArray(colors,n*3)
 }
 geo.setAttribute('color',new T.BufferAttribute(colors,3));geo.computeVertexNormals();
 const terrain=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.87}));
 terrain.receiveShadow=true;root.add(terrain);
 k.getHeight=(x,z)=>{
 const u=(x+R)/step,v=(z+R)/step, i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j;
 if(i<0||j<0||i>=cells||j>=cells)return height(x,z);
 const n=j*(cells+1)+i;
 return a+b<=1 ? pos.getY(n)*(1-a-b)+pos.getY(n+1)*a+pos.getY(n+cells+1)*b :
 pos.getY(n+cells+2)*(a+b-1)+pos.getY(n+1)*(1-b)+pos.getY(n+cells+1)*(1-a)
 };
 const water=new T.Mesh(new T.CircleGeometry(WORLD_EDGE+45,100),new T.ShaderMaterial({
 uniforms:{t:{value:0}},vertexShader:'varying vec2 p; void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 p; uniform float t; void main(){float f=sin(length(p)*.73+sin(p.x*.3+t)+cos(p.y*.51-t));gl_FragColor=vec4(mix(vec3(.031,.002,.09),vec3(.69,.075,1.),pow(abs(f),12.)*.7),1.);}'
 }));
 water.rotation.x=-Math.PI/2; water.position.y=-10; root.add(water);
 k.transit.effects.push(t=>water.material.uniforms.t.value=t);
 const {add,beam}=batch.frame();
 let seed=19;
 function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
 for(let i=0;i<(k.low?1900:3800);i++){
 const x=rand()*2050-1025,z=rand()*2050-1025,d=closest(x,z),y=k.getHeight(x,z);
 if(y<0||hypot(x-d.center.x,z-d.center.z)<194||roads.some(r=> Math.abs((x-r.a.x)*r.dz-(z-r.a.z)*r.dx)/r.len<24))continue;
 const h=4+rand()*18;
 if(i%4===0){
 add('rock','stone',d.stone,x,y-3,z,h*.4,h,h*.51,.26); if(i%8===0)add('shard','jewel',d.light,x,y,z,h*.16,h*1.25,h*.13,-.25);
 }else{
 add('trunk','stone',0x180f24,x,y+h*.34-1.5,z,h*.085,h*.81,h*.085,.1);
 for(const s of [-1,1]){
 beam([x,y+h*.35,z],[x+s*.27*h,y+h*.77,z+2*s],h*.035,0x211829,'stone','trunk');
 if(d.i!==3)add(d.i===1?'cone':'leaf','green',d.i===2?0x44791b:d.stone,x+s*h*.17,y+h*.79,z+s,h*.32,h*.29,h*.28);
 if(i%6===0)add('gem','glow',d.light,x+s*.27*h,y+h*.73,z+s*2,.2,.5,.2);
 }
 }
 }
 for(const {a,b,len,dx,dz,radial,ward} of roads){
 const d=wards[ward], yaw=Math.atan2(dx,dz),f=batch.frame(a.x,a.y,a.z,yaw),dy=b.y-a.y;
 p.addDeck(a.toArray(),b.toArray(),16);
 for(let j=0;j<len;j+=8){
 const l=Math.min(8,len-j),h=(j+l/2)*dy/len;
 f.add('block','stone',0x484156,0,h-.59,j+l/2,16,1.24,l*Math.hypot(1,dy/len)+.07,0,-Math.atan2(dy,len));
 for(const s of [-1,1]){
 f.beam([s*7.4,j*dy/len+.1,j],[s*7.4,(j+l)*dy/len+.1,j+l],.085,d.light,'glow');
 if(radial&&j>40&&j<210){
 f.beam([s*7.8,j*dy/len+1,j],[s*7.8,(j+l)*dy/len+1,j+l],.23,0x251e31);
 f.add('column','stone',0x271e36,s*7.8,h-.4,j,.4,3.5,.4);
 if(j%32===0) f.add('column','stone',d.stone,s*6,h-52,j,2,104,2);
 }
 if(j%40===0){
 f.add('column','metal',0x31253c,s*7.7,h+2,j,.31,4,.31);
 f.add('shard','glow',d.light,s*7.7,h+4,j,.45,1.44,.45);
 }
 }
 }
 if(radial){
 for(let j=220;j<284;j+=6){
 const h=j*dy/len;
 f.add('arch','stone',0x251c30,0,h+3,j,11,12,32);
 if(j%12===4)f.add('arch','glow',d.light,0,h+3,j,10,11,1);
 for(const s of [-1,1])f.add('block','stone',d.stone,s*11,h,j,3,11,6.1)
 }
 }
 }
}
