'use client';

import React from 'react';
import Image from 'next/image';
import {motion} from 'motion/react';
import {Heart, Compass, Sparkles, Home} from 'lucide-react';
import {WeddingConfig} from '@/src/weddingConfig';
import {ThemeColors} from '@/lib/themes';

interface LoveStoryProps {
  config: WeddingConfig;
  theme: ThemeColors;
}

export const LoveStory: React.FC<LoveStoryProps> = ({config, theme}) => {
  return (
    <section id="love-story" className="py-16 px-4 max-w-[500px] mx-auto space-y-12">
      {/* Section Header */}
      <div className="text-center space-y-2">
        <p
          className="font-sans text-[11px] font-semibold tracking-[0.25em] uppercase"
          style={{color: theme.accentGold}}
        >
          LOVE CHRONICLES
        </p>

        <h2
          className="font-serif text-3xl sm:text-4xl font-normal tracking-tight"
          style={{color: theme.textPrimary}}
        >
          Chuyện Tình Yêu
        </h2>

        <p
          className="font-script text-lg italic opacity-85"
          style={{color: theme.accentGold}}
        >
          Những bước chân chung nhịp đập
        </p>
      </div>

      {/* Asymmetric Love Story Timeline */}
      <div className="space-y-12 relative">
        {config.loveStory.map((milestone, idx) => {
          const isArch = milestone.imageShape === 'arch';
          const isHomeIcon = milestone.id === 'forever-home';

          return (
            <motion.div
              key={milestone.id}
              initial={{opacity: 0, y: 25}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-50px'}}
              transition={{duration: 0.6, delay: idx * 0.1}}
              className="space-y-3"
            >
              {/* Timeline Time Tag & Diamond Node */}
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rotate-45 inline-block shrink-0"
                  style={{backgroundColor: theme.accentGold}}
                />
                <span
                  className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase"
                  style={{color: theme.accentGold}}
                >
                  {milestone.time}
                </span>
                <span
                  className="h-[1px] flex-1 opacity-25"
                  style={{backgroundColor: theme.accentGold}}
                />
              </div>

              {/* Milestone Title */}
              <h3
                className="font-serif text-xl sm:text-2xl font-normal"
                style={{color: theme.textPrimary}}
              >
                {milestone.title}
              </h3>

              {/* Description */}
              <p
                className="font-sans text-xs sm:text-sm leading-relaxed opacity-85"
                style={{color: theme.textSecondary}}
              >
                {milestone.description}
              </p>

              {/* Media Container: Photo or Special Emblem */}
              {isHomeIcon ? (
                <div
                  className="p-8 rounded-2xl flex flex-col items-center justify-center text-center space-y-3 border transition-all mt-4"
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: `${theme.accentGold}40`,
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center shadow-inner"
                    style={{
                      backgroundColor: `${theme.accentGold}20`,
                      color: theme.accentGold,
                    }}
                  >
                    <Home className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif text-sm font-semibold" style={{color: theme.textPrimary}}>
                      Về Chung Một Mái Nhà
                    </p>
                    <p className="text-[11px] font-sans opacity-70" style={{color: theme.textSecondary}}>
                      Khởi đầu cho ngàn ngày hạnh phúc phía trước
                    </p>
                  </div>
                </div>
              ) : (
                <div className="pt-1">
                  <div
                    className={`relative w-full overflow-hidden shadow-md border ${
                      isArch ? 'cathedral-arch aspect-[4/3]' : 'rounded-2xl aspect-[16/10]'
                    }`}
                    style={{borderColor: `${theme.accentGold}35`}}
                  >
                    <Image
                      src={milestone.image}
                      alt={milestone.title}
                      fill
                      sizes="(max-width: 500px) 100vw, 500px"
                      className="object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default LoveStory;
