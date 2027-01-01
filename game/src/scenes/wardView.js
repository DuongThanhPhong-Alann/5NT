import * as T from 'three';
import {vec} from '../world/celestialArt.js';
import {ease,elements,palette} from '../world/altar.js';
import {castingTime} from '../world/depths/energy.js';
import {shadowTint,wardTime} from '../world/depths/ward.js';
import {eclipseTime} from '../world/umbra/eclipse.js';
import {fieldTime} from '../world/umbra/eclipseField.js';

// The chamber and the landscape use different coordinate systems. Cut to the
// actual outdoor scene for the second half, without moving the player, changing
// physics, or letting the aerial lens affect camera collision on the next tick.
export class WardView {
  constructor(w){
    this.w=w;
    const panel=this.panel=document.createElement('section');
    panel.hidden=true;
    panel.className='altar-panel cinematic ward-shot';
    panel.innerHTML='<div class="eclipse-status"><small></small><div></div></div><div class="altar-phase"><span></span><div></div></div><button type="button">Trở về nhân vật</button>';
    this.stage=panel.querySelector('small');
    this.gems=panel.querySelector('.eclipse-status div');
    this.caption=panel.querySelector('span');
    this.bar=panel.querySelector('.altar-phase div');
    this.exit=panel.querySelector('button');
    this.exit.onclick=()=>this.stop();
    w.mountEl.after(panel);
  }
  start(caster,target){
    const w=this.w,ward=w.activeKingdom.ward;
    this.shot={caster,target,ward,room:w.interior,pos:w.playerPos.clone()};
    this.panel.classList.toggle('eclipse-shot',ward.i===5);
    this.exit.textContent='Trở về nhân vật';
    if(ward.i===5){
      this.gems.replaceChildren(...ward.sites.map(({d})=>{
        const symbol=document.createElement('i');
        symbol.style.setProperty('--tone','#'+d.light.toString(16));
        symbol.title=d.palace;
        return symbol;
      }));
    }
    this.panel.style.setProperty('--tone','#'+(palette[ward.i]??shadowTint).toString(16));
    w.bannerEl.classList.add('hidden');
  }
  stop(){
    this.shot?.ward.cancel?.();
    this.shot=null;
    this.panel.hidden=true;
    this.panel.style.removeProperty('--scene-fade');
  }
  draw(){
    const w=this.w;
    const scene=w.defense.altarView.chamber?.scene??w.scene;
    if(!w.composer)return w.renderer.render(scene,w.camera);
    const pass=w.composer.passes[0],original=pass.scene;
    try{
      pass.scene=scene;
      w.composer.render();
    }finally{
      pass.scene=original;
    }
  }
  render(){
    if(!this.shot)return this.draw();
    const {room,ward,caster,target,pos}=this.shot;
    const w=this.w,k=w.activeKingdom,{camera,scene,playerRig,footShadow}=w;
    const dark=ward.i===5;
    const casting=room?.v.casting;
    if(ward!==k?.ward||room!==w.interior||w.travelling||(!casting&&!ward.running)||
        (ward.running&&pos.distanceToSquared(w.playerPos)>3)||w.defense.altarView.blocked()){
      this.stop();
      return this.draw();
    }
    const {send,arrival,link,seal,closed,end}=wardTime;
    const age=ward.running?ward.age:-1;
    const outside=dark||age>=send-.06;
    this.panel.hidden=false;
    if(!dark){
      const title=elements[ward.i];
      this.caption.textContent=age<0?'Truyền phép vào '+title+' Thạch':
        age<send?'Địa mạch mạnh lên':age<arrival?'Địa mạch truyền năng lượng đến các trụ':
        age<link?'Các trụ đồng loạt thức tỉnh':age<seal?'Liên kết các trụ đá':
        age<closed?'Kết giới đang khép lại':'Kết giới '+title+' đã hoàn thành';
      this.bar.style.width=100*(age<0?0:(castingTime.arrival+age)/(castingTime.arrival+end))+'%';
    }
    const before=camera.clone(),fog=scene.fog,back=scene.background;
    const visible=playerRig.group.visible,shadow=footShadow?.visible,land=k.root.visible;
    try{
      playerRig.group.visible=!outside&&caster===playerRig.group;
      if(footShadow)footShadow.visible=playerRig.group.visible;
      if(dark){
        this.eclipse(ward,age);
      }else if(outside){
        if(room)room.root.visible=false;
        k.root.visible=true;
        this.landscape(ward,age);
        const fogColor=k.skyConfig.fog;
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
        focus.y=8.7;
        const distance=25;
        camera.zoom=Math.min(1,camera.aspect/.82);
        const angle=1.12+.12*ease(0,send,age);
        camera.position.copy(focus).addScaledVector(radial,Math.cos(angle)*distance)
          .addScaledVector(side,Math.sin(angle)*distance);
        camera.position.y+=2.9;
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
  eclipse(ward,age){
    const {camera,scene,activeKingdom:k}=this.w;
    const {length,finale,end}=eclipseTime;
    const {arrival,resonance,release,seal,closed}=fieldTime;
    const a=age-finale;
    const site=ward.active??ward.sites[0];
    const {d,scale}=site;
    this.exit.textContent=a>=closed?'Trở về nhân vật':k.progress.ward?'Dừng tái hiện':'Dừng nghi thức';
    this.panel.style.setProperty('--tone','#'+d.light.toString(16));
    this.bar.style.width=100*age/end+'%';
    for(const [j,gem] of Array.from(this.gems.children).entries()){
      gem.classList.toggle('lit',j<ward.activated);
    }
    scene.background=new T.Color(0x281339);
    if(a<0){
      const elapsed=age%length;
      this.stage.textContent=d.i===5?'I · Khai trận':'II · Thức tỉnh pha lê';
      this.caption.textContent=d.name+' · '+d.palace;
      const fade=1-ease(0,.21,elapsed)+ease(length-.19,length,elapsed);
      this.panel.style.setProperty('--scene-fade',fade*.83);
      const move=ease(0,length,elapsed);
      const focus=d.point(-2.77*scale,0,5.99*scale);
      camera.zoom=Math.min(1,camera.aspect/1.08);
      const pan=d.i%2?move:1-move;
      const height=d.i===1||d.i===4?4.85:6.37;
      camera.position.copy(d.point((3.82+2.74*pan)*scale,(17.6-2.83*move)*scale,(height+2.68*move)*scale));
      camera.lookAt(focus);
      scene.fog=new T.FogExp2(0x291b3b,.012);
      return;
    }
    this.stage.textContent=a<resonance?'III · Hội tụ':'IV · Kết giới bóng tối';
    this.caption.textContent=a<arrival?'Năm luồng phép về Hắc Nguyệt Điện':
      a<resonance?'Pha lê trung tâm tiếp nhận năng lượng':
      a<release?'Sáu pha lê cộng hưởng':a<seal?'Hắc Nguyệt Điện phóng thích năng lượng':
      a<closed?'Kết giới bao phủ vương quốc':'Vương quốc Hắc Ám đã được bảo vệ';
    this.panel.style.setProperty('--scene-fade',.83*(1-ease(0,.25,a)));
    const yaw=-.19+a*.088;
    if(ward.close){
      const focus=ward.origin;
      const distance=19.3-1.84*(a-resonance);
      const pitch=1.04+.08*(a-resonance);
      camera.zoom=Math.min(1,camera.aspect/1.05);
      camera.position.copy(focus).addScaledVector(vec(Math.sin(yaw)*Math.cos(pitch),
        Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)),distance);
      camera.lookAt(focus);
      scene.fog=new T.FogExp2(0x281339,.0052);
      return;
    }
    ward.horizon.visible=true;
    const r=k.boundaryRadius;
    const rise=ease(release,closed-.66,a);
    const fit=Math.max(1,(.97-.25*rise)/camera.aspect);
    const pitch=1.25-.76*rise;
    const distance=r*(1.95+2.04*rise)*fit;
    const focus=vec(0,48+690*rise,70*(1-rise));
    camera.far=Math.max(5600,r*9*fit);
    camera.near=2;
    camera.position.copy(focus).addScaledVector(vec(Math.sin(yaw)*Math.cos(pitch),
      Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)),distance);
    camera.lookAt(focus);
    scene.fog=new T.FogExp2(0x281339,.35/distance);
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
    const h=ward.i===2?.78:.19;
    const focus=origin.clone().lerp(vec(0,r*(-.054+(h+.1)*rise),0),spread);
    const distance=r*(.31+2.37*spread+rise*h*1.22)*fit;
    const pitch=1.08-.49*rise;
    camera.position.copy(focus).addScaledVector(vec(Math.sin(yaw)*Math.cos(pitch),
      Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)),distance);
    camera.lookAt(focus);
  }
}
