export const ELEMENTS = {
  kim: {
    id: 'kim',
    name: 'Hệ Kim',
    englishName: 'Metal',
    title: 'Kiếm Sĩ Vương Quốc Đá',
    defaultName: 'Lâm Thạch',
    altDefaultName: 'Bạch Kim Anh',
    primaryGender: 'Nam',
    altGender: 'Nữ',
    color: '#f5c542',
    colorHex: 0xf5c542,
    secondaryColor: '#fff1b8',
    accentDark: '#23201b',
    hairColor: '#e4e8f0',
    eyeColor: '#f0b429',
    skinTone: '#fce1cc',
    stoneColorName: 'Vàng Kim',
    stoneName: 'Kim Thạch Bảo Ngọc (Aurelia Stone)',
    stoneIndex: 0,
    altLineupIndex: 0,
    weaponType: 'Kiếm Đá Sắc Bén',
    weaponClass: 'sword',
    weaponSummary: 'Thanh kiếm sắc bén mang sức mạnh của đá cổ và kim loại vàng, chém nát giáp Hắc Ám.',
    weapons: [
      { tier: 1, name: 'Bazan Sơn Kiếm', rarity: 'Khởi đầu', desc: 'Thanh kiếm rèn từ đá bazan vùng núi Vương Quốc Đá.' },
      { tier: 2, name: 'Hoàng Kim Thạch Đao', rarity: 'Tinh luyện', desc: 'Lưỡi cong tinh gọn khảm mảnh tinh thể vàng sắc bén.' },
      { tier: 3, name: 'Cự Thạch Đại Kiếm', rarity: 'Sử thi', desc: 'Đại kiếm hắc diện thạch viền vàng nặng ký và kiên cố.' },
      { tier: 4, name: 'Đỉnh Đá Mẹ Phá Không Kiếm', rarity: 'Truyền thuyết', desc: 'Lưỡi đá phân mảnh liên kết bằng mạch kim quang lơ lửng.' },
      { tier: 5, name: 'Kim Thạch Vương Thần Kiếm', rarity: 'Thần Khí', desc: 'Thần kiếm khảm trực tiếp Đá Hệ Kim Vàng, triệu hồi mưa đá kim.' }
    ],
    kingdom: {
      name: 'Vương Quốc Đá — Stonework Kingdom',
      shortName: 'Vương Quốc Đá',
      enName: 'Stonework Kingdom',
      direction: 'Phương Bắc',
      landmark: 'Đỉnh Đá Mẹ (Motherstone Peak)',
      desc: 'Stonework Kingdom tọa lạc giữa dãy núi đá hiểm trở, nơi cư dân mang năng lực điều khiển đá kiến tạo nên những pháo đài kỳ vĩ xung quanh Đỉnh Đá Mẹ bí ẩn.'
    },
    fashionStyle: 'Giáp phiến đá chạm khắc hình học, viền kim loại vàng bóng, áo cổ đứng đen-trắng sắc gọn.',
    primaryArt: './assets/characters/01_he_kim_nam_kiem_si.jpg',
    turnaroundArt: './assets/turnarounds/01_kim_turnaround.jpg',
    render3dCharArt: './assets/renders_3d/characters/render3d_char_01_kim.png',
    weaponSheet: './assets/weapons/01_bo_5_kiem_he_kim.jpg',
    weaponMultiAngleArt: './assets/weapons_multiangle/01_kiem_kim_multiangle.jpg',
    render3dWeaponArt: './assets/renders_3d/weapons/render3d_weapon_01_kim.png',
    skillsSheetArt: './assets/skills/skills_01_kim.png',
    stoneLore: 'Viên đá Hệ Kim màu vàng kết tinh từ tinh hoa Đỉnh Đá Mẹ (Motherstone Peak), sở hữu các giác cắt sắc như lưỡi kiếm và khả năng ngưng tụ giáp đá vàng tức thì.',
    stats: { attack: 92, defense: 80, support: 60, agility: 84 },
    skills: [
      { key: '1', type: 'crossSlash', name: 'Hoàng Kim Thập Tự Trảm', cooldown: 0.65, desc: 'Vung Kiếm Đá chém 2 đường sáng chữ X vàng – hắc diện thạch xé gió lao tới.' },
      { key: '2', type: 'blinkDash', name: 'Thuấn Bộ Kiếm Ảnh', cooldown: 2.8, desc: 'Lướt biến ảnh 10m về phía trước, để lại 3 tàn ảnh kiếm quang vàng chém cắt dọc đường.' },
      { key: '3', type: 'flyingSwords', name: 'Thạch Kiếm Luân Hồi', cooldown: 4.6, desc: 'Triệu hồi 6 phi kiếm đá-vàng xếp cánh quạt sau lưng rồi phóng liên thanh xuyên phá phía trước.' },
      { key: 'Q', type: 'colossalCleave', name: 'Cự Thạch Trảm Thiên', cooldown: 6.8, desc: 'Ngưng tụ Cự Kiếm Đá 8m bổ thẳng từ trên cao xuống xé toạc khe kim quang dài 12m.' },
      { key: 'R', type: 'motherstoneJudgment', name: 'Đỉnh Đá Mẹ Phán Quyết', cooldown: 11.5, desc: 'Mở thiên ấn vàng giáng Thần Kiếm Đỉnh Đá Mẹ khổng lồ 16m kèm 12 trụ tinh thể bùng nổ.' }
    ]
  },
  moc: {
    id: 'moc',
    name: 'Hệ Mộc',
    englishName: 'Wood / Nature',
    title: 'Pháp Sư Vương Quốc Thiên Nhiên',
    defaultName: 'Diệp Linh',
    altDefaultName: 'Mộc Thanh Phong',
    primaryGender: 'Nữ',
    altGender: 'Nam',
    color: '#2ecc71',
    colorHex: 0x2ecc71,
    secondaryColor: '#b9ffd6',
    accentDark: '#10261a',
    hairColor: '#9c6e44',
    eyeColor: '#22c55e',
    skinTone: '#fde5d2',
    stoneColorName: 'Xanh Lá Ngọc',
    stoneName: 'Lục Bảo Sinh Mệnh Thạch (Sylvan Gem)',
    stoneIndex: 1,
    altLineupIndex: 1,
    weaponType: 'Trượng Phép Thiên Nhiên',
    weaponClass: 'staff',
    weaponSummary: 'Trượng phép thuật mang sức mạnh thiên nhiên chữa lành, thanh tẩy Hắc Ám và hỗ trợ đồng đội.',
    weapons: [
      { tier: 1, name: 'Chồi Non Khởi Nguyên Trượng', rarity: 'Khởi đầu', desc: 'Thân gỗ non quấn dây leo mang mầm sáng đầu tiên.' },
      { tier: 2, name: 'Bạch Liên Thảo Nguyên Trượng', rarity: 'Tinh luyện', desc: 'Đỉnh hoa sen pha lê tỏa hào quang hồi phục nhẹ nhàng.' },
      { tier: 3, name: 'Lồng Đèn Tinh Linh Rừng Sâu', rarity: 'Sử thi', desc: 'Cành cổ thụ treo đèn đom đóm soi sáng màn đêm.' },
      { tier: 4, name: 'Cổ Rễ Ngọc Lục Bảo Trượng', rarity: 'Truyền thuyết', desc: 'Rễ cổ thụ ôm cầu năng lượng xanh cùng cánh lá xoay quanh.' },
      { tier: 5, name: 'Thế Giới Thụ Thánh Trượng', rarity: 'Thần Khí', desc: 'Chế tác từ nhánh Cây Thế Giới, khảm Đá Hệ Mộc xanh lá thanh tẩy Hắc Ám.' }
    ],
    kingdom: {
      name: 'Vương Quốc Thiên Nhiên — Naturalia Kingdom',
      shortName: 'Vương Quốc Thiên Nhiên',
      enName: 'Naturalia Kingdom',
      direction: 'Phương Đông',
      landmark: 'Cây Siêu Đại Thụ — The World Tree',
      desc: 'Naturalia Kingdom trải dài qua thảo nguyên, đồng bằng và rừng rậm nguyên sinh dưới tán Cây Thế Giới (World Tree) vĩ đại — nơi con người hòa hợp tuyệt đối với thiên nhiên.'
    },
    fashionStyle: 'Lụa xếp tầng dáng lá và cánh hoa màu lục bảo – trắng kem, dây leo sống thêu chỉ vàng thanh thoát.',
    primaryArt: './assets/characters/02_he_moc_nu_phap_su.jpg',
    turnaroundArt: './assets/turnarounds/02_moc_turnaround.jpg',
    render3dCharArt: './assets/renders_3d/characters/render3d_char_02_moc.png',
    weaponSheet: './assets/weapons/02_bo_5_truong_he_moc.jpg',
    weaponMultiAngleArt: './assets/weapons_multiangle/02_truong_moc_multiangle.jpg',
    render3dWeaponArt: './assets/renders_3d/weapons/render3d_weapon_02_moc.png',
    skillsSheetArt: './assets/skills/skills_02_moc.png',
    stoneLore: 'Viên đá Hệ Mộc màu xanh lá trong suốt như ngọc lục bảo, nuôi dưỡng dòng chảy sự sống bất tận từ Cây Thế Giới và xua tan ô uế của Ác Mộng.',
    stats: { attack: 72, defense: 74, support: 98, agility: 80 },
    skills: [
      { key: '1', type: 'bloomSeed', name: 'Hạt Giống Nở Rộ', cooldown: 0.75, desc: 'Phóng hạt sáng vòng cung chạm đất nở bung khóm hoa gai lục bảo tỏa phấn chữa lành.' },
      { key: '2', type: 'thornWall', name: 'Tường Gai Trường Sinh', cooldown: 3.4, desc: 'Dựng hàng rào dây leo sống & hoa gai 3D rộng 8m uốn lượn chặn ngang trước mặt.' },
      { key: '3', type: 'healingSanctuary', name: 'Suối Nguồn Thanh Tẩy', cooldown: 5.5, desc: 'Tạo Vòm Thánh Đường Hoa Sen cùng suối phấn hoa vàng-lục hồi phục và thanh tẩy Hắc Ám.' },
      { key: 'Q', type: 'ancientRoots', name: 'Cánh Đồng Rễ Cổ Thụ', cooldown: 7.0, desc: 'Phóng 6 nhánh rễ đại thụ 3D bò lan 14m, trồi tua dây leo xoắn trói chặt kẻ địch.' },
      { key: 'R', type: 'worldTreeGenesis', name: 'Cây Thế Giới Khởi Nguyên', cooldown: 12.0, desc: 'Dựng Cây Thế Giới cao 15m bộ rễ tỏa sáng rộng 14m rải mưa lá lục bảo và 18 linh điệp.' }
    ]
  },
  thuy: {
    id: 'thuy',
    name: 'Hệ Thủy',
    englishName: 'Water / Ocean',
    title: 'Chiến Binh Vương Quốc Đại Dương',
    defaultName: 'Hải Lam',
    altDefaultName: 'Thủy Minh Triều',
    primaryGender: 'Nữ',
    altGender: 'Nam',
    color: '#2998ff',
    colorHex: 0x2998ff,
    secondaryColor: '#b5e8ff',
    accentDark: '#0d1e33',
    hairColor: '#5ec8e8',
    eyeColor: '#1d8ff2',
    skinTone: '#fce4d6',
    stoneColorName: 'Xanh Dương Sapphire',
    stoneName: 'Thương Hải Huyền Châu (Abyssal Pearl)',
    stoneIndex: 2,
    altLineupIndex: 2,
    weaponType: 'Đinh Ba Đại Dương',
    weaponClass: 'trident',
    weaponSummary: 'Đinh ba mang sức mạnh của nước thao túng đại dương, sông ngòi và tạo sóng thủy triều.',
    weapons: [
      { tier: 1, name: 'San Hô Ngọc Trai Kích', rarity: 'Khởi đầu', desc: 'Đinh ba thanh mảnh bọc san hô hồng và hạt ngọc biển.' },
      { tier: 2, name: 'Lãng Triều Thanh Long Đinh Ba', rarity: 'Tinh luyện', desc: 'Lưỡi uốn hình ngọn sóng kết hợp cánh vây thép xanh.' },
      { tier: 3, name: 'Vỏ Ốc Biển Sâu Đinh Ba', rarity: 'Sử thi', desc: 'Khảm vỏ ốc xà cừ phát sáng ánh biển sâu huyền bí.' },
      { tier: 4, name: 'Thủy Môn Hoàng Gia Đinh Ba', rarity: 'Truyền thuyết', desc: 'Quấn quanh bởi dòng nước tinh khiết từ Cánh Cổng Đại Dương.' },
      { tier: 5, name: 'Hải Vương Leviathan Thần Đinh Ba', rarity: 'Thần Khí', desc: 'Khảm Đá Hệ Thủy xanh dương, hiệu triệu đại dương và cơn sóng thần.' }
    ],
    kingdom: {
      name: 'Vương Quốc Đại Dương — Oceana Kingdom',
      shortName: 'Vương Quốc Đại Dương',
      enName: 'Oceana Kingdom',
      direction: 'Phương Tây',
      landmark: 'Đảo Cánh Cổng (Gate Isle) & Hải Đô Biển Sâu',
      desc: 'Oceana Kingdom ẩn mình dưới lòng đại dương bao la; du khách đặt chân lên Hòn Đảo Cánh Cổng (Gate Isle), ăn Trái Thần Kì để hô hấp và sinh hoạt tự do dưới đáy biển.'
    },
    fashionStyle: 'Giáp vảy ánh xà cừ xanh sapphire – trắng ngọc trai, dải lụa vây cá mềm mại điểm san hô biển.',
    primaryArt: './assets/characters/03_he_thuy_nu_chien_binh.jpg',
    turnaroundArt: './assets/turnarounds/03_thuy_turnaround.jpg',
    render3dCharArt: './assets/renders_3d/characters/render3d_char_03_thuy.png',
    weaponSheet: './assets/weapons/03_bo_5_dinh_ba_he_thuy.jpg',
    weaponMultiAngleArt: './assets/weapons_multiangle/03_dinh_ba_thuy_multiangle.jpg',
    render3dWeaponArt: './assets/renders_3d/weapons/render3d_weapon_03_thuy.png',
    skillsSheetArt: './assets/skills/skills_03_thuy.png',
    stoneLore: 'Viên đá Hệ Thủy màu xanh dương giọt lệ chứa xoáy đại dương thu nhỏ bên trong, ban quyền năng điều khiển sông ngòi và đại dương vô tận.',
    stats: { attack: 86, defense: 78, support: 84, agility: 90 },
    skills: [
      { key: '1', type: 'tripleHydroLance', name: 'Đinh Ba Liên Hoàn Thích', cooldown: 0.7, desc: 'Phóng liên hoàn 3 mũi thương nước xoắn ốc nối tiếp tốc độ cao xuyên thẳng phía trước.' },
      { key: '2', type: 'tidalSurf', name: 'Lướt Sóng Bạch Triều', cooldown: 2.9, desc: 'Cưỡi ngọn sóng đại dương 3D cuộn bọt trắng lướt trượt 11m về phía trước.' },
      { key: '3', type: 'twinWaterDragons', name: 'Thủy Long Song Quyển', cooldown: 5.0, desc: 'Triệu hồi 2 con Rồng Nước 3D sapphire quấn xoắn ốc lao thẳng 16m càn quét địch.' },
      { key: 'Q', type: 'geyserPlunge', name: 'Thủy Trụ Phóng Không', cooldown: 6.5, desc: 'Bắn vòi rồng nước đẩy nhân vật bay vút lên cao 7m rồi lao xuống kích nổ sóng xoáy.' },
      { key: 'R', type: 'leviathanTsunami', name: 'Sóng Thần Leviathan', cooldown: 11.5, desc: 'Dựng Bức Tường Sóng Thần cao 9m rộng 20m cuộn trào cùng Thủy Long Leviathan chồm lên.' }
    ]
  },
  hoa: {
    id: 'hoa',
    name: 'Hệ Hỏa',
    englishName: 'Fire / Flame',
    title: 'Cung Thủ Vương Quốc Hỏa',
    defaultName: 'Viêm Phong',
    altDefaultName: 'Hồng Liệt Diễm',
    primaryGender: 'Nam',
    altGender: 'Nữ',
    color: '#ff4733',
    colorHex: 0xff4733,
    secondaryColor: '#ffd280',
    accentDark: '#2b0e0b',
    hairColor: '#8c1d18',
    eyeColor: '#ff6a1a',
    skinTone: '#f8d8c0',
    stoneColorName: 'Đỏ Hồng Ngọc',
    stoneName: 'Thái Dương Viêm Tinh (Ignis Core)',
    stoneIndex: 3,
    altLineupIndex: 3,
    weaponType: 'Cung Thần Ngọn Lửa',
    weaponClass: 'bow',
    weaponSummary: 'Cung thần mang sức mạnh của ngọn lửa vĩ đại, bắn ra những mũi tên mặt trời thiêu rụi bóng đêm.',
    weapons: [
      { tier: 1, name: 'Tro Tàn Thợ Săn Cung', rarity: 'Khởi đầu', desc: 'Cung gỗ cháy tôi lửa khắc hoa văn than hồng nhẹ.' },
      { tier: 2, name: 'Hắc Diện Thạch Chiến Cung', rarity: 'Tinh luyện', desc: 'Cánh cung đá núi lửa sắc cạnh kéo dây lửa rực sáng.' },
      { tier: 3, name: 'Dung Nham Địa Mạch Cung', rarity: 'Sử thi', desc: 'Thân cung nứt rãnh dung nham chảy cuộn nóng rực.' },
      { tier: 4, name: 'Xích Phượng Hoàng Vũ Cung', rarity: 'Truyền thuyết', desc: 'Tạo hình đôi cánh phượng hoàng lửa rực rỡ uy nghi.' },
      { tier: 5, name: 'Ngũ Hỏa Sơn Thái Dương Thần Cung', rarity: 'Thần Khí', desc: 'Khảm Đá Hệ Hỏa đỏ rực, giương dây lửa mặt trời thiêu đốt Hắc Ám.' }
    ],
    kingdom: {
      name: 'Vương Quốc Hỏa — Ignis Caldera',
      shortName: 'Vương Quốc Hỏa',
      enName: 'Ignis Caldera',
      direction: 'Phương Nam',
      landmark: 'Ngũ Hỏa Sơn (Five Volcanoes Ring)',
      desc: 'Ignis Caldera nằm dưới chân cụm năm ngọn núi lửa vây quanh một ngọn núi lửa trung tâm hùng vĩ; cư dân mang dòng máu điều khiển ngọn lửa bất khuất.'
    },
    fashionStyle: 'Giáp hắc diện thạch bất đối xứng màu đỏ thẫm – than đen – vàng nóng chảy, áo choàng viền tàn lửa.',
    primaryArt: './assets/characters/04_he_hoa_nam_cung_thu.jpg',
    turnaroundArt: './assets/turnarounds/04_hoa_turnaround.jpg',
    render3dCharArt: './assets/renders_3d/characters/render3d_char_04_hoa.png',
    weaponSheet: './assets/weapons/04_bo_5_cung_he_hoa.jpg',
    weaponMultiAngleArt: './assets/weapons_multiangle/04_cung_hoa_multiangle.jpg',
    render3dWeaponArt: './assets/renders_3d/weapons/render3d_weapon_04_hoa.png',
    skillsSheetArt: './assets/skills/skills_04_hoa.png',
    stoneLore: 'Viên đá Hệ Hỏa màu đỏ núi lửa rạn mạch dung nham, lưu giữ trái tim ngọn lửa nguyên thủy từ trung tâm Ngũ Hỏa Sơn (Ignis Caldera).',
    stats: { attack: 98, defense: 68, support: 62, agility: 92 },
    skills: [
      { key: '1', type: 'solarSpiralShot', name: 'Thái Dương Xuyên Tâm Tiễn', cooldown: 0.65, desc: 'Bắn mũi tên lửa mặt trời xoáy tia nắng siêu thanh kèm các vòng sốc nhiệt giữa không trung.' },
      { key: '2', type: 'phoenixBackflip', name: 'Phượng Vũ Hậu Nhảy', cooldown: 3.0, desc: 'Nhào lộn bật lùi 7m né đòn đồng thời rải 3 quả cầu dung nham nổ cháy rực phía trước.' },
      { key: '3', type: 'solarRailbeam', name: 'Tia Nắng Xuyên Không', cooldown: 5.2, desc: 'Giương cung phóng chùm tia Phượng Hoàng mặt trời dài 32m quấn dải lửa kép xuyên phá.' },
      { key: 'Q', type: 'phoenixSwoop', name: 'Hỏa Phượng Hoàng Giáng Thế', cooldown: 7.0, desc: 'Triệu hồi Chim Phượng Hoàng Lửa 3D vỗ cánh khổng lồ bay sà 22m thiêu rụi mặt đất.' },
      { key: 'R', type: 'fiveVolcanoes', name: 'Ngũ Hỏa Sơn Phun Trào', cooldown: 12.0, desc: 'Dựng 5 ngọn núi lửa vây quanh 1 núi trung tâm bắn 18 quả bom dung nham parabol rực trời.' }
    ]
  },
  tho: {
    id: 'tho',
    name: 'Hệ Thổ',
    englishName: 'Earth / Terra',
    title: 'Đấu Sĩ Vương Quốc Thổ',
    defaultName: 'Sơn Cương',
    altDefaultName: 'Sa Mạc Lan',
    primaryGender: 'Nam',
    altGender: 'Nữ',
    color: '#c68346',
    colorHex: 0xc68346,
    secondaryColor: '#f5d29d',
    accentDark: '#261a10',
    hairColor: '#3b2517',
    eyeColor: '#c47b2b',
    skinTone: '#d9a47a',
    stoneColorName: 'Nâu Đất Hổ Phách',
    stoneName: 'Đại Địa Mẫu Thạch (Terra Heart)',
    stoneIndex: 4,
    altLineupIndex: 4,
    weaponType: 'Búa Chiến Đất Mẹ',
    weaponClass: 'hammer',
    weaponSummary: 'Cây búa mang sức mạnh của đất mẹ bền bỉ vững chắc, giáng chấn động nghiền nát thế lực tà ác.',
    weapons: [
      { tier: 1, name: 'Sa Thạch Du Mục Chùy', rarity: 'Khởi đầu', desc: 'Búa đá sa thạch buộc dây da bền chắc của người du mục.' },
      { tier: 2, name: 'Ốc Đảo Thanh Đồng Chiến Búa', rarity: 'Tinh luyện', desc: 'Đầu búa đồng cổ khảm ngọc lam ốc đảo sắc nét.' },
      { tier: 3, name: 'Hẻm Núi Cổ Văn Đại Búa', rarity: 'Sử thi', desc: 'Khối đá hẻm núi khắc cổ văn nứt sáng ánh địa chấn.' },
      { tier: 4, name: 'Địa Chấn Hắc Thiết Búa', rarity: 'Truyền thuyết', desc: 'Lõi tinh thể nâu hổ phách rực sáng giữa khung sắt rèn.' },
      { tier: 5, name: 'Đất Mẹ Thái Cổ Thần Chùy', rarity: 'Thần Khí', desc: 'Khảm Đá Hệ Thổ màu nâu, triệu hồi địa chấn và khiên đất mẹ bất hoại.' }
    ],
    kingdom: {
      name: 'Vương Quốc Thổ — Terrasand Oasis',
      shortName: 'Vương Quốc Thổ',
      enName: 'Terrasand Oasis',
      direction: 'Tây Nam',
      landmark: 'Chuỗi Ốc Đảo Hoàng Kim (Golden Oases)',
      desc: 'Terrasand Oasis trải dài giữa sa mạc mênh mông nhưng quây quần quanh các ốc đảo trù phú, nơi người dân chăn nuôi, giao thương nhộn nhịp và tôn thờ Đất Mẹ.'
    },
    fashionStyle: 'Trang phục du mục sa mạc nâu đất – vàng cát phối giáp đồng cổ và khăn thắt lưng xanh ngọc ốc đảo.',
    primaryArt: './assets/characters/05_he_tho_nam_dau_si.jpg',
    turnaroundArt: './assets/turnarounds/05_tho_turnaround.jpg',
    render3dCharArt: './assets/renders_3d/characters/render3d_char_05_tho.png',
    weaponSheet: './assets/weapons/05_bo_5_bua_he_tho.jpg',
    weaponMultiAngleArt: './assets/weapons_multiangle/05_bua_tho_multiangle.jpg',
    render3dWeaponArt: './assets/renders_3d/weapons/render3d_weapon_05_tho.png',
    skillsSheetArt: './assets/skills/skills_05_tho.png',
    stoneLore: 'Viên đá Hệ Thổ màu nâu vững chãi khắc phù văn địa mạch, kết nối nhịp đập bền bỉ bất khuất của Đất Mẹ vùng Terrasand Oasis.',
    stats: { attack: 88, defense: 98, support: 76, agility: 68 },
    skills: [
      { key: '1', type: 'fissureSmash', name: 'Trọng Chùy Liệt Địa', cooldown: 0.85, desc: 'Nện búa xé toạc vết nứt địa chấn phát sáng dài 13m cùng hai hàng răng đá sa thạch.' },
      { key: '2', type: 'meteorLeapSlam', name: 'Nhảy Búa Thiên Thạch', cooldown: 3.5, desc: 'Bật nhảy vọt 9m lên cao rồi giáng búa tạo hố nứt địa chấn hất văng 10 tảng đá lớn.' },
      { key: '3', type: 'sandstoneBastion', name: 'Thành Lũy Sa Thạch', cooldown: 5.5, desc: 'Dựng Bức Tường Pháo Đài Cự Thạch Đồng Cổ vòng cung rộng 9m khắc phù văn đất mẹ.' },
      { key: 'Q', type: 'quicksandFists', name: 'Vực Cát Lún Ốc Đảo', cooldown: 7.2, desc: 'Mở vực xoáy cát hổ phách rộng 10m phía trước triệu hồi 4 Bàn Tay Đá Khổng Lồ nghiền nát.' },
      { key: 'R', type: 'titanHammerDrop', name: 'Đất Mẹ Thái Cổ Cự Chùy', cooldown: 12.5, desc: 'Triệu hồi Thần Chùy Khổng Lồ 14m từ hư không bổ nát mặt đất tạo khe nứt vàng & mưa đá.' }
    ]
  }
};

export const CAPITAL_INFO = {
  viName: 'Thánh Đô Nguyên Tố',
  enName: 'Luminaria Sanctum',
  subtitle: 'Lãnh Địa Của Tộc Ánh Sáng • Trung Tâm Giao Thoa Ngũ Đại Vương Quốc'
};

export const ELEMENT_ORDER = ['kim', 'moc', 'thuy', 'hoa', 'tho'];

export const DARK_VILLAINS = [
  {
    id: 'serpent_lord',
    order: 1,
    icon: '🐍',
    name: 'Người – Rắn',
    title: 'Xà Vương Ác Mộng (Nightmare Naga)',
    power: 'Điều khiển ác mộng, bóng tối và linh lực rắn',
    colorName: 'Tím',
    color: '#a855f7',
    targetElementId: 'kim',
    targetKingdom: 'Vương Quốc Đá — Stonework Kingdom',
    art: './assets/villains/01_nguoi_ran.jpg',
    lore: 'Hóa thân của Ác Mộng và Bóng Tối, quấn thân rắn khổng lồ gieo rắc ảo ảnh lên các pháo đài đá quanh Đỉnh Đá Mẹ (Motherstone Peak).'
  },
  {
    id: 'bat_lord',
    order: 2,
    icon: '🦇',
    name: 'Người – Dơi',
    title: 'Huyết Dực Ma Vương (Crimson Bat Sovereign)',
    power: 'Điều khiển bóng đêm, ma lực và đôi cánh quỷ',
    colorName: 'Đen – Đỏ',
    color: '#e11d48',
    targetElementId: 'hoa',
    targetKingdom: 'Vương Quốc Hỏa — Ignis Caldera',
    art: './assets/villains/02_nguoi_doi.jpg',
    lore: 'Chúa tể Bóng Đêm dang đôi cánh quỷ dưới trăng máu, triệu hồi ma lực nuốt chửng ánh lửa tại cụm Ngũ Hỏa Sơn (Ignis Caldera).'
  },
  {
    id: 'scorpion_lord',
    order: 3,
    icon: '🦂',
    name: 'Người – Bọ Cạp',
    title: 'Độc Hạt Tôn Giả (Venomous Scorpion Lord)',
    power: 'Điều khiển độc tố và năng lượng độc',
    colorName: 'Xanh lá đậm',
    color: '#22c55e',
    targetElementId: 'moc',
    targetKingdom: 'Vương Quốc Thiên Nhiên — Naturalia Kingdom',
    art: './assets/villains/03_nguoi_bo_cap.jpg',
    lore: 'Kẻ gieo rắc kịch độc xanh thẫm hòng đầu độc rễ Cây Thế Giới (The World Tree) và phá hủy sự hòa hợp tại Naturalia Kingdom.'
  },
  {
    id: 'cat_lady',
    order: 4,
    icon: '🐈',
    name: 'Nữ Nhân – Mèo',
    title: 'Linh Miêu U Hồn (Phantom Cat Mistress)',
    power: 'Điều khiển linh hồn, triệu hồi linh miêu',
    colorName: 'Xám',
    color: '#94a3b8',
    targetElementId: 'thuy',
    targetKingdom: 'Vương Quốc Đại Dương — Oceana Kingdom',
    art: './assets/villains/04_nu_nhan_meo.jpg',
    lore: 'Nữ chủ nhân cõi linh hồn triệu hồi đàn linh miêu ma quái dưới ánh trăng bạc, phong tỏa sương mù quanh Đảo Cánh Cổng (Gate Isle).'
  },
  {
    id: 'beast_empress',
    order: 5,
    icon: '🐺',
    name: 'Nữ Nhân – Yêu Thú',
    title: 'Nữ Hoàng Yêu Thú (Feral Beast Empress)',
    power: 'Điều khiển các yêu thú và linh thú',
    colorName: 'Cam – Đen',
    color: '#f97316',
    targetElementId: 'tho',
    targetKingdom: 'Vương Quốc Thổ — Terrasand Oasis',
    art: './assets/villains/05_nu_nhan_yeu_thu.jpg',
    lore: 'Nữ vương hiệu triệu bầy sói hỏa ngục, hồ ly và báo đen công kích các tuyến thương đoàn và ốc đảo xanh của Terrasand Oasis.'
  },
  {
    id: 'supreme_overlord',
    order: 6,
    icon: '👑',
    name: 'Đại Phản Diện',
    title: 'Chúa Tể Hắc Ám Tối Thượng (Abyssal Chimera Overlord)',
    power: 'Kết hợp Bạch tuộc – Cá sấu – Sư tử',
    colorName: 'Đen',
    color: '#7c3aed',
    targetElementId: 'capital',
    targetKingdom: 'Thánh Đô Nguyên Tố — Luminaria Sanctum',
    art: './assets/villains/06_dai_phan_dien.jpg',
    lore: 'Trùm cuối thống lĩnh toàn bộ Thế Lực Hắc Ám, mang quyền năng hợp nhất của Xúc Tu Bạch Tuộc Vực Thẳm, Quái Thú Cá Sấu Hắc Ám và Sư Tử Vương Bóng Đêm, khao khát cướp đoạt 5 Viên Đá Thần và lật đổ Ngai Vàng Ánh Sáng.'
  }
];

export const SUB_ELEMENTS = {
  light: [
    { name: 'Ánh Sáng (Light)', color: '#fff3c4', desc: 'Chủ nhân Ngai Vàng tại Thánh Đô Nguyên Tố (Luminaria Sanctum) nhờ tài năng quản lý và giữ cân bằng muôn tộc.' },
    { name: 'Băng (Frost)', color: '#9be7ff', desc: 'Hệ phụ phe Thiện mang quyền năng hàn băng tinh khiết bảo vệ biên cương.' },
    { name: 'Lôi (Volt)', color: '#c084fc', desc: 'Hệ phụ phe Thiện tốc độ sấm sét, chuyên truy quét dị biến bóng tối.' },
    { name: 'Gió (Zephyr)', color: '#5eead4', desc: 'Hệ phụ phe Thiện tự do linh hoạt, đưa tin giữa các vương quốc và Thánh Đô.' }
  ],
  dark: [
    { name: 'Bóng Đêm (Shadow)', color: '#64748b', desc: 'Ẩn mình trong màn tối, xâm nhập lặng lẽ gieo rắc nghi kỵ giữa các bộ tộc.' },
    { name: 'Hắc Ám (Abyss)', color: '#dc2626', desc: 'Sức mạnh hủy diệt từ khe nứt vực sâu, khao khát nuốt chửng 5 Viên Đá Thần.' },
    { name: 'Ác Mộng (Nightmare)', color: '#a855f7', desc: 'Thao túng tâm trí và ảo ảnh khiến chiến binh lạc lối trong nỗi sợ hãi.' }
  ]
};

export const INTRO_ACTS = [
  {
    id: 'chaos',
    duration: 10.0,
    chapter: 'HỒI I • THỜI NGUYÊN THỦY',
    title: 'Đại Phản Diện & Ngũ Tướng Hắc Ám Trỗi Dậy',
    subtitle: 'Từ thuở nguyên thủy, Đại Phản Diện mang sức mạnh Bạch Tuộc – Cá Sấu – Sư Tử cùng 5 Tướng Hắc Ám (Người Rắn, Người Dơi, Người Bọ Cạp, Nữ Nhân Mèo, Nữ Nhân Yêu Thú) đã nhấn chìm thế gian trong ác mộng và bóng đêm.'
  },
  {
    id: 'stones',
    duration: 9.0,
    chapter: 'HỒI II • NGŨ HÀNH BẢO THẠCH',
    title: 'Năm Viên Đá Thần Giáng Lâm Hội Tụ',
    subtitle: 'Giữa tuyệt vọng vô tận, 5 Viên Đá Thần Ngũ Hành — Kim vàng, Mộc xanh lá, Thủy xanh dương, Hỏa đỏ và Thổ nâu — bừng sáng giáng xuống, lập nên pháp trận nguyên sơ.'
  },
  {
    id: 'clash',
    duration: 8.5,
    chapter: 'HỒI III • ĐẠI CHIẾN ĐẨY LÙI HẮC ÁM',
    title: 'Ngũ Hành Hợp Sức Xé Toạc Màn Đêm',
    subtitle: 'Năm luồng năng lượng tối thượng từ 5 Viên Đá Thần hợp nhất thành luồng sáng thiên hà, đánh vỡ lõi Nhật Thực Hắc Ám và đẩy lùi Bóng Đêm xuống khe nứt vực sâu!'
  },
  {
    id: 'scatter',
    duration: 13.5,
    chapter: 'HỒI IV • KHAI SINH NGŨ ĐẠI VƯƠNG QUỐC',
    title: 'Năm Viên Đá Bay Về Năm Miền Đất',
    subtitle: 'Hoàn tất sứ mệnh, 5 Viên Đá tỏa bay về 5 phương trời, hóa thành Stonework Kingdom (Đá), Naturalia Kingdom (Thiên Nhiên), Oceana Kingdom (Đại Dương), Ignis Caldera (Hỏa) và Terrasand Oasis (Thổ).'
  },
  {
    id: 'capital',
    duration: 9.5,
    chapter: 'HỒI V • THÁNH ĐÔ NGUYÊN TỐ — LUMINARIA SANCTUM',
    title: 'Ngai Vàng Hoàng Kim Của Tộc Ánh Sáng',
    subtitle: 'Tại tâm điểm giao thoa, Thánh Đô Nguyên Tố (Luminaria Sanctum) vươn lên huy hoàng. Tộc Ánh Sáng nắm giữ Ngai Vàng bằng tài năng quản lý anh minh, cùng Băng – Lôi – Gió che chở muôn tộc.'
  },
  {
    id: 'awakening',
    duration: 7.0,
    chapter: 'HỒI VI • ĐỊNH MỆNH THỨC TỈNH',
    title: 'Vết Nứt Hắc Ám Trở Lại — Chọn Nguyên Tố Của Bạn',
    subtitle: 'Hàng nghìn năm trôi qua, Hắc Ám lại rục rịch nơi chân trời. Năm Viên Đá Thần cộng hưởng gọi tên vị anh hùng bước vào Thánh Đô Nguyên Tố để bắt đầu cuộc phiêu lưu!'
  }
];

export const CAPITAL_NPCS = [
  {
    id: 'light_herald',
    name: 'Đại Sứ Quang Minh — Seraphiel',
    role: 'Tộc Ánh Sáng • Điện Ngai Vàng Luminaria Sanctum',
    color: 0xfff0c2,
    accent: 0xe6b84c,
    hairColor: '#fff5d6',
    eyeColor: '#f5b82e',
    pos: { x: 0, z: -24 },
    questTrigger: 'talk_herald',
    getDialogue: (hero) => [
      `Chào mừng ${hero.name}, Người Được Chọn của ${hero.element.name}! Hãy nhìn quanh Thánh Đô Nguyên Tố (Luminaria Sanctum) — qua 4 cây cầu đá bắc ngang Kênh Đào Hoàng Gia là các đại lộ thương mại, hội quán và khu dân cư của hàng vạn cư dân từ khắp 5 Vương Quốc.`,
      `Tộc Ánh Sáng chúng ta nắm giữ Ngai Vàng trên Hoàng Thành phía Bắc không phải bằng vũ lực, mà bằng tài năng quản lý giao thương, thuế khóa và giữ hòa bình giữa Stonework, Naturalia, Oceana, Ignis Caldera và Terrasand Oasis.`,
      `Gần đây trinh sát hệ Gió và Lôi báo về dị biến Hắc Ám! Hãy kiểm tra Đài 5 Viên Đá ở trung tâm, dạo qua các khu chợ giao thương rồi đánh thức Cổng hướng về ${hero.element.kingdom.name}!`
    ]
  },
  {
    id: 'east_guild_master',
    name: 'Hội Trưởng Thương Hội — Aurelius',
    role: 'Đại Lộ Thương Mại Đông • Sở Giao Dịch Ngũ Tộc',
    color: 0xf5c542,
    accent: 0x7a1c24,
    hairColor: '#d4c3a3',
    eyeColor: '#eab308',
    pos: { x: 70, z: 0 },
    getDialogue: () => [
      'Chào mừng đến Đại Lộ Thương Mại Đông! Mọi ngày có hàng trăm thuyền hàng cập Kênh Đào Hoàng Gia mang thảo mộc từ Naturalia Kingdom, ngọc trai từ Oceana Kingdom và gia vị từ Terrasand Oasis đổ về đây.',
      'Đi thẳng hết đại lộ về phía Đông là Cổng Naturalia Kingdom (Vương Quốc Thiên Nhiên). Cứ thoải mái dạo quanh các cửa hiệu và gian hàng nhé!'
    ]
  },
  {
    id: 'west_smith_master',
    name: 'Đại Sư Rèn Thạch Hỏa — Borin',
    role: 'Phố Cổ Giao Thương Tây • Xưởng Rèn Stonework & Ignis',
    color: 0xd96b27,
    accent: 0x2e2a25,
    hairColor: '#c9ccd4',
    eyeColor: '#f97316',
    pos: { x: -70, z: 0 },
    getDialogue: () => [
      'Phố Tây là nơi thợ đá của Stonework Kingdom hợp tác cùng thợ luyện lửa từ Ignis Caldera rèn ra những thanh Kiếm Đá, Đinh Ba và Búa Chiến tốt nhất thế gian!',
      'Đi tiếp về cuối đại lộ phía Tây là Cổng dẫn thẳng tới Stonework Kingdom và Đỉnh Đá Mẹ (Motherstone Peak).'
    ]
  },
  {
    id: 'south_caravan_chief',
    name: 'Thủ Lĩnh Thương Đoàn — Tariq',
    role: 'Khu Dân Cư & Cổng Nam • Terrasand Oasis',
    color: 0xc68346,
    accent: 0x0d9488,
    hairColor: '#3f2818',
    eyeColor: '#d97706',
    pos: { x: 0, z: 72 },
    getDialogue: () => [
      'Cổng Nam này là cửa ngõ đón hàng chục đoàn lữ hành mỗi ngày từ Terrasand Oasis (Vương Quốc Thổ) tiến vào Thánh Đô Nguyên Tố!',
      'Quanh các ốc đảo sa mạc quê tôi, người dân chăn nuôi và dệt lụa giao thương tấp nập. Đi thêm vài bước về phía Nam là Cổng Terrasand Oasis với hàng cọ xanh mát.'
    ]
  },
  {
    id: 'ocean_envoy',
    name: 'Sứ Giả San Hô — Nerina',
    role: 'Khu Bến Nước Đông Bắc • Oceana Kingdom (Hệ Thủy)',
    color: 0x38bdf8,
    accent: 0x164e63,
    hairColor: '#67e8f9',
    eyeColor: '#0284c7',
    pos: { x: 24, z: -14 },
    getDialogue: () => [
      'Muốn đến Oceana Kingdom (Vương Quốc Đại Dương), trước tiên bạn đi qua Cổng Thủy ngay cạnh đây để tới Đảo Cánh Cổng (Gate Isle) nằm giữa đại dương bao la.',
      'Trên đảo có mọc loại Trái Thần Kì — chỉ cần ăn vào là bạn có thể hô hấp, bơi lội và sinh hoạt tự do dưới đáy biển sâu cùng người thủy tộc!'
    ]
  },
  {
    id: 'wind_scout',
    name: 'Trinh Sát Phong Vệ — Kael',
    role: 'Hệ Phụ Gió • Băng • Lôi (Phe Thiện)',
    color: 0x2dd4bf,
    accent: 0x134e4a,
    hairColor: '#5eead4',
    eyeColor: '#14b8a6',
    pos: { x: -24, z: 14 },
    getDialogue: () => [
      'Nhấn giữ Shift để chạy nhanh hoặc nhấn F bật Lướt Nhanh Nguyên Tố để băng qua toàn bộ đô thị rộng lớn và 5 Vương Quốc nhé!',
      'Các chiến binh hệ phụ Băng, Lôi và Gió chúng tôi luôn tuần tra dọc tường thành để bảo vệ Thánh Đô khỏi Bóng Đêm và Ác Mộng.'
    ]
  }
];

export const KINGDOM_NPCS = {
  kim: [
    {
      id: 'kim_elder', name: 'Trưởng Lão Đá Cổ — Kaelen', role: 'Tộc Đá • Đỉnh Đá Mẹ (Stonework Kingdom)',
      color: 0xe6b84c, accent: 0x2c2822, hairColor: '#e5e7eb', eyeColor: '#f5b82e', pos: { x: 0, z: -48 },
      getDialogue: (hero) => [
        `Chào mừng ${hero.name} tới Vương Quốc Đá (Stonework Kingdom)! Ngọn núi sừng sững phía trước chính là Đỉnh Đá Mẹ (Motherstone Peak) — nơi Viên Đá Hệ Kim màu vàng hạ xuống từ thời nguyên thủy.`,
        'Người dân Tộc Đá chúng tôi có thể điều khiển đá tự nhiên để dựng thành lũy, cầu đá và nhà tầng chỉ trong nháy mắt. Nhưng gần đây 🐍 Người – Rắn đang gieo ác mộng quanh các mỏ quặng phía Tây!'
      ]
    },
    {
      id: 'kim_architect', name: 'Kiến Trúc Sư Thạch Tượng — Orin', role: 'Khu Thương Nghiệp & Xây Dựng Stonework',
      color: 0xd4af37, accent: 0x3f3a34, hairColor: '#cbd5e1', eyeColor: '#eab308', pos: { x: 115, z: 35 },
      getDialogue: () => [
        'Đây là Khu Thương Nghiệp Đá & Luyện Kim! Thương nhân từ Thánh Đô Nguyên Tố kéo tới đây mỗi ngày để mua đá cẩm thạch, quặng vàng và Kiếm Đá sắc bén.',
        'Nhờ năng lực khống chế đá của người dân, từng dãy phố đá và tháp chuông ở đây đều bền vững hàng nghìn năm không hề nứt vỡ!'
      ]
    },
    {
      id: 'kim_farmer', name: 'Nông Dân Cao Nguyên — Balthar', role: 'Làng Nông Nghiệp Ruộng Bậc Thang Núi Đá',
      color: 0xb5954b, accent: 0x4a3e2e, hairColor: '#d6d3d1', eyeColor: '#ca8a04', pos: { x: -160, z: 120 },
      getDialogue: () => [
        'Đừng tưởng núi đá hiểm trở thì không trồng trọt được nhé! Tộc Đá chúng tôi đẽo hẳn sườn núi thành hàng trăm thửa ruộng bậc thang lúa mì vàng và dựng cối xay gió bằng đá nguyên khối!',
        'Nhờ vậy lương thực ở Stonework Kingdom luôn dồi dào cho cả thợ mỏ lẫn quân đội canh giữ Đỉnh Đá Mẹ.'
      ]
    },
    {
      id: 'kim_miner', name: 'Đội Trưởng Khai Khoáng — Darek', role: 'Khu Khai Thác Quặng Vàng & Tinh Thể Kim',
      color: 0xf5c542, accent: 0x26221d, hairColor: '#9ca3af', eyeColor: '#f59e0b', pos: { x: -135, z: -140 },
      getDialogue: () => [
        'Khu mỏ này nằm sát mạch năng lượng của Đỉnh Đá Mẹ! Từng khối quặng vàng phát sáng đây sẽ được rèn thành những thanh Hoàng Kim Thạch Đao và Kim Thạch Vương Thần Kiếm.'
      ]
    }
  ],
  moc: [
    {
      id: 'moc_priestess', name: 'Đại Tư Tế Cây Thế Giới — Sylvara', role: 'Tộc Thiên Nhiên • Naturalia Kingdom',
      color: 0x2ecc71, accent: 0x164228, hairColor: '#a67b5b', eyeColor: '#22c55e', pos: { x: 0, z: -55 },
      getDialogue: (hero) => [
        `Thiên nhiên ban phước lành cho ${hero.name}! Ngươi đang đứng ngay dưới tán Cây Siêu Đại Thụ — Cây Thế Giới (The World Tree) của Naturalia Kingdom.`,
        'Người dân chúng tôi sống hòa hợp tuyệt đối với cỏ cây, thú rừng và dòng sông. Nhưng 🦂 Người – Bọ Cạp đang lén lút rải kịch độc xanh nơi rìa rừng sâu hòng làm héo úa Cây Thế Giới!'
      ]
    },
    {
      id: 'moc_farmer', name: 'Nông Dân Thảo Nguyên — Liora', role: 'Vùng Nông Nghiệp Đồng Bằng & Vườn Dược Liệu',
      color: 0x4ade80, accent: 0x2d4a26, hairColor: '#8d6e4e', eyeColor: '#16a34a', pos: { x: -165, z: 110 },
      getDialogue: () => [
        'Cánh đồng thảo nguyên rộng mênh mông này là vựa nông nghiệp lớn nhất ngũ quốc! Chúng tôi trồng lúa mạch, hoa chữa lành và thảo dược quý không cần chặt phá rừng.',
        'Mỗi mùa thu hoạch, hàng trăm cối xay gió quay rộn ràng và các đoàn xe chở lương thực đi thẳng qua Cổng về Thánh Đô Nguyên Tố.'
      ]
    },
    {
      id: 'moc_trader', name: 'Thương Nhân Thảo Mộc — Cedric', role: 'Chợ Thương Nghiệp Lá Ngọc Naturalia',
      color: 0x10b981, accent: 0x1e3a2f, hairColor: '#7c5c3e', eyeColor: '#34d399', pos: { x: 140, z: 45 },
      getDialogue: () => [
        'Khu thương nghiệp ở đây bán đủ loại mật hoa rừng, trượng gỗ cổ thụ, trà lá ngọc và thuốc giải độc chữa lành. Khách từ Vương Quốc Đá và Sa Mạc cực kỳ mê hàng của Naturalia!'
      ]
    },
    {
      id: 'moc_fisher', name: 'Ngư Dân Sông Ngọc — Rowan', role: 'Làng Chài Ven Suối Rừng Sâu',
      color: 0x34d399, accent: 0x154734, hairColor: '#6b4c35', eyeColor: '#10b981', pos: { x: 170, z: -135 },
      getDialogue: () => [
        'Dòng sông chảy từ rễ Cây Thế Giới trong vắt đầy cá ngọc! Làng chài chúng tôi chỉ đánh bắt vừa đủ và thả giống lại để giữ cân bằng tự nhiên.'
      ]
    }
  ],
  thuy: [
    {
      id: 'thuy_fruit_keeper', name: 'Người Giữ Trái Thần Kì — Coralie', role: 'Đảo Cánh Cổng (Gate Isle) • Oceana Kingdom',
      color: 0x38bdf8, accent: 0x0e4166, hairColor: '#67e8f9', eyeColor: '#0ea5e9', pos: { x: 0, z: -26 },
      getDialogue: (hero) => [
        `Chào mừng ${hero.name} đặt chân lên Đảo Cánh Cổng (Gate Isle) giữa đại dương bao la!`,
        'Ngay cạnh tôi là Cây Trái Thần Kì phát sáng xanh ngọc. Hãy lại gần cây nhấn phím E để ăn Trái Thần Kì — sau đó bạn có thể tự do đi xuống & thở dưới đáy biển để khám phá Hải Đô San Hô khổng lồ của Vương Quốc Đại Dương!'
      ]
    },
    {
      id: 'thuy_fisher', name: 'Lão Ngư Dân Biển Khơi — Maris', role: 'Làng Ngư Nghiệp Bến Thuyền Đảo Cổng',
      color: 0x0ea5e9, accent: 0x164e63, hairColor: '#bae6fd', eyeColor: '#0284c7', pos: { x: 75, z: 42 },
      getDialogue: () => [
        'Bến cảng ngư nghiệp này có hàng chục thuyền buồm đánh bắt cá biển sâu và thu hoạch tảo phát sáng! Cá biển Oceana tươi ngọt nức tiếng khắp Thánh Đô Nguyên Tố.',
        'Gần đây sương mù xám lạnh và những bóng 🐈 Linh Miêu của Nữ Nhân – Mèo hay xuất hiện ngoài khơi lúc hoàng hôn, ngư dân chúng tôi lo lắng lắm!'
      ]
    },
    {
      id: 'thuy_underwater_lord', name: 'Tổng Quản Hải Đô — Thalassa', role: 'Thành Phố Dưới Đáy Biển • Oceana Abyssal',
      color: 0x2998ff, accent: 0x0b2545, hairColor: '#38bdf8', eyeColor: '#7dd3fc', pos: { x: 0, z: -230 },
      getDialogue: () => [
        'Tuyệt vời! Hiệu lực của Trái Thần Kì đã giúp bạn bước xuống tận Hải Đô Dưới Đáy Biển của Vương Quốc Đại Dương!',
        'Xung quanh bạn là các trang trại nuôi ngọc trai khổng lồ, vườn tảo biển, khu chợ thương nghiệp san hô và cung điện thủy tộc — tất cả đều vận hành nhịp nhàng giữa làn nước xanh thẳm!'
      ]
    },
    {
      id: 'thuy_pearl_merchant', name: 'Thương Nhân Ngọc Trai — Sirena', role: 'Chợ Thương Nghiệp Hải Sản & Ngọc Trai',
      color: 0x7dd3fc, accent: 0x1e3a5f, hairColor: '#a5f3fc', eyeColor: '#38bdf8', pos: { x: -80, z: -200 },
      getDialogue: () => [
        'Ngọc trai biển sâu và san hô phát sáng ở chợ dưới nước này được chuyển lên Đảo Cánh Cổng rồi đưa thẳng qua Cổng Nguyên Tố vào chợ lớn Thánh Đô!'
      ]
    }
  ],
  hoa: [
    {
      id: 'hoa_commander', name: 'Hỏa Soái Ngũ Sơn — Ignatius', role: 'Tộc Hỏa • Ngũ Hỏa Sơn (Ignis Caldera)',
      color: 0xff4733, accent: 0x2b0e0b, hairColor: '#991b1b', eyeColor: '#ff6a1a', pos: { x: 0, z: -52 },
      getDialogue: (hero) => [
        `Chào mừng chiến binh ${hero.name} tới Vương Quốc Hỏa — Ignis Caldera! Trước mắt ngươi là cụm 5 ngọn núi lửa vây quanh 1 ngọn trung tâm phun trào bất diệt.`,
        'Người dân chúng tôi sinh ra đã có khả năng điều khiển ngọn lửa để rèn đúc, sưởi ấm và bảo vệ vương quốc. Hãy cảnh giác với 🦇 Người – Dơi đang ẩn nấp trên bầu trời đêm vùng núi lửa!'
      ]
    },
    {
      id: 'hoa_blacksmith', name: 'Đại Thợ Rèn Dung Nham — Vulcan', role: 'Khu Thương Nghiệp & Xưởng Rèn Cung Thần',
      color: 0xf97316, accent: 0x26120e, hairColor: '#b91c1c', eyeColor: '#fb923c', pos: { x: 135, z: 50 },
      getDialogue: () => [
        'Chợ thương nghiệp và đại công xưởng lửa này rèn ra những cây Cung Thần, giáp hắc diện thạch và đá nhiệt năng xuất khẩu đi khắp 5 vương quốc!',
        'Chúng tôi dẫn thẳng dòng dung nham vào lò luyện kim để tạo nên hợp kim nhẹ mà cứng gấp mười lần thép thường.'
      ]
    },
    {
      id: 'hoa_farmer', name: 'Nông Dân Đất Đỏ — Pyra', role: 'Vùng Nông Nghiệp Đất Bazan Màu Mỡ',
      color: 0xea580c, accent: 0x3b1812, hairColor: '#dc2626', eyeColor: '#f59e0b', pos: { x: -160, z: 120 },
      getDialogue: () => [
        'Tro núi lửa cổ đại biến đất bazan dưới chân Ngũ Hỏa Sơn thành vùng nông nghiệp màu mỡ kỳ diệu! Nho đỏ, ớt lửa và ngũ cốc địa nhiệt ở đây nuôi sống toàn bộ vương quốc.'
      ]
    },
    {
      id: 'hoa_trader', name: 'Thương Gia Than Hồng — Cinder', role: 'Bến Xe Thương Đoàn Hỏa Sơn',
      color: 0xef4444, accent: 0x1f0d0b, hairColor: '#7f1d1d', eyeColor: '#f97316', pos: { x: -120, z: -130 },
      getDialogue: () => [
        'Mỗi ngày các thương đoàn từ Vương Quốc Thổ và Thánh Đô đều lên đây đổi nước ốc đảo, vải vóc lấy pha lê nhiệt năng và vũ khí rèn lửa!'
      ]
    }
  ],
  tho: [
    {
      id: 'tho_chieftain', name: 'Tộc Trưởng Đất Mẹ — Zarif', role: 'Tộc Thổ • Đại Ốc Đảo Hoàng Kim (Terrasand Oasis)',
      color: 0xc68346, accent: 0x0d9488, hairColor: '#3f2818', eyeColor: '#d97706', pos: { x: 0, z: -48 },
      getDialogue: (hero) => [
        `Bình an của Đất Mẹ ở cùng ${hero.name}! Chào mừng tới Vương Quốc Thổ — Terrasand Oasis.`,
        'Tuy sống giữa sa mạc bao la nhưng nhờ các ốc đảo trù phú, người dân chúng tôi chăn nuôi đàn gia súc đông đúc, trồng chà là và mở mạng lưới giao thương lớn nhất lục địa. Nhưng 🐺 Nữ Nhân – Yêu Thú đang xua bầy quái thú lửa tập kích các ốc đảo ngoài rìa!'
      ]
    },
    {
      id: 'tho_herder', name: 'Người Chăn Nuôi Sa Mạc — Farid', role: 'Trang Trại Chăn Nuôi & Nông Nghiệp Ốc Đảo',
      color: 0xd99b52, accent: 0x115e59, hairColor: '#452b17', eyeColor: '#b45309', pos: { x: -165, z: 95 },
      getDialogue: () => [
        'Nhìn đàn gia súc béo tốt và những ruộng chà là, lúa mạch xanh rì quanh hồ ốc đảo kìa! Chúng tôi đào kênh dẫn nước ngầm từ hồ ra tưới mát cả vùng nông nghiệp rộng lớn.',
        'Sữa, len và thịt khô của Terrasand Oasis nuôi sống các đoàn thương nhân băng qua sa mạc hàng tháng trời!'
      ]
    },
    {
      id: 'tho_bazaar_king', name: 'Chủ Chợ Thương Đoàn — Yasmin', role: 'Đại Chợ Thương Nghiệp Ốc Đảo Hoàng Kim',
      color: 0x14b8a6, accent: 0x5c3718, hairColor: '#2e1b0e', eyeColor: '#f59e0b', pos: { x: 145, z: 55 },
      getDialogue: () => [
        'Chào mừng đến Đại Chợ Ốc Đảo! Lụa cát vàng, thảm dệt ngọc lam, gốm đất nung, gia vị quý và những cây Búa Chiến Đất Mẹ đều hội tụ tại đây để giao thương thẳng với Thánh Đô Nguyên Tố!'
      ]
    },
    {
      id: 'tho_fisher', name: 'Người Đánh Cá Hồ Ốc Đảo — Nadir', role: 'Bến Hồ Nước Ngọt & Chợ Thủy Sản Sa Mạc',
      color: 0x2dd4bf, accent: 0x4a2c12, hairColor: '#3b2414', eyeColor: '#0d9488', pos: { x: 140, z: -145 },
      getDialogue: () => [
        'Hồ ốc đảo sâu tận mạch nước ngầm nên có rất nhiều cá vàng sa mạc quý hiếm! Ngư nghiệp ốc đảo tuy nhỏ nhưng mang lại nguồn thực phẩm tươi quý giá giữa biển cát.'
      ]
    }
  ]
};
