'use client';

import React, {useState, useEffect, useMemo} from 'react';
import Image from 'next/image';
import {motion, AnimatePresence} from 'motion/react';
import {X, ChevronLeft, ChevronRight, Heart, Sparkles} from 'lucide-react';
import {WeddingConfig, GalleryPhoto} from '@/src/weddingConfig';
import {ThemeColors} from '@/lib/themes';
import {getAutoGalleryPhotos} from '@/src/assets/galleryLoader';

interface PhotoGalleryProps {
  config: WeddingConfig;
  theme: ThemeColors;
}

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({config, theme}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [floatingHearts, setFloatingHearts] = useState<Record<string, FloatingHeart[]>>({});
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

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

  // Handle Double-Tap / Click to Like
  const handleLikePhoto = (photoId: string, e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newHeart: FloatingHeart = {
      id: Date.now() + Math.random(),
      x,
      y,
    };

    setFloatingHearts((prev) => ({
      ...prev,
      [photoId]: [...(prev[photoId] || []), newHeart],
    }));

    setTimeout(() => {
      setFloatingHearts((prev) => ({
        ...prev,
        [photoId]: (prev[photoId] || []).filter((h) => h.id !== newHeart.id),
      }));
    }, 1000);

    setLikes((prev) => {
      const updated = {
        ...prev,
        [photoId]: (prev[photoId] || 0) + 1,
      };
      try {
        localStorage.setItem('wedding_gallery_likes', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIdx === null) return;
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIdx]);

  const handlePrev = () => {
    if (selectedIdx === null) return;
    setSelectedIdx((prev) => (prev! > 0 ? prev! - 1 : photos.length - 1));
  };

  const handleNext = () => {
    if (selectedIdx === null) return;
    setSelectedIdx((prev) => (prev! < photos.length - 1 ? prev! + 1 : 0));
  };

  // Touch Swipe Handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (diff > 50) {
      handlePrev(); // Swiped right -> prev
    } else if (diff < -50) {
      handleNext(); // Swiped left -> next
    }
    setTouchStartX(null);
  };

  const currentPhoto = selectedIdx !== null ? photos[selectedIdx] : null;

  return (
    <section id="gallery" className="py-16 px-4 max-w-[500px] mx-auto space-y-10 select-none">
      {/* Section Header */}
      <motion.div
        initial={{opacity: 0, y: 20}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.7}}
        className="text-center space-y-2"
      >
        <p
          className="font-sans text-[11px] font-semibold tracking-[0.25em] uppercase"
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
          className="font-script text-lg italic opacity-85"
          style={{color: theme.accentGold}}
        >
          Chạm đúp vào ảnh để gửi trao yêu thương ❤️
        </p>
      </motion.div>

      {/* Asymmetric Editorial Gallery Grid */}
      <div className="space-y-4">
        {/* Photo 1: Massive Cathedral Arch Top Photo */}
        {photos[0] && (
          <motion.div
            initial={{opacity: 0, scale: 0.96}}
            whileInView={{opacity: 1, scale: 1}}
            viewport={{once: true}}
            transition={{duration: 0.7}}
            onClick={() => setSelectedIdx(0)}
            onDoubleClick={(e) => handleLikePhoto(photos[0].id, e)}
            className="group relative cathedral-arch aspect-[3/4] w-full overflow-hidden shadow-xl border cursor-pointer"
            style={{borderColor: `${theme.accentGold}40`}}
          >
            <Image
              src={photos[0].url}
              alt={photos[0].title}
              fill
              sizes="(max-width: 500px) 100vw, 500px"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

            {/* Like count & floating hearts */}
            <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-md bg-black/40 text-white text-xs font-sans border border-white/20">
              <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
              <span>{likes[photos[0].id] || 24}</span>
            </div>

            {/* Floating pop hearts */}
            {(floatingHearts[photos[0].id] || []).map((h) => (
              <motion.div
                key={h.id}
                initial={{scale: 0.5, opacity: 1, y: 0}}
                animate={{scale: 1.6, opacity: 0, y: -60}}
                transition={{duration: 0.9}}
                style={{left: h.x, top: h.y}}
                className="absolute pointer-events-none z-30 -translate-x-1/2 -translate-y-1/2 text-2xl"
              >
                ❤️
              </motion.div>
            ))}

            <div className="absolute bottom-4 left-0 right-0 text-center px-4">
              <span className="inline-block px-3 py-1 rounded-full text-[10px] font-sans font-semibold tracking-[0.2em] text-white/95 uppercase backdrop-blur-md bg-black/40 border border-white/20">
                {config.couple.weddingDateSolar ? `HANOI HERITAGE · AUTUMN 2025` : photos[0].title}
              </span>
            </div>
          </motion.div>
        )}

        {/* Row 2: Rings & Bouquet with Quote */}
        <div className="grid grid-cols-2 gap-3">
          {/* Photo 2 */}
          {photos[1] && (
            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              onClick={() => setSelectedIdx(1)}
              onDoubleClick={(e) => handleLikePhoto(photos[1].id, e)}
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-md border cursor-pointer"
              style={{borderColor: `${theme.accentGold}35`}}
            >
              <Image
                src={photos[1].url}
                alt={photos[1].title}
                fill
                sizes="(max-width: 500px) 50vw, 250px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />

              <div className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full backdrop-blur-md bg-black/40 text-white text-[10px]">
                <Heart className="w-3 h-3 fill-red-500 text-red-500" />
                <span>{likes[photos[1].id] || 18}</span>
              </div>

              {(floatingHearts[photos[1].id] || []).map((h) => (
                <motion.div
                  key={h.id}
                  initial={{scale: 0.5, opacity: 1, y: 0}}
                  animate={{scale: 1.5, opacity: 0, y: -50}}
                  transition={{duration: 0.9}}
                  style={{left: h.x, top: h.y}}
                  className="absolute pointer-events-none z-30 -translate-x-1/2 -translate-y-1/2 text-xl"
                >
                  ❤️
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Photo 3 */}
          {photos[2] && (
            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              onClick={() => setSelectedIdx(2)}
              onDoubleClick={(e) => handleLikePhoto(photos[2].id, e)}
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-md border flex flex-col justify-end p-3.5 cursor-pointer"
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
                className="object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              <div className="relative z-10 text-white space-y-1">
                <p className="font-serif italic text-[11px] sm:text-xs leading-relaxed text-white/95">
                  “{photos[2].quote || 'Từng chi tiết nhỏ gắn kết một tình yêu vẹn tròn.'}”
                </p>
              </div>

              <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full backdrop-blur-md bg-black/40 text-white text-[10px] z-10">
                <Heart className="w-3 h-3 fill-red-500 text-red-500" />
                <span>{likes[photos[2].id] || 31}</span>
              </div>

              {(floatingHearts[photos[2].id] || []).map((h) => (
                <motion.div
                  key={h.id}
                  initial={{scale: 0.5, opacity: 1, y: 0}}
                  animate={{scale: 1.5, opacity: 0, y: -50}}
                  transition={{duration: 0.9}}
                  style={{left: h.x, top: h.y}}
                  className="absolute pointer-events-none z-30 -translate-x-1/2 -translate-y-1/2 text-xl"
                >
                  ❤️
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Row 3: Two Bottom Asymmetric Portraits */}
        <div className="grid grid-cols-2 gap-3">
          {photos[3] && (
            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              onClick={() => setSelectedIdx(3)}
              onDoubleClick={(e) => handleLikePhoto(photos[3].id, e)}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md border cursor-pointer"
              style={{borderColor: `${theme.accentGold}35`}}
            >
              <Image
                src={photos[3].url}
                alt={photos[3].title}
                fill
                sizes="(max-width: 500px) 50vw, 250px"
                className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full backdrop-blur-md bg-black/40 text-white text-[10px]">
                <Heart className="w-3 h-3 fill-red-500 text-red-500" />
                <span>{likes[photos[3].id] || 42}</span>
              </div>
            </motion.div>
          )}

          {photos[4] && (
            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              onClick={() => setSelectedIdx(4)}
              onDoubleClick={(e) => handleLikePhoto(photos[4].id, e)}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md border cursor-pointer"
              style={{borderColor: `${theme.accentGold}35`}}
            >
              <Image
                src={photos[4].url}
                alt={photos[4].title}
                fill
                sizes="(max-width: 500px) 50vw, 250px"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full backdrop-blur-md bg-black/40 text-white text-[10px]">
                <Heart className="w-3 h-3 fill-red-500 text-red-500" />
                <span>{likes[photos[4].id] || 27}</span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Extra photo if available */}
        {photos[5] && (
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            onClick={() => setSelectedIdx(5)}
            onDoubleClick={(e) => handleLikePhoto(photos[5].id, e)}
            className="group relative aspect-[16/9] rounded-2xl overflow-hidden shadow-md border cursor-pointer"
            style={{borderColor: `${theme.accentGold}35`}}
          >
            <Image
              src={photos[5].url}
              alt={photos[5].title}
              fill
              sizes="(max-width: 500px) 100vw, 500px"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 text-white">
              <p className="font-serif text-xs italic">{photos[5].caption}</p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Lightbox Modal with Mobile Swipe Touch Support */}
      <AnimatePresence>
        {selectedIdx !== null && currentPhoto && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
          >
            {/* Top Bar with Counter & Close */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white/90 z-20">
              <span className="font-sans text-xs tracking-widest uppercase">
                {selectedIdx + 1} / {photos.length}
              </span>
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
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/40 hover:bg-black/70 text-white z-20 backdrop-blur-sm transition-all cursor-pointer"
              title="Ảnh trước"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            {/* Main Lightbox Image */}
            <div className="relative w-full max-w-2xl max-h-[78vh] h-[78vh] flex items-center justify-center">
              <motion.div
                key={selectedIdx}
                initial={{opacity: 0, scale: 0.95}}
                animate={{opacity: 1, scale: 1}}
                exit={{opacity: 0, scale: 0.95}}
                transition={{duration: 0.3}}
                className="relative w-full h-full"
              >
                <Image
                  src={currentPhoto.url}
                  alt={currentPhoto.title}
                  fill
                  priority
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 800px"
                />
              </motion.div>
            </div>

            {/* Right Nav */}
            <motion.button
              whileHover={{scale: 1.1}}
              whileTap={{scale: 0.9}}
              onClick={handleNext}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/40 hover:bg-black/70 text-white z-20 backdrop-blur-sm transition-all cursor-pointer"
              title="Ảnh tiếp theo"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>

            {/* Bottom Caption */}
            <div className="absolute bottom-6 left-6 right-6 text-center text-white/90 z-20 space-y-1">
              <h4 className="font-serif text-base sm:text-lg font-normal">{currentPhoto.title}</h4>
              {currentPhoto.caption && (
                <p className="font-sans text-xs text-white/75 font-light">{currentPhoto.caption}</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PhotoGallery;
