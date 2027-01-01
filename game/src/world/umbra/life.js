import * as T from 'three';
import {wards} from './terrain.js';
import {placard} from './city.js';
import {scenery} from '../scenery.js';
import {citizen,creature,sovereign} from './figures.js';
import {buildDetailedAnimeCharacter} from '../costume.js';
const {sin,cos,PI}=Math;
// Adjacent cities have independent ferries, with two marked platforms at each hub.
export function airways(k){
 const n=k.transit;
 for(let i=0;i<5;i++){
 const a=wards[i],b=wards[(i+1)%5],A=a.point(14,171),B=b.point(-14,171);
 const path=[];
 for(let j=0;j<=48;j++){
 const t=j/48,v=A.clone().lerp(B,t);
 v.y+=.36+sin(PI*t)*96;
 path.push(v.toArray())
 }
 const stops=[[a.name+' · Đông',A.toArray()],[b.name+' · Tây',B.toArray()]];
 const line=n.service('halo',a.service,stops,[path],41);
 line.stops.forEach((stop,from)=>{
 const d=from?b:a, {pos,label}=stop;
 const x=from?-14:14;
 const f=k.batch.frame(...pos.toArray(),d.yaw);
 f.add('plate','stone',d.stone,0,-.49,0,7,1,7);f.add('ring','glow',d.light,0,.08,0,2,2,1,0,PI/2);
 placard(k.root,d.point(x,170,6.5),line.name+' → '+(from?a:b).land,d.light,d.yaw);
 for(const s of [-1,1])f.add('column','metal',d.metal,s*5,3,-1,.24,6,.24);
 k.stop(pos,label,d,true);k.interactables.push({pos,label:'Đi '+line.name,type:'station',from,line,radius:4})
 });
 const g=new T.Group(),ship=scenery(g),{add,beam}=ship.frame();
 for(let j=0;j<6;j++){
 const w=4.12-j*.46;
 add('plate','metal',j===1?a.metal:0x261832,0,-.21-j*.42,0,w,.5,w*1.6)
 }
 for(const s of [-1,1]){
 for(let j=0;j<6;j++){
 const w=6-j*.6;
 add('leaf','jewel',j===0?a.light:a.stone,s*(w-1),.66-.21*j,-3+j*1.3,w*.68,.36,.88,s*.26,0,s*.56)
 }
 beam([s*3.6,0,0],[s*2.7,2,-3],.17,a.metal);
 add('shard','glow',a.light,2.7*s,1.87,-3,.34,1.4,.34)
 }
 add('ring','glow',a.light,0,.1,0,3,3,1,0,PI/2);
 ship.finish();k.root.add(g);
 line.animate=(t,dt,player)=>{
 g.position.copy(line.position);
 const v=line.path.sample(line.distance+1).sub(line.position);
 line.yaw=Math.atan2(v.x,v.z);g.rotation.y=line.yaw;
 g.rotation.z=line.dock===-1?.05*sin(2*t):0;g.visible=g.position.distanceToSquared(player)<490000
 };
 n.commute(k.jobs,'porter',stops.map(v=>v[0]),.55);
 k.jobs.at(-1).ward=a
 }
}
export function populate(k){
 const n=k.transit,targets=k.objectives,actors=[],models=[],templates=new Map();
 function resident(d,role,x,z,yaw=0,walk=null){
 const pos=walk?walk.pos:d.point(x,z);
 actors.push({d,pos,role,yaw:d.yaw+yaw,walk});
 const labels={guard:'Cận vệ',porter:'Người chở hàng',pilot:'Kỵ binh trên không',cook:'Chủ quán',smith:'Thợ chế tác',vendor:'Thương nhân',keeper:'Người chăm thú',customer:'Khách chợ',bard:'Vũ công',scholar:'Học giả',soldier:'Võ sĩ'};
 if(!walk&&role!=='scholar'&&role!=='keeper')k.use(pos,'Gặp '+labels[role],d,({vendor:'shop',cook:'meal',smith:'craft',bard:'festival',guard:'lore'})[role]||'talk',{role})
 }
 function shuttle(d,role,points,delay,speed){
 const nodes=points.map(p=>{
 const a=d.point(...p).toArray(),key='Walk '+n.nodes.size;
 n.node(key,a);return key
 });
 for(let i=1;i<nodes.length;i++)n.walk(nodes[i-1],nodes[i]);
 const w=n.commute([],role,[nodes[0],nodes.at(-1)],delay,speed);
 resident(d,role,0,0,0,w)
 }
 for(const job of k.jobs)resident(job.ward,job.role,0,0,0,job.walker);
 for(const d of wards){
 const {i,point:P}=d;
 for(const s of [-1,1]){
 resident(d,'guard',s*6,137);
 resident(d,'soldier',s*31,-37,-s*1.56);
 resident(d,s<0?'vendor':'cook',24*s,19);
 resident(d,'customer',24*s+3,24,PI);
 resident(d,'bard',s*5,25);
 resident(d,'customer',s*10,41,-s*1.57);
 const f=k.batch.frame(...P(s*10,41).toArray(),d.yaw);
 f.add('plate','stone',d.stone,0,.35,0,.74,.7,.74);
 f.add('plate','metal',d.metal,-s*1.2,1.03,0,.88,.21,.88);
 f.add('orb','light',0xf6a158,-s*1.2,1.32,0,.18,.16,.18);
 }
 resident(d,'scholar',-6,100);
 resident(d,'scholar',-23,2);
 resident(d,'keeper',43,102);
 resident(d,'keeper',132,36);
 resident(d,'smith',-56,63);resident(d,'bard',56,63);
 const {add}=k.batch.frame(...P(-56,62).toArray(),d.yaw);
 add('block','metal',0x231829,0,.56,0,3.5,1.13,1.28);
 for(let j=-2;j<=2;j++)add('gem','glow',d.light,j*.55,1.32,0,.16,.25,.24);
 shuttle(d,'guard',[[4,136],[4,81],[4,1],[4,-27]],0,3.5);
 shuttle(d,'guard',[[-86,27],[-9,27],[88,27]],2.3,3.2);
 shuttle(d,'porter',[[54,96],[42,95],[42,78],[-42,78],[-42,63],[-52,63]],1,4);
 shuttle(d,'customer',[[-72,2],[-72,29],[-24,29],[-24,24]],0,3.1);
 shuttle(d,'customer',[[72,99],[72,79],[42,79],[42,26],[24,25]],2,2.8);
 if(i===1)for(let j=0;j<4;j++)shuttle(d,'pilot',[[-141,26,45],[0,48,65+j*2],[141,26,45]],j*3,13);
 for(let j=0;j<3;j++){
 const objective=targets[i][j+2];
 const model={d,pos:objective.pos,rank:j,objective};
 models.push(model);objective.model=model
 }
 for(let j=0;j<(i===1?16:8);j++){
 const pos=P(135+8*sin(j),33+4*cos(j));
 const a={d,pos,rank:-1,index:j,variant:j%d.species.length};models.push(a);
 }
 }
 k.models=models;k.actors=actors;
 function dress(a){
 const {d,role}=a, worker=['guard','soldier','smith'].includes(role);
 const id=d.i+(worker?'armor':'local');
 if(!templates.has(id))templates.set(id,buildDetailedAnimeCharacter({isHero:false,isFemale:!worker,hairColor:d.hair,eyeColor:'#'+d.light.toString(16).padStart(6,'0'),primaryColor:worker?0x150e21:d.stone,accentColor:d.stone,trimColor:worker?d.metal:d.light,shoulder:worker?'pauldron':'royal_cape',silhouette:worker?'armor_plate':'petal_dress'}));
 a.rig=citizen(d,role,templates.get(id));k.root.add(a.rig.group)
 }

 k.materialize=a=>{
 if(a.rig)return a.rig;
 const {rank,d}=a;
 a.rig=rank===2?sovereign(d):creature(d,rank<0?a.variant:rank);
 const g=a.rig.group;k.root.add(g);g.position.copy(a.pos);g.rotation.y=d.yaw;
 if(rank!==2)g.scale.setScalar(rank===1?2.5:rank===0?1.58:.46+.26*(a.index%4));
 return a.rig
 };
 k.community={update(player,dt,t,hour){
 const festival=hour>=18&&hour<21;
 for(const [j,a] of actors.entries()){
 const {pos,walk:w,role}=a,near=player.distanceToSquared(pos)<(k.low?36:63)**2;
 if(!near){if(a.rig)a.rig.group.visible=false;continue}
 if(!a.rig)dress(a);
 const g=a.rig.group;g.visible=true;g.position.copy(pos);g.rotation.y=w?w.yaw:a.yaw;
 const work=['smith','scholar','keeper','soldier','cook','vendor'].includes(role);
 a.rig.animate(t+j*.4,w?.moving?1:0,work?.8:.19);
 if(role==='pilot')g.position.y+=.31*sin(5*t);
 if(role==='customer'&&!w){
 if(Math.abs(a.pos.distanceTo(a.d.center)-42)<2){
 g.position.y-=.32;a.rig.rig?.leftLeg?.rotation.set(-1,0,0);
 }else g.position.z+=.26*cos(t)
 }
 if(role==='bard'){g.rotation.y+=t*(festival?3:.7);g.position.y+=Math.abs(sin(t*4))*(festival?.47:.14)}
 if(role==='soldier')g.rotation.x=sin(t*6+j)*.18;
 if(role==='scholar'&&hour<5)g.rotation.x=.45;
 if(w?.ride?.state==='waiting')g.position.x+=w.seat;
 }
 for(const a of models){
 const {pos,d,rank,index:j}=a;
 // The rite borrows the actual sovereign, including their animated wings
 // and hands. Distance-based streaming must not move them back to court.
 if(rank===2&&k.shadow?.running)continue;
 if(rank<0){
 const t0=t*(.28+j*.013)+j*4;
 const air=d.i===1;
 const radius=air?26+j*2:6+j*1.89;
 const fed=k.feeding?.i===d.i&&k.feeding.until>t;
 pos.copy(d.point(air?112:133,air?22:40,air?48+sin(t0)*6+j*.9:0));
 if(fed&&j===0)pos.copy(d.point(133,36));
 else {pos.x+=cos(t0)*radius;pos.z+=sin(t0)*radius}
 }
 const dist=pos.distanceToSquared(player);
 if(dist>(rank===2?145:rank<0?54:87)**2&&!a.attack&&!a.focus){if(a.rig)a.rig.group.visible=false;continue}
 const rig=k.materialize(a),g=rig.group;g.visible=true;g.position.copy(pos);
 g.rotation.y=rank<0?-(t*(.28+j*.013)+j*4):dist<25**2?Math.atan2(player.x-pos.x,player.z-pos.z):d.yaw;
 rig.animate(t+(rank<0?j:0),a.attack||0,a.rage||0)
 }
 }};
}
