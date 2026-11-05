'use client';

import React, {useState, useEffect} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {X, Share2, Copy, Check} from 'lucide-react';
import {ThemeColors} from '@/lib/themes';

interface QuickInviteModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeColors;
  currentGuestName: string;
  onSelectGuest: (name: string) => void;
}

export const QuickInviteModal: React.FC<QuickInviteModalProps> = ({
  isOpen,
  onClose,
  theme,
  currentGuestName,
  onSelectGuest,
}) => {
  const [customName, setCustomName] = useState(currentGuestName || '');
  const [copied, setCopied] = useState(false);
  const [originUrl, setOriginUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOriginUrl(window.location.origin);
    }
  }, []);

  const sampleGuests = [
    'Gia đình Anh Nam',
    'Bạn thân Thuỳ Linh',
    'Vợ chồng anh Quân',
    'Em gái & Bạn trai',
    'Hội bạn thân Cấp 3',
    'Quý khách và Gia đình',
  ];

  const generatedLink = `${originUrl}/?to=${encodeURIComponent(customName.trim() || 'Quý khách và Gia đình')}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedLink);
      setCopied(true);
      if (typeof window !== 'undefined' && 'vibrate' in navigator) {
        try {
          navigator.vibrate([15, 30, 15]);
        } catch {
          // ignore
        }
      }
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleApply = (name: string) => {
    setCustomName(name);
    onSelectGuest(name);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm select-none">
          <motion.div
            initial={{opacity: 0, scale: 0.92, y: 24}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.92, y: 24}}
            transition={{type: 'spring', damping: 25, stiffness: 320}}
            className="relative w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border p-6 space-y-5"
            style={{
              backgroundColor: theme.cardBg,
              borderColor: `${theme.accentGold}60`,
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b pb-3" style={{borderColor: `${theme.accentGold}25`}}>
              <div className="flex items-center gap-2">
                <Share2 className="w-5 h-5" style={{color: theme.accentGold}} />
                <div>
                  <h3 className="font-serif text-lg font-bold" style={{color: theme.textPrimary}}>
                    Tạo Link Mời Đích Danh
                  </h3>
                  <p className="text-[11px] font-sans opacity-75" style={{color: theme.textSecondary}}>
                    Tạo liên kết có tên khách trên bì thư thiệp cưới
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

            {/* Input name */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-sans font-semibold uppercase tracking-wider block" style={{color: theme.accentGold}}>
                Tên Khách Mời hiển thị trên thiệp:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => {
                    setCustomName(e.target.value);
                    onSelectGuest(e.target.value);
                  }}
                  placeholder="Ví dụ: Gia đình Anh Nam"
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs font-serif border focus:outline-none focus:ring-1"
                  style={{
                    backgroundColor: theme.bg,
                    borderColor: `${theme.accentGold}60`,
                    color: theme.textPrimary,
                  }}
                />
              </div>
            </div>

            {/* Sample Presets */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-sans uppercase tracking-wider block opacity-70" style={{color: theme.textSecondary}}>
                Gợi ý mẫu nhanh:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {sampleGuests.map((guest) => (
                  <motion.button
                    key={guest}
                    whileHover={{scale: 1.04}}
                    whileTap={{scale: 0.96}}
                    type="button"
                    onClick={() => handleApply(guest)}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-sans border transition-all cursor-pointer"
                    style={{
                      backgroundColor: customName === guest ? `${theme.accentGold}25` : theme.bg,
                      borderColor: customName === guest ? theme.accentGold : `${theme.accentGold}35`,
                      color: theme.textPrimary,
                    }}
                  >
                    {guest}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Generated Link Box */}
            <div
              className="p-3 rounded-xl border space-y-2"
              style={{
                backgroundColor: theme.bg,
                borderColor: `${theme.accentGold}35`,
              }}
            >
              <p className="text-[10px] font-sans uppercase tracking-wider opacity-65" style={{color: theme.textSecondary}}>
                Đường dẫn liên kết:
              </p>
              <p className="text-[11px] font-mono break-all line-clamp-2 select-all" style={{color: theme.textPrimary}}>
                {generatedLink}
              </p>
            </div>

            {/* Actions */}
            <div className="pt-2 flex gap-2">
              <motion.button
                whileHover={{scale: 1.02}}
                whileTap={{scale: 0.98}}
                type="button"
                onClick={handleCopy}
                className="flex-1 py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                style={{
                  backgroundColor: theme.buttonBg,
                  color: theme.buttonText,
                }}
              >
                {copied ? (
                  <motion.div initial={{scale: 0, rotate: -45}} animate={{scale: 1, rotate: 0}}>
                    <Check className="w-4 h-4 text-emerald-400" />
                  </motion.div>
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{copied ? 'Đã Sao Chép Link!' : 'Sao Chép Link Mời'}</span>
              </motion.button>

              <motion.button
                whileHover={{scale: 1.02}}
                whileTap={{scale: 0.98}}
                type="button"
                onClick={onClose}
                className="py-3 px-4 rounded-xl text-xs font-semibold border cursor-pointer"
                style={{
                  borderColor: `${theme.accentGold}40`,
                  color: theme.textSecondary,
                }}
              >
                Xong
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default QuickInviteModal;
