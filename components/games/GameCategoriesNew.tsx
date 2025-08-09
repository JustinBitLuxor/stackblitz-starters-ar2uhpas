// ✅ components/games/GameCategoriesNew.tsx - 标准化版本
'use client';

import React, { useRef, useEffect, useCallback, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { ChevronLeft, ChevronRight, Grid } from 'lucide-react';
import { useTheme } from '@/theme/ThemeProvider';
import { useLocale } from 'next-intl';
import { useGameCategories } from '@/hooks/useGame';
import type { GameCategory } from '@/types/game';

interface GameCategoriesProps {
  currentCategory?: string;
  showAllCategories?: boolean;
  layout?: 'horizontal' | 'grid';
  onCategoryChange?: (category: string) => void;
}

// 分类图标映射
const categoryIcons: { [key: string]: string } = {
  'slots': '/images/category/slots.jpg',
  'live-casino': '/images/category/casino.jpg',
  'table-games': '/images/category/casino.jpg',
  'crash': '/images/category/arcade.jpg',
  'arcade': '/images/category/arcade.jpg',
  'sports': '/images/category/sports.jpg',
  'fishing': '/images/category/fishing.jpg',
  'lottery': '/images/category/bingo.jpg',
  'poker': '/images/category/poker.jpg',
  // 兼容旧分类名
  'Slots': '/images/category/slots.jpg',
  'Perya': '/images/category/perya.jpg',
  'Casino': '/images/category/casino.jpg',
  'Bingo': '/images/category/bingo.jpg',
  'Poker': '/images/category/poker.jpg',
  'Arcade': '/images/category/arcade.jpg',
  'Fishing': '/images/category/fishing.jpg',
};

// 分类颜色映射
const categoryColors: { [key: string]: string } = {
  'slots': 'bg-purple-500',
  'live-casino': 'bg-red-500',
  'table-games': 'bg-green-500',
  'crash': 'bg-orange-500',
  'arcade': 'bg-pink-500',
  'sports': 'bg-blue-500',
  'fishing': 'bg-cyan-500',
  'lottery': 'bg-yellow-500',
  'poker': 'bg-indigo-500',
  // 兼容旧分类名
  'Slots': 'bg-purple-500',
  'Perya': 'bg-orange-500',
  'Casino': 'bg-red-500',
  'Bingo': 'bg-green-500',
  'Poker': 'bg-blue-500',
  'Arcade': 'bg-pink-500',
  'Fishing': 'bg-cyan-500',
};

const GameCategoriesNew: React.FC<GameCategoriesProps> = ({ 
  currentCategory = '',
  showAllCategories = true,
  layout = 'horizontal',
  onCategoryChange
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const categoryRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  
  const { theme } = useTheme();
  const { categories, activeCategory, setActiveCategory } = useGameCategories();

  // 检查滚动状态
  const checkScrollButtons = useCallback(() => {
    if (!scrollContainerRef.current) return;
    
    const container = scrollContainerRef.current;
    const scrollLeft = container.scrollLeft;
    const scrollWidth = container.scrollWidth;
    const clientWidth = container.clientWidth;
    
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
  }, []);

  // 滚动到指定分类
  const scrollToCategory = useCallback((categoryName: string) => {
    const categoryElement = categoryRefs.current[categoryName];
    if (categoryElement && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const elementLeft = categoryElement.offsetLeft;
      const elementWidth = categoryElement.offsetWidth;
      const containerWidth = container.clientWidth;
      
      const scrollLeft = elementLeft - (containerWidth - elementWidth) / 2;
      
      container.scrollTo({
        left: Math.max(0, scrollLeft),
        behavior: 'smooth'
      });
    }
  }, []);

  // 处理分类点击
  const handleCategoryClick = (categoryName: string) => {
    // 更新活跃分类
    setActiveCategory(categoryName);
    
    // 调用外部回调
    if (onCategoryChange) {
      onCategoryChange(categoryName);
    }
    
    // 如果在 casino 页面，更新 URL
    if (pathname.includes('/casino')) {
      const params = new URLSearchParams(window.location.search);
      params.set('category', categoryName);
      router.replace(`/${locale}/casino?${params.toString()}`);
    }
  };

  // 滚动按钮处理
  const handleScrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -200,
        behavior: 'smooth'
      });
    }
  };

  const handleScrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 200,
        behavior: 'smooth'
      });
    }
  };

  // 监听滚动事件
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      scrollTimeoutRef.current = setTimeout(checkScrollButtons, 100);
    };

    container.addEventListener('scroll', handleScroll);
    checkScrollButtons();

    return () => {
      container.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [checkScrollButtons]);

  // 当活跃分类改变时滚动到该分类
  useEffect(() => {
    if (activeCategory || currentCategory) {
      const targetCategory = activeCategory || currentCategory;
      scrollToCategory(targetCategory);
    }
  }, [activeCategory, currentCategory, scrollToCategory]);

  // 处理分类数据
  const displayCategories = showAllCategories 
    ? [{ id: 'all', name: 'all', displayName: '全部', gameCount: 0, isActive: true }, ...categories]
    : categories;

  // 网格布局
  if (layout === 'grid') {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {displayCategories.map((category) => {
          const isActive = category.name === (activeCategory || currentCategory);
          const categoryIcon = categoryIcons[category.name] || categoryIcons[category.id];
          const categoryColor = categoryColors[category.name] || categoryColors[category.id] || 'bg-gray-500';
          
          return (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.name)}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                isActive 
                  ? 'border-blue-500 bg-blue-50 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] scale-105' 
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]'
              }`}
            >
              <div className="flex flex-col items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${categoryColor} overflow-hidden`}
                >
                  {categoryIcon ? (
                    <img
                      src={categoryIcon}
                      alt={category.displayName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Grid className="w-6 h-6 text-white" />
                  )}
                </div>
                <div className="text-center">
                  <div className="font-medium text-gray-900 text-sm">
                    {category.displayName}
                  </div>
                  <div className="text-xs text-gray-500">
                    {category.gameCount} 游戏
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  // 水平滚动布局
  return (
    <div className="relative z-10 -mt-6 px-4">
      <div className="backdrop-blur-md bg-white/70 border border-white/30 rounded-2xl px-3 py-3 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm relative">
        {/* 左滚动按钮 */}
        {canScrollLeft && (
          <button
            onClick={handleScrollLeft}
            className="absolute left-1 top-1/2 transform -translate-y-1/2 z-10 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] flex items-center justify-center hover:bg-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-gray-600" />
          </button>
        )}

        {/* 右滚动按钮 */}
        {canScrollRight && (
          <button
            onClick={handleScrollRight}
            className="absolute right-1 top-1/2 transform -translate-y-1/2 z-10 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] flex items-center justify-center hover:bg-white transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-gray-600" />
          </button>
        )}

        {/* 分类滚动容器 */}
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-3 overflow-x-auto scrollbar-hide px-1 scroll-smooth"
        >
          {displayCategories.map((category) => {
            const isActive = category.name === (activeCategory || currentCategory);
            const categoryIcon = categoryIcons[category.name] || categoryIcons[category.id];
            
            return (
              <button
                key={category.id}
                ref={(el) => {
                  categoryRefs.current[category.name] = el;
                }}
                onClick={() => handleCategoryClick(category.name)}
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
                  {categoryIcon ? (
                    <img
                      src={categoryIcon}
                      alt={category.displayName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className={`w-full h-full ${categoryColors[category.name] || categoryColors[category.id] || 'bg-gray-500'} flex items-center justify-center`}>
                      <Grid className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
                
                <span
                  className={`text-[10px] font-medium text-center leading-tight transition-colors duration-200
                    ${isActive ? 'text-purple-600' : 'text-gray-700'}`}
                  style={{
                    fontSize: 'clamp(8px, 1.8vw, 11px)',
                    maxWidth: 'clamp(44px, calc((min(100vw, 430px) - 80px) / 4.8), 64px)',
                    wordBreak: 'break-word',
                    hyphens: 'auto'
                  }}
                >
                  {category.displayName}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default GameCategoriesNew;
