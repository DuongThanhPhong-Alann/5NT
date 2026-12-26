import { Vector3, MathUtils } from 'three';

// All distances, including wheel rotation and seat positions, use the same
// 3D arc length as the track. Overruns put the end cars beyond the platform.
export function pathProfile(points) {
  const nodes = points.map((p) => new Vector3(...p));
  const lengths = [0];
  for (let i = 1; i < nodes.length; i++) lengths.push(lengths[i - 1] + nodes[i - 1].distanceTo(nodes[i]));
  const length = lengths.at(-1);
  function sample(d, out = new Vector3()) {
    let low = 0,
      high = nodes.length - 1;
    while (low + 1 < high) {
      const mid = (low + high) >> 1;
      if (lengths[mid] <= d) low = mid;
      else high = mid;
    }
    return out.lerpVectors(nodes[low], nodes[high], (d - lengths[low]) / (lengths[high] - lengths[low] || 1));
  }
  return { length, lengths, sample };
}

export function shuttle(kind, name, stops, sections, speed, dwell = 4) {
  const path = pathProfile([sections[0][0], ...sections.flatMap((points) => points.slice(1))]);
  let index = 0;
  const distances = [0];
  for (const section of sections) {
    index += section.length - 1;
    distances.push(path.lengths[index]);
  }
  const last = stops.length - 1;
  const schedule = [];
  let period = 0;
  for (let k = 0; k < last * 2; k++) {
    const dir = k < last ? 1 : -1;
    const from = dir > 0 ? k : last * 2 - k;
    const start = distances[from],
      end = distances[from + dir];
    const travel = Math.abs(end - start) / speed;
    schedule.push({ from, dir, start, end, arrival: period, departure: period + dwell, travel });
    period += dwell + travel;
  }
  let time = 0;
  const line = {
    kind,
    name,
    stops,
    path,
    period,
    dwell,
    distances,
    position: new Vector3(),
    seats: new Set(),
    advance(dt) {
      time = (time + dt) % period;
      const leg = schedule.findLast((s) => s.arrival <= time);
      this.dir = leg.dir;
      this.dock = time < leg.departure ? leg.from : -1;
      this.remaining = leg.departure - time;
      const u = Math.max(0, -this.remaining / leg.travel);
      this.distance = MathUtils.lerp(leg.start, leg.end, u * u * (3 - 2 * u));
      path.sample(this.distance, this.position);
    },
    ready(from, to) {
      return this.dock === from && (to - from) * this.dir > 0 && this.remaining > 1.1;
    },
    wait(from, to) {
      if (this.ready(from, to)) return 0;
      const leg = schedule.find((s) => s.from === from && s.dir === Math.sign(to - from));
      return (leg.arrival - time + period) % period;
    }
  };
  line.advance(0);
  return line;
}

// The same boarding rules apply to townspeople and the hero. Board only
// during the stop in the right direction, alight before the doors close.
export function passage(line, from, to, seat = 0) {
  const origin = line.stops[from].pos,
    pos = origin.clone();
  let blend = 0;
  return {
    line,
    from,
    to,
    pos,
    state: 'waiting',
    advance(dt) {
      if (this.state === 'done') return;
      if (this.state === 'waiting' && line.ready(from, this.to)) {
        if (seat) {
          const available = [seat, -seat].find((s) => !line.seats.has(s));
          if (!available) return;
          seat = available;
          line.seats.add(seat);
        }
        this.state = 'aboard';
      }
      if (this.state === 'aboard') {
        blend = Math.min(1, blend + dt * 1.2);
        const yaw = line.yaw || 0;
        pos.copy(line.position);
        pos.x += Math.cos(yaw) * seat;
        pos.z -= Math.sin(yaw) * seat;
        pos.lerp(origin, 1 - blend);
        if (line.dock === this.to) this.state = 'landing';
      }
      if (this.state === 'landing') {
        blend = Math.max(0, blend - dt * 1.2);
        pos.lerpVectors(line.stops[this.to].pos, line.position, blend);
        if (!blend) {
          line.seats.delete(seat);
          this.state = 'done';
        }
      }
    },
    leave() {
      if (this.state === 'waiting') {
        this.to = from;
        this.state = 'done';
      } else if (this.state === 'aboard') {
        this.to =
          line.dock >= 0 && line.remaining > 1
            ? line.dock
            : line.dir > 0
              ? line.distances.findIndex((d) => d > line.distance)
              : line.distances.findLastIndex((d) => d < line.distance);
      }
    }
  };
}

export function findRoute(graph, start, end) {
  const costs = new Map([[start, 0]]),
    previous = new Map(),
    queue = new Set([start]);
  while (queue.size) {
    let node;
    for (const n of queue) if (!node || costs.get(n) < costs.get(node)) node = n;
    queue.delete(node);
    if (node === end) break;
    for (const edge of graph.get(node) || []) {
      const cost = costs.get(node) + edge.cost;
      if (cost >= (costs.get(edge.end) ?? Infinity)) continue;
      costs.set(edge.end, cost);
      previous.set(edge.end, edge);
      queue.add(edge.end);
    }
  }
  const result = [];
  for (let n = end; n !== start; ) {
    const edge = previous.get(n);
    if (!edge) throw Error('Disconnected route ' + start + ' → ' + end);
    result.unshift(edge);
    n = edge.start;
  }
  return result;
}

// Navigation nodes are named floor positions. A line is one edge between
// any two of its stations, so through passengers stay aboard at minor stops.
export function transportNetwork() {
  const graph = new Map(),
    nodes = new Map(),
    lines = [],
    walkers = [],
    effects = [],
    sources = [];
  function node(name, point) {
    nodes.set(name, new Vector3(...point));
    graph.set(name, []);
    return name;
  }
  function walk(start, end, via = [], motion = null) {
    const path = pathProfile([nodes.get(start).toArray(), ...via, nodes.get(end).toArray()]);
    graph.get(start).push({ start, end, path, dir: 1, cost: path.length / 3, motion });
    graph.get(end).push({ start: end, end: start, path, dir: -1, cost: path.length / 3, motion });
  }
  function service(kind, name, stations, sections, speed) {
    const stops = stations.map(([label, platform]) => ({ label, pos: new Vector3(...platform) }));
    const line = shuttle(kind, name, stops, sections, speed);
    lines.push(line);
    for (const { label, pos } of stops) node(label, pos.toArray());
    stops.forEach(({ label: start }, from) =>
      stops.forEach(({ label: end }, to) => {
        if (from !== to)
          graph
            .get(start)
            .push({
              start,
              end,
              line,
              from,
              to,
              cost: line.dwell + Math.abs(line.distances[from] - line.distances[to]) / speed
            });
      })
    );
    return line;
  }
  function commute(jobs, role, visits, delay = 0, speed = 3.2) {
    const legs = visits.map((v, i) => findRoute(graph, v, visits[(i + 1) % visits.length]));
    const pos = nodes.get(visits[0]).clone();
    let dest = 0,
      step = 0,
      distance = 0,
      pause = delay;
    const old = new Vector3();
    const walker = {
      pos,
      yaw: 0,
      moving: false,
      visits,
      legs,
      ride: null,
      at: visits[0],
      deliveries: 0,
      advance(dt) {
        this.moving = false;
        if ((pause -= dt) > 0) return;
        this.at = null;
        const edge = legs[dest][step];
        old.copy(pos);
        let arrived;
        if (edge.line) {
          this.ride ??= passage(edge.line, edge.from, edge.to, this.seat);
          this.ride.advance(dt);
          pos.copy(this.ride.pos);
          arrived = this.ride.state === 'done';
          this.yaw = edge.line.yaw || 0;
        } else {
          const { path, dir } = edge;
          distance = Math.min(path.length, distance + speed * dt);
          const d = dir === 1 ? distance : path.length - distance;
          path.sample(d, pos);
          if (edge.motion) pos.y += edge.motion(d / path.length);
          arrived = distance >= path.length;
        }
        if (!this.ride || this.ride.state === 'landing') {
          const dx = pos.x - old.x,
            dz = pos.z - old.z;
          this.moving = dx * dx + dz * dz > 1e-6;
          if (this.moving) this.yaw = Math.atan2(dx, dz);
        }
        if (!arrived) return;
        this.ride = null;
        distance = 0;
        if (++step === legs[dest].length) {
          step = 0;
          dest = (dest + 1) % legs.length;
          this.at = visits[dest];
          this.deliveries++;
          pause = 3 + (delay % 3);
        }
      },
      seat: walkers.length % 2 ? -1.25 : 1.25
    };
    walkers.push(walker);
    jobs.push({ x: pos.x, y: pos.y, z: pos.z, role, yaw: 0, walker });
    return walker;
  }
  function source(kind, x, y, z, range = 32) {
    sources.push({ kind, pos: new Vector3(x, y, z), range, next: 0 });
  }
  let time = 0;
  function update(dt, player, sound, hour) {
    time += dt;
    for (const line of lines) {
      line.advance(dt);
      line.animate?.(time, dt, player);
      if (line.dock < 0 && time >= (line.nextSound || 0)) {
        const volume = 1 - player.distanceTo(line.position) / 48;
        if (volume > 0) line.nextSound = time + (sound?.playTransit(line.kind, volume) || 0.45);
      }
    }
    for (const animate of effects) animate(time, dt, player, hour);
    for (const w of walkers) w.advance(dt);
    for (const src of sources) {
      if (time < src.next) continue;
      const volume = 1 - player.distanceTo(src.pos) / src.range;
      if (volume > 0) src.next = time + (sound?.playTransit(src.kind, volume) || 0.8);
    }
  }
  return { lines, walkers, effects, sources, graph, nodes, node, walk, service, commute, source, update };
}
