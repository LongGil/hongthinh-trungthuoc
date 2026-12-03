'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  Heart,
  CheckCircle,
  Send,
  Check,
  UserCheck,
  MessageSquareHeart,
} from 'lucide-react';
import { WeddingConfig, GuestbookEntry } from '@/src/weddingConfig';
import { ThemeColors } from '@/lib/themes';
import { REVEAL_VIEWPORT, REVEAL_TRANSITION } from '@/lib/motion';
import { WEDDING_STICKERS, getStickerById } from '@/lib/stickers';

interface RSVPAndGuestbookProps {
  config: WeddingConfig;
  theme: ThemeColors;
  guestName: string;
}

export const RSVPAndGuestbook: React.FC<RSVPAndGuestbookProps> = React.memo(({
  config,
  theme,
  guestName,
}) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [wishes, setWishes] = useState<GuestbookEntry[]>(config.initialGuestbook);

  // Form State
  const defaultGuest = config.rsvpConfig.defaultGuestName;
  const hasEditedNameRef = useRef(false);
  const [name, setName] = useState(() =>
    guestName && guestName !== defaultGuest ? guestName : ''
  );
  const [side, setSide] = useState<'groom' | 'bride' | 'both'>('groom');
  const [attendance, setAttendance] = useState<'attending' | 'not_attending'>('attending');
  const [guestCount, setGuestCount] = useState<number>(0);
  const [message, setMessage] = useState('');
  const [selectedSticker, setSelectedSticker] = useState<string>('aodai-cheers');
  const [bouncingWishId, setBouncingWishId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const activeSticker = getStickerById(selectedSticker);
  const goldTextClass = theme.isGoldFoil
    ? theme.isDark
      ? 'gold-foil-text-dark'
      : 'gold-foil-text'
    : '';

  useEffect(() => {
    if (!hasEditedNameRef.current && guestName && guestName !== defaultGuest) {
      setName(guestName);
    }
  }, [guestName, defaultGuest]);

  // Load wishes: first from localStorage, then attempt to sync from online API / Google Sheet
  useEffect(() => {
    try {
      const saved = localStorage.getItem('wedding_guestbook_wishes');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWishes(parsed);
        }
      }
    } catch {
      // ignore
    }

    async function syncOnlineWishes() {
      try {
        const res = await fetch('/api/rsvp');
        if (res.ok) {
          const data = await res.json();
          if (data?.wishes && Array.isArray(data.wishes) && data.wishes.length > 0) {
            let savedStickerMap: Record<string, string> = {};
            try {
              const rawMap = localStorage.getItem('wedding_guestbook_stickers');
              if (rawMap) {
                savedStickerMap = JSON.parse(rawMap) || {};
              }
            } catch {
              // ignore
            }
            const enrichedWishes: GuestbookEntry[] = data.wishes.map((w: GuestbookEntry) => {
              const key = `${(w.name || '').trim()}::${(w.message || '').trim()}`;
              return {
                ...w,
                sticker: w.sticker || savedStickerMap[key],
              };
            });
            setWishes(enrichedWishes);
            try {
              localStorage.setItem('wedding_guestbook_wishes', JSON.stringify(enrichedWishes));
            } catch {
              // ignore
            }
          }
        }
      } catch {
        // ignore network error
      }
    }

    // Defer online guestbook sync to browser idle time so above-the-fold images load first
    const timer = setTimeout(() => {
      if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
        (window as any).requestIdleCallback(() => void syncOnlineWishes(), { timeout: 2500 });
      } else {
        void syncOnlineWishes();
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || isSubmitting) return;

    setIsSubmitting(true);

    const finalMessage = message.trim() || 'Chúc hai bạn trăm năm hạnh phúc, vẹn tròn viên mãn!';
    const newEntry: GuestbookEntry = {
      id: `gb-${Date.now()}`,
      name: name.trim(),
      relation: side === 'groom' ? 'Khách Nhà Trai' : side === 'bride' ? 'Khách Nhà Gái' : 'Bạn của Hai Bên',
      side,
      message: finalMessage,
      attendance,
      guestCount: attendance === 'attending' ? (guestCount === 3 ? '3+' : guestCount) : 0,
      createdAt: 'Vừa xong',
      sticker: selectedSticker,
    };

    // Gửi qua API nội bộ (đã tự động chuyển tiếp sang Google Sheet)
    let isSavedOnline = false;
    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          name: name.trim(),
          side,
          attendance,
          guestCount: attendance === 'attending' ? (guestCount === 3 ? '3+' : guestCount) : 0,
          message: message.trim(),
          sticker: selectedSticker,
        }),
      });
      if (res.ok) {
        isSavedOnline = true;
      }
    } catch (err) {
      console.warn('[RSVP] Lỗi gửi qua API nội bộ:', err);
    }

    // Chỉ dùng fallback trực tiếp nếu API nội bộ gặp sự cố mạng
    if (!isSavedOnline) {
      const directScriptUrl = config.rsvpConfig?.googleSheetScriptUrl;
      if (directScriptUrl && directScriptUrl.trim()) {
        try {
          await fetch(directScriptUrl.trim(), {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
            body: JSON.stringify({
              name: name.trim(),
              side: side === 'groom' ? 'Nhà Trai' : side === 'bride' ? 'Nhà Gái' : 'Cả Hai Bên',
              attendance: attendance === 'attending' ? 'Chắc chắn sẽ tới' : 'Không tham dự',
              guestCount: attendance === 'attending' ? (guestCount === 3 ? '3+' : guestCount) : 0,
              message: message.trim() || 'Chúc hai bạn trăm năm hạnh phúc!',
              createdAt: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }),
            }),
          });
        } catch {
          // ignore
        }
      }
    }

    // 3. Update local state & storage immediately for smooth instant UX
    const updated = [newEntry, ...wishes];
    setWishes(updated);
    try {
      localStorage.setItem('wedding_guestbook_wishes', JSON.stringify(updated));
      const rawMap = localStorage.getItem('wedding_guestbook_stickers');
      const stickerMap = rawMap ? JSON.parse(rawMap) : {};
      stickerMap[`${name.trim()}::${finalMessage}`] = selectedSticker;
      localStorage.setItem('wedding_guestbook_stickers', JSON.stringify(stickerMap));
    } catch {
      // ignore
    }

    setIsSubmitting(false);
    setIsSubmitted(true);
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 5500);
  };

  return (
    <section id="rsvp" className="py-16 px-4 max-w-[500px] mx-auto space-y-12 relative select-none">
      {/* 3D Golden Confetti & Petals Shower on submit (GPU-optimized) */}
      <AnimatePresence>
        {showCelebration && (
          <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center overflow-hidden">
            {[...Array(14)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  y: -50,
                  x: (Math.random() - 0.5) * 360,
                  opacity: 1,
                  scale: Math.random() * 0.7 + 0.5,
                  rotate: Math.random() * 360,
                }}
                animate={{
                  y: 750,
                  x: (Math.random() - 0.5) * 460,
                  opacity: 0,
                  rotate: Math.random() * 720,
                }}
                transition={{
                  duration: 2.5 + Math.random() * 1.5,
                  ease: 'easeOut',
                }}
                className="absolute text-2xl select-none will-change-transform"
              >
                {i % 4 === 0 ? '✨' : i % 4 === 1 ? '🌸' : i % 4 === 2 ? '💖' : '🎉'}
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={REVEAL_TRANSITION}
        className="text-center space-y-2"
      >
        <p
          className={`font-sans text-[11px] font-semibold tracking-[0.25em] uppercase ${goldTextClass}`}
          style={{ color: theme.accentGold }}
        >
          R.S.V.P & BEST WISHES
        </p>

        <h2
          className="font-serif text-3xl sm:text-4xl font-normal tracking-tight"
          style={{ color: theme.textPrimary }}
        >
          Xác Nhận Tham Dự
        </h2>

        <p
          className="font-sans text-xs sm:text-sm leading-relaxed opacity-85 px-4"
          style={{ color: theme.textSecondary }}
        >
          Sự hiện diện của Quý khách là niềm hạnh phúc viên mãn của chúng tôi. Xin vui lòng xác nhận sớm để hai gia đình chuẩn bị đón tiếp chu đáo nhất.
        </p>
      </motion.div>

      {/* RSVP Main Trigger Card */}
      <div
        className="p-6 rounded-2xl relative shadow-md text-center space-y-5"
        style={{
          backgroundColor: theme.cardBg,
          border: `1.5px solid ${theme.cardBorder}`,
        }}
      >
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="w-12 h-12 rounded-full mx-auto flex items-center justify-center shadow-inner"
          style={{
            backgroundColor: `${theme.accentGold}20`,
            color: theme.accentGold,
          }}
        >
          <Mail className="w-6 h-6" />
        </motion.div>

        <div className="space-y-1">
          <h3 className="font-serif text-lg font-semibold" style={{ color: theme.textPrimary }}>
            Gửi Lời Chúc Mừng & Xác Nhận
          </h3>
          <p className="text-xs font-sans opacity-75" style={{ color: theme.textSecondary }}>
            Dành 1 phút để gửi phản hồi và lời chúc ý nghĩa đến cô dâu & chú rể
          </p>
        </div>

        {/* CTA Button to Toggle Form */}
        {!isFormOpen && !isSubmitted && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsFormOpen(true)}
            className="w-full py-3.5 px-6 rounded-xl font-sans text-xs font-semibold tracking-[0.16em] uppercase flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer relative overflow-hidden"
            style={{
              backgroundColor: theme.buttonBg,
              color: theme.buttonText,
              border: `1px solid ${theme.accentGold}80`,
            }}
          >
            <div className="absolute inset-0 animate-shimmer opacity-20 pointer-events-none" />
            <UserCheck className="w-4 h-4 relative z-10" />
            <span className="relative z-10">XÁC NHẬN THAM DỰ & GỬI LỜI CHÚC</span>
          </motion.button>
        )}

        {/* Success Confirmation Banner */}
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-4 rounded-xl space-y-2 border relative overflow-hidden"
            style={{
              backgroundColor: `${theme.accentGold}15`,
              borderColor: `${theme.accentGold}50`,
            }}
          >
            <div className="mx-auto w-16 h-16 drop-shadow-md">
              <Image
                src={activeSticker.src}
                alt={activeSticker.label}
                width={64}
                height={64}
                sizes="64px"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex items-center justify-center gap-2 text-sm font-semibold" style={{ color: theme.accentGold }}>
              <CheckCircle className="w-5 h-5 text-emerald-600 animate-bounce" />
              <span>Gửi lời chúc thành công!</span>
            </div>
            <p className="text-xs font-serif italic" style={{ color: theme.textPrimary }}>
              Chân thành cảm ơn <span className="font-bold">{name}</span>. Lời chúc và sticker của bạn đã được ghi nhận vào sổ lưu bút!
            </p>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setIsFormOpen(true);
              }}
              className="text-[11px] underline opacity-75 pt-1 cursor-pointer"
              style={{ color: theme.textSecondary }}
            >
              Gửi thêm lời chúc khác
            </button>
          </motion.div>
        )}

        {/* Interactive RSVP Form Drawer */}
        <AnimatePresence initial={false}>
          {isFormOpen && !isSubmitted && (
            <motion.div
              key="rsvp-form-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <form
                onSubmit={handleSubmit}
                className="space-y-4 text-left pt-4 mt-1 border-t"
                style={{ borderColor: `${theme.accentGold}25` }}
              >
              {/* Name */}
              <div className="space-y-1">
                <label htmlFor="rsvp-guest-name" className="text-[11px] font-sans font-semibold uppercase tracking-wider block" style={{ color: theme.accentGold }}>
                  Họ và Tên khách mời *
                </label>
                <input
                  id="rsvp-guest-name"
                  name="guestName"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    hasEditedNameRef.current = true;
                    setName(e.target.value);
                  }}
                  placeholder="Ví dụ: Anh Nam & Gia đình"
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs font-serif border focus:outline-none focus:ring-1"
                  style={{
                    backgroundColor: theme.bg,
                    borderColor: `${theme.accentGold}60`,
                    color: theme.textPrimary,
                  }}
                />
              </div>

              {/* Side Selection */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-sans font-semibold uppercase tracking-wider block" style={{ color: theme.accentGold }}>
                  Quý khách là khách của:
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'groom', label: 'Nhà Trai' },
                    { id: 'bride', label: 'Nhà Gái' },
                    { id: 'both', label: 'Cả Hai Bên' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSide(item.id as 'groom' | 'bride' | 'both')}
                      className={`py-2 px-1 text-xs rounded-lg font-sans border transition-colors text-center cursor-pointer ${side === item.id ? 'font-bold shadow-sm' : 'opacity-70'
                        }`}
                      style={{
                        backgroundColor: side === item.id ? `${theme.accentGold}25` : theme.bg,
                        borderColor: side === item.id ? theme.accentGold : `${theme.accentGold}35`,
                        color: theme.textPrimary,
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Attendance confirmation */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-sans font-semibold uppercase tracking-wider block" style={{ color: theme.accentGold }}>
                  Xác nhận tham dự:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAttendance('attending')}
                    className={`py-2.5 px-2 text-xs rounded-xl font-sans border flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${attendance === 'attending' ? 'font-bold shadow-sm' : 'opacity-70'
                      }`}
                    style={{
                      backgroundColor: attendance === 'attending' ? `${theme.accentGold}25` : theme.bg,
                      borderColor: attendance === 'attending' ? theme.accentGold : `${theme.accentGold}35`,
                      color: theme.textPrimary,
                    }}
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Chắc chắn sẽ tới</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAttendance('not_attending')}
                    className={`py-2.5 px-2 text-xs rounded-xl font-sans border flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${attendance === 'not_attending' ? 'font-bold shadow-sm' : 'opacity-70'
                      }`}
                    style={{
                      backgroundColor: attendance === 'not_attending' ? `${theme.accentGold}25` : theme.bg,
                      borderColor: attendance === 'not_attending' ? theme.accentGold : `${theme.accentGold}35`,
                      color: theme.textPrimary,
                    }}
                  >
                    <Heart className="w-3.5 h-3.5 text-rose-500" />
                    <span>Lời chúc từ xa</span>
                  </button>
                </div>
              </div>

              {/* Guest Count (if attending) */}
              {attendance === 'attending' && (
                <div className="space-y-1.5">
                  <span className="text-[11px] font-sans font-semibold uppercase tracking-wider block" style={{ color: theme.accentGold }}>
                    Số người đi cùng:
                  </span>
                  <div className="flex gap-2">
                    {[0, 1, 2, 3].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setGuestCount(num)}
                        className={`flex-1 py-1.5 text-xs rounded-lg font-serif border cursor-pointer ${guestCount === num ? 'font-bold' : 'opacity-70'
                          }`}
                        style={{
                          backgroundColor: guestCount === num ? theme.accentGold : theme.bg,
                          color: guestCount === num ? '#FFFDF9' : theme.textPrimary,
                          borderColor: `${theme.accentGold}40`,
                        }}
                      >
                        {num === 3 ? '3+' : num}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 3D Chibi Sticker Picker */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-sans font-semibold uppercase tracking-wider block" style={{ color: theme.accentGold }}>
                    Chọn Sticker Chibi đính kèm:
                  </span>
                  <span
                    className="text-[10px] font-serif italic px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: `${theme.accentGold}18`,
                      color: theme.textPrimary,
                    }}
                  >
                    {activeSticker.label}
                  </span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {WEDDING_STICKERS.map((stickerItem) => {
                    const isPicked = selectedSticker === stickerItem.id;
                    return (
                      <button
                        key={stickerItem.id}
                        type="button"
                        onClick={() => setSelectedSticker(stickerItem.id)}
                        title={stickerItem.label}
                        aria-label={`Chọn sticker ${stickerItem.label}`}
                        className={`relative p-1.5 rounded-xl border transition-transform cursor-pointer active:scale-95 ${
                          isPicked ? 'scale-105 shadow-md' : 'opacity-75 hover:opacity-100'
                        }`}
                        style={{
                          backgroundColor: isPicked ? `${theme.accentGold}24` : theme.bg,
                          borderColor: isPicked ? theme.accentGold : `${theme.accentGold}30`,
                          boxShadow: isPicked ? `0 6px 14px -4px ${theme.accentGold}55` : undefined,
                        }}
                      >
                        <Image
                          src={stickerItem.src}
                          alt={stickerItem.label}
                          width={48}
                          height={48}
                          sizes="52px"
                          className="w-10 h-10 sm:w-11 sm:h-11 object-contain mx-auto pointer-events-none"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1">
                <label htmlFor="rsvp-message" className="text-[11px] font-sans font-semibold uppercase tracking-wider block" style={{ color: theme.accentGold }}>
                  Lời chúc gửi tới Cô Dâu & Chú Rể
                </label>
                <textarea
                  id="rsvp-message"
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Gửi lời chúc phúc yêu thương của bạn..."
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs font-serif border focus:outline-none focus:ring-1 resize-none"
                  style={{
                    backgroundColor: theme.bg,
                    borderColor: `${theme.accentGold}60`,
                    color: theme.textPrimary,
                  }}
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-3 px-4 rounded-xl font-sans text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-60"
                  style={{
                    backgroundColor: theme.buttonBg,
                    color: theme.buttonText,
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Đang Gửi...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Gửi Xác Nhận</span>
                    </>
                  )}
                </motion.button>

                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="py-3 px-4 rounded-xl text-xs font-semibold border cursor-pointer"
                  style={{
                    borderColor: `${theme.accentGold}40`,
                    color: theme.textSecondary,
                  }}
                >
                  Thu gọn
                </button>
              </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Infinite Wishes Marquee Ticker */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center gap-2 text-xs px-1">
          <Heart className="w-3.5 h-3.5 fill-current" style={{ color: theme.accentGold }} />
          <span className="font-sans font-semibold tracking-wider uppercase text-[10px]" style={{ color: theme.accentGold }}>
            DÒNG LỜI CHÚC YÊU THƯƠNG
          </span>
        </div>

        {/* Marquee Container with Overflow Hidden */}
        <div className="relative w-full overflow-hidden py-1">
          <div className="animate-marquee flex gap-3">
            {[...wishes, ...wishes].map((item, idx) => {
              const wishSticker = getStickerById(item.sticker, idx);
              return (
                <div
                  key={`${item.id}-${idx}`}
                  className="py-2 px-3.5 rounded-xl border flex items-center gap-2 shrink-0 shadow-2xs"
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: `${theme.accentGold}30`,
                  }}
                >
                  <Image
                    src={wishSticker.src}
                    alt={wishSticker.label}
                    width={24}
                    height={24}
                    sizes="24px"
                    className="w-6 h-6 object-contain shrink-0"
                  />
                  <span className="font-serif text-xs font-semibold" style={{ color: theme.textPrimary }}>
                    {item.name}:
                  </span>
                  <span className="font-serif italic text-xs truncate max-w-[200px]" style={{ color: theme.textSecondary }}>
                    “{item.message}”
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Guestbook List (Lời Chúc Gần Đây) */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between text-xs px-1">
          <div className="flex items-center gap-2">
            <MessageSquareHeart className="w-4 h-4" style={{ color: theme.accentGold }} />
            <span className="font-sans font-semibold tracking-wider uppercase text-[11px]" style={{ color: theme.accentGold }}>
              SỔ LƯU BÚT ĐÁM CƯỚI
            </span>
          </div>
          <span className="text-[11px] font-sans opacity-70" style={{ color: theme.textSecondary }}>
            {wishes.length} lời chúc
          </span>
        </div>

        <div className="space-y-3">
          {wishes.map((entry, idx) => {
            const names = entry.name.trim().split(' ');
            const initials = names.length > 1 ? `${names[0][0]}${names[names.length - 1][0]}` : names[0]?.slice(0, 2) || '❤️';
            const entrySticker = getStickerById(entry.sticker, idx);
            const isBouncing = bouncingWishId === entry.id;

            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={REVEAL_TRANSITION}
                className="p-4 rounded-2xl border transition-shadow shadow-sm hover:shadow-md flex items-center gap-3 relative"
                style={{
                  backgroundColor: theme.cardBg,
                  borderColor: `${theme.accentGold}25`,
                }}
              >
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {/* Initials Avatar */}
                      <div
                        className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center font-serif text-xs font-bold uppercase shadow-inner"
                        style={{
                          backgroundColor: `${theme.accentGold}25`,
                          color: theme.accentGold,
                          border: `1px solid ${theme.accentGold}50`,
                        }}
                      >
                        {initials}
                      </div>

                      <div className="min-w-0">
                        <h4 className="font-serif text-sm font-semibold truncate" style={{ color: theme.textPrimary }}>
                          {entry.name}
                        </h4>
                        <p className="text-[10px] font-sans opacity-60" style={{ color: theme.textSecondary }}>
                          {entry.relation} · {entry.createdAt}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="font-serif text-xs leading-relaxed italic pl-10" style={{ color: theme.textSecondary }}>
                    “{entry.message}”
                  </p>
                </div>

                {/* 3D Embossed Pop-Out Chibi Sticker Stamp */}
                <div className="shrink-0" style={{ perspective: '600px' }}>
                  <motion.button
                    type="button"
                    onClick={() => {
                      setBouncingWishId(entry.id);
                      setTimeout(() => {
                        setBouncingWishId((curr) => (curr === entry.id ? null : curr));
                      }, 520);
                    }}
                    animate={
                      isBouncing
                        ? { rotateY: [0, 28, -22, 0], scale: [1, 1.18, 1] }
                        : { rotateY: 0, scale: 1 }
                    }
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    title={`Sticker: ${entrySticker.label}`}
                    aria-label={`Chạm để lắc sticker ${entrySticker.label}`}
                    className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center cursor-pointer select-none ${
                      idx % 2 === 0 ? 'rotate-[5deg]' : 'rotate-[-5deg]'
                    }`}
                    style={{
                      backgroundColor: `${theme.accentGold}12`,
                      border: `1px solid ${theme.accentGold}35`,
                      boxShadow: '0 8px 14px -6px rgba(0,0,0,0.2)',
                    }}
                  >
                    <Image
                      src={entrySticker.src}
                      alt={entrySticker.label}
                      width={56}
                      height={56}
                      sizes="64px"
                      className="w-12 h-12 sm:w-14 sm:h-14 object-contain pointer-events-none"
                      style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.22))' }}
                    />
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Chân Thành Cảm Ơn Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 16 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={REVEAL_VIEWPORT}
        transition={REVEAL_TRANSITION}
        className="pt-16 pb-8 text-center space-y-5"
      >
        {/* Botanical Flourish Emblem */}
        {theme.botanicalMotif && (
          <div className="relative w-16 h-24 mx-auto -mb-3 pointer-events-none select-none opacity-90 drop-shadow-xs">
            <Image
              src={theme.botanicalMotif}
              alt="Botanical Emblem"
              fill
              sizes="80px"
              className="object-contain"
            />
          </div>
        )}

        {/* Couple Circle Portrait with Rotating Halo */}
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
          {/* Animated Rotating Golden Ring */}
          <div
            className="absolute inset-0 rounded-full border border-dashed pointer-events-none opacity-60 animate-spin-slow"
            style={{ borderColor: theme.accentGold }}
          />
          {/* Breathing Glow */}
          <div
            className="absolute inset-2 rounded-full blur-md opacity-30 animate-pulse pointer-events-none"
            style={{ backgroundColor: theme.accentGold }}
          />
          <div className="relative w-20 h-20 rounded-full overflow-hidden shadow-lg border-2 z-10" style={{ borderColor: theme.accentGold }}>
            <Image
              src={config.couple.thanksImage}
              alt={`${config.couple.groom.name} & ${config.couple.bride.name}`}
              fill
              sizes="100px"
              className="object-cover"
              style={{ objectPosition: config.couple.thanksImagePosition || 'center 20%' }}
            />
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-serif text-2xl sm:text-3xl font-normal" style={{ color: theme.textPrimary }}>
            Chân Thành Cảm Ơn!
          </h3>

          <p className="font-sans text-xs sm:text-sm leading-relaxed max-w-sm mx-auto opacity-85 px-4" style={{ color: theme.textSecondary }}>
            Sự hiện diện và lời chúc phúc của quý khách là niềm vinh hạnh và món quà quý giá nhất đối với chúng tôi và toàn thể gia đình.
          </p>
        </div>

        <div className="pt-2 space-y-1">
          <h4 className="font-serif text-xl font-normal tracking-wide" style={{ color: theme.textPrimary }}>
            {config.couple.groom.name} & {config.couple.bride.name}
          </h4>
          <p className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase opacity-75" style={{ color: theme.accentGold }}>
            {config.couple.locationShort.toUpperCase()} · {config.couple.weddingDateSolar}
          </p>
        </div>
      </motion.div>
    </section>
  );
});
RSVPAndGuestbook.displayName = 'RSVPAndGuestbook';

export default RSVPAndGuestbook;
