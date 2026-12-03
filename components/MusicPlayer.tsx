'use client';

import React from 'react';
import {motion} from 'motion/react';
import {WeddingConfig} from '@/src/weddingConfig';
import {ThemeColors} from '@/lib/themes';

interface MusicPlayerProps {
  config: WeddingConfig;
  theme: ThemeColors;
  isPlaying: boolean;
  onToggle: () => void;
  isImmersive?: boolean;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  config,
  theme,
  isPlaying,
  onToggle,
  isImmersive = false,
}) => {
  return (
    <div
      className={`fixed bottom-4 left-3 sm:left-4 z-40 select-none scale-90 sm:scale-100 origin-bottom-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isImmersive ? 'translate-y-0' : '-translate-y-14'
      }`}
      style={{marginBottom: 'env(safe-area-inset-bottom, 0px)'}}
    >
      <motion.div
        whileHover={{scale: 1.06}}
        whileTap={{scale: 0.94}}
        className="relative group cursor-pointer"
        onClick={onToggle}
      >
        {/* Floating Musical Notes when playing */}
        {isPlaying && (
          <div className="absolute -top-7 left-2 pointer-events-none">
            <motion.span
              animate={{
                y: [-4, -30],
                x: [0, 12, -8],
                opacity: [0, 1, 0],
                scale: [0.6, 1.2, 0.7],
              }}
              transition={{duration: 2.2, repeat: Infinity, ease: 'easeOut'}}
              className="absolute text-xs"
              style={{color: theme.accentGold}}
            >
              ♪
            </motion.span>
            <motion.span
              animate={{
                y: [-2, -34],
                x: [8, -10, 10],
                opacity: [0, 1, 0],
                scale: [0.6, 1.1, 0.7],
              }}
              transition={{duration: 2.7, repeat: Infinity, delay: 0.9, ease: 'easeOut'}}
              className="absolute text-sm"
              style={{color: theme.accentGold}}
            >
              ♫
            </motion.span>
          </div>
        )}

        {/* Ambient Soundwave Ripple Wave */}
        {isPlaying && (
          <div
            className="absolute inset-0 rounded-full animate-radar pointer-events-none"
            style={{backgroundColor: `${theme.accentGold}40`}}
          />
        )}

        {/* Ambient Glow */}
        <div
          className={`absolute inset-0 rounded-full blur-md transition-opacity duration-500 ${
            isPlaying ? 'opacity-80' : 'opacity-0'
          }`}
          style={{backgroundColor: `${theme.accentGold}55`}}
        />

        {/* Vinyl Disc Body */}
        <div
          className={`relative w-12 h-12 rounded-full flex items-center justify-center shadow-xl border ${
            isPlaying ? 'animate-spin-slow' : 'animate-spin-pause'
          }`}
          style={{
            backgroundColor: '#121212',
            borderColor: `${theme.accentGold}70`,
            boxShadow: '0 4px 15px rgba(0,0,0,0.4), inset 0 0 0 3px #1a1a1a, inset 0 0 0 4px #262626',
          }}
        >
          {/* Vinyl Grooves Texture */}
          <div className="absolute inset-1 rounded-full border border-neutral-700/60 pointer-events-none" />
          <div className="absolute inset-2.5 rounded-full border border-neutral-700/40 pointer-events-none" />

          {/* Golden Center Label */}
          <div
            className="w-5 h-5 rounded-full flex items-center justify-center shadow-inner"
            style={{
              backgroundColor: theme.accentGold,
              background: `radial-gradient(circle, ${theme.accentGold} 0%, #b8860b 100%)`,
            }}
          >
            {/* Center Spindle Hole */}
            <div className="w-1.5 h-1.5 rounded-full bg-black shadow-inner" />
          </div>
        </div>

        {/* Tonearm Needle Simulation */}
        <div
          className={`absolute -top-1 -right-1 w-4 h-4 pointer-events-none transition-transform duration-500 origin-top-right ${
            isPlaying ? 'rotate-12 translate-x-0' : '-rotate-12 -translate-y-1 opacity-80'
          }`}
        >
          <div
            className="w-2.5 h-0.5 rounded-full"
            style={{backgroundColor: theme.accentGold}}
          />
        </div>

        {/* Audio Equalizer Jumping Bars Indicator */}
        {isPlaying && (
          <div className="absolute -bottom-2 -right-1 flex items-end gap-0.5 px-1 py-0.5 h-4.5 rounded-full bg-black/80 border border-white/20">
            <span className="w-1 h-3.5 bg-[#D4AF37] rounded-full animate-eq-1 block" />
            <span className="w-1 h-3.5 bg-[#D4AF37] rounded-full animate-eq-2 block" />
            <span className="w-1 h-3.5 bg-[#D4AF37] rounded-full animate-eq-3 block" />
          </div>
        )}

        {/* Hover Tooltip */}
        <div className="absolute left-14 top-1/2 -translate-y-1/2 hidden group-hover:flex items-center gap-1.5 px-3 py-1.5 rounded-xl backdrop-blur-md bg-black/85 text-white text-[11px] font-sans whitespace-nowrap shadow-xl border border-white/20 z-50">
          <span className="text-amber-400">{isPlaying ? '❚❚' : '▶'}</span>
          <span>{isPlaying ? `Đang phát: ${config.audio.title}` : 'Bật nhạc đám cưới'}</span>
        </div>
      </motion.div>
    </div>
  );
};

export default MusicPlayer;
