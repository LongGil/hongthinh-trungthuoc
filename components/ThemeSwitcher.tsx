'use client';

import React from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {X, Palette, Check} from 'lucide-react';
import {WeddingTheme} from '@/src/weddingConfig';
import {THEMES, ThemeColors} from '@/lib/themes';

interface ThemeSwitcherProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: WeddingTheme;
  onSelectTheme: (theme: WeddingTheme) => void;
  activeThemeColors: ThemeColors;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  isOpen,
  onClose,
  currentTheme,
  onSelectTheme,
  activeThemeColors,
}) => {
  const themeList = Object.values(THEMES);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 sm:bg-black/65 sm:backdrop-blur-sm select-none">
          <motion.div
            initial={{opacity: 0, scale: 0.94, y: 16}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.94, y: 16}}
            transition={{duration: 0.24, ease: [0.22, 1, 0.36, 1]}}
            className="relative w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl border p-5 space-y-4"
            style={{
              backgroundColor: activeThemeColors.cardBg,
              borderColor: `${activeThemeColors.accentGold}60`,
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b pb-3" style={{borderColor: `${activeThemeColors.accentGold}25`}}>
              <div className="flex items-center gap-2">
                <Palette className="w-5 h-5 animate-spin-slow" style={{color: activeThemeColors.accentGold}} />
                <div>
                  <h3 className="font-serif text-lg font-bold" style={{color: activeThemeColors.textPrimary}}>
                    Phong Cách Thiệp
                  </h3>
                  <p className="text-[11px] font-sans opacity-75" style={{color: activeThemeColors.textSecondary}}>
                    Lựa chọn 1 trong 4 bảng màu nghệ thuật
                  </p>
                </div>
              </div>

              <motion.button
                whileHover={{scale: 1.1}}
                whileTap={{scale: 0.9}}
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
                style={{color: activeThemeColors.textPrimary}}
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Themes list */}
            <div className="space-y-2.5">
              {themeList.map((t) => {
                const isSelected = t.id === currentTheme;

                return (
                  <motion.button
                    key={t.id}
                    whileHover={{scale: 1.02, x: 2}}
                    whileTap={{scale: 0.98}}
                    onClick={() => {
                      onSelectTheme(t.id);
                      onClose();
                    }}
                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-colors cursor-pointer ${
                      isSelected ? 'ring-2 ring-offset-1 shadow-md' : 'opacity-85 hover:opacity-100'
                    }`}
                    style={{
                      backgroundColor: t.bg,
                      backgroundImage: t.watercolorBg,
                      borderColor: isSelected ? t.accentGold : t.cardBorder,
                      color: t.textPrimary,
                    }}
                  >
                    <div className="flex items-center gap-3">
                      {/* Color Preview Dots */}
                      <div className="flex -space-x-1.5">
                        <span
                          className="w-5 h-5 rounded-full border border-white/60 shadow-sm"
                          style={{backgroundColor: t.accentGold}}
                        />
                        <span
                          className="w-5 h-5 rounded-full border border-white/60 shadow-sm"
                          style={{backgroundColor: t.waxPrimary}}
                        />
                        <span
                          className="w-5 h-5 rounded-full border border-white/60 shadow-sm"
                          style={{backgroundColor: t.buttonBg}}
                        />
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-serif font-bold text-sm">{t.label}</p>
                          <span
                            className="text-[9px] font-sans font-semibold tracking-wider px-1.5 py-0.5 rounded-md uppercase"
                            style={{
                              backgroundColor: `${t.accentGold}25`,
                              color: t.accentGold,
                            }}
                          >
                            {t.badge}
                          </span>
                        </div>
                        <p className="text-[11px] font-sans opacity-70 mt-0.5">{t.subLabel}</p>
                      </div>
                    </div>

                    {isSelected && (
                      <motion.div
                        initial={{scale: 0}}
                        animate={{scale: 1}}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm"
                        style={{backgroundColor: t.accentGold}}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ThemeSwitcher;
