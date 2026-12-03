'use client';

import React, {useState, useEffect, useRef} from 'react';
import Image from 'next/image';
import {motion, AnimatePresence} from 'motion/react';
import {Mail, Heart, Music, Edit3, Check} from 'lucide-react';
import {WeddingConfig} from '@/src/weddingConfig';
import {ThemeColors} from '@/lib/themes';
import {
  Tilt3DCard,
  requestDeviceOrientationPermission,
  needsIosGyroPermission,
  subscribeGyroStatus,
  getGyroSnapshot,
} from '@/components/Tilt3DCard';

interface CoverGateProps {
  config: WeddingConfig;
  theme: ThemeColors;
  guestName: string;
  onStartOpen?: () => void;
  onOpen: () => void;
  onUpdateGuestName: (newName: string) => void;
  isOpen: boolean;
}

const emptySubscribe = () => () => {};

export const CoverGate: React.FC<CoverGateProps> = ({
  config,
  theme,
  guestName,
  onStartOpen,
  onOpen,
  onUpdateGuestName,
  isOpen,
}) => {
  const mounted = React.useSyncExternalStore(emptySubscribe, () => true, () => false);
  React.useSyncExternalStore(subscribeGyroStatus, getGyroSnapshot, () => 'false:false');
  const [gyroCheckReady, setGyroCheckReady] = useState(false);
  const [isEditingGuest, setIsEditingGuest] = useState(false);
  const [tempName, setTempName] = useState(guestName);
  const [prevGuestName, setPrevGuestName] = useState(guestName);
  const [isCeremonyOpening, setIsCeremonyOpening] = useState(false);
  const isOpeningLockRef = useRef(false);
  const goldTextClass = theme.isGoldFoil
    ? theme.isDark
      ? 'gold-foil-text-dark'
      : 'gold-foil-text'
    : '';
  const darkFoilClass = theme.isGoldFoil ? 'gold-foil-text-dark' : '';

  useEffect(() => {
    const timer = setTimeout(() => setGyroCheckReady(true), 450);
    return () => clearTimeout(timer);
  }, []);

  if (prevGuestName !== guestName) {
    setPrevGuestName(guestName);
    setTempName(guestName);
  }

  // Lock background scroll when cover gate is active; defer unlock until exit slide finishes
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }

    const fallbackTimer = setTimeout(() => {
      document.body.style.overflow = '';
    }, 700);

    return () => {
      clearTimeout(fallbackTimer);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempName.trim()) {
      onUpdateGuestName(tempName.trim());
    }
    setIsEditingGuest(false);
  };

  const handleCeremonialTrigger = async () => {
    if (isCeremonyOpening || isOpeningLockRef.current) return;
    isOpeningLockRef.current = true;
    onStartOpen?.();

    if (needsIosGyroPermission()) {
      await Promise.race([
        requestDeviceOrientationPermission(),
        new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 3500)),
      ]);
    }

    setIsCeremonyOpening(true);

    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate([25, 40, 25]);
      } catch {
        // ignore
      }
    }

    setTimeout(() => {
      onOpen();
      setIsCeremonyOpening(false);
      isOpeningLockRef.current = false;
    }, 900);
  };

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = '';
      }}
    >
      {!isOpen && (
        <motion.div
          key="cover-gate"
          initial={{opacity: 1, y: 0}}
          exit={{
            opacity: 0,
            y: -28,
            transition: {duration: 0.55, ease: [0.22, 1, 0.36, 1]},
          }}
          className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 will-change-[transform,opacity] ${
            isCeremonyOpening ? 'overflow-hidden' : 'overflow-y-auto'
          }`}
          style={{
            position: 'fixed',
            backgroundColor: theme.bg,
            backgroundImage: theme.watercolorBg,
          }}
        >
          {/* Preload Hero Image silently in background after CoverGate mounts */}
          {mounted && config.couple.heroImage && (
            <div
              className="fixed -z-50 w-px h-px overflow-hidden opacity-0 pointer-events-none"
              aria-hidden="true"
            >
              <Image
                src={config.couple.heroImage}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 600px"
              />
            </div>
          )}

          {/* Floating Gold Dust & Petals Simulation (GPU-optimized) */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            {[...Array(6)].map((_, i) => {
              const leftPos = (i * 16 + 8) % 94;
              const duration = 10 + (i % 3) * 2.5;
              const delay = i * 0.9;
              const size = i % 2 === 0 ? 12 : 9;
              const isPetal = i % 2 === 0;

              return (
                <div
                  key={i}
                  className="absolute -top-6 animate-drift pointer-events-none select-none"
                  style={{
                    left: `${leftPos}%`,
                    animationDuration: `${duration}s`,
                    animationDelay: `${delay}s`,
                    opacity: 0.65,
                  }}
                >
                  {isPetal ? (
                    <span
                      style={{
                        fontSize: `${size}px`,
                        color: theme.accentGold,
                      }}
                    >
                      🌸
                    </span>
                  ) : (
                    <span
                      style={{
                        fontSize: `${size}px`,
                        color: theme.accentGold,
                      }}
                    >
                      ♥
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Ambient Lighting Vignette */}
          <div
            className="absolute inset-0 pointer-events-none opacity-45"
            style={{
              background: `radial-gradient(circle at 50% 38%, ${theme.accentRose}38 0%, transparent 72%)`,
            }}
          />

          {/* Main Invitation Envelope Card with 3D Tilt */}
          <Tilt3DCard
            alwaysActive={true}
            idleFloat={true}
            disabled={isCeremonyOpening || isEditingGuest}
            maxTilt={6}
            className="w-full max-w-[440px] my-auto z-10"
          >
            <div className="relative w-full">
              {/* 3D Origami Triangular Top V-Flap (unfolds 175° upward on open) */}
              <motion.div
                initial={false}
                animate={
                  isCeremonyOpening
                    ? {rotateX: 175, y: -6, opacity: 0.22}
                    : {rotateX: 0, y: 0, opacity: 0.92}
                }
                transition={{duration: 0.56, delay: isCeremonyOpening ? 0.14 : 0, ease: [0.22, 1, 0.36, 1]}}
                className="absolute -top-px left-0 right-0 h-20 sm:h-24 pointer-events-none z-20"
                style={{
                  transformOrigin: 'top center',
                  perspective: 1100,
                }}
              >
                <svg viewBox="0 0 440 96" preserveAspectRatio="none" className="w-full h-full drop-shadow-xs">
                  <polygon
                    points="2,0 438,0 220,86"
                    fill={theme.cardBg}
                    fillOpacity="0.12"
                  />
                  <polyline
                    points="4,2 220,86 436,2"
                    fill="none"
                    stroke={theme.accentGold}
                    strokeWidth="1.3"
                    strokeOpacity="0.55"
                  />
                  <polyline
                    points="18,2 220,76 422,2"
                    fill="none"
                    stroke={theme.accentGold}
                    strokeWidth="0.7"
                    strokeOpacity="0.3"
                    strokeDasharray="3 3"
                  />
                </svg>
              </motion.div>

              <motion.div
                initial={{opacity: 0, scale: 0.95, y: 24}}
                animate={
                  isCeremonyOpening
                    ? {
                        y: -36,
                        scale: 1.02,
                        transition: {duration: 0.62, delay: 0.28, ease: [0.22, 1, 0.36, 1]},
                      }
                    : {opacity: 1, scale: 1, y: 0}
                }
                transition={{duration: 0.65, ease: 'easeOut'}}
                className={`relative w-full rounded-2xl p-6 sm:p-8 text-center shadow-2xl z-10 paper-texture overflow-hidden ${
                  theme.isDark ? 'paper-texture-dark' : ''
                }`}
                style={{
                  backgroundColor: theme.cardBg,
                  backgroundImage: theme.watercolorBg,
                  border: `1.5px solid ${theme.accentGold}`,
                  boxShadow: `0 22px 55px -10px rgba(0,0,0,0.18), 0 0 0 1px ${theme.accentGold}40, inset 0 0 0 4px ${theme.cardBg}, inset 0 0 0 5px ${theme.accentGold}30`,
                }}
              >
                {/* Origami Lower Envelope Pocket Crease Lines */}
                <motion.div
                  initial={false}
                  animate={
                    isCeremonyOpening
                      ? {y: 14, opacity: 0.1}
                      : {y: 0, opacity: 0.32}
                  }
                  transition={{duration: 0.55, ease: [0.22, 1, 0.36, 1]}}
                  className="absolute inset-x-0 bottom-0 h-32 pointer-events-none z-0"
                >
                  <svg viewBox="0 0 440 128" preserveAspectRatio="none" className="w-full h-full">
                    <line x1="0" y1="128" x2="175" y2="28" stroke={theme.accentGold} strokeWidth="0.9" />
                    <line x1="440" y1="128" x2="265" y2="28" stroke={theme.accentGold} strokeWidth="0.9" />
                    <line x1="0" y1="128" x2="440" y2="128" stroke={theme.accentGold} strokeWidth="1" />
                  </svg>
                </motion.div>
            {/* Top-Right Corner Botanical Motif Accent */}
            {theme.botanicalMotif && (
              <div className="absolute top-2 right-2 w-20 h-28 pointer-events-none opacity-80 select-none z-0 rotate-12 overflow-hidden">
                <Image
                  src={theme.botanicalMotif}
                  alt={`${theme.label} Botanical Motif`}
                  fill
                  sizes="100px"
                  className="object-contain object-top-right"
                  priority
                />
              </div>
            )}

            {/* 3D Envelope Flap Visual on Top when opening */}
            <motion.div
              initial={false}
              animate={
                isCeremonyOpening
                  ? {rotateX: -160, opacity: 0.2, y: -20}
                  : {rotateX: 0, opacity: 1, y: 0}
              }
              transition={{duration: 0.6, ease: 'easeInOut'}}
              className="absolute -top-3 left-4 right-4 h-6 rounded-t-xl pointer-events-none border-t border-x"
              style={{
                transformOrigin: 'top center',
                perspective: 1000,
                backgroundColor: `${theme.accentGold}15`,
                borderColor: `${theme.accentGold}40`,
              }}
            />

            {/* Corner Flourishes (Top-Left) */}
            <div className="absolute top-2.5 left-2.5 w-7 h-7 pointer-events-none opacity-80">
              <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                <path
                  d="M2 14 C 2 6, 6 2, 14 2 M2 2 L 6 6 M8 2 C 8 8, 8 8, 2 8"
                  stroke={theme.accentGold}
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <circle cx="2" cy="2" r="1.5" fill={theme.accentGold} />
              </svg>
            </div>

            {/* Corner Flourishes (Top-Right) */}
            <div className="absolute top-2.5 right-2.5 w-7 h-7 pointer-events-none opacity-80">
              <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                <path
                  d="M30 14 C 30 6, 26 2, 18 2 M30 2 L 26 6 M24 2 C 24 8, 24 8, 30 8"
                  stroke={theme.accentGold}
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <circle cx="30" cy="2" r="1.5" fill={theme.accentGold} />
              </svg>
            </div>

            {/* Corner Flourishes (Bottom-Left) */}
            <div className="absolute bottom-2.5 left-2.5 w-7 h-7 pointer-events-none opacity-80">
              <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                <path
                  d="M2 18 C 2 26, 6 30, 14 30 M2 30 L 6 26 M8 30 C 8 24, 8 24, 2 24"
                  stroke={theme.accentGold}
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <circle cx="2" cy="30" r="1.5" fill={theme.accentGold} />
              </svg>
            </div>

            {/* Corner Flourishes (Bottom-Right) */}
            <div className="absolute bottom-2.5 right-2.5 w-7 h-7 pointer-events-none opacity-80">
              <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                <path
                  d="M30 18 C 30 26, 26 30, 18 30 M30 30 L 26 26 M24 30 C 24 24, 24 24, 30 24"
                  stroke={theme.accentGold}
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <circle cx="30" cy="30" r="1.5" fill={theme.accentGold} />
              </svg>
            </div>

            {/* Eyebrow Header */}
            <div className="space-y-1.5 pt-2">
              <p
                className={`font-sans text-[11px] font-semibold tracking-[0.24em] uppercase ${goldTextClass}`}
                style={{color: theme.accentGold}}
              >
                {config.couple.coverDateTag}
              </p>

              {/* Heart and delicate dividers */}
              <div className="flex items-center justify-center gap-3 py-0.5">
                <span className="h-[1px] w-10 opacity-60" style={{backgroundColor: theme.accentGold}} />
                <motion.div
                  animate={{scale: [1, 1.25, 1]}}
                  transition={{duration: 1.8, repeat: Infinity, ease: 'easeInOut'}}
                >
                  <Heart
                    className="w-3.5 h-3.5 fill-current opacity-85"
                    style={{color: theme.accentGold}}
                  />
                </motion.div>
                <span className="h-[1px] w-10 opacity-60" style={{backgroundColor: theme.accentGold}} />
              </div>

              <h2
                className="font-sans text-[12px] font-semibold tracking-[0.2em] uppercase"
                style={{color: theme.textSecondary}}
              >
                WEDDING INVITATION
              </h2>

              {/* Date Capsule */}
              <div className="pt-1">
                <span
                  className="inline-block px-4 py-0.5 text-xs font-serif font-semibold tracking-widest rounded-full shadow-sm"
                  style={{
                    backgroundColor: `${theme.accentGold}18`,
                    color: theme.accentGold,
                    border: `1px solid ${theme.accentGold}45`,
                  }}
                >
                  <span className={goldTextClass}>{config.couple.coverDateFormatted}</span>
                </span>
              </div>
            </div>

            {/* Couple Names */}
            <div className="relative z-10 py-4 space-y-1">
              <h1
                className="font-serif text-3xl sm:text-4xl font-normal tracking-wide drop-shadow-xs"
                style={{
                  color: theme.textPrimary,
                  textShadow: theme.isDark
                    ? '0 2px 10px rgba(0,0,0,0.8)'
                    : `0 0 16px ${theme.cardBg}, 0 0 4px ${theme.cardBg}`,
                }}
              >
                {config.couple.groom.name}
              </h1>
              <div className="py-0.5">
                <span
                  className={`inline-block font-script text-2xl italic px-1 ${goldTextClass}`}
                  style={{
                    color: theme.accentGold,
                    textShadow: theme.isGoldFoil
                      ? 'none'
                      : theme.isDark
                        ? '0 0 10px rgba(0,0,0,0.8)'
                        : `0 0 10px ${theme.cardBg}`,
                  }}
                >
                  &
                </span>
              </div>
              <h1
                className="font-serif text-3xl sm:text-4xl font-normal tracking-wide drop-shadow-xs"
                style={{
                  color: theme.textPrimary,
                  textShadow: theme.isDark
                    ? '0 2px 10px rgba(0,0,0,0.8)'
                    : `0 0 16px ${theme.cardBg}, 0 0 4px ${theme.cardBg}`,
                }}
              >
                {config.couple.bride.name}
              </h1>
            </div>

            {/* 3D Realistic Burgundy Wax Seal with Golden Emboss & Crack Animation */}
            <div className="relative z-10 my-2 flex justify-center">
              <button
                type="button"
                onClick={handleCeremonialTrigger}
                aria-label="Mở thiệp mời cưới"
                className="group relative cursor-pointer focus:outline-none transition-transform hover:scale-105 active:scale-95"
              >
                {/* Botanical sprig tucked behind 3D wax seal */}
                {theme.botanicalMotif && (
                  <motion.div
                    initial={{opacity: 0, scale: 0.8, rotate: -25}}
                    animate={{opacity: 0.95, scale: 1, rotate: -20}}
                    transition={{duration: 0.8, delay: 0.2}}
                    className="absolute -top-12 -left-10 w-24 h-32 pointer-events-none select-none z-0 drop-shadow-xs group-hover:rotate-[-24deg] group-hover:scale-105 transition-transform duration-300"
                  >
                    <Image
                      src={theme.botanicalMotif}
                      alt="Botanical Sprig"
                      fill
                      sizes="100px"
                      className="object-contain"
                    />
                  </motion.div>
                )}

                {/* Ambient pulse effect behind wax seal */}
                <div
                  className={`absolute inset-0 rounded-full blur-md transition-opacity ${
                    isCeremonyOpening ? 'scale-150 opacity-100' : 'animate-pulse opacity-60'
                  }`}
                  style={{backgroundColor: isCeremonyOpening ? theme.accentGold : `${theme.waxPrimary}80`}}
                />

                {/* Ceremonial Gold Shockwave Wave */}
                {isCeremonyOpening && (
                  <motion.div
                    initial={{scale: 0.8, opacity: 1}}
                    animate={{scale: 2.8, opacity: 0}}
                    transition={{duration: 0.75, ease: 'easeOut'}}
                    className="absolute inset-0 rounded-full pointer-events-none z-20"
                    style={{
                      border: `2px solid ${theme.accentGold}`,
                      boxShadow: `0 0 20px ${theme.accentGold}`,
                    }}
                  />
                )}

                {/* 360-Degree Ceremonial Flower & Sparkle Burst */}
                {isCeremonyOpening && (
                  <div className="absolute inset-0 pointer-events-none z-30 flex items-center justify-center">
                    {[...Array(10)].map((_, idx) => {
                      const angle = (idx / 10) * 2 * Math.PI;
                      const distance = 80 + (idx % 3) * 28;
                      const x = Math.cos(angle) * distance;
                      const y = Math.sin(angle) * distance;
                      const isFlower = idx % 2 === 0;
                      return (
                        <motion.span
                          key={idx}
                          initial={{x: 0, y: 0, opacity: 1, scale: 0.4, rotate: 0}}
                          animate={{
                            x,
                            y,
                            opacity: [1, 1, 0],
                            scale: [0.4, 1.2, 0.3],
                            rotate: 180 + idx * 36,
                          }}
                          transition={{duration: 0.65, ease: 'easeOut'}}
                          className="absolute text-xs sm:text-sm select-none will-change-transform"
                          style={{
                            color: theme.accentGold,
                          }}
                        >
                          {isFlower ? '🌸' : '♥'}
                        </motion.span>
                      );
                    })}
                  </div>
                )}

                {/* Wax Seal Body: Intact -> Splits into Left & Right Halves on Click */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                  {!isCeremonyOpening ? (
                    <div
                      className="relative w-full h-full rounded-full flex items-center justify-center transition-transform duration-300"
                      style={{
                        backgroundColor: theme.waxPrimary,
                        background: `radial-gradient(circle at 35% 30%, ${theme.waxSecondary} 0%, ${theme.waxPrimary} 70%, #200407 100%)`,
                        boxShadow: `0 14px 28px -4px rgba(0,0,0,0.35), 0 4px 10px rgba(0,0,0,0.25), inset 0 2px 4px rgba(255,255,255,0.35), inset 0 -3px 8px rgba(0,0,0,0.6)`,
                        border: `1.5px solid ${theme.accentGold}60`,
                      }}
                    >
                      <div
                        className="w-[84%] h-[84%] rounded-full flex flex-col items-center justify-center text-center p-2"
                        style={{
                          border: `1.5px dashed ${theme.accentGold}80`,
                          boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.5), 0 1px 2px rgba(255,255,255,0.2)',
                        }}
                      >
                        <span
                          className={`font-serif text-base sm:text-lg font-bold tracking-widest select-none ${
                            darkFoilClass || 'text-[#E5C07B]'
                          }`}
                          style={
                            theme.isGoldFoil
                              ? {textShadow: 'none'}
                              : {
                                  textShadow:
                                    '0 1px 2px rgba(0,0,0,0.7), 0 -1px 0 rgba(255,255,255,0.2)',
                                }
                          }
                        >
                          {config.couple.waxSeal?.textTop ||
                            config.couple.monogramFull?.split(' ')[0] ||
                            'T&H'}
                        </span>
                        <span
                          className={`font-sans text-[8px] sm:text-[9px] font-semibold tracking-[0.25em] uppercase opacity-95 mt-0.5 select-none ${
                            darkFoilClass || 'text-[#E5C07B]'
                          }`}
                          style={
                            theme.isGoldFoil
                              ? {textShadow: 'none'}
                              : {textShadow: '0 1px 2px rgba(0,0,0,0.7)'}
                          }
                        >
                          {config.couple.waxSeal?.textBottom ||
                            config.couple.monogramFull?.split(' ').slice(1).join(' ') ||
                            'FOREVER'}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Golden Crack Flash Line */}
                      <motion.div
                        initial={{scaleY: 0, opacity: 1}}
                        animate={{scaleY: 1.25, opacity: [1, 1, 0]}}
                        transition={{duration: 0.42, ease: 'easeOut'}}
                        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] rounded-full z-30 pointer-events-none"
                        style={{
                          backgroundColor: '#FFF5D6',
                          boxShadow: `0 0 12px ${theme.accentGold}`,
                        }}
                      />

                      {/* Left Split Half */}
                      <motion.div
                        initial={{x: 0, y: 0, rotate: 0, opacity: 1}}
                        animate={{x: -42, y: 8, rotate: -22, opacity: 0}}
                        transition={{duration: 0.48, ease: [0.22, 1, 0.36, 1]}}
                        className="absolute inset-0 rounded-full flex items-center justify-center pointer-events-none"
                        style={{
                          clipPath: 'polygon(0% 0%, 53% 0%, 46% 26%, 55% 52%, 45% 76%, 52% 100%, 0% 100%)',
                          backgroundColor: theme.waxPrimary,
                          background: `radial-gradient(circle at 35% 30%, ${theme.waxSecondary} 0%, ${theme.waxPrimary} 70%, #200407 100%)`,
                          border: `1.5px solid ${theme.accentGold}60`,
                        }}
                      >
                        <div
                          className="w-[84%] h-[84%] rounded-full flex flex-col items-center justify-center text-center p-2"
                          style={{
                            border: `1.5px dashed ${theme.accentGold}80`,
                          }}
                        >
                          <span
                            className={`font-serif text-base sm:text-lg font-bold tracking-widest select-none ${
                              darkFoilClass || 'text-[#E5C07B]'
                            }`}
                          >
                            {config.couple.waxSeal?.textTop ||
                              config.couple.monogramFull?.split(' ')[0] ||
                              'T&H'}
                          </span>
                          <span
                            className={`font-sans text-[8px] sm:text-[9px] font-semibold tracking-[0.25em] uppercase opacity-95 mt-0.5 select-none ${
                              darkFoilClass || 'text-[#E5C07B]'
                            }`}
                          >
                            {config.couple.waxSeal?.textBottom ||
                              config.couple.monogramFull?.split(' ').slice(1).join(' ') ||
                              'FOREVER'}
                          </span>
                        </div>
                      </motion.div>

                      {/* Right Split Half */}
                      <motion.div
                        initial={{x: 0, y: 0, rotate: 0, opacity: 1}}
                        animate={{x: 42, y: 8, rotate: 22, opacity: 0}}
                        transition={{duration: 0.48, ease: [0.22, 1, 0.36, 1]}}
                        className="absolute inset-0 rounded-full flex items-center justify-center pointer-events-none"
                        style={{
                          clipPath: 'polygon(53% 0%, 100% 0%, 100% 100%, 52% 100%, 45% 76%, 55% 52%, 46% 26%)',
                          backgroundColor: theme.waxPrimary,
                          background: `radial-gradient(circle at 35% 30%, ${theme.waxSecondary} 0%, ${theme.waxPrimary} 70%, #200407 100%)`,
                          border: `1.5px solid ${theme.accentGold}60`,
                        }}
                      >
                        <div
                          className="w-[84%] h-[84%] rounded-full flex flex-col items-center justify-center text-center p-2"
                          style={{
                            border: `1.5px dashed ${theme.accentGold}80`,
                          }}
                        >
                          <span
                            className={`font-serif text-base sm:text-lg font-bold tracking-widest select-none ${
                              darkFoilClass || 'text-[#E5C07B]'
                            }`}
                          >
                            {config.couple.waxSeal?.textTop ||
                              config.couple.monogramFull?.split(' ')[0] ||
                              'T&H'}
                          </span>
                          <span
                            className={`font-sans text-[8px] sm:text-[9px] font-semibold tracking-[0.25em] uppercase opacity-95 mt-0.5 select-none ${
                              darkFoilClass || 'text-[#E5C07B]'
                            }`}
                          >
                            {config.couple.waxSeal?.textBottom ||
                              config.couple.monogramFull?.split(' ').slice(1).join(' ') ||
                              'FOREVER'}
                          </span>
                        </div>
                      </motion.div>
                    </>
                  )}
                </div>
              </button>
            </div>

            {/* Floral Divider */}
            <div className="relative z-10 flex items-center justify-center gap-2 py-2">
              <span className="h-[1px] w-12 opacity-35" style={{backgroundColor: theme.accentGold}} />
              <div className="flex gap-1.5 text-[10px]" style={{color: theme.accentGold}}>
                <span>✿</span>
                <span className="scale-125">✿</span>
                <span>✿</span>
              </div>
              <span className="h-[1px] w-12 opacity-35" style={{backgroundColor: theme.accentGold}} />
            </div>

            {/* Personalized Guest Invitation Box */}
            <div
              className="relative z-10 mt-2 mb-4 p-4 rounded-xl sm:backdrop-blur-xs shadow-2xs"
              style={{
                backgroundColor: theme.isDark ? 'rgba(21, 30, 49, 0.92)' : 'rgba(255, 253, 249, 0.92)',
                border: `1px solid ${theme.cardBorder}`,
              }}
            >
              <p
                className="font-serif italic text-base sm:text-lg"
                style={{color: theme.textSecondary}}
              >
                Trân trọng kính mời
              </p>

              {isEditingGuest ? (
                <form onSubmit={handleSaveName} className="mt-2 flex items-center justify-center gap-2">
                  <input
                    type="text"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    placeholder="Nhập tên khách mời..."
                    className="px-3 py-1 text-sm rounded-lg border text-center font-serif font-semibold focus:outline-none focus:ring-1"
                    style={{
                      backgroundColor: theme.bg,
                      color: theme.textPrimary,
                      borderColor: theme.accentGold,
                    }}
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="p-1.5 rounded-lg text-white"
                    style={{backgroundColor: theme.accentGold}}
                    title="Lưu"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </form>
              ) : (
                <div className="mt-1 flex items-center justify-center gap-2 group">
                  <h3
                    suppressHydrationWarning
                    className="font-serif text-lg sm:text-xl font-bold tracking-tight"
                    style={{color: theme.textPrimary}}
                  >
                    {(mounted && guestName) || config.rsvpConfig.defaultGuestName}
                  </h3>
                  <button
                    onClick={() => setIsEditingGuest(true)}
                    className="opacity-50 hover:opacity-100 p-1 rounded-full transition-opacity cursor-pointer"
                    title="Đổi tên khách mời"
                    style={{color: theme.accentGold}}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <p
                className="text-[12px] sm:text-[13px] leading-relaxed mt-2 opacity-85"
                style={{color: theme.textSecondary}}
              >
                {config.couple.invitationSubtext ||
                  'Tới dự hôn lễ và chung vui cùng đôi uyên ương trong ngày hạnh phúc viên mãn'}
              </p>
            </div>

            {/* Ceremonial Open Button with Shimmer Sweep */}
            <div className="pt-1">
              <button
                type="button"
                onClick={handleCeremonialTrigger}
                className="w-full py-3.5 px-6 rounded-xl font-sans text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase flex items-center justify-center gap-2.5 transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-lg relative overflow-hidden"
                style={{
                  backgroundColor: theme.buttonBg,
                  color: theme.buttonText,
                  border: `1px solid ${theme.accentGold}90`,
                  boxShadow: `0 8px 20px -4px rgba(0,0,0,0.25)`,
                }}
              >
                {/* Shimmer sweep inside button */}
                <div className="absolute inset-0 animate-shimmer opacity-30 pointer-events-none" />
                <Mail className="w-4 h-4 opacity-90 relative z-10" />
                <span
                  className={`relative z-10 ${
                    theme.isGoldFoil && !theme.isDark ? 'gold-foil-text-dark' : ''
                  }`}
                >
                  Mở Thiệp Mời
                </span>
                <Heart className="w-4 h-4 text-[#F3DB92] fill-current relative z-10" />
              </button>
            </div>

            {/* Subtle Music Hint */}
            <p
              className="text-[11px] font-sans tracking-wide mt-3.5 flex items-center justify-center gap-1.5 opacity-80"
              style={{color: theme.textSecondary}}
            >
              <Music className="w-3 h-3 text-[#D4AF37]" />
              <span>Chạm con dấu sáp để mở thiệp cùng khúc nhạc tình</span>
              <Music className="w-3 h-3 text-[#D4AF37]" />
            </p>

            {/* iOS-only Sensor Unlock Pill when Safari has not granted motion yet */}
            {mounted && gyroCheckReady && needsIosGyroPermission() && !isCeremonyOpening && (
              <button
                type="button"
                onClick={() => void requestDeviceOrientationPermission()}
                className="mt-2 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-sans font-medium tracking-wider cursor-pointer transition-opacity opacity-80 hover:opacity-100"
                style={{
                  backgroundColor: `${theme.accentGold}18`,
                  color: theme.accentGold,
                  border: `1px solid ${theme.accentGold}40`,
                }}
              >
                ✦ Chạm bật cảm biến nghiêng 3D
              </button>
            )}
              </motion.div>
            </div>
          </Tilt3DCard>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CoverGate;
