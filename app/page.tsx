'use client';

import React, {useState, useEffect, useRef, Suspense} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {useSearchParams} from 'next/navigation';
import weddingConfig, {WeddingTheme} from '@/src/weddingConfig';
import {THEMES, ThemeColors} from '@/lib/themes';
import {CoverGate} from '@/components/CoverGate';
import {Navbar} from '@/components/Navbar';
import {HeroSection} from '@/components/HeroSection';
import {FamilyIntro} from '@/components/FamilyIntro';
import {LoveStory} from '@/components/LoveStory';
import {EventSchedule} from '@/components/EventSchedule';
import {PhotoGallery} from '@/components/PhotoGallery';
import {RSVPAndGuestbook} from '@/components/RSVPAndGuestbook';
import {MusicPlayer} from '@/components/MusicPlayer';
import {BottomNav} from '@/components/BottomNav';
import {QuickInviteModal} from '@/components/QuickInviteModal';
import {ThemeSwitcher} from '@/components/ThemeSwitcher';

function WeddingAppContent() {
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState<boolean>(false);
  const [guestName, setGuestName] = useState<string>(weddingConfig.rsvpConfig.defaultGuestName);
  const [isOpenCover, setIsOpenCover] = useState<boolean>(false);
  const [currentTheme, setCurrentTheme] = useState<WeddingTheme>(weddingConfig.theme);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Read URL query parameter for personalized invitation (?to=... or ?guest=...)
  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const to = params.get('to') || params.get('guest') || params.get('name');
      if (to && to.trim()) {
        setGuestName(to.trim());
        return;
      }
    }
    const toParam = searchParams.get('to') || searchParams.get('guest') || searchParams.get('name');
    if (toParam && toParam.trim()) {
      setGuestName(toParam.trim());
    }
  }, [searchParams]);

  // Audio setup
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(weddingConfig.audio.src);
      audioRef.current.loop = true;
      audioRef.current.preload = 'auto';
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handleOpenCover = () => {
    setIsOpenCover(true);

    // Auto-play audio on user gesture
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // In case audio autoplay is strictly blocked
          setIsPlaying(false);
        });
    }
  };

  const handleToggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  };

  const handleExploreClick = () => {
    const el = document.getElementById('story-intro');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const activeTheme: ThemeColors = THEMES[currentTheme] || THEMES.romantic;

  return (
    <div
      className={`min-h-screen transition-colors duration-500 relative flex flex-col justify-start items-center w-full overflow-x-clip paper-texture ${
        activeTheme.isDark ? 'paper-texture-dark' : ''
      }`}
      style={{
        backgroundColor: activeTheme.bg,
        backgroundImage: activeTheme.watercolorBg,
        color: activeTheme.textPrimary,
      }}
    >
      {/* State 1: Cover Gate / Splash Gate */}
      <CoverGate
        config={weddingConfig}
        theme={activeTheme}
        guestName={mounted ? guestName : weddingConfig.rsvpConfig.defaultGuestName}
        onOpen={handleOpenCover}
        onUpdateGuestName={(name) => setGuestName(name)}
        isOpen={isOpenCover}
      />

      {/* State 2: Main Asymmetric Editorial Layout (max-w-[480px] centered mobile-first) */}
      <AnimatePresence>
        {isOpenCover && (
          <motion.main
            key="main-wedding-content"
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: 16}}
            transition={{duration: 0.8, ease: [0.22, 1, 0.36, 1]}}
            className={`w-full max-w-[500px] mx-auto min-h-screen relative pb-28 shadow-xl overflow-x-clip paper-texture ${
              activeTheme.isDark ? 'paper-texture-dark' : ''
            }`}
            style={{
              backgroundColor: activeTheme.bg,
              backgroundImage: activeTheme.watercolorBg,
            }}
          >
            {/* Top Header Navbar */}
            <Navbar
              config={weddingConfig}
              theme={activeTheme}
              isPlaying={isPlaying}
              onToggleMusic={handleToggleMusic}
              onOpenCover={() => setIsOpenCover(false)}
              onOpenShareModal={() => setIsShareModalOpen(true)}
              onOpenThemeModal={() => setIsThemeModalOpen(true)}
            />

            {/* 1. Hero Section */}
            <HeroSection
              config={weddingConfig}
              theme={activeTheme}
              onExploreClick={handleExploreClick}
            />

            {/* 2. Editorial Preface & Two Families */}
            <FamilyIntro
              config={weddingConfig}
              theme={activeTheme}
            />

            {/* 3. Love Chronicles (Timeline) */}
            <LoveStory
              config={weddingConfig}
              theme={activeTheme}
            />

            {/* 4. Events Schedule & Maps */}
            <EventSchedule
              config={weddingConfig}
              theme={activeTheme}
            />

            {/* 5. Curated Photo Gallery & Lightbox */}
            <PhotoGallery
              config={weddingConfig}
              theme={activeTheme}
            />

            {/* 6. RSVP, Guestbook & Thank You Note */}
            <RSVPAndGuestbook
              config={weddingConfig}
              theme={activeTheme}
              guestName={guestName}
            />
          </motion.main>
        )}
      </AnimatePresence>

      {/* Floating Vinyl Player (Bottom-Left) */}
      {isOpenCover && (
        <MusicPlayer
          config={weddingConfig}
          theme={activeTheme}
          isPlaying={isPlaying}
          onToggle={handleToggleMusic}
        />
      )}

      {/* Bottom Mobile Navigation Bar & Share Trigger */}
      {isOpenCover && (
        <BottomNav
          theme={activeTheme}
          onOpenCover={() => {
            setIsOpenCover(false);
            window.scrollTo({top: 0, behavior: 'smooth'});
          }}
          onOpenShareModal={() => setIsShareModalOpen(true)}
        />
      )}

      {/* Quick Invite Link Generator Modal */}
      <QuickInviteModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        theme={activeTheme}
        currentGuestName={guestName}
        onSelectGuest={(name) => setGuestName(name)}
      />

      {/* Theme Switcher Modal */}
      <ThemeSwitcher
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        currentTheme={currentTheme}
        onSelectTheme={(theme) => setCurrentTheme(theme)}
        activeThemeColors={activeTheme}
      />
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FFFDF9]" />}>
      <WeddingAppContent />
    </Suspense>
  );
}
