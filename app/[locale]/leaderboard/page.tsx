'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLocale } from 'next-intl';
import { ArrowLeft, Trophy, Medal, Award, Crown, Star, Zap, TrendingUp, Clock, Users, Filter, Search, Calendar, ChevronDown } from 'lucide-react';
import { useTheme } from '@/theme/ThemeProvider';
import { useAuth } from '@/hooks/useAuth';
import Header from '@/components/layout/Header';
import FilterBottomSheet from '@/components/games/FilterBottomSheet';
import { getGamesByCategory, getAvailableProviders } from '@/utils/gameData';
import { Game } from '@/types/index';
import { NavigationStackManager } from '@/utils/navigationStack';

interface LeaderboardData {
  id: string;
  rank: number;
  gameId: string;
  gameName: string;
  gameCover: string;
  providerName: string;
  providerLogo?: string;
  player: string;
  playerAvatar: string;
  profit: number;
  multiplier?: number;
  betAmount: number;
  vipLevel: number;
  timestamp: string;
  timestampMs: number; // 添加毫秒时间戳用于过滤
  type: 'bigwin' | 'multiplier';
  category: string;
  winStreak?: number;
}

// VIP等级图标配置
const vipLevelIcons = {
  1: '/images/vip/bronze.png',
  2: '/images/vip/bronze.png',
  3: '/images/vip/silver.png',
  4: '/images/vip/silver.png',
  5: '/images/vip/gold.png',
  6: '/images/vip/gold.png',
  7: '/images/vip/platinum.png',
  8: '/images/vip/platinum.png',
  9: '/images/vip/diamond.png',
  10: '/images/vip/royal.png',
};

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
];

// 生成脱敏昵称
const generateMaskedNickname = () => {
  const letters = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const randomLetter = letters[Math.floor(Math.random() * letters.length)];
  const randomNumbers = numbers[Math.floor(Math.random() * numbers.length)] + numbers[Math.floor(Math.random() * numbers.length)];
  return `@${randomLetter}***${randomNumbers}`;
};

// 货币格式化
const formatAmount = (amount: number) => {
  if (amount >= 1000000) {
    return `₱${(amount / 1000000).toFixed(1)}M`;
  } else if (amount >= 1000) {
    return `₱${(amount / 1000).toFixed(1)}K`;
  }
  return `₱${amount.toLocaleString()}`;
};

// 获取VIP图标
const getVipIcon = (level: number) => {
  return vipLevelIcons[Math.min(level, 10) as keyof typeof vipLevelIcons] || '/images/vip/bronze.png';
};

// 获取排名图标
const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Crown className="w-6 h-6 text-yellow-500" />;
    case 2:
      return <Medal className="w-6 h-6 text-gray-400" />;
    case 3:
      return <Award className="w-6 h-6 text-amber-600" />;
    default:
      return <span className="text-lg font-bold text-gray-600 dark:text-gray-400">#{rank}</span>;
  }
};

// 生成模拟榜单数据（集成真实游戏数据）
const generateLeaderboardData = (type: 'bigwin' | 'multiplier', category: string = 'all'): LeaderboardData[] => {
  const data: LeaderboardData[] = [];
  
  // 根据分类获取游戏数据
  let allGames: any[] = [];
  if (category === 'all') {
    const slotsGames = getGamesByCategory('slots');
    const casinoGames = getGamesByCategory('casino');
    allGames = [...slotsGames, ...casinoGames];
  } else {
    allGames = getGamesByCategory(category);
  }
  
  // 如果没有游戏数据，使用默认数据
  const games = allGames.length > 0 ? allGames : [{
    id: 'default-game',
    name: 'Default Game',
    cover: '/images/game-placeholder.jpg',
    providerLogo: '/providers/default.svg',
    providerName: 'Default Provider',
    category: 'slots'
  }];
  
  // 确保始终生成TOP 50数据
  for (let i = 0; i < 50; i++) {
    const rank = i + 1;
    let profit, multiplier, betAmount;
    
    // 选择随机游戏
    const gameIndex = Math.floor(Math.random() * games.length);
    const selectedGame = games[gameIndex];
    
    if (type === 'bigwin') {
      // Big Win: 大金额盈利 - 确保数据分布合理
      if (rank <= 3) {
        profit = Math.floor(Math.random() * 10000000) + 5000000; // ₱5M-15M
        betAmount = Math.floor(Math.random() * 10000) + 1000;
      } else if (rank <= 10) {
        profit = Math.floor(Math.random() * 5000000) + 1000000; // ₱1M-6M
        betAmount = Math.floor(Math.random() * 5000) + 500;
      } else if (rank <= 25) {
        profit = Math.floor(Math.random() * 1000000) + 500000; // ₱500K-1.5M
        betAmount = Math.floor(Math.random() * 2000) + 200;
      } else {
        profit = Math.floor(Math.random() * 500000) + 100000; // ₱100K-600K
        betAmount = Math.floor(Math.random() * 1000) + 100;
      }
      multiplier = Math.round(profit / betAmount);
    } else {
      // High Multiplier: 高倍数 - 确保数据分布合理
      if (rank <= 3) {
        multiplier = Math.floor(Math.random() * 20000) + 10000; // 10000x-30000x
        betAmount = Math.floor(Math.random() * 50) + 10;
      } else if (rank <= 10) {
        multiplier = Math.floor(Math.random() * 8000) + 2000; // 2000x-10000x
        betAmount = Math.floor(Math.random() * 100) + 20;
      } else if (rank <= 25) {
        multiplier = Math.floor(Math.random() * 1500) + 500; // 500x-2000x
        betAmount = Math.floor(Math.random() * 200) + 50;
      } else {
        multiplier = Math.floor(Math.random() * 800) + 200; // 200x-1000x
        betAmount = Math.floor(Math.random() * 300) + 100;
      }
      profit = betAmount * multiplier;
    }
    
    // 生成更真实的时间分布 - 过去30天内的随机时间
    const now = Date.now();
    const timeRange = Math.random() * 30 * 24 * 60 * 60 * 1000;
    const randomDate = new Date(now - timeRange);
    
    data.push({
      id: `${type}-${rank}`,
      rank,
      gameId: selectedGame.id,
      gameName: selectedGame.name,
      gameCover: selectedGame.cover,
      providerName: selectedGame.providerName,
      providerLogo: selectedGame.providerLogo,
      player: generateMaskedNickname(),
      playerAvatar: playerAvatars[rank % playerAvatars.length],
      profit,
      multiplier: type === 'multiplier' ? multiplier : undefined,
      betAmount,
      vipLevel: Math.floor(Math.random() * 10) + 1,
      timestamp: randomDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }),
      timestampMs: randomDate.getTime(),
      type,
      category: selectedGame.category,
      winStreak: Math.floor(Math.random() * 10) + 1
    });
  }
  
  return data;
};

export default function LeaderboardPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const locale = useLocale();
  const { theme } = useTheme();
  const { isLoggedIn, isLoading: isVipLoading } = useAuth();
  

  
  // 定期更新调试信息显示 - 已注释，需要时可取消注释
  // useEffect(() => {
  //   const debugInterval = setInterval(() => {
  //     setDebugUpdateTrigger(prev => prev + 1);
  //   }, 500);
  //   
  //   return () => {
  //     clearInterval(debugInterval);
  //   };
  // }, []);

  const type = (searchParams.get('type') as 'bigwin' | 'multiplier') || 'bigwin';
  const from = searchParams.get('from');
  const tab = searchParams.get('tab');
  const category = searchParams.get('category');
  const timeRange = searchParams.get('timeRange');
  
  // 添加调试信息
  console.log('🎯 Leaderboard Page Debug:', {
    type,
    from,
    tab,
    category,
    timeRange,
    isLoggedIn,
    isVipLoading,
    currentUrl: window.location.href,
    timestamp: new Date().toISOString()
  });
  
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<LeaderboardData[]>([]);
  const [timeFilter, setTimeFilter] = useState(timeRange || 'all'); // 从URL参数或默认All Time
  const [categoryFilter, setCategoryFilter] = useState(category || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showTimeFilter, setShowTimeFilter] = useState(false);
  const [showCategoryFilter, setShowCategoryFilter] = useState(false);
  const [currentScrollPosition, setCurrentScrollPosition] = useState(0);
  const [debugUpdateTrigger, setDebugUpdateTrigger] = useState(0);

  // Leaderboard 页面滚动位置跟踪 - 实时记录版本
  useEffect(() => {
    console.log('🎯 Leaderboard: Setting up real-time scroll tracking');
    
    // 记录初始滚动位置
    console.log('🎯 Leaderboard: Initial scroll position', {
      windowScrollY: window.scrollY,
      documentScrollTop: document.documentElement.scrollTop,
      timestamp: new Date().toISOString()
    });
    
    let lastScrollY = window.scrollY;
    let scrollEventCount = 0;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollContainer = document.getElementById('leaderboard-scroll-container');
      const containerScrollTop = scrollContainer ? scrollContainer.scrollTop : 0;
      scrollEventCount++;
      
      // 使用容器的滚动位置，如果容器存在的话
      const effectiveScrollPosition = scrollContainer ? containerScrollTop : currentScrollY;
      
      // 更新状态中的滚动位置
      setCurrentScrollPosition(effectiveScrollPosition);
      
      // 强制更新调试信息
      setDebugUpdateTrigger(prev => prev + 1);
      
      // 实时保存滚动位置到sessionStorage
      if (window.location.pathname.includes('/leaderboard')) {
        sessionStorage.setItem('gamePageScrollPosition', effectiveScrollPosition.toString());
        sessionStorage.setItem('gamePageReturnUrl', window.location.href);
      }
      
      lastScrollY = currentScrollY;
    };
    
    // 添加滚动监听器到window
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // 也添加到document
    document.addEventListener('scroll', handleScroll, { passive: true });
    
    // 也添加到document.documentElement
    document.documentElement.addEventListener('scroll', handleScroll, { passive: true });
    
    // 监听leaderboard滚动容器
    const scrollContainer = document.getElementById('leaderboard-scroll-container');
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    } else {
      // 如果容器还没加载，延迟重试
      setTimeout(() => {
        const retryContainer = document.getElementById('leaderboard-scroll-container');
        if (retryContainer) {
          retryContainer.addEventListener('scroll', handleScroll, { passive: true });
        }
      }, 1000);
    }
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('scroll', handleScroll);
      document.documentElement.removeEventListener('scroll', handleScroll);
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);
  


  // Leaderboard 页面滚动位置恢复逻辑 - 修复版本
  useEffect(() => {
    // 移除 isLoading 检查，让滚动恢复在页面加载时立即执行
    // if (isLoading) return;
    
    const savedScrollPosition = sessionStorage.getItem('gamePageScrollPosition');
    const returnUrl = sessionStorage.getItem('gamePageReturnUrl');
    const shouldRestoreScroll = sessionStorage.getItem('shouldRestoreScrollPosition');
    const currentUrl = window.location.href;
    
    // 检查当前页面是否是返回的目标页面（从游戏页面返回到leaderboard）
    const isReturnTarget = NavigationStackManager.isReturnTarget(currentUrl);
    
    // 如果是从游戏页面返回到leaderboard，恢复滚动位置
    // 只有在明确是从游戏页面返回时才恢复滚动位置
    const isFromGamePage = shouldRestoreScroll === 'true' || isReturnTarget;
    
    // 额外检查：确保不是从首页直接进入leaderboard
    const from = searchParams.get('from');
    const isFromHomepage = from === 'dashboard';
    
    // 如果是从首页进入且不是从游戏页面返回，不执行任何滚动恢复
    if (isFromHomepage && !isFromGamePage) {
      return;
    }
    
    if (savedScrollPosition && isFromGamePage) {
      const scrollPosition = parseInt(savedScrollPosition, 10);
      
      // console.log('🎯 Leaderboard: Restoring scroll position', {
      //   scrollPosition,
      //   isReturnTarget,
      //   returnUrl,
      //   shouldRestoreScroll,
      //   currentUrl
      // });
      
      // 清除恢复标记
      sessionStorage.removeItem('shouldRestoreScrollPosition');
      
      // 如果保存的滚动位置是0，检查是否有其他leaderboard滚动位置信息
      if (scrollPosition === 0) {
        // 只有在明确是从游戏页面返回时才检查备选滚动位置
        // 避免从首页进入时错误地应用首页滚动位置
        if (isFromGamePage) {
          // 检查是否有其他leaderboard滚动位置信息
          // 注意：这里不应该使用首页的滚动位置，因为首页和leaderboard是不同的页面
          // 如果leaderboard滚动位置为0，说明用户没有在leaderboard页面滚动过
          // 这种情况下应该保持在顶部，而不是使用首页的滚动位置
          
          // 不执行任何滚动恢复，保持在顶部
          return;
        }
      }
      
      // 使用 requestAnimationFrame 确保DOM已更新
      requestAnimationFrame(() => {
        // 找到滚动容器
        const scrollContainer = document.getElementById('leaderboard-scroll-container');
        
        if (scrollContainer) {
          // 使用容器的滚动位置
          scrollContainer.scrollTop = scrollPosition;
          
          // console.log('🎯 Leaderboard: Container scroll restored', {
          //   targetPosition: scrollPosition,
          //   actualPosition: scrollContainer.scrollTop
          // });
        } else {
          // 如果容器不存在，使用window滚动
          const originalScrollBehavior = document.documentElement.style.scrollBehavior;
          document.documentElement.style.scrollBehavior = 'auto';
          
          window.scrollTo(0, scrollPosition);
          
          // 确保滚动位置正确的函数
          const ensureScrollPosition = () => {
            const currentScroll = window.scrollY;
            if (Math.abs(currentScroll - scrollPosition) > 10) {
              window.scrollTo(0, scrollPosition);
            }
          };
          
          // 多次检查确保滚动位置正确
          setTimeout(ensureScrollPosition, 16);
          setTimeout(ensureScrollPosition, 50);
          setTimeout(ensureScrollPosition, 100);
          setTimeout(ensureScrollPosition, 200);
          
          // 恢复原始滚动行为
          setTimeout(() => {
            document.documentElement.style.scrollBehavior = originalScrollBehavior;
          }, 250);
        }
      });
    }
  }, [isLoading]);
  
  // 移除自动登录检查，改为在用户交互时检查

  // 检查登录状态并跳转到游戏页面的函数
  const checkLoginAndRedirect = (gameId?: string) => {
    console.log('🎮 Leaderboard -> Game: Starting redirect process');
    
    if (!isLoggedIn) {
      console.log('🎮 Leaderboard -> Game: User not logged in, redirecting to auth');
      // 保存当前页面信息，包括所有URL参数
      const currentUrl = window.location.href;
      sessionStorage.setItem('redirectAfterLogin', currentUrl);
      
      // 跳转到OTP登录页面
      router.push(`/${locale}/auth?mode=otp`);
      return false;
    }
    
    // 已登录用户，跳转到游戏详情页面
    console.log('🎮 Leaderboard -> Game: User logged in, redirecting to game detail page');
    
    // 保存当前leaderboard页面信息到sessionStorage
    const currentUrl = window.location.href;
    
    // 使用已经在onClick事件中保存的滚动位置
    const savedScrollPosition = sessionStorage.getItem('gamePageScrollPosition');
    const currentScrollPosition = savedScrollPosition ? parseInt(savedScrollPosition) : window.scrollY;
    
    // 使用导航栈管理器处理多层导航
    const existingTarget = NavigationStackManager.getGameReturnTarget();
    
    // 如果已经有返回信息（来自首页），保存到导航栈
    if (existingTarget.url && existingTarget.url !== currentUrl) {
      NavigationStackManager.saveCurrentPage('homepage', existingTarget.url, parseInt(existingTarget.scrollPosition || '0'));
    }
    
    // 保存当前leaderboard页面到导航栈
    NavigationStackManager.saveCurrentPage('leaderboard', currentUrl, currentScrollPosition);
    
    // 设置当前页面为游戏的直接返回目标
    NavigationStackManager.setGameReturnTarget(currentUrl, currentScrollPosition.toString());
    
    // 跳转到游戏详情页面（而不是直接进入游戏）
    const gameUrl = gameId ? `/game?gameId=${encodeURIComponent(gameId)}` : '/game';
    router.push(gameUrl);
    return true;
  };

  // 游戏跳转提示状态
  const [showGameRedirect, setShowGameRedirect] = useState(false);

  // 智能返回处理 - 修复版本
  const handleBackClick = () => {
    const from = searchParams.get('from');
    const tab = searchParams.get('tab');
    
    // 优先检查是否有保存的首页返回信息
    const homepageReturnUrl = sessionStorage.getItem('homepageReturnUrl');
    const homepageScrollPosition = sessionStorage.getItem('homepageScrollPosition');
    
    if (homepageReturnUrl && homepageScrollPosition) {
      // 设置返回标记，让首页知道需要恢复状态
      sessionStorage.setItem('shouldRestoreDashboardState', 'true');
      sessionStorage.setItem('gamePageReturnUrl', homepageReturnUrl);
      sessionStorage.setItem('gamePageScrollPosition', homepageScrollPosition);
      
      // 导航回首页
      router.push(`/${locale}/`);
      return;
    }
    
    // 尝试使用导航栈处理返回
    const homepageReturn = NavigationStackManager.handleLeaderboardReturn();
    if (homepageReturn) {
      router.push(homepageReturn.url.replace(window.location.origin, ''));
      return;
    }
    
    // 检查是否有保存的返回URL（优先使用sessionStorage中的信息）
    const savedReturnUrl = sessionStorage.getItem('gamePageReturnUrl');
    const savedScrollPosition = sessionStorage.getItem('gamePageScrollPosition');
    
    if (savedReturnUrl && savedScrollPosition) {
      // 如果有保存的返回信息，直接使用
      console.log('🔙 Using saved return info, navigating to:', savedReturnUrl);
      
      // 使用 router.push 而不是 window.location.href，这样可以保持 sessionStorage
      router.push(savedReturnUrl.replace(window.location.origin, ''));
      return;
    }
    
    console.log('🔙 No saved return info, using fallback logic');
    
    // 如果是从dashboard页面来的，恢复状态并返回
    if (from === 'dashboard') {
      console.log('🔙 From dashboard, setting restore markers');
      // 设置返回标记，让首页知道需要恢复状态
      sessionStorage.setItem('shouldRestoreDashboardState', 'true');
      
      // 导航回首页
      router.push(`/${locale}/`);
    } else {
      console.log('🔙 Not from dashboard, checking referrer');
      // 检查是否有referrer信息
      const referrer = document.referrer;
      const currentOrigin = window.location.origin;
      
      console.log('🔙 Referrer check:', { referrer, currentOrigin });
      
      // 如果referrer是同源的，使用history.back()保持状态
      if (referrer && referrer.startsWith(currentOrigin)) {
        console.log('🔙 Using history.back()');
        router.back();
      } else {
        console.log('🔙 Navigating to home');
        // 否则导航到首页
        router.push(`/${locale}/`);
      }
    }
  };
  
  useEffect(() => {
    setIsLoading(true);
    
    // 使用 requestAnimationFrame 优化渲染性能
    const loadData = () => {
      const newData = generateLeaderboardData(type, categoryFilter);
      setData(newData);

      setIsLoading(false);
    };
    
    // 模拟网络延迟，但使用更短的延迟提升用户体验
    const timer = setTimeout(loadData, 500);
    
    return () => clearTimeout(timer);
  }, [type, categoryFilter]); // 移除 timeFilter 依赖，避免循环更新

  // 时间范围选项
  const timeRangeOptions = [
    { value: 'all', label: 'All Time', icon: '⏰', description: 'All historical data' },
    { value: '30d', label: 'Last 30 Days', icon: '📅', description: 'Past 30 days' },
    { value: '7d', label: 'Last 7 Days', icon: '📅', description: 'Past 7 days' },
    { value: '24h', label: 'Last 24 Hours', icon: '🕐', description: 'Past 24 hours' }
  ];

  // 游戏分类选项
  const categoryOptions = [
    { value: 'all', label: 'All Games', icon: '🎮', description: 'All game categories' },
    { value: 'slots', label: 'Slots', icon: '🎰', description: 'Slot machine games' },
    { value: 'casino', label: 'Casino', icon: '🎲', description: 'Casino table games' },
    { value: 'live', label: 'Live', icon: '🎥', description: 'Live dealer games' },
    { value: 'sports', label: 'Sports', icon: '⚽', description: 'Sports betting' },
    { value: 'fishing', label: 'Fishing', icon: '🎣', description: 'Fishing games' },
    { value: 'bingo', label: 'Bingo', icon: '🎯', description: 'Bingo games' },
    { value: 'poker', label: 'Poker', icon: '♠️', description: 'Poker games' },
    { value: 'arcade', label: 'Arcade', icon: '🎮', description: 'Arcade games' }
  ];

  // 获取当前选中的时间范围标签
  const getTimeRangeLabel = () => {
    const option = timeRangeOptions.find(opt => opt.value === timeFilter);
    return option?.label || 'All Time';
  };

  // 获取当前选中的分类标签
  const getCategoryLabel = () => {
    const option = categoryOptions.find(opt => opt.value === categoryFilter);
    return option?.label || 'All Games';
  };
  
  // 根据时间范围过滤数据
  const filteredData = useMemo(() => {
    if (timeFilter === 'all') {
      return data;
    }
    
    const now = Date.now();
    const timeMap = {
      '24h': now - 24 * 60 * 60 * 1000,
      '7d': now - 7 * 24 * 60 * 60 * 1000,
      '30d': now - 30 * 24 * 60 * 60 * 1000
    };
    
    const cutoffTime = timeMap[timeFilter as keyof typeof timeMap];
    if (cutoffTime) {
      const filtered = data.filter(item => item.timestampMs >= cutoffTime);
      console.log(`Time filter: ${timeFilter}, Original data: ${data.length}, Filtered data: ${filtered.length}`);
      
      // 确保过滤后仍有足够的数据，如果过滤后数据太少，返回原始数据
      if (filtered.length < 10) {
        console.log(`Filtered data too small (${filtered.length}), returning original data`);
        return data;
      }
      
      return filtered;
    }
    
    return data;
  }, [data, timeFilter]);

  const topThree = useMemo(() => filteredData.slice(0, 3), [filteredData]);
  const restOfList = useMemo(() => filteredData.slice(3), [filteredData]);
  
  const title = type === 'bigwin' ? 'Big Win Champions' : 'Multiplier Masters';
  const subtitle = type === 'bigwin' ? 'Hall of Fame - Biggest Winners' : 'Hall of Fame - Highest Multipliers';
  
  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 z-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-20 w-20 border-4 border-transparent border-t-yellow-400 border-r-yellow-400 mx-auto mb-6"></div>
            <div className="absolute inset-0 rounded-full h-20 w-20 border-4 border-transparent border-b-purple-400 border-l-purple-400 animate-spin mx-auto" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
          </div>
          <div className="space-y-3">
            <p className="text-white text-xl font-semibold">Loading Champions...</p>
            <p className="text-purple-300 text-sm">Preparing the hall of fame</p>
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
                  </div>
      </div>

      {/* 时间范围选择器底部弹窗 */}
      <FilterBottomSheet
        isOpen={showTimeFilter}
        onClose={() => setShowTimeFilter(false)}
        title="Select Time Range"
        options={timeRangeOptions}
        selectedValue={timeFilter}
        onSelect={setTimeFilter}
        type="time"
      />

      {/* 游戏分类选择器底部弹窗 */}
      <FilterBottomSheet
        isOpen={showCategoryFilter}
        onClose={() => setShowCategoryFilter(false)}
        title="Select Game Category"
        options={categoryOptions}
        selectedValue={categoryFilter}
        onSelect={setCategoryFilter}
        type="category"
      />

      {/* 游戏跳转提示 */}
      {showGameRedirect && (
        <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-4 py-2 rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] animate-fade-in">
          <div className="flex items-center gap-2">
            <span className="text-sm">🎮 游戏已在新窗口打开</span>
            <button 
              onClick={() => setShowGameRedirect(false)}
              className="text-white/80 hover:text-white"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
  
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 z-50 overflow-hidden">
      {/* 调试信息显示 - 已注释，需要时可取消注释 */}
      {/* <div className="fixed top-0 left-0 z-70 bg-black/80 text-white p-2 text-xs font-mono">
        <div>Leaderboard Debug</div>
        <div>State Scroll: {currentScrollPosition}px</div>
        <div>Window Scroll: {window.scrollY}px</div>
        <div>Doc Scroll: {document.documentElement.scrollTop}px</div>
        <div>Container Scroll: {document.getElementById('leaderboard-scroll-container')?.scrollTop || 0}px</div>
        <div>Saved: {sessionStorage.getItem('gamePageScrollPosition') || 'none'}</div>
        <div>URL: {window.location.pathname}</div>
        <div>Update: {debugUpdateTrigger}</div>
        <button 
          onClick={() => {
            const scrollContainer = document.getElementById('leaderboard-scroll-container');
            const effectiveScroll = scrollContainer ? scrollContainer.scrollTop : window.scrollY;
            setCurrentScrollPosition(effectiveScroll);
            setDebugUpdateTrigger(prev => prev + 1);
            console.log('🎯 Manual scroll update triggered', { effectiveScroll });
          }}
          className="mt-2 px-2 py-1 bg-blue-500 text-white text-xs rounded"
        >
          Force Update
        </button>
        <button 
          onClick={() => {
            const scrollContainer = document.getElementById('leaderboard-scroll-container');
            const effectiveScroll = scrollContainer ? scrollContainer.scrollTop : window.scrollY;
            sessionStorage.setItem('gamePageScrollPosition', effectiveScroll.toString());
            sessionStorage.setItem('gamePageReturnUrl', window.location.href);
            console.log('🎯 Manual save triggered', { 
              effectiveScroll, 
              saved: sessionStorage.getItem('gamePageScrollPosition'),
              url: sessionStorage.getItem('gamePageReturnUrl')
            });
          }}
          className="mt-1 px-2 py-1 bg-green-500 text-white text-xs rounded"
        >
          Save Position
        </button>
      </div> */}
      
      {/* Enhanced Header for Leaderboard */}
      <div className="absolute top-0 left-0 right-0 z-60">
        {/* Main Header Bar */}
        <div className="bg-gradient-to-r from-black/30 via-black/20 to-black/30 backdrop-blur-md border-b border-white/10">
          <div className="flex items-center justify-between px-4 py-4">
            <button
              onClick={handleBackClick}
              className="group flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm rounded-xl text-white hover:from-white/20 hover:to-white/10 transition-all duration-300 border border-white/10 hover:border-white/20"
            >
              <ArrowLeft className="w-4 h-4 group-hover:translate-x-[-2px] transition-transform duration-300" />
              <span className="text-sm font-medium">Back</span>
            </button>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <div className="text-center">
                <span className="text-white font-bold text-xl bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">KING.VIP</span>
                <p className="text-xs text-white/60 font-medium">Leaderboard</p>
              </div>
            </div>
            
            <div className="w-20"></div> {/* Spacer for centering */}
          </div>
        </div>
        
        {/* Gradient Transition */}
        <div className="h-6 bg-gradient-to-b from-black/10 via-transparent to-transparent"></div>
      </div>
      
      <div className="h-full overflow-y-auto pt-20" id="leaderboard-scroll-container">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-yellow-400/20 via-transparent to-purple-600/20"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        
        {/* Header Section */}
        <div className="relative z-10 pt-4 pb-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Filter Controls - Mobile Optimized */}
            <div className="flex items-center justify-between mb-6">
              {/* 游戏分类选择器 */}
              <button
                onClick={() => setShowCategoryFilter(true)}
                className="group flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-white/15 to-white/5 backdrop-blur-md border border-white/25 hover:from-white/25 hover:to-white/15 hover:border-white/40 transition-all duration-300 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl hover:scale-105"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                  <span className="text-white text-sm">🎮</span>
                </div>
                <div className="text-left">
                  <span className="text-sm font-semibold text-white block">
                    {getCategoryLabel()}
                  </span>
                  <span className="text-xs text-white/60 block">Game Category</span>
                </div>
                <ChevronDown className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
              </button>

              {/* 时间范围选择器 */}
              <button
                onClick={() => setShowTimeFilter(true)}
                className="group flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-white/15 to-white/5 backdrop-blur-md border border-white/25 hover:from-white/25 hover:to-white/15 hover:border-white/40 transition-all duration-300 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl hover:scale-105"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
                  <span className="text-white text-sm">⏰</span>
                </div>
                <div className="text-left">
                  <span className="text-sm font-semibold text-white block">
                    {getTimeRangeLabel()}
                  </span>
                  <span className="text-xs text-white/60 block">Time Range</span>
                </div>
                <ChevronDown className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
              </button>
            </div>
            
            {/* Title Section */}
            <div className="text-center mb-8 px-2">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mb-4">
                <div className="p-2 sm:p-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full">
                  <Trophy className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent text-center">
                  {title}
                </h1>
                <div className="p-2 sm:p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full">
                  {type === 'bigwin' ? <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-white" /> : <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-white" />}
                </div>
              </div>
              <p className="text-lg sm:text-xl text-purple-200 font-medium mb-3">{subtitle}</p>
              <div className="flex items-center justify-center gap-4 sm:gap-6 text-white/60 text-sm">
                <div className="flex items-center gap-1 sm:gap-2">
                  <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>{filteredData.length} Champions</span>
                </div>
                <div className="w-1 h-2.5 bg-white/40 rounded-full"></div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>{getTimeRangeLabel()}</span>
                </div>
                {categoryFilter !== 'all' && (
                  <>
                    <div className="w-1 h-2.5 bg-white/40 rounded-full"></div>
                    <div className="flex items-center gap-1 sm:gap-2">
                      <span className="text-lg">{categoryOptions.find(opt => opt.value === categoryFilter)?.icon}</span>
                      <span>{getCategoryLabel()}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      
        {/* Podium Section */}
        <div className="relative z-10 pb-8 sm:pb-16">
          <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
            {/* Podium Title */}
            <div className="text-center mb-6 sm:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">🏆 Champions Podium</h2>
              <p className="text-purple-200 text-sm sm:text-base">The elite three who conquered the odds</p>
            </div>
            
            <div className="flex items-end justify-center gap-2 sm:gap-4 md:gap-8 lg:gap-12 perspective-1000 px-2">
              {/* 2nd Place */}
              {topThree[1] && (
                <div 
                  className="flex flex-col items-center animate-fadeInUp podium-second cursor-pointer hover:scale-105 transition-transform duration-300" 
                  style={{ animationDelay: '0.3s' }}
                  onClick={() => {
                    if (checkLoginAndRedirect()) {
                      console.log('View details for 2nd place:', topThree[1].player);
                    }
                  }}
                >
                  {/* Crown/Medal floating above */}
                  <div className="relative mb-3 sm:mb-6">
                    <div className="absolute -top-6 sm:-top-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                      <Medal className="w-6 h-6 sm:w-8 sm:h-8 text-gray-300 drop-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]" />
                    </div>
                    <div className="relative">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden border-2 sm:border-4 border-gray-300 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl ring-2 sm:ring-4 ring-white/20">
                        <img
                          src={topThree[1].playerAvatar}
                          alt={topThree[1].player}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = '/images/vip/persona/8fcfd0d02a3d367898f49563faa1e532.avif';
                          }}
                        />
                      </div>
                      <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 rounded-full bg-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] flex items-center justify-center">
                        <img 
                          src={getVipIcon(topThree[1].vipLevel)} 
                          alt={`VIP ${topThree[1].vipLevel}`}
                          className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 object-contain"
                          onError={(e) => {
                            e.currentTarget.src = '/images/vip/bronze.png';
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Podium Base */}
                  <div className="relative">
                    <div className="bg-gradient-to-t from-gray-400 via-gray-300 to-gray-200 rounded-t-lg sm:rounded-t-2xl p-3 sm:p-4 md:p-6 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl min-h-[80px] sm:min-h-[100px] md:min-h-[140px] min-w-[100px] sm:min-w-[120px] md:min-w-[160px] flex flex-col justify-between border-t-2 sm:border-t-4 border-gray-100 transform rotate-y-neg-5 hover:rotate-y-0 transition-transform duration-500">
                      <div className="text-center">
                        <p className="text-gray-800 font-bold text-xs sm:text-sm md:text-base mb-1 truncate">{topThree[1].player}</p>
                        <p className="text-gray-600 text-xs sm:text-sm mb-2 sm:mb-3 flex items-center justify-center gap-1">
                          <Crown className="w-2 h-2 sm:w-3 sm:h-3" />
                          VIP {topThree[1].vipLevel}
                        </p>
                        <p className="text-gray-900 font-bold text-sm sm:text-base md:text-lg mb-1">{formatAmount(topThree[1].profit)}</p>
                        {type === 'multiplier' && topThree[1].multiplier && (
                          <p className="text-gray-600 text-xs sm:text-sm md:text-base font-semibold">{topThree[1].multiplier.toLocaleString()}x</p>
                        )}
                      </div>
                      <div className="text-center mt-2 sm:mt-3">
                        <div className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-br from-gray-200 to-gray-400 rounded-full shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-inner">
                          <span className="text-lg sm:text-xl md:text-2xl font-bold text-gray-700">2</span>
                        </div>
                      </div>
                    </div>
                    {/* Base shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] */}
                    <div className="absolute -bottom-2 left-2 right-2 h-4 bg-black/20 rounded-full blur-sm"></div>
                  </div>
                </div>
              )}
              
              {/* 1st Place */}
              {topThree[0] && (
                <div 
                  className="flex flex-col items-center animate-fadeInUp podium-first cursor-pointer hover:scale-105 transition-transform duration-300" 
                  style={{ animationDelay: '0.1s' }}
                  onClick={() => {
                    if (checkLoginAndRedirect()) {
                      console.log('View details for 1st place:', topThree[0].player);
                    }
                  }}
                >
                  {/* Crown floating above */}
                  <div className="relative mb-4 sm:mb-6 md:mb-8">
                    <div className="absolute -top-8 sm:-top-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                      <Crown className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-400 drop-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl animate-glow" />
                    </div>
                    <div className="relative">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-36 lg:h-36 rounded-full overflow-hidden border-2 sm:border-4 border-yellow-400 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl ring-2 sm:ring-4 ring-yellow-400/30 ring-offset-2 sm:ring-offset-4 ring-offset-transparent">
                        <img
                          src={topThree[0].playerAvatar}
                          alt={topThree[0].player}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = '/images/vip/persona/8fcfd0d02a3d367898f49563faa1e532.avif';
                          }}
                        />
                      </div>
                      <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full bg-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] flex items-center justify-center border border-yellow-400 sm:border-2">
                        <img 
                          src={getVipIcon(topThree[0].vipLevel)} 
                          alt={`VIP ${topThree[0].vipLevel}`}
                          className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 object-contain"
                          onError={(e) => {
                            e.currentTarget.src = '/images/vip/bronze.png';
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Podium Base */}
                  <div className="relative">
                    <div className="bg-gradient-to-t from-yellow-500 via-yellow-400 to-yellow-300 rounded-t-lg sm:rounded-t-2xl p-4 sm:p-6 md:p-8 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl min-h-[100px] sm:min-h-[120px] md:min-h-[160px] min-w-[120px] sm:min-w-[140px] md:min-w-[180px] flex flex-col justify-between border-t-2 sm:border-t-4 border-yellow-200 transform hover:scale-105 transition-transform duration-500">
                      <div className="text-center">
                        <p className="text-yellow-900 font-bold text-sm sm:text-base md:text-lg mb-1 truncate">{topThree[0].player}</p>
                        <p className="text-yellow-800 text-xs sm:text-sm md:text-base mb-2 sm:mb-3 flex items-center justify-center gap-1">
                          <Crown className="w-3 h-3 sm:w-4 sm:h-4" />
                          VIP {topThree[0].vipLevel}
                        </p>
                        <p className="text-yellow-900 font-bold text-base sm:text-lg md:text-2xl mb-1 sm:mb-2">{formatAmount(topThree[0].profit)}</p>
                        {type === 'multiplier' && topThree[0].multiplier && (
                          <p className="text-yellow-800 text-sm sm:text-base md:text-lg font-bold">{topThree[0].multiplier.toLocaleString()}x</p>
                        )}
                      </div>
                      <div className="text-center mt-2 sm:mt-3 md:mt-4">
                        <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-gradient-to-br from-yellow-200 to-yellow-500 rounded-full shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-inner border border-yellow-200 sm:border-2">
                          <span className="text-xl sm:text-2xl md:text-3xl font-bold text-yellow-900">1</span>
                        </div>
                      </div>
                    </div>
                    {/* Base shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] */}
                    <div className="absolute -bottom-3 left-3 right-3 h-6 bg-yellow-400/40 rounded-full blur-lg"></div>
                    {/* Sparkle effects */}
                    <div className="absolute -top-2 -left-2 w-2 h-2 bg-yellow-300 rounded-full animate-ping"></div>
                    <div className="absolute -top-4 -right-1 w-1 h-2.5 bg-yellow-200 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
                  </div>
                </div>
              )}
              
              {/* 3rd Place */}
              {topThree[2] && (
                <div 
                  className="flex flex-col items-center animate-fadeInUp podium-third cursor-pointer hover:scale-105 transition-transform duration-300" 
                  style={{ animationDelay: '0.5s' }}
                  onClick={() => {
                    if (checkLoginAndRedirect()) {
                      console.log('View details for 3rd place:', topThree[2].player);
                    }
                  }}
                >
                  {/* Medal floating above */}
                  <div className="relative mb-3 sm:mb-6">
                    <div className="absolute -top-6 sm:-top-8 left-1/2 transform -translate-x-1/2 animate-bounce" style={{ animationDelay: '0.3s' }}>
                      <Award className="w-6 h-6 sm:w-8 sm:h-8 text-amber-600 drop-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]" />
                    </div>
                    <div className="relative">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden border-2 sm:border-4 border-amber-600 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl ring-2 sm:ring-4 ring-amber-600/20">
                        <img
                          src={topThree[2].playerAvatar}
                          alt={topThree[2].player}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = '/images/vip/persona/8fcfd0d02a3d367898f49563faa1e532.avif';
                          }}
                        />
                      </div>
                      <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 rounded-full bg-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] flex items-center justify-center">
                        <img 
                          src={getVipIcon(topThree[2].vipLevel)} 
                          alt={`VIP ${topThree[2].vipLevel}`}
                          className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 object-contain"
                          onError={(e) => {
                            e.currentTarget.src = '/images/vip/bronze.png';
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Podium Base */}
                  <div className="relative">
                    <div className="bg-gradient-to-t from-amber-700 via-amber-600 to-amber-500 rounded-t-lg sm:rounded-t-2xl p-3 sm:p-4 md:p-6 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl min-h-[80px] sm:min-h-[100px] md:min-h-[120px] min-w-[100px] sm:min-w-[120px] md:min-w-[160px] flex flex-col justify-between border-t-2 sm:border-t-4 border-amber-400 transform rotate-y-5 hover:rotate-y-0 transition-transform duration-500">
                      <div className="text-center">
                        <p className="text-amber-100 font-bold text-xs sm:text-sm md:text-base mb-1 truncate">{topThree[2].player}</p>
                        <p className="text-amber-200 text-xs sm:text-sm mb-2 sm:mb-3 flex items-center justify-center gap-1">
                          <Crown className="w-2 h-2 sm:w-3 sm:h-3" />
                          VIP {topThree[2].vipLevel}
                        </p>
                        <p className="text-amber-100 font-bold text-sm sm:text-base md:text-lg mb-1">{formatAmount(topThree[2].profit)}</p>
                        {type === 'multiplier' && topThree[2].multiplier && (
                          <p className="text-amber-200 text-xs sm:text-sm md:text-base font-semibold">{topThree[2].multiplier.toLocaleString()}x</p>
                        )}
                      </div>
                      <div className="text-center mt-2 sm:mt-3">
                        <div className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-br from-amber-400 to-amber-700 rounded-full shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-inner">
                          <span className="text-lg sm:text-xl md:text-2xl font-bold text-amber-100">3</span>
                        </div>
                      </div>
                    </div>
                    {/* Base shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] */}
                    <div className="absolute -bottom-2 left-2 right-2 h-4 bg-black/20 rounded-full blur-sm"></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      
        {/* Rankings List */}
        <div className="bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 min-h-screen">
          <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-6 sm:py-12">
            {/* Section Header */}
            <div className="text-center mb-6 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-4">Complete Rankings</h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">Rankings 4-50 • Updated in real-time</p>
            </div>
            
            {/* Rankings Grid */}
            <div className="grid gap-3">
              {restOfList.map((item, index) => (
                <div
                  key={item.id}
                  className={`group relative overflow-hidden rounded-2xl transition-all duration-300 hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl hover:scale-[1.02] cursor-pointer ${
                    index % 2 === 0 
                      ? 'bg-gradient-to-r from-gray-50 to-white dark:from-gray-800/50 dark:to-gray-800/30' 
                      : 'bg-white dark:bg-gray-800/30'
                  } border border-gray-100 dark:border-gray-700/50 hover:border-purple-200 dark:hover:border-purple-600/50`}
                  onClick={() => {
                    // 立即捕获当前滚动位置，使用容器的滚动位置
                    const scrollContainer = document.getElementById('leaderboard-scroll-container');
                    const currentScrollPosition = scrollContainer ? scrollContainer.scrollTop : window.scrollY;
                    
                    // 立即保存滚动位置到sessionStorage
                    sessionStorage.setItem('gamePageScrollPosition', currentScrollPosition.toString());
                    sessionStorage.setItem('gamePageReturnUrl', window.location.href);
                    
                    if (checkLoginAndRedirect(item.gameId)) {
                      // 已登录，可以执行其他操作（如查看详情）
                    }
                  }}
                >
                  {/* Rank indicator line */}
                  <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                    index < 7 ? 'bg-gradient-to-b from-purple-500 to-blue-500' : 'bg-gray-300 dark:bg-gray-600'
                  }`}></div>
                  
                  <div className="flex items-center gap-2 sm:gap-3 md:gap-4 p-3 sm:p-4 md:p-6">
                    {/* Rank Badge */}
                    <div className="relative flex-shrink-0">
                      <div className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl font-medium text-xs sm:text-sm md:text-base shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] ${
                        index < 3 
                          ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white' 
                          : index < 7
                          ? 'bg-gradient-to-br from-purple-500 to-blue-500 text-white'
                          : 'bg-gradient-to-br from-gray-400/80 to-gray-500/80 text-white/90'
                      }`}>
                        {item.rank}
                      </div>
                      {index < 7 && (
                        <div className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 w-3 h-3 sm:w-4 sm:h-4 bg-yellow-400 rounded-full flex items-center justify-center">
                          <Star className="w-1.5 h-2.5 sm:w-2 sm:h-2 text-yellow-800" />
                        </div>
                      )}
                    </div>
                    
                    {/* Game Section - Mobile Optimized */}
                    <div className="flex items-center gap-2 sm:gap-3 md:gap-4 flex-1 min-w-0">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-lg sm:rounded-xl overflow-hidden shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] flex-shrink-0 ring-1 sm:ring-2 ring-white dark:ring-gray-700">
                        <img
                          src={item.gameCover}
                          alt={item.gameName}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          onError={(e) => {
                            e.currentTarget.src = '/images/game-placeholder.jpg';
                          }}
                        />
                      </div>
                      
                      <div className="min-w-0 flex-1">
                        <h3 className="text-xs sm:text-sm md:text-base font-bold text-gray-900 dark:text-white truncate mb-0.5 sm:mb-1">{item.gameName}</h3>
                        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">{item.providerName}</p>
                      </div>
                    </div>
                    
                    {/* Player Section - Mobile Optimized */}
                    <div className="flex items-center gap-2 sm:gap-3 md:gap-4 flex-shrink-0">
                      <div className="relative">
                        <img
                          src={item.playerAvatar}
                          alt={item.player}
                          className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full object-cover border-2 sm:border-3 border-white dark:border-gray-600 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]"
                          onError={(e) => {
                            e.currentTarget.src = '/images/vip/persona/8fcfd0d02a3d367898f49563faa1e532.avif';
                          }}
                        />
                        <div className="absolute -bottom-0.5 -right-0.5 sm:-bottom-1 sm:-right-1 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] border border-white sm:border-2 dark:border-gray-700">
                          <img 
                            src={getVipIcon(item.vipLevel)} 
                            alt={`VIP ${item.vipLevel}`}
                            className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 object-contain"
                            onError={(e) => {
                              e.currentTarget.src = '/images/vip/bronze.png';
                            }}
                          />
                        </div>
                      </div>
                      
                      <div className="text-left hidden sm:block">
                        <p className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">{item.player}</p>
                        <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                          <Crown className="w-2 h-2 sm:w-3 sm:h-3" />
                          <span>VIP {item.vipLevel}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Stats Section - Mobile Optimized */}
                    <div className="text-right flex-shrink-0 min-w-[80px] sm:min-w-[100px] md:min-w-[120px]">
                      <div className="mb-1 sm:mb-2">
                        <p className="text-sm sm:text-base md:text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400 bg-clip-text text-transparent">
                          {formatAmount(item.profit)}
                        </p>
                        {type === 'multiplier' && item.multiplier && (
                          <p className="text-xs sm:text-sm md:text-base font-bold text-blue-600 dark:text-blue-400">
                            {item.multiplier.toLocaleString()}x
                          </p>
                        )}
                      </div>
                      <div className="flex items-center justify-end gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <Clock className="w-2 h-2 sm:w-3 sm:h-3" />
                        <span className="text-xs">{item.timestamp}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Hover Effect Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  
                  {/* Click Indicator */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-90 group-hover:scale-100">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] flex items-center justify-center">
                      <span className="text-white text-sm font-bold">→</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Bottom Stats */}
            <div className="mt-8 sm:mt-16 text-center px-2">
              <div className="inline-flex items-center gap-4 sm:gap-6 md:gap-8 px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] border border-gray-200 dark:border-gray-700">
                <div className="text-center">
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-purple-600 dark:text-purple-400">{filteredData.length}</p>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Champions</p>
                </div>
                <div className="w-px h-6 sm:h-8 bg-gray-300 dark:bg-gray-600"></div>
                <div className="text-center">
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-green-600 dark:text-green-400">
                    {type === 'bigwin' 
                      ? formatAmount(filteredData.reduce((sum, item) => sum + item.profit, 0))
                      : `${Math.max(...filteredData.map(item => item.multiplier || 0)).toLocaleString()}x`
                    }
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    {type === 'bigwin' ? 'Total Winnings' : 'Highest Multiplier'}
                  </p>
                </div>
                <div className="w-px h-6 sm:h-8 bg-gray-300 dark:bg-gray-600"></div>
                <div className="text-center">
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-blue-600 dark:text-blue-400">Live</p>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Real-time Updates</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 时间范围选择器底部弹窗 */}
      <FilterBottomSheet
        isOpen={showTimeFilter}
        onClose={() => setShowTimeFilter(false)}
        title="Select Time Range"
        options={timeRangeOptions}
        selectedValue={timeFilter}
        onSelect={setTimeFilter}
        type="time"
      />

      {/* 游戏分类选择器底部弹窗 */}
      <FilterBottomSheet
        isOpen={showCategoryFilter}
        onClose={() => setShowCategoryFilter(false)}
        title="Select Game Category"
        options={categoryOptions}
        selectedValue={categoryFilter}
        onSelect={setCategoryFilter}
        type="category"
      />
    </div>
  );
}