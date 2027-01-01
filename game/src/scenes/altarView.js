import { Vector3 } from 'three';
import { ELEMENTS } from '../data/loreData.js';
import { centerZ,elements,ritualColors,ritualNames,vertices,stationDistance,stationFloor,ritualReach,STABLE,WEAK,ease,stoneAge,depthShot,depthRadius,ritualScene,ritualTime as times } from '../world/altar.js';
import { soundEngine } from '../audio/soundEngine.js';
import { origins } from '../world/sacredBeasts.js';
import '../styles/altar.css';

const color=i=>'#'+ritualColors[i].toString(16).padStart(6,'0');
const label=n=>Math.floor(n)+'%';
const altarRange=p=>Math.hypot(p.x,p.z-centerZ)<87;
const title=i=>i===5?'Bạch Nguyên Thạch':elements[i]+' Thạch';
const castNames=Object.values(ELEMENTS).sort((a,b)=>a.stoneIndex-b.stoneIndex).map(el=>el.defaultName);
const V=(...args)=>new Vector3(...args);
const depthCut=times.wide-1.06;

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
      <div class="altar-list">${ritualNames.map((name,i)=>`
        <button type="button" style="--tone:${color(i)}" title="${name} · ${title(i)}">
          <i></i><span>${name}</span><em><small></small></em><b></b>
        </button>`).join('')}</div>
      <div class="altar-status"></div>
      <button type="button" class="altar-cast" hidden>Bắn Tia Phép Thuật</button>
      <button class="altar-lore" hidden></button>
      <div class="altar-phase" hidden><span></span><div></div></div>`;
    this.w.mountEl.after(panel);
    this.core=panel.querySelector('header b');
    this.fill=panel.querySelector('.altar-meter span');
    this.status=panel.querySelector('.altar-status');
    this.phase=panel.querySelector('.altar-phase');
    this.cast=panel.querySelector('.altar-cast');
    this.cast.onclick=()=>{
      const item=this.w.nearestInteractable;
      if(item?.type==='sanctum'&&item.index<5)this.start(item.index);
    };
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
    const scene=r&&ritualScene(r.age);
    const current=r?(scene?.index??-1):(w.nearestInteractable?.type==='sanctum'?w.nearestInteractable.index:-1);
    this.core.textContent=label(a.core);
    this.fill.style.width=a.core+'%';
    this.rows.forEach(({row,bar,number},i)=>{
      row.disabled=!!r||w.currentRegion!=='capital';
      row.classList.toggle('invoked',!!r&&stoneAge(r.age,i)>=0);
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
    this.cast.hidden=!!r||current<0||current===5;
    this.lore.hidden=!!r;
    if(!r) {
      this.lore.disabled=current<0;
      this.lore.textContent=current<0?'Chọn một đá để đến gần':'Cội nguồn · '+title(current);
    }
    this.phase.hidden=!r;
    if(r){
      const age=r.age;
      if(scene){
        const {index,elapsed}=scene;
        const action=elapsed<times.weapon?castNames[index]:
          elapsed<times.summon?'Thức tỉnh vũ khí':
          elapsed<times.launch?origins[index][2]:
          elapsed<times.arrival?'Truyền phép vào đá '+ritualNames[index]:
          'Đá '+ritualNames[index]+' đã thức tỉnh';
        this.phase.firstElementChild.textContent=(index+1)+'/5 · '+(elapsed<times.weapon?ritualNames[index]+' · ':castNames[index]+' · ')+action;
      }else if(age<times.flow){
        this.phase.firstElementChild.textContent=age<depthCut?'Địa Tâm truyền phép vào '+title(r.index):
          age<times.lastHit?'Năm mạch Địa Tâm tiếp sức cho Ngũ Hành':'Năm đá nguyên tố đã nhận đủ phép';
      }else{
        this.phase.firstElementChild.textContent=age<times.collect?'Ngũ Hành truyền phép vào đá trắng':
          age<times.burst?'Nạp Bạch Nguyên Thạch':'Kết giới Liên Hoa';
      }
      this.phase.lastElementChild.style.width=Math.min(100,age/times.end*100)+'%';
    }
  }

  place(index){
    const w=this.w;
    const {x,z}=vertices[index];
    const yaw=Math.atan2(x,z);
    const radial=V(x,0,z).normalize();
    w.playerPos.set(0,1.5,centerZ).addScaledVector(radial,stationDistance-1.3)
      .addScaledVector(V(radial.z,0,-radial.x),5.6);
    w.isFlying=w.wingGroup.visible=false;
    w._syncFlightControls();
    w.camYaw=yaw+1.59;
    w.playerFacing=w.camYaw+Math.PI;
    w.camDist=9;
    w.camPitch=.17;
    this.preview();
  }

  preview(){
    const w=this.w;
    this.finishShot();
    this.overview={pos:w.playerPos.clone(),mode:w.cameraMode,region:w.currentRegion};
  }

  start(index) {
    const w=this.w;
    if(this.blocked()||!this.here())return;
    const v=vertices[index];
    const pos=w.playerPos;
    const target=V(v.x,1.5,centerZ+v.z);
    const dx=target.x-pos.x,dz=target.z-pos.z;
    if(Math.hypot(dx,dz)>ritualReach||Math.abs(pos.y-target.y)>3.2)return;
    const altar=this.defense.sim.altar;
    if(!altar.begin(index))return;
    w.bannerEl.classList.add('hidden');
    this.overview=null;
    this.origin=pos.clone();
    this.shot=altar.ritual;
    this.viewMode=w.cameraMode;
    this.normalZoom=w.camera.zoom;
    this.launched=-1;
    this.depthLaunch=0;
    w.playerFacing=Math.atan2(dx,dz);
    w.attackAnim=w.attackAnimMax=2.12;
    w.skillAnimType='channel';
    w.skillMove=w.castView=null;
    this.refresh();
  }

  finishShot(){
    if(!this.shot)return;
    const w=this.w;
    this.shot=null;
    this.panel.classList.remove('cinematic');
    if(w.camera.zoom!==this.normalZoom){
      w.camera.zoom=this.normalZoom;
      w.camera.updateProjectionMatrix();
    }
    w.playerRig.group.visible=w.cameraMode!=='first';
    if(w.cameraMode==='first'){
      w._snapCameraImmediate();
    }
  }

  camera(){
    this.panorama=0;
    const w=this.w;
    const d=this.defense.sim;
    const r=d.altar.ritual;
    const here=this.here();
    if(this.overview){
      const {pos,mode,region}=this.overview;
      if(!r&&here&&region===w.currentRegion&&mode===w.cameraMode&&
        !w.isDragging&&!w.isFlying&&pos.distanceToSquared(w.playerPos)<.25){
        const center=V(0,0,centerZ);
        const distance=Math.max(1,1.35/w.camera.aspect);
        w.playerRig.group.visible=false;
        if(w.footShadow)w.footShadow.visible=false;
        w.camera.position.copy(center).addScaledVector(V(0,107,103),distance);
        w.camera.lookAt(center.clone().add(V(0,7,0)));
        return;
      }
      this.overview=null;
      w.playerRig.group.visible=w.cameraMode!=='first';
    }
    if(!here||!r){
      if(!here)this.panel.hidden=true;
      this.finishShot();
      return;
    }
    const {age}=r;
    if(this.shot!==r)return;
    if(w.isDragging || w.cameraMode!==this.viewMode || w.isFlying || this.blocked() || d.vision>0 ||
       this.origin.distanceToSquared(w.playerPos)>1){
      this.finishShot();
      return;
    }
    const scene=ritualScene(age);
    w.playerRig.group.visible=false;
    if(w.footShadow)w.footShadow.visible=false;
    this.panel.classList.add('cinematic');
    const camera=w.camera;
    const center=V(0,0,centerZ);
    const {summon,launch,arrival,finale,collect,burst,dome,end,sceneLength}=times;
    const blend=ease(0,.32,age)*(1-ease(end-1.2,end,age));
    let shot,look,fade=0,fit=1;
    if(scene){
      const {index:i,elapsed:t}=scene;
      if(t>=launch&&this.launched!==i){
        this.launched=i;
        soundEngine.playMagicBeamSFX(origins[i][0]);
      }
      const v=vertices[i];
      const radial=V(v.x,0,v.z).normalize();
      const feet=center.clone().addScaledVector(radial,stationDistance);
      feet.y+=stationFloor;
      const forward=radial.negate();
      const right=V(forward.z,0,-forward.x);
      const position=(x,y,z)=>{
        const p=feet.clone().addScaledVector(right,x).addScaledVector(forward,z);
        p.y+=y;
        return p;
      };
      // Begin with the hero entering. Arc to the weapon side early enough
      // that the whole flight, including its first frame, is seen in profile.
      const reveal=ease(summon-.46,launch-.22,t);
      const follow=ease(launch,arrival+.46,t);
      const angle=[-.48,-.32,-.44,-.59,-.39][i]+.083*t;
      const close=position(10.2*Math.sin(angle),[4.2,5.4,4.1,3.9,3.6][i]-t*.31,10.55*Math.cos(angle));
      const height=[9,10,9.3,10.1,9.1][i]+4.7;
      const wide=position(23.3+Math.sin(i*2.2),height+follow,7.8+follow*2.7);
      shot=close.lerp(wide,reveal);
      look=position(0,2.48,-.44).lerp(position(0,6.05,3.26+follow*1.1),reveal);
      fit=(.92+.64*reveal)/camera.aspect;
      fade=Math.max(i?1-ease(0,.34,t):0,ease(sceneLength-.45,sceneLength-.02,t));
    }else if(age<times.depthEnd){
      const first=depthShot(r.index,r.index);
      const cue=age>=times.wide?2:age>=first.launch?1:0;
      if(cue>this.depthLaunch){
        this.depthLaunch=cue;
        soundEngine.playMagicBeamSFX(origins[r.index][0]);
      }
      if(age<depthCut){
        // A side view keeps the sunken source on the left and its matching
        // receiver on the right, regardless of the player's starting sector.
        const {x,z}=vertices[r.index],radial=V(x,0,z).normalize();
        const side=V(radial.z,0,-radial.x);
        const reveal=ease(finale+.48,first.launch+.76,age);
        const track=ease(first.launch,first.arrival,age);
        look=center.clone().addScaledVector(radial,depthRadius-14*reveal-6*track);
        look.y=-1+5*reveal+2*track;
        shot=look.clone().addScaledVector(side,20-2*reveal).addScaledVector(radial,-5+7*track);
        // Rise above the two blue spires between the well and the plinth.
        shot.y=22+23*reveal;
        fit=(1.14+.39*reveal)/camera.aspect;
        fade=Math.max(1-ease(finale,finale+.35,age),ease(depthCut-.31,depthCut,age));
      }else{
        // Match the old convergence shot exactly as the apertures close.
        const zoom=ease(times.depthHold,times.depthEnd,age);
        shot=V(10,148,centerZ+48).lerp(V(0,225,centerZ+31),1-zoom);
        look=V(0,6*zoom,centerZ);
        fit=1.15/camera.aspect;
        fade=1-ease(depthCut,depthCut+.34,age);
      }
    }else{
      const focus=ease(collect+.92,burst+.5,age);
      shot=V(10,148,centerZ+48).lerp(V(7,28,centerZ+39),focus);
      look=V(0,6,centerZ).lerp(V(0,16,centerZ),focus);
      const rise=ease(burst-.2,dome,age);
      shot.lerp(V(132,217,centerZ+771),rise);
      look.lerp(V(0,274,centerZ),rise);
      const panorama=ease(dome-.25,dome+1.96,age);
      const turn=(age-dome)*.12-.22;
      shot.lerp(V(Math.sin(turn)*2050,1610,Math.cos(turn)*2050),panorama);
      look.lerp(V(0,42,0),panorama);
      this.panorama=Math.max(rise*.44,panorama)*blend;
      fit=(1.15+.26*panorama)/camera.aspect;
    }
    this.panel.style.setProperty('--scene-fade',String(fade));
    // Adjust the lens for tall screens without passing through the central gem.
    const zoom=this.normalZoom*(1-blend*(1-1/Math.max(1,fit)));
    if(camera.zoom!==zoom){
      camera.zoom=zoom;
      camera.updateProjectionMatrix();
    }
    const frame=w._thirdPersonFrame();
    camera.position.copy(frame.safePos.lerp(shot,blend));
    camera.lookAt(frame.lookTarget.lerp(look,blend));
  }
}
