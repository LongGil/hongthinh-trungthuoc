'use client';

import React from 'react';
import Image from 'next/image';
import {motion} from 'motion/react';
import {WeddingConfig} from '@/src/weddingConfig';
import {ThemeColors} from '@/lib/themes';

interface FamilyIntroProps {
  config: WeddingConfig;
  theme: ThemeColors;
}

export const FamilyIntro: React.FC<FamilyIntroProps> = ({config, theme}) => {
  return (
    <section id="story-intro" className="py-16 px-4 max-w-[500px] mx-auto space-y-14">
      {/* Editorial Preface Header */}
      <div className="text-center space-y-3">
        <p
          className="font-sans text-[11px] font-semibold tracking-[0.25em] uppercase"
          style={{color: theme.accentGold}}
        >
          EDITORIAL PREFACE · LỜI MỞ ĐẦU
        </p>

        <h2
          className="font-serif text-3xl sm:text-4xl font-normal tracking-tight"
          style={{color: theme.textPrimary}}
        >
          Chào Đón Yêu Thương
        </h2>

        {/* Small golden line divider */}
        <div className="flex items-center justify-center gap-2 pt-1 pb-2">
          <span className="w-12 h-[1px]" style={{backgroundColor: theme.accentGold}} />
          <span className="text-xs" style={{color: theme.accentGold}}>✦</span>
          <span className="w-12 h-[1px]" style={{backgroundColor: theme.accentGold}} />
        </div>

        <p
          className="font-serif text-sm sm:text-base leading-relaxed max-w-md mx-auto italic opacity-90 px-2"
          style={{color: theme.textSecondary}}
        >
          “Trân trọng kính mời quý khách tới tham dự ngày vui của hai gia đình chúng tôi. Tình yêu bắt đầu từ một ánh nhìn ngẫu nhiên, lớn lên qua từng ngày sẻ chia dung dị và đơm hoa kết trái trong lời thề nguyền bền chặt trọn vẹn.”
        </p>
      </div>

      {/* Two Families Grid with Hairline Gold Divider */}
      <div
        className="p-6 rounded-2xl relative transition-colors shadow-sm"
        style={{
          backgroundColor: theme.cardBg,
          border: `1px solid ${theme.cardBorder}`,
        }}
      >
        <div className="grid grid-cols-2 gap-4 relative">
          {/* Vertical gold divider */}
          <div
            className="absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-[1px] opacity-40"
            style={{backgroundColor: theme.accentGold}}
          />

          {/* Nhà Trai */}
          <div className="text-center pr-2 space-y-1.5">
            <span
              className="inline-block text-[10px] font-sans font-semibold tracking-[0.2em] uppercase px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: `${theme.accentGold}18`,
                color: theme.accentGold,
              }}
            >
              NHÀ TRAI
            </span>
            <div className="text-xs font-serif pt-1 space-y-0.5" style={{color: theme.textSecondary}}>
              <p>Ông: <span className="font-semibold" style={{color: theme.textPrimary}}>{config.couple.groom.parents.father}</span></p>
              <p>Bà: <span className="font-semibold" style={{color: theme.textPrimary}}>{config.couple.groom.parents.mother}</span></p>
            </div>
            <div className="pt-2">
              <span className="text-[10px] uppercase font-sans tracking-widest opacity-75" style={{color: theme.accentGold}}>
                {config.couple.groom.familyOrder}
              </span>
              <p className="font-serif text-sm font-bold" style={{color: theme.textPrimary}}>
                {config.couple.groom.fullName}
              </p>
            </div>
          </div>

          {/* Nhà Gái */}
          <div className="text-center pl-2 space-y-1.5">
            <span
              className="inline-block text-[10px] font-sans font-semibold tracking-[0.2em] uppercase px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: `${theme.accentGold}18`,
                color: theme.accentGold,
              }}
            >
              NHÀ GÁI
            </span>
            <div className="text-xs font-serif pt-1 space-y-0.5" style={{color: theme.textSecondary}}>
              <p>Ông: <span className="font-semibold" style={{color: theme.textPrimary}}>{config.couple.bride.parents.father}</span></p>
              <p>Bà: <span className="font-semibold" style={{color: theme.textPrimary}}>{config.couple.bride.parents.mother}</span></p>
            </div>
            <div className="pt-2">
              <span className="text-[10px] uppercase font-sans tracking-widest opacity-75" style={{color: theme.accentGold}}>
                {config.couple.bride.familyOrder}
              </span>
              <p className="font-serif text-sm font-bold" style={{color: theme.textPrimary}}>
                {config.couple.bride.fullName}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Asymmetric Couple Portraits */}
      <div className="space-y-12">
        {/* Chú Rể (Groom) - Photo on Left, Text on Right */}
        <div className="grid grid-cols-12 gap-4 items-center">
          <div className="col-span-5 relative">
            <div
              className="relative aspect-[3/4] w-full cathedral-arch overflow-hidden shadow-lg border"
              style={{borderColor: `${theme.accentGold}40`}}
            >
              <Image
                src={config.couple.groom.avatar}
                alt={config.couple.groom.name}
                fill
                sizes="(max-width: 500px) 45vw, 200px"
                className="object-cover"
              />
            </div>
            {/* Delicate decorative frame accent */}
            <div
              className="absolute -bottom-2 -left-2 w-16 h-16 cathedral-arch border pointer-events-none opacity-40 -z-10"
              style={{borderColor: theme.accentGold}}
            />
          </div>

          <div className="col-span-7 pl-1 space-y-1.5">
            <span
              className="font-sans text-[10px] font-semibold tracking-[0.22em] uppercase block"
              style={{color: theme.accentGold}}
            >
              {config.couple.groom.roleTitle}
            </span>
            <h3
              className="font-serif text-xl sm:text-2xl font-normal"
              style={{color: theme.textPrimary}}
            >
              {config.couple.groom.name}
            </h3>
            <p
              className="font-serif italic text-xs leading-relaxed opacity-90 pt-1"
              style={{color: theme.textSecondary}}
            >
              “{config.couple.groom.quote}”
            </p>
          </div>
        </div>

        {/* Cô Dâu (Bride) - Text on Left, Photo on Right */}
        <div className="grid grid-cols-12 gap-4 items-center">
          <div className="col-span-7 pr-1 text-right space-y-1.5 order-2 sm:order-1">
            <span
              className="font-sans text-[10px] font-semibold tracking-[0.22em] uppercase block"
              style={{color: theme.accentGold}}
            >
              {config.couple.bride.roleTitle}
            </span>
            <h3
              className="font-serif text-xl sm:text-2xl font-normal"
              style={{color: theme.textPrimary}}
            >
              {config.couple.bride.name}
            </h3>
            <p
              className="font-serif italic text-xs leading-relaxed opacity-90 pt-1"
              style={{color: theme.textSecondary}}
            >
              “{config.couple.bride.quote}”
            </p>
          </div>

          <div className="col-span-5 relative order-1 sm:order-2">
            <div
              className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden shadow-lg border"
              style={{borderColor: `${theme.accentGold}40`}}
            >
              <Image
                src={config.couple.bride.avatar}
                alt={config.couple.bride.name}
                fill
                sizes="(max-width: 500px) 45vw, 200px"
                className="object-cover"
              />
            </div>
            {/* Delicate decorative frame accent */}
            <div
              className="absolute -top-2 -right-2 w-16 h-16 rounded-2xl border pointer-events-none opacity-40 -z-10"
              style={{borderColor: theme.accentGold}}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FamilyIntro;
