export const realms = [
  ['kim','Kim Nguyên Thánh Điện','Kim Long','Tàng Kim','Mạch Bạch Kim'],
  ['moc','Cổ Thụ Thánh Điện','Mộc Linh Thần Thú','Vườn Phục Sinh','Mạch Linh Căn'],
  ['thuy','Hải Thần Thánh Điện','Hải Long','Thủy Kính','Mạch Hải Lưu'],
  ['hoa','Hỏa Tâm Thánh Điện','Phượng Hoàng','Lò Vĩnh Hỏa','Mạch Dung Nham'],
  ['tho','Địa Tâm Thánh Điện','Huyền Quy','Thạch Thư','Mạch Địa Tầng']
];
export const guardianStates=['Ngủ','Nghỉ ngơi','Cảnh giác','Thức tỉnh','Bảo vệ'];
export const reserve=25;
export const castingTime=Object.freeze({launch:.38,arrival:1.4,hold:2.14,end:4});

// The realm source and the matching capital stone are separate reservoirs.
// Redirecting a vein is a deliberate trade between local and city protection.
export class HeartNetwork {
  constructor(saved) {
    this.levels=saved?.slice()??realms.map(()=>100);
    // Even a depleted heart circulates a small current underground. The
    // awakening bits record which territorial wards have been powered.
    this.awakened=0;
  }
  active(i) {
    return !!(this.awakened & (1<<i)) && this.levels[i]>0;
  }
  // The same underground current is visible in the hall and at the altar.
  // It never spends or creates reserves, even when the heart is depleted.
  flow(i) {
    return .16+this.levels[i]/100*(this.active(i) ? .84 : .16);
  }
  load(i,amount) {
    this.levels[i]=Math.max(0,this.levels[i]-amount);
    if(!this.levels[i])this.awakened&=~(1<<i);
  }
  supply(i) {
    return .32+.68*this.levels[i]/100;
  }
  snapshot() {
    return this.levels.map(n=>Math.round(n*100)/100);
  }
  channel(i,altar) {
    if(this.levels[i]<reserve)return false;
    this.load(i,reserve);
    altar.levels[i]=Math.min(100,altar.levels[i]+reserve);
    altar.boost[i]=Math.min(90,altar.boost[i]+20);
    return true;
  }
}

// All timers run on simulation time. Leaving before contact cancels the action.
export class Vigil {
  constructor(i,network) {
    this.i=i;
    this.network=network;
    this.state=0;
    this.wake=0;
    this.reaction=0;
    this.alert=0;
    this.casting=0;
    this.recharge=false;
    this.output=this.flow;
  }
  get power(){return this.network.levels[this.i]/100;}
  get flow(){return this.network.flow(this.i);}
  start(){
    if(this.casting>0)return false;
    this.casting=castingTime.end;
    this.recharge=true;
    return true;
  }
  tick(dt,range,beastDistance,invocation=0,contact=false){
    let event;
    if(this.casting>0){
      this.casting=Math.max(0,this.casting-dt);
      const age=castingTime.end-this.casting;
      if(this.recharge && (range>14||age>castingTime.hold)){
        this.recharge=false;
        this.casting=0;
        event='cancel';
      }else if(this.recharge && contact && age>=castingTime.arrival){
        this.network.levels[this.i]=100;
        this.network.awakened|=1<<this.i;
        this.recharge=false;
        event='restore';
      }
    }
    // A failing supply wakes the guardian before it enters defensive stance.
    const danger=this.power<.30;
    this.alert=danger?Math.min(3,this.alert+dt):0;
    const near=Math.min(range,beastDistance);
    this.state=this.alert>1.8?4:danger||this.casting>0||invocation>0?3:
      near<18||this.power<.55?2:near<40||this.power<.8?1:0;
    this.wake+=([0,.24,.59,1,.88][this.state]-this.wake)*(1-Math.exp(-dt*1.8));
    this.reaction+=(this.wake-this.reaction)*(1-Math.exp(-dt*2.8));
    this.output+=(this.flow-this.output)*(1-Math.exp(-dt*1.25));
    // Stabilise a nearly empty source, keeping full restoration a player action.
    if(!this.recharge && this.state===4 && this.power<.2)
      this.network.levels[this.i]=Math.min(20,this.network.levels[this.i]+dt*1.5);
    return event;
  }
}
