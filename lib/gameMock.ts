// Game Mock API - Standardized
// 统一的游戏数据模拟 API，参考 rewardsMock.ts 的模式

import type { 
  Game, 
  GameDetails, 
  GameCategory, 
  GameProvider, 
  GameFilters,
  GameListResponse,
  GameStats,
  GameSearchResult,
  GameWinData,
  UserGameData,
  GameApiResponse
} from '@/types/game';

// 工具函数
const sleep = (ms: number) => new Promise(res => setTimeout(res, ms));
const randomFail = (p = 0.08) => Math.random() < p;

// 模拟数据生成
const generateMockGames = (count: number = 50): Game[] => {
  const categories = ['slots', 'live-casino', 'table-games', 'crash', 'arcade'];
  const providers = ['Pragmatic Play', 'Microgaming', 'NetEnt', 'Playtech', 'PGSoft'];
  const themes = ['Adventure', 'Fantasy', 'Classic', 'Egyptian', 'Asian', 'Fruit'];
  
  return Array.from({ length: count }, (_, i) => ({
    id: `game_${i + 1}`,
    name: `Game ${i + 1}`,
    cover: `/games/game_${i + 1}.jpg`,
    providerName: providers[i % providers.length],
    providerLogo: `/providers/${providers[i % providers.length].toLowerCase().replace(' ', '_')}.svg`,
    category: categories[i % categories.length],
    subCategory: i % 3 === 0 ? `sub_${categories[i % categories.length]}` : undefined,
  }));
};

const generateMockCategories = (): GameCategory[] => [
  { id: 'slots', name: 'slots', displayName: 'Slots', gameCount: 1250, isActive: true },
  { id: 'live-casino', name: 'live-casino', displayName: 'Live Casino', gameCount: 180, isActive: true },
  { id: 'table-games', name: 'table-games', displayName: 'Table Games', gameCount: 95, isActive: true },
  { id: 'crash', name: 'crash', displayName: 'Crash Games', gameCount: 25, isActive: true },
  { id: 'arcade', name: 'arcade', displayName: 'Arcade', gameCount: 85, isActive: true },
];

const generateMockProviders = (): GameProvider[] => [
  { id: 'pragmatic', name: 'Pragmatic Play', displayName: 'Pragmatic Play', logo: '/providers/pragmatic_play.svg', gameCount: 200, isActive: true },
  { id: 'microgaming', name: 'Microgaming', displayName: 'Microgaming', logo: '/providers/microgaming.svg', gameCount: 150, isActive: true },
  { id: 'netent', name: 'NetEnt', displayName: 'NetEnt', logo: '/providers/netent.svg', gameCount: 120, isActive: true },
  { id: 'playtech', name: 'Playtech', displayName: 'Playtech', logo: '/providers/playtech.svg', gameCount: 180, isActive: true },
  { id: 'pgsoft', name: 'PGSoft', displayName: 'PG Soft', logo: '/providers/pgsoft.svg', gameCount: 85, isActive: true },
];

// 缓存数据
let mockGamesCache: Game[] | null = null;
let mockCategoriesCache: GameCategory[] | null = null;
let mockProvidersCache: GameProvider[] | null = null;

// 获取基础游戏数据
const getMockGames = (): Game[] => {
  if (!mockGamesCache) {
    mockGamesCache = generateMockGames(1000);
  }
  return mockGamesCache;
};

const getMockCategories = (): GameCategory[] => {
  if (!mockCategoriesCache) {
    mockCategoriesCache = generateMockCategories();
  }
  return mockCategoriesCache;
};

const getMockProviders = (): GameProvider[] => {
  if (!mockProvidersCache) {
    mockProvidersCache = generateMockProviders();
  }
  return mockProvidersCache;
};

// API 函数

/**
 * 获取游戏列表
 */
export async function apiFetchGames(filters: GameFilters = {}): Promise<GameApiResponse<GameListResponse>> {
  await sleep(300 + Math.random() * 400);
  
  if (randomFail()) {
    throw new Error('Failed to fetch games. Please try again.');
  }

  const allGames = getMockGames();
  let filteredGames = [...allGames];

  // 应用筛选
  if (filters.category) {
    filteredGames = filteredGames.filter(game => game.category === filters.category);
  }
  
  if (filters.subCategory) {
    filteredGames = filteredGames.filter(game => game.subCategory === filters.subCategory);
  }
  
  if (filters.provider) {
    filteredGames = filteredGames.filter(game => game.providerName === filters.provider);
  }
  
  if (filters.search) {
    const searchTerm = filters.search.toLowerCase();
    filteredGames = filteredGames.filter(game => 
      game.name.toLowerCase().includes(searchTerm) ||
      game.providerName.toLowerCase().includes(searchTerm)
    );
  }

  // 应用排序
  if (filters.sortBy) {
    filteredGames.sort((a, b) => {
      let aValue: string | number = '';
      let bValue: string | number = '';
      
      switch (filters.sortBy) {
        case 'name':
          aValue = a.name;
          bValue = b.name;
          break;
        case 'popularity':
          aValue = Math.random(); // 模拟人气值
          bValue = Math.random();
          break;
        case 'rating':
          aValue = Math.random() * 5; // 模拟评分
          bValue = Math.random() * 5;
          break;
        case 'newest':
          aValue = parseInt(a.id.split('_')[1]);
          bValue = parseInt(b.id.split('_')[1]);
          break;
      }
      
      if (filters.sortOrder === 'desc') {
        return aValue > bValue ? -1 : 1;
      }
      return aValue < bValue ? -1 : 1;
    });
  }

  // 应用分页
  const offset = filters.offset || 0;
  const limit = filters.limit || 20;
  const paginatedGames = filteredGames.slice(offset, offset + limit);

  return {
    success: true,
    data: {
      games: paginatedGames,
      total: filteredGames.length,
      hasMore: offset + limit < filteredGames.length,
      filters: {
        categories: getMockCategories(),
        providers: getMockProviders(),
      }
    }
  };
}

/**
 * 根据ID获取游戏详情
 */
export async function apiFetchGameById(gameId: string): Promise<GameApiResponse<GameDetails | null>> {
  await sleep(200 + Math.random() * 300);
  
  if (randomFail()) {
    throw new Error('Failed to fetch game details. Please try again.');
  }

  const game = getMockGames().find(g => g.id === gameId);
  if (!game) {
    return {
      success: false,
      data: null,
      error: 'Game not found'
    };
  }

  // 生成游戏详情
  const gameDetails: GameDetails = {
    ...game,
    description: `Experience the excitement of ${game.name}, a thrilling game from ${game.providerName}. With stunning graphics and engaging gameplay, this game offers players an immersive gaming experience with multiple bonus features and big win potential.`,
    rtp: `${(95 + Math.random() * 3).toFixed(1)}%`,
    volatility: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)] as 'Low' | 'Medium' | 'High',
    minBet: '₱0.20',
    maxBet: '₱100,000',
    maxWin: `${Math.floor(Math.random() * 5000 + 1000)}x`,
    features: ['Free Spins', 'Multipliers', 'Bonus Rounds', 'Wild Symbols'],
    theme: ['Adventure', 'Fantasy', 'Classic', 'Egyptian', 'Asian', 'Fruit'][Math.floor(Math.random() * 6)],
    rating: 4 + Math.random(),
    players: Math.floor(Math.random() * 20000) + 5000,
    isFavorite: Math.random() > 0.7,
    isNew: Math.random() > 0.8,
    isHot: Math.random() > 0.9,
  };

  return {
    success: true,
    data: gameDetails
  };
}

/**
 * 获取游戏统计数据
 */
export async function apiFetchGameStats(): Promise<GameApiResponse<GameStats>> {
  await sleep(250 + Math.random() * 350);
  
  if (randomFail()) {
    throw new Error('Failed to fetch game statistics. Please try again.');
  }

  const allGames = getMockGames();
  
  return {
    success: true,
    data: {
      totalGames: allGames.length,
      totalProviders: getMockProviders().length,
      totalCategories: getMockCategories().length,
      popularGames: allGames.slice(0, 10),
      newGames: allGames.slice(-10),
      hotGames: allGames.slice(20, 30),
    }
  };
}

/**
 * 搜索游戏
 */
export async function apiSearchGames(query: string, limit: number = 10): Promise<GameApiResponse<GameSearchResult>> {
  await sleep(200 + Math.random() * 200);
  
  if (randomFail()) {
    throw new Error('Search failed. Please try again.');
  }

  const allGames = getMockGames();
  const searchTerm = query.toLowerCase();
  
  const matchedGames = allGames.filter(game => 
    game.name.toLowerCase().includes(searchTerm) ||
    game.providerName.toLowerCase().includes(searchTerm)
  ).slice(0, limit);

  // 生成搜索建议
  const suggestions = [
    'Popular Games',
    'New Releases', 
    'High RTP Games',
    'Bonus Features'
  ].filter(s => s.toLowerCase().includes(searchTerm));

  return {
    success: true,
    data: {
      games: matchedGames,
      suggestions,
      total: matchedGames.length
    }
  };
}

/**
 * 获取用户游戏数据
 */
export async function apiFetchUserGameData(): Promise<GameApiResponse<UserGameData>> {
  await sleep(200 + Math.random() * 300);
  
  if (randomFail()) {
    throw new Error('Failed to fetch user game data. Please try again.');
  }

  // 从 localStorage 获取用户数据
  const favoriteGames = typeof window !== 'undefined' 
    ? JSON.parse(localStorage.getItem('favoriteGames') || '[]').map((g: any) => g.id)
    : [];

  const recentGames = typeof window !== 'undefined'
    ? JSON.parse(localStorage.getItem('recentGames') || '[]')
    : [];

  return {
    success: true,
    data: {
      favoriteGames,
      recentGames,
      gameProgress: {}
    }
  };
}

/**
 * 更新收藏游戏
 */
export async function apiToggleFavoriteGame(gameId: string, isFavorite: boolean): Promise<GameApiResponse<boolean>> {
  await sleep(150 + Math.random() * 200);
  
  if (randomFail()) {
    throw new Error('Failed to update favorite. Please try again.');
  }

  if (typeof window !== 'undefined') {
    const favorites = JSON.parse(localStorage.getItem('favoriteGames') || '[]');
    
    if (isFavorite) {
      const game = getMockGames().find(g => g.id === gameId);
      if (game && !favorites.some((f: any) => f.id === gameId)) {
        favorites.push({
          id: gameId,
          name: game.name,
          cover: game.cover,
          provider: game.providerName,
          addedAt: new Date().toISOString()
        });
      }
    } else {
      const index = favorites.findIndex((f: any) => f.id === gameId);
      if (index > -1) {
        favorites.splice(index, 1);
      }
    }
    
    localStorage.setItem('favoriteGames', JSON.stringify(favorites));
  }

  return {
    success: true,
    data: isFavorite
  };
}

/**
 * 获取游戏赢取数据（用于排行榜）
 */
export async function apiFetchGameWinData(type: 'latest' | 'bigwin' | 'multiplier' = 'latest'): Promise<GameApiResponse<GameWinData[]>> {
  await sleep(300 + Math.random() * 400);
  
  if (randomFail()) {
    throw new Error('Failed to fetch win data. Please try again.');
  }

  const games = getMockGames().slice(0, 20);
  const players = ['Player1', 'Player2', 'VIP_User', 'Lucky_Winner', 'BigWin_Pro'];
  
  const winData: GameWinData[] = games.map((game, index) => ({
    id: `win_${index}`,
    gameId: game.id,
    gameName: game.name,
    gameCover: game.cover,
    providerName: game.providerName,
    player: players[index % players.length],
    playerAvatar: `/avatars/player_${(index % 5) + 1}.jpg`,
    profit: Math.floor(Math.random() * 50000) + 1000,
    multiplier: type === 'multiplier' ? Math.floor(Math.random() * 100) + 10 : undefined,
    vipLevel: Math.floor(Math.random() * 10) + 1,
    timestamp: new Date(Date.now() - Math.random() * 86400000).toISOString(),
    type,
    category: game.category,
    betAmount: Math.floor(Math.random() * 1000) + 10,
    winStreak: Math.floor(Math.random() * 5) + 1,
    rank: index + 1,
    isHighlighted: Math.random() > 0.8,
    isNew: Math.random() > 0.9,
  }));

  return {
    success: true,
    data: winData
  };
}

// 导出所有 API 函数
export {
  apiFetchGames,
  apiFetchGameById,
  apiFetchGameStats,
  apiSearchGames,
  apiFetchUserGameData,
  apiToggleFavoriteGame,
  apiFetchGameWinData
};

// 导出模拟数据生成函数（用于测试）
export {
  generateMockGames,
  generateMockCategories,
  generateMockProviders
};
