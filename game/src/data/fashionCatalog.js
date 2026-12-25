/**
 * 50+ DISTINCT ELEMENTAL FASHION CATALOG + EXCLUSIVE HERO & ROYAL WARDROBES!
 *
 * - Each of the 5 Elements (Kim, Mộc, Thủy, Hỏa, Thổ) has its own unmistakable 3D architectural fashion silhouette,
 *   painted tribal textile motif, headgear & accessory style, AND 10 unique named citizen/adventurer outfits (50 total!)
 * - Plus 5 Exclusive Protagonist Mythic Outfits (Hero-only armor/regalia)
 * - Plus 4 Exclusive Royal Luminaria Light-Tribe Outfits (King, Queen, Arch-Herald, Imperial Guard)
 * - Plus 2 Academy Scholar & Festival Outfits for Thánh Đô districts!
 *
 * Style Codes used by `heroBuilder.js` to alter 3D silhouettes (NOT just color swaps!):
 * - `motif`: 'geometric' (Kim) | 'botanical' (Mộc) | 'wave' (Thủy) | 'flame' (Hỏa) | 'tribal' (Thổ) | 'royal' (Light)
 * - `headgear`: 'none' | 'circlet' | 'stone_crown' | 'leaf_wreath' | 'wide_hat' | 'pearl_tiara' | 'sailor_beret' | 'phoenix_plume' | 'oni_band' | 'turban' | 'desert_hood' | 'sun_crown' | 'scholar_cap'
 * - `silhouette`: 'coat' | 'armor_plate' | 'petal_dress' | 'flowing_robe' | 'haori' | 'nomad_poncho' | 'royal_regalia'
 * - `shoulder`: 'pauldron' | 'vine_mantle' | 'coral_shawl' | 'flame_collar' | 'desert_scarf' | 'royal_cape'
 */

export const ELEMENT_OUTFITS = {
  kim: [
    { id: 'kim_01', name: 'Giáp Thạch Vệ Hoàng Kim', primary: 0xe6b83c, accent: 0x26231e, cape: 0x332d24, trim: 0xf5cf62, hair: '#e5e7eb', eye: '#f5b82e', motif: 'geometric', silhouette: 'armor_plate', shoulder: 'pauldron', headgear: 'stone_crown', isFemale: false },
    { id: 'kim_02', name: 'Lễ Phục Quý Tộc Đỉnh Đá Mẹ', primary: 0xf2e9d8, accent: 0x363129, cape: 0xd9a832, trim: 0xf0c243, hair: '#d4d4d8', eye: '#eab308', motif: 'geometric', silhouette: 'coat', shoulder: 'pauldron', headgear: 'circlet', isFemale: true },
    { id: 'kim_03', name: 'Áo Thợ Rèn Bạch Kim', primary: 0x5c574f, accent: 0x24201b, cape: 0x8f6b24, trim: 0xe6b84c, hair: '#a1a1aa', eye: '#d97706', motif: 'geometric', silhouette: 'armor_plate', shoulder: 'pauldron', headgear: 'none', isFemale: false },
    { id: 'kim_04', name: 'Kiếm Khách Hắc Thạch Viền Vàng', primary: 0x2c2924, accent: 0x171512, cape: 0xc99a2e, trim: 0xf5c542, hair: '#f4f4f5', eye: '#facc15', motif: 'geometric', silhouette: 'coat', shoulder: 'pauldron', headgear: 'circlet', isFemale: false },
    { id: 'kim_05', name: 'Nữ Hiệp Phấn Thạch Hoàng Kim', primary: 0xd9c7a3, accent: 0x473d2c, cape: 0x29251f, trim: 0xf5c542, hair: '#f5e6cc', eye: '#eab308', motif: 'geometric', silhouette: 'petal_dress', shoulder: 'pauldron', headgear: 'stone_crown', isFemale: true },
    { id: 'kim_06', name: 'Thương Nhân Khoáng Thạch', primary: 0x8c7853, accent: 0x2e2820, cape: 0x524634, trim: 0xe6b84c, hair: '#78716c', eye: '#ca8a04', motif: 'geometric', silhouette: 'coat', shoulder: 'desert_scarf', headgear: 'wide_hat', isFemale: false },
    { id: 'kim_07', name: 'Học Giả Khắc Ấn Đá Cổ', primary: 0x454954, accent: 0x1e2026, cape: 0xd4a437, trim: 0xf0c75e, hair: '#cbd5e1', eye: '#fbbf24', motif: 'geometric', silhouette: 'flowing_robe', shoulder: 'pauldron', headgear: 'scholar_cap', isFemale: true },
    { id: 'kim_08', name: 'Vệ Binh Thành Đá Khổng Lồ', primary: 0x998e77, accent: 0x2b2722, cape: 0x7a591c, trim: 0xf5c542, hair: '#e4e4e7', eye: '#d97706', motif: 'geometric', silhouette: 'armor_plate', shoulder: 'pauldron', headgear: 'stone_crown', isFemale: false },
    { id: 'kim_09', name: 'Vũ Nữ Kim Sa Hoàng Đạo', primary: 0xf0cf73, accent: 0x3b2f1d, cape: 0xfaf3e0, trim: 0xdba028, hair: '#fef3c7', eye: '#b45309', motif: 'geometric', silhouette: 'petal_dress', shoulder: 'coral_shawl', headgear: 'circlet', isFemale: true },
    { id: 'kim_10', name: 'Kiến Trúc Sư Pháo Đài Đá', primary: 0x736b5e, accent: 0x302b24, cape: 0xba8b2c, trim: 0xf5cf62, hair: '#9ca3af', eye: '#f59e0b', motif: 'geometric', silhouette: 'coat', shoulder: 'pauldron', headgear: 'none', isFemale: false }
  ],
  moc: [
    { id: 'moc_01', name: 'Váy Lá Thế Giới Thụ', primary: 0x2ecc71, accent: 0x164228, cape: 0x52d681, trim: 0xd9f99d, hair: '#a7f3d0', eye: '#22c55e', motif: 'botanical', silhouette: 'petal_dress', shoulder: 'vine_mantle', headgear: 'leaf_wreath', isFemale: true },
    { id: 'moc_02', name: 'Áo Choàng Dược Sư Thảo Mộc', primary: 0x3d8c52, accent: 0x291e14, cape: 0x6ba84a, trim: 0xe9d382, hair: '#8c5e3c', eye: '#16a34a', motif: 'botanical', silhouette: 'flowing_robe', shoulder: 'vine_mantle', headgear: 'wide_hat', isFemale: true },
    { id: 'moc_03', name: 'Thợ Săn Thảo Nguyên Xanh', primary: 0x2a663b, accent: 0x3b2919, cape: 0x458c4c, trim: 0xb8e079, hair: '#6b4423', eye: '#4ade80', motif: 'botanical', silhouette: 'coat', shoulder: 'vine_mantle', headgear: 'none', isFemale: false },
    { id: 'moc_04', name: 'Tiên Nữ Hoa Sen Ngọc Lục', primary: 0x6ee7b7, accent: 0x14532d, cape: 0xfdf2f8, trim: 0xf5d0fe, hair: '#d1fae5', eye: '#10b981', motif: 'botanical', silhouette: 'petal_dress', shoulder: 'vine_mantle', headgear: 'leaf_wreath', isFemale: true },
    { id: 'moc_05', name: 'Nông Dân Đồng Cỏ Hoa Vàng', primary: 0x6ea84f, accent: 0x4f3620, cape: 0xd9b355, trim: 0xecfccb, hair: '#9e6b43', eye: '#65a30d', motif: 'botanical', silhouette: 'coat', shoulder: 'desert_scarf', headgear: 'wide_hat', isFemale: false },
    { id: 'moc_06', name: 'Nghệ Sĩ Đàn Lá Mùa Xuân', primary: 0x48b874, accent: 0x204d34, cape: 0xa3e635, trim: 0xfef08a, hair: '#bbf7d0', eye: '#22c55e', motif: 'botanical', silhouette: 'flowing_robe', shoulder: 'vine_mantle', headgear: 'leaf_wreath', isFemale: true },
    { id: 'moc_07', name: 'Tu Sĩ Cổ Thụ Ngàn Năm', primary: 0x1e5233, accent: 0x112b1c, cape: 0x2e7d4b, trim: 0xd4af37, hair: '#e5e7eb', eye: '#34d399', motif: 'botanical', silhouette: 'flowing_robe', shoulder: 'vine_mantle', headgear: 'circlet', isFemale: false },
    { id: 'moc_08', name: 'Thương Nhân Hương Hoa Rừng', primary: 0x8abf52, accent: 0x4a331d, cape: 0x3d7a47, trim: 0xfde047, hair: '#7c4d2b', eye: '#84cc16', motif: 'botanical', silhouette: 'coat', shoulder: 'vine_mantle', headgear: 'wide_hat', isFemale: true },
    { id: 'moc_09', name: 'Kỵ Sĩ Tán Cây Vệ Rừng', primary: 0x227846, accent: 0x2e2115, cape: 0x14532d, trim: 0x86efac, hair: '#3f6212', eye: '#4ade80', motif: 'botanical', silhouette: 'armor_plate', shoulder: 'vine_mantle', headgear: 'leaf_wreath', isFemale: false },
    { id: 'moc_10', name: 'Học Sĩ Thực Vật Hoàng Hoa', primary: 0xbef264, accent: 0x254d2b, cape: 0x388547, trim: 0xf5c542, hair: '#854d0e', eye: '#16a34a', motif: 'botanical', silhouette: 'petal_dress', shoulder: 'vine_mantle', headgear: 'scholar_cap', isFemale: true }
  ],
  thuy: [
    { id: 'thuy_01', name: 'Lễ Phục Ngọc Trai Hải Vương', primary: 0x2998ff, accent: 0x0e2a47, cape: 0x7dd3fc, trim: 0xe0f2fe, hair: '#93c5fd', eye: '#0ea5e9', motif: 'wave', silhouette: 'flowing_robe', shoulder: 'coral_shawl', headgear: 'pearl_tiara', isFemale: true },
    { id: 'thuy_02', name: 'Áo Thủy Thủ Đảo Cánh Cổng', primary: 0xf0f9ff, accent: 0x1e3a5f, cape: 0x0284c7, trim: 0xf5c542, hair: '#60a5fa', eye: '#2563eb', motif: 'wave', silhouette: 'coat', shoulder: 'coral_shawl', headgear: 'sailor_beret', isFemale: false },
    { id: 'thuy_03', name: 'Vũ Công San Hô Hồng Ngọc', primary: 0x38bdf8, accent: 0x164e63, cape: 0xf472b6, trim: 0xf8fafc, hair: '#bae6fd', eye: '#06b6d4', motif: 'wave', silhouette: 'petal_dress', shoulder: 'coral_shawl', headgear: 'pearl_tiara', isFemale: true },
    { id: 'thuy_04', name: 'Ngư Dân Sóng Bạc Đại Dương', primary: 0x0e7490, accent: 0x1e293b, cape: 0x67e8f9, trim: 0xe2e8f0, hair: '#475569', eye: '#0284c7', motif: 'wave', silhouette: 'coat', shoulder: 'desert_scarf', headgear: 'sailor_beret', isFemale: false },
    { id: 'thuy_05', name: 'Hải Sĩ Thâm Hải Bích Ngọc', primary: 0x1d4ed8, accent: 0x0f172a, cape: 0x22d3ee, trim: 0xcbd5e1, hair: '#38bdf8', eye: '#67e8f9', motif: 'wave', silhouette: 'armor_plate', shoulder: 'coral_shawl', headgear: 'circlet', isFemale: false },
    { id: 'thuy_06', name: 'Pháp Sư Bọt Biển Pha Lê', primary: 0x7dd3fc, accent: 0x1e3a8a, cape: 0xe0f2fe, trim: 0x38bdf8, hair: '#e0f2fe', eye: '#3b82f6', motif: 'wave', silhouette: 'flowing_robe', shoulder: 'coral_shawl', headgear: 'pearl_tiara', isFemale: true },
    { id: 'thuy_07', name: 'Thuyền Trưởng Hạm Đội Xanh', primary: 0x1e3a5f, accent: 0x0c192b, cape: 0x0369a1, trim: 0xf5c542, hair: '#1e293b', eye: '#38bdf8', motif: 'wave', silhouette: 'coat', shoulder: 'pauldron', headgear: 'sailor_beret', isFemale: false },
    { id: 'thuy_08', name: 'Quý Tộc Hải Lưu Trân Châu', primary: 0x06b6d4, accent: 0x134e4a, cape: 0xf1f5f9, trim: 0xbae6fd, hair: '#a5f3fc', eye: '#0891b2', motif: 'wave', silhouette: 'petal_dress', shoulder: 'coral_shawl', headgear: 'pearl_tiara', isFemale: true },
    { id: 'thuy_09', name: 'Thợ Lặn Trái Thần Kì', primary: 0x2563eb, accent: 0x172554, cape: 0x14b8a6, trim: 0x99f6e4, hair: '#67e8f9', eye: '#2dd4bf', motif: 'wave', silhouette: 'coat', shoulder: 'coral_shawl', headgear: 'none', isFemale: true },
    { id: 'thuy_10', name: 'Học Giả Hải Đồ Thủy Tinh', primary: 0x3b82f6, accent: 0x1e293b, cape: 0xbfdbfe, trim: 0xfde047, hair: '#94a3b8', eye: '#0284c7', motif: 'wave', silhouette: 'flowing_robe', shoulder: 'coral_shawl', headgear: 'scholar_cap', isFemale: false }
  ],
  hoa: [
    { id: 'hoa_01', name: 'Chiến Y Phượng Hoàng Lửa', primary: 0xe83b27, accent: 0x26100e, cape: 0xff7b00, trim: 0xffd166, hair: '#ef4444', eye: '#ff9500', motif: 'flame', silhouette: 'haori', shoulder: 'flame_collar', headgear: 'phoenix_plume', isFemale: false },
    { id: 'hoa_02', name: 'Áo Thợ Rèn Dung Nham Đỏ', primary: 0x7c2d12, accent: 0x1c1210, cape: 0xdc2626, trim: 0xf97316, hair: '#451a03', eye: '#ea580c', motif: 'flame', silhouette: 'armor_plate', shoulder: 'flame_collar', headgear: 'oni_band', isFemale: false },
    { id: 'hoa_03', name: 'Cung Thủ Ngũ Hỏa Sơn', primary: 0xdc2626, accent: 0x2b1111, cape: 0xf59e0b, trim: 0xfef08a, hair: '#b91c1c', eye: '#fbbf24', motif: 'flame', silhouette: 'haori', shoulder: 'flame_collar', headgear: 'phoenix_plume', isFemale: true },
    { id: 'hoa_04', name: 'Vũ Giả Tàn Tro Hoàng Hôn', primary: 0xf97316, accent: 0x3b120e, cape: 0xfef3c7, trim: 0xff4500, hair: '#fb923c', eye: '#ef4444', motif: 'flame', silhouette: 'petal_dress', shoulder: 'flame_collar', headgear: 'phoenix_plume', isFemale: true },
    { id: 'hoa_05', name: 'Thương Gia Hỏa Sơn Bazan', primary: 0x991b1b, accent: 0x241715, cape: 0xd97706, trim: 0xf5c542, hair: '#57534e', eye: '#f97316', motif: 'flame', silhouette: 'coat', shoulder: 'desert_scarf', headgear: 'oni_band', isFemale: false },
    { id: 'hoa_06', name: 'Tế Tư Mặt Trời Rực Cháy', primary: 0xff5722, accent: 0x450a0a, cape: 0xfde047, trim: 0xffffff, hair: '#fca5a5', eye: '#f59e0b', motif: 'flame', silhouette: 'flowing_robe', shoulder: 'flame_collar', headgear: 'sun_crown', isFemale: true },
    { id: 'hoa_07', name: 'Lính Gác Hắc Diện Thạch', primary: 0x291a19, accent: 0x120a0a, cape: 0xe11d48, trim: 0xff6b00, hair: '#1f2937', eye: '#ff3b00', motif: 'flame', silhouette: 'armor_plate', shoulder: 'flame_collar', headgear: 'oni_band', isFemale: false },
    { id: 'hoa_08', name: 'Đầu Bếp Bếp Lửa Cung Đình', primary: 0xfef2f2, accent: 0x991b1b, cape: 0xea580c, trim: 0xfbbf24, hair: '#7f1d1d', eye: '#dc2626', motif: 'flame', silhouette: 'haori', shoulder: 'desert_scarf', headgear: 'oni_band', isFemale: false },
    { id: 'hoa_09', name: 'Kỵ Sĩ Nhật Thực Đỏ Thẫm', primary: 0xb91c1c, accent: 0x1c1917, cape: 0x7f1d1d, trim: 0xf59e0b, hair: '#991b1b', eye: '#fb923c', motif: 'flame', silhouette: 'coat', shoulder: 'pauldron', headgear: 'phoenix_plume', isFemale: false },
    { id: 'hoa_10', name: 'Học Trò Hỏa Viêm Quạt Lửa', primary: 0xfb7185, accent: 0x4c0519, cape: 0xf97316, trim: 0xfde047, hair: '#fda4af', eye: '#f43f5e', motif: 'flame', silhouette: 'petal_dress', shoulder: 'flame_collar', headgear: 'phoenix_plume', isFemale: true }
  ],
  tho: [
    { id: 'tho_01', name: 'Áo Choàng Ốc Đảo Sa Thạch', primary: 0xc68346, accent: 0x3b2313, cape: 0x14b8a6, trim: 0xf0c243, hair: '#452815', eye: '#d97706', motif: 'tribal', silhouette: 'nomad_poncho', shoulder: 'desert_scarf', headgear: 'turban', isFemale: false },
    { id: 'tho_02', name: 'Du Mục Bão Cát Hoàng Kim', primary: 0xd9a866, accent: 0x4f3018, cape: 0x9c5a27, trim: 0x2dd4bf, hair: '#784826', eye: '#b45309', motif: 'tribal', silhouette: 'nomad_poncho', shoulder: 'desert_scarf', headgear: 'desert_hood', isFemale: false },
    { id: 'tho_03', name: 'Vũ Công Ốc Đảo Ngọc Lam', primary: 0x14b8a6, accent: 0x5c3718, cape: 0xf5d08a, trim: 0xf5c542, hair: '#3b2010', eye: '#14b8a6', motif: 'tribal', silhouette: 'petal_dress', shoulder: 'desert_scarf', headgear: 'circlet', isFemale: true },
    { id: 'tho_04', name: 'Thương Đoàn Lạc Đà Phương Nam', primary: 0xa66f35, accent: 0x2e1c0e, cape: 0xe6c796, trim: 0x0d9488, hair: '#29170b', eye: '#ca8a04', motif: 'tribal', silhouette: 'coat', shoulder: 'desert_scarf', headgear: 'turban', isFemale: false },
    { id: 'tho_05', name: 'Người Chăn Cừu Thảo Cát', primary: 0xe6d3b3, accent: 0x6b4423, cape: 0xb87d3e, trim: 0x14b8a6, hair: '#92400e', eye: '#a16207', motif: 'tribal', silhouette: 'nomad_poncho', shoulder: 'desert_scarf', headgear: 'wide_hat', isFemale: true },
    { id: 'tho_06', name: 'Thợ Gốm Đất Nung Sa Mạc', primary: 0xb45309, accent: 0x3b1f0b, cape: 0xd97706, trim: 0xfef3c7, hair: '#523018', eye: '#d97706', motif: 'tribal', silhouette: 'coat', shoulder: 'desert_scarf', headgear: 'none', isFemale: false },
    { id: 'tho_07', name: 'Vệ Sĩ Kim Tự Tháp Đồng Cổ', primary: 0x854d0e, accent: 0x241608, cape: 0x0f766e, trim: 0xf5c542, hair: '#1c1917', eye: '#f59e0b', motif: 'tribal', silhouette: 'armor_plate', shoulder: 'pauldron', headgear: 'turban', isFemale: false },
    { id: 'tho_08', name: 'Chiêm Tinh Sao Sa Mạc', primary: 0x0f766e, accent: 0x3b2412, cape: 0xf0c243, trim: 0xfef08a, hair: '#713f12', eye: '#2dd4bf', motif: 'tribal', silhouette: 'flowing_robe', shoulder: 'desert_scarf', headgear: 'desert_hood', isFemale: true },
    { id: 'tho_09', name: 'Thủ Lĩnh Lữ Hành Cát Vàng', primary: 0xc27834, accent: 0x1f140c, cape: 0x7c2d12, trim: 0xfbbf24, hair: '#27170e', eye: '#ea580c', motif: 'tribal', silhouette: 'nomad_poncho', shoulder: 'pauldron', headgear: 'turban', isFemale: false },
    { id: 'tho_10', name: 'Nữ Chiến Binh Đất Mẹ Ốc Đảo', primary: 0xd99b52, accent: 0x422006, cape: 0x14b8a6, trim: 0xf5c542, hair: '#5c3317', eye: '#f59e0b', motif: 'tribal', silhouette: 'petal_dress', shoulder: 'pauldron', headgear: 'circlet', isFemale: true }
  ]
};

/**
 * EXCLUSIVE MYTHIC PROTAGONIST REGALIA (Distinct Hero-Only Outfits surpassing common tribal styles!)
 */
export const HERO_EXCLUSIVE_OUTFITS = {
  kim: { id: 'hero_kim', name: '★ Chiến Giáp Độc Quyền: Kim Thạch Kiếm Thánh', primary: 0xeee4d0, accent: 0x393039, cape: 0x322633, trim: 0xe8ba70, motif: 'geometric', silhouette: 'royal_regalia', shoulder: 'pauldron', headgear: 'stone_crown' },
  moc: { id: 'hero_moc', name: '★ Thánh Y Độc Quyền: Hiền Giả Thế Giới Thụ', primary: 0x38b987, accent: 0x103934, cape: 0x106457, trim: 0xecfccb, motif: 'botanical', silhouette: 'petal_dress', shoulder: 'vine_mantle', headgear: 'leaf_wreath' },
  thuy: { id: 'hero_thuy', name: '★ Thần Phục Độc Quyền: Hải Vương Leviathan', primary: 0x438fd9, accent: 0x102749, cape: 0x22539a, trim: 0xe0f2fe, motif: 'wave', silhouette: 'flowing_robe', shoulder: 'coral_shawl', headgear: 'pearl_tiara' },
  hoa: { id: 'hero_hoa', name: '★ Chiến Y Độc Quyền: Phượng Hoàng Ngũ Hỏa', primary: 0xe33536, accent: 0x391b2c, cape: 0x9d1537, trim: 0xffd166, motif: 'flame', silhouette: 'haori', shoulder: 'flame_collar', headgear: 'phoenix_plume' },
  tho: { id: 'hero_tho', name: '★ Thần Giáp Độc Quyền: Đất Mẹ Thái Cổ', primary: 0xcf743d, accent: 0x473036, cape: 0x175a59, trim: 0xf4bb72, motif: 'tribal', silhouette: 'nomad_poncho', shoulder: 'pauldron', headgear: 'turban' }
};

/**
 * EXCLUSIVE LUMINARIA ROYALTY & IMPERIAL COURT OUTFITS (King, Queen, Herald, Royal Guard!)
 */
export const ROYAL_OUTFITS = {
  king: { id: 'royal_king', name: '👑 Long Bào Hoàng Kim Quốc Vương Ánh Sáng', primary: 0xfff8e7, accent: 0x8a1424, cape: 0x9e1b2c, trim: 0xf5c542, hair: '#fef08a', eye: '#f5b82e', motif: 'royal', silhouette: 'royal_regalia', shoulder: 'royal_cape', headgear: 'sun_crown', isLightTribe: true, isFemale: false },
  queen: { id: 'royal_queen', name: '👑 Phượng Bào Quang Minh Hoàng Hậu', primary: 0xfffdf5, accent: 0x1e4d7b, cape: 0x2563eb, trim: 0xf5cf62, hair: '#fef9c3', eye: '#38bdf8', motif: 'royal', silhouette: 'petal_dress', shoulder: 'royal_cape', headgear: 'sun_crown', isLightTribe: true, isFemale: true },
  herald: { id: 'royal_herald', name: '✦ Lễ Phục Đại Sứ Quang Minh', primary: 0xfcf4dc, accent: 0xd9a832, cape: 0xf5c542, trim: 0xffe484, hair: '#fff7d6', eye: '#f5b82e', motif: 'royal', silhouette: 'flowing_robe', shoulder: 'royal_cape', headgear: 'circlet', isLightTribe: true, isFemale: false },
  guard: { id: 'royal_guard', name: '🛡 Giáp Cận Vệ Hoàng Cung Luminaria', primary: 0xf0ece1, accent: 0x1e3a5f, cape: 0x1d4ed8, trim: 0xe8b93a, hair: '#e2e8f0', eye: '#eab308', motif: 'royal', silhouette: 'armor_plate', shoulder: 'pauldron', headgear: 'stone_crown', isLightTribe: false, isFemale: false }
};

export const ACADEMY_OUTFITS = [
  { id: 'acad_01', name: 'Đồng Phục Học Viện Nguyên Tố (Nam)', primary: 0x1e3a5f, accent: 0xf8fafc, cape: 0x2563eb, trim: 0xf5c542, hair: '#334155', eye: '#38bdf8', motif: 'royal', silhouette: 'coat', shoulder: 'desert_scarf', headgear: 'scholar_cap', isFemale: false },
  { id: 'acad_02', name: 'Đồng Phục Học Viện Nguyên Tố (Nữ)', primary: 0x254b7a, accent: 0xfffbeb, cape: 0x3b82f6, trim: 0xf5c542, hair: '#92400e', eye: '#f59e0b', motif: 'royal', silhouette: 'petal_dress', shoulder: 'coral_shawl', headgear: 'scholar_cap', isFemale: true }
];

export function getElementOutfit(elementId, index = 0) {
  const list = ELEMENT_OUTFITS[elementId] || ELEMENT_OUTFITS.kim;
  return list[Math.abs(index) % list.length];
}
