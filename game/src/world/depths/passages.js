import {CylinderGeometry} from 'three';
import {tau} from '../celestialArt.js';
import {routes} from './plans.js';

const sides=[-1,1];
const floor=[0x29334c,0x75462c,0xaed8cf,0x2a2030,0xb2794f];
const shade=[0x536181,0x975f39,0x57999b,0x402837,0x825034];
const width=[16,8,11,10,12];

// Render and collide against the same inclined spans, including diagonal
// bridges. The water and magma stay below the playable islands.
export function passages(ctx,plan){
  const {a,trim,i,physics,metal,lines,rune,c}=ctx;
  const islands=[], spans=[];
  const disc=(x,z,r)=>islands.push([x,z,r]);
  const restrict=i===2||i===3;
  if(restrict){
    const marine=i===2;
    a.disc(floor[i],0,-6,0,24,12,31,marine?64:12);
    disc(0,0,29.7);
    a.disc(shade[i],14,-5.01,-18,12,10,16,marine?32:8);
    disc(14,-18,14.6);
    for(const y of [-.4,-1.4,-2.2])trim.disc(metal,0,y,0,31+y*.6,.25,31+y*.6,marine?64:12);
    for(let j=0;j<(marine?32:12);j++){
      const t=tau*j/(marine?32:12),x=27*Math.sin(t),z=27*Math.cos(t);
      if(marine){
        a.oval(0x9fdad1,x,-2.5,z,4,2.46,8,0,t);
        trim.oval(0xffedce,x,-1.95,z,1.7,1.93,6.7,0,t);
      }else a.disc(j%2?0x251d29:0x36212c,x,-7,z,5,13.9,5,6);
    }
  }

  function span(from,to,w,split=true){
    const [x,y,z]=from,[u,h,v]=to;
    const dx=u-x,dz=v-z,len=Math.hypot(dx,dz),yaw=Math.atan2(dx,dz),pitch=-Math.atan2(h-y,len);
    const at=(t,d=0,lift=0)=>[x+dx*t+dz/len*d,y+(h-y)*t+lift,z+dz*t-dx/len*d];
    const half=w/2;
    // Keep the turns level so adjoining flights do not cut through a landing.
    if(i===4&&y!==h){
      const start=at(half/len),end=at(1-half/len);
      start[1]=y;
      end[1]=h;
      stairs(start,end,w);
      return;
    }
    if(split&&y!==h){
      const pad=Math.min(2.6,len*.2)/len;
      const start=at(pad),end=at(1-pad);
      start[1]=y;
      end[1]=h;
      span(from,start,w,false);
      span(start,end,w,false);
      span(end,to,w,false);
      return;
    }
    const deck={type:'deck',ax:x,az:z,ay:y,by:h,dx,dz,span:len,width:w,
      minX:Math.min(x,u)-half,maxX:Math.max(x,u)+half,minZ:Math.min(z,v)-half,maxZ:Math.max(z,v)+half};
    spans.push(deck);
    if(y||h)physics.mergeLocal({walkSurfaces:[deck]});
    const steps=Math.ceil(len/[4,1.1,2.7,2,1][i]);
    for(let j=0;j<steps;j++){
      const t=(j+.5)/steps;
      const [px,py,pz]=at(t);
      const wide=w+(i===1?.66*Math.sin(j*1.25):0);
      const depth=Math.hypot(len,h-y);
      const thickness=i===4?1.25:.68;
      a.box(j%3===1?shade[i]:floor[i],px,py-thickness/2+.042,pz,wide,thickness,depth/steps-.025,pitch,yaw);
      if(i===4&&py>.3)a.box(0x835035,px,py/2-.27,pz,w-.55,py,len/steps+.03,0,yaw);
      if(i===2)trim.gem(0xffe9c1,px,py+.09,pz,1.53,.075,1.18,pitch,yaw);
      if(i===3&&j%2===0)trim.box(0x866356,px,py+.06,pz,w+.22,.13,.23,pitch,yaw);
      if(i===1)for(const s of sides)trim.disc(0xbd9559,...at(t,s*(half-.6),.11),.11,.08,.11,6);
    }
    if(!y&&!h&&(i!==2||z<=28))return;
    for(const s of sides){
      const d=s*half;
      if(i===1){
        a.curve(0x553728,[at(0,d,-.45),at(.4,d+.36,-.51),at(1,d,-.4)],.53,10);
        trim.curve(0x80a242,[at(0,d,1.14),at(.48,d+.3,.83),at(1,d,1.14)],.14,10);
      }else if(i===2){
        a.curve(0xede2d6,[at(0,d,-.65),at(.5,d+.29,-.75),at(1,d,-.65)],.82,12);
        trim.curve(0xffda95,[at(0,d,1.1),at(.5,d+.35,.55),at(1,d,1.1)],.13,12);
      }else if(i===3){
        a.bar(0x18111b,at(0,d,-.74),at(1,d,-.74),.71,.71,8);
        trim.bar(0xa86b4d,at(0,d,1.05),at(1,d,1.05),.14);
      }else{
        a.bar(0x613d33,at(0,d,-.39),at(1,d,-.39),.68,.68,8);
        trim.bar(metal,at(0,d,.74),at(1,d,.74),.14);
      }
      for(let k=0,n=Math.ceil(len/4);k<n;k++){
        const f=k/n;
        a.bar(i===1?0x59351e:shade[i],at(f,d,-1),at(f,d,1.11),.29,.17,7);
        if(i===2)trim.oval(0xffeee4,...at(f,d,1.11),.37,.48,.37);
        if(i===1)trim.oval(0x8abc4f,...at(f,d,.7),.46,.17,1.13,-.6,yaw+s*.6);
      }
    }
  }

  function stairs([x,y,z],[u,h,v],w){
    const across=u!==x,dx=u-x,dz=v-z,steps=Math.ceil((h-y)/.34);
    const ww=across?Math.abs(dx)/steps:w,dd=across?w:Math.abs(dz)/steps;
    physics.addRamp(Math.min(x,u)-(across?0:w/2),Math.max(x,u)+(across?0:w/2),
      Math.min(z,v)-(across?w/2:0),Math.max(z,v)+(across?w/2:0),across?'x':'z',across?x:z,across?u:v,y,h);
    for(let j=0;j<steps;j++){
      const f=(j+.5)/steps,px=x+dx*f,pz=z+dz*f,top=y+(h-y)*(j+1)/steps;
      a.box(j%3?floor[i]:shade[i],px,top/2,pz,ww,top,dd);
      if(top>1.3)physics.addBoxCenter(px,(top-1.25)/2,pz,ww,top-1.25,dd);
    }
    for(const s of sides){
      const off=s*w/2;
      const low=[x+(across?0:off),y+.51,z+(across?off:0)];
      const high=[u+(across?0:off),h+.51,v+(across?off:0)];
      a.bar(0x643c2b,low,high,.67,.67,8);
      low[1]+=.67;high[1]+=.67;
      trim.bar(metal,low,high,.14);
    }
  }

  // Fill the outside of a bend with a fan of planks and join both railings.
  function bend(from,[x,y,z],to,w){
    const incoming=Math.atan2(x-from[0],z-from[2]);
    const d=Math.atan2(to[0]-x,to[2]-z)-incoming;
    const turn=Math.atan2(Math.sin(d),Math.cos(d));
    if(Math.abs(turn)<.01)return;
    const r=w/2;
    const start=incoming+Math.min(0,turn)-Math.sign(turn)*Math.PI/2;
    const angle=Math.abs(turn);
    a.add(new CylinderGeometry(r,r,.66,12,1,false,start,angle),floor[i],x,y-.298,z);
    if(y===0)return;
    for(const s of sides){
      const pts=[0,.5,1].map(f=>[x+s*r*Math.sin(start+angle*f),y+1.1,z+s*r*Math.cos(start+angle*f)]);
      trim.curve(i===1?0x80a242:metal,pts,.14,6);
    }
    physics.addFloor(x-r,x+r,z-r,z+r,y,.66);
    const landing=physics.walkSurfaces.at(-1);
    landing.getY=(px,pz)=>{
      const dx=px-x,dz=pz-z;
      const theta=(Math.atan2(dx,dz)-start+tau*2)%tau;
      return dx*dx+dz*dz<=r*r&&theta<=angle?y:-Infinity;
    };
    if(restrict)islands.push([x,z,r-.32,start,angle]);
  }

  const paths=routes(plan);
  paths.forEach((route,n)=>{
    // The vaulted metal galleries have their own masonry and stair flights.
    if(i===0&&n)return;
    const w=width[i]+(n===0?2:0);
    for(let j=1;j<route.length;j++){
      const from=route[j-1], to=route[j];
      if(i===2&&!from[1]&&!to[1]){
        if(from[2]>28)span(from,[0,0,Math.max(28,to[2])],w);
      }else if(!restrict||from[1]||to[1])span(from,to,w);
      const [x,y,z]=to;
      if(j===route.length-1)continue;
      if(i===4||i===0){
        a.box(floor[i],x,y/2-.42,z,w,y+.83,w);
        if(y){
          physics.addFloor(x-w/2,x+w/2,z-w/2,z+w/2,y,1);
          physics.addBoxCenter(x,(y-1)/2,z,w,y-1,w);
        }
      }else{
        bend(from,to,route[j+1],w);
        const r=2.55;
        disc(x,z,r);
        a.disc(floor[i],x,y-.45,z,r,.91,r,i===3?6:18);
        if(y){
          physics.addFloor(x-r,x+r,z-r,z+r,y,.8);
          const landing=physics.walkSurfaces.at(-1);
          landing.getY=(px,pz)=>(px-x)**2+(pz-z)**2<=r*r?y:-Infinity;
        }
      }
    }
    const path=n?route:[...route].reverse();
    const inset=width[i]*.33;
    for(const s of sides){
      const rail=[[0,3.6,0],[0,.19,7]];
      for(let j=0;j<path.length;j++){
        const [x,y,z]=path[j];
        const [ax,,az]=path[Math.max(0,j-1)],[bx,,bz]=path[Math.min(path.length-1,j+1)];
        const d=s*inset/Math.hypot(bx-ax,bz-az);
        rail.push([x+(bz-az)*d,y+.19,z-(bx-ax)*d]);
      }
      lines.line(rail,.1,0,60);
    }
  });

  const [ex,ey,ez]=plan.entry[0];
  disc(ex,ez,7);
  a.disc(floor[i],ex,ey-.68,ez,7,1.32,7.3,12);
  if(ey)physics.addFloor(ex-6,ex+6,ez-4,ez+4,ey,1.2);
  // A distinct open threshold frames each approach without masking the gem.
  for(const s of sides){
    const x=ex+s*6.25;
    if(i===0){
      a.disc(shade[i],x,ey+5,ez,1.1,10,.63,12);
      trim.gem(c,x,ey+11,ez,.79,2.2,.79);
    }else if(i===1){
      a.curve(0x5b3824,[[x,0,ez],[x+s,ey+7,ez],[x,ey+12,ez],[ex,ey+15,ez+2]],1.09);
      for(let j=0;j<6;j++)trim.oval(0x76a83b,x+s*Math.sin(j),ey+6+j,ez,1.9,.26,.97,0,j,.53*s);
    }else if(i===2){
      trim.curve(0xf6cdb7,[[x,-2,ez],[x+s,6,ez],[x+s*3,10,ez],[x,14,ez]],.59);
      for(let k=0;k<4;k++)trim.oval(0xffefce,x+s*(k+1),2+k*2,ez,.65,.81,.65);
    }else if(i===3){
      a.disc(0x332031,x,ey,ez,1.71,13,1.1,6);
      trim.gem(c,x,ey+6,ez,.91,3,.91);
    }else{
      a.box(0x714934,x,6,ez,2.9,12,4);
      for(const y of [2,9,11])trim.box(metal,x,y,ez,3.2,.3,4.12);
    }
    physics.addCylinder(x,ez,.94,ey,ey+11);
  }
  if(i===0)trim.ring(metal,ex,ey+9,ez,6.25,.31,0,0,0,Math.PI);
  if(i===4)a.box(0x573628,ex,13,ez,19,3,5);
  rune(ex,ey+.12,ez,4,24);

  if(i!==0)for(const route of [plan.relay,plan.summon]){
    const [x,y,z]=route.at(-1);
    const n=[0,15,36,6,4][i];
    disc(x,z,8.6);
    if(i===4){
      for(let j=0;j<4;j++)a.box(j%2?shade[i]:floor[i],x,(j+.5)*y/4,z,23-j*1.5,y/4,23-j*1.5);
      physics.addBoxCenter(x,y/2-1,z,18,y,18);
    }else{
      a.disc(shade[i],x,(y-12)*.5,z,i===2?3:6,y+11.94,9.88,n);
      trim.disc(metal,x,y-.66,z,9.78,.3,10,n);
      if(i===1)for(let k=0;k<12;k++){
        const t=tau*k/12,dx=Math.sin(t),dz=Math.cos(t);
        a.curve(0x5d3925,[[x+dx*12,-1,z+dz*12],[x+dx*6,y*.6,z+dz*6],[x+dx*8,y-.64,z+dz*8]],1.36);
      }
    }
    physics.addFloor(x-8.8,x+8.8,z-8.8,z+8.8,y,1.2);
    const [px,,pz]=route.at(-2),angle=Math.atan2(x-px,z-pz);
    for(let k=-5;k<=5;k++){
      const t=angle+k*.32,u=x+8.5*Math.sin(t),v=z+8.5*Math.cos(t);
      const h=2.6+(5-Math.abs(k))*(i===1?1.4:2);
      if(i===1){
        a.curve(0x51351e,[[u,y,v],[u+1,y+h*.55,v],[u,y+h,v+1]],.41);
        a.oval(0x549042,u,y+h,v,2.89,1.24,3.7,0,t);
      }else if(i===2){
        trim.curve(0xc6f5f3,[[u,y,v],[u,y+4,v],[x,y+14,z]],.28);
        trim.oval(0xffdcaa,u,y+4,v,.54,.78,.54);
      }else if(i===3)a.disc(0x312033,u,y+h*.47,v,1.23,h,1.21,6);
      else a.box(0x6e4933,u,y+h/2,v,2.45,h,2.4,0,t);
      physics.addCylinder(u,v,.71,y,y+h);
    }
    a.disc(shade[i],x,y+.85,z,3.4,1.7,2.53,i===4?8:n);
    physics.addCylinder(x,z,3.1,y,y+7);
    rune(x,y+.17,z,4.6,24);
    trim.gem(c,x,y+3.9,z,1.1,2.43,1.1);
    lines.line([[x,y+.13,z+4],[x,y+.13,z+3],[x,y+2,z],[x,y+4,z]],.15);
  }
  if(!restrict)return;
  return (x,z,y)=>{
    // Nothing is walkable below a bridge. Do not let side entry bypass
    // the incline and leave the actor standing beneath the planks.
    if(physics.getSupportHeight(x,z,Infinity,0)>y+.72)return false;
    return islands.some(([u,v,r,start,angle])=>{
      if((x-u)**2+(z-v)**2>=r*r)return false;
      return start===undefined||(Math.atan2(x-u,z-v)-start+tau*2)%tau<=angle;
    })||spans.some(d=>{
      const dx=x-d.ax,dz=z-d.az;
      const along=(dx*d.dx+dz*d.dz)/d.span;
      return along>=-.1&&along<=d.span+.1&&Math.abs(dx*d.dz-dz*d.dx)<(d.width/2-.32)*d.span;
    });
  };
}
