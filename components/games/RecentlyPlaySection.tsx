// ✅ components/games/RecentlyPlaySection.tsx
'use client';

import React, { useCallback } from 'react';
import { Play } from 'lucide-react';
import { useRouter } from 'next/navigation';
import GameCardWithNavigation from './GameCardWithNavigation';
import { getGamesByCategory } from '@/utils/gameData';
import { useTheme } from '@/theme/ThemeProvider';
import { useVip } from '@/hooks/useVip';

interface RecentlyPlaySectionProps {
  className?: string;
}

const RecentlyPlaySection: React.FC<RecentlyPlaySectionProps> = ({ className = '' }) => {
  const { colorMode } = useTheme();
  const { isLoggedIn, isLoading } = useVip();

  const router = useRouter();

  // 获取最近游戏数据 - 使用静态游戏数据，添加缓存
  const [recentlyPlayedGames, setRecentlyPlayedGames] = React.useState<any[]>([]);

  React.useEffect(() => {
    // 从多个分类获取游戏数据
    const slotsGames = getGamesByCategory('slots');
    const casinoGames = getGamesByCategory('casino');
    const fishingGames = getGamesByCategory('fishing');
    
    // 合并所有游戏并随机选择6个
    const allGames = [...slotsGames, ...casinoGames, ...fishingGames];
    const shuffled = allGames.sort(() => 0.5 - Math.random());
    setRecentlyPlayedGames(shuffled.slice(0, 6));
  }, []);

  // 如果正在加载或未登录，不显示
  if (isLoading || !isLoggedIn) {
    return null;
  }

  return (
    <section className={`mb-4 ${className}`}>
      {/* Recently Play单行卡片组 */}
      <div className={`mx-4 mb-4 p-4 rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-colors duration-200 ${colorMode === 'dark' ? 'bg-gray-800' : 'bg-gray-100'}`}>
        <div className="flex items-center justify-between mb-3">
          <h3 className={`text-sm font-semibold transition-colors duration-200 ${colorMode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Recently Play
          </h3>
          <Play className={`w-4 h-4 transition-colors duration-200 ${colorMode === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
        </div>
        
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          {recentlyPlayedGames.map((game) => (
            <div
              key={game.id}
              className="flex-shrink-0 transition-all duration-200 hover:scale-105"
              style={{ width: '80px' }}
            >
              <GameCardWithNavigation
                {...game}
                size="small"
                className="w-full aspect-[3/4]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentlyPlaySection; 