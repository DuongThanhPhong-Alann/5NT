import {tau} from '../celestialArt.js';
import {palette} from '../altar.js';
import {gemstone} from '../gemstone.js';

export const edge=[0xe4aa40,0x92ac53,0x83dbde,0xd76b37,0xe1b372];
export const stone=[0x394256,0x405344,0x226680,0x302430,0x825639];
export const lithic=[0xbfa36c,0x78503a,0x499da6,0x412939,0xa37953];

// Identical scale and cut when seen in the hall or through the altar.
export function heartStone(parent,i,light){
  const stone=gemstone(parent,i,light);
  stone.gem.scale.setScalar(1.31);
  stone.gem.position.set(0,12,0);
  return stone;
}

export function heartPedestal(a,trim,i){
  const metal=edge[i],c=palette[i];
  const radial=(angle,r,y)=>[Math.sin(angle)*r,y,Math.cos(angle)*r];
  // Only the golden throne has the six tiers and concentric engraved dial.
  if(i===0){
    for(let j=0;j<6;j++){
      a.disc(j%2?lithic[i]:stone[i],0,.29+j*.58,0,7-j*.6,.58,6.9-j*.6,10);
      trim.disc(metal,0,.56+j*.58,0,7.04-j*.6,.092,7.03-j*.6,10);
    }
  }else if(i===1){
    a.disc(0x5d3925,0,1.71,0,6.4,3.42,3.3,11);
    for(let k=0;k<12;k++){
      const t=k*tau/12;
      trim.oval(k%2?0xa6d972:0x4f9b58,...radial(t,3.9,3.27),1.39,.36,3.1,-.85,t);
      trim.oval(0xffd1b2,...radial(t+.24,2.91,3.83),.91,.26,2.2,-.94,t+.24);
    }
  }else if(i===2){
    a.disc(0xb6e9df,0,.65,0,6.71,1.3,2.81,32);
    a.disc(0x4e93ab,0,2.44,0,2.81,2.28,5.2,32);
    for(let k=0;k<18;k++){
      const t=k*tau/18;
      trim.oval(0xffead9,...radial(t,4.13,2.87),.81,.67,2.5,-.9,t);
      trim.oval(c,...radial(t,5.58,4.85),.39,.39,.39);
    }
  }else if(i===3){
    a.disc(0x180f22,0,1.66,0,6.91,3.32,4.8,6);
    for(let k=0;k<12;k++){
      const t=k*tau/12;
      a.gem(0x3d2633,...radial(t,5.21,2.3),1.41,k%2?5.2:3.61,1.17,-.26,t);
      trim.gem(0xff5d1a,...radial(t,5.5,2.42),.48,k%2?4.6:3.1,.94,-.26,t);
    }
  }else{
    for(let k=0;k<4;k++){
      const w=11.6-k*1.47;
      a.box(k%2?0x52352a:0x965935,0,.46+.92*k,0,w,.92,w);
      trim.box(metal,0,.9+.92*k,0,w+.16,.11,w+.16);
    }
  }
}
