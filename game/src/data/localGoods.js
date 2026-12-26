export const cultures = {
  kim: [
    'Chợ Ngân Lĩnh',
    'Bánh hạt dẻ nướng',
    'Hội Rước Kiếm',
    'Hoàng tinh',
    'Theo đường xoắn phía bắc làng để lên Thất Tháp. Từ cầu treo phía tây có thể sang pháo đài.'
  ],
  moc: [
    'Chợ Tán Xanh',
    'Trà sen và xôi lá',
    'Hội Hoa Nở',
    'Mầm cổ thụ',
    'Qua bậc rễ phía tây chợ, cứ theo cầu dây là đến điện Liên Hoa.'
  ],
  thuy: [
    'Chợ Hải Châu',
    'Canh rong biển ngọc trai',
    'Lễ Triều Dâng',
    'Ngọc triều',
    'Bơi về phía đông qua đường hầm san hô. Đằng sau mái vòm là đền Triều Tịch.'
  ],
  hoa: [
    'Chợ Hồng Liên',
    'Thịt xiên đá nóng',
    'Hội Thắp Lửa',
    'Hồng thạch',
    'Năm bếp lửa nằm rải rác quanh các miệng núi. Hãy tìm người giữ lửa của làng.'
  ],
  tho: [
    'Chợ Địa Đô',
    'Bánh kê mật chà là',
    'Lễ Thắp Tinh Đăng',
    'Địa tinh',
    'Phía đông có bậc xuống mỏ. Từ đó đi về nam, bạn sẽ đến hồ gương.'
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
