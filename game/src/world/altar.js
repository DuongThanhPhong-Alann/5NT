import { HeartNetwork } from './depths/energy.js';
// The same sector convention is used by the dome shader and by combat.
// Looking down the north axis (-Z) the first stone is Metal, then clockwise.
export const centerZ = -264;
export const elements = ['Kim', 'Mộc', 'Thủy', 'Hỏa', 'Thổ'];
export const palette = [0xffce36, 0x21ed8a, 0x268bff, 0xff4924, 0xd98b32];
export const vertices = palette.map((color, i) => ({
  x: Math.sin(i * Math.PI * 2 / 5) * 53,
  z: -Math.cos(i * Math.PI * 2 / 5) * 53, color
}));
export const STABLE = 80, WEAK = 30;
export const ritualTime = Object.freeze({ contact:1.1, launch:2.55, arrival:4.4, burst:5.15, dome:6.2, end:10.4 });
export const progress = (a,b,t) => Math.max(0, Math.min(1,(t-a)/(b-a)));
export function ease(a,b,t){
  const v=progress(a,b,t);
  return v*v*(3-2*v);
}
export function sector(x,z) {
  const f = (Math.atan2(x,-z)*5/(Math.PI*2)+5)%5;
  const i = Math.floor(f);
  return [i, (i+1)%5, f-i];
}

export class Altar {
  constructor(stones,hearts) {
    this.hearts=new HeartNetwork(hearts);
    this.levels=stones?.slice() ?? [100,100,100,100,100];
    this.boost=[0,0,0,0,0];
    this.ritual=null;
  }
  get core() {return this.levels.reduce((a,b)=>a+b,0)/5;}
  get fortified(){return this.levels.every(n=>n>=STABLE);}
  get weakest(){return Math.min(...this.levels);}
  snapshot(){return this.levels.map(n=>Math.round(n*100)/100);}
  feed(i) {
    return (.11+.89*this.levels[i]/100)*this.hearts.supply(i)*(this.boost[i]>0?1.2:1);
  }

  // Split the load between adjacent stones. The southern approach is exactly
  // between Water and Fire, so all five sources matter on four battlefronts.
  drain(x,z,amount) {
    const [a,b,t]=sector(x,z);
    const local=this.levels[a]*(1-t)+this.levels[b]*t;
    const guard=(this.boost[a]>0?1-t:0)+(this.boost[b]>0?t:0);
    const scale=(this.fortified?.91:1)+(1-local/100)*.36+(local<WEAK?.24:0)-guard*.22;
    this.hearts.load(a,amount*(1-t)*.32);
    this.hearts.load(b,amount*t*.32);
    this.levels[a]=Math.max(0,this.levels[a]-amount*(1-t));
    this.levels[b]=Math.max(0,this.levels[b]-amount*t);
    return scale*(1+.35*(1-this.hearts.supply(a)*(1-t)-this.hearts.supply(b)*t));
  }

  begin(index) {
    if(this.ritual || !Number.isInteger(index) || index<0 || index>=5)return false;
    this.ritual={index, age:0, reconnected:false};
    return true;
  }

  // Only the hand-to-gem transfer depends on proximity. Once the stone has
  // caught the spell the rest of the sequence can finish away from the altar.
  tick(dt, pos) {
    for(let i=0;i<5;i++) this.boost[i]=Math.max(0,this.boost[i]-dt);
    const r=this.ritual;
    if(!r)return;
    const {index,age}=r, v=vertices[index];
    const {contact,burst,end}=ritualTime;
    if(age<contact && (!pos || Math.hypot(pos.x-v.x,pos.z-centerZ-v.z)>11 || Math.abs(pos.y-1.5)>3.2)) {
      this.ritual=null;
      return 'cancel';
    }
    r.age+=dt;
    if(age<burst && r.age>=burst){
      const before=this.levels[index];
      r.reconnected=before<WEAK;
      r.restored=100-before;
      this.levels[index]=100;
      this.boost[index]=Math.max(35,this.boost[index]);
      return 'reinforce';
    }
    if(r.age>=end)this.ritual=null;
  }
}
