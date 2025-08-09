'use client';
import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { Search, Filter, ChevronDown } from 'lucide-react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import HeaderCarousel from '@/components/home/HeaderCarousel';
import GameCategories from '@/components/home/GameCategories';
import GameList from '@/components/games/GameList';
import { loadGamesByProvider, loadAllGames, getGamesByCategory, getGamesBySubCategory, getAvailableProviders, getProvidersByCategory, initialGames } from '@/utils/gameData';
import { useCategoryStore } from '@/stores/categoryStore';

// 游戏分类数据（参考bitcasino）
const gameCategories = [
  'All Game Categories',
  'Live Game Shows',
  'Live Baccarat',
  'Live Roulette',
  'Live Blackjack',
  'Live Poker',
  'Live Dice'
];

// 默认分类
const DEFAULT_CATEGORY = 'Slots';

export default function CasinoPage() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const mainRef = useRef<HTMLDivElement>(null);
  
  // 本地初始化状态
  const [hasInitialized, setHasInitialized] = useState(false);
  
  // Zustand 状态管理
  const {
    activeCategory,
    hasInitializedCategory,
    gamesCache,
    loadingStates,
    scrollPosition,
    searchQuery,
    selectedProvider,
    selectedCategory,
    sortBy,
    initializeCategory,
    setActiveCategory,
    setGamesForCategory,
    setLoadingForCategory,
    getGamesForCategory,
    isCategoryLoading,
    setScrollPosition,
    setSearchQuery,
    setSelectedProvider,
    setSelectedCategory,
    setSortBy,
    resetCategory
  } = useCategoryStore();

  // 本地 UI 状态
  const [showProviderDropdown, setShowProviderDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchTimeout, setSearchTimeout] = useState<NodeJS.Timeout | null>(null);

  // 热门游戏快速访问
  const popularGames = [
    { name: 'Sweet Bonanza', provider: 'Pragmatic Play', search: 'Sweet Bonanza', icon: '🍬' },
    { name: 'Dragon Tiger', provider: 'Live88', search: 'Dragon Tiger', icon: '🐉' },
    { name: 'Baccarat', provider: 'Live Casino', search: 'Baccarat', icon: '🎰' },
    { name: 'Big Bass', provider: 'Pragmatic Play', search: 'Big Bass', icon: '🎣' },
    { name: 'Gates of Olympus', provider: 'Pragmatic Play', search: 'Gates of Olympus', icon: '⚡' },
    { name: 'Crazy Time', provider: 'Evolution', search: 'Crazy Time', icon: '🎡' }
  ];

  const providers = getProvidersByCategory(activeCategory);

  // 调试日志：跟踪状态变化
  useEffect(() => {
    console.log(`🔄 Casino 页面状态变化:`, {
      activeCategory,
      hasInitializedCategory,
      hasInitialized,
      gamesCacheKeys: Object.keys(gamesCache),
      loadingStates,
      scrollPosition,
      searchQuery
    });
  }, [activeCategory, hasInitializedCategory, hasInitialized, gamesCache, loadingStates, scrollPosition, searchQuery]);

  // 监听页面滚动，保存滚动位置
  useEffect(() => {
    const handleScroll = () => {
      sessionStorage.setItem('gamePageScrollPosition', window.scrollY.toString());
    };

    // 添加滚动监听器
    window.addEventListener('scroll', handleScroll);

    // 清理函数
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // 页面加载时恢复滚动位置 - 无感知恢复
  useEffect(() => {
    const savedScrollPosition = sessionStorage.getItem('gamePageScrollPosition');
    const returnUrl = sessionStorage.getItem('gamePageReturnUrl');
    

    
    // 检查当前页面是否是返回的目标页面
    const currentPath = window.location.pathname;
    const isReturnTarget = returnUrl && (
      returnUrl === window.location.href || 
      returnUrl === currentPath || 
      returnUrl === window.location.origin + currentPath
    );
    
    // 只有当当前页面是返回的目标页面时才恢复滚动位置
    if (savedScrollPosition && isReturnTarget) {
      
      const targetScrollPosition = parseInt(savedScrollPosition);
      
      // 临时禁用平滑滚动
      const originalScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      
      // 立即设置滚动位置，避免用户看到滚动过程
      window.scrollTo(0, targetScrollPosition);
      
      // 等待页面渲染完成后再次确保滚动位置正确
              const ensureScrollPosition = () => {
          const currentScroll = window.scrollY;
          
          if (Math.abs(currentScroll - targetScrollPosition) > 10) {
            window.scrollTo(0, targetScrollPosition);
          }
        };
      
      // 立即执行一次
      ensureScrollPosition();
      
      // 多次检查确保滚动位置正确
      setTimeout(ensureScrollPosition, 16); // 一帧后
      setTimeout(ensureScrollPosition, 50);
      setTimeout(ensureScrollPosition, 100);
      
      // 恢复原始滚动行为并清除数据
      setTimeout(() => {
        document.documentElement.style.scrollBehavior = originalScrollBehavior;
        
        // 清除sessionStorage数据，避免影响后续导航
        sessionStorage.removeItem('gamePageScrollPosition');
        sessionStorage.removeItem('gamePageReturnUrl');
      }, 150);
    }
  }, []);

  // 数据加载逻辑：监听 activeCategory 变化
  const loadGamesForCategory = useCallback(async (category: string) => {
    console.log(`🚀 开始加载分类数据: ${category}`);
    
    // 检查是否正在加载
    if (isCategoryLoading(category)) {
      console.log(`⏳ 分类 ${category} 正在加载中，跳过重复请求`);
      return;
    }
    
    // 检查缓存
    const cachedGames = getGamesForCategory(category);
    if (cachedGames && cachedGames.length > 0) {
      console.log(`📦 使用缓存数据: ${category}, 游戏数量: ${cachedGames.length}`);
      return;
    }

    setLoadingForCategory(category, true);
    
    try {
      let games: any[] = [];
      
      if (category === 'Slots') {
        console.log('🎰 加载 Slots 分类数据');
        games = await loadAllGames();
      } else {
        const categoryMap: { [key: string]: string } = {
          'Casino': 'casino',
          'Poker': 'poker',
          'Bingo': 'bingo',
          'Arcade': 'arcade',
          'Fishing': 'fishing',
          'Perya': 'perya'
        };
        
        const categoryKey = categoryMap[category];
        if (categoryKey) {
          console.log(`🎯 加载分类数据: ${category} -> ${categoryKey}`);
          // 使用同步函数获取游戏数据
          games = getGamesByCategory(categoryKey);
          console.log(`📊 加载到 ${games.length} 个游戏`);
          
          // 如果没有数据，尝试从其他分类获取
          if (games.length === 0) {
            console.log(`⚠️ 分类 ${categoryKey} 没有数据，尝试从 slots 分类获取`);
            games = getGamesByCategory('slots');
          }
        } else {
          console.warn(`⚠️ 未找到分类映射: ${category}`);
          // 默认使用 slots 分类数据
          games = getGamesByCategory('slots');
        }
      }
      
      console.log(`📋 最终游戏数据: ${games.length} 个游戏`);
      
      // 确保有数据才设置
      if (games && games.length > 0) {
        setGamesForCategory(category, games);
        console.log(`✅ 成功加载 ${games.length} 个游戏到 ${category} 分类`);
      } else {
        console.warn(`⚠️ 分类 ${category} 没有加载到游戏数据`);
        setGamesForCategory(category, []);
      }
    } catch (error) {
      console.error('❌ Failed to load games for category:', error);
      setGamesForCategory(category, []);
    } finally {
      setLoadingForCategory(category, false);
    }
  }, [isCategoryLoading, getGamesForCategory, setLoadingForCategory, setGamesForCategory]);

  // 统一的初始化和数据加载逻辑
  useEffect(() => {
    // 第一步：初始化分类状态
    if (!hasInitialized) {
      const categoryFromUrl = searchParams.get('category') || DEFAULT_CATEGORY;
      console.log(`🎯 初始化分类状态: ${categoryFromUrl}`);
      initializeCategory(categoryFromUrl);
      setHasInitialized(true);
      return;
    }

    // 第二步：确保有分类时加载数据
    if (activeCategory && hasInitialized) {
      const cachedGames = getGamesForCategory(activeCategory);
      const isLoading = isCategoryLoading(activeCategory);
      
      console.log(`🔍 检查分类 ${activeCategory} 数据状态:`, {
        hasCachedGames: !!cachedGames,
        cachedGamesCount: cachedGames?.length || 0,
        isLoading
      });
      
      // 如果没有缓存数据且不在加载中，则加载数据
      if (!isLoading && (!cachedGames || cachedGames.length === 0)) {
        console.log(`🚀 开始加载分类数据: ${activeCategory}`);
        loadGamesForCategory(activeCategory);
      } else if (cachedGames && cachedGames.length > 0) {
        console.log(`📦 使用缓存数据: ${activeCategory}, 游戏数量: ${cachedGames.length}`);
      }
    }
  }, [searchParams, hasInitialized, activeCategory, initializeCategory, getGamesForCategory, isCategoryLoading, loadGamesForCategory]);

  // 添加重试机制：如果数据加载失败或为空，尝试重新加载
  useEffect(() => {
    if (activeCategory && hasInitialized) {
      const cachedGames = getGamesForCategory(activeCategory);
      const isLoading = isCategoryLoading(activeCategory);
      
      // 如果分类已初始化但没有数据且不在加载中，尝试重新加载
      if (!isLoading && (!cachedGames || cachedGames.length === 0)) {
        console.log(`🔄 检测到分类 ${activeCategory} 没有数据，尝试重新加载`);
        // 延迟一点时间再加载，避免与初始化冲突
        const timeoutId = setTimeout(() => {
          loadGamesForCategory(activeCategory);
        }, 200);
        
        return () => clearTimeout(timeoutId);
      }
    }
  }, [activeCategory, hasInitialized, getGamesForCategory, isCategoryLoading, loadGamesForCategory]);

  // 恢复滚动位置
  useEffect(() => {
    if (scrollPosition > 0 && mainRef.current && hasInitialized) {
      console.log(`📜 恢复滚动位置: ${scrollPosition}`);
      // 使用 requestAnimationFrame 确保 DOM 已更新
      requestAnimationFrame(() => {
        window.scrollTo(0, scrollPosition);
      });
    }
  }, [scrollPosition, hasInitialized]);

  // 保存滚动位置 - 优化防抖逻辑
  useEffect(() => {
    if (!hasInitialized) return; // 只在初始化完成后开始监听滚动
    
    let scrollTimeout: NodeJS.Timeout;
    
    const handleScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const currentScroll = window.scrollY;
        // 只有当滚动位置变化超过 200px 时才保存
        if (Math.abs(currentScroll - scrollPosition) > 200) {
          setScrollPosition(currentScroll);
        }
      }, 150); // 增加防抖延迟
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [scrollPosition, setScrollPosition, hasInitialized]);

  // 组件卸载时清理
  useEffect(() => {
    return () => {
      if (searchTimeout) {
        clearTimeout(searchTimeout);
      }
    };
  }, [searchTimeout]);

  // 优化的搜索处理函数
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    
    // 清除之前的超时
    if (searchTimeout) {
      clearTimeout(searchTimeout);
      setSearchTimeout(null);
    }
    
    // 如果输入少于3个字符，不触发搜索
    if (value.length < 3) {
      return;
    }
    
    // 设置防抖延迟
    const delay = 500;
    
    const timeout = setTimeout(() => {
      setSearchTimeout(null);
    }, delay);
    
    setSearchTimeout(timeout);
  };

  // 获取页面标题
  const getCategoryTitle = (category: string) => {
    const titles: { [key: string]: string } = {
      'Slots': 'Slot Games',
      'Casino': 'Live Casino',
      'Poker': 'Poker Games',
      'Bingo': 'Bingo Games',
      'Arcade': 'Arcade Games',
      'Fishing': 'Fishing Games',
      'Perya': 'Perya Games'
    };
    return titles[category] || category;
  };

  const pageTitle = getCategoryTitle(activeCategory);

  // 如果还未初始化完成，显示加载状态
  if (!hasInitialized) {
    return (
      <div className="bg-gray-50 min-h-screen pb-24">
        <div className="w-full max-w-[430px] mx-auto">
          <div className="pt-14">
            <HeaderCarousel />
          </div>
          <div className="text-center py-12">
            <div className="inline-flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-purple-500 rounded-full animate-spin" />
              <span className="text-sm text-gray-600">Initializing...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={mainRef} className="bg-gray-50 min-h-screen pb-24">
      <div className="w-full max-w-[430px] mx-auto">
        {/* 顶部 Banner 轮播 */}
        <div className="pt-14">
          <HeaderCarousel />
        </div>
        
        {/* 分类筛选卡片区 */}
        <div className="relative z-10 -mt-6 mb-4" style={{ marginTop: '1.5rem' }}>
          <GameCategories currentCategory={activeCategory} />
        </div>

        {/* 搜索和筛选器 */}
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">{pageTitle}</h1>
            <div className="flex items-center gap-2">
              {/* 搜索按钮 */}
              <button 
                onClick={() => setShowSearch(!showSearch)}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  showSearch 
                    ? 'text-purple-600 bg-purple-50' 
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Search size={20} />
              </button>
              {/* 筛选按钮 */}
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  showFilters 
                    ? 'text-purple-600 bg-purple-50' 
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Filter size={20} />
              </button>
            </div>
          </div>

          {/* 搜索栏 - 条件显示 */}
          {showSearch && (
            <div className="mb-4 animate-fadeIn">
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
                  <Search size={20} />
                </div>
                <input
                  type="text"
                  placeholder="Search games by name or provider..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2  focus:border-transparent bg-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm"
                  autoFocus
                />
                {/* 搜索状态指示器 */}
                {searchQuery.length >= 3 && searchTimeout && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <div className="w-4 h-4 border-2 border-purple-500 rounded-full animate-spin" />
                  </div>
                )}
                {/* 清除搜索按钮 */}
                {searchQuery && !searchTimeout && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      if (searchTimeout) {
                        clearTimeout(searchTimeout);
                        setSearchTimeout(null);
                      }
                    }}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              
              {/* 搜索提示 */}
              {!searchQuery && (
                <div className="mt-2 text-xs text-gray-500">
                  💡 Type at least 3 characters to search
                </div>
              )}
              {searchQuery && searchQuery.length < 3 && (
                <div className="mt-2 text-xs text-orange-500">
                  ⏳ Type {3 - searchQuery.length} more character{3 - searchQuery.length > 1 ? 's' : ''} to search
                </div>
              )}
            </div>
          )}

          {/* 筛选选项 - 条件显示 */}
          {showFilters && (
            <div className="space-y-4 mb-4 animate-fadeIn relative z-50">
              {/* 第一行：Providers 和 Sort by */}
              <div className="grid grid-cols-2 gap-4">
                {/* 提供商筛选 */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Providers</label>
                  <button
                    onClick={() => setShowProviderDropdown(!showProviderDropdown)}
                    className="w-full flex items-center justify-between px-3 py-2.5 border border-gray-200 rounded-lg bg-white text-left focus:outline-none focus:ring-2  hover:border-gray-300 transition-colors"
                  >
                    <span className="text-sm text-gray-900 truncate">{selectedProvider}</span>
                    <ChevronDown size={16} className="text-gray-400" />
                  </button>
                  
                  {showProviderDropdown && (
                    <div className="absolute w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] max-h-48 overflow-y-auto z-[99999]">
                      <button
                        onClick={() => {
                          setSelectedProvider('All Game Providers');
                          setShowProviderDropdown(false);
                        }}
                        className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 border-b border-gray-100"
                      >
                        All Game Providers
                      </button>
                      {providers.map((provider) => (
                        <button
                          key={provider}
                          onClick={() => {
                            setSelectedProvider(provider);
                            setShowProviderDropdown(false);
                          }}
                          className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                        >
                          {provider}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* 排序选项 */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sort by</label>
                  <button
                    onClick={() => setShowSortDropdown(!showSortDropdown)}
                    className="w-full flex items-center justify-between px-3 py-2.5 border border-gray-200 rounded-lg bg-white text-left focus:outline-none focus:ring-2  hover:border-gray-300 transition-colors"
                  >
                    <span className="text-sm text-gray-900">{sortBy}</span>
                    <ChevronDown size={16} className="text-gray-400" />
                  </button>
                  
                  {showSortDropdown && (
                    <div className="absolute w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] z-[99999]">
                      {['Popularity', 'Name A-Z', 'Name Z-A', 'Provider'].map((option) => (
                        <button
                          key={option}
                          onClick={() => {
                            setSortBy(option);
                            setShowSortDropdown(false);
                          }}
                          className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* 第二行：Categories - 仅Live Casino时显示 */}
              {activeCategory === 'Casino' && (
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Categories</label>
                  <button
                    onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                    className="w-full flex items-center justify-between px-3 py-2.5 border border-gray-200 rounded-lg bg-white text-left focus:outline-none focus:ring-2  hover:border-gray-300 transition-colors"
                  >
                    <span className="text-sm text-gray-900 truncate">{selectedCategory}</span>
                    <ChevronDown size={16} className="text-gray-400" />
                  </button>
                  
                  {showCategoryDropdown && (
                    <div className="absolute w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] max-h-48 overflow-y-auto z-[99999]">
                      {gameCategories.map((category) => (
                        <button
                          key={category}
                          onClick={() => {
                            setSelectedCategory(category);
                            setShowCategoryDropdown(false);
                          }}
                          className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* 游戏网格 */}
        <div className="px-4 pb-6 relative z-10">
          {/* 热门游戏快速访问 - 只在无搜索或搜索少于3字符时显示 */}
          {(!searchQuery || searchQuery.length < 3) && !loadingStates[activeCategory] && (
            <div className="mb-4 animate-fadeIn">
              <div className="text-sm font-medium text-gray-700 mb-2">🔥 Popular Games</div>
              <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
                {popularGames.map((game) => (
                  <button
                    key={game.name}
                    onClick={() => {
                      setSearchQuery(game.search);
                    }}
                    className="flex-shrink-0 px-3 py-1.5 text-xs bg-gradient-to-r from-orange-100 to-orange-200 text-orange-700 rounded-full hover:from-orange-200 hover:to-orange-300 transition-all duration-200 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm border border-orange-200/50"
                  >
                    <span className="mr-1">{game.icon}</span>
                    <span className="font-medium">{game.name}</span>
                    <span className="text-orange-600 ml-1">•</span>
                    <span className="text-orange-600">{game.provider}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {/* 使用独立的 GameList 组件 */}
          <GameList />
        </div>
      </div>
    </div>
  );
}
