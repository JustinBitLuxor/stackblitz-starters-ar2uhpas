// ✅ components/games/TournamentSection.tsx
'use client';

import React from 'react';
import TournamentBanner from './TournamentBanner';
import GameCardWithNavigation from './GameCardWithNavigation';
import { useTheme } from '@/contexts/ThemeContext';
import { useThemeStore } from '@/lib/themeStore';
import { getThemeStyle, getThemeGradientStyle, getThemeBgStyle, getThemeTextColor } from '@/utils/themeColors';

interface Game {
  id: string;
  name: string;
  cover: string;
  providerLogo: string;
  providerName: string;
  category?: string;
}

interface BannerProps {
  background: string;
  name: string;
  endTime: string | number | Date;
  status?: string;
  rank?: number;
  reward?: string;
  topN?: number;
}

interface TournamentSectionProps {
  variant?: 'grid' | 'carousel';
  title?: string;
  banners: BannerProps[];
  groups: Game[][];
  onShowMore?: () => void;
}

export default function TournamentSection({
  variant = 'grid',
  title = 'Tournaments',
  banners,
  groups,
  onShowMore,
}: TournamentSectionProps) {
  const { theme } = useThemeStore();
  const isCarousel = variant === 'carousel';

  return (
    <section className="mb-6">
      <div className="flex items-center justify-between mb-3 px-4">
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      </div>
      
      {isCarousel ? (
        // 第一层滑动：整体卡片组
        <div className="relative w-full overflow-x-auto scrollbar-hide">
          <div
            className="flex gap-4 transition-transform ease-in-out pl-4"
            style={{ WebkitOverflowScrolling: 'touch', overscrollBehaviorX: 'contain' }}
          >
            {/* 移除左边距占位符，让第一组背景卡与标题首字母对齐 */}
            
            {groups.map((games, idx) => (
              <div key={idx} className="flex-shrink-0 w-[88vw] max-w-[390px]">
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-3 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] border border-gray-200/50">
                  <TournamentBanner {...banners[idx]} />
                  
                  {/* 第二层：滑动区域 + 数量指示器 + Show More */}
                  <div className="mt-2">
                    {/* 数量指示器 */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-600 font-medium">
                        Featured Games ({Math.min(games.length, 6)}/{games.length})
                      </span>
                      {games.length > 6 && (
                        <button 
                          className="text-xs font-medium transition-colors"
                          style={{ color: getThemeTextColor(theme) }}
                        >
                          View All {games.length} Games
                        </button>
                      )}
                    </div>
                    
                    {/* 滑动区域 - 统一显示6个游戏，确保高度一致 */}
                    <div className="relative w-full overflow-x-auto scrollbar-hide">
                      <div
                        className="flex gap-2 transition-transform ease-in-out"
                        style={{ WebkitOverflowScrolling: 'touch', overscrollBehaviorX: 'contain' }}
                      >
                        {games.slice(0, 6).map((game, i) => (
                          <GameCardWithNavigation
                            key={i}
                            {...game}
                            size="small"
                            className="flex-shrink-0 w-[90px] sm:w-[105px] md:w-[120px] aspect-[3/4] rounded-lg"
                          />
                        ))}
                        
                        {/* 滑动边界提示 - 当游戏数量>6时显示，确保与游戏卡片高度一致 */}
                        {games.length > 6 && (
                          <div className="flex-shrink-0 w-[90px] sm:w-[105px] md:w-[120px] aspect-[3/4] rounded-lg bg-gradient-to-br style={getThemeBgStyle(theme, 'bg')} border-2 border-dashed style={getThemeBgStyle(theme, 'bg')} flex flex-col items-center justify-center p-2">
                            <div className="text-center">
                              <div className="text-base mb-1" style={{ color: getThemeTextColor(theme) }}>⋯</div>
                              <div className="text-[10px] font-medium mb-1.5 leading-tight" style={{ color: getThemeTextColor(theme) }}>
                                {games.length - 6} More
                              </div>
                              <button 
                                className="text-[10px] font-medium transition-colors bg-white/80 rounded-full px-2 py-0.5"
                                style={{ color: getThemeTextColor(theme) }}
                              >
                                View All
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                      
                      {/* 移除内部滑动指示器，消除荧光效果 */}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {/* 右边距占位 - 确保最后一组背景卡与右侧边缘保持16px间距 */}
            <div className="flex-shrink-0 w-4" />
          </div>
          
          {/* 移除外部滑动指示器，消除荧光效果 */}
        </div>
      ) : (
        // Grid模式：只显示第一个Tournament
        <div className="px-4">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-3 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] border border-gray-200/50">
            <TournamentBanner {...banners[0]} />
            
            {/* 数量指示器 */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-600 font-medium">
                Featured Games ({Math.min(groups[0]?.length || 0, 6)}/{groups[0]?.length || 0})
              </span>
              {groups[0] && groups[0].length > 6 && (
                <button 
                  className="text-xs font-medium transition-colors"
                  style={{ color: getThemeTextColor(theme) }}
                >
                  View All {groups[0].length} Games
                </button>
              )}
            </div>
            
            {/* 滑动区域 - 统一显示6个游戏 */}
            <div className="relative w-full overflow-x-auto scrollbar-hide">
              <div
                className="flex gap-2 transition-transform ease-in-out"
                style={{ WebkitOverflowScrolling: 'touch', overscrollBehaviorX: 'contain' }}
              >
                {groups[0]?.slice(0, 6).map((game, i) => (
                  <GameCardWithNavigation
                    key={i}
                    {...game}
                    size="small"
                    className="flex-shrink-0 w-[90px] sm:w-[105px] md:w-[120px] aspect-[3/4] rounded-lg"
                  />
                ))}
                
                {/* 滑动边界提示 - 当游戏数量>6时显示，确保与游戏卡片高度一致 */}
                {groups[0] && groups[0].length > 6 && (
                  <div className="flex-shrink-0 w-[90px] sm:w-[105px] md:w-[120px] aspect-[3/4] rounded-lg bg-gradient-to-br style={getThemeBgStyle(theme, 'bg')} border-2 border-dashed style={getThemeBgStyle(theme, 'bg')} flex flex-col items-center justify-center p-2">
                    <div className="text-center">
                      <div className="text-base mb-1" style={{ color: getThemeTextColor(theme) }}>⋯</div>
                      <div className="text-[10px] font-medium mb-1.5 leading-tight" style={{ color: getThemeTextColor(theme) }}>
                        {groups[0].length - 6} More
                      </div>
                      <button 
                        className="text-[10px] font-medium transition-colors bg-white/80 rounded-full px-2 py-0.5"
                        style={{ color: getThemeTextColor(theme) }}
                      >
                        View All
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              {/* 移除Grid模式下的滑动指示器，消除荧光效果 */}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}