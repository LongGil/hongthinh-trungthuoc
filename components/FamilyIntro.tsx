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
          innerClassName="p-6 rounded-2xl relative transition-shadow shadow-sm hover:shadow-md overflow-hidden"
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

        <div className="grid grid-cols-2 gap-4 relative z-10">
          {/* Vertical gold divider with scroll draw */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={REVEAL_TRANSITION}
            className="absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-[1px] origin-top opacity-50"
            style={{ backgroundColor: theme.accentGold }}
          />

          {/* Nhà Trai */}
          <div className="text-center pr-2 space-y-1.5">
            <span
              className="inline-block text-[10px] font-sans font-semibold tracking-[0.2em] uppercase px-2.5 py-0.5 rounded-full"
              style={{
                backgroundColor: `${theme.accentGold}18`,
                color: theme.accentGold,
              }}
            >
              NHÀ TRAI
            </span>
            <div className="text-xs font-serif pt-1 space-y-0.5" style={{ color: theme.textSecondary }}>
              <p>Ông: <span className="font-semibold" style={{ color: theme.textPrimary }}>{config.couple.groom.parents.father}</span></p>
              <p>Bà: <span className="font-semibold" style={{ color: theme.textPrimary }}>{config.couple.groom.parents.mother}</span></p>
            </div>
            <div className="pt-2">
              <span className="text-[10px] uppercase font-sans tracking-widest opacity-75" style={{ color: theme.accentGold }}>
                {config.couple.groom.familyOrder}
              </span>
              <p className="font-serif text-sm font-bold" style={{ color: theme.textPrimary }}>
                {config.couple.groom.fullName}
              </p>
            </div>
          </div>

          {/* Nhà Gái */}
          <div className="text-center pl-2 space-y-1.5">
            <span
              className="inline-block text-[10px] font-sans font-semibold tracking-[0.2em] uppercase px-2.5 py-0.5 rounded-full"
              style={{
                backgroundColor: `${theme.accentGold}18`,
                color: theme.accentGold,
              }}
            >
              NHÀ GÁI
            </span>
            <div className="text-xs font-serif pt-1 space-y-0.5" style={{ color: theme.textSecondary }}>
              <p>Ông: <span className="font-semibold" style={{ color: theme.textPrimary }}>{config.couple.bride.parents.father}</span></p>
              <p>Bà: <span className="font-semibold" style={{ color: theme.textPrimary }}>{config.couple.bride.parents.mother}</span></p>
            </div>
            <div className="pt-2">
              <span className="text-[10px] uppercase font-sans tracking-widest opacity-75" style={{ color: theme.accentGold }}>
                {config.couple.bride.familyOrder}
              </span>
              <p className="font-serif text-sm font-bold" style={{ color: theme.textPrimary }}>
                {config.couple.bride.fullName}
              </p>
            </div>
          </div>
        </div>
        </Tilt3DCard>
      </motion.div>

      {/* Asymmetric Couple Portraits */}
      <div className="space-y-12">
        {/* Chú Rể (Groom) - Photo on Left, Text on Right */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={REVEAL_TRANSITION}
          className="grid grid-cols-12 gap-4 items-center"
        >
          <div className="col-span-5 relative group cursor-pointer">
            <div
              className="relative aspect-[3/4] w-full cathedral-arch overflow-hidden shadow-lg border transition-transform duration-500 group-hover:scale-105"
              style={{ borderColor: `${theme.accentGold}50` }}
            >
              <Image
                src={config.couple.groom.avatar}
                alt={config.couple.groom.name}
                fill
                sizes="(max-width: 500px) 45vw, 200px"
                className="object-cover"
                style={{ objectPosition: config.couple.groom.avatarPosition || 'center 20%' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Rotating Dashed Aura on background */}
            <div
              className="absolute -bottom-2 -left-2 w-16 h-16 rounded-full border border-dashed pointer-events-none opacity-40 -z-10 sm:animate-spin-slow"
              style={{ borderColor: theme.accentGold }}
            />
          </div>

          <div className="col-span-7 pl-1 space-y-1.5">
            <span
              className={`font-sans text-[10px] font-semibold tracking-[0.22em] uppercase block ${goldTextClass}`}
              style={{ color: theme.accentGold }}
            >
              {config.couple.groom.roleTitle}
            </span>
            <h3
              className="font-serif text-xl sm:text-2xl font-normal"
              style={{ color: theme.textPrimary }}
            >
              {config.couple.groom.name}
            </h3>
            <p
              className="font-serif italic text-xs leading-relaxed opacity-85 pt-1"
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
          className="grid grid-cols-12 gap-4 items-center"
        >
          <div className="col-span-7 pr-1 text-right space-y-1.5">
            <span
              className={`font-sans text-[10px] font-semibold tracking-[0.22em] uppercase block ${goldTextClass}`}
              style={{ color: theme.accentGold }}
            >
              {config.couple.bride.roleTitle}
            </span>
            <h3
              className="font-serif text-xl sm:text-2xl font-normal"
              style={{ color: theme.textPrimary }}
            >
              {config.couple.bride.name}
            </h3>
            <p
              className="font-serif italic text-xs leading-relaxed opacity-85 pt-1"
              style={{ color: theme.textSecondary }}
            >
              “{config.couple.bride.quote}”
            </p>
          </div>

          <div className="col-span-5 relative group cursor-pointer">
            <div
              className="relative aspect-[3/4] w-full cathedral-arch overflow-hidden shadow-lg border transition-transform duration-500 group-hover:scale-105"
              style={{ borderColor: `${theme.accentGold}50` }}
            >
              <Image
                src={config.couple.bride.avatar}
                alt={config.couple.bride.name}
                fill
                sizes="(max-width: 500px) 45vw, 200px"
                className="object-cover"
                style={{ objectPosition: config.couple.bride.avatarPosition || 'center 20%' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Rotating Dashed Aura */}
            <div
              className="absolute -bottom-2 -right-2 w-16 h-16 rounded-full border border-dashed pointer-events-none opacity-40 -z-10 sm:animate-spin-slow"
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
