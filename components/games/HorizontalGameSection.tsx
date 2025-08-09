// ✅ components/games/HorizontalGameSection.tsx
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import GameCardWithNavigation from './GameCardWithNavigation';
import { useTheme } from '@/contexts/ThemeContext';
import { useThemeStore } from '@/lib/themeStore';
import { getThemeStyle } from '@/utils/themeColors';
import { getThemeTextColor } from '@/utils/themeColors';

interface Game {
  id: string;
  name: string;
  cover: string;
  providerLogo: string;
  providerName: string;
  category?: string;
}

interface HorizontalGameSectionProps {
  title: string;
  games: Game[];
  showViewAll?: boolean;
  viewAllHref?: string;
  cardSize?: 'small' | 'normal' | 'large';
  cardClassName?: string;
  cardAspectRatio?: string;
  snap?: boolean;
}

const HorizontalGameSection: React.FC<HorizontalGameSectionProps> = ({
  title,
  games,
  showViewAll = false,
  viewAllHref = '',
  cardSize = 'normal',
  cardClassName = '',
  cardAspectRatio = 'aspect-[3/4]',
  snap = true,
}) => {
  const router = useRouter();
  const { theme } = useThemeStore();

  // 根据卡片尺寸确定默认样式
  const getDefaultCardStyles = () => {
    switch (cardSize) {
      case 'small':
        return 'w-[100px] h-[133px] sm:w-[120px] sm:h-[160px] md:w-[140px] md:h-[187px]';
      case 'large':
        return 'w-[160px] h-[213px] sm:w-[180px] sm:h-[240px] md:w-[200px] md:h-[267px]';
      default: // normal
        return 'w-[120px] h-[160px] sm:w-[140px] sm:h-[187px] md:w-[160px] md:h-[213px]';
    }
  };

  const defaultCardStyles = getDefaultCardStyles();

  return (
    <section className="mb-6">
      <div className="flex items-center justify-between mb-3 px-4">
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        {showViewAll && viewAllHref && (
          <button
            className="text-sm font-medium transition-colors"
            style={{ color: getThemeTextColor(theme) }}
            onClick={() => {
              // 保存当前页面信息用于返回时恢复滚动位置
              const currentUrl = window.location.href;
              const currentScrollPosition = window.scrollY;
              
              // 保存返回URL和滚动位置到sessionStorage
              sessionStorage.setItem('viewAllReturnUrl', currentUrl);
              sessionStorage.setItem('viewAllScrollPosition', currentScrollPosition.toString());
              
              router.push(viewAllHref);
            }}
          >
            View All
          </button>
        )}
      </div>
      
      <div className="relative">
        {/* 渐变遮罩 - 左右边缘 */}
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        
        <div
          className={`flex gap-2 overflow-x-auto scrollbar-hide pb-1 w-full ${
            snap ? 'snap-x snap-mandatory' : ''
          }`}
          style={{ 
            scrollPaddingLeft: '16px', 
            scrollPaddingRight: '16px', 
            WebkitOverflowScrolling: 'touch' 
          }}
        >
          {games.map((game, index) => (
            <div
              key={game.id}
              className={`flex-shrink-0 ${
                snap ? 'snap-start' : ''
              } ${index === 0 ? 'ml-4' : ''} ${
                index === games.length - 1 ? 'mr-4' : ''
              }`}
            >
              <GameCardWithNavigation
                {...game}
                size={cardSize}
                className={`${cardClassName || defaultCardStyles} ${cardAspectRatio} rounded-lg`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HorizontalGameSection;
