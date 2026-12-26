import { Defense, fronts, missions, rewards, states, newHonors } from '../world/defense.js';
import { imperialCity, stops, cellar } from '../world/imperialCity.js';
import { battleground, awakening } from '../world/battleground.js';
import { elements, centerZ, sanctumFloor } from '../world/mandala.js';
import { origins, shrines } from '../world/sacredBeasts.js';
import { soundEngine } from '../audio/soundEngine.js';
import { AltarView } from './altarView.js';
import '../styles/defense.css';

const count = (bits) => bits.toString(2).split('1').length - 1;
const loot = (tier) => {
  const r = rewards(tier);
  return (
    r.gold +
    ' vàng · ' +
    r.xp +
    ' KN · ' +
    r.fame +
    ' danh tiếng · ' +
    r.trust +
    ' uy tín · ' +
    r.items.kimGem +
    ' Hoàng tinh · Nhẫn Mầm cổ thụ' +
    (tier >= 2 ? ' · Hộ giáp Ngọc triều' : '')
  );
};

export class CapitalDefense {
  constructor(game) {
    this.game = game;
    this.health = document.querySelector('.bar-track.hp .bar-fill');
    this.city = imperialCity(game);
    this.field = battleground(game);
    this.vision = awakening(game.capitalRoot);
    this.button = document.createElement('button');
    this.button.className = 'defense-status';
    this.button.title = 'Bảng phòng thủ Thánh Đô (B)';
    this.button.onclick = () => this.open();
    game.questBoxEl.before(this.button);
    this.altarView=new AltarView(this);
    this.restore();
  }

  restore(honors,stones,hearts) {
    this.sim = new Defense({ ...newHonors(), ...honors }, (kind, data) => this.signal(kind, data),Math.random,stones,hearts);
    this.nextUI = 0;
    this.lastResult = '';
    this.destination = null;
  }

  signal(kind, data) {
    const w = this.game,
      d = this.sim,
      here = w.currentRegion === 'capital' && !w.interior;
    if (kind === 'impact') {
      if (here) this.city.shell.impact(data);
      return;
    }
    this.nextUI = 0;
    if (kind === 'cancel' && here) w._showToast('Đã ngắt truyền phép trước khi chạm đá.');
    if (kind === 'reinforce') {
      w._saveProgress();
      if (here) {
        soundEngine.playSleepChime();
        const prefix = data.reconnected ? 'Đã tái kết nối' : 'Đã nạp đầy';
        w._showToast(prefix+' '+elements[data.index]+' Thạch · Giảm sát thương '+Math.ceil(this.sim.altar.boost[data.index])+' giây'+
          (data.repair>0?' · +'+Math.round(data.repair)+' kết giới':''));
      }
    }
    if (kind === 'alarm') {
      this.lastResult = '';
      if (here) {
        for (const delay of [0, 0.69, 1.38])
          for (const freq of [343, 701, 1045])
            soundEngine.playTone({ freq, delay, duration: 1.78, gain: 26 / freq, attack: 0.007 });
        w._showToast(
          missions[data.tier] +
            ' · Cổng ' +
            data.sectors.map((i) => fronts[i].name).join(', ') +
            ' · B để tham chiến'
        );
      }
    }
    if (kind === 'retreat' && here) {
      w._placePlayerAtSpot('garrison');
      w._showToast('Đội cứu thương đưa bạn về doanh trại. Nhấn B để trở lại.');
    }
    if (kind === 'awaken' && here) w._showToast('Tam Thánh thức tỉnh · Quang Minh, Lôi Thần và Phong Thần');
    if (kind === 'thunder' && here) {
      soundEngine.playNoiseBurst({ duration: 0.92, gain: 0.35, filterFreq: 179 });
      w.cameraShake = 0.28;
    }
    if (kind === 'reward') {
      for (const [key, n] of Object.entries(data.items)) w.inventory[key] = (w.inventory[key] || 0) + n;
      w.playerGold += data.gold;
      w._syncGoldHUD();
      w._saveProgress();
      this.lastResult = 'Đã nhận ' + loot(data.tier);
    }
    if (kind === 'defeat' || kind === 'victory') {
      this.lastResult ||=
        kind === 'defeat'
          ? 'Kết giới đã vỡ. Pháp sư đang dựng lại trận.'
          : 'Vệ quân giữ thành. Bạn chưa có công trạng trong trận này.';
      if (here) w._showToast((kind === 'victory' ? 'Chiến thắng! ' : '') + this.lastResult);
    }
  }

  update(dt, t) {
    const w = this.game,
      d = this.sim,
      here = w.currentRegion === 'capital';
    d.tick(dt, w.envSystem.worldHour, here ? w.playerPos : null);
    if (here) {
      this.city.update(dt, t, d, this.destination);
      this.field(t, d);
      if (d.event?.tier === 4) {
        w.skyMat.uniforms.uZenith.value.setHex(0x211637);
        w.skyMat.uniforms.uHorizon.value.setHex(0xeb665a);
        w.skyMat.uniforms.uMid.value.setHex(0x622f69);
      }
    } else {
      w.activeKingdom?.animateSanctuary?.(t);
      w.activeKingdom?.sentries?.(w.playerPos, t, !!d.event);
    }
    if (d.time >= this.nextUI) {
      this.nextUI = d.time + 0.25;
      this.refresh();
    }
  }

  refresh() {
    const d = this.sim,
      e = d.event,
      w = this.game;
    this.altarView.refresh();
    const percent = Math.ceil(d.energy / 10);
    this.health.style.width = d.hp / 1.5 + '%';
    this.button.hidden = !e && w.currentRegion !== 'capital';
    const side = e?.sectors.map((i) => fronts[i].name).join(' · ');
    const detail = e
      ? d.state === 'alert'
        ? 'Tập hợp ' + Math.ceil(e.delay) + 's'
        : d.count + ' quái · HP ' + Math.ceil(d.hp)
      : d.festival
        ? 'Lễ mừng chiến thắng'
        : states[d.state];
    this.button.dataset.mode = d.state;
    const caption = `<b>✧ ${e ? side : 'Kết giới'} · ${percent}%</b><span>${detail} 〈B〉</span><i style="width:${percent}%"></i>`;
    if (this.lastCaption !== caption) {
      this.lastCaption = caption;
      this.button.innerHTML = caption;
    }
    if (!this.showing || w.wardrobeModal.classList.contains('hidden')) return;
    const panel = w.wardrobeBody.querySelector('.defense-panel');
    if (!panel) return;
    panel.querySelector('h3').textContent = e
      ? missions[e.tier] + ' · Đợt ' + e.wave + '/' + e.waves
      : 'Kết giới Ngũ Hành';
    panel.querySelector('progress').value = d.energy;
    panel.querySelector('[data-info]').textContent =
      states[d.state] +
      ' · ' +
      percent +
      '%' +
      (e
        ? ' · ' +
          detail +
          ' · Đã hạ ' +
          e.kills +
          ' · Sát thương của bạn ' +
          Math.floor(e.damage) +
          ' · Hỗ trợ ' +
          e.assists
        : ' · Tuần tra lúc 11 giờ, đợt đêm lúc 21 giờ');
    panel.querySelector('[data-prize]').textContent = e
      ? 'Thưởng chiến thắng · ' + loot(e.tier)
      : this.lastResult;
    const h = d.honors;
    panel.querySelector('[data-record]').textContent =
      h.xp +
      ' KN · ' +
      h.fame +
      ' danh tiếng · ' +
      h.trust +
      ' uy tín Hoàng Gia · ' +
      h.victories +
      ' chiến thắng';
    panel.querySelectorAll('[data-tier]').forEach((btn) => (btn.disabled = d.state !== 'stable'));
    panel.querySelectorAll('[data-front]').forEach((btn, i) => {
      const l = d.lanes[i];
      btn.classList.toggle('under-attack', !!l.active);
      btn.querySelector('span').textContent =
        (l.active ? '⚔ ' + l.enemies.length + ' quái' : 'Yên bình') + ' · Trụ ' + l.node + '%';
      btn.querySelector('small').textContent = l.enemies.find((m) => m.type >= 4)?.name || l.land;
    });
  }

  open() {
    const w = this.game,
      d = this.sim,
      h = d.honors;
    if (w.travelling || w.teleportLock || w.campaign.busy || w.dialogueQueue || w.holoMap?.active) return;
    w._closeWorldMap();
    w._closeCodex();
    w._closeWardrobe();
    this.showing = true;
    w.wardrobeTitle.textContent = 'PHÒNG THỦ THÁNH ĐÔ';
    w.wardrobeBody.innerHTML = `
      <div class="defense-panel">
        <div class="defense-report">
          <h3></h3><progress max="1000"></progress><p data-info></p><strong data-prize></strong>
        </div>
        <div class="defense-fronts">${fronts
          .map(
            (l) => `
          <button data-front="${l.i}"><b>Cổng ${l.name}</b><small></small><span></span></button>`
          )
          .join('')}
        </div>
        <p>Chọn cổng để ra trận. Dùng 1, 2, 3, Q, R gần quái hoặc nhấn E bên trụ bị thương. Gây sát thương hay hỗ trợ đồng đội và giữ kết giới đến hết đợt cuối để nhận thưởng.</p>
        <h4>Chiến công</h4><p data-record></p>
        <h4>Triệu tập quân khi kết giới ổn định</h4>
        <div class="defense-orders">${missions.map((name, i) => `<button data-tier="${i}"><b>${name}</b><small>${loot(i)}</small></button>`).join('')}</div>
        <h4>Nghi lễ Tam Thánh · ${count(h.rites)}/3</h4>
        <p>Mỗi nghi lễ tăng sức mạnh sấm sét khi Tam Thánh thức tỉnh. Dâng hoa tại đài lễ trước Thánh Thú.</p>
        <div class="defense-orders">${shrines.map(([id, name, , , , , , rite], i) => `<button data-stop="${id}">${(h.rites >> i) & 1 ? '✓ ' : ''}${name} · ${rite}</button>`).join('')}</div>
        <h4>Giao ước · ${count(h.bonds)}/5</h4>
        <p>Ghé Thánh Địa trong từng vương quốc để tăng 25% năng lượng của viên đá tương ứng. Đã phong ấn ${count(h.seals)}/4 tổ quái ở cuối các con đường ngoài cổng.</p>
        <div class="defense-orders"><button data-stop="mandala">Ngũ Hành Thần Trận</button>
        ${origins.map(([id, name], i) => `<button data-realm="${id}">${(h.bonds >> i) & 1 ? '✓ ' : ''}${name}</button>`).join('')}</div>
      </div>`;
    w.wardrobeModal.classList.remove('hidden');
    w.wardrobeBody.scrollTop = 0;
    w.wardrobeBody.querySelectorAll('button').forEach(
      (btn) =>
        (btn.onclick = () => {
          const { tier, stop, realm, front } = btn.dataset;
          if (tier != null) {
            if (d.start(+tier)) this.refresh();
          } else if (realm) w.travelToRegion(realm, 'sanctuary');
          else w.travelToRegion('capital', stop || 'front' + front);
        })
    );
    this.refresh();
  }

  place(spot) {
    const w = this.game;
    const [name, x, y, z, yaw = 0] = spot === 'cellar' ? cellar : stops[spot];
    w.playerPos.set(x, y, z);
    w.isFlying = false;
    w.wingGroup.visible = false;
    w._syncFlightControls();
    w.camYaw = yaw;
    w.playerFacing = yaw + Math.PI;
    w.camPitch = spot === 'mandala' ? 0.19 : spot.startsWith('front') ? 0.19 : 0.08;
    w.camDist = spot === 'mandala' ? 18 : 9;
    this.pan = spot === 'mandala' ? 3.6 : 0;
    w._showToast(name);
  }

  camera(dt) {
    const w = this.game;
    const p = w.playerPos;
    if (
      this.pan > 0 &&
      w.currentRegion === 'capital' &&
      !w.interior &&
      !w.isDragging &&
      !w.isFlying &&
      w.cameraMode === 'third' &&
      Math.abs(p.z + 204) < 1 &&
      Math.abs(p.x) < 1
    ) {
      this.pan = Math.max(0, this.pan - dt);
      const s = Math.min(1, this.pan / 2.2),
        k = s * s * (3 - 2 * s);
      const height = Math.max(145, 134 / w.camera.aspect);
      const { safePos, lookTarget } = w._thirdPersonFrame();
      safePos.lerp({ x: Math.sin(this.pan) * 18, y: height, z: centerZ + 46 }, k);
      lookTarget.lerp({ x: 0, y: 4, z: centerZ }, k);
      w.camera.position.copy(safePos);
      w.camera.lookAt(lookTarget);
    } else this.pan = 0;
    this.altarView.camera();
    this.vision(w, this.sim);
  }

  ground(x, z) {
    if (this.game.playerPos.y < -3 && x > 83 && x < 115 && z > -137 && z < -101) return -9;
    if (Math.abs(z - centerZ) < 83) return sanctumFloor(x, z);
    return 0;
  }

  interact(item) {
    const w = this.game,
      d = this.sim,
      h = d.honors,
      i = item.index,
      bit = 1 << i;
    switch (item.type) {
      case 'greatGate':
        w._openAstralOrbModal();
        break;
      case 'lift':
        w._placePlayerAtSpot(item.to);
        break;
      case 'board':
        this.open();
        break;
      case 'shop':
        w._openMarketTradeModal('produce', i);
        break;
      case 'mapRoom':
        w._openWorldMap();
        break;
      case 'node':
        w._showToast(
          d.repair(i)
            ? 'Đã nạp năng lượng cho trụ và kết giới'
            : 'Chỉ gia cố khi phòng tuyến bị thương, cách nhau 9 giây.'
        );
        break;
      case 'nest':
        if (h.seals & bit) w._showToast('Tổ đã phong ấn. Quái tại đây giảm 8% sinh lực.');
        else {
          h.seals |= bit;
          h.xp += 45;
          h.fame++;
          w._showToast('Phong ấn thành công · +45 KN · Quái tại đây giảm 8% sinh lực');
        }
        break;
      case 'rite': {
        const [, , name, , , , , rite, cost] = shrines[i];
        if (!(h.rites & bit)) {
          if (cost && !w.inventory[cost]) {
            w._showToast('Tìm hoa ở chợ hoặc đồng ruộng phía nam.');
            break;
          }
          if (cost) w.inventory[cost]--;
          h.rites |= bit;
          h.trust += 2;
          h.xp += 50;
          d.festival = 12;
          soundEngine.playSleepChime();
          w._showToast(name + ' đã nhận lễ · +50 KN · +2 uy tín Hoàng Gia');
        } else w._showToast(rite + ' · Đã nhận phúc lành của ' + name);
        break;
      }
      case 'sanctum':
        if(i!==5) {
          this.altarView.start(i);
          return true;
        }
        // The central stone and the local lore buttons share the same inscriptions.
      case 'bond':
      case 'inscription': {
        if (i === 5) {
          w._openDialogue('Bạch Nguyên Thạch', 'Ngũ Hành Thần Trận', [
            'Xưa kia, cả năm Thánh Thú cùng đặt một phần sinh mệnh vào đá. Hoàng tộc đã mài một viên đá trắng rỗng ruột để ánh sáng của cả năm có thể gặp nhau.',
            'Từ đêm đầu tiên ấy, Bạch Nguyên Thạch dệt năm luồng sáng thành mái vòm. Hãy tìm các Thánh Thú đang ngủ để làm mạnh thêm từng mạch nguồn.'
          ]);
          break;
        }
        const [id, name, title, , , , story] = origins[i];
        if (item.type === 'bond' && !(h.bonds & bit)) {
          h.bonds |= bit;
          h.xp += 80;
          h.trust += 2;
          soundEngine.playMagicBeamSFX(id);
        }
        w._openDialogue(title, 'Thánh Địa ' + name + ' · ' + elements[i] + ' Thạch', [
          story,
          h.bonds & bit
            ? 'Giao ước đã khắc vào Bạch Nguyên Thạch. Mạch sáng tăng 25% năng lượng.'
            : 'Đến Thánh Địa ' + name + ' để lập giao ước.'
        ]);
        break;
      }
      default:
        return false;
    }
    w._saveProgress();
    return true;
  }
}
