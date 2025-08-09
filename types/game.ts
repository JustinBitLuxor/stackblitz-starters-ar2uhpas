// Game System Types - Standardized
// 统一的游戏系统类型定义，整合了之前分散的接口

// 基础游戏接口
export interface Game {
  id: string;
  name: string;
  cover: string;
  providerName: string;
  providerLogo: string;
  category: string;
  subCategory?: string;
}

// 游戏详情接口（扩展基础游戏信息）
export interface GameDetails extends Game {
  description: string;
  rtp: string;
  volatility: 'Low' | 'Medium' | 'High';
  minBet: string;
  maxBet: string;
  maxWin: string;
  features: string[];
  theme: string;
  rating: number;
  players: number;
  isFavorite: boolean;
  isNew?: boolean;
  isHot?: boolean;
}

// 游戏分类
export interface GameCategory {
  id: string;
  name: string;
  displayName: string;
  icon?: string;
  gameCount: number;
  isActive: boolean;
}

// 游戏提供商
export interface GameProvider {
  id: string;
  name: string;
  displayName: string;
  logo: string;
  gameCount: number;
  isActive: boolean;
}

// 游戏筛选参数
export interface GameFilters {
  category?: string;
  subCategory?: string;
  provider?: string;
  search?: string;
  sortBy?: 'name' | 'popularity' | 'rating' | 'newest';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}

// 游戏获取参数
export interface GameFetchParams extends GameFilters {
  includeDetails?: boolean;
}

// 游戏列表响应
export interface GameListResponse {
  games: Game[];
  total: number;
  hasMore: boolean;
  filters: {
    categories: GameCategory[];
    providers: GameProvider[];
  };
}

// 游戏统计数据
export interface GameStats {
  totalGames: number;
  totalProviders: number;
  totalCategories: number;
  popularGames: Game[];
  newGames: Game[];
  hotGames: Game[];
}

// 游戏启动相关
export interface GameLaunchParams {
  gameId: string;
  returnUrl?: string;
  fullscreen?: boolean;
  muted?: boolean;
}

export interface GameLaunchResponse {
  gameUrl: string;
  sessionId: string;
  token?: string;
}

// 用户游戏相关数据
export interface UserGameData {
  favoriteGames: string[]; // 游戏ID列表
  recentGames: {
    gameId: string;
    playedAt: string;
    duration: number;
  }[];
  gameProgress: Record<string, any>; // 游戏进度数据
}

// API 响应类型
export interface GameApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

// 游戏搜索结果
export interface GameSearchResult {
  games: Game[];
  suggestions: string[];
  total: number;
}

// 游戏赢取数据（用于排行榜等）
export interface GameWinData {
  id: string;
  gameId: string;
  gameName: string;
  gameCover: string;
  providerName: string;
  player: string;
  playerAvatar: string;
  profit: number;
  multiplier?: number;
  vipLevel?: number;
  timestamp: string;
  type: 'latest' | 'bigwin' | 'multiplier';
  category: string;
  betAmount?: number;
  winStreak?: number;
  rank?: number;
  isHighlighted?: boolean;
  isNew?: boolean;
}

// 兼容性类型（用于迁移期间）
export interface LegacyGame {
  id: number | string;
  title?: string;
  name?: string;
  image?: string;
  cover?: string;
  providerName: string;
  category: string;
}

// 游戏状态枚举
export enum GameStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  MAINTENANCE = 'maintenance',
  COMING_SOON = 'coming_soon'
}

// 游戏类型枚举
export enum GameType {
  SLOT = 'slot',
  LIVE_CASINO = 'live-casino',
  TABLE_GAMES = 'table-games',
  SPORTS = 'sports',
  CRASH = 'crash',
  ARCADE = 'arcade'
}

// 导出所有类型
export type {
  Game,
  GameDetails,
  GameCategory,
  GameProvider,
  GameFilters,
  GameFetchParams,
  GameListResponse,
  GameStats,
  GameLaunchParams,
  GameLaunchResponse,
  UserGameData,
  GameApiResponse,
  GameSearchResult,
  GameWinData,
  LegacyGame
};