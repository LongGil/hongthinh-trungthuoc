'use client';

import React from 'react';
import {Heart, Clock, BookOpen, CheckSquare, Share2} from 'lucide-react';
import {ThemeColors} from '@/lib/themes';

interface BottomNavProps {
  theme: ThemeColors;
  onOpenCover: () => void;
  onOpenShareModal: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  theme,
  onOpenCover,
  onOpenShareModal,
}) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <>
      {/* Floating Share / Quick Invite Button at Bottom Right (matching image_be3870f0.png) */}
      <button
        onClick={onOpenShareModal}
        className="fixed bottom-20 right-4 z-40 p-3 rounded-full shadow-xl transition-transform hover:scale-110 active:scale-95 cursor-pointer border flex items-center justify-center"
        style={{
          backgroundColor: theme.buttonBg,
          color: theme.buttonText,
          borderColor: `${theme.accentGold}80`,
          boxShadow: '0 8px 25px -4px rgba(0,0,0,0.3)',
        }}
        title="Tạo link mời riêng cho khách"
      >
        <Share2 className="w-5 h-5" />
      </button>

      {/* Fixed Bottom Nav Bar (matching image_be3870f0.png) */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-30 border-t backdrop-blur-md transition-colors"
        style={{
          backgroundColor: theme.navBg,
          borderColor: `${theme.accentGold}25`,
        }}
      >
        <div className="max-w-[500px] mx-auto px-4 h-14 flex items-center justify-around">
          <button
            onClick={() => {
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className="flex flex-col items-center justify-center gap-1 text-[10px] font-sans font-semibold tracking-wider uppercase transition-colors"
            style={{color: theme.accentGold}}
          >
            <Heart className="w-4 h-4 fill-current opacity-85" />
            <span>INVITE</span>
          </button>

          <button
            onClick={() => scrollTo('events')}
            className="flex flex-col items-center justify-center gap-1 text-[10px] font-sans font-semibold tracking-wider uppercase opacity-75 hover:opacity-100 transition-colors"
            style={{color: theme.textSecondary}}
          >
            <Clock className="w-4 h-4" />
            <span>EVENTS</span>
          </button>

          <button
            onClick={() => scrollTo('love-story')}
            className="flex flex-col items-center justify-center gap-1 text-[10px] font-sans font-semibold tracking-wider uppercase opacity-75 hover:opacity-100 transition-colors"
            style={{color: theme.textSecondary}}
          >
            <BookOpen className="w-4 h-4" />
            <span>STORY</span>
          </button>

          <button
            onClick={() => scrollTo('rsvp')}
            className="flex flex-col items-center justify-center gap-1 text-[10px] font-sans font-semibold tracking-wider uppercase opacity-75 hover:opacity-100 transition-colors"
            style={{color: theme.textSecondary}}
          >
            <CheckSquare className="w-4 h-4" />
            <span>RSVP</span>
          </button>
        </div>
      </nav>
    </>
  );
};

export default BottomNav;
