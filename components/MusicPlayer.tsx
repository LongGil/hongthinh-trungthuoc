'use client';

import React, {useRef, useState, useEffect} from 'react';
import {motion} from 'motion/react';
import {Volume2, VolumeX, Music, Disc3} from 'lucide-react';
import {WeddingConfig} from '@/src/weddingConfig';
import {ThemeColors} from '@/lib/themes';

interface MusicPlayerProps {
  config: WeddingConfig;
  theme: ThemeColors;
  isPlaying: boolean;
  onToggle: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  config,
  theme,
  isPlaying,
  onToggle,
}) => {
  return (
    <div className="fixed bottom-20 left-4 z-40 select-none">
      <motion.div
        whileHover={{scale: 1.05}}
        whileTap={{scale: 0.95}}
        className="relative group cursor-pointer"
        onClick={onToggle}
      >
        {/* Floating Musical Notes when playing */}
        {isPlaying && (
          <div className="absolute -top-6 left-2 pointer-events-none">
            <motion.span
              animate={{
                y: [-4, -28],
                x: [0, 10, -6],
                opacity: [0, 1, 0],
                scale: [0.6, 1.1, 0.8],
              }}
              transition={{duration: 2.2, repeat: Infinity, ease: 'easeOut'}}
              className="absolute text-xs"
              style={{color: theme.accentGold}}
            >
              ♪
            </motion.span>
            <motion.span
              animate={{
                y: [-2, -32],
                x: [6, -8, 8],
                opacity: [0, 1, 0],
                scale: [0.6, 1, 0.7],
              }}
              transition={{duration: 2.6, repeat: Infinity, delay: 0.8, ease: 'easeOut'}}
              className="absolute text-sm"
              style={{color: theme.accentGold}}
            >
              ♫
            </motion.span>
          </div>
        )}

        {/* Ambient Glow */}
        <div
          className={`absolute inset-0 rounded-full blur-md transition-opacity duration-500 ${
            isPlaying ? 'opacity-70' : 'opacity-0'
          }`}
          style={{backgroundColor: `${theme.accentGold}50`}}
        />

        {/* Vinyl Disc Body */}
        <div
          className={`relative w-12 h-12 rounded-full flex items-center justify-center shadow-xl border ${
            isPlaying ? 'animate-spin-slow' : 'animate-spin-pause'
          }`}
          style={{
            backgroundColor: '#121212',
            borderColor: `${theme.accentGold}60`,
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

        {/* Hover Tooltip */}
        <div className="absolute left-14 top-1/2 -translate-y-1/2 hidden group-hover:flex items-center px-2.5 py-1 rounded-lg backdrop-blur-md bg-black/80 text-white text-[11px] font-sans whitespace-nowrap shadow-lg">
          {isPlaying ? 'Tạm dừng nhạc' : 'Phát nhạc lãng mạn'}
        </div>
      </motion.div>
    </div>
  );
};

export default MusicPlayer;
