import * as T from 'three';
import {WorldPhysics3D} from '../physics3D.js';
import {scenery} from '../scenery.js';
import {crown,services} from './city.js';

export function chamber(entry){
 const {ward:d,kind:k,title,variant=0}=entry,{i,light:L,metal:M,stone:C}=d;
 const root=new T.Group(),physics=new WorldPhysics3D(),items=[],b=scenery(root),f=b.frame(),{add,beam}=f;
 const palace=k===7,royal=palace&&i===5;
 const w=(royal?26:[8,13,14,11,12,11,16,17][k])+variant%2,z=royal?36:[10,12,14,12,18,14,13,24][k],h=palace?22:9+k;
 function box(x,y,a,width,height,depth,color=C,solid=false){
 add('block','stone',color,x,y,a,width,height,depth);
 if(solid)physics.addBoxCenter(x,y,a,width,height,depth)
 }
 function use(x,a,label,what,y=0){ items.push({pos:new T.Vector3(x,y,a),type:'umbra',ward:d,label,what,radius:4}) }
 function lamp(x,y,z){
 add('gem','glow',L,x,y,z,.29,.71,.29);add('ring','metal',M,x,y,z,.49,.92,.49);
 }
 function chair(x,y,a){
 box(x,y+.6,a,1.25,1.2,1.25,0x261a2a,true);box(x,y+1.27,a-.61,1.25,2.5,.22,M);
 }
 box(0,-.36,0,2*w,.72,2*z);
 box(0,h+.25,0,2*w,.5,2*z,0x1b1629);
 box(0,.016,0,5,.04,2*z,i===1?0x871930:0x38193e);
 for(const s of [-1,1]){
 box(s*w,h/2,0,.6,h,2*z);
 box(0,h/2,s*z,2*w,h,.6);
 box(s*2.48,.045,0,.12,.03,2*z,M);
 for(let j=-z+4;j<z-1;j+=7){
 const x=s*(w-2);
 add('column','metal',0x23182d,x,h/2,j,.61,h,.61);physics.addCylinder(x,j,.58,0,h);
 if(s>0)add('arch','stone',M,0,h*.6,j,w-2,h*.39,4);
 lamp(x-s,3.1,j);
 if(i===0){
 for(let n=0;n<18;n++)beam([x+.89*Math.sin(n),n*.45,j+.89*Math.cos(n)],[x+.89*Math.sin(n+1),(n+1)*.45,j+.89*Math.cos(n+1)],.18,n%4?0x481960:M,'metal');
 add('block','stone',0x542369,x,h*.59,j+2,1,h*.8,3.3,.11);
 }else if(i===1){
 add('gem','glow',0xb2163d,s*(w-.41),h*.53,j,.23,h*.4,2.5);
 for(const u of [-1,1])add('leaf','metal',0x140d22,x-s+u,4.2,j,1.25,.36,.53,u*.5)
 }else if(i===2){
 for(const u of [-1,1])beam([x,4,j],[x-s*2.2,0,j+u*1.5],.39,0x192717,'stone','trunk');
 add('orb','jewel',L,x-s,1.4,j,1,1.34,1);
 add('ring','metal',M,x-s,2,j,.95,.95,2,0,Math.PI/2)
 }else if(i===3){
 const a=new T.Mesh(new T.OctahedronGeometry(.51),new T.MeshStandardMaterial({color:L,emissive:0x6c63af}));
 a.position.set(x-s*2.5,2,j); root.add(a);a.userData.float=j;
 for(const u of [-1,1])add('cone','stone',M,x-s+u*.34,1.9,j,.24,.8,.3,-u*.3);
 add('orb','metal',M,x-s,1.22,j,.71,.64,.67);
 }else if(i===4){
 for(let l=0;l<3;l++)beam([x,0,j+l*.5],[x-s*1.6,5,j+l*.5],.19,0xf3c799,'stone','trunk');
 add('leaf','stone',0xb0562e,x-s,2,j,1,2,.55)
 }else{
 add('shard','jewel',L,x,1,j,.94,h*.65,.91);
 beam([x,1,j],[x,h,j],.1,L,'glow')
 }
 }
 const light=new T.PointLight(L,130,28);light.position.set(s*w*.49,6,-z*.41);root.add(light)
 }
 use(0,z-1,'Ra ngoài','leave');
 box(0,2,z-.35,3.7,4,.31,0x140e21);
 add('arch','metal',M,0,4,z-.6,2,1.9,2);
 if(k===0){
 box(-4,.46,-z+4,4,.92,6,0x21152c,true);box(-4,1.03,-z+4,4,.3,5.9,M);
 box(4,1.33,-4,3,2.66,2,C,true);chair(4,0,1);
 use(-1,-3,'Nghỉ ngơi','rest')
 }else if(k===1||k===3){
 for(const s of [-1,1]){
 box(6*s,.73,-2,6,1.45,3,0x2a1e32,true);
 for(let j=0;j<4;j++){
 box(s*6,1+j*1.32,-z+1.6,7,.24,2,M);
 for(let a=0;a<6;a++)add(k===1?'gem':'orb','jewel',j%2?M:L,s*(3.5+a),1.58+j*1.32,-z+1.6,.4,.62,.42)
 }
 if(k===3)add('dome','glow',L,6*s,1.5,-2,2,2.2,1);
 }
 use(0,-1,k===1?d.market:d.craft,k===1?'shop':'craft')
 }else if(k===2||k===6){
 for(const s of [-1,1])for(const a of [-6,2,8]){
 const x=7*s;chair(x,0,a-2.7); chair(x+1.9,0,a-2);
 add('plate','stone',M,x,1.12,a,2.1,.23,2.1);add('column','stone',C,x,.54,a,.51,1,.51);physics.addCylinder(x,a,2,0,1.3);
 for(let j=0;j<5;j++)add('orb','light',0xc55a26,x+Math.sin(j),1.38,a+Math.cos(j),.24,.16,.24)
 }
 use(0,0,k===2?d.dish:d.festival,k===2?'meal':'festival')
 }else if(k===4||k===5){
 for(let j=-4;j<5;j++)for(const s of [-1,1]){
 const x=s*(w-4);lamp(x,2,j*2); if(k===5)beam([x,0,j*2],[x-s,4,j*2],.1,M,'metal')
 }
 for(let j=0;j<3;j++)add('ring','glow',L,0,5,-z+1,j+3,j+3,1);
 use(0,-z+3,k===4?'Nghe lời thề cổ':'Đọc lệnh tuần tra','lore')
 }else{
 const top=royal?6:3,back=-z+7;
 physics.addFloor(-w+1,w-1,-z,-z+12,top);
 physics.addRamp(-4,4,-z+12,-z+12+top*2.5,'z',-z+12+top*2.5,-z+12,0,top);
 box(0,top-.4,back-1,2*w-2,.8,12);
 for(let j=0;j<top*4;j++)box(0,top-.25*j-.125,-z+12+.625*(j+.5),8,.25,.64,j%3?C:M);
 box(0,top+2,back,5,4,4,0x191323,true);
 for(let j=-5;j<=5;j++){
 const y=9-.76*Math.abs(j);
 add('shard','metal',j%2?M:0x271337,j*.63,top,back-2,.65,y,.7,-j*.1)
 }
 crown(f,0,top+7,back-1.2,3.6,L);
 use(0,back+3.75,'Đọc ấn trên ngai · '+d.name,'seal',top);
 if(royal){
 for(let j=0;j<6;j++){
 const t=j*Math.PI/3;
 chair(-13+5*Math.sin(t),0,3+5*Math.cos(t));
 beam([j-2.5,top+2,back],[j*2-5,top+5,back+3],.45,0x311744);
 }
 add('plate','metal',M,-13,1,3,4,1.4,4);physics.addCylinder(-13,3,4,0,2);
 for(const s of [-1,1]){
 box(13,5,3+s*9,14,10,.6,C,true);
 for(let j=0;j<8;j++)add('shard','jewel',M,14+j,0,3+s*6,.66,1+j*.41,.7)
 }
 for(let j=0;j<4;j++)add('ring','glow',L,13,3,3,2+j,2+j,1,0,j*.7);
 use(-13,9,'Phòng nghị sự · Đọc biên bản','council');use(13,6,'Kho báu · Lõi triệu hồi','treasury');
 use(21,-15,'Mở lối bí mật sau kho','passage')
 }
 }
 root.add(new T.HemisphereLight(0xffedfa,0xc8abeb,1.8)); b.finish();
 physics.addRoomZone({minX:-w,maxX:w,minZ:-z,maxZ:z,minY:-1,maxY:h,building:title,floor:services[k],room:d.land});
 return {root,physics,items,halfW:w-.75,halfD:z-.75,height:h,animate(t){
 for(const o of root.children)if(o.userData.float!=null){o.position.y=2+.45*Math.sin(t+o.userData.float);o.rotation.y=t}
 }}
}
