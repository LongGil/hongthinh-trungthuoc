'use client';

import React, {useState, useEffect, useMemo, useRef, useCallback} from 'react';
import {createPortal} from 'react-dom';
import Image from 'next/image';
import {motion, AnimatePresence} from 'motion/react';
import {X, ChevronLeft, ChevronRight, Heart} from 'lucide-react';
import {WeddingConfig, GalleryPhoto} from '@/src/weddingConfig';
import {ThemeColors} from '@/lib/themes';
import {getAutoGalleryPhotos} from '@/src/assets/galleryLoader';
import {REVEAL_VIEWPORT, REVEAL_TRANSITION} from '@/lib/motion';
import {Tilt3DCard} from '@/components/Tilt3DCard';

interface PhotoGalleryProps {
  config: WeddingConfig;
  theme: ThemeColors;
}

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  offsetX?: number;
  emoji?: string;
}

const INITIAL_LIKES: Record<string, number> = {
  'gal-1': 24,
  'gal-2': 18,
  'gal-3': 31,
  'gal-4': 42,
  'gal-5': 27,
  'gal-6': 36,
  'gal-7': 29,
  'gal-8': 34,
  'gal-11': 31,
  'gal-12': 45,
};

export const PhotoGallery: React.FC<PhotoGalleryProps> = React.memo(({config, theme}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [floatingHearts, setFloatingHearts] = useState<Record<string, FloatingHeart[]>>({});
  const [burstPhotoId, setBurstPhotoId] = useState<string | null>(null);
  const [burstKey, setBurstKey] = useState<number>(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // References for handling single click vs double tap smoothly on mobile & desktop
  const clickTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastTapRef = useRef<{time: number; photoId: string}>({time: 0, photoId: ''});
  const lastLightboxTapRef = useRef<{time: number; x: number; y: number}>({time: 0, x: 0, y: 0});

  // Auto-scan gallery from /src/assets/gallery/ with fallback to config.gallery
  const photos: GalleryPhoto[] = useMemo(() => {
    const autoPhotos = getAutoGalleryPhotos();
    if (autoPhotos && autoPhotos.length > 0) {
      return autoPhotos;
    }
    return config.gallery;
  }, [config.gallery]);

  // Load saved likes from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('wedding_gallery_likes');
      if (saved) {
        setLikes(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  // Cleanup pending timers on unmount
  useEffect(() => {
    return () => {
      if (clickTimerRef.current) {
        clearTimeout(clickTimerRef.current);
      }
    };
  }, []);

  // Helper to get total likes for a photo safely
  const getPhotoLikes = (photoId: string): number => {
    if (likes[photoId] !== undefined) {
      return likes[photoId];
    }
    return INITIAL_LIKES[photoId] ?? 25;
  };

  // Core function to send love / like photo
  const triggerLike = (photoId: string, x?: number, y?: number) => {
    // 1. Trigger center heart burst animation
    setBurstPhotoId(photoId);
    setBurstKey((prev) => prev + 1);

    // 2. Subtle haptic vibration on mobile devices if supported
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(35);
      } catch {
        // ignore
      }
    }

    // 3. Spawn floating love emojis near the tap/click point
    const emojis = ['❤️', '💖', '💕'];
    const posX = x ?? 150;
    const posY = y ?? 150;

    const newHearts: FloatingHeart[] = [
      {
        id: Date.now() + Math.random(),
        x: posX,
        y: posY,
        offsetX: Math.random() * 26 - 13,
        emoji: emojis[0],
      },
      {
        id: Date.now() + Math.random() + 1,
        x: posX + (Math.random() * 20 - 10),
        y: posY + (Math.random() * 16 - 8),
        offsetX: Math.random() * 34 - 17,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
      },
    ];

    setFloatingHearts((prev) => ({
      ...prev,
      [photoId]: [...(prev[photoId] || []), ...newHearts],
    }));

    setTimeout(() => {
      const idsToRemove = new Set(newHearts.map((h) => h.id));
      setFloatingHearts((prev) => ({
        ...prev,
        [photoId]: (prev[photoId] || []).filter((h) => !idsToRemove.has(h.id)),
      }));
    }, 1000);

    // 4. Update like count (safely starting from initial likes, never dropping to 1)
    setLikes((prev) => {
      const current = prev[photoId] !== undefined ? prev[photoId] : (INITIAL_LIKES[photoId] ?? 25);
      const updated = {
        ...prev,
        [photoId]: current + 1,
      };
      try {
        localStorage.setItem('wedding_gallery_likes', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });

    // Reset center burst after animation completes
    setTimeout(() => {
      setBurstPhotoId((curr) => (curr === photoId ? null : curr));
    }, 750);
  };

  // Smart tap/click handler: Differentiates Single Tap (open lightbox) vs Double Tap (like)
  const handlePhotoClick = (
    index: number,
    photoId: string,
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    const now = Date.now();
    const timeDiff = now - lastTapRef.current.time;

    // Check if double click/tap on the same photo within 220ms
    if (timeDiff < 220 && lastTapRef.current.photoId === photoId) {
      // DOUBLE TAP DETECTED!
      if (clickTimerRef.current) {
        clearTimeout(clickTimerRef.current);
        clickTimerRef.current = null;
      }
      lastTapRef.current = {time: 0, photoId: ''};

      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
      const y = e.clientY ? e.clientY - rect.top : rect.height / 2;

      triggerLike(photoId, x, y);
    } else {
      // FIRST TAP: start timer (shortened to 175ms for instant responsiveness)
      lastTapRef.current = {time: now, photoId};

      if (clickTimerRef.current) {
        clearTimeout(clickTimerRef.current);
      }

      clickTimerRef.current = setTimeout(() => {
        setSelectedIdx(index);
        lastTapRef.current = {time: 0, photoId: ''};
      }, 175);
    }
  };

  const handlePrev = useCallback(() => {
    setSelectedIdx((prev) =>
      prev === null ? null : prev > 0 ? prev - 1 : photos.length - 1
    );
  }, [photos.length]);

  const handleNext = useCallback(() => {
    setSelectedIdx((prev) =>
      prev === null ? null : prev < photos.length - 1 ? prev + 1 : 0
    );
  }, [photos.length]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (selectedIdx === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIdx, handleNext, handlePrev]);

  // Touch handlers for Lightbox (Swipe to navigate, Double Tap to like)
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touch = e.changedTouches[0];
    const diff = touch.clientX - touchStartX;

    if (diff > 50) {
      handlePrev(); // Swiped right -> prev
      lastLightboxTapRef.current = {time: 0, x: 0, y: 0};
    } else if (diff < -50) {
      handleNext(); // Swiped left -> next
      lastLightboxTapRef.current = {time: 0, x: 0, y: 0};
    } else if (Math.abs(diff) < 15 && currentPhoto) {
      // Tap detected in Lightbox -> check for double tap
      const now = Date.now();
      if (now - lastLightboxTapRef.current.time < 320) {
        triggerLike(currentPhoto.id, touch.clientX, touch.clientY);
        lastLightboxTapRef.current = {time: 0, x: 0, y: 0};
      } else {
        lastLightboxTapRef.current = {time: now, x: touch.clientX, y: touch.clientY};
      }
    }
    setTouchStartX(null);
  };

  const currentPhoto = selectedIdx !== null ? photos[selectedIdx] : null;
  const goldTextClass = theme.isGoldFoil
    ? theme.isDark
      ? 'gold-foil-text-dark'
      : 'gold-foil-text'
    : '';

  // Reusable Heart Effect Elements (Center Burst + Floating Particles)
  const renderHeartEffects = (photoId: string) => (
    <>
      {/* Big Center Pulsing Heart Burst (Instagram Style) */}
      <AnimatePresence>
        {burstPhotoId === photoId && (
          <motion.div
            key={`burst-${burstKey}-${photoId}`}
            initial={{scale: 0, opacity: 0}}
            animate={{
              scale: [0, 1.25, 1],
              opacity: [0, 1, 0],
            }}
            exit={{scale: 1.3, opacity: 0}}
            transition={{duration: 0.7, ease: 'easeOut'}}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-30"
          >
            <div className="relative flex items-center justify-center">
              <div className="absolute w-24 h-24 bg-red-500/30 rounded-full blur-xl" />
              <Heart className="w-16 h-16 sm:w-20 sm:h-20 fill-red-500 text-white drop-shadow-[0_4px_16px_rgba(239,68,68,0.9)] stroke-[1.5]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Pop Hearts */}
      {(floatingHearts[photoId] || []).map((h) => (
        <motion.div
          key={h.id}
          initial={{scale: 0.4, opacity: 1, x: '-50%', y: '-50%'}}
          animate={{
            scale: [0.4, 1.4, 1.1],
            opacity: [1, 1, 0],
            y: ['-50%', '-150%'],
            x: ['-50%', `${-50 + (h.offsetX || 0)}%`],
          }}
          transition={{duration: 0.9, ease: 'easeOut'}}
          style={{left: h.x, top: h.y}}
          className="absolute pointer-events-none z-30 text-2xl select-none"
        >
          {h.emoji || '❤️'}
        </motion.div>
      ))}
    </>
  );

  // Reusable Like Badge Pill
  const renderLikeBadge = (photoId: string, positionClass = 'top-3 right-3') => (
    <motion.button
      type="button"
      whileHover={{scale: 1.08}}
      whileTap={{scale: 0.9}}
      onClick={(e) => {
        e.stopPropagation();
        if (clickTimerRef.current) {
          clearTimeout(clickTimerRef.current);
          clickTimerRef.current = null;
        }
        lastTapRef.current = {time: 0, photoId: ''};
        triggerLike(photoId);
      }}
      className={`absolute ${positionClass} flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 sm:bg-black/50 sm:backdrop-blur-md hover:bg-black/70 text-white text-[11px] font-sans border border-white/25 transition-colors z-20 cursor-pointer shadow-md`}
      title="Chạm để trao yêu thương"
    >
      <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
      <span className="font-medium">{getPhotoLikes(photoId)}</span>
    </motion.button>
  );

  return (
    <section id="gallery" className="py-16 px-4 max-w-[500px] mx-auto space-y-10 select-none">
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
          CURATED GALLERY
        </p>

        <h2
          className="font-serif text-3xl sm:text-4xl font-normal tracking-tight"
          style={{color: theme.textPrimary}}
        >
          Khoảnh Khắc Hạnh Phúc
        </h2>

        <p
          className="font-script text-lg italic py-0.5 px-1"
          style={{color: theme.accentGold}}
        >
          <span className={goldTextClass}>Chạm đúp vào ảnh để gửi trao yêu thương</span> ❤️
        </p>
      </motion.div>

      {/* Asymmetric Editorial Gallery Grid */}
      <div className="space-y-4">
        {/* Photo 1: Massive Cathedral Arch Top Photo with 3D Foil Tilt */}
        {photos[0] && (
          <motion.div
            initial={{opacity: 0, scale: 0.97, y: 16}}
            whileInView={{opacity: 1, scale: 1, y: 0}}
            viewport={REVEAL_VIEWPORT}
            transition={REVEAL_TRANSITION}
          >
            <Tilt3DCard maxTilt={5}>
              <div
                onClick={(e) => handlePhotoClick(0, photos[0].id, e)}
                className="group relative cathedral-arch aspect-[3/4] w-full overflow-hidden shadow-xl border cursor-pointer select-none touch-manipulation"
                style={{borderColor: `${theme.accentGold}40`}}
              >
                <Image
                  src={photos[0].url}
                  alt={photos[0].title}
                  fill
                  sizes="(max-width: 500px) 100vw, 500px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                  style={{objectPosition: photos[0].objectPosition || 'center 20%'}}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />

                {/* Like count badge & heart effects */}
                {renderLikeBadge(photos[0].id, 'top-4 right-4')}
                {renderHeartEffects(photos[0].id)}

                <div className="absolute bottom-4 left-0 right-0 text-center px-4 pointer-events-none">
                  <span className="inline-block px-3 py-1 rounded-full text-[10px] font-sans font-semibold tracking-[0.2em] text-white/95 uppercase bg-black/65 sm:bg-black/40 sm:backdrop-blur-md border border-white/20">
                    {photos[0]?.title || `${config.couple.groom.name} & ${config.couple.bride.name}`}
                  </span>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>
        )}

        {/* Row 2: Rings & Bouquet with Quote */}
        <div className="grid grid-cols-2 gap-3">
          {/* Photo 2 */}
          {photos[1] && (
            <motion.div
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={REVEAL_VIEWPORT}
              transition={REVEAL_TRANSITION}
              onClick={(e) => handlePhotoClick(1, photos[1].id, e)}
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-md border cursor-pointer select-none touch-manipulation"
              style={{borderColor: `${theme.accentGold}35`}}
            >
              <Image
                src={photos[1].url}
                alt={photos[1].title}
                fill
                sizes="(max-width: 500px) 50vw, 250px"
                className="object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                style={{objectPosition: photos[1].objectPosition || 'center 20%'}}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors pointer-events-none" />

              {renderLikeBadge(photos[1].id, 'bottom-2 right-2')}
              {renderHeartEffects(photos[1].id)}
            </motion.div>
          )}

          {/* Photo 3 */}
          {photos[2] && (
            <motion.div
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={REVEAL_VIEWPORT}
              transition={REVEAL_TRANSITION}
              onClick={(e) => handlePhotoClick(2, photos[2].id, e)}
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-md border flex flex-col justify-end p-3.5 cursor-pointer select-none touch-manipulation"
              style={{
                borderColor: `${theme.accentGold}35`,
                backgroundColor: theme.cardBg,
              }}
            >
              <Image
                src={photos[2].url}
                alt={photos[2].title}
                fill
                sizes="(max-width: 500px) 50vw, 250px"
                className="object-cover opacity-85 group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                style={{objectPosition: photos[2].objectPosition || 'center 20%'}}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none" />
              <div className="relative z-10 text-white space-y-1 pointer-events-none">
                <p className="font-serif italic text-[11px] sm:text-xs leading-relaxed text-white/95">
                  “{photos[2].quote || 'Từng chi tiết nhỏ gắn kết một tình yêu vẹn tròn.'}”
                </p>
              </div>

              {renderLikeBadge(photos[2].id, 'top-2 right-2')}
              {renderHeartEffects(photos[2].id)}
            </motion.div>
          )}
        </div>

        {/* Row 3: Two Bottom Asymmetric Portraits */}
        <div className="grid grid-cols-2 gap-3">
          {/* Photo 4 */}
          {photos[3] && (
            <motion.div
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={REVEAL_VIEWPORT}
              transition={REVEAL_TRANSITION}
              onClick={(e) => handlePhotoClick(3, photos[3].id, e)}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md border cursor-pointer select-none touch-manipulation"
              style={{borderColor: `${theme.accentGold}35`}}
            >
              <Image
                src={photos[3].url}
                alt={photos[3].title}
                fill
                sizes="(max-width: 500px) 50vw, 250px"
                className="object-cover saturate-[1.05] brightness-[1.02] group-hover:saturate-[1.15] group-hover:brightness-105 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                style={{objectPosition: photos[3].objectPosition || 'center 20%'}}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#C5A059]/20 via-transparent to-white/15 opacity-70 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="absolute inset-0 animate-shimmer opacity-20 pointer-events-none" />

              {renderLikeBadge(photos[3].id, 'bottom-2 right-2')}
              {renderHeartEffects(photos[3].id)}
            </motion.div>
          )}

          {/* Photo 5 */}
          {photos[4] && (
            <motion.div
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={REVEAL_VIEWPORT}
              transition={REVEAL_TRANSITION}
              onClick={(e) => handlePhotoClick(4, photos[4].id, e)}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md border cursor-pointer select-none touch-manipulation"
              style={{borderColor: `${theme.accentGold}35`}}
            >
              <Image
                src={photos[4].url}
                alt={photos[4].title}
                fill
                sizes="(max-width: 500px) 50vw, 250px"
                className="object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                style={{objectPosition: photos[4].objectPosition || 'center 20%'}}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors pointer-events-none" />

              {renderLikeBadge(photos[4].id, 'bottom-2 right-2')}
              {renderHeartEffects(photos[4].id)}
            </motion.div>
          )}
        </div>

        {/* Photo 6: Extra Horizontal Photo */}
        {photos[5] && (
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={REVEAL_VIEWPORT}
            transition={REVEAL_TRANSITION}
            onClick={(e) => handlePhotoClick(5, photos[5].id, e)}
            className="group relative aspect-[16/9] rounded-2xl overflow-hidden shadow-md border cursor-pointer select-none touch-manipulation"
            style={{borderColor: `${theme.accentGold}35`}}
          >
            <Image
              src={photos[5].url}
              alt={photos[5].title}
              fill
              sizes="(max-width: 500px) 100vw, 500px"
              className="object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
              style={{objectPosition: photos[5].objectPosition || 'center 25%'}}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-4 right-4 text-white pointer-events-none">
              <p className="font-serif text-xs italic">{photos[5].caption}</p>
            </div>

            {renderLikeBadge(photos[5].id, 'top-3 right-3')}
            {renderHeartEffects(photos[5].id)}
          </motion.div>
        )}

        {/* Dynamic extension for photos beyond index 5 */}
        {photos.length > 6 && (
          <div className="grid grid-cols-2 gap-3 pt-1">
            {photos.slice(6).map((photo, i) => {
              const idx = i + 6;
              return (
                <motion.div
                  key={photo.id || idx}
                  initial={{opacity: 0, y: 16}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={REVEAL_VIEWPORT}
                  transition={REVEAL_TRANSITION}
                  onClick={(e) => handlePhotoClick(idx, photo.id, e)}
                  className={`group relative ${photo.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-square'} rounded-2xl overflow-hidden shadow-md border cursor-pointer select-none touch-manipulation`}
                  style={{borderColor: `${theme.accentGold}35`}}
                >
                  <Image
                    src={photo.url}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 500px) 50vw, 250px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                    style={{objectPosition: photo.objectPosition || 'center 20%'}}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors pointer-events-none" />

                  {renderLikeBadge(photo.id, 'bottom-2 right-2')}
                  {renderHeartEffects(photo.id)}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Modal with Mobile Swipe Touch Support & Double Tap to Like */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedIdx !== null && currentPhoto && (
              <motion.div
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                exit={{opacity: 0}}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 sm:backdrop-blur-md p-4 select-none"
              >
                {/* Top Bar with Counter, Heart Button & Close */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white/90 z-20">
                  <div className="flex items-center gap-3">
                    <span className="font-sans text-xs tracking-widest uppercase">
                      {selectedIdx + 1} / {photos.length}
                    </span>

                    {/* Heart Button in Lightbox */}
                    <motion.button
                      whileHover={{scale: 1.05}}
                      whileTap={{scale: 0.92}}
                      onClick={(e) => {
                        e.stopPropagation();
                        triggerLike(currentPhoto.id);
                      }}
                      className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 sm:backdrop-blur-md text-white text-xs border border-white/20 transition-colors cursor-pointer"
                      title="Thả tim trao yêu thương"
                    >
                      <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
                      <span>{getPhotoLikes(currentPhoto.id)}</span>
                    </motion.button>
                  </div>

                  <motion.button
                    whileHover={{scale: 1.1}}
                    whileTap={{scale: 0.9}}
                    onClick={() => setSelectedIdx(null)}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                    title="Đóng (ESC)"
                  >
                    <X className="w-5 h-5 text-white" />
                  </motion.button>
                </div>

                {/* Left Nav */}
                <motion.button
                  whileHover={{scale: 1.1}}
                  whileTap={{scale: 0.9}}
                  onClick={handlePrev}
                  className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/55 sm:bg-black/40 hover:bg-black/70 text-white z-20 sm:backdrop-blur-sm transition-colors cursor-pointer"
                  title="Ảnh trước"
                >
                  <ChevronLeft className="w-6 h-6" />
                </motion.button>

                {/* Main Lightbox Image with Double Tap & Double Click support */}
                <div
                  className="relative w-full max-w-2xl max-h-[78vh] h-[78vh] flex items-center justify-center cursor-pointer select-none touch-manipulation overflow-hidden"
                  onDoubleClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    triggerLike(currentPhoto.id, e.clientX - rect.left, e.clientY - rect.top);
                  }}
                >
                  <motion.div
                    key={selectedIdx}
                    initial={{opacity: 0, scale: 0.96}}
                    animate={{opacity: 1, scale: 1}}
                    exit={{opacity: 0, scale: 0.96}}
                    transition={{duration: 0.22, ease: 'easeOut'}}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={currentPhoto.url}
                      alt={currentPhoto.title}
                      fill
                      priority
                      className="object-contain pointer-events-none"
                      sizes="(max-width: 768px) 100vw, 800px"
                    />
                  </motion.div>

                  {/* Heart Effects in Lightbox */}
                  {renderHeartEffects(currentPhoto.id)}
                </div>

                {/* Right Nav */}
                <motion.button
                  whileHover={{scale: 1.1}}
                  whileTap={{scale: 0.9}}
                  onClick={handleNext}
                  className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/55 sm:bg-black/40 hover:bg-black/70 text-white z-20 sm:backdrop-blur-sm transition-colors cursor-pointer"
                  title="Ảnh tiếp theo"
                >
                  <ChevronRight className="w-6 h-6" />
                </motion.button>

                {/* Bottom Caption */}
                <div className="absolute bottom-6 left-6 right-6 text-center text-white/90 z-20 space-y-1 pointer-events-none">
                  <h4 className="font-serif text-base sm:text-lg font-normal">{currentPhoto.title}</h4>
                  {currentPhoto.caption && (
                    <p className="font-sans text-xs text-white/75 font-light">{currentPhoto.caption}</p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
});
PhotoGallery.displayName = 'PhotoGallery';

export default PhotoGallery;
