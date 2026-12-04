export type WeddingTheme = 'romantic' | 'traditional' | 'minimal' | 'luxury';

export interface Milestone {
  id: string;
  time: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageShape?: 'arch' | 'rounded' | 'rectangle';
  dioramaSticker?: string;
}

export interface WeddingEvent {
  id: string;
  type: string;
  name: string;
  time: string;
  solarDate: string;
  lunarDate: string;
  venue: string;
  address: string;
  mapEmbedUrl: string;
  googleMapsUrl: string;
  calendarTitle: string;
  dressCode?: string;
  iconType: 'vu-quy' | 'thanh-hon' | 'tiec-cuoi';
}

export interface GuestbookEntry {
  id: string;
  name: string;
  relation: string;
  side: 'groom' | 'bride' | 'both';
  message: string;
  attendance: 'attending' | 'not_attending';
  guestCount: number | string;
  createdAt: string;
  sticker?: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  title: string;
  aspect: 'portrait' | 'landscape' | 'square' | 'arch';
  caption?: string;
  quote?: string;
  objectPosition?: string;
}

export interface WeddingGiftConfig {
  title: string;
  subtitle: string;
  note?: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  qrImage: string;
}

export interface WeddingConfig {
  theme: WeddingTheme;
  meta: {
    title: string;
    description: string;
  };
  couple: {
    groom: {
      name: string;
      fullName: string;
      roleTitle: string;
      familyOrder: string;
      parents: {
        father: string;
        mother: string;
      };
      quote: string;
      avatar: string;
      avatarPosition?: string;
      avatarScale?: number;
      avatarOrigin?: string;
    };
    bride: {
      name: string;
      fullName: string;
      roleTitle: string;
      familyOrder: string;
      parents: {
        father: string;
        mother: string;
      };
      quote: string;
      avatar: string;
      avatarPosition?: string;
      avatarScale?: number;
      avatarOrigin?: string;
    };
    monogram: string;
    monogramFull: string;
    waxSeal?: {
      textTop: string;
      textBottom: string;
    };
    coverDateFormatted: string;
    coverDateTag: string;
    weddingDateSolar: string;
    weddingDateLunar: string;
    weddingDateTimestamp: string;
    locationShort: string;
    ceremonyType?: string; // Tên nghi lễ trên banner chính: 'LỄ THÀNH HÔN', 'LỄ VU QUY', 'LỄ TÂN HÔN', 'TIỆC BÁO HỶ'
    preface?: string; // Lời ngỏ mở đầu trong phần Giới thiệu hai bên gia đình
    invitationSubtext?: string; // Câu văn kính mời trên thiệp bì thư
    heroImage: string;
    heroImagePosition?: string;
    thanksImage: string;
    thanksImagePosition?: string;
  };
  audio: {
    title: string;
    artist: string;
    src: string;
  };
  events: WeddingEvent[];
  loveStory: Milestone[];
  gallery: GalleryPhoto[];
  initialGuestbook: GuestbookEntry[];
  rsvpConfig: {
    deadline: string;
    defaultGuestName: string;
    googleSheetScriptUrl?: string;
  };
  giftBox?: WeddingGiftConfig;
}

/**
 * =========================================================================
 * 📅 CẤU HÌNH NGÀY CƯỚI - CHỈ CẦN SỬA DUY NHẤT 1 CHỖ TẠI ĐÂY
 * =========================================================================
 * Sau này bạn chỉ cần đổi Ngày / Tháng / Năm / Giờ tại đây:
 * Toàn bộ hệ thống (Đồng hồ đếm ngược, Màn hình bì thư, Trang chính, Lịch trình, Google Calendar)
 * sẽ TỰ ĐỘNG ĐỒNG BỘ 100%, không bao giờ phải sửa nhiều nơi!
 */
export const WEDDING_DATE_CONFIG = {
  day: 31,          // Ngày dương lịch (ví dụ: 1)
  month: 12,        // Tháng dương lịch (ví dụ: 1)
  year: 2026,       // Năm dương lịch (ví dụ: 2027)
  time: '17:00',    // Giờ bắt đầu làm lễ (ví dụ: '09:00')
  lunarDate: 'Nhằm ngày 23 tháng 11 năm Bính Ngọ', // Ngày âm lịch
};

const _d = String(WEDDING_DATE_CONFIG.day).padStart(2, '0');
const _m = String(WEDDING_DATE_CONFIG.month).padStart(2, '0');
const _y = String(WEDDING_DATE_CONFIG.year);
const _t = WEDDING_DATE_CONFIG.time || '18:00';

// Các định dạng chuẩn tự động suy ra từ cấu hình trên:
const _weddingTimestamp = `${_y}-${_m}-${_d}T${_t}:00`;
const _weddingSolarDot = `${_d} . ${_m} . ${_y}`;       // VD: '01 . 12 . 2026'
const _weddingSolarCompact = `${_d}.${_m}.${_y}`;     // VD: '01.12.2026'
const _coverDateFormatted = `${_d} ♦ ${_m} ♦ ${_y}`;   // VD: '01 ♦ 12 ♦ 2026'

export const weddingConfig: WeddingConfig = {
  theme: 'traditional', // Botanical Sage · Tối Giản Hiện Đại (Xanh Sage & Trắng Ngà)
  meta: {
    title: '💍 Thiệp Cưới · Hồng Thịnh & Trung Thuộc',
    description: 'Trân trọng kính mời quý khách đến chung vui cùng gia đình chúng tôi trong ngày trọng đại của Hồng Thịnh & Trung Thuộc.',
  },
  couple: {
    groom: {
      name: 'Trung Thuộc',
      fullName: 'Nguyễn Trung Thuộc',
      roleTitle: 'GROOM · CHÚ RỂ',
      familyOrder: 'Út nam',
      parents: {
        father: 'Nguyễn Trung Bỉnh',
        mother: 'Quách Thị Út',
      },
      quote: 'Chúng ta tìm thấy nhau không phải để lấp đầy những khoảng trống mà là cùng nhau sẻ chia mọi khoảnh khắc diệu kỳ.',
      avatar: '/images/wedding/groom.webp',
      avatarPosition: '50% 20%',
      avatarScale: 2.2,
      avatarOrigin: '50% 26%',
    },
    bride: {
      name: 'Hồng Thịnh',
      fullName: 'Hoàng Hồng Thịnh',
      roleTitle: 'BRIDE · CÔ DÂU',
      familyOrder: 'Trưởng nữ',
      parents: {
        father: 'Hoàng Nam',
        mother: 'Nguyễn Hồng Kết',
      },
      quote: 'Có anh bên cạnh, mỗi hành trình đều trở nên ấm áp và bình yên hơn bao giờ hết.',
      avatar: '/images/wedding/bride.webp',
      avatarPosition: '50% 22%',
      avatarScale: 1.55,
      avatarOrigin: '42% 27%',
    },
    monogram: 'T & T',
    monogramFull: 'T&T FOREVER',
    // Con dấu sáp niêm phong 3D (Wax Seal) ở Màn hình Mở Thiệp
    // Bạn có thể tùy biến chữ dập nổi phía trên và phía dưới tại đây:
    waxSeal: {
      textTop: 'T&T', // Chữ dập nổi phía trên (chữ lồng tên cô dâu chú rể)
      textBottom: 'FOREVER', // Chữ dập nổi phía dưới (FOREVER, ALWAYS, ngày cưới...)
    },
    coverDateFormatted: _coverDateFormatted,
    coverDateTag: 'SAVE OUR DATE',
    weddingDateSolar: _weddingSolarDot,
    weddingDateLunar: WEDDING_DATE_CONFIG.lunarDate,
    weddingDateTimestamp: _weddingTimestamp,
    locationShort: 'Cà Mau · Việt Nam',
    ceremonyType: 'LỄ VU QUY',
    preface: 'Trân trọng kính mời quý khách tới tham dự ngày vui của hai gia đình chúng tôi. Tình yêu bắt đầu từ một ánh nhìn đầu tiên, lớn lên qua từng ngày sẻ chia, đơm hoa và kết trái trong lời thề nguyền bền chặt.',
    invitationSubtext: 'Tới dự hôn lễ và chung vui cùng đôi uyên ương trong ngày hạnh phúc viên mãn',
    heroImage: '/images/wedding/wedding-05.webp',
    heroImagePosition: '88% 25%',
    thanksImage: '/images/wedding/wedding-12.webp',
    thanksImagePosition: '50% 20%',
  },
  audio: {
    title: "Nothing's Gonna Change My Love For You",
    artist: 'George Benson',
    src: '/audio/nothings-gonna-change-my-love-for-you.mp3',
  },
  events: [
    {
      id: 'tiec-cuoi-nha-gai',
      type: 'NHÀ GÁI',
      name: 'Tiệc Cưới Nhà Gái',
      time: _t,
      solarDate: _weddingSolarCompact,
      lunarDate: WEDDING_DATE_CONFIG.lunarDate,
      venue: 'Tư Gia Nhà Gái',
      address: 'Ấp Khai Hoang, xã Quách Phẩm, Tỉnh Cà Mau',
      mapEmbedUrl: 'https://maps.google.com/maps?q=8.8926635,105.1179252&t=&z=16&ie=UTF8&iwloc=&output=embed',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=8.8926635,105.1179252',
      calendarTitle: 'Tiệc Cưới Nhà Gái - Hồng Thịnh & Trung Thuộc',
      // dressCode: 'Áo Dài / Trang phục lịch sự',
      iconType: 'tiec-cuoi',
    },
    {
      id: 'vu-quy',
      type: 'NHÀ GÁI',
      name: 'Lễ Vu Quy',
      time: '07:00',
      solarDate: '01.01.2027',
      lunarDate: 'Nhằm ngày 24 tháng 11 năm Bính Ngọ',
      venue: 'Tư Gia Nhà Gái',
      address: 'Ấp Khai Hoang, xã Quách Phẩm, Tỉnh Cà Mau',
      mapEmbedUrl: 'https://maps.google.com/maps?q=8.8926635,105.1179252&t=&z=16&ie=UTF8&iwloc=&output=embed',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=8.8926635,105.1179252',
      calendarTitle: 'Lễ Vu Quy - Hồng Thịnh & Trung Thuộc',
      iconType: 'vu-quy',
    },
  ],
  loveStory: [
    {
      id: 'first-meet',
      time: 'THÁNG 03, 2023',
      title: 'Lần đầu gặp gỡ ngày chuyển trọ',
      subtitle: 'The First Spark',
      description: 'Giữa những ngày sinh viên tất bật chuyển phòng trọ, một lần chạm mặt tình cờ cùng lời hỏi han và bàn tay nhiệt tình phụ bê đồ đạc đã mở ra cả một câu chuyện dài giữa hai người xa lạ.',
      image: '/images/chibi/chibi-01-moving-dorm.png',
      imageShape: 'rectangle',
      dioramaSticker: 'scooter-ride',
    },
    // {
    //   id: 'confession',
    //   time: 'THÁNG 12, 2022',
    //   title: 'Lời tỏ tình dưới tán thông',
    //   subtitle: 'The Confession',
    //   description: 'Chuyến đi Đà Lạt đầu tiên trong sớm mai sương mờ. Lời tỏ tình mộc mạc được trao đi giữa muôn vàn tiếng thông reo bạt ngàn của cao nguyên.',
    //   image: '/images/chibi/chibi-02-pine-forest.png',
    //   imageShape: 'rectangle',
    //   dioramaSticker: 'cheek-kiss',
    // },
    {
      id: 'proposal',
      time: 'THÁNG 6, 2026',
      title: "Khoảnh khắc 'Em đồng ý'",
      subtitle: 'The Proposal',
      description: 'Lúc hoàng hôn buông nhuộm hồng chân mây, chiếc nhẫn được trao trong niềm xúc động vỡ oà của cả hai trái tim.',
      image: '/images/chibi/chibi-03-beach-proposal.png',
      imageShape: 'arch',
      dioramaSticker: 'ring-show',
    },
    {
      id: 'forever-home',
      time: 'THÁNG 01, 2027',
      title: 'Về Chung Một Mái Nhà',
      subtitle: 'Forever Begins',
      description: 'Khép lại những năm tháng hẹn hò ngọt ngào để cùng nhau viết tiếp một hành trình dài lâu, trọn vẹn và sắt son.',
      image: '/images/chibi/chibi-06-graduation-day.png',
      imageShape: 'rounded',
      dioramaSticker: 'groom-carry',
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      url: '/images/wedding/wedding-01.webp',
      title: 'Trung Thuộc & Hồng Thịnh · 2026',
      aspect: 'arch',
      caption: 'Khoảnh khắc trao lời hẹn ước bên nhau trọn đời.',
      objectPosition: '50% 22%',
    },
    {
      id: 'gal-7',
      url: '/images/wedding/wedding-02.webp',
      title: 'Sắc Đỏ Hỷ Sự',
      aspect: 'square',
      caption: 'Rạng rỡ bên nhau trong sắc đỏ nồng nàn của ngày chung đôi.',
      objectPosition: '50% 24%',
    },
    {
      id: 'gal-11',
      url: '/images/wedding/wedding-13.webp',
      title: 'Trọn Vẹn Niềm Vui',
      aspect: 'square',
      quote: 'Từng chi tiết nhỏ gắn kết một tình yêu vẹn tròn.',
      caption: 'Hạnh phúc giản đơn là luôn có người thương đồng hành bên cạnh.',
      objectPosition: '50% 18%',
    },
    {
      id: 'gal-2',
      url: '/images/wedding/wedding-09.webp',
      title: 'Chiếc Nhẫn Hẹn Ước',
      aspect: 'portrait',
      caption: 'Kỷ vật minh chứng cho lời hứa trăm năm bên nhau.',
      objectPosition: '50% 18%',
    },
    {
      id: 'gal-5',
      url: '/images/wedding/wedding-08.webp',
      title: 'Khoảnh Khắc Ngọt Ngào',
      aspect: 'portrait',
      caption: 'Nắm tay nhau đi qua ngàn giông bão, hướng về bình yên.',
      objectPosition: '50% 22%',
    },
    {
      id: 'gal-6',
      url: '/images/wedding/wedding-07.webp',
      title: 'Chung Nhịp Yêu Thương',
      aspect: 'landscape',
      caption: 'Nguyện cùng người viết tiếp hành trình hạnh phúc viên mãn.',
      objectPosition: '50% 26%',
    },
    {
      id: 'gal-3',
      url: '/images/wedding/wedding-10.webp',
      title: 'Hoa Cưới Tinh Khôi',
      aspect: 'portrait',
      caption: 'Từng chi tiết nhỏ gắn kết một tình yêu vẹn tròn.',
      objectPosition: '50% 18%',
    },
    {
      id: 'gal-4',
      url: '/images/wedding/wedding-03.webp',
      title: 'Nụ Cười Hạnh Phúc',
      aspect: 'portrait',
      caption: 'Nụ cười rạng ngời trong ngày trọng đại nhất đời mình.',
      objectPosition: '50% 22%',
    },
    {
      id: 'gal-8',
      url: '/images/wedding/wedding-04.webp',
      title: 'Lời Chào Hạnh Phúc',
      aspect: 'portrait',
      caption: 'Hân hoan chào đón gia đình và bạn bè đến chung vui ngày trọng đại.',
      objectPosition: '50% 28%',
    },
    {
      id: 'gal-12',
      url: '/images/wedding/wedding-14.webp',
      title: 'Cùng Nhau Về Nhà',
      aspect: 'portrait',
      caption: 'Tay trong tay mở ra chương mới thật bình yên và ấm áp.',
      objectPosition: '50% 22%',
    },
  ],
  initialGuestbook: [
    {
      id: 'gb-1',
      name: 'Mai Linh & Đức Anh',
      relation: 'Bạn Thân Cô Dâu',
      side: 'bride',
      message: 'Chúc mừng hai bạn thân yêu! Ngắm ảnh cưới mà xúc động quá. Chúc Thuộc và Thịnh một đời bình an, trăm năm hạnh phúc vẹn tròn nhé!',
      attendance: 'attending',
      guestCount: 2,
      createdAt: 'Hôm nay',
      sticker: 'heart-hands',
    },
    {
      id: 'gb-2',
      name: 'Hoàng Quân',
      relation: 'Đồng Nghiệp Chú Rể',
      side: 'groom',
      message: 'Mừng chú rể Thuộc đã rước được cô dâu tuyệt vời nhất về dinh. Hẹn gặp hai bạn ở Cà Mau quẩy hết mình nha!',
      attendance: 'attending',
      guestCount: 1,
      createdAt: 'Hôm qua',
      sticker: 'aodai-cheers',
    },
    {
      id: 'gb-3',
      name: 'Gia Đình Bác Tuấn (Đà Nẵng)',
      relation: 'Họ Hàng Nhà Trai',
      side: 'groom',
      message: 'Bác chúc hai cháu trăm năm đầu bạc răng long, thuận vợ thuận chồng tát biển đông cũng cạn. Hai bác sẽ có mặt sớm chung vui!',
      attendance: 'attending',
      guestCount: 2,
      createdAt: '2 ngày trước',
      sticker: 'aodai-celebrate',
    },
  ],
  rsvpConfig: {
    deadline: '2026-12-25',
    googleSheetScriptUrl: 'https://script.google.com/macros/s/AKfycbwFFUfgAhiS9aLj2qTza3Dbs2EKrEvolH-vyO8bnd1PeVfjtN-oLwYSJ5rc25ItG-7b/exec',
    defaultGuestName: 'Quý khách và Gia đình',
  },
  giftBox: {
    title: 'Hộp Quà Mừng',
    subtitle: 'Gửi trao yêu thương đến đôi uyên ương',
    note: 'Sự hiện diện của quý khách là món quà quý giá nhất. Nếu có tấm lòng gửi gắm từ xa, gia đình xin trân trọng cảm ơn!',
    bankName: 'Vietcombank',
    accountName: 'HOANG HONG THINH',
    accountNumber: '1020422954',
    qrImage: '/images/wedding/gift-qr.jpg',
  },
};

export default weddingConfig;





