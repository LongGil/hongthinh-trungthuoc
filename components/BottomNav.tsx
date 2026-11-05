'use client';

import React, {useState, useEffect} from 'react';
import {motion} from 'motion/react';
import {Heart, Clock, BookOpen, CheckSquare, Share2} from 'lucide-react';
import {ThemeColors} from '@/lib/themes';

interface BottomNavProps {
  theme: ThemeColors;
  onOpenCover: () => void;
  onOpenShareModal: () => void;
}

type TabType = 'invite' | 'events' | 'story' | 'rsvp';

export const BottomNav: React.FC<BottomNavProps> = ({
  theme,
  onOpenCover,
  onOpenShareModal,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('invite');

  // Track active section via IntersectionObserver or scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 250;
      const eventsEl = document.getElementById('events');
      const storyEl = document.getElementById('love-story');
      const rsvpEl = document.getElementById('rsvp');

      if (rsvpEl && scrollPos >= rsvpEl.offsetTop) {
        setActiveTab('rsvp');
      } else if (eventsEl && scrollPos >= eventsEl.offsetTop) {
        setActiveTab('events');
      } else if (storyEl && scrollPos >= storyEl.offsetTop) {
        setActiveTab('story');
      } else {
        setActiveTab('invite');
      }
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string, tab: TabType) => {
    setActiveTab(tab);
    if (id === 'top') {
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const navItems = [
    {id: 'invite', target: 'top', label: 'INVITE', icon: Heart},
    {id: 'events', target: 'events', label: 'EVENTS', icon: Clock},
    {id: 'story', target: 'love-story', label: 'STORY', icon: BookOpen},
    {id: 'rsvp', target: 'rsvp', label: 'RSVP', icon: CheckSquare},
  ];

  return (
    <>
      {/* Floating Share / Quick Invite Button at Bottom Right with Pulse Glow */}
      <motion.button
        whileHover={{scale: 1.12}}
        whileTap={{scale: 0.9}}
        onClick={onOpenShareModal}
        className="fixed bottom-20 right-4 z-40 p-3.5 rounded-full shadow-2xl cursor-pointer border flex items-center justify-center group"
        style={{
          backgroundColor: theme.buttonBg,
          color: theme.buttonText,
          borderColor: `${theme.accentGold}90`,
          boxShadow: '0 8px 25px -4px rgba(0,0,0,0.35)',
        }}
        title="Tạo link mời riêng cho khách"
      >
        <div className="absolute inset-0 rounded-full animate-ping opacity-20 pointer-events-none" style={{backgroundColor: theme.accentGold}} />
        <Share2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
      </motion.button>

      {/* Fixed Bottom Nav Bar with Sliding Active Capsule */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-30 border-t backdrop-blur-md transition-colors select-none"
        style={{
          backgroundColor: theme.navBg,
          borderColor: `${theme.accentGold}25`,
        }}
      >
        <div className="max-w-[500px] mx-auto px-3 h-14 flex items-center justify-around relative">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const IconComponent = item.icon;

            return (
              <motion.button
                key={item.id}
                whileTap={{scale: 0.88}}
                onClick={() => scrollTo(item.target, item.id as TabType)}
                className="relative flex flex-col items-center justify-center gap-0.5 py-1 px-3.5 rounded-xl transition-colors cursor-pointer"
                style={{
                  color: isActive ? theme.accentGold : theme.textSecondary,
                }}
              >
                {/* Sliding Active Highlight Pill */}
                {isActive && (
                  <motion.span
                    layoutId="activeBottomTabPill"
                    transition={{type: 'spring', stiffness: 380, damping: 30}}
                    className="absolute inset-0 rounded-xl pointer-events-none"
                    style={{
                      backgroundColor: `${theme.accentGold}18`,
                      border: `1px solid ${theme.accentGold}40`,
                    }}
                  />
                )}

                <IconComponent className={`w-4 h-4 ${isActive ? 'fill-current opacity-90' : 'opacity-70'}`} />
                <span className={`text-[10px] font-sans tracking-wider uppercase ${isActive ? 'font-bold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default BottomNav;
