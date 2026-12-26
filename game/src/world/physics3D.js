import * as THREE from 'three';

/**
 * True 3D Multi-Story Physics, Gravity, Solid AABB Wall Sliding, Ceiling Blocking,
 * Walkable Floors / Sloped Staircases / Basements & Smart Indoor Camera Collision!
 *
 * Replaces flat 2D movement so heroes genuinely experience gravity, climb multi-story
 * staircases, descend into underground basements, cannot clip through walls/pillars/furniture,
 * and can walk cleanly through all 20 Palace rooms and multi-floor Hero Villas.
 */
export class WorldPhysics3D {
  constructor() {
    this.reset();
  }

  reset() {
    /** @type {Array<{minX:number, maxX:number, minY:number, maxY:number, minZ:number, maxZ:number, tag?:string, blockCam?:boolean}>} */
    this.solidBoxes = [];
    /** @type {Array<{x:number, z:number, r:number, minY:number, maxY:number}>} */
    this.solidCylinders = [];
    /** @type {Array<{minX:number, maxX:number, minZ:number, maxZ:number, minY:number, maxY:number, getY:(x:number,z:number)=>number, thickness:number, isStair?:boolean}>} */
    this.walkSurfaces = [];
    /** @type {Array<{minX:number, maxX:number, minZ:number, maxZ:number, minY:number}>} */
    this.basementCuts = [];
    /** @type {Array<{minX:number, maxX:number, minY:number, maxY:number, minZ:number, maxZ:number, building:string, floor:string, room:string, roomNumber?:number}>} */
    this.roomZones = [];
  }

  /**
   * Add a solid 3D Axis-Aligned Bounding Box (wall, furniture, railing, pillar, closed building).
   */
  addBox(minX, maxX, minY, maxY, minZ, maxZ, opts = {}) {
    this.solidBoxes.push({
      minX: Math.min(minX, maxX),
      maxX: Math.max(minX, maxX),
      minY: Math.min(minY, maxY),
      maxY: Math.max(minY, maxY),
      minZ: Math.min(minZ, maxZ),
      maxZ: Math.max(minZ, maxZ),
      blockCam: opts.blockCam !== false,
      tag: opts.tag || '',
      dynamicState: opts.dynamicState || null
    });
  }

  /**
   * Convenience helper: add a solid box from center + full dimensions (matches Three.js BoxGeometry!).
   */
  addBoxCenter(cx, cy, cz, w, h, d, opts = {}) {
    this.addBox(cx - w / 2, cx + w / 2, cy - h / 2, cy + h / 2, cz - d / 2, cz + d / 2, opts);
  }

  /**
   * Add a solid vertical cylinder collider (columns, statues, trees, circular buildings).
   */
  addCylinder(x, z, r, minY = -20, maxY = 80) {
    this.solidCylinders.push({ x, z, r, minY, maxY });
  }

  /**
   * Add a flat walkable floor/terrace/roof/balcony slab (top surface at `topY`, solid ceiling underside at `topY - thickness`).
   */
  addFloor(minX, maxX, minZ, maxZ, topY, thickness = 0.42) {
    const x0 = Math.min(minX, maxX);
    const x1 = Math.max(minX, maxX);
    const z0 = Math.min(minZ, maxZ);
    const z1 = Math.max(minZ, maxZ);
    this.walkSurfaces.push({
      minX: x0,
      maxX: x1,
      minZ: z0,
      maxZ: z1,
      minY: topY - thickness,
      maxY: topY,
      thickness,
      getY: () => topY
    });
  }

  /**
   * Add a sloped walkable staircase / ramp smoothly interpolating from `(axisStart -> yStart)` to `(axisEnd -> yEnd)`.
   * `axis`: 'x' | 'z'
   */
  addRamp(minX, maxX, minZ, maxZ, axis, axisStart, axisEnd, yStart, yEnd) {
    const x0 = Math.min(minX, maxX);
    const x1 = Math.max(minX, maxX);
    const z0 = Math.min(minZ, maxZ);
    const z1 = Math.max(minZ, maxZ);
    const span = axisEnd - axisStart || 1;
    this.walkSurfaces.push({
      minX: x0,
      maxX: x1,
      minZ: z0,
      maxZ: z1,
      minY: Math.min(yStart, yEnd) - 0.5,
      maxY: Math.max(yStart, yEnd),
      thickness: 0.45,
      isStair: true,
      getY: (x, z) => {
        const coord = axis === 'x' ? x : z;
        const t = Math.max(0, Math.min(1, (coord - axisStart) / span));
        return yStart + (yEnd - yStart) * t;
      }
    });
  }

  /**
   * Carve an opening in default exterior terrain so player can descend cleanly into an underground basement!
   */
  addBasementCut(minX, maxX, minZ, maxZ, basementFloorY = -6.5) {
    this.basementCuts.push({
      minX: Math.min(minX, maxX),
      maxX: Math.max(minX, maxX),
      minZ: Math.min(minZ, maxZ),
      maxZ: Math.max(minZ, maxZ),
      minY: basementFloorY
    });
  }

  /**
   * Register a named 3D room volume for live HUD room detection.
   */
  addRoomZone({ minX, maxX, minY, maxY, minZ, maxZ, building, floor, room, roomNumber = null }) {
    this.roomZones.push({
      minX: Math.min(minX, maxX),
      maxX: Math.max(minX, maxX),
      minY: Math.min(minY, maxY),
      maxY: Math.max(minY, maxY),
      minZ: Math.min(minZ, maxZ),
      maxZ: Math.max(minZ, maxZ),
      building,
      floor,
      room,
      roomNumber
    });
  }

  /**
   * Merge another PhysicsCollection (e.g. returned from buildLightThroneSanctuary or buildCapitalHeroVilla)
   * translated by world offset `(ox, oy, oz)`.
   */
  mergeLocal(localData, ox = 0, oy = 0, oz = 0) {
    if (!localData) return;
    if (localData.solidBoxes) {
      for (const b of localData.solidBoxes) {
        this.addBox(b.minX + ox, b.maxX + ox, b.minY + oy, b.maxY + oy, b.minZ + oz, b.maxZ + oz, b);
      }
    }
    if (localData.solidCylinders) {
      for (const c of localData.solidCylinders) {
        this.addCylinder(c.x + ox, c.z + oz, c.r, c.minY + oy, c.maxY + oy);
      }
    }
    if (localData.walkSurfaces) {
      for (const s of localData.walkSurfaces) {
        if(s.type==='deck'){
          const x=s.ax+ox,z=s.az+oz;
          const {dx,dz,span,width}=s;
          this.walkSurfaces.push({
            minX:s.minX+ox,maxX:s.maxX+ox,minZ:s.minZ+oz,maxZ:s.maxZ+oz,isStair:true,
            minY:Math.min(s.ay,s.by)+oy-1,maxY:Math.max(s.ay,s.by)+oy,
            getY(px,pz){
              const along=((px-x)*dx+(pz-z)*dz)/span;
              const lateral=Math.abs((px-x)*dz-(pz-z)*dx)/span;
              if(lateral>(s.motion?.width ?? width)*.5 || along<-.22 || along>span+.22) return -Infinity;
              return s.ay+oy+(s.by-s.ay)*Math.max(0,Math.min(1,along/span))+(s.motion?.offset ?? 0);
            }
          });
        } else if (s.type === 'ramp') {
          const aStart = s.axis === 'x' ? s.axisStart + ox : s.axisStart + oz;
          const aEnd = s.axis === 'x' ? s.axisEnd + ox : s.axisEnd + oz;
          this.addRamp(
            s.minX + ox, s.maxX + ox, s.minZ + oz, s.maxZ + oz,
            s.axis, aStart, aEnd, s.yStart + oy, s.yEnd + oy
          );
        } else {
          this.addFloor(s.minX + ox, s.maxX + ox, s.minZ + oz, s.maxZ + oz, s.topY + oy, s.thickness ?? 0.42);
        }
      }
    }
    if (localData.basementCuts) {
      for (const bc of localData.basementCuts) {
        this.addBasementCut(bc.minX + ox, bc.maxX + ox, bc.minZ + oz, bc.maxZ + oz, bc.minY + oy);
      }
    }
    if (localData.roomZones) {
      for (const rz of localData.roomZones) {
        this.addRoomZone({
          minX: rz.minX + ox, maxX: rz.maxX + ox,
          minY: rz.minY + oy, maxY: rz.maxY + oy,
          minZ: rz.minZ + oz, maxZ: rz.maxZ + oz,
          building: rz.building, floor: rz.floor, room: rz.room, roomNumber: rz.roomNumber
        });
      }
    }
  }

  /**
   * Computes the highest valid supporting surface at `(x, z)` reachable from current `footY`
   * (allowing smooth `stepUp` for climbing stairs & curbs while preventing snapping up onto roofs overhead!).
   */
  getSupportHeight(x, z, footY, baseTerrainY, stepUp = 0.72) {
    let inBasementCut = false;
    let lowestCutY = -999;
    for (let i = 0; i < this.basementCuts.length; i++) {
      const bc = this.basementCuts[i];
      if (x >= bc.minX && x <= bc.maxX && z >= bc.minZ && z <= bc.maxZ) {
        inBasementCut = true;
        lowestCutY = Math.max(lowestCutY, bc.minY);
      }
    }

    // If standing inside a stairwell/basement hole and below terrain top, ignore terrain surface above us!
    let bestY = (inBasementCut && footY < baseTerrainY - 0.15) ? lowestCutY : baseTerrainY;
    // Also if inside a basement cut right at ground level, allow stepping onto the descending staircase
    if (inBasementCut && footY <= baseTerrainY + 0.35) {
      bestY = lowestCutY;
    }

    const maxReachY = footY + stepUp;
    for (let i = 0; i < this.walkSurfaces.length; i++) {
      const s = this.walkSurfaces[i];
      if (x >= s.minX && x <= s.maxX && z >= s.minZ && z <= s.maxZ) {
        const sy = s.getY(x, z);
        if (sy <= maxReachY && sy > bestY) {
          bestY = sy;
        }
      }
    }
    return bestY;
  }

  /**
   * Checks whether a solid ceiling slab sits directly above the player's head (prevents jumping through 2nd floor!).
   */
  getCeilingHeight(x, z, footY) {
    let ceilingY = Infinity;
    for (let i = 0; i < this.walkSurfaces.length; i++) {
      const s = this.walkSurfaces[i];
      if (s.isStair) continue;
      if (x >= s.minX && x <= s.maxX && z >= s.minZ && z <= s.maxZ) {
        const underside = s.maxY - (s.thickness || 0.42);
        if (underside > footY + 0.8 && underside < ceilingY) {
          ceilingY = underside;
        }
      }
    }
    for (let i = 0; i < this.solidBoxes.length; i++) {
      const b = this.solidBoxes[i];
      if (b.dynamicState && !b.dynamicState.enabled) continue;
      if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ) {
        if (b.minY > footY + 0.8 && b.minY < ceilingY) {
          ceilingY = b.minY;
        }
      }
    }
    return ceilingY;
  }

  /**
   * Checks if cylinder `(x, z, radius)` spanning `[footY + stepUp, footY + height]` collides with any solid wall/furniture/pillar.
   */
  collidesHorizontal(x, z, footY, radius = 0.42, height = 2.24, stepUp = 0.56) {
    const checkMinY = footY + stepUp;
    const checkMaxY = footY + height;

    for (let i = 0; i < this.solidBoxes.length; i++) {
      const b = this.solidBoxes[i];
      if (b.dynamicState && !b.dynamicState.enabled) continue;
      if (checkMaxY <= b.minY || checkMinY >= b.maxY) continue;
      // Closest point on AABB to cylinder center in XZ
      const cx = Math.max(b.minX, Math.min(x, b.maxX));
      const cz = Math.max(b.minZ, Math.min(z, b.maxZ));
      const dx = x - cx;
      const dz = z - cz;
      if (dx * dx + dz * dz < radius * radius) {
        return true;
      }
    }

    for (let i = 0; i < this.solidCylinders.length; i++) {
      const c = this.solidCylinders[i];
      if (checkMaxY <= c.minY || checkMinY >= c.maxY) continue;
      const dx = x - c.x;
      const dz = z - c.z;
      const minD = c.r + radius;
      if (dx * dx + dz * dz < minD * minD) {
        return true;
      }
    }
    return false;
  }

  // Sweep straight-line skills through the same solids as walking. Return the fraction
  // actually reachable so the trail and impact can stop at the same place as the hero.
  sweepFraction(pos, dx, dz, blocked = null) {
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.25));
    for (let i=1; i<=n; i++) {
      const x = pos.x + dx*i/n, z = pos.z + dz*i/n;
      if (blocked?.(x,z,pos.y) || this.collidesHorizontal(x,z,pos.y)) return (i-1)/n;
    }
    return 1;
  }

  flyAndCollide(pos, dx, dy, dz, terrainY, blocked = null, altitudeLimit = 190) {
    const steps = Math.max(1,Math.ceil(Math.hypot(dx,dy,dz)/0.25));
    let landed = false;
    for (let i=0;i<steps;i++) {
      const x=pos.x+dx/steps, z=pos.z+dz/steps;
      if (!blocked?.(x,z,pos.y) && !this.collidesHorizontal(x,z,pos.y,0.42,2.24,0)) {
        pos.x=x;
        pos.z=z;
      }
      const floor=this.getSupportHeight(pos.x,pos.z,pos.y,terrainY(pos.x,pos.z),0.3);
      const ceiling=this.getCeilingHeight(pos.x,pos.z,pos.y);
      const y=Math.min(altitudeLimit,ceiling-2.24,pos.y+dy/steps);
      if (dy<0 && y<=floor+0.08) {
        pos.y=floor;
        landed=true;
        break;
      }
      const target=Math.max(floor+0.05,y);
      if (!this.collidesHorizontal(pos.x,pos.z,target,0.42,2.24,0)) pos.y=target;
    }
    return landed;
  }

  /**
   * Moves player with sub-stepped wall-sliding, true gravity, stair climbing, ledge drop-offs & ceiling collision!
   */
  moveAndCollide({
    pos,
    velY,
    isGrounded,
    dx,
    dz,
    dt,
    getBaseTerrainY,
    extraBlockCheck = null,
    radius = 0.42,
    height = 2.24
  }) {
    const GRAVITY = 26.0;
    const dist = Math.hypot(dx, dz);
    // Keep vertical travel on the steepest graded deck under the 36 cm
    // ledge threshold. Sample even the final substep before gravity.
    const steps = Math.max(1, Math.ceil(dist / 0.25));
    const sx = dx / steps;
    const sz = dz / steps;
    let grounded = isGrounded;

    for (let s = 0; s < steps; s++) {
      // Independent X sliding
      if (Math.abs(sx) > 1e-6) {
        const tryX = pos.x + sx;
        const blockedX =
          (extraBlockCheck && extraBlockCheck(tryX, pos.z, pos.y)) ||
          this.collidesHorizontal(tryX, pos.z, pos.y, radius, height);
        if (!blockedX) {
          pos.x = tryX;
        }
      }
      // Independent Z sliding
      if (Math.abs(sz) > 1e-6) {
        const tryZ = pos.z + sz;
        const blockedZ =
          (extraBlockCheck && extraBlockCheck(pos.x, tryZ, pos.y)) ||
          this.collidesHorizontal(pos.x, tryZ, pos.y, radius, height);
        if (!blockedZ) {
          pos.z = tryZ;
        }
      }

      // Follow walkable slopes at each substep. A sprint may cover several stair
      // treads per frame, even though each individual rise is within step height.
      if (grounded && dist > 0) {
        const y = this.getSupportHeight(pos.x, pos.z, pos.y, getBaseTerrainY(pos.x, pos.z));
        const delta = y - pos.y;
        if (delta < -0.36) grounded = false;
        else if (delta <= 0.72) pos.y = y;
      }
    }

    const baseTerrainY = getBaseTerrainY(pos.x, pos.z);
    const supportY = this.getSupportHeight(pos.x, pos.z, pos.y, baseTerrainY, 0.72);
    const ceilingY = this.getCeilingHeight(pos.x, pos.z, pos.y);

    let nextVelY = velY;

    // If walking off a ledge/balcony/rooftop (support drops > 0.35m), enter TRUE GRAVITY FALL!
    if (grounded && pos.y > supportY + 0.36) {
      grounded = false;
      nextVelY = Math.min(nextVelY, -0.5);
    }

    if (!grounded) {
      nextVelY -= GRAVITY * dt;
      nextVelY = Math.max(-42, nextVelY);
      pos.y += nextVelY * dt;

      // Ceiling collision when jumping indoors
      if (nextVelY > 0 && pos.y + height > ceilingY) {
        pos.y = Math.max(supportY, ceilingY - height);
        nextVelY = -0.6;
      }

      // Ground / Floor / Stair landing
      if (pos.y <= supportY) {
        pos.y = supportY;
        nextVelY = 0;
        grounded = true;
      }
    } else {
      // Smooth stair climb / gentle downward ramp hug without teleport snap
      const deltaY = supportY - pos.y;
      if (Math.abs(deltaY) < 0.04) {
        pos.y = supportY;
      } else {
        pos.y += deltaY * Math.min(1, dt * 18);
      }
      nextVelY = 0;
    }

    return { velY: nextVelY, isGrounded: grounded, supportY };
  }

  /**
   * Returns the named room zone containing `(x, y + 0.9, z)`, or null if outdoors.
   */
  getRoomAt(x, y, z) {
    const cy = y + 0.9;
    for (let i = 0; i < this.roomZones.length; i++) {
      const r = this.roomZones[i];
      if (x >= r.minX && x <= r.maxX && cy >= r.minY && cy <= r.maxY && z >= r.minZ && z <= r.maxZ) {
        return r;
      }
    }
    return null;
  }

  /**
   * Smart 3D Camera Wall & Ceiling Pull-In: keeps camera cleanly below indoor ceilings
   * and pulls in before solid walls so houses, basements, and all 20 Palace rooms stay 100% unobstructed!
   */
  clampCameraPosition(target, desired) {
    const clampedDesired = desired.clone();
    // Keep camera strictly beneath indoor floor/ceiling slabs above the player's head!
    const ceilY = this.getCeilingHeight(target.x, target.z, target.y - 1.5);
    if (Number.isFinite(ceilY)) {
      const maxCamY = ceilY - 0.52;
      if (clampedDesired.y > maxCamY) {
        clampedDesired.y = Math.max(target.y - 0.35, maxCamY);
      }
    }

    const dir = new THREE.Vector3().subVectors(clampedDesired, target);
    const totalLen = dir.length();
    if (totalLen < 0.2) return clampedDesired;

    const samples = Math.max(16, Math.ceil(totalLen / 0.4));
    const probe = new THREE.Vector3();
    let bestT = 1.0;

    for (let s = 1; s <= samples; s++) {
      const t = s / samples;
      probe.copy(target).addScaledVector(dir, t);
      let hit = false;
      for (let i = 0; i < this.solidBoxes.length; i++) {
        const b = this.solidBoxes[i];
        if (!b.blockCam) continue;
        if (b.dynamicState && !b.dynamicState.enabled) continue;
        if (
          probe.x >= b.minX - 0.28 && probe.x <= b.maxX + 0.28 &&
          probe.y >= b.minY - 0.22 && probe.y <= b.maxY + 0.22 &&
          probe.z >= b.minZ - 0.28 && probe.z <= b.maxZ + 0.28
        ) {
          hit = true;
          break;
        }
      }
      if (!hit) {
        for (const c of this.solidCylinders) {
          if (probe.y < c.minY || probe.y > c.maxY) continue;
          if ((probe.x-c.x)**2 + (probe.z-c.z)**2 < (c.r+0.14)**2) {
            hit=true;
            break;
          }
        }
      }
      if (!hit && Number.isFinite(ceilY)) {
        // Also prevent camera from poking through upper floor slabs horizontally
        for (let i = 0; i < this.walkSurfaces.length; i++) {
          const ws = this.walkSurfaces[i];
          if (ws.isStair) continue;
          if (
            probe.x >= ws.minX && probe.x <= ws.maxX &&
            probe.z >= ws.minZ && probe.z <= ws.maxZ &&
            probe.y >= ws.minY - 0.15 && probe.y <= ws.maxY + 0.15
          ) {
            hit = true;
            break;
          }
        }
      }
      if (hit) {
        bestT = Math.max(0, (s - 1.2) / samples);
        break;
      }
    }

    return target.clone().addScaledVector(dir, bestT);
  }
}

/**
 * Helper builder for authoring local-coordinate building physics (Palace & Hero Houses)
 * that can then be merged into WorldPhysics3D at any world position!
 */
export function createLocalPhysicsCollector() {
  const data = {
    solidBoxes: [],
    solidCylinders: [],
    walkSurfaces: [],
    basementCuts: [],
    roomZones: []
  };
  return {
    data,
    addBox(minX, maxX, minY, maxY, minZ, maxZ, opts = {}) {
      data.solidBoxes.push({
        minX: Math.min(minX, maxX), maxX: Math.max(minX, maxX),
        minY: Math.min(minY, maxY), maxY: Math.max(minY, maxY),
        minZ: Math.min(minZ, maxZ), maxZ: Math.max(minZ, maxZ),
        blockCam: opts.blockCam !== false, tag: opts.tag || '',
        dynamicState: opts.dynamicState || null
      });
    },
    addBoxCenter(cx, cy, cz, w, h, d, opts = {}) {
      this.addBox(cx - w / 2, cx + w / 2, cy - h / 2, cy + h / 2, cz - d / 2, cz + d / 2, opts);
    },
    addCylinder(x, z, r, minY = -20, maxY = 80) {
      data.solidCylinders.push({ x, z, r, minY, maxY });
    },
    addDeck([ax,ay,az],[bx,by,bz],width,motion) {
      const dx=bx-ax,dz=bz-az,span=Math.hypot(dx,dz);
      data.walkSurfaces.push({type:'deck',ax,ay,az,by,dx,dz,span,width,motion,
        minX:Math.min(ax,bx)-width,maxX:Math.max(ax,bx)+width,
        minZ:Math.min(az,bz)-width,maxZ:Math.max(az,bz)+width});
    },
    addFloor(minX, maxX, minZ, maxZ, topY, thickness = 0.42) {
      data.walkSurfaces.push({
        type: 'floor',
        minX: Math.min(minX, maxX), maxX: Math.max(minX, maxX),
        minZ: Math.min(minZ, maxZ), maxZ: Math.max(minZ, maxZ),
        topY, thickness
      });
    },
    addRamp(minX, maxX, minZ, maxZ, axis, axisStart, axisEnd, yStart, yEnd) {
      data.walkSurfaces.push({
        type: 'ramp',
        minX: Math.min(minX, maxX), maxX: Math.max(minX, maxX),
        minZ: Math.min(minZ, maxZ), maxZ: Math.max(minZ, maxZ),
        axis, axisStart, axisEnd, yStart, yEnd
      });
    },
    addBasementCut(minX, maxX, minZ, maxZ, minY = -6.5) {
      data.basementCuts.push({
        minX: Math.min(minX, maxX), maxX: Math.max(minX, maxX),
        minZ: Math.min(minZ, maxZ), maxZ: Math.max(minZ, maxZ),
        minY
      });
    },
    addRoomZone(rz) {
      data.roomZones.push(rz);
    }
  };
}
