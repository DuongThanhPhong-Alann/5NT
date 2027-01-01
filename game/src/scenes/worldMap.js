import { ELEMENTS, ELEMENT_ORDER } from '../data/loreData.js';
import { realms } from '../world/depths/energy.js';
import { stops } from '../world/imperialCity.js';
import { courts } from '../world/sovereigns.js';
import '../styles/worldMap.css';

// Each seal is a small line drawing on the same 24-unit grid.
const regions=[
  ['capital','Thánh Đô Nguyên Tố','#f5cf83','M3 21h18M5 21V8l4 3 3-8 3 8 4-3v13M10 21v-5a2 2 0 0 1 4 0v5M3 8h3m12 0h3'],
  ['kim','Vương quốc Kim','#ffdc6c','M3 9l5-6h8l5 6-9 12zM3 9h18M8 3l4 18 4-18'],
  ['moc','Vương quốc Thiên Nhiên','#72e3a0','M5 18C0 5 14 7 20 3c1 13-5 19-15 15ZM3 21l13-12M10 14l-1-4m1 4h5'],
  ['thuy','Vương quốc Đại Dương','#75caff','M12 2c-3 5-7 9-7 13a7 7 0 0 0 14 0c0-4-4-8-7-13ZM8 15a4 4 0 0 0 4 4'],
  ['hoa','Vương quốc Hỏa','#ff9876','M12 22C2 21 3 10 8 7l1 5c4-3 3-6 3-10 6 4 9 12 6 16-1 2-3 4-6 4Zm0 0q-5-3 1-8 4 5-1 8Z'],
  ['tho','Vương quốc Thổ','#e7b489','M2 19 11 4l5 9 2-3 4 9H2Zm5-8 3 1 2-2 3 1m-3 8 4-6'],
  ['umbra','Vương quốc Hắc Ám','#c7a1ff','M20 16A9 9 0 1 1 9 3a9 9 0 0 0 11 13ZM17 3l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z'],
  ['void','Vực Hư Không','#efabf8','M2 12Q12-1 22 12 12 25 2 12ZM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm0-6v2m0 16v2']
];

function node(parent,tag,cls,label){
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(label)el.textContent=label;
  parent.append(el);
  return el;
}

export function showWorldMap(w){
  const body=w.worldMapBody;
  body.replaceChildren();
  const hearts=w.defense.sim.altar.hearts;
  const home=w.hero?.elementId;
  for(const [id,name,tint,glyph] of regions){
    const here=id===w.currentRegion;
    const area=node(body,'details','wm-area');
    area.name='world-region';
    area.dataset.area=id;
    area.style.setProperty('--tone',tint);
    const label=node(area,'summary');
    label.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+glyph+'"/></svg>';
    node(label,'strong',null,name);
    if(here)node(label,'span','wm-here','Đang ở đây');
    const list=node(area,'div','wm-places');
    function heading(title){node(list,'h4',null,title);}
    function place(spot,text,note){
      const b=node(list,'button','wm-quick-btn',text);
      b.type='button';
      if(spot){
        b.dataset.quickRegion=id;
        b.dataset.quickSpot=spot;
      }
      if(!spot||spot==='plaza'||spot==='seal')b.dataset.region=id;
      if(note)node(b,'small',null,note);
      b.onclick=()=>w.travelToRegion(id,spot);
    }
    if(id==='capital'){
      place('mandala',stops.mandala[0]);
      place('plaza','Quả Cầu Trung Tâm');
      place('palace_gate','Hoàng Cung Quang Minh');
      place('court',courts.capital.name);
      for(const key of ['gallery','hall','light','wind','thunder'])place(key,stops[key][0]);
      heading('Trong và ngoài thành');
      for(const [spot,text] of [
        ['capital_house','Tư Dinh Thánh Đô'],['shops',stops.shops[0]],['market','Khu Chợ'],
        ['academy','Học Viện Nguyên Tố'],['entertainment','Khu Giải Trí Anh Đào'],['garden',stops.garden[0]],
        ['livestock','Khu Chăn Nuôi'],
        ['city_gate_south','Cổng Thành Nam'],['farms_south','Đồng Ruộng và Vườn Trái Cây']
      ])place(spot,text);
      heading('Phòng tuyến');
      for(const [key,[text]] of Object.entries(stops)){
        if(key==='board'||key==='garrison'||key.startsWith('front'))place(key,text);
      }
    }else if(id==='void'){
      place('seal','Tế đàn phong ấn',w.voidSeal?'Đã gia cố':'Quái vật Hư Không');
    }else if(id==='umbra'){
      place('shadow','Pháp trận Nhật Thực',w.umbraWard?'Đã kích hoạt':'Chưa kích hoạt');
      if(!here)place(null,'Hắc Nguyệt Thành');
    }else{
      const i=ELEMENT_ORDER.indexOf(id);
      place('depths',realms[i][1],hearts.active(i)?'Kết giới '+Math.floor(hearts.levels[i])+'%':'Chưa dựng kết giới');
      if(courts[id])place('court',courts[id].name,'Hội kiến');
      if(home===id)place('kingdom_house','Nhà Nguyên Tố');
      if(!here)place(null,'Đến vương quốc',ELEMENTS[id].name);
    }

    // Preserve station and waypoint indices even when their display groups differ.
    const local=here?w.activeKingdom?.waypoints:null;
    if(local?.length){
      if(local.some(p=>p.station)){
        heading('Bến di chuyển · Đến bến rồi nhấn E để chọn chuyến');
        local.forEach((p,i)=>{if(p.station)place('site-'+i,p.label);});
      }
      heading('Địa điểm trong vùng');
      place('nearby-home','Nhà dân gần nhất');
      local.forEach((p,i)=>{if(!p.station)place('site-'+i,p.label);});
    }
    area.ontoggle=()=>{
      if(!area.open)return;
      for(const other of body.querySelectorAll('details[open]'))if(other!==area)other.open=false;
      // Keep the summary and first destinations together on short screens.
      const offset=area.getBoundingClientRect().top-body.getBoundingClientRect().top;
      if(offset<0||offset+area.offsetHeight>body.clientHeight)body.scrollTop+=offset-8;
    };
  }
  body.scrollTop=0;
}
