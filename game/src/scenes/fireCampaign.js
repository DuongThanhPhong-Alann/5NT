import { soundEngine } from '../audio/soundEngine.js';
import * as THREE from 'three';
import { FIRE_QUESTS } from '../data/fireQuests.js';
import { ELEMENTS } from '../data/loreData.js';
import { releaseObject } from '../graphics/sceneTools.js';
import { buildCouncil, buildQuestModel } from '../world/fireQuestModels.js';
import { ritualEffect } from '../world/magicEffects.js';
import { EMBER_START, FINAL_STEP, STONE_STEP } from '../progress/schema.js';

export class FireCampaign {
  constructor(world) {
    this.world = world;
    this.completed = this.stage = 0;
    this.replay = false;
    this.beat = document.getElementById('forge-beat');
    this.guide = document.getElementById('quest-guide');
    this.guide.addEventListener('click', () => this.navigate());
    this.counter = document.getElementById('quest-counter');
    this.item = document.getElementById('quest-item');
    this.distance = document.getElementById('quest-distance');
    this.marker = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: 0xffce52 });
    const pointer = new THREE.Mesh(new THREE.OctahedronGeometry(0.29), mat);
    pointer.scale.y = 1.56;
    this.marker.add(pointer);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.49,0.034,6,24),mat);
    ring.rotation.x = Math.PI/2;
    this.marker.add(ring);
    world.scene.add(this.marker);
  }

  get quest() { return FIRE_QUESTS[this.completed]; }
  get objective() { return this.quest?.steps?.[this.stage] ?? this.quest; }
  get focus() {
    const point = this.target.pos.clone();
    const o = this.objective;
    point.y += ({ bat:2.18, well:0.93, flower:1.12, cart:1.35, ore:1.16, forge:1.58 })[o.prop] ??
      (o.npc || o.prop === 'council' ? 1.5 : 1.93);
    return point;
  }
  get forged() { return this.completed === FINAL_STEP || this.replay; }
  get busy() { return !!this.effect; }
  get inReach() {
    return !!this.target && this.world.playerPos.distanceTo(this.target.pos) <= this.target.radius;
  }
  get relic() {
    if (this.completed >= EMBER_START && this.completed < STONE_STEP) {
      const embers = FIRE_QUESTS.slice(EMBER_START, this.completed).filter(q => q.ember);
      return 'Lửa làng · ' + embers.length + '/5' + (embers.length ? ' · ' + embers.at(-1).ember : '');
    }
    if (this.forged) return 'Đá Lửa đã khảm · ' + ELEMENTS.hoa.weapons[4].name;
    if (this.completed >= STONE_STEP) return 'Đang giữ Viên Đá Lửa · Thái Dương Viêm Tinh';
    if (this.completed >= 13) return 'Hành trang · Hắc diện thạch và chuông đồng';
    if (this.completed >= 10) return 'Hành trang · Chuông đồng';
    if (this.completed >= 1) return 'Hành trang · Thư cháy dở';
    return '';
  }

  render() {
    const q = this.quest, w = this.world;
    this.counter.textContent = Math.min(this.completed+1,FINAL_STEP) + ' / ' + FINAL_STEP;
    w.questTitleEl.textContent = q?.title || 'Bình minh trên Ngũ Hỏa Sơn';
    const hint = document.createElement('li');
    hint.textContent = q?.hint || 'Đã hoàn thành chương Đá Lửa. Chiến binh Hỏa đã nhận thần cung.';
    w.questStepsEl.replaceChildren(hint);
    this.item.textContent = this.relic;
    if (q?.steps) {
      const stage = document.createElement('li');
      stage.textContent = (this.stage+1) + '/' + q.steps.length + ' · ' + this.objective.action;
      w.questStepsEl.append(stage);
    }
    this.guide.disabled = this.busy;
    this.lastDistance = null;
    this.distance.textContent = '';
    if (!q) {
      this.guide.textContent = 'Chơi lại 20 nhiệm vụ Năm bếp lửa';
      return;
    }
    this.guide.textContent = q.region !== w.currentRegion
      ? (q.region === 'hoa' ? 'Đến Vương Quốc Hỏa' : 'Về Thánh Đô')
      : q.requires && w.hero.elementId !== q.requires ? 'Nhập vai chiến binh Hỏa' : 'Đến gần mục tiêu';
  }

  cancelEffect() {
    if (this.effect) releaseObject(this.effect.root);
    this.effect = null;
    this.beat.hidden = true;
    this.guide.disabled = false;
  }

  refresh() {
    const w = this.world, q = this.quest;
    this.cancelEffect();
    if (this.npc?.marker) this.npc.marker.visible = true;
    this.npc = null;
    this.beatTime = this.beatValue = 0;
    if (this.model) releaseObject(this.model);
    this.model = null;
    this.target = null;
    this.marker.visible = false;
    this.render();
    const hearths = w.activeKingdom?.hearths;
    if (hearths) {
      const restored = FIRE_QUESTS.slice(EMBER_START,this.completed).filter(step => step.ember).length;
      hearths.flames.forEach((flame,i) => { flame.visible = i < restored; });
      hearths.sun.visible = restored === hearths.flames.length;
    }
    if (!q || q.region !== w.currentRegion) return;
    if (q.arrival) {
      this.present(q);
      return;
    }
    const o = this.objective;
    this.npc = o.npc && w.interactables.find(it => it.id === o.npc);
    if (this.npc?.marker) this.npc.marker.visible = false;
    const point = o.npc ? this.npc?.pos.clone() :
      new THREE.Vector3(o.at[0], q.region === 'capital' ? 3.6 : w._getGroundHeight(...o.at), o.at[1]);
    if (!point) return;
    const skill = o.skill !== undefined && w.hero.element.skills[o.skill];
    this.target = { type: 'fire_story', pos: point, radius: 5.2, label: o.action + (skill ? ' · ' + skill.key : ''), step: this.completed };
    if (o.prop && o.prop !== 'council') {
      this.model = buildQuestModel(o.prop);
      this.model.position.copy(point);
      w.scene.add(this.model);
    }
    this.tick(0);
  }

  tick(t, dt = 0) {
    const hearths = this.world.activeKingdom?.hearths;
    if (hearths) {
      hearths.sun.rotation.z = t*0.21;
      hearths.flames.forEach((fire,i) => {
        fire.scale.y = 1 + 0.26*Math.sin(7*t+i*2.4) + 0.09*Math.sin(13*t+i);
        fire.rotation.y = t*1.7+i;
      });
    }
    if (!this.target) return;
    const w = this.world, point = this.target.pos;
    const d = w.playerPos.distanceTo(point);
    if (this.quest.prop === 'council' && d < 32 && !this.model) {
      this.model = buildCouncil(w.hero.elementId);
      this.model.position.copy(point);
      w.scene.add(this.model);
    }
    if (this.model) this.model.visible = d < 105;
    const { prop } = this.objective;
    if (prop === 'bat') {
      this.model.position.y = point.y + 0.17*Math.sin(t*4.2);
      this.model.rotation.y = Math.atan2(w.playerPos.x-point.x, w.playerPos.z-point.z);
      for (const wing of this.model.children) {
        if (wing.name !== 'wing') continue;
        wing.rotation.y = Math.sin(t*4.2)*0.52*wing.scale.x;
        wing.rotation.z = Math.cos(t*4.2)*0.28*wing.scale.x;
      }
    }
    const near = this.inReach;
    this.marker.visible = d < 185 && !w.dialogueQueue && !this.busy;
    this.beat.hidden = !(this.quest.timing && near && !this.busy && !w.dialogueQueue);
    if (!this.beat.hidden) {
      this.beatTime += dt;
      this.beatValue = 0.5 - 0.5*Math.cos(this.beatTime*(1.85+this.stage*0.22));
      this.beat.firstElementChild.style.left = (100*this.beatValue)+'%';
    }
    if (this.npc?.rig && near) {
      this.npc.rig.group.lookAt(w.playerPos.x, point.y, w.playerPos.z);
    }
    const label = this.busy ? 'Đang thi triển…' :
      this.quest.requires && w.hero.elementId !== this.quest.requires ? 'Nhập vai chiến binh Hỏa' :
      near ? this.target.label : 'Đến gần mục tiêu';
    if (this.guide.textContent !== label) this.guide.textContent = label;
    if (this.effect) {
      this.animateAction(dt);
      return;
    }
    this.marker.position.copy(point);
    this.marker.position.y += (prop === 'bat' ? 4.5 : 3.55) + Math.sin(t*3)*0.13;
    this.marker.rotation.y = t*1.8;
    const dist = Math.round(d);
    if (this.lastDistance !== dist) {
      this.distance.textContent = dist + ' m';
      this.lastDistance = dist;
    }
  }

  drawMap(ctx, scale, cx, cz) {
    if (!this.target) return;
    const dx = (this.target.pos.x-cx)*scale, dz = (this.target.pos.z-cz)*scale;
    const k = Math.min(1, 70 / Math.max(1, Math.hypot(dx,dz)));
    ctx.save();
    ctx.translate(84+dx*k,84+dz*k);
    ctx.rotate(Math.PI/4);
    ctx.strokeStyle = '#441824';
    ctx.lineWidth = 2;
    ctx.fillStyle = '#ffcd49';
    ctx.fillRect(-4,-4,8,8);
    ctx.strokeRect(-4,-4,8,8);
    ctx.restore();
  }

  navigate() {
    const w = this.world, q = this.quest;
    if (this.busy || !w.running || w.dialogueQueue || w.teleportLock || w.orbBeamInProgress || w.travelling) return;
    if (!q) {
      this.completed = EMBER_START;
      this.replay = true;
      this.refresh();
      w._saveProgress();
      return;
    }
    w.questBoxEl.classList.remove('mobile-open');
    if (q.region !== w.currentRegion) {
      w.travelToRegion(q.region);
      return;
    }
    if (q.arrival) return this.present(q);
    if (q.requires && w.hero.elementId !== q.requires) this.switchToFire();
    if (!this.target) return;
    if (this.inReach) return this.interact(this.target);
    const p = this.target.pos;
    // Place the player on the walkable surface, facing the objective. Never spawn inside a wall.
    for (let n=0; n<16; n++) {
      const yaw = n*Math.PI/8;
      const x = p.x + Math.sin(yaw)*3.65, z = p.z + Math.cos(yaw)*3.65;
      const y = w.physics.getSupportHeight(x,z,p.y,w._getGroundHeight(x,z));
      if (Math.abs(y-p.y)>1.1 || w.physics.collidesHorizontal(x,z,y)) continue;
      const eye = new THREE.Vector3(x,y+1.5,z);
      const aim = p.clone();
      aim.y += 1.5;
      if (w.physics.clampCameraPosition(eye,aim).distanceTo(aim)>0.4) continue;
      w.bannerEl.classList.add('hidden');
      w.castView = null;
      w.playerPos.set(x,y,z);
      w.playerVelY = 0;
      w.isGrounded = true;
      w.skillMove = null;
      w.isFlying = w.isSwimming = w.isSitting = false;
      w.wingGroup.visible = false;
      w.btnFlyToggle?.classList.remove('active-mode');
      w.btnMobileFly?.classList.remove('active-mode');
      w.camYaw = yaw;
      w.playerFacing = yaw+Math.PI;
      w.camPitch = 0.11;
      w.camDist = w.camera.aspect < 0.9 ? 7.8 : 5.8;
      w.introPanTimer = 0;
      w._resetInput();
      w._updateZoneStreaming();
      w._snapCameraImmediate();
      this.tick(0);
      w._updateInteractables();
      w._saveProgress();
      return;
    }
    w._showToast('Hãy đi theo dấu kim cương vàng trên bản đồ.');
  }

  switchToFire() {
    const w = this.world, el = ELEMENTS.hoa;
    w.hero = { element: el, elementId: el.id, name: el.defaultName, gender: el.primaryGender,
      weaponTier: 4, weapon: el.weapons[3], useAltGender: false };
    w.selectedOutfit = null;
    w.cooldowns.fill(0);
    w._spawnHero(w.hero);
    w._setupHUD(w.hero);
    this.render();
  }

  interact(item) {
    const w = this.world, q = this.quest;
    if (!q || this.busy || item !== this.target || w.dialogueQueue || !this.inReach) return;
    const { skill } = this.objective;
    if (skill !== undefined) {
      if (w.cooldowns[skill] > 0) {
        w._showToast('Chiêu ' + w.hero.element.skills[skill].key + ' sẽ sẵn sàng sau ' + w.cooldowns[skill].toFixed(1) + ' giây.');
      } else w._castSkill(skill);
      return;
    }
    if (q.timing && Math.abs(this.beatValue-0.5)>0.14) {
      soundEngine.playTone({freq:140,endFreq:65,duration:0.23});
      w._showToast('Trượt nhịp! Gõ khi vạch trắng đi qua dải vàng.');
      return;
    }
    if (q.requires && w.hero.elementId !== q.requires) {
      w._openDialogue('Vulcan', 'Xưởng rèn Ngũ Hỏa Sơn', ['Hãy để chiến binh Hỏa tự tay khảm đá vào cung.'], null, null, {
        label: 'Nhập vai chiến binh Hỏa',
        onClick: () => { w._closeDialogue(); this.switchToFire(); w._saveProgress(); }
      });
      return;
    }
    if (q.choices) {
      w._openDialogue('Câu đố', q.title, [q.question]);
      w.dialogueQueue.choosing = true;
      w.dialogueActions.replaceChildren();
      q.choices.forEach((text,index) => {
        const btn = document.createElement('button');
        btn.className = 'dialogue-next-btn';
        btn.textContent = text;
        btn.onclick = () => {
          w._closeDialogue();
          if (index === q.answer) this.beginAction();
          else w._openDialogue('Gợi ý', q.title, [q.retry]);
        };
        w.dialogueActions.append(btn);
      });
      return;
    }
    this.beginAction();
  }

  aimSkill(index) {
    if (this.inReach && this.objective.skill === index) {
      this.faceTarget();
      return true;
    }
    return false;
  }

  faceTarget() {
    const w = this.world, p = this.target.pos;
    w.playerFacing = Math.atan2(p.x-w.playerPos.x, p.z-w.playerPos.z);
    w.camYaw = w.playerFacing - Math.PI;
    w.camPitch = 0.12;
    w.introPanTimer = 0;
  }

  beginAction() {
    const w = this.world, o = this.objective;
    const talking = o.npc || o.prop === 'council';
    const receive = !!((this.quest.ember && (!this.quest.steps || this.stage === this.quest.steps.length-1)) || ['ore','stone','flower','cart'].includes(o.prop) || o.npc === 'light_herald');
    const kind = ['ore','bat'].includes(o.prop) ? 'rock' : ['valve','well','flower'].includes(o.prop) ? 'water' : o.prop;
    const color = kind === 'water' ? 0x6deaff : talking || receive ? 0xffc055 : w.hero.element.colorHex;
    this.faceTarget();
    w.bannerEl.classList.add('hidden');
    w._resetInput();
    w.questBoxEl.classList.remove('mobile-open');
    if (o.skill === undefined) {
      w.attackAnim = w.attackAnimMax = 0.72;
      w.skillAnimType = this.quest.timing ? 'slam' : 'thrust';
      soundEngine.playTone({freq:310,endFreq:760,duration:0.42,gain:0.08});
    }
    const hand = w.playerRig.rightArm.localToWorld(new THREE.Vector3(0,-0.61,0));
    const useSkillBeam = o.skill === 2 && w.hero.elementId === 'hoa';
    const fx = ritualEffect(hand,this.focus,color,kind,receive,useSkillBeam);
    this.effect = { ...fx, age:0, duration:talking ? 0.72 : o.skill >= 3 ? 2.25 : o.skill !== undefined ? 1.55 : 1.18 };
    w.scene.add(fx.root);
    this.guide.disabled = true;
    this.marker.visible = false;
    this.beat.hidden = true;
  }

  animateAction(dt) {
    const w = this.world, fx = this.effect, q = this.quest, { prop } = this.objective;
    if (w.travelling || w.currentRegion !== q.region) return this.cancelEffect();
    fx.age += dt;
    const p = Math.min(1,fx.age/fx.duration);
    w.playerRig.rightArm.localToWorld(fx.from.set(0,-0.61,0));
    const u = fx.update(p);
    if (u>0 && !fx.hit) {
      fx.hit = true;
      if (prop === 'bell' || q.timing) {
        const notes = prop === 'bell' ? [784,784,392] : [440,660,880];
        notes.forEach((freq,i) => soundEngine.playTone({freq,duration:0.5,gain:0.11,delay:[0,0.12,0.35][i]}));
      } else if (prop==='bat' || prop==='ore') {
        w.cameraShake = 0.2;
        soundEngine.playNoiseBurst({duration:0.44,gain:0.19,filterFreq:410,filterType:'lowpass'});
      } else soundEngine.playHarvestSFX();
    }
    const moving = this.model?.userData.moving;
    if (moving) {
      if (prop==='cart') moving.rotation.x = -u*1.8;
      if (prop==='well') moving.scale.y = 1+0.64*Math.sin(u*Math.PI);
      if (prop==='flower') moving.scale.setScalar(0.62+0.52*u);
      if (prop==='lantern'||prop==='brazier') moving.scale.setScalar(0.26+u*0.95);
      if (prop==='bell') moving.rotation.z = Math.sin(17*u)*0.56*(1-u);
      if (prop==='valve'||prop==='seal'||prop==='stone') moving.rotation.z = u*Math.PI*2;
      if (prop==='bat'||prop==='ore') {
        this.model.rotation.z = Math.sin(u*32)*0.13*(1-u);
        this.model.scale.setScalar(1-0.95*u*u);
      }
    }
    if (p < 1) return;
    this.cancelEffect();
    if (q.steps && this.stage+1 < q.steps.length) {
      this.stage++;
      this.refresh();
      w._saveProgress();
      w._showToast('✓ ' + this.stage + '/' + q.steps.length + ' · ' + this.objective.action);
    } else this.present(q);
  }

  present(q) {
    const w = this.world;
    w._resetInput();
    w.questBoxEl.classList.remove('mobile-open');
    w.toastEl.classList.add('hidden');
    w.bannerEl.classList.add('hidden');
    const lines = q.lines.map(([speaker, text]) => {
      const el = ELEMENTS[speaker];
      const name = speaker === w.hero.elementId ? w.hero.name : el?.defaultName || speaker;
      return { speaker: name, role: el ? el.name + ' · ' + q.title : q.title,
        text: speaker === w.hero.elementId ? text.replace(el.defaultName, () => name) : text,
        portrait: el && { img: el.primaryArt, color: el.color, tag: el.name }, id: speaker };
    });
    w._openDialogue('', q.title, lines, () => {
      if (this.quest !== q || w.currentRegion !== q.region || !w.running) return;
      if (q.npc === 'light_herald') w.questState.talkedHerald = true;
      this.stage = 0;
      this.completed++;
      if (this.replay && this.completed === STONE_STEP-1) {
        this.completed = FINAL_STEP;
        this.replay = false;
        w._showToast('Năm bếp đã sáng trở lại. Bạn vẫn giữ thần cung.');
      } else if (this.completed === FINAL_STEP) {
        w.hero.weapon = ELEMENTS.hoa.weapons[4];
        w.hero.weaponTier = 5;
        w._spawnHero(w.hero);
        w._setupHUD(w.hero);
        w.cameraShake = 0.34;
        soundEngine.playSkillSFX('hoa', 3);
        w._showToast('Đã khảm Thái Dương Viêm Tinh! Trang bị ' + w.hero.weapon.name);
      }
      this.refresh();
      w._saveProgress();
      if (this.quest) w._showToast('✓ ' + q.title + ' · Tiếp theo: ' + this.quest.title);
    });
  }
}
