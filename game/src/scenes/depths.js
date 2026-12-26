import * as T from 'three';
import {WorldPhysics3D} from '../world/physics3D.js';
import {group,vec,runes,mist} from '../world/celestialArt.js';
import {gemstone,sanctuaryLight} from '../world/gemstone.js';
import {pillar,stream} from '../world/aether.js';
import {palette,elements,ease} from '../world/altar.js';
import {realms,guardianStates,Vigil,reserve} from '../world/depths/energy.js';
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
    <button type="button" class="altar-lore">Ngắm Thánh Thú</button>`;
  w.mountEl.after(panel);
  const value=panel.querySelector('b'),bar=panel.querySelector('span');
  const state=panel.querySelector('.altar-status'),msg=panel.querySelector('p'),capital=panel.querySelector('small');
  const observe=panel.querySelector('button');
  return {panel,observe,refresh(v,d){
    panel.hidden=!!w.dialogueQueue||!w.worldMapModal.classList.contains('hidden')||
      !w.wardrobeModal.classList.contains('hidden')||!w.codexModal.classList.contains('hidden');
    value.textContent=Math.floor(v.power*100)+'%';
    bar.style.width=100*v.output+'%';
    state.textContent=realms[i][2]+' · '+guardianStates[v.state];
    capital.textContent='Thánh Đô · '+elements[i]+' '+Math.floor(d.altar.levels[i])+'%'+
      (d.altar.boost[i]>0?' · +'+Math.ceil(d.altar.boost[i])+' giây':'');
    msg.textContent=v.recharge?'Giữ vị trí để truyền phép':v.casting>0?'Đang cấp lại năng lượng cho vương quốc':
      v.state===4?'Thánh Thú đang giữ mạch. Hãy nạp đá ở chính điện.':
      d.altar.hearts.levels[i]<80?'Đến gần đá giữa điện để phục hồi.':
      plans[i].hint;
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
  const {gem,u}=gemstone(fx,i,light);
  gem.scale.setScalar(1.31);
  gem.position.set(0,12,0);
  const guardianLink=stream(fx,i,c,true), hand=stream(fx,i,c,true);
  guardianLink.obj.visible=true;
  const anchor=vec(),bolts=circuit(fx,c);
  for(let k=0;k<5;k++){
    const a=k*Math.PI*.4;
    bolts.line([[0,12,0],[2*Math.sin(a),7,2*Math.cos(a)],[1.2*Math.sin(a+.91),5,1.2*Math.cos(a+.91)],
      [0,3.8,0],[4*Math.sin(a),3.7,4*Math.cos(a)]],.17);
  }
  const discharge=bolts.finish(7);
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
    {type:'heart',label:'Truyền phép · Phục hồi '+elements[i]+' Thạch',pos:vec(0,0,0),radius:12.6},
    {type:'relay',label:west+' · Chuyển '+reserve+'% sang Thánh Đô',pos:vec(...plan.relay.at(-1)),radius:7.8},
    {type:'summon',label:east+' · Gọi '+beastName,pos:vec(...plan.summon.at(-1)),radius:7.8},
    {type:'watch',label:'Cảm nhận nhịp thở · '+beastName,pos:beast.root.position.clone(),radius:i===4?15:11}
  ];
  const hud=inscription(w,i);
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
    use(item){
      releaseCamera();
      if(v.casting>0)return;
      if(item.type==='heart'&&v.start()){
        w.skillMove=w.castView=null;
        w.playerFacing=Math.atan2(-w.playerPos.x,-w.playerPos.z);
        w.attackAnim=w.attackAnimMax=1.84;
        w.skillAnimType='channel';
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
      const event=v.tick(dt,range,beast.root.position.distanceTo(pos),invocation);
      if(event==='cancel')w._showToast('Đã rời tế đàn · Truyền phép bị ngắt');
      if(event==='restore'){
        soundEngine.playSleepChime();
        w._showToast('Mạch '+elements[i]+' đã nối lại · Năng lượng đang lan khắp vương quốc');
        w._saveProgress();
      }
      if(!approached&&range<23){
        approached=true;
        w._showToast(beastName+' ngẩng đầu · Đến gần viên đá để truyền phép');
      }
      if(clock>=nextHUD||event){hud.refresh(v,simulation);nextHUD=clock+.16;}
      const age=4-v.casting;
      const pulse=Math.max(ease(1.17,1.58,age)*(1-ease(2.64,4,age)),Math.min(1,invocation*.71));
      const p=v.output;
      const reacting=v.state===4||invocation>0||v.casting>0;
      temple.update(t,dt,v,pulse);
      beast.update(t,dt,v,pos);
      light.update(fx);
      gem.rotation.y+=dt*(.082+.09*p+.54*pulse);
      gem.position.y=12+.29*Math.sin(t*1.41)+.78*pulse;
      u.spin.value=gem.rotation.y;
      u.charge.value=p;
      u.shine.value=pulse;
      u.shock.value=ease(1.4,2.34,age);
      u.clock.value+=dt*(.28+p*1.21+pulse*2.3);
      torch.intensity=45+440*p+740*pulse;
      bounce.intensity=240+380*p+300*v.wake;
      discharge(dt,p,pulse);
      seal.rotation.z+=dt*(.1+p*.25+pulse);
      seal.material.opacity=.24+.73*p;
      wave.visible=v.casting>0&&age>1.4||invocation>0;
      wave.scale.setScalar(.73+2.91*(invocation>0?1-invocation%2.5/2.5:ease(1.4,4,age)));
      wave.material.opacity=wave.visible?Math.min(1,Math.max(.1,v.casting,invocation)):0;
      guard(dt,v.state===4||invocation>0||v.casting>1.4);
      aura.position.copy(beast.face);
      aura.position.y-=4;
      aura.rotation.y=t*(.26+i*.042);
      aura.material.size=reacting?.39:.16;
      rays.forEach((beam,k)=>beam(temple.lights[k],t,.12*p+.12*p*Math.sin(t+k)**2+.45*pulse));
      guardianLink.update(beast.link,gem.position,reacting?1.25:.56*p,false,1.16,dt);
      guardianLink.u.clock.value=clock*(.72+i*.06);
      hand.obj.visible=v.casting>0&&age<1.89;
      if(hand.obj.visible){
        const arm=w.playerRig.leftArm;
        arm.rotation.x=T.MathUtils.lerp(arm.rotation.x,-2.32,ease(0,.24,age)*(1-ease(1.51,1.89,age)));
        arm.localToWorld(anchor.fromArray(arm.userData.grip));
        hand.update(anchor,gem.position,1,true,age*.79,dt);
        u.contact.value.copy(anchor).sub(gem.position).normalize();
      }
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
      hud.panel.remove();
      beast.skeleton.dispose();
      u.facets.value.dispose();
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
