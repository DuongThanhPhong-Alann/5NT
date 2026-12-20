import { soundEngine } from '../audio/soundEngine.js';
import * as THREE from 'three';
import { FIRE_QUESTS } from '../data/fireQuests.js';
import { ELEMENTS } from '../data/loreData.js';
import { releaseObject } from '../graphics/sceneTools.js';
import { buildCouncil, buildQuestModel } from '../world/fireQuestModels.js';
import { FINAL_STEP, STONE_STEP } from '../progress/schema.js';

export class FireCampaign {
  constructor(world) {
    this.world = world;
    this.completed = 0;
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
  get forged() { return this.completed === FINAL_STEP; }
  get relic() {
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
    this.guide.hidden = !q;
    this.lastDistance = null;
    this.distance.textContent = '';
    if (!q) return;
    this.guide.textContent = q.region !== w.currentRegion
      ? (q.region === 'hoa' ? 'Đến Vương Quốc Hỏa' : 'Về Thánh Đô')
      : q.requires && w.hero.elementId !== q.requires ? 'Nhập vai chiến binh Hỏa' : 'Đến gần mục tiêu';
  }

  refresh() {
    const w = this.world, q = this.quest;
    if (this.model) releaseObject(this.model);
    this.model = null;
    this.target = null;
    this.marker.visible = false;
    this.render();
    if (!q || q.region !== w.currentRegion) return;
    if (q.arrival) {
      this.present(q);
      return;
    }
    const point = q.npc ? w.interactables.find(it => it.id === q.npc)?.pos.clone() :
      new THREE.Vector3(q.at[0], q.region === 'capital' ? 3.6 : w._getGroundHeight(...q.at), q.at[1]);
    if (!point) return;
    this.target = { type: 'fire_story', pos: point, radius: 5.2, label: q.action, step: this.completed };
    if (q.prop && q.prop !== 'council') {
      this.model = buildQuestModel(q.prop);
      this.model.position.copy(point);
      w.scene.add(this.model);
    }
    this.tick(0);
  }

  tick(t) {
    if (!this.target) return;
    const w = this.world, point = this.target.pos;
    const d = w.playerPos.distanceTo(point);
    if (this.quest.prop === 'council' && d < 32 && !this.model) {
      this.model = buildCouncil(w.hero.elementId);
      this.model.position.copy(point);
      w.scene.add(this.model);
    }
    if (this.model) this.model.visible = d < 105;
    if (this.quest.prop === 'bat') {
      for (const wing of this.model.children) {
        if (wing.name === 'wing') wing.rotation.y = Math.sin(t*4.2)*0.52*wing.scale.x;
      }
    }
    this.marker.visible = d < 185 && !w.dialogueQueue;
    this.marker.position.copy(point);
    this.marker.position.y += (this.quest.prop === 'bat' ? 4.5 : 3.55) + Math.sin(t*3)*0.13;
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
    if (!q || !w.running || w.dialogueQueue || w.teleportLock || w.orbBeamInProgress || w.travelling) return;
    w.questBoxEl.classList.remove('mobile-open');
    if (q.region !== w.currentRegion) {
      w.travelToRegion(q.region);
      return;
    }
    if (q.arrival) return this.present(q);
    if (q.requires && w.hero.elementId !== q.requires) this.switchToFire();
    if (!this.target) return;
    const p = this.target.pos;
    // Place the player on the walkable surface, facing the objective. Never spawn inside a wall.
    for (let n=0; n<16; n++) {
      const yaw = n*Math.PI/8;
      const x = p.x + Math.sin(yaw)*3.65, z = p.z + Math.cos(yaw)*3.65;
      const y = w.physics.getSupportHeight(x,z,p.y,w._getGroundHeight(x,z));
      if (Math.abs(y-p.y)>1.1 || w.physics.collidesHorizontal(x,z,y)) continue;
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
    if (!q || !this.target || item.step !== this.completed || w.dialogueQueue ||
        w.playerPos.distanceTo(this.target.pos) > this.target.radius) return;
    if (q.skill !== undefined) {
      w._showToast(q.hint);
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
          if (index === q.answer) this.present(q);
          else w._openDialogue('Gợi ý', q.title, [q.retry]);
        };
        w.dialogueActions.append(btn);
      });
      return;
    }
    this.present(q);
  }

  onSkill(index, origin) {
    if (this.target && this.quest.skill === index && origin.distanceTo(this.target.pos) <= this.target.radius) {
      this.present(this.quest);
    }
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
      this.completed++;
      if (this.forged) {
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
      if (!this.forged) w._showToast('✓ ' + q.title + ' · Tiếp theo: ' + this.quest.title);
    });
  }
}
