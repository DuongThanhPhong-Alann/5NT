// Metres in the local frame of the stone. The entrance runs from the exit
// through the spawn to the fork. Each branch ends at its own shrine.
export const plans=[
  {
    hint:'Từ hàng cột vàng, lên thang trái để tiếp sức Thánh Đô, thang phải để gọi Kim Long.',
    entry:[[0,0,80],[0,0,65],[0,0,46]],
    relay:[[-37,0,46],[-37,0,36],[-37,10,4],[-37,10,-17],[-46,10,-17]],
    summon:[[37,0,46],[37,0,36],[37,10,4],[37,10,-17],[46,10,-17]]
  },
  {
    hint:'Từ gốc cây, theo rễ trái đến đài tiếp sức, theo nhánh phải lên vòm lá gọi Mộc Linh.',
    entry:[[8,4,80],[8,4,65],[-3,3,52],[-7,1.6,40],[0,0,25]],
    relay:[[-18,0,27],[-31,4,20],[-39,8,9],[-47,9,11],[-55,9,15]],
    summon:[[19,0,23],[34,4,12],[44,9,-6],[43,13,-24],[37,13,-30]]
  },
  {
    hint:'Cầu ngọc trái vòng ra sau vỏ sò tới đài tiếp sức. Cầu bên phải dẫn ra đài gọi Hải Long.',
    entry:[[0,0,80],[0,0,65],[0,0,18]],
    relay:[[-16,0,20],[-29,2,12],[-36,4,-4],[-38,6,-21],[-33,8,-36],[-26,8,-42]],
    summon:[[16,0,18],[30,2,24],[39,4,37],[53,6,40],[60,6,35]]
  },
  {
    hint:'Qua cầu xích, rẽ trái tới lò tiếp sức hoặc rẽ phải lên mỏm đá gọi Phượng Hoàng.',
    entry:[[0,10,80],[0,10,65],[0,0,28],[0,0,13]],
    relay:[[-18,0,7],[-33,4,-3],[-48,8,-14],[-56,8,-20]],
    summon:[[18,0,13],[31,6,20],[45,12,27],[55,12,32]]
  },
  {
    hint:'Từ cổng đá, lên hai lượt thang trái tới đài tiếp sức. Đi dọc thềm phải để gọi Huyền Quy.',
    entry:[[0,0,80],[0,0,65],[0,0,35]],
    relay:[[-19,0,35],[-43,8,35],[-43,8,24],[-43,16,0],[-43,16,-12]],
    summon:[[27,0,35],[39,0,35],[39,9,6],[49,9,6],[58,9,6]]
  }
];

export function routes(plan){
  const fork=plan.entry.at(-1);
  return [[...plan.entry,[0,0,10]],[fork,...plan.relay],[fork,...plan.summon]];
}
