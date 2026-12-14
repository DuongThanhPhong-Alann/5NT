(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Ig={kim:{id:"kim",name:"Hệ Kim",englishName:"Metal",title:"Kiếm Sĩ Vương Quốc Đá",defaultName:"Lâm Thạch",altDefaultName:"Bạch Kim Anh",primaryGender:"Nam",altGender:"Nữ",color:"#f5c542",colorHex:16106818,secondaryColor:"#fff1b8",accentDark:"#23201b",hairColor:"#e4e8f0",eyeColor:"#f0b429",skinTone:"#fce1cc",stoneColorName:"Vàng Kim",stoneName:"Kim Thạch Bảo Ngọc (Aurelia Stone)",stoneIndex:0,altLineupIndex:0,weaponType:"Kiếm Đá Sắc Bén",weaponClass:"sword",weaponSummary:"Thanh kiếm sắc bén mang sức mạnh của đá cổ và kim loại vàng, chém nát giáp Hắc Ám.",weapons:[{tier:1,name:"Bazan Sơn Kiếm",rarity:"Khởi đầu",desc:"Thanh kiếm rèn từ đá bazan vùng núi Vương Quốc Đá."},{tier:2,name:"Hoàng Kim Thạch Đao",rarity:"Tinh luyện",desc:"Lưỡi cong tinh gọn khảm mảnh tinh thể vàng sắc bén."},{tier:3,name:"Cự Thạch Đại Kiếm",rarity:"Sử thi",desc:"Đại kiếm hắc diện thạch viền vàng nặng ký và kiên cố."},{tier:4,name:"Đỉnh Đá Mẹ Phá Không Kiếm",rarity:"Truyền thuyết",desc:"Lưỡi đá phân mảnh liên kết bằng mạch kim quang lơ lửng."},{tier:5,name:"Kim Thạch Vương Thần Kiếm",rarity:"Thần Khí",desc:"Thần kiếm khảm trực tiếp Đá Hệ Kim Vàng, triệu hồi mưa đá kim."}],kingdom:{name:"Vương Quốc Đá — Stonework Kingdom",shortName:"Vương Quốc Đá",enName:"Stonework Kingdom",direction:"Phương Bắc",landmark:"Đỉnh Đá Mẹ (Motherstone Peak)",desc:"Stonework Kingdom tọa lạc giữa dãy núi đá hiểm trở, nơi cư dân mang năng lực điều khiển đá kiến tạo nên những pháo đài kỳ vĩ xung quanh Đỉnh Đá Mẹ bí ẩn."},fashionStyle:"Giáp phiến đá chạm khắc hình học, viền kim loại vàng bóng, áo cổ đứng đen-trắng sắc gọn.",primaryArt:"./assets/characters/01_he_kim_nam_kiem_si.jpg",turnaroundArt:"./assets/turnarounds/01_kim_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_01_kim.png",weaponSheet:"./assets/weapons/01_bo_5_kiem_he_kim.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/01_kiem_kim_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_01_kim.png",skillsSheetArt:"./assets/skills/skills_01_kim.png",stoneLore:"Viên đá Hệ Kim màu vàng kết tinh từ tinh hoa Đỉnh Đá Mẹ (Motherstone Peak), sở hữu các giác cắt sắc như lưỡi kiếm và khả năng ngưng tụ giáp đá vàng tức thì.",stats:{attack:92,defense:80,support:60,agility:84},skills:[{key:"1",type:"crossSlash",name:"Hoàng Kim Thập Tự Trảm",cooldown:.65,desc:"Vung Kiếm Đá chém 2 đường sáng chữ X vàng – hắc diện thạch xé gió lao tới."},{key:"2",type:"blinkDash",name:"Thuấn Bộ Kiếm Ảnh",cooldown:2.8,desc:"Lướt biến ảnh 10m về phía trước, để lại 3 tàn ảnh kiếm quang vàng chém cắt dọc đường."},{key:"3",type:"flyingSwords",name:"Thạch Kiếm Luân Hồi",cooldown:4.6,desc:"Triệu hồi 6 phi kiếm đá-vàng xếp cánh quạt sau lưng rồi phóng liên thanh xuyên phá phía trước."},{key:"Q",type:"colossalCleave",name:"Cự Thạch Trảm Thiên",cooldown:6.8,desc:"Ngưng tụ Cự Kiếm Đá 8m bổ thẳng từ trên cao xuống xé toạc khe kim quang dài 12m."},{key:"R",type:"motherstoneJudgment",name:"Đỉnh Đá Mẹ Phán Quyết",cooldown:11.5,desc:"Mở thiên ấn vàng giáng Thần Kiếm Đỉnh Đá Mẹ khổng lồ 16m kèm 12 trụ tinh thể bùng nổ."}]},moc:{id:"moc",name:"Hệ Mộc",englishName:"Wood / Nature",title:"Pháp Sư Vương Quốc Thiên Nhiên",defaultName:"Diệp Linh",altDefaultName:"Mộc Thanh Phong",primaryGender:"Nữ",altGender:"Nam",color:"#2ecc71",colorHex:3066993,secondaryColor:"#b9ffd6",accentDark:"#10261a",hairColor:"#9c6e44",eyeColor:"#22c55e",skinTone:"#fde5d2",stoneColorName:"Xanh Lá Ngọc",stoneName:"Lục Bảo Sinh Mệnh Thạch (Sylvan Gem)",stoneIndex:1,altLineupIndex:1,weaponType:"Trượng Phép Thiên Nhiên",weaponClass:"staff",weaponSummary:"Trượng phép thuật mang sức mạnh thiên nhiên chữa lành, thanh tẩy Hắc Ám và hỗ trợ đồng đội.",weapons:[{tier:1,name:"Chồi Non Khởi Nguyên Trượng",rarity:"Khởi đầu",desc:"Thân gỗ non quấn dây leo mang mầm sáng đầu tiên."},{tier:2,name:"Bạch Liên Thảo Nguyên Trượng",rarity:"Tinh luyện",desc:"Đỉnh hoa sen pha lê tỏa hào quang hồi phục nhẹ nhàng."},{tier:3,name:"Lồng Đèn Tinh Linh Rừng Sâu",rarity:"Sử thi",desc:"Cành cổ thụ treo đèn đom đóm soi sáng màn đêm."},{tier:4,name:"Cổ Rễ Ngọc Lục Bảo Trượng",rarity:"Truyền thuyết",desc:"Rễ cổ thụ ôm cầu năng lượng xanh cùng cánh lá xoay quanh."},{tier:5,name:"Thế Giới Thụ Thánh Trượng",rarity:"Thần Khí",desc:"Chế tác từ nhánh Cây Thế Giới, khảm Đá Hệ Mộc xanh lá thanh tẩy Hắc Ám."}],kingdom:{name:"Vương Quốc Thiên Nhiên — Naturalia Kingdom",shortName:"Vương Quốc Thiên Nhiên",enName:"Naturalia Kingdom",direction:"Phương Đông",landmark:"Cây Siêu Đại Thụ — The World Tree",desc:"Naturalia Kingdom trải dài qua thảo nguyên, đồng bằng và rừng rậm nguyên sinh dưới tán Cây Thế Giới (World Tree) vĩ đại — nơi con người hòa hợp tuyệt đối với thiên nhiên."},fashionStyle:"Lụa xếp tầng dáng lá và cánh hoa màu lục bảo – trắng kem, dây leo sống thêu chỉ vàng thanh thoát.",primaryArt:"./assets/characters/02_he_moc_nu_phap_su.jpg",turnaroundArt:"./assets/turnarounds/02_moc_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_02_moc.png",weaponSheet:"./assets/weapons/02_bo_5_truong_he_moc.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/02_truong_moc_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_02_moc.png",skillsSheetArt:"./assets/skills/skills_02_moc.png",stoneLore:"Viên đá Hệ Mộc màu xanh lá trong suốt như ngọc lục bảo, nuôi dưỡng dòng chảy sự sống bất tận từ Cây Thế Giới và xua tan ô uế của Ác Mộng.",stats:{attack:72,defense:74,support:98,agility:80},skills:[{key:"1",type:"bloomSeed",name:"Hạt Giống Nở Rộ",cooldown:.75,desc:"Phóng hạt sáng vòng cung chạm đất nở bung khóm hoa gai lục bảo tỏa phấn chữa lành."},{key:"2",type:"thornWall",name:"Tường Gai Trường Sinh",cooldown:3.4,desc:"Dựng hàng rào dây leo sống & hoa gai 3D rộng 8m uốn lượn chặn ngang trước mặt."},{key:"3",type:"healingSanctuary",name:"Suối Nguồn Thanh Tẩy",cooldown:5.5,desc:"Tạo Vòm Thánh Đường Hoa Sen cùng suối phấn hoa vàng-lục hồi phục và thanh tẩy Hắc Ám."},{key:"Q",type:"ancientRoots",name:"Cánh Đồng Rễ Cổ Thụ",cooldown:7,desc:"Phóng 6 nhánh rễ đại thụ 3D bò lan 14m, trồi tua dây leo xoắn trói chặt kẻ địch."},{key:"R",type:"worldTreeGenesis",name:"Cây Thế Giới Khởi Nguyên",cooldown:12,desc:"Dựng Cây Thế Giới cao 15m bộ rễ tỏa sáng rộng 14m rải mưa lá lục bảo và 18 linh điệp."}]},thuy:{id:"thuy",name:"Hệ Thủy",englishName:"Water / Ocean",title:"Chiến Binh Vương Quốc Đại Dương",defaultName:"Hải Lam",altDefaultName:"Thủy Minh Triều",primaryGender:"Nữ",altGender:"Nam",color:"#2998ff",colorHex:2726143,secondaryColor:"#b5e8ff",accentDark:"#0d1e33",hairColor:"#5ec8e8",eyeColor:"#1d8ff2",skinTone:"#fce4d6",stoneColorName:"Xanh Dương Sapphire",stoneName:"Thương Hải Huyền Châu (Abyssal Pearl)",stoneIndex:2,altLineupIndex:2,weaponType:"Đinh Ba Đại Dương",weaponClass:"trident",weaponSummary:"Đinh ba mang sức mạnh của nước thao túng đại dương, sông ngòi và tạo sóng thủy triều.",weapons:[{tier:1,name:"San Hô Ngọc Trai Kích",rarity:"Khởi đầu",desc:"Đinh ba thanh mảnh bọc san hô hồng và hạt ngọc biển."},{tier:2,name:"Lãng Triều Thanh Long Đinh Ba",rarity:"Tinh luyện",desc:"Lưỡi uốn hình ngọn sóng kết hợp cánh vây thép xanh."},{tier:3,name:"Vỏ Ốc Biển Sâu Đinh Ba",rarity:"Sử thi",desc:"Khảm vỏ ốc xà cừ phát sáng ánh biển sâu huyền bí."},{tier:4,name:"Thủy Môn Hoàng Gia Đinh Ba",rarity:"Truyền thuyết",desc:"Quấn quanh bởi dòng nước tinh khiết từ Cánh Cổng Đại Dương."},{tier:5,name:"Hải Vương Leviathan Thần Đinh Ba",rarity:"Thần Khí",desc:"Khảm Đá Hệ Thủy xanh dương, hiệu triệu đại dương và cơn sóng thần."}],kingdom:{name:"Vương Quốc Đại Dương — Oceana Kingdom",shortName:"Vương Quốc Đại Dương",enName:"Oceana Kingdom",direction:"Phương Tây",landmark:"Đảo Cánh Cổng (Gate Isle) & Hải Đô Biển Sâu",desc:"Oceana Kingdom ẩn mình dưới lòng đại dương bao la; du khách đặt chân lên Hòn Đảo Cánh Cổng (Gate Isle), ăn Trái Thần Kì để hô hấp và sinh hoạt tự do dưới đáy biển."},fashionStyle:"Giáp vảy ánh xà cừ xanh sapphire – trắng ngọc trai, dải lụa vây cá mềm mại điểm san hô biển.",primaryArt:"./assets/characters/03_he_thuy_nu_chien_binh.jpg",turnaroundArt:"./assets/turnarounds/03_thuy_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_03_thuy.png",weaponSheet:"./assets/weapons/03_bo_5_dinh_ba_he_thuy.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/03_dinh_ba_thuy_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_03_thuy.png",skillsSheetArt:"./assets/skills/skills_03_thuy.png",stoneLore:"Viên đá Hệ Thủy màu xanh dương giọt lệ chứa xoáy đại dương thu nhỏ bên trong, ban quyền năng điều khiển sông ngòi và đại dương vô tận.",stats:{attack:86,defense:78,support:84,agility:90},skills:[{key:"1",type:"tripleHydroLance",name:"Đinh Ba Liên Hoàn Thích",cooldown:.7,desc:"Phóng liên hoàn 3 mũi thương nước xoắn ốc nối tiếp tốc độ cao xuyên thẳng phía trước."},{key:"2",type:"tidalSurf",name:"Lướt Sóng Bạch Triều",cooldown:2.9,desc:"Cưỡi ngọn sóng đại dương 3D cuộn bọt trắng lướt trượt 11m về phía trước."},{key:"3",type:"twinWaterDragons",name:"Thủy Long Song Quyển",cooldown:5,desc:"Triệu hồi 2 con Rồng Nước 3D sapphire quấn xoắn ốc lao thẳng 16m càn quét địch."},{key:"Q",type:"geyserPlunge",name:"Thủy Trụ Phóng Không",cooldown:6.5,desc:"Bắn vòi rồng nước đẩy nhân vật bay vút lên cao 7m rồi lao xuống kích nổ sóng xoáy."},{key:"R",type:"leviathanTsunami",name:"Sóng Thần Leviathan",cooldown:11.5,desc:"Dựng Bức Tường Sóng Thần cao 9m rộng 20m cuộn trào cùng Thủy Long Leviathan chồm lên."}]},hoa:{id:"hoa",name:"Hệ Hỏa",englishName:"Fire / Flame",title:"Cung Thủ Vương Quốc Hỏa",defaultName:"Viêm Phong",altDefaultName:"Hồng Liệt Diễm",primaryGender:"Nam",altGender:"Nữ",color:"#ff4733",colorHex:16729907,secondaryColor:"#ffd280",accentDark:"#2b0e0b",hairColor:"#8c1d18",eyeColor:"#ff6a1a",skinTone:"#f8d8c0",stoneColorName:"Đỏ Hồng Ngọc",stoneName:"Thái Dương Viêm Tinh (Ignis Core)",stoneIndex:3,altLineupIndex:3,weaponType:"Cung Thần Ngọn Lửa",weaponClass:"bow",weaponSummary:"Cung thần mang sức mạnh của ngọn lửa vĩ đại, bắn ra những mũi tên mặt trời thiêu rụi bóng đêm.",weapons:[{tier:1,name:"Tro Tàn Thợ Săn Cung",rarity:"Khởi đầu",desc:"Cung gỗ cháy tôi lửa khắc hoa văn than hồng nhẹ."},{tier:2,name:"Hắc Diện Thạch Chiến Cung",rarity:"Tinh luyện",desc:"Cánh cung đá núi lửa sắc cạnh kéo dây lửa rực sáng."},{tier:3,name:"Dung Nham Địa Mạch Cung",rarity:"Sử thi",desc:"Thân cung nứt rãnh dung nham chảy cuộn nóng rực."},{tier:4,name:"Xích Phượng Hoàng Vũ Cung",rarity:"Truyền thuyết",desc:"Tạo hình đôi cánh phượng hoàng lửa rực rỡ uy nghi."},{tier:5,name:"Ngũ Hỏa Sơn Thái Dương Thần Cung",rarity:"Thần Khí",desc:"Khảm Đá Hệ Hỏa đỏ rực, giương dây lửa mặt trời thiêu đốt Hắc Ám."}],kingdom:{name:"Vương Quốc Hỏa — Ignis Caldera",shortName:"Vương Quốc Hỏa",enName:"Ignis Caldera",direction:"Phương Nam",landmark:"Ngũ Hỏa Sơn (Five Volcanoes Ring)",desc:"Ignis Caldera nằm dưới chân cụm năm ngọn núi lửa vây quanh một ngọn núi lửa trung tâm hùng vĩ; cư dân mang dòng máu điều khiển ngọn lửa bất khuất."},fashionStyle:"Giáp hắc diện thạch bất đối xứng màu đỏ thẫm – than đen – vàng nóng chảy, áo choàng viền tàn lửa.",primaryArt:"./assets/characters/04_he_hoa_nam_cung_thu.jpg",turnaroundArt:"./assets/turnarounds/04_hoa_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_04_hoa.png",weaponSheet:"./assets/weapons/04_bo_5_cung_he_hoa.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/04_cung_hoa_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_04_hoa.png",skillsSheetArt:"./assets/skills/skills_04_hoa.png",stoneLore:"Viên đá Hệ Hỏa màu đỏ núi lửa rạn mạch dung nham, lưu giữ trái tim ngọn lửa nguyên thủy từ trung tâm Ngũ Hỏa Sơn (Ignis Caldera).",stats:{attack:98,defense:68,support:62,agility:92},skills:[{key:"1",type:"solarSpiralShot",name:"Thái Dương Xuyên Tâm Tiễn",cooldown:.65,desc:"Bắn mũi tên lửa mặt trời xoáy tia nắng siêu thanh kèm các vòng sốc nhiệt giữa không trung."},{key:"2",type:"phoenixBackflip",name:"Phượng Vũ Hậu Nhảy",cooldown:3,desc:"Nhào lộn bật lùi 7m né đòn đồng thời rải 3 quả cầu dung nham nổ cháy rực phía trước."},{key:"3",type:"solarRailbeam",name:"Tia Nắng Xuyên Không",cooldown:5.2,desc:"Giương cung phóng chùm tia Phượng Hoàng mặt trời dài 32m quấn dải lửa kép xuyên phá."},{key:"Q",type:"phoenixSwoop",name:"Hỏa Phượng Hoàng Giáng Thế",cooldown:7,desc:"Triệu hồi Chim Phượng Hoàng Lửa 3D vỗ cánh khổng lồ bay sà 22m thiêu rụi mặt đất."},{key:"R",type:"fiveVolcanoes",name:"Ngũ Hỏa Sơn Phun Trào",cooldown:12,desc:"Dựng 5 ngọn núi lửa vây quanh 1 núi trung tâm bắn 18 quả bom dung nham parabol rực trời."}]},tho:{id:"tho",name:"Hệ Thổ",englishName:"Earth / Terra",title:"Đấu Sĩ Vương Quốc Thổ",defaultName:"Sơn Cương",altDefaultName:"Sa Mạc Lan",primaryGender:"Nam",altGender:"Nữ",color:"#c68346",colorHex:13009734,secondaryColor:"#f5d29d",accentDark:"#261a10",hairColor:"#3b2517",eyeColor:"#c47b2b",skinTone:"#d9a47a",stoneColorName:"Nâu Đất Hổ Phách",stoneName:"Đại Địa Mẫu Thạch (Terra Heart)",stoneIndex:4,altLineupIndex:4,weaponType:"Búa Chiến Đất Mẹ",weaponClass:"hammer",weaponSummary:"Cây búa mang sức mạnh của đất mẹ bền bỉ vững chắc, giáng chấn động nghiền nát thế lực tà ác.",weapons:[{tier:1,name:"Sa Thạch Du Mục Chùy",rarity:"Khởi đầu",desc:"Búa đá sa thạch buộc dây da bền chắc của người du mục."},{tier:2,name:"Ốc Đảo Thanh Đồng Chiến Búa",rarity:"Tinh luyện",desc:"Đầu búa đồng cổ khảm ngọc lam ốc đảo sắc nét."},{tier:3,name:"Hẻm Núi Cổ Văn Đại Búa",rarity:"Sử thi",desc:"Khối đá hẻm núi khắc cổ văn nứt sáng ánh địa chấn."},{tier:4,name:"Địa Chấn Hắc Thiết Búa",rarity:"Truyền thuyết",desc:"Lõi tinh thể nâu hổ phách rực sáng giữa khung sắt rèn."},{tier:5,name:"Đất Mẹ Thái Cổ Thần Chùy",rarity:"Thần Khí",desc:"Khảm Đá Hệ Thổ màu nâu, triệu hồi địa chấn và khiên đất mẹ bất hoại."}],kingdom:{name:"Vương Quốc Thổ — Terrasand Oasis",shortName:"Vương Quốc Thổ",enName:"Terrasand Oasis",direction:"Tây Nam",landmark:"Chuỗi Ốc Đảo Hoàng Kim (Golden Oases)",desc:"Terrasand Oasis trải dài giữa sa mạc mênh mông nhưng quây quần quanh các ốc đảo trù phú, nơi người dân chăn nuôi, giao thương nhộn nhịp và tôn thờ Đất Mẹ."},fashionStyle:"Trang phục du mục sa mạc nâu đất – vàng cát phối giáp đồng cổ và khăn thắt lưng xanh ngọc ốc đảo.",primaryArt:"./assets/characters/05_he_tho_nam_dau_si.jpg",turnaroundArt:"./assets/turnarounds/05_tho_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_05_tho.png",weaponSheet:"./assets/weapons/05_bo_5_bua_he_tho.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/05_bua_tho_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_05_tho.png",skillsSheetArt:"./assets/skills/skills_05_tho.png",stoneLore:"Viên đá Hệ Thổ màu nâu vững chãi khắc phù văn địa mạch, kết nối nhịp đập bền bỉ bất khuất của Đất Mẹ vùng Terrasand Oasis.",stats:{attack:88,defense:98,support:76,agility:68},skills:[{key:"1",type:"fissureSmash",name:"Trọng Chùy Liệt Địa",cooldown:.85,desc:"Nện búa xé toạc vết nứt địa chấn phát sáng dài 13m cùng hai hàng răng đá sa thạch."},{key:"2",type:"meteorLeapSlam",name:"Nhảy Búa Thiên Thạch",cooldown:3.5,desc:"Bật nhảy vọt 9m lên cao rồi giáng búa tạo hố nứt địa chấn hất văng 10 tảng đá lớn."},{key:"3",type:"sandstoneBastion",name:"Thành Lũy Sa Thạch",cooldown:5.5,desc:"Dựng Bức Tường Pháo Đài Cự Thạch Đồng Cổ vòng cung rộng 9m khắc phù văn đất mẹ."},{key:"Q",type:"quicksandFists",name:"Vực Cát Lún Ốc Đảo",cooldown:7.2,desc:"Mở vực xoáy cát hổ phách rộng 10m phía trước triệu hồi 4 Bàn Tay Đá Khổng Lồ nghiền nát."},{key:"R",type:"titanHammerDrop",name:"Đất Mẹ Thái Cổ Cự Chùy",cooldown:12.5,desc:"Triệu hồi Thần Chùy Khổng Lồ 14m từ hư không bổ nát mặt đất tạo khe nứt vàng & mưa đá."}]}},Lg=["kim","moc","thuy","hoa","tho"],Ng=[{id:"serpent_lord",order:1,icon:"🐍",name:"Người – Rắn",title:"Xà Vương Ác Mộng (Nightmare Naga)",power:"Điều khiển ác mộng, bóng tối và linh lực rắn",colorName:"Tím",color:"#a855f7",targetElementId:"kim",targetKingdom:"Vương Quốc Đá — Stonework Kingdom",art:"./assets/villains/01_nguoi_ran.jpg",lore:"Hóa thân của Ác Mộng và Bóng Tối, quấn thân rắn khổng lồ gieo rắc ảo ảnh lên các pháo đài đá quanh Đỉnh Đá Mẹ (Motherstone Peak)."},{id:"bat_lord",order:2,icon:"🦇",name:"Người – Dơi",title:"Huyết Dực Ma Vương (Crimson Bat Sovereign)",power:"Điều khiển bóng đêm, ma lực và đôi cánh quỷ",colorName:"Đen – Đỏ",color:"#e11d48",targetElementId:"hoa",targetKingdom:"Vương Quốc Hỏa — Ignis Caldera",art:"./assets/villains/02_nguoi_doi.jpg",lore:"Chúa tể Bóng Đêm dang đôi cánh quỷ dưới trăng máu, triệu hồi ma lực nuốt chửng ánh lửa tại cụm Ngũ Hỏa Sơn (Ignis Caldera)."},{id:"scorpion_lord",order:3,icon:"🦂",name:"Người – Bọ Cạp",title:"Độc Hạt Tôn Giả (Venomous Scorpion Lord)",power:"Điều khiển độc tố và năng lượng độc",colorName:"Xanh lá đậm",color:"#22c55e",targetElementId:"moc",targetKingdom:"Vương Quốc Thiên Nhiên — Naturalia Kingdom",art:"./assets/villains/03_nguoi_bo_cap.jpg",lore:"Kẻ gieo rắc kịch độc xanh thẫm hòng đầu độc rễ Cây Thế Giới (The World Tree) và phá hủy sự hòa hợp tại Naturalia Kingdom."},{id:"cat_lady",order:4,icon:"🐈",name:"Nữ Nhân – Mèo",title:"Linh Miêu U Hồn (Phantom Cat Mistress)",power:"Điều khiển linh hồn, triệu hồi linh miêu",colorName:"Xám",color:"#94a3b8",targetElementId:"thuy",targetKingdom:"Vương Quốc Đại Dương — Oceana Kingdom",art:"./assets/villains/04_nu_nhan_meo.jpg",lore:"Nữ chủ nhân cõi linh hồn triệu hồi đàn linh miêu ma quái dưới ánh trăng bạc, phong tỏa sương mù quanh Đảo Cánh Cổng (Gate Isle)."},{id:"beast_empress",order:5,icon:"🐺",name:"Nữ Nhân – Yêu Thú",title:"Nữ Hoàng Yêu Thú (Feral Beast Empress)",power:"Điều khiển các yêu thú và linh thú",colorName:"Cam – Đen",color:"#f97316",targetElementId:"tho",targetKingdom:"Vương Quốc Thổ — Terrasand Oasis",art:"./assets/villains/05_nu_nhan_yeu_thu.jpg",lore:"Nữ vương hiệu triệu bầy sói hỏa ngục, hồ ly và báo đen công kích các tuyến thương đoàn và ốc đảo xanh của Terrasand Oasis."},{id:"supreme_overlord",order:6,icon:"👑",name:"Đại Phản Diện",title:"Chúa Tể Hắc Ám Tối Thượng (Abyssal Chimera Overlord)",power:"Kết hợp Bạch tuộc – Cá sấu – Sư tử",colorName:"Đen",color:"#7c3aed",targetElementId:"capital",targetKingdom:"Thánh Đô Nguyên Tố — Luminaria Sanctum",art:"./assets/villains/06_dai_phan_dien.jpg",lore:"Trùm cuối thống lĩnh toàn bộ Thế Lực Hắc Ám, mang quyền năng hợp nhất của Xúc Tu Bạch Tuộc Vực Thẳm, Quái Thú Cá Sấu Hắc Ám và Sư Tử Vương Bóng Đêm, khao khát cướp đoạt 5 Viên Đá Thần và lật đổ Ngai Vàng Ánh Sáng."}],Dg={light:[{name:"Ánh Sáng (Light)",color:"#fff3c4",desc:"Chủ nhân Ngai Vàng tại Thánh Đô Nguyên Tố (Luminaria Sanctum) nhờ tài năng quản lý và giữ cân bằng muôn tộc."},{name:"Băng (Frost)",color:"#9be7ff",desc:"Hệ phụ phe Thiện mang quyền năng hàn băng tinh khiết bảo vệ biên cương."},{name:"Lôi (Volt)",color:"#c084fc",desc:"Hệ phụ phe Thiện tốc độ sấm sét, chuyên truy quét dị biến bóng tối."},{name:"Gió (Zephyr)",color:"#5eead4",desc:"Hệ phụ phe Thiện tự do linh hoạt, đưa tin giữa các vương quốc và Thánh Đô."}],dark:[{name:"Bóng Đêm (Shadow)",color:"#64748b",desc:"Ẩn mình trong màn tối, xâm nhập lặng lẽ gieo rắc nghi kỵ giữa các bộ tộc."},{name:"Hắc Ám (Abyss)",color:"#dc2626",desc:"Sức mạnh hủy diệt từ khe nứt vực sâu, khao khát nuốt chửng 5 Viên Đá Thần."},{name:"Ác Mộng (Nightmare)",color:"#a855f7",desc:"Thao túng tâm trí và ảo ảnh khiến chiến binh lạc lối trong nỗi sợ hãi."}]},Ug=[{id:"chaos",duration:10,chapter:"HỒI I • THỜI NGUYÊN THỦY",title:"Đại Phản Diện & Ngũ Tướng Hắc Ám Trỗi Dậy",subtitle:"Từ thuở nguyên thủy, Đại Phản Diện mang sức mạnh Bạch Tuộc – Cá Sấu – Sư Tử cùng 5 Tướng Hắc Ám (Người Rắn, Người Dơi, Người Bọ Cạp, Nữ Nhân Mèo, Nữ Nhân Yêu Thú) đã nhấn chìm thế gian trong ác mộng và bóng đêm."},{id:"stones",duration:9,chapter:"HỒI II • NGŨ HÀNH BẢO THẠCH",title:"Năm Viên Đá Thần Giáng Lâm Hội Tụ",subtitle:"Giữa tuyệt vọng vô tận, 5 Viên Đá Thần Ngũ Hành — Kim vàng, Mộc xanh lá, Thủy xanh dương, Hỏa đỏ và Thổ nâu — bừng sáng giáng xuống, lập nên pháp trận nguyên sơ."},{id:"clash",duration:8.5,chapter:"HỒI III • ĐẠI CHIẾN ĐẨY LÙI HẮC ÁM",title:"Ngũ Hành Hợp Sức Xé Toạc Màn Đêm",subtitle:"Năm luồng năng lượng tối thượng từ 5 Viên Đá Thần hợp nhất thành luồng sáng thiên hà, đánh vỡ lõi Nhật Thực Hắc Ám và đẩy lùi Bóng Đêm xuống khe nứt vực sâu!"},{id:"scatter",duration:13.5,chapter:"HỒI IV • KHAI SINH NGŨ ĐẠI VƯƠNG QUỐC",title:"Năm Viên Đá Bay Về Năm Miền Đất",subtitle:"Hoàn tất sứ mệnh, 5 Viên Đá tỏa bay về 5 phương trời, hóa thành Stonework Kingdom (Đá), Naturalia Kingdom (Thiên Nhiên), Oceana Kingdom (Đại Dương), Ignis Caldera (Hỏa) và Terrasand Oasis (Thổ)."},{id:"capital",duration:9.5,chapter:"HỒI V • THÁNH ĐÔ NGUYÊN TỐ — LUMINARIA SANCTUM",title:"Ngai Vàng Hoàng Kim Của Tộc Ánh Sáng",subtitle:"Tại tâm điểm giao thoa, Thánh Đô Nguyên Tố (Luminaria Sanctum) vươn lên huy hoàng. Tộc Ánh Sáng nắm giữ Ngai Vàng bằng tài năng quản lý anh minh, cùng Băng – Lôi – Gió che chở muôn tộc."},{id:"awakening",duration:7,chapter:"HỒI VI • ĐỊNH MỆNH THỨC TỈNH",title:"Vết Nứt Hắc Ám Trở Lại — Chọn Nguyên Tố Của Bạn",subtitle:"Hàng nghìn năm trôi qua, Hắc Ám lại rục rịch nơi chân trời. Năm Viên Đá Thần cộng hưởng gọi tên vị anh hùng bước vào Thánh Đô Nguyên Tố để bắt đầu cuộc phiêu lưu!"}],Fg=[{id:"light_herald",name:"Đại Sứ Quang Minh — Seraphiel",role:"Tộc Ánh Sáng • Điện Ngai Vàng Luminaria Sanctum",color:16773314,accent:15120460,hairColor:"#fff5d6",eyeColor:"#f5b82e",pos:{x:0,z:-24},questTrigger:"talk_herald",getDialogue:s=>[`Chào mừng ${s.name}, Người Được Chọn của ${s.element.name}! Hãy nhìn quanh Thánh Đô Nguyên Tố (Luminaria Sanctum) — qua 4 cây cầu đá bắc ngang Kênh Đào Hoàng Gia là các đại lộ thương mại, hội quán và khu dân cư của hàng vạn cư dân từ khắp 5 Vương Quốc.`,"Tộc Ánh Sáng chúng ta nắm giữ Ngai Vàng trên Hoàng Thành phía Bắc không phải bằng vũ lực, mà bằng tài năng quản lý giao thương, thuế khóa và giữ hòa bình giữa Stonework, Naturalia, Oceana, Ignis Caldera và Terrasand Oasis.",`Gần đây trinh sát hệ Gió và Lôi báo về dị biến Hắc Ám! Hãy kiểm tra Đài 5 Viên Đá ở trung tâm, dạo qua các khu chợ giao thương rồi đánh thức Cổng hướng về ${s.element.kingdom.name}!`]},{id:"east_guild_master",name:"Hội Trưởng Thương Hội — Aurelius",role:"Đại Lộ Thương Mại Đông • Sở Giao Dịch Ngũ Tộc",color:16106818,accent:8002596,hairColor:"#d4c3a3",eyeColor:"#eab308",pos:{x:70,z:0},getDialogue:()=>["Chào mừng đến Đại Lộ Thương Mại Đông! Mọi ngày có hàng trăm thuyền hàng cập Kênh Đào Hoàng Gia mang thảo mộc từ Naturalia Kingdom, ngọc trai từ Oceana Kingdom và gia vị từ Terrasand Oasis đổ về đây.","Đi thẳng hết đại lộ về phía Đông là Cổng Naturalia Kingdom (Vương Quốc Thiên Nhiên). Cứ thoải mái dạo quanh các cửa hiệu và gian hàng nhé!"]},{id:"west_smith_master",name:"Đại Sư Rèn Thạch Hỏa — Borin",role:"Phố Cổ Giao Thương Tây • Xưởng Rèn Stonework & Ignis",color:14248743,accent:3025445,hairColor:"#c9ccd4",eyeColor:"#f97316",pos:{x:-70,z:0},getDialogue:()=>["Phố Tây là nơi thợ đá của Stonework Kingdom hợp tác cùng thợ luyện lửa từ Ignis Caldera rèn ra những thanh Kiếm Đá, Đinh Ba và Búa Chiến tốt nhất thế gian!","Đi tiếp về cuối đại lộ phía Tây là Cổng dẫn thẳng tới Stonework Kingdom và Đỉnh Đá Mẹ (Motherstone Peak)."]},{id:"south_caravan_chief",name:"Thủ Lĩnh Thương Đoàn — Tariq",role:"Khu Dân Cư & Cổng Nam • Terrasand Oasis",color:13009734,accent:889992,hairColor:"#3f2818",eyeColor:"#d97706",pos:{x:0,z:72},getDialogue:()=>["Cổng Nam này là cửa ngõ đón hàng chục đoàn lữ hành mỗi ngày từ Terrasand Oasis (Vương Quốc Thổ) tiến vào Thánh Đô Nguyên Tố!","Quanh các ốc đảo sa mạc quê tôi, người dân chăn nuôi và dệt lụa giao thương tấp nập. Đi thêm vài bước về phía Nam là Cổng Terrasand Oasis với hàng cọ xanh mát."]},{id:"ocean_envoy",name:"Sứ Giả San Hô — Nerina",role:"Khu Bến Nước Đông Bắc • Oceana Kingdom (Hệ Thủy)",color:3718648,accent:1461859,hairColor:"#67e8f9",eyeColor:"#0284c7",pos:{x:24,z:-14},getDialogue:()=>["Muốn đến Oceana Kingdom (Vương Quốc Đại Dương), trước tiên bạn đi qua Cổng Thủy ngay cạnh đây để tới Đảo Cánh Cổng (Gate Isle) nằm giữa đại dương bao la.","Trên đảo có mọc loại Trái Thần Kì — chỉ cần ăn vào là bạn có thể hô hấp, bơi lội và sinh hoạt tự do dưới đáy biển sâu cùng người thủy tộc!"]},{id:"wind_scout",name:"Trinh Sát Phong Vệ — Kael",role:"Hệ Phụ Gió • Băng • Lôi (Phe Thiện)",color:3003583,accent:1265226,hairColor:"#5eead4",eyeColor:"#14b8a6",pos:{x:-24,z:14},getDialogue:()=>["Nhấn giữ Shift để chạy nhanh hoặc nhấn F bật Lướt Nhanh Nguyên Tố để băng qua toàn bộ đô thị rộng lớn và 5 Vương Quốc nhé!","Các chiến binh hệ phụ Băng, Lôi và Gió chúng tôi luôn tuần tra dọc tường thành để bảo vệ Thánh Đô khỏi Bóng Đêm và Ác Mộng."]}],Og={kim:[{id:"kim_elder",name:"Trưởng Lão Đá Cổ — Kaelen",role:"Tộc Đá • Đỉnh Đá Mẹ (Stonework Kingdom)",color:15120460,accent:2893858,hairColor:"#e5e7eb",eyeColor:"#f5b82e",pos:{x:0,z:-48},getDialogue:s=>[`Chào mừng ${s.name} tới Vương Quốc Đá (Stonework Kingdom)! Ngọn núi sừng sững phía trước chính là Đỉnh Đá Mẹ (Motherstone Peak) — nơi Viên Đá Hệ Kim màu vàng hạ xuống từ thời nguyên thủy.`,"Người dân Tộc Đá chúng tôi có thể điều khiển đá tự nhiên để dựng thành lũy, cầu đá và nhà tầng chỉ trong nháy mắt. Nhưng gần đây 🐍 Người – Rắn đang gieo ác mộng quanh các mỏ quặng phía Tây!"]},{id:"kim_architect",name:"Kiến Trúc Sư Thạch Tượng — Orin",role:"Khu Thương Nghiệp & Xây Dựng Stonework",color:13938487,accent:4143668,hairColor:"#cbd5e1",eyeColor:"#eab308",pos:{x:115,z:35},getDialogue:()=>["Đây là Khu Thương Nghiệp Đá & Luyện Kim! Thương nhân từ Thánh Đô Nguyên Tố kéo tới đây mỗi ngày để mua đá cẩm thạch, quặng vàng và Kiếm Đá sắc bén.","Nhờ năng lực khống chế đá của người dân, từng dãy phố đá và tháp chuông ở đây đều bền vững hàng nghìn năm không hề nứt vỡ!"]},{id:"kim_farmer",name:"Nông Dân Cao Nguyên — Balthar",role:"Làng Nông Nghiệp Ruộng Bậc Thang Núi Đá",color:11900235,accent:4865582,hairColor:"#d6d3d1",eyeColor:"#ca8a04",pos:{x:-160,z:120},getDialogue:()=>["Đừng tưởng núi đá hiểm trở thì không trồng trọt được nhé! Tộc Đá chúng tôi đẽo hẳn sườn núi thành hàng trăm thửa ruộng bậc thang lúa mì vàng và dựng cối xay gió bằng đá nguyên khối!","Nhờ vậy lương thực ở Stonework Kingdom luôn dồi dào cho cả thợ mỏ lẫn quân đội canh giữ Đỉnh Đá Mẹ."]},{id:"kim_miner",name:"Đội Trưởng Khai Khoáng — Darek",role:"Khu Khai Thác Quặng Vàng & Tinh Thể Kim",color:16106818,accent:2499101,hairColor:"#9ca3af",eyeColor:"#f59e0b",pos:{x:-135,z:-140},getDialogue:()=>["Khu mỏ này nằm sát mạch năng lượng của Đỉnh Đá Mẹ! Từng khối quặng vàng phát sáng đây sẽ được rèn thành những thanh Hoàng Kim Thạch Đao và Kim Thạch Vương Thần Kiếm."]}],moc:[{id:"moc_priestess",name:"Đại Tư Tế Cây Thế Giới — Sylvara",role:"Tộc Thiên Nhiên • Naturalia Kingdom",color:3066993,accent:1458728,hairColor:"#a67b5b",eyeColor:"#22c55e",pos:{x:0,z:-55},getDialogue:s=>[`Thiên nhiên ban phước lành cho ${s.name}! Ngươi đang đứng ngay dưới tán Cây Siêu Đại Thụ — Cây Thế Giới (The World Tree) của Naturalia Kingdom.`,"Người dân chúng tôi sống hòa hợp tuyệt đối với cỏ cây, thú rừng và dòng sông. Nhưng 🦂 Người – Bọ Cạp đang lén lút rải kịch độc xanh nơi rìa rừng sâu hòng làm héo úa Cây Thế Giới!"]},{id:"moc_farmer",name:"Nông Dân Thảo Nguyên — Liora",role:"Vùng Nông Nghiệp Đồng Bằng & Vườn Dược Liệu",color:4906624,accent:2968102,hairColor:"#8d6e4e",eyeColor:"#16a34a",pos:{x:-165,z:110},getDialogue:()=>["Cánh đồng thảo nguyên rộng mênh mông này là vựa nông nghiệp lớn nhất ngũ quốc! Chúng tôi trồng lúa mạch, hoa chữa lành và thảo dược quý không cần chặt phá rừng.","Mỗi mùa thu hoạch, hàng trăm cối xay gió quay rộn ràng và các đoàn xe chở lương thực đi thẳng qua Cổng về Thánh Đô Nguyên Tố."]},{id:"moc_trader",name:"Thương Nhân Thảo Mộc — Cedric",role:"Chợ Thương Nghiệp Lá Ngọc Naturalia",color:1096065,accent:1980975,hairColor:"#7c5c3e",eyeColor:"#34d399",pos:{x:140,z:45},getDialogue:()=>["Khu thương nghiệp ở đây bán đủ loại mật hoa rừng, trượng gỗ cổ thụ, trà lá ngọc và thuốc giải độc chữa lành. Khách từ Vương Quốc Đá và Sa Mạc cực kỳ mê hàng của Naturalia!"]},{id:"moc_fisher",name:"Ngư Dân Sông Ngọc — Rowan",role:"Làng Chài Ven Suối Rừng Sâu",color:3462041,accent:1394484,hairColor:"#6b4c35",eyeColor:"#10b981",pos:{x:170,z:-135},getDialogue:()=>["Dòng sông chảy từ rễ Cây Thế Giới trong vắt đầy cá ngọc! Làng chài chúng tôi chỉ đánh bắt vừa đủ và thả giống lại để giữ cân bằng tự nhiên."]}],thuy:[{id:"thuy_fruit_keeper",name:"Người Giữ Trái Thần Kì — Coralie",role:"Đảo Cánh Cổng (Gate Isle) • Oceana Kingdom",color:3718648,accent:934246,hairColor:"#67e8f9",eyeColor:"#0ea5e9",pos:{x:0,z:-26},getDialogue:s=>[`Chào mừng ${s.name} đặt chân lên Đảo Cánh Cổng (Gate Isle) giữa đại dương bao la!`,"Ngay cạnh tôi là Cây Trái Thần Kì phát sáng xanh ngọc. Hãy lại gần cây nhấn phím E để ăn Trái Thần Kì — sau đó bạn có thể tự do đi xuống & thở dưới đáy biển để khám phá Hải Đô San Hô khổng lồ của Vương Quốc Đại Dương!"]},{id:"thuy_fisher",name:"Lão Ngư Dân Biển Khơi — Maris",role:"Làng Ngư Nghiệp Bến Thuyền Đảo Cổng",color:959977,accent:1461859,hairColor:"#bae6fd",eyeColor:"#0284c7",pos:{x:75,z:42},getDialogue:()=>["Bến cảng ngư nghiệp này có hàng chục thuyền buồm đánh bắt cá biển sâu và thu hoạch tảo phát sáng! Cá biển Oceana tươi ngọt nức tiếng khắp Thánh Đô Nguyên Tố.","Gần đây sương mù xám lạnh và những bóng 🐈 Linh Miêu của Nữ Nhân – Mèo hay xuất hiện ngoài khơi lúc hoàng hôn, ngư dân chúng tôi lo lắng lắm!"]},{id:"thuy_underwater_lord",name:"Tổng Quản Hải Đô — Thalassa",role:"Thành Phố Dưới Đáy Biển • Oceana Abyssal",color:2726143,accent:730437,hairColor:"#38bdf8",eyeColor:"#7dd3fc",pos:{x:0,z:-230},getDialogue:()=>["Tuyệt vời! Hiệu lực của Trái Thần Kì đã giúp bạn bước xuống tận Hải Đô Dưới Đáy Biển của Vương Quốc Đại Dương!","Xung quanh bạn là các trang trại nuôi ngọc trai khổng lồ, vườn tảo biển, khu chợ thương nghiệp san hô và cung điện thủy tộc — tất cả đều vận hành nhịp nhàng giữa làn nước xanh thẳm!"]},{id:"thuy_pearl_merchant",name:"Thương Nhân Ngọc Trai — Sirena",role:"Chợ Thương Nghiệp Hải Sản & Ngọc Trai",color:8246268,accent:1981023,hairColor:"#a5f3fc",eyeColor:"#38bdf8",pos:{x:-80,z:-200},getDialogue:()=>["Ngọc trai biển sâu và san hô phát sáng ở chợ dưới nước này được chuyển lên Đảo Cánh Cổng rồi đưa thẳng qua Cổng Nguyên Tố vào chợ lớn Thánh Đô!"]}],hoa:[{id:"hoa_commander",name:"Hỏa Soái Ngũ Sơn — Ignatius",role:"Tộc Hỏa • Ngũ Hỏa Sơn (Ignis Caldera)",color:16729907,accent:2821643,hairColor:"#991b1b",eyeColor:"#ff6a1a",pos:{x:0,z:-52},getDialogue:s=>[`Chào mừng chiến binh ${s.name} tới Vương Quốc Hỏa — Ignis Caldera! Trước mắt ngươi là cụm 5 ngọn núi lửa vây quanh 1 ngọn trung tâm phun trào bất diệt.`,"Người dân chúng tôi sinh ra đã có khả năng điều khiển ngọn lửa để rèn đúc, sưởi ấm và bảo vệ vương quốc. Hãy cảnh giác với 🦇 Người – Dơi đang ẩn nấp trên bầu trời đêm vùng núi lửa!"]},{id:"hoa_blacksmith",name:"Đại Thợ Rèn Dung Nham — Vulcan",role:"Khu Thương Nghiệp & Xưởng Rèn Cung Thần",color:16347926,accent:2494990,hairColor:"#b91c1c",eyeColor:"#fb923c",pos:{x:135,z:50},getDialogue:()=>["Chợ thương nghiệp và đại công xưởng lửa này rèn ra những cây Cung Thần, giáp hắc diện thạch và đá nhiệt năng xuất khẩu đi khắp 5 vương quốc!","Chúng tôi dẫn thẳng dòng dung nham vào lò luyện kim để tạo nên hợp kim nhẹ mà cứng gấp mười lần thép thường."]},{id:"hoa_farmer",name:"Nông Dân Đất Đỏ — Pyra",role:"Vùng Nông Nghiệp Đất Bazan Màu Mỡ",color:15357964,accent:3872786,hairColor:"#dc2626",eyeColor:"#f59e0b",pos:{x:-160,z:120},getDialogue:()=>["Tro núi lửa cổ đại biến đất bazan dưới chân Ngũ Hỏa Sơn thành vùng nông nghiệp màu mỡ kỳ diệu! Nho đỏ, ớt lửa và ngũ cốc địa nhiệt ở đây nuôi sống toàn bộ vương quốc."]},{id:"hoa_trader",name:"Thương Gia Than Hồng — Cinder",role:"Bến Xe Thương Đoàn Hỏa Sơn",color:15680580,accent:2034955,hairColor:"#7f1d1d",eyeColor:"#f97316",pos:{x:-120,z:-130},getDialogue:()=>["Mỗi ngày các thương đoàn từ Vương Quốc Thổ và Thánh Đô đều lên đây đổi nước ốc đảo, vải vóc lấy pha lê nhiệt năng và vũ khí rèn lửa!"]}],tho:[{id:"tho_chieftain",name:"Tộc Trưởng Đất Mẹ — Zarif",role:"Tộc Thổ • Đại Ốc Đảo Hoàng Kim (Terrasand Oasis)",color:13009734,accent:889992,hairColor:"#3f2818",eyeColor:"#d97706",pos:{x:0,z:-48},getDialogue:s=>[`Bình an của Đất Mẹ ở cùng ${s.name}! Chào mừng tới Vương Quốc Thổ — Terrasand Oasis.`,"Tuy sống giữa sa mạc bao la nhưng nhờ các ốc đảo trù phú, người dân chúng tôi chăn nuôi đàn gia súc đông đúc, trồng chà là và mở mạng lưới giao thương lớn nhất lục địa. Nhưng 🐺 Nữ Nhân – Yêu Thú đang xua bầy quái thú lửa tập kích các ốc đảo ngoài rìa!"]},{id:"tho_herder",name:"Người Chăn Nuôi Sa Mạc — Farid",role:"Trang Trại Chăn Nuôi & Nông Nghiệp Ốc Đảo",color:14261074,accent:1138265,hairColor:"#452b17",eyeColor:"#b45309",pos:{x:-165,z:95},getDialogue:()=>["Nhìn đàn gia súc béo tốt và những ruộng chà là, lúa mạch xanh rì quanh hồ ốc đảo kìa! Chúng tôi đào kênh dẫn nước ngầm từ hồ ra tưới mát cả vùng nông nghiệp rộng lớn.","Sữa, len và thịt khô của Terrasand Oasis nuôi sống các đoàn thương nhân băng qua sa mạc hàng tháng trời!"]},{id:"tho_bazaar_king",name:"Chủ Chợ Thương Đoàn — Yasmin",role:"Đại Chợ Thương Nghiệp Ốc Đảo Hoàng Kim",color:1357990,accent:6043416,hairColor:"#2e1b0e",eyeColor:"#f59e0b",pos:{x:145,z:55},getDialogue:()=>["Chào mừng đến Đại Chợ Ốc Đảo! Lụa cát vàng, thảm dệt ngọc lam, gốm đất nung, gia vị quý và những cây Búa Chiến Đất Mẹ đều hội tụ tại đây để giao thương thẳng với Thánh Đô Nguyên Tố!"]},{id:"tho_fisher",name:"Người Đánh Cá Hồ Ốc Đảo — Nadir",role:"Bến Hồ Nước Ngọt & Chợ Thủy Sản Sa Mạc",color:3003583,accent:4860946,hairColor:"#3b2414",eyeColor:"#0d9488",pos:{x:140,z:-145},getDialogue:()=>["Hồ ốc đảo sâu tận mạch nước ngầm nên có rất nhiều cá vàng sa mạc quý hiếm! Ngư nghiệp ốc đảo tuy nhỏ nhưng mang lại nguồn thực phẩm tươi quý giá giữa biển cát."]}]};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const da="174",Ql=0,Fa=1,th=2,el=1,eh=2,Nn=3,On=0,We=1,de=2,Yn=0,zi=1,oe=2,Oa=3,Ba=4,nh=5,oi=100,ih=101,sh=102,rh=103,oh=104,ah=200,ch=201,lh=202,hh=203,So=204,wo=205,uh=206,dh=207,fh=208,ph=209,mh=210,gh=211,_h=212,vh=213,xh=214,To=0,bo=1,Eo=2,Gi=3,Co=4,Ao=5,Ro=6,Po=7,nl=0,Mh=1,yh=2,Kn=0,Sh=1,wh=2,Th=3,bh=4,Eh=5,Ch=6,Ah=7,il=300,Wi=301,Xi=302,Io=303,Lo=304,Tr=306,Fe=1e3,li=1001,No=1002,tn=1003,Rh=1004,Cs=1005,ln=1006,Ir=1007,hi=1008,Bn=1009,sl=1010,rl=1011,gs=1012,fa=1013,ui=1014,wn=1015,Ss=1016,pa=1017,ma=1018,qi=1020,ol=35902,al=1021,cl=1022,_n=1023,ll=1024,hl=1025,ki=1026,Yi=1027,ga=1028,_a=1029,ul=1030,va=1031,xa=1033,lr=33776,hr=33777,ur=33778,dr=33779,Do=35840,Uo=35841,Fo=35842,Oo=35843,Bo=36196,zo=37492,ko=37496,Ho=37808,Vo=37809,Go=37810,Wo=37811,Xo=37812,qo=37813,Yo=37814,Ko=37815,Zo=37816,$o=37817,Jo=37818,jo=37819,Qo=37820,ta=37821,fr=36492,ea=36494,na=36495,dl=36283,ia=36284,sa=36285,ra=36286,Ph=3200,Ih=3201,Ma=0,Lh=1,qn="",te="srgb",Ki="srgb-linear",gr="linear",xe="srgb",_i=7680,za=519,Nh=512,Dh=513,Uh=514,fl=515,Fh=516,Oh=517,Bh=518,zh=519,oa=35044,ka="300 es",Un=2e3,_r=2001;class $i{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ha=1234567;const ds=Math.PI/180,_s=180/Math.PI;function Tn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[s&255]+ze[s>>8&255]+ze[s>>16&255]+ze[s>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Qt(s,t,e){return Math.max(t,Math.min(e,s))}function ya(s,t){return(s%t+t)%t}function kh(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Hh(s,t,e){return s!==t?(e-s)/(t-s):0}function fs(s,t,e){return(1-e)*s+e*t}function Vh(s,t,e,n){return fs(s,t,1-Math.exp(-e*n))}function Gh(s,t=1){return t-Math.abs(ya(s,t*2)-t)}function Wh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Xh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function qh(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Yh(s,t){return s+Math.random()*(t-s)}function Kh(s){return s*(.5-Math.random())}function Zh(s){s!==void 0&&(Ha=s);let t=Ha+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $h(s){return s*ds}function Jh(s){return s*_s}function jh(s){return(s&s-1)===0&&s!==0}function Qh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function tu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function eu(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),p=r((t-n)/2),g=o((t-n)/2),u=r((n-t)/2),d=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*p,c*g,a*l);break;case"YZY":s.set(c*g,a*h,c*p,a*l);break;case"ZXZ":s.set(c*p,c*g,a*h,a*l);break;case"XZX":s.set(a*h,c*d,c*u,a*l);break;case"YXY":s.set(c*u,a*h,c*d,a*l);break;case"ZYZ":s.set(c*d,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function gn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ve(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Bg={DEG2RAD:ds,RAD2DEG:_s,generateUUID:Tn,clamp:Qt,euclideanModulo:ya,mapLinear:kh,inverseLerp:Hh,lerp:fs,damp:Vh,pingpong:Gh,smoothstep:Wh,smootherstep:Xh,randInt:qh,randFloat:Yh,randFloatSpread:Kh,seededRandom:Zh,degToRad:$h,radToDeg:Jh,isPowerOfTwo:jh,ceilPowerOfTwo:Qh,floorPowerOfTwo:tu,setQuaternionFromProperEuler:eu,normalize:ve,denormalize:gn};class Y{constructor(t=0,e=0){Y.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,n,i,r,o,a,c,l){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],p=n[7],g=n[2],u=n[5],d=n[8],_=i[0],m=i[3],f=i[6],M=i[1],x=i[4],v=i[7],S=i[2],y=i[5],C=i[8];return r[0]=o*_+a*M+c*S,r[3]=o*m+a*x+c*y,r[6]=o*f+a*v+c*C,r[1]=l*_+h*M+p*S,r[4]=l*m+h*x+p*y,r[7]=l*f+h*v+p*C,r[2]=g*_+u*M+d*S,r[5]=g*m+u*x+d*y,r[8]=g*f+u*v+d*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=h*o-a*l,g=a*c-h*r,u=l*r-o*c,d=e*p+n*g+i*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/d;return t[0]=p*_,t[1]=(i*l-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=g*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-a*e)*_,t[6]=u*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Lr.makeScale(t,e)),this}rotate(t){return this.premultiply(Lr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Lr=new $t;function pl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function vs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nu(){const s=vs("canvas");return s.style.display="block",s}const Va={};function ii(s){s in Va||(Va[s]=!0,console.warn(s))}function iu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function su(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ru(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ga=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wa=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ou(){const s={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(i.r=Fn(i.r),i.g=Fn(i.g),i.b=Fn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(i.r=Hi(i.r),i.g=Hi(i.g),i.b=Hi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?gr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ki]:{primaries:t,whitePoint:n,transfer:gr,toXYZ:Ga,fromXYZ:Wa,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:te},outputColorSpaceConfig:{drawingBufferColorSpace:te}},[te]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Ga,fromXYZ:Wa,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:te}}}),s}const ue=ou();function Fn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let vi;class au{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vi===void 0&&(vi=vs("canvas")),vi.width=t.width,vi.height=t.height;const n=vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Fn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cu=0;class Sa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=Tn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Nr(i[o].image)):r.push(Nr(i[o]))}else r=Nr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Nr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?au.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lu=0;class Be extends $i{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=li,i=li,r=ln,o=hi,a=_n,c=Bn,l=Be.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Tn(),this.name="",this.source=new Sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==il)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fe:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fe:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=il;Be.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,i=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],p=c[8],g=c[1],u=c[5],d=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-g)<.01&&Math.abs(p-_)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+g)<.1&&Math.abs(p+_)<.1&&Math.abs(d+m)<.1&&Math.abs(l+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,v=(u+1)/2,S=(f+1)/2,y=(h+g)/4,C=(p+_)/4,I=(d+m)/4;return x>v&&x>S?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=y/n,r=C/n):v>S?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=y/i,r=I/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=C/r,i=I/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-d)*(m-d)+(p-_)*(p-_)+(g-h)*(g-h));return Math.abs(M)<.001&&(M=1),this.x=(m-d)/M,this.y=(p-_)/M,this.z=(g-h)/M,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hu extends $i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Be(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Sa(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends hu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ml extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class uu extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ws{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],p=n[i+3];const g=r[o+0],u=r[o+1],d=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p;return}if(a===1){t[e+0]=g,t[e+1]=u,t[e+2]=d,t[e+3]=_;return}if(p!==_||c!==g||l!==u||h!==d){let m=1-a;const f=c*g+l*u+h*d+p*_,M=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const S=Math.sqrt(x),y=Math.atan2(S,f*M);m=Math.sin(m*y)/S,a=Math.sin(a*y)/S}const v=a*M;if(c=c*m+g*v,l=l*m+u*v,h=h*m+d*v,p=p*m+_*v,m===1-a){const S=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=S,l*=S,h*=S,p*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],p=r[o],g=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+h*p+c*u-l*g,t[e+1]=c*d+h*g+l*p-a*u,t[e+2]=l*d+h*u+a*g-c*p,t[e+3]=h*d-a*p-c*g-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),p=a(r/2),g=c(n/2),u=c(i/2),d=c(r/2);switch(o){case"XYZ":this._x=g*h*p+l*u*d,this._y=l*u*p-g*h*d,this._z=l*h*d+g*u*p,this._w=l*h*p-g*u*d;break;case"YXZ":this._x=g*h*p+l*u*d,this._y=l*u*p-g*h*d,this._z=l*h*d-g*u*p,this._w=l*h*p+g*u*d;break;case"ZXY":this._x=g*h*p-l*u*d,this._y=l*u*p+g*h*d,this._z=l*h*d+g*u*p,this._w=l*h*p-g*u*d;break;case"ZYX":this._x=g*h*p-l*u*d,this._y=l*u*p+g*h*d,this._z=l*h*d-g*u*p,this._w=l*h*p+g*u*d;break;case"YZX":this._x=g*h*p+l*u*d,this._y=l*u*p+g*h*d,this._z=l*h*d-g*u*p,this._w=l*h*p-g*u*d;break;case"XZY":this._x=g*h*p-l*u*d,this._y=l*u*p-g*h*d,this._z=l*h*d+g*u*p,this._w=l*h*p+g*u*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],p=e[10],g=n+a+p;if(g>0){const u=.5/Math.sqrt(g+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-i)*u}else if(n>a&&n>p){const u=2*Math.sqrt(1+n-a-p);this._w=(h-c)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+l)/u}else if(a>p){const u=2*Math.sqrt(1+a-n-p);this._w=(r-l)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+p-n-a);this._w=(o-i)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),p=Math.sin((1-e)*h)/l,g=Math.sin(e*h)/l;return this._w=o*p+this._w*g,this._x=n*p+this._x*g,this._y=i*p+this._y*g,this._z=r*p+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*h,this.y=n+c*h+a*l-r*p,this.z=i+c*p+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dr.copy(this).projectOnVector(t),this.sub(Dr)}reflect(t){return this.sub(Dr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dr=new A,Xa=new ws;class pi{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),As.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),As.copy(n.boundingBox)),As.applyMatrix4(t.matrixWorld),this.union(As)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qi),Rs.subVectors(this.max,Qi),xi.subVectors(t.a,Qi),Mi.subVectors(t.b,Qi),yi.subVectors(t.c,Qi),kn.subVectors(Mi,xi),Hn.subVectors(yi,Mi),Jn.subVectors(xi,yi);let e=[0,-kn.z,kn.y,0,-Hn.z,Hn.y,0,-Jn.z,Jn.y,kn.z,0,-kn.x,Hn.z,0,-Hn.x,Jn.z,0,-Jn.x,-kn.y,kn.x,0,-Hn.y,Hn.x,0,-Jn.y,Jn.x,0];return!Ur(e,xi,Mi,yi,Rs)||(e=[1,0,0,0,1,0,0,0,1],!Ur(e,xi,Mi,yi,Rs))?!1:(Ps.crossVectors(kn,Hn),e=[Ps.x,Ps.y,Ps.z],Ur(e,xi,Mi,yi,Rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const An=[new A,new A,new A,new A,new A,new A,new A,new A],dn=new A,As=new pi,xi=new A,Mi=new A,yi=new A,kn=new A,Hn=new A,Jn=new A,Qi=new A,Rs=new A,Ps=new A,jn=new A;function Ur(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){jn.fromArray(s,r);const a=i.x*Math.abs(jn.x)+i.y*Math.abs(jn.y)+i.z*Math.abs(jn.z),c=t.dot(jn),l=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const du=new pi,ts=new A,Fr=new A;class mi{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):du.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);const e=ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ts,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add(Fr)),this.expandByPoint(ts.copy(t.center).sub(Fr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Rn=new A,Or=new A,Is=new A,Vn=new A,Br=new A,Ls=new A,zr=new A;class wa{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Or.copy(t).add(e).multiplyScalar(.5),Is.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(Or);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Is),a=Vn.dot(this.direction),c=-Vn.dot(Is),l=Vn.lengthSq(),h=Math.abs(1-o*o);let p,g,u,d;if(h>0)if(p=o*c-a,g=o*a-c,d=r*h,p>=0)if(g>=-d)if(g<=d){const _=1/h;p*=_,g*=_,u=p*(p+o*g+2*a)+g*(o*p+g+2*c)+l}else g=r,p=Math.max(0,-(o*g+a)),u=-p*p+g*(g+2*c)+l;else g=-r,p=Math.max(0,-(o*g+a)),u=-p*p+g*(g+2*c)+l;else g<=-d?(p=Math.max(0,-(-o*r+a)),g=p>0?-r:Math.min(Math.max(-r,-c),r),u=-p*p+g*(g+2*c)+l):g<=d?(p=0,g=Math.min(Math.max(-r,-c),r),u=g*(g+2*c)+l):(p=Math.max(0,-(o*r+a)),g=p>0?r:Math.min(Math.max(-r,-c),r),u=-p*p+g*(g+2*c)+l);else g=o>0?-r:r,p=Math.max(0,-(o*g+a)),u=-p*p+g*(g+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(Or).addScaledVector(Is,g),u}intersectSphere(t,e){Rn.subVectors(t.center,this.origin);const n=Rn.dot(this.direction),i=Rn.dot(Rn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,g=this.origin;return l>=0?(n=(t.min.x-g.x)*l,i=(t.max.x-g.x)*l):(n=(t.max.x-g.x)*l,i=(t.min.x-g.x)*l),h>=0?(r=(t.min.y-g.y)*h,o=(t.max.y-g.y)*h):(r=(t.max.y-g.y)*h,o=(t.min.y-g.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),p>=0?(a=(t.min.z-g.z)*p,c=(t.max.z-g.z)*p):(a=(t.max.z-g.z)*p,c=(t.min.z-g.z)*p),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,n,i,r){Br.subVectors(e,t),Ls.subVectors(n,t),zr.crossVectors(Br,Ls);let o=this.direction.dot(zr),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,t);const c=a*this.direction.dot(Ls.crossVectors(Vn,Ls));if(c<0)return null;const l=a*this.direction.dot(Br.cross(Vn));if(l<0||c+l>o)return null;const h=-a*Vn.dot(zr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,i,r,o,a,c,l,h,p,g,u,d,_,m){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,p,g,u,d,_,m)}set(t,e,n,i,r,o,a,c,l,h,p,g,u,d,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=p,f[14]=g,f[3]=u,f[7]=d,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Si.setFromMatrixColumn(t,0).length(),r=1/Si.setFromMatrixColumn(t,1).length(),o=1/Si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){const g=o*h,u=o*p,d=a*h,_=a*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=u+d*l,e[5]=g-_*l,e[9]=-a*c,e[2]=_-g*l,e[6]=d+u*l,e[10]=o*c}else if(t.order==="YXZ"){const g=c*h,u=c*p,d=l*h,_=l*p;e[0]=g+_*a,e[4]=d*a-u,e[8]=o*l,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=u*a-d,e[6]=_+g*a,e[10]=o*c}else if(t.order==="ZXY"){const g=c*h,u=c*p,d=l*h,_=l*p;e[0]=g-_*a,e[4]=-o*p,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*h,e[9]=_-g*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const g=o*h,u=o*p,d=a*h,_=a*p;e[0]=c*h,e[4]=d*l-u,e[8]=g*l+_,e[1]=c*p,e[5]=_*l+g,e[9]=u*l-d,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const g=o*c,u=o*l,d=a*c,_=a*l;e[0]=c*h,e[4]=_-g*p,e[8]=d*p+u,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*p+d,e[10]=g-_*p}else if(t.order==="XZY"){const g=o*c,u=o*l,d=a*c,_=a*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=g*p+_,e[5]=o*h,e[9]=u*p-d,e[2]=d*p-u,e[6]=a*h,e[10]=_*p+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fu,t,pu)}lookAt(t,e,n){const i=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Gn.crossVectors(n,je),Gn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Gn.crossVectors(n,je)),Gn.normalize(),Ns.crossVectors(je,Gn),i[0]=Gn.x,i[4]=Ns.x,i[8]=je.x,i[1]=Gn.y,i[5]=Ns.y,i[9]=je.y,i[2]=Gn.z,i[6]=Ns.z,i[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],p=n[5],g=n[9],u=n[13],d=n[2],_=n[6],m=n[10],f=n[14],M=n[3],x=n[7],v=n[11],S=n[15],y=i[0],C=i[4],I=i[8],E=i[12],T=i[1],F=i[5],K=i[9],Z=i[13],q=i[2],at=i[6],Q=i[10],pt=i[14],X=i[3],dt=i[7],Mt=i[11],Ct=i[15];return r[0]=o*y+a*T+c*q+l*X,r[4]=o*C+a*F+c*at+l*dt,r[8]=o*I+a*K+c*Q+l*Mt,r[12]=o*E+a*Z+c*pt+l*Ct,r[1]=h*y+p*T+g*q+u*X,r[5]=h*C+p*F+g*at+u*dt,r[9]=h*I+p*K+g*Q+u*Mt,r[13]=h*E+p*Z+g*pt+u*Ct,r[2]=d*y+_*T+m*q+f*X,r[6]=d*C+_*F+m*at+f*dt,r[10]=d*I+_*K+m*Q+f*Mt,r[14]=d*E+_*Z+m*pt+f*Ct,r[3]=M*y+x*T+v*q+S*X,r[7]=M*C+x*F+v*at+S*dt,r[11]=M*I+x*K+v*Q+S*Mt,r[15]=M*E+x*Z+v*pt+S*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],p=t[6],g=t[10],u=t[14],d=t[3],_=t[7],m=t[11],f=t[15];return d*(+r*c*p-i*l*p-r*a*g+n*l*g+i*a*u-n*c*u)+_*(+e*c*u-e*l*g+r*o*g-i*o*u+i*l*h-r*c*h)+m*(+e*l*p-e*a*u-r*o*p+n*o*u+r*a*h-n*l*h)+f*(-i*a*h-e*c*p+e*a*g+i*o*p-n*o*g+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=t[9],g=t[10],u=t[11],d=t[12],_=t[13],m=t[14],f=t[15],M=p*m*l-_*g*l+_*c*u-a*m*u-p*c*f+a*g*f,x=d*g*l-h*m*l-d*c*u+o*m*u+h*c*f-o*g*f,v=h*_*l-d*p*l+d*a*u-o*_*u-h*a*f+o*p*f,S=d*p*c-h*_*c-d*a*g+o*_*g+h*a*m-o*p*m,y=e*M+n*x+i*v+r*S;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/y;return t[0]=M*C,t[1]=(_*g*r-p*m*r-_*i*u+n*m*u+p*i*f-n*g*f)*C,t[2]=(a*m*r-_*c*r+_*i*l-n*m*l-a*i*f+n*c*f)*C,t[3]=(p*c*r-a*g*r-p*i*l+n*g*l+a*i*u-n*c*u)*C,t[4]=x*C,t[5]=(h*m*r-d*g*r+d*i*u-e*m*u-h*i*f+e*g*f)*C,t[6]=(d*c*r-o*m*r-d*i*l+e*m*l+o*i*f-e*c*f)*C,t[7]=(o*g*r-h*c*r+h*i*l-e*g*l-o*i*u+e*c*u)*C,t[8]=v*C,t[9]=(d*p*r-h*_*r-d*n*u+e*_*u+h*n*f-e*p*f)*C,t[10]=(o*_*r-d*a*r+d*n*l-e*_*l-o*n*f+e*a*f)*C,t[11]=(h*a*r-o*p*r-h*n*l+e*p*l+o*n*u-e*a*u)*C,t[12]=S*C,t[13]=(h*_*i-d*p*i+d*n*g-e*_*g-h*n*m+e*p*m)*C,t[14]=(d*a*i-o*_*i-d*n*c+e*_*c+o*n*m-e*a*m)*C,t[15]=(o*p*i-h*a*i+h*n*c-e*p*c-o*n*g+e*a*g)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,p=a+a,g=r*l,u=r*h,d=r*p,_=o*h,m=o*p,f=a*p,M=c*l,x=c*h,v=c*p,S=n.x,y=n.y,C=n.z;return i[0]=(1-(_+f))*S,i[1]=(u+v)*S,i[2]=(d-x)*S,i[3]=0,i[4]=(u-v)*y,i[5]=(1-(g+f))*y,i[6]=(m+M)*y,i[7]=0,i[8]=(d+x)*C,i[9]=(m-M)*C,i[10]=(1-(g+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Si.set(i[0],i[1],i[2]).length();const o=Si.set(i[4],i[5],i[6]).length(),a=Si.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],fn.copy(this);const l=1/r,h=1/o,p=1/a;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=p,fn.elements[9]*=p,fn.elements[10]*=p,e.setFromRotationMatrix(fn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Un){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),p=(e+t)/(e-t),g=(n+i)/(n-i);let u,d;if(a===Un)u=-(o+r)/(o-r),d=-2*o*r/(o-r);else if(a===_r)u=-o/(o-r),d=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Un){const c=this.elements,l=1/(e-t),h=1/(n-i),p=1/(o-r),g=(e+t)*l,u=(n+i)*h;let d,_;if(a===Un)d=(o+r)*p,_=-2*p;else if(a===_r)d=r*p,_=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-g,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=_,c[14]=-d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Si=new A,fn=new _e,fu=new A(0,0,0),pu=new A(1,1,1),Gn=new A,Ns=new A,je=new A,qa=new _e,Ya=new ws;class bn{constructor(t=0,e=0,n=0,i=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],p=i[2],g=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(g,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ya.setFromEuler(this),this.setFromQuaternion(Ya,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class gl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let mu=0;const Ka=new A,wi=new ws,Pn=new _e,Ds=new A,es=new A,gu=new A,_u=new ws,Za=new A(1,0,0),$a=new A(0,1,0),Ja=new A(0,0,1),ja={type:"added"},vu={type:"removed"},Ti={type:"childadded",child:null},kr={type:"childremoved",child:null};class Le extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new A,e=new bn,n=new ws,i=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _e},normalMatrix:{value:new $t}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.multiply(wi),this}rotateOnWorldAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.premultiply(wi),this}rotateX(t){return this.rotateOnAxis(Za,t)}rotateY(t){return this.rotateOnAxis($a,t)}rotateZ(t){return this.rotateOnAxis(Ja,t)}translateOnAxis(t,e){return Ka.copy(t).applyQuaternion(this.quaternion),this.position.add(Ka.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Za,t)}translateY(t){return this.translateOnAxis($a,t)}translateZ(t){return this.translateOnAxis(Ja,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ds.copy(t):Ds.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(es,Ds,this.up):Pn.lookAt(Ds,es,this.up),this.quaternion.setFromRotationMatrix(Pn),i&&(Pn.extractRotation(i.matrixWorld),wi.setFromRotationMatrix(Pn),this.quaternion.premultiply(wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ja),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vu),kr.child=t,this.dispatchEvent(kr),kr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ja),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,t,gu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,_u,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),p=o(t.shapes),g=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),g.length>0&&(n.skeletons=g),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Le.DEFAULT_UP=new A(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new A,In=new A,Hr=new A,Ln=new A,bi=new A,Ei=new A,Qa=new A,Vr=new A,Gr=new A,Wr=new A,Xr=new ye,qr=new ye,Yr=new ye;class cn{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),pn.subVectors(t,e),i.cross(pn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){pn.subVectors(i,e),In.subVectors(n,e),Hr.subVectors(t,e);const o=pn.dot(pn),a=pn.dot(In),c=pn.dot(Hr),l=In.dot(In),h=In.dot(Hr),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;const g=1/p,u=(l*c-a*h)*g,d=(o*h-a*c)*g;return r.set(1-u-d,d,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Ln)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ln.x),c.addScaledVector(o,Ln.y),c.addScaledVector(a,Ln.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Xr.setScalar(0),qr.setScalar(0),Yr.setScalar(0),Xr.fromBufferAttribute(t,e),qr.fromBufferAttribute(t,n),Yr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Xr,r.x),o.addScaledVector(qr,r.y),o.addScaledVector(Yr,r.z),o}static isFrontFacing(t,e,n,i){return pn.subVectors(n,e),In.subVectors(t,e),pn.cross(In).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),pn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;bi.subVectors(i,n),Ei.subVectors(r,n),Vr.subVectors(t,n);const c=bi.dot(Vr),l=Ei.dot(Vr);if(c<=0&&l<=0)return e.copy(n);Gr.subVectors(t,i);const h=bi.dot(Gr),p=Ei.dot(Gr);if(h>=0&&p<=h)return e.copy(i);const g=c*p-h*l;if(g<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(bi,o);Wr.subVectors(t,r);const u=bi.dot(Wr),d=Ei.dot(Wr);if(d>=0&&u<=d)return e.copy(r);const _=u*l-c*d;if(_<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(Ei,a);const m=h*d-u*p;if(m<=0&&p-h>=0&&u-d>=0)return Qa.subVectors(r,i),a=(p-h)/(p-h+(u-d)),e.copy(i).addScaledVector(Qa,a);const f=1/(m+_+g);return o=_*f,a=g*f,e.copy(n).addScaledVector(bi,o).addScaledVector(Ei,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Us={h:0,s:0,l:0};function Kr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=ya(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Kr(o,r,t+1/3),this.g=Kr(o,r,t),this.b=Kr(o,r,t-1/3)}return ue.toWorkingColorSpace(this,i),this}setStyle(t,e=te){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=te){const n=_l[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=te){return ue.fromWorkingColorSpace(ke.copy(this),t),Math.round(Qt(ke.r*255,0,255))*65536+Math.round(Qt(ke.g*255,0,255))*256+Math.round(Qt(ke.b*255,0,255))}getHexString(t=te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(ke.copy(this),e);const n=ke.r,i=ke.g,r=ke.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case n:c=(i-r)/p+(i<r?6:0);break;case i:c=(r-n)/p+2;break;case r:c=(n-i)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=te){ue.fromWorkingColorSpace(ke.copy(this),t);const e=ke.r,n=ke.g,i=ke.b;return t!==te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Us);const n=fs(Wn.h,Us.h,e),i=fs(Wn.s,Us.s,e),r=fs(Wn.l,Us.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new Ut;Ut.NAMES=_l;let xu=0;class zn extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Tn(),this.name="",this.type="Material",this.blending=zi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=So,this.blendDst=wo,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=za,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==So&&(n.blendSrc=this.blendSrc),this.blendDst!==wo&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==za&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ce extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new A,Fs=new Y;let Mu=0;class hn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oa,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fs.fromBufferAttribute(this,e),Fs.applyMatrix3(t),this.setXY(e,Fs.x,Fs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oa&&(t.usage=this.usage),t}}class vl extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xl extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Kt extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let yu=0;const rn=new _e,Zr=new Le,Ci=new A,Qe=new pi,ns=new pi,Ue=new A;class be extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pl(t)?xl:vl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return Zr.lookAt(t),Zr.updateMatrix(),this.applyMatrix4(Zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ns.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(Qe.min,ns.min),Qe.expandByPoint(Ue),Ue.addVectors(Qe.max,ns.max),Qe.expandByPoint(Ue)):(Qe.expandByPoint(ns.min),Qe.expandByPoint(ns.max))}Qe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ue.fromBufferAttribute(a,l),c&&(Ci.fromBufferAttribute(t,l),Ue.add(Ci)),i=Math.max(i,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new A,c[I]=new A;const l=new A,h=new A,p=new A,g=new Y,u=new Y,d=new Y,_=new A,m=new A;function f(I,E,T){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,E),p.fromBufferAttribute(n,T),g.fromBufferAttribute(r,I),u.fromBufferAttribute(r,E),d.fromBufferAttribute(r,T),h.sub(l),p.sub(l),u.sub(g),d.sub(g);const F=1/(u.x*d.y-d.x*u.y);isFinite(F)&&(_.copy(h).multiplyScalar(d.y).addScaledVector(p,-u.y).multiplyScalar(F),m.copy(p).multiplyScalar(u.x).addScaledVector(h,-d.x).multiplyScalar(F),a[I].add(_),a[E].add(_),a[T].add(_),c[I].add(m),c[E].add(m),c[T].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,E=M.length;I<E;++I){const T=M[I],F=T.start,K=T.count;for(let Z=F,q=F+K;Z<q;Z+=3)f(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}const x=new A,v=new A,S=new A,y=new A;function C(I){S.fromBufferAttribute(i,I),y.copy(S);const E=a[I];x.copy(E),x.sub(S.multiplyScalar(S.dot(E))).normalize(),v.crossVectors(y,E);const F=v.dot(c[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,F)}for(let I=0,E=M.length;I<E;++I){const T=M[I],F=T.start,K=T.count;for(let Z=F,q=F+K;Z<q;Z+=3)C(t.getX(Z+0)),C(t.getX(Z+1)),C(t.getX(Z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,u=n.count;g<u;g++)n.setXYZ(g,0,0,0);const i=new A,r=new A,o=new A,a=new A,c=new A,l=new A,h=new A,p=new A;if(t)for(let g=0,u=t.count;g<u;g+=3){const d=t.getX(g+0),_=t.getX(g+1),m=t.getX(g+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),p.subVectors(i,r),h.cross(p),a.fromBufferAttribute(n,d),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let g=0,u=e.count;g<u;g+=3)i.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),h.subVectors(o,r),p.subVectors(i,r),h.cross(p),n.setXYZ(g+0,h.x,h.y,h.z),n.setXYZ(g+1,h.x,h.y,h.z),n.setXYZ(g+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,p=a.normalized,g=new l.constructor(c.length*h);let u=0,d=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?u=c[_]*a.data.stride+a.offset:u=c[_]*h;for(let f=0;f<h;f++)g[d++]=l[u++]}return new hn(g,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){const g=l[h],u=t(g,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let p=0,g=l.length;p<g;p++){const u=l[p];h.push(u.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],p=r[l];for(let g=0,u=p.length;g<u;g++)h.push(p[g].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tc=new _e,Qn=new wa,Os=new mi,ec=new A,Bs=new A,zs=new A,ks=new A,$r=new A,Hs=new A,nc=new A,Vs=new A;class P extends Le{constructor(t=new be,e=new ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Hs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],p=r[c];h!==0&&($r.fromBufferAttribute(p,t),o?Hs.addScaledVector($r,h):Hs.addScaledVector($r.sub(e),h))}e.add(Hs)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(r),Qn.copy(t.ray).recast(t.near),!(Os.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(Os,ec)===null||Qn.origin.distanceToSquared(ec)>(t.far-t.near)**2))&&(tc.copy(r).invert(),Qn.copy(t.ray).applyMatrix4(tc),!(n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,g=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,_=g.length;d<_;d++){const m=g[d],f=o[m.materialIndex],M=Math.max(m.start,u.start),x=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let v=M,S=x;v<S;v+=3){const y=a.getX(v),C=a.getX(v+1),I=a.getX(v+2);i=Gs(this,f,t,n,l,h,p,y,C,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const d=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=d,f=_;m<f;m+=3){const M=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);i=Gs(this,o,t,n,l,h,p,M,x,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,_=g.length;d<_;d++){const m=g[d],f=o[m.materialIndex],M=Math.max(m.start,u.start),x=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let v=M,S=x;v<S;v+=3){const y=v,C=v+1,I=v+2;i=Gs(this,f,t,n,l,h,p,y,C,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const d=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let m=d,f=_;m<f;m+=3){const M=m,x=m+1,v=m+2;i=Gs(this,o,t,n,l,h,p,M,x,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Su(s,t,e,n,i,r,o,a){let c;if(t.side===We?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===On,a),c===null)return null;Vs.copy(a),Vs.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Vs);return l<e.near||l>e.far?null:{distance:l,point:Vs.clone(),object:s}}function Gs(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Bs),s.getVertexPosition(c,zs),s.getVertexPosition(l,ks);const h=Su(s,t,e,n,Bs,zs,ks,nc);if(h){const p=new A;cn.getBarycoord(nc,Bs,zs,ks,p),i&&(h.uv=cn.getInterpolatedAttribute(i,a,c,l,p,new Y)),r&&(h.uv1=cn.getInterpolatedAttribute(r,a,c,l,p,new Y)),o&&(h.normal=cn.getInterpolatedAttribute(o,a,c,l,p,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const g={a,b:c,c:l,normal:new A,materialIndex:0};cn.getNormal(Bs,zs,ks,g.normal),h.face=g,h.barycoord=p}return h}class ie extends be{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],p=[];let g=0,u=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,i,o,2),d("x","z","y",1,-1,t,n,-e,i,o,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(p,2));function d(_,m,f,M,x,v,S,y,C,I,E){const T=v/C,F=S/I,K=v/2,Z=S/2,q=y/2,at=C+1,Q=I+1;let pt=0,X=0;const dt=new A;for(let Mt=0;Mt<Q;Mt++){const Ct=Mt*F-Z;for(let Gt=0;Gt<at;Gt++){const ee=Gt*T-K;dt[_]=ee*M,dt[m]=Ct*x,dt[f]=q,l.push(dt.x,dt.y,dt.z),dt[_]=0,dt[m]=0,dt[f]=y>0?1:-1,h.push(dt.x,dt.y,dt.z),p.push(Gt/C),p.push(1-Mt/I),pt+=1}}for(let Mt=0;Mt<I;Mt++)for(let Ct=0;Ct<C;Ct++){const Gt=g+Ct+at*Mt,ee=g+Ct+at*(Mt+1),st=g+(Ct+1)+at*(Mt+1),J=g+(Ct+1)+at*Mt;c.push(Gt,ee,J),c.push(ee,st,J),X+=6}a.addGroup(u,X,E),u+=X,g+=pt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ie(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ye(s){const t={};for(let e=0;e<s.length;e++){const n=Zi(s[e]);for(const i in n)t[i]=n[i]}return t}function wu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ml(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const Tu={clone:Zi,merge:Ye};var bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bu,this.fragmentShader=Eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zi(t.uniforms),this.uniformsGroups=wu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class yl extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Un}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new A,ic=new Y,sc=new Y;class an extends yl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,ic,sc),e.subVectors(sc,ic)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ds*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ai=-90,Ri=1;class Cu extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new an(Ai,Ri,t,e);i.layers=this.layers,this.add(i);const r=new an(Ai,Ri,t,e);r.layers=this.layers,this.add(r);const o=new an(Ai,Ri,t,e);o.layers=this.layers,this.add(o);const a=new an(Ai,Ri,t,e);a.layers=this.layers,this.add(a);const c=new an(Ai,Ri,t,e);c.layers=this.layers,this.add(c);const l=new an(Ai,Ri,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,p=t.getRenderTarget(),g=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(p,g,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}}class Sl extends Be{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Wi,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Au extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Sl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ie(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Yn});r.uniforms.tEquirect.value=e;const o=new P(i,r),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=ln),new Cu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class Ft extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ru={type:"move"};class Jr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],g=h.position.distanceTo(p.position),u=.02,d=.005;l.inputState.pinching&&g>u+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&g<=u-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ru)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class wl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new wl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Pu extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Iu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=oa,this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qe=new A;class vr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),i=ve(i,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new vr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ce extends zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Pi;const is=new A,Ii=new A,Li=new A,Ni=new Y,ss=new Y,Tl=new _e,Ws=new A,rs=new A,Xs=new A,rc=new Y,jr=new Y,oc=new Y;class Ae extends Le{constructor(t=new Ce){if(super(),this.isSprite=!0,this.type="Sprite",Pi===void 0){Pi=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Iu(e,5);Pi.setIndex([0,1,2,0,2,3]),Pi.setAttribute("position",new vr(n,3,0,!1)),Pi.setAttribute("uv",new vr(n,2,3,!1))}this.geometry=Pi,this.material=t,this.center=new Y(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ii.setFromMatrixScale(this.matrixWorld),Tl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Li.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ii.multiplyScalar(-Li.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;qs(Ws.set(-.5,-.5,0),Li,o,Ii,i,r),qs(rs.set(.5,-.5,0),Li,o,Ii,i,r),qs(Xs.set(.5,.5,0),Li,o,Ii,i,r),rc.set(0,0),jr.set(1,0),oc.set(1,1);let a=t.ray.intersectTriangle(Ws,rs,Xs,!1,is);if(a===null&&(qs(rs.set(-.5,.5,0),Li,o,Ii,i,r),jr.set(0,1),a=t.ray.intersectTriangle(Ws,Xs,rs,!1,is),a===null))return;const c=t.ray.origin.distanceTo(is);c<t.near||c>t.far||e.push({distance:c,point:is.clone(),uv:cn.getInterpolation(is,Ws,rs,Xs,rc,jr,oc,new Y),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function qs(s,t,e,n,i,r){Ni.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ss.x=r*Ni.x-i*Ni.y,ss.y=i*Ni.x+r*Ni.y):ss.copy(Ni),s.copy(t),s.x+=ss.x,s.y+=ss.y,s.applyMatrix4(Tl)}class Lu extends Be{constructor(t=null,e=1,n=1,i,r,o,a,c,l=tn,h=tn,p,g){super(null,o,a,c,l,h,i,r,p,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ac extends hn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Di=new _e,cc=new _e,Ys=[],lc=new pi,Nu=new _e,os=new P,as=new mi;class zg extends P{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ac(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Nu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Di),lc.copy(t.boundingBox).applyMatrix4(Di),this.boundingBox.union(lc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Di),as.copy(t.boundingSphere).applyMatrix4(Di),this.boundingSphere.union(as)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(n),t.ray.intersectsSphere(as)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Di),cc.multiplyMatrices(n,Di),os.matrixWorld=cc,os.raycast(t,Ys);for(let o=0,a=Ys.length;o<a;o++){const c=Ys[o];c.instanceId=r,c.object=this,e.push(c)}Ys.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ac(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lu(new Float32Array(i*this.count),i,this.count,ga,wn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Qr=new A,Du=new A,Uu=new $t;class si{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Qr.subVectors(n,e).cross(Du.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Qr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Uu.getNormalMatrix(t),i=this.coplanarPoint(Qr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ti=new mi,Ks=new A;class Ta{constructor(t=new si,e=new si,n=new si,i=new si,r=new si,o=new si){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],p=i[6],g=i[7],u=i[8],d=i[9],_=i[10],m=i[11],f=i[12],M=i[13],x=i[14],v=i[15];if(n[0].setComponents(c-r,g-l,m-u,v-f).normalize(),n[1].setComponents(c+r,g+l,m+u,v+f).normalize(),n[2].setComponents(c+o,g+h,m+d,v+M).normalize(),n[3].setComponents(c-o,g-h,m-d,v-M).normalize(),n[4].setComponents(c-a,g-p,m-_,v-x).normalize(),e===Un)n[5].setComponents(c+a,g+p,m+_,v+x).normalize();else if(e===_r)n[5].setComponents(a,p,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(t){return ti.center.set(0,0,0),ti.radius=.7071067811865476,ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ks.x=i.normal.x>0?t.max.x:t.min.x,Ks.y=i.normal.y>0?t.max.y:t.min.y,Ks.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ks)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bl extends zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const xr=new A,Mr=new A,hc=new _e,cs=new wa,Zs=new mi,to=new A,uc=new A;class Fu extends Le{constructor(t=new be,e=new bl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)xr.fromBufferAttribute(e,i-1),Mr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=xr.distanceTo(Mr);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(i),Zs.radius+=r,t.ray.intersectsSphere(Zs)===!1)return;hc.copy(i).invert(),cs.copy(t.ray).applyMatrix4(hc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,g=n.attributes.position;if(h!==null){const u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=u,m=d-1;_<m;_+=l){const f=h.getX(_),M=h.getX(_+1),x=$s(this,t,cs,c,f,M,_);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(d-1),m=h.getX(u),f=$s(this,t,cs,c,_,m,d-1);f&&e.push(f)}}else{const u=Math.max(0,o.start),d=Math.min(g.count,o.start+o.count);for(let _=u,m=d-1;_<m;_+=l){const f=$s(this,t,cs,c,_,_+1,_);f&&e.push(f)}if(this.isLineLoop){const _=$s(this,t,cs,c,d-1,u,d-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function $s(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(xr.fromBufferAttribute(a,i),Mr.fromBufferAttribute(a,r),e.distanceSqToSegment(xr,Mr,to,uc)>n)return;to.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(to);if(!(l<t.near||l>t.far))return{distance:l,point:uc.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const dc=new A,fc=new A;class Ou extends Fu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)dc.fromBufferAttribute(e,i),fc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+dc.distanceTo(fc);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bu extends zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const pc=new _e,aa=new wa,Js=new mi,js=new A;class kg extends Le{constructor(t=new be,e=new Bu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(i),Js.radius+=r,t.ray.intersectsSphere(Js)===!1)return;pc.copy(i).invert(),aa.copy(t.ray).applyMatrix4(pc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,p=n.attributes.position;if(l!==null){const g=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let d=g,_=u;d<_;d++){const m=l.getX(d);js.fromBufferAttribute(p,m),mc(js,m,c,i,t,e,this)}}else{const g=Math.max(0,o.start),u=Math.min(p.count,o.start+o.count);for(let d=g,_=u;d<_;d++)js.fromBufferAttribute(p,d),mc(js,d,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function mc(s,t,e,n,i,r,o){const a=aa.distanceSqToPoint(s);if(a<e){const c=new A;aa.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class le extends Be{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class El extends Be{constructor(t,e,n,i,r,o,a,c,l,h=ki){if(h!==ki&&h!==Yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ki&&(n=ui),n===void 0&&h===Yi&&(n=qi),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:tn,this.minFilter=c!==void 0?c:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class En{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],g=n[i+1]-h,u=(o-h)/g;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new Y:new A);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new A,i=[],r=[],o=[],a=new A,c=new _e;for(let u=0;u<=t;u++){const d=u/t;i[u]=this.getTangentAt(d,new A)}r[0]=new A,o[0]=new A;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),p=Math.abs(i[0].y),g=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),g<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();const d=Math.acos(Qt(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,d))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Qt(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(i[d],u*d)),o[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ba extends En{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Y){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),g=c-this.aX,u=l-this.aY;c=g*h-u*p+this.aX,l=g*p+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class zu extends ba{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ea(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,p){let g=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+p)+(c-a)/p;g*=h,u*=h,i(o,a,g,u)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Qs=new A,eo=new Ea,no=new Ea,io=new Ea;class Dn extends En{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Qs.subVectors(i[0],i[1]).add(i[0]),l=Qs);const p=i[a%r],g=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Qs.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Qs),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let d=Math.pow(l.distanceToSquared(p),u),_=Math.pow(p.distanceToSquared(g),u),m=Math.pow(g.distanceToSquared(h),u);_<1e-4&&(_=1),d<1e-4&&(d=_),m<1e-4&&(m=_),eo.initNonuniformCatmullRom(l.x,p.x,g.x,h.x,d,_,m),no.initNonuniformCatmullRom(l.y,p.y,g.y,h.y,d,_,m),io.initNonuniformCatmullRom(l.z,p.z,g.z,h.z,d,_,m)}else this.curveType==="catmullrom"&&(eo.initCatmullRom(l.x,p.x,g.x,h.x,this.tension),no.initCatmullRom(l.y,p.y,g.y,h.y,this.tension),io.initCatmullRom(l.z,p.z,g.z,h.z,this.tension));return n.set(eo.calc(c),no.calc(c),io.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function gc(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function ku(s,t){const e=1-s;return e*e*t}function Hu(s,t){return 2*(1-s)*s*t}function Vu(s,t){return s*s*t}function ps(s,t,e,n){return ku(s,t)+Hu(s,e)+Vu(s,n)}function Gu(s,t){const e=1-s;return e*e*e*t}function Wu(s,t){const e=1-s;return 3*e*e*s*t}function Xu(s,t){return 3*(1-s)*s*s*t}function qu(s,t){return s*s*s*t}function ms(s,t,e,n,i){return Gu(s,t)+Wu(s,e)+Xu(s,n)+qu(s,i)}class Cl extends En{constructor(t=new Y,e=new Y,n=new Y,i=new Y){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Y){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ms(t,i.x,r.x,o.x,a.x),ms(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yu extends En{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ms(t,i.x,r.x,o.x,a.x),ms(t,i.y,r.y,o.y,a.y),ms(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Al extends En{constructor(t=new Y,e=new Y){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Y){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ku extends En{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rl extends En{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ps(t,i.x,r.x,o.x),ps(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pl extends En{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ps(t,i.x,r.x,o.x),ps(t,i.y,r.y,o.y),ps(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Il extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Y){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],p=i[o>i.length-3?i.length-1:o+2];return n.set(gc(a,c.x,l.x,h.x,p.x),gc(a,c.y,l.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Y().fromArray(i))}return this}}var yr=Object.freeze({__proto__:null,ArcCurve:zu,CatmullRomCurve3:Dn,CubicBezierCurve:Cl,CubicBezierCurve3:Yu,EllipseCurve:ba,LineCurve:Al,LineCurve3:Ku,QuadraticBezierCurve:Rl,QuadraticBezierCurve3:Pl,SplineCurve:Il});class Zu extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new yr[i.type]().fromJSON(i))}return this}}class ca extends Zu{constructor(t){super(),this.type="Path",this.currentPoint=new Y,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Al(this.currentPoint.clone(),new Y(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Rl(this.currentPoint.clone(),new Y(t,e),new Y(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Cl(this.currentPoint.clone(),new Y(t,e),new Y(n,i),new Y(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Il(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new ba(t,e,n,i,r,o,a,c);if(this.curves.length>0){const p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class vn extends be{constructor(t=[new Y(0,-.5),new Y(.5,0),new Y(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Qt(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,p=new A,g=new Y,u=new A,d=new A,_=new A;let m=0,f=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,u.x=f*1,u.y=-m,u.z=f*0,_.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,u.x=f*1,u.y=-m,u.z=f*0,d.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),c.push(u.x,u.y,u.z),_.copy(d)}for(let M=0;M<=e;M++){const x=n+M*h*i,v=Math.sin(x),S=Math.cos(x);for(let y=0;y<=t.length-1;y++){p.x=t[y].x*v,p.y=t[y].y,p.z=t[y].x*S,o.push(p.x,p.y,p.z),g.x=M/e,g.y=y/(t.length-1),a.push(g.x,g.y);const C=c[3*y+0]*v,I=c[3*y+1],E=c[3*y+0]*S;l.push(C,I,E)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const v=x+M*t.length,S=v,y=v+t.length,C=v+t.length+1,I=v+1;r.push(S,y,I),r.push(C,I,y)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.points,t.segments,t.phiStart,t.phiLength)}}class Ll extends vn{constructor(t=1,e=1,n=4,i=8){const r=new ca;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Ll(t.radius,t.length,t.capSegments,t.radialSegments)}}class Sr extends be{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new A,h=new Y;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,g=3;p<=e;p++,g+=3){const u=n+p/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[g]/t+1)/2,h.y=(o[g+1]/t+1)/2,c.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Nt extends be{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],p=[],g=[],u=[];let d=0;const _=[],m=n/2;let f=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(u,2));function M(){const v=new A,S=new A;let y=0;const C=(e-t)/n;for(let I=0;I<=r;I++){const E=[],T=I/r,F=T*(e-t)+t;for(let K=0;K<=i;K++){const Z=K/i,q=Z*c+a,at=Math.sin(q),Q=Math.cos(q);S.x=F*at,S.y=-T*n+m,S.z=F*Q,p.push(S.x,S.y,S.z),v.set(at,C,Q).normalize(),g.push(v.x,v.y,v.z),u.push(Z,1-T),E.push(d++)}_.push(E)}for(let I=0;I<i;I++)for(let E=0;E<r;E++){const T=_[E][I],F=_[E+1][I],K=_[E+1][I+1],Z=_[E][I+1];(t>0||E!==0)&&(h.push(T,F,Z),y+=3),(e>0||E!==r-1)&&(h.push(F,K,Z),y+=3)}l.addGroup(f,y,0),f+=y}function x(v){const S=d,y=new Y,C=new A;let I=0;const E=v===!0?t:e,T=v===!0?1:-1;for(let K=1;K<=i;K++)p.push(0,m*T,0),g.push(0,T,0),u.push(.5,.5),d++;const F=d;for(let K=0;K<=i;K++){const q=K/i*c+a,at=Math.cos(q),Q=Math.sin(q);C.x=E*Q,C.y=m*T,C.z=E*at,p.push(C.x,C.y,C.z),g.push(0,T,0),y.x=at*.5+.5,y.y=Q*.5*T+.5,u.push(y.x,y.y),d++}for(let K=0;K<i;K++){const Z=S+K,q=F+K;v===!0?h.push(q,q+1,Z):h.push(q+1,q,Z),I+=3}l.addGroup(f,I,v===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ve extends Nt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ve(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ts extends be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new A,v=new A,S=new A;for(let y=0;y<e.length;y+=3)u(e[y+0],x),u(e[y+1],v),u(e[y+2],S),c(x,v,S,M)}function c(M,x,v,S){const y=S+1,C=[];for(let I=0;I<=y;I++){C[I]=[];const E=M.clone().lerp(v,I/y),T=x.clone().lerp(v,I/y),F=y-I;for(let K=0;K<=F;K++)K===0&&I===y?C[I][K]=E:C[I][K]=E.clone().lerp(T,K/F)}for(let I=0;I<y;I++)for(let E=0;E<2*(y-I)-1;E++){const T=Math.floor(E/2);E%2===0?(g(C[I][T+1]),g(C[I+1][T]),g(C[I][T])):(g(C[I][T+1]),g(C[I+1][T+1]),g(C[I+1][T]))}}function l(M){const x=new A;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(M),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const M=new A;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const v=m(M)/2/Math.PI+.5,S=f(M)/Math.PI+.5;o.push(v,1-S)}d(),p()}function p(){for(let M=0;M<o.length;M+=6){const x=o[M+0],v=o[M+2],S=o[M+4],y=Math.max(x,v,S),C=Math.min(x,v,S);y>.9&&C<.1&&(x<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function g(M){r.push(M.x,M.y,M.z)}function u(M,x){const v=M*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function d(){const M=new A,x=new A,v=new A,S=new A,y=new Y,C=new Y,I=new Y;for(let E=0,T=0;E<r.length;E+=9,T+=6){M.set(r[E+0],r[E+1],r[E+2]),x.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),y.set(o[T+0],o[T+1]),C.set(o[T+2],o[T+3]),I.set(o[T+4],o[T+5]),S.copy(M).add(x).add(v).divideScalar(3);const F=m(S);_(y,T+0,M,F),_(C,T+2,x,F),_(I,T+4,v,F)}}function _(M,x,v,S){S<0&&M.x===1&&(o[x]=M.x-1),v.x===0&&v.z===0&&(o[x]=S/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ts(t.vertices,t.indices,t.radius,t.details)}}class ai extends Ts{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ai(t.radius,t.detail)}}class Ge extends ca{constructor(t){super(t),this.uuid=Tn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new ca().fromJSON(i))}return this}}class $u{static triangulate(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let o=Nl(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let c,l,h,p,g,u,d;if(i&&(o=ed(t,e,o,n)),t.length>80*n){c=h=t[0],l=p=t[1];for(let _=n;_<r;_+=n)g=t[_],u=t[_+1],g<c&&(c=g),u<l&&(l=u),g>h&&(h=g),u>p&&(p=u);d=Math.max(h-c,p-l),d=d!==0?32767/d:0}return xs(o,a,n,c,l,d,0),a}}function Nl(s,t,e,n,i){let r,o;if(i===dd(s,t,e,n)>0)for(r=t;r<e;r+=n)o=_c(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=_c(r,s[r],s[r+1],o);return o&&br(o,o.next)&&(ys(o),o=o.next),o}function fi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(br(e,e.next)||Te(e.prev,e,e.next)===0)){if(ys(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xs(s,t,e,n,i,r,o){if(!s)return;!o&&r&&od(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?ju(s,n,i,r):Ju(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),ys(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Qu(fi(s),t,e),xs(s,t,e,n,i,r,2)):o===2&&td(s,t,e,n,i,r):xs(fi(s),t,e,n,i,r,1);break}}}function Ju(s){const t=s.prev,e=s,n=s.next;if(Te(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,p=a<c?a<l?a:l:c<l?c:l,g=i>r?i>o?i:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l;let d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=g&&d.y>=p&&d.y<=u&&Oi(i,a,r,c,o,l,d.x,d.y)&&Te(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function ju(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Te(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,p=r.y,g=o.y,u=a<c?a<l?a:l:c<l?c:l,d=h<p?h<g?h:g:p<g?p:g,_=a>c?a>l?a:l:c>l?c:l,m=h>p?h>g?h:g:p>g?p:g,f=la(u,d,t,e,n),M=la(_,m,t,e,n);let x=s.prevZ,v=s.nextZ;for(;x&&x.z>=f&&v&&v.z<=M;){if(x.x>=u&&x.x<=_&&x.y>=d&&x.y<=m&&x!==i&&x!==o&&Oi(a,h,c,p,l,g,x.x,x.y)&&Te(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=u&&v.x<=_&&v.y>=d&&v.y<=m&&v!==i&&v!==o&&Oi(a,h,c,p,l,g,v.x,v.y)&&Te(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=f;){if(x.x>=u&&x.x<=_&&x.y>=d&&x.y<=m&&x!==i&&x!==o&&Oi(a,h,c,p,l,g,x.x,x.y)&&Te(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=M;){if(v.x>=u&&v.x<=_&&v.y>=d&&v.y<=m&&v!==i&&v!==o&&Oi(a,h,c,p,l,g,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Qu(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!br(i,r)&&Dl(i,n,n.next,r)&&Ms(i,r)&&Ms(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ys(n),ys(n.next),n=s=r),n=n.next}while(n!==s);return fi(n)}function td(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ld(o,a)){let c=Ul(o,a);o=fi(o,o.next),c=fi(c,c.next),xs(o,t,e,n,i,r,0),xs(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function ed(s,t,e,n){const i=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Nl(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(cd(l));for(i.sort(nd),r=0;r<i.length;r++)e=id(i[r],e);return e}function nd(s,t){return s.x-t.x}function id(s,t){const e=sd(s,t);if(!e)return t;const n=Ul(e,s);return fi(n,n.next),fi(e,e.next)}function sd(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const g=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=r&&g>n&&(n=g,i=e.x<e.next.x?e:e.next,g===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,p;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Oi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(p=Math.abs(o-e.y)/(r-e.x),Ms(e,s)&&(p<h||p===h&&(e.x>i.x||e.x===i.x&&rd(i,e)))&&(i=e,h=p)),e=e.next;while(e!==a);return i}function rd(s,t){return Te(s.prev,s,t.prev)<0&&Te(t.next,s,s.next)<0}function od(s,t,e,n){let i=s;do i.z===0&&(i.z=la(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ad(i)}function ad(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function la(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function cd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Oi(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function ld(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!hd(s,t)&&(Ms(s,t)&&Ms(t,s)&&ud(s,t)&&(Te(s.prev,s,t.prev)||Te(s,t.prev,t))||br(s,t)&&Te(s.prev,s,s.next)>0&&Te(t.prev,t,t.next)>0)}function Te(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function br(s,t){return s.x===t.x&&s.y===t.y}function Dl(s,t,e,n){const i=er(Te(s,t,e)),r=er(Te(s,t,n)),o=er(Te(e,n,s)),a=er(Te(e,n,t));return!!(i!==r&&o!==a||i===0&&tr(s,e,t)||r===0&&tr(s,n,t)||o===0&&tr(e,s,n)||a===0&&tr(e,t,n))}function tr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function er(s){return s>0?1:s<0?-1:0}function hd(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Dl(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ms(s,t){return Te(s.prev,s,s.next)<0?Te(s,t,s.next)>=0&&Te(s,s.prev,t)>=0:Te(s,t,s.prev)<0||Te(s,s.next,t)<0}function ud(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ul(s,t){const e=new ha(s.i,s.x,s.y),n=new ha(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _c(s,t,e,n){const i=new ha(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ys(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ha(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dd(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Zn{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Zn.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];vc(t),xc(n,t);let o=t.length;e.forEach(vc);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,xc(n,e[c]);const a=$u.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function vc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function xc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Ze extends be{constructor(t=new Ge([new Y(.5,.5),new Y(-.5,.5),new Y(-.5,-.5),new Y(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Kt(i,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1;let g=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:fd;let x,v=!1,S,y,C,I;f&&(x=f.getSpacedPoints(h),v=!0,g=!1,S=f.computeFrenetFrames(h,!1),y=new A,C=new A,I=new A),g||(m=0,u=0,d=0,_=0);const E=a.extractPoints(l);let T=E.shape;const F=E.holes;if(!Zn.isClockWise(T)){T=T.reverse();for(let ht=0,ct=F.length;ht<ct;ht++){const N=F[ht];Zn.isClockWise(N)&&(F[ht]=N.reverse())}}const Z=Zn.triangulateShape(T,F),q=T;for(let ht=0,ct=F.length;ht<ct;ht++){const N=F[ht];T=T.concat(N)}function at(ht,ct,N){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(ct,N)}const Q=T.length,pt=Z.length;function X(ht,ct,N){let Pt,ut,yt;const _t=ht.x-ct.x,Bt=ht.y-ct.y,vt=N.x-ht.x,L=N.y-ht.y,b=_t*_t+Bt*Bt,V=_t*L-Bt*vt;if(Math.abs(V)>Number.EPSILON){const it=Math.sqrt(b),lt=Math.sqrt(vt*vt+L*L),tt=ct.x-Bt/it,bt=ct.y+_t/it,gt=N.x-L/lt,wt=N.y+vt/lt,Xt=((gt-tt)*L-(wt-bt)*vt)/(_t*L-Bt*vt);Pt=tt+_t*Xt-ht.x,ut=bt+Bt*Xt-ht.y;const ft=Pt*Pt+ut*ut;if(ft<=2)return new Y(Pt,ut);yt=Math.sqrt(ft/2)}else{let it=!1;_t>Number.EPSILON?vt>Number.EPSILON&&(it=!0):_t<-Number.EPSILON?vt<-Number.EPSILON&&(it=!0):Math.sign(Bt)===Math.sign(L)&&(it=!0),it?(Pt=-Bt,ut=_t,yt=Math.sqrt(b)):(Pt=_t,ut=Bt,yt=Math.sqrt(b/2))}return new Y(Pt/yt,ut/yt)}const dt=[];for(let ht=0,ct=q.length,N=ct-1,Pt=ht+1;ht<ct;ht++,N++,Pt++)N===ct&&(N=0),Pt===ct&&(Pt=0),dt[ht]=X(q[ht],q[N],q[Pt]);const Mt=[];let Ct,Gt=dt.concat();for(let ht=0,ct=F.length;ht<ct;ht++){const N=F[ht];Ct=[];for(let Pt=0,ut=N.length,yt=ut-1,_t=Pt+1;Pt<ut;Pt++,yt++,_t++)yt===ut&&(yt=0),_t===ut&&(_t=0),Ct[Pt]=X(N[Pt],N[yt],N[_t]);Mt.push(Ct),Gt=Gt.concat(Ct)}for(let ht=0;ht<m;ht++){const ct=ht/m,N=u*Math.cos(ct*Math.PI/2),Pt=d*Math.sin(ct*Math.PI/2)+_;for(let ut=0,yt=q.length;ut<yt;ut++){const _t=at(q[ut],dt[ut],Pt);nt(_t.x,_t.y,-N)}for(let ut=0,yt=F.length;ut<yt;ut++){const _t=F[ut];Ct=Mt[ut];for(let Bt=0,vt=_t.length;Bt<vt;Bt++){const L=at(_t[Bt],Ct[Bt],Pt);nt(L.x,L.y,-N)}}}const ee=d+_;for(let ht=0;ht<Q;ht++){const ct=g?at(T[ht],Gt[ht],ee):T[ht];v?(C.copy(S.normals[0]).multiplyScalar(ct.x),y.copy(S.binormals[0]).multiplyScalar(ct.y),I.copy(x[0]).add(C).add(y),nt(I.x,I.y,I.z)):nt(ct.x,ct.y,0)}for(let ht=1;ht<=h;ht++)for(let ct=0;ct<Q;ct++){const N=g?at(T[ct],Gt[ct],ee):T[ct];v?(C.copy(S.normals[ht]).multiplyScalar(N.x),y.copy(S.binormals[ht]).multiplyScalar(N.y),I.copy(x[ht]).add(C).add(y),nt(I.x,I.y,I.z)):nt(N.x,N.y,p/h*ht)}for(let ht=m-1;ht>=0;ht--){const ct=ht/m,N=u*Math.cos(ct*Math.PI/2),Pt=d*Math.sin(ct*Math.PI/2)+_;for(let ut=0,yt=q.length;ut<yt;ut++){const _t=at(q[ut],dt[ut],Pt);nt(_t.x,_t.y,p+N)}for(let ut=0,yt=F.length;ut<yt;ut++){const _t=F[ut];Ct=Mt[ut];for(let Bt=0,vt=_t.length;Bt<vt;Bt++){const L=at(_t[Bt],Ct[Bt],Pt);v?nt(L.x,L.y+x[h-1].y,x[h-1].x+N):nt(L.x,L.y,p+N)}}}st(),J();function st(){const ht=i.length/3;if(g){let ct=0,N=Q*ct;for(let Pt=0;Pt<pt;Pt++){const ut=Z[Pt];Lt(ut[2]+N,ut[1]+N,ut[0]+N)}ct=h+m*2,N=Q*ct;for(let Pt=0;Pt<pt;Pt++){const ut=Z[Pt];Lt(ut[0]+N,ut[1]+N,ut[2]+N)}}else{for(let ct=0;ct<pt;ct++){const N=Z[ct];Lt(N[2],N[1],N[0])}for(let ct=0;ct<pt;ct++){const N=Z[ct];Lt(N[0]+Q*h,N[1]+Q*h,N[2]+Q*h)}}n.addGroup(ht,i.length/3-ht,0)}function J(){const ht=i.length/3;let ct=0;ot(q,ct),ct+=q.length;for(let N=0,Pt=F.length;N<Pt;N++){const ut=F[N];ot(ut,ct),ct+=ut.length}n.addGroup(ht,i.length/3-ht,1)}function ot(ht,ct){let N=ht.length;for(;--N>=0;){const Pt=N;let ut=N-1;ut<0&&(ut=ht.length-1);for(let yt=0,_t=h+m*2;yt<_t;yt++){const Bt=Q*yt,vt=Q*(yt+1),L=ct+Pt+Bt,b=ct+ut+Bt,V=ct+ut+vt,it=ct+Pt+vt;Zt(L,b,V,it)}}}function nt(ht,ct,N){c.push(ht),c.push(ct),c.push(N)}function Lt(ht,ct,N){It(ht),It(ct),It(N);const Pt=i.length/3,ut=M.generateTopUV(n,i,Pt-3,Pt-2,Pt-1);ne(ut[0]),ne(ut[1]),ne(ut[2])}function Zt(ht,ct,N,Pt){It(ht),It(ct),It(Pt),It(ct),It(N),It(Pt);const ut=i.length/3,yt=M.generateSideWallUV(n,i,ut-6,ut-3,ut-2,ut-1);ne(yt[0]),ne(yt[1]),ne(yt[3]),ne(yt[1]),ne(yt[2]),ne(yt[3])}function It(ht){i.push(c[ht*3+0]),i.push(c[ht*3+1]),i.push(c[ht*3+2])}function ne(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new yr[i.type]().fromJSON(i)),new Ze(n,t.options)}}const fd={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new Y(r,o),new Y(a,c),new Y(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],p=t[n*3+2],g=t[i*3],u=t[i*3+1],d=t[i*3+2],_=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Y(o,1-c),new Y(l,1-p),new Y(g,1-d),new Y(_,1-f)]:[new Y(a,1-c),new Y(h,1-p),new Y(u,1-d),new Y(m,1-f)]}};function pd(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Fl extends Ts{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fl(t.radius,t.detail)}}class ge extends Ts{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ge(t.radius,t.detail)}}class Me extends be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,p=t/a,g=e/c,u=[],d=[],_=[],m=[];for(let f=0;f<h;f++){const M=f*g-o;for(let x=0;x<l;x++){const v=x*p-r;d.push(v,-M,0),_.push(0,0,1),m.push(x/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<a;M++){const x=M+l*f,v=M+l*(f+1),S=M+1+l*(f+1),y=M+1+l*f;u.push(x,v,y),u.push(v,S,y)}this.setIndex(u),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.width,t.height,t.widthSegments,t.heightSegments)}}class wr extends be{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let p=t;const g=(e-t)/i,u=new A,d=new Y;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const f=r+m/n*o;u.x=p*Math.cos(f),u.y=p*Math.sin(f),c.push(u.x,u.y,u.z),l.push(0,0,1),d.x=(u.x/e+1)/2,d.y=(u.y/e+1)/2,h.push(d.x,d.y)}p+=g}for(let _=0;_<i;_++){const m=_*(n+1);for(let f=0;f<n;f++){const M=f+m,x=M,v=M+n+1,S=M+n+2,y=M+1;a.push(x,v,y),a.push(v,S,y)}}this.setIndex(a),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Er extends be{constructor(t=new Ge([new Y(0,.5),new Y(-.5,-.5),new Y(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Kt(i,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(o,2));function l(h){const p=i.length/3,g=h.extractPoints(e);let u=g.shape;const d=g.holes;Zn.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,f=d.length;m<f;m++){const M=d[m];Zn.isClockWise(M)===!0&&(d[m]=M.reverse())}const _=Zn.triangulateShape(u,d);for(let m=0,f=d.length;m<f;m++){const M=d[m];u=u.concat(M)}for(let m=0,f=u.length;m<f;m++){const M=u[m];i.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,f=_.length;m<f;m++){const M=_[m],x=M[0]+p,v=M[1]+p,S=M[2]+p;n.push(x,v,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return md(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new Er(n,t.curveSegments)}}function md(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class fe extends be{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],p=new A,g=new A,u=[],d=[],_=[],m=[];for(let f=0;f<=n;f++){const M=[],x=f/n;let v=0;f===0&&o===0?v=.5/e:f===n&&c===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){const y=S/e;p.x=-t*Math.cos(i+y*r)*Math.sin(o+x*a),p.y=t*Math.cos(o+x*a),p.z=t*Math.sin(i+y*r)*Math.sin(o+x*a),d.push(p.x,p.y,p.z),g.copy(p).normalize(),_.push(g.x,g.y,g.z),m.push(y+v,1-x),M.push(l++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){const x=h[f][M+1],v=h[f][M],S=h[f+1][M],y=h[f+1][M+1];(f!==0||o>0)&&u.push(x,v,y),(f!==n-1||c<Math.PI)&&u.push(v,S,y)}this.setIndex(u),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class se extends be{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new A,p=new A,g=new A;for(let u=0;u<=n;u++)for(let d=0;d<=i;d++){const _=d/i*r,m=u/n*Math.PI*2;p.x=(t+e*Math.cos(m))*Math.cos(_),p.y=(t+e*Math.cos(m))*Math.sin(_),p.z=e*Math.sin(m),a.push(p.x,p.y,p.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),g.subVectors(p,h).normalize(),c.push(g.x,g.y,g.z),l.push(d/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let d=1;d<=i;d++){const _=(i+1)*u+d-1,m=(i+1)*(u-1)+d-1,f=(i+1)*(u-1)+d,M=(i+1)*u+d;o.push(_,m,M),o.push(m,f,M)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new se(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class mn extends be{constructor(t=new Pl(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new A,c=new A,l=new Y;let h=new A;const p=[],g=[],u=[],d=[];_(),this.setIndex(d),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(u,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),M(),f()}function m(x){h=t.getPointAt(x/e,h);const v=o.normals[x],S=o.binormals[x];for(let y=0;y<=i;y++){const C=y/i*Math.PI*2,I=Math.sin(C),E=-Math.cos(C);c.x=E*v.x+I*S.x,c.y=E*v.y+I*S.y,c.z=E*v.z+I*S.z,c.normalize(),g.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,p.push(a.x,a.y,a.z)}}function f(){for(let x=1;x<=e;x++)for(let v=1;v<=i;v++){const S=(i+1)*(x-1)+(v-1),y=(i+1)*x+(v-1),C=(i+1)*x+v,I=(i+1)*(x-1)+v;d.push(S,y,I),d.push(y,C,I)}}function M(){for(let x=0;x<=e;x++)for(let v=0;v<=i;v++)l.x=x/e,l.y=v/i,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new mn(new yr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Hg extends en{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ot extends zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xn extends Ot{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Y(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class gd extends zn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ut(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class _d extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vd extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Mc={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class xd{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){const p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,g=l.length;p<g;p+=2){const u=l[p],d=l[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null}}}const Md=new xd;class Ca{constructor(t){this.manager=t!==void 0?t:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ca.DEFAULT_MATERIAL_NAME="__DEFAULT";class yd extends Ca{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Mc.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=vs("img");function c(){h(),Mc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(p){h(),i&&i(p),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class Vg extends Ca{constructor(t){super(t)}load(t,e,n,i){const r=new Be,o=new yd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Aa extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Gg extends Aa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const so=new _e,yc=new A,Sc=new A;class Ol{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Y(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ta,this._frameExtents=new Y(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;yc.setFromMatrixPosition(t.matrixWorld),e.position.copy(yc),Sc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sc),e.updateMatrixWorld(),so.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(so),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(so)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const wc=new _e,ls=new A,ro=new A;class Sd extends Ol{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Y(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ls.setFromMatrixPosition(t.matrixWorld),n.position.copy(ls),ro.copy(n.position),ro.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ro),n.updateMatrixWorld(),i.makeTranslation(-ls.x,-ls.y,-ls.z),wc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wc)}}class Bl extends Aa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Sd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class zl extends yl{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class wd extends Ol{constructor(){super(new zl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wg extends Aa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new wd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Td extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Xg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Tc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Tc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Tc(){return performance.now()}class qg extends Ou{constructor(t=10,e=10,n=4473924,i=8947848){n=new Ut(n),i=new Ut(i);const r=e/2,o=t/e,a=t/2,c=[],l=[];for(let g=0,u=0,d=-a;g<=e;g++,d+=o){c.push(-a,0,d,a,0,d),c.push(d,0,-a,d,0,a);const _=g===r?n:i;_.toArray(l,u),u+=3,_.toArray(l,u),u+=3,_.toArray(l,u),u+=3,_.toArray(l,u),u+=3}const h=new be;h.setAttribute("position",new Kt(c,3)),h.setAttribute("color",new Kt(l,3));const p=new bl({vertexColors:!0,toneMapped:!1});super(h,p),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function bc(s,t,e,n){const i=bd(n);switch(e){case al:return s*t;case ll:return s*t;case hl:return s*t*2;case ga:return s*t/i.components*i.byteLength;case _a:return s*t/i.components*i.byteLength;case ul:return s*t*2/i.components*i.byteLength;case va:return s*t*2/i.components*i.byteLength;case cl:return s*t*3/i.components*i.byteLength;case _n:return s*t*4/i.components*i.byteLength;case xa:return s*t*4/i.components*i.byteLength;case lr:case hr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ur:case dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Uo:case Oo:return Math.max(s,16)*Math.max(t,8)/4;case Do:case Fo:return Math.max(s,8)*Math.max(t,8)/2;case Bo:case zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Go:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case qo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case $o:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case jo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ta:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case fr:case ea:case na:return Math.ceil(s/4)*Math.ceil(t/4)*16;case dl:case ia:return Math.ceil(s/4)*Math.ceil(t/4)*8;case sa:case ra:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bd(s){switch(s){case Bn:case sl:return{byteLength:1,components:1};case gs:case rl:case Ss:return{byteLength:2,components:1};case pa:case ma:return{byteLength:2,components:4};case ui:case fa:case wn:return{byteLength:4,components:1};case ol:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:da}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=da);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kl(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ed(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,p=l.byteLength,g=s.createBuffer();s.bindBuffer(c,g),s.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=s.SHORT;else if(l instanceof Uint32Array)u=s.UNSIGNED_INT;else if(l instanceof Int32Array)u=s.INT;else if(l instanceof Int8Array)u=s.BYTE;else if(l instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:g,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){const h=c.array,p=c.updateRanges;if(s.bindBuffer(l,a),p.length===0)s.bufferSubData(l,0,h);else{p.sort((u,d)=>u.start-d.start);let g=0;for(let u=1;u<p.length;u++){const d=p[g],_=p[u];_.start<=d.start+d.count+1?d.count=Math.max(d.count,_.start+_.count-d.start):(++g,p[g]=_)}p.length=g+1;for(let u=0,d=p.length;u<d;u++){const _=p[u];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ad=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$d=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Jd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,jd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,of=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,uf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Mf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ef=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Af=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,If=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Of=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$f=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,np=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,dp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,yp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ap=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Dp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Up=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Vp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Kp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$p=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,t0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,n0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,r0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,o0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jt={alphahash_fragment:Cd,alphahash_pars_fragment:Ad,alphamap_fragment:Rd,alphamap_pars_fragment:Pd,alphatest_fragment:Id,alphatest_pars_fragment:Ld,aomap_fragment:Nd,aomap_pars_fragment:Dd,batching_pars_vertex:Ud,batching_vertex:Fd,begin_vertex:Od,beginnormal_vertex:Bd,bsdfs:zd,iridescence_fragment:kd,bumpmap_pars_fragment:Hd,clipping_planes_fragment:Vd,clipping_planes_pars_fragment:Gd,clipping_planes_pars_vertex:Wd,clipping_planes_vertex:Xd,color_fragment:qd,color_pars_fragment:Yd,color_pars_vertex:Kd,color_vertex:Zd,common:$d,cube_uv_reflection_fragment:Jd,defaultnormal_vertex:jd,displacementmap_pars_vertex:Qd,displacementmap_vertex:tf,emissivemap_fragment:ef,emissivemap_pars_fragment:nf,colorspace_fragment:sf,colorspace_pars_fragment:rf,envmap_fragment:of,envmap_common_pars_fragment:af,envmap_pars_fragment:cf,envmap_pars_vertex:lf,envmap_physical_pars_fragment:Mf,envmap_vertex:hf,fog_vertex:uf,fog_pars_vertex:df,fog_fragment:ff,fog_pars_fragment:pf,gradientmap_pars_fragment:mf,lightmap_pars_fragment:gf,lights_lambert_fragment:_f,lights_lambert_pars_fragment:vf,lights_pars_begin:xf,lights_toon_fragment:yf,lights_toon_pars_fragment:Sf,lights_phong_fragment:wf,lights_phong_pars_fragment:Tf,lights_physical_fragment:bf,lights_physical_pars_fragment:Ef,lights_fragment_begin:Cf,lights_fragment_maps:Af,lights_fragment_end:Rf,logdepthbuf_fragment:Pf,logdepthbuf_pars_fragment:If,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:Nf,map_fragment:Df,map_pars_fragment:Uf,map_particle_fragment:Ff,map_particle_pars_fragment:Of,metalnessmap_fragment:Bf,metalnessmap_pars_fragment:zf,morphinstance_vertex:kf,morphcolor_vertex:Hf,morphnormal_vertex:Vf,morphtarget_pars_vertex:Gf,morphtarget_vertex:Wf,normal_fragment_begin:Xf,normal_fragment_maps:qf,normal_pars_fragment:Yf,normal_pars_vertex:Kf,normal_vertex:Zf,normalmap_pars_fragment:$f,clearcoat_normal_fragment_begin:Jf,clearcoat_normal_fragment_maps:jf,clearcoat_pars_fragment:Qf,iridescence_pars_fragment:tp,opaque_fragment:ep,packing:np,premultiplied_alpha_fragment:ip,project_vertex:sp,dithering_fragment:rp,dithering_pars_fragment:op,roughnessmap_fragment:ap,roughnessmap_pars_fragment:cp,shadowmap_pars_fragment:lp,shadowmap_pars_vertex:hp,shadowmap_vertex:up,shadowmask_pars_fragment:dp,skinbase_vertex:fp,skinning_pars_vertex:pp,skinning_vertex:mp,skinnormal_vertex:gp,specularmap_fragment:_p,specularmap_pars_fragment:vp,tonemapping_fragment:xp,tonemapping_pars_fragment:Mp,transmission_fragment:yp,transmission_pars_fragment:Sp,uv_pars_fragment:wp,uv_pars_vertex:Tp,uv_vertex:bp,worldpos_vertex:Ep,background_vert:Cp,background_frag:Ap,backgroundCube_vert:Rp,backgroundCube_frag:Pp,cube_vert:Ip,cube_frag:Lp,depth_vert:Np,depth_frag:Dp,distanceRGBA_vert:Up,distanceRGBA_frag:Fp,equirect_vert:Op,equirect_frag:Bp,linedashed_vert:zp,linedashed_frag:kp,meshbasic_vert:Hp,meshbasic_frag:Vp,meshlambert_vert:Gp,meshlambert_frag:Wp,meshmatcap_vert:Xp,meshmatcap_frag:qp,meshnormal_vert:Yp,meshnormal_frag:Kp,meshphong_vert:Zp,meshphong_frag:$p,meshphysical_vert:Jp,meshphysical_frag:jp,meshtoon_vert:Qp,meshtoon_frag:t0,points_vert:e0,points_frag:n0,shadow_vert:i0,shadow_frag:s0,sprite_vert:r0,sprite_frag:o0},St={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},yn={basic:{uniforms:Ye([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ye([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Ut(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ye([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ye([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ye([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Ut(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ye([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ye([St.points,St.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ye([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ye([St.common,St.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ye([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ye([St.sprite,St.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ye([St.common,St.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ye([St.lights,St.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};yn.physical={uniforms:Ye([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const nr={r:0,b:0,g:0},ei=new bn,a0=new _e;function c0(s,t,e,n,i,r,o){const a=new Ut(0);let c=r===!0?0:1,l,h,p=null,g=0,u=null;function d(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const S=d(x);S===null?f(a,c):S&&S.isColor&&(f(S,1),v=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,v){const S=d(v);S&&(S.isCubeTexture||S.mapping===Tr)?(h===void 0&&(h=new P(new ie(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Zi(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ei.copy(v.backgroundRotation),ei.x*=-1,ei.y*=-1,ei.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(a0.makeRotationFromEuler(ei)),h.material.toneMapped=ue.getTransfer(S.colorSpace)!==xe,(p!==S||g!==S.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,p=S,g=S.version,u=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new P(new Me(2,2),new en({name:"BackgroundMaterial",uniforms:Zi(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ue.getTransfer(S.colorSpace)!==xe,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||g!==S.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,p=S,g=S.version,u=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,v){x.getRGB(nr,Ml(s)),n.buffers.color.setClear(nr.r,nr.g,nr.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),c=v,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,f(a,c)},render:_,addToRenderList:m,dispose:M}}function l0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=g(null);let r=i,o=!1;function a(T,F,K,Z,q){let at=!1;const Q=p(Z,K,F);r!==Q&&(r=Q,l(r.object)),at=u(T,Z,K,q),at&&d(T,Z,K,q),q!==null&&t.update(q,s.ELEMENT_ARRAY_BUFFER),(at||o)&&(o=!1,v(T,F,K,Z),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return s.createVertexArray()}function l(T){return s.bindVertexArray(T)}function h(T){return s.deleteVertexArray(T)}function p(T,F,K){const Z=K.wireframe===!0;let q=n[T.id];q===void 0&&(q={},n[T.id]=q);let at=q[F.id];at===void 0&&(at={},q[F.id]=at);let Q=at[Z];return Q===void 0&&(Q=g(c()),at[Z]=Q),Q}function g(T){const F=[],K=[],Z=[];for(let q=0;q<e;q++)F[q]=0,K[q]=0,Z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:K,attributeDivisors:Z,object:T,attributes:{},index:null}}function u(T,F,K,Z){const q=r.attributes,at=F.attributes;let Q=0;const pt=K.getAttributes();for(const X in pt)if(pt[X].location>=0){const Mt=q[X];let Ct=at[X];if(Ct===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(Ct=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(Ct=T.instanceColor)),Mt===void 0||Mt.attribute!==Ct||Ct&&Mt.data!==Ct.data)return!0;Q++}return r.attributesNum!==Q||r.index!==Z}function d(T,F,K,Z){const q={},at=F.attributes;let Q=0;const pt=K.getAttributes();for(const X in pt)if(pt[X].location>=0){let Mt=at[X];Mt===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(Mt=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(Mt=T.instanceColor));const Ct={};Ct.attribute=Mt,Mt&&Mt.data&&(Ct.data=Mt.data),q[X]=Ct,Q++}r.attributes=q,r.attributesNum=Q,r.index=Z}function _(){const T=r.newAttributes;for(let F=0,K=T.length;F<K;F++)T[F]=0}function m(T){f(T,0)}function f(T,F){const K=r.newAttributes,Z=r.enabledAttributes,q=r.attributeDivisors;K[T]=1,Z[T]===0&&(s.enableVertexAttribArray(T),Z[T]=1),q[T]!==F&&(s.vertexAttribDivisor(T,F),q[T]=F)}function M(){const T=r.newAttributes,F=r.enabledAttributes;for(let K=0,Z=F.length;K<Z;K++)F[K]!==T[K]&&(s.disableVertexAttribArray(K),F[K]=0)}function x(T,F,K,Z,q,at,Q){Q===!0?s.vertexAttribIPointer(T,F,K,q,at):s.vertexAttribPointer(T,F,K,Z,q,at)}function v(T,F,K,Z){_();const q=Z.attributes,at=K.getAttributes(),Q=F.defaultAttributeValues;for(const pt in at){const X=at[pt];if(X.location>=0){let dt=q[pt];if(dt===void 0&&(pt==="instanceMatrix"&&T.instanceMatrix&&(dt=T.instanceMatrix),pt==="instanceColor"&&T.instanceColor&&(dt=T.instanceColor)),dt!==void 0){const Mt=dt.normalized,Ct=dt.itemSize,Gt=t.get(dt);if(Gt===void 0)continue;const ee=Gt.buffer,st=Gt.type,J=Gt.bytesPerElement,ot=st===s.INT||st===s.UNSIGNED_INT||dt.gpuType===fa;if(dt.isInterleavedBufferAttribute){const nt=dt.data,Lt=nt.stride,Zt=dt.offset;if(nt.isInstancedInterleavedBuffer){for(let It=0;It<X.locationSize;It++)f(X.location+It,nt.meshPerAttribute);T.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let It=0;It<X.locationSize;It++)m(X.location+It);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let It=0;It<X.locationSize;It++)x(X.location+It,Ct/X.locationSize,st,Mt,Lt*J,(Zt+Ct/X.locationSize*It)*J,ot)}else{if(dt.isInstancedBufferAttribute){for(let nt=0;nt<X.locationSize;nt++)f(X.location+nt,dt.meshPerAttribute);T.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let nt=0;nt<X.locationSize;nt++)m(X.location+nt);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let nt=0;nt<X.locationSize;nt++)x(X.location+nt,Ct/X.locationSize,st,Mt,Ct*J,Ct/X.locationSize*nt*J,ot)}}else if(Q!==void 0){const Mt=Q[pt];if(Mt!==void 0)switch(Mt.length){case 2:s.vertexAttrib2fv(X.location,Mt);break;case 3:s.vertexAttrib3fv(X.location,Mt);break;case 4:s.vertexAttrib4fv(X.location,Mt);break;default:s.vertexAttrib1fv(X.location,Mt)}}}}M()}function S(){I();for(const T in n){const F=n[T];for(const K in F){const Z=F[K];for(const q in Z)h(Z[q].object),delete Z[q];delete F[K]}delete n[T]}}function y(T){if(n[T.id]===void 0)return;const F=n[T.id];for(const K in F){const Z=F[K];for(const q in Z)h(Z[q].object),delete Z[q];delete F[K]}delete n[T.id]}function C(T){for(const F in n){const K=n[F];if(K[T.id]===void 0)continue;const Z=K[T.id];for(const q in Z)h(Z[q].object),delete Z[q];delete K[T.id]}}function I(){E(),o=!0,r!==i&&(r=i,l(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function h0(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,p){p!==0&&(s.drawArraysInstanced(n,l,h,p),e.update(h,n,p))}function a(l,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,p);let u=0;for(let d=0;d<p;d++)u+=h[d];e.update(u,n,1)}function c(l,h,p,g){if(p===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<l.length;d++)o(l[d],h[d],g[d]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,g,0,p);let d=0;for(let _=0;_<p;_++)d+=h[_]*g[_];e.update(d,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function u0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==_n&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===Ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Bn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==wn&&!I)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const p=e.logarithmicDepthBuffer===!0,g=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=d>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reverseDepthBuffer:g,maxTextures:u,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:S,maxSamples:y}}function d0(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new si,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,g){const u=p.length!==0||g||n!==0||i;return i=g,n=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,g){e=h(p,g,0)},this.setState=function(p,g,u){const d=p.clippingPlanes,_=p.clipIntersection,m=p.clipShadows,f=s.get(p);if(!i||d===null||d.length===0||r&&!m)r?h(null):l();else{const M=r?0:n,x=M*4;let v=f.clippingState||null;c.value=v,v=h(d,g,x,u);for(let S=0;S!==x;++S)v[S]=e[S];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,g,u,d){const _=p!==null?p.length:0;let m=null;if(_!==0){if(m=c.value,d!==!0||m===null){const f=u+_*4,M=g.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,v=u;x!==_;++x,v+=4)o.copy(p[x]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function f0(s){let t=new WeakMap;function e(o,a){return a===Io?o.mapping=Wi:a===Lo&&(o.mapping=Xi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Io||a===Lo)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Au(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Bi=4,Ec=[.125,.215,.35,.446,.526,.582],ci=20,oo=new zl,Cc=new Ut;let ao=null,co=0,lo=0,ho=!1;const ri=(1+Math.sqrt(5))/2,Ui=1/ri,Ac=[new A(-ri,Ui,0),new A(ri,Ui,0),new A(-Ui,0,ri),new A(Ui,0,ri),new A(0,ri,-Ui),new A(0,ri,Ui),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],p0=new A;class Rc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=p0}=r;ao=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ao,co,lo),this._renderer.xr.enabled=ho,t.scissorTest=!1,ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Wi||t.mapping===Xi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ao=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Ss,format:_n,colorSpace:Ki,depthBuffer:!1},i=Pc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=m0(r)),this._blurMaterial=g0(r,t,e)}return i}_compileMaterial(t){const e=new P(this._lodPlanes[0],t);this._renderer.compile(e,oo)}_sceneToCubeUV(t,e,n,i,r){const c=new an(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,g=p.autoClear,u=p.toneMapping;p.getClearColor(Cc),p.toneMapping=Kn,p.autoClear=!1;const d=new ce({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),_=new P(new ie,d);let m=!1;const f=t.background;f?f.isColor&&(d.color.copy(f),t.background=null,m=!0):(d.color.copy(Cc),m=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const v=this._cubeSize;ir(i,x*v,M>2?v:0,v,v),p.setRenderTarget(i),m&&p.render(_,c),p.render(t,c)}_.geometry.dispose(),_.material.dispose(),p.toneMapping=u,p.autoClear=g,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Wi||t.mapping===Xi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ic());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new P(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;ir(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,oo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ac[(i-r-1)%Ac.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,p=new P(this._lodPlanes[i],l),g=l.uniforms,u=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ci-1),_=r/d,m=isFinite(r)?1+Math.floor(h*_):ci;m>ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);const f=[];let M=0;for(let C=0;C<ci;++C){const I=C/_,E=Math.exp(-I*I/2);f.push(E),C===0?M+=E:C<m&&(M+=2*E)}for(let C=0;C<f.length;C++)f[C]=f[C]/M;g.envMap.value=t.texture,g.samples.value=m,g.weights.value=f,g.latitudinal.value=o==="latitudinal",a&&(g.poleAxis.value=a);const{_lodMax:x}=this;g.dTheta.value=d,g.mipInt.value=x-n;const v=this._sizeLods[i],S=3*v*(i>x-Bi?i-x+Bi:0),y=4*(this._cubeSize-v);ir(e,S,y,3*v,2*v),c.setRenderTarget(e),c.render(p,oo)}}function m0(s){const t=[],e=[],n=[];let i=s;const r=s-Bi+1+Ec.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Bi?c=Ec[o-s+Bi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,p=1+l,g=[h,h,p,h,p,p,h,h,p,p,h,p],u=6,d=6,_=3,m=2,f=1,M=new Float32Array(_*d*u),x=new Float32Array(m*d*u),v=new Float32Array(f*d*u);for(let y=0;y<u;y++){const C=y%3*2/3-1,I=y>2?0:-1,E=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];M.set(E,_*d*y),x.set(g,m*d*y);const T=[y,y,y,y,y,y];v.set(T,f*d*y)}const S=new be;S.setAttribute("position",new hn(M,_)),S.setAttribute("uv",new hn(x,m)),S.setAttribute("faceIndex",new hn(v,f)),t.push(S),i>Bi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Pc(s,t,e){const n=new di(s,t,e);return n.texture.mapping=Tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ir(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function g0(s,t,e){const n=new Float32Array(ci),i=new A(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ra(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Ic(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ra(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Lc(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ra(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Ra(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Io||c===Lo,h=c===Wi||c===Xi;if(l||h){let p=t.get(a);const g=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==g)return e===null&&(e=new Rc(s)),p=l?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new Rc(s)),p=l?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function v0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ii("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function x0(s,t,e,n){const i={},r=new WeakMap;function o(p){const g=p.target;g.index!==null&&t.remove(g.index);for(const d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete i[g.id];const u=r.get(g);u&&(t.remove(u),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function a(p,g){return i[g.id]===!0||(g.addEventListener("dispose",o),i[g.id]=!0,e.memory.geometries++),g}function c(p){const g=p.attributes;for(const u in g)t.update(g[u],s.ARRAY_BUFFER)}function l(p){const g=[],u=p.index,d=p.attributes.position;let _=0;if(u!==null){const M=u.array;_=u.version;for(let x=0,v=M.length;x<v;x+=3){const S=M[x+0],y=M[x+1],C=M[x+2];g.push(S,y,y,C,C,S)}}else if(d!==void 0){const M=d.array;_=d.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const S=x+0,y=x+1,C=x+2;g.push(S,y,y,C,C,S)}}else return;const m=new(pl(g)?xl:vl)(g,1);m.version=_;const f=r.get(p);f&&t.remove(f),r.set(p,m)}function h(p){const g=r.get(p);if(g){const u=p.index;u!==null&&g.version<u.version&&l(p)}else l(p);return r.get(p)}return{get:a,update:c,getWireframeAttribute:h}}function M0(s,t,e){let n;function i(g){n=g}let r,o;function a(g){r=g.type,o=g.bytesPerElement}function c(g,u){s.drawElements(n,u,r,g*o),e.update(u,n,1)}function l(g,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,g*o,d),e.update(u,n,d))}function h(g,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,g,0,d);let m=0;for(let f=0;f<d;f++)m+=u[f];e.update(m,n,1)}function p(g,u,d,_){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<g.length;f++)l(g[f]/o,u[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,g,0,_,0,d);let f=0;for(let M=0;M<d;M++)f+=u[M]*_[M];e.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function y0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function S0(s,t,e){const n=new WeakMap,i=new ye;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0;let g=n.get(a);if(g===void 0||g.count!==p){let E=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",E)};g!==void 0&&g.texture.dispose();const u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;u===!0&&(x=1),d===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const y=new Float32Array(v*S*4*p),C=new ml(y,v,S,p);C.type=wn,C.needsUpdate=!0;const I=x*4;for(let T=0;T<p;T++){const F=m[T],K=f[T],Z=M[T],q=v*S*4*T;for(let at=0;at<F.count;at++){const Q=at*I;u===!0&&(i.fromBufferAttribute(F,at),y[q+Q+0]=i.x,y[q+Q+1]=i.y,y[q+Q+2]=i.z,y[q+Q+3]=0),d===!0&&(i.fromBufferAttribute(K,at),y[q+Q+4]=i.x,y[q+Q+5]=i.y,y[q+Q+6]=i.z,y[q+Q+7]=0),_===!0&&(i.fromBufferAttribute(Z,at),y[q+Q+8]=i.x,y[q+Q+9]=i.y,y[q+Q+10]=i.z,y[q+Q+11]=Z.itemSize===4?i.w:1)}}g={count:p,texture:C,size:new Y(v,S)},n.set(a,g),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<l.length;_++)u+=l[_];const d=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(s,"morphTargetBaseInfluence",d),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",g.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:r}}function w0(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,p=t.get(c,h);if(i.get(p)!==l&&(t.update(p),i.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const g=c.skeleton;i.get(g)!==l&&(g.update(),i.set(g,l))}return p}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Hl=new Be,Nc=new El(1,1),Vl=new ml,Gl=new uu,Wl=new Sl,Dc=[],Uc=[],Fc=new Float32Array(16),Oc=new Float32Array(9),Bc=new Float32Array(4);function Ji(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Dc[i];if(r===void 0&&(r=new Float32Array(i),Dc[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ne(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function De(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Cr(s,t){let e=Uc[t];e===void 0&&(e=new Int32Array(t),Uc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function T0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function b0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2fv(this.addr,t),De(e,t)}}function E0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;s.uniform3fv(this.addr,t),De(e,t)}}function C0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4fv(this.addr,t),De(e,t)}}function A0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ne(e,n))return;Bc.set(n),s.uniformMatrix2fv(this.addr,!1,Bc),De(e,n)}}function R0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ne(e,n))return;Oc.set(n),s.uniformMatrix3fv(this.addr,!1,Oc),De(e,n)}}function P0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ne(e,n))return;Fc.set(n),s.uniformMatrix4fv(this.addr,!1,Fc),De(e,n)}}function I0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function L0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2iv(this.addr,t),De(e,t)}}function N0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3iv(this.addr,t),De(e,t)}}function D0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4iv(this.addr,t),De(e,t)}}function U0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function F0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2uiv(this.addr,t),De(e,t)}}function O0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3uiv(this.addr,t),De(e,t)}}function B0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4uiv(this.addr,t),De(e,t)}}function z0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Nc.compareFunction=fl,r=Nc):r=Hl,e.setTexture2D(t||r,i)}function k0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Gl,i)}function H0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Wl,i)}function V0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Vl,i)}function G0(s){switch(s){case 5126:return T0;case 35664:return b0;case 35665:return E0;case 35666:return C0;case 35674:return A0;case 35675:return R0;case 35676:return P0;case 5124:case 35670:return I0;case 35667:case 35671:return L0;case 35668:case 35672:return N0;case 35669:case 35673:return D0;case 5125:return U0;case 36294:return F0;case 36295:return O0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return z0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return V0}}function W0(s,t){s.uniform1fv(this.addr,t)}function X0(s,t){const e=Ji(t,this.size,2);s.uniform2fv(this.addr,e)}function q0(s,t){const e=Ji(t,this.size,3);s.uniform3fv(this.addr,e)}function Y0(s,t){const e=Ji(t,this.size,4);s.uniform4fv(this.addr,e)}function K0(s,t){const e=Ji(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Z0(s,t){const e=Ji(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function $0(s,t){const e=Ji(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function J0(s,t){s.uniform1iv(this.addr,t)}function j0(s,t){s.uniform2iv(this.addr,t)}function Q0(s,t){s.uniform3iv(this.addr,t)}function tm(s,t){s.uniform4iv(this.addr,t)}function em(s,t){s.uniform1uiv(this.addr,t)}function nm(s,t){s.uniform2uiv(this.addr,t)}function im(s,t){s.uniform3uiv(this.addr,t)}function sm(s,t){s.uniform4uiv(this.addr,t)}function rm(s,t,e){const n=this.cache,i=t.length,r=Cr(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Hl,r[o])}function om(s,t,e){const n=this.cache,i=t.length,r=Cr(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Gl,r[o])}function am(s,t,e){const n=this.cache,i=t.length,r=Cr(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Wl,r[o])}function cm(s,t,e){const n=this.cache,i=t.length,r=Cr(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Vl,r[o])}function lm(s){switch(s){case 5126:return W0;case 35664:return X0;case 35665:return q0;case 35666:return Y0;case 35674:return K0;case 35675:return Z0;case 35676:return $0;case 5124:case 35670:return J0;case 35667:case 35671:return j0;case 35668:case 35672:return Q0;case 35669:case 35673:return tm;case 5125:return em;case 36294:return nm;case 36295:return im;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return am;case 36289:case 36303:case 36311:case 36292:return cm}}class hm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G0(e.type)}}class um{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lm(e.type)}}class dm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const uo=/(\w+)(\])?(\[|\.)?/g;function zc(s,t){s.seq.push(t),s.map[t.id]=t}function fm(s,t,e){const n=s.name,i=n.length;for(uo.lastIndex=0;;){const r=uo.exec(n),o=uo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){zc(e,l===void 0?new hm(a,s,t):new um(a,s,t));break}else{let p=e.map[a];p===void 0&&(p=new dm(a),zc(e,p)),e=p}}}class pr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);fm(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function kc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const pm=37297;let mm=0;function gm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Hc=new $t;function _m(s){ue._getMatrix(Hc,ue.workingColorSpace,s);const t=`mat3( ${Hc.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case gr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Vc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+gm(s.getShaderSource(t),o)}else return i}function vm(s,t){const e=_m(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function xm(s,t){let e;switch(t){case Sh:e="Linear";break;case wh:e="Reinhard";break;case Th:e="Cineon";break;case bh:e="ACESFilmic";break;case Ch:e="AgX";break;case Ah:e="Neutral";break;case Eh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const sr=new A;function Mm(){ue.getLuminanceCoefficients(sr);const s=sr.x.toFixed(4),t=sr.y.toFixed(4),e=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ym(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(us).join(`
`)}function Sm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function us(s){return s!==""}function Gc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ua(s){return s.replace(Tm,Em)}const bm=new Map;function Em(s,t){let e=jt[t];if(e===void 0){const n=bm.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ua(e)}const Cm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xc(s){return s.replace(Cm,Am)}function Am(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function qc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Rm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===el?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===eh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function Pm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Wi:case Xi:t="ENVMAP_TYPE_CUBE";break;case Tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Im(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Xi:t="ENVMAP_MODE_REFRACTION";break}return t}function Lm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case nl:t="ENVMAP_BLENDING_MULTIPLY";break;case Mh:t="ENVMAP_BLENDING_MIX";break;case yh:t="ENVMAP_BLENDING_ADD";break}return t}function Nm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Dm(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Rm(e),l=Pm(e),h=Im(e),p=Lm(e),g=Nm(e),u=ym(e),d=Sm(r),_=i.createProgram();let m,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(us).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(us).join(`
`),f.length>0&&(f+=`
`)):(m=[qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(us).join(`
`),f=[qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?xm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,vm("linearToOutputTexel",e.outputColorSpace),Mm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(us).join(`
`)),o=ua(o),o=Gc(o,e),o=Wc(o,e),a=ua(a),a=Gc(a,e),a=Wc(a,e),o=Xc(o),a=Xc(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===ka?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ka?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const x=M+m+o,v=M+f+a,S=kc(i,i.VERTEX_SHADER,x),y=kc(i,i.FRAGMENT_SHADER,v);i.attachShader(_,S),i.attachShader(_,y),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(F){if(s.debug.checkShaderErrors){const K=i.getProgramInfoLog(_).trim(),Z=i.getShaderInfoLog(S).trim(),q=i.getShaderInfoLog(y).trim();let at=!0,Q=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(at=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,S,y);else{const pt=Vc(i,S,"vertex"),X=Vc(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+K+`
`+pt+`
`+X)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(Z===""||q==="")&&(Q=!1);Q&&(F.diagnostics={runnable:at,programLog:K,vertexShader:{log:Z,prefix:m},fragmentShader:{log:q,prefix:f}})}i.deleteShader(S),i.deleteShader(y),I=new pr(i,_),E=wm(i,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(_,pm)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=y,this}let Um=0;class Fm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Om(t),e.set(t,n)),n}}class Om{constructor(t){this.id=Um++,this.code=t,this.usedTimes=0}}function Bm(s,t,e,n,i,r,o){const a=new gl,c=new Fm,l=new Set,h=[],p=i.logarithmicDepthBuffer,g=i.vertexTextures;let u=i.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,T,F,K,Z){const q=K.fog,at=Z.geometry,Q=E.isMeshStandardMaterial?K.environment:null,pt=(E.isMeshStandardMaterial?e:t).get(E.envMap||Q),X=pt&&pt.mapping===Tr?pt.image.height:null,dt=d[E.type];E.precision!==null&&(u=i.getMaxPrecision(E.precision),u!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",u,"instead."));const Mt=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Ct=Mt!==void 0?Mt.length:0;let Gt=0;at.morphAttributes.position!==void 0&&(Gt=1),at.morphAttributes.normal!==void 0&&(Gt=2),at.morphAttributes.color!==void 0&&(Gt=3);let ee,st,J,ot;if(dt){const zt=yn[dt];ee=zt.vertexShader,st=zt.fragmentShader}else ee=E.vertexShader,st=E.fragmentShader,c.update(E),J=c.getVertexShaderID(E),ot=c.getFragmentShaderID(E);const nt=s.getRenderTarget(),Lt=s.state.buffers.depth.getReversed(),Zt=Z.isInstancedMesh===!0,It=Z.isBatchedMesh===!0,ne=!!E.map,ht=!!E.matcap,ct=!!pt,N=!!E.aoMap,Pt=!!E.lightMap,ut=!!E.bumpMap,yt=!!E.normalMap,_t=!!E.displacementMap,Bt=!!E.emissiveMap,vt=!!E.metalnessMap,L=!!E.roughnessMap,b=E.anisotropy>0,V=E.clearcoat>0,it=E.dispersion>0,lt=E.iridescence>0,tt=E.sheen>0,bt=E.transmission>0,gt=b&&!!E.anisotropyMap,wt=V&&!!E.clearcoatMap,Xt=V&&!!E.clearcoatNormalMap,ft=V&&!!E.clearcoatRoughnessMap,Et=lt&&!!E.iridescenceMap,Dt=lt&&!!E.iridescenceThicknessMap,Vt=tt&&!!E.sheenColorMap,D=tt&&!!E.sheenRoughnessMap,z=!!E.specularMap,H=!!E.specularColorMap,U=!!E.specularIntensityMap,w=bt&&!!E.transmissionMap,O=bt&&!!E.thicknessMap,B=!!E.gradientMap,k=!!E.alphaMap,et=E.alphaTest>0,rt=!!E.alphaHash,xt=!!E.extensions;let Wt=Kn;E.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Wt=s.toneMapping);const Jt={shaderID:dt,shaderType:E.type,shaderName:E.name,vertexShader:ee,fragmentShader:st,defines:E.defines,customVertexShaderID:J,customFragmentShaderID:ot,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:u,batching:It,batchingColor:It&&Z._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&Z.instanceColor!==null,instancingMorph:Zt&&Z.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:nt===null?s.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ki,alphaToCoverage:!!E.alphaToCoverage,map:ne,matcap:ht,envMap:ct,envMapMode:ct&&pt.mapping,envMapCubeUVHeight:X,aoMap:N,lightMap:Pt,bumpMap:ut,normalMap:yt,displacementMap:g&&_t,emissiveMap:Bt,normalMapObjectSpace:yt&&E.normalMapType===Lh,normalMapTangentSpace:yt&&E.normalMapType===Ma,metalnessMap:vt,roughnessMap:L,anisotropy:b,anisotropyMap:gt,clearcoat:V,clearcoatMap:wt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:ft,dispersion:it,iridescence:lt,iridescenceMap:Et,iridescenceThicknessMap:Dt,sheen:tt,sheenColorMap:Vt,sheenRoughnessMap:D,specularMap:z,specularColorMap:H,specularIntensityMap:U,transmission:bt,transmissionMap:w,thicknessMap:O,gradientMap:B,opaque:E.transparent===!1&&E.blending===zi&&E.alphaToCoverage===!1,alphaMap:k,alphaTest:et,alphaHash:rt,combine:E.combine,mapUv:ne&&_(E.map.channel),aoMapUv:N&&_(E.aoMap.channel),lightMapUv:Pt&&_(E.lightMap.channel),bumpMapUv:ut&&_(E.bumpMap.channel),normalMapUv:yt&&_(E.normalMap.channel),displacementMapUv:_t&&_(E.displacementMap.channel),emissiveMapUv:Bt&&_(E.emissiveMap.channel),metalnessMapUv:vt&&_(E.metalnessMap.channel),roughnessMapUv:L&&_(E.roughnessMap.channel),anisotropyMapUv:gt&&_(E.anisotropyMap.channel),clearcoatMapUv:wt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:D&&_(E.sheenRoughnessMap.channel),specularMapUv:z&&_(E.specularMap.channel),specularColorMapUv:H&&_(E.specularColorMap.channel),specularIntensityMapUv:U&&_(E.specularIntensityMap.channel),transmissionMapUv:w&&_(E.transmissionMap.channel),thicknessMapUv:O&&_(E.thicknessMap.channel),alphaMapUv:k&&_(E.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(yt||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!at.attributes.uv&&(ne||k),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Lt,skinning:Z.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Gt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:Wt,decodeVideoTexture:ne&&E.map.isVideoTexture===!0&&ue.getTransfer(E.map.colorSpace)===xe,decodeVideoTextureEmissive:Bt&&E.emissiveMap.isVideoTexture===!0&&ue.getTransfer(E.emissiveMap.colorSpace)===xe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===de,flipSided:E.side===We,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:xt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&E.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function f(E){const T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(const F in E.defines)T.push(F),T.push(E.defines[F]);return E.isRawShaderMaterial===!1&&(M(T,E),x(T,E),T.push(s.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function M(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function x(E,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reverseDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){const T=d[E.type];let F;if(T){const K=yn[T];F=Tu.clone(K.uniforms)}else F=E.uniforms;return F}function S(E,T){let F;for(let K=0,Z=h.length;K<Z;K++){const q=h[K];if(q.cacheKey===T){F=q,++F.usedTimes;break}}return F===void 0&&(F=new Dm(s,T,E,r),h.push(F)),F}function y(E){if(--E.usedTimes===0){const T=h.indexOf(E);h[T]=h[h.length-1],h.pop(),E.destroy()}}function C(E){c.remove(E)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:C,programs:h,dispose:I}}function zm(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function km(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Yc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Kc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(p,g,u,d,_,m){let f=s[t];return f===void 0?(f={id:p.id,object:p,geometry:g,material:u,groupOrder:d,renderOrder:p.renderOrder,z:_,group:m},s[t]=f):(f.id=p.id,f.object=p,f.geometry=g,f.material=u,f.groupOrder=d,f.renderOrder=p.renderOrder,f.z=_,f.group=m),t++,f}function a(p,g,u,d,_,m){const f=o(p,g,u,d,_,m);u.transmission>0?n.push(f):u.transparent===!0?i.push(f):e.push(f)}function c(p,g,u,d,_,m){const f=o(p,g,u,d,_,m);u.transmission>0?n.unshift(f):u.transparent===!0?i.unshift(f):e.unshift(f)}function l(p,g){e.length>1&&e.sort(p||km),n.length>1&&n.sort(g||Yc),i.length>1&&i.sort(g||Yc)}function h(){for(let p=t,g=s.length;p<g;p++){const u=s[p];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Hm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Kc,s.set(n,[o])):i>=r.length?(o=new Kc,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Vm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Ut};break;case"SpotLight":e={position:new A,direction:new A,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function Gm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Wm=0;function Xm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function qm(s){const t=new Vm,e=Gm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);const i=new A,r=new _e,o=new _e;function a(l){let h=0,p=0,g=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let u=0,d=0,_=0,m=0,f=0,M=0,x=0,v=0,S=0,y=0,C=0;l.sort(Xm);for(let E=0,T=l.length;E<T;E++){const F=l[E],K=F.color,Z=F.intensity,q=F.distance,at=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=K.r*Z,p+=K.g*Z,g+=K.b*Z;else if(F.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(F.sh.coefficients[Q],Z);C++}else if(F.isDirectionalLight){const Q=t.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const pt=F.shadow,X=e.get(F);X.shadowIntensity=pt.intensity,X.shadowBias=pt.bias,X.shadowNormalBias=pt.normalBias,X.shadowRadius=pt.radius,X.shadowMapSize=pt.mapSize,n.directionalShadow[u]=X,n.directionalShadowMap[u]=at,n.directionalShadowMatrix[u]=F.shadow.matrix,M++}n.directional[u]=Q,u++}else if(F.isSpotLight){const Q=t.get(F);Q.position.setFromMatrixPosition(F.matrixWorld),Q.color.copy(K).multiplyScalar(Z),Q.distance=q,Q.coneCos=Math.cos(F.angle),Q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Q.decay=F.decay,n.spot[_]=Q;const pt=F.shadow;if(F.map&&(n.spotLightMap[S]=F.map,S++,pt.updateMatrices(F),F.castShadow&&y++),n.spotLightMatrix[_]=pt.matrix,F.castShadow){const X=e.get(F);X.shadowIntensity=pt.intensity,X.shadowBias=pt.bias,X.shadowNormalBias=pt.normalBias,X.shadowRadius=pt.radius,X.shadowMapSize=pt.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=at,v++}_++}else if(F.isRectAreaLight){const Q=t.get(F);Q.color.copy(K).multiplyScalar(Z),Q.halfWidth.set(F.width*.5,0,0),Q.halfHeight.set(0,F.height*.5,0),n.rectArea[m]=Q,m++}else if(F.isPointLight){const Q=t.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),Q.distance=F.distance,Q.decay=F.decay,F.castShadow){const pt=F.shadow,X=e.get(F);X.shadowIntensity=pt.intensity,X.shadowBias=pt.bias,X.shadowNormalBias=pt.normalBias,X.shadowRadius=pt.radius,X.shadowMapSize=pt.mapSize,X.shadowCameraNear=pt.camera.near,X.shadowCameraFar=pt.camera.far,n.pointShadow[d]=X,n.pointShadowMap[d]=at,n.pointShadowMatrix[d]=F.shadow.matrix,x++}n.point[d]=Q,d++}else if(F.isHemisphereLight){const Q=t.get(F);Q.skyColor.copy(F.color).multiplyScalar(Z),Q.groundColor.copy(F.groundColor).multiplyScalar(Z),n.hemi[f]=Q,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=g;const I=n.hash;(I.directionalLength!==u||I.pointLength!==d||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==M||I.numPointShadows!==x||I.numSpotShadows!==v||I.numSpotMaps!==S||I.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=m,n.point.length=d,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+S-y,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=C,I.directionalLength=u,I.pointLength=d,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=M,I.numPointShadows=x,I.numSpotShadows=v,I.numSpotMaps=S,I.numLightProbes=C,n.version=Wm++)}function c(l,h){let p=0,g=0,u=0,d=0,_=0;const m=h.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){const x=l[f];if(x.isDirectionalLight){const v=n.directional[p];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),p++}else if(x.isSpotLight){const v=n.spot[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(x.isRectAreaLight){const v=n.rectArea[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),d++}else if(x.isPointLight){const v=n.point[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),g++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Zc(s){const t=new qm(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ym(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Zc(s),t.set(i,[a])):r>=o.length?(a=new Zc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $m(s,t,e){let n=new Ta;const i=new Y,r=new Y,o=new ye,a=new _d({depthPacking:Ih}),c=new vd,l={},h=e.maxTextureSize,p={[On]:We,[We]:On,[de]:de},g=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Y},radius:{value:4}},vertexShader:Km,fragmentShader:Zm}),u=g.clone();u.defines.HORIZONTAL_PASS=1;const d=new be;d.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new P(d,g),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=el;let f=this.type;this.render=function(y,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;const E=s.getRenderTarget(),T=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),K=s.state;K.setBlending(Yn),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const Z=f!==Nn&&this.type===Nn,q=f===Nn&&this.type!==Nn;for(let at=0,Q=y.length;at<Q;at++){const pt=y[at],X=pt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",pt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const dt=X.getFrameExtents();if(i.multiply(dt),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/dt.x),i.x=r.x*dt.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/dt.y),i.y=r.y*dt.y,X.mapSize.y=r.y)),X.map===null||Z===!0||q===!0){const Ct=this.type!==Nn?{minFilter:tn,magFilter:tn}:{};X.map!==null&&X.map.dispose(),X.map=new di(i.x,i.y,Ct),X.map.texture.name=pt.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const Mt=X.getViewportCount();for(let Ct=0;Ct<Mt;Ct++){const Gt=X.getViewport(Ct);o.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),K.viewport(o),X.updateMatrices(pt,Ct),n=X.getFrustum(),v(C,I,X.camera,pt,this.type)}X.isPointLightShadow!==!0&&this.type===Nn&&M(X,I),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(E,T,F)};function M(y,C){const I=t.update(_);g.defines.VSM_SAMPLES!==y.blurSamples&&(g.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,g.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new di(i.x,i.y)),g.uniforms.shadow_pass.value=y.map.texture,g.uniforms.resolution.value=y.mapSize,g.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(C,null,I,g,_,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(C,null,I,u,_,null)}function x(y,C,I,E){let T=null;const F=I.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(F!==void 0)T=F;else if(T=I.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const K=T.uuid,Z=C.uuid;let q=l[K];q===void 0&&(q={},l[K]=q);let at=q[Z];at===void 0&&(at=T.clone(),q[Z]=at,C.addEventListener("dispose",S)),T=at}if(T.visible=C.visible,T.wireframe=C.wireframe,E===Nn?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:p[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,I.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const K=s.properties.get(T);K.light=I}return T}function v(y,C,I,E,T){if(y.visible===!1)return;if(y.layers.test(C.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&T===Nn)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,y.matrixWorld);const Z=t.update(y),q=y.material;if(Array.isArray(q)){const at=Z.groups;for(let Q=0,pt=at.length;Q<pt;Q++){const X=at[Q],dt=q[X.materialIndex];if(dt&&dt.visible){const Mt=x(y,dt,E,T);y.onBeforeShadow(s,y,C,I,Z,Mt,X),s.renderBufferDirect(I,null,Z,Mt,y,X),y.onAfterShadow(s,y,C,I,Z,Mt,X)}}}else if(q.visible){const at=x(y,q,E,T);y.onBeforeShadow(s,y,C,I,Z,at,null),s.renderBufferDirect(I,null,Z,at,y,null),y.onAfterShadow(s,y,C,I,Z,at,null)}}const K=y.children;for(let Z=0,q=K.length;Z<q;Z++)v(K[Z],C,I,E,T)}function S(y){y.target.removeEventListener("dispose",S);for(const I in l){const E=l[I],T=y.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}const Jm={[To]:bo,[Eo]:Ro,[Co]:Po,[Gi]:Ao,[bo]:To,[Ro]:Eo,[Po]:Co,[Ao]:Gi};function jm(s,t){function e(){let w=!1;const O=new ye;let B=null;const k=new ye(0,0,0,0);return{setMask:function(et){B!==et&&!w&&(s.colorMask(et,et,et,et),B=et)},setLocked:function(et){w=et},setClear:function(et,rt,xt,Wt,Jt){Jt===!0&&(et*=Wt,rt*=Wt,xt*=Wt),O.set(et,rt,xt,Wt),k.equals(O)===!1&&(s.clearColor(et,rt,xt,Wt),k.copy(O))},reset:function(){w=!1,B=null,k.set(-1,0,0,0)}}}function n(){let w=!1,O=!1,B=null,k=null,et=null;return{setReversed:function(rt){if(O!==rt){const xt=t.get("EXT_clip_control");O?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT);const Wt=et;et=null,this.setClear(Wt)}O=rt},getReversed:function(){return O},setTest:function(rt){rt?nt(s.DEPTH_TEST):Lt(s.DEPTH_TEST)},setMask:function(rt){B!==rt&&!w&&(s.depthMask(rt),B=rt)},setFunc:function(rt){if(O&&(rt=Jm[rt]),k!==rt){switch(rt){case To:s.depthFunc(s.NEVER);break;case bo:s.depthFunc(s.ALWAYS);break;case Eo:s.depthFunc(s.LESS);break;case Gi:s.depthFunc(s.LEQUAL);break;case Co:s.depthFunc(s.EQUAL);break;case Ao:s.depthFunc(s.GEQUAL);break;case Ro:s.depthFunc(s.GREATER);break;case Po:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}k=rt}},setLocked:function(rt){w=rt},setClear:function(rt){et!==rt&&(O&&(rt=1-rt),s.clearDepth(rt),et=rt)},reset:function(){w=!1,B=null,k=null,et=null,O=!1}}}function i(){let w=!1,O=null,B=null,k=null,et=null,rt=null,xt=null,Wt=null,Jt=null;return{setTest:function(zt){w||(zt?nt(s.STENCIL_TEST):Lt(s.STENCIL_TEST))},setMask:function(zt){O!==zt&&!w&&(s.stencilMask(zt),O=zt)},setFunc:function(zt,re,we){(B!==zt||k!==re||et!==we)&&(s.stencilFunc(zt,re,we),B=zt,k=re,et=we)},setOp:function(zt,re,we){(rt!==zt||xt!==re||Wt!==we)&&(s.stencilOp(zt,re,we),rt=zt,xt=re,Wt=we)},setLocked:function(zt){w=zt},setClear:function(zt){Jt!==zt&&(s.clearStencil(zt),Jt=zt)},reset:function(){w=!1,O=null,B=null,k=null,et=null,rt=null,xt=null,Wt=null,Jt=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},p={},g=new WeakMap,u=[],d=null,_=!1,m=null,f=null,M=null,x=null,v=null,S=null,y=null,C=new Ut(0,0,0),I=0,E=!1,T=null,F=null,K=null,Z=null,q=null;const at=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,pt=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(X)[1]),Q=pt>=1):X.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Q=pt>=2);let dt=null,Mt={};const Ct=s.getParameter(s.SCISSOR_BOX),Gt=s.getParameter(s.VIEWPORT),ee=new ye().fromArray(Ct),st=new ye().fromArray(Gt);function J(w,O,B,k){const et=new Uint8Array(4),rt=s.createTexture();s.bindTexture(w,rt),s.texParameteri(w,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(w,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let xt=0;xt<B;xt++)w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY?s.texImage3D(O,0,s.RGBA,1,1,k,0,s.RGBA,s.UNSIGNED_BYTE,et):s.texImage2D(O+xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,et);return rt}const ot={};ot[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),ot[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ot[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(s.DEPTH_TEST),o.setFunc(Gi),ut(!1),yt(Fa),nt(s.CULL_FACE),N(Yn);function nt(w){h[w]!==!0&&(s.enable(w),h[w]=!0)}function Lt(w){h[w]!==!1&&(s.disable(w),h[w]=!1)}function Zt(w,O){return p[w]!==O?(s.bindFramebuffer(w,O),p[w]=O,w===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=O),w===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=O),!0):!1}function It(w,O){let B=u,k=!1;if(w){B=g.get(O),B===void 0&&(B=[],g.set(O,B));const et=w.textures;if(B.length!==et.length||B[0]!==s.COLOR_ATTACHMENT0){for(let rt=0,xt=et.length;rt<xt;rt++)B[rt]=s.COLOR_ATTACHMENT0+rt;B.length=et.length,k=!0}}else B[0]!==s.BACK&&(B[0]=s.BACK,k=!0);k&&s.drawBuffers(B)}function ne(w){return d!==w?(s.useProgram(w),d=w,!0):!1}const ht={[oi]:s.FUNC_ADD,[ih]:s.FUNC_SUBTRACT,[sh]:s.FUNC_REVERSE_SUBTRACT};ht[rh]=s.MIN,ht[oh]=s.MAX;const ct={[ah]:s.ZERO,[ch]:s.ONE,[lh]:s.SRC_COLOR,[So]:s.SRC_ALPHA,[mh]:s.SRC_ALPHA_SATURATE,[fh]:s.DST_COLOR,[uh]:s.DST_ALPHA,[hh]:s.ONE_MINUS_SRC_COLOR,[wo]:s.ONE_MINUS_SRC_ALPHA,[ph]:s.ONE_MINUS_DST_COLOR,[dh]:s.ONE_MINUS_DST_ALPHA,[gh]:s.CONSTANT_COLOR,[_h]:s.ONE_MINUS_CONSTANT_COLOR,[vh]:s.CONSTANT_ALPHA,[xh]:s.ONE_MINUS_CONSTANT_ALPHA};function N(w,O,B,k,et,rt,xt,Wt,Jt,zt){if(w===Yn){_===!0&&(Lt(s.BLEND),_=!1);return}if(_===!1&&(nt(s.BLEND),_=!0),w!==nh){if(w!==m||zt!==E){if((f!==oi||v!==oi)&&(s.blendEquation(s.FUNC_ADD),f=oi,v=oi),zt)switch(w){case zi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oe:s.blendFunc(s.ONE,s.ONE);break;case Oa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ba:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}else switch(w){case zi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oe:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Oa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ba:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}M=null,x=null,S=null,y=null,C.set(0,0,0),I=0,m=w,E=zt}return}et=et||O,rt=rt||B,xt=xt||k,(O!==f||et!==v)&&(s.blendEquationSeparate(ht[O],ht[et]),f=O,v=et),(B!==M||k!==x||rt!==S||xt!==y)&&(s.blendFuncSeparate(ct[B],ct[k],ct[rt],ct[xt]),M=B,x=k,S=rt,y=xt),(Wt.equals(C)===!1||Jt!==I)&&(s.blendColor(Wt.r,Wt.g,Wt.b,Jt),C.copy(Wt),I=Jt),m=w,E=!1}function Pt(w,O){w.side===de?Lt(s.CULL_FACE):nt(s.CULL_FACE);let B=w.side===We;O&&(B=!B),ut(B),w.blending===zi&&w.transparent===!1?N(Yn):N(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),o.setFunc(w.depthFunc),o.setTest(w.depthTest),o.setMask(w.depthWrite),r.setMask(w.colorWrite);const k=w.stencilWrite;a.setTest(k),k&&(a.setMask(w.stencilWriteMask),a.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),a.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),Bt(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):Lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ut(w){T!==w&&(w?s.frontFace(s.CW):s.frontFace(s.CCW),T=w)}function yt(w){w!==Ql?(nt(s.CULL_FACE),w!==F&&(w===Fa?s.cullFace(s.BACK):w===th?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Lt(s.CULL_FACE),F=w}function _t(w){w!==K&&(Q&&s.lineWidth(w),K=w)}function Bt(w,O,B){w?(nt(s.POLYGON_OFFSET_FILL),(Z!==O||q!==B)&&(s.polygonOffset(O,B),Z=O,q=B)):Lt(s.POLYGON_OFFSET_FILL)}function vt(w){w?nt(s.SCISSOR_TEST):Lt(s.SCISSOR_TEST)}function L(w){w===void 0&&(w=s.TEXTURE0+at-1),dt!==w&&(s.activeTexture(w),dt=w)}function b(w,O,B){B===void 0&&(dt===null?B=s.TEXTURE0+at-1:B=dt);let k=Mt[B];k===void 0&&(k={type:void 0,texture:void 0},Mt[B]=k),(k.type!==w||k.texture!==O)&&(dt!==B&&(s.activeTexture(B),dt=B),s.bindTexture(w,O||ot[w]),k.type=w,k.texture=O)}function V(){const w=Mt[dt];w!==void 0&&w.type!==void 0&&(s.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function it(){try{s.compressedTexImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function lt(){try{s.compressedTexImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function tt(){try{s.texSubImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function bt(){try{s.texSubImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function gt(){try{s.compressedTexSubImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function wt(){try{s.compressedTexSubImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Xt(){try{s.texStorage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ft(){try{s.texStorage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Et(){try{s.texImage2D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Dt(){try{s.texImage3D(...arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Vt(w){ee.equals(w)===!1&&(s.scissor(w.x,w.y,w.z,w.w),ee.copy(w))}function D(w){st.equals(w)===!1&&(s.viewport(w.x,w.y,w.z,w.w),st.copy(w))}function z(w,O){let B=l.get(O);B===void 0&&(B=new WeakMap,l.set(O,B));let k=B.get(w);k===void 0&&(k=s.getUniformBlockIndex(O,w.name),B.set(w,k))}function H(w,O){const k=l.get(O).get(w);c.get(O)!==k&&(s.uniformBlockBinding(O,k,w.__bindingPointIndex),c.set(O,k))}function U(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},dt=null,Mt={},p={},g=new WeakMap,u=[],d=null,_=!1,m=null,f=null,M=null,x=null,v=null,S=null,y=null,C=new Ut(0,0,0),I=0,E=!1,T=null,F=null,K=null,Z=null,q=null,ee.set(0,0,s.canvas.width,s.canvas.height),st.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:Lt,bindFramebuffer:Zt,drawBuffers:It,useProgram:ne,setBlending:N,setMaterial:Pt,setFlipSided:ut,setCullFace:yt,setLineWidth:_t,setPolygonOffset:Bt,setScissorTest:vt,activeTexture:L,bindTexture:b,unbindTexture:V,compressedTexImage2D:it,compressedTexImage3D:lt,texImage2D:Et,texImage3D:Dt,updateUBOMapping:z,uniformBlockBinding:H,texStorage2D:Xt,texStorage3D:ft,texSubImage2D:tt,texSubImage3D:bt,compressedTexSubImage2D:gt,compressedTexSubImage3D:wt,scissor:Vt,viewport:D,reset:U}}function Qm(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Y,h=new WeakMap;let p;const g=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,b){return u?new OffscreenCanvas(L,b):vs("canvas")}function _(L,b,V){let it=1;const lt=vt(L);if((lt.width>V||lt.height>V)&&(it=V/Math.max(lt.width,lt.height)),it<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const tt=Math.floor(it*lt.width),bt=Math.floor(it*lt.height);p===void 0&&(p=d(tt,bt));const gt=b?d(tt,bt):p;return gt.width=tt,gt.height=bt,gt.getContext("2d").drawImage(L,0,0,tt,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+tt+"x"+bt+")."),gt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){s.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(L,b,V,it,lt=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let tt=b;if(b===s.RED&&(V===s.FLOAT&&(tt=s.R32F),V===s.HALF_FLOAT&&(tt=s.R16F),V===s.UNSIGNED_BYTE&&(tt=s.R8)),b===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(tt=s.R8UI),V===s.UNSIGNED_SHORT&&(tt=s.R16UI),V===s.UNSIGNED_INT&&(tt=s.R32UI),V===s.BYTE&&(tt=s.R8I),V===s.SHORT&&(tt=s.R16I),V===s.INT&&(tt=s.R32I)),b===s.RG&&(V===s.FLOAT&&(tt=s.RG32F),V===s.HALF_FLOAT&&(tt=s.RG16F),V===s.UNSIGNED_BYTE&&(tt=s.RG8)),b===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(tt=s.RG8UI),V===s.UNSIGNED_SHORT&&(tt=s.RG16UI),V===s.UNSIGNED_INT&&(tt=s.RG32UI),V===s.BYTE&&(tt=s.RG8I),V===s.SHORT&&(tt=s.RG16I),V===s.INT&&(tt=s.RG32I)),b===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),V===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),V===s.UNSIGNED_INT&&(tt=s.RGB32UI),V===s.BYTE&&(tt=s.RGB8I),V===s.SHORT&&(tt=s.RGB16I),V===s.INT&&(tt=s.RGB32I)),b===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),V===s.UNSIGNED_INT&&(tt=s.RGBA32UI),V===s.BYTE&&(tt=s.RGBA8I),V===s.SHORT&&(tt=s.RGBA16I),V===s.INT&&(tt=s.RGBA32I)),b===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),b===s.RGBA){const bt=lt?gr:ue.getTransfer(it);V===s.FLOAT&&(tt=s.RGBA32F),V===s.HALF_FLOAT&&(tt=s.RGBA16F),V===s.UNSIGNED_BYTE&&(tt=bt===xe?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(L,b){let V;return L?b===null||b===ui||b===qi?V=s.DEPTH24_STENCIL8:b===wn?V=s.DEPTH32F_STENCIL8:b===gs&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ui||b===qi?V=s.DEPTH_COMPONENT24:b===wn?V=s.DEPTH_COMPONENT32F:b===gs&&(V=s.DEPTH_COMPONENT16),V}function S(L,b){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==tn&&L.minFilter!==ln?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function y(L){const b=L.target;b.removeEventListener("dispose",y),I(b),b.isVideoTexture&&h.delete(b)}function C(L){const b=L.target;b.removeEventListener("dispose",C),T(b)}function I(L){const b=n.get(L);if(b.__webglInit===void 0)return;const V=L.source,it=g.get(V);if(it){const lt=it[b.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&E(L),Object.keys(it).length===0&&g.delete(V)}n.remove(L)}function E(L){const b=n.get(L);s.deleteTexture(b.__webglTexture);const V=L.source,it=g.get(V);delete it[b.__cacheKey],o.memory.textures--}function T(L){const b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(b.__webglFramebuffer[it]))for(let lt=0;lt<b.__webglFramebuffer[it].length;lt++)s.deleteFramebuffer(b.__webglFramebuffer[it][lt]);else s.deleteFramebuffer(b.__webglFramebuffer[it]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[it])}else{if(Array.isArray(b.__webglFramebuffer))for(let it=0;it<b.__webglFramebuffer.length;it++)s.deleteFramebuffer(b.__webglFramebuffer[it]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let it=0;it<b.__webglColorRenderbuffer.length;it++)b.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[it]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=L.textures;for(let it=0,lt=V.length;it<lt;it++){const tt=n.get(V[it]);tt.__webglTexture&&(s.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(V[it])}n.remove(L)}let F=0;function K(){F=0}function Z(){const L=F;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),F+=1,L}function q(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function at(L,b){const V=n.get(L);if(L.isVideoTexture&&_t(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){const it=L.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(V,L,b);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+b)}function Q(L,b){const V=n.get(L);if(L.version>0&&V.__version!==L.version){st(V,L,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+b)}function pt(L,b){const V=n.get(L);if(L.version>0&&V.__version!==L.version){st(V,L,b);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+b)}function X(L,b){const V=n.get(L);if(L.version>0&&V.__version!==L.version){J(V,L,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+b)}const dt={[Fe]:s.REPEAT,[li]:s.CLAMP_TO_EDGE,[No]:s.MIRRORED_REPEAT},Mt={[tn]:s.NEAREST,[Rh]:s.NEAREST_MIPMAP_NEAREST,[Cs]:s.NEAREST_MIPMAP_LINEAR,[ln]:s.LINEAR,[Ir]:s.LINEAR_MIPMAP_NEAREST,[hi]:s.LINEAR_MIPMAP_LINEAR},Ct={[Nh]:s.NEVER,[zh]:s.ALWAYS,[Dh]:s.LESS,[fl]:s.LEQUAL,[Uh]:s.EQUAL,[Bh]:s.GEQUAL,[Fh]:s.GREATER,[Oh]:s.NOTEQUAL};function Gt(L,b){if(b.type===wn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ln||b.magFilter===Ir||b.magFilter===Cs||b.magFilter===hi||b.minFilter===ln||b.minFilter===Ir||b.minFilter===Cs||b.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,dt[b.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,dt[b.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,dt[b.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,Mt[b.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,Mt[b.minFilter]),b.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Ct[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===tn||b.minFilter!==Cs&&b.minFilter!==hi||b.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ee(L,b){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",y));const it=b.source;let lt=g.get(it);lt===void 0&&(lt={},g.set(it,lt));const tt=q(b);if(tt!==L.__cacheKey){lt[tt]===void 0&&(lt[tt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),lt[tt].usedTimes++;const bt=lt[L.__cacheKey];bt!==void 0&&(lt[L.__cacheKey].usedTimes--,bt.usedTimes===0&&E(b)),L.__cacheKey=tt,L.__webglTexture=lt[tt].texture}return V}function st(L,b,V){let it=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=s.TEXTURE_3D);const lt=ee(L,b),tt=b.source;e.bindTexture(it,L.__webglTexture,s.TEXTURE0+V);const bt=n.get(tt);if(tt.version!==bt.__version||lt===!0){e.activeTexture(s.TEXTURE0+V);const gt=ue.getPrimaries(ue.workingColorSpace),wt=b.colorSpace===qn?null:ue.getPrimaries(b.colorSpace),Xt=b.colorSpace===qn||gt===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let ft=_(b.image,!1,i.maxTextureSize);ft=Bt(b,ft);const Et=r.convert(b.format,b.colorSpace),Dt=r.convert(b.type);let Vt=x(b.internalFormat,Et,Dt,b.colorSpace,b.isVideoTexture);Gt(it,b);let D;const z=b.mipmaps,H=b.isVideoTexture!==!0,U=bt.__version===void 0||lt===!0,w=tt.dataReady,O=S(b,ft);if(b.isDepthTexture)Vt=v(b.format===Yi,b.type),U&&(H?e.texStorage2D(s.TEXTURE_2D,1,Vt,ft.width,ft.height):e.texImage2D(s.TEXTURE_2D,0,Vt,ft.width,ft.height,0,Et,Dt,null));else if(b.isDataTexture)if(z.length>0){H&&U&&e.texStorage2D(s.TEXTURE_2D,O,Vt,z[0].width,z[0].height);for(let B=0,k=z.length;B<k;B++)D=z[B],H?w&&e.texSubImage2D(s.TEXTURE_2D,B,0,0,D.width,D.height,Et,Dt,D.data):e.texImage2D(s.TEXTURE_2D,B,Vt,D.width,D.height,0,Et,Dt,D.data);b.generateMipmaps=!1}else H?(U&&e.texStorage2D(s.TEXTURE_2D,O,Vt,ft.width,ft.height),w&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft.width,ft.height,Et,Dt,ft.data)):e.texImage2D(s.TEXTURE_2D,0,Vt,ft.width,ft.height,0,Et,Dt,ft.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){H&&U&&e.texStorage3D(s.TEXTURE_2D_ARRAY,O,Vt,z[0].width,z[0].height,ft.depth);for(let B=0,k=z.length;B<k;B++)if(D=z[B],b.format!==_n)if(Et!==null)if(H){if(w)if(b.layerUpdates.size>0){const et=bc(D.width,D.height,b.format,b.type);for(const rt of b.layerUpdates){const xt=D.data.subarray(rt*et/D.data.BYTES_PER_ELEMENT,(rt+1)*et/D.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,rt,D.width,D.height,1,Et,xt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,0,D.width,D.height,ft.depth,Et,D.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,B,Vt,D.width,D.height,ft.depth,0,D.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?w&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,0,D.width,D.height,ft.depth,Et,Dt,D.data):e.texImage3D(s.TEXTURE_2D_ARRAY,B,Vt,D.width,D.height,ft.depth,0,Et,Dt,D.data)}else{H&&U&&e.texStorage2D(s.TEXTURE_2D,O,Vt,z[0].width,z[0].height);for(let B=0,k=z.length;B<k;B++)D=z[B],b.format!==_n?Et!==null?H?w&&e.compressedTexSubImage2D(s.TEXTURE_2D,B,0,0,D.width,D.height,Et,D.data):e.compressedTexImage2D(s.TEXTURE_2D,B,Vt,D.width,D.height,0,D.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?w&&e.texSubImage2D(s.TEXTURE_2D,B,0,0,D.width,D.height,Et,Dt,D.data):e.texImage2D(s.TEXTURE_2D,B,Vt,D.width,D.height,0,Et,Dt,D.data)}else if(b.isDataArrayTexture)if(H){if(U&&e.texStorage3D(s.TEXTURE_2D_ARRAY,O,Vt,ft.width,ft.height,ft.depth),w)if(b.layerUpdates.size>0){const B=bc(ft.width,ft.height,b.format,b.type);for(const k of b.layerUpdates){const et=ft.data.subarray(k*B/ft.data.BYTES_PER_ELEMENT,(k+1)*B/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,k,ft.width,ft.height,1,Et,Dt,et)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Et,Dt,ft.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Vt,ft.width,ft.height,ft.depth,0,Et,Dt,ft.data);else if(b.isData3DTexture)H?(U&&e.texStorage3D(s.TEXTURE_3D,O,Vt,ft.width,ft.height,ft.depth),w&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Et,Dt,ft.data)):e.texImage3D(s.TEXTURE_3D,0,Vt,ft.width,ft.height,ft.depth,0,Et,Dt,ft.data);else if(b.isFramebufferTexture){if(U)if(H)e.texStorage2D(s.TEXTURE_2D,O,Vt,ft.width,ft.height);else{let B=ft.width,k=ft.height;for(let et=0;et<O;et++)e.texImage2D(s.TEXTURE_2D,et,Vt,B,k,0,Et,Dt,null),B>>=1,k>>=1}}else if(z.length>0){if(H&&U){const B=vt(z[0]);e.texStorage2D(s.TEXTURE_2D,O,Vt,B.width,B.height)}for(let B=0,k=z.length;B<k;B++)D=z[B],H?w&&e.texSubImage2D(s.TEXTURE_2D,B,0,0,Et,Dt,D):e.texImage2D(s.TEXTURE_2D,B,Vt,Et,Dt,D);b.generateMipmaps=!1}else if(H){if(U){const B=vt(ft);e.texStorage2D(s.TEXTURE_2D,O,Vt,B.width,B.height)}w&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Et,Dt,ft)}else e.texImage2D(s.TEXTURE_2D,0,Vt,Et,Dt,ft);m(b)&&f(it),bt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function J(L,b,V){if(b.image.length!==6)return;const it=ee(L,b),lt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+V);const tt=n.get(lt);if(lt.version!==tt.__version||it===!0){e.activeTexture(s.TEXTURE0+V);const bt=ue.getPrimaries(ue.workingColorSpace),gt=b.colorSpace===qn?null:ue.getPrimaries(b.colorSpace),wt=b.colorSpace===qn||bt===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Xt=b.isCompressedTexture||b.image[0].isCompressedTexture,ft=b.image[0]&&b.image[0].isDataTexture,Et=[];for(let k=0;k<6;k++)!Xt&&!ft?Et[k]=_(b.image[k],!0,i.maxCubemapSize):Et[k]=ft?b.image[k].image:b.image[k],Et[k]=Bt(b,Et[k]);const Dt=Et[0],Vt=r.convert(b.format,b.colorSpace),D=r.convert(b.type),z=x(b.internalFormat,Vt,D,b.colorSpace),H=b.isVideoTexture!==!0,U=tt.__version===void 0||it===!0,w=lt.dataReady;let O=S(b,Dt);Gt(s.TEXTURE_CUBE_MAP,b);let B;if(Xt){H&&U&&e.texStorage2D(s.TEXTURE_CUBE_MAP,O,z,Dt.width,Dt.height);for(let k=0;k<6;k++){B=Et[k].mipmaps;for(let et=0;et<B.length;et++){const rt=B[et];b.format!==_n?Vt!==null?H?w&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,et,0,0,rt.width,rt.height,Vt,rt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,et,z,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?w&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,et,0,0,rt.width,rt.height,Vt,D,rt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,et,z,rt.width,rt.height,0,Vt,D,rt.data)}}}else{if(B=b.mipmaps,H&&U){B.length>0&&O++;const k=vt(Et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,O,z,k.width,k.height)}for(let k=0;k<6;k++)if(ft){H?w&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Et[k].width,Et[k].height,Vt,D,Et[k].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,z,Et[k].width,Et[k].height,0,Vt,D,Et[k].data);for(let et=0;et<B.length;et++){const xt=B[et].image[k].image;H?w&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,et+1,0,0,xt.width,xt.height,Vt,D,xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,et+1,z,xt.width,xt.height,0,Vt,D,xt.data)}}else{H?w&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Vt,D,Et[k]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,z,Vt,D,Et[k]);for(let et=0;et<B.length;et++){const rt=B[et];H?w&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,et+1,0,0,Vt,D,rt.image[k]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,et+1,z,Vt,D,rt.image[k])}}}m(b)&&f(s.TEXTURE_CUBE_MAP),tt.__version=lt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function ot(L,b,V,it,lt,tt){const bt=r.convert(V.format,V.colorSpace),gt=r.convert(V.type),wt=x(V.internalFormat,bt,gt,V.colorSpace),Xt=n.get(b),ft=n.get(V);if(ft.__renderTarget=b,!Xt.__hasExternalTextures){const Et=Math.max(1,b.width>>tt),Dt=Math.max(1,b.height>>tt);lt===s.TEXTURE_3D||lt===s.TEXTURE_2D_ARRAY?e.texImage3D(lt,tt,wt,Et,Dt,b.depth,0,bt,gt,null):e.texImage2D(lt,tt,wt,Et,Dt,0,bt,gt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),yt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,lt,ft.__webglTexture,0,ut(b)):(lt===s.TEXTURE_2D||lt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,lt,ft.__webglTexture,tt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(L,b,V){if(s.bindRenderbuffer(s.RENDERBUFFER,L),b.depthBuffer){const it=b.depthTexture,lt=it&&it.isDepthTexture?it.type:null,tt=v(b.stencilBuffer,lt),bt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=ut(b);yt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,tt,b.width,b.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,tt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,tt,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,L)}else{const it=b.textures;for(let lt=0;lt<it.length;lt++){const tt=it[lt],bt=r.convert(tt.format,tt.colorSpace),gt=r.convert(tt.type),wt=x(tt.internalFormat,bt,gt,tt.colorSpace),Xt=ut(b);V&&yt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,wt,b.width,b.height):yt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt,wt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,wt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Lt(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=n.get(b.depthTexture);it.__renderTarget=b,(!it.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),at(b.depthTexture,0);const lt=it.__webglTexture,tt=ut(b);if(b.depthTexture.format===ki)yt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,lt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,lt,0);else if(b.depthTexture.format===Yi)yt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,lt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Zt(L){const b=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const it=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),it){const lt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",lt)};it.addEventListener("dispose",lt),b.__depthDisposeCallback=lt}b.__boundDepthTexture=it}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Lt(b.__webglFramebuffer,L)}else if(V){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=s.createRenderbuffer(),nt(b.__webglDepthbuffer[it],L,!1);else{const lt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),nt(b.__webglDepthbuffer,L,!1);else{const it=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function It(L,b,V){const it=n.get(L);b!==void 0&&ot(it.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Zt(L)}function ne(L){const b=L.texture,V=n.get(L),it=n.get(b);L.addEventListener("dispose",C);const lt=L.textures,tt=L.isWebGLCubeRenderTarget===!0,bt=lt.length>1;if(bt||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=b.version,o.memory.textures++),tt){V.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[gt]=[];for(let wt=0;wt<b.mipmaps.length;wt++)V.__webglFramebuffer[gt][wt]=s.createFramebuffer()}else V.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let gt=0;gt<b.mipmaps.length;gt++)V.__webglFramebuffer[gt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(bt)for(let gt=0,wt=lt.length;gt<wt;gt++){const Xt=n.get(lt[gt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&yt(L)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let gt=0;gt<lt.length;gt++){const wt=lt[gt];V.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[gt]);const Xt=r.convert(wt.format,wt.colorSpace),ft=r.convert(wt.type),Et=x(wt.internalFormat,Xt,ft,wt.colorSpace,L.isXRRenderTarget===!0),Dt=ut(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt,Et,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,V.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),nt(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(tt){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),Gt(s.TEXTURE_CUBE_MAP,b);for(let gt=0;gt<6;gt++)if(b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)ot(V.__webglFramebuffer[gt][wt],L,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt);else ot(V.__webglFramebuffer[gt],L,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(b)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let gt=0,wt=lt.length;gt<wt;gt++){const Xt=lt[gt],ft=n.get(Xt);e.bindTexture(s.TEXTURE_2D,ft.__webglTexture),Gt(s.TEXTURE_2D,Xt),ot(V.__webglFramebuffer,L,Xt,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,0),m(Xt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(gt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,it.__webglTexture),Gt(gt,b),b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)ot(V.__webglFramebuffer[wt],L,b,s.COLOR_ATTACHMENT0,gt,wt);else ot(V.__webglFramebuffer,L,b,s.COLOR_ATTACHMENT0,gt,0);m(b)&&f(gt),e.unbindTexture()}L.depthBuffer&&Zt(L)}function ht(L){const b=L.textures;for(let V=0,it=b.length;V<it;V++){const lt=b[V];if(m(lt)){const tt=M(L),bt=n.get(lt).__webglTexture;e.bindTexture(tt,bt),f(tt),e.unbindTexture()}}}const ct=[],N=[];function Pt(L){if(L.samples>0){if(yt(L)===!1){const b=L.textures,V=L.width,it=L.height;let lt=s.COLOR_BUFFER_BIT;const tt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(L),gt=b.length>1;if(gt)for(let wt=0;wt<b.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let wt=0;wt<b.length;wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(lt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(lt|=s.STENCIL_BUFFER_BIT)),gt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[wt]);const Xt=n.get(b[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xt,0)}s.blitFramebuffer(0,0,V,it,0,0,V,it,lt,s.NEAREST),c===!0&&(ct.length=0,N.length=0,ct.push(s.COLOR_ATTACHMENT0+wt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ct.push(tt),N.push(tt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let wt=0;wt<b.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[wt]);const Xt=n.get(b[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const b=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ut(L){return Math.min(i.maxSamples,L.samples)}function yt(L){const b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function _t(L){const b=o.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function Bt(L,b){const V=L.colorSpace,it=L.format,lt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Ki&&V!==qn&&(ue.getTransfer(V)===xe?(it!==_n||lt!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function vt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=K,this.setTexture2D=at,this.setTexture2DArray=Q,this.setTexture3D=pt,this.setTextureCube=X,this.rebindTextures=It,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=yt}function tg(s,t){function e(n,i=qn){let r;const o=ue.getTransfer(i);if(n===Bn)return s.UNSIGNED_BYTE;if(n===pa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ma)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ol)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===sl)return s.BYTE;if(n===rl)return s.SHORT;if(n===gs)return s.UNSIGNED_SHORT;if(n===fa)return s.INT;if(n===ui)return s.UNSIGNED_INT;if(n===wn)return s.FLOAT;if(n===Ss)return s.HALF_FLOAT;if(n===al)return s.ALPHA;if(n===cl)return s.RGB;if(n===_n)return s.RGBA;if(n===ll)return s.LUMINANCE;if(n===hl)return s.LUMINANCE_ALPHA;if(n===ki)return s.DEPTH_COMPONENT;if(n===Yi)return s.DEPTH_STENCIL;if(n===ga)return s.RED;if(n===_a)return s.RED_INTEGER;if(n===ul)return s.RG;if(n===va)return s.RG_INTEGER;if(n===xa)return s.RGBA_INTEGER;if(n===lr||n===hr||n===ur||n===dr)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Do||n===Uo||n===Fo||n===Oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bo||n===zo||n===ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bo||n===zo)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ko)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ho||n===Vo||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Ko||n===Zo||n===$o||n===Jo||n===jo||n===Qo||n===ta)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ho)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vo)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Go)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qo)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ko)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zo)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$o)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jo)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ta)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fr||n===ea||n===na)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fr)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===ia||n===sa||n===ra)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ng=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Be,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new en({vertexShader:eg,fragmentShader:ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new P(new Me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sg extends $i{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,g=null,u=null,d=null;const _=new ig,m=e.getContextAttributes();let f=null,M=null;const x=[],v=[],S=new Y;let y=null;const C=new an;C.viewport=new ye;const I=new an;I.viewport=new ye;const E=[C,I],T=new Td;let F=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let J=x[st];return J===void 0&&(J=new Jr,x[st]=J),J.getTargetRaySpace()},this.getControllerGrip=function(st){let J=x[st];return J===void 0&&(J=new Jr,x[st]=J),J.getGripSpace()},this.getHand=function(st){let J=x[st];return J===void 0&&(J=new Jr,x[st]=J),J.getHandSpace()};function Z(st){const J=v.indexOf(st.inputSource);if(J===-1)return;const ot=x[J];ot!==void 0&&(ot.update(st.inputSource,st.frame,l||o),ot.dispatchEvent({type:st.type,data:st.inputSource}))}function q(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",at);for(let st=0;st<x.length;st++){const J=v[st];J!==null&&(v[st]=null,x[st].disconnect(J))}F=null,K=null,_.reset(),t.setRenderTarget(f),u=null,g=null,p=null,i=null,M=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return g!==null?g:u},this.getBinding=function(){return p},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(st){if(i=st,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",q),i.addEventListener("inputsourceschange",at),m.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(S),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,nt=null,Lt=null;m.depth&&(Lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?Yi:ki,nt=m.stencil?qi:ui);const Zt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};p=new XRWebGLBinding(i,e),g=p.createProjectionLayer(Zt),i.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),M=new di(g.textureWidth,g.textureHeight,{format:_n,type:Bn,depthTexture:new El(g.textureWidth,g.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new di(u.framebufferWidth,u.framebufferHeight,{format:_n,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function at(st){for(let J=0;J<st.removed.length;J++){const ot=st.removed[J],nt=v.indexOf(ot);nt>=0&&(v[nt]=null,x[nt].disconnect(ot))}for(let J=0;J<st.added.length;J++){const ot=st.added[J];let nt=v.indexOf(ot);if(nt===-1){for(let Zt=0;Zt<x.length;Zt++)if(Zt>=v.length){v.push(ot),nt=Zt;break}else if(v[Zt]===null){v[Zt]=ot,nt=Zt;break}if(nt===-1)break}const Lt=x[nt];Lt&&Lt.connect(ot)}}const Q=new A,pt=new A;function X(st,J,ot){Q.setFromMatrixPosition(J.matrixWorld),pt.setFromMatrixPosition(ot.matrixWorld);const nt=Q.distanceTo(pt),Lt=J.projectionMatrix.elements,Zt=ot.projectionMatrix.elements,It=Lt[14]/(Lt[10]-1),ne=Lt[14]/(Lt[10]+1),ht=(Lt[9]+1)/Lt[5],ct=(Lt[9]-1)/Lt[5],N=(Lt[8]-1)/Lt[0],Pt=(Zt[8]+1)/Zt[0],ut=It*N,yt=It*Pt,_t=nt/(-N+Pt),Bt=_t*-N;if(J.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(Bt),st.translateZ(_t),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),Lt[10]===-1)st.projectionMatrix.copy(J.projectionMatrix),st.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const vt=It+_t,L=ne+_t,b=ut-Bt,V=yt+(nt-Bt),it=ht*ne/L*vt,lt=ct*ne/L*vt;st.projectionMatrix.makePerspective(b,V,it,lt,vt,L),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function dt(st,J){J===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(J.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(i===null)return;let J=st.near,ot=st.far;_.texture!==null&&(_.depthNear>0&&(J=_.depthNear),_.depthFar>0&&(ot=_.depthFar)),T.near=I.near=C.near=J,T.far=I.far=C.far=ot,(F!==T.near||K!==T.far)&&(i.updateRenderState({depthNear:T.near,depthFar:T.far}),F=T.near,K=T.far),C.layers.mask=st.layers.mask|2,I.layers.mask=st.layers.mask|4,T.layers.mask=C.layers.mask|I.layers.mask;const nt=st.parent,Lt=T.cameras;dt(T,nt);for(let Zt=0;Zt<Lt.length;Zt++)dt(Lt[Zt],nt);Lt.length===2?X(T,C,I):T.projectionMatrix.copy(C.projectionMatrix),Mt(st,T,nt)};function Mt(st,J,ot){ot===null?st.matrix.copy(J.matrixWorld):(st.matrix.copy(ot.matrixWorld),st.matrix.invert(),st.matrix.multiply(J.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(J.projectionMatrix),st.projectionMatrixInverse.copy(J.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=_s*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(g===null&&u===null))return c},this.setFoveation=function(st){c=st,g!==null&&(g.fixedFoveation=st),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=st)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(T)};let Ct=null;function Gt(st,J){if(h=J.getViewerPose(l||o),d=J,h!==null){const ot=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let nt=!1;ot.length!==T.cameras.length&&(T.cameras.length=0,nt=!0);for(let It=0;It<ot.length;It++){const ne=ot[It];let ht=null;if(u!==null)ht=u.getViewport(ne);else{const N=p.getViewSubImage(g,ne);ht=N.viewport,It===0&&(t.setRenderTargetTextures(M,N.colorTexture,g.ignoreDepthValues?void 0:N.depthStencilTexture),t.setRenderTarget(M))}let ct=E[It];ct===void 0&&(ct=new an,ct.layers.enable(It),ct.viewport=new ye,E[It]=ct),ct.matrix.fromArray(ne.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(ne.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(ht.x,ht.y,ht.width,ht.height),It===0&&(T.matrix.copy(ct.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),nt===!0&&T.cameras.push(ct)}const Lt=i.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){const It=p.getDepthInformation(ot[0]);It&&It.isValid&&It.texture&&_.init(t,It,i.renderState)}}for(let ot=0;ot<x.length;ot++){const nt=v[ot],Lt=x[ot];nt!==null&&Lt!==void 0&&Lt.update(nt,J,l||o)}Ct&&Ct(st,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),d=null}const ee=new kl;ee.setAnimationLoop(Gt),this.setAnimationLoop=function(st){Ct=st},this.dispose=function(){}}}const ni=new bn,rg=new _e;function og(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ml(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,M,x,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),p(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),g(m,f),f.isMeshPhysicalMaterial&&u(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),d(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,M,x):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===We&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===We&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=t.get(f),x=M.envMap,v=M.envMapRotation;x&&(m.envMap.value=x,ni.copy(v),ni.x*=-1,ni.y*=-1,ni.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),m.envMapRotation.value.setFromMatrix4(rg.makeRotationFromEuler(ni)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,M,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function p(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function g(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function u(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===We&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ag(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const v=x.program;n.uniformBlockBinding(M,v)}function l(M,x){let v=i[M.id];v===void 0&&(d(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",m));const S=x.program;n.updateUBOMapping(M,S);const y=t.render.frame;r[M.id]!==y&&(g(M),r[M.id]=y)}function h(M){const x=p();M.__bindingPointIndex=x;const v=s.createBuffer(),S=M.__size,y=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,S,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function p(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(M){const x=i[M.id],v=M.uniforms,S=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let y=0,C=v.length;y<C;y++){const I=Array.isArray(v[y])?v[y]:[v[y]];for(let E=0,T=I.length;E<T;E++){const F=I[E];if(u(F,y,E,S)===!0){const K=F.__offset,Z=Array.isArray(F.value)?F.value:[F.value];let q=0;for(let at=0;at<Z.length;at++){const Q=Z[at],pt=_(Q);typeof Q=="number"||typeof Q=="boolean"?(F.__data[0]=Q,s.bufferSubData(s.UNIFORM_BUFFER,K+q,F.__data)):Q.isMatrix3?(F.__data[0]=Q.elements[0],F.__data[1]=Q.elements[1],F.__data[2]=Q.elements[2],F.__data[3]=0,F.__data[4]=Q.elements[3],F.__data[5]=Q.elements[4],F.__data[6]=Q.elements[5],F.__data[7]=0,F.__data[8]=Q.elements[6],F.__data[9]=Q.elements[7],F.__data[10]=Q.elements[8],F.__data[11]=0):(Q.toArray(F.__data,q),q+=pt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,K,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,x,v,S){const y=M.value,C=x+"_"+v;if(S[C]===void 0)return typeof y=="number"||typeof y=="boolean"?S[C]=y:S[C]=y.clone(),!0;{const I=S[C];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return S[C]=y,!0}else if(I.equals(y)===!1)return I.copy(y),!0}return!1}function d(M){const x=M.uniforms;let v=0;const S=16;for(let C=0,I=x.length;C<I;C++){const E=Array.isArray(x[C])?x[C]:[x[C]];for(let T=0,F=E.length;T<F;T++){const K=E[T],Z=Array.isArray(K.value)?K.value:[K.value];for(let q=0,at=Z.length;q<at;q++){const Q=Z[q],pt=_(Q),X=v%S,dt=X%pt.boundary,Mt=X+dt;v+=dt,Mt!==0&&S-Mt<pt.storage&&(v+=S-Mt),K.__data=new Float32Array(pt.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=v,v+=pt.storage}}}const y=v%S;return y>0&&(v+=S-y),M.__size=v,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function f(){for(const M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:c,update:l,dispose:f}}class Yg{constructor(t={}){const{canvas:e=nu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const d=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=te,this.toneMapping=Kn,this.toneMappingExposure=1;const v=this;let S=!1,y=0,C=0,I=null,E=-1,T=null;const F=new ye,K=new ye;let Z=null;const q=new Ut(0);let at=0,Q=e.width,pt=e.height,X=1,dt=null,Mt=null;const Ct=new ye(0,0,Q,pt),Gt=new ye(0,0,Q,pt);let ee=!1;const st=new Ta;let J=!1,ot=!1;this.transmissionResolutionScale=1;const nt=new _e,Lt=new _e,Zt=new A,It=new ye,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function ct(){return I===null?X:1}let N=n;function Pt(R,G){return e.getContext(R,G)}try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${da}`),e.addEventListener("webglcontextlost",k,!1),e.addEventListener("webglcontextrestored",et,!1),e.addEventListener("webglcontextcreationerror",rt,!1),N===null){const G="webgl2";if(N=Pt(G,R),N===null)throw Pt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ut,yt,_t,Bt,vt,L,b,V,it,lt,tt,bt,gt,wt,Xt,ft,Et,Dt,Vt,D,z,H,U,w;function O(){ut=new v0(N),ut.init(),H=new tg(N,ut),yt=new u0(N,ut,t,H),_t=new jm(N,ut),yt.reverseDepthBuffer&&g&&_t.buffers.depth.setReversed(!0),Bt=new y0(N),vt=new zm,L=new Qm(N,ut,_t,vt,yt,H,Bt),b=new f0(v),V=new _0(v),it=new Ed(N),U=new l0(N,it),lt=new x0(N,it,Bt,U),tt=new w0(N,lt,it,Bt),Vt=new S0(N,yt,L),ft=new d0(vt),bt=new Bm(v,b,V,ut,yt,U,ft),gt=new og(v,vt),wt=new Hm,Xt=new Ym(ut),Dt=new c0(v,b,V,_t,tt,u,c),Et=new $m(v,tt,yt),w=new ag(N,Bt,yt,_t),D=new h0(N,ut,Bt),z=new M0(N,ut,Bt),Bt.programs=bt.programs,v.capabilities=yt,v.extensions=ut,v.properties=vt,v.renderLists=wt,v.shadowMap=Et,v.state=_t,v.info=Bt}O();const B=new sg(v,N);this.xr=B,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=ut.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ut.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R!==void 0&&(X=R,this.setSize(Q,pt,!1))},this.getSize=function(R){return R.set(Q,pt)},this.setSize=function(R,G,$=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=R,pt=G,e.width=Math.floor(R*X),e.height=Math.floor(G*X),$===!0&&(e.style.width=R+"px",e.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(Q*X,pt*X).floor()},this.setDrawingBufferSize=function(R,G,$){Q=R,pt=G,X=$,e.width=Math.floor(R*$),e.height=Math.floor(G*$),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(Ct)},this.setViewport=function(R,G,$,j){R.isVector4?Ct.set(R.x,R.y,R.z,R.w):Ct.set(R,G,$,j),_t.viewport(F.copy(Ct).multiplyScalar(X).round())},this.getScissor=function(R){return R.copy(Gt)},this.setScissor=function(R,G,$,j){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,G,$,j),_t.scissor(K.copy(Gt).multiplyScalar(X).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(R){_t.setScissorTest(ee=R)},this.setOpaqueSort=function(R){dt=R},this.setTransparentSort=function(R){Mt=R},this.getClearColor=function(R){return R.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,$=!0){let j=0;if(R){let W=!1;if(I!==null){const mt=I.texture.format;W=mt===xa||mt===va||mt===_a}if(W){const mt=I.texture.type,Tt=mt===Bn||mt===ui||mt===gs||mt===qi||mt===pa||mt===ma,At=Dt.getClearColor(),Rt=Dt.getClearAlpha(),qt=At.r,Yt=At.g,kt=At.b;Tt?(d[0]=qt,d[1]=Yt,d[2]=kt,d[3]=Rt,N.clearBufferuiv(N.COLOR,0,d)):(_[0]=qt,_[1]=Yt,_[2]=kt,_[3]=Rt,N.clearBufferiv(N.COLOR,0,_))}else j|=N.COLOR_BUFFER_BIT}G&&(j|=N.DEPTH_BUFFER_BIT),$&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",k,!1),e.removeEventListener("webglcontextrestored",et,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Dt.dispose(),wt.dispose(),Xt.dispose(),vt.dispose(),b.dispose(),V.dispose(),tt.dispose(),U.dispose(),w.dispose(),bt.dispose(),B.dispose(),B.removeEventListener("sessionstart",$e),B.removeEventListener("sessionend",Cn),Mn.stop()};function k(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function et(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const R=Bt.autoReset,G=Et.enabled,$=Et.autoUpdate,j=Et.needsUpdate,W=Et.type;O(),Bt.autoReset=R,Et.enabled=G,Et.autoUpdate=$,Et.needsUpdate=j,Et.type=W}function rt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function xt(R){const G=R.target;G.removeEventListener("dispose",xt),Wt(G)}function Wt(R){Jt(R),vt.remove(R)}function Jt(R){const G=vt.get(R).programs;G!==void 0&&(G.forEach(function($){bt.releaseProgram($)}),R.isShaderMaterial&&bt.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,$,j,W,mt){G===null&&(G=ne);const Tt=W.isMesh&&W.matrixWorld.determinant()<0,At=Yl(R,G,$,j,W);_t.setMaterial(j,Tt);let Rt=$.index,qt=1;if(j.wireframe===!0){if(Rt=lt.getWireframeAttribute($),Rt===void 0)return;qt=2}const Yt=$.drawRange,kt=$.attributes.position;let ae=Yt.start*qt,pe=(Yt.start+Yt.count)*qt;mt!==null&&(ae=Math.max(ae,mt.start*qt),pe=Math.min(pe,(mt.start+mt.count)*qt)),Rt!==null?(ae=Math.max(ae,0),pe=Math.min(pe,Rt.count)):kt!=null&&(ae=Math.max(ae,0),pe=Math.min(pe,kt.count));const Re=pe-ae;if(Re<0||Re===1/0)return;U.setup(W,j,At,$,Rt);let Ee,he=D;if(Rt!==null&&(Ee=it.get(Rt),he=z,he.setIndex(Ee)),W.isMesh)j.wireframe===!0?(_t.setLineWidth(j.wireframeLinewidth*ct()),he.setMode(N.LINES)):he.setMode(N.TRIANGLES);else if(W.isLine){let Ht=j.linewidth;Ht===void 0&&(Ht=1),_t.setLineWidth(Ht*ct()),W.isLineSegments?he.setMode(N.LINES):W.isLineLoop?he.setMode(N.LINE_LOOP):he.setMode(N.LINE_STRIP)}else W.isPoints?he.setMode(N.POINTS):W.isSprite&&he.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ii("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))he.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ht=W._multiDrawStarts,Oe=W._multiDrawCounts,me=W._multiDrawCount,un=Rt?it.get(Rt).bytesPerElement:1,gi=vt.get(j).currentProgram.getUniforms();for(let Je=0;Je<me;Je++)gi.setValue(N,"_gl_DrawID",Je),he.render(Ht[Je]/un,Oe[Je])}else if(W.isInstancedMesh)he.renderInstances(ae,Re,W.count);else if($.isInstancedBufferGeometry){const Ht=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Oe=Math.min($.instanceCount,Ht);he.renderInstances(ae,Re,Oe)}else he.render(ae,Re)};function zt(R,G,$){R.transparent===!0&&R.side===de&&R.forceSinglePass===!1?(R.side=We,R.needsUpdate=!0,Es(R,G,$),R.side=On,R.needsUpdate=!0,Es(R,G,$),R.side=de):Es(R,G,$)}this.compile=function(R,G,$=null){$===null&&($=R),f=Xt.get($),f.init(G),x.push(f),$.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),R!==$&&R.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();const j=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const mt=W.material;if(mt)if(Array.isArray(mt))for(let Tt=0;Tt<mt.length;Tt++){const At=mt[Tt];zt(At,$,W),j.add(At)}else zt(mt,$,W),j.add(mt)}),f=x.pop(),j},this.compileAsync=function(R,G,$=null){const j=this.compile(R,G,$);return new Promise(W=>{function mt(){if(j.forEach(function(Tt){vt.get(Tt).currentProgram.isReady()&&j.delete(Tt)}),j.size===0){W(R);return}setTimeout(mt,10)}ut.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let re=null;function we(R){re&&re(R)}function $e(){Mn.stop()}function Cn(){Mn.start()}const Mn=new kl;Mn.setAnimationLoop(we),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(R){re=R,B.setAnimationLoop(R),R===null?Mn.stop():Mn.start()},B.addEventListener("sessionstart",$e),B.addEventListener("sessionend",Cn),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(G),G=B.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,G,I),f=Xt.get(R,x.length),f.init(G),x.push(f),Lt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),st.setFromProjectionMatrix(Lt),ot=this.localClippingEnabled,J=ft.init(this.clippingPlanes,ot),m=wt.get(R,M.length),m.init(),M.push(m),B.enabled===!0&&B.isPresenting===!0){const mt=v.xr.getDepthSensingMesh();mt!==null&&Rr(mt,G,-1/0,v.sortObjects)}Rr(R,G,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(dt,Mt),ht=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,ht&&Dt.addToRenderList(m,R),this.info.render.frame++,J===!0&&ft.beginShadows();const $=f.state.shadowsArray;Et.render($,R,G),J===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,W=m.transmissive;if(f.setupLights(),G.isArrayCamera){const mt=G.cameras;if(W.length>0)for(let Tt=0,At=mt.length;Tt<At;Tt++){const Rt=mt[Tt];La(j,W,R,Rt)}ht&&Dt.render(R);for(let Tt=0,At=mt.length;Tt<At;Tt++){const Rt=mt[Tt];Ia(m,R,Rt,Rt.viewport)}}else W.length>0&&La(j,W,R,G),ht&&Dt.render(R),Ia(m,R,G);I!==null&&C===0&&(L.updateMultisampleRenderTarget(I),L.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(v,R,G),U.resetDefaultState(),E=-1,T=null,x.pop(),x.length>0?(f=x[x.length-1],J===!0&&ft.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Rr(R,G,$,j){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||st.intersectsSprite(R)){j&&It.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Lt);const Tt=tt.update(R),At=R.material;At.visible&&m.push(R,Tt,At,$,It.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||st.intersectsObject(R))){const Tt=tt.update(R),At=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),It.copy(R.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),It.copy(Tt.boundingSphere.center)),It.applyMatrix4(R.matrixWorld).applyMatrix4(Lt)),Array.isArray(At)){const Rt=Tt.groups;for(let qt=0,Yt=Rt.length;qt<Yt;qt++){const kt=Rt[qt],ae=At[kt.materialIndex];ae&&ae.visible&&m.push(R,Tt,ae,$,It.z,kt)}}else At.visible&&m.push(R,Tt,At,$,It.z,null)}}const mt=R.children;for(let Tt=0,At=mt.length;Tt<At;Tt++)Rr(mt[Tt],G,$,j)}function Ia(R,G,$,j){const W=R.opaque,mt=R.transmissive,Tt=R.transparent;f.setupLightsView($),J===!0&&ft.setGlobalState(v.clippingPlanes,$),j&&_t.viewport(F.copy(j)),W.length>0&&bs(W,G,$),mt.length>0&&bs(mt,G,$),Tt.length>0&&bs(Tt,G,$),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function La(R,G,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new di(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Ss:Bn,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const mt=f.state.transmissionRenderTarget[j.id],Tt=j.viewport||F;mt.setSize(Tt.z*v.transmissionResolutionScale,Tt.w*v.transmissionResolutionScale);const At=v.getRenderTarget();v.setRenderTarget(mt),v.getClearColor(q),at=v.getClearAlpha(),at<1&&v.setClearColor(16777215,.5),v.clear(),ht&&Dt.render($);const Rt=v.toneMapping;v.toneMapping=Kn;const qt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),J===!0&&ft.setGlobalState(v.clippingPlanes,j),bs(R,$,j),L.updateMultisampleRenderTarget(mt),L.updateRenderTargetMipmap(mt),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let kt=0,ae=G.length;kt<ae;kt++){const pe=G[kt],Re=pe.object,Ee=pe.geometry,he=pe.material,Ht=pe.group;if(he.side===de&&Re.layers.test(j.layers)){const Oe=he.side;he.side=We,he.needsUpdate=!0,Na(Re,$,j,Ee,he,Ht),he.side=Oe,he.needsUpdate=!0,Yt=!0}}Yt===!0&&(L.updateMultisampleRenderTarget(mt),L.updateRenderTargetMipmap(mt))}v.setRenderTarget(At),v.setClearColor(q,at),qt!==void 0&&(j.viewport=qt),v.toneMapping=Rt}function bs(R,G,$){const j=G.isScene===!0?G.overrideMaterial:null;for(let W=0,mt=R.length;W<mt;W++){const Tt=R[W],At=Tt.object,Rt=Tt.geometry,qt=j===null?Tt.material:j,Yt=Tt.group;At.layers.test($.layers)&&Na(At,G,$,Rt,qt,Yt)}}function Na(R,G,$,j,W,mt){R.onBeforeRender(v,G,$,j,W,mt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(v,G,$,j,R,mt),W.transparent===!0&&W.side===de&&W.forceSinglePass===!1?(W.side=We,W.needsUpdate=!0,v.renderBufferDirect($,G,j,W,R,mt),W.side=On,W.needsUpdate=!0,v.renderBufferDirect($,G,j,W,R,mt),W.side=de):v.renderBufferDirect($,G,j,W,R,mt),R.onAfterRender(v,G,$,j,W,mt)}function Es(R,G,$){G.isScene!==!0&&(G=ne);const j=vt.get(R),W=f.state.lights,mt=f.state.shadowsArray,Tt=W.state.version,At=bt.getParameters(R,W.state,mt,G,$),Rt=bt.getProgramCacheKey(At);let qt=j.programs;j.environment=R.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(R.isMeshStandardMaterial?V:b).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",xt),qt=new Map,j.programs=qt);let Yt=qt.get(Rt);if(Yt!==void 0){if(j.currentProgram===Yt&&j.lightsStateVersion===Tt)return Ua(R,At),Yt}else At.uniforms=bt.getUniforms(R),R.onBeforeCompile(At,v),Yt=bt.acquireProgram(At,Rt),qt.set(Rt,Yt),j.uniforms=At.uniforms;const kt=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=ft.uniform),Ua(R,At),j.needsLights=Zl(R),j.lightsStateVersion=Tt,j.needsLights&&(kt.ambientLightColor.value=W.state.ambient,kt.lightProbe.value=W.state.probe,kt.directionalLights.value=W.state.directional,kt.directionalLightShadows.value=W.state.directionalShadow,kt.spotLights.value=W.state.spot,kt.spotLightShadows.value=W.state.spotShadow,kt.rectAreaLights.value=W.state.rectArea,kt.ltc_1.value=W.state.rectAreaLTC1,kt.ltc_2.value=W.state.rectAreaLTC2,kt.pointLights.value=W.state.point,kt.pointLightShadows.value=W.state.pointShadow,kt.hemisphereLights.value=W.state.hemi,kt.directionalShadowMap.value=W.state.directionalShadowMap,kt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,kt.spotShadowMap.value=W.state.spotShadowMap,kt.spotLightMatrix.value=W.state.spotLightMatrix,kt.spotLightMap.value=W.state.spotLightMap,kt.pointShadowMap.value=W.state.pointShadowMap,kt.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=Yt,j.uniformsList=null,Yt}function Da(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=pr.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Ua(R,G){const $=vt.get(R);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Yl(R,G,$,j,W){G.isScene!==!0&&(G=ne),L.resetTextureUnits();const mt=G.fog,Tt=j.isMeshStandardMaterial?G.environment:null,At=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ki,Rt=(j.isMeshStandardMaterial?V:b).get(j.envMap||Tt),qt=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Yt=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),kt=!!$.morphAttributes.position,ae=!!$.morphAttributes.normal,pe=!!$.morphAttributes.color;let Re=Kn;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Re=v.toneMapping);const Ee=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,he=Ee!==void 0?Ee.length:0,Ht=vt.get(j),Oe=f.state.lights;if(J===!0&&(ot===!0||R!==T)){const Xe=R===T&&j.id===E;ft.setState(j,R,Xe)}let me=!1;j.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Oe.state.version||Ht.outputColorSpace!==At||W.isBatchedMesh&&Ht.batching===!1||!W.isBatchedMesh&&Ht.batching===!0||W.isBatchedMesh&&Ht.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ht.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ht.instancing===!1||!W.isInstancedMesh&&Ht.instancing===!0||W.isSkinnedMesh&&Ht.skinning===!1||!W.isSkinnedMesh&&Ht.skinning===!0||W.isInstancedMesh&&Ht.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ht.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ht.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ht.instancingMorph===!1&&W.morphTexture!==null||Ht.envMap!==Rt||j.fog===!0&&Ht.fog!==mt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ft.numPlanes||Ht.numIntersection!==ft.numIntersection)||Ht.vertexAlphas!==qt||Ht.vertexTangents!==Yt||Ht.morphTargets!==kt||Ht.morphNormals!==ae||Ht.morphColors!==pe||Ht.toneMapping!==Re||Ht.morphTargetsCount!==he)&&(me=!0):(me=!0,Ht.__version=j.version);let un=Ht.currentProgram;me===!0&&(un=Es(j,G,W));let gi=!1,Je=!1,ji=!1;const Se=un.getUniforms(),nn=Ht.uniforms;if(_t.useProgram(un.program)&&(gi=!0,Je=!0,ji=!0),j.id!==E&&(E=j.id,Je=!0),gi||T!==R){_t.buffers.depth.getReversed()?(nt.copy(R.projectionMatrix),su(nt),ru(nt),Se.setValue(N,"projectionMatrix",nt)):Se.setValue(N,"projectionMatrix",R.projectionMatrix),Se.setValue(N,"viewMatrix",R.matrixWorldInverse);const Ke=Se.map.cameraPosition;Ke!==void 0&&Ke.setValue(N,Zt.setFromMatrixPosition(R.matrixWorld)),yt.logarithmicDepthBuffer&&Se.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Se.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),T!==R&&(T=R,Je=!0,ji=!0)}if(W.isSkinnedMesh){Se.setOptional(N,W,"bindMatrix"),Se.setOptional(N,W,"bindMatrixInverse");const Xe=W.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Se.setValue(N,"boneTexture",Xe.boneTexture,L))}W.isBatchedMesh&&(Se.setOptional(N,W,"batchingTexture"),Se.setValue(N,"batchingTexture",W._matricesTexture,L),Se.setOptional(N,W,"batchingIdTexture"),Se.setValue(N,"batchingIdTexture",W._indirectTexture,L),Se.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&Se.setValue(N,"batchingColorTexture",W._colorsTexture,L));const sn=$.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&Vt.update(W,$,un),(Je||Ht.receiveShadow!==W.receiveShadow)&&(Ht.receiveShadow=W.receiveShadow,Se.setValue(N,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(nn.envMap.value=Rt,nn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(nn.envMapIntensity.value=G.environmentIntensity),Je&&(Se.setValue(N,"toneMappingExposure",v.toneMappingExposure),Ht.needsLights&&Kl(nn,ji),mt&&j.fog===!0&&gt.refreshFogUniforms(nn,mt),gt.refreshMaterialUniforms(nn,j,X,pt,f.state.transmissionRenderTarget[R.id]),pr.upload(N,Da(Ht),nn,L)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(pr.upload(N,Da(Ht),nn,L),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Se.setValue(N,"center",W.center),Se.setValue(N,"modelViewMatrix",W.modelViewMatrix),Se.setValue(N,"normalMatrix",W.normalMatrix),Se.setValue(N,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Xe=j.uniformsGroups;for(let Ke=0,Pr=Xe.length;Ke<Pr;Ke++){const $n=Xe[Ke];w.update($n,un),w.bind($n,un)}}return un}function Kl(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Zl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,G,$){vt.get(R.texture).__webglTexture=G,vt.get(R.depthTexture).__webglTexture=$;const j=vt.get(R);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=$===void 0,j.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,G){const $=vt.get(R);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0};const $l=N.createFramebuffer();this.setRenderTarget=function(R,G=0,$=0){I=R,y=G,C=$;let j=!0,W=null,mt=!1,Tt=!1;if(R){const Rt=vt.get(R);if(Rt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(N.FRAMEBUFFER,null),j=!1;else if(Rt.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Rt.__hasExternalTextures)L.rebindTextures(R,vt.get(R.texture).__webglTexture,vt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const kt=R.depthTexture;if(Rt.__boundDepthTexture!==kt){if(kt!==null&&vt.has(kt)&&(R.width!==kt.image.width||R.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const qt=R.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Tt=!0);const Yt=vt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Yt[G])?W=Yt[G][$]:W=Yt[G],mt=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?W=vt.get(R).__webglMultisampledFramebuffer:Array.isArray(Yt)?W=Yt[$]:W=Yt,F.copy(R.viewport),K.copy(R.scissor),Z=R.scissorTest}else F.copy(Ct).multiplyScalar(X).floor(),K.copy(Gt).multiplyScalar(X).floor(),Z=ee;if($!==0&&(W=$l),_t.bindFramebuffer(N.FRAMEBUFFER,W)&&j&&_t.drawBuffers(R,W),_t.viewport(F),_t.scissor(K),_t.setScissorTest(Z),mt){const Rt=vt.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Rt.__webglTexture,$)}else if(Tt){const Rt=vt.get(R.texture),qt=G;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.__webglTexture,$,qt)}else if(R!==null&&$!==0){const Rt=vt.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Rt.__webglTexture,$)}E=-1},this.readRenderTargetPixels=function(R,G,$,j,W,mt,Tt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(At=At[Tt]),At){_t.bindFramebuffer(N.FRAMEBUFFER,At);try{const Rt=R.texture,qt=Rt.format,Yt=Rt.type;if(!yt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-j&&$>=0&&$<=R.height-W&&N.readPixels(G,$,j,W,H.convert(qt),H.convert(Yt),mt)}finally{const Rt=I!==null?vt.get(I).__webglFramebuffer:null;_t.bindFramebuffer(N.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(R,G,$,j,W,mt,Tt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(At=At[Tt]),At){const Rt=R.texture,qt=Rt.format,Yt=Rt.type;if(!yt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=R.width-j&&$>=0&&$<=R.height-W){_t.bindFramebuffer(N.FRAMEBUFFER,At);const kt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,kt),N.bufferData(N.PIXEL_PACK_BUFFER,mt.byteLength,N.STREAM_READ),N.readPixels(G,$,j,W,H.convert(qt),H.convert(Yt),0);const ae=I!==null?vt.get(I).__webglFramebuffer:null;_t.bindFramebuffer(N.FRAMEBUFFER,ae);const pe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await iu(N,pe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,kt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,mt),N.deleteBuffer(kt),N.deleteSync(pe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,G=null,$=0){R.isTexture!==!0&&(ii("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,R=arguments[1]);const j=Math.pow(2,-$),W=Math.floor(R.image.width*j),mt=Math.floor(R.image.height*j),Tt=G!==null?G.x:0,At=G!==null?G.y:0;L.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,Tt,At,W,mt),_t.unbindTexture()};const Jl=N.createFramebuffer(),jl=N.createFramebuffer();this.copyTextureToTexture=function(R,G,$=null,j=null,W=0,mt=null){R.isTexture!==!0&&(ii("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1],G=arguments[2],mt=arguments[3]||0,$=null),mt===null&&(W!==0?(ii("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=W,W=0):mt=0);let Tt,At,Rt,qt,Yt,kt,ae,pe,Re;const Ee=R.isCompressedTexture?R.mipmaps[mt]:R.image;if($!==null)Tt=$.max.x-$.min.x,At=$.max.y-$.min.y,Rt=$.isBox3?$.max.z-$.min.z:1,qt=$.min.x,Yt=$.min.y,kt=$.isBox3?$.min.z:0;else{const sn=Math.pow(2,-W);Tt=Math.floor(Ee.width*sn),At=Math.floor(Ee.height*sn),R.isDataArrayTexture?Rt=Ee.depth:R.isData3DTexture?Rt=Math.floor(Ee.depth*sn):Rt=1,qt=0,Yt=0,kt=0}j!==null?(ae=j.x,pe=j.y,Re=j.z):(ae=0,pe=0,Re=0);const he=H.convert(G.format),Ht=H.convert(G.type);let Oe;G.isData3DTexture?(L.setTexture3D(G,0),Oe=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(L.setTexture2DArray(G,0),Oe=N.TEXTURE_2D_ARRAY):(L.setTexture2D(G,0),Oe=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);const me=N.getParameter(N.UNPACK_ROW_LENGTH),un=N.getParameter(N.UNPACK_IMAGE_HEIGHT),gi=N.getParameter(N.UNPACK_SKIP_PIXELS),Je=N.getParameter(N.UNPACK_SKIP_ROWS),ji=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ee.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ee.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,qt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Yt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,kt);const Se=R.isDataArrayTexture||R.isData3DTexture,nn=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const sn=vt.get(R),Xe=vt.get(G),Ke=vt.get(sn.__renderTarget),Pr=vt.get(Xe.__renderTarget);_t.bindFramebuffer(N.READ_FRAMEBUFFER,Ke.__webglFramebuffer),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,Pr.__webglFramebuffer);for(let $n=0;$n<Rt;$n++)Se&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vt.get(R).__webglTexture,W,kt+$n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vt.get(G).__webglTexture,mt,Re+$n)),N.blitFramebuffer(qt,Yt,Tt,At,ae,pe,Tt,At,N.DEPTH_BUFFER_BIT,N.NEAREST);_t.bindFramebuffer(N.READ_FRAMEBUFFER,null),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||vt.has(R)){const sn=vt.get(R),Xe=vt.get(G);_t.bindFramebuffer(N.READ_FRAMEBUFFER,Jl),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,jl);for(let Ke=0;Ke<Rt;Ke++)Se?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,sn.__webglTexture,W,kt+Ke):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,sn.__webglTexture,W),nn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xe.__webglTexture,mt,Re+Ke):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Xe.__webglTexture,mt),W!==0?N.blitFramebuffer(qt,Yt,Tt,At,ae,pe,Tt,At,N.COLOR_BUFFER_BIT,N.NEAREST):nn?N.copyTexSubImage3D(Oe,mt,ae,pe,Re+Ke,qt,Yt,Tt,At):N.copyTexSubImage2D(Oe,mt,ae,pe,qt,Yt,Tt,At);_t.bindFramebuffer(N.READ_FRAMEBUFFER,null),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else nn?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Oe,mt,ae,pe,Re,Tt,At,Rt,he,Ht,Ee.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(Oe,mt,ae,pe,Re,Tt,At,Rt,he,Ee.data):N.texSubImage3D(Oe,mt,ae,pe,Re,Tt,At,Rt,he,Ht,Ee):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,mt,ae,pe,Tt,At,he,Ht,Ee.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,mt,ae,pe,Ee.width,Ee.height,he,Ee.data):N.texSubImage2D(N.TEXTURE_2D,mt,ae,pe,Tt,At,he,Ht,Ee);N.pixelStorei(N.UNPACK_ROW_LENGTH,me),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,un),N.pixelStorei(N.UNPACK_SKIP_PIXELS,gi),N.pixelStorei(N.UNPACK_SKIP_ROWS,Je),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ji),mt===0&&G.generateMipmaps&&N.generateMipmap(Oe),_t.unbindTexture()},this.copyTextureToTexture3D=function(R,G,$=null,j=null,W=0){return R.isTexture!==!0&&(ii("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,j=arguments[1]||null,R=arguments[2],G=arguments[3],W=arguments[4]||0),ii('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,G,$,j,W)},this.initRenderTarget=function(R){vt.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),_t.unbindTexture()},this.resetState=function(){y=0,C=0,I=null,_t.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}class Kg extends Pu{constructor(){super();const t=new ie;t.deleteAttribute("uv");const e=new Ot({side:We}),n=new Ot,i=new Bl(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new P(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new P(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new P(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new P(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new P(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new P(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const p=new P(t,n);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);const g=new P(t,Fi(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);const u=new P(t,Fi(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const d=new P(t,Fi(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const _=new P(t,Fi(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new P(t,Fi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const f=new P(t,Fi(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Fi(s){const t=new ce;return t.color.setScalar(s),t}function Pa(s="#ffffff",t="#ffe082",e="rgba(255,190,60,0)"){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d"),r=i.createRadialGradient(128,128,2,128,128,126);r.addColorStop(0,s),r.addColorStop(.28,t),r.addColorStop(.65,e),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,256,256);const o=new le(n);return o.colorSpace=te,o}function Zg(){const t=document.createElement("canvas"),e=document.createElement("canvas");t.width=e.width=1024,t.height=e.height=1024;const n=t.getContext("2d"),i=e.getContext("2d"),r=n.createRadialGradient(512,512,40,512,512,520);r.addColorStop(0,"#fbf6eb"),r.addColorStop(.55,"#eee5d4"),r.addColorStop(1,"#ddd0b7"),n.fillStyle=r,n.fillRect(0,0,1024,1024),i.fillStyle="#c8c8c8",i.fillRect(0,0,1024,1024);for(let c=0;c<80;c++){n.strokeStyle=c%3===0?"rgba(170, 152, 122, 0.22)":"rgba(255, 252, 244, 0.35)",n.lineWidth=1+Math.random()*2.5,i.strokeStyle="rgba(145, 145, 145, 0.28)",i.lineWidth=1.5,n.beginPath(),i.beginPath();let l=Math.random()*1024,h=Math.random()*1024;n.moveTo(l,h),i.moveTo(l,h);for(let p=0;p<6;p++)l+=(Math.random()-.5)*140,h+=(Math.random()-.5)*140,n.lineTo(l,h),i.lineTo(l,h);n.stroke(),i.stroke()}[115,210,315,420,488].forEach((c,l)=>{n.strokeStyle=l%2===0?"#d8a63c":"rgba(155, 138, 108, 0.55)",n.lineWidth=l%2===0?6:2.5,n.beginPath(),n.arc(512,512,c,0,Math.PI*2),n.stroke(),i.strokeStyle="#555555",i.lineWidth=4,i.beginPath(),i.arc(512,512,c,0,Math.PI*2),i.stroke()});for(let c=0;c<20;c++){const l=c/20*Math.PI*2;n.strokeStyle=c%2===0?"rgba(216, 166, 60, 0.52)":"rgba(150, 135, 110, 0.36)",n.lineWidth=c%2===0?3.5:2,n.beginPath(),n.moveTo(512+Math.cos(l)*115,512+Math.sin(l)*115),n.lineTo(512+Math.cos(l)*500,512+Math.sin(l)*500),n.stroke(),i.strokeStyle="#686868",i.lineWidth=3,i.beginPath(),i.moveTo(512+Math.cos(l)*115,512+Math.sin(l)*115),i.lineTo(512+Math.cos(l)*500,512+Math.sin(l)*500),i.stroke()}n.strokeStyle="#e3b03b",n.lineWidth=5,n.beginPath();for(let c=0;c<=5;c++){const l=c*2%5/5*Math.PI*2-Math.PI/2,h=512+Math.cos(l)*108,p=512+Math.sin(l)*108;c===0?n.moveTo(h,p):n.lineTo(h,p)}n.stroke();const o=new le(t);o.colorSpace=te,o.anisotropy=8;const a=new le(e);return a.anisotropy=8,{map:o,bumpMap:a}}function cg(){const s=document.createElement("canvas"),t=document.createElement("canvas");s.width=t.width=512,s.height=t.height=512;const e=s.getContext("2d"),n=t.getContext("2d");e.fillStyle="#f2ebdc",e.fillRect(0,0,512,512),n.fillStyle="#a0a0a0",n.fillRect(0,0,512,512);const i=16,r=512/i;for(let c=0;c<i;c++){const l=c*r,h=e.createLinearGradient(l,0,l+r,0);h.addColorStop(0,"#d8ccb4"),h.addColorStop(.5,"#fbf7ee"),h.addColorStop(1,"#d8ccb4"),e.fillStyle=h,e.fillRect(l,0,r,512);const p=n.createLinearGradient(l,0,l+r,0);p.addColorStop(0,"#555"),p.addColorStop(.5,"#efefef"),p.addColorStop(1,"#555"),n.fillStyle=p,n.fillRect(l,0,r,512)}e.fillStyle="#d9a438",e.fillRect(0,24,512,16),e.fillRect(0,470,512,16);const o=new le(s);o.colorSpace=te;const a=new le(t);return{map:o,bumpMap:a}}function lg(){const s=document.createElement("canvas");s.width=512,s.height=1024;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,512,0);e.addColorStop(0,"#590d16"),e.addColorStop(.12,"#8b1623"),e.addColorStop(.5,"#a61c2c"),e.addColorStop(.88,"#8b1623"),e.addColorStop(1,"#590d16"),t.fillStyle=e,t.fillRect(0,0,512,1024);for(let i=0;i<6e3;i++)t.fillStyle=Math.random()>.5?"rgba(255,215,170,0.035)":"rgba(0,0,0,0.06)",t.fillRect(Math.random()*512,Math.random()*1024,3,2);t.fillStyle="#e8b948",t.fillRect(28,0,18,1024),t.fillRect(466,0,18,1024),t.fillStyle="#fff0b3",t.fillRect(54,0,5,1024),t.fillRect(453,0,5,1024),t.strokeStyle="#f3c654",t.lineWidth=5;for(let i=128;i<1024;i+=256){t.beginPath(),t.arc(256,i,64,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(256,i,42,0,Math.PI*2),t.stroke();for(let r=0;r<8;r++){const o=r/8*Math.PI*2;t.beginPath(),t.moveTo(256+Math.cos(o)*44,i+Math.sin(o)*44),t.lineTo(256+Math.cos(o)*76,i+Math.sin(o)*76),t.stroke()}}const n=new le(s);return n.wrapS=n.wrapT=Fe,n.repeat.set(1,3.5),n.colorSpace=te,n}function hg(){const s=document.createElement("canvas");s.width=512,s.height=768;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,768);e.addColorStop(0,"#fff7cc"),e.addColorStop(.28,"#f5c542"),e.addColorStop(.55,"#3b82f6"),e.addColorStop(.82,"#1e3a8a"),e.addColorStop(1,"#1e1b4b"),t.fillStyle=e,t.fillRect(0,0,512,768);const n=t.createRadialGradient(256,210,12,256,210,160);n.addColorStop(0,"#ffffff"),n.addColorStop(.45,"#fde047"),n.addColorStop(1,"rgba(245, 197, 66, 0)"),t.fillStyle=n,t.beginPath(),t.arc(256,210,160,0,Math.PI*2),t.fill(),["#f5c542","#2ecc71","#2998ff","#ff4733","#c68346"].forEach((o,a)=>{const c=a/5*Math.PI*2-Math.PI/2,l=256+Math.cos(c)*115,h=480+Math.sin(c)*115;t.fillStyle=o,t.beginPath(),t.arc(l,h,42,0,Math.PI*2),t.fill(),t.strokeStyle="#1f1912",t.lineWidth=8,t.stroke()}),t.strokeStyle="#231b12",t.lineWidth=10;for(let o=64;o<512;o+=128)t.beginPath(),t.moveTo(o,0),t.lineTo(o,768),t.stroke();for(let o=128;o<768;o+=128)t.beginPath(),t.moveTo(0,o),t.lineTo(512,o),t.stroke();t.strokeRect(10,10,492,748);const r=new le(s);return r.colorSpace=te,r}function $g(){const s=document.createElement("canvas"),t=document.createElement("canvas");s.width=t.width=512,s.height=t.height=512;const e=s.getContext("2d"),n=t.getContext("2d");e.fillStyle="#4f3523",e.fillRect(0,0,512,512),n.fillStyle="#777",n.fillRect(0,0,512,512);for(let o=0;o<420;o++){const a=Math.random()*512,c=Math.random()*512,l=35+Math.random()*110,h=3+Math.random()*8;e.fillStyle=Math.random()>.5?"#3b2517":"#6b4931",e.fillRect(a,c,h,l),n.fillStyle=Math.random()>.5?"#2a2a2a":"#d6d6d6",n.fillRect(a,c,h,l)}const i=new le(s);i.wrapS=i.wrapT=Fe,i.repeat.set(2,4),i.colorSpace=te;const r=new le(t);return r.wrapS=r.wrapT=Fe,r.repeat.set(2,4),{map:i,bumpMap:r}}function ug(s="green"){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.clearRect(0,0,512,512);const n={green:["#24592c","#337a3a","#489e47","#6cc255","#9ee06e"],golden:["#b56e1c","#d98f24","#f2b838","#ffd966","#fff0a8"],blossom:["#c95b84","#e37ba2","#f7a6c4","#ffd0e2","#fff0f6"]},i=n[s]||n.green;for(let o=0;o<88;o++){const a=Math.random()*Math.PI*2,c=Math.pow(Math.random(),.72)*165,l=256+Math.cos(a)*c,h=256+Math.sin(a)*c,p=a+(Math.random()-.5)*1.1,g=34+Math.random()*34,u=16+Math.random()*14,d=Math.max(0,Math.min(4,Math.floor((256-h)*.009+2.1+Math.random()*1.3)));e.save(),e.translate(l,h),e.rotate(p),e.fillStyle=i[d],e.beginPath(),e.moveTo(-g*.5,0),e.quadraticCurveTo(0,-u,g*.5,0),e.quadraticCurveTo(0,u,-g*.5,0),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,220,0.22)",e.lineWidth=1.5,e.beginPath(),e.moveTo(-g*.4,0),e.lineTo(g*.35,0),e.stroke(),e.restore()}const r=new le(t);return r.colorSpace=te,r}function Jg(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,512,512);e.addColorStop(0,"#58a146"),e.addColorStop(.5,"#6cb852"),e.addColorStop(1,"#4b9040"),t.fillStyle=e,t.fillRect(0,0,512,512);for(let r=0;r<28;r++){const o=Math.random()*512,a=Math.random()*512,c=28+Math.random()*64,l=t.createRadialGradient(o,a,2,o,a,c);l.addColorStop(0,r%2===0?"rgba(155, 224, 96, 0.28)":"rgba(48, 108, 46, 0.24)"),l.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=l,t.beginPath(),t.arc(o,a,c,0,Math.PI*2),t.fill()}for(let r=0;r<7200;r++){const o=Math.random()*512,a=Math.random()*512;t.fillStyle=r%3===0?"rgba(152, 224, 98, 0.52)":r%3===1?"rgba(46, 98, 42, 0.42)":"rgba(235, 248, 148, 0.22)",t.fillRect(o,a,2.2,7+Math.random()*5)}const n=["#fffdf2","#fde047","#fbcfe8","#bae6fd"];for(let r=0;r<65;r++){const o=Math.random()*512,a=Math.random()*512;t.fillStyle=n[r%n.length],t.beginPath(),t.arc(o,a,2.2+r%2,0,Math.PI*2),t.fill()}const i=new le(s);return i.wrapS=i.wrapT=Fe,i.repeat.set(22,22),i.colorSpace=te,i}function jg(){const s=document.createElement("canvas");s.width=256,s.height=256;const t=s.getContext("2d");t.clearRect(0,0,256,256);for(let n=0;n<15;n++){const i=28+n/14*200,r=(n-7)/7*42+(Math.random()-.5)*20,o=115+Math.random()*110,a=t.createLinearGradient(i,256,i+r,256-o);a.addColorStop(0,"#2a6b2e"),a.addColorStop(.55,"#59b848"),a.addColorStop(1,"#bdf278"),t.fillStyle=a,t.beginPath(),t.moveTo(i-10,256),t.quadraticCurveTo(i+r*.4-4,256-o*.55,i+r,256-o),t.quadraticCurveTo(i+r*.4+6,256-o*.55,i+10,256),t.closePath(),t.fill()}["#fff8d6","#fde047","#fda4af"].forEach((n,i)=>{t.fillStyle=n,t.beginPath(),t.arc(72+i*56,92+i%2*26,9,0,Math.PI*2),t.fill()});const e=new le(s);return e.colorSpace=te,e}function Qg(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,512,512);e.addColorStop(0,"#787266"),e.addColorStop(.5,"#625c52"),e.addColorStop(1,"#4c4740"),t.fillStyle=e,t.fillRect(0,0,512,512);for(let i=0;i<48;i++){const r=Math.random()*512,o=Math.random()*512,a=36+Math.random()*72,c=24+Math.random()*48;t.fillStyle=i%2===0?"rgba(218, 208, 190, 0.14)":"rgba(28, 25, 22, 0.22)",t.fillRect(r,o,a,c),t.strokeStyle="rgba(24, 20, 18, 0.35)",t.lineWidth=2,t.strokeRect(r,o,a,c)}t.strokeStyle="#f5c542",t.shadowColor="#f5c542",t.shadowBlur=10,t.lineWidth=4;for(let i=0;i<5;i++){t.beginPath();let r=i*105+24,o=0;t.moveTo(r,o);for(let a=0;a<8;a++)r+=(Math.random()-.5)*65,o+=68,t.lineTo(r,o);t.stroke()}const n=new le(s);return n.wrapS=n.wrapT=Fe,n.colorSpace=te,n}function t_(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");t.fillStyle="#5e3d24",t.fillRect(0,0,512,512);for(let n=0;n<240;n++){const i=Math.random()*512,r=Math.random()*512,o=5+Math.random()*14,a=40+Math.random()*120;t.fillStyle=n%3===0?"#785031":n%3===1?"#422917":"#8c5e3a",t.fillRect(i,r,o,a)}for(let n=0;n<45;n++){const i=Math.random()*512,r=Math.random()*512,o=t.createRadialGradient(i,r,3,i,r,32);o.addColorStop(0,"rgba(74, 184, 86, 0.55)"),o.addColorStop(1,"rgba(34, 120, 52, 0)"),t.fillStyle=o,t.beginPath(),t.arc(i,r,32,0,Math.PI*2),t.fill()}const e=new le(s);return e.wrapS=e.wrapT=Fe,e.colorSpace=te,e}function e_(){const t=document.createElement("canvas"),e=document.createElement("canvas");t.width=e.width=512,t.height=e.height=512;const n=t.getContext("2d"),i=e.getContext("2d");n.fillStyle="#9a8e7a",n.fillRect(0,0,512,512),i.fillStyle="#404040",i.fillRect(0,0,512,512);const r=16,o=12,a=512/r,c=512/o;for(let p=0;p<r;p++){const g=p%2*(c*.5);for(let u=-1;u<=o;u++){const d=u*c+g+2,_=p*a+2,m=192+(p*37+u*53)%36-18;n.fillStyle=`rgb(${m+12}, ${m+4}, ${m-12})`,n.fillRect(d,_,c-4,a-4),i.fillStyle=`rgb(${180+(p*19+u*29)%45}, ${180+(p*19+u*29)%45}, ${180+(p*19+u*29)%45})`,i.fillRect(d+1,_+1,c-6,a-6)}}const l=new le(t);l.wrapS=l.wrapT=Fe,l.repeat.set(18,18),l.colorSpace=te,l.anisotropy=8;const h=new le(e);return h.wrapS=h.wrapT=Fe,h.repeat.set(18,18),{map:l,bumpMap:h}}function dg(s="#e6dcc8",t="#593e28",e="#ffd984"){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,512,340),i.fillStyle="#bfb4a0",i.fillRect(0,340,512,172),i.strokeStyle="rgba(90, 82, 70, 0.45)",i.lineWidth=3;for(let c=368;c<512;c+=36)i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.stroke();i.fillStyle=t,i.fillRect(0,0,512,18),i.fillRect(0,168,512,16),i.fillRect(0,332,512,18),[0,165,335,494].forEach(c=>i.fillRect(c,0,18,340)),i.strokeStyle=t,i.lineWidth=10,i.beginPath(),i.moveTo(18,18),i.lineTo(165,168),i.moveTo(494,18),i.lineTo(353,168),i.stroke();const r=[86,256,424];[68,224].forEach(c=>{r.forEach(l=>{i.fillStyle=t,i.fillRect(l-34,c-6,68,86);const h=i.createLinearGradient(l,c,l,c+74);h.addColorStop(0,"#6a87a8"),h.addColorStop(.55,e),h.addColorStop(1,"#f0a848"),i.fillStyle=h,i.fillRect(l-26,c+2,52,70),i.fillStyle=t,i.fillRect(l-2,c+2,4,70),i.fillRect(l-26,c+35,52,4),i.fillStyle="#d4c8b2",i.fillRect(l-38,c+76,76,8),i.fillStyle="#5c381f",i.fillRect(l-34,c+80,68,12),i.fillStyle="#3c8c42";for(let p=-26;p<=26;p+=13)i.beginPath(),i.arc(l+p,c+78,7,0,Math.PI*2),i.fill();["#f43f5e","#fbbf24","#f472b6"].forEach((p,g)=>{i.fillStyle=p,i.beginPath(),i.arc(l-20+g*20,c+76,4.5,0,Math.PI*2),i.fill()})})}),i.fillStyle=t,i.fillRect(216,392,80,120),i.fillStyle="#422c1b",i.fillRect(224,400,64,112),i.fillStyle="#e6b84c",i.beginPath(),i.arc(274,460,5,0,Math.PI*2),i.fill(),[92,420].forEach(c=>{i.fillStyle=t,i.fillRect(c-44,396,88,72),i.fillStyle=e,i.fillRect(c-36,404,72,56),i.fillStyle=t,i.fillRect(c-2,404,4,56)});const a=new le(n);return a.colorSpace=te,a}function n_(s="#9e4738",t="#733024"){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle=s,n.fillRect(0,0,256,256);for(let r=0;r<256;r+=22){n.fillStyle=t,n.fillRect(0,r,256,4);for(let o=r%44===0?0:12;o<256;o+=24)n.strokeStyle="rgba(0,0,0,0.22)",n.lineWidth=2,n.beginPath(),n.arc(o+12,r+10,11,0,Math.PI),n.stroke()}const i=new le(e);return i.wrapS=i.wrapT=Fe,i.repeat.set(3,2),i.colorSpace=te,i}function fg({skinTone:s="#fde4cf",eyeColor:t="#f5b82e",hairColor:e="#e4e8f0"}){const n=document.createElement("canvas");n.width=1024,n.height=1024;const i=n.getContext("2d"),r=i.createLinearGradient(0,260,0,780);r.addColorStop(0,s),r.addColorStop(.7,s),r.addColorStop(1,"#ecc0a8"),i.fillStyle=r,i.fillRect(0,0,1024,1024),[412,612].forEach(a=>{const c=i.createRadialGradient(a,608,6,a,608,56);c.addColorStop(0,"rgba(255, 118, 128, 0.34)"),c.addColorStop(1,"rgba(255, 118, 128, 0)"),i.fillStyle=c,i.beginPath(),i.ellipse(a,608,36,52,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255, 110, 125, 0.24)",i.lineWidth=3;for(let l=-1;l<=1;l++)i.beginPath(),i.moveTo(a+l*11-5,616),i.lineTo(a+l*11+5,598),i.stroke()}),[444,580].forEach((a,c)=>{const l=c===0?-1:1;i.fillStyle="rgba(130, 74, 78, 0.20)",i.beginPath(),i.ellipse(a,496,36,52,0,Math.PI,Math.PI*2),i.fill();const h=i.createLinearGradient(a,476,a,594);h.addColorStop(0,"#cfd4e6"),h.addColorStop(.28,"#f8f9ff"),h.addColorStop(1,"#ffffff"),i.fillStyle=h,i.beginPath(),i.ellipse(a,534,33,60,0,0,Math.PI*2),i.fill();const p=i.createLinearGradient(a,480,a,590);p.addColorStop(0,"#0e1022"),p.addColorStop(.22,"#241c38"),p.addColorStop(.48,t),p.addColorStop(.76,t),p.addColorStop(.92,"#fff5c8"),p.addColorStop(1,"#ffffff"),i.fillStyle=p,i.beginPath(),i.ellipse(a,536,24.5,49,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(15, 12, 28, 0.55)",i.lineWidth=4,i.beginPath(),i.ellipse(a,536,24.5,49,0,0,Math.PI*2),i.stroke(),i.fillStyle="#0c0c1a",i.beginPath(),i.ellipse(a,533,10.5,22,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255, 255, 248, 0.88)",i.lineWidth=6.5,i.beginPath(),i.arc(a,544,17,.22,Math.PI-.22),i.stroke(),i.fillStyle="#ffffff",i.beginPath(),i.ellipse(a-9.5,506,8.2,13.5,-.15,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(a+9.5,554,4.4,7.2,0,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(a+7,496,3.2,4.8,0,0,Math.PI*2),i.fill(),i.strokeStyle="#181118",i.lineWidth=13.5,i.lineCap="round",i.beginPath(),i.moveTo(a-33,514+l*4),i.quadraticCurveTo(a,456,a+33,514-l*4),i.stroke(),i.lineWidth=8.5,i.beginPath(),i.moveTo(a+l*30,508),i.lineTo(a+l*41,494),i.stroke(),i.strokeStyle="rgba(42, 26, 34, 0.52)",i.lineWidth=4.2,i.beginPath(),i.moveTo(a-22,586),i.quadraticCurveTo(a,598,a+22,586),i.stroke(),i.strokeStyle="rgba(104, 62, 54, 0.58)",i.lineWidth=4,i.beginPath(),i.moveTo(a-26,466),i.quadraticCurveTo(a,444,a+26,466),i.stroke(),i.strokeStyle=e==="#e4e8f0"?"#707486":e,i.lineWidth=7.2,i.beginPath(),i.moveTo(a-27,428-l*6),i.quadraticCurveTo(a,412,a+27,428+l*6),i.stroke()}),i.fillStyle="rgba(175, 112, 88, 0.36)",i.beginPath(),i.ellipse(515,598,3.6,8.5,.15,0,Math.PI*2),i.fill(),i.fillStyle="rgba(255, 250, 245, 0.55)",i.beginPath(),i.ellipse(509,593,2.5,6.5,0,0,Math.PI*2),i.fill(),i.fillStyle="rgba(218, 118, 118, 0.34)",i.beginPath(),i.ellipse(512,656,17,10,0,0,Math.PI*2),i.fill(),i.strokeStyle="#9c4a46",i.lineWidth=5.5,i.lineCap="round",i.beginPath(),i.moveTo(492,648),i.quadraticCurveTo(512,664,532,648),i.stroke(),i.fillStyle="rgba(255, 245, 245, 0.65)",i.beginPath(),i.ellipse(512,659,6,3.5,0,0,Math.PI*2),i.fill();const o=new le(n);return o.colorSpace=te,o.anisotropy=8,o}function i_(){return new Promise(s=>{const t=new Image;t.crossOrigin="anonymous",t.onload=()=>{const e=[],n=t.width/5,i=Math.floor(t.height*.74),r=Math.floor(t.height*.08);for(let o=0;o<5;o++){const a=document.createElement("canvas"),c=384;a.width=c,a.height=c;const l=a.getContext("2d"),h=Math.floor(o*n+n*.06),p=Math.floor(n*.88);l.drawImage(t,h,r,p,i,32,16,c-64,c-32);const g=l.getImageData(0,0,c,c),u=g.data;for(let _=0;_<u.length;_+=4){const m=u[_],f=u[_+1],M=u[_+2],x=Math.max(m,f,M),v=Math.min(m,f,M),S=x-v,y=.299*m+.587*f+.114*M,C=Math.max(y-40,S*1.45-16),I=Math.max(0,Math.min(1,C/38)),E=_/4%c,T=Math.floor(_/4/c),F=(E-c/2)/(c*.48),K=(T-c/2)/(c*.48),Z=Math.max(0,Math.min(1,(1-Math.hypot(F,K))*3.8));u[_+3]=Math.round(I*Z*255)}l.putImageData(g,0,0);const d=new le(a);d.colorSpace=te,e.push(d)}s(e)},t.onerror=()=>s([]),t.src="./assets/stones/bo_5_vien_da_ngu_hanh.jpg"})}let fo=null,po=null;function Xl(s){const t=document.createElement("canvas");t.width=256,t.height=1;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,0);s.forEach(([r,o])=>n.addColorStop(r,o)),e.fillStyle=n,e.fillRect(0,0,256,1);const i=new le(t);return i.minFilter=ln,i.magFilter=ln,i.generateMipmaps=!1,i}function pg(){return fo||(fo=Xl([[0,"#6a6d85"],[.36,"#767a96"],[.44,"#c7cad8"],[.74,"#eceef5"],[.82,"#ffffff"],[1,"#ffffff"]])),fo}function mg(){return po||(po=Xl([[0,"#d89b8d"],[.34,"#e3ad9e"],[.44,"#f8dfd4"],[.84,"#fff7f2"],[1,"#ffffff"]])),po}function on({color:s=16777215,map:t=null,bumpMap:e=null,bumpScale:n=.04,isSkin:i=!1,isHair:r=!1,isMetal:o=!1,rimColor:a=16774097,rimStrength:c=.42,emissive:l=0,emissiveIntensity:h=0,side:p=On,transparent:g=!1,opacity:u=1}){if(o)return new Ot({color:s,map:t,bumpMap:e,bumpScale:n,roughness:.24,metalness:.88,emissive:l,emissiveIntensity:h,side:p,transparent:g,opacity:u});const d=new gd({color:s,map:t,bumpMap:e,bumpScale:n,gradientMap:i?mg():pg(),emissive:l,emissiveIntensity:h,side:p,transparent:g,opacity:u}),_=new Ut(a);return d.customProgramCacheKey=()=>"anime_toon_rim_v1",d.onBeforeCompile=m=>{m.uniforms.uAnimeRimColor={value:_},m.uniforms.uAnimeRimStrength={value:c},m.uniforms.uIsHair={value:r?1:0},m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uAnimeRimColor;
        uniform float uAnimeRimStrength;
        uniform float uIsHair;`).replace("#include <dithering_fragment>",`
        vec3 nView = normalize(vNormal);
        vec3 vDir = normalize(vViewPosition);
        float ndotv = clamp(dot(nView, vDir), 0.0, 1.0);
        float rim = smoothstep(0.58, 0.94, 1.0 - ndotv) * uAnimeRimStrength;
        // Upward-biased directional Fresnel rim glow (Genshin anime highlight!)
        float upBias = smoothstep(-0.2, 0.7, nView.y);
        gl_FragColor.rgb += uAnimeRimColor * rim * (0.45 + 0.55 * upBias);
        if (uIsHair > 0.5) {
          // Silky horizontal "Angel-Ring" anime hair sheen highlight!
          vec3 halfV = normalize(vDir + normalize(vec3(0.25, 0.75, 0.55)));
          float band = pow(max(0.0, 1.0 - abs(dot(nView, halfV) - 0.86) * 9.5), 3.0);
          float specMask = smoothstep(0.15, 0.85, ndotv) * smoothstep(-0.1, 0.65, nView.y);
          gl_FragColor.rgb += vec3(1.0, 0.98, 0.94) * band * specMask * 0.36;
        }
        #include <dithering_fragment>`)},d}const $c=new Map;function He(s,t=.0085,e=2497828){const n=`${e}_${t.toFixed(4)}`;let i=$c.get(n);i||(i=new ce({color:e,side:We}),i.customProgramCacheKey=()=>"anime_outline_v1",i.onBeforeCompile=o=>{o.uniforms.uOutlineThick={value:t},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uOutlineThick;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += normalize(objectNormal) * uOutlineThick;`)},$c.set(n,i));const r=new P(s.geometry,i);return r.name="anime_outline",r.castShadow=!1,r.receiveShadow=!1,s.add(r),r}const mo=new Map;function gg(s="#e4e8f0"){if(mo.has(s))return mo.get(s);const t=document.createElement("canvas");t.width=256,t.height=512;const e=t.getContext("2d"),n=new Ut(s),i=n.clone().multiplyScalar(.76),r=n.clone().lerp(new Ut(16777215),.28),o=e.createLinearGradient(0,0,0,512);o.addColorStop(0,"#"+i.getHexString()),o.addColorStop(.28,"#"+n.getHexString()),o.addColorStop(.52,"#"+r.getHexString()),o.addColorStop(.78,"#"+n.getHexString()),o.addColorStop(1,"#"+i.getHexString()),e.fillStyle=o,e.fillRect(0,0,256,512);for(let l=0;l<256;l+=3){const h=Math.sin(l*.42)*.5+.5;e.fillStyle=h>.55?"rgba(255,255,255,0.14)":"rgba(20,16,32,0.10)",e.fillRect(l,0,1.8,512)}const a=e.createLinearGradient(0,165,0,245);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,0.34)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.fillRect(0,165,256,80);const c=new le(t);return c.colorSpace=te,c.wrapS=c.wrapT=Fe,mo.set(s,c),c}const go=new Map;function _o(s,t=15251784,e=1973030,n="geometric"){const i=`${s}_${t}_${e}_${n}`;if(go.has(i))return go.get(i);const r=document.createElement("canvas");r.width=512,r.height=512;const o=r.getContext("2d"),a=new Ut(s),c=a.clone().multiplyScalar(.68),l=new Ut(t),h=new Ut(e),p=o.createLinearGradient(0,0,0,512);p.addColorStop(0,"#"+a.getHexString()),p.addColorStop(.65,"#"+a.clone().multiplyScalar(.88).getHexString()),p.addColorStop(1,"#"+c.getHexString()),o.fillStyle=p,o.fillRect(0,0,512,512),o.strokeStyle="rgba(255,255,255,0.06)",o.lineWidth=1;for(let u=0;u<512;u+=8)o.beginPath(),o.moveTo(0,u),o.lineTo(512,u),o.stroke(),o.beginPath(),o.moveTo(u,0),o.lineTo(u,512),o.stroke();if(o.strokeStyle="rgba(255, 245, 205, 0.30)",o.lineWidth=2.6,n==="botanical")for(let u=40;u<420;u+=72){o.beginPath();for(let d=0;d<=512;d+=16){const _=u+Math.sin(d*.04)*16;d===0?o.moveTo(d,_):o.lineTo(d,_)}o.stroke();for(let d=32;d<512;d+=64)o.beginPath(),o.ellipse(d,u-10,12,5,-.5,0,Math.PI*2),o.stroke(),o.beginPath(),o.ellipse(d+18,u+10,12,5,.5,0,Math.PI*2),o.stroke()}else if(n==="wave")for(let u=32;u<430;u+=44){const d=Math.floor(u/44)%2*32;for(let _=-32;_<544;_+=64)[30,20,10].forEach(m=>{o.beginPath(),o.arc(_+d,u,m,Math.PI,Math.PI*2),o.stroke()})}else if(n==="flame")for(let u=80;u<430;u+=84)for(let d=32;d<512;d+=64)o.beginPath(),o.moveTo(d,u+24),o.quadraticCurveTo(d-22,u,d,u-30),o.quadraticCurveTo(d+22,u,d,u+24),o.stroke();else if(n==="tribal")for(let u=36;u<420;u+=56){o.beginPath();for(let d=0;d<=512;d+=32)o.lineTo(d,u+(d/32%2===0?-14:14));o.stroke(),o.fillStyle="#"+l.getHexString();for(let d=32;d<512;d+=64)o.fillRect(d-5,u-5,10,10)}else if(n==="royal")for(let u=64;u<420;u+=96)for(let d=64;d<512;d+=96){o.beginPath(),o.arc(d,u,22,0,Math.PI*2),o.stroke();for(let _=0;_<8;_++){const m=_/8*Math.PI*2;o.beginPath(),o.moveTo(d+Math.cos(m)*14,u+Math.sin(m)*14),o.lineTo(d+Math.cos(m)*32,u+Math.sin(m)*32),o.stroke()}}else for(let u=32;u<440;u+=64)for(let d=32;d<512;d+=64)o.beginPath(),o.moveTo(d,u-22),o.lineTo(d+22,u),o.lineTo(d,u+22),o.lineTo(d-22,u),o.closePath(),o.stroke(),o.beginPath(),o.arc(d,u,5,0,Math.PI*2),o.stroke();o.fillStyle="#"+h.getHexString(),o.fillRect(0,444,512,68),o.fillStyle="#"+l.getHexString(),o.fillRect(0,434,512,12),o.fillRect(0,496,512,10),o.fillRect(0,12,512,8),o.strokeStyle="#"+l.getHexString(),o.lineWidth=3;for(let u=16;u<512;u+=32)o.beginPath(),o.arc(u,470,12,0,Math.PI*2),o.stroke();const g=new le(r);return g.colorSpace=te,g.wrapS=g.wrapT=Fe,go.set(i,g),g}const vo=new Map;function _g(s=2893860,t=16106818){const e=`${s}_${t}`;if(vo.has(e))return vo.get(e);const n=document.createElement("canvas");n.width=256,n.height=512;const i=n.getContext("2d"),r=new Ut(s),o=new Ut(t),a=i.createLinearGradient(0,0,256,0);a.addColorStop(0,"#"+r.clone().multiplyScalar(.65).getHexString()),a.addColorStop(.5,"#"+r.clone().lerp(new Ut(16777215),.18).getHexString()),a.addColorStop(1,"#"+r.clone().multiplyScalar(.65).getHexString()),i.fillStyle=a,i.fillRect(0,0,256,512),i.strokeStyle="rgba(255,255,255,0.12)",i.lineWidth=2;for(let l=0;l<512;l+=10){i.beginPath();for(let h=0;h<=256;h+=16){const p=l+Math.sin(h*.06+l*.04)*7;h===0?i.moveTo(h,p):i.lineTo(h,p)}i.stroke()}i.strokeStyle="#"+o.getHexString(),i.shadowColor="#"+o.getHexString(),i.shadowBlur=10,i.lineWidth=3.5,i.beginPath(),i.moveTo(128,24),i.lineTo(128,488),i.stroke();for(let l=64;l<460;l+=56)i.beginPath(),i.moveTo(128,l-16),i.lineTo(148,l),i.lineTo(128,l+16),i.lineTo(108,l),i.closePath(),i.stroke();const c=new le(n);return c.colorSpace=te,c.wrapS=c.wrapT=Fe,vo.set(e,c),c}const Vi=new Map;function vg(s="#8c5e35",t="#59381d"){const e=`wood_${s}_${t}`;if(Vi.has(e))return Vi.get(e);const n=document.createElement("canvas");n.width=n.height=512;const i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,512,512);const r=64;for(let a=0;a<8;a++){const c=a*r;i.fillStyle=a%2===0?"rgba(255,240,210,0.06)":"rgba(20,10,0,0.07)",i.fillRect(0,c,512,r);for(let h=0;h<16;h++){i.strokeStyle=h%2===0?"rgba(60,32,12,0.16)":"rgba(255,220,175,0.08)",i.lineWidth=1.4,i.beginPath();const p=c+4+h/16*(r-8);i.moveTo(0,p),i.bezierCurveTo(160,p+Math.sin(h+a)*3,350,p-Math.cos(h)*3,512,p),i.stroke()}i.fillStyle=t,i.fillRect(0,c,512,3);const l=a*173%420+40;i.fillRect(l,c,3,r)}const o=new le(n);return o.colorSpace=te,o.wrapS=o.wrapT=Fe,Vi.set(e,o),o}function xg(s="#ede5d5",t="#c5b89e",e="#d4a644"){const n=`tile_${s}_${t}_${e}`;if(Vi.has(n))return Vi.get(n);const i=document.createElement("canvas");i.width=i.height=512;const r=i.getContext("2d");r.fillStyle=s,r.fillRect(0,0,512,512);for(let a=0;a<512;a+=128)for(let c=0;c<512;c+=128)r.strokeStyle=t,r.lineWidth=4,r.strokeRect(c+2,a+2,124,124),r.fillStyle=e,r.beginPath(),r.moveTo(c+64,a+54),r.lineTo(c+74,a+64),r.lineTo(c+64,a+74),r.lineTo(c+54,a+64),r.closePath(),r.fill();const o=new le(i);return o.colorSpace=te,o.wrapS=o.wrapT=Fe,Vi.set(n,o),o}function Jc(s,t="",e="#f5c542"){const n=document.createElement("canvas");n.width=512,n.height=144;const i=n.getContext("2d");i.fillStyle="#121728",i.fillRect(0,0,512,144),i.strokeStyle=e,i.lineWidth=8,i.strokeRect(8,8,496,128),i.strokeStyle="rgba(255,255,255,0.28)",i.lineWidth=2,i.strokeRect(16,16,480,112),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff8e2",i.font='bold 28px "Segoe UI", system-ui, sans-serif',i.fillText(s,256,t?56:72,460),t&&(i.fillStyle=e,i.font='bold 20px "Segoe UI", system-ui, sans-serif',i.fillText(t,256,102,460));const r=new le(n);return r.colorSpace=te,r}class s_{constructor(){this.reset()}reset(){this.solidBoxes=[],this.solidCylinders=[],this.walkSurfaces=[],this.basementCuts=[],this.roomZones=[]}addBox(t,e,n,i,r,o,a={}){this.solidBoxes.push({minX:Math.min(t,e),maxX:Math.max(t,e),minY:Math.min(n,i),maxY:Math.max(n,i),minZ:Math.min(r,o),maxZ:Math.max(r,o),blockCam:a.blockCam!==!1,tag:a.tag||""})}addBoxCenter(t,e,n,i,r,o,a={}){this.addBox(t-i/2,t+i/2,e-r/2,e+r/2,n-o/2,n+o/2,a)}addCylinder(t,e,n,i=-20,r=80){this.solidCylinders.push({x:t,z:e,r:n,minY:i,maxY:r})}addFloor(t,e,n,i,r,o=.42){const a=Math.min(t,e),c=Math.max(t,e),l=Math.min(n,i),h=Math.max(n,i);this.walkSurfaces.push({minX:a,maxX:c,minZ:l,maxZ:h,minY:r-o,maxY:r,thickness:o,getY:()=>r})}addRamp(t,e,n,i,r,o,a,c,l){const h=Math.min(t,e),p=Math.max(t,e),g=Math.min(n,i),u=Math.max(n,i),d=a-o||1;this.walkSurfaces.push({minX:h,maxX:p,minZ:g,maxZ:u,minY:Math.min(c,l)-.5,maxY:Math.max(c,l),thickness:.45,isStair:!0,getY:(_,m)=>{const M=Math.max(0,Math.min(1,((r==="x"?_:m)-o)/d));return c+(l-c)*M}})}addBasementCut(t,e,n,i,r=-6.5){this.basementCuts.push({minX:Math.min(t,e),maxX:Math.max(t,e),minZ:Math.min(n,i),maxZ:Math.max(n,i),minY:r})}addRoomZone({minX:t,maxX:e,minY:n,maxY:i,minZ:r,maxZ:o,building:a,floor:c,room:l,roomNumber:h=null}){this.roomZones.push({minX:Math.min(t,e),maxX:Math.max(t,e),minY:Math.min(n,i),maxY:Math.max(n,i),minZ:Math.min(r,o),maxZ:Math.max(r,o),building:a,floor:c,room:l,roomNumber:h})}mergeLocal(t,e=0,n=0,i=0){if(t){if(t.solidBoxes)for(const r of t.solidBoxes)this.addBox(r.minX+e,r.maxX+e,r.minY+n,r.maxY+n,r.minZ+i,r.maxZ+i,r);if(t.solidCylinders)for(const r of t.solidCylinders)this.addCylinder(r.x+e,r.z+i,r.r,r.minY+n,r.maxY+n);if(t.walkSurfaces)for(const r of t.walkSurfaces)if(r.type==="ramp"){const o=r.axis==="x"?r.axisStart+e:r.axisStart+i,a=r.axis==="x"?r.axisEnd+e:r.axisEnd+i;this.addRamp(r.minX+e,r.maxX+e,r.minZ+i,r.maxZ+i,r.axis,o,a,r.yStart+n,r.yEnd+n)}else this.addFloor(r.minX+e,r.maxX+e,r.minZ+i,r.maxZ+i,r.topY+n,r.thickness??.42);if(t.basementCuts)for(const r of t.basementCuts)this.addBasementCut(r.minX+e,r.maxX+e,r.minZ+i,r.maxZ+i,r.minY+n);if(t.roomZones)for(const r of t.roomZones)this.addRoomZone({minX:r.minX+e,maxX:r.maxX+e,minY:r.minY+n,maxY:r.maxY+n,minZ:r.minZ+i,maxZ:r.maxZ+i,building:r.building,floor:r.floor,room:r.room,roomNumber:r.roomNumber})}}getSupportHeight(t,e,n,i,r=.72){let o=!1,a=-999;for(let h=0;h<this.basementCuts.length;h++){const p=this.basementCuts[h];t>=p.minX&&t<=p.maxX&&e>=p.minZ&&e<=p.maxZ&&(o=!0,a=Math.max(a,p.minY))}let c=o&&n<i-.15?a:i;o&&n<=i+.35&&(c=a);const l=n+r;for(let h=0;h<this.walkSurfaces.length;h++){const p=this.walkSurfaces[h];if(t>=p.minX&&t<=p.maxX&&e>=p.minZ&&e<=p.maxZ){const g=p.getY(t,e);g<=l&&g>c&&(c=g)}}return c}getCeilingHeight(t,e,n){let i=1/0;for(let r=0;r<this.walkSurfaces.length;r++){const o=this.walkSurfaces[r];if(!o.isStair&&t>=o.minX&&t<=o.maxX&&e>=o.minZ&&e<=o.maxZ){const a=o.maxY-(o.thickness||.42);a>n+.8&&a<i&&(i=a)}}for(let r=0;r<this.solidBoxes.length;r++){const o=this.solidBoxes[r];t>=o.minX&&t<=o.maxX&&e>=o.minZ&&e<=o.maxZ&&o.minY>n+.8&&o.minY<i&&(i=o.minY)}return i}collidesHorizontal(t,e,n,i=.42,r=1.82,o=.56){const a=n+o,c=n+r;for(let l=0;l<this.solidBoxes.length;l++){const h=this.solidBoxes[l];if(c<=h.minY||a>=h.maxY)continue;const p=Math.max(h.minX,Math.min(t,h.maxX)),g=Math.max(h.minZ,Math.min(e,h.maxZ)),u=t-p,d=e-g;if(u*u+d*d<i*i)return!0}for(let l=0;l<this.solidCylinders.length;l++){const h=this.solidCylinders[l];if(c<=h.minY||a>=h.maxY)continue;const p=t-h.x,g=e-h.z,u=h.r+i;if(p*p+g*g<u*u)return!0}return!1}moveAndCollide({pos:t,velY:e,isGrounded:n,dx:i,dz:r,dt:o,getBaseTerrainY:a,extraBlockCheck:c=null,radius:l=.42,height:h=1.82}){const g=Math.hypot(i,r),u=Math.max(1,Math.min(8,Math.ceil(g/.35))),d=i/u,_=r/u;for(let S=0;S<u;S++){if(Math.abs(d)>1e-6){const y=t.x+d;c&&c(y,t.z,t.y)||this.collidesHorizontal(y,t.z,t.y,l,h)||(t.x=y)}if(Math.abs(_)>1e-6){const y=t.z+_;c&&c(t.x,y,t.y)||this.collidesHorizontal(t.x,y,t.y,l,h)||(t.z=y)}}const m=a(t.x,t.z),f=this.getSupportHeight(t.x,t.z,t.y,m,.72),M=this.getCeilingHeight(t.x,t.z,t.y);let x=e,v=n;if(v&&t.y>f+.36&&(v=!1,x=Math.min(x,-.5)),!v)x-=26*o,x=Math.max(-42,x),t.y+=x*o,x>0&&t.y+h>M&&(t.y=Math.max(f,M-h),x=-.6),t.y<=f&&(t.y=f,x=0,v=!0);else{const S=f-t.y;Math.abs(S)<.04?t.y=f:t.y+=S*Math.min(1,o*18),x=0}return{velY:x,isGrounded:v,supportY:f}}getRoomAt(t,e,n){const i=e+.9;for(let r=0;r<this.roomZones.length;r++){const o=this.roomZones[r];if(t>=o.minX&&t<=o.maxX&&i>=o.minY&&i<=o.maxY&&n>=o.minZ&&n<=o.maxZ)return o}return null}clampCameraPosition(t,e){const n=e.clone(),i=this.getCeilingHeight(t.x,t.z,t.y-1.5);if(Number.isFinite(i)){const h=i-.52;n.y>h&&(n.y=Math.max(t.y-.35,h))}const r=new A().subVectors(n,t);if(r.length()<.2)return n;const a=16,c=new A;let l=1;for(let h=2;h<=a;h++){const p=h/a;c.copy(t).addScaledVector(r,p);let g=!1;for(let u=0;u<this.solidBoxes.length;u++){const d=this.solidBoxes[u];if(d.blockCam&&c.x>=d.minX-.28&&c.x<=d.maxX+.28&&c.y>=d.minY-.22&&c.y<=d.maxY+.22&&c.z>=d.minZ-.28&&c.z<=d.maxZ+.28){g=!0;break}}if(!g&&Number.isFinite(i))for(let u=0;u<this.walkSurfaces.length;u++){const d=this.walkSurfaces[u];if(!d.isStair&&c.x>=d.minX&&c.x<=d.maxX&&c.z>=d.minZ&&c.z<=d.maxZ&&c.y>=d.minY-.15&&c.y<=d.maxY+.15){g=!0;break}}if(g){l=Math.max(.22,(h-1.45)/a);break}}return t.clone().addScaledVector(r,l)}}function Mg(){const s={solidBoxes:[],solidCylinders:[],walkSurfaces:[],basementCuts:[],roomZones:[]};return{data:s,addBox(t,e,n,i,r,o,a={}){s.solidBoxes.push({minX:Math.min(t,e),maxX:Math.max(t,e),minY:Math.min(n,i),maxY:Math.max(n,i),minZ:Math.min(r,o),maxZ:Math.max(r,o),blockCam:a.blockCam!==!1,tag:a.tag||""})},addBoxCenter(t,e,n,i,r,o,a={}){this.addBox(t-i/2,t+i/2,e-r/2,e+r/2,n-o/2,n+o/2,a)},addCylinder(t,e,n,i=-20,r=80){s.solidCylinders.push({x:t,z:e,r:n,minY:i,maxY:r})},addFloor(t,e,n,i,r,o=.42){s.walkSurfaces.push({type:"floor",minX:Math.min(t,e),maxX:Math.max(t,e),minZ:Math.min(n,i),maxZ:Math.max(n,i),topY:r,thickness:o})},addRamp(t,e,n,i,r,o,a,c,l){s.walkSurfaces.push({type:"ramp",minX:Math.min(t,e),maxX:Math.max(t,e),minZ:Math.min(n,i),maxZ:Math.max(n,i),axis:r,axisStart:o,axisEnd:a,yStart:c,yEnd:l})},addBasementCut(t,e,n,i,r=-6.5){s.basementCuts.push({minX:Math.min(t,e),maxX:Math.max(t,e),minZ:Math.min(n,i),maxZ:Math.max(n,i),minY:r})},addRoomZone(t){s.roomZones.push(t)}}}function r_(){const s=new Ft,t=[],e=[],n=[],i=Mg(),r=cg(),o=lg(),a=hg(),c=xg("#efe8da","#c9bca2","#e0b341");c.repeat.set(16,8);const l=vg("#8a5a32","#523218");l.repeat.set(12,8);const h=dg("#f2eadb","#bfa065","#ffdf88");h.wrapS=h.wrapT=Fe,h.repeat.set(4,2);const p=Pa("#ffffff","#ffe082","rgba(245,197,66,0)"),g=new Ot({color:15393749,roughness:.42,metalness:.06}),u=new Ot({color:16051938,roughness:.62,metalness:.04}),d=new Ot({color:14208182,roughness:.52,metalness:.05}),_=new Ot({map:c,roughness:.36,metalness:.08}),m=new Ot({map:l,roughness:.56,metalness:.05}),f=new Ot({map:r.map,bumpMap:r.bumpMap,bumpScale:.16,color:15656662,roughness:.42,metalness:.08}),M=new Ot({map:h,roughness:.52,metalness:.08}),x=new Ot({color:1919866,roughness:.34,metalness:.42}),v=new Ot({color:15054141,roughness:.22,metalness:.92}),S=new Ot({color:16771235,emissive:14261030,emissiveIntensity:.85,roughness:.2,metalness:.5}),y=new Ot({color:9311782,roughness:.82,metalness:.05}),C=new Ot({color:6043165,roughness:.68}),I=new Ot({color:10053949,roughness:.65}),E=new Ot({color:2513295,roughness:.6}),T=new Ot({color:12735608,roughness:.6}),F=new Ot({color:2062933,roughness:.6}),K=new xn({color:8246268,emissive:959977,emissiveIntensity:.6,roughness:.1,clearcoat:1,transparent:!0,opacity:.82}),Z=new xn({color:14742270,roughness:.06,metalness:.05,transparent:!0,opacity:.34,clearcoat:1}),q=(D,z,H,U,w,O,B=u,k=!0)=>{const et=Math.abs(z-D),rt=Math.abs(U-H),xt=Math.abs(O-w);if(et<.02||rt<.02||xt<.02)return;const Wt=(D+z)/2,Jt=(H+U)/2,zt=(w+O)/2,re=new P(new ie(et,rt,xt),B);re.position.set(Wt,Jt,zt),re.receiveShadow=!0,s.add(re),i.addBox(D,z,H,U,w,O,{blockCam:k})},at=(D,z,H,U,w,O=4.6,B=4.6,k=u,et=.65)=>{const rt=(D+z)/2,xt=rt-O/2,Wt=rt+O/2,Jt=H-et/2,zt=H+et/2;xt>D+.1&&q(D,xt,U,w,Jt,zt,k),z>Wt+.1&&q(Wt,z,U,w,Jt,zt,k),w>U+B+.1&&q(xt,Wt,U+B,w,Jt,zt,k);const re=new P(new ie(O+.5,.28,et+.22),v);re.position.set(rt,U+B,H),[-1,1].forEach(we=>{const $e=new P(new ie(.24,B,et+.18),v);$e.position.set(rt+we*(O/2+.12),U+B/2,H),s.add($e)}),s.add(re)},Q=(D,z,H,U=16770204)=>{const w=new Ft;w.position.set(D,z-1.05,H);const O=new P(new Nt(.06,.06,1.1,8),v);O.position.y=.55;const B=new P(new se(1.15,.07,8,22),v);B.rotation.x=Math.PI/2;const k=new P(new ge(.32,1),new ce({color:U}));k.position.y=-.1,w.add(O,B,k);for(let et=0;et<6;et++){const rt=et/6*Math.PI*2,xt=new P(new fe(.11,8,8),new ce({color:U}));xt.position.set(Math.cos(rt)*1.15,.16,Math.sin(rt)*1.15),w.add(xt)}s.add(w)},pt=(D,z,H,U,w,O)=>{const B=Jc(w,O,"#f5c542"),k=new P(new Me(3.8,1.05),new ce({map:B,side:de}));k.position.set(D,z,H+(U?.48:-.48)),U||(k.rotation.y=Math.PI),s.add(k)},X=(D,z,H,U,w,O,B,k=!0)=>{const et=new P(new ie(U,w,O),B);return et.position.set(D,z+w/2,H),et.receiveShadow=!0,s.add(et),k&&i.addBoxCenter(D,z+w/2,H,U,w,O,{blockCam:!1}),et},dt=54;[-11.5,11.5].forEach(D=>{const z=new P(new ie(7.2,16.5,7.2),g);z.position.set(D,8.25,dt),z.castShadow=!0,z.receiveShadow=!0;const H=new P(new ie(7.8,.65,7.8),v);H.position.set(D,16.6,dt);const U=new P(new Ve(5.2,7.5,4),x);U.rotation.y=Math.PI/4,U.position.set(D,20.6,dt);const w=new P(new Ve(.45,3.2,8),v);w.position.set(D,25.8,dt),s.add(z,H,U,w),i.addBoxCenter(D,8.25,dt,7.2,16.5,7.2);const O=new P(new ie(2.6,2,3.2),d);O.position.set(D*.72,1,dt+5.2);const B=new P(new ie(1.4,1.4,2.2),v);B.position.set(D*.72,2.7,dt+5.2);const k=new P(new fe(.75,14,12),v);k.position.set(D*.72,3.65,dt+6),s.add(O,B,k),i.addBoxCenter(D*.72,2,dt+5.2,2.6,4.2,3.2);const et=new P(new ie(4.4,7.6,.35),v);et.position.set(D-Math.sign(D)*4.4,3.8,dt-2.2),et.rotation.y=Math.sign(D)*1.15,s.add(et)});const Mt=new P(new ie(16.5,3.8,6.2),g);Mt.position.set(0,12.8,dt),Mt.castShadow=!0;const Ct=new P(new se(6.8,.55,10,32,Math.PI),v);Ct.position.set(0,5.2,dt+2.8);const Gt=new P(new se(2.4,.28,10,32),S);Gt.position.set(0,16.5,dt+2.5);const ee=new P(new Me(11,2.4),new ce({map:Jc("HOÀNG CUNG QUANG MINH","Cổng Chính Điện • 20 Phòng Hoàng Gia","#f5c542"),side:de}));ee.position.set(0,12.8,dt+3.22),s.add(Mt,Ct,Gt,ee),[-1,1].forEach(D=>{q(D*15,D*56,0,5.5,dt-.8,dt+.8,g),q(D*55.2,D*56.8,0,5.5,24,dt,g)});const st=new P(new Me(6.4,24),new Ot({map:o,roughness:.85}));st.rotation.x=-Math.PI/2,st.position.set(0,.04,46),st.receiveShadow=!0,s.add(st);const J=3.6,ot=11.4,nt=18.8,Lt=new P(new ie(128,J,50),g);Lt.position.set(0,J/2,0),Lt.receiveShadow=!0,s.add(Lt);const Zt=new P(new Me(127.4,49.4),_);Zt.rotation.x=-Math.PI/2,Zt.position.set(0,J+.02,0),Zt.receiveShadow=!0,s.add(Zt);const It=new P(new ie(129.2,.45,51.2),v);It.position.set(0,J-.24,0),s.add(It),i.addBox(-64,64,0,J-.25,-25,25,{blockCam:!1}),i.addFloor(-64,64,-25,25,J,.45);const ne=12;for(let D=0;D<ne;D++){const z=16+(ne-1-D)*.36,H=new P(new ie(z,.32,1.05),g);H.position.set(0,.16+D*(J/ne),35.6-D*(10.6/ne)),H.receiveShadow=!0,s.add(H)}i.addRamp(-8.2,8.2,24.8,36.2,"z",36,25,0,J);const ht=new P(new Me(6,12.2),new Ot({map:o,roughness:.85}));ht.rotation.x=-Math.PI/2+.31,ht.position.set(0,J*.52,30.5),s.add(ht),[-1,1].forEach(D=>{q(D*8.4,D*9.5,0,J+1.1,25,36,g,!1);const z=new P(new ie(9,3.4,1.4),d);z.position.set(D*14.2,1.7,25.6);const H=new P(new Me(8.2,3.3),K);H.position.set(D*14.2,1.7,26.4);const U=new P(new ie(9.6,.6,5.2),g);U.position.set(D*14.2,.3,28.8);const w=new P(new Me(8.8,4.4),K);w.rotation.x=-Math.PI/2,w.position.set(D*14.2,.62,28.8),s.add(z,H,U,w),[36.2,25.2].forEach((O,B)=>{const k=B===0?1.2:J+1,et=new P(new Nt(.55,.78,2.2,10),d);et.position.set(D*9.1,k,O);const rt=new P(new Nt(.95,.48,.55,12),v);rt.position.set(D*9.1,k+1.35,O);const xt=new P(new ge(.5,1),S);xt.scale.set(.85,1.55,.85),xt.position.set(D*9.1,k+2,O),s.add(et,rt,xt),e.push(xt)})}),i.addRoomZone({minX:-16,maxX:16,minY:J,maxY:nt,minZ:-24,maxZ:24,building:"Hoàng Cung Quang Minh",floor:"Chánh Điện",room:"Chánh Điện Ngai Vàng (Điện Quang Minh)"});const ct=new P(new Me(6.2,38),new Ot({map:o,roughness:.84}));ct.rotation.x=-Math.PI/2,ct.position.set(0,J+.05,5),s.add(ct),[-12.5,-8.5,8.5,12.5].forEach(D=>{const z=new P(new Nt(.75,.9,15.6,16),f);z.position.set(D,J+7.8,24.4),z.castShadow=!0;const H=new P(new Nt(1.3,.8,1,12),v);H.position.set(D,J+15.8,24.4),s.add(z,H),i.addCylinder(D,24.4,.95,J,J+16)});const N=new Ge;N.moveTo(-16.5,0),N.lineTo(16.5,0),N.lineTo(0,6.8),N.closePath();const Pt=new P(new Ze(N,{depth:3.6,bevelEnabled:!0,bevelThickness:.25,bevelSize:.25}),g);Pt.position.set(0,nt+.8,22.8);const ut=new P(new se(2.1,.24,10,32),S);ut.position.set(0,nt+3.6,26.8),s.add(Pt,ut),q(-16.5,16.5,J,nt,-25,-23.8,g),[-11,-5.5,0,5.5,11].forEach(D=>{const z=new P(new Me(4.4,12.2),new Ot({map:a,emissiveMap:a,emissive:new Ut(16770208),emissiveIntensity:.55,roughness:.2,side:de}));z.position.set(D,J+7.6,-23.6),s.add(z)}),[-12.2,12.2].forEach(D=>{[-16,-8,8,16].forEach(z=>{const H=new P(new Nt(.62,.74,15,14),f);H.position.set(D,J+7.5,z),s.add(H),i.addCylinder(D,z,.82,J,nt)})}),q(-24,-7.2,J,nt,23.6,24.8,g),q(7.2,24,J,nt,23.6,24.8,g),q(-7.2,7.2,J+8.5,nt,23.6,24.8,g);const yt=new Ft;yt.position.set(0,J,-15.5);for(let D=0;D<3;D++){const z=new P(new Nt(5.5-D*.85,5.9-D*.85,.36,8),D===2?v:g);z.position.y=.18+D*.36,yt.add(z)}const _t=new P(new ie(3,1.15,2.3),v);_t.position.set(0,1.65,0);const Bt=new P(new ie(2.4,.45,1.85),y);Bt.position.set(0,2.3,.08);const vt=new P(new ie(2.9,5.6,.5),v);vt.position.set(0,4.75,-.92);const L=new P(new ie(2.15,4.6,.54),y);L.position.set(0,4.75,-.9);const b=new P(new Ve(1.15,2.2,4),v);b.rotation.y=Math.PI/4,b.position.set(0,8.4,-.92),yt.add(_t,Bt,vt,L,b),[-1,1].forEach(D=>{for(let z=0;z<3;z++){const H=new P(new Ve(.5-z*.06,4.8-z*.72,4),v);H.scale.set(.35,1,1.25),H.position.set(D*(1.9+z*.7),6.5-z*.85,-1.22),H.rotation.z=-D*(.72+z*.28),yt.add(H)}});const V=new P(new se(3.5,.15,12,48),S);V.position.set(0,6,-1.5),yt.add(V),t.push(V);const it=new Ae(new Ce({map:p,transparent:!0,blending:oe,opacity:.24,depthWrite:!1}));it.scale.set(6.8,6.8,1),it.position.set(0,6,-1.55),yt.add(it),s.add(yt),i.addBoxCenter(0,J+2.5,-15.5,4.2,5,3.6,{blockCam:!1}),[-1,1].forEach(D=>{const z=D*20.5,H=22;for(let B=0;B<H;B++){const k=B/H,et=new P(new ie(5.8,.36,.88),g);et.position.set(z,J+.18+k*(ot-J),9.6-k*15.4),et.receiveShadow=!0,s.add(et)}const U=new P(new Me(3.4,17.6),new Ot({map:o,roughness:.85}));U.rotation.x=-Math.PI/2+Math.atan2(ot-J,16),U.position.set(z,(J+ot)/2+.22,2),s.add(U),i.addRamp(z-3,z+3,-6.2,10.2,"z",10,-6,J,ot);const w=new P(new ie(8.2,.45,18),_);w.position.set(D*20,ot-.22,-14.8),s.add(w),i.addFloor(Math.min(D*16,D*24.2),Math.max(D*16,D*24.2),-23.8,-5.8,ot,.45);const O=new P(new ie(3.6,.45,31),_);O.position.set(D*15.8,ot-.22,7.5),s.add(O),i.addFloor(Math.min(D*14,D*17.6),Math.max(D*14,D*17.6),-8,23.2,ot,.45),q(D*14,D*14.35,ot,ot+1.15,-8,16.5,v,!1),q(Math.min(D*16,D*24),Math.max(D*16,D*24),J,nt,-24.8,-23.8,g)});const lt=new P(new ie(33,.48,7.2),_);lt.position.set(0,ot-.24,19.8),s.add(lt),i.addFloor(-16.5,16.5,16.2,23.6,ot,.48),q(-14.2,14.2,ot,ot+1.15,16.2,16.55,v,!1),[-1,1].forEach(D=>{const z=D*64,H=D*24,U=Math.min(z,H),w=Math.max(z,H),O=w-U,B=(U+w)/2,k=new P(new ie(O,.45,48.8),m);k.position.set(B,ot-.22,0),k.receiveShadow=!0,s.add(k),i.addFloor(U,w,-24.4,24.4,ot,.45);const et=new P(new ie(O+1,.6,49.6),g);et.position.set(B,nt+.3,0),s.add(et),i.addBox(U,w,nt,nt+.8,-24.8,24.8,{blockCam:!0}),q(U,w,J,nt,-24.8,-23.8,M),q(U,w,J,nt,23.8,24.8,M),q(z-D*.9,z+D*.2,J,nt,-24.8,24.8,M),q(H-.35,H+.35,J,ot,-24,-4.6,u),q(H-.35,H+.35,J,ot,4.6,24,u),q(H-.35,H+.35,ot,nt,-24,-10.8,u),q(H-.35,H+.35,ot,nt,4.6,24,u),[J,ot].forEach(Jt=>{const zt=new P(new Me(38.5,4),new Ot({map:o,roughness:.85}));zt.rotation.x=-Math.PI/2,zt.position.set(B,Jt+.04,0),s.add(zt);for(let re=U+7;re<w-3;re+=13)Q(re,Jt+7.2,0,16771235)});const rt=new P(new Nt(12.5,22,9.5,4),x);rt.rotation.y=Math.PI/4,rt.scale.set(1.28,1,1.56),rt.position.set(B,nt+5.2,0),rt.castShadow=!0;const xt=new P(new fe(7.2,24,14,0,Math.PI*2,0,Math.PI*.5),v);xt.position.set(B,nt+9.8,0);const Wt=new P(new Ve(.85,6.8,8),v);Wt.position.set(B,nt+19.6,0),s.add(rt,xt,Wt),[-23.5,23.5].forEach(Jt=>{const zt=D*63.5,re=new P(new Nt(3.8,4.6,32,14),g);re.position.set(zt,16,Jt),re.castShadow=!0;const we=new P(new se(4.1,.28,8,24),v);we.rotation.x=Math.PI/2,we.position.set(zt,32,Jt);const $e=new P(new Ve(4.3,14.5,14),x);$e.position.set(zt,39.2,Jt);const Cn=new P(new Ve(.55,5.2,8),v);Cn.position.set(zt,49,Jt),s.add(re,we,$e,Cn)})});const tt=({num:D,name:z,floorName:H,x0:U,x1:w,z0:O,z1:B,y0:k,y1:et,doorOnSouth:rt,furnishFn:xt,interactSpec:Wt})=>{const Jt=Math.min(U,w),zt=Math.max(U,w),re=Math.min(O,B),we=Math.max(O,B),$e=(Jt+zt)/2,Cn=(re+we)/2;i.addRoomZone({minX:Jt+.3,maxX:zt-.3,minY:k,maxY:et,minZ:re+.3,maxZ:we-.3,building:"Hoàng Cung Quang Minh",floor:H,room:`Phòng ${D}/20: ${z}`,roomNumber:D});const Mn=rt?we:re;at(Jt,zt,Mn,k,et,4.8,4.8,u,.55),pt($e,k+5.55,Mn,rt,`PHÒNG ${D} / 20`,z),Q($e,et-.25,Cn),xt({cx:$e,cz:Cn,minX:Jt,maxX:zt,minZ:re,maxZ:we,y0:k,w:zt-Jt,d:we-re}),Wt&&n.push({id:`palace_room_${D}`,label:Wt.label,pos:new A($e,k,Cn),radius:4.5,type:"lore_spot",speaker:`Hoàng Cung Quang Minh — Phòng ${D}/20: ${z}`,role:`${H} • Kiến Trúc Tộc Ánh Sáng`,lines:Wt.lines})},bt=(D,z,H,U,w=3.6,O=4.4)=>{X(D,z,H,w,.72,O,C),X(D,z+.72,H,w-.25,.38,O-.25,U,!1),[-w*.24,w*.24].forEach(B=>{X(D+B,z+1.1,H-O*.34,1,.28,.65,g,!1)}),[-w/2+.14,w/2-.14].forEach(B=>{[-O/2+.14,O/2-.14].forEach(k=>{const et=new P(new Nt(.09,.11,3.6,10),v);et.position.set(D+B,z+1.8,H+k),s.add(et)})}),X(D,z+3.5,H,w+.2,.22,O+.2,U,!1)},gt=(D,z,H,U=0)=>{const w=new Ft;w.position.set(D,z,H),w.rotation.y=U;const O=new P(new ie(3.2,4.2,.75),C);O.position.y=2.1,w.add(O);const B=[10033947,1920728,1409085,11817737,7153881];for(let rt=0;rt<4;rt++)for(let xt=0;xt<6;xt++){const Wt=new P(new ie(.38,.65,.48),new Ot({color:B[(rt+xt)%5],roughness:.7}));Wt.position.set(-1.15+xt*.46,.65+rt*.92,.18),w.add(Wt)}s.add(w);const k=Math.abs(Math.sin(U))>.5?.85:3.2,et=Math.abs(Math.sin(U))>.5?3.2:.85;i.addBoxCenter(D,z+2.1,H,k,4.2,et,{blockCam:!1})};[-1,1].forEach(D=>{[37.3,50.6].forEach(H=>{const U=D*H;q(U-.28,U+.28,J,ot,-24,-4.5,u),q(U-.28,U+.28,J,ot,4.5,24,u)});const z=D*44;q(z-.3,z+.3,ot,nt,-24,-4.5,u),q(z-.3,z+.3,ot,nt,4.5,24,u)}),tt({num:1,name:"Phòng Tiệc Hoàng Gia",floorName:"Tầng 1 • Cánh Tây",x0:-37.3,x1:-24,z0:-24,z1:-4.5,y0:J,y1:ot,doorOnSouth:!0,interactSpec:{label:"Xem Đại Yến Tiệc Ngũ Hành",lines:["Phòng Tiệc Hoàng Gia có sức chứa hơn 80 sứ giả từ cả 5 Vương Quốc, nơi tổ chức quốc yến mừng chiến thắng trước Thế Lực Hắc Ám."]},furnishFn:({cx:D,cz:z,y0:H})=>{X(D,H,z-1,3.2,1.05,11.5,C),X(D,H+1.06,z-1,2.7,.06,11,y,!1);for(let U=-4;U<=4;U+=2){const w=new P(new Nt(.45,.35,.14,12),v);w.position.set(D,H+1.16,z-1+U),s.add(w),[-2.2,2.2].forEach(O=>{X(D+O,H,z-1+U,.8,1.3,.8,y)})}}}),tt({num:2,name:"Phòng Bếp Hoàng Cung",floorName:"Tầng 1 • Cánh Tây",x0:-50.6,x1:-37.3,z0:-24,z1:-4.5,y0:J,y1:ot,doorOnSouth:!0,furnishFn:({cx:D,cz:z,minZ:H,y0:U})=>{[-2.8,2.8].forEach(w=>{X(D+w,U,H+2,3.2,2.8,2.2,d);const O=new P(new ie(1.4,.9,.4),new ce({color:16739098}));O.position.set(D+w,U+1.1,H+3.15),s.add(O)}),X(D,U,z+.5,5.2,1.1,2.4,I),n.push({id:"palace_kitchen_cook",label:"🍳 Nấu Yến Tiệc tại Phòng Bếp Hoàng Cung",pos:new A(D,U,z-1.5),radius:4.5,type:"cook_stove"});for(let w=-1.6;w<=1.6;w+=1.6){const O=new P(new Nt(.48,.42,.55,14),v);O.position.set(D+w,U+1.38,z+.5),s.add(O)}}}),tt({num:3,name:"Hầm Rượu & Kho Lương Thực",floorName:"Tầng 1 • Cánh Tây",x0:-64,x1:-50.6,z0:-24,z1:-4.5,y0:J,y1:ot,doorOnSouth:!0,furnishFn:({cx:D,cz:z,minX:H,maxX:U,y0:w})=>{for(let O=0;O<4;O++)[-3.4,3.4].forEach(B=>{const k=new P(new Nt(.85,.85,1.8,14),C);k.rotation.z=Math.PI/2,k.position.set(D+B,w+.9,z-5+O*2.8),s.add(k),i.addBoxCenter(D+B,w+.9,z-5+O*2.8,1.8,1.8,1.7,{blockCam:!1})});X(D,w,z-6.2,2.6,1.4,2.2,I)}}),tt({num:4,name:"Phòng Họp Hội Đồng Ngũ Hành",floorName:"Tầng 1 • Cánh Tây",x0:-37.3,x1:-24,z0:4.5,z1:24,y0:J,y1:ot,doorOnSouth:!1,interactSpec:{label:"Kiểm tra Bản Đồ Chiến Lược Ngũ Hành",lines:["Tại chiếc bàn tròn Ngũ Hành này, Vua Tộc Ánh Sáng cùng 5 vị Nguyên Tố Sứ lên kế hoạch đẩy lùi 6 Đại Phản Diện Hắc Ám!"]},furnishFn:({cx:D,cz:z,y0:H})=>{const U=new P(new Nt(3.4,3.2,1.05,24),C);U.position.set(D,H+.52,z+1);const w=new P(new se(3.1,.12,8,32),v);w.rotation.x=Math.PI/2,w.position.set(D,H+1.08,z+1);const O=new P(new ge(.75,1),S);O.position.set(D,H+2.1,z+1),s.add(U,w,O),i.addCylinder(D,z+1,3.4,H,H+2);for(let B=0;B<6;B++){const k=B/6*Math.PI*2;X(D+Math.cos(k)*4.5,H,z+1+Math.sin(k)*4.5,1.05,1.9,1.05,y)}}}),tt({num:5,name:"Phòng Tiếp Sứ Giả Ngoại Giao",floorName:"Tầng 1 • Cánh Tây",x0:-50.6,x1:-37.3,z0:4.5,z1:24,y0:J,y1:ot,doorOnSouth:!1,furnishFn:({cx:D,cz:z,y0:H})=>{X(D,H,z+1.2,3.2,.72,2,g),X(D-3.6,H,z+1.2,1.4,1.3,4.6,y),X(D+3.6,H,z+1.2,1.4,1.3,4.6,E),X(D,H,z+5.6,5,1.3,1.4,v)}}),tt({num:6,name:"Văn Khố & Lưu Trữ Triều Đình",floorName:"Tầng 1 • Cánh Tây",x0:-64,x1:-50.6,z0:4.5,z1:24,y0:J,y1:ot,doorOnSouth:!1,furnishFn:({cx:D,cz:z,minX:H,maxX:U,y0:w})=>{gt(H+1.1,w,z-2,Math.PI/2),gt(H+1.1,w,z+3.2,Math.PI/2),gt(U-1.1,w,z+1,-Math.PI/2),X(D,w,z+1.8,3.6,1.05,1.8,C)}}),tt({num:7,name:"Kho Đạo Cụ Phép Thuật Hoàng Gia",floorName:"Tầng 1 • Cánh Đông",x0:24,x1:37.3,z0:-24,z1:-4.5,y0:J,y1:ot,doorOnSouth:!0,interactSpec:{label:"Chiêm ngưỡng Bảo Vật & Đạo Cụ Phép Thuật",lines:["Kho Đạo Cụ Phép Thuật Hoàng Gia lưu giữ hàng chục thánh vật cổ đại: Quyền Trượng Tinh Tú, Gương Thấu Thị Bóng Đêm, Cầu Pha Lê Ngũ Hành và Dây Chuyền Hộ Mệnh.","Mọi đạo cụ đều được phong ấn trong lồng kính quang năng để ngăn Thế Lực Hắc Ám đánh cắp!"]},furnishFn:({cx:D,cz:z,y0:H})=>{const U=[16106818,3066993,2726143,16729907,13009734,11032055];for(let w=0;w<6;w++){const O=w%2,B=Math.floor(w/2),k=D+(O===0?-3:3),et=z-4.6+B*4.4;X(k,H,et,1.5,1.35,1.5,g);const rt=new P(new ge(.45,1),new Ot({color:U[w],emissive:U[w],emissiveIntensity:1.5}));rt.position.set(k,H+2.15,et);const xt=new P(new Nt(.68,.68,1.6,12),Z);xt.position.set(k,H+2.15,et),s.add(rt,xt)}}}),tt({num:8,name:"Phòng Thí Nghiệm Giả Kim Hoàng Gia",floorName:"Tầng 1 • Cánh Đông",x0:37.3,x1:50.6,z0:-24,z1:-4.5,y0:J,y1:ot,doorOnSouth:!0,furnishFn:({cx:D,cz:z,y0:H})=>{const U=new P(new wr(2,2.4,32),new ce({color:3718648,side:de}));n.push({id:"palace_alchemy_research",label:"🔮 Nghiên Cứu Phép Thuật tại Phòng Giả Kim Hoàng Gia",pos:new A(D,H,z),radius:4.5,type:"magic_research"}),U.rotation.x=-Math.PI/2,U.position.set(D,H+.06,z+1.2),s.add(U),[-3.4,3.4].forEach(w=>{X(D+w,H,z-2,1.8,1.1,7.6,C);for(let O=-2.4;O<=2.4;O+=1.6){const B=new P(new fe(.28,10,10),K);B.position.set(D+w,H+1.4,z-2+O),s.add(B)}})}}),tt({num:9,name:"Thư Viện Cổ Thư Hoàng Cung",floorName:"Tầng 1 • Cánh Đông",x0:50.6,x1:64,z0:-24,z1:-4.5,y0:J,y1:ot,doorOnSouth:!0,furnishFn:({cx:D,cz:z,minX:H,maxX:U,minZ:w,y0:O})=>{gt(H+1.1,O,z-4,Math.PI/2),gt(H+1.1,O,z+1.2,Math.PI/2),gt(U-1.1,O,z-4,-Math.PI/2),gt(U-1.1,O,z+1.2,-Math.PI/2),gt(D,O,w+1.1,0),X(D,O,z-.5,3.2,1,2.2,I)}}),tt({num:10,name:"Phòng Vũ Khí & Giáp Trụ Hoàng Gia",floorName:"Tầng 1 • Cánh Đông",x0:24,x1:37.3,z0:4.5,z1:24,y0:J,y1:ot,doorOnSouth:!1,furnishFn:({cx:D,cz:z,y0:H})=>{[-3.4,3.4].forEach(U=>{for(let w=0;w<3;w++){const O=z-3.2+w*4.2;X(D+U,H,O,1.3,.55,1.3,g);const B=new P(new Nt(.42,.34,1.65,10),v);B.position.set(D+U,H+1.4,O);const k=new P(new fe(.32,12,10),v);k.position.set(D+U,H+2.48,O),s.add(B,k)}})}}),tt({num:11,name:"Phòng Nhạc & Khiêu Vũ Cung Đình",floorName:"Tầng 1 • Cánh Đông",x0:37.3,x1:50.6,z0:4.5,z1:24,y0:J,y1:ot,doorOnSouth:!1,furnishFn:({cx:D,cz:z,maxZ:H,y0:U})=>{const w=new P(new wr(3.2,3.8,36),v);w.rotation.x=-Math.PI/2,w.position.set(D,U+.05,z-.8),s.add(w),X(D,U,H-3.2,7.6,.65,3.8,y);const O=new P(new se(1.1,.14,8,22,Math.PI*1.4),v);O.position.set(D,U+1.9,H-3.2),s.add(O)}}),tt({num:12,name:"Phòng Y Tế & Thảo Dược Cung Đình",floorName:"Tầng 1 • Cánh Đông",x0:50.6,x1:64,z0:4.5,z1:24,y0:J,y1:ot,doorOnSouth:!1,furnishFn:({cx:D,cz:z,y0:H})=>{const U=new P(new Nt(1.4,1.6,.9,18),g);U.position.set(D,H+.45,z-2.2);const w=new P(new Sr(1.2,18),new ce({color:4906624}));w.rotation.x=-Math.PI/2,w.position.set(D,H+.92,z-2.2),s.add(U,w),i.addCylinder(D,z-2.2,1.6,H,H+1.2),[-3.5,3.5].forEach(O=>{X(D+O,H,z+3.8,2.2,.85,3.4,F)})}}),tt({num:13,name:"Long Tẩm Nhà Vua",floorName:"Tầng 2 • Cánh Tây",x0:-44,x1:-24,z0:-24,z1:-4.5,y0:ot,y1:nt,doorOnSouth:!0,interactSpec:{label:"Tham quan Long Tẩm Quốc Vương Tộc Ánh Sáng",lines:["Long Tẩm Nhà Vua được thiết kế bằng đá cẩm thạch hoàng kim và lụa đỏ cung đình, nhìn thẳng ra bầu trời quang đãng của Thánh Đô."]},furnishFn:({cx:D,cz:z,minZ:H,y0:U})=>{bt(D,U,H+4.4,y,4.6,5.2),X(D-6.8,U,z+1.5,2.2,3.8,3.4,d),X(D+5.8,U,z+2,2.6,1,2.2,C)}}),tt({num:14,name:"Phòng Ngủ Hoàng Hậu",floorName:"Tầng 2 • Cánh Tây",x0:-64,x1:-44,z0:-24,z1:-4.5,y0:ot,y1:nt,doorOnSouth:!0,furnishFn:({cx:D,cz:z,minZ:H,y0:U})=>{bt(D,U,H+4.4,T,4.2,4.8),X(D-5.8,U,z+2,3,1.1,1.4,g);const w=new P(new Sr(.95,20),K);w.position.set(D-5.8,U+2.35,z+1.4),s.add(w)}}),tt({num:15,name:"Phòng Ngủ Hoàng Tử",floorName:"Tầng 2 • Cánh Tây",x0:-44,x1:-24,z0:4.5,z1:24,y0:ot,y1:nt,doorOnSouth:!1,furnishFn:({cx:D,cz:z,maxZ:H,y0:U})=>{bt(D,U,H-4.4,E,3.8,4.6),X(D+5.6,U,z-1.5,3.2,1.05,1.6,C),gt(D-6.4,U,z,Math.PI/2)}}),tt({num:16,name:"Phòng Ngủ Công Chúa",floorName:"Tầng 2 • Cánh Tây",x0:-64,x1:-44,z0:4.5,z1:24,y0:ot,y1:nt,doorOnSouth:!1,furnishFn:({cx:D,cz:z,maxZ:H,y0:U})=>{bt(D,U,H-4.4,T,3.8,4.6),X(D-5.4,U,z-1.2,2.8,.9,2.8,g),X(D+5.6,U,z-1.2,2.6,1.1,1.4,I)}}),tt({num:17,name:"Ngự Thư Phòng Của Nhà Vua",floorName:"Tầng 2 • Cánh Đông",x0:24,x1:44,z0:-24,z1:-4.5,y0:ot,y1:nt,doorOnSouth:!0,interactSpec:{label:"Đọc Thánh Chỉ Tại Ngự Thư Phòng",lines:["Bàn làm việc Hoàng Gia lưu giữ các hiệp ước giao thương giữa Thánh Đô với Vương Quốc Đá, Thiên Nhiên, Đại Dương, Hỏa và Thổ."]},furnishFn:({cx:D,cz:z,minZ:H,y0:U})=>{X(D,U,z-1.5,5.2,1.15,2.4,C),X(D,U,z-4.2,1.4,2.2,1.4,y);const w=new P(new fe(.68,16,14),S);w.position.set(D+3.6,U+1.85,z-1.5),s.add(w),gt(D-6.8,U,z,Math.PI/2),gt(D+6.8,U,z,-Math.PI/2)}}),tt({num:18,name:"Phòng Tắm Suối Nóng Hoàng Gia",floorName:"Tầng 2 • Cánh Đông",x0:44,x1:64,z0:-24,z1:-4.5,y0:ot,y1:nt,doorOnSouth:!0,furnishFn:({cx:D,cz:z,y0:H})=>{const U=new P(new ie(10.5,.72,9.2),g);U.position.set(D,H+.36,z-1);const w=new P(new Me(9.4,8.1),K);w.rotation.x=-Math.PI/2,w.position.set(D,H+.75,z-1),s.add(U,w),[[-4.8,-5],[4.8,-5],[-4.8,3],[4.8,3]].forEach(([O,B])=>{const k=new P(new Nt(.38,.44,6.8,12),f);k.position.set(D+O,H+3.4,z+B),s.add(k),i.addCylinder(D+O,z+B,.5,H,H+7)})}}),tt({num:19,name:"Phòng Kho Báu & Vương Miện",floorName:"Tầng 2 • Cánh Đông",x0:24,x1:44,z0:4.5,z1:24,y0:ot,y1:nt,doorOnSouth:!1,furnishFn:({cx:D,cz:z,y0:H})=>{X(D,H,z+1,2.6,1.4,2.6,y);const U=new P(new se(.62,.16,10,24),S);U.rotation.x=Math.PI/2,U.position.set(D,H+1.85,z+1),s.add(U),[-5.6,5.6].forEach(w=>{for(let O=-1;O<=1;O++)X(D+w,H,z+1+O*3.4,2,1.25,1.4,v)})}}),tt({num:20,name:"Đài Chiêm Tinh & Nguyện Đường Ánh Sáng",floorName:"Tầng 2 • Cánh Đông",x0:44,x1:64,z0:4.5,z1:24,y0:ot,y1:nt,doorOnSouth:!1,interactSpec:{label:"Quan sát Tinh Cầu Chiêm Tinh Ngũ Hành",lines:["Đài Chiêm Tinh theo dõi quỹ đạo 5 Ngôi Sao Nguyên Tố và cảnh báo sớm mỗi khi khe nứt Hắc Ám mở ra trên đại lục."]},furnishFn:({cx:D,cz:z,y0:H})=>{const U=new P(new Nt(2.6,3,1.1,20),g);U.position.set(D,H+.55,z+1),s.add(U),i.addCylinder(D,z+1,2.9,H,H+4.5),[2.2,1.7,1.2].forEach((O,B)=>{const k=new P(new se(O,.09,10,36),S);k.position.set(D,H+3.6,z+1),k.rotation.set(B*.65,B*.85,0),s.add(k),t.push(k)});const w=new P(new ge(.52,1),S);w.position.set(D,H+3.6,z+1),s.add(w)}});const wt=new P(new Nt(20.5,20,6.2,36),g);wt.position.set(0,nt+3.1,0);const Xt=new P(new se(20.6,.42,12,64),v);Xt.rotation.x=Math.PI/2,Xt.position.set(0,nt+6.2,0),s.add(wt,Xt);const ft=new P(new fe(19.5,42,24,0,Math.PI*2,0,Math.PI*.5),x);ft.position.set(0,nt+6,0),ft.castShadow=!0,s.add(ft);for(let D=0;D<16;D++){const z=new P(new se(19.65,.24,8,28,Math.PI*.5),v);z.position.set(0,nt+6,0),z.rotation.y=D/16*Math.PI*2,s.add(z)}const Et=new P(new Nt(3.5,4.5,6,16),g);Et.position.set(0,nt+26.8,0);const Dt=new P(new fe(3.6,20,12,0,Math.PI*2,0,Math.PI*.5),v);Dt.position.set(0,nt+29.8,0);const Vt=new P(new Ve(1.6,13,10),v);return Vt.position.set(0,nt+39.2,0),s.add(Et,Dt,Vt),[{r:8.8,tube:.28,rotX:.35},{r:6.6,tube:.22,rotX:-.5},{r:4.5,tube:.18,rotX:.8}].forEach(D=>{const z=new P(new se(D.r,D.tube,12,56),S);z.position.set(0,nt+42.5,0),z.rotation.x=D.rotX,s.add(z),t.push(z)}),[{x:0,y:J+11,z:-4,dist:60},{x:-44,y:J+5.8,z:0,dist:45},{x:44,y:J+5.8,z:0,dist:45},{x:-44,y:ot+5.8,z:0,dist:45},{x:44,y:ot+5.8,z:0,dist:45}].forEach(D=>{const z=new Bl(16771509,1.4,D.dist,1.1);z.position.set(D.x,D.y,D.z),s.add(z)}),{palace:s,sunRings:t,braziers:e,physics:i.data,interactablesLocal:n}}const xo=new Map;function yg(s){return xo.has(s)||xo.set(s,Pa("#ffffff",s,"rgba(0,0,0,0)")),xo.get(s)}function Sn(s,t,e,n,i=18,r=8,o=.56){const a=new Dn(s),c=new mn(a,i,1,r,!1),l=c.attributes.position,h=a.computeFrenetFrames(i,!1),p=new A,g=new A;for(let u=0;u<=i;u++){const d=u/i;a.getPointAt(d,p);const _=d<.32?t+(e-t)*(d/.32):e*Math.pow(1-(d-.32)/.68,.85)+n*((d-.32)/.68),m=h.normals[u],f=h.binormals[u];for(let M=0;M<=r;M++){const x=u*(r+1)+M,v=M/r*Math.PI*2,S=Math.cos(v)*_*1.24,y=Math.sin(v)*_*o;g.copy(p).addScaledVector(m,S).addScaledVector(f,y),l.setXYZ(x,g.x,g.y,g.z)}}return c.computeVertexNormals(),c}function Sg(){const s=new fe(.208,36,32),t=s.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),i=t.getY(e),r=t.getZ(e);if(r*=.94,i*=1.04,i<-.015){const o=Math.min(1,(-i-.015)/.195),a=Math.pow(o,1.35);r*=1-a*.34,n*=1-a*.16,n>0&&(n+=Math.sin(o*Math.PI)*.012),i-=a*.018}if(n>.06&&i<.01&&i>-.11){const o=Math.abs(Math.abs(r)-.095);if(o<.06){const a=Math.cos(o/.06*Math.PI*.5)*.008;n+=a,r+=Math.sign(r)*a*.6}}if(n>.14&&Math.abs(r)<.026&&i<.015&&i>-.068){const o=1-Math.abs(r)/.026,a=Math.sin((i+.068)/.083*Math.PI);n+=o*a*.019}t.setXYZ(e,n,i,r)}return s.computeVertexNormals(),s}function wg(s,t,e=!1){const n=new Ft,i=new Ge;i.moveTo(-.026,0),i.quadraticCurveTo(-.036,-.03,-.032,-.065),i.quadraticCurveTo(0,-.078,.032,-.065),i.quadraticCurveTo(.036,-.03,.026,0),i.closePath();const r=new Ze(i,{depth:.024,bevelEnabled:!0,bevelThickness:.008,bevelSize:.007,bevelSegments:2});r.translate(0,0,-.012);const o=new P(r,t);e&&He(o,.004),n.add(o),[-.022,-.007,.008,.022].forEach((c,l)=>{const h=l===1||l===2?.056:.048,p=Sn([new A(c,-.064,0),new A(c,-.064-h*.55,.012),new A(c*.9,-.064-h,.026)],.0078,.0068,.0042,6,5,.9);n.add(new P(p,s))});const a=Sn([new A(.028,-.024,.01),new A(.045,-.045,.024),new A(.038,-.068,.034)],.0085,.0072,.0045,6,5,.9);return n.add(new P(a,s)),n}function o_({primaryColor:s=16106818,accentColor:t=2499359,capeColor:e=2367516,trimColor:n=15251784,hairColor:i="#e4e8f0",eyeColor:r="#f5b82e",skinTone:o="#fce1cc",isLightTribe:a=!1,isFemale:c=!1,isHero:l=!0,motif:h="geometric",silhouette:p="coat",shoulder:g="pauldron",headgear:u="circlet",elementStoneTex:d=null,elementHexStr:_="#f5c542"}){const m=new Ft,f=l,M=_o(s,n,t,h),x=_o(t,n,1183770,h),v=gg(i),S=on({color:16777215,map:M,rimColor:s,rimStrength:.45}),y=on({color:16777215,map:x,rimColor:n,rimStrength:.34}),C=on({color:n,isMetal:!0}),I=on({color:16777215,map:v,isHair:!0,rimColor:16775398,rimStrength:.52}),E=on({color:new Ut(o),isSkin:!0,rimColor:16770262,rimStrength:.32}),T=new xn({color:s,emissive:s,emissiveIntensity:1.05,roughness:.08,metalness:.12,clearcoat:1}),F=(U,w=.0072,O=2234916)=>(f&&He(U,w,O),U),K=c?[new Y(.056,-.5),new Y(.072,-.34),new Y(.094,-.14),new Y(.092,0)]:[new Y(.066,-.5),new Y(.086,-.34),new Y(.104,-.14),new Y(.102,0)],Z=new vn(K,22),q=[new Y(.048,-.92),new Y(.054,-.82),new Y(.08,-.66),new Y(.084,-.54),new Y(.092,-.47),new Y(.076,-.45)],at=new vn(q,22),Q=new Ge;Q.moveTo(-.048,-.05),Q.quadraticCurveTo(-.056,.04,-.042,.14),Q.quadraticCurveTo(0,.21,.042,.14),Q.quadraticCurveTo(.056,.04,.048,-.05),Q.quadraticCurveTo(0,-.08,-.048,-.05);const pt=new Ze(Q,{depth:.058,bevelEnabled:!0,bevelThickness:.016,bevelSize:.012,bevelSegments:3});pt.rotateX(Math.PI/2);const X=U=>{const w=new Ft;w.position.set(U*(c?.118:.142),1,0);const O=F(new P(Z,c?E:y),.006);O.castShadow=!0,w.add(O);const B=new P(new se(c?.086:.096,.011,8,22),C);B.rotation.x=Math.PI/2+U*.12,B.position.y=-.22,w.add(B);const k=new P(new ge(.062,1),C);k.scale.set(.85,1.35,.52),k.position.set(0,-.49,.048),w.add(k);const et=F(new P(at,y),.0065);et.castShadow=!0,w.add(et);const rt=new P(new se(.088,.015,10,24),C);rt.rotation.x=Math.PI/2,rt.position.y=-.49,w.add(rt);const xt=F(new P(pt,y),.005);xt.position.set(0,-.9,.01),xt.castShadow=!0,w.add(xt);const Wt=new P(new Nt(.036,.028,.05,10),C);return Wt.position.set(0,-.955,-.025),w.add(Wt),w},dt=X(-1),Mt=X(1);m.add(dt,Mt);const Ct=c?[new Y(.165,.98),new Y(.195,1.07),new Y(.128,1.26),new Y(.188,1.48),new Y(.196,1.59),new Y(.128,1.71)]:[new Y(.175,.98),new Y(.205,1.09),new Y(.164,1.27),new Y(.228,1.5),new Y(.246,1.63),new Y(.145,1.72)],Gt=F(new P(new vn(Ct,30),S),.0075);Gt.scale.set(1.06,1,.78),Gt.castShadow=!0,m.add(Gt),[-1,1].forEach(U=>{const w=[new A(U*.11,1.7,.07),new A(U*(c?.13:.16),1.54,.16),new A(U*.04,1.32,.17),new A(U*.09,1.12,.17)],O=new P(Sn(w,.032,.036,.024,16,8,.45),y),B=new P(Sn(w,.011,.012,.009,14,6,.7),C);B.position.z=.012,m.add(O,B)});const ee=F(new P(new se(c?.185:.215,.048,12,28),y),.006);ee.rotation.x=Math.PI/2+.18,ee.scale.set(1.12,.88,.85),ee.position.set(0,1.68,-.01),m.add(ee);const st=new P(new se(.056,.012,8,22),C);st.position.set(0,1.55,c?.175:.205);const J=new P(new ge(.048,1),T);J.scale.set(.88,1.25,.5),J.position.set(0,1.55,c?.18:.21),m.add(st,J);const ot=new P(new se(c?.155:.182,.034,12,28),C);ot.rotation.x=Math.PI/2,ot.scale.set(1.06,.8,1),ot.position.y=1.15,m.add(ot);const nt=new P(new ge(.058,1),T);nt.scale.set(.85,1.22,.45),nt.position.set(0,1.15,c?.165:.195),m.add(nt),[-1,1].forEach(U=>{const w=[new A(U*.16,1.13,.06),new A(U*.24,.86,.1),new A(U*.26,.54,.04)],O=new P(Sn(w,.034,.044,.012,14,6,.25),S),B=new P(new fe(.022,10,10),C);B.position.set(U*.26,.53,.04),m.add(O,B)});const Lt=S.clone();Lt.side=de;const Zt=c||p==="petal_dress"||p==="flowing_robe"||p==="royal_regalia",It=Zt?[0,1.05,2.1,3.14,4.19,5.24]:[.85,1.65,3.14,4.63,5.43],ne=p==="flowing_robe"||p==="royal_regalia"?.86:p==="petal_dress"?.56:p==="haori"?.62:.66;if(It.forEach((U,w)=>{const O=p==="petal_dress"?.27:Zt?.25:.27,B=ne,k=new Me(O,B,5,8);k.translate(0,-B/2,0);const et=k.attributes.position;for(let Wt=0;Wt<et.count;Wt++){const Jt=et.getX(Wt),zt=et.getY(Wt),re=Math.abs(zt)/B,we=p==="petal_dress"?.78:p==="flowing_robe"?.52:.64;et.setX(Wt,Jt*(.68+re*we)),et.setZ(Wt,re*(Zt?.21:.14)+Math.sin(Jt/O*Math.PI*3)*.028*re),re>.8&&et.setY(Wt,zt-(1-Math.abs(Jt/(O*.6)))*(p==="petal_dress"?.1:.06))}k.computeVertexNormals();const rt=new P(k,w%2===0?Lt:y);rt.material.side=de;const xt=c?.16:.185;rt.position.set(Math.sin(U)*xt,1.13,Math.cos(U)*xt*.85),rt.rotation.y=U,rt.castShadow=!0,m.add(rt)}),p==="nomad_poncho"||g==="desert_scarf"){const U=new P(new Ve(.42,.36,12,1,!0),S.clone());U.material.side=de,U.position.set(0,1.54,0),U.scale.set(1.06,1,.86),m.add(U)}if(g==="vine_mantle")[-1,1].forEach(U=>{for(let w=0;w<3;w++){const O=new P(new fe(.1,10,8),w%2===0?S:C);O.scale.set(1.4,.32,.85),O.position.set(U*(.24+w*.03),1.66-w*.04,(w-1)*.06),O.rotation.z=-U*(.35+w*.15),m.add(O)}});else if(g==="coral_shawl"){const U=new P(new se(.34,.045,8,28),on({color:n,rimColor:14742270,rimStrength:.7,transparent:!0,opacity:.82}));U.rotation.x=Math.PI/2-.15,U.position.set(0,1.58,-.02),m.add(U)}else g==="flame_collar"?[-1,1].forEach(U=>{const w=new P(new Ve(.1,.32,5),C);w.position.set(U*.25,1.78,-.06),w.rotation.z=-U*.55,w.rotation.x=-.25,m.add(w)}):g==="royal_cape"?[-1,1].forEach(U=>{const w=new P(new ie(.18,.06,.16),C);w.position.set(U*.27,1.71,0),w.rotation.z=-U*.22,m.add(w)}):[-1,1].forEach(U=>{const w=new Ft;w.position.set(U*(c?.24:.295),1.64,0);for(let O=0;O<2;O++){const B=F(new P(new fe(.125-O*.012,f?18:10,f?12:8,0,Math.PI*2,0,Math.PI*.48),O===0?C:y),.0055);B.scale.set(1.16,.72,1),B.position.set(U*O*.024,-O*.048,0),B.rotation.z=-U*(.36+O*.14),B.castShadow=!0,w.add(B)}m.add(w)});const ht=new Me(.76,1.36,12,18);ht.translate(0,-.68,0);const ct=ht.attributes.position;for(let U=0;U<ct.count;U++){const w=Math.abs(ct.getY(U))/1.36,O=ct.getX(U);if(ct.setX(U,O*(.58+w*.62)),w>.82){const B=Math.max(0,1-Math.abs(O)/.24)*.16;ct.setY(U,ct.getY(U)+B)}}ht.computeVertexNormals();const N=_o(e,n,t,h),Pt=on({color:16777215,map:N,rimColor:s,rimStrength:.35,side:de}),ut=new P(ht,Pt);ut.position.set(0,1.67,-.24),ut.rotation.x=.08,ut.castShadow=!0,ut.userData.basePos=ht.attributes.position.array.slice(),m.add(ut);const yt=[new Y(.038,-.57),new Y(.056,-.44),new Y(.046,-.3),new Y(.06,-.12),new Y(.058,0)],_t=new vn(yt,20),Bt=U=>{const w=new Ft;w.position.set(U*(c?.25:.305),1.61,0);const O=F(new P(_t,S),.0055);O.castShadow=!0,w.add(O);const B=new P(new Nt(.052,.082,.14,18,1,!0),y.clone());B.material.side=de,B.position.y=-.38,w.add(B);const k=new P(new se(.058,.012,8,20),C);k.rotation.x=Math.PI/2,k.position.y=-.32,w.add(k);const et=F(new P(new Nt(.046,.038,.16,16),y),.0045);et.position.y=-.5,w.add(et);const rt=f?wg(E,y,!0):new P(new fe(.044,8,8),E);return rt.position.y=f?-.57:-.6,f&&U<0&&(rt.scale.x=-1),w.add(rt),w},vt=Bt(-1),L=Bt(1);m.add(vt,L);const b=F(new P(new Nt(.055,.068,.15,16),E),.004);b.position.y=1.75,m.add(b);const V=new Ft;V.position.set(0,1.98,0);const it=fg({skinTone:o,eyeColor:r,hairColor:i}),lt=on({color:16777215,map:it,isSkin:!0,rimColor:16767432,rimStrength:.16}),tt=f?Sg():new fe(.205,16,14),bt=F(new P(tt,lt),.0068,3876390);bt.rotation.y=-Math.PI/2,bt.castShadow=!0,V.add(bt),f&&[-1,1].forEach(U=>{const w=new P(new fe(.032,10,8),E);w.scale.set(.42,1.25,.72),w.position.set(U*.194,-.015,-.015),w.rotation.z=U*.18,V.add(w)});const gt=F(new P(new fe(.226,f?28:14,f?22:12,0,Math.PI*2,0,Math.PI*.52),I),.007,2366764);gt.position.set(0,.058,-.022),gt.rotation.x=-.34,gt.castShadow=!0,V.add(gt);const wt=new P(new fe(.225,f?22:12,f?18:10,Math.PI*.65,Math.PI*1.7,Math.PI*.25,Math.PI*.52),I);wt.position.set(0,.01,-.025),wt.rotation.y=-Math.PI/2,V.add(wt);const Xt=[{x0:-.09,x1:-.17,x2:-.21,y2:-.01,z2:.14,r:.038},{x0:-.06,x1:-.12,x2:-.155,y2:.045,z2:.18,r:.034},{x0:-.03,x1:-.065,x2:-.085,y2:.082,z2:.2,r:.032},{x0:-.005,x1:-.015,x2:-.022,y2:.088,z2:.208,r:.024},{x0:.012,x1:.028,x2:.045,y2:.085,z2:.205,r:.03},{x0:.04,x1:.082,x2:.115,y2:.068,z2:.195,r:.034},{x0:.07,x1:.135,x2:.175,y2:.032,z2:.175,r:.035},{x0:.095,x1:.175,x2:.21,y2:-.015,z2:.135,r:.038},{x0:0,x1:.04,x2:.095,y2:.305,z2:.01,r:.018,isAhoge:!0}];(f?Xt:[Xt[1],Xt[4],Xt[6]]).forEach(U=>{const w=U.isAhoge?[new A(0,.24,.02),new A(.02,.31,.02),new A(U.x2,U.y2,U.z2)]:[new A(U.x0,.215,.055),new A(U.x1,.165,.172),new A(U.x2,U.y2,U.z2)],O=Sn(w,U.r,U.r*.92,.004,f?14:7,f?7:5,.48);V.add(F(new P(O,I),.0042,2366764))});const Et=f?[0,1]:[0];[-1,1].forEach(U=>{const w=c?-.44:-.22;Et.forEach(O=>{const B=Sn([new A(U*(.125+O*.02),.165,.02-O*.04),new A(U*(.218+O*.015),.01,.085-O*.04),new A(U*(.205+O*.01),w*(.55+O*.1),.11-O*.04),new A(U*(.155+O*.02),w*(1+O*.18),.075-O*.05)],.044-O*.006,.04-O*.005,.004,f?16:8,f?7:5,.5);V.add(F(new P(B,I),.0045,2366764))})});const Dt=new Ft;Dt.position.set(0,.03,-.205);const Vt=new P(new se(.058,.016,8,16),C),D=new P(new ge(.036,1),T);D.position.set(0,0,-.02),Dt.add(Vt,D);const z=f?c?7:5:2;for(let U=0;U<z;U++){const w=(U-(z-1)/2)/((z-1)/2||1),O=w*(c?.18:.14),B=(c?.84:.52)-Math.abs(w)*.16,k=-.08-(1-Math.abs(w))*.06,et=Sn([new A(O*.25,.03,0),new A(O*.92,-B*.34,k),new A(O*1.18,-B*.68,k-.05),new A(O*.88,-B,k+.04)],.054,.05,.005,f?18:8,f?7:5,.48),rt=F(new P(et,I),.0048,2366764);rt.castShadow=!0,Dt.add(rt)}if(V.add(Dt),u==="stone_crown"){const U=new P(new se(.22,.018,8,24),C);U.rotation.x=Math.PI/2-.12,U.position.set(0,.16,0);const w=new P(new ge(.055,0),T);w.scale.set(.65,1.8,.5),w.position.set(0,.23,.2),V.add(U,w)}else if(u==="leaf_wreath"){const U=on({color:3462041,rimColor:14285213,rimStrength:.55}),w=new P(new se(.225,.022,8,24),U);w.rotation.x=Math.PI/2-.16,w.position.set(0,.15,0),V.add(w);for(let O=0;O<5;O++){const B=-.8+O*.4,k=new P(new fe(.032,8,8),O%2===0?T:C);k.position.set(Math.sin(B)*.23,.17,Math.cos(B)*.23),V.add(k)}}else if(u==="wide_hat"){const U=new P(new Nt(.42,.44,.03,20),S);U.position.set(0,.18,-.02);const w=new P(new Ve(.23,.26,16),y);w.position.set(0,.31,-.02),V.add(U,w)}else if(u==="pearl_tiara"){const U=new P(new se(.215,.015,8,24,Math.PI),C);U.rotation.x=Math.PI/2-.35,U.position.set(0,.16,.02),V.add(U),[-.1,0,.1].forEach((w,O)=>{const B=new P(new fe(O===1?.038:.026,10,10),new Ot({color:16317439,roughness:.08}));B.position.set(w,.22+(O===1?.02:0),.18),V.add(B)})}else if(u==="sailor_beret"){const U=new P(new Nt(.25,.21,.12,18),S);U.position.set(.03,.22,-.01),U.rotation.z=-.18;const w=new P(new ge(.036,0),C);w.position.set(.08,.21,.2),V.add(U,w)}else if(u==="phoenix_plume"){const U=new P(new se(.218,.016,8,22),C);U.rotation.x=Math.PI/2-.15,U.position.set(0,.15,0),[-1,1].forEach(w=>{const O=new P(new Ve(.045,.32,6),T);O.position.set(w*.2,.24,.04),O.rotation.z=-w*.55,O.rotation.x=-.35,V.add(O)}),V.add(U)}else if(u==="oni_band"){const U=new P(new se(.216,.024,8,22),y);U.rotation.x=Math.PI/2-.1,U.position.set(0,.14,0);const w=new P(new ie(.11,.055,.03),C);w.position.set(0,.14,.21),V.add(U,w)}else if(u==="turban"||u==="desert_hood"){const U=new P(new se(.21,.068,10,22),S);U.rotation.x=Math.PI/2-.12,U.position.set(0,.17,-.01);const w=new P(new ge(.044,1),T);w.position.set(0,.19,.24),V.add(U,w)}else if(u==="sun_crown"){const U=new P(new Nt(.22,.2,.09,16),C);U.position.set(0,.21,0),V.add(U);for(let w=0;w<6;w++){const O=w/6*Math.PI*2,B=new P(new Ve(.034,w===0?.22:.14,4),C);B.position.set(Math.sin(O)*.2,.3,Math.cos(O)*.2),V.add(B)}}else if(u==="scholar_cap"){const U=new P(new Nt(.19,.2,.09,14),y);U.position.set(0,.21,-.01);const w=new P(new ie(.42,.025,.42),y);w.position.set(0,.26,-.01),w.rotation.y=Math.PI/4;const O=new P(new Nt(.012,.018,.18,6),C);O.position.set(.2,.17,.08),V.add(U,w,O)}else if(u==="circlet"){const U=new P(new se(.216,.013,8,28,Math.PI*.88),C);U.rotation.x=Math.PI/2-.26,U.rotation.z=Math.PI*.06,U.position.set(0,.152,.008);const w=new P(new ge(.034,1),T);w.scale.set(.85,1.35,.5),w.position.set(.14,.14,.14),V.add(U,w)}if(m.add(V),a){const U=new Ft;U.position.set(0,2.04,-.36);const w=new P(new se(.62,.026,12,48),new Ot({color:16773299,emissive:16106818,emissiveIntensity:1.9,metalness:.85})),O=new P(new se(.42,.016,10,36),new Ot({color:16777215,emissive:16770181,emissiveIntensity:2.1}));U.add(w,O),m.add(U),m.userData.halo=U}let H=null;if(d){H=new Ft,H.position.set(-.76,1.96,-.05);const U=new Ae(new Ce({map:d,transparent:!0,depthWrite:!1}));U.scale.set(.62,.62,1),H.add(U);const w=new Ae(new Ce({map:yg(_),transparent:!0,blending:oe,opacity:.26,depthWrite:!1}));w.scale.set(.86,.86,1),H.add(w),m.add(H)}return{group:m,leftLeg:dt,rightLeg:Mt,leftArm:vt,rightArm:L,cape:ut,ponytailPivot:Dt,stoneOrb:H}}function a_(s){const t=new Ft,e=_g(s.weaponClass==="staff"?6045222:s.weaponClass==="hammer"?7030568:2499628,s.colorHex),n=new xn({color:s.colorHex,emissive:s.colorHex,emissiveIntensity:1.25,roughness:.06,metalness:.14,clearcoat:1,clearcoatRoughness:.04}),i=new ce({color:s.colorHex,transparent:!0,opacity:.28,blending:oe,depthWrite:!1,side:de}),r=new Ot({color:15911262,roughness:.18,metalness:.94}),o=new Ot({map:e,roughness:.28,metalness:.82});if(s.weaponClass==="sword"){const a=[new Y(.01,-.3),new Y(.056,-.23),new Y(.032,-.16),new Y(.038,-.02),new Y(.032,.16),new Y(.062,.22)],c=new P(new vn(a,22),o);He(c,.005),t.add(c);const l=[];for(let v=0;v<=24;v++){const S=v/24,y=S*Math.PI*8;l.push(new A(Math.cos(y)*.038,-.15+S*.3,Math.sin(y)*.038))}t.add(new P(new mn(new Dn(l),32,.006,6,!1),r));const h=new P(new ge(.078,1),r);h.scale.set(.9,1.45,.72),h.position.y=-.3,He(h,.005),t.add(h);const p=new Ge;p.moveTo(0,-.07),p.bezierCurveTo(.16,-.06,.3,.02,.42,.22),p.bezierCurveTo(.28,.14,.18,.13,.08,.14),p.lineTo(0,.2),p.lineTo(-.08,.14),p.bezierCurveTo(-.18,.13,-.28,.14,-.42,.22),p.bezierCurveTo(-.3,.02,-.16,-.06,0,-.07);const g=new Ze(p,{depth:.048,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelSegments:4});g.translate(0,.2,-.024);const u=new P(g,r);He(u,.0055),t.add(u);const d=new P(new ge(.095,1),n);d.scale.set(.82,1.32,.62),d.position.y=.27,t.add(d);const _=new Ge;_.moveTo(0,0),_.bezierCurveTo(.135,.08,.125,.42,.095,.78),_.lineTo(.118,.84),_.bezierCurveTo(.105,1.15,.072,1.42,0,1.66),_.bezierCurveTo(-.072,1.42,-.105,1.15,-.118,.84),_.lineTo(-.095,.78),_.bezierCurveTo(-.125,.42,-.135,.08,0,0);const m=new Ze(_,{depth:.024,bevelEnabled:!0,bevelThickness:.024,bevelSize:.02,bevelSegments:4});m.translate(0,.26,-.012);const f=new P(m,o);f.castShadow=!0,He(f,.006,1840656),t.add(f);const M=new P(m,i);M.scale.set(1.18,1.04,1.5),M.position.y=-.02,t.add(M);const x=new P(new Nt(.016,.028,1.24,12),n);x.scale.set(1.15,1,2.4),x.position.y=1.02,t.add(x);for(let v=0;v<4;v++){const S=new P(new ge(.044,1),v%2===0?r:n);S.scale.set(.65,1.65,.65);const y=v*1.65;S.position.set(Math.cos(y)*.19,.92+v*.2,Math.sin(y)*.07),S.rotation.z=Math.cos(y)*.22,t.add(S)}}else if(s.weaponClass==="staff"){const a=on({color:8147764,map:e,rimColor:4906624,rimStrength:.4}),c=on({color:3462041,emissive:1409085,emissiveIntensity:.65,rimColor:15531211,rimStrength:.65,side:de});for(let g=0;g<2;g++){const u=[];for(let _=0;_<=22;_++){const m=_/22,f=m*Math.PI*4+g*Math.PI,M=.028*Math.sin(m*Math.PI)+.006;u.push(new A(Math.cos(f)*M,-.32+m*2.02,Math.sin(f)*M))}const d=new P(new mn(new Dn(u),36,g===0?.032:.019,10,!1),g===0?a:r);He(d,.0045),t.add(d)}[-1,1].forEach(g=>{const u=new Dn([new A(0,1.64,0),new A(g*.26,1.76,.05),new A(g*.34,2.04,-.02),new A(g*.14,2.28,.03),new A(0,2.4,0)]),d=new P(new mn(u,30,.028,10,!1),r);He(d,.0045),t.add(d);for(let m=0;m<4;m++){const f=new Ge;f.moveTo(0,0),f.bezierCurveTo(.07,.05,.08,.14,0,.2),f.bezierCurveTo(-.08,.14,-.07,.05,0,0);const M=new Ze(f,{depth:.009,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004}),x=new P(M,m%2===0?c:r);x.position.set(g*(.2+m*.055),1.78+m*.15,(m%2-.5)*.03),x.rotation.z=-g*(.55+m*.24),t.add(x)}const _=Sn([new A(g*.12,1.66,0),new A(g*.2,1.42,.06),new A(g*.15,1.18,-.02)],.022,.018,.003,12,6,.35);t.add(new P(_,c))});const l=new P(new se(.24,.012,8,32),n);l.position.y=2.02;const h=new P(new ge(.16,1),n);h.scale.set(.75,1.55,.75),h.position.y=2.02;const p=new P(new fe(.26,16,14),i);p.position.y=2.02,t.add(l,h,p)}else if(s.weaponClass==="trident"){const a=new P(new Nt(.032,.04,2.05,18),r);a.position.y=.7,He(a,.0045);const c=[];for(let _=0;_<=26;_++){const m=_/26,f=m*Math.PI*5;c.push(new A(Math.cos(f)*.052,-.15+m*1.75,Math.sin(f)*.052))}t.add(new P(new mn(new Dn(c),36,.012,8,!1),n));const l=new P(new ge(.08,1),n);l.scale.set(.7,1.9,.7),l.position.y=-.38,t.add(a,l);const h=new Ge;h.moveTo(0,0),h.bezierCurveTo(.11,.16,.1,.44,.05,.68),h.lineTo(0,.98),h.lineTo(-.05,.68),h.bezierCurveTo(-.1,.44,-.11,.16,0,0);const p=new Ze(h,{depth:.026,bevelEnabled:!0,bevelThickness:.02,bevelSize:.015,bevelSegments:4});p.translate(0,1.72,-.013);const g=new P(p,n);He(g,.005,799838),t.add(g);const u=new P(p,i);u.scale.set(1.25,1.06,1.5),u.position.y=-.05,t.add(u),[-1,1].forEach(_=>{const m=new Ge;m.moveTo(0,0),m.bezierCurveTo(_*.28,.04,_*.42,.28,_*.28,.76),m.bezierCurveTo(_*.22,.48,_*.16,.26,0,.15);const f=new Ze(m,{depth:.022,bevelEnabled:!0,bevelThickness:.015,bevelSize:.011,bevelSegments:3});f.translate(0,1.66,-.011);const M=new P(f,n);He(M,.005,799838),t.add(M);const x=new P(new fe(.054,18,16),new xn({color:16317439,roughness:.06,clearcoat:1}));x.position.set(_*.15,1.72,.032),t.add(x)});const d=new P(new ge(.125,1),n);d.scale.set(.85,1.38,.62),d.position.y=1.68,t.add(d)}else if(s.weaponClass==="bow"){const a=new Ot({color:16747520,emissive:16726784,emissiveIntensity:1.6,roughness:.16});[-1,1].forEach(d=>{const _=new Dn([new A(.02,d*.06,0),new A(.32,d*.38,0),new A(.24,d*.8,0),new A(-.08,d*1.12,0)]),m=new P(new mn(_,32,.048,12,!1),o);He(m,.005);const f=new P(new mn(_,32,.026,10,!1),r);f.position.x=.018,t.add(m,f);for(let M=0;M<4;M++){const x=new Ge;x.moveTo(0,0),x.bezierCurveTo(.14,d*.1,.12,d*.26,.03,d*.38),x.bezierCurveTo(-.04,d*.22,-.03,d*.1,0,0);const v=new Ze(x,{depth:.014,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008}),S=new P(v,M>=2?a:r);S.position.set(.28-M*.075,d*(.24+M*.22),-.007),S.rotation.z=d*(-.38+M*.16),He(S,.004,3870470),t.add(S)}});const c=new P(new ge(.125,1),n);c.scale.set(.9,1.38,.72),c.position.set(.08,0,0);const l=new P(new se(.16,.015,8,28),r);l.position.set(.08,0,0);const h=new P(new Nt(.012,.012,2.22,8),a);h.position.set(-.08,0,0);const p=new P(new Nt(.016,.016,1.04,10),a);p.rotation.z=Math.PI/2,p.position.set(.38,0,0);const g=new P(new ge(.075,1),n);g.scale.set(2.2,.9,.55),g.position.set(.94,0,0);const u=new P(new fe(.15,14,12),i);u.scale.set(2.2,.8,.8),u.position.set(.86,0,0),t.add(c,l,h,p,g,u),t.position.y=.56}else if(s.weaponClass==="hammer"){const a=[new Y(.01,-.38),new Y(.08,-.29),new Y(.044,-.18),new Y(.05,.56),new Y(.045,1.12),new Y(.084,1.25),new Y(.058,1.34)],c=new P(new vn(a,22),o);He(c,.005),t.add(c);const l=new P(new se(.088,.022,10,22),r);l.position.y=-.38,t.add(l);const h=[new Y(.01,-.52),new Y(.26,-.52),new Y(.34,-.42),new Y(.33,-.18),new Y(.36,-.14),new Y(.36,.14),new Y(.33,.18),new Y(.34,.42),new Y(.26,.52),new Y(.01,.52)],p=new P(new vn(h,8),new Ot({map:e,color:13210204,roughness:.48,metalness:.34}));p.rotation.z=Math.PI/2,p.position.y=1.5,p.castShadow=!0,He(p,.007,2824460),t.add(p),[-.31,0,.31].forEach((u,d)=>{const _=new P(new Nt(d===1?.375:.352,d===1?.375:.352,d===1?.26:.11,8),r);_.rotation.z=Math.PI/2,_.position.set(u,1.5,0),He(_,.005,2824460),t.add(_)}),[-1,1].forEach(u=>{const d=new P(new ge(.165,1),n);d.scale.set(1,1.18,.48),d.position.set(0,1.5,u*.365),t.add(d)});const g=on({color:2077621,rimColor:11006928,rimStrength:.5});[-1,1].forEach(u=>{const d=Sn([new A(u*.04,1.16,0),new A(u*.18,1,u*.08),new A(u*.25,.78,.02),new A(u*.2,.62,-.06)],.032,.028,.005,16,7,.32);t.add(new P(d,g))})}return t}let rr=null;function ql(){if(rr)return rr;const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createLinearGradient(14,64,114,64);e.addColorStop(0,"#14532d"),e.addColorStop(.5,"#4ade80"),e.addColorStop(1,"#ecfccb"),t.fillStyle=e,t.beginPath(),t.moveTo(12,64),t.quadraticCurveTo(64,12,116,64),t.quadraticCurveTo(64,116,12,64),t.closePath(),t.fill(),t.strokeStyle="rgba(236,253,245,0.75)",t.lineWidth=3,t.beginPath(),t.moveTo(22,64),t.lineTo(104,64),t.stroke();const n=new le(s);n.colorSpace=te;const i=document.createElement("canvas");i.width=i.height=128;const r=i.getContext("2d"),o=r.createRadialGradient(54,48,4,64,64,54);o.addColorStop(0,"rgba(255,255,255,0.98)"),o.addColorStop(.38,"rgba(125,211,252,0.88)"),o.addColorStop(.75,"rgba(14,165,233,0.35)"),o.addColorStop(1,"rgba(14,116,204,0)"),r.fillStyle=o,r.beginPath(),r.arc(64,64,54,0,Math.PI*2),r.fill();const a=new le(i);a.colorSpace=te;const c=g=>{const u=document.createElement("canvas");u.width=u.height=512;const d=u.getContext("2d"),_=d.createRadialGradient(256,256,40,256,256,250);_.addColorStop(0,g+"44"),_.addColorStop(.65,g+"22"),_.addColorStop(1,g+"00"),d.fillStyle=_,d.fillRect(0,0,512,512),d.strokeStyle=g,d.shadowColor=g,d.shadowBlur=14,[232,212,148,88].forEach((f,M)=>{d.lineWidth=M===0?5:3,d.beginPath(),d.arc(256,256,f,0,Math.PI*2),d.stroke()}),d.lineWidth=3.5;for(let f=0;f<2;f++){d.beginPath();for(let M=0;M<=4;M++){const x=M/4*Math.PI*2+f*(Math.PI/4),v=256+Math.cos(x)*212,S=256+Math.sin(x)*212;M===0?d.moveTo(v,S):d.lineTo(v,S)}d.stroke()}for(let f=0;f<24;f++){const M=f/24*Math.PI*2;d.beginPath(),d.moveTo(256+Math.cos(M)*214,256+Math.sin(M)*214),d.lineTo(256+Math.cos(M)*230,256+Math.sin(M)*230),d.stroke()}const m=new le(u);return m.colorSpace=te,m},l=(g,u)=>{const d=document.createElement("canvas");d.width=256,d.height=512;const _=d.getContext("2d"),m=_.createRadialGradient(128,256,12,128,256,160);m.addColorStop(0,u),m.addColorStop(1,"rgba(0,0,0,0)"),_.fillStyle=m,_.fillRect(0,0,256,512),_.strokeStyle=g,_.shadowColor=g,_.shadowBlur=20,_.lineWidth=14,_.lineCap="round",_.beginPath(),_.moveTo(128,20),[110,148,118,145,112,138,124].forEach((x,v)=>_.lineTo(x,65+v*62)),_.lineTo(128,495),_.stroke(),_.lineWidth=5;for(let x=0;x<6;x++){const v=85+x*66,S=x%2===0?-1:1;_.beginPath(),_.moveTo(128,v),_.lineTo(128+S*46,v+22),_.lineTo(128+S*82,v+10),_.stroke()}const M=new le(d);return M.colorSpace=te,M},h=(g,u)=>{const d=document.createElement("canvas");d.width=d.height=192;const _=d.getContext("2d");for(let f=0;f<12;f++){const M=f/12*Math.PI*2,x=96+Math.cos(M)*16,v=96+Math.sin(M)*16,S=_.createRadialGradient(x,v,3,x,v,58);S.addColorStop(0,g),S.addColorStop(1,u),_.fillStyle=S,_.beginPath(),_.arc(x,v,58,0,Math.PI*2),_.fill()}const m=new le(d);return m.colorSpace=te,m},p=(g,u)=>{const d=document.createElement("canvas");d.width=d.height=256;const _=d.getContext("2d"),m=_.createRadialGradient(128,128,4,128,128,122);m.addColorStop(0,"#ffffff"),m.addColorStop(.25,g),m.addColorStop(.65,u),m.addColorStop(1,"rgba(0,0,0,0)"),_.fillStyle=m,_.fillRect(0,0,256,256),_.save(),_.translate(128,128);for(let M=0;M<8;M++){_.rotate(Math.PI/4);const x=M%2===0?120:72,v=M%2===0?11:6,S=_.createLinearGradient(0,0,0,-x);S.addColorStop(0,"#ffffff"),S.addColorStop(.4,g),S.addColorStop(1,"rgba(255,255,255,0)"),_.fillStyle=S,_.beginPath(),_.moveTo(-v,0),_.quadraticCurveTo(0,-x*.5,0,-x),_.quadraticCurveTo(0,-x*.5,v,0),_.closePath(),_.fill()}_.restore();const f=new le(d);return f.colorSpace=te,f};return rr={leafTex:n,leafClusterTex:ug("green"),dropletTex:a,firePuffTex:h("rgba(255,148,38,0.88)","rgba(195,28,8,0)"),sandPuffTex:h("rgba(220,158,88,0.80)","rgba(120,72,28,0)"),healPuffTex:h("rgba(167,243,208,0.82)","rgba(16,185,129,0)"),glowTex:Pa("#ffffff","#ffe49c","rgba(0,0,0,0)"),starFlares:{kim:p("#fff3b0","rgba(245,197,66,0.55)"),moc:p("#d9f99d","rgba(34,197,94,0.55)"),thuy:p("#e0f2fe","rgba(56,189,248,0.55)"),hoa:p("#fef08a","rgba(255,69,0,0.55)"),tho:p("#fde68a","rgba(217,119,6,0.55)")},goldFissureTex:l("#fff6c2","rgba(245,197,66,0.55)"),earthFissureTex:l("#ffd269","rgba(217,119,6,0.55)"),runes:{kim:c("#f5c542"),moc:c("#34d399"),thuy:c("#38bdf8"),hoa:c("#ff5722"),tho:c("#e09f42")}},rr}const Ar=`
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.08; a *= 0.5; }
    return v;
  }
`;function or(s=1){return new en({uniforms:{uTime:{value:0},uOpacity:{value:1},uIntensity:{value:s}},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        float sway = sin(uv.y * 8.0 - uTime * 11.0 + p.x * 2.0) * 0.12 * uv.y;
        p.x += sway;
        p.z += cos(uv.y * 7.0 - uTime * 9.0) * 0.1 * uv.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      uniform float uIntensity;
      varying vec2 vUv;
      ${Ar}
      void main() {
        float n = fbm(vec2(vUv.x * 7.0, vUv.y * 4.5 - uTime * 5.2));
        float n2 = fbm(vec2(vUv.x * 13.0 + 1.4, vUv.y * 8.0 - uTime * 8.4));
        float flame = n * 0.65 + n2 * 0.35;
        // Soft wispy flame taper at top & bottom!
        float vMask = smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.25, vUv.y + (flame - 0.5) * 0.45);
        float shape = smoothstep(0.24, 0.72, flame * vMask * 1.45);
        vec3 col = mix(vec3(0.85, 0.14, 0.03), vec3(1.0, 0.52, 0.06), smoothstep(0.2, 0.62, flame));
        col = mix(col, vec3(1.0, 0.96, 0.72), smoothstep(0.62, 0.9, flame * (1.15 - vUv.y * 0.4)));
        gl_FragColor = vec4(col * 1.35 * uIntensity, shape * uOpacity);
      }
    `,transparent:!0,blending:oe,depthWrite:!1,side:de})}function ar(){return new en({uniforms:{uTime:{value:0},uOpacity:{value:.9}},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        p.x += sin(uv.y * 10.0 - uTime * 6.0) * 0.08;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      ${Ar}
      void main() {
        float w = fbm(vec2(vUv.x * 8.0 + uTime * 1.2, vUv.y * 6.0 - uTime * 4.2));
        float w2 = fbm(vec2(vUv.x * 16.0 - uTime * 2.0, vUv.y * 10.0 - uTime * 6.5));
        float foam = smoothstep(0.58, 0.84, w * 0.6 + w2 * 0.4) + smoothstep(0.76, 0.98, vUv.y) * 0.65;
        vec3 deep = vec3(0.04, 0.44, 0.86);
        vec3 aqua = vec3(0.32, 0.86, 1.0);
        vec3 col = mix(deep, aqua, w * 0.75 + 0.2);
        col = mix(col, vec3(0.96, 0.99, 1.0), clamp(foam, 0.0, 0.95));
        float edgeFade = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
        float alpha = (0.48 + w * 0.35 + foam * 0.25) * edgeFade * uOpacity;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.94));
      }
    `,transparent:!0,depthWrite:!1,side:de})}function mr(s,t=16777215){return new en({uniforms:{uTime:{value:0},uEdge:{value:new Ut(s)},uCore:{value:new Ut(t)},uOpacity:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uEdge;
      uniform vec3 uCore;
      uniform float uOpacity;
      varying vec2 vUv;
      ${Ar}
      void main() {
        float streak = fbm(vec2(vUv.x * 12.0 - uTime * 9.0, vUv.y * 6.0));
        float archFade = sin(vUv.x * 3.14159);
        float widthFade = sin(vUv.y * 3.14159);
        float hotCore = pow(widthFade, 2.4) * archFade;
        vec3 col = mix(uEdge, uCore, clamp(hotCore * 1.3 + streak * 0.35, 0.0, 1.0));
        float alpha = pow(archFade, 0.8) * pow(widthFade, 1.1) * (0.55 + 0.65 * streak) * uOpacity;
        gl_FragColor = vec4(col * 1.4, clamp(alpha, 0.0, 0.96));
      }
    `,transparent:!0,blending:oe,depthWrite:!1,side:de})}function Tg(){return new en({uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uTime; uniform float uOpacity; varying vec2 vUv;
      ${Ar}
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float a = atan(p.y, p.x);
        float swirl = fbm(vec2(a * 3.0 + r * 7.5 - uTime * 3.8, r * 5.0 - uTime * 1.6));
        vec3 darkPit = vec3(0.24, 0.13, 0.04);
        vec3 warmSand = vec3(0.84, 0.56, 0.24);
        vec3 goldGlow = vec3(1.0, 0.82, 0.38);
        vec3 col = mix(darkPit, warmSand, smoothstep(0.12, 0.82, r) * (0.55 + swirl * 0.6));
        col = mix(col, goldGlow, smoothstep(0.68, 0.88, swirl) * 0.7);
        float fade = smoothstep(1.0, 0.62, r) * uOpacity;
        gl_FragColor = vec4(col, fade * 0.92);
      }
    `,transparent:!0,depthWrite:!1,side:de})}const c_={kim:[{peakTime:.16,cam:[5.4,3,8.2],target:[0,1.5,2.8]},{peakTime:.4,cam:[9.2,4.6,12.2],target:[0,1.4,5]},{peakTime:.62,cam:[5.8,3.2,8.6],target:[0,1.6,3.2]},{peakTime:.56,cam:[9,5.4,11.4],target:[0,2.1,5.2]},{peakTime:.92,cam:[15.2,8.5,17.6],target:[0,5,5.2]}],moc:[{peakTime:.62,cam:[5.6,3.2,9.8],target:[0,1.3,5.2]},{peakTime:.75,cam:[6.8,3.6,9.5],target:[0,1.8,4.2]},{peakTime:1.05,cam:[6.8,3.8,7.8],target:[0,2.2,.2]},{peakTime:.92,cam:[9.5,6.2,11.2],target:[0,1.6,3.8]},{peakTime:1.15,cam:[12.5,7.8,14.2],target:[0,5.4,0]}],thuy:[{peakTime:.34,cam:[5.6,3,9.2],target:[0,1.5,4.2]},{peakTime:.45,cam:[6.5,3.4,9.6],target:[0,1.6,4.8]},{peakTime:.62,cam:[7.8,4.2,11.8],target:[0,2,6.2]},{peakTime:.68,cam:[8.8,5.8,10.4],target:[0,3.8,.2]},{peakTime:.85,cam:[17.2,9.4,20.5],target:[0,4.2,7.6]}],hoa:[{peakTime:.26,cam:[5.6,2.9,9.2],target:[0,1.5,4.8]},{peakTime:.68,cam:[7.6,4.2,10.6],target:[0,1.8,3.2]},{peakTime:.58,cam:[11.2,4.4,15.8],target:[0,1.5,6.8]},{peakTime:.68,cam:[9.6,5.2,12.8],target:[0,2.4,6.6]},{peakTime:1.02,cam:[12.8,7.8,14.4],target:[0,3.6,1.2]}],tho:[{peakTime:.56,cam:[7.2,4,11.4],target:[0,1.4,5.8]},{peakTime:.64,cam:[7.8,4.4,10.4],target:[0,1.8,5.4]},{peakTime:.78,cam:[7.6,4,10.2],target:[0,2,4.2]},{peakTime:.92,cam:[9.4,5.6,12.6],target:[0,2.2,6.6]},{peakTime:.98,cam:[12.8,7.4,15.2],target:[0,3.8,6.4]}]};function jc(s=2,t=Math.PI*.85,e=.85,n=36){const i=[],r=[],o=[];for(let c=0;c<=n;c++){const l=c/n,h=(l-.5)*t,p=Math.pow(Math.sin(l*Math.PI),.72),g=e*p,u=s+g*.32,d=Math.max(.15,s-g*.75),_=Math.sin(l*Math.PI)*.14;if(i.push(Math.sin(h)*d,-_,Math.cos(h)*d),i.push(Math.sin(h)*u,_,Math.cos(h)*u),r.push(l,0,l,1),c<n){const m=c*2;o.push(m,m+1,m+2,m+1,m+3,m+2)}}const a=new be;return a.setAttribute("position",new Kt(i,3)),a.setAttribute("uv",new Kt(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function Mo(s=.65,t=3.2,e=1){const n=new Nt(s*.04,s,t,7,5);n.translate(0,t*.5,0);const i=n.attributes.position;for(let r=0;r<i.count;r++){const o=i.getX(r),a=i.getY(r),c=i.getZ(r),l=a/t,h=Math.atan2(c,o),p=.78+.36*Math.abs(Math.sin(h*3+e*1.7+l*2.2)),g=Math.sin(l*Math.PI*.9+e)*s*.38*l,u=Math.cos(l*Math.PI*.7+e*2.1)*s*.32*l;i.setXYZ(r,o*p+g,a,c*p+u)}return n.computeVertexNormals(),n}function Qc(s=6,t=3.4,e=3.2,n=24,i=18){const r=[],o=[],a=[];for(let h=0;h<=i;h++){const p=h/i,g=Math.sin(p*Math.PI*.66)*t,u=-Math.cos(p*Math.PI*.92)*e*.55+Math.pow(p,2.3)*e*.82;for(let d=0;d<=n;d++){const _=d/n,m=(_-.5)*s,f=.72+.34*Math.sin(_*Math.PI)+Math.sin(_*Math.PI*5)*.08;r.push(m,g*f,u*f),o.push(_,p)}}const c=n+1;for(let h=0;h<i;h++)for(let p=0;p<n;p++){const g=h*c+p,u=g+1,d=g+c,_=d+1;a.push(g,u,d,u,_,d)}const l=new be;return l.setAttribute("position",new Kt(r,3)),l.setAttribute("uv",new Kt(o,2)),l.setIndex(a),l.computeVertexNormals(),l}function bg(s,t,e,n=1){const i=new Nt(s,t,e,14,6,!1);i.translate(0,e*.5,0);const r=i.attributes.position;for(let o=0;o<r.count;o++){const a=r.getX(o),c=r.getY(o),l=r.getZ(o),h=c/e,p=Math.atan2(l,a),g=1+Math.sin(p*5+n)*.16*(1-h*.4)+Math.cos(p*8-h*4)*.08;r.setXYZ(o,a*g,c,l*g)}return i.computeVertexNormals(),i}function Ie(s,t,e,n=28,i=10){const r=new Dn(s),o=new mn(r,n,1,i,!1),a=o.attributes.position,c=r.computeFrenetFrames(n,!1),l=new A,h=new A;for(let p=0;p<=n;p++){const g=p/n;r.getPointAt(g,l);const u=t*(1-g)+e*g,d=c.normals[p],_=c.binormals[p];for(let m=0;m<=i;m++){const f=p*(i+1)+m,M=m/i*Math.PI*2;h.copy(l).addScaledVector(d,Math.cos(M)*u).addScaledVector(_,Math.sin(M)*u),a.setXYZ(f,h.x,h.y,h.z)}}return o.computeVertexNormals(),o}function cr(s=1){const t=new Ft,e=new Ot({color:16106818,emissive:14261030,emissiveIntensity:.95,metalness:.92,roughness:.18}),n=new Ot({color:3353893,emissive:8214288,emissiveIntensity:.45,metalness:.78,roughness:.25}),i=new xn({color:16773273,emissive:16762916,emissiveIntensity:1.5,roughness:.08,clearcoat:1}),r=new P(new Nt(.045*s,.052*s,.48*s,14),n);r.position.y=-.24*s;const o=new P(new ge(.085*s,1),e);o.position.y=-.52*s;const a=new Ge;a.moveTo(0,-.08),a.bezierCurveTo(.22,-.05,.42,.04,.56,.24),a.bezierCurveTo(.36,.16,.2,.14,0,.2),a.bezierCurveTo(-.2,.14,-.36,.16,-.56,.24),a.bezierCurveTo(-.42,.04,-.22,-.05,0,-.08);const c=new Ze(a,{depth:.07,bevelEnabled:!0,bevelThickness:.025,bevelSize:.02,bevelSegments:3});c.scale(s,s,s),c.translate(0,0,-.035*s),t.add(new P(c,e));const l=new Ge;l.moveTo(0,.06),l.bezierCurveTo(.18,.16,.16,.85,.14,1.62),l.quadraticCurveTo(.09,1.92,0,2.22),l.quadraticCurveTo(-.09,1.92,-.14,1.62),l.bezierCurveTo(-.16,.85,-.18,.16,0,.06);const h=new Ze(l,{depth:.04,bevelEnabled:!0,bevelThickness:.03,bevelSize:.025,bevelSegments:3});h.scale(s,s,s),h.translate(0,0,-.02*s),t.add(new P(h,n));const p=new P(new Nt(.024*s,.035*s,1.65*s,10),i);p.scale.set(1.2,1,2.1),p.position.y=1.05*s;const g=new P(new ge(.12*s,1),i);return g.scale.set(.85,1.35,.6),g.position.y=.08*s,t.add(r,o,p,g),t}function hs(s=1){const t=new Ft,e=new Ot({color:3462041,emissive:1483594,emissiveIntensity:.65,roughness:.28,side:de}),n=new Ot({color:15531211,emissive:8843180,emissiveIntensity:1.05,side:de}),i=new Ge;i.moveTo(0,0),i.bezierCurveTo(.22,.18,.24,.56,0,.82),i.bezierCurveTo(-.24,.56,-.22,.18,0,0);const r=new Ze(i,{depth:.02,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:2});r.scale(s,s,s);const o=new P(new fe(.22*s,16,14),n);o.position.y=.22*s,t.add(o);for(let a=0;a<2;a++){const c=a===0?6:9;for(let l=0;l<c;l++){const h=l/c*Math.PI*2+a*.35,p=new P(r,a===0?n:e);p.position.set(Math.cos(h)*(.16+a*.14)*s,.08*s,Math.sin(h)*(.16+a*.14)*s),p.rotation.y=-h+Math.PI/2,p.rotation.x=.45+a*.46,t.add(p)}}return t}function tl(s=8843180){const t=new Ft,e=new ce({color:s,side:de,transparent:!0,opacity:.92,blending:oe}),n=new Ge;n.moveTo(0,0),n.bezierCurveTo(.14,.22,.34,.18,.24,.02),n.bezierCurveTo(.3,-.14,.12,-.2,0,0);const i=new Er(n),r=new P(i,e),o=new P(i,e);return o.rotation.y=Math.PI,t.add(r,o),t.userData.leftW=r,t.userData.rightW=o,t}function Eg(s=1){const t=new Ft,e=new xn({color:3718648,emissive:165063,emissiveIntensity:1.15,roughness:.08,clearcoat:1,transparent:!0,opacity:.9}),n=new Ot({color:15780201,emissive:11830821,emissiveIntensity:.4,metalness:.9,roughness:.2}),i=new P(new Nt(.045*s,.055*s,2.2*s,14),e),r=new P(new se(.42*s,.06*s,12,24,Math.PI),n);r.rotation.z=Math.PI,r.position.y=1.35*s;const o=new P(new ge(.14*s,1),e);return o.scale.set(.8,4.2,.5),o.position.y=1.82*s,[-1,1].forEach(a=>{const c=[new A(0,1.32*s,0),new A(a*.38*s,1.48*s,0),new A(a*.44*s,1.98*s,0)];t.add(new P(Ie(c,.075*s,.01*s,14,8),e))}),t.add(i,r,o),t}function yo(s=1,t=16,e=null){const n=new Ft,i=e||new xn({color:3718648,emissive:165063,emissiveIntensity:1.1,roughness:.1,clearcoat:1,transparent:!0,opacity:.88}),r=new ce({color:14742270,transparent:!0,opacity:.92,blending:oe}),o=[];for(let l=0;l<=t;l++){const h=l/t;o.push(new A(Math.sin(h*Math.PI*3)*.52*s,Math.cos(h*Math.PI*2.2)*.36*s,-h*5.2*s))}n.add(new P(Ie(o,.32*s,.03*s,36,12),i));for(let l=1;l<t-2;l+=2){const h=[o[l].clone(),o[l].clone().add(new A(0,.45*s,-.25*s)),o[l].clone().add(new A(0,.58*s,-.68*s))];n.add(new P(Ie(h,.08*s,.01*s,10,6),r))}const a=new Ft;a.position.copy(o[0]);const c=new P(new fe(.36*s,18,14),i);return c.scale.set(.88,.78,1.68),c.position.z=.35*s,a.add(c),[-1,1].forEach(l=>{const h=[new A(l*.18*s,.22*s,.05*s),new A(l*.36*s,.52*s,-.32*s),new A(l*.28*s,.72*s,-.82*s)];a.add(new P(Ie(h,.065*s,.01*s,12,7),r));const p=[new A(l*.24*s,-.02*s,.62*s),new A(l*.58*s,-.14*s,.32*s),new A(l*.82*s,.12*s,-.25*s)];a.add(new P(Ie(p,.024*s,.006*s,12,6),r));const g=new P(new fe(.085*s,10,10),new ce({color:16777215}));g.position.set(l*.24*s,.1*s,.42*s),a.add(g)}),n.add(a),n}function Cg(s=1){const t=new Ft,e=new Ot({color:16738842,emissive:16726784,emissiveIntensity:1.5,roughness:.2}),n=new ce({color:16774064}),i=new P(new Nt(.026*s,.026*s,1.55*s,10),e),r=new P(new ge(.11*s,1),n);return r.scale.set(.85,2.3,.5),r.position.y=.92*s,t.add(i,r),t}function Ag(s=1,t=null){const e=new Ft,n=new Ot({color:16758531,emissive:16738816,emissiveIntensity:1.45,roughness:.2}),i=t||new Ot({color:16729370,emissive:14229248,emissiveIntensity:1.35,roughness:.22,side:de}),r=new ce({color:16774592}),o=[new A(0,-.05*s,-.95*s),new A(0,.08*s,.15*s),new A(0,.28*s,1.05*s)];e.add(new P(Ie(o,.34*s,.18*s,18,12),n));const a=new P(new fe(.24*s,16,14),r);a.position.set(0,.3*s,1.12*s);const c=new P(new Ve(.09*s,.42*s,8),n);c.rotation.x=Math.PI/2+.15,c.position.set(0,.24*s,1.44*s),e.add(a,c);const l=new Ge;l.moveTo(0,0),l.bezierCurveTo(.24,.35,.18,1.15,0,1.65),l.bezierCurveTo(-.18,1.15,-.14,.35,0,0);const h=new Er(l,12);h.scale(s,s,s);const p=d=>{const _=new Ft;_.position.set(d*.24*s,.15*s,.25*s);for(let m=0;m<6;m++){const f=new P(h,m%2===0?n:i);f.scale.set(.8+m*.12,.85+m*.22,1),f.rotation.z=-d*(Math.PI/2-.14+m*.05),f.rotation.y=-d*(.15+m*.11),f.position.set(d*(.28+m*.24)*s,.06*s,(.3-m*.24)*s),_.add(f)}return _},g=p(-1),u=p(1);e.add(g,u),e.userData.leftWing=g,e.userData.rightWing=u;for(let d=-1;d<=1;d++){const _=[new A(d*.14*s,0,-.85*s),new A(d*.52*s,.28*s,-2*s),new A(d*.24*s,-.22*s,-3.3*s),new A(d*.62*s,.18*s,-4.6*s)];e.add(new P(Ie(_,(d===0?.15:.1)*s,.015*s,22,8),d===0?r:i))}return e}function Rg(s=1){const t=new Ft,e=new Ot({color:9724472,emissive:6042642,emissiveIntensity:.4,roughness:.72}),n=new Ot({color:15117374,emissive:10052885,emissiveIntensity:.62,metalness:.88,roughness:.25}),i=new P(new Nt(.42*s,.56*s,1.35*s,14),e);i.position.y=.68*s;const r=new P(new se(.49*s,.095*s,10,20),n);r.rotation.x=Math.PI/2,r.position.y=1.18*s;const o=new P(new fe(.62*s,16,14),e);o.scale.set(1.05,.92,.55),o.position.y=1.72*s;const a=new P(new ge(.26*s,1),n);a.scale.set(1,1.25,.38),a.position.set(0,1.72*s,.34*s),t.add(i,r,o,a);for(let l=0;l<4;l++){const h=(-.42+l*.28)*s,p=[new A(h,2.08*s,.02*s),new A(h,2.55*s,.16*s),new A(h,2.86*s,.48*s)];t.add(new P(Ie(p,.135*s,.085*s,12,8),l%2===0?e:n))}const c=[new A(.54*s,1.68*s,.14*s),new A(.76*s,2.04*s,.32*s),new A(.64*s,2.28*s,.56*s)];return t.add(new P(Ie(c,.145*s,.09*s,10,8),e)),t}function Pg(s=1){const t=new Ft,e=new Ot({color:9724472,emissive:7028502,emissiveIntensity:.45,roughness:.64}),n=new Ot({color:15117630,emissive:11893274,emissiveIntensity:.72,metalness:.9,roughness:.22}),i=new xn({color:16765286,emissive:16096779,emissiveIntensity:1.6,roughness:.1,clearcoat:1}),r=new P(new Nt(.18*s,.24*s,6.2*s,16),n);r.position.y=3.1*s;const o=new P(new se(.32*s,.09*s,10,20),n);o.position.y=-.1*s;const a=[new Y(.02,-1.9*s),new Y(.95*s,-1.9*s),new Y(1.22*s,-1.55*s),new Y(1.22*s,1.55*s),new Y(.95*s,1.9*s),new Y(.02,1.9*s)],c=new P(new vn(a,8),e);c.rotation.z=Math.PI/2,c.position.y=6.2*s;const l=new P(new Nt(1.3*s,1.3*s,1.15*s,8),n);return l.rotation.z=Math.PI/2,l.position.y=6.2*s,[-1,1].forEach(h=>{const p=new P(new ge(.62*s,1),i);p.scale.set(1,1.25,.42),p.position.set(0,6.2*s,h*1.32*s),t.add(p)}),t.add(r,o,c,l),t}function l_({scene:s,vfxEffects:t,element:e,skillIdx:n,playerPos:i,playerFacing:r}){const o=ql(),a=new A(Math.sin(r),0,Math.cos(r)),c=new A(a.z,0,-a.x),l=i.clone().add(new A(0,1.35,0)),h=(u,d,_)=>{s.add(u),t.push({mesh:u,age:0,maxAge:d,update:_})},p=(u,d,_,m,f=.08)=>{const M=new P(new Me(_*2,_*2),new ce({map:o.runes[d]||o.runes.kim,transparent:!0,opacity:.92,blending:oe,depthWrite:!1}));M.rotation.x=-Math.PI/2,M.position.set(u.x,u.y+f,u.z),h(M,m,(x,v,S)=>{const y=v/S,C=y<.15?.35+y/.15*.65:1+y*.2;M.scale.setScalar(C),M.rotation.z+=x*.9,M.material.opacity=Math.max(0,.92*(1-Math.max(0,(y-.55)/.45)))})},g=e.id;if(g==="kim"){if(n===0){const u=new Ft,d=mr(16106818,16777215),_=jc(1.95,Math.PI*.92,.95,36);[-.72,.72].forEach(f=>{const M=new P(_,d);M.rotation.z=f,u.add(M)});const m=new Ae(new Ce({map:o.starFlares.kim,transparent:!0,blending:oe,depthWrite:!1}));m.scale.set(2.8,2.8,1),m.position.set(0,0,1.85),u.add(m);for(let f=0;f<8;f++){const M=new Ae(new Ce({map:o.glowTex,transparent:!0,blending:oe,depthWrite:!1}));M.scale.set(.62,.62,1),M.position.set((f%4-1.5)*.75,(f%2-.5)*.95,.6-f*.25),u.add(M)}u.position.copy(l).addScaledVector(a,.8),u.rotation.y=r,h(u,.62,(f,M,x)=>{d.uniforms.uTime.value=M,d.uniforms.uOpacity.value=Math.max(0,1-Math.max(0,(M/x-.52)/.48)),u.position.addScaledVector(a,18*f),u.scale.setScalar(1+M/x*.6)})}else if(n===1){const u=new Ft;u.position.copy(i),u.rotation.y=r;const d=mr(16106818,16775372),_=[new A(0,1.2,.2),new A(-.35,1.32,3.6),new A(.35,1.25,7.2),new A(0,1.35,10.6)];u.add(new P(Ie(_,.08,.34,28,8),d));const m=jc(1.75,Math.PI*.82,.72,28);for(let f=0;f<3;f++){const M=2.2+f*3.1,x=new Ft;x.position.set(f%2===0?-.45:.45,1.35,M);const v=cr(.95);v.position.set(.35,-.1,.2),v.rotation.set(1.12,0,f%2===0?-.85:.85);const S=new P(m,d);S.rotation.set(.2,0,f%2===0?.58:-.58);const y=new Ae(new Ce({map:o.starFlares.kim,transparent:!0,blending:oe,depthWrite:!1}));y.scale.set(2.3,2.3,1),x.add(v,S,y),u.add(x)}h(u,1.15,(f,M,x)=>{d.uniforms.uTime.value=M,d.uniforms.uOpacity.value=Math.max(0,1-M/x),u.scale.set(1,1,Math.min(1,M*5.2+.15))})}else if(n===2){const u=l.clone().addScaledVector(a,-.55);for(let d=0;d<6;d++){const _=(d-2.5)*.34,m=(d-2.5)*.62,f=1.25-Math.abs(d-2.5)*.24,M=cr(.82),x=new Ae(new Ce({map:o.glowTex,transparent:!0,blending:oe,opacity:.7,depthWrite:!1}));x.scale.set(.85,.85,1),M.add(x);const v=u.clone().addScaledVector(c,m);v.y=i.y+f+.8,M.position.copy(v),M.lookAt(v.clone().addScaledVector(a,12)),M.rotateX(Math.PI/2);const S=.42+d*.11;h(M,1.55,(y,C,I)=>{if(C<S)M.position.y=v.y+Math.sin(C*8+d)*.1,M.rotation.z=_*.35;else{const E=a.clone().addScaledVector(c,-_*.12).normalize();M.position.addScaledVector(E,26*y),M.rotateY(y*10),C>I-.28&&M.scale.setScalar(Math.max(.01,(I-C)/.28))}})}}else if(n===3){const u=new Ft;u.position.copy(i).addScaledVector(a,1.4),u.rotation.y=r;const d=cr(3.3);d.position.set(0,2.2,0),d.rotation.x=-.95,u.add(d);const _=new Ft,m=new P(new Me(3.8,12.6),new ce({map:o.goldFissureTex,transparent:!0,blending:oe,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.set(0,.08,6.2),_.add(m);const f=new xn({color:16106818,emissive:14261030,emissiveIntensity:1.05,metalness:.82,roughness:.18,clearcoat:1});for(let x=0;x<8;x++){const v=new P(Mo(.46,2.2+x%3*.75,x+1),f);v.position.set(x%2===0?-.95:.95,0,1.8+x*1.25),v.rotation.z=x%2===0?.28:-.28,_.add(v)}const M=new Ae(new Ce({map:o.starFlares.kim,transparent:!0,blending:oe,depthWrite:!1}));M.scale.set(4.5,4.5,1),M.position.set(0,1.4,5.2),_.add(M),_.scale.set(1,.01,.01),u.add(_),h(u,1.85,(x,v,S)=>{const y=Math.min(1,v/.36),C=1-Math.pow(1-y,3);if(d.rotation.x=-.95+C*2.48,v>=.3){const I=Math.min(1,(v-.3)/.26);_.scale.set(1,I,I)}v>S-.4&&u.scale.setScalar(Math.max(.01,(S-v)/.4))})}else{const u=i.clone().addScaledVector(a,5.5);p(u,"kim",8.5,2.4);const d=new P(new Me(11.5,11.5),new ce({map:o.runes.kim,transparent:!0,opacity:.92,blending:oe,side:de,depthWrite:!1}));d.rotation.x=Math.PI/2,d.position.set(u.x,u.y+11.4,u.z),h(d,2.4,(x,v,S)=>{d.rotation.z+=x*1.8,d.material.opacity=Math.max(0,.92*(1-v/S))});const _=cr(4.2);_.rotation.x=Math.PI,_.position.set(u.x,u.y+18.5,u.z),h(_,2.6,(x,v,S)=>{const y=Math.min(1,v/.45);_.position.y=u.y+18.5-y*y*9.8,v>S-.45&&_.scale.setScalar(Math.max(.01,(S-v)/.45))});const m=new xn({color:3879718,emissive:15381256,emissiveIntensity:.72,metalness:.85,roughness:.2,clearcoat:1}),f=new Ft;f.position.copy(u);for(let x=0;x<12;x++){const v=x/12*Math.PI*2,S=x%2===0?4.8:7,y=new P(Mo(.75,4.2+x%3*1.4,x+11),m);y.position.set(Math.cos(v)*S,0,Math.sin(v)*S),y.rotation.z=-Math.cos(v)*.34,y.rotation.x=Math.sin(v)*.34,f.add(y)}const M=new Ae(new Ce({map:o.starFlares.kim,transparent:!0,blending:oe,depthWrite:!1}));M.scale.set(8.5,8.5,1),M.position.y=2.6,f.add(M),f.scale.setScalar(.01),h(f,2.5,(x,v,S)=>{if(v<.42)return;const y=Math.min(1,(v-.42)/.25),C=v>S-.45?Math.max(.01,(S-v)/.45):1;f.scale.setScalar(y*C)})}return}if(g==="moc"){const u=new Ot({color:1474620,emissive:1409085,emissiveIntensity:.58,roughness:.52});if(n===0){const d=i.clone().addScaledVector(a,7.2),_=new P(new fe(.32,16,14),new Ot({color:8843180,emissive:2278750,emissiveIntensity:1.5}));_.position.copy(l),h(_,.42,(f,M,x)=>{const v=Math.min(1,M/x);_.position.lerpVectors(l,d,v),_.position.y+=Math.sin(v*Math.PI)*3.1}),p(d,"moc",2.8,1.35);const m=new Ft;m.position.copy(d),m.add(hs(1.85));for(let f=0;f<4;f++){const M=f/4*Math.PI*2+.4,x=hs(1.05);x.position.set(Math.cos(M)*1.45,.02,Math.sin(M)*1.45),m.add(x)}for(let f=0;f<12;f++){const M=new Ae(new Ce({map:o.leafTex,transparent:!0,depthWrite:!1})),x=f/12*Math.PI*2;M.scale.set(.75,.75,1),M.position.set(Math.cos(x)*1.65,.8+f%3*.55,Math.sin(x)*1.65),m.add(M)}m.scale.setScalar(.01),h(m,1.35,(f,M,x)=>{if(M<.36)return;const v=Math.min(1,(M-.36)/.22),S=M>x-.3?Math.max(.01,(x-M)/.3):1;m.scale.setScalar(v*S),m.rotation.y+=f*.7})}else if(n===1){const d=new Ft;d.position.copy(i).addScaledVector(a,4.4),d.rotation.y=r;for(let _=0;_<7;_++){const m=(_-3)/3,f=m*3.8,M=-m*m*1.35,x=3.2-Math.abs(m)*.72,v=[new A(f-.55,0,M),new A(f-.2,x*.68,M+.22),new A(f+.18,x,M-.08),new A(f+.58,x*.45,M+.18),new A(f+.72,0,M)];d.add(new P(Ie(v,.18,.11,24,9),u));const S=new Ae(new Ce({map:o.leafClusterTex,transparent:!0,depthWrite:!1}));S.scale.set(2.2,2.2,1),S.position.set(f+.1,x*.78,M+.15),d.add(S);const y=hs(.68);y.position.set(f,x*.52,M+.32),y.rotation.x=Math.PI/2.2,d.add(y)}d.scale.set(1,.02,1),h(d,2.6,(_,m,f)=>{const M=m/f,x=M<.18?M/.18:M>.8?Math.max(.01,(1-M)/.2):1;d.scale.set(1,x,1)})}else if(n===2){p(i,"moc",3.9,3.6);const d=new Ft;d.position.copy(i);for(let x=0;x<6;x++){const v=x/6*Math.PI,S=[];for(let y=0;y<=16;y++){const C=y/16*Math.PI;S.push(new A(Math.cos(v)*Math.cos(C)*3.4,Math.sin(C)*4.2,Math.sin(v)*Math.cos(C)*3.4))}d.add(new P(new mn(new Dn(S),32,.095,10,!1),u))}const _=mr(2278750,14285213),m=new P(new fe(3.38,32,20,0,Math.PI*2,0,Math.PI*.5),_);d.add(m);const f=hs(1.45);f.position.y=4.15,d.add(f);const M=[];for(let x=0;x<10;x++){const v=tl(x%2===0?8843180:16707722),S=x/10*Math.PI*2;d.add(v),M.push({bf:v,a:S,r:1.4+x%3*.65,yOff:x%4*.85})}h(d,3.6,(x,v,S)=>{_.uniforms.uTime.value=v,_.uniforms.uOpacity.value=.35;const y=v/S,C=y<.16?y/.16:y>.82?Math.max(.01,(1-y)/.18):1;d.scale.setScalar(C),f.rotation.y+=x*1.4;for(const I of M){const E=I.a+v*1.6;I.bf.position.set(Math.cos(E)*I.r,.4+(v*1.3+I.yOff)%3.2,Math.sin(E)*I.r),I.bf.rotation.y=-E;const T=Math.sin(v*16+I.a)*.78;I.bf.userData.leftW.rotation.y=T,I.bf.userData.rightW.rotation.y=Math.PI-T}})}else if(n===3){const d=new Ft;d.position.copy(i),d.rotation.y=r;for(let _=0;_<6;_++){const m=(_-2.5)/2.5*1.18,f=[];for(let S=0;S<=14;S++){const y=.8+S*.92,C=Math.sin(S*.75+_*1.3)*.65;f.push(new A(Math.sin(m)*y+Math.cos(m)*C,.12+Math.abs(Math.sin(S*.65+_))*.68,Math.cos(m)*y-Math.sin(m)*C))}d.add(new P(Ie(f,.24,.08,32,9),u));const M=f[f.length-1],x=[];for(let S=0;S<=14;S++){const y=S/14,C=y*Math.PI*3.5,I=.68*(1-y*.68);x.push(new A(M.x+Math.cos(C)*I,y*3.5,M.z+Math.sin(C)*I))}d.add(new P(Ie(x,.14,.02,24,8),u));const v=hs(1);v.position.set(M.x,.08,M.z),d.add(v)}d.scale.setScalar(.05),h(d,2.3,(_,m,f)=>{const M=m/f,x=M<.26?M/.26:M>.78?Math.max(.01,(1-M)/.22):1;d.scale.setScalar(x)})}else{p(i,"moc",9,3.2);const d=new Ft;d.position.copy(i).addScaledVector(a,-1.8);const _=new Ot({color:7268279,emissive:1483594,emissiveIntensity:.88,roughness:.34,transparent:!0,opacity:.94}),m=[new A(0,0,0),new A(.45,4.2,.25),new A(-.3,8.6,-.15),new A(0,12.6,0)];d.add(new P(Ie(m,1.15,.42,26,14),_));for(let S=0;S<8;S++){const y=S/8*Math.PI*2,C=[new A(Math.cos(y)*.7,2.2,Math.sin(y)*.7),new A(Math.cos(y)*2.8,.75,Math.sin(y)*2.8),new A(Math.cos(y+.18)*5.4,.28,Math.sin(y+.18)*5.4),new A(Math.cos(y+.25)*7.2,.08,Math.sin(y+.25)*7.2)];d.add(new P(Ie(C,.38,.04,18,9),_))}const f=new ce({map:o.leafClusterTex,alphaTest:.25,side:de,transparent:!0,opacity:.96}),M=new Me(7.2,7.2);for(let S=0;S<22;S++){const y=S/22*Math.PI*2,C=1.4+S%4*1.6,I=new P(M,f);I.position.set(Math.cos(y)*C,11.4+S%3*1.3,Math.sin(y)*C),I.rotation.set((S%3-1)*.42,y,0),d.add(I)}const x=[];for(let S=0;S<18;S++){const y=tl(S%2===0?8843180:16638023);d.add(y),x.push({mesh:y,a:S/18*Math.PI*2,r:2.6+S%4*1.5,y:1.5+S%5*2})}const v=[];for(let S=0;S<18;S++){const y=new Ae(new Ce({map:o.leafTex,transparent:!0,depthWrite:!1}));y.scale.set(.68,.68,1),d.add(y),v.push({lf:y,a:S/18*Math.PI*2,r:1.8+S%4*1.7,phase:S*.6})}d.scale.setScalar(.05),h(d,3.2,(S,y,C)=>{const I=y/C,E=I<.22?I/.22:I>.78?Math.max(.01,(1-I)/.22):1;d.scale.setScalar(E),d.rotation.y+=S*.22;for(const T of x){const F=T.a+y*1.8;T.mesh.position.set(Math.cos(F)*(T.r+y*.8),T.y+Math.sin(y*4+T.a)*.55,Math.sin(F)*(T.r+y*.8));const K=Math.sin(y*18+T.a)*.82;T.mesh.userData.leftW.rotation.y=K,T.mesh.userData.rightW.rotation.y=Math.PI-K}for(const T of v){const F=11.2-(y*3.8+T.phase*2.4)%10.6;T.lf.position.set(Math.cos(T.a+y)*T.r,Math.max(.2,F),Math.sin(T.a+y)*T.r)}})}return}if(g==="thuy"){if(n===0)[-.65,.65,0].forEach((u,d)=>{const _=Eg(d===2?1.15:.85),m=[];for(let x=0;x<=16;x++){const v=x/16,S=v*Math.PI*4;m.push(new A(Math.cos(S)*.28,-.8+v*2.7,Math.sin(S)*.28))}_.add(new P(Ie(m,.015,.055,24,6),new ce({color:14742270,transparent:!0,opacity:.88,blending:oe})));const f=l.clone().addScaledVector(c,u);_.position.copy(f),_.lookAt(f.clone().add(a)),_.rotateX(Math.PI/2);const M=d*.09;h(_,.78,(x,v,S)=>{if(v<M){_.visible=!1;return}_.visible=!0,_.position.addScaledVector(a,23*x),_.rotateY(x*11),v>S-.18&&_.scale.setScalar(Math.max(.01,(S-v)/.18))})});else if(n===1){const u=ar(),d=new Ft,_=new P(Qc(4.8,2.8,2.6,22,16),u);_.position.set(0,.05,.6),d.add(_);for(let m=0;m<10;m++){const f=new Ae(new Ce({map:o.dropletTex,transparent:!0,opacity:.85,depthWrite:!1}));f.scale.set(1.15,1.15,1),f.position.set((m/9-.5)*4.4,2.35,1.35),d.add(f)}d.position.copy(i),d.rotation.y=r,h(d,.95,(m,f,M)=>{u.uniforms.uTime.value=f,u.uniforms.uOpacity.value=Math.max(0,1-f/M*.6),d.position.addScaledVector(a,13.5*m);const x=1+f*.45;d.scale.set(x,Math.max(.18,1-f/M*.38),x)})}else if(n===2){const u=ar(),d=new Ft;d.position.copy(i).add(new A(0,1.85,0)),d.rotation.y=r;const _=yo(1.08,18,u),m=yo(1.08,18,u);d.add(_,m);const f=[];for(let x=0;x<=24;x++){const v=x/24;f.push(new A(Math.cos(v*Math.PI*4)*1.25,Math.sin(v*Math.PI*4)*.9,v*5))}const M=new P(Ie(f,.02,.1,32,7),new ce({color:12248829,transparent:!0,opacity:.72,blending:oe}));d.add(M),h(d,1.35,(x,v,S)=>{u.uniforms.uTime.value=v;const y=v*12.5,C=v*6.5;_.position.set(Math.cos(C)*1.25,Math.sin(C)*.75,y+2.2),m.position.set(Math.cos(C+Math.PI)*1.25,Math.sin(C+Math.PI)*.75,y+2.2),M.position.z=Math.max(0,y-2.6),M.rotation.z=C*.6,v>S-.3&&d.scale.setScalar(Math.max(.01,(S-v)/.3))})}else if(n===3){p(i,"thuy",5.2,1.85);const u=ar(),d=new Ft;d.position.copy(i);const _=new P(new Nt(1.15,2.2,8.8,28,10,!0),u);_.position.y=4.4,d.add(_);for(let f=0;f<2;f++){const M=[];for(let x=0;x<=24;x++){const v=x/24,S=v*Math.PI*5+f*Math.PI,y=2.15-v*.85;M.push(new A(Math.cos(S)*y,v*8.8,Math.sin(S)*y))}d.add(new P(Ie(M,.2,.04,36,8),new ce({color:14742270,transparent:!0,opacity:.85,blending:oe})))}const m=new P(new Nt(4.8,2,2.8,28,4,!0),u);m.position.y=1.4,d.add(m),h(d,1.85,(f,M,x)=>{u.uniforms.uTime.value=M,d.rotation.y+=f*4.2;const v=M/x,S=v<.18?v/.18:v>.76?Math.max(.01,(1-v)/.24):1;d.scale.set(1+v*.28,S,1+v*.28)})}else{const u=ar(),d=new Ft;d.position.copy(i).addScaledVector(a,2.5),d.rotation.y=r;const _=new P(Qc(20.5,9.2,7.6,32,22),u);_.position.set(0,.1,.5),d.add(_);const m=yo(2.25,20,u);m.position.set(0,6.8,3.6),m.rotation.x=.32,d.add(m);for(let f=0;f<28;f++){const M=new Ae(new Ce({map:o.dropletTex,transparent:!0,opacity:.86,depthWrite:!1}));M.scale.set(f<14?2.4:2.8,f<14?2:2.6,1);const x=(f%14-6.5)*1.45;M.position.set(x,f<14?1.1:8.5,f<14?3.5:2.6),d.add(M)}d.scale.setScalar(.2),h(d,2.4,(f,M,x)=>{u.uniforms.uTime.value=M;const v=M/x,S=v<.2?v/.2:v>.8?Math.max(.01,(1-v)/.2):1;d.scale.setScalar(S),d.position.addScaledVector(a,7.2*f),m.position.y=6.8+Math.sin(M*5)*.65})}return}if(g==="hoa"){if(n===0){const u=Cg(1.35);u.position.copy(l),u.lookAt(l.clone().add(a)),u.rotateX(Math.PI/2),h(u,.62,d=>{u.position.addScaledVector(a,30*d),u.rotateY(d*18)});for(let d=0;d<6;d++){const _=new P(new Me(1.4+d*.25,1.4+d*.25),new ce({map:o.runes.hoa,transparent:!0,opacity:.92,blending:oe,side:de,depthWrite:!1}));_.position.copy(l).addScaledVector(a,1.5+d*1.45),_.lookAt(_.position.clone().add(a));const m=d*.04;_.visible=!1,h(_,.62,(f,M,x)=>{if(M<m)return;_.visible=!0;const v=(M-m)/(x-m);_.scale.setScalar(1+v*1.15),_.material.opacity=Math.max(0,.92*(1-v))})}}else if(n===1){const u=new Ot({color:3871244,emissive:16729344,emissiveIntensity:1.5,roughness:.4});[{side:-1.8,dist:3.4,det:.24},{side:0,dist:4.8,det:.36},{side:1.8,dist:3.4,det:.48}].forEach(_=>{const m=i.clone().addScaledVector(a,_.dist).addScaledVector(c,_.side),f=new P(new ai(.42,1),u);f.position.set(m.x,i.y+1.8,m.z);const M=or(1.2),x=new Ft;x.position.set(m.x,i.y+.05,m.z);const v=new P(new Nt(.65,1.65,5.4,20,8,!0),M);v.position.y=2.7;const S=new Ae(new Ce({map:o.firePuffTex,transparent:!0,blending:oe,depthWrite:!1}));S.scale.set(4.2,4.2,1),S.position.y=1.6,x.add(v,S),x.visible=!1,h(f,_.det+.06,(y,C)=>{const I=Math.min(1,C/_.det);f.position.y=i.y+.45+(1-I*I)*1.4,f.rotation.x+=y*8}),h(x,1.35,(y,C,I)=>{if(C<_.det)return;x.visible=!0;const E=(C-_.det)/(I-_.det);M.uniforms.uTime.value=C,M.uniforms.uOpacity.value=Math.max(0,1-E);const T=E<.2?E/.2:1+E*.3;x.scale.setScalar(T),S.material.opacity=Math.max(0,.9*(1-E))})})}else if(n===2){const u=or(1.3),d=new Ft;d.position.copy(l).addScaledVector(a,.8),d.rotation.y=r;const _=30,m=new P(new Nt(.26,.26,_,16),new ce({color:16775388}));m.rotation.x=Math.PI/2,m.position.z=_/2;const f=new P(new Nt(.95,1.15,_,22,12,!0),u);f.rotation.x=Math.PI/2,f.position.z=_/2,d.add(m,f);for(let M=0;M<2;M++){const x=[];for(let v=0;v<=32;v++){const S=v/32,y=S*Math.PI*8+M*Math.PI;x.push(new A(Math.cos(y)*1.05,Math.sin(y)*1.05,S*_))}d.add(new P(Ie(x,.14,.04,48,7),new ce({color:16758531,transparent:!0,opacity:.88,blending:oe})))}d.scale.set(.1,.1,.05),h(d,1.45,(M,x,v)=>{u.uniforms.uTime.value=x;const S=x/v,y=S<.15?S/.15:S>.78?Math.max(.01,(1-S)/.22):1;d.scale.set(y,y,Math.min(1,S*6.5)),d.rotation.z+=M*4.5})}else if(n===3){const u=or(1.1),d=Ag(1.85,u);d.position.copy(l).add(new A(0,1.1,0)),d.rotation.y=r,h(d,1.65,(_,m,f)=>{u.uniforms.uTime.value=m,d.position.addScaledVector(a,13.5*_),d.position.y=i.y+2.4+Math.sin(m*5.2)*.65;const M=Math.sin(m*13.5)*.62;d.userData.leftWing.rotation.z=M,d.userData.rightWing.rotation.z=-M,m>f-.32&&d.scale.setScalar(Math.max(.01,(f-m)/.32))});for(let _=0;_<7;_++){const m=i.clone().addScaledVector(a,2.2+_*2.5),f=new Ae(new Ce({map:o.firePuffTex,transparent:!0,blending:oe,depthWrite:!1}));f.scale.set(3.2,3.2,1),f.position.set(m.x,i.y+1.15,m.z);const M=_*.13;f.visible=!1,h(f,1.75,(x,v,S)=>{if(v<M)return;f.visible=!0;const y=(v-M)/(S-M);f.scale.setScalar(2.6+y*1.5),f.material.opacity=Math.max(0,.92*(1-y))})}}else{p(i,"hoa",9.2,2.7);const u=or(1.25),d=new Ft;d.position.copy(i);const _=new Ot({color:2692884,emissive:8002058,emissiveIntensity:.55,roughness:.85}),m=[{x:0,z:0,r:2.35,h:4,jetH:11.2}];for(let x=0;x<5;x++){const v=x/5*Math.PI*2;m.push({x:Math.cos(v)*6,z:Math.sin(v)*6,r:1.65,h:2.8,jetH:7.5})}m.forEach((x,v)=>{const S=new P(bg(x.r*.36,x.r,x.h,v+3),_);S.position.set(x.x,0,x.z);const y=new P(new Nt(x.r*.55,x.r*.34,x.jetH,16,8,!0),u);y.position.set(x.x,x.h*.8+x.jetH*.48,x.z),d.add(S,y)});const f=new Ot({color:16756224,emissive:16727296,emissiveIntensity:1.6}),M=[];for(let x=0;x<18;x++){const v=m[x%m.length],S=x/18*Math.PI*2,y=new P(new ai(.42,1),f);d.add(y),M.push({mesh:y,sx:v.x,sy:v.h,sz:v.z,tx:Math.cos(S)*(6.5+x%3*2.4),tz:Math.sin(S)*(6.5+x%3*2.4),peak:6.2+x%4*1.8,delay:x%6*.08})}d.scale.set(1,.05,1),h(d,2.7,(x,v,S)=>{u.uniforms.uTime.value=v;const y=v/S,C=y<.18?y/.18:y>.8?Math.max(.01,(1-y)/.2):1;d.scale.set(1,C,1);for(const I of M){const E=Math.max(0,Math.min(1,(v-I.delay)/1.25));I.mesh.position.set(I.sx+(I.tx-I.sx)*E,I.sy*(1-E)+Math.sin(E*Math.PI)*I.peak+.35,I.sz+(I.tz-I.sz)*E),I.mesh.rotation.x+=x*6}})}return}if(g==="tho"){const u=new Ot({color:9724472,emissive:6042642,emissiveIntensity:.4,roughness:.78}),d=new Ot({color:15117630,emissive:10710038,emissiveIntensity:.62,metalness:.88,roughness:.26});if(n===0){const _=new Ft;_.position.copy(i),_.rotation.y=r;const m=new P(new Me(4.2,13),new ce({map:o.earthFissureTex,transparent:!0,blending:oe,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.set(0,.08,6.8),_.add(m);const f=[];for(let x=0;x<10;x++){const v=x%2===0?-1:1,S=1.8+x*1.15,y=1.85+x%3*.72,C=new P(Mo(.62,y,x+7),x%3===0?d:u);C.position.set(v*(1+x%2*.28),-1.8,S),C.rotation.z=-v*.3,C.rotation.y=x*.8,_.add(C),f.push({mesh:C,targetY:0,delay:x*.045})}const M=new Ae(new Ce({map:o.starFlares.tho,transparent:!0,blending:oe,depthWrite:!1}));M.scale.set(4,4,1),M.position.set(0,1.2,4.2),_.add(M),h(_,1.35,(x,v,S)=>{const y=v/S;m.scale.y=Math.min(1,y*3.8);const C=y>.72?Math.max(.01,(1-y)/.28):1;for(const I of f){if(v<I.delay)continue;const E=Math.min(1,(v-I.delay)/.18);I.mesh.position.y=-1.4+E*(I.targetY+1.4)}_.scale.y=C})}else if(n===1){const _=i.clone().addScaledVector(a,5.2);p(_,"tho",5.2,1.75);const m=new Ft;m.position.copy(_);for(let M=0;M<10;M++){const x=M/10*Math.PI*2,v=new P(new ai(.68,1),u);v.scale.set(1.25,.72,.92),v.position.set(Math.cos(x)*3.2,.35,Math.sin(x)*3.2),m.add(v)}const f=[];for(let M=0;M<10;M++){const x=M/10*Math.PI*2+.3,v=new P(new ai(.45+M%3*.15,1),M%2===0?u:d);m.add(v),f.push({mesh:v,vx:Math.cos(x)*(4.5+M%3*1.4),vz:Math.sin(x)*(4.5+M%3*1.4),peak:4+M%3*1.5})}for(let M=0;M<8;M++){const x=M/8*Math.PI*2,v=new Ae(new Ce({map:o.sandPuffTex,transparent:!0,opacity:.78,depthWrite:!1}));v.scale.set(3.5,3.5,1),v.position.set(Math.cos(x)*2.5,1.3,Math.sin(x)*2.5),m.add(v)}h(m,1.75,(M,x,v)=>{const S=Math.min(1,x/1.15);for(const y of f)y.mesh.position.set(y.vx*S,.4+Math.sin(S*Math.PI)*y.peak,y.vz*S),y.mesh.rotation.x+=M*5;x>v-.38&&m.scale.setScalar(Math.max(.01,(v-x)/.38))})}else if(n===2){const _=new Ft;_.position.copy(i).addScaledVector(a,4.4),_.rotation.y=r;for(let m=0;m<5;m++){const f=(m-2)/2,M=f*3.6,x=-f*f*1.25,v=3.55-Math.abs(f)*.55,S=new Ft;S.position.set(M,0,x),S.rotation.y=-f*.34;const y=new P(new Nt(.95,1.18,v,6),u);y.scale.set(1,1,.52),y.position.y=v/2;const C=new P(new Nt(1.06,.98,.36,6),d);C.scale.set(1,1,.55),C.position.y=v+.1;const I=new P(new Me(1.25,1.25),new ce({map:o.runes.tho,transparent:!0,blending:oe,depthWrite:!1}));I.position.set(0,v*.55,.62),S.add(y,C,I),_.add(S)}_.scale.set(1,.02,1),h(_,3.2,(m,f,M)=>{const x=f/M,v=x<.16?x/.16:x>.84?Math.max(.01,(1-x)/.16):1;_.scale.set(1,v,1)})}else if(n===3){const _=i.clone().addScaledVector(a,7),m=Tg(),f=new Ft;f.position.copy(_);const M=new P(new Me(11.6,11.6),m);M.rotation.x=-Math.PI/2,M.position.y=.09,f.add(M);const x=[];for(let v=0;v<4;v++){const S=v/4*Math.PI*2+Math.PI/4,y=Rg(1.45);y.position.set(Math.cos(S)*4.2,-2.5,Math.sin(S)*4.2),y.lookAt(0,2.2,0),f.add(y),x.push({mesh:y,a:S})}h(f,2.2,(v,S,y)=>{m.uniforms.uTime.value=S;const C=S/y;m.uniforms.uOpacity.value=C>.78?Math.max(0,(1-C)/.22):1;const I=C<.25?C/.25:C>.78?Math.max(0,(1-C)/.22):1,E=C>.28?Math.min(1,(C-.28)/.35):0;for(const T of x){const F=4.2-E*1.65;T.mesh.position.set(Math.cos(T.a)*F,-2.2+I*2.35,Math.sin(T.a)*F)}})}else{const _=i.clone().addScaledVector(a,6.2);p(_,"tho",10.5,2.8);const m=new Ft;m.position.copy(_),m.rotation.y=r;const f=Pg(1.85);f.position.set(0,1.5,-5.8),f.rotation.x=-.35,m.add(f);const M=new Ft;for(let x=0;x<6;x++){const v=x/6*Math.PI*2,S=new P(new Me(2.6,10.5),new ce({map:o.earthFissureTex,transparent:!0,blending:oe,depthWrite:!1}));S.rotation.x=-Math.PI/2,S.rotation.z=-v,S.position.set(Math.sin(v)*5,.11,Math.cos(v)*5),M.add(S);const y=new P(new ai(.95,1),x%2===0?u:d);y.scale.set(1,2.5,.9),y.position.set(Math.sin(v)*7.2,1.6,Math.cos(v)*7.2),y.rotation.z=-Math.sin(v)*.35,y.rotation.x=Math.cos(v)*.35,M.add(y)}M.scale.setScalar(.01),m.add(M),h(m,2.8,(x,v,S)=>{const y=Math.min(1,v/.56),C=y*y*y;if(f.rotation.x=-.35+C*1.85,v>=.5){const I=Math.min(1,(v-.5)/.25);M.scale.setScalar(I)}v>S-.45&&m.scale.setScalar(Math.max(.01,(S-v)/.45))})}}}function h_({scene:s,vfxEffects:t,fromPos:e,toPos:n,colorHex:i=16106818,elemId:r="kim",duration:o=1.45,onImpact:a=null}){const c=ql(),l=new A().subVectors(n,e),h=Math.max(1.5,l.length()),p=new Ft;p.position.copy(e),p.lookAt(n);const g=mr(i,16777215),u=new P(new Nt(.16,.24,h,14),new ce({color:16777215}));u.rotation.x=Math.PI/2,u.position.z=h/2;const d=new P(new Nt(.55,.78,h,20,12,!0),g);d.rotation.x=Math.PI/2,d.position.z=h/2,p.add(u,d);for(let v=0;v<2;v++){const S=[];for(let C=0;C<=36;C++){const I=C/36,E=I*Math.PI*8+v*Math.PI,T=.72*Math.sin(I*Math.PI)+.24;S.push(new A(Math.cos(E)*T,Math.sin(E)*T,I*h))}const y=new P(Ie(S,.05,.14,42,7),new ce({color:i,transparent:!0,opacity:.92,blending:oe}));p.add(y)}const _=[];for(let v=0;v<6;v++){const S=new P(new Me(2.2+v*.35,2.2+v*.35),new ce({map:c.runes[r]||c.runes.kim,transparent:!0,opacity:.92,blending:oe,side:de,depthWrite:!1}));S.position.z=v/5*h,p.add(S),_.push({mesh:S,baseZ:S.position.z})}const m=new Ae(new Ce({map:c.starFlares[r]||c.starFlares.kim,transparent:!0,blending:oe,depthWrite:!1}));m.scale.set(3.2,3.2,1);const f=new Ae(new Ce({map:c.starFlares[r]||c.starFlares.kim,transparent:!0,blending:oe,depthWrite:!1}));f.scale.set(7.5,7.5,1),f.position.z=h,p.add(m,f);const M=[];for(let v=0;v<22;v++){const S=new Ae(new Ce({map:c.glowTex,color:i,transparent:!0,blending:oe,depthWrite:!1}));S.scale.set(.55,.55,1);const y=v/22*Math.PI*2,C=.6+v%4*.35;S.position.set(Math.cos(y)*C,Math.sin(y)*C,v/22*h),p.add(S),M.push({sp:S,a:y,rad:C,phase:v/22})}let x=!1;s.add(p),t.push({mesh:p,age:0,maxAge:o,update(v,S,y){const C=S/y;g.uniforms.uTime.value=S*2.2;const I=Math.min(1,C*4.5),E=C<.16?C/.16:C>.78?Math.max(.01,(1-C)/.22):1+Math.sin(S*28)*.12;p.scale.set(E,E,I),d.rotation.y+=v*7.5,_.forEach((T,F)=>{T.mesh.rotation.z+=v*(F%2===0?4.2:-4.2);const K=1+Math.sin(S*10+F)*.22;T.mesh.scale.setScalar(K)}),M.forEach(T=>{const F=(T.phase+S*1.8)%1,K=T.a+S*5;T.sp.position.set(Math.cos(K)*T.rad,Math.sin(K)*T.rad,F*h)}),f.scale.setScalar(I>=.98?6.5+Math.sin(S*24)*1.8:.01),!x&&C>=.72&&(x=!0,a==null||a())}})}export{Ve as $,oe as A,be as B,Xg as C,Wg as D,te as E,Kt as F,Ft as G,Ss as H,Ug as I,se as J,Lg as K,Sh as L,P as M,Yn as N,zl as O,an as P,Ig as Q,Hg as R,en as S,Vg as T,Tu as U,Y as V,di as W,ge as X,Ot as Y,ai as Z,Nt as _,Ut as a,mn as a0,Dn as a1,de as a2,Sr as a3,wr as a4,r_ as a5,kg as a6,Bu as a7,Ng as a8,We as a9,eh as aA,Zg as aB,Jg as aC,Fl as aD,Fg as aE,a_ as aF,Ge as aG,Er as aH,l_ as aI,h_ as aJ,pi as aK,c_ as aL,qg as aM,le as aa,Dg as ab,vg as ac,xg as ad,Qg as ae,t_ as af,dg as ag,Fe as ah,xn as ai,Bl as aj,ie as ak,Jc as al,Mg as am,$g as an,e_ as ao,n_ as ap,Le as aq,zg as ar,Ll as as,jg as at,o_ as au,Og as av,Ou as aw,Bg as ax,s_ as ay,wl as az,A as b,ce as c,ue as d,xe as e,wh as f,Th as g,bh as h,Ch as i,Ah as j,Eh as k,i_ as l,Pu as m,Yg as n,Rc as o,Kg as p,Gg as q,fe as r,Pa as s,ug as t,Me as u,Ae as v,Ce as w,hn as x,Fu as y,bl as z};
