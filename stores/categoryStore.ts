// Zustand store 优化后的版本
import { create } from 'zustand';

export interface Game {
  id: string;
  name: string;
  cover: string;
  providerLogo: string;
  providerName: string;
  category: string;
  subCategory?: string;
}

interface CategoryState {
  activeCategory: string;
  hasInitializedCategory: boolean;

  gamesCache: { [category: string]: Game[] };
  loadingStates: { [category: string]: boolean };
  pageStates: { [category: string]: number };

  scrollPosition: number;
  searchQuery: string;
  selectedProvider: string;
  selectedCategory: string;
  sortBy: string;

  setActiveCategory: (name: string) => void;
  initializeCategory: (category: string) => void;
  resetCategory: () => void;

  setGamesForCategory: (category: string, games: Game[]) => void;
  appendGamesToCategory: (category: string, newGames: Game[]) => void;
  setLoadingForCategory: (category: string, loading: boolean) => void;
  getGamesForCategory: (category: string) => Game[] | null;
  isCategoryLoading: (category: string) => boolean;

  setPageForCategory: (category: string, page: number) => void;
  getPageForCategory: (category: string) => number;

  setScrollPosition: (position: number) => void;
  setSearchQuery: (query: string) => void;
  setSelectedProvider: (provider: string) => void;
  setSelectedCategory: (category: string) => void;
  setSortBy: (sort: string) => void;

  getCategoryTitle: (category: string) => string;
  clearCache: () => void;
  clearCategoryCache: (category: string) => void;
}

export const useCategoryStore = create<CategoryState>((set, get) => ({
  activeCategory: '',
  hasInitializedCategory: false,

  gamesCache: {},
  loadingStates: {},
  pageStates: {},

  scrollPosition: 0,
  searchQuery: '',
  selectedProvider: 'All Game Providers',
  selectedCategory: 'All Game Categories',
  sortBy: 'Popularity',

  setActiveCategory: (name) => {
    const state = get();
    if (state.activeCategory !== name) {
      set({ activeCategory: name });
    }
  },

  initializeCategory: (category) => {
    const state = get();
    console.log(`🔄 初始化分类: ${category}, 当前状态:`, {
      hasInitializedCategory: state.hasInitializedCategory,
      activeCategory: state.activeCategory
    });
    
    // 总是设置分类，确保状态正确
    set({ 
      activeCategory: category, 
      hasInitializedCategory: true 
    });
    
    console.log(`✅ 分类初始化完成: ${category}`);
    
    // 不再立即清除缓存，让数据加载逻辑决定是否需要重新加载
    // 这样可以避免在页面刷新或导航时丢失数据
  },

  resetCategory: () => {
    set({
      activeCategory: '',
      hasInitializedCategory: false,
      scrollPosition: 0,
      searchQuery: '',
      selectedProvider: 'All Game Providers',
      selectedCategory: 'All Game Categories',
      sortBy: 'Popularity',
      pageStates: {}
    });
  },

  setGamesForCategory: (category, games) => {
    console.log(`🏪 Store - setGamesForCategory:`, {
      category,
      gamesLength: games?.length || 0,
      games: games?.slice(0, 3) || [],
      currentCache: Object.keys(get().gamesCache)
    });
    set((state) => ({
      gamesCache: { ...state.gamesCache, [category]: games }
    }));
    console.log(`🏪 Store - 设置完成，新的缓存:`, Object.keys(get().gamesCache));
  },

  appendGamesToCategory: (category, newGames) => {
    const state = get();
    const existing = state.gamesCache[category] || [];
    const merged = [...existing, ...newGames];
    set({
      gamesCache: { ...state.gamesCache, [category]: merged }
    });
  },

  setLoadingForCategory: (category, loading) => {
    set((state) => ({
      loadingStates: { ...state.loadingStates, [category]: loading }
    }));
  },

  getGamesForCategory: (category) => {
    const games = get().gamesCache[category] || null;
    console.log(`🏪 Store - getGamesForCategory(${category}):`, {
      games: games,
      gamesLength: games?.length || 0,
      isArray: Array.isArray(games),
      cacheKeys: Object.keys(get().gamesCache)
    });
    return games;
  },

  isCategoryLoading: (category) => {
    return get().loadingStates[category] || false;
  },

  setPageForCategory: (category, page) => {
    set((state) => ({
      pageStates: { ...state.pageStates, [category]: page }
    }));
  },

  getPageForCategory: (category) => {
    return get().pageStates[category] || 1;
  },

  setScrollPosition: (position) => {
    if (Math.abs(get().scrollPosition - position) > 50) {
      set({ scrollPosition: position });
    }
  },

  setSearchQuery: (query) => {
    if (get().searchQuery !== query) {
      set({ searchQuery: query });
    }
  },

  setSelectedProvider: (provider) => {
    if (get().selectedProvider !== provider) {
      set({ selectedProvider: provider });
    }
  },

  setSelectedCategory: (category) => {
    if (get().selectedCategory !== category) {
      set({ selectedCategory: category });
    }
  },

  setSortBy: (sort) => {
    if (get().sortBy !== sort) {
      set({ sortBy: sort });
    }
  },

  getCategoryTitle: (category) => {
    const titleMap: { [key: string]: string } = {
      Slots: 'Slots',
      Casino: 'Live Casino',
      Perya: 'Perya',
      Bingo: 'Bingo',
      Poker: 'Poker',
      Arcade: 'Arcade',
      Fishing: 'Fishing'
    };
    return titleMap[category] || category;
  },

  clearCache: () => {
    set({ gamesCache: {}, loadingStates: {}, pageStates: {} });
  },

  clearCategoryCache: (category) => {
    const state = get();
    const newGames = { ...state.gamesCache };
    delete newGames[category];
    const newLoading = { ...state.loadingStates };
    delete newLoading[category];
    const newPages = { ...state.pageStates };
    delete newPages[category];
    set({
      gamesCache: newGames,
      loadingStates: newLoading,
      pageStates: newPages
    });
  }
}));
