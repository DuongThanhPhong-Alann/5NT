import {castleSentries} from '../sacredBeasts.js';
import * as T from 'three';
import {transportNetwork} from '../transit.js';
import {scenery} from '../scenery.js';
import {createLocalPhysicsCollector} from '../physics3D.js';
import {CAPITAL_LOCK,WORLD_EDGE} from '../../data/umbra.js';
import {buildLandscape,closest,wards} from './terrain.js';
import {buildWard,placard} from './city.js';
import {airways,populate} from './life.js';
import {eclipse} from './eclipse.js';
import {eclipsePillar} from './eclipsePillars.js';

export function buildDominion(progress,low=false){
 const root=new T.Group(),zones=[],batch=scenery(root,zones),physics=createLocalPhysicsCollector();
 const k={root,zones,batch,physics,low,progress,
 info:{viName:'VƯƠNG QUỐC HẮC ÁM',enName:'UMBRA DOMINION',subtitle:'Lãnh địa của Lục Đại Phản Diện'},
 skyConfig:{zenith:0x090418,mid:0x29133f,horizon:0x763956,fog:0x401c4a,fogDensity:.0015},
 color:'#c09aff',spawnPos:wards[0].point(0,129),boundaryRadius:WORLD_EDGE,homes:[],housing:[],
 neighbours:[],villagers:[],colliders:[],waypoints:[],jobs:[],animatedObjects:[],windmills:[],swimmingFish:[],
 poiMarkers:[],interactables:[],objectives:wards.map(()=>[]),villagePhysicsList:[{physics:physics.data,offset:new T.Vector3()}],
 transit:transportNetwork(),districtName:(x,z)=>closest(x,z).land,
 blocked(x,z){return progress.step<CAPITAL_LOCK&&Math.hypot(x,z)<193},
 stop(pos,label,d,station=false){
 const {x,y,z}=pos;
 this.waypoints.push({x,y,z,label,ward:d.i,yaw:d.yaw,station});
 this.poiMarkers.push({x,z,label,color:'#'+d.light.toString(16).padStart(6,'0')})
 },
 use(pos,label,ward,what,extra={},radius=3.6){
 const entry={type:'umbra',what,label,pos,ward,radius,...extra};
 this.interactables.push(entry);return entry
 }};
 buildLandscape(k);
 for(const d of wards)buildWard(k,d);
 if(progress.panorama){
   // The seal cutaway uses the same terrain, palaces and crystal sockets.
   k.pillars=wards.map(d=>eclipsePillar(k,d));
   batch.finish();
   return k;
 }
 airways(k);populate(k);
 castleSentries(k,wards);
 k.shadow=k.ward=eclipse(k);
 const origin=wards[0],v=origin.point(-10,153);
 k.use(v,'Quay về Thánh Đô',origin,'return');
 k.stop(v,'Cổng về Thánh Đô',origin);
 const gate=batch.frame(...v.toArray());
 gate.add('ring','glow',0xffd479,0,3,0,3,3,3);
 placard(root,origin.point(-10,153,7),'Thánh Đô',0xffd479,0);
 // Approaching any of the five radial bridges reveals the same lock.
 const shield=new T.Mesh(new T.CylinderGeometry(193,193,1700,128,1,true),new T.ShaderMaterial({
 uniforms:{t:{value:0}},transparent:true,depthWrite:false,side:T.DoubleSide,
 vertexShader:'varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float t;varying vec3 p;void main(){float v=sin(80.*atan(p.x,p.z)+t+p.y*.08);float w=sin(p.y*.34+t);gl_FragColor=vec4(.59,.15,1.,.105+.38*pow(abs(v*w),9.));}'
 }));
 shield.position.y=720;root.add(shield);shield.visible=progress.step<CAPITAL_LOCK;
 for(const d of wards.slice(0,5)){
 const pos=d.point(0,472,0);pos.y=wards[5].y+(d.y-wards[5].y)*29/327;
 if(progress.step<CAPITAL_LOCK)k.use(pos,'Kết giới Hắc Nguyệt','', 'barrier',{},9).ward=d;
 k.stop(pos,'Cầu vào thành · '+d.name,d);
 }
 batch.finish();
 const moon=new T.Mesh(new T.SphereGeometry(110,48,28),new T.MeshBasicMaterial({color:0xf25089,fog:false}));
 const halo=new T.Mesh(new T.TorusGeometry(130,1.4,5,64),new T.MeshBasicMaterial({color:0xf8a8db,fog:false}));moon.add(halo);
 const spots=scenery(moon),f=spots.frame();
 for(let i=0;i<17;i++)f.add('orb','glow',0xc43378,72*Math.cos(i*4.1),57*Math.sin(i*3.7),77,6+i%4*3,6+i%3*4,9);
 spots.finish();root.add(moon);
 const particles=new T.BufferGeometry(),arr=new Float32Array((low?160:430)*3);
 for(let j=0;j<arr.length;j++)arr[j]=(Math.random()-.5)*84;
 particles.setAttribute('position',new T.BufferAttribute(arr,3));
 const mist=new T.Points(particles,new T.PointsMaterial({color:0xdd90ff,size:.135,transparent:true,opacity:.7}));
 root.add(mist);
 const tint=new T.Color(0x9e7fc2),fog=new T.Color();
 let coverY=0;
 k.trackCover=pos=>{shield.visible=progress.step<CAPITAL_LOCK;moon.position.copy(pos).add(new T.Vector3(550,671,-1870));mist.position.x=pos.x;mist.position.z=pos.z;coverY=pos.y};
 k.transit.effects.push(t=>{shield.material.uniforms.t.value=t;mist.rotation.y=t*.041;mist.position.y=coverY+6*Math.sin(.6*t)});
 k.dusk=(game,dt)=>{
 const {playerPos,skyMat,envSystem:env,scene}=game,d=closest(playerPos.x,playerPos.z);
 tint.lerp(fog.setHex(d.light),Math.min(1,dt*1.35));
 mist.material.color.copy(tint);
 skyMat.uniforms.uStarStrength.value=.93;
 skyMat.uniforms.uZenith.value.setHex(0x0b0419);
 skyMat.uniforms.uMid.value.setHex(0x261237);
 skyMat.uniforms.uHorizon.value.setHex(0x552545).lerp(tint,.115);
 scene.fog.color.setHex(0x291d3e).lerp(tint,.11);
 scene.fog.density=d.i===3?.0035:.00155;
 env.sunLight.color.setHex(0xffdef9).lerp(tint,.28);env.sunLight.intensity=1.78;
 env.hemiLight.color.setHex(0xe6dfff);env.hemiLight.groundColor.setHex(0xb5a0e7);env.hemiLight.intensity=1.49;
 env.seasonPoints.visible=env.godRayGroup.visible=false;
 };
 return k
}
