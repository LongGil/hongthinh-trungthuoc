'use client';

import React, {useRef} from 'react';
import Image from 'next/image';
import {motion, useScroll, useTransform} from 'motion/react';
import {Home} from 'lucide-react';
import {Milestone, WeddingConfig} from '@/src/weddingConfig';
import {ThemeColors} from '@/lib/themes';
import {REVEAL_VIEWPORT, REVEAL_TRANSITION} from '@/lib/motion';
import {Tilt3DCard} from '@/components/Tilt3DCard';
import {getStickerById} from '@/lib/stickers';

interface LoveStoryProps {
  config: WeddingConfig;
  theme: ThemeColors;
}

interface DioramaShadowboxProps {
  milestone: Milestone;
  index: number;
  theme: ThemeColors;
}

const DioramaShadowbox: React.FC<DioramaShadowboxProps> = React.memo(({milestone, index, theme}) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const {scrollYProgress} = useScroll({
    target: boxRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  const isArch = milestone.imageShape === 'arch';
  const isHomeFinale = milestone.id === 'forever-home';
  const isEven = index % 2 === 0;
  const sticker = getStickerById(milestone.dioramaSticker, index);
  const outerShapeClass = isArch ? 'cathedral-arch aspect-[4/3]' : 'rounded-2xl aspect-[16/10]';
  const innerShapeClass = isArch ? 'cathedral-arch' : 'rounded-xl';

  return (
    <div ref={boxRef} className="relative pt-2 pb-2">
      {/* Dedicated Love Story Floral Accent on finale milestone */}
      {isHomeFinale && theme.loveStoryDecoration && (
        <motion.div
          initial={{opacity: 0, y: 16, scale: 0.94}}
          whileInView={{opacity: 1, y: 0, scale: 1}}
          viewport={REVEAL_VIEWPORT}
          transition={REVEAL_TRANSITION}
          className="absolute -bottom-28 sm:-bottom-30 -left-6 sm:-left-8 w-28 sm:w-36 h-52 sm:h-56 pointer-events-none select-none z-20"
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

      <Tilt3DCard
        preserve3d={true}
        maxTilt={6}
        className={`relative z-10 ${isEven ? 'rotate-[-0.5deg]' : 'rotate-[0.5deg]'}`}
      >
        {/* 3D Shadowbox Stage (DO NOT put overflow-hidden on this preserve-3d element) */}
        <div
          className={`relative w-full ${outerShapeClass}`}
          style={{transformStyle: 'preserve-3d'}}
        >
          {/* Plane 0: Recessed Shadowbox Backboard */}
          <div
            className={`absolute inset-0 ${outerShapeClass}`}
            style={{
              transform: 'translateZ(0px)',
              backgroundColor: theme.cardBg,
              border: `1.5px solid ${theme.accentGold}55`,
              boxShadow:
                '0 18px 36px -12px rgba(0,0,0,0.22), inset 0 4px 14px rgba(0,0,0,0.18)',
            }}
          />

          {/* Plane 1: Inset Watercolor Scene with Scroll Parallax & Subtle Glare */}
          <div
            className={`absolute inset-2 sm:inset-2.5 overflow-hidden ${innerShapeClass}`}
            style={{
              transform: 'translateZ(12px)',
              boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.35)',
            }}
          >
            <motion.div
              style={{y: parallaxY, scale: 1.08}}
              className="relative w-full h-full will-change-transform"
            >
              <Image
                src={milestone.image}
                alt={milestone.title}
                fill
                sizes="(max-width: 500px) 100vw, 500px"
                className="object-cover"
              />
            </motion.div>

            {/* Warm depth vignette */}
            <div
              className={`absolute inset-0 pointer-events-none ${
                isHomeFinale
                  ? 'bg-gradient-to-t from-black/65 via-black/30 to-black/20'
                  : 'bg-gradient-to-t from-black/45 via-transparent to-black/10'
              }`}
            />

            {/* Finale Crest Overlay inside Shadowbox */}
            {isHomeFinale && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center shadow-lg mb-2"
                  style={{
                    backgroundColor: `${theme.cardBg}E8`,
                    color: theme.accentGold,
                    border: `1.5px solid ${theme.accentGold}80`,
                  }}
                >
                  <Home className="w-5 h-5" />
                </div>
                <p className="font-serif text-sm sm:text-base font-semibold text-white drop-shadow-sm">
                  Về Chung Một Mái Nhà
                </p>
                <p className="text-[11px] font-sans text-white/85 mt-0.5 drop-shadow-xs">
                  Khởi đầu cho ngàn ngày hạnh phúc viên mãn
                </p>
              </div>
            )}
          </div>

          {/* Plane 2: Cut-Out Paper Proscenium Frame & Corner Filigree */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-1.5 sm:inset-2 ${innerShapeClass}`}
            style={{
              transform: 'translateZ(22px)',
              border: `1px solid ${theme.accentGold}75`,
              boxShadow: `0 0 0 1px ${theme.cardBg}50`,
            }}
          >
            <span
              className="absolute top-1.5 left-1.5 w-2 h-2 rotate-45 opacity-80"
              style={{backgroundColor: theme.accentGold}}
            />
            <span
              className="absolute top-1.5 right-1.5 w-2 h-2 rotate-45 opacity-80"
              style={{backgroundColor: theme.accentGold}}
            />
            <span
              className="absolute bottom-1.5 left-1.5 w-2 h-2 rotate-45 opacity-80"
              style={{backgroundColor: theme.accentGold}}
            />
          </div>

          {/* Plane 3a: Floating 3D Subtitle Ribbon Plaque */}
          <div
            className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 z-20"
            style={{transform: 'translateZ(34px)'}}
          >
            <span
              className="inline-block px-3 py-1 rounded-full text-[10px] font-serif italic font-semibold shadow-md"
              style={{
                backgroundColor: theme.cardBg,
                color: theme.textPrimary,
                border: `1px solid ${theme.accentGold}65`,
              }}
            >
              {milestone.subtitle}
            </span>
          </div>

          {/* Plane 3b: Floating 3D Die-Cut Chibi Sticker Prop */}
          <div
            className={`pointer-events-none absolute -bottom-3 -right-2 sm:-right-3 w-14 h-14 sm:w-16 sm:h-16 z-20 ${
              isEven ? 'rotate-[-6deg]' : 'rotate-[6deg]'
            }`}
            style={{
              transform: 'translateZ(38px)',
              filter: 'drop-shadow(0 8px 10px rgba(0,0,0,0.28))',
            }}
          >
            <Image
              src={sticker.src}
              alt={sticker.label}
              width={64}
              height={64}
              sizes="64px"
              className="w-full h-full object-contain select-none"
            />
          </div>
        </div>
      </Tilt3DCard>
    </div>
  );
});
DioramaShadowbox.displayName = 'DioramaShadowbox';

export const LoveStory: React.FC<LoveStoryProps> = React.memo(({config, theme}) => {
  const goldTextClass = theme.isGoldFoil
    ? theme.isDark
      ? 'gold-foil-text-dark'
      : 'gold-foil-text'
    : '';

  return (
    <section
      id="love-story"
      className="py-16 px-4 max-w-[500px] mx-auto space-y-12 select-none overflow-x-clip"
    >
      {/* Section Header */}
      <motion.div
        initial={{opacity: 0, y: 16}}
        whileInView={{opacity: 1, y: 0}}
        viewport={REVEAL_VIEWPORT}
        transition={REVEAL_TRANSITION}
        className="text-center space-y-2"
      >
        <p
          className={`font-sans text-[11px] font-semibold tracking-[0.25em] uppercase ${goldTextClass}`}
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
          className={`font-script text-lg italic py-0.5 px-1 ${goldTextClass}`}
          style={{color: theme.accentGold}}
        >
          Những bước chân chung nhịp đập
        </p>
      </motion.div>

      {/* Asymmetric Love Story Timeline with Continuous Connecting Line */}
      <div
        className="space-y-14 relative pl-4 sm:pl-6 border-l-2"
        style={{borderColor: `${theme.accentGold}35`}}
      >
        {config.loveStory.map((milestone, idx) => (
          <motion.div
            key={milestone.id}
            initial={{opacity: 0, x: -16}}
            whileInView={{opacity: 1, x: 0}}
            viewport={REVEAL_VIEWPORT}
            transition={REVEAL_TRANSITION}
            className="space-y-3 relative group"
          >
            {/* Timeline Time Tag & Diamond Node */}
            <div className="flex items-center gap-2 -ml-[23px] sm:-ml-[31px]">
              <span
                className="w-3.5 h-3.5 rotate-45 inline-block shrink-0 rounded-xs shadow-sm border"
                style={{
                  backgroundColor: theme.accentGold,
                  borderColor: theme.cardBg,
                }}
              />

              <span
                className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase px-2 py-0.5 rounded-full sm:backdrop-blur-xs ml-1"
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
                style={{backgroundColor: theme.accentGold}}
              />
            </div>

            {/* Milestone Title */}
            <h3
              className="font-serif text-xl sm:text-2xl font-normal pt-1"
              style={{color: theme.textPrimary}}
            >
              {milestone.title}
            </h3>

            {/* Description */}
            <p
              className="font-sans text-sm sm:text-[15px] leading-relaxed opacity-85"
              style={{color: theme.textSecondary}}
            >
              {milestone.description}
            </p>

            {/* 4-Plane 3D Paper Diorama Shadowbox */}
            <DioramaShadowbox milestone={milestone} index={idx} theme={theme} />
          </motion.div>
        ))}
      </div>
    </section>
  );
});
LoveStory.displayName = 'LoveStory';

export default LoveStory;
