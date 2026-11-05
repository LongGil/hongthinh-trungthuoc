'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Heart, Home } from 'lucide-react';
import { WeddingConfig } from '@/src/weddingConfig';
import { ThemeColors } from '@/lib/themes';

interface LoveStoryProps {
  config: WeddingConfig;
  theme: ThemeColors;
}

export const LoveStory: React.FC<LoveStoryProps> = React.memo(({ config, theme }) => {
  return (
    <section id="love-story" className="py-16 px-4 max-w-[500px] mx-auto space-y-12 select-none overflow-x-clip">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="text-center space-y-2"
      >
        <p
          className="font-sans text-[11px] font-semibold tracking-[0.25em] uppercase"
          style={{ color: theme.accentGold }}
        >
          LOVE CHRONICLES
        </p>

        <h2
          className="font-serif text-3xl sm:text-4xl font-normal tracking-tight"
          style={{ color: theme.textPrimary }}
        >
          Chuyện Tình Yêu
        </h2>

        <p
          className="font-script text-lg italic opacity-85"
          style={{ color: theme.accentGold }}
        >
          Những bước chân chung nhịp đập
        </p>
      </motion.div>

      {/* Asymmetric Love Story Timeline with Continuous Connecting Line */}
      <div className="space-y-14 relative pl-4 sm:pl-6 border-l-2" style={{ borderColor: `${theme.accentGold}35` }}>
        {config.loveStory.map((milestone, idx) => {
          const isArch = milestone.imageShape === 'arch';
          const isHomeIcon = milestone.id === 'forever-home';
          const isEven = idx % 2 === 0;

          return (
            <motion.div
              key={milestone.id}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              transition={{ duration: 1.15, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3 relative group"
            >
              {/* Timeline Time Tag & Pulsing Diamond Node */}
              <div className="flex items-center gap-2 -ml-[23px] sm:-ml-[31px]">
                {/* Node with heartbeat */}
                <motion.span
                  whileInView={{ scale: [1, 1.4, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-3.5 h-3.5 rotate-45 inline-block shrink-0 rounded-xs shadow-sm border"
                  style={{
                    backgroundColor: theme.accentGold,
                    borderColor: theme.cardBg,
                  }}
                />

                <span
                  className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase px-2 py-0.5 rounded-full backdrop-blur-xs ml-1"
                  style={{
                    backgroundColor: `${theme.accentGold}18`,
                    color: theme.accentGold,
                    border: `1px solid ${theme.accentGold}30`,
                  }}
                >
                  {milestone.time}
                </span>

                <span
                  className="h-[1px] flex-1 opacity-25"
                  style={{ backgroundColor: theme.accentGold }}
                />
              </div>

              {/* Milestone Title */}
              <h3
                className="font-serif text-xl sm:text-2xl font-normal pt-1"
                style={{ color: theme.textPrimary }}
              >
                {milestone.title}
              </h3>

              {/* Description */}
              <p
                className="font-sans text-xs sm:text-sm leading-relaxed opacity-85"
                style={{ color: theme.textSecondary }}
              >
                {milestone.description}
              </p>

              {/* Media Container with Vintage Tilt Hover */}
              {isHomeIcon ? (
                <div className="relative pt-2">
                  {/* Dedicated Love Story Floral Accent (Trailing down to Events Schedule) */}
                  {theme.loveStoryDecoration && (
                    <motion.div
                      initial={{ opacity: 0, y: 24, scale: 0.92 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                      transition={{ duration: 1.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute -bottom-28 sm:-bottom-30 -left-6 sm:-left-8 w-28 sm:w-36 h-52 sm:h-56 pointer-events-none select-none z-20 drop-shadow-sm"
                    >
                      <Image
                        src={theme.loveStoryDecoration}
                        alt="Love Story Floral Decoration"
                        fill
                        sizes="(max-width: 500px) 180px, 220px"
                        className="object-contain object-bottom-left"
                      />
                    </motion.div>
                  )}

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-8 rounded-2xl flex flex-col items-center justify-center text-center space-y-3 border transition-all shadow-sm relative z-10"
                    style={{
                      backgroundColor: theme.cardBg,
                      borderColor: `${theme.accentGold}40`,
                    }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2.2, repeat: Infinity }}
                      className="w-12 h-12 rounded-full flex items-center justify-center shadow-inner relative z-10"
                      style={{
                        backgroundColor: `${theme.accentGold}20`,
                        color: theme.accentGold,
                      }}
                    >
                      <Home className="w-6 h-6" />
                    </motion.div>
                    <div className="space-y-1 relative z-10">
                      <p className="font-serif text-sm font-semibold" style={{ color: theme.textPrimary }}>
                        Về Chung Một Mái Nhà
                      </p>
                      <p className="text-[11px] font-sans opacity-75" style={{ color: theme.textSecondary }}>
                        Khởi đầu cho ngàn ngày hạnh phúc viên mãn
                      </p>
                    </div>
                  </motion.div>
                </div>
              ) : (
                <div className="pt-2">
                  <div
                    className={`relative w-full overflow-hidden shadow-md border transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-xl ${isArch ? 'cathedral-arch aspect-[4/3]' : 'rounded-2xl aspect-[16/10]'
                      } ${isEven ? 'rotate-[-0.75deg]' : 'rotate-[0.75deg]'} group-hover:rotate-0`}
                    style={{ borderColor: `${theme.accentGold}35` }}
                  >
                    <Image
                      src={milestone.image}
                      alt={milestone.title}
                      fill
                      sizes="(max-width: 500px) 100vw, 500px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
});
LoveStory.displayName = 'LoveStory';

export default LoveStory;
