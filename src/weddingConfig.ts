export type WeddingTheme = 'romantic' | 'traditional' | 'minimal' | 'luxury';

export interface Milestone {
  id: string;
  time: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageShape?: 'arch' | 'rounded' | 'rectangle';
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
}

export interface GalleryPhoto {
  id: string;
  url: string;
  title: string;
  aspect: 'portrait' | 'landscape' | 'square' | 'arch';
  caption?: string;
  quote?: string;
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
    thanksImage: string;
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
  day: 1,           // Ngày dương lịch (ví dụ: 1)
  month: 12,        // Tháng dương lịch (ví dụ: 12)
  year: 2026,       // Năm dương lịch (ví dụ: 2026)
  time: '18:00',    // Giờ bắt đầu tiệc (ví dụ: '18:00')
  lunarDate: 'Nhằm ngày 23 tháng 10 năm Bính Ngọ', // Ngày âm lịch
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
  theme: 'minimal', // Botanical Sage · Tối Giản Hiện Đại (Xanh Sage & Trắng Ngà)
  meta: {
    title: '💍 Thiệp Cưới · Trung Thuộc & Hồng Thịnh',
    description: 'Trân trọng kính mời quý khách đến chung vui cùng gia đình chúng tôi trong ngày trọng đại của Trung Thuộc & Hồng Thịnh.',
  },
  couple: {
    groom: {
      name: 'Trung Thuộc',
      fullName: 'Nguyễn Trung Thuộc',
      roleTitle: 'GROOM · CHÚ RỂ',
      familyOrder: 'Trưởng nam',
      parents: {
        father: 'Nguyễn Văn A',
        mother: 'Lê Thị B',
      },
      quote: 'Chúng ta tìm thấy nhau không phải để lấp đầy những khoảng trống mà là cùng nhau sẻ chia mọi khoảnh khắc diệu kỳ.',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    },
    bride: {
      name: 'Hồng Thịnh',
      fullName: 'Hoàng Hồng Thịnh',
      roleTitle: 'BRIDE · CÔ DÂU',
      familyOrder: 'Trưởng nữ',
      parents: {
        father: 'Hoàng Văn C',
        mother: 'Phạm Thị D',
      },
      quote: 'Có anh bên cạnh, mỗi hành trình đều trở nên ấm áp và bình yên hơn bao giờ hết.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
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
    ceremonyType: 'LỄ THÀNH HÔN',
    preface: 'Trân trọng kính mời quý khách tới tham dự ngày vui của hai gia đình chúng tôi. Tình yêu bắt đầu từ một ánh nhìn đầu tiên, lớn lên qua từng ngày sẻ chia, đơm hoa và kết trái trong lời thề nguyền bền chặt.',
    invitationSubtext: 'Tới dự hôn lễ và chung vui cùng đôi uyên ương trong ngày hạnh phúc viên mãn',
    heroImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    thanksImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80',
  },
  audio: {
    title: 'Until I Found You (Acoustic Piano)',
    artist: 'Wedding Melodies',
    src: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-piano-112199.mp3',
  },
  events: [
    // {
    //   id: 'vu-quy',
    //   type: 'NHÀ GÁI',
    //   name: 'Lễ Vu Quy',
    //   time: '09:00',
    //   solarDate: '24.10.2025',
    //   lunarDate: 'Nhằm ngày 04/09 năm Ất Tỵ',
    //   venue: 'Tư Gia Nhà Gái',
    //   address: 'Số 12 Phường Đầm Trĩ, Tây Hồ, Hà Nội',
    //   mapEmbedUrl: 'https://maps.google.com/maps?q=T%C3%A2y+H%E1%BB%93,+H%C3%A0+N%E1%BB%99i&t=&z=15&ie=UTF8&iwloc=&output=embed',
    //   googleMapsUrl: 'https://maps.google.com/?q=T%C3%A2y+H%E1%BB%93,+H%C3%A0+N%E1%BB%99i',
    //   calendarTitle: 'Lễ Vu Quy - Trung Thuộc & Hồng Thịnh',
    //   dressCode: 'Trang phục lịch sự: Trắng, Kem, Pastel',
    //   iconType: 'vu-quy',
    // },
    {
      id: 'tiec-cuoi',
      type: 'TIỆC CƯỚI',
      name: 'Tiệc Cưới',
      time: _t,
      solarDate: _weddingSolarCompact,
      lunarDate: WEDDING_DATE_CONFIG.lunarDate,
      venue: 'Tư Gia Nhà Trai',
      address: 'Xã Tân Hưng, Tỉnh Cà Mau',
      mapEmbedUrl: 'https://maps.google.com/maps?q=8.96994,105.089221&t=&z=16&ie=UTF8&iwloc=&output=embed',
      googleMapsUrl: "https://www.google.com/maps/place/8%C2%B058'11.8%22N+105%C2%B005'21.2%22E/@8.96994,105.089221,17z/data=!3m1!4b1!4m4!3m3!8m2!3d8.96994!4d105.089221?entry=ttu&g_ep=EgoyMDI2MTEwMS4wIKXMDSoASAFQAw%3D%3D",
      calendarTitle: 'Tiệc Cưới - Trung Thuộc & Hồng Thịnh',
      dressCode: 'Formal / Áo Dài / Trang phục lịch sự',
      iconType: 'tiec-cuoi',
    },
  ],
  loveStory: [
    {
      id: 'first-meet',
      time: 'THÁNG 04, 2020',
      title: 'Lần đầu gặp gỡ ngẫu nhiên',
      subtitle: 'The First Spark',
      description: 'Tại quán cà phê nhỏ ven hồ Tây trong một chiều mưa Hà Nội, một cuốn sách vô tình đánh rơi đã mở ra cả một câu chuyện trò không dứt giữa hai người xa lạ.',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
      imageShape: 'rectangle',
    },
    {
      id: 'confession',
      time: 'THÁNG 12, 2022',
      title: 'Lời tỏ tình dưới tán thông',
      subtitle: 'The Confession',
      description: 'Chuyến đi Đà Lạt đầu tiên trong sớm mai sương mờ. Lời tỏ tình mộc mạc được trao đi giữa muôn vàn tiếng thông reo bạt ngàn của cao nguyên.',
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
      imageShape: 'rectangle',
    },
    {
      id: 'proposal',
      time: 'THÁNG 11, 2024',
      title: "Khoảnh khắc 'Em đồng ý'",
      subtitle: 'The Proposal',
      description: 'Bên bờ biển Phú Quốc lúc hoàng hôn buông nhuộm hồng chân mây, chiếc nhẫn được trao trong niềm xúc động vỡ oà của cả hai trái tim.',
      image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80',
      imageShape: 'arch',
    },
    {
      id: 'forever-home',
      time: 'THÁNG 10, 2025',
      title: 'Về Chung Một Mái Nhà',
      subtitle: 'Forever Begins',
      description: 'Khép lại những năm tháng hẹn hò ngọt ngào để cùng nhau viết tiếp một hành trình dài lâu, trọn vẹn và sắt son.',
      image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
      imageShape: 'rounded',
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
      title: 'Hanoi Heritage · Autumn 2025',
      aspect: 'arch',
      caption: 'Khoảnh khắc trao lời hẹn ước dưới mái vòm cổ kính Hà Nội.',
    },
    {
      id: 'gal-2',
      url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80',
      title: 'Chiếc Nhẫn Hẹn Ước',
      aspect: 'square',
      caption: 'Kỷ vật minh chứng cho lời hứa trọn đời bên nhau.',
    },
    {
      id: 'gal-3',
      url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=800&q=80',
      title: 'Hoa Cưới Tinh Khôi',
      aspect: 'square',
      quote: 'Từng chi tiết nhỏ gắn kết một tình yêu vẹn tròn.',
    },
    {
      id: 'gal-4',
      url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
      title: 'Nụ Cười Hạnh Phúc',
      aspect: 'portrait',
      caption: 'Nụ cười rạng ngời trong ngày trọng đại nhất đời mình.',
    },
    {
      id: 'gal-5',
      url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
      title: 'Bước Cùng Nhau',
      aspect: 'portrait',
      caption: 'Nắm tay nhau đi qua ngàn giông bão, hướng về bình yên.',
    },
    {
      id: 'gal-6',
      url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
      title: 'Hoàng Hôn Tình Yêu',
      aspect: 'landscape',
      caption: 'Nguyện cùng người ngắm vạn ánh tà dương.',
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
    },
  ],
  rsvpConfig: {
    deadline: '2027-11-20',
    googleSheetScriptUrl: 'https://script.google.com/macros/s/AKfycbwFFUfgAhiS9aLj2qTza3Dbs2EKrEvolH-vyO8bnd1PeVfjtN-oLwYSJ5rc25ItG-7b/exec',
    defaultGuestName: 'Quý khách và Gia đình',
  },
};

export default weddingConfig;





