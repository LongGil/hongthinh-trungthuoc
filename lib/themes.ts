import {WeddingTheme} from '@/src/weddingConfig';

export interface ThemeColors {
  id: WeddingTheme;
  label: string;
  subLabel: string;
  badge: string;
  bg: string;
  bgLight: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accentGold: string;
  accentRose: string;
  cardBg: string;
  cardBorder: string;
  waxPrimary: string;
  waxSecondary: string;
  buttonBg: string;
  buttonText: string;
  buttonHover: string;
  navBg: string;
  isDark?: boolean;
  isGoldFoil?: boolean;
  watercolorBg: string;
  botanicalMotif: string;
  loveStoryDecoration: string;
}

export const THEMES: Record<WeddingTheme, ThemeColors> = {
  romantic: {
    id: 'romantic',
    label: 'Atelier Romance',
    subLabel: 'Hồng Đất & Kem Sữa',
    badge: 'Lãng mạn',
    bg: '#FFFDF9',
    bgLight: '#FAF6EF',
    textPrimary: '#4A3B3E',
    textSecondary: '#72585A',
    textMuted: '#948083',
    accentGold: '#D4AF37',
    accentRose: '#E8C5C8',
    cardBg: '#FAF6EE',
    cardBorder: 'rgba(212, 175, 55, 0.4)',
    waxPrimary: '#731C28',
    waxSecondary: '#9A2536',
    buttonBg: '#4A3B3E',
    buttonText: '#FFFDF9',
    buttonHover: '#382B2D',
    navBg: 'rgba(255, 253, 249, 0.92)',
    isDark: false,
    isGoldFoil: true,
    watercolorBg: `
      radial-gradient(ellipse 90% 55% at 30% 92%, rgba(240, 212, 215, 0.8) 0%, rgba(234, 198, 202, 0.5) 45%, rgba(248, 235, 236, 0.25) 70%, transparent 100%),
      radial-gradient(ellipse 70% 45% at 80% 95%, rgba(244, 222, 224, 0.65) 0%, rgba(238, 206, 210, 0.35) 50%, transparent 85%),
      radial-gradient(ellipse 80% 35% at 50% 75%, rgba(247, 232, 234, 0.55) 0%, transparent 70%),
      radial-gradient(circle at 12% 55%, rgba(212, 175, 55, 0.1) 0%, transparent 45%),
      radial-gradient(circle at 88% 12%, rgba(232, 197, 200, 0.28) 0%, transparent 50%),
      radial-gradient(circle at 15% 15%, rgba(212, 175, 55, 0.12) 0%, transparent 45%)
    `,
    botanicalMotif: '/decorations/botanicals/romantic.png',
    loveStoryDecoration: '/assets/aistudio/decorations/romantic/romanticLoveStory.png',
  },
  traditional: {
    id: 'traditional',
    label: 'Crimson Heritage',
    subLabel: 'Đỏ Nhung Hỷ Sự & Vàng Hoàng Kim',
    badge: 'Truyền thống Á Đông',
    bg: '#FCF6F3',
    bgLight: '#F8ECE8',
    textPrimary: '#4E141B',
    textSecondary: '#75353C',
    textMuted: '#966066',
    accentGold: '#C6922C',
    accentRose: '#B83B48',
    cardBg: '#FAF0EC',
    cardBorder: 'rgba(198, 146, 44, 0.42)',
    waxPrimary: '#7D1520',
    waxSecondary: '#9E212E',
    buttonBg: '#7A1621',
    buttonText: '#FDF3DC',
    buttonHover: '#631019',
    navBg: 'rgba(252, 246, 243, 0.92)',
    isDark: false,
    isGoldFoil: true,
    watercolorBg: `
      radial-gradient(ellipse 88% 55% at 22% 92%, rgba(176, 48, 60, 0.22) 0%, rgba(205, 102, 112, 0.12) 48%, transparent 100%),
      radial-gradient(ellipse 75% 48% at 82% 94%, rgba(202, 152, 52, 0.18) 0%, rgba(176, 48, 60, 0.08) 55%, transparent 85%),
      radial-gradient(ellipse 80% 38% at 50% 78%, rgba(232, 182, 186, 0.26) 0%, transparent 72%),
      radial-gradient(circle at 88% 12%, rgba(176, 48, 60, 0.15) 0%, transparent 50%),
      radial-gradient(circle at 14% 16%, rgba(202, 152, 52, 0.15) 0%, transparent 48%)
    `,
    botanicalMotif: '/decorations/botanicals/traditional.png',
    loveStoryDecoration: '/assets/aistudio/decorations/traditional/traditionalLoveStory.png',
  },
  minimal: {
    id: 'minimal',
    label: 'Botanical Sage',
    subLabel: 'Xanh Sage & Trắng Ngà',
    badge: 'Tối giản hiện đại',
    bg: '#F9FAF7',
    bgLight: '#EEF2EC',
    textPrimary: '#242F26',
    textSecondary: '#506354',
    textMuted: '#778A7A',
    accentGold: '#7D9682',
    accentRose: '#C8D6C7',
    cardBg: '#F0F4EF',
    cardBorder: 'rgba(125, 150, 130, 0.4)',
    waxPrimary: '#374B3C',
    waxSecondary: '#4A6451',
    buttonBg: '#314134',
    buttonText: '#F9FAF7',
    buttonHover: '#253227',
    navBg: 'rgba(249, 250, 247, 0.92)',
    isDark: false,
    isGoldFoil: false,
    watercolorBg: `
      radial-gradient(ellipse 88% 55% at 28% 92%, rgba(220, 232, 218, 0.8) 0%, rgba(200, 216, 198, 0.5) 45%, rgba(238, 245, 237, 0.25) 70%, transparent 100%),
      radial-gradient(ellipse 72% 45% at 82% 95%, rgba(208, 222, 206, 0.65) 0%, rgba(125, 150, 130, 0.18) 50%, transparent 85%),
      radial-gradient(ellipse 80% 35% at 50% 75%, rgba(232, 240, 230, 0.6) 0%, transparent 70%),
      radial-gradient(circle at 14% 15%, rgba(125, 150, 130, 0.16) 0%, transparent 50%),
      radial-gradient(circle at 50% 50%, rgba(249, 250, 247, 0.75) 0%, transparent 65%)
    `,
    botanicalMotif: '/decorations/botanicals/minimal.png',
    loveStoryDecoration: '/assets/aistudio/decorations/minimal/minimalLoveStory.png',
  },
  luxury: {
    id: 'luxury',
    label: 'Midnight Grandeur',
    subLabel: 'Xanh Đen Navy & Vàng Champagne',
    badge: 'Dạ tiệc quý tộc',
    bg: '#0E1422',
    bgLight: '#151E31',
    textPrimary: '#F2F5FB',
    textSecondary: '#A4B4CC',
    textMuted: '#7486A2',
    accentGold: '#E5C07B',
    accentRose: '#2F4362',
    cardBg: '#141E33',
    cardBorder: 'rgba(229, 192, 123, 0.45)',
    waxPrimary: '#1E2D4A',
    waxSecondary: '#2C3E63',
    buttonBg: '#E5C07B',
    buttonText: '#0E1422',
    buttonHover: '#D4AF37',
    navBg: 'rgba(14, 20, 34, 0.92)',
    isDark: true,
    isGoldFoil: true,
    watercolorBg: `
      radial-gradient(ellipse 90% 60% at 30% 92%, rgba(28, 44, 74, 0.95) 0%, rgba(35, 52, 85, 0.65) 45%, rgba(18, 28, 48, 0.4) 70%, transparent 100%),
      radial-gradient(ellipse 75% 45% at 82% 95%, rgba(229, 192, 123, 0.22) 0%, rgba(229, 192, 123, 0.08) 55%, transparent 85%),
      radial-gradient(ellipse 80% 40% at 50% 75%, rgba(30, 46, 75, 0.65) 0%, transparent 70%),
      radial-gradient(circle at 18% 14%, rgba(47, 67, 98, 0.7) 0%, transparent 60%),
      radial-gradient(circle at 86% 16%, rgba(229, 192, 123, 0.18) 0%, transparent 50%)
    `,
    botanicalMotif: '/decorations/botanicals/luxury.png',
    loveStoryDecoration: '/assets/aistudio/decorations/luxury/luxuryLoveStory.png',
  },
};
