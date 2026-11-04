'use client';

import React, {useState, useEffect} from 'react';
import Image from 'next/image';
import {motion, AnimatePresence} from 'motion/react';
import {
  Mail,
  Heart,
  Sparkles,
  CheckCircle,
  Send,
  Users,
  Check,
  UserCheck,
  MessageSquareHeart,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {WeddingConfig, GuestbookEntry} from '@/src/weddingConfig';
import {ThemeColors} from '@/lib/themes';

interface RSVPAndGuestbookProps {
  config: WeddingConfig;
  theme: ThemeColors;
  guestName: string;
}

export const RSVPAndGuestbook: React.FC<RSVPAndGuestbookProps> = ({
  config,
  theme,
  guestName,
}) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [wishes, setWishes] = useState<GuestbookEntry[]>(config.initialGuestbook);

  // Form State
  const [name, setName] = useState(guestName || '');
  const [side, setSide] = useState<'groom' | 'bride' | 'both'>('groom');
  const [attendance, setAttendance] = useState<'attending' | 'not_attending'>('attending');
  const [guestCount, setGuestCount] = useState<number>(2);
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    if (guestName && !name) {
      setName(guestName);
    }
  }, [guestName, name]);

  // Load saved wishes from localStorage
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
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newEntry: GuestbookEntry = {
      id: `gb-${Date.now()}`,
      name: name.trim(),
      relation: side === 'groom' ? 'Khách Nhà Trai' : side === 'bride' ? 'Khách Nhà Gái' : 'Bạn của Hai Bên',
      side,
      message: message.trim() || 'Chúc hai bạn trăm năm hạnh phúc, vẹn tròn viên mãn!',
      attendance,
      guestCount: attendance === 'attending' ? guestCount : 0,
      createdAt: 'Vừa xong',
    };

    const updated = [newEntry, ...wishes];
    setWishes(updated);
    try {
      localStorage.setItem('wedding_guestbook_wishes', JSON.stringify(updated));
    } catch {
      // ignore
    }

    setIsSubmitted(true);
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 5000);
  };

  return (
    <section id="rsvp" className="py-16 px-4 max-w-[500px] mx-auto space-y-12 relative">
      {/* Golden Confetti Shower on submit */}
      <AnimatePresence>
        {showCelebration && (
          <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center overflow-hidden">
            {[...Array(25)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  y: -40,
                  x: (Math.random() - 0.5) * 360,
                  opacity: 1,
                  scale: Math.random() * 0.8 + 0.6,
                  rotate: Math.random() * 360,
                }}
                animate={{
                  y: 700,
                  x: (Math.random() - 0.5) * 500,
                  opacity: 0,
                  rotate: Math.random() * 1080,
                }}
                transition={{
                  duration: 3 + Math.random() * 1.5,
                  ease: 'easeOut',
                }}
                className="absolute text-xl"
              >
                {i % 4 === 0 ? '✨' : i % 4 === 1 ? '🌸' : i % 4 === 2 ? '💖' : '🎉'}
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="text-center space-y-2">
        <p
          className="font-sans text-[11px] font-semibold tracking-[0.25em] uppercase"
          style={{color: theme.accentGold}}
        >
          R.S.V.P & BEST WISHES
        </p>

        <h2
          className="font-serif text-3xl sm:text-4xl font-normal tracking-tight"
          style={{color: theme.textPrimary}}
        >
          Xác Nhận Tham Dự
        </h2>

        <p
          className="font-sans text-xs sm:text-sm leading-relaxed opacity-85 px-4"
          style={{color: theme.textSecondary}}
        >
          Sự hiện diện của Quý khách là niềm hạnh phúc viên mãn của chúng tôi. Xin vui lòng xác nhận sớm để hai gia đình chuẩn bị đón tiếp chu đáo nhất.
        </p>
      </div>

      {/* RSVP Main Trigger Card */}
      <motion.div
        layout
        className="p-6 rounded-2xl relative shadow-md transition-all text-center space-y-5"
        style={{
          backgroundColor: theme.cardBg,
          border: `1.5px solid ${theme.cardBorder}`,
        }}
      >
        <div
          className="w-12 h-12 rounded-full mx-auto flex items-center justify-center shadow-inner"
          style={{
            backgroundColor: `${theme.accentGold}20`,
            color: theme.accentGold,
          }}
        >
          <Mail className="w-6 h-6" />
        </div>

        <div className="space-y-1">
          <h3 className="font-serif text-lg font-semibold" style={{color: theme.textPrimary}}>
            Gửi Lời Chúc Mừng & Xác Nhận
          </h3>
          <p className="text-xs font-sans opacity-75" style={{color: theme.textSecondary}}>
            Dành 1 phút để gửi phản hồi và lời chúc ý nghĩa đến cô dâu & chú rể
          </p>
        </div>

        {/* CTA Button to Toggle Form */}
        {!isFormOpen && !isSubmitted && (
          <button
            onClick={() => setIsFormOpen(true)}
            className="w-full py-3.5 px-6 rounded-xl font-sans text-xs font-semibold tracking-[0.16em] uppercase flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
            style={{
              backgroundColor: theme.buttonBg,
              color: theme.buttonText,
              border: `1px solid ${theme.accentGold}80`,
            }}
          >
            <UserCheck className="w-4 h-4" />
            <span>XÁC NHẬN THAM DỰ & GỬI LỜI CHÚC</span>
          </button>
        )}

        {/* Success Confirmation Banner */}
        {isSubmitted && (
          <motion.div
            initial={{opacity: 0, scale: 0.95}}
            animate={{opacity: 1, scale: 1}}
            className="p-4 rounded-xl space-y-2 border"
            style={{
              backgroundColor: `${theme.accentGold}15`,
              borderColor: `${theme.accentGold}50`,
            }}
          >
            <div className="flex items-center justify-center gap-2 text-sm font-semibold" style={{color: theme.accentGold}}>
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              <span>Gửi lời chúc thành công!</span>
            </div>
            <p className="text-xs font-serif italic" style={{color: theme.textPrimary}}>
              Chân thành cảm ơn <span className="font-bold">{name}</span>. Lời chúc của bạn đã được lưu vào sổ lưu bút bên dưới!
            </p>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setIsFormOpen(true);
              }}
              className="text-[11px] underline opacity-75 pt-1"
              style={{color: theme.textSecondary}}
            >
              Gửi thêm lời chúc khác
            </button>
          </motion.div>
        )}

        {/* Interactive RSVP Form Drawer */}
        <AnimatePresence>
          {isFormOpen && !isSubmitted && (
            <motion.form
              initial={{opacity: 0, height: 0}}
              animate={{opacity: 1, height: 'auto'}}
              exit={{opacity: 0, height: 0}}
              onSubmit={handleSubmit}
              className="space-y-4 text-left pt-2 border-t"
              style={{borderColor: `${theme.accentGold}25`}}
            >
              {/* Name */}
              <div className="space-y-1">
                <label className="text-[11px] font-sans font-semibold uppercase tracking-wider block" style={{color: theme.accentGold}}>
                  Họ và Tên khách mời *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ví dụ: Anh Nam & Gia đình"
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs font-serif border focus:outline-none focus:ring-1"
                  style={{
                    backgroundColor: theme.bg,
                    borderColor: `${theme.accentGold}60`,
                    color: theme.textPrimary,
                  }}
                />
              </div>

              {/* Side Selection: Nhà Trai / Nhà Gái */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-sans font-semibold uppercase tracking-wider block" style={{color: theme.accentGold}}>
                  Quý khách là khách của:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    {id: 'groom', label: 'Nhà Trai'},
                    {id: 'bride', label: 'Nhà Gái'},
                    {id: 'both', label: 'Cả Hai Bên'},
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSide(item.id as any)}
                      className={`py-2 px-1 text-xs rounded-lg font-sans border transition-all text-center ${
                        side === item.id ? 'font-bold shadow-sm' : 'opacity-70'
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
                <label className="text-[11px] font-sans font-semibold uppercase tracking-wider block" style={{color: theme.accentGold}}>
                  Xác nhận tham dự:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAttendance('attending')}
                    className={`py-2.5 px-2 text-xs rounded-xl font-sans border flex items-center justify-center gap-1.5 transition-all ${
                      attendance === 'attending' ? 'font-bold shadow-sm' : 'opacity-70'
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
                    className={`py-2.5 px-2 text-xs rounded-xl font-sans border flex items-center justify-center gap-1.5 transition-all ${
                      attendance === 'not_attending' ? 'font-bold shadow-sm' : 'opacity-70'
                    }`}
                    style={{
                      backgroundColor: attendance === 'not_attending' ? `${theme.accentGold}25` : theme.bg,
                      borderColor: attendance === 'not_attending' ? theme.accentGold : `${theme.accentGold}35`,
                      color: theme.textPrimary,
                    }}
                  >
                    <Heart className="w-3.5 h-3.5 text-rose-500" />
                    <span>Gửi chúc từ xa</span>
                  </button>
                </div>
              </div>

              {/* Guest Count (if attending) */}
              {attendance === 'attending' && (
                <div className="space-y-1.5">
                  <label className="text-[11px] font-sans font-semibold uppercase tracking-wider block" style={{color: theme.accentGold}}>
                    Số người đi cùng:
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setGuestCount(num)}
                        className={`flex-1 py-1.5 text-xs rounded-lg font-serif border ${
                          guestCount === num ? 'font-bold' : 'opacity-70'
                        }`}
                        style={{
                          backgroundColor: guestCount === num ? theme.accentGold : theme.bg,
                          color: guestCount === num ? '#FFFDF9' : theme.textPrimary,
                          borderColor: `${theme.accentGold}40`,
                        }}
                      >
                        {num} {num === 4 ? '+' : ''}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Message */}
              <div className="space-y-1">
                <label className="text-[11px] font-sans font-semibold uppercase tracking-wider block" style={{color: theme.accentGold}}>
                  Lời chúc gửi tới Cô Dâu & Chú Rể
                </label>
                <textarea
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
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 rounded-xl font-sans text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 shadow-md"
                  style={{
                    backgroundColor: theme.buttonBg,
                    color: theme.buttonText,
                  }}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Gửi Xác Nhận</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="py-3 px-4 rounded-xl text-xs font-semibold border"
                  style={{
                    borderColor: `${theme.accentGold}40`,
                    color: theme.textSecondary,
                  }}
                >
                  Thu gọn
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Guestbook List (Lời Chúc Gần Đây) */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between text-xs px-1">
          <div className="flex items-center gap-2">
            <MessageSquareHeart className="w-4 h-4" style={{color: theme.accentGold}} />
            <span className="font-sans font-semibold tracking-wider uppercase text-[11px]" style={{color: theme.accentGold}}>
              LỜI CHÚC GẦN ĐÂY
            </span>
          </div>
          <span className="text-[11px] font-sans opacity-70" style={{color: theme.textSecondary}}>
            {wishes.length} lời chúc
          </span>
        </div>

        <div className="space-y-3">
          {wishes.map((entry) => {
            // Get initials
            const names = entry.name.trim().split(' ');
            const initials = names.length > 1 ? `${names[0][0]}${names[names.length - 1][0]}` : names[0]?.slice(0, 2) || '❤️';

            return (
              <motion.div
                key={entry.id}
                initial={{opacity: 0, y: 15}}
                animate={{opacity: 1, y: 0}}
                className="p-4 rounded-2xl border transition-all shadow-sm space-y-2"
                style={{
                  backgroundColor: theme.cardBg,
                  borderColor: `${theme.accentGold}25`,
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    {/* Initials Avatar */}
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center font-serif text-xs font-bold uppercase shadow-inner"
                      style={{
                        backgroundColor: `${theme.accentGold}25`,
                        color: theme.accentGold,
                        border: `1px solid ${theme.accentGold}50`,
                      }}
                    >
                      {initials}
                    </div>

                    <div>
                      <h4 className="font-serif text-sm font-semibold" style={{color: theme.textPrimary}}>
                        {entry.name}
                      </h4>
                      <p className="text-[10px] font-sans opacity-60" style={{color: theme.textSecondary}}>
                        {entry.relation}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-sans opacity-65" style={{color: theme.textSecondary}}>
                    {entry.createdAt}
                  </span>
                </div>

                <p className="font-serif text-xs leading-relaxed italic pl-10" style={{color: theme.textSecondary}}>
                  “{entry.message}”
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Chân Thành Cảm Ơn Section (Exact match with image_be3870f0.png bottom) */}
      <div className="pt-16 pb-8 text-center space-y-5">
        {/* Couple Circle Portrait */}
        <div className="relative w-20 h-20 mx-auto rounded-full overflow-hidden shadow-lg border-2" style={{borderColor: theme.accentGold}}>
          <Image
            src={config.couple.thanksImage}
            alt={`${config.couple.groom.name} & ${config.couple.bride.name}`}
            fill
            sizes="100px"
            className="object-cover"
          />
        </div>

        <div className="space-y-2">
          <h3 className="font-serif text-2xl sm:text-3xl font-normal" style={{color: theme.textPrimary}}>
            Chân Thành Cảm Ơn!
          </h3>

          <p className="font-sans text-xs sm:text-sm leading-relaxed max-w-sm mx-auto opacity-85 px-4" style={{color: theme.textSecondary}}>
            Sự hiện diện và lời chúc phúc của quý khách là niềm vinh hạnh và món quà quý giá nhất đối với chúng tôi và toàn thể gia đình.
          </p>
        </div>

        <div className="pt-2 space-y-1">
          <h4 className="font-serif text-xl font-normal tracking-wide" style={{color: theme.textPrimary}}>
            {config.couple.groom.name} & {config.couple.bride.name}
          </h4>
          <p className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase opacity-75" style={{color: theme.accentGold}}>
            HANOI · OCTOBER 2025
          </p>
        </div>
      </div>
    </section>
  );
};

export default RSVPAndGuestbook;
