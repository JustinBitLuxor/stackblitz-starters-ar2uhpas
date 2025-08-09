'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { Trophy, Zap, TrendingUp, Flame, Sparkles, Target, TrendingDown, Filter } from 'lucide-react';
import { getGamesByCategory } from '@/utils/gameData';
import { useTheme } from '@/theme/ThemeProvider';
import { useAuth } from '@/hooks/useAuth';
import GameWinDetailModal from './GameWinDetailModal';

interface GameWinData {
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

// 玩家头像列表
const playerAvatars = [
  '/images/vip/persona/8fcfd0d02a3d367898f49563faa1e532.avif',
  '/images/vip/persona/215c193590b4272538e4e553b1144e58.avif',
  '/images/vip/persona/6f1cf1f301d4a46a0555315fa91f116e.avif',
  '/images/vip/persona/877784eec7f1d2dc66b275ed92f7421f.avif',
  '/images/vip/persona/1365a285b7e01b9a350cdff9edc3695a.avif',
  '/images/vip/persona/5277451eed87b5869580f9152cebf6e6.avif',
  '/images/vip/persona/10918c9930f670b8d97cc32dac0c3b0c.avif',
  '/images/vip/persona/402cbfdd31003c93712471e5fb6a62b0.avif',
  '/images/vip/persona/e9579b4421ad2442e109899750b0dd8c.avif',
  '/images/vip/persona/4d563071579f6efc635cfcc5c2e79319.avif',
  '/images/vip/persona/1aa75c97aab73abb0ba6143367c9428d.avif',
  '/images/vip/persona/03b7c64bb0af9471a292114afafff558.avif',
  '/images/vip/persona/8e318368d138b1b4db6d9722ef715530.avif',
  '/images/vip/persona/afe3bd96865503f3263f8c836e61417a.avif',
  '/images/vip/persona/b75532ad73a456efba091ee90e037009.avif',
  '/images/vip/persona/16f1709532234d9d41b9324f4843cc5b.avif',
];

// 游戏分类图标和颜色
const categoryConfig = {
  slots: { icon: '🎰', color: 'from-purple-500 to-pink-500', bgColor: 'bg-purple-100 dark:bg-purple-900/20', name: 'Slots' },
  casino: { icon: '🎲', color: 'from-blue-500 to-cyan-500', bgColor: 'bg-blue-100 dark:bg-blue-900/20', name: 'Casino' },
  live: { icon: '🎥', color: 'from-green-500 to-emerald-500', bgColor: 'bg-green-100 dark:bg-green-900/20', name: 'Live' },
  sports: { icon: '⚽', color: 'from-orange-500 to-red-500', bgColor: 'bg-orange-100 dark:bg-orange-900/20', name: 'Sports' },
  fishing: { icon: '🎣', color: 'from-teal-500 to-cyan-500', bgColor: 'bg-teal-100 dark:bg-teal-900/20', name: 'Fishing' },
  bingo: { icon: '🎯', color: 'from-pink-500 to-rose-500', bgColor: 'bg-pink-100 dark:bg-pink-900/20', name: 'Bingo' },
  poker: { icon: '♠️', color: 'from-gray-500 to-slate-500', bgColor: 'bg-gray-100 dark:bg-gray-900/20', name: 'Poker' },
  arcade: { icon: '🎮', color: 'from-indigo-500 to-purple-500', bgColor: 'bg-indigo-100 dark:bg-indigo-900/20', name: 'Arcade' },
};

// 生成脱敏昵称
const generateMaskedNickname = () => {
  const letters = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const randomLetter = letters[Math.floor(Math.random() * letters.length)];
  const randomNumbers = numbers[Math.floor(Math.random() * numbers.length)] + numbers[Math.floor(Math.random() * numbers.length)];
  return `@${randomLetter}***${randomNumbers}`;
};

// 数据管理器 - 实现5小时更新策略
class GameDataManager {
  private cache = new Map();
  private lastUpdate = new Map();
  private readonly UPDATE_INTERVAL = 5 * 60 * 60 * 1000; // 5小时

  shouldUpdate(key: string): boolean {
    const lastUpdate = this.lastUpdate.get(key) || 0;
    return (Date.now() - lastUpdate) >= this.UPDATE_INTERVAL;
  }

  getCachedData(key: string) {
    return this.cache.get(key);
  }

  setCachedData(key: string, data: any) {
    this.cache.set(key, data);
    this.lastUpdate.set(key, Date.now());
  }

  // 获取BigWin/Multiplier数据（5小时更新）
  getTop50Data(type: 'bigwin' | 'multiplier', category: string = 'all') {
    const cacheKey = `${type}-${category}`;
    
    if (!this.shouldUpdate(cacheKey)) {
      return this.getCachedData(cacheKey) || [];
    }
    
    const data = this.generateTop50Data(type, category);
    this.setCachedData(cacheKey, data);
    return data;
  }

  // 获取Latest数据（实时更新）
  getLatestData(category: string = 'all') {
    return this.generateLatestData(category);
  }

  private generateTop50Data(type: 'bigwin' | 'multiplier', category: string) {
    const data: GameWinData[] = [];
    const categories = category === 'all' ? Object.keys(categoryConfig) : [category];
    
    let games: Array<{id: string; name: string; cover: string; providerName?: string}> = [];
    try {
      const allGames = getGamesByCategory('slots');
      games = allGames.filter(game => game && game.id && game.name && game.cover);
    } catch (error) {
      console.warn('Failed to get games data:', error);
    }
    
    if (games.length === 0) {
      games = Array.from({ length: 50 }, (_, i) => ({
        id: `default-game-${i + 1}`,
        name: `Default Game ${i + 1}`,
        cover: '/images/game-placeholder.jpg',
        providerName: 'Default Provider',
      }));
    }

    // 为每个分类生成50条数据
    categories.forEach((cat, catIndex) => {
      for (let i = 0; i < 50; i++) {
        const gameIndex = (catIndex * 50 + i) % games.length;
        const game = games[gameIndex];
        
        if (type === 'bigwin') {
          data.push({
            id: `${type}-${cat}-${i + 1}`,
            gameId: game.id || `${type}-game-${i + 1}`,
            gameName: game.name || `${type} Game ${i + 1}`,
            gameCover: game.cover || '/images/game-placeholder.jpg',
            providerName: game.providerName || 'Provider',
            player: generateMaskedNickname(),
            playerAvatar: playerAvatars[(catIndex * 50 + i) % playerAvatars.length],
            profit: Math.floor(Math.random() * 10000000) + 500000, // 50万-1000万
            betAmount: Math.floor(Math.random() * 10000) + 100,
            vipLevel: Math.floor(Math.random() * 30) + 20,
            winStreak: Math.floor(Math.random() * 15) + 5,
            rank: i + 1,
            timestamp: new Date(Date.now() - Math.random() * 18000000).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
              hour12: true
            }),
            type: 'bigwin',
            category: cat,
            isHighlighted: i < 3,
            isNew: i < 5
          });
        } else if (type === 'multiplier') {
          // 生成高倍数场景
          let multiplier, betAmount, profit;
          
          if (i === 0) {
            multiplier = 25000;
            betAmount = Math.floor(Math.random() * 20) + 5;
            profit = betAmount * multiplier;
          } else if (i < 10) {
            multiplier = Math.floor(Math.random() * 8000) + 2000;
            betAmount = Math.floor(Math.random() * 100) + 20;
            profit = betAmount * multiplier;
          } else {
            multiplier = Math.floor(Math.random() * 1500) + 500;
            betAmount = Math.floor(Math.random() * 200) + 50;
            profit = betAmount * multiplier;
          }
          
          data.push({
            id: `${type}-${cat}-${i + 1}`,
            gameId: game.id || `${type}-game-${i + 1}`,
            gameName: game.name || `${type} Game ${i + 1}`,
            gameCover: game.cover || '/images/game-placeholder.jpg',
            providerName: game.providerName || 'Provider',
            player: generateMaskedNickname(),
            playerAvatar: playerAvatars[(catIndex * 50 + i) % playerAvatars.length],
            profit,
            multiplier,
            betAmount,
            vipLevel: Math.floor(Math.random() * 40) + 10,
            winStreak: Math.floor(Math.random() * 12) + 3,
            rank: i + 1,
            timestamp: new Date(Date.now() - Math.random() * 18000000).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
              hour12: true
            }),
            type: 'multiplier',
            category: cat,
            isHighlighted: i < 3,
            isNew: i < 5
          });
        }
      }
    });

    // 按盈利排序，取TOP50
    return data.sort((a, b) => b.profit - a.profit).slice(0, 50);
  }

  private generateLatestData(category: string) {
    const data: GameWinData[] = [];
    const categories = category === 'all' ? Object.keys(categoryConfig) : [category];
    
    let games: Array<{id: string; name: string; cover: string; providerName?: string}> = [];
    try {
      const allGames = getGamesByCategory('slots');
      games = allGames.filter(game => game && game.id && game.name && game.cover);
    } catch (error) {
      console.warn('Failed to get games data:', error);
    }
    
    if (games.length === 0) {
      games = Array.from({ length: 100 }, (_, i) => ({
        id: `default-game-${i + 1}`,
        name: `Default Game ${i + 1}`,
        cover: '/images/game-placeholder.jpg',
        providerName: 'Default Provider',
      }));
    }

    // 为每个分类生成20条最新数据
    categories.forEach((cat, catIndex) => {
      for (let i = 0; i < 20; i++) {
        const gameIndex = (catIndex * 20 + i) % games.length;
        const game = games[gameIndex];
        
        data.push({
          id: `latest-${cat}-${i + 1}`,
          gameId: game.id || `game-${i + 1}`,
          gameName: game.name || `Game ${i + 1}`,
          gameCover: game.cover || '/images/game-placeholder.jpg',
          providerName: game.providerName || 'Provider',
          player: generateMaskedNickname(),
          playerAvatar: playerAvatars[(catIndex * 20 + i) % playerAvatars.length],
          profit: Math.floor(Math.random() * 500000) + 5000,
          betAmount: Math.floor(Math.random() * 1000) + 10,
          vipLevel: Math.floor(Math.random() * 50) + 1,
          winStreak: Math.floor(Math.random() * 5) + 1,
          rank: i + 1,
          timestamp: new Date(Date.now() - Math.random() * 300000).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            hour: 'numeric', 
            minute: '2-digit',
            hour12: true 
          }),
          type: 'latest',
          category: cat,
          isHighlighted: i < 3,
          isNew: i < 5
        });
      }
    });

    // 按时间排序，取最新的数据
    return data.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }
}

// 创建全局数据管理器实例
const dataManager = new GameDataManager();

const tabs = [
  { 
    id: 'latest', 
    label: 'Latest Win', 
    icon: TrendingUp, 
    color: 'from-blue-500 to-purple-600',
    bgColor: 'bg-gradient-to-r from-blue-500 to-purple-600',
    updateInterval: 2000 
  },
  { 
    id: 'bigwin', 
    label: 'Big Win', 
    icon: Trophy, 
    color: 'from-yellow-500 to-orange-600',
    bgColor: 'bg-gradient-to-r from-yellow-500 to-orange-600',
    updateInterval: 18000000 
  },
  { 
    id: 'multiplier', 
    label: 'High Multiplier', 
    icon: Zap, 
    color: 'from-green-500 to-teal-600',
    bgColor: 'bg-gradient-to-r from-green-500 to-teal-600',
    updateInterval: 18000000 
  },
];

const MAX_ITEMS = 8; // Latest Win 显示8条
const BIGWIN_MAX_ITEMS = 7; // Big Win 显示7条
const MULTIPLIER_MAX_ITEMS = 7; // High Multiplier 显示7条

export default function GameDataDashboard() {
  const router = useRouter();
  const locale = useLocale();
  const [activeTab, setActiveTab] = useState('latest');
  const [displayItems, setDisplayItems] = useState<GameWinData[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [selectedWinData, setSelectedWinData] = useState<GameWinData | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const { theme } = useTheme();
  const { isLoggedIn } = useAuth();

  // 初始化数据和状态恢复
  useEffect(() => {
    // 检查是否需要恢复状态
    const shouldRestore = sessionStorage.getItem('shouldRestoreDashboardState');
    if (shouldRestore === 'true') {
      // 清除标记
      sessionStorage.removeItem('shouldRestoreDashboardState');
      
      // 恢复保存的状态
      const savedState = sessionStorage.getItem('gameDataDashboardState');
      if (savedState) {
        try {
          const state = JSON.parse(savedState);
          
          // 恢复状态
          setActiveTab(state.activeTab || 'latest');
          setViewMode(state.viewMode || 'list');
          setSelectedCategory(state.selectedCategory || 'all');
          
          // 延迟恢复滚动位置，确保组件已渲染
          setTimeout(() => {
            if (state.scrollPosition) {
              window.scrollTo({
                top: state.scrollPosition,
                behavior: 'smooth'
              });
            }
          }, 300);
          
          // 清除保存的状态
          sessionStorage.removeItem('gameDataDashboardState');
        } catch (error) {
          console.warn('Failed to restore dashboard state:', error);
        }
      }
    }
  }, []);

  // 使用 useMemo 来稳定依赖项
  const filteredData = useMemo(() => {
    let data: GameWinData[] = [];
    
    if (activeTab === 'latest') {
      // Latest数据 - 实时更新
      data = dataManager.getLatestData(selectedCategory);
    } else if (activeTab === 'bigwin') {
      // BigWin数据 - 5小时更新
      data = dataManager.getTop50Data('bigwin', selectedCategory);
    } else if (activeTab === 'multiplier') {
      // Multiplier数据 - 5小时更新
      data = dataManager.getTop50Data('multiplier', selectedCategory);
    }
    
    // 对数据进行排序
    if (activeTab === 'bigwin') {
      return data.sort((a, b) => b.profit - a.profit);
    } else if (activeTab === 'multiplier') {
      return data.sort((a, b) => (b.multiplier || 0) - (a.multiplier || 0));
    } else {
      return data.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    }
  }, [activeTab, selectedCategory]);

  const currentTab = useMemo(() => {
    return tabs.find(tab => tab.id === activeTab);
  }, [activeTab]);

  // 初始化显示数据
  useEffect(() => {
    let maxItems = MAX_ITEMS;
    if (activeTab === 'bigwin') {
      maxItems = BIGWIN_MAX_ITEMS;
    } else if (activeTab === 'multiplier') {
      maxItems = MULTIPLIER_MAX_ITEMS;
    }
    setDisplayItems(filteredData.slice(0, maxItems));
    setCurrentIndex(0);
  }, [activeTab, filteredData]);

  // 自动滚动更新
  useEffect(() => {
    if (!currentTab || filteredData.length === 0) return;

    const interval = setInterval(() => {
      setIsAnimating(true);
      
      setTimeout(() => {
        setCurrentIndex(prev => {
          const nextIndex = (prev + 1) % filteredData.length;
          
          let maxItems = MAX_ITEMS;
          if (activeTab === 'bigwin') {
            maxItems = BIGWIN_MAX_ITEMS;
          } else if (activeTab === 'multiplier') {
            maxItems = MULTIPLIER_MAX_ITEMS;
          }
          
          const newItems = [];
          for (let i = 0; i < maxItems; i++) {
            const itemIndex = (nextIndex + i) % filteredData.length;
            newItems.push(filteredData[itemIndex]);
          }
          setDisplayItems(newItems);
          
          return nextIndex;
        });
        
        setIsAnimating(false);
      }, 150);
    }, currentTab.updateInterval);

    return () => clearInterval(interval);
  }, [filteredData, currentTab]);

  const formatAmount = (amount: number) => {
    if (amount >= 1000000) {
      return `₱${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `₱${(amount / 1000).toFixed(1)}K`;
    }
    return `₱${amount.toLocaleString()}`;
  };

  const formatLatestAmount = (amount: number) => {
    if (amount >= 1000000) {
      return `₱${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `₱${(amount / 1000).toFixed(1)}K`;
    }
    return `₱${amount.toLocaleString()}`;
  };

  const getVipBadgeColor = (level: number) => {
    if (level >= 40) return 'bg-gradient-to-r from-purple-500 to-pink-500';
    if (level >= 30) return 'bg-gradient-to-r from-yellow-500 to-orange-500';
    if (level >= 20) return 'bg-gradient-to-r from-blue-500 to-purple-500';
    return 'bg-gradient-to-r from-green-500 to-teal-500';
  };

  const handleItemClick = (item: GameWinData) => {
    // 检查登录状态
    if (!isLoggedIn) {
      // 保存当前页面信息
      const currentUrl = window.location.href;
      sessionStorage.setItem('redirectAfterLogin', currentUrl);
      
      // 跳转到OTP登录页面
      router.push(`/${locale}/auth?mode=otp`);
      return;
    }
    
    // 已登录，在跳转到游戏页面之前保存当前页面信息
    const currentUrl = window.location.href;
    const currentScrollPosition = window.scrollY;
    
    // 保存返回URL和滚动位置到sessionStorage，供游戏页面使用
    sessionStorage.setItem('gamePageReturnUrl', currentUrl);
    sessionStorage.setItem('gamePageScrollPosition', currentScrollPosition.toString());
    
    // 跳转到游戏详情页面，传递游戏ID
    const gameUrl = item.gameId ? `/${locale}/game?gameId=${encodeURIComponent(item.gameId)}` : `/${locale}/game`;
    router.push(gameUrl);
  };

  const handleCloseDetailModal = () => {
    setShowDetailModal(false);
    setSelectedWinData(null);
  };

  const handleMoreClick = () => {
    console.log('🚨 DASHBOARD MORE BUTTON CLICKED!');
    
    // 保存当前页面信息到 sessionStorage（用于返回时恢复滚动位置）
    const currentUrl = window.location.href;
    const currentScrollPosition = window.scrollY;
    
    try {
      console.log('🔥 Dashboard More clicked!', { currentUrl, currentScrollPosition });
      
      // 保存首页信息，用于从leaderboard返回时恢复
      sessionStorage.setItem('homepageReturnUrl', currentUrl);
      sessionStorage.setItem('homepageScrollPosition', currentScrollPosition.toString());
      
      // 同时保存到gamePageReturnUrl，用于游戏页面返回
      sessionStorage.setItem('gamePageReturnUrl', currentUrl);
      sessionStorage.setItem('gamePageScrollPosition', currentScrollPosition.toString());
      
      // 立即验证保存是否成功
      const savedUrl = sessionStorage.getItem('homepageReturnUrl');
      const savedPos = sessionStorage.getItem('homepageScrollPosition');
      
      console.log('🔥 Dashboard SessionStorage saved:', { savedUrl, savedPos });
      
      if (savedUrl !== currentUrl || savedPos !== currentScrollPosition.toString()) {
        console.error('❌ Dashboard SessionStorage save failed');
        return;
      }
      
      console.log('✅ Dashboard SessionStorage save SUCCESS!');
      
    } catch (error) {
      console.error('❌ Dashboard SessionStorage error:', error);
      return;
    }
    
    // 保存当前页面状态和位置信息（原有逻辑）
    const currentState = {
      activeTab,
      viewMode,
      selectedCategory,
      scrollPosition: window.scrollY,
      timestamp: Date.now()
    };
    
    // 存储到sessionStorage
    sessionStorage.setItem('gameDataDashboardState', JSON.stringify(currentState));
    
    // 导航到榜单页面，传递来源信息和筛选条件
    const type = activeTab === 'bigwin' ? 'bigwin' : 'multiplier';
    const params = new URLSearchParams({
      type,
      from: 'dashboard',
      tab: activeTab,
      category: selectedCategory // 传递当前分类筛选条件
    });
    
    // 使用 setTimeout 确保 sessionStorage 写入完成
    setTimeout(() => {
      router.push(`/${locale}/leaderboard?${params.toString()}`);
    }, 50);
  };

  return (
    <div className="mb-6 px-4">
      {/* 主容器 */}
        <div className="rounded-xl overflow-hidden border-0">
        {/* 标签页 */}
        <div className="flex bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700">
          {tabs.map((tab, index) => {
            const isActive = activeTab === tab.id;
            const isFirst = index === 0;
            const isLast = index === tabs.length - 1;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                                className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-medium transition-all duration-300 relative overflow-hidden ${
                  isActive 
                    ? 'text-white' 
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                } ${isFirst ? 'rounded-tl-xl' : ''} ${isLast ? 'rounded-tr-xl' : ''}`}
              >
                {/* 活跃标签背景 */}
                {isActive && (
                  <div className={`absolute inset-0 ${tab.bgColor} transform transition-transform duration-300`} />
                )}
                
                {/* 内容层级 */}
                                <div className="relative z-10 flex items-center gap-1.5">
                  <tab.icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </div>
              </button>
            );
          })}
        </div>

                 {/* 控制栏 */}
         <div className="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-gray-800/30">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                showFilters
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'
              }`}
            >
              <Filter className="w-3 h-3" />
              Filters
            </button>
            

          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-gray-200 dark:bg-gray-600 rounded-full p-1">
              <button
                onClick={() => setViewMode('list')}
                className={`px-2 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                  viewMode === 'list'
                    ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm'
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                List
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-2 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm'
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                Grid
              </button>
            </div>
          </div>
        </div>

                                   {/* 分类过滤器 */}
          {showFilters && (
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800/30">
              {/* 单行布局：固定部分 + 可滑动部分 */}
              <div className="flex items-center gap-2">
                {/* 固定部分：Filter标签和All按钮 */}
                <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 flex-shrink-0">Filter:</span>
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 flex-shrink-0 ${
                    selectedCategory === 'all'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'
                  }`}
                >
                  All
                </button>
                
                {/* 分隔符 */}
                <div className="w-px h-4 bg-gray-300 dark:bg-gray-600 flex-shrink-0"></div>
                
                {/* 可滑动部分：游戏分类按钮 */}
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide flex-1">
                  {Object.entries(categoryConfig).map(([category, config]) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1 flex-shrink-0 ${
                        selectedCategory === category
                          ? `bg-gradient-to-r ${config.color} text-white`
                          : `${config.bgColor} text-gray-700 dark:text-gray-300 hover:opacity-80`
                      }`}
                    >
                      <span>{config.icon}</span>
                      <span>{config.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

                 {/* 列表内容 */}
                         <div className={`${
          viewMode === 'grid' ? 'overflow-hidden' : 'overflow-hidden'
        }`}>
          {viewMode === 'list' ? (
            // 列表视图
                                       <div className="grid grid-cols-9 gap-2 px-4 py-3 bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-800/50 dark:to-gray-800/30 sticky top-0 z-10">
                {/* 列表标题 */}
                <div className="col-span-4 text-xs font-semibold text-gray-700 dark:text-gray-300">Game</div>
                <div className="col-span-4 text-xs font-semibold text-gray-700 dark:text-gray-300">Player</div>
                <div className="col-span-1 text-xs font-semibold text-gray-700 dark:text-gray-300 text-right">Payout</div>
              </div>
          ) : null}
          
          {displayItems.map((item, index) => (
            <div 
              key={`${item.id}-${index}-${currentIndex}`}
                                                           className={`${
                viewMode === 'list' 
                  ? 'grid grid-cols-9 gap-2 px-4 py-2.5 border-0' 
                  : 'p-4 border-0'
                               } transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-700/50 cursor-pointer ${
                index % 2 === 1 ? 'bg-gray-100 dark:bg-gray-800/50 rounded-md' : ''
              } ${
                 isAnimating && index === 0 ? 'opacity-50 scale-95' : 'opacity-100 scale-100'
               } ${
                 hoveredItem === item.id ? 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20' : ''
                               } ${
                item.isNew ? 'border-l-4 border-l-green-500' : ''
              }`}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => handleItemClick(item)}
            >
              {viewMode === 'list' ? (
                // 列表视图内容
                                 <>
                                       {/* 游戏信息 */}
                    <div className="col-span-4 flex items-center gap-2">
                                         <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm">
                      <img 
                        src={item.gameCover} 
                        alt={item.gameName}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = '/images/game-placeholder.jpg';
                        }}
                      />
                    </div>
                                         <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-gray-900 dark:text-white truncate leading-tight">
                        {item.gameName}
                      </div>
                      <div className="text-[10px] text-gray-400 dark:text-gray-500 leading-tight font-medium">
                        {item.timestamp}
                      </div>
                    </div>
                 </div>

                                     {/* 玩家信息 */}
                   <div className="col-span-4 flex items-center gap-2">
                     <div className="relative">
                       <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0 ring-1 ring-gray-200 dark:ring-gray-600">
                         <img 
                           src={item.playerAvatar} 
                           alt={item.player}
                           className="w-full h-full object-cover"
                           onError={(e) => {
                             e.currentTarget.src = '/images/vip/persona/8fcfd0d02a3d367898f49563faa1e532.avif';
                           }}
                         />
                       </div>
                       
                       {/* VIP等级 */}
                       {item.vipLevel && (
                         <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 ${getVipBadgeColor(item.vipLevel)} rounded-full flex items-center justify-center text-[6px] font-bold text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm`}>
                           {item.vipLevel}
                         </div>
                       )}
                     </div>
                     
                     {/* 玩家昵称和连胜 */}
                     <div className="flex flex-col min-w-0">
                       <div className="text-xs text-gray-600 dark:text-gray-400 truncate">
                         {generateMaskedNickname()}
                       </div>
                       {item.winStreak && item.winStreak > 1 && (
                         <div className="flex items-center gap-1 text-[9px] text-orange-500">
                           <Flame className="w-2 h-2" />
                           <span>{item.winStreak}</span>
                         </div>
                       )}
                     </div>
                   </div>

                   

                                     {/* 盈利信息 */}
                   <div className="col-span-1 flex flex-col items-end justify-center">
                     {/* 盈利金额 */}
                     <div className={`text-right ${
                       activeTab === 'bigwin' ? 'text-yellow-600 dark:text-yellow-400' :
                       activeTab === 'multiplier' ? 'text-green-600 dark:text-green-400' :
                       'text-purple-600 dark:text-purple-400'
                     }`}>
                       <div className="text-xs font-bold">
                         {activeTab === 'latest' ? formatLatestAmount(item.profit) : formatAmount(item.profit)}
                       </div>
                                               {/* 盈利倍数 - 仅High Multiplier显示 */}
                        {activeTab === 'multiplier' && item.betAmount && (
                          <div className="text-[9px] text-gray-500 dark:text-gray-400">
                            {Math.round(item.profit / item.betAmount)}x
                          </div>
                        )}
                     </div>
                   </div>
                </>
              ) : (
                // 网格视图内容 - 优化版本
                <div className="flex items-center gap-4">
                  {/* 游戏封面 - 简化版本，移除额外元素 */}
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
                    <img 
                      src={item.gameCover} 
                      alt={item.gameName}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = '/images/game-placeholder.jpg';
                      }}
                    />
                  </div>
                  
                  {/* 游戏和玩家信息 */}
                  <div className="flex-1 min-w-0">
                    {/* 游戏名称 */}
                    <div className="flex items-center gap-2 mb-1">
                      <div className="text-xs font-semibold text-gray-900 dark:text-white truncate">
                        {item.gameName}
                      </div>
                    </div>
                    
                    {/* 时间戳 */}
                    <div className="text-[10px] text-gray-400 dark:text-gray-500 mb-2 font-medium">
                      {item.timestamp}
                    </div>
                    
                    {/* 玩家信息 */}
                    <div className="flex items-center gap-2">
                      {/* 头像 + VIP等级 - 采用List模式的吸附风格 */}
                      <div className="relative">
                        <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 ring-1 ring-gray-200 dark:ring-gray-600">
                          <img 
                            src={item.playerAvatar} 
                            alt={item.player}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.src = '/images/vip/persona/8fcfd0d02a3d367898f49563faa1e532.avif';
                            }}
                          />
                        </div>
                        
                        {/* VIP等级 - 吸附在头像右下角 */}
                        {item.vipLevel && (
                          <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 ${getVipBadgeColor(item.vipLevel)} rounded-full flex items-center justify-center text-[5px] font-bold text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm`}>
                            {item.vipLevel}
                          </div>
                        )}
                      </div>
                      
                      {/* 玩家昵称 */}
                      <span className="text-xs text-gray-600 dark:text-gray-400 truncate">
                        {generateMaskedNickname()}
                      </span>
                      
                      {/* 连胜信息 */}
                      {item.winStreak && item.winStreak > 1 && (
                        <div className="flex items-center gap-1 text-[8px] text-orange-500">
                          <Flame className="w-1.5 h-2.5" />
                          <span>{item.winStreak}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* 盈利信息 */}
                  <div className="text-right flex-shrink-0">
                    <div className={`text-sm font-bold ${
                      activeTab === 'bigwin' ? 'text-yellow-600 dark:text-yellow-400' :
                      activeTab === 'multiplier' ? 'text-green-600 dark:text-green-400' :
                      'text-purple-600 dark:text-purple-400'
                    }`}>
                      {activeTab === 'latest' ? formatLatestAmount(item.profit) : formatAmount(item.profit)}
                    </div>
                    {activeTab === 'multiplier' && item.multiplier && (
                      <div className="text-[10px] text-green-600 dark:text-green-400 font-medium">
                        {item.multiplier}x
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
                     ))}
          </div>
         
                                       {/* More 按钮 - 仅Big Win和High Multiplier显示 */}
           {(activeTab === 'bigwin' || activeTab === 'multiplier') && (
             <div 
               className="px-4 py-2.5 bg-gray-100 dark:bg-gray-800/50 border-0 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700/50 transition-all duration-300 rounded-md"
               onClick={handleMoreClick}
             >
                               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button className="flex items-center justify-center w-8 h-8 rounded-md transition-all duration-200 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transform hover:scale-105">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      More {activeTab === 'bigwin' ? 'Big Win' : 'High Multiplier'}
                    </span>
                  </div>
                  <span className="text-lg text-gray-400 dark:text-gray-500 transition-all duration-200 hover:text-gray-600 dark:hover:text-gray-400">
                    →
                  </span>
                </div>
             </div>
           )}
       </div>

      {/* 游戏盈利详情模态框 */}
      <GameWinDetailModal
        isOpen={showDetailModal}
        onClose={handleCloseDetailModal}
        data={selectedWinData}
      />
    </div>
  );
} 