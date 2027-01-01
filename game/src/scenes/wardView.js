import * as T from 'three';
import {vec} from '../world/celestialArt.js';
import {ease,elements,palette} from '../world/altar.js';
import {castingTime} from '../world/depths/energy.js';
import {shadowTint,wardTime} from '../world/depths/ward.js';

// The chamber and the landscape use different coordinate systems. Cut to the
// actual outdoor scene for the second half, without moving the player, changing
// physics, or letting the aerial lens affect camera collision on the next tick.
export class WardView {
  constructor(w){
    this.w=w;
    const panel=this.panel=document.createElement('section');
    panel.hidden=true;
    panel.className='altar-panel cinematic ward-shot';
    panel.innerHTML='<div class="altar-phase"><span></span><div></div></div><button type="button">Trở về nhân vật</button>';
    this.caption=panel.querySelector('span');
    this.bar=panel.querySelector('.altar-phase div');
    panel.querySelector('button').onclick=()=>this.stop();
    w.mountEl.after(panel);
  }
  start(caster,target){
    const w=this.w,ward=w.activeKingdom.ward;
    this.shot={caster,target,ward,room:w.interior,pos:w.playerPos.clone()};
    this.panel.style.setProperty('--tone','#'+(palette[ward.i]??shadowTint).toString(16));
    w.bannerEl.classList.add('hidden');
  }
  stop(){
    this.shot=null;
    this.panel.hidden=true;
  }
  draw(){
    const w=this.w;
    if(w.composer)w.composer.render();
    else w.renderer.render(w.scene,w.camera);
  }
  render(){
    if(!this.shot)return this.draw();
    const {room,ward,caster,target,pos}=this.shot;
    const w=this.w,k=w.activeKingdom,{camera,scene,playerRig,footShadow}=w;
    const dark=ward.i===5;
    const casting=dark?k?.shadow?.casting:room?.v.casting;
    if(ward!==k?.ward||room!==w.interior||w.travelling||(!casting&&!ward.running)||
        (ward.running&&pos.distanceToSquared(w.playerPos)>3)||w.defense.altarView.blocked()){
      this.stop();
      return this.draw();
    }
    const {send,arrival,link,seal,closed,end}=wardTime;
    const age=ward.running?ward.age:-1;
    const outside=age>=send-.06;
    const title=dark?'Hắc Ám':elements[ward.i];
    const phase=age<0?(dark?'Truyền phép vào ba Hắc Thạch':'Truyền phép vào '+title+' Thạch'):
      age<send?(dark?'Hắc Thạch hội tụ':'Địa Tâm thức tỉnh'):
      age<arrival?(dark?'Ám mạch lan khắp lãnh thổ':'Địa mạch truyền năng lượng đến các trụ'):
      age<link?'Các trụ đồng loạt thức tỉnh':age<seal?'Liên kết các trụ đá':
      age<closed?'Kết giới đang khép lại':'Kết giới '+title+' đã hoàn thành';
    this.panel.hidden=false;
    this.caption.textContent=phase;
    this.bar.style.width=100*(age<0?0:(castingTime.arrival+age)/(castingTime.arrival+end))+'%';
    const before=camera.clone(),fog=scene.fog,back=scene.background;
    const visible=playerRig.group.visible,shadow=footShadow?.visible,land=k.root.visible;
    try{
      playerRig.group.visible=!outside&&caster===playerRig.group;
      if(footShadow)footShadow.visible=playerRig.group.visible;
      if(outside){
        if(room)room.root.visible=false;
        k.root.visible=true;
        this.landscape(ward,age);
        const fogColor=dark?0x281339:k.skyConfig.fog;
        const density=.42/Math.max(320,camera.position.length());
        scene.background=new T.Color(fogColor);
        scene.fog=new T.FogExp2(fogColor,density);
      }else{
        const feet=caster.position;
        const radial=feet.clone().sub(target).setY(0);
        if(radial.lengthSq()<.01)radial.z=1;
        radial.normalize();
        const side=vec(-radial.z,0,radial.x);
        const focus=feet.clone().lerp(target,.51);
        focus.y=dark?target.y-2.26:8.7;
        const distance=dark?19:25;
        camera.zoom=Math.min(1,camera.aspect/(dark?1.18:.82));
        const angle=dark?.23:1.12+.12*ease(0,send,age);
        camera.position.copy(focus).addScaledVector(radial,Math.cos(angle)*distance)
          .addScaledVector(side,Math.sin(angle)*distance);
        camera.position.y+=dark?7:2.9;
        camera.lookAt(focus);
      }
      camera.updateProjectionMatrix();
      this.draw();
    }finally{
      camera.copy(before);
      scene.fog=fog;
      scene.background=back;
      k.root.visible=land;
      ward.horizon.visible=false;
      if(room)room.root.visible=true;
      playerRig.group.visible=visible;
      if(footShadow)footShadow.visible=shadow;
    }
  }
  landscape(ward,age){
    const {camera,activeKingdom:k}=this.w;
    const {posts,origin}=ward,{scale}=posts;
    const r=k.boundaryRadius,fit=Math.max(1,1.18/camera.aspect);
    const {arrival,link,seal,closed}=wardTime;
    camera.far=Math.max(5600,r*9*fit);
    camera.near=2;
    if(age>arrival-.42&&age<link){
      const {pos,angle}=posts.outer[1];
      const yaw=angle+1.74+(age-arrival)*.42;
      const aim=pos.clone().add(vec(0,20*scale,0));
      camera.position.copy(aim).addScaledVector(vec(Math.sin(yaw),.29,Math.cos(yaw)),scale*54*fit);
      camera.lookAt(aim);
      return;
    }
    ward.horizon.visible=true;
    const spread=ease(wardTime.send,arrival,age);
    const rise=ease(seal-.3,closed,age);
    const yaw=-.42+age*.105;
    const h=ward.i===5||ward.i===2?.78:.19;
    const focus=origin.clone().lerp(vec(0,r*(-.054+(h+.1)*rise),0),spread);
    const distance=r*(.31+2.37*spread+rise*h*1.22)*fit;
    const pitch=1.08-.49*rise;
    camera.position.copy(focus).addScaledVector(vec(Math.sin(yaw)*Math.cos(pitch),
      Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)),distance);
    camera.lookAt(focus);
  }
}
