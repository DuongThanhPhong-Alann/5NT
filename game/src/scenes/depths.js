import * as T from 'three';
import {WorldPhysics3D} from '../world/physics3D.js';
import {group,vec,runes,mist} from '../world/celestialArt.js';
import {sanctuaryLight} from '../world/gemstone.js';
import {heartStone} from '../world/depths/heart.js';
import {pillar} from '../world/aether.js';
import {handRay} from '../world/depths/casting.js';
import {ritualLeader,sovereign} from '../world/sovereigns.js';
import {palette,elements,ease} from '../world/altar.js';
import {realms,guardianStates,Vigil,reserve,castingTime} from '../world/depths/energy.js';
import {guardian} from '../world/depths/guardians.js';
import {hall} from '../world/depths/hall.js';
import {plans,routes} from '../world/depths/plans.js';
import {circuit,protectiveVeil} from '../world/depths/flow.js';
import {soundEngine} from '../audio/soundEngine.js';

function inscription(w,i){
  const panel=document.createElement('section');
  panel.className='altar-panel depth-status';
  panel.style.setProperty('--tone','#'+palette[i].toString(16));
  panel.innerHTML=`<header><i></i>${elements[i]} Thạch <b></b></header>
    <div class="altar-meter"><span></span></div>
    <div class="altar-status"></div><p></p><small></small>
    <button type="button" class="altar-lore">Ngắm Thánh Thú</button>
    <button type="button" class="altar-cast" hidden>Mời ${ritualLeader(realms[i][0]).title} truyền phép</button>`;
  w.mountEl.after(panel);
  const value=panel.querySelector('b'),bar=panel.querySelector('span');
  const state=panel.querySelector('.altar-status'),msg=panel.querySelector('p'),capital=panel.querySelector('small');
  const observe=panel.querySelector('button');
  const royal=panel.querySelector('.altar-cast');
  return {panel,observe,royal,refresh(v,d){
    panel.hidden=!!w.dialogueQueue||!w.worldMapModal.classList.contains('hidden')||
      !w.wardrobeModal.classList.contains('hidden')||!w.codexModal.classList.contains('hidden');
    const near=Math.hypot(w.playerPos.x,w.playerPos.z)<=12.6;
    royal.hidden=!near||v.casting>0||w.activeKingdom.ward.running;
    value.textContent='Dự trữ '+Math.floor(v.power*100)+'%';
    bar.style.width=100*v.power+'%';
    state.textContent=realms[i][2]+' · '+guardianStates[v.state];
    capital.textContent='Thánh Đô · '+elements[i]+' '+Math.floor(d.altar.levels[i])+'%'+
      (d.altar.boost[i]>0?' · +'+Math.ceil(d.altar.boost[i])+' giây':'');
    msg.textContent=v.recharge?'Giữ vị trí để truyền phép':w.activeKingdom.ward.running?'Năng lượng đang lan khắp vương quốc.':
      !v.network.active(i)?(near?'Dòng năng lượng còn yếu. Nhấn E hoặc mời hoàng gia tiếp phép.':'Đá đang truyền năng lượng yếu. Đến gần đá để tiếp phép và dựng kết giới.'):
      v.state===4?'Thánh Thú đang giữ mạch. Hãy nạp đá ở chính điện.':
      d.altar.hearts.levels[i]<80?'Đến gần đá giữa điện để phục hồi.':
      near?'Kết giới '+elements[i]+' đang bảo vệ vương quốc.':plans[i].hint;
  }};
}

export function openDepths(w,i){
  const simulation=w.defense.sim;
  const [id,title,beastName,west,east]=realms[i];
  const c=palette[i], v=new Vigil(i,simulation.altar.hearts);
  const physics=new WorldPhysics3D(),root=new T.Group(), fx=group(root);
  root.name=title;
  const plan=plans[i],temple=hall(root,physics,i,w.isPhone);
  const beast=guardian(i,w.isPhone);
  root.add(beast.root);
  physics.addCylinder(beast.root.position.x,beast.root.position.z,[6.4,5.1,5.26,7.78,11.3][i],0,13);
  const light=sanctuaryLight(w,vec(0,12,0));
  const {gem,u}=heartStone(fx,i,light);
  u.charge.value=v.output;
  const hand=handRay(fx,i,c),bolts=circuit(fx,c);
  const {grid,ward}=w.activeKingdom;
  let royal=null,guest=null;
  for(let k=0;k<8;k++){
    const a=k*Math.PI/4;
    bolts.line([[0,12,0],[2*Math.sin(a),7,2*Math.cos(a)],[1.2*Math.sin(a+.91),5,1.2*Math.cos(a+.91)],
      [0,3.8,0],[4*Math.sin(a),3.7,4*Math.cos(a)]],.17);
  }
  // Feed each of the visible supports from inside the stone. These filaments
  // continue independently of the temporary ray from a caster's hand.
  for(const [j,{x,y,z}] of temple.lights.entries()){
    bolts.line([[0,12,0],[x*.22,9.2,z*.22],[x*.58-z*.065,7.6,z*.58+x*.065],
      [x*.88,6.5,z*.88],[x*.98,5.25,z*.98],[x,y,z]],.14,j*1.6,64);
  }
  const discharge=bolts.finish(9);
  const rays=temple.lights.map(()=>pillar(fx,c,[49,41,58,63,52][i]));
  const seal=runes(fx,7.6,4.51,c,32),wave=runes(fx,10,.29,c,48);
  const guard=protectiveVeil(fx,i,c);
  const aura=mist(fx,9,13,c,145);
  const torch=new T.PointLight(c,500,66);
  torch.position.set(0,10,4);
  root.add(torch);
  const bounce=new T.PointLight([0xffc983,0x95ffae,0x55ccff,0xff572a,0xffc45a][i],490,72);
  bounce.position.set(12,18,-29);
  root.add(bounce);
  const items=[
    {type:'leave_home',label:'Trở về Thánh Địa',pos:vec(...plan.entry[0]),radius:5},
    {type:'heart',label:'Bổ sung phép cho '+elements[i]+' Thạch',pos:vec(0,0,0),radius:12.6},
    {type:'relay',label:west+' · Chuyển '+reserve+'% sang Thánh Đô',pos:vec(...plan.relay.at(-1)),radius:7.8},
    {type:'summon',label:east+' · Gọi '+beastName,pos:vec(...plan.summon.at(-1)),radius:7.8},
    {type:'watch',label:'Cảm nhận nhịp thở · '+beastName,pos:beast.root.position.clone(),radius:i===4?15:11}
  ];
  const hud=inscription(w,i);
  hud.royal.onclick=()=>room.use(items[1],true);
  let viewpoint=null;
  function releaseCamera(){
    if(!viewpoint)return;
    w.camYaw=viewpoint.yaw;
    w.camPitch=viewpoint.pitch;
    w.camDist=viewpoint.dist;
    viewpoint=null;
    hud.observe.textContent='Ngắm Thánh Thú';
    w._snapCameraImmediate();
  }
  hud.observe.onclick=()=>{
    if(viewpoint)return releaseCamera();
    if(w.cameraMode==='first')w._toggleCameraMode('third');
    viewpoint={pos:w.playerPos.clone(),yaw:w.camYaw,pitch:w.camPitch,dist:w.camDist};
    w.camYaw=.11;
    w.camPitch=.14;
    w.camDist=i===1?24:22;
    hud.observe.textContent='Trở về nhân vật';
    w._showToast('Kéo để xoay · Thu phóng để xem gần · Di chuyển để trở về');
  };
  const sun=w.sunLight,hemi=w.hemiLight,scene=w.scene;
  const saved={sun:sun.position.clone(),target:sun.target.position.clone(),tint:sun.color.clone(),power:sun.intensity,
    hemi:hemi.color.clone(),sky:hemi.intensity,env:scene.environmentIntensity,back:scene.background};
  const fog=new T.FogExp2([0x352837,0x113c32,0x0b4661,0x461f28,0x392634][i],.0086);
  let clock=0,nextHUD=0,approached=false,invocation=0;
  const room={
    depths:true,root,physics,items,halfW:69,halfD:81,v,beast,fog,gem,title,
    paths:routes(plan),canWalk:temple.canWalk,
    enter(){
      scene.background=fog.color;
      scene.environmentIntensity=.36;
      sun.position.set(-41,53,17);
      sun.target.position.set(0,0,-6);
      sun.target.updateMatrixWorld();
      sun.color.setHex([0xffe4bc,0xfff0cf,0xcfecff,0xffdfbf,0xffe3bb][i]);
      sun.intensity=2.3;
      hemi.color.setHex(0xcedfff);
      hemi.intensity=.72;
      w.camPitch=[.21,.25,.19,.31,.23][i];
      w.camDist=[24,20,25,24,22][i];
      w.playerPos.fromArray(plan.entry[1]);
      w.camYaw=Math.atan2(w.playerPos.x,w.playerPos.z);
      w.playerFacing=Math.PI+w.camYaw;
      w._showLocationBanner(title,'Địa Tâm · '+beastName);
      hud.refresh(v,simulation);
    },
    use(item,invite=false){
      releaseCamera();
      if(v.casting>0||(ward.running&&item.type==='heart'))return;
      if(item.type==='heart'&&Math.hypot(w.playerPos.x,w.playerPos.z)>item.radius)return;
      if(item.type==='heart'&&v.start()){
        w.skillMove=w.castView=null;
        w.playerFacing=Math.atan2(-w.playerPos.x,-w.playerPos.z);
        if(invite){
          royal??=sovereign(root,id,ritualLeader(id),0,true);
          guest=royal;
          guest.body.visible=true;
          guest.body.position.copy(w.playerPos).setY(0).setLength(11);
          guest.body.rotation.y=w.playerFacing;
          guest.body.position.y=i===2?1.3:0;
        }else{
          w.attackAnim=w.attackAnimMax=2.42;
          w.skillAnimType='channel';
        }
        w.wardView.start(guest?.body??w.playerRig.group,gem.position);
        soundEngine.playMagicBeamSFX(id);
      }
      if(item.type==='relay'){
        if(simulation.altar.hearts.channel(i,simulation.altar)){
          invocation=2.4;
          soundEngine.playTransit('crystal',1);
          w._showToast('Đã chuyển 25% · Gia cố '+elements[i]+' Thạch tại Thánh Đô');
          w._saveProgress();
        }else w._showToast('Cần ít nhất '+reserve+'% · Hãy trở lại chính điện để phục hồi.');
      }
      if(item.type==='summon'||item.type==='watch'){
        invocation=5;
        soundEngine.playSleepChime();
        if(item.type==='summon'){
          const n=simulation.altar.hearts.levels;
          n[i]=Math.min(100,n[i]+15);
          w._saveProgress();
        }
        w._showToast(beastName+(item.type==='summon'?' đã tiếp sức cho địa mạch':' cảm nhận được bạn'));
      }
      nextHUD=0;
    },
    update(t,dt){
      const pos=w.playerPos,range=Math.hypot(pos.x,pos.z);
      clock+=dt;
      invocation=Math.max(0,invocation-dt);
      const age=castingTime.end-Math.max(0,v.casting-dt);
      const before=v.casting;
      const impact=age-castingTime.arrival;
      const pulse=v.casting>0&&!v.recharge?ease(0,.32,impact)*(1-ease(2.64,4,age)):0;
      gem.position.y=12+.78*pulse;
      if(guest)guest.update(t,dt,gem.position);
      const arm=guest?.arm??w.playerRig.leftArm;
      const contact=hand(v.casting>0&&age<castingTime.hold+.3?arm:null,gem.position,age,dt);
      const event=v.tick(dt,range,beast.root.position.distanceTo(pos),invocation,contact);
      if(event==='cancel'){
        w.wardView.stop();
        w._showToast('Truyền phép bị ngắt trước khi tia chạm đá');
      }
      if(before&&!v.casting&&guest){
        guest.body.visible=false;
        guest=null;
      }
      if(event==='restore'){
        ward.begin();
        arm.localToWorld(u.contact.value.fromArray(arm.userData.grip)).sub(gem.position).normalize();
        soundEngine.playSleepChime();
        w._showToast('Mạch '+elements[i]+' mạnh lên · Năng lượng đang lan khắp vương quốc');
        w._saveProgress();
      }
      if(!approached&&range<23){
        approached=true;
        w._showToast(beastName+' ngẩng đầu · Đến gần viên đá để truyền phép');
      }
      if(clock>=nextHUD||event){hud.refresh(v,simulation);nextHUD=clock+.16;}
      grid.update(dt);
      const active=v.network.active(i);
      const p=v.output;
      const reacting=v.state===4||invocation>0||v.casting>0;
      temple.update(t,dt,p,pulse);
      beast.update(t,dt,v,pos);
      light.update(fx);
      gem.rotation.y+=dt*(.052+.12*p+.54*pulse);
      u.spin.value=gem.rotation.y;
      u.charge.value=p;
      u.shine.value=pulse;
      u.shock.value=active&&v.casting&&!v.recharge?ease(0,.94,impact):0;
      u.clock.value+=dt*(.28+p*1.21+pulse*2.3);
      torch.intensity=440*p+740*pulse;
      bounce.intensity=240+380*p+300*v.wake;
      discharge(dt,p,pulse);
      seal.rotation.z+=dt*(.1+p*.25+pulse);
      seal.material.opacity=.24+.73*p;
      wave.visible=active&&v.casting>0&&!v.recharge;
      wave.scale.setScalar(.73+2.91*ease(0,2.6,impact));
      wave.material.opacity=wave.visible?Math.min(1,v.casting):0;
      guard(dt,active&&(v.state===4||invocation>0||pulse>0));
      aura.position.copy(beast.face);
      aura.position.y-=4;
      aura.rotation.y=t*(.26+i*.042);
      aura.material.size=reacting?.39:.16;
      rays.forEach((beam,k)=>beam(temple.lights[k],t,.12*p+.12*p*Math.sin(t+k)**2+.45*pulse));
    },
    camera(){
      if(!viewpoint)return;
      if(w.playerPos.distanceToSquared(viewpoint.pos)>.05||w.cameraMode!=='third')return releaseCamera();
      const focus=beast.face.clone().lerp(beast.root.position,.39);
      focus.y+=[.82,4.2,1.22,1.09,1.64][i];
      const radius=w.camDist*(i===1?1.86:1.6)*Math.max(1,.91/w.camera.aspect);
      const pitch=T.MathUtils.clamp(w.camPitch,-.14,1.12);
      const from=focus.clone().addScaledVector(vec(Math.sin(w.camYaw)*Math.cos(pitch),
        Math.sin(pitch),Math.cos(w.camYaw)*Math.cos(pitch)),radius);
      // Keep the camera above the walking surface.
      from.y=Math.max(2.3,from.y);
      w.camera.position.copy(from);
      w.camera.lookAt(focus);
    },
    dispose(){
      w.wardView.stop();
      hud.panel.remove();
      light.dispose();
      scene.background=saved.back;
      scene.environmentIntensity=saved.env;
      sun.position.copy(saved.sun);
      sun.target.position.copy(saved.target);
      sun.target.updateMatrixWorld();
      sun.color.copy(saved.tint);
      sun.intensity=saved.power;
      hemi.color.copy(saved.hemi);
      hemi.intensity=saved.sky;
    }
  };
  return room;
}
