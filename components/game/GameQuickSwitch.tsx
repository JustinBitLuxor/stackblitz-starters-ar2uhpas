'use client';

import React, { useState, useEffect } from 'react';
import { X, Star, Clock, Zap, Flame, Bookmark, Heart, ArrowRight, Play, Plus } from 'lucide-react';
import { getRandomGameLink, getGameLinkByType } from '@/utils/gameLinks';
import { getGamesByCategory } from '@/utils/gameData';
import { useLocale } from 'next-intl';

interface GameItem {
  id: string;
  name: string;
  cover: string;
  providerLogo: string;
  providerName: string;
  multiplier?: string;
  isNew?: boolean;
  url: string;
}

interface GameQuickSwitchProps {
  onClose: () => void;
  initialTab?: 'popular' | 'recent' | 'favorites';
}

export default function GameQuickSwitch({ onClose, initialTab = 'popular' }: GameQuickSwitchProps) {
  const locale = useLocale();
  const [activeTab, setActiveTab] = useState<'popular' | 'recent' | 'favorites'>(initialTab);
  const [recentGames, setRecentGames] = useState<GameItem[]>([]);
  const [popularGames, setPopularGames] = useState<GameItem[]>([]);
  const [favoriteGames, setFavoriteGames] = useState<GameItem[]>([]);
  
  // 当initialTab变化时更新activeTab
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);
  
  // 加载游戏数据
  useEffect(() => {
    // 从多个分类获取游戏数据
    const slotsGames = getGamesByCategory('slots');
    const casinoGames = getGamesByCategory('casino');
    const fishingGames = getGamesByCategory('fishing');
    
    console.log('=== GameQuickSwitch Data Loading Debug ===');
    console.log('Raw game data loaded:', {
      slots: slotsGames.length,
      casino: casinoGames.length,
      fishing: fishingGames.length,
      total: slotsGames.length + casinoGames.length + fishingGames.length
    });
    
    // 检查每个分类的样本数据
    console.log('Sample slots games:', slotsGames.slice(0, 3));
    console.log('Sample casino games:', casinoGames.slice(0, 3));
    console.log('Sample fishing games:', fishingGames.slice(0, 3));
    
    // 合并所有游戏并过滤掉不完整的数据
    const allGames = [...slotsGames, ...casinoGames, ...fishingGames].filter(game => {
      const hasCover = game.cover && 
        game.cover !== '/images/game-placeholder.jpg' && 
        !game.cover.includes('placeholder') &&
        game.cover.startsWith('/games/');
      const hasProviderLogo = game.providerLogo && game.providerLogo.startsWith('/providers/');
      const hasProviderName = game.providerName && game.providerName.trim() !== '';
      
      // 排除Evolution Gaming的数据
      const isNotEvolution = game.providerName !== 'Evolution Gaming' && 
        !game.providerName.includes('Evolution') &&
        game.providerLogo !== '/providers/Evolution_Gaming.svg';
      
      // 详细记录每个游戏的过滤情况
      if (!hasCover || !hasProviderLogo || !hasProviderName || !isNotEvolution) {
        console.log('❌ Filtered out game:', {
          name: game.name,
          id: game.id,
          hasCover,
          hasProviderLogo,
          hasProviderName,
          isNotEvolution,
          cover: game.cover,
          providerLogo: game.providerLogo,
          providerName: game.providerName
        });
      }
      
      return hasCover && hasProviderLogo && hasProviderName && isNotEvolution;
    });
    
    console.log('Filtered complete games:', {
      count: allGames.length,
      sample: allGames.slice(0, 3),
      totalBeforeFilter: slotsGames.length + casinoGames.length + fishingGames.length
    });
    
    // 如果过滤后数据太少，使用更宽松的过滤条件
    if (allGames.length < 12) {
      console.warn('⚠️ Not enough complete games, using relaxed filtering');
      const relaxedGames = [...slotsGames, ...casinoGames, ...fishingGames].filter((game: any) => 
        game.cover && 
        game.providerName && 
        game.providerName !== 'Evolution Gaming' &&
        !game.providerName.includes('Evolution') &&
        game.cover !== '/images/game-placeholder.jpg' &&
        !game.cover.includes('placeholder')
      );
      console.log('Relaxed filtering result:', {
        count: relaxedGames.length,
        sample: relaxedGames.slice(0, 3)
      });
      
      if (relaxedGames.length >= 12) {
        allGames.length = 0; // 清空原数组
        allGames.push(...relaxedGames); // 使用宽松过滤的结果
        console.log('✅ Using relaxed filtering, total games:', allGames.length);
      }
    }
    
    const shuffledGames = allGames.sort(() => 0.5 - Math.random());
    console.log('Shuffled games count:', shuffledGames.length);
    
    // 设置热门游戏（18个）- 与首页保持一致，排除Evolution Gaming
    const popular = shuffledGames
      .filter(game => 
        game.providerName !== 'Evolution Gaming' && 
        !game.providerName.includes('Evolution')
      )
      .slice(0, 18)
      .map(game => ({
        id: game.id,
        name: game.name,
        cover: game.cover,
        providerLogo: game.providerLogo,
        providerName: game.providerName,
        multiplier: Math.random() > 0.6 ? `${Math.floor(Math.random() * 2000) + 500}X` : undefined,
        isNew: Math.random() > 0.7,
        url: getRandomGameLink()
      }));
    
    console.log('Popular games set:', popular.length);
    setPopularGames(popular);
    
    // 加载最近游戏记录 - 改进数据完整性
    const stored = localStorage.getItem('recentGames');
    console.log('Recent games localStorage check:', {
      hasStored: !!stored,
      storedLength: stored ? JSON.parse(stored).length : 0
    });
    
    if (stored) {
      try {
        const recentData = JSON.parse(stored);
        console.log('Recent games from localStorage:', {
          count: recentData.length,
          sample: recentData.slice(0, 3)
        });
        
        // 如果localStorage中的数据少于12个，补充到12个
        if (recentData.length < 12) {
          console.log('📝 localStorage has fewer than 12 games, supplementing with initial data');
          
          // 确保最近游戏数据包含完整的游戏信息
          const recentWithFullData = recentData.map((game: any) => {
            // 优先从allGames中找到完全匹配的游戏
            const matchedGame = allGames.find(g => 
              g.id === game.id || 
              g.name === game.name ||
              g.name.toLowerCase() === game.name.toLowerCase()
            );
            
            if (matchedGame) {
              // 使用匹配游戏的完整数据
              return {
                id: matchedGame.id,
                name: matchedGame.name,
                cover: matchedGame.cover,
                providerLogo: matchedGame.providerLogo,
                providerName: matchedGame.providerName,
                multiplier: game.multiplier,
                isNew: game.isNew,
                url: game.url || getRandomGameLink()
              };
            } else {
              // 如果没有找到匹配的游戏，从allGames中随机选择一个有效的游戏来替换
              const randomValidGame = allGames[Math.floor(Math.random() * allGames.length)];
              if (randomValidGame) {
                console.log('🔄 Replacing broken game data:', {
                  original: { name: game.name, cover: game.cover },
                  replacement: { name: randomValidGame.name, cover: randomValidGame.cover }
                });
                return {
                  id: randomValidGame.id,
                  name: randomValidGame.name,
                  cover: randomValidGame.cover,
                  providerLogo: randomValidGame.providerLogo,
                  providerName: randomValidGame.providerName,
                  multiplier: Math.random() > 0.6 ? `${Math.floor(Math.random() * 2000) + 500}X` : undefined,
                  isNew: Math.random() > 0.7,
                  url: getRandomGameLink()
                };
              } else {
                // 如果allGames为空，使用默认数据
                return {
                  id: game.id,
                  name: game.name,
                  cover: '/games/Pragmatic_Play/Gates_of_Olympus.jpg',
                  providerLogo: '/providers/Pragmatic_Play.svg',
                  providerName: 'Pragmatic Play',
                  multiplier: game.multiplier,
                  isNew: game.isNew,
                  url: game.url || getRandomGameLink()
                };
              }
            }
          });
          
          // 补充初始游戏数据到12个，排除Evolution Gaming
          const neededCount = 12 - recentWithFullData.length;
          const supplementGames = shuffledGames
            .filter(game => 
              !recentWithFullData.some((existing: any) => existing.id === game.id) &&
              game.providerName !== 'Evolution Gaming' &&
              !game.providerName.includes('Evolution')
            )
            .slice(0, neededCount)
            .map(game => ({
              id: game.id,
              name: game.name,
              cover: game.cover,
              providerLogo: game.providerLogo,
              providerName: game.providerName,
              multiplier: Math.random() > 0.6 ? `${Math.floor(Math.random() * 2000) + 500}X` : undefined,
              isNew: Math.random() > 0.7,
              url: getRandomGameLink()
            }));
          
          const finalRecentGames = [...recentWithFullData, ...supplementGames];
          
          console.log('Processed recent games with supplement:', {
            original: recentWithFullData.length,
            supplement: supplementGames.length,
            total: finalRecentGames.length,
            sample: finalRecentGames.slice(0, 3)
          });
          setRecentGames(finalRecentGames);
        } else {
          // 如果localStorage已经有12个或更多游戏，正常处理
          const recentWithFullData = recentData.map((game: any) => {
            // 优先从allGames中找到完全匹配的游戏
            const matchedGame = allGames.find(g => 
              g.id === game.id || 
              g.name === game.name ||
              g.name.toLowerCase() === game.name.toLowerCase()
            );
            
            if (matchedGame) {
              // 使用匹配游戏的完整数据
              return {
                id: matchedGame.id,
                name: matchedGame.name,
                cover: matchedGame.cover,
                providerLogo: matchedGame.providerLogo,
                providerName: matchedGame.providerName,
                multiplier: game.multiplier,
                isNew: game.isNew,
                url: game.url || getRandomGameLink()
              };
            } else {
              // 如果没有找到匹配的游戏，从allGames中随机选择一个有效的游戏来替换
              const randomValidGame = allGames[Math.floor(Math.random() * allGames.length)];
              if (randomValidGame) {
                console.log('🔄 Replacing broken game data (sufficient):', {
                  original: { name: game.name, cover: game.cover },
                  replacement: { name: randomValidGame.name, cover: randomValidGame.cover }
                });
                return {
                  id: randomValidGame.id,
                  name: randomValidGame.name,
                  cover: randomValidGame.cover,
                  providerLogo: randomValidGame.providerLogo,
                  providerName: randomValidGame.providerName,
                  multiplier: Math.random() > 0.6 ? `${Math.floor(Math.random() * 2000) + 500}X` : undefined,
                  isNew: Math.random() > 0.7,
                  url: getRandomGameLink()
                };
              } else {
                // 如果allGames为空，使用默认数据
                return {
                  id: game.id,
                  name: game.name,
                  cover: '/games/Pragmatic_Play/Gates_of_Olympus.jpg',
                  providerLogo: '/providers/Pragmatic_Play.svg',
                  providerName: 'Pragmatic Play',
                  multiplier: game.multiplier,
                  isNew: game.isNew,
                  url: game.url || getRandomGameLink()
                };
              }
            }
          });
          
          console.log('Processed recent games (sufficient data):', {
            count: recentWithFullData.length,
            sample: recentWithFullData.slice(0, 3)
          });
          setRecentGames(recentWithFullData);
        }
      } catch (error) {
        console.error('Failed to parse recent games:', error);
        // 如果解析失败，也提供初始数据，排除Evolution Gaming
        const initialRecentGames = shuffledGames
          .filter(game => 
            game.providerName !== 'Evolution Gaming' &&
            !game.providerName.includes('Evolution')
          )
          .slice(0, 12)
          .map(game => ({
            id: game.id,
            name: game.name,
            cover: game.cover,
            providerLogo: game.providerLogo,
            providerName: game.providerName,
            multiplier: Math.random() > 0.6 ? `${Math.floor(Math.random() * 2000) + 500}X` : undefined,
            isNew: Math.random() > 0.7,
            url: getRandomGameLink()
          }));
        
        console.log('Fallback initial recent games:', {
          count: initialRecentGames.length,
          sample: initialRecentGames.slice(0, 3)
        });
        setRecentGames(initialRecentGames);
      }
    } else {
      // 如果没有localStorage数据，提供12条初始游戏数据，排除Evolution Gaming
      const initialRecentGames = shuffledGames
        .filter(game => 
          game.providerName !== 'Evolution Gaming' &&
          !game.providerName.includes('Evolution')
        )
        .slice(0, 12)
        .map(game => ({
          id: game.id,
          name: game.name,
          cover: game.cover,
          providerLogo: game.providerLogo,
          providerName: game.providerName,
          multiplier: Math.random() > 0.6 ? `${Math.floor(Math.random() * 2000) + 500}X` : undefined,
          isNew: Math.random() > 0.7,
          url: getRandomGameLink()
        }));
      
      console.log('Initial recent games (no localStorage):', {
        count: initialRecentGames.length,
        sample: initialRecentGames.slice(0, 3)
      });
      setRecentGames(initialRecentGames);
    }

    // 加载收藏游戏 - 改进数据完整性
    const storedFavorites = localStorage.getItem('favoriteGames');
    if (storedFavorites) {
      try {
        const favoritesData = JSON.parse(storedFavorites);
        console.log('Favorite games from localStorage:', favoritesData);
        
        // 确保收藏游戏数据包含完整的游戏信息
        const favoritesWithFullData = favoritesData.map((game: any) => {
          // 优先从allGames中找到完全匹配的游戏
          const matchedGame = allGames.find(g => 
            g.id === game.id || 
            g.name === game.name ||
            g.name.toLowerCase() === game.name.toLowerCase()
          );
          
          if (matchedGame) {
            // 使用匹配游戏的完整数据
            return {
              id: matchedGame.id,
              name: matchedGame.name,
              cover: matchedGame.cover,
              providerLogo: matchedGame.providerLogo,
              providerName: matchedGame.providerName,
              multiplier: game.multiplier,
              isNew: game.isNew,
              url: game.url || getRandomGameLink()
            };
          } else {
            // 如果没有找到匹配的游戏，从allGames中随机选择一个有效的游戏来替换
            const randomValidGame = allGames[Math.floor(Math.random() * allGames.length)];
            if (randomValidGame) {
              console.log('🔄 Replacing broken favorite game data:', {
                original: { name: game.name, cover: game.cover },
                replacement: { name: randomValidGame.name, cover: randomValidGame.cover }
              });
              return {
                id: randomValidGame.id,
                name: randomValidGame.name,
                cover: randomValidGame.cover,
                providerLogo: randomValidGame.providerLogo,
                providerName: randomValidGame.providerName,
                multiplier: Math.random() > 0.6 ? `${Math.floor(Math.random() * 2000) + 500}X` : undefined,
                isNew: Math.random() > 0.7,
                url: getRandomGameLink()
              };
            } else {
              // 如果allGames为空，使用默认数据
              return {
                id: game.id,
                name: game.name,
                cover: '/games/Pragmatic_Play/Gates_of_Olympus.jpg',
                providerLogo: '/providers/Pragmatic_Play.svg',
                providerName: 'Pragmatic Play',
                multiplier: game.multiplier,
                isNew: game.isNew,
                url: game.url || getRandomGameLink()
              };
            }
          }
        });
        
        console.log('Processed favorite games:', favoritesWithFullData.length);
        setFavoriteGames(favoritesWithFullData);
      } catch (error) {
        console.error('Failed to parse favorite games:', error);
        // 如果解析失败，设置为空数组
        setFavoriteGames([]);
      }
    } else {
      // 如果没有localStorage数据，设置为空数组
      setFavoriteGames([]);
    }
  }, []);
  
  // 添加游戏到最近记录 - 改进同步逻辑
  const addToRecent = (game: GameItem) => {
    // 移除重复游戏，将新游戏添加到开头
    const updated = [game, ...recentGames.filter(g => g.id !== game.id)].slice(0, 10);
    setRecentGames(updated);
    localStorage.setItem('recentGames', JSON.stringify(updated));
    
    // 同步到首页的 Recent 数据（如果存在）
    const homepageRecent = localStorage.getItem('homepageRecentGames');
    if (homepageRecent) {
      try {
        const homepageData = JSON.parse(homepageRecent);
        const homepageUpdated = [game, ...homepageData.filter((g: any) => g.id !== game.id)].slice(0, 10);
        localStorage.setItem('homepageRecentGames', JSON.stringify(homepageUpdated));
      } catch (error) {
        console.error('Failed to sync with homepage recent games:', error);
      }
    }
  };
  
  // 启动游戏
  const launchGame = (game: GameItem) => {
    addToRecent(game);
    
    // 保存当前的返回URL，确保退出时能返回到正确的页面
    const currentReturnUrl = sessionStorage.getItem('gamePageReturnUrl');
    if (!currentReturnUrl) {
      // 如果没有返回URL，设置默认的首页
      sessionStorage.setItem('gamePageReturnUrl', `/${locale}/`);
      // 注意：不在这里设置滚动位置，应该由原始页面保存
    }
    // 如果已经有返回URL，保持它不变
    // 这样无论用户从Quick Switch启动多少个游戏，都能返回到最初进入游戏页面的来源页面
    
    // 跳转到游戏页面，传递游戏URL参数
    const gameUrl = encodeURIComponent(game.url);
    window.location.href = `/${locale}/game?gameUrl=${gameUrl}`;
    onClose();
  };

  // 荧光效果选项
  const getFluorescentOverlay = (style: 'cyan' | 'purple' | 'gold' | 'gradient' = 'cyan') => {
    const styles = {
      cyan: 'bg-gradient-to-t from-cyan-400/90 via-blue-500/60 to-transparent',
      purple: 'bg-gradient-to-t from-purple-400/90 via-indigo-500/60 to-transparent',
      gold: 'bg-gradient-to-t from-yellow-400/90 via-orange-500/60 to-transparent',
      gradient: 'bg-gradient-to-t from-cyan-400/80 via-purple-500/60 via-pink-500/40 to-transparent'
    };
    return styles[style];
  };

  // 渲染热门游戏卡片 - 采用荧光效果
  const renderPopularGameCard = (game: GameItem) => {
    return (
      <div
        key={game.id}
        onClick={() => launchGame(game)}
        className="group cursor-pointer rounded-lg overflow-hidden hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-all duration-300 hover:scale-105 relative"
      >
        {/* 游戏封面图 */}
        <div className="relative aspect-[4/5]">
          <img
            src={game.cover}
            alt={game.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = '/images/game-placeholder.jpg';
            }}
          />
          
          {/* 游戏标签 - 重新设计，解决文字可见性和圆角融合问题 */}
          <div className="absolute top-0 left-0 right-0">
            {/* multiplier标签 - 右上角，与圆角融合 */}
            {game.multiplier && (
              <div className="absolute top-0 right-0">
                <div className="bg-gradient-to-br from-orange-500/95 to-red-600/95 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded-tr-lg rounded-bl-lg font-semibold shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] border border-white/30">
                  {game.multiplier}
                </div>
              </div>
            )}
          </div>
          
          {/* 播放按钮 - 右下角 */}
          <div className="absolute bottom-2 right-2 w-7 h-7 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black/60 hover:scale-110">
            <Play className="w-3.5 h-3.5 text-white ml-0.5" />
          </div>
          
          {/* 荧光效果蒙层 - 只显示厂商信息 */}
          <div className={`absolute bottom-0 left-0 right-0 ${getFluorescentOverlay('cyan')} p-1.5 sm:p-2`}>
            <div className="flex items-center gap-0.5 sm:gap-1 w-full">
              {/* 厂商Logo - 采用首页GameCard的精美尺寸 */}
              <div className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 flex-shrink-0">
                <img
                  src={game.providerLogo}
                  alt={game.providerName}
                  className="w-full h-full object-contain filter drop-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              </div>
              
              {/* 厂商名称 - 增强文字可读性 */}
              <div className="flex-1 min-w-0">
                <span
                  className="text-white font-bold drop-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] truncate block"
                  title={game.providerName}
                  style={{
                    fontSize: 'clamp(8px, 1.8vw, 12px)',
                    lineHeight: '1.1',
                    maxWidth: '100%',
                    display: 'block',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    textShadow: '0 1px 2px rgba(0,0,0,0.8)'
                  }}
                >
                  {game.providerName}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 渲染游戏列表项 - 修复所有问题
  const renderGameListItem = (game: GameItem, type: 'recent' | 'favorites') => (
    <div
      key={game.id}
      onClick={() => launchGame(game)}
      className="group cursor-pointer rounded-lg transition-all duration-300 hover:scale-[1.01] overflow-hidden bg-slate-800/40 border border-slate-700/40 hover:border-slate-600/60 hover:bg-slate-800/60"
    >
      <div className="flex items-center gap-3 p-3">
        {/* 游戏封面 - 简化设计，移除同步角标 */}
        <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-slate-700 flex-shrink-0">
          <img
            src={game.cover}
            alt={game.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = '/images/game-placeholder.jpg';
            }}
          />
          
          {/* 移除NEW标签 - Recent和Favorites不需要显示标签 */}
          {/* {game.isNew && (
            <div className="absolute top-0.5 left-0.5 bg-emerald-500 text-white text-xs px-1.5 py-0.5 rounded-full font-semibold">
              NEW
            </div>
          )} */}
        </div>
        
        {/* 游戏信息 - 优化字号和布局 */}
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-white truncate group-hover:text-slate-200 transition-colors duration-200 mb-1">
            {game.name}
          </h4>
          <div className="flex items-center gap-1.5">
            {/* 厂商Logo - 直接显示，无蒙层 */}
            <div className="w-3.5 h-3.5 flex-shrink-0">
              <img
                src={game.providerLogo}
                alt={game.providerName}
                className="w-full h-full object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </div>
            <span className="text-xs text-slate-400 font-medium truncate">{game.providerName}</span>
          </div>
        </div>
        
        {/* 播放按钮 - Recent和Favorites都用橙红色 */}
        <div className="flex-shrink-0">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] ${
            type === 'recent' 
              ? 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500'
              : 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500'
          }`}>
            <Play className="w-3.5 h-3.5 text-white ml-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
  
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xl z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-black/80 via-gray-900/80 to-black/80 backdrop-blur-xl rounded-3xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl w-full max-w-lg max-h-[80vh] overflow-hidden animate-scale-in border border-white/30">
        {/* 头部 - 简洁设计 */}
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Quick Switch</h3>
              <p className="text-xs text-white/60">Discover and launch games</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all duration-200 hover:scale-105"
          >
            <X className="w-4 h-4 text-white" />
          </button>
        </div>
        
        {/* 标签页 - 优化边框设计 */}
        <div className="flex bg-white/5 mx-4 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('popular')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium transition-all duration-300 rounded-md ${
              activeTab === 'popular'
                ? 'text-orange-400 bg-white/10 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className={`w-4 h-4 rounded flex items-center justify-center ${
              activeTab === 'popular' ? 'bg-orange-400/20' : 'bg-white/10'
            }`}>
              <Flame className="w-3 h-3" />
            </div>
            Popular
          </button>
          <button
            onClick={() => setActiveTab('recent')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium transition-all duration-300 rounded-md ${
              activeTab === 'recent'
                ? 'text-blue-400 bg-white/10 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className={`w-4 h-4 rounded flex items-center justify-center ${
              activeTab === 'recent' ? 'bg-blue-400/20' : 'bg-white/10'
            }`}>
              <Clock className="w-3 h-3" />
            </div>
            Recent
          </button>
          <button
            onClick={() => setActiveTab('favorites')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium transition-all duration-300 rounded-md ${
              activeTab === 'favorites'
                ? 'text-purple-400 bg-white/10 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className={`w-4 h-4 rounded flex items-center justify-center ${
              activeTab === 'favorites' ? 'bg-purple-400/20' : 'bg-white/10'
            }`}>
              <Heart className="w-3 h-3" />
            </div>
            Favorites
          </button>
        </div>
        
        {/* 游戏列表 - 紧凑布局 */}
        <div className="p-4 max-h-[60vh] overflow-y-auto">
          {activeTab === 'popular' ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-white">Trending Games</h4>
                <span className="text-xs text-white/60">{popularGames.length} games</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {popularGames.map((game) => renderPopularGameCard(game))}
              </div>
            </div>
          ) : activeTab === 'recent' ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-white">Recently Played</h4>
                <span className="text-xs text-white/60">{recentGames.length} games</span>
              </div>
              <div className="space-y-2">
                {recentGames.length > 0 ? (
                  recentGames.map((game) => renderGameListItem(game, 'recent'))
                ) : (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 bg-blue-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Clock className="w-6 h-6 text-blue-400" />
                    </div>
                    <h5 className="text-sm font-semibold text-white mb-1">No Recent Games</h5>
                    <p className="text-white/60 text-xs">Start playing to see your recent activity</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-white">Your Favorites</h4>
                <span className="text-xs text-white/60">{favoriteGames.length} saved</span>
              </div>
              <div className="space-y-2">
                {favoriteGames.length > 0 ? (
                  favoriteGames.map((game) => renderGameListItem(game, 'favorites'))
                ) : (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 bg-purple-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Heart className="w-6 h-6 text-purple-400" />
                    </div>
                    <h5 className="text-sm font-semibold text-white mb-1">No Favorite Games</h5>
                    <p className="text-white/60 text-xs">Add games to your favorites</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}