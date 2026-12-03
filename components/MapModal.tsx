'use client';

import React from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {X, MapPin, Navigation} from 'lucide-react';
import {WeddingEvent} from '@/src/weddingConfig';
import {ThemeColors} from '@/lib/themes';

interface MapModalProps {
  event: WeddingEvent | null;
  theme: ThemeColors;
  onClose: () => void;
}

export const MapModal: React.FC<MapModalProps> = ({event, theme, onClose}) => {
  if (!event) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 sm:bg-black/65 sm:backdrop-blur-sm select-none">
        <motion.div
          initial={{opacity: 0, scale: 0.94, y: 16}}
          animate={{opacity: 1, scale: 1, y: 0}}
          exit={{opacity: 0, scale: 0.94, y: 16}}
          transition={{duration: 0.24, ease: [0.22, 1, 0.36, 1]}}
          className="relative w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl border"
          style={{
            backgroundColor: theme.cardBg,
            borderColor: `${theme.accentGold}60`,
          }}
        >
          {/* Header */}
          <div
            className="p-4 flex items-center justify-between border-b"
            style={{borderColor: `${theme.accentGold}25`}}
          >
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 animate-bounce" style={{color: theme.accentGold}} />
              <div>
                <h3 className="font-serif text-lg font-bold" style={{color: theme.textPrimary}}>
                  {event.name} ({event.type})
                </h3>
                <p className="text-xs font-sans opacity-75" style={{color: theme.textSecondary}}>
                  {event.time} · {event.solarDate}
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{scale: 1.1}}
              whileTap={{scale: 0.9}}
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
              style={{color: theme.textPrimary}}
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Embedded Google Map iframe */}
          <div className="relative w-full h-72 bg-neutral-100">
            <iframe
              src={event.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{border: 0}}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Bản đồ ${event.name}`}
            />
          </div>

          {/* Location details & CTA */}
          <div className="p-4 space-y-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{color: theme.accentGold}}>
                ĐỊA ĐIỂM
              </p>
              <p className="font-serif text-sm font-semibold" style={{color: theme.textPrimary}}>
                {event.venue}
              </p>
              <p className="text-xs font-sans opacity-85" style={{color: theme.textSecondary}}>
                {event.address}
              </p>
            </div>

            <div className="pt-2 flex gap-3">
              <motion.a
                whileHover={{scale: 1.02}}
                whileTap={{scale: 0.97}}
                href={event.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
                style={{
                  backgroundColor: theme.buttonBg,
                  color: theme.buttonText,
                }}
              >
                <Navigation className="w-4 h-4" />
                <span>Mở trong Google Maps</span>
              </motion.a>

              <motion.button
                whileHover={{scale: 1.02}}
                whileTap={{scale: 0.97}}
                onClick={onClose}
                className="py-2.5 px-4 rounded-xl text-xs font-semibold border cursor-pointer"
                style={{
                  borderColor: `${theme.accentGold}40`,
                  color: theme.textSecondary,
                }}
              >
                Đóng
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default MapModal;
