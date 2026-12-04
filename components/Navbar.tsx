'use client';

import React from 'react';
import {motion, useScroll} from 'motion/react';
import {ThemeColors} from '@/lib/themes';
import {WeddingConfig} from '@/src/weddingConfig';
import {Mail, Palette, Share2, Gift, Maximize2} from 'lucide-react';

interface NavbarProps {
  config: WeddingConfig;
  theme: ThemeColors;
  isPlaying: boolean;
  onToggleMusic: () => void;
  onOpenCover: () => void;
  onOpenShareModal: () => void;
  onOpenThemeModal: () => void;
  onOpenGiftModal?: () => void;
  isImmersive: boolean;
  onToggleImmersive: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  config,
  theme,
  onOpenCover,
  onOpenShareModal,
  onOpenThemeModal,
  onOpenGiftModal,
  isImmersive,
  onToggleImmersive,
}) => {
  const {scrollYProgress} = useScroll();
  const goldTextClass = theme.isGoldFoil
    ? theme.isDark
      ? 'gold-foil-text-dark'
      : 'gold-foil-text'
    : '';

  const handleScrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  return (
    <header
      aria-hidden={isImmersive}
      className={`fixed top-0 left-0 right-0 z-40 sm:backdrop-blur-md border-b transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isImmersive ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
      style={{
        backgroundColor: theme.navBg.replace('0.92', '0.97'),
        borderColor: `${theme.accentGold}30`,
      }}
    >
      <div className="max-w-[500px] mx-auto px-4 h-14 flex items-center justify-between">
        {/* Re-open Cover Gate Button */}
        <motion.button
          whileHover={{scale: 1.05}}
          whileTap={{scale: 0.95}}
          onClick={onOpenCover}
          className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex items-center gap-1.5 text-xs font-serif cursor-pointer"
          style={{color: theme.textSecondary}}
          title="Xem lại bì thư mở thiệp"
        >
          <Mail className="w-4 h-4" style={{color: theme.accentGold}} />
          <span className="hidden xs:inline">Bì Thư</span>
        </motion.button>

        {/* Monogram Brand in Center with Shimmer and Scroll to Top */}
        <motion.div
          whileTap={{scale: 0.97}}
          onClick={handleScrollToTop}
          className="flex flex-col items-center justify-center cursor-pointer select-none group"
        >
          <div className="relative overflow-hidden px-2 py-0.5 rounded">
            <span
              className="font-serif text-lg font-bold tracking-wider relative z-10"
              style={{color: theme.textPrimary}}
            >
              {config.couple.monogram}
            </span>
            {/* Subtle Metallic Sweep */}
            <div className="absolute inset-0 animate-shimmer opacity-25 pointer-events-none" />
          </div>
          <span
            className={`text-[9px] font-sans font-semibold tracking-[0.2em] uppercase opacity-95 ${goldTextClass}`}
            style={{color: theme.accentGold}}
          >
            {config.couple.monogramFull || 'FOREVER & ALWAYS'}
          </span>
        </motion.div>

        {/* Right Actions: Theme, Share & Immersive Fullscreen */}
        <div className="flex items-center gap-0.5 sm:gap-1">
          <motion.button
            whileHover={{scale: 1.08}}
            whileTap={{scale: 0.92}}
            onClick={onOpenThemeModal}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer relative"
            style={{color: theme.accentGold}}
            title="Đổi phong cách giao diện (4 Themes)"
          >
            <Palette className="w-4 h-4" />
          </motion.button>

          <motion.button
            whileHover={{scale: 1.08}}
            whileTap={{scale: 0.92}}
            onClick={onOpenShareModal}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
            style={{color: theme.accentGold}}
            title="Tạo link mời riêng cho khách"
          >
            <Share2 className="w-4 h-4" />
          </motion.button>

          {config.giftBox && onOpenGiftModal && (
            <motion.button
              whileHover={{scale: 1.08}}
              whileTap={{scale: 0.92}}
              onClick={onOpenGiftModal}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              style={{color: theme.accentGold}}
              title="Hộp quà mừng cưới"
              aria-label="Mở hộp quà mừng cưới"
            >
              <Gift className="w-4 h-4" />
            </motion.button>
          )}

          <motion.button
            whileHover={{scale: 1.08}}
            whileTap={{scale: 0.92}}
            onClick={onToggleImmersive}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
            style={{color: theme.accentGold}}
            title="Chế độ ngắm thiệp toàn màn hình (Ẩn thanh điều hướng)"
            aria-label="Bật chế độ ngắm thiệp toàn màn hình"
          >
            <Maximize2 className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Reading Progress Line along bottom border */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left pointer-events-none"
        style={{
          scaleX: scrollYProgress,
          backgroundColor: theme.accentGold,
        }}
      />
    </header>
  );
};

export default Navbar;
