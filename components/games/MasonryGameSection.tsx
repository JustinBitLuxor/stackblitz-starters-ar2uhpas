// ✅ components/games/MasonryGameSection.tsx
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import GameCardWithNavigation from './GameCardWithNavigation';
import { useTheme } from '@/contexts/ThemeContext';
import { useThemeStore } from '@/lib/themeStore';
import { getThemeStyle } from '@/utils/themeColors';
import { getThemeTextColor } from '@/utils/themeColors';

interface GameCardProps {
  id: string;
  name: string;
  cover: string;
  providerLogo: string;
  providerName: string;
  category?: string;
}

interface MasonryGameSectionProps {
  title: string;
  games: GameCardProps[];
  className?: string;
  viewAllHref?: string;
}

const MasonryGameSection: React.FC<MasonryGameSectionProps> = ({
  title,
  games,
  className = 'mt-6',
  viewAllHref,
}) => {
  const router = useRouter();
  const { theme } = useThemeStore();
  const firstTwo = games.slice(0, 2);
  const middleFour = games.slice(2, 6);
  const lastTwo = games.slice(6, 8);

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

  return (
    <section className={`${className} mb-6`}>
      <div className="flex items-center justify-between mb-3 px-4">
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        {viewAllHref && (
          <button
            onClick={handleViewAll}
            className="text-sm font-medium transition-colors"
            style={{ color: getThemeTextColor(theme) }}
          >
            View All
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3 px-4">
        {/* 第一行：两张大卡片 - 横向比例，节省移动端空间 */}
        <div className="grid grid-cols-2 gap-3">
          {firstTwo.map((game) => (
            <GameCardWithNavigation
              key={game.id}
              {...game}
              size="large"
              className="w-full aspect-[4/3] sm:aspect-[3/2] rounded-xl"
            />
          ))}
        </div>

        {/* 第二行：四张小卡片 - 响应式网格 */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {middleFour.map((game) => (
            <GameCardWithNavigation
              key={game.id}
              {...game}
              size="small"
              className="w-full aspect-[3/4] rounded-lg"
            />
          ))}
        </div>

        {/* 第三行：两张大卡片 - 横向比例，节省移动端空间 */}
        <div className="grid grid-cols-2 gap-3">
          {lastTwo.map((game) => (
            <GameCardWithNavigation
              key={game.id}
              {...game}
              size="large"
              className="w-full aspect-[4/3] sm:aspect-[3/2] rounded-xl"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MasonryGameSection;
