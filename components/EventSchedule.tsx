'use client';

import React, {useState} from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import {motion} from 'motion/react';
import {Clock, MapPin, Navigation, Map, Calendar, Wine, HeartHandshake, Heart} from 'lucide-react';
import {WeddingConfig, WeddingEvent} from '@/src/weddingConfig';
import {ThemeColors} from '@/lib/themes';

const MapModal = dynamic(() => import('./MapModal'), {ssr: false});

interface EventScheduleProps {
  config: WeddingConfig;
  theme: ThemeColors;
}

export const EventSchedule: React.FC<EventScheduleProps> = React.memo(({config, theme}) => {
  const [activeMapEvent, setActiveMapEvent] = useState<WeddingEvent | null>(null);

  // Helper to generate Google Calendar link
  const createGoogleCalendarLink = (event: WeddingEvent) => {
    const [day, month, year] = (event.solarDate || '').split('.');
    const [hour, minute] = (event.time || '').split(':');
    const [defDay, defMonth, defYear] = (config.couple.weddingDateSolar || '').split('.');

    const validYear = year || defYear || String(new Date().getFullYear());
    const validMonth = (month || defMonth || '12').padStart(2, '0');
    const validDay = (day || defDay || '01').padStart(2, '0');
    const validHour = (hour || '18').padStart(2, '0');
    const validMinute = (minute || '00').padStart(2, '0');

    const startStr = `${validYear}${validMonth}${validDay}T${validHour}${validMinute}00`;
    const endHour = String(Number(validHour) + 3).padStart(2, '0');
    const endStr = `${validYear}${validMonth}${validDay}T${endHour}${validMinute}00`;

    const title = encodeURIComponent(event.calendarTitle);
    const details = encodeURIComponent(
      `Lễ cưới của ${config.couple.groom.name} & ${config.couple.bride.name}. Địa điểm: ${event.venue} - ${event.address}`
    );
    const location = encodeURIComponent(`${event.venue}, ${event.address}`);

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startStr}/${endStr}&details=${details}&location=${location}`;
  };

  return (
    <section id="events" className="py-16 px-4 max-w-[500px] mx-auto space-y-10 select-none">
      {/* Section Header */}
      <motion.div
        initial={{opacity: 0, y: 28}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, margin: "0px 0px -80px 0px"}}
        transition={{duration: 1.2, ease: [0.22, 1, 0.36, 1]}}
        className="text-center space-y-2"
      >
        <p
          className="font-sans text-[11px] font-semibold tracking-[0.25em] uppercase"
          style={{color: theme.accentGold}}
        >
          EVENTS SCHEDULE
        </p>

        <h2
          className="font-serif text-3xl sm:text-4xl font-normal tracking-tight"
          style={{color: theme.textPrimary}}
        >
          Lịch Trình Sự Kiện
        </h2>

        <p
          className="font-sans text-xs sm:text-sm opacity-85 px-4"
          style={{color: theme.textSecondary}}
        >
          Trân trọng đón tiếp quý khách tại các sự kiện trọng đại
        </p>
      </motion.div>

      {/* Event Cards Grid */}
      <div className="space-y-6">
        {config.events.map((event, idx) => {
          const isParty = event.iconType === 'tiec-cuoi';

          return (
            <motion.div
              key={event.id}
              initial={{opacity: 0, y: 32}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: "0px 0px -80px 0px"}}
              transition={{duration: 1.15, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1]}}
              whileHover={{y: -3, transition: {duration: 0.2}}}
              className="p-6 rounded-2xl relative transition-all shadow-md overflow-hidden group"
              style={{
                backgroundColor: theme.cardBg,
                border: `1.5px solid ${isParty ? theme.accentGold : theme.cardBorder}`,
              }}
            >
              {/* Subtle metallic shine sweep for party card */}
              {isParty && (
                <div className="absolute inset-0 animate-shimmer opacity-15 pointer-events-none" />
              )}

              {/* Botanical Watermark Accent on Event Card */}
              {theme.botanicalMotif && (
                <div className="absolute -top-4 -right-4 w-28 h-36 pointer-events-none opacity-20 group-hover:opacity-35 transition-opacity z-0 overflow-hidden rotate-12">
                  <Image
                    src={theme.botanicalMotif}
                    alt="Botanical Accent"
                    fill
                    sizes="120px"
                    className="object-contain"
                  />
                </div>
              )}

              {/* Event Badge & Icon with Radar Pulse */}
              <div className="flex items-start justify-between relative z-10">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-block text-[10px] font-sans font-bold tracking-[0.2em] uppercase px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: `${theme.accentGold}18`,
                        color: theme.accentGold,
                      }}
                    >
                      {event.type}
                    </span>
                    {isParty && (
                      <span className="flex items-center gap-1 text-[9px] font-bold text-amber-500 uppercase tracking-widest">
                        <Heart className="w-3 h-3 fill-current" />
                        Trọng Thể
                      </span>
                    )}
                  </div>
                  <h3
                    className="font-serif text-2xl font-normal"
                    style={{color: theme.textPrimary}}
                  >
                    {event.name}
                  </h3>
                </div>

                {/* Event Icon with Concentric Radar Wave */}
                <div className="relative">
                  <div
                    className="absolute inset-0 rounded-full animate-radar pointer-events-none"
                    style={{backgroundColor: `${theme.accentGold}40`}}
                  />
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 shadow-sm relative z-10"
                    style={{
                      backgroundColor: isParty ? `${theme.accentGold}25` : `${theme.accentRose}35`,
                      color: isParty ? theme.accentGold : theme.textPrimary,
                      border: `1px solid ${isParty ? theme.accentGold : theme.accentRose}`,
                    }}
                  >
                    {isParty ? <Wine className="w-5 h-5" /> : <HeartHandshake className="w-5 h-5" />}
                  </div>
                </div>
              </div>

              {/* Time & Venue Meta */}
              <div className="mt-5 space-y-2.5 relative z-10">
                <div className="flex items-center gap-2.5 text-xs font-serif" style={{color: theme.textPrimary}}>
                  <Clock className="w-4 h-4 shrink-0" style={{color: theme.accentGold}} />
                  <span className="font-bold text-sm tracking-wide">
                    {event.time} · {event.solarDate}
                  </span>
                  <span className="text-[11px] opacity-75 font-sans">({event.lunarDate})</span>
                </div>

                <div className="flex items-start gap-2.5 text-xs font-sans" style={{color: theme.textSecondary}}>
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{color: theme.accentGold}} />
                  <div className="space-y-0.5">
                    <p className="font-serif font-semibold text-xs" style={{color: theme.textPrimary}}>
                      {event.venue}
                    </p>
                    <p className="text-[11px] opacity-85 leading-relaxed">
                      {event.address}
                    </p>
                  </div>
                </div>

                {event.dressCode && (
                  <div className="pt-1 text-[11px] font-sans italic opacity-75" style={{color: theme.textSecondary}}>
                    Dresscode: {event.dressCode}
                  </div>
                )}
              </div>

              {/* Action Buttons with Spring Feedback */}
              <div className="mt-6 pt-4 border-t grid grid-cols-2 gap-2.5 relative z-10" style={{borderColor: `${theme.accentGold}25`}}>
                <motion.a
                  whileHover={{scale: 1.03}}
                  whileTap={{scale: 0.96}}
                  href={event.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
                  style={{
                    backgroundColor: isParty ? theme.buttonBg : `${theme.accentGold}20`,
                    color: isParty ? theme.buttonText : theme.textPrimary,
                    border: `1px solid ${theme.accentGold}60`,
                  }}
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Chỉ Đường</span>
                </motion.a>

                <motion.button
                  whileHover={{scale: 1.03}}
                  whileTap={{scale: 0.96}}
                  onClick={() => setActiveMapEvent(event)}
                  className="py-2.5 px-3 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  style={{
                    backgroundColor: 'transparent',
                    color: theme.textPrimary,
                    border: `1px solid ${theme.accentGold}40`,
                  }}
                >
                  <Map className="w-3.5 h-3.5" style={{color: theme.accentGold}} />
                  <span>Xem Bản Đồ</span>
                </motion.button>
              </div>

              {/* Add to Calendar secondary action */}
              <div className="mt-3 text-center relative z-10">
                <motion.a
                  whileHover={{scale: 1.05}}
                  whileTap={{scale: 0.95}}
                  href={createGoogleCalendarLink(event)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-sans hover:underline opacity-85 transition-opacity"
                  style={{color: theme.accentGold}}
                >
                  <Calendar className="w-3 h-3" />
                  <span>Thêm vào Google Calendar</span>
                </motion.a>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Embedded Map Modal (Lazy loaded only when opened) */}
      {activeMapEvent && (
        <MapModal
          event={activeMapEvent}
          theme={theme}
          onClose={() => setActiveMapEvent(null)}
        />
      )}
    </section>
  );
});
EventSchedule.displayName = 'EventSchedule';

export default EventSchedule;
