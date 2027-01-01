import * as T from 'three';
import {vec,runes} from '../world/celestialArt.js';
import {chamber} from '../world/depths/chamber.js';
import {handRay} from '../world/depths/casting.js';
import {ritualLeader,sovereign} from '../world/sovereigns.js';
import {palette,elements,ease} from '../world/altar.js';
import {realms,guardianStates,reserve,castingTime} from '../world/depths/energy.js';
import {plans,routes} from '../world/depths/plans.js';
import {protectiveVeil} from '../world/depths/flow.js';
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
  const c=palette[i],plan=plans[i];
  const hall=chamber(w,i,simulation.altar.hearts);
  const {root,fx,physics,temple,beast,gem,u,v,fog}=hall;
  const {grid,ward}=w.activeKingdom;
  const hand=handRay(fx,i,c),wave=runes(fx,10,.29,c,48);
  const guard=protectiveVeil(fx,i,c);
  let royal=null,guest=null;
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
  let clock=0,nextHUD=0,approached=false,invocation=0;
  const room={
    depths:true,root,physics,items,halfW:69,halfD:81,v,beast,fog,gem,title,
    paths:routes(plan),canWalk:temple.canWalk,
    enter(){
      hall.illuminate();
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
      hall.animate(t,dt,pos,pulse,v.state===4||invocation>0||v.casting>0);
      u.shock.value=active&&v.casting&&!v.recharge?ease(0,.94,impact):0;
      wave.visible=active&&v.casting>0&&!v.recharge;
      wave.scale.setScalar(.73+2.91*ease(0,2.6,impact));
      wave.material.opacity=wave.visible?Math.min(1,v.casting):0;
      guard(dt,active&&(v.state===4||invocation>0||pulse>0));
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
      hall.dispose();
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
