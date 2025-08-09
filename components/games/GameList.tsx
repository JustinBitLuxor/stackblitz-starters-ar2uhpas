'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import GameCardWithNavigation from './GameCardWithNavigation';
import { useCategoryStore } from '@/stores/categoryStore';
import { Game } from '@/utils/gameData';

const GAMES_PER_PAGE = 12;

export default function GameList({ className = '' }: { className?: string }) {
  const {
    activeCategory,
    hasInitializedCategory,
    gamesCache,
    getGamesForCategory,
    isCategoryLoading,
    searchQuery,
    selectedProvider,
    selectedCategory,
    sortBy
  } = useCategoryStore();

  // 调试日志
  console.log(`🎮 GameList 组件状态:`, {
    activeCategory,
    gamesCacheKeys: Object.keys(gamesCache),
    isLoading: isCategoryLoading(activeCategory),
    cachedGames: getGamesForCategory(activeCategory)?.length || 0,
    hasInitializedCategory
  });

  const [page, setPage] = useState(1);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const lastCardRef = useRef<HTMLDivElement>(null);
  const observer = useRef<IntersectionObserver | null>(null);

  // 调试：监听组件重新渲染
  useEffect(() => {
    console.log(`🎮 GameList - 组件重新渲染:`, {
      activeCategory,
      gamesCacheKeys: Object.keys(gamesCache),
      hasInitializedCategory,
      timestamp: new Date().toISOString()
    });
    
    // 直接测试获取数据
    const directData = getGamesForCategory(activeCategory);
    console.log(`🎮 GameList - 直接获取数据测试:`, {
      activeCategory,
      directData: directData,
      directDataLength: directData?.length || 0,
      cacheKeys: Object.keys(gamesCache)
    });
  });

  // 获取当前分类的全部游戏
  const fullList = useMemo(() => {
    const rawGames = getGamesForCategory(activeCategory);
    console.log(`🎮 GameList - getGamesForCategory(${activeCategory}):`, {
      rawGames: rawGames,
      rawGamesLength: rawGames?.length || 0,
      isArray: Array.isArray(rawGames),
      type: typeof rawGames
    });
    
    let list = rawGames || [];
    
    console.log(`🎮 GameList - 分类 ${activeCategory} 原始数据:`, {
      count: list.length,
      hasData: list.length > 0,
      firstGame: list[0]?.name || 'No games',
      activeCategory,
      hasInitializedCategory
    });

    if (selectedProvider !== 'All Game Providers') {
      list = list.filter(g => g.providerName === selectedProvider);
    }

    if (activeCategory === 'Casino' && selectedCategory !== 'All Game Categories') {
      list = list.filter(g => g.subCategory === selectedCategory);
    }

    if (searchQuery && searchQuery.length >= 3) {
      list = list.filter(g =>
        g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        g.providerName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    const sortedList = (() => {
      switch (sortBy) {
        case 'Name A-Z':
          return [...list].sort((a, b) => a.name.localeCompare(b.name));
        case 'Name Z-A':
          return [...list].sort((a, b) => b.name.localeCompare(a.name));
        case 'Provider':
          return [...list].sort((a, b) => a.providerName.localeCompare(b.providerName));
        default:
          return list;
      }
    })();
    
    console.log(`🎮 GameList - 分类 ${activeCategory} 过滤后数据:`, {
      count: sortedList.length,
      hasData: sortedList.length > 0,
      filters: { selectedProvider, selectedCategory, searchQuery, sortBy }
    });
    
    return sortedList;
  }, [activeCategory, selectedProvider, selectedCategory, searchQuery, sortBy, getGamesForCategory, hasInitializedCategory, gamesCache]);

  const displayedGames = useMemo(() => {
    const games = fullList.slice(0, page * GAMES_PER_PAGE);
    console.log(`🎮 GameList - displayedGames:`, {
      fullListLength: fullList.length,
      page,
      gamesPerPage: GAMES_PER_PAGE,
      sliceEnd: page * GAMES_PER_PAGE,
      displayedGamesLength: games.length,
      hasData: games.length > 0
    });
    return games;
  }, [fullList, page]);

  const hasMore = displayedGames.length < fullList.length;

  const loadMore = useCallback(() => {
    if (!hasMore || isLoadingMore) return;
    setIsLoadingMore(true);
    setTimeout(() => {
      setPage(prev => prev + 1);
      setIsLoadingMore(false);
    }, 400);
  }, [hasMore, isLoadingMore]);

  useEffect(() => {
    setPage(1);
  }, [searchQuery, selectedProvider, selectedCategory, sortBy]);

  useEffect(() => {
    if (!lastCardRef.current || !hasMore) return;

    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        loadMore();
      }
    }, { rootMargin: '120px' });

    observer.current.observe(lastCardRef.current);

    return () => observer.current?.disconnect();
  }, [displayedGames.length, hasMore, loadMore]);

  if (!activeCategory) {
    console.log('🎮 GameList: 没有活动分类');
    return null;
  }

  if (isCategoryLoading(activeCategory)) {
    console.log(`🎮 GameList: 分类 ${activeCategory} 正在加载中`);
    return (
      <div className={`grid grid-cols-3 gap-3 ${className}`}>
        {Array.from({ length: GAMES_PER_PAGE }).map((_, i) => (
          <div key={i} className="aspect-[3/4] bg-gray-200 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  if (displayedGames.length === 0) {
    console.log(`🎮 GameList: 分类 ${activeCategory} 没有游戏数据`, {
      fullListLength: fullList.length,
      displayedGamesLength: displayedGames.length,
      page,
      hasInitializedCategory,
      activeCategory
    });
    return (
      <div className="text-center text-gray-500 py-12">
        {searchQuery ? `No results for "${searchQuery}"` : 'No games available'}
      </div>
    );
  }

  const progress = Math.round((displayedGames.length / fullList.length) * 100);

  return (
    <div className={className}>
      <div className="grid grid-cols-3 gap-3">
        {displayedGames.map((game, i) => (
          <div
            key={game.id}
            ref={i === displayedGames.length - 1 ? lastCardRef : null}
            className="animate-fadeIn"
          >
            <GameCardWithNavigation
              {...game}
              className="w-full aspect-[3/4]"
              size="small"
            />
          </div>
        ))}
      </div>

      {fullList.length > GAMES_PER_PAGE && (
        <div className="mt-6">
          {/* 进度条 */}
          <div className="text-center text-sm text-gray-600 mb-2">
            {displayedGames.length} / {fullList.length}
          </div>
          <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden mb-4">
            <div
              className="bg-gradient-to-r from-orange-400 to-orange-500 h-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* 加载按钮或提示 */}
          {isLoadingMore && (
            <div className="text-center text-sm text-gray-500 py-2">Loading...</div>
          )}
          {!isLoadingMore && hasMore && (
            <div className="text-center">
              <button
                onClick={loadMore}
                className="px-6 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition"
              >
                Load More Games
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
