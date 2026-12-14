(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const dg={kim:{id:"kim",name:"Hệ Kim",englishName:"Metal",title:"Kiếm Sĩ Vương Quốc Đá",defaultName:"Lâm Thạch",altDefaultName:"Bạch Kim Anh",primaryGender:"Nam",altGender:"Nữ",color:"#f5c542",colorHex:16106818,secondaryColor:"#fff1b8",accentDark:"#23201b",hairColor:"#e4e8f0",eyeColor:"#f0b429",skinTone:"#fce1cc",stoneColorName:"Vàng Kim",stoneName:"Kim Thạch Bảo Ngọc (Aurelia Stone)",stoneIndex:0,altLineupIndex:0,weaponType:"Kiếm Đá Sắc Bén",weaponClass:"sword",weaponSummary:"Thanh kiếm sắc bén mang sức mạnh của đá cổ và kim loại vàng, chém nát giáp Hắc Ám.",weapons:[{tier:1,name:"Bazan Sơn Kiếm",rarity:"Khởi đầu",desc:"Thanh kiếm rèn từ đá bazan vùng núi Vương Quốc Đá."},{tier:2,name:"Hoàng Kim Thạch Đao",rarity:"Tinh luyện",desc:"Lưỡi cong tinh gọn khảm mảnh tinh thể vàng sắc bén."},{tier:3,name:"Cự Thạch Đại Kiếm",rarity:"Sử thi",desc:"Đại kiếm hắc diện thạch viền vàng nặng ký và kiên cố."},{tier:4,name:"Đỉnh Đá Mẹ Phá Không Kiếm",rarity:"Truyền thuyết",desc:"Lưỡi đá phân mảnh liên kết bằng mạch kim quang lơ lửng."},{tier:5,name:"Kim Thạch Vương Thần Kiếm",rarity:"Thần Khí",desc:"Thần kiếm khảm trực tiếp Đá Hệ Kim Vàng, triệu hồi mưa đá kim."}],kingdom:{name:"Vương Quốc Đá — Stonework Kingdom",shortName:"Vương Quốc Đá",enName:"Stonework Kingdom",direction:"Phương Bắc",landmark:"Đỉnh Đá Mẹ (Motherstone Peak)",desc:"Stonework Kingdom tọa lạc giữa dãy núi đá hiểm trở, nơi cư dân mang năng lực điều khiển đá kiến tạo nên những pháo đài kỳ vĩ xung quanh Đỉnh Đá Mẹ bí ẩn."},fashionStyle:"Giáp phiến đá chạm khắc hình học, viền kim loại vàng bóng, áo cổ đứng đen-trắng sắc gọn.",primaryArt:"./assets/characters/01_he_kim_nam_kiem_si.jpg",turnaroundArt:"./assets/turnarounds/01_kim_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_01_kim.png",weaponSheet:"./assets/weapons/01_bo_5_kiem_he_kim.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/01_kiem_kim_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_01_kim.png",skillsSheetArt:"./assets/skills/skills_01_kim.png",stoneLore:"Viên đá Hệ Kim màu vàng kết tinh từ tinh hoa Đỉnh Đá Mẹ (Motherstone Peak), sở hữu các giác cắt sắc như lưỡi kiếm và khả năng ngưng tụ giáp đá vàng tức thì.",stats:{attack:92,defense:80,support:60,agility:84},skills:[{key:"1",type:"crossSlash",name:"Hoàng Kim Thập Tự Trảm",cooldown:.65,desc:"Vung Kiếm Đá chém 2 đường sáng chữ X vàng – hắc diện thạch xé gió lao tới."},{key:"2",type:"blinkDash",name:"Thuấn Bộ Kiếm Ảnh",cooldown:2.8,desc:"Lướt biến ảnh 10m về phía trước, để lại 3 tàn ảnh kiếm quang vàng chém cắt dọc đường."},{key:"3",type:"flyingSwords",name:"Thạch Kiếm Luân Hồi",cooldown:4.6,desc:"Triệu hồi 6 phi kiếm đá-vàng xếp cánh quạt sau lưng rồi phóng liên thanh xuyên phá phía trước."},{key:"Q",type:"colossalCleave",name:"Cự Thạch Trảm Thiên",cooldown:6.8,desc:"Ngưng tụ Cự Kiếm Đá 8m bổ thẳng từ trên cao xuống xé toạc khe kim quang dài 12m."},{key:"R",type:"motherstoneJudgment",name:"Đỉnh Đá Mẹ Phán Quyết",cooldown:11.5,desc:"Mở thiên ấn vàng giáng Thần Kiếm Đỉnh Đá Mẹ khổng lồ 16m kèm 12 trụ tinh thể bùng nổ."}]},moc:{id:"moc",name:"Hệ Mộc",englishName:"Wood / Nature",title:"Pháp Sư Vương Quốc Thiên Nhiên",defaultName:"Diệp Linh",altDefaultName:"Mộc Thanh Phong",primaryGender:"Nữ",altGender:"Nam",color:"#2ecc71",colorHex:3066993,secondaryColor:"#b9ffd6",accentDark:"#10261a",hairColor:"#9c6e44",eyeColor:"#22c55e",skinTone:"#fde5d2",stoneColorName:"Xanh Lá Ngọc",stoneName:"Lục Bảo Sinh Mệnh Thạch (Sylvan Gem)",stoneIndex:1,altLineupIndex:1,weaponType:"Trượng Phép Thiên Nhiên",weaponClass:"staff",weaponSummary:"Trượng phép thuật mang sức mạnh thiên nhiên chữa lành, thanh tẩy Hắc Ám và hỗ trợ đồng đội.",weapons:[{tier:1,name:"Chồi Non Khởi Nguyên Trượng",rarity:"Khởi đầu",desc:"Thân gỗ non quấn dây leo mang mầm sáng đầu tiên."},{tier:2,name:"Bạch Liên Thảo Nguyên Trượng",rarity:"Tinh luyện",desc:"Đỉnh hoa sen pha lê tỏa hào quang hồi phục nhẹ nhàng."},{tier:3,name:"Lồng Đèn Tinh Linh Rừng Sâu",rarity:"Sử thi",desc:"Cành cổ thụ treo đèn đom đóm soi sáng màn đêm."},{tier:4,name:"Cổ Rễ Ngọc Lục Bảo Trượng",rarity:"Truyền thuyết",desc:"Rễ cổ thụ ôm cầu năng lượng xanh cùng cánh lá xoay quanh."},{tier:5,name:"Thế Giới Thụ Thánh Trượng",rarity:"Thần Khí",desc:"Chế tác từ nhánh Cây Thế Giới, khảm Đá Hệ Mộc xanh lá thanh tẩy Hắc Ám."}],kingdom:{name:"Vương Quốc Thiên Nhiên — Naturalia Kingdom",shortName:"Vương Quốc Thiên Nhiên",enName:"Naturalia Kingdom",direction:"Phương Đông",landmark:"Cây Siêu Đại Thụ — The World Tree",desc:"Naturalia Kingdom trải dài qua thảo nguyên, đồng bằng và rừng rậm nguyên sinh dưới tán Cây Thế Giới (World Tree) vĩ đại — nơi con người hòa hợp tuyệt đối với thiên nhiên."},fashionStyle:"Lụa xếp tầng dáng lá và cánh hoa màu lục bảo – trắng kem, dây leo sống thêu chỉ vàng thanh thoát.",primaryArt:"./assets/characters/02_he_moc_nu_phap_su.jpg",turnaroundArt:"./assets/turnarounds/02_moc_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_02_moc.png",weaponSheet:"./assets/weapons/02_bo_5_truong_he_moc.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/02_truong_moc_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_02_moc.png",skillsSheetArt:"./assets/skills/skills_02_moc.png",stoneLore:"Viên đá Hệ Mộc màu xanh lá trong suốt như ngọc lục bảo, nuôi dưỡng dòng chảy sự sống bất tận từ Cây Thế Giới và xua tan ô uế của Ác Mộng.",stats:{attack:72,defense:74,support:98,agility:80},skills:[{key:"1",type:"bloomSeed",name:"Hạt Giống Nở Rộ",cooldown:.75,desc:"Phóng hạt sáng vòng cung chạm đất nở bung khóm hoa gai lục bảo tỏa phấn chữa lành."},{key:"2",type:"thornWall",name:"Tường Gai Trường Sinh",cooldown:3.4,desc:"Dựng hàng rào dây leo sống & hoa gai 3D rộng 8m uốn lượn chặn ngang trước mặt."},{key:"3",type:"healingSanctuary",name:"Suối Nguồn Thanh Tẩy",cooldown:5.5,desc:"Tạo Vòm Thánh Đường Hoa Sen cùng suối phấn hoa vàng-lục hồi phục và thanh tẩy Hắc Ám."},{key:"Q",type:"ancientRoots",name:"Cánh Đồng Rễ Cổ Thụ",cooldown:7,desc:"Phóng 6 nhánh rễ đại thụ 3D bò lan 14m, trồi tua dây leo xoắn trói chặt kẻ địch."},{key:"R",type:"worldTreeGenesis",name:"Cây Thế Giới Khởi Nguyên",cooldown:12,desc:"Dựng Cây Thế Giới cao 15m bộ rễ tỏa sáng rộng 14m rải mưa lá lục bảo và 18 linh điệp."}]},thuy:{id:"thuy",name:"Hệ Thủy",englishName:"Water / Ocean",title:"Chiến Binh Vương Quốc Đại Dương",defaultName:"Hải Lam",altDefaultName:"Thủy Minh Triều",primaryGender:"Nữ",altGender:"Nam",color:"#2998ff",colorHex:2726143,secondaryColor:"#b5e8ff",accentDark:"#0d1e33",hairColor:"#5ec8e8",eyeColor:"#1d8ff2",skinTone:"#fce4d6",stoneColorName:"Xanh Dương Sapphire",stoneName:"Thương Hải Huyền Châu (Abyssal Pearl)",stoneIndex:2,altLineupIndex:2,weaponType:"Đinh Ba Đại Dương",weaponClass:"trident",weaponSummary:"Đinh ba mang sức mạnh của nước thao túng đại dương, sông ngòi và tạo sóng thủy triều.",weapons:[{tier:1,name:"San Hô Ngọc Trai Kích",rarity:"Khởi đầu",desc:"Đinh ba thanh mảnh bọc san hô hồng và hạt ngọc biển."},{tier:2,name:"Lãng Triều Thanh Long Đinh Ba",rarity:"Tinh luyện",desc:"Lưỡi uốn hình ngọn sóng kết hợp cánh vây thép xanh."},{tier:3,name:"Vỏ Ốc Biển Sâu Đinh Ba",rarity:"Sử thi",desc:"Khảm vỏ ốc xà cừ phát sáng ánh biển sâu huyền bí."},{tier:4,name:"Thủy Môn Hoàng Gia Đinh Ba",rarity:"Truyền thuyết",desc:"Quấn quanh bởi dòng nước tinh khiết từ Cánh Cổng Đại Dương."},{tier:5,name:"Hải Vương Leviathan Thần Đinh Ba",rarity:"Thần Khí",desc:"Khảm Đá Hệ Thủy xanh dương, hiệu triệu đại dương và cơn sóng thần."}],kingdom:{name:"Vương Quốc Đại Dương — Oceana Kingdom",shortName:"Vương Quốc Đại Dương",enName:"Oceana Kingdom",direction:"Phương Tây",landmark:"Đảo Cánh Cổng (Gate Isle) & Hải Đô Biển Sâu",desc:"Oceana Kingdom ẩn mình dưới lòng đại dương bao la; du khách đặt chân lên Hòn Đảo Cánh Cổng (Gate Isle), ăn Trái Thần Kì để hô hấp và sinh hoạt tự do dưới đáy biển."},fashionStyle:"Giáp vảy ánh xà cừ xanh sapphire – trắng ngọc trai, dải lụa vây cá mềm mại điểm san hô biển.",primaryArt:"./assets/characters/03_he_thuy_nu_chien_binh.jpg",turnaroundArt:"./assets/turnarounds/03_thuy_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_03_thuy.png",weaponSheet:"./assets/weapons/03_bo_5_dinh_ba_he_thuy.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/03_dinh_ba_thuy_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_03_thuy.png",skillsSheetArt:"./assets/skills/skills_03_thuy.png",stoneLore:"Viên đá Hệ Thủy màu xanh dương giọt lệ chứa xoáy đại dương thu nhỏ bên trong, ban quyền năng điều khiển sông ngòi và đại dương vô tận.",stats:{attack:86,defense:78,support:84,agility:90},skills:[{key:"1",type:"tripleHydroLance",name:"Đinh Ba Liên Hoàn Thích",cooldown:.7,desc:"Phóng liên hoàn 3 mũi thương nước xoắn ốc nối tiếp tốc độ cao xuyên thẳng phía trước."},{key:"2",type:"tidalSurf",name:"Lướt Sóng Bạch Triều",cooldown:2.9,desc:"Cưỡi ngọn sóng đại dương 3D cuộn bọt trắng lướt trượt 11m về phía trước."},{key:"3",type:"twinWaterDragons",name:"Thủy Long Song Quyển",cooldown:5,desc:"Triệu hồi 2 con Rồng Nước 3D sapphire quấn xoắn ốc lao thẳng 16m càn quét địch."},{key:"Q",type:"geyserPlunge",name:"Thủy Trụ Phóng Không",cooldown:6.5,desc:"Bắn vòi rồng nước đẩy nhân vật bay vút lên cao 7m rồi lao xuống kích nổ sóng xoáy."},{key:"R",type:"leviathanTsunami",name:"Sóng Thần Leviathan",cooldown:11.5,desc:"Dựng Bức Tường Sóng Thần cao 9m rộng 20m cuộn trào cùng Thủy Long Leviathan chồm lên."}]},hoa:{id:"hoa",name:"Hệ Hỏa",englishName:"Fire / Flame",title:"Cung Thủ Vương Quốc Hỏa",defaultName:"Viêm Phong",altDefaultName:"Hồng Liệt Diễm",primaryGender:"Nam",altGender:"Nữ",color:"#ff4733",colorHex:16729907,secondaryColor:"#ffd280",accentDark:"#2b0e0b",hairColor:"#8c1d18",eyeColor:"#ff6a1a",skinTone:"#f8d8c0",stoneColorName:"Đỏ Hồng Ngọc",stoneName:"Thái Dương Viêm Tinh (Ignis Core)",stoneIndex:3,altLineupIndex:3,weaponType:"Cung Thần Ngọn Lửa",weaponClass:"bow",weaponSummary:"Cung thần mang sức mạnh của ngọn lửa vĩ đại, bắn ra những mũi tên mặt trời thiêu rụi bóng đêm.",weapons:[{tier:1,name:"Tro Tàn Thợ Săn Cung",rarity:"Khởi đầu",desc:"Cung gỗ cháy tôi lửa khắc hoa văn than hồng nhẹ."},{tier:2,name:"Hắc Diện Thạch Chiến Cung",rarity:"Tinh luyện",desc:"Cánh cung đá núi lửa sắc cạnh kéo dây lửa rực sáng."},{tier:3,name:"Dung Nham Địa Mạch Cung",rarity:"Sử thi",desc:"Thân cung nứt rãnh dung nham chảy cuộn nóng rực."},{tier:4,name:"Xích Phượng Hoàng Vũ Cung",rarity:"Truyền thuyết",desc:"Tạo hình đôi cánh phượng hoàng lửa rực rỡ uy nghi."},{tier:5,name:"Ngũ Hỏa Sơn Thái Dương Thần Cung",rarity:"Thần Khí",desc:"Khảm Đá Hệ Hỏa đỏ rực, giương dây lửa mặt trời thiêu đốt Hắc Ám."}],kingdom:{name:"Vương Quốc Hỏa — Ignis Caldera",shortName:"Vương Quốc Hỏa",enName:"Ignis Caldera",direction:"Phương Nam",landmark:"Ngũ Hỏa Sơn (Five Volcanoes Ring)",desc:"Ignis Caldera nằm dưới chân cụm năm ngọn núi lửa vây quanh một ngọn núi lửa trung tâm hùng vĩ; cư dân mang dòng máu điều khiển ngọn lửa bất khuất."},fashionStyle:"Giáp hắc diện thạch bất đối xứng màu đỏ thẫm – than đen – vàng nóng chảy, áo choàng viền tàn lửa.",primaryArt:"./assets/characters/04_he_hoa_nam_cung_thu.jpg",turnaroundArt:"./assets/turnarounds/04_hoa_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_04_hoa.png",weaponSheet:"./assets/weapons/04_bo_5_cung_he_hoa.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/04_cung_hoa_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_04_hoa.png",skillsSheetArt:"./assets/skills/skills_04_hoa.png",stoneLore:"Viên đá Hệ Hỏa màu đỏ núi lửa rạn mạch dung nham, lưu giữ trái tim ngọn lửa nguyên thủy từ trung tâm Ngũ Hỏa Sơn (Ignis Caldera).",stats:{attack:98,defense:68,support:62,agility:92},skills:[{key:"1",type:"solarSpiralShot",name:"Thái Dương Xuyên Tâm Tiễn",cooldown:.65,desc:"Bắn mũi tên lửa mặt trời xoáy tia nắng siêu thanh kèm các vòng sốc nhiệt giữa không trung."},{key:"2",type:"phoenixBackflip",name:"Phượng Vũ Hậu Nhảy",cooldown:3,desc:"Nhào lộn bật lùi 7m né đòn đồng thời rải 3 quả cầu dung nham nổ cháy rực phía trước."},{key:"3",type:"solarRailbeam",name:"Tia Nắng Xuyên Không",cooldown:5.2,desc:"Giương cung phóng chùm tia Phượng Hoàng mặt trời dài 32m quấn dải lửa kép xuyên phá."},{key:"Q",type:"phoenixSwoop",name:"Hỏa Phượng Hoàng Giáng Thế",cooldown:7,desc:"Triệu hồi Chim Phượng Hoàng Lửa 3D vỗ cánh khổng lồ bay sà 22m thiêu rụi mặt đất."},{key:"R",type:"fiveVolcanoes",name:"Ngũ Hỏa Sơn Phun Trào",cooldown:12,desc:"Dựng 5 ngọn núi lửa vây quanh 1 núi trung tâm bắn 18 quả bom dung nham parabol rực trời."}]},tho:{id:"tho",name:"Hệ Thổ",englishName:"Earth / Terra",title:"Đấu Sĩ Vương Quốc Thổ",defaultName:"Sơn Cương",altDefaultName:"Sa Mạc Lan",primaryGender:"Nam",altGender:"Nữ",color:"#c68346",colorHex:13009734,secondaryColor:"#f5d29d",accentDark:"#261a10",hairColor:"#3b2517",eyeColor:"#c47b2b",skinTone:"#d9a47a",stoneColorName:"Nâu Đất Hổ Phách",stoneName:"Đại Địa Mẫu Thạch (Terra Heart)",stoneIndex:4,altLineupIndex:4,weaponType:"Búa Chiến Đất Mẹ",weaponClass:"hammer",weaponSummary:"Cây búa mang sức mạnh của đất mẹ bền bỉ vững chắc, giáng chấn động nghiền nát thế lực tà ác.",weapons:[{tier:1,name:"Sa Thạch Du Mục Chùy",rarity:"Khởi đầu",desc:"Búa đá sa thạch buộc dây da bền chắc của người du mục."},{tier:2,name:"Ốc Đảo Thanh Đồng Chiến Búa",rarity:"Tinh luyện",desc:"Đầu búa đồng cổ khảm ngọc lam ốc đảo sắc nét."},{tier:3,name:"Hẻm Núi Cổ Văn Đại Búa",rarity:"Sử thi",desc:"Khối đá hẻm núi khắc cổ văn nứt sáng ánh địa chấn."},{tier:4,name:"Địa Chấn Hắc Thiết Búa",rarity:"Truyền thuyết",desc:"Lõi tinh thể nâu hổ phách rực sáng giữa khung sắt rèn."},{tier:5,name:"Đất Mẹ Thái Cổ Thần Chùy",rarity:"Thần Khí",desc:"Khảm Đá Hệ Thổ màu nâu, triệu hồi địa chấn và khiên đất mẹ bất hoại."}],kingdom:{name:"Vương Quốc Thổ — Terrasand Oasis",shortName:"Vương Quốc Thổ",enName:"Terrasand Oasis",direction:"Tây Nam",landmark:"Chuỗi Ốc Đảo Hoàng Kim (Golden Oases)",desc:"Terrasand Oasis trải dài giữa sa mạc mênh mông nhưng quây quần quanh các ốc đảo trù phú, nơi người dân chăn nuôi, giao thương nhộn nhịp và tôn thờ Đất Mẹ."},fashionStyle:"Trang phục du mục sa mạc nâu đất – vàng cát phối giáp đồng cổ và khăn thắt lưng xanh ngọc ốc đảo.",primaryArt:"./assets/characters/05_he_tho_nam_dau_si.jpg",turnaroundArt:"./assets/turnarounds/05_tho_turnaround.jpg",render3dCharArt:"./assets/renders_3d/characters/render3d_char_05_tho.png",weaponSheet:"./assets/weapons/05_bo_5_bua_he_tho.jpg",weaponMultiAngleArt:"./assets/weapons_multiangle/05_bua_tho_multiangle.jpg",render3dWeaponArt:"./assets/renders_3d/weapons/render3d_weapon_05_tho.png",skillsSheetArt:"./assets/skills/skills_05_tho.png",stoneLore:"Viên đá Hệ Thổ màu nâu vững chãi khắc phù văn địa mạch, kết nối nhịp đập bền bỉ bất khuất của Đất Mẹ vùng Terrasand Oasis.",stats:{attack:88,defense:98,support:76,agility:68},skills:[{key:"1",type:"fissureSmash",name:"Trọng Chùy Liệt Địa",cooldown:.85,desc:"Nện búa xé toạc vết nứt địa chấn phát sáng dài 13m cùng hai hàng răng đá sa thạch."},{key:"2",type:"meteorLeapSlam",name:"Nhảy Búa Thiên Thạch",cooldown:3.5,desc:"Bật nhảy vọt 9m lên cao rồi giáng búa tạo hố nứt địa chấn hất văng 10 tảng đá lớn."},{key:"3",type:"sandstoneBastion",name:"Thành Lũy Sa Thạch",cooldown:5.5,desc:"Dựng Bức Tường Pháo Đài Cự Thạch Đồng Cổ vòng cung rộng 9m khắc phù văn đất mẹ."},{key:"Q",type:"quicksandFists",name:"Vực Cát Lún Ốc Đảo",cooldown:7.2,desc:"Mở vực xoáy cát hổ phách rộng 10m phía trước triệu hồi 4 Bàn Tay Đá Khổng Lồ nghiền nát."},{key:"R",type:"titanHammerDrop",name:"Đất Mẹ Thái Cổ Cự Chùy",cooldown:12.5,desc:"Triệu hồi Thần Chùy Khổng Lồ 14m từ hư không bổ nát mặt đất tạo khe nứt vàng & mưa đá."}]}},fg=["kim","moc","thuy","hoa","tho"],pg=[{id:"serpent_lord",order:1,icon:"🐍",name:"Người – Rắn",title:"Xà Vương Ác Mộng (Nightmare Naga)",power:"Điều khiển ác mộng, bóng tối và linh lực rắn",colorName:"Tím",color:"#a855f7",targetElementId:"kim",targetKingdom:"Vương Quốc Đá — Stonework Kingdom",art:"./assets/villains/01_nguoi_ran.jpg",lore:"Hóa thân của Ác Mộng và Bóng Tối, quấn thân rắn khổng lồ gieo rắc ảo ảnh lên các pháo đài đá quanh Đỉnh Đá Mẹ (Motherstone Peak)."},{id:"bat_lord",order:2,icon:"🦇",name:"Người – Dơi",title:"Huyết Dực Ma Vương (Crimson Bat Sovereign)",power:"Điều khiển bóng đêm, ma lực và đôi cánh quỷ",colorName:"Đen – Đỏ",color:"#e11d48",targetElementId:"hoa",targetKingdom:"Vương Quốc Hỏa — Ignis Caldera",art:"./assets/villains/02_nguoi_doi.jpg",lore:"Chúa tể Bóng Đêm dang đôi cánh quỷ dưới trăng máu, triệu hồi ma lực nuốt chửng ánh lửa tại cụm Ngũ Hỏa Sơn (Ignis Caldera)."},{id:"scorpion_lord",order:3,icon:"🦂",name:"Người – Bọ Cạp",title:"Độc Hạt Tôn Giả (Venomous Scorpion Lord)",power:"Điều khiển độc tố và năng lượng độc",colorName:"Xanh lá đậm",color:"#22c55e",targetElementId:"moc",targetKingdom:"Vương Quốc Thiên Nhiên — Naturalia Kingdom",art:"./assets/villains/03_nguoi_bo_cap.jpg",lore:"Kẻ gieo rắc kịch độc xanh thẫm hòng đầu độc rễ Cây Thế Giới (The World Tree) và phá hủy sự hòa hợp tại Naturalia Kingdom."},{id:"cat_lady",order:4,icon:"🐈",name:"Nữ Nhân – Mèo",title:"Linh Miêu U Hồn (Phantom Cat Mistress)",power:"Điều khiển linh hồn, triệu hồi linh miêu",colorName:"Xám",color:"#94a3b8",targetElementId:"thuy",targetKingdom:"Vương Quốc Đại Dương — Oceana Kingdom",art:"./assets/villains/04_nu_nhan_meo.jpg",lore:"Nữ chủ nhân cõi linh hồn triệu hồi đàn linh miêu ma quái dưới ánh trăng bạc, phong tỏa sương mù quanh Đảo Cánh Cổng (Gate Isle)."},{id:"beast_empress",order:5,icon:"🐺",name:"Nữ Nhân – Yêu Thú",title:"Nữ Hoàng Yêu Thú (Feral Beast Empress)",power:"Điều khiển các yêu thú và linh thú",colorName:"Cam – Đen",color:"#f97316",targetElementId:"tho",targetKingdom:"Vương Quốc Thổ — Terrasand Oasis",art:"./assets/villains/05_nu_nhan_yeu_thu.jpg",lore:"Nữ vương hiệu triệu bầy sói hỏa ngục, hồ ly và báo đen công kích các tuyến thương đoàn và ốc đảo xanh của Terrasand Oasis."},{id:"supreme_overlord",order:6,icon:"👑",name:"Đại Phản Diện",title:"Chúa Tể Hắc Ám Tối Thượng (Abyssal Chimera Overlord)",power:"Kết hợp Bạch tuộc – Cá sấu – Sư tử",colorName:"Đen",color:"#7c3aed",targetElementId:"capital",targetKingdom:"Thánh Đô Nguyên Tố — Luminaria Sanctum",art:"./assets/villains/06_dai_phan_dien.jpg",lore:"Trùm cuối thống lĩnh toàn bộ Thế Lực Hắc Ám, mang quyền năng hợp nhất của Xúc Tu Bạch Tuộc Vực Thẳm, Quái Thú Cá Sấu Hắc Ám và Sư Tử Vương Bóng Đêm, khao khát cướp đoạt 5 Viên Đá Thần và lật đổ Ngai Vàng Ánh Sáng."}],mg={light:[{name:"Ánh Sáng (Light)",color:"#fff3c4",desc:"Chủ nhân Ngai Vàng tại Thánh Đô Nguyên Tố (Luminaria Sanctum) nhờ tài năng quản lý và giữ cân bằng muôn tộc."},{name:"Băng (Frost)",color:"#9be7ff",desc:"Hệ phụ phe Thiện mang quyền năng hàn băng tinh khiết bảo vệ biên cương."},{name:"Lôi (Volt)",color:"#c084fc",desc:"Hệ phụ phe Thiện tốc độ sấm sét, chuyên truy quét dị biến bóng tối."},{name:"Gió (Zephyr)",color:"#5eead4",desc:"Hệ phụ phe Thiện tự do linh hoạt, đưa tin giữa các vương quốc và Thánh Đô."}],dark:[{name:"Bóng Đêm (Shadow)",color:"#64748b",desc:"Ẩn mình trong màn tối, xâm nhập lặng lẽ gieo rắc nghi kỵ giữa các bộ tộc."},{name:"Hắc Ám (Abyss)",color:"#dc2626",desc:"Sức mạnh hủy diệt từ khe nứt vực sâu, khao khát nuốt chửng 5 Viên Đá Thần."},{name:"Ác Mộng (Nightmare)",color:"#a855f7",desc:"Thao túng tâm trí và ảo ảnh khiến chiến binh lạc lối trong nỗi sợ hãi."}]},gg=[{id:"chaos",duration:10,chapter:"HỒI I • THỜI NGUYÊN THỦY",title:"Đại Phản Diện & Ngũ Tướng Hắc Ám Trỗi Dậy",subtitle:"Từ thuở nguyên thủy, Đại Phản Diện mang sức mạnh Bạch Tuộc – Cá Sấu – Sư Tử cùng 5 Tướng Hắc Ám (Người Rắn, Người Dơi, Người Bọ Cạp, Nữ Nhân Mèo, Nữ Nhân Yêu Thú) đã nhấn chìm thế gian trong ác mộng và bóng đêm."},{id:"stones",duration:9,chapter:"HỒI II • NGŨ HÀNH BẢO THẠCH",title:"Năm Viên Đá Thần Giáng Lâm Hội Tụ",subtitle:"Giữa tuyệt vọng vô tận, 5 Viên Đá Thần Ngũ Hành — Kim vàng, Mộc xanh lá, Thủy xanh dương, Hỏa đỏ và Thổ nâu — bừng sáng giáng xuống, lập nên pháp trận nguyên sơ."},{id:"clash",duration:8.5,chapter:"HỒI III • ĐẠI CHIẾN ĐẨY LÙI HẮC ÁM",title:"Ngũ Hành Hợp Sức Xé Toạc Màn Đêm",subtitle:"Năm luồng năng lượng tối thượng từ 5 Viên Đá Thần hợp nhất thành luồng sáng thiên hà, đánh vỡ lõi Nhật Thực Hắc Ám và đẩy lùi Bóng Đêm xuống khe nứt vực sâu!"},{id:"scatter",duration:13.5,chapter:"HỒI IV • KHAI SINH NGŨ ĐẠI VƯƠNG QUỐC",title:"Năm Viên Đá Bay Về Năm Miền Đất",subtitle:"Hoàn tất sứ mệnh, 5 Viên Đá tỏa bay về 5 phương trời, hóa thành Stonework Kingdom (Đá), Naturalia Kingdom (Thiên Nhiên), Oceana Kingdom (Đại Dương), Ignis Caldera (Hỏa) và Terrasand Oasis (Thổ)."},{id:"capital",duration:9.5,chapter:"HỒI V • THÁNH ĐÔ NGUYÊN TỐ — LUMINARIA SANCTUM",title:"Ngai Vàng Hoàng Kim Của Tộc Ánh Sáng",subtitle:"Tại tâm điểm giao thoa, Thánh Đô Nguyên Tố (Luminaria Sanctum) vươn lên huy hoàng. Tộc Ánh Sáng nắm giữ Ngai Vàng bằng tài năng quản lý anh minh, cùng Băng – Lôi – Gió che chở muôn tộc."},{id:"awakening",duration:7,chapter:"HỒI VI • ĐỊNH MỆNH THỨC TỈNH",title:"Vết Nứt Hắc Ám Trở Lại — Chọn Nguyên Tố Của Bạn",subtitle:"Hàng nghìn năm trôi qua, Hắc Ám lại rục rịch nơi chân trời. Năm Viên Đá Thần cộng hưởng gọi tên vị anh hùng bước vào Thánh Đô Nguyên Tố để bắt đầu cuộc phiêu lưu!"}],_g=[{id:"light_herald",name:"Đại Sứ Quang Minh — Seraphiel",role:"Tộc Ánh Sáng • Điện Ngai Vàng Luminaria Sanctum",color:16773314,accent:15120460,hairColor:"#fff5d6",eyeColor:"#f5b82e",pos:{x:0,z:-24},questTrigger:"talk_herald",getDialogue:s=>[`Chào mừng ${s.name}, Người Được Chọn của ${s.element.name}! Hãy nhìn quanh Thánh Đô Nguyên Tố (Luminaria Sanctum) — qua 4 cây cầu đá bắc ngang Kênh Đào Hoàng Gia là các đại lộ thương mại, hội quán và khu dân cư của hàng vạn cư dân từ khắp 5 Vương Quốc.`,"Tộc Ánh Sáng chúng ta nắm giữ Ngai Vàng trên Hoàng Thành phía Bắc không phải bằng vũ lực, mà bằng tài năng quản lý giao thương, thuế khóa và giữ hòa bình giữa Stonework, Naturalia, Oceana, Ignis Caldera và Terrasand Oasis.",`Gần đây trinh sát hệ Gió và Lôi báo về dị biến Hắc Ám! Hãy kiểm tra Đài 5 Viên Đá ở trung tâm, dạo qua các khu chợ giao thương rồi đánh thức Cổng hướng về ${s.element.kingdom.name}!`]},{id:"east_guild_master",name:"Hội Trưởng Thương Hội — Aurelius",role:"Đại Lộ Thương Mại Đông • Sở Giao Dịch Ngũ Tộc",color:16106818,accent:8002596,hairColor:"#d4c3a3",eyeColor:"#eab308",pos:{x:70,z:0},getDialogue:()=>["Chào mừng đến Đại Lộ Thương Mại Đông! Mọi ngày có hàng trăm thuyền hàng cập Kênh Đào Hoàng Gia mang thảo mộc từ Naturalia Kingdom, ngọc trai từ Oceana Kingdom và gia vị từ Terrasand Oasis đổ về đây.","Đi thẳng hết đại lộ về phía Đông là Cổng Naturalia Kingdom (Vương Quốc Thiên Nhiên). Cứ thoải mái dạo quanh các cửa hiệu và gian hàng nhé!"]},{id:"west_smith_master",name:"Đại Sư Rèn Thạch Hỏa — Borin",role:"Phố Cổ Giao Thương Tây • Xưởng Rèn Stonework & Ignis",color:14248743,accent:3025445,hairColor:"#c9ccd4",eyeColor:"#f97316",pos:{x:-70,z:0},getDialogue:()=>["Phố Tây là nơi thợ đá của Stonework Kingdom hợp tác cùng thợ luyện lửa từ Ignis Caldera rèn ra những thanh Kiếm Đá, Đinh Ba và Búa Chiến tốt nhất thế gian!","Đi tiếp về cuối đại lộ phía Tây là Cổng dẫn thẳng tới Stonework Kingdom và Đỉnh Đá Mẹ (Motherstone Peak)."]},{id:"south_caravan_chief",name:"Thủ Lĩnh Thương Đoàn — Tariq",role:"Khu Dân Cư & Cổng Nam • Terrasand Oasis",color:13009734,accent:889992,hairColor:"#3f2818",eyeColor:"#d97706",pos:{x:0,z:72},getDialogue:()=>["Cổng Nam này là cửa ngõ đón hàng chục đoàn lữ hành mỗi ngày từ Terrasand Oasis (Vương Quốc Thổ) tiến vào Thánh Đô Nguyên Tố!","Quanh các ốc đảo sa mạc quê tôi, người dân chăn nuôi và dệt lụa giao thương tấp nập. Đi thêm vài bước về phía Nam là Cổng Terrasand Oasis với hàng cọ xanh mát."]},{id:"ocean_envoy",name:"Sứ Giả San Hô — Nerina",role:"Khu Bến Nước Đông Bắc • Oceana Kingdom (Hệ Thủy)",color:3718648,accent:1461859,hairColor:"#67e8f9",eyeColor:"#0284c7",pos:{x:24,z:-14},getDialogue:()=>["Muốn đến Oceana Kingdom (Vương Quốc Đại Dương), trước tiên bạn đi qua Cổng Thủy ngay cạnh đây để tới Đảo Cánh Cổng (Gate Isle) nằm giữa đại dương bao la.","Trên đảo có mọc loại Trái Thần Kì — chỉ cần ăn vào là bạn có thể hô hấp, bơi lội và sinh hoạt tự do dưới đáy biển sâu cùng người thủy tộc!"]},{id:"wind_scout",name:"Trinh Sát Phong Vệ — Kael",role:"Hệ Phụ Gió • Băng • Lôi (Phe Thiện)",color:3003583,accent:1265226,hairColor:"#5eead4",eyeColor:"#14b8a6",pos:{x:-24,z:14},getDialogue:()=>["Nhấn giữ Shift để chạy nhanh hoặc nhấn F bật Lướt Nhanh Nguyên Tố để băng qua toàn bộ đô thị rộng lớn và 5 Vương Quốc nhé!","Các chiến binh hệ phụ Băng, Lôi và Gió chúng tôi luôn tuần tra dọc tường thành để bảo vệ Thánh Đô khỏi Bóng Đêm và Ác Mộng."]}],vg={kim:[{id:"kim_elder",name:"Trưởng Lão Đá Cổ — Kaelen",role:"Tộc Đá • Đỉnh Đá Mẹ (Stonework Kingdom)",color:15120460,accent:2893858,hairColor:"#e5e7eb",eyeColor:"#f5b82e",pos:{x:0,z:-48},getDialogue:s=>[`Chào mừng ${s.name} tới Vương Quốc Đá (Stonework Kingdom)! Ngọn núi sừng sững phía trước chính là Đỉnh Đá Mẹ (Motherstone Peak) — nơi Viên Đá Hệ Kim màu vàng hạ xuống từ thời nguyên thủy.`,"Người dân Tộc Đá chúng tôi có thể điều khiển đá tự nhiên để dựng thành lũy, cầu đá và nhà tầng chỉ trong nháy mắt. Nhưng gần đây 🐍 Người – Rắn đang gieo ác mộng quanh các mỏ quặng phía Tây!"]},{id:"kim_architect",name:"Kiến Trúc Sư Thạch Tượng — Orin",role:"Khu Thương Nghiệp & Xây Dựng Stonework",color:13938487,accent:4143668,hairColor:"#cbd5e1",eyeColor:"#eab308",pos:{x:115,z:35},getDialogue:()=>["Đây là Khu Thương Nghiệp Đá & Luyện Kim! Thương nhân từ Thánh Đô Nguyên Tố kéo tới đây mỗi ngày để mua đá cẩm thạch, quặng vàng và Kiếm Đá sắc bén.","Nhờ năng lực khống chế đá của người dân, từng dãy phố đá và tháp chuông ở đây đều bền vững hàng nghìn năm không hề nứt vỡ!"]},{id:"kim_farmer",name:"Nông Dân Cao Nguyên — Balthar",role:"Làng Nông Nghiệp Ruộng Bậc Thang Núi Đá",color:11900235,accent:4865582,hairColor:"#d6d3d1",eyeColor:"#ca8a04",pos:{x:-160,z:120},getDialogue:()=>["Đừng tưởng núi đá hiểm trở thì không trồng trọt được nhé! Tộc Đá chúng tôi đẽo hẳn sườn núi thành hàng trăm thửa ruộng bậc thang lúa mì vàng và dựng cối xay gió bằng đá nguyên khối!","Nhờ vậy lương thực ở Stonework Kingdom luôn dồi dào cho cả thợ mỏ lẫn quân đội canh giữ Đỉnh Đá Mẹ."]},{id:"kim_miner",name:"Đội Trưởng Khai Khoáng — Darek",role:"Khu Khai Thác Quặng Vàng & Tinh Thể Kim",color:16106818,accent:2499101,hairColor:"#9ca3af",eyeColor:"#f59e0b",pos:{x:-135,z:-140},getDialogue:()=>["Khu mỏ này nằm sát mạch năng lượng của Đỉnh Đá Mẹ! Từng khối quặng vàng phát sáng đây sẽ được rèn thành những thanh Hoàng Kim Thạch Đao và Kim Thạch Vương Thần Kiếm."]}],moc:[{id:"moc_priestess",name:"Đại Tư Tế Cây Thế Giới — Sylvara",role:"Tộc Thiên Nhiên • Naturalia Kingdom",color:3066993,accent:1458728,hairColor:"#a67b5b",eyeColor:"#22c55e",pos:{x:0,z:-55},getDialogue:s=>[`Thiên nhiên ban phước lành cho ${s.name}! Ngươi đang đứng ngay dưới tán Cây Siêu Đại Thụ — Cây Thế Giới (The World Tree) của Naturalia Kingdom.`,"Người dân chúng tôi sống hòa hợp tuyệt đối với cỏ cây, thú rừng và dòng sông. Nhưng 🦂 Người – Bọ Cạp đang lén lút rải kịch độc xanh nơi rìa rừng sâu hòng làm héo úa Cây Thế Giới!"]},{id:"moc_farmer",name:"Nông Dân Thảo Nguyên — Liora",role:"Vùng Nông Nghiệp Đồng Bằng & Vườn Dược Liệu",color:4906624,accent:2968102,hairColor:"#8d6e4e",eyeColor:"#16a34a",pos:{x:-165,z:110},getDialogue:()=>["Cánh đồng thảo nguyên rộng mênh mông này là vựa nông nghiệp lớn nhất ngũ quốc! Chúng tôi trồng lúa mạch, hoa chữa lành và thảo dược quý không cần chặt phá rừng.","Mỗi mùa thu hoạch, hàng trăm cối xay gió quay rộn ràng và các đoàn xe chở lương thực đi thẳng qua Cổng về Thánh Đô Nguyên Tố."]},{id:"moc_trader",name:"Thương Nhân Thảo Mộc — Cedric",role:"Chợ Thương Nghiệp Lá Ngọc Naturalia",color:1096065,accent:1980975,hairColor:"#7c5c3e",eyeColor:"#34d399",pos:{x:140,z:45},getDialogue:()=>["Khu thương nghiệp ở đây bán đủ loại mật hoa rừng, trượng gỗ cổ thụ, trà lá ngọc và thuốc giải độc chữa lành. Khách từ Vương Quốc Đá và Sa Mạc cực kỳ mê hàng của Naturalia!"]},{id:"moc_fisher",name:"Ngư Dân Sông Ngọc — Rowan",role:"Làng Chài Ven Suối Rừng Sâu",color:3462041,accent:1394484,hairColor:"#6b4c35",eyeColor:"#10b981",pos:{x:170,z:-135},getDialogue:()=>["Dòng sông chảy từ rễ Cây Thế Giới trong vắt đầy cá ngọc! Làng chài chúng tôi chỉ đánh bắt vừa đủ và thả giống lại để giữ cân bằng tự nhiên."]}],thuy:[{id:"thuy_fruit_keeper",name:"Người Giữ Trái Thần Kì — Coralie",role:"Đảo Cánh Cổng (Gate Isle) • Oceana Kingdom",color:3718648,accent:934246,hairColor:"#67e8f9",eyeColor:"#0ea5e9",pos:{x:0,z:-26},getDialogue:s=>[`Chào mừng ${s.name} đặt chân lên Đảo Cánh Cổng (Gate Isle) giữa đại dương bao la!`,"Ngay cạnh tôi là Cây Trái Thần Kì phát sáng xanh ngọc. Hãy lại gần cây nhấn phím E để ăn Trái Thần Kì — sau đó bạn có thể tự do đi xuống & thở dưới đáy biển để khám phá Hải Đô San Hô khổng lồ của Vương Quốc Đại Dương!"]},{id:"thuy_fisher",name:"Lão Ngư Dân Biển Khơi — Maris",role:"Làng Ngư Nghiệp Bến Thuyền Đảo Cổng",color:959977,accent:1461859,hairColor:"#bae6fd",eyeColor:"#0284c7",pos:{x:75,z:42},getDialogue:()=>["Bến cảng ngư nghiệp này có hàng chục thuyền buồm đánh bắt cá biển sâu và thu hoạch tảo phát sáng! Cá biển Oceana tươi ngọt nức tiếng khắp Thánh Đô Nguyên Tố.","Gần đây sương mù xám lạnh và những bóng 🐈 Linh Miêu của Nữ Nhân – Mèo hay xuất hiện ngoài khơi lúc hoàng hôn, ngư dân chúng tôi lo lắng lắm!"]},{id:"thuy_underwater_lord",name:"Tổng Quản Hải Đô — Thalassa",role:"Thành Phố Dưới Đáy Biển • Oceana Abyssal",color:2726143,accent:730437,hairColor:"#38bdf8",eyeColor:"#7dd3fc",pos:{x:0,z:-230},getDialogue:()=>["Tuyệt vời! Hiệu lực của Trái Thần Kì đã giúp bạn bước xuống tận Hải Đô Dưới Đáy Biển của Vương Quốc Đại Dương!","Xung quanh bạn là các trang trại nuôi ngọc trai khổng lồ, vườn tảo biển, khu chợ thương nghiệp san hô và cung điện thủy tộc — tất cả đều vận hành nhịp nhàng giữa làn nước xanh thẳm!"]},{id:"thuy_pearl_merchant",name:"Thương Nhân Ngọc Trai — Sirena",role:"Chợ Thương Nghiệp Hải Sản & Ngọc Trai",color:8246268,accent:1981023,hairColor:"#a5f3fc",eyeColor:"#38bdf8",pos:{x:-80,z:-200},getDialogue:()=>["Ngọc trai biển sâu và san hô phát sáng ở chợ dưới nước này được chuyển lên Đảo Cánh Cổng rồi đưa thẳng qua Cổng Nguyên Tố vào chợ lớn Thánh Đô!"]}],hoa:[{id:"hoa_commander",name:"Hỏa Soái Ngũ Sơn — Ignatius",role:"Tộc Hỏa • Ngũ Hỏa Sơn (Ignis Caldera)",color:16729907,accent:2821643,hairColor:"#991b1b",eyeColor:"#ff6a1a",pos:{x:0,z:-52},getDialogue:s=>[`Chào mừng chiến binh ${s.name} tới Vương Quốc Hỏa — Ignis Caldera! Trước mắt ngươi là cụm 5 ngọn núi lửa vây quanh 1 ngọn trung tâm phun trào bất diệt.`,"Người dân chúng tôi sinh ra đã có khả năng điều khiển ngọn lửa để rèn đúc, sưởi ấm và bảo vệ vương quốc. Hãy cảnh giác với 🦇 Người – Dơi đang ẩn nấp trên bầu trời đêm vùng núi lửa!"]},{id:"hoa_blacksmith",name:"Đại Thợ Rèn Dung Nham — Vulcan",role:"Khu Thương Nghiệp & Xưởng Rèn Cung Thần",color:16347926,accent:2494990,hairColor:"#b91c1c",eyeColor:"#fb923c",pos:{x:135,z:50},getDialogue:()=>["Chợ thương nghiệp và đại công xưởng lửa này rèn ra những cây Cung Thần, giáp hắc diện thạch và đá nhiệt năng xuất khẩu đi khắp 5 vương quốc!","Chúng tôi dẫn thẳng dòng dung nham vào lò luyện kim để tạo nên hợp kim nhẹ mà cứng gấp mười lần thép thường."]},{id:"hoa_farmer",name:"Nông Dân Đất Đỏ — Pyra",role:"Vùng Nông Nghiệp Đất Bazan Màu Mỡ",color:15357964,accent:3872786,hairColor:"#dc2626",eyeColor:"#f59e0b",pos:{x:-160,z:120},getDialogue:()=>["Tro núi lửa cổ đại biến đất bazan dưới chân Ngũ Hỏa Sơn thành vùng nông nghiệp màu mỡ kỳ diệu! Nho đỏ, ớt lửa và ngũ cốc địa nhiệt ở đây nuôi sống toàn bộ vương quốc."]},{id:"hoa_trader",name:"Thương Gia Than Hồng — Cinder",role:"Bến Xe Thương Đoàn Hỏa Sơn",color:15680580,accent:2034955,hairColor:"#7f1d1d",eyeColor:"#f97316",pos:{x:-120,z:-130},getDialogue:()=>["Mỗi ngày các thương đoàn từ Vương Quốc Thổ và Thánh Đô đều lên đây đổi nước ốc đảo, vải vóc lấy pha lê nhiệt năng và vũ khí rèn lửa!"]}],tho:[{id:"tho_chieftain",name:"Tộc Trưởng Đất Mẹ — Zarif",role:"Tộc Thổ • Đại Ốc Đảo Hoàng Kim (Terrasand Oasis)",color:13009734,accent:889992,hairColor:"#3f2818",eyeColor:"#d97706",pos:{x:0,z:-48},getDialogue:s=>[`Bình an của Đất Mẹ ở cùng ${s.name}! Chào mừng tới Vương Quốc Thổ — Terrasand Oasis.`,"Tuy sống giữa sa mạc bao la nhưng nhờ các ốc đảo trù phú, người dân chúng tôi chăn nuôi đàn gia súc đông đúc, trồng chà là và mở mạng lưới giao thương lớn nhất lục địa. Nhưng 🐺 Nữ Nhân – Yêu Thú đang xua bầy quái thú lửa tập kích các ốc đảo ngoài rìa!"]},{id:"tho_herder",name:"Người Chăn Nuôi Sa Mạc — Farid",role:"Trang Trại Chăn Nuôi & Nông Nghiệp Ốc Đảo",color:14261074,accent:1138265,hairColor:"#452b17",eyeColor:"#b45309",pos:{x:-165,z:95},getDialogue:()=>["Nhìn đàn gia súc béo tốt và những ruộng chà là, lúa mạch xanh rì quanh hồ ốc đảo kìa! Chúng tôi đào kênh dẫn nước ngầm từ hồ ra tưới mát cả vùng nông nghiệp rộng lớn.","Sữa, len và thịt khô của Terrasand Oasis nuôi sống các đoàn thương nhân băng qua sa mạc hàng tháng trời!"]},{id:"tho_bazaar_king",name:"Chủ Chợ Thương Đoàn — Yasmin",role:"Đại Chợ Thương Nghiệp Ốc Đảo Hoàng Kim",color:1357990,accent:6043416,hairColor:"#2e1b0e",eyeColor:"#f59e0b",pos:{x:145,z:55},getDialogue:()=>["Chào mừng đến Đại Chợ Ốc Đảo! Lụa cát vàng, thảm dệt ngọc lam, gốm đất nung, gia vị quý và những cây Búa Chiến Đất Mẹ đều hội tụ tại đây để giao thương thẳng với Thánh Đô Nguyên Tố!"]},{id:"tho_fisher",name:"Người Đánh Cá Hồ Ốc Đảo — Nadir",role:"Bến Hồ Nước Ngọt & Chợ Thủy Sản Sa Mạc",color:3003583,accent:4860946,hairColor:"#3b2414",eyeColor:"#0d9488",pos:{x:140,z:-145},getDialogue:()=>["Hồ ốc đảo sâu tận mạch nước ngầm nên có rất nhiều cá vàng sa mạc quý hiếm! Ngư nghiệp ốc đảo tuy nhỏ nhưng mang lại nguồn thực phẩm tươi quý giá giữa biển cát."]}]};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ua="174",Kl=0,Da=1,Zl=2,Qc=1,$l=2,Ln=3,On=0,Ve=1,fe=2,Yn=0,zi=1,me=2,Ua=3,Fa=4,Jl=5,oi=100,jl=101,Ql=102,th=103,eh=104,nh=200,ih=201,sh=202,rh=203,yo=204,So=205,oh=206,ah=207,ch=208,lh=209,hh=210,uh=211,dh=212,fh=213,ph=214,wo=0,To=1,bo=2,Gi=3,Eo=4,Co=5,Ao=6,Ro=7,tl=0,mh=1,gh=2,Kn=0,_h=1,vh=2,xh=3,Mh=4,yh=5,Sh=6,wh=7,el=300,Wi=301,Xi=302,Po=303,Io=304,xr=306,Ge=1e3,li=1001,Lo=1002,Qe=1003,Th=1004,ws=1005,an=1006,Cr=1007,hi=1008,Bn=1009,nl=1010,il=1011,ps=1012,da=1013,ui=1014,Sn=1015,xs=1016,fa=1017,pa=1018,qi=1020,sl=35902,rl=1021,ol=1022,mn=1023,al=1024,cl=1025,ki=1026,Yi=1027,ma=1028,ga=1029,ll=1030,_a=1031,va=1033,rr=33776,or=33777,ar=33778,cr=33779,No=35840,Do=35841,Uo=35842,Fo=35843,Oo=36196,Bo=37492,zo=37496,ko=37808,Ho=37809,Vo=37810,Go=37811,Wo=37812,Xo=37813,qo=37814,Yo=37815,Ko=37816,Zo=37817,$o=37818,Jo=37819,jo=37820,Qo=37821,lr=36492,ta=36494,ea=36495,hl=36283,na=36284,ia=36285,sa=36286,bh=3200,Eh=3201,xa=0,Ch=1,qn="",ee="srgb",Ki="srgb-linear",ur="linear",ge="srgb",_i=7680,Oa=519,Ah=512,Rh=513,Ph=514,ul=515,Ih=516,Lh=517,Nh=518,Dh=519,ra=35044,Ba="300 es",Dn=2e3,dr=2001;class $i{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ar=Math.PI/180,oa=180/Math.PI;function Un(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Jt(s,t,e){return Math.max(t,Math.min(e,s))}function Uh(s,t){return(s%t+t)%t}function Rr(s,t,e){return(1-e)*s+e*t}function yn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _e(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Y{constructor(t=0,e=0){Y.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,n,i,r,o,a,c,l){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],m=n[2],u=n[5],p=n[8],_=i[0],g=i[3],d=i[6],M=i[1],x=i[4],v=i[7],S=i[2],y=i[5],R=i[8];return r[0]=o*_+a*M+c*S,r[3]=o*g+a*x+c*y,r[6]=o*d+a*v+c*R,r[1]=l*_+h*M+f*S,r[4]=l*g+h*x+f*y,r[7]=l*d+h*v+f*R,r[2]=m*_+u*M+p*S,r[5]=m*g+u*x+p*y,r[8]=m*d+u*v+p*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,m=a*c-h*r,u=l*r-o*c,p=e*f+n*m+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=f*_,t[1]=(i*l-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=m*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-a*e)*_,t[6]=u*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Pr.makeScale(t,e)),this}rotate(t){return this.premultiply(Pr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Pr=new Kt;function dl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ms(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fh(){const s=ms("canvas");return s.style.display="block",s}const za={};function ii(s){s in za||(za[s]=!0,console.warn(s))}function Oh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Bh(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zh(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ka=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ha=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kh(){const s={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(i.r=Fn(i.r),i.g=Fn(i.g),i.b=Fn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(i.r=Hi(i.r),i.g=Hi(i.g),i.b=Hi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?ur:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ki]:{primaries:t,whitePoint:n,transfer:ur,toXYZ:ka,fromXYZ:Ha,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ee},outputColorSpaceConfig:{drawingBufferColorSpace:ee}},[ee]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:ka,fromXYZ:Ha,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ee}}}),s}const ae=kh();function Fn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let vi;class Hh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vi===void 0&&(vi=ms("canvas")),vi.width=t.width,vi.height=t.height;const n=vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ms("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Fn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Vh=0;class Ma{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=Un(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ir(i[o].image)):r.push(Ir(i[o]))}else r=Ir(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ir(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gh=0;class Oe extends $i{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=li,i=li,r=an,o=hi,a=mn,c=Bn,l=Oe.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=Un(),this.name="",this.source=new Ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==el)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ge:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ge:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=el;Oe.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,n=0,i=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],f=c[8],m=c[1],u=c[5],p=c[9],_=c[2],g=c[6],d=c[10];if(Math.abs(h-m)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+m)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,v=(u+1)/2,S=(d+1)/2,y=(h+m)/4,R=(f+_)/4,N=(p+g)/4;return x>v&&x>S?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=y/n,r=R/n):v>S?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=y/i,r=N/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=R/r,i=N/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(m-h)*(m-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(f-_)/M,this.z=(m-h)/M,this.w=Math.acos((l+u+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wh extends $i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Oe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ma(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends Wh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class fl extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xh extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ms{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3];const m=r[o+0],u=r[o+1],p=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=m,t[e+1]=u,t[e+2]=p,t[e+3]=_;return}if(f!==_||c!==m||l!==u||h!==p){let g=1-a;const d=c*m+l*u+h*p+f*_,M=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const S=Math.sqrt(x),y=Math.atan2(S,d*M);g=Math.sin(g*y)/S,a=Math.sin(a*y)/S}const v=a*M;if(c=c*g+m*v,l=l*g+u*v,h=h*g+p*v,f=f*g+_*v,g===1-a){const S=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=S,l*=S,h*=S,f*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=r[o],m=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*f+c*u-l*m,t[e+1]=c*p+h*m+l*f-a*u,t[e+2]=l*p+h*u+a*m-c*f,t[e+3]=h*p-a*f-c*m-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),f=a(r/2),m=c(n/2),u=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=m*h*f+l*u*p,this._y=l*u*f-m*h*p,this._z=l*h*p+m*u*f,this._w=l*h*f-m*u*p;break;case"YXZ":this._x=m*h*f+l*u*p,this._y=l*u*f-m*h*p,this._z=l*h*p-m*u*f,this._w=l*h*f+m*u*p;break;case"ZXY":this._x=m*h*f-l*u*p,this._y=l*u*f+m*h*p,this._z=l*h*p+m*u*f,this._w=l*h*f-m*u*p;break;case"ZYX":this._x=m*h*f-l*u*p,this._y=l*u*f+m*h*p,this._z=l*h*p-m*u*f,this._w=l*h*f+m*u*p;break;case"YZX":this._x=m*h*f+l*u*p,this._y=l*u*f+m*h*p,this._z=l*h*p-m*u*f,this._w=l*h*f-m*u*p;break;case"XZY":this._x=m*h*f-l*u*p,this._y=l*u*f-m*h*p,this._z=l*h*p+m*u*f,this._w=l*h*f+m*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],m=n+a+f;if(m>0){const u=.5/Math.sqrt(m+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-i)*u}else if(n>a&&n>f){const u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+l)/u}else if(a>f){const u=2*Math.sqrt(1+a-n-f);this._w=(r-l)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-n-a);this._w=(o-i)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,m=Math.sin(e*h)/l;return this._w=o*f+this._w*m,this._x=n*f+this._x*m,this._y=i*f+this._y*m,this._z=r*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Va.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Va.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=i+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lr.copy(this).projectOnVector(t),this.sub(Lr)}reflect(t){return this.sub(Lr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lr=new E,Va=new Ms;class pi{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ts.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ts.copy(n.boundingBox)),Ts.applyMatrix4(t.matrixWorld),this.union(Ts)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qi),bs.subVectors(this.max,Qi),xi.subVectors(t.a,Qi),Mi.subVectors(t.b,Qi),yi.subVectors(t.c,Qi),kn.subVectors(Mi,xi),Hn.subVectors(yi,Mi),Jn.subVectors(xi,yi);let e=[0,-kn.z,kn.y,0,-Hn.z,Hn.y,0,-Jn.z,Jn.y,kn.z,0,-kn.x,Hn.z,0,-Hn.x,Jn.z,0,-Jn.x,-kn.y,kn.x,0,-Hn.y,Hn.x,0,-Jn.y,Jn.x,0];return!Nr(e,xi,Mi,yi,bs)||(e=[1,0,0,0,1,0,0,0,1],!Nr(e,xi,Mi,yi,bs))?!1:(Es.crossVectors(kn,Hn),e=[Es.x,Es.y,Es.z],Nr(e,xi,Mi,yi,bs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Cn=[new E,new E,new E,new E,new E,new E,new E,new E],hn=new E,Ts=new pi,xi=new E,Mi=new E,yi=new E,kn=new E,Hn=new E,Jn=new E,Qi=new E,bs=new E,Es=new E,jn=new E;function Nr(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){jn.fromArray(s,r);const a=i.x*Math.abs(jn.x)+i.y*Math.abs(jn.y)+i.z*Math.abs(jn.z),c=t.dot(jn),l=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const qh=new pi,ts=new E,Dr=new E;class mi{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):qh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);const e=ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ts,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add(Dr)),this.expandByPoint(ts.copy(t.center).sub(Dr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const An=new E,Ur=new E,Cs=new E,Vn=new E,Fr=new E,As=new E,Or=new E;class ya{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,An)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=An.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(An.copy(this.origin).addScaledVector(this.direction,e),An.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ur.copy(t).add(e).multiplyScalar(.5),Cs.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(Ur);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Cs),a=Vn.dot(this.direction),c=-Vn.dot(Cs),l=Vn.lengthSq(),h=Math.abs(1-o*o);let f,m,u,p;if(h>0)if(f=o*c-a,m=o*a-c,p=r*h,f>=0)if(m>=-p)if(m<=p){const _=1/h;f*=_,m*=_,u=f*(f+o*m+2*a)+m*(o*f+m+2*c)+l}else m=r,f=Math.max(0,-(o*m+a)),u=-f*f+m*(m+2*c)+l;else m=-r,f=Math.max(0,-(o*m+a)),u=-f*f+m*(m+2*c)+l;else m<=-p?(f=Math.max(0,-(-o*r+a)),m=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+m*(m+2*c)+l):m<=p?(f=0,m=Math.min(Math.max(-r,-c),r),u=m*(m+2*c)+l):(f=Math.max(0,-(o*r+a)),m=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+m*(m+2*c)+l);else m=o>0?-r:r,f=Math.max(0,-(o*m+a)),u=-f*f+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Ur).addScaledVector(Cs,m),u}intersectSphere(t,e){An.subVectors(t.center,this.origin);const n=An.dot(this.direction),i=An.dot(An)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,m=this.origin;return l>=0?(n=(t.min.x-m.x)*l,i=(t.max.x-m.x)*l):(n=(t.max.x-m.x)*l,i=(t.min.x-m.x)*l),h>=0?(r=(t.min.y-m.y)*h,o=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,o=(t.min.y-m.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-m.z)*f,c=(t.max.z-m.z)*f):(a=(t.max.z-m.z)*f,c=(t.min.z-m.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,An)!==null}intersectTriangle(t,e,n,i,r){Fr.subVectors(e,t),As.subVectors(n,t),Or.crossVectors(Fr,As);let o=this.direction.dot(Or),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,t);const c=a*this.direction.dot(As.crossVectors(Vn,As));if(c<0)return null;const l=a*this.direction.dot(Fr.cross(Vn));if(l<0||c+l>o)return null;const h=-a*Vn.dot(Or);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,i,r,o,a,c,l,h,f,m,u,p,_,g){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,f,m,u,p,_,g)}set(t,e,n,i,r,o,a,c,l,h,f,m,u,p,_,g){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=m,d[3]=u,d[7]=p,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Si.setFromMatrixColumn(t,0).length(),r=1/Si.setFromMatrixColumn(t,1).length(),o=1/Si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const m=o*h,u=o*f,p=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+p*l,e[5]=m-_*l,e[9]=-a*c,e[2]=_-m*l,e[6]=p+u*l,e[10]=o*c}else if(t.order==="YXZ"){const m=c*h,u=c*f,p=l*h,_=l*f;e[0]=m+_*a,e[4]=p*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=_+m*a,e[10]=o*c}else if(t.order==="ZXY"){const m=c*h,u=c*f,p=l*h,_=l*f;e[0]=m-_*a,e[4]=-o*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=_-m*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const m=o*h,u=o*f,p=a*h,_=a*f;e[0]=c*h,e[4]=p*l-u,e[8]=m*l+_,e[1]=c*f,e[5]=_*l+m,e[9]=u*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const m=o*c,u=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=_-m*f,e[8]=p*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+p,e[10]=m-_*f}else if(t.order==="XZY"){const m=o*c,u=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=m*f+_,e[5]=o*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=_*f+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yh,t,Kh)}lookAt(t,e,n){const i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Gn.crossVectors(n,Je),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Gn.crossVectors(n,Je)),Gn.normalize(),Rs.crossVectors(Je,Gn),i[0]=Gn.x,i[4]=Rs.x,i[8]=Je.x,i[1]=Gn.y,i[5]=Rs.y,i[9]=Je.y,i[2]=Gn.z,i[6]=Rs.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],m=n[9],u=n[13],p=n[2],_=n[6],g=n[10],d=n[14],M=n[3],x=n[7],v=n[11],S=n[15],y=i[0],R=i[4],N=i[8],b=i[12],w=i[1],F=i[5],K=i[9],Z=i[13],X=i[2],at=i[6],tt=i[10],mt=i[14],W=i[3],dt=i[7],Mt=i[11],At=i[15];return r[0]=o*y+a*w+c*X+l*W,r[4]=o*R+a*F+c*at+l*dt,r[8]=o*N+a*K+c*tt+l*Mt,r[12]=o*b+a*Z+c*mt+l*At,r[1]=h*y+f*w+m*X+u*W,r[5]=h*R+f*F+m*at+u*dt,r[9]=h*N+f*K+m*tt+u*Mt,r[13]=h*b+f*Z+m*mt+u*At,r[2]=p*y+_*w+g*X+d*W,r[6]=p*R+_*F+g*at+d*dt,r[10]=p*N+_*K+g*tt+d*Mt,r[14]=p*b+_*Z+g*mt+d*At,r[3]=M*y+x*w+v*X+S*W,r[7]=M*R+x*F+v*at+S*dt,r[11]=M*N+x*K+v*tt+S*Mt,r[15]=M*b+x*Z+v*mt+S*At,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],m=t[10],u=t[14],p=t[3],_=t[7],g=t[11],d=t[15];return p*(+r*c*f-i*l*f-r*a*m+n*l*m+i*a*u-n*c*u)+_*(+e*c*u-e*l*m+r*o*m-i*o*u+i*l*h-r*c*h)+g*(+e*l*f-e*a*u-r*o*f+n*o*u+r*a*h-n*l*h)+d*(-i*a*h-e*c*f+e*a*m+i*o*f-n*o*m+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],m=t[10],u=t[11],p=t[12],_=t[13],g=t[14],d=t[15],M=f*g*l-_*m*l+_*c*u-a*g*u-f*c*d+a*m*d,x=p*m*l-h*g*l-p*c*u+o*g*u+h*c*d-o*m*d,v=h*_*l-p*f*l+p*a*u-o*_*u-h*a*d+o*f*d,S=p*f*c-h*_*c-p*a*m+o*_*m+h*a*g-o*f*g,y=e*M+n*x+i*v+r*S;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/y;return t[0]=M*R,t[1]=(_*m*r-f*g*r-_*i*u+n*g*u+f*i*d-n*m*d)*R,t[2]=(a*g*r-_*c*r+_*i*l-n*g*l-a*i*d+n*c*d)*R,t[3]=(f*c*r-a*m*r-f*i*l+n*m*l+a*i*u-n*c*u)*R,t[4]=x*R,t[5]=(h*g*r-p*m*r+p*i*u-e*g*u-h*i*d+e*m*d)*R,t[6]=(p*c*r-o*g*r-p*i*l+e*g*l+o*i*d-e*c*d)*R,t[7]=(o*m*r-h*c*r+h*i*l-e*m*l-o*i*u+e*c*u)*R,t[8]=v*R,t[9]=(p*f*r-h*_*r-p*n*u+e*_*u+h*n*d-e*f*d)*R,t[10]=(o*_*r-p*a*r+p*n*l-e*_*l-o*n*d+e*a*d)*R,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*u-e*a*u)*R,t[12]=S*R,t[13]=(h*_*i-p*f*i+p*n*m-e*_*m-h*n*g+e*f*g)*R,t[14]=(p*a*i-o*_*i-p*n*c+e*_*c+o*n*g-e*a*g)*R,t[15]=(o*f*i-h*a*i+h*n*c-e*f*c-o*n*m+e*a*m)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,m=r*l,u=r*h,p=r*f,_=o*h,g=o*f,d=a*f,M=c*l,x=c*h,v=c*f,S=n.x,y=n.y,R=n.z;return i[0]=(1-(_+d))*S,i[1]=(u+v)*S,i[2]=(p-x)*S,i[3]=0,i[4]=(u-v)*y,i[5]=(1-(m+d))*y,i[6]=(g+M)*y,i[7]=0,i[8]=(p+x)*R,i[9]=(g-M)*R,i[10]=(1-(m+_))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Si.set(i[0],i[1],i[2]).length();const o=Si.set(i[4],i[5],i[6]).length(),a=Si.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],un.copy(this);const l=1/r,h=1/o,f=1/a;return un.elements[0]*=l,un.elements[1]*=l,un.elements[2]*=l,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=f,un.elements[9]*=f,un.elements[10]*=f,e.setFromRotationMatrix(un),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Dn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),f=(e+t)/(e-t),m=(n+i)/(n-i);let u,p;if(a===Dn)u=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===dr)u=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Dn){const c=this.elements,l=1/(e-t),h=1/(n-i),f=1/(o-r),m=(e+t)*l,u=(n+i)*h;let p,_;if(a===Dn)p=(o+r)*f,_=-2*f;else if(a===dr)p=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=_,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Si=new E,un=new pe,Yh=new E(0,0,0),Kh=new E(1,1,1),Gn=new E,Rs=new E,Je=new E,Ga=new pe,Wa=new Ms;class Tn{constructor(t=0,e=0,n=0,i=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],f=i[2],m=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ga.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ga,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wa.setFromEuler(this),this.setFromQuaternion(Wa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class pl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zh=0;const Xa=new E,wi=new Ms,Rn=new pe,Ps=new E,es=new E,$h=new E,Jh=new Ms,qa=new E(1,0,0),Ya=new E(0,1,0),Ka=new E(0,0,1),Za={type:"added"},jh={type:"removed"},Ti={type:"childadded",child:null},Br={type:"childremoved",child:null};class Re extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new E,e=new Tn,n=new Ms,i=new E(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new Kt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.multiply(wi),this}rotateOnWorldAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.premultiply(wi),this}rotateX(t){return this.rotateOnAxis(qa,t)}rotateY(t){return this.rotateOnAxis(Ya,t)}rotateZ(t){return this.rotateOnAxis(Ka,t)}translateOnAxis(t,e){return Xa.copy(t).applyQuaternion(this.quaternion),this.position.add(Xa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qa,t)}translateY(t){return this.translateOnAxis(Ya,t)}translateZ(t){return this.translateOnAxis(Ka,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ps.copy(t):Ps.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(es,Ps,this.up):Rn.lookAt(Ps,es,this.up),this.quaternion.setFromRotationMatrix(Rn),i&&(Rn.extractRotation(i.matrixWorld),wi.setFromRotationMatrix(Rn),this.quaternion.premultiply(wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Za),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jh),Br.child=t,this.dispatchEvent(Br),Br.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Za),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,t,$h),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,Jh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),m=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),m.length>0&&(n.skeletons=m),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Re.DEFAULT_UP=new E(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new E,Pn=new E,zr=new E,In=new E,bi=new E,Ei=new E,$a=new E,kr=new E,Hr=new E,Vr=new E,Gr=new xe,Wr=new xe,Xr=new xe;class on{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),dn.subVectors(t,e),i.cross(dn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){dn.subVectors(i,e),Pn.subVectors(n,e),zr.subVectors(t,e);const o=dn.dot(dn),a=dn.dot(Pn),c=dn.dot(zr),l=Pn.dot(Pn),h=Pn.dot(zr),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const m=1/f,u=(l*c-a*h)*m,p=(o*h-a*c)*m;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,In)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,In.x),c.addScaledVector(o,In.y),c.addScaledVector(a,In.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Gr.setScalar(0),Wr.setScalar(0),Xr.setScalar(0),Gr.fromBufferAttribute(t,e),Wr.fromBufferAttribute(t,n),Xr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Gr,r.x),o.addScaledVector(Wr,r.y),o.addScaledVector(Xr,r.z),o}static isFrontFacing(t,e,n,i){return dn.subVectors(n,e),Pn.subVectors(t,e),dn.cross(Pn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),dn.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return on.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return on.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return on.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return on.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return on.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;bi.subVectors(i,n),Ei.subVectors(r,n),kr.subVectors(t,n);const c=bi.dot(kr),l=Ei.dot(kr);if(c<=0&&l<=0)return e.copy(n);Hr.subVectors(t,i);const h=bi.dot(Hr),f=Ei.dot(Hr);if(h>=0&&f<=h)return e.copy(i);const m=c*f-h*l;if(m<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(bi,o);Vr.subVectors(t,r);const u=bi.dot(Vr),p=Ei.dot(Vr);if(p>=0&&u<=p)return e.copy(r);const _=u*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ei,a);const g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return $a.subVectors(r,i),a=(f-h)/(f-h+(u-p)),e.copy(i).addScaledVector($a,a);const d=1/(g+_+m);return o=_*d,a=m*d,e.copy(n).addScaledVector(bi,o).addScaledVector(Ei,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ml={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Is={h:0,s:0,l:0};function qr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=Uh(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=qr(o,r,t+1/3),this.g=qr(o,r,t),this.b=qr(o,r,t-1/3)}return ae.toWorkingColorSpace(this,i),this}setStyle(t,e=ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ee){const n=ml[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ee){return ae.fromWorkingColorSpace(ze.copy(this),t),Math.round(Jt(ze.r*255,0,255))*65536+Math.round(Jt(ze.g*255,0,255))*256+Math.round(Jt(ze.b*255,0,255))}getHexString(t=ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(ze.copy(this),e);const n=ze.r,i=ze.g,r=ze.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=ee){ae.fromWorkingColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,i=ze.b;return t!==ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Is);const n=Rr(Wn.h,Is.h,e),i=Rr(Wn.s,Is.s,e),r=Rr(Wn.l,Is.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new Ut;Ut.NAMES=ml;let Qh=0;class zn extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=zi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=So,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yo&&(n.blendSrc=this.blendSrc),this.blendDst!==So&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ue extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new E,Ls=new Y;let tu=0;class cn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ra,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ls.fromBufferAttribute(this,e),Ls.applyMatrix3(t),this.setXY(e,Ls.x,Ls.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ra&&(t.usage=this.usage),t}}class gl extends cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _l extends cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Yt extends cn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let eu=0;const sn=new pe,Yr=new Re,Ci=new E,je=new pi,ns=new pi,De=new E;class Te extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dl(t)?_l:gl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return Yr.lookAt(t),Yr.updateMatrix(),this.applyMatrix4(Yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];je.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ns.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(je.min,ns.min),je.expandByPoint(De),De.addVectors(je.max,ns.max),je.expandByPoint(De)):(je.expandByPoint(ns.min),je.expandByPoint(ns.max))}je.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)De.fromBufferAttribute(a,l),c&&(Ci.fromBufferAttribute(t,l),De.add(Ci)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new E,c[N]=new E;const l=new E,h=new E,f=new E,m=new Y,u=new Y,p=new Y,_=new E,g=new E;function d(N,b,w){l.fromBufferAttribute(n,N),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,w),m.fromBufferAttribute(r,N),u.fromBufferAttribute(r,b),p.fromBufferAttribute(r,w),h.sub(l),f.sub(l),u.sub(m),p.sub(m);const F=1/(u.x*p.y-p.x*u.y);isFinite(F)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(f,-u.y).multiplyScalar(F),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(F),a[N].add(_),a[b].add(_),a[w].add(_),c[N].add(g),c[b].add(g),c[w].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let N=0,b=M.length;N<b;++N){const w=M[N],F=w.start,K=w.count;for(let Z=F,X=F+K;Z<X;Z+=3)d(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}const x=new E,v=new E,S=new E,y=new E;function R(N){S.fromBufferAttribute(i,N),y.copy(S);const b=a[N];x.copy(b),x.sub(S.multiplyScalar(S.dot(b))).normalize(),v.crossVectors(y,b);const F=v.dot(c[N])<0?-1:1;o.setXYZW(N,x.x,x.y,x.z,F)}for(let N=0,b=M.length;N<b;++N){const w=M[N],F=w.start,K=w.count;for(let Z=F,X=F+K;Z<X;Z+=3)R(t.getX(Z+0)),R(t.getX(Z+1)),R(t.getX(Z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,u=n.count;m<u;m++)n.setXYZ(m,0,0,0);const i=new E,r=new E,o=new E,a=new E,c=new E,l=new E,h=new E,f=new E;if(t)for(let m=0,u=t.count;m<u;m+=3){const p=t.getX(m+0),_=t.getX(m+1),g=t.getX(m+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let m=0,u=e.count;m<u;m+=3)i.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,m=new l.constructor(c.length*h);let u=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?u=c[_]*a.data.stride+a.offset:u=c[_]*h;for(let d=0;d<h;d++)m[p++]=l[u++]}return new cn(m,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const m=l[h],u=t(m,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,m=l.length;f<m;f++){const u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let m=0,u=f.length;m<u;m++)h.push(f[m].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ja=new pe,Qn=new ya,Ns=new mi,ja=new E,Ds=new E,Us=new E,Fs=new E,Kr=new E,Os=new E,Qa=new E,Bs=new E;class I extends Re{constructor(t=new Te,e=new ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Os.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(Kr.fromBufferAttribute(f,t),o?Os.addScaledVector(Kr,h):Os.addScaledVector(Kr.sub(e),h))}e.add(Os)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(r),Qn.copy(t.ray).recast(t.near),!(Ns.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(Ns,ja)===null||Qn.origin.distanceToSquared(ja)>(t.far-t.near)**2))&&(Ja.copy(r).invert(),Qn.copy(t.ray).applyMatrix4(Ja),!(n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,m=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=m.length;p<_;p++){const g=m[p],d=o[g.materialIndex],M=Math.max(g.start,u.start),x=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let v=M,S=x;v<S;v+=3){const y=a.getX(v),R=a.getX(v+1),N=a.getX(v+2);i=zs(this,d,t,n,l,h,f,y,R,N),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=p,d=_;g<d;g+=3){const M=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);i=zs(this,o,t,n,l,h,f,M,x,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=m.length;p<_;p++){const g=m[p],d=o[g.materialIndex],M=Math.max(g.start,u.start),x=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let v=M,S=x;v<S;v+=3){const y=v,R=v+1,N=v+2;i=zs(this,d,t,n,l,h,f,y,R,N),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let g=p,d=_;g<d;g+=3){const M=g,x=g+1,v=g+2;i=zs(this,o,t,n,l,h,f,M,x,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function nu(s,t,e,n,i,r,o,a){let c;if(t.side===Ve?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===On,a),c===null)return null;Bs.copy(a),Bs.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Bs);return l<e.near||l>e.far?null:{distance:l,point:Bs.clone(),object:s}}function zs(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Ds),s.getVertexPosition(c,Us),s.getVertexPosition(l,Fs);const h=nu(s,t,e,n,Ds,Us,Fs,Qa);if(h){const f=new E;on.getBarycoord(Qa,Ds,Us,Fs,f),i&&(h.uv=on.getInterpolatedAttribute(i,a,c,l,f,new Y)),r&&(h.uv1=on.getInterpolatedAttribute(r,a,c,l,f,new Y)),o&&(h.normal=on.getInterpolatedAttribute(o,a,c,l,f,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const m={a,b:c,c:l,normal:new E,materialIndex:0};on.getNormal(Ds,Us,Fs,m.normal),h.face=m,h.barycoord=f}return h}class ie extends Te{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let m=0,u=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2));function p(_,g,d,M,x,v,S,y,R,N,b){const w=v/R,F=S/N,K=v/2,Z=S/2,X=y/2,at=R+1,tt=N+1;let mt=0,W=0;const dt=new E;for(let Mt=0;Mt<tt;Mt++){const At=Mt*F-Z;for(let Ht=0;Ht<at;Ht++){const te=Ht*w-K;dt[_]=te*M,dt[g]=At*x,dt[d]=X,l.push(dt.x,dt.y,dt.z),dt[_]=0,dt[g]=0,dt[d]=y>0?1:-1,h.push(dt.x,dt.y,dt.z),f.push(Ht/R),f.push(1-Mt/N),mt+=1}}for(let Mt=0;Mt<N;Mt++)for(let At=0;At<R;At++){const Ht=m+At+at*Mt,te=m+At+at*(Mt+1),it=m+(At+1)+at*(Mt+1),j=m+(At+1)+at*Mt;c.push(Ht,te,j),c.push(te,it,j),W+=6}a.addGroup(u,W,b),u+=W,m+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ie(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function qe(s){const t={};for(let e=0;e<s.length;e++){const n=Zi(s[e]);for(const i in n)t[i]=n[i]}return t}function iu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function vl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const su={clone:Zi,merge:qe};var ru=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ru,this.fragmentShader=ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zi(t.uniforms),this.uniformsGroups=iu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class xl extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new E,tc=new Y,ec=new Y;class rn extends xl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oa*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,tc,ec),e.subVectors(ec,tc)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ai=-90,Ri=1;class au extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new rn(Ai,Ri,t,e);i.layers=this.layers,this.add(i);const r=new rn(Ai,Ri,t,e);r.layers=this.layers,this.add(r);const o=new rn(Ai,Ri,t,e);o.layers=this.layers,this.add(o);const a=new rn(Ai,Ri,t,e);a.layers=this.layers,this.add(a);const c=new rn(Ai,Ri,t,e);c.layers=this.layers,this.add(c);const l=new rn(Ai,Ri,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),m=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,m,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Ml extends Oe{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Wi,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cu extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ml(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ie(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Yn});r.uniforms.tEquirect.value=e;const o=new I(i,r),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=an),new au(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class Ft extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lu={type:"move"};class Zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),d=this._getHandJoint(l,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],m=h.position.distanceTo(f.position),u=.02,p=.005;l.inputState.pinching&&m>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&m<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lu)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class yl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new yl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class hu extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class uu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ra,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xe=new E;class fr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),n=_e(n,this.array),i=_e(i,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Pe extends zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Pi;const is=new E,Ii=new E,Li=new E,Ni=new Y,ss=new Y,Sl=new pe,ks=new E,rs=new E,Hs=new E,nc=new Y,$r=new Y,ic=new Y;class Ue extends Re{constructor(t=new Pe){if(super(),this.isSprite=!0,this.type="Sprite",Pi===void 0){Pi=new Te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new uu(e,5);Pi.setIndex([0,1,2,0,2,3]),Pi.setAttribute("position",new fr(n,3,0,!1)),Pi.setAttribute("uv",new fr(n,2,3,!1))}this.geometry=Pi,this.material=t,this.center=new Y(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ii.setFromMatrixScale(this.matrixWorld),Sl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Li.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ii.multiplyScalar(-Li.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Vs(ks.set(-.5,-.5,0),Li,o,Ii,i,r),Vs(rs.set(.5,-.5,0),Li,o,Ii,i,r),Vs(Hs.set(.5,.5,0),Li,o,Ii,i,r),nc.set(0,0),$r.set(1,0),ic.set(1,1);let a=t.ray.intersectTriangle(ks,rs,Hs,!1,is);if(a===null&&(Vs(rs.set(-.5,.5,0),Li,o,Ii,i,r),$r.set(0,1),a=t.ray.intersectTriangle(ks,Hs,rs,!1,is),a===null))return;const c=t.ray.origin.distanceTo(is);c<t.near||c>t.far||e.push({distance:c,point:is.clone(),uv:on.getInterpolation(is,ks,rs,Hs,nc,$r,ic,new Y),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Vs(s,t,e,n,i,r){Ni.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ss.x=r*Ni.x-i*Ni.y,ss.y=i*Ni.x+r*Ni.y):ss.copy(Ni),s.copy(t),s.x+=ss.x,s.y+=ss.y,s.applyMatrix4(Sl)}class du extends Oe{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Qe,h=Qe,f,m){super(null,o,a,c,l,h,i,r,f,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sc extends cn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Di=new pe,rc=new pe,Gs=[],oc=new pi,fu=new pe,os=new I,as=new mi;class xg extends I{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,fu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Di),oc.copy(t.boundingBox).applyMatrix4(Di),this.boundingBox.union(oc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Di),as.copy(t.boundingSphere).applyMatrix4(Di),this.boundingSphere.union(as)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(n),t.ray.intersectsSphere(as)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Di),rc.multiplyMatrices(n,Di),os.matrixWorld=rc,os.raycast(t,Gs);for(let o=0,a=Gs.length;o<a;o++){const c=Gs[o];c.instanceId=r,c.object=this,e.push(c)}Gs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new du(new Float32Array(i*this.count),i,this.count,ma,Sn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Jr=new E,pu=new E,mu=new Kt;class si{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Jr.subVectors(n,e).cross(pu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Jr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||mu.getNormalMatrix(t),i=this.coplanarPoint(Jr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ti=new mi,Ws=new E;class Sa{constructor(t=new si,e=new si,n=new si,i=new si,r=new si,o=new si){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],f=i[6],m=i[7],u=i[8],p=i[9],_=i[10],g=i[11],d=i[12],M=i[13],x=i[14],v=i[15];if(n[0].setComponents(c-r,m-l,g-u,v-d).normalize(),n[1].setComponents(c+r,m+l,g+u,v+d).normalize(),n[2].setComponents(c+o,m+h,g+p,v+M).normalize(),n[3].setComponents(c-o,m-h,g-p,v-M).normalize(),n[4].setComponents(c-a,m-f,g-_,v-x).normalize(),e===Dn)n[5].setComponents(c+a,m+f,g+_,v+x).normalize();else if(e===dr)n[5].setComponents(a,f,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(t){return ti.center.set(0,0,0),ti.radius=.7071067811865476,ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ws.x=i.normal.x>0?t.max.x:t.min.x,Ws.y=i.normal.y>0?t.max.y:t.min.y,Ws.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ws)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wl extends zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const pr=new E,mr=new E,ac=new pe,cs=new ya,Xs=new mi,jr=new E,cc=new E;class gu extends Re{constructor(t=new Te,e=new wl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)pr.fromBufferAttribute(e,i-1),mr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=pr.distanceTo(mr);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(i),Xs.radius+=r,t.ray.intersectsSphere(Xs)===!1)return;ac.copy(i).invert(),cs.copy(t.ray).applyMatrix4(ac);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,m=n.attributes.position;if(h!==null){const u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=u,g=p-1;_<g;_+=l){const d=h.getX(_),M=h.getX(_+1),x=qs(this,t,cs,c,d,M,_);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(p-1),g=h.getX(u),d=qs(this,t,cs,c,_,g,p-1);d&&e.push(d)}}else{const u=Math.max(0,o.start),p=Math.min(m.count,o.start+o.count);for(let _=u,g=p-1;_<g;_+=l){const d=qs(this,t,cs,c,_,_+1,_);d&&e.push(d)}if(this.isLineLoop){const _=qs(this,t,cs,c,p-1,u,p-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function qs(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(pr.fromBufferAttribute(a,i),mr.fromBufferAttribute(a,r),e.distanceSqToSegment(pr,mr,jr,cc)>n)return;jr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(jr);if(!(l<t.near||l>t.far))return{distance:l,point:cc.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const lc=new E,hc=new E;class _u extends gu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)lc.fromBufferAttribute(e,i),hc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+lc.distanceTo(hc);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vu extends zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const uc=new pe,aa=new ya,Ys=new mi,Ks=new E;class Mg extends Re{constructor(t=new Te,e=new vu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(i),Ys.radius+=r,t.ray.intersectsSphere(Ys)===!1)return;uc.copy(i).invert(),aa.copy(t.ray).applyMatrix4(uc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const m=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let p=m,_=u;p<_;p++){const g=l.getX(p);Ks.fromBufferAttribute(f,g),dc(Ks,g,c,i,t,e,this)}}else{const m=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let p=m,_=u;p<_;p++)Ks.fromBufferAttribute(f,p),dc(Ks,p,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function dc(s,t,e,n,i,r,o){const a=aa.distanceSqToPoint(s);if(a<e){const c=new E;aa.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class de extends Oe{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tl extends Oe{constructor(t,e,n,i,r,o,a,c,l,h=ki){if(h!==ki&&h!==Yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ki&&(n=ui),n===void 0&&h===Yi&&(n=qi),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Qe,this.minFilter=c!==void 0?c:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ma(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class bn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],m=n[i+1]-h,u=(o-h)/m;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new Y:new E);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new E,i=[],r=[],o=[],a=new E,c=new pe;for(let u=0;u<=t;u++){const p=u/t;i[u]=this.getTangentAt(p,new E)}r[0]=new E,o[0]=new E;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),f=Math.abs(i[0].y),m=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),m<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Jt(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,p))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Jt(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],u*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class wa extends bn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Y){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=c-this.aX,u=l-this.aY;c=m*h-u*f+this.aX,l=m*f+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xu extends wa{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ta(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let m=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;m*=h,u*=h,i(o,a,m,u)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Zs=new E,Qr=new Ta,to=new Ta,eo=new Ta;class Nn extends bn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new E){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Zs.subVectors(i[0],i[1]).add(i[0]),l=Zs);const f=i[a%r],m=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Zs.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Zs),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(m),u),g=Math.pow(m.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Qr.initNonuniformCatmullRom(l.x,f.x,m.x,h.x,p,_,g),to.initNonuniformCatmullRom(l.y,f.y,m.y,h.y,p,_,g),eo.initNonuniformCatmullRom(l.z,f.z,m.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Qr.initCatmullRom(l.x,f.x,m.x,h.x,this.tension),to.initCatmullRom(l.y,f.y,m.y,h.y,this.tension),eo.initCatmullRom(l.z,f.z,m.z,h.z,this.tension));return n.set(Qr.calc(c),to.calc(c),eo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new E().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function fc(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Mu(s,t){const e=1-s;return e*e*t}function yu(s,t){return 2*(1-s)*s*t}function Su(s,t){return s*s*t}function ds(s,t,e,n){return Mu(s,t)+yu(s,e)+Su(s,n)}function wu(s,t){const e=1-s;return e*e*e*t}function Tu(s,t){const e=1-s;return 3*e*e*s*t}function bu(s,t){return 3*(1-s)*s*s*t}function Eu(s,t){return s*s*s*t}function fs(s,t,e,n,i){return wu(s,t)+Tu(s,e)+bu(s,n)+Eu(s,i)}class bl extends bn{constructor(t=new Y,e=new Y,n=new Y,i=new Y){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Y){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fs(t,i.x,r.x,o.x,a.x),fs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cu extends bn{constructor(t=new E,e=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new E){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fs(t,i.x,r.x,o.x,a.x),fs(t,i.y,r.y,o.y,a.y),fs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class El extends bn{constructor(t=new Y,e=new Y){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Y){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Au extends bn{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cl extends bn{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ds(t,i.x,r.x,o.x),ds(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Al extends bn{constructor(t=new E,e=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new E){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ds(t,i.x,r.x,o.x),ds(t,i.y,r.y,o.y),ds(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rl extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Y){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(fc(a,c.x,l.x,h.x,f.x),fc(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Y().fromArray(i))}return this}}var gr=Object.freeze({__proto__:null,ArcCurve:xu,CatmullRomCurve3:Nn,CubicBezierCurve:bl,CubicBezierCurve3:Cu,EllipseCurve:wa,LineCurve:El,LineCurve3:Au,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:Al,SplineCurve:Rl});class Ru extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new gr[i.type]().fromJSON(i))}return this}}class pc extends Ru{constructor(t){super(),this.type="Path",this.currentPoint=new Y,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new El(this.currentPoint.clone(),new Y(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Cl(this.currentPoint.clone(),new Y(t,e),new Y(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new bl(this.currentPoint.clone(),new Y(t,e),new Y(n,i),new Y(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Rl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new wa(t,e,n,i,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class wn extends Te{constructor(t=[new Y(0,-.5),new Y(.5,0),new Y(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Jt(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,f=new E,m=new Y,u=new E,p=new E,_=new E;let g=0,d=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,u.x=d*1,u.y=-g,u.z=d*0,_.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,u.x=d*1,u.y=-g,u.z=d*0,p.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),c.push(u.x,u.y,u.z),_.copy(p)}for(let M=0;M<=e;M++){const x=n+M*h*i,v=Math.sin(x),S=Math.cos(x);for(let y=0;y<=t.length-1;y++){f.x=t[y].x*v,f.y=t[y].y,f.z=t[y].x*S,o.push(f.x,f.y,f.z),m.x=M/e,m.y=y/(t.length-1),a.push(m.x,m.y);const R=c[3*y+0]*v,N=c[3*y+1],b=c[3*y+0]*S;l.push(R,N,b)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const v=x+M*t.length,S=v,y=v+t.length,R=v+t.length+1,N=v+1;r.push(S,y,N),r.push(R,N,y)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.points,t.segments,t.phiStart,t.phiLength)}}class _r extends Te{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new E,h=new Y;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,m=3;f<=e;f++,m+=3){const u=n+f/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[m]/t+1)/2,h.y=(o[m+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _r(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Gt extends Te{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],f=[],m=[],u=[];let p=0;const _=[],g=n/2;let d=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(m,3)),this.setAttribute("uv",new Yt(u,2));function M(){const v=new E,S=new E;let y=0;const R=(e-t)/n;for(let N=0;N<=r;N++){const b=[],w=N/r,F=w*(e-t)+t;for(let K=0;K<=i;K++){const Z=K/i,X=Z*c+a,at=Math.sin(X),tt=Math.cos(X);S.x=F*at,S.y=-w*n+g,S.z=F*tt,f.push(S.x,S.y,S.z),v.set(at,R,tt).normalize(),m.push(v.x,v.y,v.z),u.push(Z,1-w),b.push(p++)}_.push(b)}for(let N=0;N<i;N++)for(let b=0;b<r;b++){const w=_[b][N],F=_[b+1][N],K=_[b+1][N+1],Z=_[b][N+1];(t>0||b!==0)&&(h.push(w,F,Z),y+=3),(e>0||b!==r-1)&&(h.push(F,K,Z),y+=3)}l.addGroup(d,y,0),d+=y}function x(v){const S=p,y=new Y,R=new E;let N=0;const b=v===!0?t:e,w=v===!0?1:-1;for(let K=1;K<=i;K++)f.push(0,g*w,0),m.push(0,w,0),u.push(.5,.5),p++;const F=p;for(let K=0;K<=i;K++){const X=K/i*c+a,at=Math.cos(X),tt=Math.sin(X);R.x=b*tt,R.y=g*w,R.z=b*at,f.push(R.x,R.y,R.z),m.push(0,w,0),y.x=at*.5+.5,y.y=tt*.5*w+.5,u.push(y.x,y.y),p++}for(let K=0;K<i;K++){const Z=S+K,X=F+K;v===!0?h.push(X,X+1,Z):h.push(X+1,X,Z),N+=3}l.addGroup(d,N,v===!0?1:2),d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fn extends Gt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new fn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mr extends Te{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new E,v=new E,S=new E;for(let y=0;y<e.length;y+=3)u(e[y+0],x),u(e[y+1],v),u(e[y+2],S),c(x,v,S,M)}function c(M,x,v,S){const y=S+1,R=[];for(let N=0;N<=y;N++){R[N]=[];const b=M.clone().lerp(v,N/y),w=x.clone().lerp(v,N/y),F=y-N;for(let K=0;K<=F;K++)K===0&&N===y?R[N][K]=b:R[N][K]=b.clone().lerp(w,K/F)}for(let N=0;N<y;N++)for(let b=0;b<2*(y-N)-1;b++){const w=Math.floor(b/2);b%2===0?(m(R[N][w+1]),m(R[N+1][w]),m(R[N][w])):(m(R[N][w+1]),m(R[N+1][w+1]),m(R[N+1][w]))}}function l(M){const x=new E;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(M),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const M=new E;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const v=g(M)/2/Math.PI+.5,S=d(M)/Math.PI+.5;o.push(v,1-S)}p(),f()}function f(){for(let M=0;M<o.length;M+=6){const x=o[M+0],v=o[M+2],S=o[M+4],y=Math.max(x,v,S),R=Math.min(x,v,S);y>.9&&R<.1&&(x<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function m(M){r.push(M.x,M.y,M.z)}function u(M,x){const v=M*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function p(){const M=new E,x=new E,v=new E,S=new E,y=new Y,R=new Y,N=new Y;for(let b=0,w=0;b<r.length;b+=9,w+=6){M.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),y.set(o[w+0],o[w+1]),R.set(o[w+2],o[w+3]),N.set(o[w+4],o[w+5]),S.copy(M).add(x).add(v).divideScalar(3);const F=g(S);_(y,w+0,M,F),_(R,w+2,x,F),_(N,w+4,v,F)}}function _(M,x,v,S){S<0&&M.x===1&&(o[x]=M.x-1),v.x===0&&v.z===0&&(o[x]=S/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.vertices,t.indices,t.radius,t.details)}}class ai extends Mr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ai(t.radius,t.detail)}}class He extends pc{constructor(t){super(t),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new pc().fromJSON(i))}return this}}class Pu{static triangulate(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let o=Pl(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let c,l,h,f,m,u,p;if(i&&(o=Uu(t,e,o,n)),t.length>80*n){c=h=t[0],l=f=t[1];for(let _=n;_<r;_+=n)m=t[_],u=t[_+1],m<c&&(c=m),u<l&&(l=u),m>h&&(h=m),u>f&&(f=u);p=Math.max(h-c,f-l),p=p!==0?32767/p:0}return gs(o,a,n,c,l,p,0),a}}function Pl(s,t,e,n,i){let r,o;if(i===qu(s,t,e,n)>0)for(r=t;r<e;r+=n)o=mc(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=mc(r,s[r],s[r+1],o);return o&&yr(o,o.next)&&(vs(o),o=o.next),o}function fi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(yr(e,e.next)||we(e.prev,e,e.next)===0)){if(vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function gs(s,t,e,n,i,r,o){if(!s)return;!o&&r&&ku(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Lu(s,n,i,r):Iu(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),vs(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Nu(fi(s),t,e),gs(s,t,e,n,i,r,2)):o===2&&Du(s,t,e,n,i,r):gs(fi(s),t,e,n,i,r,1);break}}}function Iu(s){const t=s.prev,e=s,n=s.next;if(we(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,m=i>r?i>o?i:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l;let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=m&&p.y>=f&&p.y<=u&&Oi(i,a,r,c,o,l,p.x,p.y)&&we(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Lu(s,t,e,n){const i=s.prev,r=s,o=s.next;if(we(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,f=r.y,m=o.y,u=a<c?a<l?a:l:c<l?c:l,p=h<f?h<m?h:m:f<m?f:m,_=a>c?a>l?a:l:c>l?c:l,g=h>f?h>m?h:m:f>m?f:m,d=ca(u,p,t,e,n),M=ca(_,g,t,e,n);let x=s.prevZ,v=s.nextZ;for(;x&&x.z>=d&&v&&v.z<=M;){if(x.x>=u&&x.x<=_&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&Oi(a,h,c,f,l,m,x.x,x.y)&&we(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=u&&v.x<=_&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&Oi(a,h,c,f,l,m,v.x,v.y)&&we(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=d;){if(x.x>=u&&x.x<=_&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&Oi(a,h,c,f,l,m,x.x,x.y)&&we(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=M;){if(v.x>=u&&v.x<=_&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&Oi(a,h,c,f,l,m,v.x,v.y)&&we(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Nu(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!yr(i,r)&&Il(i,n,n.next,r)&&_s(i,r)&&_s(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),vs(n),vs(n.next),n=s=r),n=n.next}while(n!==s);return fi(n)}function Du(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gu(o,a)){let c=Ll(o,a);o=fi(o,o.next),c=fi(c,c.next),gs(o,t,e,n,i,r,0),gs(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Uu(s,t,e,n){const i=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Pl(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Vu(l));for(i.sort(Fu),r=0;r<i.length;r++)e=Ou(i[r],e);return e}function Fu(s,t){return s.x-t.x}function Ou(s,t){const e=Bu(s,t);if(!e)return t;const n=Ll(e,s);return fi(n,n.next),fi(e,e.next)}function Bu(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const m=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=r&&m>n&&(n=m,i=e.x<e.next.x?e:e.next,m===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,f;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Oi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),_s(e,s)&&(f<h||f===h&&(e.x>i.x||e.x===i.x&&zu(i,e)))&&(i=e,h=f)),e=e.next;while(e!==a);return i}function zu(s,t){return we(s.prev,s,t.prev)<0&&we(t.next,s,s.next)<0}function ku(s,t,e,n){let i=s;do i.z===0&&(i.z=ca(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Hu(i)}function Hu(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function ca(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Vu(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Oi(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Gu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Wu(s,t)&&(_s(s,t)&&_s(t,s)&&Xu(s,t)&&(we(s.prev,s,t.prev)||we(s,t.prev,t))||yr(s,t)&&we(s.prev,s,s.next)>0&&we(t.prev,t,t.next)>0)}function we(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function yr(s,t){return s.x===t.x&&s.y===t.y}function Il(s,t,e,n){const i=Js(we(s,t,e)),r=Js(we(s,t,n)),o=Js(we(e,n,s)),a=Js(we(e,n,t));return!!(i!==r&&o!==a||i===0&&$s(s,e,t)||r===0&&$s(s,n,t)||o===0&&$s(e,s,n)||a===0&&$s(e,t,n))}function $s(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Js(s){return s>0?1:s<0?-1:0}function Wu(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Il(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function _s(s,t){return we(s.prev,s,s.next)<0?we(s,t,s.next)>=0&&we(s,s.prev,t)>=0:we(s,t,s.prev)<0||we(s,s.next,t)<0}function Xu(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ll(s,t){const e=new la(s.i,s.x,s.y),n=new la(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function mc(s,t,e,n){const i=new la(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function vs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function la(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qu(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Zn{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Zn.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];gc(t),_c(n,t);let o=t.length;e.forEach(gc);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,_c(n,e[c]);const a=Pu.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function gc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function _c(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Ke extends Te{constructor(t=new He([new Y(.5,.5),new Y(-.5,.5),new Y(-.5,-.5),new Y(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Yt(i,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Yu;let x,v=!1,S,y,R,N;d&&(x=d.getSpacedPoints(h),v=!0,m=!1,S=d.computeFrenetFrames(h,!1),y=new E,R=new E,N=new E),m||(g=0,u=0,p=0,_=0);const b=a.extractPoints(l);let w=b.shape;const F=b.holes;if(!Zn.isClockWise(w)){w=w.reverse();for(let ut=0,ct=F.length;ut<ct;ut++){const D=F[ut];Zn.isClockWise(D)&&(F[ut]=D.reverse())}}const Z=Zn.triangulateShape(w,F),X=w;for(let ut=0,ct=F.length;ut<ct;ut++){const D=F[ut];w=w.concat(D)}function at(ut,ct,D){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(ct,D)}const tt=w.length,mt=Z.length;function W(ut,ct,D){let It,ft,xt;const _t=ut.x-ct.x,Bt=ut.y-ct.y,yt=D.x-ut.x,L=D.y-ut.y,T=_t*_t+Bt*Bt,q=_t*L-Bt*yt;if(Math.abs(q)>Number.EPSILON){const nt=Math.sqrt(T),lt=Math.sqrt(yt*yt+L*L),Q=ct.x-Bt/nt,Et=ct.y+_t/nt,vt=D.x-L/lt,Tt=D.y+yt/lt,Xt=((vt-Q)*L-(Tt-Et)*yt)/(_t*L-Bt*yt);It=Q+_t*Xt-ut.x,ft=Et+Bt*Xt-ut.y;const pt=It*It+ft*ft;if(pt<=2)return new Y(It,ft);xt=Math.sqrt(pt/2)}else{let nt=!1;_t>Number.EPSILON?yt>Number.EPSILON&&(nt=!0):_t<-Number.EPSILON?yt<-Number.EPSILON&&(nt=!0):Math.sign(Bt)===Math.sign(L)&&(nt=!0),nt?(It=-Bt,ft=_t,xt=Math.sqrt(T)):(It=_t,ft=Bt,xt=Math.sqrt(T/2))}return new Y(It/xt,ft/xt)}const dt=[];for(let ut=0,ct=X.length,D=ct-1,It=ut+1;ut<ct;ut++,D++,It++)D===ct&&(D=0),It===ct&&(It=0),dt[ut]=W(X[ut],X[D],X[It]);const Mt=[];let At,Ht=dt.concat();for(let ut=0,ct=F.length;ut<ct;ut++){const D=F[ut];At=[];for(let It=0,ft=D.length,xt=ft-1,_t=It+1;It<ft;It++,xt++,_t++)xt===ft&&(xt=0),_t===ft&&(_t=0),At[It]=W(D[It],D[xt],D[_t]);Mt.push(At),Ht=Ht.concat(At)}for(let ut=0;ut<g;ut++){const ct=ut/g,D=u*Math.cos(ct*Math.PI/2),It=p*Math.sin(ct*Math.PI/2)+_;for(let ft=0,xt=X.length;ft<xt;ft++){const _t=at(X[ft],dt[ft],It);et(_t.x,_t.y,-D)}for(let ft=0,xt=F.length;ft<xt;ft++){const _t=F[ft];At=Mt[ft];for(let Bt=0,yt=_t.length;Bt<yt;Bt++){const L=at(_t[Bt],At[Bt],It);et(L.x,L.y,-D)}}}const te=p+_;for(let ut=0;ut<tt;ut++){const ct=m?at(w[ut],Ht[ut],te):w[ut];v?(R.copy(S.normals[0]).multiplyScalar(ct.x),y.copy(S.binormals[0]).multiplyScalar(ct.y),N.copy(x[0]).add(R).add(y),et(N.x,N.y,N.z)):et(ct.x,ct.y,0)}for(let ut=1;ut<=h;ut++)for(let ct=0;ct<tt;ct++){const D=m?at(w[ct],Ht[ct],te):w[ct];v?(R.copy(S.normals[ut]).multiplyScalar(D.x),y.copy(S.binormals[ut]).multiplyScalar(D.y),N.copy(x[ut]).add(R).add(y),et(N.x,N.y,N.z)):et(D.x,D.y,f/h*ut)}for(let ut=g-1;ut>=0;ut--){const ct=ut/g,D=u*Math.cos(ct*Math.PI/2),It=p*Math.sin(ct*Math.PI/2)+_;for(let ft=0,xt=X.length;ft<xt;ft++){const _t=at(X[ft],dt[ft],It);et(_t.x,_t.y,f+D)}for(let ft=0,xt=F.length;ft<xt;ft++){const _t=F[ft];At=Mt[ft];for(let Bt=0,yt=_t.length;Bt<yt;Bt++){const L=at(_t[Bt],At[Bt],It);v?et(L.x,L.y+x[h-1].y,x[h-1].x+D):et(L.x,L.y,f+D)}}}it(),j();function it(){const ut=i.length/3;if(m){let ct=0,D=tt*ct;for(let It=0;It<mt;It++){const ft=Z[It];Nt(ft[2]+D,ft[1]+D,ft[0]+D)}ct=h+g*2,D=tt*ct;for(let It=0;It<mt;It++){const ft=Z[It];Nt(ft[0]+D,ft[1]+D,ft[2]+D)}}else{for(let ct=0;ct<mt;ct++){const D=Z[ct];Nt(D[2],D[1],D[0])}for(let ct=0;ct<mt;ct++){const D=Z[ct];Nt(D[0]+tt*h,D[1]+tt*h,D[2]+tt*h)}}n.addGroup(ut,i.length/3-ut,0)}function j(){const ut=i.length/3;let ct=0;rt(X,ct),ct+=X.length;for(let D=0,It=F.length;D<It;D++){const ft=F[D];rt(ft,ct),ct+=ft.length}n.addGroup(ut,i.length/3-ut,1)}function rt(ut,ct){let D=ut.length;for(;--D>=0;){const It=D;let ft=D-1;ft<0&&(ft=ut.length-1);for(let xt=0,_t=h+g*2;xt<_t;xt++){const Bt=tt*xt,yt=tt*(xt+1),L=ct+It+Bt,T=ct+ft+Bt,q=ct+ft+yt,nt=ct+It+yt;Zt(L,T,q,nt)}}}function et(ut,ct,D){c.push(ut),c.push(ct),c.push(D)}function Nt(ut,ct,D){Rt(ut),Rt(ct),Rt(D);const It=i.length/3,ft=M.generateTopUV(n,i,It-3,It-2,It-1);jt(ft[0]),jt(ft[1]),jt(ft[2])}function Zt(ut,ct,D,It){Rt(ut),Rt(ct),Rt(It),Rt(ct),Rt(D),Rt(It);const ft=i.length/3,xt=M.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);jt(xt[0]),jt(xt[1]),jt(xt[3]),jt(xt[1]),jt(xt[2]),jt(xt[3])}function Rt(ut){i.push(c[ut*3+0]),i.push(c[ut*3+1]),i.push(c[ut*3+2])}function jt(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ku(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new gr[i.type]().fromJSON(i)),new Ke(n,t.options)}}const Yu={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new Y(r,o),new Y(a,c),new Y(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],m=t[i*3],u=t[i*3+1],p=t[i*3+2],_=t[r*3],g=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Y(o,1-c),new Y(l,1-f),new Y(m,1-p),new Y(_,1-d)]:[new Y(a,1-c),new Y(h,1-f),new Y(u,1-p),new Y(g,1-d)]}};function Ku(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ye extends Mr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ye(t.radius,t.detail)}}class Me extends Te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,f=t/a,m=e/c,u=[],p=[],_=[],g=[];for(let d=0;d<h;d++){const M=d*m-o;for(let x=0;x<l;x++){const v=x*f-r;p.push(v,-M,0),_.push(0,0,1),g.push(x/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<a;M++){const x=M+l*d,v=M+l*(d+1),S=M+1+l*(d+1),y=M+1+l*d;u.push(x,v,y),u.push(v,S,y)}this.setIndex(u),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.width,t.height,t.widthSegments,t.heightSegments)}}class vr extends Te{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let f=t;const m=(e-t)/i,u=new E,p=new Y;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const d=r+g/n*o;u.x=f*Math.cos(d),u.y=f*Math.sin(d),c.push(u.x,u.y,u.z),l.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}f+=m}for(let _=0;_<i;_++){const g=_*(n+1);for(let d=0;d<n;d++){const M=d+g,x=M,v=M+n+1,S=M+n+2,y=M+1;a.push(x,v,y),a.push(v,S,y)}}this.setIndex(a),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Sr extends Te{constructor(t=new He([new Y(0,.5),new Y(-.5,-.5),new Y(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Yt(i,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(o,2));function l(h){const f=i.length/3,m=h.extractPoints(e);let u=m.shape;const p=m.holes;Zn.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,d=p.length;g<d;g++){const M=p[g];Zn.isClockWise(M)===!0&&(p[g]=M.reverse())}const _=Zn.triangulateShape(u,p);for(let g=0,d=p.length;g<d;g++){const M=p[g];u=u.concat(M)}for(let g=0,d=u.length;g<d;g++){const M=u[g];i.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,d=_.length;g<d;g++){const M=_[g],x=M[0]+f,v=M[1]+f,S=M[2]+f;n.push(x,v,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Zu(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new Sr(n,t.curveSegments)}}function Zu(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class ve extends Te{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new E,m=new E,u=[],p=[],_=[],g=[];for(let d=0;d<=n;d++){const M=[],x=d/n;let v=0;d===0&&o===0?v=.5/e:d===n&&c===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){const y=S/e;f.x=-t*Math.cos(i+y*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(i+y*r)*Math.sin(o+x*a),p.push(f.x,f.y,f.z),m.copy(f).normalize(),_.push(m.x,m.y,m.z),g.push(y+v,1-x),M.push(l++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){const x=h[d][M+1],v=h[d][M],S=h[d+1][M],y=h[d+1][M+1];(d!==0||o>0)&&u.push(x,v,y),(d!==n-1||c<Math.PI)&&u.push(v,S,y)}this.setIndex(u),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ce extends Te{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new E,f=new E,m=new E;for(let u=0;u<=n;u++)for(let p=0;p<=i;p++){const _=p/i*r,g=u/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),m.subVectors(f,h).normalize(),c.push(m.x,m.y,m.z),l.push(p/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=i;p++){const _=(i+1)*u+p-1,g=(i+1)*(u-1)+p-1,d=(i+1)*(u-1)+p,M=(i+1)*u+p;o.push(_,g,M),o.push(g,d,M)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ce(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class pn extends Te{constructor(t=new Al(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new E,c=new E,l=new Y;let h=new E;const f=[],m=[],u=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(m,3)),this.setAttribute("uv",new Yt(u,2));function _(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),M(),d()}function g(x){h=t.getPointAt(x/e,h);const v=o.normals[x],S=o.binormals[x];for(let y=0;y<=i;y++){const R=y/i*Math.PI*2,N=Math.sin(R),b=-Math.cos(R);c.x=b*v.x+N*S.x,c.y=b*v.y+N*S.y,c.z=b*v.z+N*S.z,c.normalize(),m.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function d(){for(let x=1;x<=e;x++)for(let v=1;v<=i;v++){const S=(i+1)*(x-1)+(v-1),y=(i+1)*x+(v-1),R=(i+1)*x+v,N=(i+1)*(x-1)+v;p.push(S,y,N),p.push(y,R,N)}}function M(){for(let x=0;x<=e;x++)for(let v=0;v<=i;v++)l.x=x/e,l.y=v/i,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new pn(new gr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class yg extends tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ot extends zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gn extends Ot{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Y(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class $u extends zn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ut(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Ju extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ju extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const vc={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Qu{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,m=l.length;f<m;f+=2){const u=l[f],p=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null}}}const td=new Qu;class ba{constructor(t){this.manager=t!==void 0?t:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ba.DEFAULT_MATERIAL_NAME="__DEFAULT";class ed extends ba{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=vc.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=ms("img");function c(){h(),vc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(f){h(),i&&i(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class Sg extends ba{constructor(t){super(t)}load(t,e,n,i){const r=new Oe,o=new ed(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Ea extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class wg extends Ea{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const no=new pe,xc=new E,Mc=new E;class Nl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Y(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sa,this._frameExtents=new Y(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(xc),Mc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mc),e.updateMatrixWorld(),no.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(no),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(no)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const yc=new pe,ls=new E,io=new E;class nd extends Nl{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Y(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ls.setFromMatrixPosition(t.matrixWorld),n.position.copy(ls),io.copy(n.position),io.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(io),n.updateMatrixWorld(),i.makeTranslation(-ls.x,-ls.y,-ls.z),yc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yc)}}class Dl extends Ea{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new nd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ul extends xl{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class id extends Nl{constructor(){super(new Ul(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tg extends Ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new id}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class sd extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class bg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Sc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Sc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Sc(){return performance.now()}class Eg extends _u{constructor(t=10,e=10,n=4473924,i=8947848){n=new Ut(n),i=new Ut(i);const r=e/2,o=t/e,a=t/2,c=[],l=[];for(let m=0,u=0,p=-a;m<=e;m++,p+=o){c.push(-a,0,p,a,0,p),c.push(p,0,-a,p,0,a);const _=m===r?n:i;_.toArray(l,u),u+=3,_.toArray(l,u),u+=3,_.toArray(l,u),u+=3,_.toArray(l,u),u+=3}const h=new Te;h.setAttribute("position",new Yt(c,3)),h.setAttribute("color",new Yt(l,3));const f=new wl({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function wc(s,t,e,n){const i=rd(n);switch(e){case rl:return s*t;case al:return s*t;case cl:return s*t*2;case ma:return s*t/i.components*i.byteLength;case ga:return s*t/i.components*i.byteLength;case ll:return s*t*2/i.components*i.byteLength;case _a:return s*t*2/i.components*i.byteLength;case ol:return s*t*3/i.components*i.byteLength;case mn:return s*t*4/i.components*i.byteLength;case va:return s*t*4/i.components*i.byteLength;case rr:case or:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ar:case cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Do:case Fo:return Math.max(s,16)*Math.max(t,8)/4;case No:case Uo:return Math.max(s,8)*Math.max(t,8)/2;case Oo:case Bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case qo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case $o:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case jo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case lr:case ta:case ea:return Math.ceil(s/4)*Math.ceil(t/4)*16;case hl:case na:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ia:case sa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rd(s){switch(s){case Bn:case nl:return{byteLength:1,components:1};case ps:case il:case xs:return{byteLength:2,components:1};case fa:case pa:return{byteLength:2,components:4};case ui:case da:case Sn:return{byteLength:4,components:1};case sl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ua}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ua);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fl(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function od(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,m=s.createBuffer();s.bindBuffer(c,m),s.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=s.SHORT;else if(l instanceof Uint32Array)u=s.UNSIGNED_INT;else if(l instanceof Int32Array)u=s.INT;else if(l instanceof Int8Array)u=s.BYTE;else if(l instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,h);else{f.sort((u,p)=>u.start-p.start);let m=0;for(let u=1;u<f.length;u++){const p=f[m],_=f[u];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++m,f[m]=_)}f.length=m+1;for(let u=0,p=f.length;u<p;u++){const _=f[u];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cd=`#ifdef USE_ALPHAHASH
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
#endif`,ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fd=`#ifdef USE_AOMAP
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
#endif`,pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,md=`#ifdef USE_BATCHING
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
#endif`,gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Md=`#ifdef USE_IRIDESCENCE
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
#endif`,yd=`#ifdef USE_BUMPMAP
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pd=`#define PI 3.141592653589793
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
} // validated`,Id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ld=`vec3 transformedNormal = objectNormal;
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
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Od="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kd=`#ifdef USE_GRADIENTMAP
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
}`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$d=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jd=`uniform bool receiveShadow;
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
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rf=`PhysicalMaterial material;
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
#endif`,of=`struct PhysicalMaterial {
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
}`,af=`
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,lf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_f=`#if defined( USE_POINTS_UV )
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
#endif`,vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wf=`#ifdef USE_MORPHTARGETS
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
#endif`,Tf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ef=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pf=`#ifdef USE_NORMALMAP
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
#endif`,If=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Df=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ff=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Of=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qf=`float getShadowMask() {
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
}`,Yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,Zf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$f=`#ifdef USE_SKINNING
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
#endif`,Jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ep=`#ifdef USE_TRANSMISSION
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
#endif`,np=`#ifdef USE_TRANSMISSION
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cp=`uniform sampler2D t2D;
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`#include <common>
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
}`,pp=`#if DEPTH_PACKING == 3200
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
}`,mp=`#define DISTANCE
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
}`,gp=`#define DISTANCE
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`uniform float scale;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,Sp=`uniform vec3 diffuse;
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
}`,wp=`#define LAMBERT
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
}`,Tp=`#define LAMBERT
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
}`,bp=`#define MATCAP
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
}`,Ep=`#define MATCAP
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
}`,Cp=`#define NORMAL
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
}`,Ap=`#define NORMAL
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
}`,Rp=`#define PHONG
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
}`,Pp=`#define PHONG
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
}`,Ip=`#define STANDARD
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
}`,Lp=`#define STANDARD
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
}`,Np=`#define TOON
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
}`,Dp=`#define TOON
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
}`,Up=`uniform float size;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Op=`#include <common>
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
}`,Bp=`uniform vec3 color;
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
}`,zp=`uniform float rotation;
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
}`,kp=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:ad,alphahash_pars_fragment:cd,alphamap_fragment:ld,alphamap_pars_fragment:hd,alphatest_fragment:ud,alphatest_pars_fragment:dd,aomap_fragment:fd,aomap_pars_fragment:pd,batching_pars_vertex:md,batching_vertex:gd,begin_vertex:_d,beginnormal_vertex:vd,bsdfs:xd,iridescence_fragment:Md,bumpmap_pars_fragment:yd,clipping_planes_fragment:Sd,clipping_planes_pars_fragment:wd,clipping_planes_pars_vertex:Td,clipping_planes_vertex:bd,color_fragment:Ed,color_pars_fragment:Cd,color_pars_vertex:Ad,color_vertex:Rd,common:Pd,cube_uv_reflection_fragment:Id,defaultnormal_vertex:Ld,displacementmap_pars_vertex:Nd,displacementmap_vertex:Dd,emissivemap_fragment:Ud,emissivemap_pars_fragment:Fd,colorspace_fragment:Od,colorspace_pars_fragment:Bd,envmap_fragment:zd,envmap_common_pars_fragment:kd,envmap_pars_fragment:Hd,envmap_pars_vertex:Vd,envmap_physical_pars_fragment:Qd,envmap_vertex:Gd,fog_vertex:Wd,fog_pars_vertex:Xd,fog_fragment:qd,fog_pars_fragment:Yd,gradientmap_pars_fragment:Kd,lightmap_pars_fragment:Zd,lights_lambert_fragment:$d,lights_lambert_pars_fragment:Jd,lights_pars_begin:jd,lights_toon_fragment:tf,lights_toon_pars_fragment:ef,lights_phong_fragment:nf,lights_phong_pars_fragment:sf,lights_physical_fragment:rf,lights_physical_pars_fragment:of,lights_fragment_begin:af,lights_fragment_maps:cf,lights_fragment_end:lf,logdepthbuf_fragment:hf,logdepthbuf_pars_fragment:uf,logdepthbuf_pars_vertex:df,logdepthbuf_vertex:ff,map_fragment:pf,map_pars_fragment:mf,map_particle_fragment:gf,map_particle_pars_fragment:_f,metalnessmap_fragment:vf,metalnessmap_pars_fragment:xf,morphinstance_vertex:Mf,morphcolor_vertex:yf,morphnormal_vertex:Sf,morphtarget_pars_vertex:wf,morphtarget_vertex:Tf,normal_fragment_begin:bf,normal_fragment_maps:Ef,normal_pars_fragment:Cf,normal_pars_vertex:Af,normal_vertex:Rf,normalmap_pars_fragment:Pf,clearcoat_normal_fragment_begin:If,clearcoat_normal_fragment_maps:Lf,clearcoat_pars_fragment:Nf,iridescence_pars_fragment:Df,opaque_fragment:Uf,packing:Ff,premultiplied_alpha_fragment:Of,project_vertex:Bf,dithering_fragment:zf,dithering_pars_fragment:kf,roughnessmap_fragment:Hf,roughnessmap_pars_fragment:Vf,shadowmap_pars_fragment:Gf,shadowmap_pars_vertex:Wf,shadowmap_vertex:Xf,shadowmask_pars_fragment:qf,skinbase_vertex:Yf,skinning_pars_vertex:Kf,skinning_vertex:Zf,skinnormal_vertex:$f,specularmap_fragment:Jf,specularmap_pars_fragment:jf,tonemapping_fragment:Qf,tonemapping_pars_fragment:tp,transmission_fragment:ep,transmission_pars_fragment:np,uv_pars_fragment:ip,uv_pars_vertex:sp,uv_vertex:rp,worldpos_vertex:op,background_vert:ap,background_frag:cp,backgroundCube_vert:lp,backgroundCube_frag:hp,cube_vert:up,cube_frag:dp,depth_vert:fp,depth_frag:pp,distanceRGBA_vert:mp,distanceRGBA_frag:gp,equirect_vert:_p,equirect_frag:vp,linedashed_vert:xp,linedashed_frag:Mp,meshbasic_vert:yp,meshbasic_frag:Sp,meshlambert_vert:wp,meshlambert_frag:Tp,meshmatcap_vert:bp,meshmatcap_frag:Ep,meshnormal_vert:Cp,meshnormal_frag:Ap,meshphong_vert:Rp,meshphong_frag:Pp,meshphysical_vert:Ip,meshphysical_frag:Lp,meshtoon_vert:Np,meshtoon_frag:Dp,points_vert:Up,points_frag:Fp,shadow_vert:Op,shadow_frag:Bp,sprite_vert:zp,sprite_frag:kp},St={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},xn={basic:{uniforms:qe([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:qe([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Ut(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:qe([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:qe([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:qe([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Ut(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:qe([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:qe([St.points,St.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:qe([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:qe([St.common,St.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:qe([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:qe([St.sprite,St.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:qe([St.common,St.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:qe([St.lights,St.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};xn.physical={uniforms:qe([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const js={r:0,b:0,g:0},ei=new Tn,Hp=new pe;function Vp(s,t,e,n,i,r,o){const a=new Ut(0);let c=r===!0?0:1,l,h,f=null,m=0,u=null;function p(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const S=p(x);S===null?d(a,c):S&&S.isColor&&(d(S,1),v=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,v){const S=p(v);S&&(S.isCubeTexture||S.mapping===xr)?(h===void 0&&(h=new I(new ie(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Zi(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,R,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ei.copy(v.backgroundRotation),ei.x*=-1,ei.y*=-1,ei.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hp.makeRotationFromEuler(ei)),h.material.toneMapped=ae.getTransfer(S.colorSpace)!==ge,(f!==S||m!==S.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,f=S,m=S.version,u=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new I(new Me(2,2),new tn({name:"BackgroundMaterial",uniforms:Zi(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ae.getTransfer(S.colorSpace)!==ge,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||m!==S.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,f=S,m=S.version,u=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,v){x.getRGB(js,vl(s)),n.buffers.color.setClear(js.r,js.g,js.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(a,c)},render:_,addToRenderList:g,dispose:M}}function Gp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=m(null);let r=i,o=!1;function a(w,F,K,Z,X){let at=!1;const tt=f(Z,K,F);r!==tt&&(r=tt,l(r.object)),at=u(w,Z,K,X),at&&p(w,Z,K,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(at||o)&&(o=!1,v(w,F,K,Z),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function f(w,F,K){const Z=K.wireframe===!0;let X=n[w.id];X===void 0&&(X={},n[w.id]=X);let at=X[F.id];at===void 0&&(at={},X[F.id]=at);let tt=at[Z];return tt===void 0&&(tt=m(c()),at[Z]=tt),tt}function m(w){const F=[],K=[],Z=[];for(let X=0;X<e;X++)F[X]=0,K[X]=0,Z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:K,attributeDivisors:Z,object:w,attributes:{},index:null}}function u(w,F,K,Z){const X=r.attributes,at=F.attributes;let tt=0;const mt=K.getAttributes();for(const W in mt)if(mt[W].location>=0){const Mt=X[W];let At=at[W];if(At===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(At=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(At=w.instanceColor)),Mt===void 0||Mt.attribute!==At||At&&Mt.data!==At.data)return!0;tt++}return r.attributesNum!==tt||r.index!==Z}function p(w,F,K,Z){const X={},at=F.attributes;let tt=0;const mt=K.getAttributes();for(const W in mt)if(mt[W].location>=0){let Mt=at[W];Mt===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(Mt=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(Mt=w.instanceColor));const At={};At.attribute=Mt,Mt&&Mt.data&&(At.data=Mt.data),X[W]=At,tt++}r.attributes=X,r.attributesNum=tt,r.index=Z}function _(){const w=r.newAttributes;for(let F=0,K=w.length;F<K;F++)w[F]=0}function g(w){d(w,0)}function d(w,F){const K=r.newAttributes,Z=r.enabledAttributes,X=r.attributeDivisors;K[w]=1,Z[w]===0&&(s.enableVertexAttribArray(w),Z[w]=1),X[w]!==F&&(s.vertexAttribDivisor(w,F),X[w]=F)}function M(){const w=r.newAttributes,F=r.enabledAttributes;for(let K=0,Z=F.length;K<Z;K++)F[K]!==w[K]&&(s.disableVertexAttribArray(K),F[K]=0)}function x(w,F,K,Z,X,at,tt){tt===!0?s.vertexAttribIPointer(w,F,K,X,at):s.vertexAttribPointer(w,F,K,Z,X,at)}function v(w,F,K,Z){_();const X=Z.attributes,at=K.getAttributes(),tt=F.defaultAttributeValues;for(const mt in at){const W=at[mt];if(W.location>=0){let dt=X[mt];if(dt===void 0&&(mt==="instanceMatrix"&&w.instanceMatrix&&(dt=w.instanceMatrix),mt==="instanceColor"&&w.instanceColor&&(dt=w.instanceColor)),dt!==void 0){const Mt=dt.normalized,At=dt.itemSize,Ht=t.get(dt);if(Ht===void 0)continue;const te=Ht.buffer,it=Ht.type,j=Ht.bytesPerElement,rt=it===s.INT||it===s.UNSIGNED_INT||dt.gpuType===da;if(dt.isInterleavedBufferAttribute){const et=dt.data,Nt=et.stride,Zt=dt.offset;if(et.isInstancedInterleavedBuffer){for(let Rt=0;Rt<W.locationSize;Rt++)d(W.location+Rt,et.meshPerAttribute);w.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)g(W.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,te);for(let Rt=0;Rt<W.locationSize;Rt++)x(W.location+Rt,At/W.locationSize,it,Mt,Nt*j,(Zt+At/W.locationSize*Rt)*j,rt)}else{if(dt.isInstancedBufferAttribute){for(let et=0;et<W.locationSize;et++)d(W.location+et,dt.meshPerAttribute);w.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let et=0;et<W.locationSize;et++)g(W.location+et);s.bindBuffer(s.ARRAY_BUFFER,te);for(let et=0;et<W.locationSize;et++)x(W.location+et,At/W.locationSize,it,Mt,At*j,At/W.locationSize*et*j,rt)}}else if(tt!==void 0){const Mt=tt[mt];if(Mt!==void 0)switch(Mt.length){case 2:s.vertexAttrib2fv(W.location,Mt);break;case 3:s.vertexAttrib3fv(W.location,Mt);break;case 4:s.vertexAttrib4fv(W.location,Mt);break;default:s.vertexAttrib1fv(W.location,Mt)}}}}M()}function S(){N();for(const w in n){const F=n[w];for(const K in F){const Z=F[K];for(const X in Z)h(Z[X].object),delete Z[X];delete F[K]}delete n[w]}}function y(w){if(n[w.id]===void 0)return;const F=n[w.id];for(const K in F){const Z=F[K];for(const X in Z)h(Z[X].object),delete Z[X];delete F[K]}delete n[w.id]}function R(w){for(const F in n){const K=n[F];if(K[w.id]===void 0)continue;const Z=K[w.id];for(const X in Z)h(Z[X].object),delete Z[X];delete K[w.id]}}function N(){b(),o=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:N,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function Wp(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(s.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];e.update(u,n,1)}function c(l,h,f,m){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)o(l[p],h[p],m[p]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,m,0,f);let p=0;for(let _=0;_<f;_++)p+=h[_]*m[_];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Xp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==mn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const N=R===xs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Bn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Sn&&!N)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:m,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:S,maxSamples:y}}function qp(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new si,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){const u=f.length!==0||m||n!==0||i;return i=m,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){e=h(f,m,0)},this.setState=function(f,m,u){const p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,d=s.get(f);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{const M=r?0:n,x=M*4;let v=d.clippingState||null;c.value=v,v=h(p,m,x,u);for(let S=0;S!==x;++S)v[S]=e[S];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,m,u,p){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=c.value,p!==!0||g===null){const d=u+_*4,M=m.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<d)&&(g=new Float32Array(d));for(let x=0,v=u;x!==_;++x,v+=4)o.copy(f[x]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Yp(s){let t=new WeakMap;function e(o,a){return a===Po?o.mapping=Wi:a===Io&&(o.mapping=Xi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Po||a===Io)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new cu(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Bi=4,Tc=[.125,.215,.35,.446,.526,.582],ci=20,so=new Ul,bc=new Ut;let ro=null,oo=0,ao=0,co=!1;const ri=(1+Math.sqrt(5))/2,Ui=1/ri,Ec=[new E(-ri,Ui,0),new E(ri,Ui,0),new E(-Ui,0,ri),new E(Ui,0,ri),new E(0,ri,-Ui),new E(0,ri,Ui),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],Kp=new E;class Cc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=Kp}=r;ro=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ro,oo,ao),this._renderer.xr.enabled=co,t.scissorTest=!1,Qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Wi||t.mapping===Xi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ro=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:xs,format:mn,colorSpace:Ki,depthBuffer:!1},i=Ac(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ac(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zp(r)),this._blurMaterial=$p(r,t,e)}return i}_compileMaterial(t){const e=new I(this._lodPlanes[0],t);this._renderer.compile(e,so)}_sceneToCubeUV(t,e,n,i,r){const c=new rn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,u=f.toneMapping;f.getClearColor(bc),f.toneMapping=Kn,f.autoClear=!1;const p=new ue({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),_=new I(new ie,p);let g=!1;const d=t.background;d?d.isColor&&(p.color.copy(d),t.background=null,g=!0):(p.color.copy(bc),g=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const v=this._cubeSize;Qs(i,x*v,M>2?v:0,v,v),f.setRenderTarget(i),g&&f.render(_,c),f.render(t,c)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=u,f.autoClear=m,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Wi||t.mapping===Xi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rc());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new I(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Qs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,so)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ec[(i-r-1)%Ec.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new I(this._lodPlanes[i],l),m=l.uniforms,u=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ci-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):ci;g>ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ci}`);const d=[];let M=0;for(let R=0;R<ci;++R){const N=R/_,b=Math.exp(-N*N/2);d.push(b),R===0?M+=b:R<g&&(M+=2*b)}for(let R=0;R<d.length;R++)d[R]=d[R]/M;m.envMap.value=t.texture,m.samples.value=g,m.weights.value=d,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);const{_lodMax:x}=this;m.dTheta.value=p,m.mipInt.value=x-n;const v=this._sizeLods[i],S=3*v*(i>x-Bi?i-x+Bi:0),y=4*(this._cubeSize-v);Qs(e,S,y,3*v,2*v),c.setRenderTarget(e),c.render(f,so)}}function Zp(s){const t=[],e=[],n=[];let i=s;const r=s-Bi+1+Tc.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Bi?c=Tc[o-s+Bi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,f=1+l,m=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,p=6,_=3,g=2,d=1,M=new Float32Array(_*p*u),x=new Float32Array(g*p*u),v=new Float32Array(d*p*u);for(let y=0;y<u;y++){const R=y%3*2/3-1,N=y>2?0:-1,b=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];M.set(b,_*p*y),x.set(m,g*p*y);const w=[y,y,y,y,y,y];v.set(w,d*p*y)}const S=new Te;S.setAttribute("position",new cn(M,_)),S.setAttribute("uv",new cn(x,g)),S.setAttribute("faceIndex",new cn(v,d)),t.push(S),i>Bi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ac(s,t,e){const n=new di(s,t,e);return n.texture.mapping=xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function $p(s,t,e){const n=new Float32Array(ci),i=new E(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ca(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Rc(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ca(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Pc(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ca(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Ca(){return`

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
	`}function Jp(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Po||c===Io,h=c===Wi||c===Xi;if(l||h){let f=t.get(a);const m=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new Cc(s)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new Cc(s)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function jp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ii("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Qp(s,t,e,n){const i={},r=new WeakMap;function o(f){const m=f.target;m.index!==null&&t.remove(m.index);for(const p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete i[m.id];const u=r.get(m);u&&(t.remove(u),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(f,m){return i[m.id]===!0||(m.addEventListener("dispose",o),i[m.id]=!0,e.memory.geometries++),m}function c(f){const m=f.attributes;for(const u in m)t.update(m[u],s.ARRAY_BUFFER)}function l(f){const m=[],u=f.index,p=f.attributes.position;let _=0;if(u!==null){const M=u.array;_=u.version;for(let x=0,v=M.length;x<v;x+=3){const S=M[x+0],y=M[x+1],R=M[x+2];m.push(S,y,y,R,R,S)}}else if(p!==void 0){const M=p.array;_=p.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const S=x+0,y=x+1,R=x+2;m.push(S,y,y,R,R,S)}}else return;const g=new(dl(m)?_l:gl)(m,1);g.version=_;const d=r.get(f);d&&t.remove(d),r.set(f,g)}function h(f){const m=r.get(f);if(m){const u=f.index;u!==null&&m.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function t0(s,t,e){let n;function i(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,u){s.drawElements(n,u,r,m*o),e.update(u,n,1)}function l(m,u,p){p!==0&&(s.drawElementsInstanced(n,u,r,m*o,p),e.update(u,n,p))}function h(m,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,p);let g=0;for(let d=0;d<p;d++)g+=u[d];e.update(g,n,1)}function f(m,u,p,_){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<m.length;d++)l(m[d]/o,u[d],_[d]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,m,0,_,0,p);let d=0;for(let M=0;M<p;M++)d+=u[M]*_[M];e.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function e0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function n0(s,t,e){const n=new WeakMap,i=new xe;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let m=n.get(a);if(m===void 0||m.count!==f){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};m!==void 0&&m.texture.dispose();const u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;u===!0&&(x=1),p===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const y=new Float32Array(v*S*4*f),R=new fl(y,v,S,f);R.type=Sn,R.needsUpdate=!0;const N=x*4;for(let w=0;w<f;w++){const F=g[w],K=d[w],Z=M[w],X=v*S*4*w;for(let at=0;at<F.count;at++){const tt=at*N;u===!0&&(i.fromBufferAttribute(F,at),y[X+tt+0]=i.x,y[X+tt+1]=i.y,y[X+tt+2]=i.z,y[X+tt+3]=0),p===!0&&(i.fromBufferAttribute(K,at),y[X+tt+4]=i.x,y[X+tt+5]=i.y,y[X+tt+6]=i.z,y[X+tt+7]=0),_===!0&&(i.fromBufferAttribute(Z,at),y[X+tt+8]=i.x,y[X+tt+9]=i.y,y[X+tt+10]=i.z,y[X+tt+11]=Z.itemSize===4?i.w:1)}}m={count:f,texture:R,size:new Y(v,S)},n.set(a,m),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<l.length;_++)u+=l[_];const p=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}return{update:r}}function i0(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(i.get(f)!==l&&(t.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const m=c.skeleton;i.get(m)!==l&&(m.update(),i.set(m,l))}return f}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Ol=new Oe,Ic=new Tl(1,1),Bl=new fl,zl=new Xh,kl=new Ml,Lc=[],Nc=[],Dc=new Float32Array(16),Uc=new Float32Array(9),Fc=new Float32Array(4);function Ji(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Lc[i];if(r===void 0&&(r=new Float32Array(i),Lc[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function wr(s,t){let e=Nc[t];e===void 0&&(e=new Int32Array(t),Nc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function s0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function r0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function o0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function a0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function c0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,n))return;Fc.set(n),s.uniformMatrix2fv(this.addr,!1,Fc),Ne(e,n)}}function l0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,n))return;Uc.set(n),s.uniformMatrix3fv(this.addr,!1,Uc),Ne(e,n)}}function h0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,n))return;Dc.set(n),s.uniformMatrix4fv(this.addr,!1,Dc),Ne(e,n)}}function u0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function d0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function f0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function p0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function m0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function g0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function _0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function v0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function x0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ic.compareFunction=ul,r=Ic):r=Ol,e.setTexture2D(t||r,i)}function M0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zl,i)}function y0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||kl,i)}function S0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Bl,i)}function w0(s){switch(s){case 5126:return s0;case 35664:return r0;case 35665:return o0;case 35666:return a0;case 35674:return c0;case 35675:return l0;case 35676:return h0;case 5124:case 35670:return u0;case 35667:case 35671:return d0;case 35668:case 35672:return f0;case 35669:case 35673:return p0;case 5125:return m0;case 36294:return g0;case 36295:return _0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return S0}}function T0(s,t){s.uniform1fv(this.addr,t)}function b0(s,t){const e=Ji(t,this.size,2);s.uniform2fv(this.addr,e)}function E0(s,t){const e=Ji(t,this.size,3);s.uniform3fv(this.addr,e)}function C0(s,t){const e=Ji(t,this.size,4);s.uniform4fv(this.addr,e)}function A0(s,t){const e=Ji(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function R0(s,t){const e=Ji(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function P0(s,t){const e=Ji(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function I0(s,t){s.uniform1iv(this.addr,t)}function L0(s,t){s.uniform2iv(this.addr,t)}function N0(s,t){s.uniform3iv(this.addr,t)}function D0(s,t){s.uniform4iv(this.addr,t)}function U0(s,t){s.uniform1uiv(this.addr,t)}function F0(s,t){s.uniform2uiv(this.addr,t)}function O0(s,t){s.uniform3uiv(this.addr,t)}function B0(s,t){s.uniform4uiv(this.addr,t)}function z0(s,t,e){const n=this.cache,i=t.length,r=wr(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Ol,r[o])}function k0(s,t,e){const n=this.cache,i=t.length,r=wr(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||zl,r[o])}function H0(s,t,e){const n=this.cache,i=t.length,r=wr(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||kl,r[o])}function V0(s,t,e){const n=this.cache,i=t.length,r=wr(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Bl,r[o])}function G0(s){switch(s){case 5126:return T0;case 35664:return b0;case 35665:return E0;case 35666:return C0;case 35674:return A0;case 35675:return R0;case 35676:return P0;case 5124:case 35670:return I0;case 35667:case 35671:return L0;case 35668:case 35672:return N0;case 35669:case 35673:return D0;case 5125:return U0;case 36294:return F0;case 36295:return O0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return z0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return V0}}class W0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w0(e.type)}}class X0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G0(e.type)}}class q0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const lo=/(\w+)(\])?(\[|\.)?/g;function Oc(s,t){s.seq.push(t),s.map[t.id]=t}function Y0(s,t,e){const n=s.name,i=n.length;for(lo.lastIndex=0;;){const r=lo.exec(n),o=lo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Oc(e,l===void 0?new W0(a,s,t):new X0(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new q0(a),Oc(e,f)),e=f}}}class hr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Y0(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Bc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const K0=37297;let Z0=0;function $0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const zc=new Kt;function J0(s){ae._getMatrix(zc,ae.workingColorSpace,s);const t=`mat3( ${zc.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case ur:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function kc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+$0(s.getShaderSource(t),o)}else return i}function j0(s,t){const e=J0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Q0(s,t){let e;switch(t){case _h:e="Linear";break;case vh:e="Reinhard";break;case xh:e="Cineon";break;case Mh:e="ACESFilmic";break;case Sh:e="AgX";break;case wh:e="Neutral";break;case yh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const tr=new E;function tm(){ae.getLuminanceCoefficients(tr);const s=tr.x.toFixed(4),t=tr.y.toFixed(4),e=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function em(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(us).join(`
`)}function nm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function im(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function us(s){return s!==""}function Hc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ha(s){return s.replace(sm,om)}const rm=new Map;function om(s,t){let e=$t[t];if(e===void 0){const n=rm.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ha(e)}const am=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(s){return s.replace(am,cm)}function cm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Wc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function lm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Qc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===$l?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ln&&(t="SHADOWMAP_TYPE_VSM"),t}function hm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Wi:case Xi:t="ENVMAP_TYPE_CUBE";break;case xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function um(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Xi:t="ENVMAP_MODE_REFRACTION";break}return t}function dm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case tl:t="ENVMAP_BLENDING_MULTIPLY";break;case mh:t="ENVMAP_BLENDING_MIX";break;case gh:t="ENVMAP_BLENDING_ADD";break}return t}function fm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function pm(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=lm(e),l=hm(e),h=um(e),f=dm(e),m=fm(e),u=em(e),p=nm(r),_=i.createProgram();let g,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(us).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(us).join(`
`),d.length>0&&(d+=`
`)):(g=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(us).join(`
`),d=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Kn?Q0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,j0("linearToOutputTexel",e.outputColorSpace),tm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(us).join(`
`)),o=ha(o),o=Hc(o,e),o=Vc(o,e),a=ha(a),a=Hc(a,e),a=Vc(a,e),o=Gc(o),a=Gc(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Ba?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ba?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=M+g+o,v=M+d+a,S=Bc(i,i.VERTEX_SHADER,x),y=Bc(i,i.FRAGMENT_SHADER,v);i.attachShader(_,S),i.attachShader(_,y),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(F){if(s.debug.checkShaderErrors){const K=i.getProgramInfoLog(_).trim(),Z=i.getShaderInfoLog(S).trim(),X=i.getShaderInfoLog(y).trim();let at=!0,tt=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(at=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,S,y);else{const mt=kc(i,S,"vertex"),W=kc(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+K+`
`+mt+`
`+W)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(Z===""||X==="")&&(tt=!1);tt&&(F.diagnostics={runnable:at,programLog:K,vertexShader:{log:Z,prefix:g},fragmentShader:{log:X,prefix:d}})}i.deleteShader(S),i.deleteShader(y),N=new hr(i,_),b=im(i,_)}let N;this.getUniforms=function(){return N===void 0&&R(this),N};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(_,K0)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Z0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=y,this}let mm=0;class gm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new _m(t),e.set(t,n)),n}}class _m{constructor(t){this.id=mm++,this.code=t,this.usedTimes=0}}function vm(s,t,e,n,i,r,o){const a=new pl,c=new gm,l=new Set,h=[],f=i.logarithmicDepthBuffer,m=i.vertexTextures;let u=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,w,F,K,Z){const X=K.fog,at=Z.geometry,tt=b.isMeshStandardMaterial?K.environment:null,mt=(b.isMeshStandardMaterial?e:t).get(b.envMap||tt),W=mt&&mt.mapping===xr?mt.image.height:null,dt=p[b.type];b.precision!==null&&(u=i.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const Mt=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,At=Mt!==void 0?Mt.length:0;let Ht=0;at.morphAttributes.position!==void 0&&(Ht=1),at.morphAttributes.normal!==void 0&&(Ht=2),at.morphAttributes.color!==void 0&&(Ht=3);let te,it,j,rt;if(dt){const Vt=xn[dt];te=Vt.vertexShader,it=Vt.fragmentShader}else te=b.vertexShader,it=b.fragmentShader,c.update(b),j=c.getVertexShaderID(b),rt=c.getFragmentShaderID(b);const et=s.getRenderTarget(),Nt=s.state.buffers.depth.getReversed(),Zt=Z.isInstancedMesh===!0,Rt=Z.isBatchedMesh===!0,jt=!!b.map,ut=!!b.matcap,ct=!!mt,D=!!b.aoMap,It=!!b.lightMap,ft=!!b.bumpMap,xt=!!b.normalMap,_t=!!b.displacementMap,Bt=!!b.emissiveMap,yt=!!b.metalnessMap,L=!!b.roughnessMap,T=b.anisotropy>0,q=b.clearcoat>0,nt=b.dispersion>0,lt=b.iridescence>0,Q=b.sheen>0,Et=b.transmission>0,vt=T&&!!b.anisotropyMap,Tt=q&&!!b.clearcoatMap,Xt=q&&!!b.clearcoatNormalMap,pt=q&&!!b.clearcoatRoughnessMap,Ct=lt&&!!b.iridescenceMap,Dt=lt&&!!b.iridescenceThicknessMap,ot=Q&&!!b.sheenColorMap,C=Q&&!!b.sheenRoughnessMap,U=!!b.specularMap,O=!!b.specularColorMap,G=!!b.specularIntensityMap,P=Et&&!!b.transmissionMap,z=Et&&!!b.thicknessMap,B=!!b.gradientMap,k=!!b.alphaMap,st=b.alphaTest>0,ht=!!b.alphaHash,wt=!!b.extensions;let Qt=Kn;b.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Qt=s.toneMapping);const ne={shaderID:dt,shaderType:b.type,shaderName:b.name,vertexShader:te,fragmentShader:it,defines:b.defines,customVertexShaderID:j,customFragmentShaderID:rt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Rt,batchingColor:Rt&&Z._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&Z.instanceColor!==null,instancingMorph:Zt&&Z.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Ki,alphaToCoverage:!!b.alphaToCoverage,map:jt,matcap:ut,envMap:ct,envMapMode:ct&&mt.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:It,bumpMap:ft,normalMap:xt,displacementMap:m&&_t,emissiveMap:Bt,normalMapObjectSpace:xt&&b.normalMapType===Ch,normalMapTangentSpace:xt&&b.normalMapType===xa,metalnessMap:yt,roughnessMap:L,anisotropy:T,anisotropyMap:vt,clearcoat:q,clearcoatMap:Tt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:pt,dispersion:nt,iridescence:lt,iridescenceMap:Ct,iridescenceThicknessMap:Dt,sheen:Q,sheenColorMap:ot,sheenRoughnessMap:C,specularMap:U,specularColorMap:O,specularIntensityMap:G,transmission:Et,transmissionMap:P,thicknessMap:z,gradientMap:B,opaque:b.transparent===!1&&b.blending===zi&&b.alphaToCoverage===!1,alphaMap:k,alphaTest:st,alphaHash:ht,combine:b.combine,mapUv:jt&&_(b.map.channel),aoMapUv:D&&_(b.aoMap.channel),lightMapUv:It&&_(b.lightMap.channel),bumpMapUv:ft&&_(b.bumpMap.channel),normalMapUv:xt&&_(b.normalMap.channel),displacementMapUv:_t&&_(b.displacementMap.channel),emissiveMapUv:Bt&&_(b.emissiveMap.channel),metalnessMapUv:yt&&_(b.metalnessMap.channel),roughnessMapUv:L&&_(b.roughnessMap.channel),anisotropyMapUv:vt&&_(b.anisotropyMap.channel),clearcoatMapUv:Tt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:C&&_(b.sheenRoughnessMap.channel),specularMapUv:U&&_(b.specularMap.channel),specularColorMapUv:O&&_(b.specularColorMap.channel),specularIntensityMapUv:G&&_(b.specularIntensityMap.channel),transmissionMapUv:P&&_(b.transmissionMap.channel),thicknessMapUv:z&&_(b.thicknessMap.channel),alphaMapUv:k&&_(b.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(xt||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!at.attributes.uv&&(jt||k),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Nt,skinning:Z.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Ht,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:Qt,decodeVideoTexture:jt&&b.map.isVideoTexture===!0&&ae.getTransfer(b.map.colorSpace)===ge,decodeVideoTextureEmissive:Bt&&b.emissiveMap.isVideoTexture===!0&&ae.getTransfer(b.emissiveMap.colorSpace)===ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fe,flipSided:b.side===Ve,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:wt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&b.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function d(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const F in b.defines)w.push(F),w.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(M(w,b),x(w,b),w.push(s.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function M(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function x(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const w=p[b.type];let F;if(w){const K=xn[w];F=su.clone(K.uniforms)}else F=b.uniforms;return F}function S(b,w){let F;for(let K=0,Z=h.length;K<Z;K++){const X=h[K];if(X.cacheKey===w){F=X,++F.usedTimes;break}}return F===void 0&&(F=new pm(s,w,b,r),h.push(F)),F}function y(b){if(--b.usedTimes===0){const w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function R(b){c.remove(b)}function N(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:R,programs:h,dispose:N}}function xm(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Mm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Xc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function qc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f,m,u,p,_,g){let d=s[t];return d===void 0?(d={id:f.id,object:f,geometry:m,material:u,groupOrder:p,renderOrder:f.renderOrder,z:_,group:g},s[t]=d):(d.id=f.id,d.object=f,d.geometry=m,d.material=u,d.groupOrder=p,d.renderOrder=f.renderOrder,d.z=_,d.group=g),t++,d}function a(f,m,u,p,_,g){const d=o(f,m,u,p,_,g);u.transmission>0?n.push(d):u.transparent===!0?i.push(d):e.push(d)}function c(f,m,u,p,_,g){const d=o(f,m,u,p,_,g);u.transmission>0?n.unshift(d):u.transparent===!0?i.unshift(d):e.unshift(d)}function l(f,m){e.length>1&&e.sort(f||Mm),n.length>1&&n.sort(m||Xc),i.length>1&&i.sort(m||Xc)}function h(){for(let f=t,m=s.length;f<m;f++){const u=s[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function ym(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new qc,s.set(n,[o])):i>=r.length?(o=new qc,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Sm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new Ut};break;case"SpotLight":e={position:new E,direction:new E,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new E,halfWidth:new E,halfHeight:new E};break}return s[t.id]=e,e}}}function wm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Tm=0;function bm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Em(s){const t=new Sm,e=wm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new E);const i=new E,r=new pe,o=new pe;function a(l){let h=0,f=0,m=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,p=0,_=0,g=0,d=0,M=0,x=0,v=0,S=0,y=0,R=0;l.sort(bm);for(let b=0,w=l.length;b<w;b++){const F=l[b],K=F.color,Z=F.intensity,X=F.distance,at=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=K.r*Z,f+=K.g*Z,m+=K.b*Z;else if(F.isLightProbe){for(let tt=0;tt<9;tt++)n.probe[tt].addScaledVector(F.sh.coefficients[tt],Z);R++}else if(F.isDirectionalLight){const tt=t.get(F);if(tt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const mt=F.shadow,W=e.get(F);W.shadowIntensity=mt.intensity,W.shadowBias=mt.bias,W.shadowNormalBias=mt.normalBias,W.shadowRadius=mt.radius,W.shadowMapSize=mt.mapSize,n.directionalShadow[u]=W,n.directionalShadowMap[u]=at,n.directionalShadowMatrix[u]=F.shadow.matrix,M++}n.directional[u]=tt,u++}else if(F.isSpotLight){const tt=t.get(F);tt.position.setFromMatrixPosition(F.matrixWorld),tt.color.copy(K).multiplyScalar(Z),tt.distance=X,tt.coneCos=Math.cos(F.angle),tt.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),tt.decay=F.decay,n.spot[_]=tt;const mt=F.shadow;if(F.map&&(n.spotLightMap[S]=F.map,S++,mt.updateMatrices(F),F.castShadow&&y++),n.spotLightMatrix[_]=mt.matrix,F.castShadow){const W=e.get(F);W.shadowIntensity=mt.intensity,W.shadowBias=mt.bias,W.shadowNormalBias=mt.normalBias,W.shadowRadius=mt.radius,W.shadowMapSize=mt.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=at,v++}_++}else if(F.isRectAreaLight){const tt=t.get(F);tt.color.copy(K).multiplyScalar(Z),tt.halfWidth.set(F.width*.5,0,0),tt.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=tt,g++}else if(F.isPointLight){const tt=t.get(F);if(tt.color.copy(F.color).multiplyScalar(F.intensity),tt.distance=F.distance,tt.decay=F.decay,F.castShadow){const mt=F.shadow,W=e.get(F);W.shadowIntensity=mt.intensity,W.shadowBias=mt.bias,W.shadowNormalBias=mt.normalBias,W.shadowRadius=mt.radius,W.shadowMapSize=mt.mapSize,W.shadowCameraNear=mt.camera.near,W.shadowCameraFar=mt.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=at,n.pointShadowMatrix[p]=F.shadow.matrix,x++}n.point[p]=tt,p++}else if(F.isHemisphereLight){const tt=t.get(F);tt.skyColor.copy(F.color).multiplyScalar(Z),tt.groundColor.copy(F.groundColor).multiplyScalar(Z),n.hemi[d]=tt,d++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=m;const N=n.hash;(N.directionalLength!==u||N.pointLength!==p||N.spotLength!==_||N.rectAreaLength!==g||N.hemiLength!==d||N.numDirectionalShadows!==M||N.numPointShadows!==x||N.numSpotShadows!==v||N.numSpotMaps!==S||N.numLightProbes!==R)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+S-y,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=R,N.directionalLength=u,N.pointLength=p,N.spotLength=_,N.rectAreaLength=g,N.hemiLength=d,N.numDirectionalShadows=M,N.numPointShadows=x,N.numSpotShadows=v,N.numSpotMaps=S,N.numLightProbes=R,n.version=Tm++)}function c(l,h){let f=0,m=0,u=0,p=0,_=0;const g=h.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){const x=l[d];if(x.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(x.isSpotLight){const v=n.spot[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(x.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const v=n.point[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),m++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Yc(s){const t=new Em(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Cm(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Yc(s),t.set(i,[a])):r>=o.length?(a=new Yc(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Am=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rm=`uniform sampler2D shadow_pass;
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
}`;function Pm(s,t,e){let n=new Sa;const i=new Y,r=new Y,o=new xe,a=new Ju({depthPacking:Eh}),c=new ju,l={},h=e.maxTextureSize,f={[On]:Ve,[Ve]:On,[fe]:fe},m=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Y},radius:{value:4}},vertexShader:Am,fragmentShader:Rm}),u=m.clone();u.defines.HORIZONTAL_PASS=1;const p=new Te;p.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new I(p,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qc;let d=this.type;this.render=function(y,R,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;const b=s.getRenderTarget(),w=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),K=s.state;K.setBlending(Yn),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const Z=d!==Ln&&this.type===Ln,X=d===Ln&&this.type!==Ln;for(let at=0,tt=y.length;at<tt;at++){const mt=y[at],W=mt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",mt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const dt=W.getFrameExtents();if(i.multiply(dt),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/dt.x),i.x=r.x*dt.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/dt.y),i.y=r.y*dt.y,W.mapSize.y=r.y)),W.map===null||Z===!0||X===!0){const At=this.type!==Ln?{minFilter:Qe,magFilter:Qe}:{};W.map!==null&&W.map.dispose(),W.map=new di(i.x,i.y,At),W.map.texture.name=mt.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const Mt=W.getViewportCount();for(let At=0;At<Mt;At++){const Ht=W.getViewport(At);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),K.viewport(o),W.updateMatrices(mt,At),n=W.getFrustum(),v(R,N,W.camera,mt,this.type)}W.isPointLightShadow!==!0&&this.type===Ln&&M(W,N),W.needsUpdate=!1}d=this.type,g.needsUpdate=!1,s.setRenderTarget(b,w,F)};function M(y,R){const N=t.update(_);m.defines.VSM_SAMPLES!==y.blurSamples&&(m.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,m.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new di(i.x,i.y)),m.uniforms.shadow_pass.value=y.map.texture,m.uniforms.resolution.value=y.mapSize,m.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(R,null,N,m,_,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(R,null,N,u,_,null)}function x(y,R,N,b){let w=null;const F=N.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(F!==void 0)w=F;else if(w=N.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const K=w.uuid,Z=R.uuid;let X=l[K];X===void 0&&(X={},l[K]=X);let at=X[Z];at===void 0&&(at=w.clone(),X[Z]=at,R.addEventListener("dispose",S)),w=at}if(w.visible=R.visible,w.wireframe=R.wireframe,b===Ln?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:f[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,N.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const K=s.properties.get(w);K.light=N}return w}function v(y,R,N,b,w){if(y.visible===!1)return;if(y.layers.test(R.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&w===Ln)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,y.matrixWorld);const Z=t.update(y),X=y.material;if(Array.isArray(X)){const at=Z.groups;for(let tt=0,mt=at.length;tt<mt;tt++){const W=at[tt],dt=X[W.materialIndex];if(dt&&dt.visible){const Mt=x(y,dt,b,w);y.onBeforeShadow(s,y,R,N,Z,Mt,W),s.renderBufferDirect(N,null,Z,Mt,y,W),y.onAfterShadow(s,y,R,N,Z,Mt,W)}}}else if(X.visible){const at=x(y,X,b,w);y.onBeforeShadow(s,y,R,N,Z,at,null),s.renderBufferDirect(N,null,Z,at,y,null),y.onAfterShadow(s,y,R,N,Z,at,null)}}const K=y.children;for(let Z=0,X=K.length;Z<X;Z++)v(K[Z],R,N,b,w)}function S(y){y.target.removeEventListener("dispose",S);for(const N in l){const b=l[N],w=y.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const Im={[wo]:To,[bo]:Ao,[Eo]:Ro,[Gi]:Co,[To]:wo,[Ao]:bo,[Ro]:Eo,[Co]:Gi};function Lm(s,t){function e(){let P=!1;const z=new xe;let B=null;const k=new xe(0,0,0,0);return{setMask:function(st){B!==st&&!P&&(s.colorMask(st,st,st,st),B=st)},setLocked:function(st){P=st},setClear:function(st,ht,wt,Qt,ne){ne===!0&&(st*=Qt,ht*=Qt,wt*=Qt),z.set(st,ht,wt,Qt),k.equals(z)===!1&&(s.clearColor(st,ht,wt,Qt),k.copy(z))},reset:function(){P=!1,B=null,k.set(-1,0,0,0)}}}function n(){let P=!1,z=!1,B=null,k=null,st=null;return{setReversed:function(ht){if(z!==ht){const wt=t.get("EXT_clip_control");z?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT);const Qt=st;st=null,this.setClear(Qt)}z=ht},getReversed:function(){return z},setTest:function(ht){ht?et(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(ht){B!==ht&&!P&&(s.depthMask(ht),B=ht)},setFunc:function(ht){if(z&&(ht=Im[ht]),k!==ht){switch(ht){case wo:s.depthFunc(s.NEVER);break;case To:s.depthFunc(s.ALWAYS);break;case bo:s.depthFunc(s.LESS);break;case Gi:s.depthFunc(s.LEQUAL);break;case Eo:s.depthFunc(s.EQUAL);break;case Co:s.depthFunc(s.GEQUAL);break;case Ao:s.depthFunc(s.GREATER);break;case Ro:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}k=ht}},setLocked:function(ht){P=ht},setClear:function(ht){st!==ht&&(z&&(ht=1-ht),s.clearDepth(ht),st=ht)},reset:function(){P=!1,B=null,k=null,st=null,z=!1}}}function i(){let P=!1,z=null,B=null,k=null,st=null,ht=null,wt=null,Qt=null,ne=null;return{setTest:function(Vt){P||(Vt?et(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(Vt){z!==Vt&&!P&&(s.stencilMask(Vt),z=Vt)},setFunc:function(Vt,re,Ee){(B!==Vt||k!==re||st!==Ee)&&(s.stencilFunc(Vt,re,Ee),B=Vt,k=re,st=Ee)},setOp:function(Vt,re,Ee){(ht!==Vt||wt!==re||Qt!==Ee)&&(s.stencilOp(Vt,re,Ee),ht=Vt,wt=re,Qt=Ee)},setLocked:function(Vt){P=Vt},setClear:function(Vt){ne!==Vt&&(s.clearStencil(Vt),ne=Vt)},reset:function(){P=!1,z=null,B=null,k=null,st=null,ht=null,wt=null,Qt=null,ne=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},f={},m=new WeakMap,u=[],p=null,_=!1,g=null,d=null,M=null,x=null,v=null,S=null,y=null,R=new Ut(0,0,0),N=0,b=!1,w=null,F=null,K=null,Z=null,X=null;const at=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let tt=!1,mt=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(W)[1]),tt=mt>=1):W.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),tt=mt>=2);let dt=null,Mt={};const At=s.getParameter(s.SCISSOR_BOX),Ht=s.getParameter(s.VIEWPORT),te=new xe().fromArray(At),it=new xe().fromArray(Ht);function j(P,z,B,k){const st=new Uint8Array(4),ht=s.createTexture();s.bindTexture(P,ht),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let wt=0;wt<B;wt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(z,0,s.RGBA,1,1,k,0,s.RGBA,s.UNSIGNED_BYTE,st):s.texImage2D(z+wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,st);return ht}const rt={};rt[s.TEXTURE_2D]=j(s.TEXTURE_2D,s.TEXTURE_2D,1),rt[s.TEXTURE_CUBE_MAP]=j(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[s.TEXTURE_2D_ARRAY]=j(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),rt[s.TEXTURE_3D]=j(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(s.DEPTH_TEST),o.setFunc(Gi),ft(!1),xt(Da),et(s.CULL_FACE),D(Yn);function et(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Nt(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Zt(P,z){return f[P]!==z?(s.bindFramebuffer(P,z),f[P]=z,P===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=z),P===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=z),!0):!1}function Rt(P,z){let B=u,k=!1;if(P){B=m.get(z),B===void 0&&(B=[],m.set(z,B));const st=P.textures;if(B.length!==st.length||B[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,wt=st.length;ht<wt;ht++)B[ht]=s.COLOR_ATTACHMENT0+ht;B.length=st.length,k=!0}}else B[0]!==s.BACK&&(B[0]=s.BACK,k=!0);k&&s.drawBuffers(B)}function jt(P){return p!==P?(s.useProgram(P),p=P,!0):!1}const ut={[oi]:s.FUNC_ADD,[jl]:s.FUNC_SUBTRACT,[Ql]:s.FUNC_REVERSE_SUBTRACT};ut[th]=s.MIN,ut[eh]=s.MAX;const ct={[nh]:s.ZERO,[ih]:s.ONE,[sh]:s.SRC_COLOR,[yo]:s.SRC_ALPHA,[hh]:s.SRC_ALPHA_SATURATE,[ch]:s.DST_COLOR,[oh]:s.DST_ALPHA,[rh]:s.ONE_MINUS_SRC_COLOR,[So]:s.ONE_MINUS_SRC_ALPHA,[lh]:s.ONE_MINUS_DST_COLOR,[ah]:s.ONE_MINUS_DST_ALPHA,[uh]:s.CONSTANT_COLOR,[dh]:s.ONE_MINUS_CONSTANT_COLOR,[fh]:s.CONSTANT_ALPHA,[ph]:s.ONE_MINUS_CONSTANT_ALPHA};function D(P,z,B,k,st,ht,wt,Qt,ne,Vt){if(P===Yn){_===!0&&(Nt(s.BLEND),_=!1);return}if(_===!1&&(et(s.BLEND),_=!0),P!==Jl){if(P!==g||Vt!==b){if((d!==oi||v!==oi)&&(s.blendEquation(s.FUNC_ADD),d=oi,v=oi),Vt)switch(P){case zi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case me:s.blendFunc(s.ONE,s.ONE);break;case Ua:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fa:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case zi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case me:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ua:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fa:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}M=null,x=null,S=null,y=null,R.set(0,0,0),N=0,g=P,b=Vt}return}st=st||z,ht=ht||B,wt=wt||k,(z!==d||st!==v)&&(s.blendEquationSeparate(ut[z],ut[st]),d=z,v=st),(B!==M||k!==x||ht!==S||wt!==y)&&(s.blendFuncSeparate(ct[B],ct[k],ct[ht],ct[wt]),M=B,x=k,S=ht,y=wt),(Qt.equals(R)===!1||ne!==N)&&(s.blendColor(Qt.r,Qt.g,Qt.b,ne),R.copy(Qt),N=ne),g=P,b=!1}function It(P,z){P.side===fe?Nt(s.CULL_FACE):et(s.CULL_FACE);let B=P.side===Ve;z&&(B=!B),ft(B),P.blending===zi&&P.transparent===!1?D(Yn):D(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);const k=P.stencilWrite;a.setTest(k),k&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Bt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?et(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ft(P){w!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),w=P)}function xt(P){P!==Kl?(et(s.CULL_FACE),P!==F&&(P===Da?s.cullFace(s.BACK):P===Zl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),F=P}function _t(P){P!==K&&(tt&&s.lineWidth(P),K=P)}function Bt(P,z,B){P?(et(s.POLYGON_OFFSET_FILL),(Z!==z||X!==B)&&(s.polygonOffset(z,B),Z=z,X=B)):Nt(s.POLYGON_OFFSET_FILL)}function yt(P){P?et(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function L(P){P===void 0&&(P=s.TEXTURE0+at-1),dt!==P&&(s.activeTexture(P),dt=P)}function T(P,z,B){B===void 0&&(dt===null?B=s.TEXTURE0+at-1:B=dt);let k=Mt[B];k===void 0&&(k={type:void 0,texture:void 0},Mt[B]=k),(k.type!==P||k.texture!==z)&&(dt!==B&&(s.activeTexture(B),dt=B),s.bindTexture(P,z||rt[P]),k.type=P,k.texture=z)}function q(){const P=Mt[dt];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function nt(){try{s.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function lt(){try{s.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{s.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Et(){try{s.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function vt(){try{s.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Tt(){try{s.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Xt(){try{s.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pt(){try{s.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ct(){try{s.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Dt(){try{s.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ot(P){te.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),te.copy(P))}function C(P){it.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),it.copy(P))}function U(P,z){let B=l.get(z);B===void 0&&(B=new WeakMap,l.set(z,B));let k=B.get(P);k===void 0&&(k=s.getUniformBlockIndex(z,P.name),B.set(P,k))}function O(P,z){const k=l.get(z).get(P);c.get(z)!==k&&(s.uniformBlockBinding(z,k,P.__bindingPointIndex),c.set(z,k))}function G(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},dt=null,Mt={},f={},m=new WeakMap,u=[],p=null,_=!1,g=null,d=null,M=null,x=null,v=null,S=null,y=null,R=new Ut(0,0,0),N=0,b=!1,w=null,F=null,K=null,Z=null,X=null,te.set(0,0,s.canvas.width,s.canvas.height),it.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:Nt,bindFramebuffer:Zt,drawBuffers:Rt,useProgram:jt,setBlending:D,setMaterial:It,setFlipSided:ft,setCullFace:xt,setLineWidth:_t,setPolygonOffset:Bt,setScissorTest:yt,activeTexture:L,bindTexture:T,unbindTexture:q,compressedTexImage2D:nt,compressedTexImage3D:lt,texImage2D:Ct,texImage3D:Dt,updateUBOMapping:U,uniformBlockBinding:O,texStorage2D:Xt,texStorage3D:pt,texSubImage2D:Q,texSubImage3D:Et,compressedTexSubImage2D:vt,compressedTexSubImage3D:Tt,scissor:ot,viewport:C,reset:G}}function Nm(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Y,h=new WeakMap;let f;const m=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,T){return u?new OffscreenCanvas(L,T):ms("canvas")}function _(L,T,q){let nt=1;const lt=yt(L);if((lt.width>q||lt.height>q)&&(nt=q/Math.max(lt.width,lt.height)),nt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Q=Math.floor(nt*lt.width),Et=Math.floor(nt*lt.height);f===void 0&&(f=p(Q,Et));const vt=T?p(Q,Et):f;return vt.width=Q,vt.height=Et,vt.getContext("2d").drawImage(L,0,0,Q,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Q+"x"+Et+")."),vt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),L;return L}function g(L){return L.generateMipmaps}function d(L){s.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(L,T,q,nt,lt=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Q=T;if(T===s.RED&&(q===s.FLOAT&&(Q=s.R32F),q===s.HALF_FLOAT&&(Q=s.R16F),q===s.UNSIGNED_BYTE&&(Q=s.R8)),T===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.R8UI),q===s.UNSIGNED_SHORT&&(Q=s.R16UI),q===s.UNSIGNED_INT&&(Q=s.R32UI),q===s.BYTE&&(Q=s.R8I),q===s.SHORT&&(Q=s.R16I),q===s.INT&&(Q=s.R32I)),T===s.RG&&(q===s.FLOAT&&(Q=s.RG32F),q===s.HALF_FLOAT&&(Q=s.RG16F),q===s.UNSIGNED_BYTE&&(Q=s.RG8)),T===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RG8UI),q===s.UNSIGNED_SHORT&&(Q=s.RG16UI),q===s.UNSIGNED_INT&&(Q=s.RG32UI),q===s.BYTE&&(Q=s.RG8I),q===s.SHORT&&(Q=s.RG16I),q===s.INT&&(Q=s.RG32I)),T===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),q===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),q===s.UNSIGNED_INT&&(Q=s.RGB32UI),q===s.BYTE&&(Q=s.RGB8I),q===s.SHORT&&(Q=s.RGB16I),q===s.INT&&(Q=s.RGB32I)),T===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),q===s.UNSIGNED_INT&&(Q=s.RGBA32UI),q===s.BYTE&&(Q=s.RGBA8I),q===s.SHORT&&(Q=s.RGBA16I),q===s.INT&&(Q=s.RGBA32I)),T===s.RGB&&q===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),T===s.RGBA){const Et=lt?ur:ae.getTransfer(nt);q===s.FLOAT&&(Q=s.RGBA32F),q===s.HALF_FLOAT&&(Q=s.RGBA16F),q===s.UNSIGNED_BYTE&&(Q=Et===ge?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(L,T){let q;return L?T===null||T===ui||T===qi?q=s.DEPTH24_STENCIL8:T===Sn?q=s.DEPTH32F_STENCIL8:T===ps&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ui||T===qi?q=s.DEPTH_COMPONENT24:T===Sn?q=s.DEPTH_COMPONENT32F:T===ps&&(q=s.DEPTH_COMPONENT16),q}function S(L,T){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qe&&L.minFilter!==an?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function y(L){const T=L.target;T.removeEventListener("dispose",y),N(T),T.isVideoTexture&&h.delete(T)}function R(L){const T=L.target;T.removeEventListener("dispose",R),w(T)}function N(L){const T=n.get(L);if(T.__webglInit===void 0)return;const q=L.source,nt=m.get(q);if(nt){const lt=nt[T.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&b(L),Object.keys(nt).length===0&&m.delete(q)}n.remove(L)}function b(L){const T=n.get(L);s.deleteTexture(T.__webglTexture);const q=L.source,nt=m.get(q);delete nt[T.__cacheKey],o.memory.textures--}function w(L){const T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let lt=0;lt<T.__webglFramebuffer[nt].length;lt++)s.deleteFramebuffer(T.__webglFramebuffer[nt][lt]);else s.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)s.deleteFramebuffer(T.__webglFramebuffer[nt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const q=L.textures;for(let nt=0,lt=q.length;nt<lt;nt++){const Q=n.get(q[nt]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(q[nt])}n.remove(L)}let F=0;function K(){F=0}function Z(){const L=F;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),F+=1,L}function X(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function at(L,T){const q=n.get(L);if(L.isVideoTexture&&_t(L),L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){const nt=L.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(q,L,T);return}}e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+T)}function tt(L,T){const q=n.get(L);if(L.version>0&&q.__version!==L.version){it(q,L,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+T)}function mt(L,T){const q=n.get(L);if(L.version>0&&q.__version!==L.version){it(q,L,T);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+T)}function W(L,T){const q=n.get(L);if(L.version>0&&q.__version!==L.version){j(q,L,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+T)}const dt={[Ge]:s.REPEAT,[li]:s.CLAMP_TO_EDGE,[Lo]:s.MIRRORED_REPEAT},Mt={[Qe]:s.NEAREST,[Th]:s.NEAREST_MIPMAP_NEAREST,[ws]:s.NEAREST_MIPMAP_LINEAR,[an]:s.LINEAR,[Cr]:s.LINEAR_MIPMAP_NEAREST,[hi]:s.LINEAR_MIPMAP_LINEAR},At={[Ah]:s.NEVER,[Dh]:s.ALWAYS,[Rh]:s.LESS,[ul]:s.LEQUAL,[Ph]:s.EQUAL,[Nh]:s.GEQUAL,[Ih]:s.GREATER,[Lh]:s.NOTEQUAL};function Ht(L,T){if(T.type===Sn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===an||T.magFilter===Cr||T.magFilter===ws||T.magFilter===hi||T.minFilter===an||T.minFilter===Cr||T.minFilter===ws||T.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,dt[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,dt[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,dt[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,Mt[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,Mt[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,At[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qe||T.minFilter!==ws&&T.minFilter!==hi||T.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function te(L,T){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",y));const nt=T.source;let lt=m.get(nt);lt===void 0&&(lt={},m.set(nt,lt));const Q=X(T);if(Q!==L.__cacheKey){lt[Q]===void 0&&(lt[Q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),lt[Q].usedTimes++;const Et=lt[L.__cacheKey];Et!==void 0&&(lt[L.__cacheKey].usedTimes--,Et.usedTimes===0&&b(T)),L.__cacheKey=Q,L.__webglTexture=lt[Q].texture}return q}function it(L,T,q){let nt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=s.TEXTURE_3D);const lt=te(L,T),Q=T.source;e.bindTexture(nt,L.__webglTexture,s.TEXTURE0+q);const Et=n.get(Q);if(Q.version!==Et.__version||lt===!0){e.activeTexture(s.TEXTURE0+q);const vt=ae.getPrimaries(ae.workingColorSpace),Tt=T.colorSpace===qn?null:ae.getPrimaries(T.colorSpace),Xt=T.colorSpace===qn||vt===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let pt=_(T.image,!1,i.maxTextureSize);pt=Bt(T,pt);const Ct=r.convert(T.format,T.colorSpace),Dt=r.convert(T.type);let ot=x(T.internalFormat,Ct,Dt,T.colorSpace,T.isVideoTexture);Ht(nt,T);let C;const U=T.mipmaps,O=T.isVideoTexture!==!0,G=Et.__version===void 0||lt===!0,P=Q.dataReady,z=S(T,pt);if(T.isDepthTexture)ot=v(T.format===Yi,T.type),G&&(O?e.texStorage2D(s.TEXTURE_2D,1,ot,pt.width,pt.height):e.texImage2D(s.TEXTURE_2D,0,ot,pt.width,pt.height,0,Ct,Dt,null));else if(T.isDataTexture)if(U.length>0){O&&G&&e.texStorage2D(s.TEXTURE_2D,z,ot,U[0].width,U[0].height);for(let B=0,k=U.length;B<k;B++)C=U[B],O?P&&e.texSubImage2D(s.TEXTURE_2D,B,0,0,C.width,C.height,Ct,Dt,C.data):e.texImage2D(s.TEXTURE_2D,B,ot,C.width,C.height,0,Ct,Dt,C.data);T.generateMipmaps=!1}else O?(G&&e.texStorage2D(s.TEXTURE_2D,z,ot,pt.width,pt.height),P&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt.width,pt.height,Ct,Dt,pt.data)):e.texImage2D(s.TEXTURE_2D,0,ot,pt.width,pt.height,0,Ct,Dt,pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&G&&e.texStorage3D(s.TEXTURE_2D_ARRAY,z,ot,U[0].width,U[0].height,pt.depth);for(let B=0,k=U.length;B<k;B++)if(C=U[B],T.format!==mn)if(Ct!==null)if(O){if(P)if(T.layerUpdates.size>0){const st=wc(C.width,C.height,T.format,T.type);for(const ht of T.layerUpdates){const wt=C.data.subarray(ht*st/C.data.BYTES_PER_ELEMENT,(ht+1)*st/C.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,ht,C.width,C.height,1,Ct,wt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,0,C.width,C.height,pt.depth,Ct,C.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,B,ot,C.width,C.height,pt.depth,0,C.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?P&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,0,C.width,C.height,pt.depth,Ct,Dt,C.data):e.texImage3D(s.TEXTURE_2D_ARRAY,B,ot,C.width,C.height,pt.depth,0,Ct,Dt,C.data)}else{O&&G&&e.texStorage2D(s.TEXTURE_2D,z,ot,U[0].width,U[0].height);for(let B=0,k=U.length;B<k;B++)C=U[B],T.format!==mn?Ct!==null?O?P&&e.compressedTexSubImage2D(s.TEXTURE_2D,B,0,0,C.width,C.height,Ct,C.data):e.compressedTexImage2D(s.TEXTURE_2D,B,ot,C.width,C.height,0,C.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?P&&e.texSubImage2D(s.TEXTURE_2D,B,0,0,C.width,C.height,Ct,Dt,C.data):e.texImage2D(s.TEXTURE_2D,B,ot,C.width,C.height,0,Ct,Dt,C.data)}else if(T.isDataArrayTexture)if(O){if(G&&e.texStorage3D(s.TEXTURE_2D_ARRAY,z,ot,pt.width,pt.height,pt.depth),P)if(T.layerUpdates.size>0){const B=wc(pt.width,pt.height,T.format,T.type);for(const k of T.layerUpdates){const st=pt.data.subarray(k*B/pt.data.BYTES_PER_ELEMENT,(k+1)*B/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,k,pt.width,pt.height,1,Ct,Dt,st)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Ct,Dt,pt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ot,pt.width,pt.height,pt.depth,0,Ct,Dt,pt.data);else if(T.isData3DTexture)O?(G&&e.texStorage3D(s.TEXTURE_3D,z,ot,pt.width,pt.height,pt.depth),P&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Ct,Dt,pt.data)):e.texImage3D(s.TEXTURE_3D,0,ot,pt.width,pt.height,pt.depth,0,Ct,Dt,pt.data);else if(T.isFramebufferTexture){if(G)if(O)e.texStorage2D(s.TEXTURE_2D,z,ot,pt.width,pt.height);else{let B=pt.width,k=pt.height;for(let st=0;st<z;st++)e.texImage2D(s.TEXTURE_2D,st,ot,B,k,0,Ct,Dt,null),B>>=1,k>>=1}}else if(U.length>0){if(O&&G){const B=yt(U[0]);e.texStorage2D(s.TEXTURE_2D,z,ot,B.width,B.height)}for(let B=0,k=U.length;B<k;B++)C=U[B],O?P&&e.texSubImage2D(s.TEXTURE_2D,B,0,0,Ct,Dt,C):e.texImage2D(s.TEXTURE_2D,B,ot,Ct,Dt,C);T.generateMipmaps=!1}else if(O){if(G){const B=yt(pt);e.texStorage2D(s.TEXTURE_2D,z,ot,B.width,B.height)}P&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct,Dt,pt)}else e.texImage2D(s.TEXTURE_2D,0,ot,Ct,Dt,pt);g(T)&&d(nt),Et.__version=Q.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function j(L,T,q){if(T.image.length!==6)return;const nt=te(L,T),lt=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+q);const Q=n.get(lt);if(lt.version!==Q.__version||nt===!0){e.activeTexture(s.TEXTURE0+q);const Et=ae.getPrimaries(ae.workingColorSpace),vt=T.colorSpace===qn?null:ae.getPrimaries(T.colorSpace),Tt=T.colorSpace===qn||Et===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const Xt=T.isCompressedTexture||T.image[0].isCompressedTexture,pt=T.image[0]&&T.image[0].isDataTexture,Ct=[];for(let k=0;k<6;k++)!Xt&&!pt?Ct[k]=_(T.image[k],!0,i.maxCubemapSize):Ct[k]=pt?T.image[k].image:T.image[k],Ct[k]=Bt(T,Ct[k]);const Dt=Ct[0],ot=r.convert(T.format,T.colorSpace),C=r.convert(T.type),U=x(T.internalFormat,ot,C,T.colorSpace),O=T.isVideoTexture!==!0,G=Q.__version===void 0||nt===!0,P=lt.dataReady;let z=S(T,Dt);Ht(s.TEXTURE_CUBE_MAP,T);let B;if(Xt){O&&G&&e.texStorage2D(s.TEXTURE_CUBE_MAP,z,U,Dt.width,Dt.height);for(let k=0;k<6;k++){B=Ct[k].mipmaps;for(let st=0;st<B.length;st++){const ht=B[st];T.format!==mn?ot!==null?O?P&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,st,0,0,ht.width,ht.height,ot,ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,st,U,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,st,0,0,ht.width,ht.height,ot,C,ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,st,U,ht.width,ht.height,0,ot,C,ht.data)}}}else{if(B=T.mipmaps,O&&G){B.length>0&&z++;const k=yt(Ct[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,z,U,k.width,k.height)}for(let k=0;k<6;k++)if(pt){O?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Ct[k].width,Ct[k].height,ot,C,Ct[k].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,U,Ct[k].width,Ct[k].height,0,ot,C,Ct[k].data);for(let st=0;st<B.length;st++){const wt=B[st].image[k].image;O?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,st+1,0,0,wt.width,wt.height,ot,C,wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,st+1,U,wt.width,wt.height,0,ot,C,wt.data)}}else{O?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,ot,C,Ct[k]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,U,ot,C,Ct[k]);for(let st=0;st<B.length;st++){const ht=B[st];O?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,st+1,0,0,ot,C,ht.image[k]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,st+1,U,ot,C,ht.image[k])}}}g(T)&&d(s.TEXTURE_CUBE_MAP),Q.__version=lt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function rt(L,T,q,nt,lt,Q){const Et=r.convert(q.format,q.colorSpace),vt=r.convert(q.type),Tt=x(q.internalFormat,Et,vt,q.colorSpace),Xt=n.get(T),pt=n.get(q);if(pt.__renderTarget=T,!Xt.__hasExternalTextures){const Ct=Math.max(1,T.width>>Q),Dt=Math.max(1,T.height>>Q);lt===s.TEXTURE_3D||lt===s.TEXTURE_2D_ARRAY?e.texImage3D(lt,Q,Tt,Ct,Dt,T.depth,0,Et,vt,null):e.texImage2D(lt,Q,Tt,Ct,Dt,0,Et,vt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),xt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,lt,pt.__webglTexture,0,ft(T)):(lt===s.TEXTURE_2D||lt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,lt,pt.__webglTexture,Q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function et(L,T,q){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){const nt=T.depthTexture,lt=nt&&nt.isDepthTexture?nt.type:null,Q=v(T.stencilBuffer,lt),Et=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=ft(T);xt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,Q,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,Q,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Q,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Et,s.RENDERBUFFER,L)}else{const nt=T.textures;for(let lt=0;lt<nt.length;lt++){const Q=nt[lt],Et=r.convert(Q.format,Q.colorSpace),vt=r.convert(Q.type),Tt=x(Q.internalFormat,Et,vt,Q.colorSpace),Xt=ft(T);q&&xt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,Tt,T.width,T.height):xt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt,Tt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(T.depthTexture);nt.__renderTarget=T,(!nt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),at(T.depthTexture,0);const lt=nt.__webglTexture,Q=ft(T);if(T.depthTexture.format===ki)xt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,lt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,lt,0);else if(T.depthTexture.format===Yi)xt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,lt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Zt(L){const T=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const nt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){const lt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",lt)};nt.addEventListener("dispose",lt),T.__depthDisposeCallback=lt}T.__boundDepthTexture=nt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Nt(T.__webglFramebuffer,L)}else if(q){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=s.createRenderbuffer(),et(T.__webglDepthbuffer[nt],L,!1);else{const lt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),et(T.__webglDepthbuffer,L,!1);else{const nt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(L,T,q){const nt=n.get(L);T!==void 0&&rt(nt.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Zt(L)}function jt(L){const T=L.texture,q=n.get(L),nt=n.get(T);L.addEventListener("dispose",R);const lt=L.textures,Q=L.isWebGLCubeRenderTarget===!0,Et=lt.length>1;if(Et||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=T.version,o.memory.textures++),Q){q.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[vt]=[];for(let Tt=0;Tt<T.mipmaps.length;Tt++)q.__webglFramebuffer[vt][Tt]=s.createFramebuffer()}else q.__webglFramebuffer[vt]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let vt=0;vt<T.mipmaps.length;vt++)q.__webglFramebuffer[vt]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(Et)for(let vt=0,Tt=lt.length;vt<Tt;vt++){const Xt=n.get(lt[vt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&xt(L)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let vt=0;vt<lt.length;vt++){const Tt=lt[vt];q.__webglColorRenderbuffer[vt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[vt]);const Xt=r.convert(Tt.format,Tt.colorSpace),pt=r.convert(Tt.type),Ct=x(Tt.internalFormat,Xt,pt,Tt.colorSpace,L.isXRRenderTarget===!0),Dt=ft(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt,Ct,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,q.__webglColorRenderbuffer[vt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),et(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),Ht(s.TEXTURE_CUBE_MAP,T);for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Tt=0;Tt<T.mipmaps.length;Tt++)rt(q.__webglFramebuffer[vt][Tt],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Tt);else rt(q.__webglFramebuffer[vt],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(T)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let vt=0,Tt=lt.length;vt<Tt;vt++){const Xt=lt[vt],pt=n.get(Xt);e.bindTexture(s.TEXTURE_2D,pt.__webglTexture),Ht(s.TEXTURE_2D,Xt),rt(q.__webglFramebuffer,L,Xt,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,0),g(Xt)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let vt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(vt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(vt,nt.__webglTexture),Ht(vt,T),T.mipmaps&&T.mipmaps.length>0)for(let Tt=0;Tt<T.mipmaps.length;Tt++)rt(q.__webglFramebuffer[Tt],L,T,s.COLOR_ATTACHMENT0,vt,Tt);else rt(q.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,vt,0);g(T)&&d(vt),e.unbindTexture()}L.depthBuffer&&Zt(L)}function ut(L){const T=L.textures;for(let q=0,nt=T.length;q<nt;q++){const lt=T[q];if(g(lt)){const Q=M(L),Et=n.get(lt).__webglTexture;e.bindTexture(Q,Et),d(Q),e.unbindTexture()}}}const ct=[],D=[];function It(L){if(L.samples>0){if(xt(L)===!1){const T=L.textures,q=L.width,nt=L.height;let lt=s.COLOR_BUFFER_BIT;const Q=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=n.get(L),vt=T.length>1;if(vt)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(lt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(lt|=s.STENCIL_BUFFER_BIT)),vt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Et.__webglColorRenderbuffer[Tt]);const Xt=n.get(T[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xt,0)}s.blitFramebuffer(0,0,q,nt,0,0,q,nt,lt,s.NEAREST),c===!0&&(ct.length=0,D.length=0,ct.push(s.COLOR_ATTACHMENT0+Tt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ct.push(Q),D.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),vt)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,Et.__webglColorRenderbuffer[Tt]);const Xt=n.get(T[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ft(L){return Math.min(i.maxSamples,L.samples)}function xt(L){const T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function _t(L){const T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Bt(L,T){const q=L.colorSpace,nt=L.format,lt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Ki&&q!==qn&&(ae.getTransfer(q)===ge?(nt!==mn||lt!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function yt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=K,this.setTexture2D=at,this.setTexture2DArray=tt,this.setTexture3D=mt,this.setTextureCube=W,this.rebindTextures=Rt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=xt}function Dm(s,t){function e(n,i=qn){let r;const o=ae.getTransfer(i);if(n===Bn)return s.UNSIGNED_BYTE;if(n===fa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===pa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===sl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nl)return s.BYTE;if(n===il)return s.SHORT;if(n===ps)return s.UNSIGNED_SHORT;if(n===da)return s.INT;if(n===ui)return s.UNSIGNED_INT;if(n===Sn)return s.FLOAT;if(n===xs)return s.HALF_FLOAT;if(n===rl)return s.ALPHA;if(n===ol)return s.RGB;if(n===mn)return s.RGBA;if(n===al)return s.LUMINANCE;if(n===cl)return s.LUMINANCE_ALPHA;if(n===ki)return s.DEPTH_COMPONENT;if(n===Yi)return s.DEPTH_STENCIL;if(n===ma)return s.RED;if(n===ga)return s.RED_INTEGER;if(n===ll)return s.RG;if(n===_a)return s.RG_INTEGER;if(n===va)return s.RGBA_INTEGER;if(n===rr||n===or||n===ar||n===cr)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===No||n===Do||n===Uo||n===Fo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===No)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===Bo||n===zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oo||n===Bo)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ko||n===Ho||n===Vo||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Ko||n===Zo||n===$o||n===Jo||n===jo||n===Qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ko)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ho)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ko)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$o)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lr||n===ta||n===ea)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lr)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ea)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===na||n===ia||n===sa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Um=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fm=`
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

}`;class Om{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Oe,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new tn({vertexShader:Um,fragmentShader:Fm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new I(new Me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bm extends $i{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,m=null,u=null,p=null;const _=new Om,g=e.getContextAttributes();let d=null,M=null;const x=[],v=[],S=new Y;let y=null;const R=new rn;R.viewport=new xe;const N=new rn;N.viewport=new xe;const b=[R,N],w=new sd;let F=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let j=x[it];return j===void 0&&(j=new Zr,x[it]=j),j.getTargetRaySpace()},this.getControllerGrip=function(it){let j=x[it];return j===void 0&&(j=new Zr,x[it]=j),j.getGripSpace()},this.getHand=function(it){let j=x[it];return j===void 0&&(j=new Zr,x[it]=j),j.getHandSpace()};function Z(it){const j=v.indexOf(it.inputSource);if(j===-1)return;const rt=x[j];rt!==void 0&&(rt.update(it.inputSource,it.frame,l||o),rt.dispatchEvent({type:it.type,data:it.inputSource}))}function X(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",at);for(let it=0;it<x.length;it++){const j=v[it];j!==null&&(v[it]=null,x[it].disconnect(j))}F=null,K=null,_.reset(),t.setRenderTarget(d),u=null,m=null,f=null,i=null,M=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(it){l=it},this.getBaseLayer=function(){return m!==null?m:u},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(it){if(i=it,i!==null){if(d=t.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",X),i.addEventListener("inputsourceschange",at),g.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(S),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,et=null,Nt=null;g.depth&&(Nt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?Yi:ki,et=g.stencil?qi:ui);const Zt={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};f=new XRWebGLBinding(i,e),m=f.createProjectionLayer(Zt),i.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),M=new di(m.textureWidth,m.textureHeight,{format:mn,type:Bn,depthTexture:new Tl(m.textureWidth,m.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{const rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new di(u.framebufferWidth,u.framebufferHeight,{format:mn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function at(it){for(let j=0;j<it.removed.length;j++){const rt=it.removed[j],et=v.indexOf(rt);et>=0&&(v[et]=null,x[et].disconnect(rt))}for(let j=0;j<it.added.length;j++){const rt=it.added[j];let et=v.indexOf(rt);if(et===-1){for(let Zt=0;Zt<x.length;Zt++)if(Zt>=v.length){v.push(rt),et=Zt;break}else if(v[Zt]===null){v[Zt]=rt,et=Zt;break}if(et===-1)break}const Nt=x[et];Nt&&Nt.connect(rt)}}const tt=new E,mt=new E;function W(it,j,rt){tt.setFromMatrixPosition(j.matrixWorld),mt.setFromMatrixPosition(rt.matrixWorld);const et=tt.distanceTo(mt),Nt=j.projectionMatrix.elements,Zt=rt.projectionMatrix.elements,Rt=Nt[14]/(Nt[10]-1),jt=Nt[14]/(Nt[10]+1),ut=(Nt[9]+1)/Nt[5],ct=(Nt[9]-1)/Nt[5],D=(Nt[8]-1)/Nt[0],It=(Zt[8]+1)/Zt[0],ft=Rt*D,xt=Rt*It,_t=et/(-D+It),Bt=_t*-D;if(j.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Bt),it.translateZ(_t),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Nt[10]===-1)it.projectionMatrix.copy(j.projectionMatrix),it.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const yt=Rt+_t,L=jt+_t,T=ft-Bt,q=xt+(et-Bt),nt=ut*jt/L*yt,lt=ct*jt/L*yt;it.projectionMatrix.makePerspective(T,q,nt,lt,yt,L),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function dt(it,j){j===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(j.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(i===null)return;let j=it.near,rt=it.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(rt=_.depthFar)),w.near=N.near=R.near=j,w.far=N.far=R.far=rt,(F!==w.near||K!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),F=w.near,K=w.far),R.layers.mask=it.layers.mask|2,N.layers.mask=it.layers.mask|4,w.layers.mask=R.layers.mask|N.layers.mask;const et=it.parent,Nt=w.cameras;dt(w,et);for(let Zt=0;Zt<Nt.length;Zt++)dt(Nt[Zt],et);Nt.length===2?W(w,R,N):w.projectionMatrix.copy(R.projectionMatrix),Mt(it,w,et)};function Mt(it,j,rt){rt===null?it.matrix.copy(j.matrixWorld):(it.matrix.copy(rt.matrixWorld),it.matrix.invert(),it.matrix.multiply(j.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(j.projectionMatrix),it.projectionMatrixInverse.copy(j.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=oa*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(m===null&&u===null))return c},this.setFoveation=function(it){c=it,m!==null&&(m.fixedFoveation=it),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=it)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let At=null;function Ht(it,j){if(h=j.getViewerPose(l||o),p=j,h!==null){const rt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let et=!1;rt.length!==w.cameras.length&&(w.cameras.length=0,et=!0);for(let Rt=0;Rt<rt.length;Rt++){const jt=rt[Rt];let ut=null;if(u!==null)ut=u.getViewport(jt);else{const D=f.getViewSubImage(m,jt);ut=D.viewport,Rt===0&&(t.setRenderTargetTextures(M,D.colorTexture,m.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(M))}let ct=b[Rt];ct===void 0&&(ct=new rn,ct.layers.enable(Rt),ct.viewport=new xe,b[Rt]=ct),ct.matrix.fromArray(jt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(jt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(ut.x,ut.y,ut.width,ut.height),Rt===0&&(w.matrix.copy(ct.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),et===!0&&w.cameras.push(ct)}const Nt=i.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&f){const Rt=f.getDepthInformation(rt[0]);Rt&&Rt.isValid&&Rt.texture&&_.init(t,Rt,i.renderState)}}for(let rt=0;rt<x.length;rt++){const et=v[rt],Nt=x[rt];et!==null&&Nt!==void 0&&Nt.update(et,j,l||o)}At&&At(it,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}const te=new Fl;te.setAnimationLoop(Ht),this.setAnimationLoop=function(it){At=it},this.dispose=function(){}}}const ni=new Tn,zm=new pe;function km(s,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,vl(s)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function i(g,d,M,x,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),m(g,d),d.isMeshPhysicalMaterial&&u(g,d,v)):d.isMeshMatcapMaterial?(r(g,d),p(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),_(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,M,x):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Ve&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Ve&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const M=t.get(d),x=M.envMap,v=M.envMapRotation;x&&(g.envMap.value=x,ni.copy(v),ni.x*=-1,ni.y*=-1,ni.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),g.envMapRotation.value.setFromMatrix4(zm.makeRotationFromEuler(ni)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,M,x){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*M,g.scale.value=x*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function m(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function u(g,d,M){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ve&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){const M=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Hm(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const v=x.program;n.uniformBlockBinding(M,v)}function l(M,x){let v=i[M.id];v===void 0&&(p(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",g));const S=x.program;n.updateUBOMapping(M,S);const y=t.render.frame;r[M.id]!==y&&(m(M),r[M.id]=y)}function h(M){const x=f();M.__bindingPointIndex=x;const v=s.createBuffer(),S=M.__size,y=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,S,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(M){const x=i[M.id],v=M.uniforms,S=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let y=0,R=v.length;y<R;y++){const N=Array.isArray(v[y])?v[y]:[v[y]];for(let b=0,w=N.length;b<w;b++){const F=N[b];if(u(F,y,b,S)===!0){const K=F.__offset,Z=Array.isArray(F.value)?F.value:[F.value];let X=0;for(let at=0;at<Z.length;at++){const tt=Z[at],mt=_(tt);typeof tt=="number"||typeof tt=="boolean"?(F.__data[0]=tt,s.bufferSubData(s.UNIFORM_BUFFER,K+X,F.__data)):tt.isMatrix3?(F.__data[0]=tt.elements[0],F.__data[1]=tt.elements[1],F.__data[2]=tt.elements[2],F.__data[3]=0,F.__data[4]=tt.elements[3],F.__data[5]=tt.elements[4],F.__data[6]=tt.elements[5],F.__data[7]=0,F.__data[8]=tt.elements[6],F.__data[9]=tt.elements[7],F.__data[10]=tt.elements[8],F.__data[11]=0):(tt.toArray(F.__data,X),X+=mt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,K,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,x,v,S){const y=M.value,R=x+"_"+v;if(S[R]===void 0)return typeof y=="number"||typeof y=="boolean"?S[R]=y:S[R]=y.clone(),!0;{const N=S[R];if(typeof y=="number"||typeof y=="boolean"){if(N!==y)return S[R]=y,!0}else if(N.equals(y)===!1)return N.copy(y),!0}return!1}function p(M){const x=M.uniforms;let v=0;const S=16;for(let R=0,N=x.length;R<N;R++){const b=Array.isArray(x[R])?x[R]:[x[R]];for(let w=0,F=b.length;w<F;w++){const K=b[w],Z=Array.isArray(K.value)?K.value:[K.value];for(let X=0,at=Z.length;X<at;X++){const tt=Z[X],mt=_(tt),W=v%S,dt=W%mt.boundary,Mt=W+dt;v+=dt,Mt!==0&&S-Mt<mt.storage&&(v+=S-Mt),K.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=v,v+=mt.storage}}}const y=v%S;return y>0&&(v+=S-y),M.__size=v,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function g(M){const x=M.target;x.removeEventListener("dispose",g);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function d(){for(const M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:c,update:l,dispose:d}}class Cg{constructor(t={}){const{canvas:e=Fh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,d=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ee,this.toneMapping=Kn,this.toneMappingExposure=1;const v=this;let S=!1,y=0,R=0,N=null,b=-1,w=null;const F=new xe,K=new xe;let Z=null;const X=new Ut(0);let at=0,tt=e.width,mt=e.height,W=1,dt=null,Mt=null;const At=new xe(0,0,tt,mt),Ht=new xe(0,0,tt,mt);let te=!1;const it=new Sa;let j=!1,rt=!1;this.transmissionResolutionScale=1;const et=new pe,Nt=new pe,Zt=new E,Rt=new xe,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function ct(){return N===null?W:1}let D=n;function It(A,H){return e.getContext(A,H)}try{const A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ua}`),e.addEventListener("webglcontextlost",k,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",ht,!1),D===null){const H="webgl2";if(D=It(H,A),D===null)throw It(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ft,xt,_t,Bt,yt,L,T,q,nt,lt,Q,Et,vt,Tt,Xt,pt,Ct,Dt,ot,C,U,O,G,P;function z(){ft=new jp(D),ft.init(),O=new Dm(D,ft),xt=new Xp(D,ft,t,O),_t=new Lm(D,ft),xt.reverseDepthBuffer&&m&&_t.buffers.depth.setReversed(!0),Bt=new e0(D),yt=new xm,L=new Nm(D,ft,_t,yt,xt,O,Bt),T=new Yp(v),q=new Jp(v),nt=new od(D),G=new Gp(D,nt),lt=new Qp(D,nt,Bt,G),Q=new i0(D,lt,nt,Bt),ot=new n0(D,xt,L),pt=new qp(yt),Et=new vm(v,T,q,ft,xt,G,pt),vt=new km(v,yt),Tt=new ym,Xt=new Cm(ft),Dt=new Vp(v,T,q,_t,Q,u,c),Ct=new Pm(v,Q,xt),P=new Hm(D,Bt,xt,_t),C=new Wp(D,ft,Bt),U=new t0(D,ft,Bt),Bt.programs=Et.programs,v.capabilities=xt,v.extensions=ft,v.properties=yt,v.renderLists=Tt,v.shadowMap=Ct,v.state=_t,v.info=Bt}z();const B=new Bm(v,D);this.xr=B,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(tt,mt,!1))},this.getSize=function(A){return A.set(tt,mt)},this.setSize=function(A,H,$=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=A,mt=H,e.width=Math.floor(A*W),e.height=Math.floor(H*W),$===!0&&(e.style.width=A+"px",e.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(tt*W,mt*W).floor()},this.setDrawingBufferSize=function(A,H,$){tt=A,mt=H,W=$,e.width=Math.floor(A*$),e.height=Math.floor(H*$),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(F)},this.getViewport=function(A){return A.copy(At)},this.setViewport=function(A,H,$,J){A.isVector4?At.set(A.x,A.y,A.z,A.w):At.set(A,H,$,J),_t.viewport(F.copy(At).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(Ht)},this.setScissor=function(A,H,$,J){A.isVector4?Ht.set(A.x,A.y,A.z,A.w):Ht.set(A,H,$,J),_t.scissor(K.copy(Ht).multiplyScalar(W).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(A){_t.setScissorTest(te=A)},this.setOpaqueSort=function(A){dt=A},this.setTransparentSort=function(A){Mt=A},this.getClearColor=function(A){return A.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,$=!0){let J=0;if(A){let V=!1;if(N!==null){const gt=N.texture.format;V=gt===va||gt===_a||gt===ga}if(V){const gt=N.texture.type,bt=gt===Bn||gt===ui||gt===ps||gt===qi||gt===fa||gt===pa,Pt=Dt.getClearColor(),Lt=Dt.getClearAlpha(),Wt=Pt.r,qt=Pt.g,zt=Pt.b;bt?(p[0]=Wt,p[1]=qt,p[2]=zt,p[3]=Lt,D.clearBufferuiv(D.COLOR,0,p)):(_[0]=Wt,_[1]=qt,_[2]=zt,_[3]=Lt,D.clearBufferiv(D.COLOR,0,_))}else J|=D.COLOR_BUFFER_BIT}H&&(J|=D.DEPTH_BUFFER_BIT),$&&(J|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",k,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Dt.dispose(),Tt.dispose(),Xt.dispose(),yt.dispose(),T.dispose(),q.dispose(),Q.dispose(),G.dispose(),P.dispose(),Et.dispose(),B.dispose(),B.removeEventListener("sessionstart",Ze),B.removeEventListener("sessionend",En),_n.stop()};function k(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function st(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const A=Bt.autoReset,H=Ct.enabled,$=Ct.autoUpdate,J=Ct.needsUpdate,V=Ct.type;z(),Bt.autoReset=A,Ct.enabled=H,Ct.autoUpdate=$,Ct.needsUpdate=J,Ct.type=V}function ht(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function wt(A){const H=A.target;H.removeEventListener("dispose",wt),Qt(H)}function Qt(A){ne(A),yt.remove(A)}function ne(A){const H=yt.get(A).programs;H!==void 0&&(H.forEach(function($){Et.releaseProgram($)}),A.isShaderMaterial&&Et.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,$,J,V,gt){H===null&&(H=jt);const bt=V.isMesh&&V.matrixWorld.determinant()<0,Pt=Vl(A,H,$,J,V);_t.setMaterial(J,bt);let Lt=$.index,Wt=1;if(J.wireframe===!0){if(Lt=lt.getWireframeAttribute($),Lt===void 0)return;Wt=2}const qt=$.drawRange,zt=$.attributes.position;let se=qt.start*Wt,le=(qt.start+qt.count)*Wt;gt!==null&&(se=Math.max(se,gt.start*Wt),le=Math.min(le,(gt.start+gt.count)*Wt)),Lt!==null?(se=Math.max(se,0),le=Math.min(le,Lt.count)):zt!=null&&(se=Math.max(se,0),le=Math.min(le,zt.count));const Ce=le-se;if(Ce<0||Ce===1/0)return;G.setup(V,J,Pt,$,Lt);let be,oe=C;if(Lt!==null&&(be=nt.get(Lt),oe=U,oe.setIndex(be)),V.isMesh)J.wireframe===!0?(_t.setLineWidth(J.wireframeLinewidth*ct()),oe.setMode(D.LINES)):oe.setMode(D.TRIANGLES);else if(V.isLine){let kt=J.linewidth;kt===void 0&&(kt=1),_t.setLineWidth(kt*ct()),V.isLineSegments?oe.setMode(D.LINES):V.isLineLoop?oe.setMode(D.LINE_LOOP):oe.setMode(D.LINE_STRIP)}else V.isPoints?oe.setMode(D.POINTS):V.isSprite&&oe.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ii("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))oe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const kt=V._multiDrawStarts,Fe=V._multiDrawCounts,he=V._multiDrawCount,ln=Lt?nt.get(Lt).bytesPerElement:1,gi=yt.get(J).currentProgram.getUniforms();for(let $e=0;$e<he;$e++)gi.setValue(D,"_gl_DrawID",$e),oe.render(kt[$e]/ln,Fe[$e])}else if(V.isInstancedMesh)oe.renderInstances(se,Ce,V.count);else if($.isInstancedBufferGeometry){const kt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Fe=Math.min($.instanceCount,kt);oe.renderInstances(se,Ce,Fe)}else oe.render(se,Ce)};function Vt(A,H,$){A.transparent===!0&&A.side===fe&&A.forceSinglePass===!1?(A.side=Ve,A.needsUpdate=!0,Ss(A,H,$),A.side=On,A.needsUpdate=!0,Ss(A,H,$),A.side=fe):Ss(A,H,$)}this.compile=function(A,H,$=null){$===null&&($=A),d=Xt.get($),d.init(H),x.push(d),$.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),A!==$&&A.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();const J=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const gt=V.material;if(gt)if(Array.isArray(gt))for(let bt=0;bt<gt.length;bt++){const Pt=gt[bt];Vt(Pt,$,V),J.add(Pt)}else Vt(gt,$,V),J.add(gt)}),d=x.pop(),J},this.compileAsync=function(A,H,$=null){const J=this.compile(A,H,$);return new Promise(V=>{function gt(){if(J.forEach(function(bt){yt.get(bt).currentProgram.isReady()&&J.delete(bt)}),J.size===0){V(A);return}setTimeout(gt,10)}ft.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let re=null;function Ee(A){re&&re(A)}function Ze(){_n.stop()}function En(){_n.start()}const _n=new Fl;_n.setAnimationLoop(Ee),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(A){re=A,B.setAnimationLoop(A),A===null?_n.stop():_n.start()},B.addEventListener("sessionstart",Ze),B.addEventListener("sessionend",En),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(H),H=B.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,H,N),d=Xt.get(A,x.length),d.init(H),x.push(d),Nt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),it.setFromProjectionMatrix(Nt),rt=this.localClippingEnabled,j=pt.init(this.clippingPlanes,rt),g=Tt.get(A,M.length),g.init(),M.push(g),B.enabled===!0&&B.isPresenting===!0){const gt=v.xr.getDepthSensingMesh();gt!==null&&br(gt,H,-1/0,v.sortObjects)}br(A,H,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(dt,Mt),ut=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,ut&&Dt.addToRenderList(g,A),this.info.render.frame++,j===!0&&pt.beginShadows();const $=d.state.shadowsArray;Ct.render($,A,H),j===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=g.opaque,V=g.transmissive;if(d.setupLights(),H.isArrayCamera){const gt=H.cameras;if(V.length>0)for(let bt=0,Pt=gt.length;bt<Pt;bt++){const Lt=gt[bt];Pa(J,V,A,Lt)}ut&&Dt.render(A);for(let bt=0,Pt=gt.length;bt<Pt;bt++){const Lt=gt[bt];Ra(g,A,Lt,Lt.viewport)}}else V.length>0&&Pa(J,V,A,H),ut&&Dt.render(A),Ra(g,A,H);N!==null&&R===0&&(L.updateMultisampleRenderTarget(N),L.updateRenderTargetMipmap(N)),A.isScene===!0&&A.onAfterRender(v,A,H),G.resetDefaultState(),b=-1,w=null,x.pop(),x.length>0?(d=x[x.length-1],j===!0&&pt.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function br(A,H,$,J){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||it.intersectsSprite(A)){J&&Rt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Nt);const bt=Q.update(A),Pt=A.material;Pt.visible&&g.push(A,bt,Pt,$,Rt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||it.intersectsObject(A))){const bt=Q.update(A),Pt=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Rt.copy(A.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Rt.copy(bt.boundingSphere.center)),Rt.applyMatrix4(A.matrixWorld).applyMatrix4(Nt)),Array.isArray(Pt)){const Lt=bt.groups;for(let Wt=0,qt=Lt.length;Wt<qt;Wt++){const zt=Lt[Wt],se=Pt[zt.materialIndex];se&&se.visible&&g.push(A,bt,se,$,Rt.z,zt)}}else Pt.visible&&g.push(A,bt,Pt,$,Rt.z,null)}}const gt=A.children;for(let bt=0,Pt=gt.length;bt<Pt;bt++)br(gt[bt],H,$,J)}function Ra(A,H,$,J){const V=A.opaque,gt=A.transmissive,bt=A.transparent;d.setupLightsView($),j===!0&&pt.setGlobalState(v.clippingPlanes,$),J&&_t.viewport(F.copy(J)),V.length>0&&ys(V,H,$),gt.length>0&&ys(gt,H,$),bt.length>0&&ys(bt,H,$),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Pa(A,H,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[J.id]===void 0&&(d.state.transmissionRenderTarget[J.id]=new di(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?xs:Bn,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const gt=d.state.transmissionRenderTarget[J.id],bt=J.viewport||F;gt.setSize(bt.z*v.transmissionResolutionScale,bt.w*v.transmissionResolutionScale);const Pt=v.getRenderTarget();v.setRenderTarget(gt),v.getClearColor(X),at=v.getClearAlpha(),at<1&&v.setClearColor(16777215,.5),v.clear(),ut&&Dt.render($);const Lt=v.toneMapping;v.toneMapping=Kn;const Wt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),d.setupLightsView(J),j===!0&&pt.setGlobalState(v.clippingPlanes,J),ys(A,$,J),L.updateMultisampleRenderTarget(gt),L.updateRenderTargetMipmap(gt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let zt=0,se=H.length;zt<se;zt++){const le=H[zt],Ce=le.object,be=le.geometry,oe=le.material,kt=le.group;if(oe.side===fe&&Ce.layers.test(J.layers)){const Fe=oe.side;oe.side=Ve,oe.needsUpdate=!0,Ia(Ce,$,J,be,oe,kt),oe.side=Fe,oe.needsUpdate=!0,qt=!0}}qt===!0&&(L.updateMultisampleRenderTarget(gt),L.updateRenderTargetMipmap(gt))}v.setRenderTarget(Pt),v.setClearColor(X,at),Wt!==void 0&&(J.viewport=Wt),v.toneMapping=Lt}function ys(A,H,$){const J=H.isScene===!0?H.overrideMaterial:null;for(let V=0,gt=A.length;V<gt;V++){const bt=A[V],Pt=bt.object,Lt=bt.geometry,Wt=J===null?bt.material:J,qt=bt.group;Pt.layers.test($.layers)&&Ia(Pt,H,$,Lt,Wt,qt)}}function Ia(A,H,$,J,V,gt){A.onBeforeRender(v,H,$,J,V,gt),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(v,H,$,J,A,gt),V.transparent===!0&&V.side===fe&&V.forceSinglePass===!1?(V.side=Ve,V.needsUpdate=!0,v.renderBufferDirect($,H,J,V,A,gt),V.side=On,V.needsUpdate=!0,v.renderBufferDirect($,H,J,V,A,gt),V.side=fe):v.renderBufferDirect($,H,J,V,A,gt),A.onAfterRender(v,H,$,J,V,gt)}function Ss(A,H,$){H.isScene!==!0&&(H=jt);const J=yt.get(A),V=d.state.lights,gt=d.state.shadowsArray,bt=V.state.version,Pt=Et.getParameters(A,V.state,gt,H,$),Lt=Et.getProgramCacheKey(Pt);let Wt=J.programs;J.environment=A.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(A.isMeshStandardMaterial?q:T).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Wt===void 0&&(A.addEventListener("dispose",wt),Wt=new Map,J.programs=Wt);let qt=Wt.get(Lt);if(qt!==void 0){if(J.currentProgram===qt&&J.lightsStateVersion===bt)return Na(A,Pt),qt}else Pt.uniforms=Et.getUniforms(A),A.onBeforeCompile(Pt,v),qt=Et.acquireProgram(Pt,Lt),Wt.set(Lt,qt),J.uniforms=Pt.uniforms;const zt=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(zt.clippingPlanes=pt.uniform),Na(A,Pt),J.needsLights=Wl(A),J.lightsStateVersion=bt,J.needsLights&&(zt.ambientLightColor.value=V.state.ambient,zt.lightProbe.value=V.state.probe,zt.directionalLights.value=V.state.directional,zt.directionalLightShadows.value=V.state.directionalShadow,zt.spotLights.value=V.state.spot,zt.spotLightShadows.value=V.state.spotShadow,zt.rectAreaLights.value=V.state.rectArea,zt.ltc_1.value=V.state.rectAreaLTC1,zt.ltc_2.value=V.state.rectAreaLTC2,zt.pointLights.value=V.state.point,zt.pointLightShadows.value=V.state.pointShadow,zt.hemisphereLights.value=V.state.hemi,zt.directionalShadowMap.value=V.state.directionalShadowMap,zt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,zt.spotShadowMap.value=V.state.spotShadowMap,zt.spotLightMatrix.value=V.state.spotLightMatrix,zt.spotLightMap.value=V.state.spotLightMap,zt.pointShadowMap.value=V.state.pointShadowMap,zt.pointShadowMatrix.value=V.state.pointShadowMatrix),J.currentProgram=qt,J.uniformsList=null,qt}function La(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=hr.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function Na(A,H){const $=yt.get(A);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function Vl(A,H,$,J,V){H.isScene!==!0&&(H=jt),L.resetTextureUnits();const gt=H.fog,bt=J.isMeshStandardMaterial?H.environment:null,Pt=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ki,Lt=(J.isMeshStandardMaterial?q:T).get(J.envMap||bt),Wt=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,qt=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),zt=!!$.morphAttributes.position,se=!!$.morphAttributes.normal,le=!!$.morphAttributes.color;let Ce=Kn;J.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ce=v.toneMapping);const be=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,oe=be!==void 0?be.length:0,kt=yt.get(J),Fe=d.state.lights;if(j===!0&&(rt===!0||A!==w)){const We=A===w&&J.id===b;pt.setState(J,A,We)}let he=!1;J.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Fe.state.version||kt.outputColorSpace!==Pt||V.isBatchedMesh&&kt.batching===!1||!V.isBatchedMesh&&kt.batching===!0||V.isBatchedMesh&&kt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&kt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&kt.instancing===!1||!V.isInstancedMesh&&kt.instancing===!0||V.isSkinnedMesh&&kt.skinning===!1||!V.isSkinnedMesh&&kt.skinning===!0||V.isInstancedMesh&&kt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&kt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&kt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&kt.instancingMorph===!1&&V.morphTexture!==null||kt.envMap!==Lt||J.fog===!0&&kt.fog!==gt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==pt.numPlanes||kt.numIntersection!==pt.numIntersection)||kt.vertexAlphas!==Wt||kt.vertexTangents!==qt||kt.morphTargets!==zt||kt.morphNormals!==se||kt.morphColors!==le||kt.toneMapping!==Ce||kt.morphTargetsCount!==oe)&&(he=!0):(he=!0,kt.__version=J.version);let ln=kt.currentProgram;he===!0&&(ln=Ss(J,H,V));let gi=!1,$e=!1,ji=!1;const Se=ln.getUniforms(),en=kt.uniforms;if(_t.useProgram(ln.program)&&(gi=!0,$e=!0,ji=!0),J.id!==b&&(b=J.id,$e=!0),gi||w!==A){_t.buffers.depth.getReversed()?(et.copy(A.projectionMatrix),Bh(et),zh(et),Se.setValue(D,"projectionMatrix",et)):Se.setValue(D,"projectionMatrix",A.projectionMatrix),Se.setValue(D,"viewMatrix",A.matrixWorldInverse);const Ye=Se.map.cameraPosition;Ye!==void 0&&Ye.setValue(D,Zt.setFromMatrixPosition(A.matrixWorld)),xt.logarithmicDepthBuffer&&Se.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Se.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,$e=!0,ji=!0)}if(V.isSkinnedMesh){Se.setOptional(D,V,"bindMatrix"),Se.setOptional(D,V,"bindMatrixInverse");const We=V.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Se.setValue(D,"boneTexture",We.boneTexture,L))}V.isBatchedMesh&&(Se.setOptional(D,V,"batchingTexture"),Se.setValue(D,"batchingTexture",V._matricesTexture,L),Se.setOptional(D,V,"batchingIdTexture"),Se.setValue(D,"batchingIdTexture",V._indirectTexture,L),Se.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&Se.setValue(D,"batchingColorTexture",V._colorsTexture,L));const nn=$.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&ot.update(V,$,ln),($e||kt.receiveShadow!==V.receiveShadow)&&(kt.receiveShadow=V.receiveShadow,Se.setValue(D,"receiveShadow",V.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(en.envMap.value=Lt,en.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(en.envMapIntensity.value=H.environmentIntensity),$e&&(Se.setValue(D,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&Gl(en,ji),gt&&J.fog===!0&&vt.refreshFogUniforms(en,gt),vt.refreshMaterialUniforms(en,J,W,mt,d.state.transmissionRenderTarget[A.id]),hr.upload(D,La(kt),en,L)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(hr.upload(D,La(kt),en,L),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Se.setValue(D,"center",V.center),Se.setValue(D,"modelViewMatrix",V.modelViewMatrix),Se.setValue(D,"normalMatrix",V.normalMatrix),Se.setValue(D,"modelMatrix",V.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const We=J.uniformsGroups;for(let Ye=0,Er=We.length;Ye<Er;Ye++){const $n=We[Ye];P.update($n,ln),P.bind($n,ln)}}return ln}function Gl(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Wl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(A,H,$){yt.get(A.texture).__webglTexture=H,yt.get(A.depthTexture).__webglTexture=$;const J=yt.get(A);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=$===void 0,J.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,H){const $=yt.get(A);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0};const Xl=D.createFramebuffer();this.setRenderTarget=function(A,H=0,$=0){N=A,y=H,R=$;let J=!0,V=null,gt=!1,bt=!1;if(A){const Lt=yt.get(A);if(Lt.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(D.FRAMEBUFFER,null),J=!1;else if(Lt.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Lt.__hasExternalTextures)L.rebindTextures(A,yt.get(A.texture).__webglTexture,yt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const zt=A.depthTexture;if(Lt.__boundDepthTexture!==zt){if(zt!==null&&yt.has(zt)&&(A.width!==zt.image.width||A.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const Wt=A.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(bt=!0);const qt=yt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qt[H])?V=qt[H][$]:V=qt[H],gt=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?V=yt.get(A).__webglMultisampledFramebuffer:Array.isArray(qt)?V=qt[$]:V=qt,F.copy(A.viewport),K.copy(A.scissor),Z=A.scissorTest}else F.copy(At).multiplyScalar(W).floor(),K.copy(Ht).multiplyScalar(W).floor(),Z=te;if($!==0&&(V=Xl),_t.bindFramebuffer(D.FRAMEBUFFER,V)&&J&&_t.drawBuffers(A,V),_t.viewport(F),_t.scissor(K),_t.setScissorTest(Z),gt){const Lt=yt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Lt.__webglTexture,$)}else if(bt){const Lt=yt.get(A.texture),Wt=H;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.__webglTexture,$,Wt)}else if(A!==null&&$!==0){const Lt=yt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Lt.__webglTexture,$)}b=-1},this.readRenderTargetPixels=function(A,H,$,J,V,gt,bt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){_t.bindFramebuffer(D.FRAMEBUFFER,Pt);try{const Lt=A.texture,Wt=Lt.format,qt=Lt.type;if(!xt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-J&&$>=0&&$<=A.height-V&&D.readPixels(H,$,J,V,O.convert(Wt),O.convert(qt),gt)}finally{const Lt=N!==null?yt.get(N).__webglFramebuffer:null;_t.bindFramebuffer(D.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(A,H,$,J,V,gt,bt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){const Lt=A.texture,Wt=Lt.format,qt=Lt.type;if(!xt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=A.width-J&&$>=0&&$<=A.height-V){_t.bindFramebuffer(D.FRAMEBUFFER,Pt);const zt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,zt),D.bufferData(D.PIXEL_PACK_BUFFER,gt.byteLength,D.STREAM_READ),D.readPixels(H,$,J,V,O.convert(Wt),O.convert(qt),0);const se=N!==null?yt.get(N).__webglFramebuffer:null;_t.bindFramebuffer(D.FRAMEBUFFER,se);const le=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Oh(D,le,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,zt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,gt),D.deleteBuffer(zt),D.deleteSync(le),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,H=null,$=0){A.isTexture!==!0&&(ii("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,A=arguments[1]);const J=Math.pow(2,-$),V=Math.floor(A.image.width*J),gt=Math.floor(A.image.height*J),bt=H!==null?H.x:0,Pt=H!==null?H.y:0;L.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,bt,Pt,V,gt),_t.unbindTexture()};const ql=D.createFramebuffer(),Yl=D.createFramebuffer();this.copyTextureToTexture=function(A,H,$=null,J=null,V=0,gt=null){A.isTexture!==!0&&(ii("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,A=arguments[1],H=arguments[2],gt=arguments[3]||0,$=null),gt===null&&(V!==0?(ii("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=V,V=0):gt=0);let bt,Pt,Lt,Wt,qt,zt,se,le,Ce;const be=A.isCompressedTexture?A.mipmaps[gt]:A.image;if($!==null)bt=$.max.x-$.min.x,Pt=$.max.y-$.min.y,Lt=$.isBox3?$.max.z-$.min.z:1,Wt=$.min.x,qt=$.min.y,zt=$.isBox3?$.min.z:0;else{const nn=Math.pow(2,-V);bt=Math.floor(be.width*nn),Pt=Math.floor(be.height*nn),A.isDataArrayTexture?Lt=be.depth:A.isData3DTexture?Lt=Math.floor(be.depth*nn):Lt=1,Wt=0,qt=0,zt=0}J!==null?(se=J.x,le=J.y,Ce=J.z):(se=0,le=0,Ce=0);const oe=O.convert(H.format),kt=O.convert(H.type);let Fe;H.isData3DTexture?(L.setTexture3D(H,0),Fe=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(L.setTexture2DArray(H,0),Fe=D.TEXTURE_2D_ARRAY):(L.setTexture2D(H,0),Fe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);const he=D.getParameter(D.UNPACK_ROW_LENGTH),ln=D.getParameter(D.UNPACK_IMAGE_HEIGHT),gi=D.getParameter(D.UNPACK_SKIP_PIXELS),$e=D.getParameter(D.UNPACK_SKIP_ROWS),ji=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,be.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,be.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wt),D.pixelStorei(D.UNPACK_SKIP_ROWS,qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zt);const Se=A.isDataArrayTexture||A.isData3DTexture,en=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const nn=yt.get(A),We=yt.get(H),Ye=yt.get(nn.__renderTarget),Er=yt.get(We.__renderTarget);_t.bindFramebuffer(D.READ_FRAMEBUFFER,Ye.__webglFramebuffer),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,Er.__webglFramebuffer);for(let $n=0;$n<Lt;$n++)Se&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.get(A).__webglTexture,V,zt+$n),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.get(H).__webglTexture,gt,Ce+$n)),D.blitFramebuffer(Wt,qt,bt,Pt,se,le,bt,Pt,D.DEPTH_BUFFER_BIT,D.NEAREST);_t.bindFramebuffer(D.READ_FRAMEBUFFER,null),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||yt.has(A)){const nn=yt.get(A),We=yt.get(H);_t.bindFramebuffer(D.READ_FRAMEBUFFER,ql),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,Yl);for(let Ye=0;Ye<Lt;Ye++)Se?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,nn.__webglTexture,V,zt+Ye):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,nn.__webglTexture,V),en?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,We.__webglTexture,gt,Ce+Ye):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,We.__webglTexture,gt),V!==0?D.blitFramebuffer(Wt,qt,bt,Pt,se,le,bt,Pt,D.COLOR_BUFFER_BIT,D.NEAREST):en?D.copyTexSubImage3D(Fe,gt,se,le,Ce+Ye,Wt,qt,bt,Pt):D.copyTexSubImage2D(Fe,gt,se,le,Wt,qt,bt,Pt);_t.bindFramebuffer(D.READ_FRAMEBUFFER,null),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else en?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Fe,gt,se,le,Ce,bt,Pt,Lt,oe,kt,be.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(Fe,gt,se,le,Ce,bt,Pt,Lt,oe,be.data):D.texSubImage3D(Fe,gt,se,le,Ce,bt,Pt,Lt,oe,kt,be):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,gt,se,le,bt,Pt,oe,kt,be.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,gt,se,le,be.width,be.height,oe,be.data):D.texSubImage2D(D.TEXTURE_2D,gt,se,le,bt,Pt,oe,kt,be);D.pixelStorei(D.UNPACK_ROW_LENGTH,he),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ln),D.pixelStorei(D.UNPACK_SKIP_PIXELS,gi),D.pixelStorei(D.UNPACK_SKIP_ROWS,$e),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ji),gt===0&&H.generateMipmaps&&D.generateMipmap(Fe),_t.unbindTexture()},this.copyTextureToTexture3D=function(A,H,$=null,J=null,V=0){return A.isTexture!==!0&&(ii("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,J=arguments[1]||null,A=arguments[2],H=arguments[3],V=arguments[4]||0),ii('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,H,$,J,V)},this.initRenderTarget=function(A){yt.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),_t.unbindTexture()},this.resetState=function(){y=0,R=0,N=null,_t.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}class Ag extends hu{constructor(){super();const t=new ie;t.deleteAttribute("uv");const e=new Ot({side:Ve}),n=new Ot,i=new Dl(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new I(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new I(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new I(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new I(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new I(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new I(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const f=new I(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const m=new I(t,Fi(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);const u=new I(t,Fi(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const p=new I(t,Fi(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);const _=new I(t,Fi(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const g=new I(t,Fi(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const d=new I(t,Fi(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Fi(s){const t=new ue;return t.color.setScalar(s),t}function Aa(s="#ffffff",t="#ffe082",e="rgba(255,190,60,0)"){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d"),r=i.createRadialGradient(128,128,2,128,128,126);r.addColorStop(0,s),r.addColorStop(.28,t),r.addColorStop(.65,e),r.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=r,i.fillRect(0,0,256,256);const o=new de(n);return o.colorSpace=ee,o}function Rg(){const t=document.createElement("canvas"),e=document.createElement("canvas");t.width=e.width=1024,t.height=e.height=1024;const n=t.getContext("2d"),i=e.getContext("2d"),r=n.createRadialGradient(512,512,40,512,512,520);r.addColorStop(0,"#fbf6eb"),r.addColorStop(.55,"#eee5d4"),r.addColorStop(1,"#ddd0b7"),n.fillStyle=r,n.fillRect(0,0,1024,1024),i.fillStyle="#c8c8c8",i.fillRect(0,0,1024,1024);for(let c=0;c<80;c++){n.strokeStyle=c%3===0?"rgba(170, 152, 122, 0.22)":"rgba(255, 252, 244, 0.35)",n.lineWidth=1+Math.random()*2.5,i.strokeStyle="rgba(145, 145, 145, 0.28)",i.lineWidth=1.5,n.beginPath(),i.beginPath();let l=Math.random()*1024,h=Math.random()*1024;n.moveTo(l,h),i.moveTo(l,h);for(let f=0;f<6;f++)l+=(Math.random()-.5)*140,h+=(Math.random()-.5)*140,n.lineTo(l,h),i.lineTo(l,h);n.stroke(),i.stroke()}[115,210,315,420,488].forEach((c,l)=>{n.strokeStyle=l%2===0?"#d8a63c":"rgba(155, 138, 108, 0.55)",n.lineWidth=l%2===0?6:2.5,n.beginPath(),n.arc(512,512,c,0,Math.PI*2),n.stroke(),i.strokeStyle="#555555",i.lineWidth=4,i.beginPath(),i.arc(512,512,c,0,Math.PI*2),i.stroke()});for(let c=0;c<20;c++){const l=c/20*Math.PI*2;n.strokeStyle=c%2===0?"rgba(216, 166, 60, 0.52)":"rgba(150, 135, 110, 0.36)",n.lineWidth=c%2===0?3.5:2,n.beginPath(),n.moveTo(512+Math.cos(l)*115,512+Math.sin(l)*115),n.lineTo(512+Math.cos(l)*500,512+Math.sin(l)*500),n.stroke(),i.strokeStyle="#686868",i.lineWidth=3,i.beginPath(),i.moveTo(512+Math.cos(l)*115,512+Math.sin(l)*115),i.lineTo(512+Math.cos(l)*500,512+Math.sin(l)*500),i.stroke()}n.strokeStyle="#e3b03b",n.lineWidth=5,n.beginPath();for(let c=0;c<=5;c++){const l=c*2%5/5*Math.PI*2-Math.PI/2,h=512+Math.cos(l)*108,f=512+Math.sin(l)*108;c===0?n.moveTo(h,f):n.lineTo(h,f)}n.stroke();const o=new de(t);o.colorSpace=ee,o.anisotropy=8;const a=new de(e);return a.anisotropy=8,{map:o,bumpMap:a}}function Vm(){const s=document.createElement("canvas"),t=document.createElement("canvas");s.width=t.width=512,s.height=t.height=512;const e=s.getContext("2d"),n=t.getContext("2d");e.fillStyle="#f2ebdc",e.fillRect(0,0,512,512),n.fillStyle="#a0a0a0",n.fillRect(0,0,512,512);const i=16,r=512/i;for(let c=0;c<i;c++){const l=c*r,h=e.createLinearGradient(l,0,l+r,0);h.addColorStop(0,"#d8ccb4"),h.addColorStop(.5,"#fbf7ee"),h.addColorStop(1,"#d8ccb4"),e.fillStyle=h,e.fillRect(l,0,r,512);const f=n.createLinearGradient(l,0,l+r,0);f.addColorStop(0,"#555"),f.addColorStop(.5,"#efefef"),f.addColorStop(1,"#555"),n.fillStyle=f,n.fillRect(l,0,r,512)}e.fillStyle="#d9a438",e.fillRect(0,24,512,16),e.fillRect(0,470,512,16);const o=new de(s);o.colorSpace=ee;const a=new de(t);return{map:o,bumpMap:a}}function Gm(){const s=document.createElement("canvas");s.width=512,s.height=1024;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,512,0);e.addColorStop(0,"#590d16"),e.addColorStop(.12,"#8b1623"),e.addColorStop(.5,"#a61c2c"),e.addColorStop(.88,"#8b1623"),e.addColorStop(1,"#590d16"),t.fillStyle=e,t.fillRect(0,0,512,1024);for(let i=0;i<6e3;i++)t.fillStyle=Math.random()>.5?"rgba(255,215,170,0.035)":"rgba(0,0,0,0.06)",t.fillRect(Math.random()*512,Math.random()*1024,3,2);t.fillStyle="#e8b948",t.fillRect(28,0,18,1024),t.fillRect(466,0,18,1024),t.fillStyle="#fff0b3",t.fillRect(54,0,5,1024),t.fillRect(453,0,5,1024),t.strokeStyle="#f3c654",t.lineWidth=5;for(let i=128;i<1024;i+=256){t.beginPath(),t.arc(256,i,64,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(256,i,42,0,Math.PI*2),t.stroke();for(let r=0;r<8;r++){const o=r/8*Math.PI*2;t.beginPath(),t.moveTo(256+Math.cos(o)*44,i+Math.sin(o)*44),t.lineTo(256+Math.cos(o)*76,i+Math.sin(o)*76),t.stroke()}}const n=new de(s);return n.wrapS=n.wrapT=Ge,n.repeat.set(1,3.5),n.colorSpace=ee,n}function Wm(){const s=document.createElement("canvas");s.width=512,s.height=768;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,768);e.addColorStop(0,"#fff7cc"),e.addColorStop(.28,"#f5c542"),e.addColorStop(.55,"#3b82f6"),e.addColorStop(.82,"#1e3a8a"),e.addColorStop(1,"#1e1b4b"),t.fillStyle=e,t.fillRect(0,0,512,768);const n=t.createRadialGradient(256,210,12,256,210,160);n.addColorStop(0,"#ffffff"),n.addColorStop(.45,"#fde047"),n.addColorStop(1,"rgba(245, 197, 66, 0)"),t.fillStyle=n,t.beginPath(),t.arc(256,210,160,0,Math.PI*2),t.fill(),["#f5c542","#2ecc71","#2998ff","#ff4733","#c68346"].forEach((o,a)=>{const c=a/5*Math.PI*2-Math.PI/2,l=256+Math.cos(c)*115,h=480+Math.sin(c)*115;t.fillStyle=o,t.beginPath(),t.arc(l,h,42,0,Math.PI*2),t.fill(),t.strokeStyle="#1f1912",t.lineWidth=8,t.stroke()}),t.strokeStyle="#231b12",t.lineWidth=10;for(let o=64;o<512;o+=128)t.beginPath(),t.moveTo(o,0),t.lineTo(o,768),t.stroke();for(let o=128;o<768;o+=128)t.beginPath(),t.moveTo(0,o),t.lineTo(512,o),t.stroke();t.strokeRect(10,10,492,748);const r=new de(s);return r.colorSpace=ee,r}function Pg(){const s=document.createElement("canvas"),t=document.createElement("canvas");s.width=t.width=512,s.height=t.height=512;const e=s.getContext("2d"),n=t.getContext("2d");e.fillStyle="#4f3523",e.fillRect(0,0,512,512),n.fillStyle="#777",n.fillRect(0,0,512,512);for(let o=0;o<420;o++){const a=Math.random()*512,c=Math.random()*512,l=35+Math.random()*110,h=3+Math.random()*8;e.fillStyle=Math.random()>.5?"#3b2517":"#6b4931",e.fillRect(a,c,h,l),n.fillStyle=Math.random()>.5?"#2a2a2a":"#d6d6d6",n.fillRect(a,c,h,l)}const i=new de(s);i.wrapS=i.wrapT=Ge,i.repeat.set(2,4),i.colorSpace=ee;const r=new de(t);return r.wrapS=r.wrapT=Ge,r.repeat.set(2,4),{map:i,bumpMap:r}}function Xm(s="green"){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.clearRect(0,0,512,512);const n={green:["#24592c","#337a3a","#489e47","#6cc255","#9ee06e"],golden:["#b56e1c","#d98f24","#f2b838","#ffd966","#fff0a8"],blossom:["#c95b84","#e37ba2","#f7a6c4","#ffd0e2","#fff0f6"]},i=n[s]||n.green;for(let o=0;o<88;o++){const a=Math.random()*Math.PI*2,c=Math.pow(Math.random(),.72)*165,l=256+Math.cos(a)*c,h=256+Math.sin(a)*c,f=a+(Math.random()-.5)*1.1,m=34+Math.random()*34,u=16+Math.random()*14,p=Math.max(0,Math.min(4,Math.floor((256-h)*.009+2.1+Math.random()*1.3)));e.save(),e.translate(l,h),e.rotate(f),e.fillStyle=i[p],e.beginPath(),e.moveTo(-m*.5,0),e.quadraticCurveTo(0,-u,m*.5,0),e.quadraticCurveTo(0,u,-m*.5,0),e.closePath(),e.fill(),e.strokeStyle="rgba(255,255,220,0.22)",e.lineWidth=1.5,e.beginPath(),e.moveTo(-m*.4,0),e.lineTo(m*.35,0),e.stroke(),e.restore()}const r=new de(t);return r.colorSpace=ee,r}function Ig(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,512,512);e.addColorStop(0,"#4f8c42"),e.addColorStop(.5,"#5da34c"),e.addColorStop(1,"#447a39"),t.fillStyle=e,t.fillRect(0,0,512,512);for(let i=0;i<6500;i++){const r=Math.random()*512,o=Math.random()*512;t.fillStyle=i%3===0?"rgba(135, 200, 92, 0.45)":i%3===1?"rgba(52, 95, 42, 0.4)":"rgba(225, 240, 145, 0.16)",t.fillRect(r,o,2,7+Math.random()*4)}const n=new de(s);return n.wrapS=n.wrapT=Ge,n.repeat.set(22,22),n.colorSpace=ee,n}function Lg(){const t=document.createElement("canvas"),e=document.createElement("canvas");t.width=e.width=512,t.height=e.height=512;const n=t.getContext("2d"),i=e.getContext("2d");n.fillStyle="#9a8e7a",n.fillRect(0,0,512,512),i.fillStyle="#404040",i.fillRect(0,0,512,512);const r=16,o=12,a=512/r,c=512/o;for(let f=0;f<r;f++){const m=f%2*(c*.5);for(let u=-1;u<=o;u++){const p=u*c+m+2,_=f*a+2,g=192+(f*37+u*53)%36-18;n.fillStyle=`rgb(${g+12}, ${g+4}, ${g-12})`,n.fillRect(p,_,c-4,a-4),i.fillStyle=`rgb(${180+(f*19+u*29)%45}, ${180+(f*19+u*29)%45}, ${180+(f*19+u*29)%45})`,i.fillRect(p+1,_+1,c-6,a-6)}}const l=new de(t);l.wrapS=l.wrapT=Ge,l.repeat.set(18,18),l.colorSpace=ee,l.anisotropy=8;const h=new de(e);return h.wrapS=h.wrapT=Ge,h.repeat.set(18,18),{map:l,bumpMap:h}}function qm(s="#e6dcc8",t="#593e28",e="#ffd984"){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,512,340),i.fillStyle="#bfb4a0",i.fillRect(0,340,512,172),i.strokeStyle="rgba(90, 82, 70, 0.45)",i.lineWidth=3;for(let c=368;c<512;c+=36)i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.stroke();i.fillStyle=t,i.fillRect(0,0,512,18),i.fillRect(0,168,512,16),i.fillRect(0,332,512,18),[0,165,335,494].forEach(c=>i.fillRect(c,0,18,340)),i.strokeStyle=t,i.lineWidth=10,i.beginPath(),i.moveTo(18,18),i.lineTo(165,168),i.moveTo(494,18),i.lineTo(353,168),i.stroke();const r=[86,256,424];[68,224].forEach(c=>{r.forEach(l=>{i.fillStyle=t,i.fillRect(l-34,c-6,68,86);const h=i.createLinearGradient(l,c,l,c+74);h.addColorStop(0,"#6a87a8"),h.addColorStop(.55,e),h.addColorStop(1,"#f0a848"),i.fillStyle=h,i.fillRect(l-26,c+2,52,70),i.fillStyle=t,i.fillRect(l-2,c+2,4,70),i.fillRect(l-26,c+35,52,4),i.fillStyle="#d4c8b2",i.fillRect(l-38,c+76,76,8)})}),i.fillStyle=t,i.fillRect(216,392,80,120),i.fillStyle="#422c1b",i.fillRect(224,400,64,112),i.fillStyle="#e6b84c",i.beginPath(),i.arc(274,460,5,0,Math.PI*2),i.fill(),[92,420].forEach(c=>{i.fillStyle=t,i.fillRect(c-44,396,88,72),i.fillStyle=e,i.fillRect(c-36,404,72,56),i.fillStyle=t,i.fillRect(c-2,404,4,56)});const a=new de(n);return a.colorSpace=ee,a}function Ng(s="#9e4738",t="#733024"){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d");n.fillStyle=s,n.fillRect(0,0,256,256);for(let r=0;r<256;r+=22){n.fillStyle=t,n.fillRect(0,r,256,4);for(let o=r%44===0?0:12;o<256;o+=24)n.strokeStyle="rgba(0,0,0,0.22)",n.lineWidth=2,n.beginPath(),n.arc(o+12,r+10,11,0,Math.PI),n.stroke()}const i=new de(e);return i.wrapS=i.wrapT=Ge,i.repeat.set(3,2),i.colorSpace=ee,i}function Ym({skinTone:s="#fde4cf",eyeColor:t="#f5b82e",hairColor:e="#e4e8f0"}){const n=document.createElement("canvas");n.width=1024,n.height=1024;const i=n.getContext("2d"),r=i.createLinearGradient(0,260,0,780);r.addColorStop(0,s),r.addColorStop(.7,s),r.addColorStop(1,"#ecc0a8"),i.fillStyle=r,i.fillRect(0,0,1024,1024),[412,612].forEach(a=>{const c=i.createRadialGradient(a,608,6,a,608,56);c.addColorStop(0,"rgba(255, 118, 128, 0.34)"),c.addColorStop(1,"rgba(255, 118, 128, 0)"),i.fillStyle=c,i.beginPath(),i.ellipse(a,608,36,52,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255, 110, 125, 0.24)",i.lineWidth=3;for(let l=-1;l<=1;l++)i.beginPath(),i.moveTo(a+l*11-5,616),i.lineTo(a+l*11+5,598),i.stroke()}),[444,580].forEach((a,c)=>{const l=c===0?-1:1;i.fillStyle="rgba(130, 74, 78, 0.20)",i.beginPath(),i.ellipse(a,496,36,52,0,Math.PI,Math.PI*2),i.fill();const h=i.createLinearGradient(a,476,a,594);h.addColorStop(0,"#cfd4e6"),h.addColorStop(.28,"#f8f9ff"),h.addColorStop(1,"#ffffff"),i.fillStyle=h,i.beginPath(),i.ellipse(a,534,33,60,0,0,Math.PI*2),i.fill();const f=i.createLinearGradient(a,480,a,590);f.addColorStop(0,"#0e1022"),f.addColorStop(.22,"#241c38"),f.addColorStop(.48,t),f.addColorStop(.76,t),f.addColorStop(.92,"#fff5c8"),f.addColorStop(1,"#ffffff"),i.fillStyle=f,i.beginPath(),i.ellipse(a,536,24.5,49,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(15, 12, 28, 0.55)",i.lineWidth=4,i.beginPath(),i.ellipse(a,536,24.5,49,0,0,Math.PI*2),i.stroke(),i.fillStyle="#0c0c1a",i.beginPath(),i.ellipse(a,533,10.5,22,0,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255, 255, 248, 0.88)",i.lineWidth=6.5,i.beginPath(),i.arc(a,544,17,.22,Math.PI-.22),i.stroke(),i.fillStyle="#ffffff",i.beginPath(),i.ellipse(a-9.5,506,8.2,13.5,-.15,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(a+9.5,554,4.4,7.2,0,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(a+7,496,3.2,4.8,0,0,Math.PI*2),i.fill(),i.strokeStyle="#181118",i.lineWidth=13.5,i.lineCap="round",i.beginPath(),i.moveTo(a-33,514+l*4),i.quadraticCurveTo(a,456,a+33,514-l*4),i.stroke(),i.lineWidth=8.5,i.beginPath(),i.moveTo(a+l*30,508),i.lineTo(a+l*41,494),i.stroke(),i.strokeStyle="rgba(42, 26, 34, 0.52)",i.lineWidth=4.2,i.beginPath(),i.moveTo(a-22,586),i.quadraticCurveTo(a,598,a+22,586),i.stroke(),i.strokeStyle="rgba(104, 62, 54, 0.58)",i.lineWidth=4,i.beginPath(),i.moveTo(a-26,466),i.quadraticCurveTo(a,444,a+26,466),i.stroke(),i.strokeStyle=e==="#e4e8f0"?"#707486":e,i.lineWidth=7.2,i.beginPath(),i.moveTo(a-27,428-l*6),i.quadraticCurveTo(a,412,a+27,428+l*6),i.stroke()}),i.fillStyle="rgba(175, 112, 88, 0.36)",i.beginPath(),i.ellipse(515,598,3.6,8.5,.15,0,Math.PI*2),i.fill(),i.fillStyle="rgba(255, 250, 245, 0.55)",i.beginPath(),i.ellipse(509,593,2.5,6.5,0,0,Math.PI*2),i.fill(),i.fillStyle="rgba(218, 118, 118, 0.34)",i.beginPath(),i.ellipse(512,656,17,10,0,0,Math.PI*2),i.fill(),i.strokeStyle="#9c4a46",i.lineWidth=5.5,i.lineCap="round",i.beginPath(),i.moveTo(492,648),i.quadraticCurveTo(512,664,532,648),i.stroke(),i.fillStyle="rgba(255, 245, 245, 0.65)",i.beginPath(),i.ellipse(512,659,6,3.5,0,0,Math.PI*2),i.fill();const o=new de(n);return o.colorSpace=ee,o.anisotropy=8,o}function Dg(){return new Promise(s=>{const t=new Image;t.crossOrigin="anonymous",t.onload=()=>{const e=[],n=t.width/5,i=Math.floor(t.height*.74),r=Math.floor(t.height*.08);for(let o=0;o<5;o++){const a=document.createElement("canvas"),c=384;a.width=c,a.height=c;const l=a.getContext("2d"),h=Math.floor(o*n+n*.06),f=Math.floor(n*.88);l.drawImage(t,h,r,f,i,32,16,c-64,c-32);const m=l.getImageData(0,0,c,c),u=m.data;for(let _=0;_<u.length;_+=4){const g=u[_],d=u[_+1],M=u[_+2],x=Math.max(g,d,M),v=Math.min(g,d,M),S=x-v,y=.299*g+.587*d+.114*M,R=Math.max(y-40,S*1.45-16),N=Math.max(0,Math.min(1,R/38)),b=_/4%c,w=Math.floor(_/4/c),F=(b-c/2)/(c*.48),K=(w-c/2)/(c*.48),Z=Math.max(0,Math.min(1,(1-Math.hypot(F,K))*3.8));u[_+3]=Math.round(N*Z*255)}l.putImageData(m,0,0);const p=new de(a);p.colorSpace=ee,e.push(p)}s(e)},t.onerror=()=>s([]),t.src="./assets/stones/bo_5_vien_da_ngu_hanh.jpg"})}let ho=null,uo=null;function Hl(s){const t=document.createElement("canvas");t.width=256,t.height=1;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,0);s.forEach(([r,o])=>n.addColorStop(r,o)),e.fillStyle=n,e.fillRect(0,0,256,1);const i=new de(t);return i.minFilter=an,i.magFilter=an,i.generateMipmaps=!1,i}function Km(){return ho||(ho=Hl([[0,"#6a6d85"],[.36,"#767a96"],[.44,"#c7cad8"],[.74,"#eceef5"],[.82,"#ffffff"],[1,"#ffffff"]])),ho}function Zm(){return uo||(uo=Hl([[0,"#d89b8d"],[.34,"#e3ad9e"],[.44,"#f8dfd4"],[.84,"#fff7f2"],[1,"#ffffff"]])),uo}function vn({color:s=16777215,map:t=null,bumpMap:e=null,bumpScale:n=.04,isSkin:i=!1,isHair:r=!1,isMetal:o=!1,rimColor:a=16774097,rimStrength:c=.42,emissive:l=0,emissiveIntensity:h=0,side:f=On,transparent:m=!1,opacity:u=1}){if(o)return new Ot({color:s,map:t,bumpMap:e,bumpScale:n,roughness:.24,metalness:.88,emissive:l,emissiveIntensity:h,side:f,transparent:m,opacity:u});const p=new $u({color:s,map:t,bumpMap:e,bumpScale:n,gradientMap:i?Zm():Km(),emissive:l,emissiveIntensity:h,side:f,transparent:m,opacity:u}),_=new Ut(a);return p.customProgramCacheKey=()=>"anime_toon_rim_v1",p.onBeforeCompile=g=>{g.uniforms.uAnimeRimColor={value:_},g.uniforms.uAnimeRimStrength={value:c},g.uniforms.uIsHair={value:r?1:0},g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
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
        #include <dithering_fragment>`)},p}const Kc=new Map;function ke(s,t=.0085,e=2497828){const n=`${e}_${t.toFixed(4)}`;let i=Kc.get(n);i||(i=new ue({color:e,side:Ve}),i.customProgramCacheKey=()=>"anime_outline_v1",i.onBeforeCompile=o=>{o.uniforms.uOutlineThick={value:t},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uOutlineThick;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += normalize(objectNormal) * uOutlineThick;`)},Kc.set(n,i));const r=new I(s.geometry,i);return r.name="anime_outline",r.castShadow=!1,r.receiveShadow=!1,s.add(r),r}const fo=new Map;function $m(s="#e4e8f0"){if(fo.has(s))return fo.get(s);const t=document.createElement("canvas");t.width=256,t.height=512;const e=t.getContext("2d"),n=new Ut(s),i=n.clone().multiplyScalar(.76),r=n.clone().lerp(new Ut(16777215),.28),o=e.createLinearGradient(0,0,0,512);o.addColorStop(0,"#"+i.getHexString()),o.addColorStop(.28,"#"+n.getHexString()),o.addColorStop(.52,"#"+r.getHexString()),o.addColorStop(.78,"#"+n.getHexString()),o.addColorStop(1,"#"+i.getHexString()),e.fillStyle=o,e.fillRect(0,0,256,512);for(let l=0;l<256;l+=3){const h=Math.sin(l*.42)*.5+.5;e.fillStyle=h>.55?"rgba(255,255,255,0.14)":"rgba(20,16,32,0.10)",e.fillRect(l,0,1.8,512)}const a=e.createLinearGradient(0,165,0,245);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,0.34)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.fillRect(0,165,256,80);const c=new de(t);return c.colorSpace=ee,c.wrapS=c.wrapT=Ge,fo.set(s,c),c}const po=new Map;function mo(s,t=15251784,e=1973030){const n=`${s}_${t}_${e}`;if(po.has(n))return po.get(n);const i=document.createElement("canvas");i.width=512,i.height=512;const r=i.getContext("2d"),o=new Ut(s),a=o.clone().multiplyScalar(.68),c=new Ut(t),l=new Ut(e),h=r.createLinearGradient(0,0,0,512);h.addColorStop(0,"#"+o.getHexString()),h.addColorStop(.65,"#"+o.clone().multiplyScalar(.88).getHexString()),h.addColorStop(1,"#"+a.getHexString()),r.fillStyle=h,r.fillRect(0,0,512,512),r.strokeStyle="rgba(255,255,255,0.06)",r.lineWidth=1;for(let m=0;m<512;m+=8)r.beginPath(),r.moveTo(0,m),r.lineTo(512,m),r.stroke(),r.beginPath(),r.moveTo(m,0),r.lineTo(m,512),r.stroke();r.strokeStyle="rgba(255, 240, 190, 0.22)",r.lineWidth=2;for(let m=32;m<440;m+=64)for(let u=32;u<512;u+=64)r.beginPath(),r.moveTo(u,m-20),r.lineTo(u+20,m),r.lineTo(u,m+20),r.lineTo(u-20,m),r.closePath(),r.stroke(),r.beginPath(),r.arc(u,m,4,0,Math.PI*2),r.stroke();r.fillStyle="#"+l.getHexString(),r.fillRect(0,444,512,68),r.fillStyle="#"+c.getHexString(),r.fillRect(0,434,512,12),r.fillRect(0,496,512,10),r.fillRect(0,12,512,8),r.strokeStyle="#"+c.getHexString(),r.lineWidth=3;for(let m=16;m<512;m+=32)r.beginPath(),r.arc(m,470,12,0,Math.PI*2),r.stroke();const f=new de(i);return f.colorSpace=ee,f.wrapS=f.wrapT=Ge,po.set(n,f),f}const go=new Map;function Jm(s=2893860,t=16106818){const e=`${s}_${t}`;if(go.has(e))return go.get(e);const n=document.createElement("canvas");n.width=256,n.height=512;const i=n.getContext("2d"),r=new Ut(s),o=new Ut(t),a=i.createLinearGradient(0,0,256,0);a.addColorStop(0,"#"+r.clone().multiplyScalar(.65).getHexString()),a.addColorStop(.5,"#"+r.clone().lerp(new Ut(16777215),.18).getHexString()),a.addColorStop(1,"#"+r.clone().multiplyScalar(.65).getHexString()),i.fillStyle=a,i.fillRect(0,0,256,512),i.strokeStyle="rgba(255,255,255,0.12)",i.lineWidth=2;for(let l=0;l<512;l+=10){i.beginPath();for(let h=0;h<=256;h+=16){const f=l+Math.sin(h*.06+l*.04)*7;h===0?i.moveTo(h,f):i.lineTo(h,f)}i.stroke()}i.strokeStyle="#"+o.getHexString(),i.shadowColor="#"+o.getHexString(),i.shadowBlur=10,i.lineWidth=3.5,i.beginPath(),i.moveTo(128,24),i.lineTo(128,488),i.stroke();for(let l=64;l<460;l+=56)i.beginPath(),i.moveTo(128,l-16),i.lineTo(148,l),i.lineTo(128,l+16),i.lineTo(108,l),i.closePath(),i.stroke();const c=new de(n);return c.colorSpace=ee,c.wrapS=c.wrapT=Ge,go.set(e,c),c}const Vi=new Map;function jm(s="#8c5e35",t="#59381d"){const e=`wood_${s}_${t}`;if(Vi.has(e))return Vi.get(e);const n=document.createElement("canvas");n.width=n.height=512;const i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,512,512);const r=64;for(let a=0;a<8;a++){const c=a*r;i.fillStyle=a%2===0?"rgba(255,240,210,0.06)":"rgba(20,10,0,0.07)",i.fillRect(0,c,512,r);for(let h=0;h<16;h++){i.strokeStyle=h%2===0?"rgba(60,32,12,0.16)":"rgba(255,220,175,0.08)",i.lineWidth=1.4,i.beginPath();const f=c+4+h/16*(r-8);i.moveTo(0,f),i.bezierCurveTo(160,f+Math.sin(h+a)*3,350,f-Math.cos(h)*3,512,f),i.stroke()}i.fillStyle=t,i.fillRect(0,c,512,3);const l=a*173%420+40;i.fillRect(l,c,3,r)}const o=new de(n);return o.colorSpace=ee,o.wrapS=o.wrapT=Ge,Vi.set(e,o),o}function Qm(s="#ede5d5",t="#c5b89e",e="#d4a644"){const n=`tile_${s}_${t}_${e}`;if(Vi.has(n))return Vi.get(n);const i=document.createElement("canvas");i.width=i.height=512;const r=i.getContext("2d");r.fillStyle=s,r.fillRect(0,0,512,512);for(let a=0;a<512;a+=128)for(let c=0;c<512;c+=128)r.strokeStyle=t,r.lineWidth=4,r.strokeRect(c+2,a+2,124,124),r.fillStyle=e,r.beginPath(),r.moveTo(c+64,a+54),r.lineTo(c+74,a+64),r.lineTo(c+64,a+74),r.lineTo(c+54,a+64),r.closePath(),r.fill();const o=new de(i);return o.colorSpace=ee,o.wrapS=o.wrapT=Ge,Vi.set(n,o),o}function Zc(s,t="",e="#f5c542"){const n=document.createElement("canvas");n.width=512,n.height=144;const i=n.getContext("2d");i.fillStyle="#121728",i.fillRect(0,0,512,144),i.strokeStyle=e,i.lineWidth=8,i.strokeRect(8,8,496,128),i.strokeStyle="rgba(255,255,255,0.28)",i.lineWidth=2,i.strokeRect(16,16,480,112),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff8e2",i.font='bold 28px "Segoe UI", system-ui, sans-serif',i.fillText(s,256,t?56:72,460),t&&(i.fillStyle=e,i.font='bold 20px "Segoe UI", system-ui, sans-serif',i.fillText(t,256,102,460));const r=new de(n);return r.colorSpace=ee,r}class Ug{constructor(){this.reset()}reset(){this.solidBoxes=[],this.solidCylinders=[],this.walkSurfaces=[],this.basementCuts=[],this.roomZones=[]}addBox(t,e,n,i,r,o,a={}){this.solidBoxes.push({minX:Math.min(t,e),maxX:Math.max(t,e),minY:Math.min(n,i),maxY:Math.max(n,i),minZ:Math.min(r,o),maxZ:Math.max(r,o),blockCam:a.blockCam!==!1,tag:a.tag||""})}addBoxCenter(t,e,n,i,r,o,a={}){this.addBox(t-i/2,t+i/2,e-r/2,e+r/2,n-o/2,n+o/2,a)}addCylinder(t,e,n,i=-20,r=80){this.solidCylinders.push({x:t,z:e,r:n,minY:i,maxY:r})}addFloor(t,e,n,i,r,o=.42){const a=Math.min(t,e),c=Math.max(t,e),l=Math.min(n,i),h=Math.max(n,i);this.walkSurfaces.push({minX:a,maxX:c,minZ:l,maxZ:h,minY:r-o,maxY:r,thickness:o,getY:()=>r})}addRamp(t,e,n,i,r,o,a,c,l){const h=Math.min(t,e),f=Math.max(t,e),m=Math.min(n,i),u=Math.max(n,i),p=a-o||1;this.walkSurfaces.push({minX:h,maxX:f,minZ:m,maxZ:u,minY:Math.min(c,l)-.5,maxY:Math.max(c,l),thickness:.45,isStair:!0,getY:(_,g)=>{const M=Math.max(0,Math.min(1,((r==="x"?_:g)-o)/p));return c+(l-c)*M}})}addBasementCut(t,e,n,i,r=-6.5){this.basementCuts.push({minX:Math.min(t,e),maxX:Math.max(t,e),minZ:Math.min(n,i),maxZ:Math.max(n,i),minY:r})}addRoomZone({minX:t,maxX:e,minY:n,maxY:i,minZ:r,maxZ:o,building:a,floor:c,room:l,roomNumber:h=null}){this.roomZones.push({minX:Math.min(t,e),maxX:Math.max(t,e),minY:Math.min(n,i),maxY:Math.max(n,i),minZ:Math.min(r,o),maxZ:Math.max(r,o),building:a,floor:c,room:l,roomNumber:h})}mergeLocal(t,e=0,n=0,i=0){if(t){if(t.solidBoxes)for(const r of t.solidBoxes)this.addBox(r.minX+e,r.maxX+e,r.minY+n,r.maxY+n,r.minZ+i,r.maxZ+i,r);if(t.solidCylinders)for(const r of t.solidCylinders)this.addCylinder(r.x+e,r.z+i,r.r,r.minY+n,r.maxY+n);if(t.walkSurfaces)for(const r of t.walkSurfaces)if(r.type==="ramp"){const o=r.axis==="x"?r.axisStart+e:r.axisStart+i,a=r.axis==="x"?r.axisEnd+e:r.axisEnd+i;this.addRamp(r.minX+e,r.maxX+e,r.minZ+i,r.maxZ+i,r.axis,o,a,r.yStart+n,r.yEnd+n)}else this.addFloor(r.minX+e,r.maxX+e,r.minZ+i,r.maxZ+i,r.topY+n,r.thickness??.42);if(t.basementCuts)for(const r of t.basementCuts)this.addBasementCut(r.minX+e,r.maxX+e,r.minZ+i,r.maxZ+i,r.minY+n);if(t.roomZones)for(const r of t.roomZones)this.addRoomZone({minX:r.minX+e,maxX:r.maxX+e,minY:r.minY+n,maxY:r.maxY+n,minZ:r.minZ+i,maxZ:r.maxZ+i,building:r.building,floor:r.floor,room:r.room,roomNumber:r.roomNumber})}}getSupportHeight(t,e,n,i,r=.72){let o=!1,a=-999;for(let h=0;h<this.basementCuts.length;h++){const f=this.basementCuts[h];t>=f.minX&&t<=f.maxX&&e>=f.minZ&&e<=f.maxZ&&(o=!0,a=Math.max(a,f.minY))}let c=o&&n<i-.15?a:i;o&&n<=i+.35&&(c=a);const l=n+r;for(let h=0;h<this.walkSurfaces.length;h++){const f=this.walkSurfaces[h];if(t>=f.minX&&t<=f.maxX&&e>=f.minZ&&e<=f.maxZ){const m=f.getY(t,e);m<=l&&m>c&&(c=m)}}return c}getCeilingHeight(t,e,n){let i=1/0;for(let r=0;r<this.walkSurfaces.length;r++){const o=this.walkSurfaces[r];if(!o.isStair&&t>=o.minX&&t<=o.maxX&&e>=o.minZ&&e<=o.maxZ){const a=o.maxY-(o.thickness||.42);a>n+.8&&a<i&&(i=a)}}for(let r=0;r<this.solidBoxes.length;r++){const o=this.solidBoxes[r];t>=o.minX&&t<=o.maxX&&e>=o.minZ&&e<=o.maxZ&&o.minY>n+.8&&o.minY<i&&(i=o.minY)}return i}collidesHorizontal(t,e,n,i=.42,r=1.82,o=.56){const a=n+o,c=n+r;for(let l=0;l<this.solidBoxes.length;l++){const h=this.solidBoxes[l];if(c<=h.minY||a>=h.maxY)continue;const f=Math.max(h.minX,Math.min(t,h.maxX)),m=Math.max(h.minZ,Math.min(e,h.maxZ)),u=t-f,p=e-m;if(u*u+p*p<i*i)return!0}for(let l=0;l<this.solidCylinders.length;l++){const h=this.solidCylinders[l];if(c<=h.minY||a>=h.maxY)continue;const f=t-h.x,m=e-h.z,u=h.r+i;if(f*f+m*m<u*u)return!0}return!1}moveAndCollide({pos:t,velY:e,isGrounded:n,dx:i,dz:r,dt:o,getBaseTerrainY:a,extraBlockCheck:c=null,radius:l=.42,height:h=1.82}){const m=Math.hypot(i,r),u=Math.max(1,Math.min(8,Math.ceil(m/.35))),p=i/u,_=r/u;for(let S=0;S<u;S++){if(Math.abs(p)>1e-6){const y=t.x+p;c&&c(y,t.z,t.y)||this.collidesHorizontal(y,t.z,t.y,l,h)||(t.x=y)}if(Math.abs(_)>1e-6){const y=t.z+_;c&&c(t.x,y,t.y)||this.collidesHorizontal(t.x,y,t.y,l,h)||(t.z=y)}}const g=a(t.x,t.z),d=this.getSupportHeight(t.x,t.z,t.y,g,.72),M=this.getCeilingHeight(t.x,t.z,t.y);let x=e,v=n;if(v&&t.y>d+.36&&(v=!1,x=Math.min(x,-.5)),!v)x-=26*o,x=Math.max(-42,x),t.y+=x*o,x>0&&t.y+h>M&&(t.y=Math.max(d,M-h),x=-.6),t.y<=d&&(t.y=d,x=0,v=!0);else{const S=d-t.y;Math.abs(S)<.04?t.y=d:t.y+=S*Math.min(1,o*18),x=0}return{velY:x,isGrounded:v,supportY:d}}getRoomAt(t,e,n){const i=e+.9;for(let r=0;r<this.roomZones.length;r++){const o=this.roomZones[r];if(t>=o.minX&&t<=o.maxX&&i>=o.minY&&i<=o.maxY&&n>=o.minZ&&n<=o.maxZ)return o}return null}clampCameraPosition(t,e){const n=e.clone(),i=this.getCeilingHeight(t.x,t.z,t.y-1.5);if(Number.isFinite(i)){const h=i-.52;n.y>h&&(n.y=Math.max(t.y-.35,h))}const r=new E().subVectors(n,t);if(r.length()<.2)return n;const a=16,c=new E;let l=1;for(let h=2;h<=a;h++){const f=h/a;c.copy(t).addScaledVector(r,f);let m=!1;for(let u=0;u<this.solidBoxes.length;u++){const p=this.solidBoxes[u];if(p.blockCam&&c.x>=p.minX-.28&&c.x<=p.maxX+.28&&c.y>=p.minY-.22&&c.y<=p.maxY+.22&&c.z>=p.minZ-.28&&c.z<=p.maxZ+.28){m=!0;break}}if(!m&&Number.isFinite(i))for(let u=0;u<this.walkSurfaces.length;u++){const p=this.walkSurfaces[u];if(!p.isStair&&c.x>=p.minX&&c.x<=p.maxX&&c.z>=p.minZ&&c.z<=p.maxZ&&c.y>=p.minY-.15&&c.y<=p.maxY+.15){m=!0;break}}if(m){l=Math.max(.22,(h-1.45)/a);break}}return t.clone().addScaledVector(r,l)}}function tg(){const s={solidBoxes:[],solidCylinders:[],walkSurfaces:[],basementCuts:[],roomZones:[]};return{data:s,addBox(t,e,n,i,r,o,a={}){s.solidBoxes.push({minX:Math.min(t,e),maxX:Math.max(t,e),minY:Math.min(n,i),maxY:Math.max(n,i),minZ:Math.min(r,o),maxZ:Math.max(r,o),blockCam:a.blockCam!==!1,tag:a.tag||""})},addBoxCenter(t,e,n,i,r,o,a={}){this.addBox(t-i/2,t+i/2,e-r/2,e+r/2,n-o/2,n+o/2,a)},addCylinder(t,e,n,i=-20,r=80){s.solidCylinders.push({x:t,z:e,r:n,minY:i,maxY:r})},addFloor(t,e,n,i,r,o=.42){s.walkSurfaces.push({type:"floor",minX:Math.min(t,e),maxX:Math.max(t,e),minZ:Math.min(n,i),maxZ:Math.max(n,i),topY:r,thickness:o})},addRamp(t,e,n,i,r,o,a,c,l){s.walkSurfaces.push({type:"ramp",minX:Math.min(t,e),maxX:Math.max(t,e),minZ:Math.min(n,i),maxZ:Math.max(n,i),axis:r,axisStart:o,axisEnd:a,yStart:c,yEnd:l})},addBasementCut(t,e,n,i,r=-6.5){s.basementCuts.push({minX:Math.min(t,e),maxX:Math.max(t,e),minZ:Math.min(n,i),maxZ:Math.max(n,i),minY:r})},addRoomZone(t){s.roomZones.push(t)}}}function Fg(){const s=new Ft,t=[],e=[],n=[],i=tg(),r=Vm(),o=Gm(),a=Wm(),c=Qm("#efe8da","#c9bca2","#e0b341");c.repeat.set(16,8);const l=jm("#8a5a32","#523218");l.repeat.set(12,8);const h=qm("#f2eadb","#bfa065","#ffdf88");h.wrapS=h.wrapT=Ge,h.repeat.set(4,2);const f=Aa("#ffffff","#ffe082","rgba(245,197,66,0)"),m=new Ot({color:15393749,roughness:.42,metalness:.06}),u=new Ot({color:16051938,roughness:.62,metalness:.04}),p=new Ot({color:14208182,roughness:.52,metalness:.05}),_=new Ot({map:c,roughness:.36,metalness:.08}),g=new Ot({map:l,roughness:.56,metalness:.05}),d=new Ot({map:r.map,bumpMap:r.bumpMap,bumpScale:.16,color:15656662,roughness:.42,metalness:.08}),M=new Ot({map:h,roughness:.52,metalness:.08}),x=new Ot({color:1919866,roughness:.34,metalness:.42}),v=new Ot({color:15054141,roughness:.22,metalness:.92}),S=new Ot({color:16771235,emissive:14261030,emissiveIntensity:.85,roughness:.2,metalness:.5}),y=new Ot({color:9311782,roughness:.82,metalness:.05}),R=new Ot({color:6043165,roughness:.68}),N=new Ot({color:10053949,roughness:.65}),b=new Ot({color:2513295,roughness:.6}),w=new Ot({color:12735608,roughness:.6}),F=new Ot({color:2062933,roughness:.6}),K=new gn({color:8246268,emissive:959977,emissiveIntensity:.6,roughness:.1,clearcoat:1,transparent:!0,opacity:.82}),Z=new gn({color:14742270,roughness:.06,metalness:.05,transparent:!0,opacity:.34,clearcoat:1}),X=(C,U,O,G,P,z,B=u,k=!0)=>{const st=Math.abs(U-C),ht=Math.abs(G-O),wt=Math.abs(z-P);if(st<.02||ht<.02||wt<.02)return;const Qt=(C+U)/2,ne=(O+G)/2,Vt=(P+z)/2,re=new I(new ie(st,ht,wt),B);re.position.set(Qt,ne,Vt),re.receiveShadow=!0,s.add(re),i.addBox(C,U,O,G,P,z,{blockCam:k})},at=(C,U,O,G,P,z=4.6,B=4.6,k=u,st=.65)=>{const ht=(C+U)/2,wt=ht-z/2,Qt=ht+z/2,ne=O-st/2,Vt=O+st/2;wt>C+.1&&X(C,wt,G,P,ne,Vt,k),U>Qt+.1&&X(Qt,U,G,P,ne,Vt,k),P>G+B+.1&&X(wt,Qt,G+B,P,ne,Vt,k);const re=new I(new ie(z+.5,.28,st+.22),v);re.position.set(ht,G+B,O),[-1,1].forEach(Ee=>{const Ze=new I(new ie(.24,B,st+.18),v);Ze.position.set(ht+Ee*(z/2+.12),G+B/2,O),s.add(Ze)}),s.add(re)},tt=(C,U,O,G=16770204)=>{const P=new Ft;P.position.set(C,U-1.05,O);const z=new I(new Gt(.06,.06,1.1,8),v);z.position.y=.55;const B=new I(new ce(1.15,.07,8,22),v);B.rotation.x=Math.PI/2;const k=new I(new ye(.32,1),new ue({color:G}));k.position.y=-.1,P.add(z,B,k);for(let st=0;st<6;st++){const ht=st/6*Math.PI*2,wt=new I(new ve(.11,8,8),new ue({color:G}));wt.position.set(Math.cos(ht)*1.15,.16,Math.sin(ht)*1.15),P.add(wt)}s.add(P)},mt=(C,U,O,G,P,z)=>{const B=Zc(P,z,"#f5c542"),k=new I(new Me(3.8,1.05),new ue({map:B,side:fe}));k.position.set(C,U,O+(G?.48:-.48)),G||(k.rotation.y=Math.PI),s.add(k)},W=(C,U,O,G,P,z,B,k=!0)=>{const st=new I(new ie(G,P,z),B);return st.position.set(C,U+P/2,O),st.receiveShadow=!0,s.add(st),k&&i.addBoxCenter(C,U+P/2,O,G,P,z,{blockCam:!1}),st},dt=54;[-11.5,11.5].forEach(C=>{const U=new I(new ie(7.2,16.5,7.2),m);U.position.set(C,8.25,dt),U.castShadow=!0,U.receiveShadow=!0;const O=new I(new ie(7.8,.65,7.8),v);O.position.set(C,16.6,dt);const G=new I(new fn(5.2,7.5,4),x);G.rotation.y=Math.PI/4,G.position.set(C,20.6,dt);const P=new I(new fn(.45,3.2,8),v);P.position.set(C,25.8,dt),s.add(U,O,G,P),i.addBoxCenter(C,8.25,dt,7.2,16.5,7.2);const z=new I(new ie(2.6,2,3.2),p);z.position.set(C*.72,1,dt+5.2);const B=new I(new ie(1.4,1.4,2.2),v);B.position.set(C*.72,2.7,dt+5.2);const k=new I(new ve(.75,14,12),v);k.position.set(C*.72,3.65,dt+6),s.add(z,B,k),i.addBoxCenter(C*.72,2,dt+5.2,2.6,4.2,3.2);const st=new I(new ie(4.4,7.6,.35),v);st.position.set(C-Math.sign(C)*4.4,3.8,dt-2.2),st.rotation.y=Math.sign(C)*1.15,s.add(st)});const Mt=new I(new ie(16.5,3.8,6.2),m);Mt.position.set(0,12.8,dt),Mt.castShadow=!0;const At=new I(new ce(6.8,.55,10,32,Math.PI),v);At.position.set(0,5.2,dt+2.8);const Ht=new I(new ce(2.4,.28,10,32),S);Ht.position.set(0,16.5,dt+2.5);const te=new I(new Me(11,2.4),new ue({map:Zc("HOÀNG CUNG QUANG MINH","Cổng Chính Điện • 20 Phòng Hoàng Gia","#f5c542"),side:fe}));te.position.set(0,12.8,dt+3.22),s.add(Mt,At,Ht,te),[-1,1].forEach(C=>{X(C*15,C*56,0,5.5,dt-.8,dt+.8,m),X(C*55.2,C*56.8,0,5.5,24,dt,m)});const it=new I(new Me(6.4,24),new Ot({map:o,roughness:.85}));it.rotation.x=-Math.PI/2,it.position.set(0,.04,46),it.receiveShadow=!0,s.add(it);const j=3.6,rt=11.4,et=18.8,Nt=new I(new ie(128,j,50),m);Nt.position.set(0,j/2,0),Nt.receiveShadow=!0,s.add(Nt);const Zt=new I(new Me(127.4,49.4),_);Zt.rotation.x=-Math.PI/2,Zt.position.set(0,j+.02,0),Zt.receiveShadow=!0,s.add(Zt);const Rt=new I(new ie(129.2,.45,51.2),v);Rt.position.set(0,j-.24,0),s.add(Rt),i.addBox(-64,64,0,j-.25,-25,25,{blockCam:!1}),i.addFloor(-64,64,-25,25,j,.45);const jt=12;for(let C=0;C<jt;C++){const U=16+(jt-1-C)*.36,O=new I(new ie(U,.32,1.05),m);O.position.set(0,.16+C*(j/jt),35.6-C*(10.6/jt)),O.receiveShadow=!0,s.add(O)}i.addRamp(-8.2,8.2,24.8,36.2,"z",36,25,0,j);const ut=new I(new Me(6,12.2),new Ot({map:o,roughness:.85}));ut.rotation.x=-Math.PI/2+.31,ut.position.set(0,j*.52,30.5),s.add(ut),[-1,1].forEach(C=>{X(C*8.4,C*9.5,0,j+1.1,25,36,m,!1);const U=new I(new ie(9,3.4,1.4),p);U.position.set(C*14.2,1.7,25.6);const O=new I(new Me(8.2,3.3),K);O.position.set(C*14.2,1.7,26.4);const G=new I(new ie(9.6,.6,5.2),m);G.position.set(C*14.2,.3,28.8);const P=new I(new Me(8.8,4.4),K);P.rotation.x=-Math.PI/2,P.position.set(C*14.2,.62,28.8),s.add(U,O,G,P),[36.2,25.2].forEach((z,B)=>{const k=B===0?1.2:j+1,st=new I(new Gt(.55,.78,2.2,10),p);st.position.set(C*9.1,k,z);const ht=new I(new Gt(.95,.48,.55,12),v);ht.position.set(C*9.1,k+1.35,z);const wt=new I(new ye(.5,1),S);wt.scale.set(.85,1.55,.85),wt.position.set(C*9.1,k+2,z),s.add(st,ht,wt),e.push(wt)})}),i.addRoomZone({minX:-16,maxX:16,minY:j,maxY:et,minZ:-24,maxZ:24,building:"Hoàng Cung Quang Minh",floor:"Chánh Điện",room:"Chánh Điện Ngai Vàng (Điện Quang Minh)"});const ct=new I(new Me(6.2,38),new Ot({map:o,roughness:.84}));ct.rotation.x=-Math.PI/2,ct.position.set(0,j+.05,5),s.add(ct),[-12.5,-8.5,8.5,12.5].forEach(C=>{const U=new I(new Gt(.75,.9,15.6,16),d);U.position.set(C,j+7.8,24.4),U.castShadow=!0;const O=new I(new Gt(1.3,.8,1,12),v);O.position.set(C,j+15.8,24.4),s.add(U,O),i.addCylinder(C,24.4,.95,j,j+16)});const D=new He;D.moveTo(-16.5,0),D.lineTo(16.5,0),D.lineTo(0,6.8),D.closePath();const It=new I(new Ke(D,{depth:3.6,bevelEnabled:!0,bevelThickness:.25,bevelSize:.25}),m);It.position.set(0,et+.8,22.8);const ft=new I(new ce(2.1,.24,10,32),S);ft.position.set(0,et+3.6,26.8),s.add(It,ft),X(-16.5,16.5,j,et,-25,-23.8,m),[-11,-5.5,0,5.5,11].forEach(C=>{const U=new I(new Me(4.4,12.2),new Ot({map:a,emissiveMap:a,emissive:new Ut(16770208),emissiveIntensity:.55,roughness:.2,side:fe}));U.position.set(C,j+7.6,-23.6),s.add(U)}),[-12.2,12.2].forEach(C=>{[-16,-8,8,16].forEach(U=>{const O=new I(new Gt(.62,.74,15,14),d);O.position.set(C,j+7.5,U),s.add(O),i.addCylinder(C,U,.82,j,et)})}),X(-24,-7.2,j,et,23.6,24.8,m),X(7.2,24,j,et,23.6,24.8,m),X(-7.2,7.2,j+8.5,et,23.6,24.8,m);const xt=new Ft;xt.position.set(0,j,-15.5);for(let C=0;C<3;C++){const U=new I(new Gt(5.5-C*.85,5.9-C*.85,.36,8),C===2?v:m);U.position.y=.18+C*.36,xt.add(U)}const _t=new I(new ie(3,1.15,2.3),v);_t.position.set(0,1.65,0);const Bt=new I(new ie(2.4,.45,1.85),y);Bt.position.set(0,2.3,.08);const yt=new I(new ie(2.9,5.6,.5),v);yt.position.set(0,4.75,-.92);const L=new I(new ie(2.15,4.6,.54),y);L.position.set(0,4.75,-.9);const T=new I(new fn(1.15,2.2,4),v);T.rotation.y=Math.PI/4,T.position.set(0,8.4,-.92),xt.add(_t,Bt,yt,L,T),[-1,1].forEach(C=>{for(let U=0;U<3;U++){const O=new I(new fn(.5-U*.06,4.8-U*.72,4),v);O.scale.set(.35,1,1.25),O.position.set(C*(1.9+U*.7),6.5-U*.85,-1.22),O.rotation.z=-C*(.72+U*.28),xt.add(O)}});const q=new I(new ce(3.5,.15,12,48),S);q.position.set(0,6,-1.5),xt.add(q),t.push(q);const nt=new Ue(new Pe({map:f,transparent:!0,blending:me,opacity:.24,depthWrite:!1}));nt.scale.set(6.8,6.8,1),nt.position.set(0,6,-1.55),xt.add(nt),s.add(xt),i.addBoxCenter(0,j+2.5,-15.5,4.2,5,3.6,{blockCam:!1}),[-1,1].forEach(C=>{const U=C*20.5,O=22;for(let B=0;B<O;B++){const k=B/O,st=new I(new ie(5.8,.36,.88),m);st.position.set(U,j+.18+k*(rt-j),9.6-k*15.4),st.receiveShadow=!0,s.add(st)}const G=new I(new Me(3.4,17.6),new Ot({map:o,roughness:.85}));G.rotation.x=-Math.PI/2+Math.atan2(rt-j,16),G.position.set(U,(j+rt)/2+.22,2),s.add(G),i.addRamp(U-3,U+3,-6.2,10.2,"z",10,-6,j,rt);const P=new I(new ie(8.2,.45,18),_);P.position.set(C*20,rt-.22,-14.8),s.add(P),i.addFloor(Math.min(C*16,C*24.2),Math.max(C*16,C*24.2),-23.8,-5.8,rt,.45);const z=new I(new ie(3.6,.45,31),_);z.position.set(C*15.8,rt-.22,7.5),s.add(z),i.addFloor(Math.min(C*14,C*17.6),Math.max(C*14,C*17.6),-8,23.2,rt,.45),X(C*14,C*14.35,rt,rt+1.15,-8,16.5,v,!1),X(Math.min(C*16,C*24),Math.max(C*16,C*24),j,et,-24.8,-23.8,m)});const lt=new I(new ie(33,.48,7.2),_);lt.position.set(0,rt-.24,19.8),s.add(lt),i.addFloor(-16.5,16.5,16.2,23.6,rt,.48),X(-14.2,14.2,rt,rt+1.15,16.2,16.55,v,!1),[-1,1].forEach(C=>{const U=C*64,O=C*24,G=Math.min(U,O),P=Math.max(U,O),z=P-G,B=(G+P)/2,k=new I(new ie(z,.45,48.8),g);k.position.set(B,rt-.22,0),k.receiveShadow=!0,s.add(k),i.addFloor(G,P,-24.4,24.4,rt,.45);const st=new I(new ie(z+1,.6,49.6),m);st.position.set(B,et+.3,0),s.add(st),i.addBox(G,P,et,et+.8,-24.8,24.8,{blockCam:!0}),X(G,P,j,et,-24.8,-23.8,M),X(G,P,j,et,23.8,24.8,M),X(U-C*.9,U+C*.2,j,et,-24.8,24.8,M),X(O-.35,O+.35,j,rt,-24,-4.6,u),X(O-.35,O+.35,j,rt,4.6,24,u),X(O-.35,O+.35,rt,et,-24,-10.8,u),X(O-.35,O+.35,rt,et,4.6,24,u),[j,rt].forEach(ne=>{const Vt=new I(new Me(38.5,4),new Ot({map:o,roughness:.85}));Vt.rotation.x=-Math.PI/2,Vt.position.set(B,ne+.04,0),s.add(Vt);for(let re=G+7;re<P-3;re+=13)tt(re,ne+7.2,0,16771235)});const ht=new I(new Gt(12.5,22,9.5,4),x);ht.rotation.y=Math.PI/4,ht.scale.set(1.28,1,1.56),ht.position.set(B,et+5.2,0),ht.castShadow=!0;const wt=new I(new ve(7.2,24,14,0,Math.PI*2,0,Math.PI*.5),v);wt.position.set(B,et+9.8,0);const Qt=new I(new fn(.85,6.8,8),v);Qt.position.set(B,et+19.6,0),s.add(ht,wt,Qt),[-23.5,23.5].forEach(ne=>{const Vt=C*63.5,re=new I(new Gt(3.8,4.6,32,14),m);re.position.set(Vt,16,ne),re.castShadow=!0;const Ee=new I(new ce(4.1,.28,8,24),v);Ee.rotation.x=Math.PI/2,Ee.position.set(Vt,32,ne);const Ze=new I(new fn(4.3,14.5,14),x);Ze.position.set(Vt,39.2,ne);const En=new I(new fn(.55,5.2,8),v);En.position.set(Vt,49,ne),s.add(re,Ee,Ze,En)})});const Q=({num:C,name:U,floorName:O,x0:G,x1:P,z0:z,z1:B,y0:k,y1:st,doorOnSouth:ht,furnishFn:wt,interactSpec:Qt})=>{const ne=Math.min(G,P),Vt=Math.max(G,P),re=Math.min(z,B),Ee=Math.max(z,B),Ze=(ne+Vt)/2,En=(re+Ee)/2;i.addRoomZone({minX:ne+.3,maxX:Vt-.3,minY:k,maxY:st,minZ:re+.3,maxZ:Ee-.3,building:"Hoàng Cung Quang Minh",floor:O,room:`Phòng ${C}/20: ${U}`,roomNumber:C});const _n=ht?Ee:re;at(ne,Vt,_n,k,st,4.8,4.8,u,.55),mt(Ze,k+5.55,_n,ht,`PHÒNG ${C} / 20`,U),tt(Ze,st-.25,En),wt({cx:Ze,cz:En,minX:ne,maxX:Vt,minZ:re,maxZ:Ee,y0:k,w:Vt-ne,d:Ee-re}),Qt&&n.push({id:`palace_room_${C}`,label:Qt.label,pos:new E(Ze,k,En),radius:4.5,type:"lore_spot",speaker:`Hoàng Cung Quang Minh — Phòng ${C}/20: ${U}`,role:`${O} • Kiến Trúc Tộc Ánh Sáng`,lines:Qt.lines})},Et=(C,U,O,G,P=3.6,z=4.4)=>{W(C,U,O,P,.72,z,R),W(C,U+.72,O,P-.25,.38,z-.25,G,!1),[-P*.24,P*.24].forEach(B=>{W(C+B,U+1.1,O-z*.34,1,.28,.65,m,!1)}),[-P/2+.14,P/2-.14].forEach(B=>{[-z/2+.14,z/2-.14].forEach(k=>{const st=new I(new Gt(.09,.11,3.6,10),v);st.position.set(C+B,U+1.8,O+k),s.add(st)})}),W(C,U+3.5,O,P+.2,.22,z+.2,G,!1)},vt=(C,U,O,G=0)=>{const P=new Ft;P.position.set(C,U,O),P.rotation.y=G;const z=new I(new ie(3.2,4.2,.75),R);z.position.y=2.1,P.add(z);const B=[10033947,1920728,1409085,11817737,7153881];for(let ht=0;ht<4;ht++)for(let wt=0;wt<6;wt++){const Qt=new I(new ie(.38,.65,.48),new Ot({color:B[(ht+wt)%5],roughness:.7}));Qt.position.set(-1.15+wt*.46,.65+ht*.92,.18),P.add(Qt)}s.add(P);const k=Math.abs(Math.sin(G))>.5?.85:3.2,st=Math.abs(Math.sin(G))>.5?3.2:.85;i.addBoxCenter(C,U+2.1,O,k,4.2,st,{blockCam:!1})};[-1,1].forEach(C=>{[37.3,50.6].forEach(O=>{const G=C*O;X(G-.28,G+.28,j,rt,-24,-4.5,u),X(G-.28,G+.28,j,rt,4.5,24,u)});const U=C*44;X(U-.3,U+.3,rt,et,-24,-4.5,u),X(U-.3,U+.3,rt,et,4.5,24,u)}),Q({num:1,name:"Phòng Tiệc Hoàng Gia",floorName:"Tầng 1 • Cánh Tây",x0:-37.3,x1:-24,z0:-24,z1:-4.5,y0:j,y1:rt,doorOnSouth:!0,interactSpec:{label:"Xem Đại Yến Tiệc Ngũ Hành",lines:["Phòng Tiệc Hoàng Gia có sức chứa hơn 80 sứ giả từ cả 5 Vương Quốc, nơi tổ chức quốc yến mừng chiến thắng trước Thế Lực Hắc Ám."]},furnishFn:({cx:C,cz:U,y0:O})=>{W(C,O,U-1,3.2,1.05,11.5,R),W(C,O+1.06,U-1,2.7,.06,11,y,!1);for(let G=-4;G<=4;G+=2){const P=new I(new Gt(.45,.35,.14,12),v);P.position.set(C,O+1.16,U-1+G),s.add(P),[-2.2,2.2].forEach(z=>{W(C+z,O,U-1+G,.8,1.3,.8,y)})}}}),Q({num:2,name:"Phòng Bếp Hoàng Cung",floorName:"Tầng 1 • Cánh Tây",x0:-50.6,x1:-37.3,z0:-24,z1:-4.5,y0:j,y1:rt,doorOnSouth:!0,furnishFn:({cx:C,cz:U,minZ:O,y0:G})=>{[-2.8,2.8].forEach(P=>{W(C+P,G,O+2,3.2,2.8,2.2,p);const z=new I(new ie(1.4,.9,.4),new ue({color:16739098}));z.position.set(C+P,G+1.1,O+3.15),s.add(z)}),W(C,G,U+.5,5.2,1.1,2.4,N);for(let P=-1.6;P<=1.6;P+=1.6){const z=new I(new Gt(.48,.42,.55,14),v);z.position.set(C+P,G+1.38,U+.5),s.add(z)}}}),Q({num:3,name:"Hầm Rượu & Kho Lương Thực",floorName:"Tầng 1 • Cánh Tây",x0:-64,x1:-50.6,z0:-24,z1:-4.5,y0:j,y1:rt,doorOnSouth:!0,furnishFn:({cx:C,cz:U,minX:O,maxX:G,y0:P})=>{for(let z=0;z<4;z++)[-3.4,3.4].forEach(B=>{const k=new I(new Gt(.85,.85,1.8,14),R);k.rotation.z=Math.PI/2,k.position.set(C+B,P+.9,U-5+z*2.8),s.add(k),i.addBoxCenter(C+B,P+.9,U-5+z*2.8,1.8,1.8,1.7,{blockCam:!1})});W(C,P,U-6.2,2.6,1.4,2.2,N)}}),Q({num:4,name:"Phòng Họp Hội Đồng Ngũ Hành",floorName:"Tầng 1 • Cánh Tây",x0:-37.3,x1:-24,z0:4.5,z1:24,y0:j,y1:rt,doorOnSouth:!1,interactSpec:{label:"Kiểm tra Bản Đồ Chiến Lược Ngũ Hành",lines:["Tại chiếc bàn tròn Ngũ Hành này, Vua Tộc Ánh Sáng cùng 5 vị Nguyên Tố Sứ lên kế hoạch đẩy lùi 6 Đại Phản Diện Hắc Ám!"]},furnishFn:({cx:C,cz:U,y0:O})=>{const G=new I(new Gt(3.4,3.2,1.05,24),R);G.position.set(C,O+.52,U+1);const P=new I(new ce(3.1,.12,8,32),v);P.rotation.x=Math.PI/2,P.position.set(C,O+1.08,U+1);const z=new I(new ye(.75,1),S);z.position.set(C,O+2.1,U+1),s.add(G,P,z),i.addCylinder(C,U+1,3.4,O,O+2);for(let B=0;B<6;B++){const k=B/6*Math.PI*2;W(C+Math.cos(k)*4.5,O,U+1+Math.sin(k)*4.5,1.05,1.9,1.05,y)}}}),Q({num:5,name:"Phòng Tiếp Sứ Giả Ngoại Giao",floorName:"Tầng 1 • Cánh Tây",x0:-50.6,x1:-37.3,z0:4.5,z1:24,y0:j,y1:rt,doorOnSouth:!1,furnishFn:({cx:C,cz:U,y0:O})=>{W(C,O,U+1.2,3.2,.72,2,m),W(C-3.6,O,U+1.2,1.4,1.3,4.6,y),W(C+3.6,O,U+1.2,1.4,1.3,4.6,b),W(C,O,U+5.6,5,1.3,1.4,v)}}),Q({num:6,name:"Văn Khố & Lưu Trữ Triều Đình",floorName:"Tầng 1 • Cánh Tây",x0:-64,x1:-50.6,z0:4.5,z1:24,y0:j,y1:rt,doorOnSouth:!1,furnishFn:({cx:C,cz:U,minX:O,maxX:G,y0:P})=>{vt(O+1.1,P,U-2,Math.PI/2),vt(O+1.1,P,U+3.2,Math.PI/2),vt(G-1.1,P,U+1,-Math.PI/2),W(C,P,U+1.8,3.6,1.05,1.8,R)}}),Q({num:7,name:"Kho Đạo Cụ Phép Thuật Hoàng Gia",floorName:"Tầng 1 • Cánh Đông",x0:24,x1:37.3,z0:-24,z1:-4.5,y0:j,y1:rt,doorOnSouth:!0,interactSpec:{label:"Chiêm ngưỡng Bảo Vật & Đạo Cụ Phép Thuật",lines:["Kho Đạo Cụ Phép Thuật Hoàng Gia lưu giữ hàng chục thánh vật cổ đại: Quyền Trượng Tinh Tú, Gương Thấu Thị Bóng Đêm, Cầu Pha Lê Ngũ Hành và Dây Chuyền Hộ Mệnh.","Mọi đạo cụ đều được phong ấn trong lồng kính quang năng để ngăn Thế Lực Hắc Ám đánh cắp!"]},furnishFn:({cx:C,cz:U,y0:O})=>{const G=[16106818,3066993,2726143,16729907,13009734,11032055];for(let P=0;P<6;P++){const z=P%2,B=Math.floor(P/2),k=C+(z===0?-3:3),st=U-4.6+B*4.4;W(k,O,st,1.5,1.35,1.5,m);const ht=new I(new ye(.45,1),new Ot({color:G[P],emissive:G[P],emissiveIntensity:1.5}));ht.position.set(k,O+2.15,st);const wt=new I(new Gt(.68,.68,1.6,12),Z);wt.position.set(k,O+2.15,st),s.add(ht,wt)}}}),Q({num:8,name:"Phòng Thí Nghiệm Giả Kim Hoàng Gia",floorName:"Tầng 1 • Cánh Đông",x0:37.3,x1:50.6,z0:-24,z1:-4.5,y0:j,y1:rt,doorOnSouth:!0,furnishFn:({cx:C,cz:U,y0:O})=>{const G=new I(new vr(2,2.4,32),new ue({color:3718648,side:fe}));G.rotation.x=-Math.PI/2,G.position.set(C,O+.06,U+1.2),s.add(G),[-3.4,3.4].forEach(P=>{W(C+P,O,U-2,1.8,1.1,7.6,R);for(let z=-2.4;z<=2.4;z+=1.6){const B=new I(new ve(.28,10,10),K);B.position.set(C+P,O+1.4,U-2+z),s.add(B)}})}}),Q({num:9,name:"Thư Viện Cổ Thư Hoàng Cung",floorName:"Tầng 1 • Cánh Đông",x0:50.6,x1:64,z0:-24,z1:-4.5,y0:j,y1:rt,doorOnSouth:!0,furnishFn:({cx:C,cz:U,minX:O,maxX:G,minZ:P,y0:z})=>{vt(O+1.1,z,U-4,Math.PI/2),vt(O+1.1,z,U+1.2,Math.PI/2),vt(G-1.1,z,U-4,-Math.PI/2),vt(G-1.1,z,U+1.2,-Math.PI/2),vt(C,z,P+1.1,0),W(C,z,U-.5,3.2,1,2.2,N)}}),Q({num:10,name:"Phòng Vũ Khí & Giáp Trụ Hoàng Gia",floorName:"Tầng 1 • Cánh Đông",x0:24,x1:37.3,z0:4.5,z1:24,y0:j,y1:rt,doorOnSouth:!1,furnishFn:({cx:C,cz:U,y0:O})=>{[-3.4,3.4].forEach(G=>{for(let P=0;P<3;P++){const z=U-3.2+P*4.2;W(C+G,O,z,1.3,.55,1.3,m);const B=new I(new Gt(.42,.34,1.65,10),v);B.position.set(C+G,O+1.4,z);const k=new I(new ve(.32,12,10),v);k.position.set(C+G,O+2.48,z),s.add(B,k)}})}}),Q({num:11,name:"Phòng Nhạc & Khiêu Vũ Cung Đình",floorName:"Tầng 1 • Cánh Đông",x0:37.3,x1:50.6,z0:4.5,z1:24,y0:j,y1:rt,doorOnSouth:!1,furnishFn:({cx:C,cz:U,maxZ:O,y0:G})=>{const P=new I(new vr(3.2,3.8,36),v);P.rotation.x=-Math.PI/2,P.position.set(C,G+.05,U-.8),s.add(P),W(C,G,O-3.2,7.6,.65,3.8,y);const z=new I(new ce(1.1,.14,8,22,Math.PI*1.4),v);z.position.set(C,G+1.9,O-3.2),s.add(z)}}),Q({num:12,name:"Phòng Y Tế & Thảo Dược Cung Đình",floorName:"Tầng 1 • Cánh Đông",x0:50.6,x1:64,z0:4.5,z1:24,y0:j,y1:rt,doorOnSouth:!1,furnishFn:({cx:C,cz:U,y0:O})=>{const G=new I(new Gt(1.4,1.6,.9,18),m);G.position.set(C,O+.45,U-2.2);const P=new I(new _r(1.2,18),new ue({color:4906624}));P.rotation.x=-Math.PI/2,P.position.set(C,O+.92,U-2.2),s.add(G,P),i.addCylinder(C,U-2.2,1.6,O,O+1.2),[-3.5,3.5].forEach(z=>{W(C+z,O,U+3.8,2.2,.85,3.4,F)})}}),Q({num:13,name:"Long Tẩm Nhà Vua",floorName:"Tầng 2 • Cánh Tây",x0:-44,x1:-24,z0:-24,z1:-4.5,y0:rt,y1:et,doorOnSouth:!0,interactSpec:{label:"Tham quan Long Tẩm Quốc Vương Tộc Ánh Sáng",lines:["Long Tẩm Nhà Vua được thiết kế bằng đá cẩm thạch hoàng kim và lụa đỏ cung đình, nhìn thẳng ra bầu trời quang đãng của Thánh Đô."]},furnishFn:({cx:C,cz:U,minZ:O,y0:G})=>{Et(C,G,O+4.4,y,4.6,5.2),W(C-6.8,G,U+1.5,2.2,3.8,3.4,p),W(C+5.8,G,U+2,2.6,1,2.2,R)}}),Q({num:14,name:"Phòng Ngủ Hoàng Hậu",floorName:"Tầng 2 • Cánh Tây",x0:-64,x1:-44,z0:-24,z1:-4.5,y0:rt,y1:et,doorOnSouth:!0,furnishFn:({cx:C,cz:U,minZ:O,y0:G})=>{Et(C,G,O+4.4,w,4.2,4.8),W(C-5.8,G,U+2,3,1.1,1.4,m);const P=new I(new _r(.95,20),K);P.position.set(C-5.8,G+2.35,U+1.4),s.add(P)}}),Q({num:15,name:"Phòng Ngủ Hoàng Tử",floorName:"Tầng 2 • Cánh Tây",x0:-44,x1:-24,z0:4.5,z1:24,y0:rt,y1:et,doorOnSouth:!1,furnishFn:({cx:C,cz:U,maxZ:O,y0:G})=>{Et(C,G,O-4.4,b,3.8,4.6),W(C+5.6,G,U-1.5,3.2,1.05,1.6,R),vt(C-6.4,G,U,Math.PI/2)}}),Q({num:16,name:"Phòng Ngủ Công Chúa",floorName:"Tầng 2 • Cánh Tây",x0:-64,x1:-44,z0:4.5,z1:24,y0:rt,y1:et,doorOnSouth:!1,furnishFn:({cx:C,cz:U,maxZ:O,y0:G})=>{Et(C,G,O-4.4,w,3.8,4.6),W(C-5.4,G,U-1.2,2.8,.9,2.8,m),W(C+5.6,G,U-1.2,2.6,1.1,1.4,N)}}),Q({num:17,name:"Ngự Thư Phòng Của Nhà Vua",floorName:"Tầng 2 • Cánh Đông",x0:24,x1:44,z0:-24,z1:-4.5,y0:rt,y1:et,doorOnSouth:!0,interactSpec:{label:"Đọc Thánh Chỉ Tại Ngự Thư Phòng",lines:["Bàn làm việc Hoàng Gia lưu giữ các hiệp ước giao thương giữa Thánh Đô với Vương Quốc Đá, Thiên Nhiên, Đại Dương, Hỏa và Thổ."]},furnishFn:({cx:C,cz:U,minZ:O,y0:G})=>{W(C,G,U-1.5,5.2,1.15,2.4,R),W(C,G,U-4.2,1.4,2.2,1.4,y);const P=new I(new ve(.68,16,14),S);P.position.set(C+3.6,G+1.85,U-1.5),s.add(P),vt(C-6.8,G,U,Math.PI/2),vt(C+6.8,G,U,-Math.PI/2)}}),Q({num:18,name:"Phòng Tắm Suối Nóng Hoàng Gia",floorName:"Tầng 2 • Cánh Đông",x0:44,x1:64,z0:-24,z1:-4.5,y0:rt,y1:et,doorOnSouth:!0,furnishFn:({cx:C,cz:U,y0:O})=>{const G=new I(new ie(10.5,.72,9.2),m);G.position.set(C,O+.36,U-1);const P=new I(new Me(9.4,8.1),K);P.rotation.x=-Math.PI/2,P.position.set(C,O+.75,U-1),s.add(G,P),[[-4.8,-5],[4.8,-5],[-4.8,3],[4.8,3]].forEach(([z,B])=>{const k=new I(new Gt(.38,.44,6.8,12),d);k.position.set(C+z,O+3.4,U+B),s.add(k),i.addCylinder(C+z,U+B,.5,O,O+7)})}}),Q({num:19,name:"Phòng Kho Báu & Vương Miện",floorName:"Tầng 2 • Cánh Đông",x0:24,x1:44,z0:4.5,z1:24,y0:rt,y1:et,doorOnSouth:!1,furnishFn:({cx:C,cz:U,y0:O})=>{W(C,O,U+1,2.6,1.4,2.6,y);const G=new I(new ce(.62,.16,10,24),S);G.rotation.x=Math.PI/2,G.position.set(C,O+1.85,U+1),s.add(G),[-5.6,5.6].forEach(P=>{for(let z=-1;z<=1;z++)W(C+P,O,U+1+z*3.4,2,1.25,1.4,v)})}}),Q({num:20,name:"Đài Chiêm Tinh & Nguyện Đường Ánh Sáng",floorName:"Tầng 2 • Cánh Đông",x0:44,x1:64,z0:4.5,z1:24,y0:rt,y1:et,doorOnSouth:!1,interactSpec:{label:"Quan sát Tinh Cầu Chiêm Tinh Ngũ Hành",lines:["Đài Chiêm Tinh theo dõi quỹ đạo 5 Ngôi Sao Nguyên Tố và cảnh báo sớm mỗi khi khe nứt Hắc Ám mở ra trên đại lục."]},furnishFn:({cx:C,cz:U,y0:O})=>{const G=new I(new Gt(2.6,3,1.1,20),m);G.position.set(C,O+.55,U+1),s.add(G),i.addCylinder(C,U+1,2.9,O,O+4.5),[2.2,1.7,1.2].forEach((z,B)=>{const k=new I(new ce(z,.09,10,36),S);k.position.set(C,O+3.6,U+1),k.rotation.set(B*.65,B*.85,0),s.add(k),t.push(k)});const P=new I(new ye(.52,1),S);P.position.set(C,O+3.6,U+1),s.add(P)}});const Tt=new I(new Gt(20.5,20,6.2,36),m);Tt.position.set(0,et+3.1,0);const Xt=new I(new ce(20.6,.42,12,64),v);Xt.rotation.x=Math.PI/2,Xt.position.set(0,et+6.2,0),s.add(Tt,Xt);const pt=new I(new ve(19.5,42,24,0,Math.PI*2,0,Math.PI*.5),x);pt.position.set(0,et+6,0),pt.castShadow=!0,s.add(pt);for(let C=0;C<16;C++){const U=new I(new ce(19.65,.24,8,28,Math.PI*.5),v);U.position.set(0,et+6,0),U.rotation.y=C/16*Math.PI*2,s.add(U)}const Ct=new I(new Gt(3.5,4.5,6,16),m);Ct.position.set(0,et+26.8,0);const Dt=new I(new ve(3.6,20,12,0,Math.PI*2,0,Math.PI*.5),v);Dt.position.set(0,et+29.8,0);const ot=new I(new fn(1.6,13,10),v);return ot.position.set(0,et+39.2,0),s.add(Ct,Dt,ot),[{r:8.8,tube:.28,rotX:.35},{r:6.6,tube:.22,rotX:-.5},{r:4.5,tube:.18,rotX:.8}].forEach(C=>{const U=new I(new ce(C.r,C.tube,12,56),S);U.position.set(0,et+42.5,0),U.rotation.x=C.rotX,s.add(U),t.push(U)}),[{x:0,y:j+11,z:-4,dist:60},{x:-44,y:j+5.8,z:0,dist:45},{x:44,y:j+5.8,z:0,dist:45},{x:-44,y:rt+5.8,z:0,dist:45},{x:44,y:rt+5.8,z:0,dist:45}].forEach(C=>{const U=new Dl(16771509,1.4,C.dist,1.1);U.position.set(C.x,C.y,C.z),s.add(U)}),{palace:s,sunRings:t,braziers:e,physics:i.data,interactablesLocal:n}}const _o=new Map;function eg(s){return _o.has(s)||_o.set(s,Aa("#ffffff",s,"rgba(0,0,0,0)")),_o.get(s)}function Mn(s,t,e,n,i=18,r=8,o=.56){const a=new Nn(s),c=new pn(a,i,1,r,!1),l=c.attributes.position,h=a.computeFrenetFrames(i,!1),f=new E,m=new E;for(let u=0;u<=i;u++){const p=u/i;a.getPointAt(p,f);const _=p<.32?t+(e-t)*(p/.32):e*Math.pow(1-(p-.32)/.68,.85)+n*((p-.32)/.68),g=h.normals[u],d=h.binormals[u];for(let M=0;M<=r;M++){const x=u*(r+1)+M,v=M/r*Math.PI*2,S=Math.cos(v)*_*1.24,y=Math.sin(v)*_*o;m.copy(f).addScaledVector(g,S).addScaledVector(d,y),l.setXYZ(x,m.x,m.y,m.z)}}return c.computeVertexNormals(),c}function ng(){const s=new ve(.208,36,32),t=s.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),i=t.getY(e),r=t.getZ(e);if(r*=.94,i*=1.04,i<-.015){const o=Math.min(1,(-i-.015)/.195),a=Math.pow(o,1.35);r*=1-a*.34,n*=1-a*.16,n>0&&(n+=Math.sin(o*Math.PI)*.012),i-=a*.018}if(n>.06&&i<.01&&i>-.11){const o=Math.abs(Math.abs(r)-.095);if(o<.06){const a=Math.cos(o/.06*Math.PI*.5)*.008;n+=a,r+=Math.sign(r)*a*.6}}if(n>.14&&Math.abs(r)<.026&&i<.015&&i>-.068){const o=1-Math.abs(r)/.026,a=Math.sin((i+.068)/.083*Math.PI);n+=o*a*.019}t.setXYZ(e,n,i,r)}return s.computeVertexNormals(),s}function ig(s,t,e=!1){const n=new Ft,i=new He;i.moveTo(-.026,0),i.quadraticCurveTo(-.036,-.03,-.032,-.065),i.quadraticCurveTo(0,-.078,.032,-.065),i.quadraticCurveTo(.036,-.03,.026,0),i.closePath();const r=new Ke(i,{depth:.024,bevelEnabled:!0,bevelThickness:.008,bevelSize:.007,bevelSegments:2});r.translate(0,0,-.012);const o=new I(r,t);e&&ke(o,.004),n.add(o),[-.022,-.007,.008,.022].forEach((c,l)=>{const h=l===1||l===2?.056:.048,f=Mn([new E(c,-.064,0),new E(c,-.064-h*.55,.012),new E(c*.9,-.064-h,.026)],.0078,.0068,.0042,6,5,.9);n.add(new I(f,s))});const a=Mn([new E(.028,-.024,.01),new E(.045,-.045,.024),new E(.038,-.068,.034)],.0085,.0072,.0045,6,5,.9);return n.add(new I(a,s)),n}function Og({primaryColor:s=16106818,accentColor:t=2499359,capeColor:e=2367516,trimColor:n=15251784,hairColor:i="#e4e8f0",eyeColor:r="#f5b82e",skinTone:o="#fce1cc",isLightTribe:a=!1,isFemale:c=!1,isHero:l=!0,elementStoneTex:h=null,elementHexStr:f="#f5c542"}){const m=new Ft,u=l,p=mo(s,n,t),_=mo(t,n,1183770),g=$m(i),d=vn({color:16777215,map:p,rimColor:s,rimStrength:.45}),M=vn({color:16777215,map:_,rimColor:n,rimStrength:.34}),x=vn({color:n,isMetal:!0}),v=vn({color:16777215,map:g,isHair:!0,rimColor:16775398,rimStrength:.52}),S=vn({color:new Ut(o),isSkin:!0,rimColor:16770262,rimStrength:.32}),y=new gn({color:s,emissive:s,emissiveIntensity:1.05,roughness:.08,metalness:.12,clearcoat:1}),R=(ot,C=.0072,U=2234916)=>(u&&ke(ot,C,U),ot),N=c?[new Y(.056,-.5),new Y(.072,-.34),new Y(.094,-.14),new Y(.092,0)]:[new Y(.066,-.5),new Y(.086,-.34),new Y(.104,-.14),new Y(.102,0)],b=new wn(N,22),w=[new Y(.048,-.92),new Y(.054,-.82),new Y(.08,-.66),new Y(.084,-.54),new Y(.092,-.47),new Y(.076,-.45)],F=new wn(w,22),K=new He;K.moveTo(-.048,-.05),K.quadraticCurveTo(-.056,.04,-.042,.14),K.quadraticCurveTo(0,.21,.042,.14),K.quadraticCurveTo(.056,.04,.048,-.05),K.quadraticCurveTo(0,-.08,-.048,-.05);const Z=new Ke(K,{depth:.058,bevelEnabled:!0,bevelThickness:.016,bevelSize:.012,bevelSegments:3});Z.rotateX(Math.PI/2);const X=ot=>{const C=new Ft;C.position.set(ot*(c?.118:.142),1,0);const U=R(new I(b,c?S:M),.006);U.castShadow=!0,C.add(U);const O=new I(new ce(c?.086:.096,.011,8,22),x);O.rotation.x=Math.PI/2+ot*.12,O.position.y=-.22,C.add(O);const G=new I(new ye(.062,1),x);G.scale.set(.85,1.35,.52),G.position.set(0,-.49,.048),C.add(G);const P=R(new I(F,M),.0065);P.castShadow=!0,C.add(P);const z=new I(new ce(.088,.015,10,24),x);z.rotation.x=Math.PI/2,z.position.y=-.49,C.add(z);const B=R(new I(Z,M),.005);B.position.set(0,-.9,.01),B.castShadow=!0,C.add(B);const k=new I(new Gt(.036,.028,.05,10),x);return k.position.set(0,-.955,-.025),C.add(k),C},at=X(-1),tt=X(1);m.add(at,tt);const mt=c?[new Y(.165,.98),new Y(.195,1.07),new Y(.128,1.26),new Y(.188,1.48),new Y(.196,1.59),new Y(.128,1.71)]:[new Y(.175,.98),new Y(.205,1.09),new Y(.164,1.27),new Y(.228,1.5),new Y(.246,1.63),new Y(.145,1.72)],W=R(new I(new wn(mt,30),d),.0075);W.scale.set(1.06,1,.78),W.castShadow=!0,m.add(W),[-1,1].forEach(ot=>{const C=[new E(ot*.11,1.7,.07),new E(ot*(c?.13:.16),1.54,.16),new E(ot*.04,1.32,.17),new E(ot*.09,1.12,.17)],U=new I(Mn(C,.032,.036,.024,16,8,.45),M),O=new I(Mn(C,.011,.012,.009,14,6,.7),x);O.position.z=.012,m.add(U,O)});const dt=R(new I(new ce(c?.185:.215,.048,12,28),M),.006);dt.rotation.x=Math.PI/2+.18,dt.scale.set(1.12,.88,.85),dt.position.set(0,1.68,-.01),m.add(dt);const Mt=new I(new ce(.056,.012,8,22),x);Mt.position.set(0,1.55,c?.175:.205);const At=new I(new ye(.048,1),y);At.scale.set(.88,1.25,.5),At.position.set(0,1.55,c?.18:.21),m.add(Mt,At);const Ht=new I(new ce(c?.155:.182,.034,12,28),x);Ht.rotation.x=Math.PI/2,Ht.scale.set(1.06,.8,1),Ht.position.y=1.15,m.add(Ht);const te=new I(new ye(.058,1),y);te.scale.set(.85,1.22,.45),te.position.set(0,1.15,c?.165:.195),m.add(te),[-1,1].forEach(ot=>{const C=[new E(ot*.16,1.13,.06),new E(ot*.24,.86,.1),new E(ot*.26,.54,.04)],U=new I(Mn(C,.034,.044,.012,14,6,.25),d),O=new I(new ve(.022,10,10),x);O.position.set(ot*.26,.53,.04),m.add(U,O)});const it=d.clone();it.side=fe,(c?[0,1.05,2.1,3.14,4.19,5.24]:[.85,1.65,3.14,4.63,5.43]).forEach((ot,C)=>{const U=c?.24:.27,O=c?.56:.68,G=new Me(U,O,5,8);G.translate(0,-O/2,0);const P=G.attributes.position;for(let k=0;k<P.count;k++){const st=P.getX(k),ht=P.getY(k),wt=Math.abs(ht)/O;P.setX(k,st*(.68+wt*.65)),P.setZ(k,wt*(c?.2:.14)+Math.sin(st/U*Math.PI*3)*.025*wt),wt>.82&&P.setY(k,ht-(1-Math.abs(st/(U*.6)))*.06)}G.computeVertexNormals();const z=new I(G,C%2===0?it:M);z.material.side=fe;const B=c?.16:.185;z.position.set(Math.sin(ot)*B,1.13,Math.cos(ot)*B*.85),z.rotation.y=ot,z.castShadow=!0,m.add(z)}),[-1,1].forEach(ot=>{const C=new Ft;C.position.set(ot*(c?.24:.295),1.64,0);for(let U=0;U<2;U++){const O=R(new I(new ve(.125-U*.012,18,12,0,Math.PI*2,0,Math.PI*.48),U===0?x:M),.0055);O.scale.set(1.16,.72,1),O.position.set(ot*U*.024,-U*.048,0),O.rotation.z=-ot*(.36+U*.14),O.castShadow=!0,C.add(O)}m.add(C)});const rt=new Me(.76,1.36,12,18);rt.translate(0,-.68,0);const et=rt.attributes.position;for(let ot=0;ot<et.count;ot++){const C=Math.abs(et.getY(ot))/1.36,U=et.getX(ot);if(et.setX(ot,U*(.58+C*.62)),C>.82){const O=Math.max(0,1-Math.abs(U)/.24)*.16;et.setY(ot,et.getY(ot)+O)}}rt.computeVertexNormals();const Nt=mo(e,n,t),Zt=vn({color:16777215,map:Nt,rimColor:s,rimStrength:.35,side:fe}),Rt=new I(rt,Zt);Rt.position.set(0,1.67,-.24),Rt.rotation.x=.08,Rt.castShadow=!0,Rt.userData.basePos=rt.attributes.position.array.slice(),m.add(Rt);const jt=[new Y(.038,-.57),new Y(.056,-.44),new Y(.046,-.3),new Y(.06,-.12),new Y(.058,0)],ut=new wn(jt,20),ct=ot=>{const C=new Ft;C.position.set(ot*(c?.25:.305),1.61,0);const U=R(new I(ut,d),.0055);U.castShadow=!0,C.add(U);const O=new I(new Gt(.052,.082,.14,18,1,!0),M.clone());O.material.side=fe,O.position.y=-.38,C.add(O);const G=new I(new ce(.058,.012,8,20),x);G.rotation.x=Math.PI/2,G.position.y=-.32,C.add(G);const P=R(new I(new Gt(.046,.038,.16,16),M),.0045);P.position.y=-.5,C.add(P);const z=u?ig(S,M,!0):new I(new ve(.044,8,8),S);return z.position.y=u?-.57:-.6,u&&ot<0&&(z.scale.x=-1),C.add(z),C},D=ct(-1),It=ct(1);m.add(D,It);const ft=R(new I(new Gt(.055,.068,.15,16),S),.004);ft.position.y=1.75,m.add(ft);const xt=new Ft;xt.position.set(0,1.98,0);const _t=Ym({skinTone:o,eyeColor:r,hairColor:i}),Bt=vn({color:16777215,map:_t,isSkin:!0,rimColor:16767432,rimStrength:.16}),yt=u?ng():new ve(.205,16,14),L=R(new I(yt,Bt),.0068,3876390);L.rotation.y=-Math.PI/2,L.castShadow=!0,xt.add(L),u&&[-1,1].forEach(ot=>{const C=new I(new ve(.032,10,8),S);C.scale.set(.42,1.25,.72),C.position.set(ot*.194,-.015,-.015),C.rotation.z=ot*.18,xt.add(C)});const T=R(new I(new ve(.226,u?28:14,u?22:12,0,Math.PI*2,0,Math.PI*.52),v),.007,2366764);T.position.set(0,.058,-.022),T.rotation.x=-.34,T.castShadow=!0,xt.add(T);const q=new I(new ve(.225,u?22:12,u?18:10,Math.PI*.65,Math.PI*1.7,Math.PI*.25,Math.PI*.52),v);q.position.set(0,.01,-.025),q.rotation.y=-Math.PI/2,xt.add(q);const nt=[{x0:-.09,x1:-.17,x2:-.21,y2:-.01,z2:.14,r:.038},{x0:-.06,x1:-.12,x2:-.155,y2:.045,z2:.18,r:.034},{x0:-.03,x1:-.065,x2:-.085,y2:.082,z2:.2,r:.032},{x0:-.005,x1:-.015,x2:-.022,y2:.088,z2:.208,r:.024},{x0:.012,x1:.028,x2:.045,y2:.085,z2:.205,r:.03},{x0:.04,x1:.082,x2:.115,y2:.068,z2:.195,r:.034},{x0:.07,x1:.135,x2:.175,y2:.032,z2:.175,r:.035},{x0:.095,x1:.175,x2:.21,y2:-.015,z2:.135,r:.038},{x0:0,x1:.04,x2:.095,y2:.305,z2:.01,r:.018,isAhoge:!0}];(u?nt:[nt[1],nt[4],nt[6]]).forEach(ot=>{const C=ot.isAhoge?[new E(0,.24,.02),new E(.02,.31,.02),new E(ot.x2,ot.y2,ot.z2)]:[new E(ot.x0,.215,.055),new E(ot.x1,.165,.172),new E(ot.x2,ot.y2,ot.z2)],U=Mn(C,ot.r,ot.r*.92,.004,u?14:7,u?7:5,.48);xt.add(R(new I(U,v),.0042,2366764))});const Q=u?[0,1]:[0];[-1,1].forEach(ot=>{const C=c?-.44:-.22;Q.forEach(U=>{const O=Mn([new E(ot*(.125+U*.02),.165,.02-U*.04),new E(ot*(.218+U*.015),.01,.085-U*.04),new E(ot*(.205+U*.01),C*(.55+U*.1),.11-U*.04),new E(ot*(.155+U*.02),C*(1+U*.18),.075-U*.05)],.044-U*.006,.04-U*.005,.004,u?16:8,u?7:5,.5);xt.add(R(new I(O,v),.0045,2366764))})});const Et=new Ft;Et.position.set(0,.03,-.205);const vt=new I(new ce(.058,.016,8,16),x),Tt=new I(new ye(.036,1),y);Tt.position.set(0,0,-.02),Et.add(vt,Tt);const Xt=u?c?7:5:2;for(let ot=0;ot<Xt;ot++){const C=(ot-(Xt-1)/2)/((Xt-1)/2||1),U=C*(c?.18:.14),O=(c?.84:.52)-Math.abs(C)*.16,G=-.08-(1-Math.abs(C))*.06,P=Mn([new E(U*.25,.03,0),new E(U*.92,-O*.34,G),new E(U*1.18,-O*.68,G-.05),new E(U*.88,-O,G+.04)],.054,.05,.005,u?18:8,u?7:5,.48),z=R(new I(P,v),.0048,2366764);z.castShadow=!0,Et.add(z)}xt.add(Et);const pt=new I(new ce(.216,.013,8,28,Math.PI*.88),x);pt.rotation.x=Math.PI/2-.26,pt.rotation.z=Math.PI*.06,pt.position.set(0,.152,.008);const Ct=new I(new ye(.034,1),y);if(Ct.scale.set(.85,1.35,.5),Ct.position.set(.14,.14,.14),xt.add(pt,Ct),m.add(xt),a){const ot=new Ft;ot.position.set(0,2.04,-.36);const C=new I(new ce(.62,.026,12,48),new Ot({color:16773299,emissive:16106818,emissiveIntensity:1.9,metalness:.85})),U=new I(new ce(.42,.016,10,36),new Ot({color:16777215,emissive:16770181,emissiveIntensity:2.1}));ot.add(C,U),m.add(ot),m.userData.halo=ot}let Dt=null;if(h){Dt=new Ft,Dt.position.set(-.76,1.96,-.05);const ot=new Ue(new Pe({map:h,transparent:!0,depthWrite:!1}));ot.scale.set(.62,.62,1),Dt.add(ot);const C=new Ue(new Pe({map:eg(f),transparent:!0,blending:me,opacity:.26,depthWrite:!1}));C.scale.set(.86,.86,1),Dt.add(C),m.add(Dt)}return{group:m,leftLeg:at,rightLeg:tt,leftArm:D,rightArm:It,cape:Rt,ponytailPivot:Et,stoneOrb:Dt}}function Bg(s){const t=new Ft,e=Jm(s.weaponClass==="staff"?6045222:s.weaponClass==="hammer"?7030568:2499628,s.colorHex),n=new gn({color:s.colorHex,emissive:s.colorHex,emissiveIntensity:1.25,roughness:.06,metalness:.14,clearcoat:1,clearcoatRoughness:.04}),i=new ue({color:s.colorHex,transparent:!0,opacity:.28,blending:me,depthWrite:!1,side:fe}),r=new Ot({color:15911262,roughness:.18,metalness:.94}),o=new Ot({map:e,roughness:.28,metalness:.82});if(s.weaponClass==="sword"){const a=[new Y(.01,-.3),new Y(.056,-.23),new Y(.032,-.16),new Y(.038,-.02),new Y(.032,.16),new Y(.062,.22)],c=new I(new wn(a,22),o);ke(c,.005),t.add(c);const l=[];for(let v=0;v<=24;v++){const S=v/24,y=S*Math.PI*8;l.push(new E(Math.cos(y)*.038,-.15+S*.3,Math.sin(y)*.038))}t.add(new I(new pn(new Nn(l),32,.006,6,!1),r));const h=new I(new ye(.078,1),r);h.scale.set(.9,1.45,.72),h.position.y=-.3,ke(h,.005),t.add(h);const f=new He;f.moveTo(0,-.07),f.bezierCurveTo(.16,-.06,.3,.02,.42,.22),f.bezierCurveTo(.28,.14,.18,.13,.08,.14),f.lineTo(0,.2),f.lineTo(-.08,.14),f.bezierCurveTo(-.18,.13,-.28,.14,-.42,.22),f.bezierCurveTo(-.3,.02,-.16,-.06,0,-.07);const m=new Ke(f,{depth:.048,bevelEnabled:!0,bevelThickness:.022,bevelSize:.018,bevelSegments:4});m.translate(0,.2,-.024);const u=new I(m,r);ke(u,.0055),t.add(u);const p=new I(new ye(.095,1),n);p.scale.set(.82,1.32,.62),p.position.y=.27,t.add(p);const _=new He;_.moveTo(0,0),_.bezierCurveTo(.135,.08,.125,.42,.095,.78),_.lineTo(.118,.84),_.bezierCurveTo(.105,1.15,.072,1.42,0,1.66),_.bezierCurveTo(-.072,1.42,-.105,1.15,-.118,.84),_.lineTo(-.095,.78),_.bezierCurveTo(-.125,.42,-.135,.08,0,0);const g=new Ke(_,{depth:.024,bevelEnabled:!0,bevelThickness:.024,bevelSize:.02,bevelSegments:4});g.translate(0,.26,-.012);const d=new I(g,o);d.castShadow=!0,ke(d,.006,1840656),t.add(d);const M=new I(g,i);M.scale.set(1.18,1.04,1.5),M.position.y=-.02,t.add(M);const x=new I(new Gt(.016,.028,1.24,12),n);x.scale.set(1.15,1,2.4),x.position.y=1.02,t.add(x);for(let v=0;v<4;v++){const S=new I(new ye(.044,1),v%2===0?r:n);S.scale.set(.65,1.65,.65);const y=v*1.65;S.position.set(Math.cos(y)*.19,.92+v*.2,Math.sin(y)*.07),S.rotation.z=Math.cos(y)*.22,t.add(S)}}else if(s.weaponClass==="staff"){const a=vn({color:8147764,map:e,rimColor:4906624,rimStrength:.4}),c=vn({color:3462041,emissive:1409085,emissiveIntensity:.65,rimColor:15531211,rimStrength:.65,side:fe});for(let m=0;m<2;m++){const u=[];for(let _=0;_<=22;_++){const g=_/22,d=g*Math.PI*4+m*Math.PI,M=.028*Math.sin(g*Math.PI)+.006;u.push(new E(Math.cos(d)*M,-.32+g*2.02,Math.sin(d)*M))}const p=new I(new pn(new Nn(u),36,m===0?.032:.019,10,!1),m===0?a:r);ke(p,.0045),t.add(p)}[-1,1].forEach(m=>{const u=new Nn([new E(0,1.64,0),new E(m*.26,1.76,.05),new E(m*.34,2.04,-.02),new E(m*.14,2.28,.03),new E(0,2.4,0)]),p=new I(new pn(u,30,.028,10,!1),r);ke(p,.0045),t.add(p);for(let g=0;g<4;g++){const d=new He;d.moveTo(0,0),d.bezierCurveTo(.07,.05,.08,.14,0,.2),d.bezierCurveTo(-.08,.14,-.07,.05,0,0);const M=new Ke(d,{depth:.009,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004}),x=new I(M,g%2===0?c:r);x.position.set(m*(.2+g*.055),1.78+g*.15,(g%2-.5)*.03),x.rotation.z=-m*(.55+g*.24),t.add(x)}const _=Mn([new E(m*.12,1.66,0),new E(m*.2,1.42,.06),new E(m*.15,1.18,-.02)],.022,.018,.003,12,6,.35);t.add(new I(_,c))});const l=new I(new ce(.24,.012,8,32),n);l.position.y=2.02;const h=new I(new ye(.16,1),n);h.scale.set(.75,1.55,.75),h.position.y=2.02;const f=new I(new ve(.26,16,14),i);f.position.y=2.02,t.add(l,h,f)}else if(s.weaponClass==="trident"){const a=new I(new Gt(.032,.04,2.05,18),r);a.position.y=.7,ke(a,.0045);const c=[];for(let _=0;_<=26;_++){const g=_/26,d=g*Math.PI*5;c.push(new E(Math.cos(d)*.052,-.15+g*1.75,Math.sin(d)*.052))}t.add(new I(new pn(new Nn(c),36,.012,8,!1),n));const l=new I(new ye(.08,1),n);l.scale.set(.7,1.9,.7),l.position.y=-.38,t.add(a,l);const h=new He;h.moveTo(0,0),h.bezierCurveTo(.11,.16,.1,.44,.05,.68),h.lineTo(0,.98),h.lineTo(-.05,.68),h.bezierCurveTo(-.1,.44,-.11,.16,0,0);const f=new Ke(h,{depth:.026,bevelEnabled:!0,bevelThickness:.02,bevelSize:.015,bevelSegments:4});f.translate(0,1.72,-.013);const m=new I(f,n);ke(m,.005,799838),t.add(m);const u=new I(f,i);u.scale.set(1.25,1.06,1.5),u.position.y=-.05,t.add(u),[-1,1].forEach(_=>{const g=new He;g.moveTo(0,0),g.bezierCurveTo(_*.28,.04,_*.42,.28,_*.28,.76),g.bezierCurveTo(_*.22,.48,_*.16,.26,0,.15);const d=new Ke(g,{depth:.022,bevelEnabled:!0,bevelThickness:.015,bevelSize:.011,bevelSegments:3});d.translate(0,1.66,-.011);const M=new I(d,n);ke(M,.005,799838),t.add(M);const x=new I(new ve(.054,18,16),new gn({color:16317439,roughness:.06,clearcoat:1}));x.position.set(_*.15,1.72,.032),t.add(x)});const p=new I(new ye(.125,1),n);p.scale.set(.85,1.38,.62),p.position.y=1.68,t.add(p)}else if(s.weaponClass==="bow"){const a=new Ot({color:16747520,emissive:16726784,emissiveIntensity:1.6,roughness:.16});[-1,1].forEach(p=>{const _=new Nn([new E(.02,p*.06,0),new E(.32,p*.38,0),new E(.24,p*.8,0),new E(-.08,p*1.12,0)]),g=new I(new pn(_,32,.048,12,!1),o);ke(g,.005);const d=new I(new pn(_,32,.026,10,!1),r);d.position.x=.018,t.add(g,d);for(let M=0;M<4;M++){const x=new He;x.moveTo(0,0),x.bezierCurveTo(.14,p*.1,.12,p*.26,.03,p*.38),x.bezierCurveTo(-.04,p*.22,-.03,p*.1,0,0);const v=new Ke(x,{depth:.014,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008}),S=new I(v,M>=2?a:r);S.position.set(.28-M*.075,p*(.24+M*.22),-.007),S.rotation.z=p*(-.38+M*.16),ke(S,.004,3870470),t.add(S)}});const c=new I(new ye(.125,1),n);c.scale.set(.9,1.38,.72),c.position.set(.08,0,0);const l=new I(new ce(.16,.015,8,28),r);l.position.set(.08,0,0);const h=new I(new Gt(.012,.012,2.22,8),a);h.position.set(-.08,0,0);const f=new I(new Gt(.016,.016,1.04,10),a);f.rotation.z=Math.PI/2,f.position.set(.38,0,0);const m=new I(new ye(.075,1),n);m.scale.set(2.2,.9,.55),m.position.set(.94,0,0);const u=new I(new ve(.15,14,12),i);u.scale.set(2.2,.8,.8),u.position.set(.86,0,0),t.add(c,l,h,f,m,u),t.position.y=.56}else if(s.weaponClass==="hammer"){const a=[new Y(.01,-.38),new Y(.08,-.29),new Y(.044,-.18),new Y(.05,.56),new Y(.045,1.12),new Y(.084,1.25),new Y(.058,1.34)],c=new I(new wn(a,22),o);ke(c,.005),t.add(c);const l=new I(new ce(.088,.022,10,22),r);l.position.y=-.38,t.add(l);const h=[new Y(.01,-.52),new Y(.26,-.52),new Y(.34,-.42),new Y(.33,-.18),new Y(.36,-.14),new Y(.36,.14),new Y(.33,.18),new Y(.34,.42),new Y(.26,.52),new Y(.01,.52)],f=new I(new wn(h,8),new Ot({map:e,color:13210204,roughness:.48,metalness:.34}));f.rotation.z=Math.PI/2,f.position.y=1.5,f.castShadow=!0,ke(f,.007,2824460),t.add(f),[-.31,0,.31].forEach((u,p)=>{const _=new I(new Gt(p===1?.375:.352,p===1?.375:.352,p===1?.26:.11,8),r);_.rotation.z=Math.PI/2,_.position.set(u,1.5,0),ke(_,.005,2824460),t.add(_)}),[-1,1].forEach(u=>{const p=new I(new ye(.165,1),n);p.scale.set(1,1.18,.48),p.position.set(0,1.5,u*.365),t.add(p)});const m=vn({color:2077621,rimColor:11006928,rimStrength:.5});[-1,1].forEach(u=>{const p=Mn([new E(u*.04,1.16,0),new E(u*.18,1,u*.08),new E(u*.25,.78,.02),new E(u*.2,.62,-.06)],.032,.028,.005,16,7,.32);t.add(new I(p,m))})}return t}let er=null;function sg(){if(er)return er;const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createLinearGradient(14,64,114,64);e.addColorStop(0,"#14532d"),e.addColorStop(.5,"#4ade80"),e.addColorStop(1,"#ecfccb"),t.fillStyle=e,t.beginPath(),t.moveTo(12,64),t.quadraticCurveTo(64,12,116,64),t.quadraticCurveTo(64,116,12,64),t.closePath(),t.fill(),t.strokeStyle="rgba(236,253,245,0.75)",t.lineWidth=3,t.beginPath(),t.moveTo(22,64),t.lineTo(104,64),t.stroke();const n=new de(s);n.colorSpace=ee;const i=document.createElement("canvas");i.width=i.height=128;const r=i.getContext("2d"),o=r.createRadialGradient(54,48,4,64,64,54);o.addColorStop(0,"rgba(255,255,255,0.98)"),o.addColorStop(.38,"rgba(125,211,252,0.88)"),o.addColorStop(.75,"rgba(14,165,233,0.35)"),o.addColorStop(1,"rgba(14,116,204,0)"),r.fillStyle=o,r.beginPath(),r.arc(64,64,54,0,Math.PI*2),r.fill();const a=new de(i);a.colorSpace=ee;const c=m=>{const u=document.createElement("canvas");u.width=u.height=512;const p=u.getContext("2d"),_=p.createRadialGradient(256,256,40,256,256,250);_.addColorStop(0,m+"44"),_.addColorStop(.65,m+"22"),_.addColorStop(1,m+"00"),p.fillStyle=_,p.fillRect(0,0,512,512),p.strokeStyle=m,p.shadowColor=m,p.shadowBlur=14,[232,212,148,88].forEach((d,M)=>{p.lineWidth=M===0?5:3,p.beginPath(),p.arc(256,256,d,0,Math.PI*2),p.stroke()}),p.lineWidth=3.5;for(let d=0;d<2;d++){p.beginPath();for(let M=0;M<=4;M++){const x=M/4*Math.PI*2+d*(Math.PI/4),v=256+Math.cos(x)*212,S=256+Math.sin(x)*212;M===0?p.moveTo(v,S):p.lineTo(v,S)}p.stroke()}for(let d=0;d<24;d++){const M=d/24*Math.PI*2;p.beginPath(),p.moveTo(256+Math.cos(M)*214,256+Math.sin(M)*214),p.lineTo(256+Math.cos(M)*230,256+Math.sin(M)*230),p.stroke()}const g=new de(u);return g.colorSpace=ee,g},l=(m,u)=>{const p=document.createElement("canvas");p.width=256,p.height=512;const _=p.getContext("2d"),g=_.createRadialGradient(128,256,12,128,256,160);g.addColorStop(0,u),g.addColorStop(1,"rgba(0,0,0,0)"),_.fillStyle=g,_.fillRect(0,0,256,512),_.strokeStyle=m,_.shadowColor=m,_.shadowBlur=20,_.lineWidth=14,_.lineCap="round",_.beginPath(),_.moveTo(128,20),[110,148,118,145,112,138,124].forEach((x,v)=>_.lineTo(x,65+v*62)),_.lineTo(128,495),_.stroke(),_.lineWidth=5;for(let x=0;x<6;x++){const v=85+x*66,S=x%2===0?-1:1;_.beginPath(),_.moveTo(128,v),_.lineTo(128+S*46,v+22),_.lineTo(128+S*82,v+10),_.stroke()}const M=new de(p);return M.colorSpace=ee,M},h=(m,u)=>{const p=document.createElement("canvas");p.width=p.height=192;const _=p.getContext("2d");for(let d=0;d<12;d++){const M=d/12*Math.PI*2,x=96+Math.cos(M)*16,v=96+Math.sin(M)*16,S=_.createRadialGradient(x,v,3,x,v,58);S.addColorStop(0,m),S.addColorStop(1,u),_.fillStyle=S,_.beginPath(),_.arc(x,v,58,0,Math.PI*2),_.fill()}const g=new de(p);return g.colorSpace=ee,g},f=(m,u)=>{const p=document.createElement("canvas");p.width=p.height=256;const _=p.getContext("2d"),g=_.createRadialGradient(128,128,4,128,128,122);g.addColorStop(0,"#ffffff"),g.addColorStop(.25,m),g.addColorStop(.65,u),g.addColorStop(1,"rgba(0,0,0,0)"),_.fillStyle=g,_.fillRect(0,0,256,256),_.save(),_.translate(128,128);for(let M=0;M<8;M++){_.rotate(Math.PI/4);const x=M%2===0?120:72,v=M%2===0?11:6,S=_.createLinearGradient(0,0,0,-x);S.addColorStop(0,"#ffffff"),S.addColorStop(.4,m),S.addColorStop(1,"rgba(255,255,255,0)"),_.fillStyle=S,_.beginPath(),_.moveTo(-v,0),_.quadraticCurveTo(0,-x*.5,0,-x),_.quadraticCurveTo(0,-x*.5,v,0),_.closePath(),_.fill()}_.restore();const d=new de(p);return d.colorSpace=ee,d};return er={leafTex:n,leafClusterTex:Xm("green"),dropletTex:a,firePuffTex:h("rgba(255,148,38,0.88)","rgba(195,28,8,0)"),sandPuffTex:h("rgba(220,158,88,0.80)","rgba(120,72,28,0)"),healPuffTex:h("rgba(167,243,208,0.82)","rgba(16,185,129,0)"),glowTex:Aa("#ffffff","#ffe49c","rgba(0,0,0,0)"),starFlares:{kim:f("#fff3b0","rgba(245,197,66,0.55)"),moc:f("#d9f99d","rgba(34,197,94,0.55)"),thuy:f("#e0f2fe","rgba(56,189,248,0.55)"),hoa:f("#fef08a","rgba(255,69,0,0.55)"),tho:f("#fde68a","rgba(217,119,6,0.55)")},goldFissureTex:l("#fff6c2","rgba(245,197,66,0.55)"),earthFissureTex:l("#ffd269","rgba(217,119,6,0.55)"),runes:{kim:c("#f5c542"),moc:c("#34d399"),thuy:c("#38bdf8"),hoa:c("#ff5722"),tho:c("#e09f42")}},er}const Tr=`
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
`;function nr(s=1){return new tn({uniforms:{uTime:{value:0},uOpacity:{value:1},uIntensity:{value:s}},vertexShader:`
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
      ${Tr}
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
    `,transparent:!0,blending:me,depthWrite:!1,side:fe})}function ir(){return new tn({uniforms:{uTime:{value:0},uOpacity:{value:.9}},vertexShader:`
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
      ${Tr}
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
    `,transparent:!0,depthWrite:!1,side:fe})}function vo(s,t=16777215){return new tn({uniforms:{uTime:{value:0},uEdge:{value:new Ut(s)},uCore:{value:new Ut(t)},uOpacity:{value:1}},vertexShader:`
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
      ${Tr}
      void main() {
        float streak = fbm(vec2(vUv.x * 12.0 - uTime * 9.0, vUv.y * 6.0));
        float archFade = sin(vUv.x * 3.14159);
        float widthFade = sin(vUv.y * 3.14159);
        float hotCore = pow(widthFade, 2.4) * archFade;
        vec3 col = mix(uEdge, uCore, clamp(hotCore * 1.3 + streak * 0.35, 0.0, 1.0));
        float alpha = pow(archFade, 0.8) * pow(widthFade, 1.1) * (0.55 + 0.65 * streak) * uOpacity;
        gl_FragColor = vec4(col * 1.4, clamp(alpha, 0.0, 0.96));
      }
    `,transparent:!0,blending:me,depthWrite:!1,side:fe})}function rg(){return new tn({uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uTime; uniform float uOpacity; varying vec2 vUv;
      ${Tr}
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
    `,transparent:!0,depthWrite:!1,side:fe})}const zg={kim:[{peakTime:.16,cam:[5.4,3,8.2],target:[0,1.5,2.8]},{peakTime:.4,cam:[9.2,4.6,12.2],target:[0,1.4,5]},{peakTime:.62,cam:[5.8,3.2,8.6],target:[0,1.6,3.2]},{peakTime:.56,cam:[9,5.4,11.4],target:[0,2.1,5.2]},{peakTime:.92,cam:[15.2,8.5,17.6],target:[0,5,5.2]}],moc:[{peakTime:.62,cam:[5.6,3.2,9.8],target:[0,1.3,5.2]},{peakTime:.75,cam:[6.8,3.6,9.5],target:[0,1.8,4.2]},{peakTime:1.05,cam:[6.8,3.8,7.8],target:[0,2.2,.2]},{peakTime:.92,cam:[9.5,6.2,11.2],target:[0,1.6,3.8]},{peakTime:1.15,cam:[12.5,7.8,14.2],target:[0,5.4,0]}],thuy:[{peakTime:.34,cam:[5.6,3,9.2],target:[0,1.5,4.2]},{peakTime:.45,cam:[6.5,3.4,9.6],target:[0,1.6,4.8]},{peakTime:.62,cam:[7.8,4.2,11.8],target:[0,2,6.2]},{peakTime:.68,cam:[8.8,5.8,10.4],target:[0,3.8,.2]},{peakTime:.85,cam:[17.2,9.4,20.5],target:[0,4.2,7.6]}],hoa:[{peakTime:.26,cam:[5.6,2.9,9.2],target:[0,1.5,4.8]},{peakTime:.68,cam:[7.6,4.2,10.6],target:[0,1.8,3.2]},{peakTime:.58,cam:[11.2,4.4,15.8],target:[0,1.5,6.8]},{peakTime:.68,cam:[9.6,5.2,12.8],target:[0,2.4,6.6]},{peakTime:1.02,cam:[12.8,7.8,14.4],target:[0,3.6,1.2]}],tho:[{peakTime:.56,cam:[7.2,4,11.4],target:[0,1.4,5.8]},{peakTime:.64,cam:[7.8,4.4,10.4],target:[0,1.8,5.4]},{peakTime:.78,cam:[7.6,4,10.2],target:[0,2,4.2]},{peakTime:.92,cam:[9.4,5.6,12.6],target:[0,2.2,6.6]},{peakTime:.98,cam:[12.8,7.4,15.2],target:[0,3.8,6.4]}]};function $c(s=2,t=Math.PI*.85,e=.85,n=36){const i=[],r=[],o=[];for(let c=0;c<=n;c++){const l=c/n,h=(l-.5)*t,f=Math.pow(Math.sin(l*Math.PI),.72),m=e*f,u=s+m*.32,p=Math.max(.15,s-m*.75),_=Math.sin(l*Math.PI)*.14;if(i.push(Math.sin(h)*p,-_,Math.cos(h)*p),i.push(Math.sin(h)*u,_,Math.cos(h)*u),r.push(l,0,l,1),c<n){const g=c*2;o.push(g,g+1,g+2,g+1,g+3,g+2)}}const a=new Te;return a.setAttribute("position",new Yt(i,3)),a.setAttribute("uv",new Yt(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function xo(s=.65,t=3.2,e=1){const n=new Gt(s*.04,s,t,7,5);n.translate(0,t*.5,0);const i=n.attributes.position;for(let r=0;r<i.count;r++){const o=i.getX(r),a=i.getY(r),c=i.getZ(r),l=a/t,h=Math.atan2(c,o),f=.78+.36*Math.abs(Math.sin(h*3+e*1.7+l*2.2)),m=Math.sin(l*Math.PI*.9+e)*s*.38*l,u=Math.cos(l*Math.PI*.7+e*2.1)*s*.32*l;i.setXYZ(r,o*f+m,a,c*f+u)}return n.computeVertexNormals(),n}function Jc(s=6,t=3.4,e=3.2,n=24,i=18){const r=[],o=[],a=[];for(let h=0;h<=i;h++){const f=h/i,m=Math.sin(f*Math.PI*.66)*t,u=-Math.cos(f*Math.PI*.92)*e*.55+Math.pow(f,2.3)*e*.82;for(let p=0;p<=n;p++){const _=p/n,g=(_-.5)*s,d=.72+.34*Math.sin(_*Math.PI)+Math.sin(_*Math.PI*5)*.08;r.push(g,m*d,u*d),o.push(_,f)}}const c=n+1;for(let h=0;h<i;h++)for(let f=0;f<n;f++){const m=h*c+f,u=m+1,p=m+c,_=p+1;a.push(m,u,p,u,_,p)}const l=new Te;return l.setAttribute("position",new Yt(r,3)),l.setAttribute("uv",new Yt(o,2)),l.setIndex(a),l.computeVertexNormals(),l}function og(s,t,e,n=1){const i=new Gt(s,t,e,14,6,!1);i.translate(0,e*.5,0);const r=i.attributes.position;for(let o=0;o<r.count;o++){const a=r.getX(o),c=r.getY(o),l=r.getZ(o),h=c/e,f=Math.atan2(l,a),m=1+Math.sin(f*5+n)*.16*(1-h*.4)+Math.cos(f*8-h*4)*.08;r.setXYZ(o,a*m,c,l*m)}return i.computeVertexNormals(),i}function Ie(s,t,e,n=28,i=10){const r=new Nn(s),o=new pn(r,n,1,i,!1),a=o.attributes.position,c=r.computeFrenetFrames(n,!1),l=new E,h=new E;for(let f=0;f<=n;f++){const m=f/n;r.getPointAt(m,l);const u=t*(1-m)+e*m,p=c.normals[f],_=c.binormals[f];for(let g=0;g<=i;g++){const d=f*(i+1)+g,M=g/i*Math.PI*2;h.copy(l).addScaledVector(p,Math.cos(M)*u).addScaledVector(_,Math.sin(M)*u),a.setXYZ(d,h.x,h.y,h.z)}}return o.computeVertexNormals(),o}function sr(s=1){const t=new Ft,e=new Ot({color:16106818,emissive:14261030,emissiveIntensity:.95,metalness:.92,roughness:.18}),n=new Ot({color:3353893,emissive:8214288,emissiveIntensity:.45,metalness:.78,roughness:.25}),i=new gn({color:16773273,emissive:16762916,emissiveIntensity:1.5,roughness:.08,clearcoat:1}),r=new I(new Gt(.045*s,.052*s,.48*s,14),n);r.position.y=-.24*s;const o=new I(new ye(.085*s,1),e);o.position.y=-.52*s;const a=new He;a.moveTo(0,-.08),a.bezierCurveTo(.22,-.05,.42,.04,.56,.24),a.bezierCurveTo(.36,.16,.2,.14,0,.2),a.bezierCurveTo(-.2,.14,-.36,.16,-.56,.24),a.bezierCurveTo(-.42,.04,-.22,-.05,0,-.08);const c=new Ke(a,{depth:.07,bevelEnabled:!0,bevelThickness:.025,bevelSize:.02,bevelSegments:3});c.scale(s,s,s),c.translate(0,0,-.035*s),t.add(new I(c,e));const l=new He;l.moveTo(0,.06),l.bezierCurveTo(.18,.16,.16,.85,.14,1.62),l.quadraticCurveTo(.09,1.92,0,2.22),l.quadraticCurveTo(-.09,1.92,-.14,1.62),l.bezierCurveTo(-.16,.85,-.18,.16,0,.06);const h=new Ke(l,{depth:.04,bevelEnabled:!0,bevelThickness:.03,bevelSize:.025,bevelSegments:3});h.scale(s,s,s),h.translate(0,0,-.02*s),t.add(new I(h,n));const f=new I(new Gt(.024*s,.035*s,1.65*s,10),i);f.scale.set(1.2,1,2.1),f.position.y=1.05*s;const m=new I(new ye(.12*s,1),i);return m.scale.set(.85,1.35,.6),m.position.y=.08*s,t.add(r,o,f,m),t}function hs(s=1){const t=new Ft,e=new Ot({color:3462041,emissive:1483594,emissiveIntensity:.65,roughness:.28,side:fe}),n=new Ot({color:15531211,emissive:8843180,emissiveIntensity:1.05,side:fe}),i=new He;i.moveTo(0,0),i.bezierCurveTo(.22,.18,.24,.56,0,.82),i.bezierCurveTo(-.24,.56,-.22,.18,0,0);const r=new Ke(i,{depth:.02,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:2});r.scale(s,s,s);const o=new I(new ve(.22*s,16,14),n);o.position.y=.22*s,t.add(o);for(let a=0;a<2;a++){const c=a===0?6:9;for(let l=0;l<c;l++){const h=l/c*Math.PI*2+a*.35,f=new I(r,a===0?n:e);f.position.set(Math.cos(h)*(.16+a*.14)*s,.08*s,Math.sin(h)*(.16+a*.14)*s),f.rotation.y=-h+Math.PI/2,f.rotation.x=.45+a*.46,t.add(f)}}return t}function jc(s=8843180){const t=new Ft,e=new ue({color:s,side:fe,transparent:!0,opacity:.92,blending:me}),n=new He;n.moveTo(0,0),n.bezierCurveTo(.14,.22,.34,.18,.24,.02),n.bezierCurveTo(.3,-.14,.12,-.2,0,0);const i=new Sr(n),r=new I(i,e),o=new I(i,e);return o.rotation.y=Math.PI,t.add(r,o),t.userData.leftW=r,t.userData.rightW=o,t}function ag(s=1){const t=new Ft,e=new gn({color:3718648,emissive:165063,emissiveIntensity:1.15,roughness:.08,clearcoat:1,transparent:!0,opacity:.9}),n=new Ot({color:15780201,emissive:11830821,emissiveIntensity:.4,metalness:.9,roughness:.2}),i=new I(new Gt(.045*s,.055*s,2.2*s,14),e),r=new I(new ce(.42*s,.06*s,12,24,Math.PI),n);r.rotation.z=Math.PI,r.position.y=1.35*s;const o=new I(new ye(.14*s,1),e);return o.scale.set(.8,4.2,.5),o.position.y=1.82*s,[-1,1].forEach(a=>{const c=[new E(0,1.32*s,0),new E(a*.38*s,1.48*s,0),new E(a*.44*s,1.98*s,0)];t.add(new I(Ie(c,.075*s,.01*s,14,8),e))}),t.add(i,r,o),t}function Mo(s=1,t=16,e=null){const n=new Ft,i=e||new gn({color:3718648,emissive:165063,emissiveIntensity:1.1,roughness:.1,clearcoat:1,transparent:!0,opacity:.88}),r=new ue({color:14742270,transparent:!0,opacity:.92,blending:me}),o=[];for(let l=0;l<=t;l++){const h=l/t;o.push(new E(Math.sin(h*Math.PI*3)*.52*s,Math.cos(h*Math.PI*2.2)*.36*s,-h*5.2*s))}n.add(new I(Ie(o,.32*s,.03*s,36,12),i));for(let l=1;l<t-2;l+=2){const h=[o[l].clone(),o[l].clone().add(new E(0,.45*s,-.25*s)),o[l].clone().add(new E(0,.58*s,-.68*s))];n.add(new I(Ie(h,.08*s,.01*s,10,6),r))}const a=new Ft;a.position.copy(o[0]);const c=new I(new ve(.36*s,18,14),i);return c.scale.set(.88,.78,1.68),c.position.z=.35*s,a.add(c),[-1,1].forEach(l=>{const h=[new E(l*.18*s,.22*s,.05*s),new E(l*.36*s,.52*s,-.32*s),new E(l*.28*s,.72*s,-.82*s)];a.add(new I(Ie(h,.065*s,.01*s,12,7),r));const f=[new E(l*.24*s,-.02*s,.62*s),new E(l*.58*s,-.14*s,.32*s),new E(l*.82*s,.12*s,-.25*s)];a.add(new I(Ie(f,.024*s,.006*s,12,6),r));const m=new I(new ve(.085*s,10,10),new ue({color:16777215}));m.position.set(l*.24*s,.1*s,.42*s),a.add(m)}),n.add(a),n}function cg(s=1){const t=new Ft,e=new Ot({color:16738842,emissive:16726784,emissiveIntensity:1.5,roughness:.2}),n=new ue({color:16774064}),i=new I(new Gt(.026*s,.026*s,1.55*s,10),e),r=new I(new ye(.11*s,1),n);return r.scale.set(.85,2.3,.5),r.position.y=.92*s,t.add(i,r),t}function lg(s=1,t=null){const e=new Ft,n=new Ot({color:16758531,emissive:16738816,emissiveIntensity:1.45,roughness:.2}),i=t||new Ot({color:16729370,emissive:14229248,emissiveIntensity:1.35,roughness:.22,side:fe}),r=new ue({color:16774592}),o=[new E(0,-.05*s,-.95*s),new E(0,.08*s,.15*s),new E(0,.28*s,1.05*s)];e.add(new I(Ie(o,.34*s,.18*s,18,12),n));const a=new I(new ve(.24*s,16,14),r);a.position.set(0,.3*s,1.12*s);const c=new I(new fn(.09*s,.42*s,8),n);c.rotation.x=Math.PI/2+.15,c.position.set(0,.24*s,1.44*s),e.add(a,c);const l=new He;l.moveTo(0,0),l.bezierCurveTo(.24,.35,.18,1.15,0,1.65),l.bezierCurveTo(-.18,1.15,-.14,.35,0,0);const h=new Sr(l,12);h.scale(s,s,s);const f=p=>{const _=new Ft;_.position.set(p*.24*s,.15*s,.25*s);for(let g=0;g<6;g++){const d=new I(h,g%2===0?n:i);d.scale.set(.8+g*.12,.85+g*.22,1),d.rotation.z=-p*(Math.PI/2-.14+g*.05),d.rotation.y=-p*(.15+g*.11),d.position.set(p*(.28+g*.24)*s,.06*s,(.3-g*.24)*s),_.add(d)}return _},m=f(-1),u=f(1);e.add(m,u),e.userData.leftWing=m,e.userData.rightWing=u;for(let p=-1;p<=1;p++){const _=[new E(p*.14*s,0,-.85*s),new E(p*.52*s,.28*s,-2*s),new E(p*.24*s,-.22*s,-3.3*s),new E(p*.62*s,.18*s,-4.6*s)];e.add(new I(Ie(_,(p===0?.15:.1)*s,.015*s,22,8),p===0?r:i))}return e}function hg(s=1){const t=new Ft,e=new Ot({color:9724472,emissive:6042642,emissiveIntensity:.4,roughness:.72}),n=new Ot({color:15117374,emissive:10052885,emissiveIntensity:.62,metalness:.88,roughness:.25}),i=new I(new Gt(.42*s,.56*s,1.35*s,14),e);i.position.y=.68*s;const r=new I(new ce(.49*s,.095*s,10,20),n);r.rotation.x=Math.PI/2,r.position.y=1.18*s;const o=new I(new ve(.62*s,16,14),e);o.scale.set(1.05,.92,.55),o.position.y=1.72*s;const a=new I(new ye(.26*s,1),n);a.scale.set(1,1.25,.38),a.position.set(0,1.72*s,.34*s),t.add(i,r,o,a);for(let l=0;l<4;l++){const h=(-.42+l*.28)*s,f=[new E(h,2.08*s,.02*s),new E(h,2.55*s,.16*s),new E(h,2.86*s,.48*s)];t.add(new I(Ie(f,.135*s,.085*s,12,8),l%2===0?e:n))}const c=[new E(.54*s,1.68*s,.14*s),new E(.76*s,2.04*s,.32*s),new E(.64*s,2.28*s,.56*s)];return t.add(new I(Ie(c,.145*s,.09*s,10,8),e)),t}function ug(s=1){const t=new Ft,e=new Ot({color:9724472,emissive:7028502,emissiveIntensity:.45,roughness:.64}),n=new Ot({color:15117630,emissive:11893274,emissiveIntensity:.72,metalness:.9,roughness:.22}),i=new gn({color:16765286,emissive:16096779,emissiveIntensity:1.6,roughness:.1,clearcoat:1}),r=new I(new Gt(.18*s,.24*s,6.2*s,16),n);r.position.y=3.1*s;const o=new I(new ce(.32*s,.09*s,10,20),n);o.position.y=-.1*s;const a=[new Y(.02,-1.9*s),new Y(.95*s,-1.9*s),new Y(1.22*s,-1.55*s),new Y(1.22*s,1.55*s),new Y(.95*s,1.9*s),new Y(.02,1.9*s)],c=new I(new wn(a,8),e);c.rotation.z=Math.PI/2,c.position.y=6.2*s;const l=new I(new Gt(1.3*s,1.3*s,1.15*s,8),n);return l.rotation.z=Math.PI/2,l.position.y=6.2*s,[-1,1].forEach(h=>{const f=new I(new ye(.62*s,1),i);f.scale.set(1,1.25,.42),f.position.set(0,6.2*s,h*1.32*s),t.add(f)}),t.add(r,o,c,l),t}function kg({scene:s,vfxEffects:t,element:e,skillIdx:n,playerPos:i,playerFacing:r}){const o=sg(),a=new E(Math.sin(r),0,Math.cos(r)),c=new E(a.z,0,-a.x),l=i.clone().add(new E(0,1.35,0)),h=(u,p,_)=>{s.add(u),t.push({mesh:u,age:0,maxAge:p,update:_})},f=(u,p,_,g,d=.08)=>{const M=new I(new Me(_*2,_*2),new ue({map:o.runes[p]||o.runes.kim,transparent:!0,opacity:.92,blending:me,depthWrite:!1}));M.rotation.x=-Math.PI/2,M.position.set(u.x,u.y+d,u.z),h(M,g,(x,v,S)=>{const y=v/S,R=y<.15?.35+y/.15*.65:1+y*.2;M.scale.setScalar(R),M.rotation.z+=x*.9,M.material.opacity=Math.max(0,.92*(1-Math.max(0,(y-.55)/.45)))})},m=e.id;if(m==="kim"){if(n===0){const u=new Ft,p=vo(16106818,16777215),_=$c(1.95,Math.PI*.92,.95,36);[-.72,.72].forEach(d=>{const M=new I(_,p);M.rotation.z=d,u.add(M)});const g=new Ue(new Pe({map:o.starFlares.kim,transparent:!0,blending:me,depthWrite:!1}));g.scale.set(2.8,2.8,1),g.position.set(0,0,1.85),u.add(g);for(let d=0;d<8;d++){const M=new Ue(new Pe({map:o.glowTex,transparent:!0,blending:me,depthWrite:!1}));M.scale.set(.62,.62,1),M.position.set((d%4-1.5)*.75,(d%2-.5)*.95,.6-d*.25),u.add(M)}u.position.copy(l).addScaledVector(a,.8),u.rotation.y=r,h(u,.62,(d,M,x)=>{p.uniforms.uTime.value=M,p.uniforms.uOpacity.value=Math.max(0,1-Math.max(0,(M/x-.52)/.48)),u.position.addScaledVector(a,18*d),u.scale.setScalar(1+M/x*.6)})}else if(n===1){const u=new Ft;u.position.copy(i),u.rotation.y=r;const p=vo(16106818,16775372),_=[new E(0,1.2,.2),new E(-.35,1.32,3.6),new E(.35,1.25,7.2),new E(0,1.35,10.6)];u.add(new I(Ie(_,.08,.34,28,8),p));const g=$c(1.75,Math.PI*.82,.72,28);for(let d=0;d<3;d++){const M=2.2+d*3.1,x=new Ft;x.position.set(d%2===0?-.45:.45,1.35,M);const v=sr(.95);v.position.set(.35,-.1,.2),v.rotation.set(1.12,0,d%2===0?-.85:.85);const S=new I(g,p);S.rotation.set(.2,0,d%2===0?.58:-.58);const y=new Ue(new Pe({map:o.starFlares.kim,transparent:!0,blending:me,depthWrite:!1}));y.scale.set(2.3,2.3,1),x.add(v,S,y),u.add(x)}h(u,1.15,(d,M,x)=>{p.uniforms.uTime.value=M,p.uniforms.uOpacity.value=Math.max(0,1-M/x),u.scale.set(1,1,Math.min(1,M*5.2+.15))})}else if(n===2){const u=l.clone().addScaledVector(a,-.55);for(let p=0;p<6;p++){const _=(p-2.5)*.34,g=(p-2.5)*.62,d=1.25-Math.abs(p-2.5)*.24,M=sr(.82),x=new Ue(new Pe({map:o.glowTex,transparent:!0,blending:me,opacity:.7,depthWrite:!1}));x.scale.set(.85,.85,1),M.add(x);const v=u.clone().addScaledVector(c,g);v.y=i.y+d+.8,M.position.copy(v),M.lookAt(v.clone().addScaledVector(a,12)),M.rotateX(Math.PI/2);const S=.42+p*.11;h(M,1.55,(y,R,N)=>{if(R<S)M.position.y=v.y+Math.sin(R*8+p)*.1,M.rotation.z=_*.35;else{const b=a.clone().addScaledVector(c,-_*.12).normalize();M.position.addScaledVector(b,26*y),M.rotateY(y*10),R>N-.28&&M.scale.setScalar(Math.max(.01,(N-R)/.28))}})}}else if(n===3){const u=new Ft;u.position.copy(i).addScaledVector(a,1.4),u.rotation.y=r;const p=sr(3.3);p.position.set(0,2.2,0),p.rotation.x=-.95,u.add(p);const _=new Ft,g=new I(new Me(3.8,12.6),new ue({map:o.goldFissureTex,transparent:!0,blending:me,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.set(0,.08,6.2),_.add(g);const d=new gn({color:16106818,emissive:14261030,emissiveIntensity:1.05,metalness:.82,roughness:.18,clearcoat:1});for(let x=0;x<8;x++){const v=new I(xo(.46,2.2+x%3*.75,x+1),d);v.position.set(x%2===0?-.95:.95,0,1.8+x*1.25),v.rotation.z=x%2===0?.28:-.28,_.add(v)}const M=new Ue(new Pe({map:o.starFlares.kim,transparent:!0,blending:me,depthWrite:!1}));M.scale.set(4.5,4.5,1),M.position.set(0,1.4,5.2),_.add(M),_.scale.set(1,.01,.01),u.add(_),h(u,1.85,(x,v,S)=>{const y=Math.min(1,v/.36),R=1-Math.pow(1-y,3);if(p.rotation.x=-.95+R*2.48,v>=.3){const N=Math.min(1,(v-.3)/.26);_.scale.set(1,N,N)}v>S-.4&&u.scale.setScalar(Math.max(.01,(S-v)/.4))})}else{const u=i.clone().addScaledVector(a,5.5);f(u,"kim",8.5,2.4);const p=new I(new Me(11.5,11.5),new ue({map:o.runes.kim,transparent:!0,opacity:.92,blending:me,side:fe,depthWrite:!1}));p.rotation.x=Math.PI/2,p.position.set(u.x,u.y+11.4,u.z),h(p,2.4,(x,v,S)=>{p.rotation.z+=x*1.8,p.material.opacity=Math.max(0,.92*(1-v/S))});const _=sr(4.2);_.rotation.x=Math.PI,_.position.set(u.x,u.y+18.5,u.z),h(_,2.6,(x,v,S)=>{const y=Math.min(1,v/.45);_.position.y=u.y+18.5-y*y*9.8,v>S-.45&&_.scale.setScalar(Math.max(.01,(S-v)/.45))});const g=new gn({color:3879718,emissive:15381256,emissiveIntensity:.72,metalness:.85,roughness:.2,clearcoat:1}),d=new Ft;d.position.copy(u);for(let x=0;x<12;x++){const v=x/12*Math.PI*2,S=x%2===0?4.8:7,y=new I(xo(.75,4.2+x%3*1.4,x+11),g);y.position.set(Math.cos(v)*S,0,Math.sin(v)*S),y.rotation.z=-Math.cos(v)*.34,y.rotation.x=Math.sin(v)*.34,d.add(y)}const M=new Ue(new Pe({map:o.starFlares.kim,transparent:!0,blending:me,depthWrite:!1}));M.scale.set(8.5,8.5,1),M.position.y=2.6,d.add(M),d.scale.setScalar(.01),h(d,2.5,(x,v,S)=>{if(v<.42)return;const y=Math.min(1,(v-.42)/.25),R=v>S-.45?Math.max(.01,(S-v)/.45):1;d.scale.setScalar(y*R)})}return}if(m==="moc"){const u=new Ot({color:1474620,emissive:1409085,emissiveIntensity:.58,roughness:.52});if(n===0){const p=i.clone().addScaledVector(a,7.2),_=new I(new ve(.32,16,14),new Ot({color:8843180,emissive:2278750,emissiveIntensity:1.5}));_.position.copy(l),h(_,.42,(d,M,x)=>{const v=Math.min(1,M/x);_.position.lerpVectors(l,p,v),_.position.y+=Math.sin(v*Math.PI)*3.1}),f(p,"moc",2.8,1.35);const g=new Ft;g.position.copy(p),g.add(hs(1.85));for(let d=0;d<4;d++){const M=d/4*Math.PI*2+.4,x=hs(1.05);x.position.set(Math.cos(M)*1.45,.02,Math.sin(M)*1.45),g.add(x)}for(let d=0;d<12;d++){const M=new Ue(new Pe({map:o.leafTex,transparent:!0,depthWrite:!1})),x=d/12*Math.PI*2;M.scale.set(.75,.75,1),M.position.set(Math.cos(x)*1.65,.8+d%3*.55,Math.sin(x)*1.65),g.add(M)}g.scale.setScalar(.01),h(g,1.35,(d,M,x)=>{if(M<.36)return;const v=Math.min(1,(M-.36)/.22),S=M>x-.3?Math.max(.01,(x-M)/.3):1;g.scale.setScalar(v*S),g.rotation.y+=d*.7})}else if(n===1){const p=new Ft;p.position.copy(i).addScaledVector(a,4.4),p.rotation.y=r;for(let _=0;_<7;_++){const g=(_-3)/3,d=g*3.8,M=-g*g*1.35,x=3.2-Math.abs(g)*.72,v=[new E(d-.55,0,M),new E(d-.2,x*.68,M+.22),new E(d+.18,x,M-.08),new E(d+.58,x*.45,M+.18),new E(d+.72,0,M)];p.add(new I(Ie(v,.18,.11,24,9),u));const S=new Ue(new Pe({map:o.leafClusterTex,transparent:!0,depthWrite:!1}));S.scale.set(2.2,2.2,1),S.position.set(d+.1,x*.78,M+.15),p.add(S);const y=hs(.68);y.position.set(d,x*.52,M+.32),y.rotation.x=Math.PI/2.2,p.add(y)}p.scale.set(1,.02,1),h(p,2.6,(_,g,d)=>{const M=g/d,x=M<.18?M/.18:M>.8?Math.max(.01,(1-M)/.2):1;p.scale.set(1,x,1)})}else if(n===2){f(i,"moc",3.9,3.6);const p=new Ft;p.position.copy(i);for(let x=0;x<6;x++){const v=x/6*Math.PI,S=[];for(let y=0;y<=16;y++){const R=y/16*Math.PI;S.push(new E(Math.cos(v)*Math.cos(R)*3.4,Math.sin(R)*4.2,Math.sin(v)*Math.cos(R)*3.4))}p.add(new I(new pn(new Nn(S),32,.095,10,!1),u))}const _=vo(2278750,14285213),g=new I(new ve(3.38,32,20,0,Math.PI*2,0,Math.PI*.5),_);p.add(g);const d=hs(1.45);d.position.y=4.15,p.add(d);const M=[];for(let x=0;x<10;x++){const v=jc(x%2===0?8843180:16707722),S=x/10*Math.PI*2;p.add(v),M.push({bf:v,a:S,r:1.4+x%3*.65,yOff:x%4*.85})}h(p,3.6,(x,v,S)=>{_.uniforms.uTime.value=v,_.uniforms.uOpacity.value=.35;const y=v/S,R=y<.16?y/.16:y>.82?Math.max(.01,(1-y)/.18):1;p.scale.setScalar(R),d.rotation.y+=x*1.4;for(const N of M){const b=N.a+v*1.6;N.bf.position.set(Math.cos(b)*N.r,.4+(v*1.3+N.yOff)%3.2,Math.sin(b)*N.r),N.bf.rotation.y=-b;const w=Math.sin(v*16+N.a)*.78;N.bf.userData.leftW.rotation.y=w,N.bf.userData.rightW.rotation.y=Math.PI-w}})}else if(n===3){const p=new Ft;p.position.copy(i),p.rotation.y=r;for(let _=0;_<6;_++){const g=(_-2.5)/2.5*1.18,d=[];for(let S=0;S<=14;S++){const y=.8+S*.92,R=Math.sin(S*.75+_*1.3)*.65;d.push(new E(Math.sin(g)*y+Math.cos(g)*R,.12+Math.abs(Math.sin(S*.65+_))*.68,Math.cos(g)*y-Math.sin(g)*R))}p.add(new I(Ie(d,.24,.08,32,9),u));const M=d[d.length-1],x=[];for(let S=0;S<=14;S++){const y=S/14,R=y*Math.PI*3.5,N=.68*(1-y*.68);x.push(new E(M.x+Math.cos(R)*N,y*3.5,M.z+Math.sin(R)*N))}p.add(new I(Ie(x,.14,.02,24,8),u));const v=hs(1);v.position.set(M.x,.08,M.z),p.add(v)}p.scale.setScalar(.05),h(p,2.3,(_,g,d)=>{const M=g/d,x=M<.26?M/.26:M>.78?Math.max(.01,(1-M)/.22):1;p.scale.setScalar(x)})}else{f(i,"moc",9,3.2);const p=new Ft;p.position.copy(i).addScaledVector(a,-1.8);const _=new Ot({color:7268279,emissive:1483594,emissiveIntensity:.88,roughness:.34,transparent:!0,opacity:.94}),g=[new E(0,0,0),new E(.45,4.2,.25),new E(-.3,8.6,-.15),new E(0,12.6,0)];p.add(new I(Ie(g,1.15,.42,26,14),_));for(let S=0;S<8;S++){const y=S/8*Math.PI*2,R=[new E(Math.cos(y)*.7,2.2,Math.sin(y)*.7),new E(Math.cos(y)*2.8,.75,Math.sin(y)*2.8),new E(Math.cos(y+.18)*5.4,.28,Math.sin(y+.18)*5.4),new E(Math.cos(y+.25)*7.2,.08,Math.sin(y+.25)*7.2)];p.add(new I(Ie(R,.38,.04,18,9),_))}const d=new ue({map:o.leafClusterTex,alphaTest:.25,side:fe,transparent:!0,opacity:.96}),M=new Me(7.2,7.2);for(let S=0;S<22;S++){const y=S/22*Math.PI*2,R=1.4+S%4*1.6,N=new I(M,d);N.position.set(Math.cos(y)*R,11.4+S%3*1.3,Math.sin(y)*R),N.rotation.set((S%3-1)*.42,y,0),p.add(N)}const x=[];for(let S=0;S<18;S++){const y=jc(S%2===0?8843180:16638023);p.add(y),x.push({mesh:y,a:S/18*Math.PI*2,r:2.6+S%4*1.5,y:1.5+S%5*2})}const v=[];for(let S=0;S<18;S++){const y=new Ue(new Pe({map:o.leafTex,transparent:!0,depthWrite:!1}));y.scale.set(.68,.68,1),p.add(y),v.push({lf:y,a:S/18*Math.PI*2,r:1.8+S%4*1.7,phase:S*.6})}p.scale.setScalar(.05),h(p,3.2,(S,y,R)=>{const N=y/R,b=N<.22?N/.22:N>.78?Math.max(.01,(1-N)/.22):1;p.scale.setScalar(b),p.rotation.y+=S*.22;for(const w of x){const F=w.a+y*1.8;w.mesh.position.set(Math.cos(F)*(w.r+y*.8),w.y+Math.sin(y*4+w.a)*.55,Math.sin(F)*(w.r+y*.8));const K=Math.sin(y*18+w.a)*.82;w.mesh.userData.leftW.rotation.y=K,w.mesh.userData.rightW.rotation.y=Math.PI-K}for(const w of v){const F=11.2-(y*3.8+w.phase*2.4)%10.6;w.lf.position.set(Math.cos(w.a+y)*w.r,Math.max(.2,F),Math.sin(w.a+y)*w.r)}})}return}if(m==="thuy"){if(n===0)[-.65,.65,0].forEach((u,p)=>{const _=ag(p===2?1.15:.85),g=[];for(let x=0;x<=16;x++){const v=x/16,S=v*Math.PI*4;g.push(new E(Math.cos(S)*.28,-.8+v*2.7,Math.sin(S)*.28))}_.add(new I(Ie(g,.015,.055,24,6),new ue({color:14742270,transparent:!0,opacity:.88,blending:me})));const d=l.clone().addScaledVector(c,u);_.position.copy(d),_.lookAt(d.clone().add(a)),_.rotateX(Math.PI/2);const M=p*.09;h(_,.78,(x,v,S)=>{if(v<M){_.visible=!1;return}_.visible=!0,_.position.addScaledVector(a,23*x),_.rotateY(x*11),v>S-.18&&_.scale.setScalar(Math.max(.01,(S-v)/.18))})});else if(n===1){const u=ir(),p=new Ft,_=new I(Jc(4.8,2.8,2.6,22,16),u);_.position.set(0,.05,.6),p.add(_);for(let g=0;g<10;g++){const d=new Ue(new Pe({map:o.dropletTex,transparent:!0,opacity:.85,depthWrite:!1}));d.scale.set(1.15,1.15,1),d.position.set((g/9-.5)*4.4,2.35,1.35),p.add(d)}p.position.copy(i),p.rotation.y=r,h(p,.95,(g,d,M)=>{u.uniforms.uTime.value=d,u.uniforms.uOpacity.value=Math.max(0,1-d/M*.6),p.position.addScaledVector(a,13.5*g);const x=1+d*.45;p.scale.set(x,Math.max(.18,1-d/M*.38),x)})}else if(n===2){const u=ir(),p=new Ft;p.position.copy(i).add(new E(0,1.85,0)),p.rotation.y=r;const _=Mo(1.08,18,u),g=Mo(1.08,18,u);p.add(_,g);const d=[];for(let x=0;x<=24;x++){const v=x/24;d.push(new E(Math.cos(v*Math.PI*4)*1.25,Math.sin(v*Math.PI*4)*.9,v*5))}const M=new I(Ie(d,.02,.1,32,7),new ue({color:12248829,transparent:!0,opacity:.72,blending:me}));p.add(M),h(p,1.35,(x,v,S)=>{u.uniforms.uTime.value=v;const y=v*12.5,R=v*6.5;_.position.set(Math.cos(R)*1.25,Math.sin(R)*.75,y+2.2),g.position.set(Math.cos(R+Math.PI)*1.25,Math.sin(R+Math.PI)*.75,y+2.2),M.position.z=Math.max(0,y-2.6),M.rotation.z=R*.6,v>S-.3&&p.scale.setScalar(Math.max(.01,(S-v)/.3))})}else if(n===3){f(i,"thuy",5.2,1.85);const u=ir(),p=new Ft;p.position.copy(i);const _=new I(new Gt(1.15,2.2,8.8,28,10,!0),u);_.position.y=4.4,p.add(_);for(let d=0;d<2;d++){const M=[];for(let x=0;x<=24;x++){const v=x/24,S=v*Math.PI*5+d*Math.PI,y=2.15-v*.85;M.push(new E(Math.cos(S)*y,v*8.8,Math.sin(S)*y))}p.add(new I(Ie(M,.2,.04,36,8),new ue({color:14742270,transparent:!0,opacity:.85,blending:me})))}const g=new I(new Gt(4.8,2,2.8,28,4,!0),u);g.position.y=1.4,p.add(g),h(p,1.85,(d,M,x)=>{u.uniforms.uTime.value=M,p.rotation.y+=d*4.2;const v=M/x,S=v<.18?v/.18:v>.76?Math.max(.01,(1-v)/.24):1;p.scale.set(1+v*.28,S,1+v*.28)})}else{const u=ir(),p=new Ft;p.position.copy(i).addScaledVector(a,2.5),p.rotation.y=r;const _=new I(Jc(20.5,9.2,7.6,32,22),u);_.position.set(0,.1,.5),p.add(_);const g=Mo(2.25,20,u);g.position.set(0,6.8,3.6),g.rotation.x=.32,p.add(g);for(let d=0;d<28;d++){const M=new Ue(new Pe({map:o.dropletTex,transparent:!0,opacity:.86,depthWrite:!1}));M.scale.set(d<14?2.4:2.8,d<14?2:2.6,1);const x=(d%14-6.5)*1.45;M.position.set(x,d<14?1.1:8.5,d<14?3.5:2.6),p.add(M)}p.scale.setScalar(.2),h(p,2.4,(d,M,x)=>{u.uniforms.uTime.value=M;const v=M/x,S=v<.2?v/.2:v>.8?Math.max(.01,(1-v)/.2):1;p.scale.setScalar(S),p.position.addScaledVector(a,7.2*d),g.position.y=6.8+Math.sin(M*5)*.65})}return}if(m==="hoa"){if(n===0){const u=cg(1.35);u.position.copy(l),u.lookAt(l.clone().add(a)),u.rotateX(Math.PI/2),h(u,.62,p=>{u.position.addScaledVector(a,30*p),u.rotateY(p*18)});for(let p=0;p<6;p++){const _=new I(new Me(1.4+p*.25,1.4+p*.25),new ue({map:o.runes.hoa,transparent:!0,opacity:.92,blending:me,side:fe,depthWrite:!1}));_.position.copy(l).addScaledVector(a,1.5+p*1.45),_.lookAt(_.position.clone().add(a));const g=p*.04;_.visible=!1,h(_,.62,(d,M,x)=>{if(M<g)return;_.visible=!0;const v=(M-g)/(x-g);_.scale.setScalar(1+v*1.15),_.material.opacity=Math.max(0,.92*(1-v))})}}else if(n===1){const u=new Ot({color:3871244,emissive:16729344,emissiveIntensity:1.5,roughness:.4});[{side:-1.8,dist:3.4,det:.24},{side:0,dist:4.8,det:.36},{side:1.8,dist:3.4,det:.48}].forEach(_=>{const g=i.clone().addScaledVector(a,_.dist).addScaledVector(c,_.side),d=new I(new ai(.42,1),u);d.position.set(g.x,i.y+1.8,g.z);const M=nr(1.2),x=new Ft;x.position.set(g.x,i.y+.05,g.z);const v=new I(new Gt(.65,1.65,5.4,20,8,!0),M);v.position.y=2.7;const S=new Ue(new Pe({map:o.firePuffTex,transparent:!0,blending:me,depthWrite:!1}));S.scale.set(4.2,4.2,1),S.position.y=1.6,x.add(v,S),x.visible=!1,h(d,_.det+.06,(y,R)=>{const N=Math.min(1,R/_.det);d.position.y=i.y+.45+(1-N*N)*1.4,d.rotation.x+=y*8}),h(x,1.35,(y,R,N)=>{if(R<_.det)return;x.visible=!0;const b=(R-_.det)/(N-_.det);M.uniforms.uTime.value=R,M.uniforms.uOpacity.value=Math.max(0,1-b);const w=b<.2?b/.2:1+b*.3;x.scale.setScalar(w),S.material.opacity=Math.max(0,.9*(1-b))})})}else if(n===2){const u=nr(1.3),p=new Ft;p.position.copy(l).addScaledVector(a,.8),p.rotation.y=r;const _=30,g=new I(new Gt(.26,.26,_,16),new ue({color:16775388}));g.rotation.x=Math.PI/2,g.position.z=_/2;const d=new I(new Gt(.95,1.15,_,22,12,!0),u);d.rotation.x=Math.PI/2,d.position.z=_/2,p.add(g,d);for(let M=0;M<2;M++){const x=[];for(let v=0;v<=32;v++){const S=v/32,y=S*Math.PI*8+M*Math.PI;x.push(new E(Math.cos(y)*1.05,Math.sin(y)*1.05,S*_))}p.add(new I(Ie(x,.14,.04,48,7),new ue({color:16758531,transparent:!0,opacity:.88,blending:me})))}p.scale.set(.1,.1,.05),h(p,1.45,(M,x,v)=>{u.uniforms.uTime.value=x;const S=x/v,y=S<.15?S/.15:S>.78?Math.max(.01,(1-S)/.22):1;p.scale.set(y,y,Math.min(1,S*6.5)),p.rotation.z+=M*4.5})}else if(n===3){const u=nr(1.1),p=lg(1.85,u);p.position.copy(l).add(new E(0,1.1,0)),p.rotation.y=r,h(p,1.65,(_,g,d)=>{u.uniforms.uTime.value=g,p.position.addScaledVector(a,13.5*_),p.position.y=i.y+2.4+Math.sin(g*5.2)*.65;const M=Math.sin(g*13.5)*.62;p.userData.leftWing.rotation.z=M,p.userData.rightWing.rotation.z=-M,g>d-.32&&p.scale.setScalar(Math.max(.01,(d-g)/.32))});for(let _=0;_<7;_++){const g=i.clone().addScaledVector(a,2.2+_*2.5),d=new Ue(new Pe({map:o.firePuffTex,transparent:!0,blending:me,depthWrite:!1}));d.scale.set(3.2,3.2,1),d.position.set(g.x,i.y+1.15,g.z);const M=_*.13;d.visible=!1,h(d,1.75,(x,v,S)=>{if(v<M)return;d.visible=!0;const y=(v-M)/(S-M);d.scale.setScalar(2.6+y*1.5),d.material.opacity=Math.max(0,.92*(1-y))})}}else{f(i,"hoa",9.2,2.7);const u=nr(1.25),p=new Ft;p.position.copy(i);const _=new Ot({color:2692884,emissive:8002058,emissiveIntensity:.55,roughness:.85}),g=[{x:0,z:0,r:2.35,h:4,jetH:11.2}];for(let x=0;x<5;x++){const v=x/5*Math.PI*2;g.push({x:Math.cos(v)*6,z:Math.sin(v)*6,r:1.65,h:2.8,jetH:7.5})}g.forEach((x,v)=>{const S=new I(og(x.r*.36,x.r,x.h,v+3),_);S.position.set(x.x,0,x.z);const y=new I(new Gt(x.r*.55,x.r*.34,x.jetH,16,8,!0),u);y.position.set(x.x,x.h*.8+x.jetH*.48,x.z),p.add(S,y)});const d=new Ot({color:16756224,emissive:16727296,emissiveIntensity:1.6}),M=[];for(let x=0;x<18;x++){const v=g[x%g.length],S=x/18*Math.PI*2,y=new I(new ai(.42,1),d);p.add(y),M.push({mesh:y,sx:v.x,sy:v.h,sz:v.z,tx:Math.cos(S)*(6.5+x%3*2.4),tz:Math.sin(S)*(6.5+x%3*2.4),peak:6.2+x%4*1.8,delay:x%6*.08})}p.scale.set(1,.05,1),h(p,2.7,(x,v,S)=>{u.uniforms.uTime.value=v;const y=v/S,R=y<.18?y/.18:y>.8?Math.max(.01,(1-y)/.2):1;p.scale.set(1,R,1);for(const N of M){const b=Math.max(0,Math.min(1,(v-N.delay)/1.25));N.mesh.position.set(N.sx+(N.tx-N.sx)*b,N.sy*(1-b)+Math.sin(b*Math.PI)*N.peak+.35,N.sz+(N.tz-N.sz)*b),N.mesh.rotation.x+=x*6}})}return}if(m==="tho"){const u=new Ot({color:9724472,emissive:6042642,emissiveIntensity:.4,roughness:.78}),p=new Ot({color:15117630,emissive:10710038,emissiveIntensity:.62,metalness:.88,roughness:.26});if(n===0){const _=new Ft;_.position.copy(i),_.rotation.y=r;const g=new I(new Me(4.2,13),new ue({map:o.earthFissureTex,transparent:!0,blending:me,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.set(0,.08,6.8),_.add(g);const d=[];for(let x=0;x<10;x++){const v=x%2===0?-1:1,S=1.8+x*1.15,y=1.85+x%3*.72,R=new I(xo(.62,y,x+7),x%3===0?p:u);R.position.set(v*(1+x%2*.28),-1.8,S),R.rotation.z=-v*.3,R.rotation.y=x*.8,_.add(R),d.push({mesh:R,targetY:0,delay:x*.045})}const M=new Ue(new Pe({map:o.starFlares.tho,transparent:!0,blending:me,depthWrite:!1}));M.scale.set(4,4,1),M.position.set(0,1.2,4.2),_.add(M),h(_,1.35,(x,v,S)=>{const y=v/S;g.scale.y=Math.min(1,y*3.8);const R=y>.72?Math.max(.01,(1-y)/.28):1;for(const N of d){if(v<N.delay)continue;const b=Math.min(1,(v-N.delay)/.18);N.mesh.position.y=-1.4+b*(N.targetY+1.4)}_.scale.y=R})}else if(n===1){const _=i.clone().addScaledVector(a,5.2);f(_,"tho",5.2,1.75);const g=new Ft;g.position.copy(_);for(let M=0;M<10;M++){const x=M/10*Math.PI*2,v=new I(new ai(.68,1),u);v.scale.set(1.25,.72,.92),v.position.set(Math.cos(x)*3.2,.35,Math.sin(x)*3.2),g.add(v)}const d=[];for(let M=0;M<10;M++){const x=M/10*Math.PI*2+.3,v=new I(new ai(.45+M%3*.15,1),M%2===0?u:p);g.add(v),d.push({mesh:v,vx:Math.cos(x)*(4.5+M%3*1.4),vz:Math.sin(x)*(4.5+M%3*1.4),peak:4+M%3*1.5})}for(let M=0;M<8;M++){const x=M/8*Math.PI*2,v=new Ue(new Pe({map:o.sandPuffTex,transparent:!0,opacity:.78,depthWrite:!1}));v.scale.set(3.5,3.5,1),v.position.set(Math.cos(x)*2.5,1.3,Math.sin(x)*2.5),g.add(v)}h(g,1.75,(M,x,v)=>{const S=Math.min(1,x/1.15);for(const y of d)y.mesh.position.set(y.vx*S,.4+Math.sin(S*Math.PI)*y.peak,y.vz*S),y.mesh.rotation.x+=M*5;x>v-.38&&g.scale.setScalar(Math.max(.01,(v-x)/.38))})}else if(n===2){const _=new Ft;_.position.copy(i).addScaledVector(a,4.4),_.rotation.y=r;for(let g=0;g<5;g++){const d=(g-2)/2,M=d*3.6,x=-d*d*1.25,v=3.55-Math.abs(d)*.55,S=new Ft;S.position.set(M,0,x),S.rotation.y=-d*.34;const y=new I(new Gt(.95,1.18,v,6),u);y.scale.set(1,1,.52),y.position.y=v/2;const R=new I(new Gt(1.06,.98,.36,6),p);R.scale.set(1,1,.55),R.position.y=v+.1;const N=new I(new Me(1.25,1.25),new ue({map:o.runes.tho,transparent:!0,blending:me,depthWrite:!1}));N.position.set(0,v*.55,.62),S.add(y,R,N),_.add(S)}_.scale.set(1,.02,1),h(_,3.2,(g,d,M)=>{const x=d/M,v=x<.16?x/.16:x>.84?Math.max(.01,(1-x)/.16):1;_.scale.set(1,v,1)})}else if(n===3){const _=i.clone().addScaledVector(a,7),g=rg(),d=new Ft;d.position.copy(_);const M=new I(new Me(11.6,11.6),g);M.rotation.x=-Math.PI/2,M.position.y=.09,d.add(M);const x=[];for(let v=0;v<4;v++){const S=v/4*Math.PI*2+Math.PI/4,y=hg(1.45);y.position.set(Math.cos(S)*4.2,-2.5,Math.sin(S)*4.2),y.lookAt(0,2.2,0),d.add(y),x.push({mesh:y,a:S})}h(d,2.2,(v,S,y)=>{g.uniforms.uTime.value=S;const R=S/y;g.uniforms.uOpacity.value=R>.78?Math.max(0,(1-R)/.22):1;const N=R<.25?R/.25:R>.78?Math.max(0,(1-R)/.22):1,b=R>.28?Math.min(1,(R-.28)/.35):0;for(const w of x){const F=4.2-b*1.65;w.mesh.position.set(Math.cos(w.a)*F,-2.2+N*2.35,Math.sin(w.a)*F)}})}else{const _=i.clone().addScaledVector(a,6.2);f(_,"tho",10.5,2.8);const g=new Ft;g.position.copy(_),g.rotation.y=r;const d=ug(1.85);d.position.set(0,1.5,-5.8),d.rotation.x=-.35,g.add(d);const M=new Ft;for(let x=0;x<6;x++){const v=x/6*Math.PI*2,S=new I(new Me(2.6,10.5),new ue({map:o.earthFissureTex,transparent:!0,blending:me,depthWrite:!1}));S.rotation.x=-Math.PI/2,S.rotation.z=-v,S.position.set(Math.sin(v)*5,.11,Math.cos(v)*5),M.add(S);const y=new I(new ai(.95,1),x%2===0?u:p);y.scale.set(1,2.5,.9),y.position.set(Math.sin(v)*7.2,1.6,Math.cos(v)*7.2),y.rotation.z=-Math.sin(v)*.35,y.rotation.x=Math.cos(v)*.35,M.add(y)}M.scale.setScalar(.01),g.add(M),h(g,2.8,(x,v,S)=>{const y=Math.min(1,v/.56),R=y*y*y;if(d.rotation.x=-.35+R*1.85,v>=.5){const N=Math.min(1,(v-.5)/.25);M.scale.setScalar(N)}v>S-.45&&g.scale.setScalar(Math.max(.01,(S-v)/.45))})}}}export{fn as $,me as A,Te as B,bg as C,Tg as D,ee as E,Yt as F,Ft as G,xs as H,gg as I,ce as J,fg as K,_h as L,I as M,Yn as N,Ul as O,rn as P,dg as Q,yg as R,tn as S,Sg as T,su as U,Y as V,di as W,ye as X,Ot as Y,ai as Z,Gt as _,Ut as a,pn as a0,Nn as a1,fe as a2,_r as a3,vr as a4,Fg as a5,Mg as a6,vu as a7,pg as a8,Ve as a9,zg as aA,Eg as aB,de as aa,mg as ab,jm as ac,Qm as ad,gn as ae,Dl as af,ie as ag,Zc as ah,tg as ai,Pg as aj,Lg as ak,qm as al,Ng as am,Re as an,xg as ao,Og as ap,vg as aq,Ug as ar,yl as as,$l as at,Rg as au,Ig as av,_g as aw,Bg as ax,kg as ay,pi as az,E as b,ue as c,ae as d,ge as e,vh as f,xh as g,Mh as h,Sh as i,wh as j,yh as k,Dg as l,hu as m,Cg as n,Cc as o,Ag as p,wg as q,ve as r,Aa as s,Xm as t,Me as u,Ue as v,Pe as w,cn as x,gu as y,wl as z};
