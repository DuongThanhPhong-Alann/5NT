import { EMBER_QUESTS } from './emberQuests.js';

// Speakers matching an element are resolved at runtime, including the player's chosen name.
export const FIRE_QUESTS = [
  {
    title: 'Bức thư cháy dở', region: 'capital', npc: 'light_herald',
    action: 'Nhận thư của sứ giả', hint: 'Gặp Seraphiel phía bắc Quảng Trường Quả Cầu.',
    lines: [
      ['Seraphiel', 'Một con én vừa bay qua cổng Hỏa. Nó mang lá thư này, nhưng cả hai cánh đều phủ tuyết đen.'],
      ['Seraphiel', '“Lò rèn tắt. Trẻ con nghe tiếng đập ở dưới giếng.” Chỉ còn đọc được từng ấy. Bốn người khác cũng nhận được thư. Họ đợi bạn trong Cung Điện Ánh Sáng.']
    ]
  },
  {
    title: 'Năm người dưới một mái vòm', region: 'capital', at: [0, -117], prop: 'council',
    action: 'Dự hội nghị Ngũ Hành', hint: 'Vào chính điện, gặp bốn chiến binh bên thảm đỏ.',
    lines: [
      ['hoa', 'Ta là Viêm Phong. Lá thư ấy do em gái ta gửi. Nó chỉ vẽ mặt trời ở cuối thư khi đang sợ. Lần này có tới năm mặt trời.'],
      ['kim', 'Lâm Thạch, thợ kiếm. Ta cứ tưởng mình được gọi đến để rèn kiếm. Cho ta mượn lá thư một lát. Mép giấy có vụn sắt.'],
      ['moc', 'Ta là Diệp Linh. Đừng giũ nó đi! Một hạt mầm còn bám trong lớp tro. Nó vẫn thở.'],
      ['thuy', 'Hải Lam đây. Bốn người nghe thử nhé. Khi ta thả một giọt nước lên giấy…'],
      ['tho', 'Ba tiếng gõ. Ta là Sơn Cương. Thợ mỏ quê ta gõ như vậy khi còn người kẹt bên dưới.'],
      ['hoa', 'Vậy ta phải về ngay. Ai đi cùng ta?'],
      ['kim', 'Ngươi cầm cung, ta cầm kiếm. Chừa chỗ cho ba người kia trên đường về nữa.'],
      ['Nữ hoàng Ánh Sáng', 'Trước khi lên đường, hãy đặt thư lên bàn tinh đồ sau lưng các con. Thái Dương Viêm Tinh đã rời khỏi lòng núi. Bức thư có thể chỉ nơi viên đá đi qua.']
    ]
  },
  {
    title: 'Dấu cánh trên tinh đồ', region: 'capital', at: [0, -125], prop: 'map',
    action: 'Soi lá thư trên tinh đồ', hint: 'Tìm bàn vàng giữa chính điện, phía trước ngai vua.',
    lines: [
      ['thuy', 'Năm đốm sáng nối thành hình cánh dơi. Hai đốm cuối đang trôi ngược lên núi.'],
      ['tho', 'Không phải chúng trôi. Có kẻ đang kéo sức nóng khỏi làng qua những đường hầm cũ.'],
      ['Nữ hoàng Ánh Sáng', 'Hãy thử một đòn vào ấn mặt trời bên phải. Nếu ánh sáng trở về, các con vẫn còn thời gian.']
    ]
  },
  {
    title: 'Đánh thức nhật ấn', region: 'capital', at: [6, -125], prop: 'seal', skill: 0,
    action: 'Kích hoạt nhật ấn', hint: 'Đứng cạnh ấn vàng bên phải ngai và dùng chiêu 1.',
    lines: [
      ['moc', 'Đốm sáng đầu tiên vừa trở lại. Nhìn kìa, nó soi thẳng vào con đường đến Ngũ Hỏa Sơn.'],
      ['hoa', 'Qua cổng rồi, hãy tìm Hỏa Soái Ignatius. Ông ấy biết hết các lối xuống hầm.']
    ]
  },
  {
    title: 'Qua cổng tro bay', region: 'hoa', arrival: true,
    action: 'Đến Vương Quốc Hỏa', hint: 'Dùng bản đồ hoặc nút bên dưới để đến Vương Quốc Hỏa.',
    lines: [['hoa', 'Trước đây từ cổng này đã nghe tiếng búa của cả trăm lò rèn. Hôm nay chỉ có tiếng gió.']]
  },
  {
    title: 'Người giữ cửa hầm', region: 'hoa', npc: 'hoa_commander',
    action: 'Hỏi Hỏa Soái Ignatius', hint: 'Gặp Hỏa Soái ở đầu đường lên núi.',
    lines: [
      ['Ignatius', 'Ta đã đưa dân làng ra ngoài. Em gái con an toàn, Viêm Phong. Nhưng còn một người ở dưới hầm, ông già gác lò.'],
      ['hoa', 'Sư phụ ta! Ông không bao giờ rời lò khi còn than đỏ.'],
      ['Ignatius', 'Đoàn xe của Cinder vừa đi qua đường hầm phía tây. Hãy hỏi cô ấy về chuyến xe cuối.']
    ]
  },
  {
    title: 'Chuyến xe không người lái', region: 'hoa', npc: 'hoa_trader',
    action: 'Nghe Cinder kể lại', hint: 'Tìm thương gia Cinder tại trạm xe phía tây bắc.',
    lines: [
      ['Cinder', 'Một chiếc xe tự lăn ra khỏi hầm. Không ai kéo, cũng chẳng có ngựa. Chỉ thấy một bóng dơi rất lớn dưới gầm.'],
      ['kim', 'Rãnh bánh xe vẫn nóng. Xe dừng lại ở khúc cua phía đông trạm phải không?'],
      ['Cinder', 'Đúng rồi. Đừng chạm tay trần vào cái hòm trên xe.']
    ]
  },
  {
    title: 'Chiếc hòm biết gõ', region: 'hoa', at: [-94, -103], prop: 'cart',
    action: 'Mở hòm hàng', hint: 'Lần theo vệt than đến xe gãy ở khúc cua.',
    lines: [
      ['tho', 'Bánh xe bị chèn bằng đá nam châm. Tiếng gõ truyền từ lòng núi lên trục sắt, rồi vọng qua cái hòm này.'],
      ['moc', 'Bên trong là vỏ hạt giống hệt hạt trên thư. Pyra trồng giống cây này ở ruộng đất đỏ.']
    ]
  },
  {
    title: 'Mùa gieo trong tro', region: 'hoa', npc: 'hoa_farmer',
    action: 'Đưa vỏ hạt cho Pyra', hint: 'Tới ruộng đất đỏ phía tây nam gặp Pyra.',
    lines: [
      ['Pyra', 'Đây là hạt đăng thảo. Rễ nó hút nhiệt từ mạch ngầm. Người gác lò vẫn trồng một luống để tìm chỗ có hơi ấm.'],
      ['thuy', 'Đất khô quá. Nước dưới mương đâu rồi?'],
      ['Pyra', 'Cánh dơi trút tro bịt kín cửa dẫn. Phá nút tro đi, ta sẽ chỉ các bạn cách đọc rễ cây.']
    ]
  },
  {
    title: 'Mở mạch nước', region: 'hoa', at: [-145, 102], prop: 'valve', skill: 2,
    action: 'Phá nút tro', hint: 'Đến sát miệng cống và thi triển chiêu 3.',
    lines: [
      ['thuy', 'Nước đã về ruộng! Dưới lớp tro có một chiếc chuông đồng bé bằng đầu ngón tay.'],
      ['Pyra', 'Giữ chiếc chuông ấy. Bây giờ nhìn về phía luống đất vừa được tưới, nơi cây nở hoa đầu tiên.']
    ]
  },
  {
    title: 'Bông hoa chỉ đường', region: 'hoa', at: [-158, 106], prop: 'flower',
    action: 'Thu hạt đăng thảo', hint: 'Hái hạt sáng ở luống đất cạnh mương.',
    lines: [
      ['moc', 'Rễ cây chĩa về bắc. Nó quấn quanh một mảnh kim loại khắc tên Vulcan.'],
      ['Pyra', 'Ông thợ rèn ấy từng làm khóa cho cửa hầm. Mang hạt đăng thảo đến xưởng cho ông xem.']
    ]
  },
  {
    title: 'Lời thú nhận của Vulcan', region: 'hoa', npc: 'hoa_blacksmith',
    action: 'Gặp Vulcan ở xưởng rèn', hint: 'Tìm thợ rèn tại khu chợ phía đông.',
    lines: [
      ['Vulcan', 'Chính ta đã khóa cửa. Người gác lò ra hiệu từ bên trong khi Huyết Dực Ma Vương lao xuống. Nếu chậm một nhịp, cả làng đã bị nuốt mất.'],
      ['hoa', 'Ông ấy còn sống. Giúp chúng cháu mở cửa đi.'],
      ['Vulcan', 'Ta cần một mẩu hắc diện thạch nguyên vẹn để làm chìa. Tìm mạch đá đen trên đường lên núi.']
    ]
  },
  {
    title: 'Vân lửa trong đá đen', region: 'hoa', at: [36, -113], prop: 'ore',
    action: 'Tách hắc diện thạch', hint: 'Lấy quặng ở sườn đá đen gần đường núi.',
    lines: [
      ['kim', 'Để ta gõ dọc theo vân. Một nhát thôi, nếu vỡ vụn thì không làm chìa được.'],
      ['tho', 'Bên dưới có chữ. “Mầm đón nước, nước tìm đá, đá giữ lửa.” Nhớ thứ tự ấy khi tra chìa vào khóa.']
    ]
  },
  {
    title: 'Ba rãnh trên khóa đá', region: 'hoa', at: [0, -144], prop: 'seal',
    action: 'Xếp các dấu trên khóa', hint: 'Mở khóa đá. Nhớ câu khắc về mầm, nước và đá.',
    question: 'Ba rãnh sáng lên. Đặt các dấu theo thứ tự nào?',
    choices: ['Nước · Đá · Mầm', 'Mầm · Nước · Đá', 'Đá · Mầm · Nước'], answer: 1,
    retry: 'Mầm đón nước, nước tìm đá, đá giữ lửa.',
    lines: [
      ['tho', 'Khóa mở rồi. Ta sẽ chống vòm hầm. Có tiếng người phía bên kia!'],
      ['Người gác lò', 'Đừng bước vào. Nó mượn giọng ta gọi các con đấy. Rung chuông đồng ở trụ canh trước đã!']
    ]
  },
  {
    title: 'Tiếng chuông thứ ba', region: 'hoa', at: [-17, -158], prop: 'bell',
    action: 'Rung chuông đồng', hint: 'Đặt chiếc chuông tìm được ở mương lên trụ phía tây.',
    lines: [
      ['thuy', 'Hai tiếng chuông đầu vọng về từ núi. Tiếng thứ ba vọng lên từ chân chúng ta.'],
      ['Người gác lò', 'Có hai ngọn lửa trên tế đàn. Lửa thật sưởi ấm được sự sống. Lửa của con dơi chỉ biết nuốt lấy nó.']
    ]
  },
  {
    title: 'Hai ngọn lửa', region: 'hoa', at: [0, -172], prop: 'twins',
    action: 'Thử lửa bằng hạt đăng thảo', hint: 'Tìm lửa thật giữa hai ngọn lửa trên tế đàn.',
    question: 'Hạt bên ngọn đỏ hóa thành tro. Hạt bên ngọn vàng vừa nhú rễ. Chọn ngọn nào?',
    choices: ['Ngọn đỏ rực', 'Dập cả hai', 'Ngọn vàng ấm'], answer: 2,
    retry: 'Lửa thật nuôi được mầm sống.',
    lines: [
      ['moc', 'Hạt đã nảy mầm. Bóng đen rời khỏi ngọn lửa còn lại rồi!'],
      ['Huyết Dực Ma Vương', 'Các ngươi giữ được một hạt mầm. Liệu có giữ được cả ngọn núi?']
    ]
  },
  {
    title: 'Cánh dơi che mặt trời', region: 'hoa', at: [0, -189], prop: 'bat', skill: 4,
    action: 'Đánh tan bóng Huyết Dực', hint: 'Đến gần bóng dơi ở cửa núi rồi tung tuyệt kỹ R.',
    lines: [
      ['kim', 'Cánh trái đã vỡ! Sơn Cương, giữ vòm hầm thêm chút nữa!'],
      ['tho', 'Có người bước ra rồi. Ta đỡ được ông ấy!'],
      ['Người gác lò', 'Viêm Phong, đừng đuổi theo bóng dơi. Bệ đã rỗng. Ta đã gửi hơi ấm của viên đá vào năm bếp làng. Soi đáy bệ, các con sẽ thấy đường đi.']
    ]
  },
  ...EMBER_QUESTS,
  {
    title: 'Trái tim Ngũ Hỏa Sơn', region: 'hoa', at: [0, -222], prop: 'stone',
    action: 'Nhận Thái Dương Viêm Tinh', hint: 'Năm đốm lửa đã hợp nhất. Nhận Viên Đá Hỏa từ bệ đá phía bắc.',
    lines: [
      ['hoa', 'Ta đã nghĩ viên đá phải nóng đến bỏng tay. Hóa ra nó chỉ ấm như bàn tay em gái ta.'],
      ['Người gác lò', 'Mỗi nhà trong làng đã góp một hòn than để giữ nó sống. Bây giờ hãy mang nó về xưởng của Vulcan.']
    ]
  },
  {
    title: 'Bếp lửa năm người', region: 'hoa', npc: 'hoa_blacksmith',
    action: 'Trao đá cho Vulcan kiểm tra', hint: 'Mang Viên Đá Lửa về xưởng rèn phía đông.',
    lines: [
      ['Vulcan', 'Đá còn nguyên. Muốn nó ở lại trên cánh cung, ta cần bàn tay của cả năm người.'],
      ['kim', 'Ta rèn vòng giữ đá.'], ['tho', 'Ta giữ đe khỏi nứt.'],
      ['thuy', 'Ta tôi sống cung.'], ['moc', 'Ta bện dây bằng sợi đăng thảo.'],
      ['Vulcan', 'Chiến binh Hỏa, đến đe rèn bên cạnh ta. Chỉ con mới có thể đặt viên đá vào tâm cung.']
    ]
  },
  {
    title: 'Một mũi tên đón bình minh', region: 'hoa', at: [128, 43], prop: 'forge', requires: 'hoa',
    action: 'Hợp nhất Đá Lửa với cung', hint: 'Nhập vai hệ Hỏa, đến đe rèn và khảm Thái Dương Viêm Tinh.',
    lines: [
      ['hoa', 'Mũi tên đầu tiên này ta sẽ bắn lên trời. Để em gái ta nhìn thấy đường về.'],
      ['Vulcan', 'Dây đã căng, đá đã khớp. Từ nay con là chủ nhân của Ngũ Hỏa Sơn Thái Dương Thần Cung.'],
      ['Người gác lò', 'Nghe kìa. Từng nhà đang nhóm bếp trở lại.'],
      ['hoa', 'Lần tới viết thư, ta sẽ vẽ năm mặt trời. Để em biết ta đã tìm được bốn người bạn.']
    ]
  }
];
