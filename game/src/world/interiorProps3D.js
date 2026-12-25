import { batchRigid } from '../graphics/sceneTools.js';
import * as THREE from 'three';
import { createLocalPhysicsCollector } from './physics3D.js';
import {
  createWoodFloorTexture,
  createInteriorTileTexture,
  createRoomSignTexture
} from '../graphics/animeShaders.js';

/**
 * TRUE 3D ARCHITECTURAL PROPS, DOORS WITH SOLID DYNAMIC COLLISION, FURNITURE,
 * STORAGE VAULT (KHO CHỨA ĐỒ) & SPACIOUS WALKABLE 3D VILLAGE HOMES!
 * Eliminates flat 2D boxes — every door, bed, chest, barrel, table, chair & stove is real sculpted 3D!
 */

// Shared Lathe profile for curved oak wine/grain barrels!
let cachedBarrelGeo = null;
function getBarrelGeo() {
  if (cachedBarrelGeo) return cachedBarrelGeo;
  const pts = [
    new THREE.Vector2(0.01, 0),
    new THREE.Vector2(0.32, 0),
    new THREE.Vector2(0.42, 0.30),
    new THREE.Vector2(0.45, 0.56),
    new THREE.Vector2(0.42, 0.82),
    new THREE.Vector2(0.32, 1.08),
    new THREE.Vector2(0.01, 1.08)
  ];
  cachedBarrelGeo = new THREE.LatheGeometry(pts, 14);
  return cachedBarrelGeo;
}

/**
 * 1. REAL HINGED 3D PANELED WOODEN DOOR WITH SOLID DYNAMIC PHYSICS COLLIDER!
 * When closed (`isOpen === false`), `dynamicState.enabled = true` PHYSICALLY BLOCKS movement & camera!
 * Pressing `E` swings the door leaf smoothly 95° open AND disables the solid collider so you walk right through!
 */
export function buildRealisticDoor3D({
  x, y, z,
  width = 1.6,
  height = 3.0,
  axis = 'x', // 'x' = spans along X (faces Z), 'z' = spans along Z (faces X)
  isDouble = false,
  startOpen = false,
  woodMat,
  frameMat,
  metalMat,
  phys,
  id,
  label = '🚪 Mở / Đóng Cửa'
}) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  if (axis === 'z') group.rotation.y = Math.PI / 2;

  const fMat = frameMat || woodMat;
  const mMat = metalMat || new THREE.MeshStandardMaterial({ color: 0xd9a838, metalness: 0.85, roughness: 0.28 });

  // Solid 3D Door Jamb Frame (2 side posts + carved top lintel!)
  const jambW = 0.16;
  const jambD = 0.42;
  [-width / 2 - jambW / 2, width / 2 + jambW / 2].forEach((jx) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(jambW, height + 0.16, jambD), fMat);
    post.position.set(jx, (height + 0.16) / 2, 0);
    group.add(post);
  });
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(width + jambW * 2 + 0.16, 0.24, jambD + 0.08), fMat);
  lintel.position.set(0, height + 0.12, 0);
  group.add(lintel);

  // Helper to sculpt a paneled 3D door leaf with recessed bevel panels, iron hinges & curved brass handle!
  const makeLeaf = (leafW, isRightSide = false) => {
    const leaf = new THREE.Group();
    const slab = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.04, height - 0.06, 0.12), woodMat);
    const sx = isRightSide ? -leafW / 2 : leafW / 2;
    slab.position.set(sx, height / 2, 0);
    leaf.add(slab);

    // Raised 3D decorative wood paneling (top & bottom molding frames!)
    [height * 0.28, height * 0.72].forEach((py) => {
      const panel = new THREE.Mesh(
        new THREE.BoxGeometry(leafW * 0.68, height * 0.30, 0.16),
        fMat
      );
      panel.position.set(sx, py, 0);
      leaf.add(panel);
    });

    // Iron strap hinges on hinge side
    [0.55, height - 0.55].forEach((hy) => {
      const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 0.17), mMat);
      hinge.position.set(isRightSide ? -0.16 : 0.16, hy, 0);
      leaf.add(hinge);
    });

    // Sculpted brass handle on BOTH front & back faces!
    const hx = isRightSide ? -(leafW - 0.22) : (leafW - 0.22);
    [-0.11, 0.11].forEach((hz) => {
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.28, 0.03), mMat);
      plate.position.set(hx, 1.32, hz);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), mMat);
      knob.position.set(hx, 1.32, hz + (hz > 0 ? 0.06 : -0.06));
      leaf.add(plate, knob);
    });
    return leaf;
  };

  let pivotL = null;
  let pivotR = null;
  const openAng = 1.62;
  const initAng = startOpen ? openAng : 0;

  if (isDouble) {
    pivotL = new THREE.Group();
    pivotL.position.set(-width / 2, 0, 0);
    pivotL.add(makeLeaf(width / 2, false));
    pivotL.rotation.y = -initAng;

    pivotR = new THREE.Group();
    pivotR.position.set(width / 2, 0, 0);
    pivotR.add(makeLeaf(width / 2, true));
    pivotR.rotation.y = initAng;
    group.add(pivotL, pivotR);
  } else {
    pivotL = new THREE.Group();
    pivotL.position.set(-width / 2, 0, 0);
    pivotL.add(makeLeaf(width, false));
    pivotL.rotation.y = -initAng;
    group.add(pivotL);
  }

  // REAL SOLID DYNAMIC PHYSICS BOX (Blocks player & camera when door is CLOSED!)
  const dynamicState = { enabled: !startOpen };
  if (phys) {
    if (axis === 'x') {
      phys.addBox(x - width / 2, x + width / 2, y, y + height, z - 0.22, z + 0.22, {
        blockCam: true,
        tag: `door_${id}`,
        dynamicState
      });
    } else {
      phys.addBox(x - 0.22, x + 0.22, y, y + height, z - width / 2, z + width / 2, {
        blockCam: true,
        tag: `door_${id}`,
        dynamicState
      });
    }
  }

  const doorRef = {
    id,
    pivotL,
    pivotR,
    isOpen: startOpen,
    targetAngle: initAng,
    curAngle: initAng,
    dynamicState
  };

  const interactable = {
    id: `door_use_${id}`,
    label,
    pos: new THREE.Vector3(x, y, z),
    radius: 3.6,
    type: 'toggle_door',
    doorRef
  };

  return { group, doorRef, interactable };
}

/**
 * 2. SCULPTED 3D 4-POSTER BED WITH QUILT, PLUMP PILLOWS, CARVED HEADBOARD & GLOWING NIGHTSTAND LAMP!
 */
export function buildRealisticBed3D({ x, y, z, rotY = 0, quiltHex = 0x9e2b36, woodMat, trimMat }) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;

  const mattressMat = new THREE.MeshStandardMaterial({ color: 0xf8f5ee, roughness: 0.85 });
  const quiltMat = new THREE.MeshStandardMaterial({ color: quiltHex, roughness: 0.78 });
  const pillowMat = new THREE.MeshStandardMaterial({ color: 0xfffcf5, roughness: 0.82 });

  // 4 Turned Wooden Bedposts with Golden Finials
  [[-1.35, -1.75], [1.35, -1.75], [-1.35, 1.75], [1.35, 1.75]].forEach(([px, pz]) => {
    const postH = pz < 0 ? 2.15 : 1.35;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.11, postH, 10), woodMat);
    post.position.set(px, postH / 2, pz);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), trimMat);
    finial.position.set(px, postH + 0.08, pz);
    g.add(post, finial);
  });

  // Carved Arched Headboard & Footboard + Wooden Side Rails
  const headboard = new THREE.Mesh(new THREE.BoxGeometry(2.75, 1.45, 0.14), woodMat);
  headboard.position.set(0, 1.05, -1.75);
  const headArch = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.14, 16, 1, false, 0, Math.PI), woodMat);
  headArch.rotation.z = Math.PI / 2;
  headArch.rotation.y = Math.PI / 2;
  headArch.scale.set(0.45, 1, 1.15);
  headArch.position.set(0, 1.75, -1.75);
  const footboard = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.75, 0.14), woodMat);
  footboard.position.set(0, 0.65, 1.75);
  const frameBox = new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.32, 3.48), woodMat);
  frameBox.position.set(0, 0.42, 0);
  g.add(headboard, headArch, footboard, frameBox);

  // Thick Layered Mattress + Folded Quilted Duvet Blanket + 2 Plump Sculpted Pillows!
  const mattress = new THREE.Mesh(new THREE.BoxGeometry(2.54, 0.34, 3.34), mattressMat);
  mattress.position.set(0, 0.74, 0);
  const duvet = new THREE.Mesh(new THREE.BoxGeometry(2.60, 0.30, 2.38), quiltMat);
  duvet.position.set(0, 0.80, 0.46);
  const foldTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.60, 10), mattressMat);
  foldTrim.rotation.z = Math.PI / 2;
  foldTrim.position.set(0, 0.90, -0.72);
  g.add(mattress, duvet, foldTrim);

  [-0.62, 0.62].forEach((px) => {
    const pil = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), pillowMat);
    pil.scale.set(1.25, 0.42, 0.82);
    pil.position.set(px, 1.02, -1.22);
    g.add(pil);
  });

  // Bedside Oak Nightstand + Warm Glowing Glass-Dome Table Lamp!
  const stand = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.72, 0.68), woodMat);
  stand.position.set(1.92, 0.36, -1.35);
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.18, 10), trimMat);
  lampBase.position.set(1.92, 0.81, -1.35);
  const lampShade = new THREE.Mesh(
    new THREE.ConeGeometry(0.24, 0.30, 12),
    new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: 0xf5b82e, emissiveIntensity: 1.25 })
  );
  lampShade.position.set(1.92, 1.05, -1.35);
  g.add(stand, lampBase, lampShade);

  return g;
}

/**
 * 3. REAL 3D STORAGE VAULT / KHO CHỨA ĐỒ (Arched Treasure Chests, Lathe Barrels, Braced Crates, Shelving Racks & Grain Sacks!)
 */
export function buildRealisticStorageVault3D({ x, y, z, rotY = 0, woodMat, darkWoodMat, metalMat }) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;

  const ironMat = metalMat || new THREE.MeshStandardMaterial({ color: 0x3b3f4a, metalness: 0.82, roughness: 0.38 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xe2b13b, metalness: 0.9, roughness: 0.25 });
  const sackMat = new THREE.MeshStandardMaterial({ color: 0xd8c39e, roughness: 0.92 });
  const clayMat = new THREE.MeshStandardMaterial({ color: 0xb85d3b, roughness: 0.72 });

  // A. Two Ornate Arched-Lid 3D Treasure / Supply Chests!
  [-1.15, 0.95].forEach((cx, ci) => {
    const ch = new THREE.Group();
    ch.position.set(cx, 0, -0.8);
    ch.rotation.y = ci === 0 ? 0.12 : -0.18;
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.68, 0.84), darkWoodMat || woodMat);
    base.position.y = 0.34;
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.38, 12, 1, false, 0, Math.PI), woodMat);
    lid.rotation.z = Math.PI / 2;
    lid.position.y = 0.68;
    // Iron reinforcement straps + brass clasp lock
    [-0.56, 0, 0.56].forEach((sx) => {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.88), ironMat);
      strap.position.set(sx, 0.36, 0);
      const lidBand = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.035, 6, 14, Math.PI), ironMat);
      lidBand.rotation.y = Math.PI / 2;
      lidBand.position.set(sx, 0.68, 0);
      ch.add(strap, lidBand);
    });
    const lock = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.08), brassMat);
    lock.position.set(0, 0.62, 0.44);
    ch.add(base, lid, lock);
    g.add(ch);
  });

  // B. 4 Curved Lathe-Profile Oak Grain & Wine Barrels with Iron Hoops!
  const barrelGeo = getBarrelGeo();
  [[-2.2, 0.5], [-1.5, 1.2], [-2.3, 1.45], [2.2, -0.5]].forEach(([bx, bz]) => {
    const b = new THREE.Mesh(barrelGeo, woodMat);
    b.position.set(bx, 0, bz);
    const hoop1 = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.028, 6, 16), ironMat);
    hoop1.rotation.x = Math.PI / 2;
    hoop1.position.set(bx, 0.30, bz);
    const hoop2 = hoop1.clone();
    hoop2.position.y = 0.78;
    g.add(b, hoop1, hoop2);
  });

  // C. Stacked Cross-Braced Wooden Cargo Crates
  const addCrate = (cx, cy, cz, sz = 0.95, ry = 0) => {
    const cg = new THREE.Group();
    cg.position.set(cx, cy + sz / 2, cz);
    cg.rotation.y = ry;
    cg.add(new THREE.Mesh(new THREE.BoxGeometry(sz, sz, sz), woodMat));
    const frame = new THREE.Mesh(new THREE.BoxGeometry(sz + 0.04, 0.10, sz + 0.04), darkWoodMat || woodMat);
    frame.position.y = sz / 2 - 0.05;
    const frameB = frame.clone();
    frameB.position.y = -sz / 2 + 0.05;
    cg.add(frame, frameB);
    g.add(cg);
  };
  addCrate(1.9, 0, 0.7, 0.96, 0.08);
  addCrate(1.1, 0, 1.1, 0.88, -0.15);
  addCrate(1.65, 0.96, 0.8, 0.76, 0.32);

  // D. 3-Tier Timber Storage Rack loaded with Clay Amphorae & Woven Grain Sacks!
  const rack = new THREE.Group();
  rack.position.set(0, 0, -1.85);
  [-1.6, 1.6].forEach((rx) => {
    [-0.35, 0.35].forEach((rz) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.6, 0.12), darkWoodMat || woodMat);
      post.position.set(rx, 1.3, rz);
      rack.add(post);
    });
  });
  [0.55, 1.35, 2.15].forEach((sy, si) => {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(3.35, 0.08, 0.82), woodMat);
    shelf.position.set(0, sy, 0);
    rack.add(shelf);
    // Load clay jars & grain sacks on each shelf
    for (let k = -2; k <= 2; k++) {
      if ((k + si) % 2 === 0) {
        const jar = new THREE.Mesh(new THREE.SphereGeometry(0.20, 8, 8), clayMat);
        jar.scale.set(0.85, 1.35, 0.85);
        jar.position.set(k * 0.58, sy + 0.28, 0);
        rack.add(jar);
      } else {
        const sack = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), sackMat);
        sack.scale.set(1.1, 0.85, 0.9);
        sack.position.set(k * 0.58, sy + 0.22, 0);
        rack.add(sack);
      }
    }
  });
  g.add(rack);

  // Plump Woven Grain Sacks leaning by the barrels
  [[-0.75, 1.25], [-0.25, 1.4]].forEach(([sx, sz]) => {
    const sk = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 8), sackMat);
    sk.scale.set(0.95, 1.25, 0.85);
    sk.position.set(sx, 0.42, sz);
    g.add(sk);
  });

  return g;
}

/**
 * 4. SCULPTED 3D SOFA WITH ROLLED ARMRESTS, CUSHIONS & WOODEN FEET!
 */
export function buildRealisticSofa3D({ x, y, z, rotY = 0, fabricMat, woodMat }) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;

  // Wooden base & 4 carved feet
  const base = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.26, 1.15), woodMat);
  base.position.y = 0.28;
  g.add(base);
  [[-1.65, -0.45], [1.65, -0.45], [-1.65, 0.45], [1.65, 0.45]].forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.04, 0.18, 6), woodMat);
    foot.position.set(fx, 0.09, fz);
    g.add(foot);
  });

  // 3 Sculpted Seat Cushions + Tufted Backrest + Rolled Armrests!
  [-1.08, 0, 1.08].forEach((cx) => {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.24, 0.96), fabricMat);
    seat.position.set(cx, 0.53, 0.06);
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.72, 0.28), fabricMat);
    back.position.set(cx, 0.88, -0.42);
    back.rotation.x = -0.14;
    g.add(seat, back);
  });
  [-1.72, 1.72].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 1.18, 10), fabricMat);
    arm.rotation.x = Math.PI / 2;
    arm.position.set(ax, 0.68, 0);
    g.add(arm);
  });
  return g;
}

/**
 * 5. SCULPTED 3D DINING TABLE + 4 SLATTED WOODEN CHAIRS + CERAMIC TABLEWARE!
 */
export function buildRealisticTableAndChairs3D({ x, y, z, woodMat, cushionMat }) {
  const g = new THREE.Group();
  g.position.set(x, y, z);

  // Tabletop + 4 Tapered Legs
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.12, 3.1), woodMat);
  top.position.y = 0.88;
  g.add(top);
  [[-0.95, -1.32], [0.95, -1.32], [-0.95, 1.32], [0.95, 1.32]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.045, 0.86, 8), woodMat);
    leg.position.set(lx, 0.43, lz);
    g.add(leg);
  });

  // Ceramic Plates & Fruit Bowl on Table
  const plateMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 });
  [[-0.65, -0.8], [0.65, -0.8], [-0.65, 0.8], [0.65, 0.8]].forEach(([px, pz]) => {
    const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.04, 12), plateMat);
    pl.position.set(px, 0.96, pz);
    g.add(pl);
  });
  const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 8, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), plateMat);
  bowl.position.set(0, 1.06, 0);
  const fruit1 = new THREE.Mesh(new THREE.SphereGeometry(0.10, 8, 6), new THREE.MeshStandardMaterial({ color: 0xef4444 }));
  fruit1.position.set(-0.07, 1.06, 0.04);
  const fruit2 = new THREE.Mesh(new THREE.SphereGeometry(0.10, 8, 6), new THREE.MeshStandardMaterial({ color: 0xf59e0b }));
  fruit2.position.set(0.08, 1.06, -0.05);
  g.add(bowl, fruit1, fruit2);

  // 4 Real Sculpted Wooden Chairs with 4 Legs, Seat Cushion & Slatted Backrest!
  [[-1.35, -0.8, Math.PI / 2], [-1.35, 0.8, Math.PI / 2], [1.35, -0.8, -Math.PI / 2], [1.35, 0.8, -Math.PI / 2]].forEach(([cx, cz, ry]) => {
    const ch = new THREE.Group();
    ch.position.set(cx, 0, cz);
    ch.rotation.y = ry;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.08, 0.54), cushionMat || woodMat);
    seat.position.y = 0.50;
    ch.add(seat);
    [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.025, 0.50, 6), woodMat);
      leg.position.set(lx, 0.25, lz);
      ch.add(leg);
    });
    [-0.22, 0.22].forEach((bx) => {
      const stile = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.62, 6), woodMat);
      stile.position.set(bx, 0.82, -0.23);
      ch.add(stile);
    });
    [0.74, 0.96, 1.12].forEach((by) => {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.07, 0.04), woodMat);
      slat.position.set(0, by, -0.23);
      ch.add(slat);
    });
    g.add(ch);
  });
  return g;
}

/**
 * 6. REAL 3D KITCHEN HEARTH, HANGING IRON CAULDRON, BUTCHER BLOCK & COPPER PANS!
 */
export function buildRealisticKitchenHearth3D({ x, y, z, rotY = 0, stoneMat, woodMat, metalMat }) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;

  const ironMat = metalMat || new THREE.MeshStandardMaterial({ color: 0x2a2d36, metalness: 0.85, roughness: 0.35 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xd97736, metalness: 0.85, roughness: 0.26 });

  // Stone Hearth Base & Tapered Chimney Hood
  const counter = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.02, 1.25), stoneMat);
  counter.position.y = 0.51;
  const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 1.35, 1.8, 4), stoneMat);
  hood.rotation.y = Math.PI / 4;
  hood.position.set(-0.6, 2.85, -0.15);
  // Glowing Cooking Embers + Iron Cauldron suspended cleanly over fire!
  const coals = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.14, 0.78), new THREE.MeshBasicMaterial({ color: 0xff5a1f }));
  coals.position.set(-0.6, 1.06, 0);
  const pot = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), ironMat);
  pot.scale.set(1.0, 0.78, 1.0);
  pot.position.set(-0.6, 1.38, 0);
  const stew = new THREE.Mesh(new THREE.CircleGeometry(0.28, 12), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
  stew.rotation.x = -Math.PI / 2;
  stew.position.set(-0.6, 1.56, 0);
  // Wooden Butcher Cutting Board + Fresh 3D Veggies + Hanging Copper Pans!
  const board = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.52), woodMat);
  board.position.set(0.95, 1.06, 0.08);
  const carrot = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.32, 6), new THREE.MeshStandardMaterial({ color: 0xf97316 }));
  carrot.rotation.z = Math.PI / 2;
  carrot.position.set(0.90, 1.15, 0.04);
  const tom = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshStandardMaterial({ color: 0xef4444 }));
  tom.position.set(1.14, 1.16, 0.16);
  const rackBar = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.8, 8), ironMat);
  rackBar.rotation.z = Math.PI / 2;
  rackBar.position.set(0.95, 2.25, -0.45);
  [0.4, 0.95, 1.5].forEach((px) => {
    const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.18, 0.05, 12), copperMat);
    pan.rotation.x = Math.PI / 2;
    pan.position.set(px, 1.92, -0.45);
    g.add(pan);
  });

  g.add(counter, hood, coals, pot, stew, board, carrot, tom, rackBar);
  return g;
}

/**
 * 7. SPACIOUS WALKABLE 3D ELEMENTAL VILLAGE HOME (Real Solid Walls, Hinged Physics Door,
 *    Vaulted Spacious Interior, Sculpted 3D Bed, Cooking Hearth, Dining Set & Kho Chứa Đồ!)
 * Used across ALL 5 Kingdoms + Capital Residential Wards so players can walk inside Village Houses!
 */
export function buildWalkableVillageHouse3D({ theme = 'kim', title = 'Nhà Dân Làng Nguyên Tố' }) {
  const paletteMap = {
    kim: { wall: 0x8b867d, intWall: 0xd9d2c4, roof: 0x3f3c36, wood: 0x5c422c, trim: 0xe2b13b, quilt: 0xd99b26, floor: '#9c8360', accent: '#f5c542' },
    moc: { wall: 0x6b4c32, intWall: 0xe6dec8, roof: 0x226e3a, wood: 0x4f351e, trim: 0x34d399, quilt: 0x1f8a4c, floor: '#8f6b43', accent: '#2ecc71' },
    thuy: { wall: 0xdbeafe, intWall: 0xf0f9ff, roof: 0x1e6091, wood: 0x4f6d7a, trim: 0x38bdf8, quilt: 0x0284c7, floor: '#8daec2', accent: '#2998ff' },
    hoa: { wall: 0x3b2c2a, intWall: 0xe6d6c3, roof: 0x8f241c, wood: 0x45221b, trim: 0xff6b35, quilt: 0xb91c1c, floor: '#7d503a', accent: '#ff4733' },
    tho: { wall: 0xd6a972, intWall: 0xf2e4cc, roof: 0x995d2b, wood: 0x6b4528, trim: 0x14b8a6, quilt: 0xb45309, floor: '#b89462', accent: '#c68346' },
    capital: { wall: 0xefe6d5, intWall: 0xf7f1e3, roof: 0x9c3d2d, wood: 0x5c3c24, trim: 0xe2b13b, quilt: 0x2563eb, floor: '#a67b4f', accent: '#f5c542' }
  };
  const p = paletteMap[theme] || paletteMap.capital;

  const house = new THREE.Group();
  const phys = createLocalPhysicsCollector();
  const doors = [];
  const interactablesLocal = [];

  const extMat = new THREE.MeshStandardMaterial({ color: p.wall, roughness: 0.72 });
  const intMat = new THREE.MeshStandardMaterial({ color: p.intWall, roughness: 0.78 });
  const roofMat = new THREE.MeshStandardMaterial({ color: p.roof, roughness: 0.62 });
  const woodMat = new THREE.MeshStandardMaterial({ color: p.wood, roughness: 0.74 });
  const trimMat = new THREE.MeshStandardMaterial({ color: p.trim, metalness: 0.65, roughness: 0.32 });
  const sofaMat = new THREE.MeshStandardMaterial({ color: p.quilt, roughness: 0.82 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xb8e6ff, emissive: 0xffe4a1, emissiveIntensity: 0.25, transparent: true, opacity: 0.55 });
  const floorTex = createWoodFloorTexture(p.floor, '#4f3621');
  floorTex.repeat.set(3, 3);
  const floorMat = new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.68 });

  // Spacious 14m × 12m × 5.2m Vaulted Walkable Interior (Genuinely wide & airy once you open the door and step inside!)
  const W = 14.0;
  const D = 12.0;
  const H = 5.2;
  const hw = W / 2; // 7.0
  const hd = D / 2; // 6.0

  // Raised Stone Plinth & Warm Wood Floor Slab
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(W + 0.8, 0.36, D + 0.8), extMat);
  plinth.position.y = 0.18;
  const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(W - 0.3, 0.14, D - 0.3), floorMat);
  floorMesh.position.y = 0.32;
  floorMesh.receiveShadow = true;
  house.add(plinth, floorMesh);
  phys.addFloor(-hw, hw, -hd, hd, 0.38, 0.38);

  // Entry Stone Step outside South Door
  const step = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.22, 1.1), extMat);
  step.position.set(0, 0.11, hd + 0.55);
  house.add(step);
  phys.addFloor(-1.7, 1.7, hd, hd + 1.1, 0.22, 0.22);

  // Helper for solid 3D walls (Exterior + warm interior trim!)
  const addWall = (x0, x1, y0, y1, z0, z1) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), extMat);
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    m.castShadow = true;
    m.receiveShadow = true;
    house.add(m);
    phys.addBox(x0, x1, y0, y1, z0, z1);
  };

  // South Front Wall with 2.4m wide Door Opening (x ∈ [-1.2, +1.2], y ∈ [0.38, 3.38])
  addWall(-hw, -1.2, 0.38, H, hd - 0.36, hd);
  addWall(1.2, hw, 0.38, H, hd - 0.36, hd);
  addWall(-1.2, 1.2, 3.38, H, hd - 0.36, hd);

  // North, West & East Walls with 3D Framed Windows!
  addWall(-hw, hw, 0.38, H, -hd, -hd + 0.36);
  addWall(-hw, -hw + 0.36, 0.38, H, -hd, hd);
  addWall(hw - 0.36, hw, 0.38, H, -hd, hd);

  // Sculpted 3D Projecting Windows (with Wooden Sill, Frame, Mullions & Glass!) on Front & Sides
  [[-4.2, 2.4, hd + 0.04, 0], [4.2, 2.4, hd + 0.04, 0], [-hw - 0.04, 2.4, 0, Math.PI / 2], [hw + 0.04, 2.4, 0, Math.PI / 2]].forEach(([wx, wy, wz, ry]) => {
    const wg = new THREE.Group();
    wg.position.set(wx, wy, wz);
    wg.rotation.y = ry;
    wg.add(new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.7, 0.14), woodMat));
    const pane = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.45, 0.18), glassMat);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 0.22), woodMat);
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.5, 0.22), woodMat);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.14, 0.34), trimMat);
    sill.position.y = -0.88;
    wg.add(pane, crossH, crossV, sill);
    house.add(wg);
  });

  // Solid Vaulted Timber Ceiling & Pitched 3D Roof with Overhanging Eaves!
  const ceilSlab = new THREE.Mesh(new THREE.BoxGeometry(W, 0.30, D), intMat);
  ceilSlab.position.y = H + 0.15;
  house.add(ceilSlab);
  phys.addBox(-hw, hw, H, H + 0.4, -hd, hd, { blockCam: true });

  const roof = new THREE.Mesh(
    theme === 'thuy' || theme === 'tho'
      ? new THREE.SphereGeometry(hw * 1.06, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.48)
      : new THREE.ConeGeometry(hw * 1.45, 4.4, 4),
    roofMat
  );
  if (theme !== 'thuy' && theme !== 'tho') {
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.06, 1.0, 0.92);
    roof.position.y = H + 2.3;
  } else {
    roof.scale.set(1.08, 0.62, 0.94);
    roof.position.y = H + 0.2;
  }
  roof.castShadow = true;
  house.add(roof);

  // Exterior Timber Corner Beams + Crisp Entrance Sign
  [[-hw, -hd], [hw, -hd], [-hw, hd], [hw, hd]].forEach(([bx, bz]) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.42, H + 0.2, 0.42), woodMat);
    beam.position.set(bx, (H + 0.2) / 2, bz);
    house.add(beam);
  });
  const signMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 1.05),
    new THREE.MeshBasicMaterial({ map: createRoomSignTexture(title, 'Nhấn E mở cửa vào trong!', p.accent), side: THREE.DoubleSide })
  );
  signMesh.position.set(0, 4.18, hd + 0.16);
  house.add(signMesh);

  // REAL HINGED 3D FRONT DOOR WITH SOLID DYNAMIC PHYSICS (Starts CLOSED — Press E to open and walk inside!)
  const frontDoor = buildRealisticDoor3D({
    x: 0, y: 0.38, z: hd - 0.18,
    width: 2.32, height: 2.95,
    axis: 'x', isDouble: true, startOpen: false,
    woodMat, frameMat: woodMat, metalMat: trimMat,
    phys,
    id: `village_door_${theme}_${Math.floor(Math.random() * 9999)}`,
    label: `🚪 Mở / Đóng Cửa (${title})`
  });
  frontDoor.interactable.homeTitle = title;
  house.add(frontDoor.group);
  doors.push(frontDoor.doorRef);
  interactablesLocal.push(frontDoor.interactable);

  // === SPACIOUS FURNISHED 3D INTERIOR (4 LIVING AREAS INSIDE ONE AIRY HALL!) ===
  // 1. Bedroom Alcove (North-West): Sculpted 4-Poster 3D Bed + Nightstand Lamp
  const bed = buildRealisticBed3D({ x: -4.4, y: 0.38, z: -3.2, rotY: 0, quiltHex: p.quilt, woodMat, trimMat });
  house.add(bed);
  phys.addBoxCenter(-4.4, 1.1, -3.2, 2.75, 1.4, 3.55, { blockCam: false });
  interactablesLocal.push({
    id: `vil_bed_${theme}`,
    label: `🛏 Ngủ nghỉ tại ${title}`,
    pos: new THREE.Vector3(-4.4, 0.38, -1.8),
    radius: 3.4,
    type: 'sleep_bed'
  });

  // 2. Kho Chứa Đồ / Storage Vault Corner (North-East): Chests, Lathe Barrels, Braced Crates & Racks!
  const storage = buildRealisticStorageVault3D({ x: 4.1, y: 0.38, z: -3.3, rotY: 0, woodMat, darkWoodMat: woodMat, metalMat: trimMat });
  house.add(storage);
  phys.addBoxCenter(4.1, 1.4, -4.7, 3.8, 2.4, 1.2, { blockCam: false });
  interactablesLocal.push({
    id: `vil_storage_${theme}`,
    label: `📦 Mở Kho Chứa Đồ & Rương Vật Dụng (${title})`,
    pos: new THREE.Vector3(4.1, 0.38, -2.5),
    radius: 3.8,
    type: 'open_storage'
  });

  // 3. Kitchen Hearth & Cooking Station (South-East)
  const hearth = buildRealisticKitchenHearth3D({ x: 4.4, y: 0.38, z: 3.4, rotY: Math.PI, stoneMat: extMat, woodMat, metalMat: trimMat });
  house.add(hearth);
  phys.addBoxCenter(4.4, 1.2, 4.1, 3.8, 1.8, 1.3, { blockCam: false });
  interactablesLocal.push({
    id: `vil_cook_${theme}`,
    label: `🍳 Nấu Ăn tại Bếp Lò (${title})`,
    pos: new THREE.Vector3(4.4, 0.38, 2.6),
    radius: 3.6,
    type: 'cook_stove'
  });

  // 4. Living Sofa & Dining Table with 4 Real Chairs (South-West & Center)
  const sofa = buildRealisticSofa3D({ x: -4.4, y: 0.38, z: 3.8, rotY: Math.PI, fabricMat: sofaMat, woodMat });
  const dining = buildRealisticTableAndChairs3D({ x: -0.2, y: 0.38, z: 0.2, woodMat, cushionMat: sofaMat });
  house.add(sofa, dining);
  phys.addBoxCenter(-4.4, 0.9, 3.8, 3.6, 1.1, 1.2, { blockCam: false });
  phys.addBoxCenter(-0.2, 0.9, 0.2, 2.3, 1.0, 3.1, { blockCam: false });
  interactablesLocal.push({
    id: `vil_sofa_${theme}`,
    label: `🪑 Ngồi nghỉ trên Sofa (${title})`,
    pos: new THREE.Vector3(-4.4, 0.38, 3.2),
    seatPos: new THREE.Vector3(-4.4, 0.96, 3.6),
    seatFacing: Math.PI,
    radius: 3.4,
    type: 'sit_seat'
  });

  // Overhead Warm Chandelier Orb (Zero heavy PointLight overhead — bright emissive crystal!)
  const chand = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.42, 1),
    new THREE.MeshStandardMaterial({ color: 0xfff5d6, emissive: 0xffc857, emissiveIntensity: 1.8 })
  );
  chand.position.set(0, H - 0.55, 0);
  house.add(chand);

  phys.addRoomZone({
    minX: -hw + 0.3, maxX: hw - 0.3, minY: 0.3, maxY: H, minZ: -hd + 0.3, maxZ: hd - 0.3,
    building: title, floor: 'Không Gian 3D Rộng Rãi', room: 'Phòng Khách • Giường Ngủ • Bếp • Kho Chứa Đồ'
  });

  batchRigid(house, [...doors.flatMap(d => [d.pivotL, d.pivotR])]);
  return { house, physics: phys.data, doors, interactablesLocal };
}
