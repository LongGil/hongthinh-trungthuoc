'use client';

import React, {useState, useEffect, useRef} from 'react';
import {motion, AnimatePresence, useScroll, useTransform, useInView} from 'motion/react';
import Image from 'next/image';
import {ChevronDown, Heart} from 'lucide-react';
import {WeddingConfig} from '@/src/weddingConfig';
import {ThemeColors} from '@/lib/themes';

interface HeroSectionProps {
  config: WeddingConfig;
  theme: ThemeColors;
  onExploreClick: () => void;
  isRevealed?: boolean;
}

// Memoized subcomponent for smooth vertical number flip/slide (only re-renders when value changes)
const FlipNumber: React.FC<{value: number}> = React.memo(({value}) => {
  const formatted = String(value).padStart(2, '0');
  return (
    <div className="relative h-7 sm:h-8 w-full overflow-hidden flex items-center justify-center">
      <AnimatePresence initial={false}>
        <motion.span
          key={formatted}
          initial={{y: 16, opacity: 0}}
          animate={{y: 0, opacity: 1}}
          exit={{y: -16, opacity: 0}}
          transition={{duration: 0.25, ease: 'easeOut'}}
          className="absolute inset-0 flex items-center justify-center font-serif text-xl sm:text-2xl font-bold text-white tracking-tight leading-none select-none"
        >
          {formatted}
        </motion.span>
      </AnimatePresence>
    </div>
  );
});
FlipNumber.displayName = 'FlipNumber';

// Isolated Countdown component so 1s ticks never re-render HeroSection background or parallax
const CountdownGrid: React.FC<{
  weddingDateTimestamp?: string;
  weddingDateSolar?: string;
  isActive: boolean;
  isRevealed: boolean;
  isGoldFoil?: boolean;
}> = React.memo(({weddingDateTimestamp, weddingDateSolar, isActive, isRevealed, isGoldFoil}) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const parseTarget = () => {
      if (weddingDateTimestamp) {
        const t = new Date(weddingDateTimestamp).getTime();
        if (!isNaN(t)) return t;
      }
      if (weddingDateSolar) {
        const nums = weddingDateSolar.match(/\d+/g);
        if (nums && nums.length >= 3) {
          const [d, m, y] = nums.map(Number);
          const t = new Date(y, m - 1, d, 18, 0, 0).getTime();
          if (!isNaN(t)) return t;
        }
      }
      return 0;
    };

    const targetTime = parseTarget();

    const updateCountdown = () => {
      if (!targetTime || !isActive) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      const now = Date.now();
      const difference = targetTime - now;

      if (difference > 0) {
        const nextDays = Math.floor(difference / (1000 * 60 * 60 * 24));
        const nextHours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const nextMinutes = Math.floor((difference / 1000 / 60) % 60);
        const nextSeconds = Math.floor((difference / 1000) % 60);

        setTimeLeft((prev) => {
          if (
            prev.days === nextDays &&
            prev.hours === nextHours &&
            prev.minutes === nextMinutes &&
            prev.seconds === nextSeconds
          ) {
            return prev;
          }
          return {
            days: nextDays,
            hours: nextHours,
            minutes: nextMinutes,
            seconds: nextSeconds,
          };
        });
      } else {
        setTimeLeft((prev) =>
          prev.days === 0 && prev.hours === 0 && prev.minutes === 0 && prev.seconds === 0
            ? prev
            : {days: 0, hours: 0, minutes: 0, seconds: 0}
        );
      }
    };

    updateCountdown();
    if (!isActive) return;
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [weddingDateTimestamp, weddingDateSolar, isActive]);

  const items = [
    {label: 'NGÀY', value: timeLeft.days},
    {label: 'GIỜ', value: timeLeft.hours},
    {label: 'PHÚT', value: timeLeft.minutes},
    {label: 'GIÂY', value: timeLeft.seconds},
  ];

  return (
    <div className="grid grid-cols-4 gap-2 px-2">
      {items.map((item, idx) => (
        <motion.div
          key={item.label}
          initial={{opacity: 0, y: 14, scale: 0.95}}
          animate={isRevealed ? {opacity: 1, y: 0, scale: 1} : {opacity: 0, y: 14, scale: 0.95}}
          transition={{duration: 0.45, delay: 0.35 + idx * 0.06, ease: [0.22, 1, 0.36, 1]}}
          className="py-2 px-1 rounded-xl bg-black/65 sm:backdrop-blur-md border border-white/20 text-center shadow-lg transition-transform hover:scale-105"
        >
          <FlipNumber value={item.value} />
          <div
            className={`text-[9px] font-sans font-semibold tracking-widest uppercase mt-0.5 ${
              isGoldFoil ? 'gold-foil-text-dark' : 'text-[#E5C07B]'
            }`}
          >
            {item.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
});
CountdownGrid.displayName = 'CountdownGrid';

export const HeroSection: React.FC<HeroSectionProps> = React.memo(({
  config,
  theme,
  onExploreClick,
  isRevealed = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(containerRef, {margin: '100px 0px 100px 0px'});
  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);
  const heroFoilClass = theme.isGoldFoil ? 'gold-foil-text-dark' : 'text-[#E5C07B]';

  return (
    <section ref={containerRef} className="relative w-full overflow-hidden select-none">
      {/* Container simulating a mobile-first editorial frame */}
      <div className="relative min-h-[100svh] flex flex-col justify-between items-center text-center p-6 pt-14 pb-12 sm:pb-10">
        {/* Full-bleed background hero photo with Ken Burns Cinematic Zoom (paused offscreen) */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div
            className={`relative w-full h-full animate-ken-burns ${
              !isHeroInView || !isRevealed ? 'animate-spin-pause' : ''
            }`}
          >
            <Image
              src={config.couple.heroImage}
              alt={`${config.couple.groom.name} & ${config.couple.bride.name}`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 600px"
              className="object-cover"
              style={{objectPosition: config.couple.heroImagePosition || 'center 25%'}}
            />
          </div>

          {/* Film grain & gradient vignettes */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/60 pointer-events-none" />
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              background: `radial-gradient(circle at 50% 25%, ${theme.accentGold} 0%, transparent 65%)`,
            }}
          />
        </div>

        {/* Top Eyebrow Tag */}
        <motion.div
          initial={{opacity: 0, y: -14}}
          animate={isRevealed ? {opacity: 1, y: 0} : {opacity: 0, y: -14}}
          transition={{duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1]}}
          className="relative z-10 pt-2"
        >
          <div className="inline-flex flex-col items-center px-6 py-2 rounded-full bg-black/60 sm:backdrop-blur-md border border-white/20 shadow-md">
            <span className="font-sans text-[10px] font-semibold tracking-[0.28em] text-white/90 uppercase">
              THE WEDDING CELEBRATION
            </span>
            <span className={`font-script text-base italic px-1 ${heroFoilClass}`}>
              Save Our Date
            </span>
          </div>
        </motion.div>

        {/* Central Titles with Parallax Float */}
        <motion.div
          style={{y: titleY, opacity: opacityFade}}
          className="relative z-10 my-auto py-8 text-white space-y-2 max-w-[90%]"
        >
          <motion.div
            initial={{opacity: 0, scale: 0.97}}
            animate={isRevealed ? {opacity: 1, scale: 1} : {opacity: 0, scale: 0.97}}
            transition={{duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1]}}
            className="space-y-2"
          >
            <motion.p
              initial={{opacity: 0, y: -8}}
              animate={isRevealed ? {opacity: 1, y: 0} : {opacity: 0, y: -8}}
              transition={{duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1]}}
              className="font-sans text-xs tracking-[0.3em] uppercase text-[#E5C07B] font-medium flex items-center justify-center gap-2"
            >
              <Heart className="w-3.5 h-3.5 text-[#E5C07B] fill-current" />
              <span className={`inline-block leading-normal py-1.5 -my-1.5 ${heroFoilClass}`}>
                {config.couple.ceremonyType || 'LỄ THÀNH HÔN'}
              </span>
              <Heart className="w-3.5 h-3.5 text-[#E5C07B] fill-current" />
            </motion.p>

            <motion.h1
              initial={{opacity: 0, y: 14}}
              animate={isRevealed ? {opacity: 1, y: 0} : {opacity: 0, y: 14}}
              transition={{duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1]}}
              className="font-serif text-4xl sm:text-5xl font-normal tracking-wide text-white drop-shadow-md leading-tight"
            >
              {config.couple.groom.name}
            </motion.h1>

            <motion.div
              initial={{opacity: 0, scale: 0.85}}
              animate={isRevealed ? {opacity: 1, scale: 1} : {opacity: 0, scale: 0.85}}
              transition={{duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1]}}
              className="py-1"
            >
              <span
                className={`inline-block font-script text-3xl sm:text-4xl italic px-1.5 ${heroFoilClass}`}
                style={theme.isGoldFoil ? {textShadow: 'none'} : undefined}
              >
                &
              </span>
            </motion.div>

            <motion.h1
              initial={{opacity: 0, y: 14}}
              animate={isRevealed ? {opacity: 1, y: 0} : {opacity: 0, y: 14}}
              transition={{duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1]}}
              className="font-serif text-4xl sm:text-5xl font-normal tracking-wide text-white drop-shadow-md leading-tight"
            >
              {config.couple.bride.name}
            </motion.h1>

            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={isRevealed ? {opacity: 1, y: 0} : {opacity: 0, y: 12}}
              transition={{duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1]}}
              className="pt-4 space-y-1"
            >
              <p className="font-serif text-lg tracking-[0.2em] font-medium text-white/95">
                {config.couple.weddingDateSolar}
              </p>
              <p className="font-sans text-xs text-white/80 font-light tracking-wider">
                {config.couple.weddingDateLunar}
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Countdown & Explore Chevron */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          animate={isRevealed ? {opacity: 1, y: 0} : {opacity: 0, y: 16}}
          transition={{duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1]}}
          className="relative z-10 w-full max-w-sm space-y-5"
        >
          {/* Glass Countdown Capsules with Flip Animation */}
          <CountdownGrid
            weddingDateTimestamp={config.couple.weddingDateTimestamp}
            weddingDateSolar={config.couple.weddingDateSolar}
            isActive={isRevealed && isHeroInView}
            isRevealed={isRevealed}
            isGoldFoil={theme.isGoldFoil}
          />

          {/* Explore Scroll Trigger */}
          <button
            onClick={onExploreClick}
            className="group flex flex-col items-center justify-center mx-auto text-white/85 hover:text-white transition-colors cursor-pointer"
          >
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase opacity-90 group-hover:tracking-[0.35em] transition-all">
              KHÁM PHÁ
            </span>
            <ChevronDown className="w-4 h-4 text-[#E5C07B] animate-bounce mt-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
});
HeroSection.displayName = 'HeroSection';

export default HeroSection;
