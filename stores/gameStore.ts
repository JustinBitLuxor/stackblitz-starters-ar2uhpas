'use client';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { 
  Game, 
  GameDetails, 
  GameCategory, 
  GameProvider, 
  GameFilters, 
  GameStats,
  UserGameData,
  GameWinData
} from '@/types/game';
import { 
  apiFetchGames,
  apiFetchGameById,
  apiFetchGameStats,
  apiSearchGames,
  apiFetchUserGameData,
  apiToggleFavoriteGame,
  apiFetchGameWinData
} from '@/lib/gameMock';

// 游戏状态接口
interface GameState {
  // 数据状态
  games: Game[];
  gameDetails: Record<string, GameDetails>;
  categories: GameCategory[];
  providers: GameProvider[];
  stats: GameStats | null;
  userGameData: UserGameData | null;
  winData: {
    latest: GameWinData[];
    bigwin: GameWinData[];
    multiplier: GameWinData[];
  };
  
  // UI 状态
  isLoading: boolean;
  isLoadingDetails: Record<string, boolean>;
  isLoadingStats: boolean;
  isLoadingWinData: boolean;
  error: string | null;
  
  // 筛选和搜索状态
  activeCategory: string;
  activeProvider: string;
  searchQuery: string;
  sortBy: 'name' | 'popularity' | 'rating' | 'newest';
  sortOrder: 'asc' | 'desc';
  
  // 分页状态
  currentPage: number;
  hasMore: boolean;
  total: number;
  
  // 用户交互状态
  favoriteGames: string[];
  recentGames: string[];
  
  // Actions - 数据获取
  fetchGames: (filters?: GameFilters, append?: boolean) => Promise<void>;
  fetchGameDetails: (gameId: string) => Promise<GameDetails | null>;
  fetchGameStats: () => Promise<void>;
  fetchUserGameData: () => Promise<void>;
  fetchWinData: (type?: 'latest' | 'bigwin' | 'multiplier') => Promise<void>;
  searchGames: (query: string) => Promise<Game[]>;
  
  // Actions - 筛选和排序
  setActiveCategory: (category: string) => void;
  setActiveProvider: (provider: string) => void;
  setSearchQuery: (query: string) => void;
  setSortBy: (sortBy: 'name' | 'popularity' | 'rating' | 'newest') => void;
  setSortOrder: (order: 'asc' | 'desc') => void;
  clearFilters: () => void;
  
  // Actions - 分页
  loadMoreGames: () => Promise<void>;
  resetPagination: () => void;
  
  // Actions - 用户交互
  toggleFavorite: (gameId: string) => Promise<void>;
  addRecentGame: (gameId: string) => void;
  
  // Actions - 状态管理
  setError: (error: string | null) => void;
  clearError: () => void;
  reset: () => void;
}

// 初始状态
const initialState = {
  games: [],
  gameDetails: {},
  categories: [],
  providers: [],
  stats: null,
  userGameData: null,
  winData: {
    latest: [],
    bigwin: [],
    multiplier: []
  },
  isLoading: false,
  isLoadingDetails: {},
  isLoadingStats: false,
  isLoadingWinData: false,
  error: null,
  activeCategory: '',
  activeProvider: '',
  searchQuery: '',
  sortBy: 'popularity' as const,
  sortOrder: 'desc' as const,
  currentPage: 1,
  hasMore: true,
  total: 0,
  favoriteGames: [],
  recentGames: [],
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...initialState,

      // 获取游戏列表
      fetchGames: async (filters?: GameFilters, append = false) => {
        const state = get();
        
        // 如果不是追加模式，重置状态
        if (!append) {
          set({ 
            isLoading: true, 
            error: null,
            games: [],
            currentPage: 1,
            hasMore: true
          });
        } else {
          set({ isLoading: true });
        }

        try {
          const currentFilters: GameFilters = {
            category: state.activeCategory || undefined,
            provider: state.activeProvider || undefined,
            search: state.searchQuery || undefined,
            sortBy: state.sortBy,
            sortOrder: state.sortOrder,
            limit: 20,
            offset: append ? state.games.length : 0,
            ...filters
          };

          const response = await apiFetchGames(currentFilters);
          
          if (response.success && response.data) {
            const { games, total, hasMore, filters: responseFilters } = response.data;
            
            set(state => ({
              games: append ? [...state.games, ...games] : games,
              total,
              hasMore,
              categories: responseFilters.categories,
              providers: responseFilters.providers,
              currentPage: append ? state.currentPage + 1 : 1,
              isLoading: false,
              error: null
            }));
          } else {
            set({ 
              isLoading: false, 
              error: response.error || 'Failed to fetch games' 
            });
          }
        } catch (error) {
          set({ 
            isLoading: false, 
            error: error instanceof Error ? error.message : 'Failed to fetch games' 
          });
        }
      },

      // 获取游戏详情
      fetchGameDetails: async (gameId: string) => {
        const state = get();
        
        // 如果已经有详情数据，直接返回
        if (state.gameDetails[gameId]) {
          return state.gameDetails[gameId];
        }

        set(state => ({
          isLoadingDetails: { ...state.isLoadingDetails, [gameId]: true }
        }));

        try {
          const response = await apiFetchGameById(gameId);
          
          if (response.success && response.data) {
            set(state => ({
              gameDetails: { ...state.gameDetails, [gameId]: response.data! },
              isLoadingDetails: { ...state.isLoadingDetails, [gameId]: false }
            }));
            return response.data;
          } else {
            set(state => ({
              isLoadingDetails: { ...state.isLoadingDetails, [gameId]: false },
              error: response.error || 'Failed to fetch game details'
            }));
            return null;
          }
        } catch (error) {
          set(state => ({
            isLoadingDetails: { ...state.isLoadingDetails, [gameId]: false },
            error: error instanceof Error ? error.message : 'Failed to fetch game details'
          }));
          return null;
        }
      },

      // 获取游戏统计数据
      fetchGameStats: async () => {
        set({ isLoadingStats: true, error: null });

        try {
          const response = await apiFetchGameStats();
          
          if (response.success && response.data) {
            set({ 
              stats: response.data,
              isLoadingStats: false,
              error: null
            });
          } else {
            set({ 
              isLoadingStats: false,
              error: response.error || 'Failed to fetch game statistics'
            });
          }
        } catch (error) {
          set({ 
            isLoadingStats: false,
            error: error instanceof Error ? error.message : 'Failed to fetch game statistics'
          });
        }
      },

      // 获取用户游戏数据
      fetchUserGameData: async () => {
        try {
          const response = await apiFetchUserGameData();
          
          if (response.success && response.data) {
            set({ 
              userGameData: response.data,
              favoriteGames: response.data.favoriteGames,
              recentGames: response.data.recentGames.map(r => r.gameId)
            });
          }
        } catch (error) {
          console.error('Failed to fetch user game data:', error);
        }
      },

      // 获取游戏赢取数据
      fetchWinData: async (type = 'latest') => {
        set({ isLoadingWinData: true });

        try {
          const response = await apiFetchGameWinData(type);
          
          if (response.success && response.data) {
            set(state => ({
              winData: { ...state.winData, [type]: response.data! },
              isLoadingWinData: false
            }));
          } else {
            set({ isLoadingWinData: false });
          }
        } catch (error) {
          set({ isLoadingWinData: false });
          console.error(`Failed to fetch ${type} win data:`, error);
        }
      },

      // 搜索游戏
      searchGames: async (query: string) => {
        try {
          const response = await apiSearchGames(query, 10);
          
          if (response.success && response.data) {
            return response.data.games;
          }
          return [];
        } catch (error) {
          console.error('Search failed:', error);
          return [];
        }
      },

      // 设置筛选条件
      setActiveCategory: (category: string) => {
        set({ activeCategory: category });
        get().fetchGames();
      },

      setActiveProvider: (provider: string) => {
        set({ activeProvider: provider });
        get().fetchGames();
      },

      setSearchQuery: (query: string) => {
        set({ searchQuery: query });
        if (query.trim()) {
          get().fetchGames();
        }
      },

      setSortBy: (sortBy: 'name' | 'popularity' | 'rating' | 'newest') => {
        set({ sortBy });
        get().fetchGames();
      },

      setSortOrder: (order: 'asc' | 'desc') => {
        set({ sortOrder: order });
        get().fetchGames();
      },

      clearFilters: () => {
        set({
          activeCategory: '',
          activeProvider: '',
          searchQuery: '',
          sortBy: 'popularity',
          sortOrder: 'desc'
        });
        get().fetchGames();
      },

      // 分页相关
      loadMoreGames: async () => {
        const state = get();
        if (!state.hasMore || state.isLoading) return;
        
        await get().fetchGames(undefined, true);
      },

      resetPagination: () => {
        set({ currentPage: 1, hasMore: true });
      },

      // 用户交互
      toggleFavorite: async (gameId: string) => {
        const state = get();
        const isFavorite = state.favoriteGames.includes(gameId);
        const newIsFavorite = !isFavorite;

        // 乐观更新
        set(state => ({
          favoriteGames: newIsFavorite 
            ? [...state.favoriteGames, gameId]
            : state.favoriteGames.filter(id => id !== gameId)
        }));

        try {
          await apiToggleFavoriteGame(gameId, newIsFavorite);
        } catch (error) {
          // 回滚乐观更新
          set(state => ({
            favoriteGames: isFavorite 
              ? [...state.favoriteGames, gameId]
              : state.favoriteGames.filter(id => id !== gameId)
          }));
          console.error('Failed to toggle favorite:', error);
        }
      },

      addRecentGame: (gameId: string) => {
        set(state => ({
          recentGames: [gameId, ...state.recentGames.filter(id => id !== gameId)].slice(0, 10)
        }));
      },

      // 状态管理
      setError: (error: string | null) => set({ error }),
      
      clearError: () => set({ error: null }),

      reset: () => set(initialState)
    }),
    {
      name: 'game-store',
      storage: createJSONStorage(() => sessionStorage),
      // 只持久化用户相关数据，不持久化游戏列表等易变数据
      partialize: (state) => ({
        favoriteGames: state.favoriteGames,
        recentGames: state.recentGames,
        activeCategory: state.activeCategory,
        activeProvider: state.activeProvider,
        sortBy: state.sortBy,
        sortOrder: state.sortOrder
      })
    }
  )
);

// 导出类型化的 hook
export type GameStore = typeof useGameStore;
