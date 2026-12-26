// The old story and the new chapter share portraits, but not quest counters.
export const DOMAINS = [
  {
    name:'Xà Ảnh', title:'Nữ Chúa Ác Mộng', land:'Thung Lũng Xà Ảnh', palace:'Xà Thần Điện',
    light:0xc371ff, stone:0x402951, metal:0xe9b972, y:34, sigil:'蛇', hair:'#30133e',
    service:'Thuyền mộng', market:'Chợ Tử Đằng', product:'Bùa vảy rắn', dish:'Trà hoa mộng', plant:'Tử lan',
    craft:'Luyện thuốc giải mộng', festival:'Đêm thoát mộng', cavern:'Mê cung Kính Rắn', relic:'Vảy mộng đầu tiên',
    species:['Linh xà','Tam đầu xà','Long xà'], skills:['Vòng siết ác mộng','Ảo ảnh tam xà','Độc nha xuyên bóng'],
    witness:'Người mất ngủ', clue:'Đã bảy đêm con tôi không thức. Trong giấc ngủ, nó vẽ mãi một con rắn cuộn dưới tòa tháp. Tấm gương ở cuối mê cung vẫn còn giữ giấc mơ đầu tiên.',
    secret:'Một đứa trẻ đang cười trong gương. Xà Ảnh từng nhận hết ác mộng của dân làng về mình. Có kẻ đã biến bùa bảo hộ thành xiềng xích.',
    vow:'Ngươi nghĩ ta ru họ ngủ vì ta muốn một vương quốc câm lặng ư? Khi họ tỉnh dậy, Hắc Đế sẽ nghe được những điều họ sợ nhất.',
    truth:'Vảy đã vỡ. Ta nghe tiếng con trẻ rồi… Hãy tìm Dạ Dực. Hắn chở những cơn mơ tới một tòa thành không bao giờ có bình minh.'
  },
  {
    name:'Dạ Dực',title:'Ma Vương Cánh Dơi',land:'Huyết Dực Thành',palace:'Pháo đài Huyết Dực',
    light:0xff2458, stone:0x3b2237, metal:0xed8f96,y:126,sigil:'翼',hair:'#2c1227',
    service:'Dực thuyền',market:'Chợ Vách Đỏ',product:'Khóa giáp cánh',dish:'Nước lựu đêm',plant:'Huyết thảo',
    craft:'Tán đinh giáp cánh',festival:'Dạ vũ trên mây',cavern:'Hang Vọng Âm',relic:'Chuông gió câm',
    species:['Dơi hút trăng','Quỷ dực','Dơi chúa'],skills:['Vệt cánh xé trời','Bão dơi','Bổ nhào huyết nguyệt'],
    witness:'Trinh sát gãy cánh',clue:'Ta từng bay đội hình chót. Một đêm cả phi đoàn biến mất khi chuông im tiếng. Nghe cho kỹ trong hang dơi, vẫn còn ai đó trả lời.',
    secret:'Trên chuông khắc tên từng phi công. Sổ vận chuyển ghi những cái tên này như hàng hóa giao cho phòng thí nghiệm ở Độc Lâm.',
    vow:'Mỗi đêm ta bay một vòng quanh những tháp trống. Hắc Đế hứa sẽ trả họ về nếu ta canh cổng cho hắn. Ngươi có dám cược đôi cánh của mình?',
    truth:'Ta nhận ra tiếng chuông… Họ đã gửi tọa độ. Hãy lần theo ánh lục trong rừng. Đừng để Độc Hậu đốt cuốn sổ.'
  },
  {
    name:'Độc Hậu',title:'Nữ Chúa Độc Tố',land:'Độc Lâm U Minh',palace:'Độc Tâm Tháp',
    light:0x9ffd36,stone:0x213732,metal:0xbcc774,y:18,sigil:'蠍',hair:'#23301a',
    service:'Kén lục tinh',market:'Chợ Rễ Đen',product:'Giáp xác lục tinh',dish:'Canh nấm giải độc',plant:'Nấm lục quang',
    craft:'Chiết nhựa từ rễ đen',festival:'Hội thay vỏ',cavern:'Động Lục Mạch',relic:'Ống nhựa ký ức',
    species:['Nhện gai','Bọ cạp chúa','Hoa nuốt hồn'],skills:['Ao độc lan rộng','Song càng kẹp','Mưa nọc lục tinh'],
    witness:'Y sư đầm lầy',clue:'Những người rơi khỏi trời đang ngủ trong kén. Nhựa cây giữ họ sống nhưng làm họ quên tên mình. Mẫu cũ nhất nằm trong hang tinh thể.',
    secret:'Một thí nghiệm cứu người đã thành dây chuyền rút ký ức. Phần ký ức còn nguyên bốc hơi về phía nghĩa địa bạc.',
    vow:'Chặt rễ đi, cả khu rừng lẫn những người trong kén sẽ chết. Ta phải trả bao nhiêu ký ức để mua thêm một ngày cho họ?',
    truth:'Ống nhựa đã ngừng hút. Chỉ Linh Miêu đọc được tên trên bia mộ trắng. Hãy nhờ nàng tìm lại họ.'
  },
  {
    name:'Linh Miêu',title:'Nữ Vương Linh Hồn',land:'Thành Phố Vong Linh',palace:'Linh Hồn Thánh Điện',
    light:0xd9d7ff,stone:0x42445d,metal:0xd6e3ff,y:59,sigil:'魂',hair:'#d0c7dc',
    service:'Thuyền dẫn hồn',market:'Chợ Sương Bạc',product:'Dây bạc dẫn hồn',dish:'Sữa quế ánh trăng',plant:'Cỏ linh ngân',
    craft:'Khắc tên lên phù bạc',festival:'Lễ thả hồn đăng',cavern:'Hầm Mộ Vô Danh',relic:'Tấm bia hai mặt',
    species:['Linh miêu','Miêu thần song vĩ','Hồn đèn'],skills:['Gương hồn bạc','Mèo ma song ảnh','Hồn đăng truy dấu'],
    witness:'Người giữ đèn',clue:'Một đàn mèo về mỗi khuya, cào lên bia mộ không tên. Hãy đọc mặt sau tấm bia trong hầm. Đừng tin những dòng ta đã khắc ở mặt trước.',
    secret:'Mặt sau là cả một danh sách người còn sống. Cuối danh sách có tên chính người giữ đèn. Họ đã bị tuyên bố chết để Hắc Đế lấy linh hồn.',
    vow:'Ta giấu tên họ ở đây để thần chết đi lạc. Ngươi có chắc những kẻ ngoài kia còn nhận ra linh hồn mình?',
    truth:'Hãy mang tên họ trở lại. Thú Cơ đã giấu trái tim của cánh cổng trong tiếng gầm của một con thú.'
  },
  {
    name:'Thú Cơ',title:'Nữ Chúa Vạn Thú',land:'Hoang Nguyên Vạn Thú',palace:'Vạn Thú Thần Điện',
    light:0xff7825,stone:0x532f2f,metal:0xf6bb63,y:43,sigil:'獸',hair:'#77291c',
    service:'Chiến xa bờm lửa',market:'Chợ Nanh Vàng',product:'Vòng cổ thú vương',dish:'Thịt nướng đá đen',plant:'Quả hổ phách',
    craft:'Rèn vòng cổ linh thú',festival:'Đại hội Thú Vương',cavern:'Hang Thú Tổ',relic:'Răng nanh rỗng',
    species:['Sói tro','Sư tử hỏa giáp','Long thú','Hổ vằn','Đại bàng'],skills:['Bầy sói áp sát','Long thú phun lửa','Thần sư chấn địa'],
    witness:'Người chăn thú',clue:'Đàn sói sợ tiếng gầm đầu đàn. Dạo này nghe như có ai gõ cửa từ bên trong. Hãy tìm chiếc nanh rơi ở hang của Thú Tổ.',
    secret:'Nanh rỗng chứa một mảnh vương miện. Năm ấn hợp lại sẽ mở thành, nhưng đó cũng chính là điều Hắc Đế chờ đợi.',
    vow:'Ta từng thề sẽ không để ai dắt dây đàn thú. Giờ từng nhịp tim chúng đều theo lệnh chiếc vương miện. Hãy chứng minh ngươi đủ sức bẻ nó!',
    truth:'Ta trao ấn cuối cho ngươi. Kết giới Hắc Nguyệt Thành đã tan. Đừng đặt năm ấn lên vương miện, hãy trả chúng cho những người bị cướp tên.'
  },
  {
    name:'Hắc Đế',title:'Chúa Tể Hắc Ám',land:'Hắc Nguyệt Thành',palace:'Hắc Nguyệt Điện',
    light:0xad68ff,stone:0x281e40,metal:0xb792de,y:68,sigil:'帝',hair:'#171124',
    service:'Ngự giá',market:'Chợ Hắc Tinh',product:'Mảnh vương miện',dish:'Trà đêm vĩnh cửu',plant:'Hắc liên',
    craft:'Khảm lõi ma tinh',festival:'Lễ nhật thực',cavern:'Mật đạo dưới ngai',relic:'Sổ thề của sáu người',
    species:['Cá sấu vảy đêm','Sư tử hắc tinh','Bạch tuộc vực thẳm'],skills:['Tám tay vực thẳm','Hàm cá sấu','Sư hống tận thế'],
    witness:'Thư lại vô diện',clue:'Khi Ngũ Hành lập trật tự, những lời nguyền và linh hồn bị quên dồn xuống đáy vực. Hắc Đế thức tỉnh giữa họ. Tìm bản thề đầu tiên trong mật đạo, trước khi hắn sửa nốt trang cuối.',
    secret:'Sáu người từng thề giữ một nơi cho kẻ bị lãng quên. Để mở rộng cánh cổng, Hắc Đế đã bắt đầu tạo ra thêm những người như thế.',
    vow:'Năm ấn đã trở về. Ta chỉ cần mở cổng, năm vương quốc sẽ buộc phải nhớ đến chúng ta. Kể cả khi chẳng còn ai ở đó để nhớ!',
    truth:'Ngươi đã bẻ vương miện… Ta lại nghe được từng tiếng nói riêng lẻ. Thì ra suốt ngần ấy năm, người đầu tiên quên tên họ lại là ta.'
  }
];
export const CHAPTER_LENGTH=36;
export const CAPITAL_LOCK=30;
export const WORLD_EDGE=1030;
export function shadowSave(){
  return {step:0, errands:0, harvest:0, stock:[0,0,0,0,0,0], goods:[0,0,0,0,0,0]};
}
export function validShadow(s){
  const integer=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
  return !!s&&integer(s.step,CHAPTER_LENGTH)&&integer(s.errands,63)&&integer(s.harvest,63)&&
    [s.stock,s.goods].every(b=>Array.isArray(b)&&b.length===6&&b.every(n=>integer(n,999)));
}
