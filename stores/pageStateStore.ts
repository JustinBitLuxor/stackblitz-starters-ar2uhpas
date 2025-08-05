import { create } from 'zustand';

interface PageState {
  // 页面状态缓存
  homePageData: {
    games: any[];
    lastUpdated: number;
  } | null;
  
  // 滚动位置缓存
  scrollPositions: { [pathname: string]: number };
  
  // Casino 页面状态
  casinoPageData: {
    searchQuery: string;
    selectedProvider: string;
    selectedCategory: string;
    sortBy: string;
    scrollPosition: number;
    lastUpdated: number;
  } | null;
  
  // Actions
  setHomePageData: (data: any[]) => void;
  getHomePageData: () => any[] | null;
  setScrollPosition: (pathname: string, position: number) => void;
  getScrollPosition: (pathname: string) => number;
  setCasinoPageData: (data: {
    searchQuery: string;
    selectedProvider: string;
    selectedCategory: string;
    sortBy: string;
    scrollPosition: number;
    lastUpdated?: number;
  }) => void;
  getCasinoPageData: () => {
    searchQuery: string;
    selectedProvider: string;
    selectedCategory: string;
    sortBy: string;
    scrollPosition: number;
    lastUpdated: number;
  } | null;
  clearPageData: (pathname?: string) => void;
}

export const usePageStateStore = create<PageState>((set, get) => ({
  homePageData: null,
  scrollPositions: {},
  casinoPageData: null,
  
  setHomePageData: (data) => set({
    homePageData: {
      games: data,
      lastUpdated: Date.now()
    }
  }),
  
  getHomePageData: () => {
    const state = get();
    if (state.homePageData && Date.now() - state.homePageData.lastUpdated < 5 * 60 * 1000) {
      return state.homePageData.games;
    }
    return null;
  },
  
  setScrollPosition: (pathname, position) => set((state) => ({
    scrollPositions: {
      ...state.scrollPositions,
      [pathname]: position
    }
  })),
  
  getScrollPosition: (pathname) => {
    const state = get();
    return state.scrollPositions[pathname] || 0;
  },
  
  setCasinoPageData: (data) => set({
    casinoPageData: {
      ...data,
      lastUpdated: data.lastUpdated || Date.now()
    }
  }),
  
  getCasinoPageData: () => {
    const state = get();
    if (state.casinoPageData && Date.now() - state.casinoPageData.lastUpdated < 10 * 60 * 1000) {
      return state.casinoPageData;
    }
    return null;
  },
  
  clearPageData: (pathname) => {
    if (pathname) {
      set((state) => {
        const newScrollPositions = { ...state.scrollPositions };
        delete newScrollPositions[pathname];
        return { scrollPositions: newScrollPositions };
      });
    } else {
      set({
        homePageData: null,
        scrollPositions: {},
        casinoPageData: null
      });
    }
  }
})); 