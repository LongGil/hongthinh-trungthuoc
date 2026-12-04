'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { WeddingConfig } from '@/src/weddingConfig';
import { ThemeColors } from '@/lib/themes';
import { REVEAL_VIEWPORT, REVEAL_TRANSITION } from '@/lib/motion';
import { Tilt3DCard } from '@/components/Tilt3DCard';

interface FamilyIntroProps {
  config: WeddingConfig;
  theme: ThemeColors;
}

export const FamilyIntro: React.FC<FamilyIntroProps> = React.memo(({ config, theme }) => {
  const goldTextClass = theme.isGoldFoil
    ? theme.isDark
      ? 'gold-foil-text-dark'
      : 'gold-foil-text'
    : '';

  return (
    <section id="story-intro" className="py-16 px-4 max-w-[500px] mx-auto space-y-14 select-none overflow-x-clip">
      {/* Editorial Preface Header with Staggered Entrance */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={REVEAL_TRANSITION}
        className="text-center space-y-3"
      >
        <p
          className={`font-sans text-[11px] font-semibold tracking-[0.25em] uppercase ${goldTextClass}`}
          style={{ color: theme.accentGold }}
        >
          EDITORIAL PREFACE · LỜI MỞ ĐẦU
        </p>

        <h2
          className="font-serif text-3xl sm:text-4xl font-normal tracking-tight"
          style={{ color: theme.textPrimary }}
        >
          Chào Đón Yêu Thương
        </h2>

        {/* Golden line divider with heart */}
        <div className="flex items-center justify-center gap-2 pt-1 pb-2">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={REVEAL_TRANSITION}
            className="w-12 h-[1px] origin-right"
            style={{ backgroundColor: theme.accentGold }}
          />
          <Heart className="w-3.5 h-3.5 fill-current" style={{ color: theme.accentGold }} />
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={REVEAL_TRANSITION}
            className="w-12 h-[1px] origin-left"
            style={{ backgroundColor: theme.accentGold }}
          />
        </div>

        <p
          className="font-serif text-sm sm:text-base leading-relaxed max-w-md mx-auto italic opacity-90 px-2"
          style={{ color: theme.textSecondary }}
        >
          “{config.couple.preface || 'Trân trọng kính mời quý khách tới tham dự ngày vui của hai gia đình chúng tôi. Tình yêu bắt đầu từ một ánh nhìn đầu tiên, lớn lên qua từng ngày sẻ chia, đơm hoa và kết trái trong lời thề nguyền bền chặt.'}”
        </p>
      </motion.div>

      {/* Two Families Grid with 3D Tilt & Foil Glare */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 16 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={REVEAL_TRANSITION}
      >
        <Tilt3DCard
          maxTilt={5}
          innerClassName="px-2.5 py-6 sm:px-5 sm:py-7 rounded-2xl relative transition-shadow shadow-sm hover:shadow-md overflow-hidden"
          style={{
            backgroundColor: theme.cardBg,
            border: `1px solid ${theme.cardBorder}`,
          }}
        >
        {/* Subtle Botanical Watermark */}
        {theme.botanicalMotif && (
          <div className="absolute -bottom-6 -right-6 w-24 h-32 pointer-events-none opacity-15 select-none z-0 rotate-[-15deg]">
            <Image
              src={theme.botanicalMotif}
              alt="Family Botanical Watermark"
              fill
              sizes="100px"
              className="object-contain"
            />
          </div>
        )}

        <div className="grid grid-cols-2 gap-x-3 sm:gap-x-5 gap-y-3 items-start text-center relative z-10">
          {/* Vertical gold divider with scroll draw */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={REVEAL_TRANSITION}
            className="absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-[1px] origin-top opacity-50"
            style={{ backgroundColor: theme.accentGold }}
          />

          {/* Row 1: Badges */}
          <div className="min-w-0">
            <span
              className="inline-block text-[12px] sm:text-[13px] font-sans font-bold tracking-[0.18em] uppercase px-3 py-1 rounded-full"
              style={{
                backgroundColor: `${theme.accentGold}18`,
                color: theme.accentGold,
              }}
            >
              NHÀ TRAI
            </span>
          </div>
          <div className="min-w-0">
            <span
              className="inline-block text-[12px] sm:text-[13px] font-sans font-bold tracking-[0.18em] uppercase px-3 py-1 rounded-full"
              style={{
                backgroundColor: `${theme.accentGold}18`,
                color: theme.accentGold,
              }}
            >
              NHÀ GÁI
            </span>
          </div>

          {/* Row 2: Parents */}
          <div
            className="min-w-0 text-[length:clamp(12px,3.35vw,15px)] font-serif space-y-1 leading-snug tracking-[-0.015em] sm:tracking-normal"
            style={{ color: theme.textSecondary }}
          >
            <p className="whitespace-nowrap">Ông: <span className="font-semibold" style={{ color: theme.textPrimary }}>{config.couple.groom.parents.father}</span></p>
            <p className="whitespace-nowrap">Bà: <span className="font-semibold" style={{ color: theme.textPrimary }}>{config.couple.groom.parents.mother}</span></p>
          </div>
          <div
            className="min-w-0 text-[length:clamp(12px,3.35vw,15px)] font-serif space-y-1 leading-snug tracking-[-0.015em] sm:tracking-normal"
            style={{ color: theme.textSecondary }}
          >
            <p className="whitespace-nowrap">Ông: <span className="font-semibold" style={{ color: theme.textPrimary }}>{config.couple.bride.parents.father}</span></p>
            <p className="whitespace-nowrap">Bà: <span className="font-semibold" style={{ color: theme.textPrimary }}>{config.couple.bride.parents.mother}</span></p>
          </div>

          {/* Row 3: Groom & Bride */}
          <div className="min-w-0 pt-1">
            <span className="block text-[11px] sm:text-xs uppercase font-sans font-semibold tracking-[0.16em] opacity-85" style={{ color: theme.accentGold }}>
              {config.couple.groom.familyOrder}
            </span>
            <p className="font-serif text-[length:clamp(14px,3.95vw,18px)] font-bold whitespace-nowrap tracking-[-0.01em] sm:tracking-normal mt-0.5" style={{ color: theme.textPrimary }}>
              {config.couple.groom.fullName}
            </p>
          </div>
          <div className="min-w-0 pt-1">
            <span className="block text-[11px] sm:text-xs uppercase font-sans font-semibold tracking-[0.16em] opacity-85" style={{ color: theme.accentGold }}>
              {config.couple.bride.familyOrder}
            </span>
            <p className="font-serif text-[length:clamp(14px,3.95vw,18px)] font-bold whitespace-nowrap tracking-[-0.01em] sm:tracking-normal mt-0.5" style={{ color: theme.textPrimary }}>
              {config.couple.bride.fullName}
            </p>
          </div>
        </div>
        </Tilt3DCard>
      </motion.div>

      {/* Asymmetric Couple Portraits */}
      <div className="space-y-10">
        {/* Chú Rể (Groom) - Photo on Left, Text on Right */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={REVEAL_TRANSITION}
          className="grid grid-cols-12 gap-3 sm:gap-4 items-center"
        >
          <div className="col-span-7 relative group cursor-pointer">
            <div
              className="relative aspect-[3/4] w-full cathedral-arch overflow-hidden shadow-lg border transition-transform duration-500 group-hover:scale-105"
              style={{ borderColor: `${theme.accentGold}50` }}
            >
              <Image
                src={config.couple.groom.avatar}
                alt={config.couple.groom.name}
                fill
                sizes="(max-width: 500px) 80vw, 400px"
                className="object-cover"
                style={{
                  objectPosition: config.couple.groom.avatarPosition || 'center 20%',
                  transform: config.couple.groom.avatarScale ? `scale(${config.couple.groom.avatarScale})` : undefined,
                  transformOrigin: config.couple.groom.avatarOrigin || 'center 25%',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Rotating Dashed Aura on background */}
            <div
              className="absolute -bottom-2 -left-2 w-20 h-20 rounded-full border border-dashed pointer-events-none opacity-40 -z-10 sm:animate-spin-slow"
              style={{ borderColor: theme.accentGold }}
            />
          </div>

          <div className="col-span-5 min-w-0 space-y-1.5">
            <span
              className={`font-sans text-[9.5px] sm:text-[10px] font-semibold tracking-[0.16em] sm:tracking-[0.2em] uppercase block whitespace-nowrap ${goldTextClass}`}
              style={{ color: theme.accentGold }}
            >
              {config.couple.groom.roleTitle}
            </span>
            <h3
              className="font-serif text-[19px] sm:text-2xl leading-tight font-normal"
              style={{ color: theme.textPrimary }}
            >
              {config.couple.groom.name}
            </h3>
            <p
              className="font-serif italic text-[12px] sm:text-[13px] leading-relaxed opacity-85 pt-1"
              style={{ color: theme.textSecondary }}
            >
              “{config.couple.groom.quote}”
            </p>
          </div>
        </motion.div>

        {/* Central Love Knot */}
        <div className="flex items-center justify-center gap-3 py-1 opacity-75">
          <span className="w-16 h-[1px]" style={{ backgroundColor: theme.accentGold }} />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Heart className="w-4 h-4 fill-current" style={{ color: theme.accentGold }} />
          </motion.div>
          <span className="w-16 h-[1px]" style={{ backgroundColor: theme.accentGold }} />
        </div>

        {/* Cô Dâu (Bride) - Text on Left, Photo on Right */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={REVEAL_TRANSITION}
          className="grid grid-cols-12 gap-3 sm:gap-4 items-center"
        >
          <div className="col-span-5 min-w-0 text-right space-y-1.5">
            <span
              className={`font-sans text-[9.5px] sm:text-[10px] font-semibold tracking-[0.16em] sm:tracking-[0.2em] uppercase block whitespace-nowrap ${goldTextClass}`}
              style={{ color: theme.accentGold }}
            >
              {config.couple.bride.roleTitle}
            </span>
            <h3
              className="font-serif text-[19px] sm:text-2xl leading-tight font-normal"
              style={{ color: theme.textPrimary }}
            >
              {config.couple.bride.name}
            </h3>
            <p
              className="font-serif italic text-[12px] sm:text-[13px] leading-relaxed opacity-85 pt-1"
              style={{ color: theme.textSecondary }}
            >
              “{config.couple.bride.quote}”
            </p>
          </div>

          <div className="col-span-7 relative group cursor-pointer">
            <div
              className="relative aspect-[3/4] w-full cathedral-arch overflow-hidden shadow-lg border transition-transform duration-500 group-hover:scale-105"
              style={{ borderColor: `${theme.accentGold}50` }}
            >
              <Image
                src={config.couple.bride.avatar}
                alt={config.couple.bride.name}
                fill
                sizes="(max-width: 500px) 80vw, 400px"
                className="object-cover"
                style={{
                  objectPosition: config.couple.bride.avatarPosition || 'center 20%',
                  transform: config.couple.bride.avatarScale ? `scale(${config.couple.bride.avatarScale})` : undefined,
                  transformOrigin: config.couple.bride.avatarOrigin || 'center 25%',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Rotating Dashed Aura */}
            <div
              className="absolute -bottom-2 -right-2 w-20 h-20 rounded-full border border-dashed pointer-events-none opacity-40 -z-10 sm:animate-spin-slow"
              style={{ borderColor: theme.accentGold }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
});
FamilyIntro.displayName = 'FamilyIntro';

export default FamilyIntro;
