'use client';

import React, {useState, useEffect, useMemo} from 'react';
import Image from 'next/image';
import {motion, AnimatePresence} from 'motion/react';
import {X, ChevronLeft, ChevronRight, Maximize2, ZoomIn, ZoomOut} from 'lucide-react';
import {WeddingConfig, GalleryPhoto} from '@/src/weddingConfig';
import {ThemeColors} from '@/lib/themes';
import {getAutoGalleryPhotos} from '@/src/assets/galleryLoader';

interface PhotoGalleryProps {
  config: WeddingConfig;
  theme: ThemeColors;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({config, theme}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  // Auto-scan gallery from /src/assets/gallery/ with fallback to config.gallery
  const photos: GalleryPhoto[] = useMemo(() => {
    const autoPhotos = getAutoGalleryPhotos();
    if (autoPhotos && autoPhotos.length > 0) {
      return autoPhotos;
    }
    return config.gallery;
  }, [config.gallery]);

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

  const currentPhoto = selectedIdx !== null ? photos[selectedIdx] : null;

  return (
    <section id="gallery" className="py-16 px-4 max-w-[500px] mx-auto space-y-10">
      {/* Section Header */}
      <div className="text-center space-y-2">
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
          Chạm vào yêu thương qua từng khung hình
        </p>
      </div>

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
            <div className="absolute bottom-4 left-0 right-0 text-center px-4">
              <span className="inline-block px-3 py-1 rounded-full text-[10px] font-sans font-semibold tracking-[0.2em] text-white/95 uppercase backdrop-blur-md bg-black/40 border border-white/20">
                {config.couple.weddingDateSolar ? `HANOI HERITAGE · AUTUMN 2025` : photos[0].title}
              </span>
            </div>
          </motion.div>
        )}

        {/* Row 2: Rings & Bouquet with Quote */}
        <div className="grid grid-cols-2 gap-3">
          {/* Photo 2: Rings */}
          {photos[1] && (
            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              onClick={() => setSelectedIdx(1)}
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
            </motion.div>
          )}

          {/* Photo 3 or Editorial Quote Card */}
          {photos[2] && (
            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              onClick={() => setSelectedIdx(2)}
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
            </motion.div>
          )}

          {photos[4] && (
            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              onClick={() => setSelectedIdx(4)}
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

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIdx !== null && currentPhoto && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
          >
            {/* Top Bar with Counter & Close */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white/90 z-20">
              <span className="font-sans text-xs tracking-widest uppercase">
                {selectedIdx + 1} / {photos.length}
              </span>
              <button
                onClick={() => setSelectedIdx(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                title="Đóng (ESC)"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Left Nav */}
            <button
              onClick={handlePrev}
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/40 hover:bg-black/70 text-white z-20 backdrop-blur-sm transition-all"
              title="Ảnh trước"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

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
            <button
              onClick={handleNext}
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/40 hover:bg-black/70 text-white z-20 backdrop-blur-sm transition-all"
              title="Ảnh tiếp theo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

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
