'use client';

import React, {useState, useEffect, useRef} from 'react';
import {motion, AnimatePresence, useScroll, useTransform} from 'motion/react';
import Image from 'next/image';
import {ChevronDown, Sparkles} from 'lucide-react';
import {WeddingConfig} from '@/src/weddingConfig';
import {ThemeColors} from '@/lib/themes';

interface HeroSectionProps {
  config: WeddingConfig;
  theme: ThemeColors;
  onExploreClick: () => void;
}

// Subcomponent for smooth vertical number flip/slide
const FlipNumber: React.FC<{value: number}> = ({value}) => {
  const formatted = String(value).padStart(2, '0');
  return (
    <div className="relative h-7 sm:h-8 overflow-hidden flex items-center justify-center">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={formatted}
          initial={{y: 18, opacity: 0}}
          animate={{y: 0, opacity: 1}}
          exit={{y: -18, opacity: 0}}
          transition={{duration: 0.28, ease: 'easeOut'}}
          className="font-serif text-xl sm:text-2xl font-bold text-white tracking-tight block leading-none select-none"
        >
          {formatted}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  config,
  theme,
  onExploreClick,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  // Countdown calculation - Tự động đồng bộ chuẩn xác từ cấu hình ngày cưới
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const parseTarget = () => {
      if (config.couple.weddingDateTimestamp) {
        const t = new Date(config.couple.weddingDateTimestamp).getTime();
        if (!isNaN(t)) return t;
      }
      if (config.couple.weddingDateSolar) {
        const nums = config.couple.weddingDateSolar.match(/\d+/g);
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
      if (!targetTime) return;
      const now = Date.now();
      const difference = targetTime - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({days: 0, hours: 0, minutes: 0, seconds: 0});
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [config.couple.weddingDateTimestamp, config.couple.weddingDateSolar]);

  return (
    <section ref={containerRef} className="relative w-full overflow-hidden select-none">
      {/* Container simulating a mobile-first editorial frame */}
      <div className="relative min-h-[92vh] flex flex-col justify-between items-center text-center p-6 pb-8">
        {/* Full-bleed background hero photo with Ken Burns Cinematic Zoom */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="relative w-full h-full animate-ken-burns">
            <Image
              src={config.couple.heroImage}
              alt={`${config.couple.groom.name} & ${config.couple.bride.name}`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 600px"
              className="object-cover object-center"
            />
          </div>

          {/* Film grain & gradient vignettes */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/60 pointer-events-none" />
          <div
            className="absolute inset-0 opacity-30 mix-blend-overlay pointer-events-none"
            style={{
              background: `radial-gradient(circle at 50% 25%, ${theme.accentGold} 0%, transparent 65%)`,
            }}
          />
        </div>

        {/* Top Eyebrow Tag */}
        <motion.div
          initial={{opacity: 0, y: -20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, delay: 0.2}}
          className="relative z-10 pt-4"
        >
          <div className="inline-flex flex-col items-center px-6 py-2 rounded-full backdrop-blur-md bg-black/40 border border-white/20 shadow-md">
            <span className="font-sans text-[10px] font-semibold tracking-[0.28em] text-white/90 uppercase">
              THE WEDDING CELEBRATION
            </span>
            <span className="font-script text-base text-[#E5C07B] italic">
              Save Our Date
            </span>
          </div>
        </motion.div>

        {/* Central Titles with Parallax Float */}
        <motion.div
          style={{y: titleY, opacity: opacityFade}}
          initial={{opacity: 0, scale: 0.95}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 0.9, delay: 0.4}}
          className="relative z-10 my-auto py-8 text-white space-y-2 max-w-[90%]"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-[#E5C07B] font-medium flex items-center justify-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#E5C07B] animate-pulse" />
            <span>LỄ THÀNH HÔN</span>
            <Sparkles className="w-3.5 h-3.5 text-[#E5C07B] animate-pulse" />
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-wide text-white drop-shadow-md leading-tight">
            {config.couple.groom.name}
          </h1>

          <div className="py-1">
            <span className="font-script text-3xl sm:text-4xl text-[#E5C07B] italic">
              &
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-wide text-white drop-shadow-md leading-tight">
            {config.couple.bride.name}
          </h1>

          <div className="pt-4 space-y-1">
            <p className="font-serif text-lg tracking-[0.2em] font-medium text-white/95">
              {config.couple.weddingDateSolar}
            </p>
            <p className="font-sans text-xs text-white/80 font-light tracking-wider">
              {config.couple.weddingDateLunar}
            </p>
          </div>
        </motion.div>

        {/* Bottom Countdown & Explore Chevron */}
        <motion.div
          initial={{opacity: 0, y: 30}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, delay: 0.6}}
          className="relative z-10 w-full max-w-sm space-y-5"
        >
          {/* Glass Countdown Capsules with Flip Animation */}
          <div className="grid grid-cols-4 gap-2 px-2">
            {[
              {label: 'NGÀY', value: timeLeft.days},
              {label: 'GIỜ', value: timeLeft.hours},
              {label: 'PHÚT', value: timeLeft.minutes},
              {label: 'GIÂY', value: timeLeft.seconds},
            ].map((item, idx) => (
              <div
                key={idx}
                className="py-2 px-1 rounded-xl backdrop-blur-md bg-black/45 border border-white/20 text-center shadow-lg transition-transform hover:scale-105"
              >
                <FlipNumber value={item.value} />
                <div className="text-[9px] font-sans font-medium tracking-widest text-[#E5C07B] uppercase mt-0.5">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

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
};

export default HeroSection;
