export interface WeddingSticker {
  id: string;
  src: string;
  label: string;
}

export const WEDDING_STICKERS: WeddingSticker[] = [
  {
    id: 'heart-hands',
    src: '/images/stickers/sticker-01-heart-hands.png',
    label: 'Thả tim đôi',
  },
  {
    id: 'cheek-kiss',
    src: '/images/stickers/sticker-02-cheek-kiss.png',
    label: 'Hôn má ngọt ngào',
  },
  {
    id: 'ring-show',
    src: '/images/stickers/sticker-03-ring-show.png',
    label: 'Khoe nhẫn cưới',
  },
  {
    id: 'bouquet-hug',
    src: '/images/stickers/sticker-04-bouquet-hug.png',
    label: 'Ôm hoa hạnh phúc',
  },
  {
    id: 'wedding-dance',
    src: '/images/stickers/sticker-05-wedding-dance.png',
    label: 'Khiêu vũ tình yêu',
  },
  {
    id: 'groom-carry',
    src: '/images/stickers/sticker-06-groom-carry.png',
    label: 'Rước nàng về dinh',
  },
  {
    id: 'aodai-thankyou',
    src: '/images/stickers/sticker-09-aodai-thankyou.png',
    label: 'Cảm tạ quý khách',
  },
  {
    id: 'aodai-cheers',
    src: '/images/stickers/sticker-10-aodai-cheers.png',
    label: 'Nâng ly chúc mừng',
  },
  {
    id: 'aodai-celebrate',
    src: '/images/stickers/sticker-12-aodai-celebrate.png',
    label: 'Chung vui rạng rỡ',
  },
  {
    id: 'wedding-cake',
    src: '/images/stickers/sticker-16-wedding-cake.png',
    label: 'Bánh kem hạnh phúc',
  },
  {
    id: 'milk-tea',
    src: '/images/stickers/sticker-19-milk-tea-date.png',
    label: 'Ngọt ngào bên nhau',
  },
  {
    id: 'scooter-ride',
    src: '/images/stickers/sticker-24-scooter-ride.png',
    label: 'Đèo nhau đi khắp thế gian',
  },
];

export function getStickerById(id?: string, fallbackIndex = 0): WeddingSticker {
  if (id) {
    const match = WEDDING_STICKERS.find((s) => s.id === id);
    if (match) return match;
  }
  const safeIndex = Math.abs(fallbackIndex) % WEDDING_STICKERS.length;
  return WEDDING_STICKERS[safeIndex];
}
