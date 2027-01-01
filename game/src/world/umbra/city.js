import * as T from 'three';
import { wards } from './terrain.js';
const {sin,cos,PI}=Math;
const ink=0x171421, edge=0x382c47;
export function placard(root,pos,text,color,yaw){
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=112;
 const pen=canvas.getContext('2d');
 pen.fillStyle='#120e20';pen.fillRect(0,0,768,112);
 pen.strokeStyle='#'+color.toString(16).padStart(6,'0');pen.lineWidth=6;pen.strokeRect(4,4,760,104);
 pen.fillStyle='#fff1d7';pen.font='bold 50px "Segoe UI"';pen.textAlign='center';pen.fillText(text,384,72,730);
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 const sign=new T.Mesh(new T.PlaneGeometry(10,1.46),new T.MeshBasicMaterial({map,side:T.DoubleSide}));
 sign.position.copy(pos);sign.rotation.y=yaw;root.add(sign);return sign
}
export function crown(f,x,y,z,w,light){
 const {add,beam}=f;
 for(let j=0;j<6;j++){
 const end=[x+(j-2.5)*w*.41,y+w*(1.45-.18*Math.abs(2.5-j)),z-.36];
 beam([x,y,z-.36],end,w*.024,light,'glow');add('gem','glow',light,...end,w*.058,w*.12,w*.05)
 }
 add('gem','glow',0xb056ff,x,y+.36*w,z,w*.29,w*.45,w*.18);
 for(let j=-2;j<=2;j++){
 add('cone','metal',ink,x+j*.28*w,y+w*.36,z-.13,.183*w,w*(1.1-.16*Math.abs(j)),.13*w,-j*.22)
 }
 add('block','metal',0xe4bc83,x,y,z,w*1.35,.09*w,.23*w);
}
export const services=['Nhà dân','Chợ','Quán ăn','Xưởng','Đền','Đồn vệ binh','Hội quán','Điện'];
export function buildWard(k,d){
 const {point:P,yaw,light:L,stone:C,metal:G,i}=d, {root,physics:p,batch,transit:n}=k;
 const f=batch.frame(...d.center.toArray(),yaw),{add,beam}=f;
 const sign=(x,z,y,text)=>placard(root,P(x,z,y),text,L,yaw);
 const solid=(x,z,r,h=18)=>{const a=P(x,z);p.addCylinder(a.x,a.z,r,d.y-5,d.y+h)};
 const item=(x,z,label,what,params={},radius=3.7)=>k.use(P(x,z),label,d,what,params,radius);
 const stop=(x,z,label)=>k.stop(P(x,z),label,d);
 const wall=(x,y,z,w,h,depth,color=ink)=>add('block','stone',color,x,y,z,w,h,depth);
 const gem=(x,y,z,s)=>add('shard','glow',L,x,y,z,s,s*3.5,s);
 const halo=(x,y,z,r)=>add('ring','glow',L,x,y,z,r,r,r*.24,0,PI/2);
 function arch(x,z,w,h){
 for(const s of [-1,1]){
 add('column','stone',ink,x+w*s,h*.31,z,w*.21,h*.7,w*.21);
 beam([x+w*s,h*.6,z],[x,h,z],w*.17,G,'metal');
 beam([x+w*s*.86,h*.58,z+.23],[x,h*.94,z+.23],.1,L,'glow');
 gem(x+w*s,h*.69,z,w*.15)
 }
 add('gem','glow',L,x,h-.6,z,w*.18,w*.31,.32);
 }
 function tower(x,z,r,h,spire=true){
 add('column','stone',C,x,h*.46,z,r,h*.94,r);
 for(let m=0;m<4;m++){
 const a=h*(.13+.246*m);
 add('plate','metal',m===3?G:ink,x,a,z,r*1.12,.66,r*1.12);
 for(let j=0;j<9;j++){
 const t=2*PI*j/9,b=x+sin(t)*r*.95,c=z+cos(t)*r*.95;
 add('block','stone',ink,b,a-h*.078,c,r*.29,h*.108,1,0,0,t);
 add('gem','glow',L,b+.56*sin(t),a-h*.078,c+.56*cos(t),r*.08,h*.043,.1,0,0,t);
 }
 }
 if(spire){
 add('cone','metal',ink,x,h*1.13,z,r*1.24,h*.46,r*1.24);
 for(let j=0;j<6;j++){
 const t=PI*j/3;
 beam([x+sin(t)*r*1.23,h*.91,z+cos(t)*r*1.23],[x,h*1.357,z],r*.036,G,'metal')
 }
 gem(x,h*1.35,z,r*.13)
 }
 solid(x,z,r*1.05,h*1.25);
 }
 function coil(x,z,r,h,turns){
 let last;
 for(let j=0;j<=52;j++){
 const t=j/52,a=t*turns*2*PI,pt=[x+r*cos(a),t*h,z+r*sin(a)];
 if(last)beam(last,pt,r*.235, j%5?ink:G,'metal');
 if(j%2===0)add('orb','glow',L,pt[0]+cos(a)*r*.21,pt[1],pt[2]+sin(a)*r*.21,r*.05,r*.065,r*.05);
 last=pt;
 }
 add('orb','metal',C,...last,r*.38,r*.26,r*.52);
 for(const s of [-1,1])add('gem','glow',L,last[0]+s*.2*r,h+r*.11,last[2]+.38*r,r*.06,r*.11,r*.077);
 }
 // Each street has a continuous passage along both axes.
 wall(0,-.44,40,17,.98,272,0x51425f);
 wall(0,-.46,26,236,1,12,0x53435d);
 for(const x of [-42,42,-90,90])wall(x,-.45,26,8,1,159,0x483b57);
 for(const z of [-38,78,113])wall(0,-.45,z,206,1,8,0x43364d);
 for(const z of [-48,26,112]){
 add('plate','stone',0x564565,0,-.18,z,z===-48?30:19,.55,z===-48?30:19);
 for(const r of [8,16])halo(0,.14,z,r);
 for(let m=0;m<12;m++){
 const a=PI*m/6;
 add('gem','metal',G,12*cos(a),.13,z+12*sin(a),2.3,.06,.7,0,0,-a)
 }
 }
 for(let j=0;j<24;j++)for(const s of [-1,1]){
 const z=-71+j*9;
 if(Math.abs(z+48)<24||Math.abs(z)<12||Math.abs(z-26)<15||Math.abs(z-109)<16)continue;
 add('column','metal',ink,9*s,1.6,z,.3,3.2,.3);
 gem(9*s,3.2,z,.37);
 }
 // Fortified approach and a two-way gate to the next outer ward.
 arch(0,139,10,19);sign(0,140,9,d.land);
 for(const s of [-1,1]){
 tower(18*s,139,6.8,24+i*2);
 wall(42*s,4,139,37,8,4);
 for(let j=0;j<7;j++){wall(s*(25+j*5),8.4,139,3,2,4);solid(s*(25+j*5),139,2.53,9)}
 }
 if(i===5)crown(f,0,19,139,8,L);
 else{
 add('ring','glow',L,13,3.5,122,3.3,3.3,2.6);
 halo(13,.12,122,3); item(13,122,'Qua cổng • '+wards[(i+1)%5].land,'portalGate',{to:(i+1)%5});
 sign(13,122,8,'Cổng · '+wards[(i+1)%5].land);
 }
 stop(0,130,d.land);
 stop(0,37,d.market);
 // Round houses with variant roofs, residences, public services, and walk-in doors.
 function house(x,z,type,j=0){
 const r=type===0?5.6:7.7,h=(type===5?18:type===4?14:7.6)+j%3*1.7;
 const label=[['Nhà thợ','Nhà vòm','Nhà vườn'][j%3],d.market,'Quán '+d.dish,'Xưởng · '+d.craft,'Đền ma tinh','Đồn vệ binh','Hội quán'][type];
 add('column','stone',C,x,h/2,z,r,h,r);
 solid(x,z,r,h+7);
 for(const y of [1,h*.6,h])add('plate','metal',y===h?G:ink,x,y,z,r*1.09,.38,r*1.09);
 for(let l=0;l<8;l++){
 const a=l*PI/4,u=x+r*.95*sin(a),v=z+r*.95*cos(a);
 if(l)add('gem','glow',L,u,h*.46,v,.59,1.8,.4,0,0,a)
 add('column','metal',ink,u,h*.5,v,.33,h,.33);
 }
 if(type===3){
 add('dome','jewel',L,x,h,z,r,h*.7,r);
 for(let m=0;m<7;m++)add('arch','metal',ink,x,h,z,r,h*.72,2,0,0,m*PI/7)
 }else if(type===5){
 for(let m=0;m<10;m++)wall(x+r*.89*sin(m*PI/5),h+1,z+r*.89*cos(m*PI/5),2.3,2.2,2.3);
 }else{
 const roof=type===4?14:4+(j+i)%4;
 add((i===2||j%3===1)?'dome':'cone','metal',ink,x,h+((i===2||j%3===1)?0:roof/2),z,r*1.18,roof,r*1.18);
 gem(x,h+roof,z,.55)
 }
 arch(x,z+r,1.78,4.9);
 wall(x,1.68,z+r,3,3.36,.47,0x291825);
 const door=item(x,z+r+1.25,'Vào '+label,'door',{kind:type,title:label,variant:j});
 if(type!==0)sign(x,z+r+.47,5.8,label);
 if(type===0&&!j)k.housing.push({pos:P(x,z+r+3),yaw,label});
 return door
 }
 for(const s of [-1,1]){
 for(let j=0;j<6;j++)house(s*(j%2?109:72),-16+Math.floor(j/2)*48,0,j);
 house(s*25,51,s<0?1:2);
 house(s*59,51,s<0?3:6);
 house(s*27,-9,s<0?4:5);
 }
 for(const s of [-1,1]){
 const x=s*24;
 for(const u of [-1,1])add('column','metal',G,x+3.3*u,2.1,21,.13,4.2,.13);
 for(let j=-4;j<=4;j++)add('block',j%2?'metal':'stone',j%2?G:C,x+.82*j,4.21,21,.84,.15,5,0,.16);
 wall(x,.69,21,6.6,1.39,2.1);
 for(let j=-3;j<=3;j++)add(s===1?'orb':'gem',s===1?'light':'jewel',L,x+.81*j,1.59,21,.32,s===1?.24:.56,.32);
 solid(x,21,1.16,1.45);
 item(x,23,s===1?'Dùng '+d.dish:d.market+' · Mua bán',s===1?'meal':'shop')
 }
 stop(-42,73,'Phường thợ · '+d.name);
 // Five trial sites, the final seal is kept in the palace.
 const q=k.objectives[i];
 q.push(item(-6,100,'Gặp '+d.witness,'witness'));
 q.push(item(-123,-65,'Khám phá · '+d.cavern,'relic'));
 q.push(item(91,-58,'Thử thách · '+d.species[0],'fight',{rank:0},7));
 q.push(item(-77,-60,'Thủ lĩnh · '+d.species[1],'fight',{rank:1},8));
 q.push(item(0,-58,'Diện kiến '+d.name,'fight',{rank:2},10));
 q.push(item(0,-85,'Vào '+d.palace,'door',{kind:7,title:d.palace},6));
 stop(0,-40,d.palace);
 stop(-120,-32,d.cavern);
 // Deep cave, illuminated ribs and staggered openings.
 for(let j=0;j<10;j++){
 const z=-41-j*4.5;
 add('arch','stone',j%3?ink:C,-123,2,z,10,14,27);
 for(const s of [-1,1]){
 add('rock','stone',C,-123+s*12,3,z,4.7,10+6*cos(j*.6),5);
 solid(-123+s*12,z,3.6);
 if(j%2===0)gem(-123+7*s,0,z,.69);
 }
 if(i===0&&j%2===1&&j<5){
 const x=-123+(j===1?4:-4);
 wall(x,2,z,11,4,1);
 for(let l=-4;l<=4;l+=2)solid(x+l,z,1,4);
 }
 }
 add('rock','stone',C,-123,3,-87,14,14,5);solid(-123,-87,6);
 sign(-123,-40,7,d.cavern);halo(-123,.15,-65,3);gem(-123,1,-65,.61);
 for(const x of [91,-77]){halo(x,.11,x>0?-58:-60,13);halo(x,.11,x>0?-58:-60,16)}
 for(let m=0;m<5;m++){
 const x=46+4*m,z=95+4*sin(m*4);
 add('plate','stone',ink,x,.23,z,2.1,.47,2.1);
 for(let j=0;j<7;j++)add('leaf','green',L,x+sin(j),.65,z+cos(j),.47,1+.45*cos(j),.4,j);
 }
 item(54,96,'Thu hoạch · '+d.plant,'gather',{},9);
 item(43,102,'Nhận việc · Vườn đêm','errand');
 item(-56,63,d.craft,'craft');
 item(56,63,d.festival,'festival');

 // Skyline and the species-specific anatomy of each keep.
 const high=i===5?128:i===1?96:62;
 wall(0,17,-111,62,34,42,C);solid(0,-113,25,34);
 for(const s of [-1,1]){
 tower(s*29,-99,9.8,high*.59);
 tower(s*50,-121,8.2,high*.76);
 tower(s*79,-112,6.7,high*.47);
 for(let l=0;l<4;l++){
 const x=s*(7+l*5);
 wall(x,14,-89,1.7,28,3);
 add('gem','glow',L,x,17,-87,1,8,.32);
 }
 for(let l=0;l<8;l++){
 const x=s*(31+l*6);
 beam([x,2,-111],[x,38-l*1.6,-111],1.42,ink);
 }
 }
 arch(0,-88,5.7,16);sign(0,-86,7,d.palace);
 tower(0,-119,17,high);
 for(let j=0;j<6;j++)tower((j-2.5)*13,-142,5.4,high*(.48+.22*sin(j*.66)));
 if(i===0){
 coil(0,-119,21,77,2.45);
 for(const s of [-1,1])coil(50*s,-121,10,47,1.5);
 for(let j=0;j<32;j++){
 const a=j*PI/16;add('leaf','green',0xc473fb,48+sin(a)*13,.81,-18+cos(a)*8,.97,.98,.72,a);
 }
 }else if(i===1){
 for(const s of [-1,1]){
 const x=141*s;
 add('rock','stone',C,x,28,19,24,17,28);add('plate','metal',ink,x,43,19,24,2,24);
 for(let j=-1;j<=1;j++)add('cone','stone',ink,x+j*9,18,16,7,42,6,PI);
 for(let j=-1;j<=1;j++){
 add('column','stone',C,x+j*10,60,9,5,33,5);add('cone','metal',ink,x+j*10,90,9,6,28,6);
 gem(x+j*10,104,9,.85);
 }
 const start=P(94*s,26),end=P(x,26,44);
 p.addDeck(start.toArray(),end.toArray(),8);
 add('block','stone',C,117.5*s,21.6,26,65,1.2,8,s*Math.atan2(44,47));
 for(const side of [-1,1])beam([94*s,2,26+4*side],[x,46,26+4*side],.23,G);
 for(let z=-9;z<10;z+=2)p.addDeck(P(x-17,22+z,44).toArray(),P(x+17,22+z,44).toArray(),2.2);
 halo(x,44.1,26,6);
 k.stop(P(x,26,44),'Sân đáp '+(s<0?'Tây':'Đông'),d);
 for(let j=0;j<5;j++){
 const from=[0,18,139],to=[s*(13-j*1.6),24-j*2.6,139];
 beam(from,to,1.04,ink);beam(to,[s*(16-j*2.25),19-j*2.8,139],.75,C)
 }
 }
 }else if(i===2){
 for(const s of [-1,1]){
 for(let j=0;j<11;j++){
 const t=j*.25;
 const u=t=>[s*(21+23*sin(t)),39+39*(1-cos(t)),-111];
 beam(u(t),u(t+.25),6-j*.49,ink,'metal');
 add('shard','glow',L,...u(t),.64,3,.66,-.55*s)
 }
 for(let j=0;j<13;j++)beam([0,68,-119],[s*(15+j*2),0,-95-j*2],2.5,C,'stone','trunk');
 }
 }else if(i===3){
 for(let a=0;a<9;a++)for(let b=0;b<6;b++){
 const x=118+a*5,z=49+6*b;
 wall(x,1,z,1.8,2,.53,0x777689);wall(x,2,z,2.55,.31,.55);gem(x,2.38,z,.15);solid(x,z,.87,2.5)
 }
 for(let j=0;j<4;j++){
 const x=65+j*8;
 add('ring','glow',L,x,8,-98,3,7,4);
 add('dome','jewel',L,x,0,-98,3,7,1);
 }
 add('ring','glow',L,0,32,-86,9,9,2);
 for(let j=0;j<12;j++)beam([0,32,-86],[9*sin(j*PI/6),32+9*cos(j*PI/6),-86],.18,G);
 }else if(i===4){
 for(let j=0;j<22;j++){
 const a=(j/21-.5)*PI*1.55,x=91+23*sin(a),z=-58-23*cos(a);
 add('column','stone',C,x,3,z,2.66,6,2.66);
 add('cone','metal',0xf0cda6,x,8,z,1.11,6,1,.2*cos(a));
 solid(x,z,2.6,11)
 }
 for(let j=0;j<7;j++){
 add('arch','stone',0xc69971,0,0,-84+j*4,19-j,25-j,11);
 }
 }else{
 crown(f,0,67,-87,25,L);crown(f,0,22,-87,10,L);
 for(let j=0;j<12;j++){
 const a=j*PI/6,x=133*cos(a),z=133*sin(a);
 if(Math.abs(x)<11||Math.abs(z-26)<11)continue;
 tower(x,z,5.7,51);beam([x,66,z],[0,93,-118],.23,L,'glow')
 }
 }
 // Raised island garden crossing with an open route to the sanctuary.
 if(i!==1){
 add('plate','jewel',i===2?0x5db928:i===3?0xbfc3ed:0x241641,142,.08,7,31,.18,31);
 p.addDeck(P(109,12).toArray(),P(166,12).toArray(),7);
 wall(138,.05,12,58,.36,7,i===2?0x734830:ink);
 for(let l=0;l<14;l++){
 for(const s of [-1,1])add('column','metal',G,110+l*4,.6,12+3.4*s,.17,1.2,.17);
 if(i===2)wall(110+l*4,.22,12,3.8,.1,7,0x985533)
 }
 }
 item(132,36,'Chăm sóc · '+d.species[0],'feed',{},5);
 stop(130,42,'Khu bảo tồn · '+d.name);
 n.source(['crystal','wood','bubble','water','forge','halo'][i],...P(0,24).toArray(),65);
}
