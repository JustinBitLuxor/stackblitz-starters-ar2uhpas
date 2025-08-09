'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import { Loader2, Grid, List, Filter, Search, X } from 'lucide-react';
import { useGameList } from '@/hooks/useGame';
import GameCardNew from './GameCardNew';
import type { Game } from '@/types/game';

interface GameListProps {
  className?: string;
  layout?: 'grid' | 'list';
  cardSize?: 'small' | 'normal' | 'large';
  showFilters?: boolean;
  showSearch?: boolean;
  onGameClick?: (game: Game) => void;
}

const GAMES_PER_PAGE = 12;

export default function GameListNew({ 
  className = '',
  layout = 'grid',
  cardSize = 'normal',
  showFilters = true,
  showSearch = true,
  onGameClick
}: GameListProps) {
  const {
    games,
    isLoading,
    hasMore,
    total,
    activeCategory,
    searchQuery,
    sortBy,
    sortOrder,
    loadMoreGames,
    setSearchQuery,
    setSortBy,
    setSortOrder,
  } = useGameList();

  const lastCardRef = useRef<HTMLDivElement>(null);
  const observer = useRef<IntersectionObserver | null>(null);

  // 无限滚动观察器
  const lastCardRefCallback = useCallback((node: HTMLDivElement) => {
    if (isLoading) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        loadMoreGames();
      }
    }, { rootMargin: '200px' });
    
    if (node) observer.current.observe(node);
  }, [isLoading, hasMore, loadMoreGames]);

  // 处理搜索
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  // 处理排序
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [sortBy, sortOrder] = e.target.value.split('-') as ['name' | 'popularity' | 'rating' | 'newest', 'asc' | 'desc'];
    setSortBy(sortBy);
    setSortOrder(sortOrder);
  };

  // 处理游戏点击
  const handleGameClick = (game: Game) => {
    if (onGameClick) {
      onGameClick(game);
    }
  };

  // 获取网格样式类
  const getGridClasses = () => {
    if (layout === 'list') {
      return 'flex flex-col gap-4';
    }
    
    switch (cardSize) {
      case 'small':
        return 'grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2';
      case 'large':
        return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6';
      default:
        return 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3';
    }
  };

  // 获取卡片样式
  const getCardClasses = () => {
    if (layout === 'list') {
      return 'w-full h-24 flex-shrink-0';
    }
    
    switch (cardSize) {
      case 'small':
        return 'aspect-[3/4]';
      case 'large':
        return 'aspect-[4/5]';
      default:
        return 'aspect-[3/4]';
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* 搜索和筛选栏 */}
      {(showSearch || showFilters) && (
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          {/* 搜索框 */}
          {showSearch && (
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="搜索游戏或提供商..."
                className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {searchQuery && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

          {/* 筛选和排序 */}
          {showFilters && (
            <div className="flex items-center gap-4">
              {/* 排序选择器 */}
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <select
                  value={`${sortBy}-${sortOrder}`}
                  onChange={handleSortChange}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="popularity-desc">人气排序</option>
                  <option value="name-asc">名称 A-Z</option>
                  <option value="name-desc">名称 Z-A</option>
                  <option value="rating-desc">评分最高</option>
                  <option value="newest-desc">最新游戏</option>
                </select>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 游戏统计信息 */}
      <div className="flex items-center justify-between text-sm text-gray-600">
        <div className="flex items-center gap-4">
          <span>
            {searchQuery ? `搜索 "${searchQuery}" 的结果` : activeCategory ? `${activeCategory} 游戏` : '所有游戏'}
          </span>
          <span className="text-gray-400">•</span>
          <span>{total} 个游戏</span>
        </div>
        
        {isLoading && (
          <div className="flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>加载中...</span>
          </div>
        )}
      </div>

      {/* 游戏列表 */}
      {games.length > 0 ? (
        <div className={getGridClasses()}>
          {games.map((game, index) => {
            const isLast = index === games.length - 1;
            
            return (
              <div
                key={`${game.id}-${index}`}
                ref={isLast ? lastCardRefCallback : undefined}
                className={getCardClasses()}
              >
                {layout === 'list' ? (
                  // 列表布局
                  <div 
                    className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] cursor-pointer"
                    onClick={() => handleGameClick(game)}
                  >
                    <div className="w-16 h-16 flex-shrink-0">
                      <GameCardNew 
                        game={game} 
                        size="small"
                        showFavoriteButton={false}
                        showGameInfo={false}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate">{game.name}</h3>
                      <p className="text-sm text-gray-500 truncate">{game.providerName}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                          {game.category}
                        </span>
                        {game.subCategory && (
                          <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                            {game.subCategory}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  // 网格布局
                  <GameCardNew 
                    game={game} 
                    size={cardSize}
                    onClick={handleGameClick}
                    className="w-full h-full"
                  />
                )}
              </div>
            );
          })}
        </div>
      ) : (
        // 空状态
        <div className="text-center py-12">
          {isLoading ? (
            <div className="space-y-4">
              <Loader2 className="w-8 h-8 animate-spin mx-auto text-blue-500" />
              <p className="text-gray-500">正在加载游戏...</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                <Grid className="w-8 h-8 text-gray-400" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">没有找到游戏</h3>
                <p className="text-gray-500">
                  {searchQuery 
                    ? `没有找到包含 "${searchQuery}" 的游戏，请尝试其他关键词。`
                    : '当前分类下没有游戏，请选择其他分类。'
                  }
                </p>
                {searchQuery && (
                  <button
                    onClick={handleClearSearch}
                    className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    清除搜索
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 加载更多指示器 */}
      {hasMore && games.length > 0 && (
        <div className="text-center py-6">
          {isLoading ? (
            <div className="flex items-center justify-center gap-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="text-gray-500">加载更多游戏...</span>
            </div>
          ) : (
            <div className="text-gray-500">滚动查看更多游戏</div>
          )}
        </div>
      )}

      {/* 调试信息（开发环境） */}
      {process.env.NODE_ENV === 'development' && (
        <div className="mt-8 p-4 bg-gray-100 rounded-lg text-xs text-gray-600">
          <h4 className="font-semibold mb-2">调试信息</h4>
          <div className="space-y-1">
            <p>活跃分类: {activeCategory || '无'}</p>
            <p>搜索查询: {searchQuery || '无'}</p>
            <p>排序: {sortBy} ({sortOrder})</p>
            <p>游戏数量: {games.length} / {total}</p>
            <p>是否有更多: {hasMore ? '是' : '否'}</p>
            <p>加载状态: {isLoading ? '加载中' : '空闲'}</p>
          </div>
        </div>
      )}
    </div>
  );
}
