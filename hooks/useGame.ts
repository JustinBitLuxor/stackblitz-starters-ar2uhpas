'use client';
import { useGameStore } from '@/stores/gameStore';
import { useMemo, useEffect } from 'react';
import type { Game, GameDetails, GameFilters } from '@/types/game';

// 兼容性 Hook - 保持与现有组件的接口兼容
export function useGame() {
  const {
    games,
    gameDetails,
    categories,
    providers,
    stats,
    userGameData,
    winData,
    isLoading,
    isLoadingDetails,
    isLoadingStats,
    error,
    activeCategory,
    activeProvider,
    searchQuery,
    sortBy,
    sortOrder,
    currentPage,
    hasMore,
    total,
    favoriteGames,
    recentGames,
    fetchGames,
    fetchGameDetails,
    fetchGameStats,
    fetchUserGameData,
    fetchWinData,
    searchGames,
    setActiveCategory,
    setActiveProvider,
    setSearchQuery,
    setSortBy,
    setSortOrder,
    clearFilters,
    loadMoreGames,
    toggleFavorite,
    addRecentGame,
    setError,
    clearError,
    reset
  } = useGameStore();

  // 初始化数据加载
  useEffect(() => {
    if (games.length === 0 && !isLoading) {
      fetchGames();
    }
    if (!userGameData) {
      fetchUserGameData();
    }
  }, []);

  // 兼容旧接口的游戏数据格式
  const legacyGameData = useMemo(() => ({
    allGames: games,
    popularGames: stats?.popularGames || games.slice(0, 10),
    newGames: stats?.newGames || games.slice(-10),
    hotGames: stats?.hotGames || games.slice(10, 20),
  }), [games, stats]);

  // 兼容旧接口的筛选状态
  const legacyFilters = useMemo(() => ({
    category: activeCategory,
    provider: activeProvider,
    search: searchQuery,
    sortBy,
    sortOrder,
  }), [activeCategory, activeProvider, searchQuery, sortBy, sortOrder]);

  // 兼容旧接口的分页信息
  const legacyPagination = useMemo(() => ({
    page: currentPage,
    hasMore,
    total,
    isLoading,
  }), [currentPage, hasMore, total, isLoading]);

  // 获取游戏详情 - 兼容旧接口
  const getGameById = async (gameId: string): Promise<Game | GameDetails | null> => {
    // 首先检查基础游戏列表
    const basicGame = games.find(g => g.id === gameId);
    if (basicGame && !gameDetails[gameId]) {
      return basicGame;
    }

    // 如果需要详情，获取详情数据
    const details = await fetchGameDetails(gameId);
    return details || basicGame || null;
  };

  // 获取分类游戏 - 兼容旧接口
  const getGamesByCategory = (category: string): Game[] => {
    return games.filter(game => game.category === category);
  };

  // 获取提供商游戏 - 兼容旧接口
  const getGamesByProvider = (provider: string): Game[] => {
    return games.filter(game => game.providerName === provider);
  };

  // 检查游戏是否收藏 - 兼容旧接口
  const isGameFavorited = (gameId: string): boolean => {
    return favoriteGames.includes(gameId);
  };

  // 获取收藏游戏列表 - 兼容旧接口
  const getFavoriteGames = (): Game[] => {
    return games.filter(game => favoriteGames.includes(game.id));
  };

  // 获取最近游戏列表 - 兼容旧接口
  const getRecentGames = (): Game[] => {
    return recentGames
      .map(gameId => games.find(game => game.id === gameId))
      .filter(Boolean) as Game[];
  };

  // 应用筛选 - 兼容旧接口
  const applyFilters = (filters: Partial<GameFilters>) => {
    if (filters.category !== undefined) {
      setActiveCategory(filters.category);
    }
    if (filters.provider !== undefined) {
      setActiveProvider(filters.provider);
    }
    if (filters.search !== undefined) {
      setSearchQuery(filters.search);
    }
    if (filters.sortBy !== undefined) {
      setSortBy(filters.sortBy);
    }
    if (filters.sortOrder !== undefined) {
      setSortOrder(filters.sortOrder);
    }
  };

  // 刷新游戏数据 - 兼容旧接口
  const refreshGames = async () => {
    await fetchGames();
  };

  // 搜索游戏 - 兼容旧接口
  const searchGamesByQuery = async (query: string): Promise<Game[]> => {
    if (!query.trim()) return [];
    return await searchGames(query);
  };

  return {
    // 基础数据
    games,
    gameDetails,
    categories,
    providers,
    stats,
    
    // 兼容旧格式的数据
    gameData: legacyGameData,
    filters: legacyFilters,
    pagination: legacyPagination,
    
    // 用户相关数据
    favoriteGames: getFavoriteGames(),
    recentGames: getRecentGames(),
    userGameData,
    
    // 赢取数据
    winData,
    
    // 状态
    isLoading,
    isLoadingDetails,
    isLoadingStats,
    error,
    
    // 方法 - 数据获取
    getGameById,
    getGamesByCategory,
    getGamesByProvider,
    refreshGames,
    searchGames: searchGamesByQuery,
    loadMoreGames,
    
    // 方法 - 筛选和排序
    setActiveCategory,
    setActiveProvider,
    setSearchQuery,
    setSortBy,
    setSortOrder,
    applyFilters,
    clearFilters,
    
    // 方法 - 用户交互
    toggleFavorite,
    addRecentGame,
    isGameFavorited,
    
    // 方法 - 数据加载
    fetchGameStats,
    fetchWinData,
    
    // 方法 - 错误处理
    setError,
    clearError,
    reset,
  };
}

// 新的 Hook - 使用完整的 Store 功能（用于新组件）
export function useGameStoreRaw() {
  return useGameStore();
}

// 分类相关的 Hook - 兼容现有的 categoryStore
export function useGameCategories() {
  const { categories, activeCategory, setActiveCategory } = useGameStore();
  
  return {
    categories,
    activeCategory,
    setActiveCategory,
  };
}

// 游戏列表相关的 Hook - 兼容现有的 GameList 组件
export function useGameList() {
  const {
    games,
    isLoading,
    hasMore,
    total,
    activeCategory,
    searchQuery,
    sortBy,
    sortOrder,
    fetchGames,
    loadMoreGames,
    setSearchQuery,
    setSortBy,
    setSortOrder,
  } = useGameStore();

  return {
    games,
    isLoading,
    hasMore,
    total,
    activeCategory,
    searchQuery,
    sortBy,
    sortOrder,
    fetchGames,
    loadMoreGames,
    setSearchQuery,
    setSortBy,
    setSortOrder,
  };
}

// 游戏详情相关的 Hook
export function useGameDetails(gameId: string) {
  const {
    gameDetails,
    isLoadingDetails,
    fetchGameDetails,
    toggleFavorite,
    addRecentGame,
    favoriteGames
  } = useGameStore();

  const details = gameDetails[gameId];
  const isLoading = isLoadingDetails[gameId] || false;
  const isFavorited = favoriteGames.includes(gameId);

  // 自动加载详情
  useEffect(() => {
    if (!details && !isLoading) {
      fetchGameDetails(gameId);
    }
  }, [gameId, details, isLoading]);

  const handleToggleFavorite = () => {
    toggleFavorite(gameId);
  };

  const handleAddToRecent = () => {
    addRecentGame(gameId);
  };

  return {
    details,
    isLoading,
    isFavorited,
    toggleFavorite: handleToggleFavorite,
    addToRecent: handleAddToRecent,
  };
}

// 导出类型
export type GameHook = ReturnType<typeof useGame>;
export type GameStoreHook = ReturnType<typeof useGameStoreRaw>;
export type GameCategoriesHook = ReturnType<typeof useGameCategories>;
export type GameListHook = ReturnType<typeof useGameList>;
export type GameDetailsHook = ReturnType<typeof useGameDetails>;
