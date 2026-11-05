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
  watercolorBg: string;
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
    watercolorBg: `
      radial-gradient(at 15% 15%, rgba(232, 197, 200, 0.45) 0px, transparent 55%),
      radial-gradient(at 85% 18%, rgba(212, 175, 55, 0.16) 0px, transparent 50%),
      radial-gradient(at 50% 60%, rgba(250, 246, 238, 0.85) 0px, transparent 65%),
      radial-gradient(at 80% 85%, rgba(232, 197, 200, 0.38) 0px, transparent 55%),
      radial-gradient(at 10% 90%, rgba(212, 175, 55, 0.14) 0px, transparent 50%)
    `,
  },
  traditional: {
    id: 'traditional',
    label: 'Crimson Heritage',
    subLabel: 'Đỏ Rượu Vang & Vàng Kim',
    badge: 'Truyền thống Á Đông',
    bg: '#FDF7F4',
    bgLight: '#F7EBE6',
    textPrimary: '#2B1316',
    textSecondary: '#663238',
    textMuted: '#8E5A60',
    accentGold: '#D99B26',
    accentRose: '#C93B47',
    cardBg: '#FAECE7',
    cardBorder: 'rgba(217, 155, 38, 0.45)',
    waxPrimary: '#8B1420',
    waxSecondary: '#AD1B29',
    buttonBg: '#7A131C',
    buttonText: '#FFF7EB',
    buttonHover: '#610F17',
    navBg: 'rgba(253, 247, 244, 0.92)',
    isDark: false,
    watercolorBg: `
      radial-gradient(at 12% 12%, rgba(201, 59, 71, 0.18) 0px, transparent 55%),
      radial-gradient(at 88% 15%, rgba(217, 155, 38, 0.22) 0px, transparent 50%),
      radial-gradient(at 50% 50%, rgba(253, 247, 244, 0.75) 0px, transparent 60%),
      radial-gradient(at 82% 85%, rgba(201, 59, 71, 0.15) 0px, transparent 55%),
      radial-gradient(at 15% 90%, rgba(217, 155, 38, 0.18) 0px, transparent 48%)
    `,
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
    watercolorBg: `
      radial-gradient(at 15% 10%, rgba(200, 214, 199, 0.45) 0px, transparent 55%),
      radial-gradient(at 85% 22%, rgba(125, 150, 130, 0.25) 0px, transparent 50%),
      radial-gradient(at 50% 65%, rgba(240, 244, 239, 0.8) 0px, transparent 65%),
      radial-gradient(at 18% 85%, rgba(125, 150, 130, 0.22) 0px, transparent 50%),
      radial-gradient(at 82% 90%, rgba(200, 214, 199, 0.35) 0px, transparent 48%)
    `,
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
    watercolorBg: `
      radial-gradient(at 18% 12%, rgba(47, 67, 98, 0.7) 0px, transparent 60%),
      radial-gradient(at 85% 18%, rgba(229, 192, 123, 0.24) 0px, transparent 50%),
      radial-gradient(at 50% 52%, rgba(20, 30, 51, 0.6) 0px, transparent 65%),
      radial-gradient(at 82% 82%, rgba(47, 67, 98, 0.55) 0px, transparent 55%),
      radial-gradient(at 15% 88%, rgba(229, 192, 123, 0.16) 0px, transparent 48%)
    `,
  },
};
