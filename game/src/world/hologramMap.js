import * as THREE from 'three';
import { ELEMENTS, ELEMENT_ORDER } from '../data/loreData.js';

const UMBRA_HOLO_DESTINATION = {
  name: 'Hắc Ám',
  color: '#c09aff',
  colorHex: 0xc09aff,
  kingdom: { shortName: 'Vương quốc Hắc Ám' }
};

function createHoloLabelTexture(title, sub, colorHex) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 148;
  const ctx = c.getContext('2d');

  // Translucent sci-fi / arcane holographic glass frame
  ctx.fillStyle = 'rgba(6, 16, 36, 0.84)';
  ctx.beginPath();
  ctx.roundRect(10, 10, 492, 128, 22);
  ctx.fill();

  ctx.strokeStyle = colorHex;
  ctx.lineWidth = 6;
  ctx.shadowColor = colorHex;
  ctx.shadowBlur = 16;
  ctx.stroke();

  ctx.shadowBlur = 0;
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 48px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 256, 66);

  ctx.fillStyle = colorHex;
  ctx.font = '700 29px "Segoe UI", system-ui, sans-serif';
  ctx.fillText(sub, 256, 108);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRuneCircleCanvas(colorStr) {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d');

  const g = ctx.createRadialGradient(256, 256, 30, 256, 256, 250);
  g.addColorStop(0, `${colorStr}33`);
  g.addColorStop(0.7, `${colorStr}18`);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = colorStr;
  ctx.shadowColor = colorStr;
  ctx.shadowBlur = 14;
  [236, 218, 164, 118, 62].forEach((r, i) => {
    ctx.lineWidth = i === 0 ? 6 : 3.5;
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Double overlapping sacred stars (10-pointed Ngũ Hành seal)
  ctx.lineWidth = 4;
  for (let s = 0; s < 2; s++) {
    ctx.beginPath();
    for (let i = 0; i <= 5; i++) {
      const a = (i * 2 / 5) * Math.PI * 2 - Math.PI / 2 + s * (Math.PI / 5);
      const x = 256 + Math.cos(a) * 214;
      const y = 256 + Math.sin(a) * 214;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Arcane rune ticks around perimeter
  for (let k = 0; k < 36; k++) {
    const a = (k / 36) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(256 + Math.cos(a) * 218, 256 + Math.sin(a) * 218);
    ctx.lineTo(256 + Math.cos(a) * 236, 256 + Math.sin(a) * 236);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildMiniKingdomSculpt(id, colorHex) {
  const g = new THREE.Group();
  const holoMat = new THREE.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.88
  });
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    wireframe: true,
    transparent: true,
    opacity: 0.32
  });

  // Glowing pedestal ring for each spatial region
  const baseRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.18, 0.08, 8, 28),
    new THREE.MeshBasicMaterial({ color: colorHex })
  );
  baseRing.rotation.x = Math.PI / 2;
  const baseDisc = new THREE.Mesh(
    new THREE.CircleGeometry(1.12, 24),
    new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.28, side: THREE.DoubleSide })
  );
  baseDisc.rotation.x = -Math.PI / 2;
  g.add(baseRing, baseDisc);

  if (id === 'kim') {
    // Sculpted Golden Motherstone Spire & Flanking Peaks
    const peak = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.85, 6), holoMat);
    peak.position.y = 0.92;
    const peakW = new THREE.Mesh(new THREE.ConeGeometry(0.71, 1.9, 6), wireMat);
    peakW.position.y = 0.92;
    const sub1 = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.1, 5), holoMat);
    sub1.position.set(-0.55, 0.55, 0.25);
    const sub2 = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.95, 5), holoMat);
    sub2.position.set(0.55, 0.48, -0.2);
    g.add(peak, peakW, sub1, sub2);
  } else if (id === 'moc') {
    // Glowing Mini World Tree
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 1.15, 8), new THREE.MeshBasicMaterial({ color: 0xa16207 }));
    trunk.position.y = 0.58;
    const canopy = new THREE.Mesh(new THREE.IcosahedronGeometry(0.88, 1), holoMat);
    canopy.scale.set(1.15, 0.82, 1.15);
    canopy.position.y = 1.45;
    const canopyW = new THREE.Mesh(new THREE.IcosahedronGeometry(0.92, 1), wireMat);
    canopyW.scale.set(1.15, 0.82, 1.15);
    canopyW.position.y = 1.45;
    g.add(trunk, canopy, canopyW);
  } else if (id === 'thuy') {
    // Ocean Isle + Swirling Aqua Wave Ring
    const isle = new THREE.Mesh(new THREE.ConeGeometry(0.78, 0.72, 12), new THREE.MeshBasicMaterial({ color: 0x7dd3fc }));
    isle.position.y = 0.36;
    const wave = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.14, 8, 24), holoMat);
    wave.rotation.x = Math.PI / 2.2;
    wave.position.y = 0.95;
    const pearl = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 1), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    pearl.position.y = 1.25;
    g.add(isle, wave, pearl);
  } else if (id === 'hoa') {
    // Central Volcano + Glowing Magma Flame Plume
    const volc = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.88, 1.15, 10), new THREE.MeshBasicMaterial({ color: 0x7f1d1d }));
    volc.position.y = 0.58;
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.15, 7), holoMat);
    flame.position.y = 1.48;
    const flameCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
    flameCore.position.y = 1.35;
    g.add(volc, flame, flameCore);
  } else if (id === 'umbra') {
    const citadel = new THREE.Mesh(new THREE.ConeGeometry(0.77, 1.72, 6), new THREE.MeshBasicMaterial({ color: 0x171124 }));
    citadel.position.y = 0.86;
    const wire = new THREE.Mesh(new THREE.ConeGeometry(0.82, 1.78, 6), wireMat);
    wire.position.y = 0.88;
    const crown = new THREE.Mesh(new THREE.OctahedronGeometry(0.43, 1), holoMat);
    crown.position.y = 1.96;
    const eclipse = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.085, 8, 32), holoMat);
    eclipse.rotation.x = Math.PI / 2;
    eclipse.position.y = 1.42;
    g.add(citadel, wire, crown, eclipse);
  } else {
    // Terrasand Desert Pyramids & Emerald Oasis
    const pyr = new THREE.Mesh(new THREE.ConeGeometry(0.82, 1.35, 4), holoMat);
    pyr.position.set(-0.22, 0.68, -0.1);
    const pyrW = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.4, 4), wireMat);
    pyrW.position.set(-0.22, 0.68, -0.1);
    const oasis = new THREE.Mesh(new THREE.CircleGeometry(0.48, 16), new THREE.MeshBasicMaterial({ color: 0x2dd4bf, side: THREE.DoubleSide }));
    oasis.rotation.x = -Math.PI / 2;
    oasis.position.set(0.42, 0.08, 0.35);
    g.add(pyr, pyrW, oasis);
  }

  return { group: g, baseRing };
}

/**
 * Projects a Dramatic 3D Interactive Holographic World Map Directly Above the Plaza Central Pillar!
 * Players hover & click/tap ANY of the 5 Floating 3D Kingdom Space Nodes directly in the 3D scene!
 */
export function buildPlazaHolographicMap() {
  const root = new THREE.Group();
  root.position.set(0, 11.4, 0);
  root.visible = false;

  // Hologram Light Cone beaming upward from the Central Crystal Orb (y = 7.4 -> 11.4)!
  const projCone = new THREE.Mesh(
    new THREE.CylinderGeometry(6.8, 1.3, 4.4, 32, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  projCone.position.y = -2.2;
  root.add(projCone);

  // Tilted Holographic Map Table Disc (faces slightly toward player camera for super-clear clickable visibility!)
  const mapStage = new THREE.Group();
  root.add(mapStage);

  const mapRuneTex = createRuneCircleCanvas('#38bdf8');
  const mapDisc = new THREE.Mesh(
    new THREE.CircleGeometry(7.2, 48),
    new THREE.MeshBasicMaterial({
      map: mapRuneTex,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  mapDisc.rotation.x = -Math.PI / 2;
  mapStage.add(mapDisc);

  const outerRim = new THREE.Mesh(
    new THREE.TorusGeometry(7.25, 0.11, 10, 64),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.92 })
  );
  outerRim.rotation.x = Math.PI / 2;
  const innerRim = new THREE.Mesh(
    new THREE.TorusGeometry(3.4, 0.06, 8, 48),
    new THREE.MeshBasicMaterial({ color: 0xf5c542, transparent: true, opacity: 0.85 })
  );
  innerRim.rotation.x = Math.PI / 2;
  mapStage.add(outerRim, innerRim);

  // Central Luminaria Marker at center of Holographic Map
  const centerBeacon = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.55, 1),
    new THREE.MeshBasicMaterial({ color: 0xfff3b0 })
  );
  centerBeacon.position.y = 0.65;
  mapStage.add(centerBeacon);

  // 5 Interactive Clickable 3D Floating Kingdom Space Nodes!
  const nodes = [];
  const hitTargets = [];
  const icons = { kim: '⛰', moc: '🌿', thuy: '🌊', hoa: '🌋', tho: '🏜', umbra: '🌑' };

  const destinations = [
    ...ELEMENT_ORDER.map((id) => ({ id, el: ELEMENTS[id] })),
    { id: 'umbra', el: UMBRA_HOLO_DESTINATION }
  ];
  destinations.forEach(({ id, el }, idx) => {
    const ang = (idx / destinations.length) * Math.PI * 2 - Math.PI / 2;
    const rad = 5.1;
    const nx = Math.cos(ang) * rad;
    const nz = Math.sin(ang) * rad;

    const nodeGroup = new THREE.Group();
    nodeGroup.position.set(nx, 0.35, nz);

    const sculpt = buildMiniKingdomSculpt(id, el.colorHex);
    nodeGroup.add(sculpt.group);

    // Floating crisp readable Holographic Nameplate Sprite above each Kingdom Node!
    const labelTex = createHoloLabelTexture(
      `${icons[id]} ${el.name}`,
      el.kingdom.shortName,
      el.color
    );
    const labelSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: labelTex, transparent: true, depthWrite: false })
    );
    labelSprite.scale.set(4.5, 1.32, 1);
    labelSprite.position.set(0, 2.75, 0);
    labelSprite.userData.holoKingdomId = id;
    nodeGroup.add(labelSprite);
    hitTargets.push(labelSprite);

    // Generous invisible 3D Raycast Hit Sphere covering both the Mini-Kingdom sculpture & its Label!
    const hitMesh = new THREE.Mesh(
      new THREE.SphereGeometry(2.15, 10, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitMesh.position.y = 1.35;
    hitMesh.userData.holoKingdomId = id;
    nodeGroup.add(hitMesh);
    hitTargets.push(hitMesh);

    // Glowing Ley-Line Beam connecting Center Beacon to each Kingdom Node
    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0.25, 0),
      new THREE.Vector3(nx, 0.35, nz)
    ]);
    const leyLine = new THREE.Line(
      lineGeo,
      new THREE.LineBasicMaterial({ color: el.colorHex, transparent: true, opacity: 0.65 })
    );
    mapStage.add(leyLine, nodeGroup);

    nodes.push({
      id,
      el,
      group: nodeGroup,
      sculpt: sculpt.group,
      baseRing: sculpt.baseRing,
      hitMesh,
      baseY: 0.35,
      phase: idx * 1.25,
      hovered: false
    });
  });

  return {
    root,
    mapStage,
    mapDisc,
    outerRim,
    innerRim,
    centerBeacon,
    nodes,
    hitTargets,
    active: false,
    openAnim: 0,
    setHovered(kingdomId) {
      nodes.forEach((n) => {
        n.hovered = n.id === kingdomId;
      });
    },
    update(dt, t, camYaw) {
      if (!this.active && this.openAnim <= 0.01) {
        root.visible = false;
        return;
      }
      root.visible = true;
      const targetAnim = this.active ? 1 : 0;
      this.openAnim += (targetAnim - this.openAnim) * Math.min(1, dt * 6.5);
      const ease = Math.max(0.01, this.openAnim);
      root.scale.set(ease, ease, ease);

      // Gently tilt Holographic Map facing the player's viewing azimuth so all 5 regions read clearly!
      mapStage.rotation.set(.21, camYaw, 0, 'YXZ');

      mapDisc.rotation.z = t * 0.22;
      innerRim.rotation.z = -t * 0.45;
      centerBeacon.rotation.y = t * 1.8;
      centerBeacon.position.y = 0.65 + Math.sin(t * 3.0) * 0.14;

      for (const n of nodes) {
        const targetSc = n.hovered ? 1.1 : 1.0;
        const curSc = n.group.scale.x;
        const nextSc = curSc + (targetSc - curSc) * Math.min(1, dt * 10);
        n.group.scale.setScalar(nextSc);
        n.group.position.y = n.baseY + Math.sin(t * 2.2 + n.phase) * 0.22 + (n.hovered ? 0.35 : 0);
        n.sculpt.rotation.y = t * (n.hovered ? 1.8 : 0.65) + n.phase;
      }
    }
  };
}

/**
 * Spawns a Dramatic 3-SECOND ANIME MAGIC TELEPORTATION CIRCLE right beneath & around the Player's feet!
 * - Counter-rotating calligraphic elemental rune seals under the hero's feet
 * - 3 Ascending glowing energy hoops rising continuously around the hero
 * - Translucent vertical teleport light curtain + 26 rising mana sparkles + linking tether to the Holographic Map
 * - Live countdown callback (3 -> 2 -> 1) and clean `onComplete()` at exactly 3.0 seconds!
 */
export function spawn3SecondTeleportCircle({
  scene,
  vfxEffects,
  playerPosRef,
  holoNodeWorldPos = null,
  element,
  duration = 3.0,
  onTick = null,
  onComplete = null
}) {
  const group = new THREE.Group();
  group.position.copy(playerPosRef);

  const runeTex = createRuneCircleCanvas(element.color);
  const innerRuneTex = createRuneCircleCanvas('#ffffff');

  // 1. Outer & Inner Counter-Rotating Magic Circles right under the Player's feet!
  const outerCircle = new THREE.Mesh(
    new THREE.CircleGeometry(3.8, 48),
    new THREE.MeshBasicMaterial({
      map: runeTex,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  outerCircle.rotation.x = -Math.PI / 2;
  outerCircle.position.y = 0.08;

  const innerCircle = new THREE.Mesh(
    new THREE.CircleGeometry(2.35, 36),
    new THREE.MeshBasicMaterial({
      map: innerRuneTex,
      color: element.colorHex,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  innerCircle.rotation.x = -Math.PI / 2;
  innerCircle.position.y = 0.12;

  // Solid crisp glowing ground rim so it stands out unmistakably even in bright sunlight!
  const solidRim = new THREE.Mesh(
    new THREE.RingGeometry(3.35, 3.65, 48),
    new THREE.MeshBasicMaterial({ color: element.colorHex, transparent: true, opacity: 0.88, side: THREE.DoubleSide, depthWrite: false })
  );
  solidRim.rotation.x = -Math.PI / 2;
  solidRim.position.y = 0.06;

  // 2. 3 Rising Luminous Elemental Hoops spiraling around the Hero!
  const hoops = [];
  for (let i = 0; i < 3; i++) {
    const hoop = new THREE.Mesh(
      new THREE.TorusGeometry(2.1 - i * 0.25, 0.08, 10, 42),
      new THREE.MeshBasicMaterial({ color: i === 1 ? 0xffffff : element.colorHex, transparent: true, opacity: 0.92 })
    );
    hoop.rotation.x = Math.PI / 2;
    hoop.position.y = i * 1.4;
    group.add(hoop);
    hoops.push({ mesh: hoop, phase: i / 3 });
  }

  // 3. Ascending Cylindrical Light Pillar Curtain around Hero!
  const curtain = new THREE.Mesh(
    new THREE.CylinderGeometry(2.4, 2.7, 10.5, 28, 1, true),
    new THREE.MeshBasicMaterial({
      color: element.colorHex,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  curtain.position.y = 5.25;

  // 4. 26 Rising Glowing Star Motes spiraling upward around the Player!
  const motes = [];
  const moteGeo = new THREE.OctahedronGeometry(0.14, 0);
  const moteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const moteColMat = new THREE.MeshBasicMaterial({ color: element.colorHex });
  for (let m = 0; m < 26; m++) {
    const mesh = new THREE.Mesh(moteGeo, m % 2 === 0 ? moteColMat : moteMat);
    const a = (m / 26) * Math.PI * 2;
    const r = 1.4 + (m % 4) * 0.55;
    mesh.position.set(Math.cos(a) * r, (m / 26) * 5.0, Math.sin(a) * r);
    group.add(mesh);
    motes.push({ mesh, a, r, phase: m / 26 });
  }

  group.add(outerCircle, innerCircle, solidRim, curtain);

  // Optional glowing energy tether beam linking the clicked Hologram Node down to the Player's Teleport Circle!
  let tether = null;
  if (holoNodeWorldPos) {
    const rel = holoNodeWorldPos.clone().sub(playerPosRef);
    const tetherLen = rel.length();
    tether = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.28, tetherLen, 10, 1, true),
      new THREE.MeshBasicMaterial({
        color: element.colorHex,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    const mid = rel.clone().multiplyScalar(0.5);
    mid.y += 0.8;
    tether.position.copy(mid);
    tether.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), rel.clone().normalize());
    group.add(tether);
  }

  let finished = false;
  scene.add(group);
  vfxEffects.push({
    mesh: group,
    age: 0,
    maxAge: duration + 0.15,
    update(dt, age) {
      const p = Math.min(1, age / duration);
      // Lock cleanly under hero's feet!
      group.position.set(playerPosRef.x, Math.max(0, playerPosRef.y), playerPosRef.z);

      const expand = Math.min(1, age / 0.35);
      outerCircle.scale.setScalar(expand);
      innerCircle.scale.setScalar(expand);
      solidRim.scale.setScalar(expand);

      // Accelerating spin as teleport charge approaches 3.0s!
      const spinSpeed = 1.2 + p * 4.5;
      outerCircle.rotation.z += dt * spinSpeed;
      innerCircle.rotation.z -= dt * spinSpeed * 1.45;

      hoops.forEach((h) => {
        const u = (h.phase + age * (0.55 + p * 0.75)) % 1;
        h.mesh.position.y = u * 5.2;
        h.mesh.scale.setScalar(1.12 - u * 0.35);
        h.mesh.rotation.z += dt * 3.0;
      });

      motes.forEach((mt) => {
        const u = (mt.phase + age * (0.65 + p * 0.6)) % 1;
        const a = mt.a + age * (2.6 + p * 3.0);
        const rad = mt.r * (1.0 - u * 0.35);
        mt.mesh.position.set(Math.cos(a) * rad, u * 6.5, Math.sin(a) * rad);
        mt.mesh.rotation.y += dt * 5.0;
      });

      // Light pillar brightens intensely as countdown reaches 0!
      curtain.material.opacity = 0.18 + Math.pow(p, 1.8) * 0.62;
      curtain.scale.set(1.0 + Math.sin(age * 18) * 0.05, 0.35 + p * 1.15, 1.0 + Math.sin(age * 18) * 0.05);

      const remaining = Math.max(0, Math.ceil(duration - age));
      onTick?.(remaining, p);

      if (!finished && age >= duration) {
        finished = true;
        onComplete?.();
      }
    }
  });
}
