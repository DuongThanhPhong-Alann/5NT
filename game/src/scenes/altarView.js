import { Vector3 } from 'three';
import { centerZ,elements,palette,vertices,STABLE,WEAK,ease,ritualTime as times } from '../world/altar.js';
import { soundEngine } from '../audio/soundEngine.js';
import { origins } from '../world/sacredBeasts.js';
import '../styles/altar.css';

const color=i=>'#'+palette[i].toString(16).padStart(6,'0');
const label=n=>Math.floor(n)+'%';
const altarRange=p=>Math.hypot(p.x,p.z-centerZ)<87;
const title=i=>i===5?'Bạch Nguyên Thạch':elements[i]+' Thạch';
const V=(...args)=>new Vector3(...args);

export class AltarView {
  constructor(defense) {
    this.defense=defense;
    this.w=defense.game;
    const panel=this.panel=document.createElement('section');
    panel.className='altar-panel';
    panel.hidden=true;
    panel.innerHTML=`
      <header><i></i><span>Bạch Nguyên Thạch</span><b></b></header>
      <div class="altar-meter"><span></span></div>
      <div class="altar-list">${elements.map((name,i)=>`
        <button type="button" style="--tone:${color(i)}" title="Đến gần ${name} Thạch">
          <i></i><span>${name}</span><em><small></small></em><b></b>
        </button>`).join('')}</div>
      <div class="altar-status"></div>
      <button class="altar-lore" hidden></button>
      <div class="altar-phase" hidden><span></span><div></div></div>`;
    this.w.mountEl.after(panel);
    this.core=panel.querySelector('header b');
    this.fill=panel.querySelector('.altar-meter span');
    this.status=panel.querySelector('.altar-status');
    this.phase=panel.querySelector('.altar-phase');
    this.lore=panel.querySelector('.altar-lore');
    this.rows=[...panel.querySelectorAll('.altar-list button')].map((row,i)=>{
      row.onclick=()=>{
        if(!this.blocked()&&!defense.sim.altar.ritual && this.here())
          this.w.travelToRegion('capital','stone-'+i);
      };
      return {row,bar:row.querySelector('small'),number:row.querySelector('b')};
    });
    this.lore.onclick=()=>{
      const item=this.w.nearestInteractable;
      if(!this.blocked()&&this.here()&&item?.type==='sanctum' && !defense.sim.altar.ritual)
        defense.interact({type:'inscription',index:item.index});
    };
  }

  here(){
    const w=this.w;
    return !w.interior && w.currentRegion==='capital' && altarRange(w.playerPos);
  }
  blocked(){
    const w=this.w;
    return w.teleportLock||w.travelling||w.campaign.busy||w.holoMap?.active||
      [w.wardrobeModal,w.codexModal,w.worldMapModal,w.dialogueModal].some(m=>m&&!m.classList.contains('hidden'));
  }
  refresh(){
    const w=this.w, a=this.defense.sim.altar;
    this.panel.hidden=!this.here()||this.blocked();
    if(this.panel.hidden)return;
    const r=a.ritual;
    const current=r?.index??(w.nearestInteractable?.type==='sanctum'?w.nearestInteractable.index:-1);
    this.core.textContent=label(a.core);
    this.fill.style.width=a.core+'%';
    this.rows.forEach(({row,bar,number},i)=>{
      row.disabled=!!r;
      row.classList.toggle('selected',current===i);
      row.classList.toggle('depleted',a.levels[i]<WEAK);
      row.classList.toggle('charged',a.boost[i]>0);
      bar.style.width=a.levels[i]+'%';
      number.textContent=label(a.levels[i]);
    });
    const weakest=title(a.levels.indexOf(a.weakest));
    const failing=a.hearts.levels.findIndex(n=>n<WEAK);
    this.status.textContent=failing>=0?'Địa Tâm '+elements[failing]+' suy yếu · M':a.fortified?'✧ Gia cố hoàn chỉnh':a.weakest<WEAK?
      weakest+' · Mất ổn định':'Cần nạp '+weakest+' đến '+STABLE+'%';
    this.lore.hidden=!!r;
    if(!r) {
      this.lore.disabled=current<0;
      this.lore.textContent=current<0?'Chọn một đá để đến gần':'Cội nguồn · '+title(current);
    }
    this.phase.hidden=!r;
    if(r){
      const age=r.age;
      this.phase.firstElementChild.textContent=age<times.contact?'Truyền phép':age<times.launch?
        'Đánh thức '+title(r.index):age<times.burst?'Hội tụ tại Bạch Nguyên Thạch':
        r.reconnected?'Tái kết nối kết giới':'Gia cố kết giới';
      this.phase.lastElementChild.style.width=Math.min(100,age/times.end*100)+'%';
    }
  }

  place(index){
    const w=this.w;
    const {x,z}=vertices[index];
    const yaw=Math.atan2(x,z);
    w.playerPos.set(x*1.14,1.5,centerZ+z*1.14);
    w.playerFacing=yaw+Math.PI;
    w.isFlying=w.wingGroup.visible=false;
    w._syncFlightControls();
    w.camYaw=yaw+.39;
    w.camDist=17;
    w.camPitch=.24;
    this.defense.pan=0;
  }

  start(index) {
    const w=this.w;
    if(this.blocked()||!this.here())return;
    const v=vertices[index];
    const pos=w.playerPos;
    const dx=v.x-pos.x,dz=centerZ+v.z-pos.z;
    if(Math.hypot(dx,dz)>9 || Math.abs(pos.y-1.5)>3.2)return;
    const altar=this.defense.sim.altar;
    if(!altar.begin(index))return;
    this.origin=pos.clone();
    this.shot=altar.ritual;
    this.defense.pan=0;
    w.playerFacing=Math.atan2(dx,dz);
    w.attackAnim=w.attackAnimMax=2.12;
    w.skillAnimType='channel';
    w.skillMove=w.castView=null;
    soundEngine.playMagicBeamSFX(origins[index][0]);
    this.refresh();
  }

  camera(){
    this.panorama=0;
    const w=this.w;
    const d=this.defense.sim;
    const r=d.altar.ritual;
    if(!this.here()){
      this.panel.hidden=true;
      this.shot=null;
      return;
    }
    if(!r)return;
    const {age,index}=r;
    const v=vertices[index];
    const origin=this.origin;
    if(age<2.06 && origin && origin.distanceToSquared(w.playerPos)<.9 && !w.isFlying){
      const arm=w.playerRig.leftArm;
      const k=ease(0,.34,age)*(1-ease(1.59,2.06,age));
      const pitch=Math.atan2(7.1,Math.hypot(v.x-origin.x,centerZ+v.z-origin.z));
      arm.rotation.x+=( -Math.PI/2-pitch-arm.rotation.x)*k;
      arm.rotation.z*=1-k*.92;
    }
    this.defense.city.alignHand(d);
    if(this.shot!==r)return;
    if(w.isDragging || w.cameraMode!=='third' || w.isFlying || this.blocked() || d.vision>0 ||
       origin.distanceToSquared(w.playerPos)>1){
      this.shot=null;
      return;
    }
    // Observe the hand from one side, follow the moving impulse into the
    // central stone, then pull above the dome. Movement always returns control.
    const camera=w.camera;
    const scale=Math.max(1,1.17/camera.aspect);
    const source=V(v.x,10,centerZ+v.z), target=V(0,16,centerZ);
    const radial=V(v.x/53,0,v.z/53);
    const side=V(-radial.z,0,radial.x);
    const actorSide=origin.clone().sub(source).setY(0).normalize();
    const normal=V(-actorSide.z,0,actorSide.x);
    if(normal.dot(side)<0)normal.negate();
    const shot=source.clone().addScaledVector(actorSide,8).addScaledVector(normal,16*scale).setY(7.3);
    const look=source.clone().lerp(origin,.32);
    const follow=ease(1.8,4.45,age), along=ease(2.33,times.arrival,age);
    const at=source.clone().lerp(target,along);
    shot.lerp(at.clone().addScaledVector(side,31*scale).addScaledVector(radial,17).setY(24+along*4),follow);
    look.lerp(at,follow);
    const rise=ease(4.78,6.11,age);
    shot.lerp(V(-49,136,centerZ+139*scale),rise);
    look.lerp(V(0,18,centerZ),rise);
    const panorama=ease(5.88,7.58,age);
    shot.lerp(V(Math.sin(age*.14)*480,1140*scale,1440*Math.max(1,1.35/camera.aspect)),panorama);
    look.lerp(V(0,60,0),panorama);
    const blend=ease(0,.47,age)*(1-ease(9.09,times.end,age));
    this.panorama=panorama*blend;
    const frame=w._thirdPersonFrame();
    camera.position.copy(frame.safePos.lerp(shot,blend));
    camera.lookAt(frame.lookTarget.lerp(look,blend));
  }
}
