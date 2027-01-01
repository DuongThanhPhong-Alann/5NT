import * as T from 'three';
import { ELEMENTS } from '../data/loreData.js';
import { stream } from './aether.js';
import { HERO_EXCLUSIVE_OUTFITS } from '../data/fashionCatalog.js';
import { releaseObject } from '../graphics/sceneTools.js';
import { buildDetailedAnimeCharacter, buildDetailedWeapon3D } from './heroBuilder.js';
import { beast } from './sacredBeasts.js';
import { equipEnvoy } from './envoyRelics.js';
import { group, sculpt, runes, mist, mesh, glow, vec, tau } from './celestialArt.js';
import { ease, ritualScene, ritualColors, ritualTime as times, formation, casterRadius, stationDistance, stationFloor } from './altar.js';

export const heroes=Object.values(ELEMENTS).sort((a,b)=>a.stoneIndex-b.stoneIndex);
const envoys=[
  ['light','Minh Châu','Nữ','#ffe8ab','#e1a647',
    [0xfff5da,0xe1ae53,0xf6e5bb,0xffdb87,'royal','royal_regalia','royal_cape','sun_crown']],
  ['wind','Phong Linh','Nữ','#f49cb7','#36a7a4',
    [0xff9cbe,0xb2f2e6,0xad406f,0xffe6b6,'botanical','petal_dress','coral_shawl','pearl_tiara']],
  ['thunder','Lôi Vũ','Nam','#c4b2ff','#b088ff',
    [0x7954cb,0x241949,0x392572,0xeae4ff,'geometric','armor_plate','pauldron','stone_crown']]
];
for(const [id,defaultName,primaryGender,hairColor,eyeColor,clothes] of envoys){
  const [primary,accent,cape,trim,motif,silhouette,shoulder,headgear]=clothes;
  heroes.push({id,defaultName,primaryGender,hairColor,eyeColor,stoneIndex:heroes.length,skinTone:'#ffdfc7',
    color:'#'+ritualColors[heroes.length].toString(16),
    outfit:{primary,accent,cape,trim,motif,silhouette,shoulder,headgear}});
}

// Repeat one engraved motif in the annulus between the two gilt fillets.
function sigil(anchor,i,color){
  const base=sculpt(anchor,.38);
  base.disc(0x172644,0,-.112,0,3.04,.22,2.96,64);
  for(const r of [.8,1.98,2.87,2.95])base.ring(0xe8bd75,0,0,0,r,.027);
  base.finish();
  const art=sculpt(anchor);
  for(let j=0;j<10;j++){
    const az=j*tau/10;
    const p=(x,z)=>[x*Math.cos(az)+z*Math.sin(az),.024,z*Math.cos(az)-x*Math.sin(az)];
    const stroke=(...path)=>art.curve(color,path.map(([x,z])=>p(x,z)),.025,12);
    for(const s of [-1,1]){
      if(i===0){
        art.bar(0xfff9df,p(0,.86),p(s*.26,1.46),.015,.07);
        art.bar(color,p(s*.26,1.46),p(0,1.93),.07,.008);
      }else if(i===1){
        stroke([0,.8],[s*.24,1.3],[s*.2,1.6],[0,1.9]);
        stroke([0,1.19],[.14*s,1.42],[.16*s,1.58]);
      }else if(i===2){
        stroke([-.44,1.56+s*.14],[-.11,1.34+s*.14],[.26,1.45+s*.14],[.25,1.66+s*.14],[.06,1.58+s*.14]);
      }else if(i===3){
        stroke([0,.9],[s*.27,1.24],[s*.29,1.52],[s*.17,1.43],[.08,1.9]);
      }else if(i===5){
        stroke([0,.96],[s*.21,1.21],[s*.18,1.66],[0,1.94]);
      }else if(i===6){
        stroke([s*.38,1.08],[0,1.4],[s*.29,1.71],[s*.33,1.54],[s*.18,1.49]);
      }else if(i===7){
        art.bar(color,p(0,.84),p(s*.24,1.5),.02,.091);
        art.bar(color,p(s*.24,1.5),p(-s*.28,1.34),.05);
      }else{
        stroke([s*.23,.89],[s*.056,1.29],[s*.25,1.55],[s*.39,1.78]);
        stroke([s*.25,1.55],[s*.16,1.72],[s*.16,1.84]);
      }
    }
    if(i!==2)art.bar(color,p(0,.84),p(0,1.85),.044,.006);
  }
  const motifs=art.finish();
  const letters=runes(anchor,2.43,.04,color,26);
  const light=runes(anchor,2.43,.046,0xffffef,26);
  const sparks=mist(anchor,2.44,4.45,color,78);
  sparks.material.size=.095;
  return (t,k)=>{
    letters.rotation.z=-t*.23;
    letters.material.opacity=.62+.38*k;
    light.rotation.z=letters.rotation.z;
    light.geometry.setDrawRange(0,Math.floor(128*k)*6);
    light.material.opacity=k*(.74+.2*Math.sin(t*4));
    motifs.material.emissive.setHex(color).multiplyScalar(.34+k*2);
    sparks.rotation.y=t*1.28;
    sparks.scale.setScalar(1-.46*k);
    sparks.scale.y=.61+.5*k;
    sparks.material.opacity=.15+.85*k;
  };
}

// The bow fires along local +X. Blades, polearms and the hammer extend along +Y.
// A socket at the actual end of the mesh follows the fingers through every pose.
function relic(rig,el,color,probe){
  const i=el.stoneIndex,bow=i===3;
  if(i>=5)return equipEnvoy(rig,el.id,probe).update;
  const weapon=buildDetailedWeapon3D({...el,colorHex:color});
  const hand=rig.rightArm;
  hand.add(weapon);
  weapon.position.fromArray(hand.userData.grip);
  weapon.scale.setScalar([.99,.91,.89,.94,.93][i]);
  const tip=group(weapon,...[[0,1.94,0],[0,2.27,0],[0,2.72,0],[1.105,0,0],[0,1.885,0]][i]);
  tip.name='spell-tip';
  const axis=tip.position.clone().normalize();
  const gem=mesh(tip,new T.OctahedronGeometry(.079,1),new T.MeshBasicMaterial({color}));
  const halo=mesh(tip,new T.SphereGeometry(.32,16,12),glow(color));
  halo.material.side=T.FrontSide;
  halo.material.onBeforeCompile=shader=>{
    shader.vertexShader='varying float shine;\n'+shader.vertexShader.replace(
      '#include <project_vertex>','#include <project_vertex>\nshine=abs(dot(normalize(normalMatrix*normal),normalize(mvPosition.xyz)));');
    shader.fragmentShader='varying float shine;\n'+shader.fragmentShader.replace(
      '#include <opaque_fragment>','diffuseColor.a*=pow(shine,5.)*1.57;\n#include <opaque_fragment>');
  };
  const motes=mist(weapon,.105,tip.position.length(),color,39);
  if(bow)motes.rotation.z=-Math.PI/2;
  const charge=mesh(weapon,new T.SphereGeometry(.081,12,10),glow(color));
  const idle=new T.Quaternion(),aim=new T.Quaternion(),rot=new T.Quaternion(),direction=vec();
  const pose=bow?new T.Euler(0,-1.3,-.63,'YXZ'):new T.Euler(.13,0,-.47);
  const up=vec(),z=vec(),basis=new T.Matrix4();
  return (t,k,point,target)=>{
    // Express both rotations in the hand's local frame so the shaft always
    // passes through the closed grip, even while the shoulder is lifting.
    hand.updateWorldMatrix(true,false);
    idle.setFromEuler(pose);
    rot.copy(hand.quaternion).invert();
    idle.premultiply(rot);
    hand.worldToLocal(direction.copy(target)).sub(weapon.position).normalize();
    aim.setFromUnitVectors(axis,direction);
    if(bow){
      // Keep the limbs upright as the arrow pitches up toward the stone.
      up.set(0,1,0).applyQuaternion(rot);
      z.crossVectors(direction,up).normalize();
      aim.setFromRotationMatrix(basis.makeBasis(direction,up.crossVectors(z,direction),z));
    }
    weapon.quaternion.copy(idle).slerp(aim,point);
    weapon.userData.pulse(t,k);
    const f=(t*1.35)%1;
    charge.position.copy(tip.position).multiplyScalar(f);
    charge.scale.copy(axis).multiplyScalar(4).addScalar(1);
    charge.material.opacity=k*.87;
    motes.material.opacity=k;
    motes.material.size=.054;
    gem.scale.setScalar(.39+k*.99);
    halo.material.opacity=k*(.38+.11*Math.sin(t*8));
    halo.scale.setScalar(.8+k*.68);
    return tip;
  };
}

// Distinct staging, including the unarmed hand and the way the relic is
// raised. The last arc of the aim always converges on the moving stone.
const gestures=[
  // A salute with the blade across the chest, followed by a forward thrust.
  (rig,t,k,aim)=>{
    rig.rightArm.rotation.set(-.27-.73*k-.84*aim,0,.19+.65*k-.74*aim,'ZXY');
    rig.leftArm.rotation.set(-.28-.4*k,.15,-.15-.43*k);
    rig.rightLeg.rotation.x=-.22*aim;
  },
  // Lift the staff and open the free arm like a growing branch.
  (rig,t,k,aim)=>{
    rig.rightArm.rotation.set(-.41-1.12*k-.32*aim,.12*k,.28+.14*k);
    rig.leftArm.rotation.set(-.14-1.32*k,.43*k,-.22-1.1*k+.55*aim);
    rig.group.rotation.y=.36*k*(1-aim);
  },
  // Sweep the trident upward on a crest of water.
  (rig,t,k,aim)=>{
    rig.rightArm.rotation.set(-.38-.54*k-.86*aim,.19*Math.cos(t*3)*k,.32+.34*k-.47*aim);
    rig.leftArm.rotation.set(-.5-.34*k+.27*Math.sin(t*4)*k,0,-.41-.93*k+.4*aim);
    rig.group.position.y=k*(.17+.15*Math.sin(t*2.9));
  },
  // Extend the bow arm, draw to the cheek and release the string.
  (rig,t,k,aim)=>{
    const draw=ease(1.5,4.22,t)*(1-ease(4.28,4.52,t));
    rig.rightArm.rotation.set(-.43-1.06*k-.24*aim,-.24*k,.23-.11*k);
    rig.leftArm.rotation.set(-.34-1.16*k-.62*draw,.84*draw,-.16-.87*draw);
    rig.group.rotation.y=-.53*k+.41*aim;
  },
  // Brace the legs before bringing the hammer down in an arc.
  (rig,t,k,aim)=>{
    rig.leftLeg.rotation.z=-.13-.21*k;
    rig.rightLeg.rotation.z=.12+.17*k;
    rig.rightArm.rotation.set(-.25-2.13*k+.61*aim,.18,.28+.52*k-.58*aim,'ZXY');
    rig.leftArm.rotation.set(-.16-1.15*k,.2*k,-.14-1.09*k+.23*aim);
  },
  // Present the mirror just clear of the face.
  (rig,t,k,aim)=>{
    rig.rightArm.rotation.set(-.49-.76*k-.34*aim,.71*k-.59*aim,.31+.19*k-.4*aim,'YXZ');
    rig.leftArm.rotation.set(-.31-.94*k,.27*k,-.23-.45*k);
    rig.group.rotation.y=-.47*aim;
  },
  // Sweep the opening fan outward, then direct the gust at the stone.
  (rig,t,k,aim)=>{
    rig.rightArm.rotation.set(-.41-.9*k-.27*aim,.68*k-.6*aim,.5+k*(.16+.17*Math.sin(t*2.6))-.55*aim,'YXZ');
    rig.leftArm.rotation.set(-.29-k*.83,-.21*k,-.27-.8*k);
    rig.group.rotation.y=.26*k*(1-aim)-.29*aim;
  },
  // Plant the staff and tilt the charged head forward.
  (rig,t,k,aim)=>{
    rig.rightArm.rotation.set(-.34-.83*k-.42*aim,.32*k-.16*aim,.53+.21*k-.45*aim,'YXZ');
    rig.leftArm.rotation.set(-.26-1.49*k,.24*k,-.34-.46*k);
    rig.rightLeg.rotation.z=.12+.15*k;
  }
];

function apparition(parent,i,scale){
  const color=ritualColors[i];
  const edge={value:0},tint={value:new T.Color(color)},floor=vec();
  const seen=new Set(),outlines=new Map();
  parent.traverse(m=>{
    if(!m.isMesh)return;
    m.castShadow=false;
    // Inverted weapon hulls share cached ink with the player's own equipment.
    // Only the summoned copy may receive this scene's dissolve uniforms.
    if(m.material.customProgramCacheKey?.()==='anime_outline_v2'){
      const ink=m.material;
      if(!outlines.has(ink)){
        const copy=ink.clone();
        copy.onBeforeCompile=ink.onBeforeCompile;
        copy.customProgramCacheKey=ink.customProgramCacheKey;
        outlines.set(ink,copy);
      }
      m.material=outlines.get(ink);
    }
    for(const mat of [].concat(m.material)){
      if(seen.has(mat)||mat.isShaderMaterial)continue;
      seen.add(mat);
      const compile=mat.onBeforeCompile,key=mat.customProgramCacheKey()+'-apparition';
      mat.customProgramCacheKey=()=>key;
      mat.onBeforeCompile=(shader,renderer)=>{
        compile.call(mat,shader,renderer);
        shader.uniforms.courtEdge=edge;
        shader.uniforms.courtTint=tint;
        shader.vertexShader='varying vec3 courtPos;\n'+shader.vertexShader.replace(
          '#include <project_vertex>','#include <project_vertex>\ncourtPos=(modelMatrix*vec4(transformed,1.)).xyz;');
        shader.fragmentShader='varying vec3 courtPos;uniform float courtEdge;uniform vec3 courtTint;\n'+
          shader.fragmentShader.replace('#include <opaque_fragment>',`
            float distanceIn=courtEdge-courtPos.y+.067*sin(7.*courtPos.x+5.*courtPos.z);
            if(distanceIn<0.)discard;
            outgoingLight+=(courtTint+vec3(.42))*3.*exp(-distanceIn*6.);
            #include <opaque_fragment>`);
      };
    }
  });
  return amount=>{edge.value=parent.getWorldPosition(floor).y+scale*(-.38+amount*9.5);};
}

export function ritualHero(i){
  const el=heroes[i],outfit=el.outfit??HERO_EXCLUSIVE_OUTFITS[el.id];
  const rig=buildDetailedAnimeCharacter({
    primaryColor:outfit.primary,accentColor:outfit.accent,capeColor:outfit.cape,
    trimColor:outfit.trim,motif:outfit.motif,silhouette:outfit.silhouette,
    shoulder:outfit.shoulder,headgear:outfit.headgear,elementHexStr:el.color,
    hairColor:el.hairColor,eyeColor:el.eyeColor,skinTone:el.skinTone,
    isFemale:el.primaryGender==='Nữ',isHero:true,showStone:el.id!=='hoa',separateClothes:true
  });
  rig.group.name=el.defaultName;
  rig.group.userData.caster=el.id;
  rig.group.scale.setScalar(1.75);
  rig.leftLeg.rotation.z=-.13;
  rig.rightLeg.rotation.z=.12;
  return rig;
}

function procession(anchor,i,scale,probe){
  const color=ritualColors[i],el=heroes[i],rig=ritualHero(i);
  anchor.add(rig.group);
  const weapon=relic(rig,el,color,probe);
  const reveal=apparition(rig.group,i,scale);
  const seal=group(anchor);
  const circle=sigil(seal,i,color);
  const dust=mist(anchor,1.92,6.1,color,190);
  const guardian=summon(anchor,i,scale);
  return (t,age,worldTarget)=>{
    const depart=1-ease(times.hold+.24,times.vanish,age);
    const enter=ease(.03,1.24,age)*depart;
    const k=ease(times.circle,times.summon,age)*depart;
    const shine=ease(times.weapon,times.summon+.38,age)*depart;
    const aim=ease(times.ready,times.launch,age)*depart;
    const form=ease(times.circle,1.35,age)*depart;
    rig.group.visible=enter>0;
    reveal(enter);
    seal.visible=form>0;
    seal.scale.setScalar(Math.max(.001,form));
    circle(t,shine);
    dust.material.opacity=.92*Math.sin(enter*Math.PI);
    dust.rotation.y=t*1.8;
    dust.position.y=enter*2.8;
    guardian(t,age);
    gestures[i](rig,age,k,aim);
    rig.cape.rotation.x=-.13-.41*shine+.046*Math.sin(t*2.7);
    rig.ponytailPivot.rotation.x=.085*Math.sin(t*2.7)+.17*shine;
    return weapon(t,shine,aim,worldTarget);
  };
}

function summon(anchor,i,scale){
  const color=ritualColors[i];
  const altar=group(anchor,scale===1?-6.6:-4.9,4.25,-8.3);
  altar.name='summon-'+heroes[i].id;
  altar.rotation.y=.29;
  const spirit=beast(heroes[i].id,color,altar,[3.45,2.42,3.65,3.3,3.6,2.5,2.2,3.15][i]);
  const field=mist(altar,6.3,10,color,320);
  const gate=runes(altar,5.7,0,color,44);
  const wisp=mesh(altar,new T.RingGeometry(3.8,5.9,80),glow(color));
  wisp.rotation.x=-Math.PI/2;
  wisp.material.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 ringUV;\n'+shader.vertexShader.replace(
      '#include <project_vertex>','#include <project_vertex>\nringUV=uv-.5;');
    shader.fragmentShader='varying vec2 ringUV;\n'+shader.fragmentShader.replace(
      '#include <opaque_fragment>','diffuseColor.a*=exp(-abs(length(ringUV)-.416)*48.);\n#include <opaque_fragment>');
  };
  const edge={value:0},ink={value:new T.Color(color)};
  // Dissolve in world space after skinning. Preserve each species' fur, scale
  // and plumage shaders, including their independent program keys.
  spirit.root.traverse(m=>{
    if(!m.isMesh)return;
    m.castShadow=false;
    if(m.material.isMeshBasicMaterial)return;
    const mat=m.material,compile=mat.onBeforeCompile;
    const key=mat.customProgramCacheKey()+'-summon';
    mat.customProgramCacheKey=()=>key;
    mat.onBeforeCompile=(shader,renderer)=>{
      compile.call(mat,shader,renderer);
      shader.uniforms.edge=edge;
      shader.uniforms.ink=ink;
      shader.vertexShader='varying vec3 altarPos;\n'+shader.vertexShader.replace(
        '#include <project_vertex>','#include <project_vertex>\n altarPos=(modelMatrix*vec4(transformed,1.)).xyz;');
      shader.fragmentShader='varying vec3 altarPos; uniform float edge; uniform vec3 ink;\n'+
        shader.fragmentShader.replace('#include <opaque_fragment>',`
          float rise=edge-altarPos.y+.17*sin(altarPos.x*5.+altarPos.z*3.);
          if(rise<0.)discard;
          float aura=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
          outgoingLight+=diffuseColor.rgb*.26+ink*(.035+.49*aura+2.4*exp(-rise*2.))+vec3(exp(-rise*5.));
          #include <opaque_fragment>`);
    };
  });
  const floor=vec();
  return (t,age)=>{
    const build=ease(times.summon,times.ready,age);
    const power=build*(1-ease(times.hold+.08,times.vanish,age));
    altar.visible=power>0;
    if(!altar.visible)return;
    altar.position.y=4.25+.21*Math.sin(t*1.7+i);
    edge.value=altar.getWorldPosition(floor).y+scale*(-1.8+power*[12,16,14,13,11,16,14,13][i]);
    if(i===6)spirit.root.scale.setScalar(2.2*power);
    spirit.animate(t,power);
    field.rotation.y=t*.92;
    field.position.y=power*4;
    field.material.opacity=Math.sin(power*Math.PI)*.88+.12*power;
    wisp.material.opacity=power*.78;
    gate.material.opacity=Math.min(1,power*4)*(.95-.26*power);
    gate.rotation.z=-t*.67;
  };
}

// Both rings place the caster outside its stone, facing radially inward.
export function ritualParty(root,radius=stationDistance,floor=stationFloor,scale=1){
  const party=group(root);
  party.name='ritual-companions';
  party.visible=false;
  const target=vec(),start=vec();
  let active=null;
  return (t,age,dt,stones)=>{
    const scene=ritualScene(age);
    if(active&&active.index!==scene?.index){
      releaseObject(active.anchor);
      releaseObject(active.beam.obj);
      active=null;
      party.visible=false;
    }
    if(!scene)return null;
    const {index:i,elapsed}=scene;
    if(!active){
      const {x,z}=formation[i];
      const ratio=(casterRadius(i)+radius-stationDistance)/Math.hypot(x,z);
      const anchor=group(party,x*ratio,floor,z*ratio);
      anchor.rotation.y=Math.atan2(-x,-z);
      anchor.scale.setScalar(scale);
      anchor.name='casting-'+i;
      active={index:i,anchor,pose:procession(anchor,i,scale,stones[i].u.palace),beam:stream(root,i,ritualColors[i],.59*scale)};
    }
    party.visible=elapsed>0&&elapsed<times.vanish;
    const end=stones[i].gem.position;
    root.localToWorld(target.copy(end));
    const tip=active.pose(t,elapsed,target);
    root.worldToLocal(tip.getWorldPosition(start));
    active.beam.update(start,end,.97,elapsed,dt);
    return start;
  };
}
