'use client';

import React, {useState, useEffect, useRef} from 'react';
import Image from 'next/image';
import {motion, AnimatePresence} from 'motion/react';
import {X, Gift, Copy, Check, Download} from 'lucide-react';
import {WeddingConfig} from '@/src/weddingConfig';
import {ThemeColors} from '@/lib/themes';

interface GiftBoxModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: WeddingConfig;
  theme: ThemeColors;
}

export const GiftBoxModal: React.FC<GiftBoxModalProps> = ({
  isOpen,
  onClose,
  config,
  theme,
}) => {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const giftBox = config.giftBox;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!giftBox) return null;

  const handleCopyAccount = async () => {
    const accountNumber = giftBox.accountNumber;
    let didCopy = false;

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(accountNumber);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy && typeof document !== 'undefined') {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = accountNumber;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        textarea.style.pointerEvents = 'none';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        didCopy = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      setCopied(true);
      if (typeof window !== 'undefined' && 'vibrate' in navigator) {
        try {
          navigator.vibrate([15, 30, 15]);
        } catch {
          // ignore
        }
      }
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2500);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 sm:bg-black/65 sm:backdrop-blur-sm select-none"
        >
          <motion.div
            initial={{opacity: 0, scale: 0.94, y: 16}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.94, y: 16}}
            transition={{duration: 0.24, ease: [0.22, 1, 0.36, 1]}}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={giftBox.title}
            className="relative w-full max-w-sm max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl border p-5 space-y-4"
            style={{
              backgroundColor: theme.cardBg,
              borderColor: `${theme.accentGold}60`,
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between border-b pb-3"
              style={{borderColor: `${theme.accentGold}25`}}
            >
              <div className="flex items-center gap-2">
                <Gift className="w-5 h-5" style={{color: theme.accentGold}} />
                <div>
                  <h3 className="font-serif text-lg font-bold" style={{color: theme.textPrimary}}>
                    {giftBox.title}
                  </h3>
                  <p className="text-[11px] font-sans opacity-75" style={{color: theme.textSecondary}}>
                    {giftBox.subtitle}
                  </p>
                </div>
              </div>

              <motion.button
                whileHover={{scale: 1.1}}
                whileTap={{scale: 0.9}}
                type="button"
                onClick={onClose}
                aria-label="Đóng hộp quà mừng"
                className="p-1.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
                style={{color: theme.textPrimary}}
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Optional Note */}
            {giftBox.note && (
              <p
                className="text-xs italic font-serif text-center leading-relaxed px-1"
                style={{color: theme.textSecondary}}
              >
                {giftBox.note}
              </p>
            )}

            {/* QR Image */}
            <div
              className="p-3 rounded-2xl border flex items-center justify-center"
              style={{
                backgroundColor: theme.bg,
                borderColor: `${theme.accentGold}35`,
              }}
            >
              <Image
                src={giftBox.qrImage}
                alt={`Mã QR mừng cưới ${giftBox.accountName}`}
                width={450}
                height={850}
                unoptimized
                className="w-full max-w-[230px] h-auto mx-auto rounded-xl shadow-md"
              />
            </div>

            {/* Bank Details */}
            <div
              className="p-3.5 rounded-xl border space-y-2 text-xs font-sans"
              style={{
                backgroundColor: theme.bg,
                borderColor: `${theme.accentGold}35`,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="opacity-70" style={{color: theme.textSecondary}}>
                  Ngân hàng
                </span>
                <span className="font-semibold" style={{color: theme.textPrimary}}>
                  {giftBox.bankName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="opacity-70" style={{color: theme.textSecondary}}>
                  Chủ tài khoản
                </span>
                <span className="font-semibold text-right" style={{color: theme.textPrimary}}>
                  {giftBox.accountName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="opacity-70" style={{color: theme.textSecondary}}>
                  Số tài khoản
                </span>
                <span
                  className="font-mono font-bold tracking-wide select-all"
                  style={{color: theme.accentGold}}
                >
                  {giftBox.accountNumber}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-1 flex gap-2">
              <motion.button
                whileHover={{scale: 1.02}}
                whileTap={{scale: 0.98}}
                type="button"
                onClick={handleCopyAccount}
                className="flex-1 py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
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
                <span>{copied ? 'Đã Sao Chép STK!' : 'Sao Chép STK'}</span>
              </motion.button>

              <motion.a
                whileHover={{scale: 1.02}}
                whileTap={{scale: 0.98}}
                href={giftBox.qrImage}
                download="QR-Mung-Cuoi-Hoang-Hong-Thinh.jpg"
                className="py-3 px-4 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 cursor-pointer"
                style={{
                  borderColor: `${theme.accentGold}40`,
                  color: theme.textPrimary,
                }}
              >
                <Download className="w-4 h-4" style={{color: theme.accentGold}} />
                <span>Tải QR</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GiftBoxModal;
