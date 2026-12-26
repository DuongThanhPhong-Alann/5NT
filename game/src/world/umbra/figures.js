import * as T from 'three';
import {buildDetailedAnimeCharacter,copyResident} from '../costume.js';
import {batchRigid} from '../../graphics/sceneTools.js';
const PI=Math.PI, tau=2*PI, {sin,cos}=Math, V=T.Vector3;
const black=0x180f26, silver=0xb4a6cb;

function group(parent,x=0,y=0,z=0){
 const g=new T.Group(); g.position.set(x,y,z);parent.add(g);return g
}
function parts(){
 const mats=new Map(), geos={o:new T.SphereGeometry(1,12,9),s:new T.OctahedronGeometry(),c:new T.ConeGeometry(1,1,8)};
 function put(g,geo,color,lit=false){
 const key=String(color)+lit;
 if(!mats.has(key))mats.set(key,lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,metalness:.44,roughness:.34}));
 const m=new T.Mesh(geo,mats.get(key)); m.castShadow=true;g.add(m);return m
 }
 function part(g,kind,color,x,y,z,w,h,d,rz=0,rx=0,lit=false){
 const m=put(g,geos[kind],color,lit);m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.set(rx,0,rz);return m
 }
 function strand(g,color,points,r,tip=.002,glow=false){
 const curve=new T.CatmullRomCurve3(points.map(p=>new V(...p)));
 const n=Math.max(8,points.length*4),geo=new T.TubeGeometry(curve,n,1,7,false),p=geo.attributes.position,v=new V();
 for(let i=0;i<=n;i++){
 const u=i/n,a=curve.getPointAt(u),width=r+(tip-r)*u**1.5;
 for(let j=0;j<8;j++){
 const ix=i*8+j;
 v.fromBufferAttribute(p,ix).sub(a).multiplyScalar(width).add(a);
 p.setXYZ(ix,v.x,v.y,v.z)
 }
 }
 geo.computeVertexNormals();put(g,geo,color,glow);return curve
 }
 return {part,strand}
}
// Each membrane is a fan of curved spars. Interpolated webbing bows between
// the fingers, scallops at the trailing edge and thins into a luminous rim.
function wings(g,d,kit,size=1,small=false){
 const {part,strand}=kit, pivots=[];
 for(const s of [-1,1]){
 const joint=group(g,.125*s,1.55,-.175),wing=group(joint);
 joint.name='dragon-wing-'+s;pivots.push([joint,s]);
 wing.scale.setScalar(size);
 const scale=d.i===1?1.26:d.i===5?1.17:1,color=d.light;
 const wrist=[1.04*s,1.18,-.47];
 const points=[[2.46*scale,1.46],[2.23*scale,.15],[1.92*scale,-.47],[1.35,-.94],[.76,-1.14],[.09,-.57]];
 const contour=[
   [1.04,.5,.1,-.59,-1.32],[1.74,.24,-.53,-1.05,-1.28],
   [1.97,.56,-.09,-.79,-1.38],[.91,.22,-.32,-.63,-.86],
   [1.52,.66,-.12,-.5,-1.15],[1.92,.23,-.77,-1.18,-1.31]
 ][d.i];
 contour.forEach((h,j)=>{points[j][1]=h;points[j][0]*=[.97,1,1.06,.8,1.13,.94][d.i]});
 const ribs=points.map(([x,y],i)=>{
 const end=[x*s,y,-.3-.21*i];
 const middle=[s*(x*.59+.6),y*.51+.74,-.71-.16*i];
 const curve=strand(wing,i?black:d.metal,[wrist,middle,end],i?.052:.085,.009);
 if(!small)strand(wing,color,[wrist,middle,end].map(([x,y,z])=>[x,y,z+.048]),.009,.002,true);
 part(wing,'c',d.metal,...end,.042,.31,.042,s*(i?2.7:-1.2));
 return curve
 });
 const positions=[],colors=[],index=[],shade=new T.Color(),base=new T.Color(d.i===1?0x470d24:black);
 for(let k=0;k<ribs.length-1;k++){
 const offset=positions.length/3,N=small?5:12;
 for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){
 const u=i/N,v=j/N, a=ribs[k].getPoint(u).lerp(ribs[k+1].getPoint(u),v);
 a.lerp(new V(...wrist),.238*sin(PI*v)*u**4);
 a.z+=.098*sin(v*PI)*sin(u*PI);
 positions.push(...a.toArray());
 shade.copy(base).lerp(new T.Color(color),(.08+.31*sin(v*PI))*u+.08*sin(u*17+k)**2);
 colors.push(...shade.toArray());
 const m=offset+i*(N+1)+j;
 if(i*j)index.push(m-N-2,m-N-1,m,m-N-2,m,m-1);
 }
 }
 const geo=new T.BufferGeometry();geo.setIndex(index);
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
 const web=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.56,metalness:.31,emissive:color,emissiveIntensity:.047}));
 web.castShadow=true;wing.add(web);
 strand(wing,black,[[0,0,0],[.53*s,.27,-.21],wrist,[1.41*s,1.83,-.37]],.112);
 strand(wing,d.metal,[[0,0,.048],[.53*s,.3,-.14],wrist,[.98*s,1.62,-.42]],.052);
 part(wing,'s',color,...wrist,.117,.22,.14,0,0,true);
 batchRigid(wing)
 }
 return (t,spread=0)=>{
 for(const [joint,s] of pivots){
 joint.rotation.y=s*(.31+.19*sin(t*2.3)-.38*spread);
 joint.rotation.z=s*(-.13+.12*cos(2.3*t)+spread*.26)
 }
 }
}
function lion(g,d,kit){
 const {part,strand}=kit;
 for(let j=0;j<24;j++){
 const a=j*tau/24, r=.46+.073*cos(j*5);
 strand(g,j%3?black:0x48305e,[[.23*sin(a),.24*cos(a),-.04],[r*sin(a),r*cos(a),-.065],[(r+.14)*sin(a+.18),(.12+r)*cos(a+.18)-.1,-.2]],.131)
 }
 part(g,'o',0x3c2d4e,0,0,0,.34,.33,.32);
 for(const s of [-1,1]){
 part(g,'o',black,s*.27,.21,-.02,.118,.132,.065);
 part(g,'o',0x685077,s*.106,-.105,.276,.143,.099,.117);
 part(g,'s',d.light,s*.132,.043,.3,.085,.036,.031,.32*s,0,true);
 part(g,'c',0xffe7c3,s*.112,-.23,.339,.029,.172,.03,PI);
 part(g,'s',silver,s*.15,.114,.279,.157,.052,.043,.35*s);
 }
 part(g,'s',black,0,-.044,.386,.117,.091,.033);
 part(g,'o',black,0,-.208,.23,.158,.091,.128);
}
function tail(g,d,kit,short=false){
 const {part,strand}=kit, {light:L,i,metal:M}=d;
 const tail=group(g,0,1,-.13);
 if(i===0){
 const path=strand(tail,0x4f2869,[[0,.17,0],[.07,-.32,.18],[-.28,-.75,.38],[-1.05,-.8,0],[-.78,-.8,-.93],[.78,-.82,-.98],[.96,-.86,.43],[-.32,-.91,.95],[-1.22,-.39,.51],[-1.34,.19,.14]],.25,.035);
 for(let n=0;n<(short?20:65);n++){
 const u=n/(short?20:65),r=.252-.217*u**1.5,v=path.getPointAt(u);
 const ring=part(tail,'o',n%6?0x754098:M,...v.toArray(),r,.045,r);
 ring.quaternion.setFromUnitVectors(new V(0,1,0),path.getTangentAt(u));
 }
 part(tail,'o',black,-1.34,.19,.14,.104,.077,.18);
 for(const s of [-1,1])part(tail,'s',L,-1.34+.06*s,.208,.263,.018,.026,.024,0,0,true)
 }else if(i===2){
 const arc=new T.CatmullRomCurve3([[0,0,0],[.93,-.4,-.68],[1.35,.6,-.66],[1.19,1.77,-.12],[.82,1.93,.28],[.69,1.59,.47]].map(p=>new V(...p)));
 for(let j=0;j<16;j++){
 const t=j/16,r=.166-.065*t,v=arc.getPointAt(t),q=arc.getTangentAt(t);
 const shell=part(tail,'o',j%2?0x364921:black,...v.toArray(),r,.21,r);
 shell.quaternion.setFromUnitVectors(new V(0,1,0),q);
 part(tail,'s',L,v.x+r*.77,v.y,v.z+r*.62,.045,.067,.04,.25,0,true);
 }
 strand(tail,L,[[.78,1.8,.36],[.69,1.59,.47],[.77,1.28,.56]],.09,.001,true)
 }else if(i===3||i===4){
 for(const s of i===4?[-1,0,1]:[0]){
 const a=s||1;
 strand(tail,s===0?d.hair:d.stone,[[0,.1,0],[.48*a,-.58,-.58],[a*(.9+.29*s),-.15,-.62],[a*(.86+.32*s),.5+.2*s,-.27],[a*(.61+.21*s),.47,.03]],i===4?.19:.071,.028);
 }
 }
 batchRigid(tail);
 return (t,power)=>{tail.rotation.y=.14*sin(t*2);if(i===2)tail.rotation.x=.3*power+.075*cos(t*1.53)}
}
export function sovereign(d){
 const {i,light:L,metal:M}=d;
 const rig=buildDetailedAnimeCharacter({isHero:true,isFemale:i!==1&&i!==5,hairColor:d.hair,
 eyeColor:'#'+L.toString(16).padStart(6,'0'),skinTone:i===3?'#efe0ef':i===5?'#412e57':'#e0bfb9',
 primaryColor:[0x4d226a,0x340e24,0x263618,0x494259,0x662315,0x251337][i], accentColor:0x140d20,capeColor:d.stone,
 trimColor:M,elementHexStr:L,silhouette:['coat','armor_plate','armor_plate','petal_dress','haori','royal_regalia'][i],
 shoulder:i===4?'flame_collar':i===3?'royal_cape':'pauldron',headgear:i===4?'sun_crown':i===3?'pearl_tiara':'circlet'});
 const {group:body}=rig,g=new T.Group(),kit=parts(),{part,strand}=kit;
 g.add(body);body.name=d.name;
 if(i===0){rig.leftLeg.visible=rig.rightLeg.visible=rig.cape.visible=false}
 const flap=wings(body,d,kit),swish=tail(body,d,kit),jewels=group(body);
 const tentacles=[];
 for(const s of [-1,1]){
 if(i===3||i===4){
 part(jewels,'c',i===3?silver:black,.139*s,2.196,-.01,.094,.288,.084,-s*.32);
 part(jewels,'c',i===3?0x956a8b:M,.139*s,2.185,.023,.074,.204,.062,-s*.32);
 }
 if(i!==3)for(let l=0;l<(i===1?3:2);l++){
 const start=.09+.04*l;
 strand(jewels,l?black:M,[[s*start,2.07,0],[s*(.22+.062*l),2.25,-.02],[s*(.18+l*.09),2.51-.092*l,-.13]],.054);
 }
 for(let j=0;j<3;j++){
 part(jewels,'s',j===1?M:black,s*(.245+j*.034),1.66,.024,.084,.219-j*.017,.073,-s*(.52+.26*j));
 const path=strand(jewels,M,[[.07*s,1.13,.149],[s*(.29+.035*j),.88-j*.075,.245],[s*.37,1.27,-.091]],.0058,.005);
 const a=path.getPoint(.47);
 part(jewels,'s',L,...a.toArray(),.025,.056,.028,0,0,true)
 }
 if(i===2){
 const claw=s===1?rig.rightArm:rig.leftArm;
 for(const dir of [-1,1])strand(claw,0x374e19,[[0,-.42,0],[dir*.13,-.71,.04],[dir*.09,-.91,.08],[dir*.025,-1,.075]],.083)
 }
 if(i===4||i===0)for(let l=0;l<4;l++)strand(jewels,l%2?d.hair:d.stone,[[0,2,-.07],[s*.28,1.78,-.24],[s*(.33+.06*l),1.41,-.4],[s*(.48+.06*l),1.11,-.32],[s*(.62+.12*l),1.04+.15*l,0]],.053)
 }
 if(i===5){
 body.getObjectByName('portrait').visible=false;
 body.getObjectByName('hair-and-regalia').visible=false;
 const head=group(jewels,0,2.08,.084);lion(head,d,kit);
 for(let j=0;j<9;j++)part(jewels,'s',j%2?0x413051:M,(j-4)*.079,2.45,.13,.073,.24-.026*Math.abs(j-4),.09,-(j-4)*.14);
 for(let l=0;l<6;l++)for(let j=-2;j<=2;j++)part(jewels,'s',(j+l)%2?0x382c44:0x534365,j*.104+.024*(l%2),1.58-l*.096,.22-.011*j*j,.078,.123,.075,(j*.14));
 for(const s of [-1,1]){
   const arm=s===1?rig.rightArm:rig.leftArm;
   for(let j=0;j<5;j++)part(arm,'s',j%2?black:0x473b58,0,-.14*j,0,.159,.2,.185,-s*.32);
   for(let j=0;j<4;j++)part(arm,'c',silver,s*.07,-.7,.063*(j-2),.025,.27,.025,PI+s*.16)
 }
 for(let j=0;j<8;j++){
 const s=j%2?1:-1,h=Math.floor(j/2);
 const t=group(body,s*.22,1.04,-.26);tentacles.push(t);
 const path=strand(t,0x312047,[[0,0,0],[s*(.51+h*.15),-.68,-.89+h*.39],[s*(1+h*.26),-.66,-.66+h*.51],[s*(1.31+h*.33),-.29+h*.55,-1.1+h*.63],[s*(1.06+h*.31),-.1+h*.45,-.65+h*.57],[s*(1.22+h*.24),-.34+h*.36,-.42+h*.55]],.163,.019);
 for(let m=0;m<19;m++){
 const u=m/19,a=path.getPointAt(u),r=.153-.135*u**1.5;
 part(t,'o',0x9973ac,a.x,a.y,a.z+r,r*.43,r*.46,r*.29);
 }
 batchRigid(t)
 }
 body.scale.set(1.24,1,1.13)
 }
 batchRigid(jewels);
 const orb=group(body,-.89,1.61,.34);
 part(orb,'o',black,0,0,0,.154,.154,.154);
 for(let j=0;j<3;j++){
 const loop=new T.Mesh(new T.TorusGeometry(.181+.04*j,.011,5,28),new T.MeshBasicMaterial({color:L}));
 loop.rotation.set(j,j*2,0);orb.add(loop)
 }
 const light=new T.PointLight(L,1.45,3);orb.add(light);
 const size=[2.16,2.33,2.18,2,2.14,3.65][i];
 g.scale.setScalar(size);
 return {group:g,rig,flap,animate(t,attack=0,rage=0){
 const pulse=sin(t*2.45);
 body.position.y=.024*pulse+.022+attack*[.24,.94,.06,.36,.22,.3][i];
 body.rotation.x=[-.09,.35,.24,-.08,.13,.26][i]*attack;
 body.rotation.y=[-.19,.18,-.1,.29,-.16,.12][i]+attack*[.45,-.72,.64,-.57,-.34,.2][i];
 rig.leftArm.rotation.z=[-1.23,-.93,-.69,-1.42,-1.12,-.57][i]+attack*.51+pulse*.043;
 rig.leftArm.rotation.x=-.41-attack*1.19;
 rig.rightArm.rotation.x=-.36-attack*[.56,1.86,1.41,.81,2.21,1.3][i];
 rig.rightArm.rotation.z=[.38,.25,1.05,.69,1.27,.6][i]+attack*.84;
 rig.leftLeg.rotation.x=[0,-.16,.13,.27,-.24,.12][i];
 rig.rightLeg.rotation.z=-[0,.19,.22,.035,.13,.24][i];
 orb.rotation.set(t*.96,t*.69,t*1.54);orb.position.y=[1.71,1.54,1.31,1.86,1.53,1.15][i]+.091*pulse+attack*.27;
 orb.position.z=.53+attack*.6;orb.position.x=[-.99,-.83,-.72,-.97,-.89,-.61][i];
 flap(t+attack,attack+rage*.48);swish(t,attack);
 tentacles.forEach((o,j)=>{o.rotation.y=sin(2*t+j)*.27;o.rotation.x=(.13+attack*.77+rage*.19)*sin(t*2.4+j);o.rotation.z=(j%2?1:-1)*rage*.29});
 if(i===5)g.scale.setScalar(size*(1+rage*.19))
 }}
}

// Multi-jointed companions. Identical skeletons can share animation logic
// while claws, mandibles, horns and limb counts change by species.
export function creature(d,variant=0){
 const {i,light:L,metal:M,stone:C}=d,g=new T.Group(),kit=parts(),{part,strand}=kit;
 const body=group(g),moves=[],sides=[-1,1],head=group(body,0,.92,.56);
 const orb=(p,c,x,y,z,w,h,b)=>part(p,'o',c,x,y,z,w,h,b);
 const eye=(p,x,y,z)=>part(p,'s',L,x,y,z,.055,.09,.052,.2,0,true);
 function animate(t,hit=0){
 body.position.y=.045+.036*sin(t*3)+.15*hit;
 body.rotation.y=.06*sin(t*2);
 head.rotation.x=.16*sin(t*2.45)-hit*.6;
 head.rotation.y=.21*cos(t*1.87);
 body.position.z=hit*.74;
 for(const move of moves)move(t,hit)
 }
 const flying=i===1||i===4&&variant===4;
 if(i===0){
 head.position.set(0,0,0);
 const count=variant===1?3:1;
 for(let j=0;j<count;j++){
 const x=j-(count-1)/2,y=1.78-Math.abs(x)*.29;
 const neck=group(body,x*.28,.3,0);moves.push((t,h)=>{neck.rotation.z=sin(t*1.52+j)*.12;neck.rotation.x=h*.63});
 strand(neck,C,[[0,0,0],[.4*x,.41,-.35],[.59*x,y*.8,-.52],[.59*x,y,0]],.23,.14);
 orb(neck,black,.59*x,y,.14,.25,.16,.39);
 for(const s of sides){
 eye(neck,.59*x+s*.151,y+.059,.39);
 part(neck,'c',M,.59*x+s*.111,y-.13,.38,.034,.18,.035,PI);
 if(variant)part(neck,'c',L,.59*x+s*.13,y+.155,-.07,.054,.29,.05,-s*.4)
 }
 batchRigid(neck)
 }
 strand(body,C,[[0,.39,0],[.83,.21,-.61],[.87,.21,.5],[-.4,.14,.72],[-.91,.15,-.09],[-.64,.29,-1.27]],.26);
 if(variant===2)moves.push(wings(body,d,kit,.71,true))
 }else if(flying){
 orb(body,C,0,.77,0,.26,.55,.3);head.position.set(0,1.19,.16);
 orb(head,black,0,0,0,.26,.28,.25);
 for(const s of sides){
 eye(head,s*.113,0,.22);
 part(head,'c',M,s*.16,.26,0,.105,.33,.081,-s*.43);
 part(body,'c',C,s*.12,.34,0,.08,.51,.06,PI);
 }
 part(head,'c',i===4?M:L,0,-.09,.29,.092,.37,.09,i===4?0:PI,i===4?PI/2:0);
 const wingsRoot=group(body,0,-.53,0),fly=wings(wingsRoot,d,kit,.63+variant*.14,true);
 moves.push((t,h)=>{body.position.y+=.58+.24*sin(t*4);fly(t*4,h)})
 }else if(i===2&&variant===2){
 strand(body,0x485826,[[0,0,0],[.21,.79,-.27],[0,1.61,0]],.176,.065);
 head.position.set(0,1.54,0);
 for(let j=0;j<9;j++){
 const a=tau*j/9;
 part(head,'s',j%2?0x963864:C,.41*sin(a),.41*cos(a),.16,.23,.54,.18,-a);
 part(head,'c',M,.27*sin(a),.27*cos(a),.36,.05,.26,.05,PI-a)
 }
 orb(head,black,0,0,.09,.35,.34,.21);
 for(const s of sides)eye(head,s*.125,.05,.3)
 }else if(i===5&&variant===2||i===3&&variant===2){
 orb(body,C,0,1,0,.71,.77,.64);for(const s of sides)eye(head,.26*s,.1,.036);
 for(let j=0;j<8;j++){
 const limb=group(body,0,.68,0);limb.rotation.y=tau*j/8;
 strand(limb,i===5?0x39204c:silver,[[0,0,0],[.61,-.36,0],[1,-.48,0],[1.33,-.16,0],[1.28,.18,.1]],.18);
 moves.push((t,h)=>limb.rotation.z=h*.63+.2*sin(t*3+j))
 }
 }else if(i===2){
 orb(body,C,0,.44,-.23,.56,.38,.71);head.position.set(0,.4,.43);
 orb(head,black,0,0,0,.38,.29,.37);
 for(const s of sides){
 for(let j=0;j<3;j++)eye(head,s*(.075+j*.084),.09,.34-.04*j);
 for(let j=0;j<4;j++){
 const p=group(body,s*.32,.42,.27-j*.24);
 strand(p,black,[[0,0,0],[s*.63,.34,.15-j*.09],[s*.87,-.42,.36-j*.22]],.081);
 moves.push(t=>p.rotation.x=.32*sin(t*6+j*PI+s))
 }
 if(variant===1)for(const u of sides)strand(head,C,[[s*.32,0,0],[s*.7,.22,.37],[s*(.74+u*.17),.21,.78],[s*.71,.18,1.12]],.16)
 }
 if(variant===1){
 const tailRoot=group(body,0,-.47,-.61);
 moves.push(tail(tailRoot,d,kit))
 }
 }else{
 const croc=i===5&&variant===0,dragon=i===4&&variant===2,mane=(i===4||i===5)&&variant===1;
 const y=croc?.38:.72;
 orb(body,C,0,y,0,.36,.35,croc?1:.75);head.position.set(0,y+.24,.6);
 if(mane){lion(head,d,kit);head.scale.setScalar(1.33)}
 else{
 orb(head,i===3?silver:C,0,0,0,.36,.32,.3);
 orb(head,black,0,-.08,croc?.41:.21,.22,.13,croc?.62:.18);
 for(const s of sides){
 eye(head,s*.159,.035,.26);
 part(head,'c',M,s*.21,.28,.024,.133,croc?.13:.36,.121,-s*.28);
 if(croc)for(let j=0;j<6;j++)part(head,'c',M,s*.16,-.14,.21+.13*j,.038,.18,.03,PI)
 }
 }
 for(const s of sides)for(const a of sides){
 const leg=group(body,s*.21,y,a*.43);
 strand(leg,C,[[0,0,0],[s*.12,-y*.5,-.13*a],[s*.12,-y+.06,.04]],.124,.081);
 orb(leg,black,s*.12,.06-y,.13,.123,.1,.187);
 moves.push((t,h)=>leg.rotation.x=(.35+h*.29)*sin(t*6)*s*a)
 }
 for(let j=0;j<10;j++)part(body,'s',i===4&&variant===3?black:M,0,y+.27,.59-.14*j,.33,croc||dragon?.23:.1,.075);
 for(const s of i===3&&variant===1?sides:[1]){
 const tip=group(body,0,y,-.42);
 strand(tip,C,[[0,0,0],[s*.14,-.21,-.58],[.44*s,croc?-.24:.49,-.93],[s*.5,croc?-.21:.86,-.72]],croc?.28:.1);
 moves.push(t=>tip.rotation.y=sin(t*3)*.51)
 }
 if(dragon){const base=group(body,0,-.69,0);moves.push(wings(base,d,kit,.89,true))}
 if(i===3){
 body.traverse(o=>{if(o.isMesh&&!o.material.isMeshBasicMaterial){o.material.transparent=true;o.material.opacity=.68}});
 moves.push(t=>body.position.y+=.21+.13*sin(t*2))
 }
 }
 batchRigid(head);
 return {group:g,animate};
}

export function citizen(d,role,template){
 const worker=['smith','guard','soldier'].includes(role), {i,light:L}=d;
 const rig=template?copyResident(template):buildDetailedAnimeCharacter({isHero:false,isFemale:!worker,
 hairColor:d.hair,eyeColor:'#'+L.toString(16).padStart(6,'0'),primaryColor:worker?black:d.stone,accentColor:d.stone,trimColor:worker?d.metal:L,shoulder:worker?'pauldron':'royal_cape',silhouette:worker?'armor_plate':'petal_dress'});
 const g=rig.group, kit=parts(),{part,strand}=kit;
 let flap,swish;
 if(i===1||role==='pilot')flap=wings(g,d,kit,.58,true);
 if(i===0||i===2||i===3||i===4)swish=tail(g,d,kit,true);
 if(i===0)rig.leftLeg.visible=rig.rightLeg.visible=false;
 if(i===3||i===4||i===5)for(const s of [-1,1])part(g,'c',d.metal,.13*s,2.18,0,.087,.25,.091,-s*.33);
 if(i===5)for(let j=-1;j<=1;j++)strand(g,black,[[.08*j,1.89,.18],[.11*j,1.7,.19],[.16*j,1.51,.34]],.053);
 if(worker){
 const length=role==='smith'?.54:1.46;
 strand(rig.rightArm,d.metal,[[0,-.66,-.29],[0,-.66,0],[0,-.66,length]],.037,.028);
 part(rig.rightArm,'s',L,0,-.66,length,.089,.19,.09,0,1.57,true)
 }
 if(role==='porter'||role==='cook')part(rig.leftArm,'o',d.metal,0,-.64,0,.27,.25,.28);
 return {group:g,animate(t,pace=0,work=0){
 const swing=sin(7*t)*.48*pace;
 rig.leftLeg.rotation.x=swing;rig.rightLeg.rotation.x=-swing;
 rig.rightArm.rotation.x=swing-(worker?1:.21)-work*(.43+.56*cos(6*t));
 rig.leftArm.rotation.x=-swing-(role==='porter'||role==='cook'?1.16:.25)-work*.25;
 rig.leftArm.rotation.z=-.11-.18*sin(2*t);
 flap?.(t*2);swish?.(t,0)
 }}
}
