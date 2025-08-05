// ✅ stores/homePageStore.ts
import { create } from 'zustand';

interface HomePageState {
  // 数据状态
  allGames: any[];
  popularGames: any[];
  slotsGames: any[];
  liveCasinoGames: any[];
  tournamentGames: any[];
  
  // 加载状态
  isDataLoaded: boolean;
  isLoading: boolean;
  
  // 操作函数
  setGames: (games: {
    allGames: any[];
    popularGames: any[];
    slotsGames: any[];
    liveCasinoGames: any[];
    tournamentGames: any[];
  }) => void;
  setDataLoaded: (loaded: boolean) => void;
  setLoading: (loading: boolean) => void;
  reset: () => void;
}

export const useHomePageStore = create<HomePageState>((set) => ({
  // 初始状态
  allGames: [],
  popularGames: [],
  slotsGames: [],
  liveCasinoGames: [],
  tournamentGames: [],
  isDataLoaded: false,
  isLoading: false,
  
  // 设置游戏数据
  setGames: (games) => set({
    allGames: games.allGames,
    popularGames: games.popularGames,
    slotsGames: games.slotsGames,
    liveCasinoGames: games.liveCasinoGames,
    tournamentGames: games.tournamentGames,
  }),
  
  // 设置数据加载状态
  setDataLoaded: (loaded) => set({ isDataLoaded: loaded }),
  
  // 设置加载状态
  setLoading: (loading) => set({ isLoading: loading }),
  
  // 重置状态
  reset: () => set({
    allGames: [],
    popularGames: [],
    slotsGames: [],
    liveCasinoGames: [],
    tournamentGames: [],
    isDataLoaded: false,
    isLoading: false,
  }),
})); 