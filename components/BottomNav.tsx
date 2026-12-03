'use client';

import React, {useState, useEffect, useRef} from 'react';
import {Heart, Clock, BookOpen, CheckSquare} from 'lucide-react';
import {ThemeColors} from '@/lib/themes';

interface BottomNavProps {
  theme: ThemeColors;
  onOpenCover: () => void;
  onOpenShareModal?: () => void;
  isImmersive?: boolean;
}

type TabType = 'invite' | 'story' | 'events' | 'rsvp';

export const BottomNav: React.FC<BottomNavProps> = ({
  theme,
  isImmersive = false,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('invite');
  const isManualScrolling = useRef<boolean>(false);
  const scrollLockTimer = useRef<NodeJS.Timeout | null>(null);

  // Smooth & optimized active section detection via IntersectionObserver (zero forced reflow)
  useEffect(() => {
    const sectionIds: {id: string; tab: TabType}[] = [
      {id: 'love-story', tab: 'story'},
      {id: 'events', tab: 'events'},
      {id: 'gallery', tab: 'events'},
      {id: 'rsvp', tab: 'rsvp'},
    ];

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const visibleMap: Record<string, number> = {};

    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualScrolling.current) return;

        entries.forEach((entry) => {
          visibleMap[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0;
        });

        if (window.scrollY < 300) {
          setActiveTab('invite');
          return;
        }

        let currentActive: TabType = 'invite';
        for (const item of sectionIds) {
          if ((visibleMap[item.id] || 0) > 0) {
            currentActive = item.tab;
          }
        }
        setActiveTab(currentActive);
      },
      {
        root: null,
        rootMargin: '-15% 0px -45% 0px',
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sectionIds.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    const handleScrollTop = () => {
      if (isManualScrolling.current) return;
      if (window.scrollY < 300) {
        setActiveTab('invite');
      }
    };

    window.addEventListener('scroll', handleScrollTop, {passive: true});

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTop);
      if (scrollLockTimer.current) {
        clearTimeout(scrollLockTimer.current);
      }
    };
  }, []);

  const scrollTo = (id: string, tab: TabType) => {
    setActiveTab(tab);
    isManualScrolling.current = true;

    if (id === 'top') {
      window.scrollTo({top: 0, behavior: 'smooth'});
    } else {
      const el = document.getElementById(id);
      if (el) {
        // Precise vertical-only scrolling with offset for sticky navbar, avoiding horizontal shifts or scrollbar toggles
        const navOffset = 64;
        const targetTop = el.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: 'smooth',
        });
      }
    }

    if (scrollLockTimer.current) {
      clearTimeout(scrollLockTimer.current);
    }
    // Lock manual scroll long enough for the smooth scroll animation to finish on tall mobile screens
    scrollLockTimer.current = setTimeout(() => {
      isManualScrolling.current = false;
    }, 1400);
  };

  // Correct order of physical sections on the page: INVITE -> STORY -> EVENTS -> RSVP
  const navItems = [
    {id: 'invite', target: 'top', label: 'INVITE', icon: Heart},
    {id: 'story', target: 'love-story', label: 'STORY', icon: BookOpen},
    {id: 'events', target: 'events', label: 'EVENTS', icon: Clock},
    {id: 'rsvp', target: 'rsvp', label: 'RSVP', icon: CheckSquare},
  ];

  const activeIndex = Math.max(0, navItems.findIndex((i) => i.id === activeTab));

  return (
    <nav
      aria-hidden={isImmersive}
      className={`fixed bottom-0 left-0 right-0 z-30 border-t sm:backdrop-blur-md select-none transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isImmersive ? 'translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
      style={{
        backgroundColor: theme.navBg.replace('0.92', '0.97'),
        borderColor: `${theme.accentGold}25`,
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
    >
      <div className="max-w-[500px] mx-auto px-2 h-14 grid grid-cols-4 place-items-center relative">
        {/* Sliding Active Highlight Pill (pure GPU translate3d, zero FLIP layout reads) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-2 right-2 grid grid-cols-4 items-center"
        >
          <div
            className="flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{transform: `translate3d(${activeIndex * 100}%, 0, 0)`}}
          >
            <span
              className="block h-11 w-16 rounded-xl"
              style={{
                backgroundColor: `${theme.accentGold}18`,
                border: `1px solid ${theme.accentGold}40`,
              }}
            />
          </div>
        </div>

        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const IconComponent = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.target, item.id as TabType)}
              className="relative z-10 flex flex-col items-center justify-center gap-0.5 h-11 w-16 rounded-xl cursor-pointer active:opacity-75 transition-opacity"
              style={{
                color: isActive ? theme.accentGold : theme.textSecondary,
              }}
            >
              <IconComponent
                className={`w-4 h-4 transition-transform duration-200 ${
                  isActive ? 'scale-110 fill-current opacity-95' : 'opacity-70'
                }`}
              />
              <span
                className={`text-[10px] font-sans tracking-wider uppercase font-semibold transition-opacity duration-200 ${
                  isActive ? 'opacity-100' : 'opacity-65'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
