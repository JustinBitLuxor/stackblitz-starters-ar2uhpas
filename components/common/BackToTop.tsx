'use client';

import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import { useTheme } from '@/theme/ThemeProvider';

export default function BackToTop() {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  // 滚动监听
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const showThreshold = 300; // 显示阈值
          const scrollThreshold = 50; // 滚动阈值

          // 滚动超过300px时显示按钮
          if (currentScrollY > showThreshold) {
            setIsVisible(true);
          } else {
            setIsVisible(false);
          }

          setLastScrollY(currentScrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // 回到顶部
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-20 right-4 w-12 h-12 text-white rounded-full shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl transition-all duration-300 ease-out z-40 ${
        isVisible 
          ? 'opacity-100 translate-y-0 scale-100' 
          : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
      }`}
      style={{ background: 'var(--theme-gradient)' }}
      aria-label="回到顶部"
    >
      <ChevronUp className="w-6 h-6 mx-auto" />
    </button>
  );
} 