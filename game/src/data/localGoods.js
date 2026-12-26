export const cultures = {
  kim: [
    'Chợ Ngân Lĩnh',
    'Bánh hạt dẻ nướng',
    'Hội Rước Kiếm',
    'Hoàng tinh',
    'Theo bậc bay Thiên Sơn lên Thiên Kim Cung, hoặc đón bục nâng ở Bến sườn núi. Cổng Vân Kim mở thẳng sang pháo đài phía tây.'
  ],
  moc: [
    'Chợ Tán Xanh',
    'Trà sen và xôi lá',
    'Hội Hoa Nở',
    'Mầm cổ thụ',
    'Đón giỏ ở Gốc Thần Mộc để lên Chợ Tán Mây. Đi về phía tây qua cầu rễ rồi theo cầu dây là tới điện Liên Hoa.'
  ],
  thuy: [
    'Chợ Hải Châu',
    'Canh rong biển ngọc trai',
    'Lễ Triều Dâng',
    'Ngọc triều',
    'Bơi vào các vòng sáng trong hầm kính để đi theo hải lưu. Từ Bến Nông có bong bóng đưa bạn đến Bến Hải Quỳ.'
  ],
  hoa: [
    'Chợ Hồng Liên',
    'Thịt xiên đá nóng',
    'Hội Thắp Lửa',
    'Hồng thạch',
    'Tàu nhiệt từ Ga Thành Hắc Diệu dừng ở Lò Nham trước khi lên miệng núi. Đổi sang thang nhiệt ở đó để lên Hỏa Thần Điện.'
  ],
  tho: [
    'Chợ Địa Đô',
    'Bánh kê mật chà là',
    'Lễ Thắp Tinh Đăng',
    'Địa tinh',
    'Thang đá ở phía bắc chợ đưa bạn xuống Sân chuyển quặng và Phường chạm ngọc. Từ Ga Địa Tâm có tàu đi Phố Đá và mỏ kim cương.'
  ]
};
export const counters = ['Thực phẩm', 'Trang sức', 'Vũ khí', 'Giáp trụ', 'Dược liệu', 'Sản vật'];
export const crafts = Object.entries(cultures).flatMap(([realm, [, , , stone]]) =>
  ['Nhẫn', 'Đoản đao', 'Hộ giáp', stone].map((label, i) => ({
    id: realm + ['Ring', 'Blade', 'Mail', 'Gem'][i],
    name: i === 3 ? label : label + ' ' + stone,
    cat: [1, 2, 3, 5][i],
    realm,
    icon: ['💍', '🗡️', '🛡️', '💎'][i],
    buy: [84, 120, 135, 67][i],
    sell: [68, 91, 107, 50][i]
  }))
);
