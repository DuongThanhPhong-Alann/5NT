import { Altar } from './altar.js';

// Coordinates on each approach: u runs across the road, r runs out of town.
export const WALL = 920,
  SHIELD = 945,
  NEST = 1050;
export const fronts = ['Nam', 'Đông', 'Bắc', 'Tây'].map((name, i) => {
  const x = [0, 1, 0, -1][i],
    z = [1, 0, -1, 0][i];
  return {
    name,
    i,
    yaw: (i * Math.PI) / 2,
    land: ['Bình Nguyên Tro', 'Thung Lũng Vỡ', 'Rừng Hắc Tùng', 'Vực Tử Tinh'][i],
    world: (u, r) => ({ x: r * x + u * z, z: r * z - u * x }),
    local: (p) => ({ u: p.x * z - p.z * x, r: p.x * x + p.z * z })
  };
});
export const missions = [
  'Phòng thủ tuần tra',
  'Phòng thủ khu vực',
  'Chiến dịch bảo vệ kết giới',
  'Tiêu diệt thủ lĩnh',
  'Đại Chiến Bảo Vệ Thánh Đô'
];
export const states = {
  stable: 'Ổn định',
  alert: 'Cảnh báo',
  siege: 'Bị tấn công',
  critical: 'Nguy cấp',
  recovery: 'Phục hồi'
};
export const units = [
  'Cận Vệ Hoàng Gia',
  'Thánh Điện Hộ Vệ',
  'Kỵ Binh Hoàng Gia',
  'Pháp Sư Kết Giới',
  'Thánh Đô Vệ Quân',
  'Cung Thủ Hoàng Gia'
];
// HP, speed (m/s), damage, reach, seconds between attacks
const army = [
  [155, 7, 18, 3, 1.4],
  [142, 7, 12, 5, 1.6],
  [132, 12, 15, 4, 1.7],
  [70, 6, 4, 19, 2.6],
  [117, 6, 12, 3, 1.6],
  [88, 0, 10, 62, 2]
];
export const monsters = [
  ['Bầy Nanh Đêm', 35, 8, 7, 2, 1.6],
  ['Nhện Độc', 66, 6.6, 11, 8, 2],
  ['Quỷ Dực', 84, 7.2, 12, 5, 1.8],
  ['Cự Nhân Nham', 170, 4.5, 23, 5, 2.3],
  ['Chúa Rết Gai', 330, 5.8, 32, 7, 2.2],
  ['Long Vương Hư Không', 430, 5.3, 39, 9, 2.6]
];
export const newHonors = () => ({ xp: 0, fame: 0, trust: 0, victories: 0, rites: 0, bonds: 0, seals: 0 });
export const rewards = (tier) => ({
  gold: 55 + 45 * tier,
  xp: 90 + 65 * tier,
  fame: 2 + tier,
  trust: 1 + tier,
  items: { kimGem: 1 + tier, mocRing: 1, ...(tier >= 2 ? { thuyMail: 1 } : {}) }
});
const dist = (a, b) => Math.hypot(a.u - b.u, a.r - b.r);
function approach(a, b, step) {
  const d = dist(a, b);
  if (d < 0.05) return;
  const k = Math.min(1, step / d);
  a.u += (b.u - a.u) * k;
  a.r += (b.r - a.r) * k;
}
function nearest(a, list, range, bias = () => 0) {
  let closest,
    best = Infinity;
  for (const b of list) {
    if (b.hp <= 0) continue;
    const d = dist(a, b),
      cost = d + bias(b);
    if (d <= range && cost < best) {
      best = cost;
      closest = b;
    }
  }
  return closest;
}
const popcount = (n) => n.toString(2).split('1').length - 1;
export function newGuard(role, i) {
  const [hp, speed, power, reach, period] = army[role];
  const u = [-6, 6, 2, 7, -3, 10][role],
    r = [901, 905, 934, 930, 923, 924][role];
  return { role, i, u, r, turn: 0, hp, max: hp, speed, power, reach, period, cooldown: 0, home: { u, r } };
}

export class Defense {
  constructor(honors = newHonors(), signal = () => {}, random = Math.random, stones, hearts) {
    this.honors = honors;
    this.signal = signal;
    this.random = random;
    this.state = 'stable';
    this.time = this.day = this.festival = this.impact = this.vision = 0;
    this.energy = 1000;
    this.hp = 150;
    this.altar = new Altar(stones,hearts);
    this.feeds = this.altar.levels.map((_,i)=>this.altar.feed(i));
    this.lanes = fronts.map((f) => ({
      ...f,
      guards: units.map((_, i) => newGuard(i, f.i)),
      enemies: [],
      debt: 0,
      node: 100,
      repair: 0
    }));
  }

  get count() {
    return this.lanes.reduce((n, l) => n + l.enemies.length, 0);
  }
  get supply() {
    return this.feeds.reduce((n, c) => n + c, 0);
  }

  schedule(hour) {
    const last = this.hour;
    this.hour = hour;
    if (last == null || last === hour) return;
    if (hour < last) this.day++;
    // Catch clock skips from rest or the environment panel as well as normal ticks.
    const crossed = (h) => (last < hour ? last < h && h <= hour : last < h || h <= hour);
    if (this.event || this.state !== 'stable') return;
    if (crossed(21)) this.start([2, 3, 4][this.day % 3]);
    else if (crossed(11)) this.start(this.day % 2);
  }

  start(tier) {
    if (this.state !== 'stable' || !missions[tier]) return false;
    this.festival = 0;
    this.event = {
      tier,
      wave: 0,
      waves: [1, 1, 2, 1, 3][tier],
      delay: 6,
      kills: 0,
      damage: 0,
      assists: 0,
      awakened: false,
      start: Math.floor(this.random() * 4)
    };
    this.prepare();
    return true;
  }

  prepare() {
    const e = this.event;
    const n = [1, 2, 2, 1, Math.min(4, 2 + e.wave)][e.tier];
    const offset = (e.start + e.wave) % 4;
    e.sectors = Array.from({ length: n }, (_, i) => (offset + i * (n === 2 ? 3 : 1)) % 4);
    e.wave++;
    e.delay = 6;
    this.state = 'alert';
    if (e.wave > 1) this.energy = Math.min(1000, this.energy + this.supply * 80);
    for (const l of this.lanes) {
      l.active = e.sectors.includes(l.i);
      for (const g of l.guards) {
        g.target = null;
        g.cooldown = 0;
        g.flash = 0;
      }
      l.repair = 0;
      for (const g of l.guards) g.hp = g.max;
    }
    this.signal('alarm', e);
  }

  spawn() {
    const { tier, wave, sectors } = this.event;
    this.state = 'siege';
    sectors.forEach((sector, k) => {
      const lane = this.lanes[sector];
      const {x,z}=lane.world(0,SHIELD);
      this.altar.drain(x,z,1+tier*.65);
      const size = [6, 8, 8 + wave, 10, 9 + wave][tier] + Math.floor(this.random() * 3);
      const boss = tier === 3 || (tier === 4 && (wave === 3 || (wave === 2 && k === 0)));
      for (let n = 0; n < size; n++) {
        const roll = this.random();
        const type =
          n === 0 && boss
            ? 4 + ((wave + k + this.day) % 2)
            : n < 3
              ? 0
              : tier === 0
                ? 1
                : roll < 0.35
                  ? 1
                  : roll < 0.74
                    ? 2
                    : 3;
        const [name, base, speed, power, reach, period] = monsters[type];
        const level = 1 + tier + wave + type;
        const hp = Math.round(
          base * (0.86 + level * 0.044) * (1 - ((this.honors.seals >> sector) & 1) * 0.08)
        );
        const path = ((n % 5) - 2) * 3.25;
        lane.enemies.push({
          type,
          name,
          level,
          hp,
          max: hp,
          speed,
          power,
          reach,
          period,
          u: path + this.random() * 2 - 1,
          r: NEST + Math.floor(n / 5) * 4,
          path,
          cooldown: 0,
          phase: n
        });
      }
    });
    this.signal('spawn', this.event);
  }

  awaken() {
    const e = this.event;
    if (!e || this.state === 'alert') return;
    this.state = 'critical';
    if (e.awakened) return;
    e.awakened = true;
    this.vision = 7;
    for (const l of this.lanes)
      if (l.active) {
        for (const g of l.guards) {
          if (g.hp <= 0) Object.assign(g, g.home);
          g.hp = g.max;
        }
      }
    this.signal('awaken', e);
  }

  hitShield(lane, m) {
    const point = lane.world(m.u,SHIELD);
    const force = m.power * (lane.node > 0 ? 1 : 1.5) * (this.vision > 0 ? 0.25 : 1);
    const damage = force * this.altar.drain(point.x,point.z,force*.048);
    this.energy = Math.max(0, this.energy - damage);
    this.impact = 1;
    this.signal('impact', { ...point, power: damage });
    if (this.energy <= 380 && this.energy > 0) this.awaken();
  }

  repair(index) {
    const lane = this.lanes[index];
    if (!lane.active || lane.repair > 0 || (lane.node === 100 && this.energy >= 1000)) return false;
    lane.node = Math.min(100, lane.node + 55);
    this.energy = Math.min(1000, this.energy + 85);
    lane.repair = 9;
    this.event.assists++;
    return true;
  }

  cast(pos, element, idx, tier) {
    if (!this.event || pos.y > 18 || pos.y < -2) return;
    for (const l of this.lanes) {
      const hero = l.local(pos);
      if (!l.active || hero.r < WALL + 7 || Math.abs(hero.u) > 55) continue;
      const support = idx === 2 && ['moc', 'tho'].includes(element);
      const range = [17, 20, 32, 34, 52][idx] + (['hoa', 'thuy'].includes(element) ? 10 : 0);
      const target = nearest(hero, l.enemies, range);
      if (support) {
        let healed = 0;
        for (const g of l.guards)
          if (g.hp > 0 && dist(hero, g) < 26) {
            healed += Math.min(g.max - g.hp, 48);
            g.hp = Math.min(g.max, g.hp + 48);
          }
        this.hp = Math.min(150, this.hp + 36);
        if (healed > 0) this.event.assists++;
      }
      if (!target) return;
      const power =
        [46, 52, support ? 35 : 85, 124, 192][idx] *
        (1 + tier * 0.045 + Math.min(0.3, this.honors.xp / 10000));
      for (const m of l.enemies)
        if (dist(m, target) < [4, 7, 8, 13, 25][idx]) {
          m.threat = 3;
          m.flash = 0.24;
          this.event.damage += Math.max(0, Math.min(m.hp, power));
          m.hp = Math.max(0, m.hp - power);
          if (element === 'thuy' || idx === 3) m.slow = 3;
          if (element === 'hoa') m.burn = 3;
        }
      return l.world(target.u, target.r);
    }
  }

  fight(lane, dt, pos) {
    const hero = pos && pos.y < 9 && pos.y >= -1 ? { ...lane.local(pos), hp: this.hp } : null;
    const node = { u: 9, r: SHIELD + 5 };
    const critical = this.state === 'critical';
    lane.repair = Math.max(0, lane.repair - dt);
    for (const g of lane.guards) {
      g.cooldown -= dt;
      g.flash = Math.max(0, (g.flash || 0) - dt);
      g.target = null;
      if (g.hp <= 0) continue;
      const mage = g.role === 3,
        mounted = g.role === 2;
      const target = nearest(g, lane.enemies, mounted ? 72 : 60, (m) => m.r * 0.23);
      if (mage && g.r >= 942 && g.cooldown <= 0 && lane.node > 0) {
        g.cooldown = g.period;
        g.target = node;
        this.energy = Math.min(1000, this.energy + this.supply * 1.6);
        const hurt = nearest(
          g,
          lane.guards.filter((a) => a.hp < a.max),
          28
        );
        if (hurt) {
          hurt.hp = Math.min(hurt.max, hurt.hp + 18);
          g.target = hurt;
        }
        continue;
      }
      const rally = { u: g.home.u, r: [951, 948, 970, 943, 957, 924][g.role] };
      if (target && dist(g, target) <= g.reach) {
        g.target = target;
        if (g.cooldown <= 0) {
          target.hp = Math.max(0, target.hp - g.power * (critical ? 1.8 : 1.22));
          target.flash = 0.2;
          g.cooldown = g.period;
        }
      } else if (g.speed) {
        const chase = !mage && target && target.r < (mounted ? 991 : 965) && g.r >= 941;
        approach(g, chase ? target : rally, g.speed * dt);
      }
    }
    for (const m of lane.enemies) {
      m.cooldown -= dt;
      m.flash = Math.max(0, (m.flash || 0) - dt);
      m.slow = (m.slow || 0) - dt;
      m.threat = (m.threat || 0) - dt;
      if (m.burn > 0) {
        m.hp -= dt * 6;
        m.burn -= dt;
      }
      if (m.hp <= 0) continue;
      // Front ranks draw aggro. Siege leaders push past them unless provoked.
      const defender = nearest(m, lane.guards, m.type >= 3 ? 3 : 9, (g) =>
        g.r + m.reach < SHIELD + 1.1 ? Infinity : g.role === 4 ? -4 : g.role === 3 ? 4 : 0
      );
      const aggro =
        hero &&
        hero.r >= SHIELD &&
        Math.abs(hero.u) < 19 &&
        dist(m, hero) < (m.threat > 0 ? 17 : 6) &&
        (!defender || m.threat > 0);
      const objective = aggro ? hero : defender || (lane.node > 0 && m.path > 2 ? node : null);
      const edge = Math.sqrt(SHIELD ** 2 - m.u ** 2) + 1.1;
      const goal = objective || { u: m.path, r: edge };
      const range = objective ? m.reach : 1;
      m.target = null;
      if (dist(m, goal) > range) {
        if (!objective) goal.u += Math.sin(this.time * 1.7 + m.phase) * 1.3;
        approach(m, goal, m.speed * dt * (m.slow > 0 ? 0.48 : this.vision > 0 ? 0.64 : 1));
        m.r = Math.max(edge, m.r);
      } else {
        m.target = goal;
        if (m.cooldown <= 0) {
          m.cooldown = m.period;
          if (!objective) this.hitShield(lane, m);
          else if (objective === node) lane.node = Math.max(0, lane.node - m.power);
          else if (aggro) this.hp = Math.max(0, this.hp - m.power);
          else {
            defender.hp -= m.power * (defender.role === 4 ? 0.68 : 1);
            defender.flash = 0.24;
          }
          if (m.type >= 4 && m.r < SHIELD + 21 && objective) this.hitShield(lane, m);
        }
      }
    }
    const left = lane.enemies.filter((m) => m.hp > 0);
    this.event.kills += lane.enemies.length - left.length;
    lane.enemies = left;
  }

  finish(won) {
    const e = this.event;
    if (!e) return;
    this.event = null;
    this.state = 'recovery';
    this.vision = 0;
    this.festival = won ? 19 : 0;
    for (const l of this.lanes) {
      l.enemies.length = 0;
      l.active = false;
      for (const g of l.guards) {
        g.hp = g.max;
        g.target = null;
        g.cooldown = 0;
      }
    }
    if (won && (e.damage > 0 || e.assists > 0)) {
      const reward = rewards(e.tier);
      for (const key of ['xp', 'fame', 'trust']) this.honors[key] += reward[key];
      this.honors.victories++;
      this.signal('reward', { ...reward, tier: e.tier });
    }
    this.signal(won ? 'victory' : 'defeat', e);
  }

  tick(dt, hour, pos) {
    this.time += dt;
    this.schedule(hour);
    const transition=this.altar.tick(dt,pos);
    if (transition==='reinforce') {
      const r=this.altar.ritual;
      r.repair=Math.min(1000-this.energy,115+this.altar.core*.55);
      this.energy+=r.repair;
      if(this.event && (r.repair>0 || r.restored>0))this.event.assists++;
      this.signal(transition,r);
    }else if(transition)this.signal(transition);
    for (let i = 0; i < 5; i++)
      this.feeds[i] =
        this.altar.feed(i) * (1 + ((this.honors.bonds >> i) & 1) * 0.25) *
        (this.state === 'critical' ? 1.65 : this.state === 'recovery' ? 1.28 : 1);
    this.impact = Math.max(0, this.impact - dt * 0.8);
    this.festival = Math.max(0, this.festival - dt);
    if (this.state === 'recovery') {
      this.energy = Math.min(1000, this.energy + dt * Math.max(1.5,this.supply) * 11);
      for (const l of this.lanes) l.node = Math.min(100, l.node + dt * 12);
      if (this.energy >= 1000 && this.lanes.every((l) => l.node === 100)) this.state = 'stable';
    }
    // Patrols use clock phase outside combat. Only sample positions on visible roads.
    for (const lane of this.lanes) {
      if (lane.active || !pos || lane.local(pos).r < 720 || Math.abs(lane.local(pos).u) > 180) continue;
      for (const g of lane.guards) {
        const phase = this.time * (g.role === 2 ? 0.34 : 0.54) + g.role * 1.5;
        const patrol = [6, 4, 17, 4, 9, 0][g.role];
        g.turn = g.role === 5 ? Math.sin(phase) * 0.85 : Math.cos(phase) > 0 ? 0 : Math.PI;
        approach(g, { u: g.home.u, r: g.home.r + Math.sin(phase) * patrol }, dt * g.speed);
      }
    }
    if (!this.event) {
      this.hp = Math.min(150, this.hp + dt * 9);
      return;
    }
    if (this.state === 'alert' && (this.event.delay -= dt) <= 0) this.spawn();
    if (
      this.event.tier === 4 &&
      this.event.wave === 3 &&
      this.state === 'siege' &&
      this.lanes.some((l) => l.enemies.some((m) => m.r < 974))
    )
      this.awaken();
    if (this.vision > 0) {
      const before = this.vision;
      this.vision = Math.max(0, this.vision - dt);
      this.energy = Math.min(1000, this.energy + dt * 31);
      if (before > 3.5 && this.vision <= 3.5) {
        for (const l of this.lanes) for (const m of l.enemies) m.hp -= 90 + 10 * popcount(this.honors.rites);
        this.signal('thunder');
      }
    }
    for (const l of this.lanes) {
      if (!l.active) continue;
      const near = pos && l.local(pos).r > 810 && Math.abs(l.local(pos).u) < 140;
      l.debt += dt;
      if (l.debt >= (near ? 0.05 : 0.35)) {
        this.fight(l, l.debt, near ? pos : null);
        l.debt = 0;
        // A mage on the next front cannot undo a breach in the same frame.
        if (this.energy <= 0) break;
      }
    }
    if (this.hp <= 0) {
      this.hp = 150;
      this.signal('retreat');
    }
    if (this.energy <= 0) this.finish(false);
    else if (this.state !== 'alert' && !this.count) {
      if (this.event.wave < this.event.waves) {
        this.event.awakened = false;
        this.prepare();
      } else this.finish(true);
    }
  }
}
