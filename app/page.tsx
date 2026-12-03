'use client';

import React, {useState, useEffect, useRef, useCallback, startTransition} from 'react';
import dynamic from 'next/dynamic';
import weddingConfig, {WeddingTheme} from '@/src/weddingConfig';
import {THEMES, ThemeColors} from '@/lib/themes';
import {CoverGate} from '@/components/CoverGate';
import {Navbar} from '@/components/Navbar';
import {HeroSection} from '@/components/HeroSection';
import {FamilyIntro} from '@/components/FamilyIntro';

// Code-split below-the-fold sections & modals for faster First Load JS
const LoveStory = dynamic(() => import('@/components/LoveStory'));
const EventSchedule = dynamic(() => import('@/components/EventSchedule'));
const PhotoGallery = dynamic(() => import('@/components/PhotoGallery'));
const RSVPAndGuestbook = dynamic(() => import('@/components/RSVPAndGuestbook'));
const MusicPlayer = dynamic(() => import('@/components/MusicPlayer'));
const BottomNav = dynamic(() => import('@/components/BottomNav'));
const QuickInviteModal = dynamic(() => import('@/components/QuickInviteModal'), {ssr: false});
const ThemeSwitcher = dynamic(() => import('@/components/ThemeSwitcher'), {ssr: false});

const emptySubscribe = () => () => {};

export default function Page() {
  const mounted = React.useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [guestName, setGuestName] = useState<string>(weddingConfig.rsvpConfig.defaultGuestName);
  const [isOpenCover, setIsOpenCover] = useState<boolean>(false);
  const [isMainMounted, setIsMainMounted] = useState<boolean>(false);
  const [currentTheme, setCurrentTheme] = useState<WeddingTheme>(weddingConfig.theme);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Read URL query parameter for personalized invitation (?to=... or ?guest=...) without blocking SSR
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const to = params.get('to') || params.get('guest') || params.get('name');
      if (to && to.trim()) {
        queueMicrotask(() => {
          setGuestName(to.trim());
        });
      }
    }
  }, []);

  // Deferred Audio setup & background chunk prefetching during browser idle time
  useEffect(() => {
    if (!audioRef.current) {
      const audio = new Audio();
      audio.preload = 'none';
      audio.loop = true;
      audio.src = weddingConfig.audio.src;
      audioRef.current = audio;
    }

    const warmUpResources = () => {
      // Gently warm up audio metadata & below-the-fold JS chunks after CoverGate has painted
      if (audioRef.current && audioRef.current.preload === 'none') {
        audioRef.current.preload = 'metadata';
      }
      void import('@/components/LoveStory');
      void import('@/components/EventSchedule');
      void import('@/components/PhotoGallery');
      void import('@/components/RSVPAndGuestbook');
      void import('@/components/MusicPlayer');
      void import('@/components/BottomNav');
    };

    const timer = setTimeout(() => {
      if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
        (window as any).requestIdleCallback(warmUpResources, {timeout: 2000});
      } else {
        warmUpResources();
      }
    }, 600);

    return () => {
      clearTimeout(timer);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handleStartOpen = useCallback(() => {
    // Auto-play audio immediately inside user tap gesture (required for mobile Safari / WebViews)
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }

    // Mount below-the-fold sections behind the opaque CoverGate before the exit slide starts
    startTransition(() => {
      setIsMainMounted(true);
    });
  }, []);

  const handleOpenCover = useCallback(() => {
    setIsMainMounted(true);
    setIsOpenCover(true);

    // Fallback autoplay if not already started during handleStartOpen
    if (audioRef.current && audioRef.current.paused) {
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
  }, []);

  const handleToggleMusic = useCallback(() => {
    if (!audioRef.current) return;

    setIsPlaying((prevPlaying) => {
      if (prevPlaying) {
        audioRef.current?.pause();
        return false;
      } else {
        audioRef.current
          ?.play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
        return true;
      }
    });
  }, []);

  const handleExploreClick = useCallback(() => {
    const el = document.getElementById('story-intro');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  }, []);

  const handleCloseCover = useCallback(() => {
    setIsOpenCover(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  const handleOpenShareModal = useCallback(() => setIsShareModalOpen(true), []);
  const handleCloseShareModal = useCallback(() => setIsShareModalOpen(false), []);
  const handleOpenThemeModal = useCallback(() => setIsThemeModalOpen(true), []);
  const handleCloseThemeModal = useCallback(() => setIsThemeModalOpen(false), []);

  const activeTheme: ThemeColors = THEMES[currentTheme] || THEMES.romantic;

  return (
    <div
      className="min-h-screen transition-colors duration-500 relative flex flex-col justify-start items-center w-full overflow-x-clip"
      style={{
        backgroundColor: activeTheme.bg,
        color: activeTheme.textPrimary,
      }}
    >
      {/* Single fixed viewport backdrop (rasterized once at 100vw x 100vh) */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 pointer-events-none z-0 paper-texture ${
          activeTheme.isDark ? 'paper-texture-dark' : ''
        }`}
        style={{
          backgroundColor: activeTheme.bg,
          backgroundImage: activeTheme.watercolorBg,
        }}
      />

      {/* State 1: Cover Gate / Splash Gate (SSR pre-rendered for instant FCP/LCP) */}
      <CoverGate
        config={weddingConfig}
        theme={activeTheme}
        guestName={mounted ? guestName : weddingConfig.rsvpConfig.defaultGuestName}
        onStartOpen={handleStartOpen}
        onOpen={handleOpenCover}
        onUpdateGuestName={setGuestName}
        isOpen={isOpenCover}
      />

      {/* State 2: Main Asymmetric Editorial Layout (max-w-[500px] centered mobile-first) */}
      {(isMainMounted || isOpenCover) && (
        <main
          className="w-full max-w-[500px] mx-auto min-h-screen relative z-10 pb-28 shadow-xl overflow-x-clip"
          style={{
            backgroundColor: 'transparent',
          }}
        >
          {/* Top Header Navbar */}
          <Navbar
            config={weddingConfig}
            theme={activeTheme}
            isPlaying={isPlaying}
            onToggleMusic={handleToggleMusic}
            onOpenCover={handleCloseCover}
            onOpenShareModal={handleOpenShareModal}
            onOpenThemeModal={handleOpenThemeModal}
          />

          {/* 1. Hero Section */}
          <HeroSection
            config={weddingConfig}
            theme={activeTheme}
            onExploreClick={handleExploreClick}
            isRevealed={isOpenCover}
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
        </main>
      )}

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
          onOpenCover={handleCloseCover}
          onOpenShareModal={handleOpenShareModal}
        />
      )}

      {/* Quick Invite Link Generator Modal */}
      <QuickInviteModal
        isOpen={isShareModalOpen}
        onClose={handleCloseShareModal}
        theme={activeTheme}
        currentGuestName={guestName}
        onSelectGuest={setGuestName}
      />

      {/* Theme Switcher Modal */}
      <ThemeSwitcher
        isOpen={isThemeModalOpen}
        onClose={handleCloseThemeModal}
        currentTheme={currentTheme}
        onSelectTheme={setCurrentTheme}
        activeThemeColors={activeTheme}
      />
    </div>
  );
}
