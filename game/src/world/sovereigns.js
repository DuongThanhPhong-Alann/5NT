import * as T from 'three';
import { group, sculpt, vec, tau } from './celestialArt.js';
import { costumeMesh } from './costumeMesh.js';
import { buildDetailedAnimeCharacter } from './costume.js';
import { buildMerfolk } from './merfolk.js';
import { ROYAL_OUTFITS } from '../data/fashionCatalog.js';

const gold=0xffcd66, silver=0xedfaff, jade=0x50ffba;
export const courts={
  capital:{
    name:'Đại điện Ánh Sáng',gem:0xffe06a,trim:gold,stone:0xf5ba48,velvet:0x93233e,
    height:2.62,span:.91,size:1.87,
    rulers:[
      {id:'king_luminaria',title:'Vua Ánh Sáng',name:'Solarius IX',...royal('king'),brow:18,smile:674,width:1.04,
        lines:['Năm mạch nguồn gặp nhau sau cung điện. Khi một viên đá suy yếu, hãy đến gần nó và cùng năm người giữ trận đánh thức Bạch Nguyên Thạch.',
          'Ở quảng trường, hãy truyền phép vào Quả Cầu Pha Lê để mở đường đến các vương quốc.']},
      {id:'queen_luminaria',title:'Nữ hoàng Ánh Sáng',name:'Aurelia',...royal('queen'),brow:6,smile:689,width:.94,
        lines:['Nhìn đường thêu trên áo choàng của các sứ giả, ta có thể đoán được quê hương họ. Những người thợ của năm tộc đã gửi tới đây mười bộ lễ phục mỗi tộc.',
          'Hãy mở Thời Trang để thử cả bộ lễ phục của hoàng gia.']}
    ]
  },
  thuy:{
    name:'Triều đình Biển Cả',gem:0x4dfaff,trim:0xffe6a8,stone:0xe88186,velvet:0x45418a,
    height:3.33,span:1.36,size:2.43,
    rulers:[
      {id:'king_thuy',title:'Vua Người Cá',base:0x166ea5,accent:0x123461,hair:'#162d54',eye:'#27ffdc',
        skin:'#c78867',brow:21,smile:672,width:1.17,lines:['Khi những tháp san hô đồng loạt ngân lên, đàn cá sẽ mở đường về Hải Thần Thánh Điện. Đó là nơi Hải Long canh giữ thủy mạch.']},
      {id:'queen_thuy',title:'Hoàng hậu Người Cá',female:true,base:0xc6fff7,accent:0x824999,hair:'#c7bfff',eye:'#bc69ef',
        skin:'#f6dcd6',brow:8,smile:682,width:.99,lines:['Mỗi viên ngọc trên ngai này từng là một hạt cát. Nếu áp tai vào vỏ sò, con sẽ nghe được tiếng sóng từ ngày thành lập Hải Đô.']}
    ]
  },
  moc:{
    name:'Thánh điện Thiên Nhiên',gem:jade,trim:0xffdf88,stone:0x653a29,velvet:0x1a7654,
    height:1.81,span:0,size:2.73,
    rulers:[
      {id:'goddess_moc',title:'Nữ thần Thiên Nhiên',female:true,base:0x66f4c5,accent:0x136949,hair:'#c3f498',eye:'#0c9562',
        skin:'#ffe0c0',brow:3,smile:691,width:.91,lines:['Từ ngọn lá non trên đỉnh Đại Thụ đến mầm cây trong đất sâu, ta đều nghe thấy nhịp thở của chúng.',
          'Hãy đến Thánh Địa Cổ Thụ. Linh Hươu Vạn Diệp sẽ chỉ cho con cách đánh thức những rễ cây đang ngủ.']}
    ]
  },
  hoa:{
    name:'Đại điện Hỏa Diệm',gem:0xff541a,trim:gold,stone:0x282035,velvet:0x991825,
    height:2.94,span:1.67,size:2.8,
    rulers:[
      {id:'king_hoa',title:'Hỏa Vương',base:0x82131b,accent:0x231928,hair:'#5e1824',eye:'#ff922f',
        skin:'#bd7350',brow:25,smile:667,width:1.22,lines:['Lò ở Hắc Nham vẫn đỏ lửa. Hãy mang tin về cho các thợ rèn rằng cặp rồng ngoài cổng đã thức giấc.']},
      {id:'queen_hoa',title:'Hỏa Hậu',female:true,base:0xe12b23,accent:0xffab35,hair:'#bd202b',eye:'#ffcb48',
        skin:'#f9c5a2',brow:19,smile:679,width:.96,lines:['Ngọn lửa trên vương miện ta cùng nguồn với lông đuôi Xích Dương. Khi con giương cung, hãy chờ lửa chạy đến tận đầu mũi tên.']}
    ]
  },
  kim:{
    name:'Đại điện Kim Thạch',gem:0x9ceaff,trim:0xffc854,stone:0xe7a63d,velvet:0x24436c,
    height:2.47,span:1.12,size:2.17,
    rulers:[
      {id:'king_kim',title:'Kim Vương',base:0xf3ca66,accent:0xaebfce,hair:'#4f4755',eye:'#db9131',
        skin:'#dfaa7e',brow:15,smile:671,width:1.13,lines:['Bảy tháp này đứng vững nhờ cùng tựa trên một mạch quặng. Khi Kim Thạch rạn vỡ, những người thợ ở Thiên Sơn sẽ cảm thấy đầu tiên.']},
      {id:'queen_kim',title:'Kim Hậu',female:true,base:0xfff4d5,accent:0xe3a338,hair:'#e6f1ff',eye:'#246cb6',
        skin:'#ffe0d2',brow:10,smile:685,width:.97,lines:['Kim cương thô giấu ánh sao trong lòng đá. Chính những đường cắt của người thợ mới cho ánh sáng tìm được lối ra.']}
    ]
  }
};
// Terrasand has a chieftain but no seated palace court.
const earthClan={
  gem:0xffb54d,trim:0xeab768,size:2.39,height:2.24,span:0,
  rulers:[{id:'tho_chieftain',title:'Tộc trưởng Zarif',base:0x994c28,accent:0x287980,hair:'#403333',
    eye:'#ffad36',skin:'#ad7052',brow:16,smile:677,width:1.12}]
};
export const ritualLeader=id=>(id==='tho'?earthClan:courts[id]).rulers[0];

function royal(rank){
  const o=ROYAL_OUTFITS[rank];
  return {female:o.isFemale,base:o.primary,accent:o.accent,hair:o.hair,eye:o.eye,skin:rank==='king'?'#f5c59b':'#ffe5d5'};
}

// The portrait, earrings, hair and crown share a pivot at the base of the skull.
function coronet(rig,id,p,c){
  const head=group(rig.group,0,1.78,0);
  head.name='royal-head';
  for(const m of [rig.group.getObjectByName('portrait'),rig.group.getObjectByName('hair-and-regalia'),rig.ponytailPivot]){
    if(!m)continue;
    m.position.y-=1.78;
    head.add(m);
  }
  head.scale.set(1/p.width**.7,p.female?1:1.035,1);
  const metal=sculpt(head,.53),gems=sculpt(head,.16),h=p.female?.16:.21;
  const glint=id==='hoa'?0xffcd51:id==='moc'?0x47ff94:c.gem;
  for(const y of [.313,.356])metal.ring(c.trim,0,y,0,.197,.013);
  for(let j=-6;j<=6;j++){
    const a=j*tau/13,x=.194*Math.sin(a),z=.196*Math.cos(a);
    const q=(j%2===0?1:.57)*(1-.044*Math.abs(j));
    const tip=.35+h*q;
    metal.bar(c.trim,[x,.32,z],[x*1.19,tip,z*1.19],.037,.003);
    gems.gem(j%2?glint:silver,x*1.05,.361,z*1.05,.026,.06*q,.025);
    if(id==='hoa'){
      metal.curve(0xe84a1c,[[x,.35,z],[x+.024,tip-.04,z],[x-.01,tip+.03,z]],.022,6);
      gems.gem(0xff7f21,x-.014,tip,z,.024,.081,.018,0,0,-.31);
    }else if(id==='thuy'||id==='moc'){
      const s=j<0?-1:1,wood=id==='moc'?0x865335:0xff756d;
      metal.bar(wood,[x,.352,z],[x*1.56,tip,z],.019,.008);
      metal.bar(wood,[x*1.33,tip-.066,z],[x*1.49+s*.045,tip-.008,z],.012,.008);
      gems.oval(id==='moc'?0xffc1dd:silver,x*1.56,tip,z,.023,.024,.023);
      if(id==='moc')metal.oval(0x8cef5d,x*1.42+s*.052,tip,z,.024,.071,.013,0,a,-s*.58);
    }else if(id==='kim'){
      metal.gem(silver,x*1.2,tip-.035,z*1.2,.045,.077,.026,0,a);
      gems.gem(p.female?0x56caff:0xffca4f,x*1.2,tip,z*1.2,.032,.051,.022,0,a);
    }else{
      gems.bar(p.female?silver:gold,[x,.38,z],[1.52*x,tip+.065,z],.024,.002);
    }
  }
  for(const s of [-1,1]){
    if(p.female){
      metal.bar(gold,[s*.162,.151,.065],[s*.191,.062,.08],.006);
      gems.gem(glint,s*.191,.054,.08,.021,.044,.021);
    }else{
      // A shaped beard, with different jawlines for each sovereign.
      const depth={capital:.067,kim:.14,thuy:.086,hoa:.12,tho:.135}[id];
      for(let j=0;j<6;j++){
        const u=j/6;
        metal.bar(p.hair,[s*u*.146,.101+u*.057,.13-u*u*.064],
          [s*u*.121,.09-depth*(1-u),.142-u*u*.05],.029,.004);
      }
    }
  }
  metal.gem(gold,0,.332,.208,.051,.084,.021);
  gems.gem(glint,0,.333,.226,.034,.057,.017);
  metal.finish();
  const jewel=gems.finish();
  jewel.material.emissive.setHex(glint);
  return {head,jewel};
}

function lapRobe(rig,p,c){
  // Pleats run over the lap and turn down at the bent knees.
  const cloth=costumeMesh(true);
  const profile=[[1.14,.135,.18],[1.163,.25,.215],[1.154,.47,.24],[1.13,.56,.255],
    [1.06,.611,.263],[.91,.626,.28],[.73,.64,.313],[.55,.67,.35],[.51,.68,.357],[.49,.69,.36]];
  cloth.surface(profile.length-1,48,(_,v,i,j)=>{
    const [y,z,r]=profile[i],x=2*v-1,fold=.011*Math.cos(10*v*Math.PI),turn=Math.min(1,i/5);
    const c1=j===0||j===48||j===17||j===31||i===8?c.trim:j>17&&j<31?p.accent:p.base;
    const drop=x*x*(.084+.067*Math.sin(i*.46));
    return [x*r,y-drop+(1-turn)*fold,z+turn*(fold-.21*x*x),c1,.87+fold*12];
  });
  const robe=cloth.mesh('royal-silk',rig.rightArm.material);
  rig.group.add(robe);
  return robe;
}

function foldElbow(arm){
  const geo=arm.geometry,pos=geo.attributes.position;
  for(let j=0;j<pos.count;j++){
    const y=pos.getY(j),z=pos.getZ(j);
    const a=-1.14*T.MathUtils.smoothstep(-y,.28,.41);
    pos.setXYZ(j,pos.getX(j),(y+.35)*Math.cos(a)-z*Math.sin(a)-.35,(y+.35)*Math.sin(a)+z*Math.cos(a));
  }
  geo.computeVertexNormals();
}

export function sovereign(parent,id,p,index,standing=false){
  const c=id==='tho'?earthClan:courts[id],s=c.span?(index?1:-1):0;
  const rig=buildDetailedAnimeCharacter({
    isFemale:!!p.female,primaryColor:p.base,accentColor:p.accent,capeColor:p.accent,
    trimColor:c.trim,eyeColor:p.eye,hairColor:p.hair,skinTone:p.skin,brow:p.brow,smile:p.smile,
    elementHexStr:'#'+c.gem.toString(16).padStart(6,'0'),seated:!standing,
    headgear:'none',motif:({moc:'botanical',thuy:'wave',hoa:'flame',kim:'geometric'})[id]||'royal',
    shoulder:id==='moc'?'vine_mantle':id==='thuy'?'coral_shawl':id==='capital'?'royal_cape':
      id==='hoa'&&p.female?'flame_collar':'pauldron'
  });
  const body=rig.group,scale=c.size*(p.female&&s?.95:1);
  parent.add(body);
  body.name=p.title;
  body.userData.sovereign=p.id;
  body.position.set(s*c.span,c.height-.935*scale,0);
  body.scale.set(scale*p.width,scale,scale);
  body.rotation.y=-s*.064;
  const {head,jewel}=coronet(rig,id,p,c);
  if(!standing)for(const arm of [rig.rightArm,rig.leftArm])foldElbow(arm);
  let sea,skirt;
  if(id==='thuy'){
    sea=buildMerfolk('thuy',p.female,p.female?3:1);
    body.add(sea.group);
    sea.group.visible=true;
    body.remove(rig.landOutfit,rig.leftLeg,rig.rightLeg);
    sea.swim(0,false,s);
  }else if(!standing){
    for(const leg of [rig.leftLeg,rig.rightLeg]){
      leg.rotation.set(-1.57,Math.sign(leg.position.x)*(p.female?.02:.19),0,'YXZ');
      leg.userData.shin.rotation.x=1.59;
    }
    if(p.female){
      skirt=lapRobe(rig,p,c);
      // Replace the armoured greaves under the fitted train.
      rig.leftLeg.visible=rig.rightLeg.visible=false;
    }
  }
  // Fill the shadows under the high vaulted ceilings with reflected fabric colour.
  const seen=new Set();
  body.traverse(m=>{
    if(!m.isMesh||seen.has(m.material)||!m.material.isMeshStandardMaterial)return;
    seen.add(m.material);
    const mat=m.material;
    if(mat.vertexColors||id==='hoa'){
      mat.onBeforeCompile=shader=>{
        shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
          #ifdef ASH_COURT
            outgoingLight=outgoingLight/(1.+outgoingLight*.94);
          #endif
          outgoingLight+=diffuseColor.rgb*.32;
          #include <opaque_fragment>`);
      };
      if(id==='hoa')mat.defines={...mat.defines,ASH_COURT:1};
    }
  });
  const guest=vec();
  function update(t,dt,visitor){
    const phase=t*(p.female?1.59:1.23)+index*3+c.size;
    const breath=Math.sin(phase);
    body.worldToLocal(guest.copy(visitor));
    const near=guest.z>0?1-T.MathUtils.smoothstep(guest.length(),2,6):0;
    const greet=near*(.5+.5*Math.sin(phase*.73));
    head.rotation.y=.061*Math.sin(phase*.52)+near*T.MathUtils.clamp(Math.atan2(guest.x,guest.z),-.49,.49);
    head.rotation.x=.051+.033*breath+near*.14;
    head.rotation.z=(p.female?.038:.017)*Math.cos(phase*.58);
    jewel.material.emissiveIntensity=.26+.22*breath+.22*greet;
    rig.leftArm.rotation.set(-.22-.034*breath,.08,-.155);
    rig.rightArm.rotation.set(-.19-.81*greet,.11*greet,.15+.19*greet);
    rig.ponytailPivot.rotation.z=.072*Math.sin(phase+.32);
    if(skirt)skirt.rotation.z=.009*Math.sin(phase);
    if(sea)sea.swim(dt,false,s);
    else rig.cape.rotation.x=-.12-.055*breath;
  }
  return {body,update,arm:rig.leftArm};
}
