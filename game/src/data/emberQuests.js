// Each stop is a physical target. The party keeps its last successful stop when leaving the region.
const stop = (at, prop, action, skill) => ({ at, prop, action, skill });
export const EMBER_QUESTS = [
  {
    title: 'Bóng của chiếc bệ rỗng', at: [0,-204], prop: 'map',
    action: 'Chiếu phép vào đáy bệ', hint: 'Soi lớp tro trong lòng bệ để tìm dấu của năm bếp.',
    lines: [
      ['thuy', 'Dưới đáy có năm đường rãnh. Một đường chạy về phía tây, đến tận trạm xe của Cinder.'],
      ['hoa', 'Em ta vẽ năm mặt trời vì thế! Mỗi bếp giữ một đốm lửa. Ta phải tìm đủ năm đốm để gọi viên đá trở về.']
    ]
  },
  {
    title: 'Vệt bánh xe ngược dốc', hint: 'Soi ba dấu bánh xe men theo sườn tây. Để ý thứ tự các tiếng chuông.',
    steps: [
      stop([-30,-192], 'ore', 'Soi vệt bánh đầu tiên'),
      stop([-58,-172], 'bell', 'Nghe chuông trục xe'),
      stop([-87,-151], 'cart', 'Khơi tro trong thùng xe')
    ],
    lines: [
      ['kim', 'Trục xe có ba vết lõm. Hai vết đầu nông sát nhau, vết cuối sâu cách một quãng dài.'],
      ['Cinder', 'Đó là ám hiệu của người đánh xe. Hãy gõ cho đúng, kẻ mượn giọng sẽ không mở được khóa.']
    ]
  },
  {
    title: 'Mật hiệu đoàn xe', at: [-104,-136], prop: 'bell',
    action: 'Gõ mật hiệu', hint: 'Dùng dấu trên trục xe để gọi đúng chiếc xe chở than.',
    question: 'Vết càng sâu, tiếng càng nặng. Phải gõ thế nào?',
    choices: ['Nặng · nhẹ · nhẹ', 'Nhẹ · nhẹ · nặng', 'Nhẹ · nặng · nhẹ'], answer: 1,
    retry: 'Hai vết nông nằm trước vết sâu. Hãy để tiếng nặng vang cuối cùng.',
    lines: [['Cinder', 'Nghe rồi! Con dơi đang đậu trên xe cuối. Đánh bật móng của nó trước khi mở thùng than.']]
  },
  {
    title: 'Than hồng của người đi xa', hint: 'Phá móng dơi bằng chiêu 1, rồi lấy đốm lửa từ xe ở trạm.',
    steps: [stop([-133,-122], 'bat', 'Phá móng dơi', 0), stop([-133,-122], 'cart', 'Nhặt than trong xe')],
    ember: 'Đường xa',
    lines: [['Cinder', 'Than này từng sưởi ấm cả đoàn xe giữa đèo tuyết. Ta giao nó cho các bạn. Bếp thứ hai nằm ở ruộng của Pyra.']]
  },
  {
    title: 'Giếng không còn tiếng vọng', at: [-125,72], prop: 'well',
    action: 'Thả chuông xuống giếng', hint: 'Dò giếng cạn ở đầu ruộng. Lắng nghe nước chảy về phía nào.',
    lines: [
      ['tho', 'Tiếng chuông bị ngắt ở hai chỗ. Có hai tảng đá đè lên dòng nước.'],
      ['Pyra', 'Mở mạch trên trước, rồi đến cửa xả dưới ruộng. Đừng để nước dồn vào vườn ươm!']
    ]
  },
  {
    title: 'Hai cửa nước', hint: 'Dùng chiêu 3 phá đá thượng nguồn, sau đó mở cửa xả phía nam.',
    steps: [stop([-142,84], 'ore', 'Phá đá chắn nguồn', 2), stop([-145,102], 'valve', 'Xoay van cửa xả')],
    lines: [['moc', 'Nước vừa chạm đất đã bốc hơi. Phải dẫn nó đến rễ trước khi mặt ruộng khô lại.']]
  },
  {
    title: 'Người gieo nắng', hint: 'Truyền nước vào ba luống đăng thảo. Xem lá đổi màu khi cây nở.',
    steps: [
      stop([-157,106], 'flower', 'Tưới luống đầu mương'),
      stop([-171,112], 'flower', 'Tưới luống giữa'),
      stop([-181,128], 'flower', 'Tưới luống cuối mương')
    ],
    lines: [['Pyra', 'Lá xanh cuộn lại để tránh nóng. Chỉ cây xòe lá mới dám ôm lửa thật.']]
  },
  {
    title: 'Bếp của người ở lại', at: [-168,139], prop: 'seedlings', ember: 'Mùa gieo',
    action: 'Chọn cây mang lửa', hint: 'Dựa vào phản ứng của đăng thảo để chọn cây an toàn.',
    question: 'Một cây cuộn lá, một cây xòe lá, một cây chỉ còn tro. Mang cây nào đến bếp?',
    choices: ['Cây xòe lá', 'Cây cuộn lá', 'Cây hóa tro'], answer: 0,
    retry: 'Lá cuộn để tránh sức nóng. Tìm cây đang đón lấy hơi ấm.',
    lines: [
      ['Pyra', 'Con gái người gác lò gieo cây này ngày cha nó xuống hầm. Giờ nó đã thành một bếp lửa.'],
      ['hoa', 'Một đốm nữa vừa hiện trên thư. Nó ở ngay dưới chiếc đe của Vulcan.']
    ]
  },
  {
    title: 'Chiếc đe bị câm', at: [122,58], prop: 'forge', timing: true,
    action: 'Gõ thử mặt đe', hint: 'Gõ lúc vạch sáng vào dải vàng để nghe chỗ rỗng trên mặt đe.',
    lines: [['Vulcan', 'Lưỡi gà bằng đồng bị lấy mất rồi. Tìm hai mảnh đồng trong bãi quặng phía bắc xưởng.']]
  },
  {
    title: 'Hai nửa vành đồng', hint: 'Tách lớp xỉ bằng chiêu 1 rồi soi mảnh đồng bị vùi bên đống đá thứ hai.',
    steps: [stop([111,20], 'ore', 'Tách lớp xỉ đồng', 0), stop([94,12], 'ore', 'Lấy nửa vành còn lại')],
    lines: [['kim', 'Hai mảnh ráp vừa khít. Muốn chúng ngân cùng một tiếng thì phải rèn đúng nhịp.']]
  },
  {
    title: 'Ba nhát búa của Vulcan', timing: true, hint: 'Gõ ba lần đúng dải vàng. Mỗi nhát rèn làm vành đồng nóng thêm.',
    steps: ['Ép mối nối', 'Dát mỏng vành đồng', 'Uốn lưỡi gà'].map((action, heat) => ({ ...stop([128,43], 'forge', action), heat })),
    lines: [
      ['Vulcan', 'Được rồi. Tiếng chuông làm tấm chắn của con dơi rung lên đấy.'],
      ['kim', 'Đánh vào chỗ nứt bằng chiêu 3, rồi dùng chiêu 1 cắt sợi xích dưới chân nó.']
    ]
  },
  {
    title: 'Xích đen quanh lò', hint: 'Phá khiên, cắt xích và rút đốm lửa ra khỏi lò.',
    steps: [
      { ...stop([149,73], 'bat', 'Xuyên khiên', 2), shield: true, chains: true },
      { ...stop([149,73], 'bat', 'Cắt xích', 0), chains: true },
      stop([149,73], 'forge', 'Lấy lửa rèn')
    ],
    ember: 'Bàn tay',
    lines: [['Vulcan', 'Hỏa Soái giữ bếp thứ tư. Lần cuối ta thấy ông ấy, ông đang dập từng đèn hiệu dọc đường núi.']]
  },
  {
    title: 'Mệnh lệnh lúc nửa đêm', npc: 'hoa_commander', action: 'Đưa vành đồng cho Ignatius',
    hint: 'Hỏi Hỏa Soái vì sao đèn hiệu bị dập.',
    lines: [
      ['Ignatius', 'Ta dập đèn vì dơi lần theo ánh lửa đến chỗ dân lánh nạn. Đêm ấy có một đứa trẻ không chịu đi.'],
      ['hoa', 'Em gái ta?'],
      ['Ignatius', 'Nó để lại ba đèn không tỏa nhiệt. Thắp từ thấp lên cao, rồi nhìn hướng bóng đổ.']
    ]
  },
  {
    title: 'Đường đèn lạnh', hint: 'Thắp đèn ở chân dốc, lưng dốc rồi đỉnh dốc bằng phép nguyên tố.',
    steps: [stop([14,-69], 'lantern', 'Thắp đèn chân dốc'), stop([22,-93], 'lantern', 'Thắp đèn lưng dốc'), stop([36,-113], 'lantern', 'Thắp đèn đỉnh dốc')],
    lines: [['thuy', 'Cả ba bóng cùng chỉ về tháp canh phía đông. Có một đèn đang nháy ở đó, nhưng không phải ánh đèn của chúng ta.']]
  },
  {
    title: 'Kẻ canh tháp giả', hint: 'Dùng chiêu Q xua đàn dơi rồi soi đèn dưới chân tháp.',
    steps: [stop([57,-129], 'bat', 'Xua đàn dơi', 3), stop([57,-129], 'lantern', 'Đọc chữ khắc dưới đèn')],
    lines: [['hoa', '“Anh ơi, nếu em gọi anh từ trong núi, hãy nhớ em đang ở ngoài làng.” Nét chữ của em ta.']]
  },
  {
    title: 'Giọng nói trong gió', at: [43,-145], prop: 'bell', ember: 'Lời hứa',
    action: 'Nghe giọng người gọi', hint: 'Nhớ lời nhắn của em gái Viêm Phong ở tháp canh.',
    question: 'Từ khe núi có tiếng em gái gọi cứu. Phía làng cũng có tiếng chuông hồi đáp. Làm gì bây giờ?',
    choices: ['Chạy vào khe núi', 'Dập hết đèn', 'Đáp chuông về làng'], answer: 2,
    retry: 'Cô bé đã ra khỏi núi. Tiếng gọi trong khe là của kẻ mượn giọng.',
    lines: [['Ignatius', 'Con đã không rời vị trí. Bếp canh thuộc về con. Còn bếp cuối, người gác lò chôn ngay nơi ông từng đứng.']]
  },
  {
    title: 'Dưới chân người gác lò', at: [21,-162], prop: 'well', action: 'Thả bốn đốm sáng xuống giếng',
    hint: 'Soi đáy giếng cạnh lối vào hầm.',
    lines: [
      ['Người gác lò', 'Bếp cuối chẳng có than. Hôm ấy ta đã dùng hết để sưởi cho những người mắc kẹt.'],
      ['moc', 'Nhưng dưới đáy vẫn có một hạt mầm. Ta mang nó qua ba rãnh trên khóa đá xem sao.']
    ]
  },
  {
    title: 'Đảo chiều khóa đá', at: [0,-144], prop: 'seal', action: 'Xoay khóa ngược',
    hint: 'Để đưa hơi ấm ra ngoài, đảo ngược thứ tự đã dùng khi mở cửa hầm.',
    question: 'Lúc vào là “Mầm đón nước, nước tìm đá”. Khi trở ra thì sao?',
    choices: ['Đá · Nước · Mầm', 'Mầm · Nước · Đá', 'Nước · Mầm · Đá'], answer: 0,
    retry: 'Bắt đầu từ đá, đi qua nước và trở về với mầm.',
    lines: [['tho', 'Sức nóng trở lại rồi! Huyết Dực cũng theo mạch nước trồi lên. Nó đang cố cắn đứt rễ cây.']]
  },
  {
    title: 'Huyết Dực đoạt hỏa', hint: 'Truy đuổi Huyết Dực. Đánh cánh bằng chiêu 1, phá giáp bằng chiêu 3 rồi tung R vào lõi.',
    steps: [
      { ...stop([-17,-158], 'bat', 'Đánh gãy cánh', 0), shield: true },
      { ...stop([-10,-182], 'bat', 'Xé lớp giáp', 2), shield: true, wounded: true },
      { ...stop([0,-201], 'bat', 'Đánh bật bóng tối', 4), wounded: true }
    ],
    lines: [
      ['Huyết Dực Ma Vương', 'Ta đã nuốt hết than của các ngươi. Lấy gì nhóm lửa?'],
      ['hoa', 'Ta còn bốn bếp. Mỗi bếp nhường một chút, thế là đủ.']
    ]
  },
  {
    title: 'Ngọn lửa được chia đôi', at: [0,-212], prop: 'brazier', timing: true, ember: 'Sẻ chia',
    action: 'Nhóm bếp thứ năm', hint: 'Chờ vạch sáng chạm dải vàng rồi truyền hơi ấm của bốn bếp vào mầm.',
    lines: [
      ['Người gác lò', 'Con chia lửa mà chẳng bếp nào tắt. Nhìn lên kìa, năm mặt trời đã nối thành một.'],
      ['hoa', 'Thái Dương Viêm Tinh! Viên đá đang kết tinh trên bệ phía bắc.']
    ]
  }
].map(quest => ({ ...quest, region: 'hoa' }));
