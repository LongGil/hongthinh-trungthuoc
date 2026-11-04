'use client';

import React from 'react';
import {ThemeColors} from '@/lib/themes';
import {WeddingConfig} from '@/src/weddingConfig';
import {Mail, Palette, Share2, Volume2, VolumeX} from 'lucide-react';

interface NavbarProps {
  config: WeddingConfig;
  theme: ThemeColors;
  isPlaying: boolean;
  onToggleMusic: () => void;
  onOpenCover: () => void;
  onOpenShareModal: () => void;
  onOpenThemeModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  config,
  theme,
  isPlaying,
  onToggleMusic,
  onOpenCover,
  onOpenShareModal,
  onOpenThemeModal,
}) => {
  return (
    <header
      className="sticky top-0 z-40 w-full backdrop-blur-md transition-colors duration-300 border-b"
      style={{
        backgroundColor: theme.navBg,
        borderColor: `${theme.accentGold}30`,
      }}
    >
      <div className="max-w-[500px] mx-auto px-4 h-14 flex items-center justify-between">
        {/* Re-open Cover Gate Button */}
        <button
          onClick={onOpenCover}
          className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex items-center gap-1.5 text-xs font-serif"
          style={{color: theme.textSecondary}}
          title="Xem lại bì thư mở thiệp"
        >
          <Mail className="w-4 h-4" style={{color: theme.accentGold}} />
          <span className="hidden xs:inline">Bì Thư</span>
        </button>

        {/* Monogram Brand in Center */}
        <div className="flex flex-col items-center justify-center cursor-pointer select-none">
          <div className="flex items-center gap-1.5">
            <span
              className="font-serif text-lg font-bold tracking-wider"
              style={{color: theme.textPrimary}}
            >
              {config.couple.monogram}
            </span>
          </div>
          <span
            className="text-[9px] font-sans tracking-[0.2em] uppercase opacity-75"
            style={{color: theme.accentGold}}
          >
            FOREVER & ALWAYS
          </span>
        </div>

        {/* Right Actions: Theme & Share */}
        <div className="flex items-center gap-1">
          <button
            onClick={onOpenThemeModal}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            style={{color: theme.accentGold}}
            title="Đổi phong cách giao diện (4 Themes)"
          >
            <Palette className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenShareModal}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            style={{color: theme.accentGold}}
            title="Tạo link mời riêng cho khách"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
