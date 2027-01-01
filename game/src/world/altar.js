import { HeartNetwork } from './depths/energy.js';
// The lotus and combat share the same sectors.
// Looking down the north axis (-Z) the first stone is Metal, then clockwise.
export const centerZ = -264;
export const elements = ['Kim', 'Mộc', 'Thủy', 'Hỏa', 'Thổ'];
export const palette = [0xffce36, 0x21ed8a, 0x268bff, 0xff4924, 0xd98b32];
export const vertices = palette.map((color, i) => ({
  x: Math.sin(i * Math.PI * 2 / 5) * 53,
  z: -Math.cos(i * Math.PI * 2 / 5) * 53, color
}));
export const STABLE = 80, WEAK = 30;
// The selected sector controls the defense reward, never the order of the film.
export const ritualColors = [0xffec21, palette[1], palette[2], 0xff3218, 0xff850d, 0xfff3ce, 0xff83bd, 0xce95ff];
export const ritualNames = [...elements,'Ánh Sáng','Gió','Sét'];
export const whiteIndex=ritualNames.length;
export const innerRadius=22;
export const formation=[...vertices,...ritualColors.slice(5).map((color,i)=>{
  const a=Math.PI+i*2*Math.PI/3;
  return {x:Math.sin(a)*innerRadius,z:-Math.cos(a)*innerRadius,color};
})];
export const casterRadius=i=>i<5?stationDistance:innerRadius+14.7;
// The first group of cues repeats within each hero's scene. Only the last
// group uses the global clock, after all eight stones have received their shot.
const sceneLength=6.6, finale=sceneLength*ritualNames.length;
// One continuous trip per element: hall, entrance, crossing, exit, altar.
// Each of the five underground hearts feeds its original outer stone.
export const passage=Object.freeze({
  open:.42,launch:1.22,entry:2.23,cross:2.92,exit:3.29,arrival:4.36,hold:5.02,length:5.58
});
const depthEnd=finale+passage.length*elements.length;
export const depthArrival=i=>finale+i*passage.length+passage.arrival;
export function depthScene(age){
  if(age<finale||age>=depthEnd)return null;
  const index=Math.min(elements.length-1,Math.floor((age-finale)/passage.length+1e-10));
  const elapsed=Math.max(0,age-(finale+index*passage.length));
  return {index,elapsed,underground:elapsed<passage.cross};
}
export const depthRadius=71;
export const gateHeight=18;
export const ritualTime=Object.freeze({
  contact:1.1, circle:.42, weapon:1.36, summon:2.21, ready:3.58,
  launch:4.28, arrival:4.96, hold:5.68, vanish:6.35, sceneLength,
  finale, depthEnd,
  flow:depthEnd+.48, orbit:depthEnd+1.7, circleClosed:depthEnd+3.72,
  relay:depthEnd+4.6, collect:depthEnd+6, burst:depthEnd+7.6,
  sky:depthEnd+8.96, dome:depthEnd+12.8, end:depthEnd+18.2
});
// Each caster stands 14.7 metres behind the corresponding stone.
export const stationDistance=67.7;
export const stationFloor=1.9;
export const ritualReach=16;
export function ritualScene(age){
  if(age<0||age>=finale)return null;
  // A boundary such as 3 * 6.6 can round to just below the next index.
  const index=Math.min(ritualNames.length-1,Math.floor(age/sceneLength+1e-10));
  return {index,elapsed:Math.max(0,age-index*sceneLength)};
}
export function stoneAge(age,i){
  return age-(i*sceneLength+ritualTime.arrival);
}
export function waveAge({age},i){
  return age-ritualTime.burst-i*.25;
}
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

  begin(index,site=null) {
    if(this.ritual || !Number.isInteger(index) || index<0 || index>=5)return false;
    if(site)return false;
    this.ritual={index, age:0, reconnected:false};
    return true;
  }

  // Only the opening invocation requires the player to remain in reach.
  tick(dt, pos) {
    for(let i=0;i<5;i++) this.boost[i]=Math.max(0,this.boost[i]-dt);
    const r=this.ritual;
    if(!r)return;
    const {index,age}=r, v=vertices[index];
    const {contact,burst,end}=ritualTime;
    const anchor={x:v.x,y:1.5,z:centerZ+v.z};
    if(age<contact && (!pos || Math.hypot(pos.x-anchor.x,pos.z-anchor.z)>ritualReach+2 ||
      Math.abs(pos.y-anchor.y)>3.2)) {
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
