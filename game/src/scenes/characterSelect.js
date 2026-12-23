import { FINAL_STEP } from '../progress/schema.js';
import { compactDevice, pixelRatio } from '../graphics/sceneTools.js';
import { ELEMENTS, ELEMENT_ORDER, SUB_ELEMENTS, DARK_VILLAINS } from '../data/loreData.js';
import { soundEngine } from '../audio/soundEngine.js';

export class CharacterSelectScene {
  constructor({ onReplayIntro, onStartWorld }) {
    this.onReplayIntro = onReplayIntro;
    this.onStartWorld = onStartWorld;

    this.selectedElement = 'kim';
    this.useAltGender = false;
    this.activeTab = 'overview';
    this.selectedWeaponTier = 5;
    this.customNameTouched = false;

    this.pickerEl = document.getElementById('element-picker');
    this.primaryImg = document.getElementById('char-primary-img');
    this.altCropEl = document.getElementById('char-alt-crop');
    this.auraEl = document.getElementById('character-aura');
    this.badgeBarEl = document.getElementById('character-badge-bar');
    this.inspectorBody = document.getElementById('inspector-body');
    this.nameInput = document.getElementById('hero-name-input');
    this.btnPrimaryGender = document.getElementById('btn-gender-primary');
    this.btnAltGender = document.getElementById('btn-gender-alt');
    this.btnEnter = document.getElementById('btn-enter-capital');
    this.btnReplay = document.getElementById('btn-replay-intro');
    this.btnMute = document.getElementById('btn-select-mute');

    this.bgCanvas = document.getElementById('select-bg-canvas');
    this.bgCtx = this.bgCanvas.getContext('2d');
    this.bgParticles = [];
    this.running = false;
    this.rafId = null;

    this._initBackgroundParticles();
    this._buildElementPicker();
    this._bindEvents();
  }

  _initBackgroundParticles() {
    this.bgParticles = Array.from({ length: 70 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0005,
      vy: -0.0003 - Math.random() * 0.0009,
      size: 2 + Math.random() * 4.5,
      phase: Math.random() * Math.PI * 2
    }));
  }

  _buildElementPicker() {
    const symbols = { kim: '⚔', moc: '🌿', thuy: '🔱', hoa: '🔥', tho: '🔨' };
    this.pickerEl.innerHTML = ELEMENT_ORDER.map((id) => {
      const el = ELEMENTS[id];
      return `
        <button class="elem-orb-btn" data-element="${id}" style="--c:${el.color}">
          <span class="orb-circle">${symbols[id]}</span>
          <span class="orb-text">
            <strong>${el.name}</strong>
            <small>${el.weaponType}</small>
          </span>
        </button>
      `;
    }).join('');
  }

  _bindEvents() {
    window.addEventListener('resize', () => { if (this.running) this.resize(); });

    this.pickerEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.elem-orb-btn');
      if (!btn) return;
      const id = btn.dataset.element;
      if (id === this.selectedElement) return;
      this.selectedElement = id;
      soundEngine.playElementSelect(id);
      this._renderSelection();
    });

    this.btnPrimaryGender.addEventListener('click', () => {
      soundEngine.playUIClick();
      this.useAltGender = false;
      this._renderSelection();
    });

    this.btnAltGender.addEventListener('click', () => {
      soundEngine.playUIClick();
      this.useAltGender = true;
      this._renderSelection();
    });

    document.querySelectorAll('.insp-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        soundEngine.playUIClick();
        this.activeTab = tab.dataset.tab;
        document.querySelectorAll('.insp-tab').forEach((t) => t.classList.toggle('active', t === tab));
        this._renderInspector();
      });
    });

    this.nameInput.addEventListener('input', () => {
      this.customNameTouched = this.nameInput.value.trim().length > 0;
    });

    this.btnReplay.addEventListener('click', () => {
      soundEngine.playUIClick();
      this.stop();
      this.onReplayIntro();
    });

    this.btnMute.addEventListener('click', () => {
      const muted = soundEngine.toggleMute();
      this.btnMute.textContent = muted ? '🔇 Đã tắt' : '🔊 Âm thanh';
    });

    this.btnEnter.addEventListener('click', () => {
      soundEngine.playElementSelect(this.selectedElement);
      const el = ELEMENTS[this.selectedElement];
      const defaultN = this.useAltGender ? el.altDefaultName : el.defaultName;
      const heroName = this.nameInput.value.trim() || defaultN;
      const tier = el.id === 'hoa' ? (this.fireUnlocked ? 5 : Math.min(4, this.selectedWeaponTier)) : this.selectedWeaponTier;
      const weaponObj = el.weapons[tier - 1];
      this.stop();
      this.onStartWorld({
        name: heroName,
        elementId: this.selectedElement,
        element: el,
        gender: this.useAltGender ? el.altGender : el.primaryGender,
        useAltGender: this.useAltGender,
        weaponTier: tier,
        weapon: weaponObj
      });
    });
  }

  resize() {
    const dpr = pixelRatio(compactDevice ? 'low' : 'high');
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.bgCanvas.width = Math.floor(this.w * dpr);
    this.bgCanvas.height = Math.floor(this.h * dpr);
    this.bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start() {
    this.resize();
    this.running = true;
    this.btnMute.textContent = soundEngine.muted ? '🔇 Đã tắt' : '🔊 Âm thanh';
    soundEngine.startAmbience('select');
    this._renderSelection();
    this._loop(performance.now());
  }

  stop() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.bgCanvas.width = this.bgCanvas.height = 1;
    this.inspectorBody.replaceChildren();
    this.altCropEl.style.backgroundImage = '';
    this.primaryImg.removeAttribute('src');
  }

  _renderSelection() {
    const el = ELEMENTS[this.selectedElement];

    // Update active orb button
    this.pickerEl.querySelectorAll('.elem-orb-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.element === this.selectedElement);
    });

    // Update gender toggle labels
    this.btnPrimaryGender.textContent = `Bản ${el.primaryGender} (Splash Art)`;
    this.btnAltGender.textContent = `Bản ${el.altGender} (Trang phục tộc)`;
    this.btnPrimaryGender.classList.toggle('active', !this.useAltGender);
    this.btnAltGender.classList.toggle('active', this.useAltGender);

    // Update aura theme
    this.auraEl.style.setProperty('--c', el.color);
    document.getElementById('screen-select').style.setProperty('--elem-color', el.color);

    // Update character art view
    if (!this.useAltGender) {
      this.primaryImg.classList.remove('hidden');
      this.altCropEl.classList.add('hidden');
      this.primaryImg.src = el.primaryArt;
      this.primaryImg.classList.remove('art-enter');
      void this.primaryImg.offsetWidth;
      this.primaryImg.classList.add('art-enter');
    } else {
      this.primaryImg.classList.add('hidden');
      this.altCropEl.classList.remove('hidden');
      const posX = el.altLineupIndex * 25; // 0%, 25%, 50%, 75%, 100%
      this.altCropEl.style.backgroundImage = `url('./assets/characters/06_ngu_hanh_ban_gioi_tinh_thu_2.jpg')`;
      this.altCropEl.style.backgroundPosition = `${posX}% 45%`;
      this.altCropEl.classList.remove('art-enter');
      void this.altCropEl.offsetWidth;
      this.altCropEl.classList.add('art-enter');
    }

    // Update badge bar
    this.badgeBarEl.innerHTML = `
      <span class="stage-pill" style="--c:${el.color}">${el.name} • ${el.title}</span>
      <span class="stage-pill subtle">🏰 ${el.kingdom.name}</span>
      <span class="stage-pill subtle">💎 Đá ${el.stoneColorName}</span>
    `;

    // Update default hero name if untouched
    if (!this.customNameTouched) {
      this.nameInput.value = this.useAltGender ? el.altDefaultName : el.defaultName;
    }

    this._renderInspector();
  }

  _renderInspector() {
    const el = ELEMENTS[this.selectedElement];

    if (this.activeTab === 'overview') {
      this.inspectorBody.innerHTML = `
        <div class="insp-section">
          <div class="insp-kicker" style="color:${el.color}">${el.kingdom.name} • ${el.kingdom.direction}</div>
          <p class="insp-desc">${el.kingdom.desc}</p>
          <p class="insp-style-note"><strong>Style trang phục:</strong> ${el.fashionStyle}</p>
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Bản Vẽ Đa Góc Độ Nhân Vật (Trước • Nghiêng 90° • Sau • 3/4)</div>
          <div class="weapon-sheet-frame">
            <img src="${el.turnaroundArt}" alt="Bản vẽ đa góc độ ${el.name}" />
          </div>
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Chỉ số Ngũ Hành</div>
          <div class="stat-bars">
            ${this._statRow('Sát thương', el.stats.attack, el.color)}
            ${this._statRow('Phòng thủ', el.stats.defense, el.color)}
            ${this._statRow('Hỗ trợ / Chữa lành', el.stats.support, el.color)}
            ${this._statRow('Cơ động', el.stats.agility, el.color)}
          </div>
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Bộ 5 Chiêu Thức Độc Bản (Render 3D)</div>
          <div class="weapon-sheet-frame" style="margin-bottom:10px;">
            <img src="${el.skillsSheetArt}" alt="5 chiêu thức ${el.name}" />
          </div>
          <div class="skills-list">
            ${el.skills.map((sk) => `
              <div class="skill-item">
                <span class="skill-key" style="--c:${el.color}">${sk.key}</span>
                <div>
                  <strong>${sk.name}</strong>
                  <p>${sk.desc}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (this.activeTab === 'weapons') {
      const locked = el.id === 'hoa' && !this.fireUnlocked;
      const activeTier = el.id === 'hoa' && this.fireUnlocked ? 5 : locked ? Math.min(this.selectedWeaponTier, 4) : this.selectedWeaponTier;
      const currentW = el.weapons[activeTier - 1];
      this.inspectorBody.innerHTML = `
        <div class="insp-section">
          <div class="insp-kicker" style="color:${el.color}">${el.weaponType} • 5 Cấp Độ Tiến Hóa</div>
          <p class="insp-desc">${el.weaponSummary}</p>
          <div class="weapon-sheet-frame">
            <img src="${el.weaponSheet}" alt="5 mẫu ${el.weaponType}" />
          </div>
          <div class="weapon-tier-selector">
            ${el.weapons.map((w) => `
              <button class="tier-btn ${w.tier === activeTier ? 'active' : ''}" data-tier="${w.tier}" ${locked && w.tier === 5 ? 'disabled' : ''} style="--c:${el.color}">
                ${locked && w.tier === 5 ? '🔒 ' : ''}Bậc ${w.tier}
              </button>
            `).join('')}
          </div>
          <div class="weapon-detail-box" style="--c:${el.color}">
            <div class="weapon-detail-head">
              <strong>${currentW.name}</strong>
              <span class="rarity-tag">${currentW.rarity}</span>
            </div>
            <p>${currentW.desc}</p>
            ${locked ? `<p>Hoàn thành ${FINAL_STEP} nhiệm vụ Viên Đá Lửa để khảm Thái Dương Viêm Tinh và mở cung bậc 5.</p>` : ''}
          </div>
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Bản Vẽ Kỹ Thuật Đa Góc Độ — ${el.weapons[4].name}</div>
          <div class="weapon-sheet-frame">
            <img src="${el.weaponMultiAngleArt}" alt="Đa góc độ ${el.weapons[4].name}" />
          </div>
        </div>
      `;

      this.inspectorBody.querySelectorAll('.tier-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          soundEngine.playUIClick();
          this.selectedWeaponTier = Number(btn.dataset.tier);
          this._renderInspector();
        });
      });
    } else if (this.activeTab === 'stone') {
      const stonePosX = el.stoneIndex * 25;
      this.inspectorBody.innerHTML = `
        <div class="insp-section">
          <div class="insp-kicker" style="color:${el.color}">${el.stoneName} • Màu ${el.stoneColorName}</div>
          <div class="stone-showcase-box" style="--c:${el.color}">
            <div class="stone-crop-preview" style="background-image:url('./assets/stones/bo_5_vien_da_ngu_hanh.jpg'); background-position:${stonePosX}% 52%;"></div>
            <div class="stone-lore-col">
              <p>${el.stoneLore}</p>
              <div class="stone-perk">✦ Nội tại: Bay quanh vai nhân vật & cộng hưởng với Đài Ngũ Hành tại Thánh Đô Nguyên Tố.</div>
            </div>
          </div>
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Kẻ Thù Phản Diện Đe Dọa Vương Quốc Của Bạn</div>
          ${(() => {
            const nemesis = DARK_VILLAINS.find((v) => v.targetElementId === el.id) || DARK_VILLAINS[5];
            return `
              <div class="nemesis-mini-card" style="--c:${nemesis.color}">
                <img src="${nemesis.art}" alt="${nemesis.name}" />
                <div>
                  <strong style="color:${nemesis.color}">${nemesis.icon} ${nemesis.name} (${nemesis.colorName})</strong>
                  <p>${nemesis.power}</p>
                  <small>Trùm cuối: 👑 Đại Phản Diện (Bạch tuộc – Cá sấu – Sư tử)</small>
                </div>
              </div>
            `;
          })()}
        </div>

        <div class="insp-section">
          <div class="insp-subtitle">Hệ Phụ Phe Thiện Đồng Minh</div>
          <div class="faction-pills">
            ${SUB_ELEMENTS.light.map((s) => `<span class="f-pill light" style="--c:${s.color}">✦ ${s.name}</span>`).join('')}
          </div>
          <p class="insp-style-note">Dù chọn nguyên tố nào trong 5 hệ, bạn đều khởi đầu tại <strong>Thánh Đô Nguyên Tố (Luminaria Sanctum)</strong> dưới sự dẫn dắt của Tộc Ánh Sáng.</p>
        </div>
      `;
    }
  }

  _statRow(label, val, color) {
    return `
      <div class="stat-row">
        <span>${label}</span>
        <div class="stat-track"><div class="stat-fill" style="width:${val}%; background:${color}"></div></div>
        <b>${val}</b>
      </div>
    `;
  }

  _loop(now) {
    if (!this.running) return;
    this.rafId = requestAnimationFrame((t) => this._loop(t));
    const ctx = this.bgCtx;
    const w = this.w;
    const h = this.h;
    const el = ELEMENTS[this.selectedElement];
    const t = now / 1000;

    ctx.clearRect(0, 0, w, h);

    // Subtle radial ambient light matched to chosen element
    const g = ctx.createRadialGradient(w * 0.45, h * 0.5, 40, w * 0.45, h * 0.5, Math.max(w, h) * 0.65);
    g.addColorStop(0, `${el.color}2b`);
    g.addColorStop(0.55, `${el.accentDark}ee`);
    g.addColorStop(1, '#070912');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Drifting elemental motes
    for (const p of this.bgParticles) {
      p.x = (p.x + p.vx + 1) % 1;
      p.y = (p.y + p.vy + 1) % 1;
      const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2 + p.phase));
      ctx.fillStyle = el.color;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}
