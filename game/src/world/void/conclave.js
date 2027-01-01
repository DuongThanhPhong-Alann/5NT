import * as T from 'three';
import {soundEngine} from '../../audio/soundEngine.js';
import {stream} from '../aether.js';
import {ease,ritualColors,ritualNames} from '../altar.js';
import {group,mist,runes,sculpt,tau,vec} from '../celestialArt.js';
import {heroes,ritualHero} from '../ritualParty.js';
import {equipEnvoy} from '../envoyRelics.js';
import {wards} from '../umbra/terrain.js';
import {sovereign} from '../umbra/figures.js';
import {gate,passage} from './passage.js';

export const sealTime=Object.freeze({
  capital:3.7,umbra:7.46,returning:11.22,arrival:13.42,cast:13.94,contact:15.53,lock:17.06,end:20.65
});

function pedestal(k,i,tint,monster){
  const dark=i>=heroes.length,d=wards[i-heroes.length];
  const a=(i-2.5)*tau/(heroes.length+wards.length), x=30.4*Math.sin(a),z=30.4*Math.cos(a);
  const base=group(k.root,x,0,z),art=sculpt(base,.41);
  const name=dark?d.name:heroes[i].defaultName;
  base.name='Bục · '+name;
  base.rotation.y=a+Math.PI;
  const metal=dark?d.metal:0xf2d595;
  for(const [r,y,h,c] of [[3.98,.18,.36,0x423954],[3.73,.44,.17,metal],[3.45,.94,.84,0x2f233d],
    [3.6,1.39,.18,metal],[3.43,1.62,.31,0x221c36]]){
    art.disc(c,0,y,0,r,h,r,16);
  }
  for(let n=0;n<16;n++){
    const angle=tau*n/16;
    art.gem(n%2?tint:metal,3.39*Math.sin(angle),.93,3.39*Math.cos(angle),.24,.39,.16,0,angle);
  }
  art.ring(tint,0,1.79,0,3.23,.068);
  art.finish();
  k.colliders.push({x,z,r:3.65,top:1.78});
  const color='#'+tint.toString(16).padStart(6,'0');
  k.poiMarkers.push({x,z,label:name,isNPC:true,color});
  const title=dark?d.title:'Người giữ đá '+ritualNames[i];
  const actor=dark?sovereign(d):null;
  const rig=actor?.rig??ritualHero(i);
  const figure=actor?.group??rig.group;
  const relic=!dark&&i>=5?equipEnvoy(rig,heroes[i].id):null;
  base.add(figure);
  figure.position.y=1.79;
  figure.traverse(obj=>{
    if(obj.isLight)obj.visible=false;
    obj.castShadow=false;
  });
  const circle=group(base,0,1.85,0),line=sculpt(circle);
  const letters=runes(circle,2.73,.04,tint,30);
  for(const r of [1.4,2.23,3.24])line.ring(tint,0,0,0,r,.036);
  const point=j=>[2.24*Math.sin(tau*j/8),.028,2.24*Math.cos(tau*j/8)];
  for(let j=0;j<8;j++)line.bar(tint,point(j),point(j+3),.033);
  const ink=line.finish().material;
  ink.emissive.setHex(tint);
  const sparks=mist(circle,3,7,tint,82);
  const sky=vec(x,59,z),open=gate(k.root,sky,tint,4.61);
  const feet=vec(x,1.92,z),palm=vec();
  const chain=monster.chains[i%monster.chains.length];
  const target=chain.from.clone();
  const {returning,arrival,cast,contact,lock}=sealTime;
  const gift=stream(k.root,i,tint,1.02,false,{launch:returning+.54,arrival,hold:cast+.37});
  const spell=stream(k.root,i,tint,.68,false,{launch:cast,arrival:contact,hold:lock+.39});
  gift.obj.name='Tiếp nhận · '+name;
  spell.obj.name='Gia trì · '+name;
  circle.name='Pháp trận · '+name;
  const greet=vec(x,0,z).multiplyScalar(1.168);
  k.interactables.push({type:'lore_spot',label:'Hỏi chuyện '+name,pos:greet,radius:3.2,
    speaker:name,role:title,lines:[dark?'Sáu lãnh chúa sẽ mở lối cho ánh sáng từ những trụ đá Nhật Thực.':
      'Ta giữ vị trí của hệ '+ritualNames[i]+'. Khi vòng phép mở, sức mạnh từ Thánh Đô sẽ vượt qua cánh cổng trên bục này.']});
  return {figure,name,circle,gift,spell,update(t,age,dt){
    const phase=t+i*.51, rise=ease(.13+i*.076,1.67+i*.076,age)*(1-ease(lock+.58,lock+2,age));
    const power=ease(arrival-.52,cast,age)*(1-ease(lock,lock+1.84,age));
    if(actor){
      actor.animate(phase,rise*.59);
      figure.scale.setScalar(d.i===5?2.36:1.86);
    }
    else{
      figure.position.y=1.79+.023*Math.sin(phase*2);
      rig.cape.rotation.x=-.1-.33*rise+.043*Math.sin(phase*2.9);
      rig.ponytailPivot.rotation.x=.076*Math.sin(phase*2.1)+.18*rise;
    }
    for(const s of [-1,1]){
      const arm=s===1?rig.rightArm:rig.leftArm;
      arm.rotation.x=-.26-rise*1.97+.063*Math.sin(phase*2.1);
      arm.rotation.z=s*(.24+rise*.96-power*.83);
    }
    relic?.update(phase,rise,power);
    circle.visible=rise>0;
    circle.scale.setScalar(Math.max(.001,rise));
    circle.rotation.y=t*.33;
    sparks.rotation.y=-t*.94;
    sparks.material.size=.086;
    sparks.material.opacity=.46+power*.48;
    ink.emissiveIntensity=1.72+power*1.4;
    letters.rotation.z=-.82*t;
    open(t,ease(returning,returning+.58,age)*(1-ease(cast,cast+.56,age)));
    gift.update(sky,feet,1.24,age,dt);
    if(age>cast&&age<lock+1){
      if(relic)relic.tip.getWorldPosition(palm);
      else rig.rightArm.localToWorld(palm.fromArray(rig.rightArm.userData.grip));
      k.root.worldToLocal(palm);
      target.copy(chain.from).add(monster.root.position);
    }
    spell.update(palm,target,1,age,dt);
  }};
}

function sealPanel(w){
  const panel=document.createElement('section');
  panel.className='altar-panel void-seal';
  panel.hidden=true;
  panel.innerHTML=`<header><i></i><span>Vực Hư Không</span><b></b></header>
    <button type="button" class="altar-cast">Gia cố phong ấn</button>
    <button type="button" class="explore">Khám phá tế đàn</button>
    <div class="altar-phase" hidden><span></span><div></div></div>`;
  w.mountEl.after(panel);
  return panel;
}

export function conclave(k,w,monster,animate){
  const panel=sealPanel(w),button=panel.querySelector('button'),phase=panel.querySelector('.altar-phase');
  const status=panel.querySelector('b');
  const {capital,umbra,returning,arrival,cast,contact,lock,end}=sealTime;
  const colors=[...ritualColors,...wards.map(d=>d.light)];
  const actors=colors.map((c,i)=>pedestal(k,i,c,monster));
  const white=vec(0,66,0),core=vec(0,30.37,2.72);
  const arch=gate(k.root,white,0xffeccc,10);
  const column=stream(k.root,14,0xfff3e2,2.05,false,{launch:returning+.54,arrival,hold:lock});
  column.obj.name='Bạch Nguyên Thạch · Tâm ấn';
  const binding=group(k.root,0,24,0);
  const bands=[10,22,35].map((y,i)=>runes(binding,12+i*3,y-24,0xffdfa3,60));
  const item={type:'seal',label:'Gia cố phong ấn',pos:vec(),radius:k.boundaryRadius};
  k.interactables.push(item);
  const portal=group(k.root,0,2.7,50.7);
  const returnGate=runes(portal,2.61,0,0xffdf97,28,true);
  k.interactables.push({type:'return_capital',pos:vec(0,0,50.7),radius:3.25,label:'Trở về Thánh Đô'});
  k.poiMarkers.push({x:0,z:50.7,label:'Cổng về Thánh Đô',color:'#fff1bd'});
  const origin=vec();
  let age=-1,source=null,overview=false,originalZoom=null;
  function lens(fit){
    if(fit&&originalZoom===null)originalZoom=w.camera.zoom;
    if(originalZoom===null)return;
    const zoom=originalZoom*(fit?Math.min(1,w.camera.aspect/1.64):1);
    if(w.camera.zoom!==zoom){
      w.camera.zoom=zoom;
      w.camera.updateProjectionMatrix();
    }
    if(!fit)originalZoom=null;
  }
  function clearSource(){
    source?.dispose();
    source=null;
  }
  function cancel(){
    clearSource();
    age=-1;
    lens(false);
    panel.hidden=true;
    overview=false;
    panel.classList.remove('overlook');
    w.playerRig.group.visible=w.cameraMode!=='first';
    panel.classList.remove('cinematic');
  }
  function preview(){
    overview=true;
    origin.copy(w.playerPos);
  }
  function start(){
    if(age>=0||w.travelling||w.isFlying||w.defense.altarView.blocked()||w.currentRegion!=='void')return;
    age=0;
    preview();
    w.skillMove=w.castView=null;
    w.bannerEl.classList.add('hidden');
    soundEngine.playTeleportChargeSFX('kim');
  }
  button.onclick=start;
  panel.querySelector('.explore').onclick=()=>{
    overview=false;
    lens(false);
    w._snapCameraImmediate();
  };
  return {monster,actors,item,panel,column,get source(){return source;},get age(){return age;},
    preview,start,cancel,dispose(){cancel();panel.remove();},
    update(t,dt){
      const blocked=w.defense.altarView.blocked(),moved=w.isFlying||origin.distanceToSquared(w.playerPos)>1;
      if(age>=0&&(blocked||moved))cancel();
      if(w.isDragging||moved)overview=false;
      if(age>=0){
        const prev=age;
        age+=dt;
        if([capital+.47,umbra+.47,returning+.54,cast].some(at=>prev<at&&age>=at))
          soundEngine.playMagicBeamSFX(age>=umbra&&age<returning?'umbra':'kim');
        if(prev<lock&&age>=lock){
          w.voidSeal=true;
          w._saveProgress();
          soundEngine.playTeleportChargeSFX('tho');
        }
        if(age>=end){
          cancel();
          preview();
          w._showToast('Đã gia cố cả mười xiềng xích.');
        }
      }
      const running=age>=0;
      panel.hidden=blocked||w.isFlying;
      panel.classList.toggle('overlook',overview&&!running);
      panel.classList.toggle('cinematic',running);
      button.hidden=running;
      phase.hidden=!running;
      const state=w.voidSeal?'Đã gia cố':'10 xiềng xích';
      if(status.textContent!==state)status.textContent=state;
      const force=ease(contact,lock,age)*(1-ease(lock+.8,end,age));
      animate(t,force,w.voidSeal);
      returnGate.rotation.z=.37*t;
      for(const actor of actors)actor.update(t,age,dt);
      core.y=30.37+monster.root.position.y;
      column.update(white,core,1.3,age,dt);
      arch(t,ease(returning,returning+.53,age)*(1-ease(lock,lock+.55,age)));
      binding.visible=force>0||w.voidSeal;
      binding.scale.setScalar(1.1-.29*force);
      bands.forEach((m,i)=>{
        m.rotation.z=t*(i%2?-.36:.41);
        m.material.opacity=.22+.65*force;
      });
      lens(running||overview);
      if(!running&&!overview)return;
      const camera=w.camera;
      const frame=(x,y,z,tx,ty,tz)=>{
        camera.position.set(x,y,z);
        camera.lookAt(tx,ty,tz);
      };
      if(running){
        const cue=age<capital?'Mười bốn người giữ ấn khai trận':
          age<umbra?'Thánh Đô · Chín viên đá mở cổng':
          age<returning?'Hắc Ám · Sáu trụ đá xuyên không':
          age<cast?'Hai vương quốc tiếp sức':
          age<lock?'Truyền phép vào mười xiềng xích':'Phong ấn Hư Không đã được gia cố';
        if(phase.firstElementChild.textContent!==cue)phase.firstElementChild.textContent=cue;
        phase.lastElementChild.style.width=age/end*100+'%';
        const fade=Math.max(...[capital,umbra,returning,contact].map(at=>1-ease(0,.18,Math.abs(age-at))));
        panel.style.setProperty('--scene-fade',String(fade));
        w.playerRig.group.visible=false;
        if(w.footShadow)w.footShadow.visible=false;
        if(age>=capital&&age<returning){
          const dark=age>=umbra;
          if(source?.dark!==dark){
            clearSource();
            source=passage(w,dark);
          }
          source.update(t,age-(dark?umbra:capital),dt);
          return;
        }
        clearSource();
        if(age<capital){
          const pull=ease(.86,3.48,age);
          frame(1+9*pull,7+71*pull,16+64*pull,0,3.8+18*pull,30*(1-pull));
        }else if(age<contact){
          const arc=(age-returning)*.115-.31;
          frame(94*Math.sin(arc),58-(age-returning)*5,94*Math.cos(arc),0,26,0);
        }else{
          const pull=ease(lock,end,age);
          frame(11-11*pull,28-12*pull,49+23*pull,0,26-4*pull,0);
        }
      }else frame(0,16,72,0,22,0);
    }
  };
}
