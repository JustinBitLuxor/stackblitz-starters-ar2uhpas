"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { Trophy, Zap } from 'lucide-react';
import { getGamesByCategory } from '@/utils/gameData';

interface BetRecord {
  id: string;
  gameId: string;
  gameName: string;
  gameCover: string;
  player: string;
  playerAvatar: string;
  profit: number;
  multiplier?: number;
  vipLevel?: number;
  timestamp: string;
  type: 'latest' | 'bigwin' | 'multiplier';
  isMoreButton?: boolean;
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

// 生成脱敏昵称
const generateMaskedNickname = () => {
  const letters = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const randomLetter = letters[Math.floor(Math.random() * letters.length)];
  const randomNumbers = numbers[Math.floor(Math.random() * numbers.length)] + numbers[Math.floor(Math.random() * numbers.length)];
  return `@${randomLetter}***${randomNumbers}`;
};

// 获取随机游戏数据
const getRandomGames = () => {
  const allGames = getGamesByCategory('slots');
  const selectedGames = [];
  
  // 过滤掉无效的游戏数据
  const validGames = allGames.filter(game => game && game.id && game.name && game.cover);
  
  if (validGames.length === 0) {
    // 如果没有有效游戏数据，返回默认数据
    return Array.from({ length: 24 }, (_, i) => ({
      id: `default-game-${i + 1}`,
      name: `Default Game ${i + 1}`,
      cover: '/images/game-placeholder.jpg',
    }));
  }
  
  for (let i = 0; i < 24; i++) {
    const randomGame = validGames[Math.floor(Math.random() * validGames.length)];
    if (randomGame) {
      selectedGames.push({
        id: randomGame.id,
        name: randomGame.name,
        cover: randomGame.cover,
      });
    }
  }
  
  return selectedGames;
};

// 生成模拟数据
const generateMockData = (): BetRecord[] => {
  const mockData: BetRecord[] = [];
  
  // 获取游戏数据，如果失败则使用默认数据
  let games: Array<{id: string; name: string; cover: string}> = [];
  try {
    const allGames = getGamesByCategory('slots');
    games = allGames.filter(game => game && game.id && game.name && game.cover);
  } catch (error) {
    console.warn('Failed to get games data:', error);
  }
  
  // 如果没有有效游戏数据，使用默认数据
  if (games.length === 0) {
    games = Array.from({ length: 24 }, (_, i) => ({
      id: `default-game-${i + 1}`,
      name: `Default Game ${i + 1}`,
      cover: '/images/game-placeholder.jpg',
    }));
  }
  
  // Latest Wins - 高频系统盈利数据
  for (let i = 0; i < 12; i++) {
    const gameIndex = i % games.length;
    const game = games[gameIndex];
    
    if (game) {
      mockData.push({
        id: `latest-${i + 1}`,
        gameId: game.id || `game-${i + 1}`,
        gameName: game.name || `Game ${i + 1}`,
        gameCover: game.cover || '/images/game-placeholder.jpg',
        player: `Player${i + 1}`,
        playerAvatar: playerAvatars[i % playerAvatars.length],
        profit: Math.floor(Math.random() * 500000) + 5000,
        vipLevel: Math.floor(Math.random() * 50) + 1,
        timestamp: new Date(Date.now() - Math.random() * 300000).toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit',
          hour12: true 
        }),
        type: 'latest'
      });
    }
  }
  
  // Big Wins - 低频更新（5小时），添加年月日，7条数据 + 1条More按钮
  for (let i = 0; i < 7; i++) {
    const gameIndex = (i + 12) % games.length;
    const game = games[gameIndex];
    const randomDate = new Date(Date.now() - Math.random() * 18000000);
    
    if (game) {
      mockData.push({
        id: `bigwin-${i + 1}`,
        gameId: game.id || `bigwin-game-${i + 1}`,
        gameName: game.name || `Big Win Game ${i + 1}`,
        gameCover: game.cover || '/images/game-placeholder.jpg',
        player: `Winner${i + 1}`,
        playerAvatar: playerAvatars[(i + 12) % playerAvatars.length],
        profit: Math.floor(Math.random() * 5000000) + 1000000,
        vipLevel: Math.floor(Math.random() * 20) + 30,
        timestamp: randomDate.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        }),
        type: 'bigwin'
      });
    }
  }
  
  // 添加More Big Wins按钮
  mockData.push({
    id: 'bigwin-more',
    gameId: '',
    gameName: 'More Big Wins',
    gameCover: '',
    player: '',
    playerAvatar: '',
    profit: 0,
    timestamp: '',
    type: 'bigwin',
    isMoreButton: true
  });
  
  // High Multipliers - 低频更新（5小时），添加年月日，7条数据 + 1条More按钮
  for (let i = 0; i < 7; i++) {
    const gameIndex = (i + 20) % games.length;
    const game = games[gameIndex];
    // 为第一条数据设置25000x倍数
    const multiplier = i === 0 ? 25000 : Math.floor(Math.random() * 1000) + 100;
    const randomDate = new Date(Date.now() - Math.random() * 18000000);
    
    if (game) {
      mockData.push({
        id: `multiplier-${i + 1}`,
        gameId: game.id || `multiplier-game-${i + 1}`,
        gameName: game.name || `Multiplier Game ${i + 1}`,
        gameCover: game.cover || '/images/game-placeholder.jpg',
        player: `Multiplier${i + 1}`,
        playerAvatar: playerAvatars[(i + 20) % playerAvatars.length],
        profit: Math.floor(Math.random() * 100000) + 10000,
        multiplier,
        vipLevel: Math.floor(Math.random() * 30) + 10,
        timestamp: randomDate.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        }),
        type: 'multiplier'
      });
    }
  }
  
  // 添加More High Multipliers按钮
  mockData.push({
    id: 'multiplier-view',
    gameId: '',
    gameName: 'More High Multipliers',
    gameCover: '',
    player: '',
    playerAvatar: '',
    profit: 0,
    timestamp: '',
    type: 'multiplier',
    isMoreButton: true
  });
  
  return mockData;
};

const tabs = [
  { id: 'latest', label: 'Latest Win', icon: 'php', color: 'from-blue-500 to-purple-600', updateInterval: 2000 }, // 使用PHP图标
  { id: 'bigwin', label: 'Big Win', icon: Trophy, color: 'from-yellow-500 to-orange-600', updateInterval: 18000000 }, // 5小时
  { id: 'multiplier', label: 'High Multiplier', icon: Zap, color: 'from-green-500 to-teal-600', updateInterval: 18000000 }, // 5小时
];

const MAX_ITEMS = 8;

export default function LatestBetsSection() {
  const router = useRouter();
  const locale = useLocale();
  const [activeTab, setActiveTab] = useState('bigwin'); // 默认显示Big Win，便于测试More按钮
  const [displayItems, setDisplayItems] = useState<BetRecord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mockData, setMockData] = useState<BetRecord[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  // 初始化数据
  useEffect(() => {
    setMockData(generateMockData());
  }, []);

  // 处理 More 按钮点击
  const handleMoreClick = (e: React.MouseEvent) => {
    console.log('🚨 BUTTON CLICKED - EVENT TRIGGERED!');
    e.preventDefault();
    e.stopPropagation();
    
    // 保存当前页面信息
    const currentUrl = window.location.href;
    const currentScrollPosition = window.scrollY;
    
    // 立即保存到sessionStorage
    try {
      console.log('🔥 MORE BUTTON CLICKED!', { currentUrl, currentScrollPosition });
      
      // 保存首页信息，用于从leaderboard返回时恢复
      sessionStorage.setItem('homepageReturnUrl', currentUrl);
      sessionStorage.setItem('homepageScrollPosition', currentScrollPosition.toString());
      
      // 清除之前的gamePage相关数据，避免影响leaderboard的初始显示
      sessionStorage.removeItem('gamePageReturnUrl');
      sessionStorage.removeItem('gamePageScrollPosition');
      
      // 立即验证保存是否成功
      const savedUrl = sessionStorage.getItem('homepageReturnUrl');
      const savedPos = sessionStorage.getItem('homepageScrollPosition');
      
      console.log('🔥 SessionStorage saved:', { savedUrl, savedPos });
      
      if (savedUrl !== currentUrl || savedPos !== currentScrollPosition.toString()) {
        console.error('❌ SessionStorage save failed');
        return;
      }
      
      console.log('✅ SessionStorage save SUCCESS!');
      
    } catch (error) {
      console.error('❌ SessionStorage error:', error);
      return;
    }
    
    // 根据当前 tab 跳转到对应的排行榜页面
    const leaderboardType = activeTab === 'multiplier' ? 'multiplier' : 'bigwin';
    const targetUrl = `/${locale}/leaderboard?type=${leaderboardType}&from=dashboard&tab=${activeTab}&category=all`;
    
    // 使用 setTimeout 确保 sessionStorage 写入完成
    setTimeout(() => {
      router.push(targetUrl);
    }, 50);
  };

  // 使用 useMemo 来稳定依赖项
  const filteredData = React.useMemo(() => {
    const data = mockData.filter(item => item.type === activeTab);
    
    // 对数据进行排序
    if (activeTab === 'bigwin') {
      // Big Win按金额降序排序
      return data.sort((a, b) => b.profit - a.profit);
    } else if (activeTab === 'multiplier') {
      // High Multiplier按乘数降序排序
      return data.sort((a, b) => (b.multiplier || 0) - (a.multiplier || 0));
    } else {
      // Latest Win保持原有顺序
      return data;
    }
  }, [mockData, activeTab]);

  const currentTab = React.useMemo(() => {
    return tabs.find(tab => tab.id === activeTab);
  }, [activeTab]);

  // 初始化显示数据
  useEffect(() => {
    // 对于Big Win和High Multiplier，只显示7条实际数据，不显示More按钮
    if (activeTab === 'bigwin' || activeTab === 'multiplier') {
      const actualData = filteredData.filter(item => !item.isMoreButton);
      setDisplayItems(actualData.slice(0, 7));
    } else {
      // Latest Win显示8条数据
      setDisplayItems(filteredData.slice(0, MAX_ITEMS));
    }
    setCurrentIndex(0);
  }, [activeTab, filteredData]);

  // 自动滚动更新 - 优化轮播动效
  useEffect(() => {
    if (!currentTab || filteredData.length === 0) return;

    const interval = setInterval(() => {
      setIsAnimating(true);
      
      setTimeout(() => {
        setCurrentIndex(prev => {
          // 对于Big Win和High Multiplier，只轮播7条实际数据
          const actualData = filteredData.filter(item => !item.isMoreButton);
          const maxIndex = activeTab === 'bigwin' || activeTab === 'multiplier' ? 7 : filteredData.length;
          const nextIndex = (prev + 1) % maxIndex;
          
          // 更新显示的数据
          const newItems = [];
          const itemsToShow = activeTab === 'bigwin' || activeTab === 'multiplier' ? 7 : MAX_ITEMS;
          
          for (let i = 0; i < itemsToShow; i++) {
            if (activeTab === 'bigwin' || activeTab === 'multiplier') {
              // 只使用实际数据，不包含More按钮
              const itemIndex = (nextIndex + i) % actualData.length;
              newItems.push(actualData[itemIndex]);
            } else {
              // Latest Win使用所有数据
              const itemIndex = (nextIndex + i) % filteredData.length;
              newItems.push(filteredData[itemIndex]);
            }
          }
          setDisplayItems(newItems);
          
          return nextIndex;
        });
        
        setIsAnimating(false);
      }, 150); // 短暂延迟，让动画效果更明显
    }, currentTab.updateInterval);

    return () => clearInterval(interval);
  }, [filteredData, currentTab, activeTab]);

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
      return `$${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(1)}K`;
    }
    return `$${amount.toLocaleString()}`;
  };

  return (
    <div className="mb-4 px-4">
      {/* 标签页和标题融合的整体容器 */}
      <div className="bg-gray-50 dark:bg-gray-800/30 rounded-lg overflow-hidden">
        {/* 标签页 - 移除边框，与标题融合 */}
        <div className="flex">
          {tabs.map((tab, index) => {
            const isActive = activeTab === tab.id;
            const isFirst = index === 0;
            const isLast = index === tabs.length - 1;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-medium transition-all duration-300 relative overflow-hidden ${
                  isActive 
                    ? 'text-white' 
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                } ${isFirst ? 'rounded-tl-lg' : ''} ${isLast ? 'rounded-tr-lg' : ''}`}
              >
                {/* 活跃标签背景 */}
                {isActive && (
                  <div className={`absolute inset-0 bg-gradient-to-r ${tab.color} transform transition-transform duration-300`} />
                )}
                
                {/* 内容层级 */}
                <div className="relative z-10 flex items-center gap-1.5">
                  {typeof tab.icon === 'string' ? (
                    tab.icon === 'php' ? (
                      <img 
                        alt="Cash" 
                        loading="lazy" 
                        width="20" 
                        height="20" 
                        decoding="async" 
                        className="w-4 h-4" 
                        src="/wallet/php.png"
                      />
                    ) : (
                      <span className="text-sm">{tab.icon}</span>
                    )
                  ) : (
                    <tab.icon className="w-3 h-3" />
                  )}
                  <span className="font-semibold">{tab.label}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* 列表标题 - 添加浅色背景，与tab融合 */}
        <div className="grid grid-cols-3 gap-3 px-3 py-2 bg-white dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-700">
          <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 tracking-wide">Game</div>
          <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 tracking-wide text-center">Player</div>
          <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 tracking-wide text-right">Payout</div>
        </div>
      </div>

      {/* 列表内容 - 根据tab类型调整高度 */}
      <div className={`overflow-hidden ${
        activeTab === 'bigwin' || activeTab === 'multiplier' ? 'max-h-[28rem]' : 'max-h-[32rem]'
      }`}>
        {displayItems.map((item, index) => (
          <div 
            key={`${item.id}-${index}-${currentIndex}`}
            onClick={item.isMoreButton ? handleMoreClick : undefined}
            className={`grid grid-cols-3 gap-3 px-3 py-2 transition-all duration-500 ${
              index % 2 === 1 ? 'bg-gray-100 dark:bg-gray-800/50 rounded-md' : ''
            } ${
              isAnimating && index === 0 ? 'opacity-50 scale-95' : 'opacity-100 scale-100'
            } ${
              item.isMoreButton ? 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/30' : ''
            }`}
          >
            {/* 游戏信息 */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded overflow-hidden flex-shrink-0">
                {item.isMoreButton ? (
                  <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">→</span>
                  </div>
                ) : (
                  <img 
                    src={item.gameCover} 
                    alt={item.gameName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = '/images/game-placeholder.jpg';
                    }}
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className={`text-xs font-medium truncate leading-tight ${
                  item.isMoreButton ? 'text-blue-600 dark:text-blue-400 font-semibold' : 'text-gray-900 dark:text-white'
                }`}>
                  {item.gameName}
                </div>
                <div className="text-[10px] text-gray-500 dark:text-gray-400 leading-tight">
                  {item.timestamp}
                </div>
              </div>
            </div>

            {/* 玩家信息 - 显示头像、VIP等级和脱敏昵称 */}
            <div className="flex items-center justify-center gap-2">
              {item.isMoreButton ? (
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  View All
                </div>
              ) : (
                <>
                  <div className="relative">
                    <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0">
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
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center text-[8px] font-bold text-white">
                        {item.vipLevel}
                      </div>
                    )}
                  </div>
                  
                  {/* 脱敏昵称 */}
                  <div className="text-xs text-gray-600 dark:text-gray-400 truncate">
                    {generateMaskedNickname()}
                  </div>
                </>
              )}
            </div>

            {/* 盈利信息 - 优化各tab的色值 */}
            <div className="flex items-center gap-1.5 justify-end">
              {item.isMoreButton ? (
                <div className="text-lg text-gray-400 dark:text-gray-500 transition-all duration-200 hover:text-gray-600 dark:hover:text-gray-400">
                  →
                </div>
              ) : (
                <>
                  {/* 倍数显示（仅High Multiplier标签） */}
                  {activeTab === 'multiplier' && item.multiplier && (
                    <div className="flex items-center gap-1 bg-gradient-to-r from-green-500 to-teal-600 text-white px-1.5 py-0.5 rounded text-[10px] font-bold">
                      <Zap className="w-2.5 h-2.5" />
                      <span>{item.multiplier}x</span>
                    </div>
                  )}
                  
                  {/* 盈利金额 - 优化各tab的色值 */}
                  <div className={`text-right ${
                    activeTab === 'bigwin' ? 'text-yellow-600 dark:text-yellow-400' :
                    activeTab === 'multiplier' ? 'text-green-600 dark:text-green-400' :
                    'text-purple-600 dark:text-purple-400' // Latest Win改为紫色，更符合系统盈利数据
                  }`}>
                    <div className="text-xs font-bold">
                      {activeTab === 'latest' ? formatLatestAmount(item.profit) : formatAmount(item.profit)}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        ))}
        

      </div>
    </div>
  );
} 