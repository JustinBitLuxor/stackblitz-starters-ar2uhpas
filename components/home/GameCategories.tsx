// ✅ components/home/GameCategories.tsx
'use client';

import React, { useRef, useEffect, useCallback, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useCategoryStore } from '@/stores/categoryStore';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTheme } from '@/theme/ThemeProvider';
import { useLocale } from 'next-intl';

interface GameCategoriesProps {
  currentCategory?: string;
}

// 分类图标映射
const categoryIcons: { [key: string]: string } = {
  'Slots': '/images/category/slots.jpg',
  'Perya': '/images/category/perya.jpg',
  'Casino': '/images/category/casino.jpg',
  'Bingo': '/images/category/bingo.jpg',
  'Poker': '/images/category/poker.jpg',
  'Arcade': '/images/category/arcade.jpg',
  'Fishing': '/images/category/fishing.jpg',
};

const categories = [
  { name: 'Slots', color: 'bg-purple-500' },
  { name: 'Perya', color: 'bg-orange-500' },
  { name: 'Casino', color: 'bg-red-500' },
  { name: 'Bingo', color: 'bg-green-500' },
  { name: 'Poker', color: 'bg-blue-500' },
  { name: 'Arcade', color: 'bg-pink-500' },
  { name: 'Fishing', color: 'bg-cyan-500' },
];

const GameCategories: React.FC<GameCategoriesProps> = ({ currentCategory = 'All' }) => {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const categoryRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { setActiveCategory } = useCategoryStore();

  const debouncedScrollToCategory = useCallback((category: string) => {
    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    scrollTimeoutRef.current = setTimeout(() => {
      const container = scrollContainerRef.current;
      const targetButton = categoryRefs.current[category];
      if (!container || !targetButton) return;
      requestAnimationFrame(() => {
        const containerRect = container.getBoundingClientRect();
        const targetRect = targetButton.getBoundingClientRect();
        const targetLeft = targetRect.left - containerRect.left;
        const containerWidth = container.clientWidth;
        const targetWidth = targetButton.offsetWidth;
        const scrollLeft = targetLeft - containerWidth / 2 + targetWidth / 2;
        const isVisible = targetLeft >= 0 && targetLeft + targetWidth <= containerWidth;
        if (!isVisible) {
          container.scrollTo({ left: Math.max(0, scrollLeft), behavior: 'smooth' });
        }
      });
    }, 100);
  }, []);

  useEffect(() => { debouncedScrollToCategory(currentCategory); }, [currentCategory, debouncedScrollToCategory]);

  useEffect(() => {
    if (!scrollContainerRef.current) return;
    const observer = new ResizeObserver(() => debouncedScrollToCategory(currentCategory));
    observer.observe(scrollContainerRef.current);
    return () => {
      observer.disconnect();
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [currentCategory, debouncedScrollToCategory]);

  const { theme } = useTheme();
  
  useEffect(() => {
    const handler = () => {
      if (!document.hidden) setTimeout(() => debouncedScrollToCategory(currentCategory), 200);
    };
    document.addEventListener('visibilitychange', handler);
    return () => document.removeEventListener('visibilitychange', handler);
  }, [currentCategory, debouncedScrollToCategory]);

  const handleCategoryClick = (categoryName: string) => {
    if (categoryName === currentCategory) return;
    setActiveCategory(categoryName);
    if (!pathname.endsWith('/casino')) {
      // 保存当前页面信息用于返回时恢复滚动位置
      const currentUrl = window.location.href;
      const currentScrollPosition = window.scrollY;
      
      // 保存返回URL和滚动位置到sessionStorage
      sessionStorage.setItem('casinoReturnUrl', currentUrl);
      sessionStorage.setItem('casinoScrollPosition', currentScrollPosition.toString());
      
      router.push(`/${locale}/casino?category=${categoryName}`);
    } else {
      router.replace(`/${locale}/casino?category=${categoryName}`);
      setTimeout(() => debouncedScrollToCategory(categoryName), 150);
    }
  };

  return (
    <div className="relative z-10 -mt-6 px-4">
      <div className="backdrop-blur-md bg-white/70 border border-white/30 rounded-2xl px-3 py-3 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm relative">
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-3 overflow-x-auto scrollbar-hide px-1 scroll-smooth"
        >
          {categories.map((cat) => {
            const isActive = cat.name === currentCategory;
            return (
              <button
                key={cat.name}
                ref={(el) => {
                  categoryRefs.current[cat.name] = el;
                }}
                onClick={() => handleCategoryClick(cat.name)}
                className="flex flex-col items-center flex-shrink-0 gap-1.5 pt-[6px] pb-[2px] transition-all duration-200"
                style={{
                  width: 'clamp(48px, calc((min(100vw, 430px) - 80px) / 4.8), 68px)'
                }}
              >
                <div
                  className={`rounded-full flex items-center justify-center shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-all duration-200 overflow-hidden
                    ${isActive ? 'ring-2 ring-purple-500 scale-105' : ''}`}
                  style={{
                    width: 'clamp(38px, calc((min(100vw, 430px) - 80px) / 4.8 * 0.8), 54px)',
                    height: 'clamp(38px, calc((min(100vw, 430px) - 80px) / 4.8 * 0.8), 54px)'
                  }}
                >
                  {/* 使用 categoryIcons 映射中的图片 */}
                  <img
                    src={categoryIcons[cat.name] || ''}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span
                  className={`font-medium whitespace-nowrap ${isActive ? '' : 'text-gray-800'}`}
                  style={{
                    fontSize: 'clamp(12px, calc((min(100vw, 430px) - 80px) / 4.8 * 0.18), 13px)',
                    color: isActive ? 'var(--theme-primary)' : undefined
                  }}
                >
                  {cat.name}
                </span>
              </button>
            );
          })}
          <div className="flex-shrink-0 w-[24px]" />
        </div>
      </div>
    </div>
  );
};

export default GameCategories;
