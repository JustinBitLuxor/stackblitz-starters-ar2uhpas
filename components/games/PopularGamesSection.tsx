'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import GameCardWithNavigation from './GameCardWithNavigation';
import { useThemeStore } from '@/lib/themeStore';
import { getThemeTextColor } from '@/utils/themeColors';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface GameCardProps {
  id: string;
  name: string;
  cover: string;
  providerLogo: string;
  providerName: string;
  category?: string;
}

interface PopularGamesSectionProps {
  title: string;
  games: GameCardProps[];
  className?: string;
  viewAllHref?: string;
}

const PopularGamesSection: React.FC<PopularGamesSectionProps> = ({
  title,
  games,
  className = 'mt-6',
  viewAllHref,
}) => {
  const router = useRouter();
  const { theme } = useThemeStore();
  const [currentGroup, setCurrentGroup] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // 将游戏分组：每组6个游戏（2大+4小）
  const groups = [];
  for (let i = 0; i < games.length; i += 6) {
    groups.push(games.slice(i, i + 6));
  }

  const totalGroups = groups.length;

  const handleViewAll = () => {
    if (viewAllHref) {
      // 保存当前页面信息用于返回时恢复滚动位置
      const currentUrl = window.location.href;
      const currentScrollPosition = window.scrollY;
      
      // 保存返回URL和滚动位置到sessionStorage
      sessionStorage.setItem('viewAllReturnUrl', currentUrl);
      sessionStorage.setItem('viewAllScrollPosition', currentScrollPosition.toString());
      
      router.push(viewAllHref);
    }
  };

  const nextGroup = () => {
    if (currentGroup < totalGroups - 1) {
      setCurrentGroup(currentGroup + 1);
    }
  };

  const prevGroup = () => {
    if (currentGroup > 0) {
      setCurrentGroup(currentGroup - 1);
    }
  };

  // 触摸滑动处理
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (scrollContainerRef.current?.offsetLeft || 0));
    setScrollLeft(scrollContainerRef.current?.scrollLeft || 0);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (scrollContainerRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  // 触摸事件处理
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX - (scrollContainerRef.current?.offsetLeft || 0));
    setScrollLeft(scrollContainerRef.current?.scrollLeft || 0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const x = e.touches[0].pageX - (scrollContainerRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    // 检测滑动方向并切换组
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollWidth = container.scrollWidth;
      const groupWidth = scrollWidth / totalGroups;
      const currentScrollLeft = container.scrollLeft;
      const targetGroup = Math.round(currentScrollLeft / groupWidth);
      setCurrentGroup(Math.max(0, Math.min(targetGroup, totalGroups - 1)));
    }
  };

  // 自动滑动到当前组
  useEffect(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollWidth = container.scrollWidth;
      const groupWidth = scrollWidth / totalGroups;
      container.scrollTo({
        left: currentGroup * groupWidth,
        behavior: 'smooth'
      });
    }
  }, [currentGroup, totalGroups]);

  // 如果没有足够的游戏，返回null
  if (games.length === 0) {
    return null;
  }

  return (
    <section className={`${className} mb-6`}>
      <div className="flex items-center justify-between mb-3 px-4">
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        <div className="flex items-center gap-2">
          {totalGroups > 1 && (
            <div className="flex items-center gap-1">
              <button
                onClick={prevGroup}
                disabled={currentGroup === 0}
                className={`p-1 rounded-full transition-all ${
                  currentGroup === 0
                    ? 'text-gray-300 cursor-not-allowed'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-xs text-gray-500 min-w-[2rem] text-center">
                {currentGroup + 1}/{totalGroups}
              </span>
              <button
                onClick={nextGroup}
                disabled={currentGroup === totalGroups - 1}
                className={`p-1 rounded-full transition-all ${
                  currentGroup === totalGroups - 1
                    ? 'text-gray-300 cursor-not-allowed'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
          {viewAllHref && (
            <button
              onClick={handleViewAll}
              className="text-sm font-medium transition-colors ml-2"
              style={{ color: getThemeTextColor(theme) }}
            >
              View All
            </button>
          )}
        </div>
      </div>

      <div className="relative">
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-hidden scrollbar-hide select-none"
          style={{ 
            scrollSnapType: 'x mandatory',
            cursor: isDragging ? 'grabbing' : 'grab'
          }}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {groups.map((group, groupIndex) => (
            <div
              key={groupIndex}
              className="flex-shrink-0 w-full px-4"
              style={{ scrollSnapAlign: 'start' }}
            >
              <div className="flex flex-col gap-3">
                {/* 第一行：两张大卡片 */}
                <div className="grid grid-cols-2 gap-3">
                  {group.slice(0, 2).map((game) => (
                    <GameCardWithNavigation
                      key={game.id}
                      {...game}
                      size="large"
                      className="w-full aspect-[4/3] rounded-xl"
                    />
                  ))}
                </div>

                {/* 第二行：四张小卡片 - 带白色荧光效果 */}
                <div className="grid grid-cols-4 gap-2 relative">
                  {/* 左侧荧光效果 - 只在有多组时显示 */}
                  {totalGroups > 1 && (
                    <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-white/30 via-white/15 to-transparent pointer-events-none z-20 rounded-l-lg" />
                  )}
                  
                  {/* 右侧荧光效果 - 只在有多组时显示 */}
                  {totalGroups > 1 && (
                    <div className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-white/30 via-white/15 to-transparent pointer-events-none z-20 rounded-r-lg" />
                  )}
                  
                  {group.slice(2, 6).map((game) => (
                    <div
                      key={game.id}
                      className="relative group"
                    >
                      {/* 悬停时的白色荧光效果 */}
                      <div className="absolute inset-0 bg-white/20 rounded-lg blur-sm group-hover:bg-white/30 transition-all duration-300 opacity-0 group-hover:opacity-100" />
                      
                      <GameCardWithNavigation
                        {...game}
                        size="small"
                        className="relative w-full aspect-[3/4] rounded-lg z-10"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 移除滑动指示器 - 右上角的数值已经足够 */}
      </div>
    </section>
  );
};

export default PopularGamesSection; 